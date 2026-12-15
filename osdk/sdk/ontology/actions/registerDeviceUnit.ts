import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDeviceUnit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assemblyPhase: {
      displayName: 'AssemblyPhase';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isDefective: {
      displayName: 'IsDefective';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    productModel: {
      displayName: 'ProductModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serialNumber: {
      displayName: 'SerialNumber';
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
   * Registers a new device unit into the assembly pipeline at intake.
   */
  export interface Params {
    readonly assemblyPhase?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isDefective?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly productModel: ActionParam.PrimitiveType<'string'>;

    readonly serialNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new device unit into the assembly pipeline at intake.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDeviceUnit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDeviceUnit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new device unit into the assembly pipeline at intake.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assemblyPhase]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isDefective]
 * @param {ActionParam.PrimitiveType<"string">} productModel
 * @param {ActionParam.PrimitiveType<"string">} serialNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerDeviceUnit extends ActionDefinition<registerDeviceUnit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDeviceUnit';
    description: 'Registers a new device unit into the assembly pipeline at intake.';
    displayName: 'Register Device Unit';
    modifiedEntities: {
      DeviceUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDeviceUnit.ParamsDefinition;
    rid: 'ri.action.register-device-unit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-device-unit';

    signatures: registerDeviceUnit.Signatures;
  };
  apiName: 'registerDeviceUnit';
  type: 'action';
  unsanitizedApiName: 'register-device-unit';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDeviceUnit: registerDeviceUnit = {
  apiName: 'registerDeviceUnit',
  type: 'action',
  unsanitizedApiName: 'register-device-unit',
  osdkMetadata: $osdkMetadata,
};
