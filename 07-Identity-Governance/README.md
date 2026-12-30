# Identity Governance and Administration (IGA)



## 1. Overview



This module implements Identity Governance and Administration using Microsoft Entra ID Governance.



The objective is to automate identity lifecycle management, maintain appropriate access rights and reduce the risks associated with excessive or obsolete permissions.



Two main capabilities were implemented:



- Lifecycle Workflows.

- Access Reviews.



The implementation uses native Microsoft Entra ID Governance capabilities.



## 2. Objectives



- Automate employee onboarding.

- Automate access changes during internal mobility.

- Manage employee offboarding.

- Implement the Joiner-Mover-Leaver lifecycle.

- Reduce manual identity administration.

- Prevent privilege accumulation.

- Implement periodic access certification.

- Review existing group memberships.

- Analyze workflow execution results.

- Improve identity governance and traceability.



## 3. Identity Governance Architecture



```mermaid

flowchart TD

    HR["Employee Lifecycle Events"]

    ATTR["Identity Attributes"]

    IGA["Microsoft Entra ID Governance"]

    JML["Lifecycle Workflows"]

    AR["Access Reviews"]

    JOINER["Joiner"]

    MOVER["Mover"]

    LEAVER["Leaver"]

    GROUPS["Security Groups"]

    APPS["Application Access"]

    AUDIT["Audit and Workflow History"]



    HR --> ATTR

    ATTR --> IGA

    IGA --> JML

    IGA --> AR

    JML --> JOINER

    JML --> MOVER

    JML --> LEAVER

    JOINER --> GROUPS

    MOVER --> GROUPS

    LEAVER --> GROUPS

    AR --> GROUPS

    GROUPS --> APPS

    JML --> AUDIT

    AR --> AUDIT

```



Employee attributes and lifecycle events drive identity governance operations.



The HR event source is simulated through manually managed identity attributes in the laboratory.



No external HR information system was integrated.



## 4. Licensing and Environment



Microsoft Entra ID Governance Trial was activated to enable Lifecycle Workflows.



| Component | Configuration |
|---|---|
| Identity platform | Microsoft Entra ID |
| Governance platform | Microsoft Entra ID Governance |
| Governance license | Trial |
| Lifecycle automation | Native Lifecycle Workflows |
| Access certification | Access Reviews |
| Organization | NovaCorp |
| Environment | Academic laboratory |



## 5. Joiner-Mover-Leaver Lifecycle



The Joiner-Mover-Leaver model manages identity and access throughout an employee's relationship with an organization.



| Lifecycle Stage | Business Event | Identity Management Objective |
|---|---|---|
| Joiner | Employee joins the organization | Enable identity and provide initial access |
| Mover | Employee changes department or responsibilities | Adjust existing access rights |
| Leaver | Employee leaves the organization | Disable access and remove unnecessary permissions |



### Lifecycle Model



```mermaid

stateDiagram-v2

    [*] --> Joiner

    Joiner --> ActiveEmployee

    ActiveEmployee --> Mover

    Mover --> ActiveEmployee

    ActiveEmployee --> Leaver

    Leaver --> Offboarded

    Offboarded --> [*]

```



An employee can experience multiple Mover events during their employment.



Each lifecycle transition should maintain access rights aligned with current business requirements.



## 6. Lifecycle Workflows



Lifecycle Workflows automate identity management tasks based on configured triggers and execution conditions.



A workflow contains several components.



| Component | Purpose |
|---|---|
| Category | Joiner, Mover or Leaver |
| Trigger | Determines when execution should occur |
| Scope | Determines which identities are affected |
| Tasks | Defines the operations to execute |
| Schedule | Controls automatic workflow evaluation |
| Workflow history | Records execution results |



The laboratory workflow evaluation interval was configured to one hour.



This interval determines scheduled evaluation frequency rather than guaranteeing immediate execution after an attribute change.



## 7. Test Identity



Emma Dubois was used as the primary lifecycle management test identity.



