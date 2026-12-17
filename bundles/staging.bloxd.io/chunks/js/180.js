export const id = 180;
export const ids = [180];
export const modules = {
  43346: (UU, jU, eU) => {
    var nU = eU(43351);

    function FU(UU) {
      for (var jU, eU, FU = 0, OU = UU.length, pU = 0; pU < UU.length;) {
        for (jU = UU[pU], eU = 0; pU < OU && UU[pU] === jU;) ++pU, ++eU;
        FU += nU.log2(eU) / 7 | 0, FU += nU.log2(jU >>> 0) / 7 | 0, FU += 2
      }
      return FU
    }
    jU.size = FU, jU.encode = function(UU, jU) {
      jU || (jU = new Uint8Array(FU(UU)));
      for (var eU, nU, OU = 0, pU = jU.length, KU = 0; KU < UU.length;) {
        for (eU = UU[KU], nU = 0; KU < UU.length && UU[KU] === eU;) ++KU, ++nU;
        for (; OU < pU && nU >= 128;) jU[OU++] = 128 + (127 & nU), nU >>>= 7;
        if (OU >= pU) throw new Error("RLE buffer overflow");
        for (jU[OU++] = nU, eU >>>= 0; OU < pU && eU >= 128;) jU[OU++] = 128 + (127 & eU), eU >>>= 7;
        if (OU >= pU) throw new Error("RLE buffer overflow");
        jU[OU++] = eU
      }
      return jU
    }, jU.decode = function(UU, jU) {
      for (var eU, nU, FU, OU, pU = jU.length, KU = UU.length, TU = 0, wU = 0; wU < KU;) {
        for (eU = 0, nU = 0; wU < KU && UU[wU] >= 128;) eU += (127 & UU[wU++]) << nU, nU += 7;
        if (eU += UU[wU++] << nU, wU >= KU) throw new Error("RLE buffer underrun");
        if (TU + eU > pU) throw new Error("Chunk buffer overflow");
        for (FU = 0, nU = 0; wU < KU && UU[wU] >= 128;) FU += (127 & UU[wU++]) << nU, nU += 7;
        if (wU >= KU) throw new Error("RLE buffer underrun");
        for (FU += UU[wU++] << nU, OU = 0; OU < eU; ++OU) jU[TU++] = FU
      }
      return jU
    }
  },
  43351: (UU, jU) => {
    function eU(UU) {
      var jU = 32;
      return (UU &= -UU) && jU--, 65535 & UU && (jU -= 16), 16711935 & UU && (jU -= 8), 252645135 & UU && (jU -= 4), 858993459 & UU && (jU -= 2), 1431655765 & UU && (jU -= 1), jU
    }
    jU.INT_BITS = 32, jU.INT_MAX = 2147483647, jU.INT_MIN = -1 << 31, jU.sign = function(UU) {
      return (UU > 0) - (UU < 0)
    }, jU.abs = function(UU) {
      var jU = UU >> 31;
      return (UU ^ jU) - jU
    }, jU.min = function(UU, jU) {
      return jU ^ (UU ^ jU) & -(UU < jU)
    }, jU.max = function(UU, jU) {
      return UU ^ (UU ^ jU) & -(UU < jU)
    }, jU.isPow2 = function(UU) {
      return !(UU & UU - 1) && !!UU
    }, jU.log2 = function(UU) {
      var jU, eU;
      return jU = (UU > 65535) << 4, jU |= eU = ((UU >>>= jU) > 255) << 3, jU |= eU = ((UU >>>= eU) > 15) << 2, (jU |= eU = ((UU >>>= eU) > 3) << 1) | (UU >>>= eU) >> 1
    }, jU.log10 = function(UU) {
      return UU >= 1e9 ? 9 : UU >= 1e8 ? 8 : UU >= 1e7 ? 7 : UU >= 1e6 ? 6 : UU >= 1e5 ? 5 : UU >= 1e4 ? 4 : UU >= 1e3 ? 3 : UU >= 100 ? 2 : UU >= 10 ? 1 : 0
    }, jU.popCount = function(UU) {
      return 16843009 * ((UU = (858993459 & (UU -= UU >>> 1 & 1431655765)) + (UU >>> 2 & 858993459)) + (UU >>> 4) & 252645135) >>> 24
    }, jU.countTrailingZeros = eU, jU.nextPow2 = function(UU) {
      return UU += 0 === UU, --UU, UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) + 1
    }, jU.prevPow2 = function(UU) {
      return UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) - (UU >>> 1)
    }, jU.parity = function(UU) {
      return UU ^= UU >>> 16, UU ^= UU >>> 8, UU ^= UU >>> 4, 27030 >>> (UU &= 15) & 1
    };
    var nU = new Array(256);
    ! function(UU) {
      for (var jU = 0; jU < 256; ++jU) {
        var eU = jU,
          nU = jU,
          FU = 7;
        for (eU >>>= 1; eU; eU >>>= 1) nU <<= 1, nU |= 1 & eU, --FU;
        UU[jU] = nU << FU & 255
      }
    }(nU), jU.reverse = function(UU) {
      return nU[255 & UU] << 24 | nU[UU >>> 8 & 255] << 16 | nU[UU >>> 16 & 255] << 8 | nU[UU >>> 24 & 255]
    }, jU.interleave2 = function(UU, jU) {
      return (UU = 1431655765 & ((UU = 858993459 & ((UU = 252645135 & ((UU = 16711935 & ((UU &= 65535) | UU << 8)) | UU << 4)) | UU << 2)) | UU << 1)) | (jU = 1431655765 & ((jU = 858993459 & ((jU = 252645135 & ((jU = 16711935 & ((jU &= 65535) | jU << 8)) | jU << 4)) | jU << 2)) | jU << 1)) << 1
    }, jU.deinterleave2 = function(UU, jU) {
      return (UU = 65535 & ((UU = 16711935 & ((UU = 252645135 & ((UU = 858993459 & ((UU = UU >>> jU & 1431655765) | UU >>> 1)) | UU >>> 2)) | UU >>> 4)) | UU >>> 16)) << 16 >> 16
    }, jU.interleave3 = function(UU, jU, eU) {
      return UU = 1227133513 & ((UU = 3272356035 & ((UU = 251719695 & ((UU = 4278190335 & ((UU &= 1023) | UU << 16)) | UU << 8)) | UU << 4)) | UU << 2), (UU |= (jU = 1227133513 & ((jU = 3272356035 & ((jU = 251719695 & ((jU = 4278190335 & ((jU &= 1023) | jU << 16)) | jU << 8)) | jU << 4)) | jU << 2)) << 1) | (eU = 1227133513 & ((eU = 3272356035 & ((eU = 251719695 & ((eU = 4278190335 & ((eU &= 1023) | eU << 16)) | eU << 8)) | eU << 4)) | eU << 2)) << 2
    }, jU.deinterleave3 = function(UU, jU) {
      return (UU = 1023 & ((UU = 4278190335 & ((UU = 251719695 & ((UU = 3272356035 & ((UU = UU >>> jU & 1227133513) | UU >>> 2)) | UU >>> 4)) | UU >>> 8)) | UU >>> 16)) << 22 >> 22
    }, jU.nextCombination = function(UU) {
      var jU = UU | UU - 1;
      return jU + 1 | (~jU & -~jU) - 1 >>> eU(UU) + 1
    }
  },
  43339: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      emptyColumnHeight: () => tU,
      loadHeatmapSchematic: () => HU,
      readSchematicBlocks: () => DU
    });
    var nU = eU(3538),
      FU = eU.n(nU),
      OU = eU(3504),
      pU = eU(43346),
      KU = eU(938),
      TU = eU(9945),
      wU = eU(43358);
    const qU = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      uU = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: qU
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: qU
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...qU, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      AU = FU().Type.forSchema({
        type: "record",
        fields: uU
      }),
      lU = FU().Type.forSchema({
        type: "record",
        fields: [...uU, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...qU, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: qU
          }
        }]
      }),
      JU = 2,
      WU = 6,
      aU = 16,
      zU = 4096,
      fU = KU.g.ou,
      tU = -2147483648;
    async function HU(UU) {
      const jU = await (0, wU.b)(),
        eU = await DU(new Uint8Array(await UU.arrayBuffer()), (UU => jU.get(UU)));
      return {
        surface: eU.surface,
        topDown: LU(eU.columnTops)
      }
    }
    async function DU(UU, jU) {
      var eU;
      if (UU.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const nU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength).getUint32(0, !0);
      if (nU > WU) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const FU = (nU >= JU ? lU : AU).decode(OU.lu.from(UU.subarray(4)), 0).value;
      if (!FU) throw new Error("The file isn't a schematic.");
      if (0 === FU.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const KU = null !== (eU = FU.pasteOffset) && void 0 !== eU ? eU : {
          x: 0,
          y: 0,
          z: 0
        },
        TU = [KU.x, KU.y, KU.z].map((UU => Math.floor(UU / fU))),
        wU = FU.chunkData.map((UU => ({
          x: UU.x + TU[0],
          y: UU.y + TU[1],
          z: UU.z + TU[2],
          rle: UU.rle
        }))),
        qU = new Map;
      for (const [OU, AU] of wU.entries()) {
        const UU = new Uint16Array(fU ** 3);
        pU.decode(AU.rle, UU), qU.set(`${AU.x},${AU.y},${AU.z}`, UU), OU % aU === aU - 1 && await SU()
      }
      const uU = (UU, jU, eU) => UU * fU * fU + jU * fU + eU,
        zU = (UU, jU, eU) => {
          var nU, FU;
          const OU = Math.floor(UU / fU),
            pU = Math.floor(jU / fU),
            KU = Math.floor(eU / fU);
          return null !== (nU = null === (FU = qU.get(`${OU},${pU},${KU}`)) || void 0 === FU ? void 0 : FU[uU(UU - OU * fU, jU - pU * fU, eU - KU * fU)]) && void 0 !== nU ? nU : 0
        },
        HU = new Map,
        DU = [],
        LU = [];
      for (const [OU, pU] of wU.entries()) {
        const UU = qU.get(`${pU.x},${pU.y},${pU.z}`),
          eU = [pU.x * fU, pU.y * fU, pU.z * fU],
          nU = (jU, nU, FU) => jU < 0 || nU < 0 || FU < 0 || jU >= fU || nU >= fU || FU >= fU ? zU(eU[0] + jU, eU[1] + nU, eU[2] + FU) : UU[uU(jU, nU, FU)],
          FU = `${pU.x},${pU.z}`;
        let KU = HU.get(FU);
        void 0 === KU && (KU = {
          chunkX: pU.x,
          chunkZ: pU.z,
          heights: new Int32Array(fU * fU).fill(tU),
          colours: new Uint8Array(fU * fU * 3)
        }, HU.set(FU, KU));
        for (let OU = 0; OU < fU; OU++)
          for (let FU = 0; FU < fU; FU++)
            for (let pU = 0; pU < fU; pU++) {
              const TU = UU[uU(OU, FU, pU)];
              if (0 === TU) continue;
              const wU = eU[0] + OU,
                qU = eU[1] + FU,
                AU = eU[2] + pU,
                lU = jU(TU);
              if (null === lU) continue;
              const JU = pU * fU + OU;
              qU > KU.heights[JU] && (KU.heights[JU] = qU, KU.colours.set(lU, 3 * JU));
              !RU(TU) && (RU(nU(OU + 1, FU, pU)) || RU(nU(OU - 1, FU, pU)) || RU(nU(OU, FU + 1, pU)) || RU(nU(OU, FU - 1, pU)) || RU(nU(OU, FU, pU + 1)) || RU(nU(OU, FU, pU - 1))) && (DU.push(wU, qU, AU), LU.push(lU[0], lU[1], lU[2]))
            }
        OU % aU === aU - 1 && await SU()
      }
      if (0 === DU.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: FU.name,
        surface: {
          positions: Int32Array.from(DU),
          colours: Uint8Array.from(LU),
          count: DU.length / 3
        },
        columnTops: [...HU.values()]
      }
    }

    function RU(UU) {
      if (0 === UU) return !0;
      const jU = TU.j[UU];
      return void 0 === jU || jU.FA || jU.transTex || !1 === jU.solid
    }

    function LU(UU) {
      let jU = 1 / 0,
        eU = -1 / 0,
        nU = 1 / 0,
        FU = -1 / 0;
      for (const {
          chunkX: JU,
          chunkZ: WU,
          heights: aU
        }
        of UU) aU.forEach(((UU, OU) => {
        if (UU === tU) return;
        const pU = JU * fU + OU % fU,
          KU = WU * fU + Math.floor(OU / fU);
        jU = Math.min(jU, pU), eU = Math.max(eU, pU), nU = Math.min(nU, KU), FU = Math.max(FU, KU)
      }));
      const OU = eU - jU + 1,
        pU = FU - nU + 1,
        KU = Math.max(1, Math.ceil(OU / zU), Math.ceil(pU / zU)),
        TU = Math.ceil(OU / KU),
        wU = Math.ceil(pU / KU),
        qU = document.createElement("canvas");
      qU.width = TU, qU.height = wU;
      const uU = qU.getContext("2d");
      if (!uU) throw new Error("Couldn't draw the schematic from above.");
      const AU = uU.createImageData(TU, wU),
        lU = new Int32Array(TU * wU).fill(tU);
      for (const {
          chunkX: JU,
          chunkZ: WU,
          heights: aU,
          colours: zU
        }
        of UU) aU.forEach(((UU, jU) => {
        const FU = JU * fU + jU % fU,
          OU = WU * fU + Math.floor(jU / fU),
          pU = Math.floor((OU - nU) / KU) * TU + Math.floor((eU - FU) / KU);
        UU === tU || UU <= lU[pU] || (lU[pU] = UU, AU.data.set(zU.subarray(3 * jU, 3 * jU + 3), 4 * pU), AU.data[4 * pU + 3] = 255)
      }));
      return uU.putImageData(AU, 0, 0), {
        maxX: eU,
        minZ: nU,
        width: TU * KU,
        depth: wU * KU,
        canvas: qU
      }
    }

    function SU() {
      return new Promise((UU => {
        setTimeout(UU, 0)
      }))
    }
  },
  43358: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(43360);
    async function FU() {
      const {
        averageColors: UU
      } = await eU.e(10).then((() => eU(39671)));
      return new nU.c(UU)
    }
  },
  43360: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      e: () => pU
    });
    var nU = eU(9945);
    const FU = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      OU = [150, 150, 150],
      pU = -2147483648;
    class KU {
      constructor(UU) {
        this.averages = UU, this.byId = new Map
      }
      get(UU) {
        var jU, eU, pU, KU, TU;
        const wU = this.byId.get(UU);
        if (void 0 !== wU) return wU;
        const qU = null !== (jU = null === (eU = nU.j[UU]) || void 0 === eU ? void 0 : eU.name) && void 0 !== jU ? jU : "",
          uU = qU.split("|")[0],
          AU = null !== (pU = this.averages[qU]) && void 0 !== pU ? pU : this.averages[uU],
          lU = null !== (KU = null !== (TU = null === AU || void 0 === AU ? void 0 : AU[0]) && void 0 !== TU ? TU : FU[uU]) && void 0 !== KU ? KU : 0 === (null === AU || void 0 === AU ? void 0 : AU.length) ? null : OU;
        return this.byId.set(UU, lU), lU
      }
      getDrawnIds() {
        const UU = new Uint8Array(65536);
        for (let jU = 1; jU < 65536; jU++) void 0 !== nU.j[jU] && null !== this.get(jU) && (UU[jU] = 1);
        return UU
      }
      drawPixel(UU, jU, eU, nU, FU, OU) {
        const KU = function(UU, jU, eU) {
            const nU = UU - jU + (UU - eU);
            return Math.max(.65, Math.min(1.2, .97 + .055 * nU))
          }(nU, FU === pU ? nU : FU, OU === pU ? nU : OU),
          TU = this.get(eU);
        UU[jU] = TU[0] * KU, UU[jU + 1] = TU[1] * KU, UU[jU + 2] = TU[2] * KU, UU[jU + 3] = 255
      }
    }
  },
  10072: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU,
      d: () => OU
    });
    var nU = eU(9986);
    const FU = "Air",
      OU = Object.freeze(new nU.f(FU, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);