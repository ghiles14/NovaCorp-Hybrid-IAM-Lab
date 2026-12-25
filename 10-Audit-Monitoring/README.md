\# Audit, Monitoring and IAM Security Operations



\## 1. Overview



This module focuses on identity security monitoring, audit analysis and authentication troubleshooting using Microsoft Entra ID.



The objective is to improve visibility into authentication events, access decisions, administrative operations and identity lifecycle activities.



The laboratory combines monitoring capabilities from:



\- Microsoft Entra Sign-in Logs.

\- Microsoft Entra Audit Logs.

\- Conditional Access.

\- Privileged Identity Management.

\- Self-Service Password Reset.

\- Lifecycle Workflows.

\- Access Reviews.

\- Microsoft Intune.

\- Microsoft Entra Connect Sync.



\## 2. Objectives



\- Analyze successful and failed authentication events.

\- Investigate application access failures.

\- Understand Microsoft Entra authentication error codes.

\- Analyze Conditional Access decisions.

\- Verify privileged role activation and deactivation.

\- Investigate password reset operations.

\- Monitor automated identity lifecycle operations.

\- Review access certification decisions.

\- Correlate identity and device information.

\- Understand identity-related security detection scenarios.

\- Develop IAM troubleshooting and SOC investigation skills.



\## 3. Monitoring Architecture



```mermaid

flowchart TD

&#x20;   USERS\["User Authentication"]

&#x20;   ADMIN\["Administrative Operations"]

&#x20;   PIM\["Privileged Access"]

&#x20;   SSPR\["Password Reset"]

&#x20;   IGA\["Identity Governance"]

&#x20;   DEVICE\["Managed Devices"]

&#x20;   SYNC\["Hybrid Synchronization"]



&#x20;   SIGNIN\["Entra Sign-in Logs"]

&#x20;   AUDIT\["Entra Audit Logs"]

&#x20;   HISTORY\["Workflow History"]

&#x20;   INTUNE\["Intune Monitoring"]

&#x20;   CONNECT\["Synchronization Service Manager"]



&#x20;   USERS --> SIGNIN

&#x20;   ADMIN --> AUDIT

&#x20;   PIM --> AUDIT

&#x20;   SSPR --> AUDIT

&#x20;   IGA --> HISTORY

&#x20;   IGA --> AUDIT

&#x20;   DEVICE --> INTUNE

&#x20;   DEVICE --> SIGNIN

&#x20;   SYNC --> CONNECT



&#x20;   SIGNIN --> ANALYSIS\["Security Investigation"]

&#x20;   AUDIT --> ANALYSIS

&#x20;   HISTORY --> ANALYSIS

&#x20;   INTUNE --> ANALYSIS

&#x20;   CONNECT --> ANALYSIS



&#x20;   ANALYSIS --> RESPONSE\["Investigation and Remediation"]

```



The laboratory uses native Microsoft monitoring interfaces.



No centralized SIEM platform was deployed.



\## 4. Sign-in Logs vs Audit Logs



| Characteristic | Sign-in Logs | Audit Logs |

|---|---|---|

| Primary purpose | Authentication monitoring | Directory operation monitoring |

| Typical question | Who attempted to authenticate? | Who modified an identity or resource? |

| Authentication status | Available | Not the primary purpose |

| Conditional Access results | Available | Policy configuration changes |

| Device information | Available when reported | Device management operations |

| Group membership changes | Not the primary purpose | Available |

| Password reset operations | Related authentication events | Available |

| Administrative changes | Limited authentication context | Available |



Both log sources provide complementary visibility into identity security.



\## 5. Microsoft Entra Sign-in Logs



Sign-in logs were accessed through the Microsoft Entra administration interface.



The following information was investigated:



| Field | Investigation Purpose |

|---|---|

| Date and time | Establish the event timeline |

| User | Identify the authentication subject |

| User ID | Correlate the identity across events |

| Application | Identify the requesting application |

| Resource | Identify the target resource |

| IP address | Investigate the network source |

| Location | Evaluate geographic context |

| Authentication requirement | Identify single-factor or multifactor requirements |

| Authentication details | Review authentication methods and results |

| Sign-in status | Determine success or failure |

| Error code | Investigate authentication failures |

| Conditional Access | Identify policy evaluation results |

| Device ID | Correlate device identity |

