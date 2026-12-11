export const id = 342;
export const ids = [342];
export const modules = {
  54005: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      _HDRTextureLoader: () => Tx
    });
    var Kx = Hx(41527);
    class rx {
      static ConvertPanoramaToCubemap(xx, Ex, Hx, Kx) {
        let rx, vx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Bx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!xx) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (xx.length != Ex * Hx * 3) {
          if (xx.length != Ex * Hx * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          rx = 4
        } else rx = 3;
        return {
          front: this.CreateCubemapTexture(Kx, this.FACE_FRONT, xx, Ex, Hx, vx, Bx, rx),
          back: this.CreateCubemapTexture(Kx, this.FACE_BACK, xx, Ex, Hx, vx, Bx, rx),
          left: this.CreateCubemapTexture(Kx, this.FACE_LEFT, xx, Ex, Hx, vx, Bx, rx),
          right: this.CreateCubemapTexture(Kx, this.FACE_RIGHT, xx, Ex, Hx, vx, Bx, rx),
          up: this.CreateCubemapTexture(Kx, this.FACE_UP, xx, Ex, Hx, vx, Bx, rx),
          down: this.CreateCubemapTexture(Kx, this.FACE_DOWN, xx, Ex, Hx, vx, Bx, rx),
          size: Kx,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(xx, Ex, Hx, Kx, rx, vx, Bx, ox) {
        const fx = new ArrayBuffer(xx * xx * 4 * 3),
          cx = new Float32Array(fx),
          Tx = vx ? Math.max(1, Math.round(Kx / 4 / xx)) : 1,
          px = 1 / Tx,
          hx = px * px,
          Px = Ex[1].subtract(Ex[0]).scale(px / xx),
          Zx = Ex[3].subtract(Ex[2]).scale(px / xx),
          jx = 1 / xx;
        let Yx = 0;
        for (let Sx = 0; Sx < xx; Sx++)
          for (let vx = 0; vx < Tx; vx++) {
            let vx = Ex[0],
              fx = Ex[2];
            for (let Ex = 0; Ex < xx; Ex++)
              for (let px = 0; px < Tx; px++) {
                const Tx = fx.subtract(vx).scale(Yx).add(vx);
                Tx.normalize();
                const px = this.CalcProjectionSpherical(Tx, Hx, Kx, rx, ox, Bx);
                cx[Sx * xx * 3 + 3 * Ex + 0] += px.r * hx, cx[Sx * xx * 3 + 3 * Ex + 1] += px.g * hx, cx[Sx * xx * 3 + 3 * Ex + 2] += px.b * hx, vx = vx.add(Px), fx = fx.add(Zx)
              }
            Yx += jx * px
          }
        return cx
      }
      static CalcProjectionSpherical(xx, Ex, Hx, Kx, rx, vx) {
        let Bx = Math.atan2(xx.z, xx.x);
        const ox = Math.acos(xx.y);
        for (; Bx < -Math.PI;) Bx += 2 * Math.PI;
        for (; Bx > Math.PI;) Bx -= 2 * Math.PI;
        let fx = Bx / Math.PI;
        const cx = ox / Math.PI;
        fx = .5 * fx + .5;
        let Tx = Math.round(fx * Hx);
        Tx < 0 ? Tx = 0 : Tx >= Hx && (Tx = Hx - 1);
        let px = Math.round(cx * Kx);
        px < 0 ? px = 0 : px >= Kx && (px = Kx - 1);
        const hx = vx ? Kx - px - 1 : px;
        return {
          r: Ex[hx * Hx * rx + Tx * rx + 0],
          g: Ex[hx * Hx * rx + Tx * rx + 1],
          b: Ex[hx * Hx * rx + Tx * rx + 2]
        }
      }
    }

    function vx(xx, Ex, Hx, Kx, rx, vx) {
      rx > 0 ? (rx = function(xx, Ex) {
        return Ex > 1023 ? xx * Math.pow(2, 1023) * Math.pow(2, Ex - 1023) : Ex < -1074 ? xx * Math.pow(2, -1074) * Math.pow(2, Ex + 1074) : xx * Math.pow(2, Ex)
      }(1, rx - 136), xx[vx + 0] = Ex * rx, xx[vx + 1] = Hx * rx, xx[vx + 2] = Kx * rx) : (xx[vx + 0] = 0, xx[vx + 1] = 0, xx[vx + 2] = 0)
    }

    function Bx(xx, Ex) {
      let Hx, Kx = "";
      for (let rx = Ex; rx < xx.length - Ex && (Hx = String.fromCharCode(xx[rx]), "\n" != Hx); rx++) Kx += Hx;
      return Kx
    }

    function ox(xx) {
      let Ex = Bx(xx, 0);
      if ("#" != Ex[0] || "?" != Ex[1]) throw "Bad HDR Format.";
      let Hx = !1,
        Kx = !1,
        rx = 0;
      do {
        rx += Ex.length + 1, Ex = Bx(xx, rx), "FORMAT=32-bit_rle_rgbe" == Ex ? Kx = !0 : 0 == Ex.length && (Hx = !0)
      } while (!Hx);
      if (!Kx) throw "HDR Bad header format, unsupported FORMAT";
      rx += Ex.length + 1, Ex = Bx(xx, rx);
      const vx = /^-Y (.*) \+X (.*)$/g.exec(Ex);
      if (!vx || vx.length < 3) throw "HDR Bad header format, no size";
      const ox = parseInt(vx[2]),
        fx = parseInt(vx[1]);
      if (ox < 8 || ox > 32767) throw "HDR Bad header format, unsupported size";
      return rx += Ex.length + 1, {
        height: fx,
        width: ox,
        dataPosition: rx
      }
    }

    function fx(xx, Ex) {
      return function(xx, Ex) {
        let Hx = Ex.height;
        const Kx = Ex.width;
        let rx, Bx, ox, fx, Tx, px, hx, Px, Zx = Ex.dataPosition;
        const jx = new ArrayBuffer(4 * Kx),
          Yx = new Uint8Array(jx),
          Sx = new ArrayBuffer(Ex.width * Ex.height * 4 * 3),
          dx = new Float32Array(Sx);
        for (; Hx > 0;) {
          if (rx = xx[Zx++], Bx = xx[Zx++], ox = xx[Zx++], fx = xx[Zx++], 2 != rx || 2 != Bx || 128 & ox || Ex.width < 8 || Ex.width > 32767) return cx(xx, Ex);
          if ((ox << 8 | fx) != Kx) throw "HDR Bad header format, wrong scan line width";
          for (px = 0, Px = 0; Px < 4; Px++)
            for (hx = (Px + 1) * Kx; px < hx;)
              if (rx = xx[Zx++], Bx = xx[Zx++], rx > 128) {
                if (Tx = rx - 128, 0 == Tx || Tx > hx - px) throw "HDR Bad Format, bad scanline data (run)";
                for (; Tx-- > 0;) Yx[px++] = Bx
              } else {
                if (Tx = rx, 0 == Tx || Tx > hx - px) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Yx[px++] = Bx, --Tx > 0)
                  for (let Ex = 0; Ex < Tx; Ex++) Yx[px++] = xx[Zx++]
              } for (Px = 0; Px < Kx; Px++) rx = Yx[Px], Bx = Yx[Px + Kx], ox = Yx[Px + 2 * Kx], fx = Yx[Px + 3 * Kx], vx(dx, rx, Bx, ox, fx, (Ex.height - Hx) * Kx * 3 + 3 * Px);
          Hx--
        }
        return dx
      }(xx, Ex)
    }

    function cx(xx, Ex) {
      let Hx = Ex.height;
      const Kx = Ex.width;
      let rx, Bx, ox, fx, cx, Tx = Ex.dataPosition;
      const px = new ArrayBuffer(Ex.width * Ex.height * 4 * 3),
        hx = new Float32Array(px);
      for (; Hx > 0;) {
        for (cx = 0; cx < Ex.width; cx++) rx = xx[Tx++], Bx = xx[Tx++], ox = xx[Tx++], fx = xx[Tx++], vx(hx, rx, Bx, ox, fx, (Ex.height - Hx) * Kx * 3 + 3 * cx);
        Hx--
      }
      return hx
    }
    rx.FACE_LEFT = [new Kx.m(-1, -1, -1), new Kx.m(1, -1, -1), new Kx.m(-1, 1, -1), new Kx.m(1, 1, -1)], rx.FACE_RIGHT = [new Kx.m(1, -1, 1), new Kx.m(-1, -1, 1), new Kx.m(1, 1, 1), new Kx.m(-1, 1, 1)], rx.FACE_FRONT = [new Kx.m(1, -1, -1), new Kx.m(1, -1, 1), new Kx.m(1, 1, -1), new Kx.m(1, 1, 1)], rx.FACE_BACK = [new Kx.m(-1, -1, 1), new Kx.m(-1, -1, -1), new Kx.m(-1, 1, 1), new Kx.m(-1, 1, -1)], rx.FACE_DOWN = [new Kx.m(1, 1, -1), new Kx.m(1, 1, 1), new Kx.m(-1, 1, -1), new Kx.m(-1, 1, 1)], rx.FACE_UP = [new Kx.m(-1, -1, -1), new Kx.m(-1, -1, 1), new Kx.m(1, -1, -1), new Kx.m(1, -1, 1)];
    class Tx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(xx, Ex, Hx) {
        const Kx = new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength),
          rx = ox(Kx),
          vx = fx(Kx, rx),
          Bx = rx.width * rx.height,
          cx = new Float32Array(4 * Bx);
        for (let ox = 0; ox < Bx; ox += 1) cx[4 * ox] = vx[3 * ox], cx[4 * ox + 1] = vx[3 * ox + 1], cx[4 * ox + 2] = vx[3 * ox + 2], cx[4 * ox + 3] = 1;
        Hx(rx.width, rx.height, Ex.generateMipMaps, !1, (() => {
          const xx = Ex.bS();
          Ex.type = 1, Ex.format = 5, Ex._gammaSpace = !1, xx._uploadDataToTextureDirectly(Ex, cx)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);