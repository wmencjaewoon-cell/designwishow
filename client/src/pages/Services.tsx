import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const services = [
  {
    name: "라이트 (Lite)",
    price: "평당 100만원~",
    description: "필수적인 부분만 합리적으로 개선하는 실속형 패키지",
    features: ["기본 도배/장판", "주방/욕실 부분 리모델링", "기본 조명 교체", "친환경 자재 사용"],
    color: "bg-slate-50"
  },
  {
    name: "베이직 (Basic)",
    price: "평당 150만원~",
    description: "전체적인 분위기를 완성도 있게 바꾸는 표준 패키지",
    features: ["전체 확장 및 단열", "맞춤 가구 제작", "시스템 에어컨 설치", "전문 디자이너 1:1 매칭", "A/S 2년 보장"],
    color: "bg-primary/5",
    highlight: true
  },
  {
    name: "프리미엄 (Premium)",
    price: "평당 250만원~",
    description: "최고급 자재와 커스텀 디자인이 적용되는 하이엔드 패키지",
    features: ["수입 최고급 자재", "구조 변경 및 공간 재구성", "스마트 홈 시스템", "수석 디자이너 전담", "A/S 5년 보장"],
    color: "bg-slate-900 text-white"
  }
];

export default function Services() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 font-serif">서비스 안내</h1>
          <p className="text-xl text-muted-foreground">디자인위쇼만의 차별화된 세 가지 플랜을 제안합니다.</p>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-10 rounded-[2.5rem] border ${s.color} ${s.highlight ? 'ring-2 ring-primary relative overflow-hidden' : ''}`}
            >
              {s.highlight && <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 text-sm font-bold rounded-bl-xl">BEST</div>}
              <h3 className="text-2xl font-bold mb-2">{s.name}</h3>
              <p className="text-primary font-bold text-xl mb-6">{s.price}</p>
              <p className={`${s.name === '프리미엄 (Premium)' ? 'text-slate-300' : 'text-muted-foreground'} mb-8`}>{s.description}</p>
              <ul className="space-y-4 mb-10">
                {s.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Principles */}
        <div className="bg-slate-50 p-12 rounded-[3rem] mb-24">
          <h2 className="text-3xl font-bold mb-12 text-center font-serif">디자인위쇼의 원칙</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-xl font-bold mb-4">01. 투명한 정찰제</h4>
              <p className="text-muted-foreground leading-relaxed">자재 선정부터 시공 인건비까지 모든 내역을 투명하게 공개하여 신뢰할 수 있는 견적을 약속합니다.</p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-4">02. 직영 책임 시공</h4>
              <p className="text-muted-foreground leading-relaxed">외주 하청이 아닌 본사 소속 전문 시공팀이 처음부터 끝까지 책임지고 고품질 마감을 완성합니다.</p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-4">03. 철저한 사후 관리</h4>
              <p className="text-muted-foreground leading-relaxed">시공 완료 후에도 정기적인 점검과 신속한 A/S 시스템을 통해 오랫동안 만족스러운 공간을 유지해드립니다.</p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-4">04. 맞춤형 공간 큐레이션</h4>
              <p className="text-muted-foreground leading-relaxed">고객님의 라이프스타일을 심도 있게 분석하여 심미성과 실용성을 모두 잡은 최적의 공간을 제안합니다.</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/estimate">
            <button className="px-12 py-5 bg-primary text-primary-foreground rounded-full font-bold text-xl hover:scale-105 transition-transform flex items-center gap-3 mx-auto shadow-xl">
              지금 바로 상담 신청하기 <ArrowRight className="w-6 h-6" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
