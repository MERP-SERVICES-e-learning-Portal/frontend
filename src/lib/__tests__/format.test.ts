import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { formatDuration, formatNGN, initials } from '../format.ts';

describe('format helpers', () => {
  it('formats Naira currency without decimals', () => {
    assert.equal(formatNGN(55000), '₦55,000');
  });

  it('formats durations cleanly', () => {
    assert.equal(formatDuration(45), '45 min');
    assert.equal(formatDuration(90), '1h 30m');
    assert.equal(formatDuration(120), '2h');
  });

  it('extracts two-letter initials', () => {
    assert.equal(initials('Collins Nweke'), 'CN');
    assert.equal(initials('MERP'), 'M');
  });
});
