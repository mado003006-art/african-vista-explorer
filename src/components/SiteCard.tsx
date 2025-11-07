import { Site } from '../types';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

interface SiteCardProps {
  site: Site;
  onCardClick: () => void;
}

export const SiteCard = ({ site, onCardClick }: SiteCardProps) => {
  return (
    <motion.div
      layoutId={`card-container-${site.id}`}
      onClick={onCardClick}
      className='cursor-pointer bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 ease-in-out flex flex-col h-full'
    >
      <div className='relative w-full h-48'>
        <motion.img 
          layoutId={`card-image-${site.id}`}
          src={site.image} 
          alt={site.name} 
          className='w-full h-full object-cover'
        />
      </div>
      <div className='p-4 flex-grow flex flex-col'>
        <motion.h3 
            layoutId={`card-title-${site.id}`}
            className='text-xl font-bold mb-1 truncate'
        >
            {site.name}
        </motion.h3>
        <div className='flex items-center text-gray-500 dark:text-gray-400'>
            <MapPin size={16} className='mr-1.5' />
            <p className='text-sm font-medium'>{site.country}</p>
        </div>
      </div>
    </motion.div>
  );
};