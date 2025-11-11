<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { client } from '@chord-ts/rpc/client';
import type { Client } from '#build/types/server/rpc';

const rpc = client<Client>({ endpoint: '/api/rpc' });

const res = ref<string | null>(null);

onMounted(async () => {
  res.value = await rpc.Say.hello('world');
  console.log(res.value)
});
</script>

<template>
  <div>
    <h1 class="text-sm text-primary">Test Endpoint</h1>
    {{ res }}
  </div>
</template>