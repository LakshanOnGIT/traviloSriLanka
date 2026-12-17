// GET /api/social/tonight?date=YYYY-MM-DD → 1080×1920 PNG "Tonight" Instagram story.
import { ImageResponse } from 'next/og';
import { colomboToday } from '@/lib/parties/schedule';
import { TonightStory } from '@/lib/social/render';
import { mondayOf, weekLineup } from '@/lib/social/week';

export const runtime = 'edge';
export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const logo = await fetch(new URL('../../../../public/images/travilo-logo.png', import.meta.url)).then((r) => r.arrayBuffer());
  const asked = new URL(req.url).searchParams.get('date') ?? '';
  const date = /^\d{4}-\d{2}-\d{2}$/.test(asked) ? asked : colomboToday().date;
  const day = weekLineup(mondayOf(date)).find((d) => d.date === date)!;

  return new ImageResponse(<TonightStory day={day} logo={logo} />, {
    width: 1080,
    height: 1920,
    headers: { 'Cache-Control': 'public, max-age=3600', 'Content-Disposition': `inline; filename="travilo-tonight-${date}.png"` },
  });
}
