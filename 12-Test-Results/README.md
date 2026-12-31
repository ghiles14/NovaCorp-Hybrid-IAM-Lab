# Security Validation and Test Results

## 1. Overview

This report consolidates the documented functional and security validation of the NovaCorp Hybrid IAM academic laboratory. It covers cloud identity, authentication, federation, authorization, privileged access, governance, hybrid synchronization, endpoint management and audit analysis.

## 2. Testing methodology

The laboratory combined configuration inspection, positive and negative access tests, workflow execution history, sign-in and audit analysis, directory diagnostics and application runtime inspection. Expected access denial is a successful security outcome. Configuration completion alone does not establish end-to-end enforcement.

The individual module test tables are the reference inventory. Their identifiers, scenarios and reported outcomes are retained below. Historical observations and qualified outcomes are distinguished from unqualified successes. The report is not an independent retest or production certification.

## 3. Laboratory environment

- Microsoft Entra ID, Microsoft Intune and Microsoft 365 test tenant.
- Windows Server 2022 Active Directory and Microsoft Entra Connect Sync.
- Windows 11 VirtualBox client.
- Local OIDC SPA using MSAL.js, Vite and Microsoft Graph delegated access.
- Fictitious NovaCorp identities and departmental groups.

See [Architecture](../01-Architecture/) and [OIDC application source and runtime evidence](../11-OIDC-Application/).

## 4. Validation criteria and coverage

The following editorial categories summarize the original status labels without changing the detailed inventory.

| Category | Entries | Interpretation |
|---|---:|---|
| Validated | 113 | Passed, validated, confirmed or expected denial/block; includes explicitly qualified Passed labels. |
| Completed activity | 4 | Configuration, inspection or investigation completed; not necessarily end-to-end validation. |
| Qualified / observed | 12 | Partial, historical, observed or otherwise qualified result. |
| Not validated / achieved | 10 | Not tested, not validated or expected outcome not achieved. |
| Not implemented | 9 | Capability not implemented. |
| Outside scope | 3 | Removed from final implementation scope. |
| **Total** | **151** | Documented entries, not independent test executions. |

No overall security effectiveness or pass-rate percentage is inferred: some entries overlap, some are configuration activities, and not every result has retained screenshot evidence.

## 5. Detailed test inventory

### Identity Management

[Module documentation and evidence](../02-Identity-Management/)

| Test ID | Test scenario | Reported result |
|---|---|---|
| IDM-01 | Cloud identity creation | Passed |
| IDM-02 | Static security group creation | Passed |
| IDM-03 | Static group membership assignment | Passed |
| IDM-04 | Dynamic security group creation | Passed |
| IDM-05 | Attribute-based membership evaluation | Passed |
| IDM-06 | Department change and dynamic membership update | Passed |

### Authentication

[Module documentation and evidence](../03-Authentication/)

| Test ID | Test scenario | Reported result |
|---|---|---|
| AUTH-01 | Microsoft Authenticator registration | Passed |
| AUTH-02 | Number Matching challenge | Passed |
| AUTH-03 | Conditional Access MFA enforcement | Passed |
| AUTH-04 | SSPR for authorized user | Passed |
| AUTH-05 | SSPR for unauthorized user | Denied as expected |
| AUTH-06 | SSPR audit event verification | Passed |
| AUTH-07 | Report-only policy evaluation | Passed |
| AUTH-08 | What If simulation for France | Passed |
| AUTH-09 | What If simulation for Germany | Passed |
| AUTH-10 | Actual geographic access blocking | Not tested |
| AUTH-11 | Passwordless authentication | Partially explored |
| AUTH-12 | Compliant device access | Passed |
| AUTH-13 | Unmanaged device access | Blocked as expected |

### SSO Federation

[Module documentation and evidence](../04-SSO-Federation/)

| Test ID | Test scenario | Reported result |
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

### RBAC

[Module documentation and evidence](../05-RBAC/)

| Test ID | Test scenario | Reported result |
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

### Privileged Access

[Module documentation and evidence](../06-Privileged-Access/)

| Test ID | Test scenario | Reported result |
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

### Identity Governance

[Module documentation and evidence](../07-Identity-Governance/)

| Test ID | Test scenario | Reported result |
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

### Hybrid Identity

[Module documentation and evidence](../08-Hybrid-Identity/)

