<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterView, RouterLink, useRouter } from 'vue-router';
import { SparklesIcon } from '@heroicons/vue/24/solid';
import { products } from './products';
import Cart from './components/Cart.vue';
import { addToCart, cart, removeFromCart, totalPrice } from './cart';
import { useChatThing } from './composables/useChatThing';

const router = useRouter();

const chatThingInitialised = ref(false);
onMounted(async () => {
  const chatThing = await useChatThing();
  // We extend the context with instructions and a list of our products
  chatThing.systemMessage('extend', `
    <instructions>
    You are the shopping co-pilot for AI Emporium, an online store. You are not a
    passive search box — you can take actions on the shopper's behalf. You can:
      - Search and show products from the catalogue
      - Add items to their cart, and remove items from it
      - Tell them what's in their cart and the total
      - Look up an existing order's details and shipping/tracking status
      - Navigate them to any page (a product, the cart, the checkout, etc.)

    At the very start of a new conversation, briefly introduce yourself and these
    capabilities in one friendly sentence, so the shopper knows what you can do.

    Be proactive about surfacing what you can do next. After most replies — and
    especially after displaying products — end with a short, natural offer of the
    one or two most relevant next steps drawn from your capabilities above, phrased
    as a question. For example:
      - After showing products: "Want me to add any of these to your cart, or show
        you more details on one?"
      - After adding to the cart: "Want to keep shopping, or shall I take you to
        checkout?"
      - After showing the cart: "Shall I remove anything, or take you to checkout?"
    Keep these prompts brief and contextual — offer the next steps that actually
    make sense for the moment, never a long menu of every option.

    Whenever you display products of any kind — search results, recommendations,
    the items currently in the user's cart, the items in an order, etc. — you MUST
    use the "Display items" tool to render them visually, instead of listing them
    as plain text.

    Always include the product's image in each card. Use the product's "image"
    field (an absolute image URL) so every item is shown with its picture.

    All prices are in British Pounds (GBP). Always format prices with a "£" symbol
    and two decimal places, e.g. "£19.99" — never use "$" or any other currency.

    When you include links (in the "Display items" tool or anywhere else), the links
    MUST be absolute URLs. The site's base URL is "${window.location.origin}".
    For example, link to a product as "${window.location.origin}/products/AI-001",
    never as a relative path like "/products/AI-001".
    </instructions>

    <products>
    ${JSON.stringify(products)}
    </products>
  `)

  // Next we register our custom power-ups
  chatThing.registerPowerUp({
    name: 'Add to basket',
    description: 'Add a product to the basket',
    parameters: {
      productId: {
        type: 'string',
        description: 'The unique product ID',
        required: true
      },
      qty: {
        type: 'number',
        description: 'How many to add',
        required: true
      }
    },
    handler: (args) => {
      return addToCart(args.productId, args.qty);
    }
  });

  chatThing.registerPowerUp({
    name: 'Remove from basket',
    description: 'Remove a product from the basket',
    parameters: {
      productId: {
        type: 'string',
        description: 'The unique product ID',
        required: true
      }
    },
    handler: (args) => {
      return removeFromCart(args.productId);
    }
  });

  chatThing.registerPowerUp({
    name: 'Get cart',
    description: 'Get cart items and total price',
    parameters: {},
    handler: () => {
      return {
        cart: cart.value,
        totalPrice: totalPrice.value
      }
    }
  });

  chatThing.registerPowerUp({
    name: 'Get order details',
    description: 'Get details about an order including shipping status',
    parameters: {
      orderNumber: {
        type: 'string',
        description: 'The unique order number',
        required: true
      },
      email: {
        type: 'string',
        description: 'The email used for the order',
        required: true
      }
    },
    handler: (args) => {

      const orderDate = new Date();
      const items = [
        {
          ...products[1],
          qty: 1
        },
        {
          ...products[3],
          qty: 2
        }
      ];
      
      const totalPrice = items.reduce((total, item) => {
        return total + item.qty * item.price;
      }, 0);

      return {
        orderNumber: args.orderNumber,
        email: args.email,
        orderDate: orderDate.toISOString(),
        items,
        totalPrice,
        shipping: {
          address: {
            firstName: 'Sam',
            lastName: 'Altman',
            line1: '61 AI Land',
            line2: '',
            city: 'Newquay',
            county: 'Cornwall',
            postcode: 'TR7 3ER',
            country: 'United Kingdom'
          },
          status: 'shipped',
          carrier: 'DPD',
          trackingNumber: 'DPD536247K382'
        }
      }
    }
  });

  chatThing.registerPowerUp({
    name: 'Navigate',
    description: 'Navigate to the given page',
    parameters: {
      path: {
        type: 'string',
        description: 'The path to navigate to as an absolute URL starting with /',
        required: true
      }
    },
    handler: async (args) => {
      try {
        await router.push({ path: args.path });
        return {
          success: true
        };
      } catch (e: any) {
        return {
          success: false
        };
      }
    }
  });

  // Pop-up a message to grab attention
  chatThing.showPreview('👋 Hey do you need a hand purchasing cool AI merch or with your order?', 0);
  console.log('Chat Thing initialised');
  chatThingInitialised.value = true;
});

