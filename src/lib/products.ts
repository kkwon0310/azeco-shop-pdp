/**
 * 상품 데이터 타입 및 목업 데이터
 */

export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductOption {
  name: string;
  values: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  content: string;
  helpful: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  description: string;
  details: string[];
  images: ProductImage[];
  options: ProductOption[];
  reviews: Review[];
  rating: number;
  reviewCount: number;
  stock: number;
  tags: string[];
  category: string;
}

// ── 목업 상품 데이터 ──────────────────────────────────
export const MOCK_PRODUCT: Product = {
  id: "azeco-premium-001",
  name: "프리미엄 오버사이즈 코튼 후디",
  brand: "AZECO",
  price: 89000,
  originalPrice: 129000,
  discount: 31,
  description:
    "최상급 헤비웨이트 코튼으로 제작된 오버사이즈 후디. 500g/m² 고밀도 원단으로 계절 전환기에도 따뜻하게 착용 가능합니다. 미니멀한 디자인으로 다양한 스타일링이 가능합니다.",
  details: [
    "소재: 100% Premium Cotton (500g/m²)",
    "핏: Oversized Fit",
    "세탁: 찬물 단독 세탁 권장",
    "제조국: 대한민국",
    "시즌: 4계절",
  ],
  images: [
    { src: "/images/product-1.jpg", alt: "프리미엄 후디 - 정면" },
    { src: "/images/product-2.jpg", alt: "프리미엄 후디 - 측면" },
    { src: "/images/product-3.jpg", alt: "프리미엄 후디 - 후면" },
    { src: "/images/product-4.jpg", alt: "프리미엄 후디 - 디테일" },
  ],
  options: [
    { name: "컬러", values: ["블랙", "차콜", "크림", "네이비"] },
    { name: "사이즈", values: ["S", "M", "L", "XL", "XXL"] },
  ],
  reviews: [
    {
      id: "r1",
      author: "김민수",
      rating: 5,
      date: "2026-04-28",
      content: "원단 퀄리티가 정말 좋습니다. 오버사이즈핏이라 편하게 입기 좋아요. 재구매 의사 있습니다!",
      helpful: 24,
    },
    {
      id: "r2",
      author: "이서연",
      rating: 4,
      date: "2026-04-25",
      content: "색상이 사진이랑 거의 동일해요. 다만 첫 세탁 시 약간의 수축이 있었습니다. 한 사이즈 업 추천드려요.",
      helpful: 18,
    },
    {
      id: "r3",
      author: "박지훈",
      rating: 5,
      date: "2026-04-20",
      content: "이 가격에 이 퀄리티 대박입니다. 헤비웨이트 원단이라 봄가을에 아우터로도 충분합니다.",
      helpful: 31,
    },
    {
      id: "r4",
      author: "최유진",
      rating: 4,
      date: "2026-04-15",
      content: "남자친구 선물로 샀는데 너무 좋아하네요. 포장도 깔끔하고 배송도 빨랐습니다.",
      helpful: 12,
    },
  ],
  rating: 4.5,
  reviewCount: 328,
  stock: 12,
  tags: ["BEST", "한정수량"],
  category: "상의 > 후디/맨투맨",
};

export const RECOMMENDED_PRODUCTS = [
  {
    id: "azeco-002",
    name: "릴렉스핏 와이드 카고팬츠",
    price: 69000,
    originalPrice: 89000,
    image: "/images/rec-1.jpg",
    rating: 4.3,
  },
  {
    id: "azeco-003",
    name: "헤비 코튼 크루넥 티셔츠",
    price: 39000,
    image: "/images/rec-2.jpg",
    rating: 4.7,
  },
  {
    id: "azeco-004",
    name: "오버핏 데님 자켓",
    price: 119000,
    originalPrice: 159000,
    image: "/images/rec-3.jpg",
    rating: 4.6,
  },
  {
    id: "azeco-005",
    name: "에센셜 볼캡",
    price: 29000,
    image: "/images/rec-4.jpg",
    rating: 4.8,
  },
];

export function formatPrice(price: number): string {
  return price.toLocaleString("ko-KR") + "원";
}
