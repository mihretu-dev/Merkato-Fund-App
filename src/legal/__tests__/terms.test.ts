import { test } from 'node:test';
import assert from 'node:assert/strict';
import { acceptTerms, canAcceptTerms, hasAcceptedCurrentTerms, resolveEntryDestination, TERMS_VERSION, termsContent } from '../terms';

test('both languages cover the same six numbered sections', () => {
  assert.equal(termsContent.en.sections.length, 6);
  assert.equal(termsContent.am.sections.length, 6);
  for (const language of ['en', 'am'] as const) {
    termsContent[language].sections.forEach((section, index) => {
      assert.ok(section.title.startsWith(`${index + 1}. `));
      assert.ok(section.body.length > 0);
    });
  }
});

test('acceptance is explicit and only the current version permits entry', () => {
  assert.equal(canAcceptTerms(false, false), false);
  assert.equal(canAcceptTerms(true, true), false);
  assert.equal(canAcceptTerms(true, false), true);
  for (const acceptedVersion of [null, 'old']) {
    assert.equal(hasAcceptedCurrentTerms(acceptedVersion), false);
    assert.equal(resolveEntryDestination({ acceptedVersion, authenticated: true, onboardingComplete: true }), '/terms');
    assert.equal(resolveEntryDestination({ acceptedVersion, authenticated: false, onboardingComplete: true }), '/terms');
  }
  assert.equal(resolveEntryDestination({ acceptedVersion: TERMS_VERSION, authenticated: false, onboardingComplete: true }), '/login');
  assert.equal(resolveEntryDestination({ acceptedVersion: TERMS_VERSION, authenticated: false, onboardingComplete: false }), '/onboarding');
  assert.equal(resolveEntryDestination({ acceptedVersion: TERMS_VERSION, authenticated: true, onboardingComplete: true }), '/(tabs)');
});

test('acceptance is returned only after storage succeeds', async () => {
  let saved = '';
  assert.equal(await acceptTerms({ read: async () => saved, write: async version => { saved = version; } }), TERMS_VERSION);
  assert.equal(saved, TERMS_VERSION);
  await assert.rejects(acceptTerms({ read: async () => null, write: async () => { throw new Error('Unavailable'); } }));
});
