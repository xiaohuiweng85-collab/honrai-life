'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const articles = [
  '山口，一家百年面包店',
  '日本为什么还有这么多夫妻店',
  '茶的甘甜，为什么中日完全不同',
  '去星野村，不是为了旅游',
];

export default function LatestArticles() {
  return (
    <section className="section-padding bg-honrai-bg border-t border-honrai-tea/30">
      <div className="container-honrai">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-honrai-wood mb-8">最新文章</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((article, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="pb-6 border-b border-honrai-tea/30 hover:border-honrai-green/30 transition-colors cursor-pointer"
              >
                <p className="text-honrai-text font-medium mb-2">●</p>
                <Link href="#" className="group">
                  <h3 className="font-serif text-lg font-semibold text-honrai-text group-hover:text-honrai-green transition-colors">
                    {article}
                  </h3>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
