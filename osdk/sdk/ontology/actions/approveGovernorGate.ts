import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernorGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionRef: {
      displayName: 'ActionRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approved: {
      displayName: 'Approved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    riskLevel: {
      displayName: 'RiskLevel';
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
   * Records a TrustFundGovernor approval decision for a gated action.
   */
  export interface Params {
    readonly actionRef: ActionParam.PrimitiveType<'string'>;

    readonly approved: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly riskLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a TrustFundGovernor approval decision for a gated action.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernorGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernorGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a TrustFundGovernor approval decision for a gated action.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionRef
 * @param {ActionParam.PrimitiveType<"boolean">} approved
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decidedAt]
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} riskLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernorGate extends ActionDefinition<approveGovernorGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernorGate';
    description: 'Records a TrustFundGovernor approval decision for a gated action.';
    displayName: 'Approve Governor Gate';
    modifiedEntities: {
      GovernorGateDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernorGate.ParamsDefinition;
    rid: 'ri.action.approve-governor-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governor-gate';

    signatures: approveGovernorGate.Signatures;
  };
  apiName: 'approveGovernorGate';
  type: 'action';
  unsanitizedApiName: 'approve-governor-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernorGate: approveGovernorGate = {
  apiName: 'approveGovernorGate',
  type: 'action',
  unsanitizedApiName: 'approve-governor-gate',
  osdkMetadata: $osdkMetadata,
};
