export const id = 271;
export const ids = [271];
export const modules = {
  39230: (JJ, ZJ, cJ) => {
    var eJ = cJ(39232);

    function sJ(JJ) {
      for (var ZJ, cJ, sJ = 0, nJ = JJ.length, WJ = 0; WJ < JJ.length;) {
        for (ZJ = JJ[WJ], cJ = 0; WJ < nJ && JJ[WJ] === ZJ;) ++WJ, ++cJ;
        sJ += eJ.log2(cJ) / 7 | 0, sJ += eJ.log2(ZJ >>> 0) / 7 | 0, sJ += 2
      }
      return sJ
    }
    ZJ.size = sJ, ZJ.encode = function(JJ, ZJ) {
      ZJ || (ZJ = new Uint8Array(sJ(JJ)));
      for (var cJ, eJ, nJ = 0, WJ = ZJ.length, PJ = 0; PJ < JJ.length;) {
        for (cJ = JJ[PJ], eJ = 0; PJ < JJ.length && JJ[PJ] === cJ;) ++PJ, ++eJ;
        for (; nJ < WJ && eJ >= 128;) ZJ[nJ++] = 128 + (127 & eJ), eJ >>>= 7;
        if (nJ >= WJ) throw new Error("RLE buffer overflow");
        for (ZJ[nJ++] = eJ, cJ >>>= 0; nJ < WJ && cJ >= 128;) ZJ[nJ++] = 128 + (127 & cJ), cJ >>>= 7;
        if (nJ >= WJ) throw new Error("RLE buffer overflow");
        ZJ[nJ++] = cJ
      }
      return ZJ
    }, ZJ.decode = function(JJ, ZJ) {
      for (var cJ, eJ, sJ, nJ, WJ = ZJ.length, PJ = JJ.length, xJ = 0, FJ = 0; FJ < PJ;) {
        for (cJ = 0, eJ = 0; FJ < PJ && JJ[FJ] >= 128;) cJ += (127 & JJ[FJ++]) << eJ, eJ += 7;
        if (cJ += JJ[FJ++] << eJ, FJ >= PJ) throw new Error("RLE buffer underrun");
        if (xJ + cJ > WJ) throw new Error("Chunk buffer overflow");
        for (sJ = 0, eJ = 0; FJ < PJ && JJ[FJ] >= 128;) sJ += (127 & JJ[FJ++]) << eJ, eJ += 7;
        if (FJ >= PJ) throw new Error("RLE buffer underrun");
        for (sJ += JJ[FJ++] << eJ, nJ = 0; nJ < cJ; ++nJ) ZJ[xJ++] = sJ
      }
      return ZJ
    }
  },
  39232: (JJ, ZJ) => {
    function cJ(JJ) {
      var ZJ = 32;
      return (JJ &= -JJ) && ZJ--, 65535 & JJ && (ZJ -= 16), 16711935 & JJ && (ZJ -= 8), 252645135 & JJ && (ZJ -= 4), 858993459 & JJ && (ZJ -= 2), 1431655765 & JJ && (ZJ -= 1), ZJ
    }
    ZJ.INT_BITS = 32, ZJ.INT_MAX = 2147483647, ZJ.INT_MIN = -1 << 31, ZJ.sign = function(JJ) {
      return (JJ > 0) - (JJ < 0)
    }, ZJ.abs = function(JJ) {
      var ZJ = JJ >> 31;
      return (JJ ^ ZJ) - ZJ
    }, ZJ.min = function(JJ, ZJ) {
      return ZJ ^ (JJ ^ ZJ) & -(JJ < ZJ)
    }, ZJ.max = function(JJ, ZJ) {
      return JJ ^ (JJ ^ ZJ) & -(JJ < ZJ)
    }, ZJ.isPow2 = function(JJ) {
      return !(JJ & JJ - 1) && !!JJ
    }, ZJ.log2 = function(JJ) {
      var ZJ, cJ;
      return ZJ = (JJ > 65535) << 4, ZJ |= cJ = ((JJ >>>= ZJ) > 255) << 3, ZJ |= cJ = ((JJ >>>= cJ) > 15) << 2, (ZJ |= cJ = ((JJ >>>= cJ) > 3) << 1) | (JJ >>>= cJ) >> 1
    }, ZJ.log10 = function(JJ) {
      return JJ >= 1e9 ? 9 : JJ >= 1e8 ? 8 : JJ >= 1e7 ? 7 : JJ >= 1e6 ? 6 : JJ >= 1e5 ? 5 : JJ >= 1e4 ? 4 : JJ >= 1e3 ? 3 : JJ >= 100 ? 2 : JJ >= 10 ? 1 : 0
    }, ZJ.popCount = function(JJ) {
      return 16843009 * ((JJ = (858993459 & (JJ -= JJ >>> 1 & 1431655765)) + (JJ >>> 2 & 858993459)) + (JJ >>> 4) & 252645135) >>> 24
    }, ZJ.countTrailingZeros = cJ, ZJ.nextPow2 = function(JJ) {
      return JJ += 0 === JJ, --JJ, JJ |= JJ >>> 1, JJ |= JJ >>> 2, JJ |= JJ >>> 4, JJ |= JJ >>> 8, (JJ |= JJ >>> 16) + 1
    }, ZJ.prevPow2 = function(JJ) {
      return JJ |= JJ >>> 1, JJ |= JJ >>> 2, JJ |= JJ >>> 4, JJ |= JJ >>> 8, (JJ |= JJ >>> 16) - (JJ >>> 1)
    }, ZJ.parity = function(JJ) {
      return JJ ^= JJ >>> 16, JJ ^= JJ >>> 8, JJ ^= JJ >>> 4, 27030 >>> (JJ &= 15) & 1
    };
    var eJ = new Array(256);
    ! function(JJ) {
      for (var ZJ = 0; ZJ < 256; ++ZJ) {
        var cJ = ZJ,
          eJ = ZJ,
          sJ = 7;
        for (cJ >>>= 1; cJ; cJ >>>= 1) eJ <<= 1, eJ |= 1 & cJ, --sJ;
        JJ[ZJ] = eJ << sJ & 255
      }
    }(eJ), ZJ.reverse = function(JJ) {
      return eJ[255 & JJ] << 24 | eJ[JJ >>> 8 & 255] << 16 | eJ[JJ >>> 16 & 255] << 8 | eJ[JJ >>> 24 & 255]
    }, ZJ.interleave2 = function(JJ, ZJ) {
      return (JJ = 1431655765 & ((JJ = 858993459 & ((JJ = 252645135 & ((JJ = 16711935 & ((JJ &= 65535) | JJ << 8)) | JJ << 4)) | JJ << 2)) | JJ << 1)) | (ZJ = 1431655765 & ((ZJ = 858993459 & ((ZJ = 252645135 & ((ZJ = 16711935 & ((ZJ &= 65535) | ZJ << 8)) | ZJ << 4)) | ZJ << 2)) | ZJ << 1)) << 1
    }, ZJ.deinterleave2 = function(JJ, ZJ) {
      return (JJ = 65535 & ((JJ = 16711935 & ((JJ = 252645135 & ((JJ = 858993459 & ((JJ = JJ >>> ZJ & 1431655765) | JJ >>> 1)) | JJ >>> 2)) | JJ >>> 4)) | JJ >>> 16)) << 16 >> 16
    }, ZJ.interleave3 = function(JJ, ZJ, cJ) {
      return JJ = 1227133513 & ((JJ = 3272356035 & ((JJ = 251719695 & ((JJ = 4278190335 & ((JJ &= 1023) | JJ << 16)) | JJ << 8)) | JJ << 4)) | JJ << 2), (JJ |= (ZJ = 1227133513 & ((ZJ = 3272356035 & ((ZJ = 251719695 & ((ZJ = 4278190335 & ((ZJ &= 1023) | ZJ << 16)) | ZJ << 8)) | ZJ << 4)) | ZJ << 2)) << 1) | (cJ = 1227133513 & ((cJ = 3272356035 & ((cJ = 251719695 & ((cJ = 4278190335 & ((cJ &= 1023) | cJ << 16)) | cJ << 8)) | cJ << 4)) | cJ << 2)) << 2
    }, ZJ.deinterleave3 = function(JJ, ZJ) {
      return (JJ = 1023 & ((JJ = 4278190335 & ((JJ = 251719695 & ((JJ = 3272356035 & ((JJ = JJ >>> ZJ & 1227133513) | JJ >>> 2)) | JJ >>> 4)) | JJ >>> 8)) | JJ >>> 16)) << 22 >> 22
    }, ZJ.nextCombination = function(JJ) {
      var ZJ = JJ | JJ - 1;
      return ZJ + 1 | (~ZJ & -~ZJ) - 1 >>> cJ(JJ) + 1
    }
  },
  41777: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      emptyColumnHeight: () => jJ,
      loadHeatmapSchematic: () => IJ,
      readSchematicBlocks: () => wJ
    });
    var eJ = cJ(2507),
      sJ = cJ.n(eJ),
      nJ = cJ(2461),
      WJ = cJ(39230),
      PJ = cJ(186),
      xJ = cJ(5835),
      FJ = cJ(41125);
    const iJ = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      hJ = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: iJ
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: iJ
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...iJ, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      SJ = sJ().Type.forSchema({
        type: "record",
        fields: hJ
      }),
      RJ = sJ().Type.forSchema({
        type: "record",
        fields: [...hJ, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...iJ, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: iJ
          }
        }]
      }),
      CJ = 2,
      tJ = 6,
      gJ = 16,
      pJ = 4096,
      qJ = PJ.h.kh,
      jJ = -2147483648;
    async function IJ(JJ) {
      const ZJ = await (0, FJ.e)(),
        cJ = await wJ(new Uint8Array(await JJ.arrayBuffer()), (JJ => ZJ.get(JJ)));
      return {
        surface: cJ.surface,
        topDown: AJ(cJ.columnTops)
      }
    }
    async function wJ(JJ, ZJ) {
      var cJ;
      if (JJ.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const eJ = new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength).getUint32(0, !0);
      if (eJ > tJ) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const sJ = (eJ >= CJ ? RJ : SJ).decode(nJ.qh.from(JJ.subarray(4)), 0).value;
      if (!sJ) throw new Error("The file isn't a schematic.");
      if (0 === sJ.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const PJ = null !== (cJ = sJ.pasteOffset) && void 0 !== cJ ? cJ : {
          x: 0,
          y: 0,
          z: 0
        },
        xJ = [PJ.x, PJ.y, PJ.z].map((JJ => Math.floor(JJ / qJ))),
        FJ = sJ.chunkData.map((JJ => ({
          x: JJ.x + xJ[0],
          y: JJ.y + xJ[1],
          z: JJ.z + xJ[2],
          rle: JJ.rle
        }))),
        iJ = new Map;
      for (const [nJ, SJ] of FJ.entries()) {
        const JJ = new Uint16Array(qJ ** 3);
        WJ.decode(SJ.rle, JJ), iJ.set(`${SJ.x},${SJ.y},${SJ.z}`, JJ), nJ % gJ === gJ - 1 && await bJ()
      }
      const hJ = (JJ, ZJ, cJ) => JJ * qJ * qJ + ZJ * qJ + cJ,
        pJ = (JJ, ZJ, cJ) => {
          var eJ, sJ;
          const nJ = Math.floor(JJ / qJ),
            WJ = Math.floor(ZJ / qJ),
            PJ = Math.floor(cJ / qJ);
          return null !== (eJ = null === (sJ = iJ.get(`${nJ},${WJ},${PJ}`)) || void 0 === sJ ? void 0 : sJ[hJ(JJ - nJ * qJ, ZJ - WJ * qJ, cJ - PJ * qJ)]) && void 0 !== eJ ? eJ : 0
        },
        IJ = new Map,
        wJ = [],
        AJ = [];
      for (const [nJ, WJ] of FJ.entries()) {
        const JJ = iJ.get(`${WJ.x},${WJ.y},${WJ.z}`),
          cJ = [WJ.x * qJ, WJ.y * qJ, WJ.z * qJ],
          eJ = (ZJ, eJ, sJ) => ZJ < 0 || eJ < 0 || sJ < 0 || ZJ >= qJ || eJ >= qJ || sJ >= qJ ? pJ(cJ[0] + ZJ, cJ[1] + eJ, cJ[2] + sJ) : JJ[hJ(ZJ, eJ, sJ)],
          sJ = `${WJ.x},${WJ.z}`;
        let PJ = IJ.get(sJ);
        void 0 === PJ && (PJ = {
          chunkX: WJ.x,
          chunkZ: WJ.z,
          heights: new Int32Array(qJ * qJ).fill(jJ),
          colours: new Uint8Array(qJ * qJ * 3)
        }, IJ.set(sJ, PJ));
        for (let nJ = 0; nJ < qJ; nJ++)
          for (let sJ = 0; sJ < qJ; sJ++)
            for (let WJ = 0; WJ < qJ; WJ++) {
              const xJ = JJ[hJ(nJ, sJ, WJ)];
              if (0 === xJ) continue;
              const FJ = cJ[0] + nJ,
                iJ = cJ[1] + sJ,
                SJ = cJ[2] + WJ,
                RJ = ZJ(xJ);
              if (null === RJ) continue;
              const CJ = WJ * qJ + nJ;
              iJ > PJ.heights[CJ] && (PJ.heights[CJ] = iJ, PJ.colours.set(RJ, 3 * CJ));
              !LJ(xJ) && (LJ(eJ(nJ + 1, sJ, WJ)) || LJ(eJ(nJ - 1, sJ, WJ)) || LJ(eJ(nJ, sJ + 1, WJ)) || LJ(eJ(nJ, sJ - 1, WJ)) || LJ(eJ(nJ, sJ, WJ + 1)) || LJ(eJ(nJ, sJ, WJ - 1))) && (wJ.push(FJ, iJ, SJ), AJ.push(RJ[0], RJ[1], RJ[2]))
            }
        nJ % gJ === gJ - 1 && await bJ()
      }
      if (0 === wJ.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: sJ.name,
        surface: {
          positions: Int32Array.from(wJ),
          colours: Uint8Array.from(AJ),
          count: wJ.length / 3
        },
        columnTops: [...IJ.values()]
      }
    }

    function LJ(JJ) {
      if (0 === JJ) return !0;
      const ZJ = xJ.k[JJ];
      return void 0 === ZJ || ZJ.BR || ZJ.transTex || !1 === ZJ.solid
    }

    function AJ(JJ) {
      let ZJ = 1 / 0,
        cJ = -1 / 0,
        eJ = 1 / 0,
        sJ = -1 / 0;
      for (const {
          chunkX: CJ,
          chunkZ: tJ,
          heights: gJ
        }
        of JJ) gJ.forEach(((JJ, nJ) => {
        if (JJ === jJ) return;
        const WJ = CJ * qJ + nJ % qJ,
          PJ = tJ * qJ + Math.floor(nJ / qJ);
        ZJ = Math.min(ZJ, WJ), cJ = Math.max(cJ, WJ), eJ = Math.min(eJ, PJ), sJ = Math.max(sJ, PJ)
      }));
      const nJ = cJ - ZJ + 1,
        WJ = sJ - eJ + 1,
        PJ = Math.max(1, Math.ceil(nJ / pJ), Math.ceil(WJ / pJ)),
        xJ = Math.ceil(nJ / PJ),
        FJ = Math.ceil(WJ / PJ),
        iJ = document.createElement("canvas");
      iJ.width = xJ, iJ.height = FJ;
      const hJ = iJ.getContext("2d");
      if (!hJ) throw new Error("Couldn't draw the schematic from above.");
      const SJ = hJ.createImageData(xJ, FJ),
        RJ = new Int32Array(xJ * FJ).fill(jJ);
      for (const {
          chunkX: CJ,
          chunkZ: tJ,
          heights: gJ,
          colours: pJ
        }
        of JJ) gJ.forEach(((JJ, ZJ) => {
        const sJ = CJ * qJ + ZJ % qJ,
          nJ = tJ * qJ + Math.floor(ZJ / qJ),
          WJ = Math.floor((nJ - eJ) / PJ) * xJ + Math.floor((cJ - sJ) / PJ);
        JJ === jJ || JJ <= RJ[WJ] || (RJ[WJ] = JJ, SJ.data.set(pJ.subarray(3 * ZJ, 3 * ZJ + 3), 4 * WJ), SJ.data[4 * WJ + 3] = 255)
      }));
      return hJ.putImageData(SJ, 0, 0), {
        maxX: cJ,
        minZ: eJ,
        width: xJ * PJ,
        depth: FJ * PJ,
        canvas: iJ
      }
    }

    function bJ() {
      return new Promise((JJ => {
        setTimeout(JJ, 0)
      }))
    }
  },
  41125: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(41127);
    async function sJ() {
      const {
        averageColors: JJ
      } = await cJ.e(235).then((() => cJ(35566)));
      return new eJ.b(JJ)
    }
  },
  41127: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ,
      c: () => WJ
    });
    var eJ = cJ(5835);
    const sJ = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      nJ = [150, 150, 150],
      WJ = -2147483648;
    class PJ {
      constructor(JJ) {
        this.averages = JJ, this.byId = new Map
      }
      get(JJ) {
        var ZJ, cJ, WJ, PJ, xJ;
        const FJ = this.byId.get(JJ);
        if (void 0 !== FJ) return FJ;
        const iJ = null !== (ZJ = null === (cJ = eJ.k[JJ]) || void 0 === cJ ? void 0 : cJ.name) && void 0 !== ZJ ? ZJ : "",
          hJ = iJ.split("|")[0],
          SJ = null !== (WJ = this.averages[iJ]) && void 0 !== WJ ? WJ : this.averages[hJ],
          RJ = null !== (PJ = null !== (xJ = null === SJ || void 0 === SJ ? void 0 : SJ[0]) && void 0 !== xJ ? xJ : sJ[hJ]) && void 0 !== PJ ? PJ : 0 === (null === SJ || void 0 === SJ ? void 0 : SJ.length) ? null : nJ;
        return this.byId.set(JJ, RJ), RJ
      }
      getDrawnIds() {
        const JJ = new Uint8Array(65536);
        for (let ZJ = 1; ZJ < 65536; ZJ++) void 0 !== eJ.k[ZJ] && null !== this.get(ZJ) && (JJ[ZJ] = 1);
        return JJ
      }
      drawPixel(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const PJ = function(JJ, ZJ, cJ) {
            const eJ = JJ - ZJ + (JJ - cJ);
            return Math.max(.65, Math.min(1.2, .97 + .055 * eJ))
          }(eJ, sJ === WJ ? eJ : sJ, nJ === WJ ? eJ : nJ),
          xJ = this.get(cJ);
        JJ[ZJ] = xJ[0] * PJ, JJ[ZJ + 1] = xJ[1] * PJ, JJ[ZJ + 2] = xJ[2] * PJ, JJ[ZJ + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);