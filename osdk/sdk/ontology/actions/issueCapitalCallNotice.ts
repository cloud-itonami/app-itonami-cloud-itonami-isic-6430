import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueCapitalCallNotice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    callAmount: {
      displayName: 'CallAmount';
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
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    dueDate: {
      displayName: 'DueDate';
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    noticeId: {
      displayName: 'NoticeId';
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
   * Creates a new capital call notice for a fund vehicle, requiring governor approval before issuance.
   */
  export interface Params {
    readonly callAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly dueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly noticeId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new capital call notice for a fund vehicle, requiring governor approval before issuance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueCapitalCallNotice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueCapitalCallNotice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new capital call notice for a fund vehicle, requiring governor approval before issuance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} callAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} dueDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} governorApproved
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"string">} noticeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueCapitalCallNotice extends ActionDefinition<issueCapitalCallNotice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueCapitalCallNotice';
    description: 'Creates a new capital call notice for a fund vehicle, requiring governor approval before issuance.';
    displayName: 'Issue Capital Call Notice';
    modifiedEntities: {
      CapitalCallNotice: {
        created: true;
        modified: false;
      };
    };
    parameters: issueCapitalCallNotice.ParamsDefinition;
    rid: 'ri.action.issue-capital-call-notice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-capital-call-notice';

    signatures: issueCapitalCallNotice.Signatures;
  };
  apiName: 'issueCapitalCallNotice';
  type: 'action';
  unsanitizedApiName: 'issue-capital-call-notice';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueCapitalCallNotice: issueCapitalCallNotice = {
  apiName: 'issueCapitalCallNotice',
  type: 'action',
  unsanitizedApiName: 'issue-capital-call-notice',
  osdkMetadata: $osdkMetadata,
};
