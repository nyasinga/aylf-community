'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { formatRelativeTime } from '@/lib/utils';

interface Comment {
  id: string;
  content: string;
  author: {
    id: string;
    username: string;
    firstName: string;
    lastName: string;
    avatarUrl?: string;
  };
  likeCount: number;
  createdAt: string;
  replies?: Comment[];
}

interface Post {
  id: string;
  title: string;
  content: string;
  author: {
    id: string;
    username: string;
    firstName: string;
    lastName: string;
    avatarUrl?: string;
  };
  space: {
    id: string;
    name: string;
    slug: string;
  };
  likeCount: number;
  commentCount: number;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const postId = params?.id as string;

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (postId) {
      loadPost();
      loadComments();
    }
  }, [postId]);

  const loadPost = async () => {
    try {
      const data = await apiClient.getPost(postId);
      setPost(data);
    } catch (error) {
      console.error('Failed to load post:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadComments = async () => {
    try {
      const data = await apiClient.getComments(postId);
      setComments(data);
    } catch (error) {
      console.error('Failed to load comments:', error);
    }
  };

  const handleSubmitComment = async (e: React.FormEvent, parentId?: string) => {
    e.preventDefault();
    if (!newComment.trim() || !isAuthenticated) return;

    setSubmitting(true);
    try {
      await apiClient.createComment({
        postId,
        content: newComment,
        parentId,
      });
      setNewComment('');
      loadComments();
      loadPost(); // Refresh to update comment count
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to post comment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeletePost = async () => {
    if (!confirm('Are you sure you want to delete this post?')) return;

    try {
      await apiClient.deletePost(postId);
      router.push(`/spaces/${post?.space.slug}`);
    } catch (error) {
      alert('Failed to delete post');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-olive-green-50 flex items-center justify-center">
        <div className="text-olive-green-700">Loading post...</div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-olive-green-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-olive-green-700 mb-4">Post not found</h1>
          <Link href="/spaces" className="text-golden-yellow-600 hover:underline">
            Back to Spaces
          </Link>
        </div>
      </div>
    );
  }

  const canEdit = user?.id === post.author.id;

  return (
    <div className="min-h-screen bg-olive-green-50">
      <div className="container mx-auto py-8 px-4 max-w-4xl">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <Link
            href="/spaces"
            className="text-golden-yellow-600 hover:underline"
          >
            Spaces
          </Link>
          {' / '}
          <Link
            href={`/spaces/${post.space.slug}`}
            className="text-golden-yellow-600 hover:underline"
          >
            {post.space.name}
          </Link>
          {' / '}
          <span className="text-gray-600">Post</span>
        </nav>

        {/* Post */}
        <article className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold text-olive-green-700 mb-2">{post.title}</h1>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>
                  By {post.author.firstName} {post.author.lastName} (@{post.author.username})
                </span>
                <span>•</span>
                <span>{formatRelativeTime(post.createdAt)}</span>
                <span>•</span>
                <span>{post.viewCount} views</span>
              </div>
            </div>
            {canEdit && (
              <div className="flex gap-2">
                <button
                  onClick={() => router.push(`/posts/${postId}/edit`)}
                  className="text-sm text-gray-600 hover:text-olive-green-700"
                >
                  Edit
                </button>
                <button
                  onClick={handleDeletePost}
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  Delete
                </button>
              </div>
            )}
          </div>

          <div className="prose max-w-none mb-6">
            <p className="text-gray-700 whitespace-pre-wrap">{post.content}</p>
          </div>

          <div className="flex gap-6 pt-4 border-t">
            <button className="flex items-center gap-2 text-gray-600 hover:text-olive-green-700">
              <span>👍</span>
              <span>{post.likeCount}</span>
            </button>
            <div className="flex items-center gap-2 text-gray-600">
              <span>💬</span>
              <span>{post.commentCount} comments</span>
            </div>
          </div>
        </article>

        {/* Comments Section */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-olive-green-700 mb-6">
            Comments ({comments.length})
          </h2>

          {/* Add Comment Form */}
          {isAuthenticated ? (
            <form onSubmit={handleSubmitComment} className="mb-8">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment..."
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-golden-yellow-500 mb-4"
              />
              <button
                type="submit"
                disabled={submitting || !newComment.trim()}
                className="bg-golden-yellow-500 text-black px-6 py-2 rounded-lg uppercase font-semibold hover:bg-golden-yellow-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Posting...' : 'Post Comment'}
              </button>
            </form>
          ) : (
            <div className="mb-8 p-4 bg-gray-100 rounded-lg text-center">
              <p className="text-gray-600 mb-2">Please log in to comment</p>
              <Link
                href="/login"
                className="text-golden-yellow-600 hover:underline font-semibold"
              >
                Login
              </Link>
            </div>
          )}

          {/* Comments List */}
          <div className="space-y-6">
            {comments
              .filter((c) => !c.replies || c.replies.length === 0)
              .map((comment) => (
                <CommentItem
                  key={comment.id}
                  comment={comment}
                  postId={postId}
                  allComments={comments}
                  onUpdate={loadComments}
                  user={user}
                />
              ))}
          </div>

          {comments.length === 0 && (
            <p className="text-center text-gray-600 py-8">No comments yet. Be the first to comment!</p>
          )}
        </div>
      </div>
    </div>
  );
}

function CommentItem({
  comment,
  postId,
  allComments,
  onUpdate,
  user,
}: {
  comment: Comment;
  postId: string;
  allComments: Comment[];
  onUpdate: () => void;
  user: any;
}) {
  const [showReply, setShowReply] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const replies = allComments.filter((c: any) => c.parentId === comment.id);

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyContent.trim()) return;

    setSubmitting(true);
    try {
      await apiClient.createComment({
        postId,
        content: replyContent,
        parentId: comment.id,
      });
      setReplyContent('');
      setShowReply(false);
      onUpdate();
    } catch (error) {
      alert('Failed to post reply');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this comment?')) return;
    try {
      await apiClient.deleteComment(comment.id);
      onUpdate();
    } catch (error) {
      alert('Failed to delete comment');
    }
  };

  const canEdit = user?.id === comment.author.id;

  return (
    <div className="border-l-4 border-olive-green-200 pl-4">
      <div className="flex justify-between items-start mb-2">
        <div>
          <span className="font-semibold text-olive-green-700">
            {comment.author.firstName} {comment.author.lastName}
          </span>
          <span className="text-gray-500 text-sm ml-2">
            @{comment.author.username} • {formatRelativeTime(comment.createdAt)}
          </span>
        </div>
        {canEdit && (
          <button
            onClick={handleDelete}
            className="text-xs text-red-600 hover:text-red-700"
          >
            Delete
          </button>
        )}
      </div>
      <p className="text-gray-700 mb-3 whitespace-pre-wrap">{comment.content}</p>
      <div className="flex gap-4 items-center mb-4">
        <button className="text-sm text-gray-600 hover:text-olive-green-700">
          👍 {comment.likeCount}
        </button>
        {user && (
          <button
            onClick={() => setShowReply(!showReply)}
            className="text-sm text-golden-yellow-600 hover:underline"
          >
            Reply
          </button>
        )}
      </div>

      {showReply && user && (
        <form onSubmit={handleReply} className="mb-4">
          <textarea
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            placeholder="Write a reply..."
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-golden-yellow-500 mb-2"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={submitting || !replyContent.trim()}
              className="bg-golden-yellow-500 text-black px-4 py-1 rounded text-sm font-semibold hover:bg-golden-yellow-600 disabled:opacity-50"
            >
              Post Reply
            </button>
            <button
              type="button"
              onClick={() => {
                setShowReply(false);
                setReplyContent('');
              }}
              className="px-4 py-1 rounded text-sm text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Nested Replies */}
      {replies.length > 0 && (
        <div className="ml-8 mt-4 space-y-4">
          {replies.map((reply: Comment) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              postId={postId}
              allComments={allComments}
              onUpdate={onUpdate}
              user={user}
            />
          ))}
        </div>
      )}
    </div>
  );
}

