'use client';
import { AnimatePresence, motion, Variants } from 'motion/react';
import { useState } from 'react';
import { animateVariant } from './_variant';

export default function ExitProps() {
  const [show, setIsShow] = useState(false);

  const handleShow = () => {
    setIsShow(!show);
  };

  return (
    <div className='flex flex-col gap-8'>
      <button onClick={handleShow}>{show ? 'hide' : 'show'}</button>
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, originY: 1, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0, y: -20 }}
            transition={{
              duration: 1,
              ease: 'easeOut',
            }}
            className='h-40 w-40 bg-amber-700'
          />
        )}
      </AnimatePresence>

      <motion.div
        variants={animateVariant}
        initial='defaultAnimation'
        animate={show ? 'main' : 'secondary'}
        exit='main'
        transition={{
          duration: 1,
          ease: 'easeOut',
        }}
        whileTap='main'
        className='h-40 w-40 bg-amber-700'
      />
    </div>
  );
}
