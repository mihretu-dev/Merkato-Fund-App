import test from 'node:test';
import assert from 'node:assert/strict';
import { translateCopy } from '@/src/i18n/copy';

test('new Terms and Policies copy has Amharic translations', () => {
  for (const text of [
    'Terms & Policies',
    'Draft text for review before production use.',
    '1. Account Use',
    'You are responsible for keeping your account credentials private and for activity performed through your account. Contact Merkato Fund support if you believe your account has been accessed without your permission.',
    '2. Use of the Service',
    'Use the app only for lawful purposes and provide accurate information when using its features. Do not interfere with the service or attempt to access another member’s account.',
    '3. Financial Transactions',
    'All deposits and withdrawals are subject to verification. We reserve the right to refuse or cancel transactions that we believe may be fraudulent or illegal. Payment processing is not currently connected in this app.',
    '4. Privacy Policy',
    'Personal information is used to provide and maintain the service. Details about collection, use, and retention must be described in the published Privacy Policy before production use.',
    '5. Limitation of Liability',
    'To the extent permitted by applicable law, Merkato Fund is not liable for indirect, incidental, special, consequential, or punitive damages resulting from use of the service.',
    '6. Changes to Terms',
    'These terms may be updated from time to time. The effective date and a notice of material changes should be provided when revised terms are published.',
    'I have read and agree to the Terms & Policies',
    'Accept & Continue',
    'This information is not available yet.',
  ]) {
    assert.notEqual(translateCopy(text, 'am'), text, `${text} should be translated`);
    assert.equal(translateCopy(text, 'en'), text, `${text} should stay English`);
  }
});

test('new winners and date selector copy localizes dynamic titles and controls', () => {
  assert.match(translateCopy('All Winners Today (0)', 'am'), /የዛሬ አሸናፊዎች ሁሉ/);
  assert.notEqual(translateCopy('No winners for this date', 'am'), 'No winners for this date');
  for (const text of ['Previous month', 'Next month', 'CANCEL', 'OK', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Choose calendar date']) {
    assert.notEqual(translateCopy(text, 'am'), text, `${text} should be translated`);
    assert.equal(translateCopy(text, 'en'), text, `${text} should stay English`);
  }
});

test('winning amount modal copy localizes while English remains unchanged', () => {
  for (const text of ['Remaining Amount', 'Deposit Spent', 'Days Covered by Deposit', 'Deposit Remaining', 'Days Covered by Remaining', 'Values show zero because account data is not connected.', 'View winning amount details', 'Close winning amount details']) {
    assert.notEqual(translateCopy(text, 'am'), text, `${text} should be translated`);
    assert.equal(translateCopy(text, 'en'), text);
  }
});
