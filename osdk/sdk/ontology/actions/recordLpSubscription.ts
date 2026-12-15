import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordLpSubscription {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commitmentAmount: {
      displayName: 'CommitmentAmount';
      multiplicity: false;
      nullable: false;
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
      nullable: true;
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
    lpName: {
      displayName: 'LpName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    paidInAmount: {
      displayName: 'PaidInAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    subscriptionDate: {
      displayName: 'SubscriptionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    subscriptionId: {
      displayName: 'SubscriptionId';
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
   * Registers a new limited partner subscription commitment against the fund vehicle.
   */
  export interface Params {
    readonly commitmentAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lpName: ActionParam.PrimitiveType<'string'>;

    readonly paidInAmount: ActionParam.PrimitiveType<'double'>;

    readonly subscriptionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly subscriptionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new limited partner subscription commitment against the fund vehicle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordLpSubscription.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordLpSubscription.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new limited partner subscription commitment against the fund vehicle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} commitmentAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} lpName
 * @param {ActionParam.PrimitiveType<"double">} paidInAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [subscriptionDate]
 * @param {ActionParam.PrimitiveType<"string">} subscriptionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordLpSubscription extends ActionDefinition<recordLpSubscription.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordLpSubscription';
    description: 'Registers a new limited partner subscription commitment against the fund vehicle.';
    displayName: 'Record LP Subscription';
    modifiedEntities: {
      LimitedPartnerSubscription: {
        created: true;
        modified: false;
      };
    };
    parameters: recordLpSubscription.ParamsDefinition;
    rid: 'ri.action.record-lp-subscription';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-lp-subscription';

    signatures: recordLpSubscription.Signatures;
  };
  apiName: 'recordLpSubscription';
  type: 'action';
  unsanitizedApiName: 'record-lp-subscription';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordLpSubscription: recordLpSubscription = {
  apiName: 'recordLpSubscription',
  type: 'action',
  unsanitizedApiName: 'record-lp-subscription',
  osdkMetadata: $osdkMetadata,
};
