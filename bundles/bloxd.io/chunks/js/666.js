export const id = 666;
export const ids = [666];
export const modules = {
  56782: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      _TGATextureLoader: () => gs
    });
    var Ps = qs(41789);

    function as(ss) {
      let Ms = 0;
      return {
        id_length: ss[Ms++],
        colormap_type: ss[Ms++],
        image_type: ss[Ms++],
        colormap_index: ss[Ms++] | ss[Ms++] << 8,
        colormap_length: ss[Ms++] | ss[Ms++] << 8,
        colormap_size: ss[Ms++],
        origin: [ss[Ms++] | ss[Ms++] << 8, ss[Ms++] | ss[Ms++] << 8],
        width: ss[Ms++] | ss[Ms++] << 8,
        height: ss[Ms++] | ss[Ms++] << 8,
        pixel_size: ss[Ms++],
        flags: ss[17]
      }
    }

    function Ys(ss, Ms) {
      if (Ms.length < 19) return void Ps.e.Error("Unable to load TGA file - Not enough data to contain header");
      let qs = 18;
      const Ys = as(Ms);
      if (Ys.id_length + qs > Ms.length) return void Ps.e.Error("Unable to load TGA file - Not enough data");
      qs += Ys.id_length;
      let gs, vs = !1,
        Fs = !1,
        zs = !1;
      switch (Ys.image_type) {
        case 9:
          vs = !0;
        case 1:
          Fs = !0;
          break;
        case 10:
          vs = !0;
        case 2:
          break;
        case 11:
          vs = !0;
        case 3:
          zs = !0
      }
      const Xs = Ys.pixel_size >> 3,
        ds = Ys.width * Ys.height * Xs;
      let os, Bs, Os, is, Ds, ts, Gs;
      if (Fs && (os = Ms.subarray(qs, qs += Ys.colormap_length * (Ys.colormap_size >> 3))), vs) {
        let ss, Ps, as;
        gs = new Uint8Array(ds);
        let Ys = 0;
        const bs = new Uint8Array(Xs);
        for (; qs < ds && Ys < ds;)
          if (ss = Ms[qs++], Ps = 1 + (127 & ss), 128 & ss) {
            for (as = 0; as < Xs; ++as) bs[as] = Ms[qs++];
            for (as = 0; as < Ps; ++as) gs.set(bs, Ys + as * Xs);
            Ys += Xs * Ps
          } else {
            for (Ps *= Xs, as = 0; as < Ps; ++as) gs[Ys + as] = Ms[qs++];
            Ys += Ps
          }
      } else gs = Ms.subarray(qs, qs + (Fs ? Ys.width * Ys.height : ds));
      switch ((48 & Ys.flags) >> 4) {
        default:
        case 2:
          Bs = 0, is = 1, Gs = Ys.width, Os = 0, Ds = 1, ts = Ys.height;
          break;
        case 0:
          Bs = 0, is = 1, Gs = Ys.width, Os = Ys.height - 1, Ds = -1, ts = -1;
          break;
        case 3:
          Bs = Ys.width - 1, is = -1, Gs = -1, Os = 0, Ds = 1, ts = Ys.height;
          break;
        case 1:
          Bs = Ys.width - 1, is = -1, Gs = -1, Os = Ys.height - 1, Ds = -1, ts = -1
      }
      const Zs = "_getImageData" + (zs ? "Grey" : "") + Ys.pixel_size + "bits",
        Us = bs[Zs](Ys, os, gs, Os, Ds, ts, Bs, is, Gs);
      ss.hB()._uploadDataToTextureDirectly(ss, Us)
    }
    const bs = {
      GetTGAHeader: as,
      UploadContent: Ys,
      _getImageData8bits: function(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        const Fs = qs,
          zs = Ms,
          Xs = ss.width,
          ds = ss.height;
        let os, Bs, Os, is = 0;
        const Ds = new Uint8Array(Xs * ds * 4);
        for (Os = Ps; Os !== Ys; Os += as)
          for (Bs = bs; Bs !== vs; Bs += gs, is++) os = Fs[is], Ds[4 * (Bs + Xs * Os) + 3] = 255, Ds[4 * (Bs + Xs * Os) + 2] = zs[3 * os + 0], Ds[4 * (Bs + Xs * Os) + 1] = zs[3 * os + 1], Ds[4 * (Bs + Xs * Os) + 0] = zs[3 * os + 2];
        return Ds
      },
      _getImageData16bits: function(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        const Fs = qs,
          zs = ss.width,
          Xs = ss.height;
        let ds, os, Bs, Os = 0;
        const is = new Uint8Array(zs * Xs * 4);
        for (Bs = Ps; Bs !== Ys; Bs += as)
          for (os = bs; os !== vs; os += gs, Os += 2) {
            ds = Fs[Os + 0] + (Fs[Os + 1] << 8);
            const ss = 255 * ((31744 & ds) >> 10) / 31 | 0,
              Ms = 255 * ((992 & ds) >> 5) / 31 | 0,
              qs = 255 * (31 & ds) / 31 | 0;
            is[4 * (os + zs * Bs) + 0] = ss, is[4 * (os + zs * Bs) + 1] = Ms, is[4 * (os + zs * Bs) + 2] = qs, is[4 * (os + zs * Bs) + 3] = 32768 & ds ? 0 : 255
          }
        return is
      },
      _getImageData24bits: function(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        const Fs = qs,
          zs = ss.width,
          Xs = ss.height;
        let ds, os, Bs = 0;
        const Os = new Uint8Array(zs * Xs * 4);
        for (os = Ps; os !== Ys; os += as)
          for (ds = bs; ds !== vs; ds += gs, Bs += 3) Os[4 * (ds + zs * os) + 3] = 255, Os[4 * (ds + zs * os) + 2] = Fs[Bs + 0], Os[4 * (ds + zs * os) + 1] = Fs[Bs + 1], Os[4 * (ds + zs * os) + 0] = Fs[Bs + 2];
        return Os
      },
      _getImageData32bits: function(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        const Fs = qs,
          zs = ss.width,
          Xs = ss.height;
        let ds, os, Bs = 0;
        const Os = new Uint8Array(zs * Xs * 4);
        for (os = Ps; os !== Ys; os += as)
          for (ds = bs; ds !== vs; ds += gs, Bs += 4) Os[4 * (ds + zs * os) + 2] = Fs[Bs + 0], Os[4 * (ds + zs * os) + 1] = Fs[Bs + 1], Os[4 * (ds + zs * os) + 0] = Fs[Bs + 2], Os[4 * (ds + zs * os) + 3] = Fs[Bs + 3];
        return Os
      },
      _getImageDataGrey8bits: function(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        const Fs = qs,
          zs = ss.width,
          Xs = ss.height;
        let ds, os, Bs, Os = 0;
        const is = new Uint8Array(zs * Xs * 4);
        for (Bs = Ps; Bs !== Ys; Bs += as)
          for (os = bs; os !== vs; os += gs, Os++) ds = Fs[Os], is[4 * (os + zs * Bs) + 0] = ds, is[4 * (os + zs * Bs) + 1] = ds, is[4 * (os + zs * Bs) + 2] = ds, is[4 * (os + zs * Bs) + 3] = 255;
        return is
      },
      _getImageDataGrey16bits: function(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        const Fs = qs,
          zs = ss.width,
          Xs = ss.height;
        let ds, os, Bs = 0;
        const Os = new Uint8Array(zs * Xs * 4);
        for (os = Ps; os !== Ys; os += as)
          for (ds = bs; ds !== vs; ds += gs, Bs += 2) Os[4 * (ds + zs * os) + 0] = Fs[Bs + 0], Os[4 * (ds + zs * os) + 1] = Fs[Bs + 0], Os[4 * (ds + zs * os) + 2] = Fs[Bs + 0], Os[4 * (ds + zs * os) + 3] = Fs[Bs + 1];
        return Os
      }
    };
    class gs {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(ss, Ms, qs) {
        const Ps = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength),
          bs = as(Ps);
        qs(bs.width, bs.height, Ms.generateMipMaps, !1, (() => {
          Ys(Ms, Ps)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);