| Attribute | Laboratory Value |
|---|---|
| Display name | Emma Dubois |
| Initial department | HR |
| Employee ID | EMP005 |
| Employee type | Employee |
| Initial job title | HR Assistant |
| Identity type | Cloud identity |



The employee identity and business scenario are fictional.



Tenant-specific identifiers and account credentials are excluded from this repository.



## 8. Joiner Workflow



### Business Scenario



A new employee joins the Human Resources department.



The account is prepared before the employee's arrival.



The onboarding workflow enables the account and assigns the required departmental access.



### Configuration



| Parameter | Configuration |
|---|---|
| Workflow | Onboard new hire employee |
| Category | Joiner |
| Test identity | Emma Dubois |
| Trigger attribute | employeeHireDate |
| Trigger timing | On employee hire date |
| Offset | 0 days |
| Execution | Scheduled |
| Target group | HR |



### Workflow Tasks



- Enable the user account.

- Add the user to the HR security group.



The welcome email task was not required for this laboratory scenario.



### Joiner Architecture



```mermaid

flowchart TD

    NEW["New Employee"]

    ACCOUNT["Prepared User Account"]

    DATE["Employee Hire Date"]

    CHECK{"Workflow Conditions Met?"}

    ENABLE["Enable User Account"]

    GROUP["Add to HR Security Group"]

    ROLE["Manager Application Role"]

    ACCESS["Application Access Available"]

    HISTORY["Workflow History"]



    NEW --> ACCOUNT

    ACCOUNT --> DATE

    DATE --> CHECK

    CHECK -->|Yes| ENABLE

    ENABLE --> GROUP

    GROUP --> ROLE

    ROLE --> ACCESS

    GROUP --> HISTORY

```



The application role is inherited through the existing HR group assignment.



The workflow manages group membership rather than assigning application roles directly.



### Validation



The scheduled Joiner workflow execution was confirmed during laboratory testing.



The complete individual task execution record was not retained in the available documentation.



## 9. Mover Workflow



### Business Scenario



Emma Dubois moves from Human Resources to Finance.



Her previous HR access must be removed and replaced with permissions appropriate to her new department.



Without access adjustment, an employee could accumulate unnecessary privileges after internal mobility.



### Configuration



| Parameter | Configuration |
|---|---|
| Workflow name | NovaCorp - Mover HR to Finance |
| Category | Mover |
| Test identity | Emma Dubois |
| Previous department | HR |
| New department | Finance |
| Source security group | HR |
| Destination security group | FIN |
| Execution | Scheduled |



The workflow was designed around the employee's department change.



The exact final trigger and scope configuration were not independently retained.



### Workflow Tasks



1\. Remove the user from the HR security group.

2\. Add the user to the FIN security group.



The removal task was placed before the new group assignment to reduce unnecessary overlap between old and new permissions.



### Mover Architecture



```mermaid

flowchart LR

    USER["Emma Dubois"]

    HR["Department HR"]

    CHANGE["Department Change"]

    FIN["Department Finance"]

    WORKFLOW["Mover Workflow"]

    REMOVE["Remove HR Membership"]

    ADD["Add FIN Membership"]

    RESULT["Updated Access Rights"]



    USER --> HR

    HR --> CHANGE

    CHANGE --> FIN

    FIN --> WORKFLOW

    WORKFLOW --> REMOVE

    REMOVE --> ADD

    ADD --> RESULT

```



### Application Access Impact



| Access Component | Before Move | Expected After Move |
|---|---|---|
| Department | HR | Finance |
| HR group membership | Present | Removed |
| FIN group membership | Absent | Added |
| OIDC application role | Manager | No permanent assignment |
| New OIDC authentication | Authorized | Denied |



The existing Enterprise Application configuration does not provide permanent access to Finance users.



The application access impact follows from the configured group-based RBAC model.



A separate post-Mover application authentication test was not independently recorded.



## 10. Mover Workflow Execution Results



The workflow execution history confirmed successful processing.



