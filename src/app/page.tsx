import Link from "next/link";

export default function Home() {
  return (
    <div className="home-hero">
      <div className="home-hero-content">
        <span className="home-tag">2026 S/S COLLECTION</span>
        <h1>
          Premium
          <br />
          Essentials
        </h1>
        <p>최상의 소재, 미니멀 디자인. 당신만의 스타일을 완성하세요.</p>
        <Link href="/products/azeco-premium-001" className="btn btn-primary btn-lg">
          SHOP NOW →
        </Link>
      </div>
    </div>
  );
}
