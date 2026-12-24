# Device setup

- PC Doggy, checked on 13 December 2026 with read-only system queries. Free disk space is as measured on that day. (Manually edited)

## Hardware

| Item | Value |
|---|---|
| Machine | Desktop, Gigabyte B650 EAGLE AX motherboard |
| CPU | AMD Ryzen 7 7700, 8 cores, 16 threads, x86-64 |
| Virtualisation | Enabled in firmware; the Windows hypervisor is running |
| RAM | 48 GB (3 × 16 GB at 3600 MT/s), 47.1 GB usable |
| GPU | AMD Radeon RX 7600 XT, 16 GB VRAM; AMD Radeon integrated graphics as well |
| GPU driver | AMD Software 26.11.2 |

## Storage

| Drive | Physical disk | Connection | File system | Size | Free |
|---|---|---|---|---|---|
| C: | Kingston SEDC500M 960 GB SSD | SATA | NTFS | 659 GB | 185 GB |
| D: | Kingston SEDC500M 960 GB SSD (same disk as C:) | SATA | NTFS | 233 GB | 87 GB |

Other physical disk free space: 376 GB, 1,629 GB and 1,950 GB

## Operating system and shells

| Item | Value |
|---|---|
| Windows | Windows 11 Enterprise 26H2, build 26300, 64-bit |
| Default terminal | Windows PowerShell 5.1 (Anaconda prompt) |
| Also installed | PowerShell 7.6.11, Git Bash, MSYS2 |

## Linux, containers and virtual machines

| Item | Value |
|---|---|
| WSL | Version 2.4.13, kernel 5.15.167.4. WSL2 only; the WSL1 component is not enabled |
| WSL distribution | Ubuntu 24.04.2 LTS (default), stored on C:. It sees 16 CPUs and 23 GB RAM (no `.wslconfig`, so WSL defaults apply) |
| Docker | Docker Desktop 4.90.0, engine 29.7.2, WSL2 backend, running. Its data is on C: |
| Docker inside Ubuntu | Not available: Docker Desktop's WSL integration is off for the Ubuntu distribution |
| VirtualBox | Oracle VirtualBox 7.2.8, with three VMs: `kali-linux-2022.4`, `kali-linux-2022.4 Clone`, `Ubuntu1404` |
| Windows features | Virtual Machine Platform on (used by WSL2). Hyper-V, Windows Hypervisor Platform and Containers off |
| Separate Linux machine | None |

## Development tools

| Item | Value |
|---|---|
| Python on Windows | 3.14.0 (default on PATH) and 3.13.7 |
| Anaconda | conda 26.9.4, base Python 3.13.17. Environments: `MLE` (3.10), `hai` (3.11), `prep-ml-lab` (3.13), `vc-train` (3.11) |
| PyTorch | 2.14.1 CPU-only builds in `hai` and `vc-train`. No GPU-enabled build is installed |
| Ubuntu toolchain | Python 3.12.3, gcc 13.3.0 |
| Other | Git 2.56.1, GitHub CLI 2.101.0, Node.js 24.3.0, Visual Studio Build Tools 2019, VS Code 1.150 |

## Network tools

| Item | Value |
|---|---|
| SSH client | OpenSSH 10.6p1 on Windows; OpenSSH in Ubuntu |
| Telnet client | Not installed, neither on Windows (feature off) nor in Ubuntu |
| VPN | Mullvad VPN 2026.2.0 installed; account status not checked |

## Not checked

1. Whether ROCm or DirectML GPU acceleration works with the RX 7600 XT.
2. How fast VirtualBox VMs run alongside the Windows hypervisor.
3. Network speed.