| Metric | Observed Result |
|---|---|
| Workflow | NovaCorp - Mover HR to Finance |
| Execution date | December 21, 2026 |
| Execution start | 19:11 |
| Processed users | 1 |
| Successful users | 1 |
| Failed users | 0 |
| Executed tasks | 2 |
| Failed tasks | 0 |
| Processed identity | Emma Dubois |



Both configured workflow tasks completed successfully.



This execution demonstrates native automated identity lifecycle management.



## 11. Leaver Workflow



### Business Scenario



An employee leaves the organization and should no longer retain access to corporate resources.



The offboarding process should remove unnecessary permissions and prevent continued authentication.



### Offboarding Objectives



- Disable the employee account.

- Remove unnecessary group memberships.

- Prevent future application authentication.

- Revoke access to organizational resources.

- Maintain appropriate audit records.

- Preserve required business information according to retention policies.



### Conceptual Leaver Flow



```mermaid

flowchart TD

    EVENT["Employee Departure"]

    TRIGGER["Leaver Workflow Trigger"]

    DISABLE["Disable User Account"]

    REMOVE["Remove Access Assignments"]

    REVOKE["Revoke Sessions Where Required"]

    AUDIT["Record Offboarding Operations"]

    END["Offboarded Identity"]



    EVENT --> TRIGGER

    TRIGGER --> DISABLE

    DISABLE --> REMOVE

    REMOVE --> REVOKE

    REVOKE --> AUDIT

    AUDIT --> END

```



This diagram represents the intended offboarding lifecycle.



### Validation



Successful Leaver workflow execution was confirmed during laboratory testing.



The exact final task configuration and individual task execution results were not independently retained.



The conceptual flow above should not be interpreted as evidence that every illustrated offboarding operation was tested.



## 12. Static Groups vs Dynamic Groups



Both static and dynamic security groups were used in the NovaCorp laboratory.



| Characteristic | Static Groups | Dynamic Groups |
|---|---|---|
| Membership mechanism | Explicit assignment | Attribute-based rules |
| Lifecycle Workflow membership tasks | Supported for appropriate assigned groups | Not used for direct membership changes |
| Department change | Requires membership update | Automatically reevaluated |
| Laboratory examples | HR, FIN, IT, MGT | TEST-DYNAMIC-HR, TEST-DYNAMIC-FIN |



Lifecycle Workflows were used to manage assigned security group memberships.



Dynamic groups independently evaluate their membership rules based on user attributes.



These mechanisms are complementary but should be designed carefully to avoid conflicting access management processes.



## 13. Scheduled Execution



The laboratory used scheduled workflow execution rather than relying exclusively on on-demand execution.



| Parameter | Configuration |
|---|---|
| Workflow evaluation interval | 1 hour |
| Execution model | Scheduled |
| Target identities | Selected through workflow scope |
| Monitoring | Workflow execution history |



### Execution Process



```mermaid

flowchart TD

    SCHEDULE["Scheduled Evaluation"]

    SCOPE["Evaluate User Scope"]

    TRIGGER{"Trigger Conditions Met?"}

    TASKS["Execute Workflow Tasks"]

    RESULT{"Execution Successful?"}

    SUCCESS["Record Successful Execution"]

    FAILURE["Record Failed Execution"]

    WAIT["Wait for Next Evaluation"]



    SCHEDULE --> SCOPE

    SCOPE --> TRIGGER

    TRIGGER -->|Yes| TASKS

    TRIGGER -->|No| WAIT

    TASKS --> RESULT

    RESULT -->|Yes| SUCCESS

    RESULT -->|No| FAILURE

    SUCCESS --> WAIT

    FAILURE --> WAIT

    WAIT --> SCHEDULE

```



Scheduled execution reduces the need for administrators to manually initiate routine lifecycle operations.



Workflow failures and execution delays still require monitoring.



## 14. Access Reviews



Access Reviews provide a mechanism for evaluating whether existing access assignments remain appropriate.



