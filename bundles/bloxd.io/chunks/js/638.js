export const id = 638;
export const ids = [638];
export const modules = {
  54720: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      _TGATextureLoader: () => ls
    });
    var Ts = fs(40759);

    function ws(ss) {
      let Qs = 0;
      return {
        id_length: ss[Qs++],
        colormap_type: ss[Qs++],
        image_type: ss[Qs++],
        colormap_index: ss[Qs++] | ss[Qs++] << 8,
        colormap_length: ss[Qs++] | ss[Qs++] << 8,
        colormap_size: ss[Qs++],
        origin: [ss[Qs++] | ss[Qs++] << 8, ss[Qs++] | ss[Qs++] << 8],
        width: ss[Qs++] | ss[Qs++] << 8,
        height: ss[Qs++] | ss[Qs++] << 8,
        pixel_size: ss[Qs++],
        flags: ss[17]
      }
    }

    function Ds(ss, Qs) {
      if (Qs.length < 19) return void Ts.e.Error("Unable to load TGA file - Not enough data to contain header");
      let fs = 18;
      const Ds = ws(Qs);
      if (Ds.id_length + fs > Qs.length) return void Ts.e.Error("Unable to load TGA file - Not enough data");
      fs += Ds.id_length;
      let ls, Fs = !1,
        vs = !1,
        Us = !1;
      switch (Ds.image_type) {
        case 9:
          Fs = !0;
        case 1:
          vs = !0;
          break;
        case 10:
          Fs = !0;
        case 2:
          break;
        case 11:
          Fs = !0;
        case 3:
          Us = !0
      }
      const Hs = Ds.pixel_size >> 3,
        as = Ds.width * Ds.height * Hs;
      let Bs, Os, As, Ms, ys, es, ns;
      if (vs && (Bs = Qs.subarray(fs, fs += Ds.colormap_length * (Ds.colormap_size >> 3))), Fs) {
        let ss, Ts, ws;
        ls = new Uint8Array(as);
        let Ds = 0;
        const Ks = new Uint8Array(Hs);
        for (; fs < as && Ds < as;)
          if (ss = Qs[fs++], Ts = 1 + (127 & ss), 128 & ss) {
            for (ws = 0; ws < Hs; ++ws) Ks[ws] = Qs[fs++];
            for (ws = 0; ws < Ts; ++ws) ls.set(Ks, Ds + ws * Hs);
            Ds += Hs * Ts
          } else {
            for (Ts *= Hs, ws = 0; ws < Ts; ++ws) ls[Ds + ws] = Qs[fs++];
            Ds += Ts
          }
      } else ls = Qs.subarray(fs, fs + (vs ? Ds.width * Ds.height : as));
      switch ((48 & Ds.flags) >> 4) {
        default:
        case 2:
          Os = 0, Ms = 1, ns = Ds.width, As = 0, ys = 1, es = Ds.height;
          break;
        case 0:
          Os = 0, Ms = 1, ns = Ds.width, As = Ds.height - 1, ys = -1, es = -1;
          break;
        case 3:
          Os = Ds.width - 1, Ms = -1, ns = -1, As = 0, ys = 1, es = Ds.height;
          break;
        case 1:
          Os = Ds.width - 1, Ms = -1, ns = -1, As = Ds.height - 1, ys = -1, es = -1
      }
      const Ns = "_getImageData" + (Us ? "Grey" : "") + Ds.pixel_size + "bits",
        cs = Ks[Ns](Ds, Bs, ls, As, ys, es, Os, Ms, ns);
      ss.tO()._uploadDataToTextureDirectly(ss, cs)
    }
    const Ks = {
      GetTGAHeader: ws,
      UploadContent: Ds,
      _getImageData8bits: function(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        const vs = fs,
          Us = Qs,
          Hs = ss.width,
          as = ss.height;
        let Bs, Os, As, Ms = 0;
        const ys = new Uint8Array(Hs * as * 4);
        for (As = Ts; As !== Ds; As += ws)
          for (Os = Ks; Os !== Fs; Os += ls, Ms++) Bs = vs[Ms], ys[4 * (Os + Hs * As) + 3] = 255, ys[4 * (Os + Hs * As) + 2] = Us[3 * Bs + 0], ys[4 * (Os + Hs * As) + 1] = Us[3 * Bs + 1], ys[4 * (Os + Hs * As) + 0] = Us[3 * Bs + 2];
        return ys
      },
      _getImageData16bits: function(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        const vs = fs,
          Us = ss.width,
          Hs = ss.height;
        let as, Bs, Os, As = 0;
        const Ms = new Uint8Array(Us * Hs * 4);
        for (Os = Ts; Os !== Ds; Os += ws)
          for (Bs = Ks; Bs !== Fs; Bs += ls, As += 2) {
            as = vs[As + 0] + (vs[As + 1] << 8);
            const ss = 255 * ((31744 & as) >> 10) / 31 | 0,
              Qs = 255 * ((992 & as) >> 5) / 31 | 0,
              fs = 255 * (31 & as) / 31 | 0;
            Ms[4 * (Bs + Us * Os) + 0] = ss, Ms[4 * (Bs + Us * Os) + 1] = Qs, Ms[4 * (Bs + Us * Os) + 2] = fs, Ms[4 * (Bs + Us * Os) + 3] = 32768 & as ? 0 : 255
          }
        return Ms
      },
      _getImageData24bits: function(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        const vs = fs,
          Us = ss.width,
          Hs = ss.height;
        let as, Bs, Os = 0;
        const As = new Uint8Array(Us * Hs * 4);
        for (Bs = Ts; Bs !== Ds; Bs += ws)
          for (as = Ks; as !== Fs; as += ls, Os += 3) As[4 * (as + Us * Bs) + 3] = 255, As[4 * (as + Us * Bs) + 2] = vs[Os + 0], As[4 * (as + Us * Bs) + 1] = vs[Os + 1], As[4 * (as + Us * Bs) + 0] = vs[Os + 2];
        return As
      },
      _getImageData32bits: function(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        const vs = fs,
          Us = ss.width,
          Hs = ss.height;
        let as, Bs, Os = 0;
        const As = new Uint8Array(Us * Hs * 4);
        for (Bs = Ts; Bs !== Ds; Bs += ws)
          for (as = Ks; as !== Fs; as += ls, Os += 4) As[4 * (as + Us * Bs) + 2] = vs[Os + 0], As[4 * (as + Us * Bs) + 1] = vs[Os + 1], As[4 * (as + Us * Bs) + 0] = vs[Os + 2], As[4 * (as + Us * Bs) + 3] = vs[Os + 3];
        return As
      },
      _getImageDataGrey8bits: function(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        const vs = fs,
          Us = ss.width,
          Hs = ss.height;
        let as, Bs, Os, As = 0;
        const Ms = new Uint8Array(Us * Hs * 4);
        for (Os = Ts; Os !== Ds; Os += ws)
          for (Bs = Ks; Bs !== Fs; Bs += ls, As++) as = vs[As], Ms[4 * (Bs + Us * Os) + 0] = as, Ms[4 * (Bs + Us * Os) + 1] = as, Ms[4 * (Bs + Us * Os) + 2] = as, Ms[4 * (Bs + Us * Os) + 3] = 255;
        return Ms
      },
      _getImageDataGrey16bits: function(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        const vs = fs,
          Us = ss.width,
          Hs = ss.height;
        let as, Bs, Os = 0;
        const As = new Uint8Array(Us * Hs * 4);
        for (Bs = Ts; Bs !== Ds; Bs += ws)
          for (as = Ks; as !== Fs; as += ls, Os += 2) As[4 * (as + Us * Bs) + 0] = vs[Os + 0], As[4 * (as + Us * Bs) + 1] = vs[Os + 0], As[4 * (as + Us * Bs) + 2] = vs[Os + 0], As[4 * (as + Us * Bs) + 3] = vs[Os + 1];
        return As
      }
    };
    class ls {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(ss, Qs, fs) {
        const Ts = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength),
          Ks = ws(Ts);
        fs(Ks.width, Ks.height, Qs.generateMipMaps, !1, (() => {
          Ds(Qs, Ts)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);