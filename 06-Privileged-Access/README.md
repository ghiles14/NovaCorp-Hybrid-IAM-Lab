# Privileged Access Management (PAM)



## 1. Overview



This module implements Privileged Access Management using Microsoft Entra Privileged Identity Management (PIM).



The objective is to reduce standing privileges and provide temporary, controlled and auditable access to administrative roles and application resources.



Two scenarios were implemented:



- PIM for Microsoft Entra Roles.

- PIM for Groups.



## 2. Objectives



- Reduce permanent privileged assignments.

- Implement Just-in-Time (JIT) access.

- Configure eligible role assignments.

- Enforce activation duration limits.

- Require activation justification.

- Implement approval-based access.

- Apply least privilege.

- Demonstrate Separation of Duties.

- Validate privilege revocation.

- Analyze privileged access audit events.



## 3. Privileged Access Architecture



```mermaid

flowchart TD

    USER["Eligible User"]

    PIM["Microsoft Entra PIM"]

    REQUEST["Activation Request"]

    APPROVAL{"Approval Decision"}

    ACTIVE["Temporary Active Assignment"]

    ROLE["Entra Administrative Role"]

    GROUP["Privileged Group Membership"]

    DENIED["Access Denied"]

    REVOKE["Privilege Revocation"]

    AUDIT["Audit Logs"]



    USER --> PIM

    PIM --> REQUEST

    REQUEST --> APPROVAL

    APPROVAL -->|Approved| ACTIVE

    APPROVAL -->|Denied| DENIED

    ACTIVE --> ROLE

    ACTIVE --> GROUP

    ACTIVE --> REVOKE

    PIM --> AUDIT

    REVOKE --> AUDIT

```



This architecture illustrates the privileged access lifecycle.



## 4. Eligible vs Active Assignments



| Assignment Type | Description |
|---|---|
| Eligible | User can request activation of a role or group membership |
| Active | User currently holds the assigned privileges |
| Permanent | Assignment has no configured expiration |
| Time-bound | Assignment is limited to a defined period |



An eligible assignment does not automatically grant the corresponding permissions.



The user must activate the assignment according to the configured PIM policies.



Eligibility duration and activation duration are independent.



## 5. PIM for Microsoft Entra Roles



### Business Scenario



Sarah Laurent is an IT department employee who occasionally needs to perform group administration tasks.



Permanent administrative privileges are unnecessary for her daily activities.



The Groups Administrator role was selected instead of Global Administrator to reduce the scope of administrative permissions.



### Configuration



| Parameter | Configuration |
|---|---|
| Test user | Sarah Laurent |
| Department | IT |
| Directory role | Groups Administrator |
| Assignment type | Eligible |
| Assignment scope | Directory |
| Eligibility duration | 7 days |
| Maximum activation duration | 1 hour |
| Justification required | Yes |
| Ticket information required | No |
| Approval required | Enabled during the approval test |
| MFA requirement | Initially enabled, later disabled for laboratory testing |



The assignment scope covers the directory.



Although Groups Administrator is less privileged than Global Administrator, it remains a sensitive administrative role.



## 6. Role Assignment Implementation



1\. Open the Microsoft Entra admin center.

2\. Navigate to Identity Governance.

3\. Open Privileged Identity Management.

4\. Select Microsoft Entra roles.

5\. Create an eligible assignment.

6\. Select Groups Administrator.

7\. Select Sarah Laurent.

8\. Configure a time-bound eligibility of 7 days.

9\. Configure a maximum activation duration of 1 hour.

10\. Require activation justification.

11\. Save the role configuration.

12\. Authenticate using the eligible test identity.



## 7. Just-in-Time Role Activation



Sarah Laurent accessed the PIM interface and requested activation of the Groups Administrator role.



The activation request included:



- Requested administrative role.

- Activation duration.

- Business justification.



After successful activation, the eligible assignment became active.



### Activation Lifecycle



```mermaid

stateDiagram-v2

    [*] --> Eligible

    Eligible --> ActivationRequested

    ActivationRequested --> Active: Activation successful

    Active --> Eligible: Manual deactivation

    Active --> Eligible: Activation expires

    Eligible --> [*]: Eligibility expires

```



Manual activation and deactivation were validated.



Automatic directory role activation expiration and time-bound eligibility expiration were validated through PIM audit logs. Automatic group membership activation expiration was not tested.



## 8. Administrative Permission Validation



After activating the Groups Administrator role, administrative operations were tested.



### Positive Tests



| Operation | Observed Result |
|---|---|
| Create a security group | Allowed |
| Create TEST-PIM-GROUP | Successful |
| Modify an existing group description | Allowed |
| Modify TEST-DYNAMIC-HR description | Successful |



### Negative Tests



