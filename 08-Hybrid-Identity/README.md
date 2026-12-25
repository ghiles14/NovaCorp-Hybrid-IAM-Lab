\# Hybrid Identity Management



\## 1. Overview



This module implements a hybrid identity infrastructure connecting on-premises Active Directory Domain Services (AD DS) with Microsoft Entra ID.



The objective is to extend traditional enterprise identity management to cloud applications while maintaining Active Directory as the authoritative source for synchronized identities.



The implementation includes:



\- Windows Server 2022.

\- Active Directory Domain Services.

\- Active Directory DNS.

\- Organizational Units.

\- Microsoft Entra Connect Sync.

\- Password Hash Synchronization.

\- Hybrid user and group management.

\- Hybrid application authorization.

\- Self-Service Password Reset with Password Writeback.



\## 2. Objectives



\- Deploy an on-premises Active Directory infrastructure.

\- Configure a domain controller and DNS.

\- Organize enterprise identities using Organizational Units.

\- Create departmental users and security groups.

\- Establish hybrid identity synchronization.

\- Synchronize identity attributes and group memberships.

\- Enable cloud authentication using on-premises credentials.

\- Validate password synchronization.

\- Validate account lifecycle synchronization.

\- Implement hybrid group-based application access.

\- Enable cloud-to-on-premises password reset.

\- Analyze synchronization operations and troubleshoot failures.



\## 3. Hybrid Identity Architecture



```mermaid

flowchart LR

&#x20;   subgraph ONPREM\["On-Premises Environment"]

&#x20;       AD\["Active Directory Domain Services"]

&#x20;       DNS\["Active Directory DNS"]

&#x20;       CONNECT\["Microsoft Entra Connect Sync"]

&#x20;       AD --- DNS

&#x20;       AD <--> CONNECT

&#x20;   end



&#x20;   subgraph CLOUD\["Microsoft Cloud"]

&#x20;       ENTRA\["Microsoft Entra ID"]

&#x20;       GROUPS\["Synchronized Security Groups"]

&#x20;       SSPR\["Self-Service Password Reset"]

&#x20;       APP\["NovaCorp OIDC Application"]

&#x20;   end



&#x20;   CONNECT -->|Users, groups and attributes| ENTRA

&#x20;   CONNECT -->|Password Hash Synchronization| ENTRA

&#x20;   ENTRA --> GROUPS

&#x20;   GROUPS -->|Application Roles| APP

&#x20;   SSPR -->|Password Writeback| CONNECT

&#x20;   ENTRA -->|Authentication| APP

```



Active Directory remains the authoritative source for synchronized identity attributes.



Microsoft Entra ID provides cloud authentication, application access management and identity security controls.



\## 4. Laboratory Infrastructure



| Component | Configuration |

|---|---|

| Hypervisor | Oracle VirtualBox |

| Virtual machine | DC01-NovaCorp |

| Operating system | Windows Server 2022 Standard Evaluation |

| Installation type | Desktop Experience |

| Server hostname | DC01-NOVACORP |

| Active Directory domain | novacorp.local |

| NetBIOS domain | NOVACORP |

| Server memory | 8 GB |

| Network mode | NAT |

| IPv4 address | 10.0.2.15 |

| DNS resolver | 127.0.0.1 |

| Domain functional level | Windows Server 2016 |

| Forest functional level | Windows Server 2016 |

| Global Catalog | Enabled |

| DNS Server | Enabled |



Microsoft Entra Connect Sync was installed on the domain controller because of laboratory resource constraints.



A dedicated and appropriately secured synchronization server is recommended for production deployments.



\## 5. Active Directory Deployment



\### Implementation



1\. Deploy a Windows Server 2022 virtual machine.

2\. Install the Desktop Experience environment.

3\. Configure the server hostname.

4\. Install the Active Directory Domain Services role.

5\. Promote the server to a domain controller.

6\. Create a new Active Directory forest.

7\. Configure novacorp.local as the root domain.

8\. Install and configure Active Directory DNS.

9\. Restart the server.

10\. Validate domain controller services.



\### Active Directory Services



The following services were verified:



| Service | Purpose |

|---|---|

| NTDS | Active Directory Domain Services |

| DNS | Domain name resolution |

| KDC | Kerberos authentication |

| Netlogon | Domain authentication services |

| ADWS | Active Directory Web Services |

| DFSR | SYSVOL replication |



The required services were confirmed to be running.



\## 6. Domain Controller Health Validation



PowerShell and Windows administrative tools were used to validate the domain controller.



