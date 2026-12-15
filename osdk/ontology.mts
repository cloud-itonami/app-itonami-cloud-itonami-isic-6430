import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6430 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFundVehicle = defineObject({
  apiName: "FundVehicle",
  displayName: "Trust Fund Vehicle",
  pluralDisplayName: "Trust Fund Vehicles",
  description: "The legal entity holding LP subscriptions and issuing binding capital-call notices under ISIC Rev.5 6430.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    jurisdiction: str(),
    licenseNumber: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLimitedPartnerSubscription = defineObject({
  apiName: "LimitedPartnerSubscription",
  displayName: "LP Subscription",
  pluralDisplayName: "LP Subscriptions",
  description: "A limited partner's binding subscription commitment to the trust fund vehicle.",
  primaryKeyPropertyApiName: "subscriptionId",
  titlePropertyApiName: "subscriptionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    subscriptionId: str(),
    lpName: str(),
    commitmentAmount: dbl(),
    paidInAmount: dbl(),
    subscriptionDate: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCapitalCallNotice = defineObject({
  apiName: "CapitalCallNotice",
  displayName: "Capital Call Notice",
  pluralDisplayName: "Capital Call Notices",
  description: "A binding notice issued by the fund vehicle to LPs requesting capital contribution.",
  primaryKeyPropertyApiName: "noticeId",
  titlePropertyApiName: "noticeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    noticeId: str(),
    callAmount: dbl(),
    dueDate: ts(),
    governorApproved: bool(),
    issuedAt: ts(),
    entityId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNavDisclosure = defineObject({
  apiName: "NavDisclosure",
  displayName: "NAV Disclosure",
  pluralDisplayName: "NAV Disclosures",
  description: "A net asset value disclosure issued to limited partners for a reporting period.",
  primaryKeyPropertyApiName: "disclosureId",
  titlePropertyApiName: "disclosureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    disclosureId: str(),
    reportingPeriod: str(),
    navValue: dbl(),
    totalAum: dbl(),
    publishedAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrustDeedCustodyRecord = defineObject({
  apiName: "TrustDeedCustodyRecord",
  displayName: "Trust Deed Custody Record",
  pluralDisplayName: "Trust Deed Custody Records",
  description: "A custody record for physical trust-deed or fund-prospectus documents managed by the document-custody robot.",
  primaryKeyPropertyApiName: "custodyId",
  titlePropertyApiName: "custodyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    custodyId: str(),
    documentType: str(),
    storageLocation: str(),
    robotCustodianId: str(),
    lastAccessedAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGateDecision = defineObject({
  apiName: "GovernorGateDecision",
  displayName: "Governor Gate Decision",
  pluralDisplayName: "Governor Gate Decisions",
  description: "A decision record from the TrustFundGovernor gating a proposed action on the fund vehicle.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    actionRef: str(),
    riskLevel: str(),
    approved: bool(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFundVehicleHasSubscriptions = defineLink({
  apiName: "fundVehicleHasSubscriptions",
  one: {
    object: objFundVehicle,
    metadata: {
      apiName: "fundVehicle",
      displayName: "fundVehicle",
      pluralDisplayName: "fundVehicle",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLimitedPartnerSubscription,
    metadata: {
      apiName: "subscriptions",
      displayName: "subscriptions",
      pluralDisplayName: "subscriptions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFundVehicleIssuesCapitalCalls = defineLink({
  apiName: "fundVehicleIssuesCapitalCalls",
  one: {
    object: objFundVehicle,
    metadata: {
      apiName: "fundVehicleViaFundVehicleIssuesCapitalCalls",
      displayName: "fundVehicleViaFundVehicleIssuesCapitalCalls",
      pluralDisplayName: "fundVehicleViaFundVehicleIssuesCapitalCalls",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapitalCallNotice,
    metadata: {
      apiName: "capitalCallNotices",
      displayName: "capitalCallNotices",
      pluralDisplayName: "capitalCallNotices",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFundVehiclePublishesNav = defineLink({
  apiName: "fundVehiclePublishesNav",
  one: {
    object: objFundVehicle,
    metadata: {
      apiName: "fundVehicleViaFundVehiclePublishesNav",
      displayName: "fundVehicleViaFundVehiclePublishesNav",
      pluralDisplayName: "fundVehicleViaFundVehiclePublishesNav",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNavDisclosure,
    metadata: {
      apiName: "navDisclosures",
      displayName: "navDisclosures",
      pluralDisplayName: "navDisclosures",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFundVehicleMaintainsCustody = defineLink({
  apiName: "fundVehicleMaintainsCustody",
  one: {
    object: objFundVehicle,
    metadata: {
      apiName: "fundVehicleViaFundVehicleMaintainsCustody",
      displayName: "fundVehicleViaFundVehicleMaintainsCustody",
      pluralDisplayName: "fundVehicleViaFundVehicleMaintainsCustody",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrustDeedCustodyRecord,
    metadata: {
      apiName: "custodyRecords",
      displayName: "custodyRecords",
      pluralDisplayName: "custodyRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorGateReviewsAction = defineLink({
  apiName: "governorGateReviewsAction",
  one: {
    object: objGovernorGateDecision,
    metadata: {
      apiName: "governorGateDecision",
      displayName: "governorGateDecision",
      pluralDisplayName: "governorGateDecision",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapitalCallNotice,
    metadata: {
      apiName: "capitalCallNoticesRef5",
      displayName: "capitalCallNoticesRef5",
      pluralDisplayName: "capitalCallNoticesRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionIssueCapitalCallNotice = defineCreateObjectAction({
  objectType: objCapitalCallNotice,
  apiName: "issue-capital-call-notice",
  displayName: "Issue Capital Call Notice",
  description: "Creates a new capital call notice for a fund vehicle, requiring governor approval before issuance.",
  status: "active",
  parameterConfiguration: {
    noticeId: reqStr(),
    callAmount: reqDbl(),
    dueDate: reqTs(),
    governorApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordLpSubscription = defineCreateObjectAction({
  objectType: objLimitedPartnerSubscription,
  apiName: "record-lp-subscription",
  displayName: "Record LP Subscription",
  description: "Registers a new limited partner subscription commitment against the fund vehicle.",
  status: "active",
  parameterConfiguration: {
    subscriptionId: reqStr(),
    lpName: reqStr(),
    commitmentAmount: reqDbl(),
    paidInAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishNavDisclosure = defineCreateObjectAction({
  objectType: objNavDisclosure,
  apiName: "publish-nav-disclosure",
  displayName: "Publish NAV Disclosure",
  description: "Publishes a net asset value disclosure for a given reporting period.",
  status: "active",
  parameterConfiguration: {
    disclosureId: reqStr(),
    reportingPeriod: reqStr(),
    navValue: reqDbl(),
    totalAum: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDocumentCustody = defineCreateObjectAction({
  objectType: objTrustDeedCustodyRecord,
  apiName: "register-document-custody",
  displayName: "Register Document Custody",
  description: "Logs a physical document custody event managed by the document-custody robot.",
  status: "active",
  parameterConfiguration: {
    custodyId: reqStr(),
    documentType: reqStr(),
    storageLocation: reqStr(),
    robotCustodianId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorGate = defineCreateObjectAction({
  objectType: objGovernorGateDecision,
  apiName: "approve-governor-gate",
  displayName: "Approve Governor Gate",
  description: "Records a TrustFundGovernor approval decision for a gated action.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    actionRef: reqStr(),
    riskLevel: reqStr(),
    approved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
