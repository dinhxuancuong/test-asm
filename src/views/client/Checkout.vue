<template>
  <section class="container py-5">
    <h2 class="fw-bold mb-4">Thanh toán</h2>

    <div class="row g-4">

      <!-- LEFT: Thông tin khách hàng -->
      <div class="col-lg-7">
        <div class="card shadow-sm p-4">

          <h5 class="fw-bold mb-3">Thông tin giao hàng</h5>

          <form @submit.prevent="handleCheckout">
            
            <div class="row mb-3">
              <div class="col-md-6">
                <label class="form-label">Họ tên</label>
                <input v-model="name" type="text" class="form-control" required>
              </div>

              <div class="col-md-6">
                <label class="form-label">Số điện thoại</label>
                <input v-model="phone" type="text" class="form-control" required>
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label">Email</label>
              <input v-model="email" type="email" class="form-control" required>
            </div>

            <div class="mb-3">
              <label class="form-label">Địa chỉ giao hàng</label>
              <input v-model="address" type="text" class="form-control" required>
            </div>

            <h5 class="fw-bold mt-4">Phương thức thanh toán</h5>

            <div class="form-check mt-2">
              <input v-model="payment" value="cod" class="form-check-input" type="radio" name="pay" checked>
              <label class="form-check-label">Thanh toán khi nhận hàng (COD)</label>
            </div>

            <div class="form-check">
              <input v-model="payment" value="bank" class="form-check-input" type="radio" name="pay">
              <label class="form-check-label">Chuyển khoản ngân hàng</label>
            </div>

            <button class="btn btn-primary w-100 py-2 mt-4 fw-semibold">Xác nhận đặt hàng</button>

          </form>
        </div>
      </div>

      <!-- RIGHT: Tóm tắt đơn hàng -->
      <div class="col-lg-5">
        <div class="card shadow-sm p-4">

          <h5 class="fw-bold mb-3">Đơn hàng của bạn</h5>

          <div v-for="item in cart" :key="item.id" class="d-flex justify-content-between mb-2">
            <div>{{ item.name }} (x{{ item.qty }})</div>
            <div class="fw-semibold">{{ formatPrice(item.price * item.qty) }}</div>
          </div>

          <hr>

          <div class="d-flex justify-content-between">
            <span>Tạm tính</span>
            <span class="fw-semibold">{{ formatPrice(subTotal) }}</span>
          </div>

          <div class="d-flex justify-content-between">
            <span>Phí ship</span>
            <span class="fw-semibold">{{ formatPrice(shipping) }}</span>
          </div>

          <hr>

          <div class="d-flex justify-content-between">
            <h5 class="fw-bold">Tổng cộng</h5>
            <h5 class="fw-bold text-danger">{{ formatPrice(total) }}</h5>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, computed } from "vue";

const name = ref("");
const phone = ref("");
const email = ref("");
const address = ref("");
const payment = ref("cod");

// Giả lập giỏ hàng
const cart = ref([
  { id: 1, name: "Sản phẩm A", price: 350000, qty: 1 }
]);

const subTotal = computed(() => cart.value.reduce((s, i) => s + i.price * i.qty, 0));
const shipping = 30000;
const total = computed(() => subTotal.value + shipping);

const formatPrice = (num) => num.toLocaleString("vi-VN") + "đ";

const handleCheckout = () => {
  alert("Đặt hàng thành công!");
};
</script>
