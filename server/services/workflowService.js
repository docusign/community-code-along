import { IamClient } from '@docusign/iam-sdk';

const TODO_PREFIX = 'WORKSHOP TODO';

export const getWorkflowDefinitions = async (args) => {
  // TODO(Session 3): Create the IAM SDK client and return workflows for accountId.
  const client = new IamClient({accessToken: args.accessToken});
  return client.maestro.workflows.getWorkflowsList({accountId: args.accountId});
};

export const getWorkflowTriggerRequirements = async (args) => {
  // TODO(Session 3): Create the IAM SDK client and fetch trigger requirements for workflowId.
  const client = new IamClient({accessToken: args.accessToken});
  return client.maestro.workflows.getWorkflowTriggerRequirements({accountId: args.accountId, workflowId: args.workflowId});
};

export const triggerWorkflowInstance = async (args, payload) => {
  // TODO(Session 3): Validate required trigger inputs and trigger workflow via IAM SDK endpoint.
  const client = new IamClient({ accessToken: args.accessToken });
  const triggerPayload = {
    instanceName: `workflow-${Date.now()}`,
    triggerInputs: payload.triggerInputs || {},
  };

  const triggerResponse = await client.maestro.workflows.triggerWorkflow({
    accountId: args.accountId,
    workflowId: args.workflowId,
    triggerWorkflow: triggerPayload,
  });

  return triggerResponse;

  // throw new Error(`${TODO_PREFIX}: Implement triggerWorkflowInstance with IamClient and client.maestro.workflows.triggerWorkflow`);
};
