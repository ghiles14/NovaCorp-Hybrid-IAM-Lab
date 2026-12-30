

\# NovaCorp IAM Portal — OIDC Application



\## 1. Overview



The NovaCorp IAM Portal is a Single Page Application (SPA) developed to demonstrate identity and access management capabilities using Microsoft Entra ID.



The application provides a practical implementation of OpenID Connect authentication, OAuth 2.0 authorization, Microsoft Graph integration and client-side Role-Based Access Control (RBAC).



The original application interface and source code comments are maintained in French.



\## 2. Objectives



\- Implement authentication using Microsoft Entra ID.

\- Demonstrate the Authorization Code Flow with PKCE.

\- Inspect ID token claims.

\- Acquire access tokens using MSAL.

\- Access Microsoft Graph using delegated permissions.

\- Demonstrate application roles and group-based access assignments.

\- Evaluate unauthorized access and privilege revocation scenarios.



\## 3. Technology Stack



| Technology | Purpose |

|---|---|

| Microsoft Entra ID | Identity provider |

| OpenID Connect | Authentication |

| OAuth 2.0 | Authorization |

| Authorization Code with PKCE | Secure SPA authentication flow |

| MSAL Browser | Authentication and token management |

| Microsoft Graph | User profile retrieval |

| JavaScript | Application logic |

| HTML and CSS | User interface |

| Node.js and npm | Development environment |

| Vite | Development server and production build |



\## 4. Application Architecture



```mermaid

flowchart TD

&#x20;   U\[User] --> SPA\[NovaCorp IAM Portal]

&#x20;   SPA --> MSAL\[MSAL Browser]

&#x20;   MSAL --> ENTRA\[Microsoft Entra ID]

&#x20;   ENTRA --> MSAL

&#x20;   MSAL --> SPA

&#x20;   SPA --> RBAC\[Role-Based Interface]

&#x20;   SPA --> GRAPH\[Microsoft Graph API]

&#x20;   GRAPH --> PROFILE\[User Profile]

```



\## 5. Authentication Flow



The application uses the OAuth 2.0 Authorization Code Flow with PKCE and OpenID Connect through MSAL Browser.



```mermaid

sequenceDiagram

&#x20;   actor User

&#x20;   participant SPA as NovaCorp IAM Portal

&#x20;   participant Entra as Microsoft Entra ID

&#x20;   participant Graph as Microsoft Graph



&#x20;   User->>SPA: Sign in

&#x20;   SPA->>Entra: Authorization request with PKCE

&#x20;   Entra->>User: Authentication

&#x20;   Entra-->>SPA: Authorization code

&#x20;   SPA->>Entra: Code and code verifier

&#x20;   Entra-->>SPA: Token response

&#x20;   SPA->>SPA: Process ID token claims

&#x20;   SPA->>SPA: Evaluate application roles

&#x20;   SPA->>Graph: GET /v1.0/me with access token

&#x20;   Graph-->>SPA: User profile

```



\## 6. Application Registration



| Setting | Configuration |

|---|---|

| Application name | NovaCorp - Application OIDC |

| Supported account types | Single tenant |

| Platform | Single Page Application |

| Redirect URI | http://localhost:3000 |

| Authentication flow | Authorization Code with PKCE |

| Microsoft Graph permission | User.Read (Delegated) |

| Assignment required | Yes |

| Client secret | Not used |

| Token cache | sessionStorage |



Tenant-specific identifiers have been replaced with placeholders in the published source code.



\## 7. Role-Based Access Control



The application reads the roles claim from the authenticated account's ID token and adapts the interface accordingly.



\### Role Hierarchy



| Permission | Reader | Manager | Admin |

|---|---|---|---|

| Read data | Yes | Yes | Yes |

| Edit data | No | Yes | Yes |

| Administration | No | No | Yes |



\### Group-Based Assignments



| Security group | Application role |

|---|---|

| HR | Manager |

| IT | Admin |

