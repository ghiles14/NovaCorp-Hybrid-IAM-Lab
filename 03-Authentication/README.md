# Authentication and Access Security



## 1. Overview



This module implements identity-based access security using Microsoft Entra ID.



The objective is to strengthen authentication, enable secure password recovery and enforce contextual access policies based on Zero Trust principles.



## 2. Objectives



- Implement Multi-Factor Authentication (MFA).

- Configure Microsoft Authenticator.

- Enable Self-Service Password Reset (SSPR).

- Implement Conditional Access policies.

- Evaluate geographic access restrictions.

- Explore authentication strengths.

- Analyze authentication and access control logs.



## 3. Multi-Factor Authentication (MFA)



### Configuration



Microsoft Authenticator was configured as an authentication method in Microsoft Entra ID.



| Parameter | Configuration |
|---|---|
| Authentication method | Microsoft Authenticator |
| Test user | Alice Martin |
| Authentication mechanism | Push notification |
| Number Matching | Enabled |
| Identity Provider | Microsoft Entra ID |



### Implementation



1\. Open the Microsoft Entra admin center.

2\. Navigate to Authentication Methods.

3\. Enable Microsoft Authenticator.

4\. Configure the authentication method scope.

5\. Register the test user's mobile device.

6\. Scan the registration QR code.

7\. Complete the Number Matching challenge.

8\. Verify the registered authentication method.

9\. Test authentication using Conditional Access.



### Authentication Flow



```mermaid

flowchart TD

    USER["User"]

    LOGIN["Username and Password"]

    ENTRA["Microsoft Entra ID"]

    CA["Conditional Access Evaluation"]

    MFA["Microsoft Authenticator"]

    CHECK{"MFA Successful?"}

    ACCESS["Access Granted"]

    DENIED["Access Denied"]



    USER --> LOGIN

    LOGIN --> ENTRA

    ENTRA --> CA

    CA --> MFA

    MFA --> CHECK

    CHECK -->|Yes| ACCESS

    CHECK -->|No| DENIED

```



This diagram illustrates a sign-in requiring MFA, assuming all other access conditions are satisfied.



### Validation



The test user successfully registered Microsoft Authenticator and completed a Number Matching challenge.



MFA enforcement was subsequently validated through Conditional Access and sign-in logs.



## 4. Self-Service Password Reset (SSPR)



### Configuration



A dedicated security group was created to control the scope of password reset functionality.



| Parameter | Configuration |
|---|---|
| Security group | TEST-SSPR |
| Initial test user | Alice Martin |
| SSPR scope | Selected |
| Required authentication methods | 2 |
| Registered methods | Microsoft Authenticator and SMS |
| Negative test user | Thomas Bernard |



### Implementation



1\. Create the TEST-SSPR security group.

2\. Add the authorized test user.

3\. Enable SSPR for the selected group.

4\. Configure the required authentication methods.

5\. Enable the appropriate authentication methods.

6\. Register Microsoft Authenticator and a phone number.

7\. Access the Microsoft password reset portal.

8\. Complete identity verification.

9\. Reset the password.

10\. Verify the corresponding audit events.



### Password Reset Flow



```mermaid

flowchart TD

    USER["Password Reset Request"]

    SCOPE{"User in SSPR Scope?"}

    VERIFY["Identity Verification"]

    CHECK{"Verification Successful?"}

    RESET["Set New Password"]

    AUDIT["Audit Event"]

    DENIED["Request Denied"]



    USER --> SCOPE

    SCOPE -->|Yes| VERIFY

    SCOPE -->|No| DENIED

    VERIFY --> CHECK

    CHECK -->|Yes| RESET

    CHECK -->|No| DENIED

    RESET --> AUDIT

```



### Validation Results



| Scenario | Expected Result | Observed Result |
|---|---|---|
| Alice requests password reset | Password reset permitted | Passed |
| Thomas requests password reset | Password reset denied | Passed |
| Successful password reset | Audit event generated | Passed |



### Audit Events



The following successful events were observed:



- Self-service password reset flow activity progress.

- Reset password (self-service).



The exact verification sequence used during the successful reset was not independently recorded.



SSPR was later extended to synchronized Active Directory identities using Password Writeback.



See [Hybrid Identity](../08-Hybrid-Identity/).



## 5. Conditional Access



Conditional Access evaluates identity, application, network and device signals to enforce access policies.



### Policy Evaluation



```mermaid

flowchart TD

    REQUEST["Access Request"]

    SIGNALS["User, Application, Network and Device Signals"]

    POLICY["Conditional Access Policies"]

    EVAL{"Policy Evaluation"}

    GRANT["Grant Access"]

    CONTROL["Require Security Controls"]

    BLOCK["Block Access"]

    CHECK{"Controls Satisfied?"}



    REQUEST --> SIGNALS

    SIGNALS --> POLICY

    POLICY --> EVAL

    EVAL --> GRANT

    EVAL --> CONTROL

    EVAL --> BLOCK

    CONTROL --> CHECK

    CHECK -->|Yes| GRANT

    CHECK -->|No| BLOCK

```



