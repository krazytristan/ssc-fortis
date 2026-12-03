import { useEffect, useState } from "react";
import { FaCookieBite } from "react-icons/fa";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("ssc_cookie_consent");
    if (!accepted) setVisible(true);
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("ssc_cookie_consent", "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 md:left-1/2 md:-translate-x-1/2 z-[999]
                    bg-navy/95 backdrop-blur-xl border border-gold/30 text-ivory
                    p-5 rounded-2xl shadow-editorial max-w-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <span className="text-yellow text-lg mt-0.5 shrink-0">
          <FaCookieBite />
        </span>
        <p className="text-xs sm:text-sm text-ivory/85 leading-relaxed">
          This website uses cookies to improve user experience and comply with the
          Data Privacy Act of 2012.
        </p>
      </div>

      <button
        onClick={acceptCookies}
        className="shrink-0 bg-yellow hover:bg-ivory text-crimson px-5 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider transition shadow-sm"
      >
        Accept Cookies
      </button>
    </div>
  );
}
