export const id = 666;
export const ids = [666];
export const modules = {
  56682: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      _TGATextureLoader: () => iF
    });
    var KF = IF(41720);

    function sF(FF) {
      let cF = 0;
      return {
        id_length: FF[cF++],
        colormap_type: FF[cF++],
        image_type: FF[cF++],
        colormap_index: FF[cF++] | FF[cF++] << 8,
        colormap_length: FF[cF++] | FF[cF++] << 8,
        colormap_size: FF[cF++],
        origin: [FF[cF++] | FF[cF++] << 8, FF[cF++] | FF[cF++] << 8],
        width: FF[cF++] | FF[cF++] << 8,
        height: FF[cF++] | FF[cF++] << 8,
        pixel_size: FF[cF++],
        flags: FF[17]
      }
    }

    function AF(FF, cF) {
      if (cF.length < 19) return void KF.e.Error("Unable to load TGA file - Not enough data to contain header");
      let IF = 18;
      const AF = sF(cF);
      if (AF.id_length + IF > cF.length) return void KF.e.Error("Unable to load TGA file - Not enough data");
      IF += AF.id_length;
      let iF, bF = !1,
        oF = !1,
        rF = !1;
      switch (AF.image_type) {
        case 9:
          bF = !0;
        case 1:
          oF = !0;
          break;
        case 10:
          bF = !0;
        case 2:
          break;
        case 11:
          bF = !0;
        case 3:
          rF = !0
      }
      const GF = AF.pixel_size >> 3,
        kF = AF.width * AF.height * GF;
      let QF, YF, zF, BF, JF, SF, VF;
      if (oF && (QF = cF.subarray(IF, IF += AF.colormap_length * (AF.colormap_size >> 3))), bF) {
        let FF, KF, sF;
        iF = new Uint8Array(kF);
        let AF = 0;
        const uF = new Uint8Array(GF);
        for (; IF < kF && AF < kF;)
          if (FF = cF[IF++], KF = 1 + (127 & FF), 128 & FF) {
            for (sF = 0; sF < GF; ++sF) uF[sF] = cF[IF++];
            for (sF = 0; sF < KF; ++sF) iF.set(uF, AF + sF * GF);
            AF += GF * KF
          } else {
            for (KF *= GF, sF = 0; sF < KF; ++sF) iF[AF + sF] = cF[IF++];
            AF += KF
          }
      } else iF = cF.subarray(IF, IF + (oF ? AF.width * AF.height : kF));
      switch ((48 & AF.flags) >> 4) {
        default:
        case 2:
          YF = 0, BF = 1, VF = AF.width, zF = 0, JF = 1, SF = AF.height;
          break;
        case 0:
          YF = 0, BF = 1, VF = AF.width, zF = AF.height - 1, JF = -1, SF = -1;
          break;
        case 3:
          YF = AF.width - 1, BF = -1, VF = -1, zF = 0, JF = 1, SF = AF.height;
          break;
        case 1:
          YF = AF.width - 1, BF = -1, VF = -1, zF = AF.height - 1, JF = -1, SF = -1
      }
      const tF = "_getImageData" + (rF ? "Grey" : "") + AF.pixel_size + "bits",
        RF = uF[tF](AF, QF, iF, zF, JF, SF, YF, BF, VF);
      FF.gY()._uploadDataToTextureDirectly(FF, RF)
    }
    const uF = {
      GetTGAHeader: sF,
      UploadContent: AF,
      _getImageData8bits: function(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        const oF = IF,
          rF = cF,
          GF = FF.width,
          kF = FF.height;
        let QF, YF, zF, BF = 0;
        const JF = new Uint8Array(GF * kF * 4);
        for (zF = KF; zF !== AF; zF += sF)
          for (YF = uF; YF !== bF; YF += iF, BF++) QF = oF[BF], JF[4 * (YF + GF * zF) + 3] = 255, JF[4 * (YF + GF * zF) + 2] = rF[3 * QF + 0], JF[4 * (YF + GF * zF) + 1] = rF[3 * QF + 1], JF[4 * (YF + GF * zF) + 0] = rF[3 * QF + 2];
        return JF
      },
      _getImageData16bits: function(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        const oF = IF,
          rF = FF.width,
          GF = FF.height;
        let kF, QF, YF, zF = 0;
        const BF = new Uint8Array(rF * GF * 4);
        for (YF = KF; YF !== AF; YF += sF)
          for (QF = uF; QF !== bF; QF += iF, zF += 2) {
            kF = oF[zF + 0] + (oF[zF + 1] << 8);
            const FF = 255 * ((31744 & kF) >> 10) / 31 | 0,
              cF = 255 * ((992 & kF) >> 5) / 31 | 0,
              IF = 255 * (31 & kF) / 31 | 0;
            BF[4 * (QF + rF * YF) + 0] = FF, BF[4 * (QF + rF * YF) + 1] = cF, BF[4 * (QF + rF * YF) + 2] = IF, BF[4 * (QF + rF * YF) + 3] = 32768 & kF ? 0 : 255
          }
        return BF
      },
      _getImageData24bits: function(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        const oF = IF,
          rF = FF.width,
          GF = FF.height;
        let kF, QF, YF = 0;
        const zF = new Uint8Array(rF * GF * 4);
        for (QF = KF; QF !== AF; QF += sF)
          for (kF = uF; kF !== bF; kF += iF, YF += 3) zF[4 * (kF + rF * QF) + 3] = 255, zF[4 * (kF + rF * QF) + 2] = oF[YF + 0], zF[4 * (kF + rF * QF) + 1] = oF[YF + 1], zF[4 * (kF + rF * QF) + 0] = oF[YF + 2];
        return zF
      },
      _getImageData32bits: function(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        const oF = IF,
          rF = FF.width,
          GF = FF.height;
        let kF, QF, YF = 0;
        const zF = new Uint8Array(rF * GF * 4);
        for (QF = KF; QF !== AF; QF += sF)
          for (kF = uF; kF !== bF; kF += iF, YF += 4) zF[4 * (kF + rF * QF) + 2] = oF[YF + 0], zF[4 * (kF + rF * QF) + 1] = oF[YF + 1], zF[4 * (kF + rF * QF) + 0] = oF[YF + 2], zF[4 * (kF + rF * QF) + 3] = oF[YF + 3];
        return zF
      },
      _getImageDataGrey8bits: function(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        const oF = IF,
          rF = FF.width,
          GF = FF.height;
        let kF, QF, YF, zF = 0;
        const BF = new Uint8Array(rF * GF * 4);
        for (YF = KF; YF !== AF; YF += sF)
          for (QF = uF; QF !== bF; QF += iF, zF++) kF = oF[zF], BF[4 * (QF + rF * YF) + 0] = kF, BF[4 * (QF + rF * YF) + 1] = kF, BF[4 * (QF + rF * YF) + 2] = kF, BF[4 * (QF + rF * YF) + 3] = 255;
        return BF
      },
      _getImageDataGrey16bits: function(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        const oF = IF,
          rF = FF.width,
          GF = FF.height;
        let kF, QF, YF = 0;
        const zF = new Uint8Array(rF * GF * 4);
        for (QF = KF; QF !== AF; QF += sF)
          for (kF = uF; kF !== bF; kF += iF, YF += 2) zF[4 * (kF + rF * QF) + 0] = oF[YF + 0], zF[4 * (kF + rF * QF) + 1] = oF[YF + 0], zF[4 * (kF + rF * QF) + 2] = oF[YF + 0], zF[4 * (kF + rF * QF) + 3] = oF[YF + 1];
        return zF
      }
    };
    class iF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(FF, cF, IF) {
        const KF = new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength),
          uF = sF(KF);
        IF(uF.width, uF.height, cF.generateMipMaps, !1, (() => {
          AF(cF, KF)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);