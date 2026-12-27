# Single Sign-On and Identity Federation



## 1. Overview



This module explores application integration and identity federation using Microsoft Entra ID as a centralized Identity Provider (IdP).



Two application integration approaches were implemented:



- SAML 2.0 federation using Microsoft Entra SAML Toolkit.

- OpenID Connect and OAuth 2.0 using a custom web application.



## 2. Objectives



- Integrate applications with Microsoft Entra ID.

- Implement centralized authentication.

- Configure SAML 2.0 federation.

- Analyze SAML assertions.

- Implement OpenID Connect authentication.

- Implement OAuth 2.0 delegated authorization.

- Analyze the Authorization Code Flow with PKCE.

- Inspect ID Token claims.

- Restrict application access through group assignments.

- Integrate application authentication with Conditional Access.



## 3. Federation Architecture



```mermaid

flowchart LR

    USER["NovaCorp Users"]

    IDP["Microsoft Entra ID"]

    SAML["SAML Toolkit"]

    OIDC["NovaCorp OIDC Application"]

    GRAPH["Microsoft Graph API"]



    USER --> IDP

    IDP -->|SAML Assertion| SAML

    IDP -->|OIDC and OAuth 2.0| OIDC

    OIDC -->|Access Token| GRAPH

```



Microsoft Entra ID provides centralized authentication and application access management.



## 4. SAML 2.0 Federation



### Application Configuration



Microsoft Entra SAML Toolkit was integrated as an Enterprise Application.



| Parameter | Configuration |
|---|---|
| Identity Provider | Microsoft Entra ID |
| Service Provider | Microsoft Entra SAML Toolkit |
| Protocol | SAML 2.0 |
| Application assignment required | Yes |
| Assigned group | HR |
| NameID format | Email address |
| NameID source | user.userprincipalname |
| Signing algorithm | RSA-SHA256 |



### Implementation



1\. Create the Enterprise Application.

2\. Select SAML-based Single Sign-On.

3\. Configure the Entity ID.

4\. Configure the Assertion Consumer Service URL.

5\. Configure the application sign-on URL.

6\. Configure user attributes and claims.

7\. Download the SAML signing certificate.

8\. Configure the Service Provider with IdP information.

9\. Assign the HR security group.

10\. Initiate authentication using the assigned test user.

11\. Inspect the generated SAML Response.

12\. Analyze Microsoft Entra sign-in logs.



## 5. SAML Authentication Flow



```mermaid

sequenceDiagram

    actor U as User

    participant SP as Service Provider

    participant IDP as Microsoft Entra ID



    U->>SP: Request application access

    SP-->>U: Redirect with SAML AuthnRequest

    U->>IDP: Submit authentication request

    IDP->>U: Authenticate user

    IDP->>IDP: Evaluate access policies

    IDP-->>U: Signed SAML Response

    U->>SP: Submit SAML Response to ACS

    SP->>SP: Validate assertion

    SP-->>U: Establish application session if valid

```



This diagram represents the expected SAML authentication flow.



The final Service Provider session establishment was not successfully validated in the laboratory.



## 6. SAML Assertion Analysis



The generated Base64-encoded SAML Response was inspected.



The following elements were identified:



| Element | Purpose |
|---|---|
| Issuer | Identifies the Identity Provider |
| Destination | Identifies the receiving endpoint |
| Audience | Identifies the intended Service Provider |
| NameID | Identifies the authenticated user |
| Signature | Protects assertion authenticity and integrity |
| Status | Indicates the SAML response status |
| Given name | Provides the user's first name |
| Surname | Provides the user's last name |



The SAML Response contained a successful status and the expected identity information.



The assertion used an RSA-SHA256 signature.



Base64 encoding does not provide encryption or confidentiality.



Raw assertions and authentication tokens are excluded from this repository.



## 7. SAML Validation Results



| Test Scenario | Result |
|---|---|
| Enterprise Application configuration | Passed |
| SAML endpoint configuration | Completed |
| Signing certificate configuration | Completed |
| HR group assignment | Completed |
| User authentication at Identity Provider | Passed |
| Successful Entra sign-in event | Passed |
| SAML Response generation | Passed |
| SAML assertion inspection | Completed |
| Service Provider assertion acceptance | Not validated |
| Final application session | Not validated |
| Unauthorized user access test | Not performed |



