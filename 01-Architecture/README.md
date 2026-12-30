# NovaCorp — IAM Architecture



## 1. Architecture Overview



The NovaCorp laboratory implements a hybrid identity architecture combining on-premises directory services with cloud-based identity, governance and endpoint management solutions.



The architecture is designed around the following security principles:



- Zero Trust

- Least Privilege

- Role-Based Access Control (RBAC)

- Separation of Duties (SoD)

- Just-in-Time Access (JIT)

- Centralized identity management

- Automated identity lifecycle management



## 2. Logical Architecture



```mermaid

flowchart TB



    subgraph ONPREM["On-Premises Infrastructure"]

        AD["Windows Server 2022 - AD DS / DNS"]

        SYNC["Microsoft Entra Connect Sync"]

        AD -->|Identity Sync and PHS| SYNC

        SYNC -->|Password Writeback| AD

    end



    subgraph CLOUD["Microsoft Cloud"]

        ENTRA["Microsoft Entra ID"]

        CA["Conditional Access"]

        MFA["MFA and SSPR"]

        PIM["Privileged Identity Management"]

        IGA["Identity Governance"]

        RBAC["Groups and App Roles"]

        INTUNE["Microsoft Intune"]

        AUDIT["Sign-in and Audit Logs"]



        ENTRA --- CA

        ENTRA --- MFA

        ENTRA --- PIM

        ENTRA --- IGA

        ENTRA --- RBAC

        ENTRA --- AUDIT

        INTUNE -->|Compliance Signals| CA

    end



    subgraph RESOURCES["Applications and Endpoints"]

        OIDC["Custom OIDC Application"]

        SAML["SAML Toolkit"]

        M365["Microsoft 365"]

        WIN["Windows 11 Endpoint"]

    end



    SYNC -->|Synchronization| ENTRA

    ENTRA -->|Password Writeback| SYNC



    ENTRA -->|OIDC / OAuth 2.0| OIDC

    ENTRA -->|SAML 2.0| SAML

    RBAC -.->|Application Roles| OIDC

    CA -.->|Access Enforcement| M365

    WIN -->|MDM Enrollment| INTUNE

    WIN -->|Device Identity| ENTRA

```



## 3. Infrastructure Inventory



| Component | Configuration |
|---|---|
| Organization | NovaCorp |
| Identity Provider | Microsoft Entra ID |
| Active Directory Domain | novacorp.local |
| NetBIOS Domain | NOVACORP |
| Domain Controller | DC01-NOVACORP |
| Server Operating System | Windows Server 2022 |
| Domain Functional Level | Windows Server 2016 |
| Client VM | PC01-NovaCorp |
| Client Operating System | Windows 11 |
| Hypervisor | Oracle VirtualBox |
| Synchronization Engine | Microsoft Entra Connect Sync |
| Endpoint Management | Microsoft Intune |
| Identity Governance | Microsoft Entra ID Governance |
| Application Framework | JavaScript, MSAL.js and Vite |



## 4. Infrastructure Layers



### 4.1 On-Premises Identity Layer



Active Directory Domain Services provides centralized management of local identities, organizational units and security groups.



The domain controller also hosts DNS services and the Entra Connect synchronization engine.



### 4.2 Cloud Identity Layer



Microsoft Entra ID provides:



- Cloud identity administration

- Authentication services

- Application federation

- Group-based authorization

- Conditional Access

- Privileged access management

- Identity governance



### 4.3 Application Layer



The laboratory includes three application integration scenarios:



| Application | Integration |
|---|---|
| NovaCorp OIDC Application | OpenID Connect and OAuth 2.0 |
| Microsoft Entra SAML Toolkit | SAML 2.0 |
| Microsoft 365 | Microsoft Entra authentication |



The custom OIDC application demonstrates authentication, Microsoft Graph API access and role-based functionality.



### 4.4 Endpoint Security Layer



Microsoft Intune manages the Windows 11 endpoint and evaluates its compliance status.



Conditional Access uses device compliance signals to enforce access requirements for Microsoft 365 resources.



### 4.5 Governance Layer



Microsoft Entra ID Governance provides:



- Joiner, Mover and Leaver workflows

- Automated account and group management

- Access review campaigns



Microsoft Entra PIM provides:



- Eligible role assignments

- Temporary privileged access

- Approval workflows

- Privilege activation and deactivation



### 4.6 Monitoring Layer



Security monitoring relies on:



- Microsoft Entra Sign-in Logs

- Microsoft Entra Audit Logs

- PIM audit history

- Lifecycle Workflows execution history

- Intune device compliance reports

- Entra Connect Synchronization Service Manager



## 5. Main Identity Flows



| Source | Destination | Mechanism |
|---|---|---|
| Active Directory | Entra ID | Identity synchronization |
| Active Directory | Entra ID | Password Hash Synchronization |
| Entra ID | Active Directory | Password Writeback |
| Entra ID | OIDC Application | OpenID Connect |
| Entra ID | SAML Toolkit | SAML 2.0 |
| OIDC Application | Microsoft Graph | OAuth 2.0 |
| Windows Endpoint | Intune | MDM enrollment |
| Intune | Conditional Access | Device compliance signals |



## 6. Architecture Design Decisions



| Decision | Rationale |
|---|---|
| Hybrid identity | Combine local and cloud identity management |
| Password Hash Synchronization | Enable cloud authentication for synchronized users |
| Password Writeback | Support cloud-based password reset for hybrid identities |
| Dynamic groups | Automate group membership based on identity attributes |
| Application roles | Implement group-based application authorization |
| PIM | Reduce permanent privileged access |
| Lifecycle Workflows | Automate identity lifecycle operations |
| Device compliance | Restrict access from unmanaged or non-compliant endpoints |
| Report-only policies | Evaluate access policies before enforcement |



## 7. Laboratory Limitations



The architecture is designed for educational purposes.



- A single domain controller is deployed.

- Entra Connect is installed on the domain controller due to hardware constraints.

- High availability and disaster recovery are not implemented.

- The Windows endpoint is Entra Joined, not Hybrid Entra Joined.

- Application authorization is demonstrated on the frontend.

- SAML service provider session establishment remains unvalidated.

- Access Review decisions and automatic result application were validated. Automatic membership removal was not independently validated.

- BitLocker encryption was not completed.

- SIEM integration is outside the implemented scope.


Production deployment would require additional security hardening, redundancy, monitoring and operational controls.


---

## Implementation Evidence

### Virtual Laboratory Infrastructure

![NovaCorp Virtual Laboratory](screenshots/01-virtual-lab-infrastructure.png)

*VirtualBox laboratory hosting the Windows Server 2022 domain controller and the Windows 11 endpoint.*

### Active Directory Organizational Structure

![Active Directory Organizational Units](screenshots/02-active-directory-structure.png)

*Hierarchical Active Directory organizational structure separating users and groups across the four NovaCorp departments.*

### Hybrid Identity Synchronization

![Microsoft Entra Connect Sync](screenshots/03-hybrid-identity-synchronization.png)

*Microsoft Entra Connect Sync with active directory synchronization and Password Hash Synchronization (PHS) enabled.*
