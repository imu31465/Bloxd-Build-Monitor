export const id = 672;
export const ids = [672];
export const modules = {
  57273: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      _HDRTextureLoader: () => kx
    });
    var Zx = gx(40666);
    class Px {
      static ConvertPanoramaToCubemap(xx, px, gx, Zx) {
        let Px, Ux = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          bx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!xx) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (xx.length != px * gx * 3) {
          if (xx.length != px * gx * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          Px = 4
        } else Px = 3;
        return {
          front: this.CreateCubemapTexture(Zx, this.FACE_FRONT, xx, px, gx, Ux, bx, Px),
          back: this.CreateCubemapTexture(Zx, this.FACE_BACK, xx, px, gx, Ux, bx, Px),
          left: this.CreateCubemapTexture(Zx, this.FACE_LEFT, xx, px, gx, Ux, bx, Px),
          right: this.CreateCubemapTexture(Zx, this.FACE_RIGHT, xx, px, gx, Ux, bx, Px),
          up: this.CreateCubemapTexture(Zx, this.FACE_UP, xx, px, gx, Ux, bx, Px),
          down: this.CreateCubemapTexture(Zx, this.FACE_DOWN, xx, px, gx, Ux, bx, Px),
          size: Zx,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(xx, px, gx, Zx, Px, Ux, bx, Fx) {
        const fx = new ArrayBuffer(xx * xx * 4 * 3),
          zx = new Float32Array(fx),
          kx = Ux ? Math.max(1, Math.round(Zx / 4 / xx)) : 1,
          sx = 1 / kx,
          ax = sx * sx,
          wx = px[1].subtract(px[0]).scale(sx / xx),
          Nx = px[3].subtract(px[2]).scale(sx / xx),
          lx = 1 / xx;
        let Ix = 0;
        for (let cx = 0; cx < xx; cx++)
          for (let Ux = 0; Ux < kx; Ux++) {
            let Ux = px[0],
              fx = px[2];
            for (let px = 0; px < xx; px++)
              for (let sx = 0; sx < kx; sx++) {
                const kx = fx.subtract(Ux).scale(Ix).add(Ux);
                kx.normalize();
                const sx = this.CalcProjectionSpherical(kx, gx, Zx, Px, Fx, bx);
                zx[cx * xx * 3 + 3 * px + 0] += sx.r * ax, zx[cx * xx * 3 + 3 * px + 1] += sx.g * ax, zx[cx * xx * 3 + 3 * px + 2] += sx.b * ax, Ux = Ux.add(wx), fx = fx.add(Nx)
              }
            Ix += lx * sx
          }
        return zx
      }
      static CalcProjectionSpherical(xx, px, gx, Zx, Px, Ux) {
        let bx = Math.atan2(xx.z, xx.x);
        const Fx = Math.acos(xx.y);
        for (; bx < -Math.PI;) bx += 2 * Math.PI;
        for (; bx > Math.PI;) bx -= 2 * Math.PI;
        let fx = bx / Math.PI;
        const zx = Fx / Math.PI;
        fx = .5 * fx + .5;
        let kx = Math.round(fx * gx);
        kx < 0 ? kx = 0 : kx >= gx && (kx = gx - 1);
        let sx = Math.round(zx * Zx);
        sx < 0 ? sx = 0 : sx >= Zx && (sx = Zx - 1);
        const ax = Ux ? Zx - sx - 1 : sx;
        return {
          r: px[ax * gx * Px + kx * Px + 0],
          g: px[ax * gx * Px + kx * Px + 1],
          b: px[ax * gx * Px + kx * Px + 2]
        }
      }
    }

    function Ux(xx, px, gx, Zx, Px, Ux) {
      Px > 0 ? (Px = function(xx, px) {
        return px > 1023 ? xx * Math.pow(2, 1023) * Math.pow(2, px - 1023) : px < -1074 ? xx * Math.pow(2, -1074) * Math.pow(2, px + 1074) : xx * Math.pow(2, px)
      }(1, Px - 136), xx[Ux + 0] = px * Px, xx[Ux + 1] = gx * Px, xx[Ux + 2] = Zx * Px) : (xx[Ux + 0] = 0, xx[Ux + 1] = 0, xx[Ux + 2] = 0)
    }

    function bx(xx, px) {
      let gx, Zx = "";
      for (let Px = px; Px < xx.length - px && (gx = String.fromCharCode(xx[Px]), "\n" != gx); Px++) Zx += gx;
      return Zx
    }

    function Fx(xx) {
      let px = bx(xx, 0);
      if ("#" != px[0] || "?" != px[1]) throw "Bad HDR Format.";
      let gx = !1,
        Zx = !1,
        Px = 0;
      do {
        Px += px.length + 1, px = bx(xx, Px), "FORMAT=32-bit_rle_rgbe" == px ? Zx = !0 : 0 == px.length && (gx = !0)
      } while (!gx);
      if (!Zx) throw "HDR Bad header format, unsupported FORMAT";
      Px += px.length + 1, px = bx(xx, Px);
      const Ux = /^-Y (.*) \+X (.*)$/g.exec(px);
      if (!Ux || Ux.length < 3) throw "HDR Bad header format, no size";
      const Fx = parseInt(Ux[2]),
        fx = parseInt(Ux[1]);
      if (Fx < 8 || Fx > 32767) throw "HDR Bad header format, unsupported size";
      return Px += px.length + 1, {
        height: fx,
        width: Fx,
        dataPosition: Px
      }
    }

    function fx(xx, px) {
      return function(xx, px) {
        let gx = px.height;
        const Zx = px.width;
        let Px, bx, Fx, fx, kx, sx, ax, wx, Nx = px.dataPosition;
        const lx = new ArrayBuffer(4 * Zx),
          Ix = new Uint8Array(lx),
          cx = new ArrayBuffer(px.width * px.height * 4 * 3),
          vx = new Float32Array(cx);
        for (; gx > 0;) {
          if (Px = xx[Nx++], bx = xx[Nx++], Fx = xx[Nx++], fx = xx[Nx++], 2 != Px || 2 != bx || 128 & Fx || px.width < 8 || px.width > 32767) return zx(xx, px);
          if ((Fx << 8 | fx) != Zx) throw "HDR Bad header format, wrong scan line width";
          for (sx = 0, wx = 0; wx < 4; wx++)
            for (ax = (wx + 1) * Zx; sx < ax;)
              if (Px = xx[Nx++], bx = xx[Nx++], Px > 128) {
                if (kx = Px - 128, 0 == kx || kx > ax - sx) throw "HDR Bad Format, bad scanline data (run)";
                for (; kx-- > 0;) Ix[sx++] = bx
              } else {
                if (kx = Px, 0 == kx || kx > ax - sx) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Ix[sx++] = bx, --kx > 0)
                  for (let px = 0; px < kx; px++) Ix[sx++] = xx[Nx++]
              } for (wx = 0; wx < Zx; wx++) Px = Ix[wx], bx = Ix[wx + Zx], Fx = Ix[wx + 2 * Zx], fx = Ix[wx + 3 * Zx], Ux(vx, Px, bx, Fx, fx, (px.height - gx) * Zx * 3 + 3 * wx);
          gx--
        }
        return vx
      }(xx, px)
    }

    function zx(xx, px) {
      let gx = px.height;
      const Zx = px.width;
      let Px, bx, Fx, fx, zx, kx = px.dataPosition;
      const sx = new ArrayBuffer(px.width * px.height * 4 * 3),
        ax = new Float32Array(sx);
      for (; gx > 0;) {
        for (zx = 0; zx < px.width; zx++) Px = xx[kx++], bx = xx[kx++], Fx = xx[kx++], fx = xx[kx++], Ux(ax, Px, bx, Fx, fx, (px.height - gx) * Zx * 3 + 3 * zx);
        gx--
      }
      return ax
    }
    Px.FACE_LEFT = [new Zx.o(-1, -1, -1), new Zx.o(1, -1, -1), new Zx.o(-1, 1, -1), new Zx.o(1, 1, -1)], Px.FACE_RIGHT = [new Zx.o(1, -1, 1), new Zx.o(-1, -1, 1), new Zx.o(1, 1, 1), new Zx.o(-1, 1, 1)], Px.FACE_FRONT = [new Zx.o(1, -1, -1), new Zx.o(1, -1, 1), new Zx.o(1, 1, -1), new Zx.o(1, 1, 1)], Px.FACE_BACK = [new Zx.o(-1, -1, 1), new Zx.o(-1, -1, -1), new Zx.o(-1, 1, 1), new Zx.o(-1, 1, -1)], Px.FACE_DOWN = [new Zx.o(1, 1, -1), new Zx.o(1, 1, 1), new Zx.o(-1, 1, -1), new Zx.o(-1, 1, 1)], Px.FACE_UP = [new Zx.o(-1, -1, -1), new Zx.o(-1, -1, 1), new Zx.o(1, -1, -1), new Zx.o(1, -1, 1)];
    class kx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(xx, px, gx) {
        const Zx = new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength),
          Px = Fx(Zx),
          Ux = fx(Zx, Px),
          bx = Px.width * Px.height,
          zx = new Float32Array(4 * bx);
        for (let Fx = 0; Fx < bx; Fx += 1) zx[4 * Fx] = Ux[3 * Fx], zx[4 * Fx + 1] = Ux[3 * Fx + 1], zx[4 * Fx + 2] = Ux[3 * Fx + 2], zx[4 * Fx + 3] = 1;
        gx(Px.width, Px.height, px.generateMipMaps, !1, (() => {
          const xx = px.uN();
          px.type = 1, px.format = 5, px._gammaSpace = !1, xx._uploadDataToTextureDirectly(px, zx)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);