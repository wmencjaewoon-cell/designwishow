import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck, Ruler } from "lucide-react";
import { useProjects } from "@/hooks/use-projects";
import { ProjectCard } from "@/components/ProjectCard";

export function Home() {
  const { data: projects, isLoading } = useProjects();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (projects && projects.length > 0) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % projects.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [projects]);

  const featuredProjects = projects?.slice(0, 12) || [];

  return (
    <div className="w-full">
      {/* Hero Section - Slideshow */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-black">
        <AnimatePresence mode="wait">
          {projects && projects.length > 0 ? (
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0"
            >
              <img
                src={projects[currentSlide].imageUrl}
                alt={projects[currentSlide].title}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
            </motion.div>
          ) : (
            <div className="absolute inset-0 bg-neutral-900" />
          )}
        </AnimatePresence>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium mb-6">
              프리미엄 인테리어의 새로운 기준
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 text-balance font-serif">
              당신의 일상이<br />작품이 되는 공간
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto mb-12 text-balance leading-relaxed">
              투명한 정찰제와 직영 책임 시공으로<br />가장 완벽한 인테리어 경험을 제공합니다.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                href="/estimate"
                className="px-10 py-5 rounded-full bg-primary text-primary-foreground font-bold text-xl shadow-2xl hover:scale-105 transition-transform duration-300 w-full sm:w-auto"
              >
                무료 견적 받기
              </Link>
              <Link
                href="/projects"
                className="px-10 py-5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium text-xl hover:bg-white/20 transition-all duration-300 w-full sm:w-auto flex items-center justify-center gap-2"
              >
                포트폴리오 보기 <ArrowRight className="w-6 h-6" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {projects?.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all ${idx === currentSlide ? "bg-white w-8" : "bg-white/30"}`}
            />
          ))}
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl font-bold text-foreground mb-6 font-serif tracking-tight">왜 디자인위쇼를 선택할까요?</h2>
            <p className="text-xl text-muted-foreground">업계 유일의 시스템으로 투명하고 안전한 시공을 약속합니다.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <CheckCircle2 className="w-8 h-8" />, title: "투명한 정찰제", desc: "자체 개발한 스케치인 시스템으로 자재부터 시공비까지 100% 공개된 투명한 견적을 제공합니다." },
              { icon: <ShieldCheck className="w-8 h-8" />, title: "직영 책임 시공", desc: "하청이 아닌 본사 소속 전문 시공팀이 직접 현장을 관리하여 최상의 마감 품질을 보장합니다." },
              { icon: <Ruler className="w-8 h-8" />, title: "퍼스널 디자인", desc: "고객의 라이프스타일과 취향을 분석하여 세상에 단 하나뿐인 맞춤형 공간을 디자인합니다." }
            ].map((value, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-card p-10 rounded-[2.5rem] shadow-sm border border-border/50 hover:shadow-xl transition-all duration-500"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center mb-8 text-primary">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects - 3x4 Grid */}
      <section className="py-32 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-20">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6 font-serif tracking-tight">시공 프로젝트</h2>
              <p className="text-xl text-muted-foreground">디자인위쇼가 완성한 아름다운 공간들을 만나보세요.</p>
            </div>
            <Link href="/projects" className="hidden md:flex items-center gap-3 text-primary font-bold text-lg hover:underline group">
              더 많은 시공사례보기 <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-muted rounded-[2rem] aspect-[4/3] mb-6"></div>
                  <div className="h-8 bg-muted rounded-xl w-3/4 mb-4"></div>
                  <div className="h-6 bg-muted rounded-lg w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          )}

          <div className="mt-20 text-center">
            <Link href="/projects" className="inline-flex items-center gap-3 px-10 py-5 rounded-full border-2 border-primary text-primary font-bold text-xl hover:bg-primary hover:text-primary-foreground transition-all">
              더 많은 시공사례보기 <ArrowRight className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
