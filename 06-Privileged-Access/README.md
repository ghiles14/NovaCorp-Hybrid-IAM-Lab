\# Privileged Access Management (PAM)



\## 1. Overview



This module implements Privileged Access Management using Microsoft Entra Privileged Identity Management (PIM).



The objective is to reduce standing privileges and provide temporary, controlled and auditable access to administrative roles and application resources.



Two scenarios were implemented:



\- PIM for Microsoft Entra Roles.

\- PIM for Groups.



\## 2. Objectives



\- Reduce permanent privileged assignments.

\- Implement Just-in-Time (JIT) access.

\- Configure eligible role assignments.

\- Enforce activation duration limits.

\- Require activation justification.

\- Implement approval-based access.

\- Apply least privilege.

\- Demonstrate Separation of Duties.

\- Validate privilege revocation.

\- Analyze privileged access audit events.



\## 3. Privileged Access Architecture



```mermaid

flowchart TD

&#x20;   USER\["Eligible User"]

&#x20;   PIM\["Microsoft Entra PIM"]

&#x20;   REQUEST\["Activation Request"]

&#x20;   APPROVAL{"Approval Decision"}

&#x20;   ACTIVE\["Temporary Active Assignment"]

&#x20;   ROLE\["Entra Administrative Role"]

&#x20;   GROUP\["Privileged Group Membership"]

&#x20;   DENIED\["Access Denied"]

&#x20;   REVOKE\["Privilege Revocation"]

&#x20;   AUDIT\["Audit Logs"]



&#x20;   USER --> PIM

&#x20;   PIM --> REQUEST

&#x20;   REQUEST --> APPROVAL

&#x20;   APPROVAL -->|Approved| ACTIVE

&#x20;   APPROVAL -->|Denied| DENIED

&#x20;   ACTIVE --> ROLE

&#x20;   ACTIVE --> GROUP

&#x20;   ACTIVE --> REVOKE

&#x20;   PIM --> AUDIT

&#x20;   REVOKE --> AUDIT

```



This architecture illustrates the privileged access lifecycle.



\## 4. Eligible vs Active Assignments



| Assignment Type | Description |

|---|---|

| Eligible | User can request activation of a role or group membership |

| Active | User currently holds the assigned privileges |

| Permanent | Assignment has no configured expiration |

| Time-bound | Assignment is limited to a defined period |



An eligible assignment does not automatically grant the corresponding permissions.



The user must activate the assignment according to the configured PIM policies.



Eligibility duration and activation duration are independent.



\## 5. PIM for Microsoft Entra Roles



\### Business Scenario



Sarah Laurent is an IT department employee who occasionally needs to perform group administration tasks.



Permanent administrative privileges are unnecessary for her daily activities.



The Groups Administrator role was selected instead of Global Administrator to reduce the scope of administrative permissions.



\### Configuration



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



\## 6. Role Assignment Implementation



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



\## 7. Just-in-Time Role Activation



Sarah Laurent accessed the PIM interface and requested activation of the Groups Administrator role.



The activation request included:



\- Requested administrative role.

\- Activation duration.

\- Business justification.



After successful activation, the eligible assignment became active.



\### Activation Lifecycle



```mermaid

stateDiagram-v2

&#x20;   \[\*] --> Eligible

&#x20;   Eligible --> ActivationRequested

&#x20;   ActivationRequested --> Active: Activation successful

&#x20;   Active --> Eligible: Manual deactivation

&#x20;   Active --> Eligible: Activation expires

&#x20;   Eligible --> \[\*]: Eligibility expires

```



Manual activation and deactivation were validated.



Automatic expiration is part of the configured lifecycle but was not independently tested.



\## 8. Administrative Permission Validation



After activating the Groups Administrator role, administrative operations were tested.



\### Positive Tests



| Operation | Observed Result |

|---|---|

| Create a security group | Allowed |

| Create TEST-PIM-GROUP | Successful |

| Modify an existing group description | Allowed |

| Modify TEST-DYNAMIC-HR description | Successful |



\### Negative Tests



| Operation | Observed Result |

|---|---|

| Create a new user | Denied |

| Reset another user's password | Denied |

| Create a Conditional Access policy | Denied |



These tests demonstrate the difference between group administration privileges and broader directory administration privileges.



The selected role provided the permissions required for the tested group management operations without granting the additional administrative permissions tested.



\## 9. Privilege Deactivation



Sarah manually deactivated the Groups Administrator role.



