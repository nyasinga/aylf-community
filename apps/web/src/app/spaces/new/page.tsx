'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import Link from 'next/link';

export default function NewSpacePage() {
  return (
    <ProtectedRoute>
      <NewSpaceForm />
    </ProtectedRoute>
  );
}

function NewSpaceForm() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    if (!slug) {
      setSlug(generateSlug(e.target.value));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Space name is required');
      return;
    }

    setSubmitting(true);
    try {
      const space = await apiClient.createSpace({
        name: name.trim(),
        slug: slug.trim() || generateSlug(name),
        description: description.trim() || undefined,
      });
      router.push(`/spaces/${space.slug}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create space');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-olive-green-50">
      <div className="container mx-auto py-8 px-4 max-w-2xl">
        <nav className="mb-6">
          <Link href="/spaces" className="text-golden-yellow-600 hover:underline">
            Spaces
          </Link>
          {' / '}
          <span className="text-gray-600">New Space</span>
        </nav>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-2xl font-bold text-olive-green-700 mb-6">Create New Space</h1>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Space Name *
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={handleNameChange}
                maxLength={100}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-golden-yellow-500"
                placeholder="Enter space name..."
              />
            </div>

            <div className="mb-6">
              <label htmlFor="slug" className="block text-sm font-medium text-gray-700 mb-2">
                URL Slug
              </label>
              <input
                id="slug"
                type="text"
                value={slug}
                onChange={(e) => setSlug(generateSlug(e.target.value))}
                maxLength={100}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-golden-yellow-500"
                placeholder="url-slug"
              />
              <p className="text-xs text-gray-500 mt-1">
                This will be used in the URL: /spaces/{slug || 'your-slug'}
              </p>
            </div>

            <div className="mb-6">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                maxLength={500}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-golden-yellow-500"
                placeholder="Describe what this space is about..."
              />
              <p className="text-xs text-gray-500 mt-1">{description.length}/500 characters</p>
            </div>

            <div className="flex gap-4 justify-end">
              <Link
                href="/spaces"
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className="bg-golden-yellow-500 text-black px-6 py-2 rounded-lg uppercase font-semibold hover:bg-golden-yellow-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Creating...' : 'Create Space'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

