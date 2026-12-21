export const id = 384;
export const ids = [384];
export const modules = {
  55907: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      _HDRTextureLoader: () => Uk
    });
    var rk = jk(43312);
    class Yk {
      static ConvertPanoramaToCubemap(kk, Rk, jk, rk) {
        let Yk, Qk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          wk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!kk) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (kk.length != Rk * jk * 3) {
          if (kk.length != Rk * jk * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          Yk = 4
        } else Yk = 3;
        return {
          front: this.CreateCubemapTexture(rk, this.FACE_FRONT, kk, Rk, jk, Qk, wk, Yk),
          back: this.CreateCubemapTexture(rk, this.FACE_BACK, kk, Rk, jk, Qk, wk, Yk),
          left: this.CreateCubemapTexture(rk, this.FACE_LEFT, kk, Rk, jk, Qk, wk, Yk),
          right: this.CreateCubemapTexture(rk, this.FACE_RIGHT, kk, Rk, jk, Qk, wk, Yk),
          up: this.CreateCubemapTexture(rk, this.FACE_UP, kk, Rk, jk, Qk, wk, Yk),
          down: this.CreateCubemapTexture(rk, this.FACE_DOWN, kk, Rk, jk, Qk, wk, Yk),
          size: rk,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
        const ck = new ArrayBuffer(kk * kk * 4 * 3),
          yk = new Float32Array(ck),
          Uk = Qk ? Math.max(1, Math.round(rk / 4 / kk)) : 1,
          Ak = 1 / Uk,
          Ck = Ak * Ak,
          Ek = Rk[1].subtract(Rk[0]).scale(Ak / kk),
          Gk = Rk[3].subtract(Rk[2]).scale(Ak / kk),
          Lk = 1 / kk;
        let Dk = 0;
        for (let bk = 0; bk < kk; bk++)
          for (let Qk = 0; Qk < Uk; Qk++) {
            let Qk = Rk[0],
              ck = Rk[2];
            for (let Rk = 0; Rk < kk; Rk++)
              for (let Ak = 0; Ak < Uk; Ak++) {
                const Uk = ck.subtract(Qk).scale(Dk).add(Qk);
                Uk.normalize();
                const Ak = this.CalcProjectionSpherical(Uk, jk, rk, Yk, Tk, wk);
                yk[bk * kk * 3 + 3 * Rk + 0] += Ak.r * Ck, yk[bk * kk * 3 + 3 * Rk + 1] += Ak.g * Ck, yk[bk * kk * 3 + 3 * Rk + 2] += Ak.b * Ck, Qk = Qk.add(Ek), ck = ck.add(Gk)
              }
            Dk += Lk * Ak
          }
        return yk
      }
      static CalcProjectionSpherical(kk, Rk, jk, rk, Yk, Qk) {
        let wk = Math.atan2(kk.z, kk.x);
        const Tk = Math.acos(kk.y);
        for (; wk < -Math.PI;) wk += 2 * Math.PI;
        for (; wk > Math.PI;) wk -= 2 * Math.PI;
        let ck = wk / Math.PI;
        const yk = Tk / Math.PI;
        ck = .5 * ck + .5;
        let Uk = Math.round(ck * jk);
        Uk < 0 ? Uk = 0 : Uk >= jk && (Uk = jk - 1);
        let Ak = Math.round(yk * rk);
        Ak < 0 ? Ak = 0 : Ak >= rk && (Ak = rk - 1);
        const Ck = Qk ? rk - Ak - 1 : Ak;
        return {
          r: Rk[Ck * jk * Yk + Uk * Yk + 0],
          g: Rk[Ck * jk * Yk + Uk * Yk + 1],
          b: Rk[Ck * jk * Yk + Uk * Yk + 2]
        }
      }
    }

    function Qk(kk, Rk, jk, rk, Yk, Qk) {
      Yk > 0 ? (Yk = function(kk, Rk) {
        return Rk > 1023 ? kk * Math.pow(2, 1023) * Math.pow(2, Rk - 1023) : Rk < -1074 ? kk * Math.pow(2, -1074) * Math.pow(2, Rk + 1074) : kk * Math.pow(2, Rk)
      }(1, Yk - 136), kk[Qk + 0] = Rk * Yk, kk[Qk + 1] = jk * Yk, kk[Qk + 2] = rk * Yk) : (kk[Qk + 0] = 0, kk[Qk + 1] = 0, kk[Qk + 2] = 0)
    }

    function wk(kk, Rk) {
      let jk, rk = "";
      for (let Yk = Rk; Yk < kk.length - Rk && (jk = String.fromCharCode(kk[Yk]), "\n" != jk); Yk++) rk += jk;
      return rk
    }

    function Tk(kk) {
      let Rk = wk(kk, 0);
      if ("#" != Rk[0] || "?" != Rk[1]) throw "Bad HDR Format.";
      let jk = !1,
        rk = !1,
        Yk = 0;
      do {
        Yk += Rk.length + 1, Rk = wk(kk, Yk), "FORMAT=32-bit_rle_rgbe" == Rk ? rk = !0 : 0 == Rk.length && (jk = !0)
      } while (!jk);
      if (!rk) throw "HDR Bad header format, unsupported FORMAT";
      Yk += Rk.length + 1, Rk = wk(kk, Yk);
      const Qk = /^-Y (.*) \+X (.*)$/g.exec(Rk);
      if (!Qk || Qk.length < 3) throw "HDR Bad header format, no size";
      const Tk = parseInt(Qk[2]),
        ck = parseInt(Qk[1]);
      if (Tk < 8 || Tk > 32767) throw "HDR Bad header format, unsupported size";
      return Yk += Rk.length + 1, {
        height: ck,
        width: Tk,
        dataPosition: Yk
      }
    }

    function ck(kk, Rk) {
      return function(kk, Rk) {
        let jk = Rk.height;
        const rk = Rk.width;
        let Yk, wk, Tk, ck, Uk, Ak, Ck, Ek, Gk = Rk.dataPosition;
        const Lk = new ArrayBuffer(4 * rk),
          Dk = new Uint8Array(Lk),
          bk = new ArrayBuffer(Rk.width * Rk.height * 4 * 3),
          Bk = new Float32Array(bk);
        for (; jk > 0;) {
          if (Yk = kk[Gk++], wk = kk[Gk++], Tk = kk[Gk++], ck = kk[Gk++], 2 != Yk || 2 != wk || 128 & Tk || Rk.width < 8 || Rk.width > 32767) return yk(kk, Rk);
          if ((Tk << 8 | ck) != rk) throw "HDR Bad header format, wrong scan line width";
          for (Ak = 0, Ek = 0; Ek < 4; Ek++)
            for (Ck = (Ek + 1) * rk; Ak < Ck;)
              if (Yk = kk[Gk++], wk = kk[Gk++], Yk > 128) {
                if (Uk = Yk - 128, 0 == Uk || Uk > Ck - Ak) throw "HDR Bad Format, bad scanline data (run)";
                for (; Uk-- > 0;) Dk[Ak++] = wk
              } else {
                if (Uk = Yk, 0 == Uk || Uk > Ck - Ak) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Dk[Ak++] = wk, --Uk > 0)
                  for (let Rk = 0; Rk < Uk; Rk++) Dk[Ak++] = kk[Gk++]
              } for (Ek = 0; Ek < rk; Ek++) Yk = Dk[Ek], wk = Dk[Ek + rk], Tk = Dk[Ek + 2 * rk], ck = Dk[Ek + 3 * rk], Qk(Bk, Yk, wk, Tk, ck, (Rk.height - jk) * rk * 3 + 3 * Ek);
          jk--
        }
        return Bk
      }(kk, Rk)
    }

    function yk(kk, Rk) {
      let jk = Rk.height;
      const rk = Rk.width;
      let Yk, wk, Tk, ck, yk, Uk = Rk.dataPosition;
      const Ak = new ArrayBuffer(Rk.width * Rk.height * 4 * 3),
        Ck = new Float32Array(Ak);
      for (; jk > 0;) {
        for (yk = 0; yk < Rk.width; yk++) Yk = kk[Uk++], wk = kk[Uk++], Tk = kk[Uk++], ck = kk[Uk++], Qk(Ck, Yk, wk, Tk, ck, (Rk.height - jk) * rk * 3 + 3 * yk);
        jk--
      }
      return Ck
    }
    Yk.FACE_LEFT = [new rk.q(-1, -1, -1), new rk.q(1, -1, -1), new rk.q(-1, 1, -1), new rk.q(1, 1, -1)], Yk.FACE_RIGHT = [new rk.q(1, -1, 1), new rk.q(-1, -1, 1), new rk.q(1, 1, 1), new rk.q(-1, 1, 1)], Yk.FACE_FRONT = [new rk.q(1, -1, -1), new rk.q(1, -1, 1), new rk.q(1, 1, -1), new rk.q(1, 1, 1)], Yk.FACE_BACK = [new rk.q(-1, -1, 1), new rk.q(-1, -1, -1), new rk.q(-1, 1, 1), new rk.q(-1, 1, -1)], Yk.FACE_DOWN = [new rk.q(1, 1, -1), new rk.q(1, 1, 1), new rk.q(-1, 1, -1), new rk.q(-1, 1, 1)], Yk.FACE_UP = [new rk.q(-1, -1, -1), new rk.q(-1, -1, 1), new rk.q(1, -1, -1), new rk.q(1, -1, 1)];
    class Uk {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(kk, Rk, jk) {
        const rk = new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength),
          Yk = Tk(rk),
          Qk = ck(rk, Yk),
          wk = Yk.width * Yk.height,
          yk = new Float32Array(4 * wk);
        for (let Tk = 0; Tk < wk; Tk += 1) yk[4 * Tk] = Qk[3 * Tk], yk[4 * Tk + 1] = Qk[3 * Tk + 1], yk[4 * Tk + 2] = Qk[3 * Tk + 2], yk[4 * Tk + 3] = 1;
        jk(Yk.width, Yk.height, Rk.generateMipMaps, !1, (() => {
          const kk = Rk.YB();
          Rk.type = 1, Rk.format = 5, Rk._gammaSpace = !1, kk._uploadDataToTextureDirectly(Rk, yk)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);