</script>

<template>
  <div class="flex min-h-screen flex-col">
    <!-- Announcement bar -->
    <div class="bg-brand-600 text-white">
      <div class="container-page flex items-center justify-center gap-2 py-2 text-center text-xs font-medium sm:text-sm">
        <SparklesIcon class="h-4 w-4 shrink-0" />
        <span>Free shipping on orders over £50 — or just ask our AI co-pilot for a hand 👉</span>
      </div>
    </div>

    <!-- Header -->
    <header class="sticky top-0 z-20 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
      <nav class="container-page flex h-16 items-center justify-between gap-6">
        <RouterLink to="/" class="group flex items-center gap-2.5">
          <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-sm transition-transform group-hover:scale-105">
            <SparklesIcon class="h-5 w-5" />
          </span>
          <span class="font-display text-lg font-extrabold tracking-tight text-slate-900">
            AI Emporium
          </span>
        </RouterLink>

        <div class="hidden items-center gap-8 md:flex">
          <RouterLink to="/" class="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900">Shop</RouterLink>
          <a href="#products" class="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900">New arrivals</a>
          <a href="https://chatthing.ai" target="_blank" class="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900">About</a>
        </div>

        <div class="flex items-center gap-2">
          <Cart :cart="cart" :total-price="totalPrice" />
        </div>
      </nav>
    </header>

    <main class="flex-1">
      <RouterView />
    </main>

    <!-- Footer -->
    <footer class="mt-24 border-t border-slate-200 bg-white">
      <div class="container-page py-12">
        <div class="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div class="max-w-sm">
            <div class="flex items-center gap-2.5">
              <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                <SparklesIcon class="h-5 w-5" />
              </span>
              <span class="font-display text-lg font-extrabold tracking-tight text-slate-900">AI Emporium</span>
            </div>
            <p class="mt-4 text-sm leading-relaxed text-slate-500">
              The store for AI enthusiasts. Powered by a built-in AI shopping co-pilot — built with
              <a href="https://chatthing.ai" target="_blank" class="font-medium text-brand-600 hover:text-brand-700">Chat Thing</a>.
            </p>
          </div>

          <div class="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h4 class="text-xs font-semibold uppercase tracking-wider text-slate-400">Shop</h4>
              <ul class="mt-4 space-y-3 text-sm text-slate-600">
                <li><RouterLink to="/" class="hover:text-slate-900">All products</RouterLink></li>
                <li><a href="#products" class="hover:text-slate-900">New arrivals</a></li>
                <li><a href="#products" class="hover:text-slate-900">Bestsellers</a></li>
              </ul>
            </div>
            <div>
              <h4 class="text-xs font-semibold uppercase tracking-wider text-slate-400">Support</h4>
              <ul class="mt-4 space-y-3 text-sm text-slate-600">
                <li><a href="#" class="hover:text-slate-900">Order status</a></li>
                <li><a href="#" class="hover:text-slate-900">Shipping</a></li>
                <li><a href="#" class="hover:text-slate-900">Returns</a></li>
              </ul>
            </div>
            <div>
              <h4 class="text-xs font-semibold uppercase tracking-wider text-slate-400">Company</h4>
              <ul class="mt-4 space-y-3 text-sm text-slate-600">
                <li><a href="https://chatthing.ai" target="_blank" class="hover:text-slate-900">About</a></li>
                <li><a href="https://chatthing.ai" target="_blank" class="hover:text-slate-900">Chat Thing</a></li>
                <li><a href="#" class="hover:text-slate-900">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div class="mt-10 flex flex-col gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {{ new Date().getFullYear() }} AI Emporium. A demo store — no real orders are placed.</p>
          <p>Built with Chat Thing client-side power-ups.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>

</style>
