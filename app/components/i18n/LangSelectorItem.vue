<template>
    <button @click="setLocale(props.localeCode)" :aria-current="active ? 'true' : undefined"
        :hreflang="props.localeCode" class="cursor-pointer">
        <div :class="classes">
            {{ props.localeName }}
        </div>
    </button>
</template>

<script setup lang="ts">
const { locale, setLocale } = useI18n()

const props = defineProps<{
    localeCode: 'en-US' | 'es-ES',
    localeName: string
}>()

const active = computed(() => locale.value == props.localeCode)

const classes = computed(() => ["lang-selector-item", "p-1", "border", "w-10", "font-bold", {
    "active": active.value === true
}])
</script>

<style lang="css" scoped>
.lang-selector-item {
    font-family: var(--font-mono);
    color: var(--color-neutral-700);
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
}

.active {
    background: var(--color-accent);
    color: var(--color-text)
}
</style>