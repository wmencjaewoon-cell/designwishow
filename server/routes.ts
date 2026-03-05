import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { supabase } from "./supabase"; // ✅ server supabase client

const USE_DB = process.env.USE_DB === "true";
const PYEONG_TO_M2 = 3.305785;

async function seedDatabase() {
  const existingProjects = await storage.getProjects();
  if (existingProjects.length === 0) {
    await storage.createProject({
      title: "강남 자이 아파트 인테리어",
      category: "아파트",
      type: "아파트",
      areaSize: "34평형",
      location: "서울 강남구",
      description:
        "화이트 앤 우드 컨셉의 따뜻하고 포근한 30평대 아파트 인테리어입니다. 가족의 라이프스타일에 맞춘 동선과 수납공간을 극대화했습니다.",
      imageUrl:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
      costTotal: 12000,
      pricePerPyeong: 350,
      completionYear: 2024,
    });

    await storage.createProject({
      title: "마포 사무실 리모델링",
      category: "상가",
      type: "상가",
      areaSize: "50평형",
      location: "서울 마포구",
      description:
        "창의적인 아이디어가 샘솟는 모던 오피스 공간. 개방감 있는 업무 공간과 프라이빗한 회의실을 조화롭게 구성하였습니다.",
      imageUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      costTotal: 18000,
      pricePerPyeong: 360,
      completionYear: 2024,
    });

    await storage.createProject({
      title: "판교 단독주택",
      category: "주택",
      type: "단독주택",
      areaSize: "45평형",
      location: "경기 성남시",
      description:
        "자연과 소통하는 미니멀리즘 단독주택. 큰 창을 통해 들어오는 채광이 돋보이는 디자인입니다.",
      imageUrl:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      costTotal: 25000,
      pricePerPyeong: 550,
      completionYear: 2023,
    });

    await storage.createProject({
      title: "송파 브런치 카페",
      category: "상가",
      type: "상가",
      areaSize: "20평형",
      location: "서울 송파구",
      description:
        "감성적인 무드의 빈티지 카페 인테리어. 포토존을 고려한 조명 설계와 효율적인 바(bar) 동선을 구축했습니다.",
      imageUrl:
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
      costTotal: 8000,
      pricePerPyeong: 400,
      completionYear: 2024,
    });
  }

  const existingReviews = await storage.getReviews();
  if (existingReviews.length === 0) {
    await storage.createReview({
      authorName: "김지민",
      title: "정찰제라서 믿고 맡겼어요",
      content:
        "다른 곳에서 받은 견적은 중간에 추가금이 붙는 경우가 많았는데, 여기는 스케치인 시스템으로 정확한 견적을 내주셔서 예산 내에서 완벽하게 시공했습니다. 정말 만족합니다!",
      rating: 5,
    });

    await storage.createReview({
      authorName: "이성호",
      title: "디자인부터 시공까지 완벽합니다",
      content:
        "저희 가족의 취향을 정확히 파악하시고 3D로 제안해주셔서 시공 후의 모습을 미리 볼 수 있었던 게 좋았습니다. 현장 소장님도 친절하셨어요.",
      rating: 5,
    });

    await storage.createReview({
      authorName: "박수진",
      title: "카페 인테리어 대만족",
      content:
        "상업 공간이라 동선이 중요한데 꼼꼼하게 설계해주셔서 일하기 너무 편합니다. 손님들도 인테리어 예쁘다고 칭찬 많이 해주시네요.",
      rating: 4,
    });
  }
}

/* =========================
   Helpers (Portfolio)
========================= */
function publicImageUrl(path: string) {
  return supabase.storage.from("portfolio-images").getPublicUrl(path).data.publicUrl;
}

function publicVideoUrl(path: string) {
  return supabase.storage.from("portfolio-images").getPublicUrl(path).data.publicUrl;
}

function toAreaSize(area_m2: any) {
  const m2 = Number(area_m2 ?? 0);
  if (!Number.isFinite(m2) || m2 <= 0) return "-";
  const py = Math.round((m2 / PYEONG_TO_M2) * 10) / 10;
  return `${py}평`;
}

function toLocation(sido: any, sigungu: any) {
  return `${sido ?? ""} ${sigungu ?? ""}`.trim() || "-";
}

