export const id = 667;
export const ids = [667];
export const modules = {
  56912: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      _TGATextureLoader: () => nU
    });
    var tU = FU(42047);

    function aU(UU) {
      let uU = 0;
      return {
        id_length: UU[uU++],
        colormap_type: UU[uU++],
        image_type: UU[uU++],
        colormap_index: UU[uU++] | UU[uU++] << 8,
        colormap_length: UU[uU++] | UU[uU++] << 8,
        colormap_size: UU[uU++],
        origin: [UU[uU++] | UU[uU++] << 8, UU[uU++] | UU[uU++] << 8],
        width: UU[uU++] | UU[uU++] << 8,
        height: UU[uU++] | UU[uU++] << 8,
        pixel_size: UU[uU++],
        flags: UU[17]
      }
    }

    function gU(UU, uU) {
      if (uU.length < 19) return void tU.c.Error("Unable to load TGA file - Not enough data to contain header");
      let FU = 18;
      const gU = aU(uU);
      if (gU.id_length + FU > uU.length) return void tU.c.Error("Unable to load TGA file - Not enough data");
      FU += gU.id_length;
      let nU, NU = !1,
        dU = !1,
        AU = !1;
      switch (gU.image_type) {
        case 9:
          NU = !0;
        case 1:
          dU = !0;
          break;
        case 10:
          NU = !0;
        case 2:
          break;
        case 11:
          NU = !0;
        case 3:
          AU = !0
      }
      const oU = gU.pixel_size >> 3,
        WU = gU.width * gU.height * oU;
      let KU, xU, LU, eU, bU, qU, CU;
      if (dU && (KU = uU.subarray(FU, FU += gU.colormap_length * (gU.colormap_size >> 3))), NU) {
        let UU, tU, aU;
        nU = new Uint8Array(WU);
        let gU = 0;
        const pU = new Uint8Array(oU);
        for (; FU < WU && gU < WU;)
          if (UU = uU[FU++], tU = 1 + (127 & UU), 128 & UU) {
            for (aU = 0; aU < oU; ++aU) pU[aU] = uU[FU++];
            for (aU = 0; aU < tU; ++aU) nU.set(pU, gU + aU * oU);
            gU += oU * tU
          } else {
            for (tU *= oU, aU = 0; aU < tU; ++aU) nU[gU + aU] = uU[FU++];
            gU += tU
          }
      } else nU = uU.subarray(FU, FU + (dU ? gU.width * gU.height : WU));
      switch ((48 & gU.flags) >> 4) {
        default:
        case 2:
          xU = 0, eU = 1, CU = gU.width, LU = 0, bU = 1, qU = gU.height;
          break;
        case 0:
          xU = 0, eU = 1, CU = gU.width, LU = gU.height - 1, bU = -1, qU = -1;
          break;
        case 3:
          xU = gU.width - 1, eU = -1, CU = -1, LU = 0, bU = 1, qU = gU.height;
          break;
        case 1:
          xU = gU.width - 1, eU = -1, CU = -1, LU = gU.height - 1, bU = -1, qU = -1
      }
      const vU = "_getImageData" + (AU ? "Grey" : "") + gU.pixel_size + "bits",
        iU = pU[vU](gU, KU, nU, LU, bU, qU, xU, eU, CU);
      UU.uL()._uploadDataToTextureDirectly(UU, iU)
    }
    const pU = {
      GetTGAHeader: aU,
      UploadContent: gU,
      _getImageData8bits: function(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        const dU = FU,
          AU = uU,
          oU = UU.width,
          WU = UU.height;
        let KU, xU, LU, eU = 0;
        const bU = new Uint8Array(oU * WU * 4);
        for (LU = tU; LU !== gU; LU += aU)
          for (xU = pU; xU !== NU; xU += nU, eU++) KU = dU[eU], bU[4 * (xU + oU * LU) + 3] = 255, bU[4 * (xU + oU * LU) + 2] = AU[3 * KU + 0], bU[4 * (xU + oU * LU) + 1] = AU[3 * KU + 1], bU[4 * (xU + oU * LU) + 0] = AU[3 * KU + 2];
        return bU
      },
      _getImageData16bits: function(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        const dU = FU,
          AU = UU.width,
          oU = UU.height;
        let WU, KU, xU, LU = 0;
        const eU = new Uint8Array(AU * oU * 4);
        for (xU = tU; xU !== gU; xU += aU)
          for (KU = pU; KU !== NU; KU += nU, LU += 2) {
            WU = dU[LU + 0] + (dU[LU + 1] << 8);
            const UU = 255 * ((31744 & WU) >> 10) / 31 | 0,
              uU = 255 * ((992 & WU) >> 5) / 31 | 0,
              FU = 255 * (31 & WU) / 31 | 0;
            eU[4 * (KU + AU * xU) + 0] = UU, eU[4 * (KU + AU * xU) + 1] = uU, eU[4 * (KU + AU * xU) + 2] = FU, eU[4 * (KU + AU * xU) + 3] = 32768 & WU ? 0 : 255
          }
        return eU
      },
      _getImageData24bits: function(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        const dU = FU,
          AU = UU.width,
          oU = UU.height;
        let WU, KU, xU = 0;
        const LU = new Uint8Array(AU * oU * 4);
        for (KU = tU; KU !== gU; KU += aU)
          for (WU = pU; WU !== NU; WU += nU, xU += 3) LU[4 * (WU + AU * KU) + 3] = 255, LU[4 * (WU + AU * KU) + 2] = dU[xU + 0], LU[4 * (WU + AU * KU) + 1] = dU[xU + 1], LU[4 * (WU + AU * KU) + 0] = dU[xU + 2];
        return LU
      },
      _getImageData32bits: function(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        const dU = FU,
          AU = UU.width,
          oU = UU.height;
        let WU, KU, xU = 0;
        const LU = new Uint8Array(AU * oU * 4);
        for (KU = tU; KU !== gU; KU += aU)
          for (WU = pU; WU !== NU; WU += nU, xU += 4) LU[4 * (WU + AU * KU) + 2] = dU[xU + 0], LU[4 * (WU + AU * KU) + 1] = dU[xU + 1], LU[4 * (WU + AU * KU) + 0] = dU[xU + 2], LU[4 * (WU + AU * KU) + 3] = dU[xU + 3];
        return LU
      },
      _getImageDataGrey8bits: function(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        const dU = FU,
          AU = UU.width,
          oU = UU.height;
        let WU, KU, xU, LU = 0;
        const eU = new Uint8Array(AU * oU * 4);
        for (xU = tU; xU !== gU; xU += aU)
          for (KU = pU; KU !== NU; KU += nU, LU++) WU = dU[LU], eU[4 * (KU + AU * xU) + 0] = WU, eU[4 * (KU + AU * xU) + 1] = WU, eU[4 * (KU + AU * xU) + 2] = WU, eU[4 * (KU + AU * xU) + 3] = 255;
        return eU
      },
      _getImageDataGrey16bits: function(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        const dU = FU,
          AU = UU.width,
          oU = UU.height;
        let WU, KU, xU = 0;
        const LU = new Uint8Array(AU * oU * 4);
        for (KU = tU; KU !== gU; KU += aU)
          for (WU = pU; WU !== NU; WU += nU, xU += 2) LU[4 * (WU + AU * KU) + 0] = dU[xU + 0], LU[4 * (WU + AU * KU) + 1] = dU[xU + 0], LU[4 * (WU + AU * KU) + 2] = dU[xU + 0], LU[4 * (WU + AU * KU) + 3] = dU[xU + 1];
        return LU
      }
    };
    class nU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(UU, uU, FU) {
        const tU = new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength),
          pU = aU(tU);
        FU(pU.width, pU.height, uU.generateMipMaps, !1, (() => {
          gU(uU, tU)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);