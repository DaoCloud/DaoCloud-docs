---
MTPE: ModetaNiu
DATE: 2024-07-12
---

# Import a Linux Virtual Machine with Ubuntu from an External Platform

This page provides a detailed introduction on how to import Linux virtual machines from the external platform VMware 
into the virtual machines of DCE through the command line.

!!! info

    The external virtual platform in this document is VMware vSphere Client, abbreviated as vSphere. 
    Technically, it relies on kubevirt cdi for implementation. Before proceeding, the virtual machine 
    imported on vSphere needs to be shut down.
    Take a virtual machine of the Ubuntu operating system as an example.

## Fetch Basic Information of vSphere Virtual Machine

- vSphere URL: Fetch information on the URL of the target platform

- vSphere SSL Certificate Thumbprint: Need to be fetched using openssl

    ```sh
    openssl s_client -connect 10.64.56.11:443 </dev/null | openssl x509 -in /dev/stdin -fingerprint -sha1 -noout
    ```
    Output will be similar to:
    ```output
    Can't use SSL_get_servername
    depth=0 CN = vcsa.daocloud.io
    verify error:num=20:unable to get local issuer certificate
    verify return:1
    depth=0 CN = vcsa.daocloud.io
    verify error:num=21:unable to verify the first certificate
    verify return:1
    depth=0 CN = vcsa.daocloud.io
    verify return:1
    DONE
    sha1 Fingerprint=C3:9D:D7:55:6A:43:11:2B:DE:BA:27:EA:3B:C2:13:AF:E4:12:62:4D  # Value needed
    ```

- vSphere Account: Fetch account information for vSphere, and pay attention to permissions

- vSphere Password: Fetch password information for vSphere

- UUID of the virtual machine to be imported: Need to be fetched on the web page of vSphere

    - Access the Vsphere page, go to the details page of the virtual machine to be imported, click __Edit Settings__ , open the browser's developer console at this point,
      click __Network__ -> __Headers__ , find the URL as shown in the image below.
    
        <!-- Add image later -->

    - Click __Response__ , locate __vmConfigContext__ -> __config__ , and finally find the target value __uuid__ .

        <!-- Add image later -->

- Path of the vmdk file of the virtual machine to be imported

## Network Configuration

Different information needs to be configured based on the chosen network mode. If a fixed IP address is required, 
you should select the Bridge network mode.

- Create a Multus CR of the ovs type. Refer to [Creating a Multus CR](https://spidernet-io.github.io/spiderpool/v0.9/usage/install/underlay/get-started-ovs/).
- Create subnets and IP pools. Refer to [Creating Subnets and IP Pools](../../network/config/ippool/createpool.md).

    ```yaml
    apiVersion: spiderpool.spidernet.io/v2beta1
    kind: SpiderIPPool
    metadata:
      name: test2
    spec:
      ips:
      - 10.20.3.90
      subnet: 10.20.0.0/16
      gateway: 10.20.0.1
    
    ---
    apiVersion: spiderpool.spidernet.io/v2beta1
    kind: SpiderIPPool
    metadata:
      name: test3
    spec:
      ips:
      - 10.20.240.1
      subnet: 10.20.0.0/16
      gateway: 10.20.0.1
    
    ---
    apiVersion: spiderpool.spidernet.io/v2beta1
    kind: SpiderMultusConfig
    metadata:
      name: test1
      namespace: kube-system
    spec:
      cniType: ovs
      coordinator:
        detectGateway: false
        detectIPConflict: false
        mode: auto
        tunePodRoutes: true
      disableIPAM: false
      enableCoordinator: true
      ovs:
        bridge: br-1
        ippools:
        ipv4:
        - test1
        - test2
    ```

## Fetch vSphere Account Password Secret

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: vsphere   # Can be changed
  labels:
    app: containerized-data-importer  # Do not change
type: Opaque
data:
  accessKeyId: "username-base64"
  secretKey: "password-base64"
```

## Write a KubeVirt VM YAML to create VM

!!! tip

    If a fixed IP address is required, the YAML configuration differs slightly from the one used for the default network. These differences have been highlighted.

```yaml
apiVersion: kubevirt.io/v1
kind: VirtualMachine
metadata:
  annotations:
    kubevirt.io/latest-observed-api-version: v1
    kubevirt.io/storage-observed-api-version: v1
    virtnest.io/alias-name: ""
    virtnest.io/image-secret: ""
  creationTimestamp: "2024-05-23T06:46:28Z"
  finalizers:
  - kubevirt.io/virtualMachineControllerFinalize
  generation: 1
  labels:
    virtnest.io/os-family: Ubuntu
    virtnest.io/os-version: "22.04"
  name: export-ubuntu
  namespace: default
spec:
  dataVolumeTemplates:
  - metadata:
      creationTimestamp: null
      name: export-ubuntu-rootdisk
      namespace: default
    spec:
      pvc:
        accessModes:
        - ReadWriteOnce
        resources:
          requests:
            storage: 10Gi
        storageClassName: local-path
      source:
        vddk:
          backingFile: "[A05-09-ShangPu-Local-DataStore] virtnest-export-ubuntu/virtnest-export-ubuntu.vmdk"  
          url: "https://10.64.56.21"                                                       
          uuid: "421d6135-4edb-df80-ee54-8c5b10cc4e78"                                     
          thumbprint: "D7:C4:22:E3:6F:69:DA:72:50:81:12:FA:42:18:3F:29:5C:7F:41:CA"            
          secretRef: "vsphere"
          initImageURL: "release.daocloud.io/virtnest/vddk:v8"          
  runStrategy: Manual
  template:
    metadata:
      annotations:
        ipam.spidernet.io/ippools: '[{"cleangateway":false,"ipv4":["test2"]}]'  # Add spiderpool network here
      creationTimestamp: null
    spec:
      architecture: amd64
      domain:
        devices:
          disks:
          - bootOrder: 1
            disk:
              bus: virtio
            name: rootdisk
          interfaces:                                                          # Modify the network configuration
          - bridge: {}
            name: ovs-bridge0
        machine:
          type: q35
        resources:
          requests:
            memory: 4Gi
      networks:                                                                # Modify the network configuration
      - multus:
          default: true
          networkName: kube-system/test1
        name: ovs-bridge0
      volumes:
      - dataVolume:
          name: export-ubuntu-rootdisk
        name: rootdisk
```

## Access VNC to verify successful operation

1. Check the current network

    After the import, use `ip a` to check the network interface and its IP address. In the image below,
    `enp1s0` has the IPv4 address `10.0.2.2/24`. If the interface has no IPv4 address or its name differs
    from the existing configuration, check and adjust the network configuration as needed.
       
    ![check network configuration](../images/import-ubuntu04.png)

1. Configure netplan

    If changes are needed, check the `ethernets` configuration in `/etc/netplan/00-installer-config.yaml`
    and make sure the interface name matches the output of `ip a`. The image below shows an example
    configuration that obtains an IPv4 address via DHCP; choose a configuration appropriate for your network.
        
    ![configure netplan](../images/import-ubuntu05.png)

1. If you changed the netplan configuration, apply it to the system network configuration

    ```sh
    sudo netplan apply
    ```
 
1. Perform a ping test on the external network

    ![ping network](../images/import-ubuntu06.png)

1. Access the virtual machine on the node via SSH.

    ![access the virtual machine](../images/import-ubuntu07.png)
