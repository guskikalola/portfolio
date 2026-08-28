<template>
  <UApp>
    <UHeader toggle-side="right" mode="drawer" :toggle="false">
      <template #left>
        <NuxtLink to="/">
          <AppLogo />
        </NuxtLink>
      </template>

      <UNavigationMenu :items="items" />

      <template #right>
        <I18nLangSelector class="mr-2"/>
      </template>

    </UHeader>
    <UMain>
      <ScanLines />
      <NuxtPage />
    </UMain>
    <!-- <UFooter></UFooter> -->
  </UApp>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

// const route = useRoute()

const items = computed < NavigationMenuItem[] > (() => [
  // {
  //   label: 'Docs',
  //   to: '/docs/getting-started',
  //   active: route.path.startsWith('/docs/getting-started')
  // },
  // {
  //   label: 'Components',
  //   to: '/docs/components',
  //   active: route.path.startsWith('/docs/components')
  // },
  // {
  //   label: 'Figma',
  //   to: 'https://go.nuxt.com/figma-ui',
  //   target: '_blank'
  // },
  // {
  //   label: 'Releases',
  //   to: 'https://github.com/nuxt/ui/releases',
  //   target: '_blank'
  // }
])
</script>