export const id = 58;
export const ids = [58, 257];
export const modules = {
  36964: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      packDisplayName: () => LU,
      packModelMessage: () => eU,
      packModelSummary: () => qU,
      refusedPackModels: () => bU
    });
    var tU = FU(36972),
      aU = FU(36975);
    const gU = "DRACO",
      pU = 0,
      nU = 1,
      NU = 0,
      dU = 1,
      AU = 32768;

    function oU(UU) {
      const uU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
      let FU = 0;
      const tU = () => {
          if (FU >= UU.byteLength) throw new RangeError("past the stream");
          return UU[FU++]
        },
        aU = () => {
          if (FU + 4 > UU.byteLength) throw new RangeError("past the stream");
          const tU = uU.getUint32(FU, !0);
          return FU += 4, tU
        },
        oU = () => {
          let UU = 0;
          for (let uU = 0; uU < 35; uU += 7) {
            const FU = tU();
            if (UU += (127 & FU) * 2 ** uU, 0 === (128 & FU)) return UU
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let UU = 0; UU < gU.length; UU++)
          if (tU() !== gU.charCodeAt(UU)) return null;
        const uU = tU(),
          WU = tU(),
          KU = tU(),
          xU = tU(),
          LU = tU() | tU() << 8;
        if (2 !== uU) return null;
        0 !== (LU & AU) && function(UU, uU, FU) {
          const tU = () => {
              uU(FU())
            },
            aU = () => {
              let FU = 1,
                aU = !0;
              for (; FU > 0;) {
                FU--, aU || tU(), aU = !1;
                const gU = UU();
                for (let FU = 0; FU < gU; FU++) tU(), uU(UU());
                FU += UU()
              }
            },
            gU = UU();
          for (let pU = 0; pU < gU; pU++) UU(), aU();
          aU()
        }(oU, (uU => {
          if (FU + uU > UU.byteLength) throw new RangeError("past the stream");
          FU += uU
        }), tU);
        const eU = WU < 2 ? aU : oU;
        if (KU === pU) return {
          faces: 0,
          vertices: aU(),
          minor: WU
        };
        if (KU !== nU) return null;
        if (xU === NU) {
          return {
            faces: eU(),
            vertices: eU(),
            minor: WU
          }
        }
        if (xU !== dU) return null;
        tU(), WU < 2 && oU();
        const bU = oU();
        return {
          faces: oU(),
          vertices: bU,
          minor: WU
        }
      } catch {
        return null
      }
    }

    function WU(UU, uU, FU) {
      var tU, aU;
      if (null === (tU = null === (aU = UU.extensionsUsed) || void 0 === aU ? void 0 : aU.includes("KHR_draco_mesh_compression")) || void 0 === tU || !tU) return null;
      for (const LU of null !== (gU = UU.meshes) && void 0 !== gU ? gU : []) {
        var gU;
        for (const tU of LU.primitives) {
          var pU, nU, NU, dU, AU, WU;
          const aU = null === (pU = tU.extensions) || void 0 === pU ? void 0 : pU.KHR_draco_mesh_compression;
          if ("object" !== typeof aU || null === aU) continue;
          const gU = null === (nU = UU.bufferViews) || void 0 === nU ? void 0 : nU[aU.bufferView];
          if (null === uU || void 0 === gU) return KU;
          const LU = null !== (NU = gU.byteOffset) && void 0 !== NU ? NU : 0,
            eU = oU(uU.subarray(LU, LU + gU.byteLength));
          if (null === eU && !FU) continue;
          const bU = null !== (dU = UU.accessors) && void 0 !== dU ? dU : [],
            qU = null === (AU = bU[tU.attributes.POSITION]) || void 0 === AU ? void 0 : AU.count,
            CU = void 0 === tU.indices ? 0 : null === (WU = bU[tU.indices]) || void 0 === WU ? void 0 : WU.count;
          if (null === eU || void 0 === qU || void 0 === CU || 3 * eU.faces !== CU || eU.vertices > qU) return KU;
          if (FU && eU.minor < 2) return xU
        }
      }
      return null
    }
    const KU = "has a Draco stream whose counts don't match its accessors",
      xU = "has a Draco stream too old to decode: export it again";

    function LU(UU) {
      var uU;
      return null !== (uU = UU.name) && void 0 !== uU ? uU : UU.fromFolderName || UU.id
    }

    function eU(UU, uU, FU) {
      return `Texture pack "${UU}": model "${uU}" was not loaded because it ${FU}. The default model is used instead.`
    }

    function bU(UU, uU, FU) {
      let {
        strictDraco: gU = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const pU = {};
      for (const [nU, NU] of Object.entries(uU)) {
        let uU;
        if (NU.startsWith("data:")) try {
          const UU = new Uint8Array((0, aU.l)(NU));
          if (uU = (0, tU.c)(UU), null === uU) {
            const {
              json: FU,
              bin: tU
            } = (0, aU.u)(UU);
            uU = WU(FU, tU, gU)
          }
        } catch {
          uU = "is not a binary glTF 2.0 file"
        } else uU = "loads data from outside the file";
        uU && (pU[nU] = uU, FU && console.warn(eU(UU, nU, uU)))
      }
      return pU
    }

    function qU(UU, uU) {
      const FU = Object.keys(uU);
      if (0 === FU.length) return null;
      if (1 === FU.length) return eU(UU, FU[0], uU[FU[0]]);
      const tU = FU.map((UU => `"${UU}" ${uU[UU]}`)).join("; ");
      return `Texture pack "${UU}": ${FU.length} models were not loaded (${tU}). The default models are used instead.`
    }
  },
  67538: (UU, uU, FU) => {
    FU.d(uU, {
      packAssets: () => bU
    });
    var tU = FU(2769),
      aU = FU(2756),
      gU = FU(36964),
      pU = FU(5200),
      nU = FU(5242);

    function NU(UU, uU, FU, tU) {
      const aU = `${(0,pU.d)(UU,uU)}|sheets${FU}`;
      return tU === nU.c ? aU : `${aU}|layers${tU}`
    }
    var dU = FU(5250),
      AU = FU(5173),
      oU = FU(5156),
      WU = FU(5209);
    var KU = FU(57681);
    const xU = 256;
    let LU = null,
      eU = null;

    function bU(UU) {
      var uU;
      let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU.c;
      if ((null === (uU = LU) || void 0 === uU ? void 0 : uU.pack) === UU.pack && LU.maxLayerWidth === FU) return LU.assets;
      const bU = (0, KU.d)(UU.pack, (0, KU.h)(UU));
      if (null === bU || !(0, aU.g)(bU)) return Promise.resolve(null);
      const CU = async function(UU, uU, FU) {
        var KU;
        const LU = null !== (KU = UU.textureOverrides) && void 0 !== KU ? KU : {},
          {
            id: bU,
            version: CU
          } = UU.metaData,
          vU = uU && bU !== tU.o.CUSTOM,
          iU = {};
        vU && (eU = iU);
        let sU, GU, PU = vU ? await async function(UU, uU, FU, tU) {
          const aU = NU(UU, uU, FU, nU.c),
            gU = NU(UU, uU, FU, tU),
            dU = await (0, pU.j)((UU => UU === aU || UU === gU));
          return null !== dU && (tU === nU.c || dU.blockAtlasWidth <= tU) ? dU : null
        }(bU, CU, xU, FU): null;
        if (null === PU) {
          const {
            blockMetadata: UU,
            getDefaultTexture: uU,
            textureNameToIndex: gU
          } = await (0, aU.i)(), nU = (0, AU.d)(UU, ((UU, FU) => ({
            url: qU(LU, uU, UU, "block" === FU ? oU.e.BLOCK : oU.e.ITEM)
          }))), dU = await
          function(UU, uU, FU, tU, aU, gU) {
            return (0, WU.b)((pU => pU.WasmTextureWorker.generateRequired(UU, uU, FU, tU, aU, gU)))
          }(UU, gU, nU, bU === tU.c, FU, xU), KU = dU.assets;
          PU = {
            ...KU,
            averageColors: {}
          }, sU = dU.averageColors(), vU && (GU = sU.then((async UU => {
            null !== UU && eU === iU && await
            function(UU, uU, FU, tU, aU) {
              return (0, pU.o)(NU(UU, uU, tU, aU), FU)
            }(bU, CU, {
              ...KU,
              averageColors: UU
            }, xU, dU.layerCap)
          })))
        }
        return function(UU, uU) {
          var FU, tU;
          let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((nU = UU.averageColors, 0 === Object.keys(null !== nU && void 0 !== nU ? nU : {}).length ? null : UU.averageColors)),
            pU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var nU;
          const NU = null !== (FU = uU.textureOverrides) && void 0 !== FU ? FU : {},
            AU = null !== (tU = uU.modelOverrides) && void 0 !== tU ? tU : {},
            oU = 0 === Object.keys(AU).length ? {} : (0, gU.refusedPackModels)((0, gU.packDisplayName)(uU.metaData), AU, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: WU,
              rotatedBlockTextures: KU
            } = UU,
            xU = UU => {
              var uU, FU;
              return null !== (uU = null !== (FU = WU[UU]) && void 0 !== FU ? FU : KU[UU]) && void 0 !== uU ? uU : null
            };
          return {
            terrain: {
              atlasSheets: UU.blockAtlasArr,
              texture: xU
            },
            sheetPixels: [...UU.blockAtlasPixels],
            heldUntil: pU,
            sheetLayout: UU.imagesPerAtlas,
            sheetWidth: UU.blockAtlasWidth,
            armourAtlasUrl: UU.armourAtlas,
            texture: UU => {
              var uU, FU;
              return null !== (uU = null !== (FU = xU(UU)) && void 0 !== FU ? FU : (0, dU.e)(NU, UU)) && void 0 !== uU ? uU : null
            },
            model: UU => void 0 === oU[UU] && AU[UU] || null,
            averageColours: aU
          }
        }(PU, UU, sU, GU)
      }(bU, null === UU.gameSource, FU), vU = {
        pack: UU.pack,
        maxLayerWidth: FU,
        assets: CU
      };
      return LU = vU, CU.catch((() => {
        LU === vU && (LU = null)
      })), CU
    }

    function qU(UU, uU, tU, aU) {
      const gU = (0, dU.e)(UU, tU);
      if (gU) return gU;
      try {
        return uU(tU, aU).url
      } catch {
        return FU(5312)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);