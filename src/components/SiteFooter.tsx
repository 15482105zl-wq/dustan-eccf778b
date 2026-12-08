import { Download } from "lucide-react";

const APP_DOWNLOAD_URL = "https://wwwa.qyshare.com:2083/s/x1zmki";

const SiteFooter = () => {
  const year = new Date().getFullYear();
  return (
    <footer
      className="mt-6 mb-2 text-center text-xs text-muted-foreground"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={APP_DOWNLOAD_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-accent/40 text-accent hover:bg-accent/10 transition-colors mb-3"
      >
        <Download className="w-3.5 h-3.5" />
        下载官方APP
      </a>
      <br />
      © 2020 - {year} JoyRx · 用心运营每一天
      <br />
      All Rights Reserved.
    </footer>
  );
};

export default SiteFooter;
