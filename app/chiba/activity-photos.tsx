import Image from "next/image";
import { CONSENT_PENDING_LABEL, consentConfirmed, shownActivityPhotos } from "./story-photos";

export function ActivityPhotos() {
  if (shownActivityPhotos.length === 0) return null;

  return (
    <div className="chiba-activity-photos" id="activity-photos">
      <h3 className="chiba-visit-heading">写真で見る、同友会の活動</h3>
      <ul className="chiba-activity-grid">
        {shownActivityPhotos.map((photo) => (
          <li className="chiba-photo-card" key={photo.src}>
            <figure>
              <div className="chiba-photo-frame">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 740px) 90vw, 28vw"
                  style={{ objectFit: photo.allowCrop ? "cover" : "contain" }}
                />
              </div>
              <figcaption className="chiba-activity-caption">
                {!consentConfirmed(photo) && <span className="tag">{CONSENT_PENDING_LABEL}</span>}
                <h4>{photo.label}</h4>
                <p>{photo.description}</p>
                <p className="chiba-source">
                  {photo.credit}
                  {photo.sourceUrl && <> · <a className="chiba-text-link" href={photo.sourceUrl}>元の記事を読む</a></>}
                </p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
