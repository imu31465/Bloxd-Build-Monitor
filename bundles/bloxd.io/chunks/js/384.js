export const id = 384;
export const ids = [384];
export const modules = {
  56750: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      _HDRTextureLoader: () => uI
    });
    var pI = iI(43596);
    class rI {
      static ConvertPanoramaToCubemap(II, JI, iI, pI) {
        let rI, mI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          EI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!II) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (II.length != JI * iI * 3) {
          if (II.length != JI * iI * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          rI = 4
        } else rI = 3;
        return {
          front: this.CreateCubemapTexture(pI, this.FACE_FRONT, II, JI, iI, mI, EI, rI),
          back: this.CreateCubemapTexture(pI, this.FACE_BACK, II, JI, iI, mI, EI, rI),
          left: this.CreateCubemapTexture(pI, this.FACE_LEFT, II, JI, iI, mI, EI, rI),
          right: this.CreateCubemapTexture(pI, this.FACE_RIGHT, II, JI, iI, mI, EI, rI),
          up: this.CreateCubemapTexture(pI, this.FACE_UP, II, JI, iI, mI, EI, rI),
          down: this.CreateCubemapTexture(pI, this.FACE_DOWN, II, JI, iI, mI, EI, rI),
          size: pI,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(II, JI, iI, pI, rI, mI, EI, gI) {
        const wI = new ArrayBuffer(II * II * 4 * 3),
          MI = new Float32Array(wI),
          uI = mI ? Math.max(1, Math.round(pI / 4 / II)) : 1,
          xI = 1 / uI,
          kI = xI * xI,
          eI = JI[1].subtract(JI[0]).scale(xI / II),
          PI = JI[3].subtract(JI[2]).scale(xI / II),
          DI = 1 / II;
        let LI = 0;
        for (let XI = 0; XI < II; XI++)
          for (let mI = 0; mI < uI; mI++) {
            let mI = JI[0],
              wI = JI[2];
            for (let JI = 0; JI < II; JI++)
              for (let xI = 0; xI < uI; xI++) {
                const uI = wI.subtract(mI).scale(LI).add(mI);
                uI.normalize();
                const xI = this.CalcProjectionSpherical(uI, iI, pI, rI, gI, EI);
                MI[XI * II * 3 + 3 * JI + 0] += xI.r * kI, MI[XI * II * 3 + 3 * JI + 1] += xI.g * kI, MI[XI * II * 3 + 3 * JI + 2] += xI.b * kI, mI = mI.add(eI), wI = wI.add(PI)
              }
            LI += DI * xI
          }
        return MI
      }
      static CalcProjectionSpherical(II, JI, iI, pI, rI, mI) {
        let EI = Math.atan2(II.z, II.x);
        const gI = Math.acos(II.y);
        for (; EI < -Math.PI;) EI += 2 * Math.PI;
        for (; EI > Math.PI;) EI -= 2 * Math.PI;
        let wI = EI / Math.PI;
        const MI = gI / Math.PI;
        wI = .5 * wI + .5;
        let uI = Math.round(wI * iI);
        uI < 0 ? uI = 0 : uI >= iI && (uI = iI - 1);
        let xI = Math.round(MI * pI);
        xI < 0 ? xI = 0 : xI >= pI && (xI = pI - 1);
        const kI = mI ? pI - xI - 1 : xI;
        return {
          r: JI[kI * iI * rI + uI * rI + 0],
          g: JI[kI * iI * rI + uI * rI + 1],
          b: JI[kI * iI * rI + uI * rI + 2]
        }
      }
    }

    function mI(II, JI, iI, pI, rI, mI) {
      rI > 0 ? (rI = function(II, JI) {
        return JI > 1023 ? II * Math.pow(2, 1023) * Math.pow(2, JI - 1023) : JI < -1074 ? II * Math.pow(2, -1074) * Math.pow(2, JI + 1074) : II * Math.pow(2, JI)
      }(1, rI - 136), II[mI + 0] = JI * rI, II[mI + 1] = iI * rI, II[mI + 2] = pI * rI) : (II[mI + 0] = 0, II[mI + 1] = 0, II[mI + 2] = 0)
    }

    function EI(II, JI) {
      let iI, pI = "";
      for (let rI = JI; rI < II.length - JI && (iI = String.fromCharCode(II[rI]), "\n" != iI); rI++) pI += iI;
      return pI
    }

    function gI(II) {
      let JI = EI(II, 0);
      if ("#" != JI[0] || "?" != JI[1]) throw "Bad HDR Format.";
      let iI = !1,
        pI = !1,
        rI = 0;
      do {
        rI += JI.length + 1, JI = EI(II, rI), "FORMAT=32-bit_rle_rgbe" == JI ? pI = !0 : 0 == JI.length && (iI = !0)
      } while (!iI);
      if (!pI) throw "HDR Bad header format, unsupported FORMAT";
      rI += JI.length + 1, JI = EI(II, rI);
      const mI = /^-Y (.*) \+X (.*)$/g.exec(JI);
      if (!mI || mI.length < 3) throw "HDR Bad header format, no size";
      const gI = parseInt(mI[2]),
        wI = parseInt(mI[1]);
      if (gI < 8 || gI > 32767) throw "HDR Bad header format, unsupported size";
      return rI += JI.length + 1, {
        height: wI,
        width: gI,
        dataPosition: rI
      }
    }

    function wI(II, JI) {
      return function(II, JI) {
        let iI = JI.height;
        const pI = JI.width;
        let rI, EI, gI, wI, uI, xI, kI, eI, PI = JI.dataPosition;
        const DI = new ArrayBuffer(4 * pI),
          LI = new Uint8Array(DI),
          XI = new ArrayBuffer(JI.width * JI.height * 4 * 3),
          HI = new Float32Array(XI);
        for (; iI > 0;) {
          if (rI = II[PI++], EI = II[PI++], gI = II[PI++], wI = II[PI++], 2 != rI || 2 != EI || 128 & gI || JI.width < 8 || JI.width > 32767) return MI(II, JI);
          if ((gI << 8 | wI) != pI) throw "HDR Bad header format, wrong scan line width";
          for (xI = 0, eI = 0; eI < 4; eI++)
            for (kI = (eI + 1) * pI; xI < kI;)
              if (rI = II[PI++], EI = II[PI++], rI > 128) {
                if (uI = rI - 128, 0 == uI || uI > kI - xI) throw "HDR Bad Format, bad scanline data (run)";
                for (; uI-- > 0;) LI[xI++] = EI
              } else {
                if (uI = rI, 0 == uI || uI > kI - xI) throw "HDR Bad Format, bad scanline data (non-run)";
                if (LI[xI++] = EI, --uI > 0)
                  for (let JI = 0; JI < uI; JI++) LI[xI++] = II[PI++]
              } for (eI = 0; eI < pI; eI++) rI = LI[eI], EI = LI[eI + pI], gI = LI[eI + 2 * pI], wI = LI[eI + 3 * pI], mI(HI, rI, EI, gI, wI, (JI.height - iI) * pI * 3 + 3 * eI);
          iI--
        }
        return HI
      }(II, JI)
    }

    function MI(II, JI) {
      let iI = JI.height;
      const pI = JI.width;
      let rI, EI, gI, wI, MI, uI = JI.dataPosition;
      const xI = new ArrayBuffer(JI.width * JI.height * 4 * 3),
        kI = new Float32Array(xI);
      for (; iI > 0;) {
        for (MI = 0; MI < JI.width; MI++) rI = II[uI++], EI = II[uI++], gI = II[uI++], wI = II[uI++], mI(kI, rI, EI, gI, wI, (JI.height - iI) * pI * 3 + 3 * MI);
        iI--
      }
      return kI
    }
    rI.FACE_LEFT = [new pI.v(-1, -1, -1), new pI.v(1, -1, -1), new pI.v(-1, 1, -1), new pI.v(1, 1, -1)], rI.FACE_RIGHT = [new pI.v(1, -1, 1), new pI.v(-1, -1, 1), new pI.v(1, 1, 1), new pI.v(-1, 1, 1)], rI.FACE_FRONT = [new pI.v(1, -1, -1), new pI.v(1, -1, 1), new pI.v(1, 1, -1), new pI.v(1, 1, 1)], rI.FACE_BACK = [new pI.v(-1, -1, 1), new pI.v(-1, -1, -1), new pI.v(-1, 1, 1), new pI.v(-1, 1, -1)], rI.FACE_DOWN = [new pI.v(1, 1, -1), new pI.v(1, 1, 1), new pI.v(-1, 1, -1), new pI.v(-1, 1, 1)], rI.FACE_UP = [new pI.v(-1, -1, -1), new pI.v(-1, -1, 1), new pI.v(1, -1, -1), new pI.v(1, -1, 1)];
    class uI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(II, JI, iI) {
        const pI = new Uint8Array(II.buffer, II.byteOffset, II.byteLength),
          rI = gI(pI),
          mI = wI(pI, rI),
          EI = rI.width * rI.height,
          MI = new Float32Array(4 * EI);
        for (let gI = 0; gI < EI; gI += 1) MI[4 * gI] = mI[3 * gI], MI[4 * gI + 1] = mI[3 * gI + 1], MI[4 * gI + 2] = mI[3 * gI + 2], MI[4 * gI + 3] = 1;
        iI(rI.width, rI.height, JI.generateMipMaps, !1, (() => {
          const II = JI.DH();
          JI.type = 1, JI.format = 5, JI._gammaSpace = !1, II._uploadDataToTextureDirectly(JI, MI)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);