<template>
  <div class="min-h-screen bg-gray-100">
    <header
      class="bg-white shadow-sm px-6 py-4 flex items-center justify-between"
    >
      <h1 class="text-xl font-bold text-gray-800">Task Board</h1>
      <button
        @click="handleLogout"
        class="text-sm text-red-500 hover:text-red-700 font-medium transition-colors"
      >
        Logout
      </button>
    </header>

    <main class="p-6"></main>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const auth = useAuthStore();

const handleLogout = () => {
  auth.logout();
  router.push({ name: "login" });
};
</script>
