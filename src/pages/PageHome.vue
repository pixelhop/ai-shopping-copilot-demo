<script setup lang="ts">
import { products } from '../products';
import Product from '../components/Product.vue';
import { addToCart } from '../cart';
import { SparklesIcon, ChatBubbleLeftRightIcon, TruckIcon, ShieldCheckIcon } from '@heroicons/vue/24/outline';

function openCopilot() {
  window.chatThing?.show?.();
}
</script>

<template>
  <!-- Hero -->
  <section class="relative overflow-hidden border-b border-slate-200 bg-white">
    <!-- Decorative gradient blobs -->
    <div class="pointer-events-none absolute inset-0 -z-0">
      <div class="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-300/40 blur-3xl"></div>
      <div class="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-brand-200/50 blur-3xl"></div>
    </div>

    <div class="container-page relative grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
      <div class="animate-fade-in-up">
        <span class="badge">
          <SparklesIcon class="h-3.5 w-3.5" />
          New: Shop with our AI co-pilot
        </span>
        <h1 class="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          The store for
          <span class="bg-gradient-to-r from-brand-500 to-brand-400 bg-clip-text text-transparent">
            AI enthusiasts
          </span>
        </h1>
        <p class="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">
          Curated merch for people who love machine learning — from neural-network socks to
          AI-generated fortune cookies. Not sure what to get? Ask our AI shopping co-pilot.
        </p>
        <div class="mt-8 flex flex-wrap items-center gap-3">
          <a href="#products" class="btn-primary px-6 py-3 text-base">
            Shop the collection
          </a>
          <button
            type="button"
            class="btn-secondary px-6 py-3 text-base"
            @click="openCopilot"
          >
            <ChatBubbleLeftRightIcon class="h-5 w-5" />
            Ask the co-pilot
          </button>
        </div>

        <div class="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-slate-500">
          <div class="flex items-center gap-2">
            <TruckIcon class="h-5 w-5 text-brand-600" />
            Free shipping over £50
          </div>
          <div class="flex items-center gap-2">
            <ShieldCheckIcon class="h-5 w-5 text-brand-600" />
            Secure checkout
          </div>
        </div>
      </div>

      <!-- Hero product collage -->
      <div class="relative hidden lg:block">
        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-4 pt-10">
            <img :src="products[4].image" :alt="products[4].name" class="aspect-square w-full rounded-3xl object-cover shadow-card" />
            <img :src="products[7].image" :alt="products[7].name" class="aspect-square w-full rounded-3xl object-cover shadow-card" />
          </div>
          <div class="space-y-4">
            <img :src="products[3].image" :alt="products[3].name" class="aspect-square w-full rounded-3xl object-cover shadow-card" />
            <img :src="products[0].image" :alt="products[0].name" class="aspect-square w-full rounded-3xl object-cover shadow-card" />
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Products -->
  <section id="products" class="container-page scroll-mt-24 py-16">
    <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 class="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Shop all products
        </h2>
        <p class="mt-2 text-slate-500">Find all the best AI-related merch before it's too late.</p>
      </div>
      <span class="text-sm font-medium text-slate-400">{{ products.length }} items</span>
    </div>

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <Product
        v-for="product in products"
        :key="product.id"
        :id="product.id"
        :name="product.name"
        :price="product.price"
        :image="product.image"
        @add="addToCart(product.id, 1)"
      />
    </div>
  </section>
</template>
