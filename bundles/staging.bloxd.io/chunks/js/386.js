export const id = 386;
export const ids = [386];
export const modules = {
  55912: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      _TGATextureLoader: () => Tk
    });
    var rk = jk(43185);

    function Yk(kk) {
      let Rk = 0;
      return {
        id_length: kk[Rk++],
        colormap_type: kk[Rk++],
        image_type: kk[Rk++],
        colormap_index: kk[Rk++] | kk[Rk++] << 8,
        colormap_length: kk[Rk++] | kk[Rk++] << 8,
        colormap_size: kk[Rk++],
        origin: [kk[Rk++] | kk[Rk++] << 8, kk[Rk++] | kk[Rk++] << 8],
        width: kk[Rk++] | kk[Rk++] << 8,
        height: kk[Rk++] | kk[Rk++] << 8,
        pixel_size: kk[Rk++],
        flags: kk[17]
      }
    }

    function Qk(kk, Rk) {
      if (Rk.length < 19) return void rk.b.Error("Unable to load TGA file - Not enough data to contain header");
      let jk = 18;
      const Qk = Yk(Rk);
      if (Qk.id_length + jk > Rk.length) return void rk.b.Error("Unable to load TGA file - Not enough data");
      jk += Qk.id_length;
      let Tk, ck = !1,
        yk = !1,
        Uk = !1;
      switch (Qk.image_type) {
        case 9:
          ck = !0;
        case 1:
          yk = !0;
          break;
        case 10:
          ck = !0;
        case 2:
          break;
        case 11:
          ck = !0;
        case 3:
          Uk = !0
      }
      const Ak = Qk.pixel_size >> 3,
        Ck = Qk.width * Qk.height * Ak;
      let Ek, Gk, Lk, Dk, bk, Bk, Ik;
      if (yk && (Ek = Rk.subarray(jk, jk += Qk.colormap_length * (Qk.colormap_size >> 3))), ck) {
        let kk, rk, Yk;
        Tk = new Uint8Array(Ck);
        let Qk = 0;
        const wk = new Uint8Array(Ak);
        for (; jk < Ck && Qk < Ck;)
          if (kk = Rk[jk++], rk = 1 + (127 & kk), 128 & kk) {
            for (Yk = 0; Yk < Ak; ++Yk) wk[Yk] = Rk[jk++];
            for (Yk = 0; Yk < rk; ++Yk) Tk.set(wk, Qk + Yk * Ak);
            Qk += Ak * rk
          } else {
            for (rk *= Ak, Yk = 0; Yk < rk; ++Yk) Tk[Qk + Yk] = Rk[jk++];
            Qk += rk
          }
      } else Tk = Rk.subarray(jk, jk + (yk ? Qk.width * Qk.height : Ck));
      switch ((48 & Qk.flags) >> 4) {
        default:
        case 2:
          Gk = 0, Dk = 1, Ik = Qk.width, Lk = 0, bk = 1, Bk = Qk.height;
          break;
        case 0:
          Gk = 0, Dk = 1, Ik = Qk.width, Lk = Qk.height - 1, bk = -1, Bk = -1;
          break;
        case 3:
          Gk = Qk.width - 1, Dk = -1, Ik = -1, Lk = 0, bk = 1, Bk = Qk.height;
          break;
        case 1:
          Gk = Qk.width - 1, Dk = -1, Ik = -1, Lk = Qk.height - 1, bk = -1, Bk = -1
      }
      const dk = "_getImageData" + (Uk ? "Grey" : "") + Qk.pixel_size + "bits",
        lk = wk[dk](Qk, Ek, Tk, Lk, bk, Bk, Gk, Dk, Ik);
      kk.YB()._uploadDataToTextureDirectly(kk, lk)
    }
    const wk = {
      GetTGAHeader: Yk,
      UploadContent: Qk,
      _getImageData8bits: function(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
        const yk = jk,
          Uk = Rk,
          Ak = kk.width,
          Ck = kk.height;
        let Ek, Gk, Lk, Dk = 0;
        const bk = new Uint8Array(Ak * Ck * 4);
        for (Lk = rk; Lk !== Qk; Lk += Yk)
          for (Gk = wk; Gk !== ck; Gk += Tk, Dk++) Ek = yk[Dk], bk[4 * (Gk + Ak * Lk) + 3] = 255, bk[4 * (Gk + Ak * Lk) + 2] = Uk[3 * Ek + 0], bk[4 * (Gk + Ak * Lk) + 1] = Uk[3 * Ek + 1], bk[4 * (Gk + Ak * Lk) + 0] = Uk[3 * Ek + 2];
        return bk
      },
      _getImageData16bits: function(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
        const yk = jk,
          Uk = kk.width,
          Ak = kk.height;
        let Ck, Ek, Gk, Lk = 0;
        const Dk = new Uint8Array(Uk * Ak * 4);
        for (Gk = rk; Gk !== Qk; Gk += Yk)
          for (Ek = wk; Ek !== ck; Ek += Tk, Lk += 2) {
            Ck = yk[Lk + 0] + (yk[Lk + 1] << 8);
            const kk = 255 * ((31744 & Ck) >> 10) / 31 | 0,
              Rk = 255 * ((992 & Ck) >> 5) / 31 | 0,
              jk = 255 * (31 & Ck) / 31 | 0;
            Dk[4 * (Ek + Uk * Gk) + 0] = kk, Dk[4 * (Ek + Uk * Gk) + 1] = Rk, Dk[4 * (Ek + Uk * Gk) + 2] = jk, Dk[4 * (Ek + Uk * Gk) + 3] = 32768 & Ck ? 0 : 255
          }
        return Dk
      },
      _getImageData24bits: function(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
        const yk = jk,
          Uk = kk.width,
          Ak = kk.height;
        let Ck, Ek, Gk = 0;
        const Lk = new Uint8Array(Uk * Ak * 4);
        for (Ek = rk; Ek !== Qk; Ek += Yk)
          for (Ck = wk; Ck !== ck; Ck += Tk, Gk += 3) Lk[4 * (Ck + Uk * Ek) + 3] = 255, Lk[4 * (Ck + Uk * Ek) + 2] = yk[Gk + 0], Lk[4 * (Ck + Uk * Ek) + 1] = yk[Gk + 1], Lk[4 * (Ck + Uk * Ek) + 0] = yk[Gk + 2];
        return Lk
      },
      _getImageData32bits: function(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
        const yk = jk,
          Uk = kk.width,
          Ak = kk.height;
        let Ck, Ek, Gk = 0;
        const Lk = new Uint8Array(Uk * Ak * 4);
        for (Ek = rk; Ek !== Qk; Ek += Yk)
          for (Ck = wk; Ck !== ck; Ck += Tk, Gk += 4) Lk[4 * (Ck + Uk * Ek) + 2] = yk[Gk + 0], Lk[4 * (Ck + Uk * Ek) + 1] = yk[Gk + 1], Lk[4 * (Ck + Uk * Ek) + 0] = yk[Gk + 2], Lk[4 * (Ck + Uk * Ek) + 3] = yk[Gk + 3];
        return Lk
      },
      _getImageDataGrey8bits: function(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
        const yk = jk,
          Uk = kk.width,
          Ak = kk.height;
        let Ck, Ek, Gk, Lk = 0;
        const Dk = new Uint8Array(Uk * Ak * 4);
        for (Gk = rk; Gk !== Qk; Gk += Yk)
          for (Ek = wk; Ek !== ck; Ek += Tk, Lk++) Ck = yk[Lk], Dk[4 * (Ek + Uk * Gk) + 0] = Ck, Dk[4 * (Ek + Uk * Gk) + 1] = Ck, Dk[4 * (Ek + Uk * Gk) + 2] = Ck, Dk[4 * (Ek + Uk * Gk) + 3] = 255;
        return Dk
      },
      _getImageDataGrey16bits: function(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
        const yk = jk,
          Uk = kk.width,
          Ak = kk.height;
        let Ck, Ek, Gk = 0;
        const Lk = new Uint8Array(Uk * Ak * 4);
        for (Ek = rk; Ek !== Qk; Ek += Yk)
          for (Ck = wk; Ck !== ck; Ck += Tk, Gk += 2) Lk[4 * (Ck + Uk * Ek) + 0] = yk[Gk + 0], Lk[4 * (Ck + Uk * Ek) + 1] = yk[Gk + 0], Lk[4 * (Ck + Uk * Ek) + 2] = yk[Gk + 0], Lk[4 * (Ck + Uk * Ek) + 3] = yk[Gk + 1];
        return Lk
      }
    };
    class Tk {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(kk, Rk, jk) {
        const rk = new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength),
          wk = Yk(rk);
        jk(wk.width, wk.height, Rk.generateMipMaps, !1, (() => {
          Qk(Rk, rk)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);