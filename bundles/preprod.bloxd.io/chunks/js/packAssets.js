export const id = 56;
export const ids = [56, 247];
export const modules = {
  36237: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      packDisplayName: () => sF,
      packModelMessage: () => ZF,
      packModelSummary: () => JF,
      refusedPackModels: () => yF
    });
    var HF = pF(36242),
      oF = pF(36246);
    const vF = "DRACO",
      WF = 0,
      tF = 1,
      KF = 0,
      zF = 1,
      CF = 32768;

    function qF(FF) {
      const jF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
      let pF = 0;
      const HF = () => {
          if (pF >= FF.byteLength) throw new RangeError("past the stream");
          return FF[pF++]
        },
        oF = () => {
          if (pF + 4 > FF.byteLength) throw new RangeError("past the stream");
          const HF = jF.getUint32(pF, !0);
          return pF += 4, HF
        },
        qF = () => {
          let FF = 0;
          for (let jF = 0; jF < 35; jF += 7) {
            const pF = HF();
            if (FF += (127 & pF) * 2 ** jF, 0 === (128 & pF)) return FF
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let FF = 0; FF < vF.length; FF++)
          if (HF() !== vF.charCodeAt(FF)) return null;
        const jF = HF(),
          gF = HF(),
          iF = HF(),
          lF = HF(),
          sF = HF() | HF() << 8;
        if (2 !== jF) return null;
        0 !== (sF & CF) && function(FF, jF, pF) {
          const HF = () => {
              jF(pF())
            },
            oF = () => {
              let pF = 1,
                oF = !0;
              for (; pF > 0;) {
                pF--, oF || HF(), oF = !1;
                const vF = FF();
                for (let pF = 0; pF < vF; pF++) HF(), jF(FF());
                pF += FF()
              }
            },
            vF = FF();
          for (let WF = 0; WF < vF; WF++) FF(), oF();
          oF()
        }(qF, (jF => {
          if (pF + jF > FF.byteLength) throw new RangeError("past the stream");
          pF += jF
        }), HF);
        const ZF = gF < 2 ? oF : qF;
        if (iF === WF) return {
          faces: 0,
          vertices: oF(),
          minor: gF
        };
        if (iF !== tF) return null;
        if (lF === KF) {
          return {
            faces: ZF(),
            vertices: ZF(),
            minor: gF
          }
        }
        if (lF !== zF) return null;
        HF(), gF < 2 && qF();
        const yF = qF();
        return {
          faces: qF(),
          vertices: yF,
          minor: gF
        }
      } catch {
        return null
      }
    }

    function gF(FF, jF, pF) {
      var HF, oF;
      if (null === (HF = null === (oF = FF.extensionsUsed) || void 0 === oF ? void 0 : oF.includes("KHR_draco_mesh_compression")) || void 0 === HF || !HF) return null;
      for (const sF of null !== (vF = FF.meshes) && void 0 !== vF ? vF : []) {
        var vF;
        for (const HF of sF.primitives) {
          var WF, tF, KF, zF, CF, gF;
          const oF = null === (WF = HF.extensions) || void 0 === WF ? void 0 : WF.KHR_draco_mesh_compression;
          if ("object" !== typeof oF || null === oF) continue;
          const vF = null === (tF = FF.bufferViews) || void 0 === tF ? void 0 : tF[oF.bufferView];
          if (null === jF || void 0 === vF) return iF;
          const sF = null !== (KF = vF.byteOffset) && void 0 !== KF ? KF : 0,
            ZF = qF(jF.subarray(sF, sF + vF.byteLength));
          if (null === ZF && !pF) continue;
          const yF = null !== (zF = FF.accessors) && void 0 !== zF ? zF : [],
            JF = null === (CF = yF[HF.attributes.POSITION]) || void 0 === CF ? void 0 : CF.count,
            RF = void 0 === HF.indices ? 0 : null === (gF = yF[HF.indices]) || void 0 === gF ? void 0 : gF.count;
          if (null === ZF || void 0 === JF || void 0 === RF || 3 * ZF.faces !== RF || ZF.vertices > JF) return iF;
          if (pF && ZF.minor < 2) return lF
        }
      }
      return null
    }
    const iF = "has a Draco stream whose counts don't match its accessors",
      lF = "has a Draco stream too old to decode: export it again";

    function sF(FF) {
      var jF;
      return null !== (jF = FF.name) && void 0 !== jF ? jF : FF.fromFolderName || FF.id
    }

    function ZF(FF, jF, pF) {
      return `Texture pack "${FF}": model "${jF}" was not loaded because it ${pF}. The default model is used instead.`
    }

    function yF(FF, jF, pF) {
      let {
        strictDraco: vF = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const WF = {};
      for (const [tF, KF] of Object.entries(jF)) {
        let jF;
        if (KF.startsWith("data:")) try {
          const FF = new Uint8Array((0, oF.q)(KF));
          if (jF = (0, HF.c)(FF), null === jF) {
            const {
              json: pF,
              bin: HF
            } = (0, oF.z)(FF);
            jF = gF(pF, HF, vF)
          }
        } catch {
          jF = "is not a binary glTF 2.0 file"
        } else jF = "loads data from outside the file";
        jF && (WF[tF] = jF, pF && console.warn(ZF(FF, tF, jF)))
      }
      return WF
    }

    function JF(FF, jF) {
      const pF = Object.keys(jF);
      if (0 === pF.length) return null;
      if (1 === pF.length) return ZF(FF, pF[0], jF[pF[0]]);
      const HF = pF.map((FF => `"${FF}" ${jF[FF]}`)).join("; ");
      return `Texture pack "${FF}": ${pF.length} models were not loaded (${HF}). The default models are used instead.`
    }
  },
  65937: (FF, jF, pF) => {
    pF.d(jF, {
      packAssets: () => yF
    });
    var HF = pF(2443),
      oF = pF(2424),
      vF = pF(36237),
      WF = pF(4753),
      tF = pF(4792);

    function KF(FF, jF, pF, HF) {
      const oF = `${(0,WF.c)(FF,jF)}|sheets${pF}`;
      return HF === tF.d ? oF : `${oF}|layers${HF}`
    }
    var zF = pF(4797),
      CF = pF(4716),
      qF = pF(4705),
      gF = pF(4760);
    var iF = pF(56032);
    const lF = 256;
    let sF = null,
      ZF = null;

    function yF(FF) {
      var jF;
      let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tF.d;
      if ((null === (jF = sF) || void 0 === jF ? void 0 : jF.pack) === FF.pack && sF.maxLayerWidth === pF) return sF.assets;
      const yF = (0, iF.e)(FF.pack, (0, iF.k)(FF));
      if (null === yF || !(0, oF.f)(yF)) return Promise.resolve(null);
      const RF = async function(FF, jF, pF) {
        var iF;
        const sF = null !== (iF = FF.textureOverrides) && void 0 !== iF ? iF : {},
          {
            id: yF,
            version: RF
          } = FF.metaData,
          DF = jF && yF !== HF.r.CUSTOM,
          hF = {};
        DF && (ZF = hF);
        let bF, OF, YF = DF ? await async function(FF, jF, pF, HF) {
          const oF = KF(FF, jF, pF, tF.d),
            vF = KF(FF, jF, pF, HF),
            zF = await (0, WF.j)((FF => FF === oF || FF === vF));
          return null !== zF && (HF === tF.d || zF.blockAtlasWidth <= HF) ? zF : null
        }(yF, RF, lF, pF): null;
        if (null === YF) {
          const {
            blockMetadata: FF,
            getDefaultTexture: jF,
            textureNameToIndex: vF
          } = await (0, oF.i)(), tF = (0, CF.b)(FF, ((FF, pF) => ({
            url: JF(sF, jF, FF, "block" === pF ? qF.i.BLOCK : qF.i.ITEM)
          }))), zF = await
          function(FF, jF, pF, HF, oF, vF) {
            return (0, gF.c)((WF => WF.WasmTextureWorker.generateRequired(FF, jF, pF, HF, oF, vF)))
          }(FF, vF, tF, yF === HF.e, pF, lF), iF = zF.assets;
          YF = {
            ...iF,
            averageColors: {}
          }, bF = zF.averageColors(), DF && (OF = bF.then((async FF => {
            null !== FF && ZF === hF && await
            function(FF, jF, pF, HF, oF) {
              return (0, WF.p)(KF(FF, jF, HF, oF), pF)
            }(yF, RF, {
              ...iF,
              averageColors: FF
            }, lF, zF.layerCap)
          })))
        }
        return function(FF, jF) {
          var pF, HF;
          let oF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((tF = FF.averageColors, 0 === Object.keys(null !== tF && void 0 !== tF ? tF : {}).length ? null : FF.averageColors)),
            WF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var tF;
          const KF = null !== (pF = jF.textureOverrides) && void 0 !== pF ? pF : {},
            CF = null !== (HF = jF.modelOverrides) && void 0 !== HF ? HF : {},
            qF = 0 === Object.keys(CF).length ? {} : (0, vF.refusedPackModels)((0, vF.packDisplayName)(jF.metaData), CF, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: gF,
              rotatedBlockTextures: iF
            } = FF,
            lF = FF => {
              var jF, pF;
              return null !== (jF = null !== (pF = gF[FF]) && void 0 !== pF ? pF : iF[FF]) && void 0 !== jF ? jF : null
            };
          return {
            terrain: {
              atlasSheets: FF.blockAtlasArr,
              texture: lF
            },
            sheetPixels: [...FF.blockAtlasPixels],
            heldUntil: WF,
            sheetLayout: FF.imagesPerAtlas,
            sheetWidth: FF.blockAtlasWidth,
            armourAtlasUrl: FF.armourAtlas,
            texture: FF => {
              var jF, pF;
              return null !== (jF = null !== (pF = lF(FF)) && void 0 !== pF ? pF : (0, zF.c)(KF, FF)) && void 0 !== jF ? jF : null
            },
            model: FF => void 0 === qF[FF] && CF[FF] || null,
            averageColours: oF
          }
        }(YF, FF, bF, OF)
      }(yF, null === FF.gameSource, pF), DF = {
        pack: FF.pack,
        maxLayerWidth: pF,
        assets: RF
      };
      return sF = DF, RF.catch((() => {
        sF === DF && (sF = null)
      })), RF
    }

    function JF(FF, jF, HF, oF) {
      const vF = (0, zF.c)(FF, HF);
      if (vF) return vF;
      try {
        return jF(HF, oF).url
      } catch {
        return pF(4864)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);