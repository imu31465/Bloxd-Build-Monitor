export const id = 53;
export const ids = [53, 233];
export const modules = {
  35557: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      packDisplayName: () => nt,
      packModelMessage: () => ot,
      packModelSummary: () => it,
      refusedPackModels: () => rt
    });
    var dt = bt(35564),
      qt = bt(35573);
    const Kt = "DRACO",
      Wt = 0,
      Dt = 1,
      Qt = 0,
      Ct = 1,
      Jt = 32768;

    function Vt(tt) {
      const jt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
      let bt = 0;
      const dt = () => {
          if (bt >= tt.byteLength) throw new RangeError("past the stream");
          return tt[bt++]
        },
        qt = () => {
          if (bt + 4 > tt.byteLength) throw new RangeError("past the stream");
          const dt = jt.getUint32(bt, !0);
          return bt += 4, dt
        },
        Vt = () => {
          let tt = 0;
          for (let jt = 0; jt < 35; jt += 7) {
            const bt = dt();
            if (tt += (127 & bt) * 2 ** jt, 0 === (128 & bt)) return tt
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let tt = 0; tt < Kt.length; tt++)
          if (dt() !== Kt.charCodeAt(tt)) return null;
        const jt = dt(),
          pt = dt(),
          It = dt(),
          Tt = dt(),
          nt = dt() | dt() << 8;
        if (2 !== jt) return null;
        0 !== (nt & Jt) && function(tt, jt, bt) {
          const dt = () => {
              jt(bt())
            },
            qt = () => {
              let bt = 1,
                qt = !0;
              for (; bt > 0;) {
                bt--, qt || dt(), qt = !1;
                const Kt = tt();
                for (let bt = 0; bt < Kt; bt++) dt(), jt(tt());
                bt += tt()
              }
            },
            Kt = tt();
          for (let Wt = 0; Wt < Kt; Wt++) tt(), qt();
          qt()
        }(Vt, (jt => {
          if (bt + jt > tt.byteLength) throw new RangeError("past the stream");
          bt += jt
        }), dt);
        const ot = pt < 2 ? qt : Vt;
        if (It === Wt) return {
          faces: 0,
          vertices: qt(),
          minor: pt
        };
        if (It !== Dt) return null;
        if (Tt === Qt) {
          return {
            faces: ot(),
            vertices: ot(),
            minor: pt
          }
        }
        if (Tt !== Ct) return null;
        dt(), pt < 2 && Vt();
        const rt = Vt();
        return {
          faces: Vt(),
          vertices: rt,
          minor: pt
        }
      } catch {
        return null
      }
    }

    function pt(tt, jt, bt) {
      var dt, qt;
      if (null === (dt = null === (qt = tt.extensionsUsed) || void 0 === qt ? void 0 : qt.includes("KHR_draco_mesh_compression")) || void 0 === dt || !dt) return null;
      for (const nt of null !== (Kt = tt.meshes) && void 0 !== Kt ? Kt : []) {
        var Kt;
        for (const dt of nt.primitives) {
          var Wt, Dt, Qt, Ct, Jt, pt;
          const qt = null === (Wt = dt.extensions) || void 0 === Wt ? void 0 : Wt.KHR_draco_mesh_compression;
          if ("object" !== typeof qt || null === qt) continue;
          const Kt = null === (Dt = tt.bufferViews) || void 0 === Dt ? void 0 : Dt[qt.bufferView];
          if (null === jt || void 0 === Kt) return It;
          const nt = null !== (Qt = Kt.byteOffset) && void 0 !== Qt ? Qt : 0,
            ot = Vt(jt.subarray(nt, nt + Kt.byteLength));
          if (null === ot && !bt) continue;
          const rt = null !== (Ct = tt.accessors) && void 0 !== Ct ? Ct : [],
            it = null === (Jt = rt[dt.attributes.POSITION]) || void 0 === Jt ? void 0 : Jt.count,
            Rt = void 0 === dt.indices ? 0 : null === (pt = rt[dt.indices]) || void 0 === pt ? void 0 : pt.count;
          if (null === ot || void 0 === it || void 0 === Rt || 3 * ot.faces !== Rt || ot.vertices > it) return It;
          if (bt && ot.minor < 2) return Tt
        }
      }
      return null
    }
    const It = "has a Draco stream whose counts don't match its accessors",
      Tt = "has a Draco stream too old to decode: export it again";

    function nt(tt) {
      var jt;
      return null !== (jt = tt.name) && void 0 !== jt ? jt : tt.fromFolderName || tt.id
    }

    function ot(tt, jt, bt) {
      return `Texture pack "${tt}": model "${jt}" was not loaded because it ${bt}. The default model is used instead.`
    }

    function rt(tt, jt, bt) {
      let {
        strictDraco: Kt = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Wt = {};
      for (const [Dt, Qt] of Object.entries(jt)) {
        let jt;
        if (Qt.startsWith("data:")) try {
          const tt = new Uint8Array((0, qt.t)(Qt));
          if (jt = (0, dt.e)(tt), null === jt) {
            const {
              json: bt,
              bin: dt
            } = (0, qt.A)(tt);
            jt = pt(bt, dt, Kt)
          }
        } catch {
          jt = "is not a binary glTF 2.0 file"
        } else jt = "loads data from outside the file";
        jt && (Wt[Dt] = jt, bt && console.warn(ot(tt, Dt, jt)))
      }
      return Wt
    }

    function it(tt, jt) {
      const bt = Object.keys(jt);
      if (0 === bt.length) return null;
      if (1 === bt.length) return ot(tt, bt[0], jt[bt[0]]);
      const dt = bt.map((tt => `"${tt}" ${jt[tt]}`)).join("; ");
      return `Texture pack "${tt}": ${bt.length} models were not loaded (${dt}). The default models are used instead.`
    }
  },
  64883: (tt, jt, bt) => {
    bt.d(jt, {
      packAssets: () => rt
    });
    var dt = bt(2316),
      qt = bt(2293),
      Kt = bt(35557),
      Wt = bt(4434),
      Dt = bt(4461);

    function Qt(tt, jt, bt, dt) {
      const qt = `${(0,Wt.e)(tt,jt)}|sheets${bt}`;
      return dt === Dt.e ? qt : `${qt}|layers${dt}`
    }
    var Ct = bt(4464),
      Jt = bt(4408),
      Vt = bt(4398),
      pt = bt(4441);
    var It = bt(55054);
    const Tt = 256;
    let nt = null,
      ot = null;

    function rt(tt) {
      var jt;
      let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dt.e;
      if ((null === (jt = nt) || void 0 === jt ? void 0 : jt.pack) === tt.pack && nt.maxLayerWidth === bt) return nt.assets;
      const rt = (0, It.h)(tt.pack, (0, It.m)(tt));
      if (null === rt || !(0, qt.c)(rt)) return Promise.resolve(null);
      const Rt = async function(tt, jt, bt) {
        var It;
        const nt = null !== (It = tt.textureOverrides) && void 0 !== It ? It : {},
          {
            id: rt,
            version: Rt
          } = tt.metaData,
          zt = jt && rt !== dt.v.CUSTOM,
          lt = {};
        zt && (ot = lt);
        let Bt, Yt, Nt = zt ? await async function(tt, jt, bt, dt) {
          const qt = Qt(tt, jt, bt, Dt.e),
            Kt = Qt(tt, jt, bt, dt),
            Ct = await (0, Wt.h)((tt => tt === qt || tt === Kt));
          return null !== Ct && (dt === Dt.e || Ct.blockAtlasWidth <= dt) ? Ct : null
        }(rt, Rt, Tt, bt): null;
        if (null === Nt) {
          const {
            blockMetadata: tt,
            getDefaultTexture: jt,
            textureNameToIndex: Kt
          } = await (0, qt.g)(), Dt = (0, Jt.c)(tt, ((tt, bt) => ({
            url: it(nt, jt, tt, "block" === bt ? Vt.f.BLOCK : Vt.f.ITEM)
          }))), Ct = await
          function(tt, jt, bt, dt, qt, Kt) {
            return (0, pt.d)((Wt => Wt.WasmTextureWorker.generateRequired(tt, jt, bt, dt, qt, Kt)))
          }(tt, Kt, Dt, rt === dt.d, bt, Tt), It = Ct.assets;
          Nt = {
            ...It,
            averageColors: {}
          }, Bt = Ct.averageColors(), zt && (Yt = Bt.then((async tt => {
            null !== tt && ot === lt && await
            function(tt, jt, bt, dt, qt) {
              return (0, Wt.m)(Qt(tt, jt, dt, qt), bt)
            }(rt, Rt, {
              ...It,
              averageColors: tt
            }, Tt, Ct.layerCap)
          })))
        }
        return function(tt, jt) {
          var bt, dt;
          let qt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((Dt = tt.averageColors, 0 === Object.keys(null !== Dt && void 0 !== Dt ? Dt : {}).length ? null : tt.averageColors)),
            Wt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var Dt;
          const Qt = null !== (bt = jt.textureOverrides) && void 0 !== bt ? bt : {},
            Jt = null !== (dt = jt.modelOverrides) && void 0 !== dt ? dt : {},
            Vt = 0 === Object.keys(Jt).length ? {} : (0, Kt.refusedPackModels)((0, Kt.packDisplayName)(jt.metaData), Jt, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: pt,
              rotatedBlockTextures: It
            } = tt,
            Tt = tt => {
              var jt, bt;
              return null !== (jt = null !== (bt = pt[tt]) && void 0 !== bt ? bt : It[tt]) && void 0 !== jt ? jt : null
            };
          return {
            terrain: {
              atlasSheets: tt.blockAtlasArr,
              texture: Tt
            },
            sheetPixels: [...tt.blockAtlasPixels],
            heldUntil: Wt,
            sheetLayout: tt.imagesPerAtlas,
            sheetWidth: tt.blockAtlasWidth,
            armourAtlasUrl: tt.armourAtlas,
            texture: tt => {
              var jt, bt;
              return null !== (jt = null !== (bt = Tt(tt)) && void 0 !== bt ? bt : (0, Ct.c)(Qt, tt)) && void 0 !== jt ? jt : null
            },
            model: tt => void 0 === Vt[tt] && Jt[tt] || null,
            averageColours: qt
          }
        }(Nt, tt, Bt, Yt)
      }(rt, null === tt.gameSource, bt), zt = {
        pack: tt.pack,
        maxLayerWidth: bt,
        assets: Rt
      };
      return nt = zt, Rt.catch((() => {
        nt === zt && (nt = null)
      })), Rt
    }

    function it(tt, jt, dt, qt) {
      const Kt = (0, Ct.c)(tt, dt);
      if (Kt) return Kt;
      try {
        return jt(dt, qt).url
      } catch {
        return bt(4531)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);