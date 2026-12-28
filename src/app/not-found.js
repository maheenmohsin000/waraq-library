import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found">
      <section className="not-found-content">
        <BookOpen
          size={64}
          strokeWidth={1.2}
          aria-hidden="true"
        />

        <h1>۴۰۴</h1>

        <h2>یہ ورق نہیں ملا</h2>

        <p>
          جس صفحے کی آپ کو تلاش ہے وہ موجود نہیں
          یا کسی دوسری جگہ منتقل ہو چکا ہے۔
        </p>

        <Link href="/" className="primary-btn">
          مرکزی صفحے پر واپس جائیں
        </Link>
      </section>
    </main>
  );
}