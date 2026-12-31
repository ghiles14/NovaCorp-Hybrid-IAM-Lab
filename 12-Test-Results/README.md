# Security Validation and Test Results



## 1. Overview



This document summarizes the functional and security validation performed throughout the NovaCorp Hybrid IAM laboratory.



The objective is to demonstrate the effectiveness of the implemented identity and access management controls through positive tests, negative tests and technical investigations.



## 2. Validation Methodology



The laboratory validation approach includes:



- Functional testing.

- Positive access testing.

- Negative access testing.

- Authentication validation.

- Authorization validation.

- Identity lifecycle testing.

- Security policy evaluation.

- Audit log analysis.

- Troubleshooting.

- Configuration verification.



## 3. Test Status Definitions



| Status | Description |
|---|---|
| Passed | Expected behavior successfully observed |
| Confirmed | Successful execution confirmed during laboratory testing |
| Partial | Configuration or testing completed with incomplete validation |
| Explored | Functionality studied without complete practical validation |
| Not tested | Practical validation was not performed |
| Not implemented | Functionality was outside the completed implementation |



An expected access denial is considered a successful security test when the configured security control correctly prevents unauthorized access.



## 4. Identity Management



| Test ID | Test Scenario | Result |
|---|---|---|
| IDM-01 | Cloud user creation | Passed |
| IDM-02 | User attribute configuration | Passed |
| IDM-03 | Departmental security group creation | Passed |
| IDM-04 | Static group membership | Passed |
| IDM-05 | Dynamic security group creation | Passed |
| IDM-06 | Attribute-based group membership | Passed |
| IDM-07 | Department change and dynamic membership evaluation | Passed |



Details: [Identity Management](../02-Identity-Management/)



## 5. Authentication and Access Security



| Test ID | Test Scenario | Result |
|---|---|---|
| AUTH-01 | Microsoft Authenticator registration | Passed |
| AUTH-02 | MFA authentication challenge | Passed |
| AUTH-03 | Number matching | Passed |
| AUTH-04 | Conditional Access MFA policy | Passed |
| AUTH-05 | Conditional Access Report-only evaluation | Passed |
| AUTH-06 | Named location configuration | Passed |
| AUTH-07 | Geographic access policy What If simulation | Passed |
| AUTH-08 | Actual geographic access blocking | Not tested |
| AUTH-09 | Self-Service Password Reset | Passed |
| AUTH-10 | SSPR restriction for an excluded user | Passed |
| AUTH-11 | SSPR audit event verification | Passed |
| AUTH-12 | Authentication strengths | Partial |
| AUTH-13 | Phishing-resistant authentication | Not validated |



Details: [Authentication and Access Security](../03-Authentication/)



## 6. SSO and Identity Federation



| Test ID | Test Scenario | Result |
|---|---|---|
| SSO-01 | SAML Enterprise Application configuration | Passed |
| SSO-02 | SAML identity provider authentication | Passed |
| SSO-03 | SAML response generation | Passed |
| SSO-04 | SAML assertion inspection | Passed |
| SSO-05 | Final SAML service provider session | Partial |
| SSO-06 | OIDC application registration | Passed |
| SSO-07 | MSAL.js integration | Passed |
| SSO-08 | Authorization Code Flow | Passed |
| SSO-09 | PKCE S256 challenge verification | Passed |
| SSO-10 | ID token claims inspection | Passed |
| SSO-11 | Microsoft Graph delegated access | Passed |
| SSO-12 | Application logout | Confirmed |



Details: [SSO and Identity Federation](../04-SSO-Federation/)



## 7. Role-Based Access Control



| Test ID | Test Scenario | Result |
|---|---|---|
| RBAC-01 | Application role creation | Passed |
| RBAC-02 | Group-based application assignment | Passed |
| RBAC-03 | Reader role authorization | Passed |
| RBAC-04 | Manager role authorization | Passed |
| RBAC-05 | Admin role authorization | Passed |
| RBAC-06 | Unauthorized application access | Denied as expected |
| RBAC-07 | Role claim inspection | Passed |
| RBAC-08 | Role-based interface restrictions | Passed |
| RBAC-09 | Hybrid group-based authorization | Passed |
| RBAC-10 | Server-side authorization enforcement | Not implemented |



The application demonstrates client-side RBAC behavior.



Client-side interface restrictions are not a substitute for server-side authorization.