\### Domain Controller Diagnostics



```powershell

dcdiag /q

```



Additional targeted tests were performed:



```powershell

dcdiag /test:Advertising

dcdiag /test:SysVolCheck

dcdiag /test:NetLogons

dcdiag /test:Connectivity

dcdiag /test:DNS

```



\### Service Validation



```powershell

Get-Service NTDS,DNS,KDC,Netlogon,ADWS,DFSR

```



\### SYSVOL and NETLOGON



```powershell

net share

```



Both SYSVOL and NETLOGON shares were present.



\### Validation Results



| Diagnostic | Result |

|---|---|

| Domain controller advertising | Passed |

| SYSVOL availability | Passed |

| NETLOGON availability | Passed |

| Domain connectivity | Passed |

| DNS diagnostics | Passed |

| Required AD services | Running |



Initial DFS Replication and System Log warnings were investigated.



Subsequent events confirmed successful SYSVOL initialization.



The laboratory contains a single domain controller, so inter-domain-controller replication was not tested.



\## 7. Active Directory DNS



Active Directory depends on DNS to locate domain controllers and directory services.



The domain controller uses its local DNS service.



\### DNS Configuration Validation



```powershell

Get-DnsClientServerAddress

```



\### Domain Controller Discovery



```powershell

Resolve-DnsName `

&#x20;   -Name "\_ldap.\_tcp.dc.\_msdcs.novacorp.local" `

&#x20;   -Type SRV

```



The DNS SRV record identified the domain controller and the LDAP service.



| Parameter | Observed Value |

|---|---|

| Domain controller | dc01-novacorp.novacorp.local |

| LDAP port | 389 |

| IPv4 address | 10.0.2.15 |



\### Cloud Connectivity



```powershell

Test-NetConnection login.microsoftonline.com -Port 443

```



HTTPS connectivity to Microsoft cloud authentication services was confirmed.



\## 8. Organizational Unit Architecture



The Active Directory structure was organized according to NovaCorp's departments.



```text

novacorp.local

|

+-- NovaCorp

&#x20;   |

&#x20;   +-- HR

&#x20;   |   +-- Users

&#x20;   |   +-- Groups

&#x20;   |

&#x20;   +-- Finance

&#x20;   |   +-- Users

&#x20;   |   +-- Groups

&#x20;   |

&#x20;   +-- IT

&#x20;   |   +-- Users

&#x20;   |   +-- Groups

&#x20;   |

&#x20;   +-- Management

&#x20;       +-- Users

&#x20;       +-- Groups

```



This structure separates departmental identities from security groups.



Organizational Units also provide a synchronization filtering boundary and can support administrative delegation and Group Policy management.



Group Policy deployment and OU-based administrative delegation were not implemented in this laboratory.



\## 9. On-Premises User Management



Four dedicated Active Directory test identities were created.



| User | Department | Job Title |

|---|---|---|

| Lucas Moreau | HR | HR Assistant |

| Julie Petit | Finance | Finance Assistant |

| Nicolas Roux | IT | IT Technician |

| Sophie Garcia | Management | Manager |



These identities were created separately from the existing cloud-only users.



This reduced the risk of unintended identity matching during initial synchronization.



\### Identity Attributes



The following attributes were configured:



\- Display name.

\- Given name.

\- Surname.

\- sAMAccountName.

\- User Principal Name.

\- Department.

\- Job title.

\- Company.

\- Account status.



All identities represent fictional employees.



\## 10. Active Directory Security Groups



Departmental security groups were created using the Global group scope.



| Security Group | Department | Initial Member |

|---|---|---|

| AD-HR | Human Resources | Lucas Moreau |

| AD-Finance | Finance | Julie Petit |

| AD-IT | Information Technology | Nicolas Roux |

| AD-Management | Management | Sophie Garcia |



The security groups were created inside their corresponding departmental Organizational Units.



Group membership was used as the foundation for hybrid application authorization.



\## 11. User Principal Name Configuration



The internal Active Directory domain uses the novacorp.local DNS namespace.



An additional UPN suffix corresponding to the Microsoft Entra tenant domain was configured.



The actual tenant domain is excluded from this documentation.



\### Identity Naming Model



| Attribute | Example |

|---|---|

| Active Directory DNS domain | novacorp.local |

| NetBIOS domain | NOVACORP |

| sAMAccountName | lucas.moreau |

| Legacy logon format | NOVACORP\\lucas.moreau |

| Cloud-compatible UPN | lucas.moreau@tenant.onmicrosoft.com |



The tenant.onmicrosoft.com value is a placeholder.



Adding an alternate UPN suffix does not rename the Active Directory domain.



\### Validation



```powershell

