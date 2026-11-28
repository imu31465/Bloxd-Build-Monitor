export const id = 53;
export const ids = [53, 233];
export const modules = {
  35553: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      packDisplayName: () => tJ,
      packModelMessage: () => gJ,
      packModelSummary: () => qJ,
      refusedPackModels: () => pJ
    });
    var eJ = cJ(35555),
      sJ = cJ(35561);
    const nJ = "DRACO",
      WJ = 0,
      PJ = 1,
      xJ = 0,
      FJ = 1,
      iJ = 32768;

    function hJ(JJ) {
      const ZJ = new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength);
      let cJ = 0;
      const eJ = () => {
          if (cJ >= JJ.byteLength) throw new RangeError("past the stream");
          return JJ[cJ++]
        },
        sJ = () => {
          if (cJ + 4 > JJ.byteLength) throw new RangeError("past the stream");
          const eJ = ZJ.getUint32(cJ, !0);
          return cJ += 4, eJ
        },
        hJ = () => {
          let JJ = 0;
          for (let ZJ = 0; ZJ < 35; ZJ += 7) {
            const cJ = eJ();
            if (JJ += (127 & cJ) * 2 ** ZJ, 0 === (128 & cJ)) return JJ
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let JJ = 0; JJ < nJ.length; JJ++)
          if (eJ() !== nJ.charCodeAt(JJ)) return null;
        const ZJ = eJ(),
          SJ = eJ(),
          RJ = eJ(),
          CJ = eJ(),
          tJ = eJ() | eJ() << 8;
        if (2 !== ZJ) return null;
        0 !== (tJ & iJ) && function(JJ, ZJ, cJ) {
          const eJ = () => {
              ZJ(cJ())
            },
            sJ = () => {
              let cJ = 1,
                sJ = !0;
              for (; cJ > 0;) {
                cJ--, sJ || eJ(), sJ = !1;
                const nJ = JJ();
                for (let cJ = 0; cJ < nJ; cJ++) eJ(), ZJ(JJ());
                cJ += JJ()
              }
            },
            nJ = JJ();
          for (let WJ = 0; WJ < nJ; WJ++) JJ(), sJ();
          sJ()
        }(hJ, (ZJ => {
          if (cJ + ZJ > JJ.byteLength) throw new RangeError("past the stream");
          cJ += ZJ
        }), eJ);
        const gJ = SJ < 2 ? sJ : hJ;
        if (RJ === WJ) return {
          faces: 0,
          vertices: sJ(),
          minor: SJ
        };
        if (RJ !== PJ) return null;
        if (CJ === xJ) {
          return {
            faces: gJ(),
            vertices: gJ(),
            minor: SJ
          }
        }
        if (CJ !== FJ) return null;
        eJ(), SJ < 2 && hJ();
        const pJ = hJ();
        return {
          faces: hJ(),
          vertices: pJ,
          minor: SJ
        }
      } catch {
        return null
      }
    }

    function SJ(JJ, ZJ, cJ) {
      var eJ, sJ;
      if (null === (eJ = null === (sJ = JJ.extensionsUsed) || void 0 === sJ ? void 0 : sJ.includes("KHR_draco_mesh_compression")) || void 0 === eJ || !eJ) return null;
      for (const tJ of null !== (nJ = JJ.meshes) && void 0 !== nJ ? nJ : []) {
        var nJ;
        for (const eJ of tJ.primitives) {
          var WJ, PJ, xJ, FJ, iJ, SJ;
          const sJ = null === (WJ = eJ.extensions) || void 0 === WJ ? void 0 : WJ.KHR_draco_mesh_compression;
          if ("object" !== typeof sJ || null === sJ) continue;
          const nJ = null === (PJ = JJ.bufferViews) || void 0 === PJ ? void 0 : PJ[sJ.bufferView];
          if (null === ZJ || void 0 === nJ) return RJ;
          const tJ = null !== (xJ = nJ.byteOffset) && void 0 !== xJ ? xJ : 0,
            gJ = hJ(ZJ.subarray(tJ, tJ + nJ.byteLength));
          if (null === gJ && !cJ) continue;
          const pJ = null !== (FJ = JJ.accessors) && void 0 !== FJ ? FJ : [],
            qJ = null === (iJ = pJ[eJ.attributes.POSITION]) || void 0 === iJ ? void 0 : iJ.count,
            jJ = void 0 === eJ.indices ? 0 : null === (SJ = pJ[eJ.indices]) || void 0 === SJ ? void 0 : SJ.count;
          if (null === gJ || void 0 === qJ || void 0 === jJ || 3 * gJ.faces !== jJ || gJ.vertices > qJ) return RJ;
          if (cJ && gJ.minor < 2) return CJ
        }
      }
      return null
    }
    const RJ = "has a Draco stream whose counts don't match its accessors",
      CJ = "has a Draco stream too old to decode: export it again";

    function tJ(JJ) {
      var ZJ;
      return null !== (ZJ = JJ.name) && void 0 !== ZJ ? ZJ : JJ.fromFolderName || JJ.id
    }

    function gJ(JJ, ZJ, cJ) {
      return `Texture pack "${JJ}": model "${ZJ}" was not loaded because it ${cJ}. The default model is used instead.`
    }

    function pJ(JJ, ZJ, cJ) {
      let {
        strictDraco: nJ = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const WJ = {};
      for (const [PJ, xJ] of Object.entries(ZJ)) {
        let ZJ;
        if (xJ.startsWith("data:")) try {
          const JJ = new Uint8Array((0, sJ.y)(xJ));
          if (ZJ = (0, eJ.c)(JJ), null === ZJ) {
            const {
              json: cJ,
              bin: eJ
            } = (0, sJ.G)(JJ);
            ZJ = SJ(cJ, eJ, nJ)
          }
        } catch {
          ZJ = "is not a binary glTF 2.0 file"
        } else ZJ = "loads data from outside the file";
        ZJ && (WJ[PJ] = ZJ, cJ && console.warn(gJ(JJ, PJ, ZJ)))
      }
      return WJ
    }

    function qJ(JJ, ZJ) {
      const cJ = Object.keys(ZJ);
      if (0 === cJ.length) return null;
      if (1 === cJ.length) return gJ(JJ, cJ[0], ZJ[cJ[0]]);
      const eJ = cJ.map((JJ => `"${JJ}" ${ZJ[JJ]}`)).join("; ");
      return `Texture pack "${JJ}": ${cJ.length} models were not loaded (${eJ}). The default models are used instead.`
    }
  },
  65100: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      packAssets: () => pJ
    });
    var eJ = cJ(2333),
      sJ = cJ(2315),
      nJ = cJ(35553),
      WJ = cJ(4522),
      PJ = cJ(4538);

    function xJ(JJ, ZJ, cJ, eJ) {
      const sJ = `${(0,WJ.c)(JJ,ZJ)}|sheets${cJ}`;
      return eJ === PJ.e ? sJ : `${sJ}|layers${eJ}`
    }
    var FJ = cJ(4543),
      iJ = cJ(4498),
      hJ = cJ(4485),
      SJ = cJ(4525);
    var RJ = cJ(55293);
    const CJ = 256;
    let tJ = null,
      gJ = null;

    function pJ(JJ) {
      var ZJ;
      let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PJ.e;
      if ((null === (ZJ = tJ) || void 0 === ZJ ? void 0 : ZJ.pack) === JJ.pack && tJ.maxLayerWidth === cJ) return tJ.assets;
      const pJ = (0, RJ.f)(JJ.pack, (0, RJ.i)(JJ));
      if (null === pJ || !(0, sJ.i)(pJ)) return Promise.resolve(null);
      const jJ = async function(JJ, ZJ, cJ) {
        var RJ;
        const tJ = null !== (RJ = JJ.textureOverrides) && void 0 !== RJ ? RJ : {},
          {
            id: pJ,
            version: jJ
          } = JJ.metaData,
          IJ = ZJ && pJ !== eJ.r.CUSTOM,
          wJ = {};
        IJ && (gJ = wJ);
        let LJ, AJ, bJ = IJ ? await async function(JJ, ZJ, cJ, eJ) {
          const sJ = xJ(JJ, ZJ, cJ, PJ.e),
            nJ = xJ(JJ, ZJ, cJ, eJ),
            FJ = await (0, WJ.i)((JJ => JJ === sJ || JJ === nJ));
          return null !== FJ && (eJ === PJ.e || FJ.blockAtlasWidth <= eJ) ? FJ : null
        }(pJ, jJ, CJ, cJ): null;
        if (null === bJ) {
          const {
            blockMetadata: JJ,
            getDefaultTexture: ZJ,
            textureNameToIndex: nJ
          } = await (0, sJ.m)(), PJ = (0, iJ.c)(JJ, ((JJ, cJ) => ({
            url: qJ(tJ, ZJ, JJ, "block" === cJ ? hJ.f.BLOCK : hJ.f.ITEM)
          }))), FJ = await
          function(JJ, ZJ, cJ, eJ, sJ, nJ) {
            return (0, SJ.d)((WJ => WJ.WasmTextureWorker.generateRequired(JJ, ZJ, cJ, eJ, sJ, nJ)))
          }(JJ, nJ, PJ, pJ === eJ.c, cJ, CJ), RJ = FJ.assets;
          bJ = {
            ...RJ,
            averageColors: {}
          }, LJ = FJ.averageColors(), IJ && (AJ = LJ.then((async JJ => {
            null !== JJ && gJ === wJ && await
            function(JJ, ZJ, cJ, eJ, sJ) {
              return (0, WJ.n)(xJ(JJ, ZJ, eJ, sJ), cJ)
            }(pJ, jJ, {
              ...RJ,
              averageColors: JJ
            }, CJ, FJ.layerCap)
          })))
        }
        return function(JJ, ZJ) {
          var cJ, eJ;
          let sJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((PJ = JJ.averageColors, 0 === Object.keys(null !== PJ && void 0 !== PJ ? PJ : {}).length ? null : JJ.averageColors)),
            WJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var PJ;
          const xJ = null !== (cJ = ZJ.textureOverrides) && void 0 !== cJ ? cJ : {},
            iJ = null !== (eJ = ZJ.modelOverrides) && void 0 !== eJ ? eJ : {},
            hJ = 0 === Object.keys(iJ).length ? {} : (0, nJ.refusedPackModels)((0, nJ.packDisplayName)(ZJ.metaData), iJ, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: SJ,
              rotatedBlockTextures: RJ
            } = JJ,
            CJ = JJ => {
              var ZJ, cJ;
              return null !== (ZJ = null !== (cJ = SJ[JJ]) && void 0 !== cJ ? cJ : RJ[JJ]) && void 0 !== ZJ ? ZJ : null
            };
          return {
            terrain: {
              atlasSheets: JJ.blockAtlasArr,
              texture: CJ
            },
            sheetPixels: [...JJ.blockAtlasPixels],
            heldUntil: WJ,
            sheetLayout: JJ.imagesPerAtlas,
            sheetWidth: JJ.blockAtlasWidth,
            armourAtlasUrl: JJ.armourAtlas,
            texture: JJ => {
              var ZJ, cJ;
              return null !== (ZJ = null !== (cJ = CJ(JJ)) && void 0 !== cJ ? cJ : (0, FJ.c)(xJ, JJ)) && void 0 !== ZJ ? ZJ : null
            },
            model: JJ => void 0 === hJ[JJ] && iJ[JJ] || null,
            averageColours: sJ
          }
        }(bJ, JJ, LJ, AJ)
      }(pJ, null === JJ.gameSource, cJ), IJ = {
        pack: JJ.pack,
        maxLayerWidth: cJ,
        assets: jJ
      };
      return tJ = IJ, jJ.catch((() => {
        tJ === IJ && (tJ = null)
      })), jJ
    }

    function qJ(JJ, ZJ, eJ, sJ) {
      const nJ = (0, FJ.c)(JJ, eJ);
      if (nJ) return nJ;
      try {
        return ZJ(eJ, sJ).url
      } catch {
        return cJ(4611)
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);