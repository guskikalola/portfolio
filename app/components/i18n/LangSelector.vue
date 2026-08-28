<script setup lang="ts">
import LangSelectorItem from './LangSelectorItem.vue';

</script>

<template>
  <div class="w-auto h-5 lang-selector p-1">
    <!-- <button v-for="locale in locales" @click="setLocale(locale.code)">
      {{ locale.name }}
    </button> -->
    <LangSelectorItem locale-code="es-ES" locale-name="ES" />
    <LangSelectorItem locale-code="en-US" locale-name="EN"/>
  </div>
</template>

<style lang="css" scoped>
.lang-selector {
  display: flex;
  flex-direction: row;
  width: 4rem;
  align-items: center;
  /* border: 1px solid var(--color-neutral-50); */
}

</style>