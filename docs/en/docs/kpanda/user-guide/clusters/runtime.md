# How to choose the container runtime

The container runtime is an important component in kubernetes to manage the lifecycle of containers and container images. Kubernetes made containerd the default container runtime in version 1.19, and removed support for the Dockershim component in version 1.24.

Therefore, compared to the Docker runtime, we **recommend you to use the lightweight containerd as your container runtime**, because this has become the current mainstream runtime choice.

In addition, some operating system distribution vendors are not friendly enough for Docker runtime compatibility. The runtime support of different operating systems is as follows:

## Operating systems and recommended runtimes

| Operating system | Recommended containerd version | Recommended Docker version |
|------------------|--------------------------------|----------------------------|
| CentOS | v1.7.5 | 20.10 |
| RedHatOS | v1.7.5 | 20.10 |
| KylinOS | v1.7.5 | 19.03 (ARM only; Docker is not supported as a runtime on x86) |

For more supported versions, see the Kubespray runtime configuration for
[RedHatOS](https://github.com/kubernetes-sigs/kubespray/blob/master/roles/container-engine/docker/vars/redhat.yml/)
and [KylinOS](https://github.com/kubernetes-sigs/kubespray/blob/master/roles/container-engine/docker/vars/kylin.yml).

!!! note

    In the offline installation mode, you need to prepare the runtime offline package of the relevant operating system in advance.
