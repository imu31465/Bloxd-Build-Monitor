export const id = 54;
export const ids = [54, 237];
export const modules = {
  35880: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      packDisplayName: () => As,
      packModelMessage: () => Ms,
      packModelSummary: () => es,
      refusedPackModels: () => ys
    });
    var Ts = fs(35886),
      ws = fs(35892);
    const Ds = "DRACO",
      Ks = 0,
      ls = 1,
      Fs = 0,
      vs = 1,
      Us = 32768;

    function Hs(ss) {
      const Qs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      let fs = 0;
      const Ts = () => {
          if (fs >= ss.byteLength) throw new RangeError("past the stream");
          return ss[fs++]
        },
        ws = () => {
          if (fs + 4 > ss.byteLength) throw new RangeError("past the stream");
          const Ts = Qs.getUint32(fs, !0);
          return fs += 4, Ts
        },
        Hs = () => {
          let ss = 0;
          for (let Qs = 0; Qs < 35; Qs += 7) {
            const fs = Ts();
            if (ss += (127 & fs) * 2 ** Qs, 0 === (128 & fs)) return ss
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let ss = 0; ss < Ds.length; ss++)
          if (Ts() !== Ds.charCodeAt(ss)) return null;
        const Qs = Ts(),
          as = Ts(),
          Bs = Ts(),
          Os = Ts(),
          As = Ts() | Ts() << 8;
        if (2 !== Qs) return null;
        0 !== (As & Us) && function(ss, Qs, fs) {
          const Ts = () => {
              Qs(fs())
            },
            ws = () => {
              let fs = 1,
                ws = !0;
              for (; fs > 0;) {
                fs--, ws || Ts(), ws = !1;
                const Ds = ss();
                for (let fs = 0; fs < Ds; fs++) Ts(), Qs(ss());
                fs += ss()
              }
            },
            Ds = ss();
          for (let Ks = 0; Ks < Ds; Ks++) ss(), ws();
          ws()
        }(Hs, (Qs => {
          if (fs + Qs > ss.byteLength) throw new RangeError("past the stream");
          fs += Qs
        }), Ts);
        const Ms = as < 2 ? ws : Hs;
        if (Bs === Ks) return {
          faces: 0,
          vertices: ws(),
          minor: as
        };
        if (Bs !== ls) return null;
        if (Os === Fs) {
          return {
            faces: Ms(),
            vertices: Ms(),
            minor: as
          }
        }
        if (Os !== vs) return null;
        Ts(), as < 2 && Hs();
        const ys = Hs();
        return {
          faces: Hs(),
          vertices: ys,
          minor: as
        }
      } catch {
        return null
      }
    }

    function as(ss, Qs, fs) {
      var Ts, ws;
      if (null === (Ts = null === (ws = ss.extensionsUsed) || void 0 === ws ? void 0 : ws.includes("KHR_draco_mesh_compression")) || void 0 === Ts || !Ts) return null;
      for (const As of null !== (Ds = ss.meshes) && void 0 !== Ds ? Ds : []) {
        var Ds;
        for (const Ts of As.primitives) {
          var Ks, ls, Fs, vs, Us, as;
          const ws = null === (Ks = Ts.extensions) || void 0 === Ks ? void 0 : Ks.KHR_draco_mesh_compression;
          if ("object" !== typeof ws || null === ws) continue;
          const Ds = null === (ls = ss.bufferViews) || void 0 === ls ? void 0 : ls[ws.bufferView];
          if (null === Qs || void 0 === Ds) return Bs;
          const As = null !== (Fs = Ds.byteOffset) && void 0 !== Fs ? Fs : 0,
            Ms = Hs(Qs.subarray(As, As + Ds.byteLength));
          if (null === Ms && !fs) continue;
          const ys = null !== (vs = ss.accessors) && void 0 !== vs ? vs : [],
            es = null === (Us = ys[Ts.attributes.POSITION]) || void 0 === Us ? void 0 : Us.count,
            ns = void 0 === Ts.indices ? 0 : null === (as = ys[Ts.indices]) || void 0 === as ? void 0 : as.count;
          if (null === Ms || void 0 === es || void 0 === ns || 3 * Ms.faces !== ns || Ms.vertices > es) return Bs;
          if (fs && Ms.minor < 2) return Os
        }
      }
      return null
    }
    const Bs = "has a Draco stream whose counts don't match its accessors",
      Os = "has a Draco stream too old to decode: export it again";

    function As(ss) {
      var Qs;
      return null !== (Qs = ss.name) && void 0 !== Qs ? Qs : ss.fromFolderName || ss.id
    }

    function Ms(ss, Qs, fs) {
      return `Texture pack "${ss}": model "${Qs}" was not loaded because it ${fs}. The default model is used instead.`
    }

    function ys(ss, Qs, fs) {
      let {
        strictDraco: Ds = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Ks = {};
      for (const [ls, Fs] of Object.entries(Qs)) {
        let Qs;
        if (Fs.startsWith("data:")) try {
          const ss = new Uint8Array((0, ws.p)(Fs));
          if (Qs = (0, Ts.e)(ss), null === Qs) {
            const {
              json: fs,
              bin: Ts
            } = (0, ws.w)(ss);
            Qs = as(fs, Ts, Ds)
          }
        } catch {
          Qs = "is not a binary glTF 2.0 file"
        } else Qs = "loads data from outside the file";
        Qs && (Ks[ls] = Qs, fs && console.warn(Ms(ss, ls, Qs)))
      }
      return Ks
    }

    function es(ss, Qs) {
      const fs = Object.keys(Qs);
      if (0 === fs.length) return null;
      if (1 === fs.length) return Ms(ss, fs[0], Qs[fs[0]]);
      const Ts = fs.map((ss => `"${ss}" ${Qs[ss]}`)).join("; ");
      return `Texture pack "${ss}": ${fs.length} models were not loaded (${Ts}). The default models are used instead.`
    }
  },
  65361: (ss, Qs, fs) => {
    fs.d(Qs, {
      packAssets: () => ys
    });
    var Ts = fs(2385),
      ws = fs(2369),
      Ds = fs(35880),
      Ks = fs(4668),
      ls = fs(4701);

    function Fs(ss, Qs, fs, Ts) {
      const ws = `${(0,Ks.b)(ss,Qs)}|sheets${fs}`;
      return Ts === ls.c ? ws : `${ws}|layers${Ts}`
    }
    var vs = fs(4707),
      Us = fs(4639),
      Hs = fs(4621),
      as = fs(4671);
    var Bs = fs(55437);
    const Os = 256;
    let As = null,
      Ms = null;

    function ys(ss) {
      var Qs;
      let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ls.c;
      if ((null === (Qs = As) || void 0 === Qs ? void 0 : Qs.pack) === ss.pack && As.maxLayerWidth === fs) return As.assets;
      const ys = (0, Bs.d)(ss.pack, (0, Bs.f)(ss));
      if (null === ys || !(0, ws.g)(ys)) return Promise.resolve(null);
      const ns = async function(ss, Qs, fs) {
        var Bs;
        const As = null !== (Bs = ss.textureOverrides) && void 0 !== Bs ? Bs : {},
          {
            id: ys,
            version: ns
          } = ss.metaData,
          Ns = Qs && ys !== Ts.p.CUSTOM,
          cs = {};
        Ns && (Ms = cs);
        let Gs, Cs, ks = Ns ? await async function(ss, Qs, fs, Ts) {
          const ws = Fs(ss, Qs, fs, ls.c),
            Ds = Fs(ss, Qs, fs, Ts),
            vs = await (0, Ks.f)((ss => ss === ws || ss === Ds));
          return null !== vs && (Ts === ls.c || vs.blockAtlasWidth <= Ts) ? vs : null
        }(ys, ns, Os, fs): null;
        if (null === ks) {
          const {
            blockMetadata: ss,
            getDefaultTexture: Qs,
            textureNameToIndex: Ds
          } = await (0, ws.k)(), ls = (0, Us.b)(ss, ((ss, fs) => ({
            url: es(As, Qs, ss, "block" === fs ? Hs.f.BLOCK : Hs.f.ITEM)
          }))), vs = await
          function(ss, Qs, fs, Ts, ws, Ds) {
            return (0, as.c)((Ks => Ks.WasmTextureWorker.generateRequired(ss, Qs, fs, Ts, ws, Ds)))
          }(ss, Ds, ls, ys === Ts.b, fs, Os), Bs = vs.assets;
          ks = {
            ...Bs,
            averageColors: {}
          }, Gs = vs.averageColors(), Ns && (Cs = Gs.then((async ss => {
            null !== ss && Ms === cs && await
            function(ss, Qs, fs, Ts, ws) {
              return (0, Ks.m)(Fs(ss, Qs, Ts, ws), fs)
            }(ys, ns, {
              ...Bs,
              averageColors: ss
            }, Os, vs.layerCap)
          })))
        }
        return function(ss, Qs) {
          var fs, Ts;
          let ws = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((ls = ss.averageColors, 0 === Object.keys(null !== ls && void 0 !== ls ? ls : {}).length ? null : ss.averageColors)),
            Ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var ls;
          const Fs = null !== (fs = Qs.textureOverrides) && void 0 !== fs ? fs : {},
            Us = null !== (Ts = Qs.modelOverrides) && void 0 !== Ts ? Ts : {},
            Hs = 0 === Object.keys(Us).length ? {} : (0, Ds.refusedPackModels)((0, Ds.packDisplayName)(Qs.metaData), Us, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: as,
              rotatedBlockTextures: Bs
            } = ss,
            Os = ss => {
              var Qs, fs;
              return null !== (Qs = null !== (fs = as[ss]) && void 0 !== fs ? fs : Bs[ss]) && void 0 !== Qs ? Qs : null
            };
          return {
            terrain: {
              atlasSheets: ss.blockAtlasArr,
              texture: Os
            },
            sheetPixels: [...ss.blockAtlasPixels],
            heldUntil: Ks,
            sheetLayout: ss.imagesPerAtlas,
            sheetWidth: ss.blockAtlasWidth,
            armourAtlasUrl: ss.armourAtlas,
            texture: ss => {
              var Qs, fs;
              return null !== (Qs = null !== (fs = Os(ss)) && void 0 !== fs ? fs : (0, vs.c)(Fs, ss)) && void 0 !== Qs ? Qs : null
            },
            model: ss => void 0 === Hs[ss] && Us[ss] || null,
            averageColours: ws
          }
        }(ks, ss, Gs, Cs)
      }(ys, null === ss.gameSource, fs), Ns = {
        pack: ss.pack,
        maxLayerWidth: fs,
        assets: ns
      };
      return As = Ns, ns.catch((() => {
        As === Ns && (As = null)
      })), ns
    }

    function es(ss, Qs, Ts, ws) {
      const Ds = (0, vs.c)(ss, Ts);
      if (Ds) return Ds;
      try {
        return Qs(Ts, ws).url
      } catch {
        return fs(4763)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);