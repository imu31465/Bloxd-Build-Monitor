export const id = 59;
export const ids = [59, 279];
export const modules = {
  37634: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => FT,
      e: () => BT,
      i: () => ST,
      k: () => xT,
      m: () => YT,
      o: () => rT,
      q: () => RT,
      t: () => mT,
      u: () => WT,
      v: () => GT,
      y: () => hT
    });
    const dT = 1179937895,
      yT = 1313821514;
    class rT extends Error {
      constructor(TT) {
        super(`GLB refused: it ${TT}`), this.reason = TT, this.name = "GlbRefused"
      }
    }
    class xT extends Error {
      constructor(TT) {
        super(TT), this.name = "GlbError"
      }
    }
    class YT extends xT {
      constructor(TT, wT, NT) {
        super(`fetching ${TT} failed: ${0===wT?NT:`${wT} ${NT}`}`), this.status = wT
      }
    }

    function GT(TT) {
      return Reflect.get(TT, "scene")
    }
    const oT = 5130562,
      VT = "is not a binary glTF 2.0 file";

    function hT(TT) {
      var wT;
      const NT = TT instanceof Uint8Array ? TT : new Uint8Array(TT),
        xT = function(TT) {
          const wT = new DataView(TT.buffer, TT.byteOffset, TT.byteLength);
          if (TT.byteLength < 20 || wT.getUint32(0, !0) !== dT || 2 !== wT.getUint32(4, !0)) return null;
          const NT = Math.min(wT.getUint32(8, !0), TT.byteLength),
            rT = wT.getUint32(12, !0);
          if (wT.getUint32(16, !0) !== yT || 20 + rT > NT) return null;
          let xT;
          try {
            xT = JSON.parse((new TextDecoder).decode(TT.subarray(20, 20 + rT)))
          } catch {
            return null
          }
          return "object" === typeof xT && null !== xT ? {
            json: xT,
            jsonEnd: 20 + rT,
            length: NT
          } : null
        }(NT);
      if (null === xT) throw new rT(VT);
      const YT = xT.json,
        {
          jsonEnd: GT,
          length: hT
        } = xT,
        mT = new DataView(NT.buffer, NT.byteOffset, NT.byteLength);
      let WT = -1,
        BT = 0;
      for (let dT = GT; dT < hT;) {
        if (dT + 8 > hT) throw new rT(VT);
        const TT = mT.getUint32(dT, !0),
          wT = mT.getUint32(dT + 4, !0);
        if (dT + 8 + TT > hT || wT === yT || wT === oT && -1 !== WT) throw new rT(VT);
        wT === oT && (WT = dT + 8, BT = TT), dT += 8 + TT
      }
      let FT = null;
      const RT = null === (wT = YT.buffers) || void 0 === wT ? void 0 : wT[0];
      if (-1 !== WT && RT && void 0 === RT.uri) {
        if (!(RT.byteLength >= 0) || RT.byteLength > BT) throw new rT(VT);
        FT = new Uint8Array(NT.buffer, NT.byteOffset + WT, RT.byteLength)
      }
      return {
        json: YT,
        bin: FT,
        fileBytes: NT.byteLength
      }
    }

    function mT(TT) {
      const wT = TT.slice(TT.indexOf(",") + 1),
        NT = Uint8Array.fromBase64;
      if (NT) return NT(wT).buffer;
      const dT = atob(wT),
        yT = new Uint8Array(dT.length);
      for (let rT = 0; rT < dT.length; rT++) yT[rT] = dT.charCodeAt(rT);
      return yT.buffer
    }
    async function WT(TT) {
      if (TT.startsWith("data:")) return mT(TT);
      const wT = await fetch(TT);
      if (!wT.ok) throw new YT(TT, wT.status, wT.statusText);
      try {
        return await wT.arrayBuffer()
      } catch (NT) {
        if (NT instanceof TypeError) throw new YT(TT, 0, `its download was cut off: ${NT.message}`);
        throw NT
      }
    }
    const BT = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      FT = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      RT = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      ST = [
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
  37620: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      packDisplayName: () => FT,
      packModelMessage: () => RT,
      packModelSummary: () => AT,
      refusedPackModels: () => ST
    });
    var dT = NT(37625),
      yT = NT(37634);
    const rT = "DRACO",
      xT = 0,
      YT = 1,
      GT = 0,
      oT = 1,
      VT = 32768;

    function hT(TT) {
      const wT = new DataView(TT.buffer, TT.byteOffset, TT.byteLength);
      let NT = 0;
      const dT = () => {
          if (NT >= TT.byteLength) throw new RangeError("past the stream");
          return TT[NT++]
        },
        yT = () => {
          if (NT + 4 > TT.byteLength) throw new RangeError("past the stream");
          const dT = wT.getUint32(NT, !0);
          return NT += 4, dT
        },
        hT = () => {
          let TT = 0;
          for (let wT = 0; wT < 35; wT += 7) {
            const NT = dT();
            if (TT += (127 & NT) * 2 ** wT, 0 === (128 & NT)) return TT
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let TT = 0; TT < rT.length; TT++)
          if (dT() !== rT.charCodeAt(TT)) return null;
        const wT = dT(),
          mT = dT(),
          WT = dT(),
          BT = dT(),
          FT = dT() | dT() << 8;
        if (2 !== wT) return null;
        0 !== (FT & VT) && function(TT, wT, NT) {
          const dT = () => {
              wT(NT())
            },
            yT = () => {
              let NT = 1,
                yT = !0;
              for (; NT > 0;) {
                NT--, yT || dT(), yT = !1;
                const rT = TT();
                for (let NT = 0; NT < rT; NT++) dT(), wT(TT());
                NT += TT()
              }
            },
            rT = TT();
          for (let xT = 0; xT < rT; xT++) TT(), yT();
          yT()
        }(hT, (wT => {
          if (NT + wT > TT.byteLength) throw new RangeError("past the stream");
          NT += wT
        }), dT);
        const RT = mT < 2 ? yT : hT;
        if (WT === xT) return {
          faces: 0,
          vertices: yT(),
          minor: mT
        };
        if (WT !== YT) return null;
        if (BT === GT) {
          return {
            faces: RT(),
            vertices: RT(),
            minor: mT
          }
        }
        if (BT !== oT) return null;
        dT(), mT < 2 && hT();
        const ST = hT();
        return {
          faces: hT(),
          vertices: ST,
          minor: mT
        }
      } catch {
        return null
      }
    }

    function mT(TT, wT, NT) {
      var dT, yT;
      if (null === (dT = null === (yT = TT.extensionsUsed) || void 0 === yT ? void 0 : yT.includes("KHR_draco_mesh_compression")) || void 0 === dT || !dT) return null;
      for (const FT of null !== (rT = TT.meshes) && void 0 !== rT ? rT : []) {
        var rT;
        for (const dT of FT.primitives) {
          var xT, YT, GT, oT, VT, mT;
          const yT = null === (xT = dT.extensions) || void 0 === xT ? void 0 : xT.KHR_draco_mesh_compression;
          if ("object" !== typeof yT || null === yT) continue;
          const rT = null === (YT = TT.bufferViews) || void 0 === YT ? void 0 : YT[yT.bufferView];
          if (null === wT || void 0 === rT) return WT;
          const FT = null !== (GT = rT.byteOffset) && void 0 !== GT ? GT : 0,
            RT = hT(wT.subarray(FT, FT + rT.byteLength));
          if (null === RT && !NT) continue;
          const ST = null !== (oT = TT.accessors) && void 0 !== oT ? oT : [],
            AT = null === (VT = ST[dT.attributes.POSITION]) || void 0 === VT ? void 0 : VT.count,
            DT = void 0 === dT.indices ? 0 : null === (mT = ST[dT.indices]) || void 0 === mT ? void 0 : mT.count;
          if (null === RT || void 0 === AT || void 0 === DT || 3 * RT.faces !== DT || RT.vertices > AT) return WT;
          if (NT && RT.minor < 2) return BT
        }
      }
      return null
    }
    const WT = "has a Draco stream whose counts don't match its accessors",
      BT = "has a Draco stream too old to decode: export it again";

    function FT(TT) {
      var wT;
      return null !== (wT = TT.name) && void 0 !== wT ? wT : TT.fromFolderName || TT.id
    }

    function RT(TT, wT, NT) {
      return `Texture pack "${TT}": model "${wT}" was not loaded because it ${NT}. The default model is used instead.`
    }

    function ST(TT, wT, NT) {
      let {
        strictDraco: rT = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const xT = {};
      for (const [YT, GT] of Object.entries(wT)) {
        let wT;
        if (GT.startsWith("data:")) try {
          const TT = new Uint8Array((0, yT.t)(GT));
          if (wT = (0, dT.b)(TT), null === wT) {
            const {
              json: NT,
              bin: dT
            } = (0, yT.y)(TT);
            wT = mT(NT, dT, rT)
          }
        } catch {
          wT = "is not a binary glTF 2.0 file"
        } else wT = "loads data from outside the file";
        wT && (xT[YT] = wT, NT && console.warn(RT(TT, YT, wT)))
      }
      return xT
    }

    function AT(TT, wT) {
      const NT = Object.keys(wT);
      if (0 === NT.length) return null;
      if (1 === NT.length) return RT(TT, NT[0], wT[NT[0]]);
      const dT = NT.map((TT => `"${TT}" ${wT[TT]}`)).join("; ");
      return `Texture pack "${TT}": ${NT.length} models were not loaded (${dT}). The default models are used instead.`
    }
  },
  64965: (TT, wT, NT) => {
    NT.d(wT, {
      packAssets: () => ST
    });
    var dT = NT(2859),
      yT = NT(2840),
      rT = NT(37620),
      xT = NT(5761),
      YT = NT(5785);

    function GT(TT, wT, NT, dT) {
      const yT = `${(0,xT.e)(TT,wT)}|sheets${NT}`;
      return dT === YT.e ? yT : `${yT}|layers${dT}`
    }
    var oT = NT(5794),
      VT = NT(5730),
      hT = NT(5713),
      mT = NT(5765);
    var WT = NT(54399);
    const BT = 256;
    let FT = null,
      RT = null;

    function ST(TT) {
      var wT;
      let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YT.e;
      if ((null === (wT = FT) || void 0 === wT ? void 0 : wT.pack) === TT.pack && FT.maxLayerWidth === NT) return FT.assets;
      const ST = (0, WT.e)(TT.pack, (0, WT.h)(TT));
      if (null === ST || !(0, yT.f)(ST)) return Promise.resolve(null);
      const DT = async function(TT, wT, NT) {
        var WT;
        const FT = null !== (WT = TT.textureOverrides) && void 0 !== WT ? WT : {},
          {
            id: ST,
            version: DT
          } = TT.metaData,
          MT = wT && ST !== dT.m.CUSTOM,
          uT = {};
        MT && (RT = uT);
        let fT, kT, XT = MT ? await async function(TT, wT, NT, dT) {
          const yT = GT(TT, wT, NT, YT.e),
            rT = GT(TT, wT, NT, dT),
            oT = await (0, xT.h)((TT => TT === yT || TT === rT));
          return null !== oT && (dT === YT.e || oT.blockAtlasWidth <= dT) ? oT : null
        }(ST, DT, BT, NT): null;
        if (null === XT) {
          const {
            blockMetadata: TT,
            getDefaultTexture: wT,
            textureNameToIndex: rT
          } = await (0, yT.i)(), YT = (0, VT.d)(TT, ((TT, NT) => ({
            url: AT(FT, wT, TT, "block" === NT ? hT.f.BLOCK : hT.f.ITEM)
          }))), oT = await
          function(TT, wT, NT, dT, yT, rT) {
            return (0, mT.d)((xT => xT.WasmTextureWorker.generateRequired(TT, wT, NT, dT, yT, rT)))
          }(TT, rT, YT, ST === dT.d, NT, BT), WT = oT.assets;
          XT = {
            ...WT,
            averageColors: {}
          }, fT = oT.averageColors(), MT && (kT = fT.then((async TT => {
            null !== TT && RT === uT && await
            function(TT, wT, NT, dT, yT) {
              return (0, xT.k)(GT(TT, wT, dT, yT), NT)
            }(ST, DT, {
              ...WT,
              averageColors: TT
            }, BT, oT.layerCap)
          })))
        }
        return function(TT, wT) {
          var NT, dT;
          let yT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((YT = TT.averageColors, 0 === Object.keys(null !== YT && void 0 !== YT ? YT : {}).length ? null : TT.averageColors)),
            xT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var YT;
          const GT = null !== (NT = wT.textureOverrides) && void 0 !== NT ? NT : {},
            VT = null !== (dT = wT.modelOverrides) && void 0 !== dT ? dT : {},
            hT = 0 === Object.keys(VT).length ? {} : (0, rT.refusedPackModels)((0, rT.packDisplayName)(wT.metaData), VT, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: mT,
              rotatedBlockTextures: WT
            } = TT,
            BT = TT => {
              var wT, NT;
              return null !== (wT = null !== (NT = mT[TT]) && void 0 !== NT ? NT : WT[TT]) && void 0 !== wT ? wT : null
            };
          return {
            terrain: {
              atlasSheets: TT.blockAtlasArr,
              texture: BT
            },
            sheetPixels: [...TT.blockAtlasPixels],
            heldUntil: xT,
            sheetLayout: TT.imagesPerAtlas,
            sheetWidth: TT.blockAtlasWidth,
            armourAtlasUrl: TT.armourAtlas,
            texture: TT => {
              var wT, NT;
              return null !== (wT = null !== (NT = BT(TT)) && void 0 !== NT ? NT : (0, oT.g)(GT, TT)) && void 0 !== wT ? wT : null
            },
            model: TT => void 0 === hT[TT] && VT[TT] || null,
            averageColours: yT
          }
        }(XT, TT, fT, kT)
      }(ST, null === TT.gameSource, NT), MT = {
        pack: TT.pack,
        maxLayerWidth: NT,
        assets: DT
      };
      return FT = MT, DT.catch((() => {
        FT === MT && (FT = null)
      })), DT
    }

    function AT(TT, wT, dT, yT) {
      const rT = (0, oT.c)(TT, dT);
      if (rT) return rT;
      try {
        return wT(dT, yT).url
      } catch {
        return NT(5849)
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);