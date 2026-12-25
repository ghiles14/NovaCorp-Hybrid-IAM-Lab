\# Device Management and Endpoint Security



\## 1. Overview



This module implements endpoint management and device-based access control using Microsoft Intune and Microsoft Entra ID.



The objective is to integrate device identity, endpoint compliance and Conditional Access into a Zero Trust security architecture.



The implementation includes:



\- Microsoft Entra Registered devices.

\- Microsoft Entra Joined devices.

\- Mobile Device Management (MDM).

\- Microsoft Intune enrollment.

\- Windows compliance policies.

\- Device-based Conditional Access.

\- Primary Refresh Token analysis.

\- Endpoint security configuration.

\- BitLocker configuration and troubleshooting.



\## 2. Objectives



\- Register Windows devices in Microsoft Entra ID.

\- Join Windows devices to Microsoft Entra ID.

\- Enroll devices in Microsoft Intune.

\- Understand device identity and management states.

\- Configure Windows compliance policies.

\- Evaluate endpoint security requirements.

\- Restrict application access to compliant devices.

\- Validate managed and unmanaged device access.

\- Analyze device information in sign-in logs.

\- Explore configuration profiles and disk encryption.

\- Troubleshoot device enrollment and access failures.



\## 3. Device Security Architecture



```mermaid

flowchart TD

&#x20;   USER\["NovaCorp User"]

&#x20;   DEVICE\["Windows 11 Device"]

&#x20;   ENTRA\["Microsoft Entra ID"]

&#x20;   INTUNE\["Microsoft Intune"]

&#x20;   POLICY\["Device Compliance Policy"]

&#x20;   STATUS\["Device Compliance Status"]

&#x20;   CA\["Conditional Access"]

&#x20;   CHECK{"Access Requirements Satisfied?"}

&#x20;   APP\["Microsoft 365 Applications"]

&#x20;   DENIED\["Access Denied"]



&#x20;   USER --> DEVICE

&#x20;   DEVICE --> ENTRA

&#x20;   DEVICE --> INTUNE

&#x20;   INTUNE --> POLICY

&#x20;   POLICY --> STATUS

&#x20;   STATUS --> ENTRA

&#x20;   ENTRA --> CA

&#x20;   CA --> CHECK

&#x20;   CHECK -->|Yes| APP

&#x20;   CHECK -->|No| DENIED

```



Microsoft Intune evaluates device compliance.



Microsoft Entra Conditional Access uses the reported device compliance state together with identity and application signals to determine whether access should be granted.



\## 4. Laboratory Infrastructure



| Component | Configuration |

|---|---|

| Hypervisor | Oracle VirtualBox |

| Virtual machine | PC01-NovaCorp |

| Operating system | Windows 11 |

| Memory | 4 GB |

| Virtual processors | 2 |

| Network mode | NAT |

| Firmware | UEFI |

| Virtual TPM | TPM 2.0 |

| Secure Boot | Disabled |

| Test user | Alice Martin |

| Device management | Microsoft Intune |

| Identity provider | Microsoft Entra ID |



The Windows client was deployed independently from the on-premises Active Directory domain.



Hybrid Microsoft Entra Join was not implemented.



\## 5. Device Identity Models



Microsoft Entra ID supports different device identity models.



| Characteristic | Entra Registered | Entra Joined | Hybrid Entra Joined |

|---|---|---|---|

| Typical scenario | Personal or BYOD device | Cloud-managed corporate device | AD domain-joined corporate device |

| Entra device identity | Yes | Yes | Yes |

| AD domain membership | Not required | No | Yes |

| Windows sign-in | Existing local or personal account | Organizational account | Active Directory account |

| Intune enrollment | Supported | Supported | Supported |

| Laboratory status | Validated | Validated | Not implemented |



Device identity and MDM enrollment are separate concepts.



A device can have an identity in Microsoft Entra ID without being managed by Microsoft Intune.



\## 6. Microsoft Entra Registered



\### Business Scenario



An employee uses a Windows device and adds an organizational account to access corporate resources.



The existing Windows sign-in account is retained.



\### Implementation



1\. Open Windows Settings.