Get-ADUser -Filter \* `

&#x20;   -SearchBase "OU=NovaCorp,DC=novacorp,DC=local" `

&#x20;   -Properties UserPrincipalName |

&#x20;   Select-Object Name,SamAccountName,UserPrincipalName

```



All four laboratory users were verified with the configured alternate UPN suffix.



\## 12. Microsoft Entra Connect Sync



Microsoft Entra Connect Sync was deployed to synchronize on-premises identities with Microsoft Entra ID.



\### Synchronization Configuration



| Parameter | Configuration |

|---|---|

| Synchronization solution | Microsoft Entra Connect Sync |

| Installation mode | Custom |

| Connected AD forest | novacorp.local |

| Authentication method | Password Hash Synchronization |

| Synchronization scope | NovaCorp OU and child OUs |

| Source anchor | mS-DS-ConsistencyGuid |

| Initial Staging Mode | Enabled |

| Seamless SSO | Not enabled |

| Password Writeback | Enabled in a later phase |

| Accidental deletion threshold | 500 objects |



A dedicated cloud identity was created for hybrid identity administration.



A separate AD connector service account was created during the synchronization configuration.



Service account names and credentials are excluded from this repository.



\## 13. Synchronization Architecture



Microsoft Entra Connect uses connectors and a synchronization engine to manage identity synchronization.



```mermaid

flowchart LR

&#x20;   AD\["Active Directory"]

&#x20;   ADCS\["AD Connector Space"]

&#x20;   MV\["Metaverse"]

&#x20;   CLOUDCS\["Entra Connector Space"]

&#x20;   ENTRA\["Microsoft Entra ID"]



&#x20;   AD -->|Import| ADCS

&#x20;   ADCS -->|Synchronization| MV

&#x20;   MV -->|Synchronization| CLOUDCS

&#x20;   CLOUDCS -->|Export| ENTRA

&#x20;   ENTRA -->|Import| CLOUDCS

```



\### Synchronization Components



| Component | Purpose |

|---|---|

| AD Connector | Communicates with Active Directory |

| Entra Connector | Communicates with Microsoft Entra ID |

| Connector Space | Stores connector-specific object representations |

| Metaverse | Stores integrated identity representations |

| Synchronization Engine | Evaluates synchronization rules |

| Export | Applies pending changes to connected directories |



This architecture provides controlled identity synchronization between directory systems.



\## 14. Staging Mode



Staging Mode was enabled during the initial configuration.



This allowed the synchronization engine to import and process directory objects without exporting the pending changes.



\### Initial Validation



The Synchronization Service Manager was used to inspect:



\- Full Import operations.

\- Full Synchronization operations.

\- Delta Import operations.

\- Delta Synchronization operations.

\- Metaverse objects.

\- Connector relationships.

\- Pending exports.



Four person objects were identified in the Metaverse.



The expected pending exports consisted of four users and four departmental security groups.



No unexpected modifications or deletions were identified during the pending export review.



Staging Mode was subsequently disabled to enable active synchronization.



\## 15. Initial Identity Synchronization



After disabling Staging Mode, the selected Active Directory identities and groups were exported to Microsoft Entra ID.



\### Validation Results



| Object Type | Expected Objects | Observed Result |

|---|---|---|

| Active Directory users | 4 | Synchronized |

| Active Directory security groups | 4 | Synchronized |

| Department attributes | Configured values | Synchronized |

| Group memberships | Departmental memberships | Synchronized |

| Identity source | On-premises AD | Confirmed |



The synchronization scope was restricted to the NovaCorp Organizational Unit.



Existing cloud-only users remained outside this on-premises synchronization scope.



\## 16. Password Hash Synchronization



Password Hash Synchronization (PHS) enables users to authenticate to Microsoft Entra ID using the same password as their on-premises Active Directory account.



Microsoft Entra Connect processes the Active Directory password hash and synchronizes a derived hash to Microsoft Entra ID.



Plaintext passwords are not synchronized.



The original Active Directory NT password hash is not directly stored in Microsoft Entra ID.



\### Authentication Architecture



```mermaid

flowchart TD

&#x20;   AD\["Active Directory Account"]

&#x20;   HASH\["AD Password Hash"]

&#x20;   CONNECT\["Microsoft Entra Connect"]

