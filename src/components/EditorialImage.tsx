import { useState } from 'react';
import { Layers } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative w-full overflow-hidden bg-[#DDE5DE] border border-[#163828]/25 ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-center block"
            loading="eager"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#E4EBE4] to-[#C8D6CA] text-[#163828]">
            <Layers className="w-7 h-7 stroke-[1.5] mb-3 opacity-80" aria-hidden="true" />
            <p className="font-display text-lg text-[#163828] max-w-xs">{alt}</p>
          </div>
        )}
      </div>
      {caption ? (
        <figcaption className="mt-2.5 text-[12px] leading-relaxed text-[#3E5247] tracking-[0.01em]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
