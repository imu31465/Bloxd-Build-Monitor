export const id = 638;
export const ids = [638];
export const modules = {
  54734: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      _TGATextureLoader: () => KC
    });
    var oC = lC(40814);

    function aC(CC) {
      let DC = 0;
      return {
        id_length: CC[DC++],
        colormap_type: CC[DC++],
        image_type: CC[DC++],
        colormap_index: CC[DC++] | CC[DC++] << 8,
        colormap_length: CC[DC++] | CC[DC++] << 8,
        colormap_size: CC[DC++],
        origin: [CC[DC++] | CC[DC++] << 8, CC[DC++] | CC[DC++] << 8],
        width: CC[DC++] | CC[DC++] << 8,
        height: CC[DC++] | CC[DC++] << 8,
        pixel_size: CC[DC++],
        flags: CC[17]
      }
    }

    function PC(CC, DC) {
      if (DC.length < 19) return void oC.c.Error("Unable to load TGA file - Not enough data to contain header");
      let lC = 18;
      const PC = aC(DC);
      if (PC.id_length + lC > DC.length) return void oC.c.Error("Unable to load TGA file - Not enough data");
      lC += PC.id_length;
      let KC, LC = !1,
        vC = !1,
        bC = !1;
      switch (PC.image_type) {
        case 9:
          LC = !0;
        case 1:
          vC = !0;
          break;
        case 10:
          LC = !0;
        case 2:
          break;
        case 11:
          LC = !0;
        case 3:
          bC = !0
      }
      const cC = PC.pixel_size >> 3,
        hC = PC.width * PC.height * cC;
      let kC, QC, rC, yC, iC, XC, RC;
      if (vC && (kC = DC.subarray(lC, lC += PC.colormap_length * (PC.colormap_size >> 3))), LC) {
        let CC, oC, aC;
        KC = new Uint8Array(hC);
        let PC = 0;
        const AC = new Uint8Array(cC);
        for (; lC < hC && PC < hC;)
          if (CC = DC[lC++], oC = 1 + (127 & CC), 128 & CC) {
            for (aC = 0; aC < cC; ++aC) AC[aC] = DC[lC++];
            for (aC = 0; aC < oC; ++aC) KC.set(AC, PC + aC * cC);
            PC += cC * oC
          } else {
            for (oC *= cC, aC = 0; aC < oC; ++aC) KC[PC + aC] = DC[lC++];
            PC += oC
          }
      } else KC = DC.subarray(lC, lC + (vC ? PC.width * PC.height : hC));
      switch ((48 & PC.flags) >> 4) {
        default:
        case 2:
          QC = 0, yC = 1, RC = PC.width, rC = 0, iC = 1, XC = PC.height;
          break;
        case 0:
          QC = 0, yC = 1, RC = PC.width, rC = PC.height - 1, iC = -1, XC = -1;
          break;
        case 3:
          QC = PC.width - 1, yC = -1, RC = -1, rC = 0, iC = 1, XC = PC.height;
          break;
        case 1:
          QC = PC.width - 1, yC = -1, RC = -1, rC = PC.height - 1, iC = -1, XC = -1
      }
      const EC = "_getImageData" + (bC ? "Grey" : "") + PC.pixel_size + "bits",
        xC = AC[EC](PC, kC, KC, rC, iC, XC, QC, yC, RC);
      CC.eQ()._uploadDataToTextureDirectly(CC, xC)
    }
    const AC = {
      GetTGAHeader: aC,
      UploadContent: PC,
      _getImageData8bits: function(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        const vC = lC,
          bC = DC,
          cC = CC.width,
          hC = CC.height;
        let kC, QC, rC, yC = 0;
        const iC = new Uint8Array(cC * hC * 4);
        for (rC = oC; rC !== PC; rC += aC)
          for (QC = AC; QC !== LC; QC += KC, yC++) kC = vC[yC], iC[4 * (QC + cC * rC) + 3] = 255, iC[4 * (QC + cC * rC) + 2] = bC[3 * kC + 0], iC[4 * (QC + cC * rC) + 1] = bC[3 * kC + 1], iC[4 * (QC + cC * rC) + 0] = bC[3 * kC + 2];
        return iC
      },
      _getImageData16bits: function(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        const vC = lC,
          bC = CC.width,
          cC = CC.height;
        let hC, kC, QC, rC = 0;
        const yC = new Uint8Array(bC * cC * 4);
        for (QC = oC; QC !== PC; QC += aC)
          for (kC = AC; kC !== LC; kC += KC, rC += 2) {
            hC = vC[rC + 0] + (vC[rC + 1] << 8);
            const CC = 255 * ((31744 & hC) >> 10) / 31 | 0,
              DC = 255 * ((992 & hC) >> 5) / 31 | 0,
              lC = 255 * (31 & hC) / 31 | 0;
            yC[4 * (kC + bC * QC) + 0] = CC, yC[4 * (kC + bC * QC) + 1] = DC, yC[4 * (kC + bC * QC) + 2] = lC, yC[4 * (kC + bC * QC) + 3] = 32768 & hC ? 0 : 255
          }
        return yC
      },
      _getImageData24bits: function(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        const vC = lC,
          bC = CC.width,
          cC = CC.height;
        let hC, kC, QC = 0;
        const rC = new Uint8Array(bC * cC * 4);
        for (kC = oC; kC !== PC; kC += aC)
          for (hC = AC; hC !== LC; hC += KC, QC += 3) rC[4 * (hC + bC * kC) + 3] = 255, rC[4 * (hC + bC * kC) + 2] = vC[QC + 0], rC[4 * (hC + bC * kC) + 1] = vC[QC + 1], rC[4 * (hC + bC * kC) + 0] = vC[QC + 2];
        return rC
      },
      _getImageData32bits: function(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        const vC = lC,
          bC = CC.width,
          cC = CC.height;
        let hC, kC, QC = 0;
        const rC = new Uint8Array(bC * cC * 4);
        for (kC = oC; kC !== PC; kC += aC)
          for (hC = AC; hC !== LC; hC += KC, QC += 4) rC[4 * (hC + bC * kC) + 2] = vC[QC + 0], rC[4 * (hC + bC * kC) + 1] = vC[QC + 1], rC[4 * (hC + bC * kC) + 0] = vC[QC + 2], rC[4 * (hC + bC * kC) + 3] = vC[QC + 3];
        return rC
      },
      _getImageDataGrey8bits: function(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        const vC = lC,
          bC = CC.width,
          cC = CC.height;
        let hC, kC, QC, rC = 0;
        const yC = new Uint8Array(bC * cC * 4);
        for (QC = oC; QC !== PC; QC += aC)
          for (kC = AC; kC !== LC; kC += KC, rC++) hC = vC[rC], yC[4 * (kC + bC * QC) + 0] = hC, yC[4 * (kC + bC * QC) + 1] = hC, yC[4 * (kC + bC * QC) + 2] = hC, yC[4 * (kC + bC * QC) + 3] = 255;
        return yC
      },
      _getImageDataGrey16bits: function(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        const vC = lC,
          bC = CC.width,
          cC = CC.height;
        let hC, kC, QC = 0;
        const rC = new Uint8Array(bC * cC * 4);
        for (kC = oC; kC !== PC; kC += aC)
          for (hC = AC; hC !== LC; hC += KC, QC += 2) rC[4 * (hC + bC * kC) + 0] = vC[QC + 0], rC[4 * (hC + bC * kC) + 1] = vC[QC + 0], rC[4 * (hC + bC * kC) + 2] = vC[QC + 0], rC[4 * (hC + bC * kC) + 3] = vC[QC + 1];
        return rC
      }
    };
    class KC {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(CC, DC, lC) {
        const oC = new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength),
          AC = aC(oC);
        lC(AC.width, AC.height, DC.generateMipMaps, !1, (() => {
          PC(DC, oC)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);