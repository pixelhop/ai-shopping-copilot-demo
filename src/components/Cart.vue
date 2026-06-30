<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { RouterLink } from 'vue-router';
import ConfettiExplosion from "vue-confetti-explosion";
import { useTimeoutFn } from '@vueuse/core';
import { ShoppingBagIcon, XMarkIcon } from '@heroicons/vue/24/outline';
import { cart, totalPrice } from '../cart';
const cartOpen = ref(false);


const showConfetti = ref(false);
const { start, stop } = useTimeoutFn(() => {
  showConfetti.value = false;
  stop();
}, 3000);
const totalItems = computed(() => {
    return cart.value.reduce((total, item) => {
        return total + item.qty;
    }, 0);
});
watch(totalItems, async (newTotal, oldTotal) => {
    if (newTotal > oldTotal) {
        showConfetti.value = false;
        await nextTick();
        showConfetti.value = true;
        start();
    }
});
</script>

<template>
    <div class="relative">
        <div class="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <ConfettiExplosion v-if="showConfetti" :particleCount="120" :force="0.6" />
        </div>

        <button
            @click="cartOpen = !cartOpen"
            title="Cart"
            class="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-all hover:border-slate-300 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
            <ShoppingBagIcon class="h-5 w-5" />
            <span
                v-if="totalItems > 0"
                class="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[11px] font-bold text-white ring-2 ring-white"
            >
                {{ totalItems }}
            </span>
        </button>

        <!-- Backdrop -->
        <div v-if="cartOpen" class="fixed inset-0 z-30" @click="cartOpen = false"></div>

        <transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="opacity-0 -translate-y-2"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-2"
        >
            <div
                v-if="cartOpen"
                class="absolute right-0 top-full z-40 mt-3 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card-hover"
            >
                <div class="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                    <h4 class="font-display text-base font-bold text-slate-900">Your cart</h4>
                    <button
                        @click="cartOpen = false"
                        title="Close cart"
                        class="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                    >
                        <XMarkIcon class="h-5 w-5" />
                    </button>
                </div>

                <div class="max-h-80 overflow-y-auto px-5 py-4">
                    <div v-if="cart.length === 0" class="flex flex-col items-center gap-3 py-8 text-center">
                        <span class="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                            <ShoppingBagIcon class="h-6 w-6" />
                        </span>
                        <p class="text-sm text-slate-500">Your cart is empty</p>
                    </div>

                    <div v-else class="space-y-4">
                        <div v-for="product in cart" :key="product.id" class="flex gap-3">
                            <img :src="product.image" :alt="product.name" class="h-14 w-14 shrink-0 rounded-xl border border-slate-100 object-cover" />
                            <div class="min-w-0 flex-1">
                                <h5 class="truncate text-sm font-semibold leading-tight text-slate-900">{{ product.name }}</h5>
                                <p class="mt-0.5 text-xs text-slate-400">Qty {{ product.qty }}</p>
                            </div>
                            <p class="text-sm font-semibold text-slate-900">£{{ (product.price * product.qty).toFixed(2) }}</p>
                        </div>
                    </div>
                </div>

                <div class="border-t border-slate-100 px-5 py-4">
                    <div class="flex items-center justify-between">
                        <p class="text-sm font-medium text-slate-500">Subtotal</p>
                        <p class="font-display text-lg font-bold text-slate-900">£{{ totalPrice.toFixed(2) }}</p>
                    </div>
                    <RouterLink
                        v-if="cart.length > 0"
                        to="/checkout"
                        class="btn-primary mt-4 w-full"
                        @click="cartOpen = false"
                    >
                        Go to checkout
                    </RouterLink>
                </div>
            </div>
        </transition>
    </div>
</template>

<style scoped>

</style>