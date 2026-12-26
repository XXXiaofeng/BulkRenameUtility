<script setup lang="ts">
import { onMounted, ref } from "vue"
import AppHeader from "@/components/AppHeader.vue"
import AppFooter from "@/components/AppFooter.vue"

const browserNotice = ref("")

const checkIsMobile = () => {
  return Boolean(
    navigator.userAgent.match(
      /(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i
    )
  )
}

onMounted(() => {
  if (checkIsMobile()) {
    browserNotice.value =
      "Local file renaming requires the File System Access API on desktop Chrome or Edge. You can read all guides, rules, and examples here, and open this page on desktop to rename local files."
    return
  }

  if (
    globalThis.location.protocol === "http:" &&
    !globalThis.location.host.includes("localhost") &&
    !globalThis.location.host.includes("127.0.0.1")
  ) {
    browserNotice.value =
      "Local file system access requires HTTPS. Please open https://bulk-rename-utility.com/ to rename files locally."
    return
  }

  if (typeof globalThis.showOpenFilePicker !== "function") {
    browserNotice.value =
      "Your current browser has limited File System Access API support. For full local batch renaming and folder sorting, use the latest desktop Chrome or Microsoft Edge."
  }
})
</script>

<template>
  <div class="app-container min-h-screen flex flex-col">
    <AppHeader />
    <div
      v-if="browserNotice"
      role="status"
      class="bg-amber-50 border-b border-amber-200 text-amber-900 text-sm px-4 py-2.5 text-center"
    >
      {{ browserNotice }}
    </div>
    <main class="flex-grow">
      <router-view />
    </main>
    <AppFooter />
  </div>
</template>
