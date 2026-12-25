\# Identity Management



\## 1. Overview



This module implements centralized identity management using Microsoft Entra ID.



The objective is to organize enterprise identities, manage user attributes and automate group membership according to business departments.



\## 2. Objectives



\- Create and manage cloud identities.

\- Organize users according to business departments.

\- Configure static and dynamic security groups.

\- Automate group membership using user attributes.

\- Support group-based access control.

\- Explore Microsoft Graph PowerShell administration.



\## 3. User Inventory



The following fictional identities were used in the laboratory.



| User | Department | Job Title |

|---|---|---|

| Alice Martin | HR | HR Manager |

| Thomas Bernard | Finance | Finance Employee |

| Sarah Laurent | IT | IT Employee |

| David Robert | Management | Management Employee |

| Emma Dubois | HR / Finance | HR Assistant at onboarding |



Job titles are illustrative where the exact configured value was not recorded.



\## 4. Identity Attributes



The following identity attributes were used or explored during the laboratory.



| Attribute | Purpose |

|---|---|

| displayName | Human-readable identity name |

| userPrincipalName | User sign-in identifier |

| givenName | First name |

| surname | Last name |

| department | Business department |

| jobTitle | Organizational position |

| employeeId | Employee identifier |

| employeeType | Employee classification |

| employeeHireDate | Lifecycle workflow trigger |

| usageLocation | License assignment location |

| accountEnabled | Account activation status |



Identity attributes provide the foundation for automated group membership, access management and lifecycle workflows.



\## 5. Static Security Groups



Four static security groups were created.



| Group | Department | Membership Type |

|---|---|---|

| HR | Human Resources | Assigned |

| FIN | Finance | Assigned |

| IT | Information Technology | Assigned |

| MGT | Management | Assigned |



These groups were used for application assignments and access management.



Initial group membership was managed manually. Selected membership changes were later automated through Lifecycle Workflows.



\## 6. Dynamic Security Groups



Dynamic security groups were configured using attribute-based membership rules.



| Group | Membership Rule |

|---|---|

| TEST-DYNAMIC-HR | (user.department -eq "HR") |

| TEST-DYNAMIC-FIN | (user.department -eq "Finance") |

| TEST-DYNAMIC-IT | (user.department -eq "IT") |

| TEST-DYNAMIC-MGT | (user.department -eq "Management") |



\### Configuration Procedure



1\. Open the Microsoft Entra admin center.

2\. Navigate to Groups.

3\. Create a new security group.

4\. Select Dynamic User as the membership type.

5\. Configure the membership rule.

6\. Save the group.

7\. Verify membership processing.



\### Membership Processing



```mermaid

flowchart TD

&#x20;   USER\["User Identity"]

&#x20;   ATTR\["Department Attribute"]

&#x20;   RULE\["Dynamic Membership Rule"]

&#x20;   EVAL{"Rule Matches?"}

&#x20;   ADD\["Include User in Group"]

&#x20;   REMOVE\["Exclude User from Group"]



&#x20;   USER --> ATTR

&#x20;   ATTR --> RULE

&#x20;   RULE --> EVAL

&#x20;   EVAL -->|Yes| ADD

&#x20;   EVAL -->|No| REMOVE

```



Dynamic group membership is evaluated automatically by Microsoft Entra ID.



Membership updates are asynchronous and may require processing time.



\## 7. Department Change Scenario



\### Test Case: Identity Mobility



Alice Martin was used to evaluate dynamic membership updates.



Initial configuration:



\- Department: HR

\- Dynamic group: TEST-DYNAMIC-HR



The department attribute was changed from HR to Finance.



Expected behavior:



\- Removal from TEST-DYNAMIC-HR.

\- Addition to TEST-DYNAMIC-FIN.

\- Automatic membership evaluation without manual group administration.



The dynamic membership update was successfully tested.



