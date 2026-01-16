'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { apiClient } from '@/lib/api-client';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

function DashboardContent() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    spaces: 0,
    posts: 0,
    comments: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [spaces, posts] = await Promise.all([
        apiClient.getSpaces().catch(() => []),
        apiClient.getPosts().catch(() => []),
      ]);
      setStats({
        spaces: spaces.length,
        posts: posts.length,
        comments: 0, // TODO: Add user-specific comment count
      });
    } catch (error) {
      console.error('Failed to load stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-olive-green-50">
      <div className="container mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-olive-green-700 mb-8">
          Welcome back, {user?.firstName}!
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-golden-yellow-500">
            <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">Spaces</h3>
            <p className="text-3xl font-bold text-olive-green-700">{stats.spaces}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-olive-green-500">
            <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">Posts</h3>
            <p className="text-3xl font-bold text-olive-green-700">{stats.posts}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-golden-yellow-500">
            <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">Comments</h3>
            <p className="text-3xl font-bold text-olive-green-700">{stats.comments}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-olive-green-700 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                href="/spaces/new"
                className="block w-full bg-golden-yellow-500 text-black px-6 py-3 rounded-lg uppercase font-semibold hover:bg-golden-yellow-600 transition-colors text-center"
              >
                Create New Space
              </Link>
              <Link
                href="/spaces"
                className="block w-full border-2 border-olive-green-500 text-olive-green-700 px-6 py-3 rounded-lg uppercase font-semibold hover:bg-olive-green-50 transition-colors text-center"
              >
                Browse Spaces
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-olive-green-700 mb-4">Your Profile</h2>
            <div className="space-y-2">
              <p className="text-gray-700">
                <span className="font-semibold">Name:</span> {user?.firstName} {user?.lastName}
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">Username:</span> @{user?.username}
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">Email:</span> {user?.email}
              </p>
              <Link
                href="/profile"
                className="inline-block mt-4 text-golden-yellow-600 hover:underline font-semibold"
              >
                Edit Profile →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

