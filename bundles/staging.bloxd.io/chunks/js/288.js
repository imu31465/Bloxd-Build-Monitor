/*! For license information please see v5qzeo.288.45379e7e.chunk.js.LICENSE.txt */
export const id = 288;
export const ids = [288];
export const modules = {
  42065: (YY, QY, bY) => {
    function lY() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function HY(YY) {
      return YY instanceof Uint8Array && (!lY() || !Buffer.isBuffer(YY))
    }

    function vY(YY) {
      return YY instanceof ArrayBuffer
    }

    function qY(YY) {
      return !!lY() && Buffer.isBuffer(YY)
    }
    var BY = bY(42070).c,
      VY = bY(42074).c,
      yY = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    QY.d = function(YY) {
      if (!HY(YY) && !vY(YY) && !qY(YY)) throw new TypeError(yY);
      var QY = !1,
        bY = !1;
      HY(YY) ? QY = !0 : vY(YY) && (bY = !0, YY = new Uint8Array(YY));
      var lY, BY, pY, ZY = new VY(YY),
        fY = ZY.maxCompressedLength();
      if (QY ? (lY = new Uint8Array(fY), pY = ZY.compressToBuffer(lY)) : bY ? (lY = new ArrayBuffer(fY), BY = new Uint8Array(lY), pY = ZY.compressToBuffer(BY)) : (lY = Buffer.alloc(fY), pY = ZY.compressToBuffer(lY)), !lY.slice) {
        var CY = new Uint8Array(Array.prototype.slice.call(lY, 0, pY));
        if (QY) return CY;
        if (bY) return CY.buffer;
        throw new Error("Not implemented")
      }
      return lY.slice(0, pY)
    }
  },
  42074: (YY, QY) => {
    var bY = new Array(15);

    function lY(YY, QY) {
      return 506832829 * YY >>> QY
    }

    function HY(YY, QY) {
      return YY[QY] + (YY[QY + 1] << 8) + (YY[QY + 2] << 16) + (YY[QY + 3] << 24)
    }

    function vY(YY, QY, bY) {
      return YY[QY] === YY[bY] && YY[QY + 1] === YY[bY + 1] && YY[QY + 2] === YY[bY + 2] && YY[QY + 3] === YY[bY + 3]
    }

    function qY(YY, QY, bY, lY, HY) {
      return bY <= 60 ? (lY[HY] = bY - 1 << 2, HY += 1) : bY < 256 ? (lY[HY] = 240, lY[HY + 1] = bY - 1, HY += 2) : (lY[HY] = 244, lY[HY + 1] = bY - 1 & 255, lY[HY + 2] = bY - 1 >>> 8, HY += 3),
        function(YY, QY, bY, lY, HY) {
          var vY;
          for (vY = 0; vY < HY; vY++) bY[lY + vY] = YY[QY + vY]
        }(YY, QY, lY, HY, bY), HY + bY
    }

    function BY(YY, QY, bY, lY) {
      return lY < 12 && bY < 2048 ? (YY[QY] = 1 + (lY - 4 << 2) + (bY >>> 8 << 5), YY[QY + 1] = 255 & bY, QY + 2) : (YY[QY] = 2 + (lY - 1 << 2), YY[QY + 1] = 255 & bY, YY[QY + 2] = bY >>> 8, QY + 3)
    }

    function VY(YY, QY, bY, lY) {
      for (; lY >= 68;) QY = BY(YY, QY, bY, 64), lY -= 64;
      return lY > 64 && (QY = BY(YY, QY, bY, 60), lY -= 60), BY(YY, QY, bY, lY)
    }

    function yY(YY, QY, BY, yY, pY) {
      for (var ZY = 1; 1 << ZY <= BY && ZY <= 14;) ZY += 1;
      var fY = 32 - (ZY -= 1);
      "undefined" === typeof bY[ZY] && (bY[ZY] = new Uint16Array(1 << ZY));
      var CY, oY = bY[ZY];
      for (CY = 0; CY < oY.length; CY++) oY[CY] = 0;
      var FY, xY, KY, eY, DY, GY, AY, LY, mY, PY, rY = QY + BY,
        jY = QY,
        cY = QY,
        hY = !0;
      if (BY >= 15)
        for (FY = rY - 15, KY = lY(HY(YY, QY += 1), fY); hY;) {
          GY = 32, eY = QY;
          do {
            if (xY = KY, AY = GY >>> 5, GY += 1, eY = (QY = eY) + AY, QY > FY) {
              hY = !1;
              break
            }
            KY = lY(HY(YY, eY), fY), DY = jY + oY[xY], oY[xY] = QY - jY
          } while (!vY(YY, QY, DY));
          if (!hY) break;
          pY = qY(YY, cY, QY - cY, yY, pY);
          do {
            for (LY = QY, mY = 4; QY + mY < rY && YY[QY + mY] === YY[DY + mY];) mY += 1;
            if (QY += mY, pY = VY(yY, pY, LY - DY, mY), cY = QY, QY >= FY) {
              hY = !1;
              break
            }
            oY[lY(HY(YY, QY - 1), fY)] = QY - 1 - jY, DY = jY + oY[PY = lY(HY(YY, QY), fY)], oY[PY] = QY - jY
          } while (vY(YY, QY, DY));
          if (!hY) break;
          KY = lY(HY(YY, QY += 1), fY)
        }
      return cY < rY && (pY = qY(YY, cY, rY - cY, yY, pY)), pY
    }

    function pY(YY) {
      this.array = YY
    }
    pY.prototype.maxCompressedLength = function() {
      var YY = this.array.length;
      return 32 + YY + Math.floor(YY / 6)
    }, pY.prototype.compressToBuffer = function(YY) {
      var QY, bY = this.array,
        lY = bY.length,
        HY = 0,
        vY = 0;
      for (vY = function(YY, QY, bY) {
          do {
            QY[bY] = 127 & YY, (YY >>>= 7) > 0 && (QY[bY] += 128), bY += 1
          } while (YY > 0);
          return bY
        }(lY, YY, vY); HY < lY;) vY = yY(bY, HY, QY = Math.min(lY - HY, 65536), YY, vY), HY += QY;
      return vY
    }, QY.c = pY
  },
  42070: (YY, QY) => {
    var bY = [0, 255, 65535, 16777215, 4294967295];

    function lY(YY, QY, bY, lY, HY) {
      var vY;
      for (vY = 0; vY < HY; vY++) bY[lY + vY] = YY[QY + vY]
    }

    function HY(YY, QY, bY, lY) {
      var HY;
      for (HY = 0; HY < lY; HY++) YY[QY + HY] = YY[QY - bY + HY]
    }

    function vY(YY) {
      this.array = YY, this.pos = 0
    }
    vY.prototype.readUncompressedLength = function() {
      for (var YY, QY, bY = 0, lY = 0; lY < 32 && this.pos < this.array.length;) {
        if (YY = this.array[this.pos], this.pos += 1, (QY = 127 & YY) << lY >>> lY !== QY) return -1;
        if (bY |= QY << lY, YY < 128) return bY;
        lY += 7
      }
      return -1
    }, vY.prototype.uncompressToBuffer = function(YY) {
      for (var QY, vY, qY, BY, VY = this.array, yY = VY.length, pY = this.pos, ZY = 0; pY < VY.length;)
        if (QY = VY[pY], pY += 1, 0 === (3 & QY)) {
          if ((vY = 1 + (QY >>> 2)) > 60) {
            if (pY + 3 >= yY) return !1;
            qY = vY - 60, vY = 1 + ((vY = VY[pY] + (VY[pY + 1] << 8) + (VY[pY + 2] << 16) + (VY[pY + 3] << 24)) & bY[qY]), pY += qY
          }
          if (pY + vY > yY) return !1;
          lY(VY, pY, YY, ZY, vY), pY += vY, ZY += vY
        } else {
          switch (3 & QY) {
            case 1:
              vY = 4 + (QY >>> 2 & 7), BY = VY[pY] + (QY >>> 5 << 8), pY += 1;
              break;
            case 2:
              if (pY + 1 >= yY) return !1;
              vY = 1 + (QY >>> 2), BY = VY[pY] + (VY[pY + 1] << 8), pY += 2;
              break;
            case 3:
              if (pY + 3 >= yY) return !1;
              vY = 1 + (QY >>> 2), BY = VY[pY] + (VY[pY + 1] << 8) + (VY[pY + 2] << 16) + (VY[pY + 3] << 24), pY += 4
          }
          if (0 === BY || BY > ZY) return !1;
          HY(YY, ZY, BY, vY), ZY += vY
        } return !0
    }, QY.c = vY
  },
  40798: YY => {
    YY.exports = function(YY, QY, bY, lY) {
      var HY = self || window;
      try {
        try {
          var vY;
          try {
            vY = new HY.Blob([YY])
          } catch (yY) {
            (vY = new(HY.BlobBuilder || HY.WebKitBlobBuilder || HY.MozBlobBuilder || HY.MSBlobBuilder)).append(YY), vY = vY.getBlob()
          }
          var qY = HY.URL || HY.webkitURL,
            BY = qY.createObjectURL(vY),
            VY = new HY[QY](BY, bY);
          return qY.revokeObjectURL(BY), VY
        } catch (yY) {
          return new HY[QY]("data:application/javascript,".concat(encodeURIComponent(YY)), bY)
        }
      } catch (yY) {
        if (!lY) throw Error("Inline worker is not supported");
        return new HY[QY](lY, bY)
      }
    }
  },
  42229: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      c: () => HY,
      d: () => yY,
      e: () => CY,
      i: () => qY,
      l: () => oY
    });
    var lY = bY(42235);
    const HY = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      vY = [-1, 1, 2, 3, 4, 5, 6, 8],
      qY = YY => {
        if (!YY || YY.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const QY = new lY.b(YY),
          bY = BY(QY),
          {
            frequencyIndex: HY,
            sampleRate: qY
          } = VY(QY),
          yY = QY.readBits(4);
        let pY = null;
        yY >= 1 && yY <= 7 && (pY = vY[yY]);
        let ZY = bY,
          fY = !1,
          CY = qY;
        if (5 === bY || 29 === bY) fY = 29 === bY, CY = VY(QY).sampleRate, ZY = BY(QY), 22 === ZY && QY.skipBits(4);
        else
          for (; QY.getBitsLeft() > 15;) {
            const YY = QY.pos;
            if (695 === QY.readBits(11)) {
              5 === BY(QY) && QY.readBits(1) && (CY = VY(QY).sampleRate, QY.getBitsLeft() > 11 && 1352 === QY.readBits(11) && (fY = !!QY.readBits(1)));
              break
            }
            QY.pos = YY + 1
          }
        return null !== pY && pY > 1 && (fY = !1), {
          objectType: bY,
          coreObjectType: ZY,
          frequencyIndex: HY,
          channelConfiguration: yY,
          outputSampleRate: CY,
          outputNumberOfChannels: fY && 1 === pY ? 2 : pY
        }
      },
      BY = YY => {
        const QY = YY.readBits(5);
        return 31 === QY ? 32 + YY.readBits(6) : QY
      },
      VY = YY => {
        const QY = YY.readBits(4);
        return 15 === QY ? {
          frequencyIndex: QY,
          sampleRate: YY.readBits(24)
        } : {
          frequencyIndex: QY,
          sampleRate: QY < HY.length ? HY[QY] : null
        }
      },
      yY = YY => {
        const QY = 5 === YY.objectType || 29 === YY.objectType,
          bY = 29 === YY.objectType,
          HY = QY ? YY.outputSampleRate / 2 : YY.outputSampleRate,
          qY = bY ? 1 : YY.outputNumberOfChannels,
          BY = vY.indexOf(qY);
        if (-1 === BY) throw new TypeError(`Unsupported number of channels: ${YY.outputNumberOfChannels}`);
        let VY = 16;
        YY.objectType >= 32 && (VY += 6), 15 === fY(HY) && (VY += 24), QY && (VY += 9, 15 === fY(YY.outputSampleRate) && (VY += 24));
        const yY = Math.ceil(VY / 8),
          CY = new Uint8Array(yY),
          oY = new lY.b(CY);
        return pY(oY, YY.objectType), ZY(oY, HY), oY.writeBits(4, BY), QY && (ZY(oY, YY.outputSampleRate), pY(oY, 2)), oY.writeBits(3, 0), CY
      },
      pY = (YY, QY) => {
        QY < 32 ? YY.writeBits(5, QY) : (YY.writeBits(5, 31), YY.writeBits(6, QY - 32))
      },
      ZY = (YY, QY) => {
        const bY = fY(QY);
        YY.writeBits(4, bY), 15 === bY && YY.writeBits(24, QY)
      },
      fY = YY => {
        const QY = HY.indexOf(YY);
        return -1 === QY ? 15 : QY
      },
      CY = YY => {
        const QY = new Uint8Array(7),
          bY = new lY.b(QY),
          {
            coreObjectType: HY,
            frequencyIndex: vY,
            channelConfiguration: qY
          } = YY,
          BY = HY - 1;
        return bY.writeBits(12, 4095), bY.writeBits(1, 0), bY.writeBits(2, 0), bY.writeBits(1, 1), bY.writeBits(2, BY), bY.writeBits(4, vY), bY.writeBits(1, 0), bY.writeBits(3, qY), bY.writeBits(1, 0), bY.writeBits(1, 0), bY.writeBits(1, 0), bY.writeBits(1, 0), bY.skipBits(13), bY.writeBits(11, 2047), bY.writeBits(2, 0), {
          header: QY,
          bitstream: bY
        }
      },
      oY = (YY, QY) => {
        YY.pos = 30, YY.writeBits(13, QY)
      }
  },
  42235: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY
    });
    class lY {
      constructor(YY) {
        this.bytes = YY, this.pos = 0
      }
      seekToByte(YY) {
        this.pos = 8 * YY
      }
      readBit() {
        const YY = Math.floor(this.pos / 8),
          QY = this.bytes[YY] ?? 0,
          bY = 7 - (7 & this.pos),
          lY = (QY & 1 << bY) >> bY;
        return this.pos++, lY
      }
      readBits(YY) {
        if (1 === YY) return this.readBit();
        let QY = 0;
        for (let bY = 0; bY < YY; bY++) QY <<= 1, QY |= this.readBit();
        return QY
      }
      writeBits(YY, QY) {
        const bY = this.pos + YY;
        for (let lY = this.pos; lY < bY; lY++) {
          const YY = Math.floor(lY / 8);
          let HY = this.bytes[YY];
          const vY = 7 - (7 & lY);
          HY &= ~(1 << vY), HY |= (QY & 1 << bY - lY - 1) >> bY - lY - 1 << vY, this.bytes[YY] = HY
        }
        this.pos = bY
      }
      copyBits(YY, QY) {
        let bY = 0;
        for (; bY < YY - 7; bY += 8) this.writeBits(8, QY.readBits(8));
        const lY = YY - bY;
        lY > 0 && this.writeBits(lY, QY.readBits(lY))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const YY = this.pos / 8,
          QY = this.bytes[YY] ?? 0;
        return this.pos += 8, QY
      }
      skipBits(YY) {
        this.pos += YY
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const YY = new lY(this.bytes);
        return YY.pos = this.pos, YY
      }
    }
  },
  42250: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => kY,
      f: () => VY,
      i: () => YQ,
      m: () => RY,
      o: () => yY,
      p: () => sY,
      r: () => oQ,
      u: () => KY,
      x: () => eY,
      y: () => SY,
      B: () => AY,
      D: () => WY,
      E: () => TY,
      H: () => IY,
      G: () => DY,
      L: () => cY,
      N: () => oY,
      R: () => jY,
      V: () => UY,
      Z: () => fY,
      bb: () => CY,
      cb: () => JY,
      fb: () => ZQ,
      jb: () => bQ,
      nb: () => XY,
      qb: () => nY,
      tb: () => aY,
      wb: () => GY,
      Ab: () => OY
    });
    var lY = bY(42241),
      HY = bY(42211),
      vY = bY(42259);
    const qY = [48e3, 44100, 32e3],
      BY = [24e3, 22050, 16e3];
    var VY, yY, pY = bY(42235),
      ZY = bY(42265);
    ! function(YY) {
      YY[YY.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", YY[YY.SLICE_DPA = 2] = "SLICE_DPA", YY[YY.SLICE_DPB = 3] = "SLICE_DPB", YY[YY.SLICE_DPC = 4] = "SLICE_DPC", YY[YY.IDR = 5] = "IDR", YY[YY.SEI = 6] = "SEI", YY[YY.SPS = 7] = "SPS", YY[YY.PPS = 8] = "PPS", YY[YY.AUD = 9] = "AUD", YY[YY.SPS_EXT = 13] = "SPS_EXT"
    }(VY || (VY = {})),
    function(YY) {
      YY[YY.RASL_N = 8] = "RASL_N", YY[YY.RASL_R = 9] = "RASL_R", YY[YY.BLA_W_LP = 16] = "BLA_W_LP", YY[YY.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", YY[YY.VPS_NUT = 32] = "VPS_NUT", YY[YY.SPS_NUT = 33] = "SPS_NUT", YY[YY.PPS_NUT = 34] = "PPS_NUT", YY[YY.AUD_NUT = 35] = "AUD_NUT", YY[YY.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", YY[YY.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(yY || (yY = {}));
    const fY = function*(YY) {
        let QY = 0,
          bY = -1;
        for (; QY < YY.length - 2;) {
          const lY = YY.indexOf(0, QY);
          if (-1 === lY || lY >= YY.length - 2) break;
          QY = lY;
          let HY = 0;
          QY + 3 < YY.length && 0 === YY[QY + 1] && 0 === YY[QY + 2] && 1 === YY[QY + 3] ? HY = 4 : 0 === YY[QY + 1] && 1 === YY[QY + 2] && (HY = 3), 0 !== HY ? (-1 !== bY && QY > bY && (yield {
            offset: bY,
            length: QY - bY
          }), bY = QY + HY, QY = bY) : QY++
        } - 1 !== bY && bY < YY.length && (yield {
          offset: bY,
          length: YY.length - bY
        })
      },
      CY = function*(YY, QY) {
        let bY = 0;
        const lY = new DataView(YY.buffer, YY.byteOffset, YY.byteLength);
        for (; bY + QY <= YY.length;) {
          let YY;
          1 === QY ? YY = lY.getUint8(bY) : 2 === QY ? YY = lY.getUint16(bY, !1) : 3 === QY ? YY = (0, HY.qb)(lY, bY, !1) : ((0, HY.L)(4 === QY), YY = lY.getUint32(bY, !1)), bY += QY, yield {
            offset: bY,
            length: YY
          }, bY += YY
        }
      },
      oY = YY => 31 & YY,
      FY = YY => {
        const QY = [],
          bY = YY.length;
        for (let lY = 0; lY < bY; lY++) lY + 2 < bY && 0 === YY[lY] && 0 === YY[lY + 1] && 3 === YY[lY + 2] ? (QY.push(0, 0), lY += 2) : QY.push(YY[lY]);
        return new Uint8Array(QY)
      },
      xY = new Uint8Array([0, 0, 0, 1]),
      KY = YY => {
        const QY = YY.reduce(((YY, QY) => YY + xY.byteLength + QY.byteLength), 0),
          bY = new Uint8Array(QY);
        let lY = 0;
        for (const HY of YY) bY.set(xY, lY), lY += xY.byteLength, bY.set(HY, lY), lY += HY.byteLength;
        return bY
      },
      eY = (YY, QY) => {
        const bY = YY.reduce(((YY, bY) => YY + QY + bY.byteLength), 0),
          lY = new Uint8Array(bY);
        let vY = 0;
        for (const qY of YY) {
          const YY = new DataView(lY.buffer, lY.byteOffset, lY.byteLength);
          switch (QY) {
            case 1:
              YY.setUint8(vY, qY.byteLength);
              break;
            case 2:
              YY.setUint16(vY, qY.byteLength, !1);
              break;
            case 3:
              (0, HY.Oc)(YY, vY, qY.byteLength, !1);
              break;
            case 4:
              YY.setUint32(vY, qY.byteLength, !1)
          }
          vY += QY, lY.set(qY, vY), vY += qY.byteLength
        }
        return lY
      },
      DY = YY => {
        try {
          const QY = [],
            bY = [],
            lY = [];
          for (const HY of fY(YY)) {
            const vY = YY.subarray(HY.offset, HY.offset + HY.length),
              qY = oY(vY[0]);
            qY === VY.SPS ? QY.push(vY) : qY === VY.PPS ? bY.push(vY) : qY === VY.SPS_EXT && lY.push(vY)
          }
          if (0 === QY.length) return null;
          if (0 === bY.length) return null;
          const vY = QY[0],
            qY = mY(vY);
          (0, HY.L)(null !== qY);
          const BY = 100 === qY.profileIdc || 110 === qY.profileIdc || 122 === qY.profileIdc || 144 === qY.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: qY.profileIdc,
            profileCompatibility: qY.constraintFlags,
            avcLevelIndication: qY.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: QY,
            pictureParameterSets: bY,
            chromaFormat: BY ? qY.chromaFormatIdc : null,
            bitDepthLumaMinus8: BY ? qY.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: BY ? qY.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: BY ? lY : null
          }
        } catch (QY) {
          return vY.e._error("Error building AVC Decoder Configuration Record:", QY), null
        }
      },
      GY = YY => {
        const QY = [];
        QY.push(YY.configurationVersion), QY.push(YY.avcProfileIndication), QY.push(YY.profileCompatibility), QY.push(YY.avcLevelIndication), QY.push(252 | 3 & YY.lengthSizeMinusOne), QY.push(224 | 31 & YY.sequenceParameterSets.length);
        for (const bY of YY.sequenceParameterSets) {
          const YY = bY.byteLength;
          QY.push(YY >> 8), QY.push(255 & YY);
          for (let lY = 0; lY < YY; lY++) QY.push(bY[lY])
        }
        QY.push(YY.pictureParameterSets.length);
        for (const bY of YY.pictureParameterSets) {
          const YY = bY.byteLength;
          QY.push(YY >> 8), QY.push(255 & YY);
          for (let lY = 0; lY < YY; lY++) QY.push(bY[lY])
        }
        if ((100 === YY.avcProfileIndication || 110 === YY.avcProfileIndication || 122 === YY.avcProfileIndication || 144 === YY.avcProfileIndication) && null !== YY.chromaFormat) {
          (0, HY.L)(null !== YY.bitDepthLumaMinus8), (0, HY.L)(null !== YY.bitDepthChromaMinus8), (0, HY.L)(null !== YY.sequenceParameterSetExt), QY.push(252 | 3 & YY.chromaFormat), QY.push(248 | 7 & YY.bitDepthLumaMinus8), QY.push(248 | 7 & YY.bitDepthChromaMinus8), QY.push(YY.sequenceParameterSetExt.length);
          for (const bY of YY.sequenceParameterSetExt) {
            const YY = bY.byteLength;
            QY.push(YY >> 8), QY.push(255 & YY);
            for (let lY = 0; lY < YY; lY++) QY.push(bY[lY])
          }
        }
        return new Uint8Array(QY)
      },
      AY = YY => {
        try {
          const QY = (0, HY.Yc)(YY);
          let bY = 0;
          const lY = QY.getUint8(bY++),
            vY = QY.getUint8(bY++),
            qY = QY.getUint8(bY++),
            BY = QY.getUint8(bY++),
            VY = 3 & QY.getUint8(bY++),
            yY = 31 & QY.getUint8(bY++),
            pY = [];
          for (let HY = 0; HY < yY; HY++) {
            const lY = QY.getUint16(bY, !1);
            bY += 2, pY.push(YY.subarray(bY, bY + lY)), bY += lY
          }
          const ZY = QY.getUint8(bY++),
            fY = [];
          for (let HY = 0; HY < ZY; HY++) {
            const lY = QY.getUint16(bY, !1);
            bY += 2, fY.push(YY.subarray(bY, bY + lY)), bY += lY
          }
          const CY = {
            configurationVersion: lY,
            avcProfileIndication: vY,
            profileCompatibility: qY,
            avcLevelIndication: BY,
            lengthSizeMinusOne: VY,
            sequenceParameterSets: pY,
            pictureParameterSets: fY,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === vY || 110 === vY || 122 === vY || 144 === vY) && bY + 4 <= YY.length) {
            const lY = 3 & QY.getUint8(bY++),
              HY = 7 & QY.getUint8(bY++),
              vY = 7 & QY.getUint8(bY++),
              qY = QY.getUint8(bY++);
            CY.chromaFormat = lY, CY.bitDepthLumaMinus8 = HY, CY.bitDepthChromaMinus8 = vY;
            const BY = [];
            for (let VY = 0; VY < qY; VY++) {
              const lY = QY.getUint16(bY, !1);
              bY += 2, BY.push(YY.subarray(bY, bY + lY)), bY += lY
            }
            CY.sequenceParameterSetExt = BY
          }
          return CY
        } catch (QY) {
          return vY.e._error("Error deserializing AVC Decoder Configuration Record:", QY), null
        }
      },
      LY = {
        1: {
          num: 1,
          den: 1
        },
        2: {
          num: 12,
          den: 11
        },
        3: {
          num: 10,
          den: 11
        },
        4: {
          num: 16,
          den: 11
        },
        5: {
          num: 40,
          den: 33
        },
        6: {
          num: 24,
          den: 11
        },
        7: {
          num: 20,
          den: 11
        },
        8: {
          num: 32,
          den: 11
        },
        9: {
          num: 80,
          den: 33
        },
        10: {
          num: 18,
          den: 11
        },
        11: {
          num: 15,
          den: 11
        },
        12: {
          num: 64,
          den: 33
        },
        13: {
          num: 160,
          den: 99
        },
        14: {
          num: 4,
          den: 3
        },
        15: {
          num: 3,
          den: 2
        },
        16: {
          num: 2,
          den: 1
        }
      },
      mY = YY => {
        try {
          const QY = FY(YY),
            bY = new pY.b(QY);
          bY.skipBits(1), bY.skipBits(2);
          if (7 !== bY.readBits(5)) return null;
          const vY = bY.readAlignedByte(),
            qY = bY.readAlignedByte(),
            BY = bY.readAlignedByte();
          (0, HY.yc)(bY);
          let VY = 1,
            yY = 0,
            ZY = 0,
            fY = 0;
          if (100 === vY || 110 === vY || 122 === vY || 244 === vY || 44 === vY || 83 === vY || 86 === vY || 118 === vY || 128 === vY) {
            VY = (0, HY.yc)(bY), 3 === VY && (fY = bY.readBits(1)), yY = (0, HY.yc)(bY), ZY = (0, HY.yc)(bY), bY.skipBits(1);
            if (bY.readBits(1))
              for (let YY = 0; YY < (3 !== VY ? 8 : 12); YY++) {
                if (bY.readBits(1)) {
                  const QY = YY < 6 ? 16 : 64;
                  let lY = 8,
                    vY = 8;
                  for (let YY = 0; YY < QY; YY++) {
                    if (0 !== vY) {
                      vY = (lY + (0, HY.zc)(bY) + 256) % 256
                    }
                    lY = 0 === vY ? lY : vY
                  }
                }
              }
          }(0, HY.yc)(bY);
          const CY = (0, HY.yc)(bY);
          if (0 === CY)(0, HY.yc)(bY);
          else if (1 === CY) {
            bY.skipBits(1), (0, HY.zc)(bY), (0, HY.zc)(bY);
            const YY = (0, HY.yc)(bY);
            for (let QY = 0; QY < YY; QY++)(0, HY.zc)(bY)
          }(0, HY.yc)(bY), bY.skipBits(1);
          const oY = (0, HY.yc)(bY),
            xY = (0, HY.yc)(bY),
            KY = 16 * (oY + 1),
            eY = 16 * (xY + 1);
          let DY = KY,
            GY = eY;
          const AY = bY.readBits(1);
          AY || bY.skipBits(1), bY.skipBits(1);
          if (bY.readBits(1)) {
            const YY = (0, HY.yc)(bY),
              QY = (0, HY.yc)(bY),
              lY = (0, HY.yc)(bY),
              vY = (0, HY.yc)(bY);
            let qY, BY;
            if (0 === (0 === fY ? VY : 0)) qY = 1, BY = 2 - AY;
            else {
              qY = 3 === VY ? 1 : 2, BY = (1 === VY ? 2 : 1) * (2 - AY)
            }
            DY -= qY * (YY + QY), GY -= BY * (lY + vY)
          }
          let mY = 2,
            rY = 2,
            jY = 2,
            cY = 0,
            hY = {
              num: 1,
              den: 1
            },
            wY = null,
            dY = null,
            gY = null,
            zY = null;
          const iY = bY.pos;
          if (bY.readBits(1)) {
            if (bY.readBits(1)) {
              const YY = bY.readBits(8);
              if (255 === YY) hY = {
                num: bY.readBits(16),
                den: bY.readBits(16)
              };
              else {
                const QY = LY[YY];
                QY && (hY = QY)
              }
            }
            bY.readBits(1) && bY.skipBits(1);
            if (bY.readBits(1)) {
              bY.skipBits(3), cY = bY.readBits(1);
              bY.readBits(1) && (mY = bY.readBits(8), rY = bY.readBits(8), jY = bY.readBits(8))
            }
            bY.readBits(1) && ((0, HY.yc)(bY), (0, HY.yc)(bY));
            bY.readBits(1) && (bY.skipBits(32), bY.skipBits(32), bY.skipBits(1));
            const YY = bY.readBits(1);
            YY && PY(bY);
            const QY = bY.readBits(1);
            QY && PY(bY), (YY || QY) && bY.skipBits(1), bY.skipBits(1), gY = bY.pos, zY = bY.readBits(1), zY && (bY.skipBits(1), (0, HY.yc)(bY), (0, HY.yc)(bY), (0, HY.yc)(bY), (0, HY.yc)(bY), wY = (0, HY.yc)(bY), dY = (0, HY.yc)(bY))
          }
          if (null === wY) {
            (0, HY.L)(null === dY);
            if (44 !== vY && 86 !== vY && 100 !== vY && 110 !== vY && 122 !== vY && 244 !== vY || !(16 & qY)) {
              const YY = oY + 1,
                QY = (2 - AY) * (xY + 1),
                bY = lY.c.find((YY => YY.level >= BY)) ?? (0, HY.cc)(lY.c),
                vY = Math.min(Math.floor(bY.maxDpbMbs / (YY * QY)), 16);
              wY = vY, dY = vY
            } else wY = 0, dY = 0
          }
          return (0, HY.L)(null !== dY), {
            emulationUnpreventedBytes: QY,
            profileIdc: vY,
            constraintFlags: qY,
            levelIdc: BY,
            frameMbsOnlyFlag: AY,
            chromaFormatIdc: VY,
            bitDepthLumaMinus8: yY,
            bitDepthChromaMinus8: ZY,
            codedWidth: KY,
            codedHeight: eY,
            displayWidth: DY,
            displayHeight: GY,
            pixelAspectRatio: hY,
            colourPrimaries: mY,
            matrixCoefficients: jY,
            transferCharacteristics: rY,
            fullRangeFlag: cY,
            numReorderFrames: wY,
            maxDecFrameBuffering: dY,
            vuiParametersFlagBitOffset: iY,
            bitstreamRestrictionFlagBitOffset: gY,
            bitstreamRestrictionFlag: zY
          }
        } catch (QY) {
          return vY.e._error("Error parsing AVC SPS:", QY), null
        }
      },
      PY = YY => {
        const QY = (0, HY.yc)(YY);
        YY.skipBits(4), YY.skipBits(4);
        for (let bY = 0; bY <= QY; bY++)(0, HY.yc)(YY), (0, HY.yc)(YY), YY.skipBits(1);
        YY.skipBits(5), YY.skipBits(5), YY.skipBits(5), YY.skipBits(5)
      },
      rY = (YY, QY) => {
        if (QY.description) {
          const bY = 3 & (0, HY.Zc)(QY.description)[21];
          return CY(YY, bY + 1)
        }
        return fY(YY)
      },
      jY = YY => YY >> 1 & 63,
      cY = YY => {
        try {
          const QY = [],
            bY = [],
            lY = [],
            qY = [];
          for (const HY of fY(YY)) {
            const vY = YY.subarray(HY.offset, HY.offset + HY.length),
              BY = jY(vY[0]);
            BY === yY.VPS_NUT ? QY.push(vY) : BY === yY.SPS_NUT ? bY.push(vY) : BY === yY.PPS_NUT ? lY.push(vY) : BY !== yY.PREFIX_SEI_NUT && BY !== yY.SUFFIX_SEI_NUT || qY.push(vY)
          }
          if (0 === bY.length || 0 === lY.length) return null;
          const BY = (YY => {
            try {
              const QY = new pY.b(FY(YY));
              QY.skipBits(16), QY.readBits(4);
              const bY = QY.readBits(3),
                lY = QY.readBits(1),
                {
                  general_profile_space: vY,
                  general_tier_flag: qY,
                  general_profile_idc: BY,
                  general_profile_compatibility_flags: VY,
                  general_constraint_indicator_flags: yY,
                  general_level_idc: ZY
                } = hY(QY, bY);
              (0, HY.yc)(QY);
              const fY = (0, HY.yc)(QY);
              let CY = 0;
              3 === fY && (CY = QY.readBits(1));
              const oY = (0, HY.yc)(QY),
                xY = (0, HY.yc)(QY);
              let KY = oY,
                eY = xY;
              if (QY.readBits(1)) {
                const YY = (0, HY.yc)(QY),
                  bY = (0, HY.yc)(QY),
                  lY = (0, HY.yc)(QY),
                  vY = (0, HY.yc)(QY);
                let qY = 1,
                  BY = 1;
                const VY = 0 === CY ? fY : 0;
                1 === VY ? (qY = 2, BY = 2) : 2 === VY && (qY = 2, BY = 1), KY -= (YY + bY) * qY, eY -= (lY + vY) * BY
              }
              const DY = (0, HY.yc)(QY),
                GY = (0, HY.yc)(QY);
              (0, HY.yc)(QY);
              const AY = QY.readBits(1);
              let LY = 0;
              for (let YY = AY ? 0 : bY; YY <= bY; YY++)(0, HY.yc)(QY), LY = (0, HY.yc)(QY), (0, HY.yc)(QY);
              (0, HY.yc)(QY), (0, HY.yc)(QY), (0, HY.yc)(QY), (0, HY.yc)(QY), (0, HY.yc)(QY), (0, HY.yc)(QY), QY.readBits(1) && QY.readBits(1) && wY(QY), QY.skipBits(1), QY.skipBits(1), QY.readBits(1) && (QY.skipBits(4), QY.skipBits(4), (0, HY.yc)(QY), (0, HY.yc)(QY), QY.skipBits(1));
              const mY = (0, HY.yc)(QY);
              if (dY(QY, mY), QY.readBits(1)) {
                const YY = (0, HY.yc)(QY);
                for (let bY = 0; bY < YY; bY++)(0, HY.yc)(QY), QY.skipBits(1)
              }
              QY.skipBits(1), QY.skipBits(1);
              let PY = 2,
                rY = 2,
                jY = 2,
                cY = 0,
                gY = 0,
                iY = {
                  num: 1,
                  den: 1
                };
              if (QY.readBits(1)) {
                const YY = zY(QY, bY);
                iY = YY.pixelAspectRatio, PY = YY.colourPrimaries, rY = YY.transferCharacteristics, jY = YY.matrixCoefficients, cY = YY.fullRangeFlag, gY = YY.minSpatialSegmentationIdc
              }
              return {
                displayWidth: KY,
                displayHeight: eY,
                pixelAspectRatio: iY,
                colourPrimaries: PY,
                transferCharacteristics: rY,
                matrixCoefficients: jY,
                fullRangeFlag: cY,
                maxDecFrameBuffering: LY + 1,
                spsMaxSubLayersMinus1: bY,
                spsTemporalIdNestingFlag: lY,
                generalProfileSpace: vY,
                generalTierFlag: qY,
                generalProfileIdc: BY,
                generalProfileCompatibilityFlags: VY,
                generalConstraintIndicatorFlags: yY,
                generalLevelIdc: ZY,
                chromaFormatIdc: fY,
                bitDepthLumaMinus8: DY,
                bitDepthChromaMinus8: GY,
                minSpatialSegmentationIdc: gY
              }
            } catch (QY) {
              return vY.e._error("Error parsing HEVC SPS:", QY), null
            }
          })(bY[0]);
          if (!BY) return null;
          let VY = 0;
          if (lY.length > 0) {
            const YY = lY[0],
              QY = new pY.b(FY(YY));
            QY.skipBits(16), (0, HY.yc)(QY), (0, HY.yc)(QY), QY.skipBits(1), QY.skipBits(1), QY.skipBits(3), QY.skipBits(1), QY.skipBits(1), (0, HY.yc)(QY), (0, HY.yc)(QY), (0, HY.zc)(QY), QY.skipBits(1), QY.skipBits(1), QY.readBits(1) && (0, HY.yc)(QY), (0, HY.zc)(QY), (0, HY.zc)(QY), QY.skipBits(1), QY.skipBits(1), QY.skipBits(1), QY.skipBits(1);
            const bY = QY.readBits(1),
              vY = QY.readBits(1);
            VY = bY || vY ? bY && !vY ? 2 : !bY && vY ? 3 : 0 : 0
          }
          const ZY = [...QY.length ? [{
            arrayCompleteness: 1,
            nalUnitType: yY.VPS_NUT,
            nalUnits: QY
          }] : [], ...bY.length ? [{
            arrayCompleteness: 1,
            nalUnitType: yY.SPS_NUT,
            nalUnits: bY
          }] : [], ...lY.length ? [{
            arrayCompleteness: 1,
            nalUnitType: yY.PPS_NUT,
            nalUnits: lY
          }] : [], ...qY.length ? [{
            arrayCompleteness: 1,
            nalUnitType: jY(qY[0][0]),
            nalUnits: qY
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: BY.generalProfileSpace,
            generalTierFlag: BY.generalTierFlag,
            generalProfileIdc: BY.generalProfileIdc,
            generalProfileCompatibilityFlags: BY.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: BY.generalConstraintIndicatorFlags,
            generalLevelIdc: BY.generalLevelIdc,
            minSpatialSegmentationIdc: BY.minSpatialSegmentationIdc,
            parallelismType: VY,
            chromaFormatIdc: BY.chromaFormatIdc,
            bitDepthLumaMinus8: BY.bitDepthLumaMinus8,
            bitDepthChromaMinus8: BY.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: BY.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: BY.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: ZY
          }
        } catch (QY) {
          return vY.e._error("Error building HEVC Decoder Configuration Record:", QY), null
        }
      },
      hY = (YY, QY) => {
        const bY = YY.readBits(2),
          lY = YY.readBits(1),
          HY = YY.readBits(5);
        let vY = 0;
        for (let pY = 0; pY < 32; pY++) vY = vY << 1 | YY.readBits(1);
        const qY = new Uint8Array(6);
        for (let pY = 0; pY < 6; pY++) qY[pY] = YY.readBits(8);
        const BY = YY.readBits(8),
          VY = [],
          yY = [];
        for (let pY = 0; pY < QY; pY++) VY.push(YY.readBits(1)), yY.push(YY.readBits(1));
        if (QY > 0)
          for (let pY = QY; pY < 8; pY++) YY.skipBits(2);
        for (let pY = 0; pY < QY; pY++) VY[pY] && YY.skipBits(88), yY[pY] && YY.skipBits(8);
        return {
          general_profile_space: bY,
          general_tier_flag: lY,
          general_profile_idc: HY,
          general_profile_compatibility_flags: vY,
          general_constraint_indicator_flags: qY,
          general_level_idc: BY
        }
      },
      wY = YY => {
        for (let QY = 0; QY < 4; QY++)
          for (let bY = 0; bY < (3 === QY ? 2 : 6); bY++) {
            if (YY.readBits(1)) {
              const bY = Math.min(64, 1 << 4 + (QY << 1));
              QY > 1 && (0, HY.zc)(YY);
              for (let QY = 0; QY < bY; QY++)(0, HY.zc)(YY)
            } else(0, HY.yc)(YY)
          }
      },
      dY = (YY, QY) => {
        const bY = [];
        for (let lY = 0; lY < QY; lY++) bY[lY] = gY(YY, lY, QY, bY)
      },
      gY = (YY, QY, bY, lY) => {
        let vY = 0,
          qY = 0,
          BY = 0;
        if (0 !== QY && (qY = YY.readBits(1)), qY) {
          if (QY === bY) {
            BY = QY - ((0, HY.yc)(YY) + 1)
          } else BY = QY - 1;
          YY.readBits(1), (0, HY.yc)(YY);
          const qY = lY[BY] ?? 0;
          for (let QY = 0; QY <= qY; QY++) {
            YY.readBits(1) || YY.readBits(1)
          }
          vY = lY[BY]
        } else {
          const QY = (0, HY.yc)(YY),
            bY = (0, HY.yc)(YY);
          for (let lY = 0; lY < QY; lY++)(0, HY.yc)(YY), YY.readBits(1);
          for (let lY = 0; lY < bY; lY++)(0, HY.yc)(YY), YY.readBits(1);
          vY = QY + bY
        }
        return vY
      },
      zY = (YY, QY) => {
        let bY = 2,
          lY = 2,
          vY = 2,
          qY = 0,
          BY = 0,
          VY = {
            num: 1,
            den: 1
          };
        if (YY.readBits(1)) {
          const QY = YY.readBits(8);
          if (255 === QY) VY = {
            num: YY.readBits(16),
            den: YY.readBits(16)
          };
          else {
            const YY = LY[QY];
            YY && (VY = YY)
          }
        }
        return YY.readBits(1) && YY.readBits(1), YY.readBits(1) && (YY.readBits(3), qY = YY.readBits(1), YY.readBits(1) && (bY = YY.readBits(8), lY = YY.readBits(8), vY = YY.readBits(8))), YY.readBits(1) && ((0, HY.yc)(YY), (0, HY.yc)(YY)), YY.readBits(1), YY.readBits(1), YY.readBits(1), YY.readBits(1) && ((0, HY.yc)(YY), (0, HY.yc)(YY), (0, HY.yc)(YY), (0, HY.yc)(YY)), YY.readBits(1) && (YY.readBits(32), YY.readBits(32), YY.readBits(1) && (0, HY.yc)(YY), YY.readBits(1) && iY(YY, !0, QY)), YY.readBits(1) && (YY.readBits(1), YY.readBits(1), YY.readBits(1), BY = (0, HY.yc)(YY), (0, HY.yc)(YY), (0, HY.yc)(YY), (0, HY.yc)(YY), (0, HY.yc)(YY)), {
          pixelAspectRatio: VY,
          colourPrimaries: bY,
          transferCharacteristics: lY,
          matrixCoefficients: vY,
          fullRangeFlag: qY,
          minSpatialSegmentationIdc: BY
        }
      },
      iY = (YY, QY, bY) => {
        let lY = !1,
          vY = !1,
          qY = !1;
        QY && (lY = 1 === YY.readBits(1), vY = 1 === YY.readBits(1), (lY || vY) && (qY = 1 === YY.readBits(1), qY && (YY.readBits(8), YY.readBits(5), YY.readBits(1), YY.readBits(5)), YY.readBits(4), YY.readBits(4), qY && YY.readBits(4), YY.readBits(5), YY.readBits(5), YY.readBits(5)));
        for (let BY = 0; BY <= bY; BY++) {
          let QY = !0;
          1 === YY.readBits(1) || (QY = 1 === YY.readBits(1));
          let bY = !1;
          QY ? (0, HY.yc)(YY) : bY = 1 === YY.readBits(1);
          let BY = 1;
          if (!bY) {
            BY = (0, HY.yc)(YY) + 1
          }
          lY && uY(YY, BY, qY), vY && uY(YY, BY, qY)
        }
      },
      uY = (YY, QY, bY) => {
        for (let lY = 0; lY < QY; lY++)(0, HY.yc)(YY), (0, HY.yc)(YY), bY && ((0, HY.yc)(YY), (0, HY.yc)(YY)), YY.readBits(1)
      },
      OY = YY => {
        const QY = [];
        QY.push(YY.configurationVersion), QY.push((3 & YY.generalProfileSpace) << 6 | (1 & YY.generalTierFlag) << 5 | 31 & YY.generalProfileIdc), QY.push(YY.generalProfileCompatibilityFlags >>> 24 & 255), QY.push(YY.generalProfileCompatibilityFlags >>> 16 & 255), QY.push(YY.generalProfileCompatibilityFlags >>> 8 & 255), QY.push(255 & YY.generalProfileCompatibilityFlags), QY.push(...YY.generalConstraintIndicatorFlags), QY.push(255 & YY.generalLevelIdc), QY.push(240 | YY.minSpatialSegmentationIdc >> 8 & 15), QY.push(255 & YY.minSpatialSegmentationIdc), QY.push(252 | 3 & YY.parallelismType), QY.push(252 | 3 & YY.chromaFormatIdc), QY.push(248 | 7 & YY.bitDepthLumaMinus8), QY.push(248 | 7 & YY.bitDepthChromaMinus8), QY.push(YY.avgFrameRate >> 8 & 255), QY.push(255 & YY.avgFrameRate), QY.push((3 & YY.constantFrameRate) << 6 | (7 & YY.numTemporalLayers) << 3 | (1 & YY.temporalIdNested) << 2 | 3 & YY.lengthSizeMinusOne), QY.push(255 & YY.arrays.length);
        for (const bY of YY.arrays) {
          QY.push((1 & bY.arrayCompleteness) << 7 | 63 & bY.nalUnitType), QY.push(bY.nalUnits.length >> 8 & 255), QY.push(255 & bY.nalUnits.length);
          for (const YY of bY.nalUnits) {
            QY.push(YY.length >> 8 & 255), QY.push(255 & YY.length);
            for (let bY = 0; bY < YY.length; bY++) QY.push(YY[bY])
          }
        }
        return new Uint8Array(QY)
      },
      WY = YY => {
        try {
          const QY = (0, HY.Yc)(YY);
          let bY = 0;
          const lY = QY.getUint8(bY++),
            vY = QY.getUint8(bY++),
            qY = vY >> 6 & 3,
            BY = vY >> 5 & 1,
            VY = 31 & vY,
            yY = QY.getUint32(bY, !1);
          bY += 4;
          const pY = YY.subarray(bY, bY + 6);
          bY += 6;
          const ZY = QY.getUint8(bY++),
            fY = (15 & QY.getUint8(bY++)) << 8 | QY.getUint8(bY++),
            CY = 3 & QY.getUint8(bY++),
            oY = 3 & QY.getUint8(bY++),
            FY = 7 & QY.getUint8(bY++),
            xY = 7 & QY.getUint8(bY++),
            KY = QY.getUint16(bY, !1);
          bY += 2;
          const eY = QY.getUint8(bY++),
            DY = eY >> 6 & 3,
            GY = eY >> 3 & 7,
            AY = eY >> 2 & 1,
            LY = 3 & eY,
            mY = QY.getUint8(bY++),
            PY = [];
          for (let HY = 0; HY < mY; HY++) {
            const lY = QY.getUint8(bY++),
              HY = lY >> 7 & 1,
              vY = 63 & lY,
              qY = QY.getUint16(bY, !1);
            bY += 2;
            const BY = [];
            for (let VY = 0; VY < qY; VY++) {
              const lY = QY.getUint16(bY, !1);
              bY += 2, BY.push(YY.subarray(bY, bY + lY)), bY += lY
            }
            PY.push({
              arrayCompleteness: HY,
              nalUnitType: vY,
              nalUnits: BY
            })
          }
          return {
            configurationVersion: lY,
            generalProfileSpace: qY,
            generalTierFlag: BY,
            generalProfileIdc: VY,
            generalProfileCompatibilityFlags: yY,
            generalConstraintIndicatorFlags: pY,
            generalLevelIdc: ZY,
            minSpatialSegmentationIdc: fY,
            parallelismType: CY,
            chromaFormatIdc: oY,
            bitDepthLumaMinus8: FY,
            bitDepthChromaMinus8: xY,
            avgFrameRate: KY,
            constantFrameRate: DY,
            numTemporalLayers: GY,
            temporalIdNested: AY,
            lengthSizeMinusOne: LY,
            arrays: PY
          }
        } catch (QY) {
          return vY.e._error("Error deserializing HEVC Decoder Configuration Record:", QY), null
        }
      };
    var tY;
    ! function(YY) {
      YY[YY.audAllowed = 0] = "audAllowed", YY[YY.beforeFirstVcl = 1] = "beforeFirstVcl", YY[YY.afterFirstVcl = 2] = "afterFirstVcl", YY[YY.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", YY[YY.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(tY || (tY = {}));
    const EY = {
        1: {
          colourPrimaries: 5,
          transferCharacteristics: 6,
          matrixCoefficients: 5
        },
        2: {
          colourPrimaries: 1,
          transferCharacteristics: 1,
          matrixCoefficients: 1
        },
        3: {
          colourPrimaries: 6,
          transferCharacteristics: 6,
          matrixCoefficients: 6
        },
        4: {
          colourPrimaries: 7,
          transferCharacteristics: 7,
          matrixCoefficients: 7
        },
        5: {
          colourPrimaries: 9,
          transferCharacteristics: 14,
          matrixCoefficients: 9
        },
        7: {
          colourPrimaries: 1,
          transferCharacteristics: 13,
          matrixCoefficients: 0
        }
      },
      UY = YY => {
        const QY = new pY.b(YY);
        if (2 !== QY.readBits(2)) return null;
        const bY = QY.readBits(1),
          vY = (QY.readBits(1) << 1) + bY;
        3 === vY && QY.skipBits(1);
        if (1 === QY.readBits(1)) return null;
        if (0 !== QY.readBits(1)) return null;
        QY.skipBits(2);
        if (4817730 !== QY.readBits(24)) return null;
        let qY = 8;
        if (vY >= 2) {
          qY = QY.readBits(1) ? 12 : 10
        }
        const BY = QY.readBits(3);
        let VY = 0,
          yY = 0;
        if (7 !== BY) {
          if (yY = QY.readBits(1), 1 === vY || 3 === vY) {
            const YY = QY.readBits(1),
              bY = QY.readBits(1);
            VY = YY || bY ? YY && !bY ? 2 : 1 : 3, QY.skipBits(1)
          } else VY = 1
        } else VY = 3, yY = 1;
        const ZY = (QY.readBits(16) + 1) * (QY.readBits(16) + 1);
        let fY = (0, HY.cc)(lY.u).level;
        for (const HY of lY.u)
          if (ZY <= HY.maxPictureSize) {
            fY = HY.level;
            break
          } const CY = EY[BY];
        return {
          profile: vY,
          level: fY,
          bitDepth: qY,
          chromaSubsampling: VY,
          videoFullRangeFlag: yY,
          colourPrimaries: CY?.colourPrimaries ?? 2,
          transferCharacteristics: CY?.transferCharacteristics ?? 2,
          matrixCoefficients: CY?.matrixCoefficients ?? 2
        }
      },
      NY = function*(YY) {
        const QY = new pY.b(YY),
          bY = () => {
            let YY = 0;
            for (let bY = 0; bY < 8; bY++) {
              const lY = QY.readAlignedByte();
              if (YY += (127 & lY) * 2 ** (7 * bY), !(128 & lY)) break;
              if (7 === bY && 128 & lY) return null
            }
            return YY > 2 ** 32 - 1 ? null : YY
          };
        for (; QY.getBitsLeft() >= 8;) {
          QY.skipBits(1);
          const lY = QY.readBits(4),
            vY = QY.readBits(1),
            qY = QY.readBits(1);
          let BY;
          if (QY.skipBits(1), vY && QY.skipBits(8), qY) {
            const YY = bY();
            if (null === YY) return;
            BY = YY
          } else BY = Math.floor(QY.getBitsLeft() / 8);
          (0, HY.L)(QY.pos % 8 === 0), yield {
            type: lY,
            data: YY.subarray(QY.pos / 8, QY.pos / 8 + BY)
          }, QY.skipBits(8 * BY)
        }
      },
      IY = YY => {
        for (const {
            type: QY,
            data: bY
          }
          of NY(YY)) {
          if (1 !== QY) continue;
          const YY = new pY.b(bY),
            lY = YY.readBits(3),
            HY = (YY.readBits(1), YY.readBits(1));
          let vY = 0,
            qY = 0,
            BY = 0;
          if (HY) vY = YY.readBits(5);
          else {
            let QY = 0;
            if (YY.readBits(1)) {
              YY.skipBits(32), YY.skipBits(32);
              if (YY.readBits(1)) {
                let QY = 0;
                for (; QY < 32 && !YY.readBits(1);) QY++;
                QY < 32 && YY.skipBits(QY)
              }
              QY = YY.readBits(1), QY && (BY = YY.readBits(5), YY.skipBits(32), YY.skipBits(5), YY.skipBits(5))
            }
            const bY = YY.readBits(1),
              lY = YY.readBits(5);
            for (let HY = 0; HY <= lY; HY++) {
              YY.skipBits(12);
              const lY = YY.readBits(5);
              if (0 === HY && (vY = lY), lY > 7) {
                const QY = YY.readBits(1);
                0 === HY && (qY = QY)
              }
              if (QY) {
                if (YY.readBits(1)) {
                  const QY = BY + 1;
                  YY.skipBits(QY), YY.skipBits(QY), YY.skipBits(1)
                }
              }
              if (bY) {
                YY.readBits(1) && YY.skipBits(4)
              }
            }
          }
          const VY = YY.readBits(4),
            yY = YY.readBits(4),
            ZY = VY + 1;
          YY.skipBits(ZY);
          const fY = yY + 1;
          YY.skipBits(fY);
          let CY = 0;
          if (CY = HY ? 0 : YY.readBits(1), CY && (YY.skipBits(4), YY.skipBits(3)), YY.skipBits(1), YY.skipBits(1), YY.skipBits(1), !HY) {
            YY.skipBits(1), YY.skipBits(1), YY.skipBits(1), YY.skipBits(1);
            const QY = YY.readBits(1);
            QY && (YY.skipBits(1), YY.skipBits(1));
            let bY = 0;
            if (bY = YY.readBits(1) ? 2 : YY.readBits(1), bY > 0) {
              YY.readBits(1) || YY.skipBits(1)
            }
            QY && YY.skipBits(3)
          }
          YY.skipBits(1), YY.skipBits(1), YY.skipBits(1);
          const oY = YY.readBits(1);
          let FY = 8;
          if (2 === lY && oY) {
            FY = YY.readBits(1) ? 12 : 10
          } else lY <= 2 && (FY = oY ? 10 : 8);
          let xY = 0;
          1 !== lY && (xY = YY.readBits(1));
          let KY = 2,
            eY = 2,
            DY = 2;
          YY.readBits(1) && (KY = YY.readBits(8), eY = YY.readBits(8), DY = YY.readBits(8));
          let GY = 0,
            AY = 1,
            LY = 1,
            mY = 0;
          return xY ? GY = YY.readBits(1) : 1 === KY && 13 === eY && 0 === DY ? (GY = 1, AY = 0, LY = 0) : (GY = YY.readBits(1), 0 === lY ? (AY = 1, LY = 1) : 1 === lY ? (AY = 0, LY = 0) : 12 === FY ? (AY = YY.readBits(1), LY = AY ? YY.readBits(1) : 0) : (AY = 1, LY = 0), AY && LY && (mY = YY.readBits(2))), {
            profile: lY,
            level: vY,
            tier: qY,
            bitDepth: FY,
            monochrome: xY,
            chromaSubsamplingX: AY,
            chromaSubsamplingY: LY,
            chromaSamplePosition: mY,
            videoFullRangeFlag: GY,
            colourPrimaries: KY,
            transferCharacteristics: eY,
            matrixCoefficients: DY
          }
        }
        return null
      },
      sY = YY => 2 !== YY.colourPrimaries || 2 !== YY.transferCharacteristics || 2 !== YY.matrixCoefficients,
      nY = YY => {
        const QY = (0, HY.Yc)(YY),
          bY = QY.getUint8(9),
          lY = QY.getUint16(10, !0),
          vY = QY.getUint32(12, !0),
          qY = QY.getInt16(16, !0),
          BY = QY.getUint8(18);
        let VY = null;
        return BY && (VY = YY.subarray(19, 21 + bY)), {
          outputChannelCount: bY,
          preSkip: lY,
          inputSampleRate: vY,
          outputGain: qY,
          channelMappingFamily: BY,
          channelMappingTable: VY
        }
      },
      MY = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      aY = YY => {
        const QY = YY[0] >> 3,
          bY = 3 & YY[0];
        let lY;
        return lY = 0 === bY ? 1 : 1 === bY || 2 === bY ? 2 : 63 & YY[1], {
          durationInSamples: MY[QY] * lY
        }
      },
      XY = YY => {
        if (YY.length < 7) throw new Error("Setup header is too short.");
        if (5 !== YY[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...YY.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const QY = YY.length,
          bY = new Uint8Array(QY);
        for (let pY = 0; pY < QY; pY++) bY[pY] = YY[QY - 1 - pY];
        const lY = new pY.b(bY);
        let HY = 0;
        for (; lY.getBitsLeft() > 97;)
          if (1 === lY.readBits(1)) {
            HY = lY.pos;
            break
          } if (0 === HY) throw new Error("Invalid Setup header: framing bit not found.");
        let vY = 0,
          qY = !1,
          BY = 0;
        for (; lY.getBitsLeft() >= 97;) {
          const YY = lY.pos,
            QY = lY.readBits(8),
            bY = lY.readBits(16),
            HY = lY.readBits(16);
          if (QY > 63 || 0 !== bY || 0 !== HY) {
            lY.pos = YY;
            break
          }
          if (lY.skipBits(1), vY++, vY > 64) break;
          lY.clone().readBits(6) + 1 === vY && (qY = !0, BY = vY)
        }
        if (!qY) throw new Error("Invalid Setup header: mode header not found.");
        if (BY > 63) throw new Error(`Unsupported mode count: ${BY}.`);
        const VY = BY;
        lY.pos = 0, lY.skipBits(HY);
        const yY = Array(VY).fill(0);
        for (let pY = VY - 1; pY >= 0; pY--) lY.skipBits(40), yY[pY] = lY.readBits(1);
        return {
          modeBlockflags: yY
        }
      },
      TY = (YY, QY, bY) => {
        switch (YY) {
          case "avc":
            for (const YY of ((YY, QY) => {
                if (QY.description) {
                  const bY = 3 & (0, HY.Zc)(QY.description)[4];
                  return CY(YY, bY + 1)
                }
                return fY(YY)
              })(bY, QY)) {
              const QY = bY[YY.offset],
                lY = oY(QY);
              if (lY >= VY.NON_IDR_SLICE && lY <= VY.SLICE_DPC) return "delta";
              if (lY === VY.IDR) return "key";
              if (lY === VY.SEI && !(0, HY.Ab)()) {
                const QY = bY.subarray(YY.offset, YY.offset + YY.length),
                  lY = FY(QY);
                let vY = 1;
                do {
                  let YY = 0;
                  for (;;) {
                    const QY = lY[vY++];
                    if (void 0 === QY) break;
                    if (YY += QY, QY < 255) break
                  }
                  let QY = 0;
                  for (;;) {
                    const YY = lY[vY++];
                    if (void 0 === YY) break;
                    if (QY += YY, YY < 255) break
                  }
                  if (YY === 6) {
                    const YY = new pY.b(lY);
                    YY.pos = 8 * vY;
                    const QY = (0, HY.yc)(YY),
                      bY = YY.readBits(1);
                    if (0 === QY && 1 === bY) return "key"
                  }
                  vY += QY
                } while (vY < lY.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const YY of rY(bY, QY)) {
              const QY = jY(bY[YY.offset]);
              if (QY < yY.BLA_W_LP) return "delta";
              if (QY <= yY.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & bY[0]) ? "key" : "delta";
          case "vp9": {
            const YY = new pY.b(bY);
            if (2 !== YY.readBits(2)) return null;
            const QY = YY.readBits(1);
            3 === (YY.readBits(1) << 1) + QY && YY.skipBits(1);
            if (YY.readBits(1)) return null;
            return 0 === YY.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let YY = !1;
            for (const {
                type: QY,
                data: lY
              }
              of NY(bY))
              if (1 === QY) {
                const QY = new pY.b(lY);
                QY.skipBits(4), YY = !!QY.readBits(1)
              } else if (3 === QY || 6 === QY || 7 === QY) {
              if (YY) return "key";
              const QY = new pY.b(lY);
              if (QY.readBits(1)) return null;
              return 0 === QY.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, HY.H)(YY), (0, HY.L)(!1)
        }
      };
    var RY;
    ! function(YY) {
      YY[YY.STREAMINFO = 0] = "STREAMINFO", YY[YY.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", YY[YY.PICTURE = 6] = "PICTURE"
    }(RY || (RY = {}));
    const SY = (YY, QY, bY) => {
        const lY = [YY],
          vY = HY.Tc.encode(ZY.d);
        let qY = new Uint8Array(4 + vY.length),
          BY = new DataView(qY.buffer);
        BY.setUint32(0, vY.length, !0), qY.set(vY, 4), lY.push(qY);
        const VY = [],
          yY = (YY, QY) => {
            const bY = `${YY}=${QY}`,
              vY = HY.Tc.encode(bY);
            qY = new Uint8Array(4 + vY.length), BY = new DataView(qY.buffer), BY.setUint32(0, vY.length, !0), qY.set(vY, 4), lY.push(qY), VY.push(YY)
          };
        for (const {
            key: ZY,
            value: FY
          }
          of(0, HY.$b)(QY)) switch (ZY) {
          case "title":
            yY("TITLE", FY);
            break;
          case "description":
            yY("DESCRIPTION", FY);
            break;
          case "artist":
            yY("ARTIST", FY);
            break;
          case "album":
            yY("ALBUM", FY);
            break;
          case "albumArtist":
            yY("ALBUMARTIST", FY);
            break;
          case "genre":
            yY("GENRE", FY);
            break;
          case "date":
            yY("DATE", FY.toISOString().slice(0, 10));
            break;
          case "comment":
            yY("COMMENT", FY);
            break;
          case "lyrics":
            yY("LYRICS", FY);
            break;
          case "trackNumber":
            yY("TRACKNUMBER", FY.toString());
            break;
          case "tracksTotal":
            yY("TRACKTOTAL", FY.toString());
            break;
          case "discNumber":
            yY("DISCNUMBER", FY.toString());
            break;
          case "discsTotal":
            yY("DISCTOTAL", FY.toString());
            break;
          case "beatsPerMinute":
            yY("BPM", FY.toString());
            break;
          case "images":
            if (!bY) break;
            for (const YY of FY) {
              const QY = "coverFront" === YY.kind ? 3 : "coverBack" === YY.kind ? 4 : 0,
                bY = new Uint8Array(YY.mimeType.length);
              for (let HY = 0; HY < YY.mimeType.length; HY++) bY[HY] = YY.mimeType.charCodeAt(HY);
              const lY = HY.Tc.encode(YY.description ?? ""),
                vY = new Uint8Array(8 + bY.length + 4 + lY.length + 16 + 4 + YY.data.length),
                qY = (0, HY.Yc)(vY);
              qY.setUint32(0, QY, !1), qY.setUint32(4, bY.length, !1), vY.set(bY, 8), qY.setUint32(8 + bY.length, lY.length, !1), vY.set(lY, 12 + bY.length), qY.setUint32(28 + bY.length + lY.length, YY.data.length, !1), vY.set(YY.data, 32 + bY.length + lY.length);
              yY("METADATA_BLOCK_PICTURE", (0, HY.P)(vY))
            }
            break;
          case "raw":
            break;
          default:
            (0, HY.H)(ZY)
        }
        if (QY.raw)
          for (const HY in QY.raw) {
            const YY = QY.raw[HY] ?? QY.raw[HY.toLowerCase()];
            if ("vendor" !== HY && null != YY && !VY.includes(HY))
              if ("string" === typeof YY) yY(HY, YY);
              else if (Array.isArray(YY)) {
              if (YY.every((YY => "string" === typeof YY)))
                for (const QY of YY) yY(HY, QY)
            }
          }
        const pY = new Uint8Array(4);
        (0, HY.Yc)(pY).setUint32(0, VY.length, !0), lY.splice(2, 0, pY);
        const fY = lY.reduce(((YY, QY) => YY + QY.length), 0),
          CY = new Uint8Array(fY);
        let oY = 0;
        for (const HY of lY) CY.set(HY, oY), oY += HY.length;
        return CY
      },
      JY = YY => {
        if (YY.length < 7) return null;
        if (11 !== YY[0] || 119 !== YY[1]) return null;
        const QY = new pY.b(YY);
        QY.skipBits(16), QY.skipBits(16);
        const bY = QY.readBits(2);
        if (3 === bY) return null;
        const lY = QY.readBits(6),
          HY = QY.readBits(5);
        if (HY > 8) return null;
        const vY = QY.readBits(3),
          qY = QY.readBits(3);
        0 !== (1 & qY) && 1 !== qY && QY.skipBits(2), 0 !== (4 & qY) && QY.skipBits(2), 2 === qY && QY.skipBits(2);
        return {
          fscod: bY,
          bsid: HY,
          bsmod: vY,
          acmod: qY,
          lfeon: QY.readBits(1),
          bitRateCode: Math.floor(lY / 2)
        }
      },
      kY = new Uint8Array([5, 4, 65, 67, 45, 51]),
      YQ = new Uint8Array([5, 4, 69, 65, 67, 51]),
      QQ = [1, 2, 3, 6],
      bQ = YY => {
        if (YY.length < 6) return null;
        if (11 !== YY[0] || 119 !== YY[1]) return null;
        const QY = new pY.b(YY);
        QY.skipBits(16);
        const bY = QY.readBits(2);
        if (QY.skipBits(3), 0 !== bY && 2 !== bY) return null;
        const lY = QY.readBits(11),
          HY = QY.readBits(2);
        let vY, VY = 0;
        3 === HY ? (VY = QY.readBits(2), vY = 3) : vY = QY.readBits(2);
        const yY = QY.readBits(3),
          ZY = QY.readBits(1),
          fY = QY.readBits(5);
        if (fY < 11 || fY > 16) return null;
        const CY = QQ[vY];
        let oY;
        oY = HY < 3 ? qY[HY] / 1e3 : BY[VY] / 1e3;
        return {
          dataRate: Math.round((lY + 1) * oY / (16 * CY)),
          substreams: [{
            fscod: HY,
            fscod2: VY,
            bsid: fY,
            bsmod: 0,
            acmod: yY,
            lfeon: ZY,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      lQ = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      HQ = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      vQ = [16, 16, 20, 20, 0, 24, 24, 0],
      qQ = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      BQ = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      VQ = [32e3, 44100, 48e3, 0],
      yQ = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      pQ = [512, 1024, 2048, 4096],
      ZQ = YY => {
        const QY = fQ(YY),
          bY = (0, HY.Yc)(YY);
        let lY = QY ? 4 * Math.ceil(QY.frameSize / 4) : 0,
          vY = null;
        for (; lY + 4 <= YY.length && 1683496997 === bY.getUint32(lY);) {
          const QY = CQ(YY.subarray(lY));
          if (!QY) break;
          vY ??= QY, lY += QY.frameSize
        }
        if (QY) return {
          frameSize: vY ? lY : QY.frameSize,
          sampleRate: QY.sampleRate,
          numberOfChannels: QY.numberOfChannels,
          sampleCount: QY.sampleCount,
          channelLayout: QY.channelLayout,
          pcmResolution: QY.pcmResolution,
          bitRate: QY.bitRate,
          core: QY,
          hasExtensions: null !== vY
        };
        if (!vY?.asset) return null;
        const {
          asset: qY
        } = vY;
        return {
          frameSize: lY,
          sampleRate: qY.sampleRate,
          numberOfChannels: qY.numberOfChannels,
          sampleCount: qY.sampleCount,
          channelLayout: qY.channelLayout,
          pcmResolution: qY.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      fQ = YY => {
        if (YY.length < 18) return null;
        if (127 !== YY[0] || 254 !== YY[1] || 128 !== YY[2] || 1 !== YY[3]) return null;
        const QY = new pY.b(YY);
        if (QY.skipBits(32), QY.skipBits(1), 31 !== QY.readBits(5)) return null;
        const bY = QY.readBits(1),
          lY = QY.readBits(7) + 1;
        if (lY % 8 !== 0) return null;
        const HY = QY.readBits(14) + 1;
        if (HY < 96) return null;
        const vY = QY.readBits(6);
        if (vY >= qQ.length) return null;
        const qY = lQ[QY.readBits(4)];
        if (0 === qY) return null;
        const BY = HQ[QY.readBits(5)];
        if (0 !== QY.readBits(1)) return null;
        QY.skipBits(4), QY.skipBits(5);
        const VY = QY.readBits(2);
        if (3 === VY) return null;
        QY.skipBits(1), bY && QY.skipBits(16), QY.skipBits(7);
        const yY = vQ[QY.readBits(3)];
        if (0 === yY) return null;
        const ZY = 0 !== VY;
        return {
          frameSize: HY,
          sampleRate: qY,
          numberOfChannels: qQ[vY] + (ZY ? 1 : 0),
          sampleCount: 32 * lY,
          channelLayout: BQ[vY] | (ZY ? 8 : 0),
          amode: vY,
          lfePresent: ZY,
          bitRate: BY,
          pcmResolution: yY
        }
      },
      CQ = YY => {
        if (YY.length < 10) return null;
        if (100 !== YY[0] || 88 !== YY[1] || 32 !== YY[2] || 37 !== YY[3]) return null;
        const QY = new pY.b(YY);
        QY.skipBits(32), QY.skipBits(8);
        const bY = QY.readBits(2),
          lY = QY.readBits(1),
          vY = 8 + 4 * lY,
          qY = 16 + 4 * lY;
        QY.skipBits(vY);
        const BY = QY.readBits(qY) + 1,
          VY = {
            frameSize: BY,
            asset: null
          };
        if (!QY.readBits(1)) return VY;
        const yY = VQ[QY.readBits(2)],
          ZY = 512 * (QY.readBits(3) + 1);
        QY.readBits(1) && QY.skipBits(36);
        const fY = QY.readBits(3) + 1,
          CY = QY.readBits(3) + 1,
          oY = [];
        for (let HY = 0; HY < fY; HY++) oY.push(QY.readBits(bY + 1));
        for (const pY of oY) QY.skipBits(8 * (0, HY.sc)(pY));
        if (QY.readBits(1)) {
          QY.skipBits(2);
          const YY = QY.readBits(2) + 1 << 2,
            bY = QY.readBits(2) + 1;
          QY.skipBits(bY * YY)
        }
        for (let HY = 0; HY < CY; HY++) QY.skipBits(qY);
        QY.skipBits(9), QY.skipBits(3), QY.readBits(1) && QY.skipBits(4), QY.readBits(1) && QY.skipBits(24), QY.readBits(1) && QY.skipBits(8 * (QY.readBits(10) + 1));
        const FY = QY.readBits(5) + 1,
          xY = yQ[QY.readBits(4)],
          KY = QY.readBits(8) + 1;
        let eY = 0;
        if (QY.readBits(1) && (KY > 2 && QY.skipBits(1), KY > 6 && QY.skipBits(1), QY.readBits(1))) {
          const YY = QY.readBits(2) + 1 << 2;
          eY = QY.readBits(YY)
        }
        return 0 === yY || QY.getBitsLeft() < 0 ? VY : {
          frameSize: BY,
          asset: {
            sampleRate: xY,
            numberOfChannels: KY,
            sampleCount: Math.round(ZY * xY / yY),
            channelLayout: eY,
            pcmResolution: FY
          }
        }
      },
      oQ = YY => {
        const QY = new Uint8Array(20),
          bY = (0, HY.Yc)(QY);
        bY.setUint32(0, YY.sampleRate), bY.setUint32(4, YY.bitRate), bY.setUint32(8, YY.bitRate), QY[12] = YY.pcmResolution;
        const lY = YY.core && !YY.hasExtensions ? 1 : 0,
          vY = new pY.b(QY);
        return vY.seekToByte(13), vY.writeBits(2, Math.max(pQ.indexOf(YY.sampleCount), 0)), vY.writeBits(5, lY), vY.writeBits(1, YY.core?.lfePresent ? 1 : 0), vY.writeBits(6, YY.core?.amode ?? 0), vY.writeBits(14, YY.core ? YY.core.frameSize - 1 : 0), vY.writeBits(1, 0), vY.writeBits(3, 0), vY.writeBits(16, YY.channelLayout), vY.writeBits(1, 0), vY.writeBits(1, 0), vY.writeBits(1, 0), vY.writeBits(5, 0), QY
      }
  },
  42241: (YY, QY, bY) => {
    bY.d(QY, {
      C: () => LY,
      D: () => AY,
      H: () => GY,
      L: () => wY,
      M: () => hY,
      N: () => cY,
      Q: () => jY,
      T: () => tY,
      U: () => EY,
      Y: () => OY,
      b: () => VY,
      c: () => pY,
      f: () => BY,
      h: () => PY,
      l: () => qY,
      o: () => yY,
      q: () => vY,
      u: () => fY,
      x: () => mY,
      y: () => DY
    });
    var lY = bY(42250),
      HY = bY(42211);
    const vY = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      qY = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      BY = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      VY = [...BY, ...qY],
      yY = ["webvtt"],
      pY = [{
        maxMacroblocks: 99,
        maxBitrate: 64e3,
        maxDpbMbs: 396,
        level: 10
      }, {
        maxMacroblocks: 396,
        maxBitrate: 192e3,
        maxDpbMbs: 900,
        level: 11
      }, {
        maxMacroblocks: 396,
        maxBitrate: 384e3,
        maxDpbMbs: 2376,
        level: 12
      }, {
        maxMacroblocks: 396,
        maxBitrate: 768e3,
        maxDpbMbs: 2376,
        level: 13
      }, {
        maxMacroblocks: 396,
        maxBitrate: 2e6,
        maxDpbMbs: 2376,
        level: 20
      }, {
        maxMacroblocks: 792,
        maxBitrate: 4e6,
        maxDpbMbs: 4752,
        level: 21
      }, {
        maxMacroblocks: 1620,
        maxBitrate: 4e6,
        maxDpbMbs: 8100,
        level: 22
      }, {
        maxMacroblocks: 1620,
        maxBitrate: 1e7,
        maxDpbMbs: 8100,
        level: 30
      }, {
        maxMacroblocks: 3600,
        maxBitrate: 14e6,
        maxDpbMbs: 18e3,
        level: 31
      }, {
        maxMacroblocks: 5120,
        maxBitrate: 2e7,
        maxDpbMbs: 20480,
        level: 32
      }, {
        maxMacroblocks: 8192,
        maxBitrate: 2e7,
        maxDpbMbs: 32768,
        level: 40
      }, {
        maxMacroblocks: 8192,
        maxBitrate: 5e7,
        maxDpbMbs: 32768,
        level: 41
      }, {
        maxMacroblocks: 8704,
        maxBitrate: 5e7,
        maxDpbMbs: 34816,
        level: 42
      }, {
        maxMacroblocks: 22080,
        maxBitrate: 135e6,
        maxDpbMbs: 110400,
        level: 50
      }, {
        maxMacroblocks: 36864,
        maxBitrate: 24e7,
        maxDpbMbs: 184320,
        level: 51
      }, {
        maxMacroblocks: 36864,
        maxBitrate: 24e7,
        maxDpbMbs: 184320,
        level: 52
      }, {
        maxMacroblocks: 139264,
        maxBitrate: 24e7,
        maxDpbMbs: 696320,
        level: 60
      }, {
        maxMacroblocks: 139264,
        maxBitrate: 48e7,
        maxDpbMbs: 696320,
        level: 61
      }, {
        maxMacroblocks: 139264,
        maxBitrate: 8e8,
        maxDpbMbs: 696320,
        level: 62
      }],
      ZY = [{
        maxPictureSize: 36864,
        maxBitrate: 128e3,
        tier: "L",
        level: 30
      }, {
        maxPictureSize: 122880,
        maxBitrate: 15e5,
        tier: "L",
        level: 60
      }, {
        maxPictureSize: 245760,
        maxBitrate: 3e6,
        tier: "L",
        level: 63
      }, {
        maxPictureSize: 552960,
        maxBitrate: 6e6,
        tier: "L",
        level: 90
      }, {
        maxPictureSize: 983040,
        maxBitrate: 1e7,
        tier: "L",
        level: 93
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 12e6,
        tier: "L",
        level: 120
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 3e7,
        tier: "H",
        level: 120
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 2e7,
        tier: "L",
        level: 123
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 5e7,
        tier: "H",
        level: 123
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 25e6,
        tier: "L",
        level: 150
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 1e8,
        tier: "H",
        level: 150
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 4e7,
        tier: "L",
        level: 153
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 16e7,
        tier: "H",
        level: 153
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 6e7,
        tier: "L",
        level: 156
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 24e7,
        tier: "H",
        level: 156
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 6e7,
        tier: "L",
        level: 180
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "H",
        level: 180
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 12e7,
        tier: "L",
        level: 183
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 48e7,
        tier: "H",
        level: 183
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "L",
        level: 186
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 8e8,
        tier: "H",
        level: 186
      }],
      fY = [{
        maxPictureSize: 36864,
        maxBitrate: 2e5,
        level: 10
      }, {
        maxPictureSize: 73728,
        maxBitrate: 8e5,
        level: 11
      }, {
        maxPictureSize: 122880,
        maxBitrate: 18e5,
        level: 20
      }, {
        maxPictureSize: 245760,
        maxBitrate: 36e5,
        level: 21
      }, {
        maxPictureSize: 552960,
        maxBitrate: 72e5,
        level: 30
      }, {
        maxPictureSize: 983040,
        maxBitrate: 12e6,
        level: 31
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 18e6,
        level: 40
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 3e7,
        level: 41
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 6e7,
        level: 50
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 12e7,
        level: 51
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 18e7,
        level: 52
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 18e7,
        level: 60
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        level: 61
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 48e7,
        level: 62
      }],
      CY = [{
        maxPictureSize: 147456,
        maxBitrate: 15e5,
        tier: "M",
        level: 0
      }, {
        maxPictureSize: 278784,
        maxBitrate: 3e6,
        tier: "M",
        level: 1
      }, {
        maxPictureSize: 665856,
        maxBitrate: 6e6,
        tier: "M",
        level: 4
      }, {
        maxPictureSize: 1065024,
        maxBitrate: 1e7,
        tier: "M",
        level: 5
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 12e6,
        tier: "M",
        level: 8
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 3e7,
        tier: "H",
        level: 8
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 2e7,
        tier: "M",
        level: 9
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 5e7,
        tier: "H",
        level: 9
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 3e7,
        tier: "M",
        level: 12
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 1e8,
        tier: "H",
        level: 12
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 4e7,
        tier: "M",
        level: 13
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 16e7,
        tier: "H",
        level: 13
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 6e7,
        tier: "M",
        level: 14
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 24e7,
        tier: "H",
        level: 14
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 6e7,
        tier: "M",
        level: 15
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "H",
        level: 15
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 6e7,
        tier: "M",
        level: 16
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "H",
        level: 16
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 1e8,
        tier: "M",
        level: 17
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 48e7,
        tier: "H",
        level: 17
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 16e7,
        tier: "M",
        level: 18
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 8e8,
        tier: "H",
        level: 18
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 16e7,
        tier: "M",
        level: 19
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 8e8,
        tier: "H",
        level: 19
      }],
      oY = ".01.01.01.01.00",
      FY = ".0.110.01.01.01.0",
      xY = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      KY = ["dtsc", "dtsh", "dtsl", "dtse"],
      eY = [{
        fourCc: "apco",
        bitrate: 45e6,
        alpha: !1
      }, {
        fourCc: "apcs",
        bitrate: 102e6,
        alpha: !1
      }, {
        fourCc: "apcn",
        bitrate: 147e6,
        alpha: !1
      }, {
        fourCc: "apch",
        bitrate: 22e7,
        alpha: !1
      }, {
        fourCc: "ap4h",
        bitrate: 33e7,
        alpha: !0
      }, {
        fourCc: "ap4x",
        bitrate: 5e8,
        alpha: !0
      }],
      DY = (YY, QY, bY, lY, vY) => {
        if ("avc" === YY) {
          const YY = 100,
            vY = Math.ceil(QY / 16) * Math.ceil(bY / 16),
            qY = pY.find((YY => vY <= YY.maxMacroblocks && lY <= YY.maxBitrate)) ?? (0, HY.cc)(pY),
            BY = qY ? qY.level : 0;
          return `avc1.${YY.toString(16).padStart(2,"0")}${"00"}${BY.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === YY) {
          const YY = "",
            vY = 1,
            qY = "6",
            BY = QY * bY,
            VY = ZY.find((YY => BY <= YY.maxPictureSize && lY <= YY.maxBitrate)) ?? (0, HY.cc)(ZY),
            yY = "B0";
          return `hev1.${YY}${vY}.${qY}.${VY.tier}${VY.level}.${yY}`
        }
        if ("vp8" === YY) return "vp8";
        if ("vp9" === YY) {
          const YY = QY * bY,
            vY = "08";
          return `vp09.${"00"}.${(fY.find((QY=>YY<=QY.maxPictureSize&&lY<=QY.maxBitrate))??(0,HY.cc)(fY)).level.toString().padStart(2,"0")}.${vY}`
        }
        if ("av1" === YY) {
          const YY = 0,
            vY = QY * bY,
            qY = CY.find((YY => vY <= YY.maxPictureSize && lY <= YY.maxBitrate)) ?? (0, HY.cc)(CY),
            BY = "08";
          return `av01.${YY}.${qY.level.toString().padStart(2,"0")}${qY.tier}.${BY}`
        }
        if ("prores" === YY) {
          const YY = 2073600,
            HY = Math.pow(QY * bY / YY, .95),
            qY = eY.filter((YY => YY.alpha === vY));
          let BY = qY[0].fourCc,
            VY = 1 / 0;
          for (const {
              fourCc: QY,
              bitrate: bY
            }
            of qY) {
            const YY = Math.abs(bY * HY - lY);
            YY < VY && (VY = YY, BY = QY)
          }
          return BY
        }
        throw (0, HY.H)(YY), new TypeError(`Unhandled codec '${String(YY)}'.`)
      },
      GY = YY => {
        const QY = YY.split(".");
        return [1, 1, Number(QY[1]), 2, 1, Number(QY[2]), 3, 1, Number(QY[3]), 4, 1, QY[4] ? Number(QY[4]) : 1]
      },
      AY = YY => {
        const QY = YY.split("."),
          bY = Number(QY[1]),
          lY = QY[2],
          HY = (bY << 5) + Number(lY.slice(0, -1)),
          vY = "H" === lY.slice(-1) ? 1 : 0,
          qY = Number(QY[3]);
        return [129, HY, (vY << 7) + ((8 === qY ? 0 : 1) << 6) + ((12 === qY ? 1 : 0) << 5) + ((QY[4] ? Number(QY[4]) : 0) << 4) + ((QY[5] ? Number(QY[5][0]) : 1) << 3) + ((QY[5] ? Number(QY[5][1]) : 1) << 2) + (QY[5] ? Number(QY[5][2]) : 0), 0]
      },
      LY = YY => {
        const {
          codec: QY,
          codecDescription: bY,
          colorSpace: vY,
          avcCodecInfo: qY,
          hevcCodecInfo: BY,
          vp9CodecInfo: VY,
          av1CodecInfo: yY,
          proresFormat: pY
        } = YY;
        if ("avc" === QY) {
          if ((0, HY.L)(null !== YY.avcType), qY) {
            const QY = new Uint8Array([qY.avcProfileIndication, qY.profileCompatibility, qY.avcLevelIndication]);
            return `avc${YY.avcType}.${(0,HY.Q)(QY)}`
          }
          if (!bY || bY.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${YY.avcType}.${(0,HY.Q)(bY.subarray(1,4))}`
        }
        if ("hevc" === QY) {
          let YY, QY, lY, vY, qY, VY;
          if (BY) YY = BY.generalProfileSpace, QY = BY.generalProfileIdc, lY = (0, HY.Ac)(BY.generalProfileCompatibilityFlags), vY = BY.generalTierFlag, qY = BY.generalLevelIdc, VY = [...BY.generalConstraintIndicatorFlags];
          else {
            if (!bY || bY.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const BY = (0, HY.Yc)(bY),
              yY = BY.getUint8(1);
            YY = yY >> 6 & 3, QY = 31 & yY, lY = (0, HY.Ac)(BY.getUint32(2)), vY = yY >> 5 & 1, qY = BY.getUint8(12), VY = [];
            for (let YY = 0; YY < 6; YY++) VY.push(BY.getUint8(6 + YY))
          }
          let yY = "hev1.";
          for (yY += ["", "A", "B", "C"][YY] + QY, yY += ".", yY += lY.toString(16).toUpperCase(), yY += ".", yY += 0 === vY ? "L" : "H", yY += qY; VY.length > 0 && 0 === VY[VY.length - 1];) VY.pop();
          return VY.length > 0 && (yY += ".", yY += VY.map((YY => YY.toString(16).toUpperCase())).join(".")), yY
        }
        if ("vp8" === QY) return "vp8";
        if ("vp9" === QY) {
          if (!VY) {
            const QY = YY.width * YY.height;
            let bY = (0, HY.cc)(fY).level;
            for (const YY of fY)
              if (QY <= YY.maxPictureSize) {
                bY = YY.level;
                break
              } return `vp09.00.${bY.toString().padStart(2,"0")}.08`
          }
          let QY = `vp09.${VY.profile.toString().padStart(2,"0")}.${VY.level.toString().padStart(2,"0")}.${VY.bitDepth.toString().padStart(2,"0")}.${VY.chromaSubsampling.toString().padStart(2,"0")}`;
          return QY += `.${VY.colourPrimaries.toString().padStart(2,"0")}.${VY.transferCharacteristics.toString().padStart(2,"0")}.${VY.matrixCoefficients.toString().padStart(2,"0")}.${VY.videoFullRangeFlag.toString().padStart(2,"0")}`, QY.endsWith(oY) && (QY = QY.slice(0, -15)), QY
        }
        if ("av1" === QY) {
          if (!yY) {
            const QY = YY.width * YY.height;
            let bY = (0, HY.cc)(fY).level;
            for (const YY of fY)
              if (QY <= YY.maxPictureSize) {
                bY = YY.level;
                break
              } return `av01.0.${bY.toString().padStart(2,"0")}M.08`
          }
          const QY = yY.profile,
            bY = yY.level.toString().padStart(2, "0"),
            qY = yY.tier ? "H" : "M",
            BY = yY.bitDepth.toString().padStart(2, "0"),
            VY = yY.monochrome ? "1" : "0",
            pY = 100 * yY.chromaSubsamplingX + 10 * yY.chromaSubsamplingY + 1 * (yY.chromaSubsamplingX && yY.chromaSubsamplingY ? yY.chromaSamplePosition : 0);
          let ZY, CY, oY, xY;
          (0, lY.p)(yY) ? (ZY = yY.colourPrimaries, CY = yY.transferCharacteristics, oY = yY.matrixCoefficients, xY = yY.videoFullRangeFlag) : (ZY = vY?.primaries ? HY.f[vY.primaries] : 1, CY = vY?.transfer ? HY.u[vY.transfer] : 1, oY = vY?.matrix ? HY.m[vY.matrix] : 1, xY = vY?.fullRange ? 1 : 0);
          let KY = `av01.${QY}.${bY}${qY}.${BY}`;
          return KY += `.${VY}.${pY.toString().padStart(3,"0")}`, KY += `.${ZY.toString().padStart(2,"0")}`, KY += `.${CY.toString().padStart(2,"0")}`, KY += `.${oY.toString().padStart(2,"0")}`, KY += `.${xY}`, KY.endsWith(FY) && (KY = KY.slice(0, -17)), KY
        }
        if ("prores" === QY) return pY ?? "apch";
        throw null !== QY && (0, HY.H)(QY), new TypeError(`Unhandled codec '${QY}'.`)
      },
      mY = (YY, QY, bY) => {
        if ("aac" === YY) return QY >= 2 && bY <= 24e3 ? "mp4a.40.29" : bY <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === YY) return "mp3";
        if ("opus" === YY) return "opus";
        if ("vorbis" === YY) return "vorbis";
        if ("flac" === YY) return "flac";
        if ("ac3" === YY) return "ac-3";
        if ("eac3" === YY) return "ec-3";
        if ("dts" === YY) return "dtsc";
        if (qY.includes(YY)) return YY;
        throw new TypeError(`Unhandled codec '${YY}'.`)
      },
      PY = 48e3,
      rY = /^pcm-([usf])(\d+)(be)?$/,
      jY = YY => {
        if ((0, HY.L)(qY.includes(YY)), "ulaw" === YY) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === YY) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const QY = rY.exec(YY);
        let bY;
        (0, HY.L)(QY), bY = "u" === QY[1] ? "unsigned" : "s" === QY[1] ? "signed" : "float";
        return {
          dataType: bY,
          sampleSize: Number(QY[2]) / 8,
          littleEndian: "be" !== QY[3],
          silentValue: "pcm-u8" === YY ? 128 : 0
        }
      },
      cY = YY => YY.startsWith("avc1") || YY.startsWith("avc3") ? "avc" : YY.startsWith("hev1") || YY.startsWith("hvc1") ? "hevc" : "vp8" === YY ? "vp8" : YY.startsWith("vp09") ? "vp9" : YY.startsWith("av01") ? "av1" : xY.includes(YY) ? "prores" : "mp3" === YY || "mp4a.69" === YY || "mp4a.6B" === YY || "mp4a.6b" === YY || "mp4a.40.34" === YY ? "mp3" : YY.startsWith("mp4a.40.") || "mp4a.67" === YY ? "aac" : "opus" === YY || "Opus" === YY ? "opus" : "vorbis" === YY ? "vorbis" : "flac" === YY ? "flac" : "ac-3" === YY || "ac3" === YY ? "ac3" : "ec-3" === YY || "eac3" === YY ? "eac3" : KY.includes(YY) ? "dts" : "ulaw" === YY ? "ulaw" : "alaw" === YY ? "alaw" : rY.test(YY) ? YY : "webvtt" === YY ? "webvtt" : null,
      hY = YY => "avc" === YY ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === YY ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      wY = YY => "aac" === YY ? {
        aac: {
          format: "aac"
        }
      } : "opus" === YY ? {
        opus: {
          format: "opus"
        }
      } : {},
      dY = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...xY],
      gY = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      zY = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      iY = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      uY = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      OY = (YY, QY) => {
        if (!YY) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof YY) throw new TypeError("Video chunk metadata must be an object.");
        if (!YY.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof YY.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof YY.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!dY.some((QY => YY.decoderConfig.codec.startsWith(QY)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(YY.decoderConfig.codedWidth) || YY.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(YY.decoderConfig.codedHeight) || YY.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== YY.decoderConfig.displayAspectWidth && (!Number.isInteger(YY.decoderConfig.displayAspectWidth) || YY.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== YY.decoderConfig.displayAspectHeight && (!Number.isInteger(YY.decoderConfig.displayAspectHeight) || YY.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== YY.decoderConfig.displayAspectWidth !== (void 0 !== YY.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== YY.decoderConfig.description && !(0, HY.xb)(YY.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== YY.decoderConfig.colorSpace) {
          const {
            colorSpace: QY
          } = YY.decoderConfig;
          if ("object" !== typeof QY) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const bY = Object.keys(HY.f);
          if (null != QY.primaries && !bY.includes(QY.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${bY.join(", ")}.`);
          const lY = Object.keys(HY.u);
          if (null != QY.transfer && !lY.includes(QY.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${lY.join(", ")}.`);
          const vY = Object.keys(HY.m);
          if (null != QY.matrix && !vY.includes(QY.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${vY.join(", ")}.`);
          if (null != QY.fullRange && "boolean" !== typeof QY.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (YY.decoderConfig.codec.startsWith("avc1") || YY.decoderConfig.codec.startsWith("avc3")) {
          if (!gY.test(YY.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (YY.decoderConfig.codec.startsWith("hev1") || YY.decoderConfig.codec.startsWith("hvc1")) {
          if (!zY.test(YY.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (YY.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== YY.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (YY.decoderConfig.codec.startsWith("vp09")) {
          if (!iY.test(YY.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (YY.decoderConfig.codec.startsWith("av01")) {
          if (!uY.test(YY.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (xY.some((QY => YY.decoderConfig.codec.startsWith(QY))) && !xY.some((QY => YY.decoderConfig.codec === QY))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${xY.join(", ")}.`);
        if (null !== QY && cY(YY.decoderConfig.codec) !== QY) throw new TypeError(`Video chunk metadata decoder configuration codec string '${YY.decoderConfig.codec}' does not fit to the track codec '${QY}'.`)
      },
      WY = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      tY = (YY, QY) => {
        if (!YY) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof YY) throw new TypeError("Audio chunk metadata must be an object.");
        if (!YY.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof YY.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof YY.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!WY.some((QY => YY.decoderConfig.codec.startsWith(QY)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(YY.decoderConfig.sampleRate) || YY.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(YY.decoderConfig.numberOfChannels) || YY.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== YY.decoderConfig.description && !(0, HY.xb)(YY.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (YY.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== YY.decoderConfig.codec && "mp4a.6B" !== YY.decoderConfig.codec && "mp4a.6b" !== YY.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(YY.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (YY.decoderConfig.codec.startsWith("mp3") || YY.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== YY.decoderConfig.codec && "mp4a.69" !== YY.decoderConfig.codec && "mp4a.6B" !== YY.decoderConfig.codec && "mp4a.6b" !== YY.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (YY.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== YY.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (YY.decoderConfig.description && YY.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (YY.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== YY.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!YY.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (YY.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== YY.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const QY = 42;
          if (!YY.decoderConfig.description || YY.decoderConfig.description.byteLength < QY) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (YY.decoderConfig.codec.startsWith("ac-3") || YY.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== YY.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (YY.decoderConfig.codec.startsWith("ec-3") || YY.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== YY.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (YY.decoderConfig.codec.startsWith("dts")) {
          if (!KY.includes(YY.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${KY.join(", ")}.`)
        } else if ((YY.decoderConfig.codec.startsWith("pcm") || YY.decoderConfig.codec.startsWith("ulaw") || YY.decoderConfig.codec.startsWith("alaw")) && !qY.includes(YY.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${qY.join(", ")}).`);
        if (null !== QY && cY(YY.decoderConfig.codec) !== QY) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${YY.decoderConfig.codec}' does not fit to the track codec '${QY}'.`)
      },
      EY = YY => {
        if (!YY) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof YY) throw new TypeError("Subtitle metadata must be an object.");
        if (!YY.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof YY.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof YY.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42299: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => fY,
      f: () => ZY,
      i: () => KY,
      j: () => VY,
      m: () => eY,
      p: () => yY,
      t: () => qY
    });
    var lY = bY(42241),
      HY = bY(42211),
      vY = bY(42302);
    new Map, new Map;
    const qY = YY => {
        if (!YY || "object" !== typeof YY) throw new TypeError("Encoding config must be an object.");
        if (!lY.q.includes(YY.codec)) throw new TypeError(`Invalid video codec '${YY.codec}'. Must be one of: ${lY.q.join(", ")}.`);
        const QY = YY.bitrate;
        if (void 0 === YY.quality && void 0 === QY) throw new TypeError("config.quality must be provided.");
        if (void 0 !== YY.quality && void 0 !== QY) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== YY.quality && !(YY.quality instanceof fY)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== QY && !(QY instanceof fY) && (!Number.isInteger(QY) || QY <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== YY.keyFrameInterval && (!Number.isFinite(YY.keyFrameInterval) || YY.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== YY.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(YY.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== YY.transform) {
          if ("object" !== typeof YY.transform || !YY.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== YY.transform.width && (!Number.isInteger(YY.transform.width) || YY.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== YY.transform.height && (!Number.isInteger(YY.transform.height) || YY.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== YY.transform.fit && !["fill", "contain", "cover"].includes(YY.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== YY.transform.width && void 0 !== YY.transform.height && void 0 === YY.transform.fit && !["fill", "contain", "cover"].includes(YY.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== YY.transform.fit && ["fill", "contain", "cover"].includes(YY.sizeChangeBehavior) && YY.transform.fit !== YY.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== YY.transform.rotate && ![0, 90, 180, 270].includes(YY.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== YY.transform.flip && "boolean" !== typeof YY.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== YY.transform.crop && (0, vY.n)(YY.transform.crop, "config.transform."), void 0 !== YY.transform.process && "function" !== typeof YY.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== YY.transform.frameRate && (!Number.isFinite(YY.transform.frameRate) || YY.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== YY.transform.force && "boolean" !== typeof YY.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== YY.onEncodedPacket && "function" !== typeof YY.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== YY.onEncoderConfig && "function" !== typeof YY.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== YY.onEncodedSample && "function" !== typeof YY.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        BY(YY.codec, YY)
      },
      BY = (YY, QY) => {
        if (!QY || "object" !== typeof QY) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== QY.alpha && !["discard", "keep"].includes(QY.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const bY = QY.bitrateMode;
        if (void 0 !== bY && !["constant", "variable"].includes(bY)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== QY.latencyMode && !["quality", "realtime"].includes(QY.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== QY.fullCodecString && "string" !== typeof QY.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== QY.fullCodecString && (0, lY.N)(QY.fullCodecString) !== YY) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${YY}).`);
        if (void 0 !== QY.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(QY.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== QY.scalabilityMode && "string" !== typeof QY.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== QY.contentHint && "string" !== typeof QY.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      VY = YY => {
        const QY = YY.bitrateMode,
          bY = YY.quality._toVideoRateControl(YY.codec, YY.width, YY.height, QY),
          vY = (QY, bY, HY) => ({
            codec: YY.fullCodecString ?? (0, lY.y)(YY.codec, YY.width, YY.height, HY, "keep" === YY.alpha),
            width: YY.width,
            height: YY.height,
            displayWidth: YY.squarePixelWidth,
            displayHeight: YY.squarePixelHeight,
            bitrate: QY,
            bitrateMode: bY,
            alpha: YY.alpha ?? "discard",
            framerate: YY.framerate,
            latencyMode: YY.latencyMode,
            hardwareAcceleration: YY.hardwareAcceleration,
            scalabilityMode: YY.scalabilityMode,
            contentHint: YY.contentHint,
            ...(0, lY.M)(YY.codec)
          }),
          qY = [];
        return null !== bY.quantizer && qY.push({
          config: vY(void 0, "quantizer", bY.bitrate),
          quantizer: bY.quantizer
        }), "quantizer" !== bY.bitrateMode && qY.push({
          config: vY(bY.bitrate, bY.bitrateMode, bY.bitrate),
          quantizer: null
        }), (0, HY.L)(qY.length > 0), qY
      },
      yY = YY => {
        if (!YY || "object" !== typeof YY) throw new TypeError("Encoding config must be an object.");
        if (!lY.b.includes(YY.codec)) throw new TypeError(`Invalid audio codec '${YY.codec}'. Must be one of: ${lY.b.join(", ")}.`);
        const QY = YY.bitrate;
        if (void 0 === YY.quality && void 0 === QY && !lY.l.includes(YY.codec) && "flac" !== YY.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== YY.quality && void 0 !== QY) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== YY.quality && !(YY.quality instanceof fY)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== QY && !(QY instanceof fY) && (!Number.isInteger(QY) || QY <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== YY.transform) {
          if ("object" !== typeof YY.transform || !YY.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== YY.transform.numberOfChannels && (!Number.isInteger(YY.transform.numberOfChannels) || YY.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== YY.transform.sampleRate && (!Number.isInteger(YY.transform.sampleRate) || YY.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== YY.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(YY.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== YY.transform.process && "function" !== typeof YY.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== YY.onEncodedPacket && "function" !== typeof YY.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== YY.onEncoderConfig && "function" !== typeof YY.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== YY.onEncodedSample && "function" !== typeof YY.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        pY(YY.codec, YY)
      },
      pY = (YY, QY) => {
        if (!QY || "object" !== typeof QY) throw new TypeError("Encoding options must be an object.");
        const bY = QY.bitrateMode;
        if (void 0 !== bY && !["constant", "variable"].includes(bY)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== QY.fullCodecString && "string" !== typeof QY.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== QY.fullCodecString && (0, lY.N)(QY.fullCodecString) !== YY) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${YY}).`)
      },
      ZY = YY => {
        const QY = YY.bitrateMode;
        return {
          codec: YY.fullCodecString ?? (0, lY.x)(YY.codec, YY.numberOfChannels, YY.sampleRate),
          numberOfChannels: YY.numberOfChannels,
          sampleRate: YY.sampleRate,
          bitrate: YY.quality?._toAudioBitrate(YY.codec),
          bitrateMode: YY.quality?._bitrateMode ?? QY,
          ...(0, lY.L)(YY.codec)
        }
      };
    class fY {
      constructor(YY) {
        if ("number" !== typeof YY && "string" !== typeof YY || (YY = {
            quality: YY
          }), !YY || "object" !== typeof YY) throw new TypeError("options must be an object.");
        if (void 0 !== YY.bitrateMode && !["constant", "variable"].includes(YY.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in YY) {
          if ("string" === typeof YY.quality ? !(YY.quality in CY) : "number" !== typeof YY.quality || Number.isNaN(YY.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== YY.preferBitrate && "boolean" !== typeof YY.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in YY || "quantizer" in YY) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof YY.quality ? CY[YY.quality] : YY.quality, this._preferBitrate = YY.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== YY.bitrate && (!Number.isInteger(YY.bitrate) || YY.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== YY.quantizer && (!Number.isInteger(YY.quantizer) || YY.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === YY.bitrate && void 0 === YY.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in YY) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = YY.bitrate, this._quantizer = YY.quantizer
        }
        this._bitrateMode = YY.bitrateMode
      }
      _toVideoRateControl(YY, QY, bY, lY) {
        const vY = oY[YY];
        let qY, BY = null,
          VY = this._bitrateMode ?? lY ?? "variable";
        if (void 0 !== this._quantizer) {
          if (vY)
            if (this._quantizer < vY.min || this._quantizer > vY.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${YY}'; must be between ${vY.min} and ${vY.max}.`)
            } else BY = this._quantizer, void 0 === this._bitrate && (VY = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${YY}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && vY && !this._preferBitrate && ((0, HY.L)(void 0 !== this._quality), BY = (0, HY.V)(Math.round((0, HY.dc)(vY.worst, vY.best, this._quality)), vY.min, vY.max));
        if (void 0 !== this._bitrate) qY = this._bitrate;
        else {
          let lY = this._quality;
          void 0 === lY && ((0, HY.L)(null !== BY && vY), lY = (0, HY.V)((BY - vY.worst) / (vY.best - vY.worst), 0, 1)), qY = xY(YY, QY, bY, FY(lY))
        }
        return {
          quantizer: BY,
          bitrate: qY,
          bitrateMode: VY
        }
      }
      _toVideoBitrate(YY, QY, bY) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, HY.L)(void 0 !== this._quality), xY(YY, QY, bY, FY(this._quality)))
      }
      _toAudioBitrate(YY) {
        if (lY.l.includes(YY) || "flac" === YY) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const QY = FY(this._quality),
          bY = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [YY];
        if (!bY) throw new Error(`Unhandled codec: ${YY}`);
        let HY = bY * QY;
        if ("aac" === YY) {
          HY = [96e3, 128e3, 16e4, 192e3].reduce(((YY, QY) => Math.abs(QY - HY) < Math.abs(YY - HY) ? QY : YY))
        } else if ("opus" === YY || "vorbis" === YY) HY = Math.max(6e3, HY);
        else if ("mp3" === YY) {
          HY = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((YY, QY) => Math.abs(QY - HY) < Math.abs(YY - HY) ? QY : YY))
        }
        return 1e3 * Math.round(HY / 1e3)
      }
    }
    const CY = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      oY = {
        avc: {
          min: 0,
          max: 51,
          worst: 41,
          best: 16
        },
        hevc: {
          min: 0,
          max: 51,
          worst: 41,
          best: 16
        },
        vp9: {
          min: 0,
          max: 63,
          worst: 52,
          best: 20
        },
        av1: {
          min: 0,
          max: 255,
          worst: 208,
          best: 80
        }
      },
      FY = YY => .3 * Math.exp(2.5538 * YY),
      xY = (YY, QY, bY, lY) => {
        const HY = QY * bY,
          vY = 3e6,
          qY = vY * Math.pow(HY / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [YY] * lY;
        return 1e3 * Math.ceil(qY / 1e3)
      },
      KY = (YY, QY) => "avc" === YY ? {
        avc: {
          quantizer: QY
        }
      } : "hevc" === YY ? {
        hevc: {
          quantizer: QY
        }
      } : "vp9" === YY ? {
        vp9: {
          quantizer: QY
        }
      } : "av1" === YY ? {
        av1: {
          quantizer: QY
        }
      } : void(0, HY.L)(!1),
      eY = (YY, QY) => void 0 !== YY ? YY : void 0 !== QY ? QY instanceof fY ? QY : new fY({
        bitrate: QY
      }) : void 0
  },
  42259: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY
    });
    var lY, HY = bY(42211);
    ! function(YY) {
      YY[YY.Silent = 0] = "Silent", YY[YY.Errors = 1] = "Errors", YY[YY.Warnings = 2] = "Warnings", YY[YY.Info = 3] = "Info"
    }(lY || (lY = {}));
    class vY {
      constructor() {}
      static get level() {
        return vY._level
      }
      static set level(YY) {
        if (YY !== lY.Silent && YY !== lY.Errors && YY !== lY.Warnings && YY !== lY.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        vY._level = YY
      }
      static get _emitter() {
        return vY._emitterInstance ??= new HY.i
      }
      static on(YY, QY, bY) {
        return vY._emitter.on(YY, QY, bY)
      }
      static _error() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        vY._emitter._emit("error", QY), vY._level >= lY.Errors && console.error(...QY)
      }
      static _warn() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        vY._emitter._emit("warn", QY), vY._level >= lY.Warnings && console.warn(...QY)
      }
      static _info() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        vY._emitter._emit("info", QY), vY._level >= lY.Info && console.info(...QY)
      }
    }
    vY._level = lY.Info, vY._emitterInstance = null
  },
  42305: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => yY,
      f: () => pY,
      i: () => VY,
      m: () => ZY,
      n: () => qY
    });
    bY(42229);
    var lY = bY(42241);
    bY(42211), bY(42271);
    var HY = bY(42294);
    bY(42302), bY(42299);
    bY(42250), bY(42259), "function" === typeof SuppressedError && SuppressedError;
    class vY {
      constructor() {
        this._connectedTrack = null, this._closingPromise = null, this._closed = !1, this._nominalBitrate = null
      }
      _ensureValidAdd() {
        if (!this._connectedTrack) throw new Error("Source is not connected to an output track.");
        if ("canceled" === this._connectedTrack.output.state) throw new Error("Output has been canceled.");
        if ("finalizing" === this._connectedTrack.output.state || "finalized" === this._connectedTrack.output.state) throw new Error("Output has been finalized.");
        if ("pending" === this._connectedTrack.output.state) throw new Error("Output has not started.");
        if (this._closed) throw new Error("Source is closed.")
      }
      async _start() {}
      async _flushAndClose(YY) {}
      close() {
        if (this._closingPromise) return;
        const YY = this._connectedTrack;
        if (!YY) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === YY.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== YY.output.state && "finalized" !== YY.output.state && YY.output._muxer.onTrackClose(YY)
        })()
      }
      async _flushOrWaitForOngoingClose(YY) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(YY), this._closed = !0
        })()
      }
    }
    class qY extends vY {
      constructor(YY) {
        if (super(), !lY.q.includes(YY)) throw new TypeError(`Invalid video codec '${YY}'. Must be one of: ${lY.q.join(", ")}.`);
        this._codec = YY
      }
    }
    const BY = (YY, QY) => {
      if (YY.metadata.hasOnlyKeyPackets && "key" !== QY.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class VY extends qY {
      constructor(YY) {
        super(YY)
      }
      add(YY, QY) {
        if (!(YY instanceof HY.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (YY.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== QY && (!QY || "object" !== typeof QY)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), BY(this._connectedTrack, YY), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, YY, QY)
      }
    }
    class yY extends vY {
      constructor(YY) {
        if (super(), !lY.b.includes(YY)) throw new TypeError(`Invalid audio codec '${YY}'. Must be one of: ${lY.b.join(", ")}.`);
        this._codec = YY
      }
    }
    class pY extends yY {
      constructor(YY) {
        super(YY)
      }
      add(YY, QY) {
        if (!(YY instanceof HY.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (YY.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== QY && (!QY || "object" !== typeof QY)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, YY, QY)
      }
    }
    class ZY extends vY {
      constructor(YY) {
        if (super(), !lY.o.includes(YY)) throw new TypeError(`Invalid subtitle codec '${YY}'. Must be one of: ${lY.o.join(", ")}.`);
        this._codec = YY
      }
    }
  },
  42214: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      f: () => VY,
      i: () => HY,
      k: () => BY,
      l: () => qY,
      n: () => yY
    });
    var lY = bY(42211);
    class HY {
      constructor(YY, QY) {
        if (this.data = YY, this.mimeType = QY, !(YY instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof QY) throw new TypeError("mimeType must be a string.")
      }
    }
    class vY {
      constructor(YY, QY, bY, lY) {
        if (this.data = YY, this.mimeType = QY, this.name = bY, this.description = lY, !(YY instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== QY && "string" !== typeof QY) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== bY && "string" !== typeof bY) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== lY && "string" !== typeof lY) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const qY = YY => {
        if (!YY || "object" !== typeof YY) throw new TypeError("tags must be an object.");
        if (void 0 !== YY.title && "string" !== typeof YY.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== YY.description && "string" !== typeof YY.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== YY.artist && "string" !== typeof YY.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== YY.album && "string" !== typeof YY.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== YY.albumArtist && "string" !== typeof YY.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== YY.trackNumber && (!Number.isInteger(YY.trackNumber) || YY.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== YY.tracksTotal && (!Number.isInteger(YY.tracksTotal) || YY.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== YY.discNumber && (!Number.isInteger(YY.discNumber) || YY.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== YY.discsTotal && (!Number.isInteger(YY.discsTotal) || YY.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== YY.genre && "string" !== typeof YY.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== YY.date && (!(YY.date instanceof Date) || Number.isNaN(YY.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== YY.beatsPerMinute && (!Number.isInteger(YY.beatsPerMinute) || YY.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== YY.lyrics && "string" !== typeof YY.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== YY.images) {
          if (!Array.isArray(YY.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const QY of YY.images) {
            if (!QY || "object" !== typeof QY) throw new TypeError("Each image in tags.images must be an object.");
            if (!(QY.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof QY.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(QY.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== YY.comment && "string" !== typeof YY.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== YY.raw) {
          if (!YY.raw || "object" !== typeof YY.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const QY of Object.values(YY.raw))
            if (null !== QY && "string" !== typeof QY && (!Array.isArray(QY) || !QY.every((YY => "string" === typeof YY))) && !(QY instanceof Uint8Array) && !(QY instanceof HY) && !(QY instanceof vY) && !(0, lY.Sb)(QY)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      BY = YY => void 0 === YY.title && void 0 === YY.description && void 0 === YY.artist && void 0 === YY.album && void 0 === YY.albumArtist && void 0 === YY.trackNumber && void 0 === YY.tracksTotal && void 0 === YY.discNumber && void 0 === YY.discsTotal && void 0 === YY.genre && void 0 === YY.beatsPerMinute && void 0 === YY.date && void 0 === YY.lyrics && (!YY.images || 0 === YY.images.length) && void 0 === YY.comment && (void 0 === YY.raw || 0 === Object.keys(YY.raw).length),
      VY = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      yY = YY => {
        if (!YY || "object" !== typeof YY) throw new TypeError("disposition must be an object.");
        if (void 0 !== YY.default && "boolean" !== typeof YY.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== YY.primary && "boolean" !== typeof YY.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== YY.forced && "boolean" !== typeof YY.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== YY.original && "boolean" !== typeof YY.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== YY.commentary && "boolean" !== typeof YY.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== YY.hearingImpaired && "boolean" !== typeof YY.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== YY.visuallyImpaired && "boolean" !== typeof YY.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  42211: (YY, QY, bY) => {
    function lY(YY) {
      if (!YY) throw new Error("Assertion failed.")
    }
    bY.d(QY, {
      $: () => zY,
      $b: () => eQ,
      $c: () => AQ,
      Ab: () => fQ,
      Ac: () => WY,
      B: () => jQ,
      Bb: () => oQ,
      Cc: () => ZY,
      D: () => rQ,
      Ec: () => JY,
      Fb: () => pQ,
      Gb: () => lQ,
      H: () => NY,
      Hc: () => SY,
      Ic: () => CY,
      Jc: () => WQ,
      Kb: () => hY,
      Kc: () => nY,
      L: () => lY,
      Lc: () => MY,
      M: () => tY,
      Ob: () => eY,
      Oc: () => sY,
      P: () => GQ,
      Q: () => OY,
      Qb: () => mQ,
      Qc: () => cQ,
      R: () => VY,
      Rc: () => jY,
      Sb: () => IQ,
      Tc: () => cY,
      V: () => aY,
      Vb: () => xQ,
      Wb: () => KY,
      X: () => tQ,
      Xc: () => UQ,
      Yc: () => mY,
      Zb: () => VQ,
      Zc: () => LY,
      _: () => KQ,
      _b: () => PQ,
      cc: () => xY,
      cd: () => hQ,
      d: () => uY,
      db: () => FY,
      dc: () => XY,
      f: () => wY,
      fb: () => vQ,
      fc: () => CQ,
      gd: () => EQ,
      h: () => qQ,
      hd: () => AY,
      i: () => NQ,
      ib: () => yY,
      jc: () => TY,
      k: () => BY,
      lb: () => UY,
      lc: () => oY,
      m: () => gY,
      n: () => vY,
      oc: () => qY,
      pb: () => kY,
      pc: () => LQ,
      q: () => HQ,
      qb: () => IY,
      sb: () => YQ,
      sc: () => QQ,
      u: () => dY,
      ub: () => DQ,
      uc: () => EY,
      v: () => rY,
      xb: () => iY,
      yc: () => DY,
      z: () => RY,
      zc: () => GY
    });
    const HY = Math.PI / 180,
      vY = 180 / Math.PI,
      qY = YY => {
        const QY = (YY % 360 + 360) % 360;
        if (0 === QY || 90 === QY || 180 === QY || 270 === QY) return QY;
        throw new Error(`Invalid rotation ${YY}.`)
      },
      BY = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      VY = (YY, QY, bY) => {
        const [lY, HY, , vY, qY] = YY, BY = Math.abs(lY) * QY + Math.abs(vY) * bY, VY = Math.abs(HY) * QY + Math.abs(qY) * bY;
        return oY(oY(fY(-QY / 2, -bY / 2), YY), fY(BY / 2, VY / 2))
      },
      yY = YY => {
        const [QY, bY] = YY, lY = Math.atan2(bY, pY(YY) ? -QY : QY);
        return qY(SY(lY * vY, 90))
      },
      pY = YY => {
        const [QY, bY, , lY, HY] = YY;
        return QY * HY - bY * lY < 0
      },
      ZY = YY => {
        const QY = YY * HY,
          bY = Math.round(Math.cos(QY)),
          lY = Math.round(Math.sin(QY));
        return [bY, lY, 0, -lY, bY, 0, 0, 0, 1]
      },
      fY = (YY, QY) => [1, 0, 0, 0, 1, 0, YY, QY, 1],
      CY = (YY, QY) => [YY, 0, 0, 0, QY, 0, 0, 0, 1],
      oY = (YY, QY) => {
        const bY = new Array(9);
        for (let lY = 0; lY < 3; lY++)
          for (let HY = 0; HY < 3; HY++) bY[3 * lY + HY] = YY[3 * lY] * QY[HY] + YY[3 * lY + 1] * QY[3 + HY] + YY[3 * lY + 2] * QY[6 + HY];
        return bY
      },
      FY = (YY, QY, bY, lY) => ({
        rotation: qY(YY + (QY ? -bY : bY)),
        flip: QY !== lY
      }),
      xY = YY => YY && YY[YY.length - 1],
      KY = YY => YY >= 0 && YY < 2 ** 32,
      eY = YY => YY >= -(2 ** 31) && YY < 2 ** 31,
      DY = YY => {
        let QY = 0;
        for (; 0 === YY.readBits(1) && QY < 32;) QY++;
        if (QY >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << QY) - 1 + YY.readBits(QY)
      },
      GY = YY => {
        const QY = DY(YY);
        return 0 === (1 & QY) ? -(QY >> 1) : QY + 1 >> 1
      },
      AY = (YY, QY, bY, lY) => {
        for (let HY = QY; HY < bY; HY++) {
          const QY = Math.floor(HY / 8);
          let vY = YY[QY];
          const qY = 7 - (7 & HY);
          vY &= ~(1 << qY), vY |= (lY & 1 << bY - HY - 1) >> bY - HY - 1 << qY, YY[QY] = vY
        }
      },
      LY = YY => YY.constructor === Uint8Array ? YY : ArrayBuffer.isView(YY) ? new Uint8Array(YY.buffer, YY.byteOffset, YY.byteLength) : new Uint8Array(YY),
      mY = YY => YY.constructor === DataView ? YY : ArrayBuffer.isView(YY) ? new DataView(YY.buffer, YY.byteOffset, YY.byteLength) : new DataView(YY),
      PY = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const QY = new Uint8Array(3 * YY.length);
          let bY = 0;
          for (let lY = 0; lY < YY.length; lY++) {
            let HY = YY.charCodeAt(lY);
            if (HY < 128) QY[bY++] = HY;
            else if (HY < 2048) QY[bY++] = 192 | HY >> 6, QY[bY++] = 128 | 63 & HY;
            else if (HY < 55296 || HY > 57343) QY[bY++] = 224 | HY >> 12, QY[bY++] = 128 | HY >> 6 & 63, QY[bY++] = 128 | 63 & HY;
            else {
              const vY = lY + 1 < YY.length ? YY.charCodeAt(lY + 1) : 0;
              HY < 56320 && vY >= 56320 && vY <= 57343 ? (HY = 65536 + (HY - 55296 << 10) + (vY - 56320), lY++, QY[bY++] = 240 | HY >> 18, QY[bY++] = 128 | HY >> 12 & 63, QY[bY++] = 128 | HY >> 6 & 63, QY[bY++] = 128 | 63 & HY) : (QY[bY++] = 239, QY[bY++] = 191, QY[bY++] = 189)
            }
          }
          return QY.slice(0, bY)
        }
      },
      rY = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const QY = YY.trim().toLowerCase();
          if ("utf-8" === QY || "utf8" === QY || "unicode-1-1-utf-8" === QY) this.encoding = "utf-8";
          else if ("utf-16le" === QY || "utf-16" === QY) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== QY) throw new RangeError(`The encoding label provided ('${YY}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(YY) {
          const QY = YY ? LY(YY) : new Uint8Array(0),
            bY = [];
          if ("utf-8" === this.encoding) {
            let YY = QY.length >= 3 && 239 === QY[0] && 187 === QY[1] && 191 === QY[2] ? 3 : 0;
            for (; YY < QY.length;) {
              const lY = QY[YY];
              if (lY < 128) {
                bY.push(lY), YY++;
                continue
              }
              let HY, vY;
              if (lY >= 194 && lY < 224) HY = 1, vY = 31 & lY;
              else if (lY >= 224 && lY < 240) HY = 2, vY = 15 & lY;
              else {
                if (!(lY >= 240 && lY < 245)) {
                  bY.push(65533), YY++;
                  continue
                }
                HY = 3, vY = 7 & lY
              }
              let qY = 224 === lY ? 160 : 240 === lY ? 144 : 128,
                BY = 237 === lY ? 159 : 244 === lY ? 143 : 191,
                VY = 1;
              for (; VY <= HY; VY++) {
                const bY = YY + VY < QY.length ? QY[YY + VY] : 0;
                if (bY < qY || bY > BY) break;
                vY = vY << 6 | 63 & bY, qY = 128, BY = 191
              }
              YY += VY, VY <= HY ? bY.push(65533) : vY >= 65536 ? (vY -= 65536, bY.push(55296 | vY >> 10, 56320 | 1023 & vY)) : bY.push(vY)
            }
          } else {
            const YY = "utf-16le" === this.encoding,
              lY = YY ? 255 : 254,
              HY = YY ? 254 : 255;
            let vY = QY.length >= 2 && QY[0] === lY && QY[1] === HY ? 2 : 0;
            for (; vY + 1 < QY.length;) {
              const lY = YY ? QY[vY] | QY[vY + 1] << 8 : QY[vY] << 8 | QY[vY + 1];
              if (vY += 2, lY >= 55296 && lY <= 56319) {
                const HY = vY + 1 < QY.length ? YY ? QY[vY] | QY[vY + 1] << 8 : QY[vY] << 8 | QY[vY + 1] : -1;
                HY >= 56320 && HY <= 57343 ? (bY.push(lY, HY), vY += 2) : bY.push(65533)
              } else lY >= 56320 && lY <= 57343 ? bY.push(65533) : bY.push(lY)
            }
            vY < QY.length && bY.push(65533)
          }
          let lY = "";
          for (let HY = 0; HY < bY.length; HY += 8192) lY += String.fromCharCode(...bY.slice(HY, HY + 8192));
          return lY
        }
      },
      jY = new rY,
      cY = new PY,
      hY = YY => {
        for (let QY = 0; QY < YY.length; QY++) {
          if (YY.charCodeAt(QY) > 255) return !1
        }
        return !0
      },
      wY = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      dY = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      gY = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      zY = YY => !YY || null == YY.primaries && null == YY.transfer && null == YY.matrix && null == YY.fullRange,
      iY = YY => YY instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && YY instanceof SharedArrayBuffer || ArrayBuffer.isView(YY);
    class uY {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let YY;
        const QY = new Promise((QY => {
            let bY = !1;
            YY = () => {
              bY || (QY(), this.pending--, bY = !0)
            }
          })),
          bY = this.currentPromise;
        return this.currentPromise = QY, this.pending++, await bY, YY
      }
    }
    const OY = YY => [...YY].map((YY => YY.toString(16).padStart(2, "0"))).join(""),
      WY = YY => (YY = (YY = (YY = (YY = (YY = YY >> 1 & 1431655765 | (1431655765 & YY) << 1) >> 2 & 858993459 | (858993459 & YY) << 2) >> 4 & 252645135 | (252645135 & YY) << 4) >> 8 & 16711935 | (16711935 & YY) << 8) >> 16 & 65535 | (65535 & YY) << 16) >>> 0,
      tY = (YY, QY, bY) => {
        let lY = 0,
          HY = YY.length - 1,
          vY = -1;
        for (; lY <= HY;) {
          const qY = lY + (HY - lY + 1) / 2 | 0;
          bY(YY[qY]) <= QY ? (vY = qY, lY = qY + 1) : HY = qY - 1
        }
        return vY
      },
      EY = () => {
        let YY, QY;
        return {
          promise: new Promise(((bY, lY) => {
            YY = bY, QY = lY
          })),
          resolve: YY,
          reject: QY
        }
      },
      UY = (YY, QY) => {
        for (let bY = YY.length - 1; bY >= 0; bY--)
          if (QY(YY[bY])) return bY;
        return -1
      },
      NY = YY => {
        throw new Error(`Unexpected value: ${YY}`)
      },
      IY = (YY, QY, bY) => {
        const lY = YY.getUint8(QY),
          HY = YY.getUint8(QY + 1),
          vY = YY.getUint8(QY + 2);
        return bY ? lY | HY << 8 | vY << 16 : lY << 16 | HY << 8 | vY
      },
      sY = (YY, QY, bY, lY) => {
        bY >>>= 0, bY &= 16777215, lY ? (YY.setUint8(QY, 255 & bY), YY.setUint8(QY + 1, bY >>> 8 & 255), YY.setUint8(QY + 2, bY >>> 16 & 255)) : (YY.setUint8(QY, bY >>> 16 & 255), YY.setUint8(QY + 1, bY >>> 8 & 255), YY.setUint8(QY + 2, 255 & bY))
      },
      nY = (YY, QY, bY, lY) => {
        (bY = aY(bY, -8388608, 8388607)) < 0 && (bY = bY + 16777216 & 16777215), sY(YY, QY, bY, lY)
      },
      MY = (YY, QY, bY, lY) => {
        lY ? (YY.setUint32(QY + 0, bY, !0), YY.setInt32(QY + 4, Math.floor(bY / 2 ** 32), !0)) : (YY.setInt32(QY + 0, Math.floor(bY / 2 ** 32), !0), YY.setUint32(QY + 4, bY, !0))
      },
      aY = (YY, QY, bY) => Math.max(QY, Math.min(bY, YY)),
      XY = (YY, QY, bY) => YY + (QY - YY) * bY,
      TY = (YY, QY) => YY - Math.floor(YY / QY) * QY,
      RY = "und",
      SY = (YY, QY) => Math.round(YY / QY) * QY,
      JY = (YY, QY) => Math.round(YY * QY) / QY,
      kY = (YY, QY) => Math.floor(YY * QY) / QY,
      YQ = YY => {
        let QY = 0;
        for (; YY;) QY++, YY >>= 1;
        return QY
      },
      QQ = YY => {
        let QY = 0;
        for (; 0 !== YY;) YY &= YY - 1, QY++;
        return QY
      },
      bQ = /^[a-z]{3}$/,
      lQ = YY => bQ.test(YY),
      HQ = 1e6 * (1 + Number.EPSILON),
      vQ = (YY, QY) => {
        const bY = YY < 0 ? -1 : 1;
        let lY = 0,
          HY = 1,
          vY = 1,
          qY = 0,
          BY = YY = Math.abs(YY);
        for (;;) {
          const YY = Math.floor(BY),
            VY = YY * vY + lY,
            yY = YY * qY + HY;
          if (yY > QY) return {
            num: bY * vY,
            den: qY
          };
          if (lY = vY, HY = qY, vY = VY, qY = yY, BY = 1 / (BY - YY), !isFinite(BY)) break
        }
        return {
          num: bY * vY,
          den: qY
        }
      };
    class qQ {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(YY) {
        return this.currentPromise = this.currentPromise.then(YY)
      }
    }
    let BQ = null;
    const VQ = () => null !== BQ ? BQ : BQ = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let yQ = null;
    const pQ = () => null !== yQ ? yQ : yQ = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let ZQ = null;
    const fQ = () => null !== ZQ ? ZQ : ZQ = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const CQ = YY => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${YY} is not available in this environment.` : `${YY} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      oQ = YY => YY instanceof DOMException && "QuotaExceededError" === YY.name && /reclaimed/i.test(YY.message),
      FQ = (async () => {})().constructor,
      xQ = YY => YY instanceof FQ || YY instanceof Promise || "function" === typeof YY?.then,
      KQ = (YY, QY) => -1 !== YY ? YY : QY,
      eQ = function*(YY) {
        for (const QY in YY) {
          const bY = YY[QY];
          void 0 !== bY && (yield {
            key: QY,
            value: bY
          })
        }
      },
      DQ = YY => {
        switch (YY.toLowerCase()) {
          case "image/jpeg":
          case "image/jpg":
            return ".jpg";
          case "image/png":
            return ".png";
          case "image/gif":
            return ".gif";
          case "image/webp":
            return ".webp";
          case "image/bmp":
            return ".bmp";
          case "image/svg+xml":
            return ".svg";
          case "image/tiff":
            return ".tiff";
          case "image/avif":
            return ".avif";
          case "image/x-icon":
          case "image/vnd.microsoft.icon":
            return ".ico";
          default:
            return null
        }
      },
      GQ = YY => {
        let QY = "";
        for (let bY = 0; bY < YY.length; bY++) QY += String.fromCharCode(YY[bY]);
        return btoa(QY)
      },
      AQ = (YY, QY) => {
        if (YY.length !== QY.length) return !1;
        for (let bY = 0; bY < YY.length; bY++)
          if (YY[bY] !== QY[bY]) return !1;
        return !0
      },
      LQ = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      mQ = YY => "number" === typeof YY && !Number.isNaN(YY),
      PQ = (YY, QY) => {
        if (QY.includes("://")) return QY;
        if (YY.includes("://")) {
          const QY = YY.indexOf("?"); - 1 !== QY && (YY = YY.slice(0, QY))
        }
        let bY;
        if (QY.startsWith("/")) {
          const lY = YY.indexOf("://");
          if (-1 === lY) bY = QY;
          else {
            const HY = YY.indexOf("/", lY + 3);
            bY = -1 === HY ? YY + QY : YY.slice(0, HY) + QY
          }
        } else {
          const lY = YY.lastIndexOf("/");
          bY = -1 === lY ? QY : YY.slice(0, lY + 1) + QY
        }
        let lY = "";
        const HY = bY.indexOf("://");
        if (-1 !== HY) {
          const YY = bY.indexOf("/", HY + 3); - 1 !== YY && (lY = bY.slice(0, YY), bY = bY.slice(YY))
        }
        const vY = bY.split("/"),
          qY = [];
        for (const BY of vY) ".." === BY ? qY.pop() : "." !== BY && qY.push(BY);
        return lY + qY.join("/")
      },
      rQ = (YY, QY) => {
        let bY = -1,
          lY = 1 / 0;
        for (let HY = 0; HY < YY.length; HY++) {
          const vY = QY(YY[HY]);
          vY < lY && (lY = vY, bY = HY)
        }
        return bY
      },
      jQ = (YY, QY) => {
        let bY = -1,
          lY = -1 / 0;
        for (let HY = 0; HY < YY.length; HY++) {
          const vY = QY(YY[HY]);
          vY > lY && (lY = vY, bY = HY)
        }
        return bY
      },
      cQ = YY => {
        lY(Number.isInteger(YY.num)), lY(Number.isInteger(YY.den)), lY(0 !== YY.den);
        let QY = Math.abs(YY.num),
          bY = Math.abs(YY.den);
        for (; 0 !== bY;) {
          const YY = QY % bY;
          QY = bY, bY = YY
        }
        const HY = QY || 1;
        return {
          num: YY.num / HY,
          den: YY.den / HY
        }
      },
      hQ = (YY, QY) => {
        if ("object" !== typeof YY || !YY) throw new TypeError(`${QY} must be an object.`);
        if (!Number.isInteger(YY.left) || YY.left < 0) throw new TypeError(`${QY}.left must be a non-negative integer.`);
        if (!Number.isInteger(YY.top) || YY.top < 0) throw new TypeError(`${QY}.top must be a non-negative integer.`);
        if (!Number.isInteger(YY.width) || YY.width < 0) throw new TypeError(`${QY}.width must be a non-negative integer.`);
        if (!Number.isInteger(YY.height) || YY.height < 0) throw new TypeError(`${QY}.height must be a non-negative integer.`)
      };
    let wQ, dQ = 1;
    const gQ = new Map,
      zQ = new Map,
      iQ = () => "undefined" === typeof window,
      uQ = () => {
        const YY = new Map,
          QY = new Map;
        self.onmessage = bY => {
          const lY = bY.data;
          switch (lY.type) {
            case "set-timeout": {
              const QY = setTimeout((() => {
                YY.delete(lY.timerId), self.postMessage({
                  type: "fire",
                  timerId: lY.timerId
                })
              }), lY.delay);
              YY.set(lY.timerId, QY)
            }
            break;
            case "set-interval": {
              const YY = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: lY.timerId
                })
              }), lY.delay);
              QY.set(lY.timerId, YY)
            }
            break;
            case "clear-timeout": {
              const QY = YY.get(lY.timerId);
              void 0 !== QY && (clearTimeout(QY), YY.delete(lY.timerId))
            }
            break;
            case "clear-interval": {
              const YY = QY.get(lY.timerId);
              void 0 !== YY && (clearInterval(YY), QY.delete(lY.timerId))
            }
          }
        }
      },
      OQ = () => {
        if (wQ) return wQ;
        const YY = `(${uQ.toString()})();`,
          QY = URL.createObjectURL(new Blob([YY], {
            type: "text/javascript"
          }));
        return wQ = new Worker(QY), URL.revokeObjectURL(QY), wQ.onmessage = YY => {
          const QY = YY.data,
            bY = gQ.get(QY.timerId);
          if (bY) return gQ.delete(QY.timerId), void bY();
          const lY = zQ.get(QY.timerId);
          lY && lY()
        }, wQ
      },
      WQ = (YY, QY) => {
        if (iQ()) return {
          id: setInterval(YY, QY)
        };
        const bY = dQ++;
        return zQ.set(bY, (() => {
          YY()
        })), OQ().postMessage({
          type: "set-interval",
          timerId: bY,
          delay: QY
        }), {
          id: bY
        }
      },
      tQ = YY => {
        iQ() ? clearInterval(YY.id) : (lY("number" === typeof YY.id), zQ.delete(YY.id), OQ().postMessage({
          type: "clear-interval",
          timerId: YY.id
        }))
      },
      EQ = YY => new Promise((QY => setTimeout(QY, YY))),
      UQ = YY => Array.isArray(YY) ? YY : [YY];
    class NQ {
      constructor() {
        this._listeners = new Map
      }
      on(YY, QY, bY) {
        this._listeners.has(YY) || this._listeners.set(YY, new Set);
        const lY = {
          lZ: QY,
          once: bY?.once ?? !1
        };
        return this._listeners.get(YY).add(lY), () => {
          this._listeners.get(YY)?.delete(lY)
        }
      }
      _emit() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        const [lY, HY] = QY, vY = this._listeners.get(lY);
        if (vY)
          for (const BY of vY) {
            try {
              BY.lZ(HY)
            } catch (qY) {
              console.error(qY)
            }
            BY.once && vY.delete(BY)
          }
      }
    }
    const IQ = YY => null !== YY && "object" === typeof YY && Object.getPrototypeOf(YY) === Object.prototype && Object.values(YY).every((YY => "string" === typeof YY))
  },
  42220: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => Ob,
      c: () => Wb,
      f: () => ub,
      j: () => zb,
      k: () => Eb
    });
    var lY = bY(42229),
      HY = bY(42241);
    var vY;
    ! function(YY) {
      YY[YY.FrameCount = 1] = "FrameCount", YY[YY.FileSize = 2] = "FileSize", YY[YY.Toc = 4] = "Toc"
    }(vY || (vY = {}));
    var qY = bY(42259),
      BY = bY(42211);
    class VY {
      constructor(YY, QY, bY, lY, HY) {
        this.bytes = YY, this.view = QY, this.offset = bY, this.start = lY, this.end = HY, this.bufferPos = lY - bY
      }
      static tempFromBytes(YY) {
        return new VY(YY, (0, BY.Yc)(YY), 0, 0, YY.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(YY) {
        this.bufferPos = YY - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(YY) {
        this.bufferPos += YY
      }
      slice(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - YY;
        if (YY < this.start || YY + QY > this.end) throw new RangeError("Slicing outside of original slice.");
        return new VY(this.bytes, this.view, this.offset, YY, YY + QY)
      }
    }
    const yY = (YY, QY) => {
        if (YY.filePos < YY.start || YY.filePos + QY > YY.end) throw new RangeError(`Tried reading [${YY.filePos}, ${YY.filePos+QY}), but slice is [${YY.start}, ${YY.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      pY = (YY, QY) => {
        yY(YY, QY);
        const bY = YY.bytes.subarray(YY.bufferPos, YY.bufferPos + QY);
        return YY.bufferPos += QY, bY
      };
    var ZY, fY;
    ! function(YY) {
      YY[YY.Unsynchronisation = 128] = "Unsynchronisation", YY[YY.ExtendedHeader = 64] = "ExtendedHeader", YY[YY.ExperimentalIndicator = 32] = "ExperimentalIndicator", YY[YY.Footer = 16] = "Footer"
    }(ZY || (ZY = {})),
    function(YY) {
      YY[YY.ISO_8859_1 = 0] = "ISO_8859_1", YY[YY.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", YY[YY.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", YY[YY.UTF_8 = 3] = "UTF_8"
    }(fY || (fY = {}));
    var CY = bY(42214);
    class oY {
      constructor(YY) {
        this.mutex = new BY.d, this.trackTimestampInfo = new WeakMap, this.output = YY
      }
      onTrackClose(YY) {}
      validateTimestamp(YY, QY, bY) {
        let lY = this.trackTimestampInfo.get(YY);
        if (lY) {
          if (bY && (lY.maxTimestampBeforeLastKeyPacket = lY.maxTimestamp), null !== lY.maxTimestampBeforeLastKeyPacket && QY < lY.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${QY}s, but largest timestamp is ${lY.maxTimestampBeforeLastKeyPacket}s.`);
          lY.maxTimestamp = Math.max(lY.maxTimestamp, QY)
        } else {
          if (!bY) throw new Error("First packet must be a key packet.");
          lY = {
            maxTimestamp: QY,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(YY, lY)
        }
      }
    }
    var FY = bY(42250),
      xY = bY(42235);
    var KY = bY(42271),
      eY = bY(42265);
    class DY {
      constructor(YY) {
        this.writer = YY, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(YY) {
        this.helperView.setUint32(0, YY, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(YY) {
        this.helperView.setUint32(0, Math.floor(YY / 2 ** 32), !1), this.helperView.setUint32(4, YY, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(YY) {
        for (let QY = 0; QY < YY.length; QY++) this.helperView.setUint8(QY % 8, YY.charCodeAt(QY)), QY % 8 === 7 && this.writer.write(this.helper);
        YY.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, YY.length % 8))
      }
      writeBox(YY) {
        if (this.offsets.set(YY, this.writer.getPos()), YY.contents && !YY.children) this.writeBoxHeader(YY, YY.size ?? YY.contents.byteLength + 8), this.writer.write(YY.contents);
        else {
          const QY = this.writer.getPos();
          if (this.writeBoxHeader(YY, 0), YY.contents && this.writer.write(YY.contents), YY.children)
            for (const HY of YY.children) HY && this.writeBox(HY);
          const bY = this.writer.getPos(),
            lY = YY.size ?? bY - QY;
          this.writer.seek(QY), this.writeBoxHeader(YY, lY), this.writer.seek(bY)
        }
      }
      writeBoxHeader(YY, QY) {
        this.writeU32(YY.largeSize ? 1 : QY), this.writeAscii(YY.type), YY.largeSize && this.writeU64(QY)
      }
      measureBoxHeader(YY) {
        return 8 + (YY.largeSize ? 8 : 0)
      }
      patchBox(YY) {
        const QY = this.offsets.get(YY);
        (0, BY.L)(void 0 !== QY);
        const bY = this.writer.getPos();
        this.writer.seek(QY), this.writeBox(YY), this.writer.seek(bY)
      }
      measureBox(YY) {
        if (YY.contents && !YY.children) {
          return this.measureBoxHeader(YY) + YY.contents.byteLength
        } {
          let QY = this.measureBoxHeader(YY);
          if (YY.contents && (QY += YY.contents.byteLength), YY.children)
            for (const bY of YY.children) bY && (QY += this.measureBox(bY));
          return QY
        }
      }
    }
    const GY = new Uint8Array(8),
      AY = new DataView(GY.buffer),
      LY = YY => [(YY % 256 + 256) % 256],
      mY = YY => (AY.setUint16(0, YY, !1), [GY[0], GY[1]]),
      PY = YY => (AY.setInt16(0, YY, !1), [GY[0], GY[1]]),
      rY = YY => (AY.setUint32(0, YY, !1), [GY[1], GY[2], GY[3]]),
      jY = YY => (AY.setUint32(0, YY, !1), [GY[0], GY[1], GY[2], GY[3]]),
      cY = YY => (AY.setInt32(0, YY, !1), [GY[0], GY[1], GY[2], GY[3]]),
      hY = YY => (AY.setUint32(0, Math.floor(YY / 2 ** 32), !1), AY.setUint32(4, YY, !1), [GY[0], GY[1], GY[2], GY[3], GY[4], GY[5], GY[6], GY[7]]),
      wY = YY => (AY.setInt32(0, Math.floor(YY / 2 ** 32), !1), AY.setUint32(4, YY, !1), [GY[0], GY[1], GY[2], GY[3], GY[4], GY[5], GY[6], GY[7]]),
      dY = YY => (AY.setInt16(0, 256 * YY, !1), [GY[0], GY[1]]),
      gY = YY => (AY.setInt32(0, 65536 * YY, !1), [GY[0], GY[1], GY[2], GY[3]]),
      zY = YY => (AY.setInt32(0, 2 ** 30 * YY, !1), [GY[0], GY[1], GY[2], GY[3]]),
      iY = (YY, QY) => {
        const bY = [];
        let lY = YY;
        do {
          let YY = 127 & lY;
          lY >>= 7, bY.length > 0 && (YY |= 128), bY.push(YY), void 0 !== QY && QY--
        } while (lY > 0 || QY);
        return bY.reverse()
      },
      uY = function(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bY = Array(YY.length).fill(null).map(((QY, bY) => YY.charCodeAt(bY)));
        return QY && bY.push(0), bY
      },
      OY = YY => [gY(YY[0]), gY(YY[1]), zY(YY[2]), gY(YY[3]), gY(YY[4]), zY(YY[5]), gY(YY[6]), gY(YY[7]), zY(YY[8])],
      WY = (YY, QY, bY) => ({
        type: YY,
        contents: QY && new Uint8Array(QY.flat(10)),
        children: bY
      }),
      tY = (YY, QY, bY, lY, HY) => WY(YY, [LY(QY), rY(bY), lY ?? []], HY),
      EY = () => WY("styp", [uY("iso5"), jY(0), uY("iso5"), uY("iso6"), uY("mp41"), uY("cmfc"), uY("dash")]),
      UY = (YY, QY) => {
        const bY = Math.max(0, YY.minWrittenTimestamp);
        let lY = Math.max(0, YY.maxWrittenEndTimestamp - bY);
        return Number.isFinite(lY) || (lY = 0), tY("sidx", 1, 0, [jY(1), jY(pb), hY(fb(bY, pb)), hY(0), mY(0), mY(1), jY(2147483647 & QY), jY(fb(lY, pb)), jY(0)])
      },
      NY = YY => ({
        type: "mdat",
        largeSize: YY
      }),
      IY = YY => WY("moov", void 0, [sY(YY.creationTime, YY.trackDatas), ...YY.trackDatas.map((QY => nY(QY, YY.creationTime))), YY.isFragmented ? dQ(YY.trackDatas) : null, MQ(YY)]),
      sY = (YY, QY) => {
        const bY = Math.max(0, ...QY.map((YY => Math.max(0, fb(Cb(YY), pb) + fb(YY.startTimestampOffset ?? 0, pb))))),
          lY = Math.max(0, ...QY.map((YY => YY.track.id))) + 1,
          HY = !(0, BY.Wb)(YY) || !(0, BY.Wb)(bY),
          vY = HY ? hY : jY;
        return tY("mvhd", +HY, 0, [vY(YY), vY(YY), jY(pb), vY(bY), gY(1), dY(1), Array(10).fill(0), OY(BY.k), Array(24).fill(0), jY(lY)])
      },
      nY = (YY, QY) => {
        const bY = Zb(YY),
          lY = null !== YY.startTimestampOffset && 0 !== YY.startTimestampOffset;
        return WY("trak", void 0, [MY(YY, QY), lY ? aY(YY) : null, XY(YY, QY), void 0 !== bY.name ? WY("udta", void 0, [WY("name", [...BY.Tc.encode(bY.name)])]) : null])
      },
      MY = (YY, QY) => {
        const bY = Math.max(0, fb(Cb(YY), pb) + fb(YY.startTimestampOffset ?? 0, pb)),
          lY = !(0, BY.Wb)(QY) || !(0, BY.Wb)(bY),
          HY = lY ? hY : jY;
        let vY;
        if ("video" === YY.type && YY.track.metadata.transformationMatrix) vY = YY.track.metadata.transformationMatrix;
        else if ("video" === YY.type) {
          const {
            rotation: QY,
            flip: bY
          } = YY.track.metadata, lY = (0, BY.lc)((0, BY.Cc)(QY ?? 0), (0, BY.Ic)(bY ? -1 : 1, 1));
          vY = (0, BY.R)(lY, YY.info.width, YY.info.height)
        } else vY = BY.k;
        let qY = 2;
        !1 !== YY.track.metadata.disposition?.default && (qY |= 1);
        const VY = "video" === YY.type ? 0 : "audio" === YY.type ? 1 : "subtitle" === YY.type ? 2 : (0, BY.H)(YY);
        return tY("tkhd", +lY, qY, [HY(QY), HY(QY), jY(YY.track.id), jY(0), HY(bY), Array(8).fill(0), mY(0), mY(VY), dY("audio" === YY.type ? 1 : 0), mY(0), OY(vY), gY("video" === YY.type ? YY.info.width : 0), gY("video" === YY.type ? YY.info.height : 0)])
      },
      aY = YY => {
        const QY = YY.startTimestampOffset;
        if ((0, BY.L)(null !== QY), QY > 0) {
          const bY = fb(QY, pb),
            lY = fb(Cb(YY), pb),
            HY = !(0, BY.Wb)(bY) || !(0, BY.Wb)(lY),
            vY = HY ? hY : jY,
            qY = HY ? wY : cY;
          return WY("edts", void 0, [tY("elst", HY ? 1 : 0, 0, [jY(2), vY(bY), qY(-1), gY(1), vY(lY), qY(0), gY(1)])])
        } {
          const bY = fb(-QY, YY.timescale),
            lY = Math.max(0, fb(Cb(YY), pb) + fb(QY, pb)),
            HY = !(0, BY.Ob)(bY) || !(0, BY.Wb)(lY),
            vY = HY ? hY : jY,
            qY = HY ? wY : cY;
          return WY("edts", void 0, [tY("elst", HY ? 1 : 0, 0, [jY(1), vY(lY), qY(bY), gY(1)])])
        }
      },
      XY = (YY, QY) => WY("mdia", void 0, [TY(YY, QY), JY(!0, RY[YY.type], SY[YY.type]), kY(YY)]),
      TY = (YY, QY) => {
        const bY = fb(Cb(YY), YY.timescale),
          lY = !(0, BY.Wb)(QY) || !(0, BY.Wb)(bY),
          HY = lY ? hY : jY;
        return tY("mdhd", +lY, 0, [HY(QY), HY(QY), jY(YY.timescale), HY(bY), mY(qb(YY.track.metadata.languageCode ?? BY.z)), mY(0)])
      },
      RY = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      SY = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      JY = function(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return tY("hdlr", 0, 0, [YY ? uY("mhlr") : jY(0), uY(QY), uY(lY), jY(0), jY(0), uY(bY, !0)])
      },
      kY = YY => WY("minf", void 0, [YQ[YY.type](), QQ(), HQ(YY)]),
      YQ = {
        video: () => tY("vmhd", 0, 1, [mY(0), mY(0), mY(0), mY(0)]),
        audio: () => tY("smhd", 0, 0, [mY(0), mY(0)]),
        subtitle: () => tY("nmhd", 0, 0)
      },
      QQ = () => WY("dinf", void 0, [bQ()]),
      bQ = () => tY("dref", 0, 0, [jY(1)], [lQ()]),
      lQ = () => tY("url ", 0, 1),
      HQ = YY => {
        const QY = YY.compositionTimeOffsetTable.length > 1 || YY.compositionTimeOffsetTable.some((YY => 0 !== YY.sampleCompositionTimeOffset));
        return WY("stbl", void 0, [vQ(YY), mQ(YY), QY ? hQ(YY) : null, QY ? wQ(YY) : null, rQ(YY), jQ(YY), cQ(YY), PQ(YY)])
      },
      vQ = YY => {
        let QY;
        if ("video" === YY.type) QY = qQ(Yb(YY.track.source._codec, YY.info.decoderConfig.codec), YY);
        else if ("audio" === YY.type) {
          const bY = bb(YY.track.source._codec, YY.info.decoderConfig.codec, YY.muxer.isQuickTime);
          (0, BY.L)(bY), QY = ZQ(bY, YY)
        } else "subtitle" === YY.type && (QY = LQ(Hb[YY.track.source._codec], YY));
        return (0, BY.L)(QY), tY("stsd", 0, 0, [jY(1)], [QY])
      },
      qQ = (YY, QY) => WY(YY, [Array(6).fill(0), mY(1), mY(0), mY(0), Array(12).fill(0), mY(QY.info.width), mY(QY.info.height), jY(4718592), jY(4718592), jY(0), mY(1), LY(eY.d.length), uY(eY.d), Array(31 - eY.d.length).fill(0), mY(QY.info.hasAlphaChannel ? 32 : 24), PY(65535)], [Qb[QY.track.source._codec]?.(QY) ?? null, VQ(QY), (0, BY.$)(QY.info.decoderConfig.colorSpace) ? null : yQ(QY), BQ(QY)]),
      BQ = YY => 0 === YY.avgBitrate && 0 === YY.maxBitrate ? null : WY("btrt", [jY(0), jY(YY.maxBitrate), jY(YY.avgBitrate)]),
      VQ = YY => YY.info.pixelAspectRatio.num === YY.info.pixelAspectRatio.den ? null : WY("pasp", [jY(YY.info.pixelAspectRatio.num), jY(YY.info.pixelAspectRatio.den)]),
      yQ = YY => {
        const QY = YY.info.decoderConfig.colorSpace;
        return WY("colr", [uY(YY.muxer.isQuickTime ? "nclc" : "nclx"), mY(null != QY?.primaries ? BY.f[QY.primaries] : 2), mY(null != QY?.transfer ? BY.u[QY.transfer] : 2), mY(null != QY?.matrix ? BY.m[QY.matrix] : 2), YY.muxer.isQuickTime ? [] : LY((QY?.fullRange ? 1 : 0) << 7)])
      },
      pQ = YY => {
        if (!YY.info.decoderConfig) return null;
        const QY = YY.info.decoderConfig,
          bY = QY.codec.split("."),
          lY = Number(bY[1]),
          HY = Number(bY[2]),
          vY = (Number(bY[3]) << 4) + ((bY[4] ? Number(bY[4]) : 1) << 1) + (bY[8] ? Number(bY[8]) : Number(QY.colorSpace?.fullRange ?? 0)),
          qY = bY[5] ? Number(bY[5]) : QY.colorSpace?.primaries ? BY.f[QY.colorSpace.primaries] : 1,
          VY = bY[6] ? Number(bY[6]) : QY.colorSpace?.transfer ? BY.u[QY.colorSpace.transfer] : 1,
          yY = bY[7] ? Number(bY[7]) : QY.colorSpace?.matrix ? BY.m[QY.colorSpace.matrix] : 1;
        return tY("vpcC", 1, 0, [LY(lY), LY(HY), LY(vY), LY(qY), LY(VY), LY(yY), mY(0)])
      },
      ZQ = (YY, QY) => {
        let bY, lY = 0,
          vY = 16;
        const qY = HY.l.includes(QY.track.source._codec);
        if (qY) {
          const YY = QY.track.source._codec,
            {
              sampleSize: bY
            } = (0, HY.Q)(YY);
          vY = 8 * bY, vY > 16 && (lY = 1)
        }
        if (QY.muxer.isQuickTime && (lY = 1), 0 === lY) bY = [Array(6).fill(0), mY(1), mY(lY), mY(0), jY(0), mY(QY.info.numberOfChannels), mY(vY), mY(0), mY(0), mY(QY.info.sampleRate < 65536 ? QY.info.sampleRate : 0), mY(0)];
        else {
          const YY = qY ? 0 : -2;
          bY = [Array(6).fill(0), mY(1), mY(lY), mY(0), jY(0), mY(QY.info.numberOfChannels), mY(Math.min(vY, 16)), PY(YY), mY(0), mY(QY.info.sampleRate < 65536 ? QY.info.sampleRate : 0), mY(0), qY ? [jY(1), jY(vY / 8), jY(QY.info.numberOfChannels * vY / 8)] : [jY(0), jY(0), jY(0)], jY(2)]
        }
        return WY(YY, bY, [lb(QY.track.source._codec, QY.muxer.isQuickTime)?.(QY) ?? null, BQ(QY)])
      },
      fQ = YY => {
        let QY;
        switch (YY.track.source._codec) {
          case "aac":
            QY = 64;
            break;
          case "mp3":
            QY = 107;
            break;
          case "vorbis":
            QY = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${YY.track.source._codec}`)
        }
        let bY = [...LY(QY), ...LY(21), ...rY(0), ...jY(YY.maxBitrate), ...jY(YY.avgBitrate)];
        if (YY.info.decoderConfig.description) {
          const QY = (0, BY.Zc)(YY.info.decoderConfig.description);
          bY = [...bY, ...LY(5), ...iY(QY.byteLength), ...QY]
        }
        return bY = [...mY(1), ...LY(0), ...LY(4), ...iY(bY.length), ...bY, ...LY(6), ...LY(1), ...LY(2)], bY = [...LY(3), ...iY(bY.length), ...bY], tY("esds", 0, 0, bY)
      },
      CQ = YY => WY("wave", void 0, [oQ(YY), FQ(YY), WY("\0\0\0\0")]),
      oQ = YY => WY("frma", [uY(bb(YY.track.source._codec, YY.info.decoderConfig.codec, YY.muxer.isQuickTime))]),
      FQ = YY => {
        const {
          littleEndian: QY
        } = (0, HY.Q)(YY.track.source._codec);
        return WY("enda", [mY(+QY)])
      },
      xQ = YY => {
        let QY = YY.info.numberOfChannels,
          bY = 3840,
          lY = YY.info.sampleRate,
          HY = 0,
          vY = 0,
          qY = new Uint8Array(0);
        const VY = YY.info.decoderConfig?.description;
        if (VY) {
          (0, BY.L)(VY.byteLength >= 18);
          const YY = (0, BY.Zc)(VY),
            yY = (0, FY.qb)(YY);
          QY = yY.outputChannelCount, bY = yY.preSkip, lY = yY.inputSampleRate, HY = yY.outputGain, vY = yY.channelMappingFamily, yY.channelMappingTable && (qY = yY.channelMappingTable)
        }
        return WY("dOps", [LY(0), LY(QY), mY(bY), jY(lY), PY(HY), LY(vY), ...qY])
      },
      KQ = YY => {
        const QY = YY.info.decoderConfig?.description;
        (0, BY.L)(QY);
        const bY = (0, BY.Zc)(QY);
        return tY("dfLa", 0, 0, [...bY.subarray(4)])
      },
      eQ = YY => {
        const {
          littleEndian: QY,
          sampleSize: bY
        } = (0, HY.Q)(YY.track.source._codec);
        return tY("pcmC", 0, 0, [LY(+QY), LY(8 * bY)])
      },
      DQ = YY => {
        (0, BY.L)(YY.info.primingPacket);
        const QY = (0, FY.cb)(YY.info.primingPacket.data);
        if (!QY) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const bY = new Uint8Array(3),
          lY = new xY.b(bY);
        return lY.writeBits(2, QY.fscod), lY.writeBits(5, QY.bsid), lY.writeBits(3, QY.bsmod), lY.writeBits(3, QY.acmod), lY.writeBits(1, QY.lfeon), lY.writeBits(5, QY.bitRateCode), lY.writeBits(5, 0), WY("dac3", [...bY])
      },
      GQ = YY => {
        (0, BY.L)(YY.info.primingPacket);
        const QY = (0, FY.jb)(YY.info.primingPacket.data);
        if (!QY) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let bY = 16;
        for (const qY of QY.substreams) bY += 23, qY.numDepSub > 0 ? bY += 9 : bY += 1;
        const lY = Math.ceil(bY / 8),
          HY = new Uint8Array(lY),
          vY = new xY.b(HY);
        vY.writeBits(13, QY.dataRate), vY.writeBits(3, QY.substreams.length - 1);
        for (const qY of QY.substreams) vY.writeBits(2, qY.fscod), vY.writeBits(5, qY.bsid), vY.writeBits(1, 0), vY.writeBits(1, 0), vY.writeBits(3, qY.bsmod), vY.writeBits(3, qY.acmod), vY.writeBits(1, qY.lfeon), vY.writeBits(3, 0), vY.writeBits(4, qY.numDepSub), qY.numDepSub > 0 ? vY.writeBits(9, qY.chanLoc) : vY.writeBits(1, 0);
        return WY("dec3", [...HY])
      },
      AQ = YY => {
        (0, BY.L)(YY.info.primingPacket);
        const QY = (0, FY.fb)(YY.info.primingPacket.data);
        if (!QY) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return WY("ddts", [...(0, FY.r)(QY)])
      },
      LQ = (YY, QY) => WY(YY, [Array(6).fill(0), mY(1)], [vb[QY.track.source._codec](QY), BQ(QY)]),
      mQ = YY => tY("stts", 0, 0, [jY(YY.timeToSampleTable.length), YY.timeToSampleTable.map((YY => [jY(YY.sampleCount), jY(YY.sampleDelta)]))]),
      PQ = YY => {
        if (YY.samples.every((YY => "key" === YY.type))) return null;
        const QY = [...YY.samples.entries()].filter((YY => {
          let [, QY] = YY;
          return "key" === QY.type
        }));
        return tY("stss", 0, 0, [jY(QY.length), QY.map((YY => {
          let [QY] = YY;
          return jY(QY + 1)
        }))])
      },
      rQ = YY => tY("stsc", 0, 0, [jY(YY.compactlyCodedChunkTable.length), YY.compactlyCodedChunkTable.map((YY => [jY(YY.firstChunk), jY(YY.samplesPerChunk), jY(1)]))]),
      jQ = YY => {
        if ("audio" === YY.type && YY.info.requiresPcmTransformation) {
          const {
            sampleSize: QY
          } = (0, HY.Q)(YY.track.source._codec);
          return tY("stsz", 0, 0, [jY(QY * YY.info.numberOfChannels), jY(YY.samples.reduce(((QY, bY) => QY + fb(bY.duration, YY.timescale)), 0))])
        }
        return tY("stsz", 0, 0, [jY(0), jY(YY.samples.length), YY.samples.map((YY => jY(YY.size)))])
      },
      cQ = YY => YY.finalizedChunks.length > 0 && (0, BY.cc)(YY.finalizedChunks).offset >= 2 ** 32 ? tY("co64", 0, 0, [jY(YY.finalizedChunks.length), YY.finalizedChunks.map((YY => hY(YY.offset)))]) : tY("stco", 0, 0, [jY(YY.finalizedChunks.length), YY.finalizedChunks.map((YY => jY(YY.offset)))]),
      hQ = YY => tY("ctts", 1, 0, [jY(YY.compositionTimeOffsetTable.length), YY.compositionTimeOffsetTable.map((YY => [jY(YY.sampleCount), cY(YY.sampleCompositionTimeOffset)]))]),
      wQ = YY => {
        let QY = 1 / 0,
          bY = -1 / 0,
          lY = 1 / 0,
          HY = -1 / 0;
        (0, BY.L)(YY.compositionTimeOffsetTable.length > 0), (0, BY.L)(YY.samples.length > 0);
        for (let qY = 0; qY < YY.compositionTimeOffsetTable.length; qY++) {
          const lY = YY.compositionTimeOffsetTable[qY];
          QY = Math.min(QY, lY.sampleCompositionTimeOffset), bY = Math.max(bY, lY.sampleCompositionTimeOffset)
        }
        for (let qY = 0; qY < YY.samples.length; qY++) {
          const QY = YY.samples[qY];
          lY = Math.min(lY, fb(QY.timestamp, YY.timescale)), HY = Math.max(HY, fb(QY.timestamp + QY.duration, YY.timescale))
        }
        const vY = Math.max(-QY, 0);
        return HY >= 2 ** 31 ? null : tY("cslg", 0, 0, [cY(vY), cY(QY), cY(bY), cY(lY), cY(HY)])
      },
      dQ = YY => WY("mvex", void 0, YY.map(gQ)),
      gQ = YY => tY("trex", 0, 0, [jY(YY.track.id), jY(1), jY(0), jY(0), jY(0)]),
      zQ = (YY, QY) => WY("moof", void 0, [iQ(YY), ...QY.map(OQ)]),
      iQ = YY => tY("mfhd", 0, 0, [jY(YY)]),
      uQ = YY => {
        let QY = 0,
          bY = 0;
        const lY = "delta" === YY.type;
        return bY |= +lY, QY |= lY ? 1 : 2, QY << 24 | bY << 16
      },
      OQ = YY => WY("traf", void 0, [WQ(YY), tQ(YY), EQ(YY)]),
      WQ = YY => {
        (0, BY.L)(YY.currentChunk);
        let QY = 0;
        QY |= 8, QY |= 16, QY |= 32, QY |= 131072;
        const bY = YY.currentChunk.samples[1] ?? YY.currentChunk.samples[0],
          lY = {
            duration: bY.timescaleUnitsToNextSample,
            size: bY.size,
            flags: uQ(bY)
          };
        return tY("tfhd", 0, 131128, [jY(YY.track.id), jY(lY.duration), jY(lY.size), jY(lY.flags)])
      },
      tQ = YY => ((0, BY.L)(YY.currentChunk), tY("tfdt", 1, 0, [hY(fb(YY.currentChunk.startTimestamp, YY.timescale))])),
      EQ = YY => {
        (0, BY.L)(YY.currentChunk);
        const QY = YY.currentChunk.samples.map((YY => YY.timescaleUnitsToNextSample)),
          bY = YY.currentChunk.samples.map((YY => YY.size)),
          lY = YY.currentChunk.samples.map(uQ),
          HY = YY.currentChunk.samples.map((QY => fb(QY.timestamp - QY.decodeTimestamp, YY.timescale))),
          vY = new Set(QY),
          qY = new Set(bY),
          VY = new Set(lY),
          yY = new Set(HY),
          pY = 2 === VY.size && lY[0] !== lY[1],
          ZY = vY.size > 1,
          fY = qY.size > 1,
          CY = !pY && VY.size > 1,
          oY = yY.size > 1 || [...yY].some((YY => 0 !== YY));
        let FY = 0;
        return FY |= 1, FY |= 4 * +pY, FY |= 256 * +ZY, FY |= 512 * +fY, FY |= 1024 * +CY, FY |= 2048 * +oY, tY("trun", 1, FY, [jY(YY.currentChunk.samples.length), jY(YY.currentChunk.offset - YY.currentChunk.moofOffset || 0), pY ? jY(lY[0]) : [], YY.currentChunk.samples.map(((YY, vY) => [ZY ? jY(QY[vY]) : [], fY ? jY(bY[vY]) : [], CY ? jY(lY[vY]) : [], oY ? cY(HY[vY]) : []]))])
      },
      UQ = YY => tY("tfra", 1, 0, [jY(YY.track.id), jY(63), jY(YY.finalizedChunks.length), YY.finalizedChunks.map((QY => [hY(fb(QY.samples[0].timestamp, YY.timescale)), hY(QY.moofOffset), jY(QY.trafIndex + 1), jY(1), jY(1)]))]),
      NQ = () => tY("mfro", 0, 0, [jY(0)]),
      IQ = () => WY("vtte"),
      sQ = (YY, QY, bY, lY, HY) => WY("vttc", void 0, [null !== HY ? WY("vsid", [cY(HY)]) : null, null !== bY ? WY("iden", [...BY.Tc.encode(bY)]) : null, null !== QY ? WY("ctim", [...BY.Tc.encode((0, KY.d)(QY))]) : null, null !== lY ? WY("sttg", [...BY.Tc.encode(lY)]) : null, WY("payl", [...BY.Tc.encode(YY)])]),
      nQ = YY => WY("vtta", [...BY.Tc.encode(YY)]),
      MQ = YY => {
        const QY = [],
          bY = YY.format._options.metadataFormat ?? "auto",
          lY = YY.output._metadataTags;
        if ("mdir" === bY || "auto" === bY && !YY.isQuickTime) {
          const YY = SQ(lY);
          YY && QY.push(YY)
        } else if ("mdta" === bY) {
          const YY = JQ(lY);
          YY && QY.push(YY)
        } else("udta" === bY || "auto" === bY && YY.isQuickTime) && aQ(QY, YY.output._metadataTags);
        return 0 === QY.length ? null : WY("udta", void 0, QY)
      },
      aQ = (YY, QY) => {
        for (const {
            key: bY,
            value: lY
          }
          of(0, BY.$b)(QY)) switch (bY) {
          case "title":
            YY.push(XQ("\xa9nam", lY));
            break;
          case "description":
            YY.push(XQ("\xa9des", lY));
            break;
          case "artist":
            YY.push(XQ("\xa9ART", lY));
            break;
          case "album":
            YY.push(XQ("\xa9alb", lY));
            break;
          case "albumArtist":
            YY.push(XQ("albr", lY));
            break;
          case "genre":
            YY.push(XQ("\xa9gen", lY));
            break;
          case "date":
            YY.push(XQ("\xa9day", lY.toISOString().slice(0, 10)));
            break;
          case "comment":
            YY.push(XQ("\xa9cmt", lY));
            break;
          case "lyrics":
            YY.push(XQ("\xa9lyr", lY));
            break;
          case "raw":
          case "discNumber":
          case "discsTotal":
          case "trackNumber":
          case "tracksTotal":
          case "beatsPerMinute":
          case "images":
            break;
          default:
            (0, BY.H)(bY)
        }
        if (QY.raw)
          for (const bY in QY.raw) {
            const lY = QY.raw[bY];
            null == lY || 4 !== bY.length || YY.some((YY => YY.type === bY)) || ("string" === typeof lY ? YY.push(XQ(bY, lY)) : lY instanceof Uint8Array && YY.push(WY(bY, Array.from(lY))))
          }
      },
      XQ = (YY, QY) => {
        const bY = BY.Tc.encode(QY);
        return WY(YY, [mY(bY.length), mY(qb("und")), Array.from(bY)])
      },
      TQ = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      RQ = (YY, QY) => {
        const bY = [];
        for (const {
            key: lY,
            value: HY
          }
          of(0, BY.$b)(YY)) switch (lY) {
          case "title":
            bY.push({
              key: QY ? "title" : "\xa9nam",
              value: kQ(HY)
            });
            break;
          case "description":
            bY.push({
              key: QY ? "description" : "\xa9des",
              value: kQ(HY)
            });
            break;
          case "artist":
            bY.push({
              key: QY ? "artist" : "\xa9ART",
              value: kQ(HY)
            });
            break;
          case "album":
            bY.push({
              key: QY ? "album" : "\xa9alb",
              value: kQ(HY)
            });
            break;
          case "albumArtist":
            bY.push({
              key: QY ? "album_artist" : "aART",
              value: kQ(HY)
            });
            break;
          case "comment":
            bY.push({
              key: QY ? "comment" : "\xa9cmt",
              value: kQ(HY)
            });
            break;
          case "genre":
            bY.push({
              key: QY ? "genre" : "\xa9gen",
              value: kQ(HY)
            });
            break;
          case "beatsPerMinute":
            QY || bY.push({
              key: "tmpo",
              value: WY("data", [jY(21), jY(0), mY(HY)])
            });
            break;
          case "lyrics":
            bY.push({
              key: QY ? "lyrics" : "\xa9lyr",
              value: kQ(HY)
            });
            break;
          case "date":
            bY.push({
              key: QY ? "date" : "\xa9day",
              value: kQ(HY.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const YY of HY) "coverFront" === YY.kind && bY.push({
              key: "covr",
              value: WY("data", [jY(TQ[YY.mimeType] ?? 0), jY(0), Array.from(YY.data)])
            });
            break;
          case "trackNumber":
            if (QY) {
              const QY = void 0 !== YY.tracksTotal ? `${HY}/${YY.tracksTotal}` : HY.toString();
              bY.push({
                key: "track",
                value: kQ(QY)
              })
            } else bY.push({
              key: "trkn",
              value: WY("data", [jY(0), jY(0), mY(0), mY(HY), mY(YY.tracksTotal ?? 0), mY(0)])
            });
            break;
          case "discNumber":
            QY || bY.push({
              key: "disc",
              value: WY("data", [jY(0), jY(0), mY(0), mY(HY), mY(YY.discsTotal ?? 0), mY(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, BY.H)(lY)
        }
        if (YY.raw)
          for (const lY in YY.raw) {
            const HY = YY.raw[lY];
            null == HY || !QY && 4 !== lY.length || bY.some((YY => YY.key === lY)) || ("string" === typeof HY ? bY.push({
              key: lY,
              value: kQ(HY)
            }) : HY instanceof Uint8Array ? bY.push({
              key: lY,
              value: WY("data", [jY(0), jY(0), Array.from(HY)])
            }) : HY instanceof CY.i && bY.push({
              key: lY,
              value: WY("data", [jY(TQ[HY.mimeType] ?? 0), jY(0), Array.from(HY.data)])
            }))
          }
        return bY
      },
      SQ = YY => {
        const QY = RQ(YY, !1);
        return 0 === QY.length ? null : tY("meta", 0, 0, void 0, [JY(!1, "mdir", "", "appl"), WY("ilst", void 0, QY.map((YY => WY(YY.key, void 0, [YY.value]))))])
      },
      JQ = YY => {
        const QY = RQ(YY, !0);
        return 0 === QY.length ? null : WY("meta", void 0, [JY(!1, "mdta", ""), tY("keys", 0, 0, [jY(QY.length)], QY.map((YY => WY("mdta", [...BY.Tc.encode(YY.key)])))), WY("ilst", void 0, QY.map(((YY, QY) => {
          const bY = String.fromCharCode(...jY(QY + 1));
          return WY(bY, void 0, [YY.value])
        })))])
      },
      kQ = YY => WY("data", [jY(1), jY(0), ...BY.Tc.encode(YY)]),
      Yb = (YY, QY) => {
        switch (YY) {
          case "avc":
            return QY.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return QY
        }
      },
      Qb = {
        avc: YY => YY.info.decoderConfig && WY("avcC", [...(0, BY.Zc)(YY.info.decoderConfig.description)]),
        hevc: YY => YY.info.decoderConfig && WY("hvcC", [...(0, BY.Zc)(YY.info.decoderConfig.description)]),
        vp8: pQ,
        vp9: pQ,
        av1: YY => WY("av1C", (0, HY.D)(YY.info.decoderConfig.codec)),
        prores: null
      },
      bb = (YY, QY, bY) => {
        switch (YY) {
          case "aac":
          case "mp3":
          case "vorbis":
            return "mp4a";
          case "opus":
            return "Opus";
          case "flac":
            return "fLaC";
          case "ulaw":
            return "ulaw";
          case "alaw":
            return "alaw";
          case "pcm-u8":
            return "raw ";
          case "pcm-s8":
            return "sowt";
          case "ac3":
            return "ac-3";
          case "eac3":
            return "ec-3";
          case "dts":
            return QY
        }
        if (bY) switch (YY) {
          case "pcm-s16":
            return "sowt";
          case "pcm-s16be":
            return "twos";
          case "pcm-s24":
          case "pcm-s24be":
            return "in24";
          case "pcm-s32":
          case "pcm-s32be":
            return "in32";
          case "pcm-f32":
          case "pcm-f32be":
            return "fl32";
          case "pcm-f64":
          case "pcm-f64be":
            return "fl64"
        } else switch (YY) {
          case "pcm-s16":
          case "pcm-s16be":
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
            return "ipcm";
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return "fpcm"
        }
      },
      lb = (YY, QY) => {
        switch (YY) {
          case "aac":
          case "mp3":
          case "vorbis":
            return fQ;
          case "opus":
            return xQ;
          case "flac":
            return KQ;
          case "ac3":
            return DQ;
          case "eac3":
            return GQ;
          case "dts":
            return AQ
        }
        if (QY) switch (YY) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return CQ
        } else switch (YY) {
          case "pcm-s16":
          case "pcm-s16be":
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return eQ
        }
        return null
      },
      Hb = {
        webvtt: "wvtt"
      },
      vb = {
        webvtt: YY => WY("vttC", [...BY.Tc.encode(YY.info.config.description)])
      },
      qb = YY => {
        (0, BY.L)(3 === YY.length);
        let QY = 0;
        for (let bY = 0; bY < 3; bY++) QY <<= 5, QY += YY.charCodeAt(bY) - 96;
        return QY
      };
    var Bb = bY(42278),
      Vb = bY(42284);
    const yb = YY => {
        const QY = YY.filePos,
          bY = pY(YY, 9),
          lY = new xY.b(bY);
        if (4095 !== lY.readBits(12)) return null;
        lY.skipBits(1);
        if (0 !== lY.readBits(2)) return null;
        const HY = lY.readBits(1),
          vY = lY.readBits(2) + 1,
          qY = lY.readBits(4);
        if (15 === qY) return null;
        lY.skipBits(1);
        const BY = lY.readBits(3);
        if (0 === BY) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        lY.skipBits(1), lY.skipBits(1), lY.skipBits(1), lY.skipBits(1);
        const VY = lY.readBits(13);
        lY.skipBits(11);
        const yY = lY.readBits(2) + 1;
        if (1 !== yY) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let ZY = null;
        return 1 === HY ? YY.filePos -= 2 : ZY = lY.readBits(16), {
          objectType: vY,
          samplingFrequencyIndex: qY,
          channelConfiguration: BY,
          frameLength: VY,
          numberOfAacFrames: yY,
          crcCheck: ZY,
          startPos: QY
        }
      },
      pb = 57600,
      Zb = YY => {
        const QY = {},
          bY = YY.track;
        return void 0 !== bY.metadata.name && (QY.name = bY.metadata.name), QY
      },
      fb = function(YY, QY) {
        const bY = YY * QY;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(bY) : bY
      },
      Cb = YY => {
        if (0 === YY.samples.length) return 0;
        let QY = 1 / 0,
          bY = -1 / 0;
        for (let lY = 0; lY < YY.samples.length; lY++) {
          const HY = YY.samples[lY];
          HY.timestamp < QY && (QY = HY.timestamp), HY.timestamp + HY.duration > bY && (bY = HY.timestamp + HY.duration)
        }
        return QY === 1 / 0 ? 0 : bY - QY
      };
    class ob extends oY {
      constructor(YY, QY) {
        super(YY), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new Vb.b, this.auxWriter = new Bb.c(this.auxTarget, !1), this.auxBoxWriter = new DY(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, BY.uc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = QY, this.formatOptions = {
          ...QY._options
        }, this.isQuickTime = QY instanceof Wb, this.isCmaf = QY instanceof Ob, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (QY instanceof Ob ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const YY = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((YY => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : YY instanceof Vb.b)), this.boxWriter = new DY(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof Vb.b && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const YY = await this.output._getInitTarget(),
            QY = new Bb.c(YY, !0);
          QY.start(), this.initWriter = QY, this.initBoxWriter = new DY(QY)
        }
        const QY = this.output.tracks.some((YY => YY.isVideoTrack() && "avc" === YY.source._codec));
        {
          const YY = this.initBoxWriter ?? this.boxWriter;
          if ((0, BY.L)(YY), this.formatOptions.onFtyp && YY.writer.startTrackingWrites(), YY.writeBox((YY => {
              const QY = 512;
              return YY.isQuickTime ? WY("ftyp", [uY("qt  "), jY(QY), uY("qt  ")]) : YY.fragmented ? YY.cmaf ? WY("ftyp", [uY("iso5"), jY(QY), uY("iso5"), uY("iso6"), uY("mp41"), uY("cmfc"), uY("dash")]) : WY("ftyp", [uY("iso5"), jY(QY), uY("iso5"), uY("iso6"), uY("mp41")]) : WY("ftyp", [uY("isom"), jY(QY), uY("isom"), YY.holdsAvc ? uY("avc1") : [], uY("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: QY,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: QY,
              start: bY
            } = YY.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(QY, bY)
          }
          this.ftypSize = YY.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const bY of this.output.tracks)
            if (void 0 === bY.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, BY.L)(this.writer), (0, BY.L)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = NY(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const bY of this.output.tracks) bY.isVideoTrack() && bY.metadata.decoderConfig ? this.getVideoTrackData(bY, bY.metadata.primingPacket ?? null, {
          decoderConfig: bY.metadata.decoderConfig
        }) : bY.isAudioTrack() && bY.metadata.decoderConfig && this.getAudioTrackData(bY, bY.metadata.primingPacket ?? null, {
          decoderConfig: bY.metadata.decoderConfig
        });
        YY()
      }
      allTracksAreKnown() {
        for (const YY of this.output.tracks)
          if (!YY.source._closed && !this.trackDatas.some((QY => QY.track === YY))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const YY = this.trackDatas.map((YY => {
          if ("video" === YY.type) return YY.info.decoderConfig.codec;
          if ("audio" === YY.type) return YY.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [YY.track.source._codec]
        }));
        return (YY => {
          let QY = (YY.hasVideo ? "video/" : YY.hasAudio ? "audio/" : "application/") + (YY.isQuickTime ? "quicktime" : "mp4");
          YY.codecStrings.length > 0 && (QY += `; codecs="${[...new Set(YY.codecStrings)].join(", ")}"`);
          return QY
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((YY => "video" === YY.type)),
          hasAudio: this.trackDatas.some((YY => "audio" === YY.type)),
          codecStrings: YY
        })
      }
      getVideoTrackData(YY, QY, bY) {
        const lY = this.trackDatas.find((QY => QY.track === YY));
        if (lY) return lY;
        (0, HY.Y)(bY, YY.source._codec), (0, BY.L)(bY), (0, BY.L)(bY.decoderConfig);
        const vY = {
          ...bY.decoderConfig
        };
        (0, BY.L)(void 0 !== vY.codedWidth), (0, BY.L)(void 0 !== vY.codedHeight);
        let qY = !1;
        if ("avc" !== YY.source._codec || vY.description) {
          if ("hevc" === YY.source._codec && !vY.description) {
            if (!QY) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const YY = (0, FY.L)(QY.data);
            if (!YY) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            vY.description = (0, FY.Ab)(YY), qY = !0
          }
        } else {
          if (!QY) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const YY = (0, FY.G)(QY.data);
          if (!YY) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          vY.description = (0, FY.wb)(YY), qY = !0
        }
        const VY = (0, BY.fb)(1 / (YY.metadata.frameRate ?? pb), 1e6).den,
          yY = vY.displayAspectWidth,
          pY = vY.displayAspectHeight,
          ZY = void 0 === yY || void 0 === pY ? {
            num: 1,
            den: 1
          } : (0, BY.Qc)({
            num: yY * vY.codedHeight,
            den: pY * vY.codedWidth
          }),
          fY = "ap4h" === vY.codec || "ap4x" === vY.codec,
          CY = {
            muxer: this,
            track: YY,
            type: "video",
            info: {
              width: vY.codedWidth,
              height: vY.codedHeight,
              pixelAspectRatio: ZY,
              decoderConfig: vY,
              requiresAnnexBTransformation: qY,
              hasAlphaChannel: fY
            },
            timescale: VY,
            samples: [],
            sampleQueue: [],
            timestampProcessingQueue: [],
            timeToSampleTable: [],
            compositionTimeOffsetTable: [],
            lastTimescaleUnits: null,
            lastSample: null,
            startTimestampOffset: null,
            finalizedChunks: [],
            currentChunk: null,
            compactlyCodedChunkTable: [],
            closed: !1,
            avgBitrate: YY.source._nominalBitrate ?? YY.metadata.averageBitrate ?? 0,
            maxBitrate: YY.source._nominalBitrate ?? YY.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(CY), this.trackDatas.sort(((YY, QY) => YY.track.id - QY.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), CY
      }
      getAudioTrackData(YY, QY, bY) {
        const vY = this.trackDatas.find((QY => QY.track === YY));
        if (vY) return vY;
        (0, HY.T)(bY, YY.source._codec), (0, BY.L)(bY), (0, BY.L)(bY.decoderConfig);
        const qY = {
          ...bY.decoderConfig
        };
        let yY = !1;
        if ("aac" === YY.source._codec && !qY.description) {
          if (!QY) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const YY = yb(VY.tempFromBytes(QY.data));
          if (!YY) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const bY = lY.c[YY.samplingFrequencyIndex],
            HY = lY.b[YY.channelConfiguration];
          if (void 0 === bY || void 0 === HY) throw new Error("Invalid ADTS frame header.");
          qY.description = (0, lY.d)({
            objectType: YY.objectType,
            outputSampleRate: bY,
            outputNumberOfChannels: HY
          }), yY = !0
        }
        if (!QY) {
          if ("ac3" === YY.source._codec || "eac3" === YY.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === YY.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const pY = {
          muxer: this,
          track: YY,
          type: "audio",
          info: {
            numberOfChannels: bY.decoderConfig.numberOfChannels,
            sampleRate: bY.decoderConfig.sampleRate,
            decoderConfig: qY,
            requiresPcmTransformation: !this.isFragmented && HY.l.includes(YY.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: yY,
            primingPacket: QY
          },
          timescale: qY.sampleRate,
          samples: [],
          sampleQueue: [],
          timestampProcessingQueue: [],
          timeToSampleTable: [],
          compositionTimeOffsetTable: [],
          lastTimescaleUnits: null,
          lastSample: null,
          startTimestampOffset: null,
          finalizedChunks: [],
          currentChunk: null,
          compactlyCodedChunkTable: [],
          closed: !1,
          avgBitrate: YY.source._nominalBitrate ?? YY.metadata.averageBitrate ?? 0,
          maxBitrate: YY.source._nominalBitrate ?? YY.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(pY), this.trackDatas.sort(((YY, QY) => YY.track.id - QY.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), pY
      }
      getSubtitleTrackData(YY, QY) {
        const bY = this.trackDatas.find((QY => QY.track === YY));
        if (bY) return bY;
        (0, HY.U)(QY), (0, BY.L)(QY), (0, BY.L)(QY.config);
        const lY = {
          muxer: this,
          track: YY,
          type: "subtitle",
          info: {
            config: QY.config
          },
          timescale: 1e3,
          samples: [],
          sampleQueue: [],
          timestampProcessingQueue: [],
          timeToSampleTable: [],
          compositionTimeOffsetTable: [],
          lastTimescaleUnits: null,
          lastSample: null,
          startTimestampOffset: null,
          finalizedChunks: [],
          currentChunk: null,
          compactlyCodedChunkTable: [],
          closed: !1,
          avgBitrate: YY.source._nominalBitrate ?? YY.metadata.averageBitrate ?? 0,
          maxBitrate: YY.source._nominalBitrate ?? YY.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(lY), this.trackDatas.sort(((YY, QY) => YY.track.id - QY.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), lY
      }
      async addEncodedVideoPacket(YY, QY, bY) {
        const lY = await this.mutex.acquire();
        try {
          const lY = this.getVideoTrackData(YY, QY, bY);
          let HY = QY.data;
          if (lY.info.requiresAnnexBTransformation) {
            const YY = [...(0, FY.Z)(HY)].map((YY => HY.subarray(YY.offset, YY.offset + YY.length)));
            if (0 === YY.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            HY = (0, FY.x)(YY, 4)
          }
          this.validateTimestamp(lY.track, QY.timestamp, "key" === QY.type);
          const vY = this.createSampleForTrack(lY, HY, QY.timestamp, QY.duration, QY.type);
          await this.registerSample(lY, vY)
        } finally {
          lY()
        }
      }
      async addEncodedAudioPacket(YY, QY, bY) {
        const lY = await this.mutex.acquire();
        try {
          const lY = this.getAudioTrackData(YY, QY, bY);
          let vY = QY.data;
          if (lY.info.requiresAdtsStripping) {
            const YY = yb(VY.tempFromBytes(vY));
            if (!YY) throw new Error("Expected ADTS frame, didn't get one.");
            const QY = null === YY.crcCheck ? 7 : 9;
            vY = vY.subarray(QY)
          }
          this.validateTimestamp(lY.track, QY.timestamp, "key" === QY.type);
          let qY = QY.timestamp,
            BY = QY.duration;
          if (lY.info.requiresPcmTransformation) {
            const YY = (0, HY.Q)(lY.info.decoderConfig.codec).sampleSize * lY.info.numberOfChannels;
            if (BY = vY.byteLength / YY / lY.info.sampleRate, null !== lY.info.expectedNextPcmPacketTimestamp) {
              const YY = qY - lY.info.expectedNextPcmPacketTimestamp;
              if (YY < .01) qY = lY.info.expectedNextPcmPacketTimestamp;
              else {
                const QY = await this.padWithSilence(lY, lY.info.expectedNextPcmPacketTimestamp, YY);
                qY = lY.info.expectedNextPcmPacketTimestamp + QY
              }
            }
            lY.info.expectedNextPcmPacketTimestamp = qY + BY
          }
          const yY = this.createSampleForTrack(lY, vY, qY, BY, QY.type);
          await this.registerSample(lY, yY)
        } finally {
          lY()
        }
      }
      async padWithSilence(YY, QY, bY) {
        const lY = fb(bY, YY.timescale);
        if (bY = lY / YY.timescale, lY > 0) {
          const {
            sampleSize: vY,
            silentValue: qY
          } = (0, HY.Q)(YY.info.decoderConfig.codec), BY = lY * YY.info.numberOfChannels, VY = new Uint8Array(vY * BY).fill(qY), yY = this.createSampleForTrack(YY, new Uint8Array(VY.buffer), QY, bY, "key");
          await this.registerSample(YY, yY)
        }
        return bY
      }
      async addSubtitleCue(YY, QY, bY) {
        const lY = await this.mutex.acquire();
        try {
          const lY = this.getSubtitleTrackData(YY, bY);
          this.validateTimestamp(lY.track, QY.timestamp, !0), "webvtt" === YY.source._codec && (lY.cueQueue.push(QY), await this.processWebVTTCues(lY, QY.timestamp))
        } finally {
          lY()
        }
      }
      async processWebVTTCues(YY, QY) {
        for (; YY.cueQueue.length > 0;) {
          YY.lastCueEndTimestamp ??= Math.min(0, YY.cueQueue[0].timestamp);
          const bY = new Set([]);
          for (const yY of YY.cueQueue)(0, BY.L)(yY.timestamp <= QY), (0, BY.L)(YY.lastCueEndTimestamp <= yY.timestamp + yY.duration), bY.add(Math.max(yY.timestamp, YY.lastCueEndTimestamp)), bY.add(yY.timestamp + yY.duration);
          const lY = [...bY].sort(((YY, QY) => YY - QY)),
            HY = lY[0],
            vY = lY[1] ?? HY;
          if (QY < vY) break;
          if (YY.lastCueEndTimestamp < HY) {
            this.auxWriter.seek(0);
            const QY = IQ();
            this.auxBoxWriter.writeBox(QY);
            const bY = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              lY = this.createSampleForTrack(YY, bY, YY.lastCueEndTimestamp, HY - YY.lastCueEndTimestamp, "key");
            await this.registerSample(YY, lY), YY.lastCueEndTimestamp = HY
          }
          this.auxWriter.seek(0);
          for (let QY = 0; QY < YY.cueQueue.length; QY++) {
            const bY = YY.cueQueue[QY];
            if (bY.timestamp >= vY) break;
            KY.f.lastIndex = 0;
            const lY = KY.f.test(bY.text),
              qY = bY.timestamp + bY.duration;
            let BY = YY.cueToSourceId.get(bY);
            if (void 0 === BY && vY < qY && (BY = YY.nextSourceId++, YY.cueToSourceId.set(bY, BY)), bY.notes) {
              const YY = nQ(bY.notes);
              this.auxBoxWriter.writeBox(YY)
            }
            const VY = sQ(bY.text, lY ? HY : null, bY.identifier ?? null, bY.settings ?? null, BY ?? null);
            this.auxBoxWriter.writeBox(VY), qY === vY && YY.cueQueue.splice(QY--, 1)
          }
          const qY = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            VY = this.createSampleForTrack(YY, qY, HY, vY - HY, "key");
          await this.registerSample(YY, VY), YY.lastCueEndTimestamp = vY
        }
      }
      createSampleForTrack(YY, QY, bY, lY, HY) {
        return {
          timestamp: bY,
          decodeTimestamp: bY,
          duration: lY,
          data: QY,
          size: QY.byteLength,
          type: HY,
          timescaleUnitsToNextSample: fb(lY, YY.timescale)
        }
      }
      processTimestamps(YY, QY) {
        if (0 === YY.timestampProcessingQueue.length) return;
        if ("audio" === YY.type && YY.info.requiresPcmTransformation) {
          (0, BY.L)(!this.isFragmented), YY.startTimestampOffset ??= YY.timestampProcessingQueue[0].timestamp;
          let QY = 0;
          for (let bY = 0; bY < YY.timestampProcessingQueue.length; bY++) {
            const lY = YY.timestampProcessingQueue[bY];
            QY += fb(lY.duration, YY.timescale)
          }
          if (0 === YY.timeToSampleTable.length) YY.timeToSampleTable.push({
            sampleCount: QY,
            sampleDelta: 1
          });
          else {
            (0, BY.cc)(YY.timeToSampleTable).sampleCount += QY
          }
          return void(YY.timestampProcessingQueue.length = 0)
        }
        const bY = YY.timestampProcessingQueue.map((YY => YY.timestamp)).sort(((YY, QY) => YY - QY));
        this.isFragmented ? YY.startTimestampOffset ??= Math.min(bY[0], 0) : YY.startTimestampOffset ??= bY[0];
        for (let lY = 0; lY < YY.timestampProcessingQueue.length; lY++) {
          const QY = YY.timestampProcessingQueue[lY];
          QY.decodeTimestamp = bY[lY];
          const HY = fb(QY.timestamp - QY.decodeTimestamp, YY.timescale),
            vY = fb(QY.duration, YY.timescale);
          if (null !== YY.lastTimescaleUnits) {
            (0, BY.L)(YY.lastSample);
            const bY = fb(QY.decodeTimestamp, YY.timescale, !1),
              lY = Math.round(bY - YY.lastTimescaleUnits);
            if ((0, BY.L)(lY >= 0), YY.lastTimescaleUnits += lY, YY.lastSample.timescaleUnitsToNextSample = lY, !this.isFragmented) {
              let QY = (0, BY.cc)(YY.timeToSampleTable);
              if ((0, BY.L)(QY), 1 === QY.sampleCount) {
                QY.sampleDelta = lY;
                const bY = YY.timeToSampleTable[YY.timeToSampleTable.length - 2];
                bY && bY.sampleDelta === lY && (bY.sampleCount++, YY.timeToSampleTable.pop(), QY = bY)
              } else QY.sampleDelta !== lY && (QY.sampleCount--, YY.timeToSampleTable.push(QY = {
                sampleCount: 1,
                sampleDelta: lY
              }));
              QY.sampleDelta === vY ? QY.sampleCount++ : YY.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: vY
              });
              const bY = (0, BY.cc)(YY.compositionTimeOffsetTable);
              (0, BY.L)(bY), bY.sampleCompositionTimeOffset === HY ? bY.sampleCount++ : YY.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: HY
              })
            }
          } else YY.lastTimescaleUnits = fb(QY.decodeTimestamp, YY.timescale, !1), this.isFragmented || (YY.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: vY
          }), YY.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: HY
          }));
          YY.lastSample = QY
        }
        if (YY.timestampProcessingQueue.length = 0, (0, BY.L)(YY.lastSample), (0, BY.L)(null !== YY.lastTimescaleUnits), void 0 !== QY && 0 === YY.lastSample.timescaleUnitsToNextSample) {
          (0, BY.L)("key" === QY.type);
          const bY = fb(QY.timestamp, YY.timescale, !1),
            lY = Math.round(bY - YY.lastTimescaleUnits);
          YY.lastSample.timescaleUnitsToNextSample = lY
        }
      }
      async registerSample(YY, QY) {
        "key" === QY.type && this.processTimestamps(YY, QY), YY.timestampProcessingQueue.push(QY), this.isFragmented ? (YY.sampleQueue.push(QY), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(YY, QY) : await this.addSampleToTrack(YY, QY)
      }
      async addSampleToTrack(YY, QY) {
        if (!this.isFragmented && (YY.samples.push(QY), "reserve" === this.fastStart)) {
          const QY = YY.track.metadata.maximumPacketCount;
          if ((0, BY.L)(void 0 !== QY), YY.samples.length > QY) throw new Error(`Track #${YY.track.id} has already reached the maximum packet count (${QY}). Either add less packets or increase the maximum packet count.`)
        }
        let bY = !1;
        if (YY.currentChunk) {
          YY.currentChunk.startTimestamp = Math.min(YY.currentChunk.startTimestamp, QY.timestamp);
          const lY = QY.timestamp - YY.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const HY = this.trackDatas.every((bY => {
              if (YY === bY) return "key" === QY.type;
              const lY = bY.sampleQueue[0];
              return lY ? "key" === lY.type : bY.closed
            }));
            lY >= this.minimumFragmentDuration && HY && QY.timestamp > this.maxWrittenTimestamp && (bY = !0, await this.finalizeFragment())
          } else bY = lY >= .5
        } else bY = !0;
        bY && (YY.currentChunk && await this.finalizeCurrentChunk(YY), YY.currentChunk = {
          startTimestamp: QY.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, BY.L)(YY.currentChunk), YY.currentChunk.samples.push(QY), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, QY.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, QY.timestamp + QY.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, QY.timestamp))
      }
      async finalizeCurrentChunk(YY) {
        if ((0, BY.L)(!this.isFragmented), (0, BY.L)(this.writer), !YY.currentChunk) return;
        YY.finalizedChunks.push(YY.currentChunk), this.finalizedChunks.push(YY.currentChunk);
        let QY = YY.currentChunk.samples.length;
        if ("audio" === YY.type && YY.info.requiresPcmTransformation && (QY = YY.currentChunk.samples.reduce(((QY, bY) => QY + fb(bY.duration, YY.timescale)), 0)), 0 !== YY.compactlyCodedChunkTable.length && (0, BY.cc)(YY.compactlyCodedChunkTable).samplesPerChunk === QY || YY.compactlyCodedChunkTable.push({
            firstChunk: YY.finalizedChunks.length,
            samplesPerChunk: QY
          }), "in-memory" !== this.fastStart) {
          YY.currentChunk.offset = this.writer.getPos();
          for (const QY of YY.currentChunk.samples)(0, BY.L)(QY.data), this.writer.write(QY.data), QY.data = null;
          await this.writer.flush()
        } else YY.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, BY.L)(this.isFragmented), YY || this.allTracksAreKnown()) YY: for (;;) {
          let QY = null,
            bY = 1 / 0;
          for (const HY of this.trackDatas) {
            if (!YY && 0 === HY.sampleQueue.length && !HY.closed) break YY;
            HY.sampleQueue.length > 0 && HY.sampleQueue[0].timestamp < bY && (QY = HY, bY = HY.sampleQueue[0].timestamp)
          }
          if (!QY) break;
          const lY = QY.sampleQueue.shift();
          await this.addSampleToTrack(QY, lY)
        }
      }
      async finalizeFragment() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, BY.L)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const YY = this.initBoxWriter ?? this.boxWriter;
          (0, BY.L)(YY), this.formatOptions.onMoov && YY.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const QY = IY(this);
          if (YY.writeBox(QY), this.formatOptions.onMoov) {
            const {
              data: QY,
              start: bY
            } = YY.writer.stopTrackingWrites();
            this.formatOptions.onMoov(QY, bY)
          }
          if (this.isCmaf) {
            (0, BY.L)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new DY(this.writer);
            const YY = this.boxWriter.measureBox(EY()),
              QY = this.boxWriter.measureBox(UY(this, 0));
            this.segmentHeaderSize = YY + QY, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, BY.L)(this.writer), (0, BY.L)(this.boxWriter);
        const QY = this.trackDatas.filter((YY => YY.currentChunk));
        if (0 === QY.length) return void(YY && await this.writer.flush());
        const bY = this.nextFragmentNumber++,
          lY = zQ(bY, QY),
          HY = this.writer.getPos(),
          vY = HY + this.boxWriter.measureBox(lY);
        let qY = vY + 8,
          VY = 1 / 0;
        for (let CY = 0; CY < QY.length; CY++) {
          const YY = QY[CY];
          (0, BY.L)(YY.currentChunk), (0, BY.L)(null !== YY.startTimestampOffset), YY.currentChunk.offset = qY, YY.currentChunk.moofOffset = HY, YY.currentChunk.trafIndex = CY, YY.currentChunk.startTimestamp -= YY.startTimestampOffset;
          for (const QY of YY.currentChunk.samples) qY += QY.size, QY.timestamp -= YY.startTimestampOffset, QY.decodeTimestamp -= YY.startTimestampOffset;
          VY = Math.min(VY, YY.currentChunk.startTimestamp)
        }
        const yY = qY - vY,
          pY = yY >= 2 ** 32;
        if (pY)
          for (const BY of QY) BY.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const ZY = zQ(bY, QY);
        if (this.boxWriter.writeBox(ZY), this.formatOptions.onMoof) {
          const {
            data: YY,
            start: QY
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(YY, QY, VY)
        }(0, BY.L)(this.writer.getPos() === vY), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const fY = NY(pY);
        fY.size = yY, this.boxWriter.writeBox(fY), this.writer.seek(vY + (pY ? 16 : 8));
        for (const BY of QY)
          for (const YY of BY.currentChunk.samples) this.writer.write(YY.data), YY.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: YY,
            start: QY
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(YY, QY)
        }
        for (const BY of QY) BY.finalizedChunks.push(BY.currentChunk), this.finalizedChunks.push(BY.currentChunk), BY.currentChunk = null;
        YY && await this.writer.flush()
      }
      async registerSampleFastStartReserve(YY, QY) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(YY, QY)) : YY.sampleQueue.push(QY)
      }
      async createFastStartReserveMdat() {
        (0, BY.L)(this.writer), (0, BY.L)(this.boxWriter), this.ensureOneEnabledTrack();
        const YY = IY(this),
          QY = this.boxWriter.measureBox(YY) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, BY.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize + QY), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = NY(!0), this.boxWriter.writeBox(this.mdat);
        for (const bY of this.trackDatas) {
          for (const YY of bY.sampleQueue) await this.addSampleToTrack(bY, YY);
          bY.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, BY.L)("reserve" === this.fastStart);
        let YY = 0;
        for (const QY of this.trackDatas) {
          const bY = QY.track.metadata.maximumPacketCount;
          (0, BY.L)(void 0 !== bY), YY += 8 * Math.ceil(2 / 3 * bY), YY += 4 * bY, YY += 8 * Math.ceil(2 / 3 * bY), YY += 12 * Math.ceil(2 / 3 * bY), YY += 4 * bY, YY += 8 * bY
        }
        return YY
      }
      async onTrackClose(YY) {
        const QY = await this.mutex.acquire(),
          bY = this.trackDatas.find((QY => QY.track === YY));
        bY && (bY.closed = !0, "subtitle" === bY.type && "webvtt" === YY.source._codec && await this.processWebVTTCues(bY, 1 / 0), this.processTimestamps(bY)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), QY()
      }
      ensureOneEnabledTrack() {
        for (const YY of ["video", "audio", "subtitle"]) {
          const QY = this.trackDatas.filter((QY => QY.type === YY));
          if (0 === QY.length) continue;
          if (!QY.some((YY => !1 !== YY.track.metadata.disposition?.default))) {
            const YY = QY[0];
            YY.track.metadata.disposition = {
              ...YY.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, BY.L)(this.isFragmented);
        const YY = await this.mutex.acquire();
        try {
          for (const YY of this.trackDatas) "subtitle" === YY.type && "webvtt" === YY.track.source._codec && await this.processWebVTTCues(YY, 1 / 0), this.processTimestamps(YY);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          YY()
        }
      }
      async finalize() {
        const YY = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const bY of this.trackDatas) bY.closed = !0, "subtitle" === bY.type && "webvtt" === bY.track.source._codec && await this.processWebVTTCues(bY, 1 / 0), this.processTimestamps(bY);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const bY of this.trackDatas) {
            await this.finalizeCurrentChunk(bY);
            const YY = Cb(bY);
            if (YY > 0) {
              let QY = 0;
              for (const YY of bY.samples) QY += YY.size;
              bY.avgBitrate = Math.round(8 * QY / YY)
            } else bY.avgBitrate = 0;
            let QY = 0,
              lY = 0,
              HY = 0;
            for (let vY = 0; vY < bY.samples.length; vY++) {
              const YY = bY.samples[vY];
              for (lY += YY.size; YY.decodeTimestamp - bY.samples[QY].decodeTimestamp >= 1;) lY -= bY.samples[QY].size, QY++;
              HY = Math.max(HY, lY)
            }
            if (bY.maxBitrate = 8 * HY, null !== bY.startTimestampOffset)
              for (let vY = 0; vY < bY.samples.length; vY++) {
                const YY = bY.samples[vY];
                YY.timestamp -= bY.startTimestampOffset, YY.decodeTimestamp -= bY.startTimestampOffset
              }
          }
        if ((0, BY.L)(this.writer), (0, BY.L)(this.boxWriter), "in-memory" === this.fastStart) {
          let YY;
          this.mdat = NY(!1);
          for (let bY = 0; bY < 2; bY++) {
            const QY = IY(this),
              bY = this.boxWriter.measureBox(QY);
            YY = this.boxWriter.measureBox(this.mdat);
            let lY = this.writer.getPos() + bY + YY;
            for (const HY of this.finalizedChunks) {
              HY.offset = lY;
              for (const {
                  data: QY
                }
                of HY.samples)(0, BY.L)(QY), lY += QY.byteLength, YY += QY.byteLength
            }
            if (lY < 2 ** 32) break;
            YY >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const QY = IY(this);
          if (this.boxWriter.writeBox(QY), this.formatOptions.onMoov) {
            const {
              data: YY,
              start: QY
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(YY, QY)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = YY, this.boxWriter.writeBox(this.mdat);
          for (const bY of this.finalizedChunks)
            for (const YY of bY.samples)(0, BY.L)(YY.data), this.writer.write(YY.data), YY.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: YY,
              start: QY
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(YY, QY)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const YY = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(EY()), this.boxWriter.writeBox(UY(this, YY))
          } else {
            const YY = this.writer.getPos(),
              bY = (QY = this.trackDatas, WY("mfra", void 0, [...QY.map(UQ), NQ()]));
            this.boxWriter.writeBox(bY);
            const lY = this.writer.getPos() - YY;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(lY)
          }
        else {
          (0, BY.L)(this.mdat);
          const YY = this.boxWriter.offsets.get(this.mdat);
          (0, BY.L)(void 0 !== YY);
          const QY = this.writer.getPos() - YY;
          if (this.mdat.size = QY, this.mdat.largeSize = QY >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: YY,
              start: QY
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(YY, QY)
          }
          const bY = IY(this);
          if ("reserve" === this.fastStart) {
            (0, BY.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(bY);
            const YY = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: YY
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(bY);
          if (this.formatOptions.onMoov) {
            const {
              data: YY,
              start: QY
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(YY, QY)
          }
        }
        var QY;
        YY()
      }
    }
    class Fb {
      constructor(YY) {
        this.value = YY
      }
    }
    class xb {
      constructor(YY) {
        this.value = YY
      }
    }
    class Kb {
      constructor(YY) {
        this.value = YY
      }
    }
    class eb {
      constructor(YY) {
        this.value = YY
      }
    }
    var Db;
    ! function(YY) {
      YY[YY.EBML = 440786851] = "EBML", YY[YY.EBMLVersion = 17030] = "EBMLVersion", YY[YY.EBMLReadVersion = 17143] = "EBMLReadVersion", YY[YY.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", YY[YY.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", YY[YY.DocType = 17026] = "DocType", YY[YY.DocTypeVersion = 17031] = "DocTypeVersion", YY[YY.DocTypeReadVersion = 17029] = "DocTypeReadVersion", YY[YY.Void = 236] = "Void", YY[YY.Segment = 408125543] = "Segment", YY[YY.SeekHead = 290298740] = "SeekHead", YY[YY.Seek = 19899] = "Seek", YY[YY.SeekID = 21419] = "SeekID", YY[YY.SeekPosition = 21420] = "SeekPosition", YY[YY.Duration = 17545] = "Duration", YY[YY.Info = 357149030] = "Info", YY[YY.TimestampScale = 2807729] = "TimestampScale", YY[YY.MuxingApp = 19840] = "MuxingApp", YY[YY.WritingApp = 22337] = "WritingApp", YY[YY.Tracks = 374648427] = "Tracks", YY[YY.TrackEntry = 174] = "TrackEntry", YY[YY.TrackNumber = 215] = "TrackNumber", YY[YY.TrackUID = 29637] = "TrackUID", YY[YY.TrackType = 131] = "TrackType", YY[YY.FlagEnabled = 185] = "FlagEnabled", YY[YY.FlagDefault = 136] = "FlagDefault", YY[YY.FlagForced = 21930] = "FlagForced", YY[YY.FlagOriginal = 21934] = "FlagOriginal", YY[YY.FlagHearingImpaired = 21931] = "FlagHearingImpaired", YY[YY.FlagVisualImpaired = 21932] = "FlagVisualImpaired", YY[YY.FlagCommentary = 21935] = "FlagCommentary", YY[YY.FlagLacing = 156] = "FlagLacing", YY[YY.Name = 21358] = "Name", YY[YY.Language = 2274716] = "Language", YY[YY.LanguageBCP47 = 2274717] = "LanguageBCP47", YY[YY.CodecID = 134] = "CodecID", YY[YY.CodecPrivate = 25506] = "CodecPrivate", YY[YY.CodecDelay = 22186] = "CodecDelay", YY[YY.SeekPreRoll = 22203] = "SeekPreRoll", YY[YY.DefaultDuration = 2352003] = "DefaultDuration", YY[YY.Video = 224] = "Video", YY[YY.PixelWidth = 176] = "PixelWidth", YY[YY.PixelHeight = 186] = "PixelHeight", YY[YY.DisplayWidth = 21680] = "DisplayWidth", YY[YY.DisplayHeight = 21690] = "DisplayHeight", YY[YY.DisplayUnit = 21682] = "DisplayUnit", YY[YY.AlphaMode = 21440] = "AlphaMode", YY[YY.Audio = 225] = "Audio", YY[YY.SamplingFrequency = 181] = "SamplingFrequency", YY[YY.Channels = 159] = "Channels", YY[YY.BitDepth = 25188] = "BitDepth", YY[YY.SimpleBlock = 163] = "SimpleBlock", YY[YY.BlockGroup = 160] = "BlockGroup", YY[YY.Block = 161] = "Block", YY[YY.BlockAdditions = 30113] = "BlockAdditions", YY[YY.BlockMore = 166] = "BlockMore", YY[YY.BlockAdditional = 165] = "BlockAdditional", YY[YY.BlockAddID = 238] = "BlockAddID", YY[YY.BlockDuration = 155] = "BlockDuration", YY[YY.ReferenceBlock = 251] = "ReferenceBlock", YY[YY.Cluster = 524531317] = "Cluster", YY[YY.Timestamp = 231] = "Timestamp", YY[YY.Cues = 475249515] = "Cues", YY[YY.CuePoint = 187] = "CuePoint", YY[YY.CueTime = 179] = "CueTime", YY[YY.CueTrackPositions = 183] = "CueTrackPositions", YY[YY.CueTrack = 247] = "CueTrack", YY[YY.CueClusterPosition = 241] = "CueClusterPosition", YY[YY.Colour = 21936] = "Colour", YY[YY.MatrixCoefficients = 21937] = "MatrixCoefficients", YY[YY.TransferCharacteristics = 21946] = "TransferCharacteristics", YY[YY.Primaries = 21947] = "Primaries", YY[YY.Range = 21945] = "Range", YY[YY.Projection = 30320] = "Projection", YY[YY.ProjectionType = 30321] = "ProjectionType", YY[YY.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", YY[YY.ProjectionPosePitch = 30324] = "ProjectionPosePitch", YY[YY.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", YY[YY.Attachments = 423732329] = "Attachments", YY[YY.AttachedFile = 24999] = "AttachedFile", YY[YY.FileDescription = 18046] = "FileDescription", YY[YY.FileName = 18030] = "FileName", YY[YY.FileMediaType = 18016] = "FileMediaType", YY[YY.FileData = 18012] = "FileData", YY[YY.FileUID = 18094] = "FileUID", YY[YY.Chapters = 272869232] = "Chapters", YY[YY.Tags = 307544935] = "Tags", YY[YY.Tag = 29555] = "Tag", YY[YY.Targets = 25536] = "Targets", YY[YY.TargetTypeValue = 26826] = "TargetTypeValue", YY[YY.TargetType = 25546] = "TargetType", YY[YY.TagTrackUID = 25541] = "TagTrackUID", YY[YY.TagEditionUID = 25545] = "TagEditionUID", YY[YY.TagChapterUID = 25540] = "TagChapterUID", YY[YY.TagAttachmentUID = 25542] = "TagAttachmentUID", YY[YY.SimpleTag = 26568] = "SimpleTag", YY[YY.TagName = 17827] = "TagName", YY[YY.TagLanguage = 17530] = "TagLanguage", YY[YY.TagString = 17543] = "TagString", YY[YY.TagBinary = 17541] = "TagBinary", YY[YY.ContentEncodings = 28032] = "ContentEncodings", YY[YY.ContentEncoding = 25152] = "ContentEncoding", YY[YY.ContentEncodingOrder = 20529] = "ContentEncodingOrder", YY[YY.ContentEncodingScope = 20530] = "ContentEncodingScope", YY[YY.ContentCompression = 20532] = "ContentCompression", YY[YY.ContentCompAlgo = 16980] = "ContentCompAlgo", YY[YY.ContentCompSettings = 16981] = "ContentCompSettings", YY[YY.ContentEncryption = 20533] = "ContentEncryption"
    }(Db || (Db = {}));
    Db.EBML, Db.Segment, Db.SeekHead, Db.Info, Db.Cluster, Db.Tracks, Db.Cues, Db.Attachments, Db.Chapters, Db.Tags;
    const Gb = YY => YY < 256 ? 1 : YY < 65536 ? 2 : YY < 1 << 24 ? 3 : YY < 2 ** 32 ? 4 : YY < 2 ** 40 ? 5 : 6,
      Ab = YY => YY < 256n ? 1 : YY < 65536n ? 2 : YY < 1n << 24n ? 3 : YY < 1n << 32n ? 4 : YY < 1n << 40n ? 5 : YY < 1n << 48n ? 6 : YY < 1n << 56n ? 7 : 8,
      Lb = YY => YY >= -64 && YY < 64 ? 1 : YY >= -8192 && YY < 8192 ? 2 : YY >= -1048576 && YY < 1 << 20 ? 3 : YY >= -(1 << 27) && YY < 1 << 27 ? 4 : YY >= -(2 ** 34) && YY < 2 ** 34 ? 5 : 6;
    class mb {
      constructor(YY) {
        this.writer = YY, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(YY) {
        this.helperView.setUint8(0, YY), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(YY) {
        this.helperView.setFloat32(0, YY, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(YY) {
        this.helperView.setFloat64(0, YY, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gb(YY),
          bY = 0;
        switch (QY) {
          case 6:
            this.helperView.setUint8(bY++, YY / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(bY++, YY / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(bY++, YY >> 24);
          case 3:
            this.helperView.setUint8(bY++, YY >> 16);
          case 2:
            this.helperView.setUint8(bY++, YY >> 8);
          case 1:
            this.helperView.setUint8(bY++, YY);
            break;
          default:
            throw new Error("Bad unsigned int size " + QY)
        }
        this.writer.write(this.helper.subarray(0, bY))
      }
      writeUnsignedBigInt(YY) {
        let QY = 0;
        for (let bY = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ab(YY)) - 1; bY >= 0; bY--) this.helperView.setUint8(QY++, Number(YY >> BigInt(8 * bY) & 0xffn));
        this.writer.write(this.helper.subarray(0, QY))
      }
      writeSignedInt(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lb(YY);
        YY < 0 && (YY += 2 ** (8 * QY)), this.writeUnsignedInt(YY, QY)
      }
      writeVarInt(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (YY => {
            if (YY < 127) return 1;
            if (YY < 16383) return 2;
            if (YY < 2097151) return 3;
            if (YY < 268435455) return 4;
            if (YY < 2 ** 35 - 1) return 5;
            if (YY < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + YY)
          })(YY),
          bY = 0;
        switch (QY) {
          case 1:
            this.helperView.setUint8(bY++, 128 | YY);
            break;
          case 2:
            this.helperView.setUint8(bY++, 64 | YY >> 8), this.helperView.setUint8(bY++, YY);
            break;
          case 3:
            this.helperView.setUint8(bY++, 32 | YY >> 16), this.helperView.setUint8(bY++, YY >> 8), this.helperView.setUint8(bY++, YY);
            break;
          case 4:
            this.helperView.setUint8(bY++, 16 | YY >> 24), this.helperView.setUint8(bY++, YY >> 16), this.helperView.setUint8(bY++, YY >> 8), this.helperView.setUint8(bY++, YY);
            break;
          case 5:
            this.helperView.setUint8(bY++, 8 | YY / 2 ** 32 & 7), this.helperView.setUint8(bY++, YY >> 24), this.helperView.setUint8(bY++, YY >> 16), this.helperView.setUint8(bY++, YY >> 8), this.helperView.setUint8(bY++, YY);
            break;
          case 6:
            this.helperView.setUint8(bY++, 4 | YY / 2 ** 40 & 3), this.helperView.setUint8(bY++, YY / 2 ** 32 | 0), this.helperView.setUint8(bY++, YY >> 24), this.helperView.setUint8(bY++, YY >> 16), this.helperView.setUint8(bY++, YY >> 8), this.helperView.setUint8(bY++, YY);
            break;
          default:
            throw new Error("Bad EBML varint size " + QY)
        }
        this.writer.write(this.helper.subarray(0, bY))
      }
      writeAsciiString(YY) {
        this.writer.write(new Uint8Array(YY.split("").map((YY => YY.charCodeAt(0)))))
      }
      writeEBML(YY) {
        if (null !== YY)
          if (YY instanceof Uint8Array) this.writer.write(YY);
          else if (Array.isArray(YY))
          for (const QY of YY) this.writeEBML(QY);
        else if (this.offsets.set(YY, this.writer.getPos()), this.writeUnsignedInt(YY.id), Array.isArray(YY.data)) {
          const QY = this.writer.getPos(),
            bY = -1 === YY.size ? 1 : YY.size ?? 4; - 1 === YY.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + bY);
          const lY = this.writer.getPos();
          if (this.dataOffsets.set(YY, lY), this.writeEBML(YY.data), -1 !== YY.size) {
            const YY = this.writer.getPos() - lY,
              HY = this.writer.getPos();
            this.writer.seek(QY), this.writeVarInt(YY, bY), this.writer.seek(HY)
          }
        } else if ("number" === typeof YY.data) {
          const QY = YY.size ?? Gb(YY.data);
          this.writeVarInt(QY), this.writeUnsignedInt(YY.data, QY)
        } else if ("bigint" === typeof YY.data) {
          const QY = YY.size ?? Ab(YY.data);
          this.writeVarInt(QY), this.writeUnsignedBigInt(YY.data, QY)
        } else if ("string" === typeof YY.data) this.writeVarInt(YY.data.length), this.writeAsciiString(YY.data);
        else if (YY.data instanceof Uint8Array) this.writeVarInt(YY.data.byteLength, YY.size), this.writer.write(YY.data);
        else if (YY.data instanceof Fb) this.writeVarInt(4), this.writeFloat32(YY.data.value);
        else if (YY.data instanceof xb) this.writeVarInt(8), this.writeFloat64(YY.data.value);
        else if (YY.data instanceof Kb) {
          const QY = YY.size ?? Lb(YY.data.value);
          this.writeVarInt(QY), this.writeSignedInt(YY.data.value, QY)
        } else if (YY.data instanceof eb) {
          const QY = BY.Tc.encode(YY.data.value);
          this.writeVarInt(QY.length), this.writer.write(QY)
        } else(0, BY.H)(YY.data)
      }
    }
    const Pb = {
      avc: "V_MPEG4/ISO/AVC",
      hevc: "V_MPEGH/ISO/HEVC",
      vp8: "V_VP8",
      vp9: "V_VP9",
      av1: "V_AV1",
      prores: "V_PRORES",
      aac: "A_AAC",
      mp3: "A_MPEG/L3",
      opus: "A_OPUS",
      vorbis: "A_VORBIS",
      flac: "A_FLAC",
      ac3: "A_AC3",
      eac3: "A_EAC3",
      dts: "A_DTS",
      "pcm-u8": "A_PCM/INT/LIT",
      "pcm-s16": "A_PCM/INT/LIT",
      "pcm-s16be": "A_PCM/INT/BIG",
      "pcm-s24": "A_PCM/INT/LIT",
      "pcm-s24be": "A_PCM/INT/BIG",
      "pcm-s32": "A_PCM/INT/LIT",
      "pcm-s32be": "A_PCM/INT/BIG",
      "pcm-f32": "A_PCM/FLOAT/IEEE",
      "pcm-f64": "A_PCM/FLOAT/IEEE",
      webvtt: "S_TEXT/WEBVTT"
    };
    const rb = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class jb extends oY {
      constructor(YY, QY) {
        super(YY), this.trackDatas = [], this.allTracksKnown = (0, BY.uc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = QY
      }
      async start() {
        const YY = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new mb(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const QY of this.output.tracks) QY.isVideoTrack() && QY.metadata.decoderConfig ? this.getVideoTrackData(QY, QY.metadata.primingPacket ?? null, {
          decoderConfig: QY.metadata.decoderConfig
        }) : QY.isAudioTrack() && QY.metadata.decoderConfig && this.getAudioTrackData(QY, QY.metadata.primingPacket ?? null, {
          decoderConfig: QY.metadata.decoderConfig
        });
        YY()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const YY = {
          id: Db.EBML,
          data: [{
            id: Db.EBMLVersion,
            data: 1
          }, {
            id: Db.EBMLReadVersion,
            data: 1
          }, {
            id: Db.EBMLMaxIDLength,
            data: 4
          }, {
            id: Db.EBMLMaxSizeLength,
            data: 8
          }, {
            id: Db.DocType,
            data: this.format instanceof Eb ? "webm" : "matroska"
          }, {
            id: Db.DocTypeVersion,
            data: 4
          }, {
            id: Db.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(YY), this.format._options.onEbmlHeader) {
          const {
            data: YY,
            start: QY
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(YY, QY)
        }
      }
      maybeCreateSeekHead(YY) {
        if (this.format._options.appendOnly) return;
        const QY = new Uint8Array([28, 83, 187, 107]),
          bY = new Uint8Array([21, 73, 169, 102]),
          lY = new Uint8Array([22, 84, 174, 107]),
          HY = new Uint8Array([25, 65, 164, 105]),
          vY = new Uint8Array([18, 84, 195, 103]),
          qY = {
            id: Db.SeekHead,
            data: [{
              id: Db.Seek,
              data: [{
                id: Db.SeekID,
                data: bY
              }, {
                id: Db.SeekPosition,
                size: 5,
                data: YY ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: Db.Seek,
              data: [{
                id: Db.SeekID,
                data: lY
              }, {
                id: Db.SeekPosition,
                size: 5,
                data: YY ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: Db.Seek,
              data: [{
                id: Db.SeekID,
                data: HY
              }, {
                id: Db.SeekPosition,
                size: 5,
                data: YY ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: Db.Seek,
              data: [{
                id: Db.SeekID,
                data: vY
              }, {
                id: Db.SeekPosition,
                size: 5,
                data: YY ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: Db.Seek,
              data: [{
                id: Db.SeekID,
                data: QY
              }, {
                id: Db.SeekPosition,
                size: 5,
                data: YY ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = qY
      }
      createSegmentInfo() {
        const YY = {
          id: Db.Duration,
          data: new xb(0)
        };
        this.segmentDuration = YY;
        const QY = {
          id: Db.Info,
          data: [{
            id: Db.TimestampScale,
            data: 1e6
          }, {
            id: Db.MuxingApp,
            data: eY.d
          }, {
            id: Db.WritingApp,
            data: eY.d
          }, this.format._options.appendOnly ? null : YY]
        };
        this.segmentInfo = QY
      }
      createTracks() {
        const YY = {
          id: Db.Tracks,
          data: []
        };
        this.tracksElement = YY;
        for (const QY of this.trackDatas) {
          let bY = Pb[QY.track.source._codec];
          (0, BY.L)(bY), "audio" === QY.type && "dts" === QY.track.source._codec && ("dtse" === QY.info.decoderConfig.codec ? bY = "A_DTS/EXPRESS" : "dtsl" === QY.info.decoderConfig.codec && (bY = "A_DTS/LOSSLESS"));
          let lY = 0;
          if ("audio" === QY.type && "opus" === QY.track.source._codec) {
            lY = 8e7;
            const YY = QY.info.decoderConfig.description;
            if (YY) {
              const QY = (0, BY.Zc)(YY),
                bY = (0, FY.qb)(QY);
              lY = Math.round(bY.preSkip / HY.h * 1e9)
            }
          }
          YY.data.push({
            id: Db.TrackEntry,
            data: [{
              id: Db.TrackNumber,
              data: QY.track.id
            }, {
              id: Db.TrackUID,
              data: QY.track.id
            }, {
              id: Db.TrackType,
              data: rb[QY.type]
            }, !1 === QY.track.metadata.disposition?.default ? {
              id: Db.FlagDefault,
              data: 0
            } : null, QY.track.metadata.disposition?.forced ? {
              id: Db.FlagForced,
              data: 1
            } : null, QY.track.metadata.disposition?.hearingImpaired ? {
              id: Db.FlagHearingImpaired,
              data: 1
            } : null, QY.track.metadata.disposition?.visuallyImpaired ? {
              id: Db.FlagVisualImpaired,
              data: 1
            } : null, QY.track.metadata.disposition?.original ? {
              id: Db.FlagOriginal,
              data: 1
            } : null, QY.track.metadata.disposition?.commentary ? {
              id: Db.FlagCommentary,
              data: 1
            } : null, {
              id: Db.FlagLacing,
              data: 0
            }, {
              id: Db.Language,
              data: QY.track.metadata.languageCode ?? BY.z
            }, {
              id: Db.CodecID,
              data: bY
            }, QY.codecPrivate ? {
              id: Db.CodecPrivate,
              data: (0, BY.Zc)(QY.codecPrivate)
            } : null, lY > 0 ? {
              id: Db.SeekPreRoll,
              data: lY
            } : null, void 0 !== QY.track.metadata.name ? {
              id: Db.Name,
              data: new eb(QY.track.metadata.name)
            } : null, "video" === QY.type ? this.videoSpecificTrackInfo(QY) : null, "audio" === QY.type ? this.audioSpecificTrackInfo(QY) : null, "subtitle" === QY.type ? this.subtitleSpecificTrackInfo(QY) : null]
          })
        }
      }
      videoSpecificTrackInfo(YY) {
        const {
          frameRate: QY,
          transformationMatrix: bY
        } = YY.track.metadata, lY = [QY ? {
          id: Db.DefaultDuration,
          data: 1e9 / QY
        } : null];
        let HY, vY, qY;
        if (bY) {
          HY = (0, BY.ib)(bY);
          const YY = (0, BY.lc)((0, BY.Cc)(-HY), bY);
          vY = Math.sign(YY[0]), qY = Math.sign(YY[4]), -1 === qY && (qY = 1, vY = -vY, HY = (0, BY.oc)(HY + 180))
        } else HY = YY.track.metadata.rotation ?? 0, vY = YY.track.metadata.flip ? -1 : 1, qY = 1;
        const VY = HY ? (0, BY.oc)(-1 === vY ? HY : -HY) : 0,
          yY = Math.round(Math.acos(vY) * BY.n),
          pY = Math.round(Math.acos(qY) * BY.n),
          ZY = !!YY.info.aspectRatio && YY.info.aspectRatio.num * YY.info.height !== YY.info.aspectRatio.den * YY.info.width,
          fY = YY.info.decoderConfig.colorSpace,
          CY = {
            id: Db.Video,
            data: [{
              id: Db.PixelWidth,
              data: YY.info.width
            }, {
              id: Db.PixelHeight,
              data: YY.info.height
            }, ZY ? {
              id: Db.DisplayWidth,
              data: YY.info.aspectRatio.num
            } : null, ZY ? {
              id: Db.DisplayHeight,
              data: YY.info.aspectRatio.den
            } : null, ZY ? {
              id: Db.DisplayUnit,
              data: 3
            } : null, YY.info.alphaMode ? {
              id: Db.AlphaMode,
              data: 1
            } : null, (0, BY.$)(fY) ? null : {
              id: Db.Colour,
              data: [{
                id: Db.MatrixCoefficients,
                data: null != fY?.matrix ? BY.m[fY.matrix] : 2
              }, {
                id: Db.TransferCharacteristics,
                data: null != fY?.transfer ? BY.u[fY.transfer] : 2
              }, {
                id: Db.Primaries,
                data: null != fY?.primaries ? BY.f[fY.primaries] : 2
              }, {
                id: Db.Range,
                data: null != fY?.fullRange ? fY.fullRange ? 2 : 1 : 0
              }]
            }, VY || yY || pY ? {
              id: Db.Projection,
              data: [{
                id: Db.ProjectionType,
                data: 0
              }, yY ? {
                id: Db.ProjectionPoseYaw,
                data: new Fb(yY)
              } : null, pY ? {
                id: Db.ProjectionPosePitch,
                data: new Fb(pY)
              } : null, VY ? {
                id: Db.ProjectionPoseRoll,
                data: new Fb((VY + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return lY.push(CY), lY
      }
      audioSpecificTrackInfo(YY) {
        const QY = HY.l.includes(YY.track.source._codec) ? (0, HY.Q)(YY.track.source._codec) : null;
        return [{
          id: Db.Audio,
          data: [{
            id: Db.SamplingFrequency,
            data: new Fb(YY.info.sampleRate)
          }, {
            id: Db.Channels,
            data: YY.info.numberOfChannels
          }, QY ? {
            id: Db.BitDepth,
            data: 8 * QY.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(YY) {
        return []
      }
      maybeCreateTags() {
        const YY = [],
          QY = (QY, bY) => {
            YY.push({
              id: Db.SimpleTag,
              data: [{
                id: Db.TagName,
                data: new eb(QY)
              }, "string" === typeof bY ? {
                id: Db.TagString,
                data: new eb(bY)
              } : {
                id: Db.TagBinary,
                data: bY
              }]
            })
          },
          bY = this.output._metadataTags,
          lY = new Set;
        for (const {
            key: HY,
            value: vY
          }
          of(0, BY.$b)(bY)) switch (HY) {
          case "title":
            QY("TITLE", vY), lY.add("TITLE");
            break;
          case "description":
            QY("DESCRIPTION", vY), lY.add("DESCRIPTION");
            break;
          case "artist":
            QY("ARTIST", vY), lY.add("ARTIST");
            break;
          case "album":
            QY("ALBUM", vY), lY.add("ALBUM");
            break;
          case "albumArtist":
            QY("ALBUM_ARTIST", vY), lY.add("ALBUM_ARTIST");
            break;
          case "genre":
            QY("GENRE", vY), lY.add("GENRE");
            break;
          case "beatsPerMinute":
            QY("BPM", vY.toString()), lY.add("BPM");
            break;
          case "comment":
            QY("COMMENT", vY), lY.add("COMMENT");
            break;
          case "lyrics":
            QY("LYRICS", vY), lY.add("LYRICS");
            break;
          case "date":
            QY("DATE", vY.toISOString().slice(0, 10)), lY.add("DATE");
            break;
          case "trackNumber":
            QY("PART_NUMBER", void 0 !== bY.tracksTotal ? `${vY}/${bY.tracksTotal}` : vY.toString()), lY.add("PART_NUMBER");
            break;
          case "discNumber":
            QY("DISC", void 0 !== bY.discsTotal ? `${vY}/${bY.discsTotal}` : vY.toString()), lY.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, BY.H)(HY)
        }
        if (bY.raw)
          for (const HY in bY.raw) {
            const YY = bY.raw[HY];
            null == YY || lY.has(HY) || ("string" === typeof YY || YY instanceof Uint8Array) && QY(HY, YY)
          }
        0 !== YY.length && (this.tagsElement = {
          id: Db.Tags,
          data: [{
            id: Db.Tag,
            data: [{
              id: Db.Targets,
              data: [{
                id: Db.TargetTypeValue,
                data: 50
              }, {
                id: Db.TargetType,
                data: "MOVIE"
              }]
            }, ...YY]
          }]
        })
      }
      maybeCreateAttachments() {
        const YY = this.output._metadataTags,
          QY = [],
          bY = new Set,
          lY = YY.images ?? [];
        for (const HY of lY) {
          let YY, lY = HY.name;
          if (void 0 === lY) {
            lY = ("coverFront" === HY.kind ? "cover" : "coverBack" === HY.kind ? "back" : "image") + ((0, BY.ub)(HY.mimeType) ?? "")
          }
          for (;;) {
            YY = 0n;
            for (let QY = 0; QY < 8; QY++) YY <<= 8n, YY |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== YY && !bY.has(YY)) break
          }
          bY.add(YY), QY.push({
            id: Db.AttachedFile,
            data: [void 0 !== HY.description ? {
              id: Db.FileDescription,
              data: new eb(HY.description)
            } : null, {
              id: Db.FileName,
              data: new eb(lY)
            }, {
              id: Db.FileMediaType,
              data: HY.mimeType
            }, {
              id: Db.FileData,
              data: HY.data
            }, {
              id: Db.FileUID,
              data: YY
            }]
          })
        }
        for (const [HY, vY] of Object.entries(YY.raw ?? {})) {
          if (!(vY instanceof CY.e)) continue;
          /^\d+$/.test(HY) && (lY.find((YY => YY.mimeType === vY.mimeType && (0, BY.$c)(YY.data, vY.data))) || QY.push({
            id: Db.AttachedFile,
            data: [void 0 !== vY.description ? {
              id: Db.FileDescription,
              data: new eb(vY.description)
            } : null, {
              id: Db.FileName,
              data: new eb(vY.name ?? "")
            }, {
              id: Db.FileMediaType,
              data: vY.mimeType ?? ""
            }, {
              id: Db.FileData,
              data: vY.data
            }, {
              id: Db.FileUID,
              data: BigInt(HY)
            }]
          }))
        }
        0 !== QY.length && (this.attachmentsElement = {
          id: Db.Attachments,
          data: QY
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const YY = {
          id: Db.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = YY, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(YY), this.format._options.onSegmentHeader) {
          const {
            data: YY,
            start: QY
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(YY, QY)
        }
      }
      createCues() {
        this.cues = {
          id: Db.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, BY.L)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const YY of this.output.tracks)
          if (!YY.source._closed && !this.trackDatas.some((QY => QY.track === YY))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const YY = this.trackDatas.map((YY => {
          if ("video" === YY.type) return YY.info.decoderConfig.codec;
          if ("audio" === YY.type) return YY.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [YY.track.source._codec]
        }));
        return (YY => {
          let QY = (YY.hasVideo ? "video/" : YY.hasAudio ? "audio/" : "application/") + (YY.isWebM ? "webm" : "x-matroska");
          YY.codecStrings.length > 0 && (QY += `; codecs="${[...new Set(YY.codecStrings.filter(Boolean))].join(", ")}"`);
          return QY
        })({
          isWebM: this.format instanceof Eb,
          hasVideo: this.trackDatas.some((YY => "video" === YY.type)),
          hasAudio: this.trackDatas.some((YY => "audio" === YY.type)),
          codecStrings: YY
        })
      }
      getVideoTrackData(YY, QY, bY) {
        const lY = this.trackDatas.find((QY => QY.track === YY));
        if (lY) return lY;
        (0, HY.Y)(bY, YY.source._codec), (0, BY.L)(bY), (0, BY.L)(bY.decoderConfig), (0, BY.L)(void 0 !== bY.decoderConfig.codedWidth), (0, BY.L)(void 0 !== bY.decoderConfig.codedHeight);
        const vY = bY.decoderConfig.displayAspectWidth,
          qY = bY.decoderConfig.displayAspectHeight,
          VY = void 0 === vY || void 0 === qY ? null : (0, BY.Qc)({
            num: vY,
            den: qY
          }),
          yY = {
            track: YY,
            type: "video",
            info: {
              width: bY.decoderConfig.codedWidth,
              height: bY.decoderConfig.codedHeight,
              aspectRatio: VY,
              decoderConfig: bY.decoderConfig,
              alphaMode: YY.metadata.canBeTransparent || (QY ? !!QY.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: bY.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === YY.source._codec ? yY.codecPrivate = new Uint8Array((0, HY.H)(yY.info.decoderConfig.codec)) : "av1" === YY.source._codec ? yY.codecPrivate = new Uint8Array((0, HY.D)(yY.info.decoderConfig.codec)) : "prores" === YY.source._codec && (yY.codecPrivate = BY.Tc.encode(bY.decoderConfig.codec)), this.trackDatas.push(yY), this.trackDatas.sort(((YY, QY) => YY.track.id - QY.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), yY
      }
      getAudioTrackData(YY, QY, bY) {
        const vY = this.trackDatas.find((QY => QY.track === YY));
        if (vY) return vY;
        (0, HY.T)(bY, YY.source._codec), (0, BY.L)(bY), (0, BY.L)(bY.decoderConfig);
        const qY = {
          ...bY.decoderConfig
        };
        let yY = !1;
        if ("aac" === YY.source._codec && !qY.description) {
          if (!QY) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const YY = yb(VY.tempFromBytes(QY.data));
          if (!YY) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const bY = lY.c[YY.samplingFrequencyIndex],
            HY = lY.b[YY.channelConfiguration];
          if (void 0 === bY || void 0 === HY) throw new Error("Invalid ADTS frame header.");
          qY.description = (0, lY.d)({
            objectType: YY.objectType,
            outputSampleRate: bY,
            outputNumberOfChannels: HY
          }), yY = !0
        }
        const pY = {
          track: YY,
          type: "audio",
          info: {
            numberOfChannels: bY.decoderConfig.numberOfChannels,
            sampleRate: bY.decoderConfig.sampleRate,
            decoderConfig: qY,
            requiresAdtsStripping: yY
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: qY.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(pY), this.trackDatas.sort(((YY, QY) => YY.track.id - QY.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), pY
      }
      getSubtitleTrackData(YY, QY) {
        const bY = this.trackDatas.find((QY => QY.track === YY));
        if (bY) return bY;
        (0, HY.U)(QY), (0, BY.L)(QY), (0, BY.L)(QY.config);
        const lY = {
          track: YY,
          type: "subtitle",
          info: {
            config: QY.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: BY.Tc.encode(QY.config.description),
          closed: !1
        };
        return this.trackDatas.push(lY), this.trackDatas.sort(((YY, QY) => YY.track.id - QY.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), lY
      }
      async addEncodedVideoPacket(YY, QY, bY) {
        const lY = await this.mutex.acquire();
        try {
          const lY = this.getVideoTrackData(YY, QY, bY);
          lY.info.alphaMode ??= !!QY.sideData.alpha;
          let HY = QY.data;
          if ("prores" === YY.source._codec) {
            if (HY.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            HY = HY.subarray(8)
          }
          const vY = "key" === QY.type;
          this.validateTimestamp(lY.track, QY.timestamp, vY);
          let qY = QY.timestamp,
            VY = QY.duration;
          void 0 !== YY.metadata.frameRate && (qY = (0, BY.Ec)(qY, YY.metadata.frameRate), VY = (0, BY.Ec)(VY, YY.metadata.frameRate));
          const yY = lY.info.alphaMode ? QY.sideData.alpha ?? null : null,
            pY = this.createInternalChunk(HY, qY, VY, QY.type, yY);
          "vp9" === YY.source._codec && this.fixVP9ColorSpace(lY, pY), lY.chunkQueue.push(pY), await this.interleaveChunks()
        } finally {
          lY()
        }
      }
      async addEncodedAudioPacket(YY, QY, bY) {
        const lY = await this.mutex.acquire();
        try {
          const lY = this.getAudioTrackData(YY, QY, bY);
          let HY = QY.data;
          if (lY.info.requiresAdtsStripping) {
            const YY = yb(VY.tempFromBytes(HY));
            if (!YY) throw new Error("Expected ADTS frame, didn't get one.");
            const QY = null === YY.crcCheck ? 7 : 9;
            HY = HY.subarray(QY)
          }
          const vY = "key" === QY.type;
          this.validateTimestamp(lY.track, QY.timestamp, vY);
          const qY = this.createInternalChunk(HY, QY.timestamp, QY.duration, QY.type);
          lY.chunkQueue.push(qY), await this.interleaveChunks()
        } finally {
          lY()
        }
      }
      async addSubtitleCue(YY, QY, bY) {
        const lY = await this.mutex.acquire();
        try {
          const lY = this.getSubtitleTrackData(YY, bY);
          this.validateTimestamp(lY.track, QY.timestamp, !0);
          let HY = QY.text;
          const vY = Math.round(1e3 * QY.timestamp);
          KY.f.lastIndex = 0, HY = HY.replace(KY.f, (YY => {
            const QY = (0, KY.j)(YY.slice(1, -1)) - vY;
            return `<${(0,KY.d)(QY)}>`
          }));
          const qY = BY.Tc.encode(HY),
            VY = `${QY.settings??""}\n${QY.identifier??""}\n${QY.notes??""}`,
            yY = this.createInternalChunk(qY, QY.timestamp, QY.duration, "key", VY.trim() ? BY.Tc.encode(VY) : null);
          lY.chunkQueue.push(yY), await this.interleaveChunks()
        } finally {
          lY()
        }
      }
      async interleaveChunks() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (YY || this.allTracksAreKnown()) {
          YY: for (;;) {
            let QY = null,
              bY = 1 / 0;
            for (const HY of this.trackDatas) {
              if (!YY && 0 === HY.chunkQueue.length && !HY.closed) break YY;
              HY.chunkQueue.length > 0 && HY.chunkQueue[0].timestamp < bY && (QY = HY, bY = HY.chunkQueue[0].timestamp)
            }
            if (!QY) break;
            const lY = QY.chunkQueue.shift();
            this.writeBlock(QY, lY)
          }
          YY || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(YY, QY) {
        if ("key" !== QY.type) return;
        if (!YY.info.decoderConfig.colorSpace || !YY.info.decoderConfig.colorSpace.matrix) return;
        const bY = new xY.b(QY.data);
        bY.skipBits(2);
        const lY = bY.readBits(1),
          HY = (bY.readBits(1) << 1) + lY;
        3 === HY && bY.skipBits(1);
        if (bY.readBits(1)) return;
        if (0 !== bY.readBits(1)) return;
        bY.skipBits(2);
        if (4817730 !== bY.readBits(24)) return;
        HY >= 2 && bY.skipBits(1);
        const vY = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [YY.info.decoderConfig.colorSpace.matrix];
        (0, BY.hd)(QY.data, bY.pos, bY.pos + 3, vY)
      }
      createInternalChunk(YY, QY, bY, lY) {
        return {
          data: YY,
          type: lY,
          timestamp: QY,
          duration: bY,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(YY, QY) {
        this.segment || this.createSegment();
        const bY = Math.round(1e3 * QY.timestamp),
          lY = this.trackDatas.every((bY => {
            if (YY === bY) return "key" === QY.type;
            const lY = bY.chunkQueue[0];
            return lY ? "key" === lY.type : bY.closed
          }));
        let HY = !1;
        if (this.currentCluster) {
          (0, BY.L)(null !== this.currentClusterStartMsTimestamp), (0, BY.L)(null !== this.currentClusterMaxMsTimestamp);
          const YY = bY - this.currentClusterStartMsTimestamp;
          HY = lY && bY > this.currentClusterMaxMsTimestamp && YY >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || YY > 32767
        } else HY = !0;
        HY && this.createNewCluster(bY);
        const vY = bY - this.currentClusterStartMsTimestamp;
        if (vY < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const YY = this.format instanceof Eb ? "WebM" : "Matroska";
            qY.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${YY}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const VY = new Uint8Array(4),
          yY = new DataView(VY.buffer);
        yY.setUint8(0, 128 | YY.track.id), yY.setInt16(1, vY, !1);
        const pY = Math.round(1e3 * QY.duration);
        if (!!QY.additions || "subtitle" === YY.type) {
          const lY = {
            id: Db.BlockGroup,
            data: [{
              id: Db.Block,
              data: [VY, QY.data]
            }, "delta" === QY.type ? {
              id: Db.ReferenceBlock,
              data: new Kb(YY.lastWrittenMsTimestamp - bY)
            } : null, QY.additions ? {
              id: Db.BlockAdditions,
              data: [{
                id: Db.BlockMore,
                data: [{
                  id: Db.BlockAddID,
                  data: 1
                }, {
                  id: Db.BlockAdditional,
                  data: QY.additions
                }]
              }]
            } : null, pY > 0 ? {
              id: Db.BlockDuration,
              data: pY
            } : null]
          };
          this.ebmlWriter.writeEBML(lY)
        } else {
          yY.setUint8(3, Number("key" === QY.type) << 7);
          const YY = {
            id: Db.SimpleBlock,
            data: [VY, QY.data]
          };
          this.ebmlWriter.writeEBML(YY)
        }
        this.startTimestamp = Math.min(this.startTimestamp, bY), this.endTimestamp = Math.max(this.endTimestamp, bY + pY), YY.lastWrittenMsTimestamp = bY, this.trackDatasInCurrentCluster.has(YY) || this.trackDatasInCurrentCluster.set(YY, {
          firstMsTimestamp: bY
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, bY)
      }
      createNewCluster(YY) {
        YY = Math.max(0, YY), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: Db.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: Db.Timestamp,
            data: YY
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = YY, this.currentClusterMaxMsTimestamp = YY, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, BY.L)(this.currentCluster), !this.format._options.appendOnly) {
          const YY = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            QY = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(YY, 5), this.writer.seek(QY)
        }
        if (this.format._options.onCluster) {
          (0, BY.L)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: YY,
            start: QY
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(YY, QY, this.currentClusterStartMsTimestamp / 1e3)
        }
        const YY = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          QY = new Map;
        for (const [lY, {
            firstMsTimestamp: HY
          }] of this.trackDatasInCurrentCluster) QY.has(HY) || QY.set(HY, []), QY.get(HY).push(lY);
        const bY = [...QY.entries()].sort(((YY, QY) => YY[0] - QY[0]));
        for (const [lY, HY] of bY)(0, BY.L)(this.cues), this.cues.data.push({
          id: Db.CuePoint,
          data: [{
            id: Db.CueTime,
            data: Math.max(0, lY)
          }, ...HY.map((QY => ({
            id: Db.CueTrackPositions,
            data: [{
              id: Db.CueTrack,
              data: QY.track.id
            }, {
              id: Db.CueClusterPosition,
              data: YY
            }]
          })))]
        })
      }
      async onTrackClose(YY) {
        const QY = await this.mutex.acquire(),
          bY = this.trackDatas.find((QY => QY.track === YY));
        bY && (bY.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), QY()
      }
      async finalize() {
        const YY = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const QY of this.trackDatas) QY.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, BY.L)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const YY = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(YY, 6);
          const QY = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new xb(QY), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, BY.L)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        YY()
      }
    }
    const cb = new Uint32Array(256);
    for (let Ub = 0; Ub < 256; Ub++) {
      let YY = Ub << 24;
      for (let QY = 0; QY < 8; QY++) YY = 2147483648 & YY ? YY << 1 ^ 79764919 : YY << 1;
      cb[Ub] = YY >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const hb = new Uint32Array(256);
    for (let Ub = 0; Ub < 256; Ub++) {
      let YY = Ub << 24;
      for (let QY = 0; QY < 8; QY++) YY = 2147483648 & YY ? YY << 1 ^ 79764919 : YY << 1;
      hb[Ub] = YY >>> 0 & 4294967295
    }
    const wb = YY => {
        let QY = 4294967295;
        for (let bY = 0; bY < YY.length; bY++) {
          const lY = YY[bY];
          QY = (QY << 8 ^ hb[QY >>> 24 ^ lY]) >>> 0
        }
        return QY
      },
      db = new Uint8Array(16);
    {
      const YY = (0, BY.Yc)(db);
      db[0] = 0, YY.setUint16(1, 45069, !1), YY.setUint16(3, 1, !1), db[5] = 193, db[6] = 0, db[7] = 0, YY.setUint16(8, 1, !1), YY.setUint16(10, 61440, !1), YY.setUint32(12, wb(db.subarray(0, 12)), !1)
    }
    var gb;
    bY(42294);
    ! function(YY) {
      YY[YY.PCM = 1] = "PCM", YY[YY.IEEE_FLOAT = 3] = "IEEE_FLOAT", YY[YY.ALAW = 6] = "ALAW", YY[YY.MULAW = 7] = "MULAW", YY[YY.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(gb || (gb = {}));
    bY(42299), bY(42305), bY(42206);
    class zb {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((YY => HY.q.includes(YY)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((YY => HY.b.includes(YY)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((YY => HY.o.includes(YY)))
      }
      _codecUnsupportedHint(YY) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class ib extends zb {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!YY || "object" !== typeof YY) throw new TypeError("options must be an object.");
        if (void 0 !== YY.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(YY.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== YY.minimumFragmentDuration && (!(0, BY.Qb)(YY.minimumFragmentDuration) || YY.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== YY.onFtyp && "function" !== typeof YY.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== YY.onMoov && "function" !== typeof YY.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== YY.onMdat && "function" !== typeof YY.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== YY.onMoof && "function" !== typeof YY.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== YY.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(YY.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = YY
      }
      getSupportedTrackCounts() {
        const YY = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: YY
          },
          audio: {
            min: 0,
            max: YY
          },
          subtitle: {
            min: 0,
            max: YY
          },
          total: {
            min: 0,
            max: YY
          }
        }
      }
      get supportsVideoTransformationMetadata() {
        return !0
      }
      get supportsTimestampedMediaData() {
        return !0
      }
      get negativeTimestampSupport() {
        return "full"
      }
      _createMuxer(YY) {
        return new ob(YY, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class ub extends ib {
      constructor(YY) {
        super(YY)
      }
      get _name() {
        return "MP4"
      }
      get fileExtension() {
        return ".mp4"
      }
      get mimeType() {
        return "video/mp4"
      }
      getSupportedCodecs() {
        return [...HY.q, ...HY.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...HY.o]
      }
      _codecUnsupportedHint(YY) {
        return (new Wb).getSupportedCodecs().includes(YY) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class Ob extends ib {
      constructor(YY) {
        super(YY)
      }
      get _name() {
        return "CMAF"
      }
      get fileExtension() {
        return ".m4s"
      }
      get mimeType() {
        return "video/mp4"
      }
      getSupportedCodecs() {
        return [...HY.q, ...HY.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...HY.o]
      }
    }
    class Wb extends ib {
      constructor(YY) {
        super(YY)
      }
      get _name() {
        return "MOV"
      }
      get fileExtension() {
        return ".mov"
      }
      get mimeType() {
        return "video/quicktime"
      }
      getSupportedCodecs() {
        return [...HY.q, ...HY.b]
      }
      _codecUnsupportedHint(YY) {
        return (new ub).getSupportedCodecs().includes(YY) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class tb extends zb {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!YY || "object" !== typeof YY) throw new TypeError("options must be an object.");
        if (void 0 !== YY.appendOnly && "boolean" !== typeof YY.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== YY.minimumClusterDuration && (!(0, BY.Qb)(YY.minimumClusterDuration) || YY.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== YY.onEbmlHeader && "function" !== typeof YY.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== YY.onSegmentHeader && "function" !== typeof YY.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== YY.onCluster && "function" !== typeof YY.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = YY
      }
      _createMuxer(YY) {
        return new jb(YY, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const YY = 127;
        return {
          video: {
            min: 0,
            max: YY
          },
          audio: {
            min: 0,
            max: YY
          },
          subtitle: {
            min: 0,
            max: YY
          },
          total: {
            min: 0,
            max: YY
          }
        }
      }
      get fileExtension() {
        return ".mkv"
      }
      get mimeType() {
        return "video/x-matroska"
      }
      getSupportedCodecs() {
        return [...HY.q, ...HY.f, ...HY.l.filter((YY => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(YY))), ...HY.o]
      }
      get supportsVideoTransformationMetadata() {
        return !1
      }
      get supportsTimestampedMediaData() {
        return !0
      }
      get negativeTimestampSupport() {
        return "prefer-non-negative"
      }
    }
    class Eb extends tb {
      constructor(YY) {
        super(YY)
      }
      getSupportedCodecs() {
        return [...HY.q.filter((YY => ["vp8", "vp9", "av1"].includes(YY))), ...HY.b.filter((YY => ["opus", "vorbis"].includes(YY))), ...HY.o]
      }
      get _name() {
        return "WebM"
      }
      get fileExtension() {
        return ".webm"
      }
      get mimeType() {
        return "video/webm"
      }
      _codecUnsupportedHint(YY) {
        return (new tb).getSupportedCodecs().includes(YY) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42206: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => DY
    });
    var lY = bY(42211),
      HY = bY(42214),
      vY = bY(42220),
      qY = bY(42305),
      BY = bY(42284),
      VY = bY(42278),
      yY = bY(42259),
      pY = bY(42294),
      ZY = bY(42241);
    const fY = ["video", "audio", "subtitle"];
    class CY {
      constructor(YY, QY, bY, lY, HY) {
        this.id = YY, this.output = QY, this.type = bY, this.source = lY, this.metadata = HY
      }
      isVideoTrack() {
        return "video" === this.type
      }
      isAudioTrack() {
        return "audio" === this.type
      }
      isSubtitleTrack() {
        return "subtitle" === this.type
      }
      canBePairedWith(YY) {
        if (!(YY instanceof CY)) throw new TypeError("other must be an OutputTrack.");
        if (this === YY) return !1;
        const QY = (0, lY.Xc)(this.metadata.group),
          bY = (0, lY.Xc)(YY.metadata.group);
        for (const lY of QY) {
          if (this.type !== YY.type && bY.some((YY => lY === YY))) return !0;
          if (bY.some((YY => lY._pairedGroups.has(YY)))) return !0
        }
        return !1
      }
    }
    class oY extends CY {
      constructor(YY, QY, bY, lY) {
        super(YY, QY, "video", bY, lY)
      }
    }
    class FY extends CY {
      constructor(YY, QY, bY, lY) {
        super(YY, QY, "audio", bY, lY)
      }
    }
    class xY extends CY {
      constructor(YY, QY, bY, lY) {
        super(YY, QY, "subtitle", bY, lY)
      }
    }
    class KY {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(YY) {
        if (!(YY instanceof KY)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === YY) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(YY), YY._pairedGroups.add(this)
      }
    }
    const eY = YY => {
      if (!YY || "object" !== typeof YY) throw new TypeError("metadata must be an object.");
      if (void 0 !== YY.languageCode && !(0, lY.Gb)(YY.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== YY.name && "string" !== typeof YY.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== YY.disposition && (0, HY.n)(YY.disposition), void 0 !== YY.maximumPacketCount && (!Number.isInteger(YY.maximumPacketCount) || YY.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== YY.bitrate && (!Number.isFinite(YY.bitrate) || YY.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== YY.averageBitrate && (!Number.isFinite(YY.averageBitrate) || YY.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== YY.group && !(YY.group instanceof KY) && (!Array.isArray(YY.group) || YY.group.some((YY => !(YY instanceof KY))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class DY extends lY.i {
      get target() {
        const YY = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(YY);
        const QY = this._getRootTarget();
        if ((0, lY.Vb)(QY)) throw new TypeError(YY);
        return QY
      }
      constructor(YY) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new KY, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new lY.d, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !YY || "object" !== typeof YY) throw new TypeError("options must be an object.");
        if (!(YY.format instanceof vY.j)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(YY.target instanceof BY.g || YY.target instanceof BY.e)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (YY.target instanceof BY.g && this._rememberTarget(YY.target), void 0 !== YY.initTarget && !(YY.initTarget instanceof BY.g) && "function" !== typeof YY.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== YY.onFinalize && "function" !== typeof YY.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = YY.format, this.LZ = YY.target, this._onFinalize = YY.onFinalize ?? null, this._initTarget = YY.initTarget ?? null, this._initTarget instanceof BY.g && this._rememberTarget(this._initTarget), this._muxer = YY.format._createMuxer(this)
      }
      _getTargetValidated(YY) {
        (0, lY.L)(this.LZ instanceof BY.e);
        const QY = this.LZ.getTarget(YY),
          bY = YY => {
            if (!(YY instanceof BY.g)) throw new TypeError("getTarget must return a Target.");
            return YY
          };
        return (0, lY.Vb)(QY) ? QY.then(bY) : bY(QY)
      }
      async _getTarget(YY) {
        (0, lY.L)(this.LZ instanceof BY.e);
        const QY = await this._getTargetValidated(YY);
        return this._emit("target", {
          target: QY,
          request: YY,
          isRoot: YY.isRoot
        }), "canceled" === this.state ? await QY._close() : this._rememberTarget(QY), QY
      }
      _rememberTarget(YY) {
        this._unfinalizedTargets.add(YY), YY.on("finalized", (() => this._unfinalizedTargets.delete(YY)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, lY.L)(null !== this._initTarget), this._initTarget instanceof BY.g) return this._initTarget;
        const YY = await this._initTarget();
        return "canceled" === this.state ? await YY._close() : this._rememberTarget(YY), YY
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.LZ instanceof BY.g) return this._emit("target", {
          target: this.LZ,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.LZ, this.LZ;
        const YY = {
            path: this.LZ.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          QY = this._getTargetValidated(YY),
          bY = QY => ("canceled" === this.state ? QY._close() : this._rememberTarget(QY), this._emit("target", {
            target: QY,
            request: YY,
            isRoot: !0
          }), this._rootTarget = QY, QY);
        return (0, lY.Vb)(QY) ? this._rootTargetPromise = QY.then(bY) : bY(QY)
      }
      _getRootWriter(YY) {
        return this._rootWriterPromise ??= (async () => {
          const QY = await this._getRootTarget(),
            bY = new VY.c(QY, "boolean" === typeof YY ? YY : YY(QY));
          return bY.start(), bY
        })()
      }
      addVideoTrack(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(YY instanceof qY.n)) throw new TypeError("source must be a VideoSource.");
        if (eY(QY), void 0 !== QY.rotation && ![0, 90, 180, 270].includes(QY.rotation)) throw new TypeError(`Invalid video rotation: ${QY.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== QY.flip && "boolean" !== typeof QY.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== QY.transformationMatrix && (!Array.isArray(QY.transformationMatrix) || 9 !== QY.transformationMatrix.length || !QY.transformationMatrix.every((YY => Number.isFinite(YY))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== QY.frameRate && (!Number.isFinite(QY.frameRate) || QY.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${QY.frameRate}. Must be a positive number.`);
        if (void 0 !== QY.hasOnlyKeyPackets && "boolean" !== typeof QY.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== QY.canBeTransparent && "boolean" !== typeof QY.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== QY.decoderConfig && (0, ZY.Y)({
            decoderConfig: QY.decoderConfig
          }, YY._codec), void 0 !== QY.primingPacket) {
          if (!(QY.primingPacket instanceof pY.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === QY.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const bY = {
          ...QY
        };
        return bY.group ??= this.defaultTrackGroup, this._addTrack(new oY(this.tracks.length + 1, this, YY, bY))
      }
      addAudioTrack(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(YY instanceof qY.b)) throw new TypeError("source must be an AudioSource.");
        if (eY(QY), void 0 !== QY.decoderConfig && (0, ZY.T)({
            decoderConfig: QY.decoderConfig
          }, YY._codec), void 0 !== QY.primingPacket) {
          if (!(QY.primingPacket instanceof pY.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === QY.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const bY = {
          ...QY
        };
        return bY.group ??= this.defaultTrackGroup, this._addTrack(new FY(this.tracks.length + 1, this, YY, bY))
      }
      addSubtitleTrack(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(YY instanceof qY.m)) throw new TypeError("source must be a SubtitleSource.");
        eY(QY);
        const bY = {
          ...QY
        };
        return bY.group ??= this.defaultTrackGroup, this._addTrack(new xY(this.tracks.length + 1, this, YY, bY))
      }
      setMetadataTags(YY) {
        if ((0, HY.l)(YY), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = YY
      }
      _addTrack(YY) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (YY.source._connectedTrack) throw new Error("Source is already used for a track.");
        const QY = this.format.getSupportedTrackCounts(),
          bY = this.tracks.reduce(((QY, bY) => QY + (bY.type === YY.type ? 1 : 0)), 0),
          lY = QY[YY.type].max;
        if (bY === lY) throw new Error(0 === lY ? `${this.format._name} does not support ${YY.type} tracks.` : `${this.format._name} does not support more than ${lY} ${YY.type} track` + (1 === lY ? "" : "s") + ".");
        const HY = QY.total.max;
        if (this.tracks.length === HY) throw new Error(`${this.format._name} does not support more than ${HY} tracks` + (1 === HY ? "" : "s") + " in total.");
        if (YY.isVideoTrack()) {
          const QY = this.format.getSupportedVideoCodecs();
          if (0 === QY.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(YY.source._codec));
          if (!QY.includes(YY.source._codec)) throw new Error(`Codec '${YY.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${QY.map((YY=>`'${YY}'`)).join(", ")}.` + this.format._codecUnsupportedHint(YY.source._codec))
        } else if (YY.isAudioTrack()) {
          const QY = this.format.getSupportedAudioCodecs();
          if (0 === QY.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(YY.source._codec));
          if (!QY.includes(YY.source._codec)) throw new Error(`Codec '${YY.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${QY.map((YY=>`'${YY}'`)).join(", ")}.` + this.format._codecUnsupportedHint(YY.source._codec))
        } else if (YY.isSubtitleTrack()) {
          const QY = this.format.getSupportedSubtitleCodecs();
          if (0 === QY.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(YY.source._codec));
          if (!QY.includes(YY.source._codec)) throw new Error(`Codec '${YY.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${QY.map((YY=>`'${YY}'`)).join(", ")}.` + this.format._codecUnsupportedHint(YY.source._codec))
        }
        return this.tracks.push(YY), YY.source._connectedTrack = YY, YY
      }
      hasEnoughTracks() {
        const YY = this.format.getSupportedTrackCounts();
        for (const bY of fY) {
          if (this.tracks.reduce(((YY, QY) => YY + (QY.type === bY ? 1 : 0)), 0) < YY[bY].min) return !1
        }
        const QY = YY.total.min;
        return !(this.tracks.length < QY)
      }
      async start() {
        const YY = this.format.getSupportedTrackCounts();
        for (const bY of fY) {
          const QY = this.tracks.reduce(((YY, QY) => YY + (QY.type === bY ? 1 : 0)), 0),
            lY = YY[bY].min;
          if (QY < lY) throw new Error(lY === YY[bY].max ? `${this.format._name} requires exactly ${lY} ${bY} track${1===lY?"":"s"}.` : `${this.format._name} requires at least ${lY} ${bY} track${1===lY?"":"s"}.`)
        }
        const QY = YY.total.min;
        if (this.tracks.length < QY) throw new Error(QY === YY.total.max ? `${this.format._name} requires exactly ${QY} track` + (1 === QY ? "" : "s") + "." : `${this.format._name} requires at least ${QY} track` + (1 === QY ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (yY.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const YY = this._mutex.acquire();
          try {
            await this._muxer.start();
            const YY = this.tracks.map((YY => YY.source._start()));
            await Promise.all(YY)
          } finally {
            (await YY)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const YY = await this._mutex.acquire();
          try {
            const YY = this.tracks.map((YY => YY.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(YY), await Promise.all([...this._unfinalizedTargets].map((YY => YY._close()))), this._unfinalizedTargets.clear()
          } finally {
            YY()
          }
        })() : void("finalized" === this.state && yY.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (yY.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const YY = await this._mutex.acquire();
          try {
            const YY = this.tracks.map((YY => YY.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(YY), await this._muxer.finalize(), this._rootWriterPromise) {
              const YY = await this._rootWriterPromise;
              YY.finalized || (await YY.flush(), await YY.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (QY) {
            throw this.state = "canceled", QY
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((YY => YY._close().catch((() => {}))))), this._unfinalizedTargets.clear(), YY()
          }
        })()
      }
    }
  },
  42294: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      f: () => HY
    });
    var lY = bY(42211);
    const HY = new Uint8Array(0);
    class vY {
      constructor(YY, QY, bY, lY) {
        let vY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          qY = arguments.length > 5 ? arguments[5] : void 0,
          BY = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = YY, this.type = QY, this.timestamp = bY, this.duration = lY, this.sequenceNumber = vY, YY === HY && void 0 === qY) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === qY && (qY = YY.byteLength), !(YY instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== QY && "delta" !== QY) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(bY)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(lY) || lY < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(vY)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(qY) || qY < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== BY && ("object" !== typeof BY || !BY)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== BY?.alpha && !(BY.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== BY?.alphaByteLength && (!Number.isInteger(BY.alphaByteLength) || BY.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = qY, this.sideData = BY ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === HY
      }
      get microsecondTimestamp() {
        return Math.trunc(lY.q * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(lY.q * this.duration)
      }
      toEncodedVideoChunk() {
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.data,
          type: this.type,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration
        })
      }
      alphaToEncodedVideoChunk() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: YY,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration
        })
      }
      toEncodedAudioChunk() {
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");
        if ("undefined" === typeof EncodedAudioChunk) throw new Error("EncodedAudioChunk is not available in this environment.");
        return new EncodedAudioChunk({
          data: this.data,
          type: this.type,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration
        })
      }
      static fromEncodedChunk(YY, QY) {
        if (!(YY instanceof EncodedVideoChunk || YY instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const bY = new Uint8Array(YY.byteLength);
        return YY.copyTo(bY), new vY(bY, YY.type, YY.timestamp / 1e6, (YY.duration ?? 0) / 1e6, void 0, void 0, QY)
      }
      clone(YY) {
        if (void 0 !== YY && ("object" !== typeof YY || null === YY)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== YY?.data && !(YY.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== YY?.type && "key" !== YY.type && "delta" !== YY.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== YY?.timestamp && !Number.isFinite(YY.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== YY?.duration && !Number.isFinite(YY.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== YY?.sequenceNumber && !Number.isFinite(YY.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== YY?.sideData && ("object" !== typeof YY.sideData || null === YY.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new vY(YY?.data ?? this.data, YY?.type ?? this.type, YY?.timestamp ?? this.timestamp, YY?.duration ?? this.duration, YY?.sequenceNumber ?? this.sequenceNumber, this.byteLength, YY?.sideData ?? this.sideData)
      }
    }
  },
  42302: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => gY,
      e: () => CY,
      i: () => UY,
      l: () => tY,
      n: () => AY
    });
    var lY = bY(42211),
      HY = bY(42259),
      vY = function(YY, QY, bY) {
        if (null !== QY && void 0 !== QY) {
          if ("object" !== typeof QY && "function" !== typeof QY) throw new TypeError("Object expected.");
          var lY, HY;
          if (bY) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            lY = QY[Symbol.asyncDispose]
          }
          if (void 0 === lY) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            lY = QY[Symbol.dispose], bY && (HY = lY)
          }
          if ("function" !== typeof lY) throw new TypeError("Object not disposable.");
          HY && (lY = function() {
            try {
              HY.call(this)
            } catch (YY) {
              return Promise.reject(YY)
            }
          }), YY.stack.push({
            value: QY,
            dispose: lY,
            async: bY
          })
        } else bY && YY.stack.push({
          async: !0
        });
        return QY
      },
      qY = function(YY) {
        return function(QY) {
          function bY(bY) {
            QY.error = QY.hasError ? new YY(bY, QY.error, "An error was suppressed during disposal.") : bY, QY.hasError = !0
          }
          var lY, HY = 0;
          return function YY() {
            for (; lY = QY.stack.pop();) try {
              if (!lY.async && 1 === HY) return HY = 0, QY.stack.push(lY), Promise.resolve().then(YY);
              if (lY.dispose) {
                var vY = lY.dispose.call(lY.value);
                if (lY.async) return HY |= 2, Promise.resolve(vY).then(YY, (function(QY) {
                  return bY(QY), YY()
                }))
              } else HY |= 1
            } catch (qY) {
              bY(qY)
            }
            if (1 === HY) return QY.hasError ? Promise.reject(QY.error) : Promise.resolve();
            if (QY.hasError) throw QY.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(YY, QY, bY) {
        var lY = new Error(bY);
        return lY.name = "SuppressedError", lY.error = YY, lY.suppressed = QY, lY
      });
    (0, lY.pc)();
    let BY = -1 / 0,
      VY = -1 / 0,
      yY = null;
    "undefined" !== typeof FinalizationRegistry && (yY = new FinalizationRegistry((YY => {
      const QY = performance.now();
      "video" === YY.type ? (QY - BY >= 1e3 && (HY.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), BY = QY), "undefined" !== typeof VideoFrame && YY.data instanceof VideoFrame && YY.data.close()) : (QY - VY >= 1e3 && (HY.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), VY = QY), "undefined" !== typeof AudioData && YY.data instanceof AudioData && YY.data.close())
    })));
    class pY {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const ZY = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      fY = new Set(ZY);
    class CY {
      get codedWidth() {
        return this.visibleRect.width
      }
      get codedHeight() {
        return this.visibleRect.height
      }
      get displayWidth() {
        return this.rotation % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight
      }
      get displayHeight() {
        return this.rotation % 180 === 0 ? this.squarePixelHeight : this.squarePixelWidth
      }
      get microsecondTimestamp() {
        return Math.trunc(lY.q * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(lY.q * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(YY, QY) {
        if (this._closed = !1, YY instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && YY instanceof SharedArrayBuffer || ArrayBuffer.isView(YY)) {
          if (!QY || "object" !== typeof QY) throw new TypeError("init must be an object.");
          if (void 0 === QY.format || !fY.has(QY.format)) throw new TypeError("init.format must be one of: " + ZY.join(", "));
          if (!Number.isInteger(QY.codedWidth) || QY.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(QY.codedHeight) || QY.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== QY.rotation && ![0, 90, 180, 270].includes(QY.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== QY.flip && "boolean" !== typeof QY.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(QY.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== QY.duration && (!Number.isFinite(QY.duration) || QY.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== QY.layout) {
            if (!Array.isArray(QY.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const YY of QY.layout) {
              if (!YY || "object" !== typeof YY || Array.isArray(YY)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(YY.offset) || YY.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(YY.stride) || YY.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== QY.visibleRect && (0, lY.cd)(QY.visibleRect, "init.visibleRect"), void 0 !== QY.displayWidth && (!Number.isInteger(QY.displayWidth) || QY.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== QY.displayHeight && (!Number.isInteger(QY.displayHeight) || QY.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== QY.displayWidth !== (void 0 !== QY.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = QY.format, this.rotation = QY.rotation ?? 0, this.flip = QY.flip ?? !1, this.timestamp = QY.timestamp, this.duration = QY.duration ?? 0;
          const bY = QY.layout ?? mY(QY.format, QY.codedWidth, QY.codedHeight);
          let HY = QY.colorSpace ?? null;
          null === HY && (HY = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
            primaries: "bt709",
            transfer: "iec61966-2-1",
            matrix: "rgb",
            fullRange: !0
          } : {
            primaries: "bt709",
            transfer: "bt709",
            matrix: "bt709",
            fullRange: !1
          }), this.visibleRect = {
            left: QY.visibleRect?.left ?? 0,
            top: QY.visibleRect?.top ?? 0,
            width: QY.visibleRect?.width ?? QY.codedWidth,
            height: QY.visibleRect?.height ?? QY.codedHeight
          }, void 0 !== QY.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? QY.displayWidth : QY.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? QY.displayHeight : QY.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = QY._doNotCopy ? (0, lY.Zc)(YY) : (0, lY.Zc)(YY).slice(), this._layout = bY, this.colorSpace = new eY(HY)
        } else if ("undefined" !== typeof VideoFrame && YY instanceof VideoFrame) {
          if (void 0 !== QY?.rotation && ![0, 90, 180, 270].includes(QY.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== QY?.flip && "boolean" !== typeof QY.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== QY?.timestamp && !Number.isFinite(QY?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== QY?.duration && (!Number.isFinite(QY.duration) || QY.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== QY?.visibleRect && (0, lY.cd)(QY.visibleRect, "init.visibleRect"), this._data = YY, this._layout = null, this.format = YY.format, this.visibleRect = {
            left: YY.visibleRect?.x ?? 0,
            top: YY.visibleRect?.y ?? 0,
            width: YY.visibleRect?.width ?? YY.codedWidth,
            height: YY.visibleRect?.height ?? YY.codedHeight
          }, this.rotation = QY?.rotation ?? 0, this.flip = QY?.flip ?? !1, this.squarePixelWidth = YY.displayWidth, this.squarePixelHeight = YY.displayHeight, this.timestamp = QY?.timestamp ?? YY.timestamp / 1e6, this.duration = QY?.duration ?? (YY.duration ?? 0) / 1e6, this.colorSpace = new eY(YY.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && YY instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && YY instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && YY instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && YY instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && YY instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && YY instanceof OffscreenCanvas) {
          if (!QY || "object" !== typeof QY) throw new TypeError("init must be an object.");
          if (void 0 !== QY.rotation && ![0, 90, 180, 270].includes(QY.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== QY.flip && "boolean" !== typeof QY.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(QY.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== QY.duration && (!Number.isFinite(QY.duration) || QY.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== QY.visibleRect && (0, lY.cd)(QY.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new CY(new VideoFrame(YY, {
            timestamp: Math.trunc(QY.timestamp * lY.q),
            duration: Math.trunc((QY.duration ?? 0) * lY.q) || void 0,
            visibleRect: QY.visibleRect && {
              x: QY.visibleRect.left,
              y: QY.visibleRect.top,
              width: QY.visibleRect.width,
              height: QY.visibleRect.height
            }
          }), QY);
          let bY = 0,
            HY = 0;
          if ("naturalWidth" in YY ? (bY = YY.naturalWidth, HY = YY.naturalHeight) : "videoWidth" in YY ? (bY = YY.videoWidth, HY = YY.videoHeight) : "width" in YY && (bY = Number(YY.width), HY = Number(YY.height)), !bY || !HY) throw new TypeError("Could not determine dimensions.");
          const vY = QY.visibleRect ?? {
              left: 0,
              top: 0,
              width: bY,
              height: HY
            },
            qY = new OffscreenCanvas(vY.width, vY.height),
            BY = qY.getContext("2d", {
              alpha: (0, lY.Fb)(),
              willReadFrequently: !0
            });
          if (!BY) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          BY.drawImage(YY, -vY.left, -vY.top), this._data = qY, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: vY.width,
            height: vY.height
          }, this.squarePixelWidth = vY.width, this.squarePixelHeight = vY.height, this.rotation = QY.rotation ?? 0, this.flip = QY.flip ?? !1, this.timestamp = QY.timestamp, this.duration = QY.duration ?? 0, this.colorSpace = new eY({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(YY instanceof pY)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!QY || "object" !== typeof QY) throw new TypeError("init must be an object.");
          if (void 0 !== QY.rotation && ![0, 90, 180, 270].includes(QY.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== QY.flip && "boolean" !== typeof QY.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(QY.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== QY.duration && (!Number.isFinite(QY.duration) || QY.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = YY, YY._referenceCount++, this.format = YY.getFormat(), null !== this.format && !ZY.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: YY.getCodedWidth(),
              height: YY.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = YY.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = YY.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = QY.rotation ?? 0, this.flip = QY.flip ?? !1, this.timestamp = QY.timestamp, this.duration = QY.duration ?? 0, this.colorSpace = YY.getColorSpace()
        }
        this.encodeOptions = QY?.encodeOptions ?? {}, this.pixelAspectRatio = (0, lY.Qc)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), yY?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, lY.L)(null !== this._data), this._data instanceof pY ? new CY(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : DY(this._data) ? new CY(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, lY.L)(this._layout), new CY(this._data, {
          format: this.format,
          layout: this._layout,
          codedWidth: this.codedWidth,
          codedHeight: this.codedHeight,
          timestamp: this.timestamp,
          duration: this.duration,
          colorSpace: this.colorSpace,
          rotation: this.rotation,
          flip: this.flip,
          visibleRect: this.visibleRect,
          displayWidth: this.displayWidth,
          displayHeight: this.displayHeight,
          encodeOptions: this.encodeOptions,
          _doNotCopy: !0
        })) : new CY(this._data, {
          format: this.format,
          codedWidth: this.codedWidth,
          codedHeight: this.codedHeight,
          timestamp: this.timestamp,
          duration: this.duration,
          colorSpace: this.colorSpace,
          rotation: this.rotation,
          flip: this.flip,
          visibleRect: this.visibleRect,
          displayWidth: this.displayWidth,
          displayHeight: this.displayHeight,
          encodeOptions: this.encodeOptions
        })
      }
      close() {
        this._closed || (yY?.unregister(this), this._data instanceof pY ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : DY(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (LY(YY), this._closed) throw new Error("VideoSample is closed.");
        if (null == (YY.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (DY(this._data)) return this._data.allocationSize(YY);
        return rY(this, YY).allocationSize
      }
      async copyTo(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, lY.xb)(YY)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (LY(QY), this._closed) throw new Error("VideoSample is closed.");
        if (null == (QY.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, lY.L)(null !== this._data), DY(this._data)) return this._data.copyTo(YY, QY);
        if (QY.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(QY.format)) {
          if (!(this._data instanceof pY)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const bY = this.toVideoFrame(),
              lY = await bY.copyTo(YY, QY);
            return bY.close(), lY
          } {
            const bY = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const lY = vY(bY, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, QY.colorSpace ?? "srgb"), !1);
              if (!(lY instanceof CY)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(lY.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${lY.format}' instead.`);
              return await lY.copyTo(YY, QY)
            } catch (fY) {
              bY.error = fY, bY.hasError = !0
            } finally {
              qY(bY)
            }
          }
        }
        const bY = rY(this, QY);
        (0, lY.L)(this.format);
        const HY = (0, lY.Zc)(YY);
        if (HY.byteLength < bY.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${bY.allocationSize}, Available: ${HY.byteLength}`);
        const BY = PY(this.format);
        let VY;
        if (this._data instanceof pY) {
          let YY = this._data.getDataPlanes();
          if ((0, lY.Vb)(YY) && (YY = await YY), !Array.isArray(YY) || YY.some((YY => !(YY.data instanceof Uint8Array) || !Number.isInteger(YY.stride) || YY.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          VY = YY
        } else if (this._data instanceof Uint8Array)(0, lY.L)(this._layout), (0, lY.L)(this._layout.length === BY.length), VY = this._layout.map(((YY, QY) => {
          const bY = Math.ceil(this.codedHeight / BY[QY].heightDivisor);
          return {
            data: this._data.subarray(YY.offset, YY.offset + YY.stride * bY),
            stride: YY.stride
          }
        }));
        else {
          const YY = this._data.getContext("2d");
          (0, lY.L)(YY);
          const QY = YY.getImageData(0, 0, this.codedWidth, this.codedHeight);
          VY = [{
            data: (0, lY.Zc)(QY.data),
            stride: 4 * this.codedWidth
          }]
        }
        const yY = [],
          ZY = BY.length;
        for (let lY = 0; lY < ZY; lY++) {
          const YY = bY.computedLayouts[lY],
            QY = VY[lY].stride,
            vY = VY[lY].data;
          let qY = YY.sourceTop * QY;
          qY += YY.sourceLeftBytes;
          let BY = YY.destinationOffset;
          const pY = YY.sourceWidthBytes,
            ZY = {
              offset: BY,
              stride: YY.destinationStride
            };
          for (let bY = 0; bY < YY.sourceHeight; bY++) {
            if (qY + pY > vY.byteLength) throw new Error("Source buffer OOB read.");
            if (BY + pY > HY.byteLength) throw new Error("Destination buffer OOB write.");
            const bY = vY.subarray(qY, qY + pY);
            HY.set(bY, BY), qY += QY, BY += YY.destinationStride
          }
          yY.push(ZY)
        }
        if (void 0 !== QY.format) {
          const YY = this.format.startsWith("RGB") !== QY.format.startsWith("RGB"),
            lY = this.format.includes("X") && QY.format.includes("A");
          if (YY || lY)
            for (let QY = 0; QY < bY.allocationSize; QY += 4) {
              if (YY) {
                const YY = HY[QY],
                  bY = HY[QY + 2];
                HY[QY] = bY, HY[QY + 2] = YY
              }
              lY && (HY[QY + 3] = 255)
            }
        }
        return yY
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, lY.L)(null !== this._data), this._data instanceof pY) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const YY = this._data.getDataPlanes();
          if ((0, lY.Vb)(YY)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const QY = YY.reduce(((YY, QY) => YY + QY.data.byteLength), 0),
            bY = new Uint8Array(QY);
          let HY = 0;
          const vY = [];
          for (const lY of YY) bY.set(lY.data, HY), vY.push(HY), HY += lY.data.byteLength;
          return new VideoFrame(bY, {
            format: this.format,
            layout: YY.map(((YY, QY) => ({
              offset: vY[QY],
              stride: YY.stride
            }))),
            codedWidth: this.codedWidth,
            codedHeight: this.codedHeight,
            timestamp: this.microsecondTimestamp,
            duration: this.microsecondDuration,
            colorSpace: this.colorSpace,
            visibleRect: this.visibleRect,
            displayWidth: this.squarePixelWidth,
            displayHeight: this.squarePixelHeight
          })
        }
        return DY(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, lY.L)(this._layout), new VideoFrame(this._data, {
          format: this.format,
          codedWidth: this.codedWidth,
          codedHeight: this.codedHeight,
          layout: this._layout,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0,
          colorSpace: this.colorSpace,
          visibleRect: this.visibleRect,
          displayWidth: this.squarePixelWidth,
          displayHeight: this.squarePixelHeight
        })) : new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        })
      }
      draw(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
        let yY = 0,
          pY = 0,
          ZY = this.displayWidth,
          fY = this.displayHeight,
          CY = 0,
          oY = 0,
          FY = this.displayWidth,
          xY = this.displayHeight;
        if (void 0 !== vY ? (yY = QY, pY = bY, ZY = lY, fY = HY, CY = vY, oY = qY, void 0 !== BY ? (FY = BY, xY = VY) : (FY = ZY, xY = fY)) : (CY = QY, oY = bY, void 0 !== lY && (FY = lY, xY = HY)), !("undefined" !== typeof CanvasRenderingContext2D && YY instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && YY instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(yY)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(pY)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(ZY) || ZY < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(fY) || fY < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(CY)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(oY)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(FY) || FY < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(xY) || xY < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: yY,
          sy: pY,
          sWidth: ZY,
          sHeight: fY
        } = this._unmapSourceRegion(yY, pY, ZY, fY, this.rotation, this.flip));
        const KY = this.toCanvasImageSource();
        YY.save();
        const eY = CY + FY / 2,
          DY = oY + xY / 2;
        YY.translate(eY, DY), this.flip && YY.scale(-1, 1), YY.rotate(this.rotation * Math.PI / 180);
        const GY = this.rotation % 180 === 0 ? 1 : FY / xY;
        YY.scale(1 / GY, GY), YY.drawImage(KY, yY, pY, ZY, fY, -FY / 2, -xY / 2, FY, xY), YY.restore()
      }
      drawWithFit(YY, QY) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && YY instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && YY instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!QY || "object" !== typeof QY) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(QY.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== QY.rotation && ![0, 90, 180, 270].includes(QY.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== QY.flip && "boolean" !== typeof QY.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== QY.crop && AY(QY.crop, "options.");
        const bY = YY.canvas.width,
          lY = YY.canvas.height,
          HY = QY.rotation ?? this.rotation,
          vY = QY.flip ?? this.flip,
          [qY, BY] = HY % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let VY, yY, pY, ZY, fY = QY.crop;
        fY && (fY = GY(fY, qY, BY));
        const {
          sx: CY,
          sy: oY,
          sWidth: FY,
          sHeight: xY
        } = this._unmapSourceRegion(QY.crop?.left ?? 0, QY.crop?.top ?? 0, QY.crop?.width ?? qY, QY.crop?.height ?? BY, HY, vY);
        if ("fill" === QY.fit) VY = 0, yY = 0, pY = bY, ZY = lY;
        else {
          const [YY, HY] = QY.crop ? [QY.crop.width, QY.crop.height] : [qY, BY], vY = "contain" === QY.fit ? Math.min(bY / YY, lY / HY) : Math.max(bY / YY, lY / HY);
          pY = YY * vY, ZY = HY * vY, VY = (bY - pY) / 2, yY = (lY - ZY) / 2
        }
        YY.save();
        const KY = HY % 180 === 0 ? 1 : pY / ZY;
        YY.translate(bY / 2, lY / 2), vY && YY.scale(-1, 1), YY.rotate(HY * Math.PI / 180), YY.scale(1 / KY, KY), YY.translate(-bY / 2, -lY / 2), YY.drawImage(this.toCanvasImageSource(), CY, oY, FY, xY, VY, yY, pY, ZY), YY.restore()
      }
      _unmapSourceRegion(YY, QY, bY, lY, HY, vY) {
        if (vY) {
          YY = (HY % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - YY - bY
        }
        return 90 === HY ? [YY, QY, bY, lY] = [QY, this.squarePixelHeight - YY - bY, lY, bY] : 180 === HY ? [YY, QY] = [this.squarePixelWidth - YY - bY, this.squarePixelHeight - QY - lY] : 270 === HY && ([YY, QY, bY, lY] = [this.squarePixelWidth - QY - lY, YY, lY, bY]), {
          sx: YY,
          sy: QY,
          sWidth: bY,
          sHeight: lY
        }
      }
      _drawWithFitAndMipmapping(YY, QY, bY) {
        const lY = YY.width,
          HY = YY.height,
          [vY, qY] = bY.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          BY = bY.crop ? bY.crop.width : vY,
          VY = bY.crop ? bY.crop.height : qY;
        let yY = 0;
        2 * lY < BY && 2 * HY < VY && (yY = Math.floor(Math.log2(Math.min(BY / lY, VY / HY))));
        const pY = lY * 2 ** yY,
          ZY = HY * 2 ** yY,
          {
            canvas: fY,
            context: CY,
            isNew: oY
          } = yY > 0 ? KY(pY, ZY) : {
            canvas: YY,
            context: QY,
            isNew: bY.targetIsFresh
          };
        CY.imageSmoothingQuality = "high", bY.fillBlack ? (CY.fillStyle = "black", CY.fillRect(0, 0, pY, ZY)) : oY || CY.clearRect(0, 0, pY, ZY), this.drawWithFit(CY, {
          fit: bY.fit,
          rotation: bY.rotation,
          flip: bY.flip,
          crop: bY.crop
        }), CY.globalCompositeOperation = "copy";
        for (let FY = yY; FY > 1; FY--) {
          const YY = lY * 2 ** FY,
            QY = HY * 2 ** FY;
          CY.drawImage(fY, 0, 0, YY, QY, 0, 0, YY / 2, QY / 2)
        }
        CY.globalCompositeOperation = "source-over", yY > 0 && (QY.imageSmoothingQuality = "high", QY.globalCompositeOperation = "copy", QY.drawImage(fY, 0, 0, 2 * lY, 2 * HY, 0, 0, lY, HY), QY.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, lY.L)(null !== this._data), this._data instanceof pY || this._data instanceof Uint8Array) {
          const YY = this.toVideoFrame();
          return queueMicrotask((() => YY.close())), YY
        }
        return this._data
      }
      async transform(YY) {
        if (!YY || "object" !== typeof YY) throw new TypeError("options must be an object.");
        if (void 0 !== YY.width && (!Number.isInteger(YY.width) || YY.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== YY.height && (!Number.isInteger(YY.height) || YY.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== YY.roundDimensionsTo && (!Number.isInteger(YY.roundDimensionsTo) || YY.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== YY.fit && !["fill", "contain", "cover"].includes(YY.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== YY.width && void 0 !== YY.height && void 0 === YY.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== YY.rotate && ![0, 90, 180, 270].includes(YY.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== YY.flip && "boolean" !== typeof YY.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== YY.crop && AY(YY.crop, "options."), void 0 !== YY.alpha && !["keep", "discard"].includes(YY.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: QY,
          flip: bY
        } = (0, lY.db)(this.rotation, this.flip, YY.rotate ?? 0, YY.flip ?? !1), [HY, vY] = QY % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let qY = YY.crop;
        qY && (qY = GY(qY, HY, vY));
        const BY = qY ? qY.width : HY,
          VY = qY ? qY.height : vY,
          yY = BY / VY;
        let pY, ZY;
        void 0 !== YY.width && void 0 === YY.height ? (pY = YY.width, ZY = pY / yY) : void 0 === YY.width && void 0 !== YY.height ? (ZY = YY.height, pY = ZY * yY) : void 0 !== YY.width && void 0 !== YY.height ? (pY = YY.width, ZY = YY.height) : (pY = BY, ZY = VY), pY = (0, lY.Hc)(pY, YY.roundDimensionsTo ?? 1), ZY = (0, lY.Hc)(ZY, YY.roundDimensionsTo ?? 1);
        const fY = {
          width: pY,
          height: ZY,
          fit: YY.fit ?? "fill",
          rotation: QY,
          flip: bY,
          crop: qY ?? {
            left: 0,
            top: 0,
            width: HY,
            height: vY
          },
          alpha: YY.alpha ?? "keep"
        };
        for (const CY of oY) {
          let YY = CY(this, fY);
          if ((0, lY.Vb)(YY) && (YY = await YY), null !== YY) return YY
        }
        const {
          canvas: FY,
          context: xY,
          isNew: eY
        } = KY(fY.width, fY.height);
        return this._drawWithFitAndMipmapping(FY, xY, {
          fit: fY.fit,
          rotation: fY.rotation,
          flip: fY.flip,
          crop: fY.crop,
          targetIsFresh: eY,
          fillBlack: "discard" === fY.alpha
        }), new CY(FY, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(YY) {
        if (![0, 90, 180, 270].includes(YY)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = YY
      }
      setFlip(YY) {
        if ("boolean" !== typeof YY) throw new TypeError("newFlip must be a boolean.");
        this.flip = YY
      }
      setTimestamp(YY) {
        if (!Number.isFinite(YY)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = YY
      }
      setDuration(YY) {
        if (!Number.isFinite(YY) || YY < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = YY
      }
      setEncodeOptions(YY) {
        if (!YY || "object" !== typeof YY) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = YY
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const oY = [],
      FY = [];
    let xY = 0;
    const KY = (YY, QY) => {
      for (const lY of FY)
        if (lY.canvas.width === YY && lY.canvas.height === QY) return lY.age = xY++, {
          canvas: lY.canvas,
          context: lY.context,
          isNew: !1
        };
      let bY;
      if ("undefined" !== typeof OffscreenCanvas) bY = new OffscreenCanvas(YY, QY);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        bY = document.createElement("canvas"), bY.width = YY, bY.height = QY
      }
      const HY = bY.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!HY) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return FY.length >= 3 && FY.splice((0, lY.D)(FY, (YY => YY.age)), 1), FY.push({
        canvas: bY,
        context: HY,
        age: xY++
      }), {
        canvas: bY,
        context: HY,
        isNew: !0
      }
    };
    class eY {
      constructor(YY) {
        if (void 0 !== YY) {
          if (!YY || "object" !== typeof YY) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const QY = Object.keys(lY.f);
          if (null != YY.primaries && !QY.includes(YY.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${QY.join(", ")}.`);
          const bY = Object.keys(lY.u);
          if (null != YY.transfer && !bY.includes(YY.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${bY.join(", ")}.`);
          const HY = Object.keys(lY.m);
          if (null != YY.matrix && !HY.includes(YY.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${HY.join(", ")}.`);
          if (null != YY.fullRange && "boolean" !== typeof YY.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = YY?.primaries ?? null, this.transfer = YY?.transfer ?? null, this.matrix = YY?.matrix ?? null, this.fullRange = YY?.fullRange ?? null
      }
      toJSON() {
        return {
          primaries: this.primaries,
          transfer: this.transfer,
          matrix: this.matrix,
          fullRange: this.fullRange
        }
      }
    }
    const DY = YY => "undefined" !== typeof VideoFrame && YY instanceof VideoFrame,
      GY = (YY, QY, bY) => {
        const HY = Math.min(YY.left, QY),
          vY = Math.min(YY.top, bY),
          qY = Math.min(YY.width, QY - HY),
          BY = Math.min(YY.height, bY - vY);
        return (0, lY.L)(qY >= 0), (0, lY.L)(BY >= 0), {
          left: HY,
          top: vY,
          width: qY,
          height: BY
        }
      },
      AY = (YY, QY) => {
        if (!YY || "object" !== typeof YY) throw new TypeError(QY + "crop, when provided, must be an object.");
        if (!Number.isInteger(YY.left) || YY.left < 0) throw new TypeError(QY + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(YY.top) || YY.top < 0) throw new TypeError(QY + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(YY.width) || YY.width < 0) throw new TypeError(QY + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(YY.height) || YY.height < 0) throw new TypeError(QY + "crop.height must be a non-negative integer.")
      },
      LY = YY => {
        if (!YY || "object" !== typeof YY) throw new TypeError("options must be an object.");
        if (void 0 !== YY.colorSpace && !["display-p3", "srgb"].includes(YY.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== YY.format && "string" !== typeof YY.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== YY.layout) {
          if (!Array.isArray(YY.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const QY of YY.layout) {
            if (!QY || "object" !== typeof QY) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(QY.offset) || QY.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(QY.stride) || QY.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== YY.rect) {
          if (!YY.rect || "object" !== typeof YY.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== YY.rect.x && (!Number.isInteger(YY.rect.x) || YY.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== YY.rect.y && (!Number.isInteger(YY.rect.y) || YY.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== YY.rect.width && (!Number.isInteger(YY.rect.width) || YY.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== YY.rect.height && (!Number.isInteger(YY.rect.height) || YY.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      mY = (YY, QY, bY) => {
        const lY = PY(YY),
          HY = [];
        let vY = 0;
        for (const qY of lY) {
          const YY = Math.ceil(QY / qY.widthDivisor),
            lY = Math.ceil(bY / qY.heightDivisor),
            BY = YY * qY.sampleBytes,
            VY = BY * lY;
          HY.push({
            offset: vY,
            stride: BY
          }), vY += VY
        }
        return HY
      },
      PY = YY => {
        const QY = (YY, QY, bY, lY, HY) => {
          const vY = [{
            sampleBytes: YY,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: QY,
            widthDivisor: bY,
            heightDivisor: lY
          }, {
            sampleBytes: QY,
            widthDivisor: bY,
            heightDivisor: lY
          }];
          return HY && vY.push({
            sampleBytes: YY,
            widthDivisor: 1,
            heightDivisor: 1
          }), vY
        };
        switch (YY) {
          case "I420":
            return QY(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return QY(2, 2, 2, 2, !1);
          case "I420A":
            return QY(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return QY(2, 2, 2, 2, !0);
          case "I422":
            return QY(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return QY(2, 2, 2, 1, !1);
          case "I422A":
            return QY(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return QY(2, 2, 2, 1, !0);
          case "I444":
            return QY(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return QY(2, 2, 1, 1, !1);
          case "I444A":
            return QY(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return QY(2, 2, 1, 1, !0);
          case "NV12":
            return [{
              sampleBytes: 1,
              widthDivisor: 1,
              heightDivisor: 1
            }, {
              sampleBytes: 2,
              widthDivisor: 2,
              heightDivisor: 2
            }];
          case "RGBA":
          case "RGBX":
          case "BGRA":
          case "BGRX":
            return [{
              sampleBytes: 4,
              widthDivisor: 1,
              heightDivisor: 1
            }];
          default:
            (0, lY.H)(YY), (0, lY.L)(!1)
        }
      },
      rY = (YY, QY) => {
        const bY = {
            left: 0,
            top: 0,
            width: YY.codedWidth,
            height: YY.codedHeight
          },
          lY = QY.rect,
          HY = jY(bY, lY, YY.codedWidth, YY.codedHeight, YY.format),
          vY = QY.layout;
        let qY;
        if (QY.format && QY.format !== YY.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(QY.format)) throw new Error("NotSupportedError: Invalid destination format.");
          qY = QY.format
        } else qY = YY.format;
        return hY(HY, qY, vY)
      },
      jY = (YY, QY, bY, lY, HY) => {
        const vY = {
          ...YY
        };
        if (void 0 !== QY) {
          if (0 === QY.width || 0 === QY.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((QY.x || 0) + (QY.width || 0) > bY) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((QY.y || 0) + (QY.height || 0) > lY) throw new TypeError("visibleRect exceeds codedHeight.");
          vY.x = QY.x || 0, vY.y = QY.y || 0, vY.width = QY.width || 0, vY.height = QY.height || 0
        }
        if (!cY(HY, vY)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return vY
      },
      cY = (YY, QY) => {
        if (null === YY) return !0;
        const bY = PY(YY);
        for (let lY = 0; lY < bY.length; lY++) {
          const YY = bY[lY],
            HY = YY.widthDivisor,
            vY = YY.heightDivisor;
          if ((QY.x || 0) % HY !== 0) return !1;
          if ((QY.y || 0) % vY !== 0) return !1
        }
        return !0
      },
      hY = (YY, QY, bY) => {
        const lY = PY(QY),
          HY = lY.length;
        if (void 0 !== bY && bY.length !== HY) throw new TypeError(`Layout must have ${HY} planes.`);
        let vY = 0;
        const qY = [],
          BY = [];
        for (let VY = 0; VY < HY; VY++) {
          const QY = lY[VY],
            HY = QY.sampleBytes,
            yY = QY.widthDivisor,
            pY = QY.heightDivisor,
            ZY = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (ZY.sourceTop = Math.ceil(Math.trunc(YY.y || 0) / pY), ZY.sourceHeight = Math.ceil(Math.trunc(YY.height || 0) / pY), ZY.sourceLeftBytes = Math.floor(Math.trunc(YY.x || 0) / yY) * HY, ZY.sourceWidthBytes = Math.floor(Math.trunc(YY.width || 0) / yY) * HY, void 0 !== bY) {
            const YY = bY[VY];
            if (YY.stride < ZY.sourceWidthBytes) throw new TypeError(`Stride for plane ${VY} is too small.`);
            ZY.destinationOffset = YY.offset, ZY.destinationStride = YY.stride
          } else ZY.destinationOffset = vY, ZY.destinationStride = ZY.sourceWidthBytes;
          const fY = ZY.destinationStride * ZY.sourceHeight + ZY.destinationOffset;
          if (fY > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          BY.push(fY), vY = Math.max(vY, fY);
          for (let YY = 0; YY < VY; YY++) {
            const QY = qY[YY];
            if (!(BY[VY] <= QY.destinationOffset || BY[YY] <= ZY.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          qY.push(ZY)
        }
        return {
          allocationSize: vY,
          computedLayouts: qY
        }
      },
      wY = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class dY {
      constructor() {
        this._referenceCount = 0
      }
    }
    class gY {
      get microsecondTimestamp() {
        return Math.trunc(lY.q * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(lY.q * this.duration)
      }
      constructor(YY) {
        if (this._closed = !1, WY(YY)) {
          if (null === YY.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = YY, this.format = YY.format, this.sampleRate = YY.sampleRate, this.numberOfFrames = YY.numberOfFrames, this.numberOfChannels = YY.numberOfChannels, this.timestamp = YY.timestamp / 1e6, this.duration = YY.numberOfFrames / YY.sampleRate
        } else if (YY instanceof dY) {
          if (this._data = YY, YY._referenceCount++, this.format = YY.getFormat(), !wY.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = YY.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = YY.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = YY.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = YY.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!YY || "object" !== typeof YY) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!wY.has(YY.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(YY.sampleRate) || YY.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(YY.numberOfChannels) || 0 === YY.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(YY?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const QY = YY.data.byteLength / (zY(YY.format) * YY.numberOfChannels);
          if (!Number.isInteger(QY)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let bY;
          if (this.format = YY.format, this.sampleRate = YY.sampleRate, this.numberOfFrames = QY, this.numberOfChannels = YY.numberOfChannels, this.timestamp = YY.timestamp, this.duration = QY / YY.sampleRate, YY.data instanceof ArrayBuffer) bY = new Uint8Array(YY.data);
          else {
            if (!ArrayBuffer.isView(YY.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            bY = new Uint8Array(YY.data.buffer, YY.data.byteOffset, YY.data.byteLength)
          }
          const lY = this.numberOfFrames * this.numberOfChannels * zY(this.format);
          if (bY.byteLength < lY) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = bY
        }
        yY?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(YY) {
        if (!YY || "object" !== typeof YY) throw new TypeError("options must be an object.");
        if (!Number.isInteger(YY.planeIndex) || YY.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== YY.format && !wY.has(YY.format)) throw new TypeError("Invalid format.");
        if (void 0 !== YY.frameOffset && (!Number.isInteger(YY.frameOffset) || YY.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== YY.frameCount && (!Number.isInteger(YY.frameCount) || YY.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const QY = YY.format ?? this.format,
          bY = YY.frameOffset ?? 0;
        if (bY >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const lY = void 0 !== YY.frameCount ? YY.frameCount : this.numberOfFrames - bY;
        if (lY > this.numberOfFrames - bY) throw new RangeError("frameCount out of range");
        const HY = zY(QY),
          vY = iY(QY);
        if (vY && YY.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!vY && 0 !== YY.planeIndex) throw new RangeError("planeIndex out of range");
        return (vY ? lY : lY * this.numberOfChannels) * HY
      }
      copyTo(YY, QY) {
        if (!(0, lY.xb)(YY)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!QY || "object" !== typeof QY) throw new TypeError("options must be an object.");
        if (!Number.isInteger(QY.planeIndex) || QY.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== QY.format && !wY.has(QY.format)) throw new TypeError("Invalid format.");
        if (void 0 !== QY.frameOffset && (!Number.isInteger(QY.frameOffset) || QY.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== QY.frameCount && (!Number.isInteger(QY.frameCount) || QY.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: bY,
          frameCount: HY,
          frameOffset: vY
        } = QY;
        let {
          planeIndex: qY
        } = QY, BY = this.format;
        const VY = bY ?? this.format;
        if (!VY) throw new Error("Destination format not determined");
        const yY = this.numberOfFrames,
          pY = this.numberOfChannels,
          ZY = vY ?? 0;
        if (ZY >= yY) throw new RangeError("frameOffset out of range");
        const fY = void 0 !== HY ? HY : yY - ZY;
        if (fY > yY - ZY) throw new RangeError("frameCount out of range");
        const CY = zY(VY),
          oY = iY(VY);
        if (oY && qY >= pY) throw new RangeError("planeIndex out of range");
        if (!oY && 0 !== qY) throw new RangeError("planeIndex out of range");
        const FY = (oY ? fY : fY * pY) * CY;
        if (YY.byteLength < FY) throw new RangeError("Destination buffer is too small");
        const xY = (0, lY.Yc)(YY),
          KY = OY(VY);
        if (WY(this._data)) {
          if ((0, lY.Zb)() && pY > 2 && VY !== BY) return void EY(this._data, xY, BY, VY, pY, qY, ZY, fY);
          try {
            return void this._data.copyTo(YY, {
              planeIndex: qY,
              frameOffset: ZY,
              frameCount: fY,
              format: VY
            })
          } catch (mY) {
            if ("f32-planar" === VY) throw mY;
            BY = "f32-planar"
          }
        }
        const eY = uY(BY),
          DY = zY(BY),
          GY = iY(BY);
        let AY;
        if (this._data instanceof dY) {
          const YY = YY => {
            const QY = this._data.getDataPlane(YY);
            if (!(QY instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const bY = yY * DY * (GY ? 1 : pY);
            if (QY.byteLength !== bY) throw new TypeError(`Data plane ${YY} has invalid size. Expected exactly ${bY} bytes, got ${QY.byteLength} bytes.`);
            return QY
          };
          if (GY)
            if (oY) AY = YY(qY), qY = 0;
            else {
              AY = new Uint8Array(yY * DY * pY);
              for (let QY = 0; QY < pY; QY++) {
                const bY = YY(QY);
                AY.set(bY, QY * yY * DY)
              }
            }
          else AY = YY(0)
        } else if (this._data instanceof Uint8Array) AY = this._data;
        else if ((0, lY.L)("f32-planar" === BY), oY) AY = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: qY
        })), this._data.copyTo(AY, {
          format: "f32-planar",
          planeIndex: qY
        }), qY = 0;
        else {
          AY = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * pY);
          for (let YY = 0; YY < pY; YY++) this._data.copyTo(AY.subarray(YY * yY * DY, (YY + 1) * yY * DY), {
            format: "f32-planar",
            planeIndex: YY
          })
        }
        const LY = (0, lY.Yc)(AY);
        for (let lY = 0; lY < fY; lY++)
          if (oY) {
            let YY;
            YY = GY ? (qY * yY + (lY + ZY)) * DY : ((lY + ZY) * pY + qY) * DY;
            KY(xY, lY * CY, eY(LY, YY))
          } else
            for (let YY = 0; YY < pY; YY++) {
              let QY;
              QY = GY ? (YY * yY + (lY + ZY)) * DY : ((lY + ZY) * pY + YY) * DY;
              KY(xY, (lY * pY + YY) * CY, eY(LY, QY))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof dY) {
          const YY = new gY(this._data);
          return YY.setTimestamp(this.timestamp), YY
        }
        if (WY(this._data)) {
          const YY = new gY(this._data.clone());
          return YY.setTimestamp(this.timestamp), YY
        }
        return new gY({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(YY) || YY < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(QY) || QY < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (YY > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (QY > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (QY < YY) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const bY = QY - YY,
          lY = zY(this.format);
        let HY;
        if (iY(this.format)) {
          const QY = bY * lY;
          if (HY = new Uint8Array(QY * this.numberOfChannels), bY > 0)
            for (let lY = 0; lY < this.numberOfChannels; lY++) this.copyTo(HY.subarray(lY * QY, (lY + 1) * QY), {
              planeIndex: lY,
              format: this.format,
              frameOffset: YY,
              frameCount: bY
            })
        } else HY = new Uint8Array(bY * this.numberOfChannels * lY), bY > 0 && this.copyTo(HY, {
          planeIndex: 0,
          format: this.format,
          frameOffset: YY,
          frameCount: bY
        });
        return new gY({
          data: HY,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + YY / this.sampleRate
        })
      }
      close() {
        this._closed || (yY?.unregister(this), this._data instanceof dY ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : WY(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof dY ? this._createAudioDataFromData() : WY(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (iY(this.format)) {
          const YY = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            QY = new ArrayBuffer(YY * this.numberOfChannels);
          for (let bY = 0; bY < this.numberOfChannels; bY++) this.copyTo(new Uint8Array(QY, bY * YY, YY), {
            planeIndex: bY,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: QY
          })
        } {
          const YY = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(YY, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: YY
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const YY = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          QY = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let bY = 0; bY < this.numberOfChannels; bY++) this.copyTo(QY, {
          planeIndex: bY,
          format: "f32-planar"
        }), YY.copyToChannel(QY, bY);
        return YY
      }
      setTimestamp(YY) {
        if (!Number.isFinite(YY)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = YY
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(YY, QY) {
        if (!(YY instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const bY = YY.numberOfChannels,
          lY = YY.sampleRate,
          HY = YY.length,
          vY = Math.floor(24e4 / bY);
        let qY = 0,
          BY = HY;
        for (; BY > 0;) {
          const HY = Math.min(vY, BY),
            VY = new Float32Array(bY * HY);
          for (let QY = 0; QY < bY; QY++) YY.copyFromChannel(VY.subarray(QY * HY, (QY + 1) * HY), QY, qY);
          yield new gY({
            format: "f32-planar",
            sampleRate: lY,
            numberOfFrames: HY,
            numberOfChannels: bY,
            timestamp: QY + qY / lY,
            data: VY
          }), qY += HY, BY -= HY
        }
      }
      static fromAudioBuffer(YY, QY) {
        if (!(YY instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const bY = YY.numberOfChannels,
          lY = YY.sampleRate,
          HY = YY.length,
          vY = Math.floor(24e4 / bY);
        let qY = 0,
          BY = HY;
        const VY = [];
        for (; BY > 0;) {
          const HY = Math.min(vY, BY),
            yY = new Float32Array(bY * HY);
          for (let QY = 0; QY < bY; QY++) YY.copyFromChannel(yY.subarray(QY * HY, (QY + 1) * HY), QY, qY);
          const pY = new gY({
            format: "f32-planar",
            sampleRate: lY,
            numberOfFrames: HY,
            numberOfChannels: bY,
            timestamp: QY + qY / lY,
            data: yY
          });
          VY.push(pY), qY += HY, BY -= HY
        }
        return VY
      }
    }
    const zY = YY => {
        switch (YY) {
          case "u8":
          case "u8-planar":
            return 1;
          case "s16":
          case "s16-planar":
            return 2;
          case "s32":
          case "s32-planar":
          case "f32":
          case "f32-planar":
            return 4;
          default:
            throw new Error("Unknown AudioSampleFormat")
        }
      },
      iY = YY => {
        switch (YY) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      uY = YY => {
        switch (YY) {
          case "u8":
          case "u8-planar":
            return (YY, QY) => (YY.getUint8(QY) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (YY, QY) => YY.getInt16(QY, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (YY, QY) => YY.getInt32(QY, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (YY, QY) => YY.getFloat32(QY, !0)
        }
      },
      OY = YY => {
        switch (YY) {
          case "u8":
          case "u8-planar":
            return (YY, QY, bY) => YY.setUint8(QY, (0, lY.V)(Math.round(128 * bY) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (YY, QY, bY) => YY.setInt16(QY, (0, lY.V)(Math.round(32768 * bY), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (YY, QY, bY) => YY.setInt32(QY, (0, lY.V)(Math.round(2147483648 * bY), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (YY, QY, bY) => YY.setFloat32(QY, bY, !0)
        }
      },
      WY = YY => "undefined" !== typeof AudioData && YY instanceof AudioData,
      tY = YY => {
        switch (YY) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return YY
        }
      },
      EY = (YY, QY, bY, HY, vY, qY, BY, VY) => {
        const yY = uY(bY),
          pY = OY(HY),
          ZY = zY(bY),
          fY = zY(HY),
          CY = iY(bY);
        if (iY(HY))
          if (CY) {
            const HY = new ArrayBuffer(VY * ZY),
              vY = (0, lY.Yc)(HY);
            YY.copyTo(HY, {
              planeIndex: qY,
              frameOffset: BY,
              frameCount: VY,
              format: bY
            });
            for (let YY = 0; YY < VY; YY++) {
              pY(QY, YY * fY, yY(vY, YY * ZY))
            }
          } else {
            const HY = new ArrayBuffer(VY * vY * ZY),
              CY = (0, lY.Yc)(HY);
            YY.copyTo(HY, {
              planeIndex: 0,
              frameOffset: BY,
              frameCount: VY,
              format: bY
            });
            for (let YY = 0; YY < VY; YY++) {
              pY(QY, YY * fY, yY(CY, (YY * vY + qY) * ZY))
            }
          }
        else if (CY) {
          const HY = new ArrayBuffer(VY * ZY),
            qY = (0, lY.Yc)(HY);
          for (let lY = 0; lY < vY; lY++) {
            YY.copyTo(HY, {
              planeIndex: lY,
              frameOffset: BY,
              frameCount: VY,
              format: bY
            });
            for (let YY = 0; YY < VY; YY++) {
              pY(QY, (YY * vY + lY) * fY, yY(qY, YY * ZY))
            }
          }
        } else {
          const HY = new ArrayBuffer(VY * vY * ZY),
            qY = (0, lY.Yc)(HY);
          YY.copyTo(HY, {
            planeIndex: 0,
            frameOffset: BY,
            frameCount: VY,
            format: bY
          });
          for (let YY = 0; YY < VY; YY++)
            for (let bY = 0; bY < vY; bY++) {
              const lY = YY * vY + bY;
              pY(QY, lY * fY, yY(qY, lY * ZY))
            }
        }
      },
      UY = (YY, QY) => {
        const bY = YY.allocationSize({
            format: QY,
            planeIndex: 0
          }),
          lY = new ArrayBuffer(bY);
        return YY.copyTo(lY, {
          format: QY,
          planeIndex: 0
        }), new gY({
          data: lY,
          format: QY,
          numberOfChannels: YY.numberOfChannels,
          sampleRate: YY.sampleRate,
          timestamp: YY.timestamp,
          duration: YY.duration
        })
      }
  },
  42271: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY,
      d: () => yY,
      f: () => vY,
      j: () => VY
    });
    const lY = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      HY = /^WEBVTT(.|\n)*?\n{2}/,
      vY = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class qY {
      constructor(YY) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = YY
      }
      parse(YY) {
        let QY;
        if (YY = YY.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), lY.lastIndex = 0, !this.preambleText) {
          if (!HY.test(YY)) throw new Error("WebVTT preamble incorrect.");
          QY = lY.exec(YY);
          const bY = YY.slice(0, QY?.index ?? YY.length).trimEnd();
          if (!bY) throw new Error("No WebVTT preamble provided.");
          this.preambleText = bY, QY && (YY = YY.slice(QY.index), lY.lastIndex = 0)
        }
        for (; QY = lY.exec(YY);) {
          const bY = YY.slice(0, QY.index),
            HY = QY[1],
            vY = QY.index + QY[0].length,
            qY = YY.indexOf("\n", vY) + 1,
            BY = YY.slice(vY, qY).trim();
          let yY = YY.indexOf("\n\n", vY); - 1 === yY && (yY = YY.length);
          const pY = VY(QY[2]),
            ZY = VY(QY[3]) - pY,
            fY = YY.slice(qY, yY).trim();
          YY = YY.slice(yY).trimStart(), lY.lastIndex = 0;
          const CY = {
              timestamp: pY / 1e3,
              duration: ZY / 1e3,
              text: fY,
              identifier: HY,
              settings: BY,
              notes: bY
            },
            oY = {};
          this.preambleEmitted || (oY.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(CY, oY)
        }
      }
    }
    const BY = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      VY = YY => {
        const QY = BY.exec(YY);
        if (!QY) throw new Error("Expected match.");
        return 36e5 * Number(QY[1] || "0") + 6e4 * Number(QY[2]) + 1e3 * Number(QY[3]) + Number(QY[4])
      },
      yY = YY => {
        const QY = Math.floor(YY / 36e5),
          bY = Math.floor(YY % 36e5 / 6e4),
          lY = Math.floor(YY % 6e4 / 1e3),
          HY = YY % 1e3;
        return QY.toString().padStart(2, "0") + ":" + bY.toString().padStart(2, "0") + ":" + lY.toString().padStart(2, "0") + "." + HY.toString().padStart(3, "0")
      }
  },
  42284: (YY, QY, bY) => {
    var lY;
    bY.d(QY, {
      b: () => yY,
      d: () => pY,
      e: () => fY,
      g: () => qY
    });
    var HY = bY(42287),
      vY = bY(42211);
    "undefined" !== typeof(lY || (lY = bY.t(HY, 2))) && (lY || (lY = bY.t(HY, 2)));
    class qY extends vY.i {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(YY) {
        !1 !== this._monotonicity && (this._monotonicity = YY)
      }
      _dispatchWrite(YY, QY) {
        this.onwrite?.(YY, QY), this._emit("write", {
          start: YY,
          end: QY
        })
      }
      slice(YY) {
        if (!Number.isInteger(YY) || YY < 0) throw new TypeError("offset must be a non-negative integer.");
        return new ZY(this, YY)
      }
    }
    const BY = 65536,
      VY = 2 ** 32;
    class yY extends qY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !YY || "object" !== typeof YY) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== YY.onFinalize && "function" !== typeof YY.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = YY, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(BY, {
            maxByteLength: VY
          })
        } catch {
          this._buffer = new ArrayBuffer(BY), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(BY);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(YY) {
        let QY = this._buffer.byteLength;
        for (; QY < YY;) QY *= 2;
        if (QY !== this._buffer.byteLength) {
          if (QY > VY) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(QY);
          else {
            const YY = new ArrayBuffer(QY),
              bY = new Uint8Array(YY);
            bY.set(this._bytes, 0), this._buffer = YY, this._bytes = bY
          }
        }
      }
      _start() {}
      _write(YY, QY) {
        this._ensureSize(QY + YY.byteLength), this._bytes.set(YY, QY), this._maxPos = Math.max(this._maxPos, QY + YY.byteLength), this._dispatchWrite(QY, QY + YY.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(YY, QY) {
        return this._bytes.slice(YY, QY)
      }
    }
    class pY extends qY {
      _start() {}
      _write(YY, QY) {
        this._dispatchWrite(QY, QY + YY.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class ZY extends qY {
      constructor(YY, QY) {
        super(), this._baseTarget = YY, this._offset = QY
      }
      _start() {}
      _write(YY, QY) {
        this._baseTarget._write(YY, this._offset + QY), this._dispatchWrite(QY, QY + YY.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(YY) {
        super._setMonotonicity(YY), this._baseTarget._setMonotonicity(YY)
      }
    }
    class fY {
      constructor(YY, QY) {
        if (this.rootPath = YY, this.getTarget = QY, "string" !== typeof YY) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof QY) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42265: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY
    });
    const lY = "Mediabunny v1.61.3"
  },
  42278: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY
    });
    var lY = bY(42211);
    class HY {
      constructor(YY, QY) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, YY._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = YY, YY._setMonotonicity(QY), YY._writerAcquired = !0
      }
      start() {
        (0, lY.L)(!this.started), this.target._start(), this.started = !0
      }
      write(YY) {
        (0, lY.L)(this.started && !this.finalized), this.maybeTrackWrites(YY), this.target._write(YY, this.pos), this.pos += YY.byteLength
      }
      seek(YY) {
        this.pos = YY
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, lY.L)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, lY.L)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(YY) {
        if (!this.trackedWrites) return;
        let QY = this.getPos();
        if (QY < this.trackedStart) {
          if (QY + YY.byteLength <= this.trackedStart) return;
          YY = YY.subarray(this.trackedStart - QY), QY = 0
        }
        const bY = QY + YY.byteLength - this.trackedStart;
        let lY = this.trackedWrites.byteLength;
        for (; lY < bY;) lY *= 2;
        if (lY !== this.trackedWrites.byteLength) {
          const YY = new Uint8Array(lY);
          YY.set(this.trackedWrites, 0), this.trackedWrites = YY
        }
        this.trackedWrites.set(YY, QY - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, QY + YY.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const YY = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, YY
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);