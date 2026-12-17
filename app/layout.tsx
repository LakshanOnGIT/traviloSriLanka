// The <html> document is rendered by app/[locale]/layout.tsx (one per language) and by
// app/not-found.tsx; this root layout only passes the page through.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