Multiple applicable policies are evaluated together. A blocking policy takes precedence over grant requirements.



## 6. CA001 - Require MFA



### Policy Configuration



| Parameter | Configuration |
|---|---|
| Policy name | CA001 - Require MFA |
| Target user | Alice Martin |
| Target resources | All resources |
| Grant control | Require multifactor authentication |
| Initial state | Report-only |
| Test enforcement state | On |



### Implementation



1\. Create a Conditional Access policy.

2\. Select the pilot user.

3\. Select all target resources.

4\. Configure the MFA grant control.

5\. Enable Report-only mode.

6\. Evaluate the policy using What If.

7\. Review sign-in logs.

8\. Enable policy enforcement.

9\. Test authentication with Microsoft Authenticator.



### Validation



The policy was initially evaluated in Report-only mode.



Observed result:



- Report-only: User action required.



After enabling enforcement, the test user successfully completed an MFA challenge.



Successful MFA and Conditional Access results were observed during the laboratory.



Security Defaults were disabled during the enforcement test because they cannot be used together with custom Conditional Access policies.



The final tenant-wide Security Defaults configuration was not independently verified.



## 7. CA003 - Block Outside France



### Named Location



A country-based Named Location was created.



| Parameter | Configuration |
|---|---|
| Name | LOC - France |
| Location type | Country-based |
| Country | France |
| Location determination | IP address |



### Policy Configuration



| Parameter | Configuration |
|---|---|
| Policy name | CA003 - Block Outside France |
| Target user | Alice Martin |
| Target resources | All resources |
| Included locations | Any location |
| Excluded location | LOC - France |
| Access control | Block access |
| Policy state | Report-only |



### Policy Logic



```mermaid

flowchart TD

    LOGIN["Sign-in Request"]

    LOCATION{"IP Location in France?"}

    EXCLUDE["Policy Not Applicable"]

    BLOCK["Block Policy Applicable"]

    REPORT["Report-only Evaluation"]



    LOGIN --> LOCATION

    LOCATION -->|Yes| EXCLUDE

    LOCATION -->|No| BLOCK

    BLOCK --> REPORT

```



### What If Validation



| Simulated Location | Expected Policy Result |
|---|---|
| France | Policy not applicable |
| Germany | Block policy applicable |



Both scenarios were evaluated successfully using the What If tool.



The policy was not validated through an actual connection from outside France.



IP-based geographic restrictions are not a guarantee of the user's physical location.



## 8. Authentication Strengths



Authentication Strengths were explored to understand how Conditional Access can restrict the authentication methods accepted for resource access.



| Authentication Strength | Purpose |
|---|---|
| Multifactor authentication | Require accepted MFA combinations |
| Passwordless MFA | Require supported passwordless methods |
| Phishing-resistant MFA | Require phishing-resistant authentication methods |



A Passwordless MFA scenario was explored, including the passkey registration prompt.



A complete passwordless or phishing-resistant authentication test was not finalized.



## 9. CA006 - Require Compliant Device



This policy integrates Microsoft Entra Conditional Access with Microsoft Intune.



| Parameter | Configuration |
|---|---|
| Policy name | CA006 - Require Compliant Device |
| Target user | Alice Martin |
| Target resources | Office 365 |
| Device platform | Windows |
| Grant control | Require device to be marked as compliant |
| Initial state | Report-only |
| Test enforcement state | On |



### Validation



| Device Scenario | Observed Result |
|---|---|
| Intune-managed compliant Windows VM | Access granted |
| Unmanaged physical computer | Access denied |
| Entra Registered compliant device | Access granted |
| Entra Joined compliant device | Access granted |



Detailed device configuration is documented in [Device Management](../09-Device-Management/).



## 10. Report-only Mode and What If



### Report-only Mode



Report-only mode evaluates the impact of a Conditional Access policy without enforcing its access controls.



It was used to analyze policy applicability before enabling enforcement.



### What If



The What If tool was used to simulate Conditional Access scenarios based on selected identity and access conditions.



| Feature | Report-only | What If |
|---|---|---|
| Evaluation | Actual sign-in | Simulated conditions |
| Policy enforcement | No | No |
| Primary purpose | Impact assessment | Policy applicability analysis |



## 11. Authentication Monitoring



Microsoft Entra sign-in logs were used to investigate authentication and access control events.



The following information was analyzed:



- User identity.

- Application and target resource.

- Authentication requirement.

- Authentication methods.

- Sign-in status.

- Conditional Access policy results.

- IP address and location.

- Device identity.

- Device compliance status.

- Device management status.

- Correlation ID.

- Authentication error codes.



