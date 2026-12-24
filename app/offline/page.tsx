import type { Metadata } from "next";
import { OfflineNotice } from "@/components/offline-notice";

export const metadata: Metadata = {
  title: "Offline · Himel Fun World",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return <OfflineNotice />;
}
