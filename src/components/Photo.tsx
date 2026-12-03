import manifest from "@/data/imageManifest.json";

type Props = {
  /** A photo name from /photos (e.g. "classroom"), a path like "/images/x.jpg", or a full URL (Google Drive uploads) */
  src: string;
  alt: string;
  className?: string;
  /** Tell the browser how wide the photo is shown, so phones download the small version */
  sizes?: string;
  /** Set true only for the first big photo on a page (hero) */
  priority?: boolean;
};

const m = manifest as Record<string, { w: number; h: number }>;

/** Google Drive image links (lh3.googleusercontent.com/d/ID) accept a size suffix like "=w800" */
const isDrive = (s: string) => /^https:\/\/lh3\.googleusercontent\.com\/d\//.test(s);

/** Turns any Google Drive share link into a direct image link */
export function normalizeImageUrl(src: string): string {
  const s = src.trim();
  const drive = s.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{20,})/);
  if (drive) return `https://lh3.googleusercontent.com/d/${drive[1]}`;
  return s;
}

export function photoUrl(src: string, size: "sm" | "lg" = "lg"): string {
  const s = normalizeImageUrl(src);
  if (m[s]) return `/images/${s}${size === "sm" ? "-sm" : ""}.webp`;
  if (isDrive(s)) return `${s.replace(/=w\d+$/, "")}=w${size === "sm" ? 800 : 1600}`;
  return s;
}

export default function Photo({ src, alt, className, sizes = "100vw", priority = false }: Props) {
  const s = normalizeImageUrl(src);
  const local = m[s];

  if (local || isDrive(s)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photoUrl(s, "lg")}
        srcSet={`${photoUrl(s, "sm")} 800w, ${photoUrl(s, "lg")} 1600w`}
        sizes={sizes}
        width={local?.w}
        height={local?.h}
        alt={alt}
        className={className}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
      />
    );
  }

  // eslint-disable-next-line @next/next/no-img-element
  return <img src={s} alt={alt} className={className} loading={priority ? "eager" : "lazy"} decoding="async" />;
}
