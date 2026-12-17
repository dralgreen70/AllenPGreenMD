import Image from "next/image"
import Link from "next/link"
import { BookBuyLink } from "@/components/book-buy-link"
import { BOOK, BOOK_COVER_LARGE, KINDLE } from "@/lib/book"

export function BookFeature() {
  return (
    <section className="site-section book-feature" aria-labelledby="book-feature-heading">
      <div className="site-container">
        <div className="book-feature-grid">
          <Image
            src={BOOK_COVER_LARGE.src}
            alt={BOOK_COVER_LARGE.alt}
            width={BOOK_COVER_LARGE.width}
            height={BOOK_COVER_LARGE.height}
            sizes="160px"
            className="book-feature-cover"
          />
          <div>
            <div className="section-label-line">
              <span className="label-text">The Book</span>
            </div>
            <h2 className="h-lg" id="book-feature-heading">
              Old Blood,{" "}
              <span className="serif-italic accent-text">New Life</span>
            </h2>
            <p className="book-feature-subtitle">{BOOK.subtitle}</p>
            <p className="body-lg">
              A history of what medicine has believed about blood, from
              bloodletting to therapeutic plasma exchange, and an account of
              where the evidence stands now. By {BOOK.authors}.
            </p>
            <p className="book-feature-meta">
              {BOOK.format} ${BOOK.price} &middot; {KINDLE.format} ${KINDLE.price}
            </p>
            <div className="book-buy">
              <Link href="/book" className="btn btn-outline">
                About the book <span className="arrow">&rarr;</span>
              </Link>
              <BookBuyLink placement="home-book">
                Buy the paperback <span className="arrow">&rarr;</span>
              </BookBuyLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
