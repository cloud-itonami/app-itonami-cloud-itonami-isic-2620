import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueDeclarationOfConformity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicableDirectives: {
      displayName: 'ApplicableDirectives';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declarationNumber: {
      displayName: 'DeclarationNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    issuanceTimestamp: {
      displayName: 'IssuanceTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    signatoryId: {
      displayName: 'SignatoryId';
      multiplicity: false;
      nullable: true;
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
   * Finalizes and issues a Declaration of Conformity for a fully verified device unit.
   */
  export interface Params {
    readonly applicableDirectives: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declarationNumber: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuanceTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly signatoryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes and issues a Declaration of Conformity for a fully verified device unit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueDeclarationOfConformity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueDeclarationOfConformity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes and issues a Declaration of Conformity for a fully verified device unit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicableDirectives
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} declarationNumber
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuanceTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isValid]
 * @param {ActionParam.PrimitiveType<"string">} [signatoryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueDeclarationOfConformity extends ActionDefinition<issueDeclarationOfConformity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueDeclarationOfConformity';
    description: 'Finalizes and issues a Declaration of Conformity for a fully verified device unit.';
    displayName: 'Issue Declaration of Conformity';
    modifiedEntities: {
      DeclarationOfConformity: {
        created: true;
        modified: false;
      };
    };
    parameters: issueDeclarationOfConformity.ParamsDefinition;
    rid: 'ri.action.issue-declaration-of-conformity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-declaration-of-conformity';

    signatures: issueDeclarationOfConformity.Signatures;
  };
  apiName: 'issueDeclarationOfConformity';
  type: 'action';
  unsanitizedApiName: 'issue-declaration-of-conformity';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueDeclarationOfConformity: issueDeclarationOfConformity = {
  apiName: 'issueDeclarationOfConformity',
  type: 'action',
  unsanitizedApiName: 'issue-declaration-of-conformity',
  osdkMetadata: $osdkMetadata,
};
