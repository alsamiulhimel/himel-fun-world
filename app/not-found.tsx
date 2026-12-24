import Link from "next/link";

export default function NotFound() {
  return <main className="simple-page"><section className="empty-state"><span>🔍</span><h1>404</h1><p>Page not found · পৃষ্ঠাটি পাওয়া যায়নি</p><Link className="button" href="/">Go home · হোম</Link></section></main>;
}
