<template>
    <div
        class="flex items-center gap-3 rounded-[5px] border border-white/10 bg-neutral-950 py-2 pr-2 pl-4 font-mono text-[13.5px] text-highlighted"
    >
        <span class="min-w-0 flex-1 break-all" ref="env">
            <span class="text-sky-400">{{ envName }}</span
            ><span class="text-dimmed">=</span>{{ value }}
        </span>
        <UButton
        @click="copyTextFromElement"
            icon="i-lucide-copy"
            color="neutral"
            variant="outline"
            aria-label="Copy token"
            class="size-9 shrink-0 justify-center rounded-[5px] bg-neutral-900 text-muted ring-white/10 hover:text-highlighted"
        />
    </div>
</template>

<script lang="ts" setup>
import { useTemplateRef } from 'vue';
defineProps<{
  envName: string;
  value: any
}>();
const  selector: string = 'env'
 const element:ShallowRef<any>= useTemplateRef('env')
function copyTextFromElement() { 
  console.log("Element based on ref",element);
  const data: string = element.value.innerText;

  navigator.clipboard.writeText(data); 
}
</script>