| Test ID | Test scenario | Reported result |
|---|---|---|
| HYB-01 | Windows Server deployment | Passed |
| HYB-02 | Active Directory forest creation | Passed |
| HYB-03 | Domain controller health validation | Passed with initial warnings |
| HYB-04 | Active Directory DNS validation | Passed |
| HYB-05 | Organizational Unit creation | Passed |
| HYB-06 | Active Directory user creation | Passed |
| HYB-07 | Departmental security groups | Passed |
| HYB-08 | Alternate UPN suffix configuration | Passed |
| HYB-09 | Microsoft Entra Connect installation | Passed |
| HYB-10 | Staging Mode validation | Passed |
| HYB-11 | Initial user synchronization | Passed |
| HYB-12 | Initial group synchronization | Passed |
| HYB-13 | Group membership synchronization | Passed |
| HYB-14 | Cloud authentication using AD credentials | Passed |
| HYB-15 | Password Hash Synchronization | Passed |
| HYB-16 | Automatic attribute synchronization | Passed |
| HYB-17 | Account disablement synchronization | Passed |
| HYB-18 | Hybrid group-based RBAC | Passed |
| HYB-19 | Unauthorized hybrid application access | Denied as expected |
| HYB-20 | Password Writeback configuration | Passed |
| HYB-21 | Hybrid Self-Service Password Reset | Passed |
| HYB-22 | On-premises validation of cloud-reset password | Passed |
| HYB-23 | Hybrid departmental transfer | Not tested |
| HYB-24 | Seamless SSO | Not implemented |
| HYB-25 | Multi-domain-controller replication | Not tested |

### Device Management

[Module documentation and evidence](../09-Device-Management/)

| Test ID | Test scenario | Reported result |
|---|---|---|
| DEV-01 | Windows 11 deployment | Passed |
| DEV-02 | Entra registration | Previously tested; historical observation |
| DEV-03 | MDM enrollment configuration | Passed |
| DEV-04 | Intune enrollment | Passed |
| DEV-05 | Compliance policy creation | Passed |
| DEV-06 | Device compliance evaluation | Passed; historical report |
| DEV-07 | Report-only evaluation | Previously tested; no dedicated capture |
| DEV-08 | Compliant device access | CA006 success; access reported |
| DEV-09 | Unmanaged device access | Denial confirmed; unmanaged state not independently shown |
| DEV-10 | Re-enrollment troubleshooting | Previously tested; root cause unconfirmed |
| DEV-11 | Entra Join | Passed |
| DEV-12 | Organizational Windows sign-in | Previously tested |
| DEV-13 | PRT availability | Confirmed |
| DEV-14 | Intune management after Entra Join | Passed |
| DEV-15 | Conditional Access after Entra Join | Passed |
| DEV-16 | Configuration profile enforcement | Not validated |
| DEV-17 | Virtual TPM readiness | Historical observation; no dedicated capture |
| DEV-18 | Disk encryption policy configuration | Outside final implementation scope |
| DEV-19 | Successful disk encryption | Not validated; outside final scope |
| DEV-20 | Recovery key escrow | Not validated; outside final scope |
| DEV-21 | Hybrid Entra Join | Not implemented |

### Audit Monitoring

[Module documentation and evidence](../10-Audit-Monitoring/)

| Test ID | Test scenario | Reported result |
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
| AUD-14 | Access Review remediation verification | Partially validated |
| AUD-15 | Hybrid synchronization investigation | Passed |
| AUD-16 | Application assignment troubleshooting | Passed |
| AUD-17 | Automated identity threat detection | Not implemented |
| AUD-18 | Identity Protection practical validation | Not implemented |
| AUD-19 | SIEM integration | Not implemented |

## 6. End-to-end security scenarios

| Scenario | Observed outcome | Reference |
|---|---|---|
| Unauthorized application access | Thomas denied with AADSTS50105; assignment required | [SSO](../04-SSO-Federation/), [RBAC](../05-RBAC/) |
| Temporary application access | Thomas obtained Reader access after PIM activation; new authentication denied after manual deactivation | [PAM](../06-Privileged-Access/) |
| Privileged least privilege | Sarah could administer groups but not create users, reset passwords or administer Conditional Access | [PAM](../06-Privileged-Access/) |
| MFA enforcement | Password and mobile app notification succeeded; CA001 succeeded on December 30 | [Authentication](../03-Authentication/), [Audit](../10-Audit-Monitoring/) |
| Employee mobility | Emma's Mover workflow completed two tasks; FIN membership observed | [Governance](../07-Identity-Governance/) |
| Employee departure | Leaver completed three tasks; account disabled and assigned FIN membership removed; dynamic membership remained | [Governance](../07-Identity-Governance/) |
| Hybrid password management | Lucas's cloud password reset succeeded and on-premises credential validation returned True | [Hybrid identity](../08-Hybrid-Identity/) |
| Device-based access | CA006 succeeded for a compliant managed joined device; a separate sign-in was denied with AADSTS53000 | [Device management](../09-Device-Management/) |

