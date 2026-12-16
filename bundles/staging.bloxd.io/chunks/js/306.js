/*! For license information please see kqlyxh.306.de2f290d.chunk.js.LICENSE.txt */
export const id = 306;
export const ids = [306];
export const modules = {
  42842: (II, JI, iI) => {
    function pI() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function rI(II) {
      return II instanceof Uint8Array && (!pI() || !Buffer.isBuffer(II))
    }

    function mI(II) {
      return II instanceof ArrayBuffer
    }

    function EI(II) {
      return !!pI() && Buffer.isBuffer(II)
    }
    var gI = iI(42850).b,
      wI = iI(42854).e,
      MI = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    JI.e = function(II) {
      if (!rI(II) && !mI(II) && !EI(II)) throw new TypeError(MI);
      var JI = !1,
        iI = !1;
      rI(II) ? JI = !0 : mI(II) && (iI = !0, II = new Uint8Array(II));
      var pI, gI, uI, xI = new wI(II),
        kI = xI.maxCompressedLength();
      if (JI ? (pI = new Uint8Array(kI), uI = xI.compressToBuffer(pI)) : iI ? (pI = new ArrayBuffer(kI), gI = new Uint8Array(pI), uI = xI.compressToBuffer(gI)) : (pI = Buffer.alloc(kI), uI = xI.compressToBuffer(pI)), !pI.slice) {
        var eI = new Uint8Array(Array.prototype.slice.call(pI, 0, uI));
        if (JI) return eI;
        if (iI) return eI.buffer;
        throw new Error("Not implemented")
      }
      return pI.slice(0, uI)
    }
  },
  42854: (II, JI) => {
    var iI = new Array(15);

    function pI(II, JI) {
      return 506832829 * II >>> JI
    }

    function rI(II, JI) {
      return II[JI] + (II[JI + 1] << 8) + (II[JI + 2] << 16) + (II[JI + 3] << 24)
    }

    function mI(II, JI, iI) {
      return II[JI] === II[iI] && II[JI + 1] === II[iI + 1] && II[JI + 2] === II[iI + 2] && II[JI + 3] === II[iI + 3]
    }

    function EI(II, JI, iI, pI, rI) {
      return iI <= 60 ? (pI[rI] = iI - 1 << 2, rI += 1) : iI < 256 ? (pI[rI] = 240, pI[rI + 1] = iI - 1, rI += 2) : (pI[rI] = 244, pI[rI + 1] = iI - 1 & 255, pI[rI + 2] = iI - 1 >>> 8, rI += 3),
        function(II, JI, iI, pI, rI) {
          var mI;
          for (mI = 0; mI < rI; mI++) iI[pI + mI] = II[JI + mI]
        }(II, JI, pI, rI, iI), rI + iI
    }

    function gI(II, JI, iI, pI) {
      return pI < 12 && iI < 2048 ? (II[JI] = 1 + (pI - 4 << 2) + (iI >>> 8 << 5), II[JI + 1] = 255 & iI, JI + 2) : (II[JI] = 2 + (pI - 1 << 2), II[JI + 1] = 255 & iI, II[JI + 2] = iI >>> 8, JI + 3)
    }

    function wI(II, JI, iI, pI) {
      for (; pI >= 68;) JI = gI(II, JI, iI, 64), pI -= 64;
      return pI > 64 && (JI = gI(II, JI, iI, 60), pI -= 60), gI(II, JI, iI, pI)
    }

    function MI(II, JI, gI, MI, uI) {
      for (var xI = 1; 1 << xI <= gI && xI <= 14;) xI += 1;
      var kI = 32 - (xI -= 1);
      "undefined" === typeof iI[xI] && (iI[xI] = new Uint16Array(1 << xI));
      var eI, PI = iI[xI];
      for (eI = 0; eI < PI.length; eI++) PI[eI] = 0;
      var DI, LI, XI, HI, qI, hI, ZI, KI, yI, cI, nI = JI + gI,
        CI = JI,
        FI = JI,
        NI = !0;
      if (gI >= 15)
        for (DI = nI - 15, XI = pI(rI(II, JI += 1), kI); NI;) {
          hI = 32, HI = JI;
          do {
            if (LI = XI, ZI = hI >>> 5, hI += 1, HI = (JI = HI) + ZI, JI > DI) {
              NI = !1;
              break
            }
            XI = pI(rI(II, HI), kI), qI = CI + PI[LI], PI[LI] = JI - CI
          } while (!mI(II, JI, qI));
          if (!NI) break;
          uI = EI(II, FI, JI - FI, MI, uI);
          do {
            for (KI = JI, yI = 4; JI + yI < nI && II[JI + yI] === II[qI + yI];) yI += 1;
            if (JI += yI, uI = wI(MI, uI, KI - qI, yI), FI = JI, JI >= DI) {
              NI = !1;
              break
            }
            PI[pI(rI(II, JI - 1), kI)] = JI - 1 - CI, qI = CI + PI[cI = pI(rI(II, JI), kI)], PI[cI] = JI - CI
          } while (mI(II, JI, qI));
          if (!NI) break;
          XI = pI(rI(II, JI += 1), kI)
        }
      return FI < nI && (uI = EI(II, FI, nI - FI, MI, uI)), uI
    }

    function uI(II) {
      this.array = II
    }
    uI.prototype.maxCompressedLength = function() {
      var II = this.array.length;
      return 32 + II + Math.floor(II / 6)
    }, uI.prototype.compressToBuffer = function(II) {
      var JI, iI = this.array,
        pI = iI.length,
        rI = 0,
        mI = 0;
      for (mI = function(II, JI, iI) {
          do {
            JI[iI] = 127 & II, (II >>>= 7) > 0 && (JI[iI] += 128), iI += 1
          } while (II > 0);
          return iI
        }(pI, II, mI); rI < pI;) mI = MI(iI, rI, JI = Math.min(pI - rI, 65536), II, mI), rI += JI;
      return mI
    }, JI.e = uI
  },
  42850: (II, JI) => {
    var iI = [0, 255, 65535, 16777215, 4294967295];

    function pI(II, JI, iI, pI, rI) {
      var mI;
      for (mI = 0; mI < rI; mI++) iI[pI + mI] = II[JI + mI]
    }

    function rI(II, JI, iI, pI) {
      var rI;
      for (rI = 0; rI < pI; rI++) II[JI + rI] = II[JI - iI + rI]
    }

    function mI(II) {
      this.array = II, this.pos = 0
    }
    mI.prototype.readUncompressedLength = function() {
      for (var II, JI, iI = 0, pI = 0; pI < 32 && this.pos < this.array.length;) {
        if (II = this.array[this.pos], this.pos += 1, (JI = 127 & II) << pI >>> pI !== JI) return -1;
        if (iI |= JI << pI, II < 128) return iI;
        pI += 7
      }
      return -1
    }, mI.prototype.uncompressToBuffer = function(II) {
      for (var JI, mI, EI, gI, wI = this.array, MI = wI.length, uI = this.pos, xI = 0; uI < wI.length;)
        if (JI = wI[uI], uI += 1, 0 === (3 & JI)) {
          if ((mI = 1 + (JI >>> 2)) > 60) {
            if (uI + 3 >= MI) return !1;
            EI = mI - 60, mI = 1 + ((mI = wI[uI] + (wI[uI + 1] << 8) + (wI[uI + 2] << 16) + (wI[uI + 3] << 24)) & iI[EI]), uI += EI
          }
          if (uI + mI > MI) return !1;
          pI(wI, uI, II, xI, mI), uI += mI, xI += mI
        } else {
          switch (3 & JI) {
            case 1:
              mI = 4 + (JI >>> 2 & 7), gI = wI[uI] + (JI >>> 5 << 8), uI += 1;
              break;
            case 2:
              if (uI + 1 >= MI) return !1;
              mI = 1 + (JI >>> 2), gI = wI[uI] + (wI[uI + 1] << 8), uI += 2;
              break;
            case 3:
              if (uI + 3 >= MI) return !1;
              mI = 1 + (JI >>> 2), gI = wI[uI] + (wI[uI + 1] << 8) + (wI[uI + 2] << 16) + (wI[uI + 3] << 24), uI += 4
          }
          if (0 === gI || gI > xI) return !1;
          rI(II, xI, gI, mI), xI += mI
        } return !0
    }, JI.b = mI
  },
  41562: II => {
    II.exports = function(II, JI, iI, pI) {
      var rI = self || window;
      try {
        try {
          var mI;
          try {
            mI = new rI.Blob([II])
          } catch (MI) {
            (mI = new(rI.BlobBuilder || rI.WebKitBlobBuilder || rI.MozBlobBuilder || rI.MSBlobBuilder)).append(II), mI = mI.getBlob()
          }
          var EI = rI.URL || rI.webkitURL,
            gI = EI.createObjectURL(mI),
            wI = new rI[JI](gI, iI);
          return EI.revokeObjectURL(gI), wI
        } catch (MI) {
          return new rI[JI]("data:application/javascript,".concat(encodeURIComponent(II)), iI)
        }
      } catch (MI) {
        if (!pI) throw Error("Inline worker is not supported");
        return new rI[JI](pI, iI)
      }
    }
  },
  43008: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      e: () => rI,
      h: () => MI,
      i: () => eI,
      l: () => EI,
      m: () => PI
    });
    var pI = iI(43012);
    const rI = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      mI = [-1, 1, 2, 3, 4, 5, 6, 8],
      EI = II => {
        if (!II || II.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const JI = new pI.c(II),
          iI = gI(JI),
          {
            frequencyIndex: rI,
            sampleRate: EI
          } = wI(JI),
          MI = JI.readBits(4);
        let uI = null;
        MI >= 1 && MI <= 7 && (uI = mI[MI]);
        let xI = iI,
          kI = !1,
          eI = EI;
        if (5 === iI || 29 === iI) kI = 29 === iI, eI = wI(JI).sampleRate, xI = gI(JI), 22 === xI && JI.skipBits(4);
        else
          for (; JI.getBitsLeft() > 15;) {
            const II = JI.pos;
            if (695 === JI.readBits(11)) {
              5 === gI(JI) && JI.readBits(1) && (eI = wI(JI).sampleRate, JI.getBitsLeft() > 11 && 1352 === JI.readBits(11) && (kI = !!JI.readBits(1)));
              break
            }
            JI.pos = II + 1
          }
        return null !== uI && uI > 1 && (kI = !1), {
          objectType: iI,
          coreObjectType: xI,
          frequencyIndex: rI,
          channelConfiguration: MI,
          outputSampleRate: eI,
          outputNumberOfChannels: kI && 1 === uI ? 2 : uI
        }
      },
      gI = II => {
        const JI = II.readBits(5);
        return 31 === JI ? 32 + II.readBits(6) : JI
      },
      wI = II => {
        const JI = II.readBits(4);
        return 15 === JI ? {
          frequencyIndex: JI,
          sampleRate: II.readBits(24)
        } : {
          frequencyIndex: JI,
          sampleRate: JI < rI.length ? rI[JI] : null
        }
      },
      MI = II => {
        const JI = 5 === II.objectType || 29 === II.objectType,
          iI = 29 === II.objectType,
          rI = JI ? II.outputSampleRate / 2 : II.outputSampleRate,
          EI = iI ? 1 : II.outputNumberOfChannels,
          gI = mI.indexOf(EI);
        if (-1 === gI) throw new TypeError(`Unsupported number of channels: ${II.outputNumberOfChannels}`);
        let wI = 16;
        II.objectType >= 32 && (wI += 6), 15 === kI(rI) && (wI += 24), JI && (wI += 9, 15 === kI(II.outputSampleRate) && (wI += 24));
        const MI = Math.ceil(wI / 8),
          eI = new Uint8Array(MI),
          PI = new pI.c(eI);
        return uI(PI, II.objectType), xI(PI, rI), PI.writeBits(4, gI), JI && (xI(PI, II.outputSampleRate), uI(PI, 2)), PI.writeBits(3, 0), eI
      },
      uI = (II, JI) => {
        JI < 32 ? II.writeBits(5, JI) : (II.writeBits(5, 31), II.writeBits(6, JI - 32))
      },
      xI = (II, JI) => {
        const iI = kI(JI);
        II.writeBits(4, iI), 15 === iI && II.writeBits(24, JI)
      },
      kI = II => {
        const JI = rI.indexOf(II);
        return -1 === JI ? 15 : JI
      },
      eI = II => {
        const JI = new Uint8Array(7),
          iI = new pI.c(JI),
          {
            coreObjectType: rI,
            frequencyIndex: mI,
            channelConfiguration: EI
          } = II,
          gI = rI - 1;
        return iI.writeBits(12, 4095), iI.writeBits(1, 0), iI.writeBits(2, 0), iI.writeBits(1, 1), iI.writeBits(2, gI), iI.writeBits(4, mI), iI.writeBits(1, 0), iI.writeBits(3, EI), iI.writeBits(1, 0), iI.writeBits(1, 0), iI.writeBits(1, 0), iI.writeBits(1, 0), iI.skipBits(13), iI.writeBits(11, 2047), iI.writeBits(2, 0), {
          header: JI,
          bitstream: iI
        }
      },
      PI = (II, JI) => {
        II.pos = 30, II.writeBits(13, JI)
      }
  },
  43012: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI
    });
    class pI {
      constructor(II) {
        this.bytes = II, this.pos = 0
      }
      seekToByte(II) {
        this.pos = 8 * II
      }
      readBit() {
        const II = Math.floor(this.pos / 8),
          JI = this.bytes[II] ?? 0,
          iI = 7 - (7 & this.pos),
          pI = (JI & 1 << iI) >> iI;
        return this.pos++, pI
      }
      readBits(II) {
        if (1 === II) return this.readBit();
        let JI = 0;
        for (let iI = 0; iI < II; iI++) JI <<= 1, JI |= this.readBit();
        return JI
      }
      writeBits(II, JI) {
        const iI = this.pos + II;
        for (let pI = this.pos; pI < iI; pI++) {
          const II = Math.floor(pI / 8);
          let rI = this.bytes[II];
          const mI = 7 - (7 & pI);
          rI &= ~(1 << mI), rI |= (JI & 1 << iI - pI - 1) >> iI - pI - 1 << mI, this.bytes[II] = rI
        }
        this.pos = iI
      }
      copyBits(II, JI) {
        let iI = 0;
        for (; iI < II - 7; iI += 8) this.writeBits(8, JI.readBits(8));
        const pI = II - iI;
        pI > 0 && this.writeBits(pI, JI.readBits(pI))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const II = this.pos / 8,
          JI = this.bytes[II] ?? 0;
        return this.pos += 8, JI
      }
      skipBits(II) {
        this.pos += II
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const II = new pI(this.bytes);
        return II.pos = this.pos, II
      }
    }
  },
  43029: (II, JI, iI) => {
    iI.d(JI, {
      d: () => BI,
      g: () => wI,
      i: () => IJ,
      k: () => lI,
      o: () => MI,
      p: () => aI,
      s: () => PJ,
      w: () => XI,
      x: () => HI,
      A: () => vI,
      E: () => ZI,
      I: () => fI,
      M: () => UI,
      Q: () => dI,
      N: () => qI,
      U: () => FI,
      Y: () => PI,
      Z: () => CI,
      bb: () => SI,
      cb: () => kI,
      gb: () => eI,
      jb: () => zI,
      mb: () => xJ,
      pb: () => iJ,
      tb: () => QI,
      xb: () => OI,
      yb: () => RI,
      zb: () => hI,
      Db: () => oI
    });
    var pI = iI(43020),
      rI = iI(42986),
      mI = iI(43031);
    const EI = [48e3, 44100, 32e3],
      gI = [24e3, 22050, 16e3];
    var wI, MI, uI = iI(43012),
      xI = iI(43036);
    ! function(II) {
      II[II.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", II[II.SLICE_DPA = 2] = "SLICE_DPA", II[II.SLICE_DPB = 3] = "SLICE_DPB", II[II.SLICE_DPC = 4] = "SLICE_DPC", II[II.IDR = 5] = "IDR", II[II.SEI = 6] = "SEI", II[II.SPS = 7] = "SPS", II[II.PPS = 8] = "PPS", II[II.AUD = 9] = "AUD", II[II.SPS_EXT = 13] = "SPS_EXT"
    }(wI || (wI = {})),
    function(II) {
      II[II.RASL_N = 8] = "RASL_N", II[II.RASL_R = 9] = "RASL_R", II[II.BLA_W_LP = 16] = "BLA_W_LP", II[II.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", II[II.VPS_NUT = 32] = "VPS_NUT", II[II.SPS_NUT = 33] = "SPS_NUT", II[II.PPS_NUT = 34] = "PPS_NUT", II[II.AUD_NUT = 35] = "AUD_NUT", II[II.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", II[II.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(MI || (MI = {}));
    const kI = function*(II) {
        let JI = 0,
          iI = -1;
        for (; JI < II.length - 2;) {
          const pI = II.indexOf(0, JI);
          if (-1 === pI || pI >= II.length - 2) break;
          JI = pI;
          let rI = 0;
          JI + 3 < II.length && 0 === II[JI + 1] && 0 === II[JI + 2] && 1 === II[JI + 3] ? rI = 4 : 0 === II[JI + 1] && 1 === II[JI + 2] && (rI = 3), 0 !== rI ? (-1 !== iI && JI > iI && (yield {
            offset: iI,
            length: JI - iI
          }), iI = JI + rI, JI = iI) : JI++
        } - 1 !== iI && iI < II.length && (yield {
          offset: iI,
          length: II.length - iI
        })
      },
      eI = function*(II, JI) {
        let iI = 0;
        const pI = new DataView(II.buffer, II.byteOffset, II.byteLength);
        for (; iI + JI <= II.length;) {
          let II;
          1 === JI ? II = pI.getUint8(iI) : 2 === JI ? II = pI.getUint16(iI, !1) : 3 === JI ? II = (0, rI.Hb)(pI, iI, !1) : ((0, rI.O)(4 === JI), II = pI.getUint32(iI, !1)), iI += JI, yield {
            offset: iI,
            length: II
          }, iI += II
        }
      },
      PI = II => 31 & II,
      DI = II => {
        const JI = [],
          iI = II.length;
        for (let pI = 0; pI < iI; pI++) pI + 2 < iI && 0 === II[pI] && 0 === II[pI + 1] && 3 === II[pI + 2] ? (JI.push(0, 0), pI += 2) : JI.push(II[pI]);
        return new Uint8Array(JI)
      },
      LI = new Uint8Array([0, 0, 0, 1]),
      XI = II => {
        const JI = II.reduce(((II, JI) => II + LI.byteLength + JI.byteLength), 0),
          iI = new Uint8Array(JI);
        let pI = 0;
        for (const rI of II) iI.set(LI, pI), pI += LI.byteLength, iI.set(rI, pI), pI += rI.byteLength;
        return iI
      },
      HI = (II, JI) => {
        const iI = II.reduce(((II, iI) => II + JI + iI.byteLength), 0),
          pI = new Uint8Array(iI);
        let mI = 0;
        for (const EI of II) {
          const II = new DataView(pI.buffer, pI.byteOffset, pI.byteLength);
          switch (JI) {
            case 1:
              II.setUint8(mI, EI.byteLength);
              break;
            case 2:
              II.setUint16(mI, EI.byteLength, !1);
              break;
            case 3:
              (0, rI.pd)(II, mI, EI.byteLength, !1);
              break;
            case 4:
              II.setUint32(mI, EI.byteLength, !1)
          }
          mI += JI, pI.set(EI, mI), mI += EI.byteLength
        }
        return pI
      },
      qI = II => {
        try {
          const JI = [],
            iI = [],
            pI = [];
          for (const rI of kI(II)) {
            const mI = II.subarray(rI.offset, rI.offset + rI.length),
              EI = PI(mI[0]);
            EI === wI.SPS ? JI.push(mI) : EI === wI.PPS ? iI.push(mI) : EI === wI.SPS_EXT && pI.push(mI)
          }
          if (0 === JI.length) return null;
          if (0 === iI.length) return null;
          const mI = JI[0],
            EI = yI(mI);
          (0, rI.O)(null !== EI);
          const gI = 100 === EI.profileIdc || 110 === EI.profileIdc || 122 === EI.profileIdc || 144 === EI.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: EI.profileIdc,
            profileCompatibility: EI.constraintFlags,
            avcLevelIndication: EI.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: JI,
            pictureParameterSets: iI,
            chromaFormat: gI ? EI.chromaFormatIdc : null,
            bitDepthLumaMinus8: gI ? EI.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: gI ? EI.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: gI ? pI : null
          }
        } catch (JI) {
          return mI.c._error("Error building AVC Decoder Configuration Record:", JI), null
        }
      },
      hI = II => {
        const JI = [];
        JI.push(II.configurationVersion), JI.push(II.avcProfileIndication), JI.push(II.profileCompatibility), JI.push(II.avcLevelIndication), JI.push(252 | 3 & II.lengthSizeMinusOne), JI.push(224 | 31 & II.sequenceParameterSets.length);
        for (const iI of II.sequenceParameterSets) {
          const II = iI.byteLength;
          JI.push(II >> 8), JI.push(255 & II);
          for (let pI = 0; pI < II; pI++) JI.push(iI[pI])
        }
        JI.push(II.pictureParameterSets.length);
        for (const iI of II.pictureParameterSets) {
          const II = iI.byteLength;
          JI.push(II >> 8), JI.push(255 & II);
          for (let pI = 0; pI < II; pI++) JI.push(iI[pI])
        }
        if ((100 === II.avcProfileIndication || 110 === II.avcProfileIndication || 122 === II.avcProfileIndication || 144 === II.avcProfileIndication) && null !== II.chromaFormat) {
          (0, rI.O)(null !== II.bitDepthLumaMinus8), (0, rI.O)(null !== II.bitDepthChromaMinus8), (0, rI.O)(null !== II.sequenceParameterSetExt), JI.push(252 | 3 & II.chromaFormat), JI.push(248 | 7 & II.bitDepthLumaMinus8), JI.push(248 | 7 & II.bitDepthChromaMinus8), JI.push(II.sequenceParameterSetExt.length);
          for (const iI of II.sequenceParameterSetExt) {
            const II = iI.byteLength;
            JI.push(II >> 8), JI.push(255 & II);
            for (let pI = 0; pI < II; pI++) JI.push(iI[pI])
          }
        }
        return new Uint8Array(JI)
      },
      ZI = II => {
        try {
          const JI = (0, rI.Ed)(II);
          let iI = 0;
          const pI = JI.getUint8(iI++),
            mI = JI.getUint8(iI++),
            EI = JI.getUint8(iI++),
            gI = JI.getUint8(iI++),
            wI = 3 & JI.getUint8(iI++),
            MI = 31 & JI.getUint8(iI++),
            uI = [];
          for (let rI = 0; rI < MI; rI++) {
            const pI = JI.getUint16(iI, !1);
            iI += 2, uI.push(II.subarray(iI, iI + pI)), iI += pI
          }
          const xI = JI.getUint8(iI++),
            kI = [];
          for (let rI = 0; rI < xI; rI++) {
            const pI = JI.getUint16(iI, !1);
            iI += 2, kI.push(II.subarray(iI, iI + pI)), iI += pI
          }
          const eI = {
            configurationVersion: pI,
            avcProfileIndication: mI,
            profileCompatibility: EI,
            avcLevelIndication: gI,
            lengthSizeMinusOne: wI,
            sequenceParameterSets: uI,
            pictureParameterSets: kI,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === mI || 110 === mI || 122 === mI || 144 === mI) && iI + 4 <= II.length) {
            const pI = 3 & JI.getUint8(iI++),
              rI = 7 & JI.getUint8(iI++),
              mI = 7 & JI.getUint8(iI++),
              EI = JI.getUint8(iI++);
            eI.chromaFormat = pI, eI.bitDepthLumaMinus8 = rI, eI.bitDepthChromaMinus8 = mI;
            const gI = [];
            for (let wI = 0; wI < EI; wI++) {
              const pI = JI.getUint16(iI, !1);
              iI += 2, gI.push(II.subarray(iI, iI + pI)), iI += pI
            }
            eI.sequenceParameterSetExt = gI
          }
          return eI
        } catch (JI) {
          return mI.c._error("Error deserializing AVC Decoder Configuration Record:", JI), null
        }
      },
      KI = {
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
      yI = II => {
        try {
          const JI = DI(II),
            iI = new uI.c(JI);
          iI.skipBits(1), iI.skipBits(2);
          if (7 !== iI.readBits(5)) return null;
          const mI = iI.readAlignedByte(),
            EI = iI.readAlignedByte(),
            gI = iI.readAlignedByte();
          (0, rI.Sc)(iI);
          let wI = 1,
            MI = 0,
            xI = 0,
            kI = 0;
          if (100 === mI || 110 === mI || 122 === mI || 244 === mI || 44 === mI || 83 === mI || 86 === mI || 118 === mI || 128 === mI) {
            wI = (0, rI.Sc)(iI), 3 === wI && (kI = iI.readBits(1)), MI = (0, rI.Sc)(iI), xI = (0, rI.Sc)(iI), iI.skipBits(1);
            if (iI.readBits(1))
              for (let II = 0; II < (3 !== wI ? 8 : 12); II++) {
                if (iI.readBits(1)) {
                  const JI = II < 6 ? 16 : 64;
                  let pI = 8,
                    mI = 8;
                  for (let II = 0; II < JI; II++) {
                    if (0 !== mI) {
                      mI = (pI + (0, rI.Vc)(iI) + 256) % 256
                    }
                    pI = 0 === mI ? pI : mI
                  }
                }
              }
          }(0, rI.Sc)(iI);
          const eI = (0, rI.Sc)(iI);
          if (0 === eI)(0, rI.Sc)(iI);
          else if (1 === eI) {
            iI.skipBits(1), (0, rI.Vc)(iI), (0, rI.Vc)(iI);
            const II = (0, rI.Sc)(iI);
            for (let JI = 0; JI < II; JI++)(0, rI.Vc)(iI)
          }(0, rI.Sc)(iI), iI.skipBits(1);
          const PI = (0, rI.Sc)(iI),
            LI = (0, rI.Sc)(iI),
            XI = 16 * (PI + 1),
            HI = 16 * (LI + 1);
          let qI = XI,
            hI = HI;
          const ZI = iI.readBits(1);
          ZI || iI.skipBits(1), iI.skipBits(1);
          if (iI.readBits(1)) {
            const II = (0, rI.Sc)(iI),
              JI = (0, rI.Sc)(iI),
              pI = (0, rI.Sc)(iI),
              mI = (0, rI.Sc)(iI);
            let EI, gI;
            if (0 === (0 === kI ? wI : 0)) EI = 1, gI = 2 - ZI;
            else {
              EI = 3 === wI ? 1 : 2, gI = (1 === wI ? 2 : 1) * (2 - ZI)
            }
            qI -= EI * (II + JI), hI -= gI * (pI + mI)
          }
          let yI = 2,
            nI = 2,
            CI = 2,
            FI = 0,
            NI = {
              num: 1,
              den: 1
            },
            AI = null,
            VI = null,
            bI = null,
            WI = null;
          const GI = iI.pos;
          if (iI.readBits(1)) {
            if (iI.readBits(1)) {
              const II = iI.readBits(8);
              if (255 === II) NI = {
                num: iI.readBits(16),
                den: iI.readBits(16)
              };
              else {
                const JI = KI[II];
                JI && (NI = JI)
              }
            }
            iI.readBits(1) && iI.skipBits(1);
            if (iI.readBits(1)) {
              iI.skipBits(3), FI = iI.readBits(1);
              iI.readBits(1) && (yI = iI.readBits(8), nI = iI.readBits(8), CI = iI.readBits(8))
            }
            iI.readBits(1) && ((0, rI.Sc)(iI), (0, rI.Sc)(iI));
            iI.readBits(1) && (iI.skipBits(32), iI.skipBits(32), iI.skipBits(1));
            const II = iI.readBits(1);
            II && cI(iI);
            const JI = iI.readBits(1);
            JI && cI(iI), (II || JI) && iI.skipBits(1), iI.skipBits(1), bI = iI.pos, WI = iI.readBits(1), WI && (iI.skipBits(1), (0, rI.Sc)(iI), (0, rI.Sc)(iI), (0, rI.Sc)(iI), (0, rI.Sc)(iI), AI = (0, rI.Sc)(iI), VI = (0, rI.Sc)(iI))
          }
          if (null === AI) {
            (0, rI.O)(null === VI);
            if (44 !== mI && 86 !== mI && 100 !== mI && 110 !== mI && 122 !== mI && 244 !== mI || !(16 & EI)) {
              const II = PI + 1,
                JI = (2 - ZI) * (LI + 1),
                iI = pI.d.find((II => II.level >= gI)) ?? (0, rI.vc)(pI.d),
                mI = Math.min(Math.floor(iI.maxDpbMbs / (II * JI)), 16);
              AI = mI, VI = mI
            } else AI = 0, VI = 0
          }
          return (0, rI.O)(null !== VI), {
            emulationUnpreventedBytes: JI,
            profileIdc: mI,
            constraintFlags: EI,
            levelIdc: gI,
            frameMbsOnlyFlag: ZI,
            chromaFormatIdc: wI,
            bitDepthLumaMinus8: MI,
            bitDepthChromaMinus8: xI,
            codedWidth: XI,
            codedHeight: HI,
            displayWidth: qI,
            displayHeight: hI,
            pixelAspectRatio: NI,
            colourPrimaries: yI,
            matrixCoefficients: CI,
            transferCharacteristics: nI,
            fullRangeFlag: FI,
            numReorderFrames: AI,
            maxDecFrameBuffering: VI,
            vuiParametersFlagBitOffset: GI,
            bitstreamRestrictionFlagBitOffset: bI,
            bitstreamRestrictionFlag: WI
          }
        } catch (JI) {
          return mI.c._error("Error parsing AVC SPS:", JI), null
        }
      },
      cI = II => {
        const JI = (0, rI.Sc)(II);
        II.skipBits(4), II.skipBits(4);
        for (let iI = 0; iI <= JI; iI++)(0, rI.Sc)(II), (0, rI.Sc)(II), II.skipBits(1);
        II.skipBits(5), II.skipBits(5), II.skipBits(5), II.skipBits(5)
      },
      nI = (II, JI) => {
        if (JI.description) {
          const iI = 3 & (0, rI.Gd)(JI.description)[21];
          return eI(II, iI + 1)
        }
        return kI(II)
      },
      CI = II => II >> 1 & 63,
      FI = II => {
        try {
          const JI = [],
            iI = [],
            pI = [],
            EI = [];
          for (const rI of kI(II)) {
            const mI = II.subarray(rI.offset, rI.offset + rI.length),
              gI = CI(mI[0]);
            gI === MI.VPS_NUT ? JI.push(mI) : gI === MI.SPS_NUT ? iI.push(mI) : gI === MI.PPS_NUT ? pI.push(mI) : gI !== MI.PREFIX_SEI_NUT && gI !== MI.SUFFIX_SEI_NUT || EI.push(mI)
          }
          if (0 === iI.length || 0 === pI.length) return null;
          const gI = (II => {
            try {
              const JI = new uI.c(DI(II));
              JI.skipBits(16), JI.readBits(4);
              const iI = JI.readBits(3),
                pI = JI.readBits(1),
                {
                  general_profile_space: mI,
                  general_tier_flag: EI,
                  general_profile_idc: gI,
                  general_profile_compatibility_flags: wI,
                  general_constraint_indicator_flags: MI,
                  general_level_idc: xI
                } = NI(JI, iI);
              (0, rI.Sc)(JI);
              const kI = (0, rI.Sc)(JI);
              let eI = 0;
              3 === kI && (eI = JI.readBits(1));
              const PI = (0, rI.Sc)(JI),
                LI = (0, rI.Sc)(JI);
              let XI = PI,
                HI = LI;
              if (JI.readBits(1)) {
                const II = (0, rI.Sc)(JI),
                  iI = (0, rI.Sc)(JI),
                  pI = (0, rI.Sc)(JI),
                  mI = (0, rI.Sc)(JI);
                let EI = 1,
                  gI = 1;
                const wI = 0 === eI ? kI : 0;
                1 === wI ? (EI = 2, gI = 2) : 2 === wI && (EI = 2, gI = 1), XI -= (II + iI) * EI, HI -= (pI + mI) * gI
              }
              const qI = (0, rI.Sc)(JI),
                hI = (0, rI.Sc)(JI);
              (0, rI.Sc)(JI);
              const ZI = JI.readBits(1);
              let KI = 0;
              for (let II = ZI ? 0 : iI; II <= iI; II++)(0, rI.Sc)(JI), KI = (0, rI.Sc)(JI), (0, rI.Sc)(JI);
              (0, rI.Sc)(JI), (0, rI.Sc)(JI), (0, rI.Sc)(JI), (0, rI.Sc)(JI), (0, rI.Sc)(JI), (0, rI.Sc)(JI), JI.readBits(1) && JI.readBits(1) && AI(JI), JI.skipBits(1), JI.skipBits(1), JI.readBits(1) && (JI.skipBits(4), JI.skipBits(4), (0, rI.Sc)(JI), (0, rI.Sc)(JI), JI.skipBits(1));
              const yI = (0, rI.Sc)(JI);
              if (VI(JI, yI), JI.readBits(1)) {
                const II = (0, rI.Sc)(JI);
                for (let iI = 0; iI < II; iI++)(0, rI.Sc)(JI), JI.skipBits(1)
              }
              JI.skipBits(1), JI.skipBits(1);
              let cI = 2,
                nI = 2,
                CI = 2,
                FI = 0,
                bI = 0,
                GI = {
                  num: 1,
                  den: 1
                };
              if (JI.readBits(1)) {
                const II = WI(JI, iI);
                GI = II.pixelAspectRatio, cI = II.colourPrimaries, nI = II.transferCharacteristics, CI = II.matrixCoefficients, FI = II.fullRangeFlag, bI = II.minSpatialSegmentationIdc
              }
              return {
                displayWidth: XI,
                displayHeight: HI,
                pixelAspectRatio: GI,
                colourPrimaries: cI,
                transferCharacteristics: nI,
                matrixCoefficients: CI,
                fullRangeFlag: FI,
                maxDecFrameBuffering: KI + 1,
                spsMaxSubLayersMinus1: iI,
                spsTemporalIdNestingFlag: pI,
                generalProfileSpace: mI,
                generalTierFlag: EI,
                generalProfileIdc: gI,
                generalProfileCompatibilityFlags: wI,
                generalConstraintIndicatorFlags: MI,
                generalLevelIdc: xI,
                chromaFormatIdc: kI,
                bitDepthLumaMinus8: qI,
                bitDepthChromaMinus8: hI,
                minSpatialSegmentationIdc: bI
              }
            } catch (JI) {
              return mI.c._error("Error parsing HEVC SPS:", JI), null
            }
          })(iI[0]);
          if (!gI) return null;
          let wI = 0;
          if (pI.length > 0) {
            const II = pI[0],
              JI = new uI.c(DI(II));
            JI.skipBits(16), (0, rI.Sc)(JI), (0, rI.Sc)(JI), JI.skipBits(1), JI.skipBits(1), JI.skipBits(3), JI.skipBits(1), JI.skipBits(1), (0, rI.Sc)(JI), (0, rI.Sc)(JI), (0, rI.Vc)(JI), JI.skipBits(1), JI.skipBits(1), JI.readBits(1) && (0, rI.Sc)(JI), (0, rI.Vc)(JI), (0, rI.Vc)(JI), JI.skipBits(1), JI.skipBits(1), JI.skipBits(1), JI.skipBits(1);
            const iI = JI.readBits(1),
              mI = JI.readBits(1);
            wI = iI || mI ? iI && !mI ? 2 : !iI && mI ? 3 : 0 : 0
          }
          const xI = [...JI.length ? [{
            arrayCompleteness: 1,
            nalUnitType: MI.VPS_NUT,
            nalUnits: JI
          }] : [], ...iI.length ? [{
            arrayCompleteness: 1,
            nalUnitType: MI.SPS_NUT,
            nalUnits: iI
          }] : [], ...pI.length ? [{
            arrayCompleteness: 1,
            nalUnitType: MI.PPS_NUT,
            nalUnits: pI
          }] : [], ...EI.length ? [{
            arrayCompleteness: 1,
            nalUnitType: CI(EI[0][0]),
            nalUnits: EI
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: gI.generalProfileSpace,
            generalTierFlag: gI.generalTierFlag,
            generalProfileIdc: gI.generalProfileIdc,
            generalProfileCompatibilityFlags: gI.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: gI.generalConstraintIndicatorFlags,
            generalLevelIdc: gI.generalLevelIdc,
            minSpatialSegmentationIdc: gI.minSpatialSegmentationIdc,
            parallelismType: wI,
            chromaFormatIdc: gI.chromaFormatIdc,
            bitDepthLumaMinus8: gI.bitDepthLumaMinus8,
            bitDepthChromaMinus8: gI.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: gI.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: gI.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: xI
          }
        } catch (JI) {
          return mI.c._error("Error building HEVC Decoder Configuration Record:", JI), null
        }
      },
      NI = (II, JI) => {
        const iI = II.readBits(2),
          pI = II.readBits(1),
          rI = II.readBits(5);
        let mI = 0;
        for (let uI = 0; uI < 32; uI++) mI = mI << 1 | II.readBits(1);
        const EI = new Uint8Array(6);
        for (let uI = 0; uI < 6; uI++) EI[uI] = II.readBits(8);
        const gI = II.readBits(8),
          wI = [],
          MI = [];
        for (let uI = 0; uI < JI; uI++) wI.push(II.readBits(1)), MI.push(II.readBits(1));
        if (JI > 0)
          for (let uI = JI; uI < 8; uI++) II.skipBits(2);
        for (let uI = 0; uI < JI; uI++) wI[uI] && II.skipBits(88), MI[uI] && II.skipBits(8);
        return {
          general_profile_space: iI,
          general_tier_flag: pI,
          general_profile_idc: rI,
          general_profile_compatibility_flags: mI,
          general_constraint_indicator_flags: EI,
          general_level_idc: gI
        }
      },
      AI = II => {
        for (let JI = 0; JI < 4; JI++)
          for (let iI = 0; iI < (3 === JI ? 2 : 6); iI++) {
            if (II.readBits(1)) {
              const iI = Math.min(64, 1 << 4 + (JI << 1));
              JI > 1 && (0, rI.Vc)(II);
              for (let JI = 0; JI < iI; JI++)(0, rI.Vc)(II)
            } else(0, rI.Sc)(II)
          }
      },
      VI = (II, JI) => {
        const iI = [];
        for (let pI = 0; pI < JI; pI++) iI[pI] = bI(II, pI, JI, iI)
      },
      bI = (II, JI, iI, pI) => {
        let mI = 0,
          EI = 0,
          gI = 0;
        if (0 !== JI && (EI = II.readBits(1)), EI) {
          if (JI === iI) {
            gI = JI - ((0, rI.Sc)(II) + 1)
          } else gI = JI - 1;
          II.readBits(1), (0, rI.Sc)(II);
          const EI = pI[gI] ?? 0;
          for (let JI = 0; JI <= EI; JI++) {
            II.readBits(1) || II.readBits(1)
          }
          mI = pI[gI]
        } else {
          const JI = (0, rI.Sc)(II),
            iI = (0, rI.Sc)(II);
          for (let pI = 0; pI < JI; pI++)(0, rI.Sc)(II), II.readBits(1);
          for (let pI = 0; pI < iI; pI++)(0, rI.Sc)(II), II.readBits(1);
          mI = JI + iI
        }
        return mI
      },
      WI = (II, JI) => {
        let iI = 2,
          pI = 2,
          mI = 2,
          EI = 0,
          gI = 0,
          wI = {
            num: 1,
            den: 1
          };
        if (II.readBits(1)) {
          const JI = II.readBits(8);
          if (255 === JI) wI = {
            num: II.readBits(16),
            den: II.readBits(16)
          };
          else {
            const II = KI[JI];
            II && (wI = II)
          }
        }
        return II.readBits(1) && II.readBits(1), II.readBits(1) && (II.readBits(3), EI = II.readBits(1), II.readBits(1) && (iI = II.readBits(8), pI = II.readBits(8), mI = II.readBits(8))), II.readBits(1) && ((0, rI.Sc)(II), (0, rI.Sc)(II)), II.readBits(1), II.readBits(1), II.readBits(1), II.readBits(1) && ((0, rI.Sc)(II), (0, rI.Sc)(II), (0, rI.Sc)(II), (0, rI.Sc)(II)), II.readBits(1) && (II.readBits(32), II.readBits(32), II.readBits(1) && (0, rI.Sc)(II), II.readBits(1) && GI(II, !0, JI)), II.readBits(1) && (II.readBits(1), II.readBits(1), II.readBits(1), gI = (0, rI.Sc)(II), (0, rI.Sc)(II), (0, rI.Sc)(II), (0, rI.Sc)(II), (0, rI.Sc)(II)), {
          pixelAspectRatio: wI,
          colourPrimaries: iI,
          transferCharacteristics: pI,
          matrixCoefficients: mI,
          fullRangeFlag: EI,
          minSpatialSegmentationIdc: gI
        }
      },
      GI = (II, JI, iI) => {
        let pI = !1,
          mI = !1,
          EI = !1;
        JI && (pI = 1 === II.readBits(1), mI = 1 === II.readBits(1), (pI || mI) && (EI = 1 === II.readBits(1), EI && (II.readBits(8), II.readBits(5), II.readBits(1), II.readBits(5)), II.readBits(4), II.readBits(4), EI && II.readBits(4), II.readBits(5), II.readBits(5), II.readBits(5)));
        for (let gI = 0; gI <= iI; gI++) {
          let JI = !0;
          1 === II.readBits(1) || (JI = 1 === II.readBits(1));
          let iI = !1;
          JI ? (0, rI.Sc)(II) : iI = 1 === II.readBits(1);
          let gI = 1;
          if (!iI) {
            gI = (0, rI.Sc)(II) + 1
          }
          pI && jI(II, gI, EI), mI && jI(II, gI, EI)
        }
      },
      jI = (II, JI, iI) => {
        for (let pI = 0; pI < JI; pI++)(0, rI.Sc)(II), (0, rI.Sc)(II), iI && ((0, rI.Sc)(II), (0, rI.Sc)(II)), II.readBits(1)
      },
      oI = II => {
        const JI = [];
        JI.push(II.configurationVersion), JI.push((3 & II.generalProfileSpace) << 6 | (1 & II.generalTierFlag) << 5 | 31 & II.generalProfileIdc), JI.push(II.generalProfileCompatibilityFlags >>> 24 & 255), JI.push(II.generalProfileCompatibilityFlags >>> 16 & 255), JI.push(II.generalProfileCompatibilityFlags >>> 8 & 255), JI.push(255 & II.generalProfileCompatibilityFlags), JI.push(...II.generalConstraintIndicatorFlags), JI.push(255 & II.generalLevelIdc), JI.push(240 | II.minSpatialSegmentationIdc >> 8 & 15), JI.push(255 & II.minSpatialSegmentationIdc), JI.push(252 | 3 & II.parallelismType), JI.push(252 | 3 & II.chromaFormatIdc), JI.push(248 | 7 & II.bitDepthLumaMinus8), JI.push(248 | 7 & II.bitDepthChromaMinus8), JI.push(II.avgFrameRate >> 8 & 255), JI.push(255 & II.avgFrameRate), JI.push((3 & II.constantFrameRate) << 6 | (7 & II.numTemporalLayers) << 3 | (1 & II.temporalIdNested) << 2 | 3 & II.lengthSizeMinusOne), JI.push(255 & II.arrays.length);
        for (const iI of II.arrays) {
          JI.push((1 & iI.arrayCompleteness) << 7 | 63 & iI.nalUnitType), JI.push(iI.nalUnits.length >> 8 & 255), JI.push(255 & iI.nalUnits.length);
          for (const II of iI.nalUnits) {
            JI.push(II.length >> 8 & 255), JI.push(255 & II.length);
            for (let iI = 0; iI < II.length; iI++) JI.push(II[iI])
          }
        }
        return new Uint8Array(JI)
      },
      fI = II => {
        try {
          const JI = (0, rI.Ed)(II);
          let iI = 0;
          const pI = JI.getUint8(iI++),
            mI = JI.getUint8(iI++),
            EI = mI >> 6 & 3,
            gI = mI >> 5 & 1,
            wI = 31 & mI,
            MI = JI.getUint32(iI, !1);
          iI += 4;
          const uI = II.subarray(iI, iI + 6);
          iI += 6;
          const xI = JI.getUint8(iI++),
            kI = (15 & JI.getUint8(iI++)) << 8 | JI.getUint8(iI++),
            eI = 3 & JI.getUint8(iI++),
            PI = 3 & JI.getUint8(iI++),
            DI = 7 & JI.getUint8(iI++),
            LI = 7 & JI.getUint8(iI++),
            XI = JI.getUint16(iI, !1);
          iI += 2;
          const HI = JI.getUint8(iI++),
            qI = HI >> 6 & 3,
            hI = HI >> 3 & 7,
            ZI = HI >> 2 & 1,
            KI = 3 & HI,
            yI = JI.getUint8(iI++),
            cI = [];
          for (let rI = 0; rI < yI; rI++) {
            const pI = JI.getUint8(iI++),
              rI = pI >> 7 & 1,
              mI = 63 & pI,
              EI = JI.getUint16(iI, !1);
            iI += 2;
            const gI = [];
            for (let wI = 0; wI < EI; wI++) {
              const pI = JI.getUint16(iI, !1);
              iI += 2, gI.push(II.subarray(iI, iI + pI)), iI += pI
            }
            cI.push({
              arrayCompleteness: rI,
              nalUnitType: mI,
              nalUnits: gI
            })
          }
          return {
            configurationVersion: pI,
            generalProfileSpace: EI,
            generalTierFlag: gI,
            generalProfileIdc: wI,
            generalProfileCompatibilityFlags: MI,
            generalConstraintIndicatorFlags: uI,
            generalLevelIdc: xI,
            minSpatialSegmentationIdc: kI,
            parallelismType: eI,
            chromaFormatIdc: PI,
            bitDepthLumaMinus8: DI,
            bitDepthChromaMinus8: LI,
            avgFrameRate: XI,
            constantFrameRate: qI,
            numTemporalLayers: hI,
            temporalIdNested: ZI,
            lengthSizeMinusOne: KI,
            arrays: cI
          }
        } catch (JI) {
          return mI.c._error("Error deserializing HEVC Decoder Configuration Record:", JI), null
        }
      };
    var sI;
    ! function(II) {
      II[II.audAllowed = 0] = "audAllowed", II[II.beforeFirstVcl = 1] = "beforeFirstVcl", II[II.afterFirstVcl = 2] = "afterFirstVcl", II[II.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", II[II.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(sI || (sI = {}));
    const tI = {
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
      SI = II => {
        const JI = new uI.c(II);
        if (2 !== JI.readBits(2)) return null;
        const iI = JI.readBits(1),
          mI = (JI.readBits(1) << 1) + iI;
        3 === mI && JI.skipBits(1);
        if (1 === JI.readBits(1)) return null;
        if (0 !== JI.readBits(1)) return null;
        JI.skipBits(2);
        if (4817730 !== JI.readBits(24)) return null;
        let EI = 8;
        if (mI >= 2) {
          EI = JI.readBits(1) ? 12 : 10
        }
        const gI = JI.readBits(3);
        let wI = 0,
          MI = 0;
        if (7 !== gI) {
          if (MI = JI.readBits(1), 1 === mI || 3 === mI) {
            const II = JI.readBits(1),
              iI = JI.readBits(1);
            wI = II || iI ? II && !iI ? 2 : 1 : 3, JI.skipBits(1)
          } else wI = 1
        } else wI = 3, MI = 1;
        const xI = (JI.readBits(16) + 1) * (JI.readBits(16) + 1);
        let kI = (0, rI.vc)(pI.p).level;
        for (const rI of pI.p)
          if (xI <= rI.maxPictureSize) {
            kI = rI.level;
            break
          } const eI = tI[gI];
        return {
          profile: mI,
          level: kI,
          bitDepth: EI,
          chromaSubsampling: wI,
          videoFullRangeFlag: MI,
          colourPrimaries: eI?.colourPrimaries ?? 2,
          transferCharacteristics: eI?.transferCharacteristics ?? 2,
          matrixCoefficients: eI?.matrixCoefficients ?? 2
        }
      },
      TI = function*(II) {
        const JI = new uI.c(II),
          iI = () => {
            let II = 0;
            for (let iI = 0; iI < 8; iI++) {
              const pI = JI.readAlignedByte();
              if (II += (127 & pI) * 2 ** (7 * iI), !(128 & pI)) break;
              if (7 === iI && 128 & pI) return null
            }
            return II > 2 ** 32 - 1 ? null : II
          };
        for (; JI.getBitsLeft() >= 8;) {
          JI.skipBits(1);
          const pI = JI.readBits(4),
            mI = JI.readBits(1),
            EI = JI.readBits(1);
          let gI;
          if (JI.skipBits(1), mI && JI.skipBits(8), EI) {
            const II = iI();
            if (null === II) return;
            gI = II
          } else gI = Math.floor(JI.getBitsLeft() / 8);
          (0, rI.O)(JI.pos % 8 === 0), yield {
            type: pI,
            data: II.subarray(JI.pos / 8, JI.pos / 8 + gI)
          }, JI.skipBits(8 * gI)
        }
      },
      dI = II => {
        for (const {
            type: JI,
            data: iI
          }
          of TI(II)) {
          if (1 !== JI) continue;
          const II = new uI.c(iI),
            pI = II.readBits(3),
            rI = (II.readBits(1), II.readBits(1));
          let mI = 0,
            EI = 0,
            gI = 0;
          if (rI) mI = II.readBits(5);
          else {
            let JI = 0;
            if (II.readBits(1)) {
              II.skipBits(32), II.skipBits(32);
              if (II.readBits(1)) {
                let JI = 0;
                for (; JI < 32 && !II.readBits(1);) JI++;
                JI < 32 && II.skipBits(JI)
              }
              JI = II.readBits(1), JI && (gI = II.readBits(5), II.skipBits(32), II.skipBits(5), II.skipBits(5))
            }
            const iI = II.readBits(1),
              pI = II.readBits(5);
            for (let rI = 0; rI <= pI; rI++) {
              II.skipBits(12);
              const pI = II.readBits(5);
              if (0 === rI && (mI = pI), pI > 7) {
                const JI = II.readBits(1);
                0 === rI && (EI = JI)
              }
              if (JI) {
                if (II.readBits(1)) {
                  const JI = gI + 1;
                  II.skipBits(JI), II.skipBits(JI), II.skipBits(1)
                }
              }
              if (iI) {
                II.readBits(1) && II.skipBits(4)
              }
            }
          }
          const wI = II.readBits(4),
            MI = II.readBits(4),
            xI = wI + 1;
          II.skipBits(xI);
          const kI = MI + 1;
          II.skipBits(kI);
          let eI = 0;
          if (eI = rI ? 0 : II.readBits(1), eI && (II.skipBits(4), II.skipBits(3)), II.skipBits(1), II.skipBits(1), II.skipBits(1), !rI) {
            II.skipBits(1), II.skipBits(1), II.skipBits(1), II.skipBits(1);
            const JI = II.readBits(1);
            JI && (II.skipBits(1), II.skipBits(1));
            let iI = 0;
            if (iI = II.readBits(1) ? 2 : II.readBits(1), iI > 0) {
              II.readBits(1) || II.skipBits(1)
            }
            JI && II.skipBits(3)
          }
          II.skipBits(1), II.skipBits(1), II.skipBits(1);
          const PI = II.readBits(1);
          let DI = 8;
          if (2 === pI && PI) {
            DI = II.readBits(1) ? 12 : 10
          } else pI <= 2 && (DI = PI ? 10 : 8);
          let LI = 0;
          1 !== pI && (LI = II.readBits(1));
          let XI = 2,
            HI = 2,
            qI = 2;
          II.readBits(1) && (XI = II.readBits(8), HI = II.readBits(8), qI = II.readBits(8));
          let hI = 0,
            ZI = 1,
            KI = 1,
            yI = 0;
          return LI ? hI = II.readBits(1) : 1 === XI && 13 === HI && 0 === qI ? (hI = 1, ZI = 0, KI = 0) : (hI = II.readBits(1), 0 === pI ? (ZI = 1, KI = 1) : 1 === pI ? (ZI = 0, KI = 0) : 12 === DI ? (ZI = II.readBits(1), KI = ZI ? II.readBits(1) : 0) : (ZI = 1, KI = 0), ZI && KI && (yI = II.readBits(2))), {
            profile: pI,
            level: mI,
            tier: EI,
            bitDepth: DI,
            monochrome: LI,
            chromaSubsamplingX: ZI,
            chromaSubsamplingY: KI,
            chromaSamplePosition: yI,
            videoFullRangeFlag: hI,
            colourPrimaries: XI,
            transferCharacteristics: HI,
            matrixCoefficients: qI
          }
        }
        return null
      },
      aI = II => 2 !== II.colourPrimaries || 2 !== II.transferCharacteristics || 2 !== II.matrixCoefficients,
      OI = II => {
        const JI = (0, rI.Ed)(II),
          iI = JI.getUint8(9),
          pI = JI.getUint16(10, !0),
          mI = JI.getUint32(12, !0),
          EI = JI.getInt16(16, !0),
          gI = JI.getUint8(18);
        let wI = null;
        return gI && (wI = II.subarray(19, 21 + iI)), {
          outputChannelCount: iI,
          preSkip: pI,
          inputSampleRate: mI,
          outputGain: EI,
          channelMappingFamily: gI,
          channelMappingTable: wI
        }
      },
      YI = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      RI = II => {
        const JI = II[0] >> 3,
          iI = 3 & II[0];
        let pI;
        return pI = 0 === iI ? 1 : 1 === iI || 2 === iI ? 2 : 63 & II[1], {
          durationInSamples: YI[JI] * pI
        }
      },
      QI = II => {
        if (II.length < 7) throw new Error("Setup header is too short.");
        if (5 !== II[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...II.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const JI = II.length,
          iI = new Uint8Array(JI);
        for (let uI = 0; uI < JI; uI++) iI[uI] = II[JI - 1 - uI];
        const pI = new uI.c(iI);
        let rI = 0;
        for (; pI.getBitsLeft() > 97;)
          if (1 === pI.readBits(1)) {
            rI = pI.pos;
            break
          } if (0 === rI) throw new Error("Invalid Setup header: framing bit not found.");
        let mI = 0,
          EI = !1,
          gI = 0;
        for (; pI.getBitsLeft() >= 97;) {
          const II = pI.pos,
            JI = pI.readBits(8),
            iI = pI.readBits(16),
            rI = pI.readBits(16);
          if (JI > 63 || 0 !== iI || 0 !== rI) {
            pI.pos = II;
            break
          }
          if (pI.skipBits(1), mI++, mI > 64) break;
          pI.clone().readBits(6) + 1 === mI && (EI = !0, gI = mI)
        }
        if (!EI) throw new Error("Invalid Setup header: mode header not found.");
        if (gI > 63) throw new Error(`Unsupported mode count: ${gI}.`);
        const wI = gI;
        pI.pos = 0, pI.skipBits(rI);
        const MI = Array(wI).fill(0);
        for (let uI = wI - 1; uI >= 0; uI--) pI.skipBits(40), MI[uI] = pI.readBits(1);
        return {
          modeBlockflags: MI
        }
      },
      UI = (II, JI, iI) => {
        switch (II) {
          case "avc":
            for (const II of ((II, JI) => {
                if (JI.description) {
                  const iI = 3 & (0, rI.Gd)(JI.description)[4];
                  return eI(II, iI + 1)
                }
                return kI(II)
              })(iI, JI)) {
              const JI = iI[II.offset],
                pI = PI(JI);
              if (pI >= wI.NON_IDR_SLICE && pI <= wI.SLICE_DPC) return "delta";
              if (pI === wI.IDR) return "key";
              if (pI === wI.SEI && !(0, rI.Qb)()) {
                const JI = iI.subarray(II.offset, II.offset + II.length),
                  pI = DI(JI);
                let mI = 1;
                do {
                  let II = 0;
                  for (;;) {
                    const JI = pI[mI++];
                    if (void 0 === JI) break;
                    if (II += JI, JI < 255) break
                  }
                  let JI = 0;
                  for (;;) {
                    const II = pI[mI++];
                    if (void 0 === II) break;
                    if (JI += II, II < 255) break
                  }
                  if (II === 6) {
                    const II = new uI.c(pI);
                    II.pos = 8 * mI;
                    const JI = (0, rI.Sc)(II),
                      iI = II.readBits(1);
                    if (0 === JI && 1 === iI) return "key"
                  }
                  mI += JI
                } while (mI < pI.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const II of nI(iI, JI)) {
              const JI = CI(iI[II.offset]);
              if (JI < MI.BLA_W_LP) return "delta";
              if (JI <= MI.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & iI[0]) ? "key" : "delta";
          case "vp9": {
            const II = new uI.c(iI);
            if (2 !== II.readBits(2)) return null;
            const JI = II.readBits(1);
            3 === (II.readBits(1) << 1) + JI && II.skipBits(1);
            if (II.readBits(1)) return null;
            return 0 === II.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let II = !1;
            for (const {
                type: JI,
                data: pI
              }
              of TI(iI))
              if (1 === JI) {
                const JI = new uI.c(pI);
                JI.skipBits(4), II = !!JI.readBits(1)
              } else if (3 === JI || 6 === JI || 7 === JI) {
              if (II) return "key";
              const JI = new uI.c(pI);
              if (JI.readBits(1)) return null;
              return 0 === JI.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, rI.N)(II), (0, rI.O)(!1)
        }
      };
    var lI;
    ! function(II) {
      II[II.STREAMINFO = 0] = "STREAMINFO", II[II.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", II[II.PICTURE = 6] = "PICTURE"
    }(lI || (lI = {}));
    const vI = (II, JI, iI) => {
        const pI = [II],
          mI = rI.xd.encode(xI.d);
        let EI = new Uint8Array(4 + mI.length),
          gI = new DataView(EI.buffer);
        gI.setUint32(0, mI.length, !0), EI.set(mI, 4), pI.push(EI);
        const wI = [],
          MI = (II, JI) => {
            const iI = `${II}=${JI}`,
              mI = rI.xd.encode(iI);
            EI = new Uint8Array(4 + mI.length), gI = new DataView(EI.buffer), gI.setUint32(0, mI.length, !0), EI.set(mI, 4), pI.push(EI), wI.push(II)
          };
        for (const {
            key: xI,
            value: DI
          }
          of(0, rI.tc)(JI)) switch (xI) {
          case "title":
            MI("TITLE", DI);
            break;
          case "description":
            MI("DESCRIPTION", DI);
            break;
          case "artist":
            MI("ARTIST", DI);
            break;
          case "album":
            MI("ALBUM", DI);
            break;
          case "albumArtist":
            MI("ALBUMARTIST", DI);
            break;
          case "genre":
            MI("GENRE", DI);
            break;
          case "date":
            MI("DATE", DI.toISOString().slice(0, 10));
            break;
          case "comment":
            MI("COMMENT", DI);
            break;
          case "lyrics":
            MI("LYRICS", DI);
            break;
          case "trackNumber":
            MI("TRACKNUMBER", DI.toString());
            break;
          case "tracksTotal":
            MI("TRACKTOTAL", DI.toString());
            break;
          case "discNumber":
            MI("DISCNUMBER", DI.toString());
            break;
          case "discsTotal":
            MI("DISCTOTAL", DI.toString());
            break;
          case "beatsPerMinute":
            MI("BPM", DI.toString());
            break;
          case "images":
            if (!iI) break;
            for (const II of DI) {
              const JI = "coverFront" === II.kind ? 3 : "coverBack" === II.kind ? 4 : 0,
                iI = new Uint8Array(II.mimeType.length);
              for (let rI = 0; rI < II.mimeType.length; rI++) iI[rI] = II.mimeType.charCodeAt(rI);
              const pI = rI.xd.encode(II.description ?? ""),
                mI = new Uint8Array(8 + iI.length + 4 + pI.length + 16 + 4 + II.data.length),
                EI = (0, rI.Ed)(mI);
              EI.setUint32(0, JI, !1), EI.setUint32(4, iI.length, !1), mI.set(iI, 8), EI.setUint32(8 + iI.length, pI.length, !1), mI.set(pI, 12 + iI.length), EI.setUint32(28 + iI.length + pI.length, II.data.length, !1), mI.set(II.data, 32 + iI.length + pI.length);
              MI("METADATA_BLOCK_PICTURE", (0, rI.V)(mI))
            }
            break;
          case "raw":
            break;
          default:
            (0, rI.N)(xI)
        }
        if (JI.raw)
          for (const rI in JI.raw) {
            const II = JI.raw[rI] ?? JI.raw[rI.toLowerCase()];
            if ("vendor" !== rI && null != II && !wI.includes(rI))
              if ("string" === typeof II) MI(rI, II);
              else if (Array.isArray(II)) {
              if (II.every((II => "string" === typeof II)))
                for (const JI of II) MI(rI, JI)
            }
          }
        const uI = new Uint8Array(4);
        (0, rI.Ed)(uI).setUint32(0, wI.length, !0), pI.splice(2, 0, uI);
        const kI = pI.reduce(((II, JI) => II + JI.length), 0),
          eI = new Uint8Array(kI);
        let PI = 0;
        for (const rI of pI) eI.set(rI, PI), PI += rI.length;
        return eI
      },
      zI = II => {
        if (II.length < 7) return null;
        if (11 !== II[0] || 119 !== II[1]) return null;
        const JI = new uI.c(II);
        JI.skipBits(16), JI.skipBits(16);
        const iI = JI.readBits(2);
        if (3 === iI) return null;
        const pI = JI.readBits(6),
          rI = JI.readBits(5);
        if (rI > 8) return null;
        const mI = JI.readBits(3),
          EI = JI.readBits(3);
        0 !== (1 & EI) && 1 !== EI && JI.skipBits(2), 0 !== (4 & EI) && JI.skipBits(2), 2 === EI && JI.skipBits(2);
        return {
          fscod: iI,
          bsid: rI,
          bsmod: mI,
          acmod: EI,
          lfeon: JI.readBits(1),
          bitRateCode: Math.floor(pI / 2)
        }
      },
      BI = new Uint8Array([5, 4, 65, 67, 45, 51]),
      IJ = new Uint8Array([5, 4, 69, 65, 67, 51]),
      JJ = [1, 2, 3, 6],
      iJ = II => {
        if (II.length < 6) return null;
        if (11 !== II[0] || 119 !== II[1]) return null;
        const JI = new uI.c(II);
        JI.skipBits(16);
        const iI = JI.readBits(2);
        if (JI.skipBits(3), 0 !== iI && 2 !== iI) return null;
        const pI = JI.readBits(11),
          rI = JI.readBits(2);
        let mI, wI = 0;
        3 === rI ? (wI = JI.readBits(2), mI = 3) : mI = JI.readBits(2);
        const MI = JI.readBits(3),
          xI = JI.readBits(1),
          kI = JI.readBits(5);
        if (kI < 11 || kI > 16) return null;
        const eI = JJ[mI];
        let PI;
        PI = rI < 3 ? EI[rI] / 1e3 : gI[wI] / 1e3;
        return {
          dataRate: Math.round((pI + 1) * PI / (16 * eI)),
          substreams: [{
            fscod: rI,
            fscod2: wI,
            bsid: kI,
            bsmod: 0,
            acmod: MI,
            lfeon: xI,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      pJ = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      rJ = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      mJ = [16, 16, 20, 20, 0, 24, 24, 0],
      EJ = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      gJ = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      wJ = [32e3, 44100, 48e3, 0],
      MJ = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      uJ = [512, 1024, 2048, 4096],
      xJ = II => {
        const JI = kJ(II),
          iI = (0, rI.Ed)(II);
        let pI = JI ? 4 * Math.ceil(JI.frameSize / 4) : 0,
          mI = null;
        for (; pI + 4 <= II.length && 1683496997 === iI.getUint32(pI);) {
          const JI = eJ(II.subarray(pI));
          if (!JI) break;
          mI ??= JI, pI += JI.frameSize
        }
        if (JI) return {
          frameSize: mI ? pI : JI.frameSize,
          sampleRate: JI.sampleRate,
          numberOfChannels: JI.numberOfChannels,
          sampleCount: JI.sampleCount,
          channelLayout: JI.channelLayout,
          pcmResolution: JI.pcmResolution,
          bitRate: JI.bitRate,
          core: JI,
          hasExtensions: null !== mI
        };
        if (!mI?.asset) return null;
        const {
          asset: EI
        } = mI;
        return {
          frameSize: pI,
          sampleRate: EI.sampleRate,
          numberOfChannels: EI.numberOfChannels,
          sampleCount: EI.sampleCount,
          channelLayout: EI.channelLayout,
          pcmResolution: EI.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      kJ = II => {
        if (II.length < 18) return null;
        if (127 !== II[0] || 254 !== II[1] || 128 !== II[2] || 1 !== II[3]) return null;
        const JI = new uI.c(II);
        if (JI.skipBits(32), JI.skipBits(1), 31 !== JI.readBits(5)) return null;
        const iI = JI.readBits(1),
          pI = JI.readBits(7) + 1;
        if (pI % 8 !== 0) return null;
        const rI = JI.readBits(14) + 1;
        if (rI < 96) return null;
        const mI = JI.readBits(6);
        if (mI >= EJ.length) return null;
        const EI = pJ[JI.readBits(4)];
        if (0 === EI) return null;
        const gI = rJ[JI.readBits(5)];
        if (0 !== JI.readBits(1)) return null;
        JI.skipBits(4), JI.skipBits(5);
        const wI = JI.readBits(2);
        if (3 === wI) return null;
        JI.skipBits(1), iI && JI.skipBits(16), JI.skipBits(7);
        const MI = mJ[JI.readBits(3)];
        if (0 === MI) return null;
        const xI = 0 !== wI;
        return {
          frameSize: rI,
          sampleRate: EI,
          numberOfChannels: EJ[mI] + (xI ? 1 : 0),
          sampleCount: 32 * pI,
          channelLayout: gJ[mI] | (xI ? 8 : 0),
          amode: mI,
          lfePresent: xI,
          bitRate: gI,
          pcmResolution: MI
        }
      },
      eJ = II => {
        if (II.length < 10) return null;
        if (100 !== II[0] || 88 !== II[1] || 32 !== II[2] || 37 !== II[3]) return null;
        const JI = new uI.c(II);
        JI.skipBits(32), JI.skipBits(8);
        const iI = JI.readBits(2),
          pI = JI.readBits(1),
          mI = 8 + 4 * pI,
          EI = 16 + 4 * pI;
        JI.skipBits(mI);
        const gI = JI.readBits(EI) + 1,
          wI = {
            frameSize: gI,
            asset: null
          };
        if (!JI.readBits(1)) return wI;
        const MI = wJ[JI.readBits(2)],
          xI = 512 * (JI.readBits(3) + 1);
        JI.readBits(1) && JI.skipBits(36);
        const kI = JI.readBits(3) + 1,
          eI = JI.readBits(3) + 1,
          PI = [];
        for (let rI = 0; rI < kI; rI++) PI.push(JI.readBits(iI + 1));
        for (const uI of PI) JI.skipBits(8 * (0, rI.Nc)(uI));
        if (JI.readBits(1)) {
          JI.skipBits(2);
          const II = JI.readBits(2) + 1 << 2,
            iI = JI.readBits(2) + 1;
          JI.skipBits(iI * II)
        }
        for (let rI = 0; rI < eI; rI++) JI.skipBits(EI);
        JI.skipBits(9), JI.skipBits(3), JI.readBits(1) && JI.skipBits(4), JI.readBits(1) && JI.skipBits(24), JI.readBits(1) && JI.skipBits(8 * (JI.readBits(10) + 1));
        const DI = JI.readBits(5) + 1,
          LI = MJ[JI.readBits(4)],
          XI = JI.readBits(8) + 1;
        let HI = 0;
        if (JI.readBits(1) && (XI > 2 && JI.skipBits(1), XI > 6 && JI.skipBits(1), JI.readBits(1))) {
          const II = JI.readBits(2) + 1 << 2;
          HI = JI.readBits(II)
        }
        return 0 === MI || JI.getBitsLeft() < 0 ? wI : {
          frameSize: gI,
          asset: {
            sampleRate: LI,
            numberOfChannels: XI,
            sampleCount: Math.round(xI * LI / MI),
            channelLayout: HI,
            pcmResolution: DI
          }
        }
      },
      PJ = II => {
        const JI = new Uint8Array(20),
          iI = (0, rI.Ed)(JI);
        iI.setUint32(0, II.sampleRate), iI.setUint32(4, II.bitRate), iI.setUint32(8, II.bitRate), JI[12] = II.pcmResolution;
        const pI = II.core && !II.hasExtensions ? 1 : 0,
          mI = new uI.c(JI);
        return mI.seekToByte(13), mI.writeBits(2, Math.max(uJ.indexOf(II.sampleCount), 0)), mI.writeBits(5, pI), mI.writeBits(1, II.core?.lfePresent ? 1 : 0), mI.writeBits(6, II.core?.amode ?? 0), mI.writeBits(14, II.core ? II.core.frameSize - 1 : 0), mI.writeBits(1, 0), mI.writeBits(3, 0), mI.writeBits(16, II.channelLayout), mI.writeBits(1, 0), mI.writeBits(1, 0), mI.writeBits(1, 0), mI.writeBits(5, 0), JI
      }
  },
  43020: (II, JI, iI) => {
    iI.d(JI, {
      B: () => hI,
      D: () => AI,
      E: () => NI,
      I: () => FI,
      M: () => CI,
      N: () => sI,
      P: () => tI,
      Q: () => oI,
      c: () => wI,
      d: () => uI,
      f: () => gI,
      g: () => cI,
      h: () => EI,
      i: () => MI,
      l: () => mI,
      p: () => kI,
      q: () => yI,
      s: () => qI,
      v: () => KI,
      z: () => ZI
    });
    var pI = iI(43029),
      rI = iI(42986);
    const mI = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      EI = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      gI = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      wI = [...gI, ...EI],
      MI = ["webvtt"],
      uI = [{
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
      xI = [{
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
      kI = [{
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
      eI = [{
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
      PI = ".01.01.01.01.00",
      DI = ".0.110.01.01.01.0",
      LI = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      XI = ["dtsc", "dtsh", "dtsl", "dtse"],
      HI = [{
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
      qI = (II, JI, iI, pI, mI) => {
        if ("avc" === II) {
          const II = 100,
            mI = Math.ceil(JI / 16) * Math.ceil(iI / 16),
            EI = uI.find((II => mI <= II.maxMacroblocks && pI <= II.maxBitrate)) ?? (0, rI.vc)(uI),
            gI = EI ? EI.level : 0;
          return `avc1.${II.toString(16).padStart(2,"0")}${"00"}${gI.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === II) {
          const II = "",
            mI = 1,
            EI = "6",
            gI = JI * iI,
            wI = xI.find((II => gI <= II.maxPictureSize && pI <= II.maxBitrate)) ?? (0, rI.vc)(xI),
            MI = "B0";
          return `hev1.${II}${mI}.${EI}.${wI.tier}${wI.level}.${MI}`
        }
        if ("vp8" === II) return "vp8";
        if ("vp9" === II) {
          const II = JI * iI,
            mI = "08";
          return `vp09.${"00"}.${(kI.find((JI=>II<=JI.maxPictureSize&&pI<=JI.maxBitrate))??(0,rI.vc)(kI)).level.toString().padStart(2,"0")}.${mI}`
        }
        if ("av1" === II) {
          const II = 0,
            mI = JI * iI,
            EI = eI.find((II => mI <= II.maxPictureSize && pI <= II.maxBitrate)) ?? (0, rI.vc)(eI),
            gI = "08";
          return `av01.${II}.${EI.level.toString().padStart(2,"0")}${EI.tier}.${gI}`
        }
        if ("prores" === II) {
          const II = 2073600,
            rI = Math.pow(JI * iI / II, .95),
            EI = HI.filter((II => II.alpha === mI));
          let gI = EI[0].fourCc,
            wI = 1 / 0;
          for (const {
              fourCc: JI,
              bitrate: iI
            }
            of EI) {
            const II = Math.abs(iI * rI - pI);
            II < wI && (wI = II, gI = JI)
          }
          return gI
        }
        throw (0, rI.N)(II), new TypeError(`Unhandled codec '${String(II)}'.`)
      },
      hI = II => {
        const JI = II.split(".");
        return [1, 1, Number(JI[1]), 2, 1, Number(JI[2]), 3, 1, Number(JI[3]), 4, 1, JI[4] ? Number(JI[4]) : 1]
      },
      ZI = II => {
        const JI = II.split("."),
          iI = Number(JI[1]),
          pI = JI[2],
          rI = (iI << 5) + Number(pI.slice(0, -1)),
          mI = "H" === pI.slice(-1) ? 1 : 0,
          EI = Number(JI[3]);
        return [129, rI, (mI << 7) + ((8 === EI ? 0 : 1) << 6) + ((12 === EI ? 1 : 0) << 5) + ((JI[4] ? Number(JI[4]) : 0) << 4) + ((JI[5] ? Number(JI[5][0]) : 1) << 3) + ((JI[5] ? Number(JI[5][1]) : 1) << 2) + (JI[5] ? Number(JI[5][2]) : 0), 0]
      },
      KI = II => {
        const {
          codec: JI,
          codecDescription: iI,
          colorSpace: mI,
          avcCodecInfo: EI,
          hevcCodecInfo: gI,
          vp9CodecInfo: wI,
          av1CodecInfo: MI,
          proresFormat: uI
        } = II;
        if ("avc" === JI) {
          if ((0, rI.O)(null !== II.avcType), EI) {
            const JI = new Uint8Array([EI.avcProfileIndication, EI.profileCompatibility, EI.avcLevelIndication]);
            return `avc${II.avcType}.${(0,rI.Z)(JI)}`
          }
          if (!iI || iI.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${II.avcType}.${(0,rI.Z)(iI.subarray(1,4))}`
        }
        if ("hevc" === JI) {
          let II, JI, pI, mI, EI, wI;
          if (gI) II = gI.generalProfileSpace, JI = gI.generalProfileIdc, pI = (0, rI.Xc)(gI.generalProfileCompatibilityFlags), mI = gI.generalTierFlag, EI = gI.generalLevelIdc, wI = [...gI.generalConstraintIndicatorFlags];
          else {
            if (!iI || iI.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const gI = (0, rI.Ed)(iI),
              MI = gI.getUint8(1);
            II = MI >> 6 & 3, JI = 31 & MI, pI = (0, rI.Xc)(gI.getUint32(2)), mI = MI >> 5 & 1, EI = gI.getUint8(12), wI = [];
            for (let II = 0; II < 6; II++) wI.push(gI.getUint8(6 + II))
          }
          let MI = "hev1.";
          for (MI += ["", "A", "B", "C"][II] + JI, MI += ".", MI += pI.toString(16).toUpperCase(), MI += ".", MI += 0 === mI ? "L" : "H", MI += EI; wI.length > 0 && 0 === wI[wI.length - 1];) wI.pop();
          return wI.length > 0 && (MI += ".", MI += wI.map((II => II.toString(16).toUpperCase())).join(".")), MI
        }
        if ("vp8" === JI) return "vp8";
        if ("vp9" === JI) {
          if (!wI) {
            const JI = II.width * II.height;
            let iI = (0, rI.vc)(kI).level;
            for (const II of kI)
              if (JI <= II.maxPictureSize) {
                iI = II.level;
                break
              } return `vp09.00.${iI.toString().padStart(2,"0")}.08`
          }
          let JI = `vp09.${wI.profile.toString().padStart(2,"0")}.${wI.level.toString().padStart(2,"0")}.${wI.bitDepth.toString().padStart(2,"0")}.${wI.chromaSubsampling.toString().padStart(2,"0")}`;
          return JI += `.${wI.colourPrimaries.toString().padStart(2,"0")}.${wI.transferCharacteristics.toString().padStart(2,"0")}.${wI.matrixCoefficients.toString().padStart(2,"0")}.${wI.videoFullRangeFlag.toString().padStart(2,"0")}`, JI.endsWith(PI) && (JI = JI.slice(0, -15)), JI
        }
        if ("av1" === JI) {
          if (!MI) {
            const JI = II.width * II.height;
            let iI = (0, rI.vc)(kI).level;
            for (const II of kI)
              if (JI <= II.maxPictureSize) {
                iI = II.level;
                break
              } return `av01.0.${iI.toString().padStart(2,"0")}M.08`
          }
          const JI = MI.profile,
            iI = MI.level.toString().padStart(2, "0"),
            EI = MI.tier ? "H" : "M",
            gI = MI.bitDepth.toString().padStart(2, "0"),
            wI = MI.monochrome ? "1" : "0",
            uI = 100 * MI.chromaSubsamplingX + 10 * MI.chromaSubsamplingY + 1 * (MI.chromaSubsamplingX && MI.chromaSubsamplingY ? MI.chromaSamplePosition : 0);
          let xI, eI, PI, LI;
          (0, pI.p)(MI) ? (xI = MI.colourPrimaries, eI = MI.transferCharacteristics, PI = MI.matrixCoefficients, LI = MI.videoFullRangeFlag) : (xI = mI?.primaries ? rI.f[mI.primaries] : 1, eI = mI?.transfer ? rI.z[mI.transfer] : 1, PI = mI?.matrix ? rI.o[mI.matrix] : 1, LI = mI?.fullRange ? 1 : 0);
          let XI = `av01.${JI}.${iI}${EI}.${gI}`;
          return XI += `.${wI}.${uI.toString().padStart(3,"0")}`, XI += `.${xI.toString().padStart(2,"0")}`, XI += `.${eI.toString().padStart(2,"0")}`, XI += `.${PI.toString().padStart(2,"0")}`, XI += `.${LI}`, XI.endsWith(DI) && (XI = XI.slice(0, -17)), XI
        }
        if ("prores" === JI) return uI ?? "apch";
        throw null !== JI && (0, rI.N)(JI), new TypeError(`Unhandled codec '${JI}'.`)
      },
      yI = (II, JI, iI) => {
        if ("aac" === II) return JI >= 2 && iI <= 24e3 ? "mp4a.40.29" : iI <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === II) return "mp3";
        if ("opus" === II) return "opus";
        if ("vorbis" === II) return "vorbis";
        if ("flac" === II) return "flac";
        if ("ac3" === II) return "ac-3";
        if ("eac3" === II) return "ec-3";
        if ("dts" === II) return "dtsc";
        if (EI.includes(II)) return II;
        throw new TypeError(`Unhandled codec '${II}'.`)
      },
      cI = 48e3,
      nI = /^pcm-([usf])(\d+)(be)?$/,
      CI = II => {
        if ((0, rI.O)(EI.includes(II)), "ulaw" === II) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === II) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const JI = nI.exec(II);
        let iI;
        (0, rI.O)(JI), iI = "u" === JI[1] ? "unsigned" : "s" === JI[1] ? "signed" : "float";
        return {
          dataType: iI,
          sampleSize: Number(JI[2]) / 8,
          littleEndian: "be" !== JI[3],
          silentValue: "pcm-u8" === II ? 128 : 0
        }
      },
      FI = II => II.startsWith("avc1") || II.startsWith("avc3") ? "avc" : II.startsWith("hev1") || II.startsWith("hvc1") ? "hevc" : "vp8" === II ? "vp8" : II.startsWith("vp09") ? "vp9" : II.startsWith("av01") ? "av1" : LI.includes(II) ? "prores" : "mp3" === II || "mp4a.69" === II || "mp4a.6B" === II || "mp4a.6b" === II || "mp4a.40.34" === II ? "mp3" : II.startsWith("mp4a.40.") || "mp4a.67" === II ? "aac" : "opus" === II || "Opus" === II ? "opus" : "vorbis" === II ? "vorbis" : "flac" === II ? "flac" : "ac-3" === II || "ac3" === II ? "ac3" : "ec-3" === II || "eac3" === II ? "eac3" : XI.includes(II) ? "dts" : "ulaw" === II ? "ulaw" : "alaw" === II ? "alaw" : nI.test(II) ? II : "webvtt" === II ? "webvtt" : null,
      NI = II => "avc" === II ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === II ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      AI = II => "aac" === II ? {
        aac: {
          format: "aac"
        }
      } : "opus" === II ? {
        opus: {
          format: "opus"
        }
      } : {},
      VI = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...LI],
      bI = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      WI = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      GI = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      jI = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      oI = (II, JI) => {
        if (!II) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof II) throw new TypeError("Video chunk metadata must be an object.");
        if (!II.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof II.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof II.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!VI.some((JI => II.decoderConfig.codec.startsWith(JI)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(II.decoderConfig.codedWidth) || II.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(II.decoderConfig.codedHeight) || II.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== II.decoderConfig.displayAspectWidth && (!Number.isInteger(II.decoderConfig.displayAspectWidth) || II.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== II.decoderConfig.displayAspectHeight && (!Number.isInteger(II.decoderConfig.displayAspectHeight) || II.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== II.decoderConfig.displayAspectWidth !== (void 0 !== II.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== II.decoderConfig.description && !(0, rI.Pb)(II.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== II.decoderConfig.colorSpace) {
          const {
            colorSpace: JI
          } = II.decoderConfig;
          if ("object" !== typeof JI) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const iI = Object.keys(rI.f);
          if (null != JI.primaries && !iI.includes(JI.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${iI.join(", ")}.`);
          const pI = Object.keys(rI.z);
          if (null != JI.transfer && !pI.includes(JI.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${pI.join(", ")}.`);
          const mI = Object.keys(rI.o);
          if (null != JI.matrix && !mI.includes(JI.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${mI.join(", ")}.`);
          if (null != JI.fullRange && "boolean" !== typeof JI.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (II.decoderConfig.codec.startsWith("avc1") || II.decoderConfig.codec.startsWith("avc3")) {
          if (!bI.test(II.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (II.decoderConfig.codec.startsWith("hev1") || II.decoderConfig.codec.startsWith("hvc1")) {
          if (!WI.test(II.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (II.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== II.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (II.decoderConfig.codec.startsWith("vp09")) {
          if (!GI.test(II.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (II.decoderConfig.codec.startsWith("av01")) {
          if (!jI.test(II.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (LI.some((JI => II.decoderConfig.codec.startsWith(JI))) && !LI.some((JI => II.decoderConfig.codec === JI))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${LI.join(", ")}.`);
        if (null !== JI && FI(II.decoderConfig.codec) !== JI) throw new TypeError(`Video chunk metadata decoder configuration codec string '${II.decoderConfig.codec}' does not fit to the track codec '${JI}'.`)
      },
      fI = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      sI = (II, JI) => {
        if (!II) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof II) throw new TypeError("Audio chunk metadata must be an object.");
        if (!II.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof II.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof II.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!fI.some((JI => II.decoderConfig.codec.startsWith(JI)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(II.decoderConfig.sampleRate) || II.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(II.decoderConfig.numberOfChannels) || II.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== II.decoderConfig.description && !(0, rI.Pb)(II.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (II.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== II.decoderConfig.codec && "mp4a.6B" !== II.decoderConfig.codec && "mp4a.6b" !== II.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(II.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (II.decoderConfig.codec.startsWith("mp3") || II.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== II.decoderConfig.codec && "mp4a.69" !== II.decoderConfig.codec && "mp4a.6B" !== II.decoderConfig.codec && "mp4a.6b" !== II.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (II.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== II.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (II.decoderConfig.description && II.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (II.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== II.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!II.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (II.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== II.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const JI = 42;
          if (!II.decoderConfig.description || II.decoderConfig.description.byteLength < JI) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (II.decoderConfig.codec.startsWith("ac-3") || II.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== II.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (II.decoderConfig.codec.startsWith("ec-3") || II.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== II.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (II.decoderConfig.codec.startsWith("dts")) {
          if (!XI.includes(II.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${XI.join(", ")}.`)
        } else if ((II.decoderConfig.codec.startsWith("pcm") || II.decoderConfig.codec.startsWith("ulaw") || II.decoderConfig.codec.startsWith("alaw")) && !EI.includes(II.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${EI.join(", ")}).`);
        if (null !== JI && FI(II.decoderConfig.codec) !== JI) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${II.decoderConfig.codec}' does not fit to the track codec '${JI}'.`)
      },
      tI = II => {
        if (!II) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof II) throw new TypeError("Subtitle metadata must be an object.");
        if (!II.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof II.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof II.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43066: (II, JI, iI) => {
    iI.d(JI, {
      d: () => kI,
      e: () => xI,
      f: () => XI,
      h: () => wI,
      l: () => HI,
      o: () => MI,
      s: () => EI
    });
    var pI = iI(43020),
      rI = iI(42986),
      mI = iI(43069);
    new Map, new Map;
    const EI = II => {
        if (!II || "object" !== typeof II) throw new TypeError("Encoding config must be an object.");
        if (!pI.l.includes(II.codec)) throw new TypeError(`Invalid video codec '${II.codec}'. Must be one of: ${pI.l.join(", ")}.`);
        const JI = II.bitrate;
        if (void 0 === II.quality && void 0 === JI) throw new TypeError("config.quality must be provided.");
        if (void 0 !== II.quality && void 0 !== JI) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== II.quality && !(II.quality instanceof kI)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== JI && !(JI instanceof kI) && (!Number.isInteger(JI) || JI <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== II.keyFrameInterval && (!Number.isFinite(II.keyFrameInterval) || II.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== II.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(II.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== II.transform) {
          if ("object" !== typeof II.transform || !II.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== II.transform.width && (!Number.isInteger(II.transform.width) || II.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== II.transform.height && (!Number.isInteger(II.transform.height) || II.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== II.transform.fit && !["fill", "contain", "cover"].includes(II.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== II.transform.width && void 0 !== II.transform.height && void 0 === II.transform.fit && !["fill", "contain", "cover"].includes(II.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== II.transform.fit && ["fill", "contain", "cover"].includes(II.sizeChangeBehavior) && II.transform.fit !== II.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== II.transform.rotate && ![0, 90, 180, 270].includes(II.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== II.transform.flip && "boolean" !== typeof II.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== II.transform.crop && (0, mI.j)(II.transform.crop, "config.transform."), void 0 !== II.transform.process && "function" !== typeof II.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== II.transform.frameRate && (!Number.isFinite(II.transform.frameRate) || II.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== II.transform.force && "boolean" !== typeof II.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== II.onEncodedPacket && "function" !== typeof II.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== II.onEncoderConfig && "function" !== typeof II.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== II.onEncodedSample && "function" !== typeof II.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        gI(II.codec, II)
      },
      gI = (II, JI) => {
        if (!JI || "object" !== typeof JI) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== JI.alpha && !["discard", "keep"].includes(JI.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const iI = JI.bitrateMode;
        if (void 0 !== iI && !["constant", "variable"].includes(iI)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== JI.latencyMode && !["quality", "realtime"].includes(JI.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== JI.fullCodecString && "string" !== typeof JI.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== JI.fullCodecString && (0, pI.I)(JI.fullCodecString) !== II) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${II}).`);
        if (void 0 !== JI.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(JI.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== JI.scalabilityMode && "string" !== typeof JI.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== JI.contentHint && "string" !== typeof JI.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      wI = II => {
        const JI = II.bitrateMode,
          iI = II.quality._toVideoRateControl(II.codec, II.width, II.height, JI),
          mI = (JI, iI, rI) => ({
            codec: II.fullCodecString ?? (0, pI.s)(II.codec, II.width, II.height, rI, "keep" === II.alpha),
            width: II.width,
            height: II.height,
            displayWidth: II.squarePixelWidth,
            displayHeight: II.squarePixelHeight,
            bitrate: JI,
            bitrateMode: iI,
            alpha: II.alpha ?? "discard",
            framerate: II.framerate,
            latencyMode: II.latencyMode,
            hardwareAcceleration: II.hardwareAcceleration,
            scalabilityMode: II.scalabilityMode,
            contentHint: II.contentHint,
            ...(0, pI.E)(II.codec)
          }),
          EI = [];
        return null !== iI.quantizer && EI.push({
          config: mI(void 0, "quantizer", iI.bitrate),
          quantizer: iI.quantizer
        }), "quantizer" !== iI.bitrateMode && EI.push({
          config: mI(iI.bitrate, iI.bitrateMode, iI.bitrate),
          quantizer: null
        }), (0, rI.O)(EI.length > 0), EI
      },
      MI = II => {
        if (!II || "object" !== typeof II) throw new TypeError("Encoding config must be an object.");
        if (!pI.c.includes(II.codec)) throw new TypeError(`Invalid audio codec '${II.codec}'. Must be one of: ${pI.c.join(", ")}.`);
        const JI = II.bitrate;
        if (void 0 === II.quality && void 0 === JI && !pI.h.includes(II.codec) && "flac" !== II.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== II.quality && void 0 !== JI) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== II.quality && !(II.quality instanceof kI)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== JI && !(JI instanceof kI) && (!Number.isInteger(JI) || JI <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== II.transform) {
          if ("object" !== typeof II.transform || !II.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== II.transform.numberOfChannels && (!Number.isInteger(II.transform.numberOfChannels) || II.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== II.transform.sampleRate && (!Number.isInteger(II.transform.sampleRate) || II.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== II.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(II.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== II.transform.process && "function" !== typeof II.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== II.onEncodedPacket && "function" !== typeof II.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== II.onEncoderConfig && "function" !== typeof II.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== II.onEncodedSample && "function" !== typeof II.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        uI(II.codec, II)
      },
      uI = (II, JI) => {
        if (!JI || "object" !== typeof JI) throw new TypeError("Encoding options must be an object.");
        const iI = JI.bitrateMode;
        if (void 0 !== iI && !["constant", "variable"].includes(iI)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== JI.fullCodecString && "string" !== typeof JI.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== JI.fullCodecString && (0, pI.I)(JI.fullCodecString) !== II) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${II}).`)
      },
      xI = II => {
        const JI = II.bitrateMode;
        return {
          codec: II.fullCodecString ?? (0, pI.q)(II.codec, II.numberOfChannels, II.sampleRate),
          numberOfChannels: II.numberOfChannels,
          sampleRate: II.sampleRate,
          bitrate: II.quality?._toAudioBitrate(II.codec),
          bitrateMode: II.quality?._bitrateMode ?? JI,
          ...(0, pI.D)(II.codec)
        }
      };
    class kI {
      constructor(II) {
        if ("number" !== typeof II && "string" !== typeof II || (II = {
            quality: II
          }), !II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (void 0 !== II.bitrateMode && !["constant", "variable"].includes(II.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in II) {
          if ("string" === typeof II.quality ? !(II.quality in eI) : "number" !== typeof II.quality || Number.isNaN(II.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== II.preferBitrate && "boolean" !== typeof II.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in II || "quantizer" in II) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof II.quality ? eI[II.quality] : II.quality, this._preferBitrate = II.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== II.bitrate && (!Number.isInteger(II.bitrate) || II.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== II.quantizer && (!Number.isInteger(II.quantizer) || II.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === II.bitrate && void 0 === II.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in II) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = II.bitrate, this._quantizer = II.quantizer
        }
        this._bitrateMode = II.bitrateMode
      }
      _toVideoRateControl(II, JI, iI, pI) {
        const mI = PI[II];
        let EI, gI = null,
          wI = this._bitrateMode ?? pI ?? "variable";
        if (void 0 !== this._quantizer) {
          if (mI)
            if (this._quantizer < mI.min || this._quantizer > mI.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${II}'; must be between ${mI.min} and ${mI.max}.`)
            } else gI = this._quantizer, void 0 === this._bitrate && (wI = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${II}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && mI && !this._preferBitrate && ((0, rI.O)(void 0 !== this._quality), gI = (0, rI.cb)(Math.round((0, rI.wc)(mI.worst, mI.best, this._quality)), mI.min, mI.max));
        if (void 0 !== this._bitrate) EI = this._bitrate;
        else {
          let pI = this._quality;
          void 0 === pI && ((0, rI.O)(null !== gI && mI), pI = (0, rI.cb)((gI - mI.worst) / (mI.best - mI.worst), 0, 1)), EI = LI(II, JI, iI, DI(pI))
        }
        return {
          quantizer: gI,
          bitrate: EI,
          bitrateMode: wI
        }
      }
      _toVideoBitrate(II, JI, iI) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, rI.O)(void 0 !== this._quality), LI(II, JI, iI, DI(this._quality)))
      }
      _toAudioBitrate(II) {
        if (pI.h.includes(II) || "flac" === II) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const JI = DI(this._quality),
          iI = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [II];
        if (!iI) throw new Error(`Unhandled codec: ${II}`);
        let rI = iI * JI;
        if ("aac" === II) {
          rI = [96e3, 128e3, 16e4, 192e3].reduce(((II, JI) => Math.abs(JI - rI) < Math.abs(II - rI) ? JI : II))
        } else if ("opus" === II || "vorbis" === II) rI = Math.max(6e3, rI);
        else if ("mp3" === II) {
          rI = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((II, JI) => Math.abs(JI - rI) < Math.abs(II - rI) ? JI : II))
        }
        return 1e3 * Math.round(rI / 1e3)
      }
    }
    const eI = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      PI = {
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
      DI = II => .3 * Math.exp(2.5538 * II),
      LI = (II, JI, iI, pI) => {
        const rI = JI * iI,
          mI = 3e6,
          EI = mI * Math.pow(rI / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [II] * pI;
        return 1e3 * Math.ceil(EI / 1e3)
      },
      XI = (II, JI) => "avc" === II ? {
        avc: {
          quantizer: JI
        }
      } : "hevc" === II ? {
        hevc: {
          quantizer: JI
        }
      } : "vp9" === II ? {
        vp9: {
          quantizer: JI
        }
      } : "av1" === II ? {
        av1: {
          quantizer: JI
        }
      } : void(0, rI.O)(!1),
      HI = (II, JI) => void 0 !== II ? II : void 0 !== JI ? JI instanceof kI ? JI : new kI({
        bitrate: JI
      }) : void 0
  },
  43031: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI
    });
    var pI, rI = iI(42986);
    ! function(II) {
      II[II.Silent = 0] = "Silent", II[II.Errors = 1] = "Errors", II[II.Warnings = 2] = "Warnings", II[II.Info = 3] = "Info"
    }(pI || (pI = {}));
    class mI {
      constructor() {}
      static get level() {
        return mI._level
      }
      static set level(II) {
        if (II !== pI.Silent && II !== pI.Errors && II !== pI.Warnings && II !== pI.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        mI._level = II
      }
      static get _emitter() {
        return mI._emitterInstance ??= new rI.l
      }
      static on(II, JI, iI) {
        return mI._emitter.on(II, JI, iI)
      }
      static _error() {
        for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
        mI._emitter._emit("error", JI), mI._level >= pI.Errors && console.error(...JI)
      }
      static _warn() {
        for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
        mI._emitter._emit("warn", JI), mI._level >= pI.Warnings && console.warn(...JI)
      }
      static _info() {
        for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
        mI._emitter._emit("info", JI), mI._level >= pI.Info && console.info(...JI)
      }
    }
    mI._level = pI.Info, mI._emitterInstance = null
  },
  43078: (II, JI, iI) => {
    iI.d(JI, {
      d: () => MI,
      e: () => uI,
      f: () => wI,
      i: () => xI,
      k: () => EI
    });
    iI(43008);
    var pI = iI(43020);
    iI(42986), iI(43039);
    var rI = iI(43061);
    iI(43069), iI(43066);
    iI(43029), iI(43031), "function" === typeof SuppressedError && SuppressedError;
    class mI {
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
      async _flushAndClose(II) {}
      close() {
        if (this._closingPromise) return;
        const II = this._connectedTrack;
        if (!II) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === II.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== II.output.state && "finalized" !== II.output.state && II.output._muxer.onTrackClose(II)
        })()
      }
      async _flushOrWaitForOngoingClose(II) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(II), this._closed = !0
        })()
      }
    }
    class EI extends mI {
      constructor(II) {
        if (super(), !pI.l.includes(II)) throw new TypeError(`Invalid video codec '${II}'. Must be one of: ${pI.l.join(", ")}.`);
        this._codec = II
      }
    }
    const gI = (II, JI) => {
      if (II.metadata.hasOnlyKeyPackets && "key" !== JI.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class wI extends EI {
      constructor(II) {
        super(II)
      }
      add(II, JI) {
        if (!(II instanceof rI.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (II.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== JI && (!JI || "object" !== typeof JI)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), gI(this._connectedTrack, II), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, II, JI)
      }
    }
    class MI extends mI {
      constructor(II) {
        if (super(), !pI.c.includes(II)) throw new TypeError(`Invalid audio codec '${II}'. Must be one of: ${pI.c.join(", ")}.`);
        this._codec = II
      }
    }
    class uI extends MI {
      constructor(II) {
        super(II)
      }
      add(II, JI) {
        if (!(II instanceof rI.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (II.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== JI && (!JI || "object" !== typeof JI)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, II, JI)
      }
    }
    class xI extends mI {
      constructor(II) {
        if (super(), !pI.i.includes(II)) throw new TypeError(`Invalid subtitle codec '${II}'. Must be one of: ${pI.i.join(", ")}.`);
        this._codec = II
      }
    }
  },
  42990: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      d: () => wI,
      g: () => rI,
      i: () => gI,
      j: () => EI,
      k: () => MI
    });
    var pI = iI(42986);
    class rI {
      constructor(II, JI) {
        if (this.data = II, this.mimeType = JI, !(II instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof JI) throw new TypeError("mimeType must be a string.")
      }
    }
    class mI {
      constructor(II, JI, iI, pI) {
        if (this.data = II, this.mimeType = JI, this.name = iI, this.description = pI, !(II instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== JI && "string" !== typeof JI) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== iI && "string" !== typeof iI) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== pI && "string" !== typeof pI) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const EI = II => {
        if (!II || "object" !== typeof II) throw new TypeError("tags must be an object.");
        if (void 0 !== II.title && "string" !== typeof II.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== II.description && "string" !== typeof II.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== II.artist && "string" !== typeof II.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== II.album && "string" !== typeof II.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== II.albumArtist && "string" !== typeof II.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== II.trackNumber && (!Number.isInteger(II.trackNumber) || II.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== II.tracksTotal && (!Number.isInteger(II.tracksTotal) || II.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== II.discNumber && (!Number.isInteger(II.discNumber) || II.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== II.discsTotal && (!Number.isInteger(II.discsTotal) || II.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== II.genre && "string" !== typeof II.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== II.date && (!(II.date instanceof Date) || Number.isNaN(II.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== II.beatsPerMinute && (!Number.isInteger(II.beatsPerMinute) || II.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== II.lyrics && "string" !== typeof II.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== II.images) {
          if (!Array.isArray(II.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const JI of II.images) {
            if (!JI || "object" !== typeof JI) throw new TypeError("Each image in tags.images must be an object.");
            if (!(JI.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof JI.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(JI.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== II.comment && "string" !== typeof II.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== II.raw) {
          if (!II.raw || "object" !== typeof II.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const JI of Object.values(II.raw))
            if (null !== JI && "string" !== typeof JI && (!Array.isArray(JI) || !JI.every((II => "string" === typeof II))) && !(JI instanceof Uint8Array) && !(JI instanceof rI) && !(JI instanceof mI) && !(0, pI.bc)(JI)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      gI = II => void 0 === II.title && void 0 === II.description && void 0 === II.artist && void 0 === II.album && void 0 === II.albumArtist && void 0 === II.trackNumber && void 0 === II.tracksTotal && void 0 === II.discNumber && void 0 === II.discsTotal && void 0 === II.genre && void 0 === II.beatsPerMinute && void 0 === II.date && void 0 === II.lyrics && (!II.images || 0 === II.images.length) && void 0 === II.comment && (void 0 === II.raw || 0 === Object.keys(II.raw).length),
      wI = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      MI = II => {
        if (!II || "object" !== typeof II) throw new TypeError("disposition must be an object.");
        if (void 0 !== II.default && "boolean" !== typeof II.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== II.primary && "boolean" !== typeof II.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== II.forced && "boolean" !== typeof II.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== II.original && "boolean" !== typeof II.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== II.commentary && "boolean" !== typeof II.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== II.hearingImpaired && "boolean" !== typeof II.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== II.visuallyImpaired && "boolean" !== typeof II.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  42986: (II, JI, iI) => {
    function pI(II) {
      if (!II) throw new Error("Assertion failed.")
    }
    iI.d(JI, {
      $: () => wI,
      $b: () => yJ,
      Bd: () => SJ,
      Cc: () => UI,
      D: () => nI,
      Db: () => BI,
      Ed: () => yI,
      F: () => lI,
      Fc: () => PI,
      Gd: () => KI,
      Hb: () => dI,
      Hc: () => EI,
      J: () => CJ,
      Jb: () => IJ,
      Jc: () => KJ,
      Jd: () => ZJ,
      K: () => nJ,
      Lb: () => qJ,
      Md: () => NJ,
      N: () => TI,
      Nc: () => JJ,
      Nd: () => tJ,
      O: () => pI,
      Pb: () => GI,
      Qb: () => kJ,
      Rb: () => PJ,
      Rc: () => tI,
      Rd: () => ZI,
      S: () => sI,
      Sc: () => qI,
      Tb: () => uJ,
      Ub: () => pJ,
      V: () => hJ,
      Vc: () => hI,
      Xb: () => NI,
      Xc: () => fI,
      Yb: () => HI,
      Z: () => oI,
      _c: () => xI,
      b: () => jI,
      bc: () => dJ,
      cb: () => RI,
      cd: () => zI,
      f: () => AI,
      fc: () => LJ,
      fd: () => vI,
      gb: () => sJ,
      ic: () => XI,
      id: () => eI,
      j: () => EJ,
      kb: () => XJ,
      kd: () => fJ,
      l: () => TJ,
      ld: () => OI,
      mc: () => wJ,
      n: () => gI,
      nd: () => YI,
      o: () => bI,
      ob: () => WI,
      pd: () => aI,
      qc: () => cJ,
      qd: () => FJ,
      rb: () => DI,
      s: () => mI,
      tc: () => HJ,
      ud: () => CI,
      vb: () => mJ,
      vc: () => LI,
      w: () => rJ,
      wc: () => QI,
      xd: () => FI,
      yb: () => MI,
      yc: () => eJ,
      z: () => VI,
      zb: () => SI
    });
    const rI = Math.PI / 180,
      mI = 180 / Math.PI,
      EI = II => {
        const JI = (II % 360 + 360) % 360;
        if (0 === JI || 90 === JI || 180 === JI || 270 === JI) return JI;
        throw new Error(`Invalid rotation ${II}.`)
      },
      gI = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      wI = (II, JI, iI) => {
        const [pI, rI, , mI, EI] = II, gI = Math.abs(pI) * JI + Math.abs(mI) * iI, wI = Math.abs(rI) * JI + Math.abs(EI) * iI;
        return PI(PI(kI(-JI / 2, -iI / 2), II), kI(gI / 2, wI / 2))
      },
      MI = II => {
        const [JI, iI] = II, pI = Math.atan2(iI, uI(II) ? -JI : JI);
        return EI(vI(pI * mI, 90))
      },
      uI = II => {
        const [JI, iI, , pI, rI] = II;
        return JI * rI - iI * pI < 0
      },
      xI = II => {
        const JI = II * rI,
          iI = Math.round(Math.cos(JI)),
          pI = Math.round(Math.sin(JI));
        return [iI, pI, 0, -pI, iI, 0, 0, 0, 1]
      },
      kI = (II, JI) => [1, 0, 0, 0, 1, 0, II, JI, 1],
      eI = (II, JI) => [II, 0, 0, 0, JI, 0, 0, 0, 1],
      PI = (II, JI) => {
        const iI = new Array(9);
        for (let pI = 0; pI < 3; pI++)
          for (let rI = 0; rI < 3; rI++) iI[3 * pI + rI] = II[3 * pI] * JI[rI] + II[3 * pI + 1] * JI[3 + rI] + II[3 * pI + 2] * JI[6 + rI];
        return iI
      },
      DI = (II, JI, iI, pI) => ({
        rotation: EI(II + (JI ? -iI : iI)),
        flip: JI !== pI
      }),
      LI = II => II && II[II.length - 1],
      XI = II => II >= 0 && II < 2 ** 32,
      HI = II => II >= -(2 ** 31) && II < 2 ** 31,
      qI = II => {
        let JI = 0;
        for (; 0 === II.readBits(1) && JI < 32;) JI++;
        if (JI >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << JI) - 1 + II.readBits(JI)
      },
      hI = II => {
        const JI = qI(II);
        return 0 === (1 & JI) ? -(JI >> 1) : JI + 1 >> 1
      },
      ZI = (II, JI, iI, pI) => {
        for (let rI = JI; rI < iI; rI++) {
          const JI = Math.floor(rI / 8);
          let mI = II[JI];
          const EI = 7 - (7 & rI);
          mI &= ~(1 << EI), mI |= (pI & 1 << iI - rI - 1) >> iI - rI - 1 << EI, II[JI] = mI
        }
      },
      KI = II => II.constructor === Uint8Array ? II : ArrayBuffer.isView(II) ? new Uint8Array(II.buffer, II.byteOffset, II.byteLength) : new Uint8Array(II),
      yI = II => II.constructor === DataView ? II : ArrayBuffer.isView(II) ? new DataView(II.buffer, II.byteOffset, II.byteLength) : new DataView(II),
      cI = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const JI = new Uint8Array(3 * II.length);
          let iI = 0;
          for (let pI = 0; pI < II.length; pI++) {
            let rI = II.charCodeAt(pI);
            if (rI < 128) JI[iI++] = rI;
            else if (rI < 2048) JI[iI++] = 192 | rI >> 6, JI[iI++] = 128 | 63 & rI;
            else if (rI < 55296 || rI > 57343) JI[iI++] = 224 | rI >> 12, JI[iI++] = 128 | rI >> 6 & 63, JI[iI++] = 128 | 63 & rI;
            else {
              const mI = pI + 1 < II.length ? II.charCodeAt(pI + 1) : 0;
              rI < 56320 && mI >= 56320 && mI <= 57343 ? (rI = 65536 + (rI - 55296 << 10) + (mI - 56320), pI++, JI[iI++] = 240 | rI >> 18, JI[iI++] = 128 | rI >> 12 & 63, JI[iI++] = 128 | rI >> 6 & 63, JI[iI++] = 128 | 63 & rI) : (JI[iI++] = 239, JI[iI++] = 191, JI[iI++] = 189)
            }
          }
          return JI.slice(0, iI)
        }
      },
      nI = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const JI = II.trim().toLowerCase();
          if ("utf-8" === JI || "utf8" === JI || "unicode-1-1-utf-8" === JI) this.encoding = "utf-8";
          else if ("utf-16le" === JI || "utf-16" === JI) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== JI) throw new RangeError(`The encoding label provided ('${II}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(II) {
          const JI = II ? KI(II) : new Uint8Array(0),
            iI = [];
          if ("utf-8" === this.encoding) {
            let II = JI.length >= 3 && 239 === JI[0] && 187 === JI[1] && 191 === JI[2] ? 3 : 0;
            for (; II < JI.length;) {
              const pI = JI[II];
              if (pI < 128) {
                iI.push(pI), II++;
                continue
              }
              let rI, mI;
              if (pI >= 194 && pI < 224) rI = 1, mI = 31 & pI;
              else if (pI >= 224 && pI < 240) rI = 2, mI = 15 & pI;
              else {
                if (!(pI >= 240 && pI < 245)) {
                  iI.push(65533), II++;
                  continue
                }
                rI = 3, mI = 7 & pI
              }
              let EI = 224 === pI ? 160 : 240 === pI ? 144 : 128,
                gI = 237 === pI ? 159 : 244 === pI ? 143 : 191,
                wI = 1;
              for (; wI <= rI; wI++) {
                const iI = II + wI < JI.length ? JI[II + wI] : 0;
                if (iI < EI || iI > gI) break;
                mI = mI << 6 | 63 & iI, EI = 128, gI = 191
              }
              II += wI, wI <= rI ? iI.push(65533) : mI >= 65536 ? (mI -= 65536, iI.push(55296 | mI >> 10, 56320 | 1023 & mI)) : iI.push(mI)
            }
          } else {
            const II = "utf-16le" === this.encoding,
              pI = II ? 255 : 254,
              rI = II ? 254 : 255;
            let mI = JI.length >= 2 && JI[0] === pI && JI[1] === rI ? 2 : 0;
            for (; mI + 1 < JI.length;) {
              const pI = II ? JI[mI] | JI[mI + 1] << 8 : JI[mI] << 8 | JI[mI + 1];
              if (mI += 2, pI >= 55296 && pI <= 56319) {
                const rI = mI + 1 < JI.length ? II ? JI[mI] | JI[mI + 1] << 8 : JI[mI] << 8 | JI[mI + 1] : -1;
                rI >= 56320 && rI <= 57343 ? (iI.push(pI, rI), mI += 2) : iI.push(65533)
              } else pI >= 56320 && pI <= 57343 ? iI.push(65533) : iI.push(pI)
            }
            mI < JI.length && iI.push(65533)
          }
          let pI = "";
          for (let rI = 0; rI < iI.length; rI += 8192) pI += String.fromCharCode(...iI.slice(rI, rI + 8192));
          return pI
        }
      },
      CI = new nI,
      FI = new cI,
      NI = II => {
        for (let JI = 0; JI < II.length; JI++) {
          if (II.charCodeAt(JI) > 255) return !1
        }
        return !0
      },
      AI = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      VI = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      bI = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      WI = II => !II || null == II.primaries && null == II.transfer && null == II.matrix && null == II.fullRange,
      GI = II => II instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && II instanceof SharedArrayBuffer || ArrayBuffer.isView(II);
    class jI {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let II;
        const JI = new Promise((JI => {
            let iI = !1;
            II = () => {
              iI || (JI(), this.pending--, iI = !0)
            }
          })),
          iI = this.currentPromise;
        return this.currentPromise = JI, this.pending++, await iI, II
      }
    }
    const oI = II => [...II].map((II => II.toString(16).padStart(2, "0"))).join(""),
      fI = II => (II = (II = (II = (II = (II = II >> 1 & 1431655765 | (1431655765 & II) << 1) >> 2 & 858993459 | (858993459 & II) << 2) >> 4 & 252645135 | (252645135 & II) << 4) >> 8 & 16711935 | (16711935 & II) << 8) >> 16 & 65535 | (65535 & II) << 16) >>> 0,
      sI = (II, JI, iI) => {
        let pI = 0,
          rI = II.length - 1,
          mI = -1;
        for (; pI <= rI;) {
          const EI = pI + (rI - pI + 1) / 2 | 0;
          iI(II[EI]) <= JI ? (mI = EI, pI = EI + 1) : rI = EI - 1
        }
        return mI
      },
      tI = () => {
        let II, JI;
        return {
          promise: new Promise(((iI, pI) => {
            II = iI, JI = pI
          })),
          resolve: II,
          reject: JI
        }
      },
      SI = (II, JI) => {
        for (let iI = II.length - 1; iI >= 0; iI--)
          if (JI(II[iI])) return iI;
        return -1
      },
      TI = II => {
        throw new Error(`Unexpected value: ${II}`)
      },
      dI = (II, JI, iI) => {
        const pI = II.getUint8(JI),
          rI = II.getUint8(JI + 1),
          mI = II.getUint8(JI + 2);
        return iI ? pI | rI << 8 | mI << 16 : pI << 16 | rI << 8 | mI
      },
      aI = (II, JI, iI, pI) => {
        iI >>>= 0, iI &= 16777215, pI ? (II.setUint8(JI, 255 & iI), II.setUint8(JI + 1, iI >>> 8 & 255), II.setUint8(JI + 2, iI >>> 16 & 255)) : (II.setUint8(JI, iI >>> 16 & 255), II.setUint8(JI + 1, iI >>> 8 & 255), II.setUint8(JI + 2, 255 & iI))
      },
      OI = (II, JI, iI, pI) => {
        (iI = RI(iI, -8388608, 8388607)) < 0 && (iI = iI + 16777216 & 16777215), aI(II, JI, iI, pI)
      },
      YI = (II, JI, iI, pI) => {
        pI ? (II.setUint32(JI + 0, iI, !0), II.setInt32(JI + 4, Math.floor(iI / 2 ** 32), !0)) : (II.setInt32(JI + 0, Math.floor(iI / 2 ** 32), !0), II.setUint32(JI + 4, iI, !0))
      },
      RI = (II, JI, iI) => Math.max(JI, Math.min(iI, II)),
      QI = (II, JI, iI) => II + (JI - II) * iI,
      UI = (II, JI) => II - Math.floor(II / JI) * JI,
      lI = "und",
      vI = (II, JI) => Math.round(II / JI) * JI,
      zI = (II, JI) => Math.round(II * JI) / JI,
      BI = (II, JI) => Math.floor(II * JI) / JI,
      IJ = II => {
        let JI = 0;
        for (; II;) JI++, II >>= 1;
        return JI
      },
      JJ = II => {
        let JI = 0;
        for (; 0 !== II;) II &= II - 1, JI++;
        return JI
      },
      iJ = /^[a-z]{3}$/,
      pJ = II => iJ.test(II),
      rJ = 1e6 * (1 + Number.EPSILON),
      mJ = (II, JI) => {
        const iI = II < 0 ? -1 : 1;
        let pI = 0,
          rI = 1,
          mI = 1,
          EI = 0,
          gI = II = Math.abs(II);
        for (;;) {
          const II = Math.floor(gI),
            wI = II * mI + pI,
            MI = II * EI + rI;
          if (MI > JI) return {
            num: iI * mI,
            den: EI
          };
          if (pI = mI, rI = EI, mI = wI, EI = MI, gI = 1 / (gI - II), !isFinite(gI)) break
        }
        return {
          num: iI * mI,
          den: EI
        }
      };
    class EJ {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(II) {
        return this.currentPromise = this.currentPromise.then(II)
      }
    }
    let gJ = null;
    const wJ = () => null !== gJ ? gJ : gJ = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let MJ = null;
    const uJ = () => null !== MJ ? MJ : MJ = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let xJ = null;
    const kJ = () => null !== xJ ? xJ : xJ = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const eJ = II => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${II} is not available in this environment.` : `${II} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      PJ = II => II instanceof DOMException && "QuotaExceededError" === II.name && /reclaimed/i.test(II.message),
      DJ = (async () => {})().constructor,
      LJ = II => II instanceof DJ || II instanceof Promise || "function" === typeof II?.then,
      XJ = (II, JI) => -1 !== II ? II : JI,
      HJ = function*(II) {
        for (const JI in II) {
          const iI = II[JI];
          void 0 !== iI && (yield {
            key: JI,
            value: iI
          })
        }
      },
      qJ = II => {
        switch (II.toLowerCase()) {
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
      hJ = II => {
        let JI = "";
        for (let iI = 0; iI < II.length; iI++) JI += String.fromCharCode(II[iI]);
        return btoa(JI)
      },
      ZJ = (II, JI) => {
        if (II.length !== JI.length) return !1;
        for (let iI = 0; iI < II.length; iI++)
          if (II[iI] !== JI[iI]) return !1;
        return !0
      },
      KJ = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      yJ = II => "number" === typeof II && !Number.isNaN(II),
      cJ = (II, JI) => {
        if (JI.includes("://")) return JI;
        if (II.includes("://")) {
          const JI = II.indexOf("?"); - 1 !== JI && (II = II.slice(0, JI))
        }
        let iI;
        if (JI.startsWith("/")) {
          const pI = II.indexOf("://");
          if (-1 === pI) iI = JI;
          else {
            const rI = II.indexOf("/", pI + 3);
            iI = -1 === rI ? II + JI : II.slice(0, rI) + JI
          }
        } else {
          const pI = II.lastIndexOf("/");
          iI = -1 === pI ? JI : II.slice(0, pI + 1) + JI
        }
        let pI = "";
        const rI = iI.indexOf("://");
        if (-1 !== rI) {
          const II = iI.indexOf("/", rI + 3); - 1 !== II && (pI = iI.slice(0, II), iI = iI.slice(II))
        }
        const mI = iI.split("/"),
          EI = [];
        for (const gI of mI) ".." === gI ? EI.pop() : "." !== gI && EI.push(gI);
        return pI + EI.join("/")
      },
      nJ = (II, JI) => {
        let iI = -1,
          pI = 1 / 0;
        for (let rI = 0; rI < II.length; rI++) {
          const mI = JI(II[rI]);
          mI < pI && (pI = mI, iI = rI)
        }
        return iI
      },
      CJ = (II, JI) => {
        let iI = -1,
          pI = -1 / 0;
        for (let rI = 0; rI < II.length; rI++) {
          const mI = JI(II[rI]);
          mI > pI && (pI = mI, iI = rI)
        }
        return iI
      },
      FJ = II => {
        pI(Number.isInteger(II.num)), pI(Number.isInteger(II.den)), pI(0 !== II.den);
        let JI = Math.abs(II.num),
          iI = Math.abs(II.den);
        for (; 0 !== iI;) {
          const II = JI % iI;
          JI = iI, iI = II
        }
        const rI = JI || 1;
        return {
          num: II.num / rI,
          den: II.den / rI
        }
      },
      NJ = (II, JI) => {
        if ("object" !== typeof II || !II) throw new TypeError(`${JI} must be an object.`);
        if (!Number.isInteger(II.left) || II.left < 0) throw new TypeError(`${JI}.left must be a non-negative integer.`);
        if (!Number.isInteger(II.top) || II.top < 0) throw new TypeError(`${JI}.top must be a non-negative integer.`);
        if (!Number.isInteger(II.width) || II.width < 0) throw new TypeError(`${JI}.width must be a non-negative integer.`);
        if (!Number.isInteger(II.height) || II.height < 0) throw new TypeError(`${JI}.height must be a non-negative integer.`)
      };
    let AJ, VJ = 1;
    const bJ = new Map,
      WJ = new Map,
      GJ = () => "undefined" === typeof window,
      jJ = () => {
        const II = new Map,
          JI = new Map;
        self.onmessage = iI => {
          const pI = iI.data;
          switch (pI.type) {
            case "set-timeout": {
              const JI = setTimeout((() => {
                II.delete(pI.timerId), self.postMessage({
                  type: "fire",
                  timerId: pI.timerId
                })
              }), pI.delay);
              II.set(pI.timerId, JI)
            }
            break;
            case "set-interval": {
              const II = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: pI.timerId
                })
              }), pI.delay);
              JI.set(pI.timerId, II)
            }
            break;
            case "clear-timeout": {
              const JI = II.get(pI.timerId);
              void 0 !== JI && (clearTimeout(JI), II.delete(pI.timerId))
            }
            break;
            case "clear-interval": {
              const II = JI.get(pI.timerId);
              void 0 !== II && (clearInterval(II), JI.delete(pI.timerId))
            }
          }
        }
      },
      oJ = () => {
        if (AJ) return AJ;
        const II = `(${jJ.toString()})();`,
          JI = URL.createObjectURL(new Blob([II], {
            type: "text/javascript"
          }));
        return AJ = new Worker(JI), URL.revokeObjectURL(JI), AJ.onmessage = II => {
          const JI = II.data,
            iI = bJ.get(JI.timerId);
          if (iI) return bJ.delete(JI.timerId), void iI();
          const pI = WJ.get(JI.timerId);
          pI && pI()
        }, AJ
      },
      fJ = (II, JI) => {
        if (GJ()) return {
          id: setInterval(II, JI)
        };
        const iI = VJ++;
        return WJ.set(iI, (() => {
          II()
        })), oJ().postMessage({
          type: "set-interval",
          timerId: iI,
          delay: JI
        }), {
          id: iI
        }
      },
      sJ = II => {
        GJ() ? clearInterval(II.id) : (pI("number" === typeof II.id), WJ.delete(II.id), oJ().postMessage({
          type: "clear-interval",
          timerId: II.id
        }))
      },
      tJ = II => new Promise((JI => setTimeout(JI, II))),
      SJ = II => Array.isArray(II) ? II : [II];
    class TJ {
      constructor() {
        this._listeners = new Map
      }
      on(II, JI, iI) {
        this._listeners.has(II) || this._listeners.set(II, new Set);
        const pI = {
          Hx: JI,
          once: iI?.once ?? !1
        };
        return this._listeners.get(II).add(pI), () => {
          this._listeners.get(II)?.delete(pI)
        }
      }
      _emit() {
        for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
        const [pI, rI] = JI, mI = this._listeners.get(pI);
        if (mI)
          for (const gI of mI) {
            try {
              gI.Hx(rI)
            } catch (EI) {
              console.error(EI)
            }
            gI.once && mI.delete(gI)
          }
      }
    }
    const dJ = II => null !== II && "object" === typeof II && Object.getPrototypeOf(II) === Object.prototype && Object.values(II).every((II => "string" === typeof II))
  },
  42999: (II, JI, iI) => {
    iI.d(JI, {
      c: () => si,
      g: () => ti,
      j: () => fi,
      n: () => ji,
      p: () => Ti
    });
    var pI = iI(43008),
      rI = iI(43020);
    var mI;
    ! function(II) {
      II[II.FrameCount = 1] = "FrameCount", II[II.FileSize = 2] = "FileSize", II[II.Toc = 4] = "Toc"
    }(mI || (mI = {}));
    var EI = iI(43031),
      gI = iI(42986);
    class wI {
      constructor(II, JI, iI, pI, rI) {
        this.bytes = II, this.view = JI, this.offset = iI, this.start = pI, this.end = rI, this.bufferPos = pI - iI
      }
      static tempFromBytes(II) {
        return new wI(II, (0, gI.Ed)(II), 0, 0, II.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(II) {
        this.bufferPos = II - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(II) {
        this.bufferPos += II
      }
      slice(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - II;
        if (II < this.start || II + JI > this.end) throw new RangeError("Slicing outside of original slice.");
        return new wI(this.bytes, this.view, this.offset, II, II + JI)
      }
    }
    const MI = (II, JI) => {
        if (II.filePos < II.start || II.filePos + JI > II.end) throw new RangeError(`Tried reading [${II.filePos}, ${II.filePos+JI}), but slice is [${II.start}, ${II.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      uI = (II, JI) => {
        MI(II, JI);
        const iI = II.bytes.subarray(II.bufferPos, II.bufferPos + JI);
        return II.bufferPos += JI, iI
      };
    var xI, kI;
    ! function(II) {
      II[II.Unsynchronisation = 128] = "Unsynchronisation", II[II.ExtendedHeader = 64] = "ExtendedHeader", II[II.ExperimentalIndicator = 32] = "ExperimentalIndicator", II[II.Footer = 16] = "Footer"
    }(xI || (xI = {})),
    function(II) {
      II[II.ISO_8859_1 = 0] = "ISO_8859_1", II[II.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", II[II.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", II[II.UTF_8 = 3] = "UTF_8"
    }(kI || (kI = {}));
    var eI = iI(42990);
    class PI {
      constructor(II) {
        this.mutex = new gI.b, this.trackTimestampInfo = new WeakMap, this.output = II
      }
      onTrackClose(II) {}
      validateTimestamp(II, JI, iI) {
        let pI = this.trackTimestampInfo.get(II);
        if (pI) {
          if (iI && (pI.maxTimestampBeforeLastKeyPacket = pI.maxTimestamp), null !== pI.maxTimestampBeforeLastKeyPacket && JI < pI.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${JI}s, but largest timestamp is ${pI.maxTimestampBeforeLastKeyPacket}s.`);
          pI.maxTimestamp = Math.max(pI.maxTimestamp, JI)
        } else {
          if (!iI) throw new Error("First packet must be a key packet.");
          pI = {
            maxTimestamp: JI,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(II, pI)
        }
      }
    }
    var DI = iI(43029),
      LI = iI(43012);
    var XI = iI(43039),
      HI = iI(43036);
    class qI {
      constructor(II) {
        this.writer = II, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(II) {
        this.helperView.setUint32(0, II, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(II) {
        this.helperView.setUint32(0, Math.floor(II / 2 ** 32), !1), this.helperView.setUint32(4, II, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(II) {
        for (let JI = 0; JI < II.length; JI++) this.helperView.setUint8(JI % 8, II.charCodeAt(JI)), JI % 8 === 7 && this.writer.write(this.helper);
        II.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, II.length % 8))
      }
      writeBox(II) {
        if (this.offsets.set(II, this.writer.getPos()), II.contents && !II.children) this.writeBoxHeader(II, II.size ?? II.contents.byteLength + 8), this.writer.write(II.contents);
        else {
          const JI = this.writer.getPos();
          if (this.writeBoxHeader(II, 0), II.contents && this.writer.write(II.contents), II.children)
            for (const rI of II.children) rI && this.writeBox(rI);
          const iI = this.writer.getPos(),
            pI = II.size ?? iI - JI;
          this.writer.seek(JI), this.writeBoxHeader(II, pI), this.writer.seek(iI)
        }
      }
      writeBoxHeader(II, JI) {
        this.writeU32(II.largeSize ? 1 : JI), this.writeAscii(II.type), II.largeSize && this.writeU64(JI)
      }
      measureBoxHeader(II) {
        return 8 + (II.largeSize ? 8 : 0)
      }
      patchBox(II) {
        const JI = this.offsets.get(II);
        (0, gI.O)(void 0 !== JI);
        const iI = this.writer.getPos();
        this.writer.seek(JI), this.writeBox(II), this.writer.seek(iI)
      }
      measureBox(II) {
        if (II.contents && !II.children) {
          return this.measureBoxHeader(II) + II.contents.byteLength
        } {
          let JI = this.measureBoxHeader(II);
          if (II.contents && (JI += II.contents.byteLength), II.children)
            for (const iI of II.children) iI && (JI += this.measureBox(iI));
          return JI
        }
      }
    }
    const hI = new Uint8Array(8),
      ZI = new DataView(hI.buffer),
      KI = II => [(II % 256 + 256) % 256],
      yI = II => (ZI.setUint16(0, II, !1), [hI[0], hI[1]]),
      cI = II => (ZI.setInt16(0, II, !1), [hI[0], hI[1]]),
      nI = II => (ZI.setUint32(0, II, !1), [hI[1], hI[2], hI[3]]),
      CI = II => (ZI.setUint32(0, II, !1), [hI[0], hI[1], hI[2], hI[3]]),
      FI = II => (ZI.setInt32(0, II, !1), [hI[0], hI[1], hI[2], hI[3]]),
      NI = II => (ZI.setUint32(0, Math.floor(II / 2 ** 32), !1), ZI.setUint32(4, II, !1), [hI[0], hI[1], hI[2], hI[3], hI[4], hI[5], hI[6], hI[7]]),
      AI = II => (ZI.setInt32(0, Math.floor(II / 2 ** 32), !1), ZI.setUint32(4, II, !1), [hI[0], hI[1], hI[2], hI[3], hI[4], hI[5], hI[6], hI[7]]),
      VI = II => (ZI.setInt16(0, 256 * II, !1), [hI[0], hI[1]]),
      bI = II => (ZI.setInt32(0, 65536 * II, !1), [hI[0], hI[1], hI[2], hI[3]]),
      WI = II => (ZI.setInt32(0, 2 ** 30 * II, !1), [hI[0], hI[1], hI[2], hI[3]]),
      GI = (II, JI) => {
        const iI = [];
        let pI = II;
        do {
          let II = 127 & pI;
          pI >>= 7, iI.length > 0 && (II |= 128), iI.push(II), void 0 !== JI && JI--
        } while (pI > 0 || JI);
        return iI.reverse()
      },
      jI = function(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iI = Array(II.length).fill(null).map(((JI, iI) => II.charCodeAt(iI)));
        return JI && iI.push(0), iI
      },
      oI = II => [bI(II[0]), bI(II[1]), WI(II[2]), bI(II[3]), bI(II[4]), WI(II[5]), bI(II[6]), bI(II[7]), WI(II[8])],
      fI = (II, JI, iI) => ({
        type: II,
        contents: JI && new Uint8Array(JI.flat(10)),
        children: iI
      }),
      sI = (II, JI, iI, pI, rI) => fI(II, [KI(JI), nI(iI), pI ?? []], rI),
      tI = () => fI("styp", [jI("iso5"), CI(0), jI("iso5"), jI("iso6"), jI("mp41"), jI("cmfc"), jI("dash")]),
      SI = (II, JI) => {
        const iI = Math.max(0, II.minWrittenTimestamp);
        let pI = Math.max(0, II.maxWrittenEndTimestamp - iI);
        return Number.isFinite(pI) || (pI = 0), sI("sidx", 1, 0, [CI(1), CI(xi), NI(ei(iI, xi)), NI(0), yI(0), yI(1), CI(2147483647 & JI), CI(ei(pI, xi)), CI(0)])
      },
      TI = II => ({
        type: "mdat",
        largeSize: II
      }),
      dI = II => fI("moov", void 0, [aI(II.creationTime, II.trackDatas), ...II.trackDatas.map((JI => OI(JI, II.creationTime))), II.isFragmented ? VJ(II.trackDatas) : null, YJ(II)]),
      aI = (II, JI) => {
        const iI = Math.max(0, ...JI.map((II => Math.max(0, ei(Pi(II), xi) + ei(II.startTimestampOffset ?? 0, xi))))),
          pI = Math.max(0, ...JI.map((II => II.track.id))) + 1,
          rI = !(0, gI.ic)(II) || !(0, gI.ic)(iI),
          mI = rI ? NI : CI;
        return sI("mvhd", +rI, 0, [mI(II), mI(II), CI(xi), mI(iI), bI(1), VI(1), Array(10).fill(0), oI(gI.n), Array(24).fill(0), CI(pI)])
      },
      OI = (II, JI) => {
        const iI = ki(II),
          pI = null !== II.startTimestampOffset && 0 !== II.startTimestampOffset;
        return fI("trak", void 0, [YI(II, JI), pI ? RI(II) : null, QI(II, JI), void 0 !== iI.name ? fI("udta", void 0, [fI("name", [...gI.xd.encode(iI.name)])]) : null])
      },
      YI = (II, JI) => {
        const iI = Math.max(0, ei(Pi(II), xi) + ei(II.startTimestampOffset ?? 0, xi)),
          pI = !(0, gI.ic)(JI) || !(0, gI.ic)(iI),
          rI = pI ? NI : CI;
        let mI;
        if ("video" === II.type && II.track.metadata.transformationMatrix) mI = II.track.metadata.transformationMatrix;
        else if ("video" === II.type) {
          const {
            rotation: JI,
            flip: iI
          } = II.track.metadata, pI = (0, gI.Fc)((0, gI._c)(JI ?? 0), (0, gI.id)(iI ? -1 : 1, 1));
          mI = (0, gI.$)(pI, II.info.width, II.info.height)
        } else mI = gI.n;
        let EI = 2;
        !1 !== II.track.metadata.disposition?.default && (EI |= 1);
        const wI = "video" === II.type ? 0 : "audio" === II.type ? 1 : "subtitle" === II.type ? 2 : (0, gI.N)(II);
        return sI("tkhd", +pI, EI, [rI(JI), rI(JI), CI(II.track.id), CI(0), rI(iI), Array(8).fill(0), yI(0), yI(wI), VI("audio" === II.type ? 1 : 0), yI(0), oI(mI), bI("video" === II.type ? II.info.width : 0), bI("video" === II.type ? II.info.height : 0)])
      },
      RI = II => {
        const JI = II.startTimestampOffset;
        if ((0, gI.O)(null !== JI), JI > 0) {
          const iI = ei(JI, xi),
            pI = ei(Pi(II), xi),
            rI = !(0, gI.ic)(iI) || !(0, gI.ic)(pI),
            mI = rI ? NI : CI,
            EI = rI ? AI : FI;
          return fI("edts", void 0, [sI("elst", rI ? 1 : 0, 0, [CI(2), mI(iI), EI(-1), bI(1), mI(pI), EI(0), bI(1)])])
        } {
          const iI = ei(-JI, II.timescale),
            pI = Math.max(0, ei(Pi(II), xi) + ei(JI, xi)),
            rI = !(0, gI.Yb)(iI) || !(0, gI.ic)(pI),
            mI = rI ? NI : CI,
            EI = rI ? AI : FI;
          return fI("edts", void 0, [sI("elst", rI ? 1 : 0, 0, [CI(1), mI(pI), EI(iI), bI(1)])])
        }
      },
      QI = (II, JI) => fI("mdia", void 0, [UI(II, JI), zI(!0, lI[II.type], vI[II.type]), BI(II)]),
      UI = (II, JI) => {
        const iI = ei(Pi(II), II.timescale),
          pI = !(0, gI.ic)(JI) || !(0, gI.ic)(iI),
          rI = pI ? NI : CI;
        return sI("mdhd", +pI, 0, [rI(JI), rI(JI), CI(II.timescale), rI(iI), yI(gi(II.track.metadata.languageCode ?? gI.F)), yI(0)])
      },
      lI = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      vI = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      zI = function(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return sI("hdlr", 0, 0, [II ? jI("mhlr") : CI(0), jI(JI), jI(pI), CI(0), CI(0), jI(iI, !0)])
      },
      BI = II => fI("minf", void 0, [IJ[II.type](), JJ(), rJ(II)]),
      IJ = {
        video: () => sI("vmhd", 0, 1, [yI(0), yI(0), yI(0), yI(0)]),
        audio: () => sI("smhd", 0, 0, [yI(0), yI(0)]),
        subtitle: () => sI("nmhd", 0, 0)
      },
      JJ = () => fI("dinf", void 0, [iJ()]),
      iJ = () => sI("dref", 0, 0, [CI(1)], [pJ()]),
      pJ = () => sI("url ", 0, 1),
      rJ = II => {
        const JI = II.compositionTimeOffsetTable.length > 1 || II.compositionTimeOffsetTable.some((II => 0 !== II.sampleCompositionTimeOffset));
        return fI("stbl", void 0, [mJ(II), yJ(II), JI ? NJ(II) : null, JI ? AJ(II) : null, nJ(II), CJ(II), FJ(II), cJ(II)])
      },
      mJ = II => {
        let JI;
        if ("video" === II.type) JI = EJ(Ii(II.track.source._codec, II.info.decoderConfig.codec), II);
        else if ("audio" === II.type) {
          const iI = ii(II.track.source._codec, II.info.decoderConfig.codec, II.muxer.isQuickTime);
          (0, gI.O)(iI), JI = xJ(iI, II)
        } else "subtitle" === II.type && (JI = KJ(mi[II.track.source._codec], II));
        return (0, gI.O)(JI), sI("stsd", 0, 0, [CI(1)], [JI])
      },
      EJ = (II, JI) => fI(II, [Array(6).fill(0), yI(1), yI(0), yI(0), Array(12).fill(0), yI(JI.info.width), yI(JI.info.height), CI(4718592), CI(4718592), CI(0), yI(1), KI(HI.d.length), jI(HI.d), Array(31 - HI.d.length).fill(0), yI(JI.info.hasAlphaChannel ? 32 : 24), cI(65535)], [Ji[JI.track.source._codec]?.(JI) ?? null, wJ(JI), (0, gI.ob)(JI.info.decoderConfig.colorSpace) ? null : MJ(JI), gJ(JI)]),
      gJ = II => 0 === II.avgBitrate && 0 === II.maxBitrate ? null : fI("btrt", [CI(0), CI(II.maxBitrate), CI(II.avgBitrate)]),
      wJ = II => II.info.pixelAspectRatio.num === II.info.pixelAspectRatio.den ? null : fI("pasp", [CI(II.info.pixelAspectRatio.num), CI(II.info.pixelAspectRatio.den)]),
      MJ = II => {
        const JI = II.info.decoderConfig.colorSpace;
        return fI("colr", [jI(II.muxer.isQuickTime ? "nclc" : "nclx"), yI(null != JI?.primaries ? gI.f[JI.primaries] : 2), yI(null != JI?.transfer ? gI.z[JI.transfer] : 2), yI(null != JI?.matrix ? gI.o[JI.matrix] : 2), II.muxer.isQuickTime ? [] : KI((JI?.fullRange ? 1 : 0) << 7)])
      },
      uJ = II => {
        if (!II.info.decoderConfig) return null;
        const JI = II.info.decoderConfig,
          iI = JI.codec.split("."),
          pI = Number(iI[1]),
          rI = Number(iI[2]),
          mI = (Number(iI[3]) << 4) + ((iI[4] ? Number(iI[4]) : 1) << 1) + (iI[8] ? Number(iI[8]) : Number(JI.colorSpace?.fullRange ?? 0)),
          EI = iI[5] ? Number(iI[5]) : JI.colorSpace?.primaries ? gI.f[JI.colorSpace.primaries] : 1,
          wI = iI[6] ? Number(iI[6]) : JI.colorSpace?.transfer ? gI.z[JI.colorSpace.transfer] : 1,
          MI = iI[7] ? Number(iI[7]) : JI.colorSpace?.matrix ? gI.o[JI.colorSpace.matrix] : 1;
        return sI("vpcC", 1, 0, [KI(pI), KI(rI), KI(mI), KI(EI), KI(wI), KI(MI), yI(0)])
      },
      xJ = (II, JI) => {
        let iI, pI = 0,
          mI = 16;
        const EI = rI.h.includes(JI.track.source._codec);
        if (EI) {
          const II = JI.track.source._codec,
            {
              sampleSize: iI
            } = (0, rI.M)(II);
          mI = 8 * iI, mI > 16 && (pI = 1)
        }
        if (JI.muxer.isQuickTime && (pI = 1), 0 === pI) iI = [Array(6).fill(0), yI(1), yI(pI), yI(0), CI(0), yI(JI.info.numberOfChannels), yI(mI), yI(0), yI(0), yI(JI.info.sampleRate < 65536 ? JI.info.sampleRate : 0), yI(0)];
        else {
          const II = EI ? 0 : -2;
          iI = [Array(6).fill(0), yI(1), yI(pI), yI(0), CI(0), yI(JI.info.numberOfChannels), yI(Math.min(mI, 16)), cI(II), yI(0), yI(JI.info.sampleRate < 65536 ? JI.info.sampleRate : 0), yI(0), EI ? [CI(1), CI(mI / 8), CI(JI.info.numberOfChannels * mI / 8)] : [CI(0), CI(0), CI(0)], CI(2)]
        }
        return fI(II, iI, [ri(JI.track.source._codec, JI.muxer.isQuickTime)?.(JI) ?? null, gJ(JI)])
      },
      kJ = II => {
        let JI;
        switch (II.track.source._codec) {
          case "aac":
            JI = 64;
            break;
          case "mp3":
            JI = 107;
            break;
          case "vorbis":
            JI = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${II.track.source._codec}`)
        }
        let iI = [...KI(JI), ...KI(21), ...nI(0), ...CI(II.maxBitrate), ...CI(II.avgBitrate)];
        if (II.info.decoderConfig.description) {
          const JI = (0, gI.Gd)(II.info.decoderConfig.description);
          iI = [...iI, ...KI(5), ...GI(JI.byteLength), ...JI]
        }
        return iI = [...yI(1), ...KI(0), ...KI(4), ...GI(iI.length), ...iI, ...KI(6), ...KI(1), ...KI(2)], iI = [...KI(3), ...GI(iI.length), ...iI], sI("esds", 0, 0, iI)
      },
      eJ = II => fI("wave", void 0, [PJ(II), DJ(II), fI("\0\0\0\0")]),
      PJ = II => fI("frma", [jI(ii(II.track.source._codec, II.info.decoderConfig.codec, II.muxer.isQuickTime))]),
      DJ = II => {
        const {
          littleEndian: JI
        } = (0, rI.M)(II.track.source._codec);
        return fI("enda", [yI(+JI)])
      },
      LJ = II => {
        let JI = II.info.numberOfChannels,
          iI = 3840,
          pI = II.info.sampleRate,
          rI = 0,
          mI = 0,
          EI = new Uint8Array(0);
        const wI = II.info.decoderConfig?.description;
        if (wI) {
          (0, gI.O)(wI.byteLength >= 18);
          const II = (0, gI.Gd)(wI),
            MI = (0, DI.xb)(II);
          JI = MI.outputChannelCount, iI = MI.preSkip, pI = MI.inputSampleRate, rI = MI.outputGain, mI = MI.channelMappingFamily, MI.channelMappingTable && (EI = MI.channelMappingTable)
        }
        return fI("dOps", [KI(0), KI(JI), yI(iI), CI(pI), cI(rI), KI(mI), ...EI])
      },
      XJ = II => {
        const JI = II.info.decoderConfig?.description;
        (0, gI.O)(JI);
        const iI = (0, gI.Gd)(JI);
        return sI("dfLa", 0, 0, [...iI.subarray(4)])
      },
      HJ = II => {
        const {
          littleEndian: JI,
          sampleSize: iI
        } = (0, rI.M)(II.track.source._codec);
        return sI("pcmC", 0, 0, [KI(+JI), KI(8 * iI)])
      },
      qJ = II => {
        (0, gI.O)(II.info.primingPacket);
        const JI = (0, DI.jb)(II.info.primingPacket.data);
        if (!JI) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const iI = new Uint8Array(3),
          pI = new LI.c(iI);
        return pI.writeBits(2, JI.fscod), pI.writeBits(5, JI.bsid), pI.writeBits(3, JI.bsmod), pI.writeBits(3, JI.acmod), pI.writeBits(1, JI.lfeon), pI.writeBits(5, JI.bitRateCode), pI.writeBits(5, 0), fI("dac3", [...iI])
      },
      hJ = II => {
        (0, gI.O)(II.info.primingPacket);
        const JI = (0, DI.pb)(II.info.primingPacket.data);
        if (!JI) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let iI = 16;
        for (const EI of JI.substreams) iI += 23, EI.numDepSub > 0 ? iI += 9 : iI += 1;
        const pI = Math.ceil(iI / 8),
          rI = new Uint8Array(pI),
          mI = new LI.c(rI);
        mI.writeBits(13, JI.dataRate), mI.writeBits(3, JI.substreams.length - 1);
        for (const EI of JI.substreams) mI.writeBits(2, EI.fscod), mI.writeBits(5, EI.bsid), mI.writeBits(1, 0), mI.writeBits(1, 0), mI.writeBits(3, EI.bsmod), mI.writeBits(3, EI.acmod), mI.writeBits(1, EI.lfeon), mI.writeBits(3, 0), mI.writeBits(4, EI.numDepSub), EI.numDepSub > 0 ? mI.writeBits(9, EI.chanLoc) : mI.writeBits(1, 0);
        return fI("dec3", [...rI])
      },
      ZJ = II => {
        (0, gI.O)(II.info.primingPacket);
        const JI = (0, DI.mb)(II.info.primingPacket.data);
        if (!JI) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return fI("ddts", [...(0, DI.s)(JI)])
      },
      KJ = (II, JI) => fI(II, [Array(6).fill(0), yI(1)], [Ei[JI.track.source._codec](JI), gJ(JI)]),
      yJ = II => sI("stts", 0, 0, [CI(II.timeToSampleTable.length), II.timeToSampleTable.map((II => [CI(II.sampleCount), CI(II.sampleDelta)]))]),
      cJ = II => {
        if (II.samples.every((II => "key" === II.type))) return null;
        const JI = [...II.samples.entries()].filter((II => {
          let [, JI] = II;
          return "key" === JI.type
        }));
        return sI("stss", 0, 0, [CI(JI.length), JI.map((II => {
          let [JI] = II;
          return CI(JI + 1)
        }))])
      },
      nJ = II => sI("stsc", 0, 0, [CI(II.compactlyCodedChunkTable.length), II.compactlyCodedChunkTable.map((II => [CI(II.firstChunk), CI(II.samplesPerChunk), CI(1)]))]),
      CJ = II => {
        if ("audio" === II.type && II.info.requiresPcmTransformation) {
          const {
            sampleSize: JI
          } = (0, rI.M)(II.track.source._codec);
          return sI("stsz", 0, 0, [CI(JI * II.info.numberOfChannels), CI(II.samples.reduce(((JI, iI) => JI + ei(iI.duration, II.timescale)), 0))])
        }
        return sI("stsz", 0, 0, [CI(0), CI(II.samples.length), II.samples.map((II => CI(II.size)))])
      },
      FJ = II => II.finalizedChunks.length > 0 && (0, gI.vc)(II.finalizedChunks).offset >= 2 ** 32 ? sI("co64", 0, 0, [CI(II.finalizedChunks.length), II.finalizedChunks.map((II => NI(II.offset)))]) : sI("stco", 0, 0, [CI(II.finalizedChunks.length), II.finalizedChunks.map((II => CI(II.offset)))]),
      NJ = II => sI("ctts", 1, 0, [CI(II.compositionTimeOffsetTable.length), II.compositionTimeOffsetTable.map((II => [CI(II.sampleCount), FI(II.sampleCompositionTimeOffset)]))]),
      AJ = II => {
        let JI = 1 / 0,
          iI = -1 / 0,
          pI = 1 / 0,
          rI = -1 / 0;
        (0, gI.O)(II.compositionTimeOffsetTable.length > 0), (0, gI.O)(II.samples.length > 0);
        for (let EI = 0; EI < II.compositionTimeOffsetTable.length; EI++) {
          const pI = II.compositionTimeOffsetTable[EI];
          JI = Math.min(JI, pI.sampleCompositionTimeOffset), iI = Math.max(iI, pI.sampleCompositionTimeOffset)
        }
        for (let EI = 0; EI < II.samples.length; EI++) {
          const JI = II.samples[EI];
          pI = Math.min(pI, ei(JI.timestamp, II.timescale)), rI = Math.max(rI, ei(JI.timestamp + JI.duration, II.timescale))
        }
        const mI = Math.max(-JI, 0);
        return rI >= 2 ** 31 ? null : sI("cslg", 0, 0, [FI(mI), FI(JI), FI(iI), FI(pI), FI(rI)])
      },
      VJ = II => fI("mvex", void 0, II.map(bJ)),
      bJ = II => sI("trex", 0, 0, [CI(II.track.id), CI(1), CI(0), CI(0), CI(0)]),
      WJ = (II, JI) => fI("moof", void 0, [GJ(II), ...JI.map(oJ)]),
      GJ = II => sI("mfhd", 0, 0, [CI(II)]),
      jJ = II => {
        let JI = 0,
          iI = 0;
        const pI = "delta" === II.type;
        return iI |= +pI, JI |= pI ? 1 : 2, JI << 24 | iI << 16
      },
      oJ = II => fI("traf", void 0, [fJ(II), sJ(II), tJ(II)]),
      fJ = II => {
        (0, gI.O)(II.currentChunk);
        let JI = 0;
        JI |= 8, JI |= 16, JI |= 32, JI |= 131072;
        const iI = II.currentChunk.samples[1] ?? II.currentChunk.samples[0],
          pI = {
            duration: iI.timescaleUnitsToNextSample,
            size: iI.size,
            flags: jJ(iI)
          };
        return sI("tfhd", 0, 131128, [CI(II.track.id), CI(pI.duration), CI(pI.size), CI(pI.flags)])
      },
      sJ = II => ((0, gI.O)(II.currentChunk), sI("tfdt", 1, 0, [NI(ei(II.currentChunk.startTimestamp, II.timescale))])),
      tJ = II => {
        (0, gI.O)(II.currentChunk);
        const JI = II.currentChunk.samples.map((II => II.timescaleUnitsToNextSample)),
          iI = II.currentChunk.samples.map((II => II.size)),
          pI = II.currentChunk.samples.map(jJ),
          rI = II.currentChunk.samples.map((JI => ei(JI.timestamp - JI.decodeTimestamp, II.timescale))),
          mI = new Set(JI),
          EI = new Set(iI),
          wI = new Set(pI),
          MI = new Set(rI),
          uI = 2 === wI.size && pI[0] !== pI[1],
          xI = mI.size > 1,
          kI = EI.size > 1,
          eI = !uI && wI.size > 1,
          PI = MI.size > 1 || [...MI].some((II => 0 !== II));
        let DI = 0;
        return DI |= 1, DI |= 4 * +uI, DI |= 256 * +xI, DI |= 512 * +kI, DI |= 1024 * +eI, DI |= 2048 * +PI, sI("trun", 1, DI, [CI(II.currentChunk.samples.length), CI(II.currentChunk.offset - II.currentChunk.moofOffset || 0), uI ? CI(pI[0]) : [], II.currentChunk.samples.map(((II, mI) => [xI ? CI(JI[mI]) : [], kI ? CI(iI[mI]) : [], eI ? CI(pI[mI]) : [], PI ? FI(rI[mI]) : []]))])
      },
      SJ = II => sI("tfra", 1, 0, [CI(II.track.id), CI(63), CI(II.finalizedChunks.length), II.finalizedChunks.map((JI => [NI(ei(JI.samples[0].timestamp, II.timescale)), NI(JI.moofOffset), CI(JI.trafIndex + 1), CI(1), CI(1)]))]),
      TJ = () => sI("mfro", 0, 0, [CI(0)]),
      dJ = () => fI("vtte"),
      aJ = (II, JI, iI, pI, rI) => fI("vttc", void 0, [null !== rI ? fI("vsid", [FI(rI)]) : null, null !== iI ? fI("iden", [...gI.xd.encode(iI)]) : null, null !== JI ? fI("ctim", [...gI.xd.encode((0, XI.h)(JI))]) : null, null !== pI ? fI("sttg", [...gI.xd.encode(pI)]) : null, fI("payl", [...gI.xd.encode(II)])]),
      OJ = II => fI("vtta", [...gI.xd.encode(II)]),
      YJ = II => {
        const JI = [],
          iI = II.format._options.metadataFormat ?? "auto",
          pI = II.output._metadataTags;
        if ("mdir" === iI || "auto" === iI && !II.isQuickTime) {
          const II = vJ(pI);
          II && JI.push(II)
        } else if ("mdta" === iI) {
          const II = zJ(pI);
          II && JI.push(II)
        } else("udta" === iI || "auto" === iI && II.isQuickTime) && RJ(JI, II.output._metadataTags);
        return 0 === JI.length ? null : fI("udta", void 0, JI)
      },
      RJ = (II, JI) => {
        for (const {
            key: iI,
            value: pI
          }
          of(0, gI.tc)(JI)) switch (iI) {
          case "title":
            II.push(QJ("\xa9nam", pI));
            break;
          case "description":
            II.push(QJ("\xa9des", pI));
            break;
          case "artist":
            II.push(QJ("\xa9ART", pI));
            break;
          case "album":
            II.push(QJ("\xa9alb", pI));
            break;
          case "albumArtist":
            II.push(QJ("albr", pI));
            break;
          case "genre":
            II.push(QJ("\xa9gen", pI));
            break;
          case "date":
            II.push(QJ("\xa9day", pI.toISOString().slice(0, 10)));
            break;
          case "comment":
            II.push(QJ("\xa9cmt", pI));
            break;
          case "lyrics":
            II.push(QJ("\xa9lyr", pI));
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
            (0, gI.N)(iI)
        }
        if (JI.raw)
          for (const iI in JI.raw) {
            const pI = JI.raw[iI];
            null == pI || 4 !== iI.length || II.some((II => II.type === iI)) || ("string" === typeof pI ? II.push(QJ(iI, pI)) : pI instanceof Uint8Array && II.push(fI(iI, Array.from(pI))))
          }
      },
      QJ = (II, JI) => {
        const iI = gI.xd.encode(JI);
        return fI(II, [yI(iI.length), yI(gi("und")), Array.from(iI)])
      },
      UJ = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      lJ = (II, JI) => {
        const iI = [];
        for (const {
            key: pI,
            value: rI
          }
          of(0, gI.tc)(II)) switch (pI) {
          case "title":
            iI.push({
              key: JI ? "title" : "\xa9nam",
              value: BJ(rI)
            });
            break;
          case "description":
            iI.push({
              key: JI ? "description" : "\xa9des",
              value: BJ(rI)
            });
            break;
          case "artist":
            iI.push({
              key: JI ? "artist" : "\xa9ART",
              value: BJ(rI)
            });
            break;
          case "album":
            iI.push({
              key: JI ? "album" : "\xa9alb",
              value: BJ(rI)
            });
            break;
          case "albumArtist":
            iI.push({
              key: JI ? "album_artist" : "aART",
              value: BJ(rI)
            });
            break;
          case "comment":
            iI.push({
              key: JI ? "comment" : "\xa9cmt",
              value: BJ(rI)
            });
            break;
          case "genre":
            iI.push({
              key: JI ? "genre" : "\xa9gen",
              value: BJ(rI)
            });
            break;
          case "beatsPerMinute":
            JI || iI.push({
              key: "tmpo",
              value: fI("data", [CI(21), CI(0), yI(rI)])
            });
            break;
          case "lyrics":
            iI.push({
              key: JI ? "lyrics" : "\xa9lyr",
              value: BJ(rI)
            });
            break;
          case "date":
            iI.push({
              key: JI ? "date" : "\xa9day",
              value: BJ(rI.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const II of rI) "coverFront" === II.kind && iI.push({
              key: "covr",
              value: fI("data", [CI(UJ[II.mimeType] ?? 0), CI(0), Array.from(II.data)])
            });
            break;
          case "trackNumber":
            if (JI) {
              const JI = void 0 !== II.tracksTotal ? `${rI}/${II.tracksTotal}` : rI.toString();
              iI.push({
                key: "track",
                value: BJ(JI)
              })
            } else iI.push({
              key: "trkn",
              value: fI("data", [CI(0), CI(0), yI(0), yI(rI), yI(II.tracksTotal ?? 0), yI(0)])
            });
            break;
          case "discNumber":
            JI || iI.push({
              key: "disc",
              value: fI("data", [CI(0), CI(0), yI(0), yI(rI), yI(II.discsTotal ?? 0), yI(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, gI.N)(pI)
        }
        if (II.raw)
          for (const pI in II.raw) {
            const rI = II.raw[pI];
            null == rI || !JI && 4 !== pI.length || iI.some((II => II.key === pI)) || ("string" === typeof rI ? iI.push({
              key: pI,
              value: BJ(rI)
            }) : rI instanceof Uint8Array ? iI.push({
              key: pI,
              value: fI("data", [CI(0), CI(0), Array.from(rI)])
            }) : rI instanceof eI.g && iI.push({
              key: pI,
              value: fI("data", [CI(UJ[rI.mimeType] ?? 0), CI(0), Array.from(rI.data)])
            }))
          }
        return iI
      },
      vJ = II => {
        const JI = lJ(II, !1);
        return 0 === JI.length ? null : sI("meta", 0, 0, void 0, [zI(!1, "mdir", "", "appl"), fI("ilst", void 0, JI.map((II => fI(II.key, void 0, [II.value]))))])
      },
      zJ = II => {
        const JI = lJ(II, !0);
        return 0 === JI.length ? null : fI("meta", void 0, [zI(!1, "mdta", ""), sI("keys", 0, 0, [CI(JI.length)], JI.map((II => fI("mdta", [...gI.xd.encode(II.key)])))), fI("ilst", void 0, JI.map(((II, JI) => {
          const iI = String.fromCharCode(...CI(JI + 1));
          return fI(iI, void 0, [II.value])
        })))])
      },
      BJ = II => fI("data", [CI(1), CI(0), ...gI.xd.encode(II)]),
      Ii = (II, JI) => {
        switch (II) {
          case "avc":
            return JI.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return JI
        }
      },
      Ji = {
        avc: II => II.info.decoderConfig && fI("avcC", [...(0, gI.Gd)(II.info.decoderConfig.description)]),
        hevc: II => II.info.decoderConfig && fI("hvcC", [...(0, gI.Gd)(II.info.decoderConfig.description)]),
        vp8: uJ,
        vp9: uJ,
        av1: II => fI("av1C", (0, rI.z)(II.info.decoderConfig.codec)),
        prores: null
      },
      ii = (II, JI, iI) => {
        switch (II) {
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
            return JI
        }
        if (iI) switch (II) {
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
        } else switch (II) {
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
      ri = (II, JI) => {
        switch (II) {
          case "aac":
          case "mp3":
          case "vorbis":
            return kJ;
          case "opus":
            return LJ;
          case "flac":
            return XJ;
          case "ac3":
            return qJ;
          case "eac3":
            return hJ;
          case "dts":
            return ZJ
        }
        if (JI) switch (II) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return eJ
        } else switch (II) {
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
            return HJ
        }
        return null
      },
      mi = {
        webvtt: "wvtt"
      },
      Ei = {
        webvtt: II => fI("vttC", [...gI.xd.encode(II.info.config.description)])
      },
      gi = II => {
        (0, gI.O)(3 === II.length);
        let JI = 0;
        for (let iI = 0; iI < 3; iI++) JI <<= 5, JI += II.charCodeAt(iI) - 96;
        return JI
      };
    var wi = iI(43041),
      Mi = iI(43050);
    const ui = II => {
        const JI = II.filePos,
          iI = uI(II, 9),
          pI = new LI.c(iI);
        if (4095 !== pI.readBits(12)) return null;
        pI.skipBits(1);
        if (0 !== pI.readBits(2)) return null;
        const rI = pI.readBits(1),
          mI = pI.readBits(2) + 1,
          EI = pI.readBits(4);
        if (15 === EI) return null;
        pI.skipBits(1);
        const gI = pI.readBits(3);
        if (0 === gI) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        pI.skipBits(1), pI.skipBits(1), pI.skipBits(1), pI.skipBits(1);
        const wI = pI.readBits(13);
        pI.skipBits(11);
        const MI = pI.readBits(2) + 1;
        if (1 !== MI) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let xI = null;
        return 1 === rI ? II.filePos -= 2 : xI = pI.readBits(16), {
          objectType: mI,
          samplingFrequencyIndex: EI,
          channelConfiguration: gI,
          frameLength: wI,
          numberOfAacFrames: MI,
          crcCheck: xI,
          startPos: JI
        }
      },
      xi = 57600,
      ki = II => {
        const JI = {},
          iI = II.track;
        return void 0 !== iI.metadata.name && (JI.name = iI.metadata.name), JI
      },
      ei = function(II, JI) {
        const iI = II * JI;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(iI) : iI
      },
      Pi = II => {
        if (0 === II.samples.length) return 0;
        let JI = 1 / 0,
          iI = -1 / 0;
        for (let pI = 0; pI < II.samples.length; pI++) {
          const rI = II.samples[pI];
          rI.timestamp < JI && (JI = rI.timestamp), rI.timestamp + rI.duration > iI && (iI = rI.timestamp + rI.duration)
        }
        return JI === 1 / 0 ? 0 : iI - JI
      };
    class Di extends PI {
      constructor(II, JI) {
        super(II), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new Mi.b, this.auxWriter = new wi.d(this.auxTarget, !1), this.auxBoxWriter = new qI(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, gI.Rc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = JI, this.formatOptions = {
          ...JI._options
        }, this.isQuickTime = JI instanceof ti, this.isCmaf = JI instanceof si, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (JI instanceof si ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const II = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((II => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : II instanceof Mi.b)), this.boxWriter = new qI(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof Mi.b && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const II = await this.output._getInitTarget(),
            JI = new wi.d(II, !0);
          JI.start(), this.initWriter = JI, this.initBoxWriter = new qI(JI)
        }
        const JI = this.output.tracks.some((II => II.isVideoTrack() && "avc" === II.source._codec));
        {
          const II = this.initBoxWriter ?? this.boxWriter;
          if ((0, gI.O)(II), this.formatOptions.onFtyp && II.writer.startTrackingWrites(), II.writeBox((II => {
              const JI = 512;
              return II.isQuickTime ? fI("ftyp", [jI("qt  "), CI(JI), jI("qt  ")]) : II.fragmented ? II.cmaf ? fI("ftyp", [jI("iso5"), CI(JI), jI("iso5"), jI("iso6"), jI("mp41"), jI("cmfc"), jI("dash")]) : fI("ftyp", [jI("iso5"), CI(JI), jI("iso5"), jI("iso6"), jI("mp41")]) : fI("ftyp", [jI("isom"), CI(JI), jI("isom"), II.holdsAvc ? jI("avc1") : [], jI("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: JI,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: JI,
              start: iI
            } = II.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(JI, iI)
          }
          this.ftypSize = II.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const iI of this.output.tracks)
            if (void 0 === iI.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, gI.O)(this.writer), (0, gI.O)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = TI(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const iI of this.output.tracks) iI.isVideoTrack() && iI.metadata.decoderConfig ? this.getVideoTrackData(iI, iI.metadata.primingPacket ?? null, {
          decoderConfig: iI.metadata.decoderConfig
        }) : iI.isAudioTrack() && iI.metadata.decoderConfig && this.getAudioTrackData(iI, iI.metadata.primingPacket ?? null, {
          decoderConfig: iI.metadata.decoderConfig
        });
        II()
      }
      allTracksAreKnown() {
        for (const II of this.output.tracks)
          if (!II.source._closed && !this.trackDatas.some((JI => JI.track === II))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const II = this.trackDatas.map((II => {
          if ("video" === II.type) return II.info.decoderConfig.codec;
          if ("audio" === II.type) return II.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [II.track.source._codec]
        }));
        return (II => {
          let JI = (II.hasVideo ? "video/" : II.hasAudio ? "audio/" : "application/") + (II.isQuickTime ? "quicktime" : "mp4");
          II.codecStrings.length > 0 && (JI += `; codecs="${[...new Set(II.codecStrings)].join(", ")}"`);
          return JI
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((II => "video" === II.type)),
          hasAudio: this.trackDatas.some((II => "audio" === II.type)),
          codecStrings: II
        })
      }
      getVideoTrackData(II, JI, iI) {
        const pI = this.trackDatas.find((JI => JI.track === II));
        if (pI) return pI;
        (0, rI.Q)(iI, II.source._codec), (0, gI.O)(iI), (0, gI.O)(iI.decoderConfig);
        const mI = {
          ...iI.decoderConfig
        };
        (0, gI.O)(void 0 !== mI.codedWidth), (0, gI.O)(void 0 !== mI.codedHeight);
        let EI = !1;
        if ("avc" !== II.source._codec || mI.description) {
          if ("hevc" === II.source._codec && !mI.description) {
            if (!JI) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const II = (0, DI.U)(JI.data);
            if (!II) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            mI.description = (0, DI.Db)(II), EI = !0
          }
        } else {
          if (!JI) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const II = (0, DI.N)(JI.data);
          if (!II) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          mI.description = (0, DI.zb)(II), EI = !0
        }
        const wI = (0, gI.vb)(1 / (II.metadata.frameRate ?? xi), 1e6).den,
          MI = mI.displayAspectWidth,
          uI = mI.displayAspectHeight,
          xI = void 0 === MI || void 0 === uI ? {
            num: 1,
            den: 1
          } : (0, gI.qd)({
            num: MI * mI.codedHeight,
            den: uI * mI.codedWidth
          }),
          kI = "ap4h" === mI.codec || "ap4x" === mI.codec,
          eI = {
            muxer: this,
            track: II,
            type: "video",
            info: {
              width: mI.codedWidth,
              height: mI.codedHeight,
              pixelAspectRatio: xI,
              decoderConfig: mI,
              requiresAnnexBTransformation: EI,
              hasAlphaChannel: kI
            },
            timescale: wI,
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
            avgBitrate: II.source._nominalBitrate ?? II.metadata.averageBitrate ?? 0,
            maxBitrate: II.source._nominalBitrate ?? II.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(eI), this.trackDatas.sort(((II, JI) => II.track.id - JI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), eI
      }
      getAudioTrackData(II, JI, iI) {
        const mI = this.trackDatas.find((JI => JI.track === II));
        if (mI) return mI;
        (0, rI.N)(iI, II.source._codec), (0, gI.O)(iI), (0, gI.O)(iI.decoderConfig);
        const EI = {
          ...iI.decoderConfig
        };
        let MI = !1;
        if ("aac" === II.source._codec && !EI.description) {
          if (!JI) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const II = ui(wI.tempFromBytes(JI.data));
          if (!II) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const iI = pI.e[II.samplingFrequencyIndex],
            rI = pI.d[II.channelConfiguration];
          if (void 0 === iI || void 0 === rI) throw new Error("Invalid ADTS frame header.");
          EI.description = (0, pI.h)({
            objectType: II.objectType,
            outputSampleRate: iI,
            outputNumberOfChannels: rI
          }), MI = !0
        }
        if (!JI) {
          if ("ac3" === II.source._codec || "eac3" === II.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === II.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const uI = {
          muxer: this,
          track: II,
          type: "audio",
          info: {
            numberOfChannels: iI.decoderConfig.numberOfChannels,
            sampleRate: iI.decoderConfig.sampleRate,
            decoderConfig: EI,
            requiresPcmTransformation: !this.isFragmented && rI.h.includes(II.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: MI,
            primingPacket: JI
          },
          timescale: EI.sampleRate,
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
          avgBitrate: II.source._nominalBitrate ?? II.metadata.averageBitrate ?? 0,
          maxBitrate: II.source._nominalBitrate ?? II.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(uI), this.trackDatas.sort(((II, JI) => II.track.id - JI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), uI
      }
      getSubtitleTrackData(II, JI) {
        const iI = this.trackDatas.find((JI => JI.track === II));
        if (iI) return iI;
        (0, rI.P)(JI), (0, gI.O)(JI), (0, gI.O)(JI.config);
        const pI = {
          muxer: this,
          track: II,
          type: "subtitle",
          info: {
            config: JI.config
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
          avgBitrate: II.source._nominalBitrate ?? II.metadata.averageBitrate ?? 0,
          maxBitrate: II.source._nominalBitrate ?? II.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(pI), this.trackDatas.sort(((II, JI) => II.track.id - JI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), pI
      }
      async addEncodedVideoPacket(II, JI, iI) {
        const pI = await this.mutex.acquire();
        try {
          const pI = this.getVideoTrackData(II, JI, iI);
          let rI = JI.data;
          if (pI.info.requiresAnnexBTransformation) {
            const II = [...(0, DI.cb)(rI)].map((II => rI.subarray(II.offset, II.offset + II.length)));
            if (0 === II.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            rI = (0, DI.x)(II, 4)
          }
          this.validateTimestamp(pI.track, JI.timestamp, "key" === JI.type);
          const mI = this.createSampleForTrack(pI, rI, JI.timestamp, JI.duration, JI.type);
          await this.registerSample(pI, mI)
        } finally {
          pI()
        }
      }
      async addEncodedAudioPacket(II, JI, iI) {
        const pI = await this.mutex.acquire();
        try {
          const pI = this.getAudioTrackData(II, JI, iI);
          let mI = JI.data;
          if (pI.info.requiresAdtsStripping) {
            const II = ui(wI.tempFromBytes(mI));
            if (!II) throw new Error("Expected ADTS frame, didn't get one.");
            const JI = null === II.crcCheck ? 7 : 9;
            mI = mI.subarray(JI)
          }
          this.validateTimestamp(pI.track, JI.timestamp, "key" === JI.type);
          let EI = JI.timestamp,
            gI = JI.duration;
          if (pI.info.requiresPcmTransformation) {
            const II = (0, rI.M)(pI.info.decoderConfig.codec).sampleSize * pI.info.numberOfChannels;
            if (gI = mI.byteLength / II / pI.info.sampleRate, null !== pI.info.expectedNextPcmPacketTimestamp) {
              const II = EI - pI.info.expectedNextPcmPacketTimestamp;
              if (II < .01) EI = pI.info.expectedNextPcmPacketTimestamp;
              else {
                const JI = await this.padWithSilence(pI, pI.info.expectedNextPcmPacketTimestamp, II);
                EI = pI.info.expectedNextPcmPacketTimestamp + JI
              }
            }
            pI.info.expectedNextPcmPacketTimestamp = EI + gI
          }
          const MI = this.createSampleForTrack(pI, mI, EI, gI, JI.type);
          await this.registerSample(pI, MI)
        } finally {
          pI()
        }
      }
      async padWithSilence(II, JI, iI) {
        const pI = ei(iI, II.timescale);
        if (iI = pI / II.timescale, pI > 0) {
          const {
            sampleSize: mI,
            silentValue: EI
          } = (0, rI.M)(II.info.decoderConfig.codec), gI = pI * II.info.numberOfChannels, wI = new Uint8Array(mI * gI).fill(EI), MI = this.createSampleForTrack(II, new Uint8Array(wI.buffer), JI, iI, "key");
          await this.registerSample(II, MI)
        }
        return iI
      }
      async addSubtitleCue(II, JI, iI) {
        const pI = await this.mutex.acquire();
        try {
          const pI = this.getSubtitleTrackData(II, iI);
          this.validateTimestamp(pI.track, JI.timestamp, !0), "webvtt" === II.source._codec && (pI.cueQueue.push(JI), await this.processWebVTTCues(pI, JI.timestamp))
        } finally {
          pI()
        }
      }
      async processWebVTTCues(II, JI) {
        for (; II.cueQueue.length > 0;) {
          II.lastCueEndTimestamp ??= Math.min(0, II.cueQueue[0].timestamp);
          const iI = new Set([]);
          for (const MI of II.cueQueue)(0, gI.O)(MI.timestamp <= JI), (0, gI.O)(II.lastCueEndTimestamp <= MI.timestamp + MI.duration), iI.add(Math.max(MI.timestamp, II.lastCueEndTimestamp)), iI.add(MI.timestamp + MI.duration);
          const pI = [...iI].sort(((II, JI) => II - JI)),
            rI = pI[0],
            mI = pI[1] ?? rI;
          if (JI < mI) break;
          if (II.lastCueEndTimestamp < rI) {
            this.auxWriter.seek(0);
            const JI = dJ();
            this.auxBoxWriter.writeBox(JI);
            const iI = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              pI = this.createSampleForTrack(II, iI, II.lastCueEndTimestamp, rI - II.lastCueEndTimestamp, "key");
            await this.registerSample(II, pI), II.lastCueEndTimestamp = rI
          }
          this.auxWriter.seek(0);
          for (let JI = 0; JI < II.cueQueue.length; JI++) {
            const iI = II.cueQueue[JI];
            if (iI.timestamp >= mI) break;
            XI.l.lastIndex = 0;
            const pI = XI.l.test(iI.text),
              EI = iI.timestamp + iI.duration;
            let gI = II.cueToSourceId.get(iI);
            if (void 0 === gI && mI < EI && (gI = II.nextSourceId++, II.cueToSourceId.set(iI, gI)), iI.notes) {
              const II = OJ(iI.notes);
              this.auxBoxWriter.writeBox(II)
            }
            const wI = aJ(iI.text, pI ? rI : null, iI.identifier ?? null, iI.settings ?? null, gI ?? null);
            this.auxBoxWriter.writeBox(wI), EI === mI && II.cueQueue.splice(JI--, 1)
          }
          const EI = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            wI = this.createSampleForTrack(II, EI, rI, mI - rI, "key");
          await this.registerSample(II, wI), II.lastCueEndTimestamp = mI
        }
      }
      createSampleForTrack(II, JI, iI, pI, rI) {
        return {
          timestamp: iI,
          decodeTimestamp: iI,
          duration: pI,
          data: JI,
          size: JI.byteLength,
          type: rI,
          timescaleUnitsToNextSample: ei(pI, II.timescale)
        }
      }
      processTimestamps(II, JI) {
        if (0 === II.timestampProcessingQueue.length) return;
        if ("audio" === II.type && II.info.requiresPcmTransformation) {
          (0, gI.O)(!this.isFragmented), II.startTimestampOffset ??= II.timestampProcessingQueue[0].timestamp;
          let JI = 0;
          for (let iI = 0; iI < II.timestampProcessingQueue.length; iI++) {
            const pI = II.timestampProcessingQueue[iI];
            JI += ei(pI.duration, II.timescale)
          }
          if (0 === II.timeToSampleTable.length) II.timeToSampleTable.push({
            sampleCount: JI,
            sampleDelta: 1
          });
          else {
            (0, gI.vc)(II.timeToSampleTable).sampleCount += JI
          }
          return void(II.timestampProcessingQueue.length = 0)
        }
        const iI = II.timestampProcessingQueue.map((II => II.timestamp)).sort(((II, JI) => II - JI));
        this.isFragmented ? II.startTimestampOffset ??= Math.min(iI[0], 0) : II.startTimestampOffset ??= iI[0];
        for (let pI = 0; pI < II.timestampProcessingQueue.length; pI++) {
          const JI = II.timestampProcessingQueue[pI];
          JI.decodeTimestamp = iI[pI];
          const rI = ei(JI.timestamp - JI.decodeTimestamp, II.timescale),
            mI = ei(JI.duration, II.timescale);
          if (null !== II.lastTimescaleUnits) {
            (0, gI.O)(II.lastSample);
            const iI = ei(JI.decodeTimestamp, II.timescale, !1),
              pI = Math.round(iI - II.lastTimescaleUnits);
            if ((0, gI.O)(pI >= 0), II.lastTimescaleUnits += pI, II.lastSample.timescaleUnitsToNextSample = pI, !this.isFragmented) {
              let JI = (0, gI.vc)(II.timeToSampleTable);
              if ((0, gI.O)(JI), 1 === JI.sampleCount) {
                JI.sampleDelta = pI;
                const iI = II.timeToSampleTable[II.timeToSampleTable.length - 2];
                iI && iI.sampleDelta === pI && (iI.sampleCount++, II.timeToSampleTable.pop(), JI = iI)
              } else JI.sampleDelta !== pI && (JI.sampleCount--, II.timeToSampleTable.push(JI = {
                sampleCount: 1,
                sampleDelta: pI
              }));
              JI.sampleDelta === mI ? JI.sampleCount++ : II.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: mI
              });
              const iI = (0, gI.vc)(II.compositionTimeOffsetTable);
              (0, gI.O)(iI), iI.sampleCompositionTimeOffset === rI ? iI.sampleCount++ : II.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: rI
              })
            }
          } else II.lastTimescaleUnits = ei(JI.decodeTimestamp, II.timescale, !1), this.isFragmented || (II.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: mI
          }), II.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: rI
          }));
          II.lastSample = JI
        }
        if (II.timestampProcessingQueue.length = 0, (0, gI.O)(II.lastSample), (0, gI.O)(null !== II.lastTimescaleUnits), void 0 !== JI && 0 === II.lastSample.timescaleUnitsToNextSample) {
          (0, gI.O)("key" === JI.type);
          const iI = ei(JI.timestamp, II.timescale, !1),
            pI = Math.round(iI - II.lastTimescaleUnits);
          II.lastSample.timescaleUnitsToNextSample = pI
        }
      }
      async registerSample(II, JI) {
        "key" === JI.type && this.processTimestamps(II, JI), II.timestampProcessingQueue.push(JI), this.isFragmented ? (II.sampleQueue.push(JI), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(II, JI) : await this.addSampleToTrack(II, JI)
      }
      async addSampleToTrack(II, JI) {
        if (!this.isFragmented && (II.samples.push(JI), "reserve" === this.fastStart)) {
          const JI = II.track.metadata.maximumPacketCount;
          if ((0, gI.O)(void 0 !== JI), II.samples.length > JI) throw new Error(`Track #${II.track.id} has already reached the maximum packet count (${JI}). Either add less packets or increase the maximum packet count.`)
        }
        let iI = !1;
        if (II.currentChunk) {
          II.currentChunk.startTimestamp = Math.min(II.currentChunk.startTimestamp, JI.timestamp);
          const pI = JI.timestamp - II.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const rI = this.trackDatas.every((iI => {
              if (II === iI) return "key" === JI.type;
              const pI = iI.sampleQueue[0];
              return pI ? "key" === pI.type : iI.closed
            }));
            pI >= this.minimumFragmentDuration && rI && JI.timestamp > this.maxWrittenTimestamp && (iI = !0, await this.finalizeFragment())
          } else iI = pI >= .5
        } else iI = !0;
        iI && (II.currentChunk && await this.finalizeCurrentChunk(II), II.currentChunk = {
          startTimestamp: JI.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, gI.O)(II.currentChunk), II.currentChunk.samples.push(JI), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, JI.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, JI.timestamp + JI.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, JI.timestamp))
      }
      async finalizeCurrentChunk(II) {
        if ((0, gI.O)(!this.isFragmented), (0, gI.O)(this.writer), !II.currentChunk) return;
        II.finalizedChunks.push(II.currentChunk), this.finalizedChunks.push(II.currentChunk);
        let JI = II.currentChunk.samples.length;
        if ("audio" === II.type && II.info.requiresPcmTransformation && (JI = II.currentChunk.samples.reduce(((JI, iI) => JI + ei(iI.duration, II.timescale)), 0)), 0 !== II.compactlyCodedChunkTable.length && (0, gI.vc)(II.compactlyCodedChunkTable).samplesPerChunk === JI || II.compactlyCodedChunkTable.push({
            firstChunk: II.finalizedChunks.length,
            samplesPerChunk: JI
          }), "in-memory" !== this.fastStart) {
          II.currentChunk.offset = this.writer.getPos();
          for (const JI of II.currentChunk.samples)(0, gI.O)(JI.data), this.writer.write(JI.data), JI.data = null;
          await this.writer.flush()
        } else II.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, gI.O)(this.isFragmented), II || this.allTracksAreKnown()) II: for (;;) {
          let JI = null,
            iI = 1 / 0;
          for (const rI of this.trackDatas) {
            if (!II && 0 === rI.sampleQueue.length && !rI.closed) break II;
            rI.sampleQueue.length > 0 && rI.sampleQueue[0].timestamp < iI && (JI = rI, iI = rI.sampleQueue[0].timestamp)
          }
          if (!JI) break;
          const pI = JI.sampleQueue.shift();
          await this.addSampleToTrack(JI, pI)
        }
      }
      async finalizeFragment() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, gI.O)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const II = this.initBoxWriter ?? this.boxWriter;
          (0, gI.O)(II), this.formatOptions.onMoov && II.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const JI = dI(this);
          if (II.writeBox(JI), this.formatOptions.onMoov) {
            const {
              data: JI,
              start: iI
            } = II.writer.stopTrackingWrites();
            this.formatOptions.onMoov(JI, iI)
          }
          if (this.isCmaf) {
            (0, gI.O)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new qI(this.writer);
            const II = this.boxWriter.measureBox(tI()),
              JI = this.boxWriter.measureBox(SI(this, 0));
            this.segmentHeaderSize = II + JI, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, gI.O)(this.writer), (0, gI.O)(this.boxWriter);
        const JI = this.trackDatas.filter((II => II.currentChunk));
        if (0 === JI.length) return void(II && await this.writer.flush());
        const iI = this.nextFragmentNumber++,
          pI = WJ(iI, JI),
          rI = this.writer.getPos(),
          mI = rI + this.boxWriter.measureBox(pI);
        let EI = mI + 8,
          wI = 1 / 0;
        for (let eI = 0; eI < JI.length; eI++) {
          const II = JI[eI];
          (0, gI.O)(II.currentChunk), (0, gI.O)(null !== II.startTimestampOffset), II.currentChunk.offset = EI, II.currentChunk.moofOffset = rI, II.currentChunk.trafIndex = eI, II.currentChunk.startTimestamp -= II.startTimestampOffset;
          for (const JI of II.currentChunk.samples) EI += JI.size, JI.timestamp -= II.startTimestampOffset, JI.decodeTimestamp -= II.startTimestampOffset;
          wI = Math.min(wI, II.currentChunk.startTimestamp)
        }
        const MI = EI - mI,
          uI = MI >= 2 ** 32;
        if (uI)
          for (const gI of JI) gI.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const xI = WJ(iI, JI);
        if (this.boxWriter.writeBox(xI), this.formatOptions.onMoof) {
          const {
            data: II,
            start: JI
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(II, JI, wI)
        }(0, gI.O)(this.writer.getPos() === mI), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const kI = TI(uI);
        kI.size = MI, this.boxWriter.writeBox(kI), this.writer.seek(mI + (uI ? 16 : 8));
        for (const gI of JI)
          for (const II of gI.currentChunk.samples) this.writer.write(II.data), II.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: II,
            start: JI
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(II, JI)
        }
        for (const gI of JI) gI.finalizedChunks.push(gI.currentChunk), this.finalizedChunks.push(gI.currentChunk), gI.currentChunk = null;
        II && await this.writer.flush()
      }
      async registerSampleFastStartReserve(II, JI) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(II, JI)) : II.sampleQueue.push(JI)
      }
      async createFastStartReserveMdat() {
        (0, gI.O)(this.writer), (0, gI.O)(this.boxWriter), this.ensureOneEnabledTrack();
        const II = dI(this),
          JI = this.boxWriter.measureBox(II) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, gI.O)(null !== this.ftypSize), this.writer.seek(this.ftypSize + JI), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = TI(!0), this.boxWriter.writeBox(this.mdat);
        for (const iI of this.trackDatas) {
          for (const II of iI.sampleQueue) await this.addSampleToTrack(iI, II);
          iI.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, gI.O)("reserve" === this.fastStart);
        let II = 0;
        for (const JI of this.trackDatas) {
          const iI = JI.track.metadata.maximumPacketCount;
          (0, gI.O)(void 0 !== iI), II += 8 * Math.ceil(2 / 3 * iI), II += 4 * iI, II += 8 * Math.ceil(2 / 3 * iI), II += 12 * Math.ceil(2 / 3 * iI), II += 4 * iI, II += 8 * iI
        }
        return II
      }
      async onTrackClose(II) {
        const JI = await this.mutex.acquire(),
          iI = this.trackDatas.find((JI => JI.track === II));
        iI && (iI.closed = !0, "subtitle" === iI.type && "webvtt" === II.source._codec && await this.processWebVTTCues(iI, 1 / 0), this.processTimestamps(iI)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), JI()
      }
      ensureOneEnabledTrack() {
        for (const II of ["video", "audio", "subtitle"]) {
          const JI = this.trackDatas.filter((JI => JI.type === II));
          if (0 === JI.length) continue;
          if (!JI.some((II => !1 !== II.track.metadata.disposition?.default))) {
            const II = JI[0];
            II.track.metadata.disposition = {
              ...II.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, gI.O)(this.isFragmented);
        const II = await this.mutex.acquire();
        try {
          for (const II of this.trackDatas) "subtitle" === II.type && "webvtt" === II.track.source._codec && await this.processWebVTTCues(II, 1 / 0), this.processTimestamps(II);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          II()
        }
      }
      async finalize() {
        const II = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const iI of this.trackDatas) iI.closed = !0, "subtitle" === iI.type && "webvtt" === iI.track.source._codec && await this.processWebVTTCues(iI, 1 / 0), this.processTimestamps(iI);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const iI of this.trackDatas) {
            await this.finalizeCurrentChunk(iI);
            const II = Pi(iI);
            if (II > 0) {
              let JI = 0;
              for (const II of iI.samples) JI += II.size;
              iI.avgBitrate = Math.round(8 * JI / II)
            } else iI.avgBitrate = 0;
            let JI = 0,
              pI = 0,
              rI = 0;
            for (let mI = 0; mI < iI.samples.length; mI++) {
              const II = iI.samples[mI];
              for (pI += II.size; II.decodeTimestamp - iI.samples[JI].decodeTimestamp >= 1;) pI -= iI.samples[JI].size, JI++;
              rI = Math.max(rI, pI)
            }
            if (iI.maxBitrate = 8 * rI, null !== iI.startTimestampOffset)
              for (let mI = 0; mI < iI.samples.length; mI++) {
                const II = iI.samples[mI];
                II.timestamp -= iI.startTimestampOffset, II.decodeTimestamp -= iI.startTimestampOffset
              }
          }
        if ((0, gI.O)(this.writer), (0, gI.O)(this.boxWriter), "in-memory" === this.fastStart) {
          let II;
          this.mdat = TI(!1);
          for (let iI = 0; iI < 2; iI++) {
            const JI = dI(this),
              iI = this.boxWriter.measureBox(JI);
            II = this.boxWriter.measureBox(this.mdat);
            let pI = this.writer.getPos() + iI + II;
            for (const rI of this.finalizedChunks) {
              rI.offset = pI;
              for (const {
                  data: JI
                }
                of rI.samples)(0, gI.O)(JI), pI += JI.byteLength, II += JI.byteLength
            }
            if (pI < 2 ** 32) break;
            II >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const JI = dI(this);
          if (this.boxWriter.writeBox(JI), this.formatOptions.onMoov) {
            const {
              data: II,
              start: JI
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(II, JI)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = II, this.boxWriter.writeBox(this.mdat);
          for (const iI of this.finalizedChunks)
            for (const II of iI.samples)(0, gI.O)(II.data), this.writer.write(II.data), II.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: II,
              start: JI
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(II, JI)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const II = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(tI()), this.boxWriter.writeBox(SI(this, II))
          } else {
            const II = this.writer.getPos(),
              iI = (JI = this.trackDatas, fI("mfra", void 0, [...JI.map(SJ), TJ()]));
            this.boxWriter.writeBox(iI);
            const pI = this.writer.getPos() - II;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(pI)
          }
        else {
          (0, gI.O)(this.mdat);
          const II = this.boxWriter.offsets.get(this.mdat);
          (0, gI.O)(void 0 !== II);
          const JI = this.writer.getPos() - II;
          if (this.mdat.size = JI, this.mdat.largeSize = JI >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: II,
              start: JI
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(II, JI)
          }
          const iI = dI(this);
          if ("reserve" === this.fastStart) {
            (0, gI.O)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(iI);
            const II = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: II
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(iI);
          if (this.formatOptions.onMoov) {
            const {
              data: II,
              start: JI
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(II, JI)
          }
        }
        var JI;
        II()
      }
    }
    class Li {
      constructor(II) {
        this.value = II
      }
    }
    class Xi {
      constructor(II) {
        this.value = II
      }
    }
    class Hi {
      constructor(II) {
        this.value = II
      }
    }
    class qi {
      constructor(II) {
        this.value = II
      }
    }
    var Zi;
    ! function(II) {
      II[II.EBML = 440786851] = "EBML", II[II.EBMLVersion = 17030] = "EBMLVersion", II[II.EBMLReadVersion = 17143] = "EBMLReadVersion", II[II.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", II[II.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", II[II.DocType = 17026] = "DocType", II[II.DocTypeVersion = 17031] = "DocTypeVersion", II[II.DocTypeReadVersion = 17029] = "DocTypeReadVersion", II[II.Void = 236] = "Void", II[II.Segment = 408125543] = "Segment", II[II.SeekHead = 290298740] = "SeekHead", II[II.Seek = 19899] = "Seek", II[II.SeekID = 21419] = "SeekID", II[II.SeekPosition = 21420] = "SeekPosition", II[II.Duration = 17545] = "Duration", II[II.Info = 357149030] = "Info", II[II.TimestampScale = 2807729] = "TimestampScale", II[II.MuxingApp = 19840] = "MuxingApp", II[II.WritingApp = 22337] = "WritingApp", II[II.Tracks = 374648427] = "Tracks", II[II.TrackEntry = 174] = "TrackEntry", II[II.TrackNumber = 215] = "TrackNumber", II[II.TrackUID = 29637] = "TrackUID", II[II.TrackType = 131] = "TrackType", II[II.FlagEnabled = 185] = "FlagEnabled", II[II.FlagDefault = 136] = "FlagDefault", II[II.FlagForced = 21930] = "FlagForced", II[II.FlagOriginal = 21934] = "FlagOriginal", II[II.FlagHearingImpaired = 21931] = "FlagHearingImpaired", II[II.FlagVisualImpaired = 21932] = "FlagVisualImpaired", II[II.FlagCommentary = 21935] = "FlagCommentary", II[II.FlagLacing = 156] = "FlagLacing", II[II.Name = 21358] = "Name", II[II.Language = 2274716] = "Language", II[II.LanguageBCP47 = 2274717] = "LanguageBCP47", II[II.CodecID = 134] = "CodecID", II[II.CodecPrivate = 25506] = "CodecPrivate", II[II.CodecDelay = 22186] = "CodecDelay", II[II.SeekPreRoll = 22203] = "SeekPreRoll", II[II.DefaultDuration = 2352003] = "DefaultDuration", II[II.Video = 224] = "Video", II[II.PixelWidth = 176] = "PixelWidth", II[II.PixelHeight = 186] = "PixelHeight", II[II.DisplayWidth = 21680] = "DisplayWidth", II[II.DisplayHeight = 21690] = "DisplayHeight", II[II.DisplayUnit = 21682] = "DisplayUnit", II[II.AlphaMode = 21440] = "AlphaMode", II[II.Audio = 225] = "Audio", II[II.SamplingFrequency = 181] = "SamplingFrequency", II[II.Channels = 159] = "Channels", II[II.BitDepth = 25188] = "BitDepth", II[II.SimpleBlock = 163] = "SimpleBlock", II[II.BlockGroup = 160] = "BlockGroup", II[II.Block = 161] = "Block", II[II.BlockAdditions = 30113] = "BlockAdditions", II[II.BlockMore = 166] = "BlockMore", II[II.BlockAdditional = 165] = "BlockAdditional", II[II.BlockAddID = 238] = "BlockAddID", II[II.BlockDuration = 155] = "BlockDuration", II[II.ReferenceBlock = 251] = "ReferenceBlock", II[II.Cluster = 524531317] = "Cluster", II[II.Timestamp = 231] = "Timestamp", II[II.Cues = 475249515] = "Cues", II[II.CuePoint = 187] = "CuePoint", II[II.CueTime = 179] = "CueTime", II[II.CueTrackPositions = 183] = "CueTrackPositions", II[II.CueTrack = 247] = "CueTrack", II[II.CueClusterPosition = 241] = "CueClusterPosition", II[II.Colour = 21936] = "Colour", II[II.MatrixCoefficients = 21937] = "MatrixCoefficients", II[II.TransferCharacteristics = 21946] = "TransferCharacteristics", II[II.Primaries = 21947] = "Primaries", II[II.Range = 21945] = "Range", II[II.Projection = 30320] = "Projection", II[II.ProjectionType = 30321] = "ProjectionType", II[II.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", II[II.ProjectionPosePitch = 30324] = "ProjectionPosePitch", II[II.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", II[II.Attachments = 423732329] = "Attachments", II[II.AttachedFile = 24999] = "AttachedFile", II[II.FileDescription = 18046] = "FileDescription", II[II.FileName = 18030] = "FileName", II[II.FileMediaType = 18016] = "FileMediaType", II[II.FileData = 18012] = "FileData", II[II.FileUID = 18094] = "FileUID", II[II.Chapters = 272869232] = "Chapters", II[II.Tags = 307544935] = "Tags", II[II.Tag = 29555] = "Tag", II[II.Targets = 25536] = "Targets", II[II.TargetTypeValue = 26826] = "TargetTypeValue", II[II.TargetType = 25546] = "TargetType", II[II.TagTrackUID = 25541] = "TagTrackUID", II[II.TagEditionUID = 25545] = "TagEditionUID", II[II.TagChapterUID = 25540] = "TagChapterUID", II[II.TagAttachmentUID = 25542] = "TagAttachmentUID", II[II.SimpleTag = 26568] = "SimpleTag", II[II.TagName = 17827] = "TagName", II[II.TagLanguage = 17530] = "TagLanguage", II[II.TagString = 17543] = "TagString", II[II.TagBinary = 17541] = "TagBinary", II[II.ContentEncodings = 28032] = "ContentEncodings", II[II.ContentEncoding = 25152] = "ContentEncoding", II[II.ContentEncodingOrder = 20529] = "ContentEncodingOrder", II[II.ContentEncodingScope = 20530] = "ContentEncodingScope", II[II.ContentCompression = 20532] = "ContentCompression", II[II.ContentCompAlgo = 16980] = "ContentCompAlgo", II[II.ContentCompSettings = 16981] = "ContentCompSettings", II[II.ContentEncryption = 20533] = "ContentEncryption"
    }(Zi || (Zi = {}));
    Zi.EBML, Zi.Segment, Zi.SeekHead, Zi.Info, Zi.Cluster, Zi.Tracks, Zi.Cues, Zi.Attachments, Zi.Chapters, Zi.Tags;
    const Ki = II => II < 256 ? 1 : II < 65536 ? 2 : II < 1 << 24 ? 3 : II < 2 ** 32 ? 4 : II < 2 ** 40 ? 5 : 6,
      yi = II => II < 256n ? 1 : II < 65536n ? 2 : II < 1n << 24n ? 3 : II < 1n << 32n ? 4 : II < 1n << 40n ? 5 : II < 1n << 48n ? 6 : II < 1n << 56n ? 7 : 8,
      ci = II => II >= -64 && II < 64 ? 1 : II >= -8192 && II < 8192 ? 2 : II >= -1048576 && II < 1 << 20 ? 3 : II >= -(1 << 27) && II < 1 << 27 ? 4 : II >= -(2 ** 34) && II < 2 ** 34 ? 5 : 6;
    class ni {
      constructor(II) {
        this.writer = II, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(II) {
        this.helperView.setUint8(0, II), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(II) {
        this.helperView.setFloat32(0, II, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(II) {
        this.helperView.setFloat64(0, II, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ki(II),
          iI = 0;
        switch (JI) {
          case 6:
            this.helperView.setUint8(iI++, II / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(iI++, II / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(iI++, II >> 24);
          case 3:
            this.helperView.setUint8(iI++, II >> 16);
          case 2:
            this.helperView.setUint8(iI++, II >> 8);
          case 1:
            this.helperView.setUint8(iI++, II);
            break;
          default:
            throw new Error("Bad unsigned int size " + JI)
        }
        this.writer.write(this.helper.subarray(0, iI))
      }
      writeUnsignedBigInt(II) {
        let JI = 0;
        for (let iI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yi(II)) - 1; iI >= 0; iI--) this.helperView.setUint8(JI++, Number(II >> BigInt(8 * iI) & 0xffn));
        this.writer.write(this.helper.subarray(0, JI))
      }
      writeSignedInt(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ci(II);
        II < 0 && (II += 2 ** (8 * JI)), this.writeUnsignedInt(II, JI)
      }
      writeVarInt(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (II => {
            if (II < 127) return 1;
            if (II < 16383) return 2;
            if (II < 2097151) return 3;
            if (II < 268435455) return 4;
            if (II < 2 ** 35 - 1) return 5;
            if (II < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + II)
          })(II),
          iI = 0;
        switch (JI) {
          case 1:
            this.helperView.setUint8(iI++, 128 | II);
            break;
          case 2:
            this.helperView.setUint8(iI++, 64 | II >> 8), this.helperView.setUint8(iI++, II);
            break;
          case 3:
            this.helperView.setUint8(iI++, 32 | II >> 16), this.helperView.setUint8(iI++, II >> 8), this.helperView.setUint8(iI++, II);
            break;
          case 4:
            this.helperView.setUint8(iI++, 16 | II >> 24), this.helperView.setUint8(iI++, II >> 16), this.helperView.setUint8(iI++, II >> 8), this.helperView.setUint8(iI++, II);
            break;
          case 5:
            this.helperView.setUint8(iI++, 8 | II / 2 ** 32 & 7), this.helperView.setUint8(iI++, II >> 24), this.helperView.setUint8(iI++, II >> 16), this.helperView.setUint8(iI++, II >> 8), this.helperView.setUint8(iI++, II);
            break;
          case 6:
            this.helperView.setUint8(iI++, 4 | II / 2 ** 40 & 3), this.helperView.setUint8(iI++, II / 2 ** 32 | 0), this.helperView.setUint8(iI++, II >> 24), this.helperView.setUint8(iI++, II >> 16), this.helperView.setUint8(iI++, II >> 8), this.helperView.setUint8(iI++, II);
            break;
          default:
            throw new Error("Bad EBML varint size " + JI)
        }
        this.writer.write(this.helper.subarray(0, iI))
      }
      writeAsciiString(II) {
        this.writer.write(new Uint8Array(II.split("").map((II => II.charCodeAt(0)))))
      }
      writeEBML(II) {
        if (null !== II)
          if (II instanceof Uint8Array) this.writer.write(II);
          else if (Array.isArray(II))
          for (const JI of II) this.writeEBML(JI);
        else if (this.offsets.set(II, this.writer.getPos()), this.writeUnsignedInt(II.id), Array.isArray(II.data)) {
          const JI = this.writer.getPos(),
            iI = -1 === II.size ? 1 : II.size ?? 4; - 1 === II.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + iI);
          const pI = this.writer.getPos();
          if (this.dataOffsets.set(II, pI), this.writeEBML(II.data), -1 !== II.size) {
            const II = this.writer.getPos() - pI,
              rI = this.writer.getPos();
            this.writer.seek(JI), this.writeVarInt(II, iI), this.writer.seek(rI)
          }
        } else if ("number" === typeof II.data) {
          const JI = II.size ?? Ki(II.data);
          this.writeVarInt(JI), this.writeUnsignedInt(II.data, JI)
        } else if ("bigint" === typeof II.data) {
          const JI = II.size ?? yi(II.data);
          this.writeVarInt(JI), this.writeUnsignedBigInt(II.data, JI)
        } else if ("string" === typeof II.data) this.writeVarInt(II.data.length), this.writeAsciiString(II.data);
        else if (II.data instanceof Uint8Array) this.writeVarInt(II.data.byteLength, II.size), this.writer.write(II.data);
        else if (II.data instanceof Li) this.writeVarInt(4), this.writeFloat32(II.data.value);
        else if (II.data instanceof Xi) this.writeVarInt(8), this.writeFloat64(II.data.value);
        else if (II.data instanceof Hi) {
          const JI = II.size ?? ci(II.data.value);
          this.writeVarInt(JI), this.writeSignedInt(II.data.value, JI)
        } else if (II.data instanceof qi) {
          const JI = gI.xd.encode(II.data.value);
          this.writeVarInt(JI.length), this.writer.write(JI)
        } else(0, gI.N)(II.data)
      }
    }
    const Ci = {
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
    const Fi = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class Ni extends PI {
      constructor(II, JI) {
        super(II), this.trackDatas = [], this.allTracksKnown = (0, gI.Rc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = JI
      }
      async start() {
        const II = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new ni(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const JI of this.output.tracks) JI.isVideoTrack() && JI.metadata.decoderConfig ? this.getVideoTrackData(JI, JI.metadata.primingPacket ?? null, {
          decoderConfig: JI.metadata.decoderConfig
        }) : JI.isAudioTrack() && JI.metadata.decoderConfig && this.getAudioTrackData(JI, JI.metadata.primingPacket ?? null, {
          decoderConfig: JI.metadata.decoderConfig
        });
        II()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const II = {
          id: Zi.EBML,
          data: [{
            id: Zi.EBMLVersion,
            data: 1
          }, {
            id: Zi.EBMLReadVersion,
            data: 1
          }, {
            id: Zi.EBMLMaxIDLength,
            data: 4
          }, {
            id: Zi.EBMLMaxSizeLength,
            data: 8
          }, {
            id: Zi.DocType,
            data: this.format instanceof Ti ? "webm" : "matroska"
          }, {
            id: Zi.DocTypeVersion,
            data: 4
          }, {
            id: Zi.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(II), this.format._options.onEbmlHeader) {
          const {
            data: II,
            start: JI
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(II, JI)
        }
      }
      maybeCreateSeekHead(II) {
        if (this.format._options.appendOnly) return;
        const JI = new Uint8Array([28, 83, 187, 107]),
          iI = new Uint8Array([21, 73, 169, 102]),
          pI = new Uint8Array([22, 84, 174, 107]),
          rI = new Uint8Array([25, 65, 164, 105]),
          mI = new Uint8Array([18, 84, 195, 103]),
          EI = {
            id: Zi.SeekHead,
            data: [{
              id: Zi.Seek,
              data: [{
                id: Zi.SeekID,
                data: iI
              }, {
                id: Zi.SeekPosition,
                size: 5,
                data: II ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: Zi.Seek,
              data: [{
                id: Zi.SeekID,
                data: pI
              }, {
                id: Zi.SeekPosition,
                size: 5,
                data: II ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: Zi.Seek,
              data: [{
                id: Zi.SeekID,
                data: rI
              }, {
                id: Zi.SeekPosition,
                size: 5,
                data: II ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: Zi.Seek,
              data: [{
                id: Zi.SeekID,
                data: mI
              }, {
                id: Zi.SeekPosition,
                size: 5,
                data: II ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: Zi.Seek,
              data: [{
                id: Zi.SeekID,
                data: JI
              }, {
                id: Zi.SeekPosition,
                size: 5,
                data: II ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = EI
      }
      createSegmentInfo() {
        const II = {
          id: Zi.Duration,
          data: new Xi(0)
        };
        this.segmentDuration = II;
        const JI = {
          id: Zi.Info,
          data: [{
            id: Zi.TimestampScale,
            data: 1e6
          }, {
            id: Zi.MuxingApp,
            data: HI.d
          }, {
            id: Zi.WritingApp,
            data: HI.d
          }, this.format._options.appendOnly ? null : II]
        };
        this.segmentInfo = JI
      }
      createTracks() {
        const II = {
          id: Zi.Tracks,
          data: []
        };
        this.tracksElement = II;
        for (const JI of this.trackDatas) {
          let iI = Ci[JI.track.source._codec];
          (0, gI.O)(iI), "audio" === JI.type && "dts" === JI.track.source._codec && ("dtse" === JI.info.decoderConfig.codec ? iI = "A_DTS/EXPRESS" : "dtsl" === JI.info.decoderConfig.codec && (iI = "A_DTS/LOSSLESS"));
          let pI = 0;
          if ("audio" === JI.type && "opus" === JI.track.source._codec) {
            pI = 8e7;
            const II = JI.info.decoderConfig.description;
            if (II) {
              const JI = (0, gI.Gd)(II),
                iI = (0, DI.xb)(JI);
              pI = Math.round(iI.preSkip / rI.g * 1e9)
            }
          }
          II.data.push({
            id: Zi.TrackEntry,
            data: [{
              id: Zi.TrackNumber,
              data: JI.track.id
            }, {
              id: Zi.TrackUID,
              data: JI.track.id
            }, {
              id: Zi.TrackType,
              data: Fi[JI.type]
            }, !1 === JI.track.metadata.disposition?.default ? {
              id: Zi.FlagDefault,
              data: 0
            } : null, JI.track.metadata.disposition?.forced ? {
              id: Zi.FlagForced,
              data: 1
            } : null, JI.track.metadata.disposition?.hearingImpaired ? {
              id: Zi.FlagHearingImpaired,
              data: 1
            } : null, JI.track.metadata.disposition?.visuallyImpaired ? {
              id: Zi.FlagVisualImpaired,
              data: 1
            } : null, JI.track.metadata.disposition?.original ? {
              id: Zi.FlagOriginal,
              data: 1
            } : null, JI.track.metadata.disposition?.commentary ? {
              id: Zi.FlagCommentary,
              data: 1
            } : null, {
              id: Zi.FlagLacing,
              data: 0
            }, {
              id: Zi.Language,
              data: JI.track.metadata.languageCode ?? gI.F
            }, {
              id: Zi.CodecID,
              data: iI
            }, JI.codecPrivate ? {
              id: Zi.CodecPrivate,
              data: (0, gI.Gd)(JI.codecPrivate)
            } : null, pI > 0 ? {
              id: Zi.SeekPreRoll,
              data: pI
            } : null, void 0 !== JI.track.metadata.name ? {
              id: Zi.Name,
              data: new qi(JI.track.metadata.name)
            } : null, "video" === JI.type ? this.videoSpecificTrackInfo(JI) : null, "audio" === JI.type ? this.audioSpecificTrackInfo(JI) : null, "subtitle" === JI.type ? this.subtitleSpecificTrackInfo(JI) : null]
          })
        }
      }
      videoSpecificTrackInfo(II) {
        const {
          frameRate: JI,
          transformationMatrix: iI
        } = II.track.metadata, pI = [JI ? {
          id: Zi.DefaultDuration,
          data: 1e9 / JI
        } : null];
        let rI, mI, EI;
        if (iI) {
          rI = (0, gI.yb)(iI);
          const II = (0, gI.Fc)((0, gI._c)(-rI), iI);
          mI = Math.sign(II[0]), EI = Math.sign(II[4]), -1 === EI && (EI = 1, mI = -mI, rI = (0, gI.Hc)(rI + 180))
        } else rI = II.track.metadata.rotation ?? 0, mI = II.track.metadata.flip ? -1 : 1, EI = 1;
        const wI = rI ? (0, gI.Hc)(-1 === mI ? rI : -rI) : 0,
          MI = Math.round(Math.acos(mI) * gI.s),
          uI = Math.round(Math.acos(EI) * gI.s),
          xI = !!II.info.aspectRatio && II.info.aspectRatio.num * II.info.height !== II.info.aspectRatio.den * II.info.width,
          kI = II.info.decoderConfig.colorSpace,
          eI = {
            id: Zi.Video,
            data: [{
              id: Zi.PixelWidth,
              data: II.info.width
            }, {
              id: Zi.PixelHeight,
              data: II.info.height
            }, xI ? {
              id: Zi.DisplayWidth,
              data: II.info.aspectRatio.num
            } : null, xI ? {
              id: Zi.DisplayHeight,
              data: II.info.aspectRatio.den
            } : null, xI ? {
              id: Zi.DisplayUnit,
              data: 3
            } : null, II.info.alphaMode ? {
              id: Zi.AlphaMode,
              data: 1
            } : null, (0, gI.ob)(kI) ? null : {
              id: Zi.Colour,
              data: [{
                id: Zi.MatrixCoefficients,
                data: null != kI?.matrix ? gI.o[kI.matrix] : 2
              }, {
                id: Zi.TransferCharacteristics,
                data: null != kI?.transfer ? gI.z[kI.transfer] : 2
              }, {
                id: Zi.Primaries,
                data: null != kI?.primaries ? gI.f[kI.primaries] : 2
              }, {
                id: Zi.Range,
                data: null != kI?.fullRange ? kI.fullRange ? 2 : 1 : 0
              }]
            }, wI || MI || uI ? {
              id: Zi.Projection,
              data: [{
                id: Zi.ProjectionType,
                data: 0
              }, MI ? {
                id: Zi.ProjectionPoseYaw,
                data: new Li(MI)
              } : null, uI ? {
                id: Zi.ProjectionPosePitch,
                data: new Li(uI)
              } : null, wI ? {
                id: Zi.ProjectionPoseRoll,
                data: new Li((wI + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return pI.push(eI), pI
      }
      audioSpecificTrackInfo(II) {
        const JI = rI.h.includes(II.track.source._codec) ? (0, rI.M)(II.track.source._codec) : null;
        return [{
          id: Zi.Audio,
          data: [{
            id: Zi.SamplingFrequency,
            data: new Li(II.info.sampleRate)
          }, {
            id: Zi.Channels,
            data: II.info.numberOfChannels
          }, JI ? {
            id: Zi.BitDepth,
            data: 8 * JI.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(II) {
        return []
      }
      maybeCreateTags() {
        const II = [],
          JI = (JI, iI) => {
            II.push({
              id: Zi.SimpleTag,
              data: [{
                id: Zi.TagName,
                data: new qi(JI)
              }, "string" === typeof iI ? {
                id: Zi.TagString,
                data: new qi(iI)
              } : {
                id: Zi.TagBinary,
                data: iI
              }]
            })
          },
          iI = this.output._metadataTags,
          pI = new Set;
        for (const {
            key: rI,
            value: mI
          }
          of(0, gI.tc)(iI)) switch (rI) {
          case "title":
            JI("TITLE", mI), pI.add("TITLE");
            break;
          case "description":
            JI("DESCRIPTION", mI), pI.add("DESCRIPTION");
            break;
          case "artist":
            JI("ARTIST", mI), pI.add("ARTIST");
            break;
          case "album":
            JI("ALBUM", mI), pI.add("ALBUM");
            break;
          case "albumArtist":
            JI("ALBUM_ARTIST", mI), pI.add("ALBUM_ARTIST");
            break;
          case "genre":
            JI("GENRE", mI), pI.add("GENRE");
            break;
          case "beatsPerMinute":
            JI("BPM", mI.toString()), pI.add("BPM");
            break;
          case "comment":
            JI("COMMENT", mI), pI.add("COMMENT");
            break;
          case "lyrics":
            JI("LYRICS", mI), pI.add("LYRICS");
            break;
          case "date":
            JI("DATE", mI.toISOString().slice(0, 10)), pI.add("DATE");
            break;
          case "trackNumber":
            JI("PART_NUMBER", void 0 !== iI.tracksTotal ? `${mI}/${iI.tracksTotal}` : mI.toString()), pI.add("PART_NUMBER");
            break;
          case "discNumber":
            JI("DISC", void 0 !== iI.discsTotal ? `${mI}/${iI.discsTotal}` : mI.toString()), pI.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, gI.N)(rI)
        }
        if (iI.raw)
          for (const rI in iI.raw) {
            const II = iI.raw[rI];
            null == II || pI.has(rI) || ("string" === typeof II || II instanceof Uint8Array) && JI(rI, II)
          }
        0 !== II.length && (this.tagsElement = {
          id: Zi.Tags,
          data: [{
            id: Zi.Tag,
            data: [{
              id: Zi.Targets,
              data: [{
                id: Zi.TargetTypeValue,
                data: 50
              }, {
                id: Zi.TargetType,
                data: "MOVIE"
              }]
            }, ...II]
          }]
        })
      }
      maybeCreateAttachments() {
        const II = this.output._metadataTags,
          JI = [],
          iI = new Set,
          pI = II.images ?? [];
        for (const rI of pI) {
          let II, pI = rI.name;
          if (void 0 === pI) {
            pI = ("coverFront" === rI.kind ? "cover" : "coverBack" === rI.kind ? "back" : "image") + ((0, gI.Lb)(rI.mimeType) ?? "")
          }
          for (;;) {
            II = 0n;
            for (let JI = 0; JI < 8; JI++) II <<= 8n, II |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== II && !iI.has(II)) break
          }
          iI.add(II), JI.push({
            id: Zi.AttachedFile,
            data: [void 0 !== rI.description ? {
              id: Zi.FileDescription,
              data: new qi(rI.description)
            } : null, {
              id: Zi.FileName,
              data: new qi(pI)
            }, {
              id: Zi.FileMediaType,
              data: rI.mimeType
            }, {
              id: Zi.FileData,
              data: rI.data
            }, {
              id: Zi.FileUID,
              data: II
            }]
          })
        }
        for (const [rI, mI] of Object.entries(II.raw ?? {})) {
          if (!(mI instanceof eI.c)) continue;
          /^\d+$/.test(rI) && (pI.find((II => II.mimeType === mI.mimeType && (0, gI.Jd)(II.data, mI.data))) || JI.push({
            id: Zi.AttachedFile,
            data: [void 0 !== mI.description ? {
              id: Zi.FileDescription,
              data: new qi(mI.description)
            } : null, {
              id: Zi.FileName,
              data: new qi(mI.name ?? "")
            }, {
              id: Zi.FileMediaType,
              data: mI.mimeType ?? ""
            }, {
              id: Zi.FileData,
              data: mI.data
            }, {
              id: Zi.FileUID,
              data: BigInt(rI)
            }]
          }))
        }
        0 !== JI.length && (this.attachmentsElement = {
          id: Zi.Attachments,
          data: JI
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const II = {
          id: Zi.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = II, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(II), this.format._options.onSegmentHeader) {
          const {
            data: II,
            start: JI
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(II, JI)
        }
      }
      createCues() {
        this.cues = {
          id: Zi.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, gI.O)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const II of this.output.tracks)
          if (!II.source._closed && !this.trackDatas.some((JI => JI.track === II))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const II = this.trackDatas.map((II => {
          if ("video" === II.type) return II.info.decoderConfig.codec;
          if ("audio" === II.type) return II.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [II.track.source._codec]
        }));
        return (II => {
          let JI = (II.hasVideo ? "video/" : II.hasAudio ? "audio/" : "application/") + (II.isWebM ? "webm" : "x-matroska");
          II.codecStrings.length > 0 && (JI += `; codecs="${[...new Set(II.codecStrings.filter(Boolean))].join(", ")}"`);
          return JI
        })({
          isWebM: this.format instanceof Ti,
          hasVideo: this.trackDatas.some((II => "video" === II.type)),
          hasAudio: this.trackDatas.some((II => "audio" === II.type)),
          codecStrings: II
        })
      }
      getVideoTrackData(II, JI, iI) {
        const pI = this.trackDatas.find((JI => JI.track === II));
        if (pI) return pI;
        (0, rI.Q)(iI, II.source._codec), (0, gI.O)(iI), (0, gI.O)(iI.decoderConfig), (0, gI.O)(void 0 !== iI.decoderConfig.codedWidth), (0, gI.O)(void 0 !== iI.decoderConfig.codedHeight);
        const mI = iI.decoderConfig.displayAspectWidth,
          EI = iI.decoderConfig.displayAspectHeight,
          wI = void 0 === mI || void 0 === EI ? null : (0, gI.qd)({
            num: mI,
            den: EI
          }),
          MI = {
            track: II,
            type: "video",
            info: {
              width: iI.decoderConfig.codedWidth,
              height: iI.decoderConfig.codedHeight,
              aspectRatio: wI,
              decoderConfig: iI.decoderConfig,
              alphaMode: II.metadata.canBeTransparent || (JI ? !!JI.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: iI.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === II.source._codec ? MI.codecPrivate = new Uint8Array((0, rI.B)(MI.info.decoderConfig.codec)) : "av1" === II.source._codec ? MI.codecPrivate = new Uint8Array((0, rI.z)(MI.info.decoderConfig.codec)) : "prores" === II.source._codec && (MI.codecPrivate = gI.xd.encode(iI.decoderConfig.codec)), this.trackDatas.push(MI), this.trackDatas.sort(((II, JI) => II.track.id - JI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), MI
      }
      getAudioTrackData(II, JI, iI) {
        const mI = this.trackDatas.find((JI => JI.track === II));
        if (mI) return mI;
        (0, rI.N)(iI, II.source._codec), (0, gI.O)(iI), (0, gI.O)(iI.decoderConfig);
        const EI = {
          ...iI.decoderConfig
        };
        let MI = !1;
        if ("aac" === II.source._codec && !EI.description) {
          if (!JI) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const II = ui(wI.tempFromBytes(JI.data));
          if (!II) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const iI = pI.e[II.samplingFrequencyIndex],
            rI = pI.d[II.channelConfiguration];
          if (void 0 === iI || void 0 === rI) throw new Error("Invalid ADTS frame header.");
          EI.description = (0, pI.h)({
            objectType: II.objectType,
            outputSampleRate: iI,
            outputNumberOfChannels: rI
          }), MI = !0
        }
        const uI = {
          track: II,
          type: "audio",
          info: {
            numberOfChannels: iI.decoderConfig.numberOfChannels,
            sampleRate: iI.decoderConfig.sampleRate,
            decoderConfig: EI,
            requiresAdtsStripping: MI
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: EI.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(uI), this.trackDatas.sort(((II, JI) => II.track.id - JI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), uI
      }
      getSubtitleTrackData(II, JI) {
        const iI = this.trackDatas.find((JI => JI.track === II));
        if (iI) return iI;
        (0, rI.P)(JI), (0, gI.O)(JI), (0, gI.O)(JI.config);
        const pI = {
          track: II,
          type: "subtitle",
          info: {
            config: JI.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: gI.xd.encode(JI.config.description),
          closed: !1
        };
        return this.trackDatas.push(pI), this.trackDatas.sort(((II, JI) => II.track.id - JI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), pI
      }
      async addEncodedVideoPacket(II, JI, iI) {
        const pI = await this.mutex.acquire();
        try {
          const pI = this.getVideoTrackData(II, JI, iI);
          pI.info.alphaMode ??= !!JI.sideData.alpha;
          let rI = JI.data;
          if ("prores" === II.source._codec) {
            if (rI.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            rI = rI.subarray(8)
          }
          const mI = "key" === JI.type;
          this.validateTimestamp(pI.track, JI.timestamp, mI);
          let EI = JI.timestamp,
            wI = JI.duration;
          void 0 !== II.metadata.frameRate && (EI = (0, gI.cd)(EI, II.metadata.frameRate), wI = (0, gI.cd)(wI, II.metadata.frameRate));
          const MI = pI.info.alphaMode ? JI.sideData.alpha ?? null : null,
            uI = this.createInternalChunk(rI, EI, wI, JI.type, MI);
          "vp9" === II.source._codec && this.fixVP9ColorSpace(pI, uI), pI.chunkQueue.push(uI), await this.interleaveChunks()
        } finally {
          pI()
        }
      }
      async addEncodedAudioPacket(II, JI, iI) {
        const pI = await this.mutex.acquire();
        try {
          const pI = this.getAudioTrackData(II, JI, iI);
          let rI = JI.data;
          if (pI.info.requiresAdtsStripping) {
            const II = ui(wI.tempFromBytes(rI));
            if (!II) throw new Error("Expected ADTS frame, didn't get one.");
            const JI = null === II.crcCheck ? 7 : 9;
            rI = rI.subarray(JI)
          }
          const mI = "key" === JI.type;
          this.validateTimestamp(pI.track, JI.timestamp, mI);
          const EI = this.createInternalChunk(rI, JI.timestamp, JI.duration, JI.type);
          pI.chunkQueue.push(EI), await this.interleaveChunks()
        } finally {
          pI()
        }
      }
      async addSubtitleCue(II, JI, iI) {
        const pI = await this.mutex.acquire();
        try {
          const pI = this.getSubtitleTrackData(II, iI);
          this.validateTimestamp(pI.track, JI.timestamp, !0);
          let rI = JI.text;
          const mI = Math.round(1e3 * JI.timestamp);
          XI.l.lastIndex = 0, rI = rI.replace(XI.l, (II => {
            const JI = (0, XI.n)(II.slice(1, -1)) - mI;
            return `<${(0,XI.h)(JI)}>`
          }));
          const EI = gI.xd.encode(rI),
            wI = `${JI.settings??""}\n${JI.identifier??""}\n${JI.notes??""}`,
            MI = this.createInternalChunk(EI, JI.timestamp, JI.duration, "key", wI.trim() ? gI.xd.encode(wI) : null);
          pI.chunkQueue.push(MI), await this.interleaveChunks()
        } finally {
          pI()
        }
      }
      async interleaveChunks() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (II || this.allTracksAreKnown()) {
          II: for (;;) {
            let JI = null,
              iI = 1 / 0;
            for (const rI of this.trackDatas) {
              if (!II && 0 === rI.chunkQueue.length && !rI.closed) break II;
              rI.chunkQueue.length > 0 && rI.chunkQueue[0].timestamp < iI && (JI = rI, iI = rI.chunkQueue[0].timestamp)
            }
            if (!JI) break;
            const pI = JI.chunkQueue.shift();
            this.writeBlock(JI, pI)
          }
          II || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(II, JI) {
        if ("key" !== JI.type) return;
        if (!II.info.decoderConfig.colorSpace || !II.info.decoderConfig.colorSpace.matrix) return;
        const iI = new LI.c(JI.data);
        iI.skipBits(2);
        const pI = iI.readBits(1),
          rI = (iI.readBits(1) << 1) + pI;
        3 === rI && iI.skipBits(1);
        if (iI.readBits(1)) return;
        if (0 !== iI.readBits(1)) return;
        iI.skipBits(2);
        if (4817730 !== iI.readBits(24)) return;
        rI >= 2 && iI.skipBits(1);
        const mI = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [II.info.decoderConfig.colorSpace.matrix];
        (0, gI.Rd)(JI.data, iI.pos, iI.pos + 3, mI)
      }
      createInternalChunk(II, JI, iI, pI) {
        return {
          data: II,
          type: pI,
          timestamp: JI,
          duration: iI,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(II, JI) {
        this.segment || this.createSegment();
        const iI = Math.round(1e3 * JI.timestamp),
          pI = this.trackDatas.every((iI => {
            if (II === iI) return "key" === JI.type;
            const pI = iI.chunkQueue[0];
            return pI ? "key" === pI.type : iI.closed
          }));
        let rI = !1;
        if (this.currentCluster) {
          (0, gI.O)(null !== this.currentClusterStartMsTimestamp), (0, gI.O)(null !== this.currentClusterMaxMsTimestamp);
          const II = iI - this.currentClusterStartMsTimestamp;
          rI = pI && iI > this.currentClusterMaxMsTimestamp && II >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || II > 32767
        } else rI = !0;
        rI && this.createNewCluster(iI);
        const mI = iI - this.currentClusterStartMsTimestamp;
        if (mI < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const II = this.format instanceof Ti ? "WebM" : "Matroska";
            EI.c._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${II}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const wI = new Uint8Array(4),
          MI = new DataView(wI.buffer);
        MI.setUint8(0, 128 | II.track.id), MI.setInt16(1, mI, !1);
        const uI = Math.round(1e3 * JI.duration);
        if (!!JI.additions || "subtitle" === II.type) {
          const pI = {
            id: Zi.BlockGroup,
            data: [{
              id: Zi.Block,
              data: [wI, JI.data]
            }, "delta" === JI.type ? {
              id: Zi.ReferenceBlock,
              data: new Hi(II.lastWrittenMsTimestamp - iI)
            } : null, JI.additions ? {
              id: Zi.BlockAdditions,
              data: [{
                id: Zi.BlockMore,
                data: [{
                  id: Zi.BlockAddID,
                  data: 1
                }, {
                  id: Zi.BlockAdditional,
                  data: JI.additions
                }]
              }]
            } : null, uI > 0 ? {
              id: Zi.BlockDuration,
              data: uI
            } : null]
          };
          this.ebmlWriter.writeEBML(pI)
        } else {
          MI.setUint8(3, Number("key" === JI.type) << 7);
          const II = {
            id: Zi.SimpleBlock,
            data: [wI, JI.data]
          };
          this.ebmlWriter.writeEBML(II)
        }
        this.startTimestamp = Math.min(this.startTimestamp, iI), this.endTimestamp = Math.max(this.endTimestamp, iI + uI), II.lastWrittenMsTimestamp = iI, this.trackDatasInCurrentCluster.has(II) || this.trackDatasInCurrentCluster.set(II, {
          firstMsTimestamp: iI
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, iI)
      }
      createNewCluster(II) {
        II = Math.max(0, II), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: Zi.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: Zi.Timestamp,
            data: II
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = II, this.currentClusterMaxMsTimestamp = II, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, gI.O)(this.currentCluster), !this.format._options.appendOnly) {
          const II = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            JI = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(II, 5), this.writer.seek(JI)
        }
        if (this.format._options.onCluster) {
          (0, gI.O)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: II,
            start: JI
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(II, JI, this.currentClusterStartMsTimestamp / 1e3)
        }
        const II = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          JI = new Map;
        for (const [pI, {
            firstMsTimestamp: rI
          }] of this.trackDatasInCurrentCluster) JI.has(rI) || JI.set(rI, []), JI.get(rI).push(pI);
        const iI = [...JI.entries()].sort(((II, JI) => II[0] - JI[0]));
        for (const [pI, rI] of iI)(0, gI.O)(this.cues), this.cues.data.push({
          id: Zi.CuePoint,
          data: [{
            id: Zi.CueTime,
            data: Math.max(0, pI)
          }, ...rI.map((JI => ({
            id: Zi.CueTrackPositions,
            data: [{
              id: Zi.CueTrack,
              data: JI.track.id
            }, {
              id: Zi.CueClusterPosition,
              data: II
            }]
          })))]
        })
      }
      async onTrackClose(II) {
        const JI = await this.mutex.acquire(),
          iI = this.trackDatas.find((JI => JI.track === II));
        iI && (iI.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), JI()
      }
      async finalize() {
        const II = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const JI of this.trackDatas) JI.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, gI.O)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const II = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(II, 6);
          const JI = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new Xi(JI), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, gI.O)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        II()
      }
    }
    const Ai = new Uint32Array(256);
    for (let di = 0; di < 256; di++) {
      let II = di << 24;
      for (let JI = 0; JI < 8; JI++) II = 2147483648 & II ? II << 1 ^ 79764919 : II << 1;
      Ai[di] = II >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const Vi = new Uint32Array(256);
    for (let di = 0; di < 256; di++) {
      let II = di << 24;
      for (let JI = 0; JI < 8; JI++) II = 2147483648 & II ? II << 1 ^ 79764919 : II << 1;
      Vi[di] = II >>> 0 & 4294967295
    }
    const bi = II => {
        let JI = 4294967295;
        for (let iI = 0; iI < II.length; iI++) {
          const pI = II[iI];
          JI = (JI << 8 ^ Vi[JI >>> 24 ^ pI]) >>> 0
        }
        return JI
      },
      Wi = new Uint8Array(16);
    {
      const II = (0, gI.Ed)(Wi);
      Wi[0] = 0, II.setUint16(1, 45069, !1), II.setUint16(3, 1, !1), Wi[5] = 193, Wi[6] = 0, Wi[7] = 0, II.setUint16(8, 1, !1), II.setUint16(10, 61440, !1), II.setUint32(12, bi(Wi.subarray(0, 12)), !1)
    }
    var Gi;
    iI(43061);
    ! function(II) {
      II[II.PCM = 1] = "PCM", II[II.IEEE_FLOAT = 3] = "IEEE_FLOAT", II[II.ALAW = 6] = "ALAW", II[II.MULAW = 7] = "MULAW", II[II.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(Gi || (Gi = {}));
    iI(43066), iI(43078), iI(42981);
    class ji {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((II => rI.l.includes(II)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((II => rI.c.includes(II)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((II => rI.i.includes(II)))
      }
      _codecUnsupportedHint(II) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class oi extends ji {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (void 0 !== II.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(II.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== II.minimumFragmentDuration && (!(0, gI.$b)(II.minimumFragmentDuration) || II.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== II.onFtyp && "function" !== typeof II.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== II.onMoov && "function" !== typeof II.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== II.onMdat && "function" !== typeof II.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== II.onMoof && "function" !== typeof II.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== II.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(II.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = II
      }
      getSupportedTrackCounts() {
        const II = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: II
          },
          audio: {
            min: 0,
            max: II
          },
          subtitle: {
            min: 0,
            max: II
          },
          total: {
            min: 0,
            max: II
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
      _createMuxer(II) {
        return new Di(II, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class fi extends oi {
      constructor(II) {
        super(II)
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
        return [...rI.l, ...rI.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...rI.i]
      }
      _codecUnsupportedHint(II) {
        return (new ti).getSupportedCodecs().includes(II) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class si extends oi {
      constructor(II) {
        super(II)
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
        return [...rI.l, ...rI.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...rI.i]
      }
    }
    class ti extends oi {
      constructor(II) {
        super(II)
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
        return [...rI.l, ...rI.c]
      }
      _codecUnsupportedHint(II) {
        return (new fi).getSupportedCodecs().includes(II) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class Si extends ji {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (void 0 !== II.appendOnly && "boolean" !== typeof II.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== II.minimumClusterDuration && (!(0, gI.$b)(II.minimumClusterDuration) || II.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== II.onEbmlHeader && "function" !== typeof II.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== II.onSegmentHeader && "function" !== typeof II.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== II.onCluster && "function" !== typeof II.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = II
      }
      _createMuxer(II) {
        return new Ni(II, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const II = 127;
        return {
          video: {
            min: 0,
            max: II
          },
          audio: {
            min: 0,
            max: II
          },
          subtitle: {
            min: 0,
            max: II
          },
          total: {
            min: 0,
            max: II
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
        return [...rI.l, ...rI.f, ...rI.h.filter((II => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(II))), ...rI.i]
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
    class Ti extends Si {
      constructor(II) {
        super(II)
      }
      getSupportedCodecs() {
        return [...rI.l.filter((II => ["vp8", "vp9", "av1"].includes(II))), ...rI.c.filter((II => ["opus", "vorbis"].includes(II))), ...rI.i]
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
      _codecUnsupportedHint(II) {
        return (new Si).getSupportedCodecs().includes(II) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42981: (II, JI, iI) => {
    iI.d(JI, {
      e: () => qI
    });
    var pI = iI(42986),
      rI = iI(42990),
      mI = iI(42999),
      EI = iI(43078),
      gI = iI(43050),
      wI = iI(43041),
      MI = iI(43031),
      uI = iI(43061),
      xI = iI(43020);
    const kI = ["video", "audio", "subtitle"];
    class eI {
      constructor(II, JI, iI, pI, rI) {
        this.id = II, this.output = JI, this.type = iI, this.source = pI, this.metadata = rI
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
      canBePairedWith(II) {
        if (!(II instanceof eI)) throw new TypeError("other must be an OutputTrack.");
        if (this === II) return !1;
        const JI = (0, pI.Bd)(this.metadata.group),
          iI = (0, pI.Bd)(II.metadata.group);
        for (const pI of JI) {
          if (this.type !== II.type && iI.some((II => pI === II))) return !0;
          if (iI.some((II => pI._pairedGroups.has(II)))) return !0
        }
        return !1
      }
    }
    class PI extends eI {
      constructor(II, JI, iI, pI) {
        super(II, JI, "video", iI, pI)
      }
    }
    class DI extends eI {
      constructor(II, JI, iI, pI) {
        super(II, JI, "audio", iI, pI)
      }
    }
    class LI extends eI {
      constructor(II, JI, iI, pI) {
        super(II, JI, "subtitle", iI, pI)
      }
    }
    class XI {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(II) {
        if (!(II instanceof XI)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === II) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(II), II._pairedGroups.add(this)
      }
    }
    const HI = II => {
      if (!II || "object" !== typeof II) throw new TypeError("metadata must be an object.");
      if (void 0 !== II.languageCode && !(0, pI.Ub)(II.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== II.name && "string" !== typeof II.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== II.disposition && (0, rI.k)(II.disposition), void 0 !== II.maximumPacketCount && (!Number.isInteger(II.maximumPacketCount) || II.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== II.bitrate && (!Number.isFinite(II.bitrate) || II.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== II.averageBitrate && (!Number.isFinite(II.averageBitrate) || II.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== II.group && !(II.group instanceof XI) && (!Array.isArray(II.group) || II.group.some((II => !(II instanceof XI))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class qI extends pI.l {
      get target() {
        const II = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(II);
        const JI = this._getRootTarget();
        if ((0, pI.fc)(JI)) throw new TypeError(II);
        return JI
      }
      constructor(II) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new XI, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new pI.b, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (!(II.format instanceof mI.n)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(II.target instanceof gI.k || II.target instanceof gI.h)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (II.target instanceof gI.k && this._rememberTarget(II.target), void 0 !== II.initTarget && !(II.initTarget instanceof gI.k) && "function" !== typeof II.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== II.onFinalize && "function" !== typeof II.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = II.format, this.Ox = II.target, this._onFinalize = II.onFinalize ?? null, this._initTarget = II.initTarget ?? null, this._initTarget instanceof gI.k && this._rememberTarget(this._initTarget), this._muxer = II.format._createMuxer(this)
      }
      _getTargetValidated(II) {
        (0, pI.O)(this.Ox instanceof gI.h);
        const JI = this.Ox.getTarget(II),
          iI = II => {
            if (!(II instanceof gI.k)) throw new TypeError("getTarget must return a Target.");
            return II
          };
        return (0, pI.fc)(JI) ? JI.then(iI) : iI(JI)
      }
      async _getTarget(II) {
        (0, pI.O)(this.Ox instanceof gI.h);
        const JI = await this._getTargetValidated(II);
        return this._emit("target", {
          target: JI,
          request: II,
          isRoot: II.isRoot
        }), "canceled" === this.state ? await JI._close() : this._rememberTarget(JI), JI
      }
      _rememberTarget(II) {
        this._unfinalizedTargets.add(II), II.on("finalized", (() => this._unfinalizedTargets.delete(II)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, pI.O)(null !== this._initTarget), this._initTarget instanceof gI.k) return this._initTarget;
        const II = await this._initTarget();
        return "canceled" === this.state ? await II._close() : this._rememberTarget(II), II
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Ox instanceof gI.k) return this._emit("target", {
          target: this.Ox,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Ox, this.Ox;
        const II = {
            path: this.Ox.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          JI = this._getTargetValidated(II),
          iI = JI => ("canceled" === this.state ? JI._close() : this._rememberTarget(JI), this._emit("target", {
            target: JI,
            request: II,
            isRoot: !0
          }), this._rootTarget = JI, JI);
        return (0, pI.fc)(JI) ? this._rootTargetPromise = JI.then(iI) : iI(JI)
      }
      _getRootWriter(II) {
        return this._rootWriterPromise ??= (async () => {
          const JI = await this._getRootTarget(),
            iI = new wI.d(JI, "boolean" === typeof II ? II : II(JI));
          return iI.start(), iI
        })()
      }
      addVideoTrack(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(II instanceof EI.k)) throw new TypeError("source must be a VideoSource.");
        if (HI(JI), void 0 !== JI.rotation && ![0, 90, 180, 270].includes(JI.rotation)) throw new TypeError(`Invalid video rotation: ${JI.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== JI.flip && "boolean" !== typeof JI.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== JI.transformationMatrix && (!Array.isArray(JI.transformationMatrix) || 9 !== JI.transformationMatrix.length || !JI.transformationMatrix.every((II => Number.isFinite(II))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== JI.frameRate && (!Number.isFinite(JI.frameRate) || JI.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${JI.frameRate}. Must be a positive number.`);
        if (void 0 !== JI.hasOnlyKeyPackets && "boolean" !== typeof JI.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== JI.canBeTransparent && "boolean" !== typeof JI.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== JI.decoderConfig && (0, xI.Q)({
            decoderConfig: JI.decoderConfig
          }, II._codec), void 0 !== JI.primingPacket) {
          if (!(JI.primingPacket instanceof uI.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === JI.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const iI = {
          ...JI
        };
        return iI.group ??= this.defaultTrackGroup, this._addTrack(new PI(this.tracks.length + 1, this, II, iI))
      }
      addAudioTrack(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(II instanceof EI.d)) throw new TypeError("source must be an AudioSource.");
        if (HI(JI), void 0 !== JI.decoderConfig && (0, xI.N)({
            decoderConfig: JI.decoderConfig
          }, II._codec), void 0 !== JI.primingPacket) {
          if (!(JI.primingPacket instanceof uI.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === JI.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const iI = {
          ...JI
        };
        return iI.group ??= this.defaultTrackGroup, this._addTrack(new DI(this.tracks.length + 1, this, II, iI))
      }
      addSubtitleTrack(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(II instanceof EI.i)) throw new TypeError("source must be a SubtitleSource.");
        HI(JI);
        const iI = {
          ...JI
        };
        return iI.group ??= this.defaultTrackGroup, this._addTrack(new LI(this.tracks.length + 1, this, II, iI))
      }
      setMetadataTags(II) {
        if ((0, rI.j)(II), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = II
      }
      _addTrack(II) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (II.source._connectedTrack) throw new Error("Source is already used for a track.");
        const JI = this.format.getSupportedTrackCounts(),
          iI = this.tracks.reduce(((JI, iI) => JI + (iI.type === II.type ? 1 : 0)), 0),
          pI = JI[II.type].max;
        if (iI === pI) throw new Error(0 === pI ? `${this.format._name} does not support ${II.type} tracks.` : `${this.format._name} does not support more than ${pI} ${II.type} track` + (1 === pI ? "" : "s") + ".");
        const rI = JI.total.max;
        if (this.tracks.length === rI) throw new Error(`${this.format._name} does not support more than ${rI} tracks` + (1 === rI ? "" : "s") + " in total.");
        if (II.isVideoTrack()) {
          const JI = this.format.getSupportedVideoCodecs();
          if (0 === JI.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(II.source._codec));
          if (!JI.includes(II.source._codec)) throw new Error(`Codec '${II.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${JI.map((II=>`'${II}'`)).join(", ")}.` + this.format._codecUnsupportedHint(II.source._codec))
        } else if (II.isAudioTrack()) {
          const JI = this.format.getSupportedAudioCodecs();
          if (0 === JI.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(II.source._codec));
          if (!JI.includes(II.source._codec)) throw new Error(`Codec '${II.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${JI.map((II=>`'${II}'`)).join(", ")}.` + this.format._codecUnsupportedHint(II.source._codec))
        } else if (II.isSubtitleTrack()) {
          const JI = this.format.getSupportedSubtitleCodecs();
          if (0 === JI.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(II.source._codec));
          if (!JI.includes(II.source._codec)) throw new Error(`Codec '${II.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${JI.map((II=>`'${II}'`)).join(", ")}.` + this.format._codecUnsupportedHint(II.source._codec))
        }
        return this.tracks.push(II), II.source._connectedTrack = II, II
      }
      hasEnoughTracks() {
        const II = this.format.getSupportedTrackCounts();
        for (const iI of kI) {
          if (this.tracks.reduce(((II, JI) => II + (JI.type === iI ? 1 : 0)), 0) < II[iI].min) return !1
        }
        const JI = II.total.min;
        return !(this.tracks.length < JI)
      }
      async start() {
        const II = this.format.getSupportedTrackCounts();
        for (const iI of kI) {
          const JI = this.tracks.reduce(((II, JI) => II + (JI.type === iI ? 1 : 0)), 0),
            pI = II[iI].min;
          if (JI < pI) throw new Error(pI === II[iI].max ? `${this.format._name} requires exactly ${pI} ${iI} track${1===pI?"":"s"}.` : `${this.format._name} requires at least ${pI} ${iI} track${1===pI?"":"s"}.`)
        }
        const JI = II.total.min;
        if (this.tracks.length < JI) throw new Error(JI === II.total.max ? `${this.format._name} requires exactly ${JI} track` + (1 === JI ? "" : "s") + "." : `${this.format._name} requires at least ${JI} track` + (1 === JI ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (MI.c._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const II = this._mutex.acquire();
          try {
            await this._muxer.start();
            const II = this.tracks.map((II => II.source._start()));
            await Promise.all(II)
          } finally {
            (await II)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const II = await this._mutex.acquire();
          try {
            const II = this.tracks.map((II => II.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(II), await Promise.all([...this._unfinalizedTargets].map((II => II._close()))), this._unfinalizedTargets.clear()
          } finally {
            II()
          }
        })() : void("finalized" === this.state && MI.c._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (MI.c._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const II = await this._mutex.acquire();
          try {
            const II = this.tracks.map((II => II.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(II), await this._muxer.finalize(), this._rootWriterPromise) {
              const II = await this._rootWriterPromise;
              II.finalized || (await II.flush(), await II.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (JI) {
            throw this.state = "canceled", JI
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((II => II._close().catch((() => {}))))), this._unfinalizedTargets.clear(), II()
          }
        })()
      }
    }
  },
  43061: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      h: () => rI
    });
    var pI = iI(42986);
    const rI = new Uint8Array(0);
    class mI {
      constructor(II, JI, iI, pI) {
        let mI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          EI = arguments.length > 5 ? arguments[5] : void 0,
          gI = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = II, this.type = JI, this.timestamp = iI, this.duration = pI, this.sequenceNumber = mI, II === rI && void 0 === EI) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === EI && (EI = II.byteLength), !(II instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== JI && "delta" !== JI) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(iI)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(pI) || pI < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(mI)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(EI) || EI < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== gI && ("object" !== typeof gI || !gI)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== gI?.alpha && !(gI.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== gI?.alphaByteLength && (!Number.isInteger(gI.alphaByteLength) || gI.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = EI, this.sideData = gI ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === rI
      }
      get microsecondTimestamp() {
        return Math.trunc(pI.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(pI.w * this.duration)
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
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: II,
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
      static fromEncodedChunk(II, JI) {
        if (!(II instanceof EncodedVideoChunk || II instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const iI = new Uint8Array(II.byteLength);
        return II.copyTo(iI), new mI(iI, II.type, II.timestamp / 1e6, (II.duration ?? 0) / 1e6, void 0, void 0, JI)
      }
      clone(II) {
        if (void 0 !== II && ("object" !== typeof II || null === II)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== II?.data && !(II.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== II?.type && "key" !== II.type && "delta" !== II.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== II?.timestamp && !Number.isFinite(II.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== II?.duration && !Number.isFinite(II.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== II?.sequenceNumber && !Number.isFinite(II.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== II?.sideData && ("object" !== typeof II.sideData || null === II.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new mI(II?.data ?? this.data, II?.type ?? this.type, II?.timestamp ?? this.timestamp, II?.duration ?? this.duration, II?.sequenceNumber ?? this.sequenceNumber, this.byteLength, II?.sideData ?? this.sideData)
      }
    }
  },
  43069: (II, JI, iI) => {
    iI.d(JI, {
      e: () => bI,
      f: () => eI,
      h: () => SI,
      i: () => sI,
      j: () => ZI
    });
    var pI = iI(42986),
      rI = iI(43031),
      mI = function(II, JI, iI) {
        if (null !== JI && void 0 !== JI) {
          if ("object" !== typeof JI && "function" !== typeof JI) throw new TypeError("Object expected.");
          var pI, rI;
          if (iI) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            pI = JI[Symbol.asyncDispose]
          }
          if (void 0 === pI) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            pI = JI[Symbol.dispose], iI && (rI = pI)
          }
          if ("function" !== typeof pI) throw new TypeError("Object not disposable.");
          rI && (pI = function() {
            try {
              rI.call(this)
            } catch (II) {
              return Promise.reject(II)
            }
          }), II.stack.push({
            value: JI,
            dispose: pI,
            async: iI
          })
        } else iI && II.stack.push({
          async: !0
        });
        return JI
      },
      EI = function(II) {
        return function(JI) {
          function iI(iI) {
            JI.error = JI.hasError ? new II(iI, JI.error, "An error was suppressed during disposal.") : iI, JI.hasError = !0
          }
          var pI, rI = 0;
          return function II() {
            for (; pI = JI.stack.pop();) try {
              if (!pI.async && 1 === rI) return rI = 0, JI.stack.push(pI), Promise.resolve().then(II);
              if (pI.dispose) {
                var mI = pI.dispose.call(pI.value);
                if (pI.async) return rI |= 2, Promise.resolve(mI).then(II, (function(JI) {
                  return iI(JI), II()
                }))
              } else rI |= 1
            } catch (EI) {
              iI(EI)
            }
            if (1 === rI) return JI.hasError ? Promise.reject(JI.error) : Promise.resolve();
            if (JI.hasError) throw JI.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(II, JI, iI) {
        var pI = new Error(iI);
        return pI.name = "SuppressedError", pI.error = II, pI.suppressed = JI, pI
      });
    (0, pI.Jc)();
    let gI = -1 / 0,
      wI = -1 / 0,
      MI = null;
    "undefined" !== typeof FinalizationRegistry && (MI = new FinalizationRegistry((II => {
      const JI = performance.now();
      "video" === II.type ? (JI - gI >= 1e3 && (rI.c._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), gI = JI), "undefined" !== typeof VideoFrame && II.data instanceof VideoFrame && II.data.close()) : (JI - wI >= 1e3 && (rI.c._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), wI = JI), "undefined" !== typeof AudioData && II.data instanceof AudioData && II.data.close())
    })));
    class uI {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const xI = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      kI = new Set(xI);
    class eI {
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
        return Math.trunc(pI.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(pI.w * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(II, JI) {
        if (this._closed = !1, II instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && II instanceof SharedArrayBuffer || ArrayBuffer.isView(II)) {
          if (!JI || "object" !== typeof JI) throw new TypeError("init must be an object.");
          if (void 0 === JI.format || !kI.has(JI.format)) throw new TypeError("init.format must be one of: " + xI.join(", "));
          if (!Number.isInteger(JI.codedWidth) || JI.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(JI.codedHeight) || JI.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== JI.rotation && ![0, 90, 180, 270].includes(JI.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== JI.flip && "boolean" !== typeof JI.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(JI.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== JI.duration && (!Number.isFinite(JI.duration) || JI.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== JI.layout) {
            if (!Array.isArray(JI.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const II of JI.layout) {
              if (!II || "object" !== typeof II || Array.isArray(II)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(II.offset) || II.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(II.stride) || II.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== JI.visibleRect && (0, pI.Md)(JI.visibleRect, "init.visibleRect"), void 0 !== JI.displayWidth && (!Number.isInteger(JI.displayWidth) || JI.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== JI.displayHeight && (!Number.isInteger(JI.displayHeight) || JI.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== JI.displayWidth !== (void 0 !== JI.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = JI.format, this.rotation = JI.rotation ?? 0, this.flip = JI.flip ?? !1, this.timestamp = JI.timestamp, this.duration = JI.duration ?? 0;
          const iI = JI.layout ?? yI(JI.format, JI.codedWidth, JI.codedHeight);
          let rI = JI.colorSpace ?? null;
          null === rI && (rI = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: JI.visibleRect?.left ?? 0,
            top: JI.visibleRect?.top ?? 0,
            width: JI.visibleRect?.width ?? JI.codedWidth,
            height: JI.visibleRect?.height ?? JI.codedHeight
          }, void 0 !== JI.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? JI.displayWidth : JI.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? JI.displayHeight : JI.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = JI._doNotCopy ? (0, pI.Gd)(II) : (0, pI.Gd)(II).slice(), this._layout = iI, this.colorSpace = new HI(rI)
        } else if ("undefined" !== typeof VideoFrame && II instanceof VideoFrame) {
          if (void 0 !== JI?.rotation && ![0, 90, 180, 270].includes(JI.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== JI?.flip && "boolean" !== typeof JI.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== JI?.timestamp && !Number.isFinite(JI?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== JI?.duration && (!Number.isFinite(JI.duration) || JI.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== JI?.visibleRect && (0, pI.Md)(JI.visibleRect, "init.visibleRect"), this._data = II, this._layout = null, this.format = II.format, this.visibleRect = {
            left: II.visibleRect?.x ?? 0,
            top: II.visibleRect?.y ?? 0,
            width: II.visibleRect?.width ?? II.codedWidth,
            height: II.visibleRect?.height ?? II.codedHeight
          }, this.rotation = JI?.rotation ?? 0, this.flip = JI?.flip ?? !1, this.squarePixelWidth = II.displayWidth, this.squarePixelHeight = II.displayHeight, this.timestamp = JI?.timestamp ?? II.timestamp / 1e6, this.duration = JI?.duration ?? (II.duration ?? 0) / 1e6, this.colorSpace = new HI(II.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && II instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && II instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && II instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && II instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && II instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && II instanceof OffscreenCanvas) {
          if (!JI || "object" !== typeof JI) throw new TypeError("init must be an object.");
          if (void 0 !== JI.rotation && ![0, 90, 180, 270].includes(JI.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== JI.flip && "boolean" !== typeof JI.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(JI.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== JI.duration && (!Number.isFinite(JI.duration) || JI.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== JI.visibleRect && (0, pI.Md)(JI.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new eI(new VideoFrame(II, {
            timestamp: Math.trunc(JI.timestamp * pI.w),
            duration: Math.trunc((JI.duration ?? 0) * pI.w) || void 0,
            visibleRect: JI.visibleRect && {
              x: JI.visibleRect.left,
              y: JI.visibleRect.top,
              width: JI.visibleRect.width,
              height: JI.visibleRect.height
            }
          }), JI);
          let iI = 0,
            rI = 0;
          if ("naturalWidth" in II ? (iI = II.naturalWidth, rI = II.naturalHeight) : "videoWidth" in II ? (iI = II.videoWidth, rI = II.videoHeight) : "width" in II && (iI = Number(II.width), rI = Number(II.height)), !iI || !rI) throw new TypeError("Could not determine dimensions.");
          const mI = JI.visibleRect ?? {
              left: 0,
              top: 0,
              width: iI,
              height: rI
            },
            EI = new OffscreenCanvas(mI.width, mI.height),
            gI = EI.getContext("2d", {
              alpha: (0, pI.Tb)(),
              willReadFrequently: !0
            });
          if (!gI) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          gI.drawImage(II, -mI.left, -mI.top), this._data = EI, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: mI.width,
            height: mI.height
          }, this.squarePixelWidth = mI.width, this.squarePixelHeight = mI.height, this.rotation = JI.rotation ?? 0, this.flip = JI.flip ?? !1, this.timestamp = JI.timestamp, this.duration = JI.duration ?? 0, this.colorSpace = new HI({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(II instanceof uI)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!JI || "object" !== typeof JI) throw new TypeError("init must be an object.");
          if (void 0 !== JI.rotation && ![0, 90, 180, 270].includes(JI.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== JI.flip && "boolean" !== typeof JI.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(JI.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== JI.duration && (!Number.isFinite(JI.duration) || JI.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = II, II._referenceCount++, this.format = II.getFormat(), null !== this.format && !xI.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: II.getCodedWidth(),
              height: II.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = II.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = II.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = JI.rotation ?? 0, this.flip = JI.flip ?? !1, this.timestamp = JI.timestamp, this.duration = JI.duration ?? 0, this.colorSpace = II.getColorSpace()
        }
        this.encodeOptions = JI?.encodeOptions ?? {}, this.pixelAspectRatio = (0, pI.qd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), MI?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, pI.O)(null !== this._data), this._data instanceof uI ? new eI(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : qI(this._data) ? new eI(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, pI.O)(this._layout), new eI(this._data, {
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
        })) : new eI(this._data, {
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
        this._closed || (MI?.unregister(this), this._data instanceof uI ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : qI(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (KI(II), this._closed) throw new Error("VideoSample is closed.");
        if (null == (II.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (qI(this._data)) return this._data.allocationSize(II);
        return nI(this, II).allocationSize
      }
      async copyTo(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, pI.Pb)(II)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (KI(JI), this._closed) throw new Error("VideoSample is closed.");
        if (null == (JI.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, pI.O)(null !== this._data), qI(this._data)) return this._data.copyTo(II, JI);
        if (JI.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(JI.format)) {
          if (!(this._data instanceof uI)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const iI = this.toVideoFrame(),
              pI = await iI.copyTo(II, JI);
            return iI.close(), pI
          } {
            const iI = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const pI = mI(iI, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, JI.colorSpace ?? "srgb"), !1);
              if (!(pI instanceof eI)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(pI.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${pI.format}' instead.`);
              return await pI.copyTo(II, JI)
            } catch (kI) {
              iI.error = kI, iI.hasError = !0
            } finally {
              EI(iI)
            }
          }
        }
        const iI = nI(this, JI);
        (0, pI.O)(this.format);
        const rI = (0, pI.Gd)(II);
        if (rI.byteLength < iI.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${iI.allocationSize}, Available: ${rI.byteLength}`);
        const gI = cI(this.format);
        let wI;
        if (this._data instanceof uI) {
          let II = this._data.getDataPlanes();
          if ((0, pI.fc)(II) && (II = await II), !Array.isArray(II) || II.some((II => !(II.data instanceof Uint8Array) || !Number.isInteger(II.stride) || II.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          wI = II
        } else if (this._data instanceof Uint8Array)(0, pI.O)(this._layout), (0, pI.O)(this._layout.length === gI.length), wI = this._layout.map(((II, JI) => {
          const iI = Math.ceil(this.codedHeight / gI[JI].heightDivisor);
          return {
            data: this._data.subarray(II.offset, II.offset + II.stride * iI),
            stride: II.stride
          }
        }));
        else {
          const II = this._data.getContext("2d");
          (0, pI.O)(II);
          const JI = II.getImageData(0, 0, this.codedWidth, this.codedHeight);
          wI = [{
            data: (0, pI.Gd)(JI.data),
            stride: 4 * this.codedWidth
          }]
        }
        const MI = [],
          xI = gI.length;
        for (let pI = 0; pI < xI; pI++) {
          const II = iI.computedLayouts[pI],
            JI = wI[pI].stride,
            mI = wI[pI].data;
          let EI = II.sourceTop * JI;
          EI += II.sourceLeftBytes;
          let gI = II.destinationOffset;
          const uI = II.sourceWidthBytes,
            xI = {
              offset: gI,
              stride: II.destinationStride
            };
          for (let iI = 0; iI < II.sourceHeight; iI++) {
            if (EI + uI > mI.byteLength) throw new Error("Source buffer OOB read.");
            if (gI + uI > rI.byteLength) throw new Error("Destination buffer OOB write.");
            const iI = mI.subarray(EI, EI + uI);
            rI.set(iI, gI), EI += JI, gI += II.destinationStride
          }
          MI.push(xI)
        }
        if (void 0 !== JI.format) {
          const II = this.format.startsWith("RGB") !== JI.format.startsWith("RGB"),
            pI = this.format.includes("X") && JI.format.includes("A");
          if (II || pI)
            for (let JI = 0; JI < iI.allocationSize; JI += 4) {
              if (II) {
                const II = rI[JI],
                  iI = rI[JI + 2];
                rI[JI] = iI, rI[JI + 2] = II
              }
              pI && (rI[JI + 3] = 255)
            }
        }
        return MI
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, pI.O)(null !== this._data), this._data instanceof uI) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const II = this._data.getDataPlanes();
          if ((0, pI.fc)(II)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const JI = II.reduce(((II, JI) => II + JI.data.byteLength), 0),
            iI = new Uint8Array(JI);
          let rI = 0;
          const mI = [];
          for (const pI of II) iI.set(pI.data, rI), mI.push(rI), rI += pI.data.byteLength;
          return new VideoFrame(iI, {
            format: this.format,
            layout: II.map(((II, JI) => ({
              offset: mI[JI],
              stride: II.stride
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
        return qI(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, pI.O)(this._layout), new VideoFrame(this._data, {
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
      draw(II, JI, iI, pI, rI, mI, EI, gI, wI) {
        let MI = 0,
          uI = 0,
          xI = this.displayWidth,
          kI = this.displayHeight,
          eI = 0,
          PI = 0,
          DI = this.displayWidth,
          LI = this.displayHeight;
        if (void 0 !== mI ? (MI = JI, uI = iI, xI = pI, kI = rI, eI = mI, PI = EI, void 0 !== gI ? (DI = gI, LI = wI) : (DI = xI, LI = kI)) : (eI = JI, PI = iI, void 0 !== pI && (DI = pI, LI = rI)), !("undefined" !== typeof CanvasRenderingContext2D && II instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && II instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(MI)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(uI)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(xI) || xI < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(kI) || kI < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(eI)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(PI)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(DI) || DI < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(LI) || LI < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: MI,
          sy: uI,
          sWidth: xI,
          sHeight: kI
        } = this._unmapSourceRegion(MI, uI, xI, kI, this.rotation, this.flip));
        const XI = this.toCanvasImageSource();
        II.save();
        const HI = eI + DI / 2,
          qI = PI + LI / 2;
        II.translate(HI, qI), this.flip && II.scale(-1, 1), II.rotate(this.rotation * Math.PI / 180);
        const hI = this.rotation % 180 === 0 ? 1 : DI / LI;
        II.scale(1 / hI, hI), II.drawImage(XI, MI, uI, xI, kI, -DI / 2, -LI / 2, DI, LI), II.restore()
      }
      drawWithFit(II, JI) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && II instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && II instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!JI || "object" !== typeof JI) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(JI.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== JI.rotation && ![0, 90, 180, 270].includes(JI.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== JI.flip && "boolean" !== typeof JI.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== JI.crop && ZI(JI.crop, "options.");
        const iI = II.canvas.width,
          pI = II.canvas.height,
          rI = JI.rotation ?? this.rotation,
          mI = JI.flip ?? this.flip,
          [EI, gI] = rI % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let wI, MI, uI, xI, kI = JI.crop;
        kI && (kI = hI(kI, EI, gI));
        const {
          sx: eI,
          sy: PI,
          sWidth: DI,
          sHeight: LI
        } = this._unmapSourceRegion(JI.crop?.left ?? 0, JI.crop?.top ?? 0, JI.crop?.width ?? EI, JI.crop?.height ?? gI, rI, mI);
        if ("fill" === JI.fit) wI = 0, MI = 0, uI = iI, xI = pI;
        else {
          const [II, rI] = JI.crop ? [JI.crop.width, JI.crop.height] : [EI, gI], mI = "contain" === JI.fit ? Math.min(iI / II, pI / rI) : Math.max(iI / II, pI / rI);
          uI = II * mI, xI = rI * mI, wI = (iI - uI) / 2, MI = (pI - xI) / 2
        }
        II.save();
        const XI = rI % 180 === 0 ? 1 : uI / xI;
        II.translate(iI / 2, pI / 2), mI && II.scale(-1, 1), II.rotate(rI * Math.PI / 180), II.scale(1 / XI, XI), II.translate(-iI / 2, -pI / 2), II.drawImage(this.toCanvasImageSource(), eI, PI, DI, LI, wI, MI, uI, xI), II.restore()
      }
      _unmapSourceRegion(II, JI, iI, pI, rI, mI) {
        if (mI) {
          II = (rI % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - II - iI
        }
        return 90 === rI ? [II, JI, iI, pI] = [JI, this.squarePixelHeight - II - iI, pI, iI] : 180 === rI ? [II, JI] = [this.squarePixelWidth - II - iI, this.squarePixelHeight - JI - pI] : 270 === rI && ([II, JI, iI, pI] = [this.squarePixelWidth - JI - pI, II, pI, iI]), {
          sx: II,
          sy: JI,
          sWidth: iI,
          sHeight: pI
        }
      }
      _drawWithFitAndMipmapping(II, JI, iI) {
        const pI = II.width,
          rI = II.height,
          [mI, EI] = iI.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          gI = iI.crop ? iI.crop.width : mI,
          wI = iI.crop ? iI.crop.height : EI;
        let MI = 0;
        2 * pI < gI && 2 * rI < wI && (MI = Math.floor(Math.log2(Math.min(gI / pI, wI / rI))));
        const uI = pI * 2 ** MI,
          xI = rI * 2 ** MI,
          {
            canvas: kI,
            context: eI,
            isNew: PI
          } = MI > 0 ? XI(uI, xI) : {
            canvas: II,
            context: JI,
            isNew: iI.targetIsFresh
          };
        eI.imageSmoothingQuality = "high", iI.fillBlack ? (eI.fillStyle = "black", eI.fillRect(0, 0, uI, xI)) : PI || eI.clearRect(0, 0, uI, xI), this.drawWithFit(eI, {
          fit: iI.fit,
          rotation: iI.rotation,
          flip: iI.flip,
          crop: iI.crop
        }), eI.globalCompositeOperation = "copy";
        for (let DI = MI; DI > 1; DI--) {
          const II = pI * 2 ** DI,
            JI = rI * 2 ** DI;
          eI.drawImage(kI, 0, 0, II, JI, 0, 0, II / 2, JI / 2)
        }
        eI.globalCompositeOperation = "source-over", MI > 0 && (JI.imageSmoothingQuality = "high", JI.globalCompositeOperation = "copy", JI.drawImage(kI, 0, 0, 2 * pI, 2 * rI, 0, 0, pI, rI), JI.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, pI.O)(null !== this._data), this._data instanceof uI || this._data instanceof Uint8Array) {
          const II = this.toVideoFrame();
          return queueMicrotask((() => II.close())), II
        }
        return this._data
      }
      async transform(II) {
        if (!II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (void 0 !== II.width && (!Number.isInteger(II.width) || II.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== II.height && (!Number.isInteger(II.height) || II.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== II.roundDimensionsTo && (!Number.isInteger(II.roundDimensionsTo) || II.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== II.fit && !["fill", "contain", "cover"].includes(II.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== II.width && void 0 !== II.height && void 0 === II.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== II.rotate && ![0, 90, 180, 270].includes(II.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== II.flip && "boolean" !== typeof II.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== II.crop && ZI(II.crop, "options."), void 0 !== II.alpha && !["keep", "discard"].includes(II.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: JI,
          flip: iI
        } = (0, pI.rb)(this.rotation, this.flip, II.rotate ?? 0, II.flip ?? !1), [rI, mI] = JI % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let EI = II.crop;
        EI && (EI = hI(EI, rI, mI));
        const gI = EI ? EI.width : rI,
          wI = EI ? EI.height : mI,
          MI = gI / wI;
        let uI, xI;
        void 0 !== II.width && void 0 === II.height ? (uI = II.width, xI = uI / MI) : void 0 === II.width && void 0 !== II.height ? (xI = II.height, uI = xI * MI) : void 0 !== II.width && void 0 !== II.height ? (uI = II.width, xI = II.height) : (uI = gI, xI = wI), uI = (0, pI.fd)(uI, II.roundDimensionsTo ?? 1), xI = (0, pI.fd)(xI, II.roundDimensionsTo ?? 1);
        const kI = {
          width: uI,
          height: xI,
          fit: II.fit ?? "fill",
          rotation: JI,
          flip: iI,
          crop: EI ?? {
            left: 0,
            top: 0,
            width: rI,
            height: mI
          },
          alpha: II.alpha ?? "keep"
        };
        for (const eI of PI) {
          let II = eI(this, kI);
          if ((0, pI.fc)(II) && (II = await II), null !== II) return II
        }
        const {
          canvas: DI,
          context: LI,
          isNew: HI
        } = XI(kI.width, kI.height);
        return this._drawWithFitAndMipmapping(DI, LI, {
          fit: kI.fit,
          rotation: kI.rotation,
          flip: kI.flip,
          crop: kI.crop,
          targetIsFresh: HI,
          fillBlack: "discard" === kI.alpha
        }), new eI(DI, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(II) {
        if (![0, 90, 180, 270].includes(II)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = II
      }
      setFlip(II) {
        if ("boolean" !== typeof II) throw new TypeError("newFlip must be a boolean.");
        this.flip = II
      }
      setTimestamp(II) {
        if (!Number.isFinite(II)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = II
      }
      setDuration(II) {
        if (!Number.isFinite(II) || II < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = II
      }
      setEncodeOptions(II) {
        if (!II || "object" !== typeof II) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = II
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const PI = [],
      DI = [];
    let LI = 0;
    const XI = (II, JI) => {
      for (const pI of DI)
        if (pI.canvas.width === II && pI.canvas.height === JI) return pI.age = LI++, {
          canvas: pI.canvas,
          context: pI.context,
          isNew: !1
        };
      let iI;
      if ("undefined" !== typeof OffscreenCanvas) iI = new OffscreenCanvas(II, JI);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        iI = document.createElement("canvas"), iI.width = II, iI.height = JI
      }
      const rI = iI.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!rI) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return DI.length >= 3 && DI.splice((0, pI.K)(DI, (II => II.age)), 1), DI.push({
        canvas: iI,
        context: rI,
        age: LI++
      }), {
        canvas: iI,
        context: rI,
        isNew: !0
      }
    };
    class HI {
      constructor(II) {
        if (void 0 !== II) {
          if (!II || "object" !== typeof II) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const JI = Object.keys(pI.f);
          if (null != II.primaries && !JI.includes(II.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${JI.join(", ")}.`);
          const iI = Object.keys(pI.z);
          if (null != II.transfer && !iI.includes(II.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${iI.join(", ")}.`);
          const rI = Object.keys(pI.o);
          if (null != II.matrix && !rI.includes(II.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${rI.join(", ")}.`);
          if (null != II.fullRange && "boolean" !== typeof II.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = II?.primaries ?? null, this.transfer = II?.transfer ?? null, this.matrix = II?.matrix ?? null, this.fullRange = II?.fullRange ?? null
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
    const qI = II => "undefined" !== typeof VideoFrame && II instanceof VideoFrame,
      hI = (II, JI, iI) => {
        const rI = Math.min(II.left, JI),
          mI = Math.min(II.top, iI),
          EI = Math.min(II.width, JI - rI),
          gI = Math.min(II.height, iI - mI);
        return (0, pI.O)(EI >= 0), (0, pI.O)(gI >= 0), {
          left: rI,
          top: mI,
          width: EI,
          height: gI
        }
      },
      ZI = (II, JI) => {
        if (!II || "object" !== typeof II) throw new TypeError(JI + "crop, when provided, must be an object.");
        if (!Number.isInteger(II.left) || II.left < 0) throw new TypeError(JI + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(II.top) || II.top < 0) throw new TypeError(JI + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(II.width) || II.width < 0) throw new TypeError(JI + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(II.height) || II.height < 0) throw new TypeError(JI + "crop.height must be a non-negative integer.")
      },
      KI = II => {
        if (!II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (void 0 !== II.colorSpace && !["display-p3", "srgb"].includes(II.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== II.format && "string" !== typeof II.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== II.layout) {
          if (!Array.isArray(II.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const JI of II.layout) {
            if (!JI || "object" !== typeof JI) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(JI.offset) || JI.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(JI.stride) || JI.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== II.rect) {
          if (!II.rect || "object" !== typeof II.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== II.rect.x && (!Number.isInteger(II.rect.x) || II.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== II.rect.y && (!Number.isInteger(II.rect.y) || II.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== II.rect.width && (!Number.isInteger(II.rect.width) || II.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== II.rect.height && (!Number.isInteger(II.rect.height) || II.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      yI = (II, JI, iI) => {
        const pI = cI(II),
          rI = [];
        let mI = 0;
        for (const EI of pI) {
          const II = Math.ceil(JI / EI.widthDivisor),
            pI = Math.ceil(iI / EI.heightDivisor),
            gI = II * EI.sampleBytes,
            wI = gI * pI;
          rI.push({
            offset: mI,
            stride: gI
          }), mI += wI
        }
        return rI
      },
      cI = II => {
        const JI = (II, JI, iI, pI, rI) => {
          const mI = [{
            sampleBytes: II,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: JI,
            widthDivisor: iI,
            heightDivisor: pI
          }, {
            sampleBytes: JI,
            widthDivisor: iI,
            heightDivisor: pI
          }];
          return rI && mI.push({
            sampleBytes: II,
            widthDivisor: 1,
            heightDivisor: 1
          }), mI
        };
        switch (II) {
          case "I420":
            return JI(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return JI(2, 2, 2, 2, !1);
          case "I420A":
            return JI(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return JI(2, 2, 2, 2, !0);
          case "I422":
            return JI(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return JI(2, 2, 2, 1, !1);
          case "I422A":
            return JI(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return JI(2, 2, 2, 1, !0);
          case "I444":
            return JI(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return JI(2, 2, 1, 1, !1);
          case "I444A":
            return JI(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return JI(2, 2, 1, 1, !0);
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
            (0, pI.N)(II), (0, pI.O)(!1)
        }
      },
      nI = (II, JI) => {
        const iI = {
            left: 0,
            top: 0,
            width: II.codedWidth,
            height: II.codedHeight
          },
          pI = JI.rect,
          rI = CI(iI, pI, II.codedWidth, II.codedHeight, II.format),
          mI = JI.layout;
        let EI;
        if (JI.format && JI.format !== II.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(JI.format)) throw new Error("NotSupportedError: Invalid destination format.");
          EI = JI.format
        } else EI = II.format;
        return NI(rI, EI, mI)
      },
      CI = (II, JI, iI, pI, rI) => {
        const mI = {
          ...II
        };
        if (void 0 !== JI) {
          if (0 === JI.width || 0 === JI.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((JI.x || 0) + (JI.width || 0) > iI) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((JI.y || 0) + (JI.height || 0) > pI) throw new TypeError("visibleRect exceeds codedHeight.");
          mI.x = JI.x || 0, mI.y = JI.y || 0, mI.width = JI.width || 0, mI.height = JI.height || 0
        }
        if (!FI(rI, mI)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return mI
      },
      FI = (II, JI) => {
        if (null === II) return !0;
        const iI = cI(II);
        for (let pI = 0; pI < iI.length; pI++) {
          const II = iI[pI],
            rI = II.widthDivisor,
            mI = II.heightDivisor;
          if ((JI.x || 0) % rI !== 0) return !1;
          if ((JI.y || 0) % mI !== 0) return !1
        }
        return !0
      },
      NI = (II, JI, iI) => {
        const pI = cI(JI),
          rI = pI.length;
        if (void 0 !== iI && iI.length !== rI) throw new TypeError(`Layout must have ${rI} planes.`);
        let mI = 0;
        const EI = [],
          gI = [];
        for (let wI = 0; wI < rI; wI++) {
          const JI = pI[wI],
            rI = JI.sampleBytes,
            MI = JI.widthDivisor,
            uI = JI.heightDivisor,
            xI = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (xI.sourceTop = Math.ceil(Math.trunc(II.y || 0) / uI), xI.sourceHeight = Math.ceil(Math.trunc(II.height || 0) / uI), xI.sourceLeftBytes = Math.floor(Math.trunc(II.x || 0) / MI) * rI, xI.sourceWidthBytes = Math.floor(Math.trunc(II.width || 0) / MI) * rI, void 0 !== iI) {
            const II = iI[wI];
            if (II.stride < xI.sourceWidthBytes) throw new TypeError(`Stride for plane ${wI} is too small.`);
            xI.destinationOffset = II.offset, xI.destinationStride = II.stride
          } else xI.destinationOffset = mI, xI.destinationStride = xI.sourceWidthBytes;
          const kI = xI.destinationStride * xI.sourceHeight + xI.destinationOffset;
          if (kI > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          gI.push(kI), mI = Math.max(mI, kI);
          for (let II = 0; II < wI; II++) {
            const JI = EI[II];
            if (!(gI[wI] <= JI.destinationOffset || gI[II] <= xI.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          EI.push(xI)
        }
        return {
          allocationSize: mI,
          computedLayouts: EI
        }
      },
      AI = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class VI {
      constructor() {
        this._referenceCount = 0
      }
    }
    class bI {
      get microsecondTimestamp() {
        return Math.trunc(pI.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(pI.w * this.duration)
      }
      constructor(II) {
        if (this._closed = !1, fI(II)) {
          if (null === II.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = II, this.format = II.format, this.sampleRate = II.sampleRate, this.numberOfFrames = II.numberOfFrames, this.numberOfChannels = II.numberOfChannels, this.timestamp = II.timestamp / 1e6, this.duration = II.numberOfFrames / II.sampleRate
        } else if (II instanceof VI) {
          if (this._data = II, II._referenceCount++, this.format = II.getFormat(), !AI.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = II.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = II.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = II.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = II.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!II || "object" !== typeof II) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!AI.has(II.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(II.sampleRate) || II.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(II.numberOfChannels) || 0 === II.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(II?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const JI = II.data.byteLength / (WI(II.format) * II.numberOfChannels);
          if (!Number.isInteger(JI)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let iI;
          if (this.format = II.format, this.sampleRate = II.sampleRate, this.numberOfFrames = JI, this.numberOfChannels = II.numberOfChannels, this.timestamp = II.timestamp, this.duration = JI / II.sampleRate, II.data instanceof ArrayBuffer) iI = new Uint8Array(II.data);
          else {
            if (!ArrayBuffer.isView(II.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            iI = new Uint8Array(II.data.buffer, II.data.byteOffset, II.data.byteLength)
          }
          const pI = this.numberOfFrames * this.numberOfChannels * WI(this.format);
          if (iI.byteLength < pI) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = iI
        }
        MI?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(II) {
        if (!II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (!Number.isInteger(II.planeIndex) || II.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== II.format && !AI.has(II.format)) throw new TypeError("Invalid format.");
        if (void 0 !== II.frameOffset && (!Number.isInteger(II.frameOffset) || II.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== II.frameCount && (!Number.isInteger(II.frameCount) || II.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const JI = II.format ?? this.format,
          iI = II.frameOffset ?? 0;
        if (iI >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const pI = void 0 !== II.frameCount ? II.frameCount : this.numberOfFrames - iI;
        if (pI > this.numberOfFrames - iI) throw new RangeError("frameCount out of range");
        const rI = WI(JI),
          mI = GI(JI);
        if (mI && II.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!mI && 0 !== II.planeIndex) throw new RangeError("planeIndex out of range");
        return (mI ? pI : pI * this.numberOfChannels) * rI
      }
      copyTo(II, JI) {
        if (!(0, pI.Pb)(II)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!JI || "object" !== typeof JI) throw new TypeError("options must be an object.");
        if (!Number.isInteger(JI.planeIndex) || JI.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== JI.format && !AI.has(JI.format)) throw new TypeError("Invalid format.");
        if (void 0 !== JI.frameOffset && (!Number.isInteger(JI.frameOffset) || JI.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== JI.frameCount && (!Number.isInteger(JI.frameCount) || JI.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: iI,
          frameCount: rI,
          frameOffset: mI
        } = JI;
        let {
          planeIndex: EI
        } = JI, gI = this.format;
        const wI = iI ?? this.format;
        if (!wI) throw new Error("Destination format not determined");
        const MI = this.numberOfFrames,
          uI = this.numberOfChannels,
          xI = mI ?? 0;
        if (xI >= MI) throw new RangeError("frameOffset out of range");
        const kI = void 0 !== rI ? rI : MI - xI;
        if (kI > MI - xI) throw new RangeError("frameCount out of range");
        const eI = WI(wI),
          PI = GI(wI);
        if (PI && EI >= uI) throw new RangeError("planeIndex out of range");
        if (!PI && 0 !== EI) throw new RangeError("planeIndex out of range");
        const DI = (PI ? kI : kI * uI) * eI;
        if (II.byteLength < DI) throw new RangeError("Destination buffer is too small");
        const LI = (0, pI.Ed)(II),
          XI = oI(wI);
        if (fI(this._data)) {
          if ((0, pI.mc)() && uI > 2 && wI !== gI) return void tI(this._data, LI, gI, wI, uI, EI, xI, kI);
          try {
            return void this._data.copyTo(II, {
              planeIndex: EI,
              frameOffset: xI,
              frameCount: kI,
              format: wI
            })
          } catch (yI) {
            if ("f32-planar" === wI) throw yI;
            gI = "f32-planar"
          }
        }
        const HI = jI(gI),
          qI = WI(gI),
          hI = GI(gI);
        let ZI;
        if (this._data instanceof VI) {
          const II = II => {
            const JI = this._data.getDataPlane(II);
            if (!(JI instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const iI = MI * qI * (hI ? 1 : uI);
            if (JI.byteLength !== iI) throw new TypeError(`Data plane ${II} has invalid size. Expected exactly ${iI} bytes, got ${JI.byteLength} bytes.`);
            return JI
          };
          if (hI)
            if (PI) ZI = II(EI), EI = 0;
            else {
              ZI = new Uint8Array(MI * qI * uI);
              for (let JI = 0; JI < uI; JI++) {
                const iI = II(JI);
                ZI.set(iI, JI * MI * qI)
              }
            }
          else ZI = II(0)
        } else if (this._data instanceof Uint8Array) ZI = this._data;
        else if ((0, pI.O)("f32-planar" === gI), PI) ZI = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: EI
        })), this._data.copyTo(ZI, {
          format: "f32-planar",
          planeIndex: EI
        }), EI = 0;
        else {
          ZI = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * uI);
          for (let II = 0; II < uI; II++) this._data.copyTo(ZI.subarray(II * MI * qI, (II + 1) * MI * qI), {
            format: "f32-planar",
            planeIndex: II
          })
        }
        const KI = (0, pI.Ed)(ZI);
        for (let pI = 0; pI < kI; pI++)
          if (PI) {
            let II;
            II = hI ? (EI * MI + (pI + xI)) * qI : ((pI + xI) * uI + EI) * qI;
            XI(LI, pI * eI, HI(KI, II))
          } else
            for (let II = 0; II < uI; II++) {
              let JI;
              JI = hI ? (II * MI + (pI + xI)) * qI : ((pI + xI) * uI + II) * qI;
              XI(LI, (pI * uI + II) * eI, HI(KI, JI))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof VI) {
          const II = new bI(this._data);
          return II.setTimestamp(this.timestamp), II
        }
        if (fI(this._data)) {
          const II = new bI(this._data.clone());
          return II.setTimestamp(this.timestamp), II
        }
        return new bI({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(II) || II < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(JI) || JI < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (II > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (JI > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (JI < II) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const iI = JI - II,
          pI = WI(this.format);
        let rI;
        if (GI(this.format)) {
          const JI = iI * pI;
          if (rI = new Uint8Array(JI * this.numberOfChannels), iI > 0)
            for (let pI = 0; pI < this.numberOfChannels; pI++) this.copyTo(rI.subarray(pI * JI, (pI + 1) * JI), {
              planeIndex: pI,
              format: this.format,
              frameOffset: II,
              frameCount: iI
            })
        } else rI = new Uint8Array(iI * this.numberOfChannels * pI), iI > 0 && this.copyTo(rI, {
          planeIndex: 0,
          format: this.format,
          frameOffset: II,
          frameCount: iI
        });
        return new bI({
          data: rI,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + II / this.sampleRate
        })
      }
      close() {
        this._closed || (MI?.unregister(this), this._data instanceof VI ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : fI(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof VI ? this._createAudioDataFromData() : fI(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (GI(this.format)) {
          const II = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            JI = new ArrayBuffer(II * this.numberOfChannels);
          for (let iI = 0; iI < this.numberOfChannels; iI++) this.copyTo(new Uint8Array(JI, iI * II, II), {
            planeIndex: iI,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: JI
          })
        } {
          const II = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(II, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: II
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const II = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          JI = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let iI = 0; iI < this.numberOfChannels; iI++) this.copyTo(JI, {
          planeIndex: iI,
          format: "f32-planar"
        }), II.copyToChannel(JI, iI);
        return II
      }
      setTimestamp(II) {
        if (!Number.isFinite(II)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = II
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(II, JI) {
        if (!(II instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const iI = II.numberOfChannels,
          pI = II.sampleRate,
          rI = II.length,
          mI = Math.floor(24e4 / iI);
        let EI = 0,
          gI = rI;
        for (; gI > 0;) {
          const rI = Math.min(mI, gI),
            wI = new Float32Array(iI * rI);
          for (let JI = 0; JI < iI; JI++) II.copyFromChannel(wI.subarray(JI * rI, (JI + 1) * rI), JI, EI);
          yield new bI({
            format: "f32-planar",
            sampleRate: pI,
            numberOfFrames: rI,
            numberOfChannels: iI,
            timestamp: JI + EI / pI,
            data: wI
          }), EI += rI, gI -= rI
        }
      }
      static fromAudioBuffer(II, JI) {
        if (!(II instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const iI = II.numberOfChannels,
          pI = II.sampleRate,
          rI = II.length,
          mI = Math.floor(24e4 / iI);
        let EI = 0,
          gI = rI;
        const wI = [];
        for (; gI > 0;) {
          const rI = Math.min(mI, gI),
            MI = new Float32Array(iI * rI);
          for (let JI = 0; JI < iI; JI++) II.copyFromChannel(MI.subarray(JI * rI, (JI + 1) * rI), JI, EI);
          const uI = new bI({
            format: "f32-planar",
            sampleRate: pI,
            numberOfFrames: rI,
            numberOfChannels: iI,
            timestamp: JI + EI / pI,
            data: MI
          });
          wI.push(uI), EI += rI, gI -= rI
        }
        return wI
      }
    }
    const WI = II => {
        switch (II) {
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
      GI = II => {
        switch (II) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      jI = II => {
        switch (II) {
          case "u8":
          case "u8-planar":
            return (II, JI) => (II.getUint8(JI) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (II, JI) => II.getInt16(JI, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (II, JI) => II.getInt32(JI, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (II, JI) => II.getFloat32(JI, !0)
        }
      },
      oI = II => {
        switch (II) {
          case "u8":
          case "u8-planar":
            return (II, JI, iI) => II.setUint8(JI, (0, pI.cb)(Math.round(128 * iI) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (II, JI, iI) => II.setInt16(JI, (0, pI.cb)(Math.round(32768 * iI), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (II, JI, iI) => II.setInt32(JI, (0, pI.cb)(Math.round(2147483648 * iI), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (II, JI, iI) => II.setFloat32(JI, iI, !0)
        }
      },
      fI = II => "undefined" !== typeof AudioData && II instanceof AudioData,
      sI = II => {
        switch (II) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return II
        }
      },
      tI = (II, JI, iI, rI, mI, EI, gI, wI) => {
        const MI = jI(iI),
          uI = oI(rI),
          xI = WI(iI),
          kI = WI(rI),
          eI = GI(iI);
        if (GI(rI))
          if (eI) {
            const rI = new ArrayBuffer(wI * xI),
              mI = (0, pI.Ed)(rI);
            II.copyTo(rI, {
              planeIndex: EI,
              frameOffset: gI,
              frameCount: wI,
              format: iI
            });
            for (let II = 0; II < wI; II++) {
              uI(JI, II * kI, MI(mI, II * xI))
            }
          } else {
            const rI = new ArrayBuffer(wI * mI * xI),
              eI = (0, pI.Ed)(rI);
            II.copyTo(rI, {
              planeIndex: 0,
              frameOffset: gI,
              frameCount: wI,
              format: iI
            });
            for (let II = 0; II < wI; II++) {
              uI(JI, II * kI, MI(eI, (II * mI + EI) * xI))
            }
          }
        else if (eI) {
          const rI = new ArrayBuffer(wI * xI),
            EI = (0, pI.Ed)(rI);
          for (let pI = 0; pI < mI; pI++) {
            II.copyTo(rI, {
              planeIndex: pI,
              frameOffset: gI,
              frameCount: wI,
              format: iI
            });
            for (let II = 0; II < wI; II++) {
              uI(JI, (II * mI + pI) * kI, MI(EI, II * xI))
            }
          }
        } else {
          const rI = new ArrayBuffer(wI * mI * xI),
            EI = (0, pI.Ed)(rI);
          II.copyTo(rI, {
            planeIndex: 0,
            frameOffset: gI,
            frameCount: wI,
            format: iI
          });
          for (let II = 0; II < wI; II++)
            for (let iI = 0; iI < mI; iI++) {
              const pI = II * mI + iI;
              uI(JI, pI * kI, MI(EI, pI * xI))
            }
        }
      },
      SI = (II, JI) => {
        const iI = II.allocationSize({
            format: JI,
            planeIndex: 0
          }),
          pI = new ArrayBuffer(iI);
        return II.copyTo(pI, {
          format: JI,
          planeIndex: 0
        }), new bI({
          data: pI,
          format: JI,
          numberOfChannels: II.numberOfChannels,
          sampleRate: II.sampleRate,
          timestamp: II.timestamp,
          duration: II.duration
        })
      }
  },
  43039: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      h: () => MI,
      l: () => mI,
      n: () => wI
    });
    const pI = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      rI = /^WEBVTT(.|\n)*?\n{2}/,
      mI = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class EI {
      constructor(II) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = II
      }
      parse(II) {
        let JI;
        if (II = II.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), pI.lastIndex = 0, !this.preambleText) {
          if (!rI.test(II)) throw new Error("WebVTT preamble incorrect.");
          JI = pI.exec(II);
          const iI = II.slice(0, JI?.index ?? II.length).trimEnd();
          if (!iI) throw new Error("No WebVTT preamble provided.");
          this.preambleText = iI, JI && (II = II.slice(JI.index), pI.lastIndex = 0)
        }
        for (; JI = pI.exec(II);) {
          const iI = II.slice(0, JI.index),
            rI = JI[1],
            mI = JI.index + JI[0].length,
            EI = II.indexOf("\n", mI) + 1,
            gI = II.slice(mI, EI).trim();
          let MI = II.indexOf("\n\n", mI); - 1 === MI && (MI = II.length);
          const uI = wI(JI[2]),
            xI = wI(JI[3]) - uI,
            kI = II.slice(EI, MI).trim();
          II = II.slice(MI).trimStart(), pI.lastIndex = 0;
          const eI = {
              timestamp: uI / 1e3,
              duration: xI / 1e3,
              text: kI,
              identifier: rI,
              settings: gI,
              notes: iI
            },
            PI = {};
          this.preambleEmitted || (PI.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(eI, PI)
        }
      }
    }
    const gI = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      wI = II => {
        const JI = gI.exec(II);
        if (!JI) throw new Error("Expected match.");
        return 36e5 * Number(JI[1] || "0") + 6e4 * Number(JI[2]) + 1e3 * Number(JI[3]) + Number(JI[4])
      },
      MI = II => {
        const JI = Math.floor(II / 36e5),
          iI = Math.floor(II % 36e5 / 6e4),
          pI = Math.floor(II % 6e4 / 1e3),
          rI = II % 1e3;
        return JI.toString().padStart(2, "0") + ":" + iI.toString().padStart(2, "0") + ":" + pI.toString().padStart(2, "0") + "." + rI.toString().padStart(3, "0")
      }
  },
  43050: (II, JI, iI) => {
    var pI;
    iI.d(JI, {
      b: () => MI,
      d: () => uI,
      h: () => kI,
      k: () => EI
    });
    var rI = iI(43055),
      mI = iI(42986);
    "undefined" !== typeof(pI || (pI = iI.t(rI, 2))) && (pI || (pI = iI.t(rI, 2)));
    class EI extends mI.l {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(II) {
        !1 !== this._monotonicity && (this._monotonicity = II)
      }
      _dispatchWrite(II, JI) {
        this.onwrite?.(II, JI), this._emit("write", {
          start: II,
          end: JI
        })
      }
      slice(II) {
        if (!Number.isInteger(II) || II < 0) throw new TypeError("offset must be a non-negative integer.");
        return new xI(this, II)
      }
    }
    const gI = 65536,
      wI = 2 ** 32;
    class MI extends EI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !II || "object" !== typeof II) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== II.onFinalize && "function" !== typeof II.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = II, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(gI, {
            maxByteLength: wI
          })
        } catch {
          this._buffer = new ArrayBuffer(gI), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(gI);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(II) {
        let JI = this._buffer.byteLength;
        for (; JI < II;) JI *= 2;
        if (JI !== this._buffer.byteLength) {
          if (JI > wI) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(JI);
          else {
            const II = new ArrayBuffer(JI),
              iI = new Uint8Array(II);
            iI.set(this._bytes, 0), this._buffer = II, this._bytes = iI
          }
        }
      }
      _start() {}
      _write(II, JI) {
        this._ensureSize(JI + II.byteLength), this._bytes.set(II, JI), this._maxPos = Math.max(this._maxPos, JI + II.byteLength), this._dispatchWrite(JI, JI + II.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(II, JI) {
        return this._bytes.slice(II, JI)
      }
    }
    class uI extends EI {
      _start() {}
      _write(II, JI) {
        this._dispatchWrite(JI, JI + II.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class xI extends EI {
      constructor(II, JI) {
        super(), this._baseTarget = II, this._offset = JI
      }
      _start() {}
      _write(II, JI) {
        this._baseTarget._write(II, this._offset + JI), this._dispatchWrite(JI, JI + II.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(II) {
        super._setMonotonicity(II), this._baseTarget._setMonotonicity(II)
      }
    }
    class kI {
      constructor(II, JI) {
        if (this.rootPath = II, this.getTarget = JI, "string" !== typeof II) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof JI) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43036: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = "Mediabunny v1.61.3"
  },
  43041: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI
    });
    var pI = iI(42986);
    class rI {
      constructor(II, JI) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, II._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = II, II._setMonotonicity(JI), II._writerAcquired = !0
      }
      start() {
        (0, pI.O)(!this.started), this.target._start(), this.started = !0
      }
      write(II) {
        (0, pI.O)(this.started && !this.finalized), this.maybeTrackWrites(II), this.target._write(II, this.pos), this.pos += II.byteLength
      }
      seek(II) {
        this.pos = II
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, pI.O)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, pI.O)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(II) {
        if (!this.trackedWrites) return;
        let JI = this.getPos();
        if (JI < this.trackedStart) {
          if (JI + II.byteLength <= this.trackedStart) return;
          II = II.subarray(this.trackedStart - JI), JI = 0
        }
        const iI = JI + II.byteLength - this.trackedStart;
        let pI = this.trackedWrites.byteLength;
        for (; pI < iI;) pI *= 2;
        if (pI !== this.trackedWrites.byteLength) {
          const II = new Uint8Array(pI);
          II.set(this.trackedWrites, 0), this.trackedWrites = II
        }
        this.trackedWrites.set(II, JI - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, JI + II.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const II = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, II
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);