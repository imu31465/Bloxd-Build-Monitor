export const id = 633;
export const ids = [633];
export const modules = {
  54456: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      _TGATextureLoader: () => PJ
    });
    var eJ = cJ(40256);

    function sJ(JJ) {
      let ZJ = 0;
      return {
        id_length: JJ[ZJ++],
        colormap_type: JJ[ZJ++],
        image_type: JJ[ZJ++],
        colormap_index: JJ[ZJ++] | JJ[ZJ++] << 8,
        colormap_length: JJ[ZJ++] | JJ[ZJ++] << 8,
        colormap_size: JJ[ZJ++],
        origin: [JJ[ZJ++] | JJ[ZJ++] << 8, JJ[ZJ++] | JJ[ZJ++] << 8],
        width: JJ[ZJ++] | JJ[ZJ++] << 8,
        height: JJ[ZJ++] | JJ[ZJ++] << 8,
        pixel_size: JJ[ZJ++],
        flags: JJ[17]
      }
    }

    function nJ(JJ, ZJ) {
      if (ZJ.length < 19) return void eJ.b.Error("Unable to load TGA file - Not enough data to contain header");
      let cJ = 18;
      const nJ = sJ(ZJ);
      if (nJ.id_length + cJ > ZJ.length) return void eJ.b.Error("Unable to load TGA file - Not enough data");
      cJ += nJ.id_length;
      let PJ, xJ = !1,
        FJ = !1,
        iJ = !1;
      switch (nJ.image_type) {
        case 9:
          xJ = !0;
        case 1:
          FJ = !0;
          break;
        case 10:
          xJ = !0;
        case 2:
          break;
        case 11:
          xJ = !0;
        case 3:
          iJ = !0
      }
      const hJ = nJ.pixel_size >> 3,
        SJ = nJ.width * nJ.height * hJ;
      let RJ, CJ, tJ, gJ, pJ, qJ, jJ;
      if (FJ && (RJ = ZJ.subarray(cJ, cJ += nJ.colormap_length * (nJ.colormap_size >> 3))), xJ) {
        let JJ, eJ, sJ;
        PJ = new Uint8Array(SJ);
        let nJ = 0;
        const WJ = new Uint8Array(hJ);
        for (; cJ < SJ && nJ < SJ;)
          if (JJ = ZJ[cJ++], eJ = 1 + (127 & JJ), 128 & JJ) {
            for (sJ = 0; sJ < hJ; ++sJ) WJ[sJ] = ZJ[cJ++];
            for (sJ = 0; sJ < eJ; ++sJ) PJ.set(WJ, nJ + sJ * hJ);
            nJ += hJ * eJ
          } else {
            for (eJ *= hJ, sJ = 0; sJ < eJ; ++sJ) PJ[nJ + sJ] = ZJ[cJ++];
            nJ += eJ
          }
      } else PJ = ZJ.subarray(cJ, cJ + (FJ ? nJ.width * nJ.height : SJ));
      switch ((48 & nJ.flags) >> 4) {
        default:
        case 2:
          CJ = 0, gJ = 1, jJ = nJ.width, tJ = 0, pJ = 1, qJ = nJ.height;
          break;
        case 0:
          CJ = 0, gJ = 1, jJ = nJ.width, tJ = nJ.height - 1, pJ = -1, qJ = -1;
          break;
        case 3:
          CJ = nJ.width - 1, gJ = -1, jJ = -1, tJ = 0, pJ = 1, qJ = nJ.height;
          break;
        case 1:
          CJ = nJ.width - 1, gJ = -1, jJ = -1, tJ = nJ.height - 1, pJ = -1, qJ = -1
      }
      const IJ = "_getImageData" + (iJ ? "Grey" : "") + nJ.pixel_size + "bits",
        wJ = WJ[IJ](nJ, RJ, PJ, tJ, pJ, qJ, CJ, gJ, jJ);
      JJ.TC()._uploadDataToTextureDirectly(JJ, wJ)
    }
    const WJ = {
      GetTGAHeader: sJ,
      UploadContent: nJ,
      _getImageData8bits: function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        const FJ = cJ,
          iJ = ZJ,
          hJ = JJ.width,
          SJ = JJ.height;
        let RJ, CJ, tJ, gJ = 0;
        const pJ = new Uint8Array(hJ * SJ * 4);
        for (tJ = eJ; tJ !== nJ; tJ += sJ)
          for (CJ = WJ; CJ !== xJ; CJ += PJ, gJ++) RJ = FJ[gJ], pJ[4 * (CJ + hJ * tJ) + 3] = 255, pJ[4 * (CJ + hJ * tJ) + 2] = iJ[3 * RJ + 0], pJ[4 * (CJ + hJ * tJ) + 1] = iJ[3 * RJ + 1], pJ[4 * (CJ + hJ * tJ) + 0] = iJ[3 * RJ + 2];
        return pJ
      },
      _getImageData16bits: function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        const FJ = cJ,
          iJ = JJ.width,
          hJ = JJ.height;
        let SJ, RJ, CJ, tJ = 0;
        const gJ = new Uint8Array(iJ * hJ * 4);
        for (CJ = eJ; CJ !== nJ; CJ += sJ)
          for (RJ = WJ; RJ !== xJ; RJ += PJ, tJ += 2) {
            SJ = FJ[tJ + 0] + (FJ[tJ + 1] << 8);
            const JJ = 255 * ((31744 & SJ) >> 10) / 31 | 0,
              ZJ = 255 * ((992 & SJ) >> 5) / 31 | 0,
              cJ = 255 * (31 & SJ) / 31 | 0;
            gJ[4 * (RJ + iJ * CJ) + 0] = JJ, gJ[4 * (RJ + iJ * CJ) + 1] = ZJ, gJ[4 * (RJ + iJ * CJ) + 2] = cJ, gJ[4 * (RJ + iJ * CJ) + 3] = 32768 & SJ ? 0 : 255
          }
        return gJ
      },
      _getImageData24bits: function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        const FJ = cJ,
          iJ = JJ.width,
          hJ = JJ.height;
        let SJ, RJ, CJ = 0;
        const tJ = new Uint8Array(iJ * hJ * 4);
        for (RJ = eJ; RJ !== nJ; RJ += sJ)
          for (SJ = WJ; SJ !== xJ; SJ += PJ, CJ += 3) tJ[4 * (SJ + iJ * RJ) + 3] = 255, tJ[4 * (SJ + iJ * RJ) + 2] = FJ[CJ + 0], tJ[4 * (SJ + iJ * RJ) + 1] = FJ[CJ + 1], tJ[4 * (SJ + iJ * RJ) + 0] = FJ[CJ + 2];
        return tJ
      },
      _getImageData32bits: function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        const FJ = cJ,
          iJ = JJ.width,
          hJ = JJ.height;
        let SJ, RJ, CJ = 0;
        const tJ = new Uint8Array(iJ * hJ * 4);
        for (RJ = eJ; RJ !== nJ; RJ += sJ)
          for (SJ = WJ; SJ !== xJ; SJ += PJ, CJ += 4) tJ[4 * (SJ + iJ * RJ) + 2] = FJ[CJ + 0], tJ[4 * (SJ + iJ * RJ) + 1] = FJ[CJ + 1], tJ[4 * (SJ + iJ * RJ) + 0] = FJ[CJ + 2], tJ[4 * (SJ + iJ * RJ) + 3] = FJ[CJ + 3];
        return tJ
      },
      _getImageDataGrey8bits: function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        const FJ = cJ,
          iJ = JJ.width,
          hJ = JJ.height;
        let SJ, RJ, CJ, tJ = 0;
        const gJ = new Uint8Array(iJ * hJ * 4);
        for (CJ = eJ; CJ !== nJ; CJ += sJ)
          for (RJ = WJ; RJ !== xJ; RJ += PJ, tJ++) SJ = FJ[tJ], gJ[4 * (RJ + iJ * CJ) + 0] = SJ, gJ[4 * (RJ + iJ * CJ) + 1] = SJ, gJ[4 * (RJ + iJ * CJ) + 2] = SJ, gJ[4 * (RJ + iJ * CJ) + 3] = 255;
        return gJ
      },
      _getImageDataGrey16bits: function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        const FJ = cJ,
          iJ = JJ.width,
          hJ = JJ.height;
        let SJ, RJ, CJ = 0;
        const tJ = new Uint8Array(iJ * hJ * 4);
        for (RJ = eJ; RJ !== nJ; RJ += sJ)
          for (SJ = WJ; SJ !== xJ; SJ += PJ, CJ += 2) tJ[4 * (SJ + iJ * RJ) + 0] = FJ[CJ + 0], tJ[4 * (SJ + iJ * RJ) + 1] = FJ[CJ + 0], tJ[4 * (SJ + iJ * RJ) + 2] = FJ[CJ + 0], tJ[4 * (SJ + iJ * RJ) + 3] = FJ[CJ + 1];
        return tJ
      }
    };
    class PJ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(JJ, ZJ, cJ) {
        const eJ = new Uint8Array(JJ.buffer, JJ.byteOffset, JJ.byteLength),
          WJ = sJ(eJ);
        cJ(WJ.width, WJ.height, ZJ.generateMipMaps, !1, (() => {
          nJ(ZJ, eJ)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);