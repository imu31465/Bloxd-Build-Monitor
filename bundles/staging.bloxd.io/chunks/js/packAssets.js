export const id = 58;
export const ids = [58, 266];
export const modules = {
  37635: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => jN,
      i: () => BN,
      j: () => hN,
      l: () => uN,
      p: () => KN,
      s: () => VN,
      v: () => TN,
      y: () => dN,
      B: () => LN,
      C: () => HN,
      E: () => rN
    });
    const tN = 1179937895,
      ON = 1313821514;
    class VN extends Error {
      constructor(NN) {
        super(`GLB refused: it ${NN}`), this.reason = NN, this.name = "GlbRefused"
      }
    }
    class uN extends Error {
      constructor(NN) {
        super(NN), this.name = "GlbError"
      }
    }
    class KN extends uN {
      constructor(NN, nN, eN) {
        super(`fetching ${NN} failed: ${0===nN?eN:`${nN} ${eN}`}`), this.status = nN
      }
    }

    function HN(NN) {
      return Reflect.get(NN, "scene")
    }
    const FN = 5130562,
      fN = "is not a binary glTF 2.0 file";

    function rN(NN) {
      var nN;
      const eN = NN instanceof Uint8Array ? NN : new Uint8Array(NN),
        uN = function(NN) {
          const nN = new DataView(NN.buffer, NN.byteOffset, NN.byteLength);
          if (NN.byteLength < 20 || nN.getUint32(0, !0) !== tN || 2 !== nN.getUint32(4, !0)) return null;
          const eN = Math.min(nN.getUint32(8, !0), NN.byteLength),
            VN = nN.getUint32(12, !0);
          if (nN.getUint32(16, !0) !== ON || 20 + VN > eN) return null;
          let uN;
          try {
            uN = JSON.parse((new TextDecoder).decode(NN.subarray(20, 20 + VN)))
          } catch {
            return null
          }
          return "object" === typeof uN && null !== uN ? {
            json: uN,
            jsonEnd: 20 + VN,
            length: eN
          } : null
        }(eN);
      if (null === uN) throw new VN(fN);
      const KN = uN.json,
        {
          jsonEnd: HN,
          length: rN
        } = uN,
        dN = new DataView(eN.buffer, eN.byteOffset, eN.byteLength);
      let LN = -1,
        BN = 0;
      for (let tN = HN; tN < rN;) {
        if (tN + 8 > rN) throw new VN(fN);
        const NN = dN.getUint32(tN, !0),
          nN = dN.getUint32(tN + 4, !0);
        if (tN + 8 + NN > rN || nN === ON || nN === FN && -1 !== LN) throw new VN(fN);
        nN === FN && (LN = tN + 8, BN = NN), tN += 8 + NN
      }
      let jN = null;
      const TN = null === (nN = KN.buffers) || void 0 === nN ? void 0 : nN[0];
      if (-1 !== LN && TN && void 0 === TN.uri) {
        if (!(TN.byteLength >= 0) || TN.byteLength > BN) throw new VN(fN);
        jN = new Uint8Array(eN.buffer, eN.byteOffset + LN, TN.byteLength)
      }
      return {
        json: KN,
        bin: jN,
        fileBytes: eN.byteLength
      }
    }

    function dN(NN) {
      const nN = NN.slice(NN.indexOf(",") + 1),
        eN = Uint8Array.fromBase64;
      if (eN) return eN(nN).buffer;
      const tN = atob(nN),
        ON = new Uint8Array(tN.length);
      for (let VN = 0; VN < tN.length; VN++) ON[VN] = tN.charCodeAt(VN);
      return ON.buffer
    }
    async function LN(NN) {
      if (NN.startsWith("data:")) return dN(NN);
      const nN = await fetch(NN);
      if (!nN.ok) throw new KN(NN, nN.status, nN.statusText);
      try {
        return await nN.arrayBuffer()
      } catch (eN) {
        if (eN instanceof TypeError) throw new KN(NN, 0, `its download was cut off: ${eN.message}`);
        throw eN
      }
    }
    const BN = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      jN = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      TN = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      hN = [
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
  37629: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      packDisplayName: () => jN,
      packModelMessage: () => TN,
      packModelSummary: () => RN,
      refusedPackModels: () => hN
    });
    var tN = eN(37632),
      ON = eN(37635);
    const VN = "DRACO",
      uN = 0,
      KN = 1,
      HN = 0,
      FN = 1,
      fN = 32768;

    function rN(NN) {
      const nN = new DataView(NN.buffer, NN.byteOffset, NN.byteLength);
      let eN = 0;
      const tN = () => {
          if (eN >= NN.byteLength) throw new RangeError("past the stream");
          return NN[eN++]
        },
        ON = () => {
          if (eN + 4 > NN.byteLength) throw new RangeError("past the stream");
          const tN = nN.getUint32(eN, !0);
          return eN += 4, tN
        },
        rN = () => {
          let NN = 0;
          for (let nN = 0; nN < 35; nN += 7) {
            const eN = tN();
            if (NN += (127 & eN) * 2 ** nN, 0 === (128 & eN)) return NN
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let NN = 0; NN < VN.length; NN++)
          if (tN() !== VN.charCodeAt(NN)) return null;
        const nN = tN(),
          dN = tN(),
          LN = tN(),
          BN = tN(),
          jN = tN() | tN() << 8;
        if (2 !== nN) return null;
        0 !== (jN & fN) && function(NN, nN, eN) {
          const tN = () => {
              nN(eN())
            },
            ON = () => {
              let eN = 1,
                ON = !0;
              for (; eN > 0;) {
                eN--, ON || tN(), ON = !1;
                const VN = NN();
                for (let eN = 0; eN < VN; eN++) tN(), nN(NN());
                eN += NN()
              }
            },
            VN = NN();
          for (let uN = 0; uN < VN; uN++) NN(), ON();
          ON()
        }(rN, (nN => {
          if (eN + nN > NN.byteLength) throw new RangeError("past the stream");
          eN += nN
        }), tN);
        const TN = dN < 2 ? ON : rN;
        if (LN === uN) return {
          faces: 0,
          vertices: ON(),
          minor: dN
        };
        if (LN !== KN) return null;
        if (BN === HN) {
          return {
            faces: TN(),
            vertices: TN(),
            minor: dN
          }
        }
        if (BN !== FN) return null;
        tN(), dN < 2 && rN();
        const hN = rN();
        return {
          faces: rN(),
          vertices: hN,
          minor: dN
        }
      } catch {
        return null
      }
    }

    function dN(NN, nN, eN) {
      var tN, ON;
      if (null === (tN = null === (ON = NN.extensionsUsed) || void 0 === ON ? void 0 : ON.includes("KHR_draco_mesh_compression")) || void 0 === tN || !tN) return null;
      for (const jN of null !== (VN = NN.meshes) && void 0 !== VN ? VN : []) {
        var VN;
        for (const tN of jN.primitives) {
          var uN, KN, HN, FN, fN, dN;
          const ON = null === (uN = tN.extensions) || void 0 === uN ? void 0 : uN.KHR_draco_mesh_compression;
          if ("object" !== typeof ON || null === ON) continue;
          const VN = null === (KN = NN.bufferViews) || void 0 === KN ? void 0 : KN[ON.bufferView];
          if (null === nN || void 0 === VN) return LN;
          const jN = null !== (HN = VN.byteOffset) && void 0 !== HN ? HN : 0,
            TN = rN(nN.subarray(jN, jN + VN.byteLength));
          if (null === TN && !eN) continue;
          const hN = null !== (FN = NN.accessors) && void 0 !== FN ? FN : [],
            RN = null === (fN = hN[tN.attributes.POSITION]) || void 0 === fN ? void 0 : fN.count,
            XN = void 0 === tN.indices ? 0 : null === (dN = hN[tN.indices]) || void 0 === dN ? void 0 : dN.count;
          if (null === TN || void 0 === RN || void 0 === XN || 3 * TN.faces !== XN || TN.vertices > RN) return LN;
          if (eN && TN.minor < 2) return BN
        }
      }
      return null
    }
    const LN = "has a Draco stream whose counts don't match its accessors",
      BN = "has a Draco stream too old to decode: export it again";

    function jN(NN) {
      var nN;
      return null !== (nN = NN.name) && void 0 !== nN ? nN : NN.fromFolderName || NN.id
    }

    function TN(NN, nN, eN) {
      return `Texture pack "${NN}": model "${nN}" was not loaded because it ${eN}. The default model is used instead.`
    }

    function hN(NN, nN, eN) {
      let {
        strictDraco: VN = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const uN = {};
      for (const [KN, HN] of Object.entries(nN)) {
        let nN;
        if (HN.startsWith("data:")) try {
          const NN = new Uint8Array((0, ON.y)(HN));
          if (nN = (0, tN.c)(NN), null === nN) {
            const {
              json: eN,
              bin: tN
            } = (0, ON.E)(NN);
            nN = dN(eN, tN, VN)
          }
        } catch {
          nN = "is not a binary glTF 2.0 file"
        } else nN = "loads data from outside the file";
        nN && (uN[KN] = nN, eN && console.warn(TN(NN, KN, nN)))
      }
      return uN
    }

    function RN(NN, nN) {
      const eN = Object.keys(nN);
      if (0 === eN.length) return null;
      if (1 === eN.length) return TN(NN, eN[0], nN[eN[0]]);
      const tN = eN.map((NN => `"${NN}" ${nN[NN]}`)).join("; ");
      return `Texture pack "${NN}": ${eN.length} models were not loaded (${tN}). The default models are used instead.`
    }
  },
  68753: (NN, nN, eN) => {
    eN.d(nN, {
      packAssets: () => hN
    });
    var tN = eN(2788),
      ON = eN(2768),
      VN = eN(37629),
      uN = eN(5680),
      KN = eN(5712);

    function HN(NN, nN, eN, tN) {
      const ON = `${(0,uN.d)(NN,nN)}|sheets${eN}`;
      return tN === KN.b ? ON : `${ON}|layers${tN}`
    }
    var FN = eN(5718),
      fN = eN(5652),
      rN = eN(5645),
      dN = eN(5688);
    var LN = eN(58835);
    const BN = 256;
    let jN = null,
      TN = null;

    function hN(NN) {
      var nN;
      let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KN.b;
      if ((null === (nN = jN) || void 0 === nN ? void 0 : nN.pack) === NN.pack && jN.maxLayerWidth === eN) return jN.assets;
      const hN = (0, LN.e)(NN.pack, (0, LN.l)(NN));
      if (null === hN || !(0, ON.e)(hN)) return Promise.resolve(null);
      const XN = async function(NN, nN, eN) {
        var LN;
        const jN = null !== (LN = NN.textureOverrides) && void 0 !== LN ? LN : {},
          {
            id: hN,
            version: XN
          } = NN.metaData,
          YN = nN && hN !== tN.s.CUSTOM,
          gN = {};
        YN && (TN = gN);
        let JN, iN, wN = YN ? await async function(NN, nN, eN, tN) {
          const ON = HN(NN, nN, eN, KN.b),
            VN = HN(NN, nN, eN, tN),
            FN = await (0, uN.g)((NN => NN === ON || NN === VN));
          return null !== FN && (tN === KN.b || FN.blockAtlasWidth <= tN) ? FN : null
        }(hN, XN, BN, eN): null;
        if (null === wN) {
          const {
            blockMetadata: NN,
            getDefaultTexture: nN,
            textureNameToIndex: VN
          } = await (0, ON.i)(), KN = (0, fN.d)(NN, ((NN, eN) => ({
            url: RN(jN, nN, NN, "block" === eN ? rN.d.BLOCK : rN.d.ITEM)
          }))), FN = await
          function(NN, nN, eN, tN, ON, VN) {
            return (0, dN.b)((uN => uN.WasmTextureWorker.generateRequired(NN, nN, eN, tN, ON, VN)))
          }(NN, VN, KN, hN === tN.d, eN, BN), LN = FN.assets;
          wN = {
            ...LN,
            averageColors: {}
          }, JN = FN.averageColors(), YN && (iN = JN.then((async NN => {
            null !== NN && TN === gN && await
            function(NN, nN, eN, tN, ON) {
              return (0, uN.n)(HN(NN, nN, tN, ON), eN)
            }(hN, XN, {
              ...LN,
              averageColors: NN
            }, BN, FN.layerCap)
          })))
        }
        return function(NN, nN) {
          var eN, tN;
          let ON = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((KN = NN.averageColors, 0 === Object.keys(null !== KN && void 0 !== KN ? KN : {}).length ? null : NN.averageColors)),
            uN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var KN;
          const HN = null !== (eN = nN.textureOverrides) && void 0 !== eN ? eN : {},
            fN = null !== (tN = nN.modelOverrides) && void 0 !== tN ? tN : {},
            rN = 0 === Object.keys(fN).length ? {} : (0, VN.refusedPackModels)((0, VN.packDisplayName)(nN.metaData), fN, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: dN,
              rotatedBlockTextures: LN
            } = NN,
            BN = NN => {
              var nN, eN;
              return null !== (nN = null !== (eN = dN[NN]) && void 0 !== eN ? eN : LN[NN]) && void 0 !== nN ? nN : null
            };
          return {
            terrain: {
              atlasSheets: NN.blockAtlasArr,
              texture: BN
            },
            sheetPixels: [...NN.blockAtlasPixels],
            heldUntil: uN,
            sheetLayout: NN.imagesPerAtlas,
            sheetWidth: NN.blockAtlasWidth,
            armourAtlasUrl: NN.armourAtlas,
            texture: NN => {
              var nN, eN;
              return null !== (nN = null !== (eN = BN(NN)) && void 0 !== eN ? eN : (0, FN.c)(HN, NN)) && void 0 !== nN ? nN : null
            },
            model: NN => void 0 === rN[NN] && fN[NN] || null,
            averageColours: ON
          }
        }(wN, NN, JN, iN)
      }(hN, null === NN.gameSource, eN), YN = {
        pack: NN.pack,
        maxLayerWidth: eN,
        assets: XN
      };
      return jN = YN, XN.catch((() => {
        jN === YN && (jN = null)
      })), XN
    }

    function RN(NN, nN, tN, ON) {
      const VN = (0, FN.c)(NN, tN);
      if (VN) return VN;
      try {
        return nN(tN, ON).url
      } catch {
        return eN(5779)
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);