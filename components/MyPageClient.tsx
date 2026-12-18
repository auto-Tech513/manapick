"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import MetricHelp from "@/components/MetricHelp";
import PwaInstallButton from "@/components/PwaInstallButton";
import PointsPanel from "@/components/PointsPanel";
import genresData from "@/content/genres.json";
import roadmapsData from "@/content/roadmaps.json";
import videosData from "@/content/videos.json";
import { guidePath, guideStepVideos, guides } from "@/lib/guides";
import { readSavedPlan, summarizeSavedPlan, type SavedPlan } from "@/lib/study-plan";
import { isReviewDue, type LearningNote } from "@/lib/learning-notes";
import { BADGES_KEY, RECENT_KEY, WATCHED_KEY, WATCHLIST_KEY, sendGaEvent } from "@/lib/retention";
import { genreDisplayName, genreLabel, scoreText, videoPath, youtubeThumbnail, type Genre, type Video } from "@/lib/manapick";
import { useLocalList } from "@/lib/useLocalList";
import { useLearningNotes } from "@/lib/useLearningNotes";
import { useStreakState } from "@/lib/useStreakState";

const videos = videosData as Video[];
const genres = genresData as Genre[];
const videoById = new Map(videos.map((video) => [video.ytid, video]));
const publishedGenres = genres.filter((genre) => genre.status === "published");

