export const id = 381;
export const ids = [381];
export const modules = {
  55829: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      _TGATextureLoader: () => ik
    });
    var Xk = Ck(44041);

    function Sk(kk) {
      let ek = 0;
      return {
        id_length: kk[ek++],
        colormap_type: kk[ek++],
        image_type: kk[ek++],
        colormap_index: kk[ek++] | kk[ek++] << 8,
        colormap_length: kk[ek++] | kk[ek++] << 8,
        colormap_size: kk[ek++],
        origin: [kk[ek++] | kk[ek++] << 8, kk[ek++] | kk[ek++] << 8],
        width: kk[ek++] | kk[ek++] << 8,
        height: kk[ek++] | kk[ek++] << 8,
        pixel_size: kk[ek++],
        flags: kk[17]
      }
    }

    function Tk(kk, ek) {
      if (ek.length < 19) return void Xk.c.Error("Unable to load TGA file - Not enough data to contain header");
      let Ck = 18;
      const Tk = Sk(ek);
      if (Tk.id_length + Ck > ek.length) return void Xk.c.Error("Unable to load TGA file - Not enough data");
      Ck += Tk.id_length;
      let ik, Gk = !1,
        Vk = !1,
        Yk = !1;
      switch (Tk.image_type) {
        case 9:
          Gk = !0;
        case 1:
          Vk = !0;
          break;
        case 10:
          Gk = !0;
        case 2:
          break;
        case 11:
          Gk = !0;
        case 3:
          Yk = !0
      }
      const dk = Tk.pixel_size >> 3,
        uk = Tk.width * Tk.height * dk;
      let Kk, Qk, Jk, Pk, xk, ck, Ak;
      if (Vk && (Kk = ek.subarray(Ck, Ck += Tk.colormap_length * (Tk.colormap_size >> 3))), Gk) {
        let kk, Xk, Sk;
        ik = new Uint8Array(uk);
        let Tk = 0;
        const wk = new Uint8Array(dk);
        for (; Ck < uk && Tk < uk;)
          if (kk = ek[Ck++], Xk = 1 + (127 & kk), 128 & kk) {
            for (Sk = 0; Sk < dk; ++Sk) wk[Sk] = ek[Ck++];
            for (Sk = 0; Sk < Xk; ++Sk) ik.set(wk, Tk + Sk * dk);
            Tk += dk * Xk
          } else {
            for (Xk *= dk, Sk = 0; Sk < Xk; ++Sk) ik[Tk + Sk] = ek[Ck++];
            Tk += Xk
          }
      } else ik = ek.subarray(Ck, Ck + (Vk ? Tk.width * Tk.height : uk));
      switch ((48 & Tk.flags) >> 4) {
        default:
        case 2:
          Qk = 0, Pk = 1, Ak = Tk.width, Jk = 0, xk = 1, ck = Tk.height;
          break;
        case 0:
          Qk = 0, Pk = 1, Ak = Tk.width, Jk = Tk.height - 1, xk = -1, ck = -1;
          break;
        case 3:
          Qk = Tk.width - 1, Pk = -1, Ak = -1, Jk = 0, xk = 1, ck = Tk.height;
          break;
        case 1:
          Qk = Tk.width - 1, Pk = -1, Ak = -1, Jk = Tk.height - 1, xk = -1, ck = -1
      }
      const yk = "_getImageData" + (Yk ? "Grey" : "") + Tk.pixel_size + "bits",
        Uk = wk[yk](Tk, Kk, ik, Jk, xk, ck, Qk, Pk, Ak);
      kk.xJ()._uploadDataToTextureDirectly(kk, Uk)
    }
    const wk = {
      GetTGAHeader: Sk,
      UploadContent: Tk,
      _getImageData8bits: function(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) {
        const Vk = Ck,
          Yk = ek,
          dk = kk.width,
          uk = kk.height;
        let Kk, Qk, Jk, Pk = 0;
        const xk = new Uint8Array(dk * uk * 4);
        for (Jk = Xk; Jk !== Tk; Jk += Sk)
          for (Qk = wk; Qk !== Gk; Qk += ik, Pk++) Kk = Vk[Pk], xk[4 * (Qk + dk * Jk) + 3] = 255, xk[4 * (Qk + dk * Jk) + 2] = Yk[3 * Kk + 0], xk[4 * (Qk + dk * Jk) + 1] = Yk[3 * Kk + 1], xk[4 * (Qk + dk * Jk) + 0] = Yk[3 * Kk + 2];
        return xk
      },
      _getImageData16bits: function(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) {
        const Vk = Ck,
          Yk = kk.width,
          dk = kk.height;
        let uk, Kk, Qk, Jk = 0;
        const Pk = new Uint8Array(Yk * dk * 4);
        for (Qk = Xk; Qk !== Tk; Qk += Sk)
          for (Kk = wk; Kk !== Gk; Kk += ik, Jk += 2) {
            uk = Vk[Jk + 0] + (Vk[Jk + 1] << 8);
            const kk = 255 * ((31744 & uk) >> 10) / 31 | 0,
              ek = 255 * ((992 & uk) >> 5) / 31 | 0,
              Ck = 255 * (31 & uk) / 31 | 0;
            Pk[4 * (Kk + Yk * Qk) + 0] = kk, Pk[4 * (Kk + Yk * Qk) + 1] = ek, Pk[4 * (Kk + Yk * Qk) + 2] = Ck, Pk[4 * (Kk + Yk * Qk) + 3] = 32768 & uk ? 0 : 255
          }
        return Pk
      },
      _getImageData24bits: function(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) {
        const Vk = Ck,
          Yk = kk.width,
          dk = kk.height;
        let uk, Kk, Qk = 0;
        const Jk = new Uint8Array(Yk * dk * 4);
        for (Kk = Xk; Kk !== Tk; Kk += Sk)
          for (uk = wk; uk !== Gk; uk += ik, Qk += 3) Jk[4 * (uk + Yk * Kk) + 3] = 255, Jk[4 * (uk + Yk * Kk) + 2] = Vk[Qk + 0], Jk[4 * (uk + Yk * Kk) + 1] = Vk[Qk + 1], Jk[4 * (uk + Yk * Kk) + 0] = Vk[Qk + 2];
        return Jk
      },
      _getImageData32bits: function(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) {
        const Vk = Ck,
          Yk = kk.width,
          dk = kk.height;
        let uk, Kk, Qk = 0;
        const Jk = new Uint8Array(Yk * dk * 4);
        for (Kk = Xk; Kk !== Tk; Kk += Sk)
          for (uk = wk; uk !== Gk; uk += ik, Qk += 4) Jk[4 * (uk + Yk * Kk) + 2] = Vk[Qk + 0], Jk[4 * (uk + Yk * Kk) + 1] = Vk[Qk + 1], Jk[4 * (uk + Yk * Kk) + 0] = Vk[Qk + 2], Jk[4 * (uk + Yk * Kk) + 3] = Vk[Qk + 3];
        return Jk
      },
      _getImageDataGrey8bits: function(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) {
        const Vk = Ck,
          Yk = kk.width,
          dk = kk.height;
        let uk, Kk, Qk, Jk = 0;
        const Pk = new Uint8Array(Yk * dk * 4);
        for (Qk = Xk; Qk !== Tk; Qk += Sk)
          for (Kk = wk; Kk !== Gk; Kk += ik, Jk++) uk = Vk[Jk], Pk[4 * (Kk + Yk * Qk) + 0] = uk, Pk[4 * (Kk + Yk * Qk) + 1] = uk, Pk[4 * (Kk + Yk * Qk) + 2] = uk, Pk[4 * (Kk + Yk * Qk) + 3] = 255;
        return Pk
      },
      _getImageDataGrey16bits: function(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) {
        const Vk = Ck,
          Yk = kk.width,
          dk = kk.height;
        let uk, Kk, Qk = 0;
        const Jk = new Uint8Array(Yk * dk * 4);
        for (Kk = Xk; Kk !== Tk; Kk += Sk)
          for (uk = wk; uk !== Gk; uk += ik, Qk += 2) Jk[4 * (uk + Yk * Kk) + 0] = Vk[Qk + 0], Jk[4 * (uk + Yk * Kk) + 1] = Vk[Qk + 0], Jk[4 * (uk + Yk * Kk) + 2] = Vk[Qk + 0], Jk[4 * (uk + Yk * Kk) + 3] = Vk[Qk + 1];
        return Jk
      }
    };
    class ik {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(kk, ek, Ck) {
        const Xk = new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength),
          wk = Sk(Xk);
        Ck(wk.width, wk.height, ek.generateMipMaps, !1, (() => {
          Tk(ek, Xk)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);