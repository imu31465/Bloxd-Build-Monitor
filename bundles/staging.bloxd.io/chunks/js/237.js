/*! For license information please see 75ii39.237.f2252f9d.chunk.js.LICENSE.txt */
export const id = 237;
export const ids = [237];
export const modules = {
  41401: (JJ, ZJ, cJ) => {
    function eJ() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function sJ(JJ) {
      return JJ instanceof Uint8Array && (!eJ() || !Buffer.isBuffer(JJ))
    }

    function nJ(JJ) {
      return JJ instanceof ArrayBuffer
    }

    function WJ(JJ) {
      return !!eJ() && Buffer.isBuffer(JJ)
    }
    var PJ = cJ(41407).e,
      xJ = cJ(41409).b,
      FJ = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    ZJ.c = function(JJ) {
      if (!sJ(JJ) && !nJ(JJ) && !WJ(JJ)) throw new TypeError(FJ);
      var ZJ = !1,
        cJ = !1;
      sJ(JJ) ? ZJ = !0 : nJ(JJ) && (cJ = !0, JJ = new Uint8Array(JJ));
      var eJ, PJ, iJ, hJ = new xJ(JJ),
        SJ = hJ.maxCompressedLength();
      if (ZJ ? (eJ = new Uint8Array(SJ), iJ = hJ.compressToBuffer(eJ)) : cJ ? (eJ = new ArrayBuffer(SJ), PJ = new Uint8Array(eJ), iJ = hJ.compressToBuffer(PJ)) : (eJ = Buffer.alloc(SJ), iJ = hJ.compressToBuffer(eJ)), !eJ.slice) {
        var RJ = new Uint8Array(Array.prototype.slice.call(eJ, 0, iJ));
        if (ZJ) return RJ;
        if (cJ) return RJ.buffer;
        throw new Error("Not implemented")
      }
      return eJ.slice(0, iJ)
    }
  },
  41409: (JJ, ZJ) => {
    var cJ = new Array(15);

    function eJ(JJ, ZJ) {
      return 506832829 * JJ >>> ZJ
    }

    function sJ(JJ, ZJ) {
      return JJ[ZJ] + (JJ[ZJ + 1] << 8) + (JJ[ZJ + 2] << 16) + (JJ[ZJ + 3] << 24)
    }

    function nJ(JJ, ZJ, cJ) {
      return JJ[ZJ] === JJ[cJ] && JJ[ZJ + 1] === JJ[cJ + 1] && JJ[ZJ + 2] === JJ[cJ + 2] && JJ[ZJ + 3] === JJ[cJ + 3]
    }

    function WJ(JJ, ZJ, cJ, eJ, sJ) {
      return cJ <= 60 ? (eJ[sJ] = cJ - 1 << 2, sJ += 1) : cJ < 256 ? (eJ[sJ] = 240, eJ[sJ + 1] = cJ - 1, sJ += 2) : (eJ[sJ] = 244, eJ[sJ + 1] = cJ - 1 & 255, eJ[sJ + 2] = cJ - 1 >>> 8, sJ += 3),
        function(JJ, ZJ, cJ, eJ, sJ) {
          var nJ;
          for (nJ = 0; nJ < sJ; nJ++) cJ[eJ + nJ] = JJ[ZJ + nJ]
        }(JJ, ZJ, eJ, sJ, cJ), sJ + cJ
    }

    function PJ(JJ, ZJ, cJ, eJ) {
      return eJ < 12 && cJ < 2048 ? (JJ[ZJ] = 1 + (eJ - 4 << 2) + (cJ >>> 8 << 5), JJ[ZJ + 1] = 255 & cJ, ZJ + 2) : (JJ[ZJ] = 2 + (eJ - 1 << 2), JJ[ZJ + 1] = 255 & cJ, JJ[ZJ + 2] = cJ >>> 8, ZJ + 3)
    }

    function xJ(JJ, ZJ, cJ, eJ) {
      for (; eJ >= 68;) ZJ = PJ(JJ, ZJ, cJ, 64), eJ -= 64;
      return eJ > 64 && (ZJ = PJ(JJ, ZJ, cJ, 60), eJ -= 60), PJ(JJ, ZJ, cJ, eJ)
    }

    function FJ(JJ, ZJ, PJ, FJ, iJ) {
      for (var hJ = 1; 1 << hJ <= PJ && hJ <= 14;) hJ += 1;
      var SJ = 32 - (hJ -= 1);
      "undefined" === typeof cJ[hJ] && (cJ[hJ] = new Uint16Array(1 << hJ));
      var RJ, CJ = cJ[hJ];
      for (RJ = 0; RJ < CJ.length; RJ++) CJ[RJ] = 0;
      var tJ, gJ, pJ, qJ, jJ, IJ, wJ, LJ, AJ, bJ, EJ = ZJ + PJ,
        HJ = ZJ,
        aJ = ZJ,
        vJ = !0;
      if (PJ >= 15)
        for (tJ = EJ - 15, pJ = eJ(sJ(JJ, ZJ += 1), SJ); vJ;) {
          IJ = 32, qJ = ZJ;
          do {
            if (gJ = pJ, wJ = IJ >>> 5, IJ += 1, qJ = (ZJ = qJ) + wJ, ZJ > tJ) {
              vJ = !1;
              break
            }
            pJ = eJ(sJ(JJ, qJ), SJ), jJ = HJ + CJ[gJ], CJ[gJ] = ZJ - HJ
          } while (!nJ(JJ, ZJ, jJ));
          if (!vJ) break;
          iJ = WJ(JJ, aJ, ZJ - aJ, FJ, iJ);
          do {
            for (LJ = ZJ, AJ = 4; ZJ + AJ < EJ && JJ[ZJ + AJ] === JJ[jJ + AJ];) AJ += 1;
            if (ZJ += AJ, iJ = xJ(FJ, iJ, LJ - jJ, AJ), aJ = ZJ, ZJ >= tJ) {
              vJ = !1;
              break
            }
            CJ[eJ(sJ(JJ, ZJ - 1), SJ)] = ZJ - 1 - HJ, jJ = HJ + CJ[bJ = eJ(sJ(JJ, ZJ), SJ)], CJ[bJ] = ZJ - HJ
          } while (nJ(JJ, ZJ, jJ));
          if (!vJ) break;
          pJ = eJ(sJ(JJ, ZJ += 1), SJ)
        }
      return aJ < EJ && (iJ = WJ(JJ, aJ, EJ - aJ, FJ, iJ)), iJ
    }

    function iJ(JJ) {
      this.array = JJ
    }
    iJ.prototype.maxCompressedLength = function() {
      var JJ = this.array.length;
      return 32 + JJ + Math.floor(JJ / 6)
    }, iJ.prototype.compressToBuffer = function(JJ) {
      var ZJ, cJ = this.array,
        eJ = cJ.length,
        sJ = 0,
        nJ = 0;
      for (nJ = function(JJ, ZJ, cJ) {
          do {
            ZJ[cJ] = 127 & JJ, (JJ >>>= 7) > 0 && (ZJ[cJ] += 128), cJ += 1
          } while (JJ > 0);
          return cJ
        }(eJ, JJ, nJ); sJ < eJ;) nJ = FJ(cJ, sJ, ZJ = Math.min(eJ - sJ, 65536), JJ, nJ), sJ += ZJ;
      return nJ
    }, ZJ.b = iJ
  },
  41407: (JJ, ZJ) => {
    var cJ = [0, 255, 65535, 16777215, 4294967295];

    function eJ(JJ, ZJ, cJ, eJ, sJ) {
      var nJ;
      for (nJ = 0; nJ < sJ; nJ++) cJ[eJ + nJ] = JJ[ZJ + nJ]
    }

    function sJ(JJ, ZJ, cJ, eJ) {
      var sJ;
      for (sJ = 0; sJ < eJ; sJ++) JJ[ZJ + sJ] = JJ[ZJ - cJ + sJ]
    }

    function nJ(JJ) {
      this.array = JJ, this.pos = 0
    }
    nJ.prototype.readUncompressedLength = function() {
      for (var JJ, ZJ, cJ = 0, eJ = 0; eJ < 32 && this.pos < this.array.length;) {
        if (JJ = this.array[this.pos], this.pos += 1, (ZJ = 127 & JJ) << eJ >>> eJ !== ZJ) return -1;
        if (cJ |= ZJ << eJ, JJ < 128) return cJ;
        eJ += 7
      }
      return -1
    }, nJ.prototype.uncompressToBuffer = function(JJ) {
      for (var ZJ, nJ, WJ, PJ, xJ = this.array, FJ = xJ.length, iJ = this.pos, hJ = 0; iJ < xJ.length;)
        if (ZJ = xJ[iJ], iJ += 1, 0 === (3 & ZJ)) {
          if ((nJ = 1 + (ZJ >>> 2)) > 60) {
            if (iJ + 3 >= FJ) return !1;
            WJ = nJ - 60, nJ = 1 + ((nJ = xJ[iJ] + (xJ[iJ + 1] << 8) + (xJ[iJ + 2] << 16) + (xJ[iJ + 3] << 24)) & cJ[WJ]), iJ += WJ
          }
          if (iJ + nJ > FJ) return !1;
          eJ(xJ, iJ, JJ, hJ, nJ), iJ += nJ, hJ += nJ
        } else {
          switch (3 & ZJ) {
            case 1:
              nJ = 4 + (ZJ >>> 2 & 7), PJ = xJ[iJ] + (ZJ >>> 5 << 8), iJ += 1;
              break;
            case 2:
              if (iJ + 1 >= FJ) return !1;
              nJ = 1 + (ZJ >>> 2), PJ = xJ[iJ] + (xJ[iJ + 1] << 8), iJ += 2;
              break;
            case 3:
              if (iJ + 3 >= FJ) return !1;
              nJ = 1 + (ZJ >>> 2), PJ = xJ[iJ] + (xJ[iJ + 1] << 8) + (xJ[iJ + 2] << 16) + (xJ[iJ + 3] << 24), iJ += 4
          }
          if (0 === PJ || PJ > hJ) return !1;
          sJ(JJ, hJ, PJ, nJ), hJ += nJ
        } return !0
    }, ZJ.e = nJ
  },
  37563: JJ => {
    JJ.exports = function(JJ, ZJ, cJ, eJ) {
      var sJ = self || window;
      try {
        try {
          var nJ;
          try {
            nJ = new sJ.Blob([JJ])
          } catch (FJ) {
            (nJ = new(sJ.BlobBuilder || sJ.WebKitBlobBuilder || sJ.MozBlobBuilder || sJ.MSBlobBuilder)).append(JJ), nJ = nJ.getBlob()
          }
          var WJ = sJ.URL || sJ.webkitURL,
            PJ = WJ.createObjectURL(nJ),
            xJ = new sJ[ZJ](PJ, cJ);
          return WJ.revokeObjectURL(PJ), xJ
        } catch (FJ) {
          return new sJ[ZJ]("data:application/javascript,".concat(encodeURIComponent(JJ)), cJ)
        }
      } catch (FJ) {
        if (!eJ) throw Error("Inline worker is not supported");
        return new sJ[ZJ](eJ, cJ)
      }
    }
  },
  41535: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      e: () => sJ,
      f: () => FJ,
      i: () => RJ,
      l: () => WJ,
      n: () => CJ
    });
    var eJ = cJ(41542);
    const sJ = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      nJ = [-1, 1, 2, 3, 4, 5, 6, 8],
      WJ = JJ => {
        if (!JJ || JJ.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const ZJ = new eJ.e(JJ),
          cJ = PJ(ZJ),
          {
            frequencyIndex: sJ,
            sampleRate: WJ
          } = xJ(ZJ),
          FJ = ZJ.readBits(4);
        let iJ = null;
        FJ >= 1 && FJ <= 7 && (iJ = nJ[FJ]);
        let hJ = cJ,
          SJ = !1,
          RJ = WJ;
        if (5 === cJ || 29 === cJ) SJ = 29 === cJ, RJ = xJ(ZJ).sampleRate, hJ = PJ(ZJ), 22 === hJ && ZJ.skipBits(4);
        else
          for (; ZJ.getBitsLeft() > 15;) {
            const JJ = ZJ.pos;
            if (695 === ZJ.readBits(11)) {
              5 === PJ(ZJ) && ZJ.readBits(1) && (RJ = xJ(ZJ).sampleRate, ZJ.getBitsLeft() > 11 && 1352 === ZJ.readBits(11) && (SJ = !!ZJ.readBits(1)));
              break
            }
            ZJ.pos = JJ + 1
          }
        return null !== iJ && iJ > 1 && (SJ = !1), {
          objectType: cJ,
          coreObjectType: hJ,
          frequencyIndex: sJ,
          channelConfiguration: FJ,
          outputSampleRate: RJ,
          outputNumberOfChannels: SJ && 1 === iJ ? 2 : iJ
        }
      },
      PJ = JJ => {
        const ZJ = JJ.readBits(5);
        return 31 === ZJ ? 32 + JJ.readBits(6) : ZJ
      },
      xJ = JJ => {
        const ZJ = JJ.readBits(4);
        return 15 === ZJ ? {
          frequencyIndex: ZJ,
          sampleRate: JJ.readBits(24)
        } : {
          frequencyIndex: ZJ,
          sampleRate: ZJ < sJ.length ? sJ[ZJ] : null
        }
      },
      FJ = JJ => {
        const ZJ = 5 === JJ.objectType || 29 === JJ.objectType,
          cJ = 29 === JJ.objectType,
          sJ = ZJ ? JJ.outputSampleRate / 2 : JJ.outputSampleRate,
          WJ = cJ ? 1 : JJ.outputNumberOfChannels,
          PJ = nJ.indexOf(WJ);
        if (-1 === PJ) throw new TypeError(`Unsupported number of channels: ${JJ.outputNumberOfChannels}`);
        let xJ = 16;
        JJ.objectType >= 32 && (xJ += 6), 15 === SJ(sJ) && (xJ += 24), ZJ && (xJ += 9, 15 === SJ(JJ.outputSampleRate) && (xJ += 24));
        const FJ = Math.ceil(xJ / 8),
          RJ = new Uint8Array(FJ),
          CJ = new eJ.e(RJ);
        return iJ(CJ, JJ.objectType), hJ(CJ, sJ), CJ.writeBits(4, PJ), ZJ && (hJ(CJ, JJ.outputSampleRate), iJ(CJ, 2)), CJ.writeBits(3, 0), RJ
      },
      iJ = (JJ, ZJ) => {
        ZJ < 32 ? JJ.writeBits(5, ZJ) : (JJ.writeBits(5, 31), JJ.writeBits(6, ZJ - 32))
      },
      hJ = (JJ, ZJ) => {
        const cJ = SJ(ZJ);
        JJ.writeBits(4, cJ), 15 === cJ && JJ.writeBits(24, ZJ)
      },
      SJ = JJ => {
        const ZJ = sJ.indexOf(JJ);
        return -1 === ZJ ? 15 : ZJ
      },
      RJ = JJ => {
        const ZJ = new Uint8Array(7),
          cJ = new eJ.e(ZJ),
          {
            coreObjectType: sJ,
            frequencyIndex: nJ,
            channelConfiguration: WJ
          } = JJ,
          PJ = sJ - 1;
        return cJ.writeBits(12, 4095), cJ.writeBits(1, 0), cJ.writeBits(2, 0), cJ.writeBits(1, 1), cJ.writeBits(2, PJ), cJ.writeBits(4, nJ), cJ.writeBits(1, 0), cJ.writeBits(3, WJ), cJ.writeBits(1, 0), cJ.writeBits(1, 0), cJ.writeBits(1, 0), cJ.writeBits(1, 0), cJ.skipBits(13), cJ.writeBits(11, 2047), cJ.writeBits(2, 0), {
          header: ZJ,
          bitstream: cJ
        }
      },
      CJ = (JJ, ZJ) => {
        JJ.pos = 30, JJ.writeBits(13, ZJ)
      }
  },
  41542: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    class eJ {
      constructor(JJ) {
        this.bytes = JJ, this.pos = 0
      }
      seekToByte(JJ) {
        this.pos = 8 * JJ
      }
      readBit() {
        const JJ = Math.floor(this.pos / 8),
          ZJ = this.bytes[JJ] ?? 0,
          cJ = 7 - (7 & this.pos),
          eJ = (ZJ & 1 << cJ) >> cJ;
        return this.pos++, eJ
      }
      readBits(JJ) {
        if (1 === JJ) return this.readBit();
        let ZJ = 0;
        for (let cJ = 0; cJ < JJ; cJ++) ZJ <<= 1, ZJ |= this.readBit();
        return ZJ
      }
      writeBits(JJ, ZJ) {
        const cJ = this.pos + JJ;
        for (let eJ = this.pos; eJ < cJ; eJ++) {
          const JJ = Math.floor(eJ / 8);
          let sJ = this.bytes[JJ];
          const nJ = 7 - (7 & eJ);
          sJ &= ~(1 << nJ), sJ |= (ZJ & 1 << cJ - eJ - 1) >> cJ - eJ - 1 << nJ, this.bytes[JJ] = sJ
        }
        this.pos = cJ
      }
      copyBits(JJ, ZJ) {
        let cJ = 0;
        for (; cJ < JJ - 7; cJ += 8) this.writeBits(8, ZJ.readBits(8));
        const eJ = JJ - cJ;
        eJ > 0 && this.writeBits(eJ, ZJ.readBits(eJ))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const JJ = this.pos / 8,
          ZJ = this.bytes[JJ] ?? 0;
        return this.pos += 8, ZJ
      }
      skipBits(JJ) {
        this.pos += JJ
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const JJ = new eJ(this.bytes);
        return JJ.pos = this.pos, JJ
      }
    }
  },
  41556: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => oJ,
      h: () => xJ,
      k: () => JZ,
      l: () => XJ,
      p: () => FJ,
      r: () => yJ,
      t: () => CZ,
      u: () => pJ,
      x: () => qJ,
      B: () => UJ,
      E: () => wJ,
      G: () => YJ,
      K: () => fJ,
      Q: () => NJ,
      M: () => jJ,
      U: () => aJ,
      W: () => CJ,
      Z: () => HJ,
      $: () => KJ,
      cb: () => SJ,
      db: () => RJ,
      eb: () => TJ,
      ib: () => hZ,
      mb: () => cZ,
      ob: () => mJ,
      rb: () => DJ,
      vb: () => rJ,
      yb: () => IJ,
      zb: () => MJ
    });
    var eJ = cJ(41549),
      sJ = cJ(41520),
      nJ = cJ(41562);
    const WJ = [48e3, 44100, 32e3],
      PJ = [24e3, 22050, 16e3];
    var xJ, FJ, iJ = cJ(41542),
      hJ = cJ(41564);
    ! function(JJ) {
      JJ[JJ.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", JJ[JJ.SLICE_DPA = 2] = "SLICE_DPA", JJ[JJ.SLICE_DPB = 3] = "SLICE_DPB", JJ[JJ.SLICE_DPC = 4] = "SLICE_DPC", JJ[JJ.IDR = 5] = "IDR", JJ[JJ.SEI = 6] = "SEI", JJ[JJ.SPS = 7] = "SPS", JJ[JJ.PPS = 8] = "PPS", JJ[JJ.AUD = 9] = "AUD", JJ[JJ.SPS_EXT = 13] = "SPS_EXT"
    }(xJ || (xJ = {})),
    function(JJ) {
      JJ[JJ.RASL_N = 8] = "RASL_N", JJ[JJ.RASL_R = 9] = "RASL_R", JJ[JJ.BLA_W_LP = 16] = "BLA_W_LP", JJ[JJ.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", JJ[JJ.VPS_NUT = 32] = "VPS_NUT", JJ[JJ.SPS_NUT = 33] = "SPS_NUT", JJ[JJ.PPS_NUT = 34] = "PPS_NUT", JJ[JJ.AUD_NUT = 35] = "AUD_NUT", JJ[JJ.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", JJ[JJ.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(FJ || (FJ = {}));
    const SJ = function*(JJ) {
        let ZJ = 0,
          cJ = -1;
        for (; ZJ < JJ.length - 2;) {
          const eJ = JJ.indexOf(0, ZJ);
          if (-1 === eJ || eJ >= JJ.length - 2) break;
          ZJ = eJ;
          let sJ = 0;
          ZJ + 3 < JJ.length && 0 === JJ[ZJ + 1] && 0 === JJ[ZJ + 2] && 1 === JJ[ZJ + 3] ? sJ = 4 : 0 === JJ[ZJ + 1] && 1 === JJ[ZJ + 2] && (sJ = 3), 0 !== sJ ? (-1 !== cJ && ZJ > cJ && (yield {
            offset: cJ,
            length: ZJ - cJ
          }), cJ = ZJ + sJ, ZJ = cJ) : ZJ++
        } - 1 !== cJ && cJ < JJ.length && (yield {
          offset: cJ,
          length: JJ.length - cJ
        })
      },
      RJ = function*(JJ, ZJ) {
        let cJ = 0;
        const eJ = new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength);
        for (; cJ + ZJ <= JJ.length;) {
          let JJ;
          1 === ZJ ? JJ = eJ.getUint8(cJ) : 2 === ZJ ? JJ = eJ.getUint16(cJ, !1) : 3 === ZJ ? JJ = (0, sJ.rb)(eJ, cJ, !1) : ((0, sJ.L)(4 === ZJ), JJ = eJ.getUint32(cJ, !1)), cJ += ZJ, yield {
            offset: cJ,
            length: JJ
          }, cJ += JJ
        }
      },
      CJ = JJ => 31 & JJ,
      tJ = JJ => {
        const ZJ = [],
          cJ = JJ.length;
        for (let eJ = 0; eJ < cJ; eJ++) eJ + 2 < cJ && 0 === JJ[eJ] && 0 === JJ[eJ + 1] && 3 === JJ[eJ + 2] ? (ZJ.push(0, 0), eJ += 2) : ZJ.push(JJ[eJ]);
        return new Uint8Array(ZJ)
      },
      gJ = new Uint8Array([0, 0, 0, 1]),
      pJ = JJ => {
        const ZJ = JJ.reduce(((JJ, ZJ) => JJ + gJ.byteLength + ZJ.byteLength), 0),
          cJ = new Uint8Array(ZJ);
        let eJ = 0;
        for (const sJ of JJ) cJ.set(gJ, eJ), eJ += gJ.byteLength, cJ.set(sJ, eJ), eJ += sJ.byteLength;
        return cJ
      },
      qJ = (JJ, ZJ) => {
        const cJ = JJ.reduce(((JJ, cJ) => JJ + ZJ + cJ.byteLength), 0),
          eJ = new Uint8Array(cJ);
        let nJ = 0;
        for (const WJ of JJ) {
          const JJ = new DataView(eJ.buffer, eJ.byteOffset, eJ.byteLength);
          switch (ZJ) {
            case 1:
              JJ.setUint8(nJ, WJ.byteLength);
              break;
            case 2:
              JJ.setUint16(nJ, WJ.byteLength, !1);
              break;
            case 3:
              (0, sJ.bd)(JJ, nJ, WJ.byteLength, !1);
              break;
            case 4:
              JJ.setUint32(nJ, WJ.byteLength, !1)
          }
          nJ += ZJ, eJ.set(WJ, nJ), nJ += WJ.byteLength
        }
        return eJ
      },
      jJ = JJ => {
        try {
          const ZJ = [],
            cJ = [],
            eJ = [];
          for (const sJ of SJ(JJ)) {
            const nJ = JJ.subarray(sJ.offset, sJ.offset + sJ.length),
              WJ = CJ(nJ[0]);
            WJ === xJ.SPS ? ZJ.push(nJ) : WJ === xJ.PPS ? cJ.push(nJ) : WJ === xJ.SPS_EXT && eJ.push(nJ)
          }
          if (0 === ZJ.length) return null;
          if (0 === cJ.length) return null;
          const nJ = ZJ[0],
            WJ = AJ(nJ);
          (0, sJ.L)(null !== WJ);
          const PJ = 100 === WJ.profileIdc || 110 === WJ.profileIdc || 122 === WJ.profileIdc || 144 === WJ.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: WJ.profileIdc,
            profileCompatibility: WJ.constraintFlags,
            avcLevelIndication: WJ.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: ZJ,
            pictureParameterSets: cJ,
            chromaFormat: PJ ? WJ.chromaFormatIdc : null,
            bitDepthLumaMinus8: PJ ? WJ.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: PJ ? WJ.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: PJ ? eJ : null
          }
        } catch (ZJ) {
          return nJ.e._error("Error building AVC Decoder Configuration Record:", ZJ), null
        }
      },
      IJ = JJ => {
        const ZJ = [];
        ZJ.push(JJ.configurationVersion), ZJ.push(JJ.avcProfileIndication), ZJ.push(JJ.profileCompatibility), ZJ.push(JJ.avcLevelIndication), ZJ.push(252 | 3 & JJ.lengthSizeMinusOne), ZJ.push(224 | 31 & JJ.sequenceParameterSets.length);
        for (const cJ of JJ.sequenceParameterSets) {
          const JJ = cJ.byteLength;
          ZJ.push(JJ >> 8), ZJ.push(255 & JJ);
          for (let eJ = 0; eJ < JJ; eJ++) ZJ.push(cJ[eJ])
        }
        ZJ.push(JJ.pictureParameterSets.length);
        for (const cJ of JJ.pictureParameterSets) {
          const JJ = cJ.byteLength;
          ZJ.push(JJ >> 8), ZJ.push(255 & JJ);
          for (let eJ = 0; eJ < JJ; eJ++) ZJ.push(cJ[eJ])
        }
        if ((100 === JJ.avcProfileIndication || 110 === JJ.avcProfileIndication || 122 === JJ.avcProfileIndication || 144 === JJ.avcProfileIndication) && null !== JJ.chromaFormat) {
          (0, sJ.L)(null !== JJ.bitDepthLumaMinus8), (0, sJ.L)(null !== JJ.bitDepthChromaMinus8), (0, sJ.L)(null !== JJ.sequenceParameterSetExt), ZJ.push(252 | 3 & JJ.chromaFormat), ZJ.push(248 | 7 & JJ.bitDepthLumaMinus8), ZJ.push(248 | 7 & JJ.bitDepthChromaMinus8), ZJ.push(JJ.sequenceParameterSetExt.length);
          for (const cJ of JJ.sequenceParameterSetExt) {
            const JJ = cJ.byteLength;
            ZJ.push(JJ >> 8), ZJ.push(255 & JJ);
            for (let eJ = 0; eJ < JJ; eJ++) ZJ.push(cJ[eJ])
          }
        }
        return new Uint8Array(ZJ)
      },
      wJ = JJ => {
        try {
          const ZJ = (0, sJ.md)(JJ);
          let cJ = 0;
          const eJ = ZJ.getUint8(cJ++),
            nJ = ZJ.getUint8(cJ++),
            WJ = ZJ.getUint8(cJ++),
            PJ = ZJ.getUint8(cJ++),
            xJ = 3 & ZJ.getUint8(cJ++),
            FJ = 31 & ZJ.getUint8(cJ++),
            iJ = [];
          for (let sJ = 0; sJ < FJ; sJ++) {
            const eJ = ZJ.getUint16(cJ, !1);
            cJ += 2, iJ.push(JJ.subarray(cJ, cJ + eJ)), cJ += eJ
          }
          const hJ = ZJ.getUint8(cJ++),
            SJ = [];
          for (let sJ = 0; sJ < hJ; sJ++) {
            const eJ = ZJ.getUint16(cJ, !1);
            cJ += 2, SJ.push(JJ.subarray(cJ, cJ + eJ)), cJ += eJ
          }
          const RJ = {
            configurationVersion: eJ,
            avcProfileIndication: nJ,
            profileCompatibility: WJ,
            avcLevelIndication: PJ,
            lengthSizeMinusOne: xJ,
            sequenceParameterSets: iJ,
            pictureParameterSets: SJ,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === nJ || 110 === nJ || 122 === nJ || 144 === nJ) && cJ + 4 <= JJ.length) {
            const eJ = 3 & ZJ.getUint8(cJ++),
              sJ = 7 & ZJ.getUint8(cJ++),
              nJ = 7 & ZJ.getUint8(cJ++),
              WJ = ZJ.getUint8(cJ++);
            RJ.chromaFormat = eJ, RJ.bitDepthLumaMinus8 = sJ, RJ.bitDepthChromaMinus8 = nJ;
            const PJ = [];
            for (let xJ = 0; xJ < WJ; xJ++) {
              const eJ = ZJ.getUint16(cJ, !1);
              cJ += 2, PJ.push(JJ.subarray(cJ, cJ + eJ)), cJ += eJ
            }
            RJ.sequenceParameterSetExt = PJ
          }
          return RJ
        } catch (ZJ) {
          return nJ.e._error("Error deserializing AVC Decoder Configuration Record:", ZJ), null
        }
      },
      LJ = {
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
      AJ = JJ => {
        try {
          const ZJ = tJ(JJ),
            cJ = new iJ.e(ZJ);
          cJ.skipBits(1), cJ.skipBits(2);
          if (7 !== cJ.readBits(5)) return null;
          const nJ = cJ.readAlignedByte(),
            WJ = cJ.readAlignedByte(),
            PJ = cJ.readAlignedByte();
          (0, sJ.Ic)(cJ);
          let xJ = 1,
            FJ = 0,
            hJ = 0,
            SJ = 0;
          if (100 === nJ || 110 === nJ || 122 === nJ || 244 === nJ || 44 === nJ || 83 === nJ || 86 === nJ || 118 === nJ || 128 === nJ) {
            xJ = (0, sJ.Ic)(cJ), 3 === xJ && (SJ = cJ.readBits(1)), FJ = (0, sJ.Ic)(cJ), hJ = (0, sJ.Ic)(cJ), cJ.skipBits(1);
            if (cJ.readBits(1))
              for (let JJ = 0; JJ < (3 !== xJ ? 8 : 12); JJ++) {
                if (cJ.readBits(1)) {
                  const ZJ = JJ < 6 ? 16 : 64;
                  let eJ = 8,
                    nJ = 8;
                  for (let JJ = 0; JJ < ZJ; JJ++) {
                    if (0 !== nJ) {
                      nJ = (eJ + (0, sJ.Jc)(cJ) + 256) % 256
                    }
                    eJ = 0 === nJ ? eJ : nJ
                  }
                }
              }
          }(0, sJ.Ic)(cJ);
          const RJ = (0, sJ.Ic)(cJ);
          if (0 === RJ)(0, sJ.Ic)(cJ);
          else if (1 === RJ) {
            cJ.skipBits(1), (0, sJ.Jc)(cJ), (0, sJ.Jc)(cJ);
            const JJ = (0, sJ.Ic)(cJ);
            for (let ZJ = 0; ZJ < JJ; ZJ++)(0, sJ.Jc)(cJ)
          }(0, sJ.Ic)(cJ), cJ.skipBits(1);
          const CJ = (0, sJ.Ic)(cJ),
            gJ = (0, sJ.Ic)(cJ),
            pJ = 16 * (CJ + 1),
            qJ = 16 * (gJ + 1);
          let jJ = pJ,
            IJ = qJ;
          const wJ = cJ.readBits(1);
          wJ || cJ.skipBits(1), cJ.skipBits(1);
          if (cJ.readBits(1)) {
            const JJ = (0, sJ.Ic)(cJ),
              ZJ = (0, sJ.Ic)(cJ),
              eJ = (0, sJ.Ic)(cJ),
              nJ = (0, sJ.Ic)(cJ);
            let WJ, PJ;
            if (0 === (0 === SJ ? xJ : 0)) WJ = 1, PJ = 2 - wJ;
            else {
              WJ = 3 === xJ ? 1 : 2, PJ = (1 === xJ ? 2 : 1) * (2 - wJ)
            }
            jJ -= WJ * (JJ + ZJ), IJ -= PJ * (eJ + nJ)
          }
          let AJ = 2,
            EJ = 2,
            HJ = 2,
            aJ = 0,
            vJ = {
              num: 1,
              den: 1
            },
            zJ = null,
            QJ = null,
            VJ = null,
            GJ = null;
          const kJ = cJ.pos;
          if (cJ.readBits(1)) {
            if (cJ.readBits(1)) {
              const JJ = cJ.readBits(8);
              if (255 === JJ) vJ = {
                num: cJ.readBits(16),
                den: cJ.readBits(16)
              };
              else {
                const ZJ = LJ[JJ];
                ZJ && (vJ = ZJ)
              }
            }
            cJ.readBits(1) && cJ.skipBits(1);
            if (cJ.readBits(1)) {
              cJ.skipBits(3), aJ = cJ.readBits(1);
              cJ.readBits(1) && (AJ = cJ.readBits(8), EJ = cJ.readBits(8), HJ = cJ.readBits(8))
            }
            cJ.readBits(1) && ((0, sJ.Ic)(cJ), (0, sJ.Ic)(cJ));
            cJ.readBits(1) && (cJ.skipBits(32), cJ.skipBits(32), cJ.skipBits(1));
            const JJ = cJ.readBits(1);
            JJ && bJ(cJ);
            const ZJ = cJ.readBits(1);
            ZJ && bJ(cJ), (JJ || ZJ) && cJ.skipBits(1), cJ.skipBits(1), VJ = cJ.pos, GJ = cJ.readBits(1), GJ && (cJ.skipBits(1), (0, sJ.Ic)(cJ), (0, sJ.Ic)(cJ), (0, sJ.Ic)(cJ), (0, sJ.Ic)(cJ), zJ = (0, sJ.Ic)(cJ), QJ = (0, sJ.Ic)(cJ))
          }
          if (null === zJ) {
            (0, sJ.L)(null === QJ);
            if (44 !== nJ && 86 !== nJ && 100 !== nJ && 110 !== nJ && 122 !== nJ && 244 !== nJ || !(16 & WJ)) {
              const JJ = CJ + 1,
                ZJ = (2 - wJ) * (gJ + 1),
                cJ = eJ.e.find((JJ => JJ.level >= PJ)) ?? (0, sJ.mc)(eJ.e),
                nJ = Math.min(Math.floor(cJ.maxDpbMbs / (JJ * ZJ)), 16);
              zJ = nJ, QJ = nJ
            } else zJ = 0, QJ = 0
          }
          return (0, sJ.L)(null !== QJ), {
            emulationUnpreventedBytes: ZJ,
            profileIdc: nJ,
            constraintFlags: WJ,
            levelIdc: PJ,
            frameMbsOnlyFlag: wJ,
            chromaFormatIdc: xJ,
            bitDepthLumaMinus8: FJ,
            bitDepthChromaMinus8: hJ,
            codedWidth: pJ,
            codedHeight: qJ,
            displayWidth: jJ,
            displayHeight: IJ,
            pixelAspectRatio: vJ,
            colourPrimaries: AJ,
            matrixCoefficients: HJ,
            transferCharacteristics: EJ,
            fullRangeFlag: aJ,
            numReorderFrames: zJ,
            maxDecFrameBuffering: QJ,
            vuiParametersFlagBitOffset: kJ,
            bitstreamRestrictionFlagBitOffset: VJ,
            bitstreamRestrictionFlag: GJ
          }
        } catch (ZJ) {
          return nJ.e._error("Error parsing AVC SPS:", ZJ), null
        }
      },
      bJ = JJ => {
        const ZJ = (0, sJ.Ic)(JJ);
        JJ.skipBits(4), JJ.skipBits(4);
        for (let cJ = 0; cJ <= ZJ; cJ++)(0, sJ.Ic)(JJ), (0, sJ.Ic)(JJ), JJ.skipBits(1);
        JJ.skipBits(5), JJ.skipBits(5), JJ.skipBits(5), JJ.skipBits(5)
      },
      EJ = (JJ, ZJ) => {
        if (ZJ.description) {
          const cJ = 3 & (0, sJ.nd)(ZJ.description)[21];
          return RJ(JJ, cJ + 1)
        }
        return SJ(JJ)
      },
      HJ = JJ => JJ >> 1 & 63,
      aJ = JJ => {
        try {
          const ZJ = [],
            cJ = [],
            eJ = [],
            WJ = [];
          for (const sJ of SJ(JJ)) {
            const nJ = JJ.subarray(sJ.offset, sJ.offset + sJ.length),
              PJ = HJ(nJ[0]);
            PJ === FJ.VPS_NUT ? ZJ.push(nJ) : PJ === FJ.SPS_NUT ? cJ.push(nJ) : PJ === FJ.PPS_NUT ? eJ.push(nJ) : PJ !== FJ.PREFIX_SEI_NUT && PJ !== FJ.SUFFIX_SEI_NUT || WJ.push(nJ)
          }
          if (0 === cJ.length || 0 === eJ.length) return null;
          const PJ = (JJ => {
            try {
              const ZJ = new iJ.e(tJ(JJ));
              ZJ.skipBits(16), ZJ.readBits(4);
              const cJ = ZJ.readBits(3),
                eJ = ZJ.readBits(1),
                {
                  general_profile_space: nJ,
                  general_tier_flag: WJ,
                  general_profile_idc: PJ,
                  general_profile_compatibility_flags: xJ,
                  general_constraint_indicator_flags: FJ,
                  general_level_idc: hJ
                } = vJ(ZJ, cJ);
              (0, sJ.Ic)(ZJ);
              const SJ = (0, sJ.Ic)(ZJ);
              let RJ = 0;
              3 === SJ && (RJ = ZJ.readBits(1));
              const CJ = (0, sJ.Ic)(ZJ),
                gJ = (0, sJ.Ic)(ZJ);
              let pJ = CJ,
                qJ = gJ;
              if (ZJ.readBits(1)) {
                const JJ = (0, sJ.Ic)(ZJ),
                  cJ = (0, sJ.Ic)(ZJ),
                  eJ = (0, sJ.Ic)(ZJ),
                  nJ = (0, sJ.Ic)(ZJ);
                let WJ = 1,
                  PJ = 1;
                const xJ = 0 === RJ ? SJ : 0;
                1 === xJ ? (WJ = 2, PJ = 2) : 2 === xJ && (WJ = 2, PJ = 1), pJ -= (JJ + cJ) * WJ, qJ -= (eJ + nJ) * PJ
              }
              const jJ = (0, sJ.Ic)(ZJ),
                IJ = (0, sJ.Ic)(ZJ);
              (0, sJ.Ic)(ZJ);
              const wJ = ZJ.readBits(1);
              let LJ = 0;
              for (let JJ = wJ ? 0 : cJ; JJ <= cJ; JJ++)(0, sJ.Ic)(ZJ), LJ = (0, sJ.Ic)(ZJ), (0, sJ.Ic)(ZJ);
              (0, sJ.Ic)(ZJ), (0, sJ.Ic)(ZJ), (0, sJ.Ic)(ZJ), (0, sJ.Ic)(ZJ), (0, sJ.Ic)(ZJ), (0, sJ.Ic)(ZJ), ZJ.readBits(1) && ZJ.readBits(1) && zJ(ZJ), ZJ.skipBits(1), ZJ.skipBits(1), ZJ.readBits(1) && (ZJ.skipBits(4), ZJ.skipBits(4), (0, sJ.Ic)(ZJ), (0, sJ.Ic)(ZJ), ZJ.skipBits(1));
              const AJ = (0, sJ.Ic)(ZJ);
              if (QJ(ZJ, AJ), ZJ.readBits(1)) {
                const JJ = (0, sJ.Ic)(ZJ);
                for (let cJ = 0; cJ < JJ; cJ++)(0, sJ.Ic)(ZJ), ZJ.skipBits(1)
              }
              ZJ.skipBits(1), ZJ.skipBits(1);
              let bJ = 2,
                EJ = 2,
                HJ = 2,
                aJ = 0,
                VJ = 0,
                kJ = {
                  num: 1,
                  den: 1
                };
              if (ZJ.readBits(1)) {
                const JJ = GJ(ZJ, cJ);
                kJ = JJ.pixelAspectRatio, bJ = JJ.colourPrimaries, EJ = JJ.transferCharacteristics, HJ = JJ.matrixCoefficients, aJ = JJ.fullRangeFlag, VJ = JJ.minSpatialSegmentationIdc
              }
              return {
                displayWidth: pJ,
                displayHeight: qJ,
                pixelAspectRatio: kJ,
                colourPrimaries: bJ,
                transferCharacteristics: EJ,
                matrixCoefficients: HJ,
                fullRangeFlag: aJ,
                maxDecFrameBuffering: LJ + 1,
                spsMaxSubLayersMinus1: cJ,
                spsTemporalIdNestingFlag: eJ,
                generalProfileSpace: nJ,
                generalTierFlag: WJ,
                generalProfileIdc: PJ,
                generalProfileCompatibilityFlags: xJ,
                generalConstraintIndicatorFlags: FJ,
                generalLevelIdc: hJ,
                chromaFormatIdc: SJ,
                bitDepthLumaMinus8: jJ,
                bitDepthChromaMinus8: IJ,
                minSpatialSegmentationIdc: VJ
              }
            } catch (ZJ) {
              return nJ.e._error("Error parsing HEVC SPS:", ZJ), null
            }
          })(cJ[0]);
          if (!PJ) return null;
          let xJ = 0;
          if (eJ.length > 0) {
            const JJ = eJ[0],
              ZJ = new iJ.e(tJ(JJ));
            ZJ.skipBits(16), (0, sJ.Ic)(ZJ), (0, sJ.Ic)(ZJ), ZJ.skipBits(1), ZJ.skipBits(1), ZJ.skipBits(3), ZJ.skipBits(1), ZJ.skipBits(1), (0, sJ.Ic)(ZJ), (0, sJ.Ic)(ZJ), (0, sJ.Jc)(ZJ), ZJ.skipBits(1), ZJ.skipBits(1), ZJ.readBits(1) && (0, sJ.Ic)(ZJ), (0, sJ.Jc)(ZJ), (0, sJ.Jc)(ZJ), ZJ.skipBits(1), ZJ.skipBits(1), ZJ.skipBits(1), ZJ.skipBits(1);
            const cJ = ZJ.readBits(1),
              nJ = ZJ.readBits(1);
            xJ = cJ || nJ ? cJ && !nJ ? 2 : !cJ && nJ ? 3 : 0 : 0
          }
          const hJ = [...ZJ.length ? [{
            arrayCompleteness: 1,
            nalUnitType: FJ.VPS_NUT,
            nalUnits: ZJ
          }] : [], ...cJ.length ? [{
            arrayCompleteness: 1,
            nalUnitType: FJ.SPS_NUT,
            nalUnits: cJ
          }] : [], ...eJ.length ? [{
            arrayCompleteness: 1,
            nalUnitType: FJ.PPS_NUT,
            nalUnits: eJ
          }] : [], ...WJ.length ? [{
            arrayCompleteness: 1,
            nalUnitType: HJ(WJ[0][0]),
            nalUnits: WJ
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: PJ.generalProfileSpace,
            generalTierFlag: PJ.generalTierFlag,
            generalProfileIdc: PJ.generalProfileIdc,
            generalProfileCompatibilityFlags: PJ.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: PJ.generalConstraintIndicatorFlags,
            generalLevelIdc: PJ.generalLevelIdc,
            minSpatialSegmentationIdc: PJ.minSpatialSegmentationIdc,
            parallelismType: xJ,
            chromaFormatIdc: PJ.chromaFormatIdc,
            bitDepthLumaMinus8: PJ.bitDepthLumaMinus8,
            bitDepthChromaMinus8: PJ.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: PJ.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: PJ.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: hJ
          }
        } catch (ZJ) {
          return nJ.e._error("Error building HEVC Decoder Configuration Record:", ZJ), null
        }
      },
      vJ = (JJ, ZJ) => {
        const cJ = JJ.readBits(2),
          eJ = JJ.readBits(1),
          sJ = JJ.readBits(5);
        let nJ = 0;
        for (let iJ = 0; iJ < 32; iJ++) nJ = nJ << 1 | JJ.readBits(1);
        const WJ = new Uint8Array(6);
        for (let iJ = 0; iJ < 6; iJ++) WJ[iJ] = JJ.readBits(8);
        const PJ = JJ.readBits(8),
          xJ = [],
          FJ = [];
        for (let iJ = 0; iJ < ZJ; iJ++) xJ.push(JJ.readBits(1)), FJ.push(JJ.readBits(1));
        if (ZJ > 0)
          for (let iJ = ZJ; iJ < 8; iJ++) JJ.skipBits(2);
        for (let iJ = 0; iJ < ZJ; iJ++) xJ[iJ] && JJ.skipBits(88), FJ[iJ] && JJ.skipBits(8);
        return {
          general_profile_space: cJ,
          general_tier_flag: eJ,
          general_profile_idc: sJ,
          general_profile_compatibility_flags: nJ,
          general_constraint_indicator_flags: WJ,
          general_level_idc: PJ
        }
      },
      zJ = JJ => {
        for (let ZJ = 0; ZJ < 4; ZJ++)
          for (let cJ = 0; cJ < (3 === ZJ ? 2 : 6); cJ++) {
            if (JJ.readBits(1)) {
              const cJ = Math.min(64, 1 << 4 + (ZJ << 1));
              ZJ > 1 && (0, sJ.Jc)(JJ);
              for (let ZJ = 0; ZJ < cJ; ZJ++)(0, sJ.Jc)(JJ)
            } else(0, sJ.Ic)(JJ)
          }
      },
      QJ = (JJ, ZJ) => {
        const cJ = [];
        for (let eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = VJ(JJ, eJ, ZJ, cJ)
      },
      VJ = (JJ, ZJ, cJ, eJ) => {
        let nJ = 0,
          WJ = 0,
          PJ = 0;
        if (0 !== ZJ && (WJ = JJ.readBits(1)), WJ) {
          if (ZJ === cJ) {
            PJ = ZJ - ((0, sJ.Ic)(JJ) + 1)
          } else PJ = ZJ - 1;
          JJ.readBits(1), (0, sJ.Ic)(JJ);
          const WJ = eJ[PJ] ?? 0;
          for (let ZJ = 0; ZJ <= WJ; ZJ++) {
            JJ.readBits(1) || JJ.readBits(1)
          }
          nJ = eJ[PJ]
        } else {
          const ZJ = (0, sJ.Ic)(JJ),
            cJ = (0, sJ.Ic)(JJ);
          for (let eJ = 0; eJ < ZJ; eJ++)(0, sJ.Ic)(JJ), JJ.readBits(1);
          for (let eJ = 0; eJ < cJ; eJ++)(0, sJ.Ic)(JJ), JJ.readBits(1);
          nJ = ZJ + cJ
        }
        return nJ
      },
      GJ = (JJ, ZJ) => {
        let cJ = 2,
          eJ = 2,
          nJ = 2,
          WJ = 0,
          PJ = 0,
          xJ = {
            num: 1,
            den: 1
          };
        if (JJ.readBits(1)) {
          const ZJ = JJ.readBits(8);
          if (255 === ZJ) xJ = {
            num: JJ.readBits(16),
            den: JJ.readBits(16)
          };
          else {
            const JJ = LJ[ZJ];
            JJ && (xJ = JJ)
          }
        }
        return JJ.readBits(1) && JJ.readBits(1), JJ.readBits(1) && (JJ.readBits(3), WJ = JJ.readBits(1), JJ.readBits(1) && (cJ = JJ.readBits(8), eJ = JJ.readBits(8), nJ = JJ.readBits(8))), JJ.readBits(1) && ((0, sJ.Ic)(JJ), (0, sJ.Ic)(JJ)), JJ.readBits(1), JJ.readBits(1), JJ.readBits(1), JJ.readBits(1) && ((0, sJ.Ic)(JJ), (0, sJ.Ic)(JJ), (0, sJ.Ic)(JJ), (0, sJ.Ic)(JJ)), JJ.readBits(1) && (JJ.readBits(32), JJ.readBits(32), JJ.readBits(1) && (0, sJ.Ic)(JJ), JJ.readBits(1) && kJ(JJ, !0, ZJ)), JJ.readBits(1) && (JJ.readBits(1), JJ.readBits(1), JJ.readBits(1), PJ = (0, sJ.Ic)(JJ), (0, sJ.Ic)(JJ), (0, sJ.Ic)(JJ), (0, sJ.Ic)(JJ), (0, sJ.Ic)(JJ)), {
          pixelAspectRatio: xJ,
          colourPrimaries: cJ,
          transferCharacteristics: eJ,
          matrixCoefficients: nJ,
          fullRangeFlag: WJ,
          minSpatialSegmentationIdc: PJ
        }
      },
      kJ = (JJ, ZJ, cJ) => {
        let eJ = !1,
          nJ = !1,
          WJ = !1;
        ZJ && (eJ = 1 === JJ.readBits(1), nJ = 1 === JJ.readBits(1), (eJ || nJ) && (WJ = 1 === JJ.readBits(1), WJ && (JJ.readBits(8), JJ.readBits(5), JJ.readBits(1), JJ.readBits(5)), JJ.readBits(4), JJ.readBits(4), WJ && JJ.readBits(4), JJ.readBits(5), JJ.readBits(5), JJ.readBits(5)));
        for (let PJ = 0; PJ <= cJ; PJ++) {
          let ZJ = !0;
          1 === JJ.readBits(1) || (ZJ = 1 === JJ.readBits(1));
          let cJ = !1;
          ZJ ? (0, sJ.Ic)(JJ) : cJ = 1 === JJ.readBits(1);
          let PJ = 1;
          if (!cJ) {
            PJ = (0, sJ.Ic)(JJ) + 1
          }
          eJ && dJ(JJ, PJ, WJ), nJ && dJ(JJ, PJ, WJ)
        }
      },
      dJ = (JJ, ZJ, cJ) => {
        for (let eJ = 0; eJ < ZJ; eJ++)(0, sJ.Ic)(JJ), (0, sJ.Ic)(JJ), cJ && ((0, sJ.Ic)(JJ), (0, sJ.Ic)(JJ)), JJ.readBits(1)
      },
      MJ = JJ => {
        const ZJ = [];
        ZJ.push(JJ.configurationVersion), ZJ.push((3 & JJ.generalProfileSpace) << 6 | (1 & JJ.generalTierFlag) << 5 | 31 & JJ.generalProfileIdc), ZJ.push(JJ.generalProfileCompatibilityFlags >>> 24 & 255), ZJ.push(JJ.generalProfileCompatibilityFlags >>> 16 & 255), ZJ.push(JJ.generalProfileCompatibilityFlags >>> 8 & 255), ZJ.push(255 & JJ.generalProfileCompatibilityFlags), ZJ.push(...JJ.generalConstraintIndicatorFlags), ZJ.push(255 & JJ.generalLevelIdc), ZJ.push(240 | JJ.minSpatialSegmentationIdc >> 8 & 15), ZJ.push(255 & JJ.minSpatialSegmentationIdc), ZJ.push(252 | 3 & JJ.parallelismType), ZJ.push(252 | 3 & JJ.chromaFormatIdc), ZJ.push(248 | 7 & JJ.bitDepthLumaMinus8), ZJ.push(248 | 7 & JJ.bitDepthChromaMinus8), ZJ.push(JJ.avgFrameRate >> 8 & 255), ZJ.push(255 & JJ.avgFrameRate), ZJ.push((3 & JJ.constantFrameRate) << 6 | (7 & JJ.numTemporalLayers) << 3 | (1 & JJ.temporalIdNested) << 2 | 3 & JJ.lengthSizeMinusOne), ZJ.push(255 & JJ.arrays.length);
        for (const cJ of JJ.arrays) {
          ZJ.push((1 & cJ.arrayCompleteness) << 7 | 63 & cJ.nalUnitType), ZJ.push(cJ.nalUnits.length >> 8 & 255), ZJ.push(255 & cJ.nalUnits.length);
          for (const JJ of cJ.nalUnits) {
            ZJ.push(JJ.length >> 8 & 255), ZJ.push(255 & JJ.length);
            for (let cJ = 0; cJ < JJ.length; cJ++) ZJ.push(JJ[cJ])
          }
        }
        return new Uint8Array(ZJ)
      },
      YJ = JJ => {
        try {
          const ZJ = (0, sJ.md)(JJ);
          let cJ = 0;
          const eJ = ZJ.getUint8(cJ++),
            nJ = ZJ.getUint8(cJ++),
            WJ = nJ >> 6 & 3,
            PJ = nJ >> 5 & 1,
            xJ = 31 & nJ,
            FJ = ZJ.getUint32(cJ, !1);
          cJ += 4;
          const iJ = JJ.subarray(cJ, cJ + 6);
          cJ += 6;
          const hJ = ZJ.getUint8(cJ++),
            SJ = (15 & ZJ.getUint8(cJ++)) << 8 | ZJ.getUint8(cJ++),
            RJ = 3 & ZJ.getUint8(cJ++),
            CJ = 3 & ZJ.getUint8(cJ++),
            tJ = 7 & ZJ.getUint8(cJ++),
            gJ = 7 & ZJ.getUint8(cJ++),
            pJ = ZJ.getUint16(cJ, !1);
          cJ += 2;
          const qJ = ZJ.getUint8(cJ++),
            jJ = qJ >> 6 & 3,
            IJ = qJ >> 3 & 7,
            wJ = qJ >> 2 & 1,
            LJ = 3 & qJ,
            AJ = ZJ.getUint8(cJ++),
            bJ = [];
          for (let sJ = 0; sJ < AJ; sJ++) {
            const eJ = ZJ.getUint8(cJ++),
              sJ = eJ >> 7 & 1,
              nJ = 63 & eJ,
              WJ = ZJ.getUint16(cJ, !1);
            cJ += 2;
            const PJ = [];
            for (let xJ = 0; xJ < WJ; xJ++) {
              const eJ = ZJ.getUint16(cJ, !1);
              cJ += 2, PJ.push(JJ.subarray(cJ, cJ + eJ)), cJ += eJ
            }
            bJ.push({
              arrayCompleteness: sJ,
              nalUnitType: nJ,
              nalUnits: PJ
            })
          }
          return {
            configurationVersion: eJ,
            generalProfileSpace: WJ,
            generalTierFlag: PJ,
            generalProfileIdc: xJ,
            generalProfileCompatibilityFlags: FJ,
            generalConstraintIndicatorFlags: iJ,
            generalLevelIdc: hJ,
            minSpatialSegmentationIdc: SJ,
            parallelismType: RJ,
            chromaFormatIdc: CJ,
            bitDepthLumaMinus8: tJ,
            bitDepthChromaMinus8: gJ,
            avgFrameRate: pJ,
            constantFrameRate: jJ,
            numTemporalLayers: IJ,
            temporalIdNested: wJ,
            lengthSizeMinusOne: LJ,
            arrays: bJ
          }
        } catch (ZJ) {
          return nJ.e._error("Error deserializing HEVC Decoder Configuration Record:", ZJ), null
        }
      };
    var uJ;
    ! function(JJ) {
      JJ[JJ.audAllowed = 0] = "audAllowed", JJ[JJ.beforeFirstVcl = 1] = "beforeFirstVcl", JJ[JJ.afterFirstVcl = 2] = "afterFirstVcl", JJ[JJ.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", JJ[JJ.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(uJ || (uJ = {}));
    const OJ = {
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
      KJ = JJ => {
        const ZJ = new iJ.e(JJ);
        if (2 !== ZJ.readBits(2)) return null;
        const cJ = ZJ.readBits(1),
          nJ = (ZJ.readBits(1) << 1) + cJ;
        3 === nJ && ZJ.skipBits(1);
        if (1 === ZJ.readBits(1)) return null;
        if (0 !== ZJ.readBits(1)) return null;
        ZJ.skipBits(2);
        if (4817730 !== ZJ.readBits(24)) return null;
        let WJ = 8;
        if (nJ >= 2) {
          WJ = ZJ.readBits(1) ? 12 : 10
        }
        const PJ = ZJ.readBits(3);
        let xJ = 0,
          FJ = 0;
        if (7 !== PJ) {
          if (FJ = ZJ.readBits(1), 1 === nJ || 3 === nJ) {
            const JJ = ZJ.readBits(1),
              cJ = ZJ.readBits(1);
            xJ = JJ || cJ ? JJ && !cJ ? 2 : 1 : 3, ZJ.skipBits(1)
          } else xJ = 1
        } else xJ = 3, FJ = 1;
        const hJ = (ZJ.readBits(16) + 1) * (ZJ.readBits(16) + 1);
        let SJ = (0, sJ.mc)(eJ.u).level;
        for (const sJ of eJ.u)
          if (hJ <= sJ.maxPictureSize) {
            SJ = sJ.level;
            break
          } const RJ = OJ[PJ];
        return {
          profile: nJ,
          level: SJ,
          bitDepth: WJ,
          chromaSubsampling: xJ,
          videoFullRangeFlag: FJ,
          colourPrimaries: RJ?.colourPrimaries ?? 2,
          transferCharacteristics: RJ?.transferCharacteristics ?? 2,
          matrixCoefficients: RJ?.matrixCoefficients ?? 2
        }
      },
      lJ = function*(JJ) {
        const ZJ = new iJ.e(JJ),
          cJ = () => {
            let JJ = 0;
            for (let cJ = 0; cJ < 8; cJ++) {
              const eJ = ZJ.readAlignedByte();
              if (JJ += (127 & eJ) * 2 ** (7 * cJ), !(128 & eJ)) break;
              if (7 === cJ && 128 & eJ) return null
            }
            return JJ > 2 ** 32 - 1 ? null : JJ
          };
        for (; ZJ.getBitsLeft() >= 8;) {
          ZJ.skipBits(1);
          const eJ = ZJ.readBits(4),
            nJ = ZJ.readBits(1),
            WJ = ZJ.readBits(1);
          let PJ;
          if (ZJ.skipBits(1), nJ && ZJ.skipBits(8), WJ) {
            const JJ = cJ();
            if (null === JJ) return;
            PJ = JJ
          } else PJ = Math.floor(ZJ.getBitsLeft() / 8);
          (0, sJ.L)(ZJ.pos % 8 === 0), yield {
            type: eJ,
            data: JJ.subarray(ZJ.pos / 8, ZJ.pos / 8 + PJ)
          }, ZJ.skipBits(8 * PJ)
        }
      },
      NJ = JJ => {
        for (const {
            type: ZJ,
            data: cJ
          }
          of lJ(JJ)) {
          if (1 !== ZJ) continue;
          const JJ = new iJ.e(cJ),
            eJ = JJ.readBits(3),
            sJ = (JJ.readBits(1), JJ.readBits(1));
          let nJ = 0,
            WJ = 0,
            PJ = 0;
          if (sJ) nJ = JJ.readBits(5);
          else {
            let ZJ = 0;
            if (JJ.readBits(1)) {
              JJ.skipBits(32), JJ.skipBits(32);
              if (JJ.readBits(1)) {
                let ZJ = 0;
                for (; ZJ < 32 && !JJ.readBits(1);) ZJ++;
                ZJ < 32 && JJ.skipBits(ZJ)
              }
              ZJ = JJ.readBits(1), ZJ && (PJ = JJ.readBits(5), JJ.skipBits(32), JJ.skipBits(5), JJ.skipBits(5))
            }
            const cJ = JJ.readBits(1),
              eJ = JJ.readBits(5);
            for (let sJ = 0; sJ <= eJ; sJ++) {
              JJ.skipBits(12);
              const eJ = JJ.readBits(5);
              if (0 === sJ && (nJ = eJ), eJ > 7) {
                const ZJ = JJ.readBits(1);
                0 === sJ && (WJ = ZJ)
              }
              if (ZJ) {
                if (JJ.readBits(1)) {
                  const ZJ = PJ + 1;
                  JJ.skipBits(ZJ), JJ.skipBits(ZJ), JJ.skipBits(1)
                }
              }
              if (cJ) {
                JJ.readBits(1) && JJ.skipBits(4)
              }
            }
          }
          const xJ = JJ.readBits(4),
            FJ = JJ.readBits(4),
            hJ = xJ + 1;
          JJ.skipBits(hJ);
          const SJ = FJ + 1;
          JJ.skipBits(SJ);
          let RJ = 0;
          if (RJ = sJ ? 0 : JJ.readBits(1), RJ && (JJ.skipBits(4), JJ.skipBits(3)), JJ.skipBits(1), JJ.skipBits(1), JJ.skipBits(1), !sJ) {
            JJ.skipBits(1), JJ.skipBits(1), JJ.skipBits(1), JJ.skipBits(1);
            const ZJ = JJ.readBits(1);
            ZJ && (JJ.skipBits(1), JJ.skipBits(1));
            let cJ = 0;
            if (cJ = JJ.readBits(1) ? 2 : JJ.readBits(1), cJ > 0) {
              JJ.readBits(1) || JJ.skipBits(1)
            }
            ZJ && JJ.skipBits(3)
          }
          JJ.skipBits(1), JJ.skipBits(1), JJ.skipBits(1);
          const CJ = JJ.readBits(1);
          let tJ = 8;
          if (2 === eJ && CJ) {
            tJ = JJ.readBits(1) ? 12 : 10
          } else eJ <= 2 && (tJ = CJ ? 10 : 8);
          let gJ = 0;
          1 !== eJ && (gJ = JJ.readBits(1));
          let pJ = 2,
            qJ = 2,
            jJ = 2;
          JJ.readBits(1) && (pJ = JJ.readBits(8), qJ = JJ.readBits(8), jJ = JJ.readBits(8));
          let IJ = 0,
            wJ = 1,
            LJ = 1,
            AJ = 0;
          return gJ ? IJ = JJ.readBits(1) : 1 === pJ && 13 === qJ && 0 === jJ ? (IJ = 1, wJ = 0, LJ = 0) : (IJ = JJ.readBits(1), 0 === eJ ? (wJ = 1, LJ = 1) : 1 === eJ ? (wJ = 0, LJ = 0) : 12 === tJ ? (wJ = JJ.readBits(1), LJ = wJ ? JJ.readBits(1) : 0) : (wJ = 1, LJ = 0), wJ && LJ && (AJ = JJ.readBits(2))), {
            profile: eJ,
            level: nJ,
            tier: WJ,
            bitDepth: tJ,
            monochrome: gJ,
            chromaSubsamplingX: wJ,
            chromaSubsamplingY: LJ,
            chromaSamplePosition: AJ,
            videoFullRangeFlag: IJ,
            colourPrimaries: pJ,
            transferCharacteristics: qJ,
            matrixCoefficients: jJ
          }
        }
        return null
      },
      yJ = JJ => 2 !== JJ.colourPrimaries || 2 !== JJ.transferCharacteristics || 2 !== JJ.matrixCoefficients,
      DJ = JJ => {
        const ZJ = (0, sJ.md)(JJ),
          cJ = ZJ.getUint8(9),
          eJ = ZJ.getUint16(10, !0),
          nJ = ZJ.getUint32(12, !0),
          WJ = ZJ.getInt16(16, !0),
          PJ = ZJ.getUint8(18);
        let xJ = null;
        return PJ && (xJ = JJ.subarray(19, 21 + cJ)), {
          outputChannelCount: cJ,
          preSkip: eJ,
          inputSampleRate: nJ,
          outputGain: WJ,
          channelMappingFamily: PJ,
          channelMappingTable: xJ
        }
      },
      BJ = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      rJ = JJ => {
        const ZJ = JJ[0] >> 3,
          cJ = 3 & JJ[0];
        let eJ;
        return eJ = 0 === cJ ? 1 : 1 === cJ || 2 === cJ ? 2 : 63 & JJ[1], {
          durationInSamples: BJ[ZJ] * eJ
        }
      },
      mJ = JJ => {
        if (JJ.length < 7) throw new Error("Setup header is too short.");
        if (5 !== JJ[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...JJ.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const ZJ = JJ.length,
          cJ = new Uint8Array(ZJ);
        for (let iJ = 0; iJ < ZJ; iJ++) cJ[iJ] = JJ[ZJ - 1 - iJ];
        const eJ = new iJ.e(cJ);
        let sJ = 0;
        for (; eJ.getBitsLeft() > 97;)
          if (1 === eJ.readBits(1)) {
            sJ = eJ.pos;
            break
          } if (0 === sJ) throw new Error("Invalid Setup header: framing bit not found.");
        let nJ = 0,
          WJ = !1,
          PJ = 0;
        for (; eJ.getBitsLeft() >= 97;) {
          const JJ = eJ.pos,
            ZJ = eJ.readBits(8),
            cJ = eJ.readBits(16),
            sJ = eJ.readBits(16);
          if (ZJ > 63 || 0 !== cJ || 0 !== sJ) {
            eJ.pos = JJ;
            break
          }
          if (eJ.skipBits(1), nJ++, nJ > 64) break;
          eJ.clone().readBits(6) + 1 === nJ && (WJ = !0, PJ = nJ)
        }
        if (!WJ) throw new Error("Invalid Setup header: mode header not found.");
        if (PJ > 63) throw new Error(`Unsupported mode count: ${PJ}.`);
        const xJ = PJ;
        eJ.pos = 0, eJ.skipBits(sJ);
        const FJ = Array(xJ).fill(0);
        for (let iJ = xJ - 1; iJ >= 0; iJ--) eJ.skipBits(40), FJ[iJ] = eJ.readBits(1);
        return {
          modeBlockflags: FJ
        }
      },
      fJ = (JJ, ZJ, cJ) => {
        switch (JJ) {
          case "avc":
            for (const JJ of ((JJ, ZJ) => {
                if (ZJ.description) {
                  const cJ = 3 & (0, sJ.nd)(ZJ.description)[4];
                  return RJ(JJ, cJ + 1)
                }
                return SJ(JJ)
              })(cJ, ZJ)) {
              const ZJ = cJ[JJ.offset],
                eJ = CJ(ZJ);
              if (eJ >= xJ.NON_IDR_SLICE && eJ <= xJ.SLICE_DPC) return "delta";
              if (eJ === xJ.IDR) return "key";
              if (eJ === xJ.SEI && !(0, sJ.Db)()) {
                const ZJ = cJ.subarray(JJ.offset, JJ.offset + JJ.length),
                  eJ = tJ(ZJ);
                let nJ = 1;
                do {
                  let JJ = 0;
                  for (;;) {
                    const ZJ = eJ[nJ++];
                    if (void 0 === ZJ) break;
                    if (JJ += ZJ, ZJ < 255) break
                  }
                  let ZJ = 0;
                  for (;;) {
                    const JJ = eJ[nJ++];
                    if (void 0 === JJ) break;
                    if (ZJ += JJ, JJ < 255) break
                  }
                  if (JJ === 6) {
                    const JJ = new iJ.e(eJ);
                    JJ.pos = 8 * nJ;
                    const ZJ = (0, sJ.Ic)(JJ),
                      cJ = JJ.readBits(1);
                    if (0 === ZJ && 1 === cJ) return "key"
                  }
                  nJ += ZJ
                } while (nJ < eJ.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const JJ of EJ(cJ, ZJ)) {
              const ZJ = HJ(cJ[JJ.offset]);
              if (ZJ < FJ.BLA_W_LP) return "delta";
              if (ZJ <= FJ.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & cJ[0]) ? "key" : "delta";
          case "vp9": {
            const JJ = new iJ.e(cJ);
            if (2 !== JJ.readBits(2)) return null;
            const ZJ = JJ.readBits(1);
            3 === (JJ.readBits(1) << 1) + ZJ && JJ.skipBits(1);
            if (JJ.readBits(1)) return null;
            return 0 === JJ.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let JJ = !1;
            for (const {
                type: ZJ,
                data: eJ
              }
              of lJ(cJ))
              if (1 === ZJ) {
                const ZJ = new iJ.e(eJ);
                ZJ.skipBits(4), JJ = !!ZJ.readBits(1)
              } else if (3 === ZJ || 6 === ZJ || 7 === ZJ) {
              if (JJ) return "key";
              const ZJ = new iJ.e(eJ);
              if (ZJ.readBits(1)) return null;
              return 0 === ZJ.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, sJ.H)(JJ), (0, sJ.L)(!1)
        }
      };
    var XJ;
    ! function(JJ) {
      JJ[JJ.STREAMINFO = 0] = "STREAMINFO", JJ[JJ.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", JJ[JJ.PICTURE = 6] = "PICTURE"
    }(XJ || (XJ = {}));
    const UJ = (JJ, ZJ, cJ) => {
        const eJ = [JJ],
          nJ = sJ.id.encode(hJ.d);
        let WJ = new Uint8Array(4 + nJ.length),
          PJ = new DataView(WJ.buffer);
        PJ.setUint32(0, nJ.length, !0), WJ.set(nJ, 4), eJ.push(WJ);
        const xJ = [],
          FJ = (JJ, ZJ) => {
            const cJ = `${JJ}=${ZJ}`,
              nJ = sJ.id.encode(cJ);
            WJ = new Uint8Array(4 + nJ.length), PJ = new DataView(WJ.buffer), PJ.setUint32(0, nJ.length, !0), WJ.set(nJ, 4), eJ.push(WJ), xJ.push(JJ)
          };
        for (const {
            key: hJ,
            value: tJ
          }
          of(0, sJ.jc)(ZJ)) switch (hJ) {
          case "title":
            FJ("TITLE", tJ);
            break;
          case "description":
            FJ("DESCRIPTION", tJ);
            break;
          case "artist":
            FJ("ARTIST", tJ);
            break;
          case "album":
            FJ("ALBUM", tJ);
            break;
          case "albumArtist":
            FJ("ALBUMARTIST", tJ);
            break;
          case "genre":
            FJ("GENRE", tJ);
            break;
          case "date":
            FJ("DATE", tJ.toISOString().slice(0, 10));
            break;
          case "comment":
            FJ("COMMENT", tJ);
            break;
          case "lyrics":
            FJ("LYRICS", tJ);
            break;
          case "trackNumber":
            FJ("TRACKNUMBER", tJ.toString());
            break;
          case "tracksTotal":
            FJ("TRACKTOTAL", tJ.toString());
            break;
          case "discNumber":
            FJ("DISCNUMBER", tJ.toString());
            break;
          case "discsTotal":
            FJ("DISCTOTAL", tJ.toString());
            break;
          case "beatsPerMinute":
            FJ("BPM", tJ.toString());
            break;
          case "images":
            if (!cJ) break;
            for (const JJ of tJ) {
              const ZJ = "coverFront" === JJ.kind ? 3 : "coverBack" === JJ.kind ? 4 : 0,
                cJ = new Uint8Array(JJ.mimeType.length);
              for (let sJ = 0; sJ < JJ.mimeType.length; sJ++) cJ[sJ] = JJ.mimeType.charCodeAt(sJ);
              const eJ = sJ.id.encode(JJ.description ?? ""),
                nJ = new Uint8Array(8 + cJ.length + 4 + eJ.length + 16 + 4 + JJ.data.length),
                WJ = (0, sJ.md)(nJ);
              WJ.setUint32(0, ZJ, !1), WJ.setUint32(4, cJ.length, !1), nJ.set(cJ, 8), WJ.setUint32(8 + cJ.length, eJ.length, !1), nJ.set(eJ, 12 + cJ.length), WJ.setUint32(28 + cJ.length + eJ.length, JJ.data.length, !1), nJ.set(JJ.data, 32 + cJ.length + eJ.length);
              FJ("METADATA_BLOCK_PICTURE", (0, sJ.Q)(nJ))
            }
            break;
          case "raw":
            break;
          default:
            (0, sJ.H)(hJ)
        }
        if (ZJ.raw)
          for (const sJ in ZJ.raw) {
            const JJ = ZJ.raw[sJ] ?? ZJ.raw[sJ.toLowerCase()];
            if ("vendor" !== sJ && null != JJ && !xJ.includes(sJ))
              if ("string" === typeof JJ) FJ(sJ, JJ);
              else if (Array.isArray(JJ)) {
              if (JJ.every((JJ => "string" === typeof JJ)))
                for (const ZJ of JJ) FJ(sJ, ZJ)
            }
          }
        const iJ = new Uint8Array(4);
        (0, sJ.md)(iJ).setUint32(0, xJ.length, !0), eJ.splice(2, 0, iJ);
        const SJ = eJ.reduce(((JJ, ZJ) => JJ + ZJ.length), 0),
          RJ = new Uint8Array(SJ);
        let CJ = 0;
        for (const sJ of eJ) RJ.set(sJ, CJ), CJ += sJ.length;
        return RJ
      },
      TJ = JJ => {
        if (JJ.length < 7) return null;
        if (11 !== JJ[0] || 119 !== JJ[1]) return null;
        const ZJ = new iJ.e(JJ);
        ZJ.skipBits(16), ZJ.skipBits(16);
        const cJ = ZJ.readBits(2);
        if (3 === cJ) return null;
        const eJ = ZJ.readBits(6),
          sJ = ZJ.readBits(5);
        if (sJ > 8) return null;
        const nJ = ZJ.readBits(3),
          WJ = ZJ.readBits(3);
        0 !== (1 & WJ) && 1 !== WJ && ZJ.skipBits(2), 0 !== (4 & WJ) && ZJ.skipBits(2), 2 === WJ && ZJ.skipBits(2);
        return {
          fscod: cJ,
          bsid: sJ,
          bsmod: nJ,
          acmod: WJ,
          lfeon: ZJ.readBits(1),
          bitRateCode: Math.floor(eJ / 2)
        }
      },
      oJ = new Uint8Array([5, 4, 65, 67, 45, 51]),
      JZ = new Uint8Array([5, 4, 69, 65, 67, 51]),
      ZZ = [1, 2, 3, 6],
      cZ = JJ => {
        if (JJ.length < 6) return null;
        if (11 !== JJ[0] || 119 !== JJ[1]) return null;
        const ZJ = new iJ.e(JJ);
        ZJ.skipBits(16);
        const cJ = ZJ.readBits(2);
        if (ZJ.skipBits(3), 0 !== cJ && 2 !== cJ) return null;
        const eJ = ZJ.readBits(11),
          sJ = ZJ.readBits(2);
        let nJ, xJ = 0;
        3 === sJ ? (xJ = ZJ.readBits(2), nJ = 3) : nJ = ZJ.readBits(2);
        const FJ = ZJ.readBits(3),
          hJ = ZJ.readBits(1),
          SJ = ZJ.readBits(5);
        if (SJ < 11 || SJ > 16) return null;
        const RJ = ZZ[nJ];
        let CJ;
        CJ = sJ < 3 ? WJ[sJ] / 1e3 : PJ[xJ] / 1e3;
        return {
          dataRate: Math.round((eJ + 1) * CJ / (16 * RJ)),
          substreams: [{
            fscod: sJ,
            fscod2: xJ,
            bsid: SJ,
            bsmod: 0,
            acmod: FJ,
            lfeon: hJ,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      eZ = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      sZ = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      nZ = [16, 16, 20, 20, 0, 24, 24, 0],
      WZ = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      PZ = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      xZ = [32e3, 44100, 48e3, 0],
      FZ = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      iZ = [512, 1024, 2048, 4096],
      hZ = JJ => {
        const ZJ = SZ(JJ),
          cJ = (0, sJ.md)(JJ);
        let eJ = ZJ ? 4 * Math.ceil(ZJ.frameSize / 4) : 0,
          nJ = null;
        for (; eJ + 4 <= JJ.length && 1683496997 === cJ.getUint32(eJ);) {
          const ZJ = RZ(JJ.subarray(eJ));
          if (!ZJ) break;
          nJ ??= ZJ, eJ += ZJ.frameSize
        }
        if (ZJ) return {
          frameSize: nJ ? eJ : ZJ.frameSize,
          sampleRate: ZJ.sampleRate,
          numberOfChannels: ZJ.numberOfChannels,
          sampleCount: ZJ.sampleCount,
          channelLayout: ZJ.channelLayout,
          pcmResolution: ZJ.pcmResolution,
          bitRate: ZJ.bitRate,
          core: ZJ,
          hasExtensions: null !== nJ
        };
        if (!nJ?.asset) return null;
        const {
          asset: WJ
        } = nJ;
        return {
          frameSize: eJ,
          sampleRate: WJ.sampleRate,
          numberOfChannels: WJ.numberOfChannels,
          sampleCount: WJ.sampleCount,
          channelLayout: WJ.channelLayout,
          pcmResolution: WJ.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      SZ = JJ => {
        if (JJ.length < 18) return null;
        if (127 !== JJ[0] || 254 !== JJ[1] || 128 !== JJ[2] || 1 !== JJ[3]) return null;
        const ZJ = new iJ.e(JJ);
        if (ZJ.skipBits(32), ZJ.skipBits(1), 31 !== ZJ.readBits(5)) return null;
        const cJ = ZJ.readBits(1),
          eJ = ZJ.readBits(7) + 1;
        if (eJ % 8 !== 0) return null;
        const sJ = ZJ.readBits(14) + 1;
        if (sJ < 96) return null;
        const nJ = ZJ.readBits(6);
        if (nJ >= WZ.length) return null;
        const WJ = eZ[ZJ.readBits(4)];
        if (0 === WJ) return null;
        const PJ = sZ[ZJ.readBits(5)];
        if (0 !== ZJ.readBits(1)) return null;
        ZJ.skipBits(4), ZJ.skipBits(5);
        const xJ = ZJ.readBits(2);
        if (3 === xJ) return null;
        ZJ.skipBits(1), cJ && ZJ.skipBits(16), ZJ.skipBits(7);
        const FJ = nZ[ZJ.readBits(3)];
        if (0 === FJ) return null;
        const hJ = 0 !== xJ;
        return {
          frameSize: sJ,
          sampleRate: WJ,
          numberOfChannels: WZ[nJ] + (hJ ? 1 : 0),
          sampleCount: 32 * eJ,
          channelLayout: PZ[nJ] | (hJ ? 8 : 0),
          amode: nJ,
          lfePresent: hJ,
          bitRate: PJ,
          pcmResolution: FJ
        }
      },
      RZ = JJ => {
        if (JJ.length < 10) return null;
        if (100 !== JJ[0] || 88 !== JJ[1] || 32 !== JJ[2] || 37 !== JJ[3]) return null;
        const ZJ = new iJ.e(JJ);
        ZJ.skipBits(32), ZJ.skipBits(8);
        const cJ = ZJ.readBits(2),
          eJ = ZJ.readBits(1),
          nJ = 8 + 4 * eJ,
          WJ = 16 + 4 * eJ;
        ZJ.skipBits(nJ);
        const PJ = ZJ.readBits(WJ) + 1,
          xJ = {
            frameSize: PJ,
            asset: null
          };
        if (!ZJ.readBits(1)) return xJ;
        const FJ = xZ[ZJ.readBits(2)],
          hJ = 512 * (ZJ.readBits(3) + 1);
        ZJ.readBits(1) && ZJ.skipBits(36);
        const SJ = ZJ.readBits(3) + 1,
          RJ = ZJ.readBits(3) + 1,
          CJ = [];
        for (let sJ = 0; sJ < SJ; sJ++) CJ.push(ZJ.readBits(cJ + 1));
        for (const iJ of CJ) ZJ.skipBits(8 * (0, sJ.Ec)(iJ));
        if (ZJ.readBits(1)) {
          ZJ.skipBits(2);
          const JJ = ZJ.readBits(2) + 1 << 2,
            cJ = ZJ.readBits(2) + 1;
          ZJ.skipBits(cJ * JJ)
        }
        for (let sJ = 0; sJ < RJ; sJ++) ZJ.skipBits(WJ);
        ZJ.skipBits(9), ZJ.skipBits(3), ZJ.readBits(1) && ZJ.skipBits(4), ZJ.readBits(1) && ZJ.skipBits(24), ZJ.readBits(1) && ZJ.skipBits(8 * (ZJ.readBits(10) + 1));
        const tJ = ZJ.readBits(5) + 1,
          gJ = FZ[ZJ.readBits(4)],
          pJ = ZJ.readBits(8) + 1;
        let qJ = 0;
        if (ZJ.readBits(1) && (pJ > 2 && ZJ.skipBits(1), pJ > 6 && ZJ.skipBits(1), ZJ.readBits(1))) {
          const JJ = ZJ.readBits(2) + 1 << 2;
          qJ = ZJ.readBits(JJ)
        }
        return 0 === FJ || ZJ.getBitsLeft() < 0 ? xJ : {
          frameSize: PJ,
          asset: {
            sampleRate: gJ,
            numberOfChannels: pJ,
            sampleCount: Math.round(hJ * gJ / FJ),
            channelLayout: qJ,
            pcmResolution: tJ
          }
        }
      },
      CZ = JJ => {
        const ZJ = new Uint8Array(20),
          cJ = (0, sJ.md)(ZJ);
        cJ.setUint32(0, JJ.sampleRate), cJ.setUint32(4, JJ.bitRate), cJ.setUint32(8, JJ.bitRate), ZJ[12] = JJ.pcmResolution;
        const eJ = JJ.core && !JJ.hasExtensions ? 1 : 0,
          nJ = new iJ.e(ZJ);
        return nJ.seekToByte(13), nJ.writeBits(2, Math.max(iZ.indexOf(JJ.sampleCount), 0)), nJ.writeBits(5, eJ), nJ.writeBits(1, JJ.core?.lfePresent ? 1 : 0), nJ.writeBits(6, JJ.core?.amode ?? 0), nJ.writeBits(14, JJ.core ? JJ.core.frameSize - 1 : 0), nJ.writeBits(1, 0), nJ.writeBits(3, 0), nJ.writeBits(16, JJ.channelLayout), nJ.writeBits(1, 0), nJ.writeBits(1, 0), nJ.writeBits(1, 0), nJ.writeBits(5, 0), ZJ
      }
  },
  41549: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      $: () => OJ,
      C: () => jJ,
      G: () => LJ,
      H: () => wJ,
      L: () => IJ,
      O: () => zJ,
      S: () => vJ,
      U: () => aJ,
      V: () => HJ,
      Z: () => uJ,
      c: () => xJ,
      db: () => MJ,
      e: () => iJ,
      h: () => PJ,
      l: () => bJ,
      o: () => WJ,
      r: () => FJ,
      t: () => nJ,
      u: () => SJ,
      y: () => AJ
    });
    var eJ = cJ(41556),
      sJ = cJ(41520);
    const nJ = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      WJ = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      PJ = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      xJ = [...PJ, ...WJ],
      FJ = ["webvtt"],
      iJ = [{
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
      hJ = [{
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
      SJ = [{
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
      RJ = [{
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
      CJ = ".01.01.01.01.00",
      tJ = ".0.110.01.01.01.0",
      gJ = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      pJ = ["dtsc", "dtsh", "dtsl", "dtse"],
      qJ = [{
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
      jJ = (JJ, ZJ, cJ, eJ, nJ) => {
        if ("avc" === JJ) {
          const JJ = 100,
            nJ = Math.ceil(ZJ / 16) * Math.ceil(cJ / 16),
            WJ = iJ.find((JJ => nJ <= JJ.maxMacroblocks && eJ <= JJ.maxBitrate)) ?? (0, sJ.mc)(iJ),
            PJ = WJ ? WJ.level : 0;
          return `avc1.${JJ.toString(16).padStart(2,"0")}${"00"}${PJ.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === JJ) {
          const JJ = "",
            nJ = 1,
            WJ = "6",
            PJ = ZJ * cJ,
            xJ = hJ.find((JJ => PJ <= JJ.maxPictureSize && eJ <= JJ.maxBitrate)) ?? (0, sJ.mc)(hJ),
            FJ = "B0";
          return `hev1.${JJ}${nJ}.${WJ}.${xJ.tier}${xJ.level}.${FJ}`
        }
        if ("vp8" === JJ) return "vp8";
        if ("vp9" === JJ) {
          const JJ = ZJ * cJ,
            nJ = "08";
          return `vp09.${"00"}.${(SJ.find((ZJ=>JJ<=ZJ.maxPictureSize&&eJ<=ZJ.maxBitrate))??(0,sJ.mc)(SJ)).level.toString().padStart(2,"0")}.${nJ}`
        }
        if ("av1" === JJ) {
          const JJ = 0,
            nJ = ZJ * cJ,
            WJ = RJ.find((JJ => nJ <= JJ.maxPictureSize && eJ <= JJ.maxBitrate)) ?? (0, sJ.mc)(RJ),
            PJ = "08";
          return `av01.${JJ}.${WJ.level.toString().padStart(2,"0")}${WJ.tier}.${PJ}`
        }
        if ("prores" === JJ) {
          const JJ = 2073600,
            sJ = Math.pow(ZJ * cJ / JJ, .95),
            WJ = qJ.filter((JJ => JJ.alpha === nJ));
          let PJ = WJ[0].fourCc,
            xJ = 1 / 0;
          for (const {
              fourCc: ZJ,
              bitrate: cJ
            }
            of WJ) {
            const JJ = Math.abs(cJ * sJ - eJ);
            JJ < xJ && (xJ = JJ, PJ = ZJ)
          }
          return PJ
        }
        throw (0, sJ.H)(JJ), new TypeError(`Unhandled codec '${String(JJ)}'.`)
      },
      IJ = JJ => {
        const ZJ = JJ.split(".");
        return [1, 1, Number(ZJ[1]), 2, 1, Number(ZJ[2]), 3, 1, Number(ZJ[3]), 4, 1, ZJ[4] ? Number(ZJ[4]) : 1]
      },
      wJ = JJ => {
        const ZJ = JJ.split("."),
          cJ = Number(ZJ[1]),
          eJ = ZJ[2],
          sJ = (cJ << 5) + Number(eJ.slice(0, -1)),
          nJ = "H" === eJ.slice(-1) ? 1 : 0,
          WJ = Number(ZJ[3]);
        return [129, sJ, (nJ << 7) + ((8 === WJ ? 0 : 1) << 6) + ((12 === WJ ? 1 : 0) << 5) + ((ZJ[4] ? Number(ZJ[4]) : 0) << 4) + ((ZJ[5] ? Number(ZJ[5][0]) : 1) << 3) + ((ZJ[5] ? Number(ZJ[5][1]) : 1) << 2) + (ZJ[5] ? Number(ZJ[5][2]) : 0), 0]
      },
      LJ = JJ => {
        const {
          codec: ZJ,
          codecDescription: cJ,
          colorSpace: nJ,
          avcCodecInfo: WJ,
          hevcCodecInfo: PJ,
          vp9CodecInfo: xJ,
          av1CodecInfo: FJ,
          proresFormat: iJ
        } = JJ;
        if ("avc" === ZJ) {
          if ((0, sJ.L)(null !== JJ.avcType), WJ) {
            const ZJ = new Uint8Array([WJ.avcProfileIndication, WJ.profileCompatibility, WJ.avcLevelIndication]);
            return `avc${JJ.avcType}.${(0,sJ.R)(ZJ)}`
          }
          if (!cJ || cJ.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${JJ.avcType}.${(0,sJ.R)(cJ.subarray(1,4))}`
        }
        if ("hevc" === ZJ) {
          let JJ, ZJ, eJ, nJ, WJ, xJ;
          if (PJ) JJ = PJ.generalProfileSpace, ZJ = PJ.generalProfileIdc, eJ = (0, sJ.Kc)(PJ.generalProfileCompatibilityFlags), nJ = PJ.generalTierFlag, WJ = PJ.generalLevelIdc, xJ = [...PJ.generalConstraintIndicatorFlags];
          else {
            if (!cJ || cJ.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const PJ = (0, sJ.md)(cJ),
              FJ = PJ.getUint8(1);
            JJ = FJ >> 6 & 3, ZJ = 31 & FJ, eJ = (0, sJ.Kc)(PJ.getUint32(2)), nJ = FJ >> 5 & 1, WJ = PJ.getUint8(12), xJ = [];
            for (let JJ = 0; JJ < 6; JJ++) xJ.push(PJ.getUint8(6 + JJ))
          }
          let FJ = "hev1.";
          for (FJ += ["", "A", "B", "C"][JJ] + ZJ, FJ += ".", FJ += eJ.toString(16).toUpperCase(), FJ += ".", FJ += 0 === nJ ? "L" : "H", FJ += WJ; xJ.length > 0 && 0 === xJ[xJ.length - 1];) xJ.pop();
          return xJ.length > 0 && (FJ += ".", FJ += xJ.map((JJ => JJ.toString(16).toUpperCase())).join(".")), FJ
        }
        if ("vp8" === ZJ) return "vp8";
        if ("vp9" === ZJ) {
          if (!xJ) {
            const ZJ = JJ.width * JJ.height;
            let cJ = (0, sJ.mc)(SJ).level;
            for (const JJ of SJ)
              if (ZJ <= JJ.maxPictureSize) {
                cJ = JJ.level;
                break
              } return `vp09.00.${cJ.toString().padStart(2,"0")}.08`
          }
          let ZJ = `vp09.${xJ.profile.toString().padStart(2,"0")}.${xJ.level.toString().padStart(2,"0")}.${xJ.bitDepth.toString().padStart(2,"0")}.${xJ.chromaSubsampling.toString().padStart(2,"0")}`;
          return ZJ += `.${xJ.colourPrimaries.toString().padStart(2,"0")}.${xJ.transferCharacteristics.toString().padStart(2,"0")}.${xJ.matrixCoefficients.toString().padStart(2,"0")}.${xJ.videoFullRangeFlag.toString().padStart(2,"0")}`, ZJ.endsWith(CJ) && (ZJ = ZJ.slice(0, -15)), ZJ
        }
        if ("av1" === ZJ) {
          if (!FJ) {
            const ZJ = JJ.width * JJ.height;
            let cJ = (0, sJ.mc)(SJ).level;
            for (const JJ of SJ)
              if (ZJ <= JJ.maxPictureSize) {
                cJ = JJ.level;
                break
              } return `av01.0.${cJ.toString().padStart(2,"0")}M.08`
          }
          const ZJ = FJ.profile,
            cJ = FJ.level.toString().padStart(2, "0"),
            WJ = FJ.tier ? "H" : "M",
            PJ = FJ.bitDepth.toString().padStart(2, "0"),
            xJ = FJ.monochrome ? "1" : "0",
            iJ = 100 * FJ.chromaSubsamplingX + 10 * FJ.chromaSubsamplingY + 1 * (FJ.chromaSubsamplingX && FJ.chromaSubsamplingY ? FJ.chromaSamplePosition : 0);
          let hJ, RJ, CJ, gJ;
          (0, eJ.r)(FJ) ? (hJ = FJ.colourPrimaries, RJ = FJ.transferCharacteristics, CJ = FJ.matrixCoefficients, gJ = FJ.videoFullRangeFlag) : (hJ = nJ?.primaries ? sJ.f[nJ.primaries] : 1, RJ = nJ?.transfer ? sJ.x[nJ.transfer] : 1, CJ = nJ?.matrix ? sJ.p[nJ.matrix] : 1, gJ = nJ?.fullRange ? 1 : 0);
          let pJ = `av01.${ZJ}.${cJ}${WJ}.${PJ}`;
          return pJ += `.${xJ}.${iJ.toString().padStart(3,"0")}`, pJ += `.${hJ.toString().padStart(2,"0")}`, pJ += `.${RJ.toString().padStart(2,"0")}`, pJ += `.${CJ.toString().padStart(2,"0")}`, pJ += `.${gJ}`, pJ.endsWith(tJ) && (pJ = pJ.slice(0, -17)), pJ
        }
        if ("prores" === ZJ) return iJ ?? "apch";
        throw null !== ZJ && (0, sJ.H)(ZJ), new TypeError(`Unhandled codec '${ZJ}'.`)
      },
      AJ = (JJ, ZJ, cJ) => {
        if ("aac" === JJ) return ZJ >= 2 && cJ <= 24e3 ? "mp4a.40.29" : cJ <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === JJ) return "mp3";
        if ("opus" === JJ) return "opus";
        if ("vorbis" === JJ) return "vorbis";
        if ("flac" === JJ) return "flac";
        if ("ac3" === JJ) return "ac-3";
        if ("eac3" === JJ) return "ec-3";
        if ("dts" === JJ) return "dtsc";
        if (WJ.includes(JJ)) return JJ;
        throw new TypeError(`Unhandled codec '${JJ}'.`)
      },
      bJ = 48e3,
      EJ = /^pcm-([usf])(\d+)(be)?$/,
      HJ = JJ => {
        if ((0, sJ.L)(WJ.includes(JJ)), "ulaw" === JJ) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === JJ) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const ZJ = EJ.exec(JJ);
        let cJ;
        (0, sJ.L)(ZJ), cJ = "u" === ZJ[1] ? "unsigned" : "s" === ZJ[1] ? "signed" : "float";
        return {
          dataType: cJ,
          sampleSize: Number(ZJ[2]) / 8,
          littleEndian: "be" !== ZJ[3],
          silentValue: "pcm-u8" === JJ ? 128 : 0
        }
      },
      aJ = JJ => JJ.startsWith("avc1") || JJ.startsWith("avc3") ? "avc" : JJ.startsWith("hev1") || JJ.startsWith("hvc1") ? "hevc" : "vp8" === JJ ? "vp8" : JJ.startsWith("vp09") ? "vp9" : JJ.startsWith("av01") ? "av1" : gJ.includes(JJ) ? "prores" : "mp3" === JJ || "mp4a.69" === JJ || "mp4a.6B" === JJ || "mp4a.6b" === JJ || "mp4a.40.34" === JJ ? "mp3" : JJ.startsWith("mp4a.40.") || "mp4a.67" === JJ ? "aac" : "opus" === JJ || "Opus" === JJ ? "opus" : "vorbis" === JJ ? "vorbis" : "flac" === JJ ? "flac" : "ac-3" === JJ || "ac3" === JJ ? "ac3" : "ec-3" === JJ || "eac3" === JJ ? "eac3" : pJ.includes(JJ) ? "dts" : "ulaw" === JJ ? "ulaw" : "alaw" === JJ ? "alaw" : EJ.test(JJ) ? JJ : "webvtt" === JJ ? "webvtt" : null,
      vJ = JJ => "avc" === JJ ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === JJ ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      zJ = JJ => "aac" === JJ ? {
        aac: {
          format: "aac"
        }
      } : "opus" === JJ ? {
        opus: {
          format: "opus"
        }
      } : {},
      QJ = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...gJ],
      VJ = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      GJ = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      kJ = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      dJ = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      MJ = (JJ, ZJ) => {
        if (!JJ) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof JJ) throw new TypeError("Video chunk metadata must be an object.");
        if (!JJ.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof JJ.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof JJ.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!QJ.some((ZJ => JJ.decoderConfig.codec.startsWith(ZJ)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(JJ.decoderConfig.codedWidth) || JJ.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(JJ.decoderConfig.codedHeight) || JJ.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== JJ.decoderConfig.displayAspectWidth && (!Number.isInteger(JJ.decoderConfig.displayAspectWidth) || JJ.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== JJ.decoderConfig.displayAspectHeight && (!Number.isInteger(JJ.decoderConfig.displayAspectHeight) || JJ.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== JJ.decoderConfig.displayAspectWidth !== (void 0 !== JJ.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== JJ.decoderConfig.description && !(0, sJ.Cb)(JJ.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== JJ.decoderConfig.colorSpace) {
          const {
            colorSpace: ZJ
          } = JJ.decoderConfig;
          if ("object" !== typeof ZJ) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const cJ = Object.keys(sJ.f);
          if (null != ZJ.primaries && !cJ.includes(ZJ.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${cJ.join(", ")}.`);
          const eJ = Object.keys(sJ.x);
          if (null != ZJ.transfer && !eJ.includes(ZJ.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${eJ.join(", ")}.`);
          const nJ = Object.keys(sJ.p);
          if (null != ZJ.matrix && !nJ.includes(ZJ.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${nJ.join(", ")}.`);
          if (null != ZJ.fullRange && "boolean" !== typeof ZJ.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (JJ.decoderConfig.codec.startsWith("avc1") || JJ.decoderConfig.codec.startsWith("avc3")) {
          if (!VJ.test(JJ.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (JJ.decoderConfig.codec.startsWith("hev1") || JJ.decoderConfig.codec.startsWith("hvc1")) {
          if (!GJ.test(JJ.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (JJ.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== JJ.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (JJ.decoderConfig.codec.startsWith("vp09")) {
          if (!kJ.test(JJ.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (JJ.decoderConfig.codec.startsWith("av01")) {
          if (!dJ.test(JJ.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (gJ.some((ZJ => JJ.decoderConfig.codec.startsWith(ZJ))) && !gJ.some((ZJ => JJ.decoderConfig.codec === ZJ))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${gJ.join(", ")}.`);
        if (null !== ZJ && aJ(JJ.decoderConfig.codec) !== ZJ) throw new TypeError(`Video chunk metadata decoder configuration codec string '${JJ.decoderConfig.codec}' does not fit to the track codec '${ZJ}'.`)
      },
      YJ = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      uJ = (JJ, ZJ) => {
        if (!JJ) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof JJ) throw new TypeError("Audio chunk metadata must be an object.");
        if (!JJ.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof JJ.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof JJ.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!YJ.some((ZJ => JJ.decoderConfig.codec.startsWith(ZJ)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(JJ.decoderConfig.sampleRate) || JJ.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(JJ.decoderConfig.numberOfChannels) || JJ.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== JJ.decoderConfig.description && !(0, sJ.Cb)(JJ.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (JJ.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== JJ.decoderConfig.codec && "mp4a.6B" !== JJ.decoderConfig.codec && "mp4a.6b" !== JJ.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(JJ.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (JJ.decoderConfig.codec.startsWith("mp3") || JJ.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== JJ.decoderConfig.codec && "mp4a.69" !== JJ.decoderConfig.codec && "mp4a.6B" !== JJ.decoderConfig.codec && "mp4a.6b" !== JJ.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (JJ.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== JJ.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (JJ.decoderConfig.description && JJ.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (JJ.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== JJ.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!JJ.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (JJ.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== JJ.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const ZJ = 42;
          if (!JJ.decoderConfig.description || JJ.decoderConfig.description.byteLength < ZJ) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (JJ.decoderConfig.codec.startsWith("ac-3") || JJ.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== JJ.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (JJ.decoderConfig.codec.startsWith("ec-3") || JJ.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== JJ.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (JJ.decoderConfig.codec.startsWith("dts")) {
          if (!pJ.includes(JJ.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${pJ.join(", ")}.`)
        } else if ((JJ.decoderConfig.codec.startsWith("pcm") || JJ.decoderConfig.codec.startsWith("ulaw") || JJ.decoderConfig.codec.startsWith("alaw")) && !WJ.includes(JJ.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${WJ.join(", ")}).`);
        if (null !== ZJ && aJ(JJ.decoderConfig.codec) !== ZJ) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${JJ.decoderConfig.codec}' does not fit to the track codec '${ZJ}'.`)
      },
      OJ = JJ => {
        if (!JJ) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof JJ) throw new TypeError("Subtitle metadata must be an object.");
        if (!JJ.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof JJ.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof JJ.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  41604: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => SJ,
      h: () => hJ,
      k: () => pJ,
      o: () => xJ,
      q: () => qJ,
      t: () => FJ,
      x: () => WJ
    });
    var eJ = cJ(41549),
      sJ = cJ(41520),
      nJ = cJ(41610);
    new Map, new Map;
    const WJ = JJ => {
        if (!JJ || "object" !== typeof JJ) throw new TypeError("Encoding config must be an object.");
        if (!eJ.t.includes(JJ.codec)) throw new TypeError(`Invalid video codec '${JJ.codec}'. Must be one of: ${eJ.t.join(", ")}.`);
        const ZJ = JJ.bitrate;
        if (void 0 === JJ.quality && void 0 === ZJ) throw new TypeError("config.quality must be provided.");
        if (void 0 !== JJ.quality && void 0 !== ZJ) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== JJ.quality && !(JJ.quality instanceof SJ)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== ZJ && !(ZJ instanceof SJ) && (!Number.isInteger(ZJ) || ZJ <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== JJ.keyFrameInterval && (!Number.isFinite(JJ.keyFrameInterval) || JJ.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== JJ.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(JJ.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== JJ.transform) {
          if ("object" !== typeof JJ.transform || !JJ.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== JJ.transform.width && (!Number.isInteger(JJ.transform.width) || JJ.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== JJ.transform.height && (!Number.isInteger(JJ.transform.height) || JJ.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== JJ.transform.fit && !["fill", "contain", "cover"].includes(JJ.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== JJ.transform.width && void 0 !== JJ.transform.height && void 0 === JJ.transform.fit && !["fill", "contain", "cover"].includes(JJ.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== JJ.transform.fit && ["fill", "contain", "cover"].includes(JJ.sizeChangeBehavior) && JJ.transform.fit !== JJ.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== JJ.transform.rotate && ![0, 90, 180, 270].includes(JJ.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== JJ.transform.flip && "boolean" !== typeof JJ.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== JJ.transform.crop && (0, nJ.m)(JJ.transform.crop, "config.transform."), void 0 !== JJ.transform.process && "function" !== typeof JJ.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== JJ.transform.frameRate && (!Number.isFinite(JJ.transform.frameRate) || JJ.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== JJ.transform.force && "boolean" !== typeof JJ.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== JJ.onEncodedPacket && "function" !== typeof JJ.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== JJ.onEncoderConfig && "function" !== typeof JJ.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== JJ.onEncodedSample && "function" !== typeof JJ.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        PJ(JJ.codec, JJ)
      },
      PJ = (JJ, ZJ) => {
        if (!ZJ || "object" !== typeof ZJ) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== ZJ.alpha && !["discard", "keep"].includes(ZJ.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const cJ = ZJ.bitrateMode;
        if (void 0 !== cJ && !["constant", "variable"].includes(cJ)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== ZJ.latencyMode && !["quality", "realtime"].includes(ZJ.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== ZJ.fullCodecString && "string" !== typeof ZJ.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== ZJ.fullCodecString && (0, eJ.U)(ZJ.fullCodecString) !== JJ) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${JJ}).`);
        if (void 0 !== ZJ.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(ZJ.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== ZJ.scalabilityMode && "string" !== typeof ZJ.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== ZJ.contentHint && "string" !== typeof ZJ.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      xJ = JJ => {
        const ZJ = JJ.bitrateMode,
          cJ = JJ.quality._toVideoRateControl(JJ.codec, JJ.width, JJ.height, ZJ),
          nJ = (ZJ, cJ, sJ) => ({
            codec: JJ.fullCodecString ?? (0, eJ.C)(JJ.codec, JJ.width, JJ.height, sJ, "keep" === JJ.alpha),
            width: JJ.width,
            height: JJ.height,
            displayWidth: JJ.squarePixelWidth,
            displayHeight: JJ.squarePixelHeight,
            bitrate: ZJ,
            bitrateMode: cJ,
            alpha: JJ.alpha ?? "discard",
            framerate: JJ.framerate,
            latencyMode: JJ.latencyMode,
            hardwareAcceleration: JJ.hardwareAcceleration,
            scalabilityMode: JJ.scalabilityMode,
            contentHint: JJ.contentHint,
            ...(0, eJ.S)(JJ.codec)
          }),
          WJ = [];
        return null !== cJ.quantizer && WJ.push({
          config: nJ(void 0, "quantizer", cJ.bitrate),
          quantizer: cJ.quantizer
        }), "quantizer" !== cJ.bitrateMode && WJ.push({
          config: nJ(cJ.bitrate, cJ.bitrateMode, cJ.bitrate),
          quantizer: null
        }), (0, sJ.L)(WJ.length > 0), WJ
      },
      FJ = JJ => {
        if (!JJ || "object" !== typeof JJ) throw new TypeError("Encoding config must be an object.");
        if (!eJ.c.includes(JJ.codec)) throw new TypeError(`Invalid audio codec '${JJ.codec}'. Must be one of: ${eJ.c.join(", ")}.`);
        const ZJ = JJ.bitrate;
        if (void 0 === JJ.quality && void 0 === ZJ && !eJ.o.includes(JJ.codec) && "flac" !== JJ.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== JJ.quality && void 0 !== ZJ) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== JJ.quality && !(JJ.quality instanceof SJ)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== ZJ && !(ZJ instanceof SJ) && (!Number.isInteger(ZJ) || ZJ <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== JJ.transform) {
          if ("object" !== typeof JJ.transform || !JJ.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== JJ.transform.numberOfChannels && (!Number.isInteger(JJ.transform.numberOfChannels) || JJ.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== JJ.transform.sampleRate && (!Number.isInteger(JJ.transform.sampleRate) || JJ.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== JJ.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(JJ.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== JJ.transform.process && "function" !== typeof JJ.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== JJ.onEncodedPacket && "function" !== typeof JJ.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== JJ.onEncoderConfig && "function" !== typeof JJ.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== JJ.onEncodedSample && "function" !== typeof JJ.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        iJ(JJ.codec, JJ)
      },
      iJ = (JJ, ZJ) => {
        if (!ZJ || "object" !== typeof ZJ) throw new TypeError("Encoding options must be an object.");
        const cJ = ZJ.bitrateMode;
        if (void 0 !== cJ && !["constant", "variable"].includes(cJ)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== ZJ.fullCodecString && "string" !== typeof ZJ.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== ZJ.fullCodecString && (0, eJ.U)(ZJ.fullCodecString) !== JJ) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${JJ}).`)
      },
      hJ = JJ => {
        const ZJ = JJ.bitrateMode;
        return {
          codec: JJ.fullCodecString ?? (0, eJ.y)(JJ.codec, JJ.numberOfChannels, JJ.sampleRate),
          numberOfChannels: JJ.numberOfChannels,
          sampleRate: JJ.sampleRate,
          bitrate: JJ.quality?._toAudioBitrate(JJ.codec),
          bitrateMode: JJ.quality?._bitrateMode ?? ZJ,
          ...(0, eJ.O)(JJ.codec)
        }
      };
    class SJ {
      constructor(JJ) {
        if ("number" !== typeof JJ && "string" !== typeof JJ || (JJ = {
            quality: JJ
          }), !JJ || "object" !== typeof JJ) throw new TypeError("options must be an object.");
        if (void 0 !== JJ.bitrateMode && !["constant", "variable"].includes(JJ.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in JJ) {
          if ("string" === typeof JJ.quality ? !(JJ.quality in RJ) : "number" !== typeof JJ.quality || Number.isNaN(JJ.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== JJ.preferBitrate && "boolean" !== typeof JJ.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in JJ || "quantizer" in JJ) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof JJ.quality ? RJ[JJ.quality] : JJ.quality, this._preferBitrate = JJ.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== JJ.bitrate && (!Number.isInteger(JJ.bitrate) || JJ.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== JJ.quantizer && (!Number.isInteger(JJ.quantizer) || JJ.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === JJ.bitrate && void 0 === JJ.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in JJ) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = JJ.bitrate, this._quantizer = JJ.quantizer
        }
        this._bitrateMode = JJ.bitrateMode
      }
      _toVideoRateControl(JJ, ZJ, cJ, eJ) {
        const nJ = CJ[JJ];
        let WJ, PJ = null,
          xJ = this._bitrateMode ?? eJ ?? "variable";
        if (void 0 !== this._quantizer) {
          if (nJ)
            if (this._quantizer < nJ.min || this._quantizer > nJ.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${JJ}'; must be between ${nJ.min} and ${nJ.max}.`)
            } else PJ = this._quantizer, void 0 === this._bitrate && (xJ = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${JJ}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && nJ && !this._preferBitrate && ((0, sJ.L)(void 0 !== this._quality), PJ = (0, sJ.Y)(Math.round((0, sJ.pc)(nJ.worst, nJ.best, this._quality)), nJ.min, nJ.max));
        if (void 0 !== this._bitrate) WJ = this._bitrate;
        else {
          let eJ = this._quality;
          void 0 === eJ && ((0, sJ.L)(null !== PJ && nJ), eJ = (0, sJ.Y)((PJ - nJ.worst) / (nJ.best - nJ.worst), 0, 1)), WJ = gJ(JJ, ZJ, cJ, tJ(eJ))
        }
        return {
          quantizer: PJ,
          bitrate: WJ,
          bitrateMode: xJ
        }
      }
      _toVideoBitrate(JJ, ZJ, cJ) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, sJ.L)(void 0 !== this._quality), gJ(JJ, ZJ, cJ, tJ(this._quality)))
      }
      _toAudioBitrate(JJ) {
        if (eJ.o.includes(JJ) || "flac" === JJ) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const ZJ = tJ(this._quality),
          cJ = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [JJ];
        if (!cJ) throw new Error(`Unhandled codec: ${JJ}`);
        let sJ = cJ * ZJ;
        if ("aac" === JJ) {
          sJ = [96e3, 128e3, 16e4, 192e3].reduce(((JJ, ZJ) => Math.abs(ZJ - sJ) < Math.abs(JJ - sJ) ? ZJ : JJ))
        } else if ("opus" === JJ || "vorbis" === JJ) sJ = Math.max(6e3, sJ);
        else if ("mp3" === JJ) {
          sJ = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((JJ, ZJ) => Math.abs(ZJ - sJ) < Math.abs(JJ - sJ) ? ZJ : JJ))
        }
        return 1e3 * Math.round(sJ / 1e3)
      }
    }
    const RJ = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      CJ = {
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
      tJ = JJ => .3 * Math.exp(2.5538 * JJ),
      gJ = (JJ, ZJ, cJ, eJ) => {
        const sJ = ZJ * cJ,
          nJ = 3e6,
          WJ = nJ * Math.pow(sJ / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [JJ] * eJ;
        return 1e3 * Math.ceil(WJ / 1e3)
      },
      pJ = (JJ, ZJ) => "avc" === JJ ? {
        avc: {
          quantizer: ZJ
        }
      } : "hevc" === JJ ? {
        hevc: {
          quantizer: ZJ
        }
      } : "vp9" === JJ ? {
        vp9: {
          quantizer: ZJ
        }
      } : "av1" === JJ ? {
        av1: {
          quantizer: ZJ
        }
      } : void(0, sJ.L)(!1),
      qJ = (JJ, ZJ) => void 0 !== JJ ? JJ : void 0 !== ZJ ? ZJ instanceof SJ ? ZJ : new SJ({
        bitrate: ZJ
      }) : void 0
  },
  41562: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ
    });
    var eJ, sJ = cJ(41520);
    ! function(JJ) {
      JJ[JJ.Silent = 0] = "Silent", JJ[JJ.Errors = 1] = "Errors", JJ[JJ.Warnings = 2] = "Warnings", JJ[JJ.Info = 3] = "Info"
    }(eJ || (eJ = {}));
    class nJ {
      constructor() {}
      static get level() {
        return nJ._level
      }
      static set level(JJ) {
        if (JJ !== eJ.Silent && JJ !== eJ.Errors && JJ !== eJ.Warnings && JJ !== eJ.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        nJ._level = JJ
      }
      static get _emitter() {
        return nJ._emitterInstance ??= new sJ.j
      }
      static on(JJ, ZJ, cJ) {
        return nJ._emitter.on(JJ, ZJ, cJ)
      }
      static _error() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        nJ._emitter._emit("error", ZJ), nJ._level >= eJ.Errors && console.error(...ZJ)
      }
      static _warn() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        nJ._emitter._emit("warn", ZJ), nJ._level >= eJ.Warnings && console.warn(...ZJ)
      }
      static _info() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        nJ._emitter._emit("info", ZJ), nJ._level >= eJ.Info && console.info(...ZJ)
      }
    }
    nJ._level = eJ.Info, nJ._emitterInstance = null
  },
  41617: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => FJ,
      h: () => iJ,
      j: () => xJ,
      l: () => hJ,
      p: () => WJ
    });
    cJ(41535);
    var eJ = cJ(41549);
    cJ(41520), cJ(41573);
    var sJ = cJ(41595);
    cJ(41610), cJ(41604);
    cJ(41556), cJ(41562), "function" === typeof SuppressedError && SuppressedError;
    class nJ {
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
      async _flushAndClose(JJ) {}
      close() {
        if (this._closingPromise) return;
        const JJ = this._connectedTrack;
        if (!JJ) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === JJ.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== JJ.output.state && "finalized" !== JJ.output.state && JJ.output._muxer.onTrackClose(JJ)
        })()
      }
      async _flushOrWaitForOngoingClose(JJ) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(JJ), this._closed = !0
        })()
      }
    }
    class WJ extends nJ {
      constructor(JJ) {
        if (super(), !eJ.t.includes(JJ)) throw new TypeError(`Invalid video codec '${JJ}'. Must be one of: ${eJ.t.join(", ")}.`);
        this._codec = JJ
      }
    }
    const PJ = (JJ, ZJ) => {
      if (JJ.metadata.hasOnlyKeyPackets && "key" !== ZJ.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class xJ extends WJ {
      constructor(JJ) {
        super(JJ)
      }
      add(JJ, ZJ) {
        if (!(JJ instanceof sJ.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (JJ.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== ZJ && (!ZJ || "object" !== typeof ZJ)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), PJ(this._connectedTrack, JJ), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, JJ, ZJ)
      }
    }
    class FJ extends nJ {
      constructor(JJ) {
        if (super(), !eJ.c.includes(JJ)) throw new TypeError(`Invalid audio codec '${JJ}'. Must be one of: ${eJ.c.join(", ")}.`);
        this._codec = JJ
      }
    }
    class iJ extends FJ {
      constructor(JJ) {
        super(JJ)
      }
      add(JJ, ZJ) {
        if (!(JJ instanceof sJ.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (JJ.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== ZJ && (!ZJ || "object" !== typeof ZJ)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, JJ, ZJ)
      }
    }
    class hJ extends nJ {
      constructor(JJ) {
        if (super(), !eJ.r.includes(JJ)) throw new TypeError(`Invalid subtitle codec '${JJ}'. Must be one of: ${eJ.r.join(", ")}.`);
        this._codec = JJ
      }
    }
  },
  41526: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ,
      g: () => xJ,
      h: () => sJ,
      l: () => PJ,
      p: () => WJ,
      s: () => FJ
    });
    var eJ = cJ(41520);
    class sJ {
      constructor(JJ, ZJ) {
        if (this.data = JJ, this.mimeType = ZJ, !(JJ instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof ZJ) throw new TypeError("mimeType must be a string.")
      }
    }
    class nJ {
      constructor(JJ, ZJ, cJ, eJ) {
        if (this.data = JJ, this.mimeType = ZJ, this.name = cJ, this.description = eJ, !(JJ instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== ZJ && "string" !== typeof ZJ) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== cJ && "string" !== typeof cJ) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== eJ && "string" !== typeof eJ) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const WJ = JJ => {
        if (!JJ || "object" !== typeof JJ) throw new TypeError("tags must be an object.");
        if (void 0 !== JJ.title && "string" !== typeof JJ.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== JJ.description && "string" !== typeof JJ.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== JJ.artist && "string" !== typeof JJ.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== JJ.album && "string" !== typeof JJ.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== JJ.albumArtist && "string" !== typeof JJ.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== JJ.trackNumber && (!Number.isInteger(JJ.trackNumber) || JJ.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== JJ.tracksTotal && (!Number.isInteger(JJ.tracksTotal) || JJ.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== JJ.discNumber && (!Number.isInteger(JJ.discNumber) || JJ.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== JJ.discsTotal && (!Number.isInteger(JJ.discsTotal) || JJ.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== JJ.genre && "string" !== typeof JJ.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== JJ.date && (!(JJ.date instanceof Date) || Number.isNaN(JJ.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== JJ.beatsPerMinute && (!Number.isInteger(JJ.beatsPerMinute) || JJ.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== JJ.lyrics && "string" !== typeof JJ.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== JJ.images) {
          if (!Array.isArray(JJ.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const ZJ of JJ.images) {
            if (!ZJ || "object" !== typeof ZJ) throw new TypeError("Each image in tags.images must be an object.");
            if (!(ZJ.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof ZJ.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(ZJ.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== JJ.comment && "string" !== typeof JJ.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== JJ.raw) {
          if (!JJ.raw || "object" !== typeof JJ.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const ZJ of Object.values(JJ.raw))
            if (null !== ZJ && "string" !== typeof ZJ && (!Array.isArray(ZJ) || !ZJ.every((JJ => "string" === typeof JJ))) && !(ZJ instanceof Uint8Array) && !(ZJ instanceof sJ) && !(ZJ instanceof nJ) && !(0, eJ.Tb)(ZJ)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      PJ = JJ => void 0 === JJ.title && void 0 === JJ.description && void 0 === JJ.artist && void 0 === JJ.album && void 0 === JJ.albumArtist && void 0 === JJ.trackNumber && void 0 === JJ.tracksTotal && void 0 === JJ.discNumber && void 0 === JJ.discsTotal && void 0 === JJ.genre && void 0 === JJ.beatsPerMinute && void 0 === JJ.date && void 0 === JJ.lyrics && (!JJ.images || 0 === JJ.images.length) && void 0 === JJ.comment && (void 0 === JJ.raw || 0 === Object.keys(JJ.raw).length),
      xJ = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      FJ = JJ => {
        if (!JJ || "object" !== typeof JJ) throw new TypeError("disposition must be an object.");
        if (void 0 !== JJ.default && "boolean" !== typeof JJ.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== JJ.primary && "boolean" !== typeof JJ.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== JJ.forced && "boolean" !== typeof JJ.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== JJ.original && "boolean" !== typeof JJ.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== JJ.commentary && "boolean" !== typeof JJ.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== JJ.hearingImpaired && "boolean" !== typeof JJ.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== JJ.visuallyImpaired && "boolean" !== typeof JJ.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  41520: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      if (!JJ) throw new Error("Assertion failed.")
    }
    cJ.d(ZJ, {
      C: () => HZ,
      Cb: () => kJ,
      Cc: () => LZ,
      Db: () => SZ,
      E: () => EZ,
      Eb: () => CZ,
      Ec: () => ZZ,
      Fb: () => iZ,
      Gc: () => OJ,
      H: () => lJ,
      Ic: () => jJ,
      Jb: () => eZ,
      Jc: () => IJ,
      Kc: () => YJ,
      L: () => eJ,
      Nb: () => vJ,
      Nc: () => hJ,
      O: () => uJ,
      Oc: () => TJ,
      Pb: () => qJ,
      Q: () => IZ,
      Qc: () => UJ,
      R: () => MJ,
      Rb: () => AZ,
      Sc: () => RJ,
      Tb: () => NZ,
      V: () => xJ,
      Vb: () => gZ,
      Wc: () => YZ,
      Y: () => rJ,
      Yc: () => DJ,
      Z: () => uZ,
      Zb: () => pJ,
      Zc: () => BJ,
      ab: () => pZ,
      bc: () => xZ,
      bd: () => yJ,
      c: () => dJ,
      cd: () => aZ,
      db: () => GJ,
      eb: () => tJ,
      f: () => zJ,
      fc: () => bZ,
      gb: () => nZ,
      gd: () => HJ,
      hb: () => FJ,
      i: () => WZ,
      id: () => aJ,
      j: () => lZ,
      jc: () => qZ,
      jd: () => KZ,
      kb: () => KJ,
      mc: () => gJ,
      md: () => AJ,
      n: () => PJ,
      nb: () => oJ,
      nd: () => LJ,
      p: () => VJ,
      pc: () => mJ,
      pd: () => wZ,
      qc: () => RZ,
      rb: () => NJ,
      rd: () => vZ,
      sc: () => fJ,
      t: () => nJ,
      u: () => sZ,
      ub: () => JZ,
      uc: () => CJ,
      ud: () => OZ,
      x: () => QJ,
      y: () => EJ,
      yb: () => jZ,
      yc: () => WJ,
      yd: () => wJ,
      z: () => XJ
    });
    const sJ = Math.PI / 180,
      nJ = 180 / Math.PI,
      WJ = JJ => {
        const ZJ = (JJ % 360 + 360) % 360;
        if (0 === ZJ || 90 === ZJ || 180 === ZJ || 270 === ZJ) return ZJ;
        throw new Error(`Invalid rotation ${JJ}.`)
      },
      PJ = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      xJ = (JJ, ZJ, cJ) => {
        const [eJ, sJ, , nJ, WJ] = JJ, PJ = Math.abs(eJ) * ZJ + Math.abs(nJ) * cJ, xJ = Math.abs(sJ) * ZJ + Math.abs(WJ) * cJ;
        return CJ(CJ(SJ(-ZJ / 2, -cJ / 2), JJ), SJ(PJ / 2, xJ / 2))
      },
      FJ = JJ => {
        const [ZJ, cJ] = JJ, eJ = Math.atan2(cJ, iJ(JJ) ? -ZJ : ZJ);
        return WJ(UJ(eJ * nJ, 90))
      },
      iJ = JJ => {
        const [ZJ, cJ, , eJ, sJ] = JJ;
        return ZJ * sJ - cJ * eJ < 0
      },
      hJ = JJ => {
        const ZJ = JJ * sJ,
          cJ = Math.round(Math.cos(ZJ)),
          eJ = Math.round(Math.sin(ZJ));
        return [cJ, eJ, 0, -eJ, cJ, 0, 0, 0, 1]
      },
      SJ = (JJ, ZJ) => [1, 0, 0, 0, 1, 0, JJ, ZJ, 1],
      RJ = (JJ, ZJ) => [JJ, 0, 0, 0, ZJ, 0, 0, 0, 1],
      CJ = (JJ, ZJ) => {
        const cJ = new Array(9);
        for (let eJ = 0; eJ < 3; eJ++)
          for (let sJ = 0; sJ < 3; sJ++) cJ[3 * eJ + sJ] = JJ[3 * eJ] * ZJ[sJ] + JJ[3 * eJ + 1] * ZJ[3 + sJ] + JJ[3 * eJ + 2] * ZJ[6 + sJ];
        return cJ
      },
      tJ = (JJ, ZJ, cJ, eJ) => ({
        rotation: WJ(JJ + (ZJ ? -cJ : cJ)),
        flip: ZJ !== eJ
      }),
      gJ = JJ => JJ && JJ[JJ.length - 1],
      pJ = JJ => JJ >= 0 && JJ < 2 ** 32,
      qJ = JJ => JJ >= -(2 ** 31) && JJ < 2 ** 31,
      jJ = JJ => {
        let ZJ = 0;
        for (; 0 === JJ.readBits(1) && ZJ < 32;) ZJ++;
        if (ZJ >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << ZJ) - 1 + JJ.readBits(ZJ)
      },
      IJ = JJ => {
        const ZJ = jJ(JJ);
        return 0 === (1 & ZJ) ? -(ZJ >> 1) : ZJ + 1 >> 1
      },
      wJ = (JJ, ZJ, cJ, eJ) => {
        for (let sJ = ZJ; sJ < cJ; sJ++) {
          const ZJ = Math.floor(sJ / 8);
          let nJ = JJ[ZJ];
          const WJ = 7 - (7 & sJ);
          nJ &= ~(1 << WJ), nJ |= (eJ & 1 << cJ - sJ - 1) >> cJ - sJ - 1 << WJ, JJ[ZJ] = nJ
        }
      },
      LJ = JJ => JJ.constructor === Uint8Array ? JJ : ArrayBuffer.isView(JJ) ? new Uint8Array(JJ.buffer, JJ.byteOffset, JJ.byteLength) : new Uint8Array(JJ),
      AJ = JJ => JJ.constructor === DataView ? JJ : ArrayBuffer.isView(JJ) ? new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength) : new DataView(JJ),
      bJ = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const ZJ = new Uint8Array(3 * JJ.length);
          let cJ = 0;
          for (let eJ = 0; eJ < JJ.length; eJ++) {
            let sJ = JJ.charCodeAt(eJ);
            if (sJ < 128) ZJ[cJ++] = sJ;
            else if (sJ < 2048) ZJ[cJ++] = 192 | sJ >> 6, ZJ[cJ++] = 128 | 63 & sJ;
            else if (sJ < 55296 || sJ > 57343) ZJ[cJ++] = 224 | sJ >> 12, ZJ[cJ++] = 128 | sJ >> 6 & 63, ZJ[cJ++] = 128 | 63 & sJ;
            else {
              const nJ = eJ + 1 < JJ.length ? JJ.charCodeAt(eJ + 1) : 0;
              sJ < 56320 && nJ >= 56320 && nJ <= 57343 ? (sJ = 65536 + (sJ - 55296 << 10) + (nJ - 56320), eJ++, ZJ[cJ++] = 240 | sJ >> 18, ZJ[cJ++] = 128 | sJ >> 12 & 63, ZJ[cJ++] = 128 | sJ >> 6 & 63, ZJ[cJ++] = 128 | 63 & sJ) : (ZJ[cJ++] = 239, ZJ[cJ++] = 191, ZJ[cJ++] = 189)
            }
          }
          return ZJ.slice(0, cJ)
        }
      },
      EJ = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const ZJ = JJ.trim().toLowerCase();
          if ("utf-8" === ZJ || "utf8" === ZJ || "unicode-1-1-utf-8" === ZJ) this.encoding = "utf-8";
          else if ("utf-16le" === ZJ || "utf-16" === ZJ) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== ZJ) throw new RangeError(`The encoding label provided ('${JJ}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(JJ) {
          const ZJ = JJ ? LJ(JJ) : new Uint8Array(0),
            cJ = [];
          if ("utf-8" === this.encoding) {
            let JJ = ZJ.length >= 3 && 239 === ZJ[0] && 187 === ZJ[1] && 191 === ZJ[2] ? 3 : 0;
            for (; JJ < ZJ.length;) {
              const eJ = ZJ[JJ];
              if (eJ < 128) {
                cJ.push(eJ), JJ++;
                continue
              }
              let sJ, nJ;
              if (eJ >= 194 && eJ < 224) sJ = 1, nJ = 31 & eJ;
              else if (eJ >= 224 && eJ < 240) sJ = 2, nJ = 15 & eJ;
              else {
                if (!(eJ >= 240 && eJ < 245)) {
                  cJ.push(65533), JJ++;
                  continue
                }
                sJ = 3, nJ = 7 & eJ
              }
              let WJ = 224 === eJ ? 160 : 240 === eJ ? 144 : 128,
                PJ = 237 === eJ ? 159 : 244 === eJ ? 143 : 191,
                xJ = 1;
              for (; xJ <= sJ; xJ++) {
                const cJ = JJ + xJ < ZJ.length ? ZJ[JJ + xJ] : 0;
                if (cJ < WJ || cJ > PJ) break;
                nJ = nJ << 6 | 63 & cJ, WJ = 128, PJ = 191
              }
              JJ += xJ, xJ <= sJ ? cJ.push(65533) : nJ >= 65536 ? (nJ -= 65536, cJ.push(55296 | nJ >> 10, 56320 | 1023 & nJ)) : cJ.push(nJ)
            }
          } else {
            const JJ = "utf-16le" === this.encoding,
              eJ = JJ ? 255 : 254,
              sJ = JJ ? 254 : 255;
            let nJ = ZJ.length >= 2 && ZJ[0] === eJ && ZJ[1] === sJ ? 2 : 0;
            for (; nJ + 1 < ZJ.length;) {
              const eJ = JJ ? ZJ[nJ] | ZJ[nJ + 1] << 8 : ZJ[nJ] << 8 | ZJ[nJ + 1];
              if (nJ += 2, eJ >= 55296 && eJ <= 56319) {
                const sJ = nJ + 1 < ZJ.length ? JJ ? ZJ[nJ] | ZJ[nJ + 1] << 8 : ZJ[nJ] << 8 | ZJ[nJ + 1] : -1;
                sJ >= 56320 && sJ <= 57343 ? (cJ.push(eJ, sJ), nJ += 2) : cJ.push(65533)
              } else eJ >= 56320 && eJ <= 57343 ? cJ.push(65533) : cJ.push(eJ)
            }
            nJ < ZJ.length && cJ.push(65533)
          }
          let eJ = "";
          for (let sJ = 0; sJ < cJ.length; sJ += 8192) eJ += String.fromCharCode(...cJ.slice(sJ, sJ + 8192));
          return eJ
        }
      },
      HJ = new EJ,
      aJ = new bJ,
      vJ = JJ => {
        for (let ZJ = 0; ZJ < JJ.length; ZJ++) {
          if (JJ.charCodeAt(ZJ) > 255) return !1
        }
        return !0
      },
      zJ = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      QJ = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      VJ = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      GJ = JJ => !JJ || null == JJ.primaries && null == JJ.transfer && null == JJ.matrix && null == JJ.fullRange,
      kJ = JJ => JJ instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && JJ instanceof SharedArrayBuffer || ArrayBuffer.isView(JJ);
    class dJ {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let JJ;
        const ZJ = new Promise((ZJ => {
            let cJ = !1;
            JJ = () => {
              cJ || (ZJ(), this.pending--, cJ = !0)
            }
          })),
          cJ = this.currentPromise;
        return this.currentPromise = ZJ, this.pending++, await cJ, JJ
      }
    }
    const MJ = JJ => [...JJ].map((JJ => JJ.toString(16).padStart(2, "0"))).join(""),
      YJ = JJ => (JJ = (JJ = (JJ = (JJ = (JJ = JJ >> 1 & 1431655765 | (1431655765 & JJ) << 1) >> 2 & 858993459 | (858993459 & JJ) << 2) >> 4 & 252645135 | (252645135 & JJ) << 4) >> 8 & 16711935 | (16711935 & JJ) << 8) >> 16 & 65535 | (65535 & JJ) << 16) >>> 0,
      uJ = (JJ, ZJ, cJ) => {
        let eJ = 0,
          sJ = JJ.length - 1,
          nJ = -1;
        for (; eJ <= sJ;) {
          const WJ = eJ + (sJ - eJ + 1) / 2 | 0;
          cJ(JJ[WJ]) <= ZJ ? (nJ = WJ, eJ = WJ + 1) : sJ = WJ - 1
        }
        return nJ
      },
      OJ = () => {
        let JJ, ZJ;
        return {
          promise: new Promise(((cJ, eJ) => {
            JJ = cJ, ZJ = eJ
          })),
          resolve: JJ,
          reject: ZJ
        }
      },
      KJ = (JJ, ZJ) => {
        for (let cJ = JJ.length - 1; cJ >= 0; cJ--)
          if (ZJ(JJ[cJ])) return cJ;
        return -1
      },
      lJ = JJ => {
        throw new Error(`Unexpected value: ${JJ}`)
      },
      NJ = (JJ, ZJ, cJ) => {
        const eJ = JJ.getUint8(ZJ),
          sJ = JJ.getUint8(ZJ + 1),
          nJ = JJ.getUint8(ZJ + 2);
        return cJ ? eJ | sJ << 8 | nJ << 16 : eJ << 16 | sJ << 8 | nJ
      },
      yJ = (JJ, ZJ, cJ, eJ) => {
        cJ >>>= 0, cJ &= 16777215, eJ ? (JJ.setUint8(ZJ, 255 & cJ), JJ.setUint8(ZJ + 1, cJ >>> 8 & 255), JJ.setUint8(ZJ + 2, cJ >>> 16 & 255)) : (JJ.setUint8(ZJ, cJ >>> 16 & 255), JJ.setUint8(ZJ + 1, cJ >>> 8 & 255), JJ.setUint8(ZJ + 2, 255 & cJ))
      },
      DJ = (JJ, ZJ, cJ, eJ) => {
        (cJ = rJ(cJ, -8388608, 8388607)) < 0 && (cJ = cJ + 16777216 & 16777215), yJ(JJ, ZJ, cJ, eJ)
      },
      BJ = (JJ, ZJ, cJ, eJ) => {
        eJ ? (JJ.setUint32(ZJ + 0, cJ, !0), JJ.setInt32(ZJ + 4, Math.floor(cJ / 2 ** 32), !0)) : (JJ.setInt32(ZJ + 0, Math.floor(cJ / 2 ** 32), !0), JJ.setUint32(ZJ + 4, cJ, !0))
      },
      rJ = (JJ, ZJ, cJ) => Math.max(ZJ, Math.min(cJ, JJ)),
      mJ = (JJ, ZJ, cJ) => JJ + (ZJ - JJ) * cJ,
      fJ = (JJ, ZJ) => JJ - Math.floor(JJ / ZJ) * ZJ,
      XJ = "und",
      UJ = (JJ, ZJ) => Math.round(JJ / ZJ) * ZJ,
      TJ = (JJ, ZJ) => Math.round(JJ * ZJ) / ZJ,
      oJ = (JJ, ZJ) => Math.floor(JJ * ZJ) / ZJ,
      JZ = JJ => {
        let ZJ = 0;
        for (; JJ;) ZJ++, JJ >>= 1;
        return ZJ
      },
      ZZ = JJ => {
        let ZJ = 0;
        for (; 0 !== JJ;) JJ &= JJ - 1, ZJ++;
        return ZJ
      },
      cZ = /^[a-z]{3}$/,
      eZ = JJ => cZ.test(JJ),
      sZ = 1e6 * (1 + Number.EPSILON),
      nZ = (JJ, ZJ) => {
        const cJ = JJ < 0 ? -1 : 1;
        let eJ = 0,
          sJ = 1,
          nJ = 1,
          WJ = 0,
          PJ = JJ = Math.abs(JJ);
        for (;;) {
          const JJ = Math.floor(PJ),
            xJ = JJ * nJ + eJ,
            FJ = JJ * WJ + sJ;
          if (FJ > ZJ) return {
            num: cJ * nJ,
            den: WJ
          };
          if (eJ = nJ, sJ = WJ, nJ = xJ, WJ = FJ, PJ = 1 / (PJ - JJ), !isFinite(PJ)) break
        }
        return {
          num: cJ * nJ,
          den: WJ
        }
      };
    class WZ {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(JJ) {
        return this.currentPromise = this.currentPromise.then(JJ)
      }
    }
    let PZ = null;
    const xZ = () => null !== PZ ? PZ : PZ = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let FZ = null;
    const iZ = () => null !== FZ ? FZ : FZ = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let hZ = null;
    const SZ = () => null !== hZ ? hZ : hZ = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const RZ = JJ => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${JJ} is not available in this environment.` : `${JJ} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      CZ = JJ => JJ instanceof DOMException && "QuotaExceededError" === JJ.name && /reclaimed/i.test(JJ.message),
      tZ = (async () => {})().constructor,
      gZ = JJ => JJ instanceof tZ || JJ instanceof Promise || "function" === typeof JJ?.then,
      pZ = (JJ, ZJ) => -1 !== JJ ? JJ : ZJ,
      qZ = function*(JJ) {
        for (const ZJ in JJ) {
          const cJ = JJ[ZJ];
          void 0 !== cJ && (yield {
            key: ZJ,
            value: cJ
          })
        }
      },
      jZ = JJ => {
        switch (JJ.toLowerCase()) {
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
      IZ = JJ => {
        let ZJ = "";
        for (let cJ = 0; cJ < JJ.length; cJ++) ZJ += String.fromCharCode(JJ[cJ]);
        return btoa(ZJ)
      },
      wZ = (JJ, ZJ) => {
        if (JJ.length !== ZJ.length) return !1;
        for (let cJ = 0; cJ < JJ.length; cJ++)
          if (JJ[cJ] !== ZJ[cJ]) return !1;
        return !0
      },
      LZ = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      AZ = JJ => "number" === typeof JJ && !Number.isNaN(JJ),
      bZ = (JJ, ZJ) => {
        if (ZJ.includes("://")) return ZJ;
        if (JJ.includes("://")) {
          const ZJ = JJ.indexOf("?"); - 1 !== ZJ && (JJ = JJ.slice(0, ZJ))
        }
        let cJ;
        if (ZJ.startsWith("/")) {
          const eJ = JJ.indexOf("://");
          if (-1 === eJ) cJ = ZJ;
          else {
            const sJ = JJ.indexOf("/", eJ + 3);
            cJ = -1 === sJ ? JJ + ZJ : JJ.slice(0, sJ) + ZJ
          }
        } else {
          const eJ = JJ.lastIndexOf("/");
          cJ = -1 === eJ ? ZJ : JJ.slice(0, eJ + 1) + ZJ
        }
        let eJ = "";
        const sJ = cJ.indexOf("://");
        if (-1 !== sJ) {
          const JJ = cJ.indexOf("/", sJ + 3); - 1 !== JJ && (eJ = cJ.slice(0, JJ), cJ = cJ.slice(JJ))
        }
        const nJ = cJ.split("/"),
          WJ = [];
        for (const PJ of nJ) ".." === PJ ? WJ.pop() : "." !== PJ && WJ.push(PJ);
        return eJ + WJ.join("/")
      },
      EZ = (JJ, ZJ) => {
        let cJ = -1,
          eJ = 1 / 0;
        for (let sJ = 0; sJ < JJ.length; sJ++) {
          const nJ = ZJ(JJ[sJ]);
          nJ < eJ && (eJ = nJ, cJ = sJ)
        }
        return cJ
      },
      HZ = (JJ, ZJ) => {
        let cJ = -1,
          eJ = -1 / 0;
        for (let sJ = 0; sJ < JJ.length; sJ++) {
          const nJ = ZJ(JJ[sJ]);
          nJ > eJ && (eJ = nJ, cJ = sJ)
        }
        return cJ
      },
      aZ = JJ => {
        eJ(Number.isInteger(JJ.num)), eJ(Number.isInteger(JJ.den)), eJ(0 !== JJ.den);
        let ZJ = Math.abs(JJ.num),
          cJ = Math.abs(JJ.den);
        for (; 0 !== cJ;) {
          const JJ = ZJ % cJ;
          ZJ = cJ, cJ = JJ
        }
        const sJ = ZJ || 1;
        return {
          num: JJ.num / sJ,
          den: JJ.den / sJ
        }
      },
      vZ = (JJ, ZJ) => {
        if ("object" !== typeof JJ || !JJ) throw new TypeError(`${ZJ} must be an object.`);
        if (!Number.isInteger(JJ.left) || JJ.left < 0) throw new TypeError(`${ZJ}.left must be a non-negative integer.`);
        if (!Number.isInteger(JJ.top) || JJ.top < 0) throw new TypeError(`${ZJ}.top must be a non-negative integer.`);
        if (!Number.isInteger(JJ.width) || JJ.width < 0) throw new TypeError(`${ZJ}.width must be a non-negative integer.`);
        if (!Number.isInteger(JJ.height) || JJ.height < 0) throw new TypeError(`${ZJ}.height must be a non-negative integer.`)
      };
    let zZ, QZ = 1;
    const VZ = new Map,
      GZ = new Map,
      kZ = () => "undefined" === typeof window,
      dZ = () => {
        const JJ = new Map,
          ZJ = new Map;
        self.onmessage = cJ => {
          const eJ = cJ.data;
          switch (eJ.type) {
            case "set-timeout": {
              const ZJ = setTimeout((() => {
                JJ.delete(eJ.timerId), self.postMessage({
                  type: "fire",
                  timerId: eJ.timerId
                })
              }), eJ.delay);
              JJ.set(eJ.timerId, ZJ)
            }
            break;
            case "set-interval": {
              const JJ = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: eJ.timerId
                })
              }), eJ.delay);
              ZJ.set(eJ.timerId, JJ)
            }
            break;
            case "clear-timeout": {
              const ZJ = JJ.get(eJ.timerId);
              void 0 !== ZJ && (clearTimeout(ZJ), JJ.delete(eJ.timerId))
            }
            break;
            case "clear-interval": {
              const JJ = ZJ.get(eJ.timerId);
              void 0 !== JJ && (clearInterval(JJ), ZJ.delete(eJ.timerId))
            }
          }
        }
      },
      MZ = () => {
        if (zZ) return zZ;
        const JJ = `(${dZ.toString()})();`,
          ZJ = URL.createObjectURL(new Blob([JJ], {
            type: "text/javascript"
          }));
        return zZ = new Worker(ZJ), URL.revokeObjectURL(ZJ), zZ.onmessage = JJ => {
          const ZJ = JJ.data,
            cJ = VZ.get(ZJ.timerId);
          if (cJ) return VZ.delete(ZJ.timerId), void cJ();
          const eJ = GZ.get(ZJ.timerId);
          eJ && eJ()
        }, zZ
      },
      YZ = (JJ, ZJ) => {
        if (kZ()) return {
          id: setInterval(JJ, ZJ)
        };
        const cJ = QZ++;
        return GZ.set(cJ, (() => {
          JJ()
        })), MZ().postMessage({
          type: "set-interval",
          timerId: cJ,
          delay: ZJ
        }), {
          id: cJ
        }
      },
      uZ = JJ => {
        kZ() ? clearInterval(JJ.id) : (eJ("number" === typeof JJ.id), GZ.delete(JJ.id), MZ().postMessage({
          type: "clear-interval",
          timerId: JJ.id
        }))
      },
      OZ = JJ => new Promise((ZJ => setTimeout(ZJ, JJ))),
      KZ = JJ => Array.isArray(JJ) ? JJ : [JJ];
    class lZ {
      constructor() {
        this._listeners = new Map
      }
      on(JJ, ZJ, cJ) {
        this._listeners.has(JJ) || this._listeners.set(JJ, new Set);
        const eJ = {
          bh: ZJ,
          once: cJ?.once ?? !1
        };
        return this._listeners.get(JJ).add(eJ), () => {
          this._listeners.get(JJ)?.delete(eJ)
        }
      }
      _emit() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        const [eJ, sJ] = ZJ, nJ = this._listeners.get(eJ);
        if (nJ)
          for (const PJ of nJ) {
            try {
              PJ.bh(sJ)
            } catch (WJ) {
              console.error(WJ)
            }
            PJ.once && nJ.delete(PJ)
          }
      }
    }
    const NZ = JJ => null !== JJ && "object" === typeof JJ && Object.getPrototypeOf(JJ) === Object.prototype && Object.values(JJ).every((JJ => "string" === typeof JJ))
  },
  41533: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => Mc,
      e: () => Yc,
      h: () => dc,
      i: () => Gc,
      k: () => Oc
    });
    var eJ = cJ(41535),
      sJ = cJ(41549);
    var nJ;
    ! function(JJ) {
      JJ[JJ.FrameCount = 1] = "FrameCount", JJ[JJ.FileSize = 2] = "FileSize", JJ[JJ.Toc = 4] = "Toc"
    }(nJ || (nJ = {}));
    var WJ = cJ(41562),
      PJ = cJ(41520);
    class xJ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this.bytes = JJ, this.view = ZJ, this.offset = cJ, this.start = eJ, this.end = sJ, this.bufferPos = eJ - cJ
      }
      static tempFromBytes(JJ) {
        return new xJ(JJ, (0, PJ.md)(JJ), 0, 0, JJ.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(JJ) {
        this.bufferPos = JJ - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(JJ) {
        this.bufferPos += JJ
      }
      slice(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - JJ;
        if (JJ < this.start || JJ + ZJ > this.end) throw new RangeError("Slicing outside of original slice.");
        return new xJ(this.bytes, this.view, this.offset, JJ, JJ + ZJ)
      }
    }
    const FJ = (JJ, ZJ) => {
        if (JJ.filePos < JJ.start || JJ.filePos + ZJ > JJ.end) throw new RangeError(`Tried reading [${JJ.filePos}, ${JJ.filePos+ZJ}), but slice is [${JJ.start}, ${JJ.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      iJ = (JJ, ZJ) => {
        FJ(JJ, ZJ);
        const cJ = JJ.bytes.subarray(JJ.bufferPos, JJ.bufferPos + ZJ);
        return JJ.bufferPos += ZJ, cJ
      };
    var hJ, SJ;
    ! function(JJ) {
      JJ[JJ.Unsynchronisation = 128] = "Unsynchronisation", JJ[JJ.ExtendedHeader = 64] = "ExtendedHeader", JJ[JJ.ExperimentalIndicator = 32] = "ExperimentalIndicator", JJ[JJ.Footer = 16] = "Footer"
    }(hJ || (hJ = {})),
    function(JJ) {
      JJ[JJ.ISO_8859_1 = 0] = "ISO_8859_1", JJ[JJ.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", JJ[JJ.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", JJ[JJ.UTF_8 = 3] = "UTF_8"
    }(SJ || (SJ = {}));
    var RJ = cJ(41526);
    class CJ {
      constructor(JJ) {
        this.mutex = new PJ.c, this.trackTimestampInfo = new WeakMap, this.output = JJ
      }
      onTrackClose(JJ) {}
      validateTimestamp(JJ, ZJ, cJ) {
        let eJ = this.trackTimestampInfo.get(JJ);
        if (eJ) {
          if (cJ && (eJ.maxTimestampBeforeLastKeyPacket = eJ.maxTimestamp), null !== eJ.maxTimestampBeforeLastKeyPacket && ZJ < eJ.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${ZJ}s, but largest timestamp is ${eJ.maxTimestampBeforeLastKeyPacket}s.`);
          eJ.maxTimestamp = Math.max(eJ.maxTimestamp, ZJ)
        } else {
          if (!cJ) throw new Error("First packet must be a key packet.");
          eJ = {
            maxTimestamp: ZJ,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(JJ, eJ)
        }
      }
    }
    var tJ = cJ(41556),
      gJ = cJ(41542);
    var pJ = cJ(41573),
      qJ = cJ(41564);
    class jJ {
      constructor(JJ) {
        this.writer = JJ, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(JJ) {
        this.helperView.setUint32(0, JJ, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(JJ) {
        this.helperView.setUint32(0, Math.floor(JJ / 2 ** 32), !1), this.helperView.setUint32(4, JJ, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(JJ) {
        for (let ZJ = 0; ZJ < JJ.length; ZJ++) this.helperView.setUint8(ZJ % 8, JJ.charCodeAt(ZJ)), ZJ % 8 === 7 && this.writer.write(this.helper);
        JJ.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, JJ.length % 8))
      }
      writeBox(JJ) {
        if (this.offsets.set(JJ, this.writer.getPos()), JJ.contents && !JJ.children) this.writeBoxHeader(JJ, JJ.size ?? JJ.contents.byteLength + 8), this.writer.write(JJ.contents);
        else {
          const ZJ = this.writer.getPos();
          if (this.writeBoxHeader(JJ, 0), JJ.contents && this.writer.write(JJ.contents), JJ.children)
            for (const sJ of JJ.children) sJ && this.writeBox(sJ);
          const cJ = this.writer.getPos(),
            eJ = JJ.size ?? cJ - ZJ;
          this.writer.seek(ZJ), this.writeBoxHeader(JJ, eJ), this.writer.seek(cJ)
        }
      }
      writeBoxHeader(JJ, ZJ) {
        this.writeU32(JJ.largeSize ? 1 : ZJ), this.writeAscii(JJ.type), JJ.largeSize && this.writeU64(ZJ)
      }
      measureBoxHeader(JJ) {
        return 8 + (JJ.largeSize ? 8 : 0)
      }
      patchBox(JJ) {
        const ZJ = this.offsets.get(JJ);
        (0, PJ.L)(void 0 !== ZJ);
        const cJ = this.writer.getPos();
        this.writer.seek(ZJ), this.writeBox(JJ), this.writer.seek(cJ)
      }
      measureBox(JJ) {
        if (JJ.contents && !JJ.children) {
          return this.measureBoxHeader(JJ) + JJ.contents.byteLength
        } {
          let ZJ = this.measureBoxHeader(JJ);
          if (JJ.contents && (ZJ += JJ.contents.byteLength), JJ.children)
            for (const cJ of JJ.children) cJ && (ZJ += this.measureBox(cJ));
          return ZJ
        }
      }
    }
    const IJ = new Uint8Array(8),
      wJ = new DataView(IJ.buffer),
      LJ = JJ => [(JJ % 256 + 256) % 256],
      AJ = JJ => (wJ.setUint16(0, JJ, !1), [IJ[0], IJ[1]]),
      bJ = JJ => (wJ.setInt16(0, JJ, !1), [IJ[0], IJ[1]]),
      EJ = JJ => (wJ.setUint32(0, JJ, !1), [IJ[1], IJ[2], IJ[3]]),
      HJ = JJ => (wJ.setUint32(0, JJ, !1), [IJ[0], IJ[1], IJ[2], IJ[3]]),
      aJ = JJ => (wJ.setInt32(0, JJ, !1), [IJ[0], IJ[1], IJ[2], IJ[3]]),
      vJ = JJ => (wJ.setUint32(0, Math.floor(JJ / 2 ** 32), !1), wJ.setUint32(4, JJ, !1), [IJ[0], IJ[1], IJ[2], IJ[3], IJ[4], IJ[5], IJ[6], IJ[7]]),
      zJ = JJ => (wJ.setInt32(0, Math.floor(JJ / 2 ** 32), !1), wJ.setUint32(4, JJ, !1), [IJ[0], IJ[1], IJ[2], IJ[3], IJ[4], IJ[5], IJ[6], IJ[7]]),
      QJ = JJ => (wJ.setInt16(0, 256 * JJ, !1), [IJ[0], IJ[1]]),
      VJ = JJ => (wJ.setInt32(0, 65536 * JJ, !1), [IJ[0], IJ[1], IJ[2], IJ[3]]),
      GJ = JJ => (wJ.setInt32(0, 2 ** 30 * JJ, !1), [IJ[0], IJ[1], IJ[2], IJ[3]]),
      kJ = (JJ, ZJ) => {
        const cJ = [];
        let eJ = JJ;
        do {
          let JJ = 127 & eJ;
          eJ >>= 7, cJ.length > 0 && (JJ |= 128), cJ.push(JJ), void 0 !== ZJ && ZJ--
        } while (eJ > 0 || ZJ);
        return cJ.reverse()
      },
      dJ = function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const cJ = Array(JJ.length).fill(null).map(((ZJ, cJ) => JJ.charCodeAt(cJ)));
        return ZJ && cJ.push(0), cJ
      },
      MJ = JJ => [VJ(JJ[0]), VJ(JJ[1]), GJ(JJ[2]), VJ(JJ[3]), VJ(JJ[4]), GJ(JJ[5]), VJ(JJ[6]), VJ(JJ[7]), GJ(JJ[8])],
      YJ = (JJ, ZJ, cJ) => ({
        type: JJ,
        contents: ZJ && new Uint8Array(ZJ.flat(10)),
        children: cJ
      }),
      uJ = (JJ, ZJ, cJ, eJ, sJ) => YJ(JJ, [LJ(ZJ), EJ(cJ), eJ ?? []], sJ),
      OJ = () => YJ("styp", [dJ("iso5"), HJ(0), dJ("iso5"), dJ("iso6"), dJ("mp41"), dJ("cmfc"), dJ("dash")]),
      KJ = (JJ, ZJ) => {
        const cJ = Math.max(0, JJ.minWrittenTimestamp);
        let eJ = Math.max(0, JJ.maxWrittenEndTimestamp - cJ);
        return Number.isFinite(eJ) || (eJ = 0), uJ("sidx", 1, 0, [HJ(1), HJ(ic), vJ(Sc(cJ, ic)), vJ(0), AJ(0), AJ(1), HJ(2147483647 & ZJ), HJ(Sc(eJ, ic)), HJ(0)])
      },
      lJ = JJ => ({
        type: "mdat",
        largeSize: JJ
      }),
      NJ = JJ => YJ("moov", void 0, [yJ(JJ.creationTime, JJ.trackDatas), ...JJ.trackDatas.map((ZJ => DJ(ZJ, JJ.creationTime))), JJ.isFragmented ? QZ(JJ.trackDatas) : null, BZ(JJ)]),
      yJ = (JJ, ZJ) => {
        const cJ = Math.max(0, ...ZJ.map((JJ => Math.max(0, Sc(Rc(JJ), ic) + Sc(JJ.startTimestampOffset ?? 0, ic))))),
          eJ = Math.max(0, ...ZJ.map((JJ => JJ.track.id))) + 1,
          sJ = !(0, PJ.Zb)(JJ) || !(0, PJ.Zb)(cJ),
          nJ = sJ ? vJ : HJ;
        return uJ("mvhd", +sJ, 0, [nJ(JJ), nJ(JJ), HJ(ic), nJ(cJ), VJ(1), QJ(1), Array(10).fill(0), MJ(PJ.n), Array(24).fill(0), HJ(eJ)])
      },
      DJ = (JJ, ZJ) => {
        const cJ = hc(JJ),
          eJ = null !== JJ.startTimestampOffset && 0 !== JJ.startTimestampOffset;
        return YJ("trak", void 0, [BJ(JJ, ZJ), eJ ? rJ(JJ) : null, mJ(JJ, ZJ), void 0 !== cJ.name ? YJ("udta", void 0, [YJ("name", [...PJ.id.encode(cJ.name)])]) : null])
      },
      BJ = (JJ, ZJ) => {
        const cJ = Math.max(0, Sc(Rc(JJ), ic) + Sc(JJ.startTimestampOffset ?? 0, ic)),
          eJ = !(0, PJ.Zb)(ZJ) || !(0, PJ.Zb)(cJ),
          sJ = eJ ? vJ : HJ;
        let nJ;
        if ("video" === JJ.type && JJ.track.metadata.transformationMatrix) nJ = JJ.track.metadata.transformationMatrix;
        else if ("video" === JJ.type) {
          const {
            rotation: ZJ,
            flip: cJ
          } = JJ.track.metadata, eJ = (0, PJ.uc)((0, PJ.Nc)(ZJ ?? 0), (0, PJ.Sc)(cJ ? -1 : 1, 1));
          nJ = (0, PJ.V)(eJ, JJ.info.width, JJ.info.height)
        } else nJ = PJ.n;
        let WJ = 2;
        !1 !== JJ.track.metadata.disposition?.default && (WJ |= 1);
        const xJ = "video" === JJ.type ? 0 : "audio" === JJ.type ? 1 : "subtitle" === JJ.type ? 2 : (0, PJ.H)(JJ);
        return uJ("tkhd", +eJ, WJ, [sJ(ZJ), sJ(ZJ), HJ(JJ.track.id), HJ(0), sJ(cJ), Array(8).fill(0), AJ(0), AJ(xJ), QJ("audio" === JJ.type ? 1 : 0), AJ(0), MJ(nJ), VJ("video" === JJ.type ? JJ.info.width : 0), VJ("video" === JJ.type ? JJ.info.height : 0)])
      },
      rJ = JJ => {
        const ZJ = JJ.startTimestampOffset;
        if ((0, PJ.L)(null !== ZJ), ZJ > 0) {
          const cJ = Sc(ZJ, ic),
            eJ = Sc(Rc(JJ), ic),
            sJ = !(0, PJ.Zb)(cJ) || !(0, PJ.Zb)(eJ),
            nJ = sJ ? vJ : HJ,
            WJ = sJ ? zJ : aJ;
          return YJ("edts", void 0, [uJ("elst", sJ ? 1 : 0, 0, [HJ(2), nJ(cJ), WJ(-1), VJ(1), nJ(eJ), WJ(0), VJ(1)])])
        } {
          const cJ = Sc(-ZJ, JJ.timescale),
            eJ = Math.max(0, Sc(Rc(JJ), ic) + Sc(ZJ, ic)),
            sJ = !(0, PJ.Pb)(cJ) || !(0, PJ.Zb)(eJ),
            nJ = sJ ? vJ : HJ,
            WJ = sJ ? zJ : aJ;
          return YJ("edts", void 0, [uJ("elst", sJ ? 1 : 0, 0, [HJ(1), nJ(eJ), WJ(cJ), VJ(1)])])
        }
      },
      mJ = (JJ, ZJ) => YJ("mdia", void 0, [fJ(JJ, ZJ), TJ(!0, XJ[JJ.type], UJ[JJ.type]), oJ(JJ)]),
      fJ = (JJ, ZJ) => {
        const cJ = Sc(Rc(JJ), JJ.timescale),
          eJ = !(0, PJ.Zb)(ZJ) || !(0, PJ.Zb)(cJ),
          sJ = eJ ? vJ : HJ;
        return uJ("mdhd", +eJ, 0, [sJ(ZJ), sJ(ZJ), HJ(JJ.timescale), sJ(cJ), AJ(Wc(JJ.track.metadata.languageCode ?? PJ.z)), AJ(0)])
      },
      XJ = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      UJ = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      TJ = function(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return uJ("hdlr", 0, 0, [JJ ? dJ("mhlr") : HJ(0), dJ(ZJ), dJ(eJ), HJ(0), HJ(0), dJ(cJ, !0)])
      },
      oJ = JJ => YJ("minf", void 0, [JZ[JJ.type](), ZZ(), sZ(JJ)]),
      JZ = {
        video: () => uJ("vmhd", 0, 1, [AJ(0), AJ(0), AJ(0), AJ(0)]),
        audio: () => uJ("smhd", 0, 0, [AJ(0), AJ(0)]),
        subtitle: () => uJ("nmhd", 0, 0)
      },
      ZZ = () => YJ("dinf", void 0, [cZ()]),
      cZ = () => uJ("dref", 0, 0, [HJ(1)], [eZ()]),
      eZ = () => uJ("url ", 0, 1),
      sZ = JJ => {
        const ZJ = JJ.compositionTimeOffsetTable.length > 1 || JJ.compositionTimeOffsetTable.some((JJ => 0 !== JJ.sampleCompositionTimeOffset));
        return YJ("stbl", void 0, [nZ(JJ), AZ(JJ), ZJ ? vZ(JJ) : null, ZJ ? zZ(JJ) : null, EZ(JJ), HZ(JJ), aZ(JJ), bZ(JJ)])
      },
      nZ = JJ => {
        let ZJ;
        if ("video" === JJ.type) ZJ = WZ(Jc(JJ.track.source._codec, JJ.info.decoderConfig.codec), JJ);
        else if ("audio" === JJ.type) {
          const cJ = cc(JJ.track.source._codec, JJ.info.decoderConfig.codec, JJ.muxer.isQuickTime);
          (0, PJ.L)(cJ), ZJ = hZ(cJ, JJ)
        } else "subtitle" === JJ.type && (ZJ = LZ(sc[JJ.track.source._codec], JJ));
        return (0, PJ.L)(ZJ), uJ("stsd", 0, 0, [HJ(1)], [ZJ])
      },
      WZ = (JJ, ZJ) => YJ(JJ, [Array(6).fill(0), AJ(1), AJ(0), AJ(0), Array(12).fill(0), AJ(ZJ.info.width), AJ(ZJ.info.height), HJ(4718592), HJ(4718592), HJ(0), AJ(1), LJ(qJ.d.length), dJ(qJ.d), Array(31 - qJ.d.length).fill(0), AJ(ZJ.info.hasAlphaChannel ? 32 : 24), bJ(65535)], [Zc[ZJ.track.source._codec]?.(ZJ) ?? null, xZ(ZJ), (0, PJ.db)(ZJ.info.decoderConfig.colorSpace) ? null : FZ(ZJ), PZ(ZJ)]),
      PZ = JJ => 0 === JJ.avgBitrate && 0 === JJ.maxBitrate ? null : YJ("btrt", [HJ(0), HJ(JJ.maxBitrate), HJ(JJ.avgBitrate)]),
      xZ = JJ => JJ.info.pixelAspectRatio.num === JJ.info.pixelAspectRatio.den ? null : YJ("pasp", [HJ(JJ.info.pixelAspectRatio.num), HJ(JJ.info.pixelAspectRatio.den)]),
      FZ = JJ => {
        const ZJ = JJ.info.decoderConfig.colorSpace;
        return YJ("colr", [dJ(JJ.muxer.isQuickTime ? "nclc" : "nclx"), AJ(null != ZJ?.primaries ? PJ.f[ZJ.primaries] : 2), AJ(null != ZJ?.transfer ? PJ.x[ZJ.transfer] : 2), AJ(null != ZJ?.matrix ? PJ.p[ZJ.matrix] : 2), JJ.muxer.isQuickTime ? [] : LJ((ZJ?.fullRange ? 1 : 0) << 7)])
      },
      iZ = JJ => {
        if (!JJ.info.decoderConfig) return null;
        const ZJ = JJ.info.decoderConfig,
          cJ = ZJ.codec.split("."),
          eJ = Number(cJ[1]),
          sJ = Number(cJ[2]),
          nJ = (Number(cJ[3]) << 4) + ((cJ[4] ? Number(cJ[4]) : 1) << 1) + (cJ[8] ? Number(cJ[8]) : Number(ZJ.colorSpace?.fullRange ?? 0)),
          WJ = cJ[5] ? Number(cJ[5]) : ZJ.colorSpace?.primaries ? PJ.f[ZJ.colorSpace.primaries] : 1,
          xJ = cJ[6] ? Number(cJ[6]) : ZJ.colorSpace?.transfer ? PJ.x[ZJ.colorSpace.transfer] : 1,
          FJ = cJ[7] ? Number(cJ[7]) : ZJ.colorSpace?.matrix ? PJ.p[ZJ.colorSpace.matrix] : 1;
        return uJ("vpcC", 1, 0, [LJ(eJ), LJ(sJ), LJ(nJ), LJ(WJ), LJ(xJ), LJ(FJ), AJ(0)])
      },
      hZ = (JJ, ZJ) => {
        let cJ, eJ = 0,
          nJ = 16;
        const WJ = sJ.o.includes(ZJ.track.source._codec);
        if (WJ) {
          const JJ = ZJ.track.source._codec,
            {
              sampleSize: cJ
            } = (0, sJ.V)(JJ);
          nJ = 8 * cJ, nJ > 16 && (eJ = 1)
        }
        if (ZJ.muxer.isQuickTime && (eJ = 1), 0 === eJ) cJ = [Array(6).fill(0), AJ(1), AJ(eJ), AJ(0), HJ(0), AJ(ZJ.info.numberOfChannels), AJ(nJ), AJ(0), AJ(0), AJ(ZJ.info.sampleRate < 65536 ? ZJ.info.sampleRate : 0), AJ(0)];
        else {
          const JJ = WJ ? 0 : -2;
          cJ = [Array(6).fill(0), AJ(1), AJ(eJ), AJ(0), HJ(0), AJ(ZJ.info.numberOfChannels), AJ(Math.min(nJ, 16)), bJ(JJ), AJ(0), AJ(ZJ.info.sampleRate < 65536 ? ZJ.info.sampleRate : 0), AJ(0), WJ ? [HJ(1), HJ(nJ / 8), HJ(ZJ.info.numberOfChannels * nJ / 8)] : [HJ(0), HJ(0), HJ(0)], HJ(2)]
        }
        return YJ(JJ, cJ, [ec(ZJ.track.source._codec, ZJ.muxer.isQuickTime)?.(ZJ) ?? null, PZ(ZJ)])
      },
      SZ = JJ => {
        let ZJ;
        switch (JJ.track.source._codec) {
          case "aac":
            ZJ = 64;
            break;
          case "mp3":
            ZJ = 107;
            break;
          case "vorbis":
            ZJ = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${JJ.track.source._codec}`)
        }
        let cJ = [...LJ(ZJ), ...LJ(21), ...EJ(0), ...HJ(JJ.maxBitrate), ...HJ(JJ.avgBitrate)];
        if (JJ.info.decoderConfig.description) {
          const ZJ = (0, PJ.nd)(JJ.info.decoderConfig.description);
          cJ = [...cJ, ...LJ(5), ...kJ(ZJ.byteLength), ...ZJ]
        }
        return cJ = [...AJ(1), ...LJ(0), ...LJ(4), ...kJ(cJ.length), ...cJ, ...LJ(6), ...LJ(1), ...LJ(2)], cJ = [...LJ(3), ...kJ(cJ.length), ...cJ], uJ("esds", 0, 0, cJ)
      },
      RZ = JJ => YJ("wave", void 0, [CZ(JJ), tZ(JJ), YJ("\0\0\0\0")]),
      CZ = JJ => YJ("frma", [dJ(cc(JJ.track.source._codec, JJ.info.decoderConfig.codec, JJ.muxer.isQuickTime))]),
      tZ = JJ => {
        const {
          littleEndian: ZJ
        } = (0, sJ.V)(JJ.track.source._codec);
        return YJ("enda", [AJ(+ZJ)])
      },
      gZ = JJ => {
        let ZJ = JJ.info.numberOfChannels,
          cJ = 3840,
          eJ = JJ.info.sampleRate,
          sJ = 0,
          nJ = 0,
          WJ = new Uint8Array(0);
        const xJ = JJ.info.decoderConfig?.description;
        if (xJ) {
          (0, PJ.L)(xJ.byteLength >= 18);
          const JJ = (0, PJ.nd)(xJ),
            FJ = (0, tJ.rb)(JJ);
          ZJ = FJ.outputChannelCount, cJ = FJ.preSkip, eJ = FJ.inputSampleRate, sJ = FJ.outputGain, nJ = FJ.channelMappingFamily, FJ.channelMappingTable && (WJ = FJ.channelMappingTable)
        }
        return YJ("dOps", [LJ(0), LJ(ZJ), AJ(cJ), HJ(eJ), bJ(sJ), LJ(nJ), ...WJ])
      },
      pZ = JJ => {
        const ZJ = JJ.info.decoderConfig?.description;
        (0, PJ.L)(ZJ);
        const cJ = (0, PJ.nd)(ZJ);
        return uJ("dfLa", 0, 0, [...cJ.subarray(4)])
      },
      qZ = JJ => {
        const {
          littleEndian: ZJ,
          sampleSize: cJ
        } = (0, sJ.V)(JJ.track.source._codec);
        return uJ("pcmC", 0, 0, [LJ(+ZJ), LJ(8 * cJ)])
      },
      jZ = JJ => {
        (0, PJ.L)(JJ.info.primingPacket);
        const ZJ = (0, tJ.eb)(JJ.info.primingPacket.data);
        if (!ZJ) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const cJ = new Uint8Array(3),
          eJ = new gJ.e(cJ);
        return eJ.writeBits(2, ZJ.fscod), eJ.writeBits(5, ZJ.bsid), eJ.writeBits(3, ZJ.bsmod), eJ.writeBits(3, ZJ.acmod), eJ.writeBits(1, ZJ.lfeon), eJ.writeBits(5, ZJ.bitRateCode), eJ.writeBits(5, 0), YJ("dac3", [...cJ])
      },
      IZ = JJ => {
        (0, PJ.L)(JJ.info.primingPacket);
        const ZJ = (0, tJ.mb)(JJ.info.primingPacket.data);
        if (!ZJ) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let cJ = 16;
        for (const WJ of ZJ.substreams) cJ += 23, WJ.numDepSub > 0 ? cJ += 9 : cJ += 1;
        const eJ = Math.ceil(cJ / 8),
          sJ = new Uint8Array(eJ),
          nJ = new gJ.e(sJ);
        nJ.writeBits(13, ZJ.dataRate), nJ.writeBits(3, ZJ.substreams.length - 1);
        for (const WJ of ZJ.substreams) nJ.writeBits(2, WJ.fscod), nJ.writeBits(5, WJ.bsid), nJ.writeBits(1, 0), nJ.writeBits(1, 0), nJ.writeBits(3, WJ.bsmod), nJ.writeBits(3, WJ.acmod), nJ.writeBits(1, WJ.lfeon), nJ.writeBits(3, 0), nJ.writeBits(4, WJ.numDepSub), WJ.numDepSub > 0 ? nJ.writeBits(9, WJ.chanLoc) : nJ.writeBits(1, 0);
        return YJ("dec3", [...sJ])
      },
      wZ = JJ => {
        (0, PJ.L)(JJ.info.primingPacket);
        const ZJ = (0, tJ.ib)(JJ.info.primingPacket.data);
        if (!ZJ) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return YJ("ddts", [...(0, tJ.t)(ZJ)])
      },
      LZ = (JJ, ZJ) => YJ(JJ, [Array(6).fill(0), AJ(1)], [nc[ZJ.track.source._codec](ZJ), PZ(ZJ)]),
      AZ = JJ => uJ("stts", 0, 0, [HJ(JJ.timeToSampleTable.length), JJ.timeToSampleTable.map((JJ => [HJ(JJ.sampleCount), HJ(JJ.sampleDelta)]))]),
      bZ = JJ => {
        if (JJ.samples.every((JJ => "key" === JJ.type))) return null;
        const ZJ = [...JJ.samples.entries()].filter((JJ => {
          let [, ZJ] = JJ;
          return "key" === ZJ.type
        }));
        return uJ("stss", 0, 0, [HJ(ZJ.length), ZJ.map((JJ => {
          let [ZJ] = JJ;
          return HJ(ZJ + 1)
        }))])
      },
      EZ = JJ => uJ("stsc", 0, 0, [HJ(JJ.compactlyCodedChunkTable.length), JJ.compactlyCodedChunkTable.map((JJ => [HJ(JJ.firstChunk), HJ(JJ.samplesPerChunk), HJ(1)]))]),
      HZ = JJ => {
        if ("audio" === JJ.type && JJ.info.requiresPcmTransformation) {
          const {
            sampleSize: ZJ
          } = (0, sJ.V)(JJ.track.source._codec);
          return uJ("stsz", 0, 0, [HJ(ZJ * JJ.info.numberOfChannels), HJ(JJ.samples.reduce(((ZJ, cJ) => ZJ + Sc(cJ.duration, JJ.timescale)), 0))])
        }
        return uJ("stsz", 0, 0, [HJ(0), HJ(JJ.samples.length), JJ.samples.map((JJ => HJ(JJ.size)))])
      },
      aZ = JJ => JJ.finalizedChunks.length > 0 && (0, PJ.mc)(JJ.finalizedChunks).offset >= 2 ** 32 ? uJ("co64", 0, 0, [HJ(JJ.finalizedChunks.length), JJ.finalizedChunks.map((JJ => vJ(JJ.offset)))]) : uJ("stco", 0, 0, [HJ(JJ.finalizedChunks.length), JJ.finalizedChunks.map((JJ => HJ(JJ.offset)))]),
      vZ = JJ => uJ("ctts", 1, 0, [HJ(JJ.compositionTimeOffsetTable.length), JJ.compositionTimeOffsetTable.map((JJ => [HJ(JJ.sampleCount), aJ(JJ.sampleCompositionTimeOffset)]))]),
      zZ = JJ => {
        let ZJ = 1 / 0,
          cJ = -1 / 0,
          eJ = 1 / 0,
          sJ = -1 / 0;
        (0, PJ.L)(JJ.compositionTimeOffsetTable.length > 0), (0, PJ.L)(JJ.samples.length > 0);
        for (let WJ = 0; WJ < JJ.compositionTimeOffsetTable.length; WJ++) {
          const eJ = JJ.compositionTimeOffsetTable[WJ];
          ZJ = Math.min(ZJ, eJ.sampleCompositionTimeOffset), cJ = Math.max(cJ, eJ.sampleCompositionTimeOffset)
        }
        for (let WJ = 0; WJ < JJ.samples.length; WJ++) {
          const ZJ = JJ.samples[WJ];
          eJ = Math.min(eJ, Sc(ZJ.timestamp, JJ.timescale)), sJ = Math.max(sJ, Sc(ZJ.timestamp + ZJ.duration, JJ.timescale))
        }
        const nJ = Math.max(-ZJ, 0);
        return sJ >= 2 ** 31 ? null : uJ("cslg", 0, 0, [aJ(nJ), aJ(ZJ), aJ(cJ), aJ(eJ), aJ(sJ)])
      },
      QZ = JJ => YJ("mvex", void 0, JJ.map(VZ)),
      VZ = JJ => uJ("trex", 0, 0, [HJ(JJ.track.id), HJ(1), HJ(0), HJ(0), HJ(0)]),
      GZ = (JJ, ZJ) => YJ("moof", void 0, [kZ(JJ), ...ZJ.map(MZ)]),
      kZ = JJ => uJ("mfhd", 0, 0, [HJ(JJ)]),
      dZ = JJ => {
        let ZJ = 0,
          cJ = 0;
        const eJ = "delta" === JJ.type;
        return cJ |= +eJ, ZJ |= eJ ? 1 : 2, ZJ << 24 | cJ << 16
      },
      MZ = JJ => YJ("traf", void 0, [YZ(JJ), uZ(JJ), OZ(JJ)]),
      YZ = JJ => {
        (0, PJ.L)(JJ.currentChunk);
        let ZJ = 0;
        ZJ |= 8, ZJ |= 16, ZJ |= 32, ZJ |= 131072;
        const cJ = JJ.currentChunk.samples[1] ?? JJ.currentChunk.samples[0],
          eJ = {
            duration: cJ.timescaleUnitsToNextSample,
            size: cJ.size,
            flags: dZ(cJ)
          };
        return uJ("tfhd", 0, 131128, [HJ(JJ.track.id), HJ(eJ.duration), HJ(eJ.size), HJ(eJ.flags)])
      },
      uZ = JJ => ((0, PJ.L)(JJ.currentChunk), uJ("tfdt", 1, 0, [vJ(Sc(JJ.currentChunk.startTimestamp, JJ.timescale))])),
      OZ = JJ => {
        (0, PJ.L)(JJ.currentChunk);
        const ZJ = JJ.currentChunk.samples.map((JJ => JJ.timescaleUnitsToNextSample)),
          cJ = JJ.currentChunk.samples.map((JJ => JJ.size)),
          eJ = JJ.currentChunk.samples.map(dZ),
          sJ = JJ.currentChunk.samples.map((ZJ => Sc(ZJ.timestamp - ZJ.decodeTimestamp, JJ.timescale))),
          nJ = new Set(ZJ),
          WJ = new Set(cJ),
          xJ = new Set(eJ),
          FJ = new Set(sJ),
          iJ = 2 === xJ.size && eJ[0] !== eJ[1],
          hJ = nJ.size > 1,
          SJ = WJ.size > 1,
          RJ = !iJ && xJ.size > 1,
          CJ = FJ.size > 1 || [...FJ].some((JJ => 0 !== JJ));
        let tJ = 0;
        return tJ |= 1, tJ |= 4 * +iJ, tJ |= 256 * +hJ, tJ |= 512 * +SJ, tJ |= 1024 * +RJ, tJ |= 2048 * +CJ, uJ("trun", 1, tJ, [HJ(JJ.currentChunk.samples.length), HJ(JJ.currentChunk.offset - JJ.currentChunk.moofOffset || 0), iJ ? HJ(eJ[0]) : [], JJ.currentChunk.samples.map(((JJ, nJ) => [hJ ? HJ(ZJ[nJ]) : [], SJ ? HJ(cJ[nJ]) : [], RJ ? HJ(eJ[nJ]) : [], CJ ? aJ(sJ[nJ]) : []]))])
      },
      KZ = JJ => uJ("tfra", 1, 0, [HJ(JJ.track.id), HJ(63), HJ(JJ.finalizedChunks.length), JJ.finalizedChunks.map((ZJ => [vJ(Sc(ZJ.samples[0].timestamp, JJ.timescale)), vJ(ZJ.moofOffset), HJ(ZJ.trafIndex + 1), HJ(1), HJ(1)]))]),
      lZ = () => uJ("mfro", 0, 0, [HJ(0)]),
      NZ = () => YJ("vtte"),
      yZ = (JJ, ZJ, cJ, eJ, sJ) => YJ("vttc", void 0, [null !== sJ ? YJ("vsid", [aJ(sJ)]) : null, null !== cJ ? YJ("iden", [...PJ.id.encode(cJ)]) : null, null !== ZJ ? YJ("ctim", [...PJ.id.encode((0, pJ.c)(ZJ))]) : null, null !== eJ ? YJ("sttg", [...PJ.id.encode(eJ)]) : null, YJ("payl", [...PJ.id.encode(JJ)])]),
      DZ = JJ => YJ("vtta", [...PJ.id.encode(JJ)]),
      BZ = JJ => {
        const ZJ = [],
          cJ = JJ.format._options.metadataFormat ?? "auto",
          eJ = JJ.output._metadataTags;
        if ("mdir" === cJ || "auto" === cJ && !JJ.isQuickTime) {
          const JJ = UZ(eJ);
          JJ && ZJ.push(JJ)
        } else if ("mdta" === cJ) {
          const JJ = TZ(eJ);
          JJ && ZJ.push(JJ)
        } else("udta" === cJ || "auto" === cJ && JJ.isQuickTime) && rZ(ZJ, JJ.output._metadataTags);
        return 0 === ZJ.length ? null : YJ("udta", void 0, ZJ)
      },
      rZ = (JJ, ZJ) => {
        for (const {
            key: cJ,
            value: eJ
          }
          of(0, PJ.jc)(ZJ)) switch (cJ) {
          case "title":
            JJ.push(mZ("\xa9nam", eJ));
            break;
          case "description":
            JJ.push(mZ("\xa9des", eJ));
            break;
          case "artist":
            JJ.push(mZ("\xa9ART", eJ));
            break;
          case "album":
            JJ.push(mZ("\xa9alb", eJ));
            break;
          case "albumArtist":
            JJ.push(mZ("albr", eJ));
            break;
          case "genre":
            JJ.push(mZ("\xa9gen", eJ));
            break;
          case "date":
            JJ.push(mZ("\xa9day", eJ.toISOString().slice(0, 10)));
            break;
          case "comment":
            JJ.push(mZ("\xa9cmt", eJ));
            break;
          case "lyrics":
            JJ.push(mZ("\xa9lyr", eJ));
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
            (0, PJ.H)(cJ)
        }
        if (ZJ.raw)
          for (const cJ in ZJ.raw) {
            const eJ = ZJ.raw[cJ];
            null == eJ || 4 !== cJ.length || JJ.some((JJ => JJ.type === cJ)) || ("string" === typeof eJ ? JJ.push(mZ(cJ, eJ)) : eJ instanceof Uint8Array && JJ.push(YJ(cJ, Array.from(eJ))))
          }
      },
      mZ = (JJ, ZJ) => {
        const cJ = PJ.id.encode(ZJ);
        return YJ(JJ, [AJ(cJ.length), AJ(Wc("und")), Array.from(cJ)])
      },
      fZ = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      XZ = (JJ, ZJ) => {
        const cJ = [];
        for (const {
            key: eJ,
            value: sJ
          }
          of(0, PJ.jc)(JJ)) switch (eJ) {
          case "title":
            cJ.push({
              key: ZJ ? "title" : "\xa9nam",
              value: oZ(sJ)
            });
            break;
          case "description":
            cJ.push({
              key: ZJ ? "description" : "\xa9des",
              value: oZ(sJ)
            });
            break;
          case "artist":
            cJ.push({
              key: ZJ ? "artist" : "\xa9ART",
              value: oZ(sJ)
            });
            break;
          case "album":
            cJ.push({
              key: ZJ ? "album" : "\xa9alb",
              value: oZ(sJ)
            });
            break;
          case "albumArtist":
            cJ.push({
              key: ZJ ? "album_artist" : "aART",
              value: oZ(sJ)
            });
            break;
          case "comment":
            cJ.push({
              key: ZJ ? "comment" : "\xa9cmt",
              value: oZ(sJ)
            });
            break;
          case "genre":
            cJ.push({
              key: ZJ ? "genre" : "\xa9gen",
              value: oZ(sJ)
            });
            break;
          case "beatsPerMinute":
            ZJ || cJ.push({
              key: "tmpo",
              value: YJ("data", [HJ(21), HJ(0), AJ(sJ)])
            });
            break;
          case "lyrics":
            cJ.push({
              key: ZJ ? "lyrics" : "\xa9lyr",
              value: oZ(sJ)
            });
            break;
          case "date":
            cJ.push({
              key: ZJ ? "date" : "\xa9day",
              value: oZ(sJ.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const JJ of sJ) "coverFront" === JJ.kind && cJ.push({
              key: "covr",
              value: YJ("data", [HJ(fZ[JJ.mimeType] ?? 0), HJ(0), Array.from(JJ.data)])
            });
            break;
          case "trackNumber":
            if (ZJ) {
              const ZJ = void 0 !== JJ.tracksTotal ? `${sJ}/${JJ.tracksTotal}` : sJ.toString();
              cJ.push({
                key: "track",
                value: oZ(ZJ)
              })
            } else cJ.push({
              key: "trkn",
              value: YJ("data", [HJ(0), HJ(0), AJ(0), AJ(sJ), AJ(JJ.tracksTotal ?? 0), AJ(0)])
            });
            break;
          case "discNumber":
            ZJ || cJ.push({
              key: "disc",
              value: YJ("data", [HJ(0), HJ(0), AJ(0), AJ(sJ), AJ(JJ.discsTotal ?? 0), AJ(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, PJ.H)(eJ)
        }
        if (JJ.raw)
          for (const eJ in JJ.raw) {
            const sJ = JJ.raw[eJ];
            null == sJ || !ZJ && 4 !== eJ.length || cJ.some((JJ => JJ.key === eJ)) || ("string" === typeof sJ ? cJ.push({
              key: eJ,
              value: oZ(sJ)
            }) : sJ instanceof Uint8Array ? cJ.push({
              key: eJ,
              value: YJ("data", [HJ(0), HJ(0), Array.from(sJ)])
            }) : sJ instanceof RJ.h && cJ.push({
              key: eJ,
              value: YJ("data", [HJ(fZ[sJ.mimeType] ?? 0), HJ(0), Array.from(sJ.data)])
            }))
          }
        return cJ
      },
      UZ = JJ => {
        const ZJ = XZ(JJ, !1);
        return 0 === ZJ.length ? null : uJ("meta", 0, 0, void 0, [TJ(!1, "mdir", "", "appl"), YJ("ilst", void 0, ZJ.map((JJ => YJ(JJ.key, void 0, [JJ.value]))))])
      },
      TZ = JJ => {
        const ZJ = XZ(JJ, !0);
        return 0 === ZJ.length ? null : YJ("meta", void 0, [TJ(!1, "mdta", ""), uJ("keys", 0, 0, [HJ(ZJ.length)], ZJ.map((JJ => YJ("mdta", [...PJ.id.encode(JJ.key)])))), YJ("ilst", void 0, ZJ.map(((JJ, ZJ) => {
          const cJ = String.fromCharCode(...HJ(ZJ + 1));
          return YJ(cJ, void 0, [JJ.value])
        })))])
      },
      oZ = JJ => YJ("data", [HJ(1), HJ(0), ...PJ.id.encode(JJ)]),
      Jc = (JJ, ZJ) => {
        switch (JJ) {
          case "avc":
            return ZJ.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return ZJ
        }
      },
      Zc = {
        avc: JJ => JJ.info.decoderConfig && YJ("avcC", [...(0, PJ.nd)(JJ.info.decoderConfig.description)]),
        hevc: JJ => JJ.info.decoderConfig && YJ("hvcC", [...(0, PJ.nd)(JJ.info.decoderConfig.description)]),
        vp8: iZ,
        vp9: iZ,
        av1: JJ => YJ("av1C", (0, sJ.H)(JJ.info.decoderConfig.codec)),
        prores: null
      },
      cc = (JJ, ZJ, cJ) => {
        switch (JJ) {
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
            return ZJ
        }
        if (cJ) switch (JJ) {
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
        } else switch (JJ) {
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
      ec = (JJ, ZJ) => {
        switch (JJ) {
          case "aac":
          case "mp3":
          case "vorbis":
            return SZ;
          case "opus":
            return gZ;
          case "flac":
            return pZ;
          case "ac3":
            return jZ;
          case "eac3":
            return IZ;
          case "dts":
            return wZ
        }
        if (ZJ) switch (JJ) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return RZ
        } else switch (JJ) {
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
            return qZ
        }
        return null
      },
      sc = {
        webvtt: "wvtt"
      },
      nc = {
        webvtt: JJ => YJ("vttC", [...PJ.id.encode(JJ.info.config.description)])
      },
      Wc = JJ => {
        (0, PJ.L)(3 === JJ.length);
        let ZJ = 0;
        for (let cJ = 0; cJ < 3; cJ++) ZJ <<= 5, ZJ += JJ.charCodeAt(cJ) - 96;
        return ZJ
      };
    var Pc = cJ(41576),
      xc = cJ(41580);
    const Fc = JJ => {
        const ZJ = JJ.filePos,
          cJ = iJ(JJ, 9),
          eJ = new gJ.e(cJ);
        if (4095 !== eJ.readBits(12)) return null;
        eJ.skipBits(1);
        if (0 !== eJ.readBits(2)) return null;
        const sJ = eJ.readBits(1),
          nJ = eJ.readBits(2) + 1,
          WJ = eJ.readBits(4);
        if (15 === WJ) return null;
        eJ.skipBits(1);
        const PJ = eJ.readBits(3);
        if (0 === PJ) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        eJ.skipBits(1), eJ.skipBits(1), eJ.skipBits(1), eJ.skipBits(1);
        const xJ = eJ.readBits(13);
        eJ.skipBits(11);
        const FJ = eJ.readBits(2) + 1;
        if (1 !== FJ) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let hJ = null;
        return 1 === sJ ? JJ.filePos -= 2 : hJ = eJ.readBits(16), {
          objectType: nJ,
          samplingFrequencyIndex: WJ,
          channelConfiguration: PJ,
          frameLength: xJ,
          numberOfAacFrames: FJ,
          crcCheck: hJ,
          startPos: ZJ
        }
      },
      ic = 57600,
      hc = JJ => {
        const ZJ = {},
          cJ = JJ.track;
        return void 0 !== cJ.metadata.name && (ZJ.name = cJ.metadata.name), ZJ
      },
      Sc = function(JJ, ZJ) {
        const cJ = JJ * ZJ;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(cJ) : cJ
      },
      Rc = JJ => {
        if (0 === JJ.samples.length) return 0;
        let ZJ = 1 / 0,
          cJ = -1 / 0;
        for (let eJ = 0; eJ < JJ.samples.length; eJ++) {
          const sJ = JJ.samples[eJ];
          sJ.timestamp < ZJ && (ZJ = sJ.timestamp), sJ.timestamp + sJ.duration > cJ && (cJ = sJ.timestamp + sJ.duration)
        }
        return ZJ === 1 / 0 ? 0 : cJ - ZJ
      };
    class Cc extends CJ {
      constructor(JJ, ZJ) {
        super(JJ), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new xc.b, this.auxWriter = new Pc.b(this.auxTarget, !1), this.auxBoxWriter = new jJ(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, PJ.Gc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = ZJ, this.formatOptions = {
          ...ZJ._options
        }, this.isQuickTime = ZJ instanceof Yc, this.isCmaf = ZJ instanceof Mc, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (ZJ instanceof Mc ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const JJ = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((JJ => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : JJ instanceof xc.b)), this.boxWriter = new jJ(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof xc.b && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const JJ = await this.output._getInitTarget(),
            ZJ = new Pc.b(JJ, !0);
          ZJ.start(), this.initWriter = ZJ, this.initBoxWriter = new jJ(ZJ)
        }
        const ZJ = this.output.tracks.some((JJ => JJ.isVideoTrack() && "avc" === JJ.source._codec));
        {
          const JJ = this.initBoxWriter ?? this.boxWriter;
          if ((0, PJ.L)(JJ), this.formatOptions.onFtyp && JJ.writer.startTrackingWrites(), JJ.writeBox((JJ => {
              const ZJ = 512;
              return JJ.isQuickTime ? YJ("ftyp", [dJ("qt  "), HJ(ZJ), dJ("qt  ")]) : JJ.fragmented ? JJ.cmaf ? YJ("ftyp", [dJ("iso5"), HJ(ZJ), dJ("iso5"), dJ("iso6"), dJ("mp41"), dJ("cmfc"), dJ("dash")]) : YJ("ftyp", [dJ("iso5"), HJ(ZJ), dJ("iso5"), dJ("iso6"), dJ("mp41")]) : YJ("ftyp", [dJ("isom"), HJ(ZJ), dJ("isom"), JJ.holdsAvc ? dJ("avc1") : [], dJ("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: ZJ,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: ZJ,
              start: cJ
            } = JJ.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(ZJ, cJ)
          }
          this.ftypSize = JJ.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const cJ of this.output.tracks)
            if (void 0 === cJ.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, PJ.L)(this.writer), (0, PJ.L)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = lJ(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const cJ of this.output.tracks) cJ.isVideoTrack() && cJ.metadata.decoderConfig ? this.getVideoTrackData(cJ, cJ.metadata.primingPacket ?? null, {
          decoderConfig: cJ.metadata.decoderConfig
        }) : cJ.isAudioTrack() && cJ.metadata.decoderConfig && this.getAudioTrackData(cJ, cJ.metadata.primingPacket ?? null, {
          decoderConfig: cJ.metadata.decoderConfig
        });
        JJ()
      }
      allTracksAreKnown() {
        for (const JJ of this.output.tracks)
          if (!JJ.source._closed && !this.trackDatas.some((ZJ => ZJ.track === JJ))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const JJ = this.trackDatas.map((JJ => {
          if ("video" === JJ.type) return JJ.info.decoderConfig.codec;
          if ("audio" === JJ.type) return JJ.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [JJ.track.source._codec]
        }));
        return (JJ => {
          let ZJ = (JJ.hasVideo ? "video/" : JJ.hasAudio ? "audio/" : "application/") + (JJ.isQuickTime ? "quicktime" : "mp4");
          JJ.codecStrings.length > 0 && (ZJ += `; codecs="${[...new Set(JJ.codecStrings)].join(", ")}"`);
          return ZJ
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((JJ => "video" === JJ.type)),
          hasAudio: this.trackDatas.some((JJ => "audio" === JJ.type)),
          codecStrings: JJ
        })
      }
      getVideoTrackData(JJ, ZJ, cJ) {
        const eJ = this.trackDatas.find((ZJ => ZJ.track === JJ));
        if (eJ) return eJ;
        (0, sJ.db)(cJ, JJ.source._codec), (0, PJ.L)(cJ), (0, PJ.L)(cJ.decoderConfig);
        const nJ = {
          ...cJ.decoderConfig
        };
        (0, PJ.L)(void 0 !== nJ.codedWidth), (0, PJ.L)(void 0 !== nJ.codedHeight);
        let WJ = !1;
        if ("avc" !== JJ.source._codec || nJ.description) {
          if ("hevc" === JJ.source._codec && !nJ.description) {
            if (!ZJ) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const JJ = (0, tJ.U)(ZJ.data);
            if (!JJ) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            nJ.description = (0, tJ.zb)(JJ), WJ = !0
          }
        } else {
          if (!ZJ) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const JJ = (0, tJ.M)(ZJ.data);
          if (!JJ) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          nJ.description = (0, tJ.yb)(JJ), WJ = !0
        }
        const xJ = (0, PJ.gb)(1 / (JJ.metadata.frameRate ?? ic), 1e6).den,
          FJ = nJ.displayAspectWidth,
          iJ = nJ.displayAspectHeight,
          hJ = void 0 === FJ || void 0 === iJ ? {
            num: 1,
            den: 1
          } : (0, PJ.cd)({
            num: FJ * nJ.codedHeight,
            den: iJ * nJ.codedWidth
          }),
          SJ = "ap4h" === nJ.codec || "ap4x" === nJ.codec,
          RJ = {
            muxer: this,
            track: JJ,
            type: "video",
            info: {
              width: nJ.codedWidth,
              height: nJ.codedHeight,
              pixelAspectRatio: hJ,
              decoderConfig: nJ,
              requiresAnnexBTransformation: WJ,
              hasAlphaChannel: SJ
            },
            timescale: xJ,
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
            avgBitrate: JJ.source._nominalBitrate ?? JJ.metadata.averageBitrate ?? 0,
            maxBitrate: JJ.source._nominalBitrate ?? JJ.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(RJ), this.trackDatas.sort(((JJ, ZJ) => JJ.track.id - ZJ.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), RJ
      }
      getAudioTrackData(JJ, ZJ, cJ) {
        const nJ = this.trackDatas.find((ZJ => ZJ.track === JJ));
        if (nJ) return nJ;
        (0, sJ.Z)(cJ, JJ.source._codec), (0, PJ.L)(cJ), (0, PJ.L)(cJ.decoderConfig);
        const WJ = {
          ...cJ.decoderConfig
        };
        let FJ = !1;
        if ("aac" === JJ.source._codec && !WJ.description) {
          if (!ZJ) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const JJ = Fc(xJ.tempFromBytes(ZJ.data));
          if (!JJ) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const cJ = eJ.e[JJ.samplingFrequencyIndex],
            sJ = eJ.d[JJ.channelConfiguration];
          if (void 0 === cJ || void 0 === sJ) throw new Error("Invalid ADTS frame header.");
          WJ.description = (0, eJ.f)({
            objectType: JJ.objectType,
            outputSampleRate: cJ,
            outputNumberOfChannels: sJ
          }), FJ = !0
        }
        if (!ZJ) {
          if ("ac3" === JJ.source._codec || "eac3" === JJ.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === JJ.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const iJ = {
          muxer: this,
          track: JJ,
          type: "audio",
          info: {
            numberOfChannels: cJ.decoderConfig.numberOfChannels,
            sampleRate: cJ.decoderConfig.sampleRate,
            decoderConfig: WJ,
            requiresPcmTransformation: !this.isFragmented && sJ.o.includes(JJ.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: FJ,
            primingPacket: ZJ
          },
          timescale: WJ.sampleRate,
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
          avgBitrate: JJ.source._nominalBitrate ?? JJ.metadata.averageBitrate ?? 0,
          maxBitrate: JJ.source._nominalBitrate ?? JJ.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(iJ), this.trackDatas.sort(((JJ, ZJ) => JJ.track.id - ZJ.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), iJ
      }
      getSubtitleTrackData(JJ, ZJ) {
        const cJ = this.trackDatas.find((ZJ => ZJ.track === JJ));
        if (cJ) return cJ;
        (0, sJ.$)(ZJ), (0, PJ.L)(ZJ), (0, PJ.L)(ZJ.config);
        const eJ = {
          muxer: this,
          track: JJ,
          type: "subtitle",
          info: {
            config: ZJ.config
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
          avgBitrate: JJ.source._nominalBitrate ?? JJ.metadata.averageBitrate ?? 0,
          maxBitrate: JJ.source._nominalBitrate ?? JJ.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(eJ), this.trackDatas.sort(((JJ, ZJ) => JJ.track.id - ZJ.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), eJ
      }
      async addEncodedVideoPacket(JJ, ZJ, cJ) {
        const eJ = await this.mutex.acquire();
        try {
          const eJ = this.getVideoTrackData(JJ, ZJ, cJ);
          let sJ = ZJ.data;
          if (eJ.info.requiresAnnexBTransformation) {
            const JJ = [...(0, tJ.cb)(sJ)].map((JJ => sJ.subarray(JJ.offset, JJ.offset + JJ.length)));
            if (0 === JJ.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            sJ = (0, tJ.x)(JJ, 4)
          }
          this.validateTimestamp(eJ.track, ZJ.timestamp, "key" === ZJ.type);
          const nJ = this.createSampleForTrack(eJ, sJ, ZJ.timestamp, ZJ.duration, ZJ.type);
          await this.registerSample(eJ, nJ)
        } finally {
          eJ()
        }
      }
      async addEncodedAudioPacket(JJ, ZJ, cJ) {
        const eJ = await this.mutex.acquire();
        try {
          const eJ = this.getAudioTrackData(JJ, ZJ, cJ);
          let nJ = ZJ.data;
          if (eJ.info.requiresAdtsStripping) {
            const JJ = Fc(xJ.tempFromBytes(nJ));
            if (!JJ) throw new Error("Expected ADTS frame, didn't get one.");
            const ZJ = null === JJ.crcCheck ? 7 : 9;
            nJ = nJ.subarray(ZJ)
          }
          this.validateTimestamp(eJ.track, ZJ.timestamp, "key" === ZJ.type);
          let WJ = ZJ.timestamp,
            PJ = ZJ.duration;
          if (eJ.info.requiresPcmTransformation) {
            const JJ = (0, sJ.V)(eJ.info.decoderConfig.codec).sampleSize * eJ.info.numberOfChannels;
            if (PJ = nJ.byteLength / JJ / eJ.info.sampleRate, null !== eJ.info.expectedNextPcmPacketTimestamp) {
              const JJ = WJ - eJ.info.expectedNextPcmPacketTimestamp;
              if (JJ < .01) WJ = eJ.info.expectedNextPcmPacketTimestamp;
              else {
                const ZJ = await this.padWithSilence(eJ, eJ.info.expectedNextPcmPacketTimestamp, JJ);
                WJ = eJ.info.expectedNextPcmPacketTimestamp + ZJ
              }
            }
            eJ.info.expectedNextPcmPacketTimestamp = WJ + PJ
          }
          const FJ = this.createSampleForTrack(eJ, nJ, WJ, PJ, ZJ.type);
          await this.registerSample(eJ, FJ)
        } finally {
          eJ()
        }
      }
      async padWithSilence(JJ, ZJ, cJ) {
        const eJ = Sc(cJ, JJ.timescale);
        if (cJ = eJ / JJ.timescale, eJ > 0) {
          const {
            sampleSize: nJ,
            silentValue: WJ
          } = (0, sJ.V)(JJ.info.decoderConfig.codec), PJ = eJ * JJ.info.numberOfChannels, xJ = new Uint8Array(nJ * PJ).fill(WJ), FJ = this.createSampleForTrack(JJ, new Uint8Array(xJ.buffer), ZJ, cJ, "key");
          await this.registerSample(JJ, FJ)
        }
        return cJ
      }
      async addSubtitleCue(JJ, ZJ, cJ) {
        const eJ = await this.mutex.acquire();
        try {
          const eJ = this.getSubtitleTrackData(JJ, cJ);
          this.validateTimestamp(eJ.track, ZJ.timestamp, !0), "webvtt" === JJ.source._codec && (eJ.cueQueue.push(ZJ), await this.processWebVTTCues(eJ, ZJ.timestamp))
        } finally {
          eJ()
        }
      }
      async processWebVTTCues(JJ, ZJ) {
        for (; JJ.cueQueue.length > 0;) {
          JJ.lastCueEndTimestamp ??= Math.min(0, JJ.cueQueue[0].timestamp);
          const cJ = new Set([]);
          for (const FJ of JJ.cueQueue)(0, PJ.L)(FJ.timestamp <= ZJ), (0, PJ.L)(JJ.lastCueEndTimestamp <= FJ.timestamp + FJ.duration), cJ.add(Math.max(FJ.timestamp, JJ.lastCueEndTimestamp)), cJ.add(FJ.timestamp + FJ.duration);
          const eJ = [...cJ].sort(((JJ, ZJ) => JJ - ZJ)),
            sJ = eJ[0],
            nJ = eJ[1] ?? sJ;
          if (ZJ < nJ) break;
          if (JJ.lastCueEndTimestamp < sJ) {
            this.auxWriter.seek(0);
            const ZJ = NZ();
            this.auxBoxWriter.writeBox(ZJ);
            const cJ = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              eJ = this.createSampleForTrack(JJ, cJ, JJ.lastCueEndTimestamp, sJ - JJ.lastCueEndTimestamp, "key");
            await this.registerSample(JJ, eJ), JJ.lastCueEndTimestamp = sJ
          }
          this.auxWriter.seek(0);
          for (let ZJ = 0; ZJ < JJ.cueQueue.length; ZJ++) {
            const cJ = JJ.cueQueue[ZJ];
            if (cJ.timestamp >= nJ) break;
            pJ.f.lastIndex = 0;
            const eJ = pJ.f.test(cJ.text),
              WJ = cJ.timestamp + cJ.duration;
            let PJ = JJ.cueToSourceId.get(cJ);
            if (void 0 === PJ && nJ < WJ && (PJ = JJ.nextSourceId++, JJ.cueToSourceId.set(cJ, PJ)), cJ.notes) {
              const JJ = DZ(cJ.notes);
              this.auxBoxWriter.writeBox(JJ)
            }
            const xJ = yZ(cJ.text, eJ ? sJ : null, cJ.identifier ?? null, cJ.settings ?? null, PJ ?? null);
            this.auxBoxWriter.writeBox(xJ), WJ === nJ && JJ.cueQueue.splice(ZJ--, 1)
          }
          const WJ = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            xJ = this.createSampleForTrack(JJ, WJ, sJ, nJ - sJ, "key");
          await this.registerSample(JJ, xJ), JJ.lastCueEndTimestamp = nJ
        }
      }
      createSampleForTrack(JJ, ZJ, cJ, eJ, sJ) {
        return {
          timestamp: cJ,
          decodeTimestamp: cJ,
          duration: eJ,
          data: ZJ,
          size: ZJ.byteLength,
          type: sJ,
          timescaleUnitsToNextSample: Sc(eJ, JJ.timescale)
        }
      }
      processTimestamps(JJ, ZJ) {
        if (0 === JJ.timestampProcessingQueue.length) return;
        if ("audio" === JJ.type && JJ.info.requiresPcmTransformation) {
          (0, PJ.L)(!this.isFragmented), JJ.startTimestampOffset ??= JJ.timestampProcessingQueue[0].timestamp;
          let ZJ = 0;
          for (let cJ = 0; cJ < JJ.timestampProcessingQueue.length; cJ++) {
            const eJ = JJ.timestampProcessingQueue[cJ];
            ZJ += Sc(eJ.duration, JJ.timescale)
          }
          if (0 === JJ.timeToSampleTable.length) JJ.timeToSampleTable.push({
            sampleCount: ZJ,
            sampleDelta: 1
          });
          else {
            (0, PJ.mc)(JJ.timeToSampleTable).sampleCount += ZJ
          }
          return void(JJ.timestampProcessingQueue.length = 0)
        }
        const cJ = JJ.timestampProcessingQueue.map((JJ => JJ.timestamp)).sort(((JJ, ZJ) => JJ - ZJ));
        this.isFragmented ? JJ.startTimestampOffset ??= Math.min(cJ[0], 0) : JJ.startTimestampOffset ??= cJ[0];
        for (let eJ = 0; eJ < JJ.timestampProcessingQueue.length; eJ++) {
          const ZJ = JJ.timestampProcessingQueue[eJ];
          ZJ.decodeTimestamp = cJ[eJ];
          const sJ = Sc(ZJ.timestamp - ZJ.decodeTimestamp, JJ.timescale),
            nJ = Sc(ZJ.duration, JJ.timescale);
          if (null !== JJ.lastTimescaleUnits) {
            (0, PJ.L)(JJ.lastSample);
            const cJ = Sc(ZJ.decodeTimestamp, JJ.timescale, !1),
              eJ = Math.round(cJ - JJ.lastTimescaleUnits);
            if ((0, PJ.L)(eJ >= 0), JJ.lastTimescaleUnits += eJ, JJ.lastSample.timescaleUnitsToNextSample = eJ, !this.isFragmented) {
              let ZJ = (0, PJ.mc)(JJ.timeToSampleTable);
              if ((0, PJ.L)(ZJ), 1 === ZJ.sampleCount) {
                ZJ.sampleDelta = eJ;
                const cJ = JJ.timeToSampleTable[JJ.timeToSampleTable.length - 2];
                cJ && cJ.sampleDelta === eJ && (cJ.sampleCount++, JJ.timeToSampleTable.pop(), ZJ = cJ)
              } else ZJ.sampleDelta !== eJ && (ZJ.sampleCount--, JJ.timeToSampleTable.push(ZJ = {
                sampleCount: 1,
                sampleDelta: eJ
              }));
              ZJ.sampleDelta === nJ ? ZJ.sampleCount++ : JJ.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: nJ
              });
              const cJ = (0, PJ.mc)(JJ.compositionTimeOffsetTable);
              (0, PJ.L)(cJ), cJ.sampleCompositionTimeOffset === sJ ? cJ.sampleCount++ : JJ.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: sJ
              })
            }
          } else JJ.lastTimescaleUnits = Sc(ZJ.decodeTimestamp, JJ.timescale, !1), this.isFragmented || (JJ.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: nJ
          }), JJ.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: sJ
          }));
          JJ.lastSample = ZJ
        }
        if (JJ.timestampProcessingQueue.length = 0, (0, PJ.L)(JJ.lastSample), (0, PJ.L)(null !== JJ.lastTimescaleUnits), void 0 !== ZJ && 0 === JJ.lastSample.timescaleUnitsToNextSample) {
          (0, PJ.L)("key" === ZJ.type);
          const cJ = Sc(ZJ.timestamp, JJ.timescale, !1),
            eJ = Math.round(cJ - JJ.lastTimescaleUnits);
          JJ.lastSample.timescaleUnitsToNextSample = eJ
        }
      }
      async registerSample(JJ, ZJ) {
        "key" === ZJ.type && this.processTimestamps(JJ, ZJ), JJ.timestampProcessingQueue.push(ZJ), this.isFragmented ? (JJ.sampleQueue.push(ZJ), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(JJ, ZJ) : await this.addSampleToTrack(JJ, ZJ)
      }
      async addSampleToTrack(JJ, ZJ) {
        if (!this.isFragmented && (JJ.samples.push(ZJ), "reserve" === this.fastStart)) {
          const ZJ = JJ.track.metadata.maximumPacketCount;
          if ((0, PJ.L)(void 0 !== ZJ), JJ.samples.length > ZJ) throw new Error(`Track #${JJ.track.id} has already reached the maximum packet count (${ZJ}). Either add less packets or increase the maximum packet count.`)
        }
        let cJ = !1;
        if (JJ.currentChunk) {
          JJ.currentChunk.startTimestamp = Math.min(JJ.currentChunk.startTimestamp, ZJ.timestamp);
          const eJ = ZJ.timestamp - JJ.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const sJ = this.trackDatas.every((cJ => {
              if (JJ === cJ) return "key" === ZJ.type;
              const eJ = cJ.sampleQueue[0];
              return eJ ? "key" === eJ.type : cJ.closed
            }));
            eJ >= this.minimumFragmentDuration && sJ && ZJ.timestamp > this.maxWrittenTimestamp && (cJ = !0, await this.finalizeFragment())
          } else cJ = eJ >= .5
        } else cJ = !0;
        cJ && (JJ.currentChunk && await this.finalizeCurrentChunk(JJ), JJ.currentChunk = {
          startTimestamp: ZJ.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, PJ.L)(JJ.currentChunk), JJ.currentChunk.samples.push(ZJ), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, ZJ.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, ZJ.timestamp + ZJ.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, ZJ.timestamp))
      }
      async finalizeCurrentChunk(JJ) {
        if ((0, PJ.L)(!this.isFragmented), (0, PJ.L)(this.writer), !JJ.currentChunk) return;
        JJ.finalizedChunks.push(JJ.currentChunk), this.finalizedChunks.push(JJ.currentChunk);
        let ZJ = JJ.currentChunk.samples.length;
        if ("audio" === JJ.type && JJ.info.requiresPcmTransformation && (ZJ = JJ.currentChunk.samples.reduce(((ZJ, cJ) => ZJ + Sc(cJ.duration, JJ.timescale)), 0)), 0 !== JJ.compactlyCodedChunkTable.length && (0, PJ.mc)(JJ.compactlyCodedChunkTable).samplesPerChunk === ZJ || JJ.compactlyCodedChunkTable.push({
            firstChunk: JJ.finalizedChunks.length,
            samplesPerChunk: ZJ
          }), "in-memory" !== this.fastStart) {
          JJ.currentChunk.offset = this.writer.getPos();
          for (const ZJ of JJ.currentChunk.samples)(0, PJ.L)(ZJ.data), this.writer.write(ZJ.data), ZJ.data = null;
          await this.writer.flush()
        } else JJ.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, PJ.L)(this.isFragmented), JJ || this.allTracksAreKnown()) JJ: for (;;) {
          let ZJ = null,
            cJ = 1 / 0;
          for (const sJ of this.trackDatas) {
            if (!JJ && 0 === sJ.sampleQueue.length && !sJ.closed) break JJ;
            sJ.sampleQueue.length > 0 && sJ.sampleQueue[0].timestamp < cJ && (ZJ = sJ, cJ = sJ.sampleQueue[0].timestamp)
          }
          if (!ZJ) break;
          const eJ = ZJ.sampleQueue.shift();
          await this.addSampleToTrack(ZJ, eJ)
        }
      }
      async finalizeFragment() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, PJ.L)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const JJ = this.initBoxWriter ?? this.boxWriter;
          (0, PJ.L)(JJ), this.formatOptions.onMoov && JJ.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const ZJ = NJ(this);
          if (JJ.writeBox(ZJ), this.formatOptions.onMoov) {
            const {
              data: ZJ,
              start: cJ
            } = JJ.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ZJ, cJ)
          }
          if (this.isCmaf) {
            (0, PJ.L)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new jJ(this.writer);
            const JJ = this.boxWriter.measureBox(OJ()),
              ZJ = this.boxWriter.measureBox(KJ(this, 0));
            this.segmentHeaderSize = JJ + ZJ, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, PJ.L)(this.writer), (0, PJ.L)(this.boxWriter);
        const ZJ = this.trackDatas.filter((JJ => JJ.currentChunk));
        if (0 === ZJ.length) return void(JJ && await this.writer.flush());
        const cJ = this.nextFragmentNumber++,
          eJ = GZ(cJ, ZJ),
          sJ = this.writer.getPos(),
          nJ = sJ + this.boxWriter.measureBox(eJ);
        let WJ = nJ + 8,
          xJ = 1 / 0;
        for (let RJ = 0; RJ < ZJ.length; RJ++) {
          const JJ = ZJ[RJ];
          (0, PJ.L)(JJ.currentChunk), (0, PJ.L)(null !== JJ.startTimestampOffset), JJ.currentChunk.offset = WJ, JJ.currentChunk.moofOffset = sJ, JJ.currentChunk.trafIndex = RJ, JJ.currentChunk.startTimestamp -= JJ.startTimestampOffset;
          for (const ZJ of JJ.currentChunk.samples) WJ += ZJ.size, ZJ.timestamp -= JJ.startTimestampOffset, ZJ.decodeTimestamp -= JJ.startTimestampOffset;
          xJ = Math.min(xJ, JJ.currentChunk.startTimestamp)
        }
        const FJ = WJ - nJ,
          iJ = FJ >= 2 ** 32;
        if (iJ)
          for (const PJ of ZJ) PJ.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const hJ = GZ(cJ, ZJ);
        if (this.boxWriter.writeBox(hJ), this.formatOptions.onMoof) {
          const {
            data: JJ,
            start: ZJ
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(JJ, ZJ, xJ)
        }(0, PJ.L)(this.writer.getPos() === nJ), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const SJ = lJ(iJ);
        SJ.size = FJ, this.boxWriter.writeBox(SJ), this.writer.seek(nJ + (iJ ? 16 : 8));
        for (const PJ of ZJ)
          for (const JJ of PJ.currentChunk.samples) this.writer.write(JJ.data), JJ.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: JJ,
            start: ZJ
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(JJ, ZJ)
        }
        for (const PJ of ZJ) PJ.finalizedChunks.push(PJ.currentChunk), this.finalizedChunks.push(PJ.currentChunk), PJ.currentChunk = null;
        JJ && await this.writer.flush()
      }
      async registerSampleFastStartReserve(JJ, ZJ) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(JJ, ZJ)) : JJ.sampleQueue.push(ZJ)
      }
      async createFastStartReserveMdat() {
        (0, PJ.L)(this.writer), (0, PJ.L)(this.boxWriter), this.ensureOneEnabledTrack();
        const JJ = NJ(this),
          ZJ = this.boxWriter.measureBox(JJ) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, PJ.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize + ZJ), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = lJ(!0), this.boxWriter.writeBox(this.mdat);
        for (const cJ of this.trackDatas) {
          for (const JJ of cJ.sampleQueue) await this.addSampleToTrack(cJ, JJ);
          cJ.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, PJ.L)("reserve" === this.fastStart);
        let JJ = 0;
        for (const ZJ of this.trackDatas) {
          const cJ = ZJ.track.metadata.maximumPacketCount;
          (0, PJ.L)(void 0 !== cJ), JJ += 8 * Math.ceil(2 / 3 * cJ), JJ += 4 * cJ, JJ += 8 * Math.ceil(2 / 3 * cJ), JJ += 12 * Math.ceil(2 / 3 * cJ), JJ += 4 * cJ, JJ += 8 * cJ
        }
        return JJ
      }
      async onTrackClose(JJ) {
        const ZJ = await this.mutex.acquire(),
          cJ = this.trackDatas.find((ZJ => ZJ.track === JJ));
        cJ && (cJ.closed = !0, "subtitle" === cJ.type && "webvtt" === JJ.source._codec && await this.processWebVTTCues(cJ, 1 / 0), this.processTimestamps(cJ)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), ZJ()
      }
      ensureOneEnabledTrack() {
        for (const JJ of ["video", "audio", "subtitle"]) {
          const ZJ = this.trackDatas.filter((ZJ => ZJ.type === JJ));
          if (0 === ZJ.length) continue;
          if (!ZJ.some((JJ => !1 !== JJ.track.metadata.disposition?.default))) {
            const JJ = ZJ[0];
            JJ.track.metadata.disposition = {
              ...JJ.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, PJ.L)(this.isFragmented);
        const JJ = await this.mutex.acquire();
        try {
          for (const JJ of this.trackDatas) "subtitle" === JJ.type && "webvtt" === JJ.track.source._codec && await this.processWebVTTCues(JJ, 1 / 0), this.processTimestamps(JJ);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          JJ()
        }
      }
      async finalize() {
        const JJ = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const cJ of this.trackDatas) cJ.closed = !0, "subtitle" === cJ.type && "webvtt" === cJ.track.source._codec && await this.processWebVTTCues(cJ, 1 / 0), this.processTimestamps(cJ);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const cJ of this.trackDatas) {
            await this.finalizeCurrentChunk(cJ);
            const JJ = Rc(cJ);
            if (JJ > 0) {
              let ZJ = 0;
              for (const JJ of cJ.samples) ZJ += JJ.size;
              cJ.avgBitrate = Math.round(8 * ZJ / JJ)
            } else cJ.avgBitrate = 0;
            let ZJ = 0,
              eJ = 0,
              sJ = 0;
            for (let nJ = 0; nJ < cJ.samples.length; nJ++) {
              const JJ = cJ.samples[nJ];
              for (eJ += JJ.size; JJ.decodeTimestamp - cJ.samples[ZJ].decodeTimestamp >= 1;) eJ -= cJ.samples[ZJ].size, ZJ++;
              sJ = Math.max(sJ, eJ)
            }
            if (cJ.maxBitrate = 8 * sJ, null !== cJ.startTimestampOffset)
              for (let nJ = 0; nJ < cJ.samples.length; nJ++) {
                const JJ = cJ.samples[nJ];
                JJ.timestamp -= cJ.startTimestampOffset, JJ.decodeTimestamp -= cJ.startTimestampOffset
              }
          }
        if ((0, PJ.L)(this.writer), (0, PJ.L)(this.boxWriter), "in-memory" === this.fastStart) {
          let JJ;
          this.mdat = lJ(!1);
          for (let cJ = 0; cJ < 2; cJ++) {
            const ZJ = NJ(this),
              cJ = this.boxWriter.measureBox(ZJ);
            JJ = this.boxWriter.measureBox(this.mdat);
            let eJ = this.writer.getPos() + cJ + JJ;
            for (const sJ of this.finalizedChunks) {
              sJ.offset = eJ;
              for (const {
                  data: ZJ
                }
                of sJ.samples)(0, PJ.L)(ZJ), eJ += ZJ.byteLength, JJ += ZJ.byteLength
            }
            if (eJ < 2 ** 32) break;
            JJ >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const ZJ = NJ(this);
          if (this.boxWriter.writeBox(ZJ), this.formatOptions.onMoov) {
            const {
              data: JJ,
              start: ZJ
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(JJ, ZJ)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = JJ, this.boxWriter.writeBox(this.mdat);
          for (const cJ of this.finalizedChunks)
            for (const JJ of cJ.samples)(0, PJ.L)(JJ.data), this.writer.write(JJ.data), JJ.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: JJ,
              start: ZJ
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(JJ, ZJ)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const JJ = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(OJ()), this.boxWriter.writeBox(KJ(this, JJ))
          } else {
            const JJ = this.writer.getPos(),
              cJ = (ZJ = this.trackDatas, YJ("mfra", void 0, [...ZJ.map(KZ), lZ()]));
            this.boxWriter.writeBox(cJ);
            const eJ = this.writer.getPos() - JJ;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(eJ)
          }
        else {
          (0, PJ.L)(this.mdat);
          const JJ = this.boxWriter.offsets.get(this.mdat);
          (0, PJ.L)(void 0 !== JJ);
          const ZJ = this.writer.getPos() - JJ;
          if (this.mdat.size = ZJ, this.mdat.largeSize = ZJ >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: JJ,
              start: ZJ
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(JJ, ZJ)
          }
          const cJ = NJ(this);
          if ("reserve" === this.fastStart) {
            (0, PJ.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(cJ);
            const JJ = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: JJ
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(cJ);
          if (this.formatOptions.onMoov) {
            const {
              data: JJ,
              start: ZJ
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(JJ, ZJ)
          }
        }
        var ZJ;
        JJ()
      }
    }
    class tc {
      constructor(JJ) {
        this.value = JJ
      }
    }
    class gc {
      constructor(JJ) {
        this.value = JJ
      }
    }
    class pc {
      constructor(JJ) {
        this.value = JJ
      }
    }
    class qc {
      constructor(JJ) {
        this.value = JJ
      }
    }
    var jc;
    ! function(JJ) {
      JJ[JJ.EBML = 440786851] = "EBML", JJ[JJ.EBMLVersion = 17030] = "EBMLVersion", JJ[JJ.EBMLReadVersion = 17143] = "EBMLReadVersion", JJ[JJ.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", JJ[JJ.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", JJ[JJ.DocType = 17026] = "DocType", JJ[JJ.DocTypeVersion = 17031] = "DocTypeVersion", JJ[JJ.DocTypeReadVersion = 17029] = "DocTypeReadVersion", JJ[JJ.Void = 236] = "Void", JJ[JJ.Segment = 408125543] = "Segment", JJ[JJ.SeekHead = 290298740] = "SeekHead", JJ[JJ.Seek = 19899] = "Seek", JJ[JJ.SeekID = 21419] = "SeekID", JJ[JJ.SeekPosition = 21420] = "SeekPosition", JJ[JJ.Duration = 17545] = "Duration", JJ[JJ.Info = 357149030] = "Info", JJ[JJ.TimestampScale = 2807729] = "TimestampScale", JJ[JJ.MuxingApp = 19840] = "MuxingApp", JJ[JJ.WritingApp = 22337] = "WritingApp", JJ[JJ.Tracks = 374648427] = "Tracks", JJ[JJ.TrackEntry = 174] = "TrackEntry", JJ[JJ.TrackNumber = 215] = "TrackNumber", JJ[JJ.TrackUID = 29637] = "TrackUID", JJ[JJ.TrackType = 131] = "TrackType", JJ[JJ.FlagEnabled = 185] = "FlagEnabled", JJ[JJ.FlagDefault = 136] = "FlagDefault", JJ[JJ.FlagForced = 21930] = "FlagForced", JJ[JJ.FlagOriginal = 21934] = "FlagOriginal", JJ[JJ.FlagHearingImpaired = 21931] = "FlagHearingImpaired", JJ[JJ.FlagVisualImpaired = 21932] = "FlagVisualImpaired", JJ[JJ.FlagCommentary = 21935] = "FlagCommentary", JJ[JJ.FlagLacing = 156] = "FlagLacing", JJ[JJ.Name = 21358] = "Name", JJ[JJ.Language = 2274716] = "Language", JJ[JJ.LanguageBCP47 = 2274717] = "LanguageBCP47", JJ[JJ.CodecID = 134] = "CodecID", JJ[JJ.CodecPrivate = 25506] = "CodecPrivate", JJ[JJ.CodecDelay = 22186] = "CodecDelay", JJ[JJ.SeekPreRoll = 22203] = "SeekPreRoll", JJ[JJ.DefaultDuration = 2352003] = "DefaultDuration", JJ[JJ.Video = 224] = "Video", JJ[JJ.PixelWidth = 176] = "PixelWidth", JJ[JJ.PixelHeight = 186] = "PixelHeight", JJ[JJ.DisplayWidth = 21680] = "DisplayWidth", JJ[JJ.DisplayHeight = 21690] = "DisplayHeight", JJ[JJ.DisplayUnit = 21682] = "DisplayUnit", JJ[JJ.AlphaMode = 21440] = "AlphaMode", JJ[JJ.Audio = 225] = "Audio", JJ[JJ.SamplingFrequency = 181] = "SamplingFrequency", JJ[JJ.Channels = 159] = "Channels", JJ[JJ.BitDepth = 25188] = "BitDepth", JJ[JJ.SimpleBlock = 163] = "SimpleBlock", JJ[JJ.BlockGroup = 160] = "BlockGroup", JJ[JJ.Block = 161] = "Block", JJ[JJ.BlockAdditions = 30113] = "BlockAdditions", JJ[JJ.BlockMore = 166] = "BlockMore", JJ[JJ.BlockAdditional = 165] = "BlockAdditional", JJ[JJ.BlockAddID = 238] = "BlockAddID", JJ[JJ.BlockDuration = 155] = "BlockDuration", JJ[JJ.ReferenceBlock = 251] = "ReferenceBlock", JJ[JJ.Cluster = 524531317] = "Cluster", JJ[JJ.Timestamp = 231] = "Timestamp", JJ[JJ.Cues = 475249515] = "Cues", JJ[JJ.CuePoint = 187] = "CuePoint", JJ[JJ.CueTime = 179] = "CueTime", JJ[JJ.CueTrackPositions = 183] = "CueTrackPositions", JJ[JJ.CueTrack = 247] = "CueTrack", JJ[JJ.CueClusterPosition = 241] = "CueClusterPosition", JJ[JJ.Colour = 21936] = "Colour", JJ[JJ.MatrixCoefficients = 21937] = "MatrixCoefficients", JJ[JJ.TransferCharacteristics = 21946] = "TransferCharacteristics", JJ[JJ.Primaries = 21947] = "Primaries", JJ[JJ.Range = 21945] = "Range", JJ[JJ.Projection = 30320] = "Projection", JJ[JJ.ProjectionType = 30321] = "ProjectionType", JJ[JJ.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", JJ[JJ.ProjectionPosePitch = 30324] = "ProjectionPosePitch", JJ[JJ.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", JJ[JJ.Attachments = 423732329] = "Attachments", JJ[JJ.AttachedFile = 24999] = "AttachedFile", JJ[JJ.FileDescription = 18046] = "FileDescription", JJ[JJ.FileName = 18030] = "FileName", JJ[JJ.FileMediaType = 18016] = "FileMediaType", JJ[JJ.FileData = 18012] = "FileData", JJ[JJ.FileUID = 18094] = "FileUID", JJ[JJ.Chapters = 272869232] = "Chapters", JJ[JJ.Tags = 307544935] = "Tags", JJ[JJ.Tag = 29555] = "Tag", JJ[JJ.Targets = 25536] = "Targets", JJ[JJ.TargetTypeValue = 26826] = "TargetTypeValue", JJ[JJ.TargetType = 25546] = "TargetType", JJ[JJ.TagTrackUID = 25541] = "TagTrackUID", JJ[JJ.TagEditionUID = 25545] = "TagEditionUID", JJ[JJ.TagChapterUID = 25540] = "TagChapterUID", JJ[JJ.TagAttachmentUID = 25542] = "TagAttachmentUID", JJ[JJ.SimpleTag = 26568] = "SimpleTag", JJ[JJ.TagName = 17827] = "TagName", JJ[JJ.TagLanguage = 17530] = "TagLanguage", JJ[JJ.TagString = 17543] = "TagString", JJ[JJ.TagBinary = 17541] = "TagBinary", JJ[JJ.ContentEncodings = 28032] = "ContentEncodings", JJ[JJ.ContentEncoding = 25152] = "ContentEncoding", JJ[JJ.ContentEncodingOrder = 20529] = "ContentEncodingOrder", JJ[JJ.ContentEncodingScope = 20530] = "ContentEncodingScope", JJ[JJ.ContentCompression = 20532] = "ContentCompression", JJ[JJ.ContentCompAlgo = 16980] = "ContentCompAlgo", JJ[JJ.ContentCompSettings = 16981] = "ContentCompSettings", JJ[JJ.ContentEncryption = 20533] = "ContentEncryption"
    }(jc || (jc = {}));
    jc.EBML, jc.Segment, jc.SeekHead, jc.Info, jc.Cluster, jc.Tracks, jc.Cues, jc.Attachments, jc.Chapters, jc.Tags;
    const Ic = JJ => JJ < 256 ? 1 : JJ < 65536 ? 2 : JJ < 1 << 24 ? 3 : JJ < 2 ** 32 ? 4 : JJ < 2 ** 40 ? 5 : 6,
      wc = JJ => JJ < 256n ? 1 : JJ < 65536n ? 2 : JJ < 1n << 24n ? 3 : JJ < 1n << 32n ? 4 : JJ < 1n << 40n ? 5 : JJ < 1n << 48n ? 6 : JJ < 1n << 56n ? 7 : 8,
      Lc = JJ => JJ >= -64 && JJ < 64 ? 1 : JJ >= -8192 && JJ < 8192 ? 2 : JJ >= -1048576 && JJ < 1 << 20 ? 3 : JJ >= -(1 << 27) && JJ < 1 << 27 ? 4 : JJ >= -(2 ** 34) && JJ < 2 ** 34 ? 5 : 6;
    class Ac {
      constructor(JJ) {
        this.writer = JJ, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(JJ) {
        this.helperView.setUint8(0, JJ), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(JJ) {
        this.helperView.setFloat32(0, JJ, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(JJ) {
        this.helperView.setFloat64(0, JJ, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ic(JJ),
          cJ = 0;
        switch (ZJ) {
          case 6:
            this.helperView.setUint8(cJ++, JJ / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(cJ++, JJ / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(cJ++, JJ >> 24);
          case 3:
            this.helperView.setUint8(cJ++, JJ >> 16);
          case 2:
            this.helperView.setUint8(cJ++, JJ >> 8);
          case 1:
            this.helperView.setUint8(cJ++, JJ);
            break;
          default:
            throw new Error("Bad unsigned int size " + ZJ)
        }
        this.writer.write(this.helper.subarray(0, cJ))
      }
      writeUnsignedBigInt(JJ) {
        let ZJ = 0;
        for (let cJ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wc(JJ)) - 1; cJ >= 0; cJ--) this.helperView.setUint8(ZJ++, Number(JJ >> BigInt(8 * cJ) & 0xffn));
        this.writer.write(this.helper.subarray(0, ZJ))
      }
      writeSignedInt(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lc(JJ);
        JJ < 0 && (JJ += 2 ** (8 * ZJ)), this.writeUnsignedInt(JJ, ZJ)
      }
      writeVarInt(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (JJ => {
            if (JJ < 127) return 1;
            if (JJ < 16383) return 2;
            if (JJ < 2097151) return 3;
            if (JJ < 268435455) return 4;
            if (JJ < 2 ** 35 - 1) return 5;
            if (JJ < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + JJ)
          })(JJ),
          cJ = 0;
        switch (ZJ) {
          case 1:
            this.helperView.setUint8(cJ++, 128 | JJ);
            break;
          case 2:
            this.helperView.setUint8(cJ++, 64 | JJ >> 8), this.helperView.setUint8(cJ++, JJ);
            break;
          case 3:
            this.helperView.setUint8(cJ++, 32 | JJ >> 16), this.helperView.setUint8(cJ++, JJ >> 8), this.helperView.setUint8(cJ++, JJ);
            break;
          case 4:
            this.helperView.setUint8(cJ++, 16 | JJ >> 24), this.helperView.setUint8(cJ++, JJ >> 16), this.helperView.setUint8(cJ++, JJ >> 8), this.helperView.setUint8(cJ++, JJ);
            break;
          case 5:
            this.helperView.setUint8(cJ++, 8 | JJ / 2 ** 32 & 7), this.helperView.setUint8(cJ++, JJ >> 24), this.helperView.setUint8(cJ++, JJ >> 16), this.helperView.setUint8(cJ++, JJ >> 8), this.helperView.setUint8(cJ++, JJ);
            break;
          case 6:
            this.helperView.setUint8(cJ++, 4 | JJ / 2 ** 40 & 3), this.helperView.setUint8(cJ++, JJ / 2 ** 32 | 0), this.helperView.setUint8(cJ++, JJ >> 24), this.helperView.setUint8(cJ++, JJ >> 16), this.helperView.setUint8(cJ++, JJ >> 8), this.helperView.setUint8(cJ++, JJ);
            break;
          default:
            throw new Error("Bad EBML varint size " + ZJ)
        }
        this.writer.write(this.helper.subarray(0, cJ))
      }
      writeAsciiString(JJ) {
        this.writer.write(new Uint8Array(JJ.split("").map((JJ => JJ.charCodeAt(0)))))
      }
      writeEBML(JJ) {
        if (null !== JJ)
          if (JJ instanceof Uint8Array) this.writer.write(JJ);
          else if (Array.isArray(JJ))
          for (const ZJ of JJ) this.writeEBML(ZJ);
        else if (this.offsets.set(JJ, this.writer.getPos()), this.writeUnsignedInt(JJ.id), Array.isArray(JJ.data)) {
          const ZJ = this.writer.getPos(),
            cJ = -1 === JJ.size ? 1 : JJ.size ?? 4; - 1 === JJ.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + cJ);
          const eJ = this.writer.getPos();
          if (this.dataOffsets.set(JJ, eJ), this.writeEBML(JJ.data), -1 !== JJ.size) {
            const JJ = this.writer.getPos() - eJ,
              sJ = this.writer.getPos();
            this.writer.seek(ZJ), this.writeVarInt(JJ, cJ), this.writer.seek(sJ)
          }
        } else if ("number" === typeof JJ.data) {
          const ZJ = JJ.size ?? Ic(JJ.data);
          this.writeVarInt(ZJ), this.writeUnsignedInt(JJ.data, ZJ)
        } else if ("bigint" === typeof JJ.data) {
          const ZJ = JJ.size ?? wc(JJ.data);
          this.writeVarInt(ZJ), this.writeUnsignedBigInt(JJ.data, ZJ)
        } else if ("string" === typeof JJ.data) this.writeVarInt(JJ.data.length), this.writeAsciiString(JJ.data);
        else if (JJ.data instanceof Uint8Array) this.writeVarInt(JJ.data.byteLength, JJ.size), this.writer.write(JJ.data);
        else if (JJ.data instanceof tc) this.writeVarInt(4), this.writeFloat32(JJ.data.value);
        else if (JJ.data instanceof gc) this.writeVarInt(8), this.writeFloat64(JJ.data.value);
        else if (JJ.data instanceof pc) {
          const ZJ = JJ.size ?? Lc(JJ.data.value);
          this.writeVarInt(ZJ), this.writeSignedInt(JJ.data.value, ZJ)
        } else if (JJ.data instanceof qc) {
          const ZJ = PJ.id.encode(JJ.data.value);
          this.writeVarInt(ZJ.length), this.writer.write(ZJ)
        } else(0, PJ.H)(JJ.data)
      }
    }
    const bc = {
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
    const Ec = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class Hc extends CJ {
      constructor(JJ, ZJ) {
        super(JJ), this.trackDatas = [], this.allTracksKnown = (0, PJ.Gc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = ZJ
      }
      async start() {
        const JJ = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new Ac(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const ZJ of this.output.tracks) ZJ.isVideoTrack() && ZJ.metadata.decoderConfig ? this.getVideoTrackData(ZJ, ZJ.metadata.primingPacket ?? null, {
          decoderConfig: ZJ.metadata.decoderConfig
        }) : ZJ.isAudioTrack() && ZJ.metadata.decoderConfig && this.getAudioTrackData(ZJ, ZJ.metadata.primingPacket ?? null, {
          decoderConfig: ZJ.metadata.decoderConfig
        });
        JJ()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const JJ = {
          id: jc.EBML,
          data: [{
            id: jc.EBMLVersion,
            data: 1
          }, {
            id: jc.EBMLReadVersion,
            data: 1
          }, {
            id: jc.EBMLMaxIDLength,
            data: 4
          }, {
            id: jc.EBMLMaxSizeLength,
            data: 8
          }, {
            id: jc.DocType,
            data: this.format instanceof Oc ? "webm" : "matroska"
          }, {
            id: jc.DocTypeVersion,
            data: 4
          }, {
            id: jc.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(JJ), this.format._options.onEbmlHeader) {
          const {
            data: JJ,
            start: ZJ
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(JJ, ZJ)
        }
      }
      maybeCreateSeekHead(JJ) {
        if (this.format._options.appendOnly) return;
        const ZJ = new Uint8Array([28, 83, 187, 107]),
          cJ = new Uint8Array([21, 73, 169, 102]),
          eJ = new Uint8Array([22, 84, 174, 107]),
          sJ = new Uint8Array([25, 65, 164, 105]),
          nJ = new Uint8Array([18, 84, 195, 103]),
          WJ = {
            id: jc.SeekHead,
            data: [{
              id: jc.Seek,
              data: [{
                id: jc.SeekID,
                data: cJ
              }, {
                id: jc.SeekPosition,
                size: 5,
                data: JJ ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: jc.Seek,
              data: [{
                id: jc.SeekID,
                data: eJ
              }, {
                id: jc.SeekPosition,
                size: 5,
                data: JJ ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: jc.Seek,
              data: [{
                id: jc.SeekID,
                data: sJ
              }, {
                id: jc.SeekPosition,
                size: 5,
                data: JJ ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: jc.Seek,
              data: [{
                id: jc.SeekID,
                data: nJ
              }, {
                id: jc.SeekPosition,
                size: 5,
                data: JJ ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: jc.Seek,
              data: [{
                id: jc.SeekID,
                data: ZJ
              }, {
                id: jc.SeekPosition,
                size: 5,
                data: JJ ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = WJ
      }
      createSegmentInfo() {
        const JJ = {
          id: jc.Duration,
          data: new gc(0)
        };
        this.segmentDuration = JJ;
        const ZJ = {
          id: jc.Info,
          data: [{
            id: jc.TimestampScale,
            data: 1e6
          }, {
            id: jc.MuxingApp,
            data: qJ.d
          }, {
            id: jc.WritingApp,
            data: qJ.d
          }, this.format._options.appendOnly ? null : JJ]
        };
        this.segmentInfo = ZJ
      }
      createTracks() {
        const JJ = {
          id: jc.Tracks,
          data: []
        };
        this.tracksElement = JJ;
        for (const ZJ of this.trackDatas) {
          let cJ = bc[ZJ.track.source._codec];
          (0, PJ.L)(cJ), "audio" === ZJ.type && "dts" === ZJ.track.source._codec && ("dtse" === ZJ.info.decoderConfig.codec ? cJ = "A_DTS/EXPRESS" : "dtsl" === ZJ.info.decoderConfig.codec && (cJ = "A_DTS/LOSSLESS"));
          let eJ = 0;
          if ("audio" === ZJ.type && "opus" === ZJ.track.source._codec) {
            eJ = 8e7;
            const JJ = ZJ.info.decoderConfig.description;
            if (JJ) {
              const ZJ = (0, PJ.nd)(JJ),
                cJ = (0, tJ.rb)(ZJ);
              eJ = Math.round(cJ.preSkip / sJ.l * 1e9)
            }
          }
          JJ.data.push({
            id: jc.TrackEntry,
            data: [{
              id: jc.TrackNumber,
              data: ZJ.track.id
            }, {
              id: jc.TrackUID,
              data: ZJ.track.id
            }, {
              id: jc.TrackType,
              data: Ec[ZJ.type]
            }, !1 === ZJ.track.metadata.disposition?.default ? {
              id: jc.FlagDefault,
              data: 0
            } : null, ZJ.track.metadata.disposition?.forced ? {
              id: jc.FlagForced,
              data: 1
            } : null, ZJ.track.metadata.disposition?.hearingImpaired ? {
              id: jc.FlagHearingImpaired,
              data: 1
            } : null, ZJ.track.metadata.disposition?.visuallyImpaired ? {
              id: jc.FlagVisualImpaired,
              data: 1
            } : null, ZJ.track.metadata.disposition?.original ? {
              id: jc.FlagOriginal,
              data: 1
            } : null, ZJ.track.metadata.disposition?.commentary ? {
              id: jc.FlagCommentary,
              data: 1
            } : null, {
              id: jc.FlagLacing,
              data: 0
            }, {
              id: jc.Language,
              data: ZJ.track.metadata.languageCode ?? PJ.z
            }, {
              id: jc.CodecID,
              data: cJ
            }, ZJ.codecPrivate ? {
              id: jc.CodecPrivate,
              data: (0, PJ.nd)(ZJ.codecPrivate)
            } : null, eJ > 0 ? {
              id: jc.SeekPreRoll,
              data: eJ
            } : null, void 0 !== ZJ.track.metadata.name ? {
              id: jc.Name,
              data: new qc(ZJ.track.metadata.name)
            } : null, "video" === ZJ.type ? this.videoSpecificTrackInfo(ZJ) : null, "audio" === ZJ.type ? this.audioSpecificTrackInfo(ZJ) : null, "subtitle" === ZJ.type ? this.subtitleSpecificTrackInfo(ZJ) : null]
          })
        }
      }
      videoSpecificTrackInfo(JJ) {
        const {
          frameRate: ZJ,
          transformationMatrix: cJ
        } = JJ.track.metadata, eJ = [ZJ ? {
          id: jc.DefaultDuration,
          data: 1e9 / ZJ
        } : null];
        let sJ, nJ, WJ;
        if (cJ) {
          sJ = (0, PJ.hb)(cJ);
          const JJ = (0, PJ.uc)((0, PJ.Nc)(-sJ), cJ);
          nJ = Math.sign(JJ[0]), WJ = Math.sign(JJ[4]), -1 === WJ && (WJ = 1, nJ = -nJ, sJ = (0, PJ.yc)(sJ + 180))
        } else sJ = JJ.track.metadata.rotation ?? 0, nJ = JJ.track.metadata.flip ? -1 : 1, WJ = 1;
        const xJ = sJ ? (0, PJ.yc)(-1 === nJ ? sJ : -sJ) : 0,
          FJ = Math.round(Math.acos(nJ) * PJ.t),
          iJ = Math.round(Math.acos(WJ) * PJ.t),
          hJ = !!JJ.info.aspectRatio && JJ.info.aspectRatio.num * JJ.info.height !== JJ.info.aspectRatio.den * JJ.info.width,
          SJ = JJ.info.decoderConfig.colorSpace,
          RJ = {
            id: jc.Video,
            data: [{
              id: jc.PixelWidth,
              data: JJ.info.width
            }, {
              id: jc.PixelHeight,
              data: JJ.info.height
            }, hJ ? {
              id: jc.DisplayWidth,
              data: JJ.info.aspectRatio.num
            } : null, hJ ? {
              id: jc.DisplayHeight,
              data: JJ.info.aspectRatio.den
            } : null, hJ ? {
              id: jc.DisplayUnit,
              data: 3
            } : null, JJ.info.alphaMode ? {
              id: jc.AlphaMode,
              data: 1
            } : null, (0, PJ.db)(SJ) ? null : {
              id: jc.Colour,
              data: [{
                id: jc.MatrixCoefficients,
                data: null != SJ?.matrix ? PJ.p[SJ.matrix] : 2
              }, {
                id: jc.TransferCharacteristics,
                data: null != SJ?.transfer ? PJ.x[SJ.transfer] : 2
              }, {
                id: jc.Primaries,
                data: null != SJ?.primaries ? PJ.f[SJ.primaries] : 2
              }, {
                id: jc.Range,
                data: null != SJ?.fullRange ? SJ.fullRange ? 2 : 1 : 0
              }]
            }, xJ || FJ || iJ ? {
              id: jc.Projection,
              data: [{
                id: jc.ProjectionType,
                data: 0
              }, FJ ? {
                id: jc.ProjectionPoseYaw,
                data: new tc(FJ)
              } : null, iJ ? {
                id: jc.ProjectionPosePitch,
                data: new tc(iJ)
              } : null, xJ ? {
                id: jc.ProjectionPoseRoll,
                data: new tc((xJ + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return eJ.push(RJ), eJ
      }
      audioSpecificTrackInfo(JJ) {
        const ZJ = sJ.o.includes(JJ.track.source._codec) ? (0, sJ.V)(JJ.track.source._codec) : null;
        return [{
          id: jc.Audio,
          data: [{
            id: jc.SamplingFrequency,
            data: new tc(JJ.info.sampleRate)
          }, {
            id: jc.Channels,
            data: JJ.info.numberOfChannels
          }, ZJ ? {
            id: jc.BitDepth,
            data: 8 * ZJ.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(JJ) {
        return []
      }
      maybeCreateTags() {
        const JJ = [],
          ZJ = (ZJ, cJ) => {
            JJ.push({
              id: jc.SimpleTag,
              data: [{
                id: jc.TagName,
                data: new qc(ZJ)
              }, "string" === typeof cJ ? {
                id: jc.TagString,
                data: new qc(cJ)
              } : {
                id: jc.TagBinary,
                data: cJ
              }]
            })
          },
          cJ = this.output._metadataTags,
          eJ = new Set;
        for (const {
            key: sJ,
            value: nJ
          }
          of(0, PJ.jc)(cJ)) switch (sJ) {
          case "title":
            ZJ("TITLE", nJ), eJ.add("TITLE");
            break;
          case "description":
            ZJ("DESCRIPTION", nJ), eJ.add("DESCRIPTION");
            break;
          case "artist":
            ZJ("ARTIST", nJ), eJ.add("ARTIST");
            break;
          case "album":
            ZJ("ALBUM", nJ), eJ.add("ALBUM");
            break;
          case "albumArtist":
            ZJ("ALBUM_ARTIST", nJ), eJ.add("ALBUM_ARTIST");
            break;
          case "genre":
            ZJ("GENRE", nJ), eJ.add("GENRE");
            break;
          case "beatsPerMinute":
            ZJ("BPM", nJ.toString()), eJ.add("BPM");
            break;
          case "comment":
            ZJ("COMMENT", nJ), eJ.add("COMMENT");
            break;
          case "lyrics":
            ZJ("LYRICS", nJ), eJ.add("LYRICS");
            break;
          case "date":
            ZJ("DATE", nJ.toISOString().slice(0, 10)), eJ.add("DATE");
            break;
          case "trackNumber":
            ZJ("PART_NUMBER", void 0 !== cJ.tracksTotal ? `${nJ}/${cJ.tracksTotal}` : nJ.toString()), eJ.add("PART_NUMBER");
            break;
          case "discNumber":
            ZJ("DISC", void 0 !== cJ.discsTotal ? `${nJ}/${cJ.discsTotal}` : nJ.toString()), eJ.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, PJ.H)(sJ)
        }
        if (cJ.raw)
          for (const sJ in cJ.raw) {
            const JJ = cJ.raw[sJ];
            null == JJ || eJ.has(sJ) || ("string" === typeof JJ || JJ instanceof Uint8Array) && ZJ(sJ, JJ)
          }
        0 !== JJ.length && (this.tagsElement = {
          id: jc.Tags,
          data: [{
            id: jc.Tag,
            data: [{
              id: jc.Targets,
              data: [{
                id: jc.TargetTypeValue,
                data: 50
              }, {
                id: jc.TargetType,
                data: "MOVIE"
              }]
            }, ...JJ]
          }]
        })
      }
      maybeCreateAttachments() {
        const JJ = this.output._metadataTags,
          ZJ = [],
          cJ = new Set,
          eJ = JJ.images ?? [];
        for (const sJ of eJ) {
          let JJ, eJ = sJ.name;
          if (void 0 === eJ) {
            eJ = ("coverFront" === sJ.kind ? "cover" : "coverBack" === sJ.kind ? "back" : "image") + ((0, PJ.yb)(sJ.mimeType) ?? "")
          }
          for (;;) {
            JJ = 0n;
            for (let ZJ = 0; ZJ < 8; ZJ++) JJ <<= 8n, JJ |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== JJ && !cJ.has(JJ)) break
          }
          cJ.add(JJ), ZJ.push({
            id: jc.AttachedFile,
            data: [void 0 !== sJ.description ? {
              id: jc.FileDescription,
              data: new qc(sJ.description)
            } : null, {
              id: jc.FileName,
              data: new qc(eJ)
            }, {
              id: jc.FileMediaType,
              data: sJ.mimeType
            }, {
              id: jc.FileData,
              data: sJ.data
            }, {
              id: jc.FileUID,
              data: JJ
            }]
          })
        }
        for (const [sJ, nJ] of Object.entries(JJ.raw ?? {})) {
          if (!(nJ instanceof RJ.c)) continue;
          /^\d+$/.test(sJ) && (eJ.find((JJ => JJ.mimeType === nJ.mimeType && (0, PJ.pd)(JJ.data, nJ.data))) || ZJ.push({
            id: jc.AttachedFile,
            data: [void 0 !== nJ.description ? {
              id: jc.FileDescription,
              data: new qc(nJ.description)
            } : null, {
              id: jc.FileName,
              data: new qc(nJ.name ?? "")
            }, {
              id: jc.FileMediaType,
              data: nJ.mimeType ?? ""
            }, {
              id: jc.FileData,
              data: nJ.data
            }, {
              id: jc.FileUID,
              data: BigInt(sJ)
            }]
          }))
        }
        0 !== ZJ.length && (this.attachmentsElement = {
          id: jc.Attachments,
          data: ZJ
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const JJ = {
          id: jc.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = JJ, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(JJ), this.format._options.onSegmentHeader) {
          const {
            data: JJ,
            start: ZJ
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(JJ, ZJ)
        }
      }
      createCues() {
        this.cues = {
          id: jc.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, PJ.L)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const JJ of this.output.tracks)
          if (!JJ.source._closed && !this.trackDatas.some((ZJ => ZJ.track === JJ))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const JJ = this.trackDatas.map((JJ => {
          if ("video" === JJ.type) return JJ.info.decoderConfig.codec;
          if ("audio" === JJ.type) return JJ.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [JJ.track.source._codec]
        }));
        return (JJ => {
          let ZJ = (JJ.hasVideo ? "video/" : JJ.hasAudio ? "audio/" : "application/") + (JJ.isWebM ? "webm" : "x-matroska");
          JJ.codecStrings.length > 0 && (ZJ += `; codecs="${[...new Set(JJ.codecStrings.filter(Boolean))].join(", ")}"`);
          return ZJ
        })({
          isWebM: this.format instanceof Oc,
          hasVideo: this.trackDatas.some((JJ => "video" === JJ.type)),
          hasAudio: this.trackDatas.some((JJ => "audio" === JJ.type)),
          codecStrings: JJ
        })
      }
      getVideoTrackData(JJ, ZJ, cJ) {
        const eJ = this.trackDatas.find((ZJ => ZJ.track === JJ));
        if (eJ) return eJ;
        (0, sJ.db)(cJ, JJ.source._codec), (0, PJ.L)(cJ), (0, PJ.L)(cJ.decoderConfig), (0, PJ.L)(void 0 !== cJ.decoderConfig.codedWidth), (0, PJ.L)(void 0 !== cJ.decoderConfig.codedHeight);
        const nJ = cJ.decoderConfig.displayAspectWidth,
          WJ = cJ.decoderConfig.displayAspectHeight,
          xJ = void 0 === nJ || void 0 === WJ ? null : (0, PJ.cd)({
            num: nJ,
            den: WJ
          }),
          FJ = {
            track: JJ,
            type: "video",
            info: {
              width: cJ.decoderConfig.codedWidth,
              height: cJ.decoderConfig.codedHeight,
              aspectRatio: xJ,
              decoderConfig: cJ.decoderConfig,
              alphaMode: JJ.metadata.canBeTransparent || (ZJ ? !!ZJ.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: cJ.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === JJ.source._codec ? FJ.codecPrivate = new Uint8Array((0, sJ.L)(FJ.info.decoderConfig.codec)) : "av1" === JJ.source._codec ? FJ.codecPrivate = new Uint8Array((0, sJ.H)(FJ.info.decoderConfig.codec)) : "prores" === JJ.source._codec && (FJ.codecPrivate = PJ.id.encode(cJ.decoderConfig.codec)), this.trackDatas.push(FJ), this.trackDatas.sort(((JJ, ZJ) => JJ.track.id - ZJ.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), FJ
      }
      getAudioTrackData(JJ, ZJ, cJ) {
        const nJ = this.trackDatas.find((ZJ => ZJ.track === JJ));
        if (nJ) return nJ;
        (0, sJ.Z)(cJ, JJ.source._codec), (0, PJ.L)(cJ), (0, PJ.L)(cJ.decoderConfig);
        const WJ = {
          ...cJ.decoderConfig
        };
        let FJ = !1;
        if ("aac" === JJ.source._codec && !WJ.description) {
          if (!ZJ) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const JJ = Fc(xJ.tempFromBytes(ZJ.data));
          if (!JJ) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const cJ = eJ.e[JJ.samplingFrequencyIndex],
            sJ = eJ.d[JJ.channelConfiguration];
          if (void 0 === cJ || void 0 === sJ) throw new Error("Invalid ADTS frame header.");
          WJ.description = (0, eJ.f)({
            objectType: JJ.objectType,
            outputSampleRate: cJ,
            outputNumberOfChannels: sJ
          }), FJ = !0
        }
        const iJ = {
          track: JJ,
          type: "audio",
          info: {
            numberOfChannels: cJ.decoderConfig.numberOfChannels,
            sampleRate: cJ.decoderConfig.sampleRate,
            decoderConfig: WJ,
            requiresAdtsStripping: FJ
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: WJ.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(iJ), this.trackDatas.sort(((JJ, ZJ) => JJ.track.id - ZJ.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), iJ
      }
      getSubtitleTrackData(JJ, ZJ) {
        const cJ = this.trackDatas.find((ZJ => ZJ.track === JJ));
        if (cJ) return cJ;
        (0, sJ.$)(ZJ), (0, PJ.L)(ZJ), (0, PJ.L)(ZJ.config);
        const eJ = {
          track: JJ,
          type: "subtitle",
          info: {
            config: ZJ.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: PJ.id.encode(ZJ.config.description),
          closed: !1
        };
        return this.trackDatas.push(eJ), this.trackDatas.sort(((JJ, ZJ) => JJ.track.id - ZJ.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), eJ
      }
      async addEncodedVideoPacket(JJ, ZJ, cJ) {
        const eJ = await this.mutex.acquire();
        try {
          const eJ = this.getVideoTrackData(JJ, ZJ, cJ);
          eJ.info.alphaMode ??= !!ZJ.sideData.alpha;
          let sJ = ZJ.data;
          if ("prores" === JJ.source._codec) {
            if (sJ.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            sJ = sJ.subarray(8)
          }
          const nJ = "key" === ZJ.type;
          this.validateTimestamp(eJ.track, ZJ.timestamp, nJ);
          let WJ = ZJ.timestamp,
            xJ = ZJ.duration;
          void 0 !== JJ.metadata.frameRate && (WJ = (0, PJ.Oc)(WJ, JJ.metadata.frameRate), xJ = (0, PJ.Oc)(xJ, JJ.metadata.frameRate));
          const FJ = eJ.info.alphaMode ? ZJ.sideData.alpha ?? null : null,
            iJ = this.createInternalChunk(sJ, WJ, xJ, ZJ.type, FJ);
          "vp9" === JJ.source._codec && this.fixVP9ColorSpace(eJ, iJ), eJ.chunkQueue.push(iJ), await this.interleaveChunks()
        } finally {
          eJ()
        }
      }
      async addEncodedAudioPacket(JJ, ZJ, cJ) {
        const eJ = await this.mutex.acquire();
        try {
          const eJ = this.getAudioTrackData(JJ, ZJ, cJ);
          let sJ = ZJ.data;
          if (eJ.info.requiresAdtsStripping) {
            const JJ = Fc(xJ.tempFromBytes(sJ));
            if (!JJ) throw new Error("Expected ADTS frame, didn't get one.");
            const ZJ = null === JJ.crcCheck ? 7 : 9;
            sJ = sJ.subarray(ZJ)
          }
          const nJ = "key" === ZJ.type;
          this.validateTimestamp(eJ.track, ZJ.timestamp, nJ);
          const WJ = this.createInternalChunk(sJ, ZJ.timestamp, ZJ.duration, ZJ.type);
          eJ.chunkQueue.push(WJ), await this.interleaveChunks()
        } finally {
          eJ()
        }
      }
      async addSubtitleCue(JJ, ZJ, cJ) {
        const eJ = await this.mutex.acquire();
        try {
          const eJ = this.getSubtitleTrackData(JJ, cJ);
          this.validateTimestamp(eJ.track, ZJ.timestamp, !0);
          let sJ = ZJ.text;
          const nJ = Math.round(1e3 * ZJ.timestamp);
          pJ.f.lastIndex = 0, sJ = sJ.replace(pJ.f, (JJ => {
            const ZJ = (0, pJ.g)(JJ.slice(1, -1)) - nJ;
            return `<${(0,pJ.c)(ZJ)}>`
          }));
          const WJ = PJ.id.encode(sJ),
            xJ = `${ZJ.settings??""}\n${ZJ.identifier??""}\n${ZJ.notes??""}`,
            FJ = this.createInternalChunk(WJ, ZJ.timestamp, ZJ.duration, "key", xJ.trim() ? PJ.id.encode(xJ) : null);
          eJ.chunkQueue.push(FJ), await this.interleaveChunks()
        } finally {
          eJ()
        }
      }
      async interleaveChunks() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (JJ || this.allTracksAreKnown()) {
          JJ: for (;;) {
            let ZJ = null,
              cJ = 1 / 0;
            for (const sJ of this.trackDatas) {
              if (!JJ && 0 === sJ.chunkQueue.length && !sJ.closed) break JJ;
              sJ.chunkQueue.length > 0 && sJ.chunkQueue[0].timestamp < cJ && (ZJ = sJ, cJ = sJ.chunkQueue[0].timestamp)
            }
            if (!ZJ) break;
            const eJ = ZJ.chunkQueue.shift();
            this.writeBlock(ZJ, eJ)
          }
          JJ || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(JJ, ZJ) {
        if ("key" !== ZJ.type) return;
        if (!JJ.info.decoderConfig.colorSpace || !JJ.info.decoderConfig.colorSpace.matrix) return;
        const cJ = new gJ.e(ZJ.data);
        cJ.skipBits(2);
        const eJ = cJ.readBits(1),
          sJ = (cJ.readBits(1) << 1) + eJ;
        3 === sJ && cJ.skipBits(1);
        if (cJ.readBits(1)) return;
        if (0 !== cJ.readBits(1)) return;
        cJ.skipBits(2);
        if (4817730 !== cJ.readBits(24)) return;
        sJ >= 2 && cJ.skipBits(1);
        const nJ = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [JJ.info.decoderConfig.colorSpace.matrix];
        (0, PJ.yd)(ZJ.data, cJ.pos, cJ.pos + 3, nJ)
      }
      createInternalChunk(JJ, ZJ, cJ, eJ) {
        return {
          data: JJ,
          type: eJ,
          timestamp: ZJ,
          duration: cJ,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(JJ, ZJ) {
        this.segment || this.createSegment();
        const cJ = Math.round(1e3 * ZJ.timestamp),
          eJ = this.trackDatas.every((cJ => {
            if (JJ === cJ) return "key" === ZJ.type;
            const eJ = cJ.chunkQueue[0];
            return eJ ? "key" === eJ.type : cJ.closed
          }));
        let sJ = !1;
        if (this.currentCluster) {
          (0, PJ.L)(null !== this.currentClusterStartMsTimestamp), (0, PJ.L)(null !== this.currentClusterMaxMsTimestamp);
          const JJ = cJ - this.currentClusterStartMsTimestamp;
          sJ = eJ && cJ > this.currentClusterMaxMsTimestamp && JJ >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || JJ > 32767
        } else sJ = !0;
        sJ && this.createNewCluster(cJ);
        const nJ = cJ - this.currentClusterStartMsTimestamp;
        if (nJ < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const JJ = this.format instanceof Oc ? "WebM" : "Matroska";
            WJ.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${JJ}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const xJ = new Uint8Array(4),
          FJ = new DataView(xJ.buffer);
        FJ.setUint8(0, 128 | JJ.track.id), FJ.setInt16(1, nJ, !1);
        const iJ = Math.round(1e3 * ZJ.duration);
        if (!!ZJ.additions || "subtitle" === JJ.type) {
          const eJ = {
            id: jc.BlockGroup,
            data: [{
              id: jc.Block,
              data: [xJ, ZJ.data]
            }, "delta" === ZJ.type ? {
              id: jc.ReferenceBlock,
              data: new pc(JJ.lastWrittenMsTimestamp - cJ)
            } : null, ZJ.additions ? {
              id: jc.BlockAdditions,
              data: [{
                id: jc.BlockMore,
                data: [{
                  id: jc.BlockAddID,
                  data: 1
                }, {
                  id: jc.BlockAdditional,
                  data: ZJ.additions
                }]
              }]
            } : null, iJ > 0 ? {
              id: jc.BlockDuration,
              data: iJ
            } : null]
          };
          this.ebmlWriter.writeEBML(eJ)
        } else {
          FJ.setUint8(3, Number("key" === ZJ.type) << 7);
          const JJ = {
            id: jc.SimpleBlock,
            data: [xJ, ZJ.data]
          };
          this.ebmlWriter.writeEBML(JJ)
        }
        this.startTimestamp = Math.min(this.startTimestamp, cJ), this.endTimestamp = Math.max(this.endTimestamp, cJ + iJ), JJ.lastWrittenMsTimestamp = cJ, this.trackDatasInCurrentCluster.has(JJ) || this.trackDatasInCurrentCluster.set(JJ, {
          firstMsTimestamp: cJ
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, cJ)
      }
      createNewCluster(JJ) {
        JJ = Math.max(0, JJ), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: jc.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: jc.Timestamp,
            data: JJ
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = JJ, this.currentClusterMaxMsTimestamp = JJ, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, PJ.L)(this.currentCluster), !this.format._options.appendOnly) {
          const JJ = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            ZJ = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(JJ, 5), this.writer.seek(ZJ)
        }
        if (this.format._options.onCluster) {
          (0, PJ.L)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: JJ,
            start: ZJ
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(JJ, ZJ, this.currentClusterStartMsTimestamp / 1e3)
        }
        const JJ = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          ZJ = new Map;
        for (const [eJ, {
            firstMsTimestamp: sJ
          }] of this.trackDatasInCurrentCluster) ZJ.has(sJ) || ZJ.set(sJ, []), ZJ.get(sJ).push(eJ);
        const cJ = [...ZJ.entries()].sort(((JJ, ZJ) => JJ[0] - ZJ[0]));
        for (const [eJ, sJ] of cJ)(0, PJ.L)(this.cues), this.cues.data.push({
          id: jc.CuePoint,
          data: [{
            id: jc.CueTime,
            data: Math.max(0, eJ)
          }, ...sJ.map((ZJ => ({
            id: jc.CueTrackPositions,
            data: [{
              id: jc.CueTrack,
              data: ZJ.track.id
            }, {
              id: jc.CueClusterPosition,
              data: JJ
            }]
          })))]
        })
      }
      async onTrackClose(JJ) {
        const ZJ = await this.mutex.acquire(),
          cJ = this.trackDatas.find((ZJ => ZJ.track === JJ));
        cJ && (cJ.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), ZJ()
      }
      async finalize() {
        const JJ = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const ZJ of this.trackDatas) ZJ.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, PJ.L)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const JJ = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(JJ, 6);
          const ZJ = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new gc(ZJ), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, PJ.L)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        JJ()
      }
    }
    const ac = new Uint32Array(256);
    for (let Kc = 0; Kc < 256; Kc++) {
      let JJ = Kc << 24;
      for (let ZJ = 0; ZJ < 8; ZJ++) JJ = 2147483648 & JJ ? JJ << 1 ^ 79764919 : JJ << 1;
      ac[Kc] = JJ >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const vc = new Uint32Array(256);
    for (let Kc = 0; Kc < 256; Kc++) {
      let JJ = Kc << 24;
      for (let ZJ = 0; ZJ < 8; ZJ++) JJ = 2147483648 & JJ ? JJ << 1 ^ 79764919 : JJ << 1;
      vc[Kc] = JJ >>> 0 & 4294967295
    }
    const zc = JJ => {
        let ZJ = 4294967295;
        for (let cJ = 0; cJ < JJ.length; cJ++) {
          const eJ = JJ[cJ];
          ZJ = (ZJ << 8 ^ vc[ZJ >>> 24 ^ eJ]) >>> 0
        }
        return ZJ
      },
      Qc = new Uint8Array(16);
    {
      const JJ = (0, PJ.md)(Qc);
      Qc[0] = 0, JJ.setUint16(1, 45069, !1), JJ.setUint16(3, 1, !1), Qc[5] = 193, Qc[6] = 0, Qc[7] = 0, JJ.setUint16(8, 1, !1), JJ.setUint16(10, 61440, !1), JJ.setUint32(12, zc(Qc.subarray(0, 12)), !1)
    }
    var Vc;
    cJ(41595);
    ! function(JJ) {
      JJ[JJ.PCM = 1] = "PCM", JJ[JJ.IEEE_FLOAT = 3] = "IEEE_FLOAT", JJ[JJ.ALAW = 6] = "ALAW", JJ[JJ.MULAW = 7] = "MULAW", JJ[JJ.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(Vc || (Vc = {}));
    cJ(41604), cJ(41617), cJ(41511);
    class Gc {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((JJ => sJ.t.includes(JJ)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((JJ => sJ.c.includes(JJ)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((JJ => sJ.r.includes(JJ)))
      }
      _codecUnsupportedHint(JJ) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class kc extends Gc {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!JJ || "object" !== typeof JJ) throw new TypeError("options must be an object.");
        if (void 0 !== JJ.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(JJ.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== JJ.minimumFragmentDuration && (!(0, PJ.Rb)(JJ.minimumFragmentDuration) || JJ.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== JJ.onFtyp && "function" !== typeof JJ.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== JJ.onMoov && "function" !== typeof JJ.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== JJ.onMdat && "function" !== typeof JJ.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== JJ.onMoof && "function" !== typeof JJ.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== JJ.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(JJ.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = JJ
      }
      getSupportedTrackCounts() {
        const JJ = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: JJ
          },
          audio: {
            min: 0,
            max: JJ
          },
          subtitle: {
            min: 0,
            max: JJ
          },
          total: {
            min: 0,
            max: JJ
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
      _createMuxer(JJ) {
        return new Cc(JJ, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class dc extends kc {
      constructor(JJ) {
        super(JJ)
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
        return [...sJ.t, ...sJ.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...sJ.r]
      }
      _codecUnsupportedHint(JJ) {
        return (new Yc).getSupportedCodecs().includes(JJ) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class Mc extends kc {
      constructor(JJ) {
        super(JJ)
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
        return [...sJ.t, ...sJ.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...sJ.r]
      }
    }
    class Yc extends kc {
      constructor(JJ) {
        super(JJ)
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
        return [...sJ.t, ...sJ.c]
      }
      _codecUnsupportedHint(JJ) {
        return (new dc).getSupportedCodecs().includes(JJ) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class uc extends Gc {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!JJ || "object" !== typeof JJ) throw new TypeError("options must be an object.");
        if (void 0 !== JJ.appendOnly && "boolean" !== typeof JJ.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== JJ.minimumClusterDuration && (!(0, PJ.Rb)(JJ.minimumClusterDuration) || JJ.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== JJ.onEbmlHeader && "function" !== typeof JJ.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== JJ.onSegmentHeader && "function" !== typeof JJ.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== JJ.onCluster && "function" !== typeof JJ.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = JJ
      }
      _createMuxer(JJ) {
        return new Hc(JJ, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const JJ = 127;
        return {
          video: {
            min: 0,
            max: JJ
          },
          audio: {
            min: 0,
            max: JJ
          },
          subtitle: {
            min: 0,
            max: JJ
          },
          total: {
            min: 0,
            max: JJ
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
        return [...sJ.t, ...sJ.h, ...sJ.o.filter((JJ => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(JJ))), ...sJ.r]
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
    class Oc extends uc {
      constructor(JJ) {
        super(JJ)
      }
      getSupportedCodecs() {
        return [...sJ.t.filter((JJ => ["vp8", "vp9", "av1"].includes(JJ))), ...sJ.c.filter((JJ => ["opus", "vorbis"].includes(JJ))), ...sJ.r]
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
      _codecUnsupportedHint(JJ) {
        return (new uc).getSupportedCodecs().includes(JJ) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  41511: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => jJ
    });
    var eJ = cJ(41520),
      sJ = cJ(41526),
      nJ = cJ(41533),
      WJ = cJ(41617),
      PJ = cJ(41580),
      xJ = cJ(41576),
      FJ = cJ(41562),
      iJ = cJ(41595),
      hJ = cJ(41549);
    const SJ = ["video", "audio", "subtitle"];
    class RJ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this.id = JJ, this.output = ZJ, this.type = cJ, this.source = eJ, this.metadata = sJ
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
      canBePairedWith(JJ) {
        if (!(JJ instanceof RJ)) throw new TypeError("other must be an OutputTrack.");
        if (this === JJ) return !1;
        const ZJ = (0, eJ.jd)(this.metadata.group),
          cJ = (0, eJ.jd)(JJ.metadata.group);
        for (const eJ of ZJ) {
          if (this.type !== JJ.type && cJ.some((JJ => eJ === JJ))) return !0;
          if (cJ.some((JJ => eJ._pairedGroups.has(JJ)))) return !0
        }
        return !1
      }
    }
    class CJ extends RJ {
      constructor(JJ, ZJ, cJ, eJ) {
        super(JJ, ZJ, "video", cJ, eJ)
      }
    }
    class tJ extends RJ {
      constructor(JJ, ZJ, cJ, eJ) {
        super(JJ, ZJ, "audio", cJ, eJ)
      }
    }
    class gJ extends RJ {
      constructor(JJ, ZJ, cJ, eJ) {
        super(JJ, ZJ, "subtitle", cJ, eJ)
      }
    }
    class pJ {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(JJ) {
        if (!(JJ instanceof pJ)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === JJ) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(JJ), JJ._pairedGroups.add(this)
      }
    }
    const qJ = JJ => {
      if (!JJ || "object" !== typeof JJ) throw new TypeError("metadata must be an object.");
      if (void 0 !== JJ.languageCode && !(0, eJ.Jb)(JJ.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== JJ.name && "string" !== typeof JJ.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== JJ.disposition && (0, sJ.s)(JJ.disposition), void 0 !== JJ.maximumPacketCount && (!Number.isInteger(JJ.maximumPacketCount) || JJ.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== JJ.bitrate && (!Number.isFinite(JJ.bitrate) || JJ.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== JJ.averageBitrate && (!Number.isFinite(JJ.averageBitrate) || JJ.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== JJ.group && !(JJ.group instanceof pJ) && (!Array.isArray(JJ.group) || JJ.group.some((JJ => !(JJ instanceof pJ))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class jJ extends eJ.j {
      get target() {
        const JJ = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(JJ);
        const ZJ = this._getRootTarget();
        if ((0, eJ.Vb)(ZJ)) throw new TypeError(JJ);
        return ZJ
      }
      constructor(JJ) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new pJ, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new eJ.c, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !JJ || "object" !== typeof JJ) throw new TypeError("options must be an object.");
        if (!(JJ.format instanceof nJ.i)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(JJ.target instanceof PJ.l || JJ.target instanceof PJ.h)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (JJ.target instanceof PJ.l && this._rememberTarget(JJ.target), void 0 !== JJ.initTarget && !(JJ.initTarget instanceof PJ.l) && "function" !== typeof JJ.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== JJ.onFinalize && "function" !== typeof JJ.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = JJ.format, this.mh = JJ.target, this._onFinalize = JJ.onFinalize ?? null, this._initTarget = JJ.initTarget ?? null, this._initTarget instanceof PJ.l && this._rememberTarget(this._initTarget), this._muxer = JJ.format._createMuxer(this)
      }
      _getTargetValidated(JJ) {
        (0, eJ.L)(this.mh instanceof PJ.h);
        const ZJ = this.mh.getTarget(JJ),
          cJ = JJ => {
            if (!(JJ instanceof PJ.l)) throw new TypeError("getTarget must return a Target.");
            return JJ
          };
        return (0, eJ.Vb)(ZJ) ? ZJ.then(cJ) : cJ(ZJ)
      }
      async _getTarget(JJ) {
        (0, eJ.L)(this.mh instanceof PJ.h);
        const ZJ = await this._getTargetValidated(JJ);
        return this._emit("target", {
          target: ZJ,
          request: JJ,
          isRoot: JJ.isRoot
        }), "canceled" === this.state ? await ZJ._close() : this._rememberTarget(ZJ), ZJ
      }
      _rememberTarget(JJ) {
        this._unfinalizedTargets.add(JJ), JJ.on("finalized", (() => this._unfinalizedTargets.delete(JJ)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, eJ.L)(null !== this._initTarget), this._initTarget instanceof PJ.l) return this._initTarget;
        const JJ = await this._initTarget();
        return "canceled" === this.state ? await JJ._close() : this._rememberTarget(JJ), JJ
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.mh instanceof PJ.l) return this._emit("target", {
          target: this.mh,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.mh, this.mh;
        const JJ = {
            path: this.mh.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          ZJ = this._getTargetValidated(JJ),
          cJ = ZJ => ("canceled" === this.state ? ZJ._close() : this._rememberTarget(ZJ), this._emit("target", {
            target: ZJ,
            request: JJ,
            isRoot: !0
          }), this._rootTarget = ZJ, ZJ);
        return (0, eJ.Vb)(ZJ) ? this._rootTargetPromise = ZJ.then(cJ) : cJ(ZJ)
      }
      _getRootWriter(JJ) {
        return this._rootWriterPromise ??= (async () => {
          const ZJ = await this._getRootTarget(),
            cJ = new xJ.b(ZJ, "boolean" === typeof JJ ? JJ : JJ(ZJ));
          return cJ.start(), cJ
        })()
      }
      addVideoTrack(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(JJ instanceof WJ.p)) throw new TypeError("source must be a VideoSource.");
        if (qJ(ZJ), void 0 !== ZJ.rotation && ![0, 90, 180, 270].includes(ZJ.rotation)) throw new TypeError(`Invalid video rotation: ${ZJ.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== ZJ.flip && "boolean" !== typeof ZJ.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== ZJ.transformationMatrix && (!Array.isArray(ZJ.transformationMatrix) || 9 !== ZJ.transformationMatrix.length || !ZJ.transformationMatrix.every((JJ => Number.isFinite(JJ))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== ZJ.frameRate && (!Number.isFinite(ZJ.frameRate) || ZJ.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${ZJ.frameRate}. Must be a positive number.`);
        if (void 0 !== ZJ.hasOnlyKeyPackets && "boolean" !== typeof ZJ.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== ZJ.canBeTransparent && "boolean" !== typeof ZJ.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== ZJ.decoderConfig && (0, hJ.db)({
            decoderConfig: ZJ.decoderConfig
          }, JJ._codec), void 0 !== ZJ.primingPacket) {
          if (!(ZJ.primingPacket instanceof iJ.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === ZJ.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const cJ = {
          ...ZJ
        };
        return cJ.group ??= this.defaultTrackGroup, this._addTrack(new CJ(this.tracks.length + 1, this, JJ, cJ))
      }
      addAudioTrack(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(JJ instanceof WJ.e)) throw new TypeError("source must be an AudioSource.");
        if (qJ(ZJ), void 0 !== ZJ.decoderConfig && (0, hJ.Z)({
            decoderConfig: ZJ.decoderConfig
          }, JJ._codec), void 0 !== ZJ.primingPacket) {
          if (!(ZJ.primingPacket instanceof iJ.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === ZJ.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const cJ = {
          ...ZJ
        };
        return cJ.group ??= this.defaultTrackGroup, this._addTrack(new tJ(this.tracks.length + 1, this, JJ, cJ))
      }
      addSubtitleTrack(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(JJ instanceof WJ.l)) throw new TypeError("source must be a SubtitleSource.");
        qJ(ZJ);
        const cJ = {
          ...ZJ
        };
        return cJ.group ??= this.defaultTrackGroup, this._addTrack(new gJ(this.tracks.length + 1, this, JJ, cJ))
      }
      setMetadataTags(JJ) {
        if ((0, sJ.p)(JJ), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = JJ
      }
      _addTrack(JJ) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (JJ.source._connectedTrack) throw new Error("Source is already used for a track.");
        const ZJ = this.format.getSupportedTrackCounts(),
          cJ = this.tracks.reduce(((ZJ, cJ) => ZJ + (cJ.type === JJ.type ? 1 : 0)), 0),
          eJ = ZJ[JJ.type].max;
        if (cJ === eJ) throw new Error(0 === eJ ? `${this.format._name} does not support ${JJ.type} tracks.` : `${this.format._name} does not support more than ${eJ} ${JJ.type} track` + (1 === eJ ? "" : "s") + ".");
        const sJ = ZJ.total.max;
        if (this.tracks.length === sJ) throw new Error(`${this.format._name} does not support more than ${sJ} tracks` + (1 === sJ ? "" : "s") + " in total.");
        if (JJ.isVideoTrack()) {
          const ZJ = this.format.getSupportedVideoCodecs();
          if (0 === ZJ.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(JJ.source._codec));
          if (!ZJ.includes(JJ.source._codec)) throw new Error(`Codec '${JJ.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${ZJ.map((JJ=>`'${JJ}'`)).join(", ")}.` + this.format._codecUnsupportedHint(JJ.source._codec))
        } else if (JJ.isAudioTrack()) {
          const ZJ = this.format.getSupportedAudioCodecs();
          if (0 === ZJ.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(JJ.source._codec));
          if (!ZJ.includes(JJ.source._codec)) throw new Error(`Codec '${JJ.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${ZJ.map((JJ=>`'${JJ}'`)).join(", ")}.` + this.format._codecUnsupportedHint(JJ.source._codec))
        } else if (JJ.isSubtitleTrack()) {
          const ZJ = this.format.getSupportedSubtitleCodecs();
          if (0 === ZJ.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(JJ.source._codec));
          if (!ZJ.includes(JJ.source._codec)) throw new Error(`Codec '${JJ.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${ZJ.map((JJ=>`'${JJ}'`)).join(", ")}.` + this.format._codecUnsupportedHint(JJ.source._codec))
        }
        return this.tracks.push(JJ), JJ.source._connectedTrack = JJ, JJ
      }
      hasEnoughTracks() {
        const JJ = this.format.getSupportedTrackCounts();
        for (const cJ of SJ) {
          if (this.tracks.reduce(((JJ, ZJ) => JJ + (ZJ.type === cJ ? 1 : 0)), 0) < JJ[cJ].min) return !1
        }
        const ZJ = JJ.total.min;
        return !(this.tracks.length < ZJ)
      }
      async start() {
        const JJ = this.format.getSupportedTrackCounts();
        for (const cJ of SJ) {
          const ZJ = this.tracks.reduce(((JJ, ZJ) => JJ + (ZJ.type === cJ ? 1 : 0)), 0),
            eJ = JJ[cJ].min;
          if (ZJ < eJ) throw new Error(eJ === JJ[cJ].max ? `${this.format._name} requires exactly ${eJ} ${cJ} track${1===eJ?"":"s"}.` : `${this.format._name} requires at least ${eJ} ${cJ} track${1===eJ?"":"s"}.`)
        }
        const ZJ = JJ.total.min;
        if (this.tracks.length < ZJ) throw new Error(ZJ === JJ.total.max ? `${this.format._name} requires exactly ${ZJ} track` + (1 === ZJ ? "" : "s") + "." : `${this.format._name} requires at least ${ZJ} track` + (1 === ZJ ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (FJ.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const JJ = this._mutex.acquire();
          try {
            await this._muxer.start();
            const JJ = this.tracks.map((JJ => JJ.source._start()));
            await Promise.all(JJ)
          } finally {
            (await JJ)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const JJ = await this._mutex.acquire();
          try {
            const JJ = this.tracks.map((JJ => JJ.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(JJ), await Promise.all([...this._unfinalizedTargets].map((JJ => JJ._close()))), this._unfinalizedTargets.clear()
          } finally {
            JJ()
          }
        })() : void("finalized" === this.state && FJ.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (FJ.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const JJ = await this._mutex.acquire();
          try {
            const JJ = this.tracks.map((JJ => JJ.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(JJ), await this._muxer.finalize(), this._rootWriterPromise) {
              const JJ = await this._rootWriterPromise;
              JJ.finalized || (await JJ.flush(), await JJ.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (ZJ) {
            throw this.state = "canceled", ZJ
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((JJ => JJ._close().catch((() => {}))))), this._unfinalizedTargets.clear(), JJ()
          }
        })()
      }
    }
  },
  41595: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ,
      f: () => sJ
    });
    var eJ = cJ(41520);
    const sJ = new Uint8Array(0);
    class nJ {
      constructor(JJ, ZJ, cJ, eJ) {
        let nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          WJ = arguments.length > 5 ? arguments[5] : void 0,
          PJ = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = JJ, this.type = ZJ, this.timestamp = cJ, this.duration = eJ, this.sequenceNumber = nJ, JJ === sJ && void 0 === WJ) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === WJ && (WJ = JJ.byteLength), !(JJ instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== ZJ && "delta" !== ZJ) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(cJ)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(eJ) || eJ < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(nJ)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(WJ) || WJ < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== PJ && ("object" !== typeof PJ || !PJ)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== PJ?.alpha && !(PJ.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== PJ?.alphaByteLength && (!Number.isInteger(PJ.alphaByteLength) || PJ.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = WJ, this.sideData = PJ ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === sJ
      }
      get microsecondTimestamp() {
        return Math.trunc(eJ.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(eJ.u * this.duration)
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
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: JJ,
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
      static fromEncodedChunk(JJ, ZJ) {
        if (!(JJ instanceof EncodedVideoChunk || JJ instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const cJ = new Uint8Array(JJ.byteLength);
        return JJ.copyTo(cJ), new nJ(cJ, JJ.type, JJ.timestamp / 1e6, (JJ.duration ?? 0) / 1e6, void 0, void 0, ZJ)
      }
      clone(JJ) {
        if (void 0 !== JJ && ("object" !== typeof JJ || null === JJ)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== JJ?.data && !(JJ.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== JJ?.type && "key" !== JJ.type && "delta" !== JJ.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== JJ?.timestamp && !Number.isFinite(JJ.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== JJ?.duration && !Number.isFinite(JJ.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== JJ?.sequenceNumber && !Number.isFinite(JJ.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== JJ?.sideData && ("object" !== typeof JJ.sideData || null === JJ.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new nJ(JJ?.data ?? this.data, JJ?.type ?? this.type, JJ?.timestamp ?? this.timestamp, JJ?.duration ?? this.duration, JJ?.sequenceNumber ?? this.sequenceNumber, this.byteLength, JJ?.sideData ?? this.sideData)
      }
    }
  },
  41610: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => VJ,
      d: () => RJ,
      f: () => KJ,
      j: () => uJ,
      m: () => wJ
    });
    var eJ = cJ(41520),
      sJ = cJ(41562),
      nJ = function(JJ, ZJ, cJ) {
        if (null !== ZJ && void 0 !== ZJ) {
          if ("object" !== typeof ZJ && "function" !== typeof ZJ) throw new TypeError("Object expected.");
          var eJ, sJ;
          if (cJ) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            eJ = ZJ[Symbol.asyncDispose]
          }
          if (void 0 === eJ) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            eJ = ZJ[Symbol.dispose], cJ && (sJ = eJ)
          }
          if ("function" !== typeof eJ) throw new TypeError("Object not disposable.");
          sJ && (eJ = function() {
            try {
              sJ.call(this)
            } catch (JJ) {
              return Promise.reject(JJ)
            }
          }), JJ.stack.push({
            value: ZJ,
            dispose: eJ,
            async: cJ
          })
        } else cJ && JJ.stack.push({
          async: !0
        });
        return ZJ
      },
      WJ = function(JJ) {
        return function(ZJ) {
          function cJ(cJ) {
            ZJ.error = ZJ.hasError ? new JJ(cJ, ZJ.error, "An error was suppressed during disposal.") : cJ, ZJ.hasError = !0
          }
          var eJ, sJ = 0;
          return function JJ() {
            for (; eJ = ZJ.stack.pop();) try {
              if (!eJ.async && 1 === sJ) return sJ = 0, ZJ.stack.push(eJ), Promise.resolve().then(JJ);
              if (eJ.dispose) {
                var nJ = eJ.dispose.call(eJ.value);
                if (eJ.async) return sJ |= 2, Promise.resolve(nJ).then(JJ, (function(ZJ) {
                  return cJ(ZJ), JJ()
                }))
              } else sJ |= 1
            } catch (WJ) {
              cJ(WJ)
            }
            if (1 === sJ) return ZJ.hasError ? Promise.reject(ZJ.error) : Promise.resolve();
            if (ZJ.hasError) throw ZJ.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(JJ, ZJ, cJ) {
        var eJ = new Error(cJ);
        return eJ.name = "SuppressedError", eJ.error = JJ, eJ.suppressed = ZJ, eJ
      });
    (0, eJ.Cc)();
    let PJ = -1 / 0,
      xJ = -1 / 0,
      FJ = null;
    "undefined" !== typeof FinalizationRegistry && (FJ = new FinalizationRegistry((JJ => {
      const ZJ = performance.now();
      "video" === JJ.type ? (ZJ - PJ >= 1e3 && (sJ.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), PJ = ZJ), "undefined" !== typeof VideoFrame && JJ.data instanceof VideoFrame && JJ.data.close()) : (ZJ - xJ >= 1e3 && (sJ.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), xJ = ZJ), "undefined" !== typeof AudioData && JJ.data instanceof AudioData && JJ.data.close())
    })));
    class iJ {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const hJ = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      SJ = new Set(hJ);
    class RJ {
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
        return Math.trunc(eJ.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(eJ.u * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(JJ, ZJ) {
        if (this._closed = !1, JJ instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && JJ instanceof SharedArrayBuffer || ArrayBuffer.isView(JJ)) {
          if (!ZJ || "object" !== typeof ZJ) throw new TypeError("init must be an object.");
          if (void 0 === ZJ.format || !SJ.has(ZJ.format)) throw new TypeError("init.format must be one of: " + hJ.join(", "));
          if (!Number.isInteger(ZJ.codedWidth) || ZJ.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(ZJ.codedHeight) || ZJ.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== ZJ.rotation && ![0, 90, 180, 270].includes(ZJ.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ZJ.flip && "boolean" !== typeof ZJ.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ZJ.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ZJ.duration && (!Number.isFinite(ZJ.duration) || ZJ.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== ZJ.layout) {
            if (!Array.isArray(ZJ.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const JJ of ZJ.layout) {
              if (!JJ || "object" !== typeof JJ || Array.isArray(JJ)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(JJ.offset) || JJ.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(JJ.stride) || JJ.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== ZJ.visibleRect && (0, eJ.rd)(ZJ.visibleRect, "init.visibleRect"), void 0 !== ZJ.displayWidth && (!Number.isInteger(ZJ.displayWidth) || ZJ.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== ZJ.displayHeight && (!Number.isInteger(ZJ.displayHeight) || ZJ.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== ZJ.displayWidth !== (void 0 !== ZJ.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = ZJ.format, this.rotation = ZJ.rotation ?? 0, this.flip = ZJ.flip ?? !1, this.timestamp = ZJ.timestamp, this.duration = ZJ.duration ?? 0;
          const cJ = ZJ.layout ?? AJ(ZJ.format, ZJ.codedWidth, ZJ.codedHeight);
          let sJ = ZJ.colorSpace ?? null;
          null === sJ && (sJ = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: ZJ.visibleRect?.left ?? 0,
            top: ZJ.visibleRect?.top ?? 0,
            width: ZJ.visibleRect?.width ?? ZJ.codedWidth,
            height: ZJ.visibleRect?.height ?? ZJ.codedHeight
          }, void 0 !== ZJ.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? ZJ.displayWidth : ZJ.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? ZJ.displayHeight : ZJ.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = ZJ._doNotCopy ? (0, eJ.nd)(JJ) : (0, eJ.nd)(JJ).slice(), this._layout = cJ, this.colorSpace = new qJ(sJ)
        } else if ("undefined" !== typeof VideoFrame && JJ instanceof VideoFrame) {
          if (void 0 !== ZJ?.rotation && ![0, 90, 180, 270].includes(ZJ.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ZJ?.flip && "boolean" !== typeof ZJ.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== ZJ?.timestamp && !Number.isFinite(ZJ?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== ZJ?.duration && (!Number.isFinite(ZJ.duration) || ZJ.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== ZJ?.visibleRect && (0, eJ.rd)(ZJ.visibleRect, "init.visibleRect"), this._data = JJ, this._layout = null, this.format = JJ.format, this.visibleRect = {
            left: JJ.visibleRect?.x ?? 0,
            top: JJ.visibleRect?.y ?? 0,
            width: JJ.visibleRect?.width ?? JJ.codedWidth,
            height: JJ.visibleRect?.height ?? JJ.codedHeight
          }, this.rotation = ZJ?.rotation ?? 0, this.flip = ZJ?.flip ?? !1, this.squarePixelWidth = JJ.displayWidth, this.squarePixelHeight = JJ.displayHeight, this.timestamp = ZJ?.timestamp ?? JJ.timestamp / 1e6, this.duration = ZJ?.duration ?? (JJ.duration ?? 0) / 1e6, this.colorSpace = new qJ(JJ.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && JJ instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && JJ instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && JJ instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && JJ instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && JJ instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && JJ instanceof OffscreenCanvas) {
          if (!ZJ || "object" !== typeof ZJ) throw new TypeError("init must be an object.");
          if (void 0 !== ZJ.rotation && ![0, 90, 180, 270].includes(ZJ.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ZJ.flip && "boolean" !== typeof ZJ.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ZJ.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ZJ.duration && (!Number.isFinite(ZJ.duration) || ZJ.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== ZJ.visibleRect && (0, eJ.rd)(ZJ.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new RJ(new VideoFrame(JJ, {
            timestamp: Math.trunc(ZJ.timestamp * eJ.u),
            duration: Math.trunc((ZJ.duration ?? 0) * eJ.u) || void 0,
            visibleRect: ZJ.visibleRect && {
              x: ZJ.visibleRect.left,
              y: ZJ.visibleRect.top,
              width: ZJ.visibleRect.width,
              height: ZJ.visibleRect.height
            }
          }), ZJ);
          let cJ = 0,
            sJ = 0;
          if ("naturalWidth" in JJ ? (cJ = JJ.naturalWidth, sJ = JJ.naturalHeight) : "videoWidth" in JJ ? (cJ = JJ.videoWidth, sJ = JJ.videoHeight) : "width" in JJ && (cJ = Number(JJ.width), sJ = Number(JJ.height)), !cJ || !sJ) throw new TypeError("Could not determine dimensions.");
          const nJ = ZJ.visibleRect ?? {
              left: 0,
              top: 0,
              width: cJ,
              height: sJ
            },
            WJ = new OffscreenCanvas(nJ.width, nJ.height),
            PJ = WJ.getContext("2d", {
              alpha: (0, eJ.Fb)(),
              willReadFrequently: !0
            });
          if (!PJ) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          PJ.drawImage(JJ, -nJ.left, -nJ.top), this._data = WJ, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: nJ.width,
            height: nJ.height
          }, this.squarePixelWidth = nJ.width, this.squarePixelHeight = nJ.height, this.rotation = ZJ.rotation ?? 0, this.flip = ZJ.flip ?? !1, this.timestamp = ZJ.timestamp, this.duration = ZJ.duration ?? 0, this.colorSpace = new qJ({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(JJ instanceof iJ)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!ZJ || "object" !== typeof ZJ) throw new TypeError("init must be an object.");
          if (void 0 !== ZJ.rotation && ![0, 90, 180, 270].includes(ZJ.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ZJ.flip && "boolean" !== typeof ZJ.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ZJ.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ZJ.duration && (!Number.isFinite(ZJ.duration) || ZJ.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = JJ, JJ._referenceCount++, this.format = JJ.getFormat(), null !== this.format && !hJ.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: JJ.getCodedWidth(),
              height: JJ.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = JJ.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = JJ.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = ZJ.rotation ?? 0, this.flip = ZJ.flip ?? !1, this.timestamp = ZJ.timestamp, this.duration = ZJ.duration ?? 0, this.colorSpace = JJ.getColorSpace()
        }
        this.encodeOptions = ZJ?.encodeOptions ?? {}, this.pixelAspectRatio = (0, eJ.cd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), FJ?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, eJ.L)(null !== this._data), this._data instanceof iJ ? new RJ(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : jJ(this._data) ? new RJ(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, eJ.L)(this._layout), new RJ(this._data, {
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
        })) : new RJ(this._data, {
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
        this._closed || (FJ?.unregister(this), this._data instanceof iJ ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : jJ(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (LJ(JJ), this._closed) throw new Error("VideoSample is closed.");
        if (null == (JJ.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (jJ(this._data)) return this._data.allocationSize(JJ);
        return EJ(this, JJ).allocationSize
      }
      async copyTo(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, eJ.Cb)(JJ)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (LJ(ZJ), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ZJ.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, eJ.L)(null !== this._data), jJ(this._data)) return this._data.copyTo(JJ, ZJ);
        if (ZJ.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(ZJ.format)) {
          if (!(this._data instanceof iJ)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const cJ = this.toVideoFrame(),
              eJ = await cJ.copyTo(JJ, ZJ);
            return cJ.close(), eJ
          } {
            const cJ = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const eJ = nJ(cJ, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, ZJ.colorSpace ?? "srgb"), !1);
              if (!(eJ instanceof RJ)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(eJ.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${eJ.format}' instead.`);
              return await eJ.copyTo(JJ, ZJ)
            } catch (SJ) {
              cJ.error = SJ, cJ.hasError = !0
            } finally {
              WJ(cJ)
            }
          }
        }
        const cJ = EJ(this, ZJ);
        (0, eJ.L)(this.format);
        const sJ = (0, eJ.nd)(JJ);
        if (sJ.byteLength < cJ.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${cJ.allocationSize}, Available: ${sJ.byteLength}`);
        const PJ = bJ(this.format);
        let xJ;
        if (this._data instanceof iJ) {
          let JJ = this._data.getDataPlanes();
          if ((0, eJ.Vb)(JJ) && (JJ = await JJ), !Array.isArray(JJ) || JJ.some((JJ => !(JJ.data instanceof Uint8Array) || !Number.isInteger(JJ.stride) || JJ.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          xJ = JJ
        } else if (this._data instanceof Uint8Array)(0, eJ.L)(this._layout), (0, eJ.L)(this._layout.length === PJ.length), xJ = this._layout.map(((JJ, ZJ) => {
          const cJ = Math.ceil(this.codedHeight / PJ[ZJ].heightDivisor);
          return {
            data: this._data.subarray(JJ.offset, JJ.offset + JJ.stride * cJ),
            stride: JJ.stride
          }
        }));
        else {
          const JJ = this._data.getContext("2d");
          (0, eJ.L)(JJ);
          const ZJ = JJ.getImageData(0, 0, this.codedWidth, this.codedHeight);
          xJ = [{
            data: (0, eJ.nd)(ZJ.data),
            stride: 4 * this.codedWidth
          }]
        }
        const FJ = [],
          hJ = PJ.length;
        for (let eJ = 0; eJ < hJ; eJ++) {
          const JJ = cJ.computedLayouts[eJ],
            ZJ = xJ[eJ].stride,
            nJ = xJ[eJ].data;
          let WJ = JJ.sourceTop * ZJ;
          WJ += JJ.sourceLeftBytes;
          let PJ = JJ.destinationOffset;
          const iJ = JJ.sourceWidthBytes,
            hJ = {
              offset: PJ,
              stride: JJ.destinationStride
            };
          for (let cJ = 0; cJ < JJ.sourceHeight; cJ++) {
            if (WJ + iJ > nJ.byteLength) throw new Error("Source buffer OOB read.");
            if (PJ + iJ > sJ.byteLength) throw new Error("Destination buffer OOB write.");
            const cJ = nJ.subarray(WJ, WJ + iJ);
            sJ.set(cJ, PJ), WJ += ZJ, PJ += JJ.destinationStride
          }
          FJ.push(hJ)
        }
        if (void 0 !== ZJ.format) {
          const JJ = this.format.startsWith("RGB") !== ZJ.format.startsWith("RGB"),
            eJ = this.format.includes("X") && ZJ.format.includes("A");
          if (JJ || eJ)
            for (let ZJ = 0; ZJ < cJ.allocationSize; ZJ += 4) {
              if (JJ) {
                const JJ = sJ[ZJ],
                  cJ = sJ[ZJ + 2];
                sJ[ZJ] = cJ, sJ[ZJ + 2] = JJ
              }
              eJ && (sJ[ZJ + 3] = 255)
            }
        }
        return FJ
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, eJ.L)(null !== this._data), this._data instanceof iJ) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const JJ = this._data.getDataPlanes();
          if ((0, eJ.Vb)(JJ)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const ZJ = JJ.reduce(((JJ, ZJ) => JJ + ZJ.data.byteLength), 0),
            cJ = new Uint8Array(ZJ);
          let sJ = 0;
          const nJ = [];
          for (const eJ of JJ) cJ.set(eJ.data, sJ), nJ.push(sJ), sJ += eJ.data.byteLength;
          return new VideoFrame(cJ, {
            format: this.format,
            layout: JJ.map(((JJ, ZJ) => ({
              offset: nJ[ZJ],
              stride: JJ.stride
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
        return jJ(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, eJ.L)(this._layout), new VideoFrame(this._data, {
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
      draw(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        let FJ = 0,
          iJ = 0,
          hJ = this.displayWidth,
          SJ = this.displayHeight,
          RJ = 0,
          CJ = 0,
          tJ = this.displayWidth,
          gJ = this.displayHeight;
        if (void 0 !== nJ ? (FJ = ZJ, iJ = cJ, hJ = eJ, SJ = sJ, RJ = nJ, CJ = WJ, void 0 !== PJ ? (tJ = PJ, gJ = xJ) : (tJ = hJ, gJ = SJ)) : (RJ = ZJ, CJ = cJ, void 0 !== eJ && (tJ = eJ, gJ = sJ)), !("undefined" !== typeof CanvasRenderingContext2D && JJ instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && JJ instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(FJ)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(iJ)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(hJ) || hJ < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(SJ) || SJ < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(RJ)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(CJ)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(tJ) || tJ < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(gJ) || gJ < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: FJ,
          sy: iJ,
          sWidth: hJ,
          sHeight: SJ
        } = this._unmapSourceRegion(FJ, iJ, hJ, SJ, this.rotation, this.flip));
        const pJ = this.toCanvasImageSource();
        JJ.save();
        const qJ = RJ + tJ / 2,
          jJ = CJ + gJ / 2;
        JJ.translate(qJ, jJ), this.flip && JJ.scale(-1, 1), JJ.rotate(this.rotation * Math.PI / 180);
        const IJ = this.rotation % 180 === 0 ? 1 : tJ / gJ;
        JJ.scale(1 / IJ, IJ), JJ.drawImage(pJ, FJ, iJ, hJ, SJ, -tJ / 2, -gJ / 2, tJ, gJ), JJ.restore()
      }
      drawWithFit(JJ, ZJ) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && JJ instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && JJ instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!ZJ || "object" !== typeof ZJ) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(ZJ.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== ZJ.rotation && ![0, 90, 180, 270].includes(ZJ.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== ZJ.flip && "boolean" !== typeof ZJ.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== ZJ.crop && wJ(ZJ.crop, "options.");
        const cJ = JJ.canvas.width,
          eJ = JJ.canvas.height,
          sJ = ZJ.rotation ?? this.rotation,
          nJ = ZJ.flip ?? this.flip,
          [WJ, PJ] = sJ % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let xJ, FJ, iJ, hJ, SJ = ZJ.crop;
        SJ && (SJ = IJ(SJ, WJ, PJ));
        const {
          sx: RJ,
          sy: CJ,
          sWidth: tJ,
          sHeight: gJ
        } = this._unmapSourceRegion(ZJ.crop?.left ?? 0, ZJ.crop?.top ?? 0, ZJ.crop?.width ?? WJ, ZJ.crop?.height ?? PJ, sJ, nJ);
        if ("fill" === ZJ.fit) xJ = 0, FJ = 0, iJ = cJ, hJ = eJ;
        else {
          const [JJ, sJ] = ZJ.crop ? [ZJ.crop.width, ZJ.crop.height] : [WJ, PJ], nJ = "contain" === ZJ.fit ? Math.min(cJ / JJ, eJ / sJ) : Math.max(cJ / JJ, eJ / sJ);
          iJ = JJ * nJ, hJ = sJ * nJ, xJ = (cJ - iJ) / 2, FJ = (eJ - hJ) / 2
        }
        JJ.save();
        const pJ = sJ % 180 === 0 ? 1 : iJ / hJ;
        JJ.translate(cJ / 2, eJ / 2), nJ && JJ.scale(-1, 1), JJ.rotate(sJ * Math.PI / 180), JJ.scale(1 / pJ, pJ), JJ.translate(-cJ / 2, -eJ / 2), JJ.drawImage(this.toCanvasImageSource(), RJ, CJ, tJ, gJ, xJ, FJ, iJ, hJ), JJ.restore()
      }
      _unmapSourceRegion(JJ, ZJ, cJ, eJ, sJ, nJ) {
        if (nJ) {
          JJ = (sJ % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - JJ - cJ
        }
        return 90 === sJ ? [JJ, ZJ, cJ, eJ] = [ZJ, this.squarePixelHeight - JJ - cJ, eJ, cJ] : 180 === sJ ? [JJ, ZJ] = [this.squarePixelWidth - JJ - cJ, this.squarePixelHeight - ZJ - eJ] : 270 === sJ && ([JJ, ZJ, cJ, eJ] = [this.squarePixelWidth - ZJ - eJ, JJ, eJ, cJ]), {
          sx: JJ,
          sy: ZJ,
          sWidth: cJ,
          sHeight: eJ
        }
      }
      _drawWithFitAndMipmapping(JJ, ZJ, cJ) {
        const eJ = JJ.width,
          sJ = JJ.height,
          [nJ, WJ] = cJ.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          PJ = cJ.crop ? cJ.crop.width : nJ,
          xJ = cJ.crop ? cJ.crop.height : WJ;
        let FJ = 0;
        2 * eJ < PJ && 2 * sJ < xJ && (FJ = Math.floor(Math.log2(Math.min(PJ / eJ, xJ / sJ))));
        const iJ = eJ * 2 ** FJ,
          hJ = sJ * 2 ** FJ,
          {
            canvas: SJ,
            context: RJ,
            isNew: CJ
          } = FJ > 0 ? pJ(iJ, hJ) : {
            canvas: JJ,
            context: ZJ,
            isNew: cJ.targetIsFresh
          };
        RJ.imageSmoothingQuality = "high", cJ.fillBlack ? (RJ.fillStyle = "black", RJ.fillRect(0, 0, iJ, hJ)) : CJ || RJ.clearRect(0, 0, iJ, hJ), this.drawWithFit(RJ, {
          fit: cJ.fit,
          rotation: cJ.rotation,
          flip: cJ.flip,
          crop: cJ.crop
        }), RJ.globalCompositeOperation = "copy";
        for (let tJ = FJ; tJ > 1; tJ--) {
          const JJ = eJ * 2 ** tJ,
            ZJ = sJ * 2 ** tJ;
          RJ.drawImage(SJ, 0, 0, JJ, ZJ, 0, 0, JJ / 2, ZJ / 2)
        }
        RJ.globalCompositeOperation = "source-over", FJ > 0 && (ZJ.imageSmoothingQuality = "high", ZJ.globalCompositeOperation = "copy", ZJ.drawImage(SJ, 0, 0, 2 * eJ, 2 * sJ, 0, 0, eJ, sJ), ZJ.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, eJ.L)(null !== this._data), this._data instanceof iJ || this._data instanceof Uint8Array) {
          const JJ = this.toVideoFrame();
          return queueMicrotask((() => JJ.close())), JJ
        }
        return this._data
      }
      async transform(JJ) {
        if (!JJ || "object" !== typeof JJ) throw new TypeError("options must be an object.");
        if (void 0 !== JJ.width && (!Number.isInteger(JJ.width) || JJ.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== JJ.height && (!Number.isInteger(JJ.height) || JJ.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== JJ.roundDimensionsTo && (!Number.isInteger(JJ.roundDimensionsTo) || JJ.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== JJ.fit && !["fill", "contain", "cover"].includes(JJ.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== JJ.width && void 0 !== JJ.height && void 0 === JJ.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== JJ.rotate && ![0, 90, 180, 270].includes(JJ.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== JJ.flip && "boolean" !== typeof JJ.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== JJ.crop && wJ(JJ.crop, "options."), void 0 !== JJ.alpha && !["keep", "discard"].includes(JJ.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: ZJ,
          flip: cJ
        } = (0, eJ.eb)(this.rotation, this.flip, JJ.rotate ?? 0, JJ.flip ?? !1), [sJ, nJ] = ZJ % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let WJ = JJ.crop;
        WJ && (WJ = IJ(WJ, sJ, nJ));
        const PJ = WJ ? WJ.width : sJ,
          xJ = WJ ? WJ.height : nJ,
          FJ = PJ / xJ;
        let iJ, hJ;
        void 0 !== JJ.width && void 0 === JJ.height ? (iJ = JJ.width, hJ = iJ / FJ) : void 0 === JJ.width && void 0 !== JJ.height ? (hJ = JJ.height, iJ = hJ * FJ) : void 0 !== JJ.width && void 0 !== JJ.height ? (iJ = JJ.width, hJ = JJ.height) : (iJ = PJ, hJ = xJ), iJ = (0, eJ.Qc)(iJ, JJ.roundDimensionsTo ?? 1), hJ = (0, eJ.Qc)(hJ, JJ.roundDimensionsTo ?? 1);
        const SJ = {
          width: iJ,
          height: hJ,
          fit: JJ.fit ?? "fill",
          rotation: ZJ,
          flip: cJ,
          crop: WJ ?? {
            left: 0,
            top: 0,
            width: sJ,
            height: nJ
          },
          alpha: JJ.alpha ?? "keep"
        };
        for (const RJ of CJ) {
          let JJ = RJ(this, SJ);
          if ((0, eJ.Vb)(JJ) && (JJ = await JJ), null !== JJ) return JJ
        }
        const {
          canvas: tJ,
          context: gJ,
          isNew: qJ
        } = pJ(SJ.width, SJ.height);
        return this._drawWithFitAndMipmapping(tJ, gJ, {
          fit: SJ.fit,
          rotation: SJ.rotation,
          flip: SJ.flip,
          crop: SJ.crop,
          targetIsFresh: qJ,
          fillBlack: "discard" === SJ.alpha
        }), new RJ(tJ, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(JJ) {
        if (![0, 90, 180, 270].includes(JJ)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = JJ
      }
      setFlip(JJ) {
        if ("boolean" !== typeof JJ) throw new TypeError("newFlip must be a boolean.");
        this.flip = JJ
      }
      setTimestamp(JJ) {
        if (!Number.isFinite(JJ)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = JJ
      }
      setDuration(JJ) {
        if (!Number.isFinite(JJ) || JJ < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = JJ
      }
      setEncodeOptions(JJ) {
        if (!JJ || "object" !== typeof JJ) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = JJ
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const CJ = [],
      tJ = [];
    let gJ = 0;
    const pJ = (JJ, ZJ) => {
      for (const eJ of tJ)
        if (eJ.canvas.width === JJ && eJ.canvas.height === ZJ) return eJ.age = gJ++, {
          canvas: eJ.canvas,
          context: eJ.context,
          isNew: !1
        };
      let cJ;
      if ("undefined" !== typeof OffscreenCanvas) cJ = new OffscreenCanvas(JJ, ZJ);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        cJ = document.createElement("canvas"), cJ.width = JJ, cJ.height = ZJ
      }
      const sJ = cJ.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!sJ) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return tJ.length >= 3 && tJ.splice((0, eJ.E)(tJ, (JJ => JJ.age)), 1), tJ.push({
        canvas: cJ,
        context: sJ,
        age: gJ++
      }), {
        canvas: cJ,
        context: sJ,
        isNew: !0
      }
    };
    class qJ {
      constructor(JJ) {
        if (void 0 !== JJ) {
          if (!JJ || "object" !== typeof JJ) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const ZJ = Object.keys(eJ.f);
          if (null != JJ.primaries && !ZJ.includes(JJ.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${ZJ.join(", ")}.`);
          const cJ = Object.keys(eJ.x);
          if (null != JJ.transfer && !cJ.includes(JJ.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${cJ.join(", ")}.`);
          const sJ = Object.keys(eJ.p);
          if (null != JJ.matrix && !sJ.includes(JJ.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${sJ.join(", ")}.`);
          if (null != JJ.fullRange && "boolean" !== typeof JJ.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = JJ?.primaries ?? null, this.transfer = JJ?.transfer ?? null, this.matrix = JJ?.matrix ?? null, this.fullRange = JJ?.fullRange ?? null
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
    const jJ = JJ => "undefined" !== typeof VideoFrame && JJ instanceof VideoFrame,
      IJ = (JJ, ZJ, cJ) => {
        const sJ = Math.min(JJ.left, ZJ),
          nJ = Math.min(JJ.top, cJ),
          WJ = Math.min(JJ.width, ZJ - sJ),
          PJ = Math.min(JJ.height, cJ - nJ);
        return (0, eJ.L)(WJ >= 0), (0, eJ.L)(PJ >= 0), {
          left: sJ,
          top: nJ,
          width: WJ,
          height: PJ
        }
      },
      wJ = (JJ, ZJ) => {
        if (!JJ || "object" !== typeof JJ) throw new TypeError(ZJ + "crop, when provided, must be an object.");
        if (!Number.isInteger(JJ.left) || JJ.left < 0) throw new TypeError(ZJ + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(JJ.top) || JJ.top < 0) throw new TypeError(ZJ + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(JJ.width) || JJ.width < 0) throw new TypeError(ZJ + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(JJ.height) || JJ.height < 0) throw new TypeError(ZJ + "crop.height must be a non-negative integer.")
      },
      LJ = JJ => {
        if (!JJ || "object" !== typeof JJ) throw new TypeError("options must be an object.");
        if (void 0 !== JJ.colorSpace && !["display-p3", "srgb"].includes(JJ.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== JJ.format && "string" !== typeof JJ.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== JJ.layout) {
          if (!Array.isArray(JJ.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const ZJ of JJ.layout) {
            if (!ZJ || "object" !== typeof ZJ) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(ZJ.offset) || ZJ.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(ZJ.stride) || ZJ.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== JJ.rect) {
          if (!JJ.rect || "object" !== typeof JJ.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== JJ.rect.x && (!Number.isInteger(JJ.rect.x) || JJ.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== JJ.rect.y && (!Number.isInteger(JJ.rect.y) || JJ.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== JJ.rect.width && (!Number.isInteger(JJ.rect.width) || JJ.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== JJ.rect.height && (!Number.isInteger(JJ.rect.height) || JJ.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      AJ = (JJ, ZJ, cJ) => {
        const eJ = bJ(JJ),
          sJ = [];
        let nJ = 0;
        for (const WJ of eJ) {
          const JJ = Math.ceil(ZJ / WJ.widthDivisor),
            eJ = Math.ceil(cJ / WJ.heightDivisor),
            PJ = JJ * WJ.sampleBytes,
            xJ = PJ * eJ;
          sJ.push({
            offset: nJ,
            stride: PJ
          }), nJ += xJ
        }
        return sJ
      },
      bJ = JJ => {
        const ZJ = (JJ, ZJ, cJ, eJ, sJ) => {
          const nJ = [{
            sampleBytes: JJ,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: ZJ,
            widthDivisor: cJ,
            heightDivisor: eJ
          }, {
            sampleBytes: ZJ,
            widthDivisor: cJ,
            heightDivisor: eJ
          }];
          return sJ && nJ.push({
            sampleBytes: JJ,
            widthDivisor: 1,
            heightDivisor: 1
          }), nJ
        };
        switch (JJ) {
          case "I420":
            return ZJ(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return ZJ(2, 2, 2, 2, !1);
          case "I420A":
            return ZJ(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return ZJ(2, 2, 2, 2, !0);
          case "I422":
            return ZJ(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return ZJ(2, 2, 2, 1, !1);
          case "I422A":
            return ZJ(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return ZJ(2, 2, 2, 1, !0);
          case "I444":
            return ZJ(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return ZJ(2, 2, 1, 1, !1);
          case "I444A":
            return ZJ(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return ZJ(2, 2, 1, 1, !0);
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
            (0, eJ.H)(JJ), (0, eJ.L)(!1)
        }
      },
      EJ = (JJ, ZJ) => {
        const cJ = {
            left: 0,
            top: 0,
            width: JJ.codedWidth,
            height: JJ.codedHeight
          },
          eJ = ZJ.rect,
          sJ = HJ(cJ, eJ, JJ.codedWidth, JJ.codedHeight, JJ.format),
          nJ = ZJ.layout;
        let WJ;
        if (ZJ.format && ZJ.format !== JJ.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(ZJ.format)) throw new Error("NotSupportedError: Invalid destination format.");
          WJ = ZJ.format
        } else WJ = JJ.format;
        return vJ(sJ, WJ, nJ)
      },
      HJ = (JJ, ZJ, cJ, eJ, sJ) => {
        const nJ = {
          ...JJ
        };
        if (void 0 !== ZJ) {
          if (0 === ZJ.width || 0 === ZJ.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((ZJ.x || 0) + (ZJ.width || 0) > cJ) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((ZJ.y || 0) + (ZJ.height || 0) > eJ) throw new TypeError("visibleRect exceeds codedHeight.");
          nJ.x = ZJ.x || 0, nJ.y = ZJ.y || 0, nJ.width = ZJ.width || 0, nJ.height = ZJ.height || 0
        }
        if (!aJ(sJ, nJ)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return nJ
      },
      aJ = (JJ, ZJ) => {
        if (null === JJ) return !0;
        const cJ = bJ(JJ);
        for (let eJ = 0; eJ < cJ.length; eJ++) {
          const JJ = cJ[eJ],
            sJ = JJ.widthDivisor,
            nJ = JJ.heightDivisor;
          if ((ZJ.x || 0) % sJ !== 0) return !1;
          if ((ZJ.y || 0) % nJ !== 0) return !1
        }
        return !0
      },
      vJ = (JJ, ZJ, cJ) => {
        const eJ = bJ(ZJ),
          sJ = eJ.length;
        if (void 0 !== cJ && cJ.length !== sJ) throw new TypeError(`Layout must have ${sJ} planes.`);
        let nJ = 0;
        const WJ = [],
          PJ = [];
        for (let xJ = 0; xJ < sJ; xJ++) {
          const ZJ = eJ[xJ],
            sJ = ZJ.sampleBytes,
            FJ = ZJ.widthDivisor,
            iJ = ZJ.heightDivisor,
            hJ = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (hJ.sourceTop = Math.ceil(Math.trunc(JJ.y || 0) / iJ), hJ.sourceHeight = Math.ceil(Math.trunc(JJ.height || 0) / iJ), hJ.sourceLeftBytes = Math.floor(Math.trunc(JJ.x || 0) / FJ) * sJ, hJ.sourceWidthBytes = Math.floor(Math.trunc(JJ.width || 0) / FJ) * sJ, void 0 !== cJ) {
            const JJ = cJ[xJ];
            if (JJ.stride < hJ.sourceWidthBytes) throw new TypeError(`Stride for plane ${xJ} is too small.`);
            hJ.destinationOffset = JJ.offset, hJ.destinationStride = JJ.stride
          } else hJ.destinationOffset = nJ, hJ.destinationStride = hJ.sourceWidthBytes;
          const SJ = hJ.destinationStride * hJ.sourceHeight + hJ.destinationOffset;
          if (SJ > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          PJ.push(SJ), nJ = Math.max(nJ, SJ);
          for (let JJ = 0; JJ < xJ; JJ++) {
            const ZJ = WJ[JJ];
            if (!(PJ[xJ] <= ZJ.destinationOffset || PJ[JJ] <= hJ.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          WJ.push(hJ)
        }
        return {
          allocationSize: nJ,
          computedLayouts: WJ
        }
      },
      zJ = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class QJ {
      constructor() {
        this._referenceCount = 0
      }
    }
    class VJ {
      get microsecondTimestamp() {
        return Math.trunc(eJ.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(eJ.u * this.duration)
      }
      constructor(JJ) {
        if (this._closed = !1, YJ(JJ)) {
          if (null === JJ.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = JJ, this.format = JJ.format, this.sampleRate = JJ.sampleRate, this.numberOfFrames = JJ.numberOfFrames, this.numberOfChannels = JJ.numberOfChannels, this.timestamp = JJ.timestamp / 1e6, this.duration = JJ.numberOfFrames / JJ.sampleRate
        } else if (JJ instanceof QJ) {
          if (this._data = JJ, JJ._referenceCount++, this.format = JJ.getFormat(), !zJ.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = JJ.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = JJ.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = JJ.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = JJ.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!JJ || "object" !== typeof JJ) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!zJ.has(JJ.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(JJ.sampleRate) || JJ.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(JJ.numberOfChannels) || 0 === JJ.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(JJ?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const ZJ = JJ.data.byteLength / (GJ(JJ.format) * JJ.numberOfChannels);
          if (!Number.isInteger(ZJ)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let cJ;
          if (this.format = JJ.format, this.sampleRate = JJ.sampleRate, this.numberOfFrames = ZJ, this.numberOfChannels = JJ.numberOfChannels, this.timestamp = JJ.timestamp, this.duration = ZJ / JJ.sampleRate, JJ.data instanceof ArrayBuffer) cJ = new Uint8Array(JJ.data);
          else {
            if (!ArrayBuffer.isView(JJ.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            cJ = new Uint8Array(JJ.data.buffer, JJ.data.byteOffset, JJ.data.byteLength)
          }
          const eJ = this.numberOfFrames * this.numberOfChannels * GJ(this.format);
          if (cJ.byteLength < eJ) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = cJ
        }
        FJ?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(JJ) {
        if (!JJ || "object" !== typeof JJ) throw new TypeError("options must be an object.");
        if (!Number.isInteger(JJ.planeIndex) || JJ.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== JJ.format && !zJ.has(JJ.format)) throw new TypeError("Invalid format.");
        if (void 0 !== JJ.frameOffset && (!Number.isInteger(JJ.frameOffset) || JJ.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== JJ.frameCount && (!Number.isInteger(JJ.frameCount) || JJ.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const ZJ = JJ.format ?? this.format,
          cJ = JJ.frameOffset ?? 0;
        if (cJ >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const eJ = void 0 !== JJ.frameCount ? JJ.frameCount : this.numberOfFrames - cJ;
        if (eJ > this.numberOfFrames - cJ) throw new RangeError("frameCount out of range");
        const sJ = GJ(ZJ),
          nJ = kJ(ZJ);
        if (nJ && JJ.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!nJ && 0 !== JJ.planeIndex) throw new RangeError("planeIndex out of range");
        return (nJ ? eJ : eJ * this.numberOfChannels) * sJ
      }
      copyTo(JJ, ZJ) {
        if (!(0, eJ.Cb)(JJ)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!ZJ || "object" !== typeof ZJ) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ZJ.planeIndex) || ZJ.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ZJ.format && !zJ.has(ZJ.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ZJ.frameOffset && (!Number.isInteger(ZJ.frameOffset) || ZJ.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ZJ.frameCount && (!Number.isInteger(ZJ.frameCount) || ZJ.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: cJ,
          frameCount: sJ,
          frameOffset: nJ
        } = ZJ;
        let {
          planeIndex: WJ
        } = ZJ, PJ = this.format;
        const xJ = cJ ?? this.format;
        if (!xJ) throw new Error("Destination format not determined");
        const FJ = this.numberOfFrames,
          iJ = this.numberOfChannels,
          hJ = nJ ?? 0;
        if (hJ >= FJ) throw new RangeError("frameOffset out of range");
        const SJ = void 0 !== sJ ? sJ : FJ - hJ;
        if (SJ > FJ - hJ) throw new RangeError("frameCount out of range");
        const RJ = GJ(xJ),
          CJ = kJ(xJ);
        if (CJ && WJ >= iJ) throw new RangeError("planeIndex out of range");
        if (!CJ && 0 !== WJ) throw new RangeError("planeIndex out of range");
        const tJ = (CJ ? SJ : SJ * iJ) * RJ;
        if (JJ.byteLength < tJ) throw new RangeError("Destination buffer is too small");
        const gJ = (0, eJ.md)(JJ),
          pJ = MJ(xJ);
        if (YJ(this._data)) {
          if ((0, eJ.bc)() && iJ > 2 && xJ !== PJ) return void OJ(this._data, gJ, PJ, xJ, iJ, WJ, hJ, SJ);
          try {
            return void this._data.copyTo(JJ, {
              planeIndex: WJ,
              frameOffset: hJ,
              frameCount: SJ,
              format: xJ
            })
          } catch (AJ) {
            if ("f32-planar" === xJ) throw AJ;
            PJ = "f32-planar"
          }
        }
        const qJ = dJ(PJ),
          jJ = GJ(PJ),
          IJ = kJ(PJ);
        let wJ;
        if (this._data instanceof QJ) {
          const JJ = JJ => {
            const ZJ = this._data.getDataPlane(JJ);
            if (!(ZJ instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const cJ = FJ * jJ * (IJ ? 1 : iJ);
            if (ZJ.byteLength !== cJ) throw new TypeError(`Data plane ${JJ} has invalid size. Expected exactly ${cJ} bytes, got ${ZJ.byteLength} bytes.`);
            return ZJ
          };
          if (IJ)
            if (CJ) wJ = JJ(WJ), WJ = 0;
            else {
              wJ = new Uint8Array(FJ * jJ * iJ);
              for (let ZJ = 0; ZJ < iJ; ZJ++) {
                const cJ = JJ(ZJ);
                wJ.set(cJ, ZJ * FJ * jJ)
              }
            }
          else wJ = JJ(0)
        } else if (this._data instanceof Uint8Array) wJ = this._data;
        else if ((0, eJ.L)("f32-planar" === PJ), CJ) wJ = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: WJ
        })), this._data.copyTo(wJ, {
          format: "f32-planar",
          planeIndex: WJ
        }), WJ = 0;
        else {
          wJ = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * iJ);
          for (let JJ = 0; JJ < iJ; JJ++) this._data.copyTo(wJ.subarray(JJ * FJ * jJ, (JJ + 1) * FJ * jJ), {
            format: "f32-planar",
            planeIndex: JJ
          })
        }
        const LJ = (0, eJ.md)(wJ);
        for (let eJ = 0; eJ < SJ; eJ++)
          if (CJ) {
            let JJ;
            JJ = IJ ? (WJ * FJ + (eJ + hJ)) * jJ : ((eJ + hJ) * iJ + WJ) * jJ;
            pJ(gJ, eJ * RJ, qJ(LJ, JJ))
          } else
            for (let JJ = 0; JJ < iJ; JJ++) {
              let ZJ;
              ZJ = IJ ? (JJ * FJ + (eJ + hJ)) * jJ : ((eJ + hJ) * iJ + JJ) * jJ;
              pJ(gJ, (eJ * iJ + JJ) * RJ, qJ(LJ, ZJ))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof QJ) {
          const JJ = new VJ(this._data);
          return JJ.setTimestamp(this.timestamp), JJ
        }
        if (YJ(this._data)) {
          const JJ = new VJ(this._data.clone());
          return JJ.setTimestamp(this.timestamp), JJ
        }
        return new VJ({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(JJ) || JJ < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(ZJ) || ZJ < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (JJ > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (ZJ > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (ZJ < JJ) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const cJ = ZJ - JJ,
          eJ = GJ(this.format);
        let sJ;
        if (kJ(this.format)) {
          const ZJ = cJ * eJ;
          if (sJ = new Uint8Array(ZJ * this.numberOfChannels), cJ > 0)
            for (let eJ = 0; eJ < this.numberOfChannels; eJ++) this.copyTo(sJ.subarray(eJ * ZJ, (eJ + 1) * ZJ), {
              planeIndex: eJ,
              format: this.format,
              frameOffset: JJ,
              frameCount: cJ
            })
        } else sJ = new Uint8Array(cJ * this.numberOfChannels * eJ), cJ > 0 && this.copyTo(sJ, {
          planeIndex: 0,
          format: this.format,
          frameOffset: JJ,
          frameCount: cJ
        });
        return new VJ({
          data: sJ,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + JJ / this.sampleRate
        })
      }
      close() {
        this._closed || (FJ?.unregister(this), this._data instanceof QJ ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : YJ(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof QJ ? this._createAudioDataFromData() : YJ(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (kJ(this.format)) {
          const JJ = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            ZJ = new ArrayBuffer(JJ * this.numberOfChannels);
          for (let cJ = 0; cJ < this.numberOfChannels; cJ++) this.copyTo(new Uint8Array(ZJ, cJ * JJ, JJ), {
            planeIndex: cJ,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: ZJ
          })
        } {
          const JJ = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(JJ, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: JJ
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const JJ = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          ZJ = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let cJ = 0; cJ < this.numberOfChannels; cJ++) this.copyTo(ZJ, {
          planeIndex: cJ,
          format: "f32-planar"
        }), JJ.copyToChannel(ZJ, cJ);
        return JJ
      }
      setTimestamp(JJ) {
        if (!Number.isFinite(JJ)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = JJ
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(JJ, ZJ) {
        if (!(JJ instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const cJ = JJ.numberOfChannels,
          eJ = JJ.sampleRate,
          sJ = JJ.length,
          nJ = Math.floor(24e4 / cJ);
        let WJ = 0,
          PJ = sJ;
        for (; PJ > 0;) {
          const sJ = Math.min(nJ, PJ),
            xJ = new Float32Array(cJ * sJ);
          for (let ZJ = 0; ZJ < cJ; ZJ++) JJ.copyFromChannel(xJ.subarray(ZJ * sJ, (ZJ + 1) * sJ), ZJ, WJ);
          yield new VJ({
            format: "f32-planar",
            sampleRate: eJ,
            numberOfFrames: sJ,
            numberOfChannels: cJ,
            timestamp: ZJ + WJ / eJ,
            data: xJ
          }), WJ += sJ, PJ -= sJ
        }
      }
      static fromAudioBuffer(JJ, ZJ) {
        if (!(JJ instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const cJ = JJ.numberOfChannels,
          eJ = JJ.sampleRate,
          sJ = JJ.length,
          nJ = Math.floor(24e4 / cJ);
        let WJ = 0,
          PJ = sJ;
        const xJ = [];
        for (; PJ > 0;) {
          const sJ = Math.min(nJ, PJ),
            FJ = new Float32Array(cJ * sJ);
          for (let ZJ = 0; ZJ < cJ; ZJ++) JJ.copyFromChannel(FJ.subarray(ZJ * sJ, (ZJ + 1) * sJ), ZJ, WJ);
          const iJ = new VJ({
            format: "f32-planar",
            sampleRate: eJ,
            numberOfFrames: sJ,
            numberOfChannels: cJ,
            timestamp: ZJ + WJ / eJ,
            data: FJ
          });
          xJ.push(iJ), WJ += sJ, PJ -= sJ
        }
        return xJ
      }
    }
    const GJ = JJ => {
        switch (JJ) {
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
      kJ = JJ => {
        switch (JJ) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      dJ = JJ => {
        switch (JJ) {
          case "u8":
          case "u8-planar":
            return (JJ, ZJ) => (JJ.getUint8(ZJ) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (JJ, ZJ) => JJ.getInt16(ZJ, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (JJ, ZJ) => JJ.getInt32(ZJ, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (JJ, ZJ) => JJ.getFloat32(ZJ, !0)
        }
      },
      MJ = JJ => {
        switch (JJ) {
          case "u8":
          case "u8-planar":
            return (JJ, ZJ, cJ) => JJ.setUint8(ZJ, (0, eJ.Y)(Math.round(128 * cJ) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (JJ, ZJ, cJ) => JJ.setInt16(ZJ, (0, eJ.Y)(Math.round(32768 * cJ), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (JJ, ZJ, cJ) => JJ.setInt32(ZJ, (0, eJ.Y)(Math.round(2147483648 * cJ), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (JJ, ZJ, cJ) => JJ.setFloat32(ZJ, cJ, !0)
        }
      },
      YJ = JJ => "undefined" !== typeof AudioData && JJ instanceof AudioData,
      uJ = JJ => {
        switch (JJ) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return JJ
        }
      },
      OJ = (JJ, ZJ, cJ, sJ, nJ, WJ, PJ, xJ) => {
        const FJ = dJ(cJ),
          iJ = MJ(sJ),
          hJ = GJ(cJ),
          SJ = GJ(sJ),
          RJ = kJ(cJ);
        if (kJ(sJ))
          if (RJ) {
            const sJ = new ArrayBuffer(xJ * hJ),
              nJ = (0, eJ.md)(sJ);
            JJ.copyTo(sJ, {
              planeIndex: WJ,
              frameOffset: PJ,
              frameCount: xJ,
              format: cJ
            });
            for (let JJ = 0; JJ < xJ; JJ++) {
              iJ(ZJ, JJ * SJ, FJ(nJ, JJ * hJ))
            }
          } else {
            const sJ = new ArrayBuffer(xJ * nJ * hJ),
              RJ = (0, eJ.md)(sJ);
            JJ.copyTo(sJ, {
              planeIndex: 0,
              frameOffset: PJ,
              frameCount: xJ,
              format: cJ
            });
            for (let JJ = 0; JJ < xJ; JJ++) {
              iJ(ZJ, JJ * SJ, FJ(RJ, (JJ * nJ + WJ) * hJ))
            }
          }
        else if (RJ) {
          const sJ = new ArrayBuffer(xJ * hJ),
            WJ = (0, eJ.md)(sJ);
          for (let eJ = 0; eJ < nJ; eJ++) {
            JJ.copyTo(sJ, {
              planeIndex: eJ,
              frameOffset: PJ,
              frameCount: xJ,
              format: cJ
            });
            for (let JJ = 0; JJ < xJ; JJ++) {
              iJ(ZJ, (JJ * nJ + eJ) * SJ, FJ(WJ, JJ * hJ))
            }
          }
        } else {
          const sJ = new ArrayBuffer(xJ * nJ * hJ),
            WJ = (0, eJ.md)(sJ);
          JJ.copyTo(sJ, {
            planeIndex: 0,
            frameOffset: PJ,
            frameCount: xJ,
            format: cJ
          });
          for (let JJ = 0; JJ < xJ; JJ++)
            for (let cJ = 0; cJ < nJ; cJ++) {
              const eJ = JJ * nJ + cJ;
              iJ(ZJ, eJ * SJ, FJ(WJ, eJ * hJ))
            }
        }
      },
      KJ = (JJ, ZJ) => {
        const cJ = JJ.allocationSize({
            format: ZJ,
            planeIndex: 0
          }),
          eJ = new ArrayBuffer(cJ);
        return JJ.copyTo(eJ, {
          format: ZJ,
          planeIndex: 0
        }), new VJ({
          data: eJ,
          format: ZJ,
          numberOfChannels: JJ.numberOfChannels,
          sampleRate: JJ.sampleRate,
          timestamp: JJ.timestamp,
          duration: JJ.duration
        })
      }
  },
  41573: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ,
      c: () => FJ,
      f: () => nJ,
      g: () => xJ
    });
    const eJ = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      sJ = /^WEBVTT(.|\n)*?\n{2}/,
      nJ = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class WJ {
      constructor(JJ) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = JJ
      }
      parse(JJ) {
        let ZJ;
        if (JJ = JJ.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), eJ.lastIndex = 0, !this.preambleText) {
          if (!sJ.test(JJ)) throw new Error("WebVTT preamble incorrect.");
          ZJ = eJ.exec(JJ);
          const cJ = JJ.slice(0, ZJ?.index ?? JJ.length).trimEnd();
          if (!cJ) throw new Error("No WebVTT preamble provided.");
          this.preambleText = cJ, ZJ && (JJ = JJ.slice(ZJ.index), eJ.lastIndex = 0)
        }
        for (; ZJ = eJ.exec(JJ);) {
          const cJ = JJ.slice(0, ZJ.index),
            sJ = ZJ[1],
            nJ = ZJ.index + ZJ[0].length,
            WJ = JJ.indexOf("\n", nJ) + 1,
            PJ = JJ.slice(nJ, WJ).trim();
          let FJ = JJ.indexOf("\n\n", nJ); - 1 === FJ && (FJ = JJ.length);
          const iJ = xJ(ZJ[2]),
            hJ = xJ(ZJ[3]) - iJ,
            SJ = JJ.slice(WJ, FJ).trim();
          JJ = JJ.slice(FJ).trimStart(), eJ.lastIndex = 0;
          const RJ = {
              timestamp: iJ / 1e3,
              duration: hJ / 1e3,
              text: SJ,
              identifier: sJ,
              settings: PJ,
              notes: cJ
            },
            CJ = {};
          this.preambleEmitted || (CJ.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(RJ, CJ)
        }
      }
    }
    const PJ = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      xJ = JJ => {
        const ZJ = PJ.exec(JJ);
        if (!ZJ) throw new Error("Expected match.");
        return 36e5 * Number(ZJ[1] || "0") + 6e4 * Number(ZJ[2]) + 1e3 * Number(ZJ[3]) + Number(ZJ[4])
      },
      FJ = JJ => {
        const ZJ = Math.floor(JJ / 36e5),
          cJ = Math.floor(JJ % 36e5 / 6e4),
          eJ = Math.floor(JJ % 6e4 / 1e3),
          sJ = JJ % 1e3;
        return ZJ.toString().padStart(2, "0") + ":" + cJ.toString().padStart(2, "0") + ":" + eJ.toString().padStart(2, "0") + "." + sJ.toString().padStart(3, "0")
      }
  },
  41580: (JJ, ZJ, cJ) => {
    var eJ;
    cJ.d(ZJ, {
      b: () => FJ,
      f: () => iJ,
      h: () => SJ,
      l: () => WJ
    });
    var sJ = cJ(41587),
      nJ = cJ(41520);
    "undefined" !== typeof(eJ || (eJ = cJ.t(sJ, 2))) && (eJ || (eJ = cJ.t(sJ, 2)));
    class WJ extends nJ.j {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(JJ) {
        !1 !== this._monotonicity && (this._monotonicity = JJ)
      }
      _dispatchWrite(JJ, ZJ) {
        this.onwrite?.(JJ, ZJ), this._emit("write", {
          start: JJ,
          end: ZJ
        })
      }
      slice(JJ) {
        if (!Number.isInteger(JJ) || JJ < 0) throw new TypeError("offset must be a non-negative integer.");
        return new hJ(this, JJ)
      }
    }
    const PJ = 65536,
      xJ = 2 ** 32;
    class FJ extends WJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !JJ || "object" !== typeof JJ) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== JJ.onFinalize && "function" !== typeof JJ.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = JJ, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(PJ, {
            maxByteLength: xJ
          })
        } catch {
          this._buffer = new ArrayBuffer(PJ), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(PJ);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(JJ) {
        let ZJ = this._buffer.byteLength;
        for (; ZJ < JJ;) ZJ *= 2;
        if (ZJ !== this._buffer.byteLength) {
          if (ZJ > xJ) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(ZJ);
          else {
            const JJ = new ArrayBuffer(ZJ),
              cJ = new Uint8Array(JJ);
            cJ.set(this._bytes, 0), this._buffer = JJ, this._bytes = cJ
          }
        }
      }
      _start() {}
      _write(JJ, ZJ) {
        this._ensureSize(ZJ + JJ.byteLength), this._bytes.set(JJ, ZJ), this._maxPos = Math.max(this._maxPos, ZJ + JJ.byteLength), this._dispatchWrite(ZJ, ZJ + JJ.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(JJ, ZJ) {
        return this._bytes.slice(JJ, ZJ)
      }
    }
    class iJ extends WJ {
      _start() {}
      _write(JJ, ZJ) {
        this._dispatchWrite(ZJ, ZJ + JJ.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class hJ extends WJ {
      constructor(JJ, ZJ) {
        super(), this._baseTarget = JJ, this._offset = ZJ
      }
      _start() {}
      _write(JJ, ZJ) {
        this._baseTarget._write(JJ, this._offset + ZJ), this._dispatchWrite(ZJ, ZJ + JJ.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(JJ) {
        super._setMonotonicity(JJ), this._baseTarget._setMonotonicity(JJ)
      }
    }
    class SJ {
      constructor(JJ, ZJ) {
        if (this.rootPath = JJ, this.getTarget = ZJ, "string" !== typeof JJ) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof ZJ) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  41564: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ
    });
    const eJ = "Mediabunny v1.61.3"
  },
  41576: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ
    });
    var eJ = cJ(41520);
    class sJ {
      constructor(JJ, ZJ) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, JJ._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = JJ, JJ._setMonotonicity(ZJ), JJ._writerAcquired = !0
      }
      start() {
        (0, eJ.L)(!this.started), this.target._start(), this.started = !0
      }
      write(JJ) {
        (0, eJ.L)(this.started && !this.finalized), this.maybeTrackWrites(JJ), this.target._write(JJ, this.pos), this.pos += JJ.byteLength
      }
      seek(JJ) {
        this.pos = JJ
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, eJ.L)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, eJ.L)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(JJ) {
        if (!this.trackedWrites) return;
        let ZJ = this.getPos();
        if (ZJ < this.trackedStart) {
          if (ZJ + JJ.byteLength <= this.trackedStart) return;
          JJ = JJ.subarray(this.trackedStart - ZJ), ZJ = 0
        }
        const cJ = ZJ + JJ.byteLength - this.trackedStart;
        let eJ = this.trackedWrites.byteLength;
        for (; eJ < cJ;) eJ *= 2;
        if (eJ !== this.trackedWrites.byteLength) {
          const JJ = new Uint8Array(eJ);
          JJ.set(this.trackedWrites, 0), this.trackedWrites = JJ
        }
        this.trackedWrites.set(JJ, ZJ - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, ZJ + JJ.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const JJ = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, JJ
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);