&#x20;   DERIVED\["Derived Password Hash"]

&#x20;   ENTRA\["Microsoft Entra ID"]

&#x20;   USER\["Hybrid User"]

&#x20;   APP\["Cloud Application"]



&#x20;   AD --> HASH

&#x20;   HASH --> CONNECT

&#x20;   CONNECT --> DERIVED

&#x20;   DERIVED --> ENTRA

&#x20;   USER -->|Cloud authentication| ENTRA

&#x20;   ENTRA --> APP

```



Cloud authentication is performed by Microsoft Entra ID using the synchronized password hash.



A live connection to the on-premises domain controller is not required for each cloud authentication request.



\## 17. Password Hash Synchronization Validation



\### Initial Authentication Test



Lucas Moreau authenticated to Microsoft Entra ID using his on-premises Active Directory password.



The cloud authentication test succeeded.



\### Password Change Test



Julie's password was reset in Active Directory.



After password synchronization, the updated password was successfully used for cloud authentication.



| Test Scenario | Result |

|---|---|

| Cloud authentication using AD password | Passed |

| On-premises password reset | Completed |

| Updated password accepted in the cloud | Passed |

| Previous password rejection | Not independently verified |



Password synchronization operates separately from the standard object synchronization cycle.



The exact password synchronization delay was not measured.



\## 18. Attribute Synchronization



An identity attribute modification was performed to validate automatic synchronization.



\### Test Scenario



The job title of Lucas Moreau was updated in Active Directory.



| Attribute | Initial Value | Updated Value |

|---|---|---|

| Job title | HR Assistant | Senior HR Analyst |



The standard scheduled synchronization process was used.



\### Observed Synchronization Operations



\- Delta Import from Active Directory.

\- Delta Import from Microsoft Entra ID.

\- Delta Synchronization.

\- Export operations.

\- Updated Metaverse identity attributes.

\- Updated Microsoft Entra user attributes.



The modified job title was subsequently confirmed in Microsoft Entra ID.



This test demonstrated automatic synchronization of identity attribute changes.



\## 19. Hybrid Account Lifecycle Management



An account disablement test was performed using Nicolas Roux.



\### Test Scenario



1\. Disable the user account in Active Directory.

2\. Allow the synchronization process to execute.

3\. Verify the synchronized cloud account status.

4\. Attempt new cloud authentication.



\### Results



| Operation | Observed Result |

|---|---|

| Disable account in Active Directory | Successful |

| Synchronize account status | Confirmed |

| New cloud authentication | Denied as expected |



The test demonstrated that an on-premises account lifecycle change can affect cloud authentication.



Immediate termination of existing cloud sessions was not independently tested.



\## 20. Hybrid RBAC Integration



Synchronized Active Directory security groups were assigned to the existing NovaCorp OIDC Enterprise Application.



\### Application Role Mapping



| Active Directory Group | Application Role |

|---|---|

| AD-HR | Manager |

| AD-IT | Admin |

| AD-Management | Reader |

| AD-Finance | No assignment |



\### Authorization Architecture



```mermaid

flowchart LR

&#x20;   USER\["AD User"]

&#x20;   ADGROUP\["AD Security Group"]

&#x20;   SYNC\["Entra Connect Sync"]

&#x20;   CLOUDGROUP\["Synchronized Group"]

&#x20;   SP\["Enterprise Application"]

&#x20;   ROLE\["Application Role"]

&#x20;   APP\["OIDC Application"]



&#x20;   USER --> ADGROUP

&#x20;   ADGROUP --> SYNC

&#x20;   SYNC --> CLOUDGROUP

&#x20;   CLOUDGROUP --> SP

&#x20;   SP --> ROLE

&#x20;   ROLE --> APP

```



Application access is managed through synchronized group memberships rather than direct individual application assignments.



\### Validation Results



| User | Expected Access | Result |

|---|---|---|

| Lucas Moreau | Manager | Passed |

| Sophie Garcia | Reader | Passed |

| Julie Petit | No application assignment | Denied as expected |



The IT test identity was disabled during the separate account lifecycle test.



A complete hybrid departmental transfer scenario was not performed.



See \[Role-Based Access Control](../05-RBAC/).



\## 21. Password Writeback



Password Writeback extends Self-Service Password Reset to synchronized Active Directory identities.



It allows supported cloud password reset operations to update the corresponding on-premises Active Directory account.



\### Password Writeback Architecture



```mermaid

sequenceDiagram

&#x20;   actor U as Hybrid User

