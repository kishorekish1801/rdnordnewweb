import { MessageSquare } from 'lucide-react'
export type Review = {
  id: string
  rating: number
  text: string
  date: string
  verifiedPurchase: boolean
}
export function Reviews({ reviews, sv }: { reviews: Review[]; sv: boolean }) {
  const confirmed = reviews.filter((r) => r.verifiedPurchase)
  return (
    <section className="border-t py-9">
      <h2 className="font-serif text-3xl">
        {sv ? 'Kundrecensioner' : 'Customer reviews'}
      </h2>
      {confirmed.length > 0 ? (
        <>
          <p className="mt-4">
            {(
              confirmed.reduce((s, r) => s + r.rating, 0) / confirmed.length
            ).toFixed(1)}{' '}
            / 5
          </p>
          {[5, 4, 3, 2, 1].map((n) => (
            <p key={n}>
              {n} ★ · {confirmed.filter((r) => r.rating === n).length}
            </p>
          ))}
        </>
      ) : null}
      {reviews.length ? (
        reviews.map((r) => (
          <article key={r.id} className="mt-4 border-t py-3">
            <strong>{r.rating} / 5</strong> ·{' '}
            <time dateTime={r.date}>{r.date}</time>
            {r.verifiedPurchase && (
              <span> · {sv ? 'Verifierat köp' : 'Verified purchase'}</span>
            )}
            <p>{r.text}</p>
          </article>
        ))
      ) : (
        <div className="mt-4 flex items-start gap-3 rounded-xl border bg-card p-5">
          <MessageSquare size={20} className="text-primary" />
          <div>
            <p>{sv ? 'Inga recensioner ännu.' : 'No reviews yet.'}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {sv
                ? 'Bli först med att dela din upplevelse när recensioner öppnar.'
                : 'Be the first to share your experience when reviews open.'}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
