export const id = 58;
export const ids = [58, 261];
export const modules = {
  37339: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => zP,
      f: () => yP,
      i: () => xP,
      l: () => SP,
      o: () => GP,
      p: () => sP,
      r: () => pP,
      u: () => jP,
      v: () => vP,
      x: () => lP,
      y: () => gP
    });
    const AP = 1179937895,
      fP = 1313821514;
    class sP extends Error {
      constructor(PP) {
        super(`GLB refused: it ${PP}`), this.reason = PP, this.name = "GlbRefused"
      }
    }
    class SP extends Error {
      constructor(PP) {
        super(PP), this.name = "GlbError"
      }
    }
    class GP extends SP {
      constructor(PP, JP, RP) {
        super(`fetching ${PP} failed: ${0===JP?RP:`${JP} ${RP}`}`), this.status = JP
      }
    }

    function lP(PP) {
      return Reflect.get(PP, "scene")
    }
    const wP = 5130562,
      IP = "is not a binary glTF 2.0 file";

    function gP(PP) {
      var JP;
      const RP = PP instanceof Uint8Array ? PP : new Uint8Array(PP),
        SP = function(PP) {
          const JP = new DataView(PP.buffer, PP.byteOffset, PP.byteLength);
          if (PP.byteLength < 20 || JP.getUint32(0, !0) !== AP || 2 !== JP.getUint32(4, !0)) return null;
          const RP = Math.min(JP.getUint32(8, !0), PP.byteLength),
            sP = JP.getUint32(12, !0);
          if (JP.getUint32(16, !0) !== fP || 20 + sP > RP) return null;
          let SP;
          try {
            SP = JSON.parse((new TextDecoder).decode(PP.subarray(20, 20 + sP)))
          } catch {
            return null
          }
          return "object" === typeof SP && null !== SP ? {
            json: SP,
            jsonEnd: 20 + sP,
            length: RP
          } : null
        }(RP);
      if (null === SP) throw new sP(IP);
      const GP = SP.json,
        {
          jsonEnd: lP,
          length: gP
        } = SP,
        jP = new DataView(RP.buffer, RP.byteOffset, RP.byteLength);
      let vP = -1,
        yP = 0;
      for (let AP = lP; AP < gP;) {
        if (AP + 8 > gP) throw new sP(IP);
        const PP = jP.getUint32(AP, !0),
          JP = jP.getUint32(AP + 4, !0);
        if (AP + 8 + PP > gP || JP === fP || JP === wP && -1 !== vP) throw new sP(IP);
        JP === wP && (vP = AP + 8, yP = PP), AP += 8 + PP
      }
      let zP = null;
      const pP = null === (JP = GP.buffers) || void 0 === JP ? void 0 : JP[0];
      if (-1 !== vP && pP && void 0 === pP.uri) {
        if (!(pP.byteLength >= 0) || pP.byteLength > yP) throw new sP(IP);
        zP = new Uint8Array(RP.buffer, RP.byteOffset + vP, pP.byteLength)
      }
      return {
        json: GP,
        bin: zP,
        fileBytes: RP.byteLength
      }
    }

    function jP(PP) {
      const JP = PP.slice(PP.indexOf(",") + 1),
        RP = Uint8Array.fromBase64;
      if (RP) return RP(JP).buffer;
      const AP = atob(JP),
        fP = new Uint8Array(AP.length);
      for (let sP = 0; sP < AP.length; sP++) fP[sP] = AP.charCodeAt(sP);
      return fP.buffer
    }
    async function vP(PP) {
      if (PP.startsWith("data:")) return jP(PP);
      const JP = await fetch(PP);
      if (!JP.ok) throw new GP(PP, JP.status, JP.statusText);
      try {
        return await JP.arrayBuffer()
      } catch (RP) {
        if (RP instanceof TypeError) throw new GP(PP, 0, `its download was cut off: ${RP.message}`);
        throw RP
      }
    }
    const yP = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      zP = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      pP = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      xP = [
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
  37331: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      packDisplayName: () => zP,
      packModelMessage: () => pP,
      packModelSummary: () => LP,
      refusedPackModels: () => xP
    });
    var AP = RP(37337),
      fP = RP(37339);
    const sP = "DRACO",
      SP = 0,
      GP = 1,
      lP = 0,
      wP = 1,
      IP = 32768;

    function gP(PP) {
      const JP = new DataView(PP.buffer, PP.byteOffset, PP.byteLength);
      let RP = 0;
      const AP = () => {
          if (RP >= PP.byteLength) throw new RangeError("past the stream");
          return PP[RP++]
        },
        fP = () => {
          if (RP + 4 > PP.byteLength) throw new RangeError("past the stream");
          const AP = JP.getUint32(RP, !0);
          return RP += 4, AP
        },
        gP = () => {
          let PP = 0;
          for (let JP = 0; JP < 35; JP += 7) {
            const RP = AP();
            if (PP += (127 & RP) * 2 ** JP, 0 === (128 & RP)) return PP
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let PP = 0; PP < sP.length; PP++)
          if (AP() !== sP.charCodeAt(PP)) return null;
        const JP = AP(),
          jP = AP(),
          vP = AP(),
          yP = AP(),
          zP = AP() | AP() << 8;
        if (2 !== JP) return null;
        0 !== (zP & IP) && function(PP, JP, RP) {
          const AP = () => {
              JP(RP())
            },
            fP = () => {
              let RP = 1,
                fP = !0;
              for (; RP > 0;) {
                RP--, fP || AP(), fP = !1;
                const sP = PP();
                for (let RP = 0; RP < sP; RP++) AP(), JP(PP());
                RP += PP()
              }
            },
            sP = PP();
          for (let SP = 0; SP < sP; SP++) PP(), fP();
          fP()
        }(gP, (JP => {
          if (RP + JP > PP.byteLength) throw new RangeError("past the stream");
          RP += JP
        }), AP);
        const pP = jP < 2 ? fP : gP;
        if (vP === SP) return {
          faces: 0,
          vertices: fP(),
          minor: jP
        };
        if (vP !== GP) return null;
        if (yP === lP) {
          return {
            faces: pP(),
            vertices: pP(),
            minor: jP
          }
        }
        if (yP !== wP) return null;
        AP(), jP < 2 && gP();
        const xP = gP();
        return {
          faces: gP(),
          vertices: xP,
          minor: jP
        }
      } catch {
        return null
      }
    }

    function jP(PP, JP, RP) {
      var AP, fP;
      if (null === (AP = null === (fP = PP.extensionsUsed) || void 0 === fP ? void 0 : fP.includes("KHR_draco_mesh_compression")) || void 0 === AP || !AP) return null;
      for (const zP of null !== (sP = PP.meshes) && void 0 !== sP ? sP : []) {
        var sP;
        for (const AP of zP.primitives) {
          var SP, GP, lP, wP, IP, jP;
          const fP = null === (SP = AP.extensions) || void 0 === SP ? void 0 : SP.KHR_draco_mesh_compression;
          if ("object" !== typeof fP || null === fP) continue;
          const sP = null === (GP = PP.bufferViews) || void 0 === GP ? void 0 : GP[fP.bufferView];
          if (null === JP || void 0 === sP) return vP;
          const zP = null !== (lP = sP.byteOffset) && void 0 !== lP ? lP : 0,
            pP = gP(JP.subarray(zP, zP + sP.byteLength));
          if (null === pP && !RP) continue;
          const xP = null !== (wP = PP.accessors) && void 0 !== wP ? wP : [],
            LP = null === (IP = xP[AP.attributes.POSITION]) || void 0 === IP ? void 0 : IP.count,
            HP = void 0 === AP.indices ? 0 : null === (jP = xP[AP.indices]) || void 0 === jP ? void 0 : jP.count;
          if (null === pP || void 0 === LP || void 0 === HP || 3 * pP.faces !== HP || pP.vertices > LP) return vP;
          if (RP && pP.minor < 2) return yP
        }
      }
      return null
    }
    const vP = "has a Draco stream whose counts don't match its accessors",
      yP = "has a Draco stream too old to decode: export it again";

    function zP(PP) {
      var JP;
      return null !== (JP = PP.name) && void 0 !== JP ? JP : PP.fromFolderName || PP.id
    }

    function pP(PP, JP, RP) {
      return `Texture pack "${PP}": model "${JP}" was not loaded because it ${RP}. The default model is used instead.`
    }

    function xP(PP, JP, RP) {
      let {
        strictDraco: sP = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const SP = {};
      for (const [GP, lP] of Object.entries(JP)) {
        let JP;
        if (lP.startsWith("data:")) try {
          const PP = new Uint8Array((0, fP.u)(lP));
          if (JP = (0, AP.d)(PP), null === JP) {
            const {
              json: RP,
              bin: AP
            } = (0, fP.y)(PP);
            JP = jP(RP, AP, sP)
          }
        } catch {
          JP = "is not a binary glTF 2.0 file"
        } else JP = "loads data from outside the file";
        JP && (SP[GP] = JP, RP && console.warn(pP(PP, GP, JP)))
      }
      return SP
    }

    function LP(PP, JP) {
      const RP = Object.keys(JP);
      if (0 === RP.length) return null;
      if (1 === RP.length) return pP(PP, RP[0], JP[RP[0]]);
      const AP = RP.map((PP => `"${PP}" ${JP[PP]}`)).join("; ");
      return `Texture pack "${PP}": ${RP.length} models were not loaded (${AP}). The default models are used instead.`
    }
  },
  68465: (PP, JP, RP) => {
    RP.d(JP, {
      packAssets: () => xP
    });
    var AP = RP(2780),
      fP = RP(2772),
      sP = RP(37331),
      SP = RP(5374),
      GP = RP(5402);

    function lP(PP, JP, RP, AP) {
      const fP = `${(0,SP.d)(PP,JP)}|sheets${RP}`;
      return AP === GP.c ? fP : `${fP}|layers${AP}`
    }
    var wP = RP(5410),
      IP = RP(5349),
      gP = RP(5337),
      jP = RP(5381);
    var vP = RP(58638);
    const yP = 256;
    let zP = null,
      pP = null;

    function xP(PP) {
      var JP;
      let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GP.c;
      if ((null === (JP = zP) || void 0 === JP ? void 0 : JP.pack) === PP.pack && zP.maxLayerWidth === RP) return zP.assets;
      const xP = (0, vP.g)(PP.pack, (0, vP.k)(PP));
      if (null === xP || !(0, fP.e)(xP)) return Promise.resolve(null);
      const HP = async function(PP, JP, RP) {
        var vP;
        const zP = null !== (vP = PP.textureOverrides) && void 0 !== vP ? vP : {},
          {
            id: xP,
            version: HP
          } = PP.metaData,
          ZP = JP && xP !== AP.o.CUSTOM,
          nP = {};
        ZP && (pP = nP);
        let DP, TP, hP = ZP ? await async function(PP, JP, RP, AP) {
          const fP = lP(PP, JP, RP, GP.c),
            sP = lP(PP, JP, RP, AP),
            wP = await (0, SP.i)((PP => PP === fP || PP === sP));
          return null !== wP && (AP === GP.c || wP.blockAtlasWidth <= AP) ? wP : null
        }(xP, HP, yP, RP): null;
        if (null === hP) {
          const {
            blockMetadata: PP,
            getDefaultTexture: JP,
            textureNameToIndex: sP
          } = await (0, fP.j)(), GP = (0, IP.b)(PP, ((PP, RP) => ({
            url: LP(zP, JP, PP, "block" === RP ? gP.h.BLOCK : gP.h.ITEM)
          }))), wP = await
          function(PP, JP, RP, AP, fP, sP) {
            return (0, jP.b)((SP => SP.WasmTextureWorker.generateRequired(PP, JP, RP, AP, fP, sP)))
          }(PP, sP, GP, xP === AP.e, RP, yP), vP = wP.assets;
          hP = {
            ...vP,
            averageColors: {}
          }, DP = wP.averageColors(), ZP && (TP = DP.then((async PP => {
            null !== PP && pP === nP && await
            function(PP, JP, RP, AP, fP) {
              return (0, SP.o)(lP(PP, JP, AP, fP), RP)
            }(xP, HP, {
              ...vP,
              averageColors: PP
            }, yP, wP.layerCap)
          })))
        }
        return function(PP, JP) {
          var RP, AP;
          let fP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((GP = PP.averageColors, 0 === Object.keys(null !== GP && void 0 !== GP ? GP : {}).length ? null : PP.averageColors)),
            SP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var GP;
          const lP = null !== (RP = JP.textureOverrides) && void 0 !== RP ? RP : {},
            IP = null !== (AP = JP.modelOverrides) && void 0 !== AP ? AP : {},
            gP = 0 === Object.keys(IP).length ? {} : (0, sP.refusedPackModels)((0, sP.packDisplayName)(JP.metaData), IP, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: jP,
              rotatedBlockTextures: vP
            } = PP,
            yP = PP => {
              var JP, RP;
              return null !== (JP = null !== (RP = jP[PP]) && void 0 !== RP ? RP : vP[PP]) && void 0 !== JP ? JP : null
            };
          return {
            terrain: {
              atlasSheets: PP.blockAtlasArr,
              texture: yP
            },
            sheetPixels: [...PP.blockAtlasPixels],
            heldUntil: SP,
            sheetLayout: PP.imagesPerAtlas,
            sheetWidth: PP.blockAtlasWidth,
            armourAtlasUrl: PP.armourAtlas,
            texture: PP => {
              var JP, RP;
              return null !== (JP = null !== (RP = yP(PP)) && void 0 !== RP ? RP : (0, wP.b)(lP, PP)) && void 0 !== JP ? JP : null
            },
            model: PP => void 0 === gP[PP] && IP[PP] || null,
            averageColours: fP
          }
        }(hP, PP, DP, TP)
      }(xP, null === PP.gameSource, RP), ZP = {
        pack: PP.pack,
        maxLayerWidth: RP,
        assets: HP
      };
      return zP = ZP, HP.catch((() => {
        zP === ZP && (zP = null)
      })), HP
    }

    function LP(PP, JP, AP, fP) {
      const sP = (0, wP.b)(PP, AP);
      if (sP) return sP;
      try {
        return JP(AP, fP).url
      } catch {
        return RP(5467)
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);