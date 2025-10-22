// app/blog/[slug]/page.tsx (BLOG DETAIL PAGE)
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

interface Category {
  id: number;
  title: string;
  slug: string;
}

interface Comment {
  id: number;
  username: string;
  title: string;
  content: string;
}

interface Blog {
  id: number;
  slug: string;
  title: string;
  author: string;
  content: string;
  visitor: number;
  tag: string;
  created_at: string;
  category: Category;
  comments: Comment[];
}

export default function BlogDetail() {
  const params = useParams();
  const slug = params.slug as string;

  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchBlogDetail();
  }, [slug]);

  const fetchBlogDetail = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/blogs/${slug}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      });
      const data = await response.json();
      setBlog(data.data || null);
      setError(null);
    } catch (err) {
      setError("Gagal memuat artikel");
      console.error("Error fetching blog detail:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 text-lg">Memuat artikel...</p>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/blog">
            <button className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:text-blue-700 font-semibold mb-8">
              <span>←</span>
              <span>Kembali ke Blog</span>
            </button>
          </Link>
        </div>

        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center bg-white p-8 rounded-2xl shadow-lg">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">⚠️</span>
            </div>
            <p className="text-red-600 text-lg font-semibold mb-2">
              {error || "Artikel tidak ditemukan"}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Header Navigation */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">

          <Link href="/blog">
            <button className="px-4 py-2 text-slate-600 hover:text-slate-800 font-semibold flex items-center gap-2">
              <span>←</span>
              <span>Kembali</span>
            </button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Article Header */}
        <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Category & Meta Info */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8">
            <div className="flex items-center gap-4 mb-4">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                {blog.category.title}
              </span>
              <div className="flex items-center gap-2 text-sm">
                <span>👁️</span>
                <span>{blog.visitor} views</span>
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
            <div className="flex items-center justify-between text-blue-100 text-sm">
              <div className="flex items-center gap-2">
                <span>👤</span>
                <span>{blog.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>📅</span>
                <span>{formatDate(blog.created_at)}</span>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="p-8">
            <div className="prose prose-lg max-w-none mb-8 text-slate-700 leading-relaxed whitespace-pre-wrap">
              {blog.content}
            </div>

            {/* Tags */}
            <div className="border-t border-slate-200 pt-8 mb-8">
              <h3 className="text-sm font-semibold text-slate-500 mb-4">Tags:</h3>
              <div className="flex flex-wrap gap-2">
                {blog.tag.split(",").map((tag, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 text-slate-700 rounded-full text-sm font-medium hover:from-blue-200 hover:to-indigo-200 transition"
                  >
                    <span>🏷️</span>
                    {tag.trim()}
                  </span>
                ))}
              </div>
            </div>

            {/* Comments Section */}
            <div className="border-t border-slate-200 pt-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">
                Komentar ({blog.comments.length})
              </h2>

              {blog.comments.length > 0 ? (
                <div className="space-y-4">
                  {blog.comments.map((comment) => (
                    <div
                      key={comment.id}
                      className="bg-slate-50 rounded-lg p-4 border border-slate-200"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-slate-800">
                          {comment.username}
                        </h4>
                      </div>
                      <h5 className="text-sm font-medium text-slate-600 mb-2">
                        {comment.title}
                      </h5>
                      <p className="text-slate-600">{comment.content}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500 text-center py-8">
                  Belum ada komentar. Jadilah yang pertama berkomentar!
                </p>
              )}
            </div>
          </div>
        </article>

        {/* Navigation */}
        <div className="mt-12 flex justify-center">
          <Link href="/blog">
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all">
              ← Kembali ke Daftar Artikel
            </button>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-2">BlogKu</h3>
            <p className="text-slate-400 mb-4">
              Platform berbagi pengetahuan teknologi
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}