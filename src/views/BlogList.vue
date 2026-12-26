<template>
  <div class="blog-page min-h-screen">
    <!-- Hero Section -->
    <div class="bg-gradient-to-b from-blue-50 to-white pt-20 pb-16 px-4">
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">File Management &amp; Bulk Renaming Blog</h1>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Actionable tips, naming conventions, and step-by-step tutorials on bulk file renaming, AI folder organization, and photography archive workflows.
        </p>
      </div>
    </div>

    <!-- Blog Posts Grid -->
    <div class="max-w-6xl mx-auto px-4 py-12">
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <router-link
          v-for="post in blogPosts"
          :key="post.slug"
          :to="`/blog/${post.slug}`"
          class="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
        >
          <div class="h-48 bg-gradient-to-br flex items-center justify-center text-6xl" :class="post.bgClass">
            {{ post.emoji }}
          </div>
          <div class="p-6">
            <div class="text-xs text-blue-600 font-medium uppercase tracking-wide mb-2">{{ post.category }}</div>
            <h2 class="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
              {{ post.title }}
            </h2>
            <p class="text-gray-600 text-sm mb-4">{{ post.excerpt }}</p>
            <div class="text-sm text-gray-400">{{ post.date }}</div>
          </div>
        </router-link>
      </div>

      <!-- Tool Hub Callout -->
      <section class="mt-16 bg-gray-50 rounded-2xl border border-gray-100 p-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Try Our Free Browser-Based File Tools</h2>
        <p class="text-gray-600 mb-6">
          Put these naming and organization workflows into practice immediately. Every tool runs 100% locally in your browser with zero file uploads.
        </p>
        <div class="flex flex-wrap gap-4">
          <router-link to="/" class="px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
            Bulk Rename Utility
          </router-link>
          <router-link to="/file-organizer" class="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            AI File Organizer
          </router-link>
          <router-link to="/photo-renamer" class="px-4 py-2 bg-white border border-gray-200 text-gray-800 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
            Photo Renamer
          </router-link>
          <router-link to="/duplicate-finder" class="px-4 py-2 bg-white border border-gray-200 text-gray-800 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
            Duplicate Finder
          </router-link>
          <router-link to="/file-cleaner" class="px-4 py-2 bg-white border border-gray-200 text-gray-800 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
            File Cleaner
          </router-link>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { applyRouteSeo } from '@/seo/head'

const blogPosts = [
  {
    slug: 'ultimate-guide-bulk-file-renaming',
    title: 'The Ultimate Guide to Bulk File Renaming',
    excerpt: 'Learn how to efficiently rename hundreds of files at once using natural language AI prompts, prefixes, sequential numbering, and regex rules.',
    category: 'Tutorial',
    date: 'Updated December 2026',
    emoji: '📝',
    bgClass: 'from-blue-100 to-blue-200'
  },
  {
    slug: 'ai-file-organization-tips',
    title: 'How AI is Revolutionizing File Organization',
    excerpt: 'Discover how artificial intelligence can automatically categorize and organize your messy downloads, documents, and project folders locally.',
    category: 'Insights',
    date: 'Updated December 2026',
    emoji: '📂',
    bgClass: 'from-purple-100 to-purple-200'
  },
  {
    slug: 'photo-renaming-best-practices',
    title: 'Photo Renaming Best Practices for Photographers',
    excerpt: 'Professional tips for naming, dating, sequencing, and backing up your photo library across weddings, shoots, and client archives.',
    category: 'Photography',
    date: 'Updated December 2026',
    emoji: '📸',
    bgClass: 'from-green-100 to-green-200'
  }
]

onMounted(() => {
  applyRouteSeo('/blog')
})
</script>
