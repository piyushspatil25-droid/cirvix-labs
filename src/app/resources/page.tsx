import { notFound } from "next/navigation";

/**
 * Resources remains hidden from public navigation until approved technical articles
 * or downloadable engineering documentation are ready.
 */
export default function ResourcesPage() {
  notFound();
}
