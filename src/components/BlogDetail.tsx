import React, { useState } from 'react';
import { ArrowLeft, Calendar, Clock, User, MessageSquare, Send, Check, Tag } from 'lucide-react';
import { BlogPost, BlogComment } from '../types';

interface DetailProps {
  post: BlogPost;
  onNavigate: (path: string) => void;
  onAddComment: (postId: string, comment: Omit<BlogComment, 'id' | 'date' | 'approved'>) => void;
}

export default function BlogDetail({ post, onNavigate, onAddComment }: DetailProps) {
  const [commentName, setCommentName] = useState('');
  const [commentEmail, setCommentEmail] = useState('');
  const [commentContent, setCommentContent] = useState('');
  const [commentSubmitted, setCommentSubmitted] = useState(false);

  // Estimations
  const words = post.content.split(/\s+/).length;
  const readTime = Math.ceil(words / 200) + " min read";

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName || !commentEmail || !commentContent) return;

    onAddComment(post.id, {
      authorName: commentName,
      authorEmail: commentEmail,
      content: commentContent
    });

    setCommentName('');
    setCommentEmail('');
    setCommentContent('');
    setCommentSubmitted(true);
    setTimeout(() => setCommentSubmitted(false), 4000);
  };

  const approvedComments = post.comments.filter(c => c.approved);

  return (
    <article id="blog-detail-root" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 bg-[#050505]">
      
      {/* Back to feed */}
      <button
        id="btn-back-blog"
        onClick={() => onNavigate('/blog')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white mb-8 transition cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Journal
      </button>

      {/* Article Header */}
      <header className="space-y-6">
        <div className="inline-flex items-center gap-1 rounded border border-blue-500/30 bg-blue-500/5 px-2.5 py-1 text-[10px] font-bold text-blue-400 uppercase tracking-widest">
          {post.category}
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
          {post.title}
        </h1>

        {/* Author Metadata Row */}
        <div className="flex flex-wrap items-center gap-6 border-y border-white/10 py-4 text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <img 
              src={post.author.avatar} 
              alt={post.author.name} 
              className="h-8 w-8 rounded-full object-cover border border-white/10"
              referrerPolicy="no-referrer"
            />
            <div>
              <span className="block font-bold text-gray-200">{post.author.name}</span>
              <span className="text-[10px] text-gray-500">{post.author.role}</span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4 text-gray-500" />
            <span>Published: {post.publishDate}</span>
          </div>

          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4 text-gray-500" />
            <span>{readTime}</span>
          </div>
        </div>
      </header>

      {/* Featured Banner */}
      <div className="my-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d]">
        <img 
          src={post.featuredImage} 
          alt={post.title} 
          className="aspect-video w-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Article Body Content */}
      <div className="prose prose-invert max-w-none text-gray-300 text-sm leading-relaxed space-y-6">
        {/* Render paragraphs cleanly */}
        {post.content.split('\n\n').map((para, idx) => {
          if (para.startsWith('###')) {
            return (
              <h3 key={idx} className="text-lg font-bold text-white tracking-tight mt-6 pt-4 border-b border-white/10 pb-1.5">
                {para.replace('###', '').trim()}
              </h3>
            );
          }
          if (para.startsWith('-')) {
            return (
              <ul key={idx} className="list-disc pl-5 space-y-2 text-gray-400 text-xs sm:text-sm">
                {para.split('\n').map((li, lIdx) => (
                  <li key={lIdx}>{li.replace('-', '').trim()}</li>
                ))}
              </ul>
            );
          }
          if (para.match(/^\d+\./)) {
            return (
              <ol key={idx} className="list-decimal pl-5 space-y-2 text-gray-400 text-xs sm:text-sm">
                {para.split('\n').map((li, lIdx) => (
                  <li key={lIdx}>{li.replace(/^\d+\./, '').trim()}</li>
                ))}
              </ol>
            );
          }
          return <p key={idx} className="text-gray-400 text-xs sm:text-sm leading-relaxed">{para}</p>;
        })}
      </div>

      {/* Tags Row */}
      {post.tags.length > 0 && (
        <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-white/10 pt-6">
          <Tag className="h-4 w-4 text-gray-500 shrink-0" />
          {post.tags.map((t, idx) => (
            <span key={idx} className="rounded bg-white/5 border border-white/10 px-2.5 py-1 text-[10px] font-mono text-gray-400 font-semibold uppercase">
              #{t}
            </span>
          ))}
        </div>
      )}

      {/* Comments Section */}
      <section id="comments-block" className="mt-16 border-t border-white/10 pt-10 space-y-8">
        <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-blue-400" />
          Comments ({approvedComments.length})
        </h3>

        {/* Existing Comments list */}
        {approvedComments.length > 0 ? (
          <div className="space-y-4">
            {approvedComments.map((com) => (
              <div key={com.id} className="rounded-xl border border-white/10 bg-[#0a0a0a] p-5 space-y-2 text-left shadow-md shadow-black/30">
                <div className="flex items-center justify-between text-xs">
                  <strong className="text-white">{com.authorName}</strong>
                  <span className="text-gray-500 font-mono text-[10px]">{com.date}</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {com.content}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-500 italic">No comments published yet. Be the first to express feedback!</p>
        )}

        {/* New Comment Submission Form */}
        <form onSubmit={handleSubmitComment} className="rounded-2xl border border-white/10 bg-white/[0.01] p-6 space-y-4 text-left shadow-lg">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-200">Submit Article Feedback</h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-1.5">Full Name</label>
              <input 
                id="comment-name"
                type="text" 
                required
                value={commentName}
                onChange={(e) => setCommentName(e.target.value)}
                placeholder="Marcus Aurelius"
                className="w-full rounded-lg border border-white/10 bg-[#050505] py-2 px-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-1.5">Email Address</label>
              <input 
                id="comment-email"
                type="email" 
                required
                value={commentEmail}
                onChange={(e) => setCommentEmail(e.target.value)}
                placeholder="marcus@rome.org"
                className="w-full rounded-lg border border-white/10 bg-[#050505] py-2 px-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-1.5">Feedback Message</label>
            <textarea 
              id="comment-text"
              rows={3}
              required
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
              placeholder="Provide constructive review comments here..."
              className="w-full rounded-lg border border-white/10 bg-[#050505] py-2 px-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[10px] text-gray-500 leading-normal">
              * Comments undergo administrative validation prior to listing.
            </span>
            <button
              id="btn-comment-submit"
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-gray-200 px-5 py-2.5 text-xs font-bold text-black transition cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              Post Comment
            </button>
          </div>

          {commentSubmitted && (
            <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 flex items-center gap-2 text-emerald-400 text-xs">
              <Check className="h-4 w-4" />
              Feedback received successfully. It will display here once verified.
            </div>
          )}
        </form>

      </section>

    </article>
  );
}
