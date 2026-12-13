import {
  WIRO_SDK_VERSION,
  ExpoWiroStreamUploadTransport,
  WiroBytesFileContent,
  Wiro,
  WiroClient,
  WiroFileInput,
  type WiroFileInput as WiroFileInputType,
  type WiroFileContentSource,
  WiroFlux2ProOutputFormat,
  type WiroFlux2ProRequest,
  type WiroFlux2ProRequestOptions,
  WiroGptImage26SunburstQuality,
  WiroGptImage26SunburstRatio,
  WiroGptImage26SunburstResolution,
  WiroSdkInfo,
  type WiroModel,
  WiroModelId,
  type WiroModelSchema,
  WiroModelSort,
  type WiroPaginatedResult,
  type WiroRunResult,
  type WiroSocketEvent,
  type WiroSocketSessionFactory,
  type WiroStreamUploadProgress,
  type WiroTaskResult,
  type WiroTask,
  WiroTaskId,
  WiroTaskStatus,
  WiroTaskToken,
  type WiroTaskUpdate,
  WiroTracking,
  WiroHttpResponse,
  type WiroHttpTransport,
  WiroValidationError,
  type WiroUploadResult,
  WiroValue,
  type WiroValue as WiroValueType,
} from '@wiro-ai/wiro-react-native';

const version: string = WIRO_SDK_VERSION;
const infoVersion: typeof WIRO_SDK_VERSION = WiroSdkInfo.version;
const modelId = new WiroModelId('owner', 'project');
const fileInput: WiroFileInputType = WiroFileInput.uri('file:///image.png');
const value: WiroValueType = WiroValue.fileInput(fileInput);
const error: Error = new WiroValidationError('Invalid.');
const transport: WiroHttpTransport = {
  dispose(): void {},
  async perform() {
    return new WiroHttpResponse({
      body: '{}',
      statusCode: 200,
    });
  },
};
const streamUploadTransport = new ExpoWiroStreamUploadTransport();
const client = new WiroClient({
  apiKey: 'test-api-key',
  transport,
});
const models: Promise<WiroPaginatedResult<WiroModel>> = client.searchModels({
  sort: WiroModelSort.relevance,
});
const schema: Promise<WiroModelSchema> = client.getModelSchema(modelId);
const request = Wiro.model('owner/project', {
  prompt: WiroValue.string('hello'),
});
const typedOptions: WiroFlux2ProRequestOptions = {
  outputFormat: WiroFlux2ProOutputFormat.png,
  prompt: 'hello',
};
const typedRequest: WiroFlux2ProRequest = Wiro.flux2Pro(typedOptions);
const gptRequest = Wiro.gptImage26Sunburst({
  prompt: 'hello',
  quality: WiroGptImage26SunburstQuality.high,
  ratio: WiroGptImage26SunburstRatio.square,
  resolution: WiroGptImage26SunburstResolution.r1k,
  samples: 1,
});
const run: Promise<WiroRunResult> = client.run(request);
const task: Promise<WiroTask> = client.getTaskById(new WiroTaskId('task-id'));
const terminal: boolean = WiroTaskStatus.completed.isTerminal;
const taskToken = new WiroTaskToken('task-token');
const watch: AsyncIterable<WiroTask> = client.watchTask(taskToken);
const subscription: Promise<WiroTaskResult> = client.subscribe(request);
const subscriptionStream: Promise<AsyncIterable<WiroTaskUpdate>> =
  client.subscribeStream(request, {
    timeoutMs: WiroTracking.defaultTimeoutMs,
  });
const socketWatch: AsyncIterable<WiroSocketEvent> =
  client.watchTaskSocket(taskToken);
const socketFactory: WiroSocketSessionFactory = {
  async connect() {
    return {
      async close() {},
      async receiveFrame() {
        return {
          kind: 'text' as const,
          text: '{"type":"task_start"}',
        };
      },
      async sendText() {},
    };
  },
};
const contentSource: WiroFileContentSource = {
  async read(input) {
    return new WiroBytesFileContent(
      new Uint8Array(),
      input.fileName ?? 'upload.bin',
    );
  },
};
const upload: Promise<WiroUploadResult> = client.uploadFileFromUri(
  'file:///image.png',
  { contentSource, fileName: 'image.png' },
);
const streamUpload: Promise<WiroUploadResult> = client.uploadStream(
  (async function* (): AsyncGenerator<Uint8Array> {
    yield new Uint8Array([1, 2, 3]);
  })(),
  'stream.bin',
  {
    contentLength: 3,
    onProgress(progress: WiroStreamUploadProgress) {
      void progress.phase;
    },
  },
);

void version;
void infoVersion;
void modelId;
void value;
void error;
void client;
void models;
void schema;
void request;
void typedOptions;
void typedRequest;
void gptRequest;
void run;
void task;
void terminal;
void watch;
void subscription;
void subscriptionStream;
void socketWatch;
void socketFactory;
void upload;
void streamUpload;
void streamUploadTransport;
