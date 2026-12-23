import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

import {
  WIRO_SDK_VERSION as importedVersion,
  ExpoWiroFileContentSource,
  ExpoWiroSocketSessionFactory,
  ExpoWiroStreamUploadTransport,
  FetchWiroHttpTransport,
  Wiro,
  WiroClient,
  WiroFlux2ProOutputFormat,
  WiroFlux2ProRequest,
  WiroGptImage26SunburstResolution,
  WiroSdkInfo as importedInfo,
  WiroModelId,
  WiroModelSchema,
  WiroModelSort,
  WiroPaginatedResult,
  WiroTask,
  WiroSocketEvent,
  WiroSocketMessage,
  WiroTaskStatus,
  WiroTaskTrackingMode,
  WiroTaskUpdate,
  WiroTracking,
  WiroUploadResult,
  WiroValidationError,
  WiroValue,
} from '@wiro-ai/wiro-react-native';

const require = createRequire(import.meta.url);
const requiredSdk = require('@wiro-ai/wiro-react-native');
const packageJson = require('../package.json');

assert.equal(importedVersion, packageJson.version);
assert.equal(importedInfo.version, importedVersion);
assert.equal(requiredSdk.WIRO_SDK_VERSION, importedVersion);
assert.equal(requiredSdk.WiroSdkInfo.version, importedVersion);

// npm reads ^0.1.3 as >=0.1.3 <0.2.0, so a breaking 0.1.4 would reach every app
// that depends on 0.1.3.
const changelog = readFileSync(
  new URL('../../../CHANGELOG.md', import.meta.url),
  'utf8',
);
const start = changelog.indexOf(`\n## ${importedVersion} - `);
assert.notEqual(start, -1, `CHANGELOG.md has no entry for ${importedVersion}`);
const [, current, last = ''] = changelog.slice(start).split('\n## ');
const caretBase = (version) => /^(?:0\.\d+|[1-9]\d*)/.exec(version)?.[0];
assert.ok(
  !current.includes('\n- Breaking:') || caretBase(current) !== caretBase(last),
  `${importedVersion} is breaking and must leave the ^ range of the last version`,
);

assert.equal(new WiroModelId('owner', 'project').slug, 'owner/project');
assert.equal(WiroValue.numberLexeme('1.2300').rawValue, '1.2300');
assert.ok(new WiroValidationError('Invalid.') instanceof Error);
const client = new WiroClient({ apiKey: 'test-api-key' });
assert.equal(client.authType, 'apiKey');
assert.equal(typeof FetchWiroHttpTransport, 'function');
assert.equal(typeof ExpoWiroStreamUploadTransport, 'function');
assert.equal(WiroModelSort.ratedUserCount, 'ratedusercount');
assert.equal(typeof WiroModelSchema.parse, 'function');
assert.equal(typeof WiroPaginatedResult.parse, 'function');
assert.equal(Wiro.model('owner/project', {}).model.slug, 'owner/project');
assert.equal(typeof Wiro.flux2Pro, 'function');
assert.equal(typeof Wiro.gptImage26Sunburst, 'function');
assert.equal(typeof Wiro.nanoBananaPro, 'function');
assert.equal(typeof Wiro.seedreamV4, 'function');
assert.equal(typeof Wiro.grokImagineImage, 'function');
assert.equal(typeof Wiro.runwayGen45, 'function');
assert.equal(typeof Wiro.seedance20, 'function');
assert.equal(typeof Wiro.klingV3, 'function');
assert.equal(typeof Wiro.veo31, 'function');
assert.equal(typeof Wiro.hailuo23Fast, 'function');
assert.equal(typeof Wiro.grokImagineVideo, 'function');
assert.equal(typeof Wiro.lyria3, 'function');
assert.equal(typeof WiroFlux2ProRequest, 'function');
assert.equal(WiroFlux2ProOutputFormat.png, 'png');
assert.equal(WiroGptImage26SunburstResolution.r4k, '4k');
assert.equal(WiroTaskStatus.completed.isTerminal, true);
assert.equal(typeof WiroTask.parse, 'function');
assert.equal(WiroTaskTrackingMode.polling, 'polling');
assert.equal(typeof WiroTaskUpdate.snapshot, 'function');
assert.equal(WiroTracking.defaultTimeoutMs, 600_000);
assert.equal(typeof WiroUploadResult.parse, 'function');
assert.equal(typeof client.uploadStream, 'function');
assert.equal(typeof ExpoWiroFileContentSource, 'function');
assert.equal(typeof ExpoWiroSocketSessionFactory, 'function');
assert.equal(typeof WiroSocketEvent.message, 'function');
assert.equal(typeof WiroSocketMessage.parse, 'function');
client.close();
assert.equal(
  new requiredSdk.WiroModelId('owner', 'project').slug,
  'owner/project',
);
assert.equal(typeof requiredSdk.WiroClient, 'function');
assert.equal(typeof requiredSdk.WiroModelSchema, 'function');
assert.equal(typeof requiredSdk.WiroTask, 'function');
assert.equal(requiredSdk.WiroTaskTrackingMode.webSocket, 'webSocket');
assert.equal(typeof requiredSdk.WiroUploadResult, 'function');
assert.equal(typeof requiredSdk.WiroFlux2ProRequest, 'function');
assert.equal(requiredSdk.WiroKlingV3Mode.ultra4k, '4k');
assert.equal(typeof requiredSdk.ExpoWiroSocketSessionFactory, 'function');

const deniedExports = [
  'createWiroClientForTests',
  'decodeSocketFrame',
  'WiroSocketFrameLimits',
  'createRuntimeDependencies',
  'parseRetryAfter',
  'makeRequestUrl',
  'taskInfoHandshakeJson',
];
for (const name of deniedExports) {
  assert.equal(
    Object.prototype.hasOwnProperty.call(requiredSdk, name),
    false,
    `internal helper ${name} must not be a public export`,
  );
}
