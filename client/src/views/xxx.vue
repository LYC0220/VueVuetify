<template>
  <b>{{message}}</b>
</template>

<script setup>
import { ref,onMounted } from 'vue'
import axios from 'axios'

const message = ref('載入中...')

onMounted(async () => {
  axios.get('/server/users')
    .then(res => {
      console.log(res.data);
    })
    .catch(err => {
      console.error('請求失敗', err);
    });
})
</script>

<style>

</style>