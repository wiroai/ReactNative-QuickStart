# Changelog

## 0.1.4 - 2026-12-23

- `WiroTask.chargedCost` is new: what your wallet paid for a run, `0` for a
  free, failed or cancelled one. It is `undefined` until the charge is booked, a
  second or two after the run ends. `totalCost` is the list price.
- `WiroModel.discount` is new: the percent that comes off the list prices in
  `dynamicPrice`, `approximateCost` and `cps`. `100` means a run is free.
- The default, minimum, maximum and step of a model parameter and the labels of
  its options are now filled in. They were always empty. `schema.validate` now
  also reports a number outside the model's limits.
- Breaking: `Wiro.gptImage2` and `WiroGptImage2Request` are replaced by
  `Wiro.gptImage26Sunburst` and `WiroGptImage26SunburstRequest`, which run
  `openai/gpt-image-2-6-sunburst`. OpenAI retires `gpt-image-2` on
  2027-02-10. The `WiroGptImage2*` option enums and
  `WiroGptImage2RequestOptions` are renamed to `WiroGptImage26Sunburst*`.
- The new request adds the `xhigh` and `max` quality tiers, a `transparent`
  background, `complexity` (`WiroGptImage26SunburstComplexity`) and
  `inputImageMarkups`. The server's default output format is now JPEG.

## 0.1.3 - 2026-11-11

- Supports Expo SDK 55 to 58 as well as 54: the `expo-file-system` peer range
  is now `>=19.0.0 <59.0.0`.
- `uploadStream` writes with `writeBytesSync` on `expo-file-system` 58, where
  `writeBytes` became asynchronous.
- `@noble/hashes` is now `^2.4.0`.

## 0.1.2 - 2026-11-07

- `WiroModel.dynamicPrice` reads `dynamicprice` as JSON text from both
  `Tool/List` and `Tool/Detail`.

## 0.1.1 - 2026-10-29

- The typed `Wiro.sora2Pro` / `WiroSora2ProRequest` binding is removed because
  `openai/sora-2-pro` is not in the public Wiro AI catalog.

## 0.1.0 - 2026-10-29

- First release on npm as `@wiro-ai/wiro-react-native` (developed as
  `@wiro-ai/wirokit-react-native`). `WIROKIT_VERSION` and `WiroKitInfo` are now
  `WIRO_SDK_VERSION` and `WiroSdkInfo`, and the User-Agent is
  `wiro-react-native/<version>`.

- Add the typed Wiro client for React Native and Expo Go.
- Cover discovery, run, subscribe, polling, WebSocket tracking, and uploads.
- Ship 13 typed model factories plus dynamic `Wiro.model`.
- Add `uploadStream` support for large `AsyncIterable` and `ReadableStream`
  byte sources without loading the full file into memory.
