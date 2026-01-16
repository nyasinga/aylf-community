'use client';

import { useEffect, useState } from 'react';
import { apiClient } from '@/lib/api-client';
import Link from 'next/link';

interface Space {
  id: string;
  name: string;
  slug: string;
  description?: string;
  memberCount: number;
  postCount: number;
  createdAt: string;
}

export default function SpacesPage() {
  const [spaces, setSpaces] = useState<Space[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSpaces();
  }, []);

  const loadSpaces = async () => {
    try {
      const data = await apiClient.getSpaces();
      setSpaces(data);
    } catch (error) {
      console.error('Failed to load spaces:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-olive-green-50 flex items-center justify-center">
        <div className="text-olive-green-700">Loading spaces...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-olive-green-50">
      <div className="container mx-auto py-8 px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-olive-green-700">Community Spaces</h1>
          <Link
            href="/spaces/new"
            className="bg-golden-yellow-500 text-black px-6 py-2 rounded-lg uppercase font-semibold hover:bg-golden-yellow-600 transition-colors"
          >
            Create Space
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {spaces.map((space) => (
            <Link
              key={space.id}
              href={`/spaces/${space.slug}`}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 border-golden-yellow-500"
            >
              <h2 className="text-xl font-bold text-olive-green-700 mb-2">{space.name}</h2>
              {space.description && (
                <p className="text-gray-600 mb-4 line-clamp-2">{space.description}</p>
              )}
              <div className="flex gap-4 text-sm text-gray-500">
                <span>{space.memberCount} members</span>
                <span>{space.postCount} posts</span>
              </div>
            </Link>
          ))}
        </div>

        {spaces.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">No spaces yet. Be the first to create one!</p>
            <Link
              href="/spaces/new"
              className="inline-block bg-golden-yellow-500 text-black px-6 py-2 rounded-lg uppercase font-semibold hover:bg-golden-yellow-600 transition-colors"
            >
              Create Space
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

