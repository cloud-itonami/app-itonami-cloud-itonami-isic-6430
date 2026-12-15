import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FundVehicle } from './FundVehicle.js';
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

export namespace LimitedPartnerSubscription {
  export type PropertyKeys =
    | 'commitmentAmount'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lpName'
    | 'paidInAmount'
    | 'subscriptionDate'
    | 'subscriptionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly subscriptions: $SingleLinkAccessor<FundVehicle>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommitmentAmount'
     */
    readonly commitmentAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'LpName'
     */
    readonly lpName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaidInAmount'
     */
    readonly paidInAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubscriptionDate'
     */
    readonly subscriptionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubscriptionId'
     */
    readonly subscriptionId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<LimitedPartnerSubscription, LimitedPartnerSubscription.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LimitedPartnerSubscription.Props = keyof LimitedPartnerSubscription.Props,
  > = $Osdk.Instance<LimitedPartnerSubscription, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LimitedPartnerSubscription.Props = keyof LimitedPartnerSubscription.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LimitedPartnerSubscription extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LimitedPartnerSubscription';
  primaryKeyApiName: 'subscriptionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LimitedPartnerSubscription.ObjectSet;
    props: LimitedPartnerSubscription.Props;
    linksType: LimitedPartnerSubscription.Links;
    strictProps: LimitedPartnerSubscription.StrictProps;
    requiredProps: 'subscriptionId';
    apiName: 'LimitedPartnerSubscription';
    description: "A limited partner's binding subscription commitment to the trust fund vehicle.";
    displayName: 'LP Subscription';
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
      subscriptions: $ObjectMetadata.Link<FundVehicle, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'subscriptionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommitmentAmount'
       */
      commitmentAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'LpName'
       */
      lpName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaidInAmount'
       */
      paidInAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubscriptionDate'
       */
      subscriptionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubscriptionId'
       */
      subscriptionId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.LimitedPartnerSubscription';
    status: 'ACTIVE';
    titleProperty: 'subscriptionId';
    type: 'object';
    visibility: undefined;
  };
}

export const LimitedPartnerSubscription = {
  type: 'object',
  apiName: 'LimitedPartnerSubscription',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'subscriptionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LimitedPartnerSubscription',
  },
} satisfies LimitedPartnerSubscription & { internalDoNotUseMetadata: { rid: string } } as LimitedPartnerSubscription;
