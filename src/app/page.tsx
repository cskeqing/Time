"use client";

import { useState, useEffect, useRef } from "react";

const navLinks = [
  { href: "#hero", label: "首页" },
  { href: "#features", label: "功能特色" },
  { href: "#screenshots", label: "界面预览" },
  { href: "#download", label: "下载应用" },
];

const features = [
  { icon: "📅", title: "纪念日管理", desc: "生日、结婚纪念日、恋爱纪念日...所有重要的日子，一个App全部搞定。", bg: "from-purple-100 to-purple-200" },
  { icon: "🌙", title: "公历农历支持", desc: "完美支持公历和农历日期，自动转换计算。长辈的农历生日不用手动查了。", bg: "from-pink-100 to-pink-200" },
  { icon: "🔔", title: "智能提醒", desc: "自定义提前1天、3天、7天提醒，重要日子来临前及时通知。", bg: "from-green-100 to-green-200" },
  { icon: "⏱️", title: "倒计时统计", desc: "距离下次还有多少天？已经在一起多少天？精确到天的统计。", bg: "from-orange-100 to-orange-200" },
  { icon: "👨‍👩‍👧‍👦", title: "分组管理", desc: "家人、朋友、同事分组管理，支持自定义分组和颜色标识。", bg: "from-blue-100 to-blue-200" },
  { icon: "📷", title: "头像照片", desc: "为每个纪念日添加专属头像或照片，可以拍照或从相册选择。", bg: "from-rose-100 to-rose-200" },
];

const cards = [
  { emoji: "👨", name: "爸爸生日", sub: "农历十月初八 · 家人", days: "15", label: "天后", color: "#FFB7C5" },
  { emoji: "💑", name: "结婚纪念日", sub: "2020.06.18 · 第5年", days: "1642", label: "天", color: "#9B8BB4" },
  { emoji: "👶", name: "宝宝生日", sub: "2023.03.15 · 1岁", days: "89", label: "天后", color: "#A8E6CF" },
  { emoji: "👩", name: "妈妈生日", sub: "农历九月十五 · 家人", days: "今天", label: "🎉", color: "#FFD93D", today: true },
];

const sections = ["hero", "features", "screenshots", "download"];

