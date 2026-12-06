export const id = 58;
export const ids = [58, 257];
export const modules = {
  36740: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      packDisplayName: () => Hs,
      packModelMessage: () => Ts,
      packModelSummary: () => ws,
      refusedPackModels: () => Ms
    });
    var ks = ts(36742),
      os = ts(36747);
    const Es = "DRACO",
      Ps = 0,
      Os = 1,
      zs = 0,
      hs = 1,
      ps = 32768;

    function xs(ss) {
      const Cs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      let ts = 0;
      const ks = () => {
          if (ts >= ss.byteLength) throw new RangeError("past the stream");
          return ss[ts++]
        },
        os = () => {
          if (ts + 4 > ss.byteLength) throw new RangeError("past the stream");
          const ks = Cs.getUint32(ts, !0);
          return ts += 4, ks
        },
        xs = () => {
          let ss = 0;
          for (let Cs = 0; Cs < 35; Cs += 7) {
            const ts = ks();
            if (ss += (127 & ts) * 2 ** Cs, 0 === (128 & ts)) return ss
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let ss = 0; ss < Es.length; ss++)
          if (ks() !== Es.charCodeAt(ss)) return null;
        const Cs = ks(),
          Ds = ks(),
          qs = ks(),
          fs = ks(),
          Hs = ks() | ks() << 8;
        if (2 !== Cs) return null;
        0 !== (Hs & ps) && function(ss, Cs, ts) {
          const ks = () => {
              Cs(ts())
            },
            os = () => {
              let ts = 1,
                os = !0;
              for (; ts > 0;) {
                ts--, os || ks(), os = !1;
                const Es = ss();
                for (let ts = 0; ts < Es; ts++) ks(), Cs(ss());
                ts += ss()
              }
            },
            Es = ss();
          for (let Ps = 0; Ps < Es; Ps++) ss(), os();
          os()
        }(xs, (Cs => {
          if (ts + Cs > ss.byteLength) throw new RangeError("past the stream");
          ts += Cs
        }), ks);
        const Ts = Ds < 2 ? os : xs;
        if (qs === Ps) return {
          faces: 0,
          vertices: os(),
          minor: Ds
        };
        if (qs !== Os) return null;
        if (fs === zs) {
          return {
            faces: Ts(),
            vertices: Ts(),
            minor: Ds
          }
        }
        if (fs !== hs) return null;
        ks(), Ds < 2 && xs();
        const Ms = xs();
        return {
          faces: xs(),
          vertices: Ms,
          minor: Ds
        }
      } catch {
        return null
      }
    }

    function Ds(ss, Cs, ts) {
      var ks, os;
      if (null === (ks = null === (os = ss.extensionsUsed) || void 0 === os ? void 0 : os.includes("KHR_draco_mesh_compression")) || void 0 === ks || !ks) return null;
      for (const Hs of null !== (Es = ss.meshes) && void 0 !== Es ? Es : []) {
        var Es;
        for (const ks of Hs.primitives) {
          var Ps, Os, zs, hs, ps, Ds;
          const os = null === (Ps = ks.extensions) || void 0 === Ps ? void 0 : Ps.KHR_draco_mesh_compression;
          if ("object" !== typeof os || null === os) continue;
          const Es = null === (Os = ss.bufferViews) || void 0 === Os ? void 0 : Os[os.bufferView];
          if (null === Cs || void 0 === Es) return qs;
          const Hs = null !== (zs = Es.byteOffset) && void 0 !== zs ? zs : 0,
            Ts = xs(Cs.subarray(Hs, Hs + Es.byteLength));
          if (null === Ts && !ts) continue;
          const Ms = null !== (hs = ss.accessors) && void 0 !== hs ? hs : [],
            ws = null === (ps = Ms[ks.attributes.POSITION]) || void 0 === ps ? void 0 : ps.count,
            Xs = void 0 === ks.indices ? 0 : null === (Ds = Ms[ks.indices]) || void 0 === Ds ? void 0 : Ds.count;
          if (null === Ts || void 0 === ws || void 0 === Xs || 3 * Ts.faces !== Xs || Ts.vertices > ws) return qs;
          if (ts && Ts.minor < 2) return fs
        }
      }
      return null
    }
    const qs = "has a Draco stream whose counts don't match its accessors",
      fs = "has a Draco stream too old to decode: export it again";

    function Hs(ss) {
      var Cs;
      return null !== (Cs = ss.name) && void 0 !== Cs ? Cs : ss.fromFolderName || ss.id
    }

    function Ts(ss, Cs, ts) {
      return `Texture pack "${ss}": model "${Cs}" was not loaded because it ${ts}. The default model is used instead.`
    }

    function Ms(ss, Cs, ts) {
      let {
        strictDraco: Es = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Ps = {};
      for (const [Os, zs] of Object.entries(Cs)) {
        let Cs;
        if (zs.startsWith("data:")) try {
          const ss = new Uint8Array((0, os.u)(zs));
          if (Cs = (0, ks.d)(ss), null === Cs) {
            const {
              json: ts,
              bin: ks
            } = (0, os.C)(ss);
            Cs = Ds(ts, ks, Es)
          }
        } catch {
          Cs = "is not a binary glTF 2.0 file"
        } else Cs = "loads data from outside the file";
        Cs && (Ps[Os] = Cs, ts && console.warn(Ts(ss, Os, Cs)))
      }
      return Ps
    }

    function ws(ss, Cs) {
      const ts = Object.keys(Cs);
      if (0 === ts.length) return null;
      if (1 === ts.length) return Ts(ss, ts[0], Cs[ts[0]]);
      const ks = ts.map((ss => `"${ss}" ${Cs[ss]}`)).join("; ");
      return `Texture pack "${ss}": ${ts.length} models were not loaded (${ks}). The default models are used instead.`
    }
  },
  67374: (ss, Cs, ts) => {
    ts.d(Cs, {
      packAssets: () => Ms
    });
    var ks = ts(2730),
      os = ts(2708),
      Es = ts(36740),
      Ps = ts(5149),
      Os = ts(5179);

    function zs(ss, Cs, ts, ks) {
      const os = `${(0,Ps.c)(ss,Cs)}|sheets${ts}`;
      return ks === Os.c ? os : `${os}|layers${ks}`
    }
    var hs = ts(5188),
      ps = ts(5126),
      xs = ts(5114),
      Ds = ts(5151);
    var qs = ts(57481);
    const fs = 256;
    let Hs = null,
      Ts = null;

    function Ms(ss) {
      var Cs;
      let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Os.c;
      if ((null === (Cs = Hs) || void 0 === Cs ? void 0 : Cs.pack) === ss.pack && Hs.maxLayerWidth === ts) return Hs.assets;
      const Ms = (0, qs.c)(ss.pack, (0, qs.h)(ss));
      if (null === Ms || !(0, os.e)(Ms)) return Promise.resolve(null);
      const Xs = async function(ss, Cs, ts) {
        var qs;
        const Hs = null !== (qs = ss.textureOverrides) && void 0 !== qs ? qs : {},
          {
            id: Ms,
            version: Xs
          } = ss.metaData,
          As = Cs && Ms !== ks.q.CUSTOM,
          Ss = {};
        As && (Ts = Ss);
        let us, ns, vs = As ? await async function(ss, Cs, ts, ks) {
          const os = zs(ss, Cs, ts, Os.c),
            Es = zs(ss, Cs, ts, ks),
            hs = await (0, Ps.f)((ss => ss === os || ss === Es));
          return null !== hs && (ks === Os.c || hs.blockAtlasWidth <= ks) ? hs : null
        }(Ms, Xs, fs, ts): null;
        if (null === vs) {
          const {
            blockMetadata: ss,
            getDefaultTexture: Cs,
            textureNameToIndex: Es
          } = await (0, os.l)(), Os = (0, ps.e)(ss, ((ss, ts) => ({
            url: ws(Hs, Cs, ss, "block" === ts ? xs.e.BLOCK : xs.e.ITEM)
          }))), hs = await
          function(ss, Cs, ts, ks, os, Es) {
            return (0, Ds.e)((Ps => Ps.WasmTextureWorker.generateRequired(ss, Cs, ts, ks, os, Es)))
          }(ss, Es, Os, Ms === ks.c, ts, fs), qs = hs.assets;
          vs = {
            ...qs,
            averageColors: {}
          }, us = hs.averageColors(), As && (ns = us.then((async ss => {
            null !== ss && Ts === Ss && await
            function(ss, Cs, ts, ks, os) {
              return (0, Ps.l)(zs(ss, Cs, ks, os), ts)
            }(Ms, Xs, {
              ...qs,
              averageColors: ss
            }, fs, hs.layerCap)
          })))
        }
        return function(ss, Cs) {
          var ts, ks;
          let os = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Os = ss.averageColors, 0 === Object.keys(null !== Os && void 0 !== Os ? Os : {}).length ? null : ss.averageColors)),
            Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Os;
          const zs = null !== (ts = Cs.textureOverrides) && void 0 !== ts ? ts : {},
            ps = null !== (ks = Cs.modelOverrides) && void 0 !== ks ? ks : {},
            xs = 0 === Object.keys(ps).length ? {} : (0, Es.refusedPackModels)((0, Es.packDisplayName)(Cs.metaData), ps, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: Ds,
              rotatedBlockTextures: qs
            } = ss,
            fs = ss => {
              var Cs, ts;
              return null !== (Cs = null !== (ts = Ds[ss]) && void 0 !== ts ? ts : qs[ss]) && void 0 !== Cs ? Cs : null
            };
          return {
            terrain: {
              atlasSheets: ss.blockAtlasArr,
              texture: fs
            },
            sheetPixels: [...ss.blockAtlasPixels],
            heldUntil: Ps,
            sheetLayout: ss.imagesPerAtlas,
            sheetWidth: ss.blockAtlasWidth,
            armourAtlasUrl: ss.armourAtlas,
            texture: ss => {
              var Cs, ts;
              return null !== (Cs = null !== (ts = fs(ss)) && void 0 !== ts ? ts : (0, hs.c)(zs, ss)) && void 0 !== Cs ? Cs : null
            },
            model: ss => void 0 === xs[ss] && ps[ss] || null,
            averageColours: os
          }
        }(vs, ss, us, ns)
      }(Ms, null === ss.gameSource, ts), As = {
        pack: ss.pack,
        maxLayerWidth: ts,
        assets: Xs
      };
      return Hs = As, Xs.catch((() => {
        Hs === As && (Hs = null)
      })), Xs
    }

    function ws(ss, Cs, ks, os) {
      const Es = (0, hs.c)(ss, ks);
      if (Es) return Es;
      try {
        return Cs(ks, os).url
      } catch {
        return ts(5239)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);