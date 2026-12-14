import test from 'node:test';
import assert from 'node:assert/strict';
import { runAllSuites } from './runner';

const results = runAllSuites();

for (const suite of results) {
  test(`${suite.title} (${suite.fileName})`, async (t) => {
    for (const tc of suite.cases) {
      await t.test(tc.name, () => {
        assert.equal(tc.passed, true, tc.error ?? `Test case "${tc.name}" failed`);
      });
    }
  });
}
