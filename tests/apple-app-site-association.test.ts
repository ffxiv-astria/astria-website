import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const file = new URL('../public/.well-known/apple-app-site-association', import.meta.url);
const { applinks } = JSON.parse(readFileSync(file, 'utf8'));
const production = '25WQA93SV4.top.cxmeow.astria';
const testing = production + '.testing';
const qq = '/qq_conn/1906644716/';
const debugQQ = qq + 'top.cxmeow.astria.testing/';

test('QQ verification uses appID and paths with the specific testing rule first', () => {
  assert.deepEqual(applinks.apps, []);
  const [debug, release] = applinks.details;
  assert.equal(debug.appID, testing);
  assert.equal(release.appID, production);
  assert.deepEqual(debug.paths.filter((path: string) => path.startsWith('/qq_conn/')), [debugQQ + '*']);
  assert.deepEqual(release.paths.filter((path: string) => path.startsWith('/qq_conn/')), [qq + '*']);
});

test('both builds retain ordinary short links and leave challenge fallback on the web', () => {
  for (const id of [testing, production]) {
    const entry = applinks.details.find(({ appID }: { appID: string }) => appID === id);
    assert.ok(entry.paths.includes('/s/*'));
    assert.ok(!entry.paths.includes('/pc/*'));
    assert.ok(!entry.paths.includes('/*'));
  }
});