| Device compliance | Evaluate reported device security status |

| Device management | Identify managed device status |

| Correlation ID | Correlate related authentication activity |

| Request ID | Identify a specific authentication request |



Sensitive identifiers and raw authentication tokens are excluded from this repository.



\## 6. Successful Authentication Investigation



A successful authentication event associated with the NovaCorp OIDC application was analyzed.



\### Observed Event



| Field | Observed Value |

|---|---|

| Date | December 21, 2026 |

| Time | 13:58:34 UTC |

| User | Alice Martin |

| Application | NovaCorp - Application OIDC |

| Resource | Microsoft Graph |

| Sign-in status | Success |

| Authentication requirement | Single-factor authentication |

| User type | Member |

| Cross-tenant access | None |

| Client application | Browser |

| Continuous Access Evaluation | No |

| Token protection status | Unbound |

| Processing latency | 141 ms |



This event demonstrates successful authentication and delegated access to Microsoft Graph.



The single-factor authentication requirement describes this specific event rather than the complete authentication policy configuration.



An unbound token status does not independently establish token theft or malicious activity.



\## 7. Application vs Resource



Microsoft Entra sign-in logs distinguish between the requesting application and the resource being accessed.



| Component | Laboratory Example |

|---|---|

| Client application | NovaCorp - Application OIDC |

| Identity provider | Microsoft Entra ID |

| Protected resource | Microsoft Graph |

| Delegated permission | User.Read |



\### Access Architecture



```mermaid

sequenceDiagram

&#x20;   actor U as User

&#x20;   participant APP as OIDC Application

&#x20;   participant ENTRA as Microsoft Entra ID

&#x20;   participant API as Microsoft Graph



&#x20;   U->>APP: Authenticate

&#x20;   APP->>ENTRA: Request authentication and authorization

&#x20;   ENTRA-->>APP: Issue tokens

&#x20;   APP->>API: Authorized API request

&#x20;   API-->>APP: User information

```



Distinguishing the client application from the target resource is important when investigating authentication and authorization events.



\## 8. Failed Authentication Investigation



Controlled failed authentication attempts were generated using incorrect passwords.



The purpose was to explore how unsuccessful authentication attempts appear in Microsoft Entra sign-in logs.



\### Investigation Procedure



1\. Generate a controlled failed sign-in.

2\. Open Microsoft Entra sign-in logs.

3\. Filter events by the test identity.

4\. Identify failed authentication events.

5\. Inspect the authentication status.

6\. Review the error code and failure reason.

7\. Examine the source IP address and client application.

8\. Review authentication details.

9\. Evaluate applicable Conditional Access policies.

10\. Correlate related events.



Failed authentication events were explored successfully.



The complete individual event records were not retained.



No actual malicious authentication campaign was conducted.



\## 9. Microsoft Entra Authentication Error Codes



The following error codes were studied during authentication troubleshooting.



| Error Code | General Meaning | Investigation Focus |

|---|---|---|

| AADSTS50126 | Invalid username or password | Credential failure |

| AADSTS50053 | Account lockout or sign-in blocked for security reasons | Failure reason and security context |

| AADSTS50074 | Strong authentication required | MFA requirement |

| AADSTS500121 | Failure during strong authentication | MFA challenge and authentication details |

| AADSTS53003 | Access blocked by Conditional Access | Applied access policies |

| AADSTS50105 | User not assigned to the application | Application and group assignments |



AADSTS50105 was directly observed during application assignment and PIM access tests.



The other codes were studied as authentication troubleshooting references.



Not every listed error code was independently reproduced.



Error codes must be interpreted together with the detailed failure reason and authentication context.



\## 10. Conditional Access Monitoring



Conditional Access results were analyzed to understand the security policies affecting authentication.



\### Investigation Elements



\- Policy name.

\- Policy state.

\- User scope.

\- Target resource.

\- Network conditions.

\- Device platform.

\- Grant controls.

\- Policy evaluation result.

\- Authentication requirements.



\### Conditional Access Results



| Result | Interpretation |

|---|---|

| Success | Applicable policy requirements were satisfied |

| Failure | Applicable policy requirements were not satisfied |

| Not applied | Policy conditions were not met |

| Report-only: Success | Evaluated requirements were satisfied without enforcement |

| Report-only: Failure | Evaluated requirements were not satisfied |