2\. Navigate to Accounts.

3\. Select Access work or school.

4\. Connect an organizational account.

5\. Authenticate using Alice Martin.

6\. Complete device registration.

7\. Verify the device in Microsoft Entra ID.



\### Device Registration Validation



The following command was used:



```powershell

dsregcmd /status

```



The observed registration state included:



```text

WorkplaceJoined : YES

```



This confirmed workplace registration for the test user.



\## 7. Microsoft Intune Enrollment



Microsoft Intune was configured to manage the Windows laboratory device.



\### Enrollment Scope



A dedicated security group was created:



TEST-INTUNE



| Parameter | Configuration |

|---|---|

| Group type | Security |

| Membership type | Assigned |

| Initial member | Alice Martin |

| MDM user scope | Some |

| Target group | TEST-INTUNE |

| MAM/WIP scope | None |

| MDM discovery configuration | Default |



The test user had the required Microsoft Intune licensing.



\### Enrollment Architecture



```mermaid

sequenceDiagram

&#x20;   actor U as User

&#x20;   participant PC as Windows Device

&#x20;   participant ENTRA as Microsoft Entra ID

&#x20;   participant INTUNE as Microsoft Intune



&#x20;   U->>PC: Connect organizational account

&#x20;   PC->>ENTRA: Authenticate user

&#x20;   ENTRA-->>PC: Device registration

&#x20;   PC->>INTUNE: MDM enrollment request

&#x20;   INTUNE-->>PC: Enrollment configuration

&#x20;   INTUNE->>PC: Deliver assigned policies

&#x20;   PC-->>INTUNE: Report device status

&#x20;   INTUNE->>ENTRA: Report compliance status

```



This diagram represents the expected registration and enrollment process.



\## 8. Enrollment Validation



The Windows device was verified through:



\- Windows Access work or school settings.

\- Microsoft Entra device inventory.

\- Microsoft Intune device inventory.

\- Device registration diagnostics.

\- Microsoft Entra sign-in logs.



The final enrollment process established a managed and compliant device.



Device identifiers and tenant-specific information are excluded from this repository.



\## 9. Windows Compliance Policy



A Windows compliance policy was created to evaluate endpoint security requirements.



\### Configuration



| Parameter | Configuration |

|---|---|

| Policy name | COMP-WIN-NovaCorp |

| Platform | Windows 10 and later |

| Target group | TEST-INTUNE |

| Firewall required | Yes |

| Antivirus required | Yes |

| Antispyware required | Yes |

| Mark noncompliant | Immediately |

| Compliance grace period | 0 days |



BitLocker and Secure Boot were not enforced through this compliance policy because of laboratory virtualization constraints.



\### Compliance Evaluation



```mermaid

flowchart TD

&#x20;   DEVICE\["Managed Windows Device"]

&#x20;   FIREWALL{"Firewall Enabled?"}

&#x20;   AV{"Antivirus Enabled?"}

&#x20;   AS{"Antispyware Enabled?"}

&#x20;   COMPLIANT\["Compliant"]

&#x20;   NONCOMPLIANT\["Noncompliant"]



&#x20;   DEVICE --> FIREWALL

&#x20;   FIREWALL -->|Yes| AV

&#x20;   AV -->|Yes| AS

&#x20;   AS -->|Yes| COMPLIANT

&#x20;   FIREWALL -->|No| NONCOMPLIANT

&#x20;   AV -->|No| NONCOMPLIANT

&#x20;   AS -->|No| NONCOMPLIANT

```



The diagram illustrates the security requirements selected for the laboratory policy.



The device successfully reported a compliant status.



Individual failure scenarios for each compliance setting were not independently tested.



\## 10. Compliance Policies vs Configuration Profiles



| Feature | Compliance Policy | Configuration Profile |

|---|---|---|

| Primary purpose | Evaluate device security state | Configure device settings |

| Determines compliance | Yes | Not directly |

| Deploys configuration settings | Not its primary purpose | Yes |

| Integration with Conditional Access | Through compliance status | Indirect |

| Example | Require antivirus | Configure password history |



Compliance policies evaluate whether devices satisfy organizational requirements.



