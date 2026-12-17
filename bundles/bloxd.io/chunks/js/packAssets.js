export const id = 64;
export const ids = [64, 309];
export const modules = {
  39667: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      packDisplayName: () => WU,
      packModelMessage: () => aU,
      packModelSummary: () => fU,
      refusedPackModels: () => zU
    });
    var nU = eU(6300),
      FU = eU(6306);
    const OU = "DRACO",
      pU = 0,
      KU = 1,
      TU = 0,
      wU = 1,
      qU = 32768;

    function uU(UU) {
      const jU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
      let eU = 0;
      const nU = () => {
          if (eU >= UU.byteLength) throw new RangeError("past the stream");
          return UU[eU++]
        },
        FU = () => {
          if (eU + 4 > UU.byteLength) throw new RangeError("past the stream");
          const nU = jU.getUint32(eU, !0);
          return eU += 4, nU
        },
        uU = () => {
          let UU = 0;
          for (let jU = 0; jU < 35; jU += 7) {
            const eU = nU();
            if (UU += (127 & eU) * 2 ** jU, 0 === (128 & eU)) return UU
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let UU = 0; UU < OU.length; UU++)
          if (nU() !== OU.charCodeAt(UU)) return null;
        const jU = nU(),
          AU = nU(),
          lU = nU(),
          JU = nU(),
          WU = nU() | nU() << 8;
        if (2 !== jU) return null;
        0 !== (WU & qU) && function(UU, jU, eU) {
          const nU = () => {
              jU(eU())
            },
            FU = () => {
              let eU = 1,
                FU = !0;
              for (; eU > 0;) {
                eU--, FU || nU(), FU = !1;
                const OU = UU();
                for (let eU = 0; eU < OU; eU++) nU(), jU(UU());
                eU += UU()
              }
            },
            OU = UU();
          for (let pU = 0; pU < OU; pU++) UU(), FU();
          FU()
        }(uU, (jU => {
          if (eU + jU > UU.byteLength) throw new RangeError("past the stream");
          eU += jU
        }), nU);
        const aU = AU < 2 ? FU : uU;
        if (lU === pU) return {
          faces: 0,
          vertices: FU(),
          minor: AU
        };
        if (lU !== KU) return null;
        if (JU === TU) {
          return {
            faces: aU(),
            vertices: aU(),
            minor: AU
          }
        }
        if (JU !== wU) return null;
        nU(), AU < 2 && uU();
        const zU = uU();
        return {
          faces: uU(),
          vertices: zU,
          minor: AU
        }
      } catch {
        return null
      }
    }

    function AU(UU, jU, eU) {
      var nU, FU;
      if (null === (nU = null === (FU = UU.extensionsUsed) || void 0 === FU ? void 0 : FU.includes("KHR_draco_mesh_compression")) || void 0 === nU || !nU) return null;
      for (const WU of null !== (OU = UU.meshes) && void 0 !== OU ? OU : []) {
        var OU;
        for (const nU of WU.primitives) {
          var pU, KU, TU, wU, qU, AU;
          const FU = null === (pU = nU.extensions) || void 0 === pU ? void 0 : pU.KHR_draco_mesh_compression;
          if ("object" !== typeof FU || null === FU) continue;
          const OU = null === (KU = UU.bufferViews) || void 0 === KU ? void 0 : KU[FU.bufferView];
          if (null === jU || void 0 === OU) return lU;
          const WU = null !== (TU = OU.byteOffset) && void 0 !== TU ? TU : 0,
            aU = uU(jU.subarray(WU, WU + OU.byteLength));
          if (null === aU && !eU) continue;
          const zU = null !== (wU = UU.accessors) && void 0 !== wU ? wU : [],
            fU = null === (qU = zU[nU.attributes.POSITION]) || void 0 === qU ? void 0 : qU.count,
            tU = void 0 === nU.indices ? 0 : null === (AU = zU[nU.indices]) || void 0 === AU ? void 0 : AU.count;
          if (null === aU || void 0 === fU || void 0 === tU || 3 * aU.faces !== tU || aU.vertices > fU) return lU;
          if (eU && aU.minor < 2) return JU
        }
      }
      return null
    }
    const lU = "has a Draco stream whose counts don't match its accessors",
      JU = "has a Draco stream too old to decode: export it again";

    function WU(UU) {
      var jU;
      return null !== (jU = UU.name) && void 0 !== jU ? jU : UU.fromFolderName || UU.id
    }

    function aU(UU, jU, eU) {
      return `Texture pack "${UU}": model "${jU}" was not loaded because it ${eU}. The default model is used instead.`
    }

    function zU(UU, jU, eU) {
      let {
        strictDraco: OU = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const pU = {};
      for (const [KU, TU] of Object.entries(jU)) {
        let jU;
        if (TU.startsWith("data:")) try {
          const UU = new Uint8Array((0, FU.v)(TU));
          if (jU = (0, nU.b)(UU), null === jU) {
            const {
              json: eU,
              bin: nU
            } = (0, FU.B)(UU);
            jU = AU(eU, nU, OU)
          }
        } catch {
          jU = "is not a binary glTF 2.0 file"
        } else jU = "loads data from outside the file";
        jU && (pU[KU] = jU, eU && console.warn(aU(UU, KU, jU)))
      }
      return pU
    }

    function fU(UU, jU) {
      const eU = Object.keys(jU);
      if (0 === eU.length) return null;
      if (1 === eU.length) return aU(UU, eU[0], jU[eU[0]]);
      const nU = eU.map((UU => `"${UU}" ${jU[UU]}`)).join("; ");
      return `Texture pack "${UU}": ${eU.length} models were not loaded (${nU}). The default models are used instead.`
    }
  },
  67312: (UU, jU, eU) => {
    eU.d(jU, {
      packAssets: () => fU
    });
    var nU = eU(3115),
      FU = eU(3094),
      OU = eU(6295),
      pU = eU(39667),
      KU = eU(6339),
      TU = eU(6368);

    function wU(UU, jU, eU, nU) {
      const FU = `${(0,KU.d)(UU,jU)}|sheets${eU}`;
      return nU === TU.c ? FU : `${FU}|layers${nU}`
    }
    var qU = eU(6377),
      uU = eU(6280),
      AU = eU(6265),
      lU = eU(6347);
    var JU = eU(56755);
    const WU = 256;
    let aU = null,
      zU = null;

    function fU(UU) {
      var jU;
      let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TU.c;
      if ((null === (jU = aU) || void 0 === jU ? void 0 : jU.pack) === UU.pack && aU.maxLayerWidth === eU) return aU.assets;
      const fU = (0, JU.e)(UU.pack, (0, JU.k)(UU));
      if (null === fU || !(0, FU.g)(fU)) return Promise.resolve(null);
      const HU = async function(UU, jU, eU) {
        var JU;
        const aU = null !== (JU = UU.textureOverrides) && void 0 !== JU ? JU : {},
          {
            id: fU,
            version: HU
          } = UU.metaData,
          DU = jU && fU !== nU.r.CUSTOM,
          RU = {};
        DU && (zU = RU);
        let LU, SU, cU = DU ? await async function(UU, jU, eU, nU) {
          const FU = wU(UU, jU, eU, TU.c),
            OU = wU(UU, jU, eU, nU),
            pU = await (0, KU.i)((UU => UU === FU || UU === OU));
          return null !== pU && (nU === TU.c || pU.blockAtlasWidth <= nU) ? pU : null
        }(fU, HU, WU, eU): null;
        if (null === cU) {
          const {
            blockMetadata: UU,
            getDefaultTexture: jU,
            textureNameToIndex: OU
          } = await (0, FU.l)(), pU = (0, uU.c)(UU, ((UU, eU) => ({
            url: tU(aU, jU, UU, "block" === eU ? AU.d.BLOCK : AU.d.ITEM)
          }))), TU = await
          function(UU, jU, eU, nU, FU, OU) {
            return (0, lU.b)((pU => pU.WasmTextureWorker.generateRequired(UU, jU, eU, nU, FU, OU)))
          }(UU, OU, pU, fU === nU.e, eU, WU), qU = TU.assets;
          cU = {
            ...qU,
            averageColors: {}
          }, LU = TU.averageColors(), DU && (SU = LU.then((async UU => {
            null !== UU && zU === RU && await
            function(UU, jU, eU, nU, FU) {
              return (0, KU.l)(wU(UU, jU, nU, FU), eU)
            }(fU, HU, {
              ...qU,
              averageColors: UU
            }, WU, TU.layerCap)
          })))
        }
        return function(UU, jU) {
          var eU, nU;
          let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((TU = UU.averageColors, 0 === Object.keys(null !== TU && void 0 !== TU ? TU : {}).length ? null : UU.averageColors)),
            KU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var TU;
          const wU = null !== (eU = jU.textureOverrides) && void 0 !== eU ? eU : {},
            uU = null !== (nU = jU.modelOverrides) && void 0 !== nU ? nU : {},
            AU = 0 === Object.keys(uU).length ? {} : (0, pU.refusedPackModels)((0, pU.packDisplayName)(jU.metaData), uU, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: lU,
              rotatedBlockTextures: JU
            } = UU,
            WU = (0, OU.b)((UU => void 0 === AU[UU] && uU[UU] || null)),
            aU = UU => {
              var jU, eU;
              return null !== (jU = null !== (eU = lU[UU]) && void 0 !== eU ? eU : JU[UU]) && void 0 !== jU ? jU : null
            };
          return {
            terrain: {
              atlasSheets: UU.blockAtlasArr,
              texture: aU
            },
            sheetPixels: [...UU.blockAtlasPixels],
            heldUntil: KU,
            sheetLayout: UU.imagesPerAtlas,
            sheetWidth: UU.blockAtlasWidth,
            armourAtlasUrl: UU.armourAtlas,
            texture: UU => {
              var jU, eU;
              return null !== (jU = null !== (eU = aU(UU)) && void 0 !== eU ? eU : (0, qU.e)(wU, UU)) && void 0 !== jU ? jU : null
            },
            model: WU,
            averageColours: FU
          }
        }(cU, UU, LU, SU)
      }(fU, null === UU.gameSource, eU), DU = {
        pack: UU.pack,
        maxLayerWidth: eU,
        assets: HU
      };
      return aU = DU, HU.catch((() => {
        aU === DU && (aU = null)
      })), HU
    }

    function tU(UU, jU, nU, FU) {
      const OU = (0, qU.b)(UU, nU);
      if (OU) return OU;
      try {
        return jU(nU, FU).url
      } catch {
        return eU(6457)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);