| Report-only: User action required | Additional user interaction would be required |



A policy-level success does not necessarily mean that the entire sign-in succeeded.



Other applicable policies may also affect the final access decision.



\## 11. MFA Policy Investigation



The CA001 - Require MFA policy was evaluated using Report-only mode and enforcement mode.



\### Observed Scenario



| Parameter | Result |

|---|---|

| Target identity | Alice Martin |

| Policy | CA001 - Require MFA |

| Report-only result | User action required |

| Enforced authentication | MFA challenge observed |

| Authentication method | Microsoft Authenticator |



Successful MFA enforcement was validated during the laboratory.



The Report-only result demonstrated how an additional authentication requirement can be identified before policy enforcement.



\## 12. Device-Based Access Investigation



The CA006 - Require Compliant Device policy was used to investigate device-related access decisions.



\### Positive Scenario



| Parameter | Observed Result |

|---|---|

| Device managed | Yes |

| Device compliant | Yes |

| Device join type | Microsoft Entra Joined |

| Grant control | RequireCompliantDevice |

| Conditional Access result | Success |

| Application access | Granted |



\### Negative Scenario



The same test identity attempted access from an unmanaged physical computer.



The access attempt was blocked by Conditional Access.



\### Investigation Workflow



```mermaid

flowchart TD

&#x20;   EVENT\["Sign-in Event"]

&#x20;   STATUS{"Authentication Successful?"}

&#x20;   AUTH\["Investigate Authentication Failure"]

&#x20;   CA\["Inspect Conditional Access"]

&#x20;   DEVICE\["Inspect Device Identity"]

&#x20;   MDM\["Verify Intune Management"]

&#x20;   COMPLIANCE\["Verify Compliance Status"]

&#x20;   RESULT\["Determine Access Decision"]



&#x20;   EVENT --> STATUS

&#x20;   STATUS -->|No| AUTH

&#x20;   STATUS -->|Yes| CA

&#x20;   AUTH --> CA

&#x20;   CA --> DEVICE

&#x20;   DEVICE --> MDM

&#x20;   MDM --> COMPLIANCE

&#x20;   COMPLIANCE --> RESULT

```



This investigation demonstrated the importance of correlating identity, device management and access policy information.



See \[Device Management](../09-Device-Management/).



\## 13. Microsoft Entra Audit Logs



Audit logs provide visibility into directory operations and administrative changes.



Typical audit categories include:



\- User management.

\- Group management.

\- Application management.

\- Role management.

\- Policy management.

\- Password management.

\- Device management.

\- Identity governance.



\### Audit Event Information



| Field | Purpose |

|---|---|

| Activity date | Establish the operation timeline |

| Activity name | Identify the operation |

| Category | Classify the event |

| Initiated by | Identify the initiating identity or service |

| Target resources | Identify affected objects |

| Result | Determine operation success or failure |

| Modified properties | Identify changes when available |

| Correlation ID | Correlate related operations |



Audit logs were used to investigate password reset operations and governance activities.



PIM resource audit logs were also analyzed separately.



\## 14. Self-Service Password Reset Audit



A successful password reset was performed by Alice Martin.



The corresponding audit events were inspected.



\### Observed Events



| Field | Observed Value |

|---|---|

| Date | December 21, 2026 |

| Displayed time | 14:47:56 |

| Service | Self-service Password Management |

| Category | UserManagement |

| Result | Success |



The following activities were identified:



\- Self-service password reset flow activity progress.

\- Reset password (self-service).



The event details confirmed successful completion of the password reset.



The exact time zone of the displayed audit timestamp was not independently retained.



\### Security Investigation Considerations



An unexpected password reset may require investigation of:



\- The affected identity.

\- Recent authentication events.

\- Authentication method changes.

\- Password reset timing.

\- Subsequent application access.

\- Potential account compromise indicators.



These investigation considerations are recommendations rather than additional tested incident scenarios.



\## 15. Privileged Access Audit



Microsoft Entra PIM resource audit logs were used to reconstruct privileged role activation activities.



\### Observed Scenario



| Parameter | Observed Value |

|---|---|

| Requester | Sarah Laurent |

| Directory role | Groups Administrator |

| Assignment type | Eligible |

| Activation mechanism | Approval-based |

| Maximum activation duration | 1 hour |

| Operation result | Succeeded |



\### Event Timeline



