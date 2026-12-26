<template>
  <div class="min-h-[70vh] flex items-center justify-center px-4 py-20 bg-gray-50">
    <div class="max-w-xl w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-10 text-center">
      <p class="text-sm font-semibold uppercase tracking-wider text-blue-600 mb-2">404 Error</p>
      <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
      <p class="text-gray-600 mb-8">
        The page you requested does not exist or has moved. Choose one of our local browser file tools below.
      </p>
      <div class="flex flex-wrap justify-center gap-3">
        <router-link
          to="/"
          class="px-5 py-2.5 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
        >
          Bulk Rename Utility
        </router-link>
        <router-link
          to="/file-organizer"
          class="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          AI File Organizer
        </router-link>
        <router-link
          to="/photo-renamer"
          class="px-5 py-2.5 bg-gray-100 text-gray-800 rounded-lg font-medium hover:bg-gray-200 transition-colors"
        >
          Photo Renamer
        </router-link>
        <router-link
          to="/blog"
          class="px-5 py-2.5 bg-gray-100 text-gray-800 rounded-lg font-medium hover:bg-gray-200 transition-colors"
        >
          Blog
        </router-link>
      </div>
    </div>
  </div>
</template>
