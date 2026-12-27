import assert from 'node:assert/strict';
import test from 'node:test';
import { describeAndroidRelease, parseAndroidRelease } from '../src/lib/android-release.ts';

test('reads the version and size published by the download site', () => {
  const release = parseAndroidRelease({ versionName: '0.1.0-beta.20', versionCode: 23, size: 35067833 });
  assert.deepEqual(release, { versionName: '0.1.0-beta.20', size: 35067833 });
  assert.equal(describeAndroidRelease(release!), '当前版本 0.1.0-beta.20 · 33 MB');
});

test('ignores incomplete or unexpected release data', () => {
  for (const value of [null, 'x', {}, { versionName: '<b>1</b>', size: 1 }, { versionName: '1.0.0', size: 0 }, { versionName: '1.0.0' }]) {
    assert.equal(parseAndroidRelease(value), null);
  }
});
