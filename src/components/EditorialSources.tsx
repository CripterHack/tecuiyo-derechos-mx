import type { EditorialReview } from "@/data/editorialReviews";

export function EditorialSources({ review }: { review: EditorialReview }) {
  return (
    <section aria-label="Trazabilidad editorial" className="space-y-2 border-t pt-3 text-sm">
      <p className="font-medium">Contraste editorial de fuentes: <time dateTime={review.reviewedAt}>{review.reviewedAt}</time></p>
      <p className="text-muted-foreground">{review.scope}</p>
      <ul className="space-y-1">
        {review.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-primary underline">{source.label}</a></li>)}
      </ul>
      {review.updates?.map(update => (
        <div key={update.scope} className="space-y-1">
          <p className="font-medium">Contraste puntual: <time dateTime={update.reviewedAt}>{update.reviewedAt}</time></p>
          <p className="text-muted-foreground">{update.scope}</p>
          <ul className="space-y-1">
            {update.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-primary underline">{source.label}</a></li>)}
          </ul>
        </div>
      ))}
      <p className="text-xs text-muted-foreground">La fecha se refiere al contraste del alcance descrito, no acredita una revisión jurídica profesional de toda la página.</p>
    </section>
  );
}
