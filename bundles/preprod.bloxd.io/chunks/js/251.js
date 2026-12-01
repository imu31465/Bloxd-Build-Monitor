/*! For license information please see pvr3rl.251.b4b668ff.chunk.js.LICENSE.txt */
export const id = 251;
export const ids = [251];
export const modules = {
  42247: (FF, jF, pF) => {
    function HF() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function oF(FF) {
      return FF instanceof Uint8Array && (!HF() || !Buffer.isBuffer(FF))
    }

    function vF(FF) {
      return FF instanceof ArrayBuffer
    }

    function WF(FF) {
      return !!HF() && Buffer.isBuffer(FF)
    }
    var tF = pF(42251).b,
      KF = pF(42257).d,
      zF = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    jF.d = function(FF) {
      if (!oF(FF) && !vF(FF) && !WF(FF)) throw new TypeError(zF);
      var jF = !1,
        pF = !1;
      oF(FF) ? jF = !0 : vF(FF) && (pF = !0, FF = new Uint8Array(FF));
      var HF, tF, CF, qF = new KF(FF),
        gF = qF.maxCompressedLength();
      if (jF ? (HF = new Uint8Array(gF), CF = qF.compressToBuffer(HF)) : pF ? (HF = new ArrayBuffer(gF), tF = new Uint8Array(HF), CF = qF.compressToBuffer(tF)) : (HF = Buffer.alloc(gF), CF = qF.compressToBuffer(HF)), !HF.slice) {
        var iF = new Uint8Array(Array.prototype.slice.call(HF, 0, CF));
        if (jF) return iF;
        if (pF) return iF.buffer;
        throw new Error("Not implemented")
      }
      return HF.slice(0, CF)
    }
  },
  42257: (FF, jF) => {
    var pF = new Array(15);

    function HF(FF, jF) {
      return 506832829 * FF >>> jF
    }

    function oF(FF, jF) {
      return FF[jF] + (FF[jF + 1] << 8) + (FF[jF + 2] << 16) + (FF[jF + 3] << 24)
    }

    function vF(FF, jF, pF) {
      return FF[jF] === FF[pF] && FF[jF + 1] === FF[pF + 1] && FF[jF + 2] === FF[pF + 2] && FF[jF + 3] === FF[pF + 3]
    }

    function WF(FF, jF, pF, HF, oF) {
      return pF <= 60 ? (HF[oF] = pF - 1 << 2, oF += 1) : pF < 256 ? (HF[oF] = 240, HF[oF + 1] = pF - 1, oF += 2) : (HF[oF] = 244, HF[oF + 1] = pF - 1 & 255, HF[oF + 2] = pF - 1 >>> 8, oF += 3),
        function(FF, jF, pF, HF, oF) {
          var vF;
          for (vF = 0; vF < oF; vF++) pF[HF + vF] = FF[jF + vF]
        }(FF, jF, HF, oF, pF), oF + pF
    }

    function tF(FF, jF, pF, HF) {
      return HF < 12 && pF < 2048 ? (FF[jF] = 1 + (HF - 4 << 2) + (pF >>> 8 << 5), FF[jF + 1] = 255 & pF, jF + 2) : (FF[jF] = 2 + (HF - 1 << 2), FF[jF + 1] = 255 & pF, FF[jF + 2] = pF >>> 8, jF + 3)
    }

    function KF(FF, jF, pF, HF) {
      for (; HF >= 68;) jF = tF(FF, jF, pF, 64), HF -= 64;
      return HF > 64 && (jF = tF(FF, jF, pF, 60), HF -= 60), tF(FF, jF, pF, HF)
    }

    function zF(FF, jF, tF, zF, CF) {
      for (var qF = 1; 1 << qF <= tF && qF <= 14;) qF += 1;
      var gF = 32 - (qF -= 1);
      "undefined" === typeof pF[qF] && (pF[qF] = new Uint16Array(1 << qF));
      var iF, lF = pF[qF];
      for (iF = 0; iF < lF.length; iF++) lF[iF] = 0;
      var sF, ZF, yF, JF, RF, DF, hF, bF, OF, YF, XF = jF + tF,
        QF = jF,
        mF = jF,
        IF = !0;
      if (tF >= 15)
        for (sF = XF - 15, yF = HF(oF(FF, jF += 1), gF); IF;) {
          DF = 32, JF = jF;
          do {
            if (ZF = yF, hF = DF >>> 5, DF += 1, JF = (jF = JF) + hF, jF > sF) {
              IF = !1;
              break
            }
            yF = HF(oF(FF, JF), gF), RF = QF + lF[ZF], lF[ZF] = jF - QF
          } while (!vF(FF, jF, RF));
          if (!IF) break;
          CF = WF(FF, mF, jF - mF, zF, CF);
          do {
            for (bF = jF, OF = 4; jF + OF < XF && FF[jF + OF] === FF[RF + OF];) OF += 1;
            if (jF += OF, CF = KF(zF, CF, bF - RF, OF), mF = jF, jF >= sF) {
              IF = !1;
              break
            }
            lF[HF(oF(FF, jF - 1), gF)] = jF - 1 - QF, RF = QF + lF[YF = HF(oF(FF, jF), gF)], lF[YF] = jF - QF
          } while (vF(FF, jF, RF));
          if (!IF) break;
          yF = HF(oF(FF, jF += 1), gF)
        }
      return mF < XF && (CF = WF(FF, mF, XF - mF, zF, CF)), CF
    }

    function CF(FF) {
      this.array = FF
    }
    CF.prototype.maxCompressedLength = function() {
      var FF = this.array.length;
      return 32 + FF + Math.floor(FF / 6)
    }, CF.prototype.compressToBuffer = function(FF) {
      var jF, pF = this.array,
        HF = pF.length,
        oF = 0,
        vF = 0;
      for (vF = function(FF, jF, pF) {
          do {
            jF[pF] = 127 & FF, (FF >>>= 7) > 0 && (jF[pF] += 128), pF += 1
          } while (FF > 0);
          return pF
        }(HF, FF, vF); oF < HF;) vF = zF(pF, oF, jF = Math.min(HF - oF, 65536), FF, vF), oF += jF;
      return vF
    }, jF.d = CF
  },
  42251: (FF, jF) => {
    var pF = [0, 255, 65535, 16777215, 4294967295];

    function HF(FF, jF, pF, HF, oF) {
      var vF;
      for (vF = 0; vF < oF; vF++) pF[HF + vF] = FF[jF + vF]
    }

    function oF(FF, jF, pF, HF) {
      var oF;
      for (oF = 0; oF < HF; oF++) FF[jF + oF] = FF[jF - pF + oF]
    }

    function vF(FF) {
      this.array = FF, this.pos = 0
    }
    vF.prototype.readUncompressedLength = function() {
      for (var FF, jF, pF = 0, HF = 0; HF < 32 && this.pos < this.array.length;) {
        if (FF = this.array[this.pos], this.pos += 1, (jF = 127 & FF) << HF >>> HF !== jF) return -1;
        if (pF |= jF << HF, FF < 128) return pF;
        HF += 7
      }
      return -1
    }, vF.prototype.uncompressToBuffer = function(FF) {
      for (var jF, vF, WF, tF, KF = this.array, zF = KF.length, CF = this.pos, qF = 0; CF < KF.length;)
        if (jF = KF[CF], CF += 1, 0 === (3 & jF)) {
          if ((vF = 1 + (jF >>> 2)) > 60) {
            if (CF + 3 >= zF) return !1;
            WF = vF - 60, vF = 1 + ((vF = KF[CF] + (KF[CF + 1] << 8) + (KF[CF + 2] << 16) + (KF[CF + 3] << 24)) & pF[WF]), CF += WF
          }
          if (CF + vF > zF) return !1;
          HF(KF, CF, FF, qF, vF), CF += vF, qF += vF
        } else {
          switch (3 & jF) {
            case 1:
              vF = 4 + (jF >>> 2 & 7), tF = KF[CF] + (jF >>> 5 << 8), CF += 1;
              break;
            case 2:
              if (CF + 1 >= zF) return !1;
              vF = 1 + (jF >>> 2), tF = KF[CF] + (KF[CF + 1] << 8), CF += 2;
              break;
            case 3:
              if (CF + 3 >= zF) return !1;
              vF = 1 + (jF >>> 2), tF = KF[CF] + (KF[CF + 1] << 8) + (KF[CF + 2] << 16) + (KF[CF + 3] << 24), CF += 4
          }
          if (0 === tF || tF > qF) return !1;
          oF(FF, qF, tF, vF), qF += vF
        } return !0
    }, jF.b = vF
  },
  38235: FF => {
    FF.exports = function(FF, jF, pF, HF) {
      var oF = self || window;
      try {
        try {
          var vF;
          try {
            vF = new oF.Blob([FF])
          } catch (zF) {
            (vF = new(oF.BlobBuilder || oF.WebKitBlobBuilder || oF.MozBlobBuilder || oF.MSBlobBuilder)).append(FF), vF = vF.getBlob()
          }
          var WF = oF.URL || oF.webkitURL,
            tF = WF.createObjectURL(vF),
            KF = new oF[jF](tF, pF);
          return WF.revokeObjectURL(tF), KF
        } catch (zF) {
          return new oF[jF]("data:application/javascript,".concat(encodeURIComponent(FF)), pF)
        }
      } catch (zF) {
        if (!HF) throw Error("Inline worker is not supported");
        return new oF[jF](HF, pF)
      }
    }
  },
  42370: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      d: () => oF,
      e: () => zF,
      i: () => iF,
      l: () => WF,
      p: () => lF
    });
    var HF = pF(42375);
    const oF = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      vF = [-1, 1, 2, 3, 4, 5, 6, 8],
      WF = FF => {
        if (!FF || FF.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const jF = new HF.e(FF),
          pF = tF(jF),
          {
            frequencyIndex: oF,
            sampleRate: WF
          } = KF(jF),
          zF = jF.readBits(4);
        let CF = null;
        zF >= 1 && zF <= 7 && (CF = vF[zF]);
        let qF = pF,
          gF = !1,
          iF = WF;
        if (5 === pF || 29 === pF) gF = 29 === pF, iF = KF(jF).sampleRate, qF = tF(jF), 22 === qF && jF.skipBits(4);
        else
          for (; jF.getBitsLeft() > 15;) {
            const FF = jF.pos;
            if (695 === jF.readBits(11)) {
              5 === tF(jF) && jF.readBits(1) && (iF = KF(jF).sampleRate, jF.getBitsLeft() > 11 && 1352 === jF.readBits(11) && (gF = !!jF.readBits(1)));
              break
            }
            jF.pos = FF + 1
          }
        return null !== CF && CF > 1 && (gF = !1), {
          objectType: pF,
          coreObjectType: qF,
          frequencyIndex: oF,
          channelConfiguration: zF,
          outputSampleRate: iF,
          outputNumberOfChannels: gF && 1 === CF ? 2 : CF
        }
      },
      tF = FF => {
        const jF = FF.readBits(5);
        return 31 === jF ? 32 + FF.readBits(6) : jF
      },
      KF = FF => {
        const jF = FF.readBits(4);
        return 15 === jF ? {
          frequencyIndex: jF,
          sampleRate: FF.readBits(24)
        } : {
          frequencyIndex: jF,
          sampleRate: jF < oF.length ? oF[jF] : null
        }
      },
      zF = FF => {
        const jF = 5 === FF.objectType || 29 === FF.objectType,
          pF = 29 === FF.objectType,
          oF = jF ? FF.outputSampleRate / 2 : FF.outputSampleRate,
          WF = pF ? 1 : FF.outputNumberOfChannels,
          tF = vF.indexOf(WF);
        if (-1 === tF) throw new TypeError(`Unsupported number of channels: ${FF.outputNumberOfChannels}`);
        let KF = 16;
        FF.objectType >= 32 && (KF += 6), 15 === gF(oF) && (KF += 24), jF && (KF += 9, 15 === gF(FF.outputSampleRate) && (KF += 24));
        const zF = Math.ceil(KF / 8),
          iF = new Uint8Array(zF),
          lF = new HF.e(iF);
        return CF(lF, FF.objectType), qF(lF, oF), lF.writeBits(4, tF), jF && (qF(lF, FF.outputSampleRate), CF(lF, 2)), lF.writeBits(3, 0), iF
      },
      CF = (FF, jF) => {
        jF < 32 ? FF.writeBits(5, jF) : (FF.writeBits(5, 31), FF.writeBits(6, jF - 32))
      },
      qF = (FF, jF) => {
        const pF = gF(jF);
        FF.writeBits(4, pF), 15 === pF && FF.writeBits(24, jF)
      },
      gF = FF => {
        const jF = oF.indexOf(FF);
        return -1 === jF ? 15 : jF
      },
      iF = FF => {
        const jF = new Uint8Array(7),
          pF = new HF.e(jF),
          {
            coreObjectType: oF,
            frequencyIndex: vF,
            channelConfiguration: WF
          } = FF,
          tF = oF - 1;
        return pF.writeBits(12, 4095), pF.writeBits(1, 0), pF.writeBits(2, 0), pF.writeBits(1, 1), pF.writeBits(2, tF), pF.writeBits(4, vF), pF.writeBits(1, 0), pF.writeBits(3, WF), pF.writeBits(1, 0), pF.writeBits(1, 0), pF.writeBits(1, 0), pF.writeBits(1, 0), pF.skipBits(13), pF.writeBits(11, 2047), pF.writeBits(2, 0), {
          header: jF,
          bitstream: pF
        }
      },
      lF = (FF, jF) => {
        FF.pos = 30, FF.writeBits(13, jF)
      }
  },
  42375: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    class HF {
      constructor(FF) {
        this.bytes = FF, this.pos = 0
      }
      seekToByte(FF) {
        this.pos = 8 * FF
      }
      readBit() {
        const FF = Math.floor(this.pos / 8),
          jF = this.bytes[FF] ?? 0,
          pF = 7 - (7 & this.pos),
          HF = (jF & 1 << pF) >> pF;
        return this.pos++, HF
      }
      readBits(FF) {
        if (1 === FF) return this.readBit();
        let jF = 0;
        for (let pF = 0; pF < FF; pF++) jF <<= 1, jF |= this.readBit();
        return jF
      }
      writeBits(FF, jF) {
        const pF = this.pos + FF;
        for (let HF = this.pos; HF < pF; HF++) {
          const FF = Math.floor(HF / 8);
          let oF = this.bytes[FF];
          const vF = 7 - (7 & HF);
          oF &= ~(1 << vF), oF |= (jF & 1 << pF - HF - 1) >> pF - HF - 1 << vF, this.bytes[FF] = oF
        }
        this.pos = pF
      }
      copyBits(FF, jF) {
        let pF = 0;
        for (; pF < FF - 7; pF += 8) this.writeBits(8, jF.readBits(8));
        const HF = FF - pF;
        HF > 0 && this.writeBits(HF, jF.readBits(HF))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const FF = this.pos / 8,
          jF = this.bytes[FF] ?? 0;
        return this.pos += 8, jF
      }
      skipBits(FF) {
        this.pos += FF
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const FF = new HF(this.bytes);
        return FF.pos = this.pos, FF
      }
    }
  },
  42385: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => NF,
      g: () => KF,
      j: () => Fj,
      m: () => rF,
      n: () => zF,
      q: () => eF,
      s: () => lj,
      t: () => yF,
      u: () => JF,
      v: () => kF,
      x: () => hF,
      A: () => EF,
      D: () => uF,
      H: () => UF,
      G: () => RF,
      I: () => mF,
      L: () => lF,
      P: () => QF,
      T: () => BF,
      W: () => gF,
      _: () => iF,
      $: () => PF,
      ab: () => qj,
      cb: () => pj,
      eb: () => cF,
      fb: () => GF,
      jb: () => wF,
      kb: () => DF,
      lb: () => VF
    });
    var HF = pF(42379),
      oF = pF(42359),
      vF = pF(42390);
    const WF = [48e3, 44100, 32e3],
      tF = [24e3, 22050, 16e3];
    var KF, zF, CF = pF(42375),
      qF = pF(42396);
    ! function(FF) {
      FF[FF.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", FF[FF.SLICE_DPA = 2] = "SLICE_DPA", FF[FF.SLICE_DPB = 3] = "SLICE_DPB", FF[FF.SLICE_DPC = 4] = "SLICE_DPC", FF[FF.IDR = 5] = "IDR", FF[FF.SEI = 6] = "SEI", FF[FF.SPS = 7] = "SPS", FF[FF.PPS = 8] = "PPS", FF[FF.AUD = 9] = "AUD", FF[FF.SPS_EXT = 13] = "SPS_EXT"
    }(KF || (KF = {})),
    function(FF) {
      FF[FF.RASL_N = 8] = "RASL_N", FF[FF.RASL_R = 9] = "RASL_R", FF[FF.BLA_W_LP = 16] = "BLA_W_LP", FF[FF.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", FF[FF.VPS_NUT = 32] = "VPS_NUT", FF[FF.SPS_NUT = 33] = "SPS_NUT", FF[FF.PPS_NUT = 34] = "PPS_NUT", FF[FF.AUD_NUT = 35] = "AUD_NUT", FF[FF.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", FF[FF.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(zF || (zF = {}));
    const gF = function*(FF) {
        let jF = 0,
          pF = -1;
        for (; jF < FF.length - 2;) {
          const HF = FF.indexOf(0, jF);
          if (-1 === HF || HF >= FF.length - 2) break;
          jF = HF;
          let oF = 0;
          jF + 3 < FF.length && 0 === FF[jF + 1] && 0 === FF[jF + 2] && 1 === FF[jF + 3] ? oF = 4 : 0 === FF[jF + 1] && 1 === FF[jF + 2] && (oF = 3), 0 !== oF ? (-1 !== pF && jF > pF && (yield {
            offset: pF,
            length: jF - pF
          }), pF = jF + oF, jF = pF) : jF++
        } - 1 !== pF && pF < FF.length && (yield {
          offset: pF,
          length: FF.length - pF
        })
      },
      iF = function*(FF, jF) {
        let pF = 0;
        const HF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
        for (; pF + jF <= FF.length;) {
          let FF;
          1 === jF ? FF = HF.getUint8(pF) : 2 === jF ? FF = HF.getUint16(pF, !1) : 3 === jF ? FF = (0, oF.ub)(HF, pF, !1) : ((0, oF.K)(4 === jF), FF = HF.getUint32(pF, !1)), pF += jF, yield {
            offset: pF,
            length: FF
          }, pF += FF
        }
      },
      lF = FF => 31 & FF,
      sF = FF => {
        const jF = [],
          pF = FF.length;
        for (let HF = 0; HF < pF; HF++) HF + 2 < pF && 0 === FF[HF] && 0 === FF[HF + 1] && 3 === FF[HF + 2] ? (jF.push(0, 0), HF += 2) : jF.push(FF[HF]);
        return new Uint8Array(jF)
      },
      ZF = new Uint8Array([0, 0, 0, 1]),
      yF = FF => {
        const jF = FF.reduce(((FF, jF) => FF + ZF.byteLength + jF.byteLength), 0),
          pF = new Uint8Array(jF);
        let HF = 0;
        for (const oF of FF) pF.set(ZF, HF), HF += ZF.byteLength, pF.set(oF, HF), HF += oF.byteLength;
        return pF
      },
      JF = (FF, jF) => {
        const pF = FF.reduce(((FF, pF) => FF + jF + pF.byteLength), 0),
          HF = new Uint8Array(pF);
        let vF = 0;
        for (const WF of FF) {
          const FF = new DataView(HF.buffer, HF.byteOffset, HF.byteLength);
          switch (jF) {
            case 1:
              FF.setUint8(vF, WF.byteLength);
              break;
            case 2:
              FF.setUint16(vF, WF.byteLength, !1);
              break;
            case 3:
              (0, oF.bd)(FF, vF, WF.byteLength, !1);
              break;
            case 4:
              FF.setUint32(vF, WF.byteLength, !1)
          }
          vF += jF, HF.set(WF, vF), vF += WF.byteLength
        }
        return HF
      },
      RF = FF => {
        try {
          const jF = [],
            pF = [],
            HF = [];
          for (const oF of gF(FF)) {
            const vF = FF.subarray(oF.offset, oF.offset + oF.length),
              WF = lF(vF[0]);
            WF === KF.SPS ? jF.push(vF) : WF === KF.PPS ? pF.push(vF) : WF === KF.SPS_EXT && HF.push(vF)
          }
          if (0 === jF.length) return null;
          if (0 === pF.length) return null;
          const vF = jF[0],
            WF = OF(vF);
          (0, oF.K)(null !== WF);
          const tF = 100 === WF.profileIdc || 110 === WF.profileIdc || 122 === WF.profileIdc || 144 === WF.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: WF.profileIdc,
            profileCompatibility: WF.constraintFlags,
            avcLevelIndication: WF.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: jF,
            pictureParameterSets: pF,
            chromaFormat: tF ? WF.chromaFormatIdc : null,
            bitDepthLumaMinus8: tF ? WF.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: tF ? WF.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: tF ? HF : null
          }
        } catch (jF) {
          return vF.b._error("Error building AVC Decoder Configuration Record:", jF), null
        }
      },
      DF = FF => {
        const jF = [];
        jF.push(FF.configurationVersion), jF.push(FF.avcProfileIndication), jF.push(FF.profileCompatibility), jF.push(FF.avcLevelIndication), jF.push(252 | 3 & FF.lengthSizeMinusOne), jF.push(224 | 31 & FF.sequenceParameterSets.length);
        for (const pF of FF.sequenceParameterSets) {
          const FF = pF.byteLength;
          jF.push(FF >> 8), jF.push(255 & FF);
          for (let HF = 0; HF < FF; HF++) jF.push(pF[HF])
        }
        jF.push(FF.pictureParameterSets.length);
        for (const pF of FF.pictureParameterSets) {
          const FF = pF.byteLength;
          jF.push(FF >> 8), jF.push(255 & FF);
          for (let HF = 0; HF < FF; HF++) jF.push(pF[HF])
        }
        if ((100 === FF.avcProfileIndication || 110 === FF.avcProfileIndication || 122 === FF.avcProfileIndication || 144 === FF.avcProfileIndication) && null !== FF.chromaFormat) {
          (0, oF.K)(null !== FF.bitDepthLumaMinus8), (0, oF.K)(null !== FF.bitDepthChromaMinus8), (0, oF.K)(null !== FF.sequenceParameterSetExt), jF.push(252 | 3 & FF.chromaFormat), jF.push(248 | 7 & FF.bitDepthLumaMinus8), jF.push(248 | 7 & FF.bitDepthChromaMinus8), jF.push(FF.sequenceParameterSetExt.length);
          for (const pF of FF.sequenceParameterSetExt) {
            const FF = pF.byteLength;
            jF.push(FF >> 8), jF.push(255 & FF);
            for (let HF = 0; HF < FF; HF++) jF.push(pF[HF])
          }
        }
        return new Uint8Array(jF)
      },
      hF = FF => {
        try {
          const jF = (0, oF.ld)(FF);
          let pF = 0;
          const HF = jF.getUint8(pF++),
            vF = jF.getUint8(pF++),
            WF = jF.getUint8(pF++),
            tF = jF.getUint8(pF++),
            KF = 3 & jF.getUint8(pF++),
            zF = 31 & jF.getUint8(pF++),
            CF = [];
          for (let oF = 0; oF < zF; oF++) {
            const HF = jF.getUint16(pF, !1);
            pF += 2, CF.push(FF.subarray(pF, pF + HF)), pF += HF
          }
          const qF = jF.getUint8(pF++),
            gF = [];
          for (let oF = 0; oF < qF; oF++) {
            const HF = jF.getUint16(pF, !1);
            pF += 2, gF.push(FF.subarray(pF, pF + HF)), pF += HF
          }
          const iF = {
            configurationVersion: HF,
            avcProfileIndication: vF,
            profileCompatibility: WF,
            avcLevelIndication: tF,
            lengthSizeMinusOne: KF,
            sequenceParameterSets: CF,
            pictureParameterSets: gF,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === vF || 110 === vF || 122 === vF || 144 === vF) && pF + 4 <= FF.length) {
            const HF = 3 & jF.getUint8(pF++),
              oF = 7 & jF.getUint8(pF++),
              vF = 7 & jF.getUint8(pF++),
              WF = jF.getUint8(pF++);
            iF.chromaFormat = HF, iF.bitDepthLumaMinus8 = oF, iF.bitDepthChromaMinus8 = vF;
            const tF = [];
            for (let KF = 0; KF < WF; KF++) {
              const HF = jF.getUint16(pF, !1);
              pF += 2, tF.push(FF.subarray(pF, pF + HF)), pF += HF
            }
            iF.sequenceParameterSetExt = tF
          }
          return iF
        } catch (jF) {
          return vF.b._error("Error deserializing AVC Decoder Configuration Record:", jF), null
        }
      },
      bF = {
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
      OF = FF => {
        try {
          const jF = sF(FF),
            pF = new CF.e(jF);
          pF.skipBits(1), pF.skipBits(2);
          if (7 !== pF.readBits(5)) return null;
          const vF = pF.readAlignedByte(),
            WF = pF.readAlignedByte(),
            tF = pF.readAlignedByte();
          (0, oF.Jc)(pF);
          let KF = 1,
            zF = 0,
            qF = 0,
            gF = 0;
          if (100 === vF || 110 === vF || 122 === vF || 244 === vF || 44 === vF || 83 === vF || 86 === vF || 118 === vF || 128 === vF) {
            KF = (0, oF.Jc)(pF), 3 === KF && (gF = pF.readBits(1)), zF = (0, oF.Jc)(pF), qF = (0, oF.Jc)(pF), pF.skipBits(1);
            if (pF.readBits(1))
              for (let FF = 0; FF < (3 !== KF ? 8 : 12); FF++) {
                if (pF.readBits(1)) {
                  const jF = FF < 6 ? 16 : 64;
                  let HF = 8,
                    vF = 8;
                  for (let FF = 0; FF < jF; FF++) {
                    if (0 !== vF) {
                      vF = (HF + (0, oF.Kc)(pF) + 256) % 256
                    }
                    HF = 0 === vF ? HF : vF
                  }
                }
              }
          }(0, oF.Jc)(pF);
          const iF = (0, oF.Jc)(pF);
          if (0 === iF)(0, oF.Jc)(pF);
          else if (1 === iF) {
            pF.skipBits(1), (0, oF.Kc)(pF), (0, oF.Kc)(pF);
            const FF = (0, oF.Jc)(pF);
            for (let jF = 0; jF < FF; jF++)(0, oF.Kc)(pF)
          }(0, oF.Jc)(pF), pF.skipBits(1);
          const lF = (0, oF.Jc)(pF),
            ZF = (0, oF.Jc)(pF),
            yF = 16 * (lF + 1),
            JF = 16 * (ZF + 1);
          let RF = yF,
            DF = JF;
          const hF = pF.readBits(1);
          hF || pF.skipBits(1), pF.skipBits(1);
          if (pF.readBits(1)) {
            const FF = (0, oF.Jc)(pF),
              jF = (0, oF.Jc)(pF),
              HF = (0, oF.Jc)(pF),
              vF = (0, oF.Jc)(pF);
            let WF, tF;
            if (0 === (0 === gF ? KF : 0)) WF = 1, tF = 2 - hF;
            else {
              WF = 3 === KF ? 1 : 2, tF = (1 === KF ? 2 : 1) * (2 - hF)
            }
            RF -= WF * (FF + jF), DF -= tF * (HF + vF)
          }
          let OF = 2,
            XF = 2,
            QF = 2,
            mF = 0,
            IF = {
              num: 1,
              den: 1
            },
            MF = null,
            TF = null,
            LF = null,
            xF = null;
          const fF = pF.pos;
          if (pF.readBits(1)) {
            if (pF.readBits(1)) {
              const FF = pF.readBits(8);
              if (255 === FF) IF = {
                num: pF.readBits(16),
                den: pF.readBits(16)
              };
              else {
                const jF = bF[FF];
                jF && (IF = jF)
              }
            }
            pF.readBits(1) && pF.skipBits(1);
            if (pF.readBits(1)) {
              pF.skipBits(3), mF = pF.readBits(1);
              pF.readBits(1) && (OF = pF.readBits(8), XF = pF.readBits(8), QF = pF.readBits(8))
            }
            pF.readBits(1) && ((0, oF.Jc)(pF), (0, oF.Jc)(pF));
            pF.readBits(1) && (pF.skipBits(32), pF.skipBits(32), pF.skipBits(1));
            const FF = pF.readBits(1);
            FF && YF(pF);
            const jF = pF.readBits(1);
            jF && YF(pF), (FF || jF) && pF.skipBits(1), pF.skipBits(1), LF = pF.pos, xF = pF.readBits(1), xF && (pF.skipBits(1), (0, oF.Jc)(pF), (0, oF.Jc)(pF), (0, oF.Jc)(pF), (0, oF.Jc)(pF), MF = (0, oF.Jc)(pF), TF = (0, oF.Jc)(pF))
          }
          if (null === MF) {
            (0, oF.K)(null === TF);
            if (44 !== vF && 86 !== vF && 100 !== vF && 110 !== vF && 122 !== vF && 244 !== vF || !(16 & WF)) {
              const FF = lF + 1,
                jF = (2 - hF) * (ZF + 1),
                pF = HF.d.find((FF => FF.level >= tF)) ?? (0, oF.nc)(HF.d),
                vF = Math.min(Math.floor(pF.maxDpbMbs / (FF * jF)), 16);
              MF = vF, TF = vF
            } else MF = 0, TF = 0
          }
          return (0, oF.K)(null !== TF), {
            emulationUnpreventedBytes: jF,
            profileIdc: vF,
            constraintFlags: WF,
            levelIdc: tF,
            frameMbsOnlyFlag: hF,
            chromaFormatIdc: KF,
            bitDepthLumaMinus8: zF,
            bitDepthChromaMinus8: qF,
            codedWidth: yF,
            codedHeight: JF,
            displayWidth: RF,
            displayHeight: DF,
            pixelAspectRatio: IF,
            colourPrimaries: OF,
            matrixCoefficients: QF,
            transferCharacteristics: XF,
            fullRangeFlag: mF,
            numReorderFrames: MF,
            maxDecFrameBuffering: TF,
            vuiParametersFlagBitOffset: fF,
            bitstreamRestrictionFlagBitOffset: LF,
            bitstreamRestrictionFlag: xF
          }
        } catch (jF) {
          return vF.b._error("Error parsing AVC SPS:", jF), null
        }
      },
      YF = FF => {
        const jF = (0, oF.Jc)(FF);
        FF.skipBits(4), FF.skipBits(4);
        for (let pF = 0; pF <= jF; pF++)(0, oF.Jc)(FF), (0, oF.Jc)(FF), FF.skipBits(1);
        FF.skipBits(5), FF.skipBits(5), FF.skipBits(5), FF.skipBits(5)
      },
      XF = (FF, jF) => {
        if (jF.description) {
          const pF = 3 & (0, oF.pd)(jF.description)[21];
          return iF(FF, pF + 1)
        }
        return gF(FF)
      },
      QF = FF => FF >> 1 & 63,
      mF = FF => {
        try {
          const jF = [],
            pF = [],
            HF = [],
            WF = [];
          for (const oF of gF(FF)) {
            const vF = FF.subarray(oF.offset, oF.offset + oF.length),
              tF = QF(vF[0]);
            tF === zF.VPS_NUT ? jF.push(vF) : tF === zF.SPS_NUT ? pF.push(vF) : tF === zF.PPS_NUT ? HF.push(vF) : tF !== zF.PREFIX_SEI_NUT && tF !== zF.SUFFIX_SEI_NUT || WF.push(vF)
          }
          if (0 === pF.length || 0 === HF.length) return null;
          const tF = (FF => {
            try {
              const jF = new CF.e(sF(FF));
              jF.skipBits(16), jF.readBits(4);
              const pF = jF.readBits(3),
                HF = jF.readBits(1),
                {
                  general_profile_space: vF,
                  general_tier_flag: WF,
                  general_profile_idc: tF,
                  general_profile_compatibility_flags: KF,
                  general_constraint_indicator_flags: zF,
                  general_level_idc: qF
                } = IF(jF, pF);
              (0, oF.Jc)(jF);
              const gF = (0, oF.Jc)(jF);
              let iF = 0;
              3 === gF && (iF = jF.readBits(1));
              const lF = (0, oF.Jc)(jF),
                ZF = (0, oF.Jc)(jF);
              let yF = lF,
                JF = ZF;
              if (jF.readBits(1)) {
                const FF = (0, oF.Jc)(jF),
                  pF = (0, oF.Jc)(jF),
                  HF = (0, oF.Jc)(jF),
                  vF = (0, oF.Jc)(jF);
                let WF = 1,
                  tF = 1;
                const KF = 0 === iF ? gF : 0;
                1 === KF ? (WF = 2, tF = 2) : 2 === KF && (WF = 2, tF = 1), yF -= (FF + pF) * WF, JF -= (HF + vF) * tF
              }
              const RF = (0, oF.Jc)(jF),
                DF = (0, oF.Jc)(jF);
              (0, oF.Jc)(jF);
              const hF = jF.readBits(1);
              let bF = 0;
              for (let FF = hF ? 0 : pF; FF <= pF; FF++)(0, oF.Jc)(jF), bF = (0, oF.Jc)(jF), (0, oF.Jc)(jF);
              (0, oF.Jc)(jF), (0, oF.Jc)(jF), (0, oF.Jc)(jF), (0, oF.Jc)(jF), (0, oF.Jc)(jF), (0, oF.Jc)(jF), jF.readBits(1) && jF.readBits(1) && MF(jF), jF.skipBits(1), jF.skipBits(1), jF.readBits(1) && (jF.skipBits(4), jF.skipBits(4), (0, oF.Jc)(jF), (0, oF.Jc)(jF), jF.skipBits(1));
              const OF = (0, oF.Jc)(jF);
              if (TF(jF, OF), jF.readBits(1)) {
                const FF = (0, oF.Jc)(jF);
                for (let pF = 0; pF < FF; pF++)(0, oF.Jc)(jF), jF.skipBits(1)
              }
              jF.skipBits(1), jF.skipBits(1);
              let YF = 2,
                XF = 2,
                QF = 2,
                mF = 0,
                LF = 0,
                fF = {
                  num: 1,
                  den: 1
                };
              if (jF.readBits(1)) {
                const FF = xF(jF, pF);
                fF = FF.pixelAspectRatio, YF = FF.colourPrimaries, XF = FF.transferCharacteristics, QF = FF.matrixCoefficients, mF = FF.fullRangeFlag, LF = FF.minSpatialSegmentationIdc
              }
              return {
                displayWidth: yF,
                displayHeight: JF,
                pixelAspectRatio: fF,
                colourPrimaries: YF,
                transferCharacteristics: XF,
                matrixCoefficients: QF,
                fullRangeFlag: mF,
                maxDecFrameBuffering: bF + 1,
                spsMaxSubLayersMinus1: pF,
                spsTemporalIdNestingFlag: HF,
                generalProfileSpace: vF,
                generalTierFlag: WF,
                generalProfileIdc: tF,
                generalProfileCompatibilityFlags: KF,
                generalConstraintIndicatorFlags: zF,
                generalLevelIdc: qF,
                chromaFormatIdc: gF,
                bitDepthLumaMinus8: RF,
                bitDepthChromaMinus8: DF,
                minSpatialSegmentationIdc: LF
              }
            } catch (jF) {
              return vF.b._error("Error parsing HEVC SPS:", jF), null
            }
          })(pF[0]);
          if (!tF) return null;
          let KF = 0;
          if (HF.length > 0) {
            const FF = HF[0],
              jF = new CF.e(sF(FF));
            jF.skipBits(16), (0, oF.Jc)(jF), (0, oF.Jc)(jF), jF.skipBits(1), jF.skipBits(1), jF.skipBits(3), jF.skipBits(1), jF.skipBits(1), (0, oF.Jc)(jF), (0, oF.Jc)(jF), (0, oF.Kc)(jF), jF.skipBits(1), jF.skipBits(1), jF.readBits(1) && (0, oF.Jc)(jF), (0, oF.Kc)(jF), (0, oF.Kc)(jF), jF.skipBits(1), jF.skipBits(1), jF.skipBits(1), jF.skipBits(1);
            const pF = jF.readBits(1),
              vF = jF.readBits(1);
            KF = pF || vF ? pF && !vF ? 2 : !pF && vF ? 3 : 0 : 0
          }
          const qF = [...jF.length ? [{
            arrayCompleteness: 1,
            nalUnitType: zF.VPS_NUT,
            nalUnits: jF
          }] : [], ...pF.length ? [{
            arrayCompleteness: 1,
            nalUnitType: zF.SPS_NUT,
            nalUnits: pF
          }] : [], ...HF.length ? [{
            arrayCompleteness: 1,
            nalUnitType: zF.PPS_NUT,
            nalUnits: HF
          }] : [], ...WF.length ? [{
            arrayCompleteness: 1,
            nalUnitType: QF(WF[0][0]),
            nalUnits: WF
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: tF.generalProfileSpace,
            generalTierFlag: tF.generalTierFlag,
            generalProfileIdc: tF.generalProfileIdc,
            generalProfileCompatibilityFlags: tF.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: tF.generalConstraintIndicatorFlags,
            generalLevelIdc: tF.generalLevelIdc,
            minSpatialSegmentationIdc: tF.minSpatialSegmentationIdc,
            parallelismType: KF,
            chromaFormatIdc: tF.chromaFormatIdc,
            bitDepthLumaMinus8: tF.bitDepthLumaMinus8,
            bitDepthChromaMinus8: tF.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: tF.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: tF.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: qF
          }
        } catch (jF) {
          return vF.b._error("Error building HEVC Decoder Configuration Record:", jF), null
        }
      },
      IF = (FF, jF) => {
        const pF = FF.readBits(2),
          HF = FF.readBits(1),
          oF = FF.readBits(5);
        let vF = 0;
        for (let CF = 0; CF < 32; CF++) vF = vF << 1 | FF.readBits(1);
        const WF = new Uint8Array(6);
        for (let CF = 0; CF < 6; CF++) WF[CF] = FF.readBits(8);
        const tF = FF.readBits(8),
          KF = [],
          zF = [];
        for (let CF = 0; CF < jF; CF++) KF.push(FF.readBits(1)), zF.push(FF.readBits(1));
        if (jF > 0)
          for (let CF = jF; CF < 8; CF++) FF.skipBits(2);
        for (let CF = 0; CF < jF; CF++) KF[CF] && FF.skipBits(88), zF[CF] && FF.skipBits(8);
        return {
          general_profile_space: pF,
          general_tier_flag: HF,
          general_profile_idc: oF,
          general_profile_compatibility_flags: vF,
          general_constraint_indicator_flags: WF,
          general_level_idc: tF
        }
      },
      MF = FF => {
        for (let jF = 0; jF < 4; jF++)
          for (let pF = 0; pF < (3 === jF ? 2 : 6); pF++) {
            if (FF.readBits(1)) {
              const pF = Math.min(64, 1 << 4 + (jF << 1));
              jF > 1 && (0, oF.Kc)(FF);
              for (let jF = 0; jF < pF; jF++)(0, oF.Kc)(FF)
            } else(0, oF.Jc)(FF)
          }
      },
      TF = (FF, jF) => {
        const pF = [];
        for (let HF = 0; HF < jF; HF++) pF[HF] = LF(FF, HF, jF, pF)
      },
      LF = (FF, jF, pF, HF) => {
        let vF = 0,
          WF = 0,
          tF = 0;
        if (0 !== jF && (WF = FF.readBits(1)), WF) {
          if (jF === pF) {
            tF = jF - ((0, oF.Jc)(FF) + 1)
          } else tF = jF - 1;
          FF.readBits(1), (0, oF.Jc)(FF);
          const WF = HF[tF] ?? 0;
          for (let jF = 0; jF <= WF; jF++) {
            FF.readBits(1) || FF.readBits(1)
          }
          vF = HF[tF]
        } else {
          const jF = (0, oF.Jc)(FF),
            pF = (0, oF.Jc)(FF);
          for (let HF = 0; HF < jF; HF++)(0, oF.Jc)(FF), FF.readBits(1);
          for (let HF = 0; HF < pF; HF++)(0, oF.Jc)(FF), FF.readBits(1);
          vF = jF + pF
        }
        return vF
      },
      xF = (FF, jF) => {
        let pF = 2,
          HF = 2,
          vF = 2,
          WF = 0,
          tF = 0,
          KF = {
            num: 1,
            den: 1
          };
        if (FF.readBits(1)) {
          const jF = FF.readBits(8);
          if (255 === jF) KF = {
            num: FF.readBits(16),
            den: FF.readBits(16)
          };
          else {
            const FF = bF[jF];
            FF && (KF = FF)
          }
        }
        return FF.readBits(1) && FF.readBits(1), FF.readBits(1) && (FF.readBits(3), WF = FF.readBits(1), FF.readBits(1) && (pF = FF.readBits(8), HF = FF.readBits(8), vF = FF.readBits(8))), FF.readBits(1) && ((0, oF.Jc)(FF), (0, oF.Jc)(FF)), FF.readBits(1), FF.readBits(1), FF.readBits(1), FF.readBits(1) && ((0, oF.Jc)(FF), (0, oF.Jc)(FF), (0, oF.Jc)(FF), (0, oF.Jc)(FF)), FF.readBits(1) && (FF.readBits(32), FF.readBits(32), FF.readBits(1) && (0, oF.Jc)(FF), FF.readBits(1) && fF(FF, !0, jF)), FF.readBits(1) && (FF.readBits(1), FF.readBits(1), FF.readBits(1), tF = (0, oF.Jc)(FF), (0, oF.Jc)(FF), (0, oF.Jc)(FF), (0, oF.Jc)(FF), (0, oF.Jc)(FF)), {
          pixelAspectRatio: KF,
          colourPrimaries: pF,
          transferCharacteristics: HF,
          matrixCoefficients: vF,
          fullRangeFlag: WF,
          minSpatialSegmentationIdc: tF
        }
      },
      fF = (FF, jF, pF) => {
        let HF = !1,
          vF = !1,
          WF = !1;
        jF && (HF = 1 === FF.readBits(1), vF = 1 === FF.readBits(1), (HF || vF) && (WF = 1 === FF.readBits(1), WF && (FF.readBits(8), FF.readBits(5), FF.readBits(1), FF.readBits(5)), FF.readBits(4), FF.readBits(4), WF && FF.readBits(4), FF.readBits(5), FF.readBits(5), FF.readBits(5)));
        for (let tF = 0; tF <= pF; tF++) {
          let jF = !0;
          1 === FF.readBits(1) || (jF = 1 === FF.readBits(1));
          let pF = !1;
          jF ? (0, oF.Jc)(FF) : pF = 1 === FF.readBits(1);
          let tF = 1;
          if (!pF) {
            tF = (0, oF.Jc)(FF) + 1
          }
          HF && aF(FF, tF, WF), vF && aF(FF, tF, WF)
        }
      },
      aF = (FF, jF, pF) => {
        for (let HF = 0; HF < jF; HF++)(0, oF.Jc)(FF), (0, oF.Jc)(FF), pF && ((0, oF.Jc)(FF), (0, oF.Jc)(FF)), FF.readBits(1)
      },
      VF = FF => {
        const jF = [];
        jF.push(FF.configurationVersion), jF.push((3 & FF.generalProfileSpace) << 6 | (1 & FF.generalTierFlag) << 5 | 31 & FF.generalProfileIdc), jF.push(FF.generalProfileCompatibilityFlags >>> 24 & 255), jF.push(FF.generalProfileCompatibilityFlags >>> 16 & 255), jF.push(FF.generalProfileCompatibilityFlags >>> 8 & 255), jF.push(255 & FF.generalProfileCompatibilityFlags), jF.push(...FF.generalConstraintIndicatorFlags), jF.push(255 & FF.generalLevelIdc), jF.push(240 | FF.minSpatialSegmentationIdc >> 8 & 15), jF.push(255 & FF.minSpatialSegmentationIdc), jF.push(252 | 3 & FF.parallelismType), jF.push(252 | 3 & FF.chromaFormatIdc), jF.push(248 | 7 & FF.bitDepthLumaMinus8), jF.push(248 | 7 & FF.bitDepthChromaMinus8), jF.push(FF.avgFrameRate >> 8 & 255), jF.push(255 & FF.avgFrameRate), jF.push((3 & FF.constantFrameRate) << 6 | (7 & FF.numTemporalLayers) << 3 | (1 & FF.temporalIdNested) << 2 | 3 & FF.lengthSizeMinusOne), jF.push(255 & FF.arrays.length);
        for (const pF of FF.arrays) {
          jF.push((1 & pF.arrayCompleteness) << 7 | 63 & pF.nalUnitType), jF.push(pF.nalUnits.length >> 8 & 255), jF.push(255 & pF.nalUnits.length);
          for (const FF of pF.nalUnits) {
            jF.push(FF.length >> 8 & 255), jF.push(255 & FF.length);
            for (let pF = 0; pF < FF.length; pF++) jF.push(FF[pF])
          }
        }
        return new Uint8Array(jF)
      },
      EF = FF => {
        try {
          const jF = (0, oF.ld)(FF);
          let pF = 0;
          const HF = jF.getUint8(pF++),
            vF = jF.getUint8(pF++),
            WF = vF >> 6 & 3,
            tF = vF >> 5 & 1,
            KF = 31 & vF,
            zF = jF.getUint32(pF, !1);
          pF += 4;
          const CF = FF.subarray(pF, pF + 6);
          pF += 6;
          const qF = jF.getUint8(pF++),
            gF = (15 & jF.getUint8(pF++)) << 8 | jF.getUint8(pF++),
            iF = 3 & jF.getUint8(pF++),
            lF = 3 & jF.getUint8(pF++),
            sF = 7 & jF.getUint8(pF++),
            ZF = 7 & jF.getUint8(pF++),
            yF = jF.getUint16(pF, !1);
          pF += 2;
          const JF = jF.getUint8(pF++),
            RF = JF >> 6 & 3,
            DF = JF >> 3 & 7,
            hF = JF >> 2 & 1,
            bF = 3 & JF,
            OF = jF.getUint8(pF++),
            YF = [];
          for (let oF = 0; oF < OF; oF++) {
            const HF = jF.getUint8(pF++),
              oF = HF >> 7 & 1,
              vF = 63 & HF,
              WF = jF.getUint16(pF, !1);
            pF += 2;
            const tF = [];
            for (let KF = 0; KF < WF; KF++) {
              const HF = jF.getUint16(pF, !1);
              pF += 2, tF.push(FF.subarray(pF, pF + HF)), pF += HF
            }
            YF.push({
              arrayCompleteness: oF,
              nalUnitType: vF,
              nalUnits: tF
            })
          }
          return {
            configurationVersion: HF,
            generalProfileSpace: WF,
            generalTierFlag: tF,
            generalProfileIdc: KF,
            generalProfileCompatibilityFlags: zF,
            generalConstraintIndicatorFlags: CF,
            generalLevelIdc: qF,
            minSpatialSegmentationIdc: gF,
            parallelismType: iF,
            chromaFormatIdc: lF,
            bitDepthLumaMinus8: sF,
            bitDepthChromaMinus8: ZF,
            avgFrameRate: yF,
            constantFrameRate: RF,
            numTemporalLayers: DF,
            temporalIdNested: hF,
            lengthSizeMinusOne: bF,
            arrays: YF
          }
        } catch (jF) {
          return vF.b._error("Error deserializing HEVC Decoder Configuration Record:", jF), null
        }
      };
    var dF;
    ! function(FF) {
      FF[FF.audAllowed = 0] = "audAllowed", FF[FF.beforeFirstVcl = 1] = "beforeFirstVcl", FF[FF.afterFirstVcl = 2] = "afterFirstVcl", FF[FF.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", FF[FF.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(dF || (dF = {}));
    const nF = {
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
      BF = FF => {
        const jF = new CF.e(FF);
        if (2 !== jF.readBits(2)) return null;
        const pF = jF.readBits(1),
          vF = (jF.readBits(1) << 1) + pF;
        3 === vF && jF.skipBits(1);
        if (1 === jF.readBits(1)) return null;
        if (0 !== jF.readBits(1)) return null;
        jF.skipBits(2);
        if (4817730 !== jF.readBits(24)) return null;
        let WF = 8;
        if (vF >= 2) {
          WF = jF.readBits(1) ? 12 : 10
        }
        const tF = jF.readBits(3);
        let KF = 0,
          zF = 0;
        if (7 !== tF) {
          if (zF = jF.readBits(1), 1 === vF || 3 === vF) {
            const FF = jF.readBits(1),
              pF = jF.readBits(1);
            KF = FF || pF ? FF && !pF ? 2 : 1 : 3, jF.skipBits(1)
          } else KF = 1
        } else KF = 3, zF = 1;
        const qF = (jF.readBits(16) + 1) * (jF.readBits(16) + 1);
        let gF = (0, oF.nc)(HF.s).level;
        for (const oF of HF.s)
          if (qF <= oF.maxPictureSize) {
            gF = oF.level;
            break
          } const iF = nF[tF];
        return {
          profile: vF,
          level: gF,
          bitDepth: WF,
          chromaSubsampling: KF,
          videoFullRangeFlag: zF,
          colourPrimaries: iF?.colourPrimaries ?? 2,
          transferCharacteristics: iF?.transferCharacteristics ?? 2,
          matrixCoefficients: iF?.matrixCoefficients ?? 2
        }
      },
      AF = function*(FF) {
        const jF = new CF.e(FF),
          pF = () => {
            let FF = 0;
            for (let pF = 0; pF < 8; pF++) {
              const HF = jF.readAlignedByte();
              if (FF += (127 & HF) * 2 ** (7 * pF), !(128 & HF)) break;
              if (7 === pF && 128 & HF) return null
            }
            return FF > 2 ** 32 - 1 ? null : FF
          };
        for (; jF.getBitsLeft() >= 8;) {
          jF.skipBits(1);
          const HF = jF.readBits(4),
            vF = jF.readBits(1),
            WF = jF.readBits(1);
          let tF;
          if (jF.skipBits(1), vF && jF.skipBits(8), WF) {
            const FF = pF();
            if (null === FF) return;
            tF = FF
          } else tF = Math.floor(jF.getBitsLeft() / 8);
          (0, oF.K)(jF.pos % 8 === 0), yield {
            type: HF,
            data: FF.subarray(jF.pos / 8, jF.pos / 8 + tF)
          }, jF.skipBits(8 * tF)
        }
      },
      UF = FF => {
        for (const {
            type: jF,
            data: pF
          }
          of AF(FF)) {
          if (1 !== jF) continue;
          const FF = new CF.e(pF),
            HF = FF.readBits(3),
            oF = (FF.readBits(1), FF.readBits(1));
          let vF = 0,
            WF = 0,
            tF = 0;
          if (oF) vF = FF.readBits(5);
          else {
            let jF = 0;
            if (FF.readBits(1)) {
              FF.skipBits(32), FF.skipBits(32);
              if (FF.readBits(1)) {
                let jF = 0;
                for (; jF < 32 && !FF.readBits(1);) jF++;
                jF < 32 && FF.skipBits(jF)
              }
              jF = FF.readBits(1), jF && (tF = FF.readBits(5), FF.skipBits(32), FF.skipBits(5), FF.skipBits(5))
            }
            const pF = FF.readBits(1),
              HF = FF.readBits(5);
            for (let oF = 0; oF <= HF; oF++) {
              FF.skipBits(12);
              const HF = FF.readBits(5);
              if (0 === oF && (vF = HF), HF > 7) {
                const jF = FF.readBits(1);
                0 === oF && (WF = jF)
              }
              if (jF) {
                if (FF.readBits(1)) {
                  const jF = tF + 1;
                  FF.skipBits(jF), FF.skipBits(jF), FF.skipBits(1)
                }
              }
              if (pF) {
                FF.readBits(1) && FF.skipBits(4)
              }
            }
          }
          const KF = FF.readBits(4),
            zF = FF.readBits(4),
            qF = KF + 1;
          FF.skipBits(qF);
          const gF = zF + 1;
          FF.skipBits(gF);
          let iF = 0;
          if (iF = oF ? 0 : FF.readBits(1), iF && (FF.skipBits(4), FF.skipBits(3)), FF.skipBits(1), FF.skipBits(1), FF.skipBits(1), !oF) {
            FF.skipBits(1), FF.skipBits(1), FF.skipBits(1), FF.skipBits(1);
            const jF = FF.readBits(1);
            jF && (FF.skipBits(1), FF.skipBits(1));
            let pF = 0;
            if (pF = FF.readBits(1) ? 2 : FF.readBits(1), pF > 0) {
              FF.readBits(1) || FF.skipBits(1)
            }
            jF && FF.skipBits(3)
          }
          FF.skipBits(1), FF.skipBits(1), FF.skipBits(1);
          const lF = FF.readBits(1);
          let sF = 8;
          if (2 === HF && lF) {
            sF = FF.readBits(1) ? 12 : 10
          } else HF <= 2 && (sF = lF ? 10 : 8);
          let ZF = 0;
          1 !== HF && (ZF = FF.readBits(1));
          let yF = 2,
            JF = 2,
            RF = 2;
          FF.readBits(1) && (yF = FF.readBits(8), JF = FF.readBits(8), RF = FF.readBits(8));
          let DF = 0,
            hF = 1,
            bF = 1,
            OF = 0;
          return ZF ? DF = FF.readBits(1) : 1 === yF && 13 === JF && 0 === RF ? (DF = 1, hF = 0, bF = 0) : (DF = FF.readBits(1), 0 === HF ? (hF = 1, bF = 1) : 1 === HF ? (hF = 0, bF = 0) : 12 === sF ? (hF = FF.readBits(1), bF = hF ? FF.readBits(1) : 0) : (hF = 1, bF = 0), hF && bF && (OF = FF.readBits(2))), {
            profile: HF,
            level: vF,
            tier: WF,
            bitDepth: sF,
            monochrome: ZF,
            chromaSubsamplingX: hF,
            chromaSubsamplingY: bF,
            chromaSamplePosition: OF,
            videoFullRangeFlag: DF,
            colourPrimaries: yF,
            transferCharacteristics: JF,
            matrixCoefficients: RF
          }
        }
        return null
      },
      eF = FF => 2 !== FF.colourPrimaries || 2 !== FF.transferCharacteristics || 2 !== FF.matrixCoefficients,
      GF = FF => {
        const jF = (0, oF.ld)(FF),
          pF = jF.getUint8(9),
          HF = jF.getUint16(10, !0),
          vF = jF.getUint32(12, !0),
          WF = jF.getInt16(16, !0),
          tF = jF.getUint8(18);
        let KF = null;
        return tF && (KF = FF.subarray(19, 21 + pF)), {
          outputChannelCount: pF,
          preSkip: HF,
          inputSampleRate: vF,
          outputGain: WF,
          channelMappingFamily: tF,
          channelMappingTable: KF
        }
      },
      SF = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      wF = FF => {
        const jF = FF[0] >> 3,
          pF = 3 & FF[0];
        let HF;
        return HF = 0 === pF ? 1 : 1 === pF || 2 === pF ? 2 : 63 & FF[1], {
          durationInSamples: SF[jF] * HF
        }
      },
      cF = FF => {
        if (FF.length < 7) throw new Error("Setup header is too short.");
        if (5 !== FF[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...FF.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const jF = FF.length,
          pF = new Uint8Array(jF);
        for (let CF = 0; CF < jF; CF++) pF[CF] = FF[jF - 1 - CF];
        const HF = new CF.e(pF);
        let oF = 0;
        for (; HF.getBitsLeft() > 97;)
          if (1 === HF.readBits(1)) {
            oF = HF.pos;
            break
          } if (0 === oF) throw new Error("Invalid Setup header: framing bit not found.");
        let vF = 0,
          WF = !1,
          tF = 0;
        for (; HF.getBitsLeft() >= 97;) {
          const FF = HF.pos,
            jF = HF.readBits(8),
            pF = HF.readBits(16),
            oF = HF.readBits(16);
          if (jF > 63 || 0 !== pF || 0 !== oF) {
            HF.pos = FF;
            break
          }
          if (HF.skipBits(1), vF++, vF > 64) break;
          HF.clone().readBits(6) + 1 === vF && (WF = !0, tF = vF)
        }
        if (!WF) throw new Error("Invalid Setup header: mode header not found.");
        if (tF > 63) throw new Error(`Unsupported mode count: ${tF}.`);
        const KF = tF;
        HF.pos = 0, HF.skipBits(oF);
        const zF = Array(KF).fill(0);
        for (let CF = KF - 1; CF >= 0; CF--) HF.skipBits(40), zF[CF] = HF.readBits(1);
        return {
          modeBlockflags: zF
        }
      },
      uF = (FF, jF, pF) => {
        switch (FF) {
          case "avc":
            for (const FF of ((FF, jF) => {
                if (jF.description) {
                  const pF = 3 & (0, oF.pd)(jF.description)[4];
                  return iF(FF, pF + 1)
                }
                return gF(FF)
              })(pF, jF)) {
              const jF = pF[FF.offset],
                HF = lF(jF);
              if (HF >= KF.NON_IDR_SLICE && HF <= KF.SLICE_DPC) return "delta";
              if (HF === KF.IDR) return "key";
              if (HF === KF.SEI && !(0, oF.Eb)()) {
                const jF = pF.subarray(FF.offset, FF.offset + FF.length),
                  HF = sF(jF);
                let vF = 1;
                do {
                  let FF = 0;
                  for (;;) {
                    const jF = HF[vF++];
                    if (void 0 === jF) break;
                    if (FF += jF, jF < 255) break
                  }
                  let jF = 0;
                  for (;;) {
                    const FF = HF[vF++];
                    if (void 0 === FF) break;
                    if (jF += FF, FF < 255) break
                  }
                  if (FF === 6) {
                    const FF = new CF.e(HF);
                    FF.pos = 8 * vF;
                    const jF = (0, oF.Jc)(FF),
                      pF = FF.readBits(1);
                    if (0 === jF && 1 === pF) return "key"
                  }
                  vF += jF
                } while (vF < HF.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const FF of XF(pF, jF)) {
              const jF = QF(pF[FF.offset]);
              if (jF < zF.BLA_W_LP) return "delta";
              if (jF <= zF.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & pF[0]) ? "key" : "delta";
          case "vp9": {
            const FF = new CF.e(pF);
            if (2 !== FF.readBits(2)) return null;
            const jF = FF.readBits(1);
            3 === (FF.readBits(1) << 1) + jF && FF.skipBits(1);
            if (FF.readBits(1)) return null;
            return 0 === FF.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let FF = !1;
            for (const {
                type: jF,
                data: HF
              }
              of AF(pF))
              if (1 === jF) {
                const jF = new CF.e(HF);
                jF.skipBits(4), FF = !!jF.readBits(1)
              } else if (3 === jF || 6 === jF || 7 === jF) {
              if (FF) return "key";
              const jF = new CF.e(HF);
              if (jF.readBits(1)) return null;
              return 0 === jF.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, oF.J)(FF), (0, oF.K)(!1)
        }
      };
    var rF;
    ! function(FF) {
      FF[FF.STREAMINFO = 0] = "STREAMINFO", FF[FF.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", FF[FF.PICTURE = 6] = "PICTURE"
    }(rF || (rF = {}));
    const kF = (FF, jF, pF) => {
        const HF = [FF],
          vF = oF.hd.encode(qF.b);
        let WF = new Uint8Array(4 + vF.length),
          tF = new DataView(WF.buffer);
        tF.setUint32(0, vF.length, !0), WF.set(vF, 4), HF.push(WF);
        const KF = [],
          zF = (FF, jF) => {
            const pF = `${FF}=${jF}`,
              vF = oF.hd.encode(pF);
            WF = new Uint8Array(4 + vF.length), tF = new DataView(WF.buffer), tF.setUint32(0, vF.length, !0), WF.set(vF, 4), HF.push(WF), KF.push(FF)
          };
        for (const {
            key: qF,
            value: sF
          }
          of(0, oF.mc)(jF)) switch (qF) {
          case "title":
            zF("TITLE", sF);
            break;
          case "description":
            zF("DESCRIPTION", sF);
            break;
          case "artist":
            zF("ARTIST", sF);
            break;
          case "album":
            zF("ALBUM", sF);
            break;
          case "albumArtist":
            zF("ALBUMARTIST", sF);
            break;
          case "genre":
            zF("GENRE", sF);
            break;
          case "date":
            zF("DATE", sF.toISOString().slice(0, 10));
            break;
          case "comment":
            zF("COMMENT", sF);
            break;
          case "lyrics":
            zF("LYRICS", sF);
            break;
          case "trackNumber":
            zF("TRACKNUMBER", sF.toString());
            break;
          case "tracksTotal":
            zF("TRACKTOTAL", sF.toString());
            break;
          case "discNumber":
            zF("DISCNUMBER", sF.toString());
            break;
          case "discsTotal":
            zF("DISCTOTAL", sF.toString());
            break;
          case "beatsPerMinute":
            zF("BPM", sF.toString());
            break;
          case "images":
            if (!pF) break;
            for (const FF of sF) {
              const jF = "coverFront" === FF.kind ? 3 : "coverBack" === FF.kind ? 4 : 0,
                pF = new Uint8Array(FF.mimeType.length);
              for (let oF = 0; oF < FF.mimeType.length; oF++) pF[oF] = FF.mimeType.charCodeAt(oF);
              const HF = oF.hd.encode(FF.description ?? ""),
                vF = new Uint8Array(8 + pF.length + 4 + HF.length + 16 + 4 + FF.data.length),
                WF = (0, oF.ld)(vF);
              WF.setUint32(0, jF, !1), WF.setUint32(4, pF.length, !1), vF.set(pF, 8), WF.setUint32(8 + pF.length, HF.length, !1), vF.set(HF, 12 + pF.length), WF.setUint32(28 + pF.length + HF.length, FF.data.length, !1), vF.set(FF.data, 32 + pF.length + HF.length);
              zF("METADATA_BLOCK_PICTURE", (0, oF.R)(vF))
            }
            break;
          case "raw":
            break;
          default:
            (0, oF.J)(qF)
        }
        if (jF.raw)
          for (const oF in jF.raw) {
            const FF = jF.raw[oF] ?? jF.raw[oF.toLowerCase()];
            if ("vendor" !== oF && null != FF && !KF.includes(oF))
              if ("string" === typeof FF) zF(oF, FF);
              else if (Array.isArray(FF)) {
              if (FF.every((FF => "string" === typeof FF)))
                for (const jF of FF) zF(oF, jF)
            }
          }
        const CF = new Uint8Array(4);
        (0, oF.ld)(CF).setUint32(0, KF.length, !0), HF.splice(2, 0, CF);
        const gF = HF.reduce(((FF, jF) => FF + jF.length), 0),
          iF = new Uint8Array(gF);
        let lF = 0;
        for (const oF of HF) iF.set(oF, lF), lF += oF.length;
        return iF
      },
      PF = FF => {
        if (FF.length < 7) return null;
        if (11 !== FF[0] || 119 !== FF[1]) return null;
        const jF = new CF.e(FF);
        jF.skipBits(16), jF.skipBits(16);
        const pF = jF.readBits(2);
        if (3 === pF) return null;
        const HF = jF.readBits(6),
          oF = jF.readBits(5);
        if (oF > 8) return null;
        const vF = jF.readBits(3),
          WF = jF.readBits(3);
        0 !== (1 & WF) && 1 !== WF && jF.skipBits(2), 0 !== (4 & WF) && jF.skipBits(2), 2 === WF && jF.skipBits(2);
        return {
          fscod: pF,
          bsid: oF,
          bsmod: vF,
          acmod: WF,
          lfeon: jF.readBits(1),
          bitRateCode: Math.floor(HF / 2)
        }
      },
      NF = new Uint8Array([5, 4, 65, 67, 45, 51]),
      Fj = new Uint8Array([5, 4, 69, 65, 67, 51]),
      jj = [1, 2, 3, 6],
      pj = FF => {
        if (FF.length < 6) return null;
        if (11 !== FF[0] || 119 !== FF[1]) return null;
        const jF = new CF.e(FF);
        jF.skipBits(16);
        const pF = jF.readBits(2);
        if (jF.skipBits(3), 0 !== pF && 2 !== pF) return null;
        const HF = jF.readBits(11),
          oF = jF.readBits(2);
        let vF, KF = 0;
        3 === oF ? (KF = jF.readBits(2), vF = 3) : vF = jF.readBits(2);
        const zF = jF.readBits(3),
          qF = jF.readBits(1),
          gF = jF.readBits(5);
        if (gF < 11 || gF > 16) return null;
        const iF = jj[vF];
        let lF;
        lF = oF < 3 ? WF[oF] / 1e3 : tF[KF] / 1e3;
        return {
          dataRate: Math.round((HF + 1) * lF / (16 * iF)),
          substreams: [{
            fscod: oF,
            fscod2: KF,
            bsid: gF,
            bsmod: 0,
            acmod: zF,
            lfeon: qF,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      Hj = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      oj = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      vj = [16, 16, 20, 20, 0, 24, 24, 0],
      Wj = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      tj = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      Kj = [32e3, 44100, 48e3, 0],
      zj = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      Cj = [512, 1024, 2048, 4096],
      qj = FF => {
        const jF = gj(FF),
          pF = (0, oF.ld)(FF);
        let HF = jF ? 4 * Math.ceil(jF.frameSize / 4) : 0,
          vF = null;
        for (; HF + 4 <= FF.length && 1683496997 === pF.getUint32(HF);) {
          const jF = ij(FF.subarray(HF));
          if (!jF) break;
          vF ??= jF, HF += jF.frameSize
        }
        if (jF) return {
          frameSize: vF ? HF : jF.frameSize,
          sampleRate: jF.sampleRate,
          numberOfChannels: jF.numberOfChannels,
          sampleCount: jF.sampleCount,
          channelLayout: jF.channelLayout,
          pcmResolution: jF.pcmResolution,
          bitRate: jF.bitRate,
          core: jF,
          hasExtensions: null !== vF
        };
        if (!vF?.asset) return null;
        const {
          asset: WF
        } = vF;
        return {
          frameSize: HF,
          sampleRate: WF.sampleRate,
          numberOfChannels: WF.numberOfChannels,
          sampleCount: WF.sampleCount,
          channelLayout: WF.channelLayout,
          pcmResolution: WF.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      gj = FF => {
        if (FF.length < 18) return null;
        if (127 !== FF[0] || 254 !== FF[1] || 128 !== FF[2] || 1 !== FF[3]) return null;
        const jF = new CF.e(FF);
        if (jF.skipBits(32), jF.skipBits(1), 31 !== jF.readBits(5)) return null;
        const pF = jF.readBits(1),
          HF = jF.readBits(7) + 1;
        if (HF % 8 !== 0) return null;
        const oF = jF.readBits(14) + 1;
        if (oF < 96) return null;
        const vF = jF.readBits(6);
        if (vF >= Wj.length) return null;
        const WF = Hj[jF.readBits(4)];
        if (0 === WF) return null;
        const tF = oj[jF.readBits(5)];
        if (0 !== jF.readBits(1)) return null;
        jF.skipBits(4), jF.skipBits(5);
        const KF = jF.readBits(2);
        if (3 === KF) return null;
        jF.skipBits(1), pF && jF.skipBits(16), jF.skipBits(7);
        const zF = vj[jF.readBits(3)];
        if (0 === zF) return null;
        const qF = 0 !== KF;
        return {
          frameSize: oF,
          sampleRate: WF,
          numberOfChannels: Wj[vF] + (qF ? 1 : 0),
          sampleCount: 32 * HF,
          channelLayout: tj[vF] | (qF ? 8 : 0),
          amode: vF,
          lfePresent: qF,
          bitRate: tF,
          pcmResolution: zF
        }
      },
      ij = FF => {
        if (FF.length < 10) return null;
        if (100 !== FF[0] || 88 !== FF[1] || 32 !== FF[2] || 37 !== FF[3]) return null;
        const jF = new CF.e(FF);
        jF.skipBits(32), jF.skipBits(8);
        const pF = jF.readBits(2),
          HF = jF.readBits(1),
          vF = 8 + 4 * HF,
          WF = 16 + 4 * HF;
        jF.skipBits(vF);
        const tF = jF.readBits(WF) + 1,
          KF = {
            frameSize: tF,
            asset: null
          };
        if (!jF.readBits(1)) return KF;
        const zF = Kj[jF.readBits(2)],
          qF = 512 * (jF.readBits(3) + 1);
        jF.readBits(1) && jF.skipBits(36);
        const gF = jF.readBits(3) + 1,
          iF = jF.readBits(3) + 1,
          lF = [];
        for (let oF = 0; oF < gF; oF++) lF.push(jF.readBits(pF + 1));
        for (const CF of lF) jF.skipBits(8 * (0, oF.Dc)(CF));
        if (jF.readBits(1)) {
          jF.skipBits(2);
          const FF = jF.readBits(2) + 1 << 2,
            pF = jF.readBits(2) + 1;
          jF.skipBits(pF * FF)
        }
        for (let oF = 0; oF < iF; oF++) jF.skipBits(WF);
        jF.skipBits(9), jF.skipBits(3), jF.readBits(1) && jF.skipBits(4), jF.readBits(1) && jF.skipBits(24), jF.readBits(1) && jF.skipBits(8 * (jF.readBits(10) + 1));
        const sF = jF.readBits(5) + 1,
          ZF = zj[jF.readBits(4)],
          yF = jF.readBits(8) + 1;
        let JF = 0;
        if (jF.readBits(1) && (yF > 2 && jF.skipBits(1), yF > 6 && jF.skipBits(1), jF.readBits(1))) {
          const FF = jF.readBits(2) + 1 << 2;
          JF = jF.readBits(FF)
        }
        return 0 === zF || jF.getBitsLeft() < 0 ? KF : {
          frameSize: tF,
          asset: {
            sampleRate: ZF,
            numberOfChannels: yF,
            sampleCount: Math.round(qF * ZF / zF),
            channelLayout: JF,
            pcmResolution: sF
          }
        }
      },
      lj = FF => {
        const jF = new Uint8Array(20),
          pF = (0, oF.ld)(jF);
        pF.setUint32(0, FF.sampleRate), pF.setUint32(4, FF.bitRate), pF.setUint32(8, FF.bitRate), jF[12] = FF.pcmResolution;
        const HF = FF.core && !FF.hasExtensions ? 1 : 0,
          vF = new CF.e(jF);
        return vF.seekToByte(13), vF.writeBits(2, Math.max(Cj.indexOf(FF.sampleCount), 0)), vF.writeBits(5, HF), vF.writeBits(1, FF.core?.lfePresent ? 1 : 0), vF.writeBits(6, FF.core?.amode ?? 0), vF.writeBits(14, FF.core ? FF.core.frameSize - 1 : 0), vF.writeBits(1, 0), vF.writeBits(3, 0), vF.writeBits(16, FF.channelLayout), vF.writeBits(1, 0), vF.writeBits(1, 0), vF.writeBits(1, 0), vF.writeBits(5, 0), jF
      }
  },
  42379: (FF, jF, pF) => {
    pF.d(jF, {
      C: () => bF,
      E: () => hF,
      I: () => DF,
      J: () => MF,
      N: () => IF,
      Q: () => mF,
      R: () => QF,
      S: () => dF,
      W: () => nF,
      Y: () => VF,
      b: () => KF,
      d: () => CF,
      e: () => tF,
      i: () => YF,
      k: () => WF,
      l: () => zF,
      o: () => vF,
      s: () => gF,
      w: () => OF,
      z: () => RF
    });
    var HF = pF(42385),
      oF = pF(42359);
    const vF = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      WF = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      tF = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      KF = [...tF, ...WF],
      zF = ["webvtt"],
      CF = [{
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
      qF = [{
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
      gF = [{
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
      iF = [{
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
      lF = ".01.01.01.01.00",
      sF = ".0.110.01.01.01.0",
      ZF = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      yF = ["dtsc", "dtsh", "dtsl", "dtse"],
      JF = [{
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
      RF = (FF, jF, pF, HF, vF) => {
        if ("avc" === FF) {
          const FF = 100,
            vF = Math.ceil(jF / 16) * Math.ceil(pF / 16),
            WF = CF.find((FF => vF <= FF.maxMacroblocks && HF <= FF.maxBitrate)) ?? (0, oF.nc)(CF),
            tF = WF ? WF.level : 0;
          return `avc1.${FF.toString(16).padStart(2,"0")}${"00"}${tF.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === FF) {
          const FF = "",
            vF = 1,
            WF = "6",
            tF = jF * pF,
            KF = qF.find((FF => tF <= FF.maxPictureSize && HF <= FF.maxBitrate)) ?? (0, oF.nc)(qF),
            zF = "B0";
          return `hev1.${FF}${vF}.${WF}.${KF.tier}${KF.level}.${zF}`
        }
        if ("vp8" === FF) return "vp8";
        if ("vp9" === FF) {
          const FF = jF * pF,
            vF = "08";
          return `vp09.${"00"}.${(gF.find((jF=>FF<=jF.maxPictureSize&&HF<=jF.maxBitrate))??(0,oF.nc)(gF)).level.toString().padStart(2,"0")}.${vF}`
        }
        if ("av1" === FF) {
          const FF = 0,
            vF = jF * pF,
            WF = iF.find((FF => vF <= FF.maxPictureSize && HF <= FF.maxBitrate)) ?? (0, oF.nc)(iF),
            tF = "08";
          return `av01.${FF}.${WF.level.toString().padStart(2,"0")}${WF.tier}.${tF}`
        }
        if ("prores" === FF) {
          const FF = 2073600,
            oF = Math.pow(jF * pF / FF, .95),
            WF = JF.filter((FF => FF.alpha === vF));
          let tF = WF[0].fourCc,
            KF = 1 / 0;
          for (const {
              fourCc: jF,
              bitrate: pF
            }
            of WF) {
            const FF = Math.abs(pF * oF - HF);
            FF < KF && (KF = FF, tF = jF)
          }
          return tF
        }
        throw (0, oF.J)(FF), new TypeError(`Unhandled codec '${String(FF)}'.`)
      },
      DF = FF => {
        const jF = FF.split(".");
        return [1, 1, Number(jF[1]), 2, 1, Number(jF[2]), 3, 1, Number(jF[3]), 4, 1, jF[4] ? Number(jF[4]) : 1]
      },
      hF = FF => {
        const jF = FF.split("."),
          pF = Number(jF[1]),
          HF = jF[2],
          oF = (pF << 5) + Number(HF.slice(0, -1)),
          vF = "H" === HF.slice(-1) ? 1 : 0,
          WF = Number(jF[3]);
        return [129, oF, (vF << 7) + ((8 === WF ? 0 : 1) << 6) + ((12 === WF ? 1 : 0) << 5) + ((jF[4] ? Number(jF[4]) : 0) << 4) + ((jF[5] ? Number(jF[5][0]) : 1) << 3) + ((jF[5] ? Number(jF[5][1]) : 1) << 2) + (jF[5] ? Number(jF[5][2]) : 0), 0]
      },
      bF = FF => {
        const {
          codec: jF,
          codecDescription: pF,
          colorSpace: vF,
          avcCodecInfo: WF,
          hevcCodecInfo: tF,
          vp9CodecInfo: KF,
          av1CodecInfo: zF,
          proresFormat: CF
        } = FF;
        if ("avc" === jF) {
          if ((0, oF.K)(null !== FF.avcType), WF) {
            const jF = new Uint8Array([WF.avcProfileIndication, WF.profileCompatibility, WF.avcLevelIndication]);
            return `avc${FF.avcType}.${(0,oF.T)(jF)}`
          }
          if (!pF || pF.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${FF.avcType}.${(0,oF.T)(pF.subarray(1,4))}`
        }
        if ("hevc" === jF) {
          let FF, jF, HF, vF, WF, KF;
          if (tF) FF = tF.generalProfileSpace, jF = tF.generalProfileIdc, HF = (0, oF.Lc)(tF.generalProfileCompatibilityFlags), vF = tF.generalTierFlag, WF = tF.generalLevelIdc, KF = [...tF.generalConstraintIndicatorFlags];
          else {
            if (!pF || pF.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const tF = (0, oF.ld)(pF),
              zF = tF.getUint8(1);
            FF = zF >> 6 & 3, jF = 31 & zF, HF = (0, oF.Lc)(tF.getUint32(2)), vF = zF >> 5 & 1, WF = tF.getUint8(12), KF = [];
            for (let FF = 0; FF < 6; FF++) KF.push(tF.getUint8(6 + FF))
          }
          let zF = "hev1.";
          for (zF += ["", "A", "B", "C"][FF] + jF, zF += ".", zF += HF.toString(16).toUpperCase(), zF += ".", zF += 0 === vF ? "L" : "H", zF += WF; KF.length > 0 && 0 === KF[KF.length - 1];) KF.pop();
          return KF.length > 0 && (zF += ".", zF += KF.map((FF => FF.toString(16).toUpperCase())).join(".")), zF
        }
        if ("vp8" === jF) return "vp8";
        if ("vp9" === jF) {
          if (!KF) {
            const jF = FF.width * FF.height;
            let pF = (0, oF.nc)(gF).level;
            for (const FF of gF)
              if (jF <= FF.maxPictureSize) {
                pF = FF.level;
                break
              } return `vp09.00.${pF.toString().padStart(2,"0")}.08`
          }
          let jF = `vp09.${KF.profile.toString().padStart(2,"0")}.${KF.level.toString().padStart(2,"0")}.${KF.bitDepth.toString().padStart(2,"0")}.${KF.chromaSubsampling.toString().padStart(2,"0")}`;
          return jF += `.${KF.colourPrimaries.toString().padStart(2,"0")}.${KF.transferCharacteristics.toString().padStart(2,"0")}.${KF.matrixCoefficients.toString().padStart(2,"0")}.${KF.videoFullRangeFlag.toString().padStart(2,"0")}`, jF.endsWith(lF) && (jF = jF.slice(0, -15)), jF
        }
        if ("av1" === jF) {
          if (!zF) {
            const jF = FF.width * FF.height;
            let pF = (0, oF.nc)(gF).level;
            for (const FF of gF)
              if (jF <= FF.maxPictureSize) {
                pF = FF.level;
                break
              } return `av01.0.${pF.toString().padStart(2,"0")}M.08`
          }
          const jF = zF.profile,
            pF = zF.level.toString().padStart(2, "0"),
            WF = zF.tier ? "H" : "M",
            tF = zF.bitDepth.toString().padStart(2, "0"),
            KF = zF.monochrome ? "1" : "0",
            CF = 100 * zF.chromaSubsamplingX + 10 * zF.chromaSubsamplingY + 1 * (zF.chromaSubsamplingX && zF.chromaSubsamplingY ? zF.chromaSamplePosition : 0);
          let qF, iF, lF, ZF;
          (0, HF.q)(zF) ? (qF = zF.colourPrimaries, iF = zF.transferCharacteristics, lF = zF.matrixCoefficients, ZF = zF.videoFullRangeFlag) : (qF = vF?.primaries ? oF.h[vF.primaries] : 1, iF = vF?.transfer ? oF.v[vF.transfer] : 1, lF = vF?.matrix ? oF.o[vF.matrix] : 1, ZF = vF?.fullRange ? 1 : 0);
          let yF = `av01.${jF}.${pF}${WF}.${tF}`;
          return yF += `.${KF}.${CF.toString().padStart(3,"0")}`, yF += `.${qF.toString().padStart(2,"0")}`, yF += `.${iF.toString().padStart(2,"0")}`, yF += `.${lF.toString().padStart(2,"0")}`, yF += `.${ZF}`, yF.endsWith(sF) && (yF = yF.slice(0, -17)), yF
        }
        if ("prores" === jF) return CF ?? "apch";
        throw null !== jF && (0, oF.J)(jF), new TypeError(`Unhandled codec '${jF}'.`)
      },
      OF = (FF, jF, pF) => {
        if ("aac" === FF) return jF >= 2 && pF <= 24e3 ? "mp4a.40.29" : pF <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === FF) return "mp3";
        if ("opus" === FF) return "opus";
        if ("vorbis" === FF) return "vorbis";
        if ("flac" === FF) return "flac";
        if ("ac3" === FF) return "ac-3";
        if ("eac3" === FF) return "ec-3";
        if ("dts" === FF) return "dtsc";
        if (WF.includes(FF)) return FF;
        throw new TypeError(`Unhandled codec '${FF}'.`)
      },
      YF = 48e3,
      XF = /^pcm-([usf])(\d+)(be)?$/,
      QF = FF => {
        if ((0, oF.K)(WF.includes(FF)), "ulaw" === FF) return {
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
        const jF = XF.exec(FF);
        let pF;
        (0, oF.K)(jF), pF = "u" === jF[1] ? "unsigned" : "s" === jF[1] ? "signed" : "float";
        return {
          dataType: pF,
          sampleSize: Number(jF[2]) / 8,
          littleEndian: "be" !== jF[3],
          silentValue: "pcm-u8" === FF ? 128 : 0
        }
      },
      mF = FF => FF.startsWith("avc1") || FF.startsWith("avc3") ? "avc" : FF.startsWith("hev1") || FF.startsWith("hvc1") ? "hevc" : "vp8" === FF ? "vp8" : FF.startsWith("vp09") ? "vp9" : FF.startsWith("av01") ? "av1" : ZF.includes(FF) ? "prores" : "mp3" === FF || "mp4a.69" === FF || "mp4a.6B" === FF || "mp4a.6b" === FF || "mp4a.40.34" === FF ? "mp3" : FF.startsWith("mp4a.40.") || "mp4a.67" === FF ? "aac" : "opus" === FF || "Opus" === FF ? "opus" : "vorbis" === FF ? "vorbis" : "flac" === FF ? "flac" : "ac-3" === FF || "ac3" === FF ? "ac3" : "ec-3" === FF || "eac3" === FF ? "eac3" : yF.includes(FF) ? "dts" : "ulaw" === FF ? "ulaw" : "alaw" === FF ? "alaw" : XF.test(FF) ? FF : "webvtt" === FF ? "webvtt" : null,
      IF = FF => "avc" === FF ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === FF ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      MF = FF => "aac" === FF ? {
        aac: {
          format: "aac"
        }
      } : "opus" === FF ? {
        opus: {
          format: "opus"
        }
      } : {},
      TF = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...ZF],
      LF = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      xF = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      fF = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      aF = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      VF = (FF, jF) => {
        if (!FF) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof FF) throw new TypeError("Video chunk metadata must be an object.");
        if (!FF.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof FF.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof FF.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!TF.some((jF => FF.decoderConfig.codec.startsWith(jF)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(FF.decoderConfig.codedWidth) || FF.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(FF.decoderConfig.codedHeight) || FF.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== FF.decoderConfig.displayAspectWidth && (!Number.isInteger(FF.decoderConfig.displayAspectWidth) || FF.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== FF.decoderConfig.displayAspectHeight && (!Number.isInteger(FF.decoderConfig.displayAspectHeight) || FF.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== FF.decoderConfig.displayAspectWidth !== (void 0 !== FF.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== FF.decoderConfig.description && !(0, oF.Cb)(FF.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== FF.decoderConfig.colorSpace) {
          const {
            colorSpace: jF
          } = FF.decoderConfig;
          if ("object" !== typeof jF) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const pF = Object.keys(oF.h);
          if (null != jF.primaries && !pF.includes(jF.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${pF.join(", ")}.`);
          const HF = Object.keys(oF.v);
          if (null != jF.transfer && !HF.includes(jF.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${HF.join(", ")}.`);
          const vF = Object.keys(oF.o);
          if (null != jF.matrix && !vF.includes(jF.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${vF.join(", ")}.`);
          if (null != jF.fullRange && "boolean" !== typeof jF.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (FF.decoderConfig.codec.startsWith("avc1") || FF.decoderConfig.codec.startsWith("avc3")) {
          if (!LF.test(FF.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (FF.decoderConfig.codec.startsWith("hev1") || FF.decoderConfig.codec.startsWith("hvc1")) {
          if (!xF.test(FF.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (FF.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== FF.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (FF.decoderConfig.codec.startsWith("vp09")) {
          if (!fF.test(FF.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (FF.decoderConfig.codec.startsWith("av01")) {
          if (!aF.test(FF.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (ZF.some((jF => FF.decoderConfig.codec.startsWith(jF))) && !ZF.some((jF => FF.decoderConfig.codec === jF))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${ZF.join(", ")}.`);
        if (null !== jF && mF(FF.decoderConfig.codec) !== jF) throw new TypeError(`Video chunk metadata decoder configuration codec string '${FF.decoderConfig.codec}' does not fit to the track codec '${jF}'.`)
      },
      EF = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      dF = (FF, jF) => {
        if (!FF) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof FF) throw new TypeError("Audio chunk metadata must be an object.");
        if (!FF.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof FF.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof FF.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!EF.some((jF => FF.decoderConfig.codec.startsWith(jF)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(FF.decoderConfig.sampleRate) || FF.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(FF.decoderConfig.numberOfChannels) || FF.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== FF.decoderConfig.description && !(0, oF.Cb)(FF.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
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
          const jF = 42;
          if (!FF.decoderConfig.description || FF.decoderConfig.description.byteLength < jF) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (FF.decoderConfig.codec.startsWith("ac-3") || FF.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== FF.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (FF.decoderConfig.codec.startsWith("ec-3") || FF.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== FF.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (FF.decoderConfig.codec.startsWith("dts")) {
          if (!yF.includes(FF.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${yF.join(", ")}.`)
        } else if ((FF.decoderConfig.codec.startsWith("pcm") || FF.decoderConfig.codec.startsWith("ulaw") || FF.decoderConfig.codec.startsWith("alaw")) && !WF.includes(FF.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${WF.join(", ")}).`);
        if (null !== jF && mF(FF.decoderConfig.codec) !== jF) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${FF.decoderConfig.codec}' does not fit to the track codec '${jF}'.`)
      },
      nF = FF => {
        if (!FF) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof FF) throw new TypeError("Subtitle metadata must be an object.");
        if (!FF.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof FF.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof FF.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42431: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => gF,
      f: () => qF,
      i: () => yF,
      k: () => KF,
      n: () => JF,
      o: () => zF,
      q: () => WF
    });
    var HF = pF(42379),
      oF = pF(42359),
      vF = pF(42435);
    new Map, new Map;
    const WF = FF => {
        if (!FF || "object" !== typeof FF) throw new TypeError("Encoding config must be an object.");
        if (!HF.o.includes(FF.codec)) throw new TypeError(`Invalid video codec '${FF.codec}'. Must be one of: ${HF.o.join(", ")}.`);
        const jF = FF.bitrate;
        if (void 0 === FF.quality && void 0 === jF) throw new TypeError("config.quality must be provided.");
        if (void 0 !== FF.quality && void 0 !== jF) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== FF.quality && !(FF.quality instanceof gF)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== jF && !(jF instanceof gF) && (!Number.isInteger(jF) || jF <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
          if (void 0 !== FF.transform.crop && (0, vF.p)(FF.transform.crop, "config.transform."), void 0 !== FF.transform.process && "function" !== typeof FF.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== FF.transform.frameRate && (!Number.isFinite(FF.transform.frameRate) || FF.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== FF.transform.force && "boolean" !== typeof FF.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== FF.onEncodedPacket && "function" !== typeof FF.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== FF.onEncoderConfig && "function" !== typeof FF.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== FF.onEncodedSample && "function" !== typeof FF.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        tF(FF.codec, FF)
      },
      tF = (FF, jF) => {
        if (!jF || "object" !== typeof jF) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== jF.alpha && !["discard", "keep"].includes(jF.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const pF = jF.bitrateMode;
        if (void 0 !== pF && !["constant", "variable"].includes(pF)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== jF.latencyMode && !["quality", "realtime"].includes(jF.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== jF.fullCodecString && "string" !== typeof jF.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== jF.fullCodecString && (0, HF.Q)(jF.fullCodecString) !== FF) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${FF}).`);
        if (void 0 !== jF.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(jF.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== jF.scalabilityMode && "string" !== typeof jF.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== jF.contentHint && "string" !== typeof jF.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      KF = FF => {
        const jF = FF.bitrateMode,
          pF = FF.quality._toVideoRateControl(FF.codec, FF.width, FF.height, jF),
          vF = (jF, pF, oF) => ({
            codec: FF.fullCodecString ?? (0, HF.z)(FF.codec, FF.width, FF.height, oF, "keep" === FF.alpha),
            width: FF.width,
            height: FF.height,
            displayWidth: FF.squarePixelWidth,
            displayHeight: FF.squarePixelHeight,
            bitrate: jF,
            bitrateMode: pF,
            alpha: FF.alpha ?? "discard",
            framerate: FF.framerate,
            latencyMode: FF.latencyMode,
            hardwareAcceleration: FF.hardwareAcceleration,
            scalabilityMode: FF.scalabilityMode,
            contentHint: FF.contentHint,
            ...(0, HF.N)(FF.codec)
          }),
          WF = [];
        return null !== pF.quantizer && WF.push({
          config: vF(void 0, "quantizer", pF.bitrate),
          quantizer: pF.quantizer
        }), "quantizer" !== pF.bitrateMode && WF.push({
          config: vF(pF.bitrate, pF.bitrateMode, pF.bitrate),
          quantizer: null
        }), (0, oF.K)(WF.length > 0), WF
      },
      zF = FF => {
        if (!FF || "object" !== typeof FF) throw new TypeError("Encoding config must be an object.");
        if (!HF.b.includes(FF.codec)) throw new TypeError(`Invalid audio codec '${FF.codec}'. Must be one of: ${HF.b.join(", ")}.`);
        const jF = FF.bitrate;
        if (void 0 === FF.quality && void 0 === jF && !HF.k.includes(FF.codec) && "flac" !== FF.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== FF.quality && void 0 !== jF) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== FF.quality && !(FF.quality instanceof gF)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== jF && !(jF instanceof gF) && (!Number.isInteger(jF) || jF <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
        CF(FF.codec, FF)
      },
      CF = (FF, jF) => {
        if (!jF || "object" !== typeof jF) throw new TypeError("Encoding options must be an object.");
        const pF = jF.bitrateMode;
        if (void 0 !== pF && !["constant", "variable"].includes(pF)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== jF.fullCodecString && "string" !== typeof jF.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== jF.fullCodecString && (0, HF.Q)(jF.fullCodecString) !== FF) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${FF}).`)
      },
      qF = FF => {
        const jF = FF.bitrateMode;
        return {
          codec: FF.fullCodecString ?? (0, HF.w)(FF.codec, FF.numberOfChannels, FF.sampleRate),
          numberOfChannels: FF.numberOfChannels,
          sampleRate: FF.sampleRate,
          bitrate: FF.quality?._toAudioBitrate(FF.codec),
          bitrateMode: FF.quality?._bitrateMode ?? jF,
          ...(0, HF.J)(FF.codec)
        }
      };
    class gF {
      constructor(FF) {
        if ("number" !== typeof FF && "string" !== typeof FF || (FF = {
            quality: FF
          }), !FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (void 0 !== FF.bitrateMode && !["constant", "variable"].includes(FF.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in FF) {
          if ("string" === typeof FF.quality ? !(FF.quality in iF) : "number" !== typeof FF.quality || Number.isNaN(FF.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== FF.preferBitrate && "boolean" !== typeof FF.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in FF || "quantizer" in FF) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof FF.quality ? iF[FF.quality] : FF.quality, this._preferBitrate = FF.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== FF.bitrate && (!Number.isInteger(FF.bitrate) || FF.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== FF.quantizer && (!Number.isInteger(FF.quantizer) || FF.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === FF.bitrate && void 0 === FF.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in FF) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = FF.bitrate, this._quantizer = FF.quantizer
        }
        this._bitrateMode = FF.bitrateMode
      }
      _toVideoRateControl(FF, jF, pF, HF) {
        const vF = lF[FF];
        let WF, tF = null,
          KF = this._bitrateMode ?? HF ?? "variable";
        if (void 0 !== this._quantizer) {
          if (vF)
            if (this._quantizer < vF.min || this._quantizer > vF.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${FF}'; must be between ${vF.min} and ${vF.max}.`)
            } else tF = this._quantizer, void 0 === this._bitrate && (KF = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${FF}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && vF && !this._preferBitrate && ((0, oF.K)(void 0 !== this._quality), tF = (0, oF.Z)(Math.round((0, oF.rc)(vF.worst, vF.best, this._quality)), vF.min, vF.max));
        if (void 0 !== this._bitrate) WF = this._bitrate;
        else {
          let HF = this._quality;
          void 0 === HF && ((0, oF.K)(null !== tF && vF), HF = (0, oF.Z)((tF - vF.worst) / (vF.best - vF.worst), 0, 1)), WF = ZF(FF, jF, pF, sF(HF))
        }
        return {
          quantizer: tF,
          bitrate: WF,
          bitrateMode: KF
        }
      }
      _toVideoBitrate(FF, jF, pF) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, oF.K)(void 0 !== this._quality), ZF(FF, jF, pF, sF(this._quality)))
      }
      _toAudioBitrate(FF) {
        if (HF.k.includes(FF) || "flac" === FF) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const jF = sF(this._quality),
          pF = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [FF];
        if (!pF) throw new Error(`Unhandled codec: ${FF}`);
        let oF = pF * jF;
        if ("aac" === FF) {
          oF = [96e3, 128e3, 16e4, 192e3].reduce(((FF, jF) => Math.abs(jF - oF) < Math.abs(FF - oF) ? jF : FF))
        } else if ("opus" === FF || "vorbis" === FF) oF = Math.max(6e3, oF);
        else if ("mp3" === FF) {
          oF = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((FF, jF) => Math.abs(jF - oF) < Math.abs(FF - oF) ? jF : FF))
        }
        return 1e3 * Math.round(oF / 1e3)
      }
    }
    const iF = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      lF = {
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
      sF = FF => .3 * Math.exp(2.5538 * FF),
      ZF = (FF, jF, pF, HF) => {
        const oF = jF * pF,
          vF = 3e6,
          WF = vF * Math.pow(oF / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [FF] * HF;
        return 1e3 * Math.ceil(WF / 1e3)
      },
      yF = (FF, jF) => "avc" === FF ? {
        avc: {
          quantizer: jF
        }
      } : "hevc" === FF ? {
        hevc: {
          quantizer: jF
        }
      } : "vp9" === FF ? {
        vp9: {
          quantizer: jF
        }
      } : "av1" === FF ? {
        av1: {
          quantizer: jF
        }
      } : void(0, oF.K)(!1),
      JF = (FF, jF) => void 0 !== FF ? FF : void 0 !== jF ? jF instanceof gF ? jF : new gF({
        bitrate: jF
      }) : void 0
  },
  42390: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF, oF = pF(42359);
    ! function(FF) {
      FF[FF.Silent = 0] = "Silent", FF[FF.Errors = 1] = "Errors", FF[FF.Warnings = 2] = "Warnings", FF[FF.Info = 3] = "Info"
    }(HF || (HF = {}));
    class vF {
      constructor() {}
      static get level() {
        return vF._level
      }
      static set level(FF) {
        if (FF !== HF.Silent && FF !== HF.Errors && FF !== HF.Warnings && FF !== HF.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        vF._level = FF
      }
      static get _emitter() {
        return vF._emitterInstance ??= new oF.l
      }
      static on(FF, jF, pF) {
        return vF._emitter.on(FF, jF, pF)
      }
      static _error() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        vF._emitter._emit("error", jF), vF._level >= HF.Errors && console.error(...jF)
      }
      static _warn() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        vF._emitter._emit("warn", jF), vF._level >= HF.Warnings && console.warn(...jF)
      }
      static _info() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        vF._emitter._emit("info", jF), vF._level >= HF.Info && console.info(...jF)
      }
    }
    vF._level = HF.Info, vF._emitterInstance = null
  },
  42444: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => zF,
      f: () => CF,
      j: () => KF,
      k: () => qF,
      l: () => WF
    });
    pF(42370);
    var HF = pF(42379);
    pF(42359), pF(42405);
    var oF = pF(42428);
    pF(42435), pF(42431);
    pF(42385), pF(42390), "function" === typeof SuppressedError && SuppressedError;
    class vF {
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
    class WF extends vF {
      constructor(FF) {
        if (super(), !HF.o.includes(FF)) throw new TypeError(`Invalid video codec '${FF}'. Must be one of: ${HF.o.join(", ")}.`);
        this._codec = FF
      }
    }
    const tF = (FF, jF) => {
      if (FF.metadata.hasOnlyKeyPackets && "key" !== jF.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class KF extends WF {
      constructor(FF) {
        super(FF)
      }
      add(FF, jF) {
        if (!(FF instanceof oF.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (FF.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== jF && (!jF || "object" !== typeof jF)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), tF(this._connectedTrack, FF), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, FF, jF)
      }
    }
    class zF extends vF {
      constructor(FF) {
        if (super(), !HF.b.includes(FF)) throw new TypeError(`Invalid audio codec '${FF}'. Must be one of: ${HF.b.join(", ")}.`);
        this._codec = FF
      }
    }
    class CF extends zF {
      constructor(FF) {
        super(FF)
      }
      add(FF, jF) {
        if (!(FF instanceof oF.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (FF.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== jF && (!jF || "object" !== typeof jF)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, FF, jF)
      }
    }
    class qF extends vF {
      constructor(FF) {
        if (super(), !HF.l.includes(FF)) throw new TypeError(`Invalid subtitle codec '${FF}'. Must be one of: ${HF.l.join(", ")}.`);
        this._codec = FF
      }
    }
  },
  42362: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      c: () => KF,
      d: () => oF,
      f: () => tF,
      i: () => WF,
      l: () => zF
    });
    var HF = pF(42359);
    class oF {
      constructor(FF, jF) {
        if (this.data = FF, this.mimeType = jF, !(FF instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof jF) throw new TypeError("mimeType must be a string.")
      }
    }
    class vF {
      constructor(FF, jF, pF, HF) {
        if (this.data = FF, this.mimeType = jF, this.name = pF, this.description = HF, !(FF instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== jF && "string" !== typeof jF) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== pF && "string" !== typeof pF) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== HF && "string" !== typeof HF) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const WF = FF => {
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
          for (const jF of FF.images) {
            if (!jF || "object" !== typeof jF) throw new TypeError("Each image in tags.images must be an object.");
            if (!(jF.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof jF.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(jF.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== FF.comment && "string" !== typeof FF.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== FF.raw) {
          if (!FF.raw || "object" !== typeof FF.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const jF of Object.values(FF.raw))
            if (null !== jF && "string" !== typeof jF && (!Array.isArray(jF) || !jF.every((FF => "string" === typeof FF))) && !(jF instanceof Uint8Array) && !(jF instanceof oF) && !(jF instanceof vF) && !(0, HF._b)(jF)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      tF = FF => void 0 === FF.title && void 0 === FF.description && void 0 === FF.artist && void 0 === FF.album && void 0 === FF.albumArtist && void 0 === FF.trackNumber && void 0 === FF.tracksTotal && void 0 === FF.discNumber && void 0 === FF.discsTotal && void 0 === FF.genre && void 0 === FF.beatsPerMinute && void 0 === FF.date && void 0 === FF.lyrics && (!FF.images || 0 === FF.images.length) && void 0 === FF.comment && (void 0 === FF.raw || 0 === Object.keys(FF.raw).length),
      KF = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      zF = FF => {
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
  42359: (FF, jF, pF) => {
    function HF(FF) {
      if (!FF) throw new Error("Assertion failed.")
    }
    pF.d(jF, {
      $b: () => Zj,
      Bd: () => hF,
      Cb: () => fF,
      Cc: () => bj,
      D: () => rF,
      Dc: () => jj,
      Eb: () => gj,
      F: () => Qj,
      Fb: () => lj,
      H: () => Xj,
      Hb: () => Cj,
      Hc: () => nF,
      J: () => AF,
      Jc: () => RF,
      K: () => HF,
      Kb: () => Hj,
      Kc: () => DF,
      Lc: () => EF,
      Mc: () => qF,
      N: () => dF,
      Ob: () => IF,
      Pc: () => PF,
      R: () => Dj,
      Rc: () => kF,
      Sb: () => JF,
      T: () => VF,
      V: () => KF,
      Vc: () => iF,
      Wb: () => Oj,
      Wc: () => Ej,
      Z: () => wF,
      Zc: () => GF,
      _: () => dj,
      _b: () => Uj,
      ad: () => SF,
      bd: () => eF,
      cb: () => yj,
      d: () => aF,
      dc: () => yF,
      fb: () => xF,
      fd: () => mj,
      gb: () => sF,
      gd: () => QF,
      h: () => MF,
      hc: () => Kj,
      hd: () => mF,
      j: () => Wj,
      jc: () => Yj,
      kb: () => vj,
      kd: () => Bj,
      l: () => Aj,
      ld: () => OF,
      mc: () => Jj,
      n: () => tF,
      nc: () => ZF,
      o: () => LF,
      ob: () => zF,
      pb: () => BF,
      pd: () => bF,
      q: () => vF,
      rb: () => NF,
      rc: () => cF,
      sd: () => hj,
      tc: () => ij,
      u: () => oj,
      ub: () => UF,
      v: () => TF,
      vd: () => Ij,
      wb: () => Fj,
      wc: () => uF,
      yc: () => lF,
      yd: () => nj,
      z: () => XF,
      zb: () => Rj,
      zc: () => WF
    });
    const oF = Math.PI / 180,
      vF = 180 / Math.PI,
      WF = FF => {
        const jF = (FF % 360 + 360) % 360;
        if (0 === jF || 90 === jF || 180 === jF || 270 === jF) return jF;
        throw new Error(`Invalid rotation ${FF}.`)
      },
      tF = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      KF = (FF, jF, pF) => {
        const [HF, oF, , vF, WF] = FF, tF = Math.abs(HF) * jF + Math.abs(vF) * pF, KF = Math.abs(oF) * jF + Math.abs(WF) * pF;
        return lF(lF(gF(-jF / 2, -pF / 2), FF), gF(tF / 2, KF / 2))
      },
      zF = FF => {
        const [jF, pF] = FF, HF = Math.atan2(pF, CF(FF) ? -jF : jF);
        return WF(kF(HF * vF, 90))
      },
      CF = FF => {
        const [jF, pF, , HF, oF] = FF;
        return jF * oF - pF * HF < 0
      },
      qF = FF => {
        const jF = FF * oF,
          pF = Math.round(Math.cos(jF)),
          HF = Math.round(Math.sin(jF));
        return [pF, HF, 0, -HF, pF, 0, 0, 0, 1]
      },
      gF = (FF, jF) => [1, 0, 0, 0, 1, 0, FF, jF, 1],
      iF = (FF, jF) => [FF, 0, 0, 0, jF, 0, 0, 0, 1],
      lF = (FF, jF) => {
        const pF = new Array(9);
        for (let HF = 0; HF < 3; HF++)
          for (let oF = 0; oF < 3; oF++) pF[3 * HF + oF] = FF[3 * HF] * jF[oF] + FF[3 * HF + 1] * jF[3 + oF] + FF[3 * HF + 2] * jF[6 + oF];
        return pF
      },
      sF = (FF, jF, pF, HF) => ({
        rotation: WF(FF + (jF ? -pF : pF)),
        flip: jF !== HF
      }),
      ZF = FF => FF && FF[FF.length - 1],
      yF = FF => FF >= 0 && FF < 2 ** 32,
      JF = FF => FF >= -(2 ** 31) && FF < 2 ** 31,
      RF = FF => {
        let jF = 0;
        for (; 0 === FF.readBits(1) && jF < 32;) jF++;
        if (jF >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << jF) - 1 + FF.readBits(jF)
      },
      DF = FF => {
        const jF = RF(FF);
        return 0 === (1 & jF) ? -(jF >> 1) : jF + 1 >> 1
      },
      hF = (FF, jF, pF, HF) => {
        for (let oF = jF; oF < pF; oF++) {
          const jF = Math.floor(oF / 8);
          let vF = FF[jF];
          const WF = 7 - (7 & oF);
          vF &= ~(1 << WF), vF |= (HF & 1 << pF - oF - 1) >> pF - oF - 1 << WF, FF[jF] = vF
        }
      },
      bF = FF => FF.constructor === Uint8Array ? FF : ArrayBuffer.isView(FF) ? new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength) : new Uint8Array(FF),
      OF = FF => FF.constructor === DataView ? FF : ArrayBuffer.isView(FF) ? new DataView(FF.buffer, FF.byteOffset, FF.byteLength) : new DataView(FF),
      YF = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const jF = new Uint8Array(3 * FF.length);
          let pF = 0;
          for (let HF = 0; HF < FF.length; HF++) {
            let oF = FF.charCodeAt(HF);
            if (oF < 128) jF[pF++] = oF;
            else if (oF < 2048) jF[pF++] = 192 | oF >> 6, jF[pF++] = 128 | 63 & oF;
            else if (oF < 55296 || oF > 57343) jF[pF++] = 224 | oF >> 12, jF[pF++] = 128 | oF >> 6 & 63, jF[pF++] = 128 | 63 & oF;
            else {
              const vF = HF + 1 < FF.length ? FF.charCodeAt(HF + 1) : 0;
              oF < 56320 && vF >= 56320 && vF <= 57343 ? (oF = 65536 + (oF - 55296 << 10) + (vF - 56320), HF++, jF[pF++] = 240 | oF >> 18, jF[pF++] = 128 | oF >> 12 & 63, jF[pF++] = 128 | oF >> 6 & 63, jF[pF++] = 128 | 63 & oF) : (jF[pF++] = 239, jF[pF++] = 191, jF[pF++] = 189)
            }
          }
          return jF.slice(0, pF)
        }
      },
      XF = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const jF = FF.trim().toLowerCase();
          if ("utf-8" === jF || "utf8" === jF || "unicode-1-1-utf-8" === jF) this.encoding = "utf-8";
          else if ("utf-16le" === jF || "utf-16" === jF) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== jF) throw new RangeError(`The encoding label provided ('${FF}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(FF) {
          const jF = FF ? bF(FF) : new Uint8Array(0),
            pF = [];
          if ("utf-8" === this.encoding) {
            let FF = jF.length >= 3 && 239 === jF[0] && 187 === jF[1] && 191 === jF[2] ? 3 : 0;
            for (; FF < jF.length;) {
              const HF = jF[FF];
              if (HF < 128) {
                pF.push(HF), FF++;
                continue
              }
              let oF, vF;
              if (HF >= 194 && HF < 224) oF = 1, vF = 31 & HF;
              else if (HF >= 224 && HF < 240) oF = 2, vF = 15 & HF;
              else {
                if (!(HF >= 240 && HF < 245)) {
                  pF.push(65533), FF++;
                  continue
                }
                oF = 3, vF = 7 & HF
              }
              let WF = 224 === HF ? 160 : 240 === HF ? 144 : 128,
                tF = 237 === HF ? 159 : 244 === HF ? 143 : 191,
                KF = 1;
              for (; KF <= oF; KF++) {
                const pF = FF + KF < jF.length ? jF[FF + KF] : 0;
                if (pF < WF || pF > tF) break;
                vF = vF << 6 | 63 & pF, WF = 128, tF = 191
              }
              FF += KF, KF <= oF ? pF.push(65533) : vF >= 65536 ? (vF -= 65536, pF.push(55296 | vF >> 10, 56320 | 1023 & vF)) : pF.push(vF)
            }
          } else {
            const FF = "utf-16le" === this.encoding,
              HF = FF ? 255 : 254,
              oF = FF ? 254 : 255;
            let vF = jF.length >= 2 && jF[0] === HF && jF[1] === oF ? 2 : 0;
            for (; vF + 1 < jF.length;) {
              const HF = FF ? jF[vF] | jF[vF + 1] << 8 : jF[vF] << 8 | jF[vF + 1];
              if (vF += 2, HF >= 55296 && HF <= 56319) {
                const oF = vF + 1 < jF.length ? FF ? jF[vF] | jF[vF + 1] << 8 : jF[vF] << 8 | jF[vF + 1] : -1;
                oF >= 56320 && oF <= 57343 ? (pF.push(HF, oF), vF += 2) : pF.push(65533)
              } else HF >= 56320 && HF <= 57343 ? pF.push(65533) : pF.push(HF)
            }
            vF < jF.length && pF.push(65533)
          }
          let HF = "";
          for (let oF = 0; oF < pF.length; oF += 8192) HF += String.fromCharCode(...pF.slice(oF, oF + 8192));
          return HF
        }
      },
      QF = new XF,
      mF = new YF,
      IF = FF => {
        for (let jF = 0; jF < FF.length; jF++) {
          if (FF.charCodeAt(jF) > 255) return !1
        }
        return !0
      },
      MF = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      TF = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      LF = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      xF = FF => !FF || null == FF.primaries && null == FF.transfer && null == FF.matrix && null == FF.fullRange,
      fF = FF => FF instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && FF instanceof SharedArrayBuffer || ArrayBuffer.isView(FF);
    class aF {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let FF;
        const jF = new Promise((jF => {
            let pF = !1;
            FF = () => {
              pF || (jF(), this.pending--, pF = !0)
            }
          })),
          pF = this.currentPromise;
        return this.currentPromise = jF, this.pending++, await pF, FF
      }
    }
    const VF = FF => [...FF].map((FF => FF.toString(16).padStart(2, "0"))).join(""),
      EF = FF => (FF = (FF = (FF = (FF = (FF = FF >> 1 & 1431655765 | (1431655765 & FF) << 1) >> 2 & 858993459 | (858993459 & FF) << 2) >> 4 & 252645135 | (252645135 & FF) << 4) >> 8 & 16711935 | (16711935 & FF) << 8) >> 16 & 65535 | (65535 & FF) << 16) >>> 0,
      dF = (FF, jF, pF) => {
        let HF = 0,
          oF = FF.length - 1,
          vF = -1;
        for (; HF <= oF;) {
          const WF = HF + (oF - HF + 1) / 2 | 0;
          pF(FF[WF]) <= jF ? (vF = WF, HF = WF + 1) : oF = WF - 1
        }
        return vF
      },
      nF = () => {
        let FF, jF;
        return {
          promise: new Promise(((pF, HF) => {
            FF = pF, jF = HF
          })),
          resolve: FF,
          reject: jF
        }
      },
      BF = (FF, jF) => {
        for (let pF = FF.length - 1; pF >= 0; pF--)
          if (jF(FF[pF])) return pF;
        return -1
      },
      AF = FF => {
        throw new Error(`Unexpected value: ${FF}`)
      },
      UF = (FF, jF, pF) => {
        const HF = FF.getUint8(jF),
          oF = FF.getUint8(jF + 1),
          vF = FF.getUint8(jF + 2);
        return pF ? HF | oF << 8 | vF << 16 : HF << 16 | oF << 8 | vF
      },
      eF = (FF, jF, pF, HF) => {
        pF >>>= 0, pF &= 16777215, HF ? (FF.setUint8(jF, 255 & pF), FF.setUint8(jF + 1, pF >>> 8 & 255), FF.setUint8(jF + 2, pF >>> 16 & 255)) : (FF.setUint8(jF, pF >>> 16 & 255), FF.setUint8(jF + 1, pF >>> 8 & 255), FF.setUint8(jF + 2, 255 & pF))
      },
      GF = (FF, jF, pF, HF) => {
        (pF = wF(pF, -8388608, 8388607)) < 0 && (pF = pF + 16777216 & 16777215), eF(FF, jF, pF, HF)
      },
      SF = (FF, jF, pF, HF) => {
        HF ? (FF.setUint32(jF + 0, pF, !0), FF.setInt32(jF + 4, Math.floor(pF / 2 ** 32), !0)) : (FF.setInt32(jF + 0, Math.floor(pF / 2 ** 32), !0), FF.setUint32(jF + 4, pF, !0))
      },
      wF = (FF, jF, pF) => Math.max(jF, Math.min(pF, FF)),
      cF = (FF, jF, pF) => FF + (jF - FF) * pF,
      uF = (FF, jF) => FF - Math.floor(FF / jF) * jF,
      rF = "und",
      kF = (FF, jF) => Math.round(FF / jF) * jF,
      PF = (FF, jF) => Math.round(FF * jF) / jF,
      NF = (FF, jF) => Math.floor(FF * jF) / jF,
      Fj = FF => {
        let jF = 0;
        for (; FF;) jF++, FF >>= 1;
        return jF
      },
      jj = FF => {
        let jF = 0;
        for (; 0 !== FF;) FF &= FF - 1, jF++;
        return jF
      },
      pj = /^[a-z]{3}$/,
      Hj = FF => pj.test(FF),
      oj = 1e6 * (1 + Number.EPSILON),
      vj = (FF, jF) => {
        const pF = FF < 0 ? -1 : 1;
        let HF = 0,
          oF = 1,
          vF = 1,
          WF = 0,
          tF = FF = Math.abs(FF);
        for (;;) {
          const FF = Math.floor(tF),
            KF = FF * vF + HF,
            zF = FF * WF + oF;
          if (zF > jF) return {
            num: pF * vF,
            den: WF
          };
          if (HF = vF, oF = WF, vF = KF, WF = zF, tF = 1 / (tF - FF), !isFinite(tF)) break
        }
        return {
          num: pF * vF,
          den: WF
        }
      };
    class Wj {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(FF) {
        return this.currentPromise = this.currentPromise.then(FF)
      }
    }
    let tj = null;
    const Kj = () => null !== tj ? tj : tj = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let zj = null;
    const Cj = () => null !== zj ? zj : zj = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let qj = null;
    const gj = () => null !== qj ? qj : qj = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const ij = FF => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${FF} is not available in this environment.` : `${FF} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      lj = FF => FF instanceof DOMException && "QuotaExceededError" === FF.name && /reclaimed/i.test(FF.message),
      sj = (async () => {})().constructor,
      Zj = FF => FF instanceof sj || FF instanceof Promise || "function" === typeof FF?.then,
      yj = (FF, jF) => -1 !== FF ? FF : jF,
      Jj = function*(FF) {
        for (const jF in FF) {
          const pF = FF[jF];
          void 0 !== pF && (yield {
            key: jF,
            value: pF
          })
        }
      },
      Rj = FF => {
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
      Dj = FF => {
        let jF = "";
        for (let pF = 0; pF < FF.length; pF++) jF += String.fromCharCode(FF[pF]);
        return btoa(jF)
      },
      hj = (FF, jF) => {
        if (FF.length !== jF.length) return !1;
        for (let pF = 0; pF < FF.length; pF++)
          if (FF[pF] !== jF[pF]) return !1;
        return !0
      },
      bj = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      Oj = FF => "number" === typeof FF && !Number.isNaN(FF),
      Yj = (FF, jF) => {
        if (jF.includes("://")) return jF;
        if (FF.includes("://")) {
          const jF = FF.indexOf("?"); - 1 !== jF && (FF = FF.slice(0, jF))
        }
        let pF;
        if (jF.startsWith("/")) {
          const HF = FF.indexOf("://");
          if (-1 === HF) pF = jF;
          else {
            const oF = FF.indexOf("/", HF + 3);
            pF = -1 === oF ? FF + jF : FF.slice(0, oF) + jF
          }
        } else {
          const HF = FF.lastIndexOf("/");
          pF = -1 === HF ? jF : FF.slice(0, HF + 1) + jF
        }
        let HF = "";
        const oF = pF.indexOf("://");
        if (-1 !== oF) {
          const FF = pF.indexOf("/", oF + 3); - 1 !== FF && (HF = pF.slice(0, FF), pF = pF.slice(FF))
        }
        const vF = pF.split("/"),
          WF = [];
        for (const tF of vF) ".." === tF ? WF.pop() : "." !== tF && WF.push(tF);
        return HF + WF.join("/")
      },
      Xj = (FF, jF) => {
        let pF = -1,
          HF = 1 / 0;
        for (let oF = 0; oF < FF.length; oF++) {
          const vF = jF(FF[oF]);
          vF < HF && (HF = vF, pF = oF)
        }
        return pF
      },
      Qj = (FF, jF) => {
        let pF = -1,
          HF = -1 / 0;
        for (let oF = 0; oF < FF.length; oF++) {
          const vF = jF(FF[oF]);
          vF > HF && (HF = vF, pF = oF)
        }
        return pF
      },
      mj = FF => {
        HF(Number.isInteger(FF.num)), HF(Number.isInteger(FF.den)), HF(0 !== FF.den);
        let jF = Math.abs(FF.num),
          pF = Math.abs(FF.den);
        for (; 0 !== pF;) {
          const FF = jF % pF;
          jF = pF, pF = FF
        }
        const oF = jF || 1;
        return {
          num: FF.num / oF,
          den: FF.den / oF
        }
      },
      Ij = (FF, jF) => {
        if ("object" !== typeof FF || !FF) throw new TypeError(`${jF} must be an object.`);
        if (!Number.isInteger(FF.left) || FF.left < 0) throw new TypeError(`${jF}.left must be a non-negative integer.`);
        if (!Number.isInteger(FF.top) || FF.top < 0) throw new TypeError(`${jF}.top must be a non-negative integer.`);
        if (!Number.isInteger(FF.width) || FF.width < 0) throw new TypeError(`${jF}.width must be a non-negative integer.`);
        if (!Number.isInteger(FF.height) || FF.height < 0) throw new TypeError(`${jF}.height must be a non-negative integer.`)
      };
    let Mj, Tj = 1;
    const Lj = new Map,
      xj = new Map,
      fj = () => "undefined" === typeof window,
      aj = () => {
        const FF = new Map,
          jF = new Map;
        self.onmessage = pF => {
          const HF = pF.data;
          switch (HF.type) {
            case "set-timeout": {
              const jF = setTimeout((() => {
                FF.delete(HF.timerId), self.postMessage({
                  type: "fire",
                  timerId: HF.timerId
                })
              }), HF.delay);
              FF.set(HF.timerId, jF)
            }
            break;
            case "set-interval": {
              const FF = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: HF.timerId
                })
              }), HF.delay);
              jF.set(HF.timerId, FF)
            }
            break;
            case "clear-timeout": {
              const jF = FF.get(HF.timerId);
              void 0 !== jF && (clearTimeout(jF), FF.delete(HF.timerId))
            }
            break;
            case "clear-interval": {
              const FF = jF.get(HF.timerId);
              void 0 !== FF && (clearInterval(FF), jF.delete(HF.timerId))
            }
          }
        }
      },
      Vj = () => {
        if (Mj) return Mj;
        const FF = `(${aj.toString()})();`,
          jF = URL.createObjectURL(new Blob([FF], {
            type: "text/javascript"
          }));
        return Mj = new Worker(jF), URL.revokeObjectURL(jF), Mj.onmessage = FF => {
          const jF = FF.data,
            pF = Lj.get(jF.timerId);
          if (pF) return Lj.delete(jF.timerId), void pF();
          const HF = xj.get(jF.timerId);
          HF && HF()
        }, Mj
      },
      Ej = (FF, jF) => {
        if (fj()) return {
          id: setInterval(FF, jF)
        };
        const pF = Tj++;
        return xj.set(pF, (() => {
          FF()
        })), Vj().postMessage({
          type: "set-interval",
          timerId: pF,
          delay: jF
        }), {
          id: pF
        }
      },
      dj = FF => {
        fj() ? clearInterval(FF.id) : (HF("number" === typeof FF.id), xj.delete(FF.id), Vj().postMessage({
          type: "clear-interval",
          timerId: FF.id
        }))
      },
      nj = FF => new Promise((jF => setTimeout(jF, FF))),
      Bj = FF => Array.isArray(FF) ? FF : [FF];
    class Aj {
      constructor() {
        this._listeners = new Map
      }
      on(FF, jF, pF) {
        this._listeners.has(FF) || this._listeners.set(FF, new Set);
        const HF = {
          Cq: jF,
          once: pF?.once ?? !1
        };
        return this._listeners.get(FF).add(HF), () => {
          this._listeners.get(FF)?.delete(HF)
        }
      }
      _emit() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        const [HF, oF] = jF, vF = this._listeners.get(HF);
        if (vF)
          for (const tF of vF) {
            try {
              tF.Cq(oF)
            } catch (WF) {
              console.error(WF)
            }
            tF.once && vF.delete(tF)
          }
      }
    }
    const Uj = FF => null !== FF && "object" === typeof FF && Object.getPrototypeOf(FF) === Object.prototype && Object.values(FF).every((FF => "string" === typeof FF))
  },
  42368: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => Vp,
      f: () => Ep,
      i: () => ap,
      j: () => xp,
      m: () => np
    });
    var HF = pF(42370),
      oF = pF(42379);
    var vF;
    ! function(FF) {
      FF[FF.FrameCount = 1] = "FrameCount", FF[FF.FileSize = 2] = "FileSize", FF[FF.Toc = 4] = "Toc"
    }(vF || (vF = {}));
    var WF = pF(42390),
      tF = pF(42359);
    class KF {
      constructor(FF, jF, pF, HF, oF) {
        this.bytes = FF, this.view = jF, this.offset = pF, this.start = HF, this.end = oF, this.bufferPos = HF - pF
      }
      static tempFromBytes(FF) {
        return new KF(FF, (0, tF.ld)(FF), 0, 0, FF.length)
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
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - FF;
        if (FF < this.start || FF + jF > this.end) throw new RangeError("Slicing outside of original slice.");
        return new KF(this.bytes, this.view, this.offset, FF, FF + jF)
      }
    }
    const zF = (FF, jF) => {
        if (FF.filePos < FF.start || FF.filePos + jF > FF.end) throw new RangeError(`Tried reading [${FF.filePos}, ${FF.filePos+jF}), but slice is [${FF.start}, ${FF.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      CF = (FF, jF) => {
        zF(FF, jF);
        const pF = FF.bytes.subarray(FF.bufferPos, FF.bufferPos + jF);
        return FF.bufferPos += jF, pF
      };
    var qF, gF;
    ! function(FF) {
      FF[FF.Unsynchronisation = 128] = "Unsynchronisation", FF[FF.ExtendedHeader = 64] = "ExtendedHeader", FF[FF.ExperimentalIndicator = 32] = "ExperimentalIndicator", FF[FF.Footer = 16] = "Footer"
    }(qF || (qF = {})),
    function(FF) {
      FF[FF.ISO_8859_1 = 0] = "ISO_8859_1", FF[FF.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", FF[FF.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", FF[FF.UTF_8 = 3] = "UTF_8"
    }(gF || (gF = {}));
    var iF = pF(42362);
    class lF {
      constructor(FF) {
        this.mutex = new tF.d, this.trackTimestampInfo = new WeakMap, this.output = FF
      }
      onTrackClose(FF) {}
      validateTimestamp(FF, jF, pF) {
        let HF = this.trackTimestampInfo.get(FF);
        if (HF) {
          if (pF && (HF.maxTimestampBeforeLastKeyPacket = HF.maxTimestamp), null !== HF.maxTimestampBeforeLastKeyPacket && jF < HF.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${jF}s, but largest timestamp is ${HF.maxTimestampBeforeLastKeyPacket}s.`);
          HF.maxTimestamp = Math.max(HF.maxTimestamp, jF)
        } else {
          if (!pF) throw new Error("First packet must be a key packet.");
          HF = {
            maxTimestamp: jF,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(FF, HF)
        }
      }
    }
    var sF = pF(42385),
      ZF = pF(42375);
    var yF = pF(42405),
      JF = pF(42396);
    class RF {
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
        for (let jF = 0; jF < FF.length; jF++) this.helperView.setUint8(jF % 8, FF.charCodeAt(jF)), jF % 8 === 7 && this.writer.write(this.helper);
        FF.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, FF.length % 8))
      }
      writeBox(FF) {
        if (this.offsets.set(FF, this.writer.getPos()), FF.contents && !FF.children) this.writeBoxHeader(FF, FF.size ?? FF.contents.byteLength + 8), this.writer.write(FF.contents);
        else {
          const jF = this.writer.getPos();
          if (this.writeBoxHeader(FF, 0), FF.contents && this.writer.write(FF.contents), FF.children)
            for (const oF of FF.children) oF && this.writeBox(oF);
          const pF = this.writer.getPos(),
            HF = FF.size ?? pF - jF;
          this.writer.seek(jF), this.writeBoxHeader(FF, HF), this.writer.seek(pF)
        }
      }
      writeBoxHeader(FF, jF) {
        this.writeU32(FF.largeSize ? 1 : jF), this.writeAscii(FF.type), FF.largeSize && this.writeU64(jF)
      }
      measureBoxHeader(FF) {
        return 8 + (FF.largeSize ? 8 : 0)
      }
      patchBox(FF) {
        const jF = this.offsets.get(FF);
        (0, tF.K)(void 0 !== jF);
        const pF = this.writer.getPos();
        this.writer.seek(jF), this.writeBox(FF), this.writer.seek(pF)
      }
      measureBox(FF) {
        if (FF.contents && !FF.children) {
          return this.measureBoxHeader(FF) + FF.contents.byteLength
        } {
          let jF = this.measureBoxHeader(FF);
          if (FF.contents && (jF += FF.contents.byteLength), FF.children)
            for (const pF of FF.children) pF && (jF += this.measureBox(pF));
          return jF
        }
      }
    }
    const DF = new Uint8Array(8),
      hF = new DataView(DF.buffer),
      bF = FF => [(FF % 256 + 256) % 256],
      OF = FF => (hF.setUint16(0, FF, !1), [DF[0], DF[1]]),
      YF = FF => (hF.setInt16(0, FF, !1), [DF[0], DF[1]]),
      XF = FF => (hF.setUint32(0, FF, !1), [DF[1], DF[2], DF[3]]),
      QF = FF => (hF.setUint32(0, FF, !1), [DF[0], DF[1], DF[2], DF[3]]),
      mF = FF => (hF.setInt32(0, FF, !1), [DF[0], DF[1], DF[2], DF[3]]),
      IF = FF => (hF.setUint32(0, Math.floor(FF / 2 ** 32), !1), hF.setUint32(4, FF, !1), [DF[0], DF[1], DF[2], DF[3], DF[4], DF[5], DF[6], DF[7]]),
      MF = FF => (hF.setInt32(0, Math.floor(FF / 2 ** 32), !1), hF.setUint32(4, FF, !1), [DF[0], DF[1], DF[2], DF[3], DF[4], DF[5], DF[6], DF[7]]),
      TF = FF => (hF.setInt16(0, 256 * FF, !1), [DF[0], DF[1]]),
      LF = FF => (hF.setInt32(0, 65536 * FF, !1), [DF[0], DF[1], DF[2], DF[3]]),
      xF = FF => (hF.setInt32(0, 2 ** 30 * FF, !1), [DF[0], DF[1], DF[2], DF[3]]),
      fF = (FF, jF) => {
        const pF = [];
        let HF = FF;
        do {
          let FF = 127 & HF;
          HF >>= 7, pF.length > 0 && (FF |= 128), pF.push(FF), void 0 !== jF && jF--
        } while (HF > 0 || jF);
        return pF.reverse()
      },
      aF = function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const pF = Array(FF.length).fill(null).map(((jF, pF) => FF.charCodeAt(pF)));
        return jF && pF.push(0), pF
      },
      VF = FF => [LF(FF[0]), LF(FF[1]), xF(FF[2]), LF(FF[3]), LF(FF[4]), xF(FF[5]), LF(FF[6]), LF(FF[7]), xF(FF[8])],
      EF = (FF, jF, pF) => ({
        type: FF,
        contents: jF && new Uint8Array(jF.flat(10)),
        children: pF
      }),
      dF = (FF, jF, pF, HF, oF) => EF(FF, [bF(jF), XF(pF), HF ?? []], oF),
      nF = () => EF("styp", [aF("iso5"), QF(0), aF("iso5"), aF("iso6"), aF("mp41"), aF("cmfc"), aF("dash")]),
      BF = (FF, jF) => {
        const pF = Math.max(0, FF.minWrittenTimestamp);
        let HF = Math.max(0, FF.maxWrittenEndTimestamp - pF);
        return Number.isFinite(HF) || (HF = 0), dF("sidx", 1, 0, [QF(1), QF(Cp), IF(gp(pF, Cp)), IF(0), OF(0), OF(1), QF(2147483647 & jF), QF(gp(HF, Cp)), QF(0)])
      },
      AF = FF => ({
        type: "mdat",
        largeSize: FF
      }),
      UF = FF => EF("moov", void 0, [eF(FF.creationTime, FF.trackDatas), ...FF.trackDatas.map((jF => GF(jF, FF.creationTime))), FF.isFragmented ? Tj(FF.trackDatas) : null, Sj(FF)]),
      eF = (FF, jF) => {
        const pF = Math.max(0, ...jF.map((FF => Math.max(0, gp(ip(FF), Cp) + gp(FF.startTimestampOffset ?? 0, Cp))))),
          HF = Math.max(0, ...jF.map((FF => FF.track.id))) + 1,
          oF = !(0, tF.dc)(FF) || !(0, tF.dc)(pF),
          vF = oF ? IF : QF;
        return dF("mvhd", +oF, 0, [vF(FF), vF(FF), QF(Cp), vF(pF), LF(1), TF(1), Array(10).fill(0), VF(tF.n), Array(24).fill(0), QF(HF)])
      },
      GF = (FF, jF) => {
        const pF = qp(FF),
          HF = null !== FF.startTimestampOffset && 0 !== FF.startTimestampOffset;
        return EF("trak", void 0, [SF(FF, jF), HF ? wF(FF) : null, cF(FF, jF), void 0 !== pF.name ? EF("udta", void 0, [EF("name", [...tF.hd.encode(pF.name)])]) : null])
      },
      SF = (FF, jF) => {
        const pF = Math.max(0, gp(ip(FF), Cp) + gp(FF.startTimestampOffset ?? 0, Cp)),
          HF = !(0, tF.dc)(jF) || !(0, tF.dc)(pF),
          oF = HF ? IF : QF;
        let vF;
        if ("video" === FF.type && FF.track.metadata.transformationMatrix) vF = FF.track.metadata.transformationMatrix;
        else if ("video" === FF.type) {
          const {
            rotation: jF,
            flip: pF
          } = FF.track.metadata, HF = (0, tF.yc)((0, tF.Mc)(jF ?? 0), (0, tF.Vc)(pF ? -1 : 1, 1));
          vF = (0, tF.V)(HF, FF.info.width, FF.info.height)
        } else vF = tF.n;
        let WF = 2;
        !1 !== FF.track.metadata.disposition?.default && (WF |= 1);
        const KF = "video" === FF.type ? 0 : "audio" === FF.type ? 1 : "subtitle" === FF.type ? 2 : (0, tF.J)(FF);
        return dF("tkhd", +HF, WF, [oF(jF), oF(jF), QF(FF.track.id), QF(0), oF(pF), Array(8).fill(0), OF(0), OF(KF), TF("audio" === FF.type ? 1 : 0), OF(0), VF(vF), LF("video" === FF.type ? FF.info.width : 0), LF("video" === FF.type ? FF.info.height : 0)])
      },
      wF = FF => {
        const jF = FF.startTimestampOffset;
        if ((0, tF.K)(null !== jF), jF > 0) {
          const pF = gp(jF, Cp),
            HF = gp(ip(FF), Cp),
            oF = !(0, tF.dc)(pF) || !(0, tF.dc)(HF),
            vF = oF ? IF : QF,
            WF = oF ? MF : mF;
          return EF("edts", void 0, [dF("elst", oF ? 1 : 0, 0, [QF(2), vF(pF), WF(-1), LF(1), vF(HF), WF(0), LF(1)])])
        } {
          const pF = gp(-jF, FF.timescale),
            HF = Math.max(0, gp(ip(FF), Cp) + gp(jF, Cp)),
            oF = !(0, tF.Sb)(pF) || !(0, tF.dc)(HF),
            vF = oF ? IF : QF,
            WF = oF ? MF : mF;
          return EF("edts", void 0, [dF("elst", oF ? 1 : 0, 0, [QF(1), vF(HF), WF(pF), LF(1)])])
        }
      },
      cF = (FF, jF) => EF("mdia", void 0, [uF(FF, jF), PF(!0, rF[FF.type], kF[FF.type]), NF(FF)]),
      uF = (FF, jF) => {
        const pF = gp(ip(FF), FF.timescale),
          HF = !(0, tF.dc)(jF) || !(0, tF.dc)(pF),
          oF = HF ? IF : QF;
        return dF("mdhd", +HF, 0, [oF(jF), oF(jF), QF(FF.timescale), oF(pF), OF(Wp(FF.track.metadata.languageCode ?? tF.D)), OF(0)])
      },
      rF = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      kF = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      PF = function(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return dF("hdlr", 0, 0, [FF ? aF("mhlr") : QF(0), aF(jF), aF(HF), QF(0), QF(0), aF(pF, !0)])
      },
      NF = FF => EF("minf", void 0, [Fj[FF.type](), jj(), oj(FF)]),
      Fj = {
        video: () => dF("vmhd", 0, 1, [OF(0), OF(0), OF(0), OF(0)]),
        audio: () => dF("smhd", 0, 0, [OF(0), OF(0)]),
        subtitle: () => dF("nmhd", 0, 0)
      },
      jj = () => EF("dinf", void 0, [pj()]),
      pj = () => dF("dref", 0, 0, [QF(1)], [Hj()]),
      Hj = () => dF("url ", 0, 1),
      oj = FF => {
        const jF = FF.compositionTimeOffsetTable.length > 1 || FF.compositionTimeOffsetTable.some((FF => 0 !== FF.sampleCompositionTimeOffset));
        return EF("stbl", void 0, [vj(FF), Oj(FF), jF ? Ij(FF) : null, jF ? Mj(FF) : null, Xj(FF), Qj(FF), mj(FF), Yj(FF)])
      },
      vj = FF => {
        let jF;
        if ("video" === FF.type) jF = Wj(Fp(FF.track.source._codec, FF.info.decoderConfig.codec), FF);
        else if ("audio" === FF.type) {
          const pF = pp(FF.track.source._codec, FF.info.decoderConfig.codec, FF.muxer.isQuickTime);
          (0, tF.K)(pF), jF = qj(pF, FF)
        } else "subtitle" === FF.type && (jF = bj(op[FF.track.source._codec], FF));
        return (0, tF.K)(jF), dF("stsd", 0, 0, [QF(1)], [jF])
      },
      Wj = (FF, jF) => EF(FF, [Array(6).fill(0), OF(1), OF(0), OF(0), Array(12).fill(0), OF(jF.info.width), OF(jF.info.height), QF(4718592), QF(4718592), QF(0), OF(1), bF(JF.b.length), aF(JF.b), Array(31 - JF.b.length).fill(0), OF(jF.info.hasAlphaChannel ? 32 : 24), YF(65535)], [jp[jF.track.source._codec]?.(jF) ?? null, Kj(jF), (0, tF.fb)(jF.info.decoderConfig.colorSpace) ? null : zj(jF), tj(jF)]),
      tj = FF => 0 === FF.avgBitrate && 0 === FF.maxBitrate ? null : EF("btrt", [QF(0), QF(FF.maxBitrate), QF(FF.avgBitrate)]),
      Kj = FF => FF.info.pixelAspectRatio.num === FF.info.pixelAspectRatio.den ? null : EF("pasp", [QF(FF.info.pixelAspectRatio.num), QF(FF.info.pixelAspectRatio.den)]),
      zj = FF => {
        const jF = FF.info.decoderConfig.colorSpace;
        return EF("colr", [aF(FF.muxer.isQuickTime ? "nclc" : "nclx"), OF(null != jF?.primaries ? tF.h[jF.primaries] : 2), OF(null != jF?.transfer ? tF.v[jF.transfer] : 2), OF(null != jF?.matrix ? tF.o[jF.matrix] : 2), FF.muxer.isQuickTime ? [] : bF((jF?.fullRange ? 1 : 0) << 7)])
      },
      Cj = FF => {
        if (!FF.info.decoderConfig) return null;
        const jF = FF.info.decoderConfig,
          pF = jF.codec.split("."),
          HF = Number(pF[1]),
          oF = Number(pF[2]),
          vF = (Number(pF[3]) << 4) + ((pF[4] ? Number(pF[4]) : 1) << 1) + (pF[8] ? Number(pF[8]) : Number(jF.colorSpace?.fullRange ?? 0)),
          WF = pF[5] ? Number(pF[5]) : jF.colorSpace?.primaries ? tF.h[jF.colorSpace.primaries] : 1,
          KF = pF[6] ? Number(pF[6]) : jF.colorSpace?.transfer ? tF.v[jF.colorSpace.transfer] : 1,
          zF = pF[7] ? Number(pF[7]) : jF.colorSpace?.matrix ? tF.o[jF.colorSpace.matrix] : 1;
        return dF("vpcC", 1, 0, [bF(HF), bF(oF), bF(vF), bF(WF), bF(KF), bF(zF), OF(0)])
      },
      qj = (FF, jF) => {
        let pF, HF = 0,
          vF = 16;
        const WF = oF.k.includes(jF.track.source._codec);
        if (WF) {
          const FF = jF.track.source._codec,
            {
              sampleSize: pF
            } = (0, oF.R)(FF);
          vF = 8 * pF, vF > 16 && (HF = 1)
        }
        if (jF.muxer.isQuickTime && (HF = 1), 0 === HF) pF = [Array(6).fill(0), OF(1), OF(HF), OF(0), QF(0), OF(jF.info.numberOfChannels), OF(vF), OF(0), OF(0), OF(jF.info.sampleRate < 65536 ? jF.info.sampleRate : 0), OF(0)];
        else {
          const FF = WF ? 0 : -2;
          pF = [Array(6).fill(0), OF(1), OF(HF), OF(0), QF(0), OF(jF.info.numberOfChannels), OF(Math.min(vF, 16)), YF(FF), OF(0), OF(jF.info.sampleRate < 65536 ? jF.info.sampleRate : 0), OF(0), WF ? [QF(1), QF(vF / 8), QF(jF.info.numberOfChannels * vF / 8)] : [QF(0), QF(0), QF(0)], QF(2)]
        }
        return EF(FF, pF, [Hp(jF.track.source._codec, jF.muxer.isQuickTime)?.(jF) ?? null, tj(jF)])
      },
      gj = FF => {
        let jF;
        switch (FF.track.source._codec) {
          case "aac":
            jF = 64;
            break;
          case "mp3":
            jF = 107;
            break;
          case "vorbis":
            jF = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${FF.track.source._codec}`)
        }
        let pF = [...bF(jF), ...bF(21), ...XF(0), ...QF(FF.maxBitrate), ...QF(FF.avgBitrate)];
        if (FF.info.decoderConfig.description) {
          const jF = (0, tF.pd)(FF.info.decoderConfig.description);
          pF = [...pF, ...bF(5), ...fF(jF.byteLength), ...jF]
        }
        return pF = [...OF(1), ...bF(0), ...bF(4), ...fF(pF.length), ...pF, ...bF(6), ...bF(1), ...bF(2)], pF = [...bF(3), ...fF(pF.length), ...pF], dF("esds", 0, 0, pF)
      },
      ij = FF => EF("wave", void 0, [lj(FF), sj(FF), EF("\0\0\0\0")]),
      lj = FF => EF("frma", [aF(pp(FF.track.source._codec, FF.info.decoderConfig.codec, FF.muxer.isQuickTime))]),
      sj = FF => {
        const {
          littleEndian: jF
        } = (0, oF.R)(FF.track.source._codec);
        return EF("enda", [OF(+jF)])
      },
      Zj = FF => {
        let jF = FF.info.numberOfChannels,
          pF = 3840,
          HF = FF.info.sampleRate,
          oF = 0,
          vF = 0,
          WF = new Uint8Array(0);
        const KF = FF.info.decoderConfig?.description;
        if (KF) {
          (0, tF.K)(KF.byteLength >= 18);
          const FF = (0, tF.pd)(KF),
            zF = (0, sF.fb)(FF);
          jF = zF.outputChannelCount, pF = zF.preSkip, HF = zF.inputSampleRate, oF = zF.outputGain, vF = zF.channelMappingFamily, zF.channelMappingTable && (WF = zF.channelMappingTable)
        }
        return EF("dOps", [bF(0), bF(jF), OF(pF), QF(HF), YF(oF), bF(vF), ...WF])
      },
      yj = FF => {
        const jF = FF.info.decoderConfig?.description;
        (0, tF.K)(jF);
        const pF = (0, tF.pd)(jF);
        return dF("dfLa", 0, 0, [...pF.subarray(4)])
      },
      Jj = FF => {
        const {
          littleEndian: jF,
          sampleSize: pF
        } = (0, oF.R)(FF.track.source._codec);
        return dF("pcmC", 0, 0, [bF(+jF), bF(8 * pF)])
      },
      Rj = FF => {
        (0, tF.K)(FF.info.primingPacket);
        const jF = (0, sF.$)(FF.info.primingPacket.data);
        if (!jF) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const pF = new Uint8Array(3),
          HF = new ZF.e(pF);
        return HF.writeBits(2, jF.fscod), HF.writeBits(5, jF.bsid), HF.writeBits(3, jF.bsmod), HF.writeBits(3, jF.acmod), HF.writeBits(1, jF.lfeon), HF.writeBits(5, jF.bitRateCode), HF.writeBits(5, 0), EF("dac3", [...pF])
      },
      Dj = FF => {
        (0, tF.K)(FF.info.primingPacket);
        const jF = (0, sF.cb)(FF.info.primingPacket.data);
        if (!jF) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let pF = 16;
        for (const WF of jF.substreams) pF += 23, WF.numDepSub > 0 ? pF += 9 : pF += 1;
        const HF = Math.ceil(pF / 8),
          oF = new Uint8Array(HF),
          vF = new ZF.e(oF);
        vF.writeBits(13, jF.dataRate), vF.writeBits(3, jF.substreams.length - 1);
        for (const WF of jF.substreams) vF.writeBits(2, WF.fscod), vF.writeBits(5, WF.bsid), vF.writeBits(1, 0), vF.writeBits(1, 0), vF.writeBits(3, WF.bsmod), vF.writeBits(3, WF.acmod), vF.writeBits(1, WF.lfeon), vF.writeBits(3, 0), vF.writeBits(4, WF.numDepSub), WF.numDepSub > 0 ? vF.writeBits(9, WF.chanLoc) : vF.writeBits(1, 0);
        return EF("dec3", [...oF])
      },
      hj = FF => {
        (0, tF.K)(FF.info.primingPacket);
        const jF = (0, sF.ab)(FF.info.primingPacket.data);
        if (!jF) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return EF("ddts", [...(0, sF.s)(jF)])
      },
      bj = (FF, jF) => EF(FF, [Array(6).fill(0), OF(1)], [vp[jF.track.source._codec](jF), tj(jF)]),
      Oj = FF => dF("stts", 0, 0, [QF(FF.timeToSampleTable.length), FF.timeToSampleTable.map((FF => [QF(FF.sampleCount), QF(FF.sampleDelta)]))]),
      Yj = FF => {
        if (FF.samples.every((FF => "key" === FF.type))) return null;
        const jF = [...FF.samples.entries()].filter((FF => {
          let [, jF] = FF;
          return "key" === jF.type
        }));
        return dF("stss", 0, 0, [QF(jF.length), jF.map((FF => {
          let [jF] = FF;
          return QF(jF + 1)
        }))])
      },
      Xj = FF => dF("stsc", 0, 0, [QF(FF.compactlyCodedChunkTable.length), FF.compactlyCodedChunkTable.map((FF => [QF(FF.firstChunk), QF(FF.samplesPerChunk), QF(1)]))]),
      Qj = FF => {
        if ("audio" === FF.type && FF.info.requiresPcmTransformation) {
          const {
            sampleSize: jF
          } = (0, oF.R)(FF.track.source._codec);
          return dF("stsz", 0, 0, [QF(jF * FF.info.numberOfChannels), QF(FF.samples.reduce(((jF, pF) => jF + gp(pF.duration, FF.timescale)), 0))])
        }
        return dF("stsz", 0, 0, [QF(0), QF(FF.samples.length), FF.samples.map((FF => QF(FF.size)))])
      },
      mj = FF => FF.finalizedChunks.length > 0 && (0, tF.nc)(FF.finalizedChunks).offset >= 2 ** 32 ? dF("co64", 0, 0, [QF(FF.finalizedChunks.length), FF.finalizedChunks.map((FF => IF(FF.offset)))]) : dF("stco", 0, 0, [QF(FF.finalizedChunks.length), FF.finalizedChunks.map((FF => QF(FF.offset)))]),
      Ij = FF => dF("ctts", 1, 0, [QF(FF.compositionTimeOffsetTable.length), FF.compositionTimeOffsetTable.map((FF => [QF(FF.sampleCount), mF(FF.sampleCompositionTimeOffset)]))]),
      Mj = FF => {
        let jF = 1 / 0,
          pF = -1 / 0,
          HF = 1 / 0,
          oF = -1 / 0;
        (0, tF.K)(FF.compositionTimeOffsetTable.length > 0), (0, tF.K)(FF.samples.length > 0);
        for (let WF = 0; WF < FF.compositionTimeOffsetTable.length; WF++) {
          const HF = FF.compositionTimeOffsetTable[WF];
          jF = Math.min(jF, HF.sampleCompositionTimeOffset), pF = Math.max(pF, HF.sampleCompositionTimeOffset)
        }
        for (let WF = 0; WF < FF.samples.length; WF++) {
          const jF = FF.samples[WF];
          HF = Math.min(HF, gp(jF.timestamp, FF.timescale)), oF = Math.max(oF, gp(jF.timestamp + jF.duration, FF.timescale))
        }
        const vF = Math.max(-jF, 0);
        return oF >= 2 ** 31 ? null : dF("cslg", 0, 0, [mF(vF), mF(jF), mF(pF), mF(HF), mF(oF)])
      },
      Tj = FF => EF("mvex", void 0, FF.map(Lj)),
      Lj = FF => dF("trex", 0, 0, [QF(FF.track.id), QF(1), QF(0), QF(0), QF(0)]),
      xj = (FF, jF) => EF("moof", void 0, [fj(FF), ...jF.map(Vj)]),
      fj = FF => dF("mfhd", 0, 0, [QF(FF)]),
      aj = FF => {
        let jF = 0,
          pF = 0;
        const HF = "delta" === FF.type;
        return pF |= +HF, jF |= HF ? 1 : 2, jF << 24 | pF << 16
      },
      Vj = FF => EF("traf", void 0, [Ej(FF), dj(FF), nj(FF)]),
      Ej = FF => {
        (0, tF.K)(FF.currentChunk);
        let jF = 0;
        jF |= 8, jF |= 16, jF |= 32, jF |= 131072;
        const pF = FF.currentChunk.samples[1] ?? FF.currentChunk.samples[0],
          HF = {
            duration: pF.timescaleUnitsToNextSample,
            size: pF.size,
            flags: aj(pF)
          };
        return dF("tfhd", 0, 131128, [QF(FF.track.id), QF(HF.duration), QF(HF.size), QF(HF.flags)])
      },
      dj = FF => ((0, tF.K)(FF.currentChunk), dF("tfdt", 1, 0, [IF(gp(FF.currentChunk.startTimestamp, FF.timescale))])),
      nj = FF => {
        (0, tF.K)(FF.currentChunk);
        const jF = FF.currentChunk.samples.map((FF => FF.timescaleUnitsToNextSample)),
          pF = FF.currentChunk.samples.map((FF => FF.size)),
          HF = FF.currentChunk.samples.map(aj),
          oF = FF.currentChunk.samples.map((jF => gp(jF.timestamp - jF.decodeTimestamp, FF.timescale))),
          vF = new Set(jF),
          WF = new Set(pF),
          KF = new Set(HF),
          zF = new Set(oF),
          CF = 2 === KF.size && HF[0] !== HF[1],
          qF = vF.size > 1,
          gF = WF.size > 1,
          iF = !CF && KF.size > 1,
          lF = zF.size > 1 || [...zF].some((FF => 0 !== FF));
        let sF = 0;
        return sF |= 1, sF |= 4 * +CF, sF |= 256 * +qF, sF |= 512 * +gF, sF |= 1024 * +iF, sF |= 2048 * +lF, dF("trun", 1, sF, [QF(FF.currentChunk.samples.length), QF(FF.currentChunk.offset - FF.currentChunk.moofOffset || 0), CF ? QF(HF[0]) : [], FF.currentChunk.samples.map(((FF, vF) => [qF ? QF(jF[vF]) : [], gF ? QF(pF[vF]) : [], iF ? QF(HF[vF]) : [], lF ? mF(oF[vF]) : []]))])
      },
      Bj = FF => dF("tfra", 1, 0, [QF(FF.track.id), QF(63), QF(FF.finalizedChunks.length), FF.finalizedChunks.map((jF => [IF(gp(jF.samples[0].timestamp, FF.timescale)), IF(jF.moofOffset), QF(jF.trafIndex + 1), QF(1), QF(1)]))]),
      Aj = () => dF("mfro", 0, 0, [QF(0)]),
      Uj = () => EF("vtte"),
      ej = (FF, jF, pF, HF, oF) => EF("vttc", void 0, [null !== oF ? EF("vsid", [mF(oF)]) : null, null !== pF ? EF("iden", [...tF.hd.encode(pF)]) : null, null !== jF ? EF("ctim", [...tF.hd.encode((0, yF.e)(jF))]) : null, null !== HF ? EF("sttg", [...tF.hd.encode(HF)]) : null, EF("payl", [...tF.hd.encode(FF)])]),
      Gj = FF => EF("vtta", [...tF.hd.encode(FF)]),
      Sj = FF => {
        const jF = [],
          pF = FF.format._options.metadataFormat ?? "auto",
          HF = FF.output._metadataTags;
        if ("mdir" === pF || "auto" === pF && !FF.isQuickTime) {
          const FF = kj(HF);
          FF && jF.push(FF)
        } else if ("mdta" === pF) {
          const FF = Pj(HF);
          FF && jF.push(FF)
        } else("udta" === pF || "auto" === pF && FF.isQuickTime) && wj(jF, FF.output._metadataTags);
        return 0 === jF.length ? null : EF("udta", void 0, jF)
      },
      wj = (FF, jF) => {
        for (const {
            key: pF,
            value: HF
          }
          of(0, tF.mc)(jF)) switch (pF) {
          case "title":
            FF.push(cj("\xa9nam", HF));
            break;
          case "description":
            FF.push(cj("\xa9des", HF));
            break;
          case "artist":
            FF.push(cj("\xa9ART", HF));
            break;
          case "album":
            FF.push(cj("\xa9alb", HF));
            break;
          case "albumArtist":
            FF.push(cj("albr", HF));
            break;
          case "genre":
            FF.push(cj("\xa9gen", HF));
            break;
          case "date":
            FF.push(cj("\xa9day", HF.toISOString().slice(0, 10)));
            break;
          case "comment":
            FF.push(cj("\xa9cmt", HF));
            break;
          case "lyrics":
            FF.push(cj("\xa9lyr", HF));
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
            (0, tF.J)(pF)
        }
        if (jF.raw)
          for (const pF in jF.raw) {
            const HF = jF.raw[pF];
            null == HF || 4 !== pF.length || FF.some((FF => FF.type === pF)) || ("string" === typeof HF ? FF.push(cj(pF, HF)) : HF instanceof Uint8Array && FF.push(EF(pF, Array.from(HF))))
          }
      },
      cj = (FF, jF) => {
        const pF = tF.hd.encode(jF);
        return EF(FF, [OF(pF.length), OF(Wp("und")), Array.from(pF)])
      },
      uj = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      rj = (FF, jF) => {
        const pF = [];
        for (const {
            key: HF,
            value: oF
          }
          of(0, tF.mc)(FF)) switch (HF) {
          case "title":
            pF.push({
              key: jF ? "title" : "\xa9nam",
              value: Nj(oF)
            });
            break;
          case "description":
            pF.push({
              key: jF ? "description" : "\xa9des",
              value: Nj(oF)
            });
            break;
          case "artist":
            pF.push({
              key: jF ? "artist" : "\xa9ART",
              value: Nj(oF)
            });
            break;
          case "album":
            pF.push({
              key: jF ? "album" : "\xa9alb",
              value: Nj(oF)
            });
            break;
          case "albumArtist":
            pF.push({
              key: jF ? "album_artist" : "aART",
              value: Nj(oF)
            });
            break;
          case "comment":
            pF.push({
              key: jF ? "comment" : "\xa9cmt",
              value: Nj(oF)
            });
            break;
          case "genre":
            pF.push({
              key: jF ? "genre" : "\xa9gen",
              value: Nj(oF)
            });
            break;
          case "beatsPerMinute":
            jF || pF.push({
              key: "tmpo",
              value: EF("data", [QF(21), QF(0), OF(oF)])
            });
            break;
          case "lyrics":
            pF.push({
              key: jF ? "lyrics" : "\xa9lyr",
              value: Nj(oF)
            });
            break;
          case "date":
            pF.push({
              key: jF ? "date" : "\xa9day",
              value: Nj(oF.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const FF of oF) "coverFront" === FF.kind && pF.push({
              key: "covr",
              value: EF("data", [QF(uj[FF.mimeType] ?? 0), QF(0), Array.from(FF.data)])
            });
            break;
          case "trackNumber":
            if (jF) {
              const jF = void 0 !== FF.tracksTotal ? `${oF}/${FF.tracksTotal}` : oF.toString();
              pF.push({
                key: "track",
                value: Nj(jF)
              })
            } else pF.push({
              key: "trkn",
              value: EF("data", [QF(0), QF(0), OF(0), OF(oF), OF(FF.tracksTotal ?? 0), OF(0)])
            });
            break;
          case "discNumber":
            jF || pF.push({
              key: "disc",
              value: EF("data", [QF(0), QF(0), OF(0), OF(oF), OF(FF.discsTotal ?? 0), OF(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, tF.J)(HF)
        }
        if (FF.raw)
          for (const HF in FF.raw) {
            const oF = FF.raw[HF];
            null == oF || !jF && 4 !== HF.length || pF.some((FF => FF.key === HF)) || ("string" === typeof oF ? pF.push({
              key: HF,
              value: Nj(oF)
            }) : oF instanceof Uint8Array ? pF.push({
              key: HF,
              value: EF("data", [QF(0), QF(0), Array.from(oF)])
            }) : oF instanceof iF.d && pF.push({
              key: HF,
              value: EF("data", [QF(uj[oF.mimeType] ?? 0), QF(0), Array.from(oF.data)])
            }))
          }
        return pF
      },
      kj = FF => {
        const jF = rj(FF, !1);
        return 0 === jF.length ? null : dF("meta", 0, 0, void 0, [PF(!1, "mdir", "", "appl"), EF("ilst", void 0, jF.map((FF => EF(FF.key, void 0, [FF.value]))))])
      },
      Pj = FF => {
        const jF = rj(FF, !0);
        return 0 === jF.length ? null : EF("meta", void 0, [PF(!1, "mdta", ""), dF("keys", 0, 0, [QF(jF.length)], jF.map((FF => EF("mdta", [...tF.hd.encode(FF.key)])))), EF("ilst", void 0, jF.map(((FF, jF) => {
          const pF = String.fromCharCode(...QF(jF + 1));
          return EF(pF, void 0, [FF.value])
        })))])
      },
      Nj = FF => EF("data", [QF(1), QF(0), ...tF.hd.encode(FF)]),
      Fp = (FF, jF) => {
        switch (FF) {
          case "avc":
            return jF.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return jF
        }
      },
      jp = {
        avc: FF => FF.info.decoderConfig && EF("avcC", [...(0, tF.pd)(FF.info.decoderConfig.description)]),
        hevc: FF => FF.info.decoderConfig && EF("hvcC", [...(0, tF.pd)(FF.info.decoderConfig.description)]),
        vp8: Cj,
        vp9: Cj,
        av1: FF => EF("av1C", (0, oF.E)(FF.info.decoderConfig.codec)),
        prores: null
      },
      pp = (FF, jF, pF) => {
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
            return jF
        }
        if (pF) switch (FF) {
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
      Hp = (FF, jF) => {
        switch (FF) {
          case "aac":
          case "mp3":
          case "vorbis":
            return gj;
          case "opus":
            return Zj;
          case "flac":
            return yj;
          case "ac3":
            return Rj;
          case "eac3":
            return Dj;
          case "dts":
            return hj
        }
        if (jF) switch (FF) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return ij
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
            return Jj
        }
        return null
      },
      op = {
        webvtt: "wvtt"
      },
      vp = {
        webvtt: FF => EF("vttC", [...tF.hd.encode(FF.info.config.description)])
      },
      Wp = FF => {
        (0, tF.K)(3 === FF.length);
        let jF = 0;
        for (let pF = 0; pF < 3; pF++) jF <<= 5, jF += FF.charCodeAt(pF) - 96;
        return jF
      };
    var tp = pF(42407),
      Kp = pF(42414);
    const zp = FF => {
        const jF = FF.filePos,
          pF = CF(FF, 9),
          HF = new ZF.e(pF);
        if (4095 !== HF.readBits(12)) return null;
        HF.skipBits(1);
        if (0 !== HF.readBits(2)) return null;
        const oF = HF.readBits(1),
          vF = HF.readBits(2) + 1,
          WF = HF.readBits(4);
        if (15 === WF) return null;
        HF.skipBits(1);
        const tF = HF.readBits(3);
        if (0 === tF) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        HF.skipBits(1), HF.skipBits(1), HF.skipBits(1), HF.skipBits(1);
        const KF = HF.readBits(13);
        HF.skipBits(11);
        const zF = HF.readBits(2) + 1;
        if (1 !== zF) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let qF = null;
        return 1 === oF ? FF.filePos -= 2 : qF = HF.readBits(16), {
          objectType: vF,
          samplingFrequencyIndex: WF,
          channelConfiguration: tF,
          frameLength: KF,
          numberOfAacFrames: zF,
          crcCheck: qF,
          startPos: jF
        }
      },
      Cp = 57600,
      qp = FF => {
        const jF = {},
          pF = FF.track;
        return void 0 !== pF.metadata.name && (jF.name = pF.metadata.name), jF
      },
      gp = function(FF, jF) {
        const pF = FF * jF;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(pF) : pF
      },
      ip = FF => {
        if (0 === FF.samples.length) return 0;
        let jF = 1 / 0,
          pF = -1 / 0;
        for (let HF = 0; HF < FF.samples.length; HF++) {
          const oF = FF.samples[HF];
          oF.timestamp < jF && (jF = oF.timestamp), oF.timestamp + oF.duration > pF && (pF = oF.timestamp + oF.duration)
        }
        return jF === 1 / 0 ? 0 : pF - jF
      };
    class lp extends lF {
      constructor(FF, jF) {
        super(FF), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new Kp.c, this.auxWriter = new tp.e(this.auxTarget, !1), this.auxBoxWriter = new RF(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, tF.Hc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = jF, this.formatOptions = {
          ...jF._options
        }, this.isQuickTime = jF instanceof Ep, this.isCmaf = jF instanceof Vp, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (jF instanceof Vp ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const FF = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((FF => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : FF instanceof Kp.c)), this.boxWriter = new RF(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof Kp.c && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const FF = await this.output._getInitTarget(),
            jF = new tp.e(FF, !0);
          jF.start(), this.initWriter = jF, this.initBoxWriter = new RF(jF)
        }
        const jF = this.output.tracks.some((FF => FF.isVideoTrack() && "avc" === FF.source._codec));
        {
          const FF = this.initBoxWriter ?? this.boxWriter;
          if ((0, tF.K)(FF), this.formatOptions.onFtyp && FF.writer.startTrackingWrites(), FF.writeBox((FF => {
              const jF = 512;
              return FF.isQuickTime ? EF("ftyp", [aF("qt  "), QF(jF), aF("qt  ")]) : FF.fragmented ? FF.cmaf ? EF("ftyp", [aF("iso5"), QF(jF), aF("iso5"), aF("iso6"), aF("mp41"), aF("cmfc"), aF("dash")]) : EF("ftyp", [aF("iso5"), QF(jF), aF("iso5"), aF("iso6"), aF("mp41")]) : EF("ftyp", [aF("isom"), QF(jF), aF("isom"), FF.holdsAvc ? aF("avc1") : [], aF("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: jF,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: jF,
              start: pF
            } = FF.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(jF, pF)
          }
          this.ftypSize = FF.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const pF of this.output.tracks)
            if (void 0 === pF.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, tF.K)(this.writer), (0, tF.K)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = AF(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const pF of this.output.tracks) pF.isVideoTrack() && pF.metadata.decoderConfig ? this.getVideoTrackData(pF, pF.metadata.primingPacket ?? null, {
          decoderConfig: pF.metadata.decoderConfig
        }) : pF.isAudioTrack() && pF.metadata.decoderConfig && this.getAudioTrackData(pF, pF.metadata.primingPacket ?? null, {
          decoderConfig: pF.metadata.decoderConfig
        });
        FF()
      }
      allTracksAreKnown() {
        for (const FF of this.output.tracks)
          if (!FF.source._closed && !this.trackDatas.some((jF => jF.track === FF))) return !1;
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
          let jF = (FF.hasVideo ? "video/" : FF.hasAudio ? "audio/" : "application/") + (FF.isQuickTime ? "quicktime" : "mp4");
          FF.codecStrings.length > 0 && (jF += `; codecs="${[...new Set(FF.codecStrings)].join(", ")}"`);
          return jF
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((FF => "video" === FF.type)),
          hasAudio: this.trackDatas.some((FF => "audio" === FF.type)),
          codecStrings: FF
        })
      }
      getVideoTrackData(FF, jF, pF) {
        const HF = this.trackDatas.find((jF => jF.track === FF));
        if (HF) return HF;
        (0, oF.Y)(pF, FF.source._codec), (0, tF.K)(pF), (0, tF.K)(pF.decoderConfig);
        const vF = {
          ...pF.decoderConfig
        };
        (0, tF.K)(void 0 !== vF.codedWidth), (0, tF.K)(void 0 !== vF.codedHeight);
        let WF = !1;
        if ("avc" !== FF.source._codec || vF.description) {
          if ("hevc" === FF.source._codec && !vF.description) {
            if (!jF) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const FF = (0, sF.I)(jF.data);
            if (!FF) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            vF.description = (0, sF.lb)(FF), WF = !0
          }
        } else {
          if (!jF) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const FF = (0, sF.G)(jF.data);
          if (!FF) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          vF.description = (0, sF.kb)(FF), WF = !0
        }
        const KF = (0, tF.kb)(1 / (FF.metadata.frameRate ?? Cp), 1e6).den,
          zF = vF.displayAspectWidth,
          CF = vF.displayAspectHeight,
          qF = void 0 === zF || void 0 === CF ? {
            num: 1,
            den: 1
          } : (0, tF.fd)({
            num: zF * vF.codedHeight,
            den: CF * vF.codedWidth
          }),
          gF = "ap4h" === vF.codec || "ap4x" === vF.codec,
          iF = {
            muxer: this,
            track: FF,
            type: "video",
            info: {
              width: vF.codedWidth,
              height: vF.codedHeight,
              pixelAspectRatio: qF,
              decoderConfig: vF,
              requiresAnnexBTransformation: WF,
              hasAlphaChannel: gF
            },
            timescale: KF,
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
        return this.trackDatas.push(iF), this.trackDatas.sort(((FF, jF) => FF.track.id - jF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), iF
      }
      getAudioTrackData(FF, jF, pF) {
        const vF = this.trackDatas.find((jF => jF.track === FF));
        if (vF) return vF;
        (0, oF.S)(pF, FF.source._codec), (0, tF.K)(pF), (0, tF.K)(pF.decoderConfig);
        const WF = {
          ...pF.decoderConfig
        };
        let zF = !1;
        if ("aac" === FF.source._codec && !WF.description) {
          if (!jF) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const FF = zp(KF.tempFromBytes(jF.data));
          if (!FF) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const pF = HF.d[FF.samplingFrequencyIndex],
            oF = HF.b[FF.channelConfiguration];
          if (void 0 === pF || void 0 === oF) throw new Error("Invalid ADTS frame header.");
          WF.description = (0, HF.e)({
            objectType: FF.objectType,
            outputSampleRate: pF,
            outputNumberOfChannels: oF
          }), zF = !0
        }
        if (!jF) {
          if ("ac3" === FF.source._codec || "eac3" === FF.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === FF.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const CF = {
          muxer: this,
          track: FF,
          type: "audio",
          info: {
            numberOfChannels: pF.decoderConfig.numberOfChannels,
            sampleRate: pF.decoderConfig.sampleRate,
            decoderConfig: WF,
            requiresPcmTransformation: !this.isFragmented && oF.k.includes(FF.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: zF,
            primingPacket: jF
          },
          timescale: WF.sampleRate,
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
        return this.trackDatas.push(CF), this.trackDatas.sort(((FF, jF) => FF.track.id - jF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), CF
      }
      getSubtitleTrackData(FF, jF) {
        const pF = this.trackDatas.find((jF => jF.track === FF));
        if (pF) return pF;
        (0, oF.W)(jF), (0, tF.K)(jF), (0, tF.K)(jF.config);
        const HF = {
          muxer: this,
          track: FF,
          type: "subtitle",
          info: {
            config: jF.config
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
        return this.trackDatas.push(HF), this.trackDatas.sort(((FF, jF) => FF.track.id - jF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), HF
      }
      async addEncodedVideoPacket(FF, jF, pF) {
        const HF = await this.mutex.acquire();
        try {
          const HF = this.getVideoTrackData(FF, jF, pF);
          let oF = jF.data;
          if (HF.info.requiresAnnexBTransformation) {
            const FF = [...(0, sF.W)(oF)].map((FF => oF.subarray(FF.offset, FF.offset + FF.length)));
            if (0 === FF.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            oF = (0, sF.u)(FF, 4)
          }
          this.validateTimestamp(HF.track, jF.timestamp, "key" === jF.type);
          const vF = this.createSampleForTrack(HF, oF, jF.timestamp, jF.duration, jF.type);
          await this.registerSample(HF, vF)
        } finally {
          HF()
        }
      }
      async addEncodedAudioPacket(FF, jF, pF) {
        const HF = await this.mutex.acquire();
        try {
          const HF = this.getAudioTrackData(FF, jF, pF);
          let vF = jF.data;
          if (HF.info.requiresAdtsStripping) {
            const FF = zp(KF.tempFromBytes(vF));
            if (!FF) throw new Error("Expected ADTS frame, didn't get one.");
            const jF = null === FF.crcCheck ? 7 : 9;
            vF = vF.subarray(jF)
          }
          this.validateTimestamp(HF.track, jF.timestamp, "key" === jF.type);
          let WF = jF.timestamp,
            tF = jF.duration;
          if (HF.info.requiresPcmTransformation) {
            const FF = (0, oF.R)(HF.info.decoderConfig.codec).sampleSize * HF.info.numberOfChannels;
            if (tF = vF.byteLength / FF / HF.info.sampleRate, null !== HF.info.expectedNextPcmPacketTimestamp) {
              const FF = WF - HF.info.expectedNextPcmPacketTimestamp;
              if (FF < .01) WF = HF.info.expectedNextPcmPacketTimestamp;
              else {
                const jF = await this.padWithSilence(HF, HF.info.expectedNextPcmPacketTimestamp, FF);
                WF = HF.info.expectedNextPcmPacketTimestamp + jF
              }
            }
            HF.info.expectedNextPcmPacketTimestamp = WF + tF
          }
          const zF = this.createSampleForTrack(HF, vF, WF, tF, jF.type);
          await this.registerSample(HF, zF)
        } finally {
          HF()
        }
      }
      async padWithSilence(FF, jF, pF) {
        const HF = gp(pF, FF.timescale);
        if (pF = HF / FF.timescale, HF > 0) {
          const {
            sampleSize: vF,
            silentValue: WF
          } = (0, oF.R)(FF.info.decoderConfig.codec), tF = HF * FF.info.numberOfChannels, KF = new Uint8Array(vF * tF).fill(WF), zF = this.createSampleForTrack(FF, new Uint8Array(KF.buffer), jF, pF, "key");
          await this.registerSample(FF, zF)
        }
        return pF
      }
      async addSubtitleCue(FF, jF, pF) {
        const HF = await this.mutex.acquire();
        try {
          const HF = this.getSubtitleTrackData(FF, pF);
          this.validateTimestamp(HF.track, jF.timestamp, !0), "webvtt" === FF.source._codec && (HF.cueQueue.push(jF), await this.processWebVTTCues(HF, jF.timestamp))
        } finally {
          HF()
        }
      }
      async processWebVTTCues(FF, jF) {
        for (; FF.cueQueue.length > 0;) {
          FF.lastCueEndTimestamp ??= Math.min(0, FF.cueQueue[0].timestamp);
          const pF = new Set([]);
          for (const zF of FF.cueQueue)(0, tF.K)(zF.timestamp <= jF), (0, tF.K)(FF.lastCueEndTimestamp <= zF.timestamp + zF.duration), pF.add(Math.max(zF.timestamp, FF.lastCueEndTimestamp)), pF.add(zF.timestamp + zF.duration);
          const HF = [...pF].sort(((FF, jF) => FF - jF)),
            oF = HF[0],
            vF = HF[1] ?? oF;
          if (jF < vF) break;
          if (FF.lastCueEndTimestamp < oF) {
            this.auxWriter.seek(0);
            const jF = Uj();
            this.auxBoxWriter.writeBox(jF);
            const pF = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              HF = this.createSampleForTrack(FF, pF, FF.lastCueEndTimestamp, oF - FF.lastCueEndTimestamp, "key");
            await this.registerSample(FF, HF), FF.lastCueEndTimestamp = oF
          }
          this.auxWriter.seek(0);
          for (let jF = 0; jF < FF.cueQueue.length; jF++) {
            const pF = FF.cueQueue[jF];
            if (pF.timestamp >= vF) break;
            yF.f.lastIndex = 0;
            const HF = yF.f.test(pF.text),
              WF = pF.timestamp + pF.duration;
            let tF = FF.cueToSourceId.get(pF);
            if (void 0 === tF && vF < WF && (tF = FF.nextSourceId++, FF.cueToSourceId.set(pF, tF)), pF.notes) {
              const FF = Gj(pF.notes);
              this.auxBoxWriter.writeBox(FF)
            }
            const KF = ej(pF.text, HF ? oF : null, pF.identifier ?? null, pF.settings ?? null, tF ?? null);
            this.auxBoxWriter.writeBox(KF), WF === vF && FF.cueQueue.splice(jF--, 1)
          }
          const WF = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            KF = this.createSampleForTrack(FF, WF, oF, vF - oF, "key");
          await this.registerSample(FF, KF), FF.lastCueEndTimestamp = vF
        }
      }
      createSampleForTrack(FF, jF, pF, HF, oF) {
        return {
          timestamp: pF,
          decodeTimestamp: pF,
          duration: HF,
          data: jF,
          size: jF.byteLength,
          type: oF,
          timescaleUnitsToNextSample: gp(HF, FF.timescale)
        }
      }
      processTimestamps(FF, jF) {
        if (0 === FF.timestampProcessingQueue.length) return;
        if ("audio" === FF.type && FF.info.requiresPcmTransformation) {
          (0, tF.K)(!this.isFragmented), FF.startTimestampOffset ??= FF.timestampProcessingQueue[0].timestamp;
          let jF = 0;
          for (let pF = 0; pF < FF.timestampProcessingQueue.length; pF++) {
            const HF = FF.timestampProcessingQueue[pF];
            jF += gp(HF.duration, FF.timescale)
          }
          if (0 === FF.timeToSampleTable.length) FF.timeToSampleTable.push({
            sampleCount: jF,
            sampleDelta: 1
          });
          else {
            (0, tF.nc)(FF.timeToSampleTable).sampleCount += jF
          }
          return void(FF.timestampProcessingQueue.length = 0)
        }
        const pF = FF.timestampProcessingQueue.map((FF => FF.timestamp)).sort(((FF, jF) => FF - jF));
        this.isFragmented ? FF.startTimestampOffset ??= Math.min(pF[0], 0) : FF.startTimestampOffset ??= pF[0];
        for (let HF = 0; HF < FF.timestampProcessingQueue.length; HF++) {
          const jF = FF.timestampProcessingQueue[HF];
          jF.decodeTimestamp = pF[HF];
          const oF = gp(jF.timestamp - jF.decodeTimestamp, FF.timescale),
            vF = gp(jF.duration, FF.timescale);
          if (null !== FF.lastTimescaleUnits) {
            (0, tF.K)(FF.lastSample);
            const pF = gp(jF.decodeTimestamp, FF.timescale, !1),
              HF = Math.round(pF - FF.lastTimescaleUnits);
            if ((0, tF.K)(HF >= 0), FF.lastTimescaleUnits += HF, FF.lastSample.timescaleUnitsToNextSample = HF, !this.isFragmented) {
              let jF = (0, tF.nc)(FF.timeToSampleTable);
              if ((0, tF.K)(jF), 1 === jF.sampleCount) {
                jF.sampleDelta = HF;
                const pF = FF.timeToSampleTable[FF.timeToSampleTable.length - 2];
                pF && pF.sampleDelta === HF && (pF.sampleCount++, FF.timeToSampleTable.pop(), jF = pF)
              } else jF.sampleDelta !== HF && (jF.sampleCount--, FF.timeToSampleTable.push(jF = {
                sampleCount: 1,
                sampleDelta: HF
              }));
              jF.sampleDelta === vF ? jF.sampleCount++ : FF.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: vF
              });
              const pF = (0, tF.nc)(FF.compositionTimeOffsetTable);
              (0, tF.K)(pF), pF.sampleCompositionTimeOffset === oF ? pF.sampleCount++ : FF.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: oF
              })
            }
          } else FF.lastTimescaleUnits = gp(jF.decodeTimestamp, FF.timescale, !1), this.isFragmented || (FF.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: vF
          }), FF.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: oF
          }));
          FF.lastSample = jF
        }
        if (FF.timestampProcessingQueue.length = 0, (0, tF.K)(FF.lastSample), (0, tF.K)(null !== FF.lastTimescaleUnits), void 0 !== jF && 0 === FF.lastSample.timescaleUnitsToNextSample) {
          (0, tF.K)("key" === jF.type);
          const pF = gp(jF.timestamp, FF.timescale, !1),
            HF = Math.round(pF - FF.lastTimescaleUnits);
          FF.lastSample.timescaleUnitsToNextSample = HF
        }
      }
      async registerSample(FF, jF) {
        "key" === jF.type && this.processTimestamps(FF, jF), FF.timestampProcessingQueue.push(jF), this.isFragmented ? (FF.sampleQueue.push(jF), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(FF, jF) : await this.addSampleToTrack(FF, jF)
      }
      async addSampleToTrack(FF, jF) {
        if (!this.isFragmented && (FF.samples.push(jF), "reserve" === this.fastStart)) {
          const jF = FF.track.metadata.maximumPacketCount;
          if ((0, tF.K)(void 0 !== jF), FF.samples.length > jF) throw new Error(`Track #${FF.track.id} has already reached the maximum packet count (${jF}). Either add less packets or increase the maximum packet count.`)
        }
        let pF = !1;
        if (FF.currentChunk) {
          FF.currentChunk.startTimestamp = Math.min(FF.currentChunk.startTimestamp, jF.timestamp);
          const HF = jF.timestamp - FF.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const oF = this.trackDatas.every((pF => {
              if (FF === pF) return "key" === jF.type;
              const HF = pF.sampleQueue[0];
              return HF ? "key" === HF.type : pF.closed
            }));
            HF >= this.minimumFragmentDuration && oF && jF.timestamp > this.maxWrittenTimestamp && (pF = !0, await this.finalizeFragment())
          } else pF = HF >= .5
        } else pF = !0;
        pF && (FF.currentChunk && await this.finalizeCurrentChunk(FF), FF.currentChunk = {
          startTimestamp: jF.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, tF.K)(FF.currentChunk), FF.currentChunk.samples.push(jF), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, jF.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, jF.timestamp + jF.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, jF.timestamp))
      }
      async finalizeCurrentChunk(FF) {
        if ((0, tF.K)(!this.isFragmented), (0, tF.K)(this.writer), !FF.currentChunk) return;
        FF.finalizedChunks.push(FF.currentChunk), this.finalizedChunks.push(FF.currentChunk);
        let jF = FF.currentChunk.samples.length;
        if ("audio" === FF.type && FF.info.requiresPcmTransformation && (jF = FF.currentChunk.samples.reduce(((jF, pF) => jF + gp(pF.duration, FF.timescale)), 0)), 0 !== FF.compactlyCodedChunkTable.length && (0, tF.nc)(FF.compactlyCodedChunkTable).samplesPerChunk === jF || FF.compactlyCodedChunkTable.push({
            firstChunk: FF.finalizedChunks.length,
            samplesPerChunk: jF
          }), "in-memory" !== this.fastStart) {
          FF.currentChunk.offset = this.writer.getPos();
          for (const jF of FF.currentChunk.samples)(0, tF.K)(jF.data), this.writer.write(jF.data), jF.data = null;
          await this.writer.flush()
        } else FF.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, tF.K)(this.isFragmented), FF || this.allTracksAreKnown()) FF: for (;;) {
          let jF = null,
            pF = 1 / 0;
          for (const oF of this.trackDatas) {
            if (!FF && 0 === oF.sampleQueue.length && !oF.closed) break FF;
            oF.sampleQueue.length > 0 && oF.sampleQueue[0].timestamp < pF && (jF = oF, pF = oF.sampleQueue[0].timestamp)
          }
          if (!jF) break;
          const HF = jF.sampleQueue.shift();
          await this.addSampleToTrack(jF, HF)
        }
      }
      async finalizeFragment() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, tF.K)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const FF = this.initBoxWriter ?? this.boxWriter;
          (0, tF.K)(FF), this.formatOptions.onMoov && FF.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const jF = UF(this);
          if (FF.writeBox(jF), this.formatOptions.onMoov) {
            const {
              data: jF,
              start: pF
            } = FF.writer.stopTrackingWrites();
            this.formatOptions.onMoov(jF, pF)
          }
          if (this.isCmaf) {
            (0, tF.K)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new RF(this.writer);
            const FF = this.boxWriter.measureBox(nF()),
              jF = this.boxWriter.measureBox(BF(this, 0));
            this.segmentHeaderSize = FF + jF, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, tF.K)(this.writer), (0, tF.K)(this.boxWriter);
        const jF = this.trackDatas.filter((FF => FF.currentChunk));
        if (0 === jF.length) return void(FF && await this.writer.flush());
        const pF = this.nextFragmentNumber++,
          HF = xj(pF, jF),
          oF = this.writer.getPos(),
          vF = oF + this.boxWriter.measureBox(HF);
        let WF = vF + 8,
          KF = 1 / 0;
        for (let iF = 0; iF < jF.length; iF++) {
          const FF = jF[iF];
          (0, tF.K)(FF.currentChunk), (0, tF.K)(null !== FF.startTimestampOffset), FF.currentChunk.offset = WF, FF.currentChunk.moofOffset = oF, FF.currentChunk.trafIndex = iF, FF.currentChunk.startTimestamp -= FF.startTimestampOffset;
          for (const jF of FF.currentChunk.samples) WF += jF.size, jF.timestamp -= FF.startTimestampOffset, jF.decodeTimestamp -= FF.startTimestampOffset;
          KF = Math.min(KF, FF.currentChunk.startTimestamp)
        }
        const zF = WF - vF,
          CF = zF >= 2 ** 32;
        if (CF)
          for (const tF of jF) tF.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const qF = xj(pF, jF);
        if (this.boxWriter.writeBox(qF), this.formatOptions.onMoof) {
          const {
            data: FF,
            start: jF
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(FF, jF, KF)
        }(0, tF.K)(this.writer.getPos() === vF), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const gF = AF(CF);
        gF.size = zF, this.boxWriter.writeBox(gF), this.writer.seek(vF + (CF ? 16 : 8));
        for (const tF of jF)
          for (const FF of tF.currentChunk.samples) this.writer.write(FF.data), FF.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: FF,
            start: jF
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(FF, jF)
        }
        for (const tF of jF) tF.finalizedChunks.push(tF.currentChunk), this.finalizedChunks.push(tF.currentChunk), tF.currentChunk = null;
        FF && await this.writer.flush()
      }
      async registerSampleFastStartReserve(FF, jF) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(FF, jF)) : FF.sampleQueue.push(jF)
      }
      async createFastStartReserveMdat() {
        (0, tF.K)(this.writer), (0, tF.K)(this.boxWriter), this.ensureOneEnabledTrack();
        const FF = UF(this),
          jF = this.boxWriter.measureBox(FF) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, tF.K)(null !== this.ftypSize), this.writer.seek(this.ftypSize + jF), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = AF(!0), this.boxWriter.writeBox(this.mdat);
        for (const pF of this.trackDatas) {
          for (const FF of pF.sampleQueue) await this.addSampleToTrack(pF, FF);
          pF.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, tF.K)("reserve" === this.fastStart);
        let FF = 0;
        for (const jF of this.trackDatas) {
          const pF = jF.track.metadata.maximumPacketCount;
          (0, tF.K)(void 0 !== pF), FF += 8 * Math.ceil(2 / 3 * pF), FF += 4 * pF, FF += 8 * Math.ceil(2 / 3 * pF), FF += 12 * Math.ceil(2 / 3 * pF), FF += 4 * pF, FF += 8 * pF
        }
        return FF
      }
      async onTrackClose(FF) {
        const jF = await this.mutex.acquire(),
          pF = this.trackDatas.find((jF => jF.track === FF));
        pF && (pF.closed = !0, "subtitle" === pF.type && "webvtt" === FF.source._codec && await this.processWebVTTCues(pF, 1 / 0), this.processTimestamps(pF)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), jF()
      }
      ensureOneEnabledTrack() {
        for (const FF of ["video", "audio", "subtitle"]) {
          const jF = this.trackDatas.filter((jF => jF.type === FF));
          if (0 === jF.length) continue;
          if (!jF.some((FF => !1 !== FF.track.metadata.disposition?.default))) {
            const FF = jF[0];
            FF.track.metadata.disposition = {
              ...FF.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, tF.K)(this.isFragmented);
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
        for (const pF of this.trackDatas) pF.closed = !0, "subtitle" === pF.type && "webvtt" === pF.track.source._codec && await this.processWebVTTCues(pF, 1 / 0), this.processTimestamps(pF);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const pF of this.trackDatas) {
            await this.finalizeCurrentChunk(pF);
            const FF = ip(pF);
            if (FF > 0) {
              let jF = 0;
              for (const FF of pF.samples) jF += FF.size;
              pF.avgBitrate = Math.round(8 * jF / FF)
            } else pF.avgBitrate = 0;
            let jF = 0,
              HF = 0,
              oF = 0;
            for (let vF = 0; vF < pF.samples.length; vF++) {
              const FF = pF.samples[vF];
              for (HF += FF.size; FF.decodeTimestamp - pF.samples[jF].decodeTimestamp >= 1;) HF -= pF.samples[jF].size, jF++;
              oF = Math.max(oF, HF)
            }
            if (pF.maxBitrate = 8 * oF, null !== pF.startTimestampOffset)
              for (let vF = 0; vF < pF.samples.length; vF++) {
                const FF = pF.samples[vF];
                FF.timestamp -= pF.startTimestampOffset, FF.decodeTimestamp -= pF.startTimestampOffset
              }
          }
        if ((0, tF.K)(this.writer), (0, tF.K)(this.boxWriter), "in-memory" === this.fastStart) {
          let FF;
          this.mdat = AF(!1);
          for (let pF = 0; pF < 2; pF++) {
            const jF = UF(this),
              pF = this.boxWriter.measureBox(jF);
            FF = this.boxWriter.measureBox(this.mdat);
            let HF = this.writer.getPos() + pF + FF;
            for (const oF of this.finalizedChunks) {
              oF.offset = HF;
              for (const {
                  data: jF
                }
                of oF.samples)(0, tF.K)(jF), HF += jF.byteLength, FF += jF.byteLength
            }
            if (HF < 2 ** 32) break;
            FF >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const jF = UF(this);
          if (this.boxWriter.writeBox(jF), this.formatOptions.onMoov) {
            const {
              data: FF,
              start: jF
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(FF, jF)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = FF, this.boxWriter.writeBox(this.mdat);
          for (const pF of this.finalizedChunks)
            for (const FF of pF.samples)(0, tF.K)(FF.data), this.writer.write(FF.data), FF.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: FF,
              start: jF
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(FF, jF)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const FF = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(nF()), this.boxWriter.writeBox(BF(this, FF))
          } else {
            const FF = this.writer.getPos(),
              pF = (jF = this.trackDatas, EF("mfra", void 0, [...jF.map(Bj), Aj()]));
            this.boxWriter.writeBox(pF);
            const HF = this.writer.getPos() - FF;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(HF)
          }
        else {
          (0, tF.K)(this.mdat);
          const FF = this.boxWriter.offsets.get(this.mdat);
          (0, tF.K)(void 0 !== FF);
          const jF = this.writer.getPos() - FF;
          if (this.mdat.size = jF, this.mdat.largeSize = jF >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: FF,
              start: jF
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(FF, jF)
          }
          const pF = UF(this);
          if ("reserve" === this.fastStart) {
            (0, tF.K)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(pF);
            const FF = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: FF
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(pF);
          if (this.formatOptions.onMoov) {
            const {
              data: FF,
              start: jF
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(FF, jF)
          }
        }
        var jF;
        FF()
      }
    }
    class sp {
      constructor(FF) {
        this.value = FF
      }
    }
    class Zp {
      constructor(FF) {
        this.value = FF
      }
    }
    class yp {
      constructor(FF) {
        this.value = FF
      }
    }
    class Jp {
      constructor(FF) {
        this.value = FF
      }
    }
    var Rp;
    ! function(FF) {
      FF[FF.EBML = 440786851] = "EBML", FF[FF.EBMLVersion = 17030] = "EBMLVersion", FF[FF.EBMLReadVersion = 17143] = "EBMLReadVersion", FF[FF.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", FF[FF.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", FF[FF.DocType = 17026] = "DocType", FF[FF.DocTypeVersion = 17031] = "DocTypeVersion", FF[FF.DocTypeReadVersion = 17029] = "DocTypeReadVersion", FF[FF.Void = 236] = "Void", FF[FF.Segment = 408125543] = "Segment", FF[FF.SeekHead = 290298740] = "SeekHead", FF[FF.Seek = 19899] = "Seek", FF[FF.SeekID = 21419] = "SeekID", FF[FF.SeekPosition = 21420] = "SeekPosition", FF[FF.Duration = 17545] = "Duration", FF[FF.Info = 357149030] = "Info", FF[FF.TimestampScale = 2807729] = "TimestampScale", FF[FF.MuxingApp = 19840] = "MuxingApp", FF[FF.WritingApp = 22337] = "WritingApp", FF[FF.Tracks = 374648427] = "Tracks", FF[FF.TrackEntry = 174] = "TrackEntry", FF[FF.TrackNumber = 215] = "TrackNumber", FF[FF.TrackUID = 29637] = "TrackUID", FF[FF.TrackType = 131] = "TrackType", FF[FF.FlagEnabled = 185] = "FlagEnabled", FF[FF.FlagDefault = 136] = "FlagDefault", FF[FF.FlagForced = 21930] = "FlagForced", FF[FF.FlagOriginal = 21934] = "FlagOriginal", FF[FF.FlagHearingImpaired = 21931] = "FlagHearingImpaired", FF[FF.FlagVisualImpaired = 21932] = "FlagVisualImpaired", FF[FF.FlagCommentary = 21935] = "FlagCommentary", FF[FF.FlagLacing = 156] = "FlagLacing", FF[FF.Name = 21358] = "Name", FF[FF.Language = 2274716] = "Language", FF[FF.LanguageBCP47 = 2274717] = "LanguageBCP47", FF[FF.CodecID = 134] = "CodecID", FF[FF.CodecPrivate = 25506] = "CodecPrivate", FF[FF.CodecDelay = 22186] = "CodecDelay", FF[FF.SeekPreRoll = 22203] = "SeekPreRoll", FF[FF.DefaultDuration = 2352003] = "DefaultDuration", FF[FF.Video = 224] = "Video", FF[FF.PixelWidth = 176] = "PixelWidth", FF[FF.PixelHeight = 186] = "PixelHeight", FF[FF.DisplayWidth = 21680] = "DisplayWidth", FF[FF.DisplayHeight = 21690] = "DisplayHeight", FF[FF.DisplayUnit = 21682] = "DisplayUnit", FF[FF.AlphaMode = 21440] = "AlphaMode", FF[FF.Audio = 225] = "Audio", FF[FF.SamplingFrequency = 181] = "SamplingFrequency", FF[FF.Channels = 159] = "Channels", FF[FF.BitDepth = 25188] = "BitDepth", FF[FF.SimpleBlock = 163] = "SimpleBlock", FF[FF.BlockGroup = 160] = "BlockGroup", FF[FF.Block = 161] = "Block", FF[FF.BlockAdditions = 30113] = "BlockAdditions", FF[FF.BlockMore = 166] = "BlockMore", FF[FF.BlockAdditional = 165] = "BlockAdditional", FF[FF.BlockAddID = 238] = "BlockAddID", FF[FF.BlockDuration = 155] = "BlockDuration", FF[FF.ReferenceBlock = 251] = "ReferenceBlock", FF[FF.Cluster = 524531317] = "Cluster", FF[FF.Timestamp = 231] = "Timestamp", FF[FF.Cues = 475249515] = "Cues", FF[FF.CuePoint = 187] = "CuePoint", FF[FF.CueTime = 179] = "CueTime", FF[FF.CueTrackPositions = 183] = "CueTrackPositions", FF[FF.CueTrack = 247] = "CueTrack", FF[FF.CueClusterPosition = 241] = "CueClusterPosition", FF[FF.Colour = 21936] = "Colour", FF[FF.MatrixCoefficients = 21937] = "MatrixCoefficients", FF[FF.TransferCharacteristics = 21946] = "TransferCharacteristics", FF[FF.Primaries = 21947] = "Primaries", FF[FF.Range = 21945] = "Range", FF[FF.Projection = 30320] = "Projection", FF[FF.ProjectionType = 30321] = "ProjectionType", FF[FF.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", FF[FF.ProjectionPosePitch = 30324] = "ProjectionPosePitch", FF[FF.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", FF[FF.Attachments = 423732329] = "Attachments", FF[FF.AttachedFile = 24999] = "AttachedFile", FF[FF.FileDescription = 18046] = "FileDescription", FF[FF.FileName = 18030] = "FileName", FF[FF.FileMediaType = 18016] = "FileMediaType", FF[FF.FileData = 18012] = "FileData", FF[FF.FileUID = 18094] = "FileUID", FF[FF.Chapters = 272869232] = "Chapters", FF[FF.Tags = 307544935] = "Tags", FF[FF.Tag = 29555] = "Tag", FF[FF.Targets = 25536] = "Targets", FF[FF.TargetTypeValue = 26826] = "TargetTypeValue", FF[FF.TargetType = 25546] = "TargetType", FF[FF.TagTrackUID = 25541] = "TagTrackUID", FF[FF.TagEditionUID = 25545] = "TagEditionUID", FF[FF.TagChapterUID = 25540] = "TagChapterUID", FF[FF.TagAttachmentUID = 25542] = "TagAttachmentUID", FF[FF.SimpleTag = 26568] = "SimpleTag", FF[FF.TagName = 17827] = "TagName", FF[FF.TagLanguage = 17530] = "TagLanguage", FF[FF.TagString = 17543] = "TagString", FF[FF.TagBinary = 17541] = "TagBinary", FF[FF.ContentEncodings = 28032] = "ContentEncodings", FF[FF.ContentEncoding = 25152] = "ContentEncoding", FF[FF.ContentEncodingOrder = 20529] = "ContentEncodingOrder", FF[FF.ContentEncodingScope = 20530] = "ContentEncodingScope", FF[FF.ContentCompression = 20532] = "ContentCompression", FF[FF.ContentCompAlgo = 16980] = "ContentCompAlgo", FF[FF.ContentCompSettings = 16981] = "ContentCompSettings", FF[FF.ContentEncryption = 20533] = "ContentEncryption"
    }(Rp || (Rp = {}));
    Rp.EBML, Rp.Segment, Rp.SeekHead, Rp.Info, Rp.Cluster, Rp.Tracks, Rp.Cues, Rp.Attachments, Rp.Chapters, Rp.Tags;
    const Dp = FF => FF < 256 ? 1 : FF < 65536 ? 2 : FF < 1 << 24 ? 3 : FF < 2 ** 32 ? 4 : FF < 2 ** 40 ? 5 : 6,
      hp = FF => FF < 256n ? 1 : FF < 65536n ? 2 : FF < 1n << 24n ? 3 : FF < 1n << 32n ? 4 : FF < 1n << 40n ? 5 : FF < 1n << 48n ? 6 : FF < 1n << 56n ? 7 : 8,
      bp = FF => FF >= -64 && FF < 64 ? 1 : FF >= -8192 && FF < 8192 ? 2 : FF >= -1048576 && FF < 1 << 20 ? 3 : FF >= -(1 << 27) && FF < 1 << 27 ? 4 : FF >= -(2 ** 34) && FF < 2 ** 34 ? 5 : 6;
    class Op {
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
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dp(FF),
          pF = 0;
        switch (jF) {
          case 6:
            this.helperView.setUint8(pF++, FF / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(pF++, FF / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(pF++, FF >> 24);
          case 3:
            this.helperView.setUint8(pF++, FF >> 16);
          case 2:
            this.helperView.setUint8(pF++, FF >> 8);
          case 1:
            this.helperView.setUint8(pF++, FF);
            break;
          default:
            throw new Error("Bad unsigned int size " + jF)
        }
        this.writer.write(this.helper.subarray(0, pF))
      }
      writeUnsignedBigInt(FF) {
        let jF = 0;
        for (let pF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hp(FF)) - 1; pF >= 0; pF--) this.helperView.setUint8(jF++, Number(FF >> BigInt(8 * pF) & 0xffn));
        this.writer.write(this.helper.subarray(0, jF))
      }
      writeSignedInt(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bp(FF);
        FF < 0 && (FF += 2 ** (8 * jF)), this.writeUnsignedInt(FF, jF)
      }
      writeVarInt(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (FF => {
            if (FF < 127) return 1;
            if (FF < 16383) return 2;
            if (FF < 2097151) return 3;
            if (FF < 268435455) return 4;
            if (FF < 2 ** 35 - 1) return 5;
            if (FF < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + FF)
          })(FF),
          pF = 0;
        switch (jF) {
          case 1:
            this.helperView.setUint8(pF++, 128 | FF);
            break;
          case 2:
            this.helperView.setUint8(pF++, 64 | FF >> 8), this.helperView.setUint8(pF++, FF);
            break;
          case 3:
            this.helperView.setUint8(pF++, 32 | FF >> 16), this.helperView.setUint8(pF++, FF >> 8), this.helperView.setUint8(pF++, FF);
            break;
          case 4:
            this.helperView.setUint8(pF++, 16 | FF >> 24), this.helperView.setUint8(pF++, FF >> 16), this.helperView.setUint8(pF++, FF >> 8), this.helperView.setUint8(pF++, FF);
            break;
          case 5:
            this.helperView.setUint8(pF++, 8 | FF / 2 ** 32 & 7), this.helperView.setUint8(pF++, FF >> 24), this.helperView.setUint8(pF++, FF >> 16), this.helperView.setUint8(pF++, FF >> 8), this.helperView.setUint8(pF++, FF);
            break;
          case 6:
            this.helperView.setUint8(pF++, 4 | FF / 2 ** 40 & 3), this.helperView.setUint8(pF++, FF / 2 ** 32 | 0), this.helperView.setUint8(pF++, FF >> 24), this.helperView.setUint8(pF++, FF >> 16), this.helperView.setUint8(pF++, FF >> 8), this.helperView.setUint8(pF++, FF);
            break;
          default:
            throw new Error("Bad EBML varint size " + jF)
        }
        this.writer.write(this.helper.subarray(0, pF))
      }
      writeAsciiString(FF) {
        this.writer.write(new Uint8Array(FF.split("").map((FF => FF.charCodeAt(0)))))
      }
      writeEBML(FF) {
        if (null !== FF)
          if (FF instanceof Uint8Array) this.writer.write(FF);
          else if (Array.isArray(FF))
          for (const jF of FF) this.writeEBML(jF);
        else if (this.offsets.set(FF, this.writer.getPos()), this.writeUnsignedInt(FF.id), Array.isArray(FF.data)) {
          const jF = this.writer.getPos(),
            pF = -1 === FF.size ? 1 : FF.size ?? 4; - 1 === FF.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + pF);
          const HF = this.writer.getPos();
          if (this.dataOffsets.set(FF, HF), this.writeEBML(FF.data), -1 !== FF.size) {
            const FF = this.writer.getPos() - HF,
              oF = this.writer.getPos();
            this.writer.seek(jF), this.writeVarInt(FF, pF), this.writer.seek(oF)
          }
        } else if ("number" === typeof FF.data) {
          const jF = FF.size ?? Dp(FF.data);
          this.writeVarInt(jF), this.writeUnsignedInt(FF.data, jF)
        } else if ("bigint" === typeof FF.data) {
          const jF = FF.size ?? hp(FF.data);
          this.writeVarInt(jF), this.writeUnsignedBigInt(FF.data, jF)
        } else if ("string" === typeof FF.data) this.writeVarInt(FF.data.length), this.writeAsciiString(FF.data);
        else if (FF.data instanceof Uint8Array) this.writeVarInt(FF.data.byteLength, FF.size), this.writer.write(FF.data);
        else if (FF.data instanceof sp) this.writeVarInt(4), this.writeFloat32(FF.data.value);
        else if (FF.data instanceof Zp) this.writeVarInt(8), this.writeFloat64(FF.data.value);
        else if (FF.data instanceof yp) {
          const jF = FF.size ?? bp(FF.data.value);
          this.writeVarInt(jF), this.writeSignedInt(FF.data.value, jF)
        } else if (FF.data instanceof Jp) {
          const jF = tF.hd.encode(FF.data.value);
          this.writeVarInt(jF.length), this.writer.write(jF)
        } else(0, tF.J)(FF.data)
      }
    }
    const Yp = {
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
    const Xp = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class Qp extends lF {
      constructor(FF, jF) {
        super(FF), this.trackDatas = [], this.allTracksKnown = (0, tF.Hc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = jF
      }
      async start() {
        const FF = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new Op(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const jF of this.output.tracks) jF.isVideoTrack() && jF.metadata.decoderConfig ? this.getVideoTrackData(jF, jF.metadata.primingPacket ?? null, {
          decoderConfig: jF.metadata.decoderConfig
        }) : jF.isAudioTrack() && jF.metadata.decoderConfig && this.getAudioTrackData(jF, jF.metadata.primingPacket ?? null, {
          decoderConfig: jF.metadata.decoderConfig
        });
        FF()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const FF = {
          id: Rp.EBML,
          data: [{
            id: Rp.EBMLVersion,
            data: 1
          }, {
            id: Rp.EBMLReadVersion,
            data: 1
          }, {
            id: Rp.EBMLMaxIDLength,
            data: 4
          }, {
            id: Rp.EBMLMaxSizeLength,
            data: 8
          }, {
            id: Rp.DocType,
            data: this.format instanceof np ? "webm" : "matroska"
          }, {
            id: Rp.DocTypeVersion,
            data: 4
          }, {
            id: Rp.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(FF), this.format._options.onEbmlHeader) {
          const {
            data: FF,
            start: jF
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(FF, jF)
        }
      }
      maybeCreateSeekHead(FF) {
        if (this.format._options.appendOnly) return;
        const jF = new Uint8Array([28, 83, 187, 107]),
          pF = new Uint8Array([21, 73, 169, 102]),
          HF = new Uint8Array([22, 84, 174, 107]),
          oF = new Uint8Array([25, 65, 164, 105]),
          vF = new Uint8Array([18, 84, 195, 103]),
          WF = {
            id: Rp.SeekHead,
            data: [{
              id: Rp.Seek,
              data: [{
                id: Rp.SeekID,
                data: pF
              }, {
                id: Rp.SeekPosition,
                size: 5,
                data: FF ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: Rp.Seek,
              data: [{
                id: Rp.SeekID,
                data: HF
              }, {
                id: Rp.SeekPosition,
                size: 5,
                data: FF ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: Rp.Seek,
              data: [{
                id: Rp.SeekID,
                data: oF
              }, {
                id: Rp.SeekPosition,
                size: 5,
                data: FF ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: Rp.Seek,
              data: [{
                id: Rp.SeekID,
                data: vF
              }, {
                id: Rp.SeekPosition,
                size: 5,
                data: FF ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: Rp.Seek,
              data: [{
                id: Rp.SeekID,
                data: jF
              }, {
                id: Rp.SeekPosition,
                size: 5,
                data: FF ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = WF
      }
      createSegmentInfo() {
        const FF = {
          id: Rp.Duration,
          data: new Zp(0)
        };
        this.segmentDuration = FF;
        const jF = {
          id: Rp.Info,
          data: [{
            id: Rp.TimestampScale,
            data: 1e6
          }, {
            id: Rp.MuxingApp,
            data: JF.b
          }, {
            id: Rp.WritingApp,
            data: JF.b
          }, this.format._options.appendOnly ? null : FF]
        };
        this.segmentInfo = jF
      }
      createTracks() {
        const FF = {
          id: Rp.Tracks,
          data: []
        };
        this.tracksElement = FF;
        for (const jF of this.trackDatas) {
          let pF = Yp[jF.track.source._codec];
          (0, tF.K)(pF), "audio" === jF.type && "dts" === jF.track.source._codec && ("dtse" === jF.info.decoderConfig.codec ? pF = "A_DTS/EXPRESS" : "dtsl" === jF.info.decoderConfig.codec && (pF = "A_DTS/LOSSLESS"));
          let HF = 0;
          if ("audio" === jF.type && "opus" === jF.track.source._codec) {
            HF = 8e7;
            const FF = jF.info.decoderConfig.description;
            if (FF) {
              const jF = (0, tF.pd)(FF),
                pF = (0, sF.fb)(jF);
              HF = Math.round(pF.preSkip / oF.i * 1e9)
            }
          }
          FF.data.push({
            id: Rp.TrackEntry,
            data: [{
              id: Rp.TrackNumber,
              data: jF.track.id
            }, {
              id: Rp.TrackUID,
              data: jF.track.id
            }, {
              id: Rp.TrackType,
              data: Xp[jF.type]
            }, !1 === jF.track.metadata.disposition?.default ? {
              id: Rp.FlagDefault,
              data: 0
            } : null, jF.track.metadata.disposition?.forced ? {
              id: Rp.FlagForced,
              data: 1
            } : null, jF.track.metadata.disposition?.hearingImpaired ? {
              id: Rp.FlagHearingImpaired,
              data: 1
            } : null, jF.track.metadata.disposition?.visuallyImpaired ? {
              id: Rp.FlagVisualImpaired,
              data: 1
            } : null, jF.track.metadata.disposition?.original ? {
              id: Rp.FlagOriginal,
              data: 1
            } : null, jF.track.metadata.disposition?.commentary ? {
              id: Rp.FlagCommentary,
              data: 1
            } : null, {
              id: Rp.FlagLacing,
              data: 0
            }, {
              id: Rp.Language,
              data: jF.track.metadata.languageCode ?? tF.D
            }, {
              id: Rp.CodecID,
              data: pF
            }, jF.codecPrivate ? {
              id: Rp.CodecPrivate,
              data: (0, tF.pd)(jF.codecPrivate)
            } : null, HF > 0 ? {
              id: Rp.SeekPreRoll,
              data: HF
            } : null, void 0 !== jF.track.metadata.name ? {
              id: Rp.Name,
              data: new Jp(jF.track.metadata.name)
            } : null, "video" === jF.type ? this.videoSpecificTrackInfo(jF) : null, "audio" === jF.type ? this.audioSpecificTrackInfo(jF) : null, "subtitle" === jF.type ? this.subtitleSpecificTrackInfo(jF) : null]
          })
        }
      }
      videoSpecificTrackInfo(FF) {
        const {
          frameRate: jF,
          transformationMatrix: pF
        } = FF.track.metadata, HF = [jF ? {
          id: Rp.DefaultDuration,
          data: 1e9 / jF
        } : null];
        let oF, vF, WF;
        if (pF) {
          oF = (0, tF.ob)(pF);
          const FF = (0, tF.yc)((0, tF.Mc)(-oF), pF);
          vF = Math.sign(FF[0]), WF = Math.sign(FF[4]), -1 === WF && (WF = 1, vF = -vF, oF = (0, tF.zc)(oF + 180))
        } else oF = FF.track.metadata.rotation ?? 0, vF = FF.track.metadata.flip ? -1 : 1, WF = 1;
        const KF = oF ? (0, tF.zc)(-1 === vF ? oF : -oF) : 0,
          zF = Math.round(Math.acos(vF) * tF.q),
          CF = Math.round(Math.acos(WF) * tF.q),
          qF = !!FF.info.aspectRatio && FF.info.aspectRatio.num * FF.info.height !== FF.info.aspectRatio.den * FF.info.width,
          gF = FF.info.decoderConfig.colorSpace,
          iF = {
            id: Rp.Video,
            data: [{
              id: Rp.PixelWidth,
              data: FF.info.width
            }, {
              id: Rp.PixelHeight,
              data: FF.info.height
            }, qF ? {
              id: Rp.DisplayWidth,
              data: FF.info.aspectRatio.num
            } : null, qF ? {
              id: Rp.DisplayHeight,
              data: FF.info.aspectRatio.den
            } : null, qF ? {
              id: Rp.DisplayUnit,
              data: 3
            } : null, FF.info.alphaMode ? {
              id: Rp.AlphaMode,
              data: 1
            } : null, (0, tF.fb)(gF) ? null : {
              id: Rp.Colour,
              data: [{
                id: Rp.MatrixCoefficients,
                data: null != gF?.matrix ? tF.o[gF.matrix] : 2
              }, {
                id: Rp.TransferCharacteristics,
                data: null != gF?.transfer ? tF.v[gF.transfer] : 2
              }, {
                id: Rp.Primaries,
                data: null != gF?.primaries ? tF.h[gF.primaries] : 2
              }, {
                id: Rp.Range,
                data: null != gF?.fullRange ? gF.fullRange ? 2 : 1 : 0
              }]
            }, KF || zF || CF ? {
              id: Rp.Projection,
              data: [{
                id: Rp.ProjectionType,
                data: 0
              }, zF ? {
                id: Rp.ProjectionPoseYaw,
                data: new sp(zF)
              } : null, CF ? {
                id: Rp.ProjectionPosePitch,
                data: new sp(CF)
              } : null, KF ? {
                id: Rp.ProjectionPoseRoll,
                data: new sp((KF + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return HF.push(iF), HF
      }
      audioSpecificTrackInfo(FF) {
        const jF = oF.k.includes(FF.track.source._codec) ? (0, oF.R)(FF.track.source._codec) : null;
        return [{
          id: Rp.Audio,
          data: [{
            id: Rp.SamplingFrequency,
            data: new sp(FF.info.sampleRate)
          }, {
            id: Rp.Channels,
            data: FF.info.numberOfChannels
          }, jF ? {
            id: Rp.BitDepth,
            data: 8 * jF.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(FF) {
        return []
      }
      maybeCreateTags() {
        const FF = [],
          jF = (jF, pF) => {
            FF.push({
              id: Rp.SimpleTag,
              data: [{
                id: Rp.TagName,
                data: new Jp(jF)
              }, "string" === typeof pF ? {
                id: Rp.TagString,
                data: new Jp(pF)
              } : {
                id: Rp.TagBinary,
                data: pF
              }]
            })
          },
          pF = this.output._metadataTags,
          HF = new Set;
        for (const {
            key: oF,
            value: vF
          }
          of(0, tF.mc)(pF)) switch (oF) {
          case "title":
            jF("TITLE", vF), HF.add("TITLE");
            break;
          case "description":
            jF("DESCRIPTION", vF), HF.add("DESCRIPTION");
            break;
          case "artist":
            jF("ARTIST", vF), HF.add("ARTIST");
            break;
          case "album":
            jF("ALBUM", vF), HF.add("ALBUM");
            break;
          case "albumArtist":
            jF("ALBUM_ARTIST", vF), HF.add("ALBUM_ARTIST");
            break;
          case "genre":
            jF("GENRE", vF), HF.add("GENRE");
            break;
          case "beatsPerMinute":
            jF("BPM", vF.toString()), HF.add("BPM");
            break;
          case "comment":
            jF("COMMENT", vF), HF.add("COMMENT");
            break;
          case "lyrics":
            jF("LYRICS", vF), HF.add("LYRICS");
            break;
          case "date":
            jF("DATE", vF.toISOString().slice(0, 10)), HF.add("DATE");
            break;
          case "trackNumber":
            jF("PART_NUMBER", void 0 !== pF.tracksTotal ? `${vF}/${pF.tracksTotal}` : vF.toString()), HF.add("PART_NUMBER");
            break;
          case "discNumber":
            jF("DISC", void 0 !== pF.discsTotal ? `${vF}/${pF.discsTotal}` : vF.toString()), HF.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, tF.J)(oF)
        }
        if (pF.raw)
          for (const oF in pF.raw) {
            const FF = pF.raw[oF];
            null == FF || HF.has(oF) || ("string" === typeof FF || FF instanceof Uint8Array) && jF(oF, FF)
          }
        0 !== FF.length && (this.tagsElement = {
          id: Rp.Tags,
          data: [{
            id: Rp.Tag,
            data: [{
              id: Rp.Targets,
              data: [{
                id: Rp.TargetTypeValue,
                data: 50
              }, {
                id: Rp.TargetType,
                data: "MOVIE"
              }]
            }, ...FF]
          }]
        })
      }
      maybeCreateAttachments() {
        const FF = this.output._metadataTags,
          jF = [],
          pF = new Set,
          HF = FF.images ?? [];
        for (const oF of HF) {
          let FF, HF = oF.name;
          if (void 0 === HF) {
            HF = ("coverFront" === oF.kind ? "cover" : "coverBack" === oF.kind ? "back" : "image") + ((0, tF.zb)(oF.mimeType) ?? "")
          }
          for (;;) {
            FF = 0n;
            for (let jF = 0; jF < 8; jF++) FF <<= 8n, FF |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== FF && !pF.has(FF)) break
          }
          pF.add(FF), jF.push({
            id: Rp.AttachedFile,
            data: [void 0 !== oF.description ? {
              id: Rp.FileDescription,
              data: new Jp(oF.description)
            } : null, {
              id: Rp.FileName,
              data: new Jp(HF)
            }, {
              id: Rp.FileMediaType,
              data: oF.mimeType
            }, {
              id: Rp.FileData,
              data: oF.data
            }, {
              id: Rp.FileUID,
              data: FF
            }]
          })
        }
        for (const [oF, vF] of Object.entries(FF.raw ?? {})) {
          if (!(vF instanceof iF.b)) continue;
          /^\d+$/.test(oF) && (HF.find((FF => FF.mimeType === vF.mimeType && (0, tF.sd)(FF.data, vF.data))) || jF.push({
            id: Rp.AttachedFile,
            data: [void 0 !== vF.description ? {
              id: Rp.FileDescription,
              data: new Jp(vF.description)
            } : null, {
              id: Rp.FileName,
              data: new Jp(vF.name ?? "")
            }, {
              id: Rp.FileMediaType,
              data: vF.mimeType ?? ""
            }, {
              id: Rp.FileData,
              data: vF.data
            }, {
              id: Rp.FileUID,
              data: BigInt(oF)
            }]
          }))
        }
        0 !== jF.length && (this.attachmentsElement = {
          id: Rp.Attachments,
          data: jF
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const FF = {
          id: Rp.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = FF, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(FF), this.format._options.onSegmentHeader) {
          const {
            data: FF,
            start: jF
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(FF, jF)
        }
      }
      createCues() {
        this.cues = {
          id: Rp.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, tF.K)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const FF of this.output.tracks)
          if (!FF.source._closed && !this.trackDatas.some((jF => jF.track === FF))) return !1;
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
          let jF = (FF.hasVideo ? "video/" : FF.hasAudio ? "audio/" : "application/") + (FF.isWebM ? "webm" : "x-matroska");
          FF.codecStrings.length > 0 && (jF += `; codecs="${[...new Set(FF.codecStrings.filter(Boolean))].join(", ")}"`);
          return jF
        })({
          isWebM: this.format instanceof np,
          hasVideo: this.trackDatas.some((FF => "video" === FF.type)),
          hasAudio: this.trackDatas.some((FF => "audio" === FF.type)),
          codecStrings: FF
        })
      }
      getVideoTrackData(FF, jF, pF) {
        const HF = this.trackDatas.find((jF => jF.track === FF));
        if (HF) return HF;
        (0, oF.Y)(pF, FF.source._codec), (0, tF.K)(pF), (0, tF.K)(pF.decoderConfig), (0, tF.K)(void 0 !== pF.decoderConfig.codedWidth), (0, tF.K)(void 0 !== pF.decoderConfig.codedHeight);
        const vF = pF.decoderConfig.displayAspectWidth,
          WF = pF.decoderConfig.displayAspectHeight,
          KF = void 0 === vF || void 0 === WF ? null : (0, tF.fd)({
            num: vF,
            den: WF
          }),
          zF = {
            track: FF,
            type: "video",
            info: {
              width: pF.decoderConfig.codedWidth,
              height: pF.decoderConfig.codedHeight,
              aspectRatio: KF,
              decoderConfig: pF.decoderConfig,
              alphaMode: FF.metadata.canBeTransparent || (jF ? !!jF.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: pF.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === FF.source._codec ? zF.codecPrivate = new Uint8Array((0, oF.I)(zF.info.decoderConfig.codec)) : "av1" === FF.source._codec ? zF.codecPrivate = new Uint8Array((0, oF.E)(zF.info.decoderConfig.codec)) : "prores" === FF.source._codec && (zF.codecPrivate = tF.hd.encode(pF.decoderConfig.codec)), this.trackDatas.push(zF), this.trackDatas.sort(((FF, jF) => FF.track.id - jF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), zF
      }
      getAudioTrackData(FF, jF, pF) {
        const vF = this.trackDatas.find((jF => jF.track === FF));
        if (vF) return vF;
        (0, oF.S)(pF, FF.source._codec), (0, tF.K)(pF), (0, tF.K)(pF.decoderConfig);
        const WF = {
          ...pF.decoderConfig
        };
        let zF = !1;
        if ("aac" === FF.source._codec && !WF.description) {
          if (!jF) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const FF = zp(KF.tempFromBytes(jF.data));
          if (!FF) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const pF = HF.d[FF.samplingFrequencyIndex],
            oF = HF.b[FF.channelConfiguration];
          if (void 0 === pF || void 0 === oF) throw new Error("Invalid ADTS frame header.");
          WF.description = (0, HF.e)({
            objectType: FF.objectType,
            outputSampleRate: pF,
            outputNumberOfChannels: oF
          }), zF = !0
        }
        const CF = {
          track: FF,
          type: "audio",
          info: {
            numberOfChannels: pF.decoderConfig.numberOfChannels,
            sampleRate: pF.decoderConfig.sampleRate,
            decoderConfig: WF,
            requiresAdtsStripping: zF
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: WF.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(CF), this.trackDatas.sort(((FF, jF) => FF.track.id - jF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), CF
      }
      getSubtitleTrackData(FF, jF) {
        const pF = this.trackDatas.find((jF => jF.track === FF));
        if (pF) return pF;
        (0, oF.W)(jF), (0, tF.K)(jF), (0, tF.K)(jF.config);
        const HF = {
          track: FF,
          type: "subtitle",
          info: {
            config: jF.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: tF.hd.encode(jF.config.description),
          closed: !1
        };
        return this.trackDatas.push(HF), this.trackDatas.sort(((FF, jF) => FF.track.id - jF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), HF
      }
      async addEncodedVideoPacket(FF, jF, pF) {
        const HF = await this.mutex.acquire();
        try {
          const HF = this.getVideoTrackData(FF, jF, pF);
          HF.info.alphaMode ??= !!jF.sideData.alpha;
          let oF = jF.data;
          if ("prores" === FF.source._codec) {
            if (oF.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            oF = oF.subarray(8)
          }
          const vF = "key" === jF.type;
          this.validateTimestamp(HF.track, jF.timestamp, vF);
          let WF = jF.timestamp,
            KF = jF.duration;
          void 0 !== FF.metadata.frameRate && (WF = (0, tF.Pc)(WF, FF.metadata.frameRate), KF = (0, tF.Pc)(KF, FF.metadata.frameRate));
          const zF = HF.info.alphaMode ? jF.sideData.alpha ?? null : null,
            CF = this.createInternalChunk(oF, WF, KF, jF.type, zF);
          "vp9" === FF.source._codec && this.fixVP9ColorSpace(HF, CF), HF.chunkQueue.push(CF), await this.interleaveChunks()
        } finally {
          HF()
        }
      }
      async addEncodedAudioPacket(FF, jF, pF) {
        const HF = await this.mutex.acquire();
        try {
          const HF = this.getAudioTrackData(FF, jF, pF);
          let oF = jF.data;
          if (HF.info.requiresAdtsStripping) {
            const FF = zp(KF.tempFromBytes(oF));
            if (!FF) throw new Error("Expected ADTS frame, didn't get one.");
            const jF = null === FF.crcCheck ? 7 : 9;
            oF = oF.subarray(jF)
          }
          const vF = "key" === jF.type;
          this.validateTimestamp(HF.track, jF.timestamp, vF);
          const WF = this.createInternalChunk(oF, jF.timestamp, jF.duration, jF.type);
          HF.chunkQueue.push(WF), await this.interleaveChunks()
        } finally {
          HF()
        }
      }
      async addSubtitleCue(FF, jF, pF) {
        const HF = await this.mutex.acquire();
        try {
          const HF = this.getSubtitleTrackData(FF, pF);
          this.validateTimestamp(HF.track, jF.timestamp, !0);
          let oF = jF.text;
          const vF = Math.round(1e3 * jF.timestamp);
          yF.f.lastIndex = 0, oF = oF.replace(yF.f, (FF => {
            const jF = (0, yF.j)(FF.slice(1, -1)) - vF;
            return `<${(0,yF.e)(jF)}>`
          }));
          const WF = tF.hd.encode(oF),
            KF = `${jF.settings??""}\n${jF.identifier??""}\n${jF.notes??""}`,
            zF = this.createInternalChunk(WF, jF.timestamp, jF.duration, "key", KF.trim() ? tF.hd.encode(KF) : null);
          HF.chunkQueue.push(zF), await this.interleaveChunks()
        } finally {
          HF()
        }
      }
      async interleaveChunks() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (FF || this.allTracksAreKnown()) {
          FF: for (;;) {
            let jF = null,
              pF = 1 / 0;
            for (const oF of this.trackDatas) {
              if (!FF && 0 === oF.chunkQueue.length && !oF.closed) break FF;
              oF.chunkQueue.length > 0 && oF.chunkQueue[0].timestamp < pF && (jF = oF, pF = oF.chunkQueue[0].timestamp)
            }
            if (!jF) break;
            const HF = jF.chunkQueue.shift();
            this.writeBlock(jF, HF)
          }
          FF || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(FF, jF) {
        if ("key" !== jF.type) return;
        if (!FF.info.decoderConfig.colorSpace || !FF.info.decoderConfig.colorSpace.matrix) return;
        const pF = new ZF.e(jF.data);
        pF.skipBits(2);
        const HF = pF.readBits(1),
          oF = (pF.readBits(1) << 1) + HF;
        3 === oF && pF.skipBits(1);
        if (pF.readBits(1)) return;
        if (0 !== pF.readBits(1)) return;
        pF.skipBits(2);
        if (4817730 !== pF.readBits(24)) return;
        oF >= 2 && pF.skipBits(1);
        const vF = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [FF.info.decoderConfig.colorSpace.matrix];
        (0, tF.Bd)(jF.data, pF.pos, pF.pos + 3, vF)
      }
      createInternalChunk(FF, jF, pF, HF) {
        return {
          data: FF,
          type: HF,
          timestamp: jF,
          duration: pF,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(FF, jF) {
        this.segment || this.createSegment();
        const pF = Math.round(1e3 * jF.timestamp),
          HF = this.trackDatas.every((pF => {
            if (FF === pF) return "key" === jF.type;
            const HF = pF.chunkQueue[0];
            return HF ? "key" === HF.type : pF.closed
          }));
        let oF = !1;
        if (this.currentCluster) {
          (0, tF.K)(null !== this.currentClusterStartMsTimestamp), (0, tF.K)(null !== this.currentClusterMaxMsTimestamp);
          const FF = pF - this.currentClusterStartMsTimestamp;
          oF = HF && pF > this.currentClusterMaxMsTimestamp && FF >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || FF > 32767
        } else oF = !0;
        oF && this.createNewCluster(pF);
        const vF = pF - this.currentClusterStartMsTimestamp;
        if (vF < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const FF = this.format instanceof np ? "WebM" : "Matroska";
            WF.b._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${FF}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const KF = new Uint8Array(4),
          zF = new DataView(KF.buffer);
        zF.setUint8(0, 128 | FF.track.id), zF.setInt16(1, vF, !1);
        const CF = Math.round(1e3 * jF.duration);
        if (!!jF.additions || "subtitle" === FF.type) {
          const HF = {
            id: Rp.BlockGroup,
            data: [{
              id: Rp.Block,
              data: [KF, jF.data]
            }, "delta" === jF.type ? {
              id: Rp.ReferenceBlock,
              data: new yp(FF.lastWrittenMsTimestamp - pF)
            } : null, jF.additions ? {
              id: Rp.BlockAdditions,
              data: [{
                id: Rp.BlockMore,
                data: [{
                  id: Rp.BlockAddID,
                  data: 1
                }, {
                  id: Rp.BlockAdditional,
                  data: jF.additions
                }]
              }]
            } : null, CF > 0 ? {
              id: Rp.BlockDuration,
              data: CF
            } : null]
          };
          this.ebmlWriter.writeEBML(HF)
        } else {
          zF.setUint8(3, Number("key" === jF.type) << 7);
          const FF = {
            id: Rp.SimpleBlock,
            data: [KF, jF.data]
          };
          this.ebmlWriter.writeEBML(FF)
        }
        this.startTimestamp = Math.min(this.startTimestamp, pF), this.endTimestamp = Math.max(this.endTimestamp, pF + CF), FF.lastWrittenMsTimestamp = pF, this.trackDatasInCurrentCluster.has(FF) || this.trackDatasInCurrentCluster.set(FF, {
          firstMsTimestamp: pF
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, pF)
      }
      createNewCluster(FF) {
        FF = Math.max(0, FF), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: Rp.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: Rp.Timestamp,
            data: FF
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = FF, this.currentClusterMaxMsTimestamp = FF, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, tF.K)(this.currentCluster), !this.format._options.appendOnly) {
          const FF = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            jF = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(FF, 5), this.writer.seek(jF)
        }
        if (this.format._options.onCluster) {
          (0, tF.K)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: FF,
            start: jF
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(FF, jF, this.currentClusterStartMsTimestamp / 1e3)
        }
        const FF = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          jF = new Map;
        for (const [HF, {
            firstMsTimestamp: oF
          }] of this.trackDatasInCurrentCluster) jF.has(oF) || jF.set(oF, []), jF.get(oF).push(HF);
        const pF = [...jF.entries()].sort(((FF, jF) => FF[0] - jF[0]));
        for (const [HF, oF] of pF)(0, tF.K)(this.cues), this.cues.data.push({
          id: Rp.CuePoint,
          data: [{
            id: Rp.CueTime,
            data: Math.max(0, HF)
          }, ...oF.map((jF => ({
            id: Rp.CueTrackPositions,
            data: [{
              id: Rp.CueTrack,
              data: jF.track.id
            }, {
              id: Rp.CueClusterPosition,
              data: FF
            }]
          })))]
        })
      }
      async onTrackClose(FF) {
        const jF = await this.mutex.acquire(),
          pF = this.trackDatas.find((jF => jF.track === FF));
        pF && (pF.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), jF()
      }
      async finalize() {
        const FF = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const jF of this.trackDatas) jF.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, tF.K)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const FF = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(FF, 6);
          const jF = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new Zp(jF), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, tF.K)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        FF()
      }
    }
    const mp = new Uint32Array(256);
    for (let Bp = 0; Bp < 256; Bp++) {
      let FF = Bp << 24;
      for (let jF = 0; jF < 8; jF++) FF = 2147483648 & FF ? FF << 1 ^ 79764919 : FF << 1;
      mp[Bp] = FF >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const Ip = new Uint32Array(256);
    for (let Bp = 0; Bp < 256; Bp++) {
      let FF = Bp << 24;
      for (let jF = 0; jF < 8; jF++) FF = 2147483648 & FF ? FF << 1 ^ 79764919 : FF << 1;
      Ip[Bp] = FF >>> 0 & 4294967295
    }
    const Mp = FF => {
        let jF = 4294967295;
        for (let pF = 0; pF < FF.length; pF++) {
          const HF = FF[pF];
          jF = (jF << 8 ^ Ip[jF >>> 24 ^ HF]) >>> 0
        }
        return jF
      },
      Tp = new Uint8Array(16);
    {
      const FF = (0, tF.ld)(Tp);
      Tp[0] = 0, FF.setUint16(1, 45069, !1), FF.setUint16(3, 1, !1), Tp[5] = 193, Tp[6] = 0, Tp[7] = 0, FF.setUint16(8, 1, !1), FF.setUint16(10, 61440, !1), FF.setUint32(12, Mp(Tp.subarray(0, 12)), !1)
    }
    var Lp;
    pF(42428);
    ! function(FF) {
      FF[FF.PCM = 1] = "PCM", FF[FF.IEEE_FLOAT = 3] = "IEEE_FLOAT", FF[FF.ALAW = 6] = "ALAW", FF[FF.MULAW = 7] = "MULAW", FF[FF.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(Lp || (Lp = {}));
    pF(42431), pF(42444), pF(42356);
    class xp {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((FF => oF.o.includes(FF)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((FF => oF.b.includes(FF)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((FF => oF.l.includes(FF)))
      }
      _codecUnsupportedHint(FF) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class fp extends xp {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (void 0 !== FF.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(FF.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== FF.minimumFragmentDuration && (!(0, tF.Wb)(FF.minimumFragmentDuration) || FF.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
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
        return new lp(FF, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class ap extends fp {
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
        return [...oF.o, ...oF.e, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...oF.l]
      }
      _codecUnsupportedHint(FF) {
        return (new Ep).getSupportedCodecs().includes(FF) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class Vp extends fp {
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
        return [...oF.o, ...oF.e, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...oF.l]
      }
    }
    class Ep extends fp {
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
        return [...oF.o, ...oF.b]
      }
      _codecUnsupportedHint(FF) {
        return (new ap).getSupportedCodecs().includes(FF) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class dp extends xp {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (void 0 !== FF.appendOnly && "boolean" !== typeof FF.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== FF.minimumClusterDuration && (!(0, tF.Wb)(FF.minimumClusterDuration) || FF.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== FF.onEbmlHeader && "function" !== typeof FF.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== FF.onSegmentHeader && "function" !== typeof FF.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== FF.onCluster && "function" !== typeof FF.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = FF
      }
      _createMuxer(FF) {
        return new Qp(FF, this)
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
        return [...oF.o, ...oF.e, ...oF.k.filter((FF => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(FF))), ...oF.l]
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
    class np extends dp {
      constructor(FF) {
        super(FF)
      }
      getSupportedCodecs() {
        return [...oF.o.filter((FF => ["vp8", "vp9", "av1"].includes(FF))), ...oF.b.filter((FF => ["opus", "vorbis"].includes(FF))), ...oF.l]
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
        return (new dp).getSupportedCodecs().includes(FF) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42356: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => RF
    });
    var HF = pF(42359),
      oF = pF(42362),
      vF = pF(42368),
      WF = pF(42444),
      tF = pF(42414),
      KF = pF(42407),
      zF = pF(42390),
      CF = pF(42428),
      qF = pF(42379);
    const gF = ["video", "audio", "subtitle"];
    class iF {
      constructor(FF, jF, pF, HF, oF) {
        this.id = FF, this.output = jF, this.type = pF, this.source = HF, this.metadata = oF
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
        if (!(FF instanceof iF)) throw new TypeError("other must be an OutputTrack.");
        if (this === FF) return !1;
        const jF = (0, HF.kd)(this.metadata.group),
          pF = (0, HF.kd)(FF.metadata.group);
        for (const HF of jF) {
          if (this.type !== FF.type && pF.some((FF => HF === FF))) return !0;
          if (pF.some((FF => HF._pairedGroups.has(FF)))) return !0
        }
        return !1
      }
    }
    class lF extends iF {
      constructor(FF, jF, pF, HF) {
        super(FF, jF, "video", pF, HF)
      }
    }
    class sF extends iF {
      constructor(FF, jF, pF, HF) {
        super(FF, jF, "audio", pF, HF)
      }
    }
    class ZF extends iF {
      constructor(FF, jF, pF, HF) {
        super(FF, jF, "subtitle", pF, HF)
      }
    }
    class yF {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(FF) {
        if (!(FF instanceof yF)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === FF) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(FF), FF._pairedGroups.add(this)
      }
    }
    const JF = FF => {
      if (!FF || "object" !== typeof FF) throw new TypeError("metadata must be an object.");
      if (void 0 !== FF.languageCode && !(0, HF.Kb)(FF.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== FF.name && "string" !== typeof FF.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== FF.disposition && (0, oF.l)(FF.disposition), void 0 !== FF.maximumPacketCount && (!Number.isInteger(FF.maximumPacketCount) || FF.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== FF.bitrate && (!Number.isFinite(FF.bitrate) || FF.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== FF.averageBitrate && (!Number.isFinite(FF.averageBitrate) || FF.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== FF.group && !(FF.group instanceof yF) && (!Array.isArray(FF.group) || FF.group.some((FF => !(FF instanceof yF))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class RF extends HF.l {
      get target() {
        const FF = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(FF);
        const jF = this._getRootTarget();
        if ((0, HF.$b)(jF)) throw new TypeError(FF);
        return jF
      }
      constructor(FF) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new yF, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new HF.d, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (!(FF.format instanceof vF.j)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(FF.target instanceof tF.g || FF.target instanceof tF.e)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (FF.target instanceof tF.g && this._rememberTarget(FF.target), void 0 !== FF.initTarget && !(FF.initTarget instanceof tF.g) && "function" !== typeof FF.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== FF.onFinalize && "function" !== typeof FF.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = FF.format, this.Tq = FF.target, this._onFinalize = FF.onFinalize ?? null, this._initTarget = FF.initTarget ?? null, this._initTarget instanceof tF.g && this._rememberTarget(this._initTarget), this._muxer = FF.format._createMuxer(this)
      }
      _getTargetValidated(FF) {
        (0, HF.K)(this.Tq instanceof tF.e);
        const jF = this.Tq.getTarget(FF),
          pF = FF => {
            if (!(FF instanceof tF.g)) throw new TypeError("getTarget must return a Target.");
            return FF
          };
        return (0, HF.$b)(jF) ? jF.then(pF) : pF(jF)
      }
      async _getTarget(FF) {
        (0, HF.K)(this.Tq instanceof tF.e);
        const jF = await this._getTargetValidated(FF);
        return this._emit("target", {
          target: jF,
          request: FF,
          isRoot: FF.isRoot
        }), "canceled" === this.state ? await jF._close() : this._rememberTarget(jF), jF
      }
      _rememberTarget(FF) {
        this._unfinalizedTargets.add(FF), FF.on("finalized", (() => this._unfinalizedTargets.delete(FF)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, HF.K)(null !== this._initTarget), this._initTarget instanceof tF.g) return this._initTarget;
        const FF = await this._initTarget();
        return "canceled" === this.state ? await FF._close() : this._rememberTarget(FF), FF
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Tq instanceof tF.g) return this._emit("target", {
          target: this.Tq,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Tq, this.Tq;
        const FF = {
            path: this.Tq.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          jF = this._getTargetValidated(FF),
          pF = jF => ("canceled" === this.state ? jF._close() : this._rememberTarget(jF), this._emit("target", {
            target: jF,
            request: FF,
            isRoot: !0
          }), this._rootTarget = jF, jF);
        return (0, HF.$b)(jF) ? this._rootTargetPromise = jF.then(pF) : pF(jF)
      }
      _getRootWriter(FF) {
        return this._rootWriterPromise ??= (async () => {
          const jF = await this._getRootTarget(),
            pF = new KF.e(jF, "boolean" === typeof FF ? FF : FF(jF));
          return pF.start(), pF
        })()
      }
      addVideoTrack(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(FF instanceof WF.l)) throw new TypeError("source must be a VideoSource.");
        if (JF(jF), void 0 !== jF.rotation && ![0, 90, 180, 270].includes(jF.rotation)) throw new TypeError(`Invalid video rotation: ${jF.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== jF.flip && "boolean" !== typeof jF.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== jF.transformationMatrix && (!Array.isArray(jF.transformationMatrix) || 9 !== jF.transformationMatrix.length || !jF.transformationMatrix.every((FF => Number.isFinite(FF))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== jF.frameRate && (!Number.isFinite(jF.frameRate) || jF.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${jF.frameRate}. Must be a positive number.`);
        if (void 0 !== jF.hasOnlyKeyPackets && "boolean" !== typeof jF.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== jF.canBeTransparent && "boolean" !== typeof jF.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== jF.decoderConfig && (0, qF.Y)({
            decoderConfig: jF.decoderConfig
          }, FF._codec), void 0 !== jF.primingPacket) {
          if (!(jF.primingPacket instanceof CF.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === jF.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const pF = {
          ...jF
        };
        return pF.group ??= this.defaultTrackGroup, this._addTrack(new lF(this.tracks.length + 1, this, FF, pF))
      }
      addAudioTrack(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(FF instanceof WF.d)) throw new TypeError("source must be an AudioSource.");
        if (JF(jF), void 0 !== jF.decoderConfig && (0, qF.S)({
            decoderConfig: jF.decoderConfig
          }, FF._codec), void 0 !== jF.primingPacket) {
          if (!(jF.primingPacket instanceof CF.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === jF.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const pF = {
          ...jF
        };
        return pF.group ??= this.defaultTrackGroup, this._addTrack(new sF(this.tracks.length + 1, this, FF, pF))
      }
      addSubtitleTrack(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(FF instanceof WF.k)) throw new TypeError("source must be a SubtitleSource.");
        JF(jF);
        const pF = {
          ...jF
        };
        return pF.group ??= this.defaultTrackGroup, this._addTrack(new ZF(this.tracks.length + 1, this, FF, pF))
      }
      setMetadataTags(FF) {
        if ((0, oF.i)(FF), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = FF
      }
      _addTrack(FF) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (FF.source._connectedTrack) throw new Error("Source is already used for a track.");
        const jF = this.format.getSupportedTrackCounts(),
          pF = this.tracks.reduce(((jF, pF) => jF + (pF.type === FF.type ? 1 : 0)), 0),
          HF = jF[FF.type].max;
        if (pF === HF) throw new Error(0 === HF ? `${this.format._name} does not support ${FF.type} tracks.` : `${this.format._name} does not support more than ${HF} ${FF.type} track` + (1 === HF ? "" : "s") + ".");
        const oF = jF.total.max;
        if (this.tracks.length === oF) throw new Error(`${this.format._name} does not support more than ${oF} tracks` + (1 === oF ? "" : "s") + " in total.");
        if (FF.isVideoTrack()) {
          const jF = this.format.getSupportedVideoCodecs();
          if (0 === jF.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(FF.source._codec));
          if (!jF.includes(FF.source._codec)) throw new Error(`Codec '${FF.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${jF.map((FF=>`'${FF}'`)).join(", ")}.` + this.format._codecUnsupportedHint(FF.source._codec))
        } else if (FF.isAudioTrack()) {
          const jF = this.format.getSupportedAudioCodecs();
          if (0 === jF.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(FF.source._codec));
          if (!jF.includes(FF.source._codec)) throw new Error(`Codec '${FF.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${jF.map((FF=>`'${FF}'`)).join(", ")}.` + this.format._codecUnsupportedHint(FF.source._codec))
        } else if (FF.isSubtitleTrack()) {
          const jF = this.format.getSupportedSubtitleCodecs();
          if (0 === jF.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(FF.source._codec));
          if (!jF.includes(FF.source._codec)) throw new Error(`Codec '${FF.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${jF.map((FF=>`'${FF}'`)).join(", ")}.` + this.format._codecUnsupportedHint(FF.source._codec))
        }
        return this.tracks.push(FF), FF.source._connectedTrack = FF, FF
      }
      hasEnoughTracks() {
        const FF = this.format.getSupportedTrackCounts();
        for (const pF of gF) {
          if (this.tracks.reduce(((FF, jF) => FF + (jF.type === pF ? 1 : 0)), 0) < FF[pF].min) return !1
        }
        const jF = FF.total.min;
        return !(this.tracks.length < jF)
      }
      async start() {
        const FF = this.format.getSupportedTrackCounts();
        for (const pF of gF) {
          const jF = this.tracks.reduce(((FF, jF) => FF + (jF.type === pF ? 1 : 0)), 0),
            HF = FF[pF].min;
          if (jF < HF) throw new Error(HF === FF[pF].max ? `${this.format._name} requires exactly ${HF} ${pF} track${1===HF?"":"s"}.` : `${this.format._name} requires at least ${HF} ${pF} track${1===HF?"":"s"}.`)
        }
        const jF = FF.total.min;
        if (this.tracks.length < jF) throw new Error(jF === FF.total.max ? `${this.format._name} requires exactly ${jF} track` + (1 === jF ? "" : "s") + "." : `${this.format._name} requires at least ${jF} track` + (1 === jF ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (zF.b._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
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
        })() : void("finalized" === this.state && zF.b._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (zF.b._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const FF = await this._mutex.acquire();
          try {
            const FF = this.tracks.map((FF => FF.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(FF), await this._muxer.finalize(), this._rootWriterPromise) {
              const FF = await this._rootWriterPromise;
              FF.finalized || (await FF.flush(), await FF.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (jF) {
            throw this.state = "canceled", jF
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((FF => FF._close().catch((() => {}))))), this._unfinalizedTargets.clear(), FF()
          }
        })()
      }
    }
  },
  42428: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      h: () => oF
    });
    var HF = pF(42359);
    const oF = new Uint8Array(0);
    class vF {
      constructor(FF, jF, pF, HF) {
        let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          WF = arguments.length > 5 ? arguments[5] : void 0,
          tF = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = FF, this.type = jF, this.timestamp = pF, this.duration = HF, this.sequenceNumber = vF, FF === oF && void 0 === WF) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === WF && (WF = FF.byteLength), !(FF instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== jF && "delta" !== jF) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(pF)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(HF) || HF < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(vF)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(WF) || WF < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== tF && ("object" !== typeof tF || !tF)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== tF?.alpha && !(tF.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== tF?.alphaByteLength && (!Number.isInteger(tF.alphaByteLength) || tF.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = WF, this.sideData = tF ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === oF
      }
      get microsecondTimestamp() {
        return Math.trunc(HF.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(HF.u * this.duration)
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
      static fromEncodedChunk(FF, jF) {
        if (!(FF instanceof EncodedVideoChunk || FF instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const pF = new Uint8Array(FF.byteLength);
        return FF.copyTo(pF), new vF(pF, FF.type, FF.timestamp / 1e6, (FF.duration ?? 0) / 1e6, void 0, void 0, jF)
      }
      clone(FF) {
        if (void 0 !== FF && ("object" !== typeof FF || null === FF)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== FF?.data && !(FF.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== FF?.type && "key" !== FF.type && "delta" !== FF.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== FF?.timestamp && !Number.isFinite(FF.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== FF?.duration && !Number.isFinite(FF.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== FF?.sequenceNumber && !Number.isFinite(FF.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== FF?.sideData && ("object" !== typeof FF.sideData || null === FF.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new vF(FF?.data ?? this.data, FF?.type ?? this.type, FF?.timestamp ?? this.timestamp, FF?.duration ?? this.duration, FF?.sequenceNumber ?? this.sequenceNumber, this.byteLength, FF?.sideData ?? this.sideData)
      }
    }
  },
  42435: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => LF,
      i: () => iF,
      m: () => BF,
      n: () => dF,
      p: () => hF
    });
    var HF = pF(42359),
      oF = pF(42390),
      vF = function(FF, jF, pF) {
        if (null !== jF && void 0 !== jF) {
          if ("object" !== typeof jF && "function" !== typeof jF) throw new TypeError("Object expected.");
          var HF, oF;
          if (pF) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            HF = jF[Symbol.asyncDispose]
          }
          if (void 0 === HF) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            HF = jF[Symbol.dispose], pF && (oF = HF)
          }
          if ("function" !== typeof HF) throw new TypeError("Object not disposable.");
          oF && (HF = function() {
            try {
              oF.call(this)
            } catch (FF) {
              return Promise.reject(FF)
            }
          }), FF.stack.push({
            value: jF,
            dispose: HF,
            async: pF
          })
        } else pF && FF.stack.push({
          async: !0
        });
        return jF
      },
      WF = function(FF) {
        return function(jF) {
          function pF(pF) {
            jF.error = jF.hasError ? new FF(pF, jF.error, "An error was suppressed during disposal.") : pF, jF.hasError = !0
          }
          var HF, oF = 0;
          return function FF() {
            for (; HF = jF.stack.pop();) try {
              if (!HF.async && 1 === oF) return oF = 0, jF.stack.push(HF), Promise.resolve().then(FF);
              if (HF.dispose) {
                var vF = HF.dispose.call(HF.value);
                if (HF.async) return oF |= 2, Promise.resolve(vF).then(FF, (function(jF) {
                  return pF(jF), FF()
                }))
              } else oF |= 1
            } catch (WF) {
              pF(WF)
            }
            if (1 === oF) return jF.hasError ? Promise.reject(jF.error) : Promise.resolve();
            if (jF.hasError) throw jF.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(FF, jF, pF) {
        var HF = new Error(pF);
        return HF.name = "SuppressedError", HF.error = FF, HF.suppressed = jF, HF
      });
    (0, HF.Cc)();
    let tF = -1 / 0,
      KF = -1 / 0,
      zF = null;
    "undefined" !== typeof FinalizationRegistry && (zF = new FinalizationRegistry((FF => {
      const jF = performance.now();
      "video" === FF.type ? (jF - tF >= 1e3 && (oF.b._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), tF = jF), "undefined" !== typeof VideoFrame && FF.data instanceof VideoFrame && FF.data.close()) : (jF - KF >= 1e3 && (oF.b._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), KF = jF), "undefined" !== typeof AudioData && FF.data instanceof AudioData && FF.data.close())
    })));
    class CF {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const qF = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      gF = new Set(qF);
    class iF {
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
        return Math.trunc(HF.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(HF.u * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(FF, jF) {
        if (this._closed = !1, FF instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && FF instanceof SharedArrayBuffer || ArrayBuffer.isView(FF)) {
          if (!jF || "object" !== typeof jF) throw new TypeError("init must be an object.");
          if (void 0 === jF.format || !gF.has(jF.format)) throw new TypeError("init.format must be one of: " + qF.join(", "));
          if (!Number.isInteger(jF.codedWidth) || jF.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(jF.codedHeight) || jF.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== jF.rotation && ![0, 90, 180, 270].includes(jF.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== jF.flip && "boolean" !== typeof jF.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(jF.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== jF.duration && (!Number.isFinite(jF.duration) || jF.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== jF.layout) {
            if (!Array.isArray(jF.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const FF of jF.layout) {
              if (!FF || "object" !== typeof FF || Array.isArray(FF)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(FF.offset) || FF.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(FF.stride) || FF.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== jF.visibleRect && (0, HF.vd)(jF.visibleRect, "init.visibleRect"), void 0 !== jF.displayWidth && (!Number.isInteger(jF.displayWidth) || jF.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== jF.displayHeight && (!Number.isInteger(jF.displayHeight) || jF.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== jF.displayWidth !== (void 0 !== jF.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = jF.format, this.rotation = jF.rotation ?? 0, this.flip = jF.flip ?? !1, this.timestamp = jF.timestamp, this.duration = jF.duration ?? 0;
          const pF = jF.layout ?? OF(jF.format, jF.codedWidth, jF.codedHeight);
          let oF = jF.colorSpace ?? null;
          null === oF && (oF = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: jF.visibleRect?.left ?? 0,
            top: jF.visibleRect?.top ?? 0,
            width: jF.visibleRect?.width ?? jF.codedWidth,
            height: jF.visibleRect?.height ?? jF.codedHeight
          }, void 0 !== jF.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? jF.displayWidth : jF.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? jF.displayHeight : jF.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = jF._doNotCopy ? (0, HF.pd)(FF) : (0, HF.pd)(FF).slice(), this._layout = pF, this.colorSpace = new JF(oF)
        } else if ("undefined" !== typeof VideoFrame && FF instanceof VideoFrame) {
          if (void 0 !== jF?.rotation && ![0, 90, 180, 270].includes(jF.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== jF?.flip && "boolean" !== typeof jF.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== jF?.timestamp && !Number.isFinite(jF?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== jF?.duration && (!Number.isFinite(jF.duration) || jF.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== jF?.visibleRect && (0, HF.vd)(jF.visibleRect, "init.visibleRect"), this._data = FF, this._layout = null, this.format = FF.format, this.visibleRect = {
            left: FF.visibleRect?.x ?? 0,
            top: FF.visibleRect?.y ?? 0,
            width: FF.visibleRect?.width ?? FF.codedWidth,
            height: FF.visibleRect?.height ?? FF.codedHeight
          }, this.rotation = jF?.rotation ?? 0, this.flip = jF?.flip ?? !1, this.squarePixelWidth = FF.displayWidth, this.squarePixelHeight = FF.displayHeight, this.timestamp = jF?.timestamp ?? FF.timestamp / 1e6, this.duration = jF?.duration ?? (FF.duration ?? 0) / 1e6, this.colorSpace = new JF(FF.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && FF instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && FF instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && FF instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && FF instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && FF instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && FF instanceof OffscreenCanvas) {
          if (!jF || "object" !== typeof jF) throw new TypeError("init must be an object.");
          if (void 0 !== jF.rotation && ![0, 90, 180, 270].includes(jF.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== jF.flip && "boolean" !== typeof jF.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(jF.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== jF.duration && (!Number.isFinite(jF.duration) || jF.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== jF.visibleRect && (0, HF.vd)(jF.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new iF(new VideoFrame(FF, {
            timestamp: Math.trunc(jF.timestamp * HF.u),
            duration: Math.trunc((jF.duration ?? 0) * HF.u) || void 0,
            visibleRect: jF.visibleRect && {
              x: jF.visibleRect.left,
              y: jF.visibleRect.top,
              width: jF.visibleRect.width,
              height: jF.visibleRect.height
            }
          }), jF);
          let pF = 0,
            oF = 0;
          if ("naturalWidth" in FF ? (pF = FF.naturalWidth, oF = FF.naturalHeight) : "videoWidth" in FF ? (pF = FF.videoWidth, oF = FF.videoHeight) : "width" in FF && (pF = Number(FF.width), oF = Number(FF.height)), !pF || !oF) throw new TypeError("Could not determine dimensions.");
          const vF = jF.visibleRect ?? {
              left: 0,
              top: 0,
              width: pF,
              height: oF
            },
            WF = new OffscreenCanvas(vF.width, vF.height),
            tF = WF.getContext("2d", {
              alpha: (0, HF.Hb)(),
              willReadFrequently: !0
            });
          if (!tF) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          tF.drawImage(FF, -vF.left, -vF.top), this._data = WF, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: vF.width,
            height: vF.height
          }, this.squarePixelWidth = vF.width, this.squarePixelHeight = vF.height, this.rotation = jF.rotation ?? 0, this.flip = jF.flip ?? !1, this.timestamp = jF.timestamp, this.duration = jF.duration ?? 0, this.colorSpace = new JF({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(FF instanceof CF)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!jF || "object" !== typeof jF) throw new TypeError("init must be an object.");
          if (void 0 !== jF.rotation && ![0, 90, 180, 270].includes(jF.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== jF.flip && "boolean" !== typeof jF.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(jF.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== jF.duration && (!Number.isFinite(jF.duration) || jF.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = FF, FF._referenceCount++, this.format = FF.getFormat(), null !== this.format && !qF.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: FF.getCodedWidth(),
              height: FF.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = FF.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = FF.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = jF.rotation ?? 0, this.flip = jF.flip ?? !1, this.timestamp = jF.timestamp, this.duration = jF.duration ?? 0, this.colorSpace = FF.getColorSpace()
        }
        this.encodeOptions = jF?.encodeOptions ?? {}, this.pixelAspectRatio = (0, HF.fd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), zF?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, HF.K)(null !== this._data), this._data instanceof CF ? new iF(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : RF(this._data) ? new iF(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, HF.K)(this._layout), new iF(this._data, {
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
        })) : new iF(this._data, {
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
        this._closed || (zF?.unregister(this), this._data instanceof CF ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : RF(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (bF(FF), this._closed) throw new Error("VideoSample is closed.");
        if (null == (FF.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (RF(this._data)) return this._data.allocationSize(FF);
        return XF(this, FF).allocationSize
      }
      async copyTo(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, HF.Cb)(FF)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (bF(jF), this._closed) throw new Error("VideoSample is closed.");
        if (null == (jF.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, HF.K)(null !== this._data), RF(this._data)) return this._data.copyTo(FF, jF);
        if (jF.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(jF.format)) {
          if (!(this._data instanceof CF)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const pF = this.toVideoFrame(),
              HF = await pF.copyTo(FF, jF);
            return pF.close(), HF
          } {
            const pF = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const HF = vF(pF, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, jF.colorSpace ?? "srgb"), !1);
              if (!(HF instanceof iF)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(HF.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${HF.format}' instead.`);
              return await HF.copyTo(FF, jF)
            } catch (gF) {
              pF.error = gF, pF.hasError = !0
            } finally {
              WF(pF)
            }
          }
        }
        const pF = XF(this, jF);
        (0, HF.K)(this.format);
        const oF = (0, HF.pd)(FF);
        if (oF.byteLength < pF.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${pF.allocationSize}, Available: ${oF.byteLength}`);
        const tF = YF(this.format);
        let KF;
        if (this._data instanceof CF) {
          let FF = this._data.getDataPlanes();
          if ((0, HF.$b)(FF) && (FF = await FF), !Array.isArray(FF) || FF.some((FF => !(FF.data instanceof Uint8Array) || !Number.isInteger(FF.stride) || FF.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          KF = FF
        } else if (this._data instanceof Uint8Array)(0, HF.K)(this._layout), (0, HF.K)(this._layout.length === tF.length), KF = this._layout.map(((FF, jF) => {
          const pF = Math.ceil(this.codedHeight / tF[jF].heightDivisor);
          return {
            data: this._data.subarray(FF.offset, FF.offset + FF.stride * pF),
            stride: FF.stride
          }
        }));
        else {
          const FF = this._data.getContext("2d");
          (0, HF.K)(FF);
          const jF = FF.getImageData(0, 0, this.codedWidth, this.codedHeight);
          KF = [{
            data: (0, HF.pd)(jF.data),
            stride: 4 * this.codedWidth
          }]
        }
        const zF = [],
          qF = tF.length;
        for (let HF = 0; HF < qF; HF++) {
          const FF = pF.computedLayouts[HF],
            jF = KF[HF].stride,
            vF = KF[HF].data;
          let WF = FF.sourceTop * jF;
          WF += FF.sourceLeftBytes;
          let tF = FF.destinationOffset;
          const CF = FF.sourceWidthBytes,
            qF = {
              offset: tF,
              stride: FF.destinationStride
            };
          for (let pF = 0; pF < FF.sourceHeight; pF++) {
            if (WF + CF > vF.byteLength) throw new Error("Source buffer OOB read.");
            if (tF + CF > oF.byteLength) throw new Error("Destination buffer OOB write.");
            const pF = vF.subarray(WF, WF + CF);
            oF.set(pF, tF), WF += jF, tF += FF.destinationStride
          }
          zF.push(qF)
        }
        if (void 0 !== jF.format) {
          const FF = this.format.startsWith("RGB") !== jF.format.startsWith("RGB"),
            HF = this.format.includes("X") && jF.format.includes("A");
          if (FF || HF)
            for (let jF = 0; jF < pF.allocationSize; jF += 4) {
              if (FF) {
                const FF = oF[jF],
                  pF = oF[jF + 2];
                oF[jF] = pF, oF[jF + 2] = FF
              }
              HF && (oF[jF + 3] = 255)
            }
        }
        return zF
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, HF.K)(null !== this._data), this._data instanceof CF) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const FF = this._data.getDataPlanes();
          if ((0, HF.$b)(FF)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const jF = FF.reduce(((FF, jF) => FF + jF.data.byteLength), 0),
            pF = new Uint8Array(jF);
          let oF = 0;
          const vF = [];
          for (const HF of FF) pF.set(HF.data, oF), vF.push(oF), oF += HF.data.byteLength;
          return new VideoFrame(pF, {
            format: this.format,
            layout: FF.map(((FF, jF) => ({
              offset: vF[jF],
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
        return RF(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, HF.K)(this._layout), new VideoFrame(this._data, {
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
      draw(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        let zF = 0,
          CF = 0,
          qF = this.displayWidth,
          gF = this.displayHeight,
          iF = 0,
          lF = 0,
          sF = this.displayWidth,
          ZF = this.displayHeight;
        if (void 0 !== vF ? (zF = jF, CF = pF, qF = HF, gF = oF, iF = vF, lF = WF, void 0 !== tF ? (sF = tF, ZF = KF) : (sF = qF, ZF = gF)) : (iF = jF, lF = pF, void 0 !== HF && (sF = HF, ZF = oF)), !("undefined" !== typeof CanvasRenderingContext2D && FF instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && FF instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(zF)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(CF)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(qF) || qF < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(gF) || gF < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(iF)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(lF)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(sF) || sF < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(ZF) || ZF < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: zF,
          sy: CF,
          sWidth: qF,
          sHeight: gF
        } = this._unmapSourceRegion(zF, CF, qF, gF, this.rotation, this.flip));
        const yF = this.toCanvasImageSource();
        FF.save();
        const JF = iF + sF / 2,
          RF = lF + ZF / 2;
        FF.translate(JF, RF), this.flip && FF.scale(-1, 1), FF.rotate(this.rotation * Math.PI / 180);
        const DF = this.rotation % 180 === 0 ? 1 : sF / ZF;
        FF.scale(1 / DF, DF), FF.drawImage(yF, zF, CF, qF, gF, -sF / 2, -ZF / 2, sF, ZF), FF.restore()
      }
      drawWithFit(FF, jF) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && FF instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && FF instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!jF || "object" !== typeof jF) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(jF.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== jF.rotation && ![0, 90, 180, 270].includes(jF.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== jF.flip && "boolean" !== typeof jF.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== jF.crop && hF(jF.crop, "options.");
        const pF = FF.canvas.width,
          HF = FF.canvas.height,
          oF = jF.rotation ?? this.rotation,
          vF = jF.flip ?? this.flip,
          [WF, tF] = oF % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let KF, zF, CF, qF, gF = jF.crop;
        gF && (gF = DF(gF, WF, tF));
        const {
          sx: iF,
          sy: lF,
          sWidth: sF,
          sHeight: ZF
        } = this._unmapSourceRegion(jF.crop?.left ?? 0, jF.crop?.top ?? 0, jF.crop?.width ?? WF, jF.crop?.height ?? tF, oF, vF);
        if ("fill" === jF.fit) KF = 0, zF = 0, CF = pF, qF = HF;
        else {
          const [FF, oF] = jF.crop ? [jF.crop.width, jF.crop.height] : [WF, tF], vF = "contain" === jF.fit ? Math.min(pF / FF, HF / oF) : Math.max(pF / FF, HF / oF);
          CF = FF * vF, qF = oF * vF, KF = (pF - CF) / 2, zF = (HF - qF) / 2
        }
        FF.save();
        const yF = oF % 180 === 0 ? 1 : CF / qF;
        FF.translate(pF / 2, HF / 2), vF && FF.scale(-1, 1), FF.rotate(oF * Math.PI / 180), FF.scale(1 / yF, yF), FF.translate(-pF / 2, -HF / 2), FF.drawImage(this.toCanvasImageSource(), iF, lF, sF, ZF, KF, zF, CF, qF), FF.restore()
      }
      _unmapSourceRegion(FF, jF, pF, HF, oF, vF) {
        if (vF) {
          FF = (oF % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - FF - pF
        }
        return 90 === oF ? [FF, jF, pF, HF] = [jF, this.squarePixelHeight - FF - pF, HF, pF] : 180 === oF ? [FF, jF] = [this.squarePixelWidth - FF - pF, this.squarePixelHeight - jF - HF] : 270 === oF && ([FF, jF, pF, HF] = [this.squarePixelWidth - jF - HF, FF, HF, pF]), {
          sx: FF,
          sy: jF,
          sWidth: pF,
          sHeight: HF
        }
      }
      _drawWithFitAndMipmapping(FF, jF, pF) {
        const HF = FF.width,
          oF = FF.height,
          [vF, WF] = pF.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          tF = pF.crop ? pF.crop.width : vF,
          KF = pF.crop ? pF.crop.height : WF;
        let zF = 0;
        2 * HF < tF && 2 * oF < KF && (zF = Math.floor(Math.log2(Math.min(tF / HF, KF / oF))));
        const CF = HF * 2 ** zF,
          qF = oF * 2 ** zF,
          {
            canvas: gF,
            context: iF,
            isNew: lF
          } = zF > 0 ? yF(CF, qF) : {
            canvas: FF,
            context: jF,
            isNew: pF.targetIsFresh
          };
        iF.imageSmoothingQuality = "high", pF.fillBlack ? (iF.fillStyle = "black", iF.fillRect(0, 0, CF, qF)) : lF || iF.clearRect(0, 0, CF, qF), this.drawWithFit(iF, {
          fit: pF.fit,
          rotation: pF.rotation,
          flip: pF.flip,
          crop: pF.crop
        }), iF.globalCompositeOperation = "copy";
        for (let sF = zF; sF > 1; sF--) {
          const FF = HF * 2 ** sF,
            jF = oF * 2 ** sF;
          iF.drawImage(gF, 0, 0, FF, jF, 0, 0, FF / 2, jF / 2)
        }
        iF.globalCompositeOperation = "source-over", zF > 0 && (jF.imageSmoothingQuality = "high", jF.globalCompositeOperation = "copy", jF.drawImage(gF, 0, 0, 2 * HF, 2 * oF, 0, 0, HF, oF), jF.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, HF.K)(null !== this._data), this._data instanceof CF || this._data instanceof Uint8Array) {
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
        if (void 0 !== FF.crop && hF(FF.crop, "options."), void 0 !== FF.alpha && !["keep", "discard"].includes(FF.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: jF,
          flip: pF
        } = (0, HF.gb)(this.rotation, this.flip, FF.rotate ?? 0, FF.flip ?? !1), [oF, vF] = jF % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let WF = FF.crop;
        WF && (WF = DF(WF, oF, vF));
        const tF = WF ? WF.width : oF,
          KF = WF ? WF.height : vF,
          zF = tF / KF;
        let CF, qF;
        void 0 !== FF.width && void 0 === FF.height ? (CF = FF.width, qF = CF / zF) : void 0 === FF.width && void 0 !== FF.height ? (qF = FF.height, CF = qF * zF) : void 0 !== FF.width && void 0 !== FF.height ? (CF = FF.width, qF = FF.height) : (CF = tF, qF = KF), CF = (0, HF.Rc)(CF, FF.roundDimensionsTo ?? 1), qF = (0, HF.Rc)(qF, FF.roundDimensionsTo ?? 1);
        const gF = {
          width: CF,
          height: qF,
          fit: FF.fit ?? "fill",
          rotation: jF,
          flip: pF,
          crop: WF ?? {
            left: 0,
            top: 0,
            width: oF,
            height: vF
          },
          alpha: FF.alpha ?? "keep"
        };
        for (const iF of lF) {
          let FF = iF(this, gF);
          if ((0, HF.$b)(FF) && (FF = await FF), null !== FF) return FF
        }
        const {
          canvas: sF,
          context: ZF,
          isNew: JF
        } = yF(gF.width, gF.height);
        return this._drawWithFitAndMipmapping(sF, ZF, {
          fit: gF.fit,
          rotation: gF.rotation,
          flip: gF.flip,
          crop: gF.crop,
          targetIsFresh: JF,
          fillBlack: "discard" === gF.alpha
        }), new iF(sF, {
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
    const lF = [],
      sF = [];
    let ZF = 0;
    const yF = (FF, jF) => {
      for (const HF of sF)
        if (HF.canvas.width === FF && HF.canvas.height === jF) return HF.age = ZF++, {
          canvas: HF.canvas,
          context: HF.context,
          isNew: !1
        };
      let pF;
      if ("undefined" !== typeof OffscreenCanvas) pF = new OffscreenCanvas(FF, jF);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        pF = document.createElement("canvas"), pF.width = FF, pF.height = jF
      }
      const oF = pF.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!oF) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return sF.length >= 3 && sF.splice((0, HF.H)(sF, (FF => FF.age)), 1), sF.push({
        canvas: pF,
        context: oF,
        age: ZF++
      }), {
        canvas: pF,
        context: oF,
        isNew: !0
      }
    };
    class JF {
      constructor(FF) {
        if (void 0 !== FF) {
          if (!FF || "object" !== typeof FF) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const jF = Object.keys(HF.h);
          if (null != FF.primaries && !jF.includes(FF.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${jF.join(", ")}.`);
          const pF = Object.keys(HF.v);
          if (null != FF.transfer && !pF.includes(FF.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${pF.join(", ")}.`);
          const oF = Object.keys(HF.o);
          if (null != FF.matrix && !oF.includes(FF.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${oF.join(", ")}.`);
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
    const RF = FF => "undefined" !== typeof VideoFrame && FF instanceof VideoFrame,
      DF = (FF, jF, pF) => {
        const oF = Math.min(FF.left, jF),
          vF = Math.min(FF.top, pF),
          WF = Math.min(FF.width, jF - oF),
          tF = Math.min(FF.height, pF - vF);
        return (0, HF.K)(WF >= 0), (0, HF.K)(tF >= 0), {
          left: oF,
          top: vF,
          width: WF,
          height: tF
        }
      },
      hF = (FF, jF) => {
        if (!FF || "object" !== typeof FF) throw new TypeError(jF + "crop, when provided, must be an object.");
        if (!Number.isInteger(FF.left) || FF.left < 0) throw new TypeError(jF + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(FF.top) || FF.top < 0) throw new TypeError(jF + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(FF.width) || FF.width < 0) throw new TypeError(jF + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(FF.height) || FF.height < 0) throw new TypeError(jF + "crop.height must be a non-negative integer.")
      },
      bF = FF => {
        if (!FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (void 0 !== FF.colorSpace && !["display-p3", "srgb"].includes(FF.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== FF.format && "string" !== typeof FF.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== FF.layout) {
          if (!Array.isArray(FF.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const jF of FF.layout) {
            if (!jF || "object" !== typeof jF) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(jF.offset) || jF.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(jF.stride) || jF.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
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
      OF = (FF, jF, pF) => {
        const HF = YF(FF),
          oF = [];
        let vF = 0;
        for (const WF of HF) {
          const FF = Math.ceil(jF / WF.widthDivisor),
            HF = Math.ceil(pF / WF.heightDivisor),
            tF = FF * WF.sampleBytes,
            KF = tF * HF;
          oF.push({
            offset: vF,
            stride: tF
          }), vF += KF
        }
        return oF
      },
      YF = FF => {
        const jF = (FF, jF, pF, HF, oF) => {
          const vF = [{
            sampleBytes: FF,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: jF,
            widthDivisor: pF,
            heightDivisor: HF
          }, {
            sampleBytes: jF,
            widthDivisor: pF,
            heightDivisor: HF
          }];
          return oF && vF.push({
            sampleBytes: FF,
            widthDivisor: 1,
            heightDivisor: 1
          }), vF
        };
        switch (FF) {
          case "I420":
            return jF(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return jF(2, 2, 2, 2, !1);
          case "I420A":
            return jF(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return jF(2, 2, 2, 2, !0);
          case "I422":
            return jF(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return jF(2, 2, 2, 1, !1);
          case "I422A":
            return jF(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return jF(2, 2, 2, 1, !0);
          case "I444":
            return jF(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return jF(2, 2, 1, 1, !1);
          case "I444A":
            return jF(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return jF(2, 2, 1, 1, !0);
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
            (0, HF.J)(FF), (0, HF.K)(!1)
        }
      },
      XF = (FF, jF) => {
        const pF = {
            left: 0,
            top: 0,
            width: FF.codedWidth,
            height: FF.codedHeight
          },
          HF = jF.rect,
          oF = QF(pF, HF, FF.codedWidth, FF.codedHeight, FF.format),
          vF = jF.layout;
        let WF;
        if (jF.format && jF.format !== FF.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(jF.format)) throw new Error("NotSupportedError: Invalid destination format.");
          WF = jF.format
        } else WF = FF.format;
        return IF(oF, WF, vF)
      },
      QF = (FF, jF, pF, HF, oF) => {
        const vF = {
          ...FF
        };
        if (void 0 !== jF) {
          if (0 === jF.width || 0 === jF.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((jF.x || 0) + (jF.width || 0) > pF) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((jF.y || 0) + (jF.height || 0) > HF) throw new TypeError("visibleRect exceeds codedHeight.");
          vF.x = jF.x || 0, vF.y = jF.y || 0, vF.width = jF.width || 0, vF.height = jF.height || 0
        }
        if (!mF(oF, vF)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return vF
      },
      mF = (FF, jF) => {
        if (null === FF) return !0;
        const pF = YF(FF);
        for (let HF = 0; HF < pF.length; HF++) {
          const FF = pF[HF],
            oF = FF.widthDivisor,
            vF = FF.heightDivisor;
          if ((jF.x || 0) % oF !== 0) return !1;
          if ((jF.y || 0) % vF !== 0) return !1
        }
        return !0
      },
      IF = (FF, jF, pF) => {
        const HF = YF(jF),
          oF = HF.length;
        if (void 0 !== pF && pF.length !== oF) throw new TypeError(`Layout must have ${oF} planes.`);
        let vF = 0;
        const WF = [],
          tF = [];
        for (let KF = 0; KF < oF; KF++) {
          const jF = HF[KF],
            oF = jF.sampleBytes,
            zF = jF.widthDivisor,
            CF = jF.heightDivisor,
            qF = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (qF.sourceTop = Math.ceil(Math.trunc(FF.y || 0) / CF), qF.sourceHeight = Math.ceil(Math.trunc(FF.height || 0) / CF), qF.sourceLeftBytes = Math.floor(Math.trunc(FF.x || 0) / zF) * oF, qF.sourceWidthBytes = Math.floor(Math.trunc(FF.width || 0) / zF) * oF, void 0 !== pF) {
            const FF = pF[KF];
            if (FF.stride < qF.sourceWidthBytes) throw new TypeError(`Stride for plane ${KF} is too small.`);
            qF.destinationOffset = FF.offset, qF.destinationStride = FF.stride
          } else qF.destinationOffset = vF, qF.destinationStride = qF.sourceWidthBytes;
          const gF = qF.destinationStride * qF.sourceHeight + qF.destinationOffset;
          if (gF > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          tF.push(gF), vF = Math.max(vF, gF);
          for (let FF = 0; FF < KF; FF++) {
            const jF = WF[FF];
            if (!(tF[KF] <= jF.destinationOffset || tF[FF] <= qF.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          WF.push(qF)
        }
        return {
          allocationSize: vF,
          computedLayouts: WF
        }
      },
      MF = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class TF {
      constructor() {
        this._referenceCount = 0
      }
    }
    class LF {
      get microsecondTimestamp() {
        return Math.trunc(HF.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(HF.u * this.duration)
      }
      constructor(FF) {
        if (this._closed = !1, EF(FF)) {
          if (null === FF.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = FF, this.format = FF.format, this.sampleRate = FF.sampleRate, this.numberOfFrames = FF.numberOfFrames, this.numberOfChannels = FF.numberOfChannels, this.timestamp = FF.timestamp / 1e6, this.duration = FF.numberOfFrames / FF.sampleRate
        } else if (FF instanceof TF) {
          if (this._data = FF, FF._referenceCount++, this.format = FF.getFormat(), !MF.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = FF.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = FF.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = FF.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = FF.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!FF || "object" !== typeof FF) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!MF.has(FF.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(FF.sampleRate) || FF.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(FF.numberOfChannels) || 0 === FF.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(FF?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const jF = FF.data.byteLength / (xF(FF.format) * FF.numberOfChannels);
          if (!Number.isInteger(jF)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let pF;
          if (this.format = FF.format, this.sampleRate = FF.sampleRate, this.numberOfFrames = jF, this.numberOfChannels = FF.numberOfChannels, this.timestamp = FF.timestamp, this.duration = jF / FF.sampleRate, FF.data instanceof ArrayBuffer) pF = new Uint8Array(FF.data);
          else {
            if (!ArrayBuffer.isView(FF.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            pF = new Uint8Array(FF.data.buffer, FF.data.byteOffset, FF.data.byteLength)
          }
          const HF = this.numberOfFrames * this.numberOfChannels * xF(this.format);
          if (pF.byteLength < HF) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = pF
        }
        zF?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(FF) {
        if (!FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (!Number.isInteger(FF.planeIndex) || FF.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== FF.format && !MF.has(FF.format)) throw new TypeError("Invalid format.");
        if (void 0 !== FF.frameOffset && (!Number.isInteger(FF.frameOffset) || FF.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== FF.frameCount && (!Number.isInteger(FF.frameCount) || FF.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const jF = FF.format ?? this.format,
          pF = FF.frameOffset ?? 0;
        if (pF >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const HF = void 0 !== FF.frameCount ? FF.frameCount : this.numberOfFrames - pF;
        if (HF > this.numberOfFrames - pF) throw new RangeError("frameCount out of range");
        const oF = xF(jF),
          vF = fF(jF);
        if (vF && FF.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!vF && 0 !== FF.planeIndex) throw new RangeError("planeIndex out of range");
        return (vF ? HF : HF * this.numberOfChannels) * oF
      }
      copyTo(FF, jF) {
        if (!(0, HF.Cb)(FF)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!jF || "object" !== typeof jF) throw new TypeError("options must be an object.");
        if (!Number.isInteger(jF.planeIndex) || jF.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== jF.format && !MF.has(jF.format)) throw new TypeError("Invalid format.");
        if (void 0 !== jF.frameOffset && (!Number.isInteger(jF.frameOffset) || jF.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== jF.frameCount && (!Number.isInteger(jF.frameCount) || jF.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: pF,
          frameCount: oF,
          frameOffset: vF
        } = jF;
        let {
          planeIndex: WF
        } = jF, tF = this.format;
        const KF = pF ?? this.format;
        if (!KF) throw new Error("Destination format not determined");
        const zF = this.numberOfFrames,
          CF = this.numberOfChannels,
          qF = vF ?? 0;
        if (qF >= zF) throw new RangeError("frameOffset out of range");
        const gF = void 0 !== oF ? oF : zF - qF;
        if (gF > zF - qF) throw new RangeError("frameCount out of range");
        const iF = xF(KF),
          lF = fF(KF);
        if (lF && WF >= CF) throw new RangeError("planeIndex out of range");
        if (!lF && 0 !== WF) throw new RangeError("planeIndex out of range");
        const sF = (lF ? gF : gF * CF) * iF;
        if (FF.byteLength < sF) throw new RangeError("Destination buffer is too small");
        const ZF = (0, HF.ld)(FF),
          yF = VF(KF);
        if (EF(this._data)) {
          if ((0, HF.hc)() && CF > 2 && KF !== tF) return void nF(this._data, ZF, tF, KF, CF, WF, qF, gF);
          try {
            return void this._data.copyTo(FF, {
              planeIndex: WF,
              frameOffset: qF,
              frameCount: gF,
              format: KF
            })
          } catch (OF) {
            if ("f32-planar" === KF) throw OF;
            tF = "f32-planar"
          }
        }
        const JF = aF(tF),
          RF = xF(tF),
          DF = fF(tF);
        let hF;
        if (this._data instanceof TF) {
          const FF = FF => {
            const jF = this._data.getDataPlane(FF);
            if (!(jF instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const pF = zF * RF * (DF ? 1 : CF);
            if (jF.byteLength !== pF) throw new TypeError(`Data plane ${FF} has invalid size. Expected exactly ${pF} bytes, got ${jF.byteLength} bytes.`);
            return jF
          };
          if (DF)
            if (lF) hF = FF(WF), WF = 0;
            else {
              hF = new Uint8Array(zF * RF * CF);
              for (let jF = 0; jF < CF; jF++) {
                const pF = FF(jF);
                hF.set(pF, jF * zF * RF)
              }
            }
          else hF = FF(0)
        } else if (this._data instanceof Uint8Array) hF = this._data;
        else if ((0, HF.K)("f32-planar" === tF), lF) hF = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: WF
        })), this._data.copyTo(hF, {
          format: "f32-planar",
          planeIndex: WF
        }), WF = 0;
        else {
          hF = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * CF);
          for (let FF = 0; FF < CF; FF++) this._data.copyTo(hF.subarray(FF * zF * RF, (FF + 1) * zF * RF), {
            format: "f32-planar",
            planeIndex: FF
          })
        }
        const bF = (0, HF.ld)(hF);
        for (let HF = 0; HF < gF; HF++)
          if (lF) {
            let FF;
            FF = DF ? (WF * zF + (HF + qF)) * RF : ((HF + qF) * CF + WF) * RF;
            yF(ZF, HF * iF, JF(bF, FF))
          } else
            for (let FF = 0; FF < CF; FF++) {
              let jF;
              jF = DF ? (FF * zF + (HF + qF)) * RF : ((HF + qF) * CF + FF) * RF;
              yF(ZF, (HF * CF + FF) * iF, JF(bF, jF))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof TF) {
          const FF = new LF(this._data);
          return FF.setTimestamp(this.timestamp), FF
        }
        if (EF(this._data)) {
          const FF = new LF(this._data.clone());
          return FF.setTimestamp(this.timestamp), FF
        }
        return new LF({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(FF) || FF < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(jF) || jF < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (FF > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (jF > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (jF < FF) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const pF = jF - FF,
          HF = xF(this.format);
        let oF;
        if (fF(this.format)) {
          const jF = pF * HF;
          if (oF = new Uint8Array(jF * this.numberOfChannels), pF > 0)
            for (let HF = 0; HF < this.numberOfChannels; HF++) this.copyTo(oF.subarray(HF * jF, (HF + 1) * jF), {
              planeIndex: HF,
              format: this.format,
              frameOffset: FF,
              frameCount: pF
            })
        } else oF = new Uint8Array(pF * this.numberOfChannels * HF), pF > 0 && this.copyTo(oF, {
          planeIndex: 0,
          format: this.format,
          frameOffset: FF,
          frameCount: pF
        });
        return new LF({
          data: oF,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + FF / this.sampleRate
        })
      }
      close() {
        this._closed || (zF?.unregister(this), this._data instanceof TF ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : EF(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof TF ? this._createAudioDataFromData() : EF(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (fF(this.format)) {
          const FF = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            jF = new ArrayBuffer(FF * this.numberOfChannels);
          for (let pF = 0; pF < this.numberOfChannels; pF++) this.copyTo(new Uint8Array(jF, pF * FF, FF), {
            planeIndex: pF,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: jF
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
          jF = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let pF = 0; pF < this.numberOfChannels; pF++) this.copyTo(jF, {
          planeIndex: pF,
          format: "f32-planar"
        }), FF.copyToChannel(jF, pF);
        return FF
      }
      setTimestamp(FF) {
        if (!Number.isFinite(FF)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = FF
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(FF, jF) {
        if (!(FF instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const pF = FF.numberOfChannels,
          HF = FF.sampleRate,
          oF = FF.length,
          vF = Math.floor(24e4 / pF);
        let WF = 0,
          tF = oF;
        for (; tF > 0;) {
          const oF = Math.min(vF, tF),
            KF = new Float32Array(pF * oF);
          for (let jF = 0; jF < pF; jF++) FF.copyFromChannel(KF.subarray(jF * oF, (jF + 1) * oF), jF, WF);
          yield new LF({
            format: "f32-planar",
            sampleRate: HF,
            numberOfFrames: oF,
            numberOfChannels: pF,
            timestamp: jF + WF / HF,
            data: KF
          }), WF += oF, tF -= oF
        }
      }
      static fromAudioBuffer(FF, jF) {
        if (!(FF instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const pF = FF.numberOfChannels,
          HF = FF.sampleRate,
          oF = FF.length,
          vF = Math.floor(24e4 / pF);
        let WF = 0,
          tF = oF;
        const KF = [];
        for (; tF > 0;) {
          const oF = Math.min(vF, tF),
            zF = new Float32Array(pF * oF);
          for (let jF = 0; jF < pF; jF++) FF.copyFromChannel(zF.subarray(jF * oF, (jF + 1) * oF), jF, WF);
          const CF = new LF({
            format: "f32-planar",
            sampleRate: HF,
            numberOfFrames: oF,
            numberOfChannels: pF,
            timestamp: jF + WF / HF,
            data: zF
          });
          KF.push(CF), WF += oF, tF -= oF
        }
        return KF
      }
    }
    const xF = FF => {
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
      fF = FF => {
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
      aF = FF => {
        switch (FF) {
          case "u8":
          case "u8-planar":
            return (FF, jF) => (FF.getUint8(jF) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (FF, jF) => FF.getInt16(jF, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (FF, jF) => FF.getInt32(jF, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (FF, jF) => FF.getFloat32(jF, !0)
        }
      },
      VF = FF => {
        switch (FF) {
          case "u8":
          case "u8-planar":
            return (FF, jF, pF) => FF.setUint8(jF, (0, HF.Z)(Math.round(128 * pF) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (FF, jF, pF) => FF.setInt16(jF, (0, HF.Z)(Math.round(32768 * pF), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (FF, jF, pF) => FF.setInt32(jF, (0, HF.Z)(Math.round(2147483648 * pF), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (FF, jF, pF) => FF.setFloat32(jF, pF, !0)
        }
      },
      EF = FF => "undefined" !== typeof AudioData && FF instanceof AudioData,
      dF = FF => {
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
      nF = (FF, jF, pF, oF, vF, WF, tF, KF) => {
        const zF = aF(pF),
          CF = VF(oF),
          qF = xF(pF),
          gF = xF(oF),
          iF = fF(pF);
        if (fF(oF))
          if (iF) {
            const oF = new ArrayBuffer(KF * qF),
              vF = (0, HF.ld)(oF);
            FF.copyTo(oF, {
              planeIndex: WF,
              frameOffset: tF,
              frameCount: KF,
              format: pF
            });
            for (let FF = 0; FF < KF; FF++) {
              CF(jF, FF * gF, zF(vF, FF * qF))
            }
          } else {
            const oF = new ArrayBuffer(KF * vF * qF),
              iF = (0, HF.ld)(oF);
            FF.copyTo(oF, {
              planeIndex: 0,
              frameOffset: tF,
              frameCount: KF,
              format: pF
            });
            for (let FF = 0; FF < KF; FF++) {
              CF(jF, FF * gF, zF(iF, (FF * vF + WF) * qF))
            }
          }
        else if (iF) {
          const oF = new ArrayBuffer(KF * qF),
            WF = (0, HF.ld)(oF);
          for (let HF = 0; HF < vF; HF++) {
            FF.copyTo(oF, {
              planeIndex: HF,
              frameOffset: tF,
              frameCount: KF,
              format: pF
            });
            for (let FF = 0; FF < KF; FF++) {
              CF(jF, (FF * vF + HF) * gF, zF(WF, FF * qF))
            }
          }
        } else {
          const oF = new ArrayBuffer(KF * vF * qF),
            WF = (0, HF.ld)(oF);
          FF.copyTo(oF, {
            planeIndex: 0,
            frameOffset: tF,
            frameCount: KF,
            format: pF
          });
          for (let FF = 0; FF < KF; FF++)
            for (let pF = 0; pF < vF; pF++) {
              const HF = FF * vF + pF;
              CF(jF, HF * gF, zF(WF, HF * qF))
            }
        }
      },
      BF = (FF, jF) => {
        const pF = FF.allocationSize({
            format: jF,
            planeIndex: 0
          }),
          HF = new ArrayBuffer(pF);
        return FF.copyTo(HF, {
          format: jF,
          planeIndex: 0
        }), new LF({
          data: HF,
          format: jF,
          numberOfChannels: FF.numberOfChannels,
          sampleRate: FF.sampleRate,
          timestamp: FF.timestamp,
          duration: FF.duration
        })
      }
  },
  42405: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF,
      e: () => zF,
      f: () => vF,
      j: () => KF
    });
    const HF = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      oF = /^WEBVTT(.|\n)*?\n{2}/,
      vF = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class WF {
      constructor(FF) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = FF
      }
      parse(FF) {
        let jF;
        if (FF = FF.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), HF.lastIndex = 0, !this.preambleText) {
          if (!oF.test(FF)) throw new Error("WebVTT preamble incorrect.");
          jF = HF.exec(FF);
          const pF = FF.slice(0, jF?.index ?? FF.length).trimEnd();
          if (!pF) throw new Error("No WebVTT preamble provided.");
          this.preambleText = pF, jF && (FF = FF.slice(jF.index), HF.lastIndex = 0)
        }
        for (; jF = HF.exec(FF);) {
          const pF = FF.slice(0, jF.index),
            oF = jF[1],
            vF = jF.index + jF[0].length,
            WF = FF.indexOf("\n", vF) + 1,
            tF = FF.slice(vF, WF).trim();
          let zF = FF.indexOf("\n\n", vF); - 1 === zF && (zF = FF.length);
          const CF = KF(jF[2]),
            qF = KF(jF[3]) - CF,
            gF = FF.slice(WF, zF).trim();
          FF = FF.slice(zF).trimStart(), HF.lastIndex = 0;
          const iF = {
              timestamp: CF / 1e3,
              duration: qF / 1e3,
              text: gF,
              identifier: oF,
              settings: tF,
              notes: pF
            },
            lF = {};
          this.preambleEmitted || (lF.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(iF, lF)
        }
      }
    }
    const tF = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      KF = FF => {
        const jF = tF.exec(FF);
        if (!jF) throw new Error("Expected match.");
        return 36e5 * Number(jF[1] || "0") + 6e4 * Number(jF[2]) + 1e3 * Number(jF[3]) + Number(jF[4])
      },
      zF = FF => {
        const jF = Math.floor(FF / 36e5),
          pF = Math.floor(FF % 36e5 / 6e4),
          HF = Math.floor(FF % 6e4 / 1e3),
          oF = FF % 1e3;
        return jF.toString().padStart(2, "0") + ":" + pF.toString().padStart(2, "0") + ":" + HF.toString().padStart(2, "0") + "." + oF.toString().padStart(3, "0")
      }
  },
  42414: (FF, jF, pF) => {
    var HF;
    pF.d(jF, {
      c: () => zF,
      d: () => CF,
      e: () => gF,
      g: () => WF
    });
    var oF = pF(42422),
      vF = pF(42359);
    "undefined" !== typeof(HF || (HF = pF.t(oF, 2))) && (HF || (HF = pF.t(oF, 2)));
    class WF extends vF.l {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(FF) {
        !1 !== this._monotonicity && (this._monotonicity = FF)
      }
      _dispatchWrite(FF, jF) {
        this.onwrite?.(FF, jF), this._emit("write", {
          start: FF,
          end: jF
        })
      }
      slice(FF) {
        if (!Number.isInteger(FF) || FF < 0) throw new TypeError("offset must be a non-negative integer.");
        return new qF(this, FF)
      }
    }
    const tF = 65536,
      KF = 2 ** 32;
    class zF extends WF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !FF || "object" !== typeof FF) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== FF.onFinalize && "function" !== typeof FF.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = FF, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(tF, {
            maxByteLength: KF
          })
        } catch {
          this._buffer = new ArrayBuffer(tF), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(tF);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(FF) {
        let jF = this._buffer.byteLength;
        for (; jF < FF;) jF *= 2;
        if (jF !== this._buffer.byteLength) {
          if (jF > KF) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(jF);
          else {
            const FF = new ArrayBuffer(jF),
              pF = new Uint8Array(FF);
            pF.set(this._bytes, 0), this._buffer = FF, this._bytes = pF
          }
        }
      }
      _start() {}
      _write(FF, jF) {
        this._ensureSize(jF + FF.byteLength), this._bytes.set(FF, jF), this._maxPos = Math.max(this._maxPos, jF + FF.byteLength), this._dispatchWrite(jF, jF + FF.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(FF, jF) {
        return this._bytes.slice(FF, jF)
      }
    }
    class CF extends WF {
      _start() {}
      _write(FF, jF) {
        this._dispatchWrite(jF, jF + FF.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class qF extends WF {
      constructor(FF, jF) {
        super(), this._baseTarget = FF, this._offset = jF
      }
      _start() {}
      _write(FF, jF) {
        this._baseTarget._write(FF, this._offset + jF), this._dispatchWrite(jF, jF + FF.byteLength)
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
    class gF {
      constructor(FF, jF) {
        if (this.rootPath = FF, this.getTarget = jF, "string" !== typeof FF) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof jF) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42396: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    const HF = "Mediabunny v1.61.3"
  },
  42407: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    var HF = pF(42359);
    class oF {
      constructor(FF, jF) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, FF._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = FF, FF._setMonotonicity(jF), FF._writerAcquired = !0
      }
      start() {
        (0, HF.K)(!this.started), this.target._start(), this.started = !0
      }
      write(FF) {
        (0, HF.K)(this.started && !this.finalized), this.maybeTrackWrites(FF), this.target._write(FF, this.pos), this.pos += FF.byteLength
      }
      seek(FF) {
        this.pos = FF
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, HF.K)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, HF.K)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(FF) {
        if (!this.trackedWrites) return;
        let jF = this.getPos();
        if (jF < this.trackedStart) {
          if (jF + FF.byteLength <= this.trackedStart) return;
          FF = FF.subarray(this.trackedStart - jF), jF = 0
        }
        const pF = jF + FF.byteLength - this.trackedStart;
        let HF = this.trackedWrites.byteLength;
        for (; HF < pF;) HF *= 2;
        if (HF !== this.trackedWrites.byteLength) {
          const FF = new Uint8Array(HF);
          FF.set(this.trackedWrites, 0), this.trackedWrites = FF
        }
        this.trackedWrites.set(FF, jF - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, jF + FF.byteLength)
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