Details: [Role-Based Access Control](../05-RBAC/)



## 8. Privileged Access Management



| Test ID | Test Scenario | Result |
|---|---|---|
| PAM-01 | Eligible directory role assignment | Passed |
| PAM-02 | Just-in-Time role activation | Passed |
| PAM-03 | Activation justification | Passed |
| PAM-04 | Groups Administrator permissions | Passed |
| PAM-05 | Unauthorized user administration | Denied as expected |
| PAM-06 | Unauthorized Conditional Access administration | Denied as expected |
| PAM-07 | Approval-based role activation | Passed |
| PAM-08 | Manual role deactivation | Passed |
| PAM-09 | Privileged role audit analysis | Passed |
| PAM-10 | Eligible PIM group membership | Passed |
| PAM-11 | Temporary application access | Passed |
| PAM-12 | Temporary Reader role claim | Passed |
| PAM-13 | Manual group membership deactivation | Passed |
| PAM-14 | New application access after deactivation | Denied as expected |
| PAM-15 | Immediate existing session termination | Not validated |
| PAM-16 | Automatic directory role activation expiration | Passed |
| PAM-17 | PIM for Azure resources | Not implemented |



Details: [Privileged Access Management](../06-Privileged-Access/)



## 9. Identity Governance



| Test ID | Test Scenario | Result |
|---|---|---|
| IGA-01 | Entra ID Governance configuration | Passed |
| IGA-02 | Scheduled Lifecycle Workflows | Passed |
| IGA-03 | Joiner workflow execution | Confirmed |
| IGA-04 | Mover workflow execution | Passed |
| IGA-05 | Automated departmental membership changes | Passed |
| IGA-06 | Leaver workflow execution | Confirmed |
| IGA-07 | Workflow history analysis | Passed |
| IGA-08 | Access Review creation | Passed |
| IGA-09 | Access approval decision | Passed |
| IGA-10 | Access denial decision | Passed |
| IGA-11 | Automatic Access Review remediation | Not independently validated |
| IGA-12 | Entitlement Management | Not implemented |
| IGA-13 | External HR system integration | Not implemented |



Details: [Identity Governance](../07-Identity-Governance/)



## 10. Hybrid Identity



| Test ID | Test Scenario | Result |
|---|---|---|
| HYB-01 | Windows Server 2022 deployment | Passed |
| HYB-02 | Active Directory forest deployment | Passed |
| HYB-03 | Domain controller health validation | Passed with initial warnings |
| HYB-04 | DNS validation | Passed |
| HYB-05 | Organizational Unit creation | Passed |
| HYB-06 | Active Directory user creation | Passed |
| HYB-07 | Active Directory security group creation | Passed |
| HYB-08 | Alternate UPN suffix configuration | Passed |
| HYB-09 | Microsoft Entra Connect installation | Passed |
| HYB-10 | Staging Mode validation | Passed |
| HYB-11 | User synchronization | Passed |
| HYB-12 | Group synchronization | Passed |
| HYB-13 | Group membership synchronization | Passed |
| HYB-14 | Cloud authentication using AD credentials | Passed |
| HYB-15 | Password Hash Synchronization | Passed |
| HYB-16 | Automatic attribute synchronization | Passed |
| HYB-17 | Account disablement synchronization | Passed |
| HYB-18 | Hybrid application authorization | Passed |
| HYB-19 | Password Writeback configuration | Passed |
| HYB-20 | Hybrid Self-Service Password Reset | Passed |
| HYB-21 | On-premises validation of cloud-reset password | Passed |
| HYB-22 | Hybrid departmental transfer | Not tested |
| HYB-23 | Seamless SSO | Not implemented |
| HYB-24 | Multi-domain-controller replication | Not tested |



Details: [Hybrid Identity](../08-Hybrid-Identity/)



## 11. Device Management and Endpoint Security



