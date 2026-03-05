import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { InsertConsultation } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useCreateConsultation() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertConsultation) => {
      const validated = api.consultations.create.input.parse(data);
      const res = await fetch(api.consultations.create.path, {
        method: api.consultations.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.consultations.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to submit consultation");
      }
      return api.consultations.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "견적 문의가 접수되었습니다.",
        description: "담당자가 확인 후 빠른 시일 내에 연락드리겠습니다.",
      });
    },
    onError: (error) => {
      toast({
        title: "접수 실패",
        description: error.message || "오류가 발생했습니다. 다시 시도해주세요.",
        variant: "destructive",
      });
    }
  });
}
