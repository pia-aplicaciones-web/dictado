export interface DictationEntry {
  id: string;
  title: string;
  text: string;
  date: string;
  modeName: string; // ej: "Dictar"
  modeId: number;   // ej: 1
}

export type FontSize = '16px' | '20px';

export type DictationEngine = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;

export interface DictationMode {
  id: number;
  name: string;
  description: string;
}
