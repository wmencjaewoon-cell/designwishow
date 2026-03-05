import { useQuery } from "@tanstack/react-query";

export type PortfolioProject = {
  id: string;
  title: string;

  category: string;
  type: string;
  areaSize: string;
  location: string;
  description: string;

  imageUrl: string;
  images?: string[];

  // ✅ 추가
  contractorName?: string;
  startDate?: string | null;
  endDate?: string | null;

  youtubeUrl?: string | null;
  videoStoragePath?: string | null;
  videoUrl?: string | null;

  tags?: string[];

  costs?: Array<{ category: string; amount: number; note?: string }>;
  costItemsSum?: number;

  costTotal: number;
  pricePerPyeong: number;
  completionYear: number;
  createdAt?: string | null;
};

export function useProjects() {
  return useQuery<PortfolioProject[]>({
    queryKey: ["portfolio-projects"],
    queryFn: async () => {
      const res = await fetch("/api/portfolio-projects");
      if (!res.ok) throw new Error("Failed to load portfolio projects");
      return res.json();
    },
  });
}

export function useProject(id: string) {
  return useQuery<PortfolioProject>({
    queryKey: ["portfolio-project", id],
    enabled: !!id,
    queryFn: async () => {
      const res = await fetch(`/api/portfolio-projects/${id}`);
      if (!res.ok) throw new Error("Failed to load portfolio project");
      return res.json();
    },
  });
}