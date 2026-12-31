import YouTubeCarousel from "@/components/YouTubeCarousel";

type YouTubeEmbedProps = {
  url: string;
  title?: string;
  autoplay?: boolean;
  muted?: boolean;
  controls?: boolean;
};

export default function YouTubeEmbed({ url, title, autoplay, muted, controls }: YouTubeEmbedProps) {
  return (
    <YouTubeCarousel
      label="Video"
      videos={[{ url, title, autoplay, muted, controls }]}
    />
  );
}