&#x20;   participant SSPR as Entra SSPR

&#x20;   participant CONNECT as Entra Connect

&#x20;   participant AD as Active Directory



&#x20;   U->>SSPR: Request password reset

&#x20;   SSPR->>U: Verify identity

&#x20;   U->>SSPR: Complete verification

&#x20;   U->>SSPR: Submit new password

&#x20;   SSPR->>CONNECT: Password writeback request

&#x20;   CONNECT->>AD: Reset AD password

&#x20;   AD->>AD: Evaluate password policy

&#x20;   AD-->>CONNECT: Operation result

&#x20;   CONNECT-->>SSPR: Reset result

&#x20;   SSPR-->>U: Password reset confirmation

```



The password reset must satisfy applicable on-premises Active Directory password policies.



\## 22. Password Writeback Configuration



\### Microsoft Entra Connect



Password Writeback was enabled through the optional features configuration.



Password Hash Synchronization remained enabled.



\### Microsoft Entra ID



The on-premises integration settings were configured to allow password writeback for synchronized users.



| Parameter | Configuration |

|---|---|

| Password Hash Synchronization | Enabled |

| Password Writeback | Enabled |

| SSPR security group | TEST-SSPR |

| Hybrid test identity | Lucas Moreau |

| Registered authentication methods | Microsoft Authenticator and SMS |

| Cloud Sync writeback | Not enabled |



The Microsoft Entra Connect agent configuration was confirmed in the password reset integration interface.



\## 23. Active Directory Connector Permissions



The permissions of the AD connector service account were reviewed.



The relevant password writeback permissions include:



\- Reset Password.

\- Write pwdLastSet.

\- Write lockoutTime.



The required effective permissions were confirmed during the laboratory review.



No additional manual permission changes were required during the successful test.



The connector service account identity is not disclosed in this repository.



\## 24. Password Policy Troubleshooting



The initial hybrid password reset attempt returned a password policy error.



The Active Directory default domain password policy was inspected.



```powershell

Get-ADDefaultDomainPasswordPolicy

```



\### Observed Password Policy



| Parameter | Observed Value |

|---|---|

| Complexity enabled | True |

| Minimum password length | 7 characters |

| Minimum password age | 1 day |

| Maximum password age | 42 days |

| Password history count | 24 |

| Reversible encryption | Disabled |



The user's password modification timestamp was also inspected.



```powershell

Get-ADUser lucas.moreau `

&#x20;   -Properties PasswordLastSet |

&#x20;   Select-Object Name,PasswordLastSet

```



A resultant fine-grained password policy was checked.



```powershell

Get-ADUserResultantPasswordPolicy `

&#x20;   -Identity lucas.moreau

```



No resultant fine-grained password policy was returned.



The minimum password age was investigated as a potential cause of the reset failure.



The exact remediation applied before the successful reset was not independently recorded.



The password policy values above represent the observed configuration before remediation, not necessarily the final configuration.



\## 25. Password Writeback Validation



After troubleshooting, Lucas successfully reset his password using the Microsoft Entra Self-Service Password Reset portal.



The new password was then validated directly against on-premises Active Directory.



\### Credential Validation



An initial interactive logon test on the domain controller was rejected because the standard user did not have the required logon rights.



Rather than granting unnecessary interactive logon privileges, direct directory credential validation was performed.



```powershell

Add-Type -AssemblyName `

&#x20;   System.DirectoryServices.AccountManagement



$context = New-Object `

&#x20;   System.DirectoryServices.AccountManagement.PrincipalContext(

&#x20;       'Domain',

&#x20;       'novacorp.local'

&#x20;   )



$cred = Get-Credential `

&#x20;   -UserName 'lucas.moreau' `

&#x20;   -Message 'Enter the new password'



$context.ValidateCredentials(

&#x20;   'lucas.moreau',

&#x20;   $cred.GetNetworkCredential().Password

)

```



\### Observed Result



```text

True

