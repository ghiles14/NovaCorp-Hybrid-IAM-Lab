# NovaCorp-Hybrid-IAM-Lab

Enterprise Hybrid IAM Lab using Microsoft Entra ID, Active Directory, Intune, PIM, Identity Governance, SAML, OAuth 2.0 and OpenID Connect.

# NovaCorp — Hybrid Identity \& Access Management Lab



!\[Microsoft Entra ID](https://img.shields.io/badge/Microsoft-EntSra\_ID-0078D4)

!\[Active Directory](https://img.shields.io/badge/Active\_Directory-Windows\_Server-0078D4)

!\[Intune](https://img.shields.io/badge/Microsoft-Intune-0078D4)

!\[PowerShell](https://img.shields.io/badge/PowerShell-Automation-5391FE)

!\[JavaScript](https://img.shields.io/badge/JavaScript-OIDC-F7DF1E)

!\[Security](https://img.shields.io/badge/Security-Zero\_Trust-228B22)



\## 1. Project Overview



NovaCorp is a simulated enterprise environment designed to implement and evaluate a hybrid Identity and Access Management (IAM) architecture using Microsoft Entra ID, Active Directory and Microsoft Intune.



This project was developed as an academic cybersecurity project based on a topic proposed by Devoteam contributors and extended through hands-on laboratory scenarios.



The project focuses on identity security, access governance, privileged access management, authentication, hybrid identity and Zero Trust principles.



\## 2. Project Objectives



\- Centralize identity and access management.

\- Implement secure authentication mechanisms.

\- Enforce role-based access control and least privilege.

\- Automate identity lifecycle management.

\- Implement temporary privileged access.

\- Integrate cloud and on-premises identities.

\- Enforce device-based access policies.

\- Monitor and investigate identity-related security events.



\## 3. Architecture



The laboratory combines an on-premises Active Directory infrastructure with Microsoft cloud identity and security services.



```mermaid

flowchart TD

\&#x20;   AD\\\["Active Directory - AD DS / DNS"]

\&#x20;   SYNC\\\["Microsoft Entra Connect Sync"]

\&#x20;   ENTRA\\\["Microsoft Entra ID"]



\&#x20;   AD -->|Identity Sync and PHS| SYNC

\&#x20;   SYNC --> ENTRA

\&#x20;   ENTRA -->|Password Writeback| SYNC

\&#x20;   SYNC --> AD



\&#x20;   ENTRA --> AUTH\\\["MFA / SSPR / Conditional Access"]

\&#x20;   ENTRA --> IGA\\\["Lifecycle Workflows / Access Reviews"]

\&#x20;   ENTRA --> PIM\\\["Privileged Identity Management"]

\&#x20;   ENTRA --> RBAC\\\["Groups / App Roles"]

\&#x20;   ENTRA --> LOGS\\\["Sign-in and Audit Logs"]



\&#x20;   RBAC --> OIDC\\\["OIDC Application"]

\&#x20;   ENTRA --> SAML\\\["SAML Integration"]



\&#x20;   INTUNE\\\["Microsoft Intune"] -->|Device Compliance| ENTRA

\&#x20;   PC\\\["Windows 11 Endpoint"] --> INTUNE

\&#x20;   AUTH --> M365\\\["Microsoft 365"]

```



\## 4. Enterprise Organization



NovaCorp is organized into four business departments.



| Department | Cloud Group | Active Directory Group |

|---|---|---|

| Human Resources | HR | AD-HR |

| Finance | FIN | AD-Finance |

| Information Technology | IT | AD-IT |

| Management | MGT | AD-Management |



All laboratory users and business scenarios are fictional.



\## 5. Implemented Features



\### Identity Management



\- Cloud and on-premises identity administration.

\- Static and dynamic security groups.

\- Attribute-based group membership.

\- Microsoft Graph PowerShell administration.



\### Authentication and Access Security



\- Multi-Factor Authentication (MFA).

\- Microsoft Authenticator and Number Matching.

\- Self-Service Password Reset (SSPR).

\- Conditional Access policies.

\- Named Locations and geographic restrictions.

\- Report-only mode and What If analysis.



\### Identity Federation and Single Sign-On



\- SAML 2.0 enterprise application configuration.

\- SAML assertion analysis.

\- Custom OpenID Connect web application.

\- OAuth 2.0 Authorization Code Flow with PKCE.

\- JWT claims analysis.

\- Microsoft Graph API integration.



\### Role-Based Access Control



\- Application roles: Reader, Manager and Admin.

\- Group-based application assignments.

\- Role claims processing.

\- Authorized and unauthorized access testing.



\### Privileged Access Management



\- Microsoft Entra PIM for directory roles.

\- Microsoft Entra PIM for Groups.

\- Eligible and active assignments.

\- Just-in-Time access.

\- Time-limited privilege activation.

\- Approval workflows and justification.

\- Privilege revocation testing.



\### Identity Governance and Administration



\- Joiner, Mover and Leaver lifecycle workflows.

\- Automated account and group membership management.

\- Scheduled workflow execution.

\- Access review campaigns.

\- Access recertification decisions.



\### Hybrid Identity



\- Windows Server 2022 and Active Directory Domain Services.

\- DNS and organizational unit management.

\- Microsoft Entra Connect Sync.

\- Organizational unit filtering.

\- Staging Mode and synchronization monitoring.

\- Password Hash Synchronization (PHS).

\- Password Writeback.

\- Hybrid identity authentication and access testing.



\### Device Management and Zero Trust



\- Microsoft Entra Registered devices.

\- Microsoft Entra Joined devices.

\- Microsoft Intune MDM enrollment.

\- Windows device compliance policies.

\- Device-based Conditional Access.

\- Configuration profile experimentation.

\- BitLocker policy configuration.



\### Audit and Security Monitoring



\- Sign-in Logs and Audit Logs.

\- Authentication and authorization failure analysis.

\- Conditional Access troubleshooting.

\- PIM audit analysis.

\- Lifecycle workflow execution monitoring.

\- Identity synchronization troubleshooting.



\## 6. Repository Structure



| Directory | Description |

|---|---|

| \[01-Architecture](01-Architecture/) | Architecture and technical diagrams |

| \[02-Identity-Management](02-Identity-Management/) | Users, groups and identity administration |

| \[03-Authentication](03-Authentication/) | MFA, SSPR and Conditional Access |

| \[04-SSO-Federation](04-SSO-Federation/) | SAML, OIDC and OAuth 2.0 |

| \[05-RBAC](05-RBAC/) | Application roles and authorization |

| \[06-Privileged-Access](06-Privileged-Access/) | PIM and temporary privileged access |

| \[07-Identity-Governance](07-Identity-Governance/) | JML workflows and Access Reviews |

| \[08-Hybrid-Identity](08-Hybrid-Identity/) | Active Directory and Entra Connect |

| \[09-Device-Management](09-Device-Management/) | Intune and device compliance |

| \[10-Audit-Monitoring](10-Audit-Monitoring/) | Security logs and troubleshooting |

| \[11-Scripts](11-Scripts/) | PowerShell and Microsoft Graph scripts |

| \[12-OIDC-Application](12-OIDC-Application/) | Custom OIDC application source code |

| \[13-Test-Results](13-Test-Results/) | Security validation and test scenarios |



\## 7. Security Validation



| Test Scenario | Result |

|---|---|

| MFA authentication | Passed |

| Authorized SSPR | Passed |

| Unauthorized SSPR | Access denied as expected |

| OIDC authentication | Passed |

| Microsoft Graph API access | Passed |

| Application role assignment | Passed |

| Unauthorized application access | Access denied as expected |

| PIM privilege activation | Passed |

| PIM approval workflow | Passed |

| Manual privilege deactivation | Passed |

| Temporary application access through PIM | Passed |

| Joiner, Mover and Leaver workflows | Passed |

| Active Directory identity synchronization | Passed |

| Password Hash Synchronization | Passed |

| Password Writeback | Passed |

| Entra Registered device | Passed |

| Entra Joined device | Passed |

| Intune MDM enrollment | Passed |

| Compliant device access | Passed |

| Unmanaged device access | Blocked as expected |

| SAML end-to-end authentication | Partially validated |

| Access Reviews automatic revocation | Not yet confirmed |

| BitLocker encryption | Partially implemented |



\## 8. Technology Stack



| Category | Technologies |

|---|---|

| Identity Provider | Microsoft Entra ID |

| Directory Services | Active Directory Domain Services |

| Identity Governance | Microsoft Entra ID Governance |

| Privileged Access | Microsoft Entra PIM |

| Hybrid Identity | Microsoft Entra Connect Sync |

| Endpoint Management | Microsoft Intune |

| Authentication | MFA, SSPR, SSO |

| Federation Protocols | SAML 2.0, OpenID Connect |

| Authorization | OAuth 2.0, PKCE, RBAC |

| Automation | PowerShell, Microsoft Graph |

| Application Development | JavaScript, MSAL.js, Node.js, Vite |

| Operating Systems | Windows Server 2022, Windows 11 |

| Virtualization | Oracle VirtualBox |



\## 9. Laboratory Limitations



This project is an educational laboratory, not a production-ready deployment.



\- SAML assertion issuance was observed, but the final service provider session was not validated.

\- Application role enforcement is demonstrated on the frontend and requires server-side authorization in production.

\- PIM manual deactivation was tested, but automatic expiration was not independently verified.

\- Access review decisions were recorded, but automatic access removal remains unconfirmed.

\- BitLocker encryption was not completed due to conflicting recovery settings.

\- Entra Connect was installed on the domain controller due to laboratory resource constraints.

\- Identity Protection, SCIM and Microsoft Sentinel were not implemented.



\## 10. Security and Privacy



This repository is intended for educational and portfolio purposes.



Credentials, authentication tokens, recovery keys, personal information and sensitive tenant configuration must not be published.



All documentation and screenshots must be sanitized before public release.



\## 11. Academic Context



Academic cybersecurity project based on a topic proposed by Devoteam contributors.



The NovaCorp environment is fictional and does not represent a production infrastructure or a professional engagement with Devoteam.



\## 12. Documentation Status



The laboratory has been implemented through multiple hands-on scenarios. Detailed technical documentation, source code and test evidence are being progressively added to this repository.

S

