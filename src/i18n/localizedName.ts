import { Language } from '../types/blueprint';

export interface LocalizedName {
  nameEn?: string;
  nameEs?: string;
  namePt?: string;
}

export function getLocalizedName(item: LocalizedName, language: Language): string {
  if (language === 'pt') return item.namePt ?? item.nameEn ?? item.nameEs ?? '';
  if (language === 'es') return item.nameEs ?? item.nameEn ?? item.namePt ?? '';
  return item.nameEn ?? item.nameEs ?? item.namePt ?? '';
}

export function getAlternateName(item: LocalizedName, language: Language): string {
  if (language === 'pt') return '';
  return language === 'es'
    ? item.nameEn ?? item.namePt ?? ''
    : item.nameEs ?? item.namePt ?? '';
}
