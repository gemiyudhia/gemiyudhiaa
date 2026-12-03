import data from './til.json' 

export interface TilEntry {
  title: string;
  note: string;
  tag: string;
  date?: string;
}

export const tilData: TilEntry[] = data
