// ===================================
// 共通JavaScript機能
// ===================================

// モバイルメニュートグル
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const isActive = navMenu.classList.contains('active');
      menuToggle.textContent = isActive ? '✕' : '☰';
    });
    
    // メニューリンククリック時にメニューを閉じる
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.textContent = '☰';
      });
    });
  }
  
  // 現在のページのナビゲーションリンクをアクティブに
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
});

// ===================================
// カルーセル機能
// ===================================
class Carousel {
  constructor(element) {
    this.carousel = element;
    this.container = element.querySelector('.carousel-container');
    this.items = element.querySelectorAll('.carousel-item');
    this.prevBtn = element.querySelector('.carousel-nav.prev');
    this.nextBtn = element.querySelector('.carousel-nav.next');
    this.dotsContainer = element.querySelector('.carousel-dots');
    
    this.currentIndex = 0;
    this.autoPlayInterval = null;
    
    this.init();
  }
  
  init() {
    if (this.items.length === 0) return;
    
    // ドット作成
    this.createDots();
    
    // イベントリスナー
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prev());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.next());
    }
    
    // タッチ/スワイプ対応
    this.addTouchSupport();
    
    // 自動再生（オプション）
    // this.startAutoPlay();
    
    // 初期表示
    this.updateCarousel();
  }
  
  createDots() {
    if (!this.dotsContainer) return;
    
    this.items.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.classList.add('carousel-dot');
      if (index === 0) dot.classList.add('active');
      dot.addEventListener('click', () => this.goTo(index));
      this.dotsContainer.appendChild(dot);
    });
    
    this.dots = this.dotsContainer.querySelectorAll('.carousel-dot');
  }
  
  updateCarousel() {
    const offset = -this.currentIndex * 100;
    this.container.style.transform = `translateX(${offset}%)`;
    
    // ドット更新
    if (this.dots) {
      this.dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === this.currentIndex);
      });
    }
  }
  
  next() {
    this.currentIndex = (this.currentIndex + 1) % this.items.length;
    this.updateCarousel();
  }
  
  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
    this.updateCarousel();
  }
  
  goTo(index) {
    this.currentIndex = index;
    this.updateCarousel();
  }
  
  addTouchSupport() {
    let startX = 0;
    let endX = 0;
    
    this.carousel.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    });
    
    this.carousel.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          this.next();
        } else {
          this.prev();
        }
      }
    });
  }
  
  startAutoPlay(interval = 5000) {
    this.autoPlayInterval = setInterval(() => {
      this.next();
    }, interval);
    
    // ホバー時に一時停止
    this.carousel.addEventListener('mouseenter', () => {
      clearInterval(this.autoPlayInterval);
    });
    
    this.carousel.addEventListener('mouseleave', () => {
      this.startAutoPlay(interval);
    });
  }
}

// カルーセル初期化
document.addEventListener('DOMContentLoaded', () => {
  const carousels = document.querySelectorAll('.carousel');
  carousels.forEach(carousel => new Carousel(carousel));
});

// ===================================
// スムーススクロール
// ===================================
document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});

// ===================================
// フェードインアニメーション
// ===================================
const observeElements = () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });
  
  const elements = document.querySelectorAll('.card, .step, .cta-section');
  elements.forEach(el => observer.observe(el));
};

document.addEventListener('DOMContentLoaded', observeElements);