Configuration profiles deploy and manage device settings.



Both capabilities contribute to endpoint security.



\## 11. Device-Based Conditional Access



A Conditional Access policy was created to restrict Microsoft 365 access to compliant Windows devices.



\### Policy Configuration



| Parameter | Configuration |

|---|---|

| Policy name | CA006 - Require Compliant Device |

| Target user | Alice Martin |

| Target resources | Office 365 |

| Effective platform scope | Windows |

| Grant control | Require device to be marked as compliant |

| Initial state | Report-only |

| Test enforcement state | On |



The policy was initially evaluated in Report-only mode before enforcement.



\### Access Decision Architecture



```mermaid

flowchart TD

&#x20;   REQUEST\["Microsoft 365 Access Request"]

&#x20;   AUTH\["User Authentication"]

&#x20;   CA\["Conditional Access Evaluation"]

&#x20;   DEVICE{"Recognized Device Identity?"}

&#x20;   COMPLIANCE{"Device Compliant?"}

&#x20;   ACCESS\["Access Granted"]

&#x20;   DENIED\["Access Denied"]



&#x20;   REQUEST --> AUTH

&#x20;   AUTH --> CA

&#x20;   CA --> DEVICE

&#x20;   DEVICE -->|Yes| COMPLIANCE

&#x20;   DEVICE -->|No| DENIED

&#x20;   COMPLIANCE -->|Yes| ACCESS

&#x20;   COMPLIANCE -->|No| DENIED

```



The diagram represents the evaluated device compliance requirement.



Other applicable Conditional Access policies must also be satisfied.



\## 12. Report-only Validation



The compliant Windows virtual machine was used to access Microsoft Word Online.



The corresponding sign-in logs were inspected.



\### Observed Device Information



| Parameter | Observed Value |

|---|---|

| Device managed | Yes |

| Device compliant | Yes |

| Device identity | Microsoft Entra Registered |

| Conditional Access result | Report-only: Success |



The result demonstrated that the device satisfied the evaluated compliance requirement before policy enforcement.



\## 13. Conditional Access Enforcement



After successful Report-only evaluation, the policy was enabled.



\### Positive Test



Alice Martin accessed Microsoft Word Online from the managed and compliant Windows virtual machine.



Access was granted.



\### Negative Test



The same user attempted access from an unmanaged physical computer.



Access was blocked by Conditional Access.



\### Validation Results



| Device Scenario | Expected Result | Observed Result |

|---|---|---|

| Managed compliant Windows VM | Access granted | Passed |

| Unmanaged physical computer | Access denied | Passed |



The tests demonstrated that successful user authentication alone was insufficient to satisfy the device-based access requirement.



\## 14. Device Enrollment Troubleshooting



Initial device-based Conditional Access evaluation did not recognize the expected compliant device state.



Multiple device records with the same device name were observed.



Some records did not contain the expected join or compliance information.



The initial registration and manual MDM enrollment were investigated as potentially separate device enrollment states.



The exact root cause was not independently established.



\### Remediation



1\. Disconnect the existing work or school account connections.

2\. Restart the Windows device.

3\. Reconnect the organizational account.

4\. Complete the registration and enrollment process.

5\. Configure the requested Windows Hello PIN.

6\. Verify the work or school connection.

7\. Confirm device management information.

8\. Verify device compliance.

9\. Repeat the Microsoft 365 authentication test.

10\. Inspect Conditional Access results.



After re-enrollment, the device was recognized as managed and compliant.



The Conditional Access evaluation subsequently succeeded.



\## 15. Microsoft Entra Joined



The Windows virtual machine was subsequently transitioned from Microsoft Entra Registered to Microsoft Entra Joined.



\### Business Scenario



A corporate Windows device uses an organizational Microsoft Entra account as its primary Windows sign-in identity.



The device is managed through Microsoft Intune without requiring traditional Active Directory domain membership.



\### Implementation



1\. Prepare the existing Windows device for the transition.

2\. Disconnect the previous organizational registration.

3\. Restart the device.

4\. Open Access work or school.

5\. Select Join this device to Microsoft Entra ID.

