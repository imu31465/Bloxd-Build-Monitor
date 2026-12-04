export const id = 664;
export const ids = [664];
export const modules = {
  56667: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      _HDRTextureLoader: () => rF
    });
    var KF = IF(40071);
    class sF {
      static ConvertPanoramaToCubemap(FF, cF, IF, KF) {
        let sF, AF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          uF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!FF) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (FF.length != cF * IF * 3) {
          if (FF.length != cF * IF * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          sF = 4
        } else sF = 3;
        return {
          front: this.CreateCubemapTexture(KF, this.FACE_FRONT, FF, cF, IF, AF, uF, sF),
          back: this.CreateCubemapTexture(KF, this.FACE_BACK, FF, cF, IF, AF, uF, sF),
          left: this.CreateCubemapTexture(KF, this.FACE_LEFT, FF, cF, IF, AF, uF, sF),
          right: this.CreateCubemapTexture(KF, this.FACE_RIGHT, FF, cF, IF, AF, uF, sF),
          up: this.CreateCubemapTexture(KF, this.FACE_UP, FF, cF, IF, AF, uF, sF),
          down: this.CreateCubemapTexture(KF, this.FACE_DOWN, FF, cF, IF, AF, uF, sF),
          size: KF,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(FF, cF, IF, KF, sF, AF, uF, iF) {
        const bF = new ArrayBuffer(FF * FF * 4 * 3),
          oF = new Float32Array(bF),
          rF = AF ? Math.max(1, Math.round(KF / 4 / FF)) : 1,
          GF = 1 / rF,
          kF = GF * GF,
          QF = cF[1].subtract(cF[0]).scale(GF / FF),
          YF = cF[3].subtract(cF[2]).scale(GF / FF),
          zF = 1 / FF;
        let BF = 0;
        for (let JF = 0; JF < FF; JF++)
          for (let AF = 0; AF < rF; AF++) {
            let AF = cF[0],
              bF = cF[2];
            for (let cF = 0; cF < FF; cF++)
              for (let GF = 0; GF < rF; GF++) {
                const rF = bF.subtract(AF).scale(BF).add(AF);
                rF.normalize();
                const GF = this.CalcProjectionSpherical(rF, IF, KF, sF, iF, uF);
                oF[JF * FF * 3 + 3 * cF + 0] += GF.r * kF, oF[JF * FF * 3 + 3 * cF + 1] += GF.g * kF, oF[JF * FF * 3 + 3 * cF + 2] += GF.b * kF, AF = AF.add(QF), bF = bF.add(YF)
              }
            BF += zF * GF
          }
        return oF
      }
      static CalcProjectionSpherical(FF, cF, IF, KF, sF, AF) {
        let uF = Math.atan2(FF.z, FF.x);
        const iF = Math.acos(FF.y);
        for (; uF < -Math.PI;) uF += 2 * Math.PI;
        for (; uF > Math.PI;) uF -= 2 * Math.PI;
        let bF = uF / Math.PI;
        const oF = iF / Math.PI;
        bF = .5 * bF + .5;
        let rF = Math.round(bF * IF);
        rF < 0 ? rF = 0 : rF >= IF && (rF = IF - 1);
        let GF = Math.round(oF * KF);
        GF < 0 ? GF = 0 : GF >= KF && (GF = KF - 1);
        const kF = AF ? KF - GF - 1 : GF;
        return {
          r: cF[kF * IF * sF + rF * sF + 0],
          g: cF[kF * IF * sF + rF * sF + 1],
          b: cF[kF * IF * sF + rF * sF + 2]
        }
      }
    }

    function AF(FF, cF, IF, KF, sF, AF) {
      sF > 0 ? (sF = function(FF, cF) {
        return cF > 1023 ? FF * Math.pow(2, 1023) * Math.pow(2, cF - 1023) : cF < -1074 ? FF * Math.pow(2, -1074) * Math.pow(2, cF + 1074) : FF * Math.pow(2, cF)
      }(1, sF - 136), FF[AF + 0] = cF * sF, FF[AF + 1] = IF * sF, FF[AF + 2] = KF * sF) : (FF[AF + 0] = 0, FF[AF + 1] = 0, FF[AF + 2] = 0)
    }

    function uF(FF, cF) {
      let IF, KF = "";
      for (let sF = cF; sF < FF.length - cF && (IF = String.fromCharCode(FF[sF]), "\n" != IF); sF++) KF += IF;
      return KF
    }

    function iF(FF) {
      let cF = uF(FF, 0);
      if ("#" != cF[0] || "?" != cF[1]) throw "Bad HDR Format.";
      let IF = !1,
        KF = !1,
        sF = 0;
      do {
        sF += cF.length + 1, cF = uF(FF, sF), "FORMAT=32-bit_rle_rgbe" == cF ? KF = !0 : 0 == cF.length && (IF = !0)
      } while (!IF);
      if (!KF) throw "HDR Bad header format, unsupported FORMAT";
      sF += cF.length + 1, cF = uF(FF, sF);
      const AF = /^-Y (.*) \+X (.*)$/g.exec(cF);
      if (!AF || AF.length < 3) throw "HDR Bad header format, no size";
      const iF = parseInt(AF[2]),
        bF = parseInt(AF[1]);
      if (iF < 8 || iF > 32767) throw "HDR Bad header format, unsupported size";
      return sF += cF.length + 1, {
        height: bF,
        width: iF,
        dataPosition: sF
      }
    }

    function bF(FF, cF) {
      return function(FF, cF) {
        let IF = cF.height;
        const KF = cF.width;
        let sF, uF, iF, bF, rF, GF, kF, QF, YF = cF.dataPosition;
        const zF = new ArrayBuffer(4 * KF),
          BF = new Uint8Array(zF),
          JF = new ArrayBuffer(cF.width * cF.height * 4 * 3),
          SF = new Float32Array(JF);
        for (; IF > 0;) {
          if (sF = FF[YF++], uF = FF[YF++], iF = FF[YF++], bF = FF[YF++], 2 != sF || 2 != uF || 128 & iF || cF.width < 8 || cF.width > 32767) return oF(FF, cF);
          if ((iF << 8 | bF) != KF) throw "HDR Bad header format, wrong scan line width";
          for (GF = 0, QF = 0; QF < 4; QF++)
            for (kF = (QF + 1) * KF; GF < kF;)
              if (sF = FF[YF++], uF = FF[YF++], sF > 128) {
                if (rF = sF - 128, 0 == rF || rF > kF - GF) throw "HDR Bad Format, bad scanline data (run)";
                for (; rF-- > 0;) BF[GF++] = uF
              } else {
                if (rF = sF, 0 == rF || rF > kF - GF) throw "HDR Bad Format, bad scanline data (non-run)";
                if (BF[GF++] = uF, --rF > 0)
                  for (let cF = 0; cF < rF; cF++) BF[GF++] = FF[YF++]
              } for (QF = 0; QF < KF; QF++) sF = BF[QF], uF = BF[QF + KF], iF = BF[QF + 2 * KF], bF = BF[QF + 3 * KF], AF(SF, sF, uF, iF, bF, (cF.height - IF) * KF * 3 + 3 * QF);
          IF--
        }
        return SF
      }(FF, cF)
    }

    function oF(FF, cF) {
      let IF = cF.height;
      const KF = cF.width;
      let sF, uF, iF, bF, oF, rF = cF.dataPosition;
      const GF = new ArrayBuffer(cF.width * cF.height * 4 * 3),
        kF = new Float32Array(GF);
      for (; IF > 0;) {
        for (oF = 0; oF < cF.width; oF++) sF = FF[rF++], uF = FF[rF++], iF = FF[rF++], bF = FF[rF++], AF(kF, sF, uF, iF, bF, (cF.height - IF) * KF * 3 + 3 * oF);
        IF--
      }
      return kF
    }
    sF.FACE_LEFT = [new KF.o(-1, -1, -1), new KF.o(1, -1, -1), new KF.o(-1, 1, -1), new KF.o(1, 1, -1)], sF.FACE_RIGHT = [new KF.o(1, -1, 1), new KF.o(-1, -1, 1), new KF.o(1, 1, 1), new KF.o(-1, 1, 1)], sF.FACE_FRONT = [new KF.o(1, -1, -1), new KF.o(1, -1, 1), new KF.o(1, 1, -1), new KF.o(1, 1, 1)], sF.FACE_BACK = [new KF.o(-1, -1, 1), new KF.o(-1, -1, -1), new KF.o(-1, 1, 1), new KF.o(-1, 1, -1)], sF.FACE_DOWN = [new KF.o(1, 1, -1), new KF.o(1, 1, 1), new KF.o(-1, 1, -1), new KF.o(-1, 1, 1)], sF.FACE_UP = [new KF.o(-1, -1, -1), new KF.o(-1, -1, 1), new KF.o(1, -1, -1), new KF.o(1, -1, 1)];
    class rF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(FF, cF, IF) {
        const KF = new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength),
          sF = iF(KF),
          AF = bF(KF, sF),
          uF = sF.width * sF.height,
          oF = new Float32Array(4 * uF);
        for (let iF = 0; iF < uF; iF += 1) oF[4 * iF] = AF[3 * iF], oF[4 * iF + 1] = AF[3 * iF + 1], oF[4 * iF + 2] = AF[3 * iF + 2], oF[4 * iF + 3] = 1;
        IF(sF.width, sF.height, cF.generateMipMaps, !1, (() => {
          const FF = cF.gY();
          cF.type = 1, cF.format = 5, cF._gammaSpace = !1, FF._uploadDataToTextureDirectly(cF, oF)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);