| Test ID | Test Scenario | Result |
|---|---|---|
| DEV-01 | Windows 11 deployment | Passed |
| DEV-02 | Microsoft Entra Registered | Passed |
| DEV-03 | Microsoft Intune enrollment | Passed |
| DEV-04 | Windows compliance policy | Passed |
| DEV-05 | Device compliance evaluation | Passed |
| DEV-06 | Conditional Access Report-only evaluation | Passed |
| DEV-07 | Compliant device application access | Granted as expected |
| DEV-08 | Unmanaged device application access | Denied as expected |
| DEV-09 | Device re-enrollment troubleshooting | Passed |
| DEV-10 | Microsoft Entra Joined | Passed |
| DEV-11 | Primary Refresh Token availability | Confirmed |
| DEV-12 | Intune management after Entra Join | Passed |
| DEV-13 | Conditional Access after Entra Join | Passed |
| DEV-14 | Configuration profiles | Explored |
| DEV-15 | Virtual TPM readiness | Passed |
| DEV-16 | Secure Boot activation | Not achieved |
| DEV-17 | BitLocker policy configuration | Outside final scope |
| DEV-18 | Successful disk encryption | Outside final scope |
| DEV-19 | Recovery key escrow | Outside final scope |
| DEV-20 | Hybrid Microsoft Entra Join | Not implemented |



Details: [Device Management](../09-Device-Management/)



## 12. Audit and Security Monitoring



| Test ID | Test Scenario | Result |
|---|---|---|
| AUD-01 | Successful sign-in log analysis | Passed |
| AUD-02 | Failed authentication investigation | Confirmed |
| AUD-03 | Authentication error code analysis | Explored |
| AUD-04 | Conditional Access result analysis | Passed |
| AUD-05 | Device compliance investigation | Passed |
| AUD-06 | Password reset audit analysis | Passed |
| AUD-07 | PIM activation audit analysis | Passed |
| AUD-08 | Privileged access timeline reconstruction | Passed |
| AUD-09 | Lifecycle Workflow monitoring | Passed |
| AUD-10 | Access Review decision monitoring | Passed |
| AUD-11 | Access Review remediation investigation | Passed |
| AUD-12 | Hybrid synchronization troubleshooting | Passed |
| AUD-13 | Application assignment investigation | Passed |
| AUD-14 | Identity Protection | Explored |
| AUD-15 | Automated security alerts | Not implemented |
| AUD-16 | Microsoft Sentinel integration | Not implemented |
| AUD-17 | KQL detection rules | Not implemented |



Details: [Audit and Monitoring](../10-Audit-Monitoring/)



## 13. Key Security Validation Scenarios



### Scenario 1 - Unauthorized Application Access



| Parameter | Description |
|---|---|
| Security control | Application assignment and RBAC |
| Test identity | Thomas Bernard |
| Initial condition | No permanent application assignment |
| Expected result | Application access denied |
| Observed result | AADSTS50105 |
| Conclusion | Passed |



### Scenario 2 - Just-in-Time Application Access



| Parameter | Description |
|---|---|
| Security control | PIM for Groups |
| Test identity | Thomas Bernard |
| Initial condition | Eligible group membership |
| Action | Request and approve temporary membership |
| Expected result | Temporary Reader access |
| Observed result | Successful authentication and Reader role claim |
| Conclusion | Passed |



### Scenario 3 - Privileged Least Privilege



| Parameter | Description |
|---|---|
| Security control | PIM for Microsoft Entra roles |
| Test identity | Sarah Laurent |
| Activated role | Groups Administrator |
| Authorized operation | Group administration |
| Unauthorized operations | User administration and Conditional Access administration |
| Observed result | Authorized operations succeeded and unauthorized operations were denied |
| Conclusion | Passed |



### Scenario 4 - Automated Employee Mobility



| Parameter | Description |
|---|---|
| Security control | Lifecycle Workflows |
| Test identity | Emma Dubois |
| Initial department | HR |
| Destination department | Finance |
| Expected result | Remove HR membership and add FIN membership |
| Observed result | One successful user and two successful workflow tasks |
| Conclusion | Passed |



### Scenario 5 - Hybrid Password Management



| Parameter | Description |
|---|---|
| Security control | SSPR and Password Writeback |
| Test identity | Lucas Moreau |
| Identity source | On-premises Active Directory |
| Action | Reset password through Microsoft Entra ID |
| Expected result | New password accepted by Active Directory |
| Observed result | Directory credential validation returned True |
| Conclusion | Passed |



### Scenario 6 - Device-Based Access Control



| Parameter | Description |
|---|---|
| Security control | Intune and Conditional Access |
| Test identity | Alice Martin |
| Positive condition | Managed and compliant Windows device |
| Negative condition | Unmanaged physical computer |
| Expected result | Grant compliant device access and deny unmanaged device access |
| Observed result | Both expected access decisions were confirmed |
| Conclusion | Passed |



