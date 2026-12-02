export const id = 648;
export const ids = [648];
export const modules = {
  55596: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      _HDRTextureLoader: () => ZV
    });
    var tV = PV(39969);
    class pV {
      static ConvertPanoramaToCubemap(VV, XV, PV, tV) {
        let pV, fV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          IV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!VV) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (VV.length != XV * PV * 3) {
          if (VV.length != XV * PV * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          pV = 4
        } else pV = 3;
        return {
          front: this.CreateCubemapTexture(tV, this.FACE_FRONT, VV, XV, PV, fV, IV, pV),
          back: this.CreateCubemapTexture(tV, this.FACE_BACK, VV, XV, PV, fV, IV, pV),
          left: this.CreateCubemapTexture(tV, this.FACE_LEFT, VV, XV, PV, fV, IV, pV),
          right: this.CreateCubemapTexture(tV, this.FACE_RIGHT, VV, XV, PV, fV, IV, pV),
          up: this.CreateCubemapTexture(tV, this.FACE_UP, VV, XV, PV, fV, IV, pV),
          down: this.CreateCubemapTexture(tV, this.FACE_DOWN, VV, XV, PV, fV, IV, pV),
          size: tV,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(VV, XV, PV, tV, pV, fV, IV, SV) {
        const gV = new ArrayBuffer(VV * VV * 4 * 3),
          jV = new Float32Array(gV),
          ZV = fV ? Math.max(1, Math.round(tV / 4 / VV)) : 1,
          cV = 1 / ZV,
          bV = cV * cV,
          kV = XV[1].subtract(XV[0]).scale(cV / VV),
          LV = XV[3].subtract(XV[2]).scale(cV / VV),
          TV = 1 / VV;
        let wV = 0;
        for (let nV = 0; nV < VV; nV++)
          for (let fV = 0; fV < ZV; fV++) {
            let fV = XV[0],
              gV = XV[2];
            for (let XV = 0; XV < VV; XV++)
              for (let cV = 0; cV < ZV; cV++) {
                const ZV = gV.subtract(fV).scale(wV).add(fV);
                ZV.normalize();
                const cV = this.CalcProjectionSpherical(ZV, PV, tV, pV, SV, IV);
                jV[nV * VV * 3 + 3 * XV + 0] += cV.r * bV, jV[nV * VV * 3 + 3 * XV + 1] += cV.g * bV, jV[nV * VV * 3 + 3 * XV + 2] += cV.b * bV, fV = fV.add(kV), gV = gV.add(LV)
              }
            wV += TV * cV
          }
        return jV
      }
      static CalcProjectionSpherical(VV, XV, PV, tV, pV, fV) {
        let IV = Math.atan2(VV.z, VV.x);
        const SV = Math.acos(VV.y);
        for (; IV < -Math.PI;) IV += 2 * Math.PI;
        for (; IV > Math.PI;) IV -= 2 * Math.PI;
        let gV = IV / Math.PI;
        const jV = SV / Math.PI;
        gV = .5 * gV + .5;
        let ZV = Math.round(gV * PV);
        ZV < 0 ? ZV = 0 : ZV >= PV && (ZV = PV - 1);
        let cV = Math.round(jV * tV);
        cV < 0 ? cV = 0 : cV >= tV && (cV = tV - 1);
        const bV = fV ? tV - cV - 1 : cV;
        return {
          r: XV[bV * PV * pV + ZV * pV + 0],
          g: XV[bV * PV * pV + ZV * pV + 1],
          b: XV[bV * PV * pV + ZV * pV + 2]
        }
      }
    }

    function fV(VV, XV, PV, tV, pV, fV) {
      pV > 0 ? (pV = function(VV, XV) {
        return XV > 1023 ? VV * Math.pow(2, 1023) * Math.pow(2, XV - 1023) : XV < -1074 ? VV * Math.pow(2, -1074) * Math.pow(2, XV + 1074) : VV * Math.pow(2, XV)
      }(1, pV - 136), VV[fV + 0] = XV * pV, VV[fV + 1] = PV * pV, VV[fV + 2] = tV * pV) : (VV[fV + 0] = 0, VV[fV + 1] = 0, VV[fV + 2] = 0)
    }

    function IV(VV, XV) {
      let PV, tV = "";
      for (let pV = XV; pV < VV.length - XV && (PV = String.fromCharCode(VV[pV]), "\n" != PV); pV++) tV += PV;
      return tV
    }

    function SV(VV) {
      let XV = IV(VV, 0);
      if ("#" != XV[0] || "?" != XV[1]) throw "Bad HDR Format.";
      let PV = !1,
        tV = !1,
        pV = 0;
      do {
        pV += XV.length + 1, XV = IV(VV, pV), "FORMAT=32-bit_rle_rgbe" == XV ? tV = !0 : 0 == XV.length && (PV = !0)
      } while (!PV);
      if (!tV) throw "HDR Bad header format, unsupported FORMAT";
      pV += XV.length + 1, XV = IV(VV, pV);
      const fV = /^-Y (.*) \+X (.*)$/g.exec(XV);
      if (!fV || fV.length < 3) throw "HDR Bad header format, no size";
      const SV = parseInt(fV[2]),
        gV = parseInt(fV[1]);
      if (SV < 8 || SV > 32767) throw "HDR Bad header format, unsupported size";
      return pV += XV.length + 1, {
        height: gV,
        width: SV,
        dataPosition: pV
      }
    }

    function gV(VV, XV) {
      return function(VV, XV) {
        let PV = XV.height;
        const tV = XV.width;
        let pV, IV, SV, gV, ZV, cV, bV, kV, LV = XV.dataPosition;
        const TV = new ArrayBuffer(4 * tV),
          wV = new Uint8Array(TV),
          nV = new ArrayBuffer(XV.width * XV.height * 4 * 3),
          eV = new Float32Array(nV);
        for (; PV > 0;) {
          if (pV = VV[LV++], IV = VV[LV++], SV = VV[LV++], gV = VV[LV++], 2 != pV || 2 != IV || 128 & SV || XV.width < 8 || XV.width > 32767) return jV(VV, XV);
          if ((SV << 8 | gV) != tV) throw "HDR Bad header format, wrong scan line width";
          for (cV = 0, kV = 0; kV < 4; kV++)
            for (bV = (kV + 1) * tV; cV < bV;)
              if (pV = VV[LV++], IV = VV[LV++], pV > 128) {
                if (ZV = pV - 128, 0 == ZV || ZV > bV - cV) throw "HDR Bad Format, bad scanline data (run)";
                for (; ZV-- > 0;) wV[cV++] = IV
              } else {
                if (ZV = pV, 0 == ZV || ZV > bV - cV) throw "HDR Bad Format, bad scanline data (non-run)";
                if (wV[cV++] = IV, --ZV > 0)
                  for (let XV = 0; XV < ZV; XV++) wV[cV++] = VV[LV++]
              } for (kV = 0; kV < tV; kV++) pV = wV[kV], IV = wV[kV + tV], SV = wV[kV + 2 * tV], gV = wV[kV + 3 * tV], fV(eV, pV, IV, SV, gV, (XV.height - PV) * tV * 3 + 3 * kV);
          PV--
        }
        return eV
      }(VV, XV)
    }

    function jV(VV, XV) {
      let PV = XV.height;
      const tV = XV.width;
      let pV, IV, SV, gV, jV, ZV = XV.dataPosition;
      const cV = new ArrayBuffer(XV.width * XV.height * 4 * 3),
        bV = new Float32Array(cV);
      for (; PV > 0;) {
        for (jV = 0; jV < XV.width; jV++) pV = VV[ZV++], IV = VV[ZV++], SV = VV[ZV++], gV = VV[ZV++], fV(bV, pV, IV, SV, gV, (XV.height - PV) * tV * 3 + 3 * jV);
        PV--
      }
      return bV
    }
    pV.FACE_LEFT = [new tV.o(-1, -1, -1), new tV.o(1, -1, -1), new tV.o(-1, 1, -1), new tV.o(1, 1, -1)], pV.FACE_RIGHT = [new tV.o(1, -1, 1), new tV.o(-1, -1, 1), new tV.o(1, 1, 1), new tV.o(-1, 1, 1)], pV.FACE_FRONT = [new tV.o(1, -1, -1), new tV.o(1, -1, 1), new tV.o(1, 1, -1), new tV.o(1, 1, 1)], pV.FACE_BACK = [new tV.o(-1, -1, 1), new tV.o(-1, -1, -1), new tV.o(-1, 1, 1), new tV.o(-1, 1, -1)], pV.FACE_DOWN = [new tV.o(1, 1, -1), new tV.o(1, 1, 1), new tV.o(-1, 1, -1), new tV.o(-1, 1, 1)], pV.FACE_UP = [new tV.o(-1, -1, -1), new tV.o(-1, -1, 1), new tV.o(1, -1, -1), new tV.o(1, -1, 1)];
    class ZV {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(VV, XV, PV) {
        const tV = new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength),
          pV = SV(tV),
          fV = gV(tV, pV),
          IV = pV.width * pV.height,
          jV = new Float32Array(4 * IV);
        for (let SV = 0; SV < IV; SV += 1) jV[4 * SV] = fV[3 * SV], jV[4 * SV + 1] = fV[3 * SV + 1], jV[4 * SV + 2] = fV[3 * SV + 2], jV[4 * SV + 3] = 1;
        PV(pV.width, pV.height, XV.generateMipMaps, !1, (() => {
          const VV = XV.QL();
          XV.type = 1, XV.format = 5, XV._gammaSpace = !1, VV._uploadDataToTextureDirectly(XV, jV)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);