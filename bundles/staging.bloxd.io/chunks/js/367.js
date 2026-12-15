export const id = 367;
export const ids = [367];
export const modules = {
  55043: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      _TGATextureLoader: () => dO
    });
    var kO = EO(42079);

    function LO(OO) {
      let yO = 0;
      return {
        id_length: OO[yO++],
        colormap_type: OO[yO++],
        image_type: OO[yO++],
        colormap_index: OO[yO++] | OO[yO++] << 8,
        colormap_length: OO[yO++] | OO[yO++] << 8,
        colormap_size: OO[yO++],
        origin: [OO[yO++] | OO[yO++] << 8, OO[yO++] | OO[yO++] << 8],
        width: OO[yO++] | OO[yO++] << 8,
        height: OO[yO++] | OO[yO++] << 8,
        pixel_size: OO[yO++],
        flags: OO[17]
      }
    }

    function zO(OO, yO) {
      if (yO.length < 19) return void kO.e.Error("Unable to load TGA file - Not enough data to contain header");
      let EO = 18;
      const zO = LO(yO);
      if (zO.id_length + EO > yO.length) return void kO.e.Error("Unable to load TGA file - Not enough data");
      EO += zO.id_length;
      let dO, BO = !1,
        HO = !1,
        QO = !1;
      switch (zO.image_type) {
        case 9:
          BO = !0;
        case 1:
          HO = !0;
          break;
        case 10:
          BO = !0;
        case 2:
          break;
        case 11:
          BO = !0;
        case 3:
          QO = !0
      }
      const hO = zO.pixel_size >> 3,
        VO = zO.width * zO.height * hO;
      let tO, gO, wO, bO, DO, UO, RO;
      if (HO && (tO = yO.subarray(EO, EO += zO.colormap_length * (zO.colormap_size >> 3))), BO) {
        let OO, kO, LO;
        dO = new Uint8Array(VO);
        let zO = 0;
        const nO = new Uint8Array(hO);
        for (; EO < VO && zO < VO;)
          if (OO = yO[EO++], kO = 1 + (127 & OO), 128 & OO) {
            for (LO = 0; LO < hO; ++LO) nO[LO] = yO[EO++];
            for (LO = 0; LO < kO; ++LO) dO.set(nO, zO + LO * hO);
            zO += hO * kO
          } else {
            for (kO *= hO, LO = 0; LO < kO; ++LO) dO[zO + LO] = yO[EO++];
            zO += kO
          }
      } else dO = yO.subarray(EO, EO + (HO ? zO.width * zO.height : VO));
      switch ((48 & zO.flags) >> 4) {
        default:
        case 2:
          gO = 0, bO = 1, RO = zO.width, wO = 0, DO = 1, UO = zO.height;
          break;
        case 0:
          gO = 0, bO = 1, RO = zO.width, wO = zO.height - 1, DO = -1, UO = -1;
          break;
        case 3:
          gO = zO.width - 1, bO = -1, RO = -1, wO = 0, DO = 1, UO = zO.height;
          break;
        case 1:
          gO = zO.width - 1, bO = -1, RO = -1, wO = zO.height - 1, DO = -1, UO = -1
      }
      const KO = "_getImageData" + (QO ? "Grey" : "") + zO.pixel_size + "bits",
        cO = nO[KO](zO, tO, dO, wO, DO, UO, gO, bO, RO);
      OO.IU()._uploadDataToTextureDirectly(OO, cO)
    }
    const nO = {
      GetTGAHeader: LO,
      UploadContent: zO,
      _getImageData8bits: function(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
        const HO = EO,
          QO = yO,
          hO = OO.width,
          VO = OO.height;
        let tO, gO, wO, bO = 0;
        const DO = new Uint8Array(hO * VO * 4);
        for (wO = kO; wO !== zO; wO += LO)
          for (gO = nO; gO !== BO; gO += dO, bO++) tO = HO[bO], DO[4 * (gO + hO * wO) + 3] = 255, DO[4 * (gO + hO * wO) + 2] = QO[3 * tO + 0], DO[4 * (gO + hO * wO) + 1] = QO[3 * tO + 1], DO[4 * (gO + hO * wO) + 0] = QO[3 * tO + 2];
        return DO
      },
      _getImageData16bits: function(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
        const HO = EO,
          QO = OO.width,
          hO = OO.height;
        let VO, tO, gO, wO = 0;
        const bO = new Uint8Array(QO * hO * 4);
        for (gO = kO; gO !== zO; gO += LO)
          for (tO = nO; tO !== BO; tO += dO, wO += 2) {
            VO = HO[wO + 0] + (HO[wO + 1] << 8);
            const OO = 255 * ((31744 & VO) >> 10) / 31 | 0,
              yO = 255 * ((992 & VO) >> 5) / 31 | 0,
              EO = 255 * (31 & VO) / 31 | 0;
            bO[4 * (tO + QO * gO) + 0] = OO, bO[4 * (tO + QO * gO) + 1] = yO, bO[4 * (tO + QO * gO) + 2] = EO, bO[4 * (tO + QO * gO) + 3] = 32768 & VO ? 0 : 255
          }
        return bO
      },
      _getImageData24bits: function(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
        const HO = EO,
          QO = OO.width,
          hO = OO.height;
        let VO, tO, gO = 0;
        const wO = new Uint8Array(QO * hO * 4);
        for (tO = kO; tO !== zO; tO += LO)
          for (VO = nO; VO !== BO; VO += dO, gO += 3) wO[4 * (VO + QO * tO) + 3] = 255, wO[4 * (VO + QO * tO) + 2] = HO[gO + 0], wO[4 * (VO + QO * tO) + 1] = HO[gO + 1], wO[4 * (VO + QO * tO) + 0] = HO[gO + 2];
        return wO
      },
      _getImageData32bits: function(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
        const HO = EO,
          QO = OO.width,
          hO = OO.height;
        let VO, tO, gO = 0;
        const wO = new Uint8Array(QO * hO * 4);
        for (tO = kO; tO !== zO; tO += LO)
          for (VO = nO; VO !== BO; VO += dO, gO += 4) wO[4 * (VO + QO * tO) + 2] = HO[gO + 0], wO[4 * (VO + QO * tO) + 1] = HO[gO + 1], wO[4 * (VO + QO * tO) + 0] = HO[gO + 2], wO[4 * (VO + QO * tO) + 3] = HO[gO + 3];
        return wO
      },
      _getImageDataGrey8bits: function(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
        const HO = EO,
          QO = OO.width,
          hO = OO.height;
        let VO, tO, gO, wO = 0;
        const bO = new Uint8Array(QO * hO * 4);
        for (gO = kO; gO !== zO; gO += LO)
          for (tO = nO; tO !== BO; tO += dO, wO++) VO = HO[wO], bO[4 * (tO + QO * gO) + 0] = VO, bO[4 * (tO + QO * gO) + 1] = VO, bO[4 * (tO + QO * gO) + 2] = VO, bO[4 * (tO + QO * gO) + 3] = 255;
        return bO
      },
      _getImageDataGrey16bits: function(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
        const HO = EO,
          QO = OO.width,
          hO = OO.height;
        let VO, tO, gO = 0;
        const wO = new Uint8Array(QO * hO * 4);
        for (tO = kO; tO !== zO; tO += LO)
          for (VO = nO; VO !== BO; VO += dO, gO += 2) wO[4 * (VO + QO * tO) + 0] = HO[gO + 0], wO[4 * (VO + QO * tO) + 1] = HO[gO + 0], wO[4 * (VO + QO * tO) + 2] = HO[gO + 0], wO[4 * (VO + QO * tO) + 3] = HO[gO + 1];
        return wO
      }
    };
    class dO {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(OO, yO, EO) {
        const kO = new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength),
          nO = LO(kO);
        EO(nO.width, nO.height, yO.generateMipMaps, !1, (() => {
          zO(yO, kO)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);