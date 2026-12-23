<script setup>
  import { ref, nextTick, watch, onMounted } from "vue";
  import axios from "axios";
  import { Bot, Send, X, RotateCcw, Sparkles, User } from "lucide-vue-next";

  const props = defineProps({
    title: {
      type: String,
      default: "AI Support Assistant",
    },
    subtitle: {
      type: String,
      default: "Online • Typically replies instantly",
    },
    welcomeMessage: {
      type: String,
      default:
        "Hi there! 👋 Welcome to our support chat. How can I help you today?",
    },
    apiUrl: {
      type: String,
      default: "",
    },
    showClose: {
      type: Boolean,
      default: true,
    },
    fullScreen: {
      type: Boolean,
      default: false,
    },
  });

  const emit = defineEmits(["close"]);

  const inputText = ref("");
  const isTyping = ref(false);
  const messagesContainer = ref(null);

  const quickReplies = [
    "How do I embed this chatbot?",
    "What are your pricing plans?",
    "Talk to a human agent",
    "What are your support hours?",
  ];

  function formatTime(date = new Date()) {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  function createInitialMessages() {
    return [
      {
        id: Date.now(),
        sender: "bot",
        text: props.welcomeMessage,
        time: formatTime(),
      },
    ];
  }

  const messages = ref(createInitialMessages());

  watch(
    () => props.welcomeMessage,
    (newWelcome) => {
      if (messages.value.length === 1 && messages.value[0].sender === "bot") {
        messages.value[0].text = newWelcome;
      }
    },
  );

  async function scrollToBottom() {
    await nextTick();
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
    }
  }

  function getLocalReply(userText) {
    const q = userText.toLowerCase();

    if (
      q.includes("embed") ||
      q.includes("script") ||
      q.includes("install") ||
      q.includes("website")
    ) {
      return 'You can embed this chatbot on any website by adding one <script src="https://your-app.vercel.app/embed.js" defer><\/script> tag before </body>. It works with HTML, React, Vue, Next.js, WordPress, and Shopify!';
    }
    if (
      q.includes("price") ||
      q.includes("pricing") ||
      q.includes("plan") ||
      q.includes("cost")
    ) {
      return "We offer a Free Starter plan, a Pro plan at $29/mo with unlimited conversations, and custom Enterprise plans. Would you like details on a specific tier?";
    }
    if (
      q.includes("human") ||
      q.includes("agent") ||
      (q.includes("support") && q.includes("talk"))
    ) {
      return "I can connect you with our live support team! Please leave your email address and a brief summary of your question, and an agent will follow up shortly.";
    }
    if (q.includes("hour") || q.includes("time") || q.includes("available")) {
      return "Our AI assistant is available 24/7. Live human support is available Monday through Friday, 9:00 AM – 6:00 PM UTC.";
    }
    if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
      return "Hello! 😊 What can I help you with today? Feel free to ask a question or pick one of the quick topics.";
    }
    if (q.includes("thank")) {
      return "You're very welcome! Let me know if there's anything else I can help you with.";
    }

    return `Thanks for reaching out about "${userText}". I've logged your message—connect a custom API endpoint via data-api-url to power live AI responses, or ask me about embedding, pricing, or support hours!`;
  }

  async function fetchBotReply(text) {
    if (props.apiUrl) {
      try {
        const history = messages.value.map((m) => ({
          role: m.sender === "user" ? "user" : "assistant",
          content: m.text,
        }));
        const response = await axios.post(props.apiUrl, {
          message: text,
          history,
        });
        const data = response.data;
        if (typeof data === "string") return data;
        return (
          data?.reply ||
          data?.message ||
          data?.response ||
          "Received an empty response from the server."
        );
      } catch {
        return "Sorry, I had trouble reaching the chat server right now. Please try again in a moment.";
      }
    }

    // Simulated natural typing delay for local mode
    await new Promise((resolve) => setTimeout(resolve, 650));
    return getLocalReply(text);
  }

  async function sendMessage(presetText = null) {
    const text = (presetText ?? inputText.value).trim();
    if (!text || isTyping.value) return;

    messages.value.push({
      id: Date.now(),
      sender: "user",
      text,
      time: formatTime(),
    });

    if (!presetText) {
      inputText.value = "";
    }

    await scrollToBottom();

    isTyping.value = true;
    await scrollToBottom();

    const reply = await fetchBotReply(text);
    isTyping.value = false;

    messages.value.push({
      id: Date.now() + 1,
      sender: "bot",
      text: reply,
      time: formatTime(),
    });

    await scrollToBottom();
  }

  function resetChat() {
    messages.value = createInitialMessages();
    inputText.value = "";
    isTyping.value = false;
    scrollToBottom();
  }

  onMounted(() => {
    scrollToBottom();
  });
</script>

