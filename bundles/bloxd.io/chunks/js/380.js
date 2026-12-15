export const id = 380;
export const ids = [380];
export const modules = {
  56065: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      _TGATextureLoader: () => dD
    });
    var kD = FD(43127);

    function sD(DD) {
      let JD = 0;
      return {
        id_length: DD[JD++],
        colormap_type: DD[JD++],
        image_type: DD[JD++],
        colormap_index: DD[JD++] | DD[JD++] << 8,
        colormap_length: DD[JD++] | DD[JD++] << 8,
        colormap_size: DD[JD++],
        origin: [DD[JD++] | DD[JD++] << 8, DD[JD++] | DD[JD++] << 8],
        width: DD[JD++] | DD[JD++] << 8,
        height: DD[JD++] | DD[JD++] << 8,
        pixel_size: DD[JD++],
        flags: DD[17]
      }
    }

    function UD(DD, JD) {
      if (JD.length < 19) return void kD.b.Error("Unable to load TGA file - Not enough data to contain header");
      let FD = 18;
      const UD = sD(JD);
      if (UD.id_length + FD > JD.length) return void kD.b.Error("Unable to load TGA file - Not enough data");
      FD += UD.id_length;
      let dD, uD = !1,
        pD = !1,
        zD = !1;
      switch (UD.image_type) {
        case 9:
          uD = !0;
        case 1:
          pD = !0;
          break;
        case 10:
          uD = !0;
        case 2:
          break;
        case 11:
          uD = !0;
        case 3:
          zD = !0
      }
      const jD = UD.pixel_size >> 3,
        tD = UD.width * UD.height * jD;
      let eD, yD, hD, rD, GD, BD, LD;
      if (pD && (eD = JD.subarray(FD, FD += UD.colormap_length * (UD.colormap_size >> 3))), uD) {
        let DD, kD, sD;
        dD = new Uint8Array(tD);
        let UD = 0;
        const xD = new Uint8Array(jD);
        for (; FD < tD && UD < tD;)
          if (DD = JD[FD++], kD = 1 + (127 & DD), 128 & DD) {
            for (sD = 0; sD < jD; ++sD) xD[sD] = JD[FD++];
            for (sD = 0; sD < kD; ++sD) dD.set(xD, UD + sD * jD);
            UD += jD * kD
          } else {
            for (kD *= jD, sD = 0; sD < kD; ++sD) dD[UD + sD] = JD[FD++];
            UD += kD
          }
      } else dD = JD.subarray(FD, FD + (pD ? UD.width * UD.height : tD));
      switch ((48 & UD.flags) >> 4) {
        default:
        case 2:
          yD = 0, rD = 1, LD = UD.width, hD = 0, GD = 1, BD = UD.height;
          break;
        case 0:
          yD = 0, rD = 1, LD = UD.width, hD = UD.height - 1, GD = -1, BD = -1;
          break;
        case 3:
          yD = UD.width - 1, rD = -1, LD = -1, hD = 0, GD = 1, BD = UD.height;
          break;
        case 1:
          yD = UD.width - 1, rD = -1, LD = -1, hD = UD.height - 1, GD = -1, BD = -1
      }
      const SD = "_getImageData" + (zD ? "Grey" : "") + UD.pixel_size + "bits",
        fD = xD[SD](UD, eD, dD, hD, GD, BD, yD, rD, LD);
      DD.vG()._uploadDataToTextureDirectly(DD, fD)
    }
    const xD = {
      GetTGAHeader: sD,
      UploadContent: UD,
      _getImageData8bits: function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
        const pD = FD,
          zD = JD,
          jD = DD.width,
          tD = DD.height;
        let eD, yD, hD, rD = 0;
        const GD = new Uint8Array(jD * tD * 4);
        for (hD = kD; hD !== UD; hD += sD)
          for (yD = xD; yD !== uD; yD += dD, rD++) eD = pD[rD], GD[4 * (yD + jD * hD) + 3] = 255, GD[4 * (yD + jD * hD) + 2] = zD[3 * eD + 0], GD[4 * (yD + jD * hD) + 1] = zD[3 * eD + 1], GD[4 * (yD + jD * hD) + 0] = zD[3 * eD + 2];
        return GD
      },
      _getImageData16bits: function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
        const pD = FD,
          zD = DD.width,
          jD = DD.height;
        let tD, eD, yD, hD = 0;
        const rD = new Uint8Array(zD * jD * 4);
        for (yD = kD; yD !== UD; yD += sD)
          for (eD = xD; eD !== uD; eD += dD, hD += 2) {
            tD = pD[hD + 0] + (pD[hD + 1] << 8);
            const DD = 255 * ((31744 & tD) >> 10) / 31 | 0,
              JD = 255 * ((992 & tD) >> 5) / 31 | 0,
              FD = 255 * (31 & tD) / 31 | 0;
            rD[4 * (eD + zD * yD) + 0] = DD, rD[4 * (eD + zD * yD) + 1] = JD, rD[4 * (eD + zD * yD) + 2] = FD, rD[4 * (eD + zD * yD) + 3] = 32768 & tD ? 0 : 255
          }
        return rD
      },
      _getImageData24bits: function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
        const pD = FD,
          zD = DD.width,
          jD = DD.height;
        let tD, eD, yD = 0;
        const hD = new Uint8Array(zD * jD * 4);
        for (eD = kD; eD !== UD; eD += sD)
          for (tD = xD; tD !== uD; tD += dD, yD += 3) hD[4 * (tD + zD * eD) + 3] = 255, hD[4 * (tD + zD * eD) + 2] = pD[yD + 0], hD[4 * (tD + zD * eD) + 1] = pD[yD + 1], hD[4 * (tD + zD * eD) + 0] = pD[yD + 2];
        return hD
      },
      _getImageData32bits: function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
        const pD = FD,
          zD = DD.width,
          jD = DD.height;
        let tD, eD, yD = 0;
        const hD = new Uint8Array(zD * jD * 4);
        for (eD = kD; eD !== UD; eD += sD)
          for (tD = xD; tD !== uD; tD += dD, yD += 4) hD[4 * (tD + zD * eD) + 2] = pD[yD + 0], hD[4 * (tD + zD * eD) + 1] = pD[yD + 1], hD[4 * (tD + zD * eD) + 0] = pD[yD + 2], hD[4 * (tD + zD * eD) + 3] = pD[yD + 3];
        return hD
      },
      _getImageDataGrey8bits: function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
        const pD = FD,
          zD = DD.width,
          jD = DD.height;
        let tD, eD, yD, hD = 0;
        const rD = new Uint8Array(zD * jD * 4);
        for (yD = kD; yD !== UD; yD += sD)
          for (eD = xD; eD !== uD; eD += dD, hD++) tD = pD[hD], rD[4 * (eD + zD * yD) + 0] = tD, rD[4 * (eD + zD * yD) + 1] = tD, rD[4 * (eD + zD * yD) + 2] = tD, rD[4 * (eD + zD * yD) + 3] = 255;
        return rD
      },
      _getImageDataGrey16bits: function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
        const pD = FD,
          zD = DD.width,
          jD = DD.height;
        let tD, eD, yD = 0;
        const hD = new Uint8Array(zD * jD * 4);
        for (eD = kD; eD !== UD; eD += sD)
          for (tD = xD; tD !== uD; tD += dD, yD += 2) hD[4 * (tD + zD * eD) + 0] = pD[yD + 0], hD[4 * (tD + zD * eD) + 1] = pD[yD + 0], hD[4 * (tD + zD * eD) + 2] = pD[yD + 0], hD[4 * (tD + zD * eD) + 3] = pD[yD + 1];
        return hD
      }
    };
    class dD {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(DD, JD, FD) {
        const kD = new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength),
          xD = sD(kD);
        FD(xD.width, xD.height, JD.generateMipMaps, !1, (() => {
          UD(JD, kD)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);