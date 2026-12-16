export const id = 386;
export const ids = [386];
export const modules = {
  56764: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      _TGATextureLoader: () => gI
    });
    var pI = iI(43461);

    function rI(II) {
      let JI = 0;
      return {
        id_length: II[JI++],
        colormap_type: II[JI++],
        image_type: II[JI++],
        colormap_index: II[JI++] | II[JI++] << 8,
        colormap_length: II[JI++] | II[JI++] << 8,
        colormap_size: II[JI++],
        origin: [II[JI++] | II[JI++] << 8, II[JI++] | II[JI++] << 8],
        width: II[JI++] | II[JI++] << 8,
        height: II[JI++] | II[JI++] << 8,
        pixel_size: II[JI++],
        flags: II[17]
      }
    }

    function mI(II, JI) {
      if (JI.length < 19) return void pI.e.Error("Unable to load TGA file - Not enough data to contain header");
      let iI = 18;
      const mI = rI(JI);
      if (mI.id_length + iI > JI.length) return void pI.e.Error("Unable to load TGA file - Not enough data");
      iI += mI.id_length;
      let gI, wI = !1,
        MI = !1,
        uI = !1;
      switch (mI.image_type) {
        case 9:
          wI = !0;
        case 1:
          MI = !0;
          break;
        case 10:
          wI = !0;
        case 2:
          break;
        case 11:
          wI = !0;
        case 3:
          uI = !0
      }
      const xI = mI.pixel_size >> 3,
        kI = mI.width * mI.height * xI;
      let eI, PI, DI, LI, XI, HI, qI;
      if (MI && (eI = JI.subarray(iI, iI += mI.colormap_length * (mI.colormap_size >> 3))), wI) {
        let II, pI, rI;
        gI = new Uint8Array(kI);
        let mI = 0;
        const EI = new Uint8Array(xI);
        for (; iI < kI && mI < kI;)
          if (II = JI[iI++], pI = 1 + (127 & II), 128 & II) {
            for (rI = 0; rI < xI; ++rI) EI[rI] = JI[iI++];
            for (rI = 0; rI < pI; ++rI) gI.set(EI, mI + rI * xI);
            mI += xI * pI
          } else {
            for (pI *= xI, rI = 0; rI < pI; ++rI) gI[mI + rI] = JI[iI++];
            mI += pI
          }
      } else gI = JI.subarray(iI, iI + (MI ? mI.width * mI.height : kI));
      switch ((48 & mI.flags) >> 4) {
        default:
        case 2:
          PI = 0, LI = 1, qI = mI.width, DI = 0, XI = 1, HI = mI.height;
          break;
        case 0:
          PI = 0, LI = 1, qI = mI.width, DI = mI.height - 1, XI = -1, HI = -1;
          break;
        case 3:
          PI = mI.width - 1, LI = -1, qI = -1, DI = 0, XI = 1, HI = mI.height;
          break;
        case 1:
          PI = mI.width - 1, LI = -1, qI = -1, DI = mI.height - 1, XI = -1, HI = -1
      }
      const hI = "_getImageData" + (uI ? "Grey" : "") + mI.pixel_size + "bits",
        ZI = EI[hI](mI, eI, gI, DI, XI, HI, PI, LI, qI);
      II.DH()._uploadDataToTextureDirectly(II, ZI)
    }
    const EI = {
      GetTGAHeader: rI,
      UploadContent: mI,
      _getImageData8bits: function(II, JI, iI, pI, rI, mI, EI, gI, wI) {
        const MI = iI,
          uI = JI,
          xI = II.width,
          kI = II.height;
        let eI, PI, DI, LI = 0;
        const XI = new Uint8Array(xI * kI * 4);
        for (DI = pI; DI !== mI; DI += rI)
          for (PI = EI; PI !== wI; PI += gI, LI++) eI = MI[LI], XI[4 * (PI + xI * DI) + 3] = 255, XI[4 * (PI + xI * DI) + 2] = uI[3 * eI + 0], XI[4 * (PI + xI * DI) + 1] = uI[3 * eI + 1], XI[4 * (PI + xI * DI) + 0] = uI[3 * eI + 2];
        return XI
      },
      _getImageData16bits: function(II, JI, iI, pI, rI, mI, EI, gI, wI) {
        const MI = iI,
          uI = II.width,
          xI = II.height;
        let kI, eI, PI, DI = 0;
        const LI = new Uint8Array(uI * xI * 4);
        for (PI = pI; PI !== mI; PI += rI)
          for (eI = EI; eI !== wI; eI += gI, DI += 2) {
            kI = MI[DI + 0] + (MI[DI + 1] << 8);
            const II = 255 * ((31744 & kI) >> 10) / 31 | 0,
              JI = 255 * ((992 & kI) >> 5) / 31 | 0,
              iI = 255 * (31 & kI) / 31 | 0;
            LI[4 * (eI + uI * PI) + 0] = II, LI[4 * (eI + uI * PI) + 1] = JI, LI[4 * (eI + uI * PI) + 2] = iI, LI[4 * (eI + uI * PI) + 3] = 32768 & kI ? 0 : 255
          }
        return LI
      },
      _getImageData24bits: function(II, JI, iI, pI, rI, mI, EI, gI, wI) {
        const MI = iI,
          uI = II.width,
          xI = II.height;
        let kI, eI, PI = 0;
        const DI = new Uint8Array(uI * xI * 4);
        for (eI = pI; eI !== mI; eI += rI)
          for (kI = EI; kI !== wI; kI += gI, PI += 3) DI[4 * (kI + uI * eI) + 3] = 255, DI[4 * (kI + uI * eI) + 2] = MI[PI + 0], DI[4 * (kI + uI * eI) + 1] = MI[PI + 1], DI[4 * (kI + uI * eI) + 0] = MI[PI + 2];
        return DI
      },
      _getImageData32bits: function(II, JI, iI, pI, rI, mI, EI, gI, wI) {
        const MI = iI,
          uI = II.width,
          xI = II.height;
        let kI, eI, PI = 0;
        const DI = new Uint8Array(uI * xI * 4);
        for (eI = pI; eI !== mI; eI += rI)
          for (kI = EI; kI !== wI; kI += gI, PI += 4) DI[4 * (kI + uI * eI) + 2] = MI[PI + 0], DI[4 * (kI + uI * eI) + 1] = MI[PI + 1], DI[4 * (kI + uI * eI) + 0] = MI[PI + 2], DI[4 * (kI + uI * eI) + 3] = MI[PI + 3];
        return DI
      },
      _getImageDataGrey8bits: function(II, JI, iI, pI, rI, mI, EI, gI, wI) {
        const MI = iI,
          uI = II.width,
          xI = II.height;
        let kI, eI, PI, DI = 0;
        const LI = new Uint8Array(uI * xI * 4);
        for (PI = pI; PI !== mI; PI += rI)
          for (eI = EI; eI !== wI; eI += gI, DI++) kI = MI[DI], LI[4 * (eI + uI * PI) + 0] = kI, LI[4 * (eI + uI * PI) + 1] = kI, LI[4 * (eI + uI * PI) + 2] = kI, LI[4 * (eI + uI * PI) + 3] = 255;
        return LI
      },
      _getImageDataGrey16bits: function(II, JI, iI, pI, rI, mI, EI, gI, wI) {
        const MI = iI,
          uI = II.width,
          xI = II.height;
        let kI, eI, PI = 0;
        const DI = new Uint8Array(uI * xI * 4);
        for (eI = pI; eI !== mI; eI += rI)
          for (kI = EI; kI !== wI; kI += gI, PI += 2) DI[4 * (kI + uI * eI) + 0] = MI[PI + 0], DI[4 * (kI + uI * eI) + 1] = MI[PI + 0], DI[4 * (kI + uI * eI) + 2] = MI[PI + 0], DI[4 * (kI + uI * eI) + 3] = MI[PI + 1];
        return DI
      }
    };
    class gI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(II, JI, iI) {
        const pI = new Uint8Array(II.buffer, II.byteOffset, II.byteLength),
          EI = rI(pI);
        iI(EI.width, EI.height, JI.generateMipMaps, !1, (() => {
          mI(JI, pI)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);