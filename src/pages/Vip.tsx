import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Apple, BookOpen, ChevronRight, Film, Globe, Lock, Rocket, Search, Zap, type LucideIcon } from "lucide-react";
import ParticleBackground from "@/components/ParticleBackground";
import GlassCard from "@/components/GlassCard";
import SEO from "@/components/SEO";
import UserNav from "@/components/UserNav";
import VipResourceCard from "@/components/VipResourceCard";
import SiteFooter from "@/components/SiteFooter";
import UnlockForum from "@/components/UnlockForum";
import GameAccelerateModal from "@/components/GameAccelerateModal";
import AuthGateModal from "@/components/AuthGateModal";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { track } from "@/lib/track";

const ICON_MAP: Record<string, LucideIcon> = { Rocket, Apple, Globe, Lock, Film, Search, Zap };

type VipResourceRow = {
  id: string;
  category: "primary" | "secondary";
  icon: string;
  title: string;
  url: string | null;
  highlight: boolean;
  sort_order: number;
};

type CardProps = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  url?: string;
  onClick?: () => void;
  badge?: boolean;
  imgUrl?: string;
};

const SUBTITLE_MAP: Record<string, string> = {
  "网络加速": "免费专线",
  "海外账号": "账号服务",
  "苹果商店": "账号服务", // 兼容数据库旧 title，vip_resources 表更新后可删
  "免费订阅": "FLClash",
  "互助专区": "有问必答",
  "游戏加速": "终身免费",
};

// 3D 立体图标（图床直链）：按卡片 id 与标题硬编码映射，未命中的卡片回退 lucide 线条图标
const VIP_ICON_IMAGES: Record<string, string> = {
  f1: "/site-icons/shadowrocket-color-256.webp?v=5",
  "网络加速": "/site-icons/shadowrocket-color-256.webp?v=5",
  f2: "/site-icons/appstore-color-256.webp?v=5",
  "海外账号": "/site-icons/appstore-color-256.webp?v=5",
  "苹果商店": "/site-icons/apple-transparent-256.webp?v=2",
  f3: "/site-icons/earth-transparent-256.webp",
  "免费订阅": "/site-icons/earth-transparent-256.webp",
  f5: "/site-icons/bbs-transparent-256.webp?v=5",
  "互助专区": "/site-icons/bbs-transparent-256.webp?v=5",
  f6: "/site-icons/game-lightning-256.webp",
  "游戏加速": "/site-icons/game-lightning-256.webp",
};

const FALLBACK_ROWS: VipResourceRow[] = [
  { id: "f1", category: "primary", icon: "Rocket", title: "网络加速", url: null, highlight: true, sort_order: 1 },
  { id: "f2", category: "primary", icon: "Apple", title: "海外账号", url: "https://dustan.id666.me", highlight: false, sort_order: 2 },
  { id: "f6", category: "secondary", icon: "Zap", title: "游戏加速", url: null, highlight: false, sort_order: 1 },
  { id: "f5", category: "secondary", icon: "Lock", title: "互助专区", url: null, highlight: false, sort_order: 2 },
];


const NOTICE_SLOT = "accelerate_marquee";
// 公告图标默认📢；文案开头自带 emoji 时用文案自带的
const NOTICE_ICON = "📢";
// 默认消息已清空（boss 2026-11-10 令：滚动条暂时不显示）；
// 数据库 site_notices 有文案时仍会显示，管理员在页面上编辑公告也可重新打开。
// 2026-12-08 boss 令：滚动公告从加速页挪到首页（标题下面、卡片上面），加速页不再放。
const DEFAULT_NOTICE = "";