| Time | Observed Event |

|---|---|

| 16:48:33 | Role activation requested |

| 16:48:34 | Approval requested |

| 16:59:45 | Activation approved |

| 16:59:52 | Role activation completed |

| 17:59:45 | Scheduled expiration |



The timeline was reconstructed from PIM resource audit information.



The actual automatic expiration event was not independently verified.



\### Security Analysis



The recorded events demonstrate:



\- Traceability of privileged access requests.

\- Separation between requester and approver.

\- Approval-based privilege activation.

\- Recorded activation justification.

\- Configured activation duration.

\- Successful role assignment activation.



See \[Privileged Access Management](../06-Privileged-Access/).



\## 16. Lifecycle Workflow Monitoring



Lifecycle Workflow execution history was analyzed to verify automated identity management operations.



\### Observed Mover Execution



| Field | Observed Result |

|---|---|

| Workflow | NovaCorp - Mover HR to Finance |

| Date | December 21, 2026 |

| Displayed start time | 19:11 |

| Processed identity | Emma Dubois |

| Processed users | 1 |

| Successful users | 1 |

| Failed users | 0 |

| Executed tasks | 2 |

| Failed tasks | 0 |



The workflow history confirmed successful execution of the two configured tasks.



\### Monitoring Objectives



\- Detect failed lifecycle operations.

\- Identify affected identities.

\- Inspect task-level execution results.

\- Investigate missing access changes.

\- Verify that obsolete permissions are removed.

\- Maintain lifecycle management evidence.



See \[Identity Governance](../07-Identity-Governance/).



\## 17. Access Review Monitoring



The AR-NovaCorp-HR-Access campaign was monitored through its review results and related audit information.



\### Observed Decisions



| Identity | Review Decision |

|---|---|

| Alice Martin | Approved |

| Emma Dubois | Denied |



The campaign entered the Applying status after being stopped.



However, the denied user remained a member of the HR group at the final observation.



A successful membership removal event was not identified.



\### Investigation Outcome



| Control | Result |

|---|---|

| Review decision recorded | Confirmed |

| Automatic result application configured | Confirmed |

| Denied membership removal | Not confirmed |

| Successful removal audit event | Not identified |



This scenario demonstrates the difference between recording an access review decision and verifying its effective remediation.



The exact cause of the incomplete application status was not established.



\## 18. Hybrid Identity Monitoring



Synchronization Service Manager was used to investigate Microsoft Entra Connect Sync operations.



\### Monitored Operations



| Operation | Purpose |

|---|---|

| Full Import | Import directory objects |

| Delta Import | Import incremental changes |

| Full Synchronization | Evaluate synchronization rules across imported objects |

| Delta Synchronization | Process incremental synchronization changes |

| Export | Apply pending directory changes |

| Metaverse Search | Inspect integrated identity attributes |



\### Observed Investigation



The job title of Lucas Moreau was modified in Active Directory.



The updated attribute was not immediately visible in Microsoft Entra ID.



Synchronization operations and Metaverse attributes were inspected.



The updated value was subsequently confirmed in Microsoft Entra ID.



This demonstrated the importance of distinguishing source directory changes, synchronization processing and cloud directory propagation.



See \[Hybrid Identity](../08-Hybrid-Identity/).



\## 19. Identity Security Investigation Methodology



The following methodology summarizes a recommended approach to identity-related security investigations.



```mermaid

flowchart TD

&#x20;   ALERT\["Security Event or Access Failure"]

&#x20;   COLLECT\["Collect Available Evidence"]

&#x20;   IDENTITY\["Identify User and Resource"]

&#x20;   TIMELINE\["Reconstruct Event Timeline"]

&#x20;   AUTH\["Analyze Authentication"]

&#x20;   POLICY\["Analyze Access Policies"]

&#x20;   AUDIT\["Review Administrative Changes"]

&#x20;   CONTEXT\["Evaluate Device and Network Context"]

&#x20;   DECISION{"Suspicious Activity?"}

&#x20;   RESPONSE\["Escalate and Apply Authorized Response"]

&#x20;   NORMAL\["Document Expected Behavior"]

&#x20;   CLOSE\["Record Investigation Outcome"]



&#x20;   ALERT --> COLLECT

&#x20;   COLLECT --> IDENTITY

&#x20;   IDENTITY --> TIMELINE

&#x20;   TIMELINE --> AUTH

&#x20;   AUTH --> POLICY

&#x20;   POLICY --> AUDIT

&#x20;   AUDIT --> CONTEXT

&#x20;   CONTEXT --> DECISION

&#x20;   DECISION -->|Yes| RESPONSE

&#x20;   DECISION -->|No| NORMAL

&#x20;   RESPONSE --> CLOSE

&#x20;   NORMAL --> CLOSE

```



