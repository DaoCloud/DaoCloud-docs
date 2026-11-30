# Token Factory Installer Release Notes

This page lists the Release Notes of the Token Factory installer, so that you can
understand the evolution path and feature changes of each version.

## 2026-10-31

### v0.46.0

- **Added** support for deployment on SUSE SLES 15 SP7.
- **Added** support for deployment on openEuler 24.03 LTS.
- **Added** support for managing multiple sub-clusters in the same managed-clusters Git repository.
- **Added** support for using an external GitLab in GitOps mode.
- **Added** support for the GitOps installation mode of Baize Agent, Skoala Agent, and Insight Agent.
- **Fixed** the issue that the `pvcSizeClusterPedia` configuration of Kpanda MySQL did not take effect.
- **Fixed** the installation failure caused by hard links used by the preflight tool across file systems.
- **Fixed** the inconsistency between the default administrator value and Helm when installing Ghippo for the first time in GitOps mode.
- **Fixed** the issue that the Kubean component did not take effect during a Bootstrap Node upgrade, and enabled Kubean by default in the Token Factory manifest.

## 2026-09-30

### v0.45.0

- **Added** support for the Zestu GitOps installation mode.
- **Added** support for the Skoala GitOps installation mode.
- **Added** support for the GitOps installation mode of the Agent component.
- **Added** support for Copilot installation, the GitOps installation mode, and ExistingSecret.
- **Added** support for Insight to use ExistingSecret.
- **Added** support for Ghippo credentials to use an Existing Secret.
- **Fixed** the installation failure caused by the incompatible `--local` parameter used when importing offline images.
- **Fixed** the Service Unit startup failure when Kind uses Podman.
- **Fixed** the issue that the kubectl image registry configuration was not synchronized when upgrading the Redis Cluster Operator.

## 2026-08-31

### v0.44.0

- **Added** support for the basic framework of GitOps mode deployment
- **Added** support for minimal deployment of components in GitOps mode
- **Fixed** the serial detection issue of the Bootstrap Node image #3447
- **Fixed** the issue of the helm rollback process hanging #3461

## 2026-07-31

### v0.43.0

- **Added** support for the clean capability of offline images
- **Added** the agentclaw component to the installer
- **Improved** in MetalLB load balancing mode, ES and Kafka reuse insightVip for external exposure instead of falling back to node IPs
- **Fixed** the OCI index parsing failure and missed image collection when importing images by script

## 2026-06-30

### v0.42.0

- **Added** support for generating manifest configurations in Token Factory mode
- **Added** support for parsing the mgr image tag from the deployment
- **Improved** kube_version updated to v1.35.5
- **Improved** support for RHEL10 offline os package dependencies
- **Fixed** the offline conversion issue of the argocd image
