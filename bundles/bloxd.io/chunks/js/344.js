export const id = 344;
export const ids = [344];
export const modules = {
  54020: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      _TGATextureLoader: () => ox
    });
    var Kx = Hx(41392);

    function rx(xx) {
      let Ex = 0;
      return {
        id_length: xx[Ex++],
        colormap_type: xx[Ex++],
        image_type: xx[Ex++],
        colormap_index: xx[Ex++] | xx[Ex++] << 8,
        colormap_length: xx[Ex++] | xx[Ex++] << 8,
        colormap_size: xx[Ex++],
        origin: [xx[Ex++] | xx[Ex++] << 8, xx[Ex++] | xx[Ex++] << 8],
        width: xx[Ex++] | xx[Ex++] << 8,
        height: xx[Ex++] | xx[Ex++] << 8,
        pixel_size: xx[Ex++],
        flags: xx[17]
      }
    }

    function vx(xx, Ex) {
      if (Ex.length < 19) return void Kx.d.Error("Unable to load TGA file - Not enough data to contain header");
      let Hx = 18;
      const vx = rx(Ex);
      if (vx.id_length + Hx > Ex.length) return void Kx.d.Error("Unable to load TGA file - Not enough data");
      Hx += vx.id_length;
      let ox, fx = !1,
        cx = !1,
        Tx = !1;
      switch (vx.image_type) {
        case 9:
          fx = !0;
        case 1:
          cx = !0;
          break;
        case 10:
          fx = !0;
        case 2:
          break;
        case 11:
          fx = !0;
        case 3:
          Tx = !0
      }
      const px = vx.pixel_size >> 3,
        hx = vx.width * vx.height * px;
      let Px, Zx, jx, Yx, Sx, dx, Gx;
      if (cx && (Px = Ex.subarray(Hx, Hx += vx.colormap_length * (vx.colormap_size >> 3))), fx) {
        let xx, Kx, rx;
        ox = new Uint8Array(hx);
        let vx = 0;
        const Bx = new Uint8Array(px);
        for (; Hx < hx && vx < hx;)
          if (xx = Ex[Hx++], Kx = 1 + (127 & xx), 128 & xx) {
            for (rx = 0; rx < px; ++rx) Bx[rx] = Ex[Hx++];
            for (rx = 0; rx < Kx; ++rx) ox.set(Bx, vx + rx * px);
            vx += px * Kx
          } else {
            for (Kx *= px, rx = 0; rx < Kx; ++rx) ox[vx + rx] = Ex[Hx++];
            vx += Kx
          }
      } else ox = Ex.subarray(Hx, Hx + (cx ? vx.width * vx.height : hx));
      switch ((48 & vx.flags) >> 4) {
        default:
        case 2:
          Zx = 0, Yx = 1, Gx = vx.width, jx = 0, Sx = 1, dx = vx.height;
          break;
        case 0:
          Zx = 0, Yx = 1, Gx = vx.width, jx = vx.height - 1, Sx = -1, dx = -1;
          break;
        case 3:
          Zx = vx.width - 1, Yx = -1, Gx = -1, jx = 0, Sx = 1, dx = vx.height;
          break;
        case 1:
          Zx = vx.width - 1, Yx = -1, Gx = -1, jx = vx.height - 1, Sx = -1, dx = -1
      }
      const ux = "_getImageData" + (Tx ? "Grey" : "") + vx.pixel_size + "bits",
        ax = Bx[ux](vx, Px, ox, jx, Sx, dx, Zx, Yx, Gx);
      xx.bS()._uploadDataToTextureDirectly(xx, ax)
    }
    const Bx = {
      GetTGAHeader: rx,
      UploadContent: vx,
      _getImageData8bits: function(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
        const cx = Hx,
          Tx = Ex,
          px = xx.width,
          hx = xx.height;
        let Px, Zx, jx, Yx = 0;
        const Sx = new Uint8Array(px * hx * 4);
        for (jx = Kx; jx !== vx; jx += rx)
          for (Zx = Bx; Zx !== fx; Zx += ox, Yx++) Px = cx[Yx], Sx[4 * (Zx + px * jx) + 3] = 255, Sx[4 * (Zx + px * jx) + 2] = Tx[3 * Px + 0], Sx[4 * (Zx + px * jx) + 1] = Tx[3 * Px + 1], Sx[4 * (Zx + px * jx) + 0] = Tx[3 * Px + 2];
        return Sx
      },
      _getImageData16bits: function(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
        const cx = Hx,
          Tx = xx.width,
          px = xx.height;
        let hx, Px, Zx, jx = 0;
        const Yx = new Uint8Array(Tx * px * 4);
        for (Zx = Kx; Zx !== vx; Zx += rx)
          for (Px = Bx; Px !== fx; Px += ox, jx += 2) {
            hx = cx[jx + 0] + (cx[jx + 1] << 8);
            const xx = 255 * ((31744 & hx) >> 10) / 31 | 0,
              Ex = 255 * ((992 & hx) >> 5) / 31 | 0,
              Hx = 255 * (31 & hx) / 31 | 0;
            Yx[4 * (Px + Tx * Zx) + 0] = xx, Yx[4 * (Px + Tx * Zx) + 1] = Ex, Yx[4 * (Px + Tx * Zx) + 2] = Hx, Yx[4 * (Px + Tx * Zx) + 3] = 32768 & hx ? 0 : 255
          }
        return Yx
      },
      _getImageData24bits: function(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
        const cx = Hx,
          Tx = xx.width,
          px = xx.height;
        let hx, Px, Zx = 0;
        const jx = new Uint8Array(Tx * px * 4);
        for (Px = Kx; Px !== vx; Px += rx)
          for (hx = Bx; hx !== fx; hx += ox, Zx += 3) jx[4 * (hx + Tx * Px) + 3] = 255, jx[4 * (hx + Tx * Px) + 2] = cx[Zx + 0], jx[4 * (hx + Tx * Px) + 1] = cx[Zx + 1], jx[4 * (hx + Tx * Px) + 0] = cx[Zx + 2];
        return jx
      },
      _getImageData32bits: function(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
        const cx = Hx,
          Tx = xx.width,
          px = xx.height;
        let hx, Px, Zx = 0;
        const jx = new Uint8Array(Tx * px * 4);
        for (Px = Kx; Px !== vx; Px += rx)
          for (hx = Bx; hx !== fx; hx += ox, Zx += 4) jx[4 * (hx + Tx * Px) + 2] = cx[Zx + 0], jx[4 * (hx + Tx * Px) + 1] = cx[Zx + 1], jx[4 * (hx + Tx * Px) + 0] = cx[Zx + 2], jx[4 * (hx + Tx * Px) + 3] = cx[Zx + 3];
        return jx
      },
      _getImageDataGrey8bits: function(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
        const cx = Hx,
          Tx = xx.width,
          px = xx.height;
        let hx, Px, Zx, jx = 0;
        const Yx = new Uint8Array(Tx * px * 4);
        for (Zx = Kx; Zx !== vx; Zx += rx)
          for (Px = Bx; Px !== fx; Px += ox, jx++) hx = cx[jx], Yx[4 * (Px + Tx * Zx) + 0] = hx, Yx[4 * (Px + Tx * Zx) + 1] = hx, Yx[4 * (Px + Tx * Zx) + 2] = hx, Yx[4 * (Px + Tx * Zx) + 3] = 255;
        return Yx
      },
      _getImageDataGrey16bits: function(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
        const cx = Hx,
          Tx = xx.width,
          px = xx.height;
        let hx, Px, Zx = 0;
        const jx = new Uint8Array(Tx * px * 4);
        for (Px = Kx; Px !== vx; Px += rx)
          for (hx = Bx; hx !== fx; hx += ox, Zx += 2) jx[4 * (hx + Tx * Px) + 0] = cx[Zx + 0], jx[4 * (hx + Tx * Px) + 1] = cx[Zx + 0], jx[4 * (hx + Tx * Px) + 2] = cx[Zx + 0], jx[4 * (hx + Tx * Px) + 3] = cx[Zx + 1];
        return jx
      }
    };
    class ox {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(xx, Ex, Hx) {
        const Kx = new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength),
          Bx = rx(Kx);
        Hx(Bx.width, Bx.height, Ex.generateMipMaps, !1, (() => {
          vx(Ex, Kx)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);