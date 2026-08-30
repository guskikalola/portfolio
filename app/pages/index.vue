<template>
  <div id="main-page" class="grid grid-cols-1 md:grid-cols-2 gap-6 p-3">
    <div class="main-page-item text-balance">
      <i18n-t keypath="home.welcome" tag="h1" class="uppercase text-1xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">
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
      <UButton trailing-icon="i-lucide-arrow-right" class="mt-5 uppercase font-bold" href="mailto:hola@guskikalola.com">{{ $t("contact.me") }}</UButton>
    </div>
    <div class="main-page-item">
      <TerminalDisplay />
    </div>
  </div>
  <div id="about-me" class="border-t">

  </div>
</template>

<script lang="ts" setup>

</script>

<style>
#main-page {
  height: fit-content;
}



#about-me {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
  height: fit-content;
  padding: 5rem;
}

.centered-text {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}
</style>