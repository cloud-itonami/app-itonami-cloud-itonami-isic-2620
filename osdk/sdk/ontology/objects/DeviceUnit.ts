import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceRule } from './ComplianceRule.js';
import type { DefectScreeningRecord } from './DefectScreeningRecord.js';
import type { BurnInCell } from './BurnInCell.js';
import type { DeclarationOfConformity } from './DeclarationOfConformity.js';
import type { AssemblyPhaseRecord } from './AssemblyPhaseRecord.js';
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

export namespace DeviceUnit {
  export type PropertyKeys =
    | 'assemblyPhase'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeTimestamp'
    | 'isDefective'
    | 'productModel'
    | 'serialNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly burnInCells: BurnInCell.ObjectSet;
    readonly complianceChecks: ComplianceRule.ObjectSet;
    readonly declarations: DeclarationOfConformity.ObjectSet;
    readonly phaseRecords: AssemblyPhaseRecord.ObjectSet;
    readonly screeningRecords: DefectScreeningRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssemblyPhase'
     */
    readonly assemblyPhase: $PropType['string'] | undefined;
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
    readonly entityId: $PropType['string'];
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
     *   display name: 'IntakeTimestamp'
     */
    readonly intakeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDefective'
     */
    readonly isDefective: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductModel'
     */
    readonly productModel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SerialNumber'
     */
    readonly serialNumber: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DeviceUnit, DeviceUnit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeviceUnit.Props = keyof DeviceUnit.Props,
  > = $Osdk.Instance<DeviceUnit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeviceUnit.Props = keyof DeviceUnit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DeviceUnit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DeviceUnit';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DeviceUnit.ObjectSet;
    props: DeviceUnit.Props;
    linksType: DeviceUnit.Links;
    strictProps: DeviceUnit.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DeviceUnit';
    description: 'A single computer or peripheral equipment unit entering the final-assembly line for processing.';
    displayName: 'Device Unit';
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
      burnInCells: $ObjectMetadata.Link<BurnInCell, true>;
      complianceChecks: $ObjectMetadata.Link<ComplianceRule, true>;
      declarations: $ObjectMetadata.Link<DeclarationOfConformity, true>;
      phaseRecords: $ObjectMetadata.Link<AssemblyPhaseRecord, true>;
      screeningRecords: $ObjectMetadata.Link<DefectScreeningRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssemblyPhase'
       */
      assemblyPhase: $PropertyDef<'string', 'nullable', 'single'>;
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
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IntakeTimestamp'
       */
      intakeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDefective'
       */
      isDefective: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductModel'
       */
      productModel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SerialNumber'
       */
      serialNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DeviceUnit';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DeviceUnit = {
  type: 'object',
  apiName: 'DeviceUnit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DeviceUnit',
  },
} satisfies DeviceUnit & { internalDoNotUseMetadata: { rid: string } } as DeviceUnit;
