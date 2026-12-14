export const id = 353;
export const ids = [353];
export const modules = {
  53972: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      _TGATextureLoader: () => YT
    });
    var dT = NT(41165);

    function yT(TT) {
      let wT = 0;
      return {
        id_length: TT[wT++],
        colormap_type: TT[wT++],
        image_type: TT[wT++],
        colormap_index: TT[wT++] | TT[wT++] << 8,
        colormap_length: TT[wT++] | TT[wT++] << 8,
        colormap_size: TT[wT++],
        origin: [TT[wT++] | TT[wT++] << 8, TT[wT++] | TT[wT++] << 8],
        width: TT[wT++] | TT[wT++] << 8,
        height: TT[wT++] | TT[wT++] << 8,
        pixel_size: TT[wT++],
        flags: TT[17]
      }
    }

    function rT(TT, wT) {
      if (wT.length < 19) return void dT.b.Error("Unable to load TGA file - Not enough data to contain header");
      let NT = 18;
      const rT = yT(wT);
      if (rT.id_length + NT > wT.length) return void dT.b.Error("Unable to load TGA file - Not enough data");
      NT += rT.id_length;
      let YT, GT = !1,
        oT = !1,
        VT = !1;
      switch (rT.image_type) {
        case 9:
          GT = !0;
        case 1:
          oT = !0;
          break;
        case 10:
          GT = !0;
        case 2:
          break;
        case 11:
          GT = !0;
        case 3:
          VT = !0
      }
      const hT = rT.pixel_size >> 3,
        mT = rT.width * rT.height * hT;
      let WT, BT, FT, RT, ST, AT, DT;
      if (oT && (WT = wT.subarray(NT, NT += rT.colormap_length * (rT.colormap_size >> 3))), GT) {
        let TT, dT, yT;
        YT = new Uint8Array(mT);
        let rT = 0;
        const xT = new Uint8Array(hT);
        for (; NT < mT && rT < mT;)
          if (TT = wT[NT++], dT = 1 + (127 & TT), 128 & TT) {
            for (yT = 0; yT < hT; ++yT) xT[yT] = wT[NT++];
            for (yT = 0; yT < dT; ++yT) YT.set(xT, rT + yT * hT);
            rT += hT * dT
          } else {
            for (dT *= hT, yT = 0; yT < dT; ++yT) YT[rT + yT] = wT[NT++];
            rT += dT
          }
      } else YT = wT.subarray(NT, NT + (oT ? rT.width * rT.height : mT));
      switch ((48 & rT.flags) >> 4) {
        default:
        case 2:
          BT = 0, RT = 1, DT = rT.width, FT = 0, ST = 1, AT = rT.height;
          break;
        case 0:
          BT = 0, RT = 1, DT = rT.width, FT = rT.height - 1, ST = -1, AT = -1;
          break;
        case 3:
          BT = rT.width - 1, RT = -1, DT = -1, FT = 0, ST = 1, AT = rT.height;
          break;
        case 1:
          BT = rT.width - 1, RT = -1, DT = -1, FT = rT.height - 1, ST = -1, AT = -1
      }
      const MT = "_getImageData" + (VT ? "Grey" : "") + rT.pixel_size + "bits",
        uT = xT[MT](rT, WT, YT, FT, ST, AT, BT, RT, DT);
      TT.bS()._uploadDataToTextureDirectly(TT, uT)
    }
    const xT = {
      GetTGAHeader: yT,
      UploadContent: rT,
      _getImageData8bits: function(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
        const oT = NT,
          VT = wT,
          hT = TT.width,
          mT = TT.height;
        let WT, BT, FT, RT = 0;
        const ST = new Uint8Array(hT * mT * 4);
        for (FT = dT; FT !== rT; FT += yT)
          for (BT = xT; BT !== GT; BT += YT, RT++) WT = oT[RT], ST[4 * (BT + hT * FT) + 3] = 255, ST[4 * (BT + hT * FT) + 2] = VT[3 * WT + 0], ST[4 * (BT + hT * FT) + 1] = VT[3 * WT + 1], ST[4 * (BT + hT * FT) + 0] = VT[3 * WT + 2];
        return ST
      },
      _getImageData16bits: function(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
        const oT = NT,
          VT = TT.width,
          hT = TT.height;
        let mT, WT, BT, FT = 0;
        const RT = new Uint8Array(VT * hT * 4);
        for (BT = dT; BT !== rT; BT += yT)
          for (WT = xT; WT !== GT; WT += YT, FT += 2) {
            mT = oT[FT + 0] + (oT[FT + 1] << 8);
            const TT = 255 * ((31744 & mT) >> 10) / 31 | 0,
              wT = 255 * ((992 & mT) >> 5) / 31 | 0,
              NT = 255 * (31 & mT) / 31 | 0;
            RT[4 * (WT + VT * BT) + 0] = TT, RT[4 * (WT + VT * BT) + 1] = wT, RT[4 * (WT + VT * BT) + 2] = NT, RT[4 * (WT + VT * BT) + 3] = 32768 & mT ? 0 : 255
          }
        return RT
      },
      _getImageData24bits: function(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
        const oT = NT,
          VT = TT.width,
          hT = TT.height;
        let mT, WT, BT = 0;
        const FT = new Uint8Array(VT * hT * 4);
        for (WT = dT; WT !== rT; WT += yT)
          for (mT = xT; mT !== GT; mT += YT, BT += 3) FT[4 * (mT + VT * WT) + 3] = 255, FT[4 * (mT + VT * WT) + 2] = oT[BT + 0], FT[4 * (mT + VT * WT) + 1] = oT[BT + 1], FT[4 * (mT + VT * WT) + 0] = oT[BT + 2];
        return FT
      },
      _getImageData32bits: function(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
        const oT = NT,
          VT = TT.width,
          hT = TT.height;
        let mT, WT, BT = 0;
        const FT = new Uint8Array(VT * hT * 4);
        for (WT = dT; WT !== rT; WT += yT)
          for (mT = xT; mT !== GT; mT += YT, BT += 4) FT[4 * (mT + VT * WT) + 2] = oT[BT + 0], FT[4 * (mT + VT * WT) + 1] = oT[BT + 1], FT[4 * (mT + VT * WT) + 0] = oT[BT + 2], FT[4 * (mT + VT * WT) + 3] = oT[BT + 3];
        return FT
      },
      _getImageDataGrey8bits: function(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
        const oT = NT,
          VT = TT.width,
          hT = TT.height;
        let mT, WT, BT, FT = 0;
        const RT = new Uint8Array(VT * hT * 4);
        for (BT = dT; BT !== rT; BT += yT)
          for (WT = xT; WT !== GT; WT += YT, FT++) mT = oT[FT], RT[4 * (WT + VT * BT) + 0] = mT, RT[4 * (WT + VT * BT) + 1] = mT, RT[4 * (WT + VT * BT) + 2] = mT, RT[4 * (WT + VT * BT) + 3] = 255;
        return RT
      },
      _getImageDataGrey16bits: function(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
        const oT = NT,
          VT = TT.width,
          hT = TT.height;
        let mT, WT, BT = 0;
        const FT = new Uint8Array(VT * hT * 4);
        for (WT = dT; WT !== rT; WT += yT)
          for (mT = xT; mT !== GT; mT += YT, BT += 2) FT[4 * (mT + VT * WT) + 0] = oT[BT + 0], FT[4 * (mT + VT * WT) + 1] = oT[BT + 0], FT[4 * (mT + VT * WT) + 2] = oT[BT + 0], FT[4 * (mT + VT * WT) + 3] = oT[BT + 1];
        return FT
      }
    };
    class YT {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(TT, wT, NT) {
        const dT = new Uint8Array(TT.buffer, TT.byteOffset, TT.byteLength),
          xT = yT(dT);
        NT(xT.width, xT.height, wT.generateMipMaps, !1, (() => {
          rT(wT, dT)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);