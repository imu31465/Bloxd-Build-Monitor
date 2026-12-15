export const id = 62;
export const ids = [62, 299];
export const modules = {
  39107: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => hD,
      e: () => yD,
      i: () => GD,
      k: () => xD,
      m: () => dD,
      n: () => UD,
      q: () => rD,
      s: () => tD,
      u: () => eD,
      w: () => uD,
      y: () => jD
    });
    const kD = 1179937895,
      sD = 1313821514;
    class UD extends Error {
      constructor(DD) {
        super(`GLB refused: it ${DD}`), this.reason = DD, this.name = "GlbRefused"
      }
    }
    class xD extends Error {
      constructor(DD) {
        super(DD), this.name = "GlbError"
      }
    }
    class dD extends xD {
      constructor(DD, JD, FD) {
        super(`fetching ${DD} failed: ${0===JD?FD:`${JD} ${FD}`}`), this.status = JD
      }
    }

    function uD(DD) {
      return Reflect.get(DD, "scene")
    }
    const pD = 5130562,
      zD = "is not a binary glTF 2.0 file";

    function jD(DD) {
      var JD;
      const FD = DD instanceof Uint8Array ? DD : new Uint8Array(DD),
        xD = function(DD) {
          const JD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
          if (DD.byteLength < 20 || JD.getUint32(0, !0) !== kD || 2 !== JD.getUint32(4, !0)) return null;
          const FD = Math.min(JD.getUint32(8, !0), DD.byteLength),
            UD = JD.getUint32(12, !0);
          if (JD.getUint32(16, !0) !== sD || 20 + UD > FD) return null;
          let xD;
          try {
            xD = JSON.parse((new TextDecoder).decode(DD.subarray(20, 20 + UD)))
          } catch {
            return null
          }
          return "object" === typeof xD && null !== xD ? {
            json: xD,
            jsonEnd: 20 + UD,
            length: FD
          } : null
        }(FD);
      if (null === xD) throw new UD(zD);
      const dD = xD.json,
        {
          jsonEnd: uD,
          length: jD
        } = xD,
        tD = new DataView(FD.buffer, FD.byteOffset, FD.byteLength);
      let eD = -1,
        yD = 0;
      for (let kD = uD; kD < jD;) {
        if (kD + 8 > jD) throw new UD(zD);
        const DD = tD.getUint32(kD, !0),
          JD = tD.getUint32(kD + 4, !0);
        if (kD + 8 + DD > jD || JD === sD || JD === pD && -1 !== eD) throw new UD(zD);
        JD === pD && (eD = kD + 8, yD = DD), kD += 8 + DD
      }
      let hD = null;
      const rD = null === (JD = dD.buffers) || void 0 === JD ? void 0 : JD[0];
      if (-1 !== eD && rD && void 0 === rD.uri) {
        if (!(rD.byteLength >= 0) || rD.byteLength > yD) throw new UD(zD);
        hD = new Uint8Array(FD.buffer, FD.byteOffset + eD, rD.byteLength)
      }
      return {
        json: dD,
        bin: hD,
        fileBytes: FD.byteLength
      }
    }

    function tD(DD) {
      const JD = DD.slice(DD.indexOf(",") + 1),
        FD = Uint8Array.fromBase64;
      if (FD) return FD(JD).buffer;
      const kD = atob(JD),
        sD = new Uint8Array(kD.length);
      for (let UD = 0; UD < kD.length; UD++) sD[UD] = kD.charCodeAt(UD);
      return sD.buffer
    }
    async function eD(DD) {
      if (DD.startsWith("data:")) return tD(DD);
      const JD = await fetch(DD);
      if (!JD.ok) throw new dD(DD, JD.status, JD.statusText);
      try {
        return await JD.arrayBuffer()
      } catch (FD) {
        if (FD instanceof TypeError) throw new dD(DD, 0, `its download was cut off: ${FD.message}`);
        throw FD
      }
    }
    const yD = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      hD = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      rD = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      GD = [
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
  39096: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      packDisplayName: () => hD,
      packModelMessage: () => rD,
      packModelSummary: () => BD,
      refusedPackModels: () => GD
    });
    var kD = FD(39102),
      sD = FD(39107);
    const UD = "DRACO",
      xD = 0,
      dD = 1,
      uD = 0,
      pD = 1,
      zD = 32768;

    function jD(DD) {
      const JD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
      let FD = 0;
      const kD = () => {
          if (FD >= DD.byteLength) throw new RangeError("past the stream");
          return DD[FD++]
        },
        sD = () => {
          if (FD + 4 > DD.byteLength) throw new RangeError("past the stream");
          const kD = JD.getUint32(FD, !0);
          return FD += 4, kD
        },
        jD = () => {
          let DD = 0;
          for (let JD = 0; JD < 35; JD += 7) {
            const FD = kD();
            if (DD += (127 & FD) * 2 ** JD, 0 === (128 & FD)) return DD
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let DD = 0; DD < UD.length; DD++)
          if (kD() !== UD.charCodeAt(DD)) return null;
        const JD = kD(),
          tD = kD(),
          eD = kD(),
          yD = kD(),
          hD = kD() | kD() << 8;
        if (2 !== JD) return null;
        0 !== (hD & zD) && function(DD, JD, FD) {
          const kD = () => {
              JD(FD())
            },
            sD = () => {
              let FD = 1,
                sD = !0;
              for (; FD > 0;) {
                FD--, sD || kD(), sD = !1;
                const UD = DD();
                for (let FD = 0; FD < UD; FD++) kD(), JD(DD());
                FD += DD()
              }
            },
            UD = DD();
          for (let xD = 0; xD < UD; xD++) DD(), sD();
          sD()
        }(jD, (JD => {
          if (FD + JD > DD.byteLength) throw new RangeError("past the stream");
          FD += JD
        }), kD);
        const rD = tD < 2 ? sD : jD;
        if (eD === xD) return {
          faces: 0,
          vertices: sD(),
          minor: tD
        };
        if (eD !== dD) return null;
        if (yD === uD) {
          return {
            faces: rD(),
            vertices: rD(),
            minor: tD
          }
        }
        if (yD !== pD) return null;
        kD(), tD < 2 && jD();
        const GD = jD();
        return {
          faces: jD(),
          vertices: GD,
          minor: tD
        }
      } catch {
        return null
      }
    }

    function tD(DD, JD, FD) {
      var kD, sD;
      if (null === (kD = null === (sD = DD.extensionsUsed) || void 0 === sD ? void 0 : sD.includes("KHR_draco_mesh_compression")) || void 0 === kD || !kD) return null;
      for (const hD of null !== (UD = DD.meshes) && void 0 !== UD ? UD : []) {
        var UD;
        for (const kD of hD.primitives) {
          var xD, dD, uD, pD, zD, tD;
          const sD = null === (xD = kD.extensions) || void 0 === xD ? void 0 : xD.KHR_draco_mesh_compression;
          if ("object" !== typeof sD || null === sD) continue;
          const UD = null === (dD = DD.bufferViews) || void 0 === dD ? void 0 : dD[sD.bufferView];
          if (null === JD || void 0 === UD) return eD;
          const hD = null !== (uD = UD.byteOffset) && void 0 !== uD ? uD : 0,
            rD = jD(JD.subarray(hD, hD + UD.byteLength));
          if (null === rD && !FD) continue;
          const GD = null !== (pD = DD.accessors) && void 0 !== pD ? pD : [],
            BD = null === (zD = GD[kD.attributes.POSITION]) || void 0 === zD ? void 0 : zD.count,
            LD = void 0 === kD.indices ? 0 : null === (tD = GD[kD.indices]) || void 0 === tD ? void 0 : tD.count;
          if (null === rD || void 0 === BD || void 0 === LD || 3 * rD.faces !== LD || rD.vertices > BD) return eD;
          if (FD && rD.minor < 2) return yD
        }
      }
      return null
    }
    const eD = "has a Draco stream whose counts don't match its accessors",
      yD = "has a Draco stream too old to decode: export it again";

    function hD(DD) {
      var JD;
      return null !== (JD = DD.name) && void 0 !== JD ? JD : DD.fromFolderName || DD.id
    }

    function rD(DD, JD, FD) {
      return `Texture pack "${DD}": model "${JD}" was not loaded because it ${FD}. The default model is used instead.`
    }

    function GD(DD, JD, FD) {
      let {
        strictDraco: UD = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const xD = {};
      for (const [dD, uD] of Object.entries(JD)) {
        let JD;
        if (uD.startsWith("data:")) try {
          const DD = new Uint8Array((0, sD.s)(uD));
          if (JD = (0, kD.e)(DD), null === JD) {
            const {
              json: FD,
              bin: kD
            } = (0, sD.y)(DD);
            JD = tD(FD, kD, UD)
          }
        } catch {
          JD = "is not a binary glTF 2.0 file"
        } else JD = "loads data from outside the file";
        JD && (xD[dD] = JD, FD && console.warn(rD(DD, dD, JD)))
      }
      return xD
    }

    function BD(DD, JD) {
      const FD = Object.keys(JD);
      if (0 === FD.length) return null;
      if (1 === FD.length) return rD(DD, FD[0], JD[FD[0]]);
      const kD = FD.map((DD => `"${DD}" ${JD[DD]}`)).join("; ");
      return `Texture pack "${DD}": ${FD.length} models were not loaded (${kD}). The default models are used instead.`
    }
  },
  67148: (DD, JD, FD) => {
    FD.d(JD, {
      packAssets: () => GD
    });
    var kD = FD(3047),
      sD = FD(3034),
      UD = FD(39096),
      xD = FD(5971),
      dD = FD(5997);

    function uD(DD, JD, FD, kD) {
      const sD = `${(0,xD.b)(DD,JD)}|sheets${FD}`;
      return kD === dD.e ? sD : `${sD}|layers${kD}`
    }
    var pD = FD(6002),
      zD = FD(5942),
      jD = FD(5926),
      tD = FD(5974);
    var eD = FD(56500);
    const yD = 256;
    let hD = null,
      rD = null;

    function GD(DD) {
      var JD;
      let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dD.e;
      if ((null === (JD = hD) || void 0 === JD ? void 0 : JD.pack) === DD.pack && hD.maxLayerWidth === FD) return hD.assets;
      const GD = (0, eD.d)(DD.pack, (0, eD.f)(DD));
      if (null === GD || !(0, sD.j)(GD)) return Promise.resolve(null);
      const LD = async function(DD, JD, FD) {
        var eD;
        const hD = null !== (eD = DD.textureOverrides) && void 0 !== eD ? eD : {},
          {
            id: GD,
            version: LD
          } = DD.metaData,
          SD = JD && GD !== kD.p.CUSTOM,
          fD = {};
        SD && (rD = fD);
        let nD, qD, ID = SD ? await async function(DD, JD, FD, kD) {
          const sD = uD(DD, JD, FD, dD.e),
            UD = uD(DD, JD, FD, kD),
            pD = await (0, xD.j)((DD => DD === sD || DD === UD));
          return null !== pD && (kD === dD.e || pD.blockAtlasWidth <= kD) ? pD : null
        }(GD, LD, yD, FD): null;
        if (null === ID) {
          const {
            blockMetadata: DD,
            getDefaultTexture: JD,
            textureNameToIndex: UD
          } = await (0, sD.o)(), dD = (0, zD.c)(DD, ((DD, FD) => ({
            url: BD(hD, JD, DD, "block" === FD ? jD.f.BLOCK : jD.f.ITEM)
          }))), pD = await
          function(DD, JD, FD, kD, sD, UD) {
            return (0, tD.d)((xD => xD.WasmTextureWorker.generateRequired(DD, JD, FD, kD, sD, UD)))
          }(DD, UD, dD, GD === kD.c, FD, yD), eD = pD.assets;
          ID = {
            ...eD,
            averageColors: {}
          }, nD = pD.averageColors(), SD && (qD = nD.then((async DD => {
            null !== DD && rD === fD && await
            function(DD, JD, FD, kD, sD) {
              return (0, xD.m)(uD(DD, JD, kD, sD), FD)
            }(GD, LD, {
              ...eD,
              averageColors: DD
            }, yD, pD.layerCap)
          })))
        }
        return function(DD, JD) {
          var FD, kD;
          let sD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((dD = DD.averageColors, 0 === Object.keys(null !== dD && void 0 !== dD ? dD : {}).length ? null : DD.averageColors)),
            xD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var dD;
          const uD = null !== (FD = JD.textureOverrides) && void 0 !== FD ? FD : {},
            zD = null !== (kD = JD.modelOverrides) && void 0 !== kD ? kD : {},
            jD = 0 === Object.keys(zD).length ? {} : (0, UD.refusedPackModels)((0, UD.packDisplayName)(JD.metaData), zD, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: tD,
              rotatedBlockTextures: eD
            } = DD,
            yD = DD => {
              var JD, FD;
              return null !== (JD = null !== (FD = tD[DD]) && void 0 !== FD ? FD : eD[DD]) && void 0 !== JD ? JD : null
            };
          return {
            terrain: {
              atlasSheets: DD.blockAtlasArr,
              texture: yD
            },
            sheetPixels: [...DD.blockAtlasPixels],
            heldUntil: xD,
            sheetLayout: DD.imagesPerAtlas,
            sheetWidth: DD.blockAtlasWidth,
            armourAtlasUrl: DD.armourAtlas,
            texture: DD => {
              var JD, FD;
              return null !== (JD = null !== (FD = yD(DD)) && void 0 !== FD ? FD : (0, pD.g)(uD, DD)) && void 0 !== JD ? JD : null
            },
            model: DD => void 0 === jD[DD] && zD[DD] || null,
            averageColours: sD
          }
        }(ID, DD, nD, qD)
      }(GD, null === DD.gameSource, FD), SD = {
        pack: DD.pack,
        maxLayerWidth: FD,
        assets: LD
      };
      return hD = SD, LD.catch((() => {
        hD === SD && (hD = null)
      })), LD
    }

    function BD(DD, JD, kD, sD) {
      const UD = (0, pD.c)(DD, kD);
      if (UD) return UD;
      try {
        return JD(kD, sD).url
      } catch {
        return FD(6041)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);