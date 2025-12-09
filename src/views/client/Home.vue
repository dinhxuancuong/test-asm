<template>
  <!-- Hero Banner -->
  <div class="hero-banner mb-5">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-6">
          <h1 class="display-4 fw-bold mb-3">Chào mừng đến với Store</h1>
          <p class="lead mb-4">Khám phá hàng ngàn sản phẩm chất lượng cao với giá tốt nhất thị trường</p>
          <button class="btn btn-primary btn-lg me-3">Mua ngay</button>
          <button class="btn btn-outline-primary btn-lg">Tìm hiểu thêm</button>
        </div>
        <div class="col-lg-6">
          <img src="https://picsum.photos/600/400?random=banner" alt="Banner" class="img-fluid rounded-3 shadow">
        </div>
      </div>
    </div>
  </div>

  <!-- Features Section -->
  <div class="features-section mb-5 py-5 bg-light">
    <div class="container">
      <h2 class="text-center fw-bold mb-5">Tại sao chọn chúng tôi?</h2>
      <div class="row g-4">
        <div class="col-md-4">
          <div class="feature-card text-center p-4">
            <div class="icon-box mb-3">
              <i class="bi bi-truck fs-1 text-primary"></i>
            </div>
            <h5 class="fw-bold mb-3">Giao hàng nhanh chóng</h5>
            <p class="text-muted">Miễn phí vận chuyển cho đơn hàng trên 500.000đ</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="feature-card text-center p-4">
            <div class="icon-box mb-3">
              <i class="bi bi-shield-check fs-1 text-success"></i>
            </div>
            <h5 class="fw-bold mb-3">Bảo hành chính hãng</h5>
            <p class="text-muted">100% sản phẩm chính hãng, bảo hành đầy đủ</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="feature-card text-center p-4">
            <div class="icon-box mb-3">
              <i class="bi bi-headset fs-1 text-info"></i>
            </div>
            <h5 class="fw-bold mb-3">Hỗ trợ 24/7</h5>
            <p class="text-muted">Đội ngũ tư vấn nhiệt tình, chuyên nghiệp</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Hot Deals Banner -->
  <div class="hot-deals-banner mb-5">
    <div class="container">
      <div class="deals-box p-5 rounded-3 text-white position-relative overflow-hidden">
        <div class="row align-items-center">
          <div class="col-lg-8">
            <h2 class="display-5 fw-bold mb-3">🔥 Ưu đãi Hot trong tuần!</h2>
            <p class="fs-5 mb-4">Giảm giá lên đến 50% cho các sản phẩm được chọn lọc</p>
            <button class="btn btn-light btn-lg">Xem ngay</button>
          </div>
          <div class="col-lg-4 text-end">
            <div class="countdown">
              <h3 class="fw-bold">Kết thúc sau:</h3>
              <div class="d-flex justify-content-end gap-3 mt-3">
                <div class="time-box">
                  <div class="fs-2 fw-bold">12</div>
                  <small>Giờ</small>
                </div>
                <div class="time-box">
                  <div class="fs-2 fw-bold">35</div>
                  <small>Phút</small>
                </div>
                <div class="time-box">
                  <div class="fs-2 fw-bold">42</div>
                  <small>Giây</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Categories Section -->
  <div class="categories-section mb-5">
    <div class="container">
      <h2 class="text-center fw-bold mb-5">Danh mục sản phẩm</h2>
      <div class="row g-4">
        <div class="col-6 col-md-3" v-for="category in categories" :key="category.id">
          <div class="category-card text-center p-4 rounded-3 h-100">
            <div class="category-icon mb-3">
              {{ category.icon }}
            </div>
            <h6 class="fw-bold mb-2">{{ category.name }}</h6>
            <p class="text-muted small mb-0">{{ category.count }} sản phẩm</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Products List -->
  <div class="container">
    <div class="d-flex justify-content-between align-items-center mb-4 mt-4">
      <h4 class="m-0 fw-bold">SẢN PHẨM NỔI BẬT</h4>
      <button class="btn btn-outline-primary">Xem tất cả</button>
    </div>

    <div class="row g-4 mb-5">
      <div class="col-12 col-sm-6 col-lg-3" v-for="product in products" :key="product.id">
        <div class="card h-100 shadow-sm product-card border-0">
          <div class="position-relative overflow-hidden">
            <img :src="product.image" class="card-img-top" :alt="product.name" />
            <span class="badge bg-danger position-absolute top-0 start-0 m-2">-20%</span>
          </div>
          
          <div class="card-body d-flex flex-column">
            <h5 class="card-title fw-bold mb-2">{{ product.name }}</h5>
            <p class="card-text text-muted small mb-3">{{ product.category }}</p>
            
            <div class="mt-auto">
              <div class="d-flex align-items-center gap-2 mb-3">
                <span class="text-decoration-line-through text-muted">{{ product.oldPrice }} ₫</span>
                <span class="fw-bold text-danger fs-5">{{ product.price }} ₫</span>
              </div>
              <router-link 
                :to="{ name: 'product-detail', params: { id: product.id } }" 
                class="btn btn-primary w-100"
              >
                Xem chi tiết
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Newsletter Section -->
  <div class="newsletter-section py-5 bg-primary text-white">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-6 mb-4 mb-lg-0">
          <h3 class="fw-bold mb-2">📧 Đăng ký nhận tin</h3>
          <p class="mb-0">Nhận thông báo về sản phẩm mới và ưu đãi đặc biệt</p>
        </div>
        <div class="col-lg-6">
          <div class="input-group input-group-lg">
            <input type="email" class="form-control" placeholder="Nhập email của bạn">
            <button class="btn btn-light" type="button">Đăng ký</button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Testimonials -->
  <div class="testimonials-section py-5">
    <div class="container">
      <h2 class="text-center fw-bold mb-5">Khách hàng nói gì về chúng tôi</h2>
      <div class="row g-4">
        <div class="col-md-4" v-for="testimonial in testimonials" :key="testimonial.id">
          <div class="testimonial-card p-4 rounded-3 h-100 bg-light">
            <div class="stars mb-3">
              <i class="bi bi-star-fill text-warning" v-for="n in 5" :key="n"></i>
            </div>
            <p class="mb-3">"{{ testimonial.comment }}"</p>
            <div class="d-flex align-items-center">
              <img :src="testimonial.avatar" alt="Avatar" class="rounded-circle me-3" width="50" height="50">
              <div>
                <h6 class="mb-0 fw-bold">{{ testimonial.name }}</h6>
                <small class="text-muted">{{ testimonial.role }}</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const products = [
  { id: 1, name: "iPhone 15 Pro Max", price: "32.000.000", oldPrice: "40.000.000", category: "Điện thoại", image: "https://picsum.photos/300/200?random=1" },
  { id: 2, name: "MacBook Pro M3", price: "45.000.000", oldPrice: "55.000.000", category: "Laptop", image: "https://picsum.photos/300/200?random=2" },
  { id: 3, name: "Tai nghe Sony XM5", price: "9.000.000", oldPrice: "11.000.000", category: "Âm thanh", image: "https://picsum.photos/300/200?random=3" },
  { id: 4, name: "iPad Pro 2024", price: "28.000.000", oldPrice: "35.000.000", category: "Tablet", image: "https://picsum.photos/300/200?random=4" },
  { id: 5, name: "Samsung Galaxy S24", price: "22.000.000", oldPrice: "27.000.000", category: "Điện thoại", image: "https://picsum.photos/300/200?random=5" },
  { id: 6, name: "Dell XPS 15", price: "35.000.000", oldPrice: "42.000.000", category: "Laptop", image: "https://picsum.photos/300/200?random=6" },
  { id: 7, name: "AirPods Pro", price: "6.500.000", oldPrice: "8.000.000", category: "Âm thanh", image: "https://picsum.photos/300/200?random=7" },
  { id: 8, name: "Apple Watch Ultra", price: "21.000.000", oldPrice: "26.000.000", category: "Đồng hồ", image: "https://picsum.photos/300/200?random=8" },
]