const Vip = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAdmin } = useAuth();
  const { toast } = useToast();
  const [noticeText, setNoticeText] = useState(DEFAULT_NOTICE);
  const [editingNotice, setEditingNotice] = useState(false);
  const [noticeDraft, setNoticeDraft] = useState("");
  const [savingNotice, setSavingNotice] = useState(false);
  const [forumOpen, setForumOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [rows, setRows] = useState<VipResourceRow[]>(FALLBACK_ROWS);
  const [hasUnread, setHasUnread] = useState(false);
  const [gameOpen, setGameOpen] = useState(false);

  const requireAuth = () => setAuthOpen(true);
  const canInteract = !!user?.email_confirmed_at;

  useEffect(() => { track("visit_vip", "VIP页访问", "visit"); }, []);

  useEffect(() => {
    (async () => {
      try {
        const { data, error } = await supabase
          .from("site_notices" as any)
          .select("text")
          .eq("slot", NOTICE_SLOT)
          .eq("is_active", true)
          .maybeSingle();
        if (!error && data && (data as any).text) setNoticeText((data as any).text);
      } catch {
        /* 读取失败时用默认文案 */
      }
    })();
  }, []);

  const saveNotice = async () => {
    const text = noticeDraft.trim();
    setSavingNotice(true);
    try {
      if (!text) {
        const { error } = await supabase
          .from("site_notices" as any)
          .update({ is_active: false, updated_at: new Date().toISOString() } as any)
          .eq("slot", NOTICE_SLOT);
        if (error) throw error;
        setNoticeText("");
        setEditingNotice(false);
        toast({ title: "滚动公告已关闭" });
      } else {
        const { error } = await supabase
          .from("site_notices" as any)
          .update({ text, is_active: true, updated_at: new Date().toISOString() } as any)
          .eq("slot", NOTICE_SLOT);
        if (error) throw error;
        setNoticeText(text);
        setEditingNotice(false);
        toast({ title: "公告已更新，全站即刻同步" });
      }
    } catch (err: any) {
      toast({ title: "保存失败", description: "网络异常", variant: "destructive" });
    } finally {
      setSavingNotice(false);
    }
  };

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from("vip_resources")
        .select("id,category,icon,title,url,highlight,sort_order")
        .order("sort_order", { ascending: true });
      if (error || !data || data.length === 0) return;
      setRows(data as VipResourceRow[]);
    })();
  }, []);

  useEffect(() => {
    if (!user) {
      setHasUnread(false);
      return;
    }
    (async () => {
      const { count } = await supabase
        .from("forum_notifications")
        .select("id", { count: "exact", head: true })
        .eq("recipient_id", user.id)
        .eq("is_read", false);
      setHasUnread(!!count && count > 0);
    })();
  }, [user, forumOpen]);

  const toCard = (r: VipResourceRow): CardProps => {
    const isBBS = r.title === "互助专区";
    const isVpn = r.title.includes("VPN") || r.title.includes("V2PN") || r.title.includes("网络加速");
    const isGame = r.title === "游戏加速";
    const title = isBBS ? "互助专区" : isVpn ? "网络加速" : r.title;
    const href = isBBS || isVpn || isGame ? undefined : r.url ?? undefined;
    const base = isBBS
      ? () => (canInteract ? setForumOpen(true) : requireAuth())
      : isGame
        ? () => setGameOpen(true)
        : href
          ? () => window.open(href, "_blank", "noopener,noreferrer")
          : undefined;
    const ckey = "vip_" + (isBBS ? "bbs" : isVpn ? "accelerate" : isGame ? "game" : (r.icon || "card").toLowerCase());
    return {
      icon: ICON_MAP[r.icon] ?? Rocket,
      title,
      subtitle: SUBTITLE_MAP[title] ?? "精选服务",
      imgUrl: VIP_ICON_IMAGES[r.id] ?? VIP_ICON_IMAGES[title],
      url: href,
      badge: isBBS ? hasUnread : undefined,
      onClick: () => { track(ckey, title, "service"); base?.(); },
    };
  };

  const primary = rows.filter((r) => r.category === "primary").map(toCard);
  const secondary = rows.filter((r) => r.category === "secondary").map(toCard);

  return (
    <div className="min-h-screen relative">
      <SEO
        title="JoyRx"
        description="尊享节点 · 独享账号 · 极速体验"
        path={location.pathname}
        noindex
      />
      <ParticleBackground />

      <main className="relative z-10 px-4 pt-5 pb-8 sm:py-8 flex flex-col items-center min-h-screen">
        <div className="w-full max-w-2xl flex items-center justify-end mb-6">
          <UserNav />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold mb-2"><span className="bg-gradient-to-r from-primary from-10% to-accent to-90% bg-clip-text text-transparent [filter:drop-shadow(0_0_12px_hsl(var(--glow-primary)/0.45))]">全球数字服务</span></h1>
          <p className="text-muted-foreground text-base max-w-md mx-auto">
            尊享节点 · 独享账号 · 极速体验
          </p>
        </motion.div>

        {(noticeText || isAdmin) && (
        <div className="w-full max-w-2xl flex flex-col gap-4 mb-6">
          {/* 滚动公告：数据库有文案时才显示，清空即关闭 */}
          {noticeText && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden rounded-2xl border border-amber-300/25 bg-amber-400/[0.07] py-2.5"
          >
            <style>{`@keyframes dustanNoticeScroll { to { transform: translateX(-100%); } }`}</style>
            <div
              className="whitespace-nowrap"
              style={{ display: "inline-block", paddingLeft: "100%", animation: "dustanNoticeScroll 26s linear infinite" }}
            >
              <span className="text-xs text-amber-100/90">{/^\p{Extended_Pictographic}/u.test(noticeText) ? noticeText : `${NOTICE_ICON} ${noticeText}`}</span>
            </div>
          </motion.div>
          )}
          {isAdmin && !editingNotice && (
            <div className="flex justify-end -mt-2">
              <button
                type="button"
                onClick={() => {
                  setNoticeDraft(noticeText);
                  setEditingNotice(true);
                }}
                className="text-[11px] text-amber-200/70 hover:text-amber-200 underline underline-offset-2"
              >
                编辑公告
              </button>
            </div>
          )}
          {isAdmin && editingNotice && (
            <div className="rounded-2xl border border-amber-300/25 bg-zinc-900/80 p-3 space-y-2">
              <textarea
                rows={3}
                value={noticeDraft}
                onChange={(e) => setNoticeDraft(e.target.value)}
                placeholder="输入滚动公告文字"
                className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-white text-xs outline-none focus:border-accent resize-none"
              />
              <div className="flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setEditingNotice(false)}
                  className="px-4 py-1.5 rounded-lg bg-secondary/40 hover:bg-secondary/70 text-zinc-300 text-xs border border-border/50"
                >
                  取消
                </button>
                <button
                  type="button"
                  onClick={() => void saveNotice()}
                  disabled={savingNotice}
                  className="px-4 py-1.5 rounded-lg bg-accent text-accent-foreground text-xs font-semibold hover:opacity-90 disabled:opacity-50"
                >
                  {savingNotice ? "保存中…" : "保存生效"}
                </button>
              </div>
            </div>
          )}
        </div>
        )}

        <div className="w-full max-w-2xl grid grid-cols-2 gap-4 mb-6">
          {primary.map((c, i) => (
            c.title === "网络加速" ? (
              <Link to="/accelerate" className="block" key={i}>
                <VipResourceCard {...c} delay={0} />
              </Link>
            ) : (
              <VipResourceCard key={i} {...c} delay={0} />
            )
          ))}
          {secondary.map((c, i) => (
            <VipResourceCard key={i} {...c} delay={0} />
          ))}
        </div>

        <div className="w-full max-w-2xl">
          <div
            onClick={() => { track("vip_tutorials", "教程与帮助", "service"); navigate("/tutorials"); }}
            className="bg-transparent rounded-xl py-4 px-20 cursor-pointer touch-manipulation select-none active:scale-[0.98] active:opacity-90 relative overflow-hidden transition-colors duration-300 border border-glass-border/40 hover:border-primary/40 group"
          >
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <BookOpen className="w-10 h-10 text-primary" />
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg whitespace-nowrap">
                <span className="gradient-text glow-text">教程与帮助</span>
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                从注册到使用，一步一步教您上手
              </p>
            </div>
            <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
          <div
            onClick={() => { track("vip_google_tutorial", "谷歌安装教程", "service"); navigate("/google-tutorial"); }}
            className="mt-4 bg-transparent rounded-xl py-4 px-20 cursor-pointer touch-manipulation select-none active:scale-[0.98] active:opacity-90 relative overflow-hidden transition-colors duration-300 border border-glass-border/40 hover:border-primary/40 group"
          >
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <Globe className="w-10 h-10 text-primary" />
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg whitespace-nowrap">
                <span className="gradient-text glow-text">谷歌安装教程</span>
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                各品牌安装方法与账号注册
              </p>
            </div>
            <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
        </div>

        <SiteFooter />
      </main>

      <UnlockForum open={forumOpen} onOpenChange={setForumOpen} />
      <GameAccelerateModal open={gameOpen} onOpenChange={setGameOpen} />
      <AuthGateModal open={authOpen} onOpenChange={setAuthOpen} />
    </div>
  );
};

export default Vip;
