<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { ShoppingBagIcon } from '@heroicons/vue/24/outline';
import { StarIcon } from '@heroicons/vue/20/solid';

defineProps<{
    id: string;
    name: string;
    price: number;
    image: string;
}>();

const emit = defineEmits<{
    (e: 'add'): void
}>();
</script>

<template>
    <div class="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover">
        <RouterLink :to="`/products/${id}`" class="relative block aspect-square overflow-hidden bg-slate-100">
            <img
                :src="image"
                :alt="name"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <span class="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-600 shadow-sm backdrop-blur">
                {{ id }}
            </span>
        </RouterLink>

        <div class="flex flex-1 flex-col p-4">
            <div class="mb-1.5 flex items-center gap-1 text-amber-400">
                <StarIcon class="h-3.5 w-3.5" />
                <StarIcon class="h-3.5 w-3.5" />
                <StarIcon class="h-3.5 w-3.5" />
                <StarIcon class="h-3.5 w-3.5" />
                <StarIcon class="h-3.5 w-3.5 text-slate-200" />
                <span class="ml-1 text-xs font-medium text-slate-400">(24)</span>
            </div>

            <h4 class="text-sm font-semibold leading-snug text-slate-900">
                <RouterLink :to="`/products/${id}`" class="after:absolute after:inset-0 hover:text-brand-700">
                    {{ name }}
                </RouterLink>
            </h4>

            <div class="mt-auto flex items-center justify-between pt-4">
                <p class="font-display text-lg font-bold text-slate-900">£{{ price.toFixed(2) }}</p>
                <button
                    type="button"
                    title="Add to cart"
                    class="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm transition-all duration-200 hover:bg-brand-700 hover:shadow-card-hover active:scale-95"
                    @click="emit('add')"
                >
                    <ShoppingBagIcon class="h-5 w-5" />
                    <span class="sr-only">Add {{ name }} to cart</span>
                </button>
            </div>
        </div>
    </div>
</template>
