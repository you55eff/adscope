'use client';
import { useState, useCallback } from "react";

const MOCK_ADS = [
  { id: "ad_001", page_name: "Vodafone Egypt", format: "image", spend_estimate: "High", impressions: "1M–5M", start_date: "2024-10-15", end_date: "2024-12-31", body_text: "استمتع بأسرع شبكة في مصر! اشترك الآن واحصل على 20 جيجا مجاناً لمدة 3 أشهر.", call_to_action: "اشترك الآن", image_url: "https://picsum.photos/seed/vf1/600/400", headline: "عرض رمضان الحصري - 20 جيجا مجاناً", tags: ["telecom", "offer"] },
  { id: "ad_002", page_name: "Noon Egypt", format: "carousel", spend_estimate: "Medium", impressions: "500K–1M", start_date: "2024-11-01", end_date: "2025-01-15", body_text: "تسوق أفضل العروض على Noon! خصومات تصل إلى 70% على الإلكترونيات والملابس.", call_to_action: "تسوق الآن", image_url: "https://picsum.photos/seed/noon2/600/400", headline: "Black Friday – خصم 70%", tags: ["ecommerce", "sale"] },
  { id: "ad_003", page_name: "Talabat Egypt", format: "video", spend_estimate: "High", impressions: "2M–10M", start_date: "2024-09-20", end_date: "2025-02-28", body_text: "جوعان؟ اطلب من أفضل المطاعم وخلال 30 دقيقة الأكل عندك. أول طلب خصم 30%!", call_to_action: "اطلب الآن", image_url: "https://picsum.photos/seed/tbt3/600/400", headline: "أول طلبية بـ 30% خصم", tags: ["food", "delivery"] },
  { id: "ad_004", page_name: "Jumia Egypt", format: "image", spend_estimate: "High", impressions: "1M–5M", start_date: "2024-12-01", end_date: "2025-03-01", body_text: "أجهزة iPhone 15 بأفضل سعر في مصر! قسّط على 24 شهراً بدون فوائد.", call_to_action: "اشتري الآن", image_url: "https://picsum.photos/seed/jm4/600/400", headline: "iPhone 15 – أفضل سعر في مصر", tags: ["ecommerce", "phones"] },
  { id: "ad_005", page_name: "Careem Egypt", format: "video", spend_estimate: "High", impressions: "5M–20M", start_date: "2024-08-01", end_date: "2025-04-30", body_text: "وصّلنا لأي مكان في ثواني! استخدم كود CAIRO30 واحصل على 30% خصم على أول 5 ركبات.", call_to_action: "حمّل التطبيق", image_url: "https://picsum.photos/seed/cr7/600/400", headline: "CAIRO30 – أول 5 ركبات بخصم 30%", tags: ["transport", "app"] },
  { id: "ad_006", page_name: "Banque Misr", format: "image", spend_estimate: "Medium", impressions: "200K–500K", start_date: "2024-10-01", end_date: "2025-06-30", body_text: "افتح حساب توفير بنك مصر واستفد من أعلى عائد في السوق.", call_to_action: "افتح حسابك", image_url: "https://picsum.photos/seed/bm5/600/400", headline: "أعلى عائد توفير في السوق", tags: ["banking", "savings"] },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<typeof MOCK_ADS>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [format, setFormat] = useState("all");

  const handleSearch = useCallback(async () => {
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    setSelected(new Set());
    await new Promise(r => setTimeout(r, 800));
    const q = query.toLowerCase();
    const filtered = MOCK_ADS.filter(ad =>
      ad.page_name.toLowerCase().includes(q) ||
      ad.body_text.includes(q) ||
      ad.headline.toLowerCase().includes(q) ||
      ad.tags.some(t => t.includes(q)) ||
      q.length < 2
    );
    setResults(filtered.length ? filtered : MOCK_ADS);
    setLoading(false);
  }, [query]);

  const filtered = results.filter(ad => format === "all" || ad.format === format);

  const toggleSelect = (id: string) => {
    setSelected(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  const handleDownload = () => {
    const toDownload = filtered.filter(a => selected.has(a.id));
    if (!toDownload.length) return alert("اختار إعلان الأول!");
    const blob = new Blob([JSON.stringify(toDownload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `adscope_${Date.now()}.json`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main style={{ minHeight: "100vh", background: "#0a0c10", color: "#e8eaf0", fontFamily: "system-ui, sans-serif" }}>
      {/* Header */}
      <header style={{ padding: "16px 24px", borderBottom: "1px solid #1e293b", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #f59e0b, #ef4444)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>⚡</div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 18 }}>AdScope</div>
          <div style={{ fontSize: 11, color: "#64748b" }}>Facebook Ad Intelligence · MENA</div>
        </div>
      </header>

      {/* Search */}
      <section style={{ maxWidth: 700, margin: "0 auto", padding: "48px 24px 32px" }}>
        {!searched && <h1 style={{ fontSize: 32, fontWeight: 800, textAlign: "center", marginBottom: 8 }}>اكتشف إعلانات منافسيك</h1>}
        {!searched && <p style={{ textAlign: "center", color: "#64748b", marginBottom: 32 }}>ابحث عن أي براند أو كلمة وشوف الإعلانات الشغالة دلوقتي</p>}
        <div style={{ display: "flex", gap: 8 }}>
          <input
            style={{ flex: 1, background: "#1e293b", border: "1px solid #334155", borderRadius: 10, padding: "14px 18px", fontSize: 16, color: "#e8eaf0", outline: "none" }}
            placeholder="ابحث... مثال: Vodafone، عروض، delivery"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSearch()}
          />
          <button
            onClick={handleSearch}
            style={{ padding: "14px 24px", borderRadius: 10, background: "linear-gradient(135deg, #f59e0b, #ef4444)", color: "#fff", fontWeight: 700, fontSize: 15, border: "none", cursor: "pointer" }}>
            {loading ? "..." : "بحث"}
          </button>
        </div>
      </section>

      {/* Results */}
      {searched && (
        <section style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 60px" }}>
          {/* Toolbar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
            <div style={{ display: "flex", gap: 8 }}>
              {["all", "image", "video", "carousel"].map(f => (
                <button key={f} onClick={() => setFormat(f)}
                  style={{ padding: "6px 14px", borderRadius: 8, fontSize: 13, border: "1px solid", borderColor: format === f ? "#f59e0b" : "#334155", background: format === f ? "rgba(245,158,11,0.1)" : "transparent", color: format === f ? "#f59e0b" : "#94a3b8", cursor: "pointer" }}>
                  {f === "all" ? "الكل" : f}
                </button>
              ))}
            </div>
            <button onClick={handleDownload}
              style={{ padding: "8px 20px", borderRadius: 8, background: "#1d4ed8", color: "#fff", fontWeight: 600, fontSize: 13, border: "none", cursor: "pointer" }}>
              ⬇ تحميل ({selected.size})
            </button>
          </div>

          {/* Grid */}
          {loading ? (
            <div style={{ textAlign: "center", padding: 60, color: "#64748b" }}>جاري البحث...</div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
              {filtered.map(ad => (
                <div key={ad.id}
                  onClick={() => toggleSelect(ad.id)}
                  style={{ background: selected.has(ad.id) ? "rgba(59,130,246,0.08)" : "rgba(255,255,255,0.03)", border: `1px solid ${selected.has(ad.id) ? "#3b82f6" : "#1e293b"}`, borderRadius: 14, overflow: "hidden", cursor: "pointer", transition: "all 0.15s" }}>
                  <img src={ad.image_url} alt={ad.headline} style={{ width: "100%", height: 160, objectFit: "cover", display: "block" }} />
                  <div style={{ padding: "14px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>{ad.page_name}</div>
                      <div style={{ fontSize: 11, padding: "2px 8px", borderRadius: 6, background: ad.spend_estimate === "High" ? "rgba(239,68,68,0.15)" : "rgba(245,158,11,0.15)", color: ad.spend_estimate === "High" ? "#ef4444" : "#f59e0b" }}>{ad.spend_estimate}</div>
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{ad.headline}</div>
                    <div style={{ fontSize: 12, color: "#94a3b8", direction: "rtl", textAlign: "right", lineHeight: 1.6 }}>{ad.body_text.slice(0, 80)}...</div>
                    <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "rgba(245,158,11,0.1)", color: "#f59e0b" }}>{ad.call_to_action}</div>
                      <div style={{ fontSize: 11, color: "#475569" }}>{ad.format}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
}