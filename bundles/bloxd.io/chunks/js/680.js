export const id = 680;
export const ids = [680];
export const modules = {
  57753: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      _TGATextureLoader: () => Ks
    });
    var us = Gs(42727);

    function ns(ss) {
      let ws = 0;
      return {
        id_length: ss[ws++],
        colormap_type: ss[ws++],
        image_type: ss[ws++],
        colormap_index: ss[ws++] | ss[ws++] << 8,
        colormap_length: ss[ws++] | ss[ws++] << 8,
        colormap_size: ss[ws++],
        origin: [ss[ws++] | ss[ws++] << 8, ss[ws++] | ss[ws++] << 8],
        width: ss[ws++] | ss[ws++] << 8,
        height: ss[ws++] | ss[ws++] << 8,
        pixel_size: ss[ws++],
        flags: ss[17]
      }
    }

    function cs(ss, ws) {
      if (ws.length < 19) return void us.c.Error("Unable to load TGA file - Not enough data to contain header");
      let Gs = 18;
      const cs = ns(ws);
      if (cs.id_length + Gs > ws.length) return void us.c.Error("Unable to load TGA file - Not enough data");
      Gs += cs.id_length;
      let Ks, bs = !1,
        os = !1,
        Zs = !1;
      switch (cs.image_type) {
        case 9:
          bs = !0;
        case 1:
          os = !0;
          break;
        case 10:
          bs = !0;
        case 2:
          break;
        case 11:
          bs = !0;
        case 3:
          Zs = !0
      }
      const Us = cs.pixel_size >> 3,
        Ps = cs.width * cs.height * Us;
      let xs, qs, ks, Qs, Ms, ls, Cs;
      if (os && (xs = ws.subarray(Gs, Gs += cs.colormap_length * (cs.colormap_size >> 3))), bs) {
        let ss, us, ns;
        Ks = new Uint8Array(Ps);
        let cs = 0;
        const Es = new Uint8Array(Us);
        for (; Gs < Ps && cs < Ps;)
          if (ss = ws[Gs++], us = 1 + (127 & ss), 128 & ss) {
            for (ns = 0; ns < Us; ++ns) Es[ns] = ws[Gs++];
            for (ns = 0; ns < us; ++ns) Ks.set(Es, cs + ns * Us);
            cs += Us * us
          } else {
            for (us *= Us, ns = 0; ns < us; ++ns) Ks[cs + ns] = ws[Gs++];
            cs += us
          }
      } else Ks = ws.subarray(Gs, Gs + (os ? cs.width * cs.height : Ps));
      switch ((48 & cs.flags) >> 4) {
        default:
        case 2:
          qs = 0, Qs = 1, Cs = cs.width, ks = 0, Ms = 1, ls = cs.height;
          break;
        case 0:
          qs = 0, Qs = 1, Cs = cs.width, ks = cs.height - 1, Ms = -1, ls = -1;
          break;
        case 3:
          qs = cs.width - 1, Qs = -1, Cs = -1, ks = 0, Ms = 1, ls = cs.height;
          break;
        case 1:
          qs = cs.width - 1, Qs = -1, Cs = -1, ks = cs.height - 1, Ms = -1, ls = -1
      }
      const ms = "_getImageData" + (Zs ? "Grey" : "") + cs.pixel_size + "bits",
        gs = Es[ms](cs, xs, Ks, ks, Ms, ls, qs, Qs, Cs);
      ss.NP()._uploadDataToTextureDirectly(ss, gs)
    }
    const Es = {
      GetTGAHeader: ns,
      UploadContent: cs,
      _getImageData8bits: function(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        const os = Gs,
          Zs = ws,
          Us = ss.width,
          Ps = ss.height;
        let xs, qs, ks, Qs = 0;
        const Ms = new Uint8Array(Us * Ps * 4);
        for (ks = us; ks !== cs; ks += ns)
          for (qs = Es; qs !== bs; qs += Ks, Qs++) xs = os[Qs], Ms[4 * (qs + Us * ks) + 3] = 255, Ms[4 * (qs + Us * ks) + 2] = Zs[3 * xs + 0], Ms[4 * (qs + Us * ks) + 1] = Zs[3 * xs + 1], Ms[4 * (qs + Us * ks) + 0] = Zs[3 * xs + 2];
        return Ms
      },
      _getImageData16bits: function(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        const os = Gs,
          Zs = ss.width,
          Us = ss.height;
        let Ps, xs, qs, ks = 0;
        const Qs = new Uint8Array(Zs * Us * 4);
        for (qs = us; qs !== cs; qs += ns)
          for (xs = Es; xs !== bs; xs += Ks, ks += 2) {
            Ps = os[ks + 0] + (os[ks + 1] << 8);
            const ss = 255 * ((31744 & Ps) >> 10) / 31 | 0,
              ws = 255 * ((992 & Ps) >> 5) / 31 | 0,
              Gs = 255 * (31 & Ps) / 31 | 0;
            Qs[4 * (xs + Zs * qs) + 0] = ss, Qs[4 * (xs + Zs * qs) + 1] = ws, Qs[4 * (xs + Zs * qs) + 2] = Gs, Qs[4 * (xs + Zs * qs) + 3] = 32768 & Ps ? 0 : 255
          }
        return Qs
      },
      _getImageData24bits: function(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        const os = Gs,
          Zs = ss.width,
          Us = ss.height;
        let Ps, xs, qs = 0;
        const ks = new Uint8Array(Zs * Us * 4);
        for (xs = us; xs !== cs; xs += ns)
          for (Ps = Es; Ps !== bs; Ps += Ks, qs += 3) ks[4 * (Ps + Zs * xs) + 3] = 255, ks[4 * (Ps + Zs * xs) + 2] = os[qs + 0], ks[4 * (Ps + Zs * xs) + 1] = os[qs + 1], ks[4 * (Ps + Zs * xs) + 0] = os[qs + 2];
        return ks
      },
      _getImageData32bits: function(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        const os = Gs,
          Zs = ss.width,
          Us = ss.height;
        let Ps, xs, qs = 0;
        const ks = new Uint8Array(Zs * Us * 4);
        for (xs = us; xs !== cs; xs += ns)
          for (Ps = Es; Ps !== bs; Ps += Ks, qs += 4) ks[4 * (Ps + Zs * xs) + 2] = os[qs + 0], ks[4 * (Ps + Zs * xs) + 1] = os[qs + 1], ks[4 * (Ps + Zs * xs) + 0] = os[qs + 2], ks[4 * (Ps + Zs * xs) + 3] = os[qs + 3];
        return ks
      },
      _getImageDataGrey8bits: function(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        const os = Gs,
          Zs = ss.width,
          Us = ss.height;
        let Ps, xs, qs, ks = 0;
        const Qs = new Uint8Array(Zs * Us * 4);
        for (qs = us; qs !== cs; qs += ns)
          for (xs = Es; xs !== bs; xs += Ks, ks++) Ps = os[ks], Qs[4 * (xs + Zs * qs) + 0] = Ps, Qs[4 * (xs + Zs * qs) + 1] = Ps, Qs[4 * (xs + Zs * qs) + 2] = Ps, Qs[4 * (xs + Zs * qs) + 3] = 255;
        return Qs
      },
      _getImageDataGrey16bits: function(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        const os = Gs,
          Zs = ss.width,
          Us = ss.height;
        let Ps, xs, qs = 0;
        const ks = new Uint8Array(Zs * Us * 4);
        for (xs = us; xs !== cs; xs += ns)
          for (Ps = Es; Ps !== bs; Ps += Ks, qs += 2) ks[4 * (Ps + Zs * xs) + 0] = os[qs + 0], ks[4 * (Ps + Zs * xs) + 1] = os[qs + 0], ks[4 * (Ps + Zs * xs) + 2] = os[qs + 0], ks[4 * (Ps + Zs * xs) + 3] = os[qs + 1];
        return ks
      }
    };
    class Ks {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(ss, ws, Gs) {
        const us = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength),
          Es = ns(us);
        Gs(Es.width, Es.height, ws.generateMipMaps, !1, (() => {
          cs(ws, us)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);