<template>
    <v-card>
      <v-card-title class="text-h6">月度銷售統計</v-card-title>
      <v-card-text>
        <canvas ref="canvasRef"></canvas>
      </v-card-text>
    </v-card>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue'
  import { Chart } from 'chart.js/auto'
  
  const canvasRef = ref(null)
  
  onMounted(() => {
    new Chart(canvasRef.value, {
      type: 'bar',
      data: {
        labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
        datasets: [
          {
            label: '銷售金額（萬）',
            data: [30, 45, 60, 40, 70, 80, 70, 60, 50, 40, 30, 20],
            backgroundColor: 'white',
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    })
  })
  </script>
  
  <style scoped>
  canvas {
    height: 170px;
    width: 100%;
  }
  </style>
  