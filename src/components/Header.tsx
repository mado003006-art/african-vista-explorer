import { Mountain } from 'lucide-react';

export const Header = () => {
  return (
    <header className='bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center'>
      <div className='flex items-center gap-2'>
        <Mountain className='text-blue-600' size={28} />
        <span className='text-xl font-bold tracking-tight'>SafariVue</span>
      </div>
      <nav className='hidden md:flex items-center gap-6'>
        <a href='#' className='font-medium hover:text-blue-600 transition-colors'>Accueil</a>
        <a href='#' className='font-medium hover:text-blue-600 transition-colors'>Découvrir</a>
        <a href='#' className='font-medium hover:text-blue-600 transition-colors'>Contact</a>
      </nav>
    </header>
  );
};