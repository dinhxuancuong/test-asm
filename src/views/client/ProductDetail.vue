<template>
  <div class="container py-5">

    <!-- ===== Breadcrumb ===== -->
    <nav aria-label="breadcrumb" class="mb-4">
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><a href="/" class="text-decoration-none">Trang chủ</a></li>
        <li class="breadcrumb-item"><a href="/product" class="text-decoration-none">Sản phẩm</a></li>
        <li class="breadcrumb-item active" aria-current="page">{{ product.name }}</li>
      </ol>
    </nav>

    <div class="row">

      <!-- ===== Product Image ===== -->
      <div class="col-md-6">
        <div class="card shadow-sm">
          <img :src="product.image" class="card-img-top" alt="product" />
        </div>
      </div>

      <!-- ===== Product Info ===== -->
      <div class="col-md-6">
        <h2 class="fw-bold">{{ product.name }}</h2>
        <p class="text-muted">{{ product.category }}</p>

        <h3 class="text-danger fw-bold">{{ product.price }} ₫</h3>

        <p class="mt-4">{{ product.description }}</p>

        <button class="btn btn-primary btn-lg mt-3">
          Thêm vào giỏ hàng
        </button>
      </div>

    </div>

    <!-- ===== Specifications ===== -->
    <div class="mt-5">
      <h4 class="fw-bold mb-3">Thông số kỹ thuật</h4>
      <table class="table table-bordered">
        <tbody>
          <tr v-for="(value, key) in product.specs" :key="key">
            <th class="w-25">{{ key }}</th>
            <td>{{ value }}</td>
          </tr>
        </tbody>
      </table>
    </div>

   
   

  </div>
</template>

<script>
export default {
  name: "ProductDetail",
  props: ["id"],

  data() {
    return {
      product: null
    };
  },

  created() {
    const products = [
      { 
        id: 1, 
        name: "iPhone 15 Pro Max", 
        price: "32.000.000", 
        category: "Điện thoại",
        image: "https://via.placeholder.com/500x350",
        specs: {
          "Màn hình": "6.7 inch OLED",
          "Chip xử lý": "Apple A17 Pro",
          "RAM": "8GB",
          "Bộ nhớ": "256GB",
          "Camera": "48MP + 12MP",
          "Pin": "4500mAh"
        }
      },

      { 
        id: 2, 
        name: "MacBook Pro M3", 
        price: "45.000.000", 
        category: "Laptop",
        image: "https://via.placeholder.com/500x350",
        specs: {
          "CPU": "Apple M3 8-core",
          "GPU": "10-core GPU",
          "RAM": "16GB",
          "Ổ cứng": "512GB SSD",
          "Màn hình": "14 inch Liquid Retina",
          "Pin": "18 giờ"
        }
      },

      { 
        id: 3, 
        name: "Sony XM5", 
        price: "9.000.000", 
        category: "Âm thanh",
        image: "https://via.placeholder.com/500x350",
        specs: {
          "Công nghệ": "Bluetooth 5.2",
          "Khử ồn": "ANC",
          "Pin": "30 giờ",
          "Sạc": "USB-C",
          "Trọng lượng": "249g"
        }
      }
    ];

    this.product = products.find(p => String(p.id) === String(this.id));
  }
};

</script>


<style scoped>
.product-card {
  transition: 0.3s;
}
.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 15px rgba(0,0,0,0.16);
}
</style>
