export const id = 636;
export const ids = [636];
export const modules = {
  55226: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      _HDRTextureLoader: () => Dx
    });
    var rx = Ox(39428);
    class Kx {
      static ConvertPanoramaToCubemap(xx, Hx, Ox, rx) {
        let Kx, hx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          cx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!xx) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (xx.length != Hx * Ox * 3) {
          if (xx.length != Hx * Ox * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          Kx = 4
        } else Kx = 3;
        return {
          front: this.CreateCubemapTexture(rx, this.FACE_FRONT, xx, Hx, Ox, hx, cx, Kx),
          back: this.CreateCubemapTexture(rx, this.FACE_BACK, xx, Hx, Ox, hx, cx, Kx),
          left: this.CreateCubemapTexture(rx, this.FACE_LEFT, xx, Hx, Ox, hx, cx, Kx),
          right: this.CreateCubemapTexture(rx, this.FACE_RIGHT, xx, Hx, Ox, hx, cx, Kx),
          up: this.CreateCubemapTexture(rx, this.FACE_UP, xx, Hx, Ox, hx, cx, Kx),
          down: this.CreateCubemapTexture(rx, this.FACE_DOWN, xx, Hx, Ox, hx, cx, Kx),
          size: rx,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
        const tx = new ArrayBuffer(xx * xx * 4 * 3),
          Sx = new Float32Array(tx),
          Dx = hx ? Math.max(1, Math.round(rx / 4 / xx)) : 1,
          ox = 1 / Dx,
          ix = ox * ox,
          Xx = Hx[1].subtract(Hx[0]).scale(ox / xx),
          Ix = Hx[3].subtract(Hx[2]).scale(ox / xx),
          jx = 1 / xx;
        let Nx = 0;
        for (let Ax = 0; Ax < xx; Ax++)
          for (let hx = 0; hx < Dx; hx++) {
            let hx = Hx[0],
              tx = Hx[2];
            for (let Hx = 0; Hx < xx; Hx++)
              for (let ox = 0; ox < Dx; ox++) {
                const Dx = tx.subtract(hx).scale(Nx).add(hx);
                Dx.normalize();
                const ox = this.CalcProjectionSpherical(Dx, Ox, rx, Kx, Jx, cx);
                Sx[Ax * xx * 3 + 3 * Hx + 0] += ox.r * ix, Sx[Ax * xx * 3 + 3 * Hx + 1] += ox.g * ix, Sx[Ax * xx * 3 + 3 * Hx + 2] += ox.b * ix, hx = hx.add(Xx), tx = tx.add(Ix)
              }
            Nx += jx * ox
          }
        return Sx
      }
      static CalcProjectionSpherical(xx, Hx, Ox, rx, Kx, hx) {
        let cx = Math.atan2(xx.z, xx.x);
        const Jx = Math.acos(xx.y);
        for (; cx < -Math.PI;) cx += 2 * Math.PI;
        for (; cx > Math.PI;) cx -= 2 * Math.PI;
        let tx = cx / Math.PI;
        const Sx = Jx / Math.PI;
        tx = .5 * tx + .5;
        let Dx = Math.round(tx * Ox);
        Dx < 0 ? Dx = 0 : Dx >= Ox && (Dx = Ox - 1);
        let ox = Math.round(Sx * rx);
        ox < 0 ? ox = 0 : ox >= rx && (ox = rx - 1);
        const ix = hx ? rx - ox - 1 : ox;
        return {
          r: Hx[ix * Ox * Kx + Dx * Kx + 0],
          g: Hx[ix * Ox * Kx + Dx * Kx + 1],
          b: Hx[ix * Ox * Kx + Dx * Kx + 2]
        }
      }
    }

    function hx(xx, Hx, Ox, rx, Kx, hx) {
      Kx > 0 ? (Kx = function(xx, Hx) {
        return Hx > 1023 ? xx * Math.pow(2, 1023) * Math.pow(2, Hx - 1023) : Hx < -1074 ? xx * Math.pow(2, -1074) * Math.pow(2, Hx + 1074) : xx * Math.pow(2, Hx)
      }(1, Kx - 136), xx[hx + 0] = Hx * Kx, xx[hx + 1] = Ox * Kx, xx[hx + 2] = rx * Kx) : (xx[hx + 0] = 0, xx[hx + 1] = 0, xx[hx + 2] = 0)
    }

    function cx(xx, Hx) {
      let Ox, rx = "";
      for (let Kx = Hx; Kx < xx.length - Hx && (Ox = String.fromCharCode(xx[Kx]), "\n" != Ox); Kx++) rx += Ox;
      return rx
    }

    function Jx(xx) {
      let Hx = cx(xx, 0);
      if ("#" != Hx[0] || "?" != Hx[1]) throw "Bad HDR Format.";
      let Ox = !1,
        rx = !1,
        Kx = 0;
      do {
        Kx += Hx.length + 1, Hx = cx(xx, Kx), "FORMAT=32-bit_rle_rgbe" == Hx ? rx = !0 : 0 == Hx.length && (Ox = !0)
      } while (!Ox);
      if (!rx) throw "HDR Bad header format, unsupported FORMAT";
      Kx += Hx.length + 1, Hx = cx(xx, Kx);
      const hx = /^-Y (.*) \+X (.*)$/g.exec(Hx);
      if (!hx || hx.length < 3) throw "HDR Bad header format, no size";
      const Jx = parseInt(hx[2]),
        tx = parseInt(hx[1]);
      if (Jx < 8 || Jx > 32767) throw "HDR Bad header format, unsupported size";
      return Kx += Hx.length + 1, {
        height: tx,
        width: Jx,
        dataPosition: Kx
      }
    }

    function tx(xx, Hx) {
      return function(xx, Hx) {
        let Ox = Hx.height;
        const rx = Hx.width;
        let Kx, cx, Jx, tx, Dx, ox, ix, Xx, Ix = Hx.dataPosition;
        const jx = new ArrayBuffer(4 * rx),
          Nx = new Uint8Array(jx),
          Ax = new ArrayBuffer(Hx.width * Hx.height * 4 * 3),
          fx = new Float32Array(Ax);
        for (; Ox > 0;) {
          if (Kx = xx[Ix++], cx = xx[Ix++], Jx = xx[Ix++], tx = xx[Ix++], 2 != Kx || 2 != cx || 128 & Jx || Hx.width < 8 || Hx.width > 32767) return Sx(xx, Hx);
          if ((Jx << 8 | tx) != rx) throw "HDR Bad header format, wrong scan line width";
          for (ox = 0, Xx = 0; Xx < 4; Xx++)
            for (ix = (Xx + 1) * rx; ox < ix;)
              if (Kx = xx[Ix++], cx = xx[Ix++], Kx > 128) {
                if (Dx = Kx - 128, 0 == Dx || Dx > ix - ox) throw "HDR Bad Format, bad scanline data (run)";
                for (; Dx-- > 0;) Nx[ox++] = cx
              } else {
                if (Dx = Kx, 0 == Dx || Dx > ix - ox) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Nx[ox++] = cx, --Dx > 0)
                  for (let Hx = 0; Hx < Dx; Hx++) Nx[ox++] = xx[Ix++]
              } for (Xx = 0; Xx < rx; Xx++) Kx = Nx[Xx], cx = Nx[Xx + rx], Jx = Nx[Xx + 2 * rx], tx = Nx[Xx + 3 * rx], hx(fx, Kx, cx, Jx, tx, (Hx.height - Ox) * rx * 3 + 3 * Xx);
          Ox--
        }
        return fx
      }(xx, Hx)
    }

    function Sx(xx, Hx) {
      let Ox = Hx.height;
      const rx = Hx.width;
      let Kx, cx, Jx, tx, Sx, Dx = Hx.dataPosition;
      const ox = new ArrayBuffer(Hx.width * Hx.height * 4 * 3),
        ix = new Float32Array(ox);
      for (; Ox > 0;) {
        for (Sx = 0; Sx < Hx.width; Sx++) Kx = xx[Dx++], cx = xx[Dx++], Jx = xx[Dx++], tx = xx[Dx++], hx(ix, Kx, cx, Jx, tx, (Hx.height - Ox) * rx * 3 + 3 * Sx);
        Ox--
      }
      return ix
    }
    Kx.FACE_LEFT = [new rx.n(-1, -1, -1), new rx.n(1, -1, -1), new rx.n(-1, 1, -1), new rx.n(1, 1, -1)], Kx.FACE_RIGHT = [new rx.n(1, -1, 1), new rx.n(-1, -1, 1), new rx.n(1, 1, 1), new rx.n(-1, 1, 1)], Kx.FACE_FRONT = [new rx.n(1, -1, -1), new rx.n(1, -1, 1), new rx.n(1, 1, -1), new rx.n(1, 1, 1)], Kx.FACE_BACK = [new rx.n(-1, -1, 1), new rx.n(-1, -1, -1), new rx.n(-1, 1, 1), new rx.n(-1, 1, -1)], Kx.FACE_DOWN = [new rx.n(1, 1, -1), new rx.n(1, 1, 1), new rx.n(-1, 1, -1), new rx.n(-1, 1, 1)], Kx.FACE_UP = [new rx.n(-1, -1, -1), new rx.n(-1, -1, 1), new rx.n(1, -1, -1), new rx.n(1, -1, 1)];
    class Dx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(xx, Hx, Ox) {
        const rx = new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength),
          Kx = Jx(rx),
          hx = tx(rx, Kx),
          cx = Kx.width * Kx.height,
          Sx = new Float32Array(4 * cx);
        for (let Jx = 0; Jx < cx; Jx += 1) Sx[4 * Jx] = hx[3 * Jx], Sx[4 * Jx + 1] = hx[3 * Jx + 1], Sx[4 * Jx + 2] = hx[3 * Jx + 2], Sx[4 * Jx + 3] = 1;
        Ox(Kx.width, Kx.height, Hx.generateMipMaps, !1, (() => {
          const xx = Hx.rj();
          Hx.type = 1, Hx.format = 5, Hx._gammaSpace = !1, xx._uploadDataToTextureDirectly(Hx, Sx)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);