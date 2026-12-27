# Role-Based Access Control (RBAC)



## 1. Overview



This module implements Role-Based Access Control using Microsoft Entra ID and a custom OpenID Connect application.



Application permissions are associated with business roles rather than assigned individually to each user.



The implementation combines:



- Security groups.

- Application roles.

- Group-based application assignments.

- Token-based role claims.

- Role-based application interface behavior.

- Least privilege.

- Temporary access through Privileged Identity Management.



## 2. Objectives



- Centralize application access management.

- Define application-specific roles.

- Assign roles through security groups.

- Separate authentication from authorization.

- Implement the principle of least privilege.

- Analyze role claims in ID Tokens.

- Validate authorized and unauthorized access.

- Integrate cloud and synchronized Active Directory identities.

- Demonstrate temporary role assignments and access revocation.



## 3. RBAC Architecture



```mermaid

flowchart LR

    USER["User"]

    GROUP["Security Group"]

    SP["Enterprise Application"]

    ROLE["Application Role"]

    TOKEN["ID Token - roles claim"]

    APP["Application Interface"]



    USER -->|Membership| GROUP

    GROUP -->|Assignment| SP

    SP -->|Associated role| ROLE

    ROLE --> TOKEN

    TOKEN --> APP

```



Users receive application roles through their security group memberships.



Microsoft Entra ID includes the assigned application roles in the token issued for the application.



## 4. Authentication vs Authorization



| Concept | Purpose | Implementation |
|---|---|---|
| Authentication | Verify user identity | OpenID Connect |
| Authorization | Determine permitted operations | Application Roles |
| Access assignment | Determine who can access the application | Enterprise Application |
| Group membership | Associate users with business functions | Security Groups |



Successful authentication does not automatically grant access to every application or operation.



## 5. Application Role Definition



Application roles were created in the App Registration named NovaCorp - Application OIDC.



| Display Name | Role Value | Allowed Member Types |
|---|---|---|
| Reader | Reader | Users and Groups |
| Manager | Manager | Users and Groups |
| Admin | Admin | Users and Groups |



These roles represent application-specific permissions.



They do not grant administrative privileges over the Microsoft Entra tenant.



## 6. Application Permission Matrix



| Operation | Reader | Manager | Admin |
|---|---|---|---|
| Access application | Yes | Yes | Yes |
| Read information | Yes | Yes | Yes |
| Edit information | No | Yes | Yes |
| Administrative operations | No | No | Yes |



The permission hierarchy was implemented in the application interface.



Microsoft Entra ID does not automatically provide inheritance between these application roles.



The application defines the relationship between roles and permitted operations.



## 7. Group-Based Role Assignments



The Enterprise Application was configured with assignment required.



Application roles were assigned to security groups rather than directly to individual users.



| Department | Security Group | Application Role |
|---|---|---|
| Human Resources | HR | Manager |
| Finance | FIN | No assignment |
| Information Technology | IT | Admin |
| Management | MGT | Reader |



### Assignment Architecture



```mermaid

flowchart LR

    ALICE["Alice Martin"] --> HR["HR"]

    SARAH["Sarah Laurent"] --> IT["IT"]

    DAVID["David Robert"] --> MGT["MGT"]

    THOMAS["Thomas Bernard"] --> FIN["FIN"]



    HR --> MANAGER["Manager"]

    IT --> ADMIN["Admin"]

    MGT --> READER["Reader"]

    FIN --> DENIED["Access Denied"]



    MANAGER --> APP["NovaCorp OIDC Application"]

    ADMIN --> APP

    READER --> APP

```



This configuration demonstrates business-oriented access management.



Finance users have no permanent assignment to this application.



## 8. App Registration vs Enterprise Application



Microsoft Entra ID separates the application definition from its tenant-specific representation.



| Component | Responsibility |
|---|---|
| App Registration | Defines application identity and configuration |
| Application Object | Defines application roles and supported settings |
| Enterprise Application | Manages tenant-specific application access |
| Service Principal | Represents the application within the tenant |
| App Role Assignment | Associates a user or group with an application role |



### Implementation



Application roles were defined in:



Microsoft Entra ID > App registrations > NovaCorp - Application OIDC > App roles



Group assignments were configured in:



Microsoft Entra ID > Enterprise applications > NovaCorp - Application OIDC > Users and groups



This separation allows application permissions to be defined independently of their assignment to identities.



## 9. Implementation Procedure



1\. Open the existing OIDC App Registration.

2\. Navigate to App roles.

3\. Create the Reader role.

4\. Create the Manager role.

5\. Create the Admin role.

6\. Allow Users and Groups as member types.

7\. Open the corresponding Enterprise Application.

8\. Enable the assignment required setting.

9\. Assign the HR group to Manager.

10\. Assign the IT group to Admin.

11\. Assign the MGT group to Reader.

12\. Leave the FIN group without an assignment.

13\. Authenticate using the test identities.

14\. Inspect the roles claim.

15\. Validate application interface behavior.



## 10. Token-Based Authorization



After successful authentication, Microsoft Entra ID issues an ID Token containing identity information and applicable application role claims.