## 14. Security Findings and Lessons Learned



### Finding 1 - Application Assignment Dependencies



An eligible or active PIM group membership does not automatically grant application access.



The group must also be correctly assigned to the Enterprise Application.



### Finding 2 - Access Revocation and Existing Sessions



Removing a user from an application assignment group prevented new application authentication.



An existing application session retained previously issued role information.



Access revocation must therefore consider token lifetime, session management and resource-side authorization.



### Finding 3 - Identity Synchronization Delays



On-premises identity attribute changes were not always immediately visible in Microsoft Entra ID.



Synchronization processing and cloud propagation must be considered during hybrid identity operations.



### Finding 4 - Access Review Remediation



A recorded denial decision does not independently prove that access has been removed.



The campaign subsequently reached the Results applied status. Alice Martin retained her approved membership. Emma Dubois had already been manually removed from the HR group before automatic remediation. Therefore, automatic membership revocation could not be independently validated.



### Finding 5 - Device Identity and MDM Enrollment



Device registration, device join and Intune enrollment are distinct states.



Incorrect or inconsistent device records can complicate Conditional Access troubleshooting.



### Finding 6 - Hybrid Password Policies



Cloud-initiated password resets for synchronized identities must satisfy applicable Active Directory password policies.



Password Writeback troubleshooting requires visibility into both cloud and on-premises configurations.



### Finding 7 - Endpoint Encryption Policy Conflicts



BitLocker policy configuration requires consistent encryption and recovery settings.



Policy creation alone does not demonstrate successful encryption or recovery key escrow.



## 15. Overall Implementation Status



| Security Domain | Implementation Status |
|---|---|
| Cloud Identity Management | Validated |
| MFA and SSPR | Validated |
| Conditional Access | Validated within tested scenarios |
| SAML Federation | Partially validated |
| OIDC and OAuth 2.0 | Validated |
| PKCE | Validated |
| Application RBAC | Validated as a client-side demonstration |
| Privileged Identity Management | Validated within tested scenarios |
| Lifecycle Workflows | Validated |
| Access Reviews | Partially validated |
| Hybrid Identity Synchronization | Validated |
| Password Hash Synchronization | Validated |
| Password Writeback | Validated |
| Microsoft Intune | Validated |
| Device-Based Conditional Access | Validated |
| BitLocker | Outside final implementation scope |
| Audit and Monitoring | Validated within tested scenarios |
| Identity Protection | Conceptual exploration |
| SIEM Integration | Not implemented |



## 16. Evidence Management



Validation evidence was collected or inspected through:



- Microsoft Entra administration interfaces.

- Microsoft Entra sign-in logs.

- Microsoft Entra audit logs.

- PIM resource audit logs.

- Lifecycle Workflow execution history.

- Access Review results.

- Microsoft Intune device information.

- Synchronization Service Manager.

- Active Directory diagnostic commands.

- Windows device registration diagnostics.

- Browser developer tools.

- Application token claim inspection.

- Directory credential validation.



Not every individual test has a retained screenshot or exported log.



Test results are based on observed laboratory behavior and confirmed execution outcomes.



Sensitive authentication information, credentials, tenant identifiers and recovery keys are excluded from public documentation.



## 17. Remaining Work



Potential future improvements include:



- Complete SAML service provider validation.

- Validate phishing-resistant authentication.

- Verify automatic expiration of active PIM group membership.

- Extend Access Reviews to recurring campaigns and additional resources.

- Implement Entitlement Management.

- Implement server-side application authorization.

- Validate BitLocker encryption and recovery key escrow.

- Implement Hybrid Microsoft Entra Join.

- Implement Identity Protection risk-based policies.

- Integrate Microsoft Sentinel.

- Develop KQL detection rules.

- Implement automated security alerts.

- Expand test evidence collection.



The original OIDC application source code will be added to the repository after retrieval and sanitization.



## 18. Conclusion



The NovaCorp Hybrid IAM laboratory demonstrates the integration of cloud identity management, authentication, authorization, privileged access, identity governance, hybrid directory synchronization and device-based access control.



Positive and negative security tests confirmed the effectiveness of several implemented identity security controls.



The project also highlights practical challenges related to application assignments, synchronization delays, session persistence, access remediation and endpoint security configuration.



The implementation represents an academic enterprise IAM laboratory rather than a production-certified security infrastructure.



