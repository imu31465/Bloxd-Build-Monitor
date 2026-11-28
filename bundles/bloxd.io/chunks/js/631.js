export const id = 631;
export const ids = [631];
export const modules = {
  54441: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      _HDRTextureLoader: () => iJ
    });
    var eJ = cJ(38579);
    class sJ {
      static ConvertPanoramaToCubemap(JJ, ZJ, cJ, eJ) {
        let sJ, nJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          WJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!JJ) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (JJ.length != ZJ * cJ * 3) {
          if (JJ.length != ZJ * cJ * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          sJ = 4
        } else sJ = 3;
        return {
          front: this.CreateCubemapTexture(eJ, this.FACE_FRONT, JJ, ZJ, cJ, nJ, WJ, sJ),
          back: this.CreateCubemapTexture(eJ, this.FACE_BACK, JJ, ZJ, cJ, nJ, WJ, sJ),
          left: this.CreateCubemapTexture(eJ, this.FACE_LEFT, JJ, ZJ, cJ, nJ, WJ, sJ),
          right: this.CreateCubemapTexture(eJ, this.FACE_RIGHT, JJ, ZJ, cJ, nJ, WJ, sJ),
          up: this.CreateCubemapTexture(eJ, this.FACE_UP, JJ, ZJ, cJ, nJ, WJ, sJ),
          down: this.CreateCubemapTexture(eJ, this.FACE_DOWN, JJ, ZJ, cJ, nJ, WJ, sJ),
          size: eJ,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
        const xJ = new ArrayBuffer(JJ * JJ * 4 * 3),
          FJ = new Float32Array(xJ),
          iJ = nJ ? Math.max(1, Math.round(eJ / 4 / JJ)) : 1,
          hJ = 1 / iJ,
          SJ = hJ * hJ,
          RJ = ZJ[1].subtract(ZJ[0]).scale(hJ / JJ),
          CJ = ZJ[3].subtract(ZJ[2]).scale(hJ / JJ),
          tJ = 1 / JJ;
        let gJ = 0;
        for (let pJ = 0; pJ < JJ; pJ++)
          for (let nJ = 0; nJ < iJ; nJ++) {
            let nJ = ZJ[0],
              xJ = ZJ[2];
            for (let ZJ = 0; ZJ < JJ; ZJ++)
              for (let hJ = 0; hJ < iJ; hJ++) {
                const iJ = xJ.subtract(nJ).scale(gJ).add(nJ);
                iJ.normalize();
                const hJ = this.CalcProjectionSpherical(iJ, cJ, eJ, sJ, PJ, WJ);
                FJ[pJ * JJ * 3 + 3 * ZJ + 0] += hJ.r * SJ, FJ[pJ * JJ * 3 + 3 * ZJ + 1] += hJ.g * SJ, FJ[pJ * JJ * 3 + 3 * ZJ + 2] += hJ.b * SJ, nJ = nJ.add(RJ), xJ = xJ.add(CJ)
              }
            gJ += tJ * hJ
          }
        return FJ
      }
      static CalcProjectionSpherical(JJ, ZJ, cJ, eJ, sJ, nJ) {
        let WJ = Math.atan2(JJ.z, JJ.x);
        const PJ = Math.acos(JJ.y);
        for (; WJ < -Math.PI;) WJ += 2 * Math.PI;
        for (; WJ > Math.PI;) WJ -= 2 * Math.PI;
        let xJ = WJ / Math.PI;
        const FJ = PJ / Math.PI;
        xJ = .5 * xJ + .5;
        let iJ = Math.round(xJ * cJ);
        iJ < 0 ? iJ = 0 : iJ >= cJ && (iJ = cJ - 1);
        let hJ = Math.round(FJ * eJ);
        hJ < 0 ? hJ = 0 : hJ >= eJ && (hJ = eJ - 1);
        const SJ = nJ ? eJ - hJ - 1 : hJ;
        return {
          r: ZJ[SJ * cJ * sJ + iJ * sJ + 0],
          g: ZJ[SJ * cJ * sJ + iJ * sJ + 1],
          b: ZJ[SJ * cJ * sJ + iJ * sJ + 2]
        }
      }
    }

    function nJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      sJ > 0 ? (sJ = function(JJ, ZJ) {
        return ZJ > 1023 ? JJ * Math.pow(2, 1023) * Math.pow(2, ZJ - 1023) : ZJ < -1074 ? JJ * Math.pow(2, -1074) * Math.pow(2, ZJ + 1074) : JJ * Math.pow(2, ZJ)
      }(1, sJ - 136), JJ[nJ + 0] = ZJ * sJ, JJ[nJ + 1] = cJ * sJ, JJ[nJ + 2] = eJ * sJ) : (JJ[nJ + 0] = 0, JJ[nJ + 1] = 0, JJ[nJ + 2] = 0)
    }

    function WJ(JJ, ZJ) {
      let cJ, eJ = "";
      for (let sJ = ZJ; sJ < JJ.length - ZJ && (cJ = String.fromCharCode(JJ[sJ]), "\n" != cJ); sJ++) eJ += cJ;
      return eJ
    }

    function PJ(JJ) {
      let ZJ = WJ(JJ, 0);
      if ("#" != ZJ[0] || "?" != ZJ[1]) throw "Bad HDR Format.";
      let cJ = !1,
        eJ = !1,
        sJ = 0;
      do {
        sJ += ZJ.length + 1, ZJ = WJ(JJ, sJ), "FORMAT=32-bit_rle_rgbe" == ZJ ? eJ = !0 : 0 == ZJ.length && (cJ = !0)
      } while (!cJ);
      if (!eJ) throw "HDR Bad header format, unsupported FORMAT";
      sJ += ZJ.length + 1, ZJ = WJ(JJ, sJ);
      const nJ = /^-Y (.*) \+X (.*)$/g.exec(ZJ);
      if (!nJ || nJ.length < 3) throw "HDR Bad header format, no size";
      const PJ = parseInt(nJ[2]),
        xJ = parseInt(nJ[1]);
      if (PJ < 8 || PJ > 32767) throw "HDR Bad header format, unsupported size";
      return sJ += ZJ.length + 1, {
        height: xJ,
        width: PJ,
        dataPosition: sJ
      }
    }

    function xJ(JJ, ZJ) {
      return function(JJ, ZJ) {
        let cJ = ZJ.height;
        const eJ = ZJ.width;
        let sJ, WJ, PJ, xJ, iJ, hJ, SJ, RJ, CJ = ZJ.dataPosition;
        const tJ = new ArrayBuffer(4 * eJ),
          gJ = new Uint8Array(tJ),
          pJ = new ArrayBuffer(ZJ.width * ZJ.height * 4 * 3),
          qJ = new Float32Array(pJ);
        for (; cJ > 0;) {
          if (sJ = JJ[CJ++], WJ = JJ[CJ++], PJ = JJ[CJ++], xJ = JJ[CJ++], 2 != sJ || 2 != WJ || 128 & PJ || ZJ.width < 8 || ZJ.width > 32767) return FJ(JJ, ZJ);
          if ((PJ << 8 | xJ) != eJ) throw "HDR Bad header format, wrong scan line width";
          for (hJ = 0, RJ = 0; RJ < 4; RJ++)
            for (SJ = (RJ + 1) * eJ; hJ < SJ;)
              if (sJ = JJ[CJ++], WJ = JJ[CJ++], sJ > 128) {
                if (iJ = sJ - 128, 0 == iJ || iJ > SJ - hJ) throw "HDR Bad Format, bad scanline data (run)";
                for (; iJ-- > 0;) gJ[hJ++] = WJ
              } else {
                if (iJ = sJ, 0 == iJ || iJ > SJ - hJ) throw "HDR Bad Format, bad scanline data (non-run)";
                if (gJ[hJ++] = WJ, --iJ > 0)
                  for (let ZJ = 0; ZJ < iJ; ZJ++) gJ[hJ++] = JJ[CJ++]
              } for (RJ = 0; RJ < eJ; RJ++) sJ = gJ[RJ], WJ = gJ[RJ + eJ], PJ = gJ[RJ + 2 * eJ], xJ = gJ[RJ + 3 * eJ], nJ(qJ, sJ, WJ, PJ, xJ, (ZJ.height - cJ) * eJ * 3 + 3 * RJ);
          cJ--
        }
        return qJ
      }(JJ, ZJ)
    }

    function FJ(JJ, ZJ) {
      let cJ = ZJ.height;
      const eJ = ZJ.width;
      let sJ, WJ, PJ, xJ, FJ, iJ = ZJ.dataPosition;
      const hJ = new ArrayBuffer(ZJ.width * ZJ.height * 4 * 3),
        SJ = new Float32Array(hJ);
      for (; cJ > 0;) {
        for (FJ = 0; FJ < ZJ.width; FJ++) sJ = JJ[iJ++], WJ = JJ[iJ++], PJ = JJ[iJ++], xJ = JJ[iJ++], nJ(SJ, sJ, WJ, PJ, xJ, (ZJ.height - cJ) * eJ * 3 + 3 * FJ);
        cJ--
      }
      return SJ
    }
    sJ.FACE_LEFT = [new eJ.o(-1, -1, -1), new eJ.o(1, -1, -1), new eJ.o(-1, 1, -1), new eJ.o(1, 1, -1)], sJ.FACE_RIGHT = [new eJ.o(1, -1, 1), new eJ.o(-1, -1, 1), new eJ.o(1, 1, 1), new eJ.o(-1, 1, 1)], sJ.FACE_FRONT = [new eJ.o(1, -1, -1), new eJ.o(1, -1, 1), new eJ.o(1, 1, -1), new eJ.o(1, 1, 1)], sJ.FACE_BACK = [new eJ.o(-1, -1, 1), new eJ.o(-1, -1, -1), new eJ.o(-1, 1, 1), new eJ.o(-1, 1, -1)], sJ.FACE_DOWN = [new eJ.o(1, 1, -1), new eJ.o(1, 1, 1), new eJ.o(-1, 1, -1), new eJ.o(-1, 1, 1)], sJ.FACE_UP = [new eJ.o(-1, -1, -1), new eJ.o(-1, -1, 1), new eJ.o(1, -1, -1), new eJ.o(1, -1, 1)];
    class iJ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(JJ, ZJ, cJ) {
        const eJ = new Uint8Array(JJ.buffer, JJ.byteOffset, JJ.byteLength),
          sJ = PJ(eJ),
          nJ = xJ(eJ, sJ),
          WJ = sJ.width * sJ.height,
          FJ = new Float32Array(4 * WJ);
        for (let PJ = 0; PJ < WJ; PJ += 1) FJ[4 * PJ] = nJ[3 * PJ], FJ[4 * PJ + 1] = nJ[3 * PJ + 1], FJ[4 * PJ + 2] = nJ[3 * PJ + 2], FJ[4 * PJ + 3] = 1;
        cJ(sJ.width, sJ.height, ZJ.generateMipMaps, !1, (() => {
          const JJ = ZJ.TC();
          ZJ.type = 1, ZJ.format = 5, ZJ._gammaSpace = !1, JJ._uploadDataToTextureDirectly(ZJ, FJ)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);