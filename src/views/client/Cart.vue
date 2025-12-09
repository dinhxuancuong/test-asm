<template>
  <section class="container py-5">
    <h2 class="fw-bold mb-4">Giỏ hàng</h2>

    <div class="row g-4">

      <!-- DANH SÁCH SP -->
      <div class="col-lg-8">
        <div class="card shadow-sm mb-4">
          <div class="card-body">

            <div v-for="item in cart" :key="item.id" class="d-flex align-items-center border-bottom pb-3 mb-3">

              <img :src="item.image" class="rounded" width="90" height="90" :alt="item.name">

              <div class="ms-3 flex-grow-1">
                <h5 class="fw-semibold mb-1">{{ item.name }}</h5>
                <p class="text-muted small mb-2">Mã SP: {{ item.id }}</p>

                <div class="d-flex align-items-center gap-2">
                  <button class="btn btn-outline-secondary btn-sm" @click="updateQty(item, -1)">-</button>
                  <input type="text" v-model="item.qty" class="form-control form-control-sm w-25 text-center">
                  <button class="btn btn-outline-secondary btn-sm" @click="updateQty(item, 1)">+</button>
                </div>
              </div>

              <div class="text-end">
                <p class="fw-bold mb-1">{{ formatPrice(item.price * item.qty) }}</p>
                <button class="btn btn-outline-danger btn-sm" @click="removeItem(item.id)">
                  <i class="fa-solid fa-trash"></i>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      <!-- TÍNH TIỀN -->
      <div class="col-lg-4">
        <div class="card shadow-sm p-3">
          <h5 class="fw-bold mb-3">Tổng kết đơn hàng</h5>

          <div class="d-flex justify-content-between mb-2">
            <span>Tạm tính</span>
            <span class="fw-semibold">{{ formatPrice(subTotal) }}</span>
          </div>

          <div class="d-flex justify-content-between mb-3">
            <span>Phí vận chuyển</span>
            <span class="fw-semibold">{{ formatPrice(shipping) }}</span>
          </div>

          <hr>

          <div class="d-flex justify-content-between mb-4">
            <h5 class="fw-bold">Tổng cộng</h5>
            <h5 class="fw-bold text-danger">{{ formatPrice(total) }}</h5>
          </div>

          <RouterLink to="/checkout" class="btn btn-primary w-100 py-2 fw-semibold">
  Tiến hành thanh toán
</RouterLink>

        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, computed } from "vue";

const cart = ref([
  { id: 1, name: "Sản phẩm A", price: 350000, qty: 1, image: "https://via.placeholder.com/90" }
]);

const updateQty = (item, change) => {
  item.qty = Math.max(1, item.qty + change);
};

const removeItem = (id) => {
  cart.value = cart.value.filter(i => i.id !== id);
};

const subTotal = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.price * item.qty, 0);
});

const shipping = 30000;

const total = computed(() => subTotal.value + shipping);

const formatPrice = (num) => num.toLocaleString("vi-VN") + "đ";
</script>
