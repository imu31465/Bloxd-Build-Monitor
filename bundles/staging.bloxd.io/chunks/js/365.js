export const id = 365;
export const ids = [365];
export const modules = {
  55033: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      _HDRTextureLoader: () => QO
    });
    var kO = EO(42213);
    class LO {
      static ConvertPanoramaToCubemap(OO, yO, EO, kO) {
        let LO, zO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          nO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!OO) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (OO.length != yO * EO * 3) {
          if (OO.length != yO * EO * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          LO = 4
        } else LO = 3;
        return {
          front: this.CreateCubemapTexture(kO, this.FACE_FRONT, OO, yO, EO, zO, nO, LO),
          back: this.CreateCubemapTexture(kO, this.FACE_BACK, OO, yO, EO, zO, nO, LO),
          left: this.CreateCubemapTexture(kO, this.FACE_LEFT, OO, yO, EO, zO, nO, LO),
          right: this.CreateCubemapTexture(kO, this.FACE_RIGHT, OO, yO, EO, zO, nO, LO),
          up: this.CreateCubemapTexture(kO, this.FACE_UP, OO, yO, EO, zO, nO, LO),
          down: this.CreateCubemapTexture(kO, this.FACE_DOWN, OO, yO, EO, zO, nO, LO),
          size: kO,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(OO, yO, EO, kO, LO, zO, nO, dO) {
        const BO = new ArrayBuffer(OO * OO * 4 * 3),
          HO = new Float32Array(BO),
          QO = zO ? Math.max(1, Math.round(kO / 4 / OO)) : 1,
          hO = 1 / QO,
          VO = hO * hO,
          tO = yO[1].subtract(yO[0]).scale(hO / OO),
          gO = yO[3].subtract(yO[2]).scale(hO / OO),
          wO = 1 / OO;
        let bO = 0;
        for (let DO = 0; DO < OO; DO++)
          for (let zO = 0; zO < QO; zO++) {
            let zO = yO[0],
              BO = yO[2];
            for (let yO = 0; yO < OO; yO++)
              for (let hO = 0; hO < QO; hO++) {
                const QO = BO.subtract(zO).scale(bO).add(zO);
                QO.normalize();
                const hO = this.CalcProjectionSpherical(QO, EO, kO, LO, dO, nO);
                HO[DO * OO * 3 + 3 * yO + 0] += hO.r * VO, HO[DO * OO * 3 + 3 * yO + 1] += hO.g * VO, HO[DO * OO * 3 + 3 * yO + 2] += hO.b * VO, zO = zO.add(tO), BO = BO.add(gO)
              }
            bO += wO * hO
          }
        return HO
      }
      static CalcProjectionSpherical(OO, yO, EO, kO, LO, zO) {
        let nO = Math.atan2(OO.z, OO.x);
        const dO = Math.acos(OO.y);
        for (; nO < -Math.PI;) nO += 2 * Math.PI;
        for (; nO > Math.PI;) nO -= 2 * Math.PI;
        let BO = nO / Math.PI;
        const HO = dO / Math.PI;
        BO = .5 * BO + .5;
        let QO = Math.round(BO * EO);
        QO < 0 ? QO = 0 : QO >= EO && (QO = EO - 1);
        let hO = Math.round(HO * kO);
        hO < 0 ? hO = 0 : hO >= kO && (hO = kO - 1);
        const VO = zO ? kO - hO - 1 : hO;
        return {
          r: yO[VO * EO * LO + QO * LO + 0],
          g: yO[VO * EO * LO + QO * LO + 1],
          b: yO[VO * EO * LO + QO * LO + 2]
        }
      }
    }

    function zO(OO, yO, EO, kO, LO, zO) {
      LO > 0 ? (LO = function(OO, yO) {
        return yO > 1023 ? OO * Math.pow(2, 1023) * Math.pow(2, yO - 1023) : yO < -1074 ? OO * Math.pow(2, -1074) * Math.pow(2, yO + 1074) : OO * Math.pow(2, yO)
      }(1, LO - 136), OO[zO + 0] = yO * LO, OO[zO + 1] = EO * LO, OO[zO + 2] = kO * LO) : (OO[zO + 0] = 0, OO[zO + 1] = 0, OO[zO + 2] = 0)
    }

    function nO(OO, yO) {
      let EO, kO = "";
      for (let LO = yO; LO < OO.length - yO && (EO = String.fromCharCode(OO[LO]), "\n" != EO); LO++) kO += EO;
      return kO
    }

    function dO(OO) {
      let yO = nO(OO, 0);
      if ("#" != yO[0] || "?" != yO[1]) throw "Bad HDR Format.";
      let EO = !1,
        kO = !1,
        LO = 0;
      do {
        LO += yO.length + 1, yO = nO(OO, LO), "FORMAT=32-bit_rle_rgbe" == yO ? kO = !0 : 0 == yO.length && (EO = !0)
      } while (!EO);
      if (!kO) throw "HDR Bad header format, unsupported FORMAT";
      LO += yO.length + 1, yO = nO(OO, LO);
      const zO = /^-Y (.*) \+X (.*)$/g.exec(yO);
      if (!zO || zO.length < 3) throw "HDR Bad header format, no size";
      const dO = parseInt(zO[2]),
        BO = parseInt(zO[1]);
      if (dO < 8 || dO > 32767) throw "HDR Bad header format, unsupported size";
      return LO += yO.length + 1, {
        height: BO,
        width: dO,
        dataPosition: LO
      }
    }

    function BO(OO, yO) {
      return function(OO, yO) {
        let EO = yO.height;
        const kO = yO.width;
        let LO, nO, dO, BO, QO, hO, VO, tO, gO = yO.dataPosition;
        const wO = new ArrayBuffer(4 * kO),
          bO = new Uint8Array(wO),
          DO = new ArrayBuffer(yO.width * yO.height * 4 * 3),
          UO = new Float32Array(DO);
        for (; EO > 0;) {
          if (LO = OO[gO++], nO = OO[gO++], dO = OO[gO++], BO = OO[gO++], 2 != LO || 2 != nO || 128 & dO || yO.width < 8 || yO.width > 32767) return HO(OO, yO);
          if ((dO << 8 | BO) != kO) throw "HDR Bad header format, wrong scan line width";
          for (hO = 0, tO = 0; tO < 4; tO++)
            for (VO = (tO + 1) * kO; hO < VO;)
              if (LO = OO[gO++], nO = OO[gO++], LO > 128) {
                if (QO = LO - 128, 0 == QO || QO > VO - hO) throw "HDR Bad Format, bad scanline data (run)";
                for (; QO-- > 0;) bO[hO++] = nO
              } else {
                if (QO = LO, 0 == QO || QO > VO - hO) throw "HDR Bad Format, bad scanline data (non-run)";
                if (bO[hO++] = nO, --QO > 0)
                  for (let yO = 0; yO < QO; yO++) bO[hO++] = OO[gO++]
              } for (tO = 0; tO < kO; tO++) LO = bO[tO], nO = bO[tO + kO], dO = bO[tO + 2 * kO], BO = bO[tO + 3 * kO], zO(UO, LO, nO, dO, BO, (yO.height - EO) * kO * 3 + 3 * tO);
          EO--
        }
        return UO
      }(OO, yO)
    }

    function HO(OO, yO) {
      let EO = yO.height;
      const kO = yO.width;
      let LO, nO, dO, BO, HO, QO = yO.dataPosition;
      const hO = new ArrayBuffer(yO.width * yO.height * 4 * 3),
        VO = new Float32Array(hO);
      for (; EO > 0;) {
        for (HO = 0; HO < yO.width; HO++) LO = OO[QO++], nO = OO[QO++], dO = OO[QO++], BO = OO[QO++], zO(VO, LO, nO, dO, BO, (yO.height - EO) * kO * 3 + 3 * HO);
        EO--
      }
      return VO
    }
    LO.FACE_LEFT = [new kO.p(-1, -1, -1), new kO.p(1, -1, -1), new kO.p(-1, 1, -1), new kO.p(1, 1, -1)], LO.FACE_RIGHT = [new kO.p(1, -1, 1), new kO.p(-1, -1, 1), new kO.p(1, 1, 1), new kO.p(-1, 1, 1)], LO.FACE_FRONT = [new kO.p(1, -1, -1), new kO.p(1, -1, 1), new kO.p(1, 1, -1), new kO.p(1, 1, 1)], LO.FACE_BACK = [new kO.p(-1, -1, 1), new kO.p(-1, -1, -1), new kO.p(-1, 1, 1), new kO.p(-1, 1, -1)], LO.FACE_DOWN = [new kO.p(1, 1, -1), new kO.p(1, 1, 1), new kO.p(-1, 1, -1), new kO.p(-1, 1, 1)], LO.FACE_UP = [new kO.p(-1, -1, -1), new kO.p(-1, -1, 1), new kO.p(1, -1, -1), new kO.p(1, -1, 1)];
    class QO {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(OO, yO, EO) {
        const kO = new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength),
          LO = dO(kO),
          zO = BO(kO, LO),
          nO = LO.width * LO.height,
          HO = new Float32Array(4 * nO);
        for (let dO = 0; dO < nO; dO += 1) HO[4 * dO] = zO[3 * dO], HO[4 * dO + 1] = zO[3 * dO + 1], HO[4 * dO + 2] = zO[3 * dO + 2], HO[4 * dO + 3] = 1;
        EO(LO.width, LO.height, yO.generateMipMaps, !1, (() => {
          const OO = yO.IU();
          yO.type = 1, yO.format = 5, yO._gammaSpace = !1, OO._uploadDataToTextureDirectly(yO, HO)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);