Failed authentication attempts were also generated to explore unsuccessful sign-in events.



## 12. Validation Summary



| Test ID | Test Scenario | Result |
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



## 13. Security Considerations



- Deploy Conditional Access policies progressively.

- Use dedicated pilot groups before organization-wide enforcement.

- Evaluate policies in Report-only mode.

- Maintain protected emergency access accounts.

- Apply phishing-resistant authentication where appropriate.

- Avoid relying exclusively on geographic restrictions.

- Monitor authentication failures and policy results.

- Protect authentication method registration.

- Review authentication policies periodically.



These are production security recommendations, not a claim that every control was implemented in this laboratory.



## 14. Laboratory Limitations



- Conditional Access policies were primarily tested with pilot identities.

- Geographic restrictions were validated through simulation.

- Passwordless and phishing-resistant authentication were not fully validated.

- Legacy authentication blocking was not implemented.

- Risk-based Conditional Access and Identity Protection were not implemented.

- Emergency access accounts were not independently validated.

- The final tenant-wide authentication policy configuration was not independently verified.



## 15. Skills Demonstrated



- Microsoft Entra authentication administration

- Multi-Factor Authentication

- Microsoft Authenticator

- Self-Service Password Reset

- Conditional Access

- Named Locations

- Authentication Strengths fundamentals

- Report-only policy evaluation

- What If analysis

- Device-based access control

- Authentication troubleshooting

- Security log analysis

- Zero Trust principles


## Implementation Evidence

### 1. Microsoft Authenticator Policy

![Microsoft Authenticator Policy](screenshots/01-authenticator-policy.png)

Microsoft Authenticator enabled for all users, with optional registration and support for multiple authentication modes.

### 2. Registered Authentication Methods

![User Authentication Methods](screenshots/02-user-mfa-methods.png)

Registered authentication methods for Alice Martin, including Microsoft Authenticator, phone-based authentication and Windows Hello for Business.

### 3. Self-Service Password Reset Configuration

![SSPR Configuration](screenshots/03-sspr-configuration.png)

Targeted SSPR deployment using the TEST-SSPR pilot security group.

### 4. Successful Password Reset

![SSPR Audit Success](screenshots/04-sspr-audit-success.png)

Audit evidence confirming a successful self-service password reset for Alice Martin. The logs also demonstrate the recording of failed password reset attempts.

### 5. Conditional Access Policies

![Conditional Access Policies](screenshots/05-conditional-access-policies.png)

Overview of the three Conditional Access policies implemented in the laboratory.

| Policy | State at Capture |
|---|---|
| CA001 - Require MFA - Pilot | Off |
| CA003 - Block Outside France | Report-only |
| CA006 - Require Compliant Device | On |

These states represent the configuration at the time of capture, rather than the state of every previous validation test.

### 6. MFA Conditional Access Policy

![CA001 MFA Policy](screenshots/06-ca001-require-mfa.png)

Pilot Conditional Access policy targeting Alice Martin and all resources.

![CA001 Grant Control](screenshots/06b-ca001-grant-control.png)

Grant control configured to require multifactor authentication.

The policy was temporarily enabled during laboratory testing and was disabled at the time of these captures.

### 7. Geographic Named Location

![France Named Location](screenshots/07-named-location-france.png)

Country-based named location using IPv4 and IPv6 address geolocation, with France selected.

### 8. Conditional Access What If Simulation

![What If Configuration](screenshots/08-conditional-access-what-if.png)

Simulated sign-in scenario targeting Office 365 Exchange Online using Alice Martin's identity and a Windows device.

![What If Evaluation Result](screenshots/08b-conditional-access-what-if-result.png)

Evaluation of a simulated sign-in from Germany, confirming that CA003 is applicable with a Block access grant control.

The policy remains in Report-only mode. This simulation validates the policy logic without demonstrating actual access blocking.

### 9. Successful MFA Sign-in

![MFA Sign-in Success](screenshots/09-mfa-sign-in-success.png)

Successful sign-in with a multifactor authentication requirement satisfied by an existing token claim.

This event demonstrates the reuse of previously established MFA authentication rather than a new Microsoft Authenticator challenge.

### 10. Effective MFA Authentication

Additional validation performed on December 30, 2026, confirmed successful multifactor authentication for Alice Martin.

The authentication details demonstrate two successful authentication steps:

- Cloud password authentication.
- Mobile application notification.

![Effective MFA Authentication](screenshots/10-mfa-authentication-details.png)

### 11. Conditional Access MFA Enforcement

The sign-in evaluation confirms that the CA001 - Require MFA - Pilot policy was successfully enforced.

The authentication event also records the SignInFrequency session control.

![CA001 Enforcement Success](screenshots/11-ca001-enforcement-success.png)

Unlike the earlier sign-in event where the MFA requirement was satisfied by an existing token claim, this test confirms an actual multifactor authentication sequence.
