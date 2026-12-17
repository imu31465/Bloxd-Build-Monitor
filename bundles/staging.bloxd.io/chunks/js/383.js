export const id = 383;
export const ids = [383];
export const modules = {
  56344: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      _TGATextureLoader: () => KU
    });
    var nU = eU(43397);

    function FU(UU) {
      let jU = 0;
      return {
        id_length: UU[jU++],
        colormap_type: UU[jU++],
        image_type: UU[jU++],
        colormap_index: UU[jU++] | UU[jU++] << 8,
        colormap_length: UU[jU++] | UU[jU++] << 8,
        colormap_size: UU[jU++],
        origin: [UU[jU++] | UU[jU++] << 8, UU[jU++] | UU[jU++] << 8],
        width: UU[jU++] | UU[jU++] << 8,
        height: UU[jU++] | UU[jU++] << 8,
        pixel_size: UU[jU++],
        flags: UU[17]
      }
    }

    function OU(UU, jU) {
      if (jU.length < 19) return void nU.d.Error("Unable to load TGA file - Not enough data to contain header");
      let eU = 18;
      const OU = FU(jU);
      if (OU.id_length + eU > jU.length) return void nU.d.Error("Unable to load TGA file - Not enough data");
      eU += OU.id_length;
      let KU, TU = !1,
        wU = !1,
        qU = !1;
      switch (OU.image_type) {
        case 9:
          TU = !0;
        case 1:
          wU = !0;
          break;
        case 10:
          TU = !0;
        case 2:
          break;
        case 11:
          TU = !0;
        case 3:
          qU = !0
      }
      const uU = OU.pixel_size >> 3,
        AU = OU.width * OU.height * uU;
      let lU, JU, WU, aU, zU, fU, tU;
      if (wU && (lU = jU.subarray(eU, eU += OU.colormap_length * (OU.colormap_size >> 3))), TU) {
        let UU, nU, FU;
        KU = new Uint8Array(AU);
        let OU = 0;
        const pU = new Uint8Array(uU);
        for (; eU < AU && OU < AU;)
          if (UU = jU[eU++], nU = 1 + (127 & UU), 128 & UU) {
            for (FU = 0; FU < uU; ++FU) pU[FU] = jU[eU++];
            for (FU = 0; FU < nU; ++FU) KU.set(pU, OU + FU * uU);
            OU += uU * nU
          } else {
            for (nU *= uU, FU = 0; FU < nU; ++FU) KU[OU + FU] = jU[eU++];
            OU += nU
          }
      } else KU = jU.subarray(eU, eU + (wU ? OU.width * OU.height : AU));
      switch ((48 & OU.flags) >> 4) {
        default:
        case 2:
          JU = 0, aU = 1, tU = OU.width, WU = 0, zU = 1, fU = OU.height;
          break;
        case 0:
          JU = 0, aU = 1, tU = OU.width, WU = OU.height - 1, zU = -1, fU = -1;
          break;
        case 3:
          JU = OU.width - 1, aU = -1, tU = -1, WU = 0, zU = 1, fU = OU.height;
          break;
        case 1:
          JU = OU.width - 1, aU = -1, tU = -1, WU = OU.height - 1, zU = -1, fU = -1
      }
      const HU = "_getImageData" + (qU ? "Grey" : "") + OU.pixel_size + "bits",
        DU = pU[HU](OU, lU, KU, WU, zU, fU, JU, aU, tU);
      UU.ZH()._uploadDataToTextureDirectly(UU, DU)
    }
    const pU = {
      GetTGAHeader: FU,
      UploadContent: OU,
      _getImageData8bits: function(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
        const wU = eU,
          qU = jU,
          uU = UU.width,
          AU = UU.height;
        let lU, JU, WU, aU = 0;
        const zU = new Uint8Array(uU * AU * 4);
        for (WU = nU; WU !== OU; WU += FU)
          for (JU = pU; JU !== TU; JU += KU, aU++) lU = wU[aU], zU[4 * (JU + uU * WU) + 3] = 255, zU[4 * (JU + uU * WU) + 2] = qU[3 * lU + 0], zU[4 * (JU + uU * WU) + 1] = qU[3 * lU + 1], zU[4 * (JU + uU * WU) + 0] = qU[3 * lU + 2];
        return zU
      },
      _getImageData16bits: function(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
        const wU = eU,
          qU = UU.width,
          uU = UU.height;
        let AU, lU, JU, WU = 0;
        const aU = new Uint8Array(qU * uU * 4);
        for (JU = nU; JU !== OU; JU += FU)
          for (lU = pU; lU !== TU; lU += KU, WU += 2) {
            AU = wU[WU + 0] + (wU[WU + 1] << 8);
            const UU = 255 * ((31744 & AU) >> 10) / 31 | 0,
              jU = 255 * ((992 & AU) >> 5) / 31 | 0,
              eU = 255 * (31 & AU) / 31 | 0;
            aU[4 * (lU + qU * JU) + 0] = UU, aU[4 * (lU + qU * JU) + 1] = jU, aU[4 * (lU + qU * JU) + 2] = eU, aU[4 * (lU + qU * JU) + 3] = 32768 & AU ? 0 : 255
          }
        return aU
      },
      _getImageData24bits: function(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
        const wU = eU,
          qU = UU.width,
          uU = UU.height;
        let AU, lU, JU = 0;
        const WU = new Uint8Array(qU * uU * 4);
        for (lU = nU; lU !== OU; lU += FU)
          for (AU = pU; AU !== TU; AU += KU, JU += 3) WU[4 * (AU + qU * lU) + 3] = 255, WU[4 * (AU + qU * lU) + 2] = wU[JU + 0], WU[4 * (AU + qU * lU) + 1] = wU[JU + 1], WU[4 * (AU + qU * lU) + 0] = wU[JU + 2];
        return WU
      },
      _getImageData32bits: function(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
        const wU = eU,
          qU = UU.width,
          uU = UU.height;
        let AU, lU, JU = 0;
        const WU = new Uint8Array(qU * uU * 4);
        for (lU = nU; lU !== OU; lU += FU)
          for (AU = pU; AU !== TU; AU += KU, JU += 4) WU[4 * (AU + qU * lU) + 2] = wU[JU + 0], WU[4 * (AU + qU * lU) + 1] = wU[JU + 1], WU[4 * (AU + qU * lU) + 0] = wU[JU + 2], WU[4 * (AU + qU * lU) + 3] = wU[JU + 3];
        return WU
      },
      _getImageDataGrey8bits: function(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
        const wU = eU,
          qU = UU.width,
          uU = UU.height;
        let AU, lU, JU, WU = 0;
        const aU = new Uint8Array(qU * uU * 4);
        for (JU = nU; JU !== OU; JU += FU)
          for (lU = pU; lU !== TU; lU += KU, WU++) AU = wU[WU], aU[4 * (lU + qU * JU) + 0] = AU, aU[4 * (lU + qU * JU) + 1] = AU, aU[4 * (lU + qU * JU) + 2] = AU, aU[4 * (lU + qU * JU) + 3] = 255;
        return aU
      },
      _getImageDataGrey16bits: function(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
        const wU = eU,
          qU = UU.width,
          uU = UU.height;
        let AU, lU, JU = 0;
        const WU = new Uint8Array(qU * uU * 4);
        for (lU = nU; lU !== OU; lU += FU)
          for (AU = pU; AU !== TU; AU += KU, JU += 2) WU[4 * (AU + qU * lU) + 0] = wU[JU + 0], WU[4 * (AU + qU * lU) + 1] = wU[JU + 0], WU[4 * (AU + qU * lU) + 2] = wU[JU + 0], WU[4 * (AU + qU * lU) + 3] = wU[JU + 1];
        return WU
      }
    };
    class KU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(UU, jU, eU) {
        const nU = new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength),
          pU = FU(nU);
        eU(pU.width, pU.height, jU.generateMipMaps, !1, (() => {
          OU(jU, nU)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);