# Device Management and Endpoint Security

## 1. Overview

This module integrates Microsoft Intune, Microsoft Entra device identity and Conditional Access to enforce device-based access requirements in the NovaCorp academic laboratory.

The implementation covers targeted MDM enrollment, Windows device management, compliance evaluation, Microsoft Entra Join, Windows Hello and Primary Refresh Token diagnostics, and positive and negative Conditional Access tests.

## 2. Objectives

- Manage a Windows endpoint through Microsoft Intune.
- Distinguish device registration, join and MDM enrollment.
- Evaluate endpoint compliance against defined security requirements.
- Require compliant devices for selected cloud resources.
- Investigate authentication and authorization outcomes using sign-in logs.

## 3. Architecture

```mermaid
flowchart LR
    U[User] --> D[Windows endpoint]
    D --> E[Microsoft Entra ID]
    D --> I[Microsoft Intune]
    I --> C[Compliance evaluation]
    C --> E
    E --> A[Conditional Access]
    A --> Q{Requirements satisfied?}
    Q -->|Yes| R[Office 365]
    Q -->|No| B[Access denied]
```

Intune evaluates assigned compliance requirements and reports device status. Entra Conditional Access evaluates this status alongside other applicable access requirements.

## 4. Laboratory Environment

| Component | Configuration |
|---|---|
| Hypervisor | Oracle VirtualBox |
| VM | PC01-NovaCorp |
| Windows device name | DESKTOP-DOUSTCB |
| Operating system | Windows 11 |
| Memory / vCPU | 4 GB / 2 |
| Network | NAT |
| Firmware | UEFI |
| Test user | Alice Martin |
| Management | Microsoft Intune |

The client is independent of the on-premises AD domain. Hybrid Entra Join was not implemented.

## 5. Device Identity and Enrollment

| Model | Typical use | Laboratory status |
|---|---|---|
| Entra Registered | Existing local or personal sign-in with organizational registration | Previously tested |
| Entra Joined | Organizational Windows sign-in | Validated |
| Hybrid Entra Joined | AD domain membership with Entra device identity | Not implemented |

Device identity and MDM enrollment are distinct. The laboratory initially tested workplace registration before transitioning the same VM to Entra Join. The earlier registration and Report-only tests are historical observations; the final screenshots document the joined state.

### Automatic MDM enrollment

The MDM user scope is set to Some, targeting TEST-INTUNE. WIP user scope is None.

![MDM enrollment scope](screenshots/01-mdm-user-scope.png)

Alice Martin is the sole direct member shown in the enrollment group.

![Enrollment group membership](screenshots/02-intune-enrollment-group.png)

```mermaid
sequenceDiagram
    actor U as User
    participant D as Windows device
    participant E as Entra ID
    participant I as Intune
    U->>D: Organizational sign-in or connection
    D->>E: Establish device identity
    D->>I: MDM enrollment
    I->>D: Assigned policies
    D->>I: Device status
    I->>E: Compliance status
```

This diagram is a simplified logical enrollment flow, not a protocol trace.

## 6. Managed Device Inventory

![Intune managed device](screenshots/03-managed-device.png)

![Device properties](screenshots/04-device-properties.png)

| Property | Observed value |
|---|---|
| Device | DESKTOP-DOUSTCB |
| Managed by | Intune |
| Ownership | Corporate |
| Compliance | Compliant |
| Primary user | Alice Martin |
| Model | VirtualBox |
| OS version | 10.0.26300.9457 |
| Last check-in shown | December 25, 2026 |

These screenshots establish the recorded inventory state, not a fresh compliance evaluation on December 31.

## 7. Microsoft Entra Join and User Authentication State

The device was transitioned from workplace registration to Microsoft Entra Join. Diagnostics were inspected with:

```powershell
dsregcmd /status
```

![Device join state](screenshots/05-entra-joined-device.png)

![User authentication state](screenshots/05b-user-state.png)

![Primary Refresh Token state](screenshots/05c-sso-state.png)

| Diagnostic | Final observed value |
|---|---|
| AzureAdJoined | YES |
| EnterpriseJoined | NO |
| DomainJoined | NO |
| WorkplaceJoined | NO |
| NgcSet | YES |
| WamDefaultSet | YES |
| AzureAdPrt | YES |

The results establish Entra Join, Windows Hello provisioning in the inspected user context, a default WAM account and PRT availability. An earlier diagnostic showed no PRT; the exact cause of that difference was not established. PRT availability supports SSO but does not independently prove every application SSO flow. No token contents were extracted.

## 8. Windows Compliance Policy

The COMP-WIN-NovaCorp policy targets Windows 10 and later. Its report shows one compliant device and zero noncompliant devices.

![Compliance policy overview](screenshots/06-compliance-policy.png)

### Security requirements

![Device health settings](screenshots/07-compliance-settings.png)

![System security settings](screenshots/07b-system-security-settings.png)

| Setting | Configuration |
|---|---|
| Firewall | Require |
| Antivirus | Require |
| Antispyware | Require |
| Secure Boot | Not configured |
| Code integrity | Not configured |
| TPM | Not configured |
| Storage encryption | Not configured |
| Microsoft Defender Antimalware-specific requirement | Not configured |
| Password requirement | Not configured |

Compliance means satisfying configured requirements, not proof that every endpoint protection is enabled. Compliance policies evaluate security state; configuration profiles primarily deploy settings.

