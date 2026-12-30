# Identity Governance and Administration (IGA)

## 1. Overview

This module implements identity lifecycle management and access certification using Microsoft Entra ID Governance in the fictional NovaCorp academic laboratory.

The implementation combines Lifecycle Workflows and Access Reviews to manage employee onboarding, internal mobility, offboarding and the evaluation of existing access rights.

The latest Joiner-Mover-Leaver (JML) validation was performed on December 30, 2026 using the same test identity, Emma Dubois. The Access Review campaign was conducted separately on December 25–26, 2026.

## 2. Objectives

- Automate account activation and initial group assignment.
- Adjust departmental access following internal mobility.
- Disable departing employee accounts and remove applicable memberships.
- Evaluate existing access through approval and denial decisions.
- Monitor workflow execution and investigate remediation outcomes.
- Identify limitations affecting least privilege and access revocation.

## 3. Governance Architecture

```mermaid
flowchart TD
    HR["Simulated HR events"] --> ATTR["Identity attributes"]
    ATTR --> JML["Lifecycle Workflows"]
    JML --> J["Joiner: enable account and assign group"]
    JML --> M["Mover: remove HR and add FIN"]
    JML --> L["Leaver: disable account and remove memberships"]
    J --> G["Assigned security groups"]
    M --> G
    L --> G
    ATTR --> D["Dynamic membership rules"]
    G --> APP["Group-based application access"]
    AR["Access Reviews"] --> G
    JML --> AUD["Workflow history and audit logs"]
    AR --> AUD
```

Employee events are simulated through manually managed identity attributes. No external HR information system is integrated. Dynamic memberships are evaluated independently of assigned-group workflow tasks.

## 4. Laboratory Configuration

| Component | Configuration |
|---|---|
| Organization | NovaCorp |
| Identity platform | Microsoft Entra ID |
| Governance license | Microsoft Entra ID Governance Trial |
| Lifecycle automation | Native Lifecycle Workflows |
| Access certification | Access Reviews |
| Test identity | Emma Dubois |
| Identity type | Cloud identity |
| Initial department | HR |
| Destination department | Finance |
| Assigned groups | HR, FIN |
| Dynamic groups | TEST-DYNAMIC-HR, TEST-DYNAMIC-FIN |

The identities and business scenario are fictional. Credentials and tenant-specific identifiers are excluded from the documentation.

## 5. Lifecycle Workflows

![Lifecycle Workflows Overview](screenshots/01-lifecycle-workflows-overview.png)

| Workflow | Purpose |
|---|---|
| NovaCorp-Joiner | Employee onboarding |
| NovaCorp-Mover | Internal mobility |
| NovaCorp-Leaver | Employee offboarding |

Each workflow defines a trigger, execution scope, tasks and execution history.

### Scheduling

![Workflow Scheduling](screenshots/08-workflow-scheduling.png)

The tenant-wide evaluation interval is configured to one hour. This setting controls scheduled evaluation frequency; it does not guarantee immediate execution or establish that every recorded run was scheduled.

## 6. Joiner — Employee Onboarding

### Scenario and configuration

Emma begins in HR. A prepared account is enabled and assigned initial departmental access.

![Joiner Workflow Tasks](screenshots/02-joiner-workflow-tasks.png)

| Task | Purpose |
|---|---|
| Enable User Account | Activate the prepared identity |
| Add user to groups | Assign initial departmental membership |

The intended destination is HR. The task-list screenshot confirms the group-assignment task but does not expose its selected group. The exact trigger and scope of the latest Joiner configuration are not shown in the retained screenshots.

### Execution results

![Joiner Execution Results](screenshots/03-joiner-execution-results.png)

On December 30, 2026, the scheduled Joiner run completed for Emma Dubois: one successful user, two successful tasks and no recorded failures.

HR membership is associated with the Manager application role through the existing RBAC configuration. The workflow manages membership rather than directly assigning an application role. A separate post-Joiner application authentication test was not retained.

## 7. Mover — Internal Mobility

Emma moves from HR to Finance. Her department attribute is updated to initiate the transition.

### Tasks

![Mover Workflow Tasks](screenshots/04-mover-workflow-tasks.png)

The workflow removes membership from selected groups and adds membership to the new group. The intended transition is HR to FIN.

### Scope and trigger

![Mover Execution Conditions](screenshots/04b-mover-execution-conditions.png)

The rule-based scope selects users whose department is Finance. It is not restricted to Emma alone.

![Mover Trigger Details](screenshots/04c-mover-trigger-details.png)

The trigger is an attribute change on the department attribute.

```mermaid
flowchart LR
    A["HR employee"] --> B["Department changed to Finance"]
    B --> C["Mover workflow"]
    C --> D["Remove HR membership"]
    D --> E["Add FIN membership"]
    B --> F["Dynamic group reevaluation"]
```

