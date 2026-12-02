import { useState } from "react";
import { siteConfig } from "../content/siteConfig.js";

/** College logo with a graceful monogram fallback if the image file is missing. */
export default function Logo({ size = 44, className = "" }) {
  const { logo } = siteConfig;
  const [failed, setFailed] = useState(false);
  const style = { width: size, height: size };
  return (
    <span className={`logo ${className}`} style={style}>
      {!failed && logo.src ? (
        <img src={logo.src} alt={logo.alt} width={size} height={size} onError={() => setFailed(true)} />
      ) : (
        <span className="logo__mono" role="img" aria-label={logo.alt} style={{ fontSize: size * 0.3 }}>
          {logo.monogram}
        </span>
      )}
    </span>
  );
}
