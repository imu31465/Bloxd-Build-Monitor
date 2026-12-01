export const id = 221;
export const ids = [221];
export const modules = {
  40028: (FF, jF, pF) => {
    var HF = pF(40030);

    function oF(FF) {
      for (var jF, pF, oF = 0, vF = FF.length, WF = 0; WF < FF.length;) {
        for (jF = FF[WF], pF = 0; WF < vF && FF[WF] === jF;) ++WF, ++pF;
        oF += HF.log2(pF) / 7 | 0, oF += HF.log2(jF >>> 0) / 7 | 0, oF += 2
      }
      return oF
    }
    jF.size = oF, jF.encode = function(FF, jF) {
      jF || (jF = new Uint8Array(oF(FF)));
      for (var pF, HF, vF = 0, WF = jF.length, tF = 0; tF < FF.length;) {
        for (pF = FF[tF], HF = 0; tF < FF.length && FF[tF] === pF;) ++tF, ++HF;
        for (; vF < WF && HF >= 128;) jF[vF++] = 128 + (127 & HF), HF >>>= 7;
        if (vF >= WF) throw new Error("RLE buffer overflow");
        for (jF[vF++] = HF, pF >>>= 0; vF < WF && pF >= 128;) jF[vF++] = 128 + (127 & pF), pF >>>= 7;
        if (vF >= WF) throw new Error("RLE buffer overflow");
        jF[vF++] = pF
      }
      return jF
    }, jF.decode = function(FF, jF) {
      for (var pF, HF, oF, vF, WF = jF.length, tF = FF.length, KF = 0, zF = 0; zF < tF;) {
        for (pF = 0, HF = 0; zF < tF && FF[zF] >= 128;) pF += (127 & FF[zF++]) << HF, HF += 7;
        if (pF += FF[zF++] << HF, zF >= tF) throw new Error("RLE buffer underrun");
        if (KF + pF > WF) throw new Error("Chunk buffer overflow");
        for (oF = 0, HF = 0; zF < tF && FF[zF] >= 128;) oF += (127 & FF[zF++]) << HF, HF += 7;
        if (zF >= tF) throw new Error("RLE buffer underrun");
        for (oF += FF[zF++] << HF, vF = 0; vF < pF; ++vF) jF[KF++] = oF
      }
      return jF
    }
  },
  40030: (FF, jF) => {
    function pF(FF) {
      var jF = 32;
      return (FF &= -FF) && jF--, 65535 & FF && (jF -= 16), 16711935 & FF && (jF -= 8), 252645135 & FF && (jF -= 4), 858993459 & FF && (jF -= 2), 1431655765 & FF && (jF -= 1), jF
    }
    jF.INT_BITS = 32, jF.INT_MAX = 2147483647, jF.INT_MIN = -1 << 31, jF.sign = function(FF) {
      return (FF > 0) - (FF < 0)
    }, jF.abs = function(FF) {
      var jF = FF >> 31;
      return (FF ^ jF) - jF
    }, jF.min = function(FF, jF) {
      return jF ^ (FF ^ jF) & -(FF < jF)
    }, jF.max = function(FF, jF) {
      return FF ^ (FF ^ jF) & -(FF < jF)
    }, jF.isPow2 = function(FF) {
      return !(FF & FF - 1) && !!FF
    }, jF.log2 = function(FF) {
      var jF, pF;
      return jF = (FF > 65535) << 4, jF |= pF = ((FF >>>= jF) > 255) << 3, jF |= pF = ((FF >>>= pF) > 15) << 2, (jF |= pF = ((FF >>>= pF) > 3) << 1) | (FF >>>= pF) >> 1
    }, jF.log10 = function(FF) {
      return FF >= 1e9 ? 9 : FF >= 1e8 ? 8 : FF >= 1e7 ? 7 : FF >= 1e6 ? 6 : FF >= 1e5 ? 5 : FF >= 1e4 ? 4 : FF >= 1e3 ? 3 : FF >= 100 ? 2 : FF >= 10 ? 1 : 0
    }, jF.popCount = function(FF) {
      return 16843009 * ((FF = (858993459 & (FF -= FF >>> 1 & 1431655765)) + (FF >>> 2 & 858993459)) + (FF >>> 4) & 252645135) >>> 24
    }, jF.countTrailingZeros = pF, jF.nextPow2 = function(FF) {
      return FF += 0 === FF, --FF, FF |= FF >>> 1, FF |= FF >>> 2, FF |= FF >>> 4, FF |= FF >>> 8, (FF |= FF >>> 16) + 1
    }, jF.prevPow2 = function(FF) {
      return FF |= FF >>> 1, FF |= FF >>> 2, FF |= FF >>> 4, FF |= FF >>> 8, (FF |= FF >>> 16) - (FF >>> 1)
    }, jF.parity = function(FF) {
      return FF ^= FF >>> 16, FF ^= FF >>> 8, FF ^= FF >>> 4, 27030 >>> (FF &= 15) & 1
    };
    var HF = new Array(256);
    ! function(FF) {
      for (var jF = 0; jF < 256; ++jF) {
        var pF = jF,
          HF = jF,
          oF = 7;
        for (pF >>>= 1; pF; pF >>>= 1) HF <<= 1, HF |= 1 & pF, --oF;
        FF[jF] = HF << oF & 255
      }
    }(HF), jF.reverse = function(FF) {
      return HF[255 & FF] << 24 | HF[FF >>> 8 & 255] << 16 | HF[FF >>> 16 & 255] << 8 | HF[FF >>> 24 & 255]
    }, jF.interleave2 = function(FF, jF) {
      return (FF = 1431655765 & ((FF = 858993459 & ((FF = 252645135 & ((FF = 16711935 & ((FF &= 65535) | FF << 8)) | FF << 4)) | FF << 2)) | FF << 1)) | (jF = 1431655765 & ((jF = 858993459 & ((jF = 252645135 & ((jF = 16711935 & ((jF &= 65535) | jF << 8)) | jF << 4)) | jF << 2)) | jF << 1)) << 1
    }, jF.deinterleave2 = function(FF, jF) {
      return (FF = 65535 & ((FF = 16711935 & ((FF = 252645135 & ((FF = 858993459 & ((FF = FF >>> jF & 1431655765) | FF >>> 1)) | FF >>> 2)) | FF >>> 4)) | FF >>> 16)) << 16 >> 16
    }, jF.interleave3 = function(FF, jF, pF) {
      return FF = 1227133513 & ((FF = 3272356035 & ((FF = 251719695 & ((FF = 4278190335 & ((FF &= 1023) | FF << 16)) | FF << 8)) | FF << 4)) | FF << 2), (FF |= (jF = 1227133513 & ((jF = 3272356035 & ((jF = 251719695 & ((jF = 4278190335 & ((jF &= 1023) | jF << 16)) | jF << 8)) | jF << 4)) | jF << 2)) << 1) | (pF = 1227133513 & ((pF = 3272356035 & ((pF = 251719695 & ((pF = 4278190335 & ((pF &= 1023) | pF << 16)) | pF << 8)) | pF << 4)) | pF << 2)) << 2
    }, jF.deinterleave3 = function(FF, jF) {
      return (FF = 1023 & ((FF = 4278190335 & ((FF = 251719695 & ((FF = 3272356035 & ((FF = FF >>> jF & 1227133513) | FF >>> 2)) | FF >>> 4)) | FF >>> 8)) | FF >>> 16)) << 22 >> 22
    }, jF.nextCombination = function(FF) {
      var jF = FF | FF - 1;
      return jF + 1 | (~jF & -~jF) - 1 >>> pF(FF) + 1
    }
  },
  42613: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      emptyColumnHeight: () => RF,
      loadHeatmapSchematic: () => DF,
      readSchematicBlocks: () => hF
    });
    var HF = pF(2619),
      oF = pF.n(HF),
      vF = pF(2571),
      WF = pF(40028),
      tF = pF(182),
      KF = pF(10797),
      zF = pF(41979);
    const CF = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      qF = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: CF
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: CF
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...CF, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      gF = oF().Type.forSchema({
        type: "record",
        fields: qF
      }),
      iF = oF().Type.forSchema({
        type: "record",
        fields: [...qF, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...CF, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: CF
          }
        }]
      }),
      lF = 2,
      sF = 6,
      ZF = 16,
      yF = 4096,
      JF = tF.i.Jq,
      RF = -2147483648;
    async function DF(FF) {
      const jF = await (0, zF.c)(),
        pF = await hF(new Uint8Array(await FF.arrayBuffer()), (FF => jF.get(FF)));
      return {
        surface: pF.surface,
        topDown: OF(pF.columnTops)
      }
    }
    async function hF(FF, jF) {
      var pF;
      if (FF.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const HF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength).getUint32(0, !0);
      if (HF > sF) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const oF = (HF >= lF ? iF : gF).decode(vF.oq.from(FF.subarray(4)), 0).value;
      if (!oF) throw new Error("The file isn't a schematic.");
      if (0 === oF.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const tF = null !== (pF = oF.pasteOffset) && void 0 !== pF ? pF : {
          x: 0,
          y: 0,
          z: 0
        },
        KF = [tF.x, tF.y, tF.z].map((FF => Math.floor(FF / JF))),
        zF = oF.chunkData.map((FF => ({
          x: FF.x + KF[0],
          y: FF.y + KF[1],
          z: FF.z + KF[2],
          rle: FF.rle
        }))),
        CF = new Map;
      for (const [vF, gF] of zF.entries()) {
        const FF = new Uint16Array(JF ** 3);
        WF.decode(gF.rle, FF), CF.set(`${gF.x},${gF.y},${gF.z}`, FF), vF % ZF === ZF - 1 && await YF()
      }
      const qF = (FF, jF, pF) => FF * JF * JF + jF * JF + pF,
        yF = (FF, jF, pF) => {
          var HF, oF;
          const vF = Math.floor(FF / JF),
            WF = Math.floor(jF / JF),
            tF = Math.floor(pF / JF);
          return null !== (HF = null === (oF = CF.get(`${vF},${WF},${tF}`)) || void 0 === oF ? void 0 : oF[qF(FF - vF * JF, jF - WF * JF, pF - tF * JF)]) && void 0 !== HF ? HF : 0
        },
        DF = new Map,
        hF = [],
        OF = [];
      for (const [vF, WF] of zF.entries()) {
        const FF = CF.get(`${WF.x},${WF.y},${WF.z}`),
          pF = [WF.x * JF, WF.y * JF, WF.z * JF],
          HF = (jF, HF, oF) => jF < 0 || HF < 0 || oF < 0 || jF >= JF || HF >= JF || oF >= JF ? yF(pF[0] + jF, pF[1] + HF, pF[2] + oF) : FF[qF(jF, HF, oF)],
          oF = `${WF.x},${WF.z}`;
        let tF = DF.get(oF);
        void 0 === tF && (tF = {
          chunkX: WF.x,
          chunkZ: WF.z,
          heights: new Int32Array(JF * JF).fill(RF),
          colours: new Uint8Array(JF * JF * 3)
        }, DF.set(oF, tF));
        for (let vF = 0; vF < JF; vF++)
          for (let oF = 0; oF < JF; oF++)
            for (let WF = 0; WF < JF; WF++) {
              const KF = FF[qF(vF, oF, WF)];
              if (0 === KF) continue;
              const zF = pF[0] + vF,
                CF = pF[1] + oF,
                gF = pF[2] + WF,
                iF = jF(KF);
              if (null === iF) continue;
              const lF = WF * JF + vF;
              CF > tF.heights[lF] && (tF.heights[lF] = CF, tF.colours.set(iF, 3 * lF));
              !bF(KF) && (bF(HF(vF + 1, oF, WF)) || bF(HF(vF - 1, oF, WF)) || bF(HF(vF, oF + 1, WF)) || bF(HF(vF, oF - 1, WF)) || bF(HF(vF, oF, WF + 1)) || bF(HF(vF, oF, WF - 1))) && (hF.push(zF, CF, gF), OF.push(iF[0], iF[1], iF[2]))
            }
        vF % ZF === ZF - 1 && await YF()
      }
      if (0 === hF.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: oF.name,
        surface: {
          positions: Int32Array.from(hF),
          colours: Uint8Array.from(OF),
          count: hF.length / 3
        },
        columnTops: [...DF.values()]
      }
    }

    function bF(FF) {
      if (0 === FF) return !0;
      const jF = KF.i[FF];
      return void 0 === jF || jF.Ii || jF.transTex || !1 === jF.solid
    }

    function OF(FF) {
      let jF = 1 / 0,
        pF = -1 / 0,
        HF = 1 / 0,
        oF = -1 / 0;
      for (const {
          chunkX: lF,
          chunkZ: sF,
          heights: ZF
        }
        of FF) ZF.forEach(((FF, vF) => {
        if (FF === RF) return;
        const WF = lF * JF + vF % JF,
          tF = sF * JF + Math.floor(vF / JF);
        jF = Math.min(jF, WF), pF = Math.max(pF, WF), HF = Math.min(HF, tF), oF = Math.max(oF, tF)
      }));
      const vF = pF - jF + 1,
        WF = oF - HF + 1,
        tF = Math.max(1, Math.ceil(vF / yF), Math.ceil(WF / yF)),
        KF = Math.ceil(vF / tF),
        zF = Math.ceil(WF / tF),
        CF = document.createElement("canvas");
      CF.width = KF, CF.height = zF;
      const qF = CF.getContext("2d");
      if (!qF) throw new Error("Couldn't draw the schematic from above.");
      const gF = qF.createImageData(KF, zF),
        iF = new Int32Array(KF * zF).fill(RF);
      for (const {
          chunkX: lF,
          chunkZ: sF,
          heights: ZF,
          colours: yF
        }
        of FF) ZF.forEach(((FF, jF) => {
        const oF = lF * JF + jF % JF,
          vF = sF * JF + Math.floor(jF / JF),
          WF = Math.floor((vF - HF) / tF) * KF + Math.floor((pF - oF) / tF);
        FF === RF || FF <= iF[WF] || (iF[WF] = FF, gF.data.set(yF.subarray(3 * jF, 3 * jF + 3), 4 * WF), gF.data[4 * WF + 3] = 255)
      }));
      return qF.putImageData(gF, 0, 0), {
        maxX: pF,
        minZ: HF,
        width: KF * tF,
        depth: zF * tF,
        canvas: CF
      }
    }

    function YF() {
      return new Promise((FF => {
        setTimeout(FF, 0)
      }))
    }
  },
  41979: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF
    });
    var HF = pF(41981);
    async function oF() {
      const {
        averageColors: FF
      } = await pF.e(249).then((() => pF(36255)));
      return new HF.d(FF)
    }
  },
  41981: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF,
      e: () => WF
    });
    var HF = pF(10797);
    const oF = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      vF = [150, 150, 150],
      WF = -2147483648;
    class tF {
      constructor(FF) {
        this.averages = FF, this.byId = new Map
      }
      get(FF) {
        var jF, pF, WF, tF, KF;
        const zF = this.byId.get(FF);
        if (void 0 !== zF) return zF;
        const CF = null !== (jF = null === (pF = HF.i[FF]) || void 0 === pF ? void 0 : pF.name) && void 0 !== jF ? jF : "",
          qF = CF.split("|")[0],
          gF = null !== (WF = this.averages[CF]) && void 0 !== WF ? WF : this.averages[qF],
          iF = null !== (tF = null !== (KF = null === gF || void 0 === gF ? void 0 : gF[0]) && void 0 !== KF ? KF : oF[qF]) && void 0 !== tF ? tF : 0 === (null === gF || void 0 === gF ? void 0 : gF.length) ? null : vF;
        return this.byId.set(FF, iF), iF
      }
      getDrawnIds() {
        const FF = new Uint8Array(65536);
        for (let jF = 1; jF < 65536; jF++) void 0 !== HF.i[jF] && null !== this.get(jF) && (FF[jF] = 1);
        return FF
      }
      drawPixel(FF, jF, pF, HF, oF, vF) {
        const tF = function(FF, jF, pF) {
            const HF = FF - jF + (FF - pF);
            return Math.max(.65, Math.min(1.2, .97 + .055 * HF))
          }(HF, oF === WF ? HF : oF, vF === WF ? HF : vF),
          KF = this.get(pF);
        FF[jF] = KF[0] * tF, FF[jF + 1] = KF[1] * tF, FF[jF + 2] = KF[2] * tF, FF[jF + 3] = 255
      }
    }
  },
  10911: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      h: () => vF
    });
    var HF = pF(10849);
    const oF = "Air",
      vF = Object.freeze(new HF.c(oF, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);