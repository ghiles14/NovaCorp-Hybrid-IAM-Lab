# Identity Management



## 1. Overview



This module implements centralized identity management using Microsoft Entra ID.



The objective is to organize enterprise identities, manage user attributes and automate group membership according to business departments.



## 2. Objectives



- Create and manage cloud identities.

- Organize users according to business departments.

- Configure static and dynamic security groups.

- Automate group membership using user attributes.

- Support group-based access control.



## 3. User Inventory



The following fictional identities were used in the laboratory.



| User | Department | Job Title |
|---|---|---|
| Alice Martin | HR | HR Manager |
| Thomas Bernard | Finance | Finance Employee |
| Sarah Laurent | IT | IT Employee |
| David Robert | Management | Management Employee |
| Emma Dubois | HR / Finance | HR Assistant at onboarding |



Job titles are illustrative where the exact configured value was not recorded.



## 4. Identity Attributes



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



## 5. Static Security Groups



Four static security groups were created.



| Group | Department | Membership Type |
|---|---|---|
| HR | Human Resources | Assigned |
| FIN | Finance | Assigned |
| IT | Information Technology | Assigned |
| MGT | Management | Assigned |



These groups were used for application assignments and access management.



Initial group membership was managed manually. Selected membership changes were later automated through Lifecycle Workflows.



## 6. Dynamic Security Groups



Dynamic security groups were configured using attribute-based membership rules.



| Group | Membership Rule |
|---|---|
| TEST-DYNAMIC-HR | (user.department -eq "HR") |
| TEST-DYNAMIC-FIN | (user.department -eq "Finance") |
| TEST-DYNAMIC-IT | (user.department -eq "IT") |
| TEST-DYNAMIC-MGT | (user.department -eq "Management") |



### Configuration Procedure



1\. Open the Microsoft Entra admin center.

2\. Navigate to Groups.

3\. Create a new security group.

4\. Select Dynamic User as the membership type.

5\. Configure the membership rule.

6\. Save the group.

7\. Verify membership processing.



### Membership Processing



```mermaid

flowchart TD

    USER["User Identity"]

    ATTR["Department Attribute"]

    RULE["Dynamic Membership Rule"]

    EVAL{"Rule Matches?"}

    ADD["Include User in Group"]

    REMOVE["Exclude User from Group"]



    USER --> ATTR

    ATTR --> RULE

    RULE --> EVAL

    EVAL -->|Yes| ADD

    EVAL -->|No| REMOVE

```



Dynamic group membership is evaluated automatically by Microsoft Entra ID.



Membership updates are asynchronous and may require processing time.



## 7. Department Change Scenario



### Test Case: Identity Mobility



Alice Martin was used to evaluate dynamic membership updates.



Initial configuration:



- Department: HR

- Dynamic group: TEST-DYNAMIC-HR



The department attribute was changed from HR to Finance.



Expected behavior:



- Removal from TEST-DYNAMIC-HR.

- Addition to TEST-DYNAMIC-FIN.

- Automatic membership evaluation without manual group administration.



The dynamic membership update was successfully tested.



```mermaid

flowchart LR

    A["Department: HR"]

    B["TEST-DYNAMIC-HR"]

    C["Department: Finance"]

    D["TEST-DYNAMIC-FIN"]



    A --> B

    A -->|Attribute Update| C

    C --> D

    C -.->|Remove Membership| B

```



Static group membership does not automatically change when the department attribute changes.



Lifecycle Workflows were subsequently implemented to automate selected static group membership changes.



## 8. Static vs Dynamic Groups



| Feature | Static Groups | Dynamic Groups |
|---|---|---|
| Membership | Explicit assignment | Attribute-based rules |
| Automatic evaluation | No | Yes |
| Manual administration | Supported | Membership managed by rules |
| Attribute-based membership | No | Yes |
| Application assignment | Supported | Supported for applicable scenarios |
| Lifecycle automation | External automation or workflows | Automatic rule evaluation |



## 9. Security Considerations



- Apply the principle of least privilege.

- Use dedicated administrative identities.

- Avoid unnecessary permanent administrative permissions.

- Protect sensitive identity attributes.

- Use group-based application assignments.

- Validate dynamic membership rules before production deployment.

- Monitor identity and group membership changes.

- Avoid embedding credentials in administration scripts.



## 10. Validation Results



| Test ID | Test Scenario | Result |
|---|---|---|
| IDM-01 | Cloud identity creation | Passed |
| IDM-02 | Static security group creation | Passed |
| IDM-03 | Static group membership assignment | Passed |
| IDM-04 | Dynamic security group creation | Passed |
| IDM-05 | Attribute-based membership evaluation | Passed |
| IDM-06 | Department change and dynamic membership update | Passed |



## 11. Laboratory Limitations



- The environment contains fictional test identities.

- A complete enterprise HR information system was not integrated.

- SCIM provisioning was not implemented.

- Dynamic group membership processing is not instantaneous.

- The complete planned employee population was not independently verified.



## 12. Related Modules



- [Authentication](../03-Authentication/)

- [Role-Based Access Control](../05-RBAC/)

- [Identity Governance](../07-Identity-Governance/)

- [Hybrid Identity](../08-Hybrid-Identity/)



## 13. Skills Demonstrated



- Microsoft Entra ID administration

- Identity attribute management

- Static and dynamic security groups

- Attribute-based membership rules

- Group-based access management

- Identity lifecycle fundamentals

- Least privilege


## Implementation Evidence

### 1. Microsoft Entra ID User Inventory

![Entra ID Users](screenshots/01-entra-id-users.png)

Centralized identity management showing cloud-only users and users synchronized from on-premises Active Directory.

### 2. User Identity Attributes

![User Attributes](screenshots/02-user-attributes.png)

Management of organizational attributes, including department, job title, company, employee type and account status.

### 3. Static Security Groups

![Static Security Groups](screenshots/03-static-security-groups.png)

Department-based security groups using assigned membership to support organizational access management.

### 4. Dynamic Membership Rule

![Dynamic Membership Rule](screenshots/04-dynamic-membership-rule.png)

Attribute-based group membership using the following rule:

```text
(user.department -eq "HR")
```

Microsoft Entra ID evaluates user attributes to determine dynamic group membership.

### 5. Dynamic Group Membership

![Dynamic Group Members](screenshots/05-dynamic-group-members.png)

Inspection of the resulting membership of the dynamic security group.

