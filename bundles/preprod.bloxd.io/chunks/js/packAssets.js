export const id = 56;
export const ids = [56, 247];
export const modules = {
  36653: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      packDisplayName: () => TV,
      packModelMessage: () => wV,
      packModelSummary: () => eV,
      refusedPackModels: () => nV
    });
    var tV = PV(36655),
      pV = PV(36659);
    const fV = "DRACO",
      IV = 0,
      SV = 1,
      gV = 0,
      jV = 1,
      ZV = 32768;

    function cV(VV) {
      const XV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
      let PV = 0;
      const tV = () => {
          if (PV >= VV.byteLength) throw new RangeError("past the stream");
          return VV[PV++]
        },
        pV = () => {
          if (PV + 4 > VV.byteLength) throw new RangeError("past the stream");
          const tV = XV.getUint32(PV, !0);
          return PV += 4, tV
        },
        cV = () => {
          let VV = 0;
          for (let XV = 0; XV < 35; XV += 7) {
            const PV = tV();
            if (VV += (127 & PV) * 2 ** XV, 0 === (128 & PV)) return VV
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let VV = 0; VV < fV.length; VV++)
          if (tV() !== fV.charCodeAt(VV)) return null;
        const XV = tV(),
          bV = tV(),
          kV = tV(),
          LV = tV(),
          TV = tV() | tV() << 8;
        if (2 !== XV) return null;
        0 !== (TV & ZV) && function(VV, XV, PV) {
          const tV = () => {
              XV(PV())
            },
            pV = () => {
              let PV = 1,
                pV = !0;
              for (; PV > 0;) {
                PV--, pV || tV(), pV = !1;
                const fV = VV();
                for (let PV = 0; PV < fV; PV++) tV(), XV(VV());
                PV += VV()
              }
            },
            fV = VV();
          for (let IV = 0; IV < fV; IV++) VV(), pV();
          pV()
        }(cV, (XV => {
          if (PV + XV > VV.byteLength) throw new RangeError("past the stream");
          PV += XV
        }), tV);
        const wV = bV < 2 ? pV : cV;
        if (kV === IV) return {
          faces: 0,
          vertices: pV(),
          minor: bV
        };
        if (kV !== SV) return null;
        if (LV === gV) {
          return {
            faces: wV(),
            vertices: wV(),
            minor: bV
          }
        }
        if (LV !== jV) return null;
        tV(), bV < 2 && cV();
        const nV = cV();
        return {
          faces: cV(),
          vertices: nV,
          minor: bV
        }
      } catch {
        return null
      }
    }

    function bV(VV, XV, PV) {
      var tV, pV;
      if (null === (tV = null === (pV = VV.extensionsUsed) || void 0 === pV ? void 0 : pV.includes("KHR_draco_mesh_compression")) || void 0 === tV || !tV) return null;
      for (const TV of null !== (fV = VV.meshes) && void 0 !== fV ? fV : []) {
        var fV;
        for (const tV of TV.primitives) {
          var IV, SV, gV, jV, ZV, bV;
          const pV = null === (IV = tV.extensions) || void 0 === IV ? void 0 : IV.KHR_draco_mesh_compression;
          if ("object" !== typeof pV || null === pV) continue;
          const fV = null === (SV = VV.bufferViews) || void 0 === SV ? void 0 : SV[pV.bufferView];
          if (null === XV || void 0 === fV) return kV;
          const TV = null !== (gV = fV.byteOffset) && void 0 !== gV ? gV : 0,
            wV = cV(XV.subarray(TV, TV + fV.byteLength));
          if (null === wV && !PV) continue;
          const nV = null !== (jV = VV.accessors) && void 0 !== jV ? jV : [],
            eV = null === (ZV = nV[tV.attributes.POSITION]) || void 0 === ZV ? void 0 : ZV.count,
            sV = void 0 === tV.indices ? 0 : null === (bV = nV[tV.indices]) || void 0 === bV ? void 0 : bV.count;
          if (null === wV || void 0 === eV || void 0 === sV || 3 * wV.faces !== sV || wV.vertices > eV) return kV;
          if (PV && wV.minor < 2) return LV
        }
      }
      return null
    }
    const kV = "has a Draco stream whose counts don't match its accessors",
      LV = "has a Draco stream too old to decode: export it again";

    function TV(VV) {
      var XV;
      return null !== (XV = VV.name) && void 0 !== XV ? XV : VV.fromFolderName || VV.id
    }

    function wV(VV, XV, PV) {
      return `Texture pack "${VV}": model "${XV}" was not loaded because it ${PV}. The default model is used instead.`
    }

    function nV(VV, XV, PV) {
      let {
        strictDraco: fV = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const IV = {};
      for (const [SV, gV] of Object.entries(XV)) {
        let XV;
        if (gV.startsWith("data:")) try {
          const VV = new Uint8Array((0, pV.r)(gV));
          if (XV = (0, tV.d)(VV), null === XV) {
            const {
              json: PV,
              bin: tV
            } = (0, pV.B)(VV);
            XV = bV(PV, tV, fV)
          }
        } catch {
          XV = "is not a binary glTF 2.0 file"
        } else XV = "loads data from outside the file";
        XV && (IV[SV] = XV, PV && console.warn(wV(VV, SV, XV)))
      }
      return IV
    }

    function eV(VV, XV) {
      const PV = Object.keys(XV);
      if (0 === PV.length) return null;
      if (1 === PV.length) return wV(VV, PV[0], XV[PV[0]]);
      const tV = PV.map((VV => `"${VV}" ${XV[VV]}`)).join("; ");
      return `Texture pack "${VV}": ${PV.length} models were not loaded (${tV}). The default models are used instead.`
    }
  },
  66068: (VV, XV, PV) => {
    PV.d(XV, {
      packAssets: () => nV
    });
    var tV = PV(2637),
      pV = PV(2625),
      fV = PV(36653),
      IV = PV(5037),
      SV = PV(5060);

    function gV(VV, XV, PV, tV) {
      const pV = `${(0,IV.d)(VV,XV)}|sheets${PV}`;
      return tV === SV.b ? pV : `${pV}|layers${tV}`
    }
    var jV = PV(5065),
      ZV = PV(5011),
      cV = PV(5002),
      bV = PV(5043);
    var kV = PV(56372);
    const LV = 256;
    let TV = null,
      wV = null;

    function nV(VV) {
      var XV;
      let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SV.b;
      if ((null === (XV = TV) || void 0 === XV ? void 0 : XV.pack) === VV.pack && TV.maxLayerWidth === PV) return TV.assets;
      const nV = (0, kV.h)(VV.pack, (0, kV.m)(VV));
      if (null === nV || !(0, pV.f)(nV)) return Promise.resolve(null);
      const sV = async function(VV, XV, PV) {
        var kV;
        const TV = null !== (kV = VV.textureOverrides) && void 0 !== kV ? kV : {},
          {
            id: nV,
            version: sV
          } = VV.metaData,
          YV = XV && nV !== tV.o.CUSTOM,
          UV = {};
        YV && (wV = UV);
        let CV, lV, EV = YV ? await async function(VV, XV, PV, tV) {
          const pV = gV(VV, XV, PV, SV.b),
            fV = gV(VV, XV, PV, tV),
            jV = await (0, IV.h)((VV => VV === pV || VV === fV));
          return null !== jV && (tV === SV.b || jV.blockAtlasWidth <= tV) ? jV : null
        }(nV, sV, LV, PV): null;
        if (null === EV) {
          const {
            blockMetadata: VV,
            getDefaultTexture: XV,
            textureNameToIndex: fV
          } = await (0, pV.k)(), SV = (0, ZV.d)(VV, ((VV, PV) => ({
            url: eV(TV, XV, VV, "block" === PV ? cV.h.BLOCK : cV.h.ITEM)
          }))), jV = await
          function(VV, XV, PV, tV, pV, fV) {
            return (0, bV.d)((IV => IV.WasmTextureWorker.generateRequired(VV, XV, PV, tV, pV, fV)))
          }(VV, fV, SV, nV === tV.b, PV, LV), kV = jV.assets;
          EV = {
            ...kV,
            averageColors: {}
          }, CV = jV.averageColors(), YV && (lV = CV.then((async VV => {
            null !== VV && wV === UV && await
            function(VV, XV, PV, tV, pV) {
              return (0, IV.j)(gV(VV, XV, tV, pV), PV)
            }(nV, sV, {
              ...kV,
              averageColors: VV
            }, LV, jV.layerCap)
          })))
        }
        return function(VV, XV) {
          var PV, tV;
          let pV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((SV = VV.averageColors, 0 === Object.keys(null !== SV && void 0 !== SV ? SV : {}).length ? null : VV.averageColors)),
            IV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var SV;
          const gV = null !== (PV = XV.textureOverrides) && void 0 !== PV ? PV : {},
            ZV = null !== (tV = XV.modelOverrides) && void 0 !== tV ? tV : {},
            cV = 0 === Object.keys(ZV).length ? {} : (0, fV.refusedPackModels)((0, fV.packDisplayName)(XV.metaData), ZV, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: bV,
              rotatedBlockTextures: kV
            } = VV,
            LV = VV => {
              var XV, PV;
              return null !== (XV = null !== (PV = bV[VV]) && void 0 !== PV ? PV : kV[VV]) && void 0 !== XV ? XV : null
            };
          return {
            terrain: {
              atlasSheets: VV.blockAtlasArr,
              texture: LV
            },
            sheetPixels: [...VV.blockAtlasPixels],
            heldUntil: IV,
            sheetLayout: VV.imagesPerAtlas,
            sheetWidth: VV.blockAtlasWidth,
            armourAtlasUrl: VV.armourAtlas,
            texture: VV => {
              var XV, PV;
              return null !== (XV = null !== (PV = LV(VV)) && void 0 !== PV ? PV : (0, jV.e)(gV, VV)) && void 0 !== XV ? XV : null
            },
            model: VV => void 0 === cV[VV] && ZV[VV] || null,
            averageColours: pV
          }
        }(EV, VV, CV, lV)
      }(nV, null === VV.gameSource, PV), YV = {
        pack: VV.pack,
        maxLayerWidth: PV,
        assets: sV
      };
      return TV = YV, sV.catch((() => {
        TV === YV && (TV = null)
      })), sV
    }

    function eV(VV, XV, tV, pV) {
      const fV = (0, jV.e)(VV, tV);
      if (fV) return fV;
      try {
        return XV(tV, pV).url
      } catch {
        return PV(5121)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);