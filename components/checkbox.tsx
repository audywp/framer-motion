'use client';

import { useState } from 'react';
import { motion } from 'motion/react';

export function CheckBox() {
  const [isOn, setIsOn] = useState(false);

  return (
    <motion.div
      className='w-40 h-20 rounded-md'
      animate={{ backgroundColor: isOn ? '#22c55e' : '#64748b' }}
      onClick={() => setIsOn(!isOn)}
    >
      <motion.div
        className='w-20 h-20 rounded-full bg-white'
        animate={{ x: isOn ? 60 : 0 }}
      />
    </motion.div>
  );
}
