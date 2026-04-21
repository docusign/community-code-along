import { IamClient } from '@docusign/iam-sdk';

const TODO_PREFIX = 'WORKSHOP TODO';

const decodeEscapedUrl = (value) => String(value || '').replace(/\\u0026/g, '&');

const extractEmbedUrl = (instance) => instance?.instance_url || null;

const getTriggerUrl = (requirements) => decodeEscapedUrl(requirements?.triggerHttpConfig?.url);

const getRequiredKeys = (requirements) => (requirements?.triggerInputSchema || [])
  .map((entry) => (typeof entry === 'string' ? entry : entry?.fieldName))
  .filter(Boolean);

export const getWorkflowDefinitions = async (args) => {
  // TODO(Session 3): Create the IAM SDK client and return workflows for accountId.
  throw new Error(`${TODO_PREFIX}: Implement getWorkflowDefinitions with IamClient and client.maestro.workflows.getWorkflowsList`);
};

export const getWorkflowTriggerRequirements = async (args) => {
  // TODO(Session 3): Create the IAM SDK client and fetch trigger requirements for workflowId.
  throw new Error(`${TODO_PREFIX}: Implement getWorkflowTriggerRequirements with IamClient and client.maestro.workflows.getWorkflowTriggerRequirements`);
};

export const triggerWorkflowInstance = async (args, payload = {}, triggerRequirements = null) => {
  const requirements =
    triggerRequirements ||
    (await getWorkflowTriggerRequirements({
      accessToken: args.accessToken,
      accountId: args.accountId,
      workflowId: args.workflowId,
    }));

  const triggerUrl = getTriggerUrl(requirements);

  if (!triggerUrl) {
    const err = new Error('Trigger URL missing from trigger requirements response');
    err.statusCode = 500;
    err.context = { triggerRequirements: requirements };
    throw err;
  }

  const requiredKeys = getRequiredKeys(requirements);
  const providedInputs = payload.triggerInputs || payload.trigger_inputs || payload || {};
  const missingRequiredInputs = requiredKeys.filter((key) => {
    const value = providedInputs[key];
    return value === undefined || value === null || value === '';
  });

  if (missingRequiredInputs.length > 0) {
    const err = new Error(`Missing required trigger inputs: ${missingRequiredInputs.join(', ')}`);
    err.statusCode = 400;
    err.context = {
      missingRequiredInputs,
      requiredTriggerInputs: requiredKeys,
      triggerRequirements: requirements,
    };
    throw err;
  }

  const response = await fetch(triggerUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${args.accessToken}`,
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      instance_name: payload.instanceName || payload.instance_name || `workflow-${Date.now()}`,
      trigger_inputs: providedInputs,
    }),
  });

  const instance = await response.json().catch(() => ({}));

  if (!response.ok) {
    const err = new Error(
      instance?.message || instance?.error || `Failed to trigger workflow (HTTP ${response.status})`
    );
    err.statusCode = response.status;
    err.context = { triggerRequirements: requirements };
    throw err;
  }

  return {
    instance,
    instanceUrl: extractEmbedUrl(instance),
    triggerRequirements: requirements,
  };
};
