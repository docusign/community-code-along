# [Build an automated agreement workflow with Docusign and Salesforce | Part 2](https://www.youtube.com/watch?v=XC4BKBEbpV8&list=PLXpRTgmbu4opiHswskeQFMr1K0NkrVPpq&index=2)

## Verify contact records in your Salesforce system of record
1. Log in to your Salesforce developer account: https://login.salesforce.com/
2. Go to All Contacts (.../lightning/o/Contact/list?filterName=AllContacts) </br><img src="../../images/CCA-img2.1.1.png" width="900"/></br>
3. Ensure that you can see Contact records, this data should be provisioned for you. If none exist create a contact with address information.

## Create a Maestro workflow from a workflow template
1. Login to your Docusign developer account and navigate to the [Maestro workflow designer](https://apps-d.docusign.com/send/workflows/).
2. Click **Create Workflow**.</br><img src="../../images/CCA-img2.2.1.png" width="900"/></br>
3. Search for the title "Address Change with Salesforce" and select the matching workflow template. </br><img src="../../images/CCA-img2.2.2.png" width="900"/></br>
4. Click **Use Template**.</br><img src="../../images/CCA-img2.2.4.png" width="900"/></br>

## Configure the workflow template steps
1. Review the full workflow flow to understand the default sequence and branching logic.</br><img src="../../images/CCA-img2.3.1.png" width="900"/></br>
2. Open **Customer Intake** make sure the "Customer Intake Form" webform is select and the participant is set to **Customer**.</br><img src="../../images/CCA-img2.3.2.png" width="500"/></br>
3. Open **Return Contact Info** and select the connection that you created in session 1 step 3. Select "Contact" as the type of record to read from. Verify the Salesforce fields being read are selected as shown:</br><img src="../../images/CCA-img2.3.3.png" width="500"/></br>
4. Open **Mailing Address Update Form** and confirm the web form used titled "Address Update Form" and the participant is **Customer**.</br><img src="../../images/CCA-img2.3.4.png" width="500"/></br>
5. In **Mailing Address Update Form**, go to **Map data fields**.</br><img src="../../images/CCA-img2.3.5.png" width="500"/></br>
6. Click **Map for Me** to auto-map the form fields to workflow variables.</br><img src="../../images/CCA-img2.3.6.png" width="700"/></br>
7. Open **Consent for Change - Prepare Template** and confirm fields are correctly mapped.</br><img src="../../images/CCA-img2.3.8.png" width="900"/></br>
9. Open **Consent for Change** and confirm direct signing is configured.</br><img src="../../images/CCA-img2.3.9.png" width="500"/></br>
10. Open **Completed Confirmation** and verify the message title and body. This step marks the end of customer interaction.</br><img src="../../images/CCA-img2.3.10.png" width="500"/></br>
11. Open **Update Mailing Address** and verify Salesforce write-back field mappings for the Contact record. These values should come from the **Consent For Change** step.</br><img src="../../images/CCA-img2.3.12.png" width="500"/></br>
12. Select the condition for writeback to the record where the `emailaddress` field of the record matches the `emailAddress` field from the **Consent For Change** step. </br><img src="../../images/CCA-img2.3.13.png" width="500"/></br>
13. Finally, open the **Store File in Salesforce** step and select the Record Id for the location. </br><img src="../../images/CCA-img2.3.14.png" width="500"/></br>

## Test the workflow
1. In Salesforce, open a seeded contact record with mailing address details.</br><img src="../../images/CCA-img2.4.1.png" width="900"/></br>
2. Launch the workflow and click **Start**.</br><img src="../../images/CCA-img2.4.2.png" width="500"/></br>
3. Complete the **Account Information** screen and click **Next**.</br><img src="../../images/CCA-img2.4.3.png" width="500"/></br>
4. Review the current mailing address and continue.</br><img src="../../images/CCA-img2.4.4.png" width="500"/></br>
5. Enter a new mailing address and click **Next**.</br><img src="../../images/CCA-img2.4.5.png" width="500"/></br>
6. Continue through the consent prompt to begin eSignature.</br><img src="../../images/CCA-img2.4.6.png" width="500"/></br>
7. Review the agreement, sign, and finish the signing flow.</br><img src="../../images/CCA-img2.4.7.png" width="900"/></br>
8. Confirm the completion message displays after submission.</br><img src="../../images/CCA-img2.4.8.png" width="900"/></br>
9. Confirm that the address update is reflected in Salesforce. </br><img src="../../images/CCA-img2.4.9.png" width="900"/></br>