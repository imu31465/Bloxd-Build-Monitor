export const id = 58;
export const ids = [58, 257];
export const modules = {
  36809: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      packDisplayName: () => qI,
      packModelMessage: () => XI,
      packModelSummary: () => EI,
      refusedPackModels: () => wI
    });
    var WI = sI(36812),
      QI = sI(36815);
    const TI = "DRACO",
      eI = 0,
      gI = 1,
      MI = 0,
      OI = 1,
      lI = 32768;

    function AI(II) {
      const RI = new DataView(II.buffer, II.byteOffset, II.byteLength);
      let sI = 0;
      const WI = () => {
          if (sI >= II.byteLength) throw new RangeError("past the stream");
          return II[sI++]
        },
        QI = () => {
          if (sI + 4 > II.byteLength) throw new RangeError("past the stream");
          const WI = RI.getUint32(sI, !0);
          return sI += 4, WI
        },
        AI = () => {
          let II = 0;
          for (let RI = 0; RI < 35; RI += 7) {
            const sI = WI();
            if (II += (127 & sI) * 2 ** RI, 0 === (128 & sI)) return II
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let II = 0; II < TI.length; II++)
          if (WI() !== TI.charCodeAt(II)) return null;
        const RI = WI(),
          cI = WI(),
          zI = WI(),
          JI = WI(),
          qI = WI() | WI() << 8;
        if (2 !== RI) return null;
        0 !== (qI & lI) && function(II, RI, sI) {
          const WI = () => {
              RI(sI())
            },
            QI = () => {
              let sI = 1,
                QI = !0;
              for (; sI > 0;) {
                sI--, QI || WI(), QI = !1;
                const TI = II();
                for (let sI = 0; sI < TI; sI++) WI(), RI(II());
                sI += II()
              }
            },
            TI = II();
          for (let eI = 0; eI < TI; eI++) II(), QI();
          QI()
        }(AI, (RI => {
          if (sI + RI > II.byteLength) throw new RangeError("past the stream");
          sI += RI
        }), WI);
        const XI = cI < 2 ? QI : AI;
        if (zI === eI) return {
          faces: 0,
          vertices: QI(),
          minor: cI
        };
        if (zI !== gI) return null;
        if (JI === MI) {
          return {
            faces: XI(),
            vertices: XI(),
            minor: cI
          }
        }
        if (JI !== OI) return null;
        WI(), cI < 2 && AI();
        const wI = AI();
        return {
          faces: AI(),
          vertices: wI,
          minor: cI
        }
      } catch {
        return null
      }
    }

    function cI(II, RI, sI) {
      var WI, QI;
      if (null === (WI = null === (QI = II.extensionsUsed) || void 0 === QI ? void 0 : QI.includes("KHR_draco_mesh_compression")) || void 0 === WI || !WI) return null;
      for (const qI of null !== (TI = II.meshes) && void 0 !== TI ? TI : []) {
        var TI;
        for (const WI of qI.primitives) {
          var eI, gI, MI, OI, lI, cI;
          const QI = null === (eI = WI.extensions) || void 0 === eI ? void 0 : eI.KHR_draco_mesh_compression;
          if ("object" !== typeof QI || null === QI) continue;
          const TI = null === (gI = II.bufferViews) || void 0 === gI ? void 0 : gI[QI.bufferView];
          if (null === RI || void 0 === TI) return zI;
          const qI = null !== (MI = TI.byteOffset) && void 0 !== MI ? MI : 0,
            XI = AI(RI.subarray(qI, qI + TI.byteLength));
          if (null === XI && !sI) continue;
          const wI = null !== (OI = II.accessors) && void 0 !== OI ? OI : [],
            EI = null === (lI = wI[WI.attributes.POSITION]) || void 0 === lI ? void 0 : lI.count,
            kI = void 0 === WI.indices ? 0 : null === (cI = wI[WI.indices]) || void 0 === cI ? void 0 : cI.count;
          if (null === XI || void 0 === EI || void 0 === kI || 3 * XI.faces !== kI || XI.vertices > EI) return zI;
          if (sI && XI.minor < 2) return JI
        }
      }
      return null
    }
    const zI = "has a Draco stream whose counts don't match its accessors",
      JI = "has a Draco stream too old to decode: export it again";

    function qI(II) {
      var RI;
      return null !== (RI = II.name) && void 0 !== RI ? RI : II.fromFolderName || II.id
    }

    function XI(II, RI, sI) {
      return `Texture pack "${II}": model "${RI}" was not loaded because it ${sI}. The default model is used instead.`
    }

    function wI(II, RI, sI) {
      let {
        strictDraco: TI = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const eI = {};
      for (const [gI, MI] of Object.entries(RI)) {
        let RI;
        if (MI.startsWith("data:")) try {
          const II = new Uint8Array((0, QI.w)(MI));
          if (RI = (0, WI.e)(II), null === RI) {
            const {
              json: sI,
              bin: WI
            } = (0, QI.A)(II);
            RI = cI(sI, WI, TI)
          }
        } catch {
          RI = "is not a binary glTF 2.0 file"
        } else RI = "loads data from outside the file";
        RI && (eI[gI] = RI, sI && console.warn(XI(II, gI, RI)))
      }
      return eI
    }

    function EI(II, RI) {
      const sI = Object.keys(RI);
      if (0 === sI.length) return null;
      if (1 === sI.length) return XI(II, sI[0], RI[sI[0]]);
      const WI = sI.map((II => `"${II}" ${RI[II]}`)).join("; ");
      return `Texture pack "${II}": ${sI.length} models were not loaded (${WI}). The default models are used instead.`
    }
  },
  67319: (II, RI, sI) => {
    sI.d(RI, {
      packAssets: () => wI
    });
    var WI = sI(2784),
      QI = sI(2770),
      TI = sI(36809),
      eI = sI(5152),
      gI = sI(5179);

    function MI(II, RI, sI, WI) {
      const QI = `${(0,eI.b)(II,RI)}|sheets${sI}`;
      return WI === gI.c ? QI : `${QI}|layers${WI}`
    }
    var OI = sI(5187),
      lI = sI(5130),
      AI = sI(5118),
      cI = sI(5160);
    var zI = sI(57493);
    const JI = 256;
    let qI = null,
      XI = null;

    function wI(II) {
      var RI;
      let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gI.c;
      if ((null === (RI = qI) || void 0 === RI ? void 0 : RI.pack) === II.pack && qI.maxLayerWidth === sI) return qI.assets;
      const wI = (0, zI.e)(II.pack, (0, zI.i)(II));
      if (null === wI || !(0, QI.g)(wI)) return Promise.resolve(null);
      const kI = async function(II, RI, sI) {
        var zI;
        const qI = null !== (zI = II.textureOverrides) && void 0 !== zI ? zI : {},
          {
            id: wI,
            version: kI
          } = II.metaData,
          bI = RI && wI !== WI.n.CUSTOM,
          xI = {};
        bI && (XI = xI);
        let SI, HI, pI = bI ? await async function(II, RI, sI, WI) {
          const QI = MI(II, RI, sI, gI.c),
            TI = MI(II, RI, sI, WI),
            OI = await (0, eI.i)((II => II === QI || II === TI));
          return null !== OI && (WI === gI.c || OI.blockAtlasWidth <= WI) ? OI : null
        }(wI, kI, JI, sI): null;
        if (null === pI) {
          const {
            blockMetadata: II,
            getDefaultTexture: RI,
            textureNameToIndex: TI
          } = await (0, QI.l)(), gI = (0, lI.e)(II, ((II, sI) => ({
            url: EI(qI, RI, II, "block" === sI ? AI.f.BLOCK : AI.f.ITEM)
          }))), OI = await
          function(II, RI, sI, WI, QI, TI) {
            return (0, cI.e)((eI => eI.WasmTextureWorker.generateRequired(II, RI, sI, WI, QI, TI)))
          }(II, TI, gI, wI === WI.c, sI, JI), zI = OI.assets;
          pI = {
            ...zI,
            averageColors: {}
          }, SI = OI.averageColors(), bI && (HI = SI.then((async II => {
            null !== II && XI === xI && await
            function(II, RI, sI, WI, QI) {
              return (0, eI.n)(MI(II, RI, WI, QI), sI)
            }(wI, kI, {
              ...zI,
              averageColors: II
            }, JI, OI.layerCap)
          })))
        }
        return function(II, RI) {
          var sI, WI;
          let QI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((gI = II.averageColors, 0 === Object.keys(null !== gI && void 0 !== gI ? gI : {}).length ? null : II.averageColors)),
            eI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var gI;
          const MI = null !== (sI = RI.textureOverrides) && void 0 !== sI ? sI : {},
            lI = null !== (WI = RI.modelOverrides) && void 0 !== WI ? WI : {},
            AI = 0 === Object.keys(lI).length ? {} : (0, TI.refusedPackModels)((0, TI.packDisplayName)(RI.metaData), lI, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: cI,
              rotatedBlockTextures: zI
            } = II,
            JI = II => {
              var RI, sI;
              return null !== (RI = null !== (sI = cI[II]) && void 0 !== sI ? sI : zI[II]) && void 0 !== RI ? RI : null
            };
          return {
            terrain: {
              atlasSheets: II.blockAtlasArr,
              texture: JI
            },
            sheetPixels: [...II.blockAtlasPixels],
            heldUntil: eI,
            sheetLayout: II.imagesPerAtlas,
            sheetWidth: II.blockAtlasWidth,
            armourAtlasUrl: II.armourAtlas,
            texture: II => {
              var RI, sI;
              return null !== (RI = null !== (sI = JI(II)) && void 0 !== sI ? sI : (0, OI.e)(MI, II)) && void 0 !== RI ? RI : null
            },
            model: II => void 0 === AI[II] && lI[II] || null,
            averageColours: QI
          }
        }(pI, II, SI, HI)
      }(wI, null === II.gameSource, sI), bI = {
        pack: II.pack,
        maxLayerWidth: sI,
        assets: kI
      };
      return qI = bI, kI.catch((() => {
        qI === bI && (qI = null)
      })), kI
    }

    function EI(II, RI, WI, QI) {
      const TI = (0, OI.e)(II, WI);
      if (TI) return TI;
      try {
        return RI(WI, QI).url
      } catch {
        return sI(5245)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);