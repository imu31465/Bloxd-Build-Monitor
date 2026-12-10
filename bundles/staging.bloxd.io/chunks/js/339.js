export const id = 339;
export const ids = [339];
export const modules = {
  53842: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      _TGATextureLoader: () => dr
    });
    var mr = or(41230);

    function xr(rr) {
      let Wr = 0;
      return {
        id_length: rr[Wr++],
        colormap_type: rr[Wr++],
        image_type: rr[Wr++],
        colormap_index: rr[Wr++] | rr[Wr++] << 8,
        colormap_length: rr[Wr++] | rr[Wr++] << 8,
        colormap_size: rr[Wr++],
        origin: [rr[Wr++] | rr[Wr++] << 8, rr[Wr++] | rr[Wr++] << 8],
        width: rr[Wr++] | rr[Wr++] << 8,
        height: rr[Wr++] | rr[Wr++] << 8,
        pixel_size: rr[Wr++],
        flags: rr[17]
      }
    }

    function Vr(rr, Wr) {
      if (Wr.length < 19) return void mr.c.Error("Unable to load TGA file - Not enough data to contain header");
      let or = 18;
      const Vr = xr(Wr);
      if (Vr.id_length + or > Wr.length) return void mr.c.Error("Unable to load TGA file - Not enough data");
      or += Vr.id_length;
      let dr, Rr = !1,
        gr = !1,
        Xr = !1;
      switch (Vr.image_type) {
        case 9:
          Rr = !0;
        case 1:
          gr = !0;
          break;
        case 10:
          Rr = !0;
        case 2:
          break;
        case 11:
          Rr = !0;
        case 3:
          Xr = !0
      }
      const nr = Vr.pixel_size >> 3,
        Sr = Vr.width * Vr.height * nr;
      let Er, Br, Nr, Ur, zr, Dr, pr;
      if (gr && (Er = Wr.subarray(or, or += Vr.colormap_length * (Vr.colormap_size >> 3))), Rr) {
        let rr, mr, xr;
        dr = new Uint8Array(Sr);
        let Vr = 0;
        const Zr = new Uint8Array(nr);
        for (; or < Sr && Vr < Sr;)
          if (rr = Wr[or++], mr = 1 + (127 & rr), 128 & rr) {
            for (xr = 0; xr < nr; ++xr) Zr[xr] = Wr[or++];
            for (xr = 0; xr < mr; ++xr) dr.set(Zr, Vr + xr * nr);
            Vr += nr * mr
          } else {
            for (mr *= nr, xr = 0; xr < mr; ++xr) dr[Vr + xr] = Wr[or++];
            Vr += mr
          }
      } else dr = Wr.subarray(or, or + (gr ? Vr.width * Vr.height : Sr));
      switch ((48 & Vr.flags) >> 4) {
        default:
        case 2:
          Br = 0, Ur = 1, pr = Vr.width, Nr = 0, zr = 1, Dr = Vr.height;
          break;
        case 0:
          Br = 0, Ur = 1, pr = Vr.width, Nr = Vr.height - 1, zr = -1, Dr = -1;
          break;
        case 3:
          Br = Vr.width - 1, Ur = -1, pr = -1, Nr = 0, zr = 1, Dr = Vr.height;
          break;
        case 1:
          Br = Vr.width - 1, Ur = -1, pr = -1, Nr = Vr.height - 1, zr = -1, Dr = -1
      }
      const Kr = "_getImageData" + (Xr ? "Grey" : "") + Vr.pixel_size + "bits",
        Lr = Zr[Kr](Vr, Er, dr, Nr, zr, Dr, Br, Ur, pr);
      rr.pD()._uploadDataToTextureDirectly(rr, Lr)
    }
    const Zr = {
      GetTGAHeader: xr,
      UploadContent: Vr,
      _getImageData8bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
        const gr = or,
          Xr = Wr,
          nr = rr.width,
          Sr = rr.height;
        let Er, Br, Nr, Ur = 0;
        const zr = new Uint8Array(nr * Sr * 4);
        for (Nr = mr; Nr !== Vr; Nr += xr)
          for (Br = Zr; Br !== Rr; Br += dr, Ur++) Er = gr[Ur], zr[4 * (Br + nr * Nr) + 3] = 255, zr[4 * (Br + nr * Nr) + 2] = Xr[3 * Er + 0], zr[4 * (Br + nr * Nr) + 1] = Xr[3 * Er + 1], zr[4 * (Br + nr * Nr) + 0] = Xr[3 * Er + 2];
        return zr
      },
      _getImageData16bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
        const gr = or,
          Xr = rr.width,
          nr = rr.height;
        let Sr, Er, Br, Nr = 0;
        const Ur = new Uint8Array(Xr * nr * 4);
        for (Br = mr; Br !== Vr; Br += xr)
          for (Er = Zr; Er !== Rr; Er += dr, Nr += 2) {
            Sr = gr[Nr + 0] + (gr[Nr + 1] << 8);
            const rr = 255 * ((31744 & Sr) >> 10) / 31 | 0,
              Wr = 255 * ((992 & Sr) >> 5) / 31 | 0,
              or = 255 * (31 & Sr) / 31 | 0;
            Ur[4 * (Er + Xr * Br) + 0] = rr, Ur[4 * (Er + Xr * Br) + 1] = Wr, Ur[4 * (Er + Xr * Br) + 2] = or, Ur[4 * (Er + Xr * Br) + 3] = 32768 & Sr ? 0 : 255
          }
        return Ur
      },
      _getImageData24bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
        const gr = or,
          Xr = rr.width,
          nr = rr.height;
        let Sr, Er, Br = 0;
        const Nr = new Uint8Array(Xr * nr * 4);
        for (Er = mr; Er !== Vr; Er += xr)
          for (Sr = Zr; Sr !== Rr; Sr += dr, Br += 3) Nr[4 * (Sr + Xr * Er) + 3] = 255, Nr[4 * (Sr + Xr * Er) + 2] = gr[Br + 0], Nr[4 * (Sr + Xr * Er) + 1] = gr[Br + 1], Nr[4 * (Sr + Xr * Er) + 0] = gr[Br + 2];
        return Nr
      },
      _getImageData32bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
        const gr = or,
          Xr = rr.width,
          nr = rr.height;
        let Sr, Er, Br = 0;
        const Nr = new Uint8Array(Xr * nr * 4);
        for (Er = mr; Er !== Vr; Er += xr)
          for (Sr = Zr; Sr !== Rr; Sr += dr, Br += 4) Nr[4 * (Sr + Xr * Er) + 2] = gr[Br + 0], Nr[4 * (Sr + Xr * Er) + 1] = gr[Br + 1], Nr[4 * (Sr + Xr * Er) + 0] = gr[Br + 2], Nr[4 * (Sr + Xr * Er) + 3] = gr[Br + 3];
        return Nr
      },
      _getImageDataGrey8bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
        const gr = or,
          Xr = rr.width,
          nr = rr.height;
        let Sr, Er, Br, Nr = 0;
        const Ur = new Uint8Array(Xr * nr * 4);
        for (Br = mr; Br !== Vr; Br += xr)
          for (Er = Zr; Er !== Rr; Er += dr, Nr++) Sr = gr[Nr], Ur[4 * (Er + Xr * Br) + 0] = Sr, Ur[4 * (Er + Xr * Br) + 1] = Sr, Ur[4 * (Er + Xr * Br) + 2] = Sr, Ur[4 * (Er + Xr * Br) + 3] = 255;
        return Ur
      },
      _getImageDataGrey16bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
        const gr = or,
          Xr = rr.width,
          nr = rr.height;
        let Sr, Er, Br = 0;
        const Nr = new Uint8Array(Xr * nr * 4);
        for (Er = mr; Er !== Vr; Er += xr)
          for (Sr = Zr; Sr !== Rr; Sr += dr, Br += 2) Nr[4 * (Sr + Xr * Er) + 0] = gr[Br + 0], Nr[4 * (Sr + Xr * Er) + 1] = gr[Br + 0], Nr[4 * (Sr + Xr * Er) + 2] = gr[Br + 0], Nr[4 * (Sr + Xr * Er) + 3] = gr[Br + 1];
        return Nr
      }
    };
    class dr {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(rr, Wr, or) {
        const mr = new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength),
          Zr = xr(mr);
        or(Zr.width, Zr.height, Wr.generateMipMaps, !1, (() => {
          Vr(Wr, mr)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);