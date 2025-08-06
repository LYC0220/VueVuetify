<template>
  <v-app>
    <v-main>
      <v-container fluid>
        <v-row justify="start">

          <!-- 最新消息 -->
          <v-col cols="12" lg="3" class="card">
            <b>最新消息</b>
            <v-card height="250">
              <v-card-title class="text-h4">本月最佳員工!</v-card-title>
              <v-card-subtitle class="text-h6 text-white">廖育展員工</v-card-subtitle>
              <v-card-text class="text-h4 text-yellow">銷售總金額93萬!</v-card-text>
              <v-btn
                color="white"
                variant="flat"
                style="position: absolute; bottom: 16px; left: 16px;"
              >
              了解更多
              </v-btn>
              <img src="../../public/good.png" style="position: absolute; bottom: 16px; right: 16px; width: 100px; height: 100px; z-index: -1;">
            </v-card>
          </v-col>
          
          <!-- 公司財務 -->
          <v-col cols="12" lg="5" class="card">
            <b>公司財務</b>
            <v-card height="250" class="d-flex justify-center align-center">
              <v-container fluid>
                <v-row dflex class="d-flex justify-center align-center">
                  <v-col cols="4" md="3">
                    <v-card height="80" class="d-flex flex-column justify-center align-center mb-4">
                      <v-card-title>總收入</v-card-title>
                      <v-card-text>$955637.00</v-card-text>
                    </v-card>
                    <v-card height="80" class="d-flex flex-column justify-center align-center">
                      <v-card-title>總支出</v-card-title>
                      <v-card-text>$86733.00</v-card-text>
                    </v-card>
                  </v-col>
                  <v-col cols="4" md="4" class="d-flex justify-center align-center flex-column">
                    <v-progress-circular
                      :model-value="60"
                      :rotate="360"
                      :size="180"
                      :width="30"
                      color="green"
                    >
                    <b class="progress-text">60%</b>
                    </v-progress-circular>
                    <b class="mt-3">當月收入目標</b>
                    </v-col>
                    <v-col cols="4" md="4" class="d-flex justify-center align-center flex-column">
                      <v-progress-circular
                      :model-value="10"
                      :rotate="360"
                      :size="180"
                      :width="30"
                      color="red"
                    >
                    <b class="progress-text">10%</b>
                    </v-progress-circular>
                    <b class="mt-3">當月支出限額</b>
                  </v-col>
                </v-row>
              </v-container>

            </v-card>
          </v-col>

          <!-- 統計資料 -->
          <v-col cols="6" lg="4" class="card">
            <b>統計資料</b>
            <v-card height="250" class="d-flex justify-center align-center pa-0">
              <v-card-text class="h-100 w-100">
                <BarChart />
              </v-card-text>
            </v-card>
          </v-col>

          <!-- 銀行存款 -->
          <v-col cols="6" lg="5" class="card">
            <b>銀行存款</b>
            <v-card height="350" class="d-flex justify-center align-center pa-4" >
              <v-data-table-virtual
                :headers="bank_headers"
                :items="bank_items"
                height="350"
                fixed-header
              ></v-data-table-virtual>
            </v-card>
          </v-col>

          <!-- 公司訊息 -->
          <v-col cols="12" lg="2" class="card">
            <b>公司訊息</b>
            <v-card height="350" style="overflow-y: scroll;">
              <v-card-title class="d-flex justify-center align-center mt-3">今天日期 2025-05-15</v-card-title>
              <v-card-text>
                <v-timeline align="start" density="compact">
                  <v-timeline-item
                    v-for="message in messages"
                    :key="message.time"
                    :dot-color="message.color"
                    size="x-small"
                  >
                    <div class="mb-4">
                      <div class="font-weight-normal">
                        <h3>{{ message.commpany }}</h3>
                        {{ message.time }}
                      </div>
                      <div>{{ message.message }}</div>
                    </div>
                  </v-timeline-item>
                </v-timeline>
              </v-card-text>
            </v-card>
          </v-col>

          <!-- 各國匯率 -->
          <v-col cols="12" lg="5" class="card">
            <b>出口國家匯率</b>
            <v-sheet
              height="350"
              class="d-flex justify-center align-center flex-column flex-wrap pa-0"
              style="overflow-x:scroll ;"
            >
              <v-card
                v-for="(card, i) in rate_items"
                :key="i"
                class="mx-auto ma-1 d-flex justify-center align-center"
                :href="card.link"
                width="320"
                rel="noopener"
                target="_blank"
                :color="card.color"
              >
                <v-card-title>
                  <img :src="card.img" style="width:50px; margin-right: -10px;" />
                </v-card-title>
                <v-card-subtitle class="text-h6 pb-1">{{ card.title }}</v-card-subtitle>
                <v-card-text>
                  買入{{ card.buy }}<br />
                  賣出{{ card.sell }}
                </v-card-text>
              </v-card>
              <v-card 
                width="320" 
                height="70" 
                class="ma-2 d-flex justify-center align-center"
                append-icon="mdi-open-in-new"
                target="_blank"
                href="https://www.stockq.org/market/currency.php"
              >
                
                <b>其他國家匯率</b>
              </v-card>
            </v-sheet>
          </v-col>

          <!-- 後台執行人員列表 -->
          <v-col cols="12" lg="12" class="card">
            <b>後台執行人員列表</b>
            <v-card height="400">
              <v-data-table-virtual
                :headers="user_headers"
                :items="user_items"
                item-value="name"
                fixed-header
                height="400"
              >
                <template v-slot:[`item.name`]="{ item }">
                  <v-avatar size="32" class="me-2">
                    <v-icon aria-hidden="false">
                      {{item.avatar}}
                    </v-icon>
                  </v-avatar>
                </template>
                <template v-slot:[`item.role`]="{ item }">
                  <v-icon size="small" class="me-1" :color="item.roleColor">{{ item.roleIcon }}</v-icon>
                  {{ item.role }}
                </template>

                <template v-slot:[`item.status`]="{ item }">
                  <v-chip :color="item.statusColor" size="small" variant="flat">
                    {{ item.status }}
                  </v-chip>
                </template>
              </v-data-table-virtual>
            </v-card>
          </v-col>

        </v-row>

        
      </v-container>
    </v-main>
  </v-app>
