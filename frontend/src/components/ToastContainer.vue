<script setup lang="ts">
import {
  CheckCircle,
  AlertCircle,
  AlertTriangle,
  Info,
  X
} from 'lucide-vue-next'

import { useToastStore } from '../stores/toastStore'

const toastStore = useToastStore()

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info
}

const styles = {
  success: 'alert-success',
  error: 'alert-error',
  warning: 'alert-warning',
  info: 'alert-info'
}
</script>

<template>
  <div class="toast toast-top toast-end z-50">
    <div
      v-for="toast in toastStore.toasts"
      :key="toast.id"
      class="alert shadow-lg"
      :class="styles[toast.type]"
    >
      <component
        :is="icons[toast.type]"
        :size="20"
      />

      <span>{{ toast.message }}</span>

      <button
        class="btn btn-ghost btn-xs btn-square"
        aria-label="Закрити"
        @click="toastStore.remove(toast.id)"
      >
        <X :size="16" />
      </button>
    </div>
  </div>
</template>