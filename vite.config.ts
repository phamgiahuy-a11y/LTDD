import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import os from 'node:os';
import QRCode from 'qrcode';

const VIRTUAL_ADAPTER_RE =
  /virtualbox|vbox|vmware|hyper-v|vethernet|wsl|docker|loopback|tailscale|zerotier|hamachi|tun|tap/i;
const VIRTUAL_MAC_PREFIXES = ['0a:00:27', '00:50:56', '00:0c:29', '00:15:5d'];

function getPreferredLanIps(): string[] {
  const interfaces = os.networkInterfaces();
  const scored: { ip: string; score: number }[] = [];

  for (const [name, entries] of Object.entries(interfaces)) {
    if (!entries) continue;
    const isVirtualName = VIRTUAL_ADAPTER_RE.test(name);

    for (const entry of entries) {
      if (entry.family !== 'IPv4' || entry.internal) continue;
      const mac = entry.mac.toLowerCase();
      const isVirtualMac = VIRTUAL_MAC_PREFIXES.some((prefix) => mac.startsWith(prefix));
      if (isVirtualName || isVirtualMac) continue;

      let score = 0;
      if (/wi-?fi|wlan|wireless/i.test(name)) score += 30;
      else if (/ethernet|en\d|eth\d/i.test(name)) score += 20;

      if (entry.address.startsWith('192.168.')) score += 15;
      else if (entry.address.startsWith('10.')) score += 10;

      scored.push({ ip: entry.address, score });
    }
  }

  return scored.sort((a, b) => b.score - a.score).map((item) => item.ip);
}

function selectMobileUrl(networkUrls: string[]): string | null {
  if (networkUrls.length === 0) return null;
  const preferredIps = getPreferredLanIps();
  for (const ip of preferredIps) {
    const matched = networkUrls.find((url) => url.includes(`//${ip}:`));
    if (matched) return matched;
  }
  return networkUrls[0];
}

function printMobileQr(networkUrls: string[]) {
  const mobileUrl = selectMobileUrl(networkUrls);
  if (!mobileUrl) return;

  QRCode.toString(mobileUrl, { type: 'terminal', small: true }, (err, qrText) => {
    if (err || !qrText) return;
    console.log('\n  📱 Quét mã QR bằng điện thoại (cùng Wi-Fi/LAN):');
    console.log(`  ➜  Mobile:  ${mobileUrl}\n`);
    for (const line of qrText.trimEnd().split('\n')) {
      console.log(`  ${line}`);
    }
    console.log('');
  });
}

function mobileQrPlugin(): Plugin {
  return {
    name: 'mobile-lan-qr',
    configureServer(server) {
      const originalPrintUrls = server.printUrls.bind(server);
      server.printUrls = () => {
        originalPrintUrls();
        printMobileQr(server.resolvedUrls?.network ?? []);
      };
    },
    configurePreviewServer(server) {
      const originalPrintUrls = server.printUrls.bind(server);
      server.printUrls = () => {
        originalPrintUrls();
        printMobileQr(server.resolvedUrls?.network ?? []);
      };
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), mobileQrPlugin()],
  server: {
    host: true,
    port: 5173,
  },
  preview: {
    host: true,
    port: 4173,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