| Operation | Observed Result |
|---|---|
| Create a new user | Denied |
| Reset another user's password | Denied |
| Create a Conditional Access policy | Denied |



These tests demonstrate the difference between group administration privileges and broader directory administration privileges.



The selected role provided the permissions required for the tested group management operations without granting the additional administrative permissions tested.



## 9. Privilege Deactivation



Sarah manually deactivated the Groups Administrator role.



A new administrative session was established to verify the effective permissions after deactivation.



| Test | Result |
|---|---|
| Manual role deactivation | Successful |
| Active assignment removed | Confirmed |
| Modify group after deactivation | Denied as expected |



The test demonstrated that administrative privileges were no longer available in the new session after deactivation.



## 10. Approval-Based Activation



The role activation policy was subsequently updated to require administrator approval.



### Configuration



| Parameter | Configuration |
|---|---|
| Requester | Sarah Laurent |
| Approver | Laboratory administrator |
| Role | Groups Administrator |
| Approval required | Yes |
| Justification required | Yes |
| Maximum activation duration | 1 hour |



### Approval Workflow



```mermaid

sequenceDiagram

    actor U as Eligible User

    participant PIM as Microsoft Entra PIM

    actor A as Approver

    participant ROLE as Administrative Role



    U->>PIM: Request role activation

    PIM->>PIM: Validate eligibility

    PIM->>A: Request approval

    PIM-->>U: Pending approval

    A->>PIM: Approve activation

    PIM->>ROLE: Activate assignment

    PIM-->>U: Role activation successful

    U->>ROLE: Perform authorized operations

    U->>PIM: Deactivate role

    PIM->>ROLE: Remove active assignment

```



### Validation



| Scenario | Observed Result |
|---|---|
| Activation request submitted | Successful |
| Request pending approval | Confirmed |
| Administrative operation while pending | Denied |
| Administrator approves request | Successful |
| Role becomes active | Confirmed |



The approval workflow prevented the requester from obtaining the administrative privileges before authorization.



## 11. Separation of Duties



Separation of Duties reduces the risk associated with concentrating sensitive responsibilities in a single identity.



The laboratory demonstrated separation between:



| Responsibility | Identity |
|---|---|
| Request administrative access | Sarah Laurent |
| Approve administrative access | Laboratory administrator |
| Perform authorized operations | Sarah Laurent |
| Review privileged access events | Laboratory administrator |



The requester and approver were separate identities.



This demonstrates an approval-based separation of responsibilities.



A complete enterprise-wide Separation of Duties policy, including conflicting role combinations, was not implemented.



## 12. PIM Audit and Monitoring



PIM resource audit logs were analyzed to reconstruct the administrative role activation lifecycle.



### Observed Audit Events



- Role activation requested.

- Role activation completed.

- Role deactivation requested.

- Role deactivation completed.

- Role activation policy updated.

- Approval requested.

- Activation approved.



### Observed Approval Timeline



| Time | Event |
|---|---|
| 16:48:33 | Role activation requested |
| 16:48:34 | Approval requested |
| 16:59:45 | Activation approved |
| 16:59:52 | Role activation completed |
| 17:59:45 | Scheduled activation expiration |



The approval process took approximately 11 minutes.



Role activation completed approximately 7 seconds after approval.



Automatic role activation expiration was confirmed by the PIM audit event "Remove member from role (PIM activation expired)" recorded on December 20, 2026, at 17:59:51.



### Audit Information



The detailed activation event included:



- Event timestamp.

- Requesting identity.

- Administrative role.

- Target identity.

- Resource scope.

- Activation justification.

- Operation status.

- Correlation ID.

- Scheduled expiration.



Sensitive tenant-specific identifiers are excluded from this repository.



## 13. PIM for Groups



### Business Scenario



Thomas Bernard belongs to the Finance department.



Finance users do not have permanent access to the NovaCorp OIDC application.



However, temporary access may be required for a specific business activity.



PIM for Groups was used to provide temporary Reader access without granting permanent application membership.



### Security Group Configuration



| Parameter | Configuration |
|---|---|
| Group name | PIM-OIDC-READER |
| Group type | Security |
| Membership type | Assigned |
| Microsoft Entra role-assignable | No |
| Associated application role | Reader |
| Eligible member | Thomas Bernard |



The group was used for application authorization rather than directory role assignment.



## 14. PIM Group Membership Configuration



| Parameter | Configuration |
|---|---|
| Assignment type | Eligible Member |
| Eligibility duration | 7 days |
| Maximum activation duration | 1 hour |
| Justification required | Yes |
| Approval required | Yes |
| Approver | Laboratory administrator |
| MFA requirement | Disabled for laboratory testing |
| Ticket information required | No |



### Implementation



