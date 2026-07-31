import React from 'react';

interface QRCodeImageProps {
  className?: string;
  size?: number;
  value?: string;
}

export const QRCodeImage: React.FC<QRCodeImageProps> = ({
  className = "w-full h-full object-contain",
  size = 300,
  value
}) => {
  const targetUrl = value || (typeof window !== 'undefined' ? window.location.href : 'https://ais-dev-s5dbg3qcajjjh75gg7nuil-290106803683.asia-southeast1.run.app');
  
  // High contrast pitch-black (#000000) on white (#ffffff) QR code API
  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&color=000000&bgcolor=ffffff&margin=1&data=${encodeURIComponent(targetUrl)}`;

  // Fallback Google Chart QR code API if secondary
  const fallbackUrl = `https://chart.googleapis.com/chart?cht=qr&chs=${size}x${size}&chl=${encodeURIComponent(targetUrl)}&choe=UTF-8`;

  return (
    <img
      src={qrApiUrl}
      alt="High contrast QR code to leave a wish"
      className={`${className} filter contrast-125`}
      onError={(e) => {
        (e.target as HTMLImageElement).src = fallbackUrl;
      }}
    />
  );
};
