"use client";
import { useEffect, useId, useState } from "react";
import { buildVietQR, type VietQRInput } from "../lib/vietqr";
import "./styles.css";
export function VietQR({
  size = 192,
  className = "",
  ...input
}: VietQRInput & { size?: number; className?: string }) {
  let payload = "",
    error = "";
  try {
    payload = buildVietQR(input);
  } catch (e) {
    error = e instanceof Error ? e.message : "Invalid transfer details";
  }
  const id = useId();
  const [image, setImage] = useState({
    payload: "",
    svg: "",
    png: "",
    error: "",
  });
  useEffect(() => {
    let active = true;
    if (payload)
      import("qrcode")
        .then(async ({ default: qr }) => {
          const opts = {
            margin: 4,
            width: Math.max(240, size),
            errorCorrectionLevel: "M" as const,
          };
          const [svg, png] = await Promise.all([
            qr.toString(payload, { ...opts, type: "svg" }),
            qr.toDataURL(payload, opts),
          ]);
          if (active)
            setImage({
              payload,
              svg:
                "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
              png,
              error: "",
            });
        })
        .catch(() => {
          if (active)
            setImage({
              payload,
              svg: "",
              png: "",
              error: "Cannot render QR code.",
            });
        });
    return () => {
      active = false;
    };
  }, [payload, size]);
  const current = payload && image.payload === payload;
  return (
    <figure className={"vn-qr " + className} aria-labelledby={id}>
      <figcaption id={id}>VietQR</figcaption>
      {error ? (
        <small role="alert">{error}</small>
      ) : current && image.svg ? (
        <>
          <picture>
            <img
              width={size}
              height={size}
              src={image.svg}
              alt="Bank transfer payment instructions"
            />
          </picture>
          <div>
            <a download="vietqr.png" href={image.png}>
              Download PNG
            </a>
            <a download="vietqr.svg" href={image.svg}>
              SVG
            </a>
          </div>
        </>
      ) : (
        <span role="status">{(current && image.error) || "Generating…"}</span>
      )}
    </figure>
  );
}
