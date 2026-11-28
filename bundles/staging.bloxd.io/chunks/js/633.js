export const id = 633;
export const ids = [633];
export const modules = {
  54243: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      _TGATextureLoader: () => Dt
    });
    var dt = bt(40187);

    function qt(tt) {
      let jt = 0;
      return {
        id_length: tt[jt++],
        colormap_type: tt[jt++],
        image_type: tt[jt++],
        colormap_index: tt[jt++] | tt[jt++] << 8,
        colormap_length: tt[jt++] | tt[jt++] << 8,
        colormap_size: tt[jt++],
        origin: [tt[jt++] | tt[jt++] << 8, tt[jt++] | tt[jt++] << 8],
        width: tt[jt++] | tt[jt++] << 8,
        height: tt[jt++] | tt[jt++] << 8,
        pixel_size: tt[jt++],
        flags: tt[17]
      }
    }

    function Kt(tt, jt) {
      if (jt.length < 19) return void dt.d.Error("Unable to load TGA file - Not enough data to contain header");
      let bt = 18;
      const Kt = qt(jt);
      if (Kt.id_length + bt > jt.length) return void dt.d.Error("Unable to load TGA file - Not enough data");
      bt += Kt.id_length;
      let Dt, Qt = !1,
        Ct = !1,
        Jt = !1;
      switch (Kt.image_type) {
        case 9:
          Qt = !0;
        case 1:
          Ct = !0;
          break;
        case 10:
          Qt = !0;
        case 2:
          break;
        case 11:
          Qt = !0;
        case 3:
          Jt = !0
      }
      const Vt = Kt.pixel_size >> 3,
        pt = Kt.width * Kt.height * Vt;
      let It, Tt, nt, ot, rt, it, Rt;
      if (Ct && (It = jt.subarray(bt, bt += Kt.colormap_length * (Kt.colormap_size >> 3))), Qt) {
        let tt, dt, qt;
        Dt = new Uint8Array(pt);
        let Kt = 0;
        const Wt = new Uint8Array(Vt);
        for (; bt < pt && Kt < pt;)
          if (tt = jt[bt++], dt = 1 + (127 & tt), 128 & tt) {
            for (qt = 0; qt < Vt; ++qt) Wt[qt] = jt[bt++];
            for (qt = 0; qt < dt; ++qt) Dt.set(Wt, Kt + qt * Vt);
            Kt += Vt * dt
          } else {
            for (dt *= Vt, qt = 0; qt < dt; ++qt) Dt[Kt + qt] = jt[bt++];
            Kt += dt
          }
      } else Dt = jt.subarray(bt, bt + (Ct ? Kt.width * Kt.height : pt));
      switch ((48 & Kt.flags) >> 4) {
        default:
        case 2:
          Tt = 0, ot = 1, Rt = Kt.width, nt = 0, rt = 1, it = Kt.height;
          break;
        case 0:
          Tt = 0, ot = 1, Rt = Kt.width, nt = Kt.height - 1, rt = -1, it = -1;
          break;
        case 3:
          Tt = Kt.width - 1, ot = -1, Rt = -1, nt = 0, rt = 1, it = Kt.height;
          break;
        case 1:
          Tt = Kt.width - 1, ot = -1, Rt = -1, nt = Kt.height - 1, rt = -1, it = -1
      }
      const zt = "_getImageData" + (Jt ? "Grey" : "") + Kt.pixel_size + "bits",
        lt = Wt[zt](Kt, It, Dt, nt, rt, it, Tt, ot, Rt);
      tt.HI()._uploadDataToTextureDirectly(tt, lt)
    }
    const Wt = {
      GetTGAHeader: qt,
      UploadContent: Kt,
      _getImageData8bits: function(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        const Ct = bt,
          Jt = jt,
          Vt = tt.width,
          pt = tt.height;
        let It, Tt, nt, ot = 0;
        const rt = new Uint8Array(Vt * pt * 4);
        for (nt = dt; nt !== Kt; nt += qt)
          for (Tt = Wt; Tt !== Qt; Tt += Dt, ot++) It = Ct[ot], rt[4 * (Tt + Vt * nt) + 3] = 255, rt[4 * (Tt + Vt * nt) + 2] = Jt[3 * It + 0], rt[4 * (Tt + Vt * nt) + 1] = Jt[3 * It + 1], rt[4 * (Tt + Vt * nt) + 0] = Jt[3 * It + 2];
        return rt
      },
      _getImageData16bits: function(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        const Ct = bt,
          Jt = tt.width,
          Vt = tt.height;
        let pt, It, Tt, nt = 0;
        const ot = new Uint8Array(Jt * Vt * 4);
        for (Tt = dt; Tt !== Kt; Tt += qt)
          for (It = Wt; It !== Qt; It += Dt, nt += 2) {
            pt = Ct[nt + 0] + (Ct[nt + 1] << 8);
            const tt = 255 * ((31744 & pt) >> 10) / 31 | 0,
              jt = 255 * ((992 & pt) >> 5) / 31 | 0,
              bt = 255 * (31 & pt) / 31 | 0;
            ot[4 * (It + Jt * Tt) + 0] = tt, ot[4 * (It + Jt * Tt) + 1] = jt, ot[4 * (It + Jt * Tt) + 2] = bt, ot[4 * (It + Jt * Tt) + 3] = 32768 & pt ? 0 : 255
          }
        return ot
      },
      _getImageData24bits: function(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        const Ct = bt,
          Jt = tt.width,
          Vt = tt.height;
        let pt, It, Tt = 0;
        const nt = new Uint8Array(Jt * Vt * 4);
        for (It = dt; It !== Kt; It += qt)
          for (pt = Wt; pt !== Qt; pt += Dt, Tt += 3) nt[4 * (pt + Jt * It) + 3] = 255, nt[4 * (pt + Jt * It) + 2] = Ct[Tt + 0], nt[4 * (pt + Jt * It) + 1] = Ct[Tt + 1], nt[4 * (pt + Jt * It) + 0] = Ct[Tt + 2];
        return nt
      },
      _getImageData32bits: function(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        const Ct = bt,
          Jt = tt.width,
          Vt = tt.height;
        let pt, It, Tt = 0;
        const nt = new Uint8Array(Jt * Vt * 4);
        for (It = dt; It !== Kt; It += qt)
          for (pt = Wt; pt !== Qt; pt += Dt, Tt += 4) nt[4 * (pt + Jt * It) + 2] = Ct[Tt + 0], nt[4 * (pt + Jt * It) + 1] = Ct[Tt + 1], nt[4 * (pt + Jt * It) + 0] = Ct[Tt + 2], nt[4 * (pt + Jt * It) + 3] = Ct[Tt + 3];
        return nt
      },
      _getImageDataGrey8bits: function(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        const Ct = bt,
          Jt = tt.width,
          Vt = tt.height;
        let pt, It, Tt, nt = 0;
        const ot = new Uint8Array(Jt * Vt * 4);
        for (Tt = dt; Tt !== Kt; Tt += qt)
          for (It = Wt; It !== Qt; It += Dt, nt++) pt = Ct[nt], ot[4 * (It + Jt * Tt) + 0] = pt, ot[4 * (It + Jt * Tt) + 1] = pt, ot[4 * (It + Jt * Tt) + 2] = pt, ot[4 * (It + Jt * Tt) + 3] = 255;
        return ot
      },
      _getImageDataGrey16bits: function(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        const Ct = bt,
          Jt = tt.width,
          Vt = tt.height;
        let pt, It, Tt = 0;
        const nt = new Uint8Array(Jt * Vt * 4);
        for (It = dt; It !== Kt; It += qt)
          for (pt = Wt; pt !== Qt; pt += Dt, Tt += 2) nt[4 * (pt + Jt * It) + 0] = Ct[Tt + 0], nt[4 * (pt + Jt * It) + 1] = Ct[Tt + 0], nt[4 * (pt + Jt * It) + 2] = Ct[Tt + 0], nt[4 * (pt + Jt * It) + 3] = Ct[Tt + 1];
        return nt
      }
    };
    class Dt {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(tt, jt, bt) {
        const dt = new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength),
          Wt = qt(dt);
        bt(Wt.width, Wt.height, jt.generateMipMaps, !1, (() => {
          Kt(jt, dt)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);