import { NextResponse } from 'next/server';
import { BUSINESS_INFO, INSTAGRAM_POSTS, InstagramPost } from '@/lib/cafe-data';

interface GraphMediaItem {
  id: string;
  caption?: string;
  media_type?: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
  timestamp?: string;
  like_count?: number;
  comments_count?: number;
}

function formatRelativeDate(iso?: string): string {
  if (!iso) return 'Recently';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Recently';
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;

  if (token && token.trim().length > 10) {
    try {
      const fields =
        'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,like_count,comments_count';
      const res = await fetch(
        `https://graph.instagram.com/me/media?fields=${fields}&limit=6&access_token=${encodeURIComponent(token)}`,
        { next: { revalidate: 1800 } }
      );
      if (res.ok) {
        const payload = (await res.json()) as { data?: GraphMediaItem[] };
        const livePosts: InstagramPost[] = (payload.data ?? [])
          .filter((item) => item.media_url || item.thumbnail_url)
          .slice(0, 6)
          .map((item) => ({
            id: item.id,
            image: item.media_type === 'VIDEO' ? item.thumbnail_url ?? item.media_url ?? '' : item.media_url ?? '',
            alt: (item.caption ?? 'Candies Cafe Bandra Instagram post').slice(0, 120),
            caption: item.caption ?? 'Fresh from the Candies counter in Bandra West.',
            likes: item.like_count ? item.like_count.toLocaleString('en-IN') : '1.2K',
            comments: item.comments_count ? String(item.comments_count) : '42',
            timestamp: formatRelativeDate(item.timestamp),
            permalink: item.permalink ?? BUSINESS_INFO.instagramUrl,
            tag: item.media_type === 'VIDEO' ? 'REEL' : 'POST',
          }));

        if (livePosts.length > 0) {
          return NextResponse.json({
            source: 'live',
            handle: BUSINESS_INFO.instagramHandle,
            profileUrl: BUSINESS_INFO.instagramUrl,
            posts: livePosts,
          });
        }
      }
    } catch {
      // Fall through cleanly to curated @candiescafe feed
    }
  }

  return NextResponse.json({
    source: 'curated',
    handle: BUSINESS_INFO.instagramHandle,
    profileUrl: BUSINESS_INFO.instagramUrl,
    posts: INSTAGRAM_POSTS,
  });
}
