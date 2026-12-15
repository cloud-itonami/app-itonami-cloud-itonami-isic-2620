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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2620 under ADR-2608130100 and ADR-0093.",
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

export const objDeviceUnit = defineObject({
  apiName: "DeviceUnit",
  displayName: "Device Unit",
  pluralDisplayName: "Device Units",
  description: "A single computer or peripheral equipment unit entering the final-assembly line for processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serialNumber: str(),
    productModel: str(),
    intakeTimestamp: ts(),
    assemblyPhase: str(),
    isDefective: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceRule = defineObject({
  apiName: "ComplianceRule",
  displayName: "Compliance Rule",
  pluralDisplayName: "Compliance Rules",
  description: "A jurisdiction-specific EMC or product-safety rule that must be verified before Declaration-of-Conformity issuance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    ruleCategory: str(),
    thresholdValue: dbl(),
    isActive: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDefectScreeningRecord = defineObject({
  apiName: "DefectScreeningRecord",
  displayName: "Defect Screening Record",
  pluralDisplayName: "Defect Screening Records",
  description: "End-of-line quality screening result for a device unit, capturing pass/fail status and defect classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningResult: str(),
    defectCode: str(),
    screeningTimestamp: ts(),
    operatorId: str(),
    reworkCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBurnInCell = defineObject({
  apiName: "BurnInCell",
  displayName: "Burn-In Cell",
  pluralDisplayName: "Burn-In Cells",
  description: "A robot-controlled burn-in verification cell that stress-tests device units under controlled conditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellTemperature: dbl(),
    cycleCount: int(),
    robotArmId: str(),
    isOperational: bool(),
    lastCalibration: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeclarationOfConformity = defineObject({
  apiName: "DeclarationOfConformity",
  displayName: "Declaration of Conformity",
  pluralDisplayName: "Declaration of Conformitys",
  description: "The final regulatory document certifying that a device unit meets all applicable compliance requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    declarationNumber: str(),
    issuanceTimestamp: ts(),
    applicableDirectives: str(),
    signatoryId: str(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssemblyPhaseRecord = defineObject({
  apiName: "AssemblyPhaseRecord",
  displayName: "Assembly Phase Record",
  pluralDisplayName: "Assembly Phase Records",
  description: "A record tracking the progression of a device unit through the assembly pipeline phases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseStartTimestamp: ts(),
    phaseEndTimestamp: ts(),
    governorApproval: bool(),
    durationSeconds: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkUnitHasComplianceCheck = defineLink({
  apiName: "unitHasComplianceCheck",
  one: {
    object: objDeviceUnit,
    metadata: {
      apiName: "complianceChecks",
      displayName: "complianceChecks",
      pluralDisplayName: "complianceChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceRule,
    metadata: {
      apiName: "checkedUnits",
      displayName: "checkedUnits",
      pluralDisplayName: "checkedUnits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitHasScreeningResult = defineLink({
  apiName: "unitHasScreeningResult",
  one: {
    object: objDeviceUnit,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDefectScreeningRecord,
    metadata: {
      apiName: "screenedUnit",
      displayName: "screenedUnit",
      pluralDisplayName: "screenedUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitProcessedInBurnInCell = defineLink({
  apiName: "unitProcessedInBurnInCell",
  one: {
    object: objDeviceUnit,
    metadata: {
      apiName: "burnInCells",
      displayName: "burnInCells",
      pluralDisplayName: "burnInCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBurnInCell,
    metadata: {
      apiName: "processedUnits",
      displayName: "processedUnits",
      pluralDisplayName: "processedUnits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitYieldsDeclaration = defineLink({
  apiName: "unitYieldsDeclaration",
  one: {
    object: objDeviceUnit,
    metadata: {
      apiName: "declarations",
      displayName: "declarations",
      pluralDisplayName: "declarations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeclarationOfConformity,
    metadata: {
      apiName: "yieldingUnit",
      displayName: "yieldingUnit",
      pluralDisplayName: "yieldingUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitHasPhaseHistory = defineLink({
  apiName: "unitHasPhaseHistory",
  one: {
    object: objDeviceUnit,
    metadata: {
      apiName: "phaseRecords",
      displayName: "phaseRecords",
      pluralDisplayName: "phaseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssemblyPhaseRecord,
    metadata: {
      apiName: "trackedUnit",
      displayName: "trackedUnit",
      pluralDisplayName: "trackedUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterDeviceUnit = defineCreateObjectAction({
  objectType: objDeviceUnit,
  apiName: "register-device-unit",
  displayName: "Register Device Unit",
  description: "Registers a new device unit into the assembly pipeline at intake.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serialNumber: reqStr(),
    productModel: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyComplianceRule = defineCreateObjectAction({
  objectType: objComplianceRule,
  apiName: "verify-compliance-rule",
  displayName: "Verify Compliance Rule",
  description: "Checks whether a device unit satisfies a specific compliance rule threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    ruleCategory: reqStr(),
    thresholdValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDefectScreening = defineCreateObjectAction({
  objectType: objDefectScreeningRecord,
  apiName: "record-defect-screening",
  displayName: "Record Defect Screening",
  description: "Logs an end-of-line quality screening result for a device unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningResult: reqStr(),
    defectCode: reqStr(),
    screeningTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateBurnInCycle = defineCreateObjectAction({
  objectType: objBurnInCell,
  apiName: "initiate-burn-in-cycle",
  displayName: "Initiate Burn-In Cycle",
  description: "Starts a new burn-in verification cycle in the specified robot cell.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellTemperature: reqDbl(),
    cycleCount: reqInt(),
    robotArmId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueDeclarationOfConformity = defineCreateObjectAction({
  objectType: objDeclarationOfConformity,
  apiName: "issue-declaration-of-conformity",
  displayName: "Issue Declaration of Conformity",
  description: "Finalizes and issues a Declaration of Conformity for a fully verified device unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    declarationNumber: reqStr(),
    issuanceTimestamp: reqTs(),
    applicableDirectives: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceAssemblyPhase = defineCreateObjectAction({
  objectType: objAssemblyPhaseRecord,
  apiName: "advance-assembly-phase",
  displayName: "Advance Assembly Phase",
  description: "Transitions a device unit to the next assembly phase with governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseStartTimestamp: reqTs(),
    phaseEndTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
