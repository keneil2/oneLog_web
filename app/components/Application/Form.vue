<template>
  <UAccordion
   default-value="0"
    :items="items"
    :ui="{
      root: 'mx-auto w-full max-w-[600px] overflow-hidden rounded-[5px] border border-white/10 bg-linear-to-b from-[#1b2124] to-[#171c1f] shadow-[0_0_0_6px_rgba(255,255,255,0.025),inset_0_1px_0_rgba(255,255,255,0.05),0_30px_60px_-20px_rgba(0,0,0,0.8)]',
      item: 'border-b border-white/[0.07] last:border-b-0',
      header: 'flex',
      trigger: 'group min-h-[60px] gap-3 px-6 py-0 text-[17px] font-semibold text-muted transition-colors hover:text-highlighted data-[state=open]:text-highlighted',
      label: 'text-[17px] font-semibold',
      trailingIcon: 'size-4 text-dimmed',
      body: 'flex flex-col gap-5 px-6 pt-0 pb-6 text-sm text-highlighted'
    }"
  >
    <template #leading="{ index }">
      <span
        class="flex size-6 shrink-0 items-center justify-center rounded-[5px] border border-white/10 bg-neutral-950 font-mono text-xs text-muted group-data-[state=open]:border-primary/50 group-data-[state=open]:bg-primary/10 group-data-[state=open]:text-primary"
      >
        {{ index + 1 }}
      </span>
    </template>

    <template #content="{ item }">
      <ApplicationCreationForm
        v-if="item.label == 'New Application'"
        @submit="createNewApplication"
      ></ApplicationCreationForm>
      <Installation v-if="item.label == 'Install Agent'"/>
      <SampleSetting v-if="item.label == 'Sampling'"/>
      <ConfirmSetup v-if="item.label ==  'Set up Agent'"/>
    </template>
  </UAccordion>
</template>

<script lang="ts" setup>
import ApplicationCreationForm from "./ApplicationCreationForm.vue";
import ConfirmSetup from "./ConfirmSetup.vue";
import Installation from "./Installation.vue";
import SampleSetting from "./SampleSetting.vue";
const { $app } = useNuxtApp();
const items = [
  {
    label: "New Application",
  },
  {
    label: "Install Agent",
  },
  {
    label: "Sampling",
  },
  {
    label: "Set up Agent",
  },
];

async function createNewApplication(payload: NewApplicationPayload) {
  await $app.create(payload);
}
</script>
