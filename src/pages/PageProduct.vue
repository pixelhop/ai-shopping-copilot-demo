<script setup lang="ts">
import { computed, watchEffect } from 'vue';
import { RouterLink } from 'vue-router';
import { useSeoMeta } from 'unhead';
import { ShoppingBagIcon, TruckIcon, ArrowPathIcon, ShieldCheckIcon, ChevronRightIcon } from '@heroicons/vue/24/outline';
import { StarIcon } from '@heroicons/vue/20/solid';
import { products } from '../products';
import { addToCart } from '../cart';

const props = defineProps<{
    productId: string;
}>();
const product = computed(() => products.find(p => p.id === props.productId))

const related = computed(() =>
    products.filter(p => p.id !== props.productId).slice(0, 4)
);

watchEffect(() => {
    useSeoMeta({
        title: product.value ? `${product.value.name} — AI Emporium` : 'AI Emporium',
        description: product.value?.description
    });
});
</script>

<template>
    <section v-if="product" :key="product.id" class="container-page py-10">
        <!-- Breadcrumb -->
        <nav class="mb-8 flex items-center gap-1.5 text-sm text-slate-500">
            <RouterLink to="/" class="hover:text-slate-900">Home</RouterLink>
            <ChevronRightIcon class="h-4 w-4 text-slate-300" />
            <RouterLink to="/#products" class="hover:text-slate-900">Shop</RouterLink>
            <ChevronRightIcon class="h-4 w-4 text-slate-300" />
            <span class="font-medium text-slate-700">{{ product.name }}</span>
        </nav>

        <div class="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <!-- Gallery -->
            <div>
                <div class="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-card">
                    <img :src="product.image" :alt="product.name" class="aspect-square w-full object-cover" />
                </div>
            </div>

            <!-- Details -->
            <div class="flex flex-col">
                <span class="badge w-fit">{{ product.id }}</span>

                <h1 class="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    {{ product.name }}
                </h1>

                <div class="mt-3 flex items-center gap-3">
                    <div class="flex items-center text-amber-400">
                        <StarIcon class="h-4 w-4" />
                        <StarIcon class="h-4 w-4" />
                        <StarIcon class="h-4 w-4" />
                        <StarIcon class="h-4 w-4" />
                        <StarIcon class="h-4 w-4 text-slate-200" />
                    </div>
                    <span class="text-sm text-slate-500">4.0 · 24 reviews</span>
                </div>

                <p class="mt-6 font-display text-3xl font-bold text-slate-900">£{{ product.price.toFixed(2) }}</p>

                <div class="mt-6 text-base leading-relaxed text-slate-600 [&_strong]:font-semibold [&_strong]:text-slate-900" v-html="product.description" />

                <div class="mt-8 flex flex-col gap-3 sm:flex-row">
                    <button type="button" class="btn-primary flex-1 px-6 py-3.5 text-base" @click="addToCart(product.id, 1)">
                        <ShoppingBagIcon class="h-5 w-5" />
                        Add to cart
                    </button>
                    <RouterLink to="/checkout" class="btn-secondary px-6 py-3.5 text-base" @click="addToCart(product.id, 1)">
                        Buy it now
                    </RouterLink>
                </div>

                <!-- Trust row -->
                <dl class="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-3">
                    <div class="flex items-start gap-3">
                        <TruckIcon class="h-5 w-5 shrink-0 text-brand-600" />
                        <div>
                            <dt class="text-sm font-semibold text-slate-900">Free shipping</dt>
                            <dd class="text-xs text-slate-500">On orders over £50</dd>
                        </div>
                    </div>
                    <div class="flex items-start gap-3">
                        <ArrowPathIcon class="h-5 w-5 shrink-0 text-brand-600" />
                        <div>
                            <dt class="text-sm font-semibold text-slate-900">30-day returns</dt>
                            <dd class="text-xs text-slate-500">No questions asked</dd>
                        </div>
                    </div>
                    <div class="flex items-start gap-3">
                        <ShieldCheckIcon class="h-5 w-5 shrink-0 text-brand-600" />
                        <div>
                            <dt class="text-sm font-semibold text-slate-900">Secure checkout</dt>
                            <dd class="text-xs text-slate-500">Encrypted payments</dd>
                        </div>
                    </div>
                </dl>
            </div>
        </div>

        <!-- Related products -->
        <div class="mt-20">
            <h2 class="font-display text-2xl font-bold tracking-tight text-slate-900">You might also like</h2>
            <div class="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
                <RouterLink
                    v-for="item in related"
                    :key="item.id"
                    :to="`/products/${item.id}`"
                    class="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
                >
                    <div class="aspect-square overflow-hidden bg-slate-100">
                        <img :src="item.image" :alt="item.name" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div class="p-4">
                        <h4 class="text-sm font-semibold text-slate-900 group-hover:text-brand-700">{{ item.name }}</h4>
                        <p class="mt-1 font-display font-bold text-slate-900">£{{ item.price.toFixed(2) }}</p>
                    </div>
                </RouterLink>
            </div>
        </div>
    </section>

    <section v-else class="container-page py-24 text-center">
        <h1 class="font-display text-2xl font-bold text-slate-900">Product not found</h1>
        <p class="mt-2 text-slate-500">We couldn't find that product.</p>
        <RouterLink to="/" class="btn-primary mt-6">Back to shop</RouterLink>
    </section>
</template>
