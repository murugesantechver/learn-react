
import { motion } from "framer-motion";
import PageWrapper from "../components/PageWrapper";

export default function Home() {
  return (
    <PageWrapper>
      <section className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl font-bold"
          >
            We Build Software
          </motion.h1>
          <p className="mt-4 text-gray-400">
            Modern, scalable, and reliable solutions
          </p>
        </div>
      </section>
    </PageWrapper>
  );
}
