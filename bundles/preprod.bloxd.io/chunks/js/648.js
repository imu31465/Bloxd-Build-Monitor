export const id = 648;
export const ids = [648];
export const modules = {
  55250: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      _TGATextureLoader: () => tF
    });
    var HF = pF(41093);

    function oF(FF) {
      let jF = 0;
      return {
        id_length: FF[jF++],
        colormap_type: FF[jF++],
        image_type: FF[jF++],
        colormap_index: FF[jF++] | FF[jF++] << 8,
        colormap_length: FF[jF++] | FF[jF++] << 8,
        colormap_size: FF[jF++],
        origin: [FF[jF++] | FF[jF++] << 8, FF[jF++] | FF[jF++] << 8],
        width: FF[jF++] | FF[jF++] << 8,
        height: FF[jF++] | FF[jF++] << 8,
        pixel_size: FF[jF++],
        flags: FF[17]
      }
    }

    function vF(FF, jF) {
      if (jF.length < 19) return void HF.e.Error("Unable to load TGA file - Not enough data to contain header");
      let pF = 18;
      const vF = oF(jF);
      if (vF.id_length + pF > jF.length) return void HF.e.Error("Unable to load TGA file - Not enough data");
      pF += vF.id_length;
      let tF, KF = !1,
        zF = !1,
        CF = !1;
      switch (vF.image_type) {
        case 9:
          KF = !0;
        case 1:
          zF = !0;
          break;
        case 10:
          KF = !0;
        case 2:
          break;
        case 11:
          KF = !0;
        case 3:
          CF = !0
      }
      const qF = vF.pixel_size >> 3,
        gF = vF.width * vF.height * qF;
      let iF, lF, sF, ZF, yF, JF, RF;
      if (zF && (iF = jF.subarray(pF, pF += vF.colormap_length * (vF.colormap_size >> 3))), KF) {
        let FF, HF, oF;
        tF = new Uint8Array(gF);
        let vF = 0;
        const WF = new Uint8Array(qF);
        for (; pF < gF && vF < gF;)
          if (FF = jF[pF++], HF = 1 + (127 & FF), 128 & FF) {
            for (oF = 0; oF < qF; ++oF) WF[oF] = jF[pF++];
            for (oF = 0; oF < HF; ++oF) tF.set(WF, vF + oF * qF);
            vF += qF * HF
          } else {
            for (HF *= qF, oF = 0; oF < HF; ++oF) tF[vF + oF] = jF[pF++];
            vF += HF
          }
      } else tF = jF.subarray(pF, pF + (zF ? vF.width * vF.height : gF));
      switch ((48 & vF.flags) >> 4) {
        default:
        case 2:
          lF = 0, ZF = 1, RF = vF.width, sF = 0, yF = 1, JF = vF.height;
          break;
        case 0:
          lF = 0, ZF = 1, RF = vF.width, sF = vF.height - 1, yF = -1, JF = -1;
          break;
        case 3:
          lF = vF.width - 1, ZF = -1, RF = -1, sF = 0, yF = 1, JF = vF.height;
          break;
        case 1:
          lF = vF.width - 1, ZF = -1, RF = -1, sF = vF.height - 1, yF = -1, JF = -1
      }
      const DF = "_getImageData" + (CF ? "Grey" : "") + vF.pixel_size + "bits",
        hF = WF[DF](vF, iF, tF, sF, yF, JF, lF, ZF, RF);
      FF.Gl()._uploadDataToTextureDirectly(FF, hF)
    }
    const WF = {
      GetTGAHeader: oF,
      UploadContent: vF,
      _getImageData8bits: function(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        const zF = pF,
          CF = jF,
          qF = FF.width,
          gF = FF.height;
        let iF, lF, sF, ZF = 0;
        const yF = new Uint8Array(qF * gF * 4);
        for (sF = HF; sF !== vF; sF += oF)
          for (lF = WF; lF !== KF; lF += tF, ZF++) iF = zF[ZF], yF[4 * (lF + qF * sF) + 3] = 255, yF[4 * (lF + qF * sF) + 2] = CF[3 * iF + 0], yF[4 * (lF + qF * sF) + 1] = CF[3 * iF + 1], yF[4 * (lF + qF * sF) + 0] = CF[3 * iF + 2];
        return yF
      },
      _getImageData16bits: function(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        const zF = pF,
          CF = FF.width,
          qF = FF.height;
        let gF, iF, lF, sF = 0;
        const ZF = new Uint8Array(CF * qF * 4);
        for (lF = HF; lF !== vF; lF += oF)
          for (iF = WF; iF !== KF; iF += tF, sF += 2) {
            gF = zF[sF + 0] + (zF[sF + 1] << 8);
            const FF = 255 * ((31744 & gF) >> 10) / 31 | 0,
              jF = 255 * ((992 & gF) >> 5) / 31 | 0,
              pF = 255 * (31 & gF) / 31 | 0;
            ZF[4 * (iF + CF * lF) + 0] = FF, ZF[4 * (iF + CF * lF) + 1] = jF, ZF[4 * (iF + CF * lF) + 2] = pF, ZF[4 * (iF + CF * lF) + 3] = 32768 & gF ? 0 : 255
          }
        return ZF
      },
      _getImageData24bits: function(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        const zF = pF,
          CF = FF.width,
          qF = FF.height;
        let gF, iF, lF = 0;
        const sF = new Uint8Array(CF * qF * 4);
        for (iF = HF; iF !== vF; iF += oF)
          for (gF = WF; gF !== KF; gF += tF, lF += 3) sF[4 * (gF + CF * iF) + 3] = 255, sF[4 * (gF + CF * iF) + 2] = zF[lF + 0], sF[4 * (gF + CF * iF) + 1] = zF[lF + 1], sF[4 * (gF + CF * iF) + 0] = zF[lF + 2];
        return sF
      },
      _getImageData32bits: function(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        const zF = pF,
          CF = FF.width,
          qF = FF.height;
        let gF, iF, lF = 0;
        const sF = new Uint8Array(CF * qF * 4);
        for (iF = HF; iF !== vF; iF += oF)
          for (gF = WF; gF !== KF; gF += tF, lF += 4) sF[4 * (gF + CF * iF) + 2] = zF[lF + 0], sF[4 * (gF + CF * iF) + 1] = zF[lF + 1], sF[4 * (gF + CF * iF) + 0] = zF[lF + 2], sF[4 * (gF + CF * iF) + 3] = zF[lF + 3];
        return sF
      },
      _getImageDataGrey8bits: function(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        const zF = pF,
          CF = FF.width,
          qF = FF.height;
        let gF, iF, lF, sF = 0;
        const ZF = new Uint8Array(CF * qF * 4);
        for (lF = HF; lF !== vF; lF += oF)
          for (iF = WF; iF !== KF; iF += tF, sF++) gF = zF[sF], ZF[4 * (iF + CF * lF) + 0] = gF, ZF[4 * (iF + CF * lF) + 1] = gF, ZF[4 * (iF + CF * lF) + 2] = gF, ZF[4 * (iF + CF * lF) + 3] = 255;
        return ZF
      },
      _getImageDataGrey16bits: function(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        const zF = pF,
          CF = FF.width,
          qF = FF.height;
        let gF, iF, lF = 0;
        const sF = new Uint8Array(CF * qF * 4);
        for (iF = HF; iF !== vF; iF += oF)
          for (gF = WF; gF !== KF; gF += tF, lF += 2) sF[4 * (gF + CF * iF) + 0] = zF[lF + 0], sF[4 * (gF + CF * iF) + 1] = zF[lF + 0], sF[4 * (gF + CF * iF) + 2] = zF[lF + 0], sF[4 * (gF + CF * iF) + 3] = zF[lF + 1];
        return sF
      }
    };
    class tF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(FF, jF, pF) {
        const HF = new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength),
          WF = oF(HF);
        pF(WF.width, WF.height, jF.generateMipMaps, !1, (() => {
          vF(jF, HF)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);