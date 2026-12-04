export const id = 58;
export const ids = [58, 257];
export const modules = {
  36898: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      packDisplayName: () => Vs,
      packModelMessage: () => Fs,
      packModelSummary: () => Os,
      refusedPackModels: () => is
    });
    var fs = xs(36905),
      Bs = xs(36908);
    const Gs = "DRACO",
      Ys = 0,
      Xs = 1,
      rs = 0,
      Es = 1,
      qs = 32768;

    function Ns(ss) {
      const ds = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      let xs = 0;
      const fs = () => {
          if (xs >= ss.byteLength) throw new RangeError("past the stream");
          return ss[xs++]
        },
        Bs = () => {
          if (xs + 4 > ss.byteLength) throw new RangeError("past the stream");
          const fs = ds.getUint32(xs, !0);
          return xs += 4, fs
        },
        Ns = () => {
          let ss = 0;
          for (let ds = 0; ds < 35; ds += 7) {
            const xs = fs();
            if (ss += (127 & xs) * 2 ** ds, 0 === (128 & xs)) return ss
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let ss = 0; ss < Gs.length; ss++)
          if (fs() !== Gs.charCodeAt(ss)) return null;
        const ds = fs(),
          Ks = fs(),
          ws = fs(),
          Ls = fs(),
          Vs = fs() | fs() << 8;
        if (2 !== ds) return null;
        0 !== (Vs & qs) && function(ss, ds, xs) {
          const fs = () => {
              ds(xs())
            },
            Bs = () => {
              let xs = 1,
                Bs = !0;
              for (; xs > 0;) {
                xs--, Bs || fs(), Bs = !1;
                const Gs = ss();
                for (let xs = 0; xs < Gs; xs++) fs(), ds(ss());
                xs += ss()
              }
            },
            Gs = ss();
          for (let Ys = 0; Ys < Gs; Ys++) ss(), Bs();
          Bs()
        }(Ns, (ds => {
          if (xs + ds > ss.byteLength) throw new RangeError("past the stream");
          xs += ds
        }), fs);
        const Fs = Ks < 2 ? Bs : Ns;
        if (ws === Ys) return {
          faces: 0,
          vertices: Bs(),
          minor: Ks
        };
        if (ws !== Xs) return null;
        if (Ls === rs) {
          return {
            faces: Fs(),
            vertices: Fs(),
            minor: Ks
          }
        }
        if (Ls !== Es) return null;
        fs(), Ks < 2 && Ns();
        const is = Ns();
        return {
          faces: Ns(),
          vertices: is,
          minor: Ks
        }
      } catch {
        return null
      }
    }

    function Ks(ss, ds, xs) {
      var fs, Bs;
      if (null === (fs = null === (Bs = ss.extensionsUsed) || void 0 === Bs ? void 0 : Bs.includes("KHR_draco_mesh_compression")) || void 0 === fs || !fs) return null;
      for (const Vs of null !== (Gs = ss.meshes) && void 0 !== Gs ? Gs : []) {
        var Gs;
        for (const fs of Vs.primitives) {
          var Ys, Xs, rs, Es, qs, Ks;
          const Bs = null === (Ys = fs.extensions) || void 0 === Ys ? void 0 : Ys.KHR_draco_mesh_compression;
          if ("object" !== typeof Bs || null === Bs) continue;
          const Gs = null === (Xs = ss.bufferViews) || void 0 === Xs ? void 0 : Xs[Bs.bufferView];
          if (null === ds || void 0 === Gs) return ws;
          const Vs = null !== (rs = Gs.byteOffset) && void 0 !== rs ? rs : 0,
            Fs = Ns(ds.subarray(Vs, Vs + Gs.byteLength));
          if (null === Fs && !xs) continue;
          const is = null !== (Es = ss.accessors) && void 0 !== Es ? Es : [],
            Os = null === (qs = is[fs.attributes.POSITION]) || void 0 === qs ? void 0 : qs.count,
            ps = void 0 === fs.indices ? 0 : null === (Ks = is[fs.indices]) || void 0 === Ks ? void 0 : Ks.count;
          if (null === Fs || void 0 === Os || void 0 === ps || 3 * Fs.faces !== ps || Fs.vertices > Os) return ws;
          if (xs && Fs.minor < 2) return Ls
        }
      }
      return null
    }
    const ws = "has a Draco stream whose counts don't match its accessors",
      Ls = "has a Draco stream too old to decode: export it again";

    function Vs(ss) {
      var ds;
      return null !== (ds = ss.name) && void 0 !== ds ? ds : ss.fromFolderName || ss.id
    }

    function Fs(ss, ds, xs) {
      return `Texture pack "${ss}": model "${ds}" was not loaded because it ${xs}. The default model is used instead.`
    }

    function is(ss, ds, xs) {
      let {
        strictDraco: Gs = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Ys = {};
      for (const [Xs, rs] of Object.entries(ds)) {
        let ds;
        if (rs.startsWith("data:")) try {
          const ss = new Uint8Array((0, Bs.r)(rs));
          if (ds = (0, fs.c)(ss), null === ds) {
            const {
              json: xs,
              bin: fs
            } = (0, Bs.z)(ss);
            ds = Ks(xs, fs, Gs)
          }
        } catch {
          ds = "is not a binary glTF 2.0 file"
        } else ds = "loads data from outside the file";
        ds && (Ys[Xs] = ds, xs && console.warn(Fs(ss, Xs, ds)))
      }
      return Ys
    }

    function Os(ss, ds) {
      const xs = Object.keys(ds);
      if (0 === xs.length) return null;
      if (1 === xs.length) return Fs(ss, xs[0], ds[xs[0]]);
      const fs = xs.map((ss => `"${ss}" ${ds[ss]}`)).join("; ");
      return `Texture pack "${ss}": ${xs.length} models were not loaded (${fs}). The default models are used instead.`
    }
  },
  67381: (ss, ds, xs) => {
    xs.d(ds, {
      packAssets: () => is
    });
    var fs = xs(2732),
      Bs = xs(2713),
      Gs = xs(36898),
      Ys = xs(5098),
      Xs = xs(5127);

    function rs(ss, ds, xs, fs) {
      const Bs = `${(0,Ys.d)(ss,ds)}|sheets${xs}`;
      return fs === Xs.d ? Bs : `${Bs}|layers${fs}`
    }
    var Es = xs(5132),
      qs = xs(5069),
      Ns = xs(5058),
      Ks = xs(5100);
    var ws = xs(57516);
    const Ls = 256;
    let Vs = null,
      Fs = null;

    function is(ss) {
      var ds;
      let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xs.d;
      if ((null === (ds = Vs) || void 0 === ds ? void 0 : ds.pack) === ss.pack && Vs.maxLayerWidth === xs) return Vs.assets;
      const is = (0, ws.c)(ss.pack, (0, ws.g)(ss));
      if (null === is || !(0, Bs.d)(is)) return Promise.resolve(null);
      const ps = async function(ss, ds, xs) {
        var ws;
        const Vs = null !== (ws = ss.textureOverrides) && void 0 !== ws ? ws : {},
          {
            id: is,
            version: ps
          } = ss.metaData,
          us = ds && is !== fs.m.CUSTOM,
          gs = {};
        us && (Fs = gs);
        let es, Rs, Ss = us ? await async function(ss, ds, xs, fs) {
          const Bs = rs(ss, ds, xs, Xs.d),
            Gs = rs(ss, ds, xs, fs),
            Es = await (0, Ys.g)((ss => ss === Bs || ss === Gs));
          return null !== Es && (fs === Xs.d || Es.blockAtlasWidth <= fs) ? Es : null
        }(is, ps, Ls, xs): null;
        if (null === Ss) {
          const {
            blockMetadata: ss,
            getDefaultTexture: ds,
            textureNameToIndex: Gs
          } = await (0, Bs.i)(), Xs = (0, qs.e)(ss, ((ss, xs) => ({
            url: Os(Vs, ds, ss, "block" === xs ? Ns.e.BLOCK : Ns.e.ITEM)
          }))), Es = await
          function(ss, ds, xs, fs, Bs, Gs) {
            return (0, Ks.d)((Ys => Ys.WasmTextureWorker.generateRequired(ss, ds, xs, fs, Bs, Gs)))
          }(ss, Gs, Xs, is === fs.d, xs, Ls), ws = Es.assets;
          Ss = {
            ...ws,
            averageColors: {}
          }, es = Es.averageColors(), us && (Rs = es.then((async ss => {
            null !== ss && Fs === gs && await
            function(ss, ds, xs, fs, Bs) {
              return (0, Ys.l)(rs(ss, ds, fs, Bs), xs)
            }(is, ps, {
              ...ws,
              averageColors: ss
            }, Ls, Es.layerCap)
          })))
        }
        return function(ss, ds) {
          var xs, fs;
          let Bs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Xs = ss.averageColors, 0 === Object.keys(null !== Xs && void 0 !== Xs ? Xs : {}).length ? null : ss.averageColors)),
            Ys = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Xs;
          const rs = null !== (xs = ds.textureOverrides) && void 0 !== xs ? xs : {},
            qs = null !== (fs = ds.modelOverrides) && void 0 !== fs ? fs : {},
            Ns = 0 === Object.keys(qs).length ? {} : (0, Gs.refusedPackModels)((0, Gs.packDisplayName)(ds.metaData), qs, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: Ks,
              rotatedBlockTextures: ws
            } = ss,
            Ls = ss => {
              var ds, xs;
              return null !== (ds = null !== (xs = Ks[ss]) && void 0 !== xs ? xs : ws[ss]) && void 0 !== ds ? ds : null
            };
          return {
            terrain: {
              atlasSheets: ss.blockAtlasArr,
              texture: Ls
            },
            sheetPixels: [...ss.blockAtlasPixels],
            heldUntil: Ys,
            sheetLayout: ss.imagesPerAtlas,
            sheetWidth: ss.blockAtlasWidth,
            armourAtlasUrl: ss.armourAtlas,
            texture: ss => {
              var ds, xs;
              return null !== (ds = null !== (xs = Ls(ss)) && void 0 !== xs ? xs : (0, Es.d)(rs, ss)) && void 0 !== ds ? ds : null
            },
            model: ss => void 0 === Ns[ss] && qs[ss] || null,
            averageColours: Bs
          }
        }(Ss, ss, es, Rs)
      }(is, null === ss.gameSource, xs), us = {
        pack: ss.pack,
        maxLayerWidth: xs,
        assets: ps
      };
      return Vs = us, ps.catch((() => {
        Vs === us && (Vs = null)
      })), ps
    }

    function Os(ss, ds, fs, Bs) {
      const Gs = (0, Es.d)(ss, fs);
      if (Gs) return Gs;
      try {
        return ds(fs, Bs).url
      } catch {
        return xs(5182)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);