<template>
  <div class="card shadow-sm p-4">

    <div class="d-flex justify-content-between align-items-center mb-3">
      <h3 class="fw-bold">Quản Lý Đơn Hàng</h3>
    </div>

    <table class="table table-hover align-middle">
      <thead class="table-light">
        <tr>
          <th>Mã đơn</th>
          <th>Khách hàng</th>
          <th>SĐT</th>
          <th>Tổng tiền</th>
          <th>Thanh toán</th>
          <th>Trạng thái</th>
          <th>Ngày tạo</th>
          <th class="text-end">Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="o in orders" :key="o.id">

          <td class="fw-bold">#{{ o.id }}</td>

          <td>{{ o.customer }}</td>

          <td>{{ o.phone }}</td>

          <td class="fw-semibold text-primary">
            {{ formatPrice(o.total) }}đ
          </td>

          <td>
            <span class="badge bg-info text-dark">{{ o.payment }}</span>
          </td>

          <td>
            <span :class="statusClass(o.status)">
              {{ o.status }}
            </span>
          </td>

          <td>{{ o.date }}</td>

          <td class="text-end">
            <RouterLink
              :to="`/admin/orders/${o.id}`"
              class="btn btn-sm btn-secondary me-2"
            >
              Chi tiết
            </RouterLink>

            <button class="btn btn-sm btn-warning" @click="updateStatus(o.id)">
              Cập nhật
            </button>
          </td>

        </tr>
      </tbody>

    </table>

  </div>
</template>

<script setup>
import { ref } from "vue"

const orders = ref([
  {
    id: 1001,
    customer: "Nguyễn Văn A",
    phone: "0901234567",
    total: 30500000,
    payment: "COD",
    status: "Chờ xác nhận",
    date: "12/11/2025"
  },
  {
    id: 1002,
    customer: "Trần Thị B",
    phone: "0912345678",
    total: 5500000,
    payment: "Momo",
    status: "Đang giao",
    date: "12/11/2025"
  },
  {
    id: 1003,
    customer: "Lê Minh C",
    phone: "0987654321",
    total: 12000000,
    payment: "Banking",
    status: "Hoàn thành",
    date: "11/11/2025"
  }
])

// Format tiền
const formatPrice = n => n.toLocaleString("vi-VN")

// CSS trạng thái
const statusClass = (status) => {
  switch (status) {
    case "Chờ xác nhận": return "badge bg-warning"
    case "Đang giao": return "badge bg-primary"
    case "Hoàn thành": return "badge bg-success"
    case "Đã hủy": return "badge bg-danger"
  }
}

const updateStatus = (id) => {
  alert("Cập nhật trạng thái đơn hàng #" + id)
}
</script>