### Troubleshooting



The Service Provider returned a generic processing error after authentication.



The following configuration elements were reviewed:



- Entity ID.

- Assertion Consumer Service URL.

- NameID configuration.

- Signing certificate.

- Signature configuration.

- Application access through My Apps.

- Microsoft Entra sign-in logs.



Authentication and SAML Response generation were confirmed on the Identity Provider side.



However, the exact cause of the Service Provider error was not established.



The SAML integration is therefore documented as partially validated.



## 8. OpenID Connect Application



A custom Single Page Application (SPA) was developed to demonstrate modern authentication and authorization.



### Technology Stack



| Component | Technology |
|---|---|
| Identity Provider | Microsoft Entra ID |
| Application type | Single Page Application |
| Frontend | HTML, CSS and JavaScript |
| Authentication library | MSAL.js |
| Development environment | Node.js |
| Development server | Vite |
| Authentication protocol | OpenID Connect |
| Authorization framework | OAuth 2.0 |
| Authorization flow | Authorization Code with PKCE |
| External API | Microsoft Graph |



### Application Registration



| Parameter | Configuration |
|---|---|
| Application name | NovaCorp - Application OIDC |
| Supported accounts | Single tenant |
| Platform | Single Page Application |
| Redirect URI | http://localhost:3000 |
| API permission | Microsoft Graph User.Read |
| Permission type | Delegated |
| Client secret | Not used |
| Implicit grant | Disabled |
| Token cache | Session storage |



Tenant-specific identifiers are excluded from public documentation.



## 9. OpenID Connect and OAuth 2.0



OpenID Connect provides an identity layer on top of OAuth 2.0.



| Technology | Primary Purpose |
|---|---|
| OpenID Connect | User authentication |
| OAuth 2.0 | Delegated authorization |
| ID Token | Communicate authenticated user identity |
| Access Token | Authorize access to a protected resource |
| Refresh Token | Obtain new tokens when permitted |
| PKCE | Protect authorization code redemption |



The application uses OpenID Connect to authenticate users and OAuth 2.0 to access Microsoft Graph on behalf of the authenticated user.



## 10. Authorization Code Flow with PKCE



```mermaid

sequenceDiagram

    actor U as User

    participant APP as NovaCorp SPA

    participant IDP as Microsoft Entra ID

    participant API as Microsoft Graph



    U->>APP: Select Sign In

    APP->>APP: Generate code verifier and challenge

    APP->>IDP: Authorization request with code challenge

    IDP->>U: Authenticate user

    IDP->>IDP: Evaluate access policies

    IDP-->>APP: Authorization code

    APP->>IDP: Code and code verifier

    IDP->>IDP: Validate PKCE

    IDP-->>APP: ID Token and Access Token

    APP->>API: API request with Access Token

    API-->>APP: Authorized user information

    APP-->>U: Display application interface

```



### PKCE Mechanism



PKCE stands for Proof Key for Code Exchange.



The application generates a random code verifier and derives a code challenge using SHA-256.



The code challenge is sent during the authorization request.



The original code verifier is subsequently provided during the token request.



Microsoft Entra ID verifies that the code verifier corresponds to the original challenge before issuing tokens.



This mechanism protects against unauthorized redemption of intercepted authorization codes.



## 11. Authorization Request Analysis



Browser developer tools were used to inspect the authorization request.



The following parameters were observed:



| Parameter | Purpose |
|---|---|
| client_id | Identifies the application |
| redirect_uri | Defines the registered callback |
| response_type=code | Requests an authorization code |
| scope | Defines requested permissions |
| state | Correlates the request and response |
| nonce | Associates the ID Token with the authentication request |
| code_challenge | PKCE challenge |
| code_challenge_method=S256 | SHA-256 challenge transformation |



The token request was also inspected.



