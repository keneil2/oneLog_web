<template>
    <div class="mt-3.5 flex min-h-[46px] items-center justify-between gap-3 rounded-[5px] border border-primary/30 bg-primary/[0.07] px-4 font-mono text-[13px] font-medium tracking-[0.04em]">
        <span class="uppercase text-primary-300">Connection</span>
        
        <span class="flex items-center gap-2.5 uppercase text-amber-300 before:size-2.5 before:animate-pulse before:rounded-full before:bg-current before:ring-3 before:ring-amber-300/20 motion-reduce:before:animate-none">{{ status }}</span>
    </div>
</template>

<script setup lang="ts">
defineProps<{
  status: string;
}>();
</script>
