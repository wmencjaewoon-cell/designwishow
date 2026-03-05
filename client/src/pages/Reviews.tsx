import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useReviews } from "@/hooks/use-reviews";

export function Reviews() {
  const { data: reviews, isLoading } = useReviews();

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif">Customer Reviews</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            오하우스와 함께 아름다운 공간을 만든 고객님들의 진솔한 후기입니다.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 bg-muted rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : reviews && reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card p-8 rounded-3xl border border-border shadow-sm hover:shadow-lg transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-muted"
                      }`}
                    />
                  ))}
                </div>
                <h3 className="text-xl font-bold mb-3">{review.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6 line-clamp-4">
                  {review.content}
                </p>
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <span className="font-medium text-foreground">{review.authorName} 고객님</span>
                  <span className="text-sm text-muted-foreground">
                    {new Date(review.createdAt || Date.now()).toLocaleDateString('ko-KR')}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 text-muted-foreground">
            <p>등록된 후기가 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
}
