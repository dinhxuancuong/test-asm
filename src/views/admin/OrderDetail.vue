<template>
  <div class="card shadow-sm p-4">

    <h3 class="fw-bold mb-4">Chi Tiết Đơn Hàng #{{ order.id }}</h3>

    <!-- THÔNG TIN KHÁCH -->
    <div class="mb-4">
      <h5 class="fw-bold">Thông tin khách hàng</h5>
      <p>Họ tên: {{ order.customer }}</p>
      <p>Số điện thoại: {{ order.phone }}</p>
      <p>Địa chỉ: {{ order.address }}</p>
    </div>

    <!-- SẢN PHẨM -->
    <h5 class="fw-bold mb-3">Sản phẩm trong đơn</h5>

    <table class="table align-middle">
      <thead class="table-light">
        <tr>
          <th>Hình</th>
          <th>Sản phẩm</th>
          <th>Giá</th>
          <th>SL</th>
          <th>Thành tiền</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="item in order.items" :key="item.id">
          <td><img :src="item.image" width="70" class="rounded border"></td>
          <td>{{ item.name }}</td>
          <td>{{ formatPrice(item.price) }}đ</td>
          <td>{{ item.quantity }}</td>
          <td class="fw-bold">{{ formatPrice(item.price * item.quantity) }}đ</td>
        </tr>
      </tbody>
    </table>

    <!-- TỔNG TIỀN -->
    <div class="text-end mt-4">
      <h4 class="fw-bold">Tổng: {{ formatPrice(total) }}đ</h4>
    </div>

    <!-- CẬP NHẬT TRẠNG THÁI -->
    <div class="mt-4">
      <label class="form-label fw-bold">Trạng thái đơn hàng</label>
      <select v-model="order.status" class="form-select w-25">
        <option>Chờ xác nhận</option>
        <option>Đang giao</option>
        <option>Hoàn thành</option>
        <option>Đã hủy</option>
      </select>

      <button class="btn btn-primary mt-3" @click="saveStatus">
        Cập nhật
      </button>
    </div>

  </div>
</template>

<script setup>
import { reactive, computed } from "vue"

const order = reactive({
  id: 1001,
  customer: "Nguyễn Văn A",
  phone: "0901234567",
  address: "123 Nguyễn Trãi, Hà Nội",
  status: "Chờ xác nhận",
  items: [
    { id: 1, name: "iPhone 15", image: "https://picsum.photos/90", price: 25000000, quantity: 1 },
    { id: 2, name: "AirPods Pro", image: "https://picsum.photos/91", price: 5500000, quantity: 1 }
  ]
})

const total = computed(() =>
  order.items.reduce((s, i) => s + i.price * i.quantity, 0)
)

const formatPrice = n => n.toLocaleString("vi-VN")

const saveStatus = () => {
  alert("Đã cập nhật trạng thái đơn hàng!")
}
</script>
