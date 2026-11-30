export const id = 214;
export const ids = [214];
export const modules = {
  39807: (CC, DC, lC) => {
    var oC = lC(39813);

    function aC(CC) {
      for (var DC, lC, aC = 0, PC = CC.length, AC = 0; AC < CC.length;) {
        for (DC = CC[AC], lC = 0; AC < PC && CC[AC] === DC;) ++AC, ++lC;
        aC += oC.log2(lC) / 7 | 0, aC += oC.log2(DC >>> 0) / 7 | 0, aC += 2
      }
      return aC
    }
    DC.size = aC, DC.encode = function(CC, DC) {
      DC || (DC = new Uint8Array(aC(CC)));
      for (var lC, oC, PC = 0, AC = DC.length, KC = 0; KC < CC.length;) {
        for (lC = CC[KC], oC = 0; KC < CC.length && CC[KC] === lC;) ++KC, ++oC;
        for (; PC < AC && oC >= 128;) DC[PC++] = 128 + (127 & oC), oC >>>= 7;
        if (PC >= AC) throw new Error("RLE buffer overflow");
        for (DC[PC++] = oC, lC >>>= 0; PC < AC && lC >= 128;) DC[PC++] = 128 + (127 & lC), lC >>>= 7;
        if (PC >= AC) throw new Error("RLE buffer overflow");
        DC[PC++] = lC
      }
      return DC
    }, DC.decode = function(CC, DC) {
      for (var lC, oC, aC, PC, AC = DC.length, KC = CC.length, LC = 0, vC = 0; vC < KC;) {
        for (lC = 0, oC = 0; vC < KC && CC[vC] >= 128;) lC += (127 & CC[vC++]) << oC, oC += 7;
        if (lC += CC[vC++] << oC, vC >= KC) throw new Error("RLE buffer underrun");
        if (LC + lC > AC) throw new Error("Chunk buffer overflow");
        for (aC = 0, oC = 0; vC < KC && CC[vC] >= 128;) aC += (127 & CC[vC++]) << oC, oC += 7;
        if (vC >= KC) throw new Error("RLE buffer underrun");
        for (aC += CC[vC++] << oC, PC = 0; PC < lC; ++PC) DC[LC++] = aC
      }
      return DC
    }
  },
  39813: (CC, DC) => {
    function lC(CC) {
      var DC = 32;
      return (CC &= -CC) && DC--, 65535 & CC && (DC -= 16), 16711935 & CC && (DC -= 8), 252645135 & CC && (DC -= 4), 858993459 & CC && (DC -= 2), 1431655765 & CC && (DC -= 1), DC
    }
    DC.INT_BITS = 32, DC.INT_MAX = 2147483647, DC.INT_MIN = -1 << 31, DC.sign = function(CC) {
      return (CC > 0) - (CC < 0)
    }, DC.abs = function(CC) {
      var DC = CC >> 31;
      return (CC ^ DC) - DC
    }, DC.min = function(CC, DC) {
      return DC ^ (CC ^ DC) & -(CC < DC)
    }, DC.max = function(CC, DC) {
      return CC ^ (CC ^ DC) & -(CC < DC)
    }, DC.isPow2 = function(CC) {
      return !(CC & CC - 1) && !!CC
    }, DC.log2 = function(CC) {
      var DC, lC;
      return DC = (CC > 65535) << 4, DC |= lC = ((CC >>>= DC) > 255) << 3, DC |= lC = ((CC >>>= lC) > 15) << 2, (DC |= lC = ((CC >>>= lC) > 3) << 1) | (CC >>>= lC) >> 1
    }, DC.log10 = function(CC) {
      return CC >= 1e9 ? 9 : CC >= 1e8 ? 8 : CC >= 1e7 ? 7 : CC >= 1e6 ? 6 : CC >= 1e5 ? 5 : CC >= 1e4 ? 4 : CC >= 1e3 ? 3 : CC >= 100 ? 2 : CC >= 10 ? 1 : 0
    }, DC.popCount = function(CC) {
      return 16843009 * ((CC = (858993459 & (CC -= CC >>> 1 & 1431655765)) + (CC >>> 2 & 858993459)) + (CC >>> 4) & 252645135) >>> 24
    }, DC.countTrailingZeros = lC, DC.nextPow2 = function(CC) {
      return CC += 0 === CC, --CC, CC |= CC >>> 1, CC |= CC >>> 2, CC |= CC >>> 4, CC |= CC >>> 8, (CC |= CC >>> 16) + 1
    }, DC.prevPow2 = function(CC) {
      return CC |= CC >>> 1, CC |= CC >>> 2, CC |= CC >>> 4, CC |= CC >>> 8, (CC |= CC >>> 16) - (CC >>> 1)
    }, DC.parity = function(CC) {
      return CC ^= CC >>> 16, CC ^= CC >>> 8, CC ^= CC >>> 4, 27030 >>> (CC &= 15) & 1
    };
    var oC = new Array(256);
    ! function(CC) {
      for (var DC = 0; DC < 256; ++DC) {
        var lC = DC,
          oC = DC,
          aC = 7;
        for (lC >>>= 1; lC; lC >>>= 1) oC <<= 1, oC |= 1 & lC, --aC;
        CC[DC] = oC << aC & 255
      }
    }(oC), DC.reverse = function(CC) {
      return oC[255 & CC] << 24 | oC[CC >>> 8 & 255] << 16 | oC[CC >>> 16 & 255] << 8 | oC[CC >>> 24 & 255]
    }, DC.interleave2 = function(CC, DC) {
      return (CC = 1431655765 & ((CC = 858993459 & ((CC = 252645135 & ((CC = 16711935 & ((CC &= 65535) | CC << 8)) | CC << 4)) | CC << 2)) | CC << 1)) | (DC = 1431655765 & ((DC = 858993459 & ((DC = 252645135 & ((DC = 16711935 & ((DC &= 65535) | DC << 8)) | DC << 4)) | DC << 2)) | DC << 1)) << 1
    }, DC.deinterleave2 = function(CC, DC) {
      return (CC = 65535 & ((CC = 16711935 & ((CC = 252645135 & ((CC = 858993459 & ((CC = CC >>> DC & 1431655765) | CC >>> 1)) | CC >>> 2)) | CC >>> 4)) | CC >>> 16)) << 16 >> 16
    }, DC.interleave3 = function(CC, DC, lC) {
      return CC = 1227133513 & ((CC = 3272356035 & ((CC = 251719695 & ((CC = 4278190335 & ((CC &= 1023) | CC << 16)) | CC << 8)) | CC << 4)) | CC << 2), (CC |= (DC = 1227133513 & ((DC = 3272356035 & ((DC = 251719695 & ((DC = 4278190335 & ((DC &= 1023) | DC << 16)) | DC << 8)) | DC << 4)) | DC << 2)) << 1) | (lC = 1227133513 & ((lC = 3272356035 & ((lC = 251719695 & ((lC = 4278190335 & ((lC &= 1023) | lC << 16)) | lC << 8)) | lC << 4)) | lC << 2)) << 2
    }, DC.deinterleave3 = function(CC, DC) {
      return (CC = 1023 & ((CC = 4278190335 & ((CC = 251719695 & ((CC = 3272356035 & ((CC = CC >>> DC & 1227133513) | CC >>> 2)) | CC >>> 4)) | CC >>> 8)) | CC >>> 16)) << 22 >> 22
    }, DC.nextCombination = function(CC) {
      var DC = CC | CC - 1;
      return DC + 1 | (~DC & -~DC) - 1 >>> lC(CC) + 1
    }
  },
  42344: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      emptyColumnHeight: () => RC,
      loadHeatmapSchematic: () => EC,
      readSchematicBlocks: () => xC
    });
    var oC = lC(2658),
      aC = lC.n(oC),
      PC = lC(2624),
      AC = lC(39807),
      KC = lC(226),
      LC = lC(10709),
      vC = lC(41663);
    const bC = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      cC = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: bC
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: bC
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...bC, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      hC = aC().Type.forSchema({
        type: "record",
        fields: cC
      }),
      kC = aC().Type.forSchema({
        type: "record",
        fields: [...cC, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...bC, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: bC
          }
        }]
      }),
      QC = 2,
      rC = 6,
      yC = 16,
      iC = 4096,
      XC = KC.c.kc,
      RC = -2147483648;
    async function EC(CC) {
      const DC = await (0, vC.e)(),
        lC = await xC(new Uint8Array(await CC.arrayBuffer()), (CC => DC.get(CC)));
      return {
        surface: lC.surface,
        topDown: wC(lC.columnTops)
      }
    }
    async function xC(CC, DC) {
      var lC;
      if (CC.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const oC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength).getUint32(0, !0);
      if (oC > rC) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const aC = (oC >= QC ? kC : hC).decode(PC.Yb.from(CC.subarray(4)), 0).value;
      if (!aC) throw new Error("The file isn't a schematic.");
      if (0 === aC.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const KC = null !== (lC = aC.pasteOffset) && void 0 !== lC ? lC : {
          x: 0,
          y: 0,
          z: 0
        },
        LC = [KC.x, KC.y, KC.z].map((CC => Math.floor(CC / XC))),
        vC = aC.chunkData.map((CC => ({
          x: CC.x + LC[0],
          y: CC.y + LC[1],
          z: CC.z + LC[2],
          rle: CC.rle
        }))),
        bC = new Map;
      for (const [PC, hC] of vC.entries()) {
        const CC = new Uint16Array(XC ** 3);
        AC.decode(hC.rle, CC), bC.set(`${hC.x},${hC.y},${hC.z}`, CC), PC % yC === yC - 1 && await uC()
      }
      const cC = (CC, DC, lC) => CC * XC * XC + DC * XC + lC,
        iC = (CC, DC, lC) => {
          var oC, aC;
          const PC = Math.floor(CC / XC),
            AC = Math.floor(DC / XC),
            KC = Math.floor(lC / XC);
          return null !== (oC = null === (aC = bC.get(`${PC},${AC},${KC}`)) || void 0 === aC ? void 0 : aC[cC(CC - PC * XC, DC - AC * XC, lC - KC * XC)]) && void 0 !== oC ? oC : 0
        },
        EC = new Map,
        xC = [],
        wC = [];
      for (const [PC, AC] of vC.entries()) {
        const CC = bC.get(`${AC.x},${AC.y},${AC.z}`),
          lC = [AC.x * XC, AC.y * XC, AC.z * XC],
          oC = (DC, oC, aC) => DC < 0 || oC < 0 || aC < 0 || DC >= XC || oC >= XC || aC >= XC ? iC(lC[0] + DC, lC[1] + oC, lC[2] + aC) : CC[cC(DC, oC, aC)],
          aC = `${AC.x},${AC.z}`;
        let KC = EC.get(aC);
        void 0 === KC && (KC = {
          chunkX: AC.x,
          chunkZ: AC.z,
          heights: new Int32Array(XC * XC).fill(RC),
          colours: new Uint8Array(XC * XC * 3)
        }, EC.set(aC, KC));
        for (let PC = 0; PC < XC; PC++)
          for (let aC = 0; aC < XC; aC++)
            for (let AC = 0; AC < XC; AC++) {
              const LC = CC[cC(PC, aC, AC)];
              if (0 === LC) continue;
              const vC = lC[0] + PC,
                bC = lC[1] + aC,
                hC = lC[2] + AC,
                kC = DC(LC);
              if (null === kC) continue;
              const QC = AC * XC + PC;
              bC > KC.heights[QC] && (KC.heights[QC] = bC, KC.colours.set(kC, 3 * QC));
              !nC(LC) && (nC(oC(PC + 1, aC, AC)) || nC(oC(PC - 1, aC, AC)) || nC(oC(PC, aC + 1, AC)) || nC(oC(PC, aC - 1, AC)) || nC(oC(PC, aC, AC + 1)) || nC(oC(PC, aC, AC - 1))) && (xC.push(vC, bC, hC), wC.push(kC[0], kC[1], kC[2]))
            }
        PC % yC === yC - 1 && await uC()
      }
      if (0 === xC.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: aC.name,
        surface: {
          positions: Int32Array.from(xC),
          colours: Uint8Array.from(wC),
          count: xC.length / 3
        },
        columnTops: [...EC.values()]
      }
    }

    function nC(CC) {
      if (0 === CC) return !0;
      const DC = LC.j[CC];
      return void 0 === DC || DC.Bk || DC.transTex || !1 === DC.solid
    }

    function wC(CC) {
      let DC = 1 / 0,
        lC = -1 / 0,
        oC = 1 / 0,
        aC = -1 / 0;
      for (const {
          chunkX: QC,
          chunkZ: rC,
          heights: yC
        }
        of CC) yC.forEach(((CC, PC) => {
        if (CC === RC) return;
        const AC = QC * XC + PC % XC,
          KC = rC * XC + Math.floor(PC / XC);
        DC = Math.min(DC, AC), lC = Math.max(lC, AC), oC = Math.min(oC, KC), aC = Math.max(aC, KC)
      }));
      const PC = lC - DC + 1,
        AC = aC - oC + 1,
        KC = Math.max(1, Math.ceil(PC / iC), Math.ceil(AC / iC)),
        LC = Math.ceil(PC / KC),
        vC = Math.ceil(AC / KC),
        bC = document.createElement("canvas");
      bC.width = LC, bC.height = vC;
      const cC = bC.getContext("2d");
      if (!cC) throw new Error("Couldn't draw the schematic from above.");
      const hC = cC.createImageData(LC, vC),
        kC = new Int32Array(LC * vC).fill(RC);
      for (const {
          chunkX: QC,
          chunkZ: rC,
          heights: yC,
          colours: iC
        }
        of CC) yC.forEach(((CC, DC) => {
        const aC = QC * XC + DC % XC,
          PC = rC * XC + Math.floor(DC / XC),
          AC = Math.floor((PC - oC) / KC) * LC + Math.floor((lC - aC) / KC);
        CC === RC || CC <= kC[AC] || (kC[AC] = CC, hC.data.set(iC.subarray(3 * DC, 3 * DC + 3), 4 * AC), hC.data[4 * AC + 3] = 255)
      }));
      return cC.putImageData(hC, 0, 0), {
        maxX: lC,
        minZ: oC,
        width: LC * KC,
        depth: vC * KC,
        canvas: bC
      }
    }

    function uC() {
      return new Promise((CC => {
        setTimeout(CC, 0)
      }))
    }
  },
  41663: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC
    });
    var oC = lC(41672);
    async function aC() {
      const {
        averageColors: CC
      } = await lC.e(239).then((() => lC(36008)));
      return new oC.e(CC)
    }
  },
  41672: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC,
      h: () => AC
    });
    var oC = lC(10709);
    const aC = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      PC = [150, 150, 150],
      AC = -2147483648;
    class KC {
      constructor(CC) {
        this.averages = CC, this.byId = new Map
      }
      get(CC) {
        var DC, lC, AC, KC, LC;
        const vC = this.byId.get(CC);
        if (void 0 !== vC) return vC;
        const bC = null !== (DC = null === (lC = oC.j[CC]) || void 0 === lC ? void 0 : lC.name) && void 0 !== DC ? DC : "",
          cC = bC.split("|")[0],
          hC = null !== (AC = this.averages[bC]) && void 0 !== AC ? AC : this.averages[cC],
          kC = null !== (KC = null !== (LC = null === hC || void 0 === hC ? void 0 : hC[0]) && void 0 !== LC ? LC : aC[cC]) && void 0 !== KC ? KC : 0 === (null === hC || void 0 === hC ? void 0 : hC.length) ? null : PC;
        return this.byId.set(CC, kC), kC
      }
      getDrawnIds() {
        const CC = new Uint8Array(65536);
        for (let DC = 1; DC < 65536; DC++) void 0 !== oC.j[DC] && null !== this.get(DC) && (CC[DC] = 1);
        return CC
      }
      drawPixel(CC, DC, lC, oC, aC, PC) {
        const KC = function(CC, DC, lC) {
            const oC = CC - DC + (CC - lC);
            return Math.max(.65, Math.min(1.2, .97 + .055 * oC))
          }(oC, aC === AC ? oC : aC, PC === AC ? oC : PC),
          LC = this.get(lC);
        CC[DC] = LC[0] * KC, CC[DC + 1] = LC[1] * KC, CC[DC + 2] = LC[2] * KC, CC[DC + 3] = 255
      }
    }
  },
  10813: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC,
      e: () => PC
    });
    var oC = lC(10749);
    const aC = "Air",
      PC = Object.freeze(new oC.c(aC, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);