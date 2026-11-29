export const id = 53;
export const ids = [53, 233];
export const modules = {
  35595: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      packDisplayName: () => NX,
      packModelMessage: () => eX,
      packModelSummary: () => QX,
      refusedPackModels: () => bX
    });
    var fX = CX(35603),
      aX = CX(35610);
    const nX = "DRACO",
      AX = 0,
      oX = 1,
      iX = 0,
      LX = 1,
      cX = 32768;

    function dX(XX) {
      const RX = new DataView(XX.buffer, XX.byteOffset, XX.byteLength);
      let CX = 0;
      const fX = () => {
          if (CX >= XX.byteLength) throw new RangeError("past the stream");
          return XX[CX++]
        },
        aX = () => {
          if (CX + 4 > XX.byteLength) throw new RangeError("past the stream");
          const fX = RX.getUint32(CX, !0);
          return CX += 4, fX
        },
        dX = () => {
          let XX = 0;
          for (let RX = 0; RX < 35; RX += 7) {
            const CX = fX();
            if (XX += (127 & CX) * 2 ** RX, 0 === (128 & CX)) return XX
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let XX = 0; XX < nX.length; XX++)
          if (fX() !== nX.charCodeAt(XX)) return null;
        const RX = fX(),
          hX = fX(),
          PX = fX(),
          GX = fX(),
          NX = fX() | fX() << 8;
        if (2 !== RX) return null;
        0 !== (NX & cX) && function(XX, RX, CX) {
          const fX = () => {
              RX(CX())
            },
            aX = () => {
              let CX = 1,
                aX = !0;
              for (; CX > 0;) {
                CX--, aX || fX(), aX = !1;
                const nX = XX();
                for (let CX = 0; CX < nX; CX++) fX(), RX(XX());
                CX += XX()
              }
            },
            nX = XX();
          for (let AX = 0; AX < nX; AX++) XX(), aX();
          aX()
        }(dX, (RX => {
          if (CX + RX > XX.byteLength) throw new RangeError("past the stream");
          CX += RX
        }), fX);
        const eX = hX < 2 ? aX : dX;
        if (PX === AX) return {
          faces: 0,
          vertices: aX(),
          minor: hX
        };
        if (PX !== oX) return null;
        if (GX === iX) {
          return {
            faces: eX(),
            vertices: eX(),
            minor: hX
          }
        }
        if (GX !== LX) return null;
        fX(), hX < 2 && dX();
        const bX = dX();
        return {
          faces: dX(),
          vertices: bX,
          minor: hX
        }
      } catch {
        return null
      }
    }

    function hX(XX, RX, CX) {
      var fX, aX;
      if (null === (fX = null === (aX = XX.extensionsUsed) || void 0 === aX ? void 0 : aX.includes("KHR_draco_mesh_compression")) || void 0 === fX || !fX) return null;
      for (const NX of null !== (nX = XX.meshes) && void 0 !== nX ? nX : []) {
        var nX;
        for (const fX of NX.primitives) {
          var AX, oX, iX, LX, cX, hX;
          const aX = null === (AX = fX.extensions) || void 0 === AX ? void 0 : AX.KHR_draco_mesh_compression;
          if ("object" !== typeof aX || null === aX) continue;
          const nX = null === (oX = XX.bufferViews) || void 0 === oX ? void 0 : oX[aX.bufferView];
          if (null === RX || void 0 === nX) return PX;
          const NX = null !== (iX = nX.byteOffset) && void 0 !== iX ? iX : 0,
            eX = dX(RX.subarray(NX, NX + nX.byteLength));
          if (null === eX && !CX) continue;
          const bX = null !== (LX = XX.accessors) && void 0 !== LX ? LX : [],
            QX = null === (cX = bX[fX.attributes.POSITION]) || void 0 === cX ? void 0 : cX.count,
            TX = void 0 === fX.indices ? 0 : null === (hX = bX[fX.indices]) || void 0 === hX ? void 0 : hX.count;
          if (null === eX || void 0 === QX || void 0 === TX || 3 * eX.faces !== TX || eX.vertices > QX) return PX;
          if (CX && eX.minor < 2) return GX
        }
      }
      return null
    }
    const PX = "has a Draco stream whose counts don't match its accessors",
      GX = "has a Draco stream too old to decode: export it again";

    function NX(XX) {
      var RX;
      return null !== (RX = XX.name) && void 0 !== RX ? RX : XX.fromFolderName || XX.id
    }

    function eX(XX, RX, CX) {
      return `Texture pack "${XX}": model "${RX}" was not loaded because it ${CX}. The default model is used instead.`
    }

    function bX(XX, RX, CX) {
      let {
        strictDraco: nX = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const AX = {};
      for (const [oX, iX] of Object.entries(RX)) {
        let RX;
        if (iX.startsWith("data:")) try {
          const XX = new Uint8Array((0, aX.x)(iX));
          if (RX = (0, fX.b)(XX), null === RX) {
            const {
              json: CX,
              bin: fX
            } = (0, aX.I)(XX);
            RX = hX(CX, fX, nX)
          }
        } catch {
          RX = "is not a binary glTF 2.0 file"
        } else RX = "loads data from outside the file";
        RX && (AX[oX] = RX, CX && console.warn(eX(XX, oX, RX)))
      }
      return AX
    }

    function QX(XX, RX) {
      const CX = Object.keys(RX);
      if (0 === CX.length) return null;
      if (1 === CX.length) return eX(XX, CX[0], RX[CX[0]]);
      const fX = CX.map((XX => `"${XX}" ${RX[XX]}`)).join("; ");
      return `Texture pack "${XX}": ${CX.length} models were not loaded (${fX}). The default models are used instead.`
    }
  },
  65015: (XX, RX, CX) => {
    CX.d(RX, {
      packAssets: () => bX
    });
    var fX = CX(2385),
      aX = CX(2364),
      nX = CX(35595),
      AX = CX(4436),
      oX = CX(4463);

    function iX(XX, RX, CX, fX) {
      const aX = `${(0,AX.e)(XX,RX)}|sheets${CX}`;
      return fX === oX.b ? aX : `${aX}|layers${fX}`
    }
    var LX = CX(4470),
      cX = CX(4419),
      dX = CX(4406),
      hX = CX(4439);
    var PX = CX(55058);
    const GX = 256;
    let NX = null,
      eX = null;

    function bX(XX) {
      var RX;
      let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oX.b;
      if ((null === (RX = NX) || void 0 === RX ? void 0 : RX.pack) === XX.pack && NX.maxLayerWidth === CX) return NX.assets;
      const bX = (0, PX.e)(XX.pack, (0, PX.h)(XX));
      if (null === bX || !(0, aX.f)(bX)) return Promise.resolve(null);
      const TX = async function(XX, RX, CX) {
        var PX;
        const NX = null !== (PX = XX.textureOverrides) && void 0 !== PX ? PX : {},
          {
            id: bX,
            version: TX
          } = XX.metaData,
          uX = RX && bX !== fX.m.CUSTOM,
          jX = {};
        uX && (eX = jX);
        let SX, zX, WX = uX ? await async function(XX, RX, CX, fX) {
          const aX = iX(XX, RX, CX, oX.b),
            nX = iX(XX, RX, CX, fX),
            LX = await (0, AX.i)((XX => XX === aX || XX === nX));
          return null !== LX && (fX === oX.b || LX.blockAtlasWidth <= fX) ? LX : null
        }(bX, TX, GX, CX): null;
        if (null === WX) {
          const {
            blockMetadata: XX,
            getDefaultTexture: RX,
            textureNameToIndex: nX
          } = await (0, aX.k)(), oX = (0, cX.c)(XX, ((XX, CX) => ({
            url: QX(NX, RX, XX, "block" === CX ? dX.h.BLOCK : dX.h.ITEM)
          }))), LX = await
          function(XX, RX, CX, fX, aX, nX) {
            return (0, hX.e)((AX => AX.WasmTextureWorker.generateRequired(XX, RX, CX, fX, aX, nX)))
          }(XX, nX, oX, bX === fX.e, CX, GX), PX = LX.assets;
          WX = {
            ...PX,
            averageColors: {}
          }, SX = LX.averageColors(), uX && (zX = SX.then((async XX => {
            null !== XX && eX === jX && await
            function(XX, RX, CX, fX, aX) {
              return (0, AX.o)(iX(XX, RX, fX, aX), CX)
            }(bX, TX, {
              ...PX,
              averageColors: XX
            }, GX, LX.layerCap)
          })))
        }
        return function(XX, RX) {
          var CX, fX;
          let aX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((oX = XX.averageColors, 0 === Object.keys(null !== oX && void 0 !== oX ? oX : {}).length ? null : XX.averageColors)),
            AX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var oX;
          const iX = null !== (CX = RX.textureOverrides) && void 0 !== CX ? CX : {},
            cX = null !== (fX = RX.modelOverrides) && void 0 !== fX ? fX : {},
            dX = 0 === Object.keys(cX).length ? {} : (0, nX.refusedPackModels)((0, nX.packDisplayName)(RX.metaData), cX, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: hX,
              rotatedBlockTextures: PX
            } = XX,
            GX = XX => {
              var RX, CX;
              return null !== (RX = null !== (CX = hX[XX]) && void 0 !== CX ? CX : PX[XX]) && void 0 !== RX ? RX : null
            };
          return {
            terrain: {
              atlasSheets: XX.blockAtlasArr,
              texture: GX
            },
            sheetPixels: [...XX.blockAtlasPixels],
            heldUntil: AX,
            sheetLayout: XX.imagesPerAtlas,
            sheetWidth: XX.blockAtlasWidth,
            armourAtlasUrl: XX.armourAtlas,
            texture: XX => {
              var RX, CX;
              return null !== (RX = null !== (CX = GX(XX)) && void 0 !== CX ? CX : (0, LX.c)(iX, XX)) && void 0 !== RX ? RX : null
            },
            model: XX => void 0 === dX[XX] && cX[XX] || null,
            averageColours: aX
          }
        }(WX, XX, SX, zX)
      }(bX, null === XX.gameSource, CX), uX = {
        pack: XX.pack,
        maxLayerWidth: CX,
        assets: TX
      };
      return NX = uX, TX.catch((() => {
        NX === uX && (NX = null)
      })), TX
    }

    function QX(XX, RX, fX, aX) {
      const nX = (0, LX.c)(XX, fX);
      if (nX) return nX;
      try {
        return RX(fX, aX).url
      } catch {
        return CX(4529)
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);