import test from 'node:test';
import assert from 'node:assert/strict';
import { SUPPORTED_LOCALES } from './i18n/locales';
import { EN_DICTIONARY, UZ_DICTIONARY } from './i18n/dictionary';
import {
  detectBrowserLocale,
  filterLocales,
  filterSkillCategories,
  getLocaleDirection,
  isValidLocaleCode,
  sanitizeTranslatedDictionary,
} from './i18n/translation-helpers';
import { MAIN_PROJECTS, ARCHIVE_PROJECTS, ALL_PROJECTS } from '../config/projects';
import { SKILL_CATEGORIES, TOTAL_SKILL_COUNT } from '../config/skills';
import { CONTACT_CONFIG } from '../config/contact';
import { PROFILE_CONFIG } from '../config/profile';

test('i18n supports exactly 100 unique locales with RTL metadata', () => {
  assert.equal(SUPPORTED_LOCALES.length, 100);
  const codes = new Set(SUPPORTED_LOCALES.map((l) => l.code));
  assert.equal(codes.size, 100);
  assert.equal(isValidLocaleCode('uz'), true);
  assert.equal(isValidLocaleCode('uz-Cyrl'), true);
  assert.equal(isValidLocaleCode('ar'), true);
  assert.equal(isValidLocaleCode('invalid-xx'), false);
  assert.equal(getLocaleDirection('ar'), 'rtl');
  assert.equal(getLocaleDirection('he'), 'rtl');
  assert.equal(getLocaleDirection('fa'), 'rtl');
  assert.equal(getLocaleDirection('ur'), 'rtl');
  assert.equal(getLocaleDirection('uz'), 'ltr');
  assert.equal(getLocaleDirection('en'), 'ltr');
});

test('UZ_DICTIONARY covers every key in EN_DICTIONARY', () => {
  for (const key of Object.keys(EN_DICTIONARY)) {
    assert.ok(
      typeof UZ_DICTIONARY[key] === 'string' && UZ_DICTIONARY[key].trim().length > 0,
      `Missing UZ translation for key: ${key}`
    );
  }
});

test('locale search and browser detection behave deterministically', () => {
  assert.equal(detectBrowserLocale('en-US'), 'en');
  assert.equal(detectBrowserLocale('uz-Latn'), 'uz');
  assert.equal(detectBrowserLocale('pt-BR'), 'pt-BR');
  assert.equal(detectBrowserLocale('unknown-lang'), 'uz');
  const uzMatches = filterLocales('uzbek');
  assert.equal(uzMatches.length, 2);
});

test('portfolio projects match exact 13 main + 3 archive and exclude Aurelia', () => {
  assert.equal(MAIN_PROJECTS.length, 13);
  assert.equal(ARCHIVE_PROJECTS.length, 3);
  assert.equal(ALL_PROJECTS.length, 16);

  for (const project of ALL_PROJECTS) {
    assert.ok(project.url.startsWith('https://'), `Invalid URL for ${project.title}`);
    assert.ok(
      !project.title.toLowerCase().includes('aurelia'),
      'Excluded project found in portfolio list'
    );
    assert.ok(EN_DICTIONARY[project.categoryKey], `Missing category key ${project.categoryKey}`);
    assert.ok(EN_DICTIONARY[project.descriptionKey], `Missing desc key ${project.descriptionKey}`);
    assert.ok(EN_DICTIONARY[project.contributionKey], `Missing role key ${project.contributionKey}`);
  }
});

test('skills universe preserves deduplicated unique inventory across 18 categories', () => {
  assert.equal(SKILL_CATEGORIES.length, 18);
  assert.ok(TOTAL_SKILL_COUNT > 500, `Expected >500 skills, got ${TOTAL_SKILL_COUNT}`);

  const seen = new Set<string>();
  const duplicates: string[] = [];
  for (const cat of SKILL_CATEGORIES) {
    assert.ok(EN_DICTIONARY[cat.titleKey], `Missing category titleKey: ${cat.titleKey}`);
    for (const item of cat.items) {
      if (seen.has(item.name)) {
        duplicates.push(item.name);
      }
      seen.add(item.name);
      assert.equal(item.proficiency, 'Familiar');
    }
  }
  assert.deepEqual(duplicates, [], `Unexpected duplicate skills found: ${duplicates.join(', ')}`);

  const pySearch = filterSkillCategories(SKILL_CATEGORIES, 'FastAPI', 'all');
  assert.equal(pySearch.length, 2);
  const zustandSearch = filterSkillCategories(SKILL_CATEGORIES, 'Zustand', 'all');
  assert.equal(zustandSearch.length, 1);
  assert.equal(zustandSearch[0].items[0].name, 'Zustand');
});

test('contact and privacy configuration enforce exact requirements', () => {
  assert.equal(PROFILE_CONFIG.showGrade8Label, false);
  assert.equal(CONTACT_CONFIG.channels.length, 4);

  const instagram = CONTACT_CONFIG.channels.find((c) => c.id === 'instagram');
  const tgMain = CONTACT_CONFIG.channels.find((c) => c.id === 'telegram-main');
  const tgSecond = CONTACT_CONFIG.channels.find((c) => c.id === 'telegram-second');
  const email = CONTACT_CONFIG.channels.find((c) => c.id === 'email');

  assert.equal(instagram?.handle, '@ _abdu1boriy_12');
  assert.equal(instagram?.url, 'https://www.instagram.com/_abdu1boriy_12/');
  assert.equal(tgMain?.handle, '@A_B_D_U_L_B_O_R');
  assert.equal(tgMain?.url, 'https://t.me/A_B_D_U_L_B_O_R');
  assert.equal(tgSecond?.handle, '@night_silent_w');
  assert.equal(tgSecond?.url, 'https://t.me/night_silent_w');
  assert.equal(email?.handle, 'dgehrg33@gmail.com');
  assert.equal(email?.url, 'mailto:dgehrg33@gmail.com');
});

test('sanitizeTranslatedDictionary preserves all keys and falls back safely', () => {
  const sanitized = sanitizeTranslatedDictionary({
    'nav.home': 'Inicio',
    'nav.about': '',
  });
  assert.equal(sanitized['nav.home'], 'Inicio');
  assert.equal(sanitized['nav.about'], EN_DICTIONARY['nav.about']);
  assert.equal(Object.keys(sanitized).length, Object.keys(EN_DICTIONARY).length);
});
