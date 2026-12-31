---
title: Set up a Host with Fibe Agents
description: Use Fibe Agents on your phone to install Fibe on a computer you already own. Keep it on your local network or publish it through a Cloudflare Tunnel.
slug: /getting-started/hosts-and-agents
sidebar_position: 1
sidebar_label: Set up with Fibe Agents
image: /img/og/getting-started-hosts-and-agents.png
keywords: [Fibe Agents, self-hosting, SSH, Cloudflare Tunnel, local network, Ubuntu, Lima, Incus, Hyper-V]
---

A Mac mini at home can run your Playgrounds and Agents. Guided VM provisioning, private LAN pairing, and Linux server installation are unified inside **Fibe Agents** (standalone Fibe Hosts has been retired, and existing one-time setup links and QR codes remain readable in Fibe Agents). This walkthrough uses **Fibe Agents** on an iPhone to create an Ubuntu VM on the Mac and reach it over HTTPS through a Cloudflare Tunnel.

The recording uses the iPhone Simulator with example data. The computer, installation responses and Cloudflare approval are simulated. Setup takes longer on a real machine.

## Before you start

Get the [Fibe Agents beta](/early-access/). Connect your phone to the same network as a computer you trust and can leave awake. Have its SSH username and password or private key ready.

| Computer | What to prepare |
| --- | --- |
| Apple silicon Mac | Enable Remote Login in Sharing settings. Use a regular administrator account with Homebrew or Lima installed. Fibe runs inside an Ubuntu VM. |
| Linux | Enable SSH. Use root or an account with passwordless sudo. A VM needs KVM and Incus. For Cloudflare access, you can also install directly on a dedicated Linux machine. |
| Windows | For local access, use an x64 PC with Hyper-V, the OpenSSH server and qemu-img. Connect as an administrator. This path uses a VM. |

## Choose who can reach Fibe

Open **Set Up Fibe** on the sign-in screen.

- **Internet via Cloudflare** gives the installation a public sign-in page. Use a dedicated root domain that is already active on Cloudflare. Check that the root and wildcard names are free. The tunnel works behind NAT without forwarding ports on your router.
- **Local Network Only** keeps access on your LAN. Choose a VM and a local name instead of a public domain. The computer needs a network adapter that can bridge the VM onto your LAN. A Mac may ask an administrator to approve the bridge.
- **Advanced Linux Installer** (also inside **Set Up Fibe**) installs Community or Enterprise directly over pinned SSH onto a separately prepared x86-64 or arm64 Linux server with Docker and Compose, with optional **This server** Host enrollment and automatic updates.

## Connect to the computer

1. Tap **Continue**. Pick a nearby computer advertising SSH. If it’s missing, choose **Enter Address Manually** and enter its hostname and SSH port.
2. Enter your SSH username. Choose a private key or **Password**, then tap **Check Fingerprint**.
3. Compare the full fingerprint with the one shown on the computer using the command in the app. Only tap **Verify and Connect** if they match.
4. Review the VM size. The Mac in the video uses Lima. On Linux, installing directly changes the computer itself, including Docker and Host configuration.

## Install on your domain

1. Enter the root domain, such as `orbit.example`, and the administrator email. Replace the example with your own domain. Choose **Community** or **Enterprise**.
2. Tap **Review Setup**. Check the computer and both public names, then tap **Prepare VM**.
3. Tap **Open Cloudflare**. Sign in, select your domain and authorize the tunnel. Return to Fibe Agents.
4. Check the root and wildcard again. **Publish and Install** creates the tunnel and its two DNS routes. Fibe Agents checks HTTPS and the Host connection before it reports success.
5. Tap **Sign In to Fibe**, use the saved administrator account and approve the device. If you chose Enterprise, Fibe Agents pauses after installation so you can choose **Open Web Admin**, sign in with the generated administrator password saved on your device, activate one of your license key's three installation slots, and choose **Resume Setup** to finish Host enrollment.

If you lose the connection, return to **Set Up Fibe** and select the domain under **Saved Setups**. Resume an unfinished setup or repair an existing installation. If DNS records conflict, check the domain before retrying. Keep records used by other services intact.

## Install on the local network

Enter a short local name such as `studio` and your administrator email. Review the VM and choose **Install and Trust in Fibe Agents**. The app verifies the local certificate over the trusted SSH connection. Your installation uses a name such as `fibe-studio.local`. No Cloudflare login or router DNS change is needed.

For another device, use **Pair Another Device** in settings and **Pair a Device** on the new device. Compare the full certificate fingerprint before signing in. Pairing establishes trust in Fibe Agents. A standalone web browser needs its own certificate trust configuration.

## Connect to an existing installation

If your installation and app support **Use Invitation**, you can skip setup. Open Fibe Agents on your iPhone, iPad or Mac and choose **Use Invitation**. Paste the link for your edition. On supported iPhones and iPads, you can also scan its QR code.

- **Community owner.** Open your installation over HTTPS. In **Profile → Security & Sessions → Fibe Agents**, choose **Connect Fibe Agents** and then **Create 15-minute link**. Opening the link in a browser offers a one-tap **Open in Fibe Agents** button (`fibe://invite/...`), a **Copy sign-in link** fallback, and **Show QR code for another device**. Use it once on your own device; anyone who receives it can sign in as the owner. Closing the dialog hides the link and leaves it valid until it expires or you use it.
- **Community owner with a setup email.** Open the installation link in the email—including short four-word `/i/<code>` invitation links as well as `/login#fibe-agents=...` links. On supported Apple devices, Fibe Agents opens directly. If the link opens in a browser (including when an email relay adds query parameters), the landing page provides a one-tap **Open in Fibe Agents** button, a copy fallback for **Use Invitation**, and a QR code for another device. Timed owner invitations remain collectable until they expire, the owner password changes, or access is revoked, so an interrupted setup can be retried before the deadline. Use the separate password link for browser access.
- **Enterprise invitee.** Ask the installation administrator for an invitation to your own account. The administrator opens **Admin → Invitations → Create invitation** and shares the invitation privately. HTTPS links also show a QR code. Follow the prompts in the app to finish signing up.

If you already use an account on the installation, you can still sign in through browser device approval. Keep the link and QR code out of screenshots, chat transcripts and support reports.

## Next steps

Open [First Playground and Agent](/getting-started/first-playground-and-agent/) to run a project on your new Host.
