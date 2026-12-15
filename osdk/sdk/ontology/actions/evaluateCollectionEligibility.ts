import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateCollectionEligibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisorState: {
      displayName: 'AdvisorState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidence: {
      displayName: 'Confidence';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastEvaluationAt: {
      displayName: 'LastEvaluationAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    recommendation: {
      displayName: 'Recommendation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers the advisor node to evaluate whether a campaign is eligible for collection and produce a recommendation.
   */
  export interface Params {
    readonly advisorState: ActionParam.PrimitiveType<'string'>;

    readonly confidence?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastEvaluationAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly recommendation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the advisor node to evaluate whether a campaign is eligible for collection and produce a recommendation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateCollectionEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateCollectionEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the advisor node to evaluate whether a campaign is eligible for collection and produce a recommendation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} advisorState
 * @param {ActionParam.PrimitiveType<"double">} [confidence]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastEvaluationAt
 * @param {ActionParam.PrimitiveType<"string">} recommendation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateCollectionEligibility extends ActionDefinition<evaluateCollectionEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateCollectionEligibility';
    description: 'Triggers the advisor node to evaluate whether a campaign is eligible for collection and produce a recommendation.';
    displayName: 'Evaluate Collection Eligibility';
    modifiedEntities: {
      CollectionAdvisor: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateCollectionEligibility.ParamsDefinition;
    rid: 'ri.action.evaluate-collection-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-collection-eligibility';

    signatures: evaluateCollectionEligibility.Signatures;
  };
  apiName: 'evaluateCollectionEligibility';
  type: 'action';
  unsanitizedApiName: 'evaluate-collection-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateCollectionEligibility: evaluateCollectionEligibility = {
  apiName: 'evaluateCollectionEligibility',
  type: 'action',
  unsanitizedApiName: 'evaluate-collection-eligibility',
  osdkMetadata: $osdkMetadata,
};
