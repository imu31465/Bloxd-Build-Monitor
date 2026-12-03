export const id = 665;
export const ids = [665];
export const modules = {
  56895: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      _HDRTextureLoader: () => AU
    });
    var tU = FU(40401);
    class aU {
      static ConvertPanoramaToCubemap(UU, uU, FU, tU) {
        let aU, gU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          pU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!UU) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (UU.length != uU * FU * 3) {
          if (UU.length != uU * FU * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          aU = 4
        } else aU = 3;
        return {
          front: this.CreateCubemapTexture(tU, this.FACE_FRONT, UU, uU, FU, gU, pU, aU),
          back: this.CreateCubemapTexture(tU, this.FACE_BACK, UU, uU, FU, gU, pU, aU),
          left: this.CreateCubemapTexture(tU, this.FACE_LEFT, UU, uU, FU, gU, pU, aU),
          right: this.CreateCubemapTexture(tU, this.FACE_RIGHT, UU, uU, FU, gU, pU, aU),
          up: this.CreateCubemapTexture(tU, this.FACE_UP, UU, uU, FU, gU, pU, aU),
          down: this.CreateCubemapTexture(tU, this.FACE_DOWN, UU, uU, FU, gU, pU, aU),
          size: tU,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(UU, uU, FU, tU, aU, gU, pU, nU) {
        const NU = new ArrayBuffer(UU * UU * 4 * 3),
          dU = new Float32Array(NU),
          AU = gU ? Math.max(1, Math.round(tU / 4 / UU)) : 1,
          oU = 1 / AU,
          WU = oU * oU,
          KU = uU[1].subtract(uU[0]).scale(oU / UU),
          xU = uU[3].subtract(uU[2]).scale(oU / UU),
          LU = 1 / UU;
        let eU = 0;
        for (let bU = 0; bU < UU; bU++)
          for (let gU = 0; gU < AU; gU++) {
            let gU = uU[0],
              NU = uU[2];
            for (let uU = 0; uU < UU; uU++)
              for (let oU = 0; oU < AU; oU++) {
                const AU = NU.subtract(gU).scale(eU).add(gU);
                AU.normalize();
                const oU = this.CalcProjectionSpherical(AU, FU, tU, aU, nU, pU);
                dU[bU * UU * 3 + 3 * uU + 0] += oU.r * WU, dU[bU * UU * 3 + 3 * uU + 1] += oU.g * WU, dU[bU * UU * 3 + 3 * uU + 2] += oU.b * WU, gU = gU.add(KU), NU = NU.add(xU)
              }
            eU += LU * oU
          }
        return dU
      }
      static CalcProjectionSpherical(UU, uU, FU, tU, aU, gU) {
        let pU = Math.atan2(UU.z, UU.x);
        const nU = Math.acos(UU.y);
        for (; pU < -Math.PI;) pU += 2 * Math.PI;
        for (; pU > Math.PI;) pU -= 2 * Math.PI;
        let NU = pU / Math.PI;
        const dU = nU / Math.PI;
        NU = .5 * NU + .5;
        let AU = Math.round(NU * FU);
        AU < 0 ? AU = 0 : AU >= FU && (AU = FU - 1);
        let oU = Math.round(dU * tU);
        oU < 0 ? oU = 0 : oU >= tU && (oU = tU - 1);
        const WU = gU ? tU - oU - 1 : oU;
        return {
          r: uU[WU * FU * aU + AU * aU + 0],
          g: uU[WU * FU * aU + AU * aU + 1],
          b: uU[WU * FU * aU + AU * aU + 2]
        }
      }
    }

    function gU(UU, uU, FU, tU, aU, gU) {
      aU > 0 ? (aU = function(UU, uU) {
        return uU > 1023 ? UU * Math.pow(2, 1023) * Math.pow(2, uU - 1023) : uU < -1074 ? UU * Math.pow(2, -1074) * Math.pow(2, uU + 1074) : UU * Math.pow(2, uU)
      }(1, aU - 136), UU[gU + 0] = uU * aU, UU[gU + 1] = FU * aU, UU[gU + 2] = tU * aU) : (UU[gU + 0] = 0, UU[gU + 1] = 0, UU[gU + 2] = 0)
    }

    function pU(UU, uU) {
      let FU, tU = "";
      for (let aU = uU; aU < UU.length - uU && (FU = String.fromCharCode(UU[aU]), "\n" != FU); aU++) tU += FU;
      return tU
    }

    function nU(UU) {
      let uU = pU(UU, 0);
      if ("#" != uU[0] || "?" != uU[1]) throw "Bad HDR Format.";
      let FU = !1,
        tU = !1,
        aU = 0;
      do {
        aU += uU.length + 1, uU = pU(UU, aU), "FORMAT=32-bit_rle_rgbe" == uU ? tU = !0 : 0 == uU.length && (FU = !0)
      } while (!FU);
      if (!tU) throw "HDR Bad header format, unsupported FORMAT";
      aU += uU.length + 1, uU = pU(UU, aU);
      const gU = /^-Y (.*) \+X (.*)$/g.exec(uU);
      if (!gU || gU.length < 3) throw "HDR Bad header format, no size";
      const nU = parseInt(gU[2]),
        NU = parseInt(gU[1]);
      if (nU < 8 || nU > 32767) throw "HDR Bad header format, unsupported size";
      return aU += uU.length + 1, {
        height: NU,
        width: nU,
        dataPosition: aU
      }
    }

    function NU(UU, uU) {
      return function(UU, uU) {
        let FU = uU.height;
        const tU = uU.width;
        let aU, pU, nU, NU, AU, oU, WU, KU, xU = uU.dataPosition;
        const LU = new ArrayBuffer(4 * tU),
          eU = new Uint8Array(LU),
          bU = new ArrayBuffer(uU.width * uU.height * 4 * 3),
          qU = new Float32Array(bU);
        for (; FU > 0;) {
          if (aU = UU[xU++], pU = UU[xU++], nU = UU[xU++], NU = UU[xU++], 2 != aU || 2 != pU || 128 & nU || uU.width < 8 || uU.width > 32767) return dU(UU, uU);
          if ((nU << 8 | NU) != tU) throw "HDR Bad header format, wrong scan line width";
          for (oU = 0, KU = 0; KU < 4; KU++)
            for (WU = (KU + 1) * tU; oU < WU;)
              if (aU = UU[xU++], pU = UU[xU++], aU > 128) {
                if (AU = aU - 128, 0 == AU || AU > WU - oU) throw "HDR Bad Format, bad scanline data (run)";
                for (; AU-- > 0;) eU[oU++] = pU
              } else {
                if (AU = aU, 0 == AU || AU > WU - oU) throw "HDR Bad Format, bad scanline data (non-run)";
                if (eU[oU++] = pU, --AU > 0)
                  for (let uU = 0; uU < AU; uU++) eU[oU++] = UU[xU++]
              } for (KU = 0; KU < tU; KU++) aU = eU[KU], pU = eU[KU + tU], nU = eU[KU + 2 * tU], NU = eU[KU + 3 * tU], gU(qU, aU, pU, nU, NU, (uU.height - FU) * tU * 3 + 3 * KU);
          FU--
        }
        return qU
      }(UU, uU)
    }

    function dU(UU, uU) {
      let FU = uU.height;
      const tU = uU.width;
      let aU, pU, nU, NU, dU, AU = uU.dataPosition;
      const oU = new ArrayBuffer(uU.width * uU.height * 4 * 3),
        WU = new Float32Array(oU);
      for (; FU > 0;) {
        for (dU = 0; dU < uU.width; dU++) aU = UU[AU++], pU = UU[AU++], nU = UU[AU++], NU = UU[AU++], gU(WU, aU, pU, nU, NU, (uU.height - FU) * tU * 3 + 3 * dU);
        FU--
      }
      return WU
    }
    aU.FACE_LEFT = [new tU.p(-1, -1, -1), new tU.p(1, -1, -1), new tU.p(-1, 1, -1), new tU.p(1, 1, -1)], aU.FACE_RIGHT = [new tU.p(1, -1, 1), new tU.p(-1, -1, 1), new tU.p(1, 1, 1), new tU.p(-1, 1, 1)], aU.FACE_FRONT = [new tU.p(1, -1, -1), new tU.p(1, -1, 1), new tU.p(1, 1, -1), new tU.p(1, 1, 1)], aU.FACE_BACK = [new tU.p(-1, -1, 1), new tU.p(-1, -1, -1), new tU.p(-1, 1, 1), new tU.p(-1, 1, -1)], aU.FACE_DOWN = [new tU.p(1, 1, -1), new tU.p(1, 1, 1), new tU.p(-1, 1, -1), new tU.p(-1, 1, 1)], aU.FACE_UP = [new tU.p(-1, -1, -1), new tU.p(-1, -1, 1), new tU.p(1, -1, -1), new tU.p(1, -1, 1)];
    class AU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(UU, uU, FU) {
        const tU = new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength),
          aU = nU(tU),
          gU = NU(tU, aU),
          pU = aU.width * aU.height,
          dU = new Float32Array(4 * pU);
        for (let nU = 0; nU < pU; nU += 1) dU[4 * nU] = gU[3 * nU], dU[4 * nU + 1] = gU[3 * nU + 1], dU[4 * nU + 2] = gU[3 * nU + 2], dU[4 * nU + 3] = 1;
        FU(aU.width, aU.height, uU.generateMipMaps, !1, (() => {
          const UU = uU.uL();
          uU.type = 1, uU.format = 5, uU._gammaSpace = !1, UU._uploadDataToTextureDirectly(uU, dU)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);