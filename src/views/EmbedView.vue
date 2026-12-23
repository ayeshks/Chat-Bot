<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ChatWidget from '../components/ChatWidget.vue'

const route = useRoute()

const title = computed(() => route.query.title?.toString() || 'AI Support Assistant')
const subtitle = computed(() => route.query.subtitle?.toString() || 'Online • Typically replies instantly')
const welcomeMessage = computed(
  () =>
    route.query.welcome?.toString() ||
    'Hi there! 👋 Welcome to our support chat. How can I help you today?'
)
const apiUrl = computed(() => route.query.apiUrl?.toString() || '')
const isInline = computed(() => route.query.inline === 'true')

function handleClose() {
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: 'CUSTOMER_CHATBOT_CLOSE' }, '*')
  }
}
</script>

<template>
  <div class="h-screen w-screen overflow-hidden bg-zinc-950">
    <ChatWidget
      :title="title"
      :subtitle="subtitle"
      :welcome-message="welcomeMessage"
      :api-url="apiUrl"
      :show-close="!isInline"
      :full-screen="true"
      @close="handleClose"
    />
  </div>
</template>