They support access certification and help identify unnecessary or outdated permissions.



### Business Scenario



Members of the HR security group must periodically be reviewed to determine whether their access remains justified.



The reviewer evaluates each membership and decides whether access should be retained or removed.



## 15. Access Review Configuration



An Access Review was created for the HR security group.



| Parameter | Configuration |
|---|---|
| Review name | AR-NovaCorp-HR-Access |
| Resource type | Teams and Groups |
| Target group | HR |
| Review scope | All group members |
| Review stages | Single stage |
| Reviewer | Laboratory administrator |
| Frequency | One time |
| Duration | 1 day |
| Automatically apply results | Enabled |
| If reviewers do not respond | No change |
| Recommendations | Enabled |
| Justification for approval | Required |
| Notifications and reminders | Enabled |
| Inactivity recommendation | No sign-in within 30 days |



The campaign was configured as a one-time laboratory review rather than a recurring production certification process.



## 16. Access Review Process



```mermaid

flowchart TD

    GROUP["HR Security Group"]

    REVIEW["Access Review Campaign"]

    MEMBERS["Review Group Memberships"]

    RECOMMEND["System Recommendations"]

    DECISION{"Reviewer Decision"}

    APPROVE["Approve Access"]

    DENY["Deny Access"]

    KEEP["Retain Membership"]

    REMOVE["Apply Membership Removal"]

    AUDIT["Review Results and Audit Logs"]



    GROUP --> REVIEW

    REVIEW --> MEMBERS

    MEMBERS --> RECOMMEND

    RECOMMEND --> DECISION

    DECISION -->|Approve| APPROVE

    DECISION -->|Deny| DENY

    APPROVE --> KEEP

    DENY --> REMOVE

    KEEP --> AUDIT

    REMOVE --> AUDIT

```



The diagram illustrates the expected review and remediation process.



Automatic application of denied decisions was not fully validated in the laboratory.



## 17. Access Review Decisions



The administrator reviewed the existing HR group memberships.



| Reviewed Identity | Reviewer Decision |
|---|---|
| Alice Martin | Approve |
| Emma Dubois | Deny |



The review interface displayed the corresponding approval and denial decisions.



System recommendations were also available to support the reviewer.



Recommendations assist decision-making but do not replace the reviewer's responsibility to determine whether access remains justified.



## 18. Access Review Remediation Status



The review campaign was stopped before its originally scheduled completion.



Automatic application of results had been enabled.



The following behavior was observed:



- The review decisions were recorded.

- The campaign entered the Applying status.

- Alice's decision was displayed as Approved.

- Emma's decision was displayed as Denied.

- Emma initially remained a member of the HR group while the campaign results were being applied.

- No corresponding successful group membership removal event was identified during the initial investigation.



### Validation Results



| Test Scenario | Result |
|---|---|
| Access Review creation | Passed |
| Review campaign initialization | Passed |
| Reviewer access | Passed |
| Membership evaluation | Passed |
| Approval decision | Passed |
| Denial decision | Passed |
| Automatic result application | Passed |
| Automatic denied membership removal | Not independently validated |



A subsequent verification on December 27, 2026 confirmed that the campaign had reached the Results applied status. Alice Martin remained a member of the HR group, while Emma Dubois was no longer a member.



The exact cause of the initial application delay was not established.



The Access Review campaign and automatic result application were validated. However, Emma Dubois had already been manually removed from the HR group before remediation.



## 19. Governance Audit and Monitoring



Lifecycle Workflows and Access Reviews provide different monitoring capabilities.



| Monitoring Source | Purpose |
|---|---|
| Workflow history | Review automated workflow executions |
| User processing results | Identify successfully processed identities |
| Task execution results | Identify successful and failed tasks |
| Access Review results | Inspect reviewer decisions |
| Microsoft Entra audit logs | Investigate governance operations |
| Group management audit logs | Verify membership changes |



Workflow execution history confirmed successful Mover processing.



Access Review results confirmed the approval and denial decisions.



