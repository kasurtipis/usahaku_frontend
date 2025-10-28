// / app/blog/page.tsx (LIST BLOG PAGE)
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";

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

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/blogs", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      });
      const data = await response.json();
      setBlogs(data.data || []);
      setError(null);
    } catch (err) {
      setError("Gagal memuat data blog");
      console.error("Error fetching blogs:", err);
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

  const truncateContent = (content: string, maxLength: number = 150) => {
    if (content.length <= maxLength) return content;
    return content.substr(0, maxLength) + "...";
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

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-2xl shadow-lg">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">⚠️</span>
          </div>
          <p className="text-red-600 text-lg font-semibold mb-2">{error}</p>
          <button
            onClick={fetchBlogs}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Navbar */}
      <Navbar />
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">Daftar Artikel</h1>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Jelajahi koleksi artikel menarik seputar teknologi, programming, dan pengembangan web
            </p>
            <div className="flex items-center justify-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>{blogs.length} Artikel Tersedia</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Blog Grid Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-slate-800 mb-2">
            Artikel Terbaru
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <Link href={`/blog/${blog.slug}`} key={blog.id}>
              <article className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:-translate-y-2 cursor-pointer h-full">
                {/* Card Header */}
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 text-white">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold">
                      {blog.category.title}
                    </span>
                    <div className="flex items-center gap-1 text-sm">
                      <span>👁️</span>
                      <span>{blog.visitor}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2 line-clamp-2 group-hover:text-blue-100 transition">
                    {blog.title}
                  </h3>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <p className="text-slate-600 mb-4 line-clamp-3 leading-relaxed">
                    {truncateContent(blog.content)}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {blog.tag.split(",").map((tag, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium hover:bg-slate-200 transition"
                      >
                        <span>🏷️</span>
                        {tag.trim()}
                      </span>
                    ))}
                  </div>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <span>👤</span>
                      <span className="font-medium">{blog.author}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-slate-500">
                      <span>💬</span>
                      <span>{blog.comments.length}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-400 mt-3">
                    <span>📅</span>
                    <span>{formatDate(blog.created_at)}</span>
                  </div>

                  {/* Read More Button */}
                  <button className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all">
                    <span>Baca Selengkapnya</span>
                    <span>→</span>
                  </button>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {blogs.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-2xl font-bold text-slate-700 mb-2">
              Belum Ada Artikel
            </h3>
            <p className="text-slate-500">Artikel akan segera ditambahkan</p>
          </div>
        )}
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