### Execution and membership verification

![Mover Execution Results](screenshots/05-mover-execution-results.png)

The December 30 run completed for Emma: one successful user, two successful tasks and no recorded failures.

![Mover Group Membership](screenshots/05b-mover-group-membership.png)

| Group | Observed state after transition |
|---|---|
| HR | Absent |
| FIN | Present |
| TEST-DYNAMIC-HR | Absent |
| TEST-DYNAMIC-FIN | Present |

The assigned-group transition is consistent with the workflow tasks. Dynamic membership changes are handled separately by Entra ID rules.

### Application access impact

HR is assigned the Manager application role, whereas FIN has no permanent assignment in the OIDC laboratory configuration. Loss of HR membership is therefore expected to remove that source of Manager access. Effective access may also depend on other assignments and existing sessions. A separate post-Mover authentication test was not recorded.

## 8. Leaver — Employee Offboarding

### Task configuration

![Leaver Workflow Tasks](screenshots/06-leaver-workflow-tasks.png)

| Order | Enabled task |
|---|---|
| 1 | Disable User Account |
| 2 | Remove user from all groups |
| 3 | Remove user from all Teams |

### Laboratory trigger

![Leaver Execution Conditions](screenshots/06b-leaver-execution-conditions.png)

| Parameter | Value |
|---|---|
| Trigger type | Time based attribute |
| Operator | Within |
| Days from event | 7 |
| Event timing | After |
| Event attribute | employeeHireDate |

The hire-date attribute was reused to simulate an offboarding event. This is a laboratory shortcut, not a valid production departure-date policy. The exact Leaver execution scope is not established by this trigger screenshot.

Production offboarding should use an authoritative departure date, such as employeeLeaveDateTime, and a carefully restricted execution scope.

### Execution results

![Leaver Execution Results](screenshots/07-leaver-execution-results.png)

The workflow completed for Emma on December 30, 2026 at 18:11 (displayed time).

| Metric | Result |
|---|---|
| Processed users | 1 |
| Successful users | 1 |
| Failed users | 0 |
| Total tasks | 3 |
| Failed tasks | 0 |
| Status | Completed |

### Account and membership verification

![Leaver Account Disabled](screenshots/07b-leaver-account-disabled.png)

The account status is Disabled.

![Leaver Group Membership](screenshots/07c-leaver-group-membership.jpg)

The assigned FIN group is no longer present. TEST-DYNAMIC-FIN remains visible as a dynamic membership.

The Teams removal task completed successfully, but actual removal from a previously existing team was not independently verified. Immediate termination of existing application sessions was not tested.

## 9. Static and Dynamic Memberships

| Characteristic | Assigned groups | Dynamic groups |
|---|---|---|
| Membership mechanism | Explicit assignment | Attribute-based evaluation |
| Workflow removal | Applicable assigned memberships | Not directly removed by assigned-membership tasks |
| Department change | Requires membership update | Rule reevaluation |
| Examples | HR, FIN | TEST-DYNAMIC-HR, TEST-DYNAMIC-FIN |

The residual dynamic membership after offboarding illustrates that disabling an account does not necessarily remove it from an attribute-based group.

An example department-only rule is:

```text
(user.department -eq "Finance")
```

A proposed improvement is:

```text
(user.department -eq "Finance") -and (user.accountEnabled -eq true)
```

This proposed rule excludes disabled users when membership is reevaluated. It was not implemented or tested. Dynamic membership removal is not a substitute for account disablement or session revocation.

## 10. Access Reviews

### Configuration

The separate AR-NovaCorp-HR-Access campaign evaluates existing HR group memberships.

![Access Review Configuration](screenshots/09-access-review-configuration.png)

| Parameter | Configuration |
|---|---|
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
| Inactivity recommendation | No sign-in within 30 days |

This was a one-time access certification test, not a recurring campaign.

### Decisions

![Access Review Decisions](screenshots/10-access-review-decisions.png)

| Identity | Decision |
|---|---|
| Alice Martin | Approved |
| Emma Dubois | Denied |

### Campaign completion and remediation

![Access Review Results Applied](screenshots/11-access-review-results-applied.png)

| Metric | Result |
|---|---|
| Reviewed users | 2/2 |
| Approved | 1 |
| Denied | 1 |
| Not reviewed | 0 |
| Campaign status | Result applied |

The campaign was stopped early and subsequently reached Result applied status. Emma had already been manually removed from HR before the results were applied. Her individual apply result was Not Found.

Automatic application was configured and campaign-level processing was observed, but automatic removal of the denied membership was not independently validated. The later JML offboarding test is separate and does not establish Access Review remediation.

