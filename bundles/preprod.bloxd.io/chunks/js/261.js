/*! For license information please see tjvbl.261.fedf08b6.chunk.js.LICENSE.txt */
export const id = 261;
export const ids = [261];
export const modules = {
  42886: (FF, cF, IF) => {
    function KF() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function sF(FF) {
      return FF instanceof Uint8Array && (!KF() || !Buffer.isBuffer(FF))
    }

    function AF(FF) {
      return FF instanceof ArrayBuffer
    }

    function uF(FF) {
      return !!KF() && Buffer.isBuffer(FF)
    }
    var iF = IF(42892).e,
      bF = IF(42896).e,
      oF = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    cF.c = function(FF) {
      if (!sF(FF) && !AF(FF) && !uF(FF)) throw new TypeError(oF);
      var cF = !1,
        IF = !1;
      sF(FF) ? cF = !0 : AF(FF) && (IF = !0, FF = new Uint8Array(FF));
      var KF, iF, rF, GF = new bF(FF),
        kF = GF.maxCompressedLength();
      if (cF ? (KF = new Uint8Array(kF), rF = GF.compressToBuffer(KF)) : IF ? (KF = new ArrayBuffer(kF), iF = new Uint8Array(KF), rF = GF.compressToBuffer(iF)) : (KF = Buffer.alloc(kF), rF = GF.compressToBuffer(KF)), !KF.slice) {
        var QF = new Uint8Array(Array.prototype.slice.call(KF, 0, rF));
        if (cF) return QF;
        if (IF) return QF.buffer;
        throw new Error("Not implemented")
      }
      return KF.slice(0, rF)
    }
  },
  42896: (FF, cF) => {
    var IF = new Array(15);

    function KF(FF, cF) {
      return 506832829 * FF >>> cF
    }

    function sF(FF, cF) {
      return FF[cF] + (FF[cF + 1] << 8) + (FF[cF + 2] << 16) + (FF[cF + 3] << 24)
    }

    function AF(FF, cF, IF) {
      return FF[cF] === FF[IF] && FF[cF + 1] === FF[IF + 1] && FF[cF + 2] === FF[IF + 2] && FF[cF + 3] === FF[IF + 3]
    }

    function uF(FF, cF, IF, KF, sF) {
      return IF <= 60 ? (KF[sF] = IF - 1 << 2, sF += 1) : IF < 256 ? (KF[sF] = 240, KF[sF + 1] = IF - 1, sF += 2) : (KF[sF] = 244, KF[sF + 1] = IF - 1 & 255, KF[sF + 2] = IF - 1 >>> 8, sF += 3),
        function(FF, cF, IF, KF, sF) {
          var AF;
          for (AF = 0; AF < sF; AF++) IF[KF + AF] = FF[cF + AF]
        }(FF, cF, KF, sF, IF), sF + IF
    }

    function iF(FF, cF, IF, KF) {
      return KF < 12 && IF < 2048 ? (FF[cF] = 1 + (KF - 4 << 2) + (IF >>> 8 << 5), FF[cF + 1] = 255 & IF, cF + 2) : (FF[cF] = 2 + (KF - 1 << 2), FF[cF + 1] = 255 & IF, FF[cF + 2] = IF >>> 8, cF + 3)
    }

    function bF(FF, cF, IF, KF) {
      for (; KF >= 68;) cF = iF(FF, cF, IF, 64), KF -= 64;
      return KF > 64 && (cF = iF(FF, cF, IF, 60), KF -= 60), iF(FF, cF, IF, KF)
    }

    function oF(FF, cF, iF, oF, rF) {
      for (var GF = 1; 1 << GF <= iF && GF <= 14;) GF += 1;
      var kF = 32 - (GF -= 1);
      "undefined" === typeof IF[GF] && (IF[GF] = new Uint16Array(1 << GF));
      var QF, YF = IF[GF];
      for (QF = 0; QF < YF.length; QF++) YF[QF] = 0;
      var zF, BF, JF, SF, VF, tF, RF, pF, fF, MF, eF = cF + iF,
        DF = cF,
        LF = cF,
        CF = !0;
      if (iF >= 15)
        for (zF = eF - 15, JF = KF(sF(FF, cF += 1), kF); CF;) {
          tF = 32, SF = cF;
          do {
            if (BF = JF, RF = tF >>> 5, tF += 1, SF = (cF = SF) + RF, cF > zF) {
              CF = !1;
              break
            }
            JF = KF(sF(FF, SF), kF), VF = DF + YF[BF], YF[BF] = cF - DF
          } while (!AF(FF, cF, VF));
          if (!CF) break;
          rF = uF(FF, LF, cF - LF, oF, rF);
          do {
            for (pF = cF, fF = 4; cF + fF < eF && FF[cF + fF] === FF[VF + fF];) fF += 1;
            if (cF += fF, rF = bF(oF, rF, pF - VF, fF), LF = cF, cF >= zF) {
              CF = !1;
              break
            }
            YF[KF(sF(FF, cF - 1), kF)] = cF - 1 - DF, VF = DF + YF[MF = KF(sF(FF, cF), kF)], YF[MF] = cF - DF
          } while (AF(FF, cF, VF));
          if (!CF) break;
          JF = KF(sF(FF, cF += 1), kF)
        }
      return LF < eF && (rF = uF(FF, LF, eF - LF, oF, rF)), rF
    }

    function rF(FF) {
      this.array = FF
    }
    rF.prototype.maxCompressedLength = function() {
      var FF = this.array.length;
      return 32 + FF + Math.floor(FF / 6)
    }, rF.prototype.compressToBuffer = function(FF) {
      var cF, IF = this.array,
        KF = IF.length,
        sF = 0,
        AF = 0;
      for (AF = function(FF, cF, IF) {
          do {
            cF[IF] = 127 & FF, (FF >>>= 7) > 0 && (cF[IF] += 128), IF += 1
          } while (FF > 0);
          return IF
        }(KF, FF, AF); sF < KF;) AF = oF(IF, sF, cF = Math.min(KF - sF, 65536), FF, AF), sF += cF;
      return AF
    }, cF.e = rF
  },
  42892: (FF, cF) => {
    var IF = [0, 255, 65535, 16777215, 4294967295];

    function KF(FF, cF, IF, KF, sF) {
      var AF;
      for (AF = 0; AF < sF; AF++) IF[KF + AF] = FF[cF + AF]
    }

    function sF(FF, cF, IF, KF) {
      var sF;
      for (sF = 0; sF < KF; sF++) FF[cF + sF] = FF[cF - IF + sF]
    }

    function AF(FF) {
      this.array = FF, this.pos = 0
    }
    AF.prototype.readUncompressedLength = function() {
      for (var FF, cF, IF = 0, KF = 0; KF < 32 && this.pos < this.array.length;) {
        if (FF = this.array[this.pos], this.pos += 1, (cF = 127 & FF) << KF >>> KF !== cF) return -1;
        if (IF |= cF << KF, FF < 128) return IF;
        KF += 7
      }
      return -1
    }, AF.prototype.uncompressToBuffer = function(FF) {
      for (var cF, AF, uF, iF, bF = this.array, oF = bF.length, rF = this.pos, GF = 0; rF < bF.length;)
        if (cF = bF[rF], rF += 1, 0 === (3 & cF)) {
          if ((AF = 1 + (cF >>> 2)) > 60) {
            if (rF + 3 >= oF) return !1;
            uF = AF - 60, AF = 1 + ((AF = bF[rF] + (bF[rF + 1] << 8) + (bF[rF + 2] << 16) + (bF[rF + 3] << 24)) & IF[uF]), rF += uF
          }
          if (rF + AF > oF) return !1;
          KF(bF, rF, FF, GF, AF), rF += AF, GF += AF
        } else {
          switch (3 & cF) {
            case 1:
              AF = 4 + (cF >>> 2 & 7), iF = bF[rF] + (cF >>> 5 << 8), rF += 1;
              break;
            case 2:
              if (rF + 1 >= oF) return !1;
              AF = 1 + (cF >>> 2), iF = bF[rF] + (bF[rF + 1] << 8), rF += 2;
              break;
            case 3:
              if (rF + 3 >= oF) return !1;
              AF = 1 + (cF >>> 2), iF = bF[rF] + (bF[rF + 1] << 8) + (bF[rF + 2] << 16) + (bF[rF + 3] << 24), rF += 4
          }
          if (0 === iF || iF > GF) return !1;
          sF(FF, GF, iF, AF), GF += AF
        } return !0
    }, cF.e = AF
  },
  38730: FF => {
    FF.exports = function(FF, cF, IF, KF) {
      var sF = self || window;
      try {
        try {
          var AF;
          try {
            AF = new sF.Blob([FF])
          } catch (oF) {
            (AF = new(sF.BlobBuilder || sF.WebKitBlobBuilder || sF.MozBlobBuilder || sF.MSBlobBuilder)).append(FF), AF = AF.getBlob()
          }
          var uF = sF.URL || sF.webkitURL,
            iF = uF.createObjectURL(AF),
            bF = new sF[cF](iF, IF);
          return uF.revokeObjectURL(iF), bF
        } catch (oF) {
          return new sF[cF]("data:application/javascript,".concat(encodeURIComponent(FF)), IF)
        }
      } catch (oF) {
        if (!KF) throw Error("Inline worker is not supported");
        return new sF[cF](KF, IF)
      }
    }
  },
  43037: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      i: () => sF,
      k: () => oF,
      l: () => QF,
      m: () => uF,
      p: () => YF
    });
    var KF = IF(43043);
    const sF = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      AF = [-1, 1, 2, 3, 4, 5, 6, 8],
      uF = FF => {
        if (!FF || FF.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const cF = new KF.d(FF),
          IF = iF(cF),
          {
            frequencyIndex: sF,
            sampleRate: uF
          } = bF(cF),
          oF = cF.readBits(4);
        let rF = null;
        oF >= 1 && oF <= 7 && (rF = AF[oF]);
        let GF = IF,
          kF = !1,
          QF = uF;
        if (5 === IF || 29 === IF) kF = 29 === IF, QF = bF(cF).sampleRate, GF = iF(cF), 22 === GF && cF.skipBits(4);
        else
          for (; cF.getBitsLeft() > 15;) {
            const FF = cF.pos;
            if (695 === cF.readBits(11)) {
              5 === iF(cF) && cF.readBits(1) && (QF = bF(cF).sampleRate, cF.getBitsLeft() > 11 && 1352 === cF.readBits(11) && (kF = !!cF.readBits(1)));
              break
            }
            cF.pos = FF + 1
          }
        return null !== rF && rF > 1 && (kF = !1), {
          objectType: IF,
          coreObjectType: GF,
          frequencyIndex: sF,
          channelConfiguration: oF,
          outputSampleRate: QF,
          outputNumberOfChannels: kF && 1 === rF ? 2 : rF
        }
      },
      iF = FF => {
        const cF = FF.readBits(5);
        return 31 === cF ? 32 + FF.readBits(6) : cF
      },
      bF = FF => {
        const cF = FF.readBits(4);
        return 15 === cF ? {
          frequencyIndex: cF,
          sampleRate: FF.readBits(24)
        } : {
          frequencyIndex: cF,
          sampleRate: cF < sF.length ? sF[cF] : null
        }
      },
      oF = FF => {
        const cF = 5 === FF.objectType || 29 === FF.objectType,
          IF = 29 === FF.objectType,
          sF = cF ? FF.outputSampleRate / 2 : FF.outputSampleRate,
          uF = IF ? 1 : FF.outputNumberOfChannels,
          iF = AF.indexOf(uF);
        if (-1 === iF) throw new TypeError(`Unsupported number of channels: ${FF.outputNumberOfChannels}`);
        let bF = 16;
        FF.objectType >= 32 && (bF += 6), 15 === kF(sF) && (bF += 24), cF && (bF += 9, 15 === kF(FF.outputSampleRate) && (bF += 24));
        const oF = Math.ceil(bF / 8),
          QF = new Uint8Array(oF),
          YF = new KF.d(QF);
        return rF(YF, FF.objectType), GF(YF, sF), YF.writeBits(4, iF), cF && (GF(YF, FF.outputSampleRate), rF(YF, 2)), YF.writeBits(3, 0), QF
      },
      rF = (FF, cF) => {
        cF < 32 ? FF.writeBits(5, cF) : (FF.writeBits(5, 31), FF.writeBits(6, cF - 32))
      },
      GF = (FF, cF) => {
        const IF = kF(cF);
        FF.writeBits(4, IF), 15 === IF && FF.writeBits(24, cF)
      },
      kF = FF => {
        const cF = sF.indexOf(FF);
        return -1 === cF ? 15 : cF
      },
      QF = FF => {
        const cF = new Uint8Array(7),
          IF = new KF.d(cF),
          {
            coreObjectType: sF,
            frequencyIndex: AF,
            channelConfiguration: uF
          } = FF,
          iF = sF - 1;
        return IF.writeBits(12, 4095), IF.writeBits(1, 0), IF.writeBits(2, 0), IF.writeBits(1, 1), IF.writeBits(2, iF), IF.writeBits(4, AF), IF.writeBits(1, 0), IF.writeBits(3, uF), IF.writeBits(1, 0), IF.writeBits(1, 0), IF.writeBits(1, 0), IF.writeBits(1, 0), IF.skipBits(13), IF.writeBits(11, 2047), IF.writeBits(2, 0), {
          header: cF,
          bitstream: IF
        }
      },
      YF = (FF, cF) => {
        FF.pos = 30, FF.writeBits(13, cF)
      }
  },
  43043: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    class KF {
      constructor(FF) {
        this.bytes = FF, this.pos = 0
      }
      seekToByte(FF) {
        this.pos = 8 * FF
      }
      readBit() {
        const FF = Math.floor(this.pos / 8),
          cF = this.bytes[FF] ?? 0,
          IF = 7 - (7 & this.pos),
          KF = (cF & 1 << IF) >> IF;
        return this.pos++, KF
      }
      readBits(FF) {
        if (1 === FF) return this.readBit();
        let cF = 0;
        for (let IF = 0; IF < FF; IF++) cF <<= 1, cF |= this.readBit();
        return cF
      }
      writeBits(FF, cF) {
        const IF = this.pos + FF;
        for (let KF = this.pos; KF < IF; KF++) {
          const FF = Math.floor(KF / 8);
          let sF = this.bytes[FF];
          const AF = 7 - (7 & KF);
          sF &= ~(1 << AF), sF |= (cF & 1 << IF - KF - 1) >> IF - KF - 1 << AF, this.bytes[FF] = sF
        }
        this.pos = IF
      }
      copyBits(FF, cF) {
        let IF = 0;
        for (; IF < FF - 7; IF += 8) this.writeBits(8, cF.readBits(8));
        const KF = FF - IF;
        KF > 0 && this.writeBits(KF, cF.readBits(KF))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const FF = this.pos / 8,
          cF = this.bytes[FF] ?? 0;
        return this.pos += 8, cF
      }
      skipBits(FF) {
        this.pos += FF
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const FF = new KF(this.bytes);
        return FF.pos = this.pos, FF
      }
    }
  },
  43060: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => vF,
      g: () => bF,
      j: () => Fc,
      k: () => EF,
      m: () => oF,
      q: () => mF,
      s: () => Yc,
      v: () => JF,
      y: () => SF,
      B: () => gF,
      D: () => RF,
      E: () => yF,
      F: () => wF,
      J: () => hF,
      H: () => VF,
      L: () => LF,
      N: () => YF,
      P: () => DF,
      R: () => OF,
      T: () => kF,
      U: () => QF,
      X: () => WF,
      $: () => Gc,
      ab: () => Ic,
      db: () => NF,
      hb: () => nF,
      ib: () => jF,
      mb: () => tF,
      pb: () => XF
    });
    var KF = IF(43052),
      sF = IF(43019),
      AF = IF(43064);
    const uF = [48e3, 44100, 32e3],
      iF = [24e3, 22050, 16e3];
    var bF, oF, rF = IF(43043),
      GF = IF(43073);
    ! function(FF) {
      FF[FF.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", FF[FF.SLICE_DPA = 2] = "SLICE_DPA", FF[FF.SLICE_DPB = 3] = "SLICE_DPB", FF[FF.SLICE_DPC = 4] = "SLICE_DPC", FF[FF.IDR = 5] = "IDR", FF[FF.SEI = 6] = "SEI", FF[FF.SPS = 7] = "SPS", FF[FF.PPS = 8] = "PPS", FF[FF.AUD = 9] = "AUD", FF[FF.SPS_EXT = 13] = "SPS_EXT"
    }(bF || (bF = {})),
    function(FF) {
      FF[FF.RASL_N = 8] = "RASL_N", FF[FF.RASL_R = 9] = "RASL_R", FF[FF.BLA_W_LP = 16] = "BLA_W_LP", FF[FF.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", FF[FF.VPS_NUT = 32] = "VPS_NUT", FF[FF.SPS_NUT = 33] = "SPS_NUT", FF[FF.PPS_NUT = 34] = "PPS_NUT", FF[FF.AUD_NUT = 35] = "AUD_NUT", FF[FF.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", FF[FF.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(oF || (oF = {}));
    const kF = function*(FF) {
        let cF = 0,
          IF = -1;
        for (; cF < FF.length - 2;) {
          const KF = FF.indexOf(0, cF);
          if (-1 === KF || KF >= FF.length - 2) break;
          cF = KF;
          let sF = 0;
          cF + 3 < FF.length && 0 === FF[cF + 1] && 0 === FF[cF + 2] && 1 === FF[cF + 3] ? sF = 4 : 0 === FF[cF + 1] && 1 === FF[cF + 2] && (sF = 3), 0 !== sF ? (-1 !== IF && cF > IF && (yield {
            offset: IF,
            length: cF - IF
          }), IF = cF + sF, cF = IF) : cF++
        } - 1 !== IF && IF < FF.length && (yield {
          offset: IF,
          length: FF.length - IF
        })
      },
      QF = function*(FF, cF) {
        let IF = 0;
        const KF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
        for (; IF + cF <= FF.length;) {
          let FF;
          1 === cF ? FF = KF.getUint8(IF) : 2 === cF ? FF = KF.getUint16(IF, !1) : 3 === cF ? FF = (0, sF.wb)(KF, IF, !1) : ((0, sF.O)(4 === cF), FF = KF.getUint32(IF, !1)), IF += cF, yield {
            offset: IF,
            length: FF
          }, IF += FF
        }
      },
      YF = FF => 31 & FF,
      zF = FF => {
        const cF = [],
          IF = FF.length;
        for (let KF = 0; KF < IF; KF++) KF + 2 < IF && 0 === FF[KF] && 0 === FF[KF + 1] && 3 === FF[KF + 2] ? (cF.push(0, 0), KF += 2) : cF.push(FF[KF]);
        return new Uint8Array(cF)
      },
      BF = new Uint8Array([0, 0, 0, 1]),
      JF = FF => {
        const cF = FF.reduce(((FF, cF) => FF + BF.byteLength + cF.byteLength), 0),
          IF = new Uint8Array(cF);
        let KF = 0;
        for (const sF of FF) IF.set(BF, KF), KF += BF.byteLength, IF.set(sF, KF), KF += sF.byteLength;
        return IF
      },
      SF = (FF, cF) => {
        const IF = FF.reduce(((FF, IF) => FF + cF + IF.byteLength), 0),
          KF = new Uint8Array(IF);
        let AF = 0;
        for (const uF of FF) {
          const FF = new DataView(KF.buffer, KF.byteOffset, KF.byteLength);
          switch (cF) {
            case 1:
              FF.setUint8(AF, uF.byteLength);
              break;
            case 2:
              FF.setUint16(AF, uF.byteLength, !1);
              break;
            case 3:
              (0, sF.dd)(FF, AF, uF.byteLength, !1);
              break;
            case 4:
              FF.setUint32(AF, uF.byteLength, !1)
          }
          AF += cF, KF.set(uF, AF), AF += uF.byteLength
        }
        return KF
      },
      VF = FF => {
        try {
          const cF = [],
            IF = [],
            KF = [];
          for (const sF of kF(FF)) {
            const AF = FF.subarray(sF.offset, sF.offset + sF.length),
              uF = YF(AF[0]);
            uF === bF.SPS ? cF.push(AF) : uF === bF.PPS ? IF.push(AF) : uF === bF.SPS_EXT && KF.push(AF)
          }
          if (0 === cF.length) return null;
          if (0 === IF.length) return null;
          const AF = cF[0],
            uF = fF(AF);
          (0, sF.O)(null !== uF);
          const iF = 100 === uF.profileIdc || 110 === uF.profileIdc || 122 === uF.profileIdc || 144 === uF.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: uF.profileIdc,
            profileCompatibility: uF.constraintFlags,
            avcLevelIndication: uF.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: cF,
            pictureParameterSets: IF,
            chromaFormat: iF ? uF.chromaFormatIdc : null,
            bitDepthLumaMinus8: iF ? uF.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: iF ? uF.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: iF ? KF : null
          }
        } catch (cF) {
          return AF.d._error("Error building AVC Decoder Configuration Record:", cF), null
        }
      },
      tF = FF => {
        const cF = [];
        cF.push(FF.configurationVersion), cF.push(FF.avcProfileIndication), cF.push(FF.profileCompatibility), cF.push(FF.avcLevelIndication), cF.push(252 | 3 & FF.lengthSizeMinusOne), cF.push(224 | 31 & FF.sequenceParameterSets.length);
        for (const IF of FF.sequenceParameterSets) {
          const FF = IF.byteLength;
          cF.push(FF >> 8), cF.push(255 & FF);
          for (let KF = 0; KF < FF; KF++) cF.push(IF[KF])
        }
        cF.push(FF.pictureParameterSets.length);
        for (const IF of FF.pictureParameterSets) {
          const FF = IF.byteLength;
          cF.push(FF >> 8), cF.push(255 & FF);
          for (let KF = 0; KF < FF; KF++) cF.push(IF[KF])
        }
        if ((100 === FF.avcProfileIndication || 110 === FF.avcProfileIndication || 122 === FF.avcProfileIndication || 144 === FF.avcProfileIndication) && null !== FF.chromaFormat) {
          (0, sF.O)(null !== FF.bitDepthLumaMinus8), (0, sF.O)(null !== FF.bitDepthChromaMinus8), (0, sF.O)(null !== FF.sequenceParameterSetExt), cF.push(252 | 3 & FF.chromaFormat), cF.push(248 | 7 & FF.bitDepthLumaMinus8), cF.push(248 | 7 & FF.bitDepthChromaMinus8), cF.push(FF.sequenceParameterSetExt.length);
          for (const IF of FF.sequenceParameterSetExt) {
            const FF = IF.byteLength;
            cF.push(FF >> 8), cF.push(255 & FF);
            for (let KF = 0; KF < FF; KF++) cF.push(IF[KF])
          }
        }
        return new Uint8Array(cF)
      },
      RF = FF => {
        try {
          const cF = (0, sF.rd)(FF);
          let IF = 0;
          const KF = cF.getUint8(IF++),
            AF = cF.getUint8(IF++),
            uF = cF.getUint8(IF++),
            iF = cF.getUint8(IF++),
            bF = 3 & cF.getUint8(IF++),
            oF = 31 & cF.getUint8(IF++),
            rF = [];
          for (let sF = 0; sF < oF; sF++) {
            const KF = cF.getUint16(IF, !1);
            IF += 2, rF.push(FF.subarray(IF, IF + KF)), IF += KF
          }
          const GF = cF.getUint8(IF++),
            kF = [];
          for (let sF = 0; sF < GF; sF++) {
            const KF = cF.getUint16(IF, !1);
            IF += 2, kF.push(FF.subarray(IF, IF + KF)), IF += KF
          }
          const QF = {
            configurationVersion: KF,
            avcProfileIndication: AF,
            profileCompatibility: uF,
            avcLevelIndication: iF,
            lengthSizeMinusOne: bF,
            sequenceParameterSets: rF,
            pictureParameterSets: kF,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === AF || 110 === AF || 122 === AF || 144 === AF) && IF + 4 <= FF.length) {
            const KF = 3 & cF.getUint8(IF++),
              sF = 7 & cF.getUint8(IF++),
              AF = 7 & cF.getUint8(IF++),
              uF = cF.getUint8(IF++);
            QF.chromaFormat = KF, QF.bitDepthLumaMinus8 = sF, QF.bitDepthChromaMinus8 = AF;
            const iF = [];
            for (let bF = 0; bF < uF; bF++) {
              const KF = cF.getUint16(IF, !1);
              IF += 2, iF.push(FF.subarray(IF, IF + KF)), IF += KF
            }
            QF.sequenceParameterSetExt = iF
          }
          return QF
        } catch (cF) {
          return AF.d._error("Error deserializing AVC Decoder Configuration Record:", cF), null
        }
      },
      pF = {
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
      fF = FF => {
        try {
          const cF = zF(FF),
            IF = new rF.d(cF);
          IF.skipBits(1), IF.skipBits(2);
          if (7 !== IF.readBits(5)) return null;
          const AF = IF.readAlignedByte(),
            uF = IF.readAlignedByte(),
            iF = IF.readAlignedByte();
          (0, sF.Hc)(IF);
          let bF = 1,
            oF = 0,
            GF = 0,
            kF = 0;
          if (100 === AF || 110 === AF || 122 === AF || 244 === AF || 44 === AF || 83 === AF || 86 === AF || 118 === AF || 128 === AF) {
            bF = (0, sF.Hc)(IF), 3 === bF && (kF = IF.readBits(1)), oF = (0, sF.Hc)(IF), GF = (0, sF.Hc)(IF), IF.skipBits(1);
            if (IF.readBits(1))
              for (let FF = 0; FF < (3 !== bF ? 8 : 12); FF++) {
                if (IF.readBits(1)) {
                  const cF = FF < 6 ? 16 : 64;
                  let KF = 8,
                    AF = 8;
                  for (let FF = 0; FF < cF; FF++) {
                    if (0 !== AF) {
                      AF = (KF + (0, sF.Kc)(IF) + 256) % 256
                    }
                    KF = 0 === AF ? KF : AF
                  }
                }
              }
          }(0, sF.Hc)(IF);
          const QF = (0, sF.Hc)(IF);
          if (0 === QF)(0, sF.Hc)(IF);
          else if (1 === QF) {
            IF.skipBits(1), (0, sF.Kc)(IF), (0, sF.Kc)(IF);
            const FF = (0, sF.Hc)(IF);
            for (let cF = 0; cF < FF; cF++)(0, sF.Kc)(IF)
          }(0, sF.Hc)(IF), IF.skipBits(1);
          const YF = (0, sF.Hc)(IF),
            BF = (0, sF.Hc)(IF),
            JF = 16 * (YF + 1),
            SF = 16 * (BF + 1);
          let VF = JF,
            tF = SF;
          const RF = IF.readBits(1);
          RF || IF.skipBits(1), IF.skipBits(1);
          if (IF.readBits(1)) {
            const FF = (0, sF.Hc)(IF),
              cF = (0, sF.Hc)(IF),
              KF = (0, sF.Hc)(IF),
              AF = (0, sF.Hc)(IF);
            let uF, iF;
            if (0 === (0 === kF ? bF : 0)) uF = 1, iF = 2 - RF;
            else {
              uF = 3 === bF ? 1 : 2, iF = (1 === bF ? 2 : 1) * (2 - RF)
            }
            VF -= uF * (FF + cF), tF -= iF * (KF + AF)
          }
          let fF = 2,
            eF = 2,
            DF = 2,
            LF = 0,
            CF = {
              num: 1,
              den: 1
            },
            xF = null,
            aF = null,
            qF = null,
            PF = null;
          const TF = IF.pos;
          if (IF.readBits(1)) {
            if (IF.readBits(1)) {
              const FF = IF.readBits(8);
              if (255 === FF) CF = {
                num: IF.readBits(16),
                den: IF.readBits(16)
              };
              else {
                const cF = pF[FF];
                cF && (CF = cF)
              }
            }
            IF.readBits(1) && IF.skipBits(1);
            if (IF.readBits(1)) {
              IF.skipBits(3), LF = IF.readBits(1);
              IF.readBits(1) && (fF = IF.readBits(8), eF = IF.readBits(8), DF = IF.readBits(8))
            }
            IF.readBits(1) && ((0, sF.Hc)(IF), (0, sF.Hc)(IF));
            IF.readBits(1) && (IF.skipBits(32), IF.skipBits(32), IF.skipBits(1));
            const FF = IF.readBits(1);
            FF && MF(IF);
            const cF = IF.readBits(1);
            cF && MF(IF), (FF || cF) && IF.skipBits(1), IF.skipBits(1), qF = IF.pos, PF = IF.readBits(1), PF && (IF.skipBits(1), (0, sF.Hc)(IF), (0, sF.Hc)(IF), (0, sF.Hc)(IF), (0, sF.Hc)(IF), xF = (0, sF.Hc)(IF), aF = (0, sF.Hc)(IF))
          }
          if (null === xF) {
            (0, sF.O)(null === aF);
            if (44 !== AF && 86 !== AF && 100 !== AF && 110 !== AF && 122 !== AF && 244 !== AF || !(16 & uF)) {
              const FF = YF + 1,
                cF = (2 - RF) * (BF + 1),
                IF = KF.e.find((FF => FF.level >= iF)) ?? (0, sF.nc)(KF.e),
                AF = Math.min(Math.floor(IF.maxDpbMbs / (FF * cF)), 16);
              xF = AF, aF = AF
            } else xF = 0, aF = 0
          }
          return (0, sF.O)(null !== aF), {
            emulationUnpreventedBytes: cF,
            profileIdc: AF,
            constraintFlags: uF,
            levelIdc: iF,
            frameMbsOnlyFlag: RF,
            chromaFormatIdc: bF,
            bitDepthLumaMinus8: oF,
            bitDepthChromaMinus8: GF,
            codedWidth: JF,
            codedHeight: SF,
            displayWidth: VF,
            displayHeight: tF,
            pixelAspectRatio: CF,
            colourPrimaries: fF,
            matrixCoefficients: DF,
            transferCharacteristics: eF,
            fullRangeFlag: LF,
            numReorderFrames: xF,
            maxDecFrameBuffering: aF,
            vuiParametersFlagBitOffset: TF,
            bitstreamRestrictionFlagBitOffset: qF,
            bitstreamRestrictionFlag: PF
          }
        } catch (cF) {
          return AF.d._error("Error parsing AVC SPS:", cF), null
        }
      },
      MF = FF => {
        const cF = (0, sF.Hc)(FF);
        FF.skipBits(4), FF.skipBits(4);
        for (let IF = 0; IF <= cF; IF++)(0, sF.Hc)(FF), (0, sF.Hc)(FF), FF.skipBits(1);
        FF.skipBits(5), FF.skipBits(5), FF.skipBits(5), FF.skipBits(5)
      },
      eF = (FF, cF) => {
        if (cF.description) {
          const IF = 3 & (0, sF.td)(cF.description)[21];
          return QF(FF, IF + 1)
        }
        return kF(FF)
      },
      DF = FF => FF >> 1 & 63,
      LF = FF => {
        try {
          const cF = [],
            IF = [],
            KF = [],
            uF = [];
          for (const sF of kF(FF)) {
            const AF = FF.subarray(sF.offset, sF.offset + sF.length),
              iF = DF(AF[0]);
            iF === oF.VPS_NUT ? cF.push(AF) : iF === oF.SPS_NUT ? IF.push(AF) : iF === oF.PPS_NUT ? KF.push(AF) : iF !== oF.PREFIX_SEI_NUT && iF !== oF.SUFFIX_SEI_NUT || uF.push(AF)
          }
          if (0 === IF.length || 0 === KF.length) return null;
          const iF = (FF => {
            try {
              const cF = new rF.d(zF(FF));
              cF.skipBits(16), cF.readBits(4);
              const IF = cF.readBits(3),
                KF = cF.readBits(1),
                {
                  general_profile_space: AF,
                  general_tier_flag: uF,
                  general_profile_idc: iF,
                  general_profile_compatibility_flags: bF,
                  general_constraint_indicator_flags: oF,
                  general_level_idc: GF
                } = CF(cF, IF);
              (0, sF.Hc)(cF);
              const kF = (0, sF.Hc)(cF);
              let QF = 0;
              3 === kF && (QF = cF.readBits(1));
              const YF = (0, sF.Hc)(cF),
                BF = (0, sF.Hc)(cF);
              let JF = YF,
                SF = BF;
              if (cF.readBits(1)) {
                const FF = (0, sF.Hc)(cF),
                  IF = (0, sF.Hc)(cF),
                  KF = (0, sF.Hc)(cF),
                  AF = (0, sF.Hc)(cF);
                let uF = 1,
                  iF = 1;
                const bF = 0 === QF ? kF : 0;
                1 === bF ? (uF = 2, iF = 2) : 2 === bF && (uF = 2, iF = 1), JF -= (FF + IF) * uF, SF -= (KF + AF) * iF
              }
              const VF = (0, sF.Hc)(cF),
                tF = (0, sF.Hc)(cF);
              (0, sF.Hc)(cF);
              const RF = cF.readBits(1);
              let pF = 0;
              for (let FF = RF ? 0 : IF; FF <= IF; FF++)(0, sF.Hc)(cF), pF = (0, sF.Hc)(cF), (0, sF.Hc)(cF);
              (0, sF.Hc)(cF), (0, sF.Hc)(cF), (0, sF.Hc)(cF), (0, sF.Hc)(cF), (0, sF.Hc)(cF), (0, sF.Hc)(cF), cF.readBits(1) && cF.readBits(1) && xF(cF), cF.skipBits(1), cF.skipBits(1), cF.readBits(1) && (cF.skipBits(4), cF.skipBits(4), (0, sF.Hc)(cF), (0, sF.Hc)(cF), cF.skipBits(1));
              const fF = (0, sF.Hc)(cF);
              if (aF(cF, fF), cF.readBits(1)) {
                const FF = (0, sF.Hc)(cF);
                for (let IF = 0; IF < FF; IF++)(0, sF.Hc)(cF), cF.skipBits(1)
              }
              cF.skipBits(1), cF.skipBits(1);
              let MF = 2,
                eF = 2,
                DF = 2,
                LF = 0,
                qF = 0,
                TF = {
                  num: 1,
                  den: 1
                };
              if (cF.readBits(1)) {
                const FF = PF(cF, IF);
                TF = FF.pixelAspectRatio, MF = FF.colourPrimaries, eF = FF.transferCharacteristics, DF = FF.matrixCoefficients, LF = FF.fullRangeFlag, qF = FF.minSpatialSegmentationIdc
              }
              return {
                displayWidth: JF,
                displayHeight: SF,
                pixelAspectRatio: TF,
                colourPrimaries: MF,
                transferCharacteristics: eF,
                matrixCoefficients: DF,
                fullRangeFlag: LF,
                maxDecFrameBuffering: pF + 1,
                spsMaxSubLayersMinus1: IF,
                spsTemporalIdNestingFlag: KF,
                generalProfileSpace: AF,
                generalTierFlag: uF,
                generalProfileIdc: iF,
                generalProfileCompatibilityFlags: bF,
                generalConstraintIndicatorFlags: oF,
                generalLevelIdc: GF,
                chromaFormatIdc: kF,
                bitDepthLumaMinus8: VF,
                bitDepthChromaMinus8: tF,
                minSpatialSegmentationIdc: qF
              }
            } catch (cF) {
              return AF.d._error("Error parsing HEVC SPS:", cF), null
            }
          })(IF[0]);
          if (!iF) return null;
          let bF = 0;
          if (KF.length > 0) {
            const FF = KF[0],
              cF = new rF.d(zF(FF));
            cF.skipBits(16), (0, sF.Hc)(cF), (0, sF.Hc)(cF), cF.skipBits(1), cF.skipBits(1), cF.skipBits(3), cF.skipBits(1), cF.skipBits(1), (0, sF.Hc)(cF), (0, sF.Hc)(cF), (0, sF.Kc)(cF), cF.skipBits(1), cF.skipBits(1), cF.readBits(1) && (0, sF.Hc)(cF), (0, sF.Kc)(cF), (0, sF.Kc)(cF), cF.skipBits(1), cF.skipBits(1), cF.skipBits(1), cF.skipBits(1);
            const IF = cF.readBits(1),
              AF = cF.readBits(1);
            bF = IF || AF ? IF && !AF ? 2 : !IF && AF ? 3 : 0 : 0
          }
          const GF = [...cF.length ? [{
            arrayCompleteness: 1,
            nalUnitType: oF.VPS_NUT,
            nalUnits: cF
          }] : [], ...IF.length ? [{
            arrayCompleteness: 1,
            nalUnitType: oF.SPS_NUT,
            nalUnits: IF
          }] : [], ...KF.length ? [{
            arrayCompleteness: 1,
            nalUnitType: oF.PPS_NUT,
            nalUnits: KF
          }] : [], ...uF.length ? [{
            arrayCompleteness: 1,
            nalUnitType: DF(uF[0][0]),
            nalUnits: uF
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: iF.generalProfileSpace,
            generalTierFlag: iF.generalTierFlag,
            generalProfileIdc: iF.generalProfileIdc,
            generalProfileCompatibilityFlags: iF.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: iF.generalConstraintIndicatorFlags,
            generalLevelIdc: iF.generalLevelIdc,
            minSpatialSegmentationIdc: iF.minSpatialSegmentationIdc,
            parallelismType: bF,
            chromaFormatIdc: iF.chromaFormatIdc,
            bitDepthLumaMinus8: iF.bitDepthLumaMinus8,
            bitDepthChromaMinus8: iF.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: iF.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: iF.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: GF
          }
        } catch (cF) {
          return AF.d._error("Error building HEVC Decoder Configuration Record:", cF), null
        }
      },
      CF = (FF, cF) => {
        const IF = FF.readBits(2),
          KF = FF.readBits(1),
          sF = FF.readBits(5);
        let AF = 0;
        for (let rF = 0; rF < 32; rF++) AF = AF << 1 | FF.readBits(1);
        const uF = new Uint8Array(6);
        for (let rF = 0; rF < 6; rF++) uF[rF] = FF.readBits(8);
        const iF = FF.readBits(8),
          bF = [],
          oF = [];
        for (let rF = 0; rF < cF; rF++) bF.push(FF.readBits(1)), oF.push(FF.readBits(1));
        if (cF > 0)
          for (let rF = cF; rF < 8; rF++) FF.skipBits(2);
        for (let rF = 0; rF < cF; rF++) bF[rF] && FF.skipBits(88), oF[rF] && FF.skipBits(8);
        return {
          general_profile_space: IF,
          general_tier_flag: KF,
          general_profile_idc: sF,
          general_profile_compatibility_flags: AF,
          general_constraint_indicator_flags: uF,
          general_level_idc: iF
        }
      },
      xF = FF => {
        for (let cF = 0; cF < 4; cF++)
          for (let IF = 0; IF < (3 === cF ? 2 : 6); IF++) {
            if (FF.readBits(1)) {
              const IF = Math.min(64, 1 << 4 + (cF << 1));
              cF > 1 && (0, sF.Kc)(FF);
              for (let cF = 0; cF < IF; cF++)(0, sF.Kc)(FF)
            } else(0, sF.Hc)(FF)
          }
      },
      aF = (FF, cF) => {
        const IF = [];
        for (let KF = 0; KF < cF; KF++) IF[KF] = qF(FF, KF, cF, IF)
      },
      qF = (FF, cF, IF, KF) => {
        let AF = 0,
          uF = 0,
          iF = 0;
        if (0 !== cF && (uF = FF.readBits(1)), uF) {
          if (cF === IF) {
            iF = cF - ((0, sF.Hc)(FF) + 1)
          } else iF = cF - 1;
          FF.readBits(1), (0, sF.Hc)(FF);
          const uF = KF[iF] ?? 0;
          for (let cF = 0; cF <= uF; cF++) {
            FF.readBits(1) || FF.readBits(1)
          }
          AF = KF[iF]
        } else {
          const cF = (0, sF.Hc)(FF),
            IF = (0, sF.Hc)(FF);
          for (let KF = 0; KF < cF; KF++)(0, sF.Hc)(FF), FF.readBits(1);
          for (let KF = 0; KF < IF; KF++)(0, sF.Hc)(FF), FF.readBits(1);
          AF = cF + IF
        }
        return AF
      },
      PF = (FF, cF) => {
        let IF = 2,
          KF = 2,
          AF = 2,
          uF = 0,
          iF = 0,
          bF = {
            num: 1,
            den: 1
          };
        if (FF.readBits(1)) {
          const cF = FF.readBits(8);
          if (255 === cF) bF = {
            num: FF.readBits(16),
            den: FF.readBits(16)
          };
          else {
            const FF = pF[cF];
            FF && (bF = FF)
          }
        }
        return FF.readBits(1) && FF.readBits(1), FF.readBits(1) && (FF.readBits(3), uF = FF.readBits(1), FF.readBits(1) && (IF = FF.readBits(8), KF = FF.readBits(8), AF = FF.readBits(8))), FF.readBits(1) && ((0, sF.Hc)(FF), (0, sF.Hc)(FF)), FF.readBits(1), FF.readBits(1), FF.readBits(1), FF.readBits(1) && ((0, sF.Hc)(FF), (0, sF.Hc)(FF), (0, sF.Hc)(FF), (0, sF.Hc)(FF)), FF.readBits(1) && (FF.readBits(32), FF.readBits(32), FF.readBits(1) && (0, sF.Hc)(FF), FF.readBits(1) && TF(FF, !0, cF)), FF.readBits(1) && (FF.readBits(1), FF.readBits(1), FF.readBits(1), iF = (0, sF.Hc)(FF), (0, sF.Hc)(FF), (0, sF.Hc)(FF), (0, sF.Hc)(FF), (0, sF.Hc)(FF)), {
          pixelAspectRatio: bF,
          colourPrimaries: IF,
          transferCharacteristics: KF,
          matrixCoefficients: AF,
          fullRangeFlag: uF,
          minSpatialSegmentationIdc: iF
        }
      },
      TF = (FF, cF, IF) => {
        let KF = !1,
          AF = !1,
          uF = !1;
        cF && (KF = 1 === FF.readBits(1), AF = 1 === FF.readBits(1), (KF || AF) && (uF = 1 === FF.readBits(1), uF && (FF.readBits(8), FF.readBits(5), FF.readBits(1), FF.readBits(5)), FF.readBits(4), FF.readBits(4), uF && FF.readBits(4), FF.readBits(5), FF.readBits(5), FF.readBits(5)));
        for (let iF = 0; iF <= IF; iF++) {
          let cF = !0;
          1 === FF.readBits(1) || (cF = 1 === FF.readBits(1));
          let IF = !1;
          cF ? (0, sF.Hc)(FF) : IF = 1 === FF.readBits(1);
          let iF = 1;
          if (!IF) {
            iF = (0, sF.Hc)(FF) + 1
          }
          KF && dF(FF, iF, uF), AF && dF(FF, iF, uF)
        }
      },
      dF = (FF, cF, IF) => {
        for (let KF = 0; KF < cF; KF++)(0, sF.Hc)(FF), (0, sF.Hc)(FF), IF && ((0, sF.Hc)(FF), (0, sF.Hc)(FF)), FF.readBits(1)
      },
      XF = FF => {
        const cF = [];
        cF.push(FF.configurationVersion), cF.push((3 & FF.generalProfileSpace) << 6 | (1 & FF.generalTierFlag) << 5 | 31 & FF.generalProfileIdc), cF.push(FF.generalProfileCompatibilityFlags >>> 24 & 255), cF.push(FF.generalProfileCompatibilityFlags >>> 16 & 255), cF.push(FF.generalProfileCompatibilityFlags >>> 8 & 255), cF.push(255 & FF.generalProfileCompatibilityFlags), cF.push(...FF.generalConstraintIndicatorFlags), cF.push(255 & FF.generalLevelIdc), cF.push(240 | FF.minSpatialSegmentationIdc >> 8 & 15), cF.push(255 & FF.minSpatialSegmentationIdc), cF.push(252 | 3 & FF.parallelismType), cF.push(252 | 3 & FF.chromaFormatIdc), cF.push(248 | 7 & FF.bitDepthLumaMinus8), cF.push(248 | 7 & FF.bitDepthChromaMinus8), cF.push(FF.avgFrameRate >> 8 & 255), cF.push(255 & FF.avgFrameRate), cF.push((3 & FF.constantFrameRate) << 6 | (7 & FF.numTemporalLayers) << 3 | (1 & FF.temporalIdNested) << 2 | 3 & FF.lengthSizeMinusOne), cF.push(255 & FF.arrays.length);
        for (const IF of FF.arrays) {
          cF.push((1 & IF.arrayCompleteness) << 7 | 63 & IF.nalUnitType), cF.push(IF.nalUnits.length >> 8 & 255), cF.push(255 & IF.nalUnits.length);
          for (const FF of IF.nalUnits) {
            cF.push(FF.length >> 8 & 255), cF.push(255 & FF.length);
            for (let IF = 0; IF < FF.length; IF++) cF.push(FF[IF])
          }
        }
        return new Uint8Array(cF)
      },
      yF = FF => {
        try {
          const cF = (0, sF.rd)(FF);
          let IF = 0;
          const KF = cF.getUint8(IF++),
            AF = cF.getUint8(IF++),
            uF = AF >> 6 & 3,
            iF = AF >> 5 & 1,
            bF = 31 & AF,
            oF = cF.getUint32(IF, !1);
          IF += 4;
          const rF = FF.subarray(IF, IF + 6);
          IF += 6;
          const GF = cF.getUint8(IF++),
            kF = (15 & cF.getUint8(IF++)) << 8 | cF.getUint8(IF++),
            QF = 3 & cF.getUint8(IF++),
            YF = 3 & cF.getUint8(IF++),
            zF = 7 & cF.getUint8(IF++),
            BF = 7 & cF.getUint8(IF++),
            JF = cF.getUint16(IF, !1);
          IF += 2;
          const SF = cF.getUint8(IF++),
            VF = SF >> 6 & 3,
            tF = SF >> 3 & 7,
            RF = SF >> 2 & 1,
            pF = 3 & SF,
            fF = cF.getUint8(IF++),
            MF = [];
          for (let sF = 0; sF < fF; sF++) {
            const KF = cF.getUint8(IF++),
              sF = KF >> 7 & 1,
              AF = 63 & KF,
              uF = cF.getUint16(IF, !1);
            IF += 2;
            const iF = [];
            for (let bF = 0; bF < uF; bF++) {
              const KF = cF.getUint16(IF, !1);
              IF += 2, iF.push(FF.subarray(IF, IF + KF)), IF += KF
            }
            MF.push({
              arrayCompleteness: sF,
              nalUnitType: AF,
              nalUnits: iF
            })
          }
          return {
            configurationVersion: KF,
            generalProfileSpace: uF,
            generalTierFlag: iF,
            generalProfileIdc: bF,
            generalProfileCompatibilityFlags: oF,
            generalConstraintIndicatorFlags: rF,
            generalLevelIdc: GF,
            minSpatialSegmentationIdc: kF,
            parallelismType: QF,
            chromaFormatIdc: YF,
            bitDepthLumaMinus8: zF,
            bitDepthChromaMinus8: BF,
            avgFrameRate: JF,
            constantFrameRate: VF,
            numTemporalLayers: tF,
            temporalIdNested: RF,
            lengthSizeMinusOne: pF,
            arrays: MF
          }
        } catch (cF) {
          return AF.d._error("Error deserializing HEVC Decoder Configuration Record:", cF), null
        }
      };
    var lF;
    ! function(FF) {
      FF[FF.audAllowed = 0] = "audAllowed", FF[FF.beforeFirstVcl = 1] = "beforeFirstVcl", FF[FF.afterFirstVcl = 2] = "afterFirstVcl", FF[FF.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", FF[FF.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(lF || (lF = {}));
    const HF = {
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
      OF = FF => {
        const cF = new rF.d(FF);
        if (2 !== cF.readBits(2)) return null;
        const IF = cF.readBits(1),
          AF = (cF.readBits(1) << 1) + IF;
        3 === AF && cF.skipBits(1);
        if (1 === cF.readBits(1)) return null;
        if (0 !== cF.readBits(1)) return null;
        cF.skipBits(2);
        if (4817730 !== cF.readBits(24)) return null;
        let uF = 8;
        if (AF >= 2) {
          uF = cF.readBits(1) ? 12 : 10
        }
        const iF = cF.readBits(3);
        let bF = 0,
          oF = 0;
        if (7 !== iF) {
          if (oF = cF.readBits(1), 1 === AF || 3 === AF) {
            const FF = cF.readBits(1),
              IF = cF.readBits(1);
            bF = FF || IF ? FF && !IF ? 2 : 1 : 3, cF.skipBits(1)
          } else bF = 1
        } else bF = 3, oF = 1;
        const GF = (cF.readBits(16) + 1) * (cF.readBits(16) + 1);
        let kF = (0, sF.nc)(KF.y).level;
        for (const sF of KF.y)
          if (GF <= sF.maxPictureSize) {
            kF = sF.level;
            break
          } const QF = HF[iF];
        return {
          profile: AF,
          level: kF,
          bitDepth: uF,
          chromaSubsampling: bF,
          videoFullRangeFlag: oF,
          colourPrimaries: QF?.colourPrimaries ?? 2,
          transferCharacteristics: QF?.transferCharacteristics ?? 2,
          matrixCoefficients: QF?.matrixCoefficients ?? 2
        }
      },
      UF = function*(FF) {
        const cF = new rF.d(FF),
          IF = () => {
            let FF = 0;
            for (let IF = 0; IF < 8; IF++) {
              const KF = cF.readAlignedByte();
              if (FF += (127 & KF) * 2 ** (7 * IF), !(128 & KF)) break;
              if (7 === IF && 128 & KF) return null
            }
            return FF > 2 ** 32 - 1 ? null : FF
          };
        for (; cF.getBitsLeft() >= 8;) {
          cF.skipBits(1);
          const KF = cF.readBits(4),
            AF = cF.readBits(1),
            uF = cF.readBits(1);
          let iF;
          if (cF.skipBits(1), AF && cF.skipBits(8), uF) {
            const FF = IF();
            if (null === FF) return;
            iF = FF
          } else iF = Math.floor(cF.getBitsLeft() / 8);
          (0, sF.O)(cF.pos % 8 === 0), yield {
            type: KF,
            data: FF.subarray(cF.pos / 8, cF.pos / 8 + iF)
          }, cF.skipBits(8 * iF)
        }
      },
      hF = FF => {
        for (const {
            type: cF,
            data: IF
          }
          of UF(FF)) {
          if (1 !== cF) continue;
          const FF = new rF.d(IF),
            KF = FF.readBits(3),
            sF = (FF.readBits(1), FF.readBits(1));
          let AF = 0,
            uF = 0,
            iF = 0;
          if (sF) AF = FF.readBits(5);
          else {
            let cF = 0;
            if (FF.readBits(1)) {
              FF.skipBits(32), FF.skipBits(32);
              if (FF.readBits(1)) {
                let cF = 0;
                for (; cF < 32 && !FF.readBits(1);) cF++;
                cF < 32 && FF.skipBits(cF)
              }
              cF = FF.readBits(1), cF && (iF = FF.readBits(5), FF.skipBits(32), FF.skipBits(5), FF.skipBits(5))
            }
            const IF = FF.readBits(1),
              KF = FF.readBits(5);
            for (let sF = 0; sF <= KF; sF++) {
              FF.skipBits(12);
              const KF = FF.readBits(5);
              if (0 === sF && (AF = KF), KF > 7) {
                const cF = FF.readBits(1);
                0 === sF && (uF = cF)
              }
              if (cF) {
                if (FF.readBits(1)) {
                  const cF = iF + 1;
                  FF.skipBits(cF), FF.skipBits(cF), FF.skipBits(1)
                }
              }
              if (IF) {
                FF.readBits(1) && FF.skipBits(4)
              }
            }
          }
          const bF = FF.readBits(4),
            oF = FF.readBits(4),
            GF = bF + 1;
          FF.skipBits(GF);
          const kF = oF + 1;
          FF.skipBits(kF);
          let QF = 0;
          if (QF = sF ? 0 : FF.readBits(1), QF && (FF.skipBits(4), FF.skipBits(3)), FF.skipBits(1), FF.skipBits(1), FF.skipBits(1), !sF) {
            FF.skipBits(1), FF.skipBits(1), FF.skipBits(1), FF.skipBits(1);
            const cF = FF.readBits(1);
            cF && (FF.skipBits(1), FF.skipBits(1));
            let IF = 0;
            if (IF = FF.readBits(1) ? 2 : FF.readBits(1), IF > 0) {
              FF.readBits(1) || FF.skipBits(1)
            }
            cF && FF.skipBits(3)
          }
          FF.skipBits(1), FF.skipBits(1), FF.skipBits(1);
          const YF = FF.readBits(1);
          let zF = 8;
          if (2 === KF && YF) {
            zF = FF.readBits(1) ? 12 : 10
          } else KF <= 2 && (zF = YF ? 10 : 8);
          let BF = 0;
          1 !== KF && (BF = FF.readBits(1));
          let JF = 2,
            SF = 2,
            VF = 2;
          FF.readBits(1) && (JF = FF.readBits(8), SF = FF.readBits(8), VF = FF.readBits(8));
          let tF = 0,
            RF = 1,
            pF = 1,
            fF = 0;
          return BF ? tF = FF.readBits(1) : 1 === JF && 13 === SF && 0 === VF ? (tF = 1, RF = 0, pF = 0) : (tF = FF.readBits(1), 0 === KF ? (RF = 1, pF = 1) : 1 === KF ? (RF = 0, pF = 0) : 12 === zF ? (RF = FF.readBits(1), pF = RF ? FF.readBits(1) : 0) : (RF = 1, pF = 0), RF && pF && (fF = FF.readBits(2))), {
            profile: KF,
            level: AF,
            tier: uF,
            bitDepth: zF,
            monochrome: BF,
            chromaSubsamplingX: RF,
            chromaSubsamplingY: pF,
            chromaSamplePosition: fF,
            videoFullRangeFlag: tF,
            colourPrimaries: JF,
            transferCharacteristics: SF,
            matrixCoefficients: VF
          }
        }
        return null
      },
      mF = FF => 2 !== FF.colourPrimaries || 2 !== FF.transferCharacteristics || 2 !== FF.matrixCoefficients,
      nF = FF => {
        const cF = (0, sF.rd)(FF),
          IF = cF.getUint8(9),
          KF = cF.getUint16(10, !0),
          AF = cF.getUint32(12, !0),
          uF = cF.getInt16(16, !0),
          iF = cF.getUint8(18);
        let bF = null;
        return iF && (bF = FF.subarray(19, 21 + IF)), {
          outputChannelCount: IF,
          preSkip: KF,
          inputSampleRate: AF,
          outputGain: uF,
          channelMappingFamily: iF,
          channelMappingTable: bF
        }
      },
      ZF = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      jF = FF => {
        const cF = FF[0] >> 3,
          IF = 3 & FF[0];
        let KF;
        return KF = 0 === IF ? 1 : 1 === IF || 2 === IF ? 2 : 63 & FF[1], {
          durationInSamples: ZF[cF] * KF
        }
      },
      NF = FF => {
        if (FF.length < 7) throw new Error("Setup header is too short.");
        if (5 !== FF[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...FF.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const cF = FF.length,
          IF = new Uint8Array(cF);
        for (let rF = 0; rF < cF; rF++) IF[rF] = FF[cF - 1 - rF];
        const KF = new rF.d(IF);
        let sF = 0;
        for (; KF.getBitsLeft() > 97;)
          if (1 === KF.readBits(1)) {
            sF = KF.pos;
            break
          } if (0 === sF) throw new Error("Invalid Setup header: framing bit not found.");
        let AF = 0,
          uF = !1,
          iF = 0;
        for (; KF.getBitsLeft() >= 97;) {
          const FF = KF.pos,
            cF = KF.readBits(8),
            IF = KF.readBits(16),
            sF = KF.readBits(16);
          if (cF > 63 || 0 !== IF || 0 !== sF) {
            KF.pos = FF;
            break
          }
          if (KF.skipBits(1), AF++, AF > 64) break;
          KF.clone().readBits(6) + 1 === AF && (uF = !0, iF = AF)
        }
        if (!uF) throw new Error("Invalid Setup header: mode header not found.");
        if (iF > 63) throw new Error(`Unsupported mode count: ${iF}.`);
        const bF = iF;
        KF.pos = 0, KF.skipBits(sF);
        const oF = Array(bF).fill(0);
        for (let rF = bF - 1; rF >= 0; rF--) KF.skipBits(40), oF[rF] = KF.readBits(1);
        return {
          modeBlockflags: oF
        }
      },
      wF = (FF, cF, IF) => {
        switch (FF) {
          case "avc":
            for (const FF of ((FF, cF) => {
                if (cF.description) {
                  const IF = 3 & (0, sF.td)(cF.description)[4];
                  return QF(FF, IF + 1)
                }
                return kF(FF)
              })(IF, cF)) {
              const cF = IF[FF.offset],
                KF = YF(cF);
              if (KF >= bF.NON_IDR_SLICE && KF <= bF.SLICE_DPC) return "delta";
              if (KF === bF.IDR) return "key";
              if (KF === bF.SEI && !(0, sF.Ib)()) {
                const cF = IF.subarray(FF.offset, FF.offset + FF.length),
                  KF = zF(cF);
                let AF = 1;
                do {
                  let FF = 0;
                  for (;;) {
                    const cF = KF[AF++];
                    if (void 0 === cF) break;
                    if (FF += cF, cF < 255) break
                  }
                  let cF = 0;
                  for (;;) {
                    const FF = KF[AF++];
                    if (void 0 === FF) break;
                    if (cF += FF, FF < 255) break
                  }
                  if (FF === 6) {
                    const FF = new rF.d(KF);
                    FF.pos = 8 * AF;
                    const cF = (0, sF.Hc)(FF),
                      IF = FF.readBits(1);
                    if (0 === cF && 1 === IF) return "key"
                  }
                  AF += cF
                } while (AF < KF.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const FF of eF(IF, cF)) {
              const cF = DF(IF[FF.offset]);
              if (cF < oF.BLA_W_LP) return "delta";
              if (cF <= oF.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & IF[0]) ? "key" : "delta";
          case "vp9": {
            const FF = new rF.d(IF);
            if (2 !== FF.readBits(2)) return null;
            const cF = FF.readBits(1);
            3 === (FF.readBits(1) << 1) + cF && FF.skipBits(1);
            if (FF.readBits(1)) return null;
            return 0 === FF.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let FF = !1;
            for (const {
                type: cF,
                data: KF
              }
              of UF(IF))
              if (1 === cF) {
                const cF = new rF.d(KF);
                cF.skipBits(4), FF = !!cF.readBits(1)
              } else if (3 === cF || 6 === cF || 7 === cF) {
              if (FF) return "key";
              const cF = new rF.d(KF);
              if (cF.readBits(1)) return null;
              return 0 === cF.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, sF.M)(FF), (0, sF.O)(!1)
        }
      };
    var EF;
    ! function(FF) {
      FF[FF.STREAMINFO = 0] = "STREAMINFO", FF[FF.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", FF[FF.PICTURE = 6] = "PICTURE"
    }(EF || (EF = {}));
    const gF = (FF, cF, IF) => {
        const KF = [FF],
          AF = sF.md.encode(GF.b);
        let uF = new Uint8Array(4 + AF.length),
          iF = new DataView(uF.buffer);
        iF.setUint32(0, AF.length, !0), uF.set(AF, 4), KF.push(uF);
        const bF = [],
          oF = (FF, cF) => {
            const IF = `${FF}=${cF}`,
              AF = sF.md.encode(IF);
            uF = new Uint8Array(4 + AF.length), iF = new DataView(uF.buffer), iF.setUint32(0, AF.length, !0), uF.set(AF, 4), KF.push(uF), bF.push(FF)
          };
        for (const {
            key: GF,
            value: zF
          }
          of(0, sF.kc)(cF)) switch (GF) {
          case "title":
            oF("TITLE", zF);
            break;
          case "description":
            oF("DESCRIPTION", zF);
            break;
          case "artist":
            oF("ARTIST", zF);
            break;
          case "album":
            oF("ALBUM", zF);
            break;
          case "albumArtist":
            oF("ALBUMARTIST", zF);
            break;
          case "genre":
            oF("GENRE", zF);
            break;
          case "date":
            oF("DATE", zF.toISOString().slice(0, 10));
            break;
          case "comment":
            oF("COMMENT", zF);
            break;
          case "lyrics":
            oF("LYRICS", zF);
            break;
          case "trackNumber":
            oF("TRACKNUMBER", zF.toString());
            break;
          case "tracksTotal":
            oF("TRACKTOTAL", zF.toString());
            break;
          case "discNumber":
            oF("DISCNUMBER", zF.toString());
            break;
          case "discsTotal":
            oF("DISCTOTAL", zF.toString());
            break;
          case "beatsPerMinute":
            oF("BPM", zF.toString());
            break;
          case "images":
            if (!IF) break;
            for (const FF of zF) {
              const cF = "coverFront" === FF.kind ? 3 : "coverBack" === FF.kind ? 4 : 0,
                IF = new Uint8Array(FF.mimeType.length);
              for (let sF = 0; sF < FF.mimeType.length; sF++) IF[sF] = FF.mimeType.charCodeAt(sF);
              const KF = sF.md.encode(FF.description ?? ""),
                AF = new Uint8Array(8 + IF.length + 4 + KF.length + 16 + 4 + FF.data.length),
                uF = (0, sF.rd)(AF);
              uF.setUint32(0, cF, !1), uF.setUint32(4, IF.length, !1), AF.set(IF, 8), uF.setUint32(8 + IF.length, KF.length, !1), AF.set(KF, 12 + IF.length), uF.setUint32(28 + IF.length + KF.length, FF.data.length, !1), AF.set(FF.data, 32 + IF.length + KF.length);
              oF("METADATA_BLOCK_PICTURE", (0, sF.U)(AF))
            }
            break;
          case "raw":
            break;
          default:
            (0, sF.M)(GF)
        }
        if (cF.raw)
          for (const sF in cF.raw) {
            const FF = cF.raw[sF] ?? cF.raw[sF.toLowerCase()];
            if ("vendor" !== sF && null != FF && !bF.includes(sF))
              if ("string" === typeof FF) oF(sF, FF);
              else if (Array.isArray(FF)) {
              if (FF.every((FF => "string" === typeof FF)))
                for (const cF of FF) oF(sF, cF)
            }
          }
        const rF = new Uint8Array(4);
        (0, sF.rd)(rF).setUint32(0, bF.length, !0), KF.splice(2, 0, rF);
        const kF = KF.reduce(((FF, cF) => FF + cF.length), 0),
          QF = new Uint8Array(kF);
        let YF = 0;
        for (const sF of KF) QF.set(sF, YF), YF += sF.length;
        return QF
      },
      WF = FF => {
        if (FF.length < 7) return null;
        if (11 !== FF[0] || 119 !== FF[1]) return null;
        const cF = new rF.d(FF);
        cF.skipBits(16), cF.skipBits(16);
        const IF = cF.readBits(2);
        if (3 === IF) return null;
        const KF = cF.readBits(6),
          sF = cF.readBits(5);
        if (sF > 8) return null;
        const AF = cF.readBits(3),
          uF = cF.readBits(3);
        0 !== (1 & uF) && 1 !== uF && cF.skipBits(2), 0 !== (4 & uF) && cF.skipBits(2), 2 === uF && cF.skipBits(2);
        return {
          fscod: IF,
          bsid: sF,
          bsmod: AF,
          acmod: uF,
          lfeon: cF.readBits(1),
          bitRateCode: Math.floor(KF / 2)
        }
      },
      vF = new Uint8Array([5, 4, 65, 67, 45, 51]),
      Fc = new Uint8Array([5, 4, 69, 65, 67, 51]),
      cc = [1, 2, 3, 6],
      Ic = FF => {
        if (FF.length < 6) return null;
        if (11 !== FF[0] || 119 !== FF[1]) return null;
        const cF = new rF.d(FF);
        cF.skipBits(16);
        const IF = cF.readBits(2);
        if (cF.skipBits(3), 0 !== IF && 2 !== IF) return null;
        const KF = cF.readBits(11),
          sF = cF.readBits(2);
        let AF, bF = 0;
        3 === sF ? (bF = cF.readBits(2), AF = 3) : AF = cF.readBits(2);
        const oF = cF.readBits(3),
          GF = cF.readBits(1),
          kF = cF.readBits(5);
        if (kF < 11 || kF > 16) return null;
        const QF = cc[AF];
        let YF;
        YF = sF < 3 ? uF[sF] / 1e3 : iF[bF] / 1e3;
        return {
          dataRate: Math.round((KF + 1) * YF / (16 * QF)),
          substreams: [{
            fscod: sF,
            fscod2: bF,
            bsid: kF,
            bsmod: 0,
            acmod: oF,
            lfeon: GF,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      Kc = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      sc = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      Ac = [16, 16, 20, 20, 0, 24, 24, 0],
      uc = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      ic = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      bc = [32e3, 44100, 48e3, 0],
      oc = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      rc = [512, 1024, 2048, 4096],
      Gc = FF => {
        const cF = kc(FF),
          IF = (0, sF.rd)(FF);
        let KF = cF ? 4 * Math.ceil(cF.frameSize / 4) : 0,
          AF = null;
        for (; KF + 4 <= FF.length && 1683496997 === IF.getUint32(KF);) {
          const cF = Qc(FF.subarray(KF));
          if (!cF) break;
          AF ??= cF, KF += cF.frameSize
        }
        if (cF) return {
          frameSize: AF ? KF : cF.frameSize,
          sampleRate: cF.sampleRate,
          numberOfChannels: cF.numberOfChannels,
          sampleCount: cF.sampleCount,
          channelLayout: cF.channelLayout,
          pcmResolution: cF.pcmResolution,
          bitRate: cF.bitRate,
          core: cF,
          hasExtensions: null !== AF
        };
        if (!AF?.asset) return null;
        const {
          asset: uF
        } = AF;
        return {
          frameSize: KF,
          sampleRate: uF.sampleRate,
          numberOfChannels: uF.numberOfChannels,
          sampleCount: uF.sampleCount,
          channelLayout: uF.channelLayout,
          pcmResolution: uF.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      kc = FF => {
        if (FF.length < 18) return null;
        if (127 !== FF[0] || 254 !== FF[1] || 128 !== FF[2] || 1 !== FF[3]) return null;
        const cF = new rF.d(FF);
        if (cF.skipBits(32), cF.skipBits(1), 31 !== cF.readBits(5)) return null;
        const IF = cF.readBits(1),
          KF = cF.readBits(7) + 1;
        if (KF % 8 !== 0) return null;
        const sF = cF.readBits(14) + 1;
        if (sF < 96) return null;
        const AF = cF.readBits(6);
        if (AF >= uc.length) return null;
        const uF = Kc[cF.readBits(4)];
        if (0 === uF) return null;
        const iF = sc[cF.readBits(5)];
        if (0 !== cF.readBits(1)) return null;
        cF.skipBits(4), cF.skipBits(5);
        const bF = cF.readBits(2);
        if (3 === bF) return null;
        cF.skipBits(1), IF && cF.skipBits(16), cF.skipBits(7);
        const oF = Ac[cF.readBits(3)];
        if (0 === oF) return null;
        const GF = 0 !== bF;
        return {
          frameSize: sF,
          sampleRate: uF,
          numberOfChannels: uc[AF] + (GF ? 1 : 0),
          sampleCount: 32 * KF,
          channelLayout: ic[AF] | (GF ? 8 : 0),
          amode: AF,
          lfePresent: GF,
          bitRate: iF,
          pcmResolution: oF
        }
      },
      Qc = FF => {
        if (FF.length < 10) return null;
        if (100 !== FF[0] || 88 !== FF[1] || 32 !== FF[2] || 37 !== FF[3]) return null;
        const cF = new rF.d(FF);
        cF.skipBits(32), cF.skipBits(8);
        const IF = cF.readBits(2),
          KF = cF.readBits(1),
          AF = 8 + 4 * KF,
          uF = 16 + 4 * KF;
        cF.skipBits(AF);
        const iF = cF.readBits(uF) + 1,
          bF = {
            frameSize: iF,
            asset: null
          };
        if (!cF.readBits(1)) return bF;
        const oF = bc[cF.readBits(2)],
          GF = 512 * (cF.readBits(3) + 1);
        cF.readBits(1) && cF.skipBits(36);
        const kF = cF.readBits(3) + 1,
          QF = cF.readBits(3) + 1,
          YF = [];
        for (let sF = 0; sF < kF; sF++) YF.push(cF.readBits(IF + 1));
        for (const rF of YF) cF.skipBits(8 * (0, sF.Ec)(rF));
        if (cF.readBits(1)) {
          cF.skipBits(2);
          const FF = cF.readBits(2) + 1 << 2,
            IF = cF.readBits(2) + 1;
          cF.skipBits(IF * FF)
        }
        for (let sF = 0; sF < QF; sF++) cF.skipBits(uF);
        cF.skipBits(9), cF.skipBits(3), cF.readBits(1) && cF.skipBits(4), cF.readBits(1) && cF.skipBits(24), cF.readBits(1) && cF.skipBits(8 * (cF.readBits(10) + 1));
        const zF = cF.readBits(5) + 1,
          BF = oc[cF.readBits(4)],
          JF = cF.readBits(8) + 1;
        let SF = 0;
        if (cF.readBits(1) && (JF > 2 && cF.skipBits(1), JF > 6 && cF.skipBits(1), cF.readBits(1))) {
          const FF = cF.readBits(2) + 1 << 2;
          SF = cF.readBits(FF)
        }
        return 0 === oF || cF.getBitsLeft() < 0 ? bF : {
          frameSize: iF,
          asset: {
            sampleRate: BF,
            numberOfChannels: JF,
            sampleCount: Math.round(GF * BF / oF),
            channelLayout: SF,
            pcmResolution: zF
          }
        }
      },
      Yc = FF => {
        const cF = new Uint8Array(20),
          IF = (0, sF.rd)(cF);
        IF.setUint32(0, FF.sampleRate), IF.setUint32(4, FF.bitRate), IF.setUint32(8, FF.bitRate), cF[12] = FF.pcmResolution;
        const KF = FF.core && !FF.hasExtensions ? 1 : 0,
          AF = new rF.d(cF);
        return AF.seekToByte(13), AF.writeBits(2, Math.max(rc.indexOf(FF.sampleCount), 0)), AF.writeBits(5, KF), AF.writeBits(1, FF.core?.lfePresent ? 1 : 0), AF.writeBits(6, FF.core?.amode ?? 0), AF.writeBits(14, FF.core ? FF.core.frameSize - 1 : 0), AF.writeBits(1, 0), AF.writeBits(3, 0), AF.writeBits(16, FF.channelLayout), AF.writeBits(1, 0), AF.writeBits(1, 0), AF.writeBits(1, 0), AF.writeBits(5, 0), cF
      }
  },
  43052: (FF, cF, IF) => {
    IF.d(cF, {
      A: () => fF,
      E: () => VF,
      G: () => pF,
      H: () => RF,
      J: () => tF,
      K: () => xF,
      L: () => CF,
      M: () => LF,
      O: () => DF,
      Q: () => lF,
      U: () => HF,
      V: () => XF,
      b: () => bF,
      e: () => rF,
      i: () => iF,
      k: () => MF,
      o: () => uF,
      s: () => oF,
      v: () => AF,
      y: () => kF
    });
    var KF = IF(43060),
      sF = IF(43019);
    const AF = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      uF = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      iF = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      bF = [...iF, ...uF],
      oF = ["webvtt"],
      rF = [{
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
      GF = [{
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
      kF = [{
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
      QF = [{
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
      YF = ".01.01.01.01.00",
      zF = ".0.110.01.01.01.0",
      BF = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      JF = ["dtsc", "dtsh", "dtsl", "dtse"],
      SF = [{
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
      VF = (FF, cF, IF, KF, AF) => {
        if ("avc" === FF) {
          const FF = 100,
            AF = Math.ceil(cF / 16) * Math.ceil(IF / 16),
            uF = rF.find((FF => AF <= FF.maxMacroblocks && KF <= FF.maxBitrate)) ?? (0, sF.nc)(rF),
            iF = uF ? uF.level : 0;
          return `avc1.${FF.toString(16).padStart(2,"0")}${"00"}${iF.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === FF) {
          const FF = "",
            AF = 1,
            uF = "6",
            iF = cF * IF,
            bF = GF.find((FF => iF <= FF.maxPictureSize && KF <= FF.maxBitrate)) ?? (0, sF.nc)(GF),
            oF = "B0";
          return `hev1.${FF}${AF}.${uF}.${bF.tier}${bF.level}.${oF}`
        }
        if ("vp8" === FF) return "vp8";
        if ("vp9" === FF) {
          const FF = cF * IF,
            AF = "08";
          return `vp09.${"00"}.${(kF.find((cF=>FF<=cF.maxPictureSize&&KF<=cF.maxBitrate))??(0,sF.nc)(kF)).level.toString().padStart(2,"0")}.${AF}`
        }
        if ("av1" === FF) {
          const FF = 0,
            AF = cF * IF,
            uF = QF.find((FF => AF <= FF.maxPictureSize && KF <= FF.maxBitrate)) ?? (0, sF.nc)(QF),
            iF = "08";
          return `av01.${FF}.${uF.level.toString().padStart(2,"0")}${uF.tier}.${iF}`
        }
        if ("prores" === FF) {
          const FF = 2073600,
            sF = Math.pow(cF * IF / FF, .95),
            uF = SF.filter((FF => FF.alpha === AF));
          let iF = uF[0].fourCc,
            bF = 1 / 0;
          for (const {
              fourCc: cF,
              bitrate: IF
            }
            of uF) {
            const FF = Math.abs(IF * sF - KF);
            FF < bF && (bF = FF, iF = cF)
          }
          return iF
        }
        throw (0, sF.M)(FF), new TypeError(`Unhandled codec '${String(FF)}'.`)
      },
      tF = FF => {
        const cF = FF.split(".");
        return [1, 1, Number(cF[1]), 2, 1, Number(cF[2]), 3, 1, Number(cF[3]), 4, 1, cF[4] ? Number(cF[4]) : 1]
      },
      RF = FF => {
        const cF = FF.split("."),
          IF = Number(cF[1]),
          KF = cF[2],
          sF = (IF << 5) + Number(KF.slice(0, -1)),
          AF = "H" === KF.slice(-1) ? 1 : 0,
          uF = Number(cF[3]);
        return [129, sF, (AF << 7) + ((8 === uF ? 0 : 1) << 6) + ((12 === uF ? 1 : 0) << 5) + ((cF[4] ? Number(cF[4]) : 0) << 4) + ((cF[5] ? Number(cF[5][0]) : 1) << 3) + ((cF[5] ? Number(cF[5][1]) : 1) << 2) + (cF[5] ? Number(cF[5][2]) : 0), 0]
      },
      pF = FF => {
        const {
          codec: cF,
          codecDescription: IF,
          colorSpace: AF,
          avcCodecInfo: uF,
          hevcCodecInfo: iF,
          vp9CodecInfo: bF,
          av1CodecInfo: oF,
          proresFormat: rF
        } = FF;
        if ("avc" === cF) {
          if ((0, sF.O)(null !== FF.avcType), uF) {
            const cF = new Uint8Array([uF.avcProfileIndication, uF.profileCompatibility, uF.avcLevelIndication]);
            return `avc${FF.avcType}.${(0,sF.V)(cF)}`
          }
          if (!IF || IF.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${FF.avcType}.${(0,sF.V)(IF.subarray(1,4))}`
        }
        if ("hevc" === cF) {
          let FF, cF, KF, AF, uF, bF;
          if (iF) FF = iF.generalProfileSpace, cF = iF.generalProfileIdc, KF = (0, sF.Lc)(iF.generalProfileCompatibilityFlags), AF = iF.generalTierFlag, uF = iF.generalLevelIdc, bF = [...iF.generalConstraintIndicatorFlags];
          else {
            if (!IF || IF.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const iF = (0, sF.rd)(IF),
              oF = iF.getUint8(1);
            FF = oF >> 6 & 3, cF = 31 & oF, KF = (0, sF.Lc)(iF.getUint32(2)), AF = oF >> 5 & 1, uF = iF.getUint8(12), bF = [];
            for (let FF = 0; FF < 6; FF++) bF.push(iF.getUint8(6 + FF))
          }
          let oF = "hev1.";
          for (oF += ["", "A", "B", "C"][FF] + cF, oF += ".", oF += KF.toString(16).toUpperCase(), oF += ".", oF += 0 === AF ? "L" : "H", oF += uF; bF.length > 0 && 0 === bF[bF.length - 1];) bF.pop();
          return bF.length > 0 && (oF += ".", oF += bF.map((FF => FF.toString(16).toUpperCase())).join(".")), oF
        }
        if ("vp8" === cF) return "vp8";
        if ("vp9" === cF) {
          if (!bF) {
            const cF = FF.width * FF.height;
            let IF = (0, sF.nc)(kF).level;
            for (const FF of kF)
              if (cF <= FF.maxPictureSize) {
                IF = FF.level;
                break
              } return `vp09.00.${IF.toString().padStart(2,"0")}.08`
          }
          let cF = `vp09.${bF.profile.toString().padStart(2,"0")}.${bF.level.toString().padStart(2,"0")}.${bF.bitDepth.toString().padStart(2,"0")}.${bF.chromaSubsampling.toString().padStart(2,"0")}`;
          return cF += `.${bF.colourPrimaries.toString().padStart(2,"0")}.${bF.transferCharacteristics.toString().padStart(2,"0")}.${bF.matrixCoefficients.toString().padStart(2,"0")}.${bF.videoFullRangeFlag.toString().padStart(2,"0")}`, cF.endsWith(YF) && (cF = cF.slice(0, -15)), cF
        }
        if ("av1" === cF) {
          if (!oF) {
            const cF = FF.width * FF.height;
            let IF = (0, sF.nc)(kF).level;
            for (const FF of kF)
              if (cF <= FF.maxPictureSize) {
                IF = FF.level;
                break
              } return `av01.0.${IF.toString().padStart(2,"0")}M.08`
          }
          const cF = oF.profile,
            IF = oF.level.toString().padStart(2, "0"),
            uF = oF.tier ? "H" : "M",
            iF = oF.bitDepth.toString().padStart(2, "0"),
            bF = oF.monochrome ? "1" : "0",
            rF = 100 * oF.chromaSubsamplingX + 10 * oF.chromaSubsamplingY + 1 * (oF.chromaSubsamplingX && oF.chromaSubsamplingY ? oF.chromaSamplePosition : 0);
          let GF, QF, YF, BF;
          (0, KF.q)(oF) ? (GF = oF.colourPrimaries, QF = oF.transferCharacteristics, YF = oF.matrixCoefficients, BF = oF.videoFullRangeFlag) : (GF = AF?.primaries ? sF.h[AF.primaries] : 1, QF = AF?.transfer ? sF.y[AF.transfer] : 1, YF = AF?.matrix ? sF.u[AF.matrix] : 1, BF = AF?.fullRange ? 1 : 0);
          let JF = `av01.${cF}.${IF}${uF}.${iF}`;
          return JF += `.${bF}.${rF.toString().padStart(3,"0")}`, JF += `.${GF.toString().padStart(2,"0")}`, JF += `.${QF.toString().padStart(2,"0")}`, JF += `.${YF.toString().padStart(2,"0")}`, JF += `.${BF}`, JF.endsWith(zF) && (JF = JF.slice(0, -17)), JF
        }
        if ("prores" === cF) return rF ?? "apch";
        throw null !== cF && (0, sF.M)(cF), new TypeError(`Unhandled codec '${cF}'.`)
      },
      fF = (FF, cF, IF) => {
        if ("aac" === FF) return cF >= 2 && IF <= 24e3 ? "mp4a.40.29" : IF <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === FF) return "mp3";
        if ("opus" === FF) return "opus";
        if ("vorbis" === FF) return "vorbis";
        if ("flac" === FF) return "flac";
        if ("ac3" === FF) return "ac-3";
        if ("eac3" === FF) return "ec-3";
        if ("dts" === FF) return "dtsc";
        if (uF.includes(FF)) return FF;
        throw new TypeError(`Unhandled codec '${FF}'.`)
      },
      MF = 48e3,
      eF = /^pcm-([usf])(\d+)(be)?$/,
      DF = FF => {
        if ((0, sF.O)(uF.includes(FF)), "ulaw" === FF) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === FF) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const cF = eF.exec(FF);
        let IF;
        (0, sF.O)(cF), IF = "u" === cF[1] ? "unsigned" : "s" === cF[1] ? "signed" : "float";
        return {
          dataType: IF,
          sampleSize: Number(cF[2]) / 8,
          littleEndian: "be" !== cF[3],
          silentValue: "pcm-u8" === FF ? 128 : 0
        }
      },
      LF = FF => FF.startsWith("avc1") || FF.startsWith("avc3") ? "avc" : FF.startsWith("hev1") || FF.startsWith("hvc1") ? "hevc" : "vp8" === FF ? "vp8" : FF.startsWith("vp09") ? "vp9" : FF.startsWith("av01") ? "av1" : BF.includes(FF) ? "prores" : "mp3" === FF || "mp4a.69" === FF || "mp4a.6B" === FF || "mp4a.6b" === FF || "mp4a.40.34" === FF ? "mp3" : FF.startsWith("mp4a.40.") || "mp4a.67" === FF ? "aac" : "opus" === FF || "Opus" === FF ? "opus" : "vorbis" === FF ? "vorbis" : "flac" === FF ? "flac" : "ac-3" === FF || "ac3" === FF ? "ac3" : "ec-3" === FF || "eac3" === FF ? "eac3" : JF.includes(FF) ? "dts" : "ulaw" === FF ? "ulaw" : "alaw" === FF ? "alaw" : eF.test(FF) ? FF : "webvtt" === FF ? "webvtt" : null,
      CF = FF => "avc" === FF ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === FF ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      xF = FF => "aac" === FF ? {
        aac: {
          format: "aac"
        }
      } : "opus" === FF ? {
        opus: {
          format: "opus"
        }
      } : {},
      aF = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...BF],
      qF = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      PF = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      TF = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      dF = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      XF = (FF, cF) => {
        if (!FF) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof FF) throw new TypeError("Video chunk metadata must be an object.");
        if (!FF.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof FF.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof FF.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!aF.some((cF => FF.decoderConfig.codec.startsWith(cF)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(FF.decoderConfig.codedWidth) || FF.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(FF.decoderConfig.codedHeight) || FF.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== FF.decoderConfig.displayAspectWidth && (!Number.isInteger(FF.decoderConfig.displayAspectWidth) || FF.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== FF.decoderConfig.displayAspectHeight && (!Number.isInteger(FF.decoderConfig.displayAspectHeight) || FF.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== FF.decoderConfig.displayAspectWidth !== (void 0 !== FF.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== FF.decoderConfig.description && !(0, sF.Eb)(FF.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== FF.decoderConfig.colorSpace) {
          const {
            colorSpace: cF
          } = FF.decoderConfig;
          if ("object" !== typeof cF) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const IF = Object.keys(sF.h);
          if (null != cF.primaries && !IF.includes(cF.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${IF.join(", ")}.`);
          const KF = Object.keys(sF.y);
          if (null != cF.transfer && !KF.includes(cF.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${KF.join(", ")}.`);
          const AF = Object.keys(sF.u);
          if (null != cF.matrix && !AF.includes(cF.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${AF.join(", ")}.`);
          if (null != cF.fullRange && "boolean" !== typeof cF.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (FF.decoderConfig.codec.startsWith("avc1") || FF.decoderConfig.codec.startsWith("avc3")) {
          if (!qF.test(FF.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (FF.decoderConfig.codec.startsWith("hev1") || FF.decoderConfig.codec.startsWith("hvc1")) {
          if (!PF.test(FF.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (FF.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== FF.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (FF.decoderConfig.codec.startsWith("vp09")) {
          if (!TF.test(FF.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (FF.decoderConfig.codec.startsWith("av01")) {
          if (!dF.test(FF.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (BF.some((cF => FF.decoderConfig.codec.startsWith(cF))) && !BF.some((cF => FF.decoderConfig.codec === cF))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${BF.join(", ")}.`);
        if (null !== cF && LF(FF.decoderConfig.codec) !== cF) throw new TypeError(`Video chunk metadata decoder configuration codec string '${FF.decoderConfig.codec}' does not fit to the track codec '${cF}'.`)
      },
      yF = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      lF = (FF, cF) => {
        if (!FF) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof FF) throw new TypeError("Audio chunk metadata must be an object.");
        if (!FF.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof FF.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof FF.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!yF.some((cF => FF.decoderConfig.codec.startsWith(cF)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(FF.decoderConfig.sampleRate) || FF.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(FF.decoderConfig.numberOfChannels) || FF.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== FF.decoderConfig.description && !(0, sF.Eb)(FF.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (FF.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== FF.decoderConfig.codec && "mp4a.6B" !== FF.decoderConfig.codec && "mp4a.6b" !== FF.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(FF.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (FF.decoderConfig.codec.startsWith("mp3") || FF.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== FF.decoderConfig.codec && "mp4a.69" !== FF.decoderConfig.codec && "mp4a.6B" !== FF.decoderConfig.codec && "mp4a.6b" !== FF.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (FF.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== FF.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (FF.decoderConfig.description && FF.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (FF.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== FF.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!FF.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (FF.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== FF.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const cF = 42;
          if (!FF.decoderConfig.description || FF.decoderConfig.description.byteLength < cF) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (FF.decoderConfig.codec.startsWith("ac-3") || FF.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== FF.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (FF.decoderConfig.codec.startsWith("ec-3") || FF.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== FF.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (FF.decoderConfig.codec.startsWith("dts")) {
          if (!JF.includes(FF.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${JF.join(", ")}.`)
        } else if ((FF.decoderConfig.codec.startsWith("pcm") || FF.decoderConfig.codec.startsWith("ulaw") || FF.decoderConfig.codec.startsWith("alaw")) && !uF.includes(FF.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${uF.join(", ")}).`);
        if (null !== cF && LF(FF.decoderConfig.codec) !== cF) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${FF.decoderConfig.codec}' does not fit to the track codec '${cF}'.`)
      },
      HF = FF => {
        if (!FF) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof FF) throw new TypeError("Subtitle metadata must be an object.");
        if (!FF.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof FF.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof FF.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43106: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => kF,
      e: () => GF,
      g: () => JF,
      k: () => bF,
      l: () => SF,
      m: () => oF,
      p: () => uF
    });
    var KF = IF(43052),
      sF = IF(43019),
      AF = IF(43115);
    new Map, new Map;
    const uF = FF => {
        if (!FF || "object" !== typeof FF) throw new TypeError("Encoding config must be an object.");
        if (!KF.v.includes(FF.codec)) throw new TypeError(`Invalid video codec '${FF.codec}'. Must be one of: ${KF.v.join(", ")}.`);
        const cF = FF.bitrate;
        if (void 0 === FF.quality && void 0 === cF) throw new TypeError("config.quality must be provided.");
        if (void 0 !== FF.quality && void 0 !== cF) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== FF.quality && !(FF.quality instanceof kF)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== cF && !(cF instanceof kF) && (!Number.isInteger(cF) || cF <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== FF.keyFrameInterval && (!Number.isFinite(FF.keyFrameInterval) || FF.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== FF.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(FF.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== FF.transform) {
          if ("object" !== typeof FF.transform || !FF.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== FF.transform.width && (!Number.isInteger(FF.transform.width) || FF.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== FF.transform.height && (!Number.isInteger(FF.transform.height) || FF.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== FF.transform.fit && !["fill", "contain", "cover"].includes(FF.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== FF.transform.width && void 0 !== FF.transform.height && void 0 === FF.transform.fit && !["fill", "contain", "cover"].includes(FF.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== FF.transform.fit && ["fill", "contain", "cover"].includes(FF.sizeChangeBehavior) && FF.transform.fit !== FF.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== FF.transform.rotate && ![0, 90, 180, 270].includes(FF.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== FF.transform.flip && "boolean" !== typeof FF.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== FF.transform.crop && (0, AF.n)(FF.transform.crop, "config.transform."), void 0 !== FF.transform.process && "function" !== typeof FF.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== FF.transform.frameRate && (!Number.isFinite(FF.transform.frameRate) || FF.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== FF.transform.force && "boolean" !== typeof FF.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== FF.onEncodedPacket && "function" !== typeof FF.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== FF.onEncoderConfig && "function" !== typeof FF.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== FF.onEncodedSample && "function" !== typeof FF.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        iF(FF.codec, FF)
      },
      iF = (FF, cF) => {
        if (!cF || "object" !== typeof cF) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== cF.alpha && !["discard", "keep"].includes(cF.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const IF = cF.bitrateMode;
        if (void 0 !== IF && !["constant", "variable"].includes(IF)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== cF.latencyMode && !["quality", "realtime"].includes(cF.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== cF.fullCodecString && "string" !== typeof cF.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== cF.fullCodecString && (0, KF.M)(cF.fullCodecString) !== FF) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${FF}).`);
        if (void 0 !== cF.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(cF.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== cF.scalabilityMode && "string" !== typeof cF.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== cF.contentHint && "string" !== typeof cF.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      bF = FF => {
        const cF = FF.bitrateMode,
          IF = FF.quality._toVideoRateControl(FF.codec, FF.width, FF.height, cF),
          AF = (cF, IF, sF) => ({
            codec: FF.fullCodecString ?? (0, KF.E)(FF.codec, FF.width, FF.height, sF, "keep" === FF.alpha),
            width: FF.width,
            height: FF.height,
            displayWidth: FF.squarePixelWidth,
            displayHeight: FF.squarePixelHeight,
            bitrate: cF,
            bitrateMode: IF,
            alpha: FF.alpha ?? "discard",
            framerate: FF.framerate,
            latencyMode: FF.latencyMode,
            hardwareAcceleration: FF.hardwareAcceleration,
            scalabilityMode: FF.scalabilityMode,
            contentHint: FF.contentHint,
            ...(0, KF.L)(FF.codec)
          }),
          uF = [];
        return null !== IF.quantizer && uF.push({
          config: AF(void 0, "quantizer", IF.bitrate),
          quantizer: IF.quantizer
        }), "quantizer" !== IF.bitrateMode && uF.push({
          config: AF(IF.bitrate, IF.bitrateMode, IF.bitrate),
          quantizer: null
        }), (0, sF.O)(uF.length > 0), uF
      },
      oF = FF => {
        if (!FF || "object" !== typeof FF) throw new TypeError("Encoding config must be an object.");
        if (!KF.b.includes(FF.codec)) throw new TypeError(`Invalid audio codec '${FF.codec}'. Must be one of: ${KF.b.join(", ")}.`);
        const cF = FF.bitrate;
        if (void 0 === FF.quality && void 0 === cF && !KF.o.includes(FF.codec) && "flac" !== FF.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== FF.quality && void 0 !== cF) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== FF.quality && !(FF.quality instanceof kF)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== cF && !(cF instanceof kF) && (!Number.isInteger(cF) || cF <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== FF.transform) {
          if ("object" !== typeof FF.transform || !FF.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== FF.transform.numberOfChannels && (!Number.isInteger(FF.transform.numberOfChannels) || FF.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== FF.transform.sampleRate && (!Number.isInteger(FF.transform.sampleRate) || FF.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== FF.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(FF.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== FF.transform.process && "function" !== typeof FF.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== FF.onEncodedPacket && "function" !== typeof FF.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== FF.onEncoderConfig && "function" !== typeof FF.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== FF.onEncodedSample && "function" !== typeof FF.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        rF(FF.codec, FF)
      },
      rF = (FF, cF) => {
        if (!cF || "object" !== typeof cF) throw new TypeError("Encoding options must be an object.");
        const IF = cF.bitrateMode;
        if (void 0 !== IF && !["constant", "variable"].includes(IF)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== cF.fullCodecString && "string" !== typeof cF.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== cF.fullCodecString && (0, KF.M)(cF.fullCodecString) !== FF) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${FF}).`)
      },
      GF = FF => {
        const cF = FF.bitrateMode;
        return {
          codec: FF.fullCodecString ?? (0, KF.A)(FF.codec, FF.numberOfChannels, FF.sampleRate),
          numberOfChannels: FF.numberOfChannels,
          sampleRate: FF.sampleRate,
          bitrate: FF.quality?._toAudioBitrate(FF.codec),
          bitrateMode: FF.quality?._bitrateMode ?? cF,
          ...(0, KF.K)(FF.codec)
        }
      };
    class kF {
      constructor(FF) {
        if ("number" !== typeof FF && "string" !== typeof FF || (FF = {
            quality: FF
          }), !FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (void 0 !== FF.bitrateMode && !["constant", "variable"].includes(FF.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in FF) {
          if ("string" === typeof FF.quality ? !(FF.quality in QF) : "number" !== typeof FF.quality || Number.isNaN(FF.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== FF.preferBitrate && "boolean" !== typeof FF.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in FF || "quantizer" in FF) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof FF.quality ? QF[FF.quality] : FF.quality, this._preferBitrate = FF.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== FF.bitrate && (!Number.isInteger(FF.bitrate) || FF.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== FF.quantizer && (!Number.isInteger(FF.quantizer) || FF.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === FF.bitrate && void 0 === FF.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in FF) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = FF.bitrate, this._quantizer = FF.quantizer
        }
        this._bitrateMode = FF.bitrateMode
      }
      _toVideoRateControl(FF, cF, IF, KF) {
        const AF = YF[FF];
        let uF, iF = null,
          bF = this._bitrateMode ?? KF ?? "variable";
        if (void 0 !== this._quantizer) {
          if (AF)
            if (this._quantizer < AF.min || this._quantizer > AF.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${FF}'; must be between ${AF.min} and ${AF.max}.`)
            } else iF = this._quantizer, void 0 === this._bitrate && (bF = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${FF}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && AF && !this._preferBitrate && ((0, sF.O)(void 0 !== this._quality), iF = (0, sF.ab)(Math.round((0, sF.pc)(AF.worst, AF.best, this._quality)), AF.min, AF.max));
        if (void 0 !== this._bitrate) uF = this._bitrate;
        else {
          let KF = this._quality;
          void 0 === KF && ((0, sF.O)(null !== iF && AF), KF = (0, sF.ab)((iF - AF.worst) / (AF.best - AF.worst), 0, 1)), uF = BF(FF, cF, IF, zF(KF))
        }
        return {
          quantizer: iF,
          bitrate: uF,
          bitrateMode: bF
        }
      }
      _toVideoBitrate(FF, cF, IF) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, sF.O)(void 0 !== this._quality), BF(FF, cF, IF, zF(this._quality)))
      }
      _toAudioBitrate(FF) {
        if (KF.o.includes(FF) || "flac" === FF) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const cF = zF(this._quality),
          IF = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [FF];
        if (!IF) throw new Error(`Unhandled codec: ${FF}`);
        let sF = IF * cF;
        if ("aac" === FF) {
          sF = [96e3, 128e3, 16e4, 192e3].reduce(((FF, cF) => Math.abs(cF - sF) < Math.abs(FF - sF) ? cF : FF))
        } else if ("opus" === FF || "vorbis" === FF) sF = Math.max(6e3, sF);
        else if ("mp3" === FF) {
          sF = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((FF, cF) => Math.abs(cF - sF) < Math.abs(FF - sF) ? cF : FF))
        }
        return 1e3 * Math.round(sF / 1e3)
      }
    }
    const QF = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      YF = {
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
      zF = FF => .3 * Math.exp(2.5538 * FF),
      BF = (FF, cF, IF, KF) => {
        const sF = cF * IF,
          AF = 3e6,
          uF = AF * Math.pow(sF / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [FF] * KF;
        return 1e3 * Math.ceil(uF / 1e3)
      },
      JF = (FF, cF) => "avc" === FF ? {
        avc: {
          quantizer: cF
        }
      } : "hevc" === FF ? {
        hevc: {
          quantizer: cF
        }
      } : "vp9" === FF ? {
        vp9: {
          quantizer: cF
        }
      } : "av1" === FF ? {
        av1: {
          quantizer: cF
        }
      } : void(0, sF.O)(!1),
      SF = (FF, cF) => void 0 !== FF ? FF : void 0 !== cF ? cF instanceof kF ? cF : new kF({
        bitrate: cF
      }) : void 0
  },
  43064: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF, sF = IF(43019);
    ! function(FF) {
      FF[FF.Silent = 0] = "Silent", FF[FF.Errors = 1] = "Errors", FF[FF.Warnings = 2] = "Warnings", FF[FF.Info = 3] = "Info"
    }(KF || (KF = {}));
    class AF {
      constructor() {}
      static get level() {
        return AF._level
      }
      static set level(FF) {
        if (FF !== KF.Silent && FF !== KF.Errors && FF !== KF.Warnings && FF !== KF.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        AF._level = FF
      }
      static get _emitter() {
        return AF._emitterInstance ??= new sF.n
      }
      static on(FF, cF, IF) {
        return AF._emitter.on(FF, cF, IF)
      }
      static _error() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        AF._emitter._emit("error", cF), AF._level >= KF.Errors && console.error(...cF)
      }
      static _warn() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        AF._emitter._emit("warn", cF), AF._level >= KF.Warnings && console.warn(...cF)
      }
      static _info() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        AF._emitter._emit("info", cF), AF._level >= KF.Info && console.info(...cF)
      }
    }
    AF._level = KF.Info, AF._emitterInstance = null
  },
  43122: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => oF,
      f: () => rF,
      h: () => bF,
      k: () => GF,
      m: () => uF
    });
    IF(43037);
    var KF = IF(43052);
    IF(43019), IF(43075);
    var sF = IF(43102);
    IF(43115), IF(43106);
    IF(43060), IF(43064), "function" === typeof SuppressedError && SuppressedError;
    class AF {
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
      async _flushAndClose(FF) {}
      close() {
        if (this._closingPromise) return;
        const FF = this._connectedTrack;
        if (!FF) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === FF.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== FF.output.state && "finalized" !== FF.output.state && FF.output._muxer.onTrackClose(FF)
        })()
      }
      async _flushOrWaitForOngoingClose(FF) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(FF), this._closed = !0
        })()
      }
    }
    class uF extends AF {
      constructor(FF) {
        if (super(), !KF.v.includes(FF)) throw new TypeError(`Invalid video codec '${FF}'. Must be one of: ${KF.v.join(", ")}.`);
        this._codec = FF
      }
    }
    const iF = (FF, cF) => {
      if (FF.metadata.hasOnlyKeyPackets && "key" !== cF.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class bF extends uF {
      constructor(FF) {
        super(FF)
      }
      add(FF, cF) {
        if (!(FF instanceof sF.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (FF.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== cF && (!cF || "object" !== typeof cF)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), iF(this._connectedTrack, FF), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, FF, cF)
      }
    }
    class oF extends AF {
      constructor(FF) {
        if (super(), !KF.b.includes(FF)) throw new TypeError(`Invalid audio codec '${FF}'. Must be one of: ${KF.b.join(", ")}.`);
        this._codec = FF
      }
    }
    class rF extends oF {
      constructor(FF) {
        super(FF)
      }
      add(FF, cF) {
        if (!(FF instanceof sF.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (FF.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== cF && (!cF || "object" !== typeof cF)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, FF, cF)
      }
    }
    class GF extends AF {
      constructor(FF) {
        if (super(), !KF.s.includes(FF)) throw new TypeError(`Invalid subtitle codec '${FF}'. Must be one of: ${KF.s.join(", ")}.`);
        this._codec = FF
      }
    }
  },
  43025: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      e: () => bF,
      h: () => sF,
      l: () => iF,
      n: () => uF,
      o: () => oF
    });
    var KF = IF(43019);
    class sF {
      constructor(FF, cF) {
        if (this.data = FF, this.mimeType = cF, !(FF instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof cF) throw new TypeError("mimeType must be a string.")
      }
    }
    class AF {
      constructor(FF, cF, IF, KF) {
        if (this.data = FF, this.mimeType = cF, this.name = IF, this.description = KF, !(FF instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== cF && "string" !== typeof cF) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== IF && "string" !== typeof IF) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== KF && "string" !== typeof KF) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const uF = FF => {
        if (!FF || "object" !== typeof FF) throw new TypeError("tags must be an object.");
        if (void 0 !== FF.title && "string" !== typeof FF.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== FF.description && "string" !== typeof FF.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== FF.artist && "string" !== typeof FF.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== FF.album && "string" !== typeof FF.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== FF.albumArtist && "string" !== typeof FF.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== FF.trackNumber && (!Number.isInteger(FF.trackNumber) || FF.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== FF.tracksTotal && (!Number.isInteger(FF.tracksTotal) || FF.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== FF.discNumber && (!Number.isInteger(FF.discNumber) || FF.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== FF.discsTotal && (!Number.isInteger(FF.discsTotal) || FF.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== FF.genre && "string" !== typeof FF.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== FF.date && (!(FF.date instanceof Date) || Number.isNaN(FF.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== FF.beatsPerMinute && (!Number.isInteger(FF.beatsPerMinute) || FF.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== FF.lyrics && "string" !== typeof FF.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== FF.images) {
          if (!Array.isArray(FF.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const cF of FF.images) {
            if (!cF || "object" !== typeof cF) throw new TypeError("Each image in tags.images must be an object.");
            if (!(cF.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof cF.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(cF.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== FF.comment && "string" !== typeof FF.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== FF.raw) {
          if (!FF.raw || "object" !== typeof FF.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const cF of Object.values(FF.raw))
            if (null !== cF && "string" !== typeof cF && (!Array.isArray(cF) || !cF.every((FF => "string" === typeof FF))) && !(cF instanceof Uint8Array) && !(cF instanceof sF) && !(cF instanceof AF) && !(0, KF._b)(cF)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      iF = FF => void 0 === FF.title && void 0 === FF.description && void 0 === FF.artist && void 0 === FF.album && void 0 === FF.albumArtist && void 0 === FF.trackNumber && void 0 === FF.tracksTotal && void 0 === FF.discNumber && void 0 === FF.discsTotal && void 0 === FF.genre && void 0 === FF.beatsPerMinute && void 0 === FF.date && void 0 === FF.lyrics && (!FF.images || 0 === FF.images.length) && void 0 === FF.comment && (void 0 === FF.raw || 0 === Object.keys(FF.raw).length),
      bF = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      oF = FF => {
        if (!FF || "object" !== typeof FF) throw new TypeError("disposition must be an object.");
        if (void 0 !== FF.default && "boolean" !== typeof FF.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== FF.primary && "boolean" !== typeof FF.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== FF.forced && "boolean" !== typeof FF.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== FF.original && "boolean" !== typeof FF.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== FF.commentary && "boolean" !== typeof FF.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== FF.hearingImpaired && "boolean" !== typeof FF.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== FF.visuallyImpaired && "boolean" !== typeof FF.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  43019: (FF, cF, IF) => {
    function KF(FF) {
      if (!FF) throw new Error("Assertion failed.")
    }
    IF.d(cF, {
      $c: () => nF,
      Ac: () => pc,
      Ad: () => Hc,
      Bb: () => Vc,
      C: () => eF,
      Cd: () => RF,
      Eb: () => TF,
      Ec: () => cc,
      F: () => EF,
      Fc: () => HF,
      Hc: () => VF,
      Ib: () => kc,
      J: () => Dc,
      K: () => ec,
      Kc: () => tF,
      Lc: () => yF,
      M: () => UF,
      Mb: () => Yc,
      Mc: () => GF,
      O: () => KF,
      Ob: () => rc,
      Qc: () => WF,
      R: () => lF,
      Rc: () => gF,
      Sb: () => Kc,
      Tb: () => CF,
      U: () => tc,
      V: () => XF,
      Vb: () => SF,
      Vc: () => QF,
      Xb: () => fc,
      Z: () => bF,
      Zc: () => yc,
      _b: () => hc,
      ab: () => jF,
      ad: () => ZF,
      bc: () => Bc,
      cb: () => lc,
      dd: () => mF,
      e: () => dF,
      eb: () => Jc,
      ec: () => JF,
      fd: () => Lc,
      h: () => xF,
      ib: () => PF,
      ic: () => bc,
      id: () => DF,
      jc: () => Mc,
      k: () => uc,
      kc: () => Sc,
      lb: () => zF,
      md: () => LF,
      n: () => Uc,
      nc: () => BF,
      ob: () => Ac,
      pb: () => oF,
      pc: () => NF,
      qc: () => Qc,
      qd: () => Oc,
      r: () => iF,
      rd: () => fF,
      tb: () => OF,
      td: () => pF,
      u: () => qF,
      ub: () => vF,
      uc: () => wF,
      vd: () => Rc,
      w: () => AF,
      wb: () => hF,
      wc: () => YF,
      x: () => sc,
      xd: () => Cc,
      y: () => aF,
      zb: () => Fc,
      zc: () => uF
    });
    const sF = Math.PI / 180,
      AF = 180 / Math.PI,
      uF = FF => {
        const cF = (FF % 360 + 360) % 360;
        if (0 === cF || 90 === cF || 180 === cF || 270 === cF) return cF;
        throw new Error(`Invalid rotation ${FF}.`)
      },
      iF = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      bF = (FF, cF, IF) => {
        const [KF, sF, , AF, uF] = FF, iF = Math.abs(KF) * cF + Math.abs(AF) * IF, bF = Math.abs(sF) * cF + Math.abs(uF) * IF;
        return YF(YF(kF(-cF / 2, -IF / 2), FF), kF(iF / 2, bF / 2))
      },
      oF = FF => {
        const [cF, IF] = FF, KF = Math.atan2(IF, rF(FF) ? -cF : cF);
        return uF(gF(KF * AF, 90))
      },
      rF = FF => {
        const [cF, IF, , KF, sF] = FF;
        return cF * sF - IF * KF < 0
      },
      GF = FF => {
        const cF = FF * sF,
          IF = Math.round(Math.cos(cF)),
          KF = Math.round(Math.sin(cF));
        return [IF, KF, 0, -KF, IF, 0, 0, 0, 1]
      },
      kF = (FF, cF) => [1, 0, 0, 0, 1, 0, FF, cF, 1],
      QF = (FF, cF) => [FF, 0, 0, 0, cF, 0, 0, 0, 1],
      YF = (FF, cF) => {
        const IF = new Array(9);
        for (let KF = 0; KF < 3; KF++)
          for (let sF = 0; sF < 3; sF++) IF[3 * KF + sF] = FF[3 * KF] * cF[sF] + FF[3 * KF + 1] * cF[3 + sF] + FF[3 * KF + 2] * cF[6 + sF];
        return IF
      },
      zF = (FF, cF, IF, KF) => ({
        rotation: uF(FF + (cF ? -IF : IF)),
        flip: cF !== KF
      }),
      BF = FF => FF && FF[FF.length - 1],
      JF = FF => FF >= 0 && FF < 2 ** 32,
      SF = FF => FF >= -(2 ** 31) && FF < 2 ** 31,
      VF = FF => {
        let cF = 0;
        for (; 0 === FF.readBits(1) && cF < 32;) cF++;
        if (cF >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << cF) - 1 + FF.readBits(cF)
      },
      tF = FF => {
        const cF = VF(FF);
        return 0 === (1 & cF) ? -(cF >> 1) : cF + 1 >> 1
      },
      RF = (FF, cF, IF, KF) => {
        for (let sF = cF; sF < IF; sF++) {
          const cF = Math.floor(sF / 8);
          let AF = FF[cF];
          const uF = 7 - (7 & sF);
          AF &= ~(1 << uF), AF |= (KF & 1 << IF - sF - 1) >> IF - sF - 1 << uF, FF[cF] = AF
        }
      },
      pF = FF => FF.constructor === Uint8Array ? FF : ArrayBuffer.isView(FF) ? new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength) : new Uint8Array(FF),
      fF = FF => FF.constructor === DataView ? FF : ArrayBuffer.isView(FF) ? new DataView(FF.buffer, FF.byteOffset, FF.byteLength) : new DataView(FF),
      MF = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const cF = new Uint8Array(3 * FF.length);
          let IF = 0;
          for (let KF = 0; KF < FF.length; KF++) {
            let sF = FF.charCodeAt(KF);
            if (sF < 128) cF[IF++] = sF;
            else if (sF < 2048) cF[IF++] = 192 | sF >> 6, cF[IF++] = 128 | 63 & sF;
            else if (sF < 55296 || sF > 57343) cF[IF++] = 224 | sF >> 12, cF[IF++] = 128 | sF >> 6 & 63, cF[IF++] = 128 | 63 & sF;
            else {
              const AF = KF + 1 < FF.length ? FF.charCodeAt(KF + 1) : 0;
              sF < 56320 && AF >= 56320 && AF <= 57343 ? (sF = 65536 + (sF - 55296 << 10) + (AF - 56320), KF++, cF[IF++] = 240 | sF >> 18, cF[IF++] = 128 | sF >> 12 & 63, cF[IF++] = 128 | sF >> 6 & 63, cF[IF++] = 128 | 63 & sF) : (cF[IF++] = 239, cF[IF++] = 191, cF[IF++] = 189)
            }
          }
          return cF.slice(0, IF)
        }
      },
      eF = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const cF = FF.trim().toLowerCase();
          if ("utf-8" === cF || "utf8" === cF || "unicode-1-1-utf-8" === cF) this.encoding = "utf-8";
          else if ("utf-16le" === cF || "utf-16" === cF) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== cF) throw new RangeError(`The encoding label provided ('${FF}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(FF) {
          const cF = FF ? pF(FF) : new Uint8Array(0),
            IF = [];
          if ("utf-8" === this.encoding) {
            let FF = cF.length >= 3 && 239 === cF[0] && 187 === cF[1] && 191 === cF[2] ? 3 : 0;
            for (; FF < cF.length;) {
              const KF = cF[FF];
              if (KF < 128) {
                IF.push(KF), FF++;
                continue
              }
              let sF, AF;
              if (KF >= 194 && KF < 224) sF = 1, AF = 31 & KF;
              else if (KF >= 224 && KF < 240) sF = 2, AF = 15 & KF;
              else {
                if (!(KF >= 240 && KF < 245)) {
                  IF.push(65533), FF++;
                  continue
                }
                sF = 3, AF = 7 & KF
              }
              let uF = 224 === KF ? 160 : 240 === KF ? 144 : 128,
                iF = 237 === KF ? 159 : 244 === KF ? 143 : 191,
                bF = 1;
              for (; bF <= sF; bF++) {
                const IF = FF + bF < cF.length ? cF[FF + bF] : 0;
                if (IF < uF || IF > iF) break;
                AF = AF << 6 | 63 & IF, uF = 128, iF = 191
              }
              FF += bF, bF <= sF ? IF.push(65533) : AF >= 65536 ? (AF -= 65536, IF.push(55296 | AF >> 10, 56320 | 1023 & AF)) : IF.push(AF)
            }
          } else {
            const FF = "utf-16le" === this.encoding,
              KF = FF ? 255 : 254,
              sF = FF ? 254 : 255;
            let AF = cF.length >= 2 && cF[0] === KF && cF[1] === sF ? 2 : 0;
            for (; AF + 1 < cF.length;) {
              const KF = FF ? cF[AF] | cF[AF + 1] << 8 : cF[AF] << 8 | cF[AF + 1];
              if (AF += 2, KF >= 55296 && KF <= 56319) {
                const sF = AF + 1 < cF.length ? FF ? cF[AF] | cF[AF + 1] << 8 : cF[AF] << 8 | cF[AF + 1] : -1;
                sF >= 56320 && sF <= 57343 ? (IF.push(KF, sF), AF += 2) : IF.push(65533)
              } else KF >= 56320 && KF <= 57343 ? IF.push(65533) : IF.push(KF)
            }
            AF < cF.length && IF.push(65533)
          }
          let KF = "";
          for (let sF = 0; sF < IF.length; sF += 8192) KF += String.fromCharCode(...IF.slice(sF, sF + 8192));
          return KF
        }
      },
      DF = new eF,
      LF = new MF,
      CF = FF => {
        for (let cF = 0; cF < FF.length; cF++) {
          if (FF.charCodeAt(cF) > 255) return !1
        }
        return !0
      },
      xF = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      aF = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      qF = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      PF = FF => !FF || null == FF.primaries && null == FF.transfer && null == FF.matrix && null == FF.fullRange,
      TF = FF => FF instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && FF instanceof SharedArrayBuffer || ArrayBuffer.isView(FF);
    class dF {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let FF;
        const cF = new Promise((cF => {
            let IF = !1;
            FF = () => {
              IF || (cF(), this.pending--, IF = !0)
            }
          })),
          IF = this.currentPromise;
        return this.currentPromise = cF, this.pending++, await IF, FF
      }
    }
    const XF = FF => [...FF].map((FF => FF.toString(16).padStart(2, "0"))).join(""),
      yF = FF => (FF = (FF = (FF = (FF = (FF = FF >> 1 & 1431655765 | (1431655765 & FF) << 1) >> 2 & 858993459 | (858993459 & FF) << 2) >> 4 & 252645135 | (252645135 & FF) << 4) >> 8 & 16711935 | (16711935 & FF) << 8) >> 16 & 65535 | (65535 & FF) << 16) >>> 0,
      lF = (FF, cF, IF) => {
        let KF = 0,
          sF = FF.length - 1,
          AF = -1;
        for (; KF <= sF;) {
          const uF = KF + (sF - KF + 1) / 2 | 0;
          IF(FF[uF]) <= cF ? (AF = uF, KF = uF + 1) : sF = uF - 1
        }
        return AF
      },
      HF = () => {
        let FF, cF;
        return {
          promise: new Promise(((IF, KF) => {
            FF = IF, cF = KF
          })),
          resolve: FF,
          reject: cF
        }
      },
      OF = (FF, cF) => {
        for (let IF = FF.length - 1; IF >= 0; IF--)
          if (cF(FF[IF])) return IF;
        return -1
      },
      UF = FF => {
        throw new Error(`Unexpected value: ${FF}`)
      },
      hF = (FF, cF, IF) => {
        const KF = FF.getUint8(cF),
          sF = FF.getUint8(cF + 1),
          AF = FF.getUint8(cF + 2);
        return IF ? KF | sF << 8 | AF << 16 : KF << 16 | sF << 8 | AF
      },
      mF = (FF, cF, IF, KF) => {
        IF >>>= 0, IF &= 16777215, KF ? (FF.setUint8(cF, 255 & IF), FF.setUint8(cF + 1, IF >>> 8 & 255), FF.setUint8(cF + 2, IF >>> 16 & 255)) : (FF.setUint8(cF, IF >>> 16 & 255), FF.setUint8(cF + 1, IF >>> 8 & 255), FF.setUint8(cF + 2, 255 & IF))
      },
      nF = (FF, cF, IF, KF) => {
        (IF = jF(IF, -8388608, 8388607)) < 0 && (IF = IF + 16777216 & 16777215), mF(FF, cF, IF, KF)
      },
      ZF = (FF, cF, IF, KF) => {
        KF ? (FF.setUint32(cF + 0, IF, !0), FF.setInt32(cF + 4, Math.floor(IF / 2 ** 32), !0)) : (FF.setInt32(cF + 0, Math.floor(IF / 2 ** 32), !0), FF.setUint32(cF + 4, IF, !0))
      },
      jF = (FF, cF, IF) => Math.max(cF, Math.min(IF, FF)),
      NF = (FF, cF, IF) => FF + (cF - FF) * IF,
      wF = (FF, cF) => FF - Math.floor(FF / cF) * cF,
      EF = "und",
      gF = (FF, cF) => Math.round(FF / cF) * cF,
      WF = (FF, cF) => Math.round(FF * cF) / cF,
      vF = (FF, cF) => Math.floor(FF * cF) / cF,
      Fc = FF => {
        let cF = 0;
        for (; FF;) cF++, FF >>= 1;
        return cF
      },
      cc = FF => {
        let cF = 0;
        for (; 0 !== FF;) FF &= FF - 1, cF++;
        return cF
      },
      Ic = /^[a-z]{3}$/,
      Kc = FF => Ic.test(FF),
      sc = 1e6 * (1 + Number.EPSILON),
      Ac = (FF, cF) => {
        const IF = FF < 0 ? -1 : 1;
        let KF = 0,
          sF = 1,
          AF = 1,
          uF = 0,
          iF = FF = Math.abs(FF);
        for (;;) {
          const FF = Math.floor(iF),
            bF = FF * AF + KF,
            oF = FF * uF + sF;
          if (oF > cF) return {
            num: IF * AF,
            den: uF
          };
          if (KF = AF, sF = uF, AF = bF, uF = oF, iF = 1 / (iF - FF), !isFinite(iF)) break
        }
        return {
          num: IF * AF,
          den: uF
        }
      };
    class uc {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(FF) {
        return this.currentPromise = this.currentPromise.then(FF)
      }
    }
    let ic = null;
    const bc = () => null !== ic ? ic : ic = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let oc = null;
    const rc = () => null !== oc ? oc : oc = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let Gc = null;
    const kc = () => null !== Gc ? Gc : Gc = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const Qc = FF => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${FF} is not available in this environment.` : `${FF} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      Yc = FF => FF instanceof DOMException && "QuotaExceededError" === FF.name && /reclaimed/i.test(FF.message),
      zc = (async () => {})().constructor,
      Bc = FF => FF instanceof zc || FF instanceof Promise || "function" === typeof FF?.then,
      Jc = (FF, cF) => -1 !== FF ? FF : cF,
      Sc = function*(FF) {
        for (const cF in FF) {
          const IF = FF[cF];
          void 0 !== IF && (yield {
            key: cF,
            value: IF
          })
        }
      },
      Vc = FF => {
        switch (FF.toLowerCase()) {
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
      tc = FF => {
        let cF = "";
        for (let IF = 0; IF < FF.length; IF++) cF += String.fromCharCode(FF[IF]);
        return btoa(cF)
      },
      Rc = (FF, cF) => {
        if (FF.length !== cF.length) return !1;
        for (let IF = 0; IF < FF.length; IF++)
          if (FF[IF] !== cF[IF]) return !1;
        return !0
      },
      pc = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      fc = FF => "number" === typeof FF && !Number.isNaN(FF),
      Mc = (FF, cF) => {
        if (cF.includes("://")) return cF;
        if (FF.includes("://")) {
          const cF = FF.indexOf("?"); - 1 !== cF && (FF = FF.slice(0, cF))
        }
        let IF;
        if (cF.startsWith("/")) {
          const KF = FF.indexOf("://");
          if (-1 === KF) IF = cF;
          else {
            const sF = FF.indexOf("/", KF + 3);
            IF = -1 === sF ? FF + cF : FF.slice(0, sF) + cF
          }
        } else {
          const KF = FF.lastIndexOf("/");
          IF = -1 === KF ? cF : FF.slice(0, KF + 1) + cF
        }
        let KF = "";
        const sF = IF.indexOf("://");
        if (-1 !== sF) {
          const FF = IF.indexOf("/", sF + 3); - 1 !== FF && (KF = IF.slice(0, FF), IF = IF.slice(FF))
        }
        const AF = IF.split("/"),
          uF = [];
        for (const iF of AF) ".." === iF ? uF.pop() : "." !== iF && uF.push(iF);
        return KF + uF.join("/")
      },
      ec = (FF, cF) => {
        let IF = -1,
          KF = 1 / 0;
        for (let sF = 0; sF < FF.length; sF++) {
          const AF = cF(FF[sF]);
          AF < KF && (KF = AF, IF = sF)
        }
        return IF
      },
      Dc = (FF, cF) => {
        let IF = -1,
          KF = -1 / 0;
        for (let sF = 0; sF < FF.length; sF++) {
          const AF = cF(FF[sF]);
          AF > KF && (KF = AF, IF = sF)
        }
        return IF
      },
      Lc = FF => {
        KF(Number.isInteger(FF.num)), KF(Number.isInteger(FF.den)), KF(0 !== FF.den);
        let cF = Math.abs(FF.num),
          IF = Math.abs(FF.den);
        for (; 0 !== IF;) {
          const FF = cF % IF;
          cF = IF, IF = FF
        }
        const sF = cF || 1;
        return {
          num: FF.num / sF,
          den: FF.den / sF
        }
      },
      Cc = (FF, cF) => {
        if ("object" !== typeof FF || !FF) throw new TypeError(`${cF} must be an object.`);
        if (!Number.isInteger(FF.left) || FF.left < 0) throw new TypeError(`${cF}.left must be a non-negative integer.`);
        if (!Number.isInteger(FF.top) || FF.top < 0) throw new TypeError(`${cF}.top must be a non-negative integer.`);
        if (!Number.isInteger(FF.width) || FF.width < 0) throw new TypeError(`${cF}.width must be a non-negative integer.`);
        if (!Number.isInteger(FF.height) || FF.height < 0) throw new TypeError(`${cF}.height must be a non-negative integer.`)
      };
    let xc, ac = 1;
    const qc = new Map,
      Pc = new Map,
      Tc = () => "undefined" === typeof window,
      dc = () => {
        const FF = new Map,
          cF = new Map;
        self.onmessage = IF => {
          const KF = IF.data;
          switch (KF.type) {
            case "set-timeout": {
              const cF = setTimeout((() => {
                FF.delete(KF.timerId), self.postMessage({
                  type: "fire",
                  timerId: KF.timerId
                })
              }), KF.delay);
              FF.set(KF.timerId, cF)
            }
            break;
            case "set-interval": {
              const FF = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: KF.timerId
                })
              }), KF.delay);
              cF.set(KF.timerId, FF)
            }
            break;
            case "clear-timeout": {
              const cF = FF.get(KF.timerId);
              void 0 !== cF && (clearTimeout(cF), FF.delete(KF.timerId))
            }
            break;
            case "clear-interval": {
              const FF = cF.get(KF.timerId);
              void 0 !== FF && (clearInterval(FF), cF.delete(KF.timerId))
            }
          }
        }
      },
      Xc = () => {
        if (xc) return xc;
        const FF = `(${dc.toString()})();`,
          cF = URL.createObjectURL(new Blob([FF], {
            type: "text/javascript"
          }));
        return xc = new Worker(cF), URL.revokeObjectURL(cF), xc.onmessage = FF => {
          const cF = FF.data,
            IF = qc.get(cF.timerId);
          if (IF) return qc.delete(cF.timerId), void IF();
          const KF = Pc.get(cF.timerId);
          KF && KF()
        }, xc
      },
      yc = (FF, cF) => {
        if (Tc()) return {
          id: setInterval(FF, cF)
        };
        const IF = ac++;
        return Pc.set(IF, (() => {
          FF()
        })), Xc().postMessage({
          type: "set-interval",
          timerId: IF,
          delay: cF
        }), {
          id: IF
        }
      },
      lc = FF => {
        Tc() ? clearInterval(FF.id) : (KF("number" === typeof FF.id), Pc.delete(FF.id), Xc().postMessage({
          type: "clear-interval",
          timerId: FF.id
        }))
      },
      Hc = FF => new Promise((cF => setTimeout(cF, FF))),
      Oc = FF => Array.isArray(FF) ? FF : [FF];
    class Uc {
      constructor() {
        this._listeners = new Map
      }
      on(FF, cF, IF) {
        this._listeners.has(FF) || this._listeners.set(FF, new Set);
        const KF = {
          fG: cF,
          once: IF?.once ?? !1
        };
        return this._listeners.get(FF).add(KF), () => {
          this._listeners.get(FF)?.delete(KF)
        }
      }
      _emit() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        const [KF, sF] = cF, AF = this._listeners.get(KF);
        if (AF)
          for (const iF of AF) {
            try {
              iF.fG(sF)
            } catch (uF) {
              console.error(uF)
            }
            iF.once && AF.delete(iF)
          }
      }
    }
    const hc = FF => null !== FF && "object" === typeof FF && Object.getPrototypeOf(FF) === Object.prototype && Object.values(FF).every((FF => "string" === typeof FF))
  },
  43028: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => XI,
      f: () => yI,
      h: () => dI,
      j: () => PI,
      n: () => HI
    });
    var KF = IF(43037),
      sF = IF(43052);
    var AF;
    ! function(FF) {
      FF[FF.FrameCount = 1] = "FrameCount", FF[FF.FileSize = 2] = "FileSize", FF[FF.Toc = 4] = "Toc"
    }(AF || (AF = {}));
    var uF = IF(43064),
      iF = IF(43019);
    class bF {
      constructor(FF, cF, IF, KF, sF) {
        this.bytes = FF, this.view = cF, this.offset = IF, this.start = KF, this.end = sF, this.bufferPos = KF - IF
      }
      static tempFromBytes(FF) {
        return new bF(FF, (0, iF.rd)(FF), 0, 0, FF.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(FF) {
        this.bufferPos = FF - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(FF) {
        this.bufferPos += FF
      }
      slice(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - FF;
        if (FF < this.start || FF + cF > this.end) throw new RangeError("Slicing outside of original slice.");
        return new bF(this.bytes, this.view, this.offset, FF, FF + cF)
      }
    }
    const oF = (FF, cF) => {
        if (FF.filePos < FF.start || FF.filePos + cF > FF.end) throw new RangeError(`Tried reading [${FF.filePos}, ${FF.filePos+cF}), but slice is [${FF.start}, ${FF.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      rF = (FF, cF) => {
        oF(FF, cF);
        const IF = FF.bytes.subarray(FF.bufferPos, FF.bufferPos + cF);
        return FF.bufferPos += cF, IF
      };
    var GF, kF;
    ! function(FF) {
      FF[FF.Unsynchronisation = 128] = "Unsynchronisation", FF[FF.ExtendedHeader = 64] = "ExtendedHeader", FF[FF.ExperimentalIndicator = 32] = "ExperimentalIndicator", FF[FF.Footer = 16] = "Footer"
    }(GF || (GF = {})),
    function(FF) {
      FF[FF.ISO_8859_1 = 0] = "ISO_8859_1", FF[FF.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", FF[FF.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", FF[FF.UTF_8 = 3] = "UTF_8"
    }(kF || (kF = {}));
    var QF = IF(43025);
    class YF {
      constructor(FF) {
        this.mutex = new iF.e, this.trackTimestampInfo = new WeakMap, this.output = FF
      }
      onTrackClose(FF) {}
      validateTimestamp(FF, cF, IF) {
        let KF = this.trackTimestampInfo.get(FF);
        if (KF) {
          if (IF && (KF.maxTimestampBeforeLastKeyPacket = KF.maxTimestamp), null !== KF.maxTimestampBeforeLastKeyPacket && cF < KF.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${cF}s, but largest timestamp is ${KF.maxTimestampBeforeLastKeyPacket}s.`);
          KF.maxTimestamp = Math.max(KF.maxTimestamp, cF)
        } else {
          if (!IF) throw new Error("First packet must be a key packet.");
          KF = {
            maxTimestamp: cF,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(FF, KF)
        }
      }
    }
    var zF = IF(43060),
      BF = IF(43043);
    var JF = IF(43075),
      SF = IF(43073);
    class VF {
      constructor(FF) {
        this.writer = FF, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(FF) {
        this.helperView.setUint32(0, FF, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(FF) {
        this.helperView.setUint32(0, Math.floor(FF / 2 ** 32), !1), this.helperView.setUint32(4, FF, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(FF) {
        for (let cF = 0; cF < FF.length; cF++) this.helperView.setUint8(cF % 8, FF.charCodeAt(cF)), cF % 8 === 7 && this.writer.write(this.helper);
        FF.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, FF.length % 8))
      }
      writeBox(FF) {
        if (this.offsets.set(FF, this.writer.getPos()), FF.contents && !FF.children) this.writeBoxHeader(FF, FF.size ?? FF.contents.byteLength + 8), this.writer.write(FF.contents);
        else {
          const cF = this.writer.getPos();
          if (this.writeBoxHeader(FF, 0), FF.contents && this.writer.write(FF.contents), FF.children)
            for (const sF of FF.children) sF && this.writeBox(sF);
          const IF = this.writer.getPos(),
            KF = FF.size ?? IF - cF;
          this.writer.seek(cF), this.writeBoxHeader(FF, KF), this.writer.seek(IF)
        }
      }
      writeBoxHeader(FF, cF) {
        this.writeU32(FF.largeSize ? 1 : cF), this.writeAscii(FF.type), FF.largeSize && this.writeU64(cF)
      }
      measureBoxHeader(FF) {
        return 8 + (FF.largeSize ? 8 : 0)
      }
      patchBox(FF) {
        const cF = this.offsets.get(FF);
        (0, iF.O)(void 0 !== cF);
        const IF = this.writer.getPos();
        this.writer.seek(cF), this.writeBox(FF), this.writer.seek(IF)
      }
      measureBox(FF) {
        if (FF.contents && !FF.children) {
          return this.measureBoxHeader(FF) + FF.contents.byteLength
        } {
          let cF = this.measureBoxHeader(FF);
          if (FF.contents && (cF += FF.contents.byteLength), FF.children)
            for (const IF of FF.children) IF && (cF += this.measureBox(IF));
          return cF
        }
      }
    }
    const tF = new Uint8Array(8),
      RF = new DataView(tF.buffer),
      pF = FF => [(FF % 256 + 256) % 256],
      fF = FF => (RF.setUint16(0, FF, !1), [tF[0], tF[1]]),
      MF = FF => (RF.setInt16(0, FF, !1), [tF[0], tF[1]]),
      eF = FF => (RF.setUint32(0, FF, !1), [tF[1], tF[2], tF[3]]),
      DF = FF => (RF.setUint32(0, FF, !1), [tF[0], tF[1], tF[2], tF[3]]),
      LF = FF => (RF.setInt32(0, FF, !1), [tF[0], tF[1], tF[2], tF[3]]),
      CF = FF => (RF.setUint32(0, Math.floor(FF / 2 ** 32), !1), RF.setUint32(4, FF, !1), [tF[0], tF[1], tF[2], tF[3], tF[4], tF[5], tF[6], tF[7]]),
      xF = FF => (RF.setInt32(0, Math.floor(FF / 2 ** 32), !1), RF.setUint32(4, FF, !1), [tF[0], tF[1], tF[2], tF[3], tF[4], tF[5], tF[6], tF[7]]),
      aF = FF => (RF.setInt16(0, 256 * FF, !1), [tF[0], tF[1]]),
      qF = FF => (RF.setInt32(0, 65536 * FF, !1), [tF[0], tF[1], tF[2], tF[3]]),
      PF = FF => (RF.setInt32(0, 2 ** 30 * FF, !1), [tF[0], tF[1], tF[2], tF[3]]),
      TF = (FF, cF) => {
        const IF = [];
        let KF = FF;
        do {
          let FF = 127 & KF;
          KF >>= 7, IF.length > 0 && (FF |= 128), IF.push(FF), void 0 !== cF && cF--
        } while (KF > 0 || cF);
        return IF.reverse()
      },
      dF = function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const IF = Array(FF.length).fill(null).map(((cF, IF) => FF.charCodeAt(IF)));
        return cF && IF.push(0), IF
      },
      XF = FF => [qF(FF[0]), qF(FF[1]), PF(FF[2]), qF(FF[3]), qF(FF[4]), PF(FF[5]), qF(FF[6]), qF(FF[7]), PF(FF[8])],
      yF = (FF, cF, IF) => ({
        type: FF,
        contents: cF && new Uint8Array(cF.flat(10)),
        children: IF
      }),
      lF = (FF, cF, IF, KF, sF) => yF(FF, [pF(cF), eF(IF), KF ?? []], sF),
      HF = () => yF("styp", [dF("iso5"), DF(0), dF("iso5"), dF("iso6"), dF("mp41"), dF("cmfc"), dF("dash")]),
      OF = (FF, cF) => {
        const IF = Math.max(0, FF.minWrittenTimestamp);
        let KF = Math.max(0, FF.maxWrittenEndTimestamp - IF);
        return Number.isFinite(KF) || (KF = 0), lF("sidx", 1, 0, [DF(1), DF(rI), CF(kI(IF, rI)), CF(0), fF(0), fF(1), DF(2147483647 & cF), DF(kI(KF, rI)), DF(0)])
      },
      UF = FF => ({
        type: "mdat",
        largeSize: FF
      }),
      hF = FF => yF("moov", void 0, [mF(FF.creationTime, FF.trackDatas), ...FF.trackDatas.map((cF => nF(cF, FF.creationTime))), FF.isFragmented ? ac(FF.trackDatas) : null, Zc(FF)]),
      mF = (FF, cF) => {
        const IF = Math.max(0, ...cF.map((FF => Math.max(0, kI(QI(FF), rI) + kI(FF.startTimestampOffset ?? 0, rI))))),
          KF = Math.max(0, ...cF.map((FF => FF.track.id))) + 1,
          sF = !(0, iF.ec)(FF) || !(0, iF.ec)(IF),
          AF = sF ? CF : DF;
        return lF("mvhd", +sF, 0, [AF(FF), AF(FF), DF(rI), AF(IF), qF(1), aF(1), Array(10).fill(0), XF(iF.r), Array(24).fill(0), DF(KF)])
      },
      nF = (FF, cF) => {
        const IF = GI(FF),
          KF = null !== FF.startTimestampOffset && 0 !== FF.startTimestampOffset;
        return yF("trak", void 0, [ZF(FF, cF), KF ? jF(FF) : null, NF(FF, cF), void 0 !== IF.name ? yF("udta", void 0, [yF("name", [...iF.md.encode(IF.name)])]) : null])
      },
      ZF = (FF, cF) => {
        const IF = Math.max(0, kI(QI(FF), rI) + kI(FF.startTimestampOffset ?? 0, rI)),
          KF = !(0, iF.ec)(cF) || !(0, iF.ec)(IF),
          sF = KF ? CF : DF;
        let AF;
        if ("video" === FF.type && FF.track.metadata.transformationMatrix) AF = FF.track.metadata.transformationMatrix;
        else if ("video" === FF.type) {
          const {
            rotation: cF,
            flip: IF
          } = FF.track.metadata, KF = (0, iF.wc)((0, iF.Mc)(cF ?? 0), (0, iF.Vc)(IF ? -1 : 1, 1));
          AF = (0, iF.Z)(KF, FF.info.width, FF.info.height)
        } else AF = iF.r;
        let uF = 2;
        !1 !== FF.track.metadata.disposition?.default && (uF |= 1);
        const bF = "video" === FF.type ? 0 : "audio" === FF.type ? 1 : "subtitle" === FF.type ? 2 : (0, iF.M)(FF);
        return lF("tkhd", +KF, uF, [sF(cF), sF(cF), DF(FF.track.id), DF(0), sF(IF), Array(8).fill(0), fF(0), fF(bF), aF("audio" === FF.type ? 1 : 0), fF(0), XF(AF), qF("video" === FF.type ? FF.info.width : 0), qF("video" === FF.type ? FF.info.height : 0)])
      },
      jF = FF => {
        const cF = FF.startTimestampOffset;
        if ((0, iF.O)(null !== cF), cF > 0) {
          const IF = kI(cF, rI),
            KF = kI(QI(FF), rI),
            sF = !(0, iF.ec)(IF) || !(0, iF.ec)(KF),
            AF = sF ? CF : DF,
            uF = sF ? xF : LF;
          return yF("edts", void 0, [lF("elst", sF ? 1 : 0, 0, [DF(2), AF(IF), uF(-1), qF(1), AF(KF), uF(0), qF(1)])])
        } {
          const IF = kI(-cF, FF.timescale),
            KF = Math.max(0, kI(QI(FF), rI) + kI(cF, rI)),
            sF = !(0, iF.Vb)(IF) || !(0, iF.ec)(KF),
            AF = sF ? CF : DF,
            uF = sF ? xF : LF;
          return yF("edts", void 0, [lF("elst", sF ? 1 : 0, 0, [DF(1), AF(KF), uF(IF), qF(1)])])
        }
      },
      NF = (FF, cF) => yF("mdia", void 0, [wF(FF, cF), WF(!0, EF[FF.type], gF[FF.type]), vF(FF)]),
      wF = (FF, cF) => {
        const IF = kI(QI(FF), FF.timescale),
          KF = !(0, iF.ec)(cF) || !(0, iF.ec)(IF),
          sF = KF ? CF : DF;
        return lF("mdhd", +KF, 0, [sF(cF), sF(cF), DF(FF.timescale), sF(IF), fF(uI(FF.track.metadata.languageCode ?? iF.F)), fF(0)])
      },
      EF = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      gF = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      WF = function(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return lF("hdlr", 0, 0, [FF ? dF("mhlr") : DF(0), dF(cF), dF(KF), DF(0), DF(0), dF(IF, !0)])
      },
      vF = FF => yF("minf", void 0, [Fc[FF.type](), cc(), sc(FF)]),
      Fc = {
        video: () => lF("vmhd", 0, 1, [fF(0), fF(0), fF(0), fF(0)]),
        audio: () => lF("smhd", 0, 0, [fF(0), fF(0)]),
        subtitle: () => lF("nmhd", 0, 0)
      },
      cc = () => yF("dinf", void 0, [Ic()]),
      Ic = () => lF("dref", 0, 0, [DF(1)], [Kc()]),
      Kc = () => lF("url ", 0, 1),
      sc = FF => {
        const cF = FF.compositionTimeOffsetTable.length > 1 || FF.compositionTimeOffsetTable.some((FF => 0 !== FF.sampleCompositionTimeOffset));
        return yF("stbl", void 0, [Ac(FF), fc(FF), cF ? Cc(FF) : null, cF ? xc(FF) : null, ec(FF), Dc(FF), Lc(FF), Mc(FF)])
      },
      Ac = FF => {
        let cF;
        if ("video" === FF.type) cF = uc(FI(FF.track.source._codec, FF.info.decoderConfig.codec), FF);
        else if ("audio" === FF.type) {
          const IF = II(FF.track.source._codec, FF.info.decoderConfig.codec, FF.muxer.isQuickTime);
          (0, iF.O)(IF), cF = Gc(IF, FF)
        } else "subtitle" === FF.type && (cF = pc(sI[FF.track.source._codec], FF));
        return (0, iF.O)(cF), lF("stsd", 0, 0, [DF(1)], [cF])
      },
      uc = (FF, cF) => yF(FF, [Array(6).fill(0), fF(1), fF(0), fF(0), Array(12).fill(0), fF(cF.info.width), fF(cF.info.height), DF(4718592), DF(4718592), DF(0), fF(1), pF(SF.b.length), dF(SF.b), Array(31 - SF.b.length).fill(0), fF(cF.info.hasAlphaChannel ? 32 : 24), MF(65535)], [cI[cF.track.source._codec]?.(cF) ?? null, bc(cF), (0, iF.ib)(cF.info.decoderConfig.colorSpace) ? null : oc(cF), ic(cF)]),
      ic = FF => 0 === FF.avgBitrate && 0 === FF.maxBitrate ? null : yF("btrt", [DF(0), DF(FF.maxBitrate), DF(FF.avgBitrate)]),
      bc = FF => FF.info.pixelAspectRatio.num === FF.info.pixelAspectRatio.den ? null : yF("pasp", [DF(FF.info.pixelAspectRatio.num), DF(FF.info.pixelAspectRatio.den)]),
      oc = FF => {
        const cF = FF.info.decoderConfig.colorSpace;
        return yF("colr", [dF(FF.muxer.isQuickTime ? "nclc" : "nclx"), fF(null != cF?.primaries ? iF.h[cF.primaries] : 2), fF(null != cF?.transfer ? iF.y[cF.transfer] : 2), fF(null != cF?.matrix ? iF.u[cF.matrix] : 2), FF.muxer.isQuickTime ? [] : pF((cF?.fullRange ? 1 : 0) << 7)])
      },
      rc = FF => {
        if (!FF.info.decoderConfig) return null;
        const cF = FF.info.decoderConfig,
          IF = cF.codec.split("."),
          KF = Number(IF[1]),
          sF = Number(IF[2]),
          AF = (Number(IF[3]) << 4) + ((IF[4] ? Number(IF[4]) : 1) << 1) + (IF[8] ? Number(IF[8]) : Number(cF.colorSpace?.fullRange ?? 0)),
          uF = IF[5] ? Number(IF[5]) : cF.colorSpace?.primaries ? iF.h[cF.colorSpace.primaries] : 1,
          bF = IF[6] ? Number(IF[6]) : cF.colorSpace?.transfer ? iF.y[cF.colorSpace.transfer] : 1,
          oF = IF[7] ? Number(IF[7]) : cF.colorSpace?.matrix ? iF.u[cF.colorSpace.matrix] : 1;
        return lF("vpcC", 1, 0, [pF(KF), pF(sF), pF(AF), pF(uF), pF(bF), pF(oF), fF(0)])
      },
      Gc = (FF, cF) => {
        let IF, KF = 0,
          AF = 16;
        const uF = sF.o.includes(cF.track.source._codec);
        if (uF) {
          const FF = cF.track.source._codec,
            {
              sampleSize: IF
            } = (0, sF.O)(FF);
          AF = 8 * IF, AF > 16 && (KF = 1)
        }
        if (cF.muxer.isQuickTime && (KF = 1), 0 === KF) IF = [Array(6).fill(0), fF(1), fF(KF), fF(0), DF(0), fF(cF.info.numberOfChannels), fF(AF), fF(0), fF(0), fF(cF.info.sampleRate < 65536 ? cF.info.sampleRate : 0), fF(0)];
        else {
          const FF = uF ? 0 : -2;
          IF = [Array(6).fill(0), fF(1), fF(KF), fF(0), DF(0), fF(cF.info.numberOfChannels), fF(Math.min(AF, 16)), MF(FF), fF(0), fF(cF.info.sampleRate < 65536 ? cF.info.sampleRate : 0), fF(0), uF ? [DF(1), DF(AF / 8), DF(cF.info.numberOfChannels * AF / 8)] : [DF(0), DF(0), DF(0)], DF(2)]
        }
        return yF(FF, IF, [KI(cF.track.source._codec, cF.muxer.isQuickTime)?.(cF) ?? null, ic(cF)])
      },
      kc = FF => {
        let cF;
        switch (FF.track.source._codec) {
          case "aac":
            cF = 64;
            break;
          case "mp3":
            cF = 107;
            break;
          case "vorbis":
            cF = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${FF.track.source._codec}`)
        }
        let IF = [...pF(cF), ...pF(21), ...eF(0), ...DF(FF.maxBitrate), ...DF(FF.avgBitrate)];
        if (FF.info.decoderConfig.description) {
          const cF = (0, iF.td)(FF.info.decoderConfig.description);
          IF = [...IF, ...pF(5), ...TF(cF.byteLength), ...cF]
        }
        return IF = [...fF(1), ...pF(0), ...pF(4), ...TF(IF.length), ...IF, ...pF(6), ...pF(1), ...pF(2)], IF = [...pF(3), ...TF(IF.length), ...IF], lF("esds", 0, 0, IF)
      },
      Qc = FF => yF("wave", void 0, [Yc(FF), zc(FF), yF("\0\0\0\0")]),
      Yc = FF => yF("frma", [dF(II(FF.track.source._codec, FF.info.decoderConfig.codec, FF.muxer.isQuickTime))]),
      zc = FF => {
        const {
          littleEndian: cF
        } = (0, sF.O)(FF.track.source._codec);
        return yF("enda", [fF(+cF)])
      },
      Bc = FF => {
        let cF = FF.info.numberOfChannels,
          IF = 3840,
          KF = FF.info.sampleRate,
          sF = 0,
          AF = 0,
          uF = new Uint8Array(0);
        const bF = FF.info.decoderConfig?.description;
        if (bF) {
          (0, iF.O)(bF.byteLength >= 18);
          const FF = (0, iF.td)(bF),
            oF = (0, zF.hb)(FF);
          cF = oF.outputChannelCount, IF = oF.preSkip, KF = oF.inputSampleRate, sF = oF.outputGain, AF = oF.channelMappingFamily, oF.channelMappingTable && (uF = oF.channelMappingTable)
        }
        return yF("dOps", [pF(0), pF(cF), fF(IF), DF(KF), MF(sF), pF(AF), ...uF])
      },
      Jc = FF => {
        const cF = FF.info.decoderConfig?.description;
        (0, iF.O)(cF);
        const IF = (0, iF.td)(cF);
        return lF("dfLa", 0, 0, [...IF.subarray(4)])
      },
      Sc = FF => {
        const {
          littleEndian: cF,
          sampleSize: IF
        } = (0, sF.O)(FF.track.source._codec);
        return lF("pcmC", 0, 0, [pF(+cF), pF(8 * IF)])
      },
      Vc = FF => {
        (0, iF.O)(FF.info.primingPacket);
        const cF = (0, zF.X)(FF.info.primingPacket.data);
        if (!cF) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const IF = new Uint8Array(3),
          KF = new BF.d(IF);
        return KF.writeBits(2, cF.fscod), KF.writeBits(5, cF.bsid), KF.writeBits(3, cF.bsmod), KF.writeBits(3, cF.acmod), KF.writeBits(1, cF.lfeon), KF.writeBits(5, cF.bitRateCode), KF.writeBits(5, 0), yF("dac3", [...IF])
      },
      tc = FF => {
        (0, iF.O)(FF.info.primingPacket);
        const cF = (0, zF.ab)(FF.info.primingPacket.data);
        if (!cF) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let IF = 16;
        for (const uF of cF.substreams) IF += 23, uF.numDepSub > 0 ? IF += 9 : IF += 1;
        const KF = Math.ceil(IF / 8),
          sF = new Uint8Array(KF),
          AF = new BF.d(sF);
        AF.writeBits(13, cF.dataRate), AF.writeBits(3, cF.substreams.length - 1);
        for (const uF of cF.substreams) AF.writeBits(2, uF.fscod), AF.writeBits(5, uF.bsid), AF.writeBits(1, 0), AF.writeBits(1, 0), AF.writeBits(3, uF.bsmod), AF.writeBits(3, uF.acmod), AF.writeBits(1, uF.lfeon), AF.writeBits(3, 0), AF.writeBits(4, uF.numDepSub), uF.numDepSub > 0 ? AF.writeBits(9, uF.chanLoc) : AF.writeBits(1, 0);
        return yF("dec3", [...sF])
      },
      Rc = FF => {
        (0, iF.O)(FF.info.primingPacket);
        const cF = (0, zF.$)(FF.info.primingPacket.data);
        if (!cF) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return yF("ddts", [...(0, zF.s)(cF)])
      },
      pc = (FF, cF) => yF(FF, [Array(6).fill(0), fF(1)], [AI[cF.track.source._codec](cF), ic(cF)]),
      fc = FF => lF("stts", 0, 0, [DF(FF.timeToSampleTable.length), FF.timeToSampleTable.map((FF => [DF(FF.sampleCount), DF(FF.sampleDelta)]))]),
      Mc = FF => {
        if (FF.samples.every((FF => "key" === FF.type))) return null;
        const cF = [...FF.samples.entries()].filter((FF => {
          let [, cF] = FF;
          return "key" === cF.type
        }));
        return lF("stss", 0, 0, [DF(cF.length), cF.map((FF => {
          let [cF] = FF;
          return DF(cF + 1)
        }))])
      },
      ec = FF => lF("stsc", 0, 0, [DF(FF.compactlyCodedChunkTable.length), FF.compactlyCodedChunkTable.map((FF => [DF(FF.firstChunk), DF(FF.samplesPerChunk), DF(1)]))]),
      Dc = FF => {
        if ("audio" === FF.type && FF.info.requiresPcmTransformation) {
          const {
            sampleSize: cF
          } = (0, sF.O)(FF.track.source._codec);
          return lF("stsz", 0, 0, [DF(cF * FF.info.numberOfChannels), DF(FF.samples.reduce(((cF, IF) => cF + kI(IF.duration, FF.timescale)), 0))])
        }
        return lF("stsz", 0, 0, [DF(0), DF(FF.samples.length), FF.samples.map((FF => DF(FF.size)))])
      },
      Lc = FF => FF.finalizedChunks.length > 0 && (0, iF.nc)(FF.finalizedChunks).offset >= 2 ** 32 ? lF("co64", 0, 0, [DF(FF.finalizedChunks.length), FF.finalizedChunks.map((FF => CF(FF.offset)))]) : lF("stco", 0, 0, [DF(FF.finalizedChunks.length), FF.finalizedChunks.map((FF => DF(FF.offset)))]),
      Cc = FF => lF("ctts", 1, 0, [DF(FF.compositionTimeOffsetTable.length), FF.compositionTimeOffsetTable.map((FF => [DF(FF.sampleCount), LF(FF.sampleCompositionTimeOffset)]))]),
      xc = FF => {
        let cF = 1 / 0,
          IF = -1 / 0,
          KF = 1 / 0,
          sF = -1 / 0;
        (0, iF.O)(FF.compositionTimeOffsetTable.length > 0), (0, iF.O)(FF.samples.length > 0);
        for (let uF = 0; uF < FF.compositionTimeOffsetTable.length; uF++) {
          const KF = FF.compositionTimeOffsetTable[uF];
          cF = Math.min(cF, KF.sampleCompositionTimeOffset), IF = Math.max(IF, KF.sampleCompositionTimeOffset)
        }
        for (let uF = 0; uF < FF.samples.length; uF++) {
          const cF = FF.samples[uF];
          KF = Math.min(KF, kI(cF.timestamp, FF.timescale)), sF = Math.max(sF, kI(cF.timestamp + cF.duration, FF.timescale))
        }
        const AF = Math.max(-cF, 0);
        return sF >= 2 ** 31 ? null : lF("cslg", 0, 0, [LF(AF), LF(cF), LF(IF), LF(KF), LF(sF)])
      },
      ac = FF => yF("mvex", void 0, FF.map(qc)),
      qc = FF => lF("trex", 0, 0, [DF(FF.track.id), DF(1), DF(0), DF(0), DF(0)]),
      Pc = (FF, cF) => yF("moof", void 0, [Tc(FF), ...cF.map(Xc)]),
      Tc = FF => lF("mfhd", 0, 0, [DF(FF)]),
      dc = FF => {
        let cF = 0,
          IF = 0;
        const KF = "delta" === FF.type;
        return IF |= +KF, cF |= KF ? 1 : 2, cF << 24 | IF << 16
      },
      Xc = FF => yF("traf", void 0, [yc(FF), lc(FF), Hc(FF)]),
      yc = FF => {
        (0, iF.O)(FF.currentChunk);
        let cF = 0;
        cF |= 8, cF |= 16, cF |= 32, cF |= 131072;
        const IF = FF.currentChunk.samples[1] ?? FF.currentChunk.samples[0],
          KF = {
            duration: IF.timescaleUnitsToNextSample,
            size: IF.size,
            flags: dc(IF)
          };
        return lF("tfhd", 0, 131128, [DF(FF.track.id), DF(KF.duration), DF(KF.size), DF(KF.flags)])
      },
      lc = FF => ((0, iF.O)(FF.currentChunk), lF("tfdt", 1, 0, [CF(kI(FF.currentChunk.startTimestamp, FF.timescale))])),
      Hc = FF => {
        (0, iF.O)(FF.currentChunk);
        const cF = FF.currentChunk.samples.map((FF => FF.timescaleUnitsToNextSample)),
          IF = FF.currentChunk.samples.map((FF => FF.size)),
          KF = FF.currentChunk.samples.map(dc),
          sF = FF.currentChunk.samples.map((cF => kI(cF.timestamp - cF.decodeTimestamp, FF.timescale))),
          AF = new Set(cF),
          uF = new Set(IF),
          bF = new Set(KF),
          oF = new Set(sF),
          rF = 2 === bF.size && KF[0] !== KF[1],
          GF = AF.size > 1,
          kF = uF.size > 1,
          QF = !rF && bF.size > 1,
          YF = oF.size > 1 || [...oF].some((FF => 0 !== FF));
        let zF = 0;
        return zF |= 1, zF |= 4 * +rF, zF |= 256 * +GF, zF |= 512 * +kF, zF |= 1024 * +QF, zF |= 2048 * +YF, lF("trun", 1, zF, [DF(FF.currentChunk.samples.length), DF(FF.currentChunk.offset - FF.currentChunk.moofOffset || 0), rF ? DF(KF[0]) : [], FF.currentChunk.samples.map(((FF, AF) => [GF ? DF(cF[AF]) : [], kF ? DF(IF[AF]) : [], QF ? DF(KF[AF]) : [], YF ? LF(sF[AF]) : []]))])
      },
      Oc = FF => lF("tfra", 1, 0, [DF(FF.track.id), DF(63), DF(FF.finalizedChunks.length), FF.finalizedChunks.map((cF => [CF(kI(cF.samples[0].timestamp, FF.timescale)), CF(cF.moofOffset), DF(cF.trafIndex + 1), DF(1), DF(1)]))]),
      Uc = () => lF("mfro", 0, 0, [DF(0)]),
      hc = () => yF("vtte"),
      mc = (FF, cF, IF, KF, sF) => yF("vttc", void 0, [null !== sF ? yF("vsid", [LF(sF)]) : null, null !== IF ? yF("iden", [...iF.md.encode(IF)]) : null, null !== cF ? yF("ctim", [...iF.md.encode((0, JF.e)(cF))]) : null, null !== KF ? yF("sttg", [...iF.md.encode(KF)]) : null, yF("payl", [...iF.md.encode(FF)])]),
      nc = FF => yF("vtta", [...iF.md.encode(FF)]),
      Zc = FF => {
        const cF = [],
          IF = FF.format._options.metadataFormat ?? "auto",
          KF = FF.output._metadataTags;
        if ("mdir" === IF || "auto" === IF && !FF.isQuickTime) {
          const FF = gc(KF);
          FF && cF.push(FF)
        } else if ("mdta" === IF) {
          const FF = Wc(KF);
          FF && cF.push(FF)
        } else("udta" === IF || "auto" === IF && FF.isQuickTime) && jc(cF, FF.output._metadataTags);
        return 0 === cF.length ? null : yF("udta", void 0, cF)
      },
      jc = (FF, cF) => {
        for (const {
            key: IF,
            value: KF
          }
          of(0, iF.kc)(cF)) switch (IF) {
          case "title":
            FF.push(Nc("\xa9nam", KF));
            break;
          case "description":
            FF.push(Nc("\xa9des", KF));
            break;
          case "artist":
            FF.push(Nc("\xa9ART", KF));
            break;
          case "album":
            FF.push(Nc("\xa9alb", KF));
            break;
          case "albumArtist":
            FF.push(Nc("albr", KF));
            break;
          case "genre":
            FF.push(Nc("\xa9gen", KF));
            break;
          case "date":
            FF.push(Nc("\xa9day", KF.toISOString().slice(0, 10)));
            break;
          case "comment":
            FF.push(Nc("\xa9cmt", KF));
            break;
          case "lyrics":
            FF.push(Nc("\xa9lyr", KF));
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
            (0, iF.M)(IF)
        }
        if (cF.raw)
          for (const IF in cF.raw) {
            const KF = cF.raw[IF];
            null == KF || 4 !== IF.length || FF.some((FF => FF.type === IF)) || ("string" === typeof KF ? FF.push(Nc(IF, KF)) : KF instanceof Uint8Array && FF.push(yF(IF, Array.from(KF))))
          }
      },
      Nc = (FF, cF) => {
        const IF = iF.md.encode(cF);
        return yF(FF, [fF(IF.length), fF(uI("und")), Array.from(IF)])
      },
      wc = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      Ec = (FF, cF) => {
        const IF = [];
        for (const {
            key: KF,
            value: sF
          }
          of(0, iF.kc)(FF)) switch (KF) {
          case "title":
            IF.push({
              key: cF ? "title" : "\xa9nam",
              value: vc(sF)
            });
            break;
          case "description":
            IF.push({
              key: cF ? "description" : "\xa9des",
              value: vc(sF)
            });
            break;
          case "artist":
            IF.push({
              key: cF ? "artist" : "\xa9ART",
              value: vc(sF)
            });
            break;
          case "album":
            IF.push({
              key: cF ? "album" : "\xa9alb",
              value: vc(sF)
            });
            break;
          case "albumArtist":
            IF.push({
              key: cF ? "album_artist" : "aART",
              value: vc(sF)
            });
            break;
          case "comment":
            IF.push({
              key: cF ? "comment" : "\xa9cmt",
              value: vc(sF)
            });
            break;
          case "genre":
            IF.push({
              key: cF ? "genre" : "\xa9gen",
              value: vc(sF)
            });
            break;
          case "beatsPerMinute":
            cF || IF.push({
              key: "tmpo",
              value: yF("data", [DF(21), DF(0), fF(sF)])
            });
            break;
          case "lyrics":
            IF.push({
              key: cF ? "lyrics" : "\xa9lyr",
              value: vc(sF)
            });
            break;
          case "date":
            IF.push({
              key: cF ? "date" : "\xa9day",
              value: vc(sF.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const FF of sF) "coverFront" === FF.kind && IF.push({
              key: "covr",
              value: yF("data", [DF(wc[FF.mimeType] ?? 0), DF(0), Array.from(FF.data)])
            });
            break;
          case "trackNumber":
            if (cF) {
              const cF = void 0 !== FF.tracksTotal ? `${sF}/${FF.tracksTotal}` : sF.toString();
              IF.push({
                key: "track",
                value: vc(cF)
              })
            } else IF.push({
              key: "trkn",
              value: yF("data", [DF(0), DF(0), fF(0), fF(sF), fF(FF.tracksTotal ?? 0), fF(0)])
            });
            break;
          case "discNumber":
            cF || IF.push({
              key: "disc",
              value: yF("data", [DF(0), DF(0), fF(0), fF(sF), fF(FF.discsTotal ?? 0), fF(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, iF.M)(KF)
        }
        if (FF.raw)
          for (const KF in FF.raw) {
            const sF = FF.raw[KF];
            null == sF || !cF && 4 !== KF.length || IF.some((FF => FF.key === KF)) || ("string" === typeof sF ? IF.push({
              key: KF,
              value: vc(sF)
            }) : sF instanceof Uint8Array ? IF.push({
              key: KF,
              value: yF("data", [DF(0), DF(0), Array.from(sF)])
            }) : sF instanceof QF.h && IF.push({
              key: KF,
              value: yF("data", [DF(wc[sF.mimeType] ?? 0), DF(0), Array.from(sF.data)])
            }))
          }
        return IF
      },
      gc = FF => {
        const cF = Ec(FF, !1);
        return 0 === cF.length ? null : lF("meta", 0, 0, void 0, [WF(!1, "mdir", "", "appl"), yF("ilst", void 0, cF.map((FF => yF(FF.key, void 0, [FF.value]))))])
      },
      Wc = FF => {
        const cF = Ec(FF, !0);
        return 0 === cF.length ? null : yF("meta", void 0, [WF(!1, "mdta", ""), lF("keys", 0, 0, [DF(cF.length)], cF.map((FF => yF("mdta", [...iF.md.encode(FF.key)])))), yF("ilst", void 0, cF.map(((FF, cF) => {
          const IF = String.fromCharCode(...DF(cF + 1));
          return yF(IF, void 0, [FF.value])
        })))])
      },
      vc = FF => yF("data", [DF(1), DF(0), ...iF.md.encode(FF)]),
      FI = (FF, cF) => {
        switch (FF) {
          case "avc":
            return cF.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return cF
        }
      },
      cI = {
        avc: FF => FF.info.decoderConfig && yF("avcC", [...(0, iF.td)(FF.info.decoderConfig.description)]),
        hevc: FF => FF.info.decoderConfig && yF("hvcC", [...(0, iF.td)(FF.info.decoderConfig.description)]),
        vp8: rc,
        vp9: rc,
        av1: FF => yF("av1C", (0, sF.H)(FF.info.decoderConfig.codec)),
        prores: null
      },
      II = (FF, cF, IF) => {
        switch (FF) {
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
            return cF
        }
        if (IF) switch (FF) {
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
        } else switch (FF) {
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
      KI = (FF, cF) => {
        switch (FF) {
          case "aac":
          case "mp3":
          case "vorbis":
            return kc;
          case "opus":
            return Bc;
          case "flac":
            return Jc;
          case "ac3":
            return Vc;
          case "eac3":
            return tc;
          case "dts":
            return Rc
        }
        if (cF) switch (FF) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return Qc
        } else switch (FF) {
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
            return Sc
        }
        return null
      },
      sI = {
        webvtt: "wvtt"
      },
      AI = {
        webvtt: FF => yF("vttC", [...iF.md.encode(FF.info.config.description)])
      },
      uI = FF => {
        (0, iF.O)(3 === FF.length);
        let cF = 0;
        for (let IF = 0; IF < 3; IF++) cF <<= 5, cF += FF.charCodeAt(IF) - 96;
        return cF
      };
    var iI = IF(43082),
      bI = IF(43087);
    const oI = FF => {
        const cF = FF.filePos,
          IF = rF(FF, 9),
          KF = new BF.d(IF);
        if (4095 !== KF.readBits(12)) return null;
        KF.skipBits(1);
        if (0 !== KF.readBits(2)) return null;
        const sF = KF.readBits(1),
          AF = KF.readBits(2) + 1,
          uF = KF.readBits(4);
        if (15 === uF) return null;
        KF.skipBits(1);
        const iF = KF.readBits(3);
        if (0 === iF) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        KF.skipBits(1), KF.skipBits(1), KF.skipBits(1), KF.skipBits(1);
        const bF = KF.readBits(13);
        KF.skipBits(11);
        const oF = KF.readBits(2) + 1;
        if (1 !== oF) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let GF = null;
        return 1 === sF ? FF.filePos -= 2 : GF = KF.readBits(16), {
          objectType: AF,
          samplingFrequencyIndex: uF,
          channelConfiguration: iF,
          frameLength: bF,
          numberOfAacFrames: oF,
          crcCheck: GF,
          startPos: cF
        }
      },
      rI = 57600,
      GI = FF => {
        const cF = {},
          IF = FF.track;
        return void 0 !== IF.metadata.name && (cF.name = IF.metadata.name), cF
      },
      kI = function(FF, cF) {
        const IF = FF * cF;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(IF) : IF
      },
      QI = FF => {
        if (0 === FF.samples.length) return 0;
        let cF = 1 / 0,
          IF = -1 / 0;
        for (let KF = 0; KF < FF.samples.length; KF++) {
          const sF = FF.samples[KF];
          sF.timestamp < cF && (cF = sF.timestamp), sF.timestamp + sF.duration > IF && (IF = sF.timestamp + sF.duration)
        }
        return cF === 1 / 0 ? 0 : IF - cF
      };
    class YI extends YF {
      constructor(FF, cF) {
        super(FF), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new bI.c, this.auxWriter = new iI.e(this.auxTarget, !1), this.auxBoxWriter = new VF(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, iF.Fc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = cF, this.formatOptions = {
          ...cF._options
        }, this.isQuickTime = cF instanceof yI, this.isCmaf = cF instanceof XI, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (cF instanceof XI ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const FF = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((FF => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : FF instanceof bI.c)), this.boxWriter = new VF(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof bI.c && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const FF = await this.output._getInitTarget(),
            cF = new iI.e(FF, !0);
          cF.start(), this.initWriter = cF, this.initBoxWriter = new VF(cF)
        }
        const cF = this.output.tracks.some((FF => FF.isVideoTrack() && "avc" === FF.source._codec));
        {
          const FF = this.initBoxWriter ?? this.boxWriter;
          if ((0, iF.O)(FF), this.formatOptions.onFtyp && FF.writer.startTrackingWrites(), FF.writeBox((FF => {
              const cF = 512;
              return FF.isQuickTime ? yF("ftyp", [dF("qt  "), DF(cF), dF("qt  ")]) : FF.fragmented ? FF.cmaf ? yF("ftyp", [dF("iso5"), DF(cF), dF("iso5"), dF("iso6"), dF("mp41"), dF("cmfc"), dF("dash")]) : yF("ftyp", [dF("iso5"), DF(cF), dF("iso5"), dF("iso6"), dF("mp41")]) : yF("ftyp", [dF("isom"), DF(cF), dF("isom"), FF.holdsAvc ? dF("avc1") : [], dF("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: cF,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: cF,
              start: IF
            } = FF.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(cF, IF)
          }
          this.ftypSize = FF.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const IF of this.output.tracks)
            if (void 0 === IF.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, iF.O)(this.writer), (0, iF.O)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = UF(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const IF of this.output.tracks) IF.isVideoTrack() && IF.metadata.decoderConfig ? this.getVideoTrackData(IF, IF.metadata.primingPacket ?? null, {
          decoderConfig: IF.metadata.decoderConfig
        }) : IF.isAudioTrack() && IF.metadata.decoderConfig && this.getAudioTrackData(IF, IF.metadata.primingPacket ?? null, {
          decoderConfig: IF.metadata.decoderConfig
        });
        FF()
      }
      allTracksAreKnown() {
        for (const FF of this.output.tracks)
          if (!FF.source._closed && !this.trackDatas.some((cF => cF.track === FF))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const FF = this.trackDatas.map((FF => {
          if ("video" === FF.type) return FF.info.decoderConfig.codec;
          if ("audio" === FF.type) return FF.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [FF.track.source._codec]
        }));
        return (FF => {
          let cF = (FF.hasVideo ? "video/" : FF.hasAudio ? "audio/" : "application/") + (FF.isQuickTime ? "quicktime" : "mp4");
          FF.codecStrings.length > 0 && (cF += `; codecs="${[...new Set(FF.codecStrings)].join(", ")}"`);
          return cF
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((FF => "video" === FF.type)),
          hasAudio: this.trackDatas.some((FF => "audio" === FF.type)),
          codecStrings: FF
        })
      }
      getVideoTrackData(FF, cF, IF) {
        const KF = this.trackDatas.find((cF => cF.track === FF));
        if (KF) return KF;
        (0, sF.V)(IF, FF.source._codec), (0, iF.O)(IF), (0, iF.O)(IF.decoderConfig);
        const AF = {
          ...IF.decoderConfig
        };
        (0, iF.O)(void 0 !== AF.codedWidth), (0, iF.O)(void 0 !== AF.codedHeight);
        let uF = !1;
        if ("avc" !== FF.source._codec || AF.description) {
          if ("hevc" === FF.source._codec && !AF.description) {
            if (!cF) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const FF = (0, zF.L)(cF.data);
            if (!FF) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            AF.description = (0, zF.pb)(FF), uF = !0
          }
        } else {
          if (!cF) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const FF = (0, zF.H)(cF.data);
          if (!FF) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          AF.description = (0, zF.mb)(FF), uF = !0
        }
        const bF = (0, iF.ob)(1 / (FF.metadata.frameRate ?? rI), 1e6).den,
          oF = AF.displayAspectWidth,
          rF = AF.displayAspectHeight,
          GF = void 0 === oF || void 0 === rF ? {
            num: 1,
            den: 1
          } : (0, iF.fd)({
            num: oF * AF.codedHeight,
            den: rF * AF.codedWidth
          }),
          kF = "ap4h" === AF.codec || "ap4x" === AF.codec,
          QF = {
            muxer: this,
            track: FF,
            type: "video",
            info: {
              width: AF.codedWidth,
              height: AF.codedHeight,
              pixelAspectRatio: GF,
              decoderConfig: AF,
              requiresAnnexBTransformation: uF,
              hasAlphaChannel: kF
            },
            timescale: bF,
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
            avgBitrate: FF.source._nominalBitrate ?? FF.metadata.averageBitrate ?? 0,
            maxBitrate: FF.source._nominalBitrate ?? FF.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(QF), this.trackDatas.sort(((FF, cF) => FF.track.id - cF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), QF
      }
      getAudioTrackData(FF, cF, IF) {
        const AF = this.trackDatas.find((cF => cF.track === FF));
        if (AF) return AF;
        (0, sF.Q)(IF, FF.source._codec), (0, iF.O)(IF), (0, iF.O)(IF.decoderConfig);
        const uF = {
          ...IF.decoderConfig
        };
        let oF = !1;
        if ("aac" === FF.source._codec && !uF.description) {
          if (!cF) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const FF = oI(bF.tempFromBytes(cF.data));
          if (!FF) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const IF = KF.i[FF.samplingFrequencyIndex],
            sF = KF.e[FF.channelConfiguration];
          if (void 0 === IF || void 0 === sF) throw new Error("Invalid ADTS frame header.");
          uF.description = (0, KF.k)({
            objectType: FF.objectType,
            outputSampleRate: IF,
            outputNumberOfChannels: sF
          }), oF = !0
        }
        if (!cF) {
          if ("ac3" === FF.source._codec || "eac3" === FF.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === FF.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const rF = {
          muxer: this,
          track: FF,
          type: "audio",
          info: {
            numberOfChannels: IF.decoderConfig.numberOfChannels,
            sampleRate: IF.decoderConfig.sampleRate,
            decoderConfig: uF,
            requiresPcmTransformation: !this.isFragmented && sF.o.includes(FF.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: oF,
            primingPacket: cF
          },
          timescale: uF.sampleRate,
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
          avgBitrate: FF.source._nominalBitrate ?? FF.metadata.averageBitrate ?? 0,
          maxBitrate: FF.source._nominalBitrate ?? FF.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(rF), this.trackDatas.sort(((FF, cF) => FF.track.id - cF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), rF
      }
      getSubtitleTrackData(FF, cF) {
        const IF = this.trackDatas.find((cF => cF.track === FF));
        if (IF) return IF;
        (0, sF.U)(cF), (0, iF.O)(cF), (0, iF.O)(cF.config);
        const KF = {
          muxer: this,
          track: FF,
          type: "subtitle",
          info: {
            config: cF.config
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
          avgBitrate: FF.source._nominalBitrate ?? FF.metadata.averageBitrate ?? 0,
          maxBitrate: FF.source._nominalBitrate ?? FF.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(KF), this.trackDatas.sort(((FF, cF) => FF.track.id - cF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), KF
      }
      async addEncodedVideoPacket(FF, cF, IF) {
        const KF = await this.mutex.acquire();
        try {
          const KF = this.getVideoTrackData(FF, cF, IF);
          let sF = cF.data;
          if (KF.info.requiresAnnexBTransformation) {
            const FF = [...(0, zF.T)(sF)].map((FF => sF.subarray(FF.offset, FF.offset + FF.length)));
            if (0 === FF.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            sF = (0, zF.y)(FF, 4)
          }
          this.validateTimestamp(KF.track, cF.timestamp, "key" === cF.type);
          const AF = this.createSampleForTrack(KF, sF, cF.timestamp, cF.duration, cF.type);
          await this.registerSample(KF, AF)
        } finally {
          KF()
        }
      }
      async addEncodedAudioPacket(FF, cF, IF) {
        const KF = await this.mutex.acquire();
        try {
          const KF = this.getAudioTrackData(FF, cF, IF);
          let AF = cF.data;
          if (KF.info.requiresAdtsStripping) {
            const FF = oI(bF.tempFromBytes(AF));
            if (!FF) throw new Error("Expected ADTS frame, didn't get one.");
            const cF = null === FF.crcCheck ? 7 : 9;
            AF = AF.subarray(cF)
          }
          this.validateTimestamp(KF.track, cF.timestamp, "key" === cF.type);
          let uF = cF.timestamp,
            iF = cF.duration;
          if (KF.info.requiresPcmTransformation) {
            const FF = (0, sF.O)(KF.info.decoderConfig.codec).sampleSize * KF.info.numberOfChannels;
            if (iF = AF.byteLength / FF / KF.info.sampleRate, null !== KF.info.expectedNextPcmPacketTimestamp) {
              const FF = uF - KF.info.expectedNextPcmPacketTimestamp;
              if (FF < .01) uF = KF.info.expectedNextPcmPacketTimestamp;
              else {
                const cF = await this.padWithSilence(KF, KF.info.expectedNextPcmPacketTimestamp, FF);
                uF = KF.info.expectedNextPcmPacketTimestamp + cF
              }
            }
            KF.info.expectedNextPcmPacketTimestamp = uF + iF
          }
          const oF = this.createSampleForTrack(KF, AF, uF, iF, cF.type);
          await this.registerSample(KF, oF)
        } finally {
          KF()
        }
      }
      async padWithSilence(FF, cF, IF) {
        const KF = kI(IF, FF.timescale);
        if (IF = KF / FF.timescale, KF > 0) {
          const {
            sampleSize: AF,
            silentValue: uF
          } = (0, sF.O)(FF.info.decoderConfig.codec), iF = KF * FF.info.numberOfChannels, bF = new Uint8Array(AF * iF).fill(uF), oF = this.createSampleForTrack(FF, new Uint8Array(bF.buffer), cF, IF, "key");
          await this.registerSample(FF, oF)
        }
        return IF
      }
      async addSubtitleCue(FF, cF, IF) {
        const KF = await this.mutex.acquire();
        try {
          const KF = this.getSubtitleTrackData(FF, IF);
          this.validateTimestamp(KF.track, cF.timestamp, !0), "webvtt" === FF.source._codec && (KF.cueQueue.push(cF), await this.processWebVTTCues(KF, cF.timestamp))
        } finally {
          KF()
        }
      }
      async processWebVTTCues(FF, cF) {
        for (; FF.cueQueue.length > 0;) {
          FF.lastCueEndTimestamp ??= Math.min(0, FF.cueQueue[0].timestamp);
          const IF = new Set([]);
          for (const oF of FF.cueQueue)(0, iF.O)(oF.timestamp <= cF), (0, iF.O)(FF.lastCueEndTimestamp <= oF.timestamp + oF.duration), IF.add(Math.max(oF.timestamp, FF.lastCueEndTimestamp)), IF.add(oF.timestamp + oF.duration);
          const KF = [...IF].sort(((FF, cF) => FF - cF)),
            sF = KF[0],
            AF = KF[1] ?? sF;
          if (cF < AF) break;
          if (FF.lastCueEndTimestamp < sF) {
            this.auxWriter.seek(0);
            const cF = hc();
            this.auxBoxWriter.writeBox(cF);
            const IF = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              KF = this.createSampleForTrack(FF, IF, FF.lastCueEndTimestamp, sF - FF.lastCueEndTimestamp, "key");
            await this.registerSample(FF, KF), FF.lastCueEndTimestamp = sF
          }
          this.auxWriter.seek(0);
          for (let cF = 0; cF < FF.cueQueue.length; cF++) {
            const IF = FF.cueQueue[cF];
            if (IF.timestamp >= AF) break;
            JF.g.lastIndex = 0;
            const KF = JF.g.test(IF.text),
              uF = IF.timestamp + IF.duration;
            let iF = FF.cueToSourceId.get(IF);
            if (void 0 === iF && AF < uF && (iF = FF.nextSourceId++, FF.cueToSourceId.set(IF, iF)), IF.notes) {
              const FF = nc(IF.notes);
              this.auxBoxWriter.writeBox(FF)
            }
            const bF = mc(IF.text, KF ? sF : null, IF.identifier ?? null, IF.settings ?? null, iF ?? null);
            this.auxBoxWriter.writeBox(bF), uF === AF && FF.cueQueue.splice(cF--, 1)
          }
          const uF = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            bF = this.createSampleForTrack(FF, uF, sF, AF - sF, "key");
          await this.registerSample(FF, bF), FF.lastCueEndTimestamp = AF
        }
      }
      createSampleForTrack(FF, cF, IF, KF, sF) {
        return {
          timestamp: IF,
          decodeTimestamp: IF,
          duration: KF,
          data: cF,
          size: cF.byteLength,
          type: sF,
          timescaleUnitsToNextSample: kI(KF, FF.timescale)
        }
      }
      processTimestamps(FF, cF) {
        if (0 === FF.timestampProcessingQueue.length) return;
        if ("audio" === FF.type && FF.info.requiresPcmTransformation) {
          (0, iF.O)(!this.isFragmented), FF.startTimestampOffset ??= FF.timestampProcessingQueue[0].timestamp;
          let cF = 0;
          for (let IF = 0; IF < FF.timestampProcessingQueue.length; IF++) {
            const KF = FF.timestampProcessingQueue[IF];
            cF += kI(KF.duration, FF.timescale)
          }
          if (0 === FF.timeToSampleTable.length) FF.timeToSampleTable.push({
            sampleCount: cF,
            sampleDelta: 1
          });
          else {
            (0, iF.nc)(FF.timeToSampleTable).sampleCount += cF
          }
          return void(FF.timestampProcessingQueue.length = 0)
        }
        const IF = FF.timestampProcessingQueue.map((FF => FF.timestamp)).sort(((FF, cF) => FF - cF));
        this.isFragmented ? FF.startTimestampOffset ??= Math.min(IF[0], 0) : FF.startTimestampOffset ??= IF[0];
        for (let KF = 0; KF < FF.timestampProcessingQueue.length; KF++) {
          const cF = FF.timestampProcessingQueue[KF];
          cF.decodeTimestamp = IF[KF];
          const sF = kI(cF.timestamp - cF.decodeTimestamp, FF.timescale),
            AF = kI(cF.duration, FF.timescale);
          if (null !== FF.lastTimescaleUnits) {
            (0, iF.O)(FF.lastSample);
            const IF = kI(cF.decodeTimestamp, FF.timescale, !1),
              KF = Math.round(IF - FF.lastTimescaleUnits);
            if ((0, iF.O)(KF >= 0), FF.lastTimescaleUnits += KF, FF.lastSample.timescaleUnitsToNextSample = KF, !this.isFragmented) {
              let cF = (0, iF.nc)(FF.timeToSampleTable);
              if ((0, iF.O)(cF), 1 === cF.sampleCount) {
                cF.sampleDelta = KF;
                const IF = FF.timeToSampleTable[FF.timeToSampleTable.length - 2];
                IF && IF.sampleDelta === KF && (IF.sampleCount++, FF.timeToSampleTable.pop(), cF = IF)
              } else cF.sampleDelta !== KF && (cF.sampleCount--, FF.timeToSampleTable.push(cF = {
                sampleCount: 1,
                sampleDelta: KF
              }));
              cF.sampleDelta === AF ? cF.sampleCount++ : FF.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: AF
              });
              const IF = (0, iF.nc)(FF.compositionTimeOffsetTable);
              (0, iF.O)(IF), IF.sampleCompositionTimeOffset === sF ? IF.sampleCount++ : FF.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: sF
              })
            }
          } else FF.lastTimescaleUnits = kI(cF.decodeTimestamp, FF.timescale, !1), this.isFragmented || (FF.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: AF
          }), FF.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: sF
          }));
          FF.lastSample = cF
        }
        if (FF.timestampProcessingQueue.length = 0, (0, iF.O)(FF.lastSample), (0, iF.O)(null !== FF.lastTimescaleUnits), void 0 !== cF && 0 === FF.lastSample.timescaleUnitsToNextSample) {
          (0, iF.O)("key" === cF.type);
          const IF = kI(cF.timestamp, FF.timescale, !1),
            KF = Math.round(IF - FF.lastTimescaleUnits);
          FF.lastSample.timescaleUnitsToNextSample = KF
        }
      }
      async registerSample(FF, cF) {
        "key" === cF.type && this.processTimestamps(FF, cF), FF.timestampProcessingQueue.push(cF), this.isFragmented ? (FF.sampleQueue.push(cF), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(FF, cF) : await this.addSampleToTrack(FF, cF)
      }
      async addSampleToTrack(FF, cF) {
        if (!this.isFragmented && (FF.samples.push(cF), "reserve" === this.fastStart)) {
          const cF = FF.track.metadata.maximumPacketCount;
          if ((0, iF.O)(void 0 !== cF), FF.samples.length > cF) throw new Error(`Track #${FF.track.id} has already reached the maximum packet count (${cF}). Either add less packets or increase the maximum packet count.`)
        }
        let IF = !1;
        if (FF.currentChunk) {
          FF.currentChunk.startTimestamp = Math.min(FF.currentChunk.startTimestamp, cF.timestamp);
          const KF = cF.timestamp - FF.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const sF = this.trackDatas.every((IF => {
              if (FF === IF) return "key" === cF.type;
              const KF = IF.sampleQueue[0];
              return KF ? "key" === KF.type : IF.closed
            }));
            KF >= this.minimumFragmentDuration && sF && cF.timestamp > this.maxWrittenTimestamp && (IF = !0, await this.finalizeFragment())
          } else IF = KF >= .5
        } else IF = !0;
        IF && (FF.currentChunk && await this.finalizeCurrentChunk(FF), FF.currentChunk = {
          startTimestamp: cF.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, iF.O)(FF.currentChunk), FF.currentChunk.samples.push(cF), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, cF.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, cF.timestamp + cF.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, cF.timestamp))
      }
      async finalizeCurrentChunk(FF) {
        if ((0, iF.O)(!this.isFragmented), (0, iF.O)(this.writer), !FF.currentChunk) return;
        FF.finalizedChunks.push(FF.currentChunk), this.finalizedChunks.push(FF.currentChunk);
        let cF = FF.currentChunk.samples.length;
        if ("audio" === FF.type && FF.info.requiresPcmTransformation && (cF = FF.currentChunk.samples.reduce(((cF, IF) => cF + kI(IF.duration, FF.timescale)), 0)), 0 !== FF.compactlyCodedChunkTable.length && (0, iF.nc)(FF.compactlyCodedChunkTable).samplesPerChunk === cF || FF.compactlyCodedChunkTable.push({
            firstChunk: FF.finalizedChunks.length,
            samplesPerChunk: cF
          }), "in-memory" !== this.fastStart) {
          FF.currentChunk.offset = this.writer.getPos();
          for (const cF of FF.currentChunk.samples)(0, iF.O)(cF.data), this.writer.write(cF.data), cF.data = null;
          await this.writer.flush()
        } else FF.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, iF.O)(this.isFragmented), FF || this.allTracksAreKnown()) FF: for (;;) {
          let cF = null,
            IF = 1 / 0;
          for (const sF of this.trackDatas) {
            if (!FF && 0 === sF.sampleQueue.length && !sF.closed) break FF;
            sF.sampleQueue.length > 0 && sF.sampleQueue[0].timestamp < IF && (cF = sF, IF = sF.sampleQueue[0].timestamp)
          }
          if (!cF) break;
          const KF = cF.sampleQueue.shift();
          await this.addSampleToTrack(cF, KF)
        }
      }
      async finalizeFragment() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, iF.O)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const FF = this.initBoxWriter ?? this.boxWriter;
          (0, iF.O)(FF), this.formatOptions.onMoov && FF.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const cF = hF(this);
          if (FF.writeBox(cF), this.formatOptions.onMoov) {
            const {
              data: cF,
              start: IF
            } = FF.writer.stopTrackingWrites();
            this.formatOptions.onMoov(cF, IF)
          }
          if (this.isCmaf) {
            (0, iF.O)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new VF(this.writer);
            const FF = this.boxWriter.measureBox(HF()),
              cF = this.boxWriter.measureBox(OF(this, 0));
            this.segmentHeaderSize = FF + cF, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, iF.O)(this.writer), (0, iF.O)(this.boxWriter);
        const cF = this.trackDatas.filter((FF => FF.currentChunk));
        if (0 === cF.length) return void(FF && await this.writer.flush());
        const IF = this.nextFragmentNumber++,
          KF = Pc(IF, cF),
          sF = this.writer.getPos(),
          AF = sF + this.boxWriter.measureBox(KF);
        let uF = AF + 8,
          bF = 1 / 0;
        for (let QF = 0; QF < cF.length; QF++) {
          const FF = cF[QF];
          (0, iF.O)(FF.currentChunk), (0, iF.O)(null !== FF.startTimestampOffset), FF.currentChunk.offset = uF, FF.currentChunk.moofOffset = sF, FF.currentChunk.trafIndex = QF, FF.currentChunk.startTimestamp -= FF.startTimestampOffset;
          for (const cF of FF.currentChunk.samples) uF += cF.size, cF.timestamp -= FF.startTimestampOffset, cF.decodeTimestamp -= FF.startTimestampOffset;
          bF = Math.min(bF, FF.currentChunk.startTimestamp)
        }
        const oF = uF - AF,
          rF = oF >= 2 ** 32;
        if (rF)
          for (const iF of cF) iF.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const GF = Pc(IF, cF);
        if (this.boxWriter.writeBox(GF), this.formatOptions.onMoof) {
          const {
            data: FF,
            start: cF
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(FF, cF, bF)
        }(0, iF.O)(this.writer.getPos() === AF), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const kF = UF(rF);
        kF.size = oF, this.boxWriter.writeBox(kF), this.writer.seek(AF + (rF ? 16 : 8));
        for (const iF of cF)
          for (const FF of iF.currentChunk.samples) this.writer.write(FF.data), FF.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: FF,
            start: cF
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(FF, cF)
        }
        for (const iF of cF) iF.finalizedChunks.push(iF.currentChunk), this.finalizedChunks.push(iF.currentChunk), iF.currentChunk = null;
        FF && await this.writer.flush()
      }
      async registerSampleFastStartReserve(FF, cF) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(FF, cF)) : FF.sampleQueue.push(cF)
      }
      async createFastStartReserveMdat() {
        (0, iF.O)(this.writer), (0, iF.O)(this.boxWriter), this.ensureOneEnabledTrack();
        const FF = hF(this),
          cF = this.boxWriter.measureBox(FF) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, iF.O)(null !== this.ftypSize), this.writer.seek(this.ftypSize + cF), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = UF(!0), this.boxWriter.writeBox(this.mdat);
        for (const IF of this.trackDatas) {
          for (const FF of IF.sampleQueue) await this.addSampleToTrack(IF, FF);
          IF.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, iF.O)("reserve" === this.fastStart);
        let FF = 0;
        for (const cF of this.trackDatas) {
          const IF = cF.track.metadata.maximumPacketCount;
          (0, iF.O)(void 0 !== IF), FF += 8 * Math.ceil(2 / 3 * IF), FF += 4 * IF, FF += 8 * Math.ceil(2 / 3 * IF), FF += 12 * Math.ceil(2 / 3 * IF), FF += 4 * IF, FF += 8 * IF
        }
        return FF
      }
      async onTrackClose(FF) {
        const cF = await this.mutex.acquire(),
          IF = this.trackDatas.find((cF => cF.track === FF));
        IF && (IF.closed = !0, "subtitle" === IF.type && "webvtt" === FF.source._codec && await this.processWebVTTCues(IF, 1 / 0), this.processTimestamps(IF)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), cF()
      }
      ensureOneEnabledTrack() {
        for (const FF of ["video", "audio", "subtitle"]) {
          const cF = this.trackDatas.filter((cF => cF.type === FF));
          if (0 === cF.length) continue;
          if (!cF.some((FF => !1 !== FF.track.metadata.disposition?.default))) {
            const FF = cF[0];
            FF.track.metadata.disposition = {
              ...FF.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, iF.O)(this.isFragmented);
        const FF = await this.mutex.acquire();
        try {
          for (const FF of this.trackDatas) "subtitle" === FF.type && "webvtt" === FF.track.source._codec && await this.processWebVTTCues(FF, 1 / 0), this.processTimestamps(FF);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          FF()
        }
      }
      async finalize() {
        const FF = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const IF of this.trackDatas) IF.closed = !0, "subtitle" === IF.type && "webvtt" === IF.track.source._codec && await this.processWebVTTCues(IF, 1 / 0), this.processTimestamps(IF);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const IF of this.trackDatas) {
            await this.finalizeCurrentChunk(IF);
            const FF = QI(IF);
            if (FF > 0) {
              let cF = 0;
              for (const FF of IF.samples) cF += FF.size;
              IF.avgBitrate = Math.round(8 * cF / FF)
            } else IF.avgBitrate = 0;
            let cF = 0,
              KF = 0,
              sF = 0;
            for (let AF = 0; AF < IF.samples.length; AF++) {
              const FF = IF.samples[AF];
              for (KF += FF.size; FF.decodeTimestamp - IF.samples[cF].decodeTimestamp >= 1;) KF -= IF.samples[cF].size, cF++;
              sF = Math.max(sF, KF)
            }
            if (IF.maxBitrate = 8 * sF, null !== IF.startTimestampOffset)
              for (let AF = 0; AF < IF.samples.length; AF++) {
                const FF = IF.samples[AF];
                FF.timestamp -= IF.startTimestampOffset, FF.decodeTimestamp -= IF.startTimestampOffset
              }
          }
        if ((0, iF.O)(this.writer), (0, iF.O)(this.boxWriter), "in-memory" === this.fastStart) {
          let FF;
          this.mdat = UF(!1);
          for (let IF = 0; IF < 2; IF++) {
            const cF = hF(this),
              IF = this.boxWriter.measureBox(cF);
            FF = this.boxWriter.measureBox(this.mdat);
            let KF = this.writer.getPos() + IF + FF;
            for (const sF of this.finalizedChunks) {
              sF.offset = KF;
              for (const {
                  data: cF
                }
                of sF.samples)(0, iF.O)(cF), KF += cF.byteLength, FF += cF.byteLength
            }
            if (KF < 2 ** 32) break;
            FF >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const cF = hF(this);
          if (this.boxWriter.writeBox(cF), this.formatOptions.onMoov) {
            const {
              data: FF,
              start: cF
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(FF, cF)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = FF, this.boxWriter.writeBox(this.mdat);
          for (const IF of this.finalizedChunks)
            for (const FF of IF.samples)(0, iF.O)(FF.data), this.writer.write(FF.data), FF.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: FF,
              start: cF
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(FF, cF)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const FF = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(HF()), this.boxWriter.writeBox(OF(this, FF))
          } else {
            const FF = this.writer.getPos(),
              IF = (cF = this.trackDatas, yF("mfra", void 0, [...cF.map(Oc), Uc()]));
            this.boxWriter.writeBox(IF);
            const KF = this.writer.getPos() - FF;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(KF)
          }
        else {
          (0, iF.O)(this.mdat);
          const FF = this.boxWriter.offsets.get(this.mdat);
          (0, iF.O)(void 0 !== FF);
          const cF = this.writer.getPos() - FF;
          if (this.mdat.size = cF, this.mdat.largeSize = cF >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: FF,
              start: cF
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(FF, cF)
          }
          const IF = hF(this);
          if ("reserve" === this.fastStart) {
            (0, iF.O)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(IF);
            const FF = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: FF
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(IF);
          if (this.formatOptions.onMoov) {
            const {
              data: FF,
              start: cF
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(FF, cF)
          }
        }
        var cF;
        FF()
      }
    }
    class zI {
      constructor(FF) {
        this.value = FF
      }
    }
    class BI {
      constructor(FF) {
        this.value = FF
      }
    }
    class JI {
      constructor(FF) {
        this.value = FF
      }
    }
    class SI {
      constructor(FF) {
        this.value = FF
      }
    }
    var VI;
    ! function(FF) {
      FF[FF.EBML = 440786851] = "EBML", FF[FF.EBMLVersion = 17030] = "EBMLVersion", FF[FF.EBMLReadVersion = 17143] = "EBMLReadVersion", FF[FF.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", FF[FF.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", FF[FF.DocType = 17026] = "DocType", FF[FF.DocTypeVersion = 17031] = "DocTypeVersion", FF[FF.DocTypeReadVersion = 17029] = "DocTypeReadVersion", FF[FF.Void = 236] = "Void", FF[FF.Segment = 408125543] = "Segment", FF[FF.SeekHead = 290298740] = "SeekHead", FF[FF.Seek = 19899] = "Seek", FF[FF.SeekID = 21419] = "SeekID", FF[FF.SeekPosition = 21420] = "SeekPosition", FF[FF.Duration = 17545] = "Duration", FF[FF.Info = 357149030] = "Info", FF[FF.TimestampScale = 2807729] = "TimestampScale", FF[FF.MuxingApp = 19840] = "MuxingApp", FF[FF.WritingApp = 22337] = "WritingApp", FF[FF.Tracks = 374648427] = "Tracks", FF[FF.TrackEntry = 174] = "TrackEntry", FF[FF.TrackNumber = 215] = "TrackNumber", FF[FF.TrackUID = 29637] = "TrackUID", FF[FF.TrackType = 131] = "TrackType", FF[FF.FlagEnabled = 185] = "FlagEnabled", FF[FF.FlagDefault = 136] = "FlagDefault", FF[FF.FlagForced = 21930] = "FlagForced", FF[FF.FlagOriginal = 21934] = "FlagOriginal", FF[FF.FlagHearingImpaired = 21931] = "FlagHearingImpaired", FF[FF.FlagVisualImpaired = 21932] = "FlagVisualImpaired", FF[FF.FlagCommentary = 21935] = "FlagCommentary", FF[FF.FlagLacing = 156] = "FlagLacing", FF[FF.Name = 21358] = "Name", FF[FF.Language = 2274716] = "Language", FF[FF.LanguageBCP47 = 2274717] = "LanguageBCP47", FF[FF.CodecID = 134] = "CodecID", FF[FF.CodecPrivate = 25506] = "CodecPrivate", FF[FF.CodecDelay = 22186] = "CodecDelay", FF[FF.SeekPreRoll = 22203] = "SeekPreRoll", FF[FF.DefaultDuration = 2352003] = "DefaultDuration", FF[FF.Video = 224] = "Video", FF[FF.PixelWidth = 176] = "PixelWidth", FF[FF.PixelHeight = 186] = "PixelHeight", FF[FF.DisplayWidth = 21680] = "DisplayWidth", FF[FF.DisplayHeight = 21690] = "DisplayHeight", FF[FF.DisplayUnit = 21682] = "DisplayUnit", FF[FF.AlphaMode = 21440] = "AlphaMode", FF[FF.Audio = 225] = "Audio", FF[FF.SamplingFrequency = 181] = "SamplingFrequency", FF[FF.Channels = 159] = "Channels", FF[FF.BitDepth = 25188] = "BitDepth", FF[FF.SimpleBlock = 163] = "SimpleBlock", FF[FF.BlockGroup = 160] = "BlockGroup", FF[FF.Block = 161] = "Block", FF[FF.BlockAdditions = 30113] = "BlockAdditions", FF[FF.BlockMore = 166] = "BlockMore", FF[FF.BlockAdditional = 165] = "BlockAdditional", FF[FF.BlockAddID = 238] = "BlockAddID", FF[FF.BlockDuration = 155] = "BlockDuration", FF[FF.ReferenceBlock = 251] = "ReferenceBlock", FF[FF.Cluster = 524531317] = "Cluster", FF[FF.Timestamp = 231] = "Timestamp", FF[FF.Cues = 475249515] = "Cues", FF[FF.CuePoint = 187] = "CuePoint", FF[FF.CueTime = 179] = "CueTime", FF[FF.CueTrackPositions = 183] = "CueTrackPositions", FF[FF.CueTrack = 247] = "CueTrack", FF[FF.CueClusterPosition = 241] = "CueClusterPosition", FF[FF.Colour = 21936] = "Colour", FF[FF.MatrixCoefficients = 21937] = "MatrixCoefficients", FF[FF.TransferCharacteristics = 21946] = "TransferCharacteristics", FF[FF.Primaries = 21947] = "Primaries", FF[FF.Range = 21945] = "Range", FF[FF.Projection = 30320] = "Projection", FF[FF.ProjectionType = 30321] = "ProjectionType", FF[FF.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", FF[FF.ProjectionPosePitch = 30324] = "ProjectionPosePitch", FF[FF.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", FF[FF.Attachments = 423732329] = "Attachments", FF[FF.AttachedFile = 24999] = "AttachedFile", FF[FF.FileDescription = 18046] = "FileDescription", FF[FF.FileName = 18030] = "FileName", FF[FF.FileMediaType = 18016] = "FileMediaType", FF[FF.FileData = 18012] = "FileData", FF[FF.FileUID = 18094] = "FileUID", FF[FF.Chapters = 272869232] = "Chapters", FF[FF.Tags = 307544935] = "Tags", FF[FF.Tag = 29555] = "Tag", FF[FF.Targets = 25536] = "Targets", FF[FF.TargetTypeValue = 26826] = "TargetTypeValue", FF[FF.TargetType = 25546] = "TargetType", FF[FF.TagTrackUID = 25541] = "TagTrackUID", FF[FF.TagEditionUID = 25545] = "TagEditionUID", FF[FF.TagChapterUID = 25540] = "TagChapterUID", FF[FF.TagAttachmentUID = 25542] = "TagAttachmentUID", FF[FF.SimpleTag = 26568] = "SimpleTag", FF[FF.TagName = 17827] = "TagName", FF[FF.TagLanguage = 17530] = "TagLanguage", FF[FF.TagString = 17543] = "TagString", FF[FF.TagBinary = 17541] = "TagBinary", FF[FF.ContentEncodings = 28032] = "ContentEncodings", FF[FF.ContentEncoding = 25152] = "ContentEncoding", FF[FF.ContentEncodingOrder = 20529] = "ContentEncodingOrder", FF[FF.ContentEncodingScope = 20530] = "ContentEncodingScope", FF[FF.ContentCompression = 20532] = "ContentCompression", FF[FF.ContentCompAlgo = 16980] = "ContentCompAlgo", FF[FF.ContentCompSettings = 16981] = "ContentCompSettings", FF[FF.ContentEncryption = 20533] = "ContentEncryption"
    }(VI || (VI = {}));
    VI.EBML, VI.Segment, VI.SeekHead, VI.Info, VI.Cluster, VI.Tracks, VI.Cues, VI.Attachments, VI.Chapters, VI.Tags;
    const tI = FF => FF < 256 ? 1 : FF < 65536 ? 2 : FF < 1 << 24 ? 3 : FF < 2 ** 32 ? 4 : FF < 2 ** 40 ? 5 : 6,
      RI = FF => FF < 256n ? 1 : FF < 65536n ? 2 : FF < 1n << 24n ? 3 : FF < 1n << 32n ? 4 : FF < 1n << 40n ? 5 : FF < 1n << 48n ? 6 : FF < 1n << 56n ? 7 : 8,
      pI = FF => FF >= -64 && FF < 64 ? 1 : FF >= -8192 && FF < 8192 ? 2 : FF >= -1048576 && FF < 1 << 20 ? 3 : FF >= -(1 << 27) && FF < 1 << 27 ? 4 : FF >= -(2 ** 34) && FF < 2 ** 34 ? 5 : 6;
    class fI {
      constructor(FF) {
        this.writer = FF, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(FF) {
        this.helperView.setUint8(0, FF), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(FF) {
        this.helperView.setFloat32(0, FF, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(FF) {
        this.helperView.setFloat64(0, FF, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tI(FF),
          IF = 0;
        switch (cF) {
          case 6:
            this.helperView.setUint8(IF++, FF / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(IF++, FF / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(IF++, FF >> 24);
          case 3:
            this.helperView.setUint8(IF++, FF >> 16);
          case 2:
            this.helperView.setUint8(IF++, FF >> 8);
          case 1:
            this.helperView.setUint8(IF++, FF);
            break;
          default:
            throw new Error("Bad unsigned int size " + cF)
        }
        this.writer.write(this.helper.subarray(0, IF))
      }
      writeUnsignedBigInt(FF) {
        let cF = 0;
        for (let IF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RI(FF)) - 1; IF >= 0; IF--) this.helperView.setUint8(cF++, Number(FF >> BigInt(8 * IF) & 0xffn));
        this.writer.write(this.helper.subarray(0, cF))
      }
      writeSignedInt(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pI(FF);
        FF < 0 && (FF += 2 ** (8 * cF)), this.writeUnsignedInt(FF, cF)
      }
      writeVarInt(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (FF => {
            if (FF < 127) return 1;
            if (FF < 16383) return 2;
            if (FF < 2097151) return 3;
            if (FF < 268435455) return 4;
            if (FF < 2 ** 35 - 1) return 5;
            if (FF < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + FF)
          })(FF),
          IF = 0;
        switch (cF) {
          case 1:
            this.helperView.setUint8(IF++, 128 | FF);
            break;
          case 2:
            this.helperView.setUint8(IF++, 64 | FF >> 8), this.helperView.setUint8(IF++, FF);
            break;
          case 3:
            this.helperView.setUint8(IF++, 32 | FF >> 16), this.helperView.setUint8(IF++, FF >> 8), this.helperView.setUint8(IF++, FF);
            break;
          case 4:
            this.helperView.setUint8(IF++, 16 | FF >> 24), this.helperView.setUint8(IF++, FF >> 16), this.helperView.setUint8(IF++, FF >> 8), this.helperView.setUint8(IF++, FF);
            break;
          case 5:
            this.helperView.setUint8(IF++, 8 | FF / 2 ** 32 & 7), this.helperView.setUint8(IF++, FF >> 24), this.helperView.setUint8(IF++, FF >> 16), this.helperView.setUint8(IF++, FF >> 8), this.helperView.setUint8(IF++, FF);
            break;
          case 6:
            this.helperView.setUint8(IF++, 4 | FF / 2 ** 40 & 3), this.helperView.setUint8(IF++, FF / 2 ** 32 | 0), this.helperView.setUint8(IF++, FF >> 24), this.helperView.setUint8(IF++, FF >> 16), this.helperView.setUint8(IF++, FF >> 8), this.helperView.setUint8(IF++, FF);
            break;
          default:
            throw new Error("Bad EBML varint size " + cF)
        }
        this.writer.write(this.helper.subarray(0, IF))
      }
      writeAsciiString(FF) {
        this.writer.write(new Uint8Array(FF.split("").map((FF => FF.charCodeAt(0)))))
      }
      writeEBML(FF) {
        if (null !== FF)
          if (FF instanceof Uint8Array) this.writer.write(FF);
          else if (Array.isArray(FF))
          for (const cF of FF) this.writeEBML(cF);
        else if (this.offsets.set(FF, this.writer.getPos()), this.writeUnsignedInt(FF.id), Array.isArray(FF.data)) {
          const cF = this.writer.getPos(),
            IF = -1 === FF.size ? 1 : FF.size ?? 4; - 1 === FF.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + IF);
          const KF = this.writer.getPos();
          if (this.dataOffsets.set(FF, KF), this.writeEBML(FF.data), -1 !== FF.size) {
            const FF = this.writer.getPos() - KF,
              sF = this.writer.getPos();
            this.writer.seek(cF), this.writeVarInt(FF, IF), this.writer.seek(sF)
          }
        } else if ("number" === typeof FF.data) {
          const cF = FF.size ?? tI(FF.data);
          this.writeVarInt(cF), this.writeUnsignedInt(FF.data, cF)
        } else if ("bigint" === typeof FF.data) {
          const cF = FF.size ?? RI(FF.data);
          this.writeVarInt(cF), this.writeUnsignedBigInt(FF.data, cF)
        } else if ("string" === typeof FF.data) this.writeVarInt(FF.data.length), this.writeAsciiString(FF.data);
        else if (FF.data instanceof Uint8Array) this.writeVarInt(FF.data.byteLength, FF.size), this.writer.write(FF.data);
        else if (FF.data instanceof zI) this.writeVarInt(4), this.writeFloat32(FF.data.value);
        else if (FF.data instanceof BI) this.writeVarInt(8), this.writeFloat64(FF.data.value);
        else if (FF.data instanceof JI) {
          const cF = FF.size ?? pI(FF.data.value);
          this.writeVarInt(cF), this.writeSignedInt(FF.data.value, cF)
        } else if (FF.data instanceof SI) {
          const cF = iF.md.encode(FF.data.value);
          this.writeVarInt(cF.length), this.writer.write(cF)
        } else(0, iF.M)(FF.data)
      }
    }
    const MI = {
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
    const eI = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class DI extends YF {
      constructor(FF, cF) {
        super(FF), this.trackDatas = [], this.allTracksKnown = (0, iF.Fc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = cF
      }
      async start() {
        const FF = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new fI(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const cF of this.output.tracks) cF.isVideoTrack() && cF.metadata.decoderConfig ? this.getVideoTrackData(cF, cF.metadata.primingPacket ?? null, {
          decoderConfig: cF.metadata.decoderConfig
        }) : cF.isAudioTrack() && cF.metadata.decoderConfig && this.getAudioTrackData(cF, cF.metadata.primingPacket ?? null, {
          decoderConfig: cF.metadata.decoderConfig
        });
        FF()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const FF = {
          id: VI.EBML,
          data: [{
            id: VI.EBMLVersion,
            data: 1
          }, {
            id: VI.EBMLReadVersion,
            data: 1
          }, {
            id: VI.EBMLMaxIDLength,
            data: 4
          }, {
            id: VI.EBMLMaxSizeLength,
            data: 8
          }, {
            id: VI.DocType,
            data: this.format instanceof HI ? "webm" : "matroska"
          }, {
            id: VI.DocTypeVersion,
            data: 4
          }, {
            id: VI.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(FF), this.format._options.onEbmlHeader) {
          const {
            data: FF,
            start: cF
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(FF, cF)
        }
      }
      maybeCreateSeekHead(FF) {
        if (this.format._options.appendOnly) return;
        const cF = new Uint8Array([28, 83, 187, 107]),
          IF = new Uint8Array([21, 73, 169, 102]),
          KF = new Uint8Array([22, 84, 174, 107]),
          sF = new Uint8Array([25, 65, 164, 105]),
          AF = new Uint8Array([18, 84, 195, 103]),
          uF = {
            id: VI.SeekHead,
            data: [{
              id: VI.Seek,
              data: [{
                id: VI.SeekID,
                data: IF
              }, {
                id: VI.SeekPosition,
                size: 5,
                data: FF ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: VI.Seek,
              data: [{
                id: VI.SeekID,
                data: KF
              }, {
                id: VI.SeekPosition,
                size: 5,
                data: FF ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: VI.Seek,
              data: [{
                id: VI.SeekID,
                data: sF
              }, {
                id: VI.SeekPosition,
                size: 5,
                data: FF ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: VI.Seek,
              data: [{
                id: VI.SeekID,
                data: AF
              }, {
                id: VI.SeekPosition,
                size: 5,
                data: FF ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: VI.Seek,
              data: [{
                id: VI.SeekID,
                data: cF
              }, {
                id: VI.SeekPosition,
                size: 5,
                data: FF ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = uF
      }
      createSegmentInfo() {
        const FF = {
          id: VI.Duration,
          data: new BI(0)
        };
        this.segmentDuration = FF;
        const cF = {
          id: VI.Info,
          data: [{
            id: VI.TimestampScale,
            data: 1e6
          }, {
            id: VI.MuxingApp,
            data: SF.b
          }, {
            id: VI.WritingApp,
            data: SF.b
          }, this.format._options.appendOnly ? null : FF]
        };
        this.segmentInfo = cF
      }
      createTracks() {
        const FF = {
          id: VI.Tracks,
          data: []
        };
        this.tracksElement = FF;
        for (const cF of this.trackDatas) {
          let IF = MI[cF.track.source._codec];
          (0, iF.O)(IF), "audio" === cF.type && "dts" === cF.track.source._codec && ("dtse" === cF.info.decoderConfig.codec ? IF = "A_DTS/EXPRESS" : "dtsl" === cF.info.decoderConfig.codec && (IF = "A_DTS/LOSSLESS"));
          let KF = 0;
          if ("audio" === cF.type && "opus" === cF.track.source._codec) {
            KF = 8e7;
            const FF = cF.info.decoderConfig.description;
            if (FF) {
              const cF = (0, iF.td)(FF),
                IF = (0, zF.hb)(cF);
              KF = Math.round(IF.preSkip / sF.k * 1e9)
            }
          }
          FF.data.push({
            id: VI.TrackEntry,
            data: [{
              id: VI.TrackNumber,
              data: cF.track.id
            }, {
              id: VI.TrackUID,
              data: cF.track.id
            }, {
              id: VI.TrackType,
              data: eI[cF.type]
            }, !1 === cF.track.metadata.disposition?.default ? {
              id: VI.FlagDefault,
              data: 0
            } : null, cF.track.metadata.disposition?.forced ? {
              id: VI.FlagForced,
              data: 1
            } : null, cF.track.metadata.disposition?.hearingImpaired ? {
              id: VI.FlagHearingImpaired,
              data: 1
            } : null, cF.track.metadata.disposition?.visuallyImpaired ? {
              id: VI.FlagVisualImpaired,
              data: 1
            } : null, cF.track.metadata.disposition?.original ? {
              id: VI.FlagOriginal,
              data: 1
            } : null, cF.track.metadata.disposition?.commentary ? {
              id: VI.FlagCommentary,
              data: 1
            } : null, {
              id: VI.FlagLacing,
              data: 0
            }, {
              id: VI.Language,
              data: cF.track.metadata.languageCode ?? iF.F
            }, {
              id: VI.CodecID,
              data: IF
            }, cF.codecPrivate ? {
              id: VI.CodecPrivate,
              data: (0, iF.td)(cF.codecPrivate)
            } : null, KF > 0 ? {
              id: VI.SeekPreRoll,
              data: KF
            } : null, void 0 !== cF.track.metadata.name ? {
              id: VI.Name,
              data: new SI(cF.track.metadata.name)
            } : null, "video" === cF.type ? this.videoSpecificTrackInfo(cF) : null, "audio" === cF.type ? this.audioSpecificTrackInfo(cF) : null, "subtitle" === cF.type ? this.subtitleSpecificTrackInfo(cF) : null]
          })
        }
      }
      videoSpecificTrackInfo(FF) {
        const {
          frameRate: cF,
          transformationMatrix: IF
        } = FF.track.metadata, KF = [cF ? {
          id: VI.DefaultDuration,
          data: 1e9 / cF
        } : null];
        let sF, AF, uF;
        if (IF) {
          sF = (0, iF.pb)(IF);
          const FF = (0, iF.wc)((0, iF.Mc)(-sF), IF);
          AF = Math.sign(FF[0]), uF = Math.sign(FF[4]), -1 === uF && (uF = 1, AF = -AF, sF = (0, iF.zc)(sF + 180))
        } else sF = FF.track.metadata.rotation ?? 0, AF = FF.track.metadata.flip ? -1 : 1, uF = 1;
        const bF = sF ? (0, iF.zc)(-1 === AF ? sF : -sF) : 0,
          oF = Math.round(Math.acos(AF) * iF.w),
          rF = Math.round(Math.acos(uF) * iF.w),
          GF = !!FF.info.aspectRatio && FF.info.aspectRatio.num * FF.info.height !== FF.info.aspectRatio.den * FF.info.width,
          kF = FF.info.decoderConfig.colorSpace,
          QF = {
            id: VI.Video,
            data: [{
              id: VI.PixelWidth,
              data: FF.info.width
            }, {
              id: VI.PixelHeight,
              data: FF.info.height
            }, GF ? {
              id: VI.DisplayWidth,
              data: FF.info.aspectRatio.num
            } : null, GF ? {
              id: VI.DisplayHeight,
              data: FF.info.aspectRatio.den
            } : null, GF ? {
              id: VI.DisplayUnit,
              data: 3
            } : null, FF.info.alphaMode ? {
              id: VI.AlphaMode,
              data: 1
            } : null, (0, iF.ib)(kF) ? null : {
              id: VI.Colour,
              data: [{
                id: VI.MatrixCoefficients,
                data: null != kF?.matrix ? iF.u[kF.matrix] : 2
              }, {
                id: VI.TransferCharacteristics,
                data: null != kF?.transfer ? iF.y[kF.transfer] : 2
              }, {
                id: VI.Primaries,
                data: null != kF?.primaries ? iF.h[kF.primaries] : 2
              }, {
                id: VI.Range,
                data: null != kF?.fullRange ? kF.fullRange ? 2 : 1 : 0
              }]
            }, bF || oF || rF ? {
              id: VI.Projection,
              data: [{
                id: VI.ProjectionType,
                data: 0
              }, oF ? {
                id: VI.ProjectionPoseYaw,
                data: new zI(oF)
              } : null, rF ? {
                id: VI.ProjectionPosePitch,
                data: new zI(rF)
              } : null, bF ? {
                id: VI.ProjectionPoseRoll,
                data: new zI((bF + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return KF.push(QF), KF
      }
      audioSpecificTrackInfo(FF) {
        const cF = sF.o.includes(FF.track.source._codec) ? (0, sF.O)(FF.track.source._codec) : null;
        return [{
          id: VI.Audio,
          data: [{
            id: VI.SamplingFrequency,
            data: new zI(FF.info.sampleRate)
          }, {
            id: VI.Channels,
            data: FF.info.numberOfChannels
          }, cF ? {
            id: VI.BitDepth,
            data: 8 * cF.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(FF) {
        return []
      }
      maybeCreateTags() {
        const FF = [],
          cF = (cF, IF) => {
            FF.push({
              id: VI.SimpleTag,
              data: [{
                id: VI.TagName,
                data: new SI(cF)
              }, "string" === typeof IF ? {
                id: VI.TagString,
                data: new SI(IF)
              } : {
                id: VI.TagBinary,
                data: IF
              }]
            })
          },
          IF = this.output._metadataTags,
          KF = new Set;
        for (const {
            key: sF,
            value: AF
          }
          of(0, iF.kc)(IF)) switch (sF) {
          case "title":
            cF("TITLE", AF), KF.add("TITLE");
            break;
          case "description":
            cF("DESCRIPTION", AF), KF.add("DESCRIPTION");
            break;
          case "artist":
            cF("ARTIST", AF), KF.add("ARTIST");
            break;
          case "album":
            cF("ALBUM", AF), KF.add("ALBUM");
            break;
          case "albumArtist":
            cF("ALBUM_ARTIST", AF), KF.add("ALBUM_ARTIST");
            break;
          case "genre":
            cF("GENRE", AF), KF.add("GENRE");
            break;
          case "beatsPerMinute":
            cF("BPM", AF.toString()), KF.add("BPM");
            break;
          case "comment":
            cF("COMMENT", AF), KF.add("COMMENT");
            break;
          case "lyrics":
            cF("LYRICS", AF), KF.add("LYRICS");
            break;
          case "date":
            cF("DATE", AF.toISOString().slice(0, 10)), KF.add("DATE");
            break;
          case "trackNumber":
            cF("PART_NUMBER", void 0 !== IF.tracksTotal ? `${AF}/${IF.tracksTotal}` : AF.toString()), KF.add("PART_NUMBER");
            break;
          case "discNumber":
            cF("DISC", void 0 !== IF.discsTotal ? `${AF}/${IF.discsTotal}` : AF.toString()), KF.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, iF.M)(sF)
        }
        if (IF.raw)
          for (const sF in IF.raw) {
            const FF = IF.raw[sF];
            null == FF || KF.has(sF) || ("string" === typeof FF || FF instanceof Uint8Array) && cF(sF, FF)
          }
        0 !== FF.length && (this.tagsElement = {
          id: VI.Tags,
          data: [{
            id: VI.Tag,
            data: [{
              id: VI.Targets,
              data: [{
                id: VI.TargetTypeValue,
                data: 50
              }, {
                id: VI.TargetType,
                data: "MOVIE"
              }]
            }, ...FF]
          }]
        })
      }
      maybeCreateAttachments() {
        const FF = this.output._metadataTags,
          cF = [],
          IF = new Set,
          KF = FF.images ?? [];
        for (const sF of KF) {
          let FF, KF = sF.name;
          if (void 0 === KF) {
            KF = ("coverFront" === sF.kind ? "cover" : "coverBack" === sF.kind ? "back" : "image") + ((0, iF.Bb)(sF.mimeType) ?? "")
          }
          for (;;) {
            FF = 0n;
            for (let cF = 0; cF < 8; cF++) FF <<= 8n, FF |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== FF && !IF.has(FF)) break
          }
          IF.add(FF), cF.push({
            id: VI.AttachedFile,
            data: [void 0 !== sF.description ? {
              id: VI.FileDescription,
              data: new SI(sF.description)
            } : null, {
              id: VI.FileName,
              data: new SI(KF)
            }, {
              id: VI.FileMediaType,
              data: sF.mimeType
            }, {
              id: VI.FileData,
              data: sF.data
            }, {
              id: VI.FileUID,
              data: FF
            }]
          })
        }
        for (const [sF, AF] of Object.entries(FF.raw ?? {})) {
          if (!(AF instanceof QF.b)) continue;
          /^\d+$/.test(sF) && (KF.find((FF => FF.mimeType === AF.mimeType && (0, iF.vd)(FF.data, AF.data))) || cF.push({
            id: VI.AttachedFile,
            data: [void 0 !== AF.description ? {
              id: VI.FileDescription,
              data: new SI(AF.description)
            } : null, {
              id: VI.FileName,
              data: new SI(AF.name ?? "")
            }, {
              id: VI.FileMediaType,
              data: AF.mimeType ?? ""
            }, {
              id: VI.FileData,
              data: AF.data
            }, {
              id: VI.FileUID,
              data: BigInt(sF)
            }]
          }))
        }
        0 !== cF.length && (this.attachmentsElement = {
          id: VI.Attachments,
          data: cF
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const FF = {
          id: VI.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = FF, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(FF), this.format._options.onSegmentHeader) {
          const {
            data: FF,
            start: cF
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(FF, cF)
        }
      }
      createCues() {
        this.cues = {
          id: VI.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, iF.O)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const FF of this.output.tracks)
          if (!FF.source._closed && !this.trackDatas.some((cF => cF.track === FF))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const FF = this.trackDatas.map((FF => {
          if ("video" === FF.type) return FF.info.decoderConfig.codec;
          if ("audio" === FF.type) return FF.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [FF.track.source._codec]
        }));
        return (FF => {
          let cF = (FF.hasVideo ? "video/" : FF.hasAudio ? "audio/" : "application/") + (FF.isWebM ? "webm" : "x-matroska");
          FF.codecStrings.length > 0 && (cF += `; codecs="${[...new Set(FF.codecStrings.filter(Boolean))].join(", ")}"`);
          return cF
        })({
          isWebM: this.format instanceof HI,
          hasVideo: this.trackDatas.some((FF => "video" === FF.type)),
          hasAudio: this.trackDatas.some((FF => "audio" === FF.type)),
          codecStrings: FF
        })
      }
      getVideoTrackData(FF, cF, IF) {
        const KF = this.trackDatas.find((cF => cF.track === FF));
        if (KF) return KF;
        (0, sF.V)(IF, FF.source._codec), (0, iF.O)(IF), (0, iF.O)(IF.decoderConfig), (0, iF.O)(void 0 !== IF.decoderConfig.codedWidth), (0, iF.O)(void 0 !== IF.decoderConfig.codedHeight);
        const AF = IF.decoderConfig.displayAspectWidth,
          uF = IF.decoderConfig.displayAspectHeight,
          bF = void 0 === AF || void 0 === uF ? null : (0, iF.fd)({
            num: AF,
            den: uF
          }),
          oF = {
            track: FF,
            type: "video",
            info: {
              width: IF.decoderConfig.codedWidth,
              height: IF.decoderConfig.codedHeight,
              aspectRatio: bF,
              decoderConfig: IF.decoderConfig,
              alphaMode: FF.metadata.canBeTransparent || (cF ? !!cF.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: IF.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === FF.source._codec ? oF.codecPrivate = new Uint8Array((0, sF.J)(oF.info.decoderConfig.codec)) : "av1" === FF.source._codec ? oF.codecPrivate = new Uint8Array((0, sF.H)(oF.info.decoderConfig.codec)) : "prores" === FF.source._codec && (oF.codecPrivate = iF.md.encode(IF.decoderConfig.codec)), this.trackDatas.push(oF), this.trackDatas.sort(((FF, cF) => FF.track.id - cF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), oF
      }
      getAudioTrackData(FF, cF, IF) {
        const AF = this.trackDatas.find((cF => cF.track === FF));
        if (AF) return AF;
        (0, sF.Q)(IF, FF.source._codec), (0, iF.O)(IF), (0, iF.O)(IF.decoderConfig);
        const uF = {
          ...IF.decoderConfig
        };
        let oF = !1;
        if ("aac" === FF.source._codec && !uF.description) {
          if (!cF) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const FF = oI(bF.tempFromBytes(cF.data));
          if (!FF) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const IF = KF.i[FF.samplingFrequencyIndex],
            sF = KF.e[FF.channelConfiguration];
          if (void 0 === IF || void 0 === sF) throw new Error("Invalid ADTS frame header.");
          uF.description = (0, KF.k)({
            objectType: FF.objectType,
            outputSampleRate: IF,
            outputNumberOfChannels: sF
          }), oF = !0
        }
        const rF = {
          track: FF,
          type: "audio",
          info: {
            numberOfChannels: IF.decoderConfig.numberOfChannels,
            sampleRate: IF.decoderConfig.sampleRate,
            decoderConfig: uF,
            requiresAdtsStripping: oF
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: uF.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(rF), this.trackDatas.sort(((FF, cF) => FF.track.id - cF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), rF
      }
      getSubtitleTrackData(FF, cF) {
        const IF = this.trackDatas.find((cF => cF.track === FF));
        if (IF) return IF;
        (0, sF.U)(cF), (0, iF.O)(cF), (0, iF.O)(cF.config);
        const KF = {
          track: FF,
          type: "subtitle",
          info: {
            config: cF.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: iF.md.encode(cF.config.description),
          closed: !1
        };
        return this.trackDatas.push(KF), this.trackDatas.sort(((FF, cF) => FF.track.id - cF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), KF
      }
      async addEncodedVideoPacket(FF, cF, IF) {
        const KF = await this.mutex.acquire();
        try {
          const KF = this.getVideoTrackData(FF, cF, IF);
          KF.info.alphaMode ??= !!cF.sideData.alpha;
          let sF = cF.data;
          if ("prores" === FF.source._codec) {
            if (sF.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            sF = sF.subarray(8)
          }
          const AF = "key" === cF.type;
          this.validateTimestamp(KF.track, cF.timestamp, AF);
          let uF = cF.timestamp,
            bF = cF.duration;
          void 0 !== FF.metadata.frameRate && (uF = (0, iF.Qc)(uF, FF.metadata.frameRate), bF = (0, iF.Qc)(bF, FF.metadata.frameRate));
          const oF = KF.info.alphaMode ? cF.sideData.alpha ?? null : null,
            rF = this.createInternalChunk(sF, uF, bF, cF.type, oF);
          "vp9" === FF.source._codec && this.fixVP9ColorSpace(KF, rF), KF.chunkQueue.push(rF), await this.interleaveChunks()
        } finally {
          KF()
        }
      }
      async addEncodedAudioPacket(FF, cF, IF) {
        const KF = await this.mutex.acquire();
        try {
          const KF = this.getAudioTrackData(FF, cF, IF);
          let sF = cF.data;
          if (KF.info.requiresAdtsStripping) {
            const FF = oI(bF.tempFromBytes(sF));
            if (!FF) throw new Error("Expected ADTS frame, didn't get one.");
            const cF = null === FF.crcCheck ? 7 : 9;
            sF = sF.subarray(cF)
          }
          const AF = "key" === cF.type;
          this.validateTimestamp(KF.track, cF.timestamp, AF);
          const uF = this.createInternalChunk(sF, cF.timestamp, cF.duration, cF.type);
          KF.chunkQueue.push(uF), await this.interleaveChunks()
        } finally {
          KF()
        }
      }
      async addSubtitleCue(FF, cF, IF) {
        const KF = await this.mutex.acquire();
        try {
          const KF = this.getSubtitleTrackData(FF, IF);
          this.validateTimestamp(KF.track, cF.timestamp, !0);
          let sF = cF.text;
          const AF = Math.round(1e3 * cF.timestamp);
          JF.g.lastIndex = 0, sF = sF.replace(JF.g, (FF => {
            const cF = (0, JF.i)(FF.slice(1, -1)) - AF;
            return `<${(0,JF.e)(cF)}>`
          }));
          const uF = iF.md.encode(sF),
            bF = `${cF.settings??""}\n${cF.identifier??""}\n${cF.notes??""}`,
            oF = this.createInternalChunk(uF, cF.timestamp, cF.duration, "key", bF.trim() ? iF.md.encode(bF) : null);
          KF.chunkQueue.push(oF), await this.interleaveChunks()
        } finally {
          KF()
        }
      }
      async interleaveChunks() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (FF || this.allTracksAreKnown()) {
          FF: for (;;) {
            let cF = null,
              IF = 1 / 0;
            for (const sF of this.trackDatas) {
              if (!FF && 0 === sF.chunkQueue.length && !sF.closed) break FF;
              sF.chunkQueue.length > 0 && sF.chunkQueue[0].timestamp < IF && (cF = sF, IF = sF.chunkQueue[0].timestamp)
            }
            if (!cF) break;
            const KF = cF.chunkQueue.shift();
            this.writeBlock(cF, KF)
          }
          FF || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(FF, cF) {
        if ("key" !== cF.type) return;
        if (!FF.info.decoderConfig.colorSpace || !FF.info.decoderConfig.colorSpace.matrix) return;
        const IF = new BF.d(cF.data);
        IF.skipBits(2);
        const KF = IF.readBits(1),
          sF = (IF.readBits(1) << 1) + KF;
        3 === sF && IF.skipBits(1);
        if (IF.readBits(1)) return;
        if (0 !== IF.readBits(1)) return;
        IF.skipBits(2);
        if (4817730 !== IF.readBits(24)) return;
        sF >= 2 && IF.skipBits(1);
        const AF = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [FF.info.decoderConfig.colorSpace.matrix];
        (0, iF.Cd)(cF.data, IF.pos, IF.pos + 3, AF)
      }
      createInternalChunk(FF, cF, IF, KF) {
        return {
          data: FF,
          type: KF,
          timestamp: cF,
          duration: IF,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(FF, cF) {
        this.segment || this.createSegment();
        const IF = Math.round(1e3 * cF.timestamp),
          KF = this.trackDatas.every((IF => {
            if (FF === IF) return "key" === cF.type;
            const KF = IF.chunkQueue[0];
            return KF ? "key" === KF.type : IF.closed
          }));
        let sF = !1;
        if (this.currentCluster) {
          (0, iF.O)(null !== this.currentClusterStartMsTimestamp), (0, iF.O)(null !== this.currentClusterMaxMsTimestamp);
          const FF = IF - this.currentClusterStartMsTimestamp;
          sF = KF && IF > this.currentClusterMaxMsTimestamp && FF >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || FF > 32767
        } else sF = !0;
        sF && this.createNewCluster(IF);
        const AF = IF - this.currentClusterStartMsTimestamp;
        if (AF < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const FF = this.format instanceof HI ? "WebM" : "Matroska";
            uF.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${FF}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const bF = new Uint8Array(4),
          oF = new DataView(bF.buffer);
        oF.setUint8(0, 128 | FF.track.id), oF.setInt16(1, AF, !1);
        const rF = Math.round(1e3 * cF.duration);
        if (!!cF.additions || "subtitle" === FF.type) {
          const KF = {
            id: VI.BlockGroup,
            data: [{
              id: VI.Block,
              data: [bF, cF.data]
            }, "delta" === cF.type ? {
              id: VI.ReferenceBlock,
              data: new JI(FF.lastWrittenMsTimestamp - IF)
            } : null, cF.additions ? {
              id: VI.BlockAdditions,
              data: [{
                id: VI.BlockMore,
                data: [{
                  id: VI.BlockAddID,
                  data: 1
                }, {
                  id: VI.BlockAdditional,
                  data: cF.additions
                }]
              }]
            } : null, rF > 0 ? {
              id: VI.BlockDuration,
              data: rF
            } : null]
          };
          this.ebmlWriter.writeEBML(KF)
        } else {
          oF.setUint8(3, Number("key" === cF.type) << 7);
          const FF = {
            id: VI.SimpleBlock,
            data: [bF, cF.data]
          };
          this.ebmlWriter.writeEBML(FF)
        }
        this.startTimestamp = Math.min(this.startTimestamp, IF), this.endTimestamp = Math.max(this.endTimestamp, IF + rF), FF.lastWrittenMsTimestamp = IF, this.trackDatasInCurrentCluster.has(FF) || this.trackDatasInCurrentCluster.set(FF, {
          firstMsTimestamp: IF
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, IF)
      }
      createNewCluster(FF) {
        FF = Math.max(0, FF), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: VI.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: VI.Timestamp,
            data: FF
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = FF, this.currentClusterMaxMsTimestamp = FF, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, iF.O)(this.currentCluster), !this.format._options.appendOnly) {
          const FF = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            cF = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(FF, 5), this.writer.seek(cF)
        }
        if (this.format._options.onCluster) {
          (0, iF.O)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: FF,
            start: cF
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(FF, cF, this.currentClusterStartMsTimestamp / 1e3)
        }
        const FF = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          cF = new Map;
        for (const [KF, {
            firstMsTimestamp: sF
          }] of this.trackDatasInCurrentCluster) cF.has(sF) || cF.set(sF, []), cF.get(sF).push(KF);
        const IF = [...cF.entries()].sort(((FF, cF) => FF[0] - cF[0]));
        for (const [KF, sF] of IF)(0, iF.O)(this.cues), this.cues.data.push({
          id: VI.CuePoint,
          data: [{
            id: VI.CueTime,
            data: Math.max(0, KF)
          }, ...sF.map((cF => ({
            id: VI.CueTrackPositions,
            data: [{
              id: VI.CueTrack,
              data: cF.track.id
            }, {
              id: VI.CueClusterPosition,
              data: FF
            }]
          })))]
        })
      }
      async onTrackClose(FF) {
        const cF = await this.mutex.acquire(),
          IF = this.trackDatas.find((cF => cF.track === FF));
        IF && (IF.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), cF()
      }
      async finalize() {
        const FF = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const cF of this.trackDatas) cF.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, iF.O)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const FF = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(FF, 6);
          const cF = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new BI(cF), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, iF.O)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        FF()
      }
    }
    const LI = new Uint32Array(256);
    for (let OI = 0; OI < 256; OI++) {
      let FF = OI << 24;
      for (let cF = 0; cF < 8; cF++) FF = 2147483648 & FF ? FF << 1 ^ 79764919 : FF << 1;
      LI[OI] = FF >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const CI = new Uint32Array(256);
    for (let OI = 0; OI < 256; OI++) {
      let FF = OI << 24;
      for (let cF = 0; cF < 8; cF++) FF = 2147483648 & FF ? FF << 1 ^ 79764919 : FF << 1;
      CI[OI] = FF >>> 0 & 4294967295
    }
    const xI = FF => {
        let cF = 4294967295;
        for (let IF = 0; IF < FF.length; IF++) {
          const KF = FF[IF];
          cF = (cF << 8 ^ CI[cF >>> 24 ^ KF]) >>> 0
        }
        return cF
      },
      aI = new Uint8Array(16);
    {
      const FF = (0, iF.rd)(aI);
      aI[0] = 0, FF.setUint16(1, 45069, !1), FF.setUint16(3, 1, !1), aI[5] = 193, aI[6] = 0, aI[7] = 0, FF.setUint16(8, 1, !1), FF.setUint16(10, 61440, !1), FF.setUint32(12, xI(aI.subarray(0, 12)), !1)
    }
    var qI;
    IF(43102);
    ! function(FF) {
      FF[FF.PCM = 1] = "PCM", FF[FF.IEEE_FLOAT = 3] = "IEEE_FLOAT", FF[FF.ALAW = 6] = "ALAW", FF[FF.MULAW = 7] = "MULAW", FF[FF.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(qI || (qI = {}));
    IF(43106), IF(43122), IF(43014);
    class PI {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((FF => sF.v.includes(FF)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((FF => sF.b.includes(FF)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((FF => sF.s.includes(FF)))
      }
      _codecUnsupportedHint(FF) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class TI extends PI {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (void 0 !== FF.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(FF.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== FF.minimumFragmentDuration && (!(0, iF.Xb)(FF.minimumFragmentDuration) || FF.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== FF.onFtyp && "function" !== typeof FF.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== FF.onMoov && "function" !== typeof FF.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== FF.onMdat && "function" !== typeof FF.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== FF.onMoof && "function" !== typeof FF.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== FF.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(FF.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = FF
      }
      getSupportedTrackCounts() {
        const FF = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: FF
          },
          audio: {
            min: 0,
            max: FF
          },
          subtitle: {
            min: 0,
            max: FF
          },
          total: {
            min: 0,
            max: FF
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
      _createMuxer(FF) {
        return new YI(FF, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class dI extends TI {
      constructor(FF) {
        super(FF)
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
        return [...sF.v, ...sF.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...sF.s]
      }
      _codecUnsupportedHint(FF) {
        return (new yI).getSupportedCodecs().includes(FF) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class XI extends TI {
      constructor(FF) {
        super(FF)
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
        return [...sF.v, ...sF.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...sF.s]
      }
    }
    class yI extends TI {
      constructor(FF) {
        super(FF)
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
        return [...sF.v, ...sF.b]
      }
      _codecUnsupportedHint(FF) {
        return (new dI).getSupportedCodecs().includes(FF) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class lI extends PI {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (void 0 !== FF.appendOnly && "boolean" !== typeof FF.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== FF.minimumClusterDuration && (!(0, iF.Xb)(FF.minimumClusterDuration) || FF.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== FF.onEbmlHeader && "function" !== typeof FF.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== FF.onSegmentHeader && "function" !== typeof FF.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== FF.onCluster && "function" !== typeof FF.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = FF
      }
      _createMuxer(FF) {
        return new DI(FF, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const FF = 127;
        return {
          video: {
            min: 0,
            max: FF
          },
          audio: {
            min: 0,
            max: FF
          },
          subtitle: {
            min: 0,
            max: FF
          },
          total: {
            min: 0,
            max: FF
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
        return [...sF.v, ...sF.i, ...sF.o.filter((FF => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(FF))), ...sF.s]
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
    class HI extends lI {
      constructor(FF) {
        super(FF)
      }
      getSupportedCodecs() {
        return [...sF.v.filter((FF => ["vp8", "vp9", "av1"].includes(FF))), ...sF.b.filter((FF => ["opus", "vorbis"].includes(FF))), ...sF.s]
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
      _codecUnsupportedHint(FF) {
        return (new lI).getSupportedCodecs().includes(FF) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43014: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => VF
    });
    var KF = IF(43019),
      sF = IF(43025),
      AF = IF(43028),
      uF = IF(43122),
      iF = IF(43087),
      bF = IF(43082),
      oF = IF(43064),
      rF = IF(43102),
      GF = IF(43052);
    const kF = ["video", "audio", "subtitle"];
    class QF {
      constructor(FF, cF, IF, KF, sF) {
        this.id = FF, this.output = cF, this.type = IF, this.source = KF, this.metadata = sF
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
      canBePairedWith(FF) {
        if (!(FF instanceof QF)) throw new TypeError("other must be an OutputTrack.");
        if (this === FF) return !1;
        const cF = (0, KF.qd)(this.metadata.group),
          IF = (0, KF.qd)(FF.metadata.group);
        for (const KF of cF) {
          if (this.type !== FF.type && IF.some((FF => KF === FF))) return !0;
          if (IF.some((FF => KF._pairedGroups.has(FF)))) return !0
        }
        return !1
      }
    }
    class YF extends QF {
      constructor(FF, cF, IF, KF) {
        super(FF, cF, "video", IF, KF)
      }
    }
    class zF extends QF {
      constructor(FF, cF, IF, KF) {
        super(FF, cF, "audio", IF, KF)
      }
    }
    class BF extends QF {
      constructor(FF, cF, IF, KF) {
        super(FF, cF, "subtitle", IF, KF)
      }
    }
    class JF {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(FF) {
        if (!(FF instanceof JF)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === FF) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(FF), FF._pairedGroups.add(this)
      }
    }
    const SF = FF => {
      if (!FF || "object" !== typeof FF) throw new TypeError("metadata must be an object.");
      if (void 0 !== FF.languageCode && !(0, KF.Sb)(FF.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== FF.name && "string" !== typeof FF.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== FF.disposition && (0, sF.o)(FF.disposition), void 0 !== FF.maximumPacketCount && (!Number.isInteger(FF.maximumPacketCount) || FF.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== FF.bitrate && (!Number.isFinite(FF.bitrate) || FF.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== FF.averageBitrate && (!Number.isFinite(FF.averageBitrate) || FF.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== FF.group && !(FF.group instanceof JF) && (!Array.isArray(FF.group) || FF.group.some((FF => !(FF instanceof JF))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class VF extends KF.n {
      get target() {
        const FF = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(FF);
        const cF = this._getRootTarget();
        if ((0, KF.bc)(cF)) throw new TypeError(FF);
        return cF
      }
      constructor(FF) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new JF, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new KF.e, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (!(FF.format instanceof AF.j)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(FF.target instanceof iF.i || FF.target instanceof iF.f)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (FF.target instanceof iF.i && this._rememberTarget(FF.target), void 0 !== FF.initTarget && !(FF.initTarget instanceof iF.i) && "function" !== typeof FF.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== FF.onFinalize && "function" !== typeof FF.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = FF.format, this.nG = FF.target, this._onFinalize = FF.onFinalize ?? null, this._initTarget = FF.initTarget ?? null, this._initTarget instanceof iF.i && this._rememberTarget(this._initTarget), this._muxer = FF.format._createMuxer(this)
      }
      _getTargetValidated(FF) {
        (0, KF.O)(this.nG instanceof iF.f);
        const cF = this.nG.getTarget(FF),
          IF = FF => {
            if (!(FF instanceof iF.i)) throw new TypeError("getTarget must return a Target.");
            return FF
          };
        return (0, KF.bc)(cF) ? cF.then(IF) : IF(cF)
      }
      async _getTarget(FF) {
        (0, KF.O)(this.nG instanceof iF.f);
        const cF = await this._getTargetValidated(FF);
        return this._emit("target", {
          target: cF,
          request: FF,
          isRoot: FF.isRoot
        }), "canceled" === this.state ? await cF._close() : this._rememberTarget(cF), cF
      }
      _rememberTarget(FF) {
        this._unfinalizedTargets.add(FF), FF.on("finalized", (() => this._unfinalizedTargets.delete(FF)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, KF.O)(null !== this._initTarget), this._initTarget instanceof iF.i) return this._initTarget;
        const FF = await this._initTarget();
        return "canceled" === this.state ? await FF._close() : this._rememberTarget(FF), FF
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.nG instanceof iF.i) return this._emit("target", {
          target: this.nG,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.nG, this.nG;
        const FF = {
            path: this.nG.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          cF = this._getTargetValidated(FF),
          IF = cF => ("canceled" === this.state ? cF._close() : this._rememberTarget(cF), this._emit("target", {
            target: cF,
            request: FF,
            isRoot: !0
          }), this._rootTarget = cF, cF);
        return (0, KF.bc)(cF) ? this._rootTargetPromise = cF.then(IF) : IF(cF)
      }
      _getRootWriter(FF) {
        return this._rootWriterPromise ??= (async () => {
          const cF = await this._getRootTarget(),
            IF = new bF.e(cF, "boolean" === typeof FF ? FF : FF(cF));
          return IF.start(), IF
        })()
      }
      addVideoTrack(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(FF instanceof uF.m)) throw new TypeError("source must be a VideoSource.");
        if (SF(cF), void 0 !== cF.rotation && ![0, 90, 180, 270].includes(cF.rotation)) throw new TypeError(`Invalid video rotation: ${cF.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== cF.flip && "boolean" !== typeof cF.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== cF.transformationMatrix && (!Array.isArray(cF.transformationMatrix) || 9 !== cF.transformationMatrix.length || !cF.transformationMatrix.every((FF => Number.isFinite(FF))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== cF.frameRate && (!Number.isFinite(cF.frameRate) || cF.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${cF.frameRate}. Must be a positive number.`);
        if (void 0 !== cF.hasOnlyKeyPackets && "boolean" !== typeof cF.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== cF.canBeTransparent && "boolean" !== typeof cF.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== cF.decoderConfig && (0, GF.V)({
            decoderConfig: cF.decoderConfig
          }, FF._codec), void 0 !== cF.primingPacket) {
          if (!(cF.primingPacket instanceof rF.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === cF.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const IF = {
          ...cF
        };
        return IF.group ??= this.defaultTrackGroup, this._addTrack(new YF(this.tracks.length + 1, this, FF, IF))
      }
      addAudioTrack(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(FF instanceof uF.b)) throw new TypeError("source must be an AudioSource.");
        if (SF(cF), void 0 !== cF.decoderConfig && (0, GF.Q)({
            decoderConfig: cF.decoderConfig
          }, FF._codec), void 0 !== cF.primingPacket) {
          if (!(cF.primingPacket instanceof rF.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === cF.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const IF = {
          ...cF
        };
        return IF.group ??= this.defaultTrackGroup, this._addTrack(new zF(this.tracks.length + 1, this, FF, IF))
      }
      addSubtitleTrack(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(FF instanceof uF.k)) throw new TypeError("source must be a SubtitleSource.");
        SF(cF);
        const IF = {
          ...cF
        };
        return IF.group ??= this.defaultTrackGroup, this._addTrack(new BF(this.tracks.length + 1, this, FF, IF))
      }
      setMetadataTags(FF) {
        if ((0, sF.n)(FF), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = FF
      }
      _addTrack(FF) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (FF.source._connectedTrack) throw new Error("Source is already used for a track.");
        const cF = this.format.getSupportedTrackCounts(),
          IF = this.tracks.reduce(((cF, IF) => cF + (IF.type === FF.type ? 1 : 0)), 0),
          KF = cF[FF.type].max;
        if (IF === KF) throw new Error(0 === KF ? `${this.format._name} does not support ${FF.type} tracks.` : `${this.format._name} does not support more than ${KF} ${FF.type} track` + (1 === KF ? "" : "s") + ".");
        const sF = cF.total.max;
        if (this.tracks.length === sF) throw new Error(`${this.format._name} does not support more than ${sF} tracks` + (1 === sF ? "" : "s") + " in total.");
        if (FF.isVideoTrack()) {
          const cF = this.format.getSupportedVideoCodecs();
          if (0 === cF.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(FF.source._codec));
          if (!cF.includes(FF.source._codec)) throw new Error(`Codec '${FF.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${cF.map((FF=>`'${FF}'`)).join(", ")}.` + this.format._codecUnsupportedHint(FF.source._codec))
        } else if (FF.isAudioTrack()) {
          const cF = this.format.getSupportedAudioCodecs();
          if (0 === cF.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(FF.source._codec));
          if (!cF.includes(FF.source._codec)) throw new Error(`Codec '${FF.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${cF.map((FF=>`'${FF}'`)).join(", ")}.` + this.format._codecUnsupportedHint(FF.source._codec))
        } else if (FF.isSubtitleTrack()) {
          const cF = this.format.getSupportedSubtitleCodecs();
          if (0 === cF.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(FF.source._codec));
          if (!cF.includes(FF.source._codec)) throw new Error(`Codec '${FF.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${cF.map((FF=>`'${FF}'`)).join(", ")}.` + this.format._codecUnsupportedHint(FF.source._codec))
        }
        return this.tracks.push(FF), FF.source._connectedTrack = FF, FF
      }
      hasEnoughTracks() {
        const FF = this.format.getSupportedTrackCounts();
        for (const IF of kF) {
          if (this.tracks.reduce(((FF, cF) => FF + (cF.type === IF ? 1 : 0)), 0) < FF[IF].min) return !1
        }
        const cF = FF.total.min;
        return !(this.tracks.length < cF)
      }
      async start() {
        const FF = this.format.getSupportedTrackCounts();
        for (const IF of kF) {
          const cF = this.tracks.reduce(((FF, cF) => FF + (cF.type === IF ? 1 : 0)), 0),
            KF = FF[IF].min;
          if (cF < KF) throw new Error(KF === FF[IF].max ? `${this.format._name} requires exactly ${KF} ${IF} track${1===KF?"":"s"}.` : `${this.format._name} requires at least ${KF} ${IF} track${1===KF?"":"s"}.`)
        }
        const cF = FF.total.min;
        if (this.tracks.length < cF) throw new Error(cF === FF.total.max ? `${this.format._name} requires exactly ${cF} track` + (1 === cF ? "" : "s") + "." : `${this.format._name} requires at least ${cF} track` + (1 === cF ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (oF.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const FF = this._mutex.acquire();
          try {
            await this._muxer.start();
            const FF = this.tracks.map((FF => FF.source._start()));
            await Promise.all(FF)
          } finally {
            (await FF)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const FF = await this._mutex.acquire();
          try {
            const FF = this.tracks.map((FF => FF.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(FF), await Promise.all([...this._unfinalizedTargets].map((FF => FF._close()))), this._unfinalizedTargets.clear()
          } finally {
            FF()
          }
        })() : void("finalized" === this.state && oF.d._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (oF.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const FF = await this._mutex.acquire();
          try {
            const FF = this.tracks.map((FF => FF.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(FF), await this._muxer.finalize(), this._rootWriterPromise) {
              const FF = await this._rootWriterPromise;
              FF.finalized || (await FF.flush(), await FF.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (cF) {
            throw this.state = "canceled", cF
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((FF => FF._close().catch((() => {}))))), this._unfinalizedTargets.clear(), FF()
          }
        })()
      }
    }
  },
  43102: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      e: () => sF
    });
    var KF = IF(43019);
    const sF = new Uint8Array(0);
    class AF {
      constructor(FF, cF, IF, KF) {
        let AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          uF = arguments.length > 5 ? arguments[5] : void 0,
          iF = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = FF, this.type = cF, this.timestamp = IF, this.duration = KF, this.sequenceNumber = AF, FF === sF && void 0 === uF) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === uF && (uF = FF.byteLength), !(FF instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== cF && "delta" !== cF) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(IF)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(KF) || KF < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(AF)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(uF) || uF < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== iF && ("object" !== typeof iF || !iF)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== iF?.alpha && !(iF.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== iF?.alphaByteLength && (!Number.isInteger(iF.alphaByteLength) || iF.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = uF, this.sideData = iF ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === sF
      }
      get microsecondTimestamp() {
        return Math.trunc(KF.x * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(KF.x * this.duration)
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
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: FF,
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
      static fromEncodedChunk(FF, cF) {
        if (!(FF instanceof EncodedVideoChunk || FF instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const IF = new Uint8Array(FF.byteLength);
        return FF.copyTo(IF), new AF(IF, FF.type, FF.timestamp / 1e6, (FF.duration ?? 0) / 1e6, void 0, void 0, cF)
      }
      clone(FF) {
        if (void 0 !== FF && ("object" !== typeof FF || null === FF)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== FF?.data && !(FF.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== FF?.type && "key" !== FF.type && "delta" !== FF.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== FF?.timestamp && !Number.isFinite(FF.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== FF?.duration && !Number.isFinite(FF.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== FF?.sequenceNumber && !Number.isFinite(FF.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== FF?.sideData && ("object" !== typeof FF.sideData || null === FF.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new AF(FF?.data ?? this.data, FF?.type ?? this.type, FF?.timestamp ?? this.timestamp, FF?.duration ?? this.duration, FF?.sequenceNumber ?? this.sequenceNumber, this.byteLength, FF?.sideData ?? this.sideData)
      }
    }
  },
  43115: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => qF,
      f: () => QF,
      g: () => OF,
      j: () => lF,
      n: () => RF
    });
    var KF = IF(43019),
      sF = IF(43064),
      AF = function(FF, cF, IF) {
        if (null !== cF && void 0 !== cF) {
          if ("object" !== typeof cF && "function" !== typeof cF) throw new TypeError("Object expected.");
          var KF, sF;
          if (IF) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            KF = cF[Symbol.asyncDispose]
          }
          if (void 0 === KF) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            KF = cF[Symbol.dispose], IF && (sF = KF)
          }
          if ("function" !== typeof KF) throw new TypeError("Object not disposable.");
          sF && (KF = function() {
            try {
              sF.call(this)
            } catch (FF) {
              return Promise.reject(FF)
            }
          }), FF.stack.push({
            value: cF,
            dispose: KF,
            async: IF
          })
        } else IF && FF.stack.push({
          async: !0
        });
        return cF
      },
      uF = function(FF) {
        return function(cF) {
          function IF(IF) {
            cF.error = cF.hasError ? new FF(IF, cF.error, "An error was suppressed during disposal.") : IF, cF.hasError = !0
          }
          var KF, sF = 0;
          return function FF() {
            for (; KF = cF.stack.pop();) try {
              if (!KF.async && 1 === sF) return sF = 0, cF.stack.push(KF), Promise.resolve().then(FF);
              if (KF.dispose) {
                var AF = KF.dispose.call(KF.value);
                if (KF.async) return sF |= 2, Promise.resolve(AF).then(FF, (function(cF) {
                  return IF(cF), FF()
                }))
              } else sF |= 1
            } catch (uF) {
              IF(uF)
            }
            if (1 === sF) return cF.hasError ? Promise.reject(cF.error) : Promise.resolve();
            if (cF.hasError) throw cF.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(FF, cF, IF) {
        var KF = new Error(IF);
        return KF.name = "SuppressedError", KF.error = FF, KF.suppressed = cF, KF
      });
    (0, KF.Ac)();
    let iF = -1 / 0,
      bF = -1 / 0,
      oF = null;
    "undefined" !== typeof FinalizationRegistry && (oF = new FinalizationRegistry((FF => {
      const cF = performance.now();
      "video" === FF.type ? (cF - iF >= 1e3 && (sF.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), iF = cF), "undefined" !== typeof VideoFrame && FF.data instanceof VideoFrame && FF.data.close()) : (cF - bF >= 1e3 && (sF.d._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), bF = cF), "undefined" !== typeof AudioData && FF.data instanceof AudioData && FF.data.close())
    })));
    class rF {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const GF = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      kF = new Set(GF);
    class QF {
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
        return Math.trunc(KF.x * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(KF.x * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(FF, cF) {
        if (this._closed = !1, FF instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && FF instanceof SharedArrayBuffer || ArrayBuffer.isView(FF)) {
          if (!cF || "object" !== typeof cF) throw new TypeError("init must be an object.");
          if (void 0 === cF.format || !kF.has(cF.format)) throw new TypeError("init.format must be one of: " + GF.join(", "));
          if (!Number.isInteger(cF.codedWidth) || cF.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(cF.codedHeight) || cF.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== cF.rotation && ![0, 90, 180, 270].includes(cF.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== cF.flip && "boolean" !== typeof cF.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(cF.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== cF.duration && (!Number.isFinite(cF.duration) || cF.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== cF.layout) {
            if (!Array.isArray(cF.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const FF of cF.layout) {
              if (!FF || "object" !== typeof FF || Array.isArray(FF)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(FF.offset) || FF.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(FF.stride) || FF.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== cF.visibleRect && (0, KF.xd)(cF.visibleRect, "init.visibleRect"), void 0 !== cF.displayWidth && (!Number.isInteger(cF.displayWidth) || cF.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== cF.displayHeight && (!Number.isInteger(cF.displayHeight) || cF.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== cF.displayWidth !== (void 0 !== cF.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = cF.format, this.rotation = cF.rotation ?? 0, this.flip = cF.flip ?? !1, this.timestamp = cF.timestamp, this.duration = cF.duration ?? 0;
          const IF = cF.layout ?? fF(cF.format, cF.codedWidth, cF.codedHeight);
          let sF = cF.colorSpace ?? null;
          null === sF && (sF = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: cF.visibleRect?.left ?? 0,
            top: cF.visibleRect?.top ?? 0,
            width: cF.visibleRect?.width ?? cF.codedWidth,
            height: cF.visibleRect?.height ?? cF.codedHeight
          }, void 0 !== cF.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? cF.displayWidth : cF.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? cF.displayHeight : cF.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = cF._doNotCopy ? (0, KF.td)(FF) : (0, KF.td)(FF).slice(), this._layout = IF, this.colorSpace = new SF(sF)
        } else if ("undefined" !== typeof VideoFrame && FF instanceof VideoFrame) {
          if (void 0 !== cF?.rotation && ![0, 90, 180, 270].includes(cF.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== cF?.flip && "boolean" !== typeof cF.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== cF?.timestamp && !Number.isFinite(cF?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== cF?.duration && (!Number.isFinite(cF.duration) || cF.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== cF?.visibleRect && (0, KF.xd)(cF.visibleRect, "init.visibleRect"), this._data = FF, this._layout = null, this.format = FF.format, this.visibleRect = {
            left: FF.visibleRect?.x ?? 0,
            top: FF.visibleRect?.y ?? 0,
            width: FF.visibleRect?.width ?? FF.codedWidth,
            height: FF.visibleRect?.height ?? FF.codedHeight
          }, this.rotation = cF?.rotation ?? 0, this.flip = cF?.flip ?? !1, this.squarePixelWidth = FF.displayWidth, this.squarePixelHeight = FF.displayHeight, this.timestamp = cF?.timestamp ?? FF.timestamp / 1e6, this.duration = cF?.duration ?? (FF.duration ?? 0) / 1e6, this.colorSpace = new SF(FF.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && FF instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && FF instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && FF instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && FF instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && FF instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && FF instanceof OffscreenCanvas) {
          if (!cF || "object" !== typeof cF) throw new TypeError("init must be an object.");
          if (void 0 !== cF.rotation && ![0, 90, 180, 270].includes(cF.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== cF.flip && "boolean" !== typeof cF.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(cF.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== cF.duration && (!Number.isFinite(cF.duration) || cF.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== cF.visibleRect && (0, KF.xd)(cF.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new QF(new VideoFrame(FF, {
            timestamp: Math.trunc(cF.timestamp * KF.x),
            duration: Math.trunc((cF.duration ?? 0) * KF.x) || void 0,
            visibleRect: cF.visibleRect && {
              x: cF.visibleRect.left,
              y: cF.visibleRect.top,
              width: cF.visibleRect.width,
              height: cF.visibleRect.height
            }
          }), cF);
          let IF = 0,
            sF = 0;
          if ("naturalWidth" in FF ? (IF = FF.naturalWidth, sF = FF.naturalHeight) : "videoWidth" in FF ? (IF = FF.videoWidth, sF = FF.videoHeight) : "width" in FF && (IF = Number(FF.width), sF = Number(FF.height)), !IF || !sF) throw new TypeError("Could not determine dimensions.");
          const AF = cF.visibleRect ?? {
              left: 0,
              top: 0,
              width: IF,
              height: sF
            },
            uF = new OffscreenCanvas(AF.width, AF.height),
            iF = uF.getContext("2d", {
              alpha: (0, KF.Ob)(),
              willReadFrequently: !0
            });
          if (!iF) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          iF.drawImage(FF, -AF.left, -AF.top), this._data = uF, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: AF.width,
            height: AF.height
          }, this.squarePixelWidth = AF.width, this.squarePixelHeight = AF.height, this.rotation = cF.rotation ?? 0, this.flip = cF.flip ?? !1, this.timestamp = cF.timestamp, this.duration = cF.duration ?? 0, this.colorSpace = new SF({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(FF instanceof rF)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!cF || "object" !== typeof cF) throw new TypeError("init must be an object.");
          if (void 0 !== cF.rotation && ![0, 90, 180, 270].includes(cF.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== cF.flip && "boolean" !== typeof cF.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(cF.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== cF.duration && (!Number.isFinite(cF.duration) || cF.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = FF, FF._referenceCount++, this.format = FF.getFormat(), null !== this.format && !GF.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: FF.getCodedWidth(),
              height: FF.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = FF.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = FF.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = cF.rotation ?? 0, this.flip = cF.flip ?? !1, this.timestamp = cF.timestamp, this.duration = cF.duration ?? 0, this.colorSpace = FF.getColorSpace()
        }
        this.encodeOptions = cF?.encodeOptions ?? {}, this.pixelAspectRatio = (0, KF.fd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), oF?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, KF.O)(null !== this._data), this._data instanceof rF ? new QF(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : VF(this._data) ? new QF(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, KF.O)(this._layout), new QF(this._data, {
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
        })) : new QF(this._data, {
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
        this._closed || (oF?.unregister(this), this._data instanceof rF ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : VF(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (pF(FF), this._closed) throw new Error("VideoSample is closed.");
        if (null == (FF.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (VF(this._data)) return this._data.allocationSize(FF);
        return eF(this, FF).allocationSize
      }
      async copyTo(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, KF.Eb)(FF)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (pF(cF), this._closed) throw new Error("VideoSample is closed.");
        if (null == (cF.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, KF.O)(null !== this._data), VF(this._data)) return this._data.copyTo(FF, cF);
        if (cF.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(cF.format)) {
          if (!(this._data instanceof rF)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const IF = this.toVideoFrame(),
              KF = await IF.copyTo(FF, cF);
            return IF.close(), KF
          } {
            const IF = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const KF = AF(IF, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, cF.colorSpace ?? "srgb"), !1);
              if (!(KF instanceof QF)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(KF.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${KF.format}' instead.`);
              return await KF.copyTo(FF, cF)
            } catch (kF) {
              IF.error = kF, IF.hasError = !0
            } finally {
              uF(IF)
            }
          }
        }
        const IF = eF(this, cF);
        (0, KF.O)(this.format);
        const sF = (0, KF.td)(FF);
        if (sF.byteLength < IF.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${IF.allocationSize}, Available: ${sF.byteLength}`);
        const iF = MF(this.format);
        let bF;
        if (this._data instanceof rF) {
          let FF = this._data.getDataPlanes();
          if ((0, KF.bc)(FF) && (FF = await FF), !Array.isArray(FF) || FF.some((FF => !(FF.data instanceof Uint8Array) || !Number.isInteger(FF.stride) || FF.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          bF = FF
        } else if (this._data instanceof Uint8Array)(0, KF.O)(this._layout), (0, KF.O)(this._layout.length === iF.length), bF = this._layout.map(((FF, cF) => {
          const IF = Math.ceil(this.codedHeight / iF[cF].heightDivisor);
          return {
            data: this._data.subarray(FF.offset, FF.offset + FF.stride * IF),
            stride: FF.stride
          }
        }));
        else {
          const FF = this._data.getContext("2d");
          (0, KF.O)(FF);
          const cF = FF.getImageData(0, 0, this.codedWidth, this.codedHeight);
          bF = [{
            data: (0, KF.td)(cF.data),
            stride: 4 * this.codedWidth
          }]
        }
        const oF = [],
          GF = iF.length;
        for (let KF = 0; KF < GF; KF++) {
          const FF = IF.computedLayouts[KF],
            cF = bF[KF].stride,
            AF = bF[KF].data;
          let uF = FF.sourceTop * cF;
          uF += FF.sourceLeftBytes;
          let iF = FF.destinationOffset;
          const rF = FF.sourceWidthBytes,
            GF = {
              offset: iF,
              stride: FF.destinationStride
            };
          for (let IF = 0; IF < FF.sourceHeight; IF++) {
            if (uF + rF > AF.byteLength) throw new Error("Source buffer OOB read.");
            if (iF + rF > sF.byteLength) throw new Error("Destination buffer OOB write.");
            const IF = AF.subarray(uF, uF + rF);
            sF.set(IF, iF), uF += cF, iF += FF.destinationStride
          }
          oF.push(GF)
        }
        if (void 0 !== cF.format) {
          const FF = this.format.startsWith("RGB") !== cF.format.startsWith("RGB"),
            KF = this.format.includes("X") && cF.format.includes("A");
          if (FF || KF)
            for (let cF = 0; cF < IF.allocationSize; cF += 4) {
              if (FF) {
                const FF = sF[cF],
                  IF = sF[cF + 2];
                sF[cF] = IF, sF[cF + 2] = FF
              }
              KF && (sF[cF + 3] = 255)
            }
        }
        return oF
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, KF.O)(null !== this._data), this._data instanceof rF) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const FF = this._data.getDataPlanes();
          if ((0, KF.bc)(FF)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const cF = FF.reduce(((FF, cF) => FF + cF.data.byteLength), 0),
            IF = new Uint8Array(cF);
          let sF = 0;
          const AF = [];
          for (const KF of FF) IF.set(KF.data, sF), AF.push(sF), sF += KF.data.byteLength;
          return new VideoFrame(IF, {
            format: this.format,
            layout: FF.map(((FF, cF) => ({
              offset: AF[cF],
              stride: FF.stride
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
        return VF(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, KF.O)(this._layout), new VideoFrame(this._data, {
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
      draw(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        let oF = 0,
          rF = 0,
          GF = this.displayWidth,
          kF = this.displayHeight,
          QF = 0,
          YF = 0,
          zF = this.displayWidth,
          BF = this.displayHeight;
        if (void 0 !== AF ? (oF = cF, rF = IF, GF = KF, kF = sF, QF = AF, YF = uF, void 0 !== iF ? (zF = iF, BF = bF) : (zF = GF, BF = kF)) : (QF = cF, YF = IF, void 0 !== KF && (zF = KF, BF = sF)), !("undefined" !== typeof CanvasRenderingContext2D && FF instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && FF instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(oF)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(rF)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(GF) || GF < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(kF) || kF < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(QF)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(YF)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(zF) || zF < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(BF) || BF < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: oF,
          sy: rF,
          sWidth: GF,
          sHeight: kF
        } = this._unmapSourceRegion(oF, rF, GF, kF, this.rotation, this.flip));
        const JF = this.toCanvasImageSource();
        FF.save();
        const SF = QF + zF / 2,
          VF = YF + BF / 2;
        FF.translate(SF, VF), this.flip && FF.scale(-1, 1), FF.rotate(this.rotation * Math.PI / 180);
        const tF = this.rotation % 180 === 0 ? 1 : zF / BF;
        FF.scale(1 / tF, tF), FF.drawImage(JF, oF, rF, GF, kF, -zF / 2, -BF / 2, zF, BF), FF.restore()
      }
      drawWithFit(FF, cF) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && FF instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && FF instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!cF || "object" !== typeof cF) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(cF.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== cF.rotation && ![0, 90, 180, 270].includes(cF.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== cF.flip && "boolean" !== typeof cF.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== cF.crop && RF(cF.crop, "options.");
        const IF = FF.canvas.width,
          KF = FF.canvas.height,
          sF = cF.rotation ?? this.rotation,
          AF = cF.flip ?? this.flip,
          [uF, iF] = sF % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let bF, oF, rF, GF, kF = cF.crop;
        kF && (kF = tF(kF, uF, iF));
        const {
          sx: QF,
          sy: YF,
          sWidth: zF,
          sHeight: BF
        } = this._unmapSourceRegion(cF.crop?.left ?? 0, cF.crop?.top ?? 0, cF.crop?.width ?? uF, cF.crop?.height ?? iF, sF, AF);
        if ("fill" === cF.fit) bF = 0, oF = 0, rF = IF, GF = KF;
        else {
          const [FF, sF] = cF.crop ? [cF.crop.width, cF.crop.height] : [uF, iF], AF = "contain" === cF.fit ? Math.min(IF / FF, KF / sF) : Math.max(IF / FF, KF / sF);
          rF = FF * AF, GF = sF * AF, bF = (IF - rF) / 2, oF = (KF - GF) / 2
        }
        FF.save();
        const JF = sF % 180 === 0 ? 1 : rF / GF;
        FF.translate(IF / 2, KF / 2), AF && FF.scale(-1, 1), FF.rotate(sF * Math.PI / 180), FF.scale(1 / JF, JF), FF.translate(-IF / 2, -KF / 2), FF.drawImage(this.toCanvasImageSource(), QF, YF, zF, BF, bF, oF, rF, GF), FF.restore()
      }
      _unmapSourceRegion(FF, cF, IF, KF, sF, AF) {
        if (AF) {
          FF = (sF % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - FF - IF
        }
        return 90 === sF ? [FF, cF, IF, KF] = [cF, this.squarePixelHeight - FF - IF, KF, IF] : 180 === sF ? [FF, cF] = [this.squarePixelWidth - FF - IF, this.squarePixelHeight - cF - KF] : 270 === sF && ([FF, cF, IF, KF] = [this.squarePixelWidth - cF - KF, FF, KF, IF]), {
          sx: FF,
          sy: cF,
          sWidth: IF,
          sHeight: KF
        }
      }
      _drawWithFitAndMipmapping(FF, cF, IF) {
        const KF = FF.width,
          sF = FF.height,
          [AF, uF] = IF.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          iF = IF.crop ? IF.crop.width : AF,
          bF = IF.crop ? IF.crop.height : uF;
        let oF = 0;
        2 * KF < iF && 2 * sF < bF && (oF = Math.floor(Math.log2(Math.min(iF / KF, bF / sF))));
        const rF = KF * 2 ** oF,
          GF = sF * 2 ** oF,
          {
            canvas: kF,
            context: QF,
            isNew: YF
          } = oF > 0 ? JF(rF, GF) : {
            canvas: FF,
            context: cF,
            isNew: IF.targetIsFresh
          };
        QF.imageSmoothingQuality = "high", IF.fillBlack ? (QF.fillStyle = "black", QF.fillRect(0, 0, rF, GF)) : YF || QF.clearRect(0, 0, rF, GF), this.drawWithFit(QF, {
          fit: IF.fit,
          rotation: IF.rotation,
          flip: IF.flip,
          crop: IF.crop
        }), QF.globalCompositeOperation = "copy";
        for (let zF = oF; zF > 1; zF--) {
          const FF = KF * 2 ** zF,
            cF = sF * 2 ** zF;
          QF.drawImage(kF, 0, 0, FF, cF, 0, 0, FF / 2, cF / 2)
        }
        QF.globalCompositeOperation = "source-over", oF > 0 && (cF.imageSmoothingQuality = "high", cF.globalCompositeOperation = "copy", cF.drawImage(kF, 0, 0, 2 * KF, 2 * sF, 0, 0, KF, sF), cF.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, KF.O)(null !== this._data), this._data instanceof rF || this._data instanceof Uint8Array) {
          const FF = this.toVideoFrame();
          return queueMicrotask((() => FF.close())), FF
        }
        return this._data
      }
      async transform(FF) {
        if (!FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (void 0 !== FF.width && (!Number.isInteger(FF.width) || FF.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== FF.height && (!Number.isInteger(FF.height) || FF.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== FF.roundDimensionsTo && (!Number.isInteger(FF.roundDimensionsTo) || FF.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== FF.fit && !["fill", "contain", "cover"].includes(FF.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== FF.width && void 0 !== FF.height && void 0 === FF.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== FF.rotate && ![0, 90, 180, 270].includes(FF.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== FF.flip && "boolean" !== typeof FF.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== FF.crop && RF(FF.crop, "options."), void 0 !== FF.alpha && !["keep", "discard"].includes(FF.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: cF,
          flip: IF
        } = (0, KF.lb)(this.rotation, this.flip, FF.rotate ?? 0, FF.flip ?? !1), [sF, AF] = cF % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let uF = FF.crop;
        uF && (uF = tF(uF, sF, AF));
        const iF = uF ? uF.width : sF,
          bF = uF ? uF.height : AF,
          oF = iF / bF;
        let rF, GF;
        void 0 !== FF.width && void 0 === FF.height ? (rF = FF.width, GF = rF / oF) : void 0 === FF.width && void 0 !== FF.height ? (GF = FF.height, rF = GF * oF) : void 0 !== FF.width && void 0 !== FF.height ? (rF = FF.width, GF = FF.height) : (rF = iF, GF = bF), rF = (0, KF.Rc)(rF, FF.roundDimensionsTo ?? 1), GF = (0, KF.Rc)(GF, FF.roundDimensionsTo ?? 1);
        const kF = {
          width: rF,
          height: GF,
          fit: FF.fit ?? "fill",
          rotation: cF,
          flip: IF,
          crop: uF ?? {
            left: 0,
            top: 0,
            width: sF,
            height: AF
          },
          alpha: FF.alpha ?? "keep"
        };
        for (const QF of YF) {
          let FF = QF(this, kF);
          if ((0, KF.bc)(FF) && (FF = await FF), null !== FF) return FF
        }
        const {
          canvas: zF,
          context: BF,
          isNew: SF
        } = JF(kF.width, kF.height);
        return this._drawWithFitAndMipmapping(zF, BF, {
          fit: kF.fit,
          rotation: kF.rotation,
          flip: kF.flip,
          crop: kF.crop,
          targetIsFresh: SF,
          fillBlack: "discard" === kF.alpha
        }), new QF(zF, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(FF) {
        if (![0, 90, 180, 270].includes(FF)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = FF
      }
      setFlip(FF) {
        if ("boolean" !== typeof FF) throw new TypeError("newFlip must be a boolean.");
        this.flip = FF
      }
      setTimestamp(FF) {
        if (!Number.isFinite(FF)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = FF
      }
      setDuration(FF) {
        if (!Number.isFinite(FF) || FF < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = FF
      }
      setEncodeOptions(FF) {
        if (!FF || "object" !== typeof FF) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = FF
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const YF = [],
      zF = [];
    let BF = 0;
    const JF = (FF, cF) => {
      for (const KF of zF)
        if (KF.canvas.width === FF && KF.canvas.height === cF) return KF.age = BF++, {
          canvas: KF.canvas,
          context: KF.context,
          isNew: !1
        };
      let IF;
      if ("undefined" !== typeof OffscreenCanvas) IF = new OffscreenCanvas(FF, cF);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        IF = document.createElement("canvas"), IF.width = FF, IF.height = cF
      }
      const sF = IF.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!sF) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return zF.length >= 3 && zF.splice((0, KF.K)(zF, (FF => FF.age)), 1), zF.push({
        canvas: IF,
        context: sF,
        age: BF++
      }), {
        canvas: IF,
        context: sF,
        isNew: !0
      }
    };
    class SF {
      constructor(FF) {
        if (void 0 !== FF) {
          if (!FF || "object" !== typeof FF) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const cF = Object.keys(KF.h);
          if (null != FF.primaries && !cF.includes(FF.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${cF.join(", ")}.`);
          const IF = Object.keys(KF.y);
          if (null != FF.transfer && !IF.includes(FF.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${IF.join(", ")}.`);
          const sF = Object.keys(KF.u);
          if (null != FF.matrix && !sF.includes(FF.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${sF.join(", ")}.`);
          if (null != FF.fullRange && "boolean" !== typeof FF.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = FF?.primaries ?? null, this.transfer = FF?.transfer ?? null, this.matrix = FF?.matrix ?? null, this.fullRange = FF?.fullRange ?? null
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
    const VF = FF => "undefined" !== typeof VideoFrame && FF instanceof VideoFrame,
      tF = (FF, cF, IF) => {
        const sF = Math.min(FF.left, cF),
          AF = Math.min(FF.top, IF),
          uF = Math.min(FF.width, cF - sF),
          iF = Math.min(FF.height, IF - AF);
        return (0, KF.O)(uF >= 0), (0, KF.O)(iF >= 0), {
          left: sF,
          top: AF,
          width: uF,
          height: iF
        }
      },
      RF = (FF, cF) => {
        if (!FF || "object" !== typeof FF) throw new TypeError(cF + "crop, when provided, must be an object.");
        if (!Number.isInteger(FF.left) || FF.left < 0) throw new TypeError(cF + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(FF.top) || FF.top < 0) throw new TypeError(cF + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(FF.width) || FF.width < 0) throw new TypeError(cF + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(FF.height) || FF.height < 0) throw new TypeError(cF + "crop.height must be a non-negative integer.")
      },
      pF = FF => {
        if (!FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (void 0 !== FF.colorSpace && !["display-p3", "srgb"].includes(FF.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== FF.format && "string" !== typeof FF.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== FF.layout) {
          if (!Array.isArray(FF.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const cF of FF.layout) {
            if (!cF || "object" !== typeof cF) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(cF.offset) || cF.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(cF.stride) || cF.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== FF.rect) {
          if (!FF.rect || "object" !== typeof FF.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== FF.rect.x && (!Number.isInteger(FF.rect.x) || FF.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== FF.rect.y && (!Number.isInteger(FF.rect.y) || FF.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== FF.rect.width && (!Number.isInteger(FF.rect.width) || FF.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== FF.rect.height && (!Number.isInteger(FF.rect.height) || FF.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      fF = (FF, cF, IF) => {
        const KF = MF(FF),
          sF = [];
        let AF = 0;
        for (const uF of KF) {
          const FF = Math.ceil(cF / uF.widthDivisor),
            KF = Math.ceil(IF / uF.heightDivisor),
            iF = FF * uF.sampleBytes,
            bF = iF * KF;
          sF.push({
            offset: AF,
            stride: iF
          }), AF += bF
        }
        return sF
      },
      MF = FF => {
        const cF = (FF, cF, IF, KF, sF) => {
          const AF = [{
            sampleBytes: FF,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: cF,
            widthDivisor: IF,
            heightDivisor: KF
          }, {
            sampleBytes: cF,
            widthDivisor: IF,
            heightDivisor: KF
          }];
          return sF && AF.push({
            sampleBytes: FF,
            widthDivisor: 1,
            heightDivisor: 1
          }), AF
        };
        switch (FF) {
          case "I420":
            return cF(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return cF(2, 2, 2, 2, !1);
          case "I420A":
            return cF(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return cF(2, 2, 2, 2, !0);
          case "I422":
            return cF(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return cF(2, 2, 2, 1, !1);
          case "I422A":
            return cF(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return cF(2, 2, 2, 1, !0);
          case "I444":
            return cF(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return cF(2, 2, 1, 1, !1);
          case "I444A":
            return cF(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return cF(2, 2, 1, 1, !0);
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
            (0, KF.M)(FF), (0, KF.O)(!1)
        }
      },
      eF = (FF, cF) => {
        const IF = {
            left: 0,
            top: 0,
            width: FF.codedWidth,
            height: FF.codedHeight
          },
          KF = cF.rect,
          sF = DF(IF, KF, FF.codedWidth, FF.codedHeight, FF.format),
          AF = cF.layout;
        let uF;
        if (cF.format && cF.format !== FF.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(cF.format)) throw new Error("NotSupportedError: Invalid destination format.");
          uF = cF.format
        } else uF = FF.format;
        return CF(sF, uF, AF)
      },
      DF = (FF, cF, IF, KF, sF) => {
        const AF = {
          ...FF
        };
        if (void 0 !== cF) {
          if (0 === cF.width || 0 === cF.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((cF.x || 0) + (cF.width || 0) > IF) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((cF.y || 0) + (cF.height || 0) > KF) throw new TypeError("visibleRect exceeds codedHeight.");
          AF.x = cF.x || 0, AF.y = cF.y || 0, AF.width = cF.width || 0, AF.height = cF.height || 0
        }
        if (!LF(sF, AF)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return AF
      },
      LF = (FF, cF) => {
        if (null === FF) return !0;
        const IF = MF(FF);
        for (let KF = 0; KF < IF.length; KF++) {
          const FF = IF[KF],
            sF = FF.widthDivisor,
            AF = FF.heightDivisor;
          if ((cF.x || 0) % sF !== 0) return !1;
          if ((cF.y || 0) % AF !== 0) return !1
        }
        return !0
      },
      CF = (FF, cF, IF) => {
        const KF = MF(cF),
          sF = KF.length;
        if (void 0 !== IF && IF.length !== sF) throw new TypeError(`Layout must have ${sF} planes.`);
        let AF = 0;
        const uF = [],
          iF = [];
        for (let bF = 0; bF < sF; bF++) {
          const cF = KF[bF],
            sF = cF.sampleBytes,
            oF = cF.widthDivisor,
            rF = cF.heightDivisor,
            GF = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (GF.sourceTop = Math.ceil(Math.trunc(FF.y || 0) / rF), GF.sourceHeight = Math.ceil(Math.trunc(FF.height || 0) / rF), GF.sourceLeftBytes = Math.floor(Math.trunc(FF.x || 0) / oF) * sF, GF.sourceWidthBytes = Math.floor(Math.trunc(FF.width || 0) / oF) * sF, void 0 !== IF) {
            const FF = IF[bF];
            if (FF.stride < GF.sourceWidthBytes) throw new TypeError(`Stride for plane ${bF} is too small.`);
            GF.destinationOffset = FF.offset, GF.destinationStride = FF.stride
          } else GF.destinationOffset = AF, GF.destinationStride = GF.sourceWidthBytes;
          const kF = GF.destinationStride * GF.sourceHeight + GF.destinationOffset;
          if (kF > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          iF.push(kF), AF = Math.max(AF, kF);
          for (let FF = 0; FF < bF; FF++) {
            const cF = uF[FF];
            if (!(iF[bF] <= cF.destinationOffset || iF[FF] <= GF.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          uF.push(GF)
        }
        return {
          allocationSize: AF,
          computedLayouts: uF
        }
      },
      xF = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class aF {
      constructor() {
        this._referenceCount = 0
      }
    }
    class qF {
      get microsecondTimestamp() {
        return Math.trunc(KF.x * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(KF.x * this.duration)
      }
      constructor(FF) {
        if (this._closed = !1, yF(FF)) {
          if (null === FF.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = FF, this.format = FF.format, this.sampleRate = FF.sampleRate, this.numberOfFrames = FF.numberOfFrames, this.numberOfChannels = FF.numberOfChannels, this.timestamp = FF.timestamp / 1e6, this.duration = FF.numberOfFrames / FF.sampleRate
        } else if (FF instanceof aF) {
          if (this._data = FF, FF._referenceCount++, this.format = FF.getFormat(), !xF.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = FF.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = FF.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = FF.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = FF.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!FF || "object" !== typeof FF) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!xF.has(FF.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(FF.sampleRate) || FF.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(FF.numberOfChannels) || 0 === FF.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(FF?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const cF = FF.data.byteLength / (PF(FF.format) * FF.numberOfChannels);
          if (!Number.isInteger(cF)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let IF;
          if (this.format = FF.format, this.sampleRate = FF.sampleRate, this.numberOfFrames = cF, this.numberOfChannels = FF.numberOfChannels, this.timestamp = FF.timestamp, this.duration = cF / FF.sampleRate, FF.data instanceof ArrayBuffer) IF = new Uint8Array(FF.data);
          else {
            if (!ArrayBuffer.isView(FF.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            IF = new Uint8Array(FF.data.buffer, FF.data.byteOffset, FF.data.byteLength)
          }
          const KF = this.numberOfFrames * this.numberOfChannels * PF(this.format);
          if (IF.byteLength < KF) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = IF
        }
        oF?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(FF) {
        if (!FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (!Number.isInteger(FF.planeIndex) || FF.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== FF.format && !xF.has(FF.format)) throw new TypeError("Invalid format.");
        if (void 0 !== FF.frameOffset && (!Number.isInteger(FF.frameOffset) || FF.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== FF.frameCount && (!Number.isInteger(FF.frameCount) || FF.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const cF = FF.format ?? this.format,
          IF = FF.frameOffset ?? 0;
        if (IF >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const KF = void 0 !== FF.frameCount ? FF.frameCount : this.numberOfFrames - IF;
        if (KF > this.numberOfFrames - IF) throw new RangeError("frameCount out of range");
        const sF = PF(cF),
          AF = TF(cF);
        if (AF && FF.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!AF && 0 !== FF.planeIndex) throw new RangeError("planeIndex out of range");
        return (AF ? KF : KF * this.numberOfChannels) * sF
      }
      copyTo(FF, cF) {
        if (!(0, KF.Eb)(FF)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!cF || "object" !== typeof cF) throw new TypeError("options must be an object.");
        if (!Number.isInteger(cF.planeIndex) || cF.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== cF.format && !xF.has(cF.format)) throw new TypeError("Invalid format.");
        if (void 0 !== cF.frameOffset && (!Number.isInteger(cF.frameOffset) || cF.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== cF.frameCount && (!Number.isInteger(cF.frameCount) || cF.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: IF,
          frameCount: sF,
          frameOffset: AF
        } = cF;
        let {
          planeIndex: uF
        } = cF, iF = this.format;
        const bF = IF ?? this.format;
        if (!bF) throw new Error("Destination format not determined");
        const oF = this.numberOfFrames,
          rF = this.numberOfChannels,
          GF = AF ?? 0;
        if (GF >= oF) throw new RangeError("frameOffset out of range");
        const kF = void 0 !== sF ? sF : oF - GF;
        if (kF > oF - GF) throw new RangeError("frameCount out of range");
        const QF = PF(bF),
          YF = TF(bF);
        if (YF && uF >= rF) throw new RangeError("planeIndex out of range");
        if (!YF && 0 !== uF) throw new RangeError("planeIndex out of range");
        const zF = (YF ? kF : kF * rF) * QF;
        if (FF.byteLength < zF) throw new RangeError("Destination buffer is too small");
        const BF = (0, KF.rd)(FF),
          JF = XF(bF);
        if (yF(this._data)) {
          if ((0, KF.ic)() && rF > 2 && bF !== iF) return void HF(this._data, BF, iF, bF, rF, uF, GF, kF);
          try {
            return void this._data.copyTo(FF, {
              planeIndex: uF,
              frameOffset: GF,
              frameCount: kF,
              format: bF
            })
          } catch (fF) {
            if ("f32-planar" === bF) throw fF;
            iF = "f32-planar"
          }
        }
        const SF = dF(iF),
          VF = PF(iF),
          tF = TF(iF);
        let RF;
        if (this._data instanceof aF) {
          const FF = FF => {
            const cF = this._data.getDataPlane(FF);
            if (!(cF instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const IF = oF * VF * (tF ? 1 : rF);
            if (cF.byteLength !== IF) throw new TypeError(`Data plane ${FF} has invalid size. Expected exactly ${IF} bytes, got ${cF.byteLength} bytes.`);
            return cF
          };
          if (tF)
            if (YF) RF = FF(uF), uF = 0;
            else {
              RF = new Uint8Array(oF * VF * rF);
              for (let cF = 0; cF < rF; cF++) {
                const IF = FF(cF);
                RF.set(IF, cF * oF * VF)
              }
            }
          else RF = FF(0)
        } else if (this._data instanceof Uint8Array) RF = this._data;
        else if ((0, KF.O)("f32-planar" === iF), YF) RF = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: uF
        })), this._data.copyTo(RF, {
          format: "f32-planar",
          planeIndex: uF
        }), uF = 0;
        else {
          RF = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * rF);
          for (let FF = 0; FF < rF; FF++) this._data.copyTo(RF.subarray(FF * oF * VF, (FF + 1) * oF * VF), {
            format: "f32-planar",
            planeIndex: FF
          })
        }
        const pF = (0, KF.rd)(RF);
        for (let KF = 0; KF < kF; KF++)
          if (YF) {
            let FF;
            FF = tF ? (uF * oF + (KF + GF)) * VF : ((KF + GF) * rF + uF) * VF;
            JF(BF, KF * QF, SF(pF, FF))
          } else
            for (let FF = 0; FF < rF; FF++) {
              let cF;
              cF = tF ? (FF * oF + (KF + GF)) * VF : ((KF + GF) * rF + FF) * VF;
              JF(BF, (KF * rF + FF) * QF, SF(pF, cF))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof aF) {
          const FF = new qF(this._data);
          return FF.setTimestamp(this.timestamp), FF
        }
        if (yF(this._data)) {
          const FF = new qF(this._data.clone());
          return FF.setTimestamp(this.timestamp), FF
        }
        return new qF({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(FF) || FF < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(cF) || cF < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (FF > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (cF > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (cF < FF) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const IF = cF - FF,
          KF = PF(this.format);
        let sF;
        if (TF(this.format)) {
          const cF = IF * KF;
          if (sF = new Uint8Array(cF * this.numberOfChannels), IF > 0)
            for (let KF = 0; KF < this.numberOfChannels; KF++) this.copyTo(sF.subarray(KF * cF, (KF + 1) * cF), {
              planeIndex: KF,
              format: this.format,
              frameOffset: FF,
              frameCount: IF
            })
        } else sF = new Uint8Array(IF * this.numberOfChannels * KF), IF > 0 && this.copyTo(sF, {
          planeIndex: 0,
          format: this.format,
          frameOffset: FF,
          frameCount: IF
        });
        return new qF({
          data: sF,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + FF / this.sampleRate
        })
      }
      close() {
        this._closed || (oF?.unregister(this), this._data instanceof aF ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : yF(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof aF ? this._createAudioDataFromData() : yF(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (TF(this.format)) {
          const FF = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            cF = new ArrayBuffer(FF * this.numberOfChannels);
          for (let IF = 0; IF < this.numberOfChannels; IF++) this.copyTo(new Uint8Array(cF, IF * FF, FF), {
            planeIndex: IF,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: cF
          })
        } {
          const FF = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(FF, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: FF
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const FF = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          cF = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let IF = 0; IF < this.numberOfChannels; IF++) this.copyTo(cF, {
          planeIndex: IF,
          format: "f32-planar"
        }), FF.copyToChannel(cF, IF);
        return FF
      }
      setTimestamp(FF) {
        if (!Number.isFinite(FF)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = FF
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(FF, cF) {
        if (!(FF instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const IF = FF.numberOfChannels,
          KF = FF.sampleRate,
          sF = FF.length,
          AF = Math.floor(24e4 / IF);
        let uF = 0,
          iF = sF;
        for (; iF > 0;) {
          const sF = Math.min(AF, iF),
            bF = new Float32Array(IF * sF);
          for (let cF = 0; cF < IF; cF++) FF.copyFromChannel(bF.subarray(cF * sF, (cF + 1) * sF), cF, uF);
          yield new qF({
            format: "f32-planar",
            sampleRate: KF,
            numberOfFrames: sF,
            numberOfChannels: IF,
            timestamp: cF + uF / KF,
            data: bF
          }), uF += sF, iF -= sF
        }
      }
      static fromAudioBuffer(FF, cF) {
        if (!(FF instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const IF = FF.numberOfChannels,
          KF = FF.sampleRate,
          sF = FF.length,
          AF = Math.floor(24e4 / IF);
        let uF = 0,
          iF = sF;
        const bF = [];
        for (; iF > 0;) {
          const sF = Math.min(AF, iF),
            oF = new Float32Array(IF * sF);
          for (let cF = 0; cF < IF; cF++) FF.copyFromChannel(oF.subarray(cF * sF, (cF + 1) * sF), cF, uF);
          const rF = new qF({
            format: "f32-planar",
            sampleRate: KF,
            numberOfFrames: sF,
            numberOfChannels: IF,
            timestamp: cF + uF / KF,
            data: oF
          });
          bF.push(rF), uF += sF, iF -= sF
        }
        return bF
      }
    }
    const PF = FF => {
        switch (FF) {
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
      TF = FF => {
        switch (FF) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      dF = FF => {
        switch (FF) {
          case "u8":
          case "u8-planar":
            return (FF, cF) => (FF.getUint8(cF) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (FF, cF) => FF.getInt16(cF, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (FF, cF) => FF.getInt32(cF, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (FF, cF) => FF.getFloat32(cF, !0)
        }
      },
      XF = FF => {
        switch (FF) {
          case "u8":
          case "u8-planar":
            return (FF, cF, IF) => FF.setUint8(cF, (0, KF.ab)(Math.round(128 * IF) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (FF, cF, IF) => FF.setInt16(cF, (0, KF.ab)(Math.round(32768 * IF), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (FF, cF, IF) => FF.setInt32(cF, (0, KF.ab)(Math.round(2147483648 * IF), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (FF, cF, IF) => FF.setFloat32(cF, IF, !0)
        }
      },
      yF = FF => "undefined" !== typeof AudioData && FF instanceof AudioData,
      lF = FF => {
        switch (FF) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return FF
        }
      },
      HF = (FF, cF, IF, sF, AF, uF, iF, bF) => {
        const oF = dF(IF),
          rF = XF(sF),
          GF = PF(IF),
          kF = PF(sF),
          QF = TF(IF);
        if (TF(sF))
          if (QF) {
            const sF = new ArrayBuffer(bF * GF),
              AF = (0, KF.rd)(sF);
            FF.copyTo(sF, {
              planeIndex: uF,
              frameOffset: iF,
              frameCount: bF,
              format: IF
            });
            for (let FF = 0; FF < bF; FF++) {
              rF(cF, FF * kF, oF(AF, FF * GF))
            }
          } else {
            const sF = new ArrayBuffer(bF * AF * GF),
              QF = (0, KF.rd)(sF);
            FF.copyTo(sF, {
              planeIndex: 0,
              frameOffset: iF,
              frameCount: bF,
              format: IF
            });
            for (let FF = 0; FF < bF; FF++) {
              rF(cF, FF * kF, oF(QF, (FF * AF + uF) * GF))
            }
          }
        else if (QF) {
          const sF = new ArrayBuffer(bF * GF),
            uF = (0, KF.rd)(sF);
          for (let KF = 0; KF < AF; KF++) {
            FF.copyTo(sF, {
              planeIndex: KF,
              frameOffset: iF,
              frameCount: bF,
              format: IF
            });
            for (let FF = 0; FF < bF; FF++) {
              rF(cF, (FF * AF + KF) * kF, oF(uF, FF * GF))
            }
          }
        } else {
          const sF = new ArrayBuffer(bF * AF * GF),
            uF = (0, KF.rd)(sF);
          FF.copyTo(sF, {
            planeIndex: 0,
            frameOffset: iF,
            frameCount: bF,
            format: IF
          });
          for (let FF = 0; FF < bF; FF++)
            for (let IF = 0; IF < AF; IF++) {
              const KF = FF * AF + IF;
              rF(cF, KF * kF, oF(uF, KF * GF))
            }
        }
      },
      OF = (FF, cF) => {
        const IF = FF.allocationSize({
            format: cF,
            planeIndex: 0
          }),
          KF = new ArrayBuffer(IF);
        return FF.copyTo(KF, {
          format: cF,
          planeIndex: 0
        }), new qF({
          data: KF,
          format: cF,
          numberOfChannels: FF.numberOfChannels,
          sampleRate: FF.sampleRate,
          timestamp: FF.timestamp,
          duration: FF.duration
        })
      }
  },
  43075: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF,
      e: () => oF,
      g: () => AF,
      i: () => bF
    });
    const KF = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      sF = /^WEBVTT(.|\n)*?\n{2}/,
      AF = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class uF {
      constructor(FF) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = FF
      }
      parse(FF) {
        let cF;
        if (FF = FF.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), KF.lastIndex = 0, !this.preambleText) {
          if (!sF.test(FF)) throw new Error("WebVTT preamble incorrect.");
          cF = KF.exec(FF);
          const IF = FF.slice(0, cF?.index ?? FF.length).trimEnd();
          if (!IF) throw new Error("No WebVTT preamble provided.");
          this.preambleText = IF, cF && (FF = FF.slice(cF.index), KF.lastIndex = 0)
        }
        for (; cF = KF.exec(FF);) {
          const IF = FF.slice(0, cF.index),
            sF = cF[1],
            AF = cF.index + cF[0].length,
            uF = FF.indexOf("\n", AF) + 1,
            iF = FF.slice(AF, uF).trim();
          let oF = FF.indexOf("\n\n", AF); - 1 === oF && (oF = FF.length);
          const rF = bF(cF[2]),
            GF = bF(cF[3]) - rF,
            kF = FF.slice(uF, oF).trim();
          FF = FF.slice(oF).trimStart(), KF.lastIndex = 0;
          const QF = {
              timestamp: rF / 1e3,
              duration: GF / 1e3,
              text: kF,
              identifier: sF,
              settings: iF,
              notes: IF
            },
            YF = {};
          this.preambleEmitted || (YF.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(QF, YF)
        }
      }
    }
    const iF = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      bF = FF => {
        const cF = iF.exec(FF);
        if (!cF) throw new Error("Expected match.");
        return 36e5 * Number(cF[1] || "0") + 6e4 * Number(cF[2]) + 1e3 * Number(cF[3]) + Number(cF[4])
      },
      oF = FF => {
        const cF = Math.floor(FF / 36e5),
          IF = Math.floor(FF % 36e5 / 6e4),
          KF = Math.floor(FF % 6e4 / 1e3),
          sF = FF % 1e3;
        return cF.toString().padStart(2, "0") + ":" + IF.toString().padStart(2, "0") + ":" + KF.toString().padStart(2, "0") + "." + sF.toString().padStart(3, "0")
      }
  },
  43087: (FF, cF, IF) => {
    var KF;
    IF.d(cF, {
      c: () => oF,
      d: () => rF,
      f: () => kF,
      i: () => uF
    });
    var sF = IF(43095),
      AF = IF(43019);
    "undefined" !== typeof(KF || (KF = IF.t(sF, 2))) && (KF || (KF = IF.t(sF, 2)));
    class uF extends AF.n {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(FF) {
        !1 !== this._monotonicity && (this._monotonicity = FF)
      }
      _dispatchWrite(FF, cF) {
        this.onwrite?.(FF, cF), this._emit("write", {
          start: FF,
          end: cF
        })
      }
      slice(FF) {
        if (!Number.isInteger(FF) || FF < 0) throw new TypeError("offset must be a non-negative integer.");
        return new GF(this, FF)
      }
    }
    const iF = 65536,
      bF = 2 ** 32;
    class oF extends uF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !FF || "object" !== typeof FF) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== FF.onFinalize && "function" !== typeof FF.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = FF, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(iF, {
            maxByteLength: bF
          })
        } catch {
          this._buffer = new ArrayBuffer(iF), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(iF);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(FF) {
        let cF = this._buffer.byteLength;
        for (; cF < FF;) cF *= 2;
        if (cF !== this._buffer.byteLength) {
          if (cF > bF) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(cF);
          else {
            const FF = new ArrayBuffer(cF),
              IF = new Uint8Array(FF);
            IF.set(this._bytes, 0), this._buffer = FF, this._bytes = IF
          }
        }
      }
      _start() {}
      _write(FF, cF) {
        this._ensureSize(cF + FF.byteLength), this._bytes.set(FF, cF), this._maxPos = Math.max(this._maxPos, cF + FF.byteLength), this._dispatchWrite(cF, cF + FF.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(FF, cF) {
        return this._bytes.slice(FF, cF)
      }
    }
    class rF extends uF {
      _start() {}
      _write(FF, cF) {
        this._dispatchWrite(cF, cF + FF.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class GF extends uF {
      constructor(FF, cF) {
        super(), this._baseTarget = FF, this._offset = cF
      }
      _start() {}
      _write(FF, cF) {
        this._baseTarget._write(FF, this._offset + cF), this._dispatchWrite(cF, cF + FF.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(FF) {
        super._setMonotonicity(FF), this._baseTarget._setMonotonicity(FF)
      }
    }
    class kF {
      constructor(FF, cF) {
        if (this.rootPath = FF, this.getTarget = cF, "string" !== typeof FF) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof cF) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43073: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    const KF = "Mediabunny v1.61.3"
  },
  43082: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF
    });
    var KF = IF(43019);
    class sF {
      constructor(FF, cF) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, FF._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = FF, FF._setMonotonicity(cF), FF._writerAcquired = !0
      }
      start() {
        (0, KF.O)(!this.started), this.target._start(), this.started = !0
      }
      write(FF) {
        (0, KF.O)(this.started && !this.finalized), this.maybeTrackWrites(FF), this.target._write(FF, this.pos), this.pos += FF.byteLength
      }
      seek(FF) {
        this.pos = FF
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, KF.O)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, KF.O)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(FF) {
        if (!this.trackedWrites) return;
        let cF = this.getPos();
        if (cF < this.trackedStart) {
          if (cF + FF.byteLength <= this.trackedStart) return;
          FF = FF.subarray(this.trackedStart - cF), cF = 0
        }
        const IF = cF + FF.byteLength - this.trackedStart;
        let KF = this.trackedWrites.byteLength;
        for (; KF < IF;) KF *= 2;
        if (KF !== this.trackedWrites.byteLength) {
          const FF = new Uint8Array(KF);
          FF.set(this.trackedWrites, 0), this.trackedWrites = FF
        }
        this.trackedWrites.set(FF, cF - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, cF + FF.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const FF = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, FF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);