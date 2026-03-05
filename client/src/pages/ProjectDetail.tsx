import { useMemo, useState } from "react";
import { useParams } from "wouter";
import { motion } from "framer-motion";
import {
  MapPin,
  Maximize,
  Grid2X2,
  Image as ImageIcon,
  LayoutGrid,
  LayoutList,
  PlayCircle,
} from "lucide-react";
import { useProject } from "@/hooks/use-projects";

function weeksBetween(start?: string | null, end?: string | null) {
  if (!start || !end) return "-";
  const s = new Date(start);
  const e = new Date(end);
  const ms = e.getTime() - s.getTime();
  if (!Number.isFinite(ms) || ms < 0) return "-";
  const weeks = Math.max(1, Math.round(ms / (1000 * 60 * 60 * 24 * 7)));
  return `${weeks}주`;
}

function formatMan(v?: number | null) {
  if (v == null) return "-";
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0) return "-";
  return `${Math.round(n).toLocaleString()}만원`;
}

function extractYouTubeId(url: string) {
  const m =
    url.match(/v=([^&]+)/) ||
    url.match(/youtu\.be\/([^?&]+)/) ||
    url.match(/shorts\/([^?&]+)/);
  return m?.[1] ?? "";
}

type CostItem = { category?: string | null; amount?: number | null; note?: string | null };

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: project, isLoading, isError } = useProject(String(id));

  // ✅ 갤러리 이미지 배열
  const images = useMemo(() => {
    if (!project) return [];
    const list =
      project.images && project.images.length > 0
        ? project.images
        : project.imageUrl
        ? [project.imageUrl]
        : [];
    return Array.from(new Set(list.filter(Boolean)));
  }, [project]);

  // ✅ 메인 표시 인덱스
  const [activeIndex, setActiveIndex] = useState(0);
    // ✅ 사진 보기 모드: "large" = 크게(1열), "grid" = 4열(데스크탑)
  const [photoViewMode, setPhotoViewMode] = useState<"large" | "grid">("large");

  // ✅ 썸네일 사이즈 토글
  // "large": 썸네일 크게(잘 보이게)
  // "small": 썸네일 작게(많이 보이게)
  const [thumbMode, setThumbMode] = useState<"large" | "small">("large");

  const thumb = thumbMode === "large" ? { w: 120, h: 84 } : { w: 86, h: 62 };

  const youtubeId = project?.youtubeUrl ? extractYouTubeId(project.youtubeUrl) : "";
  const hasVideo = !!project?.videoUrl || !!(project?.youtubeUrl && youtubeId);
  const activeImage = images[activeIndex] ?? "";

  const costItemsSum = Number(project?.costItemsSum ?? 0) || 0;
  const costTotal = project?.costTotal ?? null;

  // ✅ 비용상세 합계가 0인데 total이 있으면 total만 보여주기/원하면 반대도 가능
  const showCostItemsSum = costItemsSum > 0;

  // ✅ 상단 제목: 이름 + 평수(= areaSize)
  const titleLine = `${project?.title ?? ""}`.trim();
  const subLine = `${project?.areaSize ?? ""}`.trim();

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 px-4 max-w-6xl mx-auto animate-pulse">
        <div className="h-10 bg-muted rounded w-1/2 mb-6" />
        <div className="h-[520px] bg-muted rounded-3xl" />
      </div>
    );
  }

  if (isError || !project) {
    return (
      <div className="min-h-screen pt-40 text-center">
        <h2 className="text-2xl font-bold">프로젝트를 찾을 수 없습니다.</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-28 pb-24">
      <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* =========================
            헤더: 이름/평수 + (오른쪽) 기본정보 5개
           ========================= */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="flex gap-2 mb-3">
                <span className="px-3 py-1 bg-secondary text-secondary-foreground text-sm font-medium rounded-full">
                  {project.category}
                </span>
                <span className="px-3 py-1 bg-secondary text-secondary-foreground text-sm font-medium rounded-full">
                  {project.areaSize}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-foreground font-serif leading-tight">
                {titleLine}
              </h1>

              <p className="text-lg text-muted-foreground mt-2">
                {subLine ? `${subLine}` : ""}
              </p>
            </div>

            {/* ✅ 오른쪽: 주거형태/면적/위치/시공사/기간 */}
            <div className="w-full md:w-[420px] rounded-2xl border border-border/50 bg-secondary/30 p-5">
              <div className="grid grid-cols-1 gap-3">
                <InfoRow
                  label={
                    <span className="inline-flex items-center gap-2">
                      <Grid2X2 className="w-4 h-4" /> 주거형태
                    </span>
                  }
                  value={project.type ?? project.category ?? "-"}
                />
                <InfoRow
                  label={
                    <span className="inline-flex items-center gap-2">
                      <Maximize className="w-4 h-4" /> 면적
                    </span>
                  }
                  value={project.areaSize ?? "-"}
                />
                <InfoRow
                  label={
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="w-4 h-4" /> 위치
                    </span>
                  }
                  value={project.location ?? "-"}
                />
                <InfoRow label="시공사" value={project.contractorName || "-"} />
                <InfoRow label="시공 기간" value={weeksBetween(project.startDate, project.endDate)} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* =========================
            본문 2컬럼: 좌(미디어+설명) / 우(비용)
           ========================= */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* ===== 좌측: 영상(있으면 상단) + 사진들 쭉 나열 + 설명/태그 ===== */}
          <div className="lg:col-span-3">
            {/* ✅ 영상은 최상단 1개만 */}
            {hasVideo ? (
              <div className="rounded-3xl border border-border/50 overflow-hidden bg-black shadow-2xl shadow-black/5 mb-8">
                {project.videoUrl ? (
                  <video
                    key={project.videoUrl}
                    src={project.videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full aspect-[16/9] bg-black object-contain"
                    // ✅ iOS/Safari에서 자동 전체화면 방지/호환
                    webkit-playsinline="true"
                    // ✅ 오류 확인
                    onError={(e) => {
                      console.error("video error", e);
                      console.log("videoUrl:", project.videoUrl);
                    }}
                  />
                ) : (
                  <iframe
                    className="w-full aspect-[16/9]"
                    src={`https://www.youtube.com/embed/${youtubeId}`}
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
            ) : null}

            {/* ✅ 사진을 세로로 “쭉 나열” */}
            {/* ✅ 사진 보기 모드 토글 + 사진 목록 */}
<div className="mb-6">
  {/* 토글 버튼 */}
  <div className="flex items-center justify-between gap-3 mb-4">
    <div className="text-sm font-semibold text-muted-foreground">
      사진 ({images.length})
    </div>

    <div className="flex gap-2">
      <button
        type="button"
        onClick={() => setPhotoViewMode("large")}
        className={[
          "inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-semibold transition",
          photoViewMode === "large"
            ? "bg-secondary border-border"
            : "bg-background border-border/50 hover:bg-secondary/50",
        ].join(" ")}
        aria-label="사진 크게 보기"
      >
        <LayoutList className="w-4 h-4" /> 크게
      </button>

      <button
        type="button"
        onClick={() => setPhotoViewMode("grid")}
        className={[
          "inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-semibold transition",
          photoViewMode === "grid"
            ? "bg-secondary border-border"
            : "bg-background border-border/50 hover:bg-secondary/50",
        ].join(" ")}
        aria-label="사진 작게(그리드) 보기"
      >
        <LayoutGrid className="w-4 h-4" /> 작게
      </button>
    </div>
  </div>

  {/* 사진들 */}
  {images.length > 0 ? (
    photoViewMode === "large" ? (
      // ✅ 1열(큰 사진)
      <div className="grid gap-6">
        {images.map((src: string, idx: number) => (
          <div
            key={`${src}-${idx}`}
            className="rounded-3xl border border-border/50 overflow-hidden bg-muted shadow-sm"
          >
            <img
              src={src}
              alt={`${project.title}-${idx + 1}`}
              className="w-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    ) : (
      // ✅ 4열 그리드(데스크탑) / 모바일은 자동으로 2~3열
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((src: string, idx: number) => (
          <button
            key={`${src}-${idx}`}
            type="button"
            onClick={() => {
              // 원하면: 그리드에서 클릭하면 큰 사진 모드로 전환 + 해당 사진으로 스크롤/포커스 같은 것도 가능
              setActiveIndex(idx);
              setPhotoViewMode("large");
            }}
            className="rounded-2xl border border-border/50 overflow-hidden bg-muted shadow-sm hover:opacity-95 transition"
            aria-label={`사진 ${idx + 1} 보기`}
          >
            <img
              src={src}
              alt={`${project.title}-grid-${idx + 1}`}
              className="w-full aspect-square object-cover"
              loading="lazy"
            />
          </button>
        ))}
      </div>
    )
  ) : (
    <div className="rounded-3xl border border-border/50 bg-secondary/20 p-10 text-muted-foreground flex items-center justify-center">
      <ImageIcon className="w-6 h-6 mr-2" /> 등록된 사진이 없습니다.
    </div>
  )}
</div>

            {/* ✅ 설명/태그 */}
            <div className="mt-12">
              <h2 className="font-serif text-2xl font-bold mb-4">디자인 포인트</h2>
              <div className="text-foreground/80 leading-relaxed whitespace-pre-wrap">
                {project.description}
              </div>

              {project.tags && project.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-8">
                  {project.tags.map((t: string) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-semibold"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            {/* ✅ sticky를 '묶음'에 적용 */}
            <div className="lg:sticky lg:top-28 space-y-8">
              <div className="rounded-3xl border border-border/50 bg-background p-6 shadow-sm">
                <h3 className="text-lg font-bold mb-5">비용</h3>

                <div className="grid gap-3">
                  <InfoRow label="총비용" value={formatMan(costTotal)} />
                  <InfoRow label="비용상세 합계" value={costItemsSum > 0 ? formatMan(costItemsSum) : "-"} />
                </div>

                {project.pricePerPyeong ? (
                  <div className="mt-4 pt-4 border-t border-border/50 text-sm text-muted-foreground">
                    평당가(추정):{" "}
                    <span className="font-semibold text-foreground">{formatMan(project.pricePerPyeong)}</span>
                  </div>
                ) : null}
              </div>

              {project.costs && project.costs.length > 0 ? (
                <div className="rounded-3xl border border-border/50 bg-background p-6">
                  <h3 className="text-lg font-bold mb-5">비용 상세</h3>
                  <div className="rounded-2xl border border-border/50 overflow-hidden">
                    {(project.costs as CostItem[]).map((c, idx) => (
                      <div
                        key={`${c.category ?? "item"}-${idx}`}
                        className={`p-4 ${idx === 0 ? "" : "border-t border-border/50"}`}
                      >
                        <div className="flex justify-between items-start gap-4">
                          <div className="font-semibold">{(c.category ?? "").trim() || "-"}</div>
                          <div className="font-semibold">{formatMan(c.amount ?? 0)}</div>
                        </div>
                        {c.note ? <div className="text-sm text-muted-foreground mt-2">{c.note}</div> : null}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="rounded-3xl border border-border/50 bg-secondary/20 p-6 text-muted-foreground">
                  비용 상세가 없습니다.
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

function InfoRow({ label, value }: { label: React.ReactNode; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="text-sm text-muted-foreground font-semibold">{label}</div>
      <div className="text-sm font-semibold text-foreground text-right truncate">{value}</div>
    </div>
  );
}