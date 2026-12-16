export const id = 64;
export const ids = [64, 305];
export const modules = {
  39511: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      packDisplayName: () => DI,
      packModelMessage: () => LI,
      packModelSummary: () => HI,
      refusedPackModels: () => XI
    });
    var pI = iI(6230),
      rI = iI(6238);
    const mI = "DRACO",
      EI = 0,
      gI = 1,
      wI = 0,
      MI = 1,
      uI = 32768;

    function xI(II) {
      const JI = new DataView(II.buffer, II.byteOffset, II.byteLength);
      let iI = 0;
      const pI = () => {
          if (iI >= II.byteLength) throw new RangeError("past the stream");
          return II[iI++]
        },
        rI = () => {
          if (iI + 4 > II.byteLength) throw new RangeError("past the stream");
          const pI = JI.getUint32(iI, !0);
          return iI += 4, pI
        },
        xI = () => {
          let II = 0;
          for (let JI = 0; JI < 35; JI += 7) {
            const iI = pI();
            if (II += (127 & iI) * 2 ** JI, 0 === (128 & iI)) return II
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let II = 0; II < mI.length; II++)
          if (pI() !== mI.charCodeAt(II)) return null;
        const JI = pI(),
          kI = pI(),
          eI = pI(),
          PI = pI(),
          DI = pI() | pI() << 8;
        if (2 !== JI) return null;
        0 !== (DI & uI) && function(II, JI, iI) {
          const pI = () => {
              JI(iI())
            },
            rI = () => {
              let iI = 1,
                rI = !0;
              for (; iI > 0;) {
                iI--, rI || pI(), rI = !1;
                const mI = II();
                for (let iI = 0; iI < mI; iI++) pI(), JI(II());
                iI += II()
              }
            },
            mI = II();
          for (let EI = 0; EI < mI; EI++) II(), rI();
          rI()
        }(xI, (JI => {
          if (iI + JI > II.byteLength) throw new RangeError("past the stream");
          iI += JI
        }), pI);
        const LI = kI < 2 ? rI : xI;
        if (eI === EI) return {
          faces: 0,
          vertices: rI(),
          minor: kI
        };
        if (eI !== gI) return null;
        if (PI === wI) {
          return {
            faces: LI(),
            vertices: LI(),
            minor: kI
          }
        }
        if (PI !== MI) return null;
        pI(), kI < 2 && xI();
        const XI = xI();
        return {
          faces: xI(),
          vertices: XI,
          minor: kI
        }
      } catch {
        return null
      }
    }

    function kI(II, JI, iI) {
      var pI, rI;
      if (null === (pI = null === (rI = II.extensionsUsed) || void 0 === rI ? void 0 : rI.includes("KHR_draco_mesh_compression")) || void 0 === pI || !pI) return null;
      for (const DI of null !== (mI = II.meshes) && void 0 !== mI ? mI : []) {
        var mI;
        for (const pI of DI.primitives) {
          var EI, gI, wI, MI, uI, kI;
          const rI = null === (EI = pI.extensions) || void 0 === EI ? void 0 : EI.KHR_draco_mesh_compression;
          if ("object" !== typeof rI || null === rI) continue;
          const mI = null === (gI = II.bufferViews) || void 0 === gI ? void 0 : gI[rI.bufferView];
          if (null === JI || void 0 === mI) return eI;
          const DI = null !== (wI = mI.byteOffset) && void 0 !== wI ? wI : 0,
            LI = xI(JI.subarray(DI, DI + mI.byteLength));
          if (null === LI && !iI) continue;
          const XI = null !== (MI = II.accessors) && void 0 !== MI ? MI : [],
            HI = null === (uI = XI[pI.attributes.POSITION]) || void 0 === uI ? void 0 : uI.count,
            qI = void 0 === pI.indices ? 0 : null === (kI = XI[pI.indices]) || void 0 === kI ? void 0 : kI.count;
          if (null === LI || void 0 === HI || void 0 === qI || 3 * LI.faces !== qI || LI.vertices > HI) return eI;
          if (iI && LI.minor < 2) return PI
        }
      }
      return null
    }
    const eI = "has a Draco stream whose counts don't match its accessors",
      PI = "has a Draco stream too old to decode: export it again";

    function DI(II) {
      var JI;
      return null !== (JI = II.name) && void 0 !== JI ? JI : II.fromFolderName || II.id
    }

    function LI(II, JI, iI) {
      return `Texture pack "${II}": model "${JI}" was not loaded because it ${iI}. The default model is used instead.`
    }

    function XI(II, JI, iI) {
      let {
        strictDraco: mI = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const EI = {};
      for (const [gI, wI] of Object.entries(JI)) {
        let JI;
        if (wI.startsWith("data:")) try {
          const II = new Uint8Array((0, rI.z)(wI));
          if (JI = (0, pI.b)(II), null === JI) {
            const {
              json: iI,
              bin: pI
            } = (0, rI.H)(II);
            JI = kI(iI, pI, mI)
          }
        } catch {
          JI = "is not a binary glTF 2.0 file"
        } else JI = "loads data from outside the file";
        JI && (EI[gI] = JI, iI && console.warn(LI(II, gI, JI)))
      }
      return EI
    }

    function HI(II, JI) {
      const iI = Object.keys(JI);
      if (0 === iI.length) return null;
      if (1 === iI.length) return LI(II, iI[0], JI[iI[0]]);
      const pI = iI.map((II => `"${II}" ${JI[II]}`)).join("; ");
      return `Texture pack "${II}": ${iI.length} models were not loaded (${pI}). The default models are used instead.`
    }
  },
  67622: (II, JI, iI) => {
    iI.d(JI, {
      packAssets: () => HI
    });
    var pI = iI(3070),
      rI = iI(3053),
      mI = iI(6224),
      EI = iI(39511),
      gI = iI(6270),
      wI = iI(6287);

    function MI(II, JI, iI, pI) {
      const rI = `${(0,gI.e)(II,JI)}|sheets${iI}`;
      return pI === wI.d ? rI : `${rI}|layers${pI}`
    }
    var uI = iI(6296),
      xI = iI(6208),
      kI = iI(6195),
      eI = iI(6272);
    var PI = iI(57187);
    const DI = 256;
    let LI = null,
      XI = null;

    function HI(II) {
      var JI;
      let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wI.d;
      if ((null === (JI = LI) || void 0 === JI ? void 0 : JI.pack) === II.pack && LI.maxLayerWidth === iI) return LI.assets;
      const HI = (0, PI.h)(II.pack, (0, PI.o)(II));
      if (null === HI || !(0, rI.g)(HI)) return Promise.resolve(null);
      const hI = async function(II, JI, iI) {
        var PI;
        const LI = null !== (PI = II.textureOverrides) && void 0 !== PI ? PI : {},
          {
            id: HI,
            version: hI
          } = II.metaData,
          ZI = JI && HI !== pI.o.CUSTOM,
          KI = {};
        ZI && (XI = KI);
        let yI, cI, nI = ZI ? await async function(II, JI, iI, pI) {
          const rI = MI(II, JI, iI, wI.d),
            mI = MI(II, JI, iI, pI),
            EI = await (0, gI.j)((II => II === rI || II === mI));
          return null !== EI && (pI === wI.d || EI.blockAtlasWidth <= pI) ? EI : null
        }(HI, hI, DI, iI): null;
        if (null === nI) {
          const {
            blockMetadata: II,
            getDefaultTexture: JI,
            textureNameToIndex: mI
          } = await (0, rI.n)(), EI = (0, xI.b)(II, ((II, iI) => ({
            url: qI(LI, JI, II, "block" === iI ? kI.d.BLOCK : kI.d.ITEM)
          }))), wI = await
          function(II, JI, iI, pI, rI, mI) {
            return (0, eI.d)((EI => EI.WasmTextureWorker.generateRequired(II, JI, iI, pI, rI, mI)))
          }(II, mI, EI, HI === pI.b, iI, DI), uI = wI.assets;
          nI = {
            ...uI,
            averageColors: {}
          }, yI = wI.averageColors(), ZI && (cI = yI.then((async II => {
            null !== II && XI === KI && await
            function(II, JI, iI, pI, rI) {
              return (0, gI.q)(MI(II, JI, pI, rI), iI)
            }(HI, hI, {
              ...uI,
              averageColors: II
            }, DI, wI.layerCap)
          })))
        }
        return function(II, JI) {
          var iI, pI;
          let rI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((wI = II.averageColors, 0 === Object.keys(null !== wI && void 0 !== wI ? wI : {}).length ? null : II.averageColors)),
            gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var wI;
          const MI = null !== (iI = JI.textureOverrides) && void 0 !== iI ? iI : {},
            xI = null !== (pI = JI.modelOverrides) && void 0 !== pI ? pI : {},
            kI = 0 === Object.keys(xI).length ? {} : (0, EI.refusedPackModels)((0, EI.packDisplayName)(JI.metaData), xI, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: eI,
              rotatedBlockTextures: PI
            } = II,
            DI = (0, mI.b)((II => void 0 === kI[II] && xI[II] || null)),
            LI = II => {
              var JI, iI;
              return null !== (JI = null !== (iI = eI[II]) && void 0 !== iI ? iI : PI[II]) && void 0 !== JI ? JI : null
            };
          return {
            terrain: {
              atlasSheets: II.blockAtlasArr,
              texture: LI
            },
            sheetPixels: [...II.blockAtlasPixels],
            heldUntil: gI,
            sheetLayout: II.imagesPerAtlas,
            sheetWidth: II.blockAtlasWidth,
            armourAtlasUrl: II.armourAtlas,
            texture: II => {
              var JI, iI;
              return null !== (JI = null !== (iI = LI(II)) && void 0 !== iI ? iI : (0, uI.d)(MI, II)) && void 0 !== JI ? JI : null
            },
            model: DI,
            averageColours: rI
          }
        }(nI, II, yI, cI)
      }(HI, null === II.gameSource, iI), ZI = {
        pack: II.pack,
        maxLayerWidth: iI,
        assets: hI
      };
      return LI = ZI, hI.catch((() => {
        LI === ZI && (LI = null)
      })), hI
    }

    function qI(II, JI, pI, rI) {
      const mI = (0, uI.c)(II, pI);
      if (mI) return mI;
      try {
        return JI(pI, rI).url
      } catch {
        return iI(6357)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);