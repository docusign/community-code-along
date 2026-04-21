# [Embed & trigger workflows programmatically with the Docusign API | Part 3](https://www.youtube.com/watch?v=A7IRNP0_i_4&list=PLXpRTgmbu4opiHswskeQFMr1K0NkrVPpq&index=3)

## Step 1. Update the trigger method in the workflow designer
1. Go to the [workflow designer](https://apps-d.docusign.com/send/workflows/) and edit your desired workflow. </br><img src="../images/CCA-img3.1.1.png" width="800"/></br>
2. Update the trigger method to "From an API Call" </br><img src="../images/CCA-img3.1.2.png" width="700"/></br><img src="../images/CCA-img3.1.3.png" width="500"/></br>
3. Publish your changes.

## Step 2. Run the GitHub project
1. Open the project folder:
    ```
    cd community-code-along
    ```

2. Run the app in development mode:
    ```
    npm run dev
    ```

3. Open your browser to `http://localhost:5173`.
4. Log in with your Docusign developer account. At this point you should be able to log in and see the follow error message:
    </br><img src="../images/CCA-img3.2.1.png" width="700"/></br>
5. Open [server/services/workflowService.js](../server/services/workflowService.js).

## Step 1. Implement `getWorkflowDefinitions`
1. Find the `getWorkflowDefinitions` method.
2. Replace the placeholder return with the Maestro SDK call that lists workflows for the authenticated account:

     ```js
     export const getWorkflowDefinitions = async (args) => {
         const client = createIamClient(args, 'getWorkflowDefinitions');

         return client.maestro.workflows.getWorkflowsList({
             accountId: args.accountId,
         });
     };
     ```

3. Save the file and refresh the app.
4. Confirm that the previous workshop TODO error is gone and that the page now shows the active workflows in your Docusign account.

## Step 2. Implement `getWorkflowTriggerRequirements`
1. In the same file, find `getWorkflowTriggerRequirements`.
2. Replace the placeholder return with the Maestro SDK call that fetches trigger requirements for a single workflow:

     ```js
     export const getWorkflowTriggerRequirements = async (args) => {
         const client = createIamClient(args, 'getWorkflowTriggerRequirements');

         if (!args.workflowId) {
             const err = new Error(`${TODO_PREFIX}: Missing workflowId for getWorkflowTriggerRequirements`);
             err.statusCode = 400;
             throw err;
         }

         return client.maestro.workflows.getWorkflowTriggerRequirements({
             accountId: args.accountId,
             workflowId: args.workflowId,
         });
     };
     ```

3. Return to the browser and click **Open Workflow** on one of the active workflows.
4. Confirm the app now loads the required trigger inputs instead of showing a workshop TODO error.
5. If no inputs appear, that is valid for workflows that do not require any trigger fields.

## Step 3. Implement `triggerWorkflowInstance`
1. Find `triggerWorkflowInstance`.
2. Update the function so it:
     - creates and stores the IAM client
     - reuses the provided trigger requirements, or fetches them when they were not passed in
     - accepts either `payload.triggerInputs` or `payload.trigger_inputs`
     - triggers the workflow with the Maestro SDK
     - returns the response in the shape expected by the controller

3. Replace the placeholder body with the following implementation:

     ```js
     export const triggerWorkflowInstance = async (args, payload = {}, triggerRequirements = null) => {
         const client = createIamClient(args, 'triggerWorkflowInstance');

         if (!args.workflowId) {
             const err = new Error(`${TODO_PREFIX}: Missing workflowId for triggerWorkflowInstance`);
             err.statusCode = 400;
             throw err;
         }

         const requirements = triggerRequirements || (await getWorkflowTriggerRequirements(args));

         const triggerInputs =
             payload.triggerInputs ||
             payload.trigger_inputs ||
             {};

         const instance = await client.maestro.workflows.triggerWorkflow({
             accountId: args.accountId,
             workflowId: args.workflowId,
             triggerWorkflow: {
                 instanceName: `community-code-along-${Date.now()}`,
                 triggerInputs,
             },
         });

         return {
             instance,
             instanceUrl: instance?.instanceUrl || instance?.instance_url || null,
             triggerRequirements: requirements,
         };
     };
     ```

4. Save the file.
5. In the browser, open a workflow, fill in any required trigger input fields, and click **Run Workflow**.
6. Confirm the app now:
     - starts the workflow successfully
     - returns workflow and account details in the result panel
     - loads the embedded experience in the iframe when the API returns `instanceUrl`

## Final verification
1. Log in and confirm the workflow list loads.
2. Open a workflow and confirm required inputs are displayed.
3. Run the workflow and confirm the embedded workflow experience appears on the page.
4. If you see a `403` response, verify that Maestro is enabled for your developer account.
5. If you see no workflows, verify that the workflow you created in Part 2 is active.