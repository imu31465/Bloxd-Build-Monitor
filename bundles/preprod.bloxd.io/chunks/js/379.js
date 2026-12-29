export const id = 379;
export const ids = [379];
export const modules = {
  55820: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      _HDRTextureLoader: () => Yk
    });
    var Xk = Ck(44148);
    class Sk {
      static ConvertPanoramaToCubemap(kk, ek, Ck, Xk) {
        let Sk, Tk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          wk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!kk) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (kk.length != ek * Ck * 3) {
          if (kk.length != ek * Ck * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          Sk = 4
        } else Sk = 3;
        return {
          front: this.CreateCubemapTexture(Xk, this.FACE_FRONT, kk, ek, Ck, Tk, wk, Sk),
          back: this.CreateCubemapTexture(Xk, this.FACE_BACK, kk, ek, Ck, Tk, wk, Sk),
          left: this.CreateCubemapTexture(Xk, this.FACE_LEFT, kk, ek, Ck, Tk, wk, Sk),
          right: this.CreateCubemapTexture(Xk, this.FACE_RIGHT, kk, ek, Ck, Tk, wk, Sk),
          up: this.CreateCubemapTexture(Xk, this.FACE_UP, kk, ek, Ck, Tk, wk, Sk),
          down: this.CreateCubemapTexture(Xk, this.FACE_DOWN, kk, ek, Ck, Tk, wk, Sk),
          size: Xk,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
        const Gk = new ArrayBuffer(kk * kk * 4 * 3),
          Vk = new Float32Array(Gk),
          Yk = Tk ? Math.max(1, Math.round(Xk / 4 / kk)) : 1,
          dk = 1 / Yk,
          uk = dk * dk,
          Kk = ek[1].subtract(ek[0]).scale(dk / kk),
          Qk = ek[3].subtract(ek[2]).scale(dk / kk),
          Jk = 1 / kk;
        let Pk = 0;
        for (let xk = 0; xk < kk; xk++)
          for (let Tk = 0; Tk < Yk; Tk++) {
            let Tk = ek[0],
              Gk = ek[2];
            for (let ek = 0; ek < kk; ek++)
              for (let dk = 0; dk < Yk; dk++) {
                const Yk = Gk.subtract(Tk).scale(Pk).add(Tk);
                Yk.normalize();
                const dk = this.CalcProjectionSpherical(Yk, Ck, Xk, Sk, ik, wk);
                Vk[xk * kk * 3 + 3 * ek + 0] += dk.r * uk, Vk[xk * kk * 3 + 3 * ek + 1] += dk.g * uk, Vk[xk * kk * 3 + 3 * ek + 2] += dk.b * uk, Tk = Tk.add(Kk), Gk = Gk.add(Qk)
              }
            Pk += Jk * dk
          }
        return Vk
      }
      static CalcProjectionSpherical(kk, ek, Ck, Xk, Sk, Tk) {
        let wk = Math.atan2(kk.z, kk.x);
        const ik = Math.acos(kk.y);
        for (; wk < -Math.PI;) wk += 2 * Math.PI;
        for (; wk > Math.PI;) wk -= 2 * Math.PI;
        let Gk = wk / Math.PI;
        const Vk = ik / Math.PI;
        Gk = .5 * Gk + .5;
        let Yk = Math.round(Gk * Ck);
        Yk < 0 ? Yk = 0 : Yk >= Ck && (Yk = Ck - 1);
        let dk = Math.round(Vk * Xk);
        dk < 0 ? dk = 0 : dk >= Xk && (dk = Xk - 1);
        const uk = Tk ? Xk - dk - 1 : dk;
        return {
          r: ek[uk * Ck * Sk + Yk * Sk + 0],
          g: ek[uk * Ck * Sk + Yk * Sk + 1],
          b: ek[uk * Ck * Sk + Yk * Sk + 2]
        }
      }
    }

    function Tk(kk, ek, Ck, Xk, Sk, Tk) {
      Sk > 0 ? (Sk = function(kk, ek) {
        return ek > 1023 ? kk * Math.pow(2, 1023) * Math.pow(2, ek - 1023) : ek < -1074 ? kk * Math.pow(2, -1074) * Math.pow(2, ek + 1074) : kk * Math.pow(2, ek)
      }(1, Sk - 136), kk[Tk + 0] = ek * Sk, kk[Tk + 1] = Ck * Sk, kk[Tk + 2] = Xk * Sk) : (kk[Tk + 0] = 0, kk[Tk + 1] = 0, kk[Tk + 2] = 0)
    }

    function wk(kk, ek) {
      let Ck, Xk = "";
      for (let Sk = ek; Sk < kk.length - ek && (Ck = String.fromCharCode(kk[Sk]), "\n" != Ck); Sk++) Xk += Ck;
      return Xk
    }

    function ik(kk) {
      let ek = wk(kk, 0);
      if ("#" != ek[0] || "?" != ek[1]) throw "Bad HDR Format.";
      let Ck = !1,
        Xk = !1,
        Sk = 0;
      do {
        Sk += ek.length + 1, ek = wk(kk, Sk), "FORMAT=32-bit_rle_rgbe" == ek ? Xk = !0 : 0 == ek.length && (Ck = !0)
      } while (!Ck);
      if (!Xk) throw "HDR Bad header format, unsupported FORMAT";
      Sk += ek.length + 1, ek = wk(kk, Sk);
      const Tk = /^-Y (.*) \+X (.*)$/g.exec(ek);
      if (!Tk || Tk.length < 3) throw "HDR Bad header format, no size";
      const ik = parseInt(Tk[2]),
        Gk = parseInt(Tk[1]);
      if (ik < 8 || ik > 32767) throw "HDR Bad header format, unsupported size";
      return Sk += ek.length + 1, {
        height: Gk,
        width: ik,
        dataPosition: Sk
      }
    }

    function Gk(kk, ek) {
      return function(kk, ek) {
        let Ck = ek.height;
        const Xk = ek.width;
        let Sk, wk, ik, Gk, Yk, dk, uk, Kk, Qk = ek.dataPosition;
        const Jk = new ArrayBuffer(4 * Xk),
          Pk = new Uint8Array(Jk),
          xk = new ArrayBuffer(ek.width * ek.height * 4 * 3),
          ck = new Float32Array(xk);
        for (; Ck > 0;) {
          if (Sk = kk[Qk++], wk = kk[Qk++], ik = kk[Qk++], Gk = kk[Qk++], 2 != Sk || 2 != wk || 128 & ik || ek.width < 8 || ek.width > 32767) return Vk(kk, ek);
          if ((ik << 8 | Gk) != Xk) throw "HDR Bad header format, wrong scan line width";
          for (dk = 0, Kk = 0; Kk < 4; Kk++)
            for (uk = (Kk + 1) * Xk; dk < uk;)
              if (Sk = kk[Qk++], wk = kk[Qk++], Sk > 128) {
                if (Yk = Sk - 128, 0 == Yk || Yk > uk - dk) throw "HDR Bad Format, bad scanline data (run)";
                for (; Yk-- > 0;) Pk[dk++] = wk
              } else {
                if (Yk = Sk, 0 == Yk || Yk > uk - dk) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Pk[dk++] = wk, --Yk > 0)
                  for (let ek = 0; ek < Yk; ek++) Pk[dk++] = kk[Qk++]
              } for (Kk = 0; Kk < Xk; Kk++) Sk = Pk[Kk], wk = Pk[Kk + Xk], ik = Pk[Kk + 2 * Xk], Gk = Pk[Kk + 3 * Xk], Tk(ck, Sk, wk, ik, Gk, (ek.height - Ck) * Xk * 3 + 3 * Kk);
          Ck--
        }
        return ck
      }(kk, ek)
    }

    function Vk(kk, ek) {
      let Ck = ek.height;
      const Xk = ek.width;
      let Sk, wk, ik, Gk, Vk, Yk = ek.dataPosition;
      const dk = new ArrayBuffer(ek.width * ek.height * 4 * 3),
        uk = new Float32Array(dk);
      for (; Ck > 0;) {
        for (Vk = 0; Vk < ek.width; Vk++) Sk = kk[Yk++], wk = kk[Yk++], ik = kk[Yk++], Gk = kk[Yk++], Tk(uk, Sk, wk, ik, Gk, (ek.height - Ck) * Xk * 3 + 3 * Vk);
        Ck--
      }
      return uk
    }
    Sk.FACE_LEFT = [new Xk.r(-1, -1, -1), new Xk.r(1, -1, -1), new Xk.r(-1, 1, -1), new Xk.r(1, 1, -1)], Sk.FACE_RIGHT = [new Xk.r(1, -1, 1), new Xk.r(-1, -1, 1), new Xk.r(1, 1, 1), new Xk.r(-1, 1, 1)], Sk.FACE_FRONT = [new Xk.r(1, -1, -1), new Xk.r(1, -1, 1), new Xk.r(1, 1, -1), new Xk.r(1, 1, 1)], Sk.FACE_BACK = [new Xk.r(-1, -1, 1), new Xk.r(-1, -1, -1), new Xk.r(-1, 1, 1), new Xk.r(-1, 1, -1)], Sk.FACE_DOWN = [new Xk.r(1, 1, -1), new Xk.r(1, 1, 1), new Xk.r(-1, 1, -1), new Xk.r(-1, 1, 1)], Sk.FACE_UP = [new Xk.r(-1, -1, -1), new Xk.r(-1, -1, 1), new Xk.r(1, -1, -1), new Xk.r(1, -1, 1)];
    class Yk {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(kk, ek, Ck) {
        const Xk = new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength),
          Sk = ik(Xk),
          Tk = Gk(Xk, Sk),
          wk = Sk.width * Sk.height,
          Vk = new Float32Array(4 * wk);
        for (let ik = 0; ik < wk; ik += 1) Vk[4 * ik] = Tk[3 * ik], Vk[4 * ik + 1] = Tk[3 * ik + 1], Vk[4 * ik + 2] = Tk[3 * ik + 2], Vk[4 * ik + 3] = 1;
        Ck(Sk.width, Sk.height, ek.generateMipMaps, !1, (() => {
          const kk = ek.xJ();
          ek.type = 1, ek.format = 5, ek._gammaSpace = !1, kk._uploadDataToTextureDirectly(ek, Vk)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);