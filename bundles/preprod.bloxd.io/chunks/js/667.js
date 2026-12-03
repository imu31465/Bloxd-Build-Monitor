export const id = 667;
export const ids = [667];
export const modules = {
  56744: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      _TGATextureLoader: () => gI
    });
    var WI = sI(41907);

    function QI(II) {
      let RI = 0;
      return {
        id_length: II[RI++],
        colormap_type: II[RI++],
        image_type: II[RI++],
        colormap_index: II[RI++] | II[RI++] << 8,
        colormap_length: II[RI++] | II[RI++] << 8,
        colormap_size: II[RI++],
        origin: [II[RI++] | II[RI++] << 8, II[RI++] | II[RI++] << 8],
        width: II[RI++] | II[RI++] << 8,
        height: II[RI++] | II[RI++] << 8,
        pixel_size: II[RI++],
        flags: II[17]
      }
    }

    function TI(II, RI) {
      if (RI.length < 19) return void WI.c.Error("Unable to load TGA file - Not enough data to contain header");
      let sI = 18;
      const TI = QI(RI);
      if (TI.id_length + sI > RI.length) return void WI.c.Error("Unable to load TGA file - Not enough data");
      sI += TI.id_length;
      let gI, MI = !1,
        OI = !1,
        lI = !1;
      switch (TI.image_type) {
        case 9:
          MI = !0;
        case 1:
          OI = !0;
          break;
        case 10:
          MI = !0;
        case 2:
          break;
        case 11:
          MI = !0;
        case 3:
          lI = !0
      }
      const AI = TI.pixel_size >> 3,
        cI = TI.width * TI.height * AI;
      let zI, JI, qI, XI, wI, EI, kI;
      if (OI && (zI = RI.subarray(sI, sI += TI.colormap_length * (TI.colormap_size >> 3))), MI) {
        let II, WI, QI;
        gI = new Uint8Array(cI);
        let TI = 0;
        const eI = new Uint8Array(AI);
        for (; sI < cI && TI < cI;)
          if (II = RI[sI++], WI = 1 + (127 & II), 128 & II) {
            for (QI = 0; QI < AI; ++QI) eI[QI] = RI[sI++];
            for (QI = 0; QI < WI; ++QI) gI.set(eI, TI + QI * AI);
            TI += AI * WI
          } else {
            for (WI *= AI, QI = 0; QI < WI; ++QI) gI[TI + QI] = RI[sI++];
            TI += WI
          }
      } else gI = RI.subarray(sI, sI + (OI ? TI.width * TI.height : cI));
      switch ((48 & TI.flags) >> 4) {
        default:
        case 2:
          JI = 0, XI = 1, kI = TI.width, qI = 0, wI = 1, EI = TI.height;
          break;
        case 0:
          JI = 0, XI = 1, kI = TI.width, qI = TI.height - 1, wI = -1, EI = -1;
          break;
        case 3:
          JI = TI.width - 1, XI = -1, kI = -1, qI = 0, wI = 1, EI = TI.height;
          break;
        case 1:
          JI = TI.width - 1, XI = -1, kI = -1, qI = TI.height - 1, wI = -1, EI = -1
      }
      const bI = "_getImageData" + (lI ? "Grey" : "") + TI.pixel_size + "bits",
        xI = eI[bI](TI, zI, gI, qI, wI, EI, JI, XI, kI);
      II.iJ()._uploadDataToTextureDirectly(II, xI)
    }
    const eI = {
      GetTGAHeader: QI,
      UploadContent: TI,
      _getImageData8bits: function(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        const OI = sI,
          lI = RI,
          AI = II.width,
          cI = II.height;
        let zI, JI, qI, XI = 0;
        const wI = new Uint8Array(AI * cI * 4);
        for (qI = WI; qI !== TI; qI += QI)
          for (JI = eI; JI !== MI; JI += gI, XI++) zI = OI[XI], wI[4 * (JI + AI * qI) + 3] = 255, wI[4 * (JI + AI * qI) + 2] = lI[3 * zI + 0], wI[4 * (JI + AI * qI) + 1] = lI[3 * zI + 1], wI[4 * (JI + AI * qI) + 0] = lI[3 * zI + 2];
        return wI
      },
      _getImageData16bits: function(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        const OI = sI,
          lI = II.width,
          AI = II.height;
        let cI, zI, JI, qI = 0;
        const XI = new Uint8Array(lI * AI * 4);
        for (JI = WI; JI !== TI; JI += QI)
          for (zI = eI; zI !== MI; zI += gI, qI += 2) {
            cI = OI[qI + 0] + (OI[qI + 1] << 8);
            const II = 255 * ((31744 & cI) >> 10) / 31 | 0,
              RI = 255 * ((992 & cI) >> 5) / 31 | 0,
              sI = 255 * (31 & cI) / 31 | 0;
            XI[4 * (zI + lI * JI) + 0] = II, XI[4 * (zI + lI * JI) + 1] = RI, XI[4 * (zI + lI * JI) + 2] = sI, XI[4 * (zI + lI * JI) + 3] = 32768 & cI ? 0 : 255
          }
        return XI
      },
      _getImageData24bits: function(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        const OI = sI,
          lI = II.width,
          AI = II.height;
        let cI, zI, JI = 0;
        const qI = new Uint8Array(lI * AI * 4);
        for (zI = WI; zI !== TI; zI += QI)
          for (cI = eI; cI !== MI; cI += gI, JI += 3) qI[4 * (cI + lI * zI) + 3] = 255, qI[4 * (cI + lI * zI) + 2] = OI[JI + 0], qI[4 * (cI + lI * zI) + 1] = OI[JI + 1], qI[4 * (cI + lI * zI) + 0] = OI[JI + 2];
        return qI
      },
      _getImageData32bits: function(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        const OI = sI,
          lI = II.width,
          AI = II.height;
        let cI, zI, JI = 0;
        const qI = new Uint8Array(lI * AI * 4);
        for (zI = WI; zI !== TI; zI += QI)
          for (cI = eI; cI !== MI; cI += gI, JI += 4) qI[4 * (cI + lI * zI) + 2] = OI[JI + 0], qI[4 * (cI + lI * zI) + 1] = OI[JI + 1], qI[4 * (cI + lI * zI) + 0] = OI[JI + 2], qI[4 * (cI + lI * zI) + 3] = OI[JI + 3];
        return qI
      },
      _getImageDataGrey8bits: function(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        const OI = sI,
          lI = II.width,
          AI = II.height;
        let cI, zI, JI, qI = 0;
        const XI = new Uint8Array(lI * AI * 4);
        for (JI = WI; JI !== TI; JI += QI)
          for (zI = eI; zI !== MI; zI += gI, qI++) cI = OI[qI], XI[4 * (zI + lI * JI) + 0] = cI, XI[4 * (zI + lI * JI) + 1] = cI, XI[4 * (zI + lI * JI) + 2] = cI, XI[4 * (zI + lI * JI) + 3] = 255;
        return XI
      },
      _getImageDataGrey16bits: function(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        const OI = sI,
          lI = II.width,
          AI = II.height;
        let cI, zI, JI = 0;
        const qI = new Uint8Array(lI * AI * 4);
        for (zI = WI; zI !== TI; zI += QI)
          for (cI = eI; cI !== MI; cI += gI, JI += 2) qI[4 * (cI + lI * zI) + 0] = OI[JI + 0], qI[4 * (cI + lI * zI) + 1] = OI[JI + 0], qI[4 * (cI + lI * zI) + 2] = OI[JI + 0], qI[4 * (cI + lI * zI) + 3] = OI[JI + 1];
        return qI
      }
    };
    class gI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(II, RI, sI) {
        const WI = new Uint8Array(II.buffer, II.byteOffset, II.byteLength),
          eI = QI(WI);
        sI(eI.width, eI.height, RI.generateMipMaps, !1, (() => {
          TI(RI, WI)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);