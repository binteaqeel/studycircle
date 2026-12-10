import { useState } from 'react';

interface AvatarProps {
  src?: string;
  name: string;
  initials: string;
  bgColor: string;
  textColor: string;
  sizeClass?: string;
  textSizeClass?: string;
}

export function Avatar({
  src,
  name,
  initials,
  bgColor,
  textColor,
  sizeClass = 'w-12 h-12',
  textSizeClass = 'text-sm',
}: AvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (src && !imgFailed) {
    return (
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${sizeClass} rounded-full object-cover shrink-0 border border-[#E3E5DC]`}
      />
    );
  }

  return (
    <div
      aria-label={name}
      style={{ backgroundColor: bgColor, color: textColor }}
      className={`${sizeClass} rounded-full shrink-0 flex items-center justify-center font-semibold ${textSizeClass} border border-[#D8DDD4] select-none`}
    >
      {initials}
    </div>
  );
}
