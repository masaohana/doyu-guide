"use client";

import { useSyncExternalStore } from "react";
import type { ChibaEvent } from "../data";
import { Arrow } from "../parts";

const md = (d: string) => d.slice(5).replace("-", ".");
const noop = () => () => {};
const todayJST = () => new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10);

/* 終わった行事は、開いた日の日付で隠す（ビルドした日ではなく） */
export function EventList({ events }: { events: ChibaEvent[] }) {
  const today = useSyncExternalStore(noop, todayJST, () => null);
  const list = today ? events.filter((ev) => ev.date >= today) : events;

  if (list.length === 0) {
    return <p className="note">いま載せている行事は終わりました。最新の行事は公式の行事案内で見られます。</p>;
  }
  return (
    <ul className="events">
      {list.map((ev) => (
        <li key={ev.id} data-date={ev.date}>
          <a href={ev.href} target="_blank" rel="noreferrer">
            <span className="d">
              {md(ev.date)}
              <small>
                {ev.date.slice(0, 4)}（{ev.wd}）
              </small>
            </span>
            <span>
              <span className="t">{ev.title}</span>
              <span className="m">
                {ev.time}・{ev.place}
              </span>
              {ev.about && <span className="m">{ev.about}</span>}
              <span className="m">
                <b>対象</b> {ev.who}
              </span>
              <span className="m">
                <b>費用</b> {ev.fee}
              </span>
              <span className="m host">主催：{ev.host}</span>
            </span>
            <Arrow out />
          </a>
        </li>
      ))}
    </ul>
  );
}
