<template>
  <div>

    <!-- PAGE TITLE -->
    <h2 class="fw-bold mb-4">Dashboard</h2>

    <!-- STAT CARDS -->
    <div class="row g-4 mb-4">
      <div class="col-md-3" v-for="item in stats" :key="item.title">
        <div class="card shadow-sm border-0 p-3">
          <h6 class="text-secondary">{{ item.title }}</h6>
          <h3 class="fw-bold">{{ item.value }}</h3>
        </div>
      </div>
    </div>

    <!-- CHARTS -->
    <div class="row g-4 mb-4">
      <div class="col-md-8">
        <div class="card shadow-sm p-3">
          <h5 class="fw-bold">Revenue Chart</h5>
          <canvas id="revenueChart"></canvas>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card shadow-sm p-3">
          <h5 class="fw-bold">User Growth</h5>
          <canvas id="userChart"></canvas>
        </div>
      </div>
    </div>

    <!-- RECENT ORDERS TABLE -->
    <div class="card shadow-sm p-3">
      <h5 class="fw-bold mb-3">Recent Orders</h5>

      <table class="table table-hover">
        <thead class="table-light">
          <tr>
            <th>#</th>
            <th>Customer</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        
        <tbody>
          <tr v-for="i in 5" :key="i">
            <td>{{ i }}</td>
            <td>Customer {{ i }}</td>
            <td>${{ 100 * i }}</td>
            <td>
              <span class="badge bg-success">Completed</span>
            </td>
          </tr>
        </tbody>

      </table>
    </div>

  </div>
</template>

<script setup>
import { onMounted, ref } from "vue"
import Chart from "chart.js/auto"

const stats = ref([
  { title: "Total Users", value: 1340 },
  { title: "Orders Today", value: 67 },
  { title: "Revenue", value: "$12.4k" },
  { title: "Pending Orders", value: 14 }
])

onMounted(() => {
  // Revenue chart
  new Chart(document.getElementById("revenueChart"), {
    type: "line",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      datasets: [
        {
          label: "Revenue",
          data: [100, 300, 500, 400, 600],
          tension: 0.4
        }
      ]
    }
  })

  // User chart
  new Chart(document.getElementById("userChart"), {
    type: "doughnut",
    data: {
      labels: ["New", "Returning"],
      datasets: [
        {
          data: [60, 40]
        }
      ]
    }
  })
})
</script>