Example of a sanitized claim:



```json

{

  "name": "Alice Martin",

  "roles": ["Manager"]

}

```



The application retrieves the roles claim through MSAL.



### Role Evaluation Logic



The following simplified JavaScript illustrates the implemented permission model.



```javascript

const roles = account?.idTokenClaims?.roles || [];



const isAdmin = roles.includes("Admin");

const isManager = roles.includes("Manager");

const isReader = roles.includes("Reader");



const canRead = isReader || isManager || isAdmin;

const canEdit = isManager || isAdmin;

const canAdmin = isAdmin;

```



The application uses these conditions to display or hide interface elements.



This code illustrates the authorization logic rather than reproducing the complete application source.



## 11. Application Interface Behavior



### Reader



- Can access the application.

- Can use the read operation.

- Cannot access editing controls.

- Cannot access administrative controls.



### Manager



- Can access the application.

- Can use read and edit operations.

- Cannot access administrative controls.



### Admin



- Can access the application.

- Can use read operations.

- Can use edit operations.

- Can access administrative controls.



### Unassigned User



- Cannot establish an authorized application session.

- Receives an application assignment error from Microsoft Entra ID.



The observed error was:



```text

AADSTS50105

```



This demonstrates access enforcement at the identity provider level when application assignment is required.



## 12. RBAC Validation



| Test User | Group | Expected Role | Result |
|---|---|---|---|
| Alice Martin | HR | Manager | Passed |
| Sarah Laurent | IT | Admin | Passed |
| David Robert | MGT | Reader | Passed |
| Thomas Bernard | FIN | No permanent access | Denied as expected |



The application interface was tested using the different role assignments.



The tests demonstrated role-based interface behavior and application assignment enforcement.



## 13. Hybrid RBAC Integration



Security groups synchronized from on-premises Active Directory were subsequently assigned to the same Enterprise Application.



| Active Directory Group | Application Role |
|---|---|
| AD-HR | Manager |
| AD-IT | Admin |
| AD-Management | Reader |
| AD-Finance | No assignment |



### Hybrid Authorization Architecture



```mermaid

flowchart LR

    USER["On-premises AD User"]

    AD["Active Directory Group"]

    SYNC["Microsoft Entra Connect"]

    GROUP["Synchronized Security Group"]

    ROLE["Application Role"]

    APP["OIDC Application"]



    USER --> AD

    AD --> SYNC

    SYNC --> GROUP

    GROUP --> ROLE

    ROLE --> APP

```



This architecture demonstrates how on-premises group memberships can be used to manage access to cloud applications.



### Hybrid Validation



| User | Department | Expected Access | Result |
|---|---|---|---|
| Lucas Moreau | HR | Manager | Passed |
| Sophie Garcia | Management | Reader | Passed |
| Julie Petit | Finance | No assignment | Denied as expected |



The IT test account was disabled during a separate hybrid identity lifecycle test.



See [Hybrid Identity](../08-Hybrid-Identity/).



## 14. Just-in-Time Application Access



Privileged Identity Management for Groups was used to demonstrate temporary application access.



A dedicated security group was created:



PIM-OIDC-READER



The group was assigned the Reader application role.



Thomas Bernard received eligible membership rather than permanent membership.



### Temporary Access Configuration



| Parameter | Configuration |
|---|---|
| Security group | PIM-OIDC-READER |
| Application role | Reader |
| Eligible user | Thomas Bernard |
| Eligibility duration | 7 days |
| Maximum activation duration | 1 hour |
| Justification required | Yes |
| Approval required | Yes |



### Access Activation Flow



```mermaid

sequenceDiagram

    actor U as Thomas Bernard

    participant PIM as PIM for Groups

    participant ADMIN as Approver

    participant GROUP as Security Group

    participant APP as OIDC Application



    U->>APP: Request access

    APP-->>U: Access denied

    U->>PIM: Request membership activation

    PIM->>ADMIN: Approval request

    ADMIN->>PIM: Approve request

    PIM->>GROUP: Activate membership

    U->>APP: Start new authentication

    APP-->>U: Reader access

    U->>PIM: Deactivate membership

    PIM->>GROUP: Remove active membership

    U->>APP: Start new authentication

    APP-->>U: Access denied

```



### Validation



| Scenario | Observed Result |
|---|---|
| Before activation | Access denied |
| Activation approved | Temporary group membership granted |
| Authentication after activation | Access granted |
| ID Token role claim | Reader |
| Manual deactivation | Group membership removed |
| New authentication after deactivation | Access denied |



Automatic expiration was not independently tested.



See [Privileged Access Management](../06-Privileged-Access/).



## 15. Access Revocation and Token Lifetime



An additional test was performed to understand the difference between group membership revocation and application session termination.



After manual PIM deactivation:



- The temporary group membership was removed.

- New application authentication attempts were denied.

- The existing application session retained its previously issued role claim.

- The existing read interface remained accessible.



Previously issued tokens are not automatically rewritten when group memberships change.



The observed ID Token contained the Reader role until the existing application state was refreshed or replaced.



This demonstrates the importance of distinguishing:



