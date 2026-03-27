<template>
  <button
    ref="_ref"
    class="vitra-button"
    :class="{
      [`vitra-button--${type}`]: type,
      'is-plain': plain,
      'is-round': round,
      'is-circle': circle,
      'is-disabled': disabled,
    }"
    :disabled="disabled"
    :autofocus="autofocus"
    :type="nativeType"
  >
    <span><slot> </slot></span>
  </button>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { ButtonProps } from './types'
withDefaults(defineProps<ButtonProps>(), {
  nativeType: 'button',
})
defineOptions({
  name: 'VitraButton',
})

const _ref = ref<HTMLButtonElement>()

defineExpose({
  ref: _ref,
})
</script>
<style src="./button.css"></style>
