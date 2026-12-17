// GET /api/social/week?monday=YYYY-MM-DD&slide=0..8 → 1080×1350 PNG for the weekly Instagram carousel.
// Slide 0 is the cover, 1–7 Monday to Sunday, 8 how to book.
import { ImageResponse } from 'next/og';
import { CoverSlide, CtaSlide, DaySlide } from '@/lib/social/render';
import { mondayOf, thisMonday, weekLineup } from '@/lib/social/week';

export const runtime = 'edge';
export const dynamic = 'force-dynamic';

const DATE = /^\d{4}-\d{2}-\d{2}$/;

export async function GET(req: Request) {
  const logo = await fetch(new URL('../../../../public/images/travilo-logo.png', import.meta.url)).then((r) => r.arrayBuffer());
  const q = new URL(req.url).searchParams;
  const asked = q.get('monday') ?? '';
  const monday = DATE.test(asked) ? mondayOf(asked) : thisMonday();
  const slide = Math.min(8, Math.max(0, Number.parseInt(q.get('slide') ?? '0', 10) || 0));
  const days = weekLineup(monday);
  const page = `${slide + 1} / 9`;

  const body = slide === 0 ? <CoverSlide monday={monday} days={days} logo={logo} /> : slide === 8 ? <CtaSlide page={page} logo={logo} /> : <DaySlide day={days[slide - 1]} page={page} logo={logo} />;

  return new ImageResponse(body, {
    width: 1080,
    height: 1350,
    headers: { 'Cache-Control': 'public, max-age=3600', 'Content-Disposition': `inline; filename="travilo-week-${monday}-${slide + 1}.png"` },
  });
}
