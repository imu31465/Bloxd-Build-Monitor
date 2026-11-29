export const id = 631;
export const ids = [631];
export const modules = {
  54235: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      _HDRTextureLoader: () => cX
    });
    var fX = CX(38547);
    class aX {
      static ConvertPanoramaToCubemap(XX, RX, CX, fX) {
        let aX, nX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          AX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!XX) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (XX.length != RX * CX * 3) {
          if (XX.length != RX * CX * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          aX = 4
        } else aX = 3;
        return {
          front: this.CreateCubemapTexture(fX, this.FACE_FRONT, XX, RX, CX, nX, AX, aX),
          back: this.CreateCubemapTexture(fX, this.FACE_BACK, XX, RX, CX, nX, AX, aX),
          left: this.CreateCubemapTexture(fX, this.FACE_LEFT, XX, RX, CX, nX, AX, aX),
          right: this.CreateCubemapTexture(fX, this.FACE_RIGHT, XX, RX, CX, nX, AX, aX),
          up: this.CreateCubemapTexture(fX, this.FACE_UP, XX, RX, CX, nX, AX, aX),
          down: this.CreateCubemapTexture(fX, this.FACE_DOWN, XX, RX, CX, nX, AX, aX),
          size: fX,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(XX, RX, CX, fX, aX, nX, AX, oX) {
        const iX = new ArrayBuffer(XX * XX * 4 * 3),
          LX = new Float32Array(iX),
          cX = nX ? Math.max(1, Math.round(fX / 4 / XX)) : 1,
          dX = 1 / cX,
          hX = dX * dX,
          PX = RX[1].subtract(RX[0]).scale(dX / XX),
          GX = RX[3].subtract(RX[2]).scale(dX / XX),
          NX = 1 / XX;
        let eX = 0;
        for (let bX = 0; bX < XX; bX++)
          for (let nX = 0; nX < cX; nX++) {
            let nX = RX[0],
              iX = RX[2];
            for (let RX = 0; RX < XX; RX++)
              for (let dX = 0; dX < cX; dX++) {
                const cX = iX.subtract(nX).scale(eX).add(nX);
                cX.normalize();
                const dX = this.CalcProjectionSpherical(cX, CX, fX, aX, oX, AX);
                LX[bX * XX * 3 + 3 * RX + 0] += dX.r * hX, LX[bX * XX * 3 + 3 * RX + 1] += dX.g * hX, LX[bX * XX * 3 + 3 * RX + 2] += dX.b * hX, nX = nX.add(PX), iX = iX.add(GX)
              }
            eX += NX * dX
          }
        return LX
      }
      static CalcProjectionSpherical(XX, RX, CX, fX, aX, nX) {
        let AX = Math.atan2(XX.z, XX.x);
        const oX = Math.acos(XX.y);
        for (; AX < -Math.PI;) AX += 2 * Math.PI;
        for (; AX > Math.PI;) AX -= 2 * Math.PI;
        let iX = AX / Math.PI;
        const LX = oX / Math.PI;
        iX = .5 * iX + .5;
        let cX = Math.round(iX * CX);
        cX < 0 ? cX = 0 : cX >= CX && (cX = CX - 1);
        let dX = Math.round(LX * fX);
        dX < 0 ? dX = 0 : dX >= fX && (dX = fX - 1);
        const hX = nX ? fX - dX - 1 : dX;
        return {
          r: RX[hX * CX * aX + cX * aX + 0],
          g: RX[hX * CX * aX + cX * aX + 1],
          b: RX[hX * CX * aX + cX * aX + 2]
        }
      }
    }

    function nX(XX, RX, CX, fX, aX, nX) {
      aX > 0 ? (aX = function(XX, RX) {
        return RX > 1023 ? XX * Math.pow(2, 1023) * Math.pow(2, RX - 1023) : RX < -1074 ? XX * Math.pow(2, -1074) * Math.pow(2, RX + 1074) : XX * Math.pow(2, RX)
      }(1, aX - 136), XX[nX + 0] = RX * aX, XX[nX + 1] = CX * aX, XX[nX + 2] = fX * aX) : (XX[nX + 0] = 0, XX[nX + 1] = 0, XX[nX + 2] = 0)
    }

    function AX(XX, RX) {
      let CX, fX = "";
      for (let aX = RX; aX < XX.length - RX && (CX = String.fromCharCode(XX[aX]), "\n" != CX); aX++) fX += CX;
      return fX
    }

    function oX(XX) {
      let RX = AX(XX, 0);
      if ("#" != RX[0] || "?" != RX[1]) throw "Bad HDR Format.";
      let CX = !1,
        fX = !1,
        aX = 0;
      do {
        aX += RX.length + 1, RX = AX(XX, aX), "FORMAT=32-bit_rle_rgbe" == RX ? fX = !0 : 0 == RX.length && (CX = !0)
      } while (!CX);
      if (!fX) throw "HDR Bad header format, unsupported FORMAT";
      aX += RX.length + 1, RX = AX(XX, aX);
      const nX = /^-Y (.*) \+X (.*)$/g.exec(RX);
      if (!nX || nX.length < 3) throw "HDR Bad header format, no size";
      const oX = parseInt(nX[2]),
        iX = parseInt(nX[1]);
      if (oX < 8 || oX > 32767) throw "HDR Bad header format, unsupported size";
      return aX += RX.length + 1, {
        height: iX,
        width: oX,
        dataPosition: aX
      }
    }

    function iX(XX, RX) {
      return function(XX, RX) {
        let CX = RX.height;
        const fX = RX.width;
        let aX, AX, oX, iX, cX, dX, hX, PX, GX = RX.dataPosition;
        const NX = new ArrayBuffer(4 * fX),
          eX = new Uint8Array(NX),
          bX = new ArrayBuffer(RX.width * RX.height * 4 * 3),
          QX = new Float32Array(bX);
        for (; CX > 0;) {
          if (aX = XX[GX++], AX = XX[GX++], oX = XX[GX++], iX = XX[GX++], 2 != aX || 2 != AX || 128 & oX || RX.width < 8 || RX.width > 32767) return LX(XX, RX);
          if ((oX << 8 | iX) != fX) throw "HDR Bad header format, wrong scan line width";
          for (dX = 0, PX = 0; PX < 4; PX++)
            for (hX = (PX + 1) * fX; dX < hX;)
              if (aX = XX[GX++], AX = XX[GX++], aX > 128) {
                if (cX = aX - 128, 0 == cX || cX > hX - dX) throw "HDR Bad Format, bad scanline data (run)";
                for (; cX-- > 0;) eX[dX++] = AX
              } else {
                if (cX = aX, 0 == cX || cX > hX - dX) throw "HDR Bad Format, bad scanline data (non-run)";
                if (eX[dX++] = AX, --cX > 0)
                  for (let RX = 0; RX < cX; RX++) eX[dX++] = XX[GX++]
              } for (PX = 0; PX < fX; PX++) aX = eX[PX], AX = eX[PX + fX], oX = eX[PX + 2 * fX], iX = eX[PX + 3 * fX], nX(QX, aX, AX, oX, iX, (RX.height - CX) * fX * 3 + 3 * PX);
          CX--
        }
        return QX
      }(XX, RX)
    }

    function LX(XX, RX) {
      let CX = RX.height;
      const fX = RX.width;
      let aX, AX, oX, iX, LX, cX = RX.dataPosition;
      const dX = new ArrayBuffer(RX.width * RX.height * 4 * 3),
        hX = new Float32Array(dX);
      for (; CX > 0;) {
        for (LX = 0; LX < RX.width; LX++) aX = XX[cX++], AX = XX[cX++], oX = XX[cX++], iX = XX[cX++], nX(hX, aX, AX, oX, iX, (RX.height - CX) * fX * 3 + 3 * LX);
        CX--
      }
      return hX
    }
    aX.FACE_LEFT = [new fX.r(-1, -1, -1), new fX.r(1, -1, -1), new fX.r(-1, 1, -1), new fX.r(1, 1, -1)], aX.FACE_RIGHT = [new fX.r(1, -1, 1), new fX.r(-1, -1, 1), new fX.r(1, 1, 1), new fX.r(-1, 1, 1)], aX.FACE_FRONT = [new fX.r(1, -1, -1), new fX.r(1, -1, 1), new fX.r(1, 1, -1), new fX.r(1, 1, 1)], aX.FACE_BACK = [new fX.r(-1, -1, 1), new fX.r(-1, -1, -1), new fX.r(-1, 1, 1), new fX.r(-1, 1, -1)], aX.FACE_DOWN = [new fX.r(1, 1, -1), new fX.r(1, 1, 1), new fX.r(-1, 1, -1), new fX.r(-1, 1, 1)], aX.FACE_UP = [new fX.r(-1, -1, -1), new fX.r(-1, -1, 1), new fX.r(1, -1, -1), new fX.r(1, -1, 1)];
    class cX {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(XX, RX, CX) {
        const fX = new Uint8Array(XX.buffer, XX.byteOffset, XX.byteLength),
          aX = oX(fX),
          nX = iX(fX, aX),
          AX = aX.width * aX.height,
          LX = new Float32Array(4 * AX);
        for (let oX = 0; oX < AX; oX += 1) LX[4 * oX] = nX[3 * oX], LX[4 * oX + 1] = nX[3 * oX + 1], LX[4 * oX + 2] = nX[3 * oX + 2], LX[4 * oX + 3] = 1;
        CX(aX.width, aX.height, RX.generateMipMaps, !1, (() => {
          const XX = RX.gG();
          RX.type = 1, RX.format = 5, RX._gammaSpace = !1, XX._uploadDataToTextureDirectly(RX, LX)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);