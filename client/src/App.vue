<template>
  <v-app>
    <v-navigation-drawer 
      expand-on-hover
      rail
      permanent
      stateless
    >
      <v-list>
        <v-list-item
          prepend-avatar="https://randomuser.me/api/portraits/women/85.jpg"
          subtitle="sandra_a88@gmailcom"
          title="Sandra Adams"
        />
      </v-list>

      <v-divider />

      <v-list density="compact" nav>
        <v-list-item 
          prepend-icon="mdi-home" 
          title="主畫面" 
          @click="RouterLink('/home')"
          value="myfiles"
        />
        <v-list-item 
          prepend-icon="mdi-account-multiple" 
          title="公司員工" 
          @click="RouterLink('/xxx')"
          value="shared" 
        />
        <v-list-item 
          prepend-icon="mdi-star" 
          title="123" 
          @click="RouterLink('')"
          value="starred" 
        />
      </v-list>
    </v-navigation-drawer>

    <v-app-bar scroll-threshold="0">
      <template #prepend>
        <v-app-bar-nav-icon v-show="bar" />
      </template>
      <v-app-bar-title>公司管理後台</v-app-bar-title>
      <template #append>
        <v-btn prepend-icon="mdi-logout" variant="outlined" class="mr-2" @click="loogut()">
          登出後台
        </v-btn>
      </template>
    </v-app-bar>

    <v-main class="pd-0">
      <v-container fluid>
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ref,onMounted } from 'vue'
import axios from 'axios'

const router = useRouter()

const RouterLink = (url) => {
  router.push(`${url}`)
}

const loogut = () => {
  localStorage.removeItem('token')
  router.push('/login')
}

const bar = ref(false)

</script>

<style scoped>

.router-link a{
  color: aliceblue;
  text-decoration: none;
}

</style>
