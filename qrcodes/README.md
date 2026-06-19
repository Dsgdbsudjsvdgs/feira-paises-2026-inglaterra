## 🎨 QRs (Printing/Sharing)

Para geração automática dos QR Codes, usar:

```bash
cd ~/feira-paises-2026/qrcodes/
# 4 URLs geradas: inicio + copa2026 + linguagens (cada um com URL pública GH + local)
# Um painel combinado lado a lado (1392x674) pra panfletagem
```

**URLs embutidas:**
- `qr-inicio_gh.png` → `https://dsgdbsudjsvdgs.github.io/feira-paises-2026-inglaterra/`
- `qr-copa2026_gh.png` → `https://.../pages/copa2026.html`
- `qr-linguagens_gh.png` → `https://.../pages/linguagens.html`
- `qrcodes-painel-completo.png` → painel com 3 QRs lado a lado
- `qr-local.png` → http://localhost:8090/ (servidor local — usar em testes só)

**Para gerar novamente:** `python ~/tmp/gerar_qrcodes.py`

