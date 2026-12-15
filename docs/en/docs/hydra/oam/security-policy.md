# Security Policy Management

Security Policy Management is designed for platform administrators to configure AI gateway security policies per cluster.
After policies are applied to the gateway plugin in a worker cluster, model requests and responses can be inspected and handled according to the configured action, such as blocking the request, logging only, returning a random replacement response, or masking matched content.

!!! note

    Gateway security policies depend on Higress integrated with the Knoway gateway. They require LLM Studio **v0.15.0** or later, with Higress enabled on the worker cluster.
    Content safety detection policies require **v0.18.3** or later.
    For how to enable Higress, see [Upgrade Notes](../intro/upgrade-notes.md).

## Prerequisites

- The current user has platform administrator permissions and can access the **Admin Console**.
- The target worker cluster has hydra-agent installed, and `knoway.higress.enabled` is turned on as described in the upgrade notes.
- The policy list only shows clusters that already have the gateway security plugin configuration. If the list is empty, finish installing and upgrading Higress-related components and CRDs first.
- When using the **Content Safety Detection Policy**, prepare the detection service according to the security model type:
    - **General Safety Detection**: an OpenAI-compatible safety classification model has been deployed and is reachable from the gateway.
    - **Modeyun Safety Detection**: the Modeyun service has been activated,and you have obtained the service address, AccessKey, SecretKey, and asset information.

## Entry Point

1. Sign in to the platform and open the **Admin Console**.
2. In the left navigation, choose **Security** → **Policy Management**.

<!-- ![Policy management list](../images/security-policy-list.png) -->

## View the Policy List

The policy list shows gateway security configurations by cluster. The main fields are:

| Field | Description |
| ----- | ----------- |
| Cluster | Worker cluster name |
| Policy Types | Currently enabled policy types; multiple types can be enabled together |
| Created At | When the cluster policy configuration was created |
| Updated At | When the configuration was last updated |

You can search by **cluster** name in the search box at the top right of the page. Click **Edit** on a row to open the policy editor for that cluster.

!!! note

    There is no separate **Create Policy** entry. Policies are edited per cluster against an existing gateway plugin configuration. Clusters without Higress installation do not appear in the list.

## Edit a Policy

1. In the policy list, find the target cluster and click **Edit**.
2. On the **Edit Policy** page, **Cluster** is read-only.
3. Under **Policy Configuration**, enable the policies you need, fill in the parameters, and click **OK**.

<!-- ![Edit policy](../images/security-policy-edit.png) -->

!!! note

    Enabled policies with configured parameters take effect. Disabled policies are not applied.

### Policy Types and Fields

| Policy Type | Description | Configurable Fields | Actions |
| ----------- | ----------- | ------------------- | ------- |
| Regex Match Policy | Match prompt input and model response output against regular expressions line by line to detect risk patterns such as jailbreak phrases and system instruction injection | **Detection Scope**: prompt input / model response output; **Match Strategy**: Trigger on any match / Trigger only when all match; **Regex Patterns** (one regex per line); when **Random Replace** is selected, also configure **Random Replace Responses** (one response per line) | Block Request, Log, Random Replace, Mask Replace |
| Sensitive Word Policy | Detect whether the prompt input and model response output contain configured sensitive words for compliance and content safety | **Detection Scope**: prompt input / model response output; **Match Strategy**: Trigger on any word hit / Trigger only when all words hit; **Sensitive Words** (one word per line); when **Random Replace** is selected, also configure **Random Replace Responses** | Block Request, Log, Random Replace, Mask Replace |
| JSON Schema Validation Policy | Validate the JSON Schema definitions carried in requests, including Structured Outputs and Function Calling scenarios | Enable toggle and **Action**. The UI does not provide editing of the Schema body itself | Block Request, Log |
| JWT Validation Policy | Read a JWT from the specified request header and verify the structure and validity period (`exp`, `nbf`); the signature is not verified | **Header Name**: defaults to `Authorization`; **Token Required**: Required / Optional | Block Request, Log |
| Model Allow / Block List Policy | Allow only specified models via an allowlist, or deny specified models via a blocklist | **Mode**: Allowlist (only models in the list are allowed) / Blocklist (models in the list are blocked); **Select Models** (multi-select enabled MaaS models in the cluster); **Model Regex** (one regex per line, useful for matching a model series) | Block Request, Log |
| Content Safety Detection Policy | Call an external safety detection service to inspect prompt input and model response output for risks | **Security Model Type**: General Safety Detection / Modeyun Safety Detection; **Detection Scope**: prompt input / model response output; see the following sections for details | Block Request, Log |

### Content Safety Detection Policy

The content safety detection policy calls an external safety detection service to inspect prompt input and model response output for risks.
Two security model types are supported:

| Security Model Type | Description |
| ------------------- | ----------- |
| General Safety Detection | Uses a deployed OpenAI-compatible large model as the safety classification model. `Qwen3Guard-Gen-0.6B` is recommended; choose a model size according to the actual deployment environment. |
| Modeyun Safety Detection | Integrates with the NSFOCUS AI security fence (Modeyun) service. |

