<template>
  <div id="main-page">
    <div class="main-page-item">
      <i18n-t keypath="home.welcome" tag="h1"
        class="uppercase text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-bold">
        <template #highlight>
          <span class="text-highlighted glow">{{ $t('home.welcomeHighlight') }}</span>
        </template>
      </i18n-t>
      <br />
      <p class="text-xl">{{ $t("home.intro") }}</p>
      <br />
      <p class="text-neutral-700 text-base">{{ $t("home.stack") }}</p>
      <br />
      <p class="text-neutral-700 text-base">{{ $t("home.homelab") }}</p>
      <br />
      <p class="text-neutral-700 text-base">{{ $t("home.site") }}</p>
      
    </div>
    <div class="main-page-item">
    </div>
  </div>
</template>

<script lang="ts" setup>

</script>

<style>
#main-page {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
  height: fit-content;
  padding: 5rem;
}

.main-page-item {
  flex: 1 1 0;
}


.centered-text {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

</style>