</template>


<script setup>
import { ref,reactive, onMounted } from 'vue'
import BarChart from '../components/BarChart.vue'
import axios from 'axios'

onMounted(async () => {
  try {
    const response = await axios.get('/server/users')
    user_items.value = response.data.map(emp => ({
      username: emp.username,
      avatar: emp.avatar,
      email: emp.email,
      role: emp.role,
      roleIcon: roleIcons[emp.role] || 'mdi-account-circle',
      roleColor: roleColors[emp.role] || 'grey',
      status: emp.status,
      statusColor: statusColors[emp.status] || 'grey',
    }))
  } catch (error) {
    console.error('載入員工資料失敗:', error)
  }
})

const bank_headers = [
  { title: '銀行名稱', align: 'start', key: 'name' },
  { title: '當月存入', align: 'end', key: 'in' },    
  { title: '當月領出', align: 'end', key: 'out' },
  { title: '存款餘額', align: 'end', key: 'save' },
]
  
const bank_items = [
  {
    logo:'../../public/tsmc.png',
    name: '台新銀行',
    in: '35萬',
    out: '22萬',
    save: '300萬',
  },
  {
    name: '中國信託',
    in: '85萬',
    out: '12萬',
    save: '100萬',
  },
  {
    name: '國泰世華',
    in: '85萬',
    out: '12萬',
    save: '500萬',
  },
  {
    name: '中華郵局',
    in: '33萬',
    out: '12萬',
    save: '30萬',
  },
]

const rate_items = [
  {
    title: '美國(USD)',
    subtitle: '美國匯率',
    buy: '30.725',
    sell: '30.875',
    img: '../../public/USD.png',
    color: 'white',
    link: 'https://example.com'
  },
  {
    title: '歐洲(EUR)',
    subtitle: '歐洲匯率',
    buy: '34.505',
    sell: '35.125',
    img: '../../public/EUR.png',
    color: 'green',
    link: 'https://example.com'
  },
  {
    title: '日本(JPY)',
    subtitle: '日本匯率',
    buy: '0.225',
    sell: '0.235',
    img: '../../public/JPY.png',
    color: 'red',
    link: 'https://example.com'
  },
  {
    title: '英國(GBP)',
    subtitle: '英鎊匯率',
    buy: '39.850',
    sell: '40.200',
    img: '../../public/GBP.png',
    color: 'red',
    link: 'https://example.com'
  },
  {
    title: '中國(CNY)',
    subtitle: '人民幣匯率',
    buy: '4.320',
    sell: '4.380',
    img: '../../public/CNY.png',
    color: 'green',
    link: 'https://example.com'
  },
  {
    title: '韓國(KRW)',
    subtitle: '韓元匯率',
    buy: '0.0225',
    sell: '0.0231',
    img: '../../public/KRW.png',
    color: 'red',
    link: 'https://example.com'
  },
  {
    title: '瑞士(CHF)',
    subtitle: '瑞士法郎',
    buy: '34.800',
    sell: '35.100',
    img: '../../public/CHF.png',
    color: 'white',
    link: 'https://example.com'
  },
]

const messages = reactive([
  {
    commpany: 'Google',
    message: `貴公司的產品很棒，我們也很喜歡，請問有什麼建議嗎？`,
    time: '10:42am',
    color: 'black',
  },
  {
    commpany: 'XXX公司',
    message: '您好，我們有一些建議，請參考以下內容。',
    time: '10:37am',
    color: '',
  },
  {
    commpany: 'YYY公司',
    message: '我們的產品很好，您有什麼建議嗎？',
    time: '9:47am',
    color: 'black',
  },
])

const user_headers = [
  {title: '頭像', align: 'start', key: 'name'},
  {title: '使用者名稱', align: 'start', key: 'username'},
  {title: '信箱', align: 'center', key: 'email'},
  {title: '職業', align: 'center', key: 'role'},
  {title: '狀態', align: 'center', key:'status'},
]

// 後台執行人員列表 
const user_items = ref([])

const roleIcons = {
  作者: 'mdi-monitor',
  維護者: 'mdi-alert-octagon-outline',
  編輯: 'mdi-pencil-box-outline',
  員工: 'mdi-clock-time-four-outline',
}

const roleColors = {
  作者: 'red',
  維護者: 'green',
  編輯: 'orange',
  員工: 'blue',
}

const statusColors = {
  連線中: 'green',
  閒置中: 'amber',
  離線中: 'grey',
}

</script>

<style scoped>

.card{
  transition: 0.1s;
  cursor: pointer;
}

.card:hover{
  box-shadow: 0 0px 10px 0 rgba(112, 112, 112, 0.2);
}

.progress-text {
  font-size: 2em;
}

/* ::-webkit-scrollbar{
  display: none;
} */



</style>