function toPricePerPyeong(costTotalMan: number | null, area_m2: any) {
  if (!costTotalMan || costTotalMan <= 0) return 0;
  const m2 = Number(area_m2 ?? 0);
  if (!Number.isFinite(m2) || m2 <= 0) return 0;
  const py = m2 / PYEONG_TO_M2;
  if (py <= 0) return 0;
  return Math.round(costTotalMan / py); // 만원/평
}

/* =========================
   registerRoutes
========================= */
export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // ✅ seed only when USE_DB=true
  if (USE_DB) {
    seedDatabase().catch(console.error);
  }

  // ======================
  // 기존 API (샘플/리뷰/상담)
  // ======================
  app.get(api.projects.list.path, async (_req, res) => {
    const projectsList = await storage.getProjects();
    res.json(projectsList);
  });

  app.get(api.projects.get.path, async (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid ID format" });
    const project = await storage.getProject(id);
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  });

  app.get(api.reviews.list.path, async (_req, res) => {
    const reviewsList = await storage.getReviews();
    res.json(reviewsList);
  });

  app.post(api.consultations.create.path, async (req, res) => {
    try {
      const input = api.consultations.create.input.parse(req.body);
      const consultation = await storage.createConsultation(input);
      res.status(201).json(consultation);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0]?.message ?? "Validation error",
          field: err.errors[0]?.path?.join(".") ?? "",
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // ==========================================
  // ✅ 전시용: GET /api/portfolio-projects (목록)
  // ==========================================
  app.get("/api/portfolio-projects", async (_req, res) => {
    try {
      const { data: posts, error: postErr } = await supabase
        .from("portfolio_posts")
        .select(
          "id,title,region_sido,region_sigungu,construction_year,area_m2,housing_type,scope_type,description,total_cost,contractor_name,start_date,end_date,youtube_url,video_storage_path,created_at"
        )
        .eq("is_published", true)
        .order("created_at", { ascending: false });

      if (postErr) throw postErr;

      const postList = posts ?? [];
      if (postList.length === 0) return res.json([]);

      const postIds = postList.map((p: any) => p.id);

      // 1) 대표이미지 (각 글의 sort_order 최소 1장)
      const { data: imgs, error: imgErr } = await supabase
        .from("portfolio_images")
        .select("post_id,storage_path,sort_order")
        .in("post_id", postIds)
        .order("sort_order", { ascending: true });

      if (imgErr) throw imgErr;

      const heroMap = new Map<string, string>();
      for (const r of imgs ?? []) {
        const pid = (r as any).post_id as string;
        if (!heroMap.has(pid)) heroMap.set(pid, (r as any).storage_path as string);
      }

      // 2) 태그(목록 필터용)
      const { data: tagRows, error: tagErr } = await supabase
        .from("portfolio_post_tags")
        .select("post_id, tags(name)")
        .in("post_id", postIds);

      if (tagErr) throw tagErr;

      const tagMap = new Map<string, string[]>();
      for (const r of tagRows ?? []) {
        const pid = (r as any).post_id as string;
        const name = (r as any).tags?.name as string | undefined;
        if (!pid || !name) continue;
        tagMap.set(pid, [...(tagMap.get(pid) ?? []), name]);
      }

      // 3) 비용상세 합계(목록 필터용: 금액대/상세합계)
      const { data: costRows, error: costErr } = await supabase
        .from("portfolio_cost_items")
        .select("post_id, amount")
        .in("post_id", postIds);

      if (costErr) throw costErr;

      const costSumMap = new Map<string, number>();
      for (const r of costRows ?? []) {
        const pid = (r as any).post_id as string;
        const amount = Number((r as any).amount ?? 0) || 0;
        costSumMap.set(pid, (costSumMap.get(pid) ?? 0) + amount);
      }

      const result = postList.map((p: any) => {
        const costItemsSum = costSumMap.get(p.id) ?? 0;

        // ✅ total_cost 정책: total_cost 우선, 없으면 costItemsSum
        const costTotal =
          p.total_cost != null
            ? Number(p.total_cost)
            : (costItemsSum > 0 ? costItemsSum : 0);

        const completionYear = p.construction_year != null ? Number(p.construction_year) : 0;
        const pricePerPyeong = toPricePerPyeong(costTotal, p.area_m2);

        const heroPath = heroMap.get(p.id);
        const imageUrl = heroPath ? publicImageUrl(heroPath) : "";

        const videoUrl = p.video_storage_path ? publicVideoUrl(p.video_storage_path) : null;

        return {
          id: p.id, // uuid string
          title: p.title ?? "프로젝트",

          category: p.scope_type ?? "-", // 시공범위(배지)
          type: p.housing_type ?? "-",   // 주거형태(필터)
          areaSize: toAreaSize(p.area_m2),
          location: toLocation(p.region_sido, p.region_sigungu),
          description: p.description ?? "",

          imageUrl,

          contractorName: p.contractor_name ?? "",
          startDate: p.start_date ?? null,
          endDate: p.end_date ?? null,

          youtubeUrl: p.youtube_url ?? null,
          videoStoragePath: p.video_storage_path ?? null,
          videoUrl,

          tags: tagMap.get(p.id) ?? [],

          costItemsSum,    // ✅ 비용상세 합계(만원)
          costTotal,       // ✅ 총비용(만원)
          pricePerPyeong,  // 만원/평
          completionYear,  // 시공연도
          createdAt: p.created_at ?? null,
        };
      });

      res.json(result);
    } catch (e: any) {
      console.error("portfolio-projects error:", e);
      res.status(500).json({ message: e?.message ?? "Internal server error" });
    }
  });

  // ==========================================
  // ✅ 전시용: GET /api/portfolio-projects/:id (상세)
  // ==========================================
  app.get("/api/portfolio-projects/:id", async (req, res) => {
    try {
      const id = String(req.params.id);

      // 1) post
      const { data: post, error: postErr } = await supabase
        .from("portfolio_posts")
        .select(
          "id,title,region_sido,region_sigungu,construction_year,area_m2,housing_type,scope_type,description,total_cost,contractor_name,start_date,end_date,youtube_url,video_storage_path,created_at"
        )
        .eq("id", id)
        .eq("is_published", true)
        .maybeSingle();

      if (postErr) throw postErr;
      if (!post) return res.status(404).json({ message: "Project not found" });

      // 2) images
      const { data: imgs, error: imgErr } = await supabase
        .from("portfolio_images")
        .select("storage_path,sort_order")
        .eq("post_id", id)
        .order("sort_order", { ascending: true });

      if (imgErr) throw imgErr;

      const images = (imgs ?? []).map((r: any) => publicImageUrl(r.storage_path));
      const hero = images[0] ?? "";

      // 3) tags
      const { data: tagRows, error: tagErr } = await supabase
        .from("portfolio_post_tags")
        .select("tags(name)")
        .eq("post_id", id);

      if (tagErr) throw tagErr;

      const tags = (tagRows ?? []).map((r: any) => r.tags?.name).filter(Boolean);

      // 4) costs
      const { data: costRows, error: costErr } = await supabase
        .from("portfolio_cost_items")
        .select("category,amount,note,created_at")
        .eq("post_id", id)
        .order("created_at", { ascending: true });

      if (costErr) throw costErr;

      const costs = (costRows ?? []).map((c: any) => ({
        category: (c.category ?? "").trim(),
        amount: Number(c.amount ?? 0) || 0, // 만원
        note: c.note ?? "",
      }));

      const costItemsSum = costs.reduce((s: number, c: any) => s + (Number(c.amount) || 0), 0);

      // ✅ total_cost 우선, 없으면 costItemsSum
      const costTotal =
        post.total_cost != null
          ? Number(post.total_cost)
          : (costItemsSum > 0 ? costItemsSum : 0);

      const completionYear = post.construction_year != null ? Number(post.construction_year) : 0;
      const pricePerPyeong = toPricePerPyeong(costTotal, post.area_m2);

      // 5) video
      const videoUrl = post.video_storage_path ? publicVideoUrl(post.video_storage_path) : null;

      res.json({
        id: post.id,
        title: post.title ?? "프로젝트",

        category: post.scope_type ?? "-",
        type: post.housing_type ?? "-",
        areaSize: toAreaSize(post.area_m2),
        location: toLocation(post.region_sido, post.region_sigungu),
        description: post.description ?? "",

        imageUrl: hero,
        images,

        contractorName: post.contractor_name ?? "",
        startDate: post.start_date ?? null,
        endDate: post.end_date ?? null,

        youtubeUrl: post.youtube_url ?? null,
        videoStoragePath: post.video_storage_path ?? null,
        videoUrl,

        tags,
        costs,
        costItemsSum,

        costTotal,
        pricePerPyeong,
        completionYear,
        createdAt: post.created_at ?? null,
      });
    } catch (e: any) {
      console.error("portfolio-project detail error:", e);
      res.status(500).json({ message: e?.message ?? "Internal server error" });
    }
  });

  return httpServer;
}