export interface Site {
  id: number;
  name: string;
  country: string;
  description: string;
  creation: string;
  location: string;
  history: string;
  unesco: boolean;
  type: 'Merveille naturelle' | 'Site historique' | 'Mémorial' | 'Architecture religieuse' | 'Paysage unique';
  image: string;
}