```mermaid
flowchart TD
    A["HR Access Review"] --> B{"Reviewer decision"}
    B -->|Approve| C["Alice: retain access"]
    B -->|Deny| D["Emma: removal intended"]
    D --> E["Membership already manually removed"]
    E --> F["Apply result: Not Found"]
    C --> G["Campaign: Result applied"]
    F --> G
```

## 11. Audit and Monitoring

| Evidence source | Purpose |
|---|---|
| Workflow history | Identify completed runs and processed identities |
| Task results | Inspect successful and failed tasks |
| User overview | Verify account state |
| Group inventory | Verify resulting memberships |
| Access Review results | Inspect decisions and individual apply results |
| Entra audit logs | Correlate governance operations |

The December 30 JML tests recorded seven successful tasks across three workflows without recorded task failures.

Additional audit evidence is documented in [Audit and Monitoring](../10-Audit-Monitoring/). Workflow success, campaign completion and effective access removal are distinct validation outcomes.

## 12. Validation Summary

Existing test identifiers are retained for continuity within this module.

| Test ID | Test scenario | Result |
|---|---|---|
| IGA-01 | Entra ID Governance activation | Passed |
| IGA-02 | Lifecycle Workflow configuration | Passed |
| IGA-03 | Scheduled workflow execution | Passed (Joiner evidence) |
| IGA-04 | Joiner workflow execution | Passed — 2/2 tasks |
| IGA-05 | Mover workflow execution | Passed |
| IGA-06 | Mover task execution | Passed — 2/2 tasks |
| IGA-07 | Leaver workflow execution | Passed — 3/3 tasks |
| IGA-08 | Workflow history analysis | Passed |
| IGA-09 | Access Review creation | Passed |
| IGA-10 | Reviewer access | Passed |
| IGA-11 | Access approval decision | Passed |
| IGA-12 | Access denial decision | Passed |
| IGA-13 | Automatic review remediation | Partial — campaign applied; removal unverified |
| IGA-14 | Entitlement Management | Not implemented |
| IGA-15 | External HR system integration | Not implemented |
| IGA-16 | Post-Leaver account disablement | Validated |
| IGA-17 | Post-Leaver assigned FIN membership removal | Validated |
| IGA-18 | Post-Leaver dynamic membership removal | Not achieved |
| IGA-19 | Actual Teams membership removal | Not independently validated |
| IGA-20 | Production departure-date trigger | Not tested |

## 13. Laboratory Limitations

- Employee lifecycle events were simulated without an authoritative HR system.
- The latest Joiner trigger and Leaver scope are not fully documented by the available captures.
- The Mover scope targets Finance users, not only the test identity.
- The Leaver uses employeeHireDate as a laboratory shortcut.
- Dynamic membership remained after account disablement.
- Actual Teams membership removal and immediate session termination were not independently verified.
- Post-Mover application authentication was not separately tested.
- Automatic denied membership removal through Access Reviews was not independently validated.
- Recurring Access Reviews, Entitlement Management, Access Packages, external identity governance and enterprise-wide separation of duties were outside the implemented scope.

## 14. Production Security Recommendations

- Integrate an authoritative HR source and reliable employee identifiers.
- Use actual hire and departure dates with restricted, tested workflow scopes.
- Disable laboratory schedules when testing is complete.
- Apply least privilege and remove obsolete permissions during internal mobility.
- Include account-state conditions in appropriate dynamic membership rules.
- Define session revocation and data retention procedures.
- Establish recurring access certification with appropriate business reviewers.
- Monitor workflow failures and verify individual remediation results against actual resource memberships.
- Retain audit evidence and periodically review governance policies.

These are recommendations, not additional completed laboratory implementations.

## 15. Related Modules

| Module | Relationship to governance |
|---|---|
| [Identity Management](../02-Identity-Management/) | Identity attributes and group rules |
| [Authentication](../03-Authentication/) | Authentication and access controls |
| [RBAC](../05-RBAC/) | Group-based application permissions |
| [Privileged Access](../06-Privileged-Access/) | Temporary and privileged access through PIM |
| [Hybrid Identity](../08-Hybrid-Identity/) | On-premises and cloud identity integration |
| [Audit and Monitoring](../10-Audit-Monitoring/) | Governance audit investigation |
| [Test Results](../12-Test-Results/) | Cross-module validation summary |

IGA governs the lifecycle and appropriateness of access; RBAC defines permissions associated with roles; PAM controls privileged and temporary access.

## 16. Skills Demonstrated

- Microsoft Entra ID Governance and identity lifecycle management.
- Joiner-Mover-Leaver workflow configuration and validation.
- Attribute-based triggers and group membership automation.
- Account offboarding and residual access analysis.
- Access Reviews and access certification.
- Least privilege and governance audit investigation.
- Evidence-based validation and workflow troubleshooting.

The laboratory demonstrates a functional JML scenario and access certification campaign while identifying concrete limitations in dynamic membership handling, production trigger design and automatic review remediation.
