"use client";

import { useState } from "react";
import { Noto_Nastaliq_Urdu } from "next/font/google";
import { books } from "@/data/books";

const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: "400",
  display: "swap",
});

export default function PrintPage() {
  const [selectedId, setSelectedId] = useState(books[0].id);

  const book = books.find((item) => item.id === selectedId);

  async function handlePrint() {
    await document.fonts.ready;

    const previousTitle = document.title;

    document.title = book.id;

    window.print();

    document.title = previousTitle;
  }

  return (
    <div className={`${nastaliq.className} print-page`} dir="rtl">

      <div className="print-controls">
        <label htmlFor="book-select">
          کتاب منتخب کریں
        </label>

        <select
          id="book-select"
          value={selectedId}
          onChange={(event) => setSelectedId(event.target.value)}
        >
          {books.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title}
            </option>
          ))}
        </select>

        <button type="button" onClick={handlePrint}>
          پی ڈی ایف محفوظ کریں
        </button>
      </div>

      <main className="print-document">

        <section className="print-cover">
          <div className="cover-border">

            <p className="brand">ورق</p>

            <div>
              <p className="category">{book.category}</p>

              <h1>{book.title}</h1>

              <div className="ornament">◆</div>

              <h2>{book.author}</h2>
            </div>

            <div>
              <p className="year">
                {new Intl.NumberFormat("ur-PK-u-nu-arabext", {
                  useGrouping: false,
                }).format(book.year)}
              </p>

              <p className="publisher">
                ورق — اردو ڈیجیٹل کتب خانہ
              </p>
            </div>

          </div>
        </section>

        <section className="print-content">
          <h2>کتاب کا تعارف</h2>

          <p>{book.description}</p>

          <div className="ornament">◆</div>

          <h2>فہرست</h2>

          <ol>
            {book.chapters.map((chapter) => (
              <li key={chapter.id}>
                {chapter.title}
              </li>
            ))}
          </ol>

          <p className="demo-note">
            یہ کتاب ایک فرضی مصنفہ کے نام سے تیار کردہ
            نمونۂ مطالعہ ہے۔
          </p>
        </section>

        {book.chapters.map((chapter) => (
          <section
            className="print-content"
            key={chapter.id}
          >
            <p className="chapter-book">
              {book.title}
            </p>

            <h2>{chapter.title}</h2>

            <div className="ornament">◆</div>

            <p
              className={
                book.category === "نثر"
                  ? "prose"
                  : "poetry"
              }
            >
              {chapter.content}
            </p>

            <footer>{book.author}</footer>
          </section>
        ))}

      </main>

      <style jsx>{`
        .print-page {
          background: #d9cfc0;
          min-height: 100vh;
          padding: 30px 16px;
          color: #1c1917;
          line-height: 2.8;
        }

        .print-controls {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
          margin-bottom: 35px;
        }

        select,
        button {
          font: inherit;
          padding: 8px 24px;
          border-radius: 8px;
          border: 1px solid #b49a65;
          cursor: pointer;
        }

        select {
          background: #ffffff;
          color: #1c1917;
        }

        button {
          background: #641f32;
          color: #ffffff;
        }

        button:hover {
          background: #451421;
        }

        .print-document {
          width: min(100%, 794px);
          margin: 0 auto;
          display: block;
        }

        .print-cover,
        .print-content {
          background: #ffffff;
          min-height: 1050px;
          margin-bottom: 30px;
          padding: 60px;
          box-sizing: border-box;
        }

        .print-cover {
          background: #f5f0e6;
          padding: 30px;
        }

        .cover-border {
          min-height: 990px;
          border: 3px double #b49a65;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: center;
          text-align: center;
          padding: 50px 24px;
          box-sizing: border-box;
        }

        .brand {
          font-size: 38px;
          color: #641f32;
        }

        h1 {
          font-size: clamp(36px, 6vw, 64px);
          color: #641f32;
          font-weight: 400;
          line-height: 2.4;
          margin: 20px 0;
        }

        h2 {
          color: #641f32;
          font-size: 30px;
          font-weight: 400;
          line-height: 2.6;
          text-align: center;
          margin-bottom: 30px;
        }

        .category,
        .publisher,
        .year {
          font-size: 18px;
        }

        .ornament {
          color: #b49a65;
          font-family: serif;
          font-size: 20px;
          text-align: center;
          margin: 24px 0;
        }

        .print-content p {
          font-size: 19px;
          line-height: 3;
        }

        .print-content ol {
          padding-inline-start: 35px;
          font-size: 19px;
        }

        .chapter-book {
          color: #641f32;
          text-align: center;
          margin-bottom: 40px;
        }

        .poetry {
          white-space: pre-wrap;
          text-align: center;
        }

        .prose {
          white-space: pre-wrap;
          text-align: right;
        }

        .print-content .demo-note {
          margin-top: 55px;
          font-size: 15px;
          color: #665b52;
        }

        footer {
          margin-top: 80px;
          text-align: center;
          color: #641f32;
          font-size: 18px;
        }

        @media screen and (max-width: 600px) {
          .print-content {
            padding: 30px 20px;
          }

          .print-cover {
            padding: 15px;
          }

          .cover-border {
            padding: 35px 12px;
          }
        }

        @media print {
          @page {
            size: A4;
            margin: 15mm;
          }

          .print-controls {
            display: none;
          }

          .print-page {
            background: white;
            padding: 0;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }

          .print-document {
            width: 100%;
            margin: 0;
          }

          .print-cover,
          .print-content {
            min-height: auto;
            margin: 0;
            padding: 12mm;
            break-after: page;
          }

          .print-cover {
            padding: 5mm;
          }

          .cover-border {
            min-height: 252mm;
            padding: 15mm 8mm;
          }

          .print-content:last-child {
            break-after: auto;
          }

          h1 {
            font-size: 48px;
          }

          h2 {
            break-after: avoid;
          }

          .print-content p {
            orphans: 2;
            widows: 2;
          }
        }
      `}</style>
    </div>
  );
}