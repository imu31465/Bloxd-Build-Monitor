export const id = 227;
export const ids = [227];
export const modules = {
  41041: (UU, uU, FU) => {
    var tU = FU(41044);

    function aU(UU) {
      for (var uU, FU, aU = 0, gU = UU.length, pU = 0; pU < UU.length;) {
        for (uU = UU[pU], FU = 0; pU < gU && UU[pU] === uU;) ++pU, ++FU;
        aU += tU.log2(FU) / 7 | 0, aU += tU.log2(uU >>> 0) / 7 | 0, aU += 2
      }
      return aU
    }
    uU.size = aU, uU.encode = function(UU, uU) {
      uU || (uU = new Uint8Array(aU(UU)));
      for (var FU, tU, gU = 0, pU = uU.length, nU = 0; nU < UU.length;) {
        for (FU = UU[nU], tU = 0; nU < UU.length && UU[nU] === FU;) ++nU, ++tU;
        for (; gU < pU && tU >= 128;) uU[gU++] = 128 + (127 & tU), tU >>>= 7;
        if (gU >= pU) throw new Error("RLE buffer overflow");
        for (uU[gU++] = tU, FU >>>= 0; gU < pU && FU >= 128;) uU[gU++] = 128 + (127 & FU), FU >>>= 7;
        if (gU >= pU) throw new Error("RLE buffer overflow");
        uU[gU++] = FU
      }
      return uU
    }, uU.decode = function(UU, uU) {
      for (var FU, tU, aU, gU, pU = uU.length, nU = UU.length, NU = 0, dU = 0; dU < nU;) {
        for (FU = 0, tU = 0; dU < nU && UU[dU] >= 128;) FU += (127 & UU[dU++]) << tU, tU += 7;
        if (FU += UU[dU++] << tU, dU >= nU) throw new Error("RLE buffer underrun");
        if (NU + FU > pU) throw new Error("Chunk buffer overflow");
        for (aU = 0, tU = 0; dU < nU && UU[dU] >= 128;) aU += (127 & UU[dU++]) << tU, tU += 7;
        if (dU >= nU) throw new Error("RLE buffer underrun");
        for (aU += UU[dU++] << tU, gU = 0; gU < FU; ++gU) uU[NU++] = aU
      }
      return uU
    }
  },
  41044: (UU, uU) => {
    function FU(UU) {
      var uU = 32;
      return (UU &= -UU) && uU--, 65535 & UU && (uU -= 16), 16711935 & UU && (uU -= 8), 252645135 & UU && (uU -= 4), 858993459 & UU && (uU -= 2), 1431655765 & UU && (uU -= 1), uU
    }
    uU.INT_BITS = 32, uU.INT_MAX = 2147483647, uU.INT_MIN = -1 << 31, uU.sign = function(UU) {
      return (UU > 0) - (UU < 0)
    }, uU.abs = function(UU) {
      var uU = UU >> 31;
      return (UU ^ uU) - uU
    }, uU.min = function(UU, uU) {
      return uU ^ (UU ^ uU) & -(UU < uU)
    }, uU.max = function(UU, uU) {
      return UU ^ (UU ^ uU) & -(UU < uU)
    }, uU.isPow2 = function(UU) {
      return !(UU & UU - 1) && !!UU
    }, uU.log2 = function(UU) {
      var uU, FU;
      return uU = (UU > 65535) << 4, uU |= FU = ((UU >>>= uU) > 255) << 3, uU |= FU = ((UU >>>= FU) > 15) << 2, (uU |= FU = ((UU >>>= FU) > 3) << 1) | (UU >>>= FU) >> 1
    }, uU.log10 = function(UU) {
      return UU >= 1e9 ? 9 : UU >= 1e8 ? 8 : UU >= 1e7 ? 7 : UU >= 1e6 ? 6 : UU >= 1e5 ? 5 : UU >= 1e4 ? 4 : UU >= 1e3 ? 3 : UU >= 100 ? 2 : UU >= 10 ? 1 : 0
    }, uU.popCount = function(UU) {
      return 16843009 * ((UU = (858993459 & (UU -= UU >>> 1 & 1431655765)) + (UU >>> 2 & 858993459)) + (UU >>> 4) & 252645135) >>> 24
    }, uU.countTrailingZeros = FU, uU.nextPow2 = function(UU) {
      return UU += 0 === UU, --UU, UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) + 1
    }, uU.prevPow2 = function(UU) {
      return UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) - (UU >>> 1)
    }, uU.parity = function(UU) {
      return UU ^= UU >>> 16, UU ^= UU >>> 8, UU ^= UU >>> 4, 27030 >>> (UU &= 15) & 1
    };
    var tU = new Array(256);
    ! function(UU) {
      for (var uU = 0; uU < 256; ++uU) {
        var FU = uU,
          tU = uU,
          aU = 7;
        for (FU >>>= 1; FU; FU >>>= 1) tU <<= 1, tU |= 1 & FU, --aU;
        UU[uU] = tU << aU & 255
      }
    }(tU), uU.reverse = function(UU) {
      return tU[255 & UU] << 24 | tU[UU >>> 8 & 255] << 16 | tU[UU >>> 16 & 255] << 8 | tU[UU >>> 24 & 255]
    }, uU.interleave2 = function(UU, uU) {
      return (UU = 1431655765 & ((UU = 858993459 & ((UU = 252645135 & ((UU = 16711935 & ((UU &= 65535) | UU << 8)) | UU << 4)) | UU << 2)) | UU << 1)) | (uU = 1431655765 & ((uU = 858993459 & ((uU = 252645135 & ((uU = 16711935 & ((uU &= 65535) | uU << 8)) | uU << 4)) | uU << 2)) | uU << 1)) << 1
    }, uU.deinterleave2 = function(UU, uU) {
      return (UU = 65535 & ((UU = 16711935 & ((UU = 252645135 & ((UU = 858993459 & ((UU = UU >>> uU & 1431655765) | UU >>> 1)) | UU >>> 2)) | UU >>> 4)) | UU >>> 16)) << 16 >> 16
    }, uU.interleave3 = function(UU, uU, FU) {
      return UU = 1227133513 & ((UU = 3272356035 & ((UU = 251719695 & ((UU = 4278190335 & ((UU &= 1023) | UU << 16)) | UU << 8)) | UU << 4)) | UU << 2), (UU |= (uU = 1227133513 & ((uU = 3272356035 & ((uU = 251719695 & ((uU = 4278190335 & ((uU &= 1023) | uU << 16)) | uU << 8)) | uU << 4)) | uU << 2)) << 1) | (FU = 1227133513 & ((FU = 3272356035 & ((FU = 251719695 & ((FU = 4278190335 & ((FU &= 1023) | FU << 16)) | FU << 8)) | FU << 4)) | FU << 2)) << 2
    }, uU.deinterleave3 = function(UU, uU) {
      return (UU = 1023 & ((UU = 4278190335 & ((UU = 251719695 & ((UU = 3272356035 & ((UU = UU >>> uU & 1227133513) | UU >>> 2)) | UU >>> 4)) | UU >>> 8)) | UU >>> 16)) << 22 >> 22
    }, uU.nextCombination = function(UU) {
      var uU = UU | UU - 1;
      return uU + 1 | (~uU & -~uU) - 1 >>> FU(UU) + 1
    }
  },
  43596: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      emptyColumnHeight: () => CU,
      loadHeatmapSchematic: () => vU,
      readSchematicBlocks: () => iU
    });
    var tU = FU(2948),
      aU = FU.n(tU),
      gU = FU(2899),
      pU = FU(41041),
      nU = FU(221),
      NU = FU(11314),
      dU = FU(42973);
    const AU = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      oU = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: AU
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: AU
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...AU, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      WU = aU().Type.forSchema({
        type: "record",
        fields: oU
      }),
      KU = aU().Type.forSchema({
        type: "record",
        fields: [...oU, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...AU, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: AU
          }
        }]
      }),
      xU = 2,
      LU = 6,
      eU = 16,
      bU = 4096,
      qU = nU.e.Eo,
      CU = -2147483648;
    async function vU(UU) {
      const uU = await (0, dU.e)(),
        FU = await iU(new Uint8Array(await UU.arrayBuffer()), (UU => uU.get(UU)));
      return {
        surface: FU.surface,
        topDown: GU(FU.columnTops)
      }
    }
    async function iU(UU, uU) {
      var FU;
      if (UU.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const tU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength).getUint32(0, !0);
      if (tU > LU) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const aU = (tU >= xU ? KU : WU).decode(gU.po.from(UU.subarray(4)), 0).value;
      if (!aU) throw new Error("The file isn't a schematic.");
      if (0 === aU.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const nU = null !== (FU = aU.pasteOffset) && void 0 !== FU ? FU : {
          x: 0,
          y: 0,
          z: 0
        },
        NU = [nU.x, nU.y, nU.z].map((UU => Math.floor(UU / qU))),
        dU = aU.chunkData.map((UU => ({
          x: UU.x + NU[0],
          y: UU.y + NU[1],
          z: UU.z + NU[2],
          rle: UU.rle
        }))),
        AU = new Map;
      for (const [gU, WU] of dU.entries()) {
        const UU = new Uint16Array(qU ** 3);
        pU.decode(WU.rle, UU), AU.set(`${WU.x},${WU.y},${WU.z}`, UU), gU % eU === eU - 1 && await PU()
      }
      const oU = (UU, uU, FU) => UU * qU * qU + uU * qU + FU,
        bU = (UU, uU, FU) => {
          var tU, aU;
          const gU = Math.floor(UU / qU),
            pU = Math.floor(uU / qU),
            nU = Math.floor(FU / qU);
          return null !== (tU = null === (aU = AU.get(`${gU},${pU},${nU}`)) || void 0 === aU ? void 0 : aU[oU(UU - gU * qU, uU - pU * qU, FU - nU * qU)]) && void 0 !== tU ? tU : 0
        },
        vU = new Map,
        iU = [],
        GU = [];
      for (const [gU, pU] of dU.entries()) {
        const UU = AU.get(`${pU.x},${pU.y},${pU.z}`),
          FU = [pU.x * qU, pU.y * qU, pU.z * qU],
          tU = (uU, tU, aU) => uU < 0 || tU < 0 || aU < 0 || uU >= qU || tU >= qU || aU >= qU ? bU(FU[0] + uU, FU[1] + tU, FU[2] + aU) : UU[oU(uU, tU, aU)],
          aU = `${pU.x},${pU.z}`;
        let nU = vU.get(aU);
        void 0 === nU && (nU = {
          chunkX: pU.x,
          chunkZ: pU.z,
          heights: new Int32Array(qU * qU).fill(CU),
          colours: new Uint8Array(qU * qU * 3)
        }, vU.set(aU, nU));
        for (let gU = 0; gU < qU; gU++)
          for (let aU = 0; aU < qU; aU++)
            for (let pU = 0; pU < qU; pU++) {
              const NU = UU[oU(gU, aU, pU)];
              if (0 === NU) continue;
              const dU = FU[0] + gU,
                AU = FU[1] + aU,
                WU = FU[2] + pU,
                KU = uU(NU);
              if (null === KU) continue;
              const xU = pU * qU + gU;
              AU > nU.heights[xU] && (nU.heights[xU] = AU, nU.colours.set(KU, 3 * xU));
              !sU(NU) && (sU(tU(gU + 1, aU, pU)) || sU(tU(gU - 1, aU, pU)) || sU(tU(gU, aU + 1, pU)) || sU(tU(gU, aU - 1, pU)) || sU(tU(gU, aU, pU + 1)) || sU(tU(gU, aU, pU - 1))) && (iU.push(dU, AU, WU), GU.push(KU[0], KU[1], KU[2]))
            }
        gU % eU === eU - 1 && await PU()
      }
      if (0 === iU.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: aU.name,
        surface: {
          positions: Int32Array.from(iU),
          colours: Uint8Array.from(GU),
          count: iU.length / 3
        },
        columnTops: [...vU.values()]
      }
    }

    function sU(UU) {
      if (0 === UU) return !0;
      const uU = NU.j[UU];
      return void 0 === uU || uU.ZK || uU.transTex || !1 === uU.solid
    }

    function GU(UU) {
      let uU = 1 / 0,
        FU = -1 / 0,
        tU = 1 / 0,
        aU = -1 / 0;
      for (const {
          chunkX: xU,
          chunkZ: LU,
          heights: eU
        }
        of UU) eU.forEach(((UU, gU) => {
        if (UU === CU) return;
        const pU = xU * qU + gU % qU,
          nU = LU * qU + Math.floor(gU / qU);
        uU = Math.min(uU, pU), FU = Math.max(FU, pU), tU = Math.min(tU, nU), aU = Math.max(aU, nU)
      }));
      const gU = FU - uU + 1,
        pU = aU - tU + 1,
        nU = Math.max(1, Math.ceil(gU / bU), Math.ceil(pU / bU)),
        NU = Math.ceil(gU / nU),
        dU = Math.ceil(pU / nU),
        AU = document.createElement("canvas");
      AU.width = NU, AU.height = dU;
      const oU = AU.getContext("2d");
      if (!oU) throw new Error("Couldn't draw the schematic from above.");
      const WU = oU.createImageData(NU, dU),
        KU = new Int32Array(NU * dU).fill(CU);
      for (const {
          chunkX: xU,
          chunkZ: LU,
          heights: eU,
          colours: bU
        }
        of UU) eU.forEach(((UU, uU) => {
        const aU = xU * qU + uU % qU,
          gU = LU * qU + Math.floor(uU / qU),
          pU = Math.floor((gU - tU) / nU) * NU + Math.floor((FU - aU) / nU);
        UU === CU || UU <= KU[pU] || (KU[pU] = UU, WU.data.set(bU.subarray(3 * uU, 3 * uU + 3), 4 * pU), WU.data[4 * pU + 3] = 255)
      }));
      return oU.putImageData(WU, 0, 0), {
        maxX: FU,
        minZ: tU,
        width: NU * nU,
        depth: dU * nU,
        canvas: AU
      }
    }

    function PU() {
      return new Promise((UU => {
        setTimeout(UU, 0)
      }))
    }
  },
  42973: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    var tU = FU(42975);
    async function aU() {
      const {
        averageColors: UU
      } = await FU.e(259).then((() => FU(36979)));
      return new tU.e(UU)
    }
  },
  42975: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      g: () => pU
    });
    var tU = FU(11314);
    const aU = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      gU = [150, 150, 150],
      pU = -2147483648;
    class nU {
      constructor(UU) {
        this.averages = UU, this.byId = new Map
      }
      get(UU) {
        var uU, FU, pU, nU, NU;
        const dU = this.byId.get(UU);
        if (void 0 !== dU) return dU;
        const AU = null !== (uU = null === (FU = tU.j[UU]) || void 0 === FU ? void 0 : FU.name) && void 0 !== uU ? uU : "",
          oU = AU.split("|")[0],
          WU = null !== (pU = this.averages[AU]) && void 0 !== pU ? pU : this.averages[oU],
          KU = null !== (nU = null !== (NU = null === WU || void 0 === WU ? void 0 : WU[0]) && void 0 !== NU ? NU : aU[oU]) && void 0 !== nU ? nU : 0 === (null === WU || void 0 === WU ? void 0 : WU.length) ? null : gU;
        return this.byId.set(UU, KU), KU
      }
      getDrawnIds() {
        const UU = new Uint8Array(65536);
        for (let uU = 1; uU < 65536; uU++) void 0 !== tU.j[uU] && null !== this.get(uU) && (UU[uU] = 1);
        return UU
      }
      drawPixel(UU, uU, FU, tU, aU, gU) {
        const nU = function(UU, uU, FU) {
            const tU = UU - uU + (UU - FU);
            return Math.max(.65, Math.min(1.2, .97 + .055 * tU))
          }(tU, aU === pU ? tU : aU, gU === pU ? tU : gU),
          NU = this.get(FU);
        UU[uU] = NU[0] * nU, UU[uU + 1] = NU[1] * nU, UU[uU + 2] = NU[2] * nU, UU[uU + 3] = 255
      }
    }
  },
  11425: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      g: () => gU
    });
    var tU = FU(11361);
    const aU = "Air",
      gU = Object.freeze(new tU.g(aU, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);