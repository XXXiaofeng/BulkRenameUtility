<template>
  <div class="flex flex-col justify-center py-0 px-4 mx-auto leading-6 text-black min-h-screen pb-16">
    <div class="px-4 pt-20 text-2xl font-bold text-center md:text-4xl lg:text-6xl">
      <h1 class="px-4">File Cleaner - Clean Up Junk Files</h1>
    </div>
    <div class="text-center text-gray-600 mt-4 mb-12 max-w-3xl mx-auto">
      <p class="text-lg">
        Automatically detect and remove temporary files, cache leftovers, old logs, and folder clutter directly in your browser with transparent local previews.
      </p>
    </div>

    <div class="mx-auto max-w-4xl text-center w-full">
      <div class="coming-soon-container">
        <div class="icon-large">🧹</div>
        <h2 class="text-3xl font-bold mb-4">Coming Soon!</h2>
        <p class="text-xl text-white/95 mb-8">
          We're developing an intelligent client-side file cleaning tool. File Cleaner will offer:
        </p>

        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">🔍</div>
            <h3>Smart Detection</h3>
            <p>Identify temporary files (.tmp, .bak), logs, .DS_Store, and Thumbs.db artifacts</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📊</div>
            <h3>Size Analysis</h3>
            <p>See exact space savings per folder and file category before cleaning</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">✅</div>
            <h3>Safe Cleanup</h3>
            <p>Review every candidate in a transparent checklist with zero surprise deletions</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">⚙️</div>
            <h3>Custom Rules</h3>
            <p>Define your own cleanup extensions, file age filters, and naming patterns</p>
          </div>
        </div>

        <div class="mt-12">
          <p class="text-white/95 mb-4">Explore our available local browser tools:</p>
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
            <router-link to="/duplicate-finder" class="cta-button">
              🔍 Duplicate Finder
            </router-link>
          </div>
        </div>
      </div>

      <!-- Practical Workflow & FAQ Section -->
      <section class="mt-12 text-left bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6">
        <h2 class="text-2xl font-bold text-gray-900">Keep Your Folders Clutter-Free Today</h2>
        <p class="text-gray-600 leading-relaxed">
          Start decluttering right now by grouping scattered downloads into structured directories with
          <router-link to="/file-organizer" class="text-blue-600 hover:underline font-medium">AI File Organizer</router-link>
          and giving every archive consistent names with
          <router-link to="/" class="text-blue-600 hover:underline font-medium">Bulk Rename Utility</router-link>.
          You can also read our
          <router-link to="/blog/ai-file-organization-tips" class="text-blue-600 hover:underline font-medium">AI file organization guide</router-link>
          for practical folder hygiene habits.
        </p>

        <h2 class="text-2xl font-bold text-gray-900 pt-2">Frequently Asked Questions</h2>
        <div class="space-y-4">
          <div class="p-4 bg-gray-50 rounded-lg">
            <h3 class="font-bold text-gray-900 mb-1">What types of junk files will File Cleaner detect?</h3>
            <p class="text-sm text-gray-600">
              It targets common clutter inside user-selected folders such as <code>.tmp</code> files, old log files, <code>.DS_Store</code> or <code>Thumbs.db</code> artifacts, zero-byte files, and outdated installers.
            </p>
          </div>
          <div class="p-4 bg-gray-50 rounded-lg">
            <h3 class="font-bold text-gray-900 mb-1">Will File Cleaner ever delete files without my confirmation?</h3>
            <p class="text-sm text-gray-600">
              No. Every cleanup action displays a complete preview list with file sizes so you stay in full control before confirming.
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
  applyRouteSeo('/file-cleaner')
})
</script>

<style scoped>
.coming-soon-container {
  padding: 60px 40px;
  background: linear-gradient(135deg, #db2777 0%, #e11d48 100%);
  color: white;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
}

.icon-large {
  font-size: 96px;
  margin-bottom: 20px;
  animation: sweep 3s ease-in-out infinite;
}

@keyframes sweep {
  0%, 100% {
    transform: rotate(-10deg);
  }
  50% {
    transform: rotate(10deg);
  }
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
  margin: 40px 0;
}

.feature-card {
  background: rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(10px);
  padding: 24px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.24);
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
  color: #be123c;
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
