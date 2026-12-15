import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FundVehicle } from './FundVehicle.js';
import type { GovernorGateDecision } from './GovernorGateDecision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CapitalCallNotice {
  export type PropertyKeys =
    | 'callAmount'
    | 'createdAt'
    | 'decisionId'
    | 'dueDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorApproved'
    | 'issuedAt'
    | 'noticeId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly capitalCallNotices: $SingleLinkAccessor<FundVehicle>;
    readonly capitalCallNoticesRef5: $SingleLinkAccessor<GovernorGateDecision>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CallAmount'
     */
    readonly callAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DueDate'
     */
    readonly dueDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorApproved'
     */
    readonly governorApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuedAt'
     */
    readonly issuedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NoticeId'
     */
    readonly noticeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CapitalCallNotice, CapitalCallNotice.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CapitalCallNotice.Props = keyof CapitalCallNotice.Props,
  > = $Osdk.Instance<CapitalCallNotice, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CapitalCallNotice.Props = keyof CapitalCallNotice.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CapitalCallNotice extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CapitalCallNotice';
  primaryKeyApiName: 'noticeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CapitalCallNotice.ObjectSet;
    props: CapitalCallNotice.Props;
    linksType: CapitalCallNotice.Links;
    strictProps: CapitalCallNotice.StrictProps;
    requiredProps: 'noticeId';
    apiName: 'CapitalCallNotice';
    description: 'A binding notice issued by the fund vehicle to LPs requesting capital contribution.';
    displayName: 'Capital Call Notice';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      capitalCallNotices: $ObjectMetadata.Link<FundVehicle, false>;
      capitalCallNoticesRef5: $ObjectMetadata.Link<GovernorGateDecision, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'noticeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CallAmount'
       */
      callAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DueDate'
       */
      dueDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorApproved'
       */
      governorApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuedAt'
       */
      issuedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NoticeId'
       */
      noticeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CapitalCallNotice';
    status: 'ACTIVE';
    titleProperty: 'noticeId';
    type: 'object';
    visibility: undefined;
  };
}

export const CapitalCallNotice = {
  type: 'object',
  apiName: 'CapitalCallNotice',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'noticeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CapitalCallNotice',
  },
} satisfies CapitalCallNotice & { internalDoNotUseMetadata: { rid: string } } as CapitalCallNotice;