| Parameter | Purpose |
|---|---|
| grant_type=authorization_code | Specifies the OAuth grant |
| code | Authorization code |
| code_verifier | Original PKCE verifier |
| client_id | Identifies the application |
| redirect_uri | Registered redirect URI |



The actual authorization code, verifier and tokens are intentionally excluded.



## 12. ID Token Claims Analysis



The application displays selected claims from the authenticated account.



The following claims were observed:



| Claim | Description |
|---|---|
| aud | Intended audience |
| iss | Token issuer |
| sub | Subject identifier |
| oid | Microsoft Entra object identifier |
| tid | Tenant identifier |
| name | User display name |
| email | Email information when available |
| iat | Token issuance time |
| exp | Token expiration time |
| nonce | Authentication request correlation |
| sid | Session identifier |
| ver | Token version |
| roles | Assigned application roles |



The observed ID Token had a lifetime of approximately 65 minutes.



This value represents the observed token and should not be interpreted as a universal token lifetime.



The application role claims were subsequently used to demonstrate role-based interface behavior.



See [Role-Based Access Control](../05-RBAC/).



## 13. Microsoft Graph API Integration



The application requests the delegated User.Read permission.



After authentication, MSAL obtains an access token for Microsoft Graph.



The following endpoint was used:



```http

GET https://graph.microsoft.com/v1.0/me

```



The API returned information associated with the authenticated user, including:



- Display name.

- User identifier.

- Job title.

- User principal name.

- Usage location.



The user identifier returned by Microsoft Graph was correlated with the oid claim of the ID Token.



The API integration was successfully validated.



Microsoft Graph is used here as a protected API resource, not as an identity provisioning or administration mechanism.



## 14. Application Access Control



The Enterprise Application was configured to require user assignment.



Application access was managed through security groups and application roles.



| Group | Application Role |
|---|---|
| HR | Manager |
| IT | Admin |
| MGT | Reader |
| FIN | No assignment |



Users without an appropriate assignment were denied application access.



The following error was observed during unauthorized access testing:



```text

AADSTS50105

```



This error indicates that the user is not assigned to an application requiring assignment.



Application roles and group-based authorization are documented in the RBAC module.



## 15. Authentication Troubleshooting



### Popup Authentication



The initial implementation used popup-based authentication.



The browser returned the following MSAL error:



```text

block\_nested\_popups

```



The implementation was changed to redirect-based authentication using:



- loginRedirect()

- handleRedirectPromise()

- logoutRedirect()



Authentication subsequently worked successfully.



### API Consent



An administrator approval prompt was encountered during application testing.



Administrator consent was granted for the delegated Microsoft Graph User.Read permission.



The application was subsequently able to retrieve user information.



### Application Assignment



Unauthorized users received the AADSTS50105 error.



The issue was resolved for authorized users by configuring the appropriate Enterprise Application assignments.



## 16. SAML vs OpenID Connect



| Characteristic | SAML 2.0 | OpenID Connect |
|---|---|---|
| Primary purpose | Authentication and federation | Authentication |
| Data format | XML | JSON-based claims |
| Identity artifact | SAML Assertion | ID Token |
| Typical integration | Enterprise web applications | Modern web and mobile applications |
| Authorization framework | Separate mechanisms | OAuth 2.0 |
| Laboratory status | Partially validated | Functionally validated |



## 17. Validation Summary



| Test ID | Test Scenario | Result |
|---|---|---|
| SSO-01 | SAML Enterprise Application configuration | Completed |
| SSO-02 | SAML user authentication | Passed |
| SSO-03 | SAML Response generation | Passed |
| SSO-04 | SAML assertion inspection | Completed |
| SSO-05 | SAML Service Provider session | Not validated |
| SSO-06 | OIDC application registration | Passed |
| SSO-07 | Redirect-based authentication | Passed |
| SSO-08 | Authorization Code Flow with PKCE | Passed |
| SSO-09 | ID Token claims inspection | Passed |
| SSO-10 | Microsoft Graph delegated API access | Passed |
| SSO-11 | Unauthorized application access | Denied as expected |
| SSO-12 | Application role claims | Passed |
| SSO-13 | Token refresh behavior | Not independently validated |



