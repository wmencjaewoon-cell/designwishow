import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useProjects } from "@/hooks/use-projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, RotateCcw } from "lucide-react";

export function Portfolio() {
  const { data: projects, isLoading } = useProjects();
  
  const [filters, setFilters] = useState({
    area: "all",
    type: "all",
    cost: "all",
    pricePerPyeong: "all",
    year: "all",
    search: ""
  });

  const filteredProjects = useMemo(() => {
    if (!projects) return [];
    return projects.filter(p => {
      const matchSearch = p.title.toLowerCase().includes(filters.search.toLowerCase()) || 
                          p.location.toLowerCase().includes(filters.search.toLowerCase());
      
      const matchArea = filters.area === "all" ? true : (() => {
        const areaNum = parseInt(p.areaSize);
        if (isNaN(areaNum)) return true;
        return filters.area === "20" ? areaNum < 20 :
               filters.area === "20-30" ? areaNum >= 20 && areaNum < 30 :
               filters.area === "30-40" ? areaNum >= 30 && areaNum < 40 :
               filters.area === "40-50" ? areaNum >= 40 && areaNum < 50 :
               areaNum >= 50;
      })();

      const matchType = filters.type === "all" ? true : p.type === filters.type;
      
      const matchCost = filters.cost === "all" ? true :
        filters.cost === "3000" ? p.costTotal < 3000 :
        filters.cost === "3000-5000" ? p.costTotal >= 3000 && p.costTotal < 5000 :
        filters.cost === "5000-8000" ? p.costTotal >= 5000 && p.costTotal < 8000 :
        filters.cost === "8000-12000" ? p.costTotal >= 8000 && p.costTotal < 12000 :
        p.costTotal >= 12000;

      const matchPrice = filters.pricePerPyeong === "all" ? true :
        filters.pricePerPyeong === "150" ? p.pricePerPyeong < 150 :
        filters.pricePerPyeong === "150-200" ? p.pricePerPyeong >= 150 && p.pricePerPyeong < 200 :
        filters.pricePerPyeong === "200-250" ? p.pricePerPyeong >= 200 && p.pricePerPyeong < 250 :
        p.pricePerPyeong >= 250;

      const matchYear = filters.year === "all" ? true : p.completionYear === parseInt(filters.year);

      return matchSearch && matchArea && matchType && matchCost && matchPrice && matchYear;
    });
  }, [projects, filters]);

  const resetFilters = () => setFilters({ area: "all", type: "all", cost: "all", pricePerPyeong: "all", year: "all", search: "" });

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 font-serif">Portfolio</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            디자인위쇼의 감각적인 공간 디자인 시공 사례를 필터를 통해 상세히 확인해보세요.
          </p>
        </motion.div>

        {/* Filters Section */}
        <div className="bg-card p-8 rounded-[2rem] border shadow-sm mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-muted-foreground ml-1">평형</label>
              <Select value={filters.area} onValueChange={(v) => setFilters(f => ({ ...f, area: v }))}>
                <SelectTrigger className="rounded-xl h-12">
                  <SelectValue placeholder="전체 평형" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">전체 평형</SelectItem>
                  <SelectItem value="20">20평 미만</SelectItem>
                  <SelectItem value="20-30">20~30평</SelectItem>
                  <SelectItem value="30-40">30~40평</SelectItem>
                  <SelectItem value="40-50">40~50평</SelectItem>
                  <SelectItem value="50">50평 이상</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-muted-foreground ml-1">타입</label>
              <Select value={filters.type} onValueChange={(v) => setFilters(f => ({ ...f, type: v }))}>
                <SelectTrigger className="rounded-xl h-12">
                  <SelectValue placeholder="전체 타입" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">전체 타입</SelectItem>
                  <SelectItem value="아파트">아파트</SelectItem>
                  <SelectItem value="오피스텔">오피스텔</SelectItem>
                  <SelectItem value="빌라">빌라</SelectItem>
                  <SelectItem value="주택">주택</SelectItem>
                  <SelectItem value="상가">상가</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-muted-foreground ml-1">비용</label>
              <Select value={filters.cost} onValueChange={(v) => setFilters(f => ({ ...f, cost: v }))}>
                <SelectTrigger className="rounded-xl h-12">
                  <SelectValue placeholder="전체 비용" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">전체 비용</SelectItem>
                  <SelectItem value="3000">3,000만원 미만</SelectItem>
                  <SelectItem value="3000-5000">3,000~5,000만원</SelectItem>
                  <SelectItem value="5000-8000">5,000~8,000만원</SelectItem>
                  <SelectItem value="8000-12000">8,000~1.2억원</SelectItem>
                  <SelectItem value="12000">1.2억원 이상</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-muted-foreground ml-1">평당가</label>
              <Select value={filters.pricePerPyeong} onValueChange={(v) => setFilters(f => ({ ...f, pricePerPyeong: v }))}>
                <SelectTrigger className="rounded-xl h-12">
                  <SelectValue placeholder="전체 평당가" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">전체 평당가</SelectItem>
                  <SelectItem value="150">150만원 미만</SelectItem>
                  <SelectItem value="150-200">150~200만원</SelectItem>
                  <SelectItem value="200-250">200~250만원</SelectItem>
                  <SelectItem value="250">250만원 이상</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-muted-foreground ml-1">준공연도</label>
              <Select value={filters.year} onValueChange={(v) => setFilters(f => ({ ...f, year: v }))}>
                <SelectTrigger className="rounded-xl h-12">
                  <SelectValue placeholder="전체 연도" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">전체 연도</SelectItem>
                  <SelectItem value="2024">2024년</SelectItem>
                  <SelectItem value="2023">2023년</SelectItem>
                  <SelectItem value="2022">2022년</SelectItem>
                  <SelectItem value="2021">2021년</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input 
                className="pl-12 rounded-xl h-12 border-muted-foreground/20 focus:border-primary transition-all"
                placeholder="검색어를 입력하세요 (예: 한남동, 아파트...)"
                value={filters.search}
                onChange={(e) => setFilters(f => ({ ...f, search: e.target.value }))}
              />
            </div>
            <button 
              onClick={resetFilters}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border hover:bg-secondary transition-colors font-medium text-muted-foreground whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" /> 필터 초기화
            </button>
          </div>
        </div>
        
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-muted rounded-[2rem] aspect-[4/3] mb-6"></div>
                <div className="h-8 bg-muted rounded-xl w-3/4 mb-4"></div>
                <div className="h-6 bg-muted rounded-lg w-1/2"></div>
              </div>
            ))}
          </div>
        ) : filteredProjects && filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-secondary/20 rounded-[3rem] border border-dashed">
            <p className="text-xl text-muted-foreground">조건에 맞는 시공 사례가 없습니다.</p>
            <button 
              onClick={resetFilters}
              className="mt-6 text-primary font-bold hover:underline"
            >
              모든 사례 보기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