6\. Authenticate using the organizational account.

7\. Complete the device join process.

8\. Sign in to Windows using Alice Martin.

9\. Verify Microsoft Entra device identity.

10\. Verify Microsoft Intune enrollment.

11\. Validate device compliance.

12\. Test Microsoft 365 access.



\## 16. Microsoft Entra Join Validation



The device registration state was inspected using:



```powershell

dsregcmd /status

```



\### Observed Results



```text

AzureAdJoined   : YES

DomainJoined    : NO

WorkplaceJoined : NO

AzureAdPrt      : YES

```



These results confirmed that:



\- The device was joined to Microsoft Entra ID.

\- The device was not joined to an on-premises Active Directory domain.

\- The inspected user context did not have a separate workplace registration.

\- A Primary Refresh Token was available.



The device was also confirmed as managed by Microsoft Intune.



\## 17. Primary Refresh Token (PRT)



A Primary Refresh Token supports Single Sign-On for supported applications and services on registered or joined Windows devices.



It is associated with the authenticated user and device context.



\### PRT Architecture



```mermaid

flowchart TD

&#x20;   USER\["Organizational User"]

&#x20;   WINDOWS\["Windows Sign-in"]

&#x20;   ENTRA\["Microsoft Entra ID"]

&#x20;   PRT\["Primary Refresh Token"]

&#x20;   BROKER\["Windows Authentication Broker"]

&#x20;   TOKENS\["Application Tokens"]

&#x20;   APP\["Cloud Applications"]



&#x20;   USER --> WINDOWS

&#x20;   WINDOWS --> ENTRA

&#x20;   ENTRA --> PRT

&#x20;   PRT --> BROKER

&#x20;   BROKER -->|Token request| ENTRA

&#x20;   ENTRA --> TOKENS

&#x20;   TOKENS --> APP

```



The PRT supports token acquisition through Windows authentication components.



It does not bypass Conditional Access requirements.



\### Authentication Components



| Component | Purpose |

|---|---|

| PRT | Supports device-associated Single Sign-On |

| WAM | Windows Web Account Manager authentication broker |

| ID Token | Communicates authenticated identity to an application |

| Access Token | Authorizes access to a protected resource |



The PRT itself was not extracted or disclosed.



The final WAM diagnostic state was not independently recorded.



\## 18. Conditional Access with Entra Joined Device



After Microsoft Entra Join, Alice Martin accessed Microsoft Word Online again.



The corresponding sign-in event was inspected.



\### Observed Results



| Parameter | Observed Value |

|---|---|

| Device compliant | Yes |

| Device managed | Yes |

| Join type | Microsoft Entra Joined |

| Conditional Access policy | CA006 - Require Compliant Device |

| Grant requirement | RequireCompliantDevice |

| Policy result | Success |



This confirmed successful integration between:



\- Microsoft Entra device identity.

\- Microsoft Intune device management.

\- Windows compliance evaluation.

\- Conditional Access enforcement.



\## 19. Configuration Profiles



Microsoft Intune configuration profiles were explored to understand centralized Windows security configuration.



The Settings Catalog was inspected for settings related to:



\- Screen inactivity and device locking.

\- Account lockout.

\- Password history.

\- Local security policies.



Configuration profile options were investigated.



However, successful deployment and effective application of these specific settings were not independently confirmed.



This capability is documented as explored rather than fully validated.



\## 20. BitLocker Disk Encryption



BitLocker provides encryption for Windows storage volumes.



It protects data at rest against unauthorized offline access.



Microsoft Intune endpoint security policies were explored to centrally manage BitLocker configuration and recovery requirements.



\### Security Objectives



\- Protect operating system volumes.

\- Use TPM-backed key protection.

\- Configure approved encryption algorithms.

\- Define recovery password requirements.

\- Support centralized recovery key management.

\- Reduce unauthorized offline access to corporate data.



\## 21. TPM and Encryption Prerequisites



The virtual machine included a virtual TPM.



\### TPM Validation



```powershell

Get-Tpm

```



The following states were observed:



