// eutaxy/aws: scenarios, the platform and the differential for AWS Lambda consumers of SQS with DynamoDB.
export {
  type AttemptRecord,
  type AwsPlatformOptions,
  type AwsScenarioInput,
  atLeastOncePerMessage,
  atMostOncePerKey,
  createAwsPlatform,
  type DifferentialResult,
  defineAwsScenario,
  dynamoRows,
  dynamoTable,
  dynamoWrite,
  type KeyDef,
  type LambdaContext,
  resetTables,
  runAwsDifferential,
  type SqsBatchResponse,
  type SqsDrive,
  type SqsEvent,
  type SqsHandler,
  type SqsMessage,
  type SqsRecord,
  snapshotTables,
  sqs,
  sqsDelete,
  type TableSpec,
} from "@eutaxy/aws";
// What defineAwsScenario returns: without it here, a scenario module's declaration cannot name its
// default export's type (TS2883 from TypeScript 7.1).
export type { ScenarioSpec } from "@eutaxy/core";
