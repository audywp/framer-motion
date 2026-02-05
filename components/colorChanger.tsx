'use client';

import { motion } from 'motion/react';
import { useState } from 'react';

const colors = ['#8b5cf6', '#ec4899', '#06b6d4', '#10b981', '#f59e0b'];
export default function ColorChanger() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const handleCurrentIdx = () => {
    if (colors.length !== currentIdx + 1) setCurrentIdx(currentIdx + 1);
    else setCurrentIdx(0);
  };

  return (
    <motion.div
      onClick={handleCurrentIdx}
      className='w-24 h-24 rounded-md'
      animate={{ backgroundColor: colors[currentIdx] }}
    >
      Color {currentIdx + 1}
    </motion.div>
  );
}
