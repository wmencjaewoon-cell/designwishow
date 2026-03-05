import {
  projects,
  reviews,
  consultations,
  type Project,
  type InsertProject,
  type Review,
  type InsertReview,
  type Consultation,
  type InsertConsultation,
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getProjects(): Promise<Project[]>;
  getProject(id: number): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  getReviews(): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  createConsultation(consultation: InsertConsultation): Promise<Consultation>;
}

const USE_DB = process.env.USE_DB === "true";

// --------------------
// ✅ Memory Storage (DB 없이)
// --------------------
class MemoryStorage implements IStorage {
  private projects: Project[] = [
    // @shared/schema의 Project 타입에 맞춰 최소 필드만 맞추기 어렵다면 any로 바꿔도 됨
    // 여기서는 seed 데이터랑 비슷하게 채워둠(없는 필드는 as any로 처리)
    {
      id: 1,
      title: "한남동 더 힐 85평형",
      category: "아파트",
      type: "아파트",
      areaSize: "85",
      location: "서울시 용산구 한남동",
      description: "DB 없이 실행 중(메모리 데이터)",
      imageUrl:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      costTotal: 25000,
      pricePerPyeong: 295,
      completionYear: 2023,
      createdAt: new Date(),
    } as any,
  ];

  private reviews: Review[] = [] as any;
  private consultations: Consultation[] = [] as any;

  async getProjects() {
    return this.projects;
  }

  async getProject(id: number) {
    return this.projects.find((p: any) => p.id === id);
  }

  async createProject(project: InsertProject) {
    const created = {
      id: Date.now(),
      ...project,
      createdAt: new Date(),
    } as any as Project;

    this.projects.unshift(created);
    return created;
  }

  async getReviews() {
    return this.reviews;
  }

  async createReview(review: InsertReview) {
    const created = {
      id: Date.now(),
      ...review,
      createdAt: new Date(),
    } as any as Review;

    this.reviews.unshift(created);
    return created;
  }

  async createConsultation(consultation: InsertConsultation) {
    const created = {
      id: Date.now(),
      ...consultation,
      status: "대기중",
      createdAt: new Date(),
    } as any as Consultation;

    this.consultations.unshift(created);
    return created;
  }
}

// --------------------
// ✅ Database Storage (USE_DB=true 일 때만 로드/실행)
// --------------------
export class DatabaseStorage implements IStorage {
  private dbPromise = this.getDb();

  private async getDb() {
    // DB 모드일 때만 ./db를 import (DATABASE_URL throw 회피)
    const mod = await import("./db");
    return mod.db;
  }

  private async seed() {
    const db = await this.dbPromise;

    const existingProjects = await db.select().from(projects);
    if (existingProjects.length === 0) {
      const sampleProjects: InsertProject[] = [
        {
          title: "한남동 더 힐 85평형",
          category: "아파트",
          type: "아파트",
          areaSize: "85",
          location: "서울시 용산구 한남동",
          description:
            "고급스러운 무드와 현대적인 감각이 어우러진 하이엔드 주거 공간",
          imageUrl:
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
          costTotal: 25000,
          pricePerPyeong: 295,
          completionYear: 2023,
        },
        {
          title: "반포 자이 32평형",
          category: "아파트",
          type: "아파트",
          areaSize: "32",
          location: "서울시 서초구 반포동",
          description:
            "미니멀리즘을 바탕으로 한 화이트 & 우드 톤의 따뜻한 보금자리",
          imageUrl:
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
          costTotal: 6400,
          pricePerPyeong: 200,
          completionYear: 2024,
        },
        {
          title: "성수동 카페 '어라운드'",
          category: "상업공간",
          type: "상가",
          areaSize: "45",
          location: "서울시 성동구 성수동",
          description:
            "인더스트리얼 무드와 식물이 조화를 이루는 감각적인 카페 공간",
          imageUrl:
            "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
          costTotal: 9000,
          pricePerPyeong: 200,
          completionYear: 2023,
        },
        {
          title: "판교 단독주택 '루시드'",
          category: "주택",
          type: "단독주택",
          areaSize: "60",
          location: "경기도 성남시 판교동",
          description: "자연 채광을 극대화한 오픈 플랜 구조의 모던 단독주택",
          imageUrl:
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
          costTotal: 15000,
          pricePerPyeong: 250,
          completionYear: 2024,
        },
      ];

      for (const p of sampleProjects) {
        await db.insert(projects).values(p);
      }
    }
  }

  private seeded = false;
  private async ensureSeeded() {
    if (this.seeded) return;
    await this.seed();
    this.seeded = true;
  }

  async getProjects(): Promise<Project[]> {
    await this.ensureSeeded();
    const db = await this.dbPromise;
    return await db.select().from(projects);
  }

  async getProject(id: number): Promise<Project | undefined> {
    await this.ensureSeeded();
    const db = await this.dbPromise;
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project;
  }

  async createProject(project: InsertProject): Promise<Project> {
    const db = await this.dbPromise;
    const [created] = await db.insert(projects).values(project).returning();
    return created;
  }

  async getReviews(): Promise<Review[]> {
    const db = await this.dbPromise;
    return await db.select().from(reviews);
  }

  async createReview(review: InsertReview): Promise<Review> {
    const db = await this.dbPromise;
    const [created] = await db.insert(reviews).values(review).returning();
    return created;
  }

  async createConsultation(
    consultation: InsertConsultation,
  ): Promise<Consultation> {
    const db = await this.dbPromise;
    const [created] = await db
      .insert(consultations)
      .values(consultation)
      .returning();
    return created;
  }
}

// ✅ 여기서 최종 선택
export const storage: IStorage = USE_DB ? new DatabaseStorage() : new MemoryStorage();