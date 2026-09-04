import { IamClient } from '@docusign/iam-sdk';
import { TriggerWorkflowSuccess$inboundSchema } from '@docusign/iam-sdk/models/components';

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
    instanceName: ,
    triggerInputs: payload.triggerInputs || {},
  };

  try {
    return await client.maestro.workflows.triggerWorkflow({
      accountId: args.accountId,
      workflowId: args.workflowId,
      triggerWorkflow: triggerPayload,
    });
  } catch (error) {
    // SDK's generated matcher only accepts status 200, but Maestro returns 201 on a successful trigger
    if (error?.name === 'APIError' && error.statusCode === 201 && error.contentType?.includes('application/json')) {
      return TriggerWorkflowSuccess$inboundSchema.parse(JSON.parse(error.body));
    }
    throw error;
  }

  // throw new Error(`${TODO_PREFIX}: Implement triggerWorkflowInstance with IamClient and client.maestro.workflows.triggerWorkflow`);
};
