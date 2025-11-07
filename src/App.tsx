import { useState } from 'react';
import { Toaster } from 'sonner';
import { Header } from './components/Header';
import { SiteCard } from './components/SiteCard';
import { SiteModal } from './components/SiteModal';
import { useSites } from './hooks/useSites';
import { Filter, X } from 'lucide-react';

export default function App() {
  const {
    selectedSite,
    filteredSites,
    siteTypes,
    filterType,
    setFilterType,
    filterUnesco,
    setFilterUnesco,
    openSiteModal,
    closeSiteModal,
  } = useSites();

  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className='min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans'>
      <Toaster position='top-center' />
      <Header />

      <main className='p-4 sm:p-6 md:p-8'>
        <section 
          className='relative w-full h-[40vh] md:h-[50vh] rounded-2xl overflow-hidden mb-8 shadow-lg'
        >
          <img 
            src='https://storage.googleapis.com/dala-prod-public-storage/generated-images/85f3ce0e-faf3-4640-94fb-897c7da33db3/african-landmarks-banner-lqs6k2g-1762530804587.webp' 
            alt='Bannière des sites africains' 
            className='w-full h-full object-cover object-center'
          />
          <div className='absolute inset-0 bg-black/50 flex items-center justify-center'>
            <h1 className='text-3xl sm:text-4xl md:text-6xl font-extrabold text-white text-center tracking-tight'>
              Merveilles d\'Afrique
            </h1>
          </div>
        </section>

        <div className='mb-6 flex justify-end'>
            <button 
                onClick={() => setShowFilters(!showFilters)}
                className='flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300'
            >
                <Filter size={20} />
                <span>Filtres</span>
            </button>
        </div>

        {showFilters && (
            <div className='bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md mb-8 flex flex-col sm:flex-row gap-4 items-center'>
                <div className='w-full sm:w-1/2'>
                    <label htmlFor='type-filter' className='block text-sm font-medium mb-1'>Type de site</label>
                    <select 
                        id='type-filter'
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className='w-full p-2 border rounded-md bg-gray-50 dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none'
                    >
                        {siteTypes.map(type => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>
                </div>
                <div className='w-full sm:w-1/2 flex items-center justify-start sm:justify-center pt-4 sm:pt-0'>
                     <div className='flex items-center gap-2 mt-2 sm:mt-5'>
                        <input 
                            type='checkbox' 
                            id='unesco-filter' 
                            checked={filterUnesco}
                            onChange={(e) => setFilterUnesco(e.target.checked)}
                            className='h-5 w-5 rounded text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 dark:bg-gray-700'
                        />
                        <label htmlFor='unesco-filter' className='font-medium'>Site UNESCO</label>
                    </div>
                </div>
            </div>
        )}

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8'>
          {filteredSites.map(site => (
            <SiteCard key={site.id} site={site} onCardClick={() => openSiteModal(site)} />
          ))}
        </div>
      </main>

      {selectedSite && <SiteModal site={selectedSite} onClose={closeSiteModal} />}
    </div>
  );
}