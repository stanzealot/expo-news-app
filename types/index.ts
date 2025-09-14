// types.ts
export interface NewsDataType {
  title: string;
  image_url: string;
  source_icon: string;
  source_name: string;
}

interface Sentimentstats {
  positive: number;
  neutral: number;
  negative: number;
}

export type RootTabParamList = {
  index: undefined;
  discover: undefined;
  saved: undefined;
  settings: undefined;
};
