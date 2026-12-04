"use client";

import { useState } from "react";
import { branchStories } from "./branch-stories-data";
import { CONSENT_PENDING_LABEL, consentConfirmed, shownStoryPhotos, storyPhotoById } from "./story-photos";
import Image from "next/image";

const branches = Array.from(new Set(branchStories.map((story) => story.branch)));
const groups = [
  { key: "実践", label: "会員の実話" },
  { key: "資料", label: "支部の歩み" },
];

export function BranchStories({ eventsUrl }: { eventsUrl: string }) {
  const [branch, setBranch] = useState("");
  const [shareMessage, setShareMessage] = useState({ id: "", text: "" });
  const visible = branchStories.filter((story) => !branch || story.branch === branch);

  async function copyStoryLink(id: string) {
    const url = new URL(window.location.pathname, window.location.origin);
    url.hash = id;
    try {
      await navigator.clipboard.writeText(url.href);
      setShareMessage({ id, text: "リンクをコピーしました。" });
    } catch {
      setShareMessage({ id, text: "「記事へのリンク」を長押しするか、右クリックしてコピーできます。" });
    }
  }

  return (
    <div>
      <div className="chiba-filter">
        <label htmlFor="chiba-branch">支部で絞る</label>
        <select id="chiba-branch" value={branch} onChange={(event) => setBranch(event.target.value)}>
          <option value="">掲載記事すべて</option>
          {branches.map((name) => <option key={name} value={name}>{name}支部</option>)}
        </select>
        <span role="status">{visible.length}件</span>
      </div>
      {branch && (
        <p className="chiba-branch-next">
          <strong>{branch}支部に興味を持ったら</strong>
          <span>公式の行事一覧で「{branch}支部」と書かれた回を探せます。</span>
          <a className="chiba-text-link" href={eventsUrl}>公式の行事一覧を開く</a>
          <a className="chiba-text-link" href="/chiba/first/">初参加の流れを見る</a>
        </p>
      )}
      {groups.map(({ key, label }) => {
        const stories = visible.filter((story) => story.section === key);
        if (!stories.length) return null;

        return (
          <section className="chiba-story-group" key={key} aria-label={label}>
            <h3>{label}</h3>
            <ul className="chiba-stories">
              {stories.map((story) => {
                const photo = storyPhotoById(story.id);
                const photoFigure = photo && (
                  <figure className="chiba-photo-card">
                    <div className="chiba-photo-frame">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        unoptimized
                        sizes="(max-width: 740px) 90vw, 42vw"
                        style={{ objectFit: photo.allowCrop ? "cover" : "contain", objectPosition: photo.position }}
                      />
                    </div>
                    <figcaption>
                      {!consentConfirmed(photo) && <span className="tag">{CONSENT_PENDING_LABEL}</span>}
                      {photo.takenOn && <>撮影日 <time dateTime={photo.takenOn}>{photo.takenOn}</time> · </>}
                      {photo.label}
                      <small>{photo.credit}</small>
                      {photo.sourceUrl && <a className="chiba-text-link" href={photo.sourceUrl}>写真の出典を見る</a>}
                    </figcaption>
                  </figure>
                );
                return (
                  <li className="chiba-story" key={story.id} id={story.id}>
                    {key === "実践" && photoFigure}
                    <p className="chiba-kicker">{story.branch}支部 · {story.type}</p>
                    <h4>{story.title}</h4>
                    <p>{story.summary}</p>
                    <p className="chiba-source">{story.publisher} · 記事公開：<time dateTime={story.published}>{story.published}</time></p>
                    {key === "資料" && photoFigure}
                    <div className="chiba-story-actions">
                      <a className="chiba-text-link" href={story.url} aria-label={`元の記事を読む — ${story.title}`}>元の記事を読む</a>
                      <button type="button" className="chiba-text-link" onClick={() => void copyStoryLink(story.id)}>共有リンクをコピー</button>
                      <a className="chiba-text-link" href={`#${story.id}`} aria-label={`記事へのリンク — ${story.title}`}>記事へのリンク</a>
                    </div>
                    <div className="chiba-share-message" aria-live="polite">{shareMessage.id === story.id ? shareMessage.text : ""}</div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export function FeaturedStoryPhotos() {
  const featured = shownStoryPhotos.filter((photo) => photo.featured).slice(0, 3);
  if (featured.length === 0) return null;

  return (
    <div className="chiba-photo-collage" aria-label="千葉で活動する会員の話">
      {featured.map((photo) => (
        <a className="chiba-photo-card" key={photo.storyId} href={`#${photo.storyId}`}
          onClick={() => {
            const filter = document.querySelector<HTMLSelectElement>("#chiba-branch");
            if (filter?.value && !document.getElementById(photo.storyId)) {
              filter.value = "";
              filter.dispatchEvent(new Event("change", { bubbles: true }));
              requestAnimationFrame(() => document.getElementById(photo.storyId)?.scrollIntoView());
            }
          }}>
          <div className="chiba-photo-frame">
            <Image src={photo.src} alt="" fill unoptimized sizes="(max-width: 740px) 90vw, 40vw" style={{ objectFit: photo.allowCrop ? "cover" : "contain", objectPosition: photo.position }} />
          </div>
          <span>{photo.label}<small>{photo.credit}</small></span>
        </a>
      ))}
    </div>
  );
}