This methodology is a proposed investigation framework based on the laboratory capabilities.



It does not represent a fully deployed SOC incident response workflow.



\## 20. Identity Threat Detection Use Cases



The following detection scenarios were identified as relevant to identity security monitoring.



| Detection Use Case | Potential Data Source |

|---|---|

| Repeated failed authentication | Sign-in Logs |

| Password spraying indicators | Sign-in Logs |

| Unusual geographic authentication | Sign-in Logs |

| Unexpected MFA failures | Authentication Details |

| Conditional Access violations | Sign-in Logs |

| Unauthorized application access | Sign-in Logs |

| Unexpected privileged role activation | PIM Audit Logs |

| Unauthorized group membership changes | Audit Logs |

| Unexpected password reset | Password Management Audit Logs |

| Failed employee offboarding | Lifecycle Workflow History |

| Access review remediation failure | Access Review Results and Audit Logs |

| Identity synchronization failure | Synchronization Service Manager |



These are proposed detection use cases.



Automated detection rules and security alert generation were not implemented.



Individual events require contextual investigation before being classified as malicious.



\## 21. Identity Protection



Microsoft Entra ID Protection concepts were explored to understand risk-based identity security.



| Concept | Description |

|---|---|

| Sign-in risk | Probability that an authentication request is unauthorized |

| User risk | Probability that an identity has been compromised |

| Risk detection | Signal associated with potentially suspicious identity activity |

| Risk-based Conditional Access | Access requirements based on evaluated identity risk |



Potential remediation actions include stronger authentication, secure password changes and access blocking.



Identity Protection was studied conceptually.



Risk detections, risky user remediation and risk-based Conditional Access policies were not practically implemented.



\## 22. Proposed SIEM Integration



A centralized Security Information and Event Management platform could extend the laboratory monitoring capabilities.



\### Recommended Architecture



```mermaid

flowchart LR

&#x20;   SIGNIN\["Entra Sign-in Logs"]

&#x20;   AUDIT\["Entra Audit Logs"]

&#x20;   RISK\["Identity Risk Events"]

&#x20;   ENDPOINT\["Endpoint Security Events"]

&#x20;   SIEM\["Microsoft Sentinel"]

&#x20;   RULES\["Analytics Rules"]

&#x20;   INCIDENT\["Security Incidents"]

&#x20;   SOC\["SOC Investigation"]



&#x20;   SIGNIN --> SIEM

&#x20;   AUDIT --> SIEM

&#x20;   RISK --> SIEM

&#x20;   ENDPOINT --> SIEM

&#x20;   SIEM --> RULES

&#x20;   RULES --> INCIDENT

&#x20;   INCIDENT --> SOC

```



Potential capabilities include:



\- Centralized log collection.

\- Kusto Query Language investigations.

\- Automated detection rules.

\- Identity event correlation.

\- Incident creation.

\- Security dashboards.

\- Automated response workflows.



Microsoft Sentinel, KQL detection rules and automated incident response were not implemented in the laboratory.



This architecture represents a potential future extension.



\## 23. Example IAM Investigation Report



The following report summarizes the observed application access failure involving Thomas Bernard.



\### Investigation Reference



| Field | Value |

|---|---|

| Investigation ID | IAM-INV-001 |

| Category | Application access troubleshooting |

| Affected identity | Thomas Bernard |

| Application | NovaCorp - Application OIDC |

| Observed error | AADSTS50105 |

| Classification | Application assignment failure |



The investigation reference is a documentation identifier, not a Microsoft-generated incident ID.



\### Investigation Findings



Thomas initially had no permanent application assignment.



An eligible PIM group membership was configured to provide temporary Reader access.



After activation, the expected group membership became visible.



However, application authentication remained unsuccessful.



The Enterprise Application assignments were inspected.



The PIM-OIDC-READER group was missing from the application assignments.



\### Remediation



The PIM-OIDC-READER security group was assigned to the Reader application role.



