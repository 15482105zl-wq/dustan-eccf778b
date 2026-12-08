import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import ParticleBackground from "@/components/ParticleBackground";
import SEO from "@/components/SEO";
import UserNav from "@/components/UserNav";
import SiteFooter from "@/components/SiteFooter";
import FreeSubSection from "@/components/FreeSubSection";
import XingchenIcon from "@/components/XingchenIcon";

const YUETONG_URL = "https://app.xn--9kq451mn9g.com/#/register?code=OkGae8Qp";
const XINGCHEN_URL = "https://xc1.luniu8.com/?code=qm8A2dss";
const FLCLASH_APK_URL = "https://wwwa.qyshare.com:2083/s/yzz0iu";
const FLCLASH_FOLDER_URL = "https://wwwa.qyshare.com/s/3vfjoi";

// 悦通官方图标（3D 立体图，图床直链，保持原尺寸与辉光阴影）
const YuetongIcon = () => (
  <div
    className="w-14 h-14 rounded-full relative flex items-center justify-center flex-shrink-0 overflow-hidden"
    style={{
      background: "radial-gradient(100% 100% at 30% 25%, #c084fc 0%, #7c3aed 55%, #2e1065 100%)",
      boxShadow: "0 0 20px rgba(124, 58, 237, 0.55), inset 0 1.5px 2px rgba(255, 255, 255, 0.75), inset 0 -3px 6px rgba(0, 0, 0, 0.45)",
      border: "1px solid rgba(255, 255, 255, 0.4)",
    }}
  >
    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 56 56">
      <defs>
        <linearGradient id="yuetongRingShine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#e9d5ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <circle cx="28" cy="28" r="20" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="0.8" strokeDasharray="3 3" />
      <ellipse cx="28" cy="28" rx="22" ry="11" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" transform="rotate(-20 28 28)" />
      <circle cx="10" cy="24" r="1.3" fill="#ffffff" filter="drop-shadow(0 0 2px #fff)" />
      <circle cx="41" cy="18" r="1.5" fill="#ffffff" filter="drop-shadow(0 0 2px #fff)" />
      <circle cx="44" cy="35" r="1.2" fill="#ffffff" filter="drop-shadow(0 0 2px #fff)" />
      <g filter="drop-shadow(0 4px 8px rgba(40, 10, 90, 0.5))">
        <circle cx="22.5" cy="29" r="8.5" fill="none" stroke="url(#yuetongRingShine)" strokeWidth="5" />
        <circle cx="33.5" cy="29" r="8.5" fill="none" stroke="url(#yuetongRingShine)" strokeWidth="5" />
      </g>
      <path d="M15.5 24a8.5 8.5 0 0 1 6-7.2" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
    </svg>
  </div>
);

