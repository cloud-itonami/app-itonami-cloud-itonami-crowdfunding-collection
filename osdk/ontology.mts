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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-crowdfunding-collection under ADR-2608130100 and ADR-0093.",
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

export const objCampaign = defineObject({
  apiName: "Campaign",
  displayName: "Campaign",
  pluralDisplayName: "Campaigns",
  description: "A crowdfunding campaign with lifecycle states from :live through :funding-succeeded to :collecting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignName: str(),
    creatorId: str(),
    targetAmount: dbl(),
    currentAmount: dbl(),
    deadline: ts(),
    phase: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBacker = defineObject({
  apiName: "Backer",
  displayName: "Backer",
  pluralDisplayName: "Backers",
  description: "An individual who pledged funds to a campaign and is subject to collection authorisation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    backerName: str(),
    pledgeAmount: dbl(),
    pledgeTimestamp: ts(),
    rewardTierId: str(),
    paymentMethodHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionPlan = defineObject({
  apiName: "CollectionPlan",
  displayName: "Collection Plan",
  pluralDisplayName: "Collection Plans",
  description: "An authorisation plan that refuses to exist for campaigns not in :funding-succeeded or :collecting state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignId: str(),
    totalCharged: dbl(),
    totalSettled: dbl(),
    status: str(),
    authorisedAt: ts(),
    finalizedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only record of a governance decision or collection event with a named author.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorId: str(),
    campaignId: str(),
    timestamp: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRewardTier = defineObject({
  apiName: "RewardTier",
  displayName: "Reward Tier",
  pluralDisplayName: "Reward Tiers",
  description: "A tier of rewards offered to backers at a given pledge level.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tierName: str(),
    pledgeLevel: dbl(),
    description: str(),
    inventoryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionAdvisor = defineObject({
  apiName: "CollectionAdvisor",
  displayName: "Collection Advisor",
  pluralDisplayName: "Collection Advisors",
  description: "The advisor node sealed into a langgraph StateGraph that evaluates collection eligibility and proposes actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    advisorState: str(),
    lastEvaluationAt: ts(),
    recommendation: str(),
    confidence: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCampaignHasBackers = defineLink({
  apiName: "campaignHasBackers",
  one: {
    object: objCampaign,
    metadata: {
      apiName: "backers",
      displayName: "backers",
      pluralDisplayName: "backers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBacker,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignHasRewardTiers = defineLink({
  apiName: "campaignHasRewardTiers",
  one: {
    object: objCampaign,
    metadata: {
      apiName: "rewardTiers",
      displayName: "rewardTiers",
      pluralDisplayName: "rewardTiers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRewardTier,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBackerPledgedForTier = defineLink({
  apiName: "backerPledgedForTier",
  one: {
    object: objBacker,
    metadata: {
      apiName: "selectedTier",
      displayName: "selectedTier",
      pluralDisplayName: "selectedTier",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRewardTier,
    metadata: {
      apiName: "backers",
      displayName: "backers",
      pluralDisplayName: "backers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCollectionPlanForCampaign = defineLink({
  apiName: "collectionPlanForCampaign",
  one: {
    object: objCollectionPlan,
    metadata: {
      apiName: "collectionPlans",
      displayName: "collectionPlans",
      pluralDisplayName: "collectionPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCampaign,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryForCampaign = defineLink({
  apiName: "auditEntryForCampaign",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCampaign,
    metadata: {
      apiName: "campaignRef5",
      displayName: "campaignRef5",
      pluralDisplayName: "campaignRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAuthoriseCollectionPlan = defineCreateObjectAction({
  objectType: objCollectionPlan,
  apiName: "authorise-collection-plan",
  displayName: "Authorise Collection Plan",
  description: "Authorises a collection plan against a campaign, enforcing that the campaign is in :funding-succeeded or :collecting state. The governor re-checks independently.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignId: reqStr(),
    totalCharged: reqDbl(),
    totalSettled: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeCollectionPlan = defineCreateObjectAction({
  objectType: objCollectionPlan,
  apiName: "finalize-collection-plan",
  displayName: "Finalize Collection Plan",
  description: "Finalizes an authorised collection plan, recording the statement of what actually landed. Escalates in every phase including 3.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignId: reqStr(),
    totalCharged: reqDbl(),
    totalSettled: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends a new entry to the append-only audit ledger with a named author and event type.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    campaignId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCampaignPhase = defineCreateObjectAction({
  objectType: objCampaign,
  apiName: "advance-campaign-phase",
  displayName: "Advance Campaign Phase",
  description: "Advances the campaign through the 0→3 phase gate, enforcing that no edge exists from :live to :collecting without passing through :funding-succeeded.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignName: reqStr(),
    creatorId: reqStr(),
    targetAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateCollectionEligibility = defineCreateObjectAction({
  objectType: objCollectionAdvisor,
  apiName: "evaluate-collection-eligibility",
  displayName: "Evaluate Collection Eligibility",
  description: "Triggers the advisor node to evaluate whether a campaign is eligible for collection and produce a recommendation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    advisorState: reqStr(),
    lastEvaluationAt: reqTs(),
    recommendation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
