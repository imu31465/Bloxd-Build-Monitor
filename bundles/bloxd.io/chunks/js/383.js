export const id = 383;
export const ids = [383];
export const modules = {
  56116: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      _TGATextureLoader: () => uO
    });
    var TO = MO(43048);

    function SO(OO) {
      let DO = 0;
      return {
        id_length: OO[DO++],
        colormap_type: OO[DO++],
        image_type: OO[DO++],
        colormap_index: OO[DO++] | OO[DO++] << 8,
        colormap_length: OO[DO++] | OO[DO++] << 8,
        colormap_size: OO[DO++],
        origin: [OO[DO++] | OO[DO++] << 8, OO[DO++] | OO[DO++] << 8],
        width: OO[DO++] | OO[DO++] << 8,
        height: OO[DO++] | OO[DO++] << 8,
        pixel_size: OO[DO++],
        flags: OO[17]
      }
    }

    function HO(OO, DO) {
      if (DO.length < 19) return void TO.e.Error("Unable to load TGA file - Not enough data to contain header");
      let MO = 18;
      const HO = SO(DO);
      if (HO.id_length + MO > DO.length) return void TO.e.Error("Unable to load TGA file - Not enough data");
      MO += HO.id_length;
      let uO, kO = !1,
        aO = !1,
        QO = !1;
      switch (HO.image_type) {
        case 9:
          kO = !0;
        case 1:
          aO = !0;
          break;
        case 10:
          kO = !0;
        case 2:
          break;
        case 11:
          kO = !0;
        case 3:
          QO = !0
      }
      const LO = HO.pixel_size >> 3,
        gO = HO.width * HO.height * LO;
      let zO, EO, PO, xO, XO, pO, wO;
      if (aO && (zO = DO.subarray(MO, MO += HO.colormap_length * (HO.colormap_size >> 3))), kO) {
        let OO, TO, SO;
        uO = new Uint8Array(gO);
        let HO = 0;
        const IO = new Uint8Array(LO);
        for (; MO < gO && HO < gO;)
          if (OO = DO[MO++], TO = 1 + (127 & OO), 128 & OO) {
            for (SO = 0; SO < LO; ++SO) IO[SO] = DO[MO++];
            for (SO = 0; SO < TO; ++SO) uO.set(IO, HO + SO * LO);
            HO += LO * TO
          } else {
            for (TO *= LO, SO = 0; SO < TO; ++SO) uO[HO + SO] = DO[MO++];
            HO += TO
          }
      } else uO = DO.subarray(MO, MO + (aO ? HO.width * HO.height : gO));
      switch ((48 & HO.flags) >> 4) {
        default:
        case 2:
          EO = 0, xO = 1, wO = HO.width, PO = 0, XO = 1, pO = HO.height;
          break;
        case 0:
          EO = 0, xO = 1, wO = HO.width, PO = HO.height - 1, XO = -1, pO = -1;
          break;
        case 3:
          EO = HO.width - 1, xO = -1, wO = -1, PO = 0, XO = 1, pO = HO.height;
          break;
        case 1:
          EO = HO.width - 1, xO = -1, wO = -1, PO = HO.height - 1, XO = -1, pO = -1
      }
      const CO = "_getImageData" + (QO ? "Grey" : "") + HO.pixel_size + "bits",
        ZO = IO[CO](HO, zO, uO, PO, XO, pO, EO, xO, wO);
      OO.Dp()._uploadDataToTextureDirectly(OO, ZO)
    }
    const IO = {
      GetTGAHeader: SO,
      UploadContent: HO,
      _getImageData8bits: function(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
        const aO = MO,
          QO = DO,
          LO = OO.width,
          gO = OO.height;
        let zO, EO, PO, xO = 0;
        const XO = new Uint8Array(LO * gO * 4);
        for (PO = TO; PO !== HO; PO += SO)
          for (EO = IO; EO !== kO; EO += uO, xO++) zO = aO[xO], XO[4 * (EO + LO * PO) + 3] = 255, XO[4 * (EO + LO * PO) + 2] = QO[3 * zO + 0], XO[4 * (EO + LO * PO) + 1] = QO[3 * zO + 1], XO[4 * (EO + LO * PO) + 0] = QO[3 * zO + 2];
        return XO
      },
      _getImageData16bits: function(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
        const aO = MO,
          QO = OO.width,
          LO = OO.height;
        let gO, zO, EO, PO = 0;
        const xO = new Uint8Array(QO * LO * 4);
        for (EO = TO; EO !== HO; EO += SO)
          for (zO = IO; zO !== kO; zO += uO, PO += 2) {
            gO = aO[PO + 0] + (aO[PO + 1] << 8);
            const OO = 255 * ((31744 & gO) >> 10) / 31 | 0,
              DO = 255 * ((992 & gO) >> 5) / 31 | 0,
              MO = 255 * (31 & gO) / 31 | 0;
            xO[4 * (zO + QO * EO) + 0] = OO, xO[4 * (zO + QO * EO) + 1] = DO, xO[4 * (zO + QO * EO) + 2] = MO, xO[4 * (zO + QO * EO) + 3] = 32768 & gO ? 0 : 255
          }
        return xO
      },
      _getImageData24bits: function(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
        const aO = MO,
          QO = OO.width,
          LO = OO.height;
        let gO, zO, EO = 0;
        const PO = new Uint8Array(QO * LO * 4);
        for (zO = TO; zO !== HO; zO += SO)
          for (gO = IO; gO !== kO; gO += uO, EO += 3) PO[4 * (gO + QO * zO) + 3] = 255, PO[4 * (gO + QO * zO) + 2] = aO[EO + 0], PO[4 * (gO + QO * zO) + 1] = aO[EO + 1], PO[4 * (gO + QO * zO) + 0] = aO[EO + 2];
        return PO
      },
      _getImageData32bits: function(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
        const aO = MO,
          QO = OO.width,
          LO = OO.height;
        let gO, zO, EO = 0;
        const PO = new Uint8Array(QO * LO * 4);
        for (zO = TO; zO !== HO; zO += SO)
          for (gO = IO; gO !== kO; gO += uO, EO += 4) PO[4 * (gO + QO * zO) + 2] = aO[EO + 0], PO[4 * (gO + QO * zO) + 1] = aO[EO + 1], PO[4 * (gO + QO * zO) + 0] = aO[EO + 2], PO[4 * (gO + QO * zO) + 3] = aO[EO + 3];
        return PO
      },
      _getImageDataGrey8bits: function(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
        const aO = MO,
          QO = OO.width,
          LO = OO.height;
        let gO, zO, EO, PO = 0;
        const xO = new Uint8Array(QO * LO * 4);
        for (EO = TO; EO !== HO; EO += SO)
          for (zO = IO; zO !== kO; zO += uO, PO++) gO = aO[PO], xO[4 * (zO + QO * EO) + 0] = gO, xO[4 * (zO + QO * EO) + 1] = gO, xO[4 * (zO + QO * EO) + 2] = gO, xO[4 * (zO + QO * EO) + 3] = 255;
        return xO
      },
      _getImageDataGrey16bits: function(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
        const aO = MO,
          QO = OO.width,
          LO = OO.height;
        let gO, zO, EO = 0;
        const PO = new Uint8Array(QO * LO * 4);
        for (zO = TO; zO !== HO; zO += SO)
          for (gO = IO; gO !== kO; gO += uO, EO += 2) PO[4 * (gO + QO * zO) + 0] = aO[EO + 0], PO[4 * (gO + QO * zO) + 1] = aO[EO + 0], PO[4 * (gO + QO * zO) + 2] = aO[EO + 0], PO[4 * (gO + QO * zO) + 3] = aO[EO + 1];
        return PO
      }
    };
    class uO {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(OO, DO, MO) {
        const TO = new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength),
          IO = SO(TO);
        MO(IO.width, IO.height, DO.generateMipMaps, !1, (() => {
          HO(DO, TO)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);