A new authentication attempt was performed.



\### Final Validation



\- Application authentication succeeded.

\- The Reader role claim was observed.

\- Temporary group membership was subsequently deactivated.

\- New application authentication was denied after deactivation.



\### Conclusion



The access failure was associated with missing application assignment rather than incorrect credentials.



The investigation demonstrated the importance of correlating PIM membership, Enterprise Application assignments and token claims.



No malicious activity was established.



\## 24. Validation Summary



| Test ID | Test Scenario | Result |

|---|---|---|

| AUD-01 | Successful sign-in log analysis | Passed |

| AUD-02 | Failed authentication exploration | Completed |

| AUD-03 | Application and resource identification | Passed |

| AUD-04 | Authentication error code analysis | Completed |

| AUD-05 | Conditional Access Report-only analysis | Passed |

| AUD-06 | MFA enforcement investigation | Passed |

| AUD-07 | Device compliance log analysis | Passed |

| AUD-08 | Unmanaged device access investigation | Passed |

| AUD-09 | SSPR audit event verification | Passed |

| AUD-10 | PIM activation audit analysis | Passed |

| AUD-11 | Privileged access timeline reconstruction | Passed |

| AUD-12 | Lifecycle Workflow history analysis | Passed |

| AUD-13 | Access Review decision analysis | Passed |

| AUD-14 | Access Review remediation verification | Incomplete |

| AUD-15 | Hybrid synchronization investigation | Passed |

| AUD-16 | Application assignment troubleshooting | Passed |

| AUD-17 | Automated identity threat detection | Not implemented |

| AUD-18 | Identity Protection practical validation | Not implemented |

| AUD-19 | SIEM integration | Not implemented |



\## 25. Production Security Recommendations



\- Centralize identity security logs.

\- Define appropriate log retention requirements.

\- Restrict access to sensitive audit information.

\- Monitor repeated authentication failures.

\- Investigate unexpected MFA activity.

\- Monitor privileged role assignments.

\- Review administrative policy changes.

\- Detect unauthorized application assignments.

\- Verify employee offboarding operations.

\- Monitor password reset activity.

\- Correlate identity and endpoint security events.

\- Investigate unexpected access review outcomes.

\- Establish incident response procedures.

\- Define escalation and remediation responsibilities.

\- Integrate identity monitoring with SOC operations.

\- Regularly review detection coverage.



These recommendations describe production security practices rather than additional completed laboratory implementations.



\## 26. Laboratory Limitations



\- Monitoring was performed through native Microsoft administration interfaces.

\- No centralized SIEM platform was deployed.

\- Microsoft Sentinel was not implemented.

\- KQL detection rules were not implemented.

\- Automated security alerts were not configured.

\- Identity Protection risk-based policies were not implemented.

\- No malicious authentication campaign was conducted.

\- Complete failed authentication event records were not retained.

\- Detailed PIM group audit validation was not completed.

\- Automatic Access Review remediation was not confirmed.

\- Long-term log retention and archival were not implemented.

\- Automated incident response was not implemented.

\- No complete production SOC environment was deployed.



\## 27. Related Modules



\- \[Authentication and Access Security](../03-Authentication/)

\- \[SSO and Identity Federation](../04-SSO-Federation/)

\- \[Role-Based Access Control](../05-RBAC/)

\- \[Privileged Access Management](../06-Privileged-Access/)

\- \[Identity Governance](../07-Identity-Governance/)

\- \[Hybrid Identity](../08-Hybrid-Identity/)

\- \[Device Management](../09-Device-Management/)

\- \[Test Results](../13-Test-Results/)



\## 28. Skills Demonstrated



\- IAM Security Monitoring

\- Microsoft Entra Sign-in Log Analysis

\- Microsoft Entra Audit Log Analysis

\- Authentication Troubleshooting

\- Authentication Error Code Analysis

\- Conditional Access Investigation

\- MFA Monitoring

\- Device-Based Access Investigation

\- Privileged Access Auditing

\- Password Reset Auditing

\- Identity Lifecycle Monitoring

\- Access Certification Monitoring

\- Hybrid Synchronization Troubleshooting

\- Event Timeline Reconstruction

\- Identity Security Investigation

\- Security Evidence Analysis

\- SOC Investigation Fundamentals

\- Identity Threat Detection Fundamentals