function readStoredBadges() {
  try {
    const raw = window.localStorage.getItem(BADGES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function writeStoredBadges(ids: string[]) {
  try {
    window.localStorage.setItem(BADGES_KEY, JSON.stringify(ids));
  } catch {
    // Badges are a local enhancement; the page remains usable without writes.
  }
}

export default function MyPageClient() {
  const watched = useLocalList(WATCHED_KEY);
  const watchlist = useLocalList(WATCHLIST_KEY);
  const recent = useLocalList(RECENT_KEY);
  const learningNotes = useLearningNotes();
  const streak = useStreakState();

  useEffect(() => {
    sendGaEvent("my_open", { source: "my_page" });
  }, []);

  // 下部タブの「あとで見る」（/my/#my-saved）など、#付きで来たときは該当の折りたたみを開いてその位置に着地させる。
  useEffect(() => {
    function openHashTarget() {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      if (target instanceof HTMLDetailsElement) target.open = true;
      window.setTimeout(() => target.scrollIntoView({ block: "start", behavior: "auto" }), 50);
    }
    const timer = window.setTimeout(openHashTarget, 200);
    window.addEventListener("hashchange", openHashTarget);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", openHashTarget);
    };
  }, []);

  const watchedSet = useMemo(() => new Set(watched.items), [watched.items]);
  // 7日プランの進捗は /study-plan/ の外でも見えるようにする（UX改善 P0-2）。
  // 保存済みプランを読み、StudyPlanBuilder と同じ計算で進捗を再計算する。
  const [savedPlan, setSavedPlan] = useState<SavedPlan | null>(null);
  useEffect(() => {
    const timer = window.setTimeout(() => setSavedPlan(readSavedPlan()), 0);
    return () => window.clearTimeout(timer);
  }, []);
  const planSummary = useMemo(() => {
    if (!savedPlan || !watched.ready) return null;
    return summarizeSavedPlan(
      savedPlan,
      videos,
      roadmapsData as { genre: string; steps: { videos: string[] }[] }[],
      publishedGenres.map((genre) => genre.key),
      watchedSet
    );
  }, [savedPlan, watched.ready, watchedSet]);
  const watchedVideos = useMemo(() => watched.items.map((ytid) => videoById.get(ytid)).filter((video): video is Video => Boolean(video)), [watched.items]);
  const watchlistVideos = useMemo(() => watchlist.items.map((ytid) => videoById.get(ytid)).filter((video): video is Video => Boolean(video)), [watchlist.items]);
  // 「続きから」は未視聴の直近動画だけを指す。視聴済みにした動画自身が
  // 続きとして残る看板と中身の不一致をなくす（UX改善 P1-3）。
  const recentVideo = useMemo(
    () =>
      recent.items
        .map((ytid) => videoById.get(ytid))
        .find((video): video is Video => video !== undefined && !watchedSet.has(video.ytid)) ?? null,
    [recent.items, watchedSet]
  );
  const dueNotes = useMemo(
    () => learningNotes.notes.filter((note) => isReviewDue(note)).sort((a, b) => a.reviewAt.localeCompare(b.reviewAt)),
    [learningNotes.notes]
  );
  const upcomingNotes = useMemo(
    () => learningNotes.notes.filter((note) => !isReviewDue(note)).sort((a, b) => a.reviewAt.localeCompare(b.reviewAt)),
    [learningNotes.notes]
  );

  const genreProgress = useMemo(() => {
    return publishedGenres.map((genre) => {
      const pool = videos.filter((video) => video.genre === genre.key);
      const count = pool.filter((video) => watchedSet.has(video.ytid)).length;
      return {
        key: genre.key,
        label: genreDisplayName(genre.key),
        count,
        total: pool.length,
        percent: pool.length > 0 ? Math.round((count / pool.length) * 100) : 0
      };
    });
  }, [watchedSet]);

  const guideProgress = useMemo(() => {
    return guides.map((guide) => {
      const ids = guide.steps.flatMap((step) => guideStepVideos(step).map(({ video }) => video.ytid));
      const uniqueIds = Array.from(new Set(ids));
      const count = uniqueIds.filter((ytid) => watchedSet.has(ytid)).length;
      const nextId = uniqueIds.find((ytid) => !watchedSet.has(ytid));
      return {
        slug: guide.slug,
        title: guide.title.replace("【YouTube無料・2026年版】", ""),
        href: guidePath(guide.slug),
        count,
        total: uniqueIds.length,
        complete: uniqueIds.length > 0 && count === uniqueIds.length,
        nextVideo: nextId ? videoById.get(nextId) ?? null : null
      };
    });
  }, [watchedSet]);

  const earnedBadges = useMemo(() => {
    const badges = [
      {
        id: "first-video",
        label: "はじめの1本",
        body: "最初の動画を視聴済みにしました。",
        earned: watched.items.length >= 1
      },
      {
        id: "three-day",
        label: "3日継続",
        body: "連続学習日数が3日以上になりました。",
        earned: streak.state.count >= 3
      },
      {
        id: "five-videos",
        label: "5本視聴",
        body: "学習動画を5本視聴済みにしました。",
        earned: watched.items.length >= 5
      },
      {
        id: "genre-explorer",
        label: "ジャンル開拓",
        body: "3ジャンル以上で動画を見ました。",
        earned: new Set(watchedVideos.map((video) => video.genre)).size >= 3
      },
      {
        id: "watchlist-ready",
        label: "あとで見る活用",
        body: "気になる動画を保存しました。",
        earned: watchlist.items.length >= 1
      },
      {
        id: "guide-complete",
        label: "ロードマップ修了",
        body: "いずれかのガイド動画をすべて視聴しました。",
        earned: guideProgress.some((guide) => guide.complete)
      },
      {
        id: "learning-note",
        label: "学びを言葉に",
        body: "動画から得たことを自分の言葉で残しました。",
        earned: learningNotes.notes.length >= 1
      }
    ];
    return badges;
  }, [guideProgress, learningNotes.notes.length, streak.state.count, watched.items.length, watchedVideos, watchlist.items.length]);

  useEffect(() => {
    if (!watched.ready || !watchlist.ready || !streak.ready) return;
    const stored = new Set(readStoredBadges());
    const newlyEarned = earnedBadges.filter((badge) => badge.earned && !stored.has(badge.id));
    if (newlyEarned.length === 0) return;
    for (const badge of newlyEarned) {
      sendGaEvent("badge_earned", { badge_id: badge.id, badge_label: badge.label });
      stored.add(badge.id);
    }
    writeStoredBadges(Array.from(stored));
  }, [earnedBadges, streak.ready, watched.ready, watchlist.ready]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 640px)");
    const openHashSection = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const target = document.getElementById(id);
      if (target instanceof HTMLDetailsElement) target.open = true;
    };
    const syncDetails = () => {
      const defaultOpenIds = new Set(media.matches ? ["my-summary"] : ["my-summary", "my-guides"]);
      const sections = Array.from(document.querySelectorAll<HTMLDetailsElement>(".my-section-details"));
      for (const section of sections) {
        section.open = defaultOpenIds.has(section.id);
      }
      openHashSection();
    };
    syncDetails();
    media.addEventListener("change", syncDetails);
    window.addEventListener("hashchange", openHashSection);
    return () => {
      media.removeEventListener("change", syncDetails);
      window.removeEventListener("hashchange", openHashSection);
    };
  }, []);

  function openSection(id: string) {
    const section = document.getElementById(id);
    if (section instanceof HTMLDetailsElement) section.open = true;
  }

  return (
    <main className="my-page">
      <header className="my-header">
        <Link href="/" aria-label="Manapick トップへ">
          <BrandLogo compact />
        </Link>
        <Link href="/" className="my-header-link">トップへ</Link>
      </header>

      <section className="my-hero">
        <p className="section-eyebrow">My Manapick</p>
        <h1>この端末の学習記録</h1>
        <p>登録不要・ログイン不要。視聴済み・あとで見る・連続学習日数は、お使いのブラウザにだけ保存されます（他の端末とは共有されません）。</p>
        <div className="my-hero-actions">
          {recentVideo ? <Link href={videoPath(recentVideo.ytid)}>続きから見る</Link> : <Link href="/#search">動画を探す</Link>}
          {learningNotes.ready && dueNotes.length > 0 ? (
            <a href="#my-notes" onClick={() => openSection("my-notes")}>今日の復習 {dueNotes.length}件</a>
          ) : null}
          <PwaInstallButton />
        </div>
      </section>

      <nav className="my-page-toc" aria-label="マイページ内メニュー">
        <a href="#my-summary" onClick={() => openSection("my-summary")}>サマリー</a>
        <a href="#my-points" onClick={() => openSection("my-points")}>ポイント</a>
        <a href="#my-notes" onClick={() => openSection("my-notes")}>学びメモ</a>
        <a href="#my-guides" onClick={() => openSection("my-guides")}>ガイド進捗</a>
        <a href="#my-genre" onClick={() => openSection("my-genre")}>ジャンル達成率</a>
        <a href="#my-badges" onClick={() => openSection("my-badges")}>バッジ</a>
        <a href="#my-saved" onClick={() => openSection("my-saved")}>保存・履歴</a>
      </nav>

      <details id="my-summary" className="my-section-details" open>
        <summary className="my-accordion-summary">
          <span>サマリー</span>
          <small>今日の続きと学習状況</small>
        </summary>
        <section className="my-stat-grid" aria-label="学習サマリー">
          <MyStat
            label="連続学習日数"
            value={"🔥 " + (streak.ready ? streak.state.count : 0) + "日連続"}
            note="毎日1本見ると増えます"
            help="動画を『視聴済み』にした日が続くほど増えます。毎日1本でOK。1日あいても“お休みチケット”が自動で穴埋めします。"
          />
          <MyStat
            label="お休みチケット"
            value={"残り" + (streak.ready ? streak.state.freezes : 1) + "枚"}
            note="7日連続で1枚もらえる（自動で使われます）"
            help="1日見られなくても連続が途切れない“おまもり”です。もらい方＝最初に1枚、さらに7日連続するごとに1枚（最大3枚）。使い方＝操作は不要。1日あいても翌日また動画を見れば自動で1枚使われ、連続が続きます（2日以上あくとリセット）。"
          />
          <MyStat label="視聴済み" value={watched.items.length + "本"} note="手動で記録した本数" />
          <MyStat
            label="合計学習時間"
            value={formatStudyTime(watchedVideos.reduce((total, video) => total + (video.minutes || 0), 0))}
            note="視聴済みにした動画の長さの合計"
            help="『視聴済み』にした動画の再生時間（掲載時の分数）を足した目安です。倍速や途中まで見た分は反映されません。"
          />
          <MyStat label="あとで見る" value={watchlist.items.length + "本"} note="保存中の動画" />
        </section>

        {planSummary ? (
          <section className="my-section" aria-labelledby="my-plan-title">
            <div className="my-section-heading">
              <div>
                <p className="section-eyebrow">7日学習プラン</p>
                <h2 id="my-plan-title">あなたのプラン</h2>
              </div>
            </div>
            <div className="my-plan-card">
              <strong>
                {genreDisplayName(planSummary.genre)}のプラン 第{planSummary.week}週
              </strong>
              {planSummary.sessions.length === 0 ? (
                <p>このジャンルの掲載動画は、プランではすべて見終えました。</p>
              ) : planSummary.allDone ? (
                <p>
                  今週分は {planSummary.doneCount}/{planSummary.sessions.length}回 すべて完了しています。
                </p>
              ) : (
                <p>
                  今週 {planSummary.doneCount}/{planSummary.sessions.length}回 完了
                </p>
              )}
              {planSummary.nextVideo && planSummary.nextSession ? (
                <p>
                  次はDAY{planSummary.nextSession.day}：
                  <Link href={videoPath(planSummary.nextVideo.ytid)}>{planSummary.nextVideo.title}</Link>
                </p>
              ) : null}
              <Link className="my-plan-link" href="/study-plan/">
                プランを開く
              </Link>
            </div>
          </section>
        ) : null}

        <section className="my-section" aria-labelledby="my-continue-title">
          <div className="my-section-heading">
            <div>
              <p className="section-eyebrow">続きから</p>
              <h2 id="my-continue-title">最後に開いた未視聴の動画</h2>
            </div>
          </div>
          {recentVideo ? (
            <MyVideoRow video={recentVideo} />
          ) : recent.items.length > 0 ? (
            <p className="my-empty">最近開いた動画はすべて視聴済みです。おつかれさまでした。次の動画を探しましょう。</p>
          ) : (
            <p className="my-empty">動画ページを開くと、ここから1タップで戻れます。</p>
          )}
        </section>
      </details>

      <details id="my-points" className="my-section-details">
        <summary className="my-accordion-summary">
          <span>ポイント</span>
          <small>見る・共有でためて、500ptで割引コードと交換</small>
        </summary>
        <PointsPanel />
      </details>

      <details id="my-notes" className="my-section-details">
        <summary className="my-accordion-summary">
          <span>学びメモ</span>
          <small>{dueNotes.length > 0 ? `今日の復習 ${dueNotes.length}件` : "見た内容を自分の言葉で残す"}</small>
        </summary>
        <section className="my-section" aria-labelledby="my-notes-title">
          <div className="my-section-heading">
            <div>
              <p className="section-eyebrow">1分だけ振り返る</p>
              <h2 id="my-notes-title">今日の復習</h2>
            </div>
          </div>
          {!learningNotes.ready ? (
            <p className="my-empty">学びメモを読み込んでいます。</p>
          ) : learningNotes.notes.length === 0 ? (
            <p className="my-empty">動画ページで「1分で学びメモを残す」を開くと、見返す内容がここに並びます。</p>
          ) : (
            <>
              {dueNotes.length > 0 ? (
                <div className="my-note-list is-due">
                  {dueNotes.map((note) => (
                    <MyLearningNote key={note.ytid} note={note} onRemove={learningNotes.remove} />
                  ))}
                </div>
              ) : (
                <p className="my-empty is-positive">今日が期限のメモはありません。次の動画を増やす前に、覚えていることを1つ言えれば十分です。</p>
              )}
              {upcomingNotes.length > 0 ? (
                <div className="my-note-upcoming">
                  <h3>これから見返すメモ</h3>
                  <div className="my-note-list">
                    {upcomingNotes.map((note) => (
                      <MyLearningNote key={note.ytid} note={note} onRemove={learningNotes.remove} />
                    ))}
                  </div>
                </div>
              ) : null}
            </>
          )}
        </section>
      </details>

      <details id="my-guides" className="my-section-details" open>
        <summary className="my-accordion-summary">
          <span>ガイド進捗</span>
          <small>ロードマップ別の進み具合</small>
        </summary>
        <section className="my-section" aria-labelledby="my-guide-title">
          <div className="my-section-heading">
            <div>
              <p className="section-eyebrow">修了バッジ</p>
              <h2 id="my-guide-title">ガイド別の進捗</h2>
            </div>
          </div>
          <div className="my-guide-grid">
            {guideProgress.map((guide) => (
              <div key={guide.slug} className={guide.complete ? "my-guide-card is-complete" : "my-guide-card"}>
                <Link className="my-guide-card-main" href={guide.href}>
                  <span>{guide.complete ? "修了" : "進行中"}</span>
                  <strong>{guide.title}</strong>
                  <small>{guide.count}/{guide.total}本</small>
                </Link>
                {guide.nextVideo ? (
                  <a
                    className="my-guide-card-next"
                    href={videoPath(guide.nextVideo.ytid)}
                    onClick={() =>
                      sendGaEvent("guide_next_click", { guide_slug: guide.slug, video_id: guide.nextVideo?.ytid ?? "" })
                    }
                  >
                    次はこれ：{guide.nextVideo.title}
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      </details>

      <details id="my-genre" className="my-section-details">
        <summary className="my-accordion-summary">
          <span>ジャンル達成率</span>
          <small>横にスワイプして確認</small>
        </summary>
        <section className="my-section" aria-labelledby="my-genre-title">
          <div className="my-section-heading">
            <div>
              <p className="section-eyebrow">ジャンル別</p>
              <h2 id="my-genre-title">達成率</h2>
            </div>
          </div>
          <p className="my-genre-note">達成率はジャンルの掲載全本数が分母です。ロードマップに沿って進める場合は、ガイド進捗が目安になります。</p>
          <p className="my-scroll-hint">横にスワイプ →</p>
          <div className="my-progress-list">
            {genreProgress.map((item) => (
              <ProgressRow
                key={item.key}
                label={item.label}
                count={item.count}
                total={item.total}
                percent={item.percent}
                milestone={genreMilestone(item.count, item.total, item.percent)}
              />
            ))}
          </div>
        </section>
      </details>

      <details id="my-badges" className="my-section-details">
        <summary className="my-accordion-summary">
          <span>バッジ</span>
          <small>横にスワイプして確認</small>
        </summary>
        <section className="my-section" aria-labelledby="my-badges-title">
          <div className="my-section-heading">
            <div>
              <p className="section-eyebrow">バッジ</p>
              <h2 id="my-badges-title">獲得状況</h2>
            </div>
          </div>
          <p className="my-scroll-hint">横にスワイプ →</p>
          <div className="my-badge-grid">
            {earnedBadges.map((badge) => (
              <article key={badge.id} className={badge.earned ? "my-badge is-earned" : "my-badge"}>
                <span aria-hidden="true">{badge.earned ? "✓" : "○"}</span>
                <h3>{badge.label}</h3>
                <p>{badge.body}</p>
              </article>
            ))}
          </div>
        </section>
      </details>

      <details id="my-saved" className="my-section-details">
        <summary className="my-accordion-summary">
          <span>保存・履歴</span>
          <small>あとで見ると最近の記録</small>
        </summary>
        <section className="my-section" aria-labelledby="my-watchlist-title">
          <div className="my-section-heading">
            <div>
              <p className="section-eyebrow">あとで見る</p>
              <h2 id="my-watchlist-title">保存した動画</h2>
            </div>
          </div>
          {watchlistVideos.length > 0 ? (
            <div className="my-video-list">
              {watchlistVideos.slice(0, 12).map((video) => <MyVideoRow key={video.ytid} video={video} />)}
            </div>
          ) : (
            <p className="my-empty">動画カードの保存ボタンから、気になる動画をあとで見るに追加できます。</p>
          )}
        </section>

        <section className="my-section" aria-labelledby="my-watched-title">
          <div className="my-section-heading">
            <div>
              <p className="section-eyebrow">視聴済み</p>
              <h2 id="my-watched-title">最近の記録</h2>
            </div>
          </div>
          {watchedVideos.length > 0 ? (
            <div className="my-video-list">
              {watchedVideos.slice(0, 12).map((video) => <MyVideoRow key={video.ytid} video={video} />)}
            </div>
          ) : (
            <p className="my-empty">動画ページで「視聴済みにする」を押すと、ここに記録されます。</p>
          )}
        </section>
      </details>

      <footer className="my-footer">
        <p className="lb-wordmark mp-foot-wordmark">manapick</p>
        <Link href="/">トップへ戻る</Link>
      </footer>
    </main>
  );
}

function MyStat({ label, value, note, help }: { label: string; value: string; note: string; help?: string }) {
  return (
    <article className={help ? "my-stat-card has-help" : "my-stat-card"}>
      <p>
        {label}
        {help ? <MetricHelp label={label}>{help}</MetricHelp> : null}
      </p>
      <strong>{value}</strong>
      <span>{note}</span>
    </article>
  );
}

const PROGRESS_MILESTONES = [10, 25, 50, 75, 100];

// 次の節目までの距離。節目は「表示中（丸め後）の達成率より大きい」ものだけを選び、
// 画面の数字と矛盾しないようにする（UX改善 P2-1、2026-11-05）。
function genreMilestone(count: number, total: number, percent: number): string | null {
  if (count === 0 || total === 0 || count >= total) return null;
  const milestone = PROGRESS_MILESTONES.find((value) => value > percent);
  if (milestone === undefined) return null;
  const needed = Math.ceil((milestone * total) / 100) - count;
  return needed >= 1 ? `あと${needed}本で${milestone}%` : null;
}

function ProgressRow({
  label,
  count,
  total,
  percent,
  milestone
}: {
  label: string;
  count: number;
  total: number;
  percent: number;
  milestone?: string | null;
}) {
  return (
    <div className="my-progress-row-wrap">
      <div className="my-progress-row">
        <div>
          <strong>{label}</strong>
          <span>{count}/{total}本</span>
        </div>
        <div className="my-progress-track" aria-hidden="true">
          <span style={{ width: percent + "%" }} />
        </div>
        <small>{percent}%</small>
      </div>
      {milestone ? <p className="my-progress-milestone">{milestone}</p> : null}
    </div>
  );
}

function MyVideoRow({ video }: { video: Video }) {
  return (
    <Link className="my-video-row" href={videoPath(video.ytid)}>
      <span className="my-video-thumb">
        <Image
          src={youtubeThumbnail(video.ytid)}
          alt={video.title + "のサムネイル"}
          width={240}
          height={135}
          sizes="(min-width: 760px) 140px, 30vw"
          loading="lazy"
        />
      </span>
      <span className="my-video-body">
        <strong>{video.title}</strong>
        <span>{genreLabel(video.genre)} / {video.sub} / {scoreText(video)} / {video.minutes}分</span>
      </span>
    </Link>
  );
}

function MyLearningNote({ note, onRemove }: { note: LearningNote; onRemove: (ytid: string) => void }) {
  const video = videoById.get(note.ytid);
  if (!video) return null;

  const reviewDate = new Intl.DateTimeFormat("ja-JP", {
    month: "numeric",
    day: "numeric",
    timeZone: "Asia/Tokyo"
  }).format(new Date(note.reviewAt));

  return (
    <article className={isReviewDue(note) ? "my-note-card is-due" : "my-note-card"}>
      <div>
        <span>{isReviewDue(note) ? "今日見返す" : `${reviewDate}に見返す`}</span>
        <h3><Link href={videoPath(video.ytid)}>{video.title}</Link></h3>
        <p><strong>わかったこと</strong>{note.learned}</p>
        {note.nextAction ? <p><strong>次に試すこと</strong>{note.nextAction}</p> : null}
      </div>
      <button type="button" onClick={() => onRemove(note.ytid)} aria-label={`${video.title}の学びメモを削除`}>削除</button>
    </article>
  );
}

function formatStudyTime(minutes: number) {
  if (minutes < 60) return `約${minutes}分`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `約${hours}時間` : `約${hours}時間${rest}分`;
}
