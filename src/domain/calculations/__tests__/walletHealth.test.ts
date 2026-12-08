import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateWalletHealth } from '../walletHealth';

test('wallet health honors exact coverage boundaries', () => {
  assert.equal(calculateWalletHealth(499).level, 'red');
  assert.equal(calculateWalletHealth(499).isDrawEligible, false);
  assert.equal(calculateWalletHealth(500).level, 'yellow');
  assert.equal(calculateWalletHealth(750).level, 'yellow');
  assert.equal(calculateWalletHealth(751).level, 'green');
  assert.equal(calculateWalletHealth(751).isDrawEligible, true);
});
test('prepaid runway is balance divided by the 50 ETB daily deduction', () => {
  assert.equal(calculateWalletHealth(1850).prepaidDays, 37);
});
