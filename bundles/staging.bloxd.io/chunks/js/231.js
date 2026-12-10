export const id = 231;
export const ids = [231];
export const modules = {
  41927: (NN, nN, eN) => {
    var tN = eN(41929);

    function ON(NN) {
      for (var nN, eN, ON = 0, VN = NN.length, uN = 0; uN < NN.length;) {
        for (nN = NN[uN], eN = 0; uN < VN && NN[uN] === nN;) ++uN, ++eN;
        ON += tN.log2(eN) / 7 | 0, ON += tN.log2(nN >>> 0) / 7 | 0, ON += 2
      }
      return ON
    }
    nN.size = ON, nN.encode = function(NN, nN) {
      nN || (nN = new Uint8Array(ON(NN)));
      for (var eN, tN, VN = 0, uN = nN.length, KN = 0; KN < NN.length;) {
        for (eN = NN[KN], tN = 0; KN < NN.length && NN[KN] === eN;) ++KN, ++tN;
        for (; VN < uN && tN >= 128;) nN[VN++] = 128 + (127 & tN), tN >>>= 7;
        if (VN >= uN) throw new Error("RLE buffer overflow");
        for (nN[VN++] = tN, eN >>>= 0; VN < uN && eN >= 128;) nN[VN++] = 128 + (127 & eN), eN >>>= 7;
        if (VN >= uN) throw new Error("RLE buffer overflow");
        nN[VN++] = eN
      }
      return nN
    }, nN.decode = function(NN, nN) {
      for (var eN, tN, ON, VN, uN = nN.length, KN = NN.length, HN = 0, FN = 0; FN < KN;) {
        for (eN = 0, tN = 0; FN < KN && NN[FN] >= 128;) eN += (127 & NN[FN++]) << tN, tN += 7;
        if (eN += NN[FN++] << tN, FN >= KN) throw new Error("RLE buffer underrun");
        if (HN + eN > uN) throw new Error("Chunk buffer overflow");
        for (ON = 0, tN = 0; FN < KN && NN[FN] >= 128;) ON += (127 & NN[FN++]) << tN, tN += 7;
        if (FN >= KN) throw new Error("RLE buffer underrun");
        for (ON += NN[FN++] << tN, VN = 0; VN < eN; ++VN) nN[HN++] = ON
      }
      return nN
    }
  },
  41929: (NN, nN) => {
    function eN(NN) {
      var nN = 32;
      return (NN &= -NN) && nN--, 65535 & NN && (nN -= 16), 16711935 & NN && (nN -= 8), 252645135 & NN && (nN -= 4), 858993459 & NN && (nN -= 2), 1431655765 & NN && (nN -= 1), nN
    }
    nN.INT_BITS = 32, nN.INT_MAX = 2147483647, nN.INT_MIN = -1 << 31, nN.sign = function(NN) {
      return (NN > 0) - (NN < 0)
    }, nN.abs = function(NN) {
      var nN = NN >> 31;
      return (NN ^ nN) - nN
    }, nN.min = function(NN, nN) {
      return nN ^ (NN ^ nN) & -(NN < nN)
    }, nN.max = function(NN, nN) {
      return NN ^ (NN ^ nN) & -(NN < nN)
    }, nN.isPow2 = function(NN) {
      return !(NN & NN - 1) && !!NN
    }, nN.log2 = function(NN) {
      var nN, eN;
      return nN = (NN > 65535) << 4, nN |= eN = ((NN >>>= nN) > 255) << 3, nN |= eN = ((NN >>>= eN) > 15) << 2, (nN |= eN = ((NN >>>= eN) > 3) << 1) | (NN >>>= eN) >> 1
    }, nN.log10 = function(NN) {
      return NN >= 1e9 ? 9 : NN >= 1e8 ? 8 : NN >= 1e7 ? 7 : NN >= 1e6 ? 6 : NN >= 1e5 ? 5 : NN >= 1e4 ? 4 : NN >= 1e3 ? 3 : NN >= 100 ? 2 : NN >= 10 ? 1 : 0
    }, nN.popCount = function(NN) {
      return 16843009 * ((NN = (858993459 & (NN -= NN >>> 1 & 1431655765)) + (NN >>> 2 & 858993459)) + (NN >>> 4) & 252645135) >>> 24
    }, nN.countTrailingZeros = eN, nN.nextPow2 = function(NN) {
      return NN += 0 === NN, --NN, NN |= NN >>> 1, NN |= NN >>> 2, NN |= NN >>> 4, NN |= NN >>> 8, (NN |= NN >>> 16) + 1
    }, nN.prevPow2 = function(NN) {
      return NN |= NN >>> 1, NN |= NN >>> 2, NN |= NN >>> 4, NN |= NN >>> 8, (NN |= NN >>> 16) - (NN >>> 1)
    }, nN.parity = function(NN) {
      return NN ^= NN >>> 16, NN ^= NN >>> 8, NN ^= NN >>> 4, 27030 >>> (NN &= 15) & 1
    };
    var tN = new Array(256);
    ! function(NN) {
      for (var nN = 0; nN < 256; ++nN) {
        var eN = nN,
          tN = nN,
          ON = 7;
        for (eN >>>= 1; eN; eN >>>= 1) tN <<= 1, tN |= 1 & eN, --ON;
        NN[nN] = tN << ON & 255
      }
    }(tN), nN.reverse = function(NN) {
      return tN[255 & NN] << 24 | tN[NN >>> 8 & 255] << 16 | tN[NN >>> 16 & 255] << 8 | tN[NN >>> 24 & 255]
    }, nN.interleave2 = function(NN, nN) {
      return (NN = 1431655765 & ((NN = 858993459 & ((NN = 252645135 & ((NN = 16711935 & ((NN &= 65535) | NN << 8)) | NN << 4)) | NN << 2)) | NN << 1)) | (nN = 1431655765 & ((nN = 858993459 & ((nN = 252645135 & ((nN = 16711935 & ((nN &= 65535) | nN << 8)) | nN << 4)) | nN << 2)) | nN << 1)) << 1
    }, nN.deinterleave2 = function(NN, nN) {
      return (NN = 65535 & ((NN = 16711935 & ((NN = 252645135 & ((NN = 858993459 & ((NN = NN >>> nN & 1431655765) | NN >>> 1)) | NN >>> 2)) | NN >>> 4)) | NN >>> 16)) << 16 >> 16
    }, nN.interleave3 = function(NN, nN, eN) {
      return NN = 1227133513 & ((NN = 3272356035 & ((NN = 251719695 & ((NN = 4278190335 & ((NN &= 1023) | NN << 16)) | NN << 8)) | NN << 4)) | NN << 2), (NN |= (nN = 1227133513 & ((nN = 3272356035 & ((nN = 251719695 & ((nN = 4278190335 & ((nN &= 1023) | nN << 16)) | nN << 8)) | nN << 4)) | nN << 2)) << 1) | (eN = 1227133513 & ((eN = 3272356035 & ((eN = 251719695 & ((eN = 4278190335 & ((eN &= 1023) | eN << 16)) | eN << 8)) | eN << 4)) | eN << 2)) << 2
    }, nN.deinterleave3 = function(NN, nN) {
      return (NN = 1023 & ((NN = 4278190335 & ((NN = 251719695 & ((NN = 3272356035 & ((NN = NN >>> nN & 1227133513) | NN >>> 2)) | NN >>> 4)) | NN >>> 8)) | NN >>> 16)) << 22 >> 22
    }, nN.nextCombination = function(NN) {
      var nN = NN | NN - 1;
      return nN + 1 | (~nN & -~nN) - 1 >>> eN(NN) + 1
    }
  },
  44594: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      emptyColumnHeight: () => XN,
      loadHeatmapSchematic: () => YN,
      readSchematicBlocks: () => gN
    });
    var tN = eN(3231),
      ON = eN.n(tN),
      VN = eN(3190),
      uN = eN(41927),
      KN = eN(888),
      HN = eN(12141),
      FN = eN(43915);
    const fN = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      rN = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: fN
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: fN
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...fN, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      dN = ON().Type.forSchema({
        type: "record",
        fields: rN
      }),
      LN = ON().Type.forSchema({
        type: "record",
        fields: [...rN, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...fN, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: fN
          }
        }]
      }),
      BN = 2,
      jN = 6,
      TN = 16,
      hN = 4096,
      RN = KN.d.Gr,
      XN = -2147483648;
    async function YN(NN) {
      const nN = await (0, FN.d)(),
        eN = await gN(new Uint8Array(await NN.arrayBuffer()), (NN => nN.get(NN)));
      return {
        surface: eN.surface,
        topDown: iN(eN.columnTops)
      }
    }
    async function gN(NN, nN) {
      var eN;
      if (NN.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const tN = new DataView(NN.buffer, NN.byteOffset, NN.byteLength).getUint32(0, !0);
      if (tN > jN) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const ON = (tN >= BN ? LN : dN).decode(VN.Lr.from(NN.subarray(4)), 0).value;
      if (!ON) throw new Error("The file isn't a schematic.");
      if (0 === ON.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const KN = null !== (eN = ON.pasteOffset) && void 0 !== eN ? eN : {
          x: 0,
          y: 0,
          z: 0
        },
        HN = [KN.x, KN.y, KN.z].map((NN => Math.floor(NN / RN))),
        FN = ON.chunkData.map((NN => ({
          x: NN.x + HN[0],
          y: NN.y + HN[1],
          z: NN.z + HN[2],
          rle: NN.rle
        }))),
        fN = new Map;
      for (const [VN, dN] of FN.entries()) {
        const NN = new Uint16Array(RN ** 3);
        uN.decode(dN.rle, NN), fN.set(`${dN.x},${dN.y},${dN.z}`, NN), VN % TN === TN - 1 && await wN()
      }
      const rN = (NN, nN, eN) => NN * RN * RN + nN * RN + eN,
        hN = (NN, nN, eN) => {
          var tN, ON;
          const VN = Math.floor(NN / RN),
            uN = Math.floor(nN / RN),
            KN = Math.floor(eN / RN);
          return null !== (tN = null === (ON = fN.get(`${VN},${uN},${KN}`)) || void 0 === ON ? void 0 : ON[rN(NN - VN * RN, nN - uN * RN, eN - KN * RN)]) && void 0 !== tN ? tN : 0
        },
        YN = new Map,
        gN = [],
        iN = [];
      for (const [VN, uN] of FN.entries()) {
        const NN = fN.get(`${uN.x},${uN.y},${uN.z}`),
          eN = [uN.x * RN, uN.y * RN, uN.z * RN],
          tN = (nN, tN, ON) => nN < 0 || tN < 0 || ON < 0 || nN >= RN || tN >= RN || ON >= RN ? hN(eN[0] + nN, eN[1] + tN, eN[2] + ON) : NN[rN(nN, tN, ON)],
          ON = `${uN.x},${uN.z}`;
        let KN = YN.get(ON);
        void 0 === KN && (KN = {
          chunkX: uN.x,
          chunkZ: uN.z,
          heights: new Int32Array(RN * RN).fill(XN),
          colours: new Uint8Array(RN * RN * 3)
        }, YN.set(ON, KN));
        for (let VN = 0; VN < RN; VN++)
          for (let ON = 0; ON < RN; ON++)
            for (let uN = 0; uN < RN; uN++) {
              const HN = NN[rN(VN, ON, uN)];
              if (0 === HN) continue;
              const FN = eN[0] + VN,
                fN = eN[1] + ON,
                dN = eN[2] + uN,
                LN = nN(HN);
              if (null === LN) continue;
              const BN = uN * RN + VN;
              fN > KN.heights[BN] && (KN.heights[BN] = fN, KN.colours.set(LN, 3 * BN));
              !JN(HN) && (JN(tN(VN + 1, ON, uN)) || JN(tN(VN - 1, ON, uN)) || JN(tN(VN, ON + 1, uN)) || JN(tN(VN, ON - 1, uN)) || JN(tN(VN, ON, uN + 1)) || JN(tN(VN, ON, uN - 1))) && (gN.push(FN, fN, dN), iN.push(LN[0], LN[1], LN[2]))
            }
        VN % TN === TN - 1 && await wN()
      }
      if (0 === gN.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: ON.name,
        surface: {
          positions: Int32Array.from(gN),
          colours: Uint8Array.from(iN),
          count: gN.length / 3
        },
        columnTops: [...YN.values()]
      }
    }

    function JN(NN) {
      if (0 === NN) return !0;
      const nN = HN.j[NN];
      return void 0 === nN || nN.IL || nN.transTex || !1 === nN.solid
    }

    function iN(NN) {
      let nN = 1 / 0,
        eN = -1 / 0,
        tN = 1 / 0,
        ON = -1 / 0;
      for (const {
          chunkX: BN,
          chunkZ: jN,
          heights: TN
        }
        of NN) TN.forEach(((NN, VN) => {
        if (NN === XN) return;
        const uN = BN * RN + VN % RN,
          KN = jN * RN + Math.floor(VN / RN);
        nN = Math.min(nN, uN), eN = Math.max(eN, uN), tN = Math.min(tN, KN), ON = Math.max(ON, KN)
      }));
      const VN = eN - nN + 1,
        uN = ON - tN + 1,
        KN = Math.max(1, Math.ceil(VN / hN), Math.ceil(uN / hN)),
        HN = Math.ceil(VN / KN),
        FN = Math.ceil(uN / KN),
        fN = document.createElement("canvas");
      fN.width = HN, fN.height = FN;
      const rN = fN.getContext("2d");
      if (!rN) throw new Error("Couldn't draw the schematic from above.");
      const dN = rN.createImageData(HN, FN),
        LN = new Int32Array(HN * FN).fill(XN);
      for (const {
          chunkX: BN,
          chunkZ: jN,
          heights: TN,
          colours: hN
        }
        of NN) TN.forEach(((NN, nN) => {
        const ON = BN * RN + nN % RN,
          VN = jN * RN + Math.floor(nN / RN),
          uN = Math.floor((VN - tN) / KN) * HN + Math.floor((eN - ON) / KN);
        NN === XN || NN <= LN[uN] || (LN[uN] = NN, dN.data.set(hN.subarray(3 * nN, 3 * nN + 3), 4 * uN), dN.data[4 * uN + 3] = 255)
      }));
      return rN.putImageData(dN, 0, 0), {
        maxX: eN,
        minZ: tN,
        width: HN * KN,
        depth: FN * KN,
        canvas: fN
      }
    }

    function wN() {
      return new Promise((NN => {
        setTimeout(NN, 0)
      }))
    }
  },
  43915: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON
    });
    var tN = eN(43921);
    async function ON() {
      const {
        averageColors: NN
      } = await eN.e(268).then((() => eN(37637)));
      return new tN.e(NN)
    }
  },
  43921: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      h: () => uN
    });
    var tN = eN(12141);
    const ON = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      VN = [150, 150, 150],
      uN = -2147483648;
    class KN {
      constructor(NN) {
        this.averages = NN, this.byId = new Map
      }
      get(NN) {
        var nN, eN, uN, KN, HN;
        const FN = this.byId.get(NN);
        if (void 0 !== FN) return FN;
        const fN = null !== (nN = null === (eN = tN.j[NN]) || void 0 === eN ? void 0 : eN.name) && void 0 !== nN ? nN : "",
          rN = fN.split("|")[0],
          dN = null !== (uN = this.averages[fN]) && void 0 !== uN ? uN : this.averages[rN],
          LN = null !== (KN = null !== (HN = null === dN || void 0 === dN ? void 0 : dN[0]) && void 0 !== HN ? HN : ON[rN]) && void 0 !== KN ? KN : 0 === (null === dN || void 0 === dN ? void 0 : dN.length) ? null : VN;
        return this.byId.set(NN, LN), LN
      }
      getDrawnIds() {
        const NN = new Uint8Array(65536);
        for (let nN = 1; nN < 65536; nN++) void 0 !== tN.j[nN] && null !== this.get(nN) && (NN[nN] = 1);
        return NN
      }
      drawPixel(NN, nN, eN, tN, ON, VN) {
        const KN = function(NN, nN, eN) {
            const tN = NN - nN + (NN - eN);
            return Math.max(.65, Math.min(1.2, .97 + .055 * tN))
          }(tN, ON === uN ? tN : ON, VN === uN ? tN : VN),
          HN = this.get(eN);
        NN[nN] = HN[0] * KN, NN[nN + 1] = HN[1] * KN, NN[nN + 2] = HN[2] * KN, NN[nN + 3] = 255
      }
    }
  },
  12255: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      h: () => VN
    });
    var tN = eN(12191);
    const ON = "Air",
      VN = Object.freeze(new tN.h(ON, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);