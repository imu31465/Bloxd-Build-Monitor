export const id = 54;
export const ids = [54, 237];
export const modules = {
  35992: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      packDisplayName: () => rC,
      packModelMessage: () => yC,
      packModelSummary: () => XC,
      refusedPackModels: () => iC
    });
    var oC = lC(35997),
      aC = lC(36004);
    const PC = "DRACO",
      AC = 0,
      KC = 1,
      LC = 0,
      vC = 1,
      bC = 32768;

    function cC(CC) {
      const DC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
      let lC = 0;
      const oC = () => {
          if (lC >= CC.byteLength) throw new RangeError("past the stream");
          return CC[lC++]
        },
        aC = () => {
          if (lC + 4 > CC.byteLength) throw new RangeError("past the stream");
          const oC = DC.getUint32(lC, !0);
          return lC += 4, oC
        },
        cC = () => {
          let CC = 0;
          for (let DC = 0; DC < 35; DC += 7) {
            const lC = oC();
            if (CC += (127 & lC) * 2 ** DC, 0 === (128 & lC)) return CC
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let CC = 0; CC < PC.length; CC++)
          if (oC() !== PC.charCodeAt(CC)) return null;
        const DC = oC(),
          hC = oC(),
          kC = oC(),
          QC = oC(),
          rC = oC() | oC() << 8;
        if (2 !== DC) return null;
        0 !== (rC & bC) && function(CC, DC, lC) {
          const oC = () => {
              DC(lC())
            },
            aC = () => {
              let lC = 1,
                aC = !0;
              for (; lC > 0;) {
                lC--, aC || oC(), aC = !1;
                const PC = CC();
                for (let lC = 0; lC < PC; lC++) oC(), DC(CC());
                lC += CC()
              }
            },
            PC = CC();
          for (let AC = 0; AC < PC; AC++) CC(), aC();
          aC()
        }(cC, (DC => {
          if (lC + DC > CC.byteLength) throw new RangeError("past the stream");
          lC += DC
        }), oC);
        const yC = hC < 2 ? aC : cC;
        if (kC === AC) return {
          faces: 0,
          vertices: aC(),
          minor: hC
        };
        if (kC !== KC) return null;
        if (QC === LC) {
          return {
            faces: yC(),
            vertices: yC(),
            minor: hC
          }
        }
        if (QC !== vC) return null;
        oC(), hC < 2 && cC();
        const iC = cC();
        return {
          faces: cC(),
          vertices: iC,
          minor: hC
        }
      } catch {
        return null
      }
    }

    function hC(CC, DC, lC) {
      var oC, aC;
      if (null === (oC = null === (aC = CC.extensionsUsed) || void 0 === aC ? void 0 : aC.includes("KHR_draco_mesh_compression")) || void 0 === oC || !oC) return null;
      for (const rC of null !== (PC = CC.meshes) && void 0 !== PC ? PC : []) {
        var PC;
        for (const oC of rC.primitives) {
          var AC, KC, LC, vC, bC, hC;
          const aC = null === (AC = oC.extensions) || void 0 === AC ? void 0 : AC.KHR_draco_mesh_compression;
          if ("object" !== typeof aC || null === aC) continue;
          const PC = null === (KC = CC.bufferViews) || void 0 === KC ? void 0 : KC[aC.bufferView];
          if (null === DC || void 0 === PC) return kC;
          const rC = null !== (LC = PC.byteOffset) && void 0 !== LC ? LC : 0,
            yC = cC(DC.subarray(rC, rC + PC.byteLength));
          if (null === yC && !lC) continue;
          const iC = null !== (vC = CC.accessors) && void 0 !== vC ? vC : [],
            XC = null === (bC = iC[oC.attributes.POSITION]) || void 0 === bC ? void 0 : bC.count,
            RC = void 0 === oC.indices ? 0 : null === (hC = iC[oC.indices]) || void 0 === hC ? void 0 : hC.count;
          if (null === yC || void 0 === XC || void 0 === RC || 3 * yC.faces !== RC || yC.vertices > XC) return kC;
          if (lC && yC.minor < 2) return QC
        }
      }
      return null
    }
    const kC = "has a Draco stream whose counts don't match its accessors",
      QC = "has a Draco stream too old to decode: export it again";

    function rC(CC) {
      var DC;
      return null !== (DC = CC.name) && void 0 !== DC ? DC : CC.fromFolderName || CC.id
    }

    function yC(CC, DC, lC) {
      return `Texture pack "${CC}": model "${DC}" was not loaded because it ${lC}. The default model is used instead.`
    }

    function iC(CC, DC, lC) {
      let {
        strictDraco: PC = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const AC = {};
      for (const [KC, LC] of Object.entries(DC)) {
        let DC;
        if (LC.startsWith("data:")) try {
          const CC = new Uint8Array((0, aC.q)(LC));
          if (DC = (0, oC.d)(CC), null === DC) {
            const {
              json: lC,
              bin: oC
            } = (0, aC.w)(CC);
            DC = hC(lC, oC, PC)
          }
        } catch {
          DC = "is not a binary glTF 2.0 file"
        } else DC = "loads data from outside the file";
        DC && (AC[KC] = DC, lC && console.warn(yC(CC, KC, DC)))
      }
      return AC
    }

    function XC(CC, DC) {
      const lC = Object.keys(DC);
      if (0 === lC.length) return null;
      if (1 === lC.length) return yC(CC, lC[0], DC[lC[0]]);
      const oC = lC.map((CC => `"${CC}" ${DC[CC]}`)).join("; ");
      return `Texture pack "${CC}": ${lC.length} models were not loaded (${oC}). The default models are used instead.`
    }
  },
  65261: (CC, DC, lC) => {
    lC.d(DC, {
      packAssets: () => iC
    });
    var oC = lC(2479),
      aC = lC(2462),
      PC = lC(35992),
      AC = lC(4665),
      KC = lC(4696);

    function LC(CC, DC, lC, oC) {
      const aC = `${(0,AC.e)(CC,DC)}|sheets${lC}`;
      return oC === KC.b ? aC : `${aC}|layers${oC}`
    }
    var vC = lC(4703),
      bC = lC(4625),
      cC = lC(4615),
      hC = lC(4667);
    var kC = lC(55457);
    const QC = 256;
    let rC = null,
      yC = null;

    function iC(CC) {
      var DC;
      let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KC.b;
      if ((null === (DC = rC) || void 0 === DC ? void 0 : DC.pack) === CC.pack && rC.maxLayerWidth === lC) return rC.assets;
      const iC = (0, kC.h)(CC.pack, (0, kC.k)(CC));
      if (null === iC || !(0, aC.h)(iC)) return Promise.resolve(null);
      const RC = async function(CC, DC, lC) {
        var kC;
        const rC = null !== (kC = CC.textureOverrides) && void 0 !== kC ? kC : {},
          {
            id: iC,
            version: RC
          } = CC.metaData,
          EC = DC && iC !== oC.p.CUSTOM,
          xC = {};
        EC && (yC = xC);
        let nC, wC, uC = EC ? await async function(CC, DC, lC, oC) {
          const aC = LC(CC, DC, lC, KC.b),
            PC = LC(CC, DC, lC, oC),
            vC = await (0, AC.k)((CC => CC === aC || CC === PC));
          return null !== vC && (oC === KC.b || vC.blockAtlasWidth <= oC) ? vC : null
        }(iC, RC, QC, lC): null;
        if (null === uC) {
          const {
            blockMetadata: CC,
            getDefaultTexture: DC,
            textureNameToIndex: PC
          } = await (0, aC.l)(), KC = (0, bC.d)(CC, ((CC, lC) => ({
            url: XC(rC, DC, CC, "block" === lC ? cC.f.BLOCK : cC.f.ITEM)
          }))), vC = await
          function(CC, DC, lC, oC, aC, PC) {
            return (0, hC.d)((AC => AC.WasmTextureWorker.generateRequired(CC, DC, lC, oC, aC, PC)))
          }(CC, PC, KC, iC === oC.b, lC, QC), kC = vC.assets;
          uC = {
            ...kC,
            averageColors: {}
          }, nC = vC.averageColors(), EC && (wC = nC.then((async CC => {
            null !== CC && yC === xC && await
            function(CC, DC, lC, oC, aC) {
              return (0, AC.q)(LC(CC, DC, oC, aC), lC)
            }(iC, RC, {
              ...kC,
              averageColors: CC
            }, QC, vC.layerCap)
          })))
        }
        return function(CC, DC) {
          var lC, oC;
          let aC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((KC = CC.averageColors, 0 === Object.keys(null !== KC && void 0 !== KC ? KC : {}).length ? null : CC.averageColors)),
            AC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var KC;
          const LC = null !== (lC = DC.textureOverrides) && void 0 !== lC ? lC : {},
            bC = null !== (oC = DC.modelOverrides) && void 0 !== oC ? oC : {},
            cC = 0 === Object.keys(bC).length ? {} : (0, PC.refusedPackModels)((0, PC.packDisplayName)(DC.metaData), bC, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: hC,
              rotatedBlockTextures: kC
            } = CC,
            QC = CC => {
              var DC, lC;
              return null !== (DC = null !== (lC = hC[CC]) && void 0 !== lC ? lC : kC[CC]) && void 0 !== DC ? DC : null
            };
          return {
            terrain: {
              atlasSheets: CC.blockAtlasArr,
              texture: QC
            },
            sheetPixels: [...CC.blockAtlasPixels],
            heldUntil: AC,
            sheetLayout: CC.imagesPerAtlas,
            sheetWidth: CC.blockAtlasWidth,
            armourAtlasUrl: CC.armourAtlas,
            texture: CC => {
              var DC, lC;
              return null !== (DC = null !== (lC = QC(CC)) && void 0 !== lC ? lC : (0, vC.e)(LC, CC)) && void 0 !== DC ? DC : null
            },
            model: CC => void 0 === cC[CC] && bC[CC] || null,
            averageColours: aC
          }
        }(uC, CC, nC, wC)
      }(iC, null === CC.gameSource, lC), EC = {
        pack: CC.pack,
        maxLayerWidth: lC,
        assets: RC
      };
      return rC = EC, RC.catch((() => {
        rC === EC && (rC = null)
      })), RC
    }

    function XC(CC, DC, oC, aC) {
      const PC = (0, vC.e)(CC, oC);
      if (PC) return PC;
      try {
        return DC(oC, aC).url
      } catch {
        return lC(4771)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);