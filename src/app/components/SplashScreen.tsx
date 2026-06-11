import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Props {
  onTouch: () => void;
}

export function SplashScreen({ onTouch }: Props) {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setPulse(prev => !prev), 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-gradient-to-br from-red-600 via-red-500 to-red-700 flex flex-col items-center justify-center cursor-pointer overflow-hidden"
      onClick={onTouch}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, type: 'spring' }}
        className="mb-12"
      >
        <img
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_69272524d1bd9a26ac9520f5/f4869308e_logorachid.png"
          alt="Pizza Presto"
          className="h-48 md:h-64 drop-shadow-2xl"
        />
      </motion.div>

      <motion.div
        className="text-center px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <motion.h1
          className="text-5xl md:text-7xl font-black text-white mb-8 tracking-wide drop-shadow-lg"
          animate={{ scale: pulse ? 1.05 : 1 }}
          transition={{ duration: 0.5 }}
        >
          BIENVENUE
        </motion.h1>

        <motion.div
          className="bg-white/20 backdrop-blur-md rounded-full px-12 py-8 inline-block border-4 border-white shadow-2xl"
          animate={{
            scale: [1, 1.05, 1],
            boxShadow: [
              '0 0 30px rgba(255,255,255,0.4)',
              '0 0 60px rgba(255,255,255,0.6)',
              '0 0 30px rgba(255,255,255,0.4)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <p className="text-2xl md:text-3xl text-white font-black tracking-wide">
            TOUCHEZ L'ÉCRAN<br /> 
          </p>
        </motion.div>

        <motion.div
          className="mt-12 w-20 h-20 mx-auto border-4 border-white rounded-full flex items-center justify-center"
          animate={{ y: [0, 20, 0], opacity: [1, 0.4, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
