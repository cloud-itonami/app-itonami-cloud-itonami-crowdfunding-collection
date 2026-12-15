import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceCampaignPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    campaignName: {
      displayName: 'CampaignName';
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
    creatorId: {
      displayName: 'CreatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    currentAmount: {
      displayName: 'CurrentAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    deadline: {
      displayName: 'Deadline';
      multiplicity: false;
      nullable: true;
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
    phase: {
      displayName: 'Phase';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetAmount: {
      displayName: 'TargetAmount';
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
   * Advances the campaign through the 0→3 phase gate, enforcing that no edge exists from :live to :collecting without passing through :funding-succeeded.
   */
  export interface Params {
    readonly campaignName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creatorId: ActionParam.PrimitiveType<'string'>;

    readonly currentAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly deadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly phase?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances the campaign through the 0→3 phase gate, enforcing that no edge exists from :live to :collecting without passing through :funding-succeeded.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceCampaignPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceCampaignPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advances the campaign through the 0→3 phase gate, enforcing that no edge exists from :live to :collecting without passing through :funding-succeeded.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} campaignName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} creatorId
 * @param {ActionParam.PrimitiveType<"double">} [currentAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [deadline]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [phase]
 * @param {ActionParam.PrimitiveType<"double">} targetAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceCampaignPhase extends ActionDefinition<advanceCampaignPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceCampaignPhase';
    description: 'Advances the campaign through the 0→3 phase gate, enforcing that no edge exists from :live to :collecting without passing through :funding-succeeded.';
    displayName: 'Advance Campaign Phase';
    modifiedEntities: {
      Campaign: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceCampaignPhase.ParamsDefinition;
    rid: 'ri.action.advance-campaign-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-campaign-phase';

    signatures: advanceCampaignPhase.Signatures;
  };
  apiName: 'advanceCampaignPhase';
  type: 'action';
  unsanitizedApiName: 'advance-campaign-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceCampaignPhase: advanceCampaignPhase = {
  apiName: 'advanceCampaignPhase',
  type: 'action',
  unsanitizedApiName: 'advance-campaign-phase',
  osdkMetadata: $osdkMetadata,
};
