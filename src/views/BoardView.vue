<template>
  <div class="min-h-screen bg-gray-100">
    <header class="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
      <h1 class="text-xl font-bold text-gray-800">Task Board</h1>
      <button
        @click="handleLogout"
        class="text-sm text-red-500 hover:text-red-700 font-medium transition-colors"
      >
        Logout
      </button>
    </header>

    <main class="p-6">
      <form @submit.prevent="handleAddTask" class="flex gap-2 mb-6">
        <input
          v-model="newTitle"
          type="text"
          placeholder="Tambah task baru..."
          maxlength="255"
          class="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          :disabled="!newTitle.trim() || adding"
          class="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          Tambah
        </button>
      </form>

      <p v-if="error" class="text-red-500 text-sm mb-4">{{ error }}</p>

      <div v-if="loading" class="text-center text-gray-500 text-sm py-10">
        Memuat...
      </div>

      <div v-else class="grid grid-cols-3 gap-4">
        <div v-for="col in columns" :key="col.status" class="bg-white rounded-xl shadow-sm p-4">
          <h2 class="font-semibold text-gray-700 mb-3 text-sm uppercase tracking-wide">
            {{ col.label }}
          </h2>

          <div class="space-y-2">
            <div
              v-for="task in tasksByStatus(col.status)"
              :key="task.id"
              class="bg-gray-50 border border-gray-200 rounded-lg p-3"
            >
              <p class="text-sm text-gray-800 mb-2">{{ task.title }}</p>
              <div class="flex items-center gap-2">
                <select
                  :value="task.status"
                  @change="handleStatusChange(task.id, ($event.target as HTMLSelectElement).value as TaskStatus)"
                  class="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="todo">Todo</option>
                  <option value="in_progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
                <button
                  @click="handleDelete(task.id)"
                  class="ml-auto text-xs text-red-400 hover:text-red-600 transition-colors"
                >
                  Hapus
                </button>
              </div>
            </div>

            <p v-if="tasksByStatus(col.status).length === 0" class="text-xs text-gray-400 text-center py-4">
              Tidak ada task
            </p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { storeToRefs } from "pinia";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useTaskStore } from "@/stores/task";
import type { TaskStatus } from "@/types/auth";

const router = useRouter();
const auth = useAuthStore();
const taskStore = useTaskStore();
const { tasks, loading, error } = storeToRefs(taskStore);

const newTitle = ref("");
const adding = ref(false);

const columns: { status: TaskStatus; label: string }[] = [
  { status: "todo", label: "Todo" },
  { status: "in_progress", label: "In Progress" },
  { status: "done", label: "Done" },
];

const tasksByStatus = (status: TaskStatus) =>
  tasks.value.filter((t) => t.status === status);

const handleLogout = () => {
  auth.logout();
  router.push({ name: "login" });
};

const handleAddTask = async () => {
  if (!newTitle.value.trim()) return;
  adding.value = true;
  try {
    await taskStore.addTask(newTitle.value.trim());
    newTitle.value = "";
  } finally {
    adding.value = false;
  }
};

const handleStatusChange = async (id: number, status: TaskStatus) => {
  await taskStore.updateStatus(id, status);
};

const handleDelete = async (id: number) => {
  await taskStore.deleteTask(id);
};

onMounted(() => {
  taskStore.fetchTasks();
});
</script>