```mermaid

flowchart LR

&#x20;   A\["Department: HR"]

&#x20;   B\["TEST-DYNAMIC-HR"]

&#x20;   C\["Department: Finance"]

&#x20;   D\["TEST-DYNAMIC-FIN"]



&#x20;   A --> B

&#x20;   A -->|Attribute Update| C

&#x20;   C --> D

&#x20;   C -.->|Remove Membership| B

```



Static group membership does not automatically change when the department attribute changes.



Lifecycle Workflows were subsequently implemented to automate selected static group membership changes.



\## 8. Static vs Dynamic Groups



| Feature | Static Groups | Dynamic Groups |

|---|---|---|

| Membership | Explicit assignment | Attribute-based rules |

| Automatic evaluation | No | Yes |

| Manual administration | Supported | Membership managed by rules |

| Attribute-based membership | No | Yes |

| Application assignment | Supported | Supported for applicable scenarios |

| Lifecycle automation | External automation or workflows | Automatic rule evaluation |



\## 9. Microsoft Graph PowerShell



Microsoft Graph PowerShell was installed and used to explore identity administration.



\### Installation



```powershell

Install-Module Microsoft.Graph -Scope CurrentUser

```



\### Read-Only Connection



```powershell

Connect-MgGraph -Scopes "User.Read.All","Group.Read.All"

```



\### Verify Authentication Context



```powershell

Get-MgContext

```



\### List Users



```powershell

Get-MgUser -All |

&#x20;   Select-Object DisplayName, UserPrincipalName, Id

```



\### Retrieve Identity Attributes



```powershell

Get-MgUser -All -Property `

&#x20;   "DisplayName,Department,JobTitle,EmployeeId" |

&#x20;   Select-Object DisplayName, Department, JobTitle, EmployeeId

```



\### List Groups



```powershell

Get-MgGroup -All |

&#x20;   Select-Object DisplayName, Id, GroupTypes

```



\### Administrative Connection



A separate connection with user write permissions was explored for provisioning scenarios.



```powershell

Connect-MgGraph -Scopes "User.ReadWrite.All","Group.Read.All"

```



Administrative permissions should only be requested when required.



\### Disconnect



```powershell

Disconnect-MgGraph

```



\## 10. Security Considerations



\- Apply the principle of least privilege.

\- Use dedicated administrative identities.

\- Avoid unnecessary permanent administrative permissions.

\- Protect sensitive identity attributes.

\- Use group-based application assignments.

\- Validate dynamic membership rules before production deployment.

\- Monitor identity and group membership changes.

\- Avoid embedding credentials in administration scripts.



\## 11. Validation Results



| Test ID | Test Scenario | Result |

|---|---|---|

| IDM-01 | Cloud identity creation | Passed |

| IDM-02 | Static security group creation | Passed |

| IDM-03 | Static group membership assignment | Passed |

| IDM-04 | Dynamic security group creation | Passed |

| IDM-05 | Attribute-based membership evaluation | Passed |

| IDM-06 | Department change and dynamic membership update | Passed |

| IDM-07 | Microsoft Graph authentication | Passed |

| IDM-08 | Microsoft Graph user and group retrieval | Passed |

| IDM-09 | Full CSV-based automated provisioning | Not completed |



\## 12. Laboratory Limitations



\- The environment contains fictional test identities.

\- A complete enterprise HR information system was not integrated.

\- Full CSV-based provisioning automation was not completed.

\- SCIM provisioning was not implemented.

\- Dynamic group membership processing is not instantaneous.

\- The complete planned employee population was not independently verified.



\## 13. Related Modules



\- \[Authentication](../03-Authentication/)

\- \[Role-Based Access Control](../05-RBAC/)

\- \[Identity Governance](../07-Identity-Governance/)

\- \[Hybrid Identity](../08-Hybrid-Identity/)

\- \[Administration Scripts](../11-Scripts/)



\## 14. Skills Demonstrated



\- Microsoft Entra ID administration

\- Identity attribute management

\- Static and dynamic security groups

\- Attribute-based membership rules

\- Group-based access management

\- Microsoft Graph PowerShell

\- Identity lifecycle fundamentals

\- Least privilege



