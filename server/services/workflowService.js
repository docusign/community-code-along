import { IamClient } from '@docusign/iam-sdk';

const TODO_PREFIX = 'WORKSHOP TODO';

export const getWorkflowDefinitions = async (args) => {
  // TODO(Session 3): Create the IAM SDK client and return workflows for accountId.
  throw new Error(`${TODO_PREFIX}: Implement getWorkflowDefinitions with IamClient and client.maestro.workflows.getWorkflowsList`);
};

export const getWorkflowTriggerRequirements = async (args) => {
  // TODO(Session 3): Create the IAM SDK client and fetch trigger requirements for workflowId.
  throw new Error(`${TODO_PREFIX}: Implement getWorkflowTriggerRequirements with IamClient and client.maestro.workflows.getWorkflowTriggerRequirements`);
};

export const triggerWorkflowInstance = async (args, payload) => {
  // TODO(Session 3): Validate required trigger inputs and trigger workflow via IAM SDK endpoint.
  throw new Error(`${TODO_PREFIX}: Implement triggerWorkflowInstance with IamClient and client.maestro.workflows.triggerWorkflow`);
};
