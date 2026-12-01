export const id = 648;
export const ids = [648];
export const modules = {
  55117: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      _TGATextureLoader: () => br
    });
    var pr = tr(41029);

    function sr(rr) {
      let Lr = 0;
      return {
        id_length: rr[Lr++],
        colormap_type: rr[Lr++],
        image_type: rr[Lr++],
        colormap_index: rr[Lr++] | rr[Lr++] << 8,
        colormap_length: rr[Lr++] | rr[Lr++] << 8,
        colormap_size: rr[Lr++],
        origin: [rr[Lr++] | rr[Lr++] << 8, rr[Lr++] | rr[Lr++] << 8],
        width: rr[Lr++] | rr[Lr++] << 8,
        height: rr[Lr++] | rr[Lr++] << 8,
        pixel_size: rr[Lr++],
        flags: rr[17]
      }
    }

    function Kr(rr, Lr) {
      if (Lr.length < 19) return void pr.b.Error("Unable to load TGA file - Not enough data to contain header");
      let tr = 18;
      const Kr = sr(Lr);
      if (Kr.id_length + tr > Lr.length) return void pr.b.Error("Unable to load TGA file - Not enough data");
      tr += Kr.id_length;
      let br, kr = !1,
        Sr = !1,
        Rr = !1;
      switch (Kr.image_type) {
        case 9:
          kr = !0;
        case 1:
          Sr = !0;
          break;
        case 10:
          kr = !0;
        case 2:
          break;
        case 11:
          kr = !0;
        case 3:
          Rr = !0
      }
      const Nr = Kr.pixel_size >> 3,
        yr = Kr.width * Kr.height * Nr;
      let qr, Br, ar, er, Zr, vr, wr;
      if (Sr && (qr = Lr.subarray(tr, tr += Kr.colormap_length * (Kr.colormap_size >> 3))), kr) {
        let rr, pr, sr;
        br = new Uint8Array(yr);
        let Kr = 0;
        const Cr = new Uint8Array(Nr);
        for (; tr < yr && Kr < yr;)
          if (rr = Lr[tr++], pr = 1 + (127 & rr), 128 & rr) {
            for (sr = 0; sr < Nr; ++sr) Cr[sr] = Lr[tr++];
            for (sr = 0; sr < pr; ++sr) br.set(Cr, Kr + sr * Nr);
            Kr += Nr * pr
          } else {
            for (pr *= Nr, sr = 0; sr < pr; ++sr) br[Kr + sr] = Lr[tr++];
            Kr += pr
          }
      } else br = Lr.subarray(tr, tr + (Sr ? Kr.width * Kr.height : yr));
      switch ((48 & Kr.flags) >> 4) {
        default:
        case 2:
          Br = 0, er = 1, wr = Kr.width, ar = 0, Zr = 1, vr = Kr.height;
          break;
        case 0:
          Br = 0, er = 1, wr = Kr.width, ar = Kr.height - 1, Zr = -1, vr = -1;
          break;
        case 3:
          Br = Kr.width - 1, er = -1, wr = -1, ar = 0, Zr = 1, vr = Kr.height;
          break;
        case 1:
          Br = Kr.width - 1, er = -1, wr = -1, ar = Kr.height - 1, Zr = -1, vr = -1
      }
      const xr = "_getImageData" + (Rr ? "Grey" : "") + Kr.pixel_size + "bits",
        jr = Cr[xr](Kr, qr, br, ar, Zr, vr, Br, er, wr);
      rr.zB()._uploadDataToTextureDirectly(rr, jr)
    }
    const Cr = {
      GetTGAHeader: sr,
      UploadContent: Kr,
      _getImageData8bits: function(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        const Sr = tr,
          Rr = Lr,
          Nr = rr.width,
          yr = rr.height;
        let qr, Br, ar, er = 0;
        const Zr = new Uint8Array(Nr * yr * 4);
        for (ar = pr; ar !== Kr; ar += sr)
          for (Br = Cr; Br !== kr; Br += br, er++) qr = Sr[er], Zr[4 * (Br + Nr * ar) + 3] = 255, Zr[4 * (Br + Nr * ar) + 2] = Rr[3 * qr + 0], Zr[4 * (Br + Nr * ar) + 1] = Rr[3 * qr + 1], Zr[4 * (Br + Nr * ar) + 0] = Rr[3 * qr + 2];
        return Zr
      },
      _getImageData16bits: function(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        const Sr = tr,
          Rr = rr.width,
          Nr = rr.height;
        let yr, qr, Br, ar = 0;
        const er = new Uint8Array(Rr * Nr * 4);
        for (Br = pr; Br !== Kr; Br += sr)
          for (qr = Cr; qr !== kr; qr += br, ar += 2) {
            yr = Sr[ar + 0] + (Sr[ar + 1] << 8);
            const rr = 255 * ((31744 & yr) >> 10) / 31 | 0,
              Lr = 255 * ((992 & yr) >> 5) / 31 | 0,
              tr = 255 * (31 & yr) / 31 | 0;
            er[4 * (qr + Rr * Br) + 0] = rr, er[4 * (qr + Rr * Br) + 1] = Lr, er[4 * (qr + Rr * Br) + 2] = tr, er[4 * (qr + Rr * Br) + 3] = 32768 & yr ? 0 : 255
          }
        return er
      },
      _getImageData24bits: function(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        const Sr = tr,
          Rr = rr.width,
          Nr = rr.height;
        let yr, qr, Br = 0;
        const ar = new Uint8Array(Rr * Nr * 4);
        for (qr = pr; qr !== Kr; qr += sr)
          for (yr = Cr; yr !== kr; yr += br, Br += 3) ar[4 * (yr + Rr * qr) + 3] = 255, ar[4 * (yr + Rr * qr) + 2] = Sr[Br + 0], ar[4 * (yr + Rr * qr) + 1] = Sr[Br + 1], ar[4 * (yr + Rr * qr) + 0] = Sr[Br + 2];
        return ar
      },
      _getImageData32bits: function(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        const Sr = tr,
          Rr = rr.width,
          Nr = rr.height;
        let yr, qr, Br = 0;
        const ar = new Uint8Array(Rr * Nr * 4);
        for (qr = pr; qr !== Kr; qr += sr)
          for (yr = Cr; yr !== kr; yr += br, Br += 4) ar[4 * (yr + Rr * qr) + 2] = Sr[Br + 0], ar[4 * (yr + Rr * qr) + 1] = Sr[Br + 1], ar[4 * (yr + Rr * qr) + 0] = Sr[Br + 2], ar[4 * (yr + Rr * qr) + 3] = Sr[Br + 3];
        return ar
      },
      _getImageDataGrey8bits: function(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        const Sr = tr,
          Rr = rr.width,
          Nr = rr.height;
        let yr, qr, Br, ar = 0;
        const er = new Uint8Array(Rr * Nr * 4);
        for (Br = pr; Br !== Kr; Br += sr)
          for (qr = Cr; qr !== kr; qr += br, ar++) yr = Sr[ar], er[4 * (qr + Rr * Br) + 0] = yr, er[4 * (qr + Rr * Br) + 1] = yr, er[4 * (qr + Rr * Br) + 2] = yr, er[4 * (qr + Rr * Br) + 3] = 255;
        return er
      },
      _getImageDataGrey16bits: function(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        const Sr = tr,
          Rr = rr.width,
          Nr = rr.height;
        let yr, qr, Br = 0;
        const ar = new Uint8Array(Rr * Nr * 4);
        for (qr = pr; qr !== Kr; qr += sr)
          for (yr = Cr; yr !== kr; yr += br, Br += 2) ar[4 * (yr + Rr * qr) + 0] = Sr[Br + 0], ar[4 * (yr + Rr * qr) + 1] = Sr[Br + 0], ar[4 * (yr + Rr * qr) + 2] = Sr[Br + 0], ar[4 * (yr + Rr * qr) + 3] = Sr[Br + 1];
        return ar
      }
    };
    class br {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(rr, Lr, tr) {
        const pr = new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength),
          Cr = sr(pr);
        tr(Cr.width, Cr.height, Lr.generateMipMaps, !1, (() => {
          Kr(Lr, pr)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);