export const id = 667;
export const ids = [667];
export const modules = {
  56751: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      _TGATextureLoader: () => Xs
    });
    var fs = xs(42004);

    function Bs(ss) {
      let ds = 0;
      return {
        id_length: ss[ds++],
        colormap_type: ss[ds++],
        image_type: ss[ds++],
        colormap_index: ss[ds++] | ss[ds++] << 8,
        colormap_length: ss[ds++] | ss[ds++] << 8,
        colormap_size: ss[ds++],
        origin: [ss[ds++] | ss[ds++] << 8, ss[ds++] | ss[ds++] << 8],
        width: ss[ds++] | ss[ds++] << 8,
        height: ss[ds++] | ss[ds++] << 8,
        pixel_size: ss[ds++],
        flags: ss[17]
      }
    }

    function Gs(ss, ds) {
      if (ds.length < 19) return void fs.d.Error("Unable to load TGA file - Not enough data to contain header");
      let xs = 18;
      const Gs = Bs(ds);
      if (Gs.id_length + xs > ds.length) return void fs.d.Error("Unable to load TGA file - Not enough data");
      xs += Gs.id_length;
      let Xs, rs = !1,
        Es = !1,
        qs = !1;
      switch (Gs.image_type) {
        case 9:
          rs = !0;
        case 1:
          Es = !0;
          break;
        case 10:
          rs = !0;
        case 2:
          break;
        case 11:
          rs = !0;
        case 3:
          qs = !0
      }
      const Ns = Gs.pixel_size >> 3,
        Ks = Gs.width * Gs.height * Ns;
      let ws, Ls, Vs, Fs, is, Os, ps;
      if (Es && (ws = ds.subarray(xs, xs += Gs.colormap_length * (Gs.colormap_size >> 3))), rs) {
        let ss, fs, Bs;
        Xs = new Uint8Array(Ks);
        let Gs = 0;
        const Ys = new Uint8Array(Ns);
        for (; xs < Ks && Gs < Ks;)
          if (ss = ds[xs++], fs = 1 + (127 & ss), 128 & ss) {
            for (Bs = 0; Bs < Ns; ++Bs) Ys[Bs] = ds[xs++];
            for (Bs = 0; Bs < fs; ++Bs) Xs.set(Ys, Gs + Bs * Ns);
            Gs += Ns * fs
          } else {
            for (fs *= Ns, Bs = 0; Bs < fs; ++Bs) Xs[Gs + Bs] = ds[xs++];
            Gs += fs
          }
      } else Xs = ds.subarray(xs, xs + (Es ? Gs.width * Gs.height : Ks));
      switch ((48 & Gs.flags) >> 4) {
        default:
        case 2:
          Ls = 0, Fs = 1, ps = Gs.width, Vs = 0, is = 1, Os = Gs.height;
          break;
        case 0:
          Ls = 0, Fs = 1, ps = Gs.width, Vs = Gs.height - 1, is = -1, Os = -1;
          break;
        case 3:
          Ls = Gs.width - 1, Fs = -1, ps = -1, Vs = 0, is = 1, Os = Gs.height;
          break;
        case 1:
          Ls = Gs.width - 1, Fs = -1, ps = -1, Vs = Gs.height - 1, is = -1, Os = -1
      }
      const us = "_getImageData" + (qs ? "Grey" : "") + Gs.pixel_size + "bits",
        gs = Ys[us](Gs, ws, Xs, Vs, is, Os, Ls, Fs, ps);
      ss.IK()._uploadDataToTextureDirectly(ss, gs)
    }
    const Ys = {
      GetTGAHeader: Bs,
      UploadContent: Gs,
      _getImageData8bits: function(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        const Es = xs,
          qs = ds,
          Ns = ss.width,
          Ks = ss.height;
        let ws, Ls, Vs, Fs = 0;
        const is = new Uint8Array(Ns * Ks * 4);
        for (Vs = fs; Vs !== Gs; Vs += Bs)
          for (Ls = Ys; Ls !== rs; Ls += Xs, Fs++) ws = Es[Fs], is[4 * (Ls + Ns * Vs) + 3] = 255, is[4 * (Ls + Ns * Vs) + 2] = qs[3 * ws + 0], is[4 * (Ls + Ns * Vs) + 1] = qs[3 * ws + 1], is[4 * (Ls + Ns * Vs) + 0] = qs[3 * ws + 2];
        return is
      },
      _getImageData16bits: function(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        const Es = xs,
          qs = ss.width,
          Ns = ss.height;
        let Ks, ws, Ls, Vs = 0;
        const Fs = new Uint8Array(qs * Ns * 4);
        for (Ls = fs; Ls !== Gs; Ls += Bs)
          for (ws = Ys; ws !== rs; ws += Xs, Vs += 2) {
            Ks = Es[Vs + 0] + (Es[Vs + 1] << 8);
            const ss = 255 * ((31744 & Ks) >> 10) / 31 | 0,
              ds = 255 * ((992 & Ks) >> 5) / 31 | 0,
              xs = 255 * (31 & Ks) / 31 | 0;
            Fs[4 * (ws + qs * Ls) + 0] = ss, Fs[4 * (ws + qs * Ls) + 1] = ds, Fs[4 * (ws + qs * Ls) + 2] = xs, Fs[4 * (ws + qs * Ls) + 3] = 32768 & Ks ? 0 : 255
          }
        return Fs
      },
      _getImageData24bits: function(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        const Es = xs,
          qs = ss.width,
          Ns = ss.height;
        let Ks, ws, Ls = 0;
        const Vs = new Uint8Array(qs * Ns * 4);
        for (ws = fs; ws !== Gs; ws += Bs)
          for (Ks = Ys; Ks !== rs; Ks += Xs, Ls += 3) Vs[4 * (Ks + qs * ws) + 3] = 255, Vs[4 * (Ks + qs * ws) + 2] = Es[Ls + 0], Vs[4 * (Ks + qs * ws) + 1] = Es[Ls + 1], Vs[4 * (Ks + qs * ws) + 0] = Es[Ls + 2];
        return Vs
      },
      _getImageData32bits: function(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        const Es = xs,
          qs = ss.width,
          Ns = ss.height;
        let Ks, ws, Ls = 0;
        const Vs = new Uint8Array(qs * Ns * 4);
        for (ws = fs; ws !== Gs; ws += Bs)
          for (Ks = Ys; Ks !== rs; Ks += Xs, Ls += 4) Vs[4 * (Ks + qs * ws) + 2] = Es[Ls + 0], Vs[4 * (Ks + qs * ws) + 1] = Es[Ls + 1], Vs[4 * (Ks + qs * ws) + 0] = Es[Ls + 2], Vs[4 * (Ks + qs * ws) + 3] = Es[Ls + 3];
        return Vs
      },
      _getImageDataGrey8bits: function(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        const Es = xs,
          qs = ss.width,
          Ns = ss.height;
        let Ks, ws, Ls, Vs = 0;
        const Fs = new Uint8Array(qs * Ns * 4);
        for (Ls = fs; Ls !== Gs; Ls += Bs)
          for (ws = Ys; ws !== rs; ws += Xs, Vs++) Ks = Es[Vs], Fs[4 * (ws + qs * Ls) + 0] = Ks, Fs[4 * (ws + qs * Ls) + 1] = Ks, Fs[4 * (ws + qs * Ls) + 2] = Ks, Fs[4 * (ws + qs * Ls) + 3] = 255;
        return Fs
      },
      _getImageDataGrey16bits: function(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        const Es = xs,
          qs = ss.width,
          Ns = ss.height;
        let Ks, ws, Ls = 0;
        const Vs = new Uint8Array(qs * Ns * 4);
        for (ws = fs; ws !== Gs; ws += Bs)
          for (Ks = Ys; Ks !== rs; Ks += Xs, Ls += 2) Vs[4 * (Ks + qs * ws) + 0] = Es[Ls + 0], Vs[4 * (Ks + qs * ws) + 1] = Es[Ls + 0], Vs[4 * (Ks + qs * ws) + 2] = Es[Ls + 0], Vs[4 * (Ks + qs * ws) + 3] = Es[Ls + 1];
        return Vs
      }
    };
    class Xs {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(ss, ds, xs) {
        const fs = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength),
          Ys = Bs(fs);
        xs(Ys.width, Ys.height, ds.generateMipMaps, !1, (() => {
          Gs(ds, fs)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);