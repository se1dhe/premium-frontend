// Небольшой клиентский детектор платформы.
// В проде это должен подтверждать backend, но для UI превью такой логики достаточно.
export function detectPlatform(url: string): string {
  const value = url.toLowerCase();

  if (value.includes("youtube.com") || value.includes("youtu.be")) return "YouTube";
  if (value.includes("tiktok.com")) return "TikTok";
  if (value.includes("instagram.com")) return "Instagram";
  if (value.includes("facebook.com") || value.includes("fb.watch")) return "Facebook";
  if (value.includes("twitter.com") || value.includes("x.com")) return "X";
  if (value.includes("twitch.tv")) return "Twitch";
  if (value.includes("vimeo.com")) return "Vimeo";
  if (value.includes("soundcloud.com")) return "SoundCloud";

  return "Unknown";
}

export function detectKind(url: string): "video" | "audio" {
  const value = url.toLowerCase();
  return value.includes("soundcloud") || value.includes("podcast") || value.includes("audio")
    ? "audio"
    : "video";
}