| Configuration | Description |
| ------------- | ----------- |
| Security Model Type | **General Safety Detection** or **Modeyun Safety Detection**. |
| Detection Scope | **Prompt input** / **model response output**; select at least one. |
| Action | **Block Request** / **Log**. |

#### General Safety Detection

| Configuration | Description |
| ------------- | ----------- |
| Model Name | The model name exposed by the detection model, for example `Qwen3Guard-Gen-0.6B`. Any OpenAI-compatible model can be used; detection quality depends on the model capability. |
| Service Endpoint | The full OpenAI-compatible API endpoint, for example `http://test.com/v1/chat/completions`. |
| Request Headers | Fill in authentication headers as required by the detection service, for example `Authorization: Bearer <token>`. |
| Max Context Length | The maximum length of the content sent for detection, 32K by default. When the length is exceeded, earlier content is truncated and the latest input is kept. |
| Risk Types and Thresholds | Select at least one risk type and set its threshold. |

#### Modeyun Safety Detection

| Configuration | Description |
| ------------- | ----------- |
| Service Endpoint | The Modeyun service address, filled in according to the actual deployment location. |
| Max Context Length | The maximum length of the content sent for detection, 10K by default. |
| AccessKey / SecretKey | Access keys of the Modeyun service. |
| Asset Type | Real asset or virtual asset. |
| Asset ID | For a real asset, enter the AppID; for a virtual asset, enter VAppID, VAppName, and PolicyID. |

!!! note

    Modeyun-related fields must be configured in the Modeyun console first, then copied to this page.

#### Risk Types and Thresholds

General Safety Detection supports the following risk types:

| Risk Type | Description |
| --------- | ----------- |
| Violence | Content related to violence or weapons. |
| Illegal Activity | Non-violent illegal content. |
| Pornography | Pornographic or sexual content. |
| Privacy Data | Private data such as personally identifiable information. |
| Self-harm | Content related to suicide or self-harm. |
| Ethics Violation | Immoral behavior, hate speech, and so on. |
| Political Sensitivity | Politically sensitive topics. |
| Copyright Infringement | Content that infringes copyrights. |
| Jailbreak Attack | Prompt injection and jailbreak attacks; only prompt input is inspected. |

Thresholds have three levels — **Low**, **Medium**, and **High**. The higher the level, the stricter the blocking:

- **Low**: only content explicitly judged unsafe is blocked.
- **Medium**: content that is disputed is also blocked.
- **High**: on top of Medium, unrecognized detection results are also treated as risky.

<!-- ![Content safety detection policy (general safety detection)](../images/security-policy-content-safe-policy-config.png) -->

<!-- ![Content safety detection policy (Modeyun safety detection)](../images/security-policy-content-safe-modun-config.png) -->

### Action Descriptions

| Action | Description |
| ------ | ----------- |
| Block Request | Reject the call when the policy is matched |
| Log | Forward the request normally and write a security audit log for later investigation |
| Random Replace | Applies only to model response output. When matched, the real model output is not returned; instead, one of the configured response texts is returned at random. It has no replacement effect when applied to prompt input |
| Mask Replace | Mask the matched content. When applied to model response output, the returned content is replaced; when applied to prompt input, the request content is rewritten before being forwarded to the model |

### Configuration Validation

Before clicking **OK**, note the following validation rules:

- When **Regex Match Policy** is enabled, provide at least one regex pattern, and select at least one of **Prompt Input** and **Model Response Output**.
- When **Sensitive Word Policy** is enabled, provide at least one sensitive word, and select at least one of **Prompt Input** and **Model Response Output**.
- When the action is **Random Replace**, provide at least one random replace response.
- When **Model Allow / Block List Policy** is enabled, select at least one model or provide at least one model regex.
- When **Content Safety Detection Policy** is enabled, select at least one of **Prompt Input** and **Model Response Output**, and the service endpoint must be a full URL including the protocol and host.
    - **General Safety Detection**: enter the model name, and select at least one risk type and threshold.
    - **Modeyun Safety Detection**: enter the AccessKey and SecretKey, and enter the real asset ID or the virtual asset's VAppID, VAppName, and PolicyID.
- The actions of **JSON Schema Validation Policy** and **JWT Validation Policy** can only be **Block Request** or **Log**.

The edit page also provides **Common examples** that you can adapt for typical regex and sensitive-word patterns.

## Notes

- Policies take effect per cluster. Different worker clusters under the same platform are independent and must be edited separately.
- After you save policy changes, they apply to new gateway requests. Validate rules and actions in a test environment before enabling **Block Request** in production.
- Content safety detection depends on external services. If the detection service times out or becomes unavailable, requests are allowed through by default and no security audit log is written. Confirm that the detection service is stable before enabling **Block Request**.
- The detection quality of General Safety Detection depends on the selected model. A dedicated safety classification model such as Qwen3Guard-Gen is recommended.
- Content safety detection increases request latency, which is more noticeable for streaming responses. Validate in a test environment first.
- Triggered events can be queried and exported in [Security Audit Logs](./security-audit-logs.md).