```text

TpmPresent   : True

TpmReady     : True

TpmEnabled   : True

TpmActivated : True

TpmOwned     : True

LockedOut    : False

```



\### Secure Boot Validation



```powershell

Confirm-SecureBootUEFI

```



Observed result:



```text

False

```



Secure Boot remained disabled because of virtual machine firmware configuration issues.



\### Initial Encryption State



```powershell

Get-BitLockerVolume -MountPoint "C:"

```



Observed state:



```text

VolumeStatus         : FullyDecrypted

EncryptionPercentage : 0

```



No active BitLocker key protector was initially present.



\## 22. BitLocker Policy Configuration



A dedicated device security group was created:



TEST-INTUNE-DEVICES



The Microsoft Entra Joined Windows virtual machine was added to the group.



An endpoint security disk encryption policy was configured.



| Parameter | Configuration |

|---|---|

| Policy name | CONF-WIN-NovaCorp-BitLocker |

| Target group | TEST-INTUNE-DEVICES |

| Device encryption | Required |

| OS drive encryption algorithm | XTS-AES 256 |

| Fixed drive encryption algorithm | XTS-AES 256 |

| Removable drive encryption algorithm | AES-CBC 256 |

| TPM protection | Required |

| TPM startup PIN | Not allowed |

| TPM startup key | Not allowed |

| Recovery password | Required |

| Recovery password rotation | Configured for Entra Joined devices |

| OS drive encryption mode | Used space only |



Recovery configuration settings were also explored.



The configuration did not result in a successfully validated encrypted device.



\## 23. BitLocker Troubleshooting



\### Secure Boot Issue



An attempt was made to enable Secure Boot in the VirtualBox firmware.



The operation encountered a platform key configuration error.



Secure Boot was subsequently left disabled.



\### Recovery Configuration Conflict



After synchronizing the Intune policy, Windows displayed a disk encryption notification.



A subsequent BitLocker configuration attempt returned an error related to conflicting recovery requirements.



The recovery password and recovery backup settings were investigated.



A potential policy adjustment was identified, but the final remediation was not completed.



\### Diagnostic Commands



```powershell

Get-BitLockerVolume

```



```powershell

manage-bde -status

```



The following registry location was also identified for policy troubleshooting:



```powershell

reg query HKLM\\SOFTWARE\\Policies\\Microsoft\\FVE

```



These commands support encryption and policy diagnostics.



Not every diagnostic command was independently executed during the final troubleshooting phase.



\## 24. BitLocker Validation Status



| Test Scenario | Result |

|---|---|

| Virtual TPM availability | Passed |

| TPM readiness | Passed |

| Secure Boot enabled | Not achieved |

| Device security group creation | Completed |

| BitLocker policy creation | Completed |

| Policy synchronization attempt | Observed |

| Recovery policy troubleshooting | Partially completed |

| Successful disk encryption | Not validated |

| Recovery key escrow | Not validated |

| Recovery password rotation | Not validated |



BitLocker is documented as partially implemented.



The final policy assignment removal and final disk encryption state were not independently verified.



\## 25. Device Security Monitoring



Microsoft Entra sign-in logs and Microsoft Intune device information were used to investigate device-based access decisions.



The following information was reviewed:



\- Device identity.

\- Device join type.

\- Device management status.

\- Device compliance status.

\- Authentication result.

\- Conditional Access policy result.

\- Applied grant controls.

\- Application access status.



These signals help distinguish authentication failures from device-related access restrictions.



\## 26. Zero Trust Architecture



The laboratory combines identity verification and device security requirements.



```mermaid

flowchart LR

&#x20;   USER\["User Identity"]

&#x20;   MFA\["Strong Authentication"]

&#x20;   DEVICE\["Device Identity"]

&#x20;   MDM\["Intune Management"]

&#x20;   COMPLIANCE\["Compliance Status"]

&#x20;   CA\["Conditional Access"]

&#x20;   RESOURCE\["Protected Cloud Resource"]



&#x20;   USER --> MFA

&#x20;   DEVICE --> MDM

&#x20;   MDM --> COMPLIANCE

&#x20;   MFA --> CA

&#x20;   COMPLIANCE --> CA

&#x20;   CA --> RESOURCE

```



