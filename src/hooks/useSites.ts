import { useState, useMemo } from 'react';
import { sites } from '../data/sites';
import { Site } from '../types';

export const useSites = () => {
  const [selectedSite, setSelectedSite] = useState<Site | null>(null);
  const [filterType, setFilterType] = useState<string>('');
  const [filterUnesco, setFilterUnesco] = useState<boolean>(false);

  const siteTypes = useMemo(() => {
    const types = new Set(sites.map(site => site.type));
    return ['Tous', ...Array.from(types)];
  }, []);

  const filteredSites = useMemo(() => {
    return sites.filter(site => {
      const typeMatch = filterType === '' || filterType === 'Tous' || site.type === filterType;
      const unescoMatch = !filterUnesco || site.unesco;
      return typeMatch && unescoMatch;
    });
  }, [filterType, filterUnesco]);

  const openSiteModal = (site: Site) => {
    setSelectedSite(site);
  };

  const closeSiteModal = () => {
    setSelectedSite(null);
  };

  return {
    selectedSite,
    filteredSites,
    siteTypes,
    filterType,
    setFilterType,
    filterUnesco,
    setFilterUnesco,
    openSiteModal,
    closeSiteModal,
  };
};