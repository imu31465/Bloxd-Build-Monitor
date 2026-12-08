export const id = 676;
export const ids = [676];
export const modules = {
  57918: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      _TGATextureLoader: () => GP
    });
    var AP = RP(42702);

    function fP(PP) {
      let JP = 0;
      return {
        id_length: PP[JP++],
        colormap_type: PP[JP++],
        image_type: PP[JP++],
        colormap_index: PP[JP++] | PP[JP++] << 8,
        colormap_length: PP[JP++] | PP[JP++] << 8,
        colormap_size: PP[JP++],
        origin: [PP[JP++] | PP[JP++] << 8, PP[JP++] | PP[JP++] << 8],
        width: PP[JP++] | PP[JP++] << 8,
        height: PP[JP++] | PP[JP++] << 8,
        pixel_size: PP[JP++],
        flags: PP[17]
      }
    }

    function sP(PP, JP) {
      if (JP.length < 19) return void AP.e.Error("Unable to load TGA file - Not enough data to contain header");
      let RP = 18;
      const sP = fP(JP);
      if (sP.id_length + RP > JP.length) return void AP.e.Error("Unable to load TGA file - Not enough data");
      RP += sP.id_length;
      let GP, lP = !1,
        wP = !1,
        IP = !1;
      switch (sP.image_type) {
        case 9:
          lP = !0;
        case 1:
          wP = !0;
          break;
        case 10:
          lP = !0;
        case 2:
          break;
        case 11:
          lP = !0;
        case 3:
          IP = !0
      }
      const gP = sP.pixel_size >> 3,
        jP = sP.width * sP.height * gP;
      let vP, yP, zP, pP, xP, LP, HP;
      if (wP && (vP = JP.subarray(RP, RP += sP.colormap_length * (sP.colormap_size >> 3))), lP) {
        let PP, AP, fP;
        GP = new Uint8Array(jP);
        let sP = 0;
        const SP = new Uint8Array(gP);
        for (; RP < jP && sP < jP;)
          if (PP = JP[RP++], AP = 1 + (127 & PP), 128 & PP) {
            for (fP = 0; fP < gP; ++fP) SP[fP] = JP[RP++];
            for (fP = 0; fP < AP; ++fP) GP.set(SP, sP + fP * gP);
            sP += gP * AP
          } else {
            for (AP *= gP, fP = 0; fP < AP; ++fP) GP[sP + fP] = JP[RP++];
            sP += AP
          }
      } else GP = JP.subarray(RP, RP + (wP ? sP.width * sP.height : jP));
      switch ((48 & sP.flags) >> 4) {
        default:
        case 2:
          yP = 0, pP = 1, HP = sP.width, zP = 0, xP = 1, LP = sP.height;
          break;
        case 0:
          yP = 0, pP = 1, HP = sP.width, zP = sP.height - 1, xP = -1, LP = -1;
          break;
        case 3:
          yP = sP.width - 1, pP = -1, HP = -1, zP = 0, xP = 1, LP = sP.height;
          break;
        case 1:
          yP = sP.width - 1, pP = -1, HP = -1, zP = sP.height - 1, xP = -1, LP = -1
      }
      const ZP = "_getImageData" + (IP ? "Grey" : "") + sP.pixel_size + "bits",
        nP = SP[ZP](sP, vP, GP, zP, xP, LP, yP, pP, HP);
      PP.Ky()._uploadDataToTextureDirectly(PP, nP)
    }
    const SP = {
      GetTGAHeader: fP,
      UploadContent: sP,
      _getImageData8bits: function(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        const wP = RP,
          IP = JP,
          gP = PP.width,
          jP = PP.height;
        let vP, yP, zP, pP = 0;
        const xP = new Uint8Array(gP * jP * 4);
        for (zP = AP; zP !== sP; zP += fP)
          for (yP = SP; yP !== lP; yP += GP, pP++) vP = wP[pP], xP[4 * (yP + gP * zP) + 3] = 255, xP[4 * (yP + gP * zP) + 2] = IP[3 * vP + 0], xP[4 * (yP + gP * zP) + 1] = IP[3 * vP + 1], xP[4 * (yP + gP * zP) + 0] = IP[3 * vP + 2];
        return xP
      },
      _getImageData16bits: function(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        const wP = RP,
          IP = PP.width,
          gP = PP.height;
        let jP, vP, yP, zP = 0;
        const pP = new Uint8Array(IP * gP * 4);
        for (yP = AP; yP !== sP; yP += fP)
          for (vP = SP; vP !== lP; vP += GP, zP += 2) {
            jP = wP[zP + 0] + (wP[zP + 1] << 8);
            const PP = 255 * ((31744 & jP) >> 10) / 31 | 0,
              JP = 255 * ((992 & jP) >> 5) / 31 | 0,
              RP = 255 * (31 & jP) / 31 | 0;
            pP[4 * (vP + IP * yP) + 0] = PP, pP[4 * (vP + IP * yP) + 1] = JP, pP[4 * (vP + IP * yP) + 2] = RP, pP[4 * (vP + IP * yP) + 3] = 32768 & jP ? 0 : 255
          }
        return pP
      },
      _getImageData24bits: function(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        const wP = RP,
          IP = PP.width,
          gP = PP.height;
        let jP, vP, yP = 0;
        const zP = new Uint8Array(IP * gP * 4);
        for (vP = AP; vP !== sP; vP += fP)
          for (jP = SP; jP !== lP; jP += GP, yP += 3) zP[4 * (jP + IP * vP) + 3] = 255, zP[4 * (jP + IP * vP) + 2] = wP[yP + 0], zP[4 * (jP + IP * vP) + 1] = wP[yP + 1], zP[4 * (jP + IP * vP) + 0] = wP[yP + 2];
        return zP
      },
      _getImageData32bits: function(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        const wP = RP,
          IP = PP.width,
          gP = PP.height;
        let jP, vP, yP = 0;
        const zP = new Uint8Array(IP * gP * 4);
        for (vP = AP; vP !== sP; vP += fP)
          for (jP = SP; jP !== lP; jP += GP, yP += 4) zP[4 * (jP + IP * vP) + 2] = wP[yP + 0], zP[4 * (jP + IP * vP) + 1] = wP[yP + 1], zP[4 * (jP + IP * vP) + 0] = wP[yP + 2], zP[4 * (jP + IP * vP) + 3] = wP[yP + 3];
        return zP
      },
      _getImageDataGrey8bits: function(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        const wP = RP,
          IP = PP.width,
          gP = PP.height;
        let jP, vP, yP, zP = 0;
        const pP = new Uint8Array(IP * gP * 4);
        for (yP = AP; yP !== sP; yP += fP)
          for (vP = SP; vP !== lP; vP += GP, zP++) jP = wP[zP], pP[4 * (vP + IP * yP) + 0] = jP, pP[4 * (vP + IP * yP) + 1] = jP, pP[4 * (vP + IP * yP) + 2] = jP, pP[4 * (vP + IP * yP) + 3] = 255;
        return pP
      },
      _getImageDataGrey16bits: function(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        const wP = RP,
          IP = PP.width,
          gP = PP.height;
        let jP, vP, yP = 0;
        const zP = new Uint8Array(IP * gP * 4);
        for (vP = AP; vP !== sP; vP += fP)
          for (jP = SP; jP !== lP; jP += GP, yP += 2) zP[4 * (jP + IP * vP) + 0] = wP[yP + 0], zP[4 * (jP + IP * vP) + 1] = wP[yP + 0], zP[4 * (jP + IP * vP) + 2] = wP[yP + 0], zP[4 * (jP + IP * vP) + 3] = wP[yP + 1];
        return zP
      }
    };
    class GP {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(PP, JP, RP) {
        const AP = new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength),
          SP = fP(AP);
        RP(SP.width, SP.height, JP.generateMipMaps, !1, (() => {
          sP(JP, AP)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);