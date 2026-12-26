<template>
  <div class="flex flex-col justify-center py-0 px-4 mx-auto leading-6 text-black min-h-screen pb-16">
    <div class="px-4 pt-20 text-2xl font-bold text-center md:text-4xl lg:text-6xl">
      <h1 class="px-4">Duplicate File Finder - Find and Remove Duplicates</h1>
    </div>
    <div class="text-center text-gray-600 mt-4 mb-12 max-w-3xl mx-auto">
      <p class="text-lg">
        Quickly identify and remove duplicate files to free up disk space. Scan folders locally in your browser and spot identical copies based on real file content, not just filenames.
      </p>
    </div>

    <div class="mx-auto max-w-4xl text-center w-full">
      <div class="coming-soon-container">
        <div class="icon-large">🔍</div>
        <h2 class="text-3xl font-bold mb-4">Coming Soon!</h2>
        <p class="text-xl text-white/90 mb-8">
          We're working hard on this local browser tool. Duplicate File Finder will help you:
        </p>

        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">📊</div>
            <h3>Smart Detection</h3>
            <p>Find duplicates based on exact byte size and local SHA-256 content hashes</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">⚡</div>
            <h3>Fast Scanning</h3>
            <p>Pre-group by file size so large photo and download directories scan in seconds</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🎯</div>
            <h3>Safe Removal</h3>
            <p>Preview every duplicate group side-by-side before choosing which copy to keep</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📈</div>
            <h3>Space Analysis</h3>
            <p>See exact megabytes and gigabytes you can reclaim across folders</p>
          </div>
        </div>

        <div class="mt-12">
          <p class="text-white/90 mb-4">In the meantime, use our live local tools:</p>
          <div class="flex gap-4 justify-center flex-wrap">
            <router-link to="/" class="cta-button">
              📝 Batch Rename Utility
            </router-link>
            <router-link to="/file-organizer" class="cta-button">
              📁 AI File Organizer
            </router-link>
            <router-link to="/photo-renamer" class="cta-button">
              📸 Photo Renamer
            </router-link>
            <router-link to="/file-cleaner" class="cta-button">
              🧹 File Cleaner
            </router-link>
          </div>
        </div>
      </div>

      <!-- Practical Workflow & FAQ Section -->
      <section class="mt-12 text-left bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6">
        <h2 class="text-2xl font-bold text-gray-900">How to Prevent Duplicate Files Today</h2>
        <p class="text-gray-600 leading-relaxed">
          Most duplicate photos and documents happen when files keep generic names like <code>IMG_1234.JPG</code> or <code>report (1).pdf</code> across multiple folders. Standardizing filenames with ISO dates (<code>YYYY-MM-DD_</code>) using our
          <router-link to="/" class="text-blue-600 hover:underline font-medium">Bulk Rename Utility</router-link>
          and consolidating downloads with
          <router-link to="/file-organizer" class="text-blue-600 hover:underline font-medium">AI File Organizer</router-link>
          immediately cuts down accidental duplicates.
        </p>

        <h2 class="text-2xl font-bold text-gray-900 pt-2">Frequently Asked Questions</h2>
        <div class="space-y-4">
          <div class="p-4 bg-gray-50 rounded-lg">
            <h3 class="font-bold text-gray-900 mb-1">How will Duplicate File Finder detect identical files?</h3>
            <p class="text-sm text-gray-600">
              It compares file sizes first and then computes local cryptographic hashes (such as SHA-256) directly in your browser, identifying true duplicates even when filenames differ.
            </p>
          </div>
          <div class="p-4 bg-gray-50 rounded-lg">
            <h3 class="font-bold text-gray-900 mb-1">Are my files uploaded during duplicate scanning?</h3>
            <p class="text-sm text-gray-600">
              Never. Just like our Bulk Rename Utility and AI File Organizer, all scanning and hash comparisons run 100% locally on your computer.
            </p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { applyRouteSeo } from '@/seo/head'

onMounted(() => {
  applyRouteSeo('/duplicate-finder')
})
</script>

<style scoped>
.coming-soon-container {
  padding: 60px 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
}

.icon-large {
  font-size: 96px;
  margin-bottom: 20px;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.08);
  }
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
  margin: 40px 0;
}

.feature-card {
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(10px);
  padding: 24px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  transition: transform 0.3s, box-shadow 0.3s;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.feature-icon {
  font-size: 40px;
  margin-bottom: 12px;
}

.feature-card h3 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
}

.feature-card p {
  font-size: 14px;
  opacity: 0.95;
}

.cta-button {
  display: inline-block;
  padding: 12px 24px;
  background: white;
  color: #4f46e5;
  font-weight: 600;
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.2s;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}
</style>
