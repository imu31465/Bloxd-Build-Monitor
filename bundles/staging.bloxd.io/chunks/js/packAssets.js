export const id = 58;
export const ids = [58, 266];
export const modules = {
  37560: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ks,
      h: () => qs,
      l: () => Ms,
      n: () => Es,
      r: () => Ks,
      v: () => cs,
      x: () => Qs,
      B: () => Ps,
      E: () => xs,
      F: () => bs,
      H: () => Us
    });
    const us = 1179937895,
      ns = 1313821514;
    class cs extends Error {
      constructor(ss) {
        super(`GLB refused: it ${ss}`), this.reason = ss, this.name = "GlbRefused"
      }
    }
    class Es extends Error {
      constructor(ss) {
        super(ss), this.name = "GlbError"
      }
    }
    class Ks extends Es {
      constructor(ss, ws, Gs) {
        super(`fetching ${ss} failed: ${0===ws?Gs:`${ws} ${Gs}`}`), this.status = ws
      }
    }

    function bs(ss) {
      return Reflect.get(ss, "scene")
    }
    const os = 5130562,
      Zs = "is not a binary glTF 2.0 file";

    function Us(ss) {
      var ws;
      const Gs = ss instanceof Uint8Array ? ss : new Uint8Array(ss),
        Es = function(ss) {
          const ws = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
          if (ss.byteLength < 20 || ws.getUint32(0, !0) !== us || 2 !== ws.getUint32(4, !0)) return null;
          const Gs = Math.min(ws.getUint32(8, !0), ss.byteLength),
            cs = ws.getUint32(12, !0);
          if (ws.getUint32(16, !0) !== ns || 20 + cs > Gs) return null;
          let Es;
          try {
            Es = JSON.parse((new TextDecoder).decode(ss.subarray(20, 20 + cs)))
          } catch {
            return null
          }
          return "object" === typeof Es && null !== Es ? {
            json: Es,
            jsonEnd: 20 + cs,
            length: Gs
          } : null
        }(Gs);
      if (null === Es) throw new cs(Zs);
      const Ks = Es.json,
        {
          jsonEnd: bs,
          length: Us
        } = Es,
        Ps = new DataView(Gs.buffer, Gs.byteOffset, Gs.byteLength);
      let xs = -1,
        qs = 0;
      for (let us = bs; us < Us;) {
        if (us + 8 > Us) throw new cs(Zs);
        const ss = Ps.getUint32(us, !0),
          ws = Ps.getUint32(us + 4, !0);
        if (us + 8 + ss > Us || ws === ns || ws === os && -1 !== xs) throw new cs(Zs);
        ws === os && (xs = us + 8, qs = ss), us += 8 + ss
      }
      let ks = null;
      const Qs = null === (ws = Ks.buffers) || void 0 === ws ? void 0 : ws[0];
      if (-1 !== xs && Qs && void 0 === Qs.uri) {
        if (!(Qs.byteLength >= 0) || Qs.byteLength > qs) throw new cs(Zs);
        ks = new Uint8Array(Gs.buffer, Gs.byteOffset + xs, Qs.byteLength)
      }
      return {
        json: Ks,
        bin: ks,
        fileBytes: Gs.byteLength
      }
    }

    function Ps(ss) {
      const ws = ss.slice(ss.indexOf(",") + 1),
        Gs = Uint8Array.fromBase64;
      if (Gs) return Gs(ws).buffer;
      const us = atob(ws),
        ns = new Uint8Array(us.length);
      for (let cs = 0; cs < us.length; cs++) ns[cs] = us.charCodeAt(cs);
      return ns.buffer
    }
    async function xs(ss) {
      if (ss.startsWith("data:")) return Ps(ss);
      const ws = await fetch(ss);
      if (!ws.ok) throw new Ks(ss, ws.status, ws.statusText);
      try {
        return await ws.arrayBuffer()
      } catch (Gs) {
        if (Gs instanceof TypeError) throw new Ks(ss, 0, `its download was cut off: ${Gs.message}`);
        throw Gs
      }
    }
    const qs = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      ks = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      Qs = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      Ms = [
        ["POSITION", "position"],
        ["NORMAL", "normal"],
        ["TANGENT", "tangent"],
        ["TEXCOORD_0", "uv"],
        ["TEXCOORD_1", "uv2"],
        ["TEXCOORD_2", "uv3"],
        ["TEXCOORD_3", "uv4"],
        ["TEXCOORD_4", "uv5"],
        ["TEXCOORD_5", "uv6"],
        ["COLOR_0", "color"]
      ]
  },
  37551: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      packDisplayName: () => ks,
      packModelMessage: () => Qs,
      packModelSummary: () => ls,
      refusedPackModels: () => Ms
    });
    var us = Gs(37553),
      ns = Gs(37560);
    const cs = "DRACO",
      Es = 0,
      Ks = 1,
      bs = 0,
      os = 1,
      Zs = 32768;

    function Us(ss) {
      const ws = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      let Gs = 0;
      const us = () => {
          if (Gs >= ss.byteLength) throw new RangeError("past the stream");
          return ss[Gs++]
        },
        ns = () => {
          if (Gs + 4 > ss.byteLength) throw new RangeError("past the stream");
          const us = ws.getUint32(Gs, !0);
          return Gs += 4, us
        },
        Us = () => {
          let ss = 0;
          for (let ws = 0; ws < 35; ws += 7) {
            const Gs = us();
            if (ss += (127 & Gs) * 2 ** ws, 0 === (128 & Gs)) return ss
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let ss = 0; ss < cs.length; ss++)
          if (us() !== cs.charCodeAt(ss)) return null;
        const ws = us(),
          Ps = us(),
          xs = us(),
          qs = us(),
          ks = us() | us() << 8;
        if (2 !== ws) return null;
        0 !== (ks & Zs) && function(ss, ws, Gs) {
          const us = () => {
              ws(Gs())
            },
            ns = () => {
              let Gs = 1,
                ns = !0;
              for (; Gs > 0;) {
                Gs--, ns || us(), ns = !1;
                const cs = ss();
                for (let Gs = 0; Gs < cs; Gs++) us(), ws(ss());
                Gs += ss()
              }
            },
            cs = ss();
          for (let Es = 0; Es < cs; Es++) ss(), ns();
          ns()
        }(Us, (ws => {
          if (Gs + ws > ss.byteLength) throw new RangeError("past the stream");
          Gs += ws
        }), us);
        const Qs = Ps < 2 ? ns : Us;
        if (xs === Es) return {
          faces: 0,
          vertices: ns(),
          minor: Ps
        };
        if (xs !== Ks) return null;
        if (qs === bs) {
          return {
            faces: Qs(),
            vertices: Qs(),
            minor: Ps
          }
        }
        if (qs !== os) return null;
        us(), Ps < 2 && Us();
        const Ms = Us();
        return {
          faces: Us(),
          vertices: Ms,
          minor: Ps
        }
      } catch {
        return null
      }
    }

    function Ps(ss, ws, Gs) {
      var us, ns;
      if (null === (us = null === (ns = ss.extensionsUsed) || void 0 === ns ? void 0 : ns.includes("KHR_draco_mesh_compression")) || void 0 === us || !us) return null;
      for (const ks of null !== (cs = ss.meshes) && void 0 !== cs ? cs : []) {
        var cs;
        for (const us of ks.primitives) {
          var Es, Ks, bs, os, Zs, Ps;
          const ns = null === (Es = us.extensions) || void 0 === Es ? void 0 : Es.KHR_draco_mesh_compression;
          if ("object" !== typeof ns || null === ns) continue;
          const cs = null === (Ks = ss.bufferViews) || void 0 === Ks ? void 0 : Ks[ns.bufferView];
          if (null === ws || void 0 === cs) return xs;
          const ks = null !== (bs = cs.byteOffset) && void 0 !== bs ? bs : 0,
            Qs = Us(ws.subarray(ks, ks + cs.byteLength));
          if (null === Qs && !Gs) continue;
          const Ms = null !== (os = ss.accessors) && void 0 !== os ? os : [],
            ls = null === (Zs = Ms[us.attributes.POSITION]) || void 0 === Zs ? void 0 : Zs.count,
            Cs = void 0 === us.indices ? 0 : null === (Ps = Ms[us.indices]) || void 0 === Ps ? void 0 : Ps.count;
          if (null === Qs || void 0 === ls || void 0 === Cs || 3 * Qs.faces !== Cs || Qs.vertices > ls) return xs;
          if (Gs && Qs.minor < 2) return qs
        }
      }
      return null
    }
    const xs = "has a Draco stream whose counts don't match its accessors",
      qs = "has a Draco stream too old to decode: export it again";

    function ks(ss) {
      var ws;
      return null !== (ws = ss.name) && void 0 !== ws ? ws : ss.fromFolderName || ss.id
    }

    function Qs(ss, ws, Gs) {
      return `Texture pack "${ss}": model "${ws}" was not loaded because it ${Gs}. The default model is used instead.`
    }

    function Ms(ss, ws, Gs) {
      let {
        strictDraco: cs = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Es = {};
      for (const [Ks, bs] of Object.entries(ws)) {
        let ws;
        if (bs.startsWith("data:")) try {
          const ss = new Uint8Array((0, ns.B)(bs));
          if (ws = (0, us.d)(ss), null === ws) {
            const {
              json: Gs,
              bin: us
            } = (0, ns.H)(ss);
            ws = Ps(Gs, us, cs)
          }
        } catch {
          ws = "is not a binary glTF 2.0 file"
        } else ws = "loads data from outside the file";
        ws && (Es[Ks] = ws, Gs && console.warn(Qs(ss, Ks, ws)))
      }
      return Es
    }

    function ls(ss, ws) {
      const Gs = Object.keys(ws);
      if (0 === Gs.length) return null;
      if (1 === Gs.length) return Qs(ss, Gs[0], ws[Gs[0]]);
      const us = Gs.map((ss => `"${ss}" ${ws[ss]}`)).join("; ");
      return `Texture pack "${ss}": ${Gs.length} models were not loaded (${us}). The default models are used instead.`
    }
  },
  68442: (ss, ws, Gs) => {
    Gs.d(ws, {
      packAssets: () => Ms
    });
    var us = Gs(2667),
      ns = Gs(2657),
      cs = Gs(37551),
      Es = Gs(5555),
      Ks = Gs(5588);

    function bs(ss, ws, Gs, us) {
      const ns = `${(0,Es.b)(ss,ws)}|sheets${Gs}`;
      return us === Ks.e ? ns : `${ns}|layers${us}`
    }
    var os = Gs(5597),
      Zs = Gs(5525),
      Us = Gs(5513),
      Ps = Gs(5559);
    var xs = Gs(58480);
    const qs = 256;
    let ks = null,
      Qs = null;

    function Ms(ss) {
      var ws;
      let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks.e;
      if ((null === (ws = ks) || void 0 === ws ? void 0 : ws.pack) === ss.pack && ks.maxLayerWidth === Gs) return ks.assets;
      const Ms = (0, xs.g)(ss.pack, (0, xs.o)(ss));
      if (null === Ms || !(0, ns.g)(Ms)) return Promise.resolve(null);
      const Cs = async function(ss, ws, Gs) {
        var xs;
        const ks = null !== (xs = ss.textureOverrides) && void 0 !== xs ? xs : {},
          {
            id: Ms,
            version: Cs
          } = ss.metaData,
          ms = ws && Ms !== us.r.CUSTOM,
          gs = {};
        ms && (Qs = gs);
        let rs, Ds, ys = ms ? await async function(ss, ws, Gs, us) {
          const ns = bs(ss, ws, Gs, Ks.e),
            cs = bs(ss, ws, Gs, us),
            os = await (0, Es.g)((ss => ss === ns || ss === cs));
          return null !== os && (us === Ks.e || os.blockAtlasWidth <= us) ? os : null
        }(Ms, Cs, qs, Gs): null;
        if (null === ys) {
          const {
            blockMetadata: ss,
            getDefaultTexture: ws,
            textureNameToIndex: cs
          } = await (0, ns.i)(), Ks = (0, Zs.e)(ss, ((ss, Gs) => ({
            url: ls(ks, ws, ss, "block" === Gs ? Us.f.BLOCK : Us.f.ITEM)
          }))), os = await
          function(ss, ws, Gs, us, ns, cs) {
            return (0, Ps.d)((Es => Es.WasmTextureWorker.generateRequired(ss, ws, Gs, us, ns, cs)))
          }(ss, cs, Ks, Ms === us.e, Gs, qs), xs = os.assets;
          ys = {
            ...xs,
            averageColors: {}
          }, rs = os.averageColors(), ms && (Ds = rs.then((async ss => {
            null !== ss && Qs === gs && await
            function(ss, ws, Gs, us, ns) {
              return (0, Es.j)(bs(ss, ws, us, ns), Gs)
            }(Ms, Cs, {
              ...xs,
              averageColors: ss
            }, qs, os.layerCap)
          })))
        }
        return function(ss, ws) {
          var Gs, us;
          let ns = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Ks = ss.averageColors, 0 === Object.keys(null !== Ks && void 0 !== Ks ? Ks : {}).length ? null : ss.averageColors)),
            Es = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Ks;
          const bs = null !== (Gs = ws.textureOverrides) && void 0 !== Gs ? Gs : {},
            Zs = null !== (us = ws.modelOverrides) && void 0 !== us ? us : {},
            Us = 0 === Object.keys(Zs).length ? {} : (0, cs.refusedPackModels)((0, cs.packDisplayName)(ws.metaData), Zs, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: Ps,
              rotatedBlockTextures: xs
            } = ss,
            qs = ss => {
              var ws, Gs;
              return null !== (ws = null !== (Gs = Ps[ss]) && void 0 !== Gs ? Gs : xs[ss]) && void 0 !== ws ? ws : null
            };
          return {
            terrain: {
              atlasSheets: ss.blockAtlasArr,
              texture: qs
            },
            sheetPixels: [...ss.blockAtlasPixels],
            heldUntil: Es,
            sheetLayout: ss.imagesPerAtlas,
            sheetWidth: ss.blockAtlasWidth,
            armourAtlasUrl: ss.armourAtlas,
            texture: ss => {
              var ws, Gs;
              return null !== (ws = null !== (Gs = qs(ss)) && void 0 !== Gs ? Gs : (0, os.b)(bs, ss)) && void 0 !== ws ? ws : null
            },
            model: ss => void 0 === Us[ss] && Zs[ss] || null,
            averageColours: ns
          }
        }(ys, ss, rs, Ds)
      }(Ms, null === ss.gameSource, Gs), ms = {
        pack: ss.pack,
        maxLayerWidth: Gs,
        assets: Cs
      };
      return ks = ms, Cs.catch((() => {
        ks === ms && (ks = null)
      })), Cs
    }

    function ls(ss, ws, us, ns) {
      const cs = (0, os.b)(ss, us);
      if (cs) return cs;
      try {
        return ws(us, ns).url
      } catch {
        return Gs(5646)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);