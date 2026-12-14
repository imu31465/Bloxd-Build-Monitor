export const id = 249;
export const ids = [249];
export const modules = {
  42381: (YY, QY, bY) => {
    var lY = bY(42389);

    function HY(YY) {
      for (var QY, bY, HY = 0, vY = YY.length, qY = 0; qY < YY.length;) {
        for (QY = YY[qY], bY = 0; qY < vY && YY[qY] === QY;) ++qY, ++bY;
        HY += lY.log2(bY) / 7 | 0, HY += lY.log2(QY >>> 0) / 7 | 0, HY += 2
      }
      return HY
    }
    QY.size = HY, QY.encode = function(YY, QY) {
      QY || (QY = new Uint8Array(HY(YY)));
      for (var bY, lY, vY = 0, qY = QY.length, BY = 0; BY < YY.length;) {
        for (bY = YY[BY], lY = 0; BY < YY.length && YY[BY] === bY;) ++BY, ++lY;
        for (; vY < qY && lY >= 128;) QY[vY++] = 128 + (127 & lY), lY >>>= 7;
        if (vY >= qY) throw new Error("RLE buffer overflow");
        for (QY[vY++] = lY, bY >>>= 0; vY < qY && bY >= 128;) QY[vY++] = 128 + (127 & bY), bY >>>= 7;
        if (vY >= qY) throw new Error("RLE buffer overflow");
        QY[vY++] = bY
      }
      return QY
    }, QY.decode = function(YY, QY) {
      for (var bY, lY, HY, vY, qY = QY.length, BY = YY.length, VY = 0, yY = 0; yY < BY;) {
        for (bY = 0, lY = 0; yY < BY && YY[yY] >= 128;) bY += (127 & YY[yY++]) << lY, lY += 7;
        if (bY += YY[yY++] << lY, yY >= BY) throw new Error("RLE buffer underrun");
        if (VY + bY > qY) throw new Error("Chunk buffer overflow");
        for (HY = 0, lY = 0; yY < BY && YY[yY] >= 128;) HY += (127 & YY[yY++]) << lY, lY += 7;
        if (yY >= BY) throw new Error("RLE buffer underrun");
        for (HY += YY[yY++] << lY, vY = 0; vY < bY; ++vY) QY[VY++] = HY
      }
      return QY
    }
  },
  42389: (YY, QY) => {
    function bY(YY) {
      var QY = 32;
      return (YY &= -YY) && QY--, 65535 & YY && (QY -= 16), 16711935 & YY && (QY -= 8), 252645135 & YY && (QY -= 4), 858993459 & YY && (QY -= 2), 1431655765 & YY && (QY -= 1), QY
    }
    QY.INT_BITS = 32, QY.INT_MAX = 2147483647, QY.INT_MIN = -1 << 31, QY.sign = function(YY) {
      return (YY > 0) - (YY < 0)
    }, QY.abs = function(YY) {
      var QY = YY >> 31;
      return (YY ^ QY) - QY
    }, QY.min = function(YY, QY) {
      return QY ^ (YY ^ QY) & -(YY < QY)
    }, QY.max = function(YY, QY) {
      return YY ^ (YY ^ QY) & -(YY < QY)
    }, QY.isPow2 = function(YY) {
      return !(YY & YY - 1) && !!YY
    }, QY.log2 = function(YY) {
      var QY, bY;
      return QY = (YY > 65535) << 4, QY |= bY = ((YY >>>= QY) > 255) << 3, QY |= bY = ((YY >>>= bY) > 15) << 2, (QY |= bY = ((YY >>>= bY) > 3) << 1) | (YY >>>= bY) >> 1
    }, QY.log10 = function(YY) {
      return YY >= 1e9 ? 9 : YY >= 1e8 ? 8 : YY >= 1e7 ? 7 : YY >= 1e6 ? 6 : YY >= 1e5 ? 5 : YY >= 1e4 ? 4 : YY >= 1e3 ? 3 : YY >= 100 ? 2 : YY >= 10 ? 1 : 0
    }, QY.popCount = function(YY) {
      return 16843009 * ((YY = (858993459 & (YY -= YY >>> 1 & 1431655765)) + (YY >>> 2 & 858993459)) + (YY >>> 4) & 252645135) >>> 24
    }, QY.countTrailingZeros = bY, QY.nextPow2 = function(YY) {
      return YY += 0 === YY, --YY, YY |= YY >>> 1, YY |= YY >>> 2, YY |= YY >>> 4, YY |= YY >>> 8, (YY |= YY >>> 16) + 1
    }, QY.prevPow2 = function(YY) {
      return YY |= YY >>> 1, YY |= YY >>> 2, YY |= YY >>> 4, YY |= YY >>> 8, (YY |= YY >>> 16) - (YY >>> 1)
    }, QY.parity = function(YY) {
      return YY ^= YY >>> 16, YY ^= YY >>> 8, YY ^= YY >>> 4, 27030 >>> (YY &= 15) & 1
    };
    var lY = new Array(256);
    ! function(YY) {
      for (var QY = 0; QY < 256; ++QY) {
        var bY = QY,
          lY = QY,
          HY = 7;
        for (bY >>>= 1; bY; bY >>>= 1) lY <<= 1, lY |= 1 & bY, --HY;
        YY[QY] = lY << HY & 255
      }
    }(lY), QY.reverse = function(YY) {
      return lY[255 & YY] << 24 | lY[YY >>> 8 & 255] << 16 | lY[YY >>> 16 & 255] << 8 | lY[YY >>> 24 & 255]
    }, QY.interleave2 = function(YY, QY) {
      return (YY = 1431655765 & ((YY = 858993459 & ((YY = 252645135 & ((YY = 16711935 & ((YY &= 65535) | YY << 8)) | YY << 4)) | YY << 2)) | YY << 1)) | (QY = 1431655765 & ((QY = 858993459 & ((QY = 252645135 & ((QY = 16711935 & ((QY &= 65535) | QY << 8)) | QY << 4)) | QY << 2)) | QY << 1)) << 1
    }, QY.deinterleave2 = function(YY, QY) {
      return (YY = 65535 & ((YY = 16711935 & ((YY = 252645135 & ((YY = 858993459 & ((YY = YY >>> QY & 1431655765) | YY >>> 1)) | YY >>> 2)) | YY >>> 4)) | YY >>> 16)) << 16 >> 16
    }, QY.interleave3 = function(YY, QY, bY) {
      return YY = 1227133513 & ((YY = 3272356035 & ((YY = 251719695 & ((YY = 4278190335 & ((YY &= 1023) | YY << 16)) | YY << 8)) | YY << 4)) | YY << 2), (YY |= (QY = 1227133513 & ((QY = 3272356035 & ((QY = 251719695 & ((QY = 4278190335 & ((QY &= 1023) | QY << 16)) | QY << 8)) | QY << 4)) | QY << 2)) << 1) | (bY = 1227133513 & ((bY = 3272356035 & ((bY = 251719695 & ((bY = 4278190335 & ((bY &= 1023) | bY << 16)) | bY << 8)) | bY << 4)) | bY << 2)) << 2
    }, QY.deinterleave3 = function(YY, QY) {
      return (YY = 1023 & ((YY = 4278190335 & ((YY = 251719695 & ((YY = 3272356035 & ((YY = YY >>> QY & 1227133513) | YY >>> 2)) | YY >>> 4)) | YY >>> 8)) | YY >>> 16)) << 22 >> 22
    }, QY.nextCombination = function(YY) {
      var QY = YY | YY - 1;
      return QY + 1 | (~QY & -~QY) - 1 >>> bY(YY) + 1
    }
  },
  42372: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      emptyColumnHeight: () => DY,
      loadHeatmapSchematic: () => GY,
      readSchematicBlocks: () => AY
    });
    var lY = bY(3310),
      HY = bY.n(lY),
      vY = bY(3267),
      qY = bY(42381),
      BY = bY(912),
      VY = bY(12541),
      yY = bY(42393);
    const pY = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      ZY = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: pY
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: pY
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...pY, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      fY = HY().Type.forSchema({
        type: "record",
        fields: ZY
      }),
      CY = HY().Type.forSchema({
        type: "record",
        fields: [...ZY, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...pY, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: pY
          }
        }]
      }),
      oY = 2,
      FY = 6,
      xY = 16,
      KY = 4096,
      eY = BY.f.ZZ,
      DY = -2147483648;
    async function GY(YY) {
      const QY = await (0, yY.d)(),
        bY = await AY(new Uint8Array(await YY.arrayBuffer()), (YY => QY.get(YY)));
      return {
        surface: bY.surface,
        topDown: mY(bY.columnTops)
      }
    }
    async function AY(YY, QY) {
      var bY;
      if (YY.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const lY = new DataView(YY.buffer, YY.byteOffset, YY.byteLength).getUint32(0, !0);
      if (lY > FY) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const HY = (lY >= oY ? CY : fY).decode(vY.Sp.from(YY.subarray(4)), 0).value;
      if (!HY) throw new Error("The file isn't a schematic.");
      if (0 === HY.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const BY = null !== (bY = HY.pasteOffset) && void 0 !== bY ? bY : {
          x: 0,
          y: 0,
          z: 0
        },
        VY = [BY.x, BY.y, BY.z].map((YY => Math.floor(YY / eY))),
        yY = HY.chunkData.map((YY => ({
          x: YY.x + VY[0],
          y: YY.y + VY[1],
          z: YY.z + VY[2],
          rle: YY.rle
        }))),
        pY = new Map;
      for (const [vY, fY] of yY.entries()) {
        const YY = new Uint16Array(eY ** 3);
        qY.decode(fY.rle, YY), pY.set(`${fY.x},${fY.y},${fY.z}`, YY), vY % xY === xY - 1 && await PY()
      }
      const ZY = (YY, QY, bY) => YY * eY * eY + QY * eY + bY,
        KY = (YY, QY, bY) => {
          var lY, HY;
          const vY = Math.floor(YY / eY),
            qY = Math.floor(QY / eY),
            BY = Math.floor(bY / eY);
          return null !== (lY = null === (HY = pY.get(`${vY},${qY},${BY}`)) || void 0 === HY ? void 0 : HY[ZY(YY - vY * eY, QY - qY * eY, bY - BY * eY)]) && void 0 !== lY ? lY : 0
        },
        GY = new Map,
        AY = [],
        mY = [];
      for (const [vY, qY] of yY.entries()) {
        const YY = pY.get(`${qY.x},${qY.y},${qY.z}`),
          bY = [qY.x * eY, qY.y * eY, qY.z * eY],
          lY = (QY, lY, HY) => QY < 0 || lY < 0 || HY < 0 || QY >= eY || lY >= eY || HY >= eY ? KY(bY[0] + QY, bY[1] + lY, bY[2] + HY) : YY[ZY(QY, lY, HY)],
          HY = `${qY.x},${qY.z}`;
        let BY = GY.get(HY);
        void 0 === BY && (BY = {
          chunkX: qY.x,
          chunkZ: qY.z,
          heights: new Int32Array(eY * eY).fill(DY),
          colours: new Uint8Array(eY * eY * 3)
        }, GY.set(HY, BY));
        for (let vY = 0; vY < eY; vY++)
          for (let HY = 0; HY < eY; HY++)
            for (let qY = 0; qY < eY; qY++) {
              const VY = YY[ZY(vY, HY, qY)];
              if (0 === VY) continue;
              const yY = bY[0] + vY,
                pY = bY[1] + HY,
                fY = bY[2] + qY,
                CY = QY(VY);
              if (null === CY) continue;
              const oY = qY * eY + vY;
              pY > BY.heights[oY] && (BY.heights[oY] = pY, BY.colours.set(CY, 3 * oY));
              !LY(VY) && (LY(lY(vY + 1, HY, qY)) || LY(lY(vY - 1, HY, qY)) || LY(lY(vY, HY + 1, qY)) || LY(lY(vY, HY - 1, qY)) || LY(lY(vY, HY, qY + 1)) || LY(lY(vY, HY, qY - 1))) && (AY.push(yY, pY, fY), mY.push(CY[0], CY[1], CY[2]))
            }
        vY % xY === xY - 1 && await PY()
      }
      if (0 === AY.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: HY.name,
        surface: {
          positions: Int32Array.from(AY),
          colours: Uint8Array.from(mY),
          count: AY.length / 3
        },
        columnTops: [...GY.values()]
      }
    }

    function LY(YY) {
      if (0 === YY) return !0;
      const QY = VY.f[YY];
      return void 0 === QY || QY.aZ || QY.transTex || !1 === QY.solid
    }

    function mY(YY) {
      let QY = 1 / 0,
        bY = -1 / 0,
        lY = 1 / 0,
        HY = -1 / 0;
      for (const {
          chunkX: oY,
          chunkZ: FY,
          heights: xY
        }
        of YY) xY.forEach(((YY, vY) => {
        if (YY === DY) return;
        const qY = oY * eY + vY % eY,
          BY = FY * eY + Math.floor(vY / eY);
        QY = Math.min(QY, qY), bY = Math.max(bY, qY), lY = Math.min(lY, BY), HY = Math.max(HY, BY)
      }));
      const vY = bY - QY + 1,
        qY = HY - lY + 1,
        BY = Math.max(1, Math.ceil(vY / KY), Math.ceil(qY / KY)),
        VY = Math.ceil(vY / BY),
        yY = Math.ceil(qY / BY),
        pY = document.createElement("canvas");
      pY.width = VY, pY.height = yY;
      const ZY = pY.getContext("2d");
      if (!ZY) throw new Error("Couldn't draw the schematic from above.");
      const fY = ZY.createImageData(VY, yY),
        CY = new Int32Array(VY * yY).fill(DY);
      for (const {
          chunkX: oY,
          chunkZ: FY,
          heights: xY,
          colours: KY
        }
        of YY) xY.forEach(((YY, QY) => {
        const HY = oY * eY + QY % eY,
          vY = FY * eY + Math.floor(QY / eY),
          qY = Math.floor((vY - lY) / BY) * VY + Math.floor((bY - HY) / BY);
        YY === DY || YY <= CY[qY] || (CY[qY] = YY, fY.data.set(KY.subarray(3 * QY, 3 * QY + 3), 4 * qY), fY.data[4 * qY + 3] = 255)
      }));
      return ZY.putImageData(fY, 0, 0), {
        maxX: bY,
        minZ: lY,
        width: VY * BY,
        depth: yY * BY,
        canvas: pY
      }
    }

    function PY() {
      return new Promise((YY => {
        setTimeout(YY, 0)
      }))
    }
  },
  42393: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(42396);
    async function HY() {
      const {
        averageColors: YY
      } = await bY.e(10).then((() => bY(38768)));
      return new lY.b(YY)
    }
  },
  42396: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      c: () => qY
    });
    var lY = bY(12541);
    const HY = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      vY = [150, 150, 150],
      qY = -2147483648;
    class BY {
      constructor(YY) {
        this.averages = YY, this.byId = new Map
      }
      get(YY) {
        var QY, bY, qY, BY, VY;
        const yY = this.byId.get(YY);
        if (void 0 !== yY) return yY;
        const pY = null !== (QY = null === (bY = lY.f[YY]) || void 0 === bY ? void 0 : bY.name) && void 0 !== QY ? QY : "",
          ZY = pY.split("|")[0],
          fY = null !== (qY = this.averages[pY]) && void 0 !== qY ? qY : this.averages[ZY],
          CY = null !== (BY = null !== (VY = null === fY || void 0 === fY ? void 0 : fY[0]) && void 0 !== VY ? VY : HY[ZY]) && void 0 !== BY ? BY : 0 === (null === fY || void 0 === fY ? void 0 : fY.length) ? null : vY;
        return this.byId.set(YY, CY), CY
      }
      getDrawnIds() {
        const YY = new Uint8Array(65536);
        for (let QY = 1; QY < 65536; QY++) void 0 !== lY.f[QY] && null !== this.get(QY) && (YY[QY] = 1);
        return YY
      }
      drawPixel(YY, QY, bY, lY, HY, vY) {
        const BY = function(YY, QY, bY) {
            const lY = YY - QY + (YY - bY);
            return Math.max(.65, Math.min(1.2, .97 + .055 * lY))
          }(lY, HY === qY ? lY : HY, vY === qY ? lY : vY),
          VY = this.get(bY);
        YY[QY] = VY[0] * BY, YY[QY + 1] = VY[1] * BY, YY[QY + 2] = VY[2] * BY, YY[QY + 3] = 255
      }
    }
  },
  12684: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      e: () => vY
    });
    var lY = bY(12597);
    const HY = "Air",
      vY = Object.freeze(new lY.g(HY, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);