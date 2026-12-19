<template>
<div class="p-4">    
    <p class="text-sm leading-[1.55] text-muted p-4">
        Sampling reduces the number of events sent to Nightwatch to manage your
        usage. We recommend starting at 10% for request sampling and adjusting
        as needed.
    </p>

    <div class="flex flex-col gap-2.5 p-4">
        <h3 class="text-sm font-semibold text-highlighted">Environment configuration</h3>

        <div class="overflow-hidden rounded-[5px] border border-white/10 bg-neutral-950">
            <div class="flex items-center border-b border-white/[0.08] bg-white/[0.02]">
                <div class="flex-1 border-r border-white/[0.08]">
                    <UDropdownMenu :items="items" :ui="{ content: 'w-72 p-1', item: 'justify-between gap-3' }">
                        <UButton
                            label="Open"
                            color="neutral"
                            variant="ghost"
                            trailing-icon="i-lucide-chevron-down"
                            class="h-11 rounded-none px-4 text-[13.5px] font-medium text-highlighted"
                            :ui="{ trailingIcon: 'size-3.5 text-muted' }"
                        />

                        <template #exceptions>
                            <div class="flex w-full items-center justify-between gap-3">
                                <span class="text-[13px] text-highlighted">Exceptions</span>
                                <USelect v-model="sampling.exceptions" :items="sampleRates" size="sm" class="w-36" />
                            </div>
                        </template>
                        <template #requests>
                            <div class="flex w-full items-center justify-between gap-3">
                                <span class="text-[13px] text-highlighted">Requests</span>
                                <USelect v-model="sampling.requests" :items="sampleRates" size="sm" class="w-36" />
                            </div>
                        </template>
                        <template #commands>
                            <div class="flex w-full items-center justify-between gap-3">
                                <span class="text-[13px] text-highlighted">Commands</span>
                                <USelect v-model="sampling.commands" :items="sampleRates" size="sm" class="w-36" />
                            </div>
                        </template>
                    </UDropdownMenu>
                </div>
                <UButton
                    icon="i-lucide-copy"
                    color="neutral"
                    variant="outline"
                    aria-label="Copy configuration"
                    class="mx-2 size-[34px] shrink-0 justify-center rounded-[5px] bg-neutral-900 text-muted ring-white/10 hover:text-highlighted"
                    @click="getEnvValue"
                />
            </div>

            <div
                ref="env-text"
                class="env-value flex flex-col overflow-x-auto p-4 font-mono text-[13px] leading-[1.8] whitespace-nowrap text-highlighted"
            >
                <span v-if="sampling.exceptions !== 1">
                    <span class="text-sky-400">NIGHTWATCH_EXCEPTION_SAMPLE_RATE</span><span class="text-dimmed">=</span>{{ sampling.exceptions }}
                </span>

                <span v-if="sampling.requests !== 1">
                    <span class="text-sky-400">NIGHTWATCH_Request_SAMPLE_RATE</span><span class="text-dimmed">=</span>{{ sampling.requests }}
                </span>

                <span v-if="sampling.commands !== 1">
                    <span class="text-sky-400">NIGHTWATCH_COMMAND_SAMPLE_RATE</span><span class="text-dimmed">=</span>{{ sampling.commands }}
                </span>
            </div>
        </div>
    </div>

    <div class="flex justify-end">
        <BaseButton label="Next" :block="false" class="px-[22px]" @click="emit('sampleCompleted', true)" />
    </div>
    
</div>
</template>

<script setup lang="ts">
import { useTemplateRef } from "vue";
import type { DropdownMenuItem } from "@nuxt/ui";
const  envText= useTemplateRef("env-text");
const emit = defineEmits<{
    sampleCompleted: [value: boolean];
}>();

function getEnvValue() {
  const text:string = envText.value?.innerText ?? "";
  navigator.clipboard.writeText(text);
  console.log("Text included",text);
 }
const sampling = reactive<Sampling>({
  exceptions: 1,
  requests: 0.1,
  commands: 1
});

const sampleRates = [
    { label: "0%", value: 0 },
    { label: "5%", value: 0.05 },
    { label: "10%", value: 0.1 },
    { label: "25%", value: 0.25 },
    { label: "50%", value: 0.5 },
    { label: "70%", value: 0.7 },
    { label: "75%", value: 0.75 },
    { label: '100% "Default"', value: 1 },
];

const items = ref<DropdownMenuItem[]>([
    { label: "Exceptions", slot: "exceptions" },
    { label: "Requests", slot: "requests" },
    { label: "Commands", slot: "commands" },
]);
</script>