Subsequent verification confirmed that the denied user was no longer a group member. Automatic membership removal could not be independently validated because the removal had been performed manually.



## 20. IGA vs PAM vs RBAC



| Security Domain | Primary Objective | Laboratory Implementation |
|---|---|---|
| IGA | Govern identity lifecycle and access rights | Lifecycle Workflows and Access Reviews |
| PAM | Control temporary and privileged access | Microsoft Entra PIM |
| RBAC | Associate permissions with business roles | Security Groups and Application Roles |
| Authentication | Verify identity | Microsoft Entra ID and MFA |
| Conditional Access | Enforce contextual access requirements | Conditional Access policies |



These capabilities address complementary identity security requirements.



IGA determines whether access remains appropriate throughout the employee lifecycle.



PAM controls temporary access to sensitive permissions.



RBAC defines how permissions are associated with identities.



## 21. Validation Summary



| Test ID | Test Scenario | Result |
|---|---|---|
| IGA-01 | Entra ID Governance activation | Passed |
| IGA-02 | Lifecycle Workflow configuration | Passed |
| IGA-03 | Scheduled workflow execution | Passed |
| IGA-04 | Joiner workflow execution | Confirmed |
| IGA-05 | Mover workflow execution | Passed |
| IGA-06 | Mover task execution | 2 successful tasks |
| IGA-07 | Leaver workflow execution | Confirmed |
| IGA-08 | Workflow history analysis | Passed |
| IGA-09 | Access Review creation | Passed |
| IGA-10 | Reviewer access | Passed |
| IGA-11 | Access approval decision | Passed |
| IGA-12 | Access denial decision | Passed |
| IGA-13 | Automatic review remediation | Partially validated |
| IGA-14 | Entitlement Management | Not implemented |
| IGA-15 | External HR system integration | Not implemented |



## 22. Production Security Recommendations



- Integrate identity lifecycle management with an authoritative HR system.

- Define standardized onboarding and offboarding processes.

- Use reliable employee identifiers.

- Maintain accurate identity attributes.

- Apply least privilege during onboarding.

- Remove obsolete permissions during internal mobility.

- Disable access promptly when employees leave.

- Define recurring access certification campaigns.

- Assign appropriate business owners as reviewers.

- Monitor workflow failures and remediation results.

- Verify that denied access is effectively removed.

- Maintain appropriate audit evidence.

- Define session revocation and data retention procedures.

- Review governance policies periodically.



These recommendations describe production practices rather than additional completed laboratory implementations.



## 23. Laboratory Limitations



- Employee lifecycle events were simulated.

- No external HR information system was integrated.

- Workflow scope was limited to laboratory identities.

- Complete Joiner and Leaver task execution records were not retained.

- The exact final Mover trigger configuration was not retained.

- Recurring Access Review remediation was not tested.

- Recurring Access Review campaigns were not tested.

- Entitlement Management and Access Packages were not implemented.

- External identity governance was outside the tested scope.

- Immediate application session termination was not independently validated.

- A complete enterprise-wide Separation of Duties policy was not implemented.



## 24. Related Modules



- [Identity Management](../02-Identity-Management/)

- [Authentication and Access Security](../03-Authentication/)

- [Role-Based Access Control](../05-RBAC/)

- [Privileged Access Management](../06-Privileged-Access/)

- [Hybrid Identity](../08-Hybrid-Identity/)

- [Audit and Monitoring](../10-Audit-Monitoring/)



## 25. Skills Demonstrated



- Identity Governance and Administration

- Microsoft Entra ID Governance

- Identity Lifecycle Management

- Joiner-Mover-Leaver

- Lifecycle Workflows

- Automated Onboarding

- Internal Mobility Management

- Employee Offboarding

- Attribute-Based Identity Management

- Group Membership Automation

- Access Reviews

- Access Certification

- Access Recertification

- Least Privilege

- Access Revocation

- Governance Audit Analysis

- Workflow Troubleshooting



