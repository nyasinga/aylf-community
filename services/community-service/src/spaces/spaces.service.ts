import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaClient, SpaceVisibility } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class SpacesService {
  async findAll() {
    const spaces = await prisma.communitySpace.findMany({
      where: {
        visibility: 'PUBLIC',
      },
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        _count: {
          select: {
            posts: true,
          },
        },
      },
    });

    // Map to include postCount
    return spaces.map((space) => ({
      ...space,
      postCount: space._count.posts,
      memberCount: space.memberCount || 0,
    }));
  }

  async findOne(id: string) {
    const space = await prisma.communitySpace.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            posts: true,
          },
        },
      },
    });

    if (!space) {
      throw new NotFoundException('Space not found');
    }

    return {
      ...space,
      postCount: space._count.posts,
      memberCount: space.memberCount || 0,
    };
  }

  async findBySlug(slug: string) {
    const space = await prisma.communitySpace.findUnique({
      where: { slug },
      include: {
        _count: {
          select: {
            posts: true,
          },
        },
      },
    });

    if (!space) {
      throw new NotFoundException('Space not found');
    }

    return {
      ...space,
      postCount: space._count.posts,
      memberCount: space.memberCount || 0,
    };
  }

  async create(data: {
    name: string;
    slug?: string;
    description?: string;
    visibility?: string;
    userId: string;
  }) {
    // Generate slug if not provided
    const slug = data.slug || this.generateSlug(data.name);

    // Check if slug already exists
    const existing = await prisma.communitySpace.findUnique({
      where: { slug },
    });

    if (existing) {
      throw new ForbiddenException('Space with this slug already exists');
    }

    return prisma.communitySpace.create({
      data: {
        name: data.name,
        slug,
        description: data.description,
        visibility: (data.visibility as SpaceVisibility) || SpaceVisibility.PUBLIC,
      },
      include: {
        _count: {
          select: {
            posts: true,
          },
        },
      },
    });
  }

  async update(id: string, _userId: string, data: { name?: string; description?: string }) {
    await this.findOne(id);

    // In a real implementation, check if user has permission to update
    // For now, we'll allow any authenticated user

    return prisma.communitySpace.update({
      where: { id },
      data,
    });
  }

  async delete(id: string, _userId: string) {
    await this.findOne(id);

    // In a real implementation, check if user has permission to delete
    // For now, we'll allow any authenticated user

    return prisma.communitySpace.delete({
      where: { id },
    });
  }

  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
}