A new administrative session was established to verify the effective permissions after deactivation.



| Test | Result |

|---|---|

| Manual role deactivation | Successful |

| Active assignment removed | Confirmed |

| Modify group after deactivation | Denied as expected |



The test demonstrated that administrative privileges were no longer available in the new session after deactivation.



\## 10. Approval-Based Activation



The role activation policy was subsequently updated to require administrator approval.



\### Configuration



| Parameter | Configuration |

|---|---|

| Requester | Sarah Laurent |

| Approver | Laboratory administrator |

| Role | Groups Administrator |

| Approval required | Yes |

| Justification required | Yes |

| Maximum activation duration | 1 hour |



\### Approval Workflow



```mermaid

sequenceDiagram

&#x20;   actor U as Eligible User

&#x20;   participant PIM as Microsoft Entra PIM

&#x20;   actor A as Approver

&#x20;   participant ROLE as Administrative Role



&#x20;   U->>PIM: Request role activation

&#x20;   PIM->>PIM: Validate eligibility

&#x20;   PIM->>A: Request approval

&#x20;   PIM-->>U: Pending approval

&#x20;   A->>PIM: Approve activation

&#x20;   PIM->>ROLE: Activate assignment

&#x20;   PIM-->>U: Role activation successful

&#x20;   U->>ROLE: Perform authorized operations

&#x20;   U->>PIM: Deactivate role

&#x20;   PIM->>ROLE: Remove active assignment

```



\### Validation



| Scenario | Observed Result |

|---|---|

| Activation request submitted | Successful |

| Request pending approval | Confirmed |

| Administrative operation while pending | Denied |

| Administrator approves request | Successful |

| Role becomes active | Confirmed |



The approval workflow prevented the requester from obtaining the administrative privileges before authorization.



\## 11. Separation of Duties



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



\## 12. PIM Audit and Monitoring



PIM resource audit logs were analyzed to reconstruct the administrative role activation lifecycle.



\### Observed Audit Events



\- Role activation requested.

\- Role activation completed.

\- Role deactivation requested.

\- Role deactivation completed.

\- Role activation policy updated.

\- Approval requested.

\- Activation approved.



\### Observed Approval Timeline



| Time | Event |

|---|---|

| 16:48:33 | Role activation requested |

| 16:48:34 | Approval requested |

| 16:59:45 | Activation approved |

| 16:59:52 | Role activation completed |

| 17:59:45 | Scheduled activation expiration |



The approval process took approximately 11 minutes.



Role activation completed approximately 7 seconds after approval.



The scheduled expiration was recorded, but actual automatic expiration was not independently verified.



\### Audit Information



The detailed activation event included:



\- Event timestamp.

\- Requesting identity.

\- Administrative role.

\- Target identity.

\- Resource scope.

\- Activation justification.

\- Operation status.

\- Correlation ID.

\- Scheduled expiration.



Sensitive tenant-specific identifiers are excluded from this repository.



\## 13. PIM for Groups



\### Business Scenario



Thomas Bernard belongs to the Finance department.



Finance users do not have permanent access to the NovaCorp OIDC application.



However, temporary access may be required for a specific business activity.



PIM for Groups was used to provide temporary Reader access without granting permanent application membership.



\### Security Group Configuration



| Parameter | Configuration |

|---|---|

| Group name | PIM-OIDC-READER |

| Group type | Security |

| Membership type | Assigned |

| Microsoft Entra role-assignable | No |

| Associated application role | Reader |

| Eligible member | Thomas Bernard |



The group was used for application authorization rather than directory role assignment.



\## 14. PIM Group Membership Configuration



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



\### Implementation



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



\## 15. Just-in-Time Application Access



```mermaid

flowchart LR

&#x20;   USER\["Thomas Bernard"]

&#x20;   PIM\["PIM for Groups"]

&#x20;   APPROVAL\["Administrator Approval"]

&#x20;   GROUP\["PIM-OIDC-READER"]

&#x20;   ROLE\["Reader App Role"]

&#x20;   TOKEN\["ID Token with Reader Claim"]

&#x20;   APP\["NovaCorp OIDC Application"]



&#x20;   USER -->|Activation request| PIM

&#x20;   PIM --> APPROVAL

&#x20;   APPROVAL -->|Approved| GROUP

&#x20;   GROUP --> ROLE

&#x20;   ROLE --> TOKEN

&#x20;   TOKEN --> APP

```



