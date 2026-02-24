import { defineStore } from "pinia";
import { ref } from "vue";
import api from "@/lib/axios";
import type { Task, TaskStatus } from "@/types/auth";

export const useTaskStore = defineStore("task", () => {
  const tasks = ref<Task[]>([]);
  const loading = ref(false);
  const error = ref("");

  const fetchTasks = async () => {
    loading.value = true;
    error.value = "";
    try {
      const { data } = await api.get<Task[]>("/tasks");
      tasks.value = data;
    } catch {
      error.value = "Gagal memuat tasks.";
    } finally {
      loading.value = false;
    }
  };

  const addTask = async (title: string) => {
    await api.post<Task>("/tasks", { title });
    await fetchTasks();
  };

  const updateStatus = async (id: number, status: TaskStatus) => {
    await api.patch<Task>(`/tasks/${id}/status`, { status });
    await fetchTasks();
  };

  const deleteTask = async (id: number) => {
    await api.delete(`/tasks/${id}`);
    await fetchTasks();
  };

  return { tasks, loading, error, fetchTasks, addTask, updateStatus, deleteTask };
});
