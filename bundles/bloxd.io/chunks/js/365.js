export const id = 365;
export const ids = [365];
export const modules = {
  55357: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      _HDRTextureLoader: () => pY
    });
    var lY = bY(42582);
    class HY {
      static ConvertPanoramaToCubemap(YY, QY, bY, lY) {
        let HY, vY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          qY = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!YY) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (YY.length != QY * bY * 3) {
          if (YY.length != QY * bY * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          HY = 4
        } else HY = 3;
        return {
          front: this.CreateCubemapTexture(lY, this.FACE_FRONT, YY, QY, bY, vY, qY, HY),
          back: this.CreateCubemapTexture(lY, this.FACE_BACK, YY, QY, bY, vY, qY, HY),
          left: this.CreateCubemapTexture(lY, this.FACE_LEFT, YY, QY, bY, vY, qY, HY),
          right: this.CreateCubemapTexture(lY, this.FACE_RIGHT, YY, QY, bY, vY, qY, HY),
          up: this.CreateCubemapTexture(lY, this.FACE_UP, YY, QY, bY, vY, qY, HY),
          down: this.CreateCubemapTexture(lY, this.FACE_DOWN, YY, QY, bY, vY, qY, HY),
          size: lY,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(YY, QY, bY, lY, HY, vY, qY, BY) {
        const VY = new ArrayBuffer(YY * YY * 4 * 3),
          yY = new Float32Array(VY),
          pY = vY ? Math.max(1, Math.round(lY / 4 / YY)) : 1,
          ZY = 1 / pY,
          fY = ZY * ZY,
          CY = QY[1].subtract(QY[0]).scale(ZY / YY),
          oY = QY[3].subtract(QY[2]).scale(ZY / YY),
          FY = 1 / YY;
        let xY = 0;
        for (let KY = 0; KY < YY; KY++)
          for (let vY = 0; vY < pY; vY++) {
            let vY = QY[0],
              VY = QY[2];
            for (let QY = 0; QY < YY; QY++)
              for (let ZY = 0; ZY < pY; ZY++) {
                const pY = VY.subtract(vY).scale(xY).add(vY);
                pY.normalize();
                const ZY = this.CalcProjectionSpherical(pY, bY, lY, HY, BY, qY);
                yY[KY * YY * 3 + 3 * QY + 0] += ZY.r * fY, yY[KY * YY * 3 + 3 * QY + 1] += ZY.g * fY, yY[KY * YY * 3 + 3 * QY + 2] += ZY.b * fY, vY = vY.add(CY), VY = VY.add(oY)
              }
            xY += FY * ZY
          }
        return yY
      }
      static CalcProjectionSpherical(YY, QY, bY, lY, HY, vY) {
        let qY = Math.atan2(YY.z, YY.x);
        const BY = Math.acos(YY.y);
        for (; qY < -Math.PI;) qY += 2 * Math.PI;
        for (; qY > Math.PI;) qY -= 2 * Math.PI;
        let VY = qY / Math.PI;
        const yY = BY / Math.PI;
        VY = .5 * VY + .5;
        let pY = Math.round(VY * bY);
        pY < 0 ? pY = 0 : pY >= bY && (pY = bY - 1);
        let ZY = Math.round(yY * lY);
        ZY < 0 ? ZY = 0 : ZY >= lY && (ZY = lY - 1);
        const fY = vY ? lY - ZY - 1 : ZY;
        return {
          r: QY[fY * bY * HY + pY * HY + 0],
          g: QY[fY * bY * HY + pY * HY + 1],
          b: QY[fY * bY * HY + pY * HY + 2]
        }
      }
    }

    function vY(YY, QY, bY, lY, HY, vY) {
      HY > 0 ? (HY = function(YY, QY) {
        return QY > 1023 ? YY * Math.pow(2, 1023) * Math.pow(2, QY - 1023) : QY < -1074 ? YY * Math.pow(2, -1074) * Math.pow(2, QY + 1074) : YY * Math.pow(2, QY)
      }(1, HY - 136), YY[vY + 0] = QY * HY, YY[vY + 1] = bY * HY, YY[vY + 2] = lY * HY) : (YY[vY + 0] = 0, YY[vY + 1] = 0, YY[vY + 2] = 0)
    }

    function qY(YY, QY) {
      let bY, lY = "";
      for (let HY = QY; HY < YY.length - QY && (bY = String.fromCharCode(YY[HY]), "\n" != bY); HY++) lY += bY;
      return lY
    }

    function BY(YY) {
      let QY = qY(YY, 0);
      if ("#" != QY[0] || "?" != QY[1]) throw "Bad HDR Format.";
      let bY = !1,
        lY = !1,
        HY = 0;
      do {
        HY += QY.length + 1, QY = qY(YY, HY), "FORMAT=32-bit_rle_rgbe" == QY ? lY = !0 : 0 == QY.length && (bY = !0)
      } while (!bY);
      if (!lY) throw "HDR Bad header format, unsupported FORMAT";
      HY += QY.length + 1, QY = qY(YY, HY);
      const vY = /^-Y (.*) \+X (.*)$/g.exec(QY);
      if (!vY || vY.length < 3) throw "HDR Bad header format, no size";
      const BY = parseInt(vY[2]),
        VY = parseInt(vY[1]);
      if (BY < 8 || BY > 32767) throw "HDR Bad header format, unsupported size";
      return HY += QY.length + 1, {
        height: VY,
        width: BY,
        dataPosition: HY
      }
    }

    function VY(YY, QY) {
      return function(YY, QY) {
        let bY = QY.height;
        const lY = QY.width;
        let HY, qY, BY, VY, pY, ZY, fY, CY, oY = QY.dataPosition;
        const FY = new ArrayBuffer(4 * lY),
          xY = new Uint8Array(FY),
          KY = new ArrayBuffer(QY.width * QY.height * 4 * 3),
          eY = new Float32Array(KY);
        for (; bY > 0;) {
          if (HY = YY[oY++], qY = YY[oY++], BY = YY[oY++], VY = YY[oY++], 2 != HY || 2 != qY || 128 & BY || QY.width < 8 || QY.width > 32767) return yY(YY, QY);
          if ((BY << 8 | VY) != lY) throw "HDR Bad header format, wrong scan line width";
          for (ZY = 0, CY = 0; CY < 4; CY++)
            for (fY = (CY + 1) * lY; ZY < fY;)
              if (HY = YY[oY++], qY = YY[oY++], HY > 128) {
                if (pY = HY - 128, 0 == pY || pY > fY - ZY) throw "HDR Bad Format, bad scanline data (run)";
                for (; pY-- > 0;) xY[ZY++] = qY
              } else {
                if (pY = HY, 0 == pY || pY > fY - ZY) throw "HDR Bad Format, bad scanline data (non-run)";
                if (xY[ZY++] = qY, --pY > 0)
                  for (let QY = 0; QY < pY; QY++) xY[ZY++] = YY[oY++]
              } for (CY = 0; CY < lY; CY++) HY = xY[CY], qY = xY[CY + lY], BY = xY[CY + 2 * lY], VY = xY[CY + 3 * lY], vY(eY, HY, qY, BY, VY, (QY.height - bY) * lY * 3 + 3 * CY);
          bY--
        }
        return eY
      }(YY, QY)
    }

    function yY(YY, QY) {
      let bY = QY.height;
      const lY = QY.width;
      let HY, qY, BY, VY, yY, pY = QY.dataPosition;
      const ZY = new ArrayBuffer(QY.width * QY.height * 4 * 3),
        fY = new Float32Array(ZY);
      for (; bY > 0;) {
        for (yY = 0; yY < QY.width; yY++) HY = YY[pY++], qY = YY[pY++], BY = YY[pY++], VY = YY[pY++], vY(fY, HY, qY, BY, VY, (QY.height - bY) * lY * 3 + 3 * yY);
        bY--
      }
      return fY
    }
    HY.FACE_LEFT = [new lY.l(-1, -1, -1), new lY.l(1, -1, -1), new lY.l(-1, 1, -1), new lY.l(1, 1, -1)], HY.FACE_RIGHT = [new lY.l(1, -1, 1), new lY.l(-1, -1, 1), new lY.l(1, 1, 1), new lY.l(-1, 1, 1)], HY.FACE_FRONT = [new lY.l(1, -1, -1), new lY.l(1, -1, 1), new lY.l(1, 1, -1), new lY.l(1, 1, 1)], HY.FACE_BACK = [new lY.l(-1, -1, 1), new lY.l(-1, -1, -1), new lY.l(-1, 1, 1), new lY.l(-1, 1, -1)], HY.FACE_DOWN = [new lY.l(1, 1, -1), new lY.l(1, 1, 1), new lY.l(-1, 1, -1), new lY.l(-1, 1, 1)], HY.FACE_UP = [new lY.l(-1, -1, -1), new lY.l(-1, -1, 1), new lY.l(1, -1, -1), new lY.l(1, -1, 1)];
    class pY {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(YY, QY, bY) {
        const lY = new Uint8Array(YY.buffer, YY.byteOffset, YY.byteLength),
          HY = BY(lY),
          vY = VY(lY, HY),
          qY = HY.width * HY.height,
          yY = new Float32Array(4 * qY);
        for (let BY = 0; BY < qY; BY += 1) yY[4 * BY] = vY[3 * BY], yY[4 * BY + 1] = vY[3 * BY + 1], yY[4 * BY + 2] = vY[3 * BY + 2], yY[4 * BY + 3] = 1;
        bY(HY.width, HY.height, QY.generateMipMaps, !1, (() => {
          const YY = QY.GK();
          QY.type = 1, QY.format = 5, QY._gammaSpace = !1, YY._uploadDataToTextureDirectly(QY, yY)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);