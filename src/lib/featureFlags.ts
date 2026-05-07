/**
 * Feature Flag System
 * 기능 플래그를 중앙에서 관리하는 구조
 * 환경변수 또는 원격 설정으로 확장 가능
 */

export interface FeatureFlag {
  key: string;
  enabled: boolean;
  description: string;
}

// ── Feature Flag 정의 ──────────────────────────────────
const FLAGS: Record<string, FeatureFlag> = {
  SHOW_REVIEWS: {
    key: "SHOW_REVIEWS",
    enabled: true,
    description: "상품 리뷰 섹션 표시",
  },
  SHOW_RECOMMENDED: {
    key: "SHOW_RECOMMENDED",
    enabled: true,
    description: "추천 상품 섹션 표시",
  },
  ENABLE_WISHLIST: {
    key: "ENABLE_WISHLIST",
    enabled: true,
    description: "위시리스트 기능 활성화",
  },
  ENABLE_QUICK_BUY: {
    key: "ENABLE_QUICK_BUY",
    enabled: false,
    description: "바로 구매 버튼 활성화 (A/B 테스트 중)",
  },
  SHOW_STOCK_COUNT: {
    key: "SHOW_STOCK_COUNT",
    enabled: false,
    description: "재고 수량 표시 (긴급성 유도)",
  },
  ENABLE_SIZE_GUIDE: {
    key: "ENABLE_SIZE_GUIDE",
    enabled: true,
    description: "사이즈 가이드 모달 활성화",
  },
};

// ── Public API ─────────────────────────────────────────

/** 특정 플래그가 활성화되어 있는지 확인 */
export function isFeatureEnabled(key: string): boolean {
  const envKey = `NEXT_PUBLIC_FF_${key}`;
  const envValue = typeof window !== "undefined"
    ? undefined
    : process.env[envKey];

  if (envValue !== undefined) {
    return envValue === "true" || envValue === "1";
  }

  return FLAGS[key]?.enabled ?? false;
}

/** 모든 플래그 목록 반환 */
export function getAllFlags(): FeatureFlag[] {
  return Object.values(FLAGS);
}

/** 특정 플래그 정보 반환 */
export function getFlag(key: string): FeatureFlag | undefined {
  return FLAGS[key];
}
