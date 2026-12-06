export const id = 666;
export const ids = [666];
export const modules = {
  56746: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      _TGATextureLoader: () => Os
    });
    var ks = ts(41872);

    function os(ss) {
      let Cs = 0;
      return {
        id_length: ss[Cs++],
        colormap_type: ss[Cs++],
        image_type: ss[Cs++],
        colormap_index: ss[Cs++] | ss[Cs++] << 8,
        colormap_length: ss[Cs++] | ss[Cs++] << 8,
        colormap_size: ss[Cs++],
        origin: [ss[Cs++] | ss[Cs++] << 8, ss[Cs++] | ss[Cs++] << 8],
        width: ss[Cs++] | ss[Cs++] << 8,
        height: ss[Cs++] | ss[Cs++] << 8,
        pixel_size: ss[Cs++],
        flags: ss[17]
      }
    }

    function Es(ss, Cs) {
      if (Cs.length < 19) return void ks.e.Error("Unable to load TGA file - Not enough data to contain header");
      let ts = 18;
      const Es = os(Cs);
      if (Es.id_length + ts > Cs.length) return void ks.e.Error("Unable to load TGA file - Not enough data");
      ts += Es.id_length;
      let Os, zs = !1,
        hs = !1,
        ps = !1;
      switch (Es.image_type) {
        case 9:
          zs = !0;
        case 1:
          hs = !0;
          break;
        case 10:
          zs = !0;
        case 2:
          break;
        case 11:
          zs = !0;
        case 3:
          ps = !0
      }
      const xs = Es.pixel_size >> 3,
        Ds = Es.width * Es.height * xs;
      let qs, fs, Hs, Ts, Ms, ws, Xs;
      if (hs && (qs = Cs.subarray(ts, ts += Es.colormap_length * (Es.colormap_size >> 3))), zs) {
        let ss, ks, os;
        Os = new Uint8Array(Ds);
        let Es = 0;
        const Ps = new Uint8Array(xs);
        for (; ts < Ds && Es < Ds;)
          if (ss = Cs[ts++], ks = 1 + (127 & ss), 128 & ss) {
            for (os = 0; os < xs; ++os) Ps[os] = Cs[ts++];
            for (os = 0; os < ks; ++os) Os.set(Ps, Es + os * xs);
            Es += xs * ks
          } else {
            for (ks *= xs, os = 0; os < ks; ++os) Os[Es + os] = Cs[ts++];
            Es += ks
          }
      } else Os = Cs.subarray(ts, ts + (hs ? Es.width * Es.height : Ds));
      switch ((48 & Es.flags) >> 4) {
        default:
        case 2:
          fs = 0, Ts = 1, Xs = Es.width, Hs = 0, Ms = 1, ws = Es.height;
          break;
        case 0:
          fs = 0, Ts = 1, Xs = Es.width, Hs = Es.height - 1, Ms = -1, ws = -1;
          break;
        case 3:
          fs = Es.width - 1, Ts = -1, Xs = -1, Hs = 0, Ms = 1, ws = Es.height;
          break;
        case 1:
          fs = Es.width - 1, Ts = -1, Xs = -1, Hs = Es.height - 1, Ms = -1, ws = -1
      }
      const As = "_getImageData" + (ps ? "Grey" : "") + Es.pixel_size + "bits",
        Ss = Ps[As](Es, qs, Os, Hs, Ms, ws, fs, Ts, Xs);
      ss.zH()._uploadDataToTextureDirectly(ss, Ss)
    }
    const Ps = {
      GetTGAHeader: os,
      UploadContent: Es,
      _getImageData8bits: function(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        const hs = ts,
          ps = Cs,
          xs = ss.width,
          Ds = ss.height;
        let qs, fs, Hs, Ts = 0;
        const Ms = new Uint8Array(xs * Ds * 4);
        for (Hs = ks; Hs !== Es; Hs += os)
          for (fs = Ps; fs !== zs; fs += Os, Ts++) qs = hs[Ts], Ms[4 * (fs + xs * Hs) + 3] = 255, Ms[4 * (fs + xs * Hs) + 2] = ps[3 * qs + 0], Ms[4 * (fs + xs * Hs) + 1] = ps[3 * qs + 1], Ms[4 * (fs + xs * Hs) + 0] = ps[3 * qs + 2];
        return Ms
      },
      _getImageData16bits: function(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        const hs = ts,
          ps = ss.width,
          xs = ss.height;
        let Ds, qs, fs, Hs = 0;
        const Ts = new Uint8Array(ps * xs * 4);
        for (fs = ks; fs !== Es; fs += os)
          for (qs = Ps; qs !== zs; qs += Os, Hs += 2) {
            Ds = hs[Hs + 0] + (hs[Hs + 1] << 8);
            const ss = 255 * ((31744 & Ds) >> 10) / 31 | 0,
              Cs = 255 * ((992 & Ds) >> 5) / 31 | 0,
              ts = 255 * (31 & Ds) / 31 | 0;
            Ts[4 * (qs + ps * fs) + 0] = ss, Ts[4 * (qs + ps * fs) + 1] = Cs, Ts[4 * (qs + ps * fs) + 2] = ts, Ts[4 * (qs + ps * fs) + 3] = 32768 & Ds ? 0 : 255
          }
        return Ts
      },
      _getImageData24bits: function(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        const hs = ts,
          ps = ss.width,
          xs = ss.height;
        let Ds, qs, fs = 0;
        const Hs = new Uint8Array(ps * xs * 4);
        for (qs = ks; qs !== Es; qs += os)
          for (Ds = Ps; Ds !== zs; Ds += Os, fs += 3) Hs[4 * (Ds + ps * qs) + 3] = 255, Hs[4 * (Ds + ps * qs) + 2] = hs[fs + 0], Hs[4 * (Ds + ps * qs) + 1] = hs[fs + 1], Hs[4 * (Ds + ps * qs) + 0] = hs[fs + 2];
        return Hs
      },
      _getImageData32bits: function(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        const hs = ts,
          ps = ss.width,
          xs = ss.height;
        let Ds, qs, fs = 0;
        const Hs = new Uint8Array(ps * xs * 4);
        for (qs = ks; qs !== Es; qs += os)
          for (Ds = Ps; Ds !== zs; Ds += Os, fs += 4) Hs[4 * (Ds + ps * qs) + 2] = hs[fs + 0], Hs[4 * (Ds + ps * qs) + 1] = hs[fs + 1], Hs[4 * (Ds + ps * qs) + 0] = hs[fs + 2], Hs[4 * (Ds + ps * qs) + 3] = hs[fs + 3];
        return Hs
      },
      _getImageDataGrey8bits: function(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        const hs = ts,
          ps = ss.width,
          xs = ss.height;
        let Ds, qs, fs, Hs = 0;
        const Ts = new Uint8Array(ps * xs * 4);
        for (fs = ks; fs !== Es; fs += os)
          for (qs = Ps; qs !== zs; qs += Os, Hs++) Ds = hs[Hs], Ts[4 * (qs + ps * fs) + 0] = Ds, Ts[4 * (qs + ps * fs) + 1] = Ds, Ts[4 * (qs + ps * fs) + 2] = Ds, Ts[4 * (qs + ps * fs) + 3] = 255;
        return Ts
      },
      _getImageDataGrey16bits: function(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        const hs = ts,
          ps = ss.width,
          xs = ss.height;
        let Ds, qs, fs = 0;
        const Hs = new Uint8Array(ps * xs * 4);
        for (qs = ks; qs !== Es; qs += os)
          for (Ds = Ps; Ds !== zs; Ds += Os, fs += 2) Hs[4 * (Ds + ps * qs) + 0] = hs[fs + 0], Hs[4 * (Ds + ps * qs) + 1] = hs[fs + 0], Hs[4 * (Ds + ps * qs) + 2] = hs[fs + 0], Hs[4 * (Ds + ps * qs) + 3] = hs[fs + 1];
        return Hs
      }
    };
    class Os {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(ss, Cs, ts) {
        const ks = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength),
          Ps = os(ks);
        ts(Ps.width, Ps.height, Cs.generateMipMaps, !1, (() => {
          Es(Cs, ks)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);