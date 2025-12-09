<template>
  <div class="container mt-4">

    <!-- Title -->
    <div class="text-center mb-5">
      <h2 class="fw-bold">Sản phẩm</h2>
      <p class="text-muted">Danh mục sản phẩm nổi bật của chúng tôi</p>
    </div>

    <div class="row">

      <!-- ===== LEFT SIDEBAR - LOẠI SẢN PHẨM ===== -->
      <div class="col-md-3">
        <div class="card shadow-sm mb-4">
          <div class="card-header bg-primary text-white fw-bold">
            Loại sản phẩm
          </div>
          <ul class="list-group list-group-flush">
            <li v-for="cat in categories" :key="cat" class="list-group-item list-group-item-action">
              {{ cat }}
            </li>
          </ul>
        </div>
      </div>

      <!-- ===== PRODUCT LIST ===== -->
      <div class="col-md-9">
        <div class="row g-4">

          <div
            class="col-md-4"
            v-for="product in products"
            :key="product.id"
          >
            <div class="card h-100 shadow-sm product-card">
              <img :src="product.image" class="card-img-top" alt="product" />

              <div class="card-body d-flex flex-column">
                <h5 class="card-title fw-bold">{{ product.name }}</h5>
                <p class="card-text text-muted">{{ product.category }}</p>

                <div class="mt-auto">
                  <p class="fw-bold text-danger">{{ product.price }} ₫</p>
                  <router-link :to="{ name: 'product-detail', params: { id: product.id } }" class="btn btn-primary w-100">Xem chi tiết</router-link>

                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: "Product",

  data() {
    return {
      categories: [
        "Điện thoại",
        "Laptop",
        "Phụ kiện",
        "Âm thanh",
        "Smart Home"
      ],

      products: [
        {
          id: 1,
          name: "iPhone 15 Pro Max",
          category: "Điện thoại",
          price: "32.000.000",
          image: "/src/assets/image/anh1.jpg"
        },
        {
          id: 2,
          name: "MacBook Pro M3",
          category: "Laptop",
          price: "45.000.000",
           image: "/src/assets/image/anh1.jpg"
        },
        {
          id: 3,
          name: "Tai nghe Sony XM5",
          category: "Âm thanh",
          price: "9.000.000",
          image: "/src/assets/image/anh1.jpg"
        }
      ]
    };
  }
};
</script>

<style scoped>
.product-card {
  transition: 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 15px rgba(0,0,0,0.15);
}
</style>
