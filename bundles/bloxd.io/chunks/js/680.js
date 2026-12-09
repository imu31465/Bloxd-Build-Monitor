export const id = 680;
export const ids = [680];
export const modules = {
  58025: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      _TGATextureLoader: () => Ut
    });
    var Lt = ht(42964);

    function Rt(tt) {
      let pt = 0;
      return {
        id_length: tt[pt++],
        colormap_type: tt[pt++],
        image_type: tt[pt++],
        colormap_index: tt[pt++] | tt[pt++] << 8,
        colormap_length: tt[pt++] | tt[pt++] << 8,
        colormap_size: tt[pt++],
        origin: [tt[pt++] | tt[pt++] << 8, tt[pt++] | tt[pt++] << 8],
        width: tt[pt++] | tt[pt++] << 8,
        height: tt[pt++] | tt[pt++] << 8,
        pixel_size: tt[pt++],
        flags: tt[17]
      }
    }

    function At(tt, pt) {
      if (pt.length < 19) return void Lt.c.Error("Unable to load TGA file - Not enough data to contain header");
      let ht = 18;
      const At = Rt(pt);
      if (At.id_length + ht > pt.length) return void Lt.c.Error("Unable to load TGA file - Not enough data");
      ht += At.id_length;
      let Ut, Gt = !1,
        et = !1,
        kt = !1;
      switch (At.image_type) {
        case 9:
          Gt = !0;
        case 1:
          et = !0;
          break;
        case 10:
          Gt = !0;
        case 2:
          break;
        case 11:
          Gt = !0;
        case 3:
          kt = !0
      }
      const mt = At.pixel_size >> 3,
        Tt = At.width * At.height * mt;
      let Ot, rt, ft, Kt, it, qt, ot;
      if (et && (Ot = pt.subarray(ht, ht += At.colormap_length * (At.colormap_size >> 3))), Gt) {
        let tt, Lt, Rt;
        Ut = new Uint8Array(Tt);
        let At = 0;
        const bt = new Uint8Array(mt);
        for (; ht < Tt && At < Tt;)
          if (tt = pt[ht++], Lt = 1 + (127 & tt), 128 & tt) {
            for (Rt = 0; Rt < mt; ++Rt) bt[Rt] = pt[ht++];
            for (Rt = 0; Rt < Lt; ++Rt) Ut.set(bt, At + Rt * mt);
            At += mt * Lt
          } else {
            for (Lt *= mt, Rt = 0; Rt < Lt; ++Rt) Ut[At + Rt] = pt[ht++];
            At += Lt
          }
      } else Ut = pt.subarray(ht, ht + (et ? At.width * At.height : Tt));
      switch ((48 & At.flags) >> 4) {
        default:
        case 2:
          rt = 0, Kt = 1, ot = At.width, ft = 0, it = 1, qt = At.height;
          break;
        case 0:
          rt = 0, Kt = 1, ot = At.width, ft = At.height - 1, it = -1, qt = -1;
          break;
        case 3:
          rt = At.width - 1, Kt = -1, ot = -1, ft = 0, it = 1, qt = At.height;
          break;
        case 1:
          rt = At.width - 1, Kt = -1, ot = -1, ft = At.height - 1, it = -1, qt = -1
      }
      const It = "_getImageData" + (kt ? "Grey" : "") + At.pixel_size + "bits",
        Qt = bt[It](At, Ot, Ut, ft, it, qt, rt, Kt, ot);
      tt.Vr()._uploadDataToTextureDirectly(tt, Qt)
    }
    const bt = {
      GetTGAHeader: Rt,
      UploadContent: At,
      _getImageData8bits: function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        const et = ht,
          kt = pt,
          mt = tt.width,
          Tt = tt.height;
        let Ot, rt, ft, Kt = 0;
        const it = new Uint8Array(mt * Tt * 4);
        for (ft = Lt; ft !== At; ft += Rt)
          for (rt = bt; rt !== Gt; rt += Ut, Kt++) Ot = et[Kt], it[4 * (rt + mt * ft) + 3] = 255, it[4 * (rt + mt * ft) + 2] = kt[3 * Ot + 0], it[4 * (rt + mt * ft) + 1] = kt[3 * Ot + 1], it[4 * (rt + mt * ft) + 0] = kt[3 * Ot + 2];
        return it
      },
      _getImageData16bits: function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        const et = ht,
          kt = tt.width,
          mt = tt.height;
        let Tt, Ot, rt, ft = 0;
        const Kt = new Uint8Array(kt * mt * 4);
        for (rt = Lt; rt !== At; rt += Rt)
          for (Ot = bt; Ot !== Gt; Ot += Ut, ft += 2) {
            Tt = et[ft + 0] + (et[ft + 1] << 8);
            const tt = 255 * ((31744 & Tt) >> 10) / 31 | 0,
              pt = 255 * ((992 & Tt) >> 5) / 31 | 0,
              ht = 255 * (31 & Tt) / 31 | 0;
            Kt[4 * (Ot + kt * rt) + 0] = tt, Kt[4 * (Ot + kt * rt) + 1] = pt, Kt[4 * (Ot + kt * rt) + 2] = ht, Kt[4 * (Ot + kt * rt) + 3] = 32768 & Tt ? 0 : 255
          }
        return Kt
      },
      _getImageData24bits: function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        const et = ht,
          kt = tt.width,
          mt = tt.height;
        let Tt, Ot, rt = 0;
        const ft = new Uint8Array(kt * mt * 4);
        for (Ot = Lt; Ot !== At; Ot += Rt)
          for (Tt = bt; Tt !== Gt; Tt += Ut, rt += 3) ft[4 * (Tt + kt * Ot) + 3] = 255, ft[4 * (Tt + kt * Ot) + 2] = et[rt + 0], ft[4 * (Tt + kt * Ot) + 1] = et[rt + 1], ft[4 * (Tt + kt * Ot) + 0] = et[rt + 2];
        return ft
      },
      _getImageData32bits: function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        const et = ht,
          kt = tt.width,
          mt = tt.height;
        let Tt, Ot, rt = 0;
        const ft = new Uint8Array(kt * mt * 4);
        for (Ot = Lt; Ot !== At; Ot += Rt)
          for (Tt = bt; Tt !== Gt; Tt += Ut, rt += 4) ft[4 * (Tt + kt * Ot) + 2] = et[rt + 0], ft[4 * (Tt + kt * Ot) + 1] = et[rt + 1], ft[4 * (Tt + kt * Ot) + 0] = et[rt + 2], ft[4 * (Tt + kt * Ot) + 3] = et[rt + 3];
        return ft
      },
      _getImageDataGrey8bits: function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        const et = ht,
          kt = tt.width,
          mt = tt.height;
        let Tt, Ot, rt, ft = 0;
        const Kt = new Uint8Array(kt * mt * 4);
        for (rt = Lt; rt !== At; rt += Rt)
          for (Ot = bt; Ot !== Gt; Ot += Ut, ft++) Tt = et[ft], Kt[4 * (Ot + kt * rt) + 0] = Tt, Kt[4 * (Ot + kt * rt) + 1] = Tt, Kt[4 * (Ot + kt * rt) + 2] = Tt, Kt[4 * (Ot + kt * rt) + 3] = 255;
        return Kt
      },
      _getImageDataGrey16bits: function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        const et = ht,
          kt = tt.width,
          mt = tt.height;
        let Tt, Ot, rt = 0;
        const ft = new Uint8Array(kt * mt * 4);
        for (Ot = Lt; Ot !== At; Ot += Rt)
          for (Tt = bt; Tt !== Gt; Tt += Ut, rt += 2) ft[4 * (Tt + kt * Ot) + 0] = et[rt + 0], ft[4 * (Tt + kt * Ot) + 1] = et[rt + 0], ft[4 * (Tt + kt * Ot) + 2] = et[rt + 0], ft[4 * (Tt + kt * Ot) + 3] = et[rt + 1];
        return ft
      }
    };
    class Ut {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(tt, pt, ht) {
        const Lt = new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength),
          bt = Rt(Lt);
        ht(bt.width, bt.height, pt.generateMipMaps, !1, (() => {
          At(pt, Lt)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);