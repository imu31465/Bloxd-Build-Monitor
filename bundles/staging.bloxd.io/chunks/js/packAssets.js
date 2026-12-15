export const id = 59;
export const ids = [59, 286];
export const modules = {
  38462: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => wO,
      f: () => gO,
      g: () => DO,
      j: () => nO,
      m: () => dO,
      o: () => zO,
      r: () => bO,
      s: () => VO,
      w: () => tO,
      y: () => BO,
      C: () => hO
    });
    const kO = 1179937895,
      LO = 1313821514;
    class zO extends Error {
      constructor(OO) {
        super(`GLB refused: it ${OO}`), this.reason = OO, this.name = "GlbRefused"
      }
    }
    class nO extends Error {
      constructor(OO) {
        super(OO), this.name = "GlbError"
      }
    }
    class dO extends nO {
      constructor(OO, yO, EO) {
        super(`fetching ${OO} failed: ${0===yO?EO:`${yO} ${EO}`}`), this.status = yO
      }
    }

    function BO(OO) {
      return Reflect.get(OO, "scene")
    }
    const HO = 5130562,
      QO = "is not a binary glTF 2.0 file";

    function hO(OO) {
      var yO;
      const EO = OO instanceof Uint8Array ? OO : new Uint8Array(OO),
        nO = function(OO) {
          const yO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
          if (OO.byteLength < 20 || yO.getUint32(0, !0) !== kO || 2 !== yO.getUint32(4, !0)) return null;
          const EO = Math.min(yO.getUint32(8, !0), OO.byteLength),
            zO = yO.getUint32(12, !0);
          if (yO.getUint32(16, !0) !== LO || 20 + zO > EO) return null;
          let nO;
          try {
            nO = JSON.parse((new TextDecoder).decode(OO.subarray(20, 20 + zO)))
          } catch {
            return null
          }
          return "object" === typeof nO && null !== nO ? {
            json: nO,
            jsonEnd: 20 + zO,
            length: EO
          } : null
        }(EO);
      if (null === nO) throw new zO(QO);
      const dO = nO.json,
        {
          jsonEnd: BO,
          length: hO
        } = nO,
        VO = new DataView(EO.buffer, EO.byteOffset, EO.byteLength);
      let tO = -1,
        gO = 0;
      for (let kO = BO; kO < hO;) {
        if (kO + 8 > hO) throw new zO(QO);
        const OO = VO.getUint32(kO, !0),
          yO = VO.getUint32(kO + 4, !0);
        if (kO + 8 + OO > hO || yO === LO || yO === HO && -1 !== tO) throw new zO(QO);
        yO === HO && (tO = kO + 8, gO = OO), kO += 8 + OO
      }
      let wO = null;
      const bO = null === (yO = dO.buffers) || void 0 === yO ? void 0 : yO[0];
      if (-1 !== tO && bO && void 0 === bO.uri) {
        if (!(bO.byteLength >= 0) || bO.byteLength > gO) throw new zO(QO);
        wO = new Uint8Array(EO.buffer, EO.byteOffset + tO, bO.byteLength)
      }
      return {
        json: dO,
        bin: wO,
        fileBytes: EO.byteLength
      }
    }

    function VO(OO) {
      const yO = OO.slice(OO.indexOf(",") + 1),
        EO = Uint8Array.fromBase64;
      if (EO) return EO(yO).buffer;
      const kO = atob(yO),
        LO = new Uint8Array(kO.length);
      for (let zO = 0; zO < kO.length; zO++) LO[zO] = kO.charCodeAt(zO);
      return LO.buffer
    }
    async function tO(OO) {
      if (OO.startsWith("data:")) return VO(OO);
      const yO = await fetch(OO);
      if (!yO.ok) throw new dO(OO, yO.status, yO.statusText);
      try {
        return await yO.arrayBuffer()
      } catch (EO) {
        if (EO instanceof TypeError) throw new dO(OO, 0, `its download was cut off: ${EO.message}`);
        throw EO
      }
    }
    const gO = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      wO = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      bO = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      DO = [
        ["POSITION", "position"],
        ["NORMAL", "normal"],
        ["TANGENT", "tangent"],
        ["TEXCOORD_0", "uv"],
        ["TEXCOORD_1", "uv2"],
        ["TEXCOORD_2", "uv3"],
        ["TEXCOORD_3", "uv4"],
        ["TEXCOORD_4", "uv5"],
        ["TEXCOORD_5", "uv6"],
        ["COLOR_0", "color"]
      ]
  },
  38447: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      packDisplayName: () => wO,
      packModelMessage: () => bO,
      packModelSummary: () => UO,
      refusedPackModels: () => DO
    });
    var kO = EO(38456),
      LO = EO(38462);
    const zO = "DRACO",
      nO = 0,
      dO = 1,
      BO = 0,
      HO = 1,
      QO = 32768;

    function hO(OO) {
      const yO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
      let EO = 0;
      const kO = () => {
          if (EO >= OO.byteLength) throw new RangeError("past the stream");
          return OO[EO++]
        },
        LO = () => {
          if (EO + 4 > OO.byteLength) throw new RangeError("past the stream");
          const kO = yO.getUint32(EO, !0);
          return EO += 4, kO
        },
        hO = () => {
          let OO = 0;
          for (let yO = 0; yO < 35; yO += 7) {
            const EO = kO();
            if (OO += (127 & EO) * 2 ** yO, 0 === (128 & EO)) return OO
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let OO = 0; OO < zO.length; OO++)
          if (kO() !== zO.charCodeAt(OO)) return null;
        const yO = kO(),
          VO = kO(),
          tO = kO(),
          gO = kO(),
          wO = kO() | kO() << 8;
        if (2 !== yO) return null;
        0 !== (wO & QO) && function(OO, yO, EO) {
          const kO = () => {
              yO(EO())
            },
            LO = () => {
              let EO = 1,
                LO = !0;
              for (; EO > 0;) {
                EO--, LO || kO(), LO = !1;
                const zO = OO();
                for (let EO = 0; EO < zO; EO++) kO(), yO(OO());
                EO += OO()
              }
            },
            zO = OO();
          for (let nO = 0; nO < zO; nO++) OO(), LO();
          LO()
        }(hO, (yO => {
          if (EO + yO > OO.byteLength) throw new RangeError("past the stream");
          EO += yO
        }), kO);
        const bO = VO < 2 ? LO : hO;
        if (tO === nO) return {
          faces: 0,
          vertices: LO(),
          minor: VO
        };
        if (tO !== dO) return null;
        if (gO === BO) {
          return {
            faces: bO(),
            vertices: bO(),
            minor: VO
          }
        }
        if (gO !== HO) return null;
        kO(), VO < 2 && hO();
        const DO = hO();
        return {
          faces: hO(),
          vertices: DO,
          minor: VO
        }
      } catch {
        return null
      }
    }

    function VO(OO, yO, EO) {
      var kO, LO;
      if (null === (kO = null === (LO = OO.extensionsUsed) || void 0 === LO ? void 0 : LO.includes("KHR_draco_mesh_compression")) || void 0 === kO || !kO) return null;
      for (const wO of null !== (zO = OO.meshes) && void 0 !== zO ? zO : []) {
        var zO;
        for (const kO of wO.primitives) {
          var nO, dO, BO, HO, QO, VO;
          const LO = null === (nO = kO.extensions) || void 0 === nO ? void 0 : nO.KHR_draco_mesh_compression;
          if ("object" !== typeof LO || null === LO) continue;
          const zO = null === (dO = OO.bufferViews) || void 0 === dO ? void 0 : dO[LO.bufferView];
          if (null === yO || void 0 === zO) return tO;
          const wO = null !== (BO = zO.byteOffset) && void 0 !== BO ? BO : 0,
            bO = hO(yO.subarray(wO, wO + zO.byteLength));
          if (null === bO && !EO) continue;
          const DO = null !== (HO = OO.accessors) && void 0 !== HO ? HO : [],
            UO = null === (QO = DO[kO.attributes.POSITION]) || void 0 === QO ? void 0 : QO.count,
            RO = void 0 === kO.indices ? 0 : null === (VO = DO[kO.indices]) || void 0 === VO ? void 0 : VO.count;
          if (null === bO || void 0 === UO || void 0 === RO || 3 * bO.faces !== RO || bO.vertices > UO) return tO;
          if (EO && bO.minor < 2) return gO
        }
      }
      return null
    }
    const tO = "has a Draco stream whose counts don't match its accessors",
      gO = "has a Draco stream too old to decode: export it again";

    function wO(OO) {
      var yO;
      return null !== (yO = OO.name) && void 0 !== yO ? yO : OO.fromFolderName || OO.id
    }

    function bO(OO, yO, EO) {
      return `Texture pack "${OO}": model "${yO}" was not loaded because it ${EO}. The default model is used instead.`
    }

    function DO(OO, yO, EO) {
      let {
        strictDraco: zO = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const nO = {};
      for (const [dO, BO] of Object.entries(yO)) {
        let yO;
        if (BO.startsWith("data:")) try {
          const OO = new Uint8Array((0, LO.s)(BO));
          if (yO = (0, kO.e)(OO), null === yO) {
            const {
              json: EO,
              bin: kO
            } = (0, LO.C)(OO);
            yO = VO(EO, kO, zO)
          }
        } catch {
          yO = "is not a binary glTF 2.0 file"
        } else yO = "loads data from outside the file";
        yO && (nO[dO] = yO, EO && console.warn(bO(OO, dO, yO)))
      }
      return nO
    }

    function UO(OO, yO) {
      const EO = Object.keys(yO);
      if (0 === EO.length) return null;
      if (1 === EO.length) return bO(OO, EO[0], yO[EO[0]]);
      const kO = EO.map((OO => `"${OO}" ${yO[OO]}`)).join("; ");
      return `Texture pack "${OO}": ${EO.length} models were not loaded (${kO}). The default models are used instead.`
    }
  },
  65992: (OO, yO, EO) => {
    EO.d(yO, {
      packAssets: () => DO
    });
    var kO = EO(2799),
      LO = EO(2780),
      zO = EO(38447),
      nO = EO(5749),
      dO = EO(5777);

    function BO(OO, yO, EO, kO) {
      const LO = `${(0,nO.b)(OO,yO)}|sheets${EO}`;
      return kO === dO.c ? LO : `${LO}|layers${kO}`
    }
    var HO = EO(5784),
      QO = EO(5715),
      hO = EO(5706),
      VO = EO(5752);
    var tO = EO(55462);
    const gO = 256;
    let wO = null,
      bO = null;

    function DO(OO) {
      var yO;
      let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dO.c;
      if ((null === (yO = wO) || void 0 === yO ? void 0 : yO.pack) === OO.pack && wO.maxLayerWidth === EO) return wO.assets;
      const DO = (0, tO.c)(OO.pack, (0, tO.f)(OO));
      if (null === DO || !(0, LO.f)(DO)) return Promise.resolve(null);
      const RO = async function(OO, yO, EO) {
        var tO;
        const wO = null !== (tO = OO.textureOverrides) && void 0 !== tO ? tO : {},
          {
            id: DO,
            version: RO
          } = OO.metaData,
          KO = yO && DO !== kO.n.CUSTOM,
          cO = {};
        KO && (bO = cO);
        let FO, fO, GO = KO ? await async function(OO, yO, EO, kO) {
          const LO = BO(OO, yO, EO, dO.c),
            zO = BO(OO, yO, EO, kO),
            HO = await (0, nO.i)((OO => OO === LO || OO === zO));
          return null !== HO && (kO === dO.c || HO.blockAtlasWidth <= kO) ? HO : null
        }(DO, RO, gO, EO): null;
        if (null === GO) {
          const {
            blockMetadata: OO,
            getDefaultTexture: yO,
            textureNameToIndex: zO
          } = await (0, LO.j)(), dO = (0, QO.c)(OO, ((OO, EO) => ({
            url: UO(wO, yO, OO, "block" === EO ? hO.h.BLOCK : hO.h.ITEM)
          }))), HO = await
          function(OO, yO, EO, kO, LO, zO) {
            return (0, VO.b)((nO => nO.WasmTextureWorker.generateRequired(OO, yO, EO, kO, LO, zO)))
          }(OO, zO, dO, DO === kO.b, EO, gO), tO = HO.assets;
          GO = {
            ...tO,
            averageColors: {}
          }, FO = HO.averageColors(), KO && (fO = FO.then((async OO => {
            null !== OO && bO === cO && await
            function(OO, yO, EO, kO, LO) {
              return (0, nO.o)(BO(OO, yO, kO, LO), EO)
            }(DO, RO, {
              ...tO,
              averageColors: OO
            }, gO, HO.layerCap)
          })))
        }
        return function(OO, yO) {
          var EO, kO;
          let LO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((dO = OO.averageColors, 0 === Object.keys(null !== dO && void 0 !== dO ? dO : {}).length ? null : OO.averageColors)),
            nO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var dO;
          const BO = null !== (EO = yO.textureOverrides) && void 0 !== EO ? EO : {},
            QO = null !== (kO = yO.modelOverrides) && void 0 !== kO ? kO : {},
            hO = 0 === Object.keys(QO).length ? {} : (0, zO.refusedPackModels)((0, zO.packDisplayName)(yO.metaData), QO, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: VO,
              rotatedBlockTextures: tO
            } = OO,
            gO = OO => {
              var yO, EO;
              return null !== (yO = null !== (EO = VO[OO]) && void 0 !== EO ? EO : tO[OO]) && void 0 !== yO ? yO : null
            };
          return {
            terrain: {
              atlasSheets: OO.blockAtlasArr,
              texture: gO
            },
            sheetPixels: [...OO.blockAtlasPixels],
            heldUntil: nO,
            sheetLayout: OO.imagesPerAtlas,
            sheetWidth: OO.blockAtlasWidth,
            armourAtlasUrl: OO.armourAtlas,
            texture: OO => {
              var yO, EO;
              return null !== (yO = null !== (EO = gO(OO)) && void 0 !== EO ? EO : (0, HO.g)(BO, OO)) && void 0 !== yO ? yO : null
            },
            model: OO => void 0 === hO[OO] && QO[OO] || null,
            averageColours: LO
          }
        }(GO, OO, FO, fO)
      }(DO, null === OO.gameSource, EO), KO = {
        pack: OO.pack,
        maxLayerWidth: EO,
        assets: RO
      };
      return wO = KO, RO.catch((() => {
        wO === KO && (wO = null)
      })), RO
    }

    function UO(OO, yO, kO, LO) {
      const zO = (0, HO.d)(OO, kO);
      if (zO) return zO;
      try {
        return yO(kO, LO).url
      } catch {
        return EO(5827)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);