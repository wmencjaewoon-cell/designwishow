import { motion } from "framer-motion";
import { Link } from "wouter";
import { Hammer } from "lucide-react";

export default function PendingPage({ title }: { title: string }) {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
          <Hammer className="w-10 h-10" />
        </div>
        <h1 className="text-3xl font-bold mb-4">{title}</h1>
        <p className="text-muted-foreground text-lg mb-8">
          현재 페이지를 준비 중입니다. <br />
          더 나은 서비스로 곧 찾아뵙겠습니다.
        </p>
        <Link href="/">
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-bold hover:scale-105 transition-transform">
            홈으로 돌아가기
          </button>
        </Link>
      </motion.div>
    </div>
  );
}