After activation, Thomas became an active member of the security group.



The group membership provided the Reader application role through the Enterprise Application assignment.



A new authentication session returned the expected Reader role claim.



\## 16. Application Access Validation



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



\## 17. PIM Group Troubleshooting



During testing, the PIM assignment became active before the expected group membership was visible in the administration interface.



The membership subsequently appeared.



The exact cause of the initial visibility delay was not established.



A separate application access issue was identified:



The PIM-OIDC-READER group was missing from the Enterprise Application assignments.



After assigning the group to the Reader application role, Thomas successfully authenticated to the application.



This troubleshooting demonstrated that active PIM membership alone does not grant application access.



The corresponding resource assignment must also be configured correctly.



\## 18. Access Revocation and Existing Sessions



After manual PIM group deactivation, the following behavior was observed:



| Component | Observed Behavior |

|---|---|

| Active group membership | Removed |

| New application authentication | Denied |

| Previously issued ID Token | Retained Reader claim |

| Existing application interface | Read operation remained available |



The existing application session retained previously issued identity information.



Removing a group membership does not automatically modify an already issued token.



\### Revocation Architecture



```mermaid

flowchart TD

&#x20;   REVOKE\["PIM Membership Deactivation"]

&#x20;   GROUP\["Group Membership Removed"]

&#x20;   NEW\["New Authentication"]

&#x20;   OLD\["Existing Application Session"]

&#x20;   DENIED\["Access Denied"]

&#x20;   CACHE\["Previously Issued Role Claim"]

&#x20;   UI\["Existing Read Interface"]



&#x20;   REVOKE --> GROUP

&#x20;   GROUP --> NEW

&#x20;   GROUP --> OLD

&#x20;   NEW --> DENIED

&#x20;   OLD --> CACHE

&#x20;   CACHE --> UI

```



The test highlights the difference between privilege revocation and immediate application session termination.



The application uses frontend role-based controls rather than a protected backend authorization service.



Complete refresh token revocation and immediate session termination were not independently validated.



\## 19. PIM for Roles vs PIM for Groups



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

| Automatic expiration | Not tested | Not tested |



Both scenarios demonstrate temporary access management using eligible assignments.



\## 20. Validation Summary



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

| PAM-19 | Automatic activation expiration | Not tested |

| PAM-20 | PIM for Azure Resources | Not implemented |



\## 21. Production Security Recommendations



\- Minimize permanent privileged assignments.

\- Prefer eligible assignments for administrative roles.

\- Require strong authentication for privileged activation.

\- Use phishing-resistant authentication where appropriate.

\- Require justification for sensitive access.

\- Require approval for critical administrative roles.

\- Limit activation duration.

\- Separate requesters and approvers.

\- Review privileged assignments periodically.

\- Monitor PIM audit events and security alerts.

\- Maintain protected emergency access accounts.

\- Implement appropriate session revocation mechanisms.

\- Enforce authorization at protected backend resources.



These recommendations describe production security practices rather than additional completed laboratory tests.



\## 22. Laboratory Limitations



\- MFA activation requirements were disabled during later laboratory tests.

\- Automatic expiration was configured but not independently validated.

\- PIM for Azure Resources was not implemented.

\- PIM security alerts were inspected but no alert was generated or remediated.

\- PIM-specific Access Reviews were not implemented.

\- Detailed PIM group audit validation was not completed.

\- Complete enterprise-wide Separation of Duties was not implemented.

\- Immediate termination of existing application sessions was not demonstrated.

\- Dedicated emergency access accounts were not independently validated.



\## 23. Related Modules



\- \[Identity Management](../02-Identity-Management/)

\- \[Authentication and Access Security](../03-Authentication/)

\- \[SSO and Identity Federation](../04-SSO-Federation/)

\- \[Role-Based Access Control](../05-RBAC/)

\- \[Identity Governance](../07-Identity-Governance/)

\- \[Audit and Monitoring](../10-Audit-Monitoring/)



\## 24. Skills Demonstrated



\- Privileged Access Management

\- Microsoft Entra Privileged Identity Management

\- PIM for Microsoft Entra Roles

\- PIM for Groups

\- Just-in-Time Access

\- Eligible and Active Assignments

\- Privileged Role Administration

\- Approval Workflows

\- Separation of Duties

\- Least Privilege

\- Temporary Application Authorization

\- Privilege Revocation

\- Token and Session Management

\- Privileged Access Auditing

\- IAM Security Troubleshooting