This diagram represents the combined security architecture.



MFA and device compliance were validated in separate Conditional Access scenarios.



The laboratory did not implement every Zero Trust security control.



\## 27. Validation Summary



| Test ID | Test Scenario | Result |

|---|---|---|

| DEV-01 | Windows 11 deployment | Passed |

| DEV-02 | Microsoft Entra registration | Passed |

| DEV-03 | MDM enrollment configuration | Passed |

| DEV-04 | Microsoft Intune device enrollment | Passed |

| DEV-05 | Windows compliance policy creation | Passed |

| DEV-06 | Device compliance evaluation | Passed |

| DEV-07 | Report-only Conditional Access evaluation | Passed |

| DEV-08 | Managed compliant device access | Granted as expected |

| DEV-09 | Unmanaged device access | Denied as expected |

| DEV-10 | Device re-enrollment troubleshooting | Passed |

| DEV-11 | Microsoft Entra Join | Passed |

| DEV-12 | Organizational Windows sign-in | Passed |

| DEV-13 | Primary Refresh Token availability | Confirmed |

| DEV-14 | Intune management after Entra Join | Passed |

| DEV-15 | Conditional Access after Entra Join | Passed |

| DEV-16 | Configuration profile enforcement | Not validated |

| DEV-17 | Virtual TPM readiness | Passed |

| DEV-18 | BitLocker policy configuration | Partially validated |

| DEV-19 | Successful disk encryption | Not validated |

| DEV-20 | Recovery key escrow | Not validated |

| DEV-21 | Hybrid Microsoft Entra Join | Not implemented |



\## 28. Production Security Recommendations



\- Manage corporate devices through Microsoft Intune.

\- Define appropriate device compliance requirements.

\- Require supported endpoint protection.

\- Enable Secure Boot and TPM-backed protection.

\- Encrypt corporate storage volumes.

\- Store recovery information securely.

\- Validate recovery procedures.

\- Restrict corporate application access to trusted devices.

\- Evaluate Conditional Access policies before enforcement.

\- Monitor noncompliant devices.

\- Investigate device identity inconsistencies.

\- Remove obsolete device records.

\- Protect privileged device management accounts.

\- Implement appropriate endpoint detection and response capabilities.

\- Review endpoint security policies periodically.



These recommendations describe production practices rather than additional completed laboratory tests.



\## 29. Laboratory Limitations



\- Only one Windows virtual machine was used for managed endpoint testing.

\- Hybrid Microsoft Entra Join was not implemented.

\- Active Directory domain join was not implemented on the Windows client.

\- Windows Autopilot was not implemented.

\- Secure Boot remained disabled.

\- Configuration profile enforcement was not independently validated.

\- Individual noncompliance scenarios were not tested.

\- BitLocker encryption was not successfully validated.

\- Recovery key escrow and rotation were not validated.

\- Final BitLocker policy cleanup was not independently verified.

\- Obsolete device record cleanup was not independently confirmed.

\- Microsoft Defender for Endpoint integration was not implemented.

\- Mobile device management scenarios were outside the tested scope.

\- Production endpoint deployment and recovery procedures were not implemented.



\## 30. Related Modules



\- \[Architecture](../01-Architecture/)

\- \[Identity Management](../02-Identity-Management/)

\- \[Authentication and Access Security](../03-Authentication/)

\- \[Hybrid Identity](../08-Hybrid-Identity/)

\- \[Audit and Monitoring](../10-Audit-Monitoring/)



\## 31. Skills Demonstrated



\- Microsoft Intune

\- Mobile Device Management

\- Microsoft Entra Registered

\- Microsoft Entra Joined

\- Windows Endpoint Management

\- Device Identity Management

\- Device Enrollment

\- Windows Compliance Policies

\- Device-Based Conditional Access

\- Primary Refresh Token Analysis

\- Windows Authentication Architecture

\- Zero Trust Access Control

\- Endpoint Security Fundamentals

\- TPM Diagnostics

\- BitLocker Configuration Fundamentals

\- Device Enrollment Troubleshooting

\- Authentication and Device Log Analysis



