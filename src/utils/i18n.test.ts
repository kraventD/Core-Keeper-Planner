import test from 'node:test';
import assert from 'node:assert/strict';
import { getLocalizedName } from '../i18n/localizedName';
import { translations } from '../i18n/translations';
import { Language } from '../types/blueprint';
import { BLOCK_CATALOG, BLOCK_PALETTE } from './blockCatalog';
import { ALL_FLOOR_ITEMS } from './floorCatalog';
import { FUNCTIONAL_ITEMS, STORAGE_ITEMS, STRUCTURE_ITEMS } from './storageCatalog';

function assertMatchingTranslationShape(reference: unknown, candidate: unknown, path: string): void {
  const referenceIsObject = typeof reference === 'object' && reference !== null;
  assert.equal(typeof candidate === 'object' && candidate !== null, referenceIsObject, `${path} has a different structure`);

  if (referenceIsObject && typeof candidate === 'object' && candidate !== null) {
    const referenceRecord = reference as Record<string, unknown>;
    const candidateRecord = candidate as Record<string, unknown>;
    assert.deepEqual(Object.keys(candidateRecord).sort(), Object.keys(referenceRecord).sort(), `${path} has different keys`);
    for (const key of Object.keys(referenceRecord)) {
      assertMatchingTranslationShape(referenceRecord[key], candidateRecord[key], `${path}.${key}`);
    }
    return;
  }

  if (typeof reference === 'string') {
    assert.equal(typeof candidate, 'string', `${path} must be a string`);
    assert.notEqual((candidate as string).trim(), '', `${path} must not be empty`);
    const placeholders = (value: string) => [...value.matchAll(/\{([^}]+)\}/g)].map((match) => match[1]).sort();
    assert.deepEqual(placeholders(candidate as string), placeholders(reference), `${path} has different placeholders`);
  } else {
    assert.equal(typeof candidate, typeof reference, `${path} has a different value type`);
  }
}

test('Spanish, English, and Brazilian Portuguese translations have matching populated keys', () => {
  const languages: Language[] = ['es', 'en', 'pt'];
  for (const language of languages.slice(1)) {
    assertMatchingTranslationShape(translations.es, translations[language], language);
  }
});

test('every storage, structure, floor, block, and palette entry has a Portuguese name', () => {
  const catalogEntries = [
    ...STORAGE_ITEMS,
    ...FUNCTIONAL_ITEMS,
    ...STRUCTURE_ITEMS,
    ...ALL_FLOOR_ITEMS,
    ...BLOCK_CATALOG,
    ...BLOCK_PALETTE,
  ];

  for (const entry of catalogEntries) {
    assert.ok(entry.namePt?.trim(), `${entry.id} is missing namePt`);
  }
});

test('localized item names use the selected language', () => {
  const item = { nameEn: 'Wood Floor', nameEs: 'Suelo de madera', namePt: 'Piso de madeira' };
  assert.equal(getLocalizedName(item, 'en'), 'Wood Floor');
  assert.equal(getLocalizedName(item, 'es'), 'Suelo de madera');
  assert.equal(getLocalizedName(item, 'pt'), 'Piso de madeira');
});
