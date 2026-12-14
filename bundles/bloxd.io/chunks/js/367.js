export const id = 367;
export const ids = [367];
export const modules = {
  55366: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      _TGATextureLoader: () => BY
    });
    var lY = bY(42441);

    function HY(YY) {
      let QY = 0;
      return {
        id_length: YY[QY++],
        colormap_type: YY[QY++],
        image_type: YY[QY++],
        colormap_index: YY[QY++] | YY[QY++] << 8,
        colormap_length: YY[QY++] | YY[QY++] << 8,
        colormap_size: YY[QY++],
        origin: [YY[QY++] | YY[QY++] << 8, YY[QY++] | YY[QY++] << 8],
        width: YY[QY++] | YY[QY++] << 8,
        height: YY[QY++] | YY[QY++] << 8,
        pixel_size: YY[QY++],
        flags: YY[17]
      }
    }

    function vY(YY, QY) {
      if (QY.length < 19) return void lY.e.Error("Unable to load TGA file - Not enough data to contain header");
      let bY = 18;
      const vY = HY(QY);
      if (vY.id_length + bY > QY.length) return void lY.e.Error("Unable to load TGA file - Not enough data");
      bY += vY.id_length;
      let BY, VY = !1,
        yY = !1,
        pY = !1;
      switch (vY.image_type) {
        case 9:
          VY = !0;
        case 1:
          yY = !0;
          break;
        case 10:
          VY = !0;
        case 2:
          break;
        case 11:
          VY = !0;
        case 3:
          pY = !0
      }
      const ZY = vY.pixel_size >> 3,
        fY = vY.width * vY.height * ZY;
      let CY, oY, FY, xY, KY, eY, DY;
      if (yY && (CY = QY.subarray(bY, bY += vY.colormap_length * (vY.colormap_size >> 3))), VY) {
        let YY, lY, HY;
        BY = new Uint8Array(fY);
        let vY = 0;
        const qY = new Uint8Array(ZY);
        for (; bY < fY && vY < fY;)
          if (YY = QY[bY++], lY = 1 + (127 & YY), 128 & YY) {
            for (HY = 0; HY < ZY; ++HY) qY[HY] = QY[bY++];
            for (HY = 0; HY < lY; ++HY) BY.set(qY, vY + HY * ZY);
            vY += ZY * lY
          } else {
            for (lY *= ZY, HY = 0; HY < lY; ++HY) BY[vY + HY] = QY[bY++];
            vY += lY
          }
      } else BY = QY.subarray(bY, bY + (yY ? vY.width * vY.height : fY));
      switch ((48 & vY.flags) >> 4) {
        default:
        case 2:
          oY = 0, xY = 1, DY = vY.width, FY = 0, KY = 1, eY = vY.height;
          break;
        case 0:
          oY = 0, xY = 1, DY = vY.width, FY = vY.height - 1, KY = -1, eY = -1;
          break;
        case 3:
          oY = vY.width - 1, xY = -1, DY = -1, FY = 0, KY = 1, eY = vY.height;
          break;
        case 1:
          oY = vY.width - 1, xY = -1, DY = -1, FY = vY.height - 1, KY = -1, eY = -1
      }
      const GY = "_getImageData" + (pY ? "Grey" : "") + vY.pixel_size + "bits",
        AY = qY[GY](vY, CY, BY, FY, KY, eY, oY, xY, DY);
      YY.GK()._uploadDataToTextureDirectly(YY, AY)
    }
    const qY = {
      GetTGAHeader: HY,
      UploadContent: vY,
      _getImageData8bits: function(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
        const yY = bY,
          pY = QY,
          ZY = YY.width,
          fY = YY.height;
        let CY, oY, FY, xY = 0;
        const KY = new Uint8Array(ZY * fY * 4);
        for (FY = lY; FY !== vY; FY += HY)
          for (oY = qY; oY !== VY; oY += BY, xY++) CY = yY[xY], KY[4 * (oY + ZY * FY) + 3] = 255, KY[4 * (oY + ZY * FY) + 2] = pY[3 * CY + 0], KY[4 * (oY + ZY * FY) + 1] = pY[3 * CY + 1], KY[4 * (oY + ZY * FY) + 0] = pY[3 * CY + 2];
        return KY
      },
      _getImageData16bits: function(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
        const yY = bY,
          pY = YY.width,
          ZY = YY.height;
        let fY, CY, oY, FY = 0;
        const xY = new Uint8Array(pY * ZY * 4);
        for (oY = lY; oY !== vY; oY += HY)
          for (CY = qY; CY !== VY; CY += BY, FY += 2) {
            fY = yY[FY + 0] + (yY[FY + 1] << 8);
            const YY = 255 * ((31744 & fY) >> 10) / 31 | 0,
              QY = 255 * ((992 & fY) >> 5) / 31 | 0,
              bY = 255 * (31 & fY) / 31 | 0;
            xY[4 * (CY + pY * oY) + 0] = YY, xY[4 * (CY + pY * oY) + 1] = QY, xY[4 * (CY + pY * oY) + 2] = bY, xY[4 * (CY + pY * oY) + 3] = 32768 & fY ? 0 : 255
          }
        return xY
      },
      _getImageData24bits: function(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
        const yY = bY,
          pY = YY.width,
          ZY = YY.height;
        let fY, CY, oY = 0;
        const FY = new Uint8Array(pY * ZY * 4);
        for (CY = lY; CY !== vY; CY += HY)
          for (fY = qY; fY !== VY; fY += BY, oY += 3) FY[4 * (fY + pY * CY) + 3] = 255, FY[4 * (fY + pY * CY) + 2] = yY[oY + 0], FY[4 * (fY + pY * CY) + 1] = yY[oY + 1], FY[4 * (fY + pY * CY) + 0] = yY[oY + 2];
        return FY
      },
      _getImageData32bits: function(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
        const yY = bY,
          pY = YY.width,
          ZY = YY.height;
        let fY, CY, oY = 0;
        const FY = new Uint8Array(pY * ZY * 4);
        for (CY = lY; CY !== vY; CY += HY)
          for (fY = qY; fY !== VY; fY += BY, oY += 4) FY[4 * (fY + pY * CY) + 2] = yY[oY + 0], FY[4 * (fY + pY * CY) + 1] = yY[oY + 1], FY[4 * (fY + pY * CY) + 0] = yY[oY + 2], FY[4 * (fY + pY * CY) + 3] = yY[oY + 3];
        return FY
      },
      _getImageDataGrey8bits: function(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
        const yY = bY,
          pY = YY.width,
          ZY = YY.height;
        let fY, CY, oY, FY = 0;
        const xY = new Uint8Array(pY * ZY * 4);
        for (oY = lY; oY !== vY; oY += HY)
          for (CY = qY; CY !== VY; CY += BY, FY++) fY = yY[FY], xY[4 * (CY + pY * oY) + 0] = fY, xY[4 * (CY + pY * oY) + 1] = fY, xY[4 * (CY + pY * oY) + 2] = fY, xY[4 * (CY + pY * oY) + 3] = 255;
        return xY
      },
      _getImageDataGrey16bits: function(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
        const yY = bY,
          pY = YY.width,
          ZY = YY.height;
        let fY, CY, oY = 0;
        const FY = new Uint8Array(pY * ZY * 4);
        for (CY = lY; CY !== vY; CY += HY)
          for (fY = qY; fY !== VY; fY += BY, oY += 2) FY[4 * (fY + pY * CY) + 0] = yY[oY + 0], FY[4 * (fY + pY * CY) + 1] = yY[oY + 0], FY[4 * (fY + pY * CY) + 2] = yY[oY + 0], FY[4 * (fY + pY * CY) + 3] = yY[oY + 1];
        return FY
      }
    };
    class BY {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(YY, QY, bY) {
        const lY = new Uint8Array(YY.buffer, YY.byteOffset, YY.byteLength),
          qY = HY(lY);
        bY(qY.width, qY.height, QY.generateMipMaps, !1, (() => {
          vY(QY, lY)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);