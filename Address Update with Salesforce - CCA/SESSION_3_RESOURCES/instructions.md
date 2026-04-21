# Embed and Trigger Workflows with Docusign API | Workshop Part 3

This workshop uses TODO markers in code so participants can implement each Docusign SDK call step-by-step.

Files used in this session:
- [server/services/workflowService.js](../../server/services/workflowService.js)

## Step 1. Prepare your workflow in Docusign
1. Open the [Workflow Designer](https://apps-d.docusign.com/send/workflows/) and edit the workflow you created in Part 2.
2. Set the trigger method to **From an API Call**.
3. Publish the workflow.

## Step 2. Start the project locally
1. From the project root, install dependencies if needed:

   ```bash
   npm install
   ```

2. Start the app:

   ```bash
   npm run dev
   ```

3. Open http://localhost:5173.

## Step 3. Complete Workflow SDK TODOs

Open [server/services/workflowService.js](../../server/services/workflowService.js).
OAuth is already implemented for this workshop branch.

### 3.1 Implement `getWorkflowDefinitions`
1. Create an IAM client using `args.accessToken`.
2. Return workflow definitions via:

   ```js
   client.maestro.workflows.getWorkflowsList({ accountId: args.accountId })
   ```

3. Refresh the app and verify workflows are listed.

### 3.2 Implement `getWorkflowTriggerRequirements`
1. Create an IAM client using `args.accessToken`.
2. Return trigger requirements via:

   ```js
   client.maestro.workflows.getWorkflowTriggerRequirements({
     accountId: args.accountId,
     workflowId: args.workflowId,
   })
   ```

3. Open any workflow and verify required trigger fields load.

## Step 4. Trigger and Embed Verification

The `triggerWorkflowInstance` function is already wired to:
- read trigger requirements
- validate required trigger input values
- call the trigger URL
- return `instanceUrl` for embedding

Verify end-to-end behavior:
1. Open a workflow.
2. Fill required trigger fields.
3. Click **Run Workflow**.
4. Confirm the workflow starts and embed renders.

## Troubleshooting
1. `403` from Maestro endpoints: verify your developer account has Maestro enabled.
2. No workflows returned: ensure your workflow is published and active.
3. WORKSHOP TODO message: complete the matching TODO in workflow service.