const Accelerate = () => {
  const navigate = useNavigate();
  const [showTutorial, setShowTutorial] = useState(false);

  return (
    <div className="min-h-screen relative">
      <SEO title="网络加速" description="星辰云网络加速，IEPL专线，稳定快速" path="/accelerate" noindex />
      <ParticleBackground />
      <main className="relative z-10 flex flex-col items-center px-4 pt-5 pb-10 sm:py-10">
        <div className="w-full max-w-4xl flex items-center justify-between mb-6">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> 返回
          </button>
          <UserNav />
        </div>

        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="font-heading text-3xl sm:text-4xl font-bold mb-2">
            <span className="gradient-text glow-text">网络加速</span>
          </h1>
          <p className="text-muted-foreground text-sm">免费专线 · 全球直连</p>
        </motion.div>

        <div className="w-full max-w-4xl flex flex-col gap-4">
          {/* 星辰·云（2026-10-12 新增） */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04 }}
            className="rounded-[38px] p-6 flex flex-col relative bg-transparent border border-glass-border/40"
          >
            <div className="flex items-center gap-3.5 mb-3 mt-1">
              <XingchenIcon size={56} className="flex-shrink-0" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="font-heading text-lg font-semibold" style={{ color: "#f2f3fa" }}>
                    星辰·云
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowTutorial(true)}
                    className="text-sm font-semibold hover:opacity-80 transition-opacity"
                    style={{ color: "#a855f7" }}
                  >
                    教程
                  </button>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  老牌机场 · IEPL专线 · 套餐亲民
                </p>
              </div>
            </div>
            <p className="text-[13px] leading-relaxed flex-1 text-muted-foreground">
              IEPL 高速专线，月付 8 元起，不限设备，流媒体一键解锁，适合追求性价比的重度用户。
            </p>

            <a
              href={XINGCHEN_URL} target="_blank" rel="noopener noreferrer"
              className="mt-4 w-full rounded-full py-3 text-center text-sm font-bold border border-white/10 bg-transparent transition-transform hover:scale-[1.02]"
              style={{ color: "#a855f7" }}
            >
              立即开始
            </a>
          </motion.div>
          {/* 2026-10-14 隐藏悦通（恢复时取消本注释块即可）
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="rounded-[38px] p-6 flex flex-col relative bg-transparent border border-glass-border/40"
          >
            <div className="flex items-center gap-3.5 mb-3 mt-1">
              <YuetongIcon />
              <div>
                <h2 className="font-heading text-lg font-semibold" style={{ color: "#f2f3fa" }}>
                  悦通
                </h2>
                <p className="text-[11px] text-muted-foreground">
                  自有客户端 · 节点稳定 · 全球覆盖
                </p>
              </div>
            </div>
            <p className="text-[13px] leading-relaxed flex-1 text-muted-foreground">
              主打一个"稳"字——56 个国家和地区、112 个节点覆盖全球，自有 YueLink 客户端三步上手，流媒体一键解锁，适合追求长期稳定的用户。
            </p>

            <a
              href={YUETONG_URL} target="_blank" rel="noopener noreferrer"
              className="mt-4 w-full rounded-full py-3 text-center text-sm font-bold border border-white/10 bg-transparent transition-transform hover:scale-[1.02]"
              style={{ color: "#a855f7" }}
            >
              立即开始
            </a>
          </motion.div>
          */}

          {/* 免费订阅领取区：付费卡片之下，主列容器内 */}
          <FreeSubSection />
        </div>

        {showTutorial && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setShowTutorial(false)}
          >
            <div
              className="w-full max-w-md rounded-[28px] border border-white/10 p-6 max-h-[85vh] overflow-y-auto"
              style={{ background: "#14141c" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-heading text-base font-semibold" style={{ color: "#f2f3fa" }}>
                  使用教程
                </h3>
                <button
                  onClick={() => setShowTutorial(false)}
                  className="text-muted-foreground text-2xl leading-none px-2"
                  aria-label="关闭"
                >
                  ×
                </button>
              </div>

              <div className="flex gap-3 mb-5">
                <div className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-xs font-bold" style={{ background: "#a855f7", color: "#fff" }}>
                  1
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold mb-1" style={{ color: "#f2f3fa" }}>
                    选择服务
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    站内分享的加速服务是星辰云，打开卡片了解详情，注册账号后按需选择套餐，即可开始使用。
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mb-5">
                <div className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-xs font-bold" style={{ background: "#a855f7", color: "#fff" }}>
                  2
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold mb-1" style={{ color: "#f2f3fa" }}>
                    复制订阅链接
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    订阅链接在服务商首页复制即可。
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mb-5">
                <div className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-xs font-bold" style={{ background: "#a855f7", color: "#fff" }}>
                  3
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold mb-1" style={{ color: "#f2f3fa" }}>
                    下载客户端
                  </p>
                  <p className="text-xs text-muted-foreground mb-2">
                    如果下载速度不稳，请使用备用下载：打开分享链接，分享页里面就有备用下载，不用另外找链接。
                  </p>
                  <p className="text-xs text-muted-foreground mb-2">
                    注意：分享页顶部的横幅是第三方广告，别点，真正的下载按钮在文件卡片里。
                  </p>
                  <a
                    href={FLCLASH_APK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-full px-5 py-2.5 text-sm font-bold"
                    style={{ background: "linear-gradient(135deg,#7c3aed,#a855f7)", color: "#fff" }}
                  >
                    下载 FLClash 0.9.4 安卓版
                  </a>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    桌面版也有：
                    <a
                      href={FLCLASH_FOLDER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2"
                      style={{ color: "#c4b5fd" }}
                    >
                      点这里下载
                    </a>
                    （电脑 41.13MB、Mac 53.05MB、Linux 66.06MB）
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mb-5">
                <div className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-xs font-bold" style={{ background: "#a855f7", color: "#fff" }}>
                  4
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold mb-1" style={{ color: "#f2f3fa" }}>
                    导入订阅并更新
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    打开 FLClash，点下方“配置” → 点“+”添加配置 → 选“链接”（老版本写的是“URL”） → 粘贴订阅链接 → 点提交，然后点“更新”刷新订阅
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-xs font-bold" style={{ background: "#a855f7", color: "#fff" }}>
                  5
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold mb-1" style={{ color: "#f2f3fa" }}>
                    选节点并启动
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    点下方“代理”，点测速，测速完成后点击右上角的三个点，点击“排序”，点击“延迟”，选择一个延迟低的节点即可，可按喜欢的国家或延迟自己选；回到“仪表盘”点启动，显示已连接就能用了。
                  </p>
                </div>
              </div>

              <p className="mt-5 text-xs text-muted-foreground leading-relaxed">
                连不上先回“配置”点更新同步最新节点，再去“代理”测速，测速完成后点击右上角的三个点，点击“排序”，点击“延迟”，选择一个延迟低的节点即可。每月 1 号到期后，更新订阅无法获取节点，请回到本站重新领取新的订阅链接，重新导入后即可使用。实在不行去互助专区问。
              </p>
            </div>
          </div>
        )}

        <SiteFooter />
      </main>

    </div>
  );
};

export default Accelerate;