"use client";

import React from "react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Navbar */}
      

      {/* Hero Section */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="text-center">
            <h1 className="text-6xl font-bold mb-6">Selamat Datang di BlogKu</h1>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
              Platform berbagi pengetahuan tentang teknologi, programming, dan pengembangan web. 
              Baca artikel menarik dari para expert di bidangnya.
            </p>
            <Link href="/blog">
              <button className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105">
                <span>Baca Artikel Sekarang</span>
                <span>→</span>
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Mengapa BlogKu?</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Konten Berkualitas</h3>
            <p className="text-slate-600">
              Artikel ditulis oleh expert dengan pengalaman bertahun-tahun di industri teknologi.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2">
            <div className="text-4xl mb-4">💡</div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Tips & Trik Praktis</h3>
            <p className="text-slate-600">
              Dapatkan tips dan trik langsung yang bisa langsung Anda terapkan dalam project.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Selalu Update</h3>
            <p className="text-slate-600">
              Artikel baru setiap minggu mengikuti perkembangan teknologi terkini.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Siap untuk Belajar?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Jelajahi ribuan artikel menarik dan tingkatkan skill programming Anda hari ini.
          </p>
          <Link href="/blog">
            <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105">
              Mulai Baca Sekarang
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold mb-2">BlogKu</h3>
          <p className="text-slate-400">
            Platform berbagi pengetahuan teknologi © 2024
          </p>
        </div>
      </footer>
    </div>
  );
}