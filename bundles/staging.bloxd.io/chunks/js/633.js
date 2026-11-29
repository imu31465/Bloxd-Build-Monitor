export const id = 633;
export const ids = [633];
export const modules = {
  54256: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      _TGATextureLoader: () => oX
    });
    var fX = CX(40278);

    function aX(XX) {
      let RX = 0;
      return {
        id_length: XX[RX++],
        colormap_type: XX[RX++],
        image_type: XX[RX++],
        colormap_index: XX[RX++] | XX[RX++] << 8,
        colormap_length: XX[RX++] | XX[RX++] << 8,
        colormap_size: XX[RX++],
        origin: [XX[RX++] | XX[RX++] << 8, XX[RX++] | XX[RX++] << 8],
        width: XX[RX++] | XX[RX++] << 8,
        height: XX[RX++] | XX[RX++] << 8,
        pixel_size: XX[RX++],
        flags: XX[17]
      }
    }

    function nX(XX, RX) {
      if (RX.length < 19) return void fX.e.Error("Unable to load TGA file - Not enough data to contain header");
      let CX = 18;
      const nX = aX(RX);
      if (nX.id_length + CX > RX.length) return void fX.e.Error("Unable to load TGA file - Not enough data");
      CX += nX.id_length;
      let oX, iX = !1,
        LX = !1,
        cX = !1;
      switch (nX.image_type) {
        case 9:
          iX = !0;
        case 1:
          LX = !0;
          break;
        case 10:
          iX = !0;
        case 2:
          break;
        case 11:
          iX = !0;
        case 3:
          cX = !0
      }
      const dX = nX.pixel_size >> 3,
        hX = nX.width * nX.height * dX;
      let PX, GX, NX, eX, bX, QX, TX;
      if (LX && (PX = RX.subarray(CX, CX += nX.colormap_length * (nX.colormap_size >> 3))), iX) {
        let XX, fX, aX;
        oX = new Uint8Array(hX);
        let nX = 0;
        const AX = new Uint8Array(dX);
        for (; CX < hX && nX < hX;)
          if (XX = RX[CX++], fX = 1 + (127 & XX), 128 & XX) {
            for (aX = 0; aX < dX; ++aX) AX[aX] = RX[CX++];
            for (aX = 0; aX < fX; ++aX) oX.set(AX, nX + aX * dX);
            nX += dX * fX
          } else {
            for (fX *= dX, aX = 0; aX < fX; ++aX) oX[nX + aX] = RX[CX++];
            nX += fX
          }
      } else oX = RX.subarray(CX, CX + (LX ? nX.width * nX.height : hX));
      switch ((48 & nX.flags) >> 4) {
        default:
        case 2:
          GX = 0, eX = 1, TX = nX.width, NX = 0, bX = 1, QX = nX.height;
          break;
        case 0:
          GX = 0, eX = 1, TX = nX.width, NX = nX.height - 1, bX = -1, QX = -1;
          break;
        case 3:
          GX = nX.width - 1, eX = -1, TX = -1, NX = 0, bX = 1, QX = nX.height;
          break;
        case 1:
          GX = nX.width - 1, eX = -1, TX = -1, NX = nX.height - 1, bX = -1, QX = -1
      }
      const uX = "_getImageData" + (cX ? "Grey" : "") + nX.pixel_size + "bits",
        jX = AX[uX](nX, PX, oX, NX, bX, QX, GX, eX, TX);
      XX.gG()._uploadDataToTextureDirectly(XX, jX)
    }
    const AX = {
      GetTGAHeader: aX,
      UploadContent: nX,
      _getImageData8bits: function(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        const LX = CX,
          cX = RX,
          dX = XX.width,
          hX = XX.height;
        let PX, GX, NX, eX = 0;
        const bX = new Uint8Array(dX * hX * 4);
        for (NX = fX; NX !== nX; NX += aX)
          for (GX = AX; GX !== iX; GX += oX, eX++) PX = LX[eX], bX[4 * (GX + dX * NX) + 3] = 255, bX[4 * (GX + dX * NX) + 2] = cX[3 * PX + 0], bX[4 * (GX + dX * NX) + 1] = cX[3 * PX + 1], bX[4 * (GX + dX * NX) + 0] = cX[3 * PX + 2];
        return bX
      },
      _getImageData16bits: function(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        const LX = CX,
          cX = XX.width,
          dX = XX.height;
        let hX, PX, GX, NX = 0;
        const eX = new Uint8Array(cX * dX * 4);
        for (GX = fX; GX !== nX; GX += aX)
          for (PX = AX; PX !== iX; PX += oX, NX += 2) {
            hX = LX[NX + 0] + (LX[NX + 1] << 8);
            const XX = 255 * ((31744 & hX) >> 10) / 31 | 0,
              RX = 255 * ((992 & hX) >> 5) / 31 | 0,
              CX = 255 * (31 & hX) / 31 | 0;
            eX[4 * (PX + cX * GX) + 0] = XX, eX[4 * (PX + cX * GX) + 1] = RX, eX[4 * (PX + cX * GX) + 2] = CX, eX[4 * (PX + cX * GX) + 3] = 32768 & hX ? 0 : 255
          }
        return eX
      },
      _getImageData24bits: function(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        const LX = CX,
          cX = XX.width,
          dX = XX.height;
        let hX, PX, GX = 0;
        const NX = new Uint8Array(cX * dX * 4);
        for (PX = fX; PX !== nX; PX += aX)
          for (hX = AX; hX !== iX; hX += oX, GX += 3) NX[4 * (hX + cX * PX) + 3] = 255, NX[4 * (hX + cX * PX) + 2] = LX[GX + 0], NX[4 * (hX + cX * PX) + 1] = LX[GX + 1], NX[4 * (hX + cX * PX) + 0] = LX[GX + 2];
        return NX
      },
      _getImageData32bits: function(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        const LX = CX,
          cX = XX.width,
          dX = XX.height;
        let hX, PX, GX = 0;
        const NX = new Uint8Array(cX * dX * 4);
        for (PX = fX; PX !== nX; PX += aX)
          for (hX = AX; hX !== iX; hX += oX, GX += 4) NX[4 * (hX + cX * PX) + 2] = LX[GX + 0], NX[4 * (hX + cX * PX) + 1] = LX[GX + 1], NX[4 * (hX + cX * PX) + 0] = LX[GX + 2], NX[4 * (hX + cX * PX) + 3] = LX[GX + 3];
        return NX
      },
      _getImageDataGrey8bits: function(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        const LX = CX,
          cX = XX.width,
          dX = XX.height;
        let hX, PX, GX, NX = 0;
        const eX = new Uint8Array(cX * dX * 4);
        for (GX = fX; GX !== nX; GX += aX)
          for (PX = AX; PX !== iX; PX += oX, NX++) hX = LX[NX], eX[4 * (PX + cX * GX) + 0] = hX, eX[4 * (PX + cX * GX) + 1] = hX, eX[4 * (PX + cX * GX) + 2] = hX, eX[4 * (PX + cX * GX) + 3] = 255;
        return eX
      },
      _getImageDataGrey16bits: function(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        const LX = CX,
          cX = XX.width,
          dX = XX.height;
        let hX, PX, GX = 0;
        const NX = new Uint8Array(cX * dX * 4);
        for (PX = fX; PX !== nX; PX += aX)
          for (hX = AX; hX !== iX; hX += oX, GX += 2) NX[4 * (hX + cX * PX) + 0] = LX[GX + 0], NX[4 * (hX + cX * PX) + 1] = LX[GX + 0], NX[4 * (hX + cX * PX) + 2] = LX[GX + 0], NX[4 * (hX + cX * PX) + 3] = LX[GX + 1];
        return NX
      }
    };
    class oX {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(XX, RX, CX) {
        const fX = new Uint8Array(XX.buffer, XX.byteOffset, XX.byteLength),
          AX = aX(fX);
        CX(AX.width, AX.height, RX.generateMipMaps, !1, (() => {
          nX(RX, fX)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);