export const id = 244;
export const ids = [244];
export const modules = {
  41107: (TT, wT, NT) => {
    var dT = NT(41114);

    function yT(TT) {
      for (var wT, NT, yT = 0, rT = TT.length, xT = 0; xT < TT.length;) {
        for (wT = TT[xT], NT = 0; xT < rT && TT[xT] === wT;) ++xT, ++NT;
        yT += dT.log2(NT) / 7 | 0, yT += dT.log2(wT >>> 0) / 7 | 0, yT += 2
      }
      return yT
    }
    wT.size = yT, wT.encode = function(TT, wT) {
      wT || (wT = new Uint8Array(yT(TT)));
      for (var NT, dT, rT = 0, xT = wT.length, YT = 0; YT < TT.length;) {
        for (NT = TT[YT], dT = 0; YT < TT.length && TT[YT] === NT;) ++YT, ++dT;
        for (; rT < xT && dT >= 128;) wT[rT++] = 128 + (127 & dT), dT >>>= 7;
        if (rT >= xT) throw new Error("RLE buffer overflow");
        for (wT[rT++] = dT, NT >>>= 0; rT < xT && NT >= 128;) wT[rT++] = 128 + (127 & NT), NT >>>= 7;
        if (rT >= xT) throw new Error("RLE buffer overflow");
        wT[rT++] = NT
      }
      return wT
    }, wT.decode = function(TT, wT) {
      for (var NT, dT, yT, rT, xT = wT.length, YT = TT.length, GT = 0, oT = 0; oT < YT;) {
        for (NT = 0, dT = 0; oT < YT && TT[oT] >= 128;) NT += (127 & TT[oT++]) << dT, dT += 7;
        if (NT += TT[oT++] << dT, oT >= YT) throw new Error("RLE buffer underrun");
        if (GT + NT > xT) throw new Error("Chunk buffer overflow");
        for (yT = 0, dT = 0; oT < YT && TT[oT] >= 128;) yT += (127 & TT[oT++]) << dT, dT += 7;
        if (oT >= YT) throw new Error("RLE buffer underrun");
        for (yT += TT[oT++] << dT, rT = 0; rT < NT; ++rT) wT[GT++] = yT
      }
      return wT
    }
  },
  41114: (TT, wT) => {
    function NT(TT) {
      var wT = 32;
      return (TT &= -TT) && wT--, 65535 & TT && (wT -= 16), 16711935 & TT && (wT -= 8), 252645135 & TT && (wT -= 4), 858993459 & TT && (wT -= 2), 1431655765 & TT && (wT -= 1), wT
    }
    wT.INT_BITS = 32, wT.INT_MAX = 2147483647, wT.INT_MIN = -1 << 31, wT.sign = function(TT) {
      return (TT > 0) - (TT < 0)
    }, wT.abs = function(TT) {
      var wT = TT >> 31;
      return (TT ^ wT) - wT
    }, wT.min = function(TT, wT) {
      return wT ^ (TT ^ wT) & -(TT < wT)
    }, wT.max = function(TT, wT) {
      return TT ^ (TT ^ wT) & -(TT < wT)
    }, wT.isPow2 = function(TT) {
      return !(TT & TT - 1) && !!TT
    }, wT.log2 = function(TT) {
      var wT, NT;
      return wT = (TT > 65535) << 4, wT |= NT = ((TT >>>= wT) > 255) << 3, wT |= NT = ((TT >>>= NT) > 15) << 2, (wT |= NT = ((TT >>>= NT) > 3) << 1) | (TT >>>= NT) >> 1
    }, wT.log10 = function(TT) {
      return TT >= 1e9 ? 9 : TT >= 1e8 ? 8 : TT >= 1e7 ? 7 : TT >= 1e6 ? 6 : TT >= 1e5 ? 5 : TT >= 1e4 ? 4 : TT >= 1e3 ? 3 : TT >= 100 ? 2 : TT >= 10 ? 1 : 0
    }, wT.popCount = function(TT) {
      return 16843009 * ((TT = (858993459 & (TT -= TT >>> 1 & 1431655765)) + (TT >>> 2 & 858993459)) + (TT >>> 4) & 252645135) >>> 24
    }, wT.countTrailingZeros = NT, wT.nextPow2 = function(TT) {
      return TT += 0 === TT, --TT, TT |= TT >>> 1, TT |= TT >>> 2, TT |= TT >>> 4, TT |= TT >>> 8, (TT |= TT >>> 16) + 1
    }, wT.prevPow2 = function(TT) {
      return TT |= TT >>> 1, TT |= TT >>> 2, TT |= TT >>> 4, TT |= TT >>> 8, (TT |= TT >>> 16) - (TT >>> 1)
    }, wT.parity = function(TT) {
      return TT ^= TT >>> 16, TT ^= TT >>> 8, TT ^= TT >>> 4, 27030 >>> (TT &= 15) & 1
    };
    var dT = new Array(256);
    ! function(TT) {
      for (var wT = 0; wT < 256; ++wT) {
        var NT = wT,
          dT = wT,
          yT = 7;
        for (NT >>>= 1; NT; NT >>>= 1) dT <<= 1, dT |= 1 & NT, --yT;
        TT[wT] = dT << yT & 255
      }
    }(dT), wT.reverse = function(TT) {
      return dT[255 & TT] << 24 | dT[TT >>> 8 & 255] << 16 | dT[TT >>> 16 & 255] << 8 | dT[TT >>> 24 & 255]
    }, wT.interleave2 = function(TT, wT) {
      return (TT = 1431655765 & ((TT = 858993459 & ((TT = 252645135 & ((TT = 16711935 & ((TT &= 65535) | TT << 8)) | TT << 4)) | TT << 2)) | TT << 1)) | (wT = 1431655765 & ((wT = 858993459 & ((wT = 252645135 & ((wT = 16711935 & ((wT &= 65535) | wT << 8)) | wT << 4)) | wT << 2)) | wT << 1)) << 1
    }, wT.deinterleave2 = function(TT, wT) {
      return (TT = 65535 & ((TT = 16711935 & ((TT = 252645135 & ((TT = 858993459 & ((TT = TT >>> wT & 1431655765) | TT >>> 1)) | TT >>> 2)) | TT >>> 4)) | TT >>> 16)) << 16 >> 16
    }, wT.interleave3 = function(TT, wT, NT) {
      return TT = 1227133513 & ((TT = 3272356035 & ((TT = 251719695 & ((TT = 4278190335 & ((TT &= 1023) | TT << 16)) | TT << 8)) | TT << 4)) | TT << 2), (TT |= (wT = 1227133513 & ((wT = 3272356035 & ((wT = 251719695 & ((wT = 4278190335 & ((wT &= 1023) | wT << 16)) | wT << 8)) | wT << 4)) | wT << 2)) << 1) | (NT = 1227133513 & ((NT = 3272356035 & ((NT = 251719695 & ((NT = 4278190335 & ((NT &= 1023) | NT << 16)) | NT << 8)) | NT << 4)) | NT << 2)) << 2
    }, wT.deinterleave3 = function(TT, wT) {
      return (TT = 1023 & ((TT = 4278190335 & ((TT = 251719695 & ((TT = 3272356035 & ((TT = TT >>> wT & 1227133513) | TT >>> 2)) | TT >>> 4)) | TT >>> 8)) | TT >>> 16)) << 22 >> 22
    }, wT.nextCombination = function(TT) {
      var wT = TT | TT - 1;
      return wT + 1 | (~wT & -~wT) - 1 >>> NT(TT) + 1
    }
  },
  41103: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      emptyColumnHeight: () => DT,
      loadHeatmapSchematic: () => MT,
      readSchematicBlocks: () => uT
    });
    var dT = NT(3307),
      yT = NT.n(dT),
      rT = NT(3263),
      xT = NT(41107),
      YT = NT(884),
      GT = NT(12068),
      oT = NT(41119);
    const VT = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      hT = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: VT
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: VT
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...VT, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      mT = yT().Type.forSchema({
        type: "record",
        fields: hT
      }),
      WT = yT().Type.forSchema({
        type: "record",
        fields: [...hT, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...VT, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: VT
          }
        }]
      }),
      BT = 2,
      FT = 6,
      RT = 16,
      ST = 4096,
      AT = YT.e.ph,
      DT = -2147483648;
    async function MT(TT) {
      const wT = await (0, oT.b)(),
        NT = await uT(new Uint8Array(await TT.arrayBuffer()), (TT => wT.get(TT)));
      return {
        surface: NT.surface,
        topDown: kT(NT.columnTops)
      }
    }
    async function uT(TT, wT) {
      var NT;
      if (TT.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const dT = new DataView(TT.buffer, TT.byteOffset, TT.byteLength).getUint32(0, !0);
      if (dT > FT) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const yT = (dT >= BT ? WT : mT).decode(rT.Uh.from(TT.subarray(4)), 0).value;
      if (!yT) throw new Error("The file isn't a schematic.");
      if (0 === yT.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const YT = null !== (NT = yT.pasteOffset) && void 0 !== NT ? NT : {
          x: 0,
          y: 0,
          z: 0
        },
        GT = [YT.x, YT.y, YT.z].map((TT => Math.floor(TT / AT))),
        oT = yT.chunkData.map((TT => ({
          x: TT.x + GT[0],
          y: TT.y + GT[1],
          z: TT.z + GT[2],
          rle: TT.rle
        }))),
        VT = new Map;
      for (const [rT, mT] of oT.entries()) {
        const TT = new Uint16Array(AT ** 3);
        xT.decode(mT.rle, TT), VT.set(`${mT.x},${mT.y},${mT.z}`, TT), rT % RT === RT - 1 && await XT()
      }
      const hT = (TT, wT, NT) => TT * AT * AT + wT * AT + NT,
        ST = (TT, wT, NT) => {
          var dT, yT;
          const rT = Math.floor(TT / AT),
            xT = Math.floor(wT / AT),
            YT = Math.floor(NT / AT);
          return null !== (dT = null === (yT = VT.get(`${rT},${xT},${YT}`)) || void 0 === yT ? void 0 : yT[hT(TT - rT * AT, wT - xT * AT, NT - YT * AT)]) && void 0 !== dT ? dT : 0
        },
        MT = new Map,
        uT = [],
        kT = [];
      for (const [rT, xT] of oT.entries()) {
        const TT = VT.get(`${xT.x},${xT.y},${xT.z}`),
          NT = [xT.x * AT, xT.y * AT, xT.z * AT],
          dT = (wT, dT, yT) => wT < 0 || dT < 0 || yT < 0 || wT >= AT || dT >= AT || yT >= AT ? ST(NT[0] + wT, NT[1] + dT, NT[2] + yT) : TT[hT(wT, dT, yT)],
          yT = `${xT.x},${xT.z}`;
        let YT = MT.get(yT);
        void 0 === YT && (YT = {
          chunkX: xT.x,
          chunkZ: xT.z,
          heights: new Int32Array(AT * AT).fill(DT),
          colours: new Uint8Array(AT * AT * 3)
        }, MT.set(yT, YT));
        for (let rT = 0; rT < AT; rT++)
          for (let yT = 0; yT < AT; yT++)
            for (let xT = 0; xT < AT; xT++) {
              const GT = TT[hT(rT, yT, xT)];
              if (0 === GT) continue;
              const oT = NT[0] + rT,
                VT = NT[1] + yT,
                mT = NT[2] + xT,
                WT = wT(GT);
              if (null === WT) continue;
              const BT = xT * AT + rT;
              VT > YT.heights[BT] && (YT.heights[BT] = VT, YT.colours.set(WT, 3 * BT));
              !fT(GT) && (fT(dT(rT + 1, yT, xT)) || fT(dT(rT - 1, yT, xT)) || fT(dT(rT, yT + 1, xT)) || fT(dT(rT, yT - 1, xT)) || fT(dT(rT, yT, xT + 1)) || fT(dT(rT, yT, xT - 1))) && (uT.push(oT, VT, mT), kT.push(WT[0], WT[1], WT[2]))
            }
        rT % RT === RT - 1 && await XT()
      }
      if (0 === uT.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: yT.name,
        surface: {
          positions: Int32Array.from(uT),
          colours: Uint8Array.from(kT),
          count: uT.length / 3
        },
        columnTops: [...MT.values()]
      }
    }

    function fT(TT) {
      if (0 === TT) return !0;
      const wT = GT.i[TT];
      return void 0 === wT || wT.Rm || wT.transTex || !1 === wT.solid
    }

    function kT(TT) {
      let wT = 1 / 0,
        NT = -1 / 0,
        dT = 1 / 0,
        yT = -1 / 0;
      for (const {
          chunkX: BT,
          chunkZ: FT,
          heights: RT
        }
        of TT) RT.forEach(((TT, rT) => {
        if (TT === DT) return;
        const xT = BT * AT + rT % AT,
          YT = FT * AT + Math.floor(rT / AT);
        wT = Math.min(wT, xT), NT = Math.max(NT, xT), dT = Math.min(dT, YT), yT = Math.max(yT, YT)
      }));
      const rT = NT - wT + 1,
        xT = yT - dT + 1,
        YT = Math.max(1, Math.ceil(rT / ST), Math.ceil(xT / ST)),
        GT = Math.ceil(rT / YT),
        oT = Math.ceil(xT / YT),
        VT = document.createElement("canvas");
      VT.width = GT, VT.height = oT;
      const hT = VT.getContext("2d");
      if (!hT) throw new Error("Couldn't draw the schematic from above.");
      const mT = hT.createImageData(GT, oT),
        WT = new Int32Array(GT * oT).fill(DT);
      for (const {
          chunkX: BT,
          chunkZ: FT,
          heights: RT,
          colours: ST
        }
        of TT) RT.forEach(((TT, wT) => {
        const yT = BT * AT + wT % AT,
          rT = FT * AT + Math.floor(wT / AT),
          xT = Math.floor((rT - dT) / YT) * GT + Math.floor((NT - yT) / YT);
        TT === DT || TT <= WT[xT] || (WT[xT] = TT, mT.data.set(ST.subarray(3 * wT, 3 * wT + 3), 4 * xT), mT.data[4 * xT + 3] = 255)
      }));
      return hT.putImageData(mT, 0, 0), {
        maxX: NT,
        minZ: dT,
        width: GT * YT,
        depth: oT * YT,
        canvas: VT
      }
    }

    function XT() {
      return new Promise((TT => {
        setTimeout(TT, 0)
      }))
    }
  },
  41119: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT
    });
    var dT = NT(41124);
    async function yT() {
      const {
        averageColors: TT
      } = await NT.e(10).then((() => NT(37636)));
      return new dT.b(TT)
    }
  },
  41124: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      e: () => xT
    });
    var dT = NT(12068);
    const yT = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      rT = [150, 150, 150],
      xT = -2147483648;
    class YT {
      constructor(TT) {
        this.averages = TT, this.byId = new Map
      }
      get(TT) {
        var wT, NT, xT, YT, GT;
        const oT = this.byId.get(TT);
        if (void 0 !== oT) return oT;
        const VT = null !== (wT = null === (NT = dT.i[TT]) || void 0 === NT ? void 0 : NT.name) && void 0 !== wT ? wT : "",
          hT = VT.split("|")[0],
          mT = null !== (xT = this.averages[VT]) && void 0 !== xT ? xT : this.averages[hT],
          WT = null !== (YT = null !== (GT = null === mT || void 0 === mT ? void 0 : mT[0]) && void 0 !== GT ? GT : yT[hT]) && void 0 !== YT ? YT : 0 === (null === mT || void 0 === mT ? void 0 : mT.length) ? null : rT;
        return this.byId.set(TT, WT), WT
      }
      getDrawnIds() {
        const TT = new Uint8Array(65536);
        for (let wT = 1; wT < 65536; wT++) void 0 !== dT.i[wT] && null !== this.get(wT) && (TT[wT] = 1);
        return TT
      }
      drawPixel(TT, wT, NT, dT, yT, rT) {
        const YT = function(TT, wT, NT) {
            const dT = TT - wT + (TT - NT);
            return Math.max(.65, Math.min(1.2, .97 + .055 * dT))
          }(dT, yT === xT ? dT : yT, rT === xT ? dT : rT),
          GT = this.get(NT);
        TT[wT] = GT[0] * YT, TT[wT + 1] = GT[1] * YT, TT[wT + 2] = GT[2] * YT, TT[wT + 3] = 255
      }
    }
  },
  12192: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      f: () => rT
    });
    var dT = NT(12105);
    const yT = "Air",
      rT = Object.freeze(new dT.f(yT, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);