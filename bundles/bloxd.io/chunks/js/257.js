export const id = 257;
export const ids = [257];
export const modules = {
  36633: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      packDisplayName: () => Os,
      packModelMessage: () => is,
      packModelSummary: () => ts,
      refusedPackModels: () => Ds
    });
    var Ps = qs(36638),
      as = qs(36642);
    const Ys = "DRACO",
      bs = 0,
      gs = 1,
      vs = 0,
      Fs = 1,
      zs = 32768;

    function Xs(ss) {
      const Ms = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      let qs = 0;
      const Ps = () => {
          if (qs >= ss.byteLength) throw new RangeError("past the stream");
          return ss[qs++]
        },
        as = () => {
          if (qs + 4 > ss.byteLength) throw new RangeError("past the stream");
          const Ps = Ms.getUint32(qs, !0);
          return qs += 4, Ps
        },
        Xs = () => {
          let ss = 0;
          for (let Ms = 0; Ms < 35; Ms += 7) {
            const qs = Ps();
            if (ss += (127 & qs) * 2 ** Ms, 0 === (128 & qs)) return ss
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let ss = 0; ss < Ys.length; ss++)
          if (Ps() !== Ys.charCodeAt(ss)) return null;
        const Ms = Ps(),
          ds = Ps(),
          os = Ps(),
          Bs = Ps(),
          Os = Ps() | Ps() << 8;
        if (2 !== Ms) return null;
        0 !== (Os & zs) && function(ss, Ms, qs) {
          const Ps = () => {
              Ms(qs())
            },
            as = () => {
              let qs = 1,
                as = !0;
              for (; qs > 0;) {
                qs--, as || Ps(), as = !1;
                const Ys = ss();
                for (let qs = 0; qs < Ys; qs++) Ps(), Ms(ss());
                qs += ss()
              }
            },
            Ys = ss();
          for (let bs = 0; bs < Ys; bs++) ss(), as();
          as()
        }(Xs, (Ms => {
          if (qs + Ms > ss.byteLength) throw new RangeError("past the stream");
          qs += Ms
        }), Ps);
        const is = ds < 2 ? as : Xs;
        if (os === bs) return {
          faces: 0,
          vertices: as(),
          minor: ds
        };
        if (os !== gs) return null;
        if (Bs === vs) {
          return {
            faces: is(),
            vertices: is(),
            minor: ds
          }
        }
        if (Bs !== Fs) return null;
        Ps(), ds < 2 && Xs();
        const Ds = Xs();
        return {
          faces: Xs(),
          vertices: Ds,
          minor: ds
        }
      } catch {
        return null
      }
    }

    function ds(ss, Ms, qs) {
      var Ps, as;
      if (null === (Ps = null === (as = ss.extensionsUsed) || void 0 === as ? void 0 : as.includes("KHR_draco_mesh_compression")) || void 0 === Ps || !Ps) return null;
      for (const Os of null !== (Ys = ss.meshes) && void 0 !== Ys ? Ys : []) {
        var Ys;
        for (const Ps of Os.primitives) {
          var bs, gs, vs, Fs, zs, ds;
          const as = null === (bs = Ps.extensions) || void 0 === bs ? void 0 : bs.KHR_draco_mesh_compression;
          if ("object" !== typeof as || null === as) continue;
          const Ys = null === (gs = ss.bufferViews) || void 0 === gs ? void 0 : gs[as.bufferView];
          if (null === Ms || void 0 === Ys) return os;
          const Os = null !== (vs = Ys.byteOffset) && void 0 !== vs ? vs : 0,
            is = Xs(Ms.subarray(Os, Os + Ys.byteLength));
          if (null === is && !qs) continue;
          const Ds = null !== (Fs = ss.accessors) && void 0 !== Fs ? Fs : [],
            ts = null === (zs = Ds[Ps.attributes.POSITION]) || void 0 === zs ? void 0 : zs.count,
            Gs = void 0 === Ps.indices ? 0 : null === (ds = Ds[Ps.indices]) || void 0 === ds ? void 0 : ds.count;
          if (null === is || void 0 === ts || void 0 === Gs || 3 * is.faces !== Gs || is.vertices > ts) return os;
          if (qs && is.minor < 2) return Bs
        }
      }
      return null
    }
    const os = "has a Draco stream whose counts don't match its accessors",
      Bs = "has a Draco stream too old to decode: export it again";

    function Os(ss) {
      var Ms;
      return null !== (Ms = ss.name) && void 0 !== Ms ? Ms : ss.fromFolderName || ss.id
    }

    function is(ss, Ms, qs) {
      return `Texture pack "${ss}": model "${Ms}" was not loaded because it ${qs}. The default model is used instead.`
    }

    function Ds(ss, Ms, qs) {
      let {
        strictDraco: Ys = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const bs = {};
      for (const [gs, vs] of Object.entries(Ms)) {
        let Ms;
        if (vs.startsWith("data:")) try {
          const ss = new Uint8Array((0, as.w)(vs));
          if (Ms = (0, Ps.b)(ss), null === Ms) {
            const {
              json: qs,
              bin: Ps
            } = (0, as.B)(ss);
            Ms = ds(qs, Ps, Ys)
          }
        } catch {
          Ms = "is not a binary glTF 2.0 file"
        } else Ms = "loads data from outside the file";
        Ms && (bs[gs] = Ms, qs && console.warn(is(ss, gs, Ms)))
      }
      return bs
    }

    function ts(ss, Ms) {
      const qs = Object.keys(Ms);
      if (0 === qs.length) return null;
      if (1 === qs.length) return is(ss, qs[0], Ms[qs[0]]);
      const Ps = qs.map((ss => `"${ss}" ${Ms[ss]}`)).join("; ");
      return `Texture pack "${ss}": ${qs.length} models were not loaded (${Ps}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);