```



This confirmed that the password reset performed through Microsoft Entra ID had successfully updated the corresponding on-premises Active Directory credentials.



No actual password is stored in this repository.



\## 26. PHS vs Password Writeback



| Characteristic | Password Hash Synchronization | Password Writeback |

|---|---|---|

| Primary purpose | Cloud authentication | Hybrid password reset |

| Direction | Active Directory to Entra ID | Entra ID to Active Directory |

| Source operation | On-premises password change | Supported cloud password reset |

| Synchronized information | Derived password hash | Secure password reset operation |

| Laboratory status | Validated | Validated |



Both capabilities provide complementary hybrid password management functionality.



\## 27. Hybrid Identity Troubleshooting



\### Domain Controller Initialization



Initial DFS Replication warnings were investigated.



Subsequent events confirmed SYSVOL initialization.



Required domain controller services and targeted diagnostic tests were successful.



\### Microsoft Entra Connect Authentication



An authentication error occurred during the initial Microsoft Entra Connect configuration.



HTTPS connectivity to Microsoft cloud endpoints was verified.



The configuration process subsequently continued successfully.



The exact cause of the initial authentication error was not established.



\### UPN Suffix Verification



The synchronization wizard displayed a UPN suffix verification warning.



The intended cloud-compatible UPN suffix was configured on the test identities.



Subsequent identity exports and cloud authentication succeeded.



The exact cause of the warning was not established.



\### Synchronization PowerShell Module



The ADSync PowerShell module could not be imported through the initial command.



Synchronization operations were instead monitored using Synchronization Service Manager.



The PowerShell module issue was not independently resolved.



\### Attribute Propagation



An identity attribute update was not immediately visible in Microsoft Entra ID.



Synchronization operations and Metaverse attributes were inspected.



The updated job title was subsequently confirmed in the cloud.



\### Password Writeback



The initial reset failure was investigated through:



\- Active Directory password policy.

\- User password modification timestamp.

\- Fine-grained password policy.

\- Connector account permissions.

\- Password Writeback configuration.



The final cloud-to-on-premises password reset was successfully validated.



\## 28. Hybrid Identity Security Considerations



\- Restrict synchronization to authorized Organizational Units.

\- Protect Microsoft Entra Connect infrastructure.

\- Apply least privilege to connector and administrative accounts.

\- Protect directory synchronization credentials.

\- Monitor synchronization errors and unexpected exports.

\- Enable accidental deletion protection.

\- Use supported Microsoft Entra Connect versions.

\- Monitor identity lifecycle changes.

\- Review synchronized group assignments.

\- Apply MFA and Conditional Access to cloud authentication.

\- Protect privileged Active Directory accounts.

\- Maintain appropriate password policies.

\- Validate Password Writeback permissions.

\- Implement backup and recovery procedures.

\- Deploy redundant identity infrastructure where required.



These recommendations describe production practices rather than additional completed laboratory implementations.



\## 29. Validation Summary



| Test ID | Test Scenario | Result |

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



\## 30. Laboratory Limitations



\- A single domain controller was deployed.

\- Microsoft Entra Connect was installed on the domain controller.

\- High availability and disaster recovery were not implemented.

\- Inter-domain-controller replication was not tested.

\- Seamless SSO was not enabled.

\- Pass-through Authentication was not implemented.

\- Active Directory Federation Services was not implemented.

\- Microsoft Entra Cloud Sync was not implemented.

\- Hybrid Microsoft Entra Join was not implemented.

\- The ADSync PowerShell module issue was not resolved.

\- The exact final password policy remediation was not recorded.

\- Immediate termination of existing cloud sessions was not validated.

\- The final Entra Connect version and connector authentication method were not independently recorded.

\- Production backup and recovery procedures were outside the laboratory scope.



\## 31. Related Modules



\- \[Architecture](../01-Architecture/)

\- \[Identity Management](../02-Identity-Management/)

\- \[Authentication and Access Security](../03-Authentication/)

\- \[SSO and Identity Federation](../04-SSO-Federation/)

\- \[Role-Based Access Control](../05-RBAC/)

\- \[Identity Governance](../07-Identity-Governance/)

\- \[Device Management](../09-Device-Management/)

\- \[Audit and Monitoring](../10-Audit-Monitoring/)



\## 32. Skills Demonstrated



\- Hybrid Identity Management

\- Windows Server 2022

\- Active Directory Domain Services

\- Active Directory DNS

\- Domain Controller Administration

\- Organizational Unit Management

\- Active Directory Security Groups

\- User Principal Name Configuration

\- Microsoft Entra Connect Sync

\- Synchronization Service Manager

\- Connector Space and Metaverse Analysis

\- Staging Mode

\- Password Hash Synchronization

\- Password Writeback

\- Hybrid Self-Service Password Reset

\- Identity Attribute Synchronization

\- Hybrid Account Lifecycle Management

\- Hybrid Role-Based Access Control

\- Active Directory PowerShell Administration

\- Directory Credential Validation

\- Identity Synchronization Troubleshooting

\- Hybrid IAM Security Architecture



