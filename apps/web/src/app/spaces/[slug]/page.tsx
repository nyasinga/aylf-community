'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import Link from 'next/link';
import { formatRelativeTime } from '@/lib/utils';

interface Post {
  id: string;
  title: string;
  content: string;
  author: {
    username: string;
    firstName: string;
    lastName: string;
  };
  space: {
    id: string;
    name: string;
    slug: string;
  };
  likeCount: number;
  commentCount: number;
  createdAt: string;
}

interface Space {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export default function SpaceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;
  
  const [space, setSpace] = useState<Space | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      loadSpace();
    }
  }, [slug]);

  useEffect(() => {
    if (space) {
      loadPosts();
    }
  }, [space]);

  const loadSpace = async () => {
    try {
      const data = await apiClient.getSpaceBySlug(slug);
      setSpace(data);
    } catch (error) {
      console.error('Failed to load space:', error);
      setLoading(false);
    }
  };

  const loadPosts = async () => {
    try {
      const data = await apiClient.getPosts(space!.id);
      setPosts(data);
    } catch (error) {
      console.error('Failed to load posts:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-olive-green-50 flex items-center justify-center">
        <div className="text-olive-green-700">Loading...</div>
      </div>
    );
  }

  if (!space) {
    return (
      <div className="min-h-screen bg-olive-green-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-olive-green-700 mb-4">Space not found</h1>
          <Link
            href="/spaces"
            className="text-golden-yellow-600 hover:underline"
          >
            Back to Spaces
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-olive-green-50">
      <div className="container mx-auto py-8 px-4">
        <div className="mb-8">
          <Link
            href="/spaces"
            className="text-golden-yellow-600 hover:underline mb-4 inline-block"
          >
            ← Back to Spaces
          </Link>
          <h1 className="text-3xl font-bold text-olive-green-700 mb-2">{space.name}</h1>
          {space.description && (
            <p className="text-gray-600">{space.description}</p>
          )}
        </div>

        <div className="flex justify-end mb-6">
          <Link
            href={`/spaces/${slug}/new-post`}
            className="bg-golden-yellow-500 text-black px-6 py-2 rounded-lg uppercase font-semibold hover:bg-golden-yellow-600 transition-colors"
          >
            New Post
          </Link>
        </div>

        <div className="space-y-4">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/posts/${post.id}`}
              className="block bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h2 className="text-xl font-bold text-olive-green-700 mb-2">{post.title}</h2>
              <p className="text-gray-600 mb-4 line-clamp-3">{post.content}</p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>
                  By {post.author.firstName} {post.author.lastName} (@{post.author.username}) • {formatRelativeTime(post.createdAt)}
                </span>
                <div className="flex gap-4">
                  <span>👍 {post.likeCount || 0}</span>
                  <span>💬 {post.commentCount || 0}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-600 mb-4">No posts yet. Be the first to post!</p>
            <Link
              href={`/spaces/${slug}/new-post`}
              className="inline-block bg-golden-yellow-500 text-black px-6 py-2 rounded-lg uppercase font-semibold hover:bg-golden-yellow-600 transition-colors"
            >
              Create Post
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
