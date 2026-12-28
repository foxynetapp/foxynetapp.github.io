# [Download Foxy | VPN client for Android, Windows and Linux](https://foxynetapp.github.io/en/)

Foxy is a free, open-source VPN client for Android, Windows and Linux. Add your own config or subscription link and connect.

Foxy doesn’t include servers. You’ll need your own config or subscription to connect.

## [Download and install](https://foxynetapp.github.io/en/#download)

### [Android](https://foxynetapp.github.io/en/#android)

Android 8.0 or newer · [v1.2.0](https://github.com/foxynetapp/android/releases/tag/v1.2.0) · 2026-12-17 · [SHA256SUMS](https://github.com/foxynetapp/android/releases/download/v1.2.0/SHA256SUMS)

- [ARM64](https://github.com/foxynetapp/android/releases/download/v1.2.0/foxy-v1.2.0-arm64-v8a.apk) — Most phones
- [Universal](https://github.com/foxynetapp/android/releases/download/v1.2.0/foxy-v1.2.0-universal.apk) — Unsure which chip you have?
- [x86_64](https://github.com/foxynetapp/android/releases/download/v1.2.0/foxy-v1.2.0-x86_64.apk) — Emulators and some Chromebooks

Open the APK. If Android asks, allow installs from the browser or file manager you used and tap Install. The Universal APK includes both architectures.

### [Windows](https://foxynetapp.github.io/en/#windows)

64-bit Windows · [v1.2.0](https://github.com/foxynetapp/desktop/releases/tag/v1.2.0) · 2026-12-17 · [SHA256SUMS](https://github.com/foxynetapp/desktop/releases/download/v1.2.0/SHA256SUMS)

- [EXE](https://github.com/foxynetapp/desktop/releases/download/v1.2.0/foxy-setup-1.2.0-win-x64.exe) — Installer
- [ZIP](https://github.com/foxynetapp/desktop/releases/download/v1.2.0/foxy-portable-1.2.0-20cfe9e-win-x64.zip) — Portable, no installation

Run the EXE and follow the installer to set up Foxy and its Windows service. For portable mode, unzip the archive and run foxy.exe. The first connection of each portable session needs administrator permission.

### [Linux](https://foxynetapp.github.io/en/#linux)

Linux x86_64 · [v1.2.0](https://github.com/foxynetapp/desktop/releases/tag/v1.2.0) · 2026-12-17 · [SHA256SUMS](https://github.com/foxynetapp/desktop/releases/download/v1.2.0/SHA256SUMS)

- [AppImage](https://github.com/foxynetapp/desktop/releases/download/v1.2.0/Foxy-1.2.0-x86_64.AppImage) — Run without installing
- [DEB](https://github.com/foxynetapp/desktop/releases/download/v1.2.0/foxy_1.2.0_amd64.deb) — Ubuntu 24.04+ / Debian 13+
- [RPM](https://github.com/foxynetapp/desktop/releases/download/v1.2.0/foxy-1.2.0-1.x86_64.rpm) — Fedora 40+

You need glibc 2.39 or newer. Open the DEB or RPM with your package manager. For AppImage, allow execution in the file properties and run it. The first connection in each session needs root access. Arch users can install foxy-bin from the AUR.

## [How do I connect to Foxy?](https://foxynetapp.github.io/en/#guide)

1. **Install Foxy** Pick your device in Downloads. Open the install guide under its name if you need help choosing a file. Launch Foxy and tap Add (+).
2. **Add your config or subscription** Copy the link, choose Paste a link, then Paste from clipboard. For a QR code, choose Scan a QR code. If you received a config file, choose Import a file.
3. **Check the preview** Match the server name or subscription address to the one you received. Choose Add server or Add subscription to save it. Nothing is saved until you confirm.
4. **Pick a server and connect** Select a server from the list and tap the power button. On Android, accept the VPN permission the first time. Look for the green Connected status.

## [Foxy features](https://foxynetapp.github.io/en/#features)

**Ping and speed tests** Test a group of servers and sort them by latency. Once connected, measure download and upload speeds.

**Split routing** Send an app, domain or IP range through the proxy, connect directly or block it. Choose your own DNS settings, too.

**Subscription updates** New servers appear when your subscription refreshes. You can see remaining data and expiry when your provider includes them.

**Desktop connection modes** Switch between TUN, system proxy and local proxy on Windows and Linux. Enable the kill switch to block traffic if the tunnel drops.

## [Which protocols can I connect with?](https://foxynetapp.github.io/en/#protocols)

Foxy connects over 23 protocols on Android and 24 on Windows and Linux.

Only Windows and Linux can connect over PPTP. Android can import and share PPTP configs. USUB defines 25 protocol types, including Tor. Foxy cannot connect over Tor.

| Protocol | USUB field | Android connection | Windows and Linux connection |
| --- | --- | --- | --- |
| VLESS (REALITY · XHTTP · Vision) | [vless](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L496) | Yes | Yes |
| VMess | [vmess](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L514) | Yes | Yes |
| Trojan | [trojan](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L532) | Yes | Yes |
| Shadowsocks (SIP008) | [shadowsocks](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L544) | Yes | Yes |
| Hysteria2 | [hysteria2](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L834) | Yes | Yes |
| Hysteria | [hysteria](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L861) | Yes | Yes |
| TUIC | [tuic](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L891) | Yes | Yes |
| AnyTLS | [anytls](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L1181) | Yes | Yes |
| Snell | [snell](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L1111) | Yes | Yes |
| NaiveProxy | [naive](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L1134) | Yes | Yes |
| SOCKS5 | [socks](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L794) | Yes | Yes |
| HTTP(S) | [http](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L815) | Yes | Yes |
| SSH | [ssh](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L1157) | Yes | Yes |
| MASQUE (WARP) | [masque](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L1283) | Yes | Yes |
| WireGuard (.conf) | [wireguard](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L918) | Yes | Yes |
| AmneziaWG | [amneziawg](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L947) | Yes | Yes |
| OpenVPN (.ovpn) | [openvpn](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L971) | Yes | Yes |
| OpenConnect | [openconnect](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L1197) | Yes | Yes |
| Tailscale | [tailscale](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L1264) | Yes | Yes |
| Tailcat | [tailcat](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L1326) | Yes | Yes |
| IKEv2 | [ikev2](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L1354) | Yes | Yes |
| L2TP/IPsec | [l2tp](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L1388) | Yes | Yes |
| SSTP | [sstp](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L1403) | Yes | Yes |
| PPTP | [pptp](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L1417) | No | Yes |
| Tor | [tor](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto#L1343) | No | No |

[Foxy Android](https://github.com/foxynetapp/android#23-protocols) · [Foxy Desktop](https://github.com/foxynetapp/desktop#24-protocols)

### [foxy-core](https://github.com/foxynetapp/core/blob/main/docs/protocols.md)

The shared Rust core reads links, Base64 lists, Xray JSON and SIP008. It applies routing rules and builds configurations for engines including Xray-core and sing-box.

## [Panel integration for Foxy](https://foxynetapp.github.io/en/#developers)

**Universal Subscription (USUB) v1 · Draft**

USUB is an open subscription format for server settings, data usage, expiry, DNS and routing rules. Serve one JSON or Protobuf response from your panel.

1. Give each server a stable, unique ID. Set exactly one protocol config per server. Keep the server ID separate from the user ID.
2. Serve the subscription over HTTPS. When Accept requests USUB, return a supported requested format with the matching Content-Type. Keep the existing response for older clients.
3. Add the URL in Foxy and check the preview and quota. Update usage in the panel and refresh the subscription. Verify that your selected server stays the same.

[USUB specification](https://github.com/foxynetapp/usub/blob/main/SPEC.md) · [Protobuf](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto) · [JSON example](https://github.com/foxynetapp/usub/blob/main/examples/full.json) · [HTTP](https://github.com/foxynetapp/usub/blob/main/SPEC.md#6-http)

## [Frequently asked questions](https://foxynetapp.github.io/en/#faq)

### [Does Foxy include free VPN servers?](https://foxynetapp.github.io/en/#faq-servers)

Foxy is a free, open-source client. Bring a config from your own server or a subscription from a provider. Your provider sets any subscription fees.

### [Where do I paste a V2Ray config?](https://foxynetapp.github.io/en/#faq-v2ray)

Copy your VLESS or VMess link. In Foxy, choose Add, then Paste a link. Check the preview and add the server. For an Xray JSON file, choose Import a file.

### [How is a subscription link different from a single config?](https://foxynetapp.github.io/en/#faq-subscription)

A single config usually describes one server. A subscription URL points to a list your provider can update. Foxy picks up changes on refresh. Keep that URL private, like a password.

### [Can I import WireGuard or OpenVPN files?](https://foxynetapp.github.io/en/#faq-wireguard-openvpn)

Use Add, then Import a file. Pick your .conf file for WireGuard or .ovpn for OpenVPN. Review the preview and choose Add server.

### [How can I send a config from my phone to my computer?](https://foxynetapp.github.io/en/#faq-transfer)

Connect both devices to the same local network. On your computer, open Add and choose Receive from another device. On your phone, choose Send to a device from the server’s share menu. Enter the eight-digit code and confirm on the computer.

### [Why do I get a ping but pages won’t load?](https://foxynetapp.github.io/en/#faq-ping)

Check your data allowance and expiry, then try a different server. If only one app fails, review the routing rules and traffic mode. Open the connection logs at the bottom of the home screen. Remove any personal details before sharing logs.

### [Why does my browser work but Telegram on desktop doesn’t?](https://foxynetapp.github.io/en/#faq-telegram)

Some apps ignore the system proxy. Select TUN for device-wide routing and check whether the app has a direct routing rule.

### [Is there an iPhone or Mac version?](https://foxynetapp.github.io/en/#faq-iphone-mac)

The official releases currently cover Android, Windows and Linux. Android APKs won’t install on an iPhone.

### [What does Foxy send over the network?](https://foxynetapp.github.io/en/#faq-privacy)

Foxy doesn’t require a Foxy account or collect usage telemetry. It makes network requests to connect, refresh subscriptions, run tests and check your public IP. Your provider has its own logging policy.

[GitHub](https://github.com/foxynetapp) · [Illustrated guide](https://foxynetapp.github.io/en/) · [Project data](https://foxynetapp.github.io/foxy.json)