The negative device test confirms noncompliance denial; unmanaged status is not independently visible in the retained negative-test evidence.

## 7. Security findings

- Application assignment is required in addition to eligible or active PIM membership.
- Previously issued role information can persist in an existing session after membership revocation. Client-side interface restrictions are not a server-side security boundary.
- Directory synchronization and group membership propagation introduce delays.
- Automatic directory role activation expiry was evidenced; automatic active PIM group membership expiry was not tested. Eligibility expiry is a distinct event.
- Access Review decisions and campaign application were recorded, but Emma had already been manually removed from HR. Automatic denied-membership removal was not independently validated.
- Dynamic group membership remained after the Leaver workflow. A rule that also evaluates account enablement is a potential improvement, not a deployed control.
- The Leaver used a hire-date-based laboratory trigger, not a validated production departure-date trigger. Teams membership removal was not independently established.
- Hybrid password resets must satisfy applicable on-premises password policy.
- Device registration, join, management and compliance are separate signals. The exact initial enrollment issue was not established.
- CA006 targets Alice and Office 365, with Android, iOS, macOS and Linux excluded; it is not strictly Windows-only.
- Geographic access blocking was simulated, not enforced in a live negative test.

## 8. Implementation coverage

| Domain | Assessment |
|---|---|
| Cloud identity, MFA, SSPR | Validated within documented scenarios |
| Conditional Access | MFA and device compliance enforcement validated; geographic blocking simulated |
| SAML | Identity provider exchange demonstrated; final service provider session not validated |
| OIDC/OAuth 2.0 and PKCE | Runtime flow and delegated Graph access demonstrated |
| RBAC | Application assignment and client-side role behavior demonstrated; no backend enforcement |
| PIM | Directory roles and group access demonstrated; automatic active group expiry untested |
| Lifecycle Workflows | Joiner, Mover and Leaver execution demonstrated with limitations |
| Access Reviews | Decisions and campaign application demonstrated; automatic removal unverified |
| Hybrid identity | Synchronization, PHS and password writeback demonstrated |
| Intune | Enrollment, join, compliance and device-based access demonstrated |
| Audit | Manual investigation and log analysis demonstrated |
| Disk encryption | Outside final implementation scope |
| SIEM and automated detection | Not implemented |

## 9. Laboratory limitations

This is a small academic environment, not a production deployment. Some results are historical or lack dedicated retained evidence. SAML service provider acceptance, phishing-resistant authentication, token refresh, immediate existing-session termination, production departure triggers, hybrid departmental transfer, multi-controller replication and individual compliance failure scenarios were not fully validated. Hybrid Entra Join, Entitlement Management, external HR integration, server-side authorization and SIEM integration were not implemented. Secure Boot was not enforced; disk encryption was removed from the final scope.

## 10. Production recommendations

- Complete SAML service provider validation and deploy phishing-resistant authentication.
- Implement resource-side token validation and authorization, and verify session revocation.
- Test automatic PIM group activation expiry and review privileged access regularly.
- Validate automatic Access Review remediation with an actual retained membership.
- Use authoritative HR departure attributes and verify static, dynamic and Teams access removal.
- Deploy redundant directory infrastructure and dedicated synchronization infrastructure.
- Expand endpoint compliance testing, encryption and recovery validation as a separate future scope.
- Integrate risk-based policies, centralized monitoring, alerting and detection rules.

These are recommendations, not completed laboratory features.

## 11. Final assessment

The NovaCorp Hybrid IAM laboratory demonstrates the integration of identity, authentication, application access, privileged access, governance, hybrid directories and managed endpoint access. The positive and negative scenarios establish specific control behavior within the tested environment, while the limitations identify remaining validation and implementation work.

The OIDC application source is included in the repository with placeholder tenant and client configuration. Its local runtime demonstration and build are documented separately. The project is academic and does not constitute a production security certification.

## 12. Evidence references

- [01-Architecture](../01-Architecture/)
- [02-Identity-Management](../02-Identity-Management/)
- [03-Authentication](../03-Authentication/)
- [04-SSO-Federation](../04-SSO-Federation/)
- [05-RBAC](../05-RBAC/)
- [06-Privileged-Access](../06-Privileged-Access/)
- [07-Identity-Governance](../07-Identity-Governance/)
- [08-Hybrid-Identity](../08-Hybrid-Identity/)
- [09-Device-Management](../09-Device-Management/)
- [10-Audit-Monitoring](../10-Audit-Monitoring/)
- [11-OIDC-Application](../11-OIDC-Application/)

Evidence is maintained in the relevant module rather than duplicated here. Sensitive credentials, tokens, recovery keys and tenant-specific identifiers must not be published. Retained evidence does not cover every inventory entry.
