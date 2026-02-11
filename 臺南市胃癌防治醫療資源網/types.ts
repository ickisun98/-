
export interface Clinic {
  id: string;
  district: string;
  name: string;
  address: string;
  hasScreening: boolean;
  gastroscopyType: string; // '無痛', '一般', '無痛/一般', '否'
  hasTherapy: boolean;
  phone: string;
}

export type FilterConfig = {
  district: string;
  searchQuery: string;
  needsScreening: boolean;
  needsGastroscopy: boolean;
  needsTherapy: boolean;
};
