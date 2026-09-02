<template>
  <section id="main-page" class="grid grid-cols-1 md:grid-cols-2 gap-6 p-3">
    <div class="main-page-item text-balance">
      <span class="font-mono text-xs text-neutral-700 tracking-widest uppercase">[ 00 ] {{ $t("common.softwareEngineer")
        }} · Full-stack · {{ $t("home.workExperience.years", workExperienceYears) }} · Donostia, ES</span>

      <i18n-t keypath="home.welcome" tag="h1" class="uppercase text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">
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
      <UButton trailing-icon="i-lucide-arrow-right" class="mt-5 uppercase font-bold"
        href="mailto:contact@guskikalola.com">{{
          $t("contact.me") }}</UButton>
    </div>
    <div class="main-page-item">
      <TerminalDisplay />
    </div>
  </section>
  <section id="about-me" class="grid grid-cols-1 md:grid-cols-3 gap-6 p-3 border-t border-neutral-700 my-5 py-5">

    <aside class="flex flex-col gap-10">
      <span class="font-mono text-xs text-neutral-700 tracking-widest">[ 01 ]</span>

      <dl>
        <div class="readout-row">
          <dt>{{ $t("home.base") }}</dt>
          <dd>Donostia, ES</dd>
        </div>
        <div class="readout-row">
          <dt>{{ $t("home.remote") }}</dt>
          <dd>{{ $t("common.yes") }}</dd>
        </div>
        <div class="readout-row">
          <dt>{{ $t("home.workExperience.title") }}</dt>
          <dd>{{ $t("home.workExperience.years", workExperienceYears) }}
            {{ $t("home.workExperience.months", workExperienceMonths) }}
          </dd>
        </div>
        <div class="readout-row">
          <dt>{{ $t("home.languages") }}</dt>
          <dd>ES · EU · EN</dd>
        </div>
      </dl>
    </aside>

    <div class="md:col-span-2">
      <h2 class="text-3xl md:text-5xl font-bold uppercase mb-6">{{ $t("home.aboutMe.title") }}</h2>
      <div class="flex flex-col gap-4 text-base leading-relaxed">
        <p>{{ $t("home.aboutMe.p1") }}</p>
        <p>{{ $t("home.aboutMe.p2") }}</p>
        <p>{{ $t("home.aboutMe.p3") }}</p>
      </div>
    </div>

  </section>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import duration from 'dayjs/plugin/duration'

dayjs.extend(duration)

const startDate = dayjs("2024-08-01")
const currentDate = dayjs()

const diff = currentDate.diff(startDate, "month", true)

const result = dayjs.duration(diff, "months")

const workExperienceYears = result.years()
const workExperienceMonths = result.months()
</script>

<style>
#main-page {
  height: fit-content;
}

.readout-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  padding: 0.75rem 0;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.readout-row:not(:last-child) {
  border-bottom: 1px solid var(--color-neutral-700);
}

.readout-row dt {
  color: var(--color-neutral-700);
}

.readout-row dd {
  text-align: right;
}

.centered-text {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}
</style>