## 18. Security Considerations



- Use centralized identity providers.

- Use Authorization Code Flow with PKCE for SPAs.

- Never embed client secrets in frontend applications.

- Restrict redirect URIs.

- Apply least privilege to API permissions.

- Validate token signatures, issuers, audiences and expiration at the appropriate trust boundary.

- Protect authentication tokens against disclosure.

- Enforce application assignment where required.

- Monitor authentication and authorization events.

- Use server-side authorization for protected business operations.

- Monitor SAML signing certificate expiration.



## 19. Laboratory Limitations



- The final SAML Service Provider session was not validated.

- The root cause of the SAML processing error remains undetermined.

- The OIDC application runs locally over HTTP for development purposes.

- Application role enforcement is demonstrated in the frontend.

- No custom protected backend API was implemented.

- Token refresh behavior was not independently validated.

- Seamless SSO and cross-application session behavior were not independently tested.

- Production deployment and certificate lifecycle management were outside the laboratory scope.



## 20. Related Modules



- [Authentication and Access Security](../03-Authentication/)

- [Role-Based Access Control](../05-RBAC/)

- [Privileged Access Management](../06-Privileged-Access/)

- [Hybrid Identity](../08-Hybrid-Identity/)

- [Audit and Monitoring](../10-Audit-Monitoring/)

- [OIDC Application Source Code](../11-OIDC-Application/)



## 21. Skills Demonstrated



- Identity Federation

- Single Sign-On integration

- SAML 2.0

- SAML assertion analysis

- OpenID Connect

- OAuth 2.0

- Authorization Code Flow

- PKCE

- JWT claims analysis

- Microsoft Entra App Registrations

- Enterprise Applications

- MSAL.js

- Delegated API authorization

- Application access troubleshooting

- Authentication protocol analysis


## Implementation Evidence

### 1. Enterprise Applications

![Enterprise Applications](screenshots/01-enterprise-applications.png)

Microsoft Entra enterprise applications configured for SAML-based federation and OpenID Connect authentication within the NovaCorp laboratory.

### 2. SAML Configuration and Claims

![SAML Configuration and Claims](screenshots/02-saml-configuration.png)

SAML federation configuration including the Entity ID, Assertion Consumer Service URL, Sign-on URL and identity attribute mappings.

The unique user identifier is based on the user principal name.

### 3. SAML Signing Certificate

![SAML Signing Certificate](screenshots/03-saml-signing-certificate.png)

Active SAML signing certificate configured with SHA-256.

At the time of capture, both the SAML response and assertion were configured to be signed.

### 4. SAML Authentication Logs

![SAML Sign-in Logs](screenshots/04-saml-sign-in-logs.png)

Successful interactive authentication events recorded by Microsoft Entra ID for Alice Martin.

These events confirm successful authentication at the Identity Provider level. Final Service Provider session establishment remains unvalidated.

### 5. OpenID Connect Application Registration

![OIDC App Registration](screenshots/05-oidc-app-registration.png)

Single-tenant application registration configured for the NovaCorp organization, with a registered Single-page application platform.

### 6. SPA Authentication Configuration

![SPA Authentication Configuration](screenshots/06-spa-authentication.png)

Single-page application authentication configuration using the following local development redirect URI:

`http://localhost:3000`

The application uses MSAL.js and the Authorization Code Flow with PKCE.

### 7. Microsoft Graph API Permissions

![Microsoft Graph API Permissions](screenshots/07-graph-api-permissions.png)

Microsoft Graph delegated User.Read permission, allowing the application to sign in users and read their profiles within the granted permission scope.

### 8. OpenID Connect Authentication Logs

![OIDC Sign-in Logs](screenshots/08-oidc-sign-in-logs.png)

Interactive sign-in logs showing successful and failed authentication events for NovaCorp test identities.

These events provide evidence of authentication monitoring and access troubleshooting.

Detailed application implementation, token analysis, PKCE flow and Microsoft Graph API calls are covered in the [OIDC Application module](../11-OIDC-Application/README.md).

