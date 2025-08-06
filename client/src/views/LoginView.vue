<!-- views/LoginView.vue -->
<template>
  <v-container class="d-flex justify-center align-center fill-height">
    <v-card width="400">
      <v-card-title>登入</v-card-title>
      <v-card-text>
        <v-text-field label="帳號" v-model="userid" />
        <v-text-field label="密碼" type="password" v-model="password" />
      </v-card-text>
      <v-card-actions>
        <v-btn color="primary" @click="login">登入</v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const userid = ref('')
const password = ref('')
const router = useRouter()

const login = async () => {
  try {
    const res = await axios.post('/server/login', {
      userid: userid.value,
      password: password.value
    })
    const token = res.data.token
    localStorage.setItem('token', token)
    router.push('/home')
  } catch (err) {
    alert('登入失敗')
    console.error(err)
  }
}
</script>