1\. Create the PIM-OIDC-READER security group.

2\. Discover the group in PIM for Groups.

3\. Enable privileged membership management.

4\. Create an eligible Member assignment for Thomas Bernard.

5\. Configure the eligibility duration.

6\. Configure activation duration and justification.

7\. Require administrator approval.

8\. Assign the group to the OIDC Enterprise Application.

9\. Associate the group with the Reader application role.

10\. Validate access before and after activation.



## 15. Just-in-Time Application Access



```mermaid

flowchart LR

    USER["Thomas Bernard"]

    PIM["PIM for Groups"]

    APPROVAL["Administrator Approval"]

    GROUP["PIM-OIDC-READER"]

    ROLE["Reader App Role"]

    TOKEN["ID Token with Reader Claim"]

    APP["NovaCorp OIDC Application"]



    USER -->|Activation request| PIM

    PIM --> APPROVAL

    APPROVAL -->|Approved| GROUP

    GROUP --> ROLE

    ROLE --> TOKEN

    TOKEN --> APP

```



After activation, Thomas became an active member of the security group.



The group membership provided the Reader application role through the Enterprise Application assignment.



A new authentication session returned the expected Reader role claim.



## 16. Application Access Validation



| Scenario | Expected Result | Observed Result |
|---|---|---|
| Before PIM activation | Access denied | Passed |
| Activation requested | Pending approval | Passed |
| Administrator approves | Membership activated | Passed |
| Active group membership | User present in group | Passed |
| New application authentication | Access granted | Passed |
| ID Token inspection | Reader role present | Passed |
| Manual deactivation | Membership removed | Passed |
| New authentication after deactivation | Access denied | Passed |



Before activation and after manual deactivation, unauthorized application access returned:



```text

AADSTS50105

```



The application required an appropriate user or group assignment.



## 17. PIM Group Troubleshooting



During testing, the PIM assignment became active before the expected group membership was visible in the administration interface.



The membership subsequently appeared.



The exact cause of the initial visibility delay was not established.



A separate application access issue was identified:



The PIM-OIDC-READER group was missing from the Enterprise Application assignments.



After assigning the group to the Reader application role, Thomas successfully authenticated to the application.



This troubleshooting demonstrated that active PIM membership alone does not grant application access.



The corresponding resource assignment must also be configured correctly.



## 18. Access Revocation and Existing Sessions



After manual PIM group deactivation, the following behavior was observed:



| Component | Observed Behavior |
|---|---|
| Active group membership | Removed |
| New application authentication | Denied |
| Previously issued ID Token | Retained Reader claim |
| Existing application interface | Read operation remained available |



The existing application session retained previously issued identity information.



Removing a group membership does not automatically modify an already issued token.



### Revocation Architecture



```mermaid

flowchart TD

    REVOKE["PIM Membership Deactivation"]

    GROUP["Group Membership Removed"]

    NEW["New Authentication"]

    OLD["Existing Application Session"]

    DENIED["Access Denied"]

    CACHE["Previously Issued Role Claim"]

    UI["Existing Read Interface"]



    REVOKE --> GROUP

    GROUP --> NEW

    GROUP --> OLD

    NEW --> DENIED

    OLD --> CACHE

    CACHE --> UI

```



The test highlights the difference between privilege revocation and immediate application session termination.



The application uses frontend role-based controls rather than a protected backend authorization service.



Complete refresh token revocation and immediate session termination were not independently validated.



## 19. PIM for Roles vs PIM for Groups



| Characteristic | PIM for Entra Roles | PIM for Groups |
|---|---|---|
| Managed object | Directory role | Group membership or ownership |
| Laboratory identity | Sarah Laurent | Thomas Bernard |
| Temporary permission | Groups Administrator | Reader application access |
| Eligibility duration | 7 days | 7 days |
| Activation duration | 1 hour | 1 hour |
| Justification | Required | Required |
| Approval | Validated | Validated |
| Manual deactivation | Validated | Validated |
| Automatic activation expiration | Passed | Not tested |



Both scenarios demonstrate temporary access management using eligible assignments.



## 20. Validation Summary



