export const id = 271;
export const ids = [271];
export const modules = {
  39226: (XX, RX, CX) => {
    var fX = CX(39234);

    function aX(XX) {
      for (var RX, CX, aX = 0, nX = XX.length, AX = 0; AX < XX.length;) {
        for (RX = XX[AX], CX = 0; AX < nX && XX[AX] === RX;) ++AX, ++CX;
        aX += fX.log2(CX) / 7 | 0, aX += fX.log2(RX >>> 0) / 7 | 0, aX += 2
      }
      return aX
    }
    RX.size = aX, RX.encode = function(XX, RX) {
      RX || (RX = new Uint8Array(aX(XX)));
      for (var CX, fX, nX = 0, AX = RX.length, oX = 0; oX < XX.length;) {
        for (CX = XX[oX], fX = 0; oX < XX.length && XX[oX] === CX;) ++oX, ++fX;
        for (; nX < AX && fX >= 128;) RX[nX++] = 128 + (127 & fX), fX >>>= 7;
        if (nX >= AX) throw new Error("RLE buffer overflow");
        for (RX[nX++] = fX, CX >>>= 0; nX < AX && CX >= 128;) RX[nX++] = 128 + (127 & CX), CX >>>= 7;
        if (nX >= AX) throw new Error("RLE buffer overflow");
        RX[nX++] = CX
      }
      return RX
    }, RX.decode = function(XX, RX) {
      for (var CX, fX, aX, nX, AX = RX.length, oX = XX.length, iX = 0, LX = 0; LX < oX;) {
        for (CX = 0, fX = 0; LX < oX && XX[LX] >= 128;) CX += (127 & XX[LX++]) << fX, fX += 7;
        if (CX += XX[LX++] << fX, LX >= oX) throw new Error("RLE buffer underrun");
        if (iX + CX > AX) throw new Error("Chunk buffer overflow");
        for (aX = 0, fX = 0; LX < oX && XX[LX] >= 128;) aX += (127 & XX[LX++]) << fX, fX += 7;
        if (LX >= oX) throw new Error("RLE buffer underrun");
        for (aX += XX[LX++] << fX, nX = 0; nX < CX; ++nX) RX[iX++] = aX
      }
      return RX
    }
  },
  39234: (XX, RX) => {
    function CX(XX) {
      var RX = 32;
      return (XX &= -XX) && RX--, 65535 & XX && (RX -= 16), 16711935 & XX && (RX -= 8), 252645135 & XX && (RX -= 4), 858993459 & XX && (RX -= 2), 1431655765 & XX && (RX -= 1), RX
    }
    RX.INT_BITS = 32, RX.INT_MAX = 2147483647, RX.INT_MIN = -1 << 31, RX.sign = function(XX) {
      return (XX > 0) - (XX < 0)
    }, RX.abs = function(XX) {
      var RX = XX >> 31;
      return (XX ^ RX) - RX
    }, RX.min = function(XX, RX) {
      return RX ^ (XX ^ RX) & -(XX < RX)
    }, RX.max = function(XX, RX) {
      return XX ^ (XX ^ RX) & -(XX < RX)
    }, RX.isPow2 = function(XX) {
      return !(XX & XX - 1) && !!XX
    }, RX.log2 = function(XX) {
      var RX, CX;
      return RX = (XX > 65535) << 4, RX |= CX = ((XX >>>= RX) > 255) << 3, RX |= CX = ((XX >>>= CX) > 15) << 2, (RX |= CX = ((XX >>>= CX) > 3) << 1) | (XX >>>= CX) >> 1
    }, RX.log10 = function(XX) {
      return XX >= 1e9 ? 9 : XX >= 1e8 ? 8 : XX >= 1e7 ? 7 : XX >= 1e6 ? 6 : XX >= 1e5 ? 5 : XX >= 1e4 ? 4 : XX >= 1e3 ? 3 : XX >= 100 ? 2 : XX >= 10 ? 1 : 0
    }, RX.popCount = function(XX) {
      return 16843009 * ((XX = (858993459 & (XX -= XX >>> 1 & 1431655765)) + (XX >>> 2 & 858993459)) + (XX >>> 4) & 252645135) >>> 24
    }, RX.countTrailingZeros = CX, RX.nextPow2 = function(XX) {
      return XX += 0 === XX, --XX, XX |= XX >>> 1, XX |= XX >>> 2, XX |= XX >>> 4, XX |= XX >>> 8, (XX |= XX >>> 16) + 1
    }, RX.prevPow2 = function(XX) {
      return XX |= XX >>> 1, XX |= XX >>> 2, XX |= XX >>> 4, XX |= XX >>> 8, (XX |= XX >>> 16) - (XX >>> 1)
    }, RX.parity = function(XX) {
      return XX ^= XX >>> 16, XX ^= XX >>> 8, XX ^= XX >>> 4, 27030 >>> (XX &= 15) & 1
    };
    var fX = new Array(256);
    ! function(XX) {
      for (var RX = 0; RX < 256; ++RX) {
        var CX = RX,
          fX = RX,
          aX = 7;
        for (CX >>>= 1; CX; CX >>>= 1) fX <<= 1, fX |= 1 & CX, --aX;
        XX[RX] = fX << aX & 255
      }
    }(fX), RX.reverse = function(XX) {
      return fX[255 & XX] << 24 | fX[XX >>> 8 & 255] << 16 | fX[XX >>> 16 & 255] << 8 | fX[XX >>> 24 & 255]
    }, RX.interleave2 = function(XX, RX) {
      return (XX = 1431655765 & ((XX = 858993459 & ((XX = 252645135 & ((XX = 16711935 & ((XX &= 65535) | XX << 8)) | XX << 4)) | XX << 2)) | XX << 1)) | (RX = 1431655765 & ((RX = 858993459 & ((RX = 252645135 & ((RX = 16711935 & ((RX &= 65535) | RX << 8)) | RX << 4)) | RX << 2)) | RX << 1)) << 1
    }, RX.deinterleave2 = function(XX, RX) {
      return (XX = 65535 & ((XX = 16711935 & ((XX = 252645135 & ((XX = 858993459 & ((XX = XX >>> RX & 1431655765) | XX >>> 1)) | XX >>> 2)) | XX >>> 4)) | XX >>> 16)) << 16 >> 16
    }, RX.interleave3 = function(XX, RX, CX) {
      return XX = 1227133513 & ((XX = 3272356035 & ((XX = 251719695 & ((XX = 4278190335 & ((XX &= 1023) | XX << 16)) | XX << 8)) | XX << 4)) | XX << 2), (XX |= (RX = 1227133513 & ((RX = 3272356035 & ((RX = 251719695 & ((RX = 4278190335 & ((RX &= 1023) | RX << 16)) | RX << 8)) | RX << 4)) | RX << 2)) << 1) | (CX = 1227133513 & ((CX = 3272356035 & ((CX = 251719695 & ((CX = 4278190335 & ((CX &= 1023) | CX << 16)) | CX << 8)) | CX << 4)) | CX << 2)) << 2
    }, RX.deinterleave3 = function(XX, RX) {
      return (XX = 1023 & ((XX = 4278190335 & ((XX = 251719695 & ((XX = 3272356035 & ((XX = XX >>> RX & 1227133513) | XX >>> 2)) | XX >>> 4)) | XX >>> 8)) | XX >>> 16)) << 22 >> 22
    }, RX.nextCombination = function(XX) {
      var RX = XX | XX - 1;
      return RX + 1 | (~RX & -~RX) - 1 >>> CX(XX) + 1
    }
  },
  41773: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      emptyColumnHeight: () => TX,
      loadHeatmapSchematic: () => uX,
      readSchematicBlocks: () => jX
    });
    var fX = CX(2558),
      aX = CX.n(fX),
      nX = CX(2512),
      AX = CX(39226),
      oX = CX(210),
      iX = CX(5691),
      LX = CX(41152);
    const cX = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      dX = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: cX
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: cX
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...cX, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      hX = aX().Type.forSchema({
        type: "record",
        fields: dX
      }),
      PX = aX().Type.forSchema({
        type: "record",
        fields: [...dX, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...cX, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: cX
          }
        }]
      }),
      GX = 2,
      NX = 6,
      eX = 16,
      bX = 4096,
      QX = oX.d.Ud,
      TX = -2147483648;
    async function uX(XX) {
      const RX = await (0, LX.c)(),
        CX = await jX(new Uint8Array(await XX.arrayBuffer()), (XX => RX.get(XX)));
      return {
        surface: CX.surface,
        topDown: zX(CX.columnTops)
      }
    }
    async function jX(XX, RX) {
      var CX;
      if (XX.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const fX = new DataView(XX.buffer, XX.byteOffset, XX.byteLength).getUint32(0, !0);
      if (fX > NX) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const aX = (fX >= GX ? PX : hX).decode(nX.bd.from(XX.subarray(4)), 0).value;
      if (!aX) throw new Error("The file isn't a schematic.");
      if (0 === aX.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const oX = null !== (CX = aX.pasteOffset) && void 0 !== CX ? CX : {
          x: 0,
          y: 0,
          z: 0
        },
        iX = [oX.x, oX.y, oX.z].map((XX => Math.floor(XX / QX))),
        LX = aX.chunkData.map((XX => ({
          x: XX.x + iX[0],
          y: XX.y + iX[1],
          z: XX.z + iX[2],
          rle: XX.rle
        }))),
        cX = new Map;
      for (const [nX, hX] of LX.entries()) {
        const XX = new Uint16Array(QX ** 3);
        AX.decode(hX.rle, XX), cX.set(`${hX.x},${hX.y},${hX.z}`, XX), nX % eX === eX - 1 && await WX()
      }
      const dX = (XX, RX, CX) => XX * QX * QX + RX * QX + CX,
        bX = (XX, RX, CX) => {
          var fX, aX;
          const nX = Math.floor(XX / QX),
            AX = Math.floor(RX / QX),
            oX = Math.floor(CX / QX);
          return null !== (fX = null === (aX = cX.get(`${nX},${AX},${oX}`)) || void 0 === aX ? void 0 : aX[dX(XX - nX * QX, RX - AX * QX, CX - oX * QX)]) && void 0 !== fX ? fX : 0
        },
        uX = new Map,
        jX = [],
        zX = [];
      for (const [nX, AX] of LX.entries()) {
        const XX = cX.get(`${AX.x},${AX.y},${AX.z}`),
          CX = [AX.x * QX, AX.y * QX, AX.z * QX],
          fX = (RX, fX, aX) => RX < 0 || fX < 0 || aX < 0 || RX >= QX || fX >= QX || aX >= QX ? bX(CX[0] + RX, CX[1] + fX, CX[2] + aX) : XX[dX(RX, fX, aX)],
          aX = `${AX.x},${AX.z}`;
        let oX = uX.get(aX);
        void 0 === oX && (oX = {
          chunkX: AX.x,
          chunkZ: AX.z,
          heights: new Int32Array(QX * QX).fill(TX),
          colours: new Uint8Array(QX * QX * 3)
        }, uX.set(aX, oX));
        for (let nX = 0; nX < QX; nX++)
          for (let aX = 0; aX < QX; aX++)
            for (let AX = 0; AX < QX; AX++) {
              const iX = XX[dX(nX, aX, AX)];
              if (0 === iX) continue;
              const LX = CX[0] + nX,
                cX = CX[1] + aX,
                hX = CX[2] + AX,
                PX = RX(iX);
              if (null === PX) continue;
              const GX = AX * QX + nX;
              cX > oX.heights[GX] && (oX.heights[GX] = cX, oX.colours.set(PX, 3 * GX));
              !SX(iX) && (SX(fX(nX + 1, aX, AX)) || SX(fX(nX - 1, aX, AX)) || SX(fX(nX, aX + 1, AX)) || SX(fX(nX, aX - 1, AX)) || SX(fX(nX, aX, AX + 1)) || SX(fX(nX, aX, AX - 1))) && (jX.push(LX, cX, hX), zX.push(PX[0], PX[1], PX[2]))
            }
        nX % eX === eX - 1 && await WX()
      }
      if (0 === jX.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: aX.name,
        surface: {
          positions: Int32Array.from(jX),
          colours: Uint8Array.from(zX),
          count: jX.length / 3
        },
        columnTops: [...uX.values()]
      }
    }

    function SX(XX) {
      if (0 === XX) return !0;
      const RX = iX.k[XX];
      return void 0 === RX || RX.DP || RX.transTex || !1 === RX.solid
    }

    function zX(XX) {
      let RX = 1 / 0,
        CX = -1 / 0,
        fX = 1 / 0,
        aX = -1 / 0;
      for (const {
          chunkX: GX,
          chunkZ: NX,
          heights: eX
        }
        of XX) eX.forEach(((XX, nX) => {
        if (XX === TX) return;
        const AX = GX * QX + nX % QX,
          oX = NX * QX + Math.floor(nX / QX);
        RX = Math.min(RX, AX), CX = Math.max(CX, AX), fX = Math.min(fX, oX), aX = Math.max(aX, oX)
      }));
      const nX = CX - RX + 1,
        AX = aX - fX + 1,
        oX = Math.max(1, Math.ceil(nX / bX), Math.ceil(AX / bX)),
        iX = Math.ceil(nX / oX),
        LX = Math.ceil(AX / oX),
        cX = document.createElement("canvas");
      cX.width = iX, cX.height = LX;
      const dX = cX.getContext("2d");
      if (!dX) throw new Error("Couldn't draw the schematic from above.");
      const hX = dX.createImageData(iX, LX),
        PX = new Int32Array(iX * LX).fill(TX);
      for (const {
          chunkX: GX,
          chunkZ: NX,
          heights: eX,
          colours: bX
        }
        of XX) eX.forEach(((XX, RX) => {
        const aX = GX * QX + RX % QX,
          nX = NX * QX + Math.floor(RX / QX),
          AX = Math.floor((nX - fX) / oX) * iX + Math.floor((CX - aX) / oX);
        XX === TX || XX <= PX[AX] || (PX[AX] = XX, hX.data.set(bX.subarray(3 * RX, 3 * RX + 3), 4 * AX), hX.data[4 * AX + 3] = 255)
      }));
      return dX.putImageData(hX, 0, 0), {
        maxX: CX,
        minZ: fX,
        width: iX * oX,
        depth: LX * oX,
        canvas: cX
      }
    }

    function WX() {
      return new Promise((XX => {
        setTimeout(XX, 0)
      }))
    }
  },
  41152: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX
    });
    var fX = CX(41156);
    async function aX() {
      const {
        averageColors: XX
      } = await CX.e(235).then((() => CX(35613)));
      return new fX.c(XX)
    }
  },
  41156: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX,
      g: () => AX
    });
    var fX = CX(5691);
    const aX = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      nX = [150, 150, 150],
      AX = -2147483648;
    class oX {
      constructor(XX) {
        this.averages = XX, this.byId = new Map
      }
      get(XX) {
        var RX, CX, AX, oX, iX;
        const LX = this.byId.get(XX);
        if (void 0 !== LX) return LX;
        const cX = null !== (RX = null === (CX = fX.k[XX]) || void 0 === CX ? void 0 : CX.name) && void 0 !== RX ? RX : "",
          dX = cX.split("|")[0],
          hX = null !== (AX = this.averages[cX]) && void 0 !== AX ? AX : this.averages[dX],
          PX = null !== (oX = null !== (iX = null === hX || void 0 === hX ? void 0 : hX[0]) && void 0 !== iX ? iX : aX[dX]) && void 0 !== oX ? oX : 0 === (null === hX || void 0 === hX ? void 0 : hX.length) ? null : nX;
        return this.byId.set(XX, PX), PX
      }
      getDrawnIds() {
        const XX = new Uint8Array(65536);
        for (let RX = 1; RX < 65536; RX++) void 0 !== fX.k[RX] && null !== this.get(RX) && (XX[RX] = 1);
        return XX
      }
      drawPixel(XX, RX, CX, fX, aX, nX) {
        const oX = function(XX, RX, CX) {
            const fX = XX - RX + (XX - CX);
            return Math.max(.65, Math.min(1.2, .97 + .055 * fX))
          }(fX, aX === AX ? fX : aX, nX === AX ? fX : nX),
          iX = this.get(CX);
        XX[RX] = iX[0] * oX, XX[RX + 1] = iX[1] * oX, XX[RX + 2] = iX[2] * oX, XX[RX + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);