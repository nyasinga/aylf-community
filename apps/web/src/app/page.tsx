'use client';

import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { apiClient } from '@/lib/api-client';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { HeroSection } from '@/components/HeroSection';

export default function HomePage() {
  const { isAuthenticated } = useAuth();
  const [recentPosts, setRecentPosts] = useState<any[]>([]);
  const [spaces, setSpaces] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [postsData, spacesData] = await Promise.all([
        apiClient.getPosts().catch(() => []),
        apiClient.getSpaces().catch(() => []),
      ]);
      setRecentPosts(postsData.slice(0, 5));
      setSpaces(spacesData.slice(0, 6));
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Dark gradient overlay */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-dark-gray via-olive-green-900 to-dark-gray" />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <HeroSection />
      </section>

      {/* Content Section */}
      <section className="relative z-10 container mx-auto py-16 px-6">

        {/* Featured Spaces */}
        {spaces.length > 0 && (
          <section className="mb-16">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-bold text-white">Featured Spaces</h3>
              <Link
                href="/spaces"
                className="text-golden-yellow-400 hover:text-golden-yellow-500 font-semibold transition-colors"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {spaces.map((space, index) => (
                <Link
                  key={space.id}
                  href={`/spaces/${space.slug}`}
                  className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-golden-yellow-500/20"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h4 className="text-xl font-bold text-white mb-2">{space.name}</h4>
                  {space.description && (
                    <p className="text-white/70 mb-4 line-clamp-2">{space.description}</p>
                  )}
                  <div className="flex gap-4 text-sm text-white/60">
                    <span>{space.memberCount || 0} members</span>
                    <span>{space.postCount || 0} posts</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Recent Posts */}
        {recentPosts.length > 0 && (
          <section>
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-bold text-white">Recent Posts</h3>
              <Link
                href="/spaces"
                className="text-golden-yellow-400 hover:text-golden-yellow-500 font-semibold transition-colors"
              >
                View All →
              </Link>
            </div>
            <div className="space-y-4">
              {recentPosts.map((post, index) => (
                <Link
                  key={post.id}
                  href={`/posts/${post.id}`}
                  className="block bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all transform hover:scale-[1.02] hover:shadow-lg hover:shadow-golden-yellow-500/20"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h4 className="text-xl font-bold text-white mb-2">{post.title}</h4>
                  <p className="text-white/70 mb-4 line-clamp-2">{post.content}</p>
                  <div className="flex justify-between items-center text-sm text-white/60">
                    <span>
                      {post.author?.firstName} {post.author?.lastName} in {post.space?.name}
                    </span>
                    <div className="flex gap-4">
                      <span>👍 {post.likeCount || 0}</span>
                      <span>💬 {post.commentCount || 0}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {!loading && spaces.length === 0 && recentPosts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-white/80 mb-4">No content yet. Get started by creating a space!</p>
            {isAuthenticated && (
              <Link
                href="/spaces/new"
                className="inline-block bg-golden-yellow-500 text-black px-8 py-4 rounded-xl font-semibold hover:bg-golden-yellow-600 transition-all transform hover:scale-105 shadow-lg shadow-golden-yellow-500/30"
              >
                Create Your First Space
              </Link>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
