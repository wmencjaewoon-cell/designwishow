import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useCreateConsultation } from "@/hooks/use-consultations";
import { insertConsultationSchema } from "@shared/schema";

type EstimateFormData = z.infer<typeof insertConsultationSchema>;

export function Estimate() {
  const { mutate, isPending, isSuccess } = useCreateConsultation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EstimateFormData>({
    resolver: zodResolver(insertConsultationSchema),
    defaultValues: {
      status: "대기중"
    }
  });

  const onSubmit = (data: EstimateFormData) => {
    mutate(data);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background pt-32 pb-24 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full mx-4 bg-card p-10 rounded-3xl border border-border shadow-xl text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold mb-4">견적 문의가 접수되었습니다</h2>
          <p className="text-muted-foreground mb-8">
            입력해주신 연락처로 담당자가 확인 후 빠른 시일 내에 연락드리겠습니다. 감사합니다.
          </p>
          <button
            onClick={() => window.location.href = '/'}
            className="w-full py-4 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 transition-colors"
          >
            홈으로 돌아가기
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary/30 pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif">무료 견적 문의</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            원하시는 인테리어 정보를 남겨주시면, 투명하고 정확한 가견적을 안내해 드립니다.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card p-8 md:p-12 rounded-3xl border border-border shadow-lg"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">이름 <span className="text-destructive">*</span></label>
                <input
                  {...register("name")}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none"
                  placeholder="홍길동"
                />
                {errors.name && <p className="text-destructive text-sm">{errors.name.message}</p>}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">연락처 <span className="text-destructive">*</span></label>
                <input
                  {...register("phone")}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none"
                  placeholder="010-0000-0000"
                />
                {errors.phone && <p className="text-destructive text-sm">{errors.phone.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-border pt-8">
              {/* Property Type */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">주거 형태 <span className="text-destructive">*</span></label>
                <select
                  {...register("propertyType")}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none"
                >
                  <option value="">선택해주세요</option>
                  <option value="아파트">아파트</option>
                  <option value="빌라/주택">빌라/주택</option>
                  <option value="상업공간">상업공간</option>
                </select>
                {errors.propertyType && <p className="text-destructive text-sm">{errors.propertyType.message}</p>}
              </div>

              {/* Area Size */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">평형 <span className="text-destructive">*</span></label>
                <input
                  {...register("areaSize")}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none"
                  placeholder="예: 32평"
                />
                {errors.areaSize && <p className="text-destructive text-sm">{errors.areaSize.message}</p>}
              </div>

              {/* Budget */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">예산 <span className="text-destructive">*</span></label>
                <select
                  {...register("budget")}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none"
                >
                  <option value="">선택해주세요</option>
                  <option value="3천만원 미만">3천만원 미만</option>
                  <option value="3천~5천만원">3천~5천만원</option>
                  <option value="5천~1억원">5천~1억원</option>
                  <option value="1억원 이상">1억원 이상</option>
                </select>
                {errors.budget && <p className="text-destructive text-sm">{errors.budget.message}</p>}
              </div>
            </div>

            {/* Details */}
            <div className="space-y-2 border-t border-border pt-8">
              <label className="text-sm font-bold text-foreground">요청사항 <span className="text-destructive">*</span></label>
              <textarea
                {...register("details")}
                rows={5}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none resize-none"
                placeholder="원하시는 스타일, 특별히 신경 쓰고 싶은 부분 등 자유롭게 작성해주세요."
              />
              {errors.details && <p className="text-destructive text-sm">{errors.details.message}</p>}
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isPending}
                className="w-full py-4 bg-primary text-primary-foreground text-lg rounded-xl font-bold shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isPending ? "접수 중..." : "무료 견적 신청하기"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
