export const id = 638;
export const ids = [638];
export const modules = {
  55246: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      _TGATextureLoader: () => Jx
    });
    var rx = Ox(41066);

    function Kx(xx) {
      let Hx = 0;
      return {
        id_length: xx[Hx++],
        colormap_type: xx[Hx++],
        image_type: xx[Hx++],
        colormap_index: xx[Hx++] | xx[Hx++] << 8,
        colormap_length: xx[Hx++] | xx[Hx++] << 8,
        colormap_size: xx[Hx++],
        origin: [xx[Hx++] | xx[Hx++] << 8, xx[Hx++] | xx[Hx++] << 8],
        width: xx[Hx++] | xx[Hx++] << 8,
        height: xx[Hx++] | xx[Hx++] << 8,
        pixel_size: xx[Hx++],
        flags: xx[17]
      }
    }

    function hx(xx, Hx) {
      if (Hx.length < 19) return void rx.d.Error("Unable to load TGA file - Not enough data to contain header");
      let Ox = 18;
      const hx = Kx(Hx);
      if (hx.id_length + Ox > Hx.length) return void rx.d.Error("Unable to load TGA file - Not enough data");
      Ox += hx.id_length;
      let Jx, tx = !1,
        Sx = !1,
        Dx = !1;
      switch (hx.image_type) {
        case 9:
          tx = !0;
        case 1:
          Sx = !0;
          break;
        case 10:
          tx = !0;
        case 2:
          break;
        case 11:
          tx = !0;
        case 3:
          Dx = !0
      }
      const ox = hx.pixel_size >> 3,
        ix = hx.width * hx.height * ox;
      let Xx, Ix, jx, Nx, Ax, fx, Tx;
      if (Sx && (Xx = Hx.subarray(Ox, Ox += hx.colormap_length * (hx.colormap_size >> 3))), tx) {
        let xx, rx, Kx;
        Jx = new Uint8Array(ix);
        let hx = 0;
        const cx = new Uint8Array(ox);
        for (; Ox < ix && hx < ix;)
          if (xx = Hx[Ox++], rx = 1 + (127 & xx), 128 & xx) {
            for (Kx = 0; Kx < ox; ++Kx) cx[Kx] = Hx[Ox++];
            for (Kx = 0; Kx < rx; ++Kx) Jx.set(cx, hx + Kx * ox);
            hx += ox * rx
          } else {
            for (rx *= ox, Kx = 0; Kx < rx; ++Kx) Jx[hx + Kx] = Hx[Ox++];
            hx += rx
          }
      } else Jx = Hx.subarray(Ox, Ox + (Sx ? hx.width * hx.height : ix));
      switch ((48 & hx.flags) >> 4) {
        default:
        case 2:
          Ix = 0, Nx = 1, Tx = hx.width, jx = 0, Ax = 1, fx = hx.height;
          break;
        case 0:
          Ix = 0, Nx = 1, Tx = hx.width, jx = hx.height - 1, Ax = -1, fx = -1;
          break;
        case 3:
          Ix = hx.width - 1, Nx = -1, Tx = -1, jx = 0, Ax = 1, fx = hx.height;
          break;
        case 1:
          Ix = hx.width - 1, Nx = -1, Tx = -1, jx = hx.height - 1, Ax = -1, fx = -1
      }
      const ax = "_getImageData" + (Dx ? "Grey" : "") + hx.pixel_size + "bits",
        Px = cx[ax](hx, Xx, Jx, jx, Ax, fx, Ix, Nx, Tx);
      xx.rj()._uploadDataToTextureDirectly(xx, Px)
    }
    const cx = {
      GetTGAHeader: Kx,
      UploadContent: hx,
      _getImageData8bits: function(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        const Sx = Ox,
          Dx = Hx,
          ox = xx.width,
          ix = xx.height;
        let Xx, Ix, jx, Nx = 0;
        const Ax = new Uint8Array(ox * ix * 4);
        for (jx = rx; jx !== hx; jx += Kx)
          for (Ix = cx; Ix !== tx; Ix += Jx, Nx++) Xx = Sx[Nx], Ax[4 * (Ix + ox * jx) + 3] = 255, Ax[4 * (Ix + ox * jx) + 2] = Dx[3 * Xx + 0], Ax[4 * (Ix + ox * jx) + 1] = Dx[3 * Xx + 1], Ax[4 * (Ix + ox * jx) + 0] = Dx[3 * Xx + 2];
        return Ax
      },
      _getImageData16bits: function(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        const Sx = Ox,
          Dx = xx.width,
          ox = xx.height;
        let ix, Xx, Ix, jx = 0;
        const Nx = new Uint8Array(Dx * ox * 4);
        for (Ix = rx; Ix !== hx; Ix += Kx)
          for (Xx = cx; Xx !== tx; Xx += Jx, jx += 2) {
            ix = Sx[jx + 0] + (Sx[jx + 1] << 8);
            const xx = 255 * ((31744 & ix) >> 10) / 31 | 0,
              Hx = 255 * ((992 & ix) >> 5) / 31 | 0,
              Ox = 255 * (31 & ix) / 31 | 0;
            Nx[4 * (Xx + Dx * Ix) + 0] = xx, Nx[4 * (Xx + Dx * Ix) + 1] = Hx, Nx[4 * (Xx + Dx * Ix) + 2] = Ox, Nx[4 * (Xx + Dx * Ix) + 3] = 32768 & ix ? 0 : 255
          }
        return Nx
      },
      _getImageData24bits: function(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        const Sx = Ox,
          Dx = xx.width,
          ox = xx.height;
        let ix, Xx, Ix = 0;
        const jx = new Uint8Array(Dx * ox * 4);
        for (Xx = rx; Xx !== hx; Xx += Kx)
          for (ix = cx; ix !== tx; ix += Jx, Ix += 3) jx[4 * (ix + Dx * Xx) + 3] = 255, jx[4 * (ix + Dx * Xx) + 2] = Sx[Ix + 0], jx[4 * (ix + Dx * Xx) + 1] = Sx[Ix + 1], jx[4 * (ix + Dx * Xx) + 0] = Sx[Ix + 2];
        return jx
      },
      _getImageData32bits: function(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        const Sx = Ox,
          Dx = xx.width,
          ox = xx.height;
        let ix, Xx, Ix = 0;
        const jx = new Uint8Array(Dx * ox * 4);
        for (Xx = rx; Xx !== hx; Xx += Kx)
          for (ix = cx; ix !== tx; ix += Jx, Ix += 4) jx[4 * (ix + Dx * Xx) + 2] = Sx[Ix + 0], jx[4 * (ix + Dx * Xx) + 1] = Sx[Ix + 1], jx[4 * (ix + Dx * Xx) + 0] = Sx[Ix + 2], jx[4 * (ix + Dx * Xx) + 3] = Sx[Ix + 3];
        return jx
      },
      _getImageDataGrey8bits: function(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        const Sx = Ox,
          Dx = xx.width,
          ox = xx.height;
        let ix, Xx, Ix, jx = 0;
        const Nx = new Uint8Array(Dx * ox * 4);
        for (Ix = rx; Ix !== hx; Ix += Kx)
          for (Xx = cx; Xx !== tx; Xx += Jx, jx++) ix = Sx[jx], Nx[4 * (Xx + Dx * Ix) + 0] = ix, Nx[4 * (Xx + Dx * Ix) + 1] = ix, Nx[4 * (Xx + Dx * Ix) + 2] = ix, Nx[4 * (Xx + Dx * Ix) + 3] = 255;
        return Nx
      },
      _getImageDataGrey16bits: function(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        const Sx = Ox,
          Dx = xx.width,
          ox = xx.height;
        let ix, Xx, Ix = 0;
        const jx = new Uint8Array(Dx * ox * 4);
        for (Xx = rx; Xx !== hx; Xx += Kx)
          for (ix = cx; ix !== tx; ix += Jx, Ix += 2) jx[4 * (ix + Dx * Xx) + 0] = Sx[Ix + 0], jx[4 * (ix + Dx * Xx) + 1] = Sx[Ix + 0], jx[4 * (ix + Dx * Xx) + 2] = Sx[Ix + 0], jx[4 * (ix + Dx * Xx) + 3] = Sx[Ix + 1];
        return jx
      }
    };
    class Jx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(xx, Hx, Ox) {
        const rx = new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength),
          cx = Kx(rx);
        Ox(cx.width, cx.height, Hx.generateMipMaps, !1, (() => {
          hx(Hx, rx)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);