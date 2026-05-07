import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "AZECO — 프리미엄 패션 스토어",
  description:
    "최상의 소재, 미니멀 디자인. AZECO에서 당신만의 스타일을 완성하세요.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Noto+Sans+KR:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* Header */}
        <header className="header">
          <div className="header-inner">
            <a href="/" className="logo">
              AZECO
            </a>
            <nav className="nav">
              <a href="#">NEW</a>
              <a href="#">BEST</a>
              <a href="#">상의</a>
              <a href="#">하의</a>
              <a href="#">아우터</a>
              <a href="#">액세서리</a>
            </nav>
            <div className="header-actions">
              <button className="icon-btn" aria-label="검색">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </button>
              <button className="icon-btn" aria-label="장바구니">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
                <span className="cart-badge">2</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-inner">
            <div className="footer-brand">
              <h3>AZECO</h3>
              <p>Premium Fashion Store</p>
            </div>
            <div className="footer-links">
              <div>
                <h4>고객센터</h4>
                <a href="#">1588-0000</a>
                <a href="#">FAQ</a>
                <a href="#">1:1 문의</a>
              </div>
              <div>
                <h4>회사정보</h4>
                <a href="#">회사소개</a>
                <a href="#">이용약관</a>
                <a href="#">개인정보처리방침</a>
              </div>
            </div>
            <p className="footer-copy">© 2026 AZECO. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
