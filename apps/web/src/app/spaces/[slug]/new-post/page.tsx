'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import { useAuth } from '@/contexts/AuthContext';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import Link from 'next/link';

export default function NewPostPage() {
  return (
    <ProtectedRoute>
      <NewPostForm />
    </ProtectedRoute>
  );
}

function NewPostForm() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;
  const { user } = useAuth();

  const [space, setSpace] = useState<any>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadSpace();
  }, [slug]);

  const loadSpace = async () => {
    try {
      const data = await apiClient.getSpaceBySlug(slug);
      setSpace(data);
    } catch (error) {
      console.error('Failed to load space:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim() || !content.trim()) {
      setError('Please fill in all fields');
      return;
    }

    setSubmitting(true);
    try {
      await apiClient.createPost({
        spaceId: space.id,
        title: title.trim(),
        content: content.trim(),
      });
      router.push(`/spaces/${slug}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create post');
    } finally {
      setSubmitting(false);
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
          <Link href="/spaces" className="text-golden-yellow-600 hover:underline">
            Back to Spaces
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-olive-green-50">
      <div className="container mx-auto py-8 px-4 max-w-4xl">
        <nav className="mb-6">
          <Link href="/spaces" className="text-golden-yellow-600 hover:underline">
            Spaces
          </Link>
          {' / '}
          <Link href={`/spaces/${slug}`} className="text-golden-yellow-600 hover:underline">
            {space.name}
          </Link>
          {' / '}
          <span className="text-gray-600">New Post</span>
        </nav>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-2xl font-bold text-olive-green-700 mb-6">Create New Post</h1>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Title
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={200}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-golden-yellow-500"
                placeholder="Enter post title..."
              />
              <p className="text-xs text-gray-500 mt-1">{title.length}/200 characters</p>
            </div>

            <div className="mb-6">
              <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                Content
              </label>
              <textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={15}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-golden-yellow-500"
                placeholder="Write your post content..."
              />
            </div>

            <div className="flex gap-4 justify-end">
              <Link
                href={`/spaces/${slug}`}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className="bg-golden-yellow-500 text-black px-6 py-2 rounded-lg uppercase font-semibold hover:bg-golden-yellow-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Creating...' : 'Create Post'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

