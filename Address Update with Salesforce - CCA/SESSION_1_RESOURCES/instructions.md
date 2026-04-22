# [Getting Started with Docusign and Salesforce: Setup & Tooling | Community Code-Along Part 1](https://www.youtube.com/watch?v=Rj7B2MEHb48&list=PLXpRTgmbu4opiHswskeQFMr1K0NkrVPpq&index=1&pp=iAQBsAgC)

## Resources
* [Community Code along support/submission thread](https://community.docusign.com/general-74/code-along-thread-build-and-share-your-workflow-26872)
* [GitHub Link](https://github.com/docusign/community-code-along)
* [Docusign Developer Center](developers.docusign.com)
* [Docusign App Center](https://apps-d.docusign.com/app-center/)
* [Workflows Documentation](https://developers.docusign.com/docs/maestro-api/maestro101/workflows/)
* [Extension App Documentation](https://developers.docusign.com/extension-apps/)
* [Use Cases](https://developers.docusign.com/use-cases/)


## Step 1: Sign up for a free Docusign Developer Account
1. Open the Docusign Developer Center at https://developers.docusign.com
2. On the Developer Center, click Developer Account, then click Create account. </br><img src="../../images/CCA-img1.1.1.png" width="1000"/></br>
3. Enter First Name, Last Name, Email, Company, Company, and partnership status if
applicable. Use an email address not currently connected to an existing Docusign or
Salesforce account. Click **Get Started**. </br><img src="../../images/CCA-img1.1.2.png" width="500"/></br>
4. Locate and open the Docusign email notification sent to the email address you have
provided. Copy the confirmation code, paste it into the form in your browser, then click **Next**.</br><img src="../../images/CCA-img1.1.3.png" width="600"/></br><img src="../../images/CCA-img1.1.4.png" width="500"/></br>
5. If you are not redirected automatically, go to https://account-d.docusign.com and log into
your account. </br> <img src="../../images/CCA-img1.1.5.png" width="500"/></br>
6. Enter a password that meets the password rules shown, record it where you keep your
passwords, then click **Next**. Your account setup is complete and your developer account
opens. </br><img src="../../images/CCA-img1.1.6.png" width="500"/></br>

## Step 2. Sign up for a free Salesforce Developer Account
1. Go to the Salesforce Developer Center to sign up for a Salesforce developer account:
https://developer.salesforce.com/developer-legacy/signup
2. Fill in the required fields. Use the same email address tied to the Docusign developer
account you just created. Click **Sign me Up**. ![]()</br><img src="../../images/CCA-img1.2.1.png" width="900"/></br>
3. Locate and open the Salesforce email notification sent to the email address you have
provided. (This email may take several minutes to appear in your inbox.) Click **Verify
Account**, enter a password and security question, and select **Change Password**. </br><img src="../../images/CCA-img1.2.2.png" width="500"/></br>
4. Bookmark the login link from the email to make future access of your Salesforce developer
account easier.

## Step 3. Install and configure the Salesforce extension app
1. Go to the Docusign developer App Center: https://apps-d.docusign.com/app-center and log in your Docusign developer account. </br><img src="../../images/CCA-img1.3.1.png" width="800"/></br>
3. Select the Salesforce extension app tile from the home screen, or search for term "Salesforce" and select the first result. </br><img src="../../images/CCA-img1.3.2.png" width="800"/></br>
4. Click **Install App**. </br><img src="../../images/CCA-img1.3.3.png" width="800"/></br>
5. Click **Install and Authorize**. </br><img src="../../images/CCA-img1.3.4.png" width="500"/></br>
6. Click **Connect Account**. </br><img src="../../images/CCA-img1.3.5.png" width="500"/></br>
7. Select **Salesforce Production**. You should see the url that you normally use to login to your Salesforce account displayed beside the appropriate option.</br><img src="../../images/CCA-img1.3.06.png" width="500"/></br>
8. Select **Private**.</br><img src="../../images/CCA-img1.3.07.png" width="500"/></br>
9. Name your connection. This named connection will be reference in the workflow builder when adding a step that uses the Salesforce extension app. </br><img src="../../images/CCA-img1.3.08.png" width="500"/></br>
10. Login with your Salesforce developer account and verify your identity. </br><img src="../../images/CCA-img1.3.09.png" width="500"/></br><img src="../../images/CCA-img1.3.10.png" width="500"/></br>
11. Return the the App Center where you should see that you are successfully logged in with the Salesforce extension app.</br><img src="../../images/CCA-img1.3.11.png" width="500"/></br>

## Step 4. Download and configure the Community Code-Along GitHub project
Prerequisite: Install Tools
* [VSCode](https://code.visualstudio.com/docs/setup/setup-overview)
* [Git](https://git-scm.com/install/)
* [Node.js](https://nodejs.org/en/download)


1. Fork, clone, or download a zip of the GitHub repo. To clone:
    ```
    git clone https://github.com/docusign/community-code-along.git
    ```
2. Follow the instructions in the project's [README](../README.md) to create and configure an IK in your Developer account and install dependencies.