| MGT | Reader |

| AD-HR | Manager |

| AD-IT | Admin |

| AD-Management | Reader |

| PIM-OIDC-READER | Reader |



The Finance groups do not receive an application role in the tested configuration.



Temporary Reader access was also demonstrated through PIM for Groups.



\## 8. Microsoft Graph Integration



The application acquires an access token using MSAL and calls:



```http

GET https://graph.microsoft.com/v1.0/me

Authorization: Bearer <access\_token>

```



The delegated User.Read permission allows the application to retrieve the authenticated user's profile.



The ID token is used to inspect authentication claims, while the access token is used to authorize Microsoft Graph requests.



\## 9. Project Structure



```text

11-OIDC-Application/

├── app.js

├── authConfig.js

├── index.html

├── package.json

├── package-lock.json

├── .gitignore

└── README.md

```



| File | Description |

|---|---|

| app.js | Authentication, token handling, Graph requests and RBAC |

| authConfig.js | MSAL configuration and requested scopes |

| index.html | Application interface |

| package.json | Dependencies and npm scripts |

| package-lock.json | Dependency lock file |

| .gitignore | Excluded local and generated files |



\## 10. Installation and Configuration



\### Prerequisites



\- A Node.js version compatible with Vite 8.

\- npm.

\- A Microsoft Entra ID tenant.

\- A configured SPA application registration.

\- Test users and application role assignments.



\### Clone the Repository



```bash

git clone https://github.com/ghiles14/NovaCorp-Hybrid-IAM-Lab.git

cd NovaCorp-Hybrid-IAM-Lab/11-OIDC-Application

```



\### Configure Microsoft Entra ID



Update the placeholders in authConfig.js:



```javascript

export const msalConfig = {

&#x20;   auth: {

&#x20;       clientId: "YOUR\_CLIENT\_ID",

&#x20;       authority: "https://login.microsoftonline.com/YOUR\_TENANT\_ID",

&#x20;       redirectUri: "http://localhost:3000"

&#x20;   },

&#x20;   cache: {

&#x20;       cacheLocation: "sessionStorage"

&#x20;   }

};

```



Configure the SPA redirect URI, delegated Microsoft Graph permissions, application roles and enterprise application assignments in Microsoft Entra ID.



\### Install Dependencies



```bash

npm ci

```



\### Start the Application



```bash

npm run dev

```



Open http://localhost:3000 in a browser.



On Windows PowerShell, npm.cmd can be used instead of npm if PowerShell script execution is restricted.



\### Build for Production



```bash

npm run build

```



\## 11. Build Validation



| Validation | Result |

|---|---|

| Dependency installation | Passed |

| Production build | Passed |

| Vite version | 8.4.4 |

| Transformed modules | 165 |

| Build duration | 492 ms |

| Vulnerabilities reported by npm audit | 0 |



Build validation was performed on the sanitized repository copy.



Functional authentication tests were performed using the original tenant-connected application.



\## 12. Functional Validation



| Test | Result |

|---|---|

| OIDC authentication | Passed |

| Authorization Code Flow with PKCE | Passed |

| ID token claims inspection | Passed |

| Microsoft Graph profile retrieval | Passed |

| Reader interface | Passed |

| Manager interface | Passed |

| Admin interface | Passed |

| Unassigned user access denial | Passed |

| Temporary Reader access through PIM | Passed |

| Access denial in a new session after PIM deactivation | Passed |



\## 13. Security Considerations



\- No client secret is embedded in the SPA.

\- PKCE is managed by MSAL Browser.

\- Tokens are cached in sessionStorage.

\- Microsoft Graph access uses delegated permissions.

\- Enterprise application assignment is required.

\- Tenant-specific identifiers are anonymized.

\- Dependencies and generated build files are excluded from Git.

\- Raw tokens and authentication credentials must not be published.



\## 14. Laboratory Limitations



This application is an educational IAM demonstration, not a production-ready authorization system.



