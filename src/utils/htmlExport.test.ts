import test from 'node:test';
import assert from 'node:assert/strict';
import {
  shouldShowOwnerExport,
  buildStandaloneFilename,
  formatByteSize,
  safeJsonForScript,
} from './htmlExport';

test('shouldShowOwnerExport activates only on owner query parameters', () => {
  assert.equal(shouldShowOwnerExport(''), false);
  assert.equal(shouldShowOwnerExport('?ref=instagram'), false);
  assert.equal(shouldShowOwnerExport('?download=1'), true);
  assert.equal(shouldShowOwnerExport('?export=1'), true);
  assert.equal(shouldShowOwnerExport('?owner=1'), true);
  assert.equal(shouldShowOwnerExport('?download=0'), false);
});

test('buildStandaloneFilename creates a clean html filename', () => {
  assert.equal(buildStandaloneFilename('Three Hearts Kitchen'), 'three-hearts-kitchen.html');
  assert.equal(buildStandaloneFilename('   '), 'website.html');
});

test('formatByteSize formats KB and MB cleanly', () => {
  assert.equal(formatByteSize(0), '0 KB');
  assert.equal(formatByteSize(51200), '50 KB');
  assert.equal(formatByteSize(4 * 1024 * 1024 + 614400), '4.6 MB');
});

test('safeJsonForScript escapes angle brackets and script breakers', () => {
  const encoded = safeJsonForScript({ text: '</script><img onerror=1>&' });
  assert.ok(!encoded.includes('</script>'));
  assert.ok(encoded.includes('\\u003c/script\\u003e'));
  assert.ok(encoded.includes('\\u0026'));
});
