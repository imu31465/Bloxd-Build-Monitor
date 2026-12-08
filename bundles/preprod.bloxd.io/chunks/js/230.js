export const id = 230;
export const ids = [230];
export const modules = {
  41657: (PP, JP, RP) => {
    var AP = RP(41661);

    function fP(PP) {
      for (var JP, RP, fP = 0, sP = PP.length, SP = 0; SP < PP.length;) {
        for (JP = PP[SP], RP = 0; SP < sP && PP[SP] === JP;) ++SP, ++RP;
        fP += AP.log2(RP) / 7 | 0, fP += AP.log2(JP >>> 0) / 7 | 0, fP += 2
      }
      return fP
    }
    JP.size = fP, JP.encode = function(PP, JP) {
      JP || (JP = new Uint8Array(fP(PP)));
      for (var RP, AP, sP = 0, SP = JP.length, GP = 0; GP < PP.length;) {
        for (RP = PP[GP], AP = 0; GP < PP.length && PP[GP] === RP;) ++GP, ++AP;
        for (; sP < SP && AP >= 128;) JP[sP++] = 128 + (127 & AP), AP >>>= 7;
        if (sP >= SP) throw new Error("RLE buffer overflow");
        for (JP[sP++] = AP, RP >>>= 0; sP < SP && RP >= 128;) JP[sP++] = 128 + (127 & RP), RP >>>= 7;
        if (sP >= SP) throw new Error("RLE buffer overflow");
        JP[sP++] = RP
      }
      return JP
    }, JP.decode = function(PP, JP) {
      for (var RP, AP, fP, sP, SP = JP.length, GP = PP.length, lP = 0, wP = 0; wP < GP;) {
        for (RP = 0, AP = 0; wP < GP && PP[wP] >= 128;) RP += (127 & PP[wP++]) << AP, AP += 7;
        if (RP += PP[wP++] << AP, wP >= GP) throw new Error("RLE buffer underrun");
        if (lP + RP > SP) throw new Error("Chunk buffer overflow");
        for (fP = 0, AP = 0; wP < GP && PP[wP] >= 128;) fP += (127 & PP[wP++]) << AP, AP += 7;
        if (wP >= GP) throw new Error("RLE buffer underrun");
        for (fP += PP[wP++] << AP, sP = 0; sP < RP; ++sP) JP[lP++] = fP
      }
      return JP
    }
  },
  41661: (PP, JP) => {
    function RP(PP) {
      var JP = 32;
      return (PP &= -PP) && JP--, 65535 & PP && (JP -= 16), 16711935 & PP && (JP -= 8), 252645135 & PP && (JP -= 4), 858993459 & PP && (JP -= 2), 1431655765 & PP && (JP -= 1), JP
    }
    JP.INT_BITS = 32, JP.INT_MAX = 2147483647, JP.INT_MIN = -1 << 31, JP.sign = function(PP) {
      return (PP > 0) - (PP < 0)
    }, JP.abs = function(PP) {
      var JP = PP >> 31;
      return (PP ^ JP) - JP
    }, JP.min = function(PP, JP) {
      return JP ^ (PP ^ JP) & -(PP < JP)
    }, JP.max = function(PP, JP) {
      return PP ^ (PP ^ JP) & -(PP < JP)
    }, JP.isPow2 = function(PP) {
      return !(PP & PP - 1) && !!PP
    }, JP.log2 = function(PP) {
      var JP, RP;
      return JP = (PP > 65535) << 4, JP |= RP = ((PP >>>= JP) > 255) << 3, JP |= RP = ((PP >>>= RP) > 15) << 2, (JP |= RP = ((PP >>>= RP) > 3) << 1) | (PP >>>= RP) >> 1
    }, JP.log10 = function(PP) {
      return PP >= 1e9 ? 9 : PP >= 1e8 ? 8 : PP >= 1e7 ? 7 : PP >= 1e6 ? 6 : PP >= 1e5 ? 5 : PP >= 1e4 ? 4 : PP >= 1e3 ? 3 : PP >= 100 ? 2 : PP >= 10 ? 1 : 0
    }, JP.popCount = function(PP) {
      return 16843009 * ((PP = (858993459 & (PP -= PP >>> 1 & 1431655765)) + (PP >>> 2 & 858993459)) + (PP >>> 4) & 252645135) >>> 24
    }, JP.countTrailingZeros = RP, JP.nextPow2 = function(PP) {
      return PP += 0 === PP, --PP, PP |= PP >>> 1, PP |= PP >>> 2, PP |= PP >>> 4, PP |= PP >>> 8, (PP |= PP >>> 16) + 1
    }, JP.prevPow2 = function(PP) {
      return PP |= PP >>> 1, PP |= PP >>> 2, PP |= PP >>> 4, PP |= PP >>> 8, (PP |= PP >>> 16) - (PP >>> 1)
    }, JP.parity = function(PP) {
      return PP ^= PP >>> 16, PP ^= PP >>> 8, PP ^= PP >>> 4, 27030 >>> (PP &= 15) & 1
    };
    var AP = new Array(256);
    ! function(PP) {
      for (var JP = 0; JP < 256; ++JP) {
        var RP = JP,
          AP = JP,
          fP = 7;
        for (RP >>>= 1; RP; RP >>>= 1) AP <<= 1, AP |= 1 & RP, --fP;
        PP[JP] = AP << fP & 255
      }
    }(AP), JP.reverse = function(PP) {
      return AP[255 & PP] << 24 | AP[PP >>> 8 & 255] << 16 | AP[PP >>> 16 & 255] << 8 | AP[PP >>> 24 & 255]
    }, JP.interleave2 = function(PP, JP) {
      return (PP = 1431655765 & ((PP = 858993459 & ((PP = 252645135 & ((PP = 16711935 & ((PP &= 65535) | PP << 8)) | PP << 4)) | PP << 2)) | PP << 1)) | (JP = 1431655765 & ((JP = 858993459 & ((JP = 252645135 & ((JP = 16711935 & ((JP &= 65535) | JP << 8)) | JP << 4)) | JP << 2)) | JP << 1)) << 1
    }, JP.deinterleave2 = function(PP, JP) {
      return (PP = 65535 & ((PP = 16711935 & ((PP = 252645135 & ((PP = 858993459 & ((PP = PP >>> JP & 1431655765) | PP >>> 1)) | PP >>> 2)) | PP >>> 4)) | PP >>> 16)) << 16 >> 16
    }, JP.interleave3 = function(PP, JP, RP) {
      return PP = 1227133513 & ((PP = 3272356035 & ((PP = 251719695 & ((PP = 4278190335 & ((PP &= 1023) | PP << 16)) | PP << 8)) | PP << 4)) | PP << 2), (PP |= (JP = 1227133513 & ((JP = 3272356035 & ((JP = 251719695 & ((JP = 4278190335 & ((JP &= 1023) | JP << 16)) | JP << 8)) | JP << 4)) | JP << 2)) << 1) | (RP = 1227133513 & ((RP = 3272356035 & ((RP = 251719695 & ((RP = 4278190335 & ((RP &= 1023) | RP << 16)) | RP << 8)) | RP << 4)) | RP << 2)) << 2
    }, JP.deinterleave3 = function(PP, JP) {
      return (PP = 1023 & ((PP = 4278190335 & ((PP = 251719695 & ((PP = 3272356035 & ((PP = PP >>> JP & 1227133513) | PP >>> 2)) | PP >>> 4)) | PP >>> 8)) | PP >>> 16)) << 22 >> 22
    }, JP.nextCombination = function(PP) {
      var JP = PP | PP - 1;
      return JP + 1 | (~JP & -~JP) - 1 >>> RP(PP) + 1
    }
  },
  44369: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      emptyColumnHeight: () => HP,
      loadHeatmapSchematic: () => ZP,
      readSchematicBlocks: () => nP
    });
    var AP = RP(3135),
      fP = RP.n(AP),
      sP = RP(3082),
      SP = RP(41657),
      GP = RP(898),
      lP = RP(11649),
      wP = RP(43649);
    const IP = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      gP = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: IP
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: IP
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...IP, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      jP = fP().Type.forSchema({
        type: "record",
        fields: gP
      }),
      vP = fP().Type.forSchema({
        type: "record",
        fields: [...gP, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...IP, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: IP
          }
        }]
      }),
      yP = 2,
      zP = 6,
      pP = 16,
      xP = 4096,
      LP = GP.d.hg,
      HP = -2147483648;
    async function ZP(PP) {
      const JP = await (0, wP.d)(),
        RP = await nP(new Uint8Array(await PP.arrayBuffer()), (PP => JP.get(PP)));
      return {
        surface: RP.surface,
        topDown: TP(RP.columnTops)
      }
    }
    async function nP(PP, JP) {
      var RP;
      if (PP.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const AP = new DataView(PP.buffer, PP.byteOffset, PP.byteLength).getUint32(0, !0);
      if (AP > zP) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const fP = (AP >= yP ? vP : jP).decode(sP.Ig.from(PP.subarray(4)), 0).value;
      if (!fP) throw new Error("The file isn't a schematic.");
      if (0 === fP.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const GP = null !== (RP = fP.pasteOffset) && void 0 !== RP ? RP : {
          x: 0,
          y: 0,
          z: 0
        },
        lP = [GP.x, GP.y, GP.z].map((PP => Math.floor(PP / LP))),
        wP = fP.chunkData.map((PP => ({
          x: PP.x + lP[0],
          y: PP.y + lP[1],
          z: PP.z + lP[2],
          rle: PP.rle
        }))),
        IP = new Map;
      for (const [sP, jP] of wP.entries()) {
        const PP = new Uint16Array(LP ** 3);
        SP.decode(jP.rle, PP), IP.set(`${jP.x},${jP.y},${jP.z}`, PP), sP % pP === pP - 1 && await hP()
      }
      const gP = (PP, JP, RP) => PP * LP * LP + JP * LP + RP,
        xP = (PP, JP, RP) => {
          var AP, fP;
          const sP = Math.floor(PP / LP),
            SP = Math.floor(JP / LP),
            GP = Math.floor(RP / LP);
          return null !== (AP = null === (fP = IP.get(`${sP},${SP},${GP}`)) || void 0 === fP ? void 0 : fP[gP(PP - sP * LP, JP - SP * LP, RP - GP * LP)]) && void 0 !== AP ? AP : 0
        },
        ZP = new Map,
        nP = [],
        TP = [];
      for (const [sP, SP] of wP.entries()) {
        const PP = IP.get(`${SP.x},${SP.y},${SP.z}`),
          RP = [SP.x * LP, SP.y * LP, SP.z * LP],
          AP = (JP, AP, fP) => JP < 0 || AP < 0 || fP < 0 || JP >= LP || AP >= LP || fP >= LP ? xP(RP[0] + JP, RP[1] + AP, RP[2] + fP) : PP[gP(JP, AP, fP)],
          fP = `${SP.x},${SP.z}`;
        let GP = ZP.get(fP);
        void 0 === GP && (GP = {
          chunkX: SP.x,
          chunkZ: SP.z,
          heights: new Int32Array(LP * LP).fill(HP),
          colours: new Uint8Array(LP * LP * 3)
        }, ZP.set(fP, GP));
        for (let sP = 0; sP < LP; sP++)
          for (let fP = 0; fP < LP; fP++)
            for (let SP = 0; SP < LP; SP++) {
              const lP = PP[gP(sP, fP, SP)];
              if (0 === lP) continue;
              const wP = RP[0] + sP,
                IP = RP[1] + fP,
                jP = RP[2] + SP,
                vP = JP(lP);
              if (null === vP) continue;
              const yP = SP * LP + sP;
              IP > GP.heights[yP] && (GP.heights[yP] = IP, GP.colours.set(vP, 3 * yP));
              !DP(lP) && (DP(AP(sP + 1, fP, SP)) || DP(AP(sP - 1, fP, SP)) || DP(AP(sP, fP + 1, SP)) || DP(AP(sP, fP - 1, SP)) || DP(AP(sP, fP, SP + 1)) || DP(AP(sP, fP, SP - 1))) && (nP.push(wP, IP, jP), TP.push(vP[0], vP[1], vP[2]))
            }
        sP % pP === pP - 1 && await hP()
      }
      if (0 === nP.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: fP.name,
        surface: {
          positions: Int32Array.from(nP),
          colours: Uint8Array.from(TP),
          count: nP.length / 3
        },
        columnTops: [...ZP.values()]
      }
    }

    function DP(PP) {
      if (0 === PP) return !0;
      const JP = lP.f[PP];
      return void 0 === JP || JP.Tv || JP.transTex || !1 === JP.solid
    }

    function TP(PP) {
      let JP = 1 / 0,
        RP = -1 / 0,
        AP = 1 / 0,
        fP = -1 / 0;
      for (const {
          chunkX: yP,
          chunkZ: zP,
          heights: pP
        }
        of PP) pP.forEach(((PP, sP) => {
        if (PP === HP) return;
        const SP = yP * LP + sP % LP,
          GP = zP * LP + Math.floor(sP / LP);
        JP = Math.min(JP, SP), RP = Math.max(RP, SP), AP = Math.min(AP, GP), fP = Math.max(fP, GP)
      }));
      const sP = RP - JP + 1,
        SP = fP - AP + 1,
        GP = Math.max(1, Math.ceil(sP / xP), Math.ceil(SP / xP)),
        lP = Math.ceil(sP / GP),
        wP = Math.ceil(SP / GP),
        IP = document.createElement("canvas");
      IP.width = lP, IP.height = wP;
      const gP = IP.getContext("2d");
      if (!gP) throw new Error("Couldn't draw the schematic from above.");
      const jP = gP.createImageData(lP, wP),
        vP = new Int32Array(lP * wP).fill(HP);
      for (const {
          chunkX: yP,
          chunkZ: zP,
          heights: pP,
          colours: xP
        }
        of PP) pP.forEach(((PP, JP) => {
        const fP = yP * LP + JP % LP,
          sP = zP * LP + Math.floor(JP / LP),
          SP = Math.floor((sP - AP) / GP) * lP + Math.floor((RP - fP) / GP);
        PP === HP || PP <= vP[SP] || (vP[SP] = PP, jP.data.set(xP.subarray(3 * JP, 3 * JP + 3), 4 * SP), jP.data[4 * SP + 3] = 255)
      }));
      return gP.putImageData(jP, 0, 0), {
        maxX: RP,
        minZ: AP,
        width: lP * GP,
        depth: wP * GP,
        canvas: IP
      }
    }

    function hP() {
      return new Promise((PP => {
        setTimeout(PP, 0)
      }))
    }
  },
  43649: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    var AP = RP(43656);
    async function fP() {
      const {
        averageColors: PP
      } = await RP.e(263).then((() => RP(37343)));
      return new AP.e(PP)
    }
  },
  43656: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      g: () => SP
    });
    var AP = RP(11649);
    const fP = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      sP = [150, 150, 150],
      SP = -2147483648;
    class GP {
      constructor(PP) {
        this.averages = PP, this.byId = new Map
      }
      get(PP) {
        var JP, RP, SP, GP, lP;
        const wP = this.byId.get(PP);
        if (void 0 !== wP) return wP;
        const IP = null !== (JP = null === (RP = AP.f[PP]) || void 0 === RP ? void 0 : RP.name) && void 0 !== JP ? JP : "",
          gP = IP.split("|")[0],
          jP = null !== (SP = this.averages[IP]) && void 0 !== SP ? SP : this.averages[gP],
          vP = null !== (GP = null !== (lP = null === jP || void 0 === jP ? void 0 : jP[0]) && void 0 !== lP ? lP : fP[gP]) && void 0 !== GP ? GP : 0 === (null === jP || void 0 === jP ? void 0 : jP.length) ? null : sP;
        return this.byId.set(PP, vP), vP
      }
      getDrawnIds() {
        const PP = new Uint8Array(65536);
        for (let JP = 1; JP < 65536; JP++) void 0 !== AP.f[JP] && null !== this.get(JP) && (PP[JP] = 1);
        return PP
      }
      drawPixel(PP, JP, RP, AP, fP, sP) {
        const GP = function(PP, JP, RP) {
            const AP = PP - JP + (PP - RP);
            return Math.max(.65, Math.min(1.2, .97 + .055 * AP))
          }(AP, fP === SP ? AP : fP, sP === SP ? AP : sP),
          lP = this.get(RP);
        PP[JP] = lP[0] * GP, PP[JP + 1] = lP[1] * GP, PP[JP + 2] = lP[2] * GP, PP[JP + 3] = 255
      }
    }
  },
  11763: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => sP
    });
    var AP = RP(11693);
    const fP = "Air",
      sP = Object.freeze(new AP.f(fP, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);