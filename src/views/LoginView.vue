<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center">
    <div class="bg-white rounded-2xl shadow-md w-full max-w-sm p-8">
      <h1 class="text-2xl font-bold text-gray-800 mb-6">Login</h1>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1"
            >Email</label
          >
          <input
            v-model="form.email"
            type="email"
            placeholder="email@example.com"
            class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1"
            >Password</label
          >
          <input
            v-model="form.password"
            type="password"
            placeholder="••••••••"
            class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <p v-if="error" class="text-red-500 text-sm">{{ error }}</p>

        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium rounded-lg py-2 text-sm transition-colors"
        >
          {{ loading ? "Masuk..." : "Masuk" }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { loginSchema } from "@/lib/schemas";
import { isAxiosError } from "axios";

const router = useRouter();
const auth = useAuthStore();

const form = reactive({ email: "", password: "" });
const error = ref("");
const loading = ref(false);

const handleSubmit = async () => {
  error.value = "";

  const result = loginSchema.safeParse(form);
  if (!result.success) {
    error.value = result.error.issues[0]?.message ?? "Input tidak valid.";
    return;
  }

  loading.value = true;
  try {
    await auth.login(form);
    router.push({ name: "board" });
  } catch (err) {
    if (isAxiosError(err) && err.response?.data?.message) {
      error.value = err.response.data.message;
    } else {
      error.value = "Terjadi kesalahan, coba lagi.";
    }
  } finally {
    loading.value = false;
  }
};
</script>
