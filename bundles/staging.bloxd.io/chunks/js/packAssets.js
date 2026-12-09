export const id = 58;
export const ids = [58, 266];
export const modules = {
  37652: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => ft,
      h: () => rt,
      k: () => it,
      o: () => bt,
      r: () => Ut,
      s: () => At,
      w: () => Kt,
      A: () => Tt,
      D: () => Ot,
      F: () => Gt,
      I: () => mt
    });
    const Lt = 1179937895,
      Rt = 1313821514;
    class At extends Error {
      constructor(tt) {
        super(`GLB refused: it ${tt}`), this.reason = tt, this.name = "GlbRefused"
      }
    }
    class bt extends Error {
      constructor(tt) {
        super(tt), this.name = "GlbError"
      }
    }
    class Ut extends bt {
      constructor(tt, pt, ht) {
        super(`fetching ${tt} failed: ${0===pt?ht:`${pt} ${ht}`}`), this.status = pt
      }
    }

    function Gt(tt) {
      return Reflect.get(tt, "scene")
    }
    const et = 5130562,
      kt = "is not a binary glTF 2.0 file";

    function mt(tt) {
      var pt;
      const ht = tt instanceof Uint8Array ? tt : new Uint8Array(tt),
        bt = function(tt) {
          const pt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
          if (tt.byteLength < 20 || pt.getUint32(0, !0) !== Lt || 2 !== pt.getUint32(4, !0)) return null;
          const ht = Math.min(pt.getUint32(8, !0), tt.byteLength),
            At = pt.getUint32(12, !0);
          if (pt.getUint32(16, !0) !== Rt || 20 + At > ht) return null;
          let bt;
          try {
            bt = JSON.parse((new TextDecoder).decode(tt.subarray(20, 20 + At)))
          } catch {
            return null
          }
          return "object" === typeof bt && null !== bt ? {
            json: bt,
            jsonEnd: 20 + At,
            length: ht
          } : null
        }(ht);
      if (null === bt) throw new At(kt);
      const Ut = bt.json,
        {
          jsonEnd: Gt,
          length: mt
        } = bt,
        Tt = new DataView(ht.buffer, ht.byteOffset, ht.byteLength);
      let Ot = -1,
        rt = 0;
      for (let Lt = Gt; Lt < mt;) {
        if (Lt + 8 > mt) throw new At(kt);
        const tt = Tt.getUint32(Lt, !0),
          pt = Tt.getUint32(Lt + 4, !0);
        if (Lt + 8 + tt > mt || pt === Rt || pt === et && -1 !== Ot) throw new At(kt);
        pt === et && (Ot = Lt + 8, rt = tt), Lt += 8 + tt
      }
      let ft = null;
      const Kt = null === (pt = Ut.buffers) || void 0 === pt ? void 0 : pt[0];
      if (-1 !== Ot && Kt && void 0 === Kt.uri) {
        if (!(Kt.byteLength >= 0) || Kt.byteLength > rt) throw new At(kt);
        ft = new Uint8Array(ht.buffer, ht.byteOffset + Ot, Kt.byteLength)
      }
      return {
        json: Ut,
        bin: ft,
        fileBytes: ht.byteLength
      }
    }

    function Tt(tt) {
      const pt = tt.slice(tt.indexOf(",") + 1),
        ht = Uint8Array.fromBase64;
      if (ht) return ht(pt).buffer;
      const Lt = atob(pt),
        Rt = new Uint8Array(Lt.length);
      for (let At = 0; At < Lt.length; At++) Rt[At] = Lt.charCodeAt(At);
      return Rt.buffer
    }
    async function Ot(tt) {
      if (tt.startsWith("data:")) return Tt(tt);
      const pt = await fetch(tt);
      if (!pt.ok) throw new Ut(tt, pt.status, pt.statusText);
      try {
        return await pt.arrayBuffer()
      } catch (ht) {
        if (ht instanceof TypeError) throw new Ut(tt, 0, `its download was cut off: ${ht.message}`);
        throw ht
      }
    }
    const rt = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      ft = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      Kt = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      it = [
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
  37640: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      packDisplayName: () => ft,
      packModelMessage: () => Kt,
      packModelSummary: () => qt,
      refusedPackModels: () => it
    });
    var Lt = ht(37643),
      Rt = ht(37652);
    const At = "DRACO",
      bt = 0,
      Ut = 1,
      Gt = 0,
      et = 1,
      kt = 32768;

    function mt(tt) {
      const pt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
      let ht = 0;
      const Lt = () => {
          if (ht >= tt.byteLength) throw new RangeError("past the stream");
          return tt[ht++]
        },
        Rt = () => {
          if (ht + 4 > tt.byteLength) throw new RangeError("past the stream");
          const Lt = pt.getUint32(ht, !0);
          return ht += 4, Lt
        },
        mt = () => {
          let tt = 0;
          for (let pt = 0; pt < 35; pt += 7) {
            const ht = Lt();
            if (tt += (127 & ht) * 2 ** pt, 0 === (128 & ht)) return tt
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let tt = 0; tt < At.length; tt++)
          if (Lt() !== At.charCodeAt(tt)) return null;
        const pt = Lt(),
          Tt = Lt(),
          Ot = Lt(),
          rt = Lt(),
          ft = Lt() | Lt() << 8;
        if (2 !== pt) return null;
        0 !== (ft & kt) && function(tt, pt, ht) {
          const Lt = () => {
              pt(ht())
            },
            Rt = () => {
              let ht = 1,
                Rt = !0;
              for (; ht > 0;) {
                ht--, Rt || Lt(), Rt = !1;
                const At = tt();
                for (let ht = 0; ht < At; ht++) Lt(), pt(tt());
                ht += tt()
              }
            },
            At = tt();
          for (let bt = 0; bt < At; bt++) tt(), Rt();
          Rt()
        }(mt, (pt => {
          if (ht + pt > tt.byteLength) throw new RangeError("past the stream");
          ht += pt
        }), Lt);
        const Kt = Tt < 2 ? Rt : mt;
        if (Ot === bt) return {
          faces: 0,
          vertices: Rt(),
          minor: Tt
        };
        if (Ot !== Ut) return null;
        if (rt === Gt) {
          return {
            faces: Kt(),
            vertices: Kt(),
            minor: Tt
          }
        }
        if (rt !== et) return null;
        Lt(), Tt < 2 && mt();
        const it = mt();
        return {
          faces: mt(),
          vertices: it,
          minor: Tt
        }
      } catch {
        return null
      }
    }

    function Tt(tt, pt, ht) {
      var Lt, Rt;
      if (null === (Lt = null === (Rt = tt.extensionsUsed) || void 0 === Rt ? void 0 : Rt.includes("KHR_draco_mesh_compression")) || void 0 === Lt || !Lt) return null;
      for (const ft of null !== (At = tt.meshes) && void 0 !== At ? At : []) {
        var At;
        for (const Lt of ft.primitives) {
          var bt, Ut, Gt, et, kt, Tt;
          const Rt = null === (bt = Lt.extensions) || void 0 === bt ? void 0 : bt.KHR_draco_mesh_compression;
          if ("object" !== typeof Rt || null === Rt) continue;
          const At = null === (Ut = tt.bufferViews) || void 0 === Ut ? void 0 : Ut[Rt.bufferView];
          if (null === pt || void 0 === At) return Ot;
          const ft = null !== (Gt = At.byteOffset) && void 0 !== Gt ? Gt : 0,
            Kt = mt(pt.subarray(ft, ft + At.byteLength));
          if (null === Kt && !ht) continue;
          const it = null !== (et = tt.accessors) && void 0 !== et ? et : [],
            qt = null === (kt = it[Lt.attributes.POSITION]) || void 0 === kt ? void 0 : kt.count,
            ot = void 0 === Lt.indices ? 0 : null === (Tt = it[Lt.indices]) || void 0 === Tt ? void 0 : Tt.count;
          if (null === Kt || void 0 === qt || void 0 === ot || 3 * Kt.faces !== ot || Kt.vertices > qt) return Ot;
          if (ht && Kt.minor < 2) return rt
        }
      }
      return null
    }
    const Ot = "has a Draco stream whose counts don't match its accessors",
      rt = "has a Draco stream too old to decode: export it again";

    function ft(tt) {
      var pt;
      return null !== (pt = tt.name) && void 0 !== pt ? pt : tt.fromFolderName || tt.id
    }

    function Kt(tt, pt, ht) {
      return `Texture pack "${tt}": model "${pt}" was not loaded because it ${ht}. The default model is used instead.`
    }

    function it(tt, pt, ht) {
      let {
        strictDraco: At = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const bt = {};
      for (const [Ut, Gt] of Object.entries(pt)) {
        let pt;
        if (Gt.startsWith("data:")) try {
          const tt = new Uint8Array((0, Rt.A)(Gt));
          if (pt = (0, Lt.e)(tt), null === pt) {
            const {
              json: ht,
              bin: Lt
            } = (0, Rt.I)(tt);
            pt = Tt(ht, Lt, At)
          }
        } catch {
          pt = "is not a binary glTF 2.0 file"
        } else pt = "loads data from outside the file";
        pt && (bt[Ut] = pt, ht && console.warn(Kt(tt, Ut, pt)))
      }
      return bt
    }

    function qt(tt, pt) {
      const ht = Object.keys(pt);
      if (0 === ht.length) return null;
      if (1 === ht.length) return Kt(tt, ht[0], pt[ht[0]]);
      const Lt = ht.map((tt => `"${tt}" ${pt[tt]}`)).join("; ");
      return `Texture pack "${tt}": ${ht.length} models were not loaded (${Lt}). The default models are used instead.`
    }
  },
  68653: (tt, pt, ht) => {
    ht.d(pt, {
      packAssets: () => it
    });
    var Lt = ht(2707),
      Rt = ht(2695),
      At = ht(37640),
      bt = ht(5609),
      Ut = ht(5642);

    function Gt(tt, pt, ht, Lt) {
      const Rt = `${(0,bt.b)(tt,pt)}|sheets${ht}`;
      return Lt === Ut.e ? Rt : `${Rt}|layers${Lt}`
    }
    var et = ht(5651),
      kt = ht(5567),
      mt = ht(5551),
      Tt = ht(5616);
    var Ot = ht(58777);
    const rt = 256;
    let ft = null,
      Kt = null;

    function it(tt) {
      var pt;
      let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ut.e;
      if ((null === (pt = ft) || void 0 === pt ? void 0 : pt.pack) === tt.pack && ft.maxLayerWidth === ht) return ft.assets;
      const it = (0, Ot.d)(tt.pack, (0, Ot.j)(tt));
      if (null === it || !(0, Rt.h)(it)) return Promise.resolve(null);
      const ot = async function(tt, pt, ht) {
        var Ot;
        const ft = null !== (Ot = tt.textureOverrides) && void 0 !== Ot ? Ot : {},
          {
            id: it,
            version: ot
          } = tt.metaData,
          It = pt && it !== Lt.s.CUSTOM,
          Qt = {};
        It && (Kt = Qt);
        let Yt, Bt, Dt = It ? await async function(tt, pt, ht, Lt) {
          const Rt = Gt(tt, pt, ht, Ut.e),
            At = Gt(tt, pt, ht, Lt),
            et = await (0, bt.f)((tt => tt === Rt || tt === At));
          return null !== et && (Lt === Ut.e || et.blockAtlasWidth <= Lt) ? et : null
        }(it, ot, rt, ht): null;
        if (null === Dt) {
          const {
            blockMetadata: tt,
            getDefaultTexture: pt,
            textureNameToIndex: At
          } = await (0, Rt.m)(), Ut = (0, kt.d)(tt, ((tt, ht) => ({
            url: qt(ft, pt, tt, "block" === ht ? mt.g.BLOCK : mt.g.ITEM)
          }))), et = await
          function(tt, pt, ht, Lt, Rt, At) {
            return (0, Tt.e)((bt => bt.WasmTextureWorker.generateRequired(tt, pt, ht, Lt, Rt, At)))
          }(tt, At, Ut, it === Lt.c, ht, rt), Ot = et.assets;
          Dt = {
            ...Ot,
            averageColors: {}
          }, Yt = et.averageColors(), It && (Bt = Yt.then((async tt => {
            null !== tt && Kt === Qt && await
            function(tt, pt, ht, Lt, Rt) {
              return (0, bt.m)(Gt(tt, pt, Lt, Rt), ht)
            }(it, ot, {
              ...Ot,
              averageColors: tt
            }, rt, et.layerCap)
          })))
        }
        return function(tt, pt) {
          var ht, Lt;
          let Rt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Ut = tt.averageColors, 0 === Object.keys(null !== Ut && void 0 !== Ut ? Ut : {}).length ? null : tt.averageColors)),
            bt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Ut;
          const Gt = null !== (ht = pt.textureOverrides) && void 0 !== ht ? ht : {},
            kt = null !== (Lt = pt.modelOverrides) && void 0 !== Lt ? Lt : {},
            mt = 0 === Object.keys(kt).length ? {} : (0, At.refusedPackModels)((0, At.packDisplayName)(pt.metaData), kt, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: Tt,
              rotatedBlockTextures: Ot
            } = tt,
            rt = tt => {
              var pt, ht;
              return null !== (pt = null !== (ht = Tt[tt]) && void 0 !== ht ? ht : Ot[tt]) && void 0 !== pt ? pt : null
            };
          return {
            terrain: {
              atlasSheets: tt.blockAtlasArr,
              texture: rt
            },
            sheetPixels: [...tt.blockAtlasPixels],
            heldUntil: bt,
            sheetLayout: tt.imagesPerAtlas,
            sheetWidth: tt.blockAtlasWidth,
            armourAtlasUrl: tt.armourAtlas,
            texture: tt => {
              var pt, ht;
              return null !== (pt = null !== (ht = rt(tt)) && void 0 !== ht ? ht : (0, et.e)(Gt, tt)) && void 0 !== pt ? pt : null
            },
            model: tt => void 0 === mt[tt] && kt[tt] || null,
            averageColours: Rt
          }
        }(Dt, tt, Yt, Bt)
      }(it, null === tt.gameSource, ht), It = {
        pack: tt.pack,
        maxLayerWidth: ht,
        assets: ot
      };
      return ft = It, ot.catch((() => {
        ft === It && (ft = null)
      })), ot
    }

    function qt(tt, pt, Lt, Rt) {
      const At = (0, et.e)(tt, Lt);
      if (At) return At;
      try {
        return pt(Lt, Rt).url
      } catch {
        return ht(5691)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);