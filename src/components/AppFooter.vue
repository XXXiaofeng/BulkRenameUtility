<template>
  <footer class="bg-gray-50 border-t border-gray-200 mt-auto">
    <div class="max-w-5xl mx-auto px-4 py-10 flex flex-col items-center justify-center">
      <nav aria-label="Footer Navigation" class="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-4 text-sm">
        <router-link to="/" class="text-gray-600 hover:text-blue-600 transition-colors">Bulk Rename Utility</router-link>
        <router-link to="/file-organizer" class="text-gray-600 hover:text-blue-600 transition-colors">AI File Organizer</router-link>
        <router-link to="/photo-renamer" class="text-gray-600 hover:text-blue-600 transition-colors">Photo Renamer</router-link>
        <router-link to="/duplicate-finder" class="text-gray-600 hover:text-blue-600 transition-colors">Duplicate Finder</router-link>
        <router-link to="/file-cleaner" class="text-gray-600 hover:text-blue-600 transition-colors">File Cleaner</router-link>
        <router-link to="/blog" class="text-gray-600 hover:text-blue-600 transition-colors">Blog</router-link>
        <router-link to="/about" class="text-gray-600 hover:text-blue-600 transition-colors">About Us</router-link>
        <router-link to="/contact" class="text-gray-600 hover:text-blue-600 transition-colors">Contact</router-link>
        <router-link to="/privacy" class="text-gray-600 hover:text-blue-600 transition-colors">Privacy Policy</router-link>
      </nav>
      <p class="px-5 text-center text-gray-600 text-sm mb-2">
        Copyright © 2024–2026
        <router-link to="/" class="text-blue-600 hover:text-blue-700">bulk-rename-utility.com</router-link>
        All rights reserved.
      </p>
      <p class="text-gray-500 text-sm">
        Open source on
        <a
          href="https://github.com/XXXiaofeng/BulkRenameUtility"
          target="_blank"
          rel="noopener noreferrer"
          class="text-blue-600 hover:text-blue-700"
          >GitHub</a
        >
        · Credit to
        <a
          href="https://github.com/JasonGrass/rename"
          target="_blank"
          rel="noopener noreferrer"
          class="text-blue-600 hover:text-blue-700"
          >rename.jgrass.xyz</a
        >
      </p>
    </div>
  </footer>
</template>
