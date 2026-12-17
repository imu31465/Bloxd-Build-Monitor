export const id = 381;
export const ids = [381];
export const modules = {
  56335: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      _HDRTextureLoader: () => qU
    });
    var nU = eU(43547);
    class FU {
      static ConvertPanoramaToCubemap(UU, jU, eU, nU) {
        let FU, OU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          pU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!UU) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (UU.length != jU * eU * 3) {
          if (UU.length != jU * eU * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          FU = 4
        } else FU = 3;
        return {
          front: this.CreateCubemapTexture(nU, this.FACE_FRONT, UU, jU, eU, OU, pU, FU),
          back: this.CreateCubemapTexture(nU, this.FACE_BACK, UU, jU, eU, OU, pU, FU),
          left: this.CreateCubemapTexture(nU, this.FACE_LEFT, UU, jU, eU, OU, pU, FU),
          right: this.CreateCubemapTexture(nU, this.FACE_RIGHT, UU, jU, eU, OU, pU, FU),
          up: this.CreateCubemapTexture(nU, this.FACE_UP, UU, jU, eU, OU, pU, FU),
          down: this.CreateCubemapTexture(nU, this.FACE_DOWN, UU, jU, eU, OU, pU, FU),
          size: nU,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(UU, jU, eU, nU, FU, OU, pU, KU) {
        const TU = new ArrayBuffer(UU * UU * 4 * 3),
          wU = new Float32Array(TU),
          qU = OU ? Math.max(1, Math.round(nU / 4 / UU)) : 1,
          uU = 1 / qU,
          AU = uU * uU,
          lU = jU[1].subtract(jU[0]).scale(uU / UU),
          JU = jU[3].subtract(jU[2]).scale(uU / UU),
          WU = 1 / UU;
        let aU = 0;
        for (let zU = 0; zU < UU; zU++)
          for (let OU = 0; OU < qU; OU++) {
            let OU = jU[0],
              TU = jU[2];
            for (let jU = 0; jU < UU; jU++)
              for (let uU = 0; uU < qU; uU++) {
                const qU = TU.subtract(OU).scale(aU).add(OU);
                qU.normalize();
                const uU = this.CalcProjectionSpherical(qU, eU, nU, FU, KU, pU);
                wU[zU * UU * 3 + 3 * jU + 0] += uU.r * AU, wU[zU * UU * 3 + 3 * jU + 1] += uU.g * AU, wU[zU * UU * 3 + 3 * jU + 2] += uU.b * AU, OU = OU.add(lU), TU = TU.add(JU)
              }
            aU += WU * uU
          }
        return wU
      }
      static CalcProjectionSpherical(UU, jU, eU, nU, FU, OU) {
        let pU = Math.atan2(UU.z, UU.x);
        const KU = Math.acos(UU.y);
        for (; pU < -Math.PI;) pU += 2 * Math.PI;
        for (; pU > Math.PI;) pU -= 2 * Math.PI;
        let TU = pU / Math.PI;
        const wU = KU / Math.PI;
        TU = .5 * TU + .5;
        let qU = Math.round(TU * eU);
        qU < 0 ? qU = 0 : qU >= eU && (qU = eU - 1);
        let uU = Math.round(wU * nU);
        uU < 0 ? uU = 0 : uU >= nU && (uU = nU - 1);
        const AU = OU ? nU - uU - 1 : uU;
        return {
          r: jU[AU * eU * FU + qU * FU + 0],
          g: jU[AU * eU * FU + qU * FU + 1],
          b: jU[AU * eU * FU + qU * FU + 2]
        }
      }
    }

    function OU(UU, jU, eU, nU, FU, OU) {
      FU > 0 ? (FU = function(UU, jU) {
        return jU > 1023 ? UU * Math.pow(2, 1023) * Math.pow(2, jU - 1023) : jU < -1074 ? UU * Math.pow(2, -1074) * Math.pow(2, jU + 1074) : UU * Math.pow(2, jU)
      }(1, FU - 136), UU[OU + 0] = jU * FU, UU[OU + 1] = eU * FU, UU[OU + 2] = nU * FU) : (UU[OU + 0] = 0, UU[OU + 1] = 0, UU[OU + 2] = 0)
    }

    function pU(UU, jU) {
      let eU, nU = "";
      for (let FU = jU; FU < UU.length - jU && (eU = String.fromCharCode(UU[FU]), "\n" != eU); FU++) nU += eU;
      return nU
    }

    function KU(UU) {
      let jU = pU(UU, 0);
      if ("#" != jU[0] || "?" != jU[1]) throw "Bad HDR Format.";
      let eU = !1,
        nU = !1,
        FU = 0;
      do {
        FU += jU.length + 1, jU = pU(UU, FU), "FORMAT=32-bit_rle_rgbe" == jU ? nU = !0 : 0 == jU.length && (eU = !0)
      } while (!eU);
      if (!nU) throw "HDR Bad header format, unsupported FORMAT";
      FU += jU.length + 1, jU = pU(UU, FU);
      const OU = /^-Y (.*) \+X (.*)$/g.exec(jU);
      if (!OU || OU.length < 3) throw "HDR Bad header format, no size";
      const KU = parseInt(OU[2]),
        TU = parseInt(OU[1]);
      if (KU < 8 || KU > 32767) throw "HDR Bad header format, unsupported size";
      return FU += jU.length + 1, {
        height: TU,
        width: KU,
        dataPosition: FU
      }
    }

    function TU(UU, jU) {
      return function(UU, jU) {
        let eU = jU.height;
        const nU = jU.width;
        let FU, pU, KU, TU, qU, uU, AU, lU, JU = jU.dataPosition;
        const WU = new ArrayBuffer(4 * nU),
          aU = new Uint8Array(WU),
          zU = new ArrayBuffer(jU.width * jU.height * 4 * 3),
          fU = new Float32Array(zU);
        for (; eU > 0;) {
          if (FU = UU[JU++], pU = UU[JU++], KU = UU[JU++], TU = UU[JU++], 2 != FU || 2 != pU || 128 & KU || jU.width < 8 || jU.width > 32767) return wU(UU, jU);
          if ((KU << 8 | TU) != nU) throw "HDR Bad header format, wrong scan line width";
          for (uU = 0, lU = 0; lU < 4; lU++)
            for (AU = (lU + 1) * nU; uU < AU;)
              if (FU = UU[JU++], pU = UU[JU++], FU > 128) {
                if (qU = FU - 128, 0 == qU || qU > AU - uU) throw "HDR Bad Format, bad scanline data (run)";
                for (; qU-- > 0;) aU[uU++] = pU
              } else {
                if (qU = FU, 0 == qU || qU > AU - uU) throw "HDR Bad Format, bad scanline data (non-run)";
                if (aU[uU++] = pU, --qU > 0)
                  for (let jU = 0; jU < qU; jU++) aU[uU++] = UU[JU++]
              } for (lU = 0; lU < nU; lU++) FU = aU[lU], pU = aU[lU + nU], KU = aU[lU + 2 * nU], TU = aU[lU + 3 * nU], OU(fU, FU, pU, KU, TU, (jU.height - eU) * nU * 3 + 3 * lU);
          eU--
        }
        return fU
      }(UU, jU)
    }

    function wU(UU, jU) {
      let eU = jU.height;
      const nU = jU.width;
      let FU, pU, KU, TU, wU, qU = jU.dataPosition;
      const uU = new ArrayBuffer(jU.width * jU.height * 4 * 3),
        AU = new Float32Array(uU);
      for (; eU > 0;) {
        for (wU = 0; wU < jU.width; wU++) FU = UU[qU++], pU = UU[qU++], KU = UU[qU++], TU = UU[qU++], OU(AU, FU, pU, KU, TU, (jU.height - eU) * nU * 3 + 3 * wU);
        eU--
      }
      return AU
    }
    FU.FACE_LEFT = [new nU.s(-1, -1, -1), new nU.s(1, -1, -1), new nU.s(-1, 1, -1), new nU.s(1, 1, -1)], FU.FACE_RIGHT = [new nU.s(1, -1, 1), new nU.s(-1, -1, 1), new nU.s(1, 1, 1), new nU.s(-1, 1, 1)], FU.FACE_FRONT = [new nU.s(1, -1, -1), new nU.s(1, -1, 1), new nU.s(1, 1, -1), new nU.s(1, 1, 1)], FU.FACE_BACK = [new nU.s(-1, -1, 1), new nU.s(-1, -1, -1), new nU.s(-1, 1, 1), new nU.s(-1, 1, -1)], FU.FACE_DOWN = [new nU.s(1, 1, -1), new nU.s(1, 1, 1), new nU.s(-1, 1, -1), new nU.s(-1, 1, 1)], FU.FACE_UP = [new nU.s(-1, -1, -1), new nU.s(-1, -1, 1), new nU.s(1, -1, -1), new nU.s(1, -1, 1)];
    class qU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(UU, jU, eU) {
        const nU = new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength),
          FU = KU(nU),
          OU = TU(nU, FU),
          pU = FU.width * FU.height,
          wU = new Float32Array(4 * pU);
        for (let KU = 0; KU < pU; KU += 1) wU[4 * KU] = OU[3 * KU], wU[4 * KU + 1] = OU[3 * KU + 1], wU[4 * KU + 2] = OU[3 * KU + 2], wU[4 * KU + 3] = 1;
        eU(FU.width, FU.height, jU.generateMipMaps, !1, (() => {
          const UU = jU.ZH();
          jU.type = 1, jU.format = 5, jU._gammaSpace = !1, UU._uploadDataToTextureDirectly(jU, wU)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);