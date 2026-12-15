export const id = 259;
export const ids = [259];
export const modules = {
  43066: (DD, JD, FD) => {
    var kD = FD(43075);

    function sD(DD) {
      for (var JD, FD, sD = 0, UD = DD.length, xD = 0; xD < DD.length;) {
        for (JD = DD[xD], FD = 0; xD < UD && DD[xD] === JD;) ++xD, ++FD;
        sD += kD.log2(FD) / 7 | 0, sD += kD.log2(JD >>> 0) / 7 | 0, sD += 2
      }
      return sD
    }
    JD.size = sD, JD.encode = function(DD, JD) {
      JD || (JD = new Uint8Array(sD(DD)));
      for (var FD, kD, UD = 0, xD = JD.length, dD = 0; dD < DD.length;) {
        for (FD = DD[dD], kD = 0; dD < DD.length && DD[dD] === FD;) ++dD, ++kD;
        for (; UD < xD && kD >= 128;) JD[UD++] = 128 + (127 & kD), kD >>>= 7;
        if (UD >= xD) throw new Error("RLE buffer overflow");
        for (JD[UD++] = kD, FD >>>= 0; UD < xD && FD >= 128;) JD[UD++] = 128 + (127 & FD), FD >>>= 7;
        if (UD >= xD) throw new Error("RLE buffer overflow");
        JD[UD++] = FD
      }
      return JD
    }, JD.decode = function(DD, JD) {
      for (var FD, kD, sD, UD, xD = JD.length, dD = DD.length, uD = 0, pD = 0; pD < dD;) {
        for (FD = 0, kD = 0; pD < dD && DD[pD] >= 128;) FD += (127 & DD[pD++]) << kD, kD += 7;
        if (FD += DD[pD++] << kD, pD >= dD) throw new Error("RLE buffer underrun");
        if (uD + FD > xD) throw new Error("Chunk buffer overflow");
        for (sD = 0, kD = 0; pD < dD && DD[pD] >= 128;) sD += (127 & DD[pD++]) << kD, kD += 7;
        if (pD >= dD) throw new Error("RLE buffer underrun");
        for (sD += DD[pD++] << kD, UD = 0; UD < FD; ++UD) JD[uD++] = sD
      }
      return JD
    }
  },
  43075: (DD, JD) => {
    function FD(DD) {
      var JD = 32;
      return (DD &= -DD) && JD--, 65535 & DD && (JD -= 16), 16711935 & DD && (JD -= 8), 252645135 & DD && (JD -= 4), 858993459 & DD && (JD -= 2), 1431655765 & DD && (JD -= 1), JD
    }
    JD.INT_BITS = 32, JD.INT_MAX = 2147483647, JD.INT_MIN = -1 << 31, JD.sign = function(DD) {
      return (DD > 0) - (DD < 0)
    }, JD.abs = function(DD) {
      var JD = DD >> 31;
      return (DD ^ JD) - JD
    }, JD.min = function(DD, JD) {
      return JD ^ (DD ^ JD) & -(DD < JD)
    }, JD.max = function(DD, JD) {
      return DD ^ (DD ^ JD) & -(DD < JD)
    }, JD.isPow2 = function(DD) {
      return !(DD & DD - 1) && !!DD
    }, JD.log2 = function(DD) {
      var JD, FD;
      return JD = (DD > 65535) << 4, JD |= FD = ((DD >>>= JD) > 255) << 3, JD |= FD = ((DD >>>= FD) > 15) << 2, (JD |= FD = ((DD >>>= FD) > 3) << 1) | (DD >>>= FD) >> 1
    }, JD.log10 = function(DD) {
      return DD >= 1e9 ? 9 : DD >= 1e8 ? 8 : DD >= 1e7 ? 7 : DD >= 1e6 ? 6 : DD >= 1e5 ? 5 : DD >= 1e4 ? 4 : DD >= 1e3 ? 3 : DD >= 100 ? 2 : DD >= 10 ? 1 : 0
    }, JD.popCount = function(DD) {
      return 16843009 * ((DD = (858993459 & (DD -= DD >>> 1 & 1431655765)) + (DD >>> 2 & 858993459)) + (DD >>> 4) & 252645135) >>> 24
    }, JD.countTrailingZeros = FD, JD.nextPow2 = function(DD) {
      return DD += 0 === DD, --DD, DD |= DD >>> 1, DD |= DD >>> 2, DD |= DD >>> 4, DD |= DD >>> 8, (DD |= DD >>> 16) + 1
    }, JD.prevPow2 = function(DD) {
      return DD |= DD >>> 1, DD |= DD >>> 2, DD |= DD >>> 4, DD |= DD >>> 8, (DD |= DD >>> 16) - (DD >>> 1)
    }, JD.parity = function(DD) {
      return DD ^= DD >>> 16, DD ^= DD >>> 8, DD ^= DD >>> 4, 27030 >>> (DD &= 15) & 1
    };
    var kD = new Array(256);
    ! function(DD) {
      for (var JD = 0; JD < 256; ++JD) {
        var FD = JD,
          kD = JD,
          sD = 7;
        for (FD >>>= 1; FD; FD >>>= 1) kD <<= 1, kD |= 1 & FD, --sD;
        DD[JD] = kD << sD & 255
      }
    }(kD), JD.reverse = function(DD) {
      return kD[255 & DD] << 24 | kD[DD >>> 8 & 255] << 16 | kD[DD >>> 16 & 255] << 8 | kD[DD >>> 24 & 255]
    }, JD.interleave2 = function(DD, JD) {
      return (DD = 1431655765 & ((DD = 858993459 & ((DD = 252645135 & ((DD = 16711935 & ((DD &= 65535) | DD << 8)) | DD << 4)) | DD << 2)) | DD << 1)) | (JD = 1431655765 & ((JD = 858993459 & ((JD = 252645135 & ((JD = 16711935 & ((JD &= 65535) | JD << 8)) | JD << 4)) | JD << 2)) | JD << 1)) << 1
    }, JD.deinterleave2 = function(DD, JD) {
      return (DD = 65535 & ((DD = 16711935 & ((DD = 252645135 & ((DD = 858993459 & ((DD = DD >>> JD & 1431655765) | DD >>> 1)) | DD >>> 2)) | DD >>> 4)) | DD >>> 16)) << 16 >> 16
    }, JD.interleave3 = function(DD, JD, FD) {
      return DD = 1227133513 & ((DD = 3272356035 & ((DD = 251719695 & ((DD = 4278190335 & ((DD &= 1023) | DD << 16)) | DD << 8)) | DD << 4)) | DD << 2), (DD |= (JD = 1227133513 & ((JD = 3272356035 & ((JD = 251719695 & ((JD = 4278190335 & ((JD &= 1023) | JD << 16)) | JD << 8)) | JD << 4)) | JD << 2)) << 1) | (FD = 1227133513 & ((FD = 3272356035 & ((FD = 251719695 & ((FD = 4278190335 & ((FD &= 1023) | FD << 16)) | FD << 8)) | FD << 4)) | FD << 2)) << 2
    }, JD.deinterleave3 = function(DD, JD) {
      return (DD = 1023 & ((DD = 4278190335 & ((DD = 251719695 & ((DD = 3272356035 & ((DD = DD >>> JD & 1227133513) | DD >>> 2)) | DD >>> 4)) | DD >>> 8)) | DD >>> 16)) << 22 >> 22
    }, JD.nextCombination = function(DD) {
      var JD = DD | DD - 1;
      return JD + 1 | (~JD & -~JD) - 1 >>> FD(DD) + 1
    }
  },
  43061: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      emptyColumnHeight: () => LD,
      loadHeatmapSchematic: () => SD,
      readSchematicBlocks: () => fD
    });
    var kD = FD(3376),
      sD = FD.n(kD),
      UD = FD(3335),
      xD = FD(43066),
      dD = FD(870),
      uD = FD(12684),
      pD = FD(43077);
    const zD = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      jD = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: zD
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: zD
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...zD, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      tD = sD().Type.forSchema({
        type: "record",
        fields: jD
      }),
      eD = sD().Type.forSchema({
        type: "record",
        fields: [...jD, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...zD, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: zD
          }
        }]
      }),
      yD = 2,
      hD = 6,
      rD = 16,
      GD = 4096,
      BD = dD.g.cj,
      LD = -2147483648;
    async function SD(DD) {
      const JD = await (0, pD.c)(),
        FD = await fD(new Uint8Array(await DD.arrayBuffer()), (DD => JD.get(DD)));
      return {
        surface: FD.surface,
        topDown: qD(FD.columnTops)
      }
    }
    async function fD(DD, JD) {
      var FD;
      if (DD.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const kD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength).getUint32(0, !0);
      if (kD > hD) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const sD = (kD >= yD ? eD : tD).decode(UD.jj.from(DD.subarray(4)), 0).value;
      if (!sD) throw new Error("The file isn't a schematic.");
      if (0 === sD.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const dD = null !== (FD = sD.pasteOffset) && void 0 !== FD ? FD : {
          x: 0,
          y: 0,
          z: 0
        },
        uD = [dD.x, dD.y, dD.z].map((DD => Math.floor(DD / BD))),
        pD = sD.chunkData.map((DD => ({
          x: DD.x + uD[0],
          y: DD.y + uD[1],
          z: DD.z + uD[2],
          rle: DD.rle
        }))),
        zD = new Map;
      for (const [UD, tD] of pD.entries()) {
        const DD = new Uint16Array(BD ** 3);
        xD.decode(tD.rle, DD), zD.set(`${tD.x},${tD.y},${tD.z}`, DD), UD % rD === rD - 1 && await ID()
      }
      const jD = (DD, JD, FD) => DD * BD * BD + JD * BD + FD,
        GD = (DD, JD, FD) => {
          var kD, sD;
          const UD = Math.floor(DD / BD),
            xD = Math.floor(JD / BD),
            dD = Math.floor(FD / BD);
          return null !== (kD = null === (sD = zD.get(`${UD},${xD},${dD}`)) || void 0 === sD ? void 0 : sD[jD(DD - UD * BD, JD - xD * BD, FD - dD * BD)]) && void 0 !== kD ? kD : 0
        },
        SD = new Map,
        fD = [],
        qD = [];
      for (const [UD, xD] of pD.entries()) {
        const DD = zD.get(`${xD.x},${xD.y},${xD.z}`),
          FD = [xD.x * BD, xD.y * BD, xD.z * BD],
          kD = (JD, kD, sD) => JD < 0 || kD < 0 || sD < 0 || JD >= BD || kD >= BD || sD >= BD ? GD(FD[0] + JD, FD[1] + kD, FD[2] + sD) : DD[jD(JD, kD, sD)],
          sD = `${xD.x},${xD.z}`;
        let dD = SD.get(sD);
        void 0 === dD && (dD = {
          chunkX: xD.x,
          chunkZ: xD.z,
          heights: new Int32Array(BD * BD).fill(LD),
          colours: new Uint8Array(BD * BD * 3)
        }, SD.set(sD, dD));
        for (let UD = 0; UD < BD; UD++)
          for (let sD = 0; sD < BD; sD++)
            for (let xD = 0; xD < BD; xD++) {
              const uD = DD[jD(UD, sD, xD)];
              if (0 === uD) continue;
              const pD = FD[0] + UD,
                zD = FD[1] + sD,
                tD = FD[2] + xD,
                eD = JD(uD);
              if (null === eD) continue;
              const yD = xD * BD + UD;
              zD > dD.heights[yD] && (dD.heights[yD] = zD, dD.colours.set(eD, 3 * yD));
              !nD(uD) && (nD(kD(UD + 1, sD, xD)) || nD(kD(UD - 1, sD, xD)) || nD(kD(UD, sD + 1, xD)) || nD(kD(UD, sD - 1, xD)) || nD(kD(UD, sD, xD + 1)) || nD(kD(UD, sD, xD - 1))) && (fD.push(pD, zD, tD), qD.push(eD[0], eD[1], eD[2]))
            }
        UD % rD === rD - 1 && await ID()
      }
      if (0 === fD.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: sD.name,
        surface: {
          positions: Int32Array.from(fD),
          colours: Uint8Array.from(qD),
          count: fD.length / 3
        },
        columnTops: [...SD.values()]
      }
    }

    function nD(DD) {
      if (0 === DD) return !0;
      const JD = uD.h[DD];
      return void 0 === JD || JD.st || JD.transTex || !1 === JD.solid
    }

    function qD(DD) {
      let JD = 1 / 0,
        FD = -1 / 0,
        kD = 1 / 0,
        sD = -1 / 0;
      for (const {
          chunkX: yD,
          chunkZ: hD,
          heights: rD
        }
        of DD) rD.forEach(((DD, UD) => {
        if (DD === LD) return;
        const xD = yD * BD + UD % BD,
          dD = hD * BD + Math.floor(UD / BD);
        JD = Math.min(JD, xD), FD = Math.max(FD, xD), kD = Math.min(kD, dD), sD = Math.max(sD, dD)
      }));
      const UD = FD - JD + 1,
        xD = sD - kD + 1,
        dD = Math.max(1, Math.ceil(UD / GD), Math.ceil(xD / GD)),
        uD = Math.ceil(UD / dD),
        pD = Math.ceil(xD / dD),
        zD = document.createElement("canvas");
      zD.width = uD, zD.height = pD;
      const jD = zD.getContext("2d");
      if (!jD) throw new Error("Couldn't draw the schematic from above.");
      const tD = jD.createImageData(uD, pD),
        eD = new Int32Array(uD * pD).fill(LD);
      for (const {
          chunkX: yD,
          chunkZ: hD,
          heights: rD,
          colours: GD
        }
        of DD) rD.forEach(((DD, JD) => {
        const sD = yD * BD + JD % BD,
          UD = hD * BD + Math.floor(JD / BD),
          xD = Math.floor((UD - kD) / dD) * uD + Math.floor((FD - sD) / dD);
        DD === LD || DD <= eD[xD] || (eD[xD] = DD, tD.data.set(GD.subarray(3 * JD, 3 * JD + 3), 4 * xD), tD.data[4 * xD + 3] = 255)
      }));
      return jD.putImageData(tD, 0, 0), {
        maxX: FD,
        minZ: kD,
        width: uD * dD,
        depth: pD * dD,
        canvas: zD
      }
    }

    function ID() {
      return new Promise((DD => {
        setTimeout(DD, 0)
      }))
    }
  },
  43077: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD
    });
    var kD = FD(43086);
    async function sD() {
      const {
        averageColors: DD
      } = await FD.e(10).then((() => FD(39111)));
      return new kD.d(DD)
    }
  },
  43086: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      f: () => xD
    });
    var kD = FD(12684);
    const sD = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      UD = [150, 150, 150],
      xD = -2147483648;
    class dD {
      constructor(DD) {
        this.averages = DD, this.byId = new Map
      }
      get(DD) {
        var JD, FD, xD, dD, uD;
        const pD = this.byId.get(DD);
        if (void 0 !== pD) return pD;
        const zD = null !== (JD = null === (FD = kD.h[DD]) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : "",
          jD = zD.split("|")[0],
          tD = null !== (xD = this.averages[zD]) && void 0 !== xD ? xD : this.averages[jD],
          eD = null !== (dD = null !== (uD = null === tD || void 0 === tD ? void 0 : tD[0]) && void 0 !== uD ? uD : sD[jD]) && void 0 !== dD ? dD : 0 === (null === tD || void 0 === tD ? void 0 : tD.length) ? null : UD;
        return this.byId.set(DD, eD), eD
      }
      getDrawnIds() {
        const DD = new Uint8Array(65536);
        for (let JD = 1; JD < 65536; JD++) void 0 !== kD.h[JD] && null !== this.get(JD) && (DD[JD] = 1);
        return DD
      }
      drawPixel(DD, JD, FD, kD, sD, UD) {
        const dD = function(DD, JD, FD) {
            const kD = DD - JD + (DD - FD);
            return Math.max(.65, Math.min(1.2, .97 + .055 * kD))
          }(kD, sD === xD ? kD : sD, UD === xD ? kD : UD),
          uD = this.get(FD);
        DD[JD] = uD[0] * dD, DD[JD + 1] = uD[1] * dD, DD[JD + 2] = uD[2] * dD, DD[JD + 3] = 255
      }
    }
  },
  12805: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      f: () => UD
    });
    var kD = FD(12728);
    const sD = "Air",
      UD = Object.freeze(new kD.g(sD, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);