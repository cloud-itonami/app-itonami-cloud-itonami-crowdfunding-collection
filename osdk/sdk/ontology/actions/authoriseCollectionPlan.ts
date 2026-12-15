import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authoriseCollectionPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorisedAt: {
      displayName: 'AuthorisedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    campaignId: {
      displayName: 'CampaignId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    finalizedAt: {
      displayName: 'FinalizedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalCharged: {
      displayName: 'TotalCharged';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalSettled: {
      displayName: 'TotalSettled';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Authorises a collection plan against a campaign, enforcing that the campaign is in :funding-succeeded or :collecting state. The governor re-checks independently.
   */
  export interface Params {
    readonly authorisedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly campaignId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalizedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalCharged: ActionParam.PrimitiveType<'double'>;

    readonly totalSettled: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Authorises a collection plan against a campaign, enforcing that the campaign is in :funding-succeeded or :collecting state. The governor re-checks independently.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authoriseCollectionPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authoriseCollectionPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Authorises a collection plan against a campaign, enforcing that the campaign is in :funding-succeeded or :collecting state. The governor re-checks independently.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [authorisedAt]
 * @param {ActionParam.PrimitiveType<"string">} campaignId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [finalizedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"double">} totalCharged
 * @param {ActionParam.PrimitiveType<"double">} totalSettled
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authoriseCollectionPlan extends ActionDefinition<authoriseCollectionPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authoriseCollectionPlan';
    description: 'Authorises a collection plan against a campaign, enforcing that the campaign is in :funding-succeeded or :collecting state. The governor re-checks independently.';
    displayName: 'Authorise Collection Plan';
    modifiedEntities: {
      CollectionPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: authoriseCollectionPlan.ParamsDefinition;
    rid: 'ri.action.authorise-collection-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorise-collection-plan';

    signatures: authoriseCollectionPlan.Signatures;
  };
  apiName: 'authoriseCollectionPlan';
  type: 'action';
  unsanitizedApiName: 'authorise-collection-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const authoriseCollectionPlan: authoriseCollectionPlan = {
  apiName: 'authoriseCollectionPlan',
  type: 'action',
  unsanitizedApiName: 'authorise-collection-plan',
  osdkMetadata: $osdkMetadata,
};
