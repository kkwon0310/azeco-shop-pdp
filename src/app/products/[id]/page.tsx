"use client";

import { useState } from "react";
import {
  MOCK_PRODUCT,
  RECOMMENDED_PRODUCTS,
  formatPrice,
} from "@/lib/products";
import { isFeatureEnabled } from "@/lib/featureFlags";

export default function ProductDetailPage() {
  const product = MOCK_PRODUCT;

  const [selectedColor, setSelectedColor] = useState(
    product.options[0]?.values[0] ?? ""
  );
  const [selectedSize, setSelectedSize] = useState("");
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<"detail" | "review" | "inquiry">(
    "detail"
  );
  const [isWished, setIsWished] = useState(false);

  const showReviews = isFeatureEnabled("SHOW_REVIEWS");
  const showRecommended = isFeatureEnabled("SHOW_RECOMMENDED");
  const enableWishlist = isFeatureEnabled("ENABLE_WISHLIST");
  const enableQuickBuy = isFeatureEnabled("ENABLE_QUICK_BUY");
  const showStock = isFeatureEnabled("SHOW_STOCK_COUNT");
  const enableSizeGuide = isFeatureEnabled("ENABLE_SIZE_GUIDE");

  // ── 별점 렌더링 ─────────────────────────────────────
  const renderStars = (rating: number) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    return (
      <span className="stars">
        {"★".repeat(full)}
        {half && "☆"}
        {"☆".repeat(5 - full - (half ? 1 : 0))}
      </span>
    );
  };

  return (
    <div className="pdp">
      {/* 브레드크럼 */}
      <nav className="breadcrumb">
        <a href="/">홈</a>
        <span>/</span>
        <a href="#">상의</a>
        <span>/</span>
        <a href="#">후디/맨투맨</a>
        <span>/</span>
        <span className="current">{product.name}</span>
      </nav>

      {/* ── 상단: 이미지 + 구매 정보 ───────────────────── */}
      <section className="pdp-top">
        {/* 이미지 갤러리 */}
        <div className="pdp-gallery">
          <div className="pdp-main-image">
            <div
              className="image-placeholder"
              style={{
                background: `linear-gradient(135deg, hsl(${activeImage * 40 + 220}, 30%, 25%), hsl(${activeImage * 40 + 250}, 40%, 35%))`,
              }}
            >
              <span className="image-label">{product.images[activeImage]?.alt}</span>
              {product.tags.map((tag) => (
                <span key={tag} className="product-badge">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="pdp-thumbs">
            {product.images.map((img, i) => (
              <button
                key={i}
                className={`thumb ${i === activeImage ? "active" : ""}`}
                onClick={() => setActiveImage(i)}
                style={{
                  background: `linear-gradient(135deg, hsl(${i * 40 + 220}, 30%, 25%), hsl(${i * 40 + 250}, 40%, 35%))`,
                }}
              >
                <span className="thumb-label">{i + 1}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 구매 정보 */}
        <div className="pdp-info">
          <span className="pdp-brand">{product.brand}</span>
          <h1 className="pdp-name">{product.name}</h1>

          {/* 평점 */}
          <div className="pdp-rating">
            {renderStars(product.rating)}
            <span className="rating-value">{product.rating}</span>
            <span className="rating-count">({product.reviewCount}개 리뷰)</span>
          </div>

          {/* 가격 */}
          <div className="pdp-price">
            {product.discount && (
              <span className="discount-badge">{product.discount}%</span>
            )}
            <span className="price-current">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="price-original">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <p className="pdp-desc">{product.description}</p>

          {/* 재고 (Feature Flag) */}
          {showStock && product.stock <= 20 && (
            <div className="stock-alert">
              🔥 남은 수량: <strong>{product.stock}개</strong>
            </div>
          )}

          <hr className="divider" />

          {/* 옵션: 컬러 */}
          <div className="option-group">
            <label>
              컬러: <strong>{selectedColor}</strong>
            </label>
            <div className="color-options">
              {product.options[0]?.values.map((color) => (
                <button
                  key={color}
                  className={`color-chip ${selectedColor === color ? "active" : ""}`}
                  onClick={() => setSelectedColor(color)}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* 옵션: 사이즈 */}
          <div className="option-group">
            <label>
              사이즈: <strong>{selectedSize || "선택해주세요"}</strong>
              {enableSizeGuide && (
                <button className="size-guide-link">사이즈 가이드</button>
              )}
            </label>
            <div className="size-options">
              {product.options[1]?.values.map((size) => (
                <button
                  key={size}
                  className={`size-chip ${selectedSize === size ? "active" : ""}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* 수량 */}
          <div className="option-group">
            <label>수량</label>
            <div className="qty-control">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>
          </div>

          {/* 총 금액 */}
          <div className="pdp-total">
            <span>총 상품 금액</span>
            <span className="total-price">
              {formatPrice(product.price * qty)}
            </span>
          </div>

          {/* CTA 버튼 */}
          <div className="pdp-actions">
            <button
              className="btn btn-primary btn-lg btn-full"
              disabled={!selectedSize}
            >
              장바구니 담기
            </button>
            {enableQuickBuy && (
              <button
                className="btn btn-accent btn-lg btn-full"
                disabled={!selectedSize}
              >
                바로 구매
              </button>
            )}
            {enableWishlist && (
              <button
                className={`btn btn-outline btn-wish ${isWished ? "wished" : ""}`}
                onClick={() => setIsWished(!isWished)}
              >
                {isWished ? "♥" : "♡"}
              </button>
            )}
          </div>

          {/* 배송 정보 */}
          <div className="shipping-info">
            <div className="shipping-item">
              <span className="shipping-icon">🚚</span>
              <div>
                <strong>무료 배송</strong>
                <span>5만원 이상 구매 시</span>
              </div>
            </div>
            <div className="shipping-item">
              <span className="shipping-icon">⏱</span>
              <div>
                <strong>오늘 출발</strong>
                <span>오후 2시 이전 주문 시</span>
              </div>
            </div>
            <div className="shipping-item">
              <span className="shipping-icon">↩️</span>
              <div>
                <strong>무료 반품</strong>
                <span>14일 이내</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 탭 섹션: 상세정보 / 리뷰 / 문의 ──────────── */}
      <section className="pdp-tabs-section">
        <div className="tabs">
          <button
            className={`tab ${activeTab === "detail" ? "active" : ""}`}
            onClick={() => setActiveTab("detail")}
          >
            상품 상세
          </button>
          {showReviews && (
            <button
              className={`tab ${activeTab === "review" ? "active" : ""}`}
              onClick={() => setActiveTab("review")}
            >
              리뷰 ({product.reviewCount})
            </button>
          )}
          <button
            className={`tab ${activeTab === "inquiry" ? "active" : ""}`}
            onClick={() => setActiveTab("inquiry")}
          >
            상품 문의
          </button>
        </div>

        <div className="tab-content">
          {activeTab === "detail" && (
            <div className="detail-content">
              <h3>상품 정보</h3>
              <ul className="detail-list">
                {product.details.map((detail, i) => (
                  <li key={i}>{detail}</li>
                ))}
              </ul>
              <div
                className="detail-image-placeholder"
                style={{
                  background:
                    "linear-gradient(180deg, hsl(230, 25%, 18%), hsl(260, 30%, 22%))",
                }}
              >
                <span>상세 이미지 영역</span>
              </div>
            </div>
          )}

          {activeTab === "review" && showReviews && (
            <div className="review-content">
              <div className="review-summary">
                <div className="review-avg">
                  <span className="avg-score">{product.rating}</span>
                  <span className="avg-stars">{renderStars(product.rating)}</span>
                  <span className="avg-count">{product.reviewCount}개의 리뷰</span>
                </div>
              </div>
              <div className="review-list">
                {product.reviews.map((review) => (
                  <div key={review.id} className="review-card">
                    <div className="review-header">
                      <div>
                        <strong>{review.author}</strong>
                        <span className="review-stars">
                          {renderStars(review.rating)}
                        </span>
                      </div>
                      <span className="review-date">{review.date}</span>
                    </div>
                    <p>{review.content}</p>
                    <button className="helpful-btn">
                      👍 도움이 돼요 ({review.helpful})
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "inquiry" && (
            <div className="inquiry-content">
              <p className="empty-state">
                등록된 상품 문의가 없습니다.
              </p>
              <button className="btn btn-outline">문의하기</button>
            </div>
          )}
        </div>
      </section>

      {/* ── 추천 상품 (Feature Flag) ─────────────────── */}
      {showRecommended && (
        <section className="pdp-recommended">
          <h2>함께 보면 좋은 상품</h2>
          <div className="recommended-grid">
            {RECOMMENDED_PRODUCTS.map((item) => (
              <div key={item.id} className="rec-card">
                <div
                  className="rec-image"
                  style={{
                    background: `linear-gradient(135deg, hsl(${parseInt(item.id.slice(-3), 36) % 360}, 25%, 22%), hsl(${(parseInt(item.id.slice(-3), 36) + 30) % 360}, 30%, 30%))`,
                  }}
                >
                  <span>{item.name.slice(0, 6)}</span>
                </div>
                <div className="rec-info">
                  <h4>{item.name}</h4>
                  <div className="rec-price">
                    <span className="price-current">
                      {formatPrice(item.price)}
                    </span>
                    {item.originalPrice && (
                      <span className="price-original">
                        {formatPrice(item.originalPrice)}
                      </span>
                    )}
                  </div>
                  <span className="rec-rating">
                    ★ {item.rating}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
