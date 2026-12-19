<template>
    <div class="flex flex-col p-4 gap-2.5">
        <h3 class="text-sm font-semibold text-highlighted">Install the OneLog package</h3>
        <UTabs
            :items="items"
            variant="link"
            :ui="{
                root: 'gap-0 overflow-hidden rounded-[5px] border border-white/10 bg-neutral-950',
                list: 'border-b border-white/[0.08] bg-white/[0.02] px-0',
                indicator: 'bottom-0 h-0.5 rounded-none',
                trigger: 'h-11 rounded-none px-4 text-[13.5px] font-medium text-muted data-[state=active]:text-highlighted',
                content: 'p-0'
            }"
        >
            <template #content="{ item }">
                <CodeBlock :code="item.content" />
            </template>
        </UTabs>
    </div>

    <div class="flex flex-col gap-2.5 p-4">
        <h3 class="text-sm font-semibold text-highlighted">Add the token to your environment variables</h3>
         <EnvBlock env-name="ONELOG_API_TOKEN" :value="apiKey"/>     
    </div>

    <div class="flex flex-col p-4 gap-2.5">
        <div class="flex items-baseline justify-between gap-3">
            <h3 class="text-sm font-semibold text-highlighted">Configure OneLog to capture logs</h3>
            <span class="text-[13-4px] text-muted">Optional</span>
        </div>
    <EnvBlock envName="LOG_CHANNEL" :value="'log'"/> 
    </div>
</template>

<script setup lang="ts">
import apiClient from '~/plugins/api.client';

const items=[
    {
  label: 'npm',
  content: 'npm intsall @onelog/agent'
},
    {
  label: 'composer',
  content: 'composer require @onelog/agent'
},
];

const apiKey = ref<string>("");

 async function getAPIKEy() {
   apiKey.value = "Adffffdkhfiehrereryereirue";
}

onMounted(async () => {
  await getAPIKEy();
});

</script>