| Test ID | Test Scenario | Result |
|---|---|---|
| PAM-01 | Eligible directory role assignment | Passed |
| PAM-02 | Just-in-Time role activation | Passed |
| PAM-03 | Group creation with active role | Passed |
| PAM-04 | Group modification with active role | Passed |
| PAM-05 | Unauthorized user creation | Denied as expected |
| PAM-06 | Unauthorized password reset | Denied as expected |
| PAM-07 | Unauthorized Conditional Access administration | Denied as expected |
| PAM-08 | Manual role deactivation | Passed |
| PAM-09 | Group modification after deactivation | Denied as expected |
| PAM-10 | Approval-based role activation | Passed |
| PAM-11 | PIM role audit analysis | Passed |
| PAM-12 | Eligible group membership | Passed |
| PAM-13 | Approval-based group activation | Passed |
| PAM-14 | Temporary Reader application access | Passed |
| PAM-15 | Reader role claim verification | Passed |
| PAM-16 | Manual group membership deactivation | Passed |
| PAM-17 | New authentication after revocation | Denied as expected |
| PAM-18 | Existing session behavior after revocation | Observed |
| PAM-19 | Automatic directory role activation expiration | Passed |
| PAM-20 | PIM for Azure Resources | Not implemented |



## 21. Production Security Recommendations



- Minimize permanent privileged assignments.

- Prefer eligible assignments for administrative roles.

- Require strong authentication for privileged activation.

- Use phishing-resistant authentication where appropriate.

- Require justification for sensitive access.

- Require approval for critical administrative roles.

- Limit activation duration.

- Separate requesters and approvers.

- Review privileged assignments periodically.

- Monitor PIM audit events and security alerts.

- Maintain protected emergency access accounts.

- Implement appropriate session revocation mechanisms.

- Enforce authorization at protected backend resources.



These recommendations describe production security practices rather than additional completed laboratory tests.



## 22. Laboratory Limitations



- MFA activation requirements were disabled during later laboratory tests.

- Automatic directory role activation expiration and eligibility expiration were validated through audit logs. Automatic group membership activation expiration remains untested.

- PIM for Azure Resources was not implemented.

- PIM security alerts were inspected but no alert was generated or remediated.

- PIM-specific Access Reviews were not implemented.

- Detailed PIM group audit validation was not completed.

- Complete enterprise-wide Separation of Duties was not implemented.

- Immediate termination of existing application sessions was not demonstrated.

- Dedicated emergency access accounts were not independently validated.



## 23. Related Modules



- [Identity Management](../02-Identity-Management/)

- [Authentication and Access Security](../03-Authentication/)

- [SSO and Identity Federation](../04-SSO-Federation/)

- [Role-Based Access Control](../05-RBAC/)

- [Identity Governance](../07-Identity-Governance/)

- [Audit and Monitoring](../10-Audit-Monitoring/)



## 24. Skills Demonstrated



- Privileged Access Management

- Microsoft Entra Privileged Identity Management

- PIM for Microsoft Entra Roles

- PIM for Groups

- Just-in-Time Access

- Eligible and Active Assignments

- Privileged Role Administration

- Approval Workflows

- Separation of Duties

- Least Privilege

- Temporary Application Authorization

- Privilege Revocation

- Token and Session Management

- Privileged Access Auditing

- IAM Security Troubleshooting



## Implementation Evidence

### 1. Temporary Directory Role Eligibility

![PIM Eligible Role Assignment](screenshots/01-pim-eligible-role-assignment.png)

Time-limited eligibility for the Groups Administrator role assigned to Sarah Laurent, showing its expired state.

### 2. Directory Role Activation Settings

![PIM Role Activation Settings](screenshots/02-pim-role-activation-settings.png)

Just-in-time privilege activation limited to one hour, with mandatory justification and approval by a designated approver.

### 3. Directory Role Activation Audit

![PIM Role Activation Audit](screenshots/03-pim-role-activation-audit.png)

Audit trail documenting privilege activation requests, approval, successful activation, role removal and eligibility expiration.

### 4. PIM-managed Security Group

![PIM Managed Group](screenshots/04-pim-managed-group.png)

Security group PIM-OIDC-READER managed through Microsoft Entra Privileged Identity Management.

### 5. Temporary Group Membership Eligibility

![PIM Eligible Group Membership](screenshots/05-pim-eligible-group-membership.png)

Time-limited group membership eligibility assigned to Thomas Bernard, showing its expired state.

### 6. Group Activation Settings

![PIM Group Activation Settings](screenshots/06-pim-group-activation-settings.png)

Temporary group membership activation limited to one hour, with mandatory justification and approval.

### 7. Group Membership Activation History

![PIM Group Activation History](screenshots/07-pim-group-activation-history.png)

### 8. Automatic Role Activation Expiration

![Automatic Role Expiration](screenshots/03b-pim-automatic-role-expiration.png)

The PIM audit event confirms that the Groups Administrator role was automatically removed after the configured one-hour activation period.

### 9. Automatic Eligibility Expiration

![Automatic Eligibility Expiration](screenshots/03c-pim-automatic-eligibility-expiration.png)

The PIM audit event confirms automatic removal of the time-bound role eligibility after the seven-day assignment period.

Successful group membership activation, manual deactivation and subsequent automatic eligibility removal, documented through PIM resource audit logs.

