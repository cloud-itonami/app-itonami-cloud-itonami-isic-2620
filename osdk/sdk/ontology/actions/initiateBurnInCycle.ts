import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateBurnInCycle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellTemperature: {
      displayName: 'CellTemperature';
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
    cycleCount: {
      displayName: 'CycleCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCalibration: {
      displayName: 'LastCalibration';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    robotArmId: {
      displayName: 'RobotArmId';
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
   * Starts a new burn-in verification cycle in the specified robot cell.
   */
  export interface Params {
    readonly cellTemperature: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cycleCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCalibration?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly robotArmId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Starts a new burn-in verification cycle in the specified robot cell.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateBurnInCycle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateBurnInCycle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Starts a new burn-in verification cycle in the specified robot cell.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} cellTemperature
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} cycleCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCalibration]
 * @param {ActionParam.PrimitiveType<"string">} robotArmId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateBurnInCycle extends ActionDefinition<initiateBurnInCycle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateBurnInCycle';
    description: 'Starts a new burn-in verification cycle in the specified robot cell.';
    displayName: 'Initiate Burn-In Cycle';
    modifiedEntities: {
      BurnInCell: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateBurnInCycle.ParamsDefinition;
    rid: 'ri.action.initiate-burn-in-cycle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-burn-in-cycle';

    signatures: initiateBurnInCycle.Signatures;
  };
  apiName: 'initiateBurnInCycle';
  type: 'action';
  unsanitizedApiName: 'initiate-burn-in-cycle';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateBurnInCycle: initiateBurnInCycle = {
  apiName: 'initiateBurnInCycle',
  type: 'action',
  unsanitizedApiName: 'initiate-burn-in-cycle',
  osdkMetadata: $osdkMetadata,
};