\- RBAC is implemented at the user interface level.

\- Hidden buttons do not constitute a security boundary.

\- No backend authorization layer is implemented.

\- Read, edit and administration actions are simulated.

\- Existing sessions may retain previously issued role claims after privilege revocation.

\- The sanitized source requires valid tenant configuration before authentication can be performed.

\- A successful dependency audit does not guarantee the absence of all security vulnerabilities.



A production implementation must enforce authorization on the server and validate access tokens and permissions independently.



\## 15. Related Modules



\- \[SSO and Federation](../04-SSO-Federation/)

\- \[Role-Based Access Control](../05-RBAC/)

\- \[Privileged Access](../06-Privileged-Access/)

\- \[Hybrid Identity](../08-Hybrid-Identity/)

\- \[Audit and Monitoring](../10-Audit-Monitoring/)

\- \[Test Results](../12-Test-Results/)





\## 16. Implementation Evidence



The following screenshots document the functional validation of the original NovaCorp IAM Portal connected to Microsoft Entra ID.



\### 16.1 Unauthenticated Application



Initial application state before authentication. No application role or RBAC functionality is available.



!\[Unauthenticated portal](screenshots/01-portal-login.png)



\### 16.2 Manager Role



Alice Martin successfully authenticates and receives the Manager application role. Read and edit functionalities are visible, while administration is hidden.



!\[Manager role](screenshots/02-manager-role.png)



\### 16.3 OpenID Connect ID Token Claims



Inspection of ID token claims, including the authenticated user identity, token validity timestamps, token version and Manager application role.



!\[ID token claims](screenshots/03-id-token-claims.png)



\### 16.4 Microsoft Graph Integration



Successful retrieval of the authenticated user's profile through the Microsoft Graph /me endpoint using delegated User.Read permissions.



!\[Microsoft Graph profile](screenshots/04-microsoft-graph-profile.png)



\### 16.5 Reader Role



David Robert receives the Reader application role. Only the read functionality is visible.



!\[Reader role](screenshots/05-reader-role.png)



\### 16.6 Admin Role



Sarah Laurent receives the Admin application role. Read, edit and administration functionalities are visible.



!\[Admin role](screenshots/06-admin-role.png)



\### 16.7 Unauthorized Access Denial



Microsoft Entra ID rejects Thomas Bernard's authentication attempt for the application with error AADSTS50105 because no active application assignment grants him access.



!\[Unauthorized access](screenshots/07-unauthorized-access.png)



\### 16.8 Authorization Code Flow with PKCE



The authorization request demonstrates the use of response\_type=code and code\_challenge\_method=S256.



!\[PKCE authorization request](screenshots/08-pkce-authorization-request.png)



\### 16.9 Token Exchange



The token request demonstrates the authorization code exchange, requested scopes and redirect URI.



!\[PKCE token request](screenshots/09-pkce-token-request.png)



The presence of the code\_verifier parameter and grant\_type=authorization\_code confirms the use of PKCE during the token exchange.



!\[PKCE code verifier](screenshots/09b-pkce-code-verifier.png)



\### 16.10 Logout



After logout, the application returns to its unauthenticated state. Application roles and RBAC functionalities are no longer displayed.



!\[Application logout](screenshots/10-logout.png)



\### Evidence Summary



| Security capability | Validation |

|---|---|

| OpenID Connect authentication | Passed |

| OAuth 2.0 Authorization Code Flow | Passed |

| PKCE with S256 | Passed |

| ID token claims inspection | Passed |

| Microsoft Graph delegated access | Passed |

| Reader interface | Passed |

| Manager interface | Passed |

| Admin interface | Passed |

| Unassigned user access denial | Passed |

| Application logout | Passed |



All screenshots were collected from the functional laboratory application. Tenant-specific identifiers and sensitive authentication parameters have been redacted.



RBAC actions are simulated at the interface level. Server-side authorization and immediate revocation of previously issued tokens are outside the scope of this demonstration.



