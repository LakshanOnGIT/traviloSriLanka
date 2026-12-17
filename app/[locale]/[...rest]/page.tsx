import { notFound } from 'next/navigation';

// Any address no page matches, in any language: show that language's 404 page.
export default function CatchAll() {
  notFound();
}
