# Embed and Trigger Workflows with Docusign API | Workshop Part 3

This workshop uses TODO markers in code so participants can implement each Docusign SDK call step-by-step.

Files used in this session:
- [server/services/workflowService.js](../../server/services/workflowService.js)

## Optional: Run API flow with Postman **or** the Docusign API reference tool

### Postman
1. Open Postman in your browser or desktop app, or install using the [instructions](https://learning.postman.com/docs/getting-started/installation/installation-and-updates) provided by Postman for Windows, Mac, or Linux.
2. Select `File` --> `import` to upload the Workflows [collection](<Workflows - Trigger & Embed.postman_collection.json>) and [environement](Workflows.postman_environment.json). See [Postman instructions](https://learning.postman.com/docs/getting-started/importing-and-exporting/importing-data)
3. Open the Workflows environment and copy over your oAuth credentials from [config.json](../../config.json) to the appropriate Postman environment variable. </br><img src="../../images/CCA-img3.0.1.png" width="900"/></br>
4. Select the Workflows Collection folder and go to the **Authorization** tab. Ensure that all of the environment variables are accurate and select **Get new access token**. Sign in with your Docusign developer account and click to consent to the scopes presented. </br><img src="../../images/CCA-img3.0.6.png" width="700"/></br>
5. Run the **Get workflows list** endpoint to obtain the workflow ID. </br><img src="../../images/CCA-img3.0.2.png" width="600"/></br>
6. Run the **Get workflow trigger requirements** endpoint with the workflow ID obtained in the previous step to get a list of trigger inputs. </br><img src="../../images/CCA-img3.0.3.png" width="900"/></br>
7. Run the **Trigger workflow** endpoint with a request body that includes values for the trigger input fields obtained in the previous step. </br><img src="../../images/CCA-img3.0.4.png" width="900"/></br>. The response body includes the url for the workflow instance that you can open to complete the workflow or embed within an iframe in an application.

### Docusign API reference
1. Open the [Maestro Workflow API reference](https://developers.docusign.com/docs/maestro-api/reference/) in the Docusign developer center.
2. Expand the Workflows tab to see a list of all endpoints that can be used to interact with Docusign Workflows.
3. Sign in with your Docusign developer account.
4. Open the desired API endpoint and select **try it** to run the workflow with your account details. </br><img src="../../images/CCA-img3.0.5.png" width="900"/></br>

## Step 1. Prepare your workflow in Docusign
1. Open the [Workflow Designer](https://apps-d.docusign.com/send/workflows/) and edit the workflow you created in Session 2. </br><img src="../../images/CCA-img3.1.1.png" width="900"/></br>
2. Set the trigger method to **From an API Call**. </br><img src="../../images/CCA-img3.1.2.png" width="900"/></br></br><img src="../../images/CCA-img3.1.3.png" width="900"/></br>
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

### 3.3 Implement `triggerWorkflowInstance`
1. Open `triggerWorkflowInstance` in [server/services/workflowService.js](../../server/services/workflowService.js).
2. Use the method signature `(args, payload)`.
3. Create an IAM client using `args.accessToken`.
4. Build the request body object sent to the SDK as `triggerWorkflow`:

   ```js
   const triggerPayload = {
     instanceName: 'test',
     triggerInputs: payload.triggerInputs || {},
   }
   ```

5. Trigger the workflow with the IAM SDK endpoint:

   ```js
   const triggerResponse = await client.maestro.workflows.triggerWorkflow({
     accountId: args.accountId,
     workflowId: args.workflowId,
     triggerWorkflow: triggerPayload,
   })
   ```

6. Return the raw SDK response:

   ```js
   return triggerResponse
   ```

7. Save and restart the server if needed.

## Step 4. Trigger and Embed Verification

After implementing TODOs, `triggerWorkflowInstance` should:
- call `client.maestro.workflows.triggerWorkflow(...)`
- return the SDK response object (including `instanceUrl`)

Verify end-to-end behavior:
1. Open a workflow.
2. Fill required trigger fields.
3. Click **Run Workflow**.
4. Confirm the workflow starts and embed renders.

## Troubleshooting
1. `403` from Maestro endpoints: verify your developer account has Maestro enabled.
2. No workflows returned: ensure your workflow is published and active.
3. WORKSHOP TODO message: complete the matching TODO in workflow service.

## Step 5. Download an audit trail

### Using the UI
1. Go to the [Workflows tab]((https://apps-d.docusign.com/send/workflows/)) in your developer account.
2. Click the three-dot menu beside your desired workflow and select **View Activity Log**. </br><img src="../../images/CCA-img3.5.1.png" width="900"/></br>
3. You'll be able to view every action taken on that workflow. Select **Download CSV** to download the activity log. </br><img src="../../images/CCA-img3.5.2.png" width="900"/></br>

### Using the API
1. In Postman, or using the [API reference tool](https://developers.docusign.com/docs/maestro-api/reference/maestro/workflowinstancemanagement/getworkflowinstanceslist/), go to the **Get workflow instances list** endpoint to get a list of all instances for a given workflow in your account. 