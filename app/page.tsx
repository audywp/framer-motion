import { CheckBox } from '@/components/checkbox';
import ColorChanger from '@/components/colorChanger';
import ExitProps from '@/components/exitProps';
import * as motion from 'motion/react-client';

export default function Home() {
  return (
    <div className='flex flex-col gap-4 justify-center items-center h-screen'>
      <motion.div
        whileHover={{
          scale: 2.5,
          opacity: 0,
        }}
        className='bg-amber-400 px-4 py-6 flex justify-center items-center'
      >
        Hover me
      </motion.div>

      <motion.button
        whileTap={{
          scale: 2.5,
        }}
        className='bg-amber-400 px-4 py-6 flex justify-center items-center'
      >
        Click me
      </motion.button>

      <motion.div
        animate={{
          x: -100, // sumbu horizantal
          y: 80, // sumbe vertical atas ke bawah
          rotate: 90, // di putar valye nya pakai derajat
          skewX: 200, // di tarik dari sumbu garis miring
        }}
        className='bg-amber-400 px-4 py-6 flex justify-center items-center'
      >
        Automated animation tanpa gesture
      </motion.div>

      <motion.div
        animate={{
          x: 200, // sumbu horizantal

          rotate: 360, // di putar valye nya pakai derajat
        }}
        transition={{
          duration: 2,
        }}
        className='bg-amber-400 px-4 py-6 flex justify-center items-center'
      >
        Challenge
      </motion.div>

      <motion.div
        className='bg-amber-400 px-4 py-6 flex justify-center items-center'
        animate={{
          background: 'linear-gradient(45deg, #0000ff, #fff)',
        }}
      />

      <CheckBox />

      <div className='flex gap-8'>
        <motion.div
          animate={{ x: 30 }}
          transition={{
            duration: 0.5,
          }}
          className='h-24 w-24 rounded-md bg-red-600'
        />
        <motion.div
          animate={{ y: -30 }}
          transition={{
            duration: 0.7,
          }}
          className='h-24 w-24 rounded-md bg-purple-600'
        />
        <motion.div
          animate={{ scale: 1.3 }}
          transition={{
            duration: 0.4,
          }}
          className='h-24 w-24 rounded-md bg-green-600'
        />
        <motion.div
          animate={{ rotate: 180 }}
          transition={{
            duration: 2,
          }}
          className='h-24 w-24 rounded-md bg-orange-600'
        />

        <motion.div
          initial={{ x: 200, scale: 0.5 }}
          animate={{ x: 0, scale: 1 }}
          transition={{
            duration: 2,
          }}
          className='h-24 w-24 rounded-md bg-orange-600 transform-x-20'
        >
          ini yang baru
        </motion.div>
      </div>
      <div className='flex gap-4'>
        {new Array(5).fill(null).map((_, idx) => {
          return (
            <motion.div
              key={idx}
              className='h-24 w-4 bg-blue-500 rounded-full'
              initial={{
                originY: 1,
                scaleY: 0,
              }}
              animate={{ scaleY: 1 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
                ease: 'easeOut',
              }}
            />
          );
        })}

        <motion.div
          initial={{ x: 200, scale: 0.5 }}
          animate={{ x: 0, scale: 1 }}
          transition={{
            duration: 2,
            type: 'spring',
            stiffness: 100,
            damping: 10,
          }}
          className='h-24 w-24 rounded-md bg-orange-600 transform-x-20'
        >
          Spring
        </motion.div>

        {/* <motion.div
          initial={{ x: 200, scale: 0.5 }}
          animate={{ x: 0, scale: 1 }}
          transition={{
            duration: 2,
            type: 'inertia',
            velocity: 5,
          }}
          className='h-24 w-24 rounded-md bg-orange-600 transform-x-20'
        >
          Spring
        </motion.div> */}

        <motion.div
          initial={{ x: 200, scale: 0.5 }}
          animate={{ x: 0, scale: 1 }}
          transition={{
            duration: 2,
            ease: 'easeIn',
          }}
          className='h-24 w-24 rounded-md bg-orange-600 transform-x-20'
        >
          Ease in
        </motion.div>

        <motion.div
          initial={{ x: 200, scale: 0.5 }}
          animate={{ x: 0, scale: 1 }}
          transition={{
            duration: 2,
            ease: 'easeOut',
          }}
          className='h-24 w-24 rounded-md bg-orange-600 transform-x-20'
        >
          Ease Out
        </motion.div>

        <motion.div
          initial={{ x: 200, scale: 0.5 }}
          animate={{ x: 0, scale: 1 }}
          transition={{
            duration: 2,
            ease: 'easeInOut',
          }}
          className='h-24 w-24 rounded-md bg-orange-600 transform-x-20'
        >
          Ease In Out
        </motion.div>

        <motion.div
          initial={{ x: 200, scale: 0.5 }}
          animate={{ x: 0, scale: 1 }}
          transition={{
            duration: 2,
            ease: 'circIn',
          }}
          className='h-24 w-24 rounded-md bg-orange-600 transform-x-20'
        >
          circln
        </motion.div>
        <motion.div
          initial={{ x: 200, scale: 0.5 }}
          animate={{ x: 0, scale: 1 }}
          transition={{
            duration: 2,
            ease: 'circOut',
          }}
          className='h-24 w-24 rounded-md bg-orange-600 transform-x-20'
        >
          circln
        </motion.div>

        <motion.div
          initial={{ x: 200, scale: 0.5 }}
          animate={{ x: 0, scale: 1 }}
          transition={{
            duration: 2,
            ease: 'backIn',
          }}
          className='h-24 w-24 rounded-md bg-orange-600 transform-x-20'
        >
          circln
        </motion.div>

        <motion.div
          initial={{ x: 200, scale: 0.5 }}
          animate={{ x: 0, scale: 1 }}
          transition={{
            duration: 2,
            ease: 'backOut',
          }}
          className='h-24 w-24 rounded-md bg-orange-600 transform-x-20'
        >
          circln
        </motion.div>
        <motion.div
          initial={{ x: 200, scale: 0.5 }}
          animate={{ x: 0, scale: 1 }}
          transition={{
            duration: 2,
            ease: 'anticipate',
          }}
          className='h-24 w-24 rounded-md bg-orange-600 transform-x-20'
        >
          circln
        </motion.div>

        <motion.div
          initial={{ x: 200, scale: 0.5 }}
          animate={{ x: 0, scale: 1 }}
          transition={{
            duration: 2,
            ease: [0.07, 0.76, 0.88, 0.16],
          }}
          className='h-24 w-24 rounded-md bg-orange-600 transform-x-20'
        >
          Cubic Bezier
        </motion.div>
      </div>

      <motion.div
        animate={{ x: [0, 25, 50, 75, 50, 25, 0], y: [0, 20, 40, 50, 40, 20, 0] }}
        transition={{
          duration: 2,
          ease: 'easeOut',
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        className='h-24 w-24 rounded-md bg-orange-600 transform-x-20'
      >
        Array animated
      </motion.div>

      <motion.div
        animate={{ x: [0, 25, 50, 75, 50, 25, 0], y: [0, 20, 40, 50, 40, 20, 0] }}
        transition={{
          duration: 2,
          ease: 'easeOut',
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        className='h-24 w-24 rounded-md bg-orange-600 transform-x-20'
      >
        Array animated
      </motion.div>
      {/* <ColorChanger /> */}
    </div>
  );
}

// buat 2 component
// ketika hover button nya membesar
// ketika di click button nya membesar

// buat div otomatis teranimasi, berputar full 360 deratajat
// geser component nya ke arah sumbu x kanan sebanyak 200px
