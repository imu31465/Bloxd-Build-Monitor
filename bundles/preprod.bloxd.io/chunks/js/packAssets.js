export const id = 64;
export const ids = [64, 309];
export const modules = {
  39233: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      packDisplayName: () => PO,
      packModelMessage: () => xO,
      packModelSummary: () => pO,
      refusedPackModels: () => XO
    });
    var TO = MO(6105),
      SO = MO(6113);
    const HO = "DRACO",
      IO = 0,
      uO = 1,
      kO = 0,
      aO = 1,
      QO = 32768;

    function LO(OO) {
      const DO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
      let MO = 0;
      const TO = () => {
          if (MO >= OO.byteLength) throw new RangeError("past the stream");
          return OO[MO++]
        },
        SO = () => {
          if (MO + 4 > OO.byteLength) throw new RangeError("past the stream");
          const TO = DO.getUint32(MO, !0);
          return MO += 4, TO
        },
        LO = () => {
          let OO = 0;
          for (let DO = 0; DO < 35; DO += 7) {
            const MO = TO();
            if (OO += (127 & MO) * 2 ** DO, 0 === (128 & MO)) return OO
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let OO = 0; OO < HO.length; OO++)
          if (TO() !== HO.charCodeAt(OO)) return null;
        const DO = TO(),
          gO = TO(),
          zO = TO(),
          EO = TO(),
          PO = TO() | TO() << 8;
        if (2 !== DO) return null;
        0 !== (PO & QO) && function(OO, DO, MO) {
          const TO = () => {
              DO(MO())
            },
            SO = () => {
              let MO = 1,
                SO = !0;
              for (; MO > 0;) {
                MO--, SO || TO(), SO = !1;
                const HO = OO();
                for (let MO = 0; MO < HO; MO++) TO(), DO(OO());
                MO += OO()
              }
            },
            HO = OO();
          for (let IO = 0; IO < HO; IO++) OO(), SO();
          SO()
        }(LO, (DO => {
          if (MO + DO > OO.byteLength) throw new RangeError("past the stream");
          MO += DO
        }), TO);
        const xO = gO < 2 ? SO : LO;
        if (zO === IO) return {
          faces: 0,
          vertices: SO(),
          minor: gO
        };
        if (zO !== uO) return null;
        if (EO === kO) {
          return {
            faces: xO(),
            vertices: xO(),
            minor: gO
          }
        }
        if (EO !== aO) return null;
        TO(), gO < 2 && LO();
        const XO = LO();
        return {
          faces: LO(),
          vertices: XO,
          minor: gO
        }
      } catch {
        return null
      }
    }

    function gO(OO, DO, MO) {
      var TO, SO;
      if (null === (TO = null === (SO = OO.extensionsUsed) || void 0 === SO ? void 0 : SO.includes("KHR_draco_mesh_compression")) || void 0 === TO || !TO) return null;
      for (const PO of null !== (HO = OO.meshes) && void 0 !== HO ? HO : []) {
        var HO;
        for (const TO of PO.primitives) {
          var IO, uO, kO, aO, QO, gO;
          const SO = null === (IO = TO.extensions) || void 0 === IO ? void 0 : IO.KHR_draco_mesh_compression;
          if ("object" !== typeof SO || null === SO) continue;
          const HO = null === (uO = OO.bufferViews) || void 0 === uO ? void 0 : uO[SO.bufferView];
          if (null === DO || void 0 === HO) return zO;
          const PO = null !== (kO = HO.byteOffset) && void 0 !== kO ? kO : 0,
            xO = LO(DO.subarray(PO, PO + HO.byteLength));
          if (null === xO && !MO) continue;
          const XO = null !== (aO = OO.accessors) && void 0 !== aO ? aO : [],
            pO = null === (QO = XO[TO.attributes.POSITION]) || void 0 === QO ? void 0 : QO.count,
            wO = void 0 === TO.indices ? 0 : null === (gO = XO[TO.indices]) || void 0 === gO ? void 0 : gO.count;
          if (null === xO || void 0 === pO || void 0 === wO || 3 * xO.faces !== wO || xO.vertices > pO) return zO;
          if (MO && xO.minor < 2) return EO
        }
      }
      return null
    }
    const zO = "has a Draco stream whose counts don't match its accessors",
      EO = "has a Draco stream too old to decode: export it again";

    function PO(OO) {
      var DO;
      return null !== (DO = OO.name) && void 0 !== DO ? DO : OO.fromFolderName || OO.id
    }

    function xO(OO, DO, MO) {
      return `Texture pack "${OO}": model "${DO}" was not loaded because it ${MO}. The default model is used instead.`
    }

    function XO(OO, DO, MO) {
      let {
        strictDraco: HO = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const IO = {};
      for (const [uO, kO] of Object.entries(DO)) {
        let DO;
        if (kO.startsWith("data:")) try {
          const OO = new Uint8Array((0, SO.t)(kO));
          if (DO = (0, TO.c)(OO), null === DO) {
            const {
              json: MO,
              bin: TO
            } = (0, SO.A)(OO);
            DO = gO(MO, TO, HO)
          }
        } catch {
          DO = "is not a binary glTF 2.0 file"
        } else DO = "loads data from outside the file";
        DO && (IO[uO] = DO, MO && console.warn(xO(OO, uO, DO)))
      }
      return IO
    }

    function pO(OO, DO) {
      const MO = Object.keys(DO);
      if (0 === MO.length) return null;
      if (1 === MO.length) return xO(OO, MO[0], DO[MO[0]]);
      const TO = MO.map((OO => `"${OO}" ${DO[OO]}`)).join("; ");
      return `Texture pack "${OO}": ${MO.length} models were not loaded (${TO}). The default models are used instead.`
    }
  },
  67277: (OO, DO, MO) => {
    MO.d(DO, {
      packAssets: () => pO
    });
    var TO = MO(2988),
      SO = MO(2978),
      HO = MO(6103),
      IO = MO(39233),
      uO = MO(6139),
      kO = MO(6162);

    function aO(OO, DO, MO, TO) {
      const SO = `${(0,uO.b)(OO,DO)}|sheets${MO}`;
      return TO === kO.c ? SO : `${SO}|layers${TO}`
    }
    var QO = MO(6166),
      LO = MO(6091),
      gO = MO(6082),
      zO = MO(6146);
    var EO = MO(56543);
    const PO = 256;
    let xO = null,
      XO = null;

    function pO(OO) {
      var DO;
      let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kO.c;
      if ((null === (DO = xO) || void 0 === DO ? void 0 : DO.pack) === OO.pack && xO.maxLayerWidth === MO) return xO.assets;
      const pO = (0, EO.e)(OO.pack, (0, EO.i)(OO));
      if (null === pO || !(0, SO.h)(pO)) return Promise.resolve(null);
      const CO = async function(OO, DO, MO) {
        var EO;
        const xO = null !== (EO = OO.textureOverrides) && void 0 !== EO ? EO : {},
          {
            id: pO,
            version: CO
          } = OO.metaData,
          ZO = DO && pO !== TO.n.CUSTOM,
          KO = {};
        ZO && (XO = KO);
        let UO, sO, AO = ZO ? await async function(OO, DO, MO, TO) {
          const SO = aO(OO, DO, MO, kO.c),
            HO = aO(OO, DO, MO, TO),
            IO = await (0, uO.i)((OO => OO === SO || OO === HO));
          return null !== IO && (TO === kO.c || IO.blockAtlasWidth <= TO) ? IO : null
        }(pO, CO, PO, MO): null;
        if (null === AO) {
          const {
            blockMetadata: OO,
            getDefaultTexture: DO,
            textureNameToIndex: HO
          } = await (0, SO.m)(), IO = (0, LO.d)(OO, ((OO, MO) => ({
            url: wO(xO, DO, OO, "block" === MO ? gO.d.BLOCK : gO.d.ITEM)
          }))), kO = await
          function(OO, DO, MO, TO, SO, HO) {
            return (0, zO.c)((IO => IO.WasmTextureWorker.generateRequired(OO, DO, MO, TO, SO, HO)))
          }(OO, HO, IO, pO === TO.d, MO, PO), QO = kO.assets;
          AO = {
            ...QO,
            averageColors: {}
          }, UO = kO.averageColors(), ZO && (sO = UO.then((async OO => {
            null !== OO && XO === KO && await
            function(OO, DO, MO, TO, SO) {
              return (0, uO.m)(aO(OO, DO, TO, SO), MO)
            }(pO, CO, {
              ...QO,
              averageColors: OO
            }, PO, kO.layerCap)
          })))
        }
        return function(OO, DO) {
          var MO, TO;
          let SO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((kO = OO.averageColors, 0 === Object.keys(null !== kO && void 0 !== kO ? kO : {}).length ? null : OO.averageColors)),
            uO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var kO;
          const aO = null !== (MO = DO.textureOverrides) && void 0 !== MO ? MO : {},
            LO = null !== (TO = DO.modelOverrides) && void 0 !== TO ? TO : {},
            gO = 0 === Object.keys(LO).length ? {} : (0, IO.refusedPackModels)((0, IO.packDisplayName)(DO.metaData), LO, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: zO,
              rotatedBlockTextures: EO
            } = OO,
            PO = (0, HO.d)((OO => void 0 === gO[OO] && LO[OO] || null)),
            xO = OO => {
              var DO, MO;
              return null !== (DO = null !== (MO = zO[OO]) && void 0 !== MO ? MO : EO[OO]) && void 0 !== DO ? DO : null
            };
          return {
            terrain: {
              atlasSheets: OO.blockAtlasArr,
              texture: xO
            },
            sheetPixels: [...OO.blockAtlasPixels],
            heldUntil: uO,
            sheetLayout: OO.imagesPerAtlas,
            sheetWidth: OO.blockAtlasWidth,
            armourAtlasUrl: OO.armourAtlas,
            texture: OO => {
              var DO, MO;
              return null !== (DO = null !== (MO = xO(OO)) && void 0 !== MO ? MO : (0, QO.f)(aO, OO)) && void 0 !== DO ? DO : null
            },
            model: PO,
            averageColours: SO
          }
        }(AO, OO, UO, sO)
      }(pO, null === OO.gameSource, MO), ZO = {
        pack: OO.pack,
        maxLayerWidth: MO,
        assets: CO
      };
      return xO = ZO, CO.catch((() => {
        xO === ZO && (xO = null)
      })), CO
    }

    function wO(OO, DO, TO, SO) {
      const HO = (0, QO.b)(OO, TO);
      if (HO) return HO;
      try {
        return DO(TO, SO).url
      } catch {
        return MO(6223)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);