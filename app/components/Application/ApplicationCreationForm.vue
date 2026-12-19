<template>
  <UForm :schema="schema" :state="state" class="flex flex-col gap-6 p-4">
    <div class="flex items-start gap-4">
      <div class="flex-1">
        <BaseInput v-model="state.name" name="name" label="Application name" placeholder="e.g. checkout-api" />
      </div>

      <UFormField name="icon" label="Icon" :ui="{ label: 'text-[13px] font-medium', container: 'mt-2' }">
        <div class="flex items-center gap-3">
          <div
            class="flex size-11 items-center justify-center overflow-hidden rounded-[5px] border border-dashed border-accented bg-neutral-950"
          >
            <img v-if="iconPreview" :src="iconPreview" alt="" class="size-full object-cover" />
          </div>

          <label
            class="flex h-11 cursor-pointer items-center gap-2 rounded-[5px] border border-default bg-neutral-800 px-4 text-sm font-semibold text-highlighted transition-colors hover:bg-neutral-700"
          >
            <UIcon name="i-lucide-upload" class="size-4" />
            Upload
            <input type="file" accept="image/png,image/jpeg" class="sr-only" @change="onIconChange" />
          </label>

          <p class="text-[12px] leading-tight text-muted">PNG or JPG<br />Up to 2 MB</p>
        </div>
      </UFormField>
    </div>

    <section class="flex flex-col gap-5 rounded-[5px] border border-default bg-neutral-950/40 p-5">
      <header class="flex flex-col gap-0.5">
        <h2 class="text-[15px] font-semibold text-highlighted">Add your first environment</h2>
        <p class="text-[13px] text-muted">You can add more environments after setup.</p>
      </header>

      <div class="grid grid-cols-2 gap-4">
        <BaseInput v-model="state.name" name="environment.name" label="Environment name" placeholder="Production" />

        <UFormField
          name="environment.color"
          label="Environment color"
          :ui="{ label: 'text-[13px] font-medium', container: 'mt-2' }"
        >
          <USelect
            v-model="state.env_color as string"
            :items="environmentColors"
            variant="none"
            class="w-full"
            :ui="{ base: 'auth-input ps-9!', leading: 'ps-3' }"
          >
            <template #leading>
              <span class="size-3.5 rounded-[3px]" :style="{ backgroundColor: selectedColor?.hex }" />
            </template>
            <template #item-leading="{ item }">
              <span class="size-3.5 rounded-[3px]" :style="{ backgroundColor: item.hex }" />
            </template>
          </USelect>
        </UFormField>
      </div>

      <BaseInput
        v-model="state.env_url"
        name="environment.url"
        label="Environment URL"
        placeholder="https://example.com"
        optional
      />
    </section>

    <div class="flex justify-end">
      <BaseButton type="submit" label="Create" :block="false" class="px-5" @click="submitForm"/>
    </div>
  </UForm>
</template>

<script lang="ts" setup>
import BaseInput from "~/components/base/BaseInput.vue";
import BaseButton from "~/components/base/BaseButton.vue";
import z from "zod";

const environmentColors = [
  { label: "Blue", value: "blue", hex: "#3b82f6" },
  { label: "Green", value: "green", hex: "#22c55e" },
  { label: "Purple", value: "purple", hex: "#a855f7" },
  { label: "Orange", value: "orange", hex: "#f97316" },
  { label: "Red", value: "red", hex: "#ef4444" },
];
const schema = z.object({
 name: z.string("Application is requied").min(1,"Application Name is required!"),
  logo: z.file().mime(["image/jpeg","image/png"]).max(2 * 1024 * 1024,"Icon must be 2MB or less").optional(),
  env_name:z.string().optional(),
    env_color: z.enum(["blue","green","purple","orange","red"]),
    env_url: z.url("Please enter a valid url").optional().or(z.literal("")),
});

const emit = defineEmits<{
    submit:[NewApplicationPayload]
}>();

const state = reactive<NewApplicationPayload>({
  name: undefined,
  logo: undefined,
  env_name: "Production",
    env_color: "blue",
    env_url: undefined,
});

// zod validation

function submitForm(){
    emit("submit",state);
}
const selectedColor = computed(() => environmentColors.find((c) => c.value === state.env_color));

const iconPreview = ref<string>();

function onIconChange(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;

  state.logo = file;
  if (iconPreview.value) URL.revokeObjectURL(iconPreview.value);
  iconPreview.value = URL.createObjectURL(file);
}
</script>