const categories = [
  { id: 1, name: "Điện thoại", icon: "📱", count: 156 },
  { id: 2, name: "Laptop", icon: "💻", count: 89 },
  { id: 3, name: "Âm thanh", icon: "🎧", count: 234 },
  { id: 4, name: "Phụ kiện", icon: "⌚", count: 312 },
]

const testimonials = [
  { id: 1, name: "Nguyễn Văn A", role: "Khách hàng", avatar: "https://i.pravatar.cc/150?img=1", comment: "Sản phẩm chất lượng, giao hàng nhanh. Tôi rất hài lòng với dịch vụ!" },
  { id: 2, name: "Trần Thị B", role: "Khách hàng", avatar: "https://i.pravatar.cc/150?img=5", comment: "Giá cả hợp lý, nhân viên tư vấn nhiệt tình. Sẽ ủng hộ shop lâu dài!" },
  { id: 3, name: "Lê Văn C", role: "Khách hàng", avatar: "https://i.pravatar.cc/150?img=3", comment: "Mua hàng ở đây được bảo hành tốt, yên tâm sử dụng!" },
]
</script>

<style scoped>
.hero-banner {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 60px 0;
  color: white;
}

.features-section {
  margin: 0 -15px;
}

.feature-card {
  background: white;
  border-radius: 12px;
  transition: transform 0.3s;
}

.feature-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.icon-box {
  width: 80px;
  height: 80px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8f9fa;
  border-radius: 50%;
}

.deals-box {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  position: relative;
}

.time-box {
  background: rgba(255,255,255,0.2);
  padding: 15px 20px;
  border-radius: 8px;
  backdrop-filter: blur(10px);
}

.category-card {
  background: white;
  border: 2px solid #f0f0f0;
  transition: all 0.3s;
  cursor: pointer;
}

.category-card:hover {
  border-color: #0d6efd;
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(13,110,253,0.2);
}

.category-icon {
  font-size: 3rem;
}

.product-card {
  border-radius: 12px;
  overflow: hidden;
  transition: 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 15px rgba(0,0,0,0.15);
}

.product-card img {
  height: 200px;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover img {
  transform: scale(1.1);
}

.card-title {
  font-size: 1.1rem;
  color: #212529;
}

.btn-primary {
  border-radius: 8px;
  padding: 10px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(13, 110, 253, 0.3);
}

.btn-outline-primary {
  border-radius: 8px;
  font-weight: 500;
}

.testimonial-card {
  transition: transform 0.3s;
}

.testimonial-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0,0,0,0.1);
}

.newsletter-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
</style>