- Identity assignment revocation.

- Token expiration.

- Token renewal.

- Application session termination.

- Server-side authorization.



The laboratory did not independently establish the complete refresh token revocation behavior.



## 16. Least Privilege



The implementation applies least privilege through:



- Business-oriented security groups.

- Application-specific roles.

- Restricted application assignments.

- Separation between Reader, Manager and Admin.

- No permanent application access for Finance users.

- Temporary access through PIM.

- Approval-based membership activation.

- Manual removal of temporary access.



The Admin application role is restricted to the application permission model and is not equivalent to Global Administrator or another Microsoft Entra directory role.



## 17. Security Boundary



The laboratory application demonstrates role-based interface behavior.



Hiding buttons in JavaScript does not constitute a reliable security boundary.



A user can modify frontend code or bypass interface restrictions.



In a production architecture, a protected backend API must independently validate access tokens and enforce permissions.



```mermaid

flowchart LR

    USER["Authenticated User"]

    SPA["Frontend Application"]

    API["Protected Backend API"]

    VALIDATE["Token Validation"]

    CHECK{"Permission Check"}

    RESOURCE["Protected Resource"]

    DENIED["403 Forbidden"]



    USER --> SPA

    SPA -->|Access Token| API

    API --> VALIDATE

    VALIDATE --> CHECK

    CHECK -->|Authorized| RESOURCE

    CHECK -->|Unauthorized| DENIED

```



This diagram represents a recommended production architecture.



A custom protected backend was not implemented in the laboratory.



## 18. Validation Summary



| Test ID | Test Scenario | Result |
|---|---|---|
| RBAC-01 | Application role creation | Passed |
| RBAC-02 | Group-based role assignment | Passed |
| RBAC-03 | Manager interface behavior | Passed |
| RBAC-04 | Reader interface behavior | Passed |
| RBAC-05 | Admin interface behavior | Passed |
| RBAC-06 | Unassigned user authentication | Denied as expected |
| RBAC-07 | Application role claim inspection | Passed |
| RBAC-08 | Hybrid group-based authorization | Passed |
| RBAC-09 | PIM temporary Reader access | Passed |
| RBAC-10 | Manual temporary access revocation | Passed |
| RBAC-11 | New authentication after revocation | Denied as expected |
| RBAC-12 | Existing session behavior after revocation | Observed |
| RBAC-13 | Automatic PIM expiration | Not tested |
| RBAC-14 | Backend authorization enforcement | Not implemented |



## 19. Security Recommendations



- Assign permissions through security groups.

- Avoid unnecessary direct user assignments.

- Define application roles according to business requirements.

- Apply the principle of least privilege.

- Use temporary access for exceptional requirements.

- Require approval for sensitive access.

- Review group memberships periodically.

- Revoke access when business requirements change.

- Validate access tokens at protected APIs.

- Enforce authorization on the server side.

- Monitor application access and assignment changes.

- Define appropriate token and session management policies.



## 20. Laboratory Limitations



- Application permissions were demonstrated through frontend interface controls.

- Read, edit and administrative operations were simulated.

- No custom protected backend API was implemented.

- Automatic PIM expiration was not independently validated.

- Immediate termination of existing application sessions was not demonstrated.

- Complex multi-role conflict scenarios were not tested.

- A complete Separation of Duties policy was not implemented.



## 21. Related Modules



- [Identity Management](../02-Identity-Management/)

- [Authentication and Access Security](../03-Authentication/)

- [SSO and Identity Federation](../04-SSO-Federation/)

- [Privileged Access Management](../06-Privileged-Access/)

- [Identity Governance](../07-Identity-Governance/)

- [Hybrid Identity](../08-Hybrid-Identity/)

- [OIDC Application Source Code](../11-OIDC-Application/)



## 22. Skills Demonstrated



- Role-Based Access Control

- Identity and Access Management

- Microsoft Entra Application Roles

- Enterprise Application administration

- Group-based authorization

- Application permission modeling

- Least privilege

- Token-based role analysis

- Hybrid identity authorization

- Just-in-Time access

- Privileged Identity Management for Groups

- Access revocation

- Authorization troubleshooting

- Authentication and authorization separation



## Implementation Evidence

### 1. Application Role Definitions

![Application Roles](screenshots/01-application-roles.png)

Application roles defined in Microsoft Entra ID: Reader, Manager and Admin.

### 2. Group-Based Role Assignments

![Group Role Assignments](screenshots/02-group-role-assignments.png)

Application role assignments through cloud security groups, synchronized Active Directory groups and a PIM-managed group.

### 3. Application Assignment Enforcement

![Assignment Required](screenshots/03-assignment-required.png)

Application assignment enforcement enabled to restrict access to authorized identities.

### 4. Unauthorized Access Validation

![Unauthorized Access Denied](screenshots/04-unauthorized-access-denied.png)

Access denied to Thomas Bernard with error AADSTS50105 due to the absence of an effective application assignment.

### 5. Authorized Access Validation

![Authorized Access Success](screenshots/05-authorized-access-success.png)

Successful sign-in to the NovaCorp OIDC application by Alice Martin.

