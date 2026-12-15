import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceAssemblyPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationSeconds: {
      displayName: 'DurationSeconds';
      multiplicity: false;
      nullable: true;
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
    governorApproval: {
      displayName: 'GovernorApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseEndTimestamp: {
      displayName: 'PhaseEndTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseStartTimestamp: {
      displayName: 'PhaseStartTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Transitions a device unit to the next assembly phase with governor approval.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseEndTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly phaseStartTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a device unit to the next assembly phase with governor approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceAssemblyPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceAssemblyPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a device unit to the next assembly phase with governor approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [durationSeconds]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproval]
 * @param {ActionParam.PrimitiveType<"timestamp">} phaseEndTimestamp
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"timestamp">} phaseStartTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceAssemblyPhase extends ActionDefinition<advanceAssemblyPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceAssemblyPhase';
    description: 'Transitions a device unit to the next assembly phase with governor approval.';
    displayName: 'Advance Assembly Phase';
    modifiedEntities: {
      AssemblyPhaseRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceAssemblyPhase.ParamsDefinition;
    rid: 'ri.action.advance-assembly-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-assembly-phase';

    signatures: advanceAssemblyPhase.Signatures;
  };
  apiName: 'advanceAssemblyPhase';
  type: 'action';
  unsanitizedApiName: 'advance-assembly-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceAssemblyPhase: advanceAssemblyPhase = {
  apiName: 'advanceAssemblyPhase',
  type: 'action',
  unsanitizedApiName: 'advance-assembly-phase',
  osdkMetadata: $osdkMetadata,
};
