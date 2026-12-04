export const id = 58;
export const ids = [58, 257];
export const modules = {
  36675: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      packDisplayName: () => zF,
      packModelMessage: () => BF,
      packModelSummary: () => SF,
      refusedPackModels: () => JF
    });
    var KF = IF(36680),
      sF = IF(36687);
    const AF = "DRACO",
      uF = 0,
      iF = 1,
      bF = 0,
      oF = 1,
      rF = 32768;

    function GF(FF) {
      const cF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
      let IF = 0;
      const KF = () => {
          if (IF >= FF.byteLength) throw new RangeError("past the stream");
          return FF[IF++]
        },
        sF = () => {
          if (IF + 4 > FF.byteLength) throw new RangeError("past the stream");
          const KF = cF.getUint32(IF, !0);
          return IF += 4, KF
        },
        GF = () => {
          let FF = 0;
          for (let cF = 0; cF < 35; cF += 7) {
            const IF = KF();
            if (FF += (127 & IF) * 2 ** cF, 0 === (128 & IF)) return FF
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let FF = 0; FF < AF.length; FF++)
          if (KF() !== AF.charCodeAt(FF)) return null;
        const cF = KF(),
          kF = KF(),
          QF = KF(),
          YF = KF(),
          zF = KF() | KF() << 8;
        if (2 !== cF) return null;
        0 !== (zF & rF) && function(FF, cF, IF) {
          const KF = () => {
              cF(IF())
            },
            sF = () => {
              let IF = 1,
                sF = !0;
              for (; IF > 0;) {
                IF--, sF || KF(), sF = !1;
                const AF = FF();
                for (let IF = 0; IF < AF; IF++) KF(), cF(FF());
                IF += FF()
              }
            },
            AF = FF();
          for (let uF = 0; uF < AF; uF++) FF(), sF();
          sF()
        }(GF, (cF => {
          if (IF + cF > FF.byteLength) throw new RangeError("past the stream");
          IF += cF
        }), KF);
        const BF = kF < 2 ? sF : GF;
        if (QF === uF) return {
          faces: 0,
          vertices: sF(),
          minor: kF
        };
        if (QF !== iF) return null;
        if (YF === bF) {
          return {
            faces: BF(),
            vertices: BF(),
            minor: kF
          }
        }
        if (YF !== oF) return null;
        KF(), kF < 2 && GF();
        const JF = GF();
        return {
          faces: GF(),
          vertices: JF,
          minor: kF
        }
      } catch {
        return null
      }
    }

    function kF(FF, cF, IF) {
      var KF, sF;
      if (null === (KF = null === (sF = FF.extensionsUsed) || void 0 === sF ? void 0 : sF.includes("KHR_draco_mesh_compression")) || void 0 === KF || !KF) return null;
      for (const zF of null !== (AF = FF.meshes) && void 0 !== AF ? AF : []) {
        var AF;
        for (const KF of zF.primitives) {
          var uF, iF, bF, oF, rF, kF;
          const sF = null === (uF = KF.extensions) || void 0 === uF ? void 0 : uF.KHR_draco_mesh_compression;
          if ("object" !== typeof sF || null === sF) continue;
          const AF = null === (iF = FF.bufferViews) || void 0 === iF ? void 0 : iF[sF.bufferView];
          if (null === cF || void 0 === AF) return QF;
          const zF = null !== (bF = AF.byteOffset) && void 0 !== bF ? bF : 0,
            BF = GF(cF.subarray(zF, zF + AF.byteLength));
          if (null === BF && !IF) continue;
          const JF = null !== (oF = FF.accessors) && void 0 !== oF ? oF : [],
            SF = null === (rF = JF[KF.attributes.POSITION]) || void 0 === rF ? void 0 : rF.count,
            VF = void 0 === KF.indices ? 0 : null === (kF = JF[KF.indices]) || void 0 === kF ? void 0 : kF.count;
          if (null === BF || void 0 === SF || void 0 === VF || 3 * BF.faces !== VF || BF.vertices > SF) return QF;
          if (IF && BF.minor < 2) return YF
        }
      }
      return null
    }
    const QF = "has a Draco stream whose counts don't match its accessors",
      YF = "has a Draco stream too old to decode: export it again";

    function zF(FF) {
      var cF;
      return null !== (cF = FF.name) && void 0 !== cF ? cF : FF.fromFolderName || FF.id
    }

    function BF(FF, cF, IF) {
      return `Texture pack "${FF}": model "${cF}" was not loaded because it ${IF}. The default model is used instead.`
    }

    function JF(FF, cF, IF) {
      let {
        strictDraco: AF = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const uF = {};
      for (const [iF, bF] of Object.entries(cF)) {
        let cF;
        if (bF.startsWith("data:")) try {
          const FF = new Uint8Array((0, sF.p)(bF));
          if (cF = (0, KF.e)(FF), null === cF) {
            const {
              json: IF,
              bin: KF
            } = (0, sF.v)(FF);
            cF = kF(IF, KF, AF)
          }
        } catch {
          cF = "is not a binary glTF 2.0 file"
        } else cF = "loads data from outside the file";
        cF && (uF[iF] = cF, IF && console.warn(BF(FF, iF, cF)))
      }
      return uF
    }

    function SF(FF, cF) {
      const IF = Object.keys(cF);
      if (0 === IF.length) return null;
      if (1 === IF.length) return BF(FF, IF[0], cF[IF[0]]);
      const KF = IF.map((FF => `"${FF}" ${cF[FF]}`)).join("; ");
      return `Texture pack "${FF}": ${IF.length} models were not loaded (${KF}). The default models are used instead.`
    }
  },
  67283: (FF, cF, IF) => {
    IF.d(cF, {
      packAssets: () => JF
    });
    var KF = IF(2639),
      sF = IF(2623),
      AF = IF(36675),
      uF = IF(5025),
      iF = IF(5045);

    function bF(FF, cF, IF, KF) {
      const sF = `${(0,uF.c)(FF,cF)}|sheets${IF}`;
      return KF === iF.e ? sF : `${sF}|layers${KF}`
    }
    var oF = IF(5047),
      rF = IF(4994),
      GF = IF(4986),
      kF = IF(5027);
    var QF = IF(57449);
    const YF = 256;
    let zF = null,
      BF = null;

    function JF(FF) {
      var cF;
      let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iF.e;
      if ((null === (cF = zF) || void 0 === cF ? void 0 : cF.pack) === FF.pack && zF.maxLayerWidth === IF) return zF.assets;
      const JF = (0, QF.e)(FF.pack, (0, QF.k)(FF));
      if (null === JF || !(0, sF.c)(JF)) return Promise.resolve(null);
      const VF = async function(FF, cF, IF) {
        var QF;
        const zF = null !== (QF = FF.textureOverrides) && void 0 !== QF ? QF : {},
          {
            id: JF,
            version: VF
          } = FF.metaData,
          tF = cF && JF !== KF.o.CUSTOM,
          RF = {};
        tF && (BF = RF);
        let pF, fF, MF = tF ? await async function(FF, cF, IF, KF) {
          const sF = bF(FF, cF, IF, iF.e),
            AF = bF(FF, cF, IF, KF),
            oF = await (0, uF.j)((FF => FF === sF || FF === AF));
          return null !== oF && (KF === iF.e || oF.blockAtlasWidth <= KF) ? oF : null
        }(JF, VF, YF, IF): null;
        if (null === MF) {
          const {
            blockMetadata: FF,
            getDefaultTexture: cF,
            textureNameToIndex: AF
          } = await (0, sF.h)(), iF = (0, rF.d)(FF, ((FF, IF) => ({
            url: SF(zF, cF, FF, "block" === IF ? GF.h.BLOCK : GF.h.ITEM)
          }))), oF = await
          function(FF, cF, IF, KF, sF, AF) {
            return (0, kF.e)((uF => uF.WasmTextureWorker.generateRequired(FF, cF, IF, KF, sF, AF)))
          }(FF, AF, iF, JF === KF.d, IF, YF), QF = oF.assets;
          MF = {
            ...QF,
            averageColors: {}
          }, pF = oF.averageColors(), tF && (fF = pF.then((async FF => {
            null !== FF && BF === RF && await
            function(FF, cF, IF, KF, sF) {
              return (0, uF.n)(bF(FF, cF, KF, sF), IF)
            }(JF, VF, {
              ...QF,
              averageColors: FF
            }, YF, oF.layerCap)
          })))
        }
        return function(FF, cF) {
          var IF, KF;
          let sF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((iF = FF.averageColors, 0 === Object.keys(null !== iF && void 0 !== iF ? iF : {}).length ? null : FF.averageColors)),
            uF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var iF;
          const bF = null !== (IF = cF.textureOverrides) && void 0 !== IF ? IF : {},
            rF = null !== (KF = cF.modelOverrides) && void 0 !== KF ? KF : {},
            GF = 0 === Object.keys(rF).length ? {} : (0, AF.refusedPackModels)((0, AF.packDisplayName)(cF.metaData), rF, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: kF,
              rotatedBlockTextures: QF
            } = FF,
            YF = FF => {
              var cF, IF;
              return null !== (cF = null !== (IF = kF[FF]) && void 0 !== IF ? IF : QF[FF]) && void 0 !== cF ? cF : null
            };
          return {
            terrain: {
              atlasSheets: FF.blockAtlasArr,
              texture: YF
            },
            sheetPixels: [...FF.blockAtlasPixels],
            heldUntil: uF,
            sheetLayout: FF.imagesPerAtlas,
            sheetWidth: FF.blockAtlasWidth,
            armourAtlasUrl: FF.armourAtlas,
            texture: FF => {
              var cF, IF;
              return null !== (cF = null !== (IF = YF(FF)) && void 0 !== IF ? IF : (0, oF.b)(bF, FF)) && void 0 !== cF ? cF : null
            },
            model: FF => void 0 === GF[FF] && rF[FF] || null,
            averageColours: sF
          }
        }(MF, FF, pF, fF)
      }(JF, null === FF.gameSource, IF), tF = {
        pack: FF.pack,
        maxLayerWidth: IF,
        assets: VF
      };
      return zF = tF, VF.catch((() => {
        zF === tF && (zF = null)
      })), VF
    }

    function SF(FF, cF, KF, sF) {
      const AF = (0, oF.b)(FF, KF);
      if (AF) return AF;
      try {
        return cF(KF, sF).url
      } catch {
        return IF(5088)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);