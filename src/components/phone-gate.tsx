import { useEffect, useState, type ReactNode } from "react";
import { Smartphone, Heart } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { isPhoneDevice } from "./phone-access";

export function PhoneGate({ children }: { children: ReactNode }) {
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [pageUrl, setPageUrl] = useState("");
  useEffect(() => {
    setPageUrl(window.location.href);
    const check = () => setAllowed(isPhoneDevice(navigator.userAgent, window.screen.width, window.screen.height, navigator.maxTouchPoints));
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  if (allowed === null) return <div className="min-h-svh bg-candy" />;
  if (allowed) return children;
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-7 bg-candy px-6 text-center text-ink">
      <div className="relative">
        <Smartphone className="h-28 w-28 text-ink" strokeWidth={1.5} />
        <Heart className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 fill-heart text-heart" />
      </div>
      <h1 className="max-w-md font-pixel text-lg leading-loose">A little surprise.<br />Just for your phone.</h1>
      {pageUrl && (
        <div className="phone-qr bg-paper p-4" aria-label="QR code for this page">
          <QRCodeSVG value={pageUrl} size={192} level="M" marginSize={4} title="Open this page on your phone" />
        </div>
      )}
      <p className="max-w-sm font-vt text-2xl">Open this link on your phone ♡</p>
    </div>
  );
}
