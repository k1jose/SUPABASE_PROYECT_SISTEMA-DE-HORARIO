<script setup lang="ts">
import { supabase } from '@/lib/supabaseClient';
import NavBar from '@/components/NavBar.vue'
console.log(supabase)
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <NavBar />
    <main class="max-w-5xl mx-auto px-4 py-6">
      <router-view/>
    </main>
  </div>
</template>

<style scoped>
</style>