### Assignment and noncompliance action

![Compliance assignment](screenshots/08-compliance-assignment.png)

TEST-INTUNE is actively included, with no excluded groups or assignment filters. The scope tag is Default. Devices are marked noncompliant immediately upon detected violation, without a configured grace period.

### Device-level evaluation

![Device compliance result](screenshots/09-device-compliance-status.png)

DESKTOP-DOUSTCB is reported Compliant for COMP-WIN-NovaCorp. The report shows a last-contact date of December 24, 2026. Individual setting results and individual failure scenarios were not independently captured.

## 9. Device-Based Conditional Access

CA006 - Require Compliant Device was initially evaluated in Report-only mode and subsequently enabled.

![Target user](screenshots/10-conditional-access-policy.png)

![Target resources](screenshots/10b-target-resources.png)

![Platform inclusion](screenshots/10c-device-platforms.png)

![Platform exclusions](screenshots/10d-excluded-platforms.png)

![Compliance grant control](screenshots/11-require-compliant-device.png)

| Parameter | Observed configuration |
|---|---|
| Included user | Alice Martin |
| Resource | Office 365 |
| Platform inclusion | Any device |
| Platform exclusions | Android, iOS, macOS, Linux |
| Network | Not configured |
| Grant control | Require device to be marked as compliant |
| Session controls | None |
| Policy state | On |

Windows and Windows Phone are not excluded. The policy is not strictly Windows-only, and the excluded platforms are outside this policy's compliance requirement. Other applicable policies may still apply.

## 10. Positive Access Test

![Recognized compliant device](screenshots/12-compliant-device-access.png)

![Successful CA006 evaluation](screenshots/12b-conditional-access-success.png)

| Signal | Observed result |
|---|---|
| Browser | Edge |
| OS label in sign-in log | Windows10 |
| Managed | Yes |
| Compliant | Yes |
| Join type | Azure AD joined |
| CA006 grant control | RequireCompliantDevice |
| CA006 result | Success |

The sign-in evidence establishes that the device compliance requirement was satisfied. The Windows10 log label does not independently establish the installed Windows version. The cropped screenshots do not show the event date or overall sign-in status; successful application access was reported during laboratory testing.

## 11. Negative Access Test

![Sign-in failure](screenshots/13-unmanaged-device-denied.png)

![Conditional Access failure](screenshots/13b-conditional-access-failure.png)

![Failed sign-in identity and resource](screenshots/13c-failed-sign-in-identity.png)

| Signal | Observed result |
|---|---|
| Date shown | December 27, 2026, 16:11:48 UTC |
| User | Alice Martin |
| Application and resource | Office 365 SharePoint Online |
| Sign-in status | Failure |
| Error | AADSTS53000 |
| CA001 MFA requirement | Success |
| CA006 compliance requirement | Failure |

The historical negative test was performed from an unmanaged physical computer according to the laboratory test record. The screenshots establish denial for failure to meet the compliance requirement, but do not independently show Managed = No. The MFA requirement was satisfied; this does not establish that a fresh MFA challenge occurred in that event.

```mermaid
flowchart TD
    R[Office 365 request] --> A[Applicable Conditional Access policies]
    A --> C{Compliance requirement satisfied?}
    C -->|Yes| S[CA006 success]
    C -->|No| F[CA006 failure]
    S --> O[Other applicable requirements must also pass]
    F --> B[Access denied]
```

The tests illustrate that authentication alone is insufficient when device compliance is required.

## 12. Troubleshooting and Monitoring

Earlier enrollment testing encountered duplicate device records and inconsistent device recognition. Reconnecting the organizational account, restarting the VM and repeating enrollment and access checks restored the expected managed and compliant state. The exact original root cause was not established. The final inventory screenshot shows one device in Intune; it does not prove that all obsolete Entra device records were removed.

Monitoring combined Intune inventory and compliance reports with Entra sign-in logs, device information and Conditional Access results. The historical Report-only evaluation was reported successful before enforcement, but no dedicated screenshot is included here.

## 13. Validation Summary

| Test ID | Scenario | Result |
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

Original test identifiers are retained for cross-module traceability.

## 14. Limitations and Production Recommendations

The laboratory uses one managed Windows VM. Hybrid Join, Autopilot, mobile enrollment, Defender for Endpoint integration and individual compliance failure tests were not implemented or independently validated. BitLocker was explored but removed from the final implementation scope; successful encryption and recovery were not validated, and no encryption profile was found in the final portal inspection. Secure Boot was not enforced. Configuration profile enforcement was not validated.

For production, define platform-specific compliance coverage, enforce appropriate endpoint protection and encryption, validate recovery procedures, monitor stale compliance reports, investigate obsolete device identities, and test policy changes in a restricted pilot before broader enforcement. These are recommendations, not completed laboratory features.

## 15. Related Modules

- [Architecture](../01-Architecture/)
- [Identity Management](../02-Identity-Management/)
- [Authentication](../03-Authentication/)
- [Hybrid Identity](../08-Hybrid-Identity/)
- [Audit and Monitoring](../10-Audit-Monitoring/)
- [Test Results](../12-Test-Results/)

## 16. Skills Demonstrated

Microsoft Intune, MDM enrollment, Microsoft Entra device identity, Windows endpoint management, compliance policy configuration, device-based Conditional Access, Windows Hello and PRT diagnostics, Zero Trust access control, enrollment troubleshooting and sign-in log analysis.
