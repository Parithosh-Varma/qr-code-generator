import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly sample = 'https://example.com';
  data = '';
  size = 256;
  margin = 1;
  ecLevel = 'M';

  get qrUrl(): string {
    const text = this.data.trim() || this.sample;
    return `https://api.qrserver.com/v1/create-qr-code/?size=${this.size}x${this.size}&margin=${this.margin}&e=${this.ecLevel}&data=${encodeURIComponent(text)}`;
  }

  openTab(): void {
    window.open(this.qrUrl, '_blank', 'noopener');
  }

  get svgUrl(): string {
    return `${this.qrUrl}&format=svg`;
  }

  downloadSvg(): void {
    fetch(this.svgUrl)
      .then((r) => r.blob())
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'qrcode.svg';
        a.click();
        URL.revokeObjectURL(url);
      })
      .catch(() => window.open(this.svgUrl, '_blank', 'noopener'));
  }

  copyQr(): void {
    fetch(this.qrUrl)
      .then((r) => r.blob())
      .then((blob) => navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]))
      .catch(() => alert('Copy failed — use Download instead.'));
  }

  downloadQr(): void {
    const a = document.createElement('a');
    a.href = this.qrUrl;
    a.download = 'qrcode.png';
    a.click();
  }
}