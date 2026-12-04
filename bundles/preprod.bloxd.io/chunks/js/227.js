export const id = 227;
export const ids = [227];
export const modules = {
  40734: (FF, cF, IF) => {
    var KF = IF(40737);

    function sF(FF) {
      for (var cF, IF, sF = 0, AF = FF.length, uF = 0; uF < FF.length;) {
        for (cF = FF[uF], IF = 0; uF < AF && FF[uF] === cF;) ++uF, ++IF;
        sF += KF.log2(IF) / 7 | 0, sF += KF.log2(cF >>> 0) / 7 | 0, sF += 2
      }
      return sF
    }
    cF.size = sF, cF.encode = function(FF, cF) {
      cF || (cF = new Uint8Array(sF(FF)));
      for (var IF, KF, AF = 0, uF = cF.length, iF = 0; iF < FF.length;) {
        for (IF = FF[iF], KF = 0; iF < FF.length && FF[iF] === IF;) ++iF, ++KF;
        for (; AF < uF && KF >= 128;) cF[AF++] = 128 + (127 & KF), KF >>>= 7;
        if (AF >= uF) throw new Error("RLE buffer overflow");
        for (cF[AF++] = KF, IF >>>= 0; AF < uF && IF >= 128;) cF[AF++] = 128 + (127 & IF), IF >>>= 7;
        if (AF >= uF) throw new Error("RLE buffer overflow");
        cF[AF++] = IF
      }
      return cF
    }, cF.decode = function(FF, cF) {
      for (var IF, KF, sF, AF, uF = cF.length, iF = FF.length, bF = 0, oF = 0; oF < iF;) {
        for (IF = 0, KF = 0; oF < iF && FF[oF] >= 128;) IF += (127 & FF[oF++]) << KF, KF += 7;
        if (IF += FF[oF++] << KF, oF >= iF) throw new Error("RLE buffer underrun");
        if (bF + IF > uF) throw new Error("Chunk buffer overflow");
        for (sF = 0, KF = 0; oF < iF && FF[oF] >= 128;) sF += (127 & FF[oF++]) << KF, KF += 7;
        if (oF >= iF) throw new Error("RLE buffer underrun");
        for (sF += FF[oF++] << KF, AF = 0; AF < IF; ++AF) cF[bF++] = sF
      }
      return cF
    }
  },
  40737: (FF, cF) => {
    function IF(FF) {
      var cF = 32;
      return (FF &= -FF) && cF--, 65535 & FF && (cF -= 16), 16711935 & FF && (cF -= 8), 252645135 & FF && (cF -= 4), 858993459 & FF && (cF -= 2), 1431655765 & FF && (cF -= 1), cF
    }
    cF.INT_BITS = 32, cF.INT_MAX = 2147483647, cF.INT_MIN = -1 << 31, cF.sign = function(FF) {
      return (FF > 0) - (FF < 0)
    }, cF.abs = function(FF) {
      var cF = FF >> 31;
      return (FF ^ cF) - cF
    }, cF.min = function(FF, cF) {
      return cF ^ (FF ^ cF) & -(FF < cF)
    }, cF.max = function(FF, cF) {
      return FF ^ (FF ^ cF) & -(FF < cF)
    }, cF.isPow2 = function(FF) {
      return !(FF & FF - 1) && !!FF
    }, cF.log2 = function(FF) {
      var cF, IF;
      return cF = (FF > 65535) << 4, cF |= IF = ((FF >>>= cF) > 255) << 3, cF |= IF = ((FF >>>= IF) > 15) << 2, (cF |= IF = ((FF >>>= IF) > 3) << 1) | (FF >>>= IF) >> 1
    }, cF.log10 = function(FF) {
      return FF >= 1e9 ? 9 : FF >= 1e8 ? 8 : FF >= 1e7 ? 7 : FF >= 1e6 ? 6 : FF >= 1e5 ? 5 : FF >= 1e4 ? 4 : FF >= 1e3 ? 3 : FF >= 100 ? 2 : FF >= 10 ? 1 : 0
    }, cF.popCount = function(FF) {
      return 16843009 * ((FF = (858993459 & (FF -= FF >>> 1 & 1431655765)) + (FF >>> 2 & 858993459)) + (FF >>> 4) & 252645135) >>> 24
    }, cF.countTrailingZeros = IF, cF.nextPow2 = function(FF) {
      return FF += 0 === FF, --FF, FF |= FF >>> 1, FF |= FF >>> 2, FF |= FF >>> 4, FF |= FF >>> 8, (FF |= FF >>> 16) + 1
    }, cF.prevPow2 = function(FF) {
      return FF |= FF >>> 1, FF |= FF >>> 2, FF |= FF >>> 4, FF |= FF >>> 8, (FF |= FF >>> 16) - (FF >>> 1)
    }, cF.parity = function(FF) {
      return FF ^= FF >>> 16, FF ^= FF >>> 8, FF ^= FF >>> 4, 27030 >>> (FF &= 15) & 1
    };
    var KF = new Array(256);
    ! function(FF) {
      for (var cF = 0; cF < 256; ++cF) {
        var IF = cF,
          KF = cF,
          sF = 7;
        for (IF >>>= 1; IF; IF >>>= 1) KF <<= 1, KF |= 1 & IF, --sF;
        FF[cF] = KF << sF & 255
      }
    }(KF), cF.reverse = function(FF) {
      return KF[255 & FF] << 24 | KF[FF >>> 8 & 255] << 16 | KF[FF >>> 16 & 255] << 8 | KF[FF >>> 24 & 255]
    }, cF.interleave2 = function(FF, cF) {
      return (FF = 1431655765 & ((FF = 858993459 & ((FF = 252645135 & ((FF = 16711935 & ((FF &= 65535) | FF << 8)) | FF << 4)) | FF << 2)) | FF << 1)) | (cF = 1431655765 & ((cF = 858993459 & ((cF = 252645135 & ((cF = 16711935 & ((cF &= 65535) | cF << 8)) | cF << 4)) | cF << 2)) | cF << 1)) << 1
    }, cF.deinterleave2 = function(FF, cF) {
      return (FF = 65535 & ((FF = 16711935 & ((FF = 252645135 & ((FF = 858993459 & ((FF = FF >>> cF & 1431655765) | FF >>> 1)) | FF >>> 2)) | FF >>> 4)) | FF >>> 16)) << 16 >> 16
    }, cF.interleave3 = function(FF, cF, IF) {
      return FF = 1227133513 & ((FF = 3272356035 & ((FF = 251719695 & ((FF = 4278190335 & ((FF &= 1023) | FF << 16)) | FF << 8)) | FF << 4)) | FF << 2), (FF |= (cF = 1227133513 & ((cF = 3272356035 & ((cF = 251719695 & ((cF = 4278190335 & ((cF &= 1023) | cF << 16)) | cF << 8)) | cF << 4)) | cF << 2)) << 1) | (IF = 1227133513 & ((IF = 3272356035 & ((IF = 251719695 & ((IF = 4278190335 & ((IF &= 1023) | IF << 16)) | IF << 8)) | IF << 4)) | IF << 2)) << 2
    }, cF.deinterleave3 = function(FF, cF) {
      return (FF = 1023 & ((FF = 4278190335 & ((FF = 251719695 & ((FF = 3272356035 & ((FF = FF >>> cF & 1227133513) | FF >>> 2)) | FF >>> 4)) | FF >>> 8)) | FF >>> 16)) << 22 >> 22
    }, cF.nextCombination = function(FF) {
      var cF = FF | FF - 1;
      return cF + 1 | (~cF & -~cF) - 1 >>> IF(FF) + 1
    }
  },
  43280: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      emptyColumnHeight: () => VF,
      loadHeatmapSchematic: () => tF,
      readSchematicBlocks: () => RF
    });
    var KF = IF(2820),
      sF = IF.n(KF),
      AF = IF(2782),
      uF = IF(40734),
      iF = IF(879),
      bF = IF(11284),
      oF = IF(42597);
    const rF = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      GF = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: rF
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: rF
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...rF, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      kF = sF().Type.forSchema({
        type: "record",
        fields: GF
      }),
      QF = sF().Type.forSchema({
        type: "record",
        fields: [...GF, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...rF, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: rF
          }
        }]
      }),
      YF = 2,
      zF = 6,
      BF = 16,
      JF = 4096,
      SF = iF.g.qG,
      VF = -2147483648;
    async function tF(FF) {
      const cF = await (0, oF.b)(),
        IF = await RF(new Uint8Array(await FF.arrayBuffer()), (FF => cF.get(FF)));
      return {
        surface: IF.surface,
        topDown: fF(IF.columnTops)
      }
    }
    async function RF(FF, cF) {
      var IF;
      if (FF.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const KF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength).getUint32(0, !0);
      if (KF > zF) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const sF = (KF >= YF ? QF : kF).decode(AF.zG.from(FF.subarray(4)), 0).value;
      if (!sF) throw new Error("The file isn't a schematic.");
      if (0 === sF.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const iF = null !== (IF = sF.pasteOffset) && void 0 !== IF ? IF : {
          x: 0,
          y: 0,
          z: 0
        },
        bF = [iF.x, iF.y, iF.z].map((FF => Math.floor(FF / SF))),
        oF = sF.chunkData.map((FF => ({
          x: FF.x + bF[0],
          y: FF.y + bF[1],
          z: FF.z + bF[2],
          rle: FF.rle
        }))),
        rF = new Map;
      for (const [AF, kF] of oF.entries()) {
        const FF = new Uint16Array(SF ** 3);
        uF.decode(kF.rle, FF), rF.set(`${kF.x},${kF.y},${kF.z}`, FF), AF % BF === BF - 1 && await MF()
      }
      const GF = (FF, cF, IF) => FF * SF * SF + cF * SF + IF,
        JF = (FF, cF, IF) => {
          var KF, sF;
          const AF = Math.floor(FF / SF),
            uF = Math.floor(cF / SF),
            iF = Math.floor(IF / SF);
          return null !== (KF = null === (sF = rF.get(`${AF},${uF},${iF}`)) || void 0 === sF ? void 0 : sF[GF(FF - AF * SF, cF - uF * SF, IF - iF * SF)]) && void 0 !== KF ? KF : 0
        },
        tF = new Map,
        RF = [],
        fF = [];
      for (const [AF, uF] of oF.entries()) {
        const FF = rF.get(`${uF.x},${uF.y},${uF.z}`),
          IF = [uF.x * SF, uF.y * SF, uF.z * SF],
          KF = (cF, KF, sF) => cF < 0 || KF < 0 || sF < 0 || cF >= SF || KF >= SF || sF >= SF ? JF(IF[0] + cF, IF[1] + KF, IF[2] + sF) : FF[GF(cF, KF, sF)],
          sF = `${uF.x},${uF.z}`;
        let iF = tF.get(sF);
        void 0 === iF && (iF = {
          chunkX: uF.x,
          chunkZ: uF.z,
          heights: new Int32Array(SF * SF).fill(VF),
          colours: new Uint8Array(SF * SF * 3)
        }, tF.set(sF, iF));
        for (let AF = 0; AF < SF; AF++)
          for (let sF = 0; sF < SF; sF++)
            for (let uF = 0; uF < SF; uF++) {
              const bF = FF[GF(AF, sF, uF)];
              if (0 === bF) continue;
              const oF = IF[0] + AF,
                rF = IF[1] + sF,
                kF = IF[2] + uF,
                QF = cF(bF);
              if (null === QF) continue;
              const YF = uF * SF + AF;
              rF > iF.heights[YF] && (iF.heights[YF] = rF, iF.colours.set(QF, 3 * YF));
              !pF(bF) && (pF(KF(AF + 1, sF, uF)) || pF(KF(AF - 1, sF, uF)) || pF(KF(AF, sF + 1, uF)) || pF(KF(AF, sF - 1, uF)) || pF(KF(AF, sF, uF + 1)) || pF(KF(AF, sF, uF - 1))) && (RF.push(oF, rF, kF), fF.push(QF[0], QF[1], QF[2]))
            }
        AF % BF === BF - 1 && await MF()
      }
      if (0 === RF.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: sF.name,
        surface: {
          positions: Int32Array.from(RF),
          colours: Uint8Array.from(fF),
          count: RF.length / 3
        },
        columnTops: [...tF.values()]
      }
    }

    function pF(FF) {
      if (0 === FF) return !0;
      const cF = bF.g[FF];
      return void 0 === cF || cF.HQ || cF.transTex || !1 === cF.solid
    }

    function fF(FF) {
      let cF = 1 / 0,
        IF = -1 / 0,
        KF = 1 / 0,
        sF = -1 / 0;
      for (const {
          chunkX: YF,
          chunkZ: zF,
          heights: BF
        }
        of FF) BF.forEach(((FF, AF) => {
        if (FF === VF) return;
        const uF = YF * SF + AF % SF,
          iF = zF * SF + Math.floor(AF / SF);
        cF = Math.min(cF, uF), IF = Math.max(IF, uF), KF = Math.min(KF, iF), sF = Math.max(sF, iF)
      }));
      const AF = IF - cF + 1,
        uF = sF - KF + 1,
        iF = Math.max(1, Math.ceil(AF / JF), Math.ceil(uF / JF)),
        bF = Math.ceil(AF / iF),
        oF = Math.ceil(uF / iF),
        rF = document.createElement("canvas");
      rF.width = bF, rF.height = oF;
      const GF = rF.getContext("2d");
      if (!GF) throw new Error("Couldn't draw the schematic from above.");
      const kF = GF.createImageData(bF, oF),
        QF = new Int32Array(bF * oF).fill(VF);
      for (const {
          chunkX: YF,
          chunkZ: zF,
          heights: BF,
          colours: JF
        }
        of FF) BF.forEach(((FF, cF) => {
        const sF = YF * SF + cF % SF,
          AF = zF * SF + Math.floor(cF / SF),
          uF = Math.floor((AF - KF) / iF) * bF + Math.floor((IF - sF) / iF);
        FF === VF || FF <= QF[uF] || (QF[uF] = FF, kF.data.set(JF.subarray(3 * cF, 3 * cF + 3), 4 * uF), kF.data[4 * uF + 3] = 255)
      }));
      return GF.putImageData(kF, 0, 0), {
        maxX: IF,
        minZ: KF,
        width: bF * iF,
        depth: oF * iF,
        canvas: rF
      }
    }

    function MF() {
      return new Promise((FF => {
        setTimeout(FF, 0)
      }))
    }
  },
  42597: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    var KF = IF(42599);
    async function sF() {
      const {
        averageColors: FF
      } = await IF.e(259).then((() => IF(36690)));
      return new KF.d(FF)
    }
  },
  42599: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      f: () => uF
    });
    var KF = IF(11284);
    const sF = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      AF = [150, 150, 150],
      uF = -2147483648;
    class iF {
      constructor(FF) {
        this.averages = FF, this.byId = new Map
      }
      get(FF) {
        var cF, IF, uF, iF, bF;
        const oF = this.byId.get(FF);
        if (void 0 !== oF) return oF;
        const rF = null !== (cF = null === (IF = KF.g[FF]) || void 0 === IF ? void 0 : IF.name) && void 0 !== cF ? cF : "",
          GF = rF.split("|")[0],
          kF = null !== (uF = this.averages[rF]) && void 0 !== uF ? uF : this.averages[GF],
          QF = null !== (iF = null !== (bF = null === kF || void 0 === kF ? void 0 : kF[0]) && void 0 !== bF ? bF : sF[GF]) && void 0 !== iF ? iF : 0 === (null === kF || void 0 === kF ? void 0 : kF.length) ? null : AF;
        return this.byId.set(FF, QF), QF
      }
      getDrawnIds() {
        const FF = new Uint8Array(65536);
        for (let cF = 1; cF < 65536; cF++) void 0 !== KF.g[cF] && null !== this.get(cF) && (FF[cF] = 1);
        return FF
      }
      drawPixel(FF, cF, IF, KF, sF, AF) {
        const iF = function(FF, cF, IF) {
            const KF = FF - cF + (FF - IF);
            return Math.max(.65, Math.min(1.2, .97 + .055 * KF))
          }(KF, sF === uF ? KF : sF, AF === uF ? KF : AF),
          bF = this.get(IF);
        FF[cF] = bF[0] * iF, FF[cF + 1] = bF[1] * iF, FF[cF + 2] = bF[2] * iF, FF[cF + 3] = 255
      }
    }
  },
  11400: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      h: () => AF
    });
    var KF = IF(11338);
    const sF = "Air",
      AF = Object.freeze(new KF.e(sF, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);