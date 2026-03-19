import { Star } from "lucide-react";
import { motion } from "framer-motion";

interface TestimonialCardProps {
  name: string;
  course: string;
  text: string;
  delay?: number;
}

export default function TestimonialCard({ name, course, text, delay = 0 }: TestimonialCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className="bg-card p-6 md:p-8 rounded-3xl shadow-lg shadow-primary/5 border border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="text-foreground text-lg leading-relaxed mb-6 italic">"{text}"</p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold text-lg font-display">
          {name.charAt(0)}
        </div>
        <div>
          <h4 className="font-bold text-foreground">{name}</h4>
          <p className="text-sm text-primary font-medium">{course}</p>
        </div>
      </div>
    </motion.div>
  );
}
