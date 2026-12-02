export const id = 650;
export const ids = [650];
export const modules = {
  55612: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      _TGATextureLoader: () => SV
    });
    var tV = PV(41666);

    function pV(VV) {
      let XV = 0;
      return {
        id_length: VV[XV++],
        colormap_type: VV[XV++],
        image_type: VV[XV++],
        colormap_index: VV[XV++] | VV[XV++] << 8,
        colormap_length: VV[XV++] | VV[XV++] << 8,
        colormap_size: VV[XV++],
        origin: [VV[XV++] | VV[XV++] << 8, VV[XV++] | VV[XV++] << 8],
        width: VV[XV++] | VV[XV++] << 8,
        height: VV[XV++] | VV[XV++] << 8,
        pixel_size: VV[XV++],
        flags: VV[17]
      }
    }

    function fV(VV, XV) {
      if (XV.length < 19) return void tV.d.Error("Unable to load TGA file - Not enough data to contain header");
      let PV = 18;
      const fV = pV(XV);
      if (fV.id_length + PV > XV.length) return void tV.d.Error("Unable to load TGA file - Not enough data");
      PV += fV.id_length;
      let SV, gV = !1,
        jV = !1,
        ZV = !1;
      switch (fV.image_type) {
        case 9:
          gV = !0;
        case 1:
          jV = !0;
          break;
        case 10:
          gV = !0;
        case 2:
          break;
        case 11:
          gV = !0;
        case 3:
          ZV = !0
      }
      const cV = fV.pixel_size >> 3,
        bV = fV.width * fV.height * cV;
      let kV, LV, TV, wV, nV, eV, sV;
      if (jV && (kV = XV.subarray(PV, PV += fV.colormap_length * (fV.colormap_size >> 3))), gV) {
        let VV, tV, pV;
        SV = new Uint8Array(bV);
        let fV = 0;
        const IV = new Uint8Array(cV);
        for (; PV < bV && fV < bV;)
          if (VV = XV[PV++], tV = 1 + (127 & VV), 128 & VV) {
            for (pV = 0; pV < cV; ++pV) IV[pV] = XV[PV++];
            for (pV = 0; pV < tV; ++pV) SV.set(IV, fV + pV * cV);
            fV += cV * tV
          } else {
            for (tV *= cV, pV = 0; pV < tV; ++pV) SV[fV + pV] = XV[PV++];
            fV += tV
          }
      } else SV = XV.subarray(PV, PV + (jV ? fV.width * fV.height : bV));
      switch ((48 & fV.flags) >> 4) {
        default:
        case 2:
          LV = 0, wV = 1, sV = fV.width, TV = 0, nV = 1, eV = fV.height;
          break;
        case 0:
          LV = 0, wV = 1, sV = fV.width, TV = fV.height - 1, nV = -1, eV = -1;
          break;
        case 3:
          LV = fV.width - 1, wV = -1, sV = -1, TV = 0, nV = 1, eV = fV.height;
          break;
        case 1:
          LV = fV.width - 1, wV = -1, sV = -1, TV = fV.height - 1, nV = -1, eV = -1
      }
      const YV = "_getImageData" + (ZV ? "Grey" : "") + fV.pixel_size + "bits",
        UV = IV[YV](fV, kV, SV, TV, nV, eV, LV, wV, sV);
      VV.QL()._uploadDataToTextureDirectly(VV, UV)
    }
    const IV = {
      GetTGAHeader: pV,
      UploadContent: fV,
      _getImageData8bits: function(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        const jV = PV,
          ZV = XV,
          cV = VV.width,
          bV = VV.height;
        let kV, LV, TV, wV = 0;
        const nV = new Uint8Array(cV * bV * 4);
        for (TV = tV; TV !== fV; TV += pV)
          for (LV = IV; LV !== gV; LV += SV, wV++) kV = jV[wV], nV[4 * (LV + cV * TV) + 3] = 255, nV[4 * (LV + cV * TV) + 2] = ZV[3 * kV + 0], nV[4 * (LV + cV * TV) + 1] = ZV[3 * kV + 1], nV[4 * (LV + cV * TV) + 0] = ZV[3 * kV + 2];
        return nV
      },
      _getImageData16bits: function(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        const jV = PV,
          ZV = VV.width,
          cV = VV.height;
        let bV, kV, LV, TV = 0;
        const wV = new Uint8Array(ZV * cV * 4);
        for (LV = tV; LV !== fV; LV += pV)
          for (kV = IV; kV !== gV; kV += SV, TV += 2) {
            bV = jV[TV + 0] + (jV[TV + 1] << 8);
            const VV = 255 * ((31744 & bV) >> 10) / 31 | 0,
              XV = 255 * ((992 & bV) >> 5) / 31 | 0,
              PV = 255 * (31 & bV) / 31 | 0;
            wV[4 * (kV + ZV * LV) + 0] = VV, wV[4 * (kV + ZV * LV) + 1] = XV, wV[4 * (kV + ZV * LV) + 2] = PV, wV[4 * (kV + ZV * LV) + 3] = 32768 & bV ? 0 : 255
          }
        return wV
      },
      _getImageData24bits: function(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        const jV = PV,
          ZV = VV.width,
          cV = VV.height;
        let bV, kV, LV = 0;
        const TV = new Uint8Array(ZV * cV * 4);
        for (kV = tV; kV !== fV; kV += pV)
          for (bV = IV; bV !== gV; bV += SV, LV += 3) TV[4 * (bV + ZV * kV) + 3] = 255, TV[4 * (bV + ZV * kV) + 2] = jV[LV + 0], TV[4 * (bV + ZV * kV) + 1] = jV[LV + 1], TV[4 * (bV + ZV * kV) + 0] = jV[LV + 2];
        return TV
      },
      _getImageData32bits: function(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        const jV = PV,
          ZV = VV.width,
          cV = VV.height;
        let bV, kV, LV = 0;
        const TV = new Uint8Array(ZV * cV * 4);
        for (kV = tV; kV !== fV; kV += pV)
          for (bV = IV; bV !== gV; bV += SV, LV += 4) TV[4 * (bV + ZV * kV) + 2] = jV[LV + 0], TV[4 * (bV + ZV * kV) + 1] = jV[LV + 1], TV[4 * (bV + ZV * kV) + 0] = jV[LV + 2], TV[4 * (bV + ZV * kV) + 3] = jV[LV + 3];
        return TV
      },
      _getImageDataGrey8bits: function(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        const jV = PV,
          ZV = VV.width,
          cV = VV.height;
        let bV, kV, LV, TV = 0;
        const wV = new Uint8Array(ZV * cV * 4);
        for (LV = tV; LV !== fV; LV += pV)
          for (kV = IV; kV !== gV; kV += SV, TV++) bV = jV[TV], wV[4 * (kV + ZV * LV) + 0] = bV, wV[4 * (kV + ZV * LV) + 1] = bV, wV[4 * (kV + ZV * LV) + 2] = bV, wV[4 * (kV + ZV * LV) + 3] = 255;
        return wV
      },
      _getImageDataGrey16bits: function(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        const jV = PV,
          ZV = VV.width,
          cV = VV.height;
        let bV, kV, LV = 0;
        const TV = new Uint8Array(ZV * cV * 4);
        for (kV = tV; kV !== fV; kV += pV)
          for (bV = IV; bV !== gV; bV += SV, LV += 2) TV[4 * (bV + ZV * kV) + 0] = jV[LV + 0], TV[4 * (bV + ZV * kV) + 1] = jV[LV + 0], TV[4 * (bV + ZV * kV) + 2] = jV[LV + 0], TV[4 * (bV + ZV * kV) + 3] = jV[LV + 1];
        return TV
      }
    };
    class SV {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(VV, XV, PV) {
        const tV = new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength),
          IV = pV(tV);
        PV(IV.width, IV.height, XV.generateMipMaps, !1, (() => {
          fV(XV, tV)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);