<template>
  <div
    :class="[
      'flex flex-col overflow-hidden bg-zinc-950 text-zinc-100',
      fullScreen
        ? 'h-full w-full'
        : 'h-[560px] w-[380px] max-w-[calc(100vw-2rem)] rounded-2xl border border-emerald-500/25 shadow-2xl shadow-black/70',
    ]"
  >
    <!-- Header -->
    <header
      class="flex items-center justify-between border-b border-emerald-500/20 bg-black px-4 py-3.5"
    >
      <div class="flex items-center gap-3 min-w-0">
        <div
          class="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
        >
          <Bot class="h-5 w-5" />
          <span
            class="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-black bg-emerald-400"
          ></span>
        </div>
        <div class="min-w-0">
          <h2 class="truncate text-sm font-semibold tracking-tight text-white">
            {{ title }}
          </h2>
          <p class="truncate text-xs text-emerald-400/90">
            {{ subtitle }}
          </p>
        </div>
      </div>

      <div class="flex items-center gap-1">
        <button
          type="button"
          title="Restart conversation"
          class="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-zinc-900 hover:text-emerald-400 cursor-pointer"
          @click="resetChat"
        >
          <RotateCcw class="h-4 w-4" />
        </button>
        <button
          v-if="showClose"
          type="button"
          title="Close chat"
          class="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-zinc-900 hover:text-white cursor-pointer"
          @click="emit('close')"
        >
          <X class="h-4 w-4" />
        </button>
      </div>
    </header>

    <!-- Messages Area -->
    <div
      ref="messagesContainer"
      class="chat-scroll flex-1 space-y-4 overflow-y-auto bg-gradient-to-b from-zinc-950 via-zinc-950 to-black p-4"
    >
      <div
        v-for="msg in messages"
        :key="msg.id"
        :class="[
          'flex items-end gap-2',
          msg.sender === 'user' ? 'justify-end' : 'justify-start',
        ]"
      >
        <div
          v-if="msg.sender === 'bot'"
          class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
        >
          <Sparkles class="h-3.5 w-3.5" />
        </div>

        <div
          :class="[
            'flex max-w-[80%] flex-col',
            msg.sender === 'user' ? 'items-end' : 'items-start',
          ]"
        >
          <div
            :class="[
              'rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed break-words',
              msg.sender === 'user'
                ? 'rounded-br-sm bg-emerald-500 font-medium text-zinc-950 shadow-md shadow-emerald-500/15'
                : 'rounded-bl-sm border border-zinc-800 bg-zinc-900/95 text-zinc-100',
            ]"
          >
            {{ msg.text }}
          </div>
          <span class="mt-1 px-1 text-[10px] text-zinc-500">{{
            msg.time
          }}</span>
        </div>

        <div
          v-if="msg.sender === 'user'"
          class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300"
        >
          <User class="h-3.5 w-3.5" />
        </div>
      </div>

      <!-- Quick Replies (only shown before first user message) -->
      <div
        v-if="messages.length === 1 && !isTyping"
        class="pt-1"
      >
        <p
          class="mb-2 text-[11px] font-medium uppercase tracking-wider text-zinc-500"
        >
          Suggested questions
        </p>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="reply in quickReplies"
            :key="reply"
            type="button"
            class="rounded-full border border-emerald-500/30 bg-zinc-900/90 px-3 py-1.5 text-xs text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-500/15 hover:text-emerald-200 cursor-pointer"
            @click="sendMessage(reply)"
          >
            {{ reply }}
          </button>
        </div>
      </div>

      <!-- Typing Indicator -->
      <div
        v-if="isTyping"
        class="flex items-end gap-2"
      >
        <div
          class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
        >
          <Sparkles class="h-3.5 w-3.5" />
        </div>
        <div
          class="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-zinc-800 bg-zinc-900 px-4 py-3"
        >
          <span
            class="h-2 w-2 animate-bounce rounded-full bg-emerald-400 [animation-delay:-0.3s]"
          ></span>
          <span
            class="h-2 w-2 animate-bounce rounded-full bg-emerald-400 [animation-delay:-0.15s]"
          ></span>
          <span
            class="h-2 w-2 animate-bounce rounded-full bg-emerald-400"
          ></span>
        </div>
      </div>
    </div>

    <!-- Input Bar -->
    <footer class="border-t border-zinc-800/90 bg-black p-3">
      <form
        class="flex items-center gap-2"
        @submit.prevent="sendMessage()"
      >
        <input
          v-model="inputText"
          type="text"
          placeholder="Type your message..."
          class="flex-1 rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20"
        />
        <button
          type="submit"
          :disabled="!inputText.trim() || isTyping"
          title="Send message"
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-zinc-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          <Send class="h-4 w-4" />
        </button>
      </form>
      <div
        class="mt-2 flex items-center justify-center gap-1 text-[10px] text-zinc-500"
      >
        <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
        <span>Powered by AI Support Widget</span>
      </div>
    </footer>
  </div>
</template>
