<script setup>
import { ref, computed } from 'vue'
import { Bot, Check, Copy, ExternalLink, MessageCircle, X, Code2, Sparkles } from 'lucide-vue-next'
import ChatWidget from '../components/ChatWidget.vue'

const botTitle = ref('AI Support Assistant')
const botSubtitle = ref('Online • Typically replies instantly')
const welcomeMessage = ref('Hi there! 👋 Welcome to our support chat. How can I help you today?')
const position = ref('right')
const apiUrl = ref('')

const isPreviewOpen = ref(true)
const copiedType = ref('')

const baseOrigin = computed(() => {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin
  }
  return 'https://your-project.vercel.app'
})

function escapeAttr(str) {
  return str.replace(/"/g, '&quot;')
}

const scriptEmbedCode = computed(() => {
  const attrs = [
    `src="${baseOrigin.value}/embed.js"`,
    `data-title="${escapeAttr(botTitle.value)}"`,
    `data-subtitle="${escapeAttr(botSubtitle.value)}"`,
    `data-welcome="${escapeAttr(welcomeMessage.value)}"`,
    `data-position="${position.value}"`,
  ]
  if (apiUrl.value.trim()) {
    attrs.push(`data-api-url="${escapeAttr(apiUrl.value.trim())}"`)
  }
  return `<script\n  ${attrs.join('\n  ')}\n  defer\n><\/script>`
})

const embedPageUrl = computed(() => {
  const params = new URLSearchParams({
    title: botTitle.value,
    subtitle: botSubtitle.value,
    welcome: welcomeMessage.value,
    inline: 'true',
  })
  if (apiUrl.value.trim()) {
    params.set('apiUrl', apiUrl.value.trim())
  }
  return `${baseOrigin.value}/embed?${params.toString()}`
})

const iframeEmbedCode = computed(() => {
  return `<iframe\n  src="${embedPageUrl.value}"\n  width="380"\n  height="580"\n  style="border: 1px solid rgba(16, 185, 129, 0.35); border-radius: 16px;"\n  allow="clipboard-write"\n></iframe>`
})

async function copyCode(type, text) {
  try {
    await navigator.clipboard.writeText(text)
    copiedType.value = type
    setTimeout(() => {
      if (copiedType.value === type) copiedType.value = ''
    }, 2000)
  } catch {
    copiedType.value = ''
  }
}
</script>

<template>
  <main class="min-h-screen bg-zinc-950 text-zinc-100 px-6 py-10 md:px-10">
    <div class="mx-auto max-w-6xl space-y-8">
      <!-- Top Header -->
      <div class="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 md:flex-row md:items-center">
        <div>
          <div class="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            <Sparkles class="h-3.5 w-3.5" />
            <span>Embeddable Black &amp; Green Chatbot</span>
          </div>
          <h1 class="mt-3 text-3xl font-bold tracking-tight text-white">
            AI Customer Support
          </h1>
          <p class="mt-1.5 text-sm text-zinc-400">
            Customize your widget, deploy to Vercel, and embed it into any website with one script tag.
          </p>
        </div>

        <div class="flex items-center gap-3">
          <a
            :href="embedPageUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-emerald-500/40 hover:text-emerald-300"
          >
            <span>Open /embed Route</span>
            <ExternalLink class="h-4 w-4" />
          </a>
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 cursor-pointer"
            @click="isPreviewOpen = !isPreviewOpen"
          >
            <Bot class="h-4 w-4" />
            <span>{{ isPreviewOpen ? 'Hide Live Widget' : 'Test Live Widget' }}</span>
          </button>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div class="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6">
          <p class="text-sm font-medium text-zinc-400">Total Conversations</p>
          <p class="mt-2 text-3xl font-bold text-white">120</p>
          <p class="mt-1 text-xs text-emerald-400">+18% this week</p>
        </div>

        <div class="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6">
          <p class="text-sm font-medium text-zinc-400">Active Chatbots</p>
          <p class="mt-2 text-3xl font-bold text-white">5</p>
          <p class="mt-1 text-xs text-emerald-400">All widgets online</p>
        </div>

        <div class="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6">
          <p class="text-sm font-medium text-zinc-400">AI Responses</p>
          <p class="mt-2 text-3xl font-bold text-white">850</p>
          <p class="mt-1 text-xs text-emerald-400">Avg response &lt; 1s</p>
        </div>
      </div>

      <!-- Configurator + Embed Code -->
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <!-- Settings Panel -->
        <section class="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 lg:col-span-5 space-y-4">
          <div class="flex items-center gap-2">
            <Code2 class="h-5 w-5 text-emerald-400" />
            <h2 class="text-lg font-semibold text-white">Widget Settings</h2>
          </div>

          <div>
            <label class="mb-1.5 block text-xs font-medium text-zinc-400">Bot Title</label>
            <input
              v-model="botTitle"
              type="text"
              class="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 outline-none focus:border-emerald-500/60"
            />
          </div>

          <div>
            <label class="mb-1.5 block text-xs font-medium text-zinc-400">Status Subtitle</label>
            <input
              v-model="botSubtitle"
              type="text"
              class="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 outline-none focus:border-emerald-500/60"
            />
          </div>

          <div>
            <label class="mb-1.5 block text-xs font-medium text-zinc-400">Welcome Message</label>
            <textarea
              v-model="welcomeMessage"
              rows="2"
              class="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 outline-none focus:border-emerald-500/60"
            ></textarea>
          </div>

          <div>
            <label class="mb-1.5 block text-xs font-medium text-zinc-400">Widget Position</label>
            <div class="grid grid-cols-2 gap-2">
              <button
                type="button"
                :class="[
                  'rounded-xl border px-3 py-2 text-xs font-medium transition cursor-pointer',
                  position === 'right'
                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                    : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200',
                ]"
                @click="position = 'right'"
              >
                Bottom Right
              </button>
              <button
                type="button"
                :class="[
                  'rounded-xl border px-3 py-2 text-xs font-medium transition cursor-pointer',
                  position === 'left'
                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                    : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200',
                ]"
                @click="position = 'left'"
              >
                Bottom Left
              </button>
            </div>
          </div>

          <div>
            <label class="mb-1.5 block text-xs font-medium text-zinc-400">
              Custom API URL <span class="text-zinc-500">(optional POST endpoint)</span>
            </label>
            <input
              v-model="apiUrl"
              type="url"
              placeholder="https://your-backend.com/api/chat"
              class="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-emerald-500/60"
            />
          </div>
        </section>

        <!-- Embed Snippets -->
        <section class="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 lg:col-span-7 space-y-6">
          <!-- Script Embed -->
          <div>
            <div class="mb-2 flex items-center justify-between">
              <div>
                <h2 class="text-base font-semibold text-white">
                  1. Floating Widget Script (Recommended)
                </h2>
                <p class="text-xs text-zinc-400">
                  Paste before <code class="text-emerald-400">&lt;/body&gt;</code> on any HTML, React, Vue, Next.js, or WordPress site.
                </p>
              </div>
              <button
                type="button"
                class="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20 cursor-pointer"
                @click="copyCode('script', scriptEmbedCode)"
              >
                <Check v-if="copiedType === 'script'" class="h-3.5 w-3.5" />
                <Copy v-else class="h-3.5 w-3.5" />
                <span>{{ copiedType === 'script' ? 'Copied!' : 'Copy' }}</span>
              </button>
            </div>
            <pre class="overflow-x-auto rounded-xl border border-zinc-800 bg-black p-4 text-xs leading-relaxed text-emerald-300"><code>{{ scriptEmbedCode }}</code></pre>
          </div>

          <!-- Iframe Embed -->
          <div>
            <div class="mb-2 flex items-center justify-between">
              <div>
                <h2 class="text-base font-semibold text-white">
                  2. Inline Iframe Embed (Optional)
                </h2>
                <p class="text-xs text-zinc-400">
                  Use this if you want to embed the chat box directly inside a page section.
                </p>
              </div>
              <button
                type="button"
                class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-emerald-500/40 hover:text-emerald-300 cursor-pointer"
                @click="copyCode('iframe', iframeEmbedCode)"
              >
                <Check v-if="copiedType === 'iframe'" class="h-3.5 w-3.5 text-emerald-400" />
                <Copy v-else class="h-3.5 w-3.5" />
                <span>{{ copiedType === 'iframe' ? 'Copied!' : 'Copy' }}</span>
              </button>
            </div>
            <pre class="overflow-x-auto rounded-xl border border-zinc-800 bg-black p-4 text-xs leading-relaxed text-zinc-300"><code>{{ iframeEmbedCode }}</code></pre>
          </div>
        </section>
      </div>
    </div>

    <!-- Live Floating Chatbot Preview -->
    <div
      :class="[
        'fixed bottom-5 z-50 flex flex-col gap-3',
        position === 'left' ? 'left-5 items-start' : 'right-5 items-end',
      ]"
    >
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="translate-y-3 scale-95 opacity-0"
        enter-to-class="translate-y-0 scale-100 opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="translate-y-0 scale-100 opacity-100"
        leave-to-class="translate-y-3 scale-95 opacity-0"
      >
        <ChatWidget
          v-if="isPreviewOpen"
          :title="botTitle"
          :subtitle="botSubtitle"
          :welcome-message="welcomeMessage"
          :api-url="apiUrl"
          @close="isPreviewOpen = false"
        />
      </Transition>

      <button
        type="button"
        :aria-label="isPreviewOpen ? 'Close support chat' : 'Open support chat'"
        :class="[
          'relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-emerald-500 shadow-xl transition hover:scale-105 cursor-pointer',
          isPreviewOpen
            ? 'bg-emerald-500 text-zinc-950 shadow-emerald-500/30'
            : 'bg-zinc-950 text-emerald-400 shadow-black/60',
        ]"
        @click="isPreviewOpen = !isPreviewOpen"
      >
        <X v-if="isPreviewOpen" class="h-6 w-6" />
        <MessageCircle v-else class="h-6 w-6" />
        <span
          v-if="!isPreviewOpen"
          class="absolute top-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-zinc-950 bg-emerald-400"
        ></span>
      </button>
    </div>
  </main>
</template>
