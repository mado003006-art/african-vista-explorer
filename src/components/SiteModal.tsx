import { Site } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, Landmark, BookOpen } from 'lucide-react';

interface SiteModalProps {
  site: Site;
  onClose: () => void;
}

export const SiteModal = ({ site, onClose }: SiteModalProps) => {
  return (
    <AnimatePresence>
      <div className='fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4'>
        <motion.div 
          layoutId={`card-container-${site.id}`}
          className='bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col'
        >
          <div className='relative'>
             <motion.img 
                layoutId={`card-image-${site.id}`}
                src={site.image} 
                alt={site.name} 
                className='w-full h-64 object-cover'
            />
            <button onClick={onClose} className='absolute top-3 right-3 bg-white/70 dark:bg-black/50 rounded-full p-1.5 hover:bg-white dark:hover:bg-black transition-colors'>
                <X size={20} className='text-gray-900 dark:text-gray-100' />
            </button>
          </div>

          <div className='p-6 overflow-y-auto'>
            <motion.h2 layoutId={`card-title-${site.id}`} className='text-3xl font-extrabold mb-4'>{site.name}</motion.h2>
            
            <p className='text-base text-gray-600 dark:text-gray-300 mb-6'>{site.description}</p>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-sm'>
                <div className='flex items-start gap-3'>
                    <MapPin className='text-blue-500 mt-1 flex-shrink-0' size={20}/>
                    <div>
                        <h4 className='font-semibold'>Localisation</h4>
                        <p>{site.location}</p>
                    </div>
                </div>
                <div className='flex items-start gap-3'>
                    <Calendar className='text-blue-500 mt-1 flex-shrink-0' size={20}/>
                    <div>
                        <h4 className='font-semibold'>Création</h4>
                        <p>{site.creation}</p>
                    </div>
                </div>
                <div className='flex items-start gap-3'>
                    <Landmark className='text-blue-500 mt-1 flex-shrink-0' size={20}/>
                    <div>
                        <h4 className='font-semibold'>Type</h4>
                        <p className='flex items-center gap-2'>{site.type} {site.unesco && <span className='bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full dark:bg-blue-900 dark:text-blue-200'>UNESCO</span>}</p>
                    </div>
                </div>
            </div>

            <div className='mt-6 pt-4 border-t border-gray-200 dark:border-gray-700'>
                <div className='flex items-start gap-3'>
                     <BookOpen className='text-blue-500 mt-1 flex-shrink-0' size={20}/>
                    <div>
                        <h4 className='font-semibold mb-1'>Contexte Historique</h4>
                        <p className='text-gray-600 dark:text-gray-400'>{site.history}</p>
                    </div>
                </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};