#!/usr/bin/env python3
"""Prepara milkyway.jpg a partir del mapa de cielo de Gaia (ESA).

Origen: "The colour of the sky from Gaia's Early Data Release 3 - equirectangular projection"
  https://sci.esa.int/web/gaia/-/the-colour-of-the-sky-from-gaia-s-early-data-release-3-equirectangular-projection
  Fichero: Gaia_EDR3_flux_cartesian_4k.png (4000x2000)
  Credito: ESA/Gaia/DPAC; CC BY-SA 3.0 IGO. Agradecimiento: A. Moitinho.

El mapa de ESA esta en coordenadas galacticas, l=0 en el centro y l creciendo hacia
la IZQUIERDA (convencion astronomica). milkyway.js espera l creciendo hacia la
derecha, asi que se voltea horizontalmente. Ademas:
  - se recorta a latitud galactica [-B_MAX, +B_MAX],
  - se resta el resplandor difuso de fondo (densidad de estrellas a alta latitud)
    para que no tina de gris todo el cielo,
  - se funde a negro entre FADE_START y B_MAX.

Uso: python3 tools/prepare_gaia_texture.py Gaia_EDR3_flux_cartesian_4k.png [milkyway.jpg]
"""
import sys
import numpy as np
from PIL import Image

B_MAX = 60.0        # debe coincidir con TEX_B_MAX en milkyway.js
FADE_START = 40.0
BLACK_LEVEL = 32.0  # brillo de fondo aproximado a |b| ~ 50 grados
OUT_WIDTH = 4000

src = sys.argv[1]
out = sys.argv[2] if len(sys.argv) > 2 else 'milkyway.jpg'

Image.MAX_IMAGE_PIXELS = None
img = Image.open(src).convert('RGB')
W, H = img.size
y0 = int(round((90.0 - B_MAX) / 180.0 * H))
y1 = int(round((90.0 + B_MAX) / 180.0 * H))
img = img.crop((0, y0, W, y1)).transpose(Image.FLIP_LEFT_RIGHT)
out_h = int(round(OUT_WIDTH * (2 * B_MAX) / 360.0))
img = img.resize((OUT_WIDTH, out_h), Image.LANCZOS)

a = np.asarray(img, np.float32)
lum = a.max(axis=2)
scale = np.clip(lum - BLACK_LEVEL, 0, None) / np.maximum(lum, 1.0) * (255.0 / (255.0 - BLACK_LEVEL))
a = a * scale[..., None]

b = B_MAX - (np.arange(out_h) + 0.5) / out_h * 2 * B_MAX
t = np.clip((np.abs(b) - FADE_START) / (B_MAX - FADE_START), 0, 1)
fade = 1 - t * t * (3 - 2 * t)
a = a * fade[:, None, None]

Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), 'RGB').save(out, quality=88, optimize=True)
print(f'{out}: {OUT_WIDTH}x{out_h}, b en [-{B_MAX}, {B_MAX}]')
