<template>
  <div class="crt-terminal">
    <div class="crt-terminal-header glow">
      <span>TERM 01</span>
      <span>80x24</span>
    </div>
    <div class="crt-terminal-content">
      <div v-for="item in commands" :key="item.cmd" class="crt-terminal-command-block">
        <p class="text-highlighted glow">guest@guskikalola:~$ {{ item.cmd }}</p>
        <p v-for="(line,i) in item.output" :key="i">> {{ line }}</p>
      </div>

    </div>
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n()

const commands = computed<{
  cmd: string,
  output: string[]
}[]>(() => [
  {
    cmd: "whoami",
    output: [
      t("terminal.whoami")
    ]
  },
  {
    cmd: "cat stack.txt",
    output: [
      t("terminal.stack.backend"),
      t("terminal.stack.frontend"),
      t("terminal.stack.database"),
      t("terminal.stack.misc")
    ]
  },
  {
    // cmd: "./estado.sh",
    cmd: t("terminal.status.cmd"),
    output: [
      t("terminal.status.open"),
      t("terminal.status.learning")
    ]
  }
])

</script>

<style scoped>
.crt-terminal {
  border: 1px var(--color-neutral-700) solid;
  background: var(--color-bg-terminal);
  font-family: var(--font-mono);
  padding: 6px 12px;
}

.crt-terminal-content {
  padding: 12px;
}

.crt-terminal-header {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  font-size: small;
  color: var(--color-neutral-700);
  padding: 2px;
  border-bottom: 1px var(--color-neutral-700) solid;
}

.crt-terminal-command-block:not(:last-child) {
  margin-bottom: 1em;
}

.crt-terminal-content p+p {
  padding-left: 2ch;
  text-indent: -2ch;
}
</style>