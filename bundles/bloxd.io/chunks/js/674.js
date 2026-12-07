export const id = 674;
export const ids = [674];
export const modules = {
  57294: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      _TGATextureLoader: () => Fx
    });
    var Zx = gx(42401);

    function Px(xx) {
      let px = 0;
      return {
        id_length: xx[px++],
        colormap_type: xx[px++],
        image_type: xx[px++],
        colormap_index: xx[px++] | xx[px++] << 8,
        colormap_length: xx[px++] | xx[px++] << 8,
        colormap_size: xx[px++],
        origin: [xx[px++] | xx[px++] << 8, xx[px++] | xx[px++] << 8],
        width: xx[px++] | xx[px++] << 8,
        height: xx[px++] | xx[px++] << 8,
        pixel_size: xx[px++],
        flags: xx[17]
      }
    }

    function Ux(xx, px) {
      if (px.length < 19) return void Zx.c.Error("Unable to load TGA file - Not enough data to contain header");
      let gx = 18;
      const Ux = Px(px);
      if (Ux.id_length + gx > px.length) return void Zx.c.Error("Unable to load TGA file - Not enough data");
      gx += Ux.id_length;
      let Fx, fx = !1,
        zx = !1,
        kx = !1;
      switch (Ux.image_type) {
        case 9:
          fx = !0;
        case 1:
          zx = !0;
          break;
        case 10:
          fx = !0;
        case 2:
          break;
        case 11:
          fx = !0;
        case 3:
          kx = !0
      }
      const sx = Ux.pixel_size >> 3,
        ax = Ux.width * Ux.height * sx;
      let wx, Nx, lx, Ix, cx, vx, dx;
      if (zx && (wx = px.subarray(gx, gx += Ux.colormap_length * (Ux.colormap_size >> 3))), fx) {
        let xx, Zx, Px;
        Fx = new Uint8Array(ax);
        let Ux = 0;
        const bx = new Uint8Array(sx);
        for (; gx < ax && Ux < ax;)
          if (xx = px[gx++], Zx = 1 + (127 & xx), 128 & xx) {
            for (Px = 0; Px < sx; ++Px) bx[Px] = px[gx++];
            for (Px = 0; Px < Zx; ++Px) Fx.set(bx, Ux + Px * sx);
            Ux += sx * Zx
          } else {
            for (Zx *= sx, Px = 0; Px < Zx; ++Px) Fx[Ux + Px] = px[gx++];
            Ux += Zx
          }
      } else Fx = px.subarray(gx, gx + (zx ? Ux.width * Ux.height : ax));
      switch ((48 & Ux.flags) >> 4) {
        default:
        case 2:
          Nx = 0, Ix = 1, dx = Ux.width, lx = 0, cx = 1, vx = Ux.height;
          break;
        case 0:
          Nx = 0, Ix = 1, dx = Ux.width, lx = Ux.height - 1, cx = -1, vx = -1;
          break;
        case 3:
          Nx = Ux.width - 1, Ix = -1, dx = -1, lx = 0, cx = 1, vx = Ux.height;
          break;
        case 1:
          Nx = Ux.width - 1, Ix = -1, dx = -1, lx = Ux.height - 1, cx = -1, vx = -1
      }
      const Yx = "_getImageData" + (kx ? "Grey" : "") + Ux.pixel_size + "bits",
        qx = bx[Yx](Ux, wx, Fx, lx, cx, vx, Nx, Ix, dx);
      xx.uN()._uploadDataToTextureDirectly(xx, qx)
    }
    const bx = {
      GetTGAHeader: Px,
      UploadContent: Ux,
      _getImageData8bits: function(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        const zx = gx,
          kx = px,
          sx = xx.width,
          ax = xx.height;
        let wx, Nx, lx, Ix = 0;
        const cx = new Uint8Array(sx * ax * 4);
        for (lx = Zx; lx !== Ux; lx += Px)
          for (Nx = bx; Nx !== fx; Nx += Fx, Ix++) wx = zx[Ix], cx[4 * (Nx + sx * lx) + 3] = 255, cx[4 * (Nx + sx * lx) + 2] = kx[3 * wx + 0], cx[4 * (Nx + sx * lx) + 1] = kx[3 * wx + 1], cx[4 * (Nx + sx * lx) + 0] = kx[3 * wx + 2];
        return cx
      },
      _getImageData16bits: function(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        const zx = gx,
          kx = xx.width,
          sx = xx.height;
        let ax, wx, Nx, lx = 0;
        const Ix = new Uint8Array(kx * sx * 4);
        for (Nx = Zx; Nx !== Ux; Nx += Px)
          for (wx = bx; wx !== fx; wx += Fx, lx += 2) {
            ax = zx[lx + 0] + (zx[lx + 1] << 8);
            const xx = 255 * ((31744 & ax) >> 10) / 31 | 0,
              px = 255 * ((992 & ax) >> 5) / 31 | 0,
              gx = 255 * (31 & ax) / 31 | 0;
            Ix[4 * (wx + kx * Nx) + 0] = xx, Ix[4 * (wx + kx * Nx) + 1] = px, Ix[4 * (wx + kx * Nx) + 2] = gx, Ix[4 * (wx + kx * Nx) + 3] = 32768 & ax ? 0 : 255
          }
        return Ix
      },
      _getImageData24bits: function(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        const zx = gx,
          kx = xx.width,
          sx = xx.height;
        let ax, wx, Nx = 0;
        const lx = new Uint8Array(kx * sx * 4);
        for (wx = Zx; wx !== Ux; wx += Px)
          for (ax = bx; ax !== fx; ax += Fx, Nx += 3) lx[4 * (ax + kx * wx) + 3] = 255, lx[4 * (ax + kx * wx) + 2] = zx[Nx + 0], lx[4 * (ax + kx * wx) + 1] = zx[Nx + 1], lx[4 * (ax + kx * wx) + 0] = zx[Nx + 2];
        return lx
      },
      _getImageData32bits: function(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        const zx = gx,
          kx = xx.width,
          sx = xx.height;
        let ax, wx, Nx = 0;
        const lx = new Uint8Array(kx * sx * 4);
        for (wx = Zx; wx !== Ux; wx += Px)
          for (ax = bx; ax !== fx; ax += Fx, Nx += 4) lx[4 * (ax + kx * wx) + 2] = zx[Nx + 0], lx[4 * (ax + kx * wx) + 1] = zx[Nx + 1], lx[4 * (ax + kx * wx) + 0] = zx[Nx + 2], lx[4 * (ax + kx * wx) + 3] = zx[Nx + 3];
        return lx
      },
      _getImageDataGrey8bits: function(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        const zx = gx,
          kx = xx.width,
          sx = xx.height;
        let ax, wx, Nx, lx = 0;
        const Ix = new Uint8Array(kx * sx * 4);
        for (Nx = Zx; Nx !== Ux; Nx += Px)
          for (wx = bx; wx !== fx; wx += Fx, lx++) ax = zx[lx], Ix[4 * (wx + kx * Nx) + 0] = ax, Ix[4 * (wx + kx * Nx) + 1] = ax, Ix[4 * (wx + kx * Nx) + 2] = ax, Ix[4 * (wx + kx * Nx) + 3] = 255;
        return Ix
      },
      _getImageDataGrey16bits: function(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        const zx = gx,
          kx = xx.width,
          sx = xx.height;
        let ax, wx, Nx = 0;
        const lx = new Uint8Array(kx * sx * 4);
        for (wx = Zx; wx !== Ux; wx += Px)
          for (ax = bx; ax !== fx; ax += Fx, Nx += 2) lx[4 * (ax + kx * wx) + 0] = zx[Nx + 0], lx[4 * (ax + kx * wx) + 1] = zx[Nx + 0], lx[4 * (ax + kx * wx) + 2] = zx[Nx + 0], lx[4 * (ax + kx * wx) + 3] = zx[Nx + 1];
        return lx
      }
    };
    class Fx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(xx, px, gx) {
        const Zx = new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength),
          bx = Px(Zx);
        gx(bx.width, bx.height, px.generateMipMaps, !1, (() => {
          Ux(px, Zx)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);