export default function Home() {
  const [currentSection, setCurrentSection] = useState(0);
  const isScrolling = useRef(false);

  const scrollToSection = (index: number) => {
    if (index < 0 || index >= sections.length || isScrolling.current) return;
    isScrolling.current = true;
    setCurrentSection(index);
    
    const el = document.getElementById(sections[index]);
    el?.scrollIntoView({ behavior: "smooth" });
    
    setTimeout(() => { isScrolling.current = false; }, 800);
  };

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (isScrolling.current) return;
      scrollToSection(currentSection + (e.deltaY > 0 ? 1 : -1));
    };

    let touchStart = 0;
    const handleTouchStart = (e: TouchEvent) => { touchStart = e.touches[0].clientY; };
    const handleTouchEnd = (e: TouchEvent) => {
      const diff = touchStart - e.changedTouches[0].clientY;
      if (Math.abs(diff) > 50) scrollToSection(currentSection + (diff > 0 ? 1 : -1));
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === " ") { e.preventDefault(); scrollToSection(currentSection + 1); }
      if (e.key === "ArrowUp") { e.preventDefault(); scrollToSection(currentSection - 1); }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchend", handleTouchEnd);
    window.addEventListener("keydown", handleKeyDown);
    
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentSection]);

  return (
    <main className="overflow-hidden">
      {/* 导航栏 */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-2 py-2 rounded-full glass shadow-lg">
        <div className="flex items-center gap-1">
          {navLinks.map((link, i) => (
            <button 
              key={link.href}
              onClick={() => scrollToSection(i)}
              className={`px-4 py-2 text-sm rounded-full transition-all ${
                currentSection === i
                  ? "bg-purple-500 text-white font-medium shadow-md" 
                  : "text-gray-600 hover:text-purple-500 hover:bg-purple-50"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section id="hero" className="h-screen flex items-center px-8 lg:px-16 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100/50 text-purple-500 rounded-full text-sm mb-6">
              ❤️ 温馨治愈的纪念日管理
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold mb-4">
              <span className="gradient-text">时光印记</span><br />
              <span className="text-gray-800">珍藏每一个重要时刻</span>
            </h1>
            <p className="text-xl text-gray-500 mb-4">记录家人生日、纪念日，让爱不被遗忘</p>
            <p className="text-gray-400 mb-8 max-w-md mx-auto lg:mx-0">
              支持公历农历自动转换，智能提醒功能，精美的倒计时展示。让每一个与家人相伴的日子，都被温柔以待。
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <div className="flex items-center gap-4 px-6 py-4 bg-white rounded-2xl shadow-lg">
                <img src="/qrcode-miniprogram.jpg" alt="小程序二维码" className="w-16 h-16 rounded-lg" />
                <div className="text-left">
                  <div className="text-xs text-gray-400">微信扫码体验</div>
                  <div className="font-bold text-gray-800">小程序版</div>
                </div>
              </div>
            </div>
          </div>

          {/* 手机模型 */}
          <div className="flex-shrink-0" style={{ perspective: "1000px" }}>
            <div className="w-72 h-[600px] bg-gradient-to-b from-gray-800 to-gray-900 rounded-[3rem] p-3 shadow-2xl phone-float transition-transform duration-500">
              <div className="w-full h-full bg-gray-50 rounded-[2.5rem] overflow-hidden relative">
                <div className="w-24 h-7 bg-gray-900 rounded-b-2xl mx-auto" />
                <div className="p-4">
                  <div className="text-center mb-4">
                    <h3 className="text-lg font-bold text-gray-800">时光印记</h3>
                    <p className="text-xs text-gray-400">2025年12月</p>
                  </div>
                  <div className="space-y-3">
                    {cards.map((card, i) => (
                      <div 
                        key={i} 
                        className={`flex items-center gap-3 p-3 bg-white rounded-2xl shadow-sm cursor-pointer
                          transition-all duration-300 hover:scale-105 hover:shadow-lg hover:-translate-y-1
                          ${card.today ? "ring-2 ring-pink-300 bg-pink-50/50" : ""}`}
                      >
                        <div 
                          className="w-11 h-11 rounded-full flex items-center justify-center text-xl transition-transform duration-300 hover:scale-110 hover:rotate-12" 
                          style={{ background: `linear-gradient(135deg, ${card.color}, ${card.color}dd)` }}
                        >
                          {card.emoji}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-semibold text-gray-800 truncate">{card.name}</h4>
                          <p className="text-xs text-gray-400 truncate">{card.sub}</p>
                        </div>
                        <div className="text-right">
                          <div className={`text-lg font-bold transition-all duration-300 ${card.today ? "text-red-400" : "text-purple-400"}`}>{card.days}</div>
                          <div className="text-xs text-gray-400">{card.label}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="h-screen flex items-center py-20 px-8 lg:px-16 bg-gradient-to-br from-white via-purple-50/30 to-pink-50/50 relative overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-100/20 to-pink-100/20 rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {features.map((f, i) => (
            <div key={i} className="p-8 bg-white/70 backdrop-blur-sm rounded-3xl border border-white/50 shadow-lg hover:-translate-y-2 hover:shadow-xl hover:bg-white/90 transition-all duration-300">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${f.bg} flex items-center justify-center text-3xl mb-5 shadow-md`}>
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Screenshots */}
      <section id="screenshots" className="h-screen flex items-center py-20 px-8 lg:px-16 bg-gradient-to-b from-purple-50 to-pink-50">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10">
          <PhoneMockup type="calendar" title="日历视图" subtitle="一目了然的月度概览" />
          <PhoneMockup type="home" title="首页列表" subtitle="清晰展示所有纪念日" featured />
          <PhoneMockup type="detail" title="详情页面" subtitle="精美的数据展示" />
        </div>
      </section>

      {/* Download */}
      <section id="download" className="h-screen flex flex-col items-center justify-center px-8 lg:px-16 bg-gradient-to-br from-purple-500 via-purple-400 to-pink-400 text-center relative overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-pink-300/20 rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10">
          <h2 className="text-5xl font-bold text-white mb-4 shimmer-text">开始记录美好时刻</h2>
          <p className="text-xl text-white/80 mb-12 max-w-lg mx-auto">下载时光印记，让每一个重要日子都被温柔以待</p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {/* 小程序二维码 */}
            <div className="flex flex-col items-center gap-4 px-8 py-6 bg-white/20 backdrop-blur-md rounded-3xl text-white border border-white/30">
              <img src="/qrcode-miniprogram.jpg" alt="小程序二维码" className="w-40 h-40 rounded-2xl shadow-lg" />
              <div className="text-center">
                <div className="font-bold text-xl">微信扫码体验</div>
                <div className="text-sm opacity-70">即刻开始记录美好时刻</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-8 text-white/60 text-sm">
            <span>✓ 完全免费</span>
            <span>✓ 无广告</span>
            <span>✓ 数据本地存储</span>
          </div>
        </div>
        
        <p className="absolute bottom-8 text-white/50 text-sm">© 2025 时光印记 · Made with ❤️ for families</p>
      </section>
    </main>
  );
}

function PhoneMockup({ type, title, subtitle, featured }: { type: string; title: string; subtitle: string; featured?: boolean }) {
  return (
    <div className={`transition-all duration-500 hover:scale-105 ${featured ? "scale-110 z-10" : "scale-95 opacity-90 hover:opacity-100"}`}>
      <div className={`${featured ? "w-64 h-[500px]" : "w-52 h-[400px]"} bg-gradient-to-b from-gray-800 to-gray-900 rounded-[2.5rem] p-2 shadow-2xl`}>
        <div className="w-full h-full bg-gray-50 rounded-[2rem] overflow-hidden">
          <div className={`${featured ? "w-24 h-7" : "w-20 h-6"} bg-gray-900 rounded-b-xl mx-auto`} />
          
          {type === "calendar" && (
            <div className="p-3">
              <div className="text-center text-sm font-semibold text-gray-700 mb-2">2025年12月</div>
              <div className="grid grid-cols-7 gap-1 text-xs text-center mb-1">
                {["日","一","二","三","四","五","六"].map(d => <span key={d} className="text-gray-400">{d}</span>)}
              </div>
              <div className="grid grid-cols-7 gap-1 text-xs text-center">
                {[...Array(31)].map((_, i) => (
                  <span key={i} className={`py-1 rounded-full ${i === 14 ? "bg-pink-400 text-white" : i === 15 ? "bg-purple-400 text-white" : i === 24 ? "bg-green-400 text-white" : "text-gray-600"}`}>
                    {i + 1}
                  </span>
                ))}
              </div>
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2 p-2 bg-white rounded-lg shadow-sm text-xs">
                  <span className="w-2 h-2 bg-pink-400 rounded-full" />
                  <span>15日 · 爸爸生日</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-white rounded-lg shadow-sm text-xs">
                  <span className="w-2 h-2 bg-green-400 rounded-full" />
                  <span>25日 · 圣诞节</span>
                </div>
              </div>
            </div>
          )}
          
          {type === "home" && (
            <div className="p-3">
              <div className="text-center mb-3">
                <div className="font-bold text-gray-800">时光印记</div>
                <div className="text-xs text-gray-400">珍藏每一个重要时刻</div>
              </div>
              <div className="flex gap-1 mb-3">
                {["全部","家人","朋友"].map((t, i) => (
                  <span key={t} className={`flex-1 text-center py-1 text-xs rounded-lg ${i === 0 ? "bg-purple-500 text-white" : "bg-gray-100 text-gray-500"}`}>{t}</span>
                ))}
              </div>
              <div className="space-y-2">
                {[
                  { emoji: "👨", name: "爸爸生日", days: "15天后", color: "#FFB7C5" },
                  { emoji: "💑", name: "结婚纪念日", days: "1642天", color: "#9B8BB4" },
                  { emoji: "👶", name: "宝宝生日", days: "89天后", color: "#A8E6CF" },
                  { emoji: "👩", name: "妈妈生日", days: "今天🎉", color: "#FFD93D" },
                ].map((c, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 bg-white rounded-xl shadow-sm">
                    <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm" style={{ background: c.color }}>{c.emoji}</span>
                    <span className="flex-1 text-xs font-medium text-gray-700">{c.name}</span>
                    <span className="text-xs text-purple-500 font-semibold">{c.days}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {type === "detail" && (
            <div className="p-4 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-purple-400 to-purple-500 flex items-center justify-center text-2xl mb-3 shadow-lg">💑</div>
              <div className="font-bold text-gray-800 mb-1">结婚纪念日</div>
              <div className="text-xs text-gray-400 mb-4">2020年6月18日</div>
              <div className="bg-white rounded-2xl p-4 shadow-sm mb-3">
                <div className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-400 bg-clip-text text-transparent">1642</div>
                <div className="text-xs text-gray-400">天的相伴时光</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="text-xl font-bold text-purple-500">4</div>
                  <div className="text-xs text-gray-400">周年</div>
                </div>
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="text-xl font-bold text-pink-400">183</div>
                  <div className="text-xs text-gray-400">天后</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="text-center mt-4">
        <div className="font-semibold text-gray-800">{title}</div>
        <div className="text-sm text-gray-400">{subtitle}</div>
      </div>
    </div>
  );
}

const AppleIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
  </svg>
);

const AndroidIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24c-1.4-.59-2.96-.92-4.47-.92s-3.07.33-4.47.92L5.65 5.67c-.19-.29-.58-.38-.87-.2-.28.18-.37.54-.22.83L6.4 9.48C3.3 11.25 1.28 14.44 1 18h22c-.28-3.56-2.3-6.75-5.4-8.52zM7 15.25c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25zm10 0c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25z"/>
  </svg>
);

const WechatIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178A1.17 1.17 0 014.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178 1.17 1.17 0 01-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 01.598.082l1.584.926a.272.272 0 00.14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 01-.023-.156.49.49 0 01.201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 01-.969.983.976.976 0 01-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 01-.969.983.976.976 0 01-.969-.983c0-.542.434-.982.969-.982z"/>
  </svg>
);
