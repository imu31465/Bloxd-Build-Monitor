/*! For license information please see 0vgmun.261.5d26c138.chunk.js.LICENSE.txt */
export const id = 261;
export const ids = [261];
export const modules = {
  43077: (II, RI, sI) => {
    function WI() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function QI(II) {
      return II instanceof Uint8Array && (!WI() || !Buffer.isBuffer(II))
    }

    function TI(II) {
      return II instanceof ArrayBuffer
    }

    function eI(II) {
      return !!WI() && Buffer.isBuffer(II)
    }
    var gI = sI(43085).c,
      MI = sI(43093).c,
      OI = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    RI.d = function(II) {
      if (!QI(II) && !TI(II) && !eI(II)) throw new TypeError(OI);
      var RI = !1,
        sI = !1;
      QI(II) ? RI = !0 : TI(II) && (sI = !0, II = new Uint8Array(II));
      var WI, gI, lI, AI = new MI(II),
        cI = AI.maxCompressedLength();
      if (RI ? (WI = new Uint8Array(cI), lI = AI.compressToBuffer(WI)) : sI ? (WI = new ArrayBuffer(cI), gI = new Uint8Array(WI), lI = AI.compressToBuffer(gI)) : (WI = Buffer.alloc(cI), lI = AI.compressToBuffer(WI)), !WI.slice) {
        var zI = new Uint8Array(Array.prototype.slice.call(WI, 0, lI));
        if (RI) return zI;
        if (sI) return zI.buffer;
        throw new Error("Not implemented")
      }
      return WI.slice(0, lI)
    }
  },
  43093: (II, RI) => {
    var sI = new Array(15);

    function WI(II, RI) {
      return 506832829 * II >>> RI
    }

    function QI(II, RI) {
      return II[RI] + (II[RI + 1] << 8) + (II[RI + 2] << 16) + (II[RI + 3] << 24)
    }

    function TI(II, RI, sI) {
      return II[RI] === II[sI] && II[RI + 1] === II[sI + 1] && II[RI + 2] === II[sI + 2] && II[RI + 3] === II[sI + 3]
    }

    function eI(II, RI, sI, WI, QI) {
      return sI <= 60 ? (WI[QI] = sI - 1 << 2, QI += 1) : sI < 256 ? (WI[QI] = 240, WI[QI + 1] = sI - 1, QI += 2) : (WI[QI] = 244, WI[QI + 1] = sI - 1 & 255, WI[QI + 2] = sI - 1 >>> 8, QI += 3),
        function(II, RI, sI, WI, QI) {
          var TI;
          for (TI = 0; TI < QI; TI++) sI[WI + TI] = II[RI + TI]
        }(II, RI, WI, QI, sI), QI + sI
    }

    function gI(II, RI, sI, WI) {
      return WI < 12 && sI < 2048 ? (II[RI] = 1 + (WI - 4 << 2) + (sI >>> 8 << 5), II[RI + 1] = 255 & sI, RI + 2) : (II[RI] = 2 + (WI - 1 << 2), II[RI + 1] = 255 & sI, II[RI + 2] = sI >>> 8, RI + 3)
    }

    function MI(II, RI, sI, WI) {
      for (; WI >= 68;) RI = gI(II, RI, sI, 64), WI -= 64;
      return WI > 64 && (RI = gI(II, RI, sI, 60), WI -= 60), gI(II, RI, sI, WI)
    }

    function OI(II, RI, gI, OI, lI) {
      for (var AI = 1; 1 << AI <= gI && AI <= 14;) AI += 1;
      var cI = 32 - (AI -= 1);
      "undefined" === typeof sI[AI] && (sI[AI] = new Uint16Array(1 << AI));
      var zI, JI = sI[AI];
      for (zI = 0; zI < JI.length; zI++) JI[zI] = 0;
      var qI, XI, wI, EI, kI, bI, xI, SI, HI, pI, vI = RI + gI,
        KI = RI,
        rI = RI,
        dI = !0;
      if (gI >= 15)
        for (qI = vI - 15, wI = WI(QI(II, RI += 1), cI); dI;) {
          bI = 32, EI = RI;
          do {
            if (XI = wI, xI = bI >>> 5, bI += 1, EI = (RI = EI) + xI, RI > qI) {
              dI = !1;
              break
            }
            wI = WI(QI(II, EI), cI), kI = KI + JI[XI], JI[XI] = RI - KI
          } while (!TI(II, RI, kI));
          if (!dI) break;
          lI = eI(II, rI, RI - rI, OI, lI);
          do {
            for (SI = RI, HI = 4; RI + HI < vI && II[RI + HI] === II[kI + HI];) HI += 1;
            if (RI += HI, lI = MI(OI, lI, SI - kI, HI), rI = RI, RI >= qI) {
              dI = !1;
              break
            }
            JI[WI(QI(II, RI - 1), cI)] = RI - 1 - KI, kI = KI + JI[pI = WI(QI(II, RI), cI)], JI[pI] = RI - KI
          } while (TI(II, RI, kI));
          if (!dI) break;
          wI = WI(QI(II, RI += 1), cI)
        }
      return rI < vI && (lI = eI(II, rI, vI - rI, OI, lI)), lI
    }

    function lI(II) {
      this.array = II
    }
    lI.prototype.maxCompressedLength = function() {
      var II = this.array.length;
      return 32 + II + Math.floor(II / 6)
    }, lI.prototype.compressToBuffer = function(II) {
      var RI, sI = this.array,
        WI = sI.length,
        QI = 0,
        TI = 0;
      for (TI = function(II, RI, sI) {
          do {
            RI[sI] = 127 & II, (II >>>= 7) > 0 && (RI[sI] += 128), sI += 1
          } while (II > 0);
          return sI
        }(WI, II, TI); QI < WI;) TI = OI(sI, QI, RI = Math.min(WI - QI, 65536), II, TI), QI += RI;
      return TI
    }, RI.c = lI
  },
  43085: (II, RI) => {
    var sI = [0, 255, 65535, 16777215, 4294967295];

    function WI(II, RI, sI, WI, QI) {
      var TI;
      for (TI = 0; TI < QI; TI++) sI[WI + TI] = II[RI + TI]
    }

    function QI(II, RI, sI, WI) {
      var QI;
      for (QI = 0; QI < WI; QI++) II[RI + QI] = II[RI - sI + QI]
    }

    function TI(II) {
      this.array = II, this.pos = 0
    }
    TI.prototype.readUncompressedLength = function() {
      for (var II, RI, sI = 0, WI = 0; WI < 32 && this.pos < this.array.length;) {
        if (II = this.array[this.pos], this.pos += 1, (RI = 127 & II) << WI >>> WI !== RI) return -1;
        if (sI |= RI << WI, II < 128) return sI;
        WI += 7
      }
      return -1
    }, TI.prototype.uncompressToBuffer = function(II) {
      for (var RI, TI, eI, gI, MI = this.array, OI = MI.length, lI = this.pos, AI = 0; lI < MI.length;)
        if (RI = MI[lI], lI += 1, 0 === (3 & RI)) {
          if ((TI = 1 + (RI >>> 2)) > 60) {
            if (lI + 3 >= OI) return !1;
            eI = TI - 60, TI = 1 + ((TI = MI[lI] + (MI[lI + 1] << 8) + (MI[lI + 2] << 16) + (MI[lI + 3] << 24)) & sI[eI]), lI += eI
          }
          if (lI + TI > OI) return !1;
          WI(MI, lI, II, AI, TI), lI += TI, AI += TI
        } else {
          switch (3 & RI) {
            case 1:
              TI = 4 + (RI >>> 2 & 7), gI = MI[lI] + (RI >>> 5 << 8), lI += 1;
              break;
            case 2:
              if (lI + 1 >= OI) return !1;
              TI = 1 + (RI >>> 2), gI = MI[lI] + (MI[lI + 1] << 8), lI += 2;
              break;
            case 3:
              if (lI + 3 >= OI) return !1;
              TI = 1 + (RI >>> 2), gI = MI[lI] + (MI[lI + 1] << 8) + (MI[lI + 2] << 16) + (MI[lI + 3] << 24), lI += 4
          }
          if (0 === gI || gI > AI) return !1;
          QI(II, AI, gI, TI), AI += TI
        } return !0
    }, RI.c = TI
  },
  38866: II => {
    II.exports = function(II, RI, sI, WI) {
      var QI = self || window;
      try {
        try {
          var TI;
          try {
            TI = new QI.Blob([II])
          } catch (OI) {
            (TI = new(QI.BlobBuilder || QI.WebKitBlobBuilder || QI.MozBlobBuilder || QI.MSBlobBuilder)).append(II), TI = TI.getBlob()
          }
          var eI = QI.URL || QI.webkitURL,
            gI = eI.createObjectURL(TI),
            MI = new QI[RI](gI, sI);
          return eI.revokeObjectURL(gI), MI
        } catch (OI) {
          return new QI[RI]("data:application/javascript,".concat(encodeURIComponent(II)), sI)
        }
      } catch (OI) {
        if (!WI) throw Error("Inline worker is not supported");
        return new QI[RI](WI, sI)
      }
    }
  },
  43208: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      c: () => QI,
      d: () => OI,
      e: () => zI,
      f: () => eI,
      j: () => JI
    });
    var WI = sI(43213);
    const QI = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      TI = [-1, 1, 2, 3, 4, 5, 6, 8],
      eI = II => {
        if (!II || II.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const RI = new WI.e(II),
          sI = gI(RI),
          {
            frequencyIndex: QI,
            sampleRate: eI
          } = MI(RI),
          OI = RI.readBits(4);
        let lI = null;
        OI >= 1 && OI <= 7 && (lI = TI[OI]);
        let AI = sI,
          cI = !1,
          zI = eI;
        if (5 === sI || 29 === sI) cI = 29 === sI, zI = MI(RI).sampleRate, AI = gI(RI), 22 === AI && RI.skipBits(4);
        else
          for (; RI.getBitsLeft() > 15;) {
            const II = RI.pos;
            if (695 === RI.readBits(11)) {
              5 === gI(RI) && RI.readBits(1) && (zI = MI(RI).sampleRate, RI.getBitsLeft() > 11 && 1352 === RI.readBits(11) && (cI = !!RI.readBits(1)));
              break
            }
            RI.pos = II + 1
          }
        return null !== lI && lI > 1 && (cI = !1), {
          objectType: sI,
          coreObjectType: AI,
          frequencyIndex: QI,
          channelConfiguration: OI,
          outputSampleRate: zI,
          outputNumberOfChannels: cI && 1 === lI ? 2 : lI
        }
      },
      gI = II => {
        const RI = II.readBits(5);
        return 31 === RI ? 32 + II.readBits(6) : RI
      },
      MI = II => {
        const RI = II.readBits(4);
        return 15 === RI ? {
          frequencyIndex: RI,
          sampleRate: II.readBits(24)
        } : {
          frequencyIndex: RI,
          sampleRate: RI < QI.length ? QI[RI] : null
        }
      },
      OI = II => {
        const RI = 5 === II.objectType || 29 === II.objectType,
          sI = 29 === II.objectType,
          QI = RI ? II.outputSampleRate / 2 : II.outputSampleRate,
          eI = sI ? 1 : II.outputNumberOfChannels,
          gI = TI.indexOf(eI);
        if (-1 === gI) throw new TypeError(`Unsupported number of channels: ${II.outputNumberOfChannels}`);
        let MI = 16;
        II.objectType >= 32 && (MI += 6), 15 === cI(QI) && (MI += 24), RI && (MI += 9, 15 === cI(II.outputSampleRate) && (MI += 24));
        const OI = Math.ceil(MI / 8),
          zI = new Uint8Array(OI),
          JI = new WI.e(zI);
        return lI(JI, II.objectType), AI(JI, QI), JI.writeBits(4, gI), RI && (AI(JI, II.outputSampleRate), lI(JI, 2)), JI.writeBits(3, 0), zI
      },
      lI = (II, RI) => {
        RI < 32 ? II.writeBits(5, RI) : (II.writeBits(5, 31), II.writeBits(6, RI - 32))
      },
      AI = (II, RI) => {
        const sI = cI(RI);
        II.writeBits(4, sI), 15 === sI && II.writeBits(24, RI)
      },
      cI = II => {
        const RI = QI.indexOf(II);
        return -1 === RI ? 15 : RI
      },
      zI = II => {
        const RI = new Uint8Array(7),
          sI = new WI.e(RI),
          {
            coreObjectType: QI,
            frequencyIndex: TI,
            channelConfiguration: eI
          } = II,
          gI = QI - 1;
        return sI.writeBits(12, 4095), sI.writeBits(1, 0), sI.writeBits(2, 0), sI.writeBits(1, 1), sI.writeBits(2, gI), sI.writeBits(4, TI), sI.writeBits(1, 0), sI.writeBits(3, eI), sI.writeBits(1, 0), sI.writeBits(1, 0), sI.writeBits(1, 0), sI.writeBits(1, 0), sI.skipBits(13), sI.writeBits(11, 2047), sI.writeBits(2, 0), {
          header: RI,
          bitstream: sI
        }
      },
      JI = (II, RI) => {
        II.pos = 30, II.writeBits(13, RI)
      }
  },
  43213: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI
    });
    class WI {
      constructor(II) {
        this.bytes = II, this.pos = 0
      }
      seekToByte(II) {
        this.pos = 8 * II
      }
      readBit() {
        const II = Math.floor(this.pos / 8),
          RI = this.bytes[II] ?? 0,
          sI = 7 - (7 & this.pos),
          WI = (RI & 1 << sI) >> sI;
        return this.pos++, WI
      }
      readBits(II) {
        if (1 === II) return this.readBit();
        let RI = 0;
        for (let sI = 0; sI < II; sI++) RI <<= 1, RI |= this.readBit();
        return RI
      }
      writeBits(II, RI) {
        const sI = this.pos + II;
        for (let WI = this.pos; WI < sI; WI++) {
          const II = Math.floor(WI / 8);
          let QI = this.bytes[II];
          const TI = 7 - (7 & WI);
          QI &= ~(1 << TI), QI |= (RI & 1 << sI - WI - 1) >> sI - WI - 1 << TI, this.bytes[II] = QI
        }
        this.pos = sI
      }
      copyBits(II, RI) {
        let sI = 0;
        for (; sI < II - 7; sI += 8) this.writeBits(8, RI.readBits(8));
        const WI = II - sI;
        WI > 0 && this.writeBits(WI, RI.readBits(WI))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const II = this.pos / 8,
          RI = this.bytes[II] ?? 0;
        return this.pos += 8, RI
      }
      skipBits(II) {
        this.pos += II
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const II = new WI(this.bytes);
        return II.pos = this.pos, II
      }
    }
  },
  43219: (II, RI, sI) => {
    sI.d(RI, {
      b: () => hI,
      c: () => MI,
      f: () => IR,
      h: () => oI,
      j: () => OI,
      k: () => YI,
      l: () => JR,
      p: () => wI,
      r: () => EI,
      u: () => PI,
      y: () => xI,
      C: () => mI,
      G: () => aI,
      L: () => fI,
      K: () => kI,
      N: () => rI,
      P: () => JI,
      T: () => KI,
      W: () => BI,
      _: () => cI,
      $: () => zI,
      bb: () => yI,
      cb: () => AR,
      db: () => sR,
      gb: () => NI,
      hb: () => UI,
      lb: () => uI,
      ob: () => bI,
      sb: () => iI
    });
    var WI = sI(43215),
      QI = sI(43200),
      TI = sI(43227);
    const eI = [48e3, 44100, 32e3],
      gI = [24e3, 22050, 16e3];
    var MI, OI, lI = sI(43213),
      AI = sI(43232);
    ! function(II) {
      II[II.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", II[II.SLICE_DPA = 2] = "SLICE_DPA", II[II.SLICE_DPB = 3] = "SLICE_DPB", II[II.SLICE_DPC = 4] = "SLICE_DPC", II[II.IDR = 5] = "IDR", II[II.SEI = 6] = "SEI", II[II.SPS = 7] = "SPS", II[II.PPS = 8] = "PPS", II[II.AUD = 9] = "AUD", II[II.SPS_EXT = 13] = "SPS_EXT"
    }(MI || (MI = {})),
    function(II) {
      II[II.RASL_N = 8] = "RASL_N", II[II.RASL_R = 9] = "RASL_R", II[II.BLA_W_LP = 16] = "BLA_W_LP", II[II.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", II[II.VPS_NUT = 32] = "VPS_NUT", II[II.SPS_NUT = 33] = "SPS_NUT", II[II.PPS_NUT = 34] = "PPS_NUT", II[II.AUD_NUT = 35] = "AUD_NUT", II[II.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", II[II.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(OI || (OI = {}));
    const cI = function*(II) {
        let RI = 0,
          sI = -1;
        for (; RI < II.length - 2;) {
          const WI = II.indexOf(0, RI);
          if (-1 === WI || WI >= II.length - 2) break;
          RI = WI;
          let QI = 0;
          RI + 3 < II.length && 0 === II[RI + 1] && 0 === II[RI + 2] && 1 === II[RI + 3] ? QI = 4 : 0 === II[RI + 1] && 1 === II[RI + 2] && (QI = 3), 0 !== QI ? (-1 !== sI && RI > sI && (yield {
            offset: sI,
            length: RI - sI
          }), sI = RI + QI, RI = sI) : RI++
        } - 1 !== sI && sI < II.length && (yield {
          offset: sI,
          length: II.length - sI
        })
      },
      zI = function*(II, RI) {
        let sI = 0;
        const WI = new DataView(II.buffer, II.byteOffset, II.byteLength);
        for (; sI + RI <= II.length;) {
          let II;
          1 === RI ? II = WI.getUint8(sI) : 2 === RI ? II = WI.getUint16(sI, !1) : 3 === RI ? II = (0, QI.vb)(WI, sI, !1) : ((0, QI.M)(4 === RI), II = WI.getUint32(sI, !1)), sI += RI, yield {
            offset: sI,
            length: II
          }, sI += II
        }
      },
      JI = II => 31 & II,
      qI = II => {
        const RI = [],
          sI = II.length;
        for (let WI = 0; WI < sI; WI++) WI + 2 < sI && 0 === II[WI] && 0 === II[WI + 1] && 3 === II[WI + 2] ? (RI.push(0, 0), WI += 2) : RI.push(II[WI]);
        return new Uint8Array(RI)
      },
      XI = new Uint8Array([0, 0, 0, 1]),
      wI = II => {
        const RI = II.reduce(((II, RI) => II + XI.byteLength + RI.byteLength), 0),
          sI = new Uint8Array(RI);
        let WI = 0;
        for (const QI of II) sI.set(XI, WI), WI += XI.byteLength, sI.set(QI, WI), WI += QI.byteLength;
        return sI
      },
      EI = (II, RI) => {
        const sI = II.reduce(((II, sI) => II + RI + sI.byteLength), 0),
          WI = new Uint8Array(sI);
        let TI = 0;
        for (const eI of II) {
          const II = new DataView(WI.buffer, WI.byteOffset, WI.byteLength);
          switch (RI) {
            case 1:
              II.setUint8(TI, eI.byteLength);
              break;
            case 2:
              II.setUint16(TI, eI.byteLength, !1);
              break;
            case 3:
              (0, QI.ed)(II, TI, eI.byteLength, !1);
              break;
            case 4:
              II.setUint32(TI, eI.byteLength, !1)
          }
          TI += RI, WI.set(eI, TI), TI += eI.byteLength
        }
        return WI
      },
      kI = II => {
        try {
          const RI = [],
            sI = [],
            WI = [];
          for (const QI of cI(II)) {
            const TI = II.subarray(QI.offset, QI.offset + QI.length),
              eI = JI(TI[0]);
            eI === MI.SPS ? RI.push(TI) : eI === MI.PPS ? sI.push(TI) : eI === MI.SPS_EXT && WI.push(TI)
          }
          if (0 === RI.length) return null;
          if (0 === sI.length) return null;
          const TI = RI[0],
            eI = HI(TI);
          (0, QI.M)(null !== eI);
          const gI = 100 === eI.profileIdc || 110 === eI.profileIdc || 122 === eI.profileIdc || 144 === eI.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: eI.profileIdc,
            profileCompatibility: eI.constraintFlags,
            avcLevelIndication: eI.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: RI,
            pictureParameterSets: sI,
            chromaFormat: gI ? eI.chromaFormatIdc : null,
            bitDepthLumaMinus8: gI ? eI.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: gI ? eI.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: gI ? WI : null
          }
        } catch (RI) {
          return TI.e._error("Error building AVC Decoder Configuration Record:", RI), null
        }
      },
      bI = II => {
        const RI = [];
        RI.push(II.configurationVersion), RI.push(II.avcProfileIndication), RI.push(II.profileCompatibility), RI.push(II.avcLevelIndication), RI.push(252 | 3 & II.lengthSizeMinusOne), RI.push(224 | 31 & II.sequenceParameterSets.length);
        for (const sI of II.sequenceParameterSets) {
          const II = sI.byteLength;
          RI.push(II >> 8), RI.push(255 & II);
          for (let WI = 0; WI < II; WI++) RI.push(sI[WI])
        }
        RI.push(II.pictureParameterSets.length);
        for (const sI of II.pictureParameterSets) {
          const II = sI.byteLength;
          RI.push(II >> 8), RI.push(255 & II);
          for (let WI = 0; WI < II; WI++) RI.push(sI[WI])
        }
        if ((100 === II.avcProfileIndication || 110 === II.avcProfileIndication || 122 === II.avcProfileIndication || 144 === II.avcProfileIndication) && null !== II.chromaFormat) {
          (0, QI.M)(null !== II.bitDepthLumaMinus8), (0, QI.M)(null !== II.bitDepthChromaMinus8), (0, QI.M)(null !== II.sequenceParameterSetExt), RI.push(252 | 3 & II.chromaFormat), RI.push(248 | 7 & II.bitDepthLumaMinus8), RI.push(248 | 7 & II.bitDepthChromaMinus8), RI.push(II.sequenceParameterSetExt.length);
          for (const sI of II.sequenceParameterSetExt) {
            const II = sI.byteLength;
            RI.push(II >> 8), RI.push(255 & II);
            for (let WI = 0; WI < II; WI++) RI.push(sI[WI])
          }
        }
        return new Uint8Array(RI)
      },
      xI = II => {
        try {
          const RI = (0, QI.qd)(II);
          let sI = 0;
          const WI = RI.getUint8(sI++),
            TI = RI.getUint8(sI++),
            eI = RI.getUint8(sI++),
            gI = RI.getUint8(sI++),
            MI = 3 & RI.getUint8(sI++),
            OI = 31 & RI.getUint8(sI++),
            lI = [];
          for (let QI = 0; QI < OI; QI++) {
            const WI = RI.getUint16(sI, !1);
            sI += 2, lI.push(II.subarray(sI, sI + WI)), sI += WI
          }
          const AI = RI.getUint8(sI++),
            cI = [];
          for (let QI = 0; QI < AI; QI++) {
            const WI = RI.getUint16(sI, !1);
            sI += 2, cI.push(II.subarray(sI, sI + WI)), sI += WI
          }
          const zI = {
            configurationVersion: WI,
            avcProfileIndication: TI,
            profileCompatibility: eI,
            avcLevelIndication: gI,
            lengthSizeMinusOne: MI,
            sequenceParameterSets: lI,
            pictureParameterSets: cI,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === TI || 110 === TI || 122 === TI || 144 === TI) && sI + 4 <= II.length) {
            const WI = 3 & RI.getUint8(sI++),
              QI = 7 & RI.getUint8(sI++),
              TI = 7 & RI.getUint8(sI++),
              eI = RI.getUint8(sI++);
            zI.chromaFormat = WI, zI.bitDepthLumaMinus8 = QI, zI.bitDepthChromaMinus8 = TI;
            const gI = [];
            for (let MI = 0; MI < eI; MI++) {
              const WI = RI.getUint16(sI, !1);
              sI += 2, gI.push(II.subarray(sI, sI + WI)), sI += WI
            }
            zI.sequenceParameterSetExt = gI
          }
          return zI
        } catch (RI) {
          return TI.e._error("Error deserializing AVC Decoder Configuration Record:", RI), null
        }
      },
      SI = {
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
      HI = II => {
        try {
          const RI = qI(II),
            sI = new lI.e(RI);
          sI.skipBits(1), sI.skipBits(2);
          if (7 !== sI.readBits(5)) return null;
          const TI = sI.readAlignedByte(),
            eI = sI.readAlignedByte(),
            gI = sI.readAlignedByte();
          (0, QI.Jc)(sI);
          let MI = 1,
            OI = 0,
            AI = 0,
            cI = 0;
          if (100 === TI || 110 === TI || 122 === TI || 244 === TI || 44 === TI || 83 === TI || 86 === TI || 118 === TI || 128 === TI) {
            MI = (0, QI.Jc)(sI), 3 === MI && (cI = sI.readBits(1)), OI = (0, QI.Jc)(sI), AI = (0, QI.Jc)(sI), sI.skipBits(1);
            if (sI.readBits(1))
              for (let II = 0; II < (3 !== MI ? 8 : 12); II++) {
                if (sI.readBits(1)) {
                  const RI = II < 6 ? 16 : 64;
                  let WI = 8,
                    TI = 8;
                  for (let II = 0; II < RI; II++) {
                    if (0 !== TI) {
                      TI = (WI + (0, QI.Mc)(sI) + 256) % 256
                    }
                    WI = 0 === TI ? WI : TI
                  }
                }
              }
          }(0, QI.Jc)(sI);
          const zI = (0, QI.Jc)(sI);
          if (0 === zI)(0, QI.Jc)(sI);
          else if (1 === zI) {
            sI.skipBits(1), (0, QI.Mc)(sI), (0, QI.Mc)(sI);
            const II = (0, QI.Jc)(sI);
            for (let RI = 0; RI < II; RI++)(0, QI.Mc)(sI)
          }(0, QI.Jc)(sI), sI.skipBits(1);
          const JI = (0, QI.Jc)(sI),
            XI = (0, QI.Jc)(sI),
            wI = 16 * (JI + 1),
            EI = 16 * (XI + 1);
          let kI = wI,
            bI = EI;
          const xI = sI.readBits(1);
          xI || sI.skipBits(1), sI.skipBits(1);
          if (sI.readBits(1)) {
            const II = (0, QI.Jc)(sI),
              RI = (0, QI.Jc)(sI),
              WI = (0, QI.Jc)(sI),
              TI = (0, QI.Jc)(sI);
            let eI, gI;
            if (0 === (0 === cI ? MI : 0)) eI = 1, gI = 2 - xI;
            else {
              eI = 3 === MI ? 1 : 2, gI = (1 === MI ? 2 : 1) * (2 - xI)
            }
            kI -= eI * (II + RI), bI -= gI * (WI + TI)
          }
          let HI = 2,
            vI = 2,
            KI = 2,
            rI = 0,
            dI = {
              num: 1,
              den: 1
            },
            jI = null,
            nI = null,
            ZI = null,
            LI = null;
          const CI = sI.pos;
          if (sI.readBits(1)) {
            if (sI.readBits(1)) {
              const II = sI.readBits(8);
              if (255 === II) dI = {
                num: sI.readBits(16),
                den: sI.readBits(16)
              };
              else {
                const RI = SI[II];
                RI && (dI = RI)
              }
            }
            sI.readBits(1) && sI.skipBits(1);
            if (sI.readBits(1)) {
              sI.skipBits(3), rI = sI.readBits(1);
              sI.readBits(1) && (HI = sI.readBits(8), vI = sI.readBits(8), KI = sI.readBits(8))
            }
            sI.readBits(1) && ((0, QI.Jc)(sI), (0, QI.Jc)(sI));
            sI.readBits(1) && (sI.skipBits(32), sI.skipBits(32), sI.skipBits(1));
            const II = sI.readBits(1);
            II && pI(sI);
            const RI = sI.readBits(1);
            RI && pI(sI), (II || RI) && sI.skipBits(1), sI.skipBits(1), ZI = sI.pos, LI = sI.readBits(1), LI && (sI.skipBits(1), (0, QI.Jc)(sI), (0, QI.Jc)(sI), (0, QI.Jc)(sI), (0, QI.Jc)(sI), jI = (0, QI.Jc)(sI), nI = (0, QI.Jc)(sI))
          }
          if (null === jI) {
            (0, QI.M)(null === nI);
            if (44 !== TI && 86 !== TI && 100 !== TI && 110 !== TI && 122 !== TI && 244 !== TI || !(16 & eI)) {
              const II = JI + 1,
                RI = (2 - xI) * (XI + 1),
                sI = WI.i.find((II => II.level >= gI)) ?? (0, QI.pc)(WI.i),
                TI = Math.min(Math.floor(sI.maxDpbMbs / (II * RI)), 16);
              jI = TI, nI = TI
            } else jI = 0, nI = 0
          }
          return (0, QI.M)(null !== nI), {
            emulationUnpreventedBytes: RI,
            profileIdc: TI,
            constraintFlags: eI,
            levelIdc: gI,
            frameMbsOnlyFlag: xI,
            chromaFormatIdc: MI,
            bitDepthLumaMinus8: OI,
            bitDepthChromaMinus8: AI,
            codedWidth: wI,
            codedHeight: EI,
            displayWidth: kI,
            displayHeight: bI,
            pixelAspectRatio: dI,
            colourPrimaries: HI,
            matrixCoefficients: KI,
            transferCharacteristics: vI,
            fullRangeFlag: rI,
            numReorderFrames: jI,
            maxDecFrameBuffering: nI,
            vuiParametersFlagBitOffset: CI,
            bitstreamRestrictionFlagBitOffset: ZI,
            bitstreamRestrictionFlag: LI
          }
        } catch (RI) {
          return TI.e._error("Error parsing AVC SPS:", RI), null
        }
      },
      pI = II => {
        const RI = (0, QI.Jc)(II);
        II.skipBits(4), II.skipBits(4);
        for (let sI = 0; sI <= RI; sI++)(0, QI.Jc)(II), (0, QI.Jc)(II), II.skipBits(1);
        II.skipBits(5), II.skipBits(5), II.skipBits(5), II.skipBits(5)
      },
      vI = (II, RI) => {
        if (RI.description) {
          const sI = 3 & (0, QI.td)(RI.description)[21];
          return zI(II, sI + 1)
        }
        return cI(II)
      },
      KI = II => II >> 1 & 63,
      rI = II => {
        try {
          const RI = [],
            sI = [],
            WI = [],
            eI = [];
          for (const QI of cI(II)) {
            const TI = II.subarray(QI.offset, QI.offset + QI.length),
              gI = KI(TI[0]);
            gI === OI.VPS_NUT ? RI.push(TI) : gI === OI.SPS_NUT ? sI.push(TI) : gI === OI.PPS_NUT ? WI.push(TI) : gI !== OI.PREFIX_SEI_NUT && gI !== OI.SUFFIX_SEI_NUT || eI.push(TI)
          }
          if (0 === sI.length || 0 === WI.length) return null;
          const gI = (II => {
            try {
              const RI = new lI.e(qI(II));
              RI.skipBits(16), RI.readBits(4);
              const sI = RI.readBits(3),
                WI = RI.readBits(1),
                {
                  general_profile_space: TI,
                  general_tier_flag: eI,
                  general_profile_idc: gI,
                  general_profile_compatibility_flags: MI,
                  general_constraint_indicator_flags: OI,
                  general_level_idc: AI
                } = dI(RI, sI);
              (0, QI.Jc)(RI);
              const cI = (0, QI.Jc)(RI);
              let zI = 0;
              3 === cI && (zI = RI.readBits(1));
              const JI = (0, QI.Jc)(RI),
                XI = (0, QI.Jc)(RI);
              let wI = JI,
                EI = XI;
              if (RI.readBits(1)) {
                const II = (0, QI.Jc)(RI),
                  sI = (0, QI.Jc)(RI),
                  WI = (0, QI.Jc)(RI),
                  TI = (0, QI.Jc)(RI);
                let eI = 1,
                  gI = 1;
                const MI = 0 === zI ? cI : 0;
                1 === MI ? (eI = 2, gI = 2) : 2 === MI && (eI = 2, gI = 1), wI -= (II + sI) * eI, EI -= (WI + TI) * gI
              }
              const kI = (0, QI.Jc)(RI),
                bI = (0, QI.Jc)(RI);
              (0, QI.Jc)(RI);
              const xI = RI.readBits(1);
              let SI = 0;
              for (let II = xI ? 0 : sI; II <= sI; II++)(0, QI.Jc)(RI), SI = (0, QI.Jc)(RI), (0, QI.Jc)(RI);
              (0, QI.Jc)(RI), (0, QI.Jc)(RI), (0, QI.Jc)(RI), (0, QI.Jc)(RI), (0, QI.Jc)(RI), (0, QI.Jc)(RI), RI.readBits(1) && RI.readBits(1) && jI(RI), RI.skipBits(1), RI.skipBits(1), RI.readBits(1) && (RI.skipBits(4), RI.skipBits(4), (0, QI.Jc)(RI), (0, QI.Jc)(RI), RI.skipBits(1));
              const HI = (0, QI.Jc)(RI);
              if (nI(RI, HI), RI.readBits(1)) {
                const II = (0, QI.Jc)(RI);
                for (let sI = 0; sI < II; sI++)(0, QI.Jc)(RI), RI.skipBits(1)
              }
              RI.skipBits(1), RI.skipBits(1);
              let pI = 2,
                vI = 2,
                KI = 2,
                rI = 0,
                ZI = 0,
                CI = {
                  num: 1,
                  den: 1
                };
              if (RI.readBits(1)) {
                const II = LI(RI, sI);
                CI = II.pixelAspectRatio, pI = II.colourPrimaries, vI = II.transferCharacteristics, KI = II.matrixCoefficients, rI = II.fullRangeFlag, ZI = II.minSpatialSegmentationIdc
              }
              return {
                displayWidth: wI,
                displayHeight: EI,
                pixelAspectRatio: CI,
                colourPrimaries: pI,
                transferCharacteristics: vI,
                matrixCoefficients: KI,
                fullRangeFlag: rI,
                maxDecFrameBuffering: SI + 1,
                spsMaxSubLayersMinus1: sI,
                spsTemporalIdNestingFlag: WI,
                generalProfileSpace: TI,
                generalTierFlag: eI,
                generalProfileIdc: gI,
                generalProfileCompatibilityFlags: MI,
                generalConstraintIndicatorFlags: OI,
                generalLevelIdc: AI,
                chromaFormatIdc: cI,
                bitDepthLumaMinus8: kI,
                bitDepthChromaMinus8: bI,
                minSpatialSegmentationIdc: ZI
              }
            } catch (RI) {
              return TI.e._error("Error parsing HEVC SPS:", RI), null
            }
          })(sI[0]);
          if (!gI) return null;
          let MI = 0;
          if (WI.length > 0) {
            const II = WI[0],
              RI = new lI.e(qI(II));
            RI.skipBits(16), (0, QI.Jc)(RI), (0, QI.Jc)(RI), RI.skipBits(1), RI.skipBits(1), RI.skipBits(3), RI.skipBits(1), RI.skipBits(1), (0, QI.Jc)(RI), (0, QI.Jc)(RI), (0, QI.Mc)(RI), RI.skipBits(1), RI.skipBits(1), RI.readBits(1) && (0, QI.Jc)(RI), (0, QI.Mc)(RI), (0, QI.Mc)(RI), RI.skipBits(1), RI.skipBits(1), RI.skipBits(1), RI.skipBits(1);
            const sI = RI.readBits(1),
              TI = RI.readBits(1);
            MI = sI || TI ? sI && !TI ? 2 : !sI && TI ? 3 : 0 : 0
          }
          const AI = [...RI.length ? [{
            arrayCompleteness: 1,
            nalUnitType: OI.VPS_NUT,
            nalUnits: RI
          }] : [], ...sI.length ? [{
            arrayCompleteness: 1,
            nalUnitType: OI.SPS_NUT,
            nalUnits: sI
          }] : [], ...WI.length ? [{
            arrayCompleteness: 1,
            nalUnitType: OI.PPS_NUT,
            nalUnits: WI
          }] : [], ...eI.length ? [{
            arrayCompleteness: 1,
            nalUnitType: KI(eI[0][0]),
            nalUnits: eI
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
            parallelismType: MI,
            chromaFormatIdc: gI.chromaFormatIdc,
            bitDepthLumaMinus8: gI.bitDepthLumaMinus8,
            bitDepthChromaMinus8: gI.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: gI.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: gI.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: AI
          }
        } catch (RI) {
          return TI.e._error("Error building HEVC Decoder Configuration Record:", RI), null
        }
      },
      dI = (II, RI) => {
        const sI = II.readBits(2),
          WI = II.readBits(1),
          QI = II.readBits(5);
        let TI = 0;
        for (let lI = 0; lI < 32; lI++) TI = TI << 1 | II.readBits(1);
        const eI = new Uint8Array(6);
        for (let lI = 0; lI < 6; lI++) eI[lI] = II.readBits(8);
        const gI = II.readBits(8),
          MI = [],
          OI = [];
        for (let lI = 0; lI < RI; lI++) MI.push(II.readBits(1)), OI.push(II.readBits(1));
        if (RI > 0)
          for (let lI = RI; lI < 8; lI++) II.skipBits(2);
        for (let lI = 0; lI < RI; lI++) MI[lI] && II.skipBits(88), OI[lI] && II.skipBits(8);
        return {
          general_profile_space: sI,
          general_tier_flag: WI,
          general_profile_idc: QI,
          general_profile_compatibility_flags: TI,
          general_constraint_indicator_flags: eI,
          general_level_idc: gI
        }
      },
      jI = II => {
        for (let RI = 0; RI < 4; RI++)
          for (let sI = 0; sI < (3 === RI ? 2 : 6); sI++) {
            if (II.readBits(1)) {
              const sI = Math.min(64, 1 << 4 + (RI << 1));
              RI > 1 && (0, QI.Mc)(II);
              for (let RI = 0; RI < sI; RI++)(0, QI.Mc)(II)
            } else(0, QI.Jc)(II)
          }
      },
      nI = (II, RI) => {
        const sI = [];
        for (let WI = 0; WI < RI; WI++) sI[WI] = ZI(II, WI, RI, sI)
      },
      ZI = (II, RI, sI, WI) => {
        let TI = 0,
          eI = 0,
          gI = 0;
        if (0 !== RI && (eI = II.readBits(1)), eI) {
          if (RI === sI) {
            gI = RI - ((0, QI.Jc)(II) + 1)
          } else gI = RI - 1;
          II.readBits(1), (0, QI.Jc)(II);
          const eI = WI[gI] ?? 0;
          for (let RI = 0; RI <= eI; RI++) {
            II.readBits(1) || II.readBits(1)
          }
          TI = WI[gI]
        } else {
          const RI = (0, QI.Jc)(II),
            sI = (0, QI.Jc)(II);
          for (let WI = 0; WI < RI; WI++)(0, QI.Jc)(II), II.readBits(1);
          for (let WI = 0; WI < sI; WI++)(0, QI.Jc)(II), II.readBits(1);
          TI = RI + sI
        }
        return TI
      },
      LI = (II, RI) => {
        let sI = 2,
          WI = 2,
          TI = 2,
          eI = 0,
          gI = 0,
          MI = {
            num: 1,
            den: 1
          };
        if (II.readBits(1)) {
          const RI = II.readBits(8);
          if (255 === RI) MI = {
            num: II.readBits(16),
            den: II.readBits(16)
          };
          else {
            const II = SI[RI];
            II && (MI = II)
          }
        }
        return II.readBits(1) && II.readBits(1), II.readBits(1) && (II.readBits(3), eI = II.readBits(1), II.readBits(1) && (sI = II.readBits(8), WI = II.readBits(8), TI = II.readBits(8))), II.readBits(1) && ((0, QI.Jc)(II), (0, QI.Jc)(II)), II.readBits(1), II.readBits(1), II.readBits(1), II.readBits(1) && ((0, QI.Jc)(II), (0, QI.Jc)(II), (0, QI.Jc)(II), (0, QI.Jc)(II)), II.readBits(1) && (II.readBits(32), II.readBits(32), II.readBits(1) && (0, QI.Jc)(II), II.readBits(1) && CI(II, !0, RI)), II.readBits(1) && (II.readBits(1), II.readBits(1), II.readBits(1), gI = (0, QI.Jc)(II), (0, QI.Jc)(II), (0, QI.Jc)(II), (0, QI.Jc)(II), (0, QI.Jc)(II)), {
          pixelAspectRatio: MI,
          colourPrimaries: sI,
          transferCharacteristics: WI,
          matrixCoefficients: TI,
          fullRangeFlag: eI,
          minSpatialSegmentationIdc: gI
        }
      },
      CI = (II, RI, sI) => {
        let WI = !1,
          TI = !1,
          eI = !1;
        RI && (WI = 1 === II.readBits(1), TI = 1 === II.readBits(1), (WI || TI) && (eI = 1 === II.readBits(1), eI && (II.readBits(8), II.readBits(5), II.readBits(1), II.readBits(5)), II.readBits(4), II.readBits(4), eI && II.readBits(4), II.readBits(5), II.readBits(5), II.readBits(5)));
        for (let gI = 0; gI <= sI; gI++) {
          let RI = !0;
          1 === II.readBits(1) || (RI = 1 === II.readBits(1));
          let sI = !1;
          RI ? (0, QI.Jc)(II) : sI = 1 === II.readBits(1);
          let gI = 1;
          if (!sI) {
            gI = (0, QI.Jc)(II) + 1
          }
          WI && FI(II, gI, eI), TI && FI(II, gI, eI)
        }
      },
      FI = (II, RI, sI) => {
        for (let WI = 0; WI < RI; WI++)(0, QI.Jc)(II), (0, QI.Jc)(II), sI && ((0, QI.Jc)(II), (0, QI.Jc)(II)), II.readBits(1)
      },
      iI = II => {
        const RI = [];
        RI.push(II.configurationVersion), RI.push((3 & II.generalProfileSpace) << 6 | (1 & II.generalTierFlag) << 5 | 31 & II.generalProfileIdc), RI.push(II.generalProfileCompatibilityFlags >>> 24 & 255), RI.push(II.generalProfileCompatibilityFlags >>> 16 & 255), RI.push(II.generalProfileCompatibilityFlags >>> 8 & 255), RI.push(255 & II.generalProfileCompatibilityFlags), RI.push(...II.generalConstraintIndicatorFlags), RI.push(255 & II.generalLevelIdc), RI.push(240 | II.minSpatialSegmentationIdc >> 8 & 15), RI.push(255 & II.minSpatialSegmentationIdc), RI.push(252 | 3 & II.parallelismType), RI.push(252 | 3 & II.chromaFormatIdc), RI.push(248 | 7 & II.bitDepthLumaMinus8), RI.push(248 | 7 & II.bitDepthChromaMinus8), RI.push(II.avgFrameRate >> 8 & 255), RI.push(255 & II.avgFrameRate), RI.push((3 & II.constantFrameRate) << 6 | (7 & II.numTemporalLayers) << 3 | (1 & II.temporalIdNested) << 2 | 3 & II.lengthSizeMinusOne), RI.push(255 & II.arrays.length);
        for (const sI of II.arrays) {
          RI.push((1 & sI.arrayCompleteness) << 7 | 63 & sI.nalUnitType), RI.push(sI.nalUnits.length >> 8 & 255), RI.push(255 & sI.nalUnits.length);
          for (const II of sI.nalUnits) {
            RI.push(II.length >> 8 & 255), RI.push(255 & II.length);
            for (let sI = 0; sI < II.length; sI++) RI.push(II[sI])
          }
        }
        return new Uint8Array(RI)
      },
      mI = II => {
        try {
          const RI = (0, QI.qd)(II);
          let sI = 0;
          const WI = RI.getUint8(sI++),
            TI = RI.getUint8(sI++),
            eI = TI >> 6 & 3,
            gI = TI >> 5 & 1,
            MI = 31 & TI,
            OI = RI.getUint32(sI, !1);
          sI += 4;
          const lI = II.subarray(sI, sI + 6);
          sI += 6;
          const AI = RI.getUint8(sI++),
            cI = (15 & RI.getUint8(sI++)) << 8 | RI.getUint8(sI++),
            zI = 3 & RI.getUint8(sI++),
            JI = 3 & RI.getUint8(sI++),
            qI = 7 & RI.getUint8(sI++),
            XI = 7 & RI.getUint8(sI++),
            wI = RI.getUint16(sI, !1);
          sI += 2;
          const EI = RI.getUint8(sI++),
            kI = EI >> 6 & 3,
            bI = EI >> 3 & 7,
            xI = EI >> 2 & 1,
            SI = 3 & EI,
            HI = RI.getUint8(sI++),
            pI = [];
          for (let QI = 0; QI < HI; QI++) {
            const WI = RI.getUint8(sI++),
              QI = WI >> 7 & 1,
              TI = 63 & WI,
              eI = RI.getUint16(sI, !1);
            sI += 2;
            const gI = [];
            for (let MI = 0; MI < eI; MI++) {
              const WI = RI.getUint16(sI, !1);
              sI += 2, gI.push(II.subarray(sI, sI + WI)), sI += WI
            }
            pI.push({
              arrayCompleteness: QI,
              nalUnitType: TI,
              nalUnits: gI
            })
          }
          return {
            configurationVersion: WI,
            generalProfileSpace: eI,
            generalTierFlag: gI,
            generalProfileIdc: MI,
            generalProfileCompatibilityFlags: OI,
            generalConstraintIndicatorFlags: lI,
            generalLevelIdc: AI,
            minSpatialSegmentationIdc: cI,
            parallelismType: zI,
            chromaFormatIdc: JI,
            bitDepthLumaMinus8: qI,
            bitDepthChromaMinus8: XI,
            avgFrameRate: wI,
            constantFrameRate: kI,
            numTemporalLayers: bI,
            temporalIdNested: xI,
            lengthSizeMinusOne: SI,
            arrays: pI
          }
        } catch (RI) {
          return TI.e._error("Error deserializing HEVC Decoder Configuration Record:", RI), null
        }
      };
    var VI;
    ! function(II) {
      II[II.audAllowed = 0] = "audAllowed", II[II.beforeFirstVcl = 1] = "beforeFirstVcl", II[II.afterFirstVcl = 2] = "afterFirstVcl", II[II.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", II[II.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(VI || (VI = {}));
    const DI = {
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
      BI = II => {
        const RI = new lI.e(II);
        if (2 !== RI.readBits(2)) return null;
        const sI = RI.readBits(1),
          TI = (RI.readBits(1) << 1) + sI;
        3 === TI && RI.skipBits(1);
        if (1 === RI.readBits(1)) return null;
        if (0 !== RI.readBits(1)) return null;
        RI.skipBits(2);
        if (4817730 !== RI.readBits(24)) return null;
        let eI = 8;
        if (TI >= 2) {
          eI = RI.readBits(1) ? 12 : 10
        }
        const gI = RI.readBits(3);
        let MI = 0,
          OI = 0;
        if (7 !== gI) {
          if (OI = RI.readBits(1), 1 === TI || 3 === TI) {
            const II = RI.readBits(1),
              sI = RI.readBits(1);
            MI = II || sI ? II && !sI ? 2 : 1 : 3, RI.skipBits(1)
          } else MI = 1
        } else MI = 3, OI = 1;
        const AI = (RI.readBits(16) + 1) * (RI.readBits(16) + 1);
        let cI = (0, QI.pc)(WI.z).level;
        for (const QI of WI.z)
          if (AI <= QI.maxPictureSize) {
            cI = QI.level;
            break
          } const zI = DI[gI];
        return {
          profile: TI,
          level: cI,
          bitDepth: eI,
          chromaSubsampling: MI,
          videoFullRangeFlag: OI,
          colourPrimaries: zI?.colourPrimaries ?? 2,
          transferCharacteristics: zI?.transferCharacteristics ?? 2,
          matrixCoefficients: zI?.matrixCoefficients ?? 2
        }
      },
      tI = function*(II) {
        const RI = new lI.e(II),
          sI = () => {
            let II = 0;
            for (let sI = 0; sI < 8; sI++) {
              const WI = RI.readAlignedByte();
              if (II += (127 & WI) * 2 ** (7 * sI), !(128 & WI)) break;
              if (7 === sI && 128 & WI) return null
            }
            return II > 2 ** 32 - 1 ? null : II
          };
        for (; RI.getBitsLeft() >= 8;) {
          RI.skipBits(1);
          const WI = RI.readBits(4),
            TI = RI.readBits(1),
            eI = RI.readBits(1);
          let gI;
          if (RI.skipBits(1), TI && RI.skipBits(8), eI) {
            const II = sI();
            if (null === II) return;
            gI = II
          } else gI = Math.floor(RI.getBitsLeft() / 8);
          (0, QI.M)(RI.pos % 8 === 0), yield {
            type: WI,
            data: II.subarray(RI.pos / 8, RI.pos / 8 + gI)
          }, RI.skipBits(8 * gI)
        }
      },
      fI = II => {
        for (const {
            type: RI,
            data: sI
          }
          of tI(II)) {
          if (1 !== RI) continue;
          const II = new lI.e(sI),
            WI = II.readBits(3),
            QI = (II.readBits(1), II.readBits(1));
          let TI = 0,
            eI = 0,
            gI = 0;
          if (QI) TI = II.readBits(5);
          else {
            let RI = 0;
            if (II.readBits(1)) {
              II.skipBits(32), II.skipBits(32);
              if (II.readBits(1)) {
                let RI = 0;
                for (; RI < 32 && !II.readBits(1);) RI++;
                RI < 32 && II.skipBits(RI)
              }
              RI = II.readBits(1), RI && (gI = II.readBits(5), II.skipBits(32), II.skipBits(5), II.skipBits(5))
            }
            const sI = II.readBits(1),
              WI = II.readBits(5);
            for (let QI = 0; QI <= WI; QI++) {
              II.skipBits(12);
              const WI = II.readBits(5);
              if (0 === QI && (TI = WI), WI > 7) {
                const RI = II.readBits(1);
                0 === QI && (eI = RI)
              }
              if (RI) {
                if (II.readBits(1)) {
                  const RI = gI + 1;
                  II.skipBits(RI), II.skipBits(RI), II.skipBits(1)
                }
              }
              if (sI) {
                II.readBits(1) && II.skipBits(4)
              }
            }
          }
          const MI = II.readBits(4),
            OI = II.readBits(4),
            AI = MI + 1;
          II.skipBits(AI);
          const cI = OI + 1;
          II.skipBits(cI);
          let zI = 0;
          if (zI = QI ? 0 : II.readBits(1), zI && (II.skipBits(4), II.skipBits(3)), II.skipBits(1), II.skipBits(1), II.skipBits(1), !QI) {
            II.skipBits(1), II.skipBits(1), II.skipBits(1), II.skipBits(1);
            const RI = II.readBits(1);
            RI && (II.skipBits(1), II.skipBits(1));
            let sI = 0;
            if (sI = II.readBits(1) ? 2 : II.readBits(1), sI > 0) {
              II.readBits(1) || II.skipBits(1)
            }
            RI && II.skipBits(3)
          }
          II.skipBits(1), II.skipBits(1), II.skipBits(1);
          const JI = II.readBits(1);
          let qI = 8;
          if (2 === WI && JI) {
            qI = II.readBits(1) ? 12 : 10
          } else WI <= 2 && (qI = JI ? 10 : 8);
          let XI = 0;
          1 !== WI && (XI = II.readBits(1));
          let wI = 2,
            EI = 2,
            kI = 2;
          II.readBits(1) && (wI = II.readBits(8), EI = II.readBits(8), kI = II.readBits(8));
          let bI = 0,
            xI = 1,
            SI = 1,
            HI = 0;
          return XI ? bI = II.readBits(1) : 1 === wI && 13 === EI && 0 === kI ? (bI = 1, xI = 0, SI = 0) : (bI = II.readBits(1), 0 === WI ? (xI = 1, SI = 1) : 1 === WI ? (xI = 0, SI = 0) : 12 === qI ? (xI = II.readBits(1), SI = xI ? II.readBits(1) : 0) : (xI = 1, SI = 0), xI && SI && (HI = II.readBits(2))), {
            profile: WI,
            level: TI,
            tier: eI,
            bitDepth: qI,
            monochrome: XI,
            chromaSubsamplingX: xI,
            chromaSubsamplingY: SI,
            chromaSamplePosition: HI,
            videoFullRangeFlag: bI,
            colourPrimaries: wI,
            transferCharacteristics: EI,
            matrixCoefficients: kI
          }
        }
        return null
      },
      YI = II => 2 !== II.colourPrimaries || 2 !== II.transferCharacteristics || 2 !== II.matrixCoefficients,
      UI = II => {
        const RI = (0, QI.qd)(II),
          sI = RI.getUint8(9),
          WI = RI.getUint16(10, !0),
          TI = RI.getUint32(12, !0),
          eI = RI.getInt16(16, !0),
          gI = RI.getUint8(18);
        let MI = null;
        return gI && (MI = II.subarray(19, 21 + sI)), {
          outputChannelCount: sI,
          preSkip: WI,
          inputSampleRate: TI,
          outputGain: eI,
          channelMappingFamily: gI,
          channelMappingTable: MI
        }
      },
      GI = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      uI = II => {
        const RI = II[0] >> 3,
          sI = 3 & II[0];
        let WI;
        return WI = 0 === sI ? 1 : 1 === sI || 2 === sI ? 2 : 63 & II[1], {
          durationInSamples: GI[RI] * WI
        }
      },
      NI = II => {
        if (II.length < 7) throw new Error("Setup header is too short.");
        if (5 !== II[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...II.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const RI = II.length,
          sI = new Uint8Array(RI);
        for (let lI = 0; lI < RI; lI++) sI[lI] = II[RI - 1 - lI];
        const WI = new lI.e(sI);
        let QI = 0;
        for (; WI.getBitsLeft() > 97;)
          if (1 === WI.readBits(1)) {
            QI = WI.pos;
            break
          } if (0 === QI) throw new Error("Invalid Setup header: framing bit not found.");
        let TI = 0,
          eI = !1,
          gI = 0;
        for (; WI.getBitsLeft() >= 97;) {
          const II = WI.pos,
            RI = WI.readBits(8),
            sI = WI.readBits(16),
            QI = WI.readBits(16);
          if (RI > 63 || 0 !== sI || 0 !== QI) {
            WI.pos = II;
            break
          }
          if (WI.skipBits(1), TI++, TI > 64) break;
          WI.clone().readBits(6) + 1 === TI && (eI = !0, gI = TI)
        }
        if (!eI) throw new Error("Invalid Setup header: mode header not found.");
        if (gI > 63) throw new Error(`Unsupported mode count: ${gI}.`);
        const MI = gI;
        WI.pos = 0, WI.skipBits(QI);
        const OI = Array(MI).fill(0);
        for (let lI = MI - 1; lI >= 0; lI--) WI.skipBits(40), OI[lI] = WI.readBits(1);
        return {
          modeBlockflags: OI
        }
      },
      aI = (II, RI, sI) => {
        switch (II) {
          case "avc":
            for (const II of ((II, RI) => {
                if (RI.description) {
                  const sI = 3 & (0, QI.td)(RI.description)[4];
                  return zI(II, sI + 1)
                }
                return cI(II)
              })(sI, RI)) {
              const RI = sI[II.offset],
                WI = JI(RI);
              if (WI >= MI.NON_IDR_SLICE && WI <= MI.SLICE_DPC) return "delta";
              if (WI === MI.IDR) return "key";
              if (WI === MI.SEI && !(0, QI.Gb)()) {
                const RI = sI.subarray(II.offset, II.offset + II.length),
                  WI = qI(RI);
                let TI = 1;
                do {
                  let II = 0;
                  for (;;) {
                    const RI = WI[TI++];
                    if (void 0 === RI) break;
                    if (II += RI, RI < 255) break
                  }
                  let RI = 0;
                  for (;;) {
                    const II = WI[TI++];
                    if (void 0 === II) break;
                    if (RI += II, II < 255) break
                  }
                  if (II === 6) {
                    const II = new lI.e(WI);
                    II.pos = 8 * TI;
                    const RI = (0, QI.Jc)(II),
                      sI = II.readBits(1);
                    if (0 === RI && 1 === sI) return "key"
                  }
                  TI += RI
                } while (TI < WI.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const II of vI(sI, RI)) {
              const RI = KI(sI[II.offset]);
              if (RI < OI.BLA_W_LP) return "delta";
              if (RI <= OI.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & sI[0]) ? "key" : "delta";
          case "vp9": {
            const II = new lI.e(sI);
            if (2 !== II.readBits(2)) return null;
            const RI = II.readBits(1);
            3 === (II.readBits(1) << 1) + RI && II.skipBits(1);
            if (II.readBits(1)) return null;
            return 0 === II.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let II = !1;
            for (const {
                type: RI,
                data: WI
              }
              of tI(sI))
              if (1 === RI) {
                const RI = new lI.e(WI);
                RI.skipBits(4), II = !!RI.readBits(1)
              } else if (3 === RI || 6 === RI || 7 === RI) {
              if (II) return "key";
              const RI = new lI.e(WI);
              if (RI.readBits(1)) return null;
              return 0 === RI.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, QI.I)(II), (0, QI.M)(!1)
        }
      };
    var oI;
    ! function(II) {
      II[II.STREAMINFO = 0] = "STREAMINFO", II[II.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", II[II.PICTURE = 6] = "PICTURE"
    }(oI || (oI = {}));
    const PI = (II, RI, sI) => {
        const WI = [II],
          TI = QI.od.encode(AI.b);
        let eI = new Uint8Array(4 + TI.length),
          gI = new DataView(eI.buffer);
        gI.setUint32(0, TI.length, !0), eI.set(TI, 4), WI.push(eI);
        const MI = [],
          OI = (II, RI) => {
            const sI = `${II}=${RI}`,
              TI = QI.od.encode(sI);
            eI = new Uint8Array(4 + TI.length), gI = new DataView(eI.buffer), gI.setUint32(0, TI.length, !0), eI.set(TI, 4), WI.push(eI), MI.push(II)
          };
        for (const {
            key: AI,
            value: qI
          }
          of(0, QI.lc)(RI)) switch (AI) {
          case "title":
            OI("TITLE", qI);
            break;
          case "description":
            OI("DESCRIPTION", qI);
            break;
          case "artist":
            OI("ARTIST", qI);
            break;
          case "album":
            OI("ALBUM", qI);
            break;
          case "albumArtist":
            OI("ALBUMARTIST", qI);
            break;
          case "genre":
            OI("GENRE", qI);
            break;
          case "date":
            OI("DATE", qI.toISOString().slice(0, 10));
            break;
          case "comment":
            OI("COMMENT", qI);
            break;
          case "lyrics":
            OI("LYRICS", qI);
            break;
          case "trackNumber":
            OI("TRACKNUMBER", qI.toString());
            break;
          case "tracksTotal":
            OI("TRACKTOTAL", qI.toString());
            break;
          case "discNumber":
            OI("DISCNUMBER", qI.toString());
            break;
          case "discsTotal":
            OI("DISCTOTAL", qI.toString());
            break;
          case "beatsPerMinute":
            OI("BPM", qI.toString());
            break;
          case "images":
            if (!sI) break;
            for (const II of qI) {
              const RI = "coverFront" === II.kind ? 3 : "coverBack" === II.kind ? 4 : 0,
                sI = new Uint8Array(II.mimeType.length);
              for (let QI = 0; QI < II.mimeType.length; QI++) sI[QI] = II.mimeType.charCodeAt(QI);
              const WI = QI.od.encode(II.description ?? ""),
                TI = new Uint8Array(8 + sI.length + 4 + WI.length + 16 + 4 + II.data.length),
                eI = (0, QI.qd)(TI);
              eI.setUint32(0, RI, !1), eI.setUint32(4, sI.length, !1), TI.set(sI, 8), eI.setUint32(8 + sI.length, WI.length, !1), TI.set(WI, 12 + sI.length), eI.setUint32(28 + sI.length + WI.length, II.data.length, !1), TI.set(II.data, 32 + sI.length + WI.length);
              OI("METADATA_BLOCK_PICTURE", (0, QI.Q)(TI))
            }
            break;
          case "raw":
            break;
          default:
            (0, QI.I)(AI)
        }
        if (RI.raw)
          for (const QI in RI.raw) {
            const II = RI.raw[QI] ?? RI.raw[QI.toLowerCase()];
            if ("vendor" !== QI && null != II && !MI.includes(QI))
              if ("string" === typeof II) OI(QI, II);
              else if (Array.isArray(II)) {
              if (II.every((II => "string" === typeof II)))
                for (const RI of II) OI(QI, RI)
            }
          }
        const lI = new Uint8Array(4);
        (0, QI.qd)(lI).setUint32(0, MI.length, !0), WI.splice(2, 0, lI);
        const cI = WI.reduce(((II, RI) => II + RI.length), 0),
          zI = new Uint8Array(cI);
        let JI = 0;
        for (const QI of WI) zI.set(QI, JI), JI += QI.length;
        return zI
      },
      yI = II => {
        if (II.length < 7) return null;
        if (11 !== II[0] || 119 !== II[1]) return null;
        const RI = new lI.e(II);
        RI.skipBits(16), RI.skipBits(16);
        const sI = RI.readBits(2);
        if (3 === sI) return null;
        const WI = RI.readBits(6),
          QI = RI.readBits(5);
        if (QI > 8) return null;
        const TI = RI.readBits(3),
          eI = RI.readBits(3);
        0 !== (1 & eI) && 1 !== eI && RI.skipBits(2), 0 !== (4 & eI) && RI.skipBits(2), 2 === eI && RI.skipBits(2);
        return {
          fscod: sI,
          bsid: QI,
          bsmod: TI,
          acmod: eI,
          lfeon: RI.readBits(1),
          bitRateCode: Math.floor(WI / 2)
        }
      },
      hI = new Uint8Array([5, 4, 65, 67, 45, 51]),
      IR = new Uint8Array([5, 4, 69, 65, 67, 51]),
      RR = [1, 2, 3, 6],
      sR = II => {
        if (II.length < 6) return null;
        if (11 !== II[0] || 119 !== II[1]) return null;
        const RI = new lI.e(II);
        RI.skipBits(16);
        const sI = RI.readBits(2);
        if (RI.skipBits(3), 0 !== sI && 2 !== sI) return null;
        const WI = RI.readBits(11),
          QI = RI.readBits(2);
        let TI, MI = 0;
        3 === QI ? (MI = RI.readBits(2), TI = 3) : TI = RI.readBits(2);
        const OI = RI.readBits(3),
          AI = RI.readBits(1),
          cI = RI.readBits(5);
        if (cI < 11 || cI > 16) return null;
        const zI = RR[TI];
        let JI;
        JI = QI < 3 ? eI[QI] / 1e3 : gI[MI] / 1e3;
        return {
          dataRate: Math.round((WI + 1) * JI / (16 * zI)),
          substreams: [{
            fscod: QI,
            fscod2: MI,
            bsid: cI,
            bsmod: 0,
            acmod: OI,
            lfeon: AI,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      WR = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      QR = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      TR = [16, 16, 20, 20, 0, 24, 24, 0],
      eR = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      gR = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      MR = [32e3, 44100, 48e3, 0],
      OR = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      lR = [512, 1024, 2048, 4096],
      AR = II => {
        const RI = cR(II),
          sI = (0, QI.qd)(II);
        let WI = RI ? 4 * Math.ceil(RI.frameSize / 4) : 0,
          TI = null;
        for (; WI + 4 <= II.length && 1683496997 === sI.getUint32(WI);) {
          const RI = zR(II.subarray(WI));
          if (!RI) break;
          TI ??= RI, WI += RI.frameSize
        }
        if (RI) return {
          frameSize: TI ? WI : RI.frameSize,
          sampleRate: RI.sampleRate,
          numberOfChannels: RI.numberOfChannels,
          sampleCount: RI.sampleCount,
          channelLayout: RI.channelLayout,
          pcmResolution: RI.pcmResolution,
          bitRate: RI.bitRate,
          core: RI,
          hasExtensions: null !== TI
        };
        if (!TI?.asset) return null;
        const {
          asset: eI
        } = TI;
        return {
          frameSize: WI,
          sampleRate: eI.sampleRate,
          numberOfChannels: eI.numberOfChannels,
          sampleCount: eI.sampleCount,
          channelLayout: eI.channelLayout,
          pcmResolution: eI.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      cR = II => {
        if (II.length < 18) return null;
        if (127 !== II[0] || 254 !== II[1] || 128 !== II[2] || 1 !== II[3]) return null;
        const RI = new lI.e(II);
        if (RI.skipBits(32), RI.skipBits(1), 31 !== RI.readBits(5)) return null;
        const sI = RI.readBits(1),
          WI = RI.readBits(7) + 1;
        if (WI % 8 !== 0) return null;
        const QI = RI.readBits(14) + 1;
        if (QI < 96) return null;
        const TI = RI.readBits(6);
        if (TI >= eR.length) return null;
        const eI = WR[RI.readBits(4)];
        if (0 === eI) return null;
        const gI = QR[RI.readBits(5)];
        if (0 !== RI.readBits(1)) return null;
        RI.skipBits(4), RI.skipBits(5);
        const MI = RI.readBits(2);
        if (3 === MI) return null;
        RI.skipBits(1), sI && RI.skipBits(16), RI.skipBits(7);
        const OI = TR[RI.readBits(3)];
        if (0 === OI) return null;
        const AI = 0 !== MI;
        return {
          frameSize: QI,
          sampleRate: eI,
          numberOfChannels: eR[TI] + (AI ? 1 : 0),
          sampleCount: 32 * WI,
          channelLayout: gR[TI] | (AI ? 8 : 0),
          amode: TI,
          lfePresent: AI,
          bitRate: gI,
          pcmResolution: OI
        }
      },
      zR = II => {
        if (II.length < 10) return null;
        if (100 !== II[0] || 88 !== II[1] || 32 !== II[2] || 37 !== II[3]) return null;
        const RI = new lI.e(II);
        RI.skipBits(32), RI.skipBits(8);
        const sI = RI.readBits(2),
          WI = RI.readBits(1),
          TI = 8 + 4 * WI,
          eI = 16 + 4 * WI;
        RI.skipBits(TI);
        const gI = RI.readBits(eI) + 1,
          MI = {
            frameSize: gI,
            asset: null
          };
        if (!RI.readBits(1)) return MI;
        const OI = MR[RI.readBits(2)],
          AI = 512 * (RI.readBits(3) + 1);
        RI.readBits(1) && RI.skipBits(36);
        const cI = RI.readBits(3) + 1,
          zI = RI.readBits(3) + 1,
          JI = [];
        for (let QI = 0; QI < cI; QI++) JI.push(RI.readBits(sI + 1));
        for (const lI of JI) RI.skipBits(8 * (0, QI.Fc)(lI));
        if (RI.readBits(1)) {
          RI.skipBits(2);
          const II = RI.readBits(2) + 1 << 2,
            sI = RI.readBits(2) + 1;
          RI.skipBits(sI * II)
        }
        for (let QI = 0; QI < zI; QI++) RI.skipBits(eI);
        RI.skipBits(9), RI.skipBits(3), RI.readBits(1) && RI.skipBits(4), RI.readBits(1) && RI.skipBits(24), RI.readBits(1) && RI.skipBits(8 * (RI.readBits(10) + 1));
        const qI = RI.readBits(5) + 1,
          XI = OR[RI.readBits(4)],
          wI = RI.readBits(8) + 1;
        let EI = 0;
        if (RI.readBits(1) && (wI > 2 && RI.skipBits(1), wI > 6 && RI.skipBits(1), RI.readBits(1))) {
          const II = RI.readBits(2) + 1 << 2;
          EI = RI.readBits(II)
        }
        return 0 === OI || RI.getBitsLeft() < 0 ? MI : {
          frameSize: gI,
          asset: {
            sampleRate: XI,
            numberOfChannels: wI,
            sampleCount: Math.round(AI * XI / OI),
            channelLayout: EI,
            pcmResolution: qI
          }
        }
      },
      JR = II => {
        const RI = new Uint8Array(20),
          sI = (0, QI.qd)(RI);
        sI.setUint32(0, II.sampleRate), sI.setUint32(4, II.bitRate), sI.setUint32(8, II.bitRate), RI[12] = II.pcmResolution;
        const WI = II.core && !II.hasExtensions ? 1 : 0,
          TI = new lI.e(RI);
        return TI.seekToByte(13), TI.writeBits(2, Math.max(lR.indexOf(II.sampleCount), 0)), TI.writeBits(5, WI), TI.writeBits(1, II.core?.lfePresent ? 1 : 0), TI.writeBits(6, II.core?.amode ?? 0), TI.writeBits(14, II.core ? II.core.frameSize - 1 : 0), TI.writeBits(1, 0), TI.writeBits(3, 0), TI.writeBits(16, II.channelLayout), TI.writeBits(1, 0), TI.writeBits(1, 0), TI.writeBits(1, 0), TI.writeBits(5, 0), RI
      }
  },
  43215: (II, RI, sI) => {
    sI.d(RI, {
      B: () => HI,
      D: () => kI,
      G: () => SI,
      I: () => xI,
      K: () => bI,
      M: () => jI,
      P: () => dI,
      R: () => rI,
      V: () => KI,
      Z: () => VI,
      ab: () => DI,
      cb: () => iI,
      e: () => MI,
      i: () => lI,
      m: () => gI,
      q: () => pI,
      t: () => eI,
      u: () => OI,
      w: () => TI,
      z: () => cI
    });
    var WI = sI(43219),
      QI = sI(43200);
    const TI = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      eI = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      gI = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      MI = [...gI, ...eI],
      OI = ["webvtt"],
      lI = [{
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
      AI = [{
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
      cI = [{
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
      zI = [{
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
      JI = ".01.01.01.01.00",
      qI = ".0.110.01.01.01.0",
      XI = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      wI = ["dtsc", "dtsh", "dtsl", "dtse"],
      EI = [{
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
      kI = (II, RI, sI, WI, TI) => {
        if ("avc" === II) {
          const II = 100,
            TI = Math.ceil(RI / 16) * Math.ceil(sI / 16),
            eI = lI.find((II => TI <= II.maxMacroblocks && WI <= II.maxBitrate)) ?? (0, QI.pc)(lI),
            gI = eI ? eI.level : 0;
          return `avc1.${II.toString(16).padStart(2,"0")}${"00"}${gI.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === II) {
          const II = "",
            TI = 1,
            eI = "6",
            gI = RI * sI,
            MI = AI.find((II => gI <= II.maxPictureSize && WI <= II.maxBitrate)) ?? (0, QI.pc)(AI),
            OI = "B0";
          return `hev1.${II}${TI}.${eI}.${MI.tier}${MI.level}.${OI}`
        }
        if ("vp8" === II) return "vp8";
        if ("vp9" === II) {
          const II = RI * sI,
            TI = "08";
          return `vp09.${"00"}.${(cI.find((RI=>II<=RI.maxPictureSize&&WI<=RI.maxBitrate))??(0,QI.pc)(cI)).level.toString().padStart(2,"0")}.${TI}`
        }
        if ("av1" === II) {
          const II = 0,
            TI = RI * sI,
            eI = zI.find((II => TI <= II.maxPictureSize && WI <= II.maxBitrate)) ?? (0, QI.pc)(zI),
            gI = "08";
          return `av01.${II}.${eI.level.toString().padStart(2,"0")}${eI.tier}.${gI}`
        }
        if ("prores" === II) {
          const II = 2073600,
            QI = Math.pow(RI * sI / II, .95),
            eI = EI.filter((II => II.alpha === TI));
          let gI = eI[0].fourCc,
            MI = 1 / 0;
          for (const {
              fourCc: RI,
              bitrate: sI
            }
            of eI) {
            const II = Math.abs(sI * QI - WI);
            II < MI && (MI = II, gI = RI)
          }
          return gI
        }
        throw (0, QI.I)(II), new TypeError(`Unhandled codec '${String(II)}'.`)
      },
      bI = II => {
        const RI = II.split(".");
        return [1, 1, Number(RI[1]), 2, 1, Number(RI[2]), 3, 1, Number(RI[3]), 4, 1, RI[4] ? Number(RI[4]) : 1]
      },
      xI = II => {
        const RI = II.split("."),
          sI = Number(RI[1]),
          WI = RI[2],
          QI = (sI << 5) + Number(WI.slice(0, -1)),
          TI = "H" === WI.slice(-1) ? 1 : 0,
          eI = Number(RI[3]);
        return [129, QI, (TI << 7) + ((8 === eI ? 0 : 1) << 6) + ((12 === eI ? 1 : 0) << 5) + ((RI[4] ? Number(RI[4]) : 0) << 4) + ((RI[5] ? Number(RI[5][0]) : 1) << 3) + ((RI[5] ? Number(RI[5][1]) : 1) << 2) + (RI[5] ? Number(RI[5][2]) : 0), 0]
      },
      SI = II => {
        const {
          codec: RI,
          codecDescription: sI,
          colorSpace: TI,
          avcCodecInfo: eI,
          hevcCodecInfo: gI,
          vp9CodecInfo: MI,
          av1CodecInfo: OI,
          proresFormat: lI
        } = II;
        if ("avc" === RI) {
          if ((0, QI.M)(null !== II.avcType), eI) {
            const RI = new Uint8Array([eI.avcProfileIndication, eI.profileCompatibility, eI.avcLevelIndication]);
            return `avc${II.avcType}.${(0,QI.U)(RI)}`
          }
          if (!sI || sI.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${II.avcType}.${(0,QI.U)(sI.subarray(1,4))}`
        }
        if ("hevc" === RI) {
          let II, RI, WI, TI, eI, MI;
          if (gI) II = gI.generalProfileSpace, RI = gI.generalProfileIdc, WI = (0, QI.Nc)(gI.generalProfileCompatibilityFlags), TI = gI.generalTierFlag, eI = gI.generalLevelIdc, MI = [...gI.generalConstraintIndicatorFlags];
          else {
            if (!sI || sI.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const gI = (0, QI.qd)(sI),
              OI = gI.getUint8(1);
            II = OI >> 6 & 3, RI = 31 & OI, WI = (0, QI.Nc)(gI.getUint32(2)), TI = OI >> 5 & 1, eI = gI.getUint8(12), MI = [];
            for (let II = 0; II < 6; II++) MI.push(gI.getUint8(6 + II))
          }
          let OI = "hev1.";
          for (OI += ["", "A", "B", "C"][II] + RI, OI += ".", OI += WI.toString(16).toUpperCase(), OI += ".", OI += 0 === TI ? "L" : "H", OI += eI; MI.length > 0 && 0 === MI[MI.length - 1];) MI.pop();
          return MI.length > 0 && (OI += ".", OI += MI.map((II => II.toString(16).toUpperCase())).join(".")), OI
        }
        if ("vp8" === RI) return "vp8";
        if ("vp9" === RI) {
          if (!MI) {
            const RI = II.width * II.height;
            let sI = (0, QI.pc)(cI).level;
            for (const II of cI)
              if (RI <= II.maxPictureSize) {
                sI = II.level;
                break
              } return `vp09.00.${sI.toString().padStart(2,"0")}.08`
          }
          let RI = `vp09.${MI.profile.toString().padStart(2,"0")}.${MI.level.toString().padStart(2,"0")}.${MI.bitDepth.toString().padStart(2,"0")}.${MI.chromaSubsampling.toString().padStart(2,"0")}`;
          return RI += `.${MI.colourPrimaries.toString().padStart(2,"0")}.${MI.transferCharacteristics.toString().padStart(2,"0")}.${MI.matrixCoefficients.toString().padStart(2,"0")}.${MI.videoFullRangeFlag.toString().padStart(2,"0")}`, RI.endsWith(JI) && (RI = RI.slice(0, -15)), RI
        }
        if ("av1" === RI) {
          if (!OI) {
            const RI = II.width * II.height;
            let sI = (0, QI.pc)(cI).level;
            for (const II of cI)
              if (RI <= II.maxPictureSize) {
                sI = II.level;
                break
              } return `av01.0.${sI.toString().padStart(2,"0")}M.08`
          }
          const RI = OI.profile,
            sI = OI.level.toString().padStart(2, "0"),
            eI = OI.tier ? "H" : "M",
            gI = OI.bitDepth.toString().padStart(2, "0"),
            MI = OI.monochrome ? "1" : "0",
            lI = 100 * OI.chromaSubsamplingX + 10 * OI.chromaSubsamplingY + 1 * (OI.chromaSubsamplingX && OI.chromaSubsamplingY ? OI.chromaSamplePosition : 0);
          let AI, zI, JI, XI;
          (0, WI.k)(OI) ? (AI = OI.colourPrimaries, zI = OI.transferCharacteristics, JI = OI.matrixCoefficients, XI = OI.videoFullRangeFlag) : (AI = TI?.primaries ? QI.f[TI.primaries] : 1, zI = TI?.transfer ? QI.x[TI.transfer] : 1, JI = TI?.matrix ? QI.s[TI.matrix] : 1, XI = TI?.fullRange ? 1 : 0);
          let wI = `av01.${RI}.${sI}${eI}.${gI}`;
          return wI += `.${MI}.${lI.toString().padStart(3,"0")}`, wI += `.${AI.toString().padStart(2,"0")}`, wI += `.${zI.toString().padStart(2,"0")}`, wI += `.${JI.toString().padStart(2,"0")}`, wI += `.${XI}`, wI.endsWith(qI) && (wI = wI.slice(0, -17)), wI
        }
        if ("prores" === RI) return lI ?? "apch";
        throw null !== RI && (0, QI.I)(RI), new TypeError(`Unhandled codec '${RI}'.`)
      },
      HI = (II, RI, sI) => {
        if ("aac" === II) return RI >= 2 && sI <= 24e3 ? "mp4a.40.29" : sI <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === II) return "mp3";
        if ("opus" === II) return "opus";
        if ("vorbis" === II) return "vorbis";
        if ("flac" === II) return "flac";
        if ("ac3" === II) return "ac-3";
        if ("eac3" === II) return "ec-3";
        if ("dts" === II) return "dtsc";
        if (eI.includes(II)) return II;
        throw new TypeError(`Unhandled codec '${II}'.`)
      },
      pI = 48e3,
      vI = /^pcm-([usf])(\d+)(be)?$/,
      KI = II => {
        if ((0, QI.M)(eI.includes(II)), "ulaw" === II) return {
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
        const RI = vI.exec(II);
        let sI;
        (0, QI.M)(RI), sI = "u" === RI[1] ? "unsigned" : "s" === RI[1] ? "signed" : "float";
        return {
          dataType: sI,
          sampleSize: Number(RI[2]) / 8,
          littleEndian: "be" !== RI[3],
          silentValue: "pcm-u8" === II ? 128 : 0
        }
      },
      rI = II => II.startsWith("avc1") || II.startsWith("avc3") ? "avc" : II.startsWith("hev1") || II.startsWith("hvc1") ? "hevc" : "vp8" === II ? "vp8" : II.startsWith("vp09") ? "vp9" : II.startsWith("av01") ? "av1" : XI.includes(II) ? "prores" : "mp3" === II || "mp4a.69" === II || "mp4a.6B" === II || "mp4a.6b" === II || "mp4a.40.34" === II ? "mp3" : II.startsWith("mp4a.40.") || "mp4a.67" === II ? "aac" : "opus" === II || "Opus" === II ? "opus" : "vorbis" === II ? "vorbis" : "flac" === II ? "flac" : "ac-3" === II || "ac3" === II ? "ac3" : "ec-3" === II || "eac3" === II ? "eac3" : wI.includes(II) ? "dts" : "ulaw" === II ? "ulaw" : "alaw" === II ? "alaw" : vI.test(II) ? II : "webvtt" === II ? "webvtt" : null,
      dI = II => "avc" === II ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === II ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      jI = II => "aac" === II ? {
        aac: {
          format: "aac"
        }
      } : "opus" === II ? {
        opus: {
          format: "opus"
        }
      } : {},
      nI = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...XI],
      ZI = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      LI = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      CI = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      FI = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      iI = (II, RI) => {
        if (!II) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof II) throw new TypeError("Video chunk metadata must be an object.");
        if (!II.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof II.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof II.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!nI.some((RI => II.decoderConfig.codec.startsWith(RI)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(II.decoderConfig.codedWidth) || II.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(II.decoderConfig.codedHeight) || II.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== II.decoderConfig.displayAspectWidth && (!Number.isInteger(II.decoderConfig.displayAspectWidth) || II.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== II.decoderConfig.displayAspectHeight && (!Number.isInteger(II.decoderConfig.displayAspectHeight) || II.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== II.decoderConfig.displayAspectWidth !== (void 0 !== II.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== II.decoderConfig.description && !(0, QI.Eb)(II.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== II.decoderConfig.colorSpace) {
          const {
            colorSpace: RI
          } = II.decoderConfig;
          if ("object" !== typeof RI) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const sI = Object.keys(QI.f);
          if (null != RI.primaries && !sI.includes(RI.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${sI.join(", ")}.`);
          const WI = Object.keys(QI.x);
          if (null != RI.transfer && !WI.includes(RI.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${WI.join(", ")}.`);
          const TI = Object.keys(QI.s);
          if (null != RI.matrix && !TI.includes(RI.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${TI.join(", ")}.`);
          if (null != RI.fullRange && "boolean" !== typeof RI.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (II.decoderConfig.codec.startsWith("avc1") || II.decoderConfig.codec.startsWith("avc3")) {
          if (!ZI.test(II.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (II.decoderConfig.codec.startsWith("hev1") || II.decoderConfig.codec.startsWith("hvc1")) {
          if (!LI.test(II.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (II.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== II.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (II.decoderConfig.codec.startsWith("vp09")) {
          if (!CI.test(II.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (II.decoderConfig.codec.startsWith("av01")) {
          if (!FI.test(II.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (XI.some((RI => II.decoderConfig.codec.startsWith(RI))) && !XI.some((RI => II.decoderConfig.codec === RI))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${XI.join(", ")}.`);
        if (null !== RI && rI(II.decoderConfig.codec) !== RI) throw new TypeError(`Video chunk metadata decoder configuration codec string '${II.decoderConfig.codec}' does not fit to the track codec '${RI}'.`)
      },
      mI = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      VI = (II, RI) => {
        if (!II) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof II) throw new TypeError("Audio chunk metadata must be an object.");
        if (!II.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof II.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof II.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!mI.some((RI => II.decoderConfig.codec.startsWith(RI)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(II.decoderConfig.sampleRate) || II.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(II.decoderConfig.numberOfChannels) || II.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== II.decoderConfig.description && !(0, QI.Eb)(II.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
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
          const RI = 42;
          if (!II.decoderConfig.description || II.decoderConfig.description.byteLength < RI) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (II.decoderConfig.codec.startsWith("ac-3") || II.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== II.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (II.decoderConfig.codec.startsWith("ec-3") || II.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== II.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (II.decoderConfig.codec.startsWith("dts")) {
          if (!wI.includes(II.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${wI.join(", ")}.`)
        } else if ((II.decoderConfig.codec.startsWith("pcm") || II.decoderConfig.codec.startsWith("ulaw") || II.decoderConfig.codec.startsWith("alaw")) && !eI.includes(II.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${eI.join(", ")}).`);
        if (null !== RI && rI(II.decoderConfig.codec) !== RI) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${II.decoderConfig.codec}' does not fit to the track codec '${RI}'.`)
      },
      DI = II => {
        if (!II) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof II) throw new TypeError("Subtitle metadata must be an object.");
        if (!II.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof II.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof II.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43268: (II, RI, sI) => {
    sI.d(RI, {
      d: () => cI,
      h: () => AI,
      i: () => wI,
      j: () => MI,
      n: () => EI,
      o: () => OI,
      p: () => eI
    });
    var WI = sI(43215),
      QI = sI(43200),
      TI = sI(43270);
    new Map, new Map;
    const eI = II => {
        if (!II || "object" !== typeof II) throw new TypeError("Encoding config must be an object.");
        if (!WI.w.includes(II.codec)) throw new TypeError(`Invalid video codec '${II.codec}'. Must be one of: ${WI.w.join(", ")}.`);
        const RI = II.bitrate;
        if (void 0 === II.quality && void 0 === RI) throw new TypeError("config.quality must be provided.");
        if (void 0 !== II.quality && void 0 !== RI) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== II.quality && !(II.quality instanceof cI)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== RI && !(RI instanceof cI) && (!Number.isInteger(RI) || RI <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
          if (void 0 !== II.transform.crop && (0, TI.s)(II.transform.crop, "config.transform."), void 0 !== II.transform.process && "function" !== typeof II.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== II.transform.frameRate && (!Number.isFinite(II.transform.frameRate) || II.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== II.transform.force && "boolean" !== typeof II.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== II.onEncodedPacket && "function" !== typeof II.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== II.onEncoderConfig && "function" !== typeof II.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== II.onEncodedSample && "function" !== typeof II.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        gI(II.codec, II)
      },
      gI = (II, RI) => {
        if (!RI || "object" !== typeof RI) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== RI.alpha && !["discard", "keep"].includes(RI.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const sI = RI.bitrateMode;
        if (void 0 !== sI && !["constant", "variable"].includes(sI)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== RI.latencyMode && !["quality", "realtime"].includes(RI.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== RI.fullCodecString && "string" !== typeof RI.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== RI.fullCodecString && (0, WI.R)(RI.fullCodecString) !== II) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${II}).`);
        if (void 0 !== RI.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(RI.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== RI.scalabilityMode && "string" !== typeof RI.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== RI.contentHint && "string" !== typeof RI.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      MI = II => {
        const RI = II.bitrateMode,
          sI = II.quality._toVideoRateControl(II.codec, II.width, II.height, RI),
          TI = (RI, sI, QI) => ({
            codec: II.fullCodecString ?? (0, WI.D)(II.codec, II.width, II.height, QI, "keep" === II.alpha),
            width: II.width,
            height: II.height,
            displayWidth: II.squarePixelWidth,
            displayHeight: II.squarePixelHeight,
            bitrate: RI,
            bitrateMode: sI,
            alpha: II.alpha ?? "discard",
            framerate: II.framerate,
            latencyMode: II.latencyMode,
            hardwareAcceleration: II.hardwareAcceleration,
            scalabilityMode: II.scalabilityMode,
            contentHint: II.contentHint,
            ...(0, WI.P)(II.codec)
          }),
          eI = [];
        return null !== sI.quantizer && eI.push({
          config: TI(void 0, "quantizer", sI.bitrate),
          quantizer: sI.quantizer
        }), "quantizer" !== sI.bitrateMode && eI.push({
          config: TI(sI.bitrate, sI.bitrateMode, sI.bitrate),
          quantizer: null
        }), (0, QI.M)(eI.length > 0), eI
      },
      OI = II => {
        if (!II || "object" !== typeof II) throw new TypeError("Encoding config must be an object.");
        if (!WI.e.includes(II.codec)) throw new TypeError(`Invalid audio codec '${II.codec}'. Must be one of: ${WI.e.join(", ")}.`);
        const RI = II.bitrate;
        if (void 0 === II.quality && void 0 === RI && !WI.t.includes(II.codec) && "flac" !== II.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== II.quality && void 0 !== RI) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== II.quality && !(II.quality instanceof cI)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== RI && !(RI instanceof cI) && (!Number.isInteger(RI) || RI <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
        lI(II.codec, II)
      },
      lI = (II, RI) => {
        if (!RI || "object" !== typeof RI) throw new TypeError("Encoding options must be an object.");
        const sI = RI.bitrateMode;
        if (void 0 !== sI && !["constant", "variable"].includes(sI)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== RI.fullCodecString && "string" !== typeof RI.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== RI.fullCodecString && (0, WI.R)(RI.fullCodecString) !== II) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${II}).`)
      },
      AI = II => {
        const RI = II.bitrateMode;
        return {
          codec: II.fullCodecString ?? (0, WI.B)(II.codec, II.numberOfChannels, II.sampleRate),
          numberOfChannels: II.numberOfChannels,
          sampleRate: II.sampleRate,
          bitrate: II.quality?._toAudioBitrate(II.codec),
          bitrateMode: II.quality?._bitrateMode ?? RI,
          ...(0, WI.M)(II.codec)
        }
      };
    class cI {
      constructor(II) {
        if ("number" !== typeof II && "string" !== typeof II || (II = {
            quality: II
          }), !II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (void 0 !== II.bitrateMode && !["constant", "variable"].includes(II.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in II) {
          if ("string" === typeof II.quality ? !(II.quality in zI) : "number" !== typeof II.quality || Number.isNaN(II.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== II.preferBitrate && "boolean" !== typeof II.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in II || "quantizer" in II) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof II.quality ? zI[II.quality] : II.quality, this._preferBitrate = II.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== II.bitrate && (!Number.isInteger(II.bitrate) || II.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== II.quantizer && (!Number.isInteger(II.quantizer) || II.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === II.bitrate && void 0 === II.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in II) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = II.bitrate, this._quantizer = II.quantizer
        }
        this._bitrateMode = II.bitrateMode
      }
      _toVideoRateControl(II, RI, sI, WI) {
        const TI = JI[II];
        let eI, gI = null,
          MI = this._bitrateMode ?? WI ?? "variable";
        if (void 0 !== this._quantizer) {
          if (TI)
            if (this._quantizer < TI.min || this._quantizer > TI.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${II}'; must be between ${TI.min} and ${TI.max}.`)
            } else gI = this._quantizer, void 0 === this._bitrate && (MI = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${II}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && TI && !this._preferBitrate && ((0, QI.M)(void 0 !== this._quality), gI = (0, QI.ab)(Math.round((0, QI.rc)(TI.worst, TI.best, this._quality)), TI.min, TI.max));
        if (void 0 !== this._bitrate) eI = this._bitrate;
        else {
          let WI = this._quality;
          void 0 === WI && ((0, QI.M)(null !== gI && TI), WI = (0, QI.ab)((gI - TI.worst) / (TI.best - TI.worst), 0, 1)), eI = XI(II, RI, sI, qI(WI))
        }
        return {
          quantizer: gI,
          bitrate: eI,
          bitrateMode: MI
        }
      }
      _toVideoBitrate(II, RI, sI) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, QI.M)(void 0 !== this._quality), XI(II, RI, sI, qI(this._quality)))
      }
      _toAudioBitrate(II) {
        if (WI.t.includes(II) || "flac" === II) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const RI = qI(this._quality),
          sI = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [II];
        if (!sI) throw new Error(`Unhandled codec: ${II}`);
        let QI = sI * RI;
        if ("aac" === II) {
          QI = [96e3, 128e3, 16e4, 192e3].reduce(((II, RI) => Math.abs(RI - QI) < Math.abs(II - QI) ? RI : II))
        } else if ("opus" === II || "vorbis" === II) QI = Math.max(6e3, QI);
        else if ("mp3" === II) {
          QI = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((II, RI) => Math.abs(RI - QI) < Math.abs(II - QI) ? RI : II))
        }
        return 1e3 * Math.round(QI / 1e3)
      }
    }
    const zI = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      JI = {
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
      qI = II => .3 * Math.exp(2.5538 * II),
      XI = (II, RI, sI, WI) => {
        const QI = RI * sI,
          TI = 3e6,
          eI = TI * Math.pow(QI / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [II] * WI;
        return 1e3 * Math.ceil(eI / 1e3)
      },
      wI = (II, RI) => "avc" === II ? {
        avc: {
          quantizer: RI
        }
      } : "hevc" === II ? {
        hevc: {
          quantizer: RI
        }
      } : "vp9" === II ? {
        vp9: {
          quantizer: RI
        }
      } : "av1" === II ? {
        av1: {
          quantizer: RI
        }
      } : void(0, QI.M)(!1),
      EI = (II, RI) => void 0 !== II ? II : void 0 !== RI ? RI instanceof cI ? RI : new cI({
        bitrate: RI
      }) : void 0
  },
  43227: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI
    });
    var WI, QI = sI(43200);
    ! function(II) {
      II[II.Silent = 0] = "Silent", II[II.Errors = 1] = "Errors", II[II.Warnings = 2] = "Warnings", II[II.Info = 3] = "Info"
    }(WI || (WI = {}));
    class TI {
      constructor() {}
      static get level() {
        return TI._level
      }
      static set level(II) {
        if (II !== WI.Silent && II !== WI.Errors && II !== WI.Warnings && II !== WI.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        TI._level = II
      }
      static get _emitter() {
        return TI._emitterInstance ??= new QI.m
      }
      static on(II, RI, sI) {
        return TI._emitter.on(II, RI, sI)
      }
      static _error() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        TI._emitter._emit("error", RI), TI._level >= WI.Errors && console.error(...RI)
      }
      static _warn() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        TI._emitter._emit("warn", RI), TI._level >= WI.Warnings && console.warn(...RI)
      }
      static _info() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        TI._emitter._emit("info", RI), TI._level >= WI.Info && console.info(...RI)
      }
    }
    TI._level = WI.Info, TI._emitterInstance = null
  },
  43274: (II, RI, sI) => {
    sI.d(RI, {
      b: () => OI,
      e: () => lI,
      g: () => MI,
      k: () => AI,
      l: () => eI
    });
    sI(43208);
    var WI = sI(43215);
    sI(43200), sI(43240);
    var QI = sI(43261);
    sI(43270), sI(43268);
    sI(43219), sI(43227), "function" === typeof SuppressedError && SuppressedError;
    class TI {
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
    class eI extends TI {
      constructor(II) {
        if (super(), !WI.w.includes(II)) throw new TypeError(`Invalid video codec '${II}'. Must be one of: ${WI.w.join(", ")}.`);
        this._codec = II
      }
    }
    const gI = (II, RI) => {
      if (II.metadata.hasOnlyKeyPackets && "key" !== RI.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class MI extends eI {
      constructor(II) {
        super(II)
      }
      add(II, RI) {
        if (!(II instanceof QI.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (II.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== RI && (!RI || "object" !== typeof RI)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), gI(this._connectedTrack, II), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, II, RI)
      }
    }
    class OI extends TI {
      constructor(II) {
        if (super(), !WI.e.includes(II)) throw new TypeError(`Invalid audio codec '${II}'. Must be one of: ${WI.e.join(", ")}.`);
        this._codec = II
      }
    }
    class lI extends OI {
      constructor(II) {
        super(II)
      }
      add(II, RI) {
        if (!(II instanceof QI.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (II.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== RI && (!RI || "object" !== typeof RI)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, II, RI)
      }
    }
    class AI extends TI {
      constructor(II) {
        if (super(), !WI.u.includes(II)) throw new TypeError(`Invalid subtitle codec '${II}'. Must be one of: ${WI.u.join(", ")}.`);
        this._codec = II
      }
    }
  },
  43204: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      f: () => MI,
      h: () => QI,
      j: () => gI,
      k: () => eI,
      l: () => OI
    });
    var WI = sI(43200);
    class QI {
      constructor(II, RI) {
        if (this.data = II, this.mimeType = RI, !(II instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof RI) throw new TypeError("mimeType must be a string.")
      }
    }
    class TI {
      constructor(II, RI, sI, WI) {
        if (this.data = II, this.mimeType = RI, this.name = sI, this.description = WI, !(II instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== RI && "string" !== typeof RI) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== sI && "string" !== typeof sI) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== WI && "string" !== typeof WI) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const eI = II => {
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
          for (const RI of II.images) {
            if (!RI || "object" !== typeof RI) throw new TypeError("Each image in tags.images must be an object.");
            if (!(RI.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof RI.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(RI.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== II.comment && "string" !== typeof II.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== II.raw) {
          if (!II.raw || "object" !== typeof II.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const RI of Object.values(II.raw))
            if (null !== RI && "string" !== typeof RI && (!Array.isArray(RI) || !RI.every((II => "string" === typeof II))) && !(RI instanceof Uint8Array) && !(RI instanceof QI) && !(RI instanceof TI) && !(0, WI.Wb)(RI)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      gI = II => void 0 === II.title && void 0 === II.description && void 0 === II.artist && void 0 === II.album && void 0 === II.albumArtist && void 0 === II.trackNumber && void 0 === II.tracksTotal && void 0 === II.discNumber && void 0 === II.discsTotal && void 0 === II.genre && void 0 === II.beatsPerMinute && void 0 === II.date && void 0 === II.lyrics && (!II.images || 0 === II.images.length) && void 0 === II.comment && (void 0 === II.raw || 0 === Object.keys(II.raw).length),
      MI = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      OI = II => {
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
  43200: (II, RI, sI) => {
    function WI(II) {
      if (!II) throw new Error("Assertion failed.")
    }
    sI.d(RI, {
      Ac: () => eI,
      B: () => oI,
      Cb: () => kR,
      Cd: () => DR,
      Dc: () => SR,
      Dd: () => xI,
      E: () => KR,
      Eb: () => CI,
      Fc: () => RR,
      G: () => vR,
      Gb: () => cR,
      Hb: () => JR,
      Hc: () => DI,
      I: () => tI,
      Ib: () => lR,
      Jc: () => kI,
      Lb: () => WR,
      M: () => WI,
      Mc: () => bI,
      N: () => VI,
      Nc: () => mI,
      Oc: () => AI,
      Pb: () => dI,
      Pc: () => yI,
      Q: () => bR,
      Rb: () => EI,
      Sb: () => HR,
      Sc: () => PI,
      U: () => iI,
      Wb: () => fR,
      Wc: () => zI,
      Y: () => MI,
      _b: () => XR,
      _c: () => mR,
      ab: () => uI,
      bc: () => wI,
      c: () => FI,
      cb: () => VR,
      cd: () => UI,
      dc: () => MR,
      dd: () => GI,
      eb: () => wR,
      ed: () => YI,
      f: () => jI,
      hb: () => LI,
      hc: () => pR,
      hd: () => rR,
      j: () => eR,
      kd: () => KI,
      lb: () => qI,
      lc: () => ER,
      m: () => tR,
      ob: () => TR,
      od: () => rI,
      p: () => gI,
      pc: () => XI,
      pd: () => BR,
      qb: () => OI,
      qd: () => HI,
      rc: () => NI,
      s: () => ZI,
      sb: () => BI,
      sc: () => zR,
      tb: () => hI,
      tc: () => aI,
      td: () => SI,
      ud: () => xR,
      v: () => TI,
      vb: () => fI,
      w: () => QR,
      wc: () => JI,
      x: () => nI,
      yd: () => dR,
      z: () => vI,
      zb: () => IR
    });
    const QI = Math.PI / 180,
      TI = 180 / Math.PI,
      eI = II => {
        const RI = (II % 360 + 360) % 360;
        if (0 === RI || 90 === RI || 180 === RI || 270 === RI) return RI;
        throw new Error(`Invalid rotation ${II}.`)
      },
      gI = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      MI = (II, RI, sI) => {
        const [WI, QI, , TI, eI] = II, gI = Math.abs(WI) * RI + Math.abs(TI) * sI, MI = Math.abs(QI) * RI + Math.abs(eI) * sI;
        return JI(JI(cI(-RI / 2, -sI / 2), II), cI(gI / 2, MI / 2))
      },
      OI = II => {
        const [RI, sI] = II, WI = Math.atan2(sI, lI(II) ? -RI : RI);
        return eI(PI(WI * TI, 90))
      },
      lI = II => {
        const [RI, sI, , WI, QI] = II;
        return RI * QI - sI * WI < 0
      },
      AI = II => {
        const RI = II * QI,
          sI = Math.round(Math.cos(RI)),
          WI = Math.round(Math.sin(RI));
        return [sI, WI, 0, -WI, sI, 0, 0, 0, 1]
      },
      cI = (II, RI) => [1, 0, 0, 0, 1, 0, II, RI, 1],
      zI = (II, RI) => [II, 0, 0, 0, RI, 0, 0, 0, 1],
      JI = (II, RI) => {
        const sI = new Array(9);
        for (let WI = 0; WI < 3; WI++)
          for (let QI = 0; QI < 3; QI++) sI[3 * WI + QI] = II[3 * WI] * RI[QI] + II[3 * WI + 1] * RI[3 + QI] + II[3 * WI + 2] * RI[6 + QI];
        return sI
      },
      qI = (II, RI, sI, WI) => ({
        rotation: eI(II + (RI ? -sI : sI)),
        flip: RI !== WI
      }),
      XI = II => II && II[II.length - 1],
      wI = II => II >= 0 && II < 2 ** 32,
      EI = II => II >= -(2 ** 31) && II < 2 ** 31,
      kI = II => {
        let RI = 0;
        for (; 0 === II.readBits(1) && RI < 32;) RI++;
        if (RI >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << RI) - 1 + II.readBits(RI)
      },
      bI = II => {
        const RI = kI(II);
        return 0 === (1 & RI) ? -(RI >> 1) : RI + 1 >> 1
      },
      xI = (II, RI, sI, WI) => {
        for (let QI = RI; QI < sI; QI++) {
          const RI = Math.floor(QI / 8);
          let TI = II[RI];
          const eI = 7 - (7 & QI);
          TI &= ~(1 << eI), TI |= (WI & 1 << sI - QI - 1) >> sI - QI - 1 << eI, II[RI] = TI
        }
      },
      SI = II => II.constructor === Uint8Array ? II : ArrayBuffer.isView(II) ? new Uint8Array(II.buffer, II.byteOffset, II.byteLength) : new Uint8Array(II),
      HI = II => II.constructor === DataView ? II : ArrayBuffer.isView(II) ? new DataView(II.buffer, II.byteOffset, II.byteLength) : new DataView(II),
      pI = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const RI = new Uint8Array(3 * II.length);
          let sI = 0;
          for (let WI = 0; WI < II.length; WI++) {
            let QI = II.charCodeAt(WI);
            if (QI < 128) RI[sI++] = QI;
            else if (QI < 2048) RI[sI++] = 192 | QI >> 6, RI[sI++] = 128 | 63 & QI;
            else if (QI < 55296 || QI > 57343) RI[sI++] = 224 | QI >> 12, RI[sI++] = 128 | QI >> 6 & 63, RI[sI++] = 128 | 63 & QI;
            else {
              const TI = WI + 1 < II.length ? II.charCodeAt(WI + 1) : 0;
              QI < 56320 && TI >= 56320 && TI <= 57343 ? (QI = 65536 + (QI - 55296 << 10) + (TI - 56320), WI++, RI[sI++] = 240 | QI >> 18, RI[sI++] = 128 | QI >> 12 & 63, RI[sI++] = 128 | QI >> 6 & 63, RI[sI++] = 128 | 63 & QI) : (RI[sI++] = 239, RI[sI++] = 191, RI[sI++] = 189)
            }
          }
          return RI.slice(0, sI)
        }
      },
      vI = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const RI = II.trim().toLowerCase();
          if ("utf-8" === RI || "utf8" === RI || "unicode-1-1-utf-8" === RI) this.encoding = "utf-8";
          else if ("utf-16le" === RI || "utf-16" === RI) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== RI) throw new RangeError(`The encoding label provided ('${II}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(II) {
          const RI = II ? SI(II) : new Uint8Array(0),
            sI = [];
          if ("utf-8" === this.encoding) {
            let II = RI.length >= 3 && 239 === RI[0] && 187 === RI[1] && 191 === RI[2] ? 3 : 0;
            for (; II < RI.length;) {
              const WI = RI[II];
              if (WI < 128) {
                sI.push(WI), II++;
                continue
              }
              let QI, TI;
              if (WI >= 194 && WI < 224) QI = 1, TI = 31 & WI;
              else if (WI >= 224 && WI < 240) QI = 2, TI = 15 & WI;
              else {
                if (!(WI >= 240 && WI < 245)) {
                  sI.push(65533), II++;
                  continue
                }
                QI = 3, TI = 7 & WI
              }
              let eI = 224 === WI ? 160 : 240 === WI ? 144 : 128,
                gI = 237 === WI ? 159 : 244 === WI ? 143 : 191,
                MI = 1;
              for (; MI <= QI; MI++) {
                const sI = II + MI < RI.length ? RI[II + MI] : 0;
                if (sI < eI || sI > gI) break;
                TI = TI << 6 | 63 & sI, eI = 128, gI = 191
              }
              II += MI, MI <= QI ? sI.push(65533) : TI >= 65536 ? (TI -= 65536, sI.push(55296 | TI >> 10, 56320 | 1023 & TI)) : sI.push(TI)
            }
          } else {
            const II = "utf-16le" === this.encoding,
              WI = II ? 255 : 254,
              QI = II ? 254 : 255;
            let TI = RI.length >= 2 && RI[0] === WI && RI[1] === QI ? 2 : 0;
            for (; TI + 1 < RI.length;) {
              const WI = II ? RI[TI] | RI[TI + 1] << 8 : RI[TI] << 8 | RI[TI + 1];
              if (TI += 2, WI >= 55296 && WI <= 56319) {
                const QI = TI + 1 < RI.length ? II ? RI[TI] | RI[TI + 1] << 8 : RI[TI] << 8 | RI[TI + 1] : -1;
                QI >= 56320 && QI <= 57343 ? (sI.push(WI, QI), TI += 2) : sI.push(65533)
              } else WI >= 56320 && WI <= 57343 ? sI.push(65533) : sI.push(WI)
            }
            TI < RI.length && sI.push(65533)
          }
          let WI = "";
          for (let QI = 0; QI < sI.length; QI += 8192) WI += String.fromCharCode(...sI.slice(QI, QI + 8192));
          return WI
        }
      },
      KI = new vI,
      rI = new pI,
      dI = II => {
        for (let RI = 0; RI < II.length; RI++) {
          if (II.charCodeAt(RI) > 255) return !1
        }
        return !0
      },
      jI = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      nI = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      ZI = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      LI = II => !II || null == II.primaries && null == II.transfer && null == II.matrix && null == II.fullRange,
      CI = II => II instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && II instanceof SharedArrayBuffer || ArrayBuffer.isView(II);
    class FI {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let II;
        const RI = new Promise((RI => {
            let sI = !1;
            II = () => {
              sI || (RI(), this.pending--, sI = !0)
            }
          })),
          sI = this.currentPromise;
        return this.currentPromise = RI, this.pending++, await sI, II
      }
    }
    const iI = II => [...II].map((II => II.toString(16).padStart(2, "0"))).join(""),
      mI = II => (II = (II = (II = (II = (II = II >> 1 & 1431655765 | (1431655765 & II) << 1) >> 2 & 858993459 | (858993459 & II) << 2) >> 4 & 252645135 | (252645135 & II) << 4) >> 8 & 16711935 | (16711935 & II) << 8) >> 16 & 65535 | (65535 & II) << 16) >>> 0,
      VI = (II, RI, sI) => {
        let WI = 0,
          QI = II.length - 1,
          TI = -1;
        for (; WI <= QI;) {
          const eI = WI + (QI - WI + 1) / 2 | 0;
          sI(II[eI]) <= RI ? (TI = eI, WI = eI + 1) : QI = eI - 1
        }
        return TI
      },
      DI = () => {
        let II, RI;
        return {
          promise: new Promise(((sI, WI) => {
            II = sI, RI = WI
          })),
          resolve: II,
          reject: RI
        }
      },
      BI = (II, RI) => {
        for (let sI = II.length - 1; sI >= 0; sI--)
          if (RI(II[sI])) return sI;
        return -1
      },
      tI = II => {
        throw new Error(`Unexpected value: ${II}`)
      },
      fI = (II, RI, sI) => {
        const WI = II.getUint8(RI),
          QI = II.getUint8(RI + 1),
          TI = II.getUint8(RI + 2);
        return sI ? WI | QI << 8 | TI << 16 : WI << 16 | QI << 8 | TI
      },
      YI = (II, RI, sI, WI) => {
        sI >>>= 0, sI &= 16777215, WI ? (II.setUint8(RI, 255 & sI), II.setUint8(RI + 1, sI >>> 8 & 255), II.setUint8(RI + 2, sI >>> 16 & 255)) : (II.setUint8(RI, sI >>> 16 & 255), II.setUint8(RI + 1, sI >>> 8 & 255), II.setUint8(RI + 2, 255 & sI))
      },
      UI = (II, RI, sI, WI) => {
        (sI = uI(sI, -8388608, 8388607)) < 0 && (sI = sI + 16777216 & 16777215), YI(II, RI, sI, WI)
      },
      GI = (II, RI, sI, WI) => {
        WI ? (II.setUint32(RI + 0, sI, !0), II.setInt32(RI + 4, Math.floor(sI / 2 ** 32), !0)) : (II.setInt32(RI + 0, Math.floor(sI / 2 ** 32), !0), II.setUint32(RI + 4, sI, !0))
      },
      uI = (II, RI, sI) => Math.max(RI, Math.min(sI, II)),
      NI = (II, RI, sI) => II + (RI - II) * sI,
      aI = (II, RI) => II - Math.floor(II / RI) * RI,
      oI = "und",
      PI = (II, RI) => Math.round(II / RI) * RI,
      yI = (II, RI) => Math.round(II * RI) / RI,
      hI = (II, RI) => Math.floor(II * RI) / RI,
      IR = II => {
        let RI = 0;
        for (; II;) RI++, II >>= 1;
        return RI
      },
      RR = II => {
        let RI = 0;
        for (; 0 !== II;) II &= II - 1, RI++;
        return RI
      },
      sR = /^[a-z]{3}$/,
      WR = II => sR.test(II),
      QR = 1e6 * (1 + Number.EPSILON),
      TR = (II, RI) => {
        const sI = II < 0 ? -1 : 1;
        let WI = 0,
          QI = 1,
          TI = 1,
          eI = 0,
          gI = II = Math.abs(II);
        for (;;) {
          const II = Math.floor(gI),
            MI = II * TI + WI,
            OI = II * eI + QI;
          if (OI > RI) return {
            num: sI * TI,
            den: eI
          };
          if (WI = TI, QI = eI, TI = MI, eI = OI, gI = 1 / (gI - II), !isFinite(gI)) break
        }
        return {
          num: sI * TI,
          den: eI
        }
      };
    class eR {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(II) {
        return this.currentPromise = this.currentPromise.then(II)
      }
    }
    let gR = null;
    const MR = () => null !== gR ? gR : gR = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let OR = null;
    const lR = () => null !== OR ? OR : OR = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let AR = null;
    const cR = () => null !== AR ? AR : AR = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const zR = II => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${II} is not available in this environment.` : `${II} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      JR = II => II instanceof DOMException && "QuotaExceededError" === II.name && /reclaimed/i.test(II.message),
      qR = (async () => {})().constructor,
      XR = II => II instanceof qR || II instanceof Promise || "function" === typeof II?.then,
      wR = (II, RI) => -1 !== II ? II : RI,
      ER = function*(II) {
        for (const RI in II) {
          const sI = II[RI];
          void 0 !== sI && (yield {
            key: RI,
            value: sI
          })
        }
      },
      kR = II => {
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
      bR = II => {
        let RI = "";
        for (let sI = 0; sI < II.length; sI++) RI += String.fromCharCode(II[sI]);
        return btoa(RI)
      },
      xR = (II, RI) => {
        if (II.length !== RI.length) return !1;
        for (let sI = 0; sI < II.length; sI++)
          if (II[sI] !== RI[sI]) return !1;
        return !0
      },
      SR = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      HR = II => "number" === typeof II && !Number.isNaN(II),
      pR = (II, RI) => {
        if (RI.includes("://")) return RI;
        if (II.includes("://")) {
          const RI = II.indexOf("?"); - 1 !== RI && (II = II.slice(0, RI))
        }
        let sI;
        if (RI.startsWith("/")) {
          const WI = II.indexOf("://");
          if (-1 === WI) sI = RI;
          else {
            const QI = II.indexOf("/", WI + 3);
            sI = -1 === QI ? II + RI : II.slice(0, QI) + RI
          }
        } else {
          const WI = II.lastIndexOf("/");
          sI = -1 === WI ? RI : II.slice(0, WI + 1) + RI
        }
        let WI = "";
        const QI = sI.indexOf("://");
        if (-1 !== QI) {
          const II = sI.indexOf("/", QI + 3); - 1 !== II && (WI = sI.slice(0, II), sI = sI.slice(II))
        }
        const TI = sI.split("/"),
          eI = [];
        for (const gI of TI) ".." === gI ? eI.pop() : "." !== gI && eI.push(gI);
        return WI + eI.join("/")
      },
      vR = (II, RI) => {
        let sI = -1,
          WI = 1 / 0;
        for (let QI = 0; QI < II.length; QI++) {
          const TI = RI(II[QI]);
          TI < WI && (WI = TI, sI = QI)
        }
        return sI
      },
      KR = (II, RI) => {
        let sI = -1,
          WI = -1 / 0;
        for (let QI = 0; QI < II.length; QI++) {
          const TI = RI(II[QI]);
          TI > WI && (WI = TI, sI = QI)
        }
        return sI
      },
      rR = II => {
        WI(Number.isInteger(II.num)), WI(Number.isInteger(II.den)), WI(0 !== II.den);
        let RI = Math.abs(II.num),
          sI = Math.abs(II.den);
        for (; 0 !== sI;) {
          const II = RI % sI;
          RI = sI, sI = II
        }
        const QI = RI || 1;
        return {
          num: II.num / QI,
          den: II.den / QI
        }
      },
      dR = (II, RI) => {
        if ("object" !== typeof II || !II) throw new TypeError(`${RI} must be an object.`);
        if (!Number.isInteger(II.left) || II.left < 0) throw new TypeError(`${RI}.left must be a non-negative integer.`);
        if (!Number.isInteger(II.top) || II.top < 0) throw new TypeError(`${RI}.top must be a non-negative integer.`);
        if (!Number.isInteger(II.width) || II.width < 0) throw new TypeError(`${RI}.width must be a non-negative integer.`);
        if (!Number.isInteger(II.height) || II.height < 0) throw new TypeError(`${RI}.height must be a non-negative integer.`)
      };
    let jR, nR = 1;
    const ZR = new Map,
      LR = new Map,
      CR = () => "undefined" === typeof window,
      FR = () => {
        const II = new Map,
          RI = new Map;
        self.onmessage = sI => {
          const WI = sI.data;
          switch (WI.type) {
            case "set-timeout": {
              const RI = setTimeout((() => {
                II.delete(WI.timerId), self.postMessage({
                  type: "fire",
                  timerId: WI.timerId
                })
              }), WI.delay);
              II.set(WI.timerId, RI)
            }
            break;
            case "set-interval": {
              const II = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: WI.timerId
                })
              }), WI.delay);
              RI.set(WI.timerId, II)
            }
            break;
            case "clear-timeout": {
              const RI = II.get(WI.timerId);
              void 0 !== RI && (clearTimeout(RI), II.delete(WI.timerId))
            }
            break;
            case "clear-interval": {
              const II = RI.get(WI.timerId);
              void 0 !== II && (clearInterval(II), RI.delete(WI.timerId))
            }
          }
        }
      },
      iR = () => {
        if (jR) return jR;
        const II = `(${FR.toString()})();`,
          RI = URL.createObjectURL(new Blob([II], {
            type: "text/javascript"
          }));
        return jR = new Worker(RI), URL.revokeObjectURL(RI), jR.onmessage = II => {
          const RI = II.data,
            sI = ZR.get(RI.timerId);
          if (sI) return ZR.delete(RI.timerId), void sI();
          const WI = LR.get(RI.timerId);
          WI && WI()
        }, jR
      },
      mR = (II, RI) => {
        if (CR()) return {
          id: setInterval(II, RI)
        };
        const sI = nR++;
        return LR.set(sI, (() => {
          II()
        })), iR().postMessage({
          type: "set-interval",
          timerId: sI,
          delay: RI
        }), {
          id: sI
        }
      },
      VR = II => {
        CR() ? clearInterval(II.id) : (WI("number" === typeof II.id), LR.delete(II.id), iR().postMessage({
          type: "clear-interval",
          timerId: II.id
        }))
      },
      DR = II => new Promise((RI => setTimeout(RI, II))),
      BR = II => Array.isArray(II) ? II : [II];
    class tR {
      constructor() {
        this._listeners = new Map
      }
      on(II, RI, sI) {
        this._listeners.has(II) || this._listeners.set(II, new Set);
        const WI = {
          AA: RI,
          once: sI?.once ?? !1
        };
        return this._listeners.get(II).add(WI), () => {
          this._listeners.get(II)?.delete(WI)
        }
      }
      _emit() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        const [WI, QI] = RI, TI = this._listeners.get(WI);
        if (TI)
          for (const gI of TI) {
            try {
              gI.AA(QI)
            } catch (eI) {
              console.error(eI)
            }
            gI.once && TI.delete(gI)
          }
      }
    }
    const fR = II => null !== II && "object" === typeof II && Object.getPrototypeOf(II) === Object.prototype && Object.values(II).every((II => "string" === typeof II))
  },
  43206: (II, RI, sI) => {
    sI.d(RI, {
      d: () => Vs,
      g: () => Ds,
      k: () => ms,
      m: () => Fs,
      n: () => ts
    });
    var WI = sI(43208),
      QI = sI(43215);
    var TI;
    ! function(II) {
      II[II.FrameCount = 1] = "FrameCount", II[II.FileSize = 2] = "FileSize", II[II.Toc = 4] = "Toc"
    }(TI || (TI = {}));
    var eI = sI(43227),
      gI = sI(43200);
    class MI {
      constructor(II, RI, sI, WI, QI) {
        this.bytes = II, this.view = RI, this.offset = sI, this.start = WI, this.end = QI, this.bufferPos = WI - sI
      }
      static tempFromBytes(II) {
        return new MI(II, (0, gI.qd)(II), 0, 0, II.length)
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
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - II;
        if (II < this.start || II + RI > this.end) throw new RangeError("Slicing outside of original slice.");
        return new MI(this.bytes, this.view, this.offset, II, II + RI)
      }
    }
    const OI = (II, RI) => {
        if (II.filePos < II.start || II.filePos + RI > II.end) throw new RangeError(`Tried reading [${II.filePos}, ${II.filePos+RI}), but slice is [${II.start}, ${II.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      lI = (II, RI) => {
        OI(II, RI);
        const sI = II.bytes.subarray(II.bufferPos, II.bufferPos + RI);
        return II.bufferPos += RI, sI
      };
    var AI, cI;
    ! function(II) {
      II[II.Unsynchronisation = 128] = "Unsynchronisation", II[II.ExtendedHeader = 64] = "ExtendedHeader", II[II.ExperimentalIndicator = 32] = "ExperimentalIndicator", II[II.Footer = 16] = "Footer"
    }(AI || (AI = {})),
    function(II) {
      II[II.ISO_8859_1 = 0] = "ISO_8859_1", II[II.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", II[II.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", II[II.UTF_8 = 3] = "UTF_8"
    }(cI || (cI = {}));
    var zI = sI(43204);
    class JI {
      constructor(II) {
        this.mutex = new gI.c, this.trackTimestampInfo = new WeakMap, this.output = II
      }
      onTrackClose(II) {}
      validateTimestamp(II, RI, sI) {
        let WI = this.trackTimestampInfo.get(II);
        if (WI) {
          if (sI && (WI.maxTimestampBeforeLastKeyPacket = WI.maxTimestamp), null !== WI.maxTimestampBeforeLastKeyPacket && RI < WI.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${RI}s, but largest timestamp is ${WI.maxTimestampBeforeLastKeyPacket}s.`);
          WI.maxTimestamp = Math.max(WI.maxTimestamp, RI)
        } else {
          if (!sI) throw new Error("First packet must be a key packet.");
          WI = {
            maxTimestamp: RI,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(II, WI)
        }
      }
    }
    var qI = sI(43219),
      XI = sI(43213);
    var wI = sI(43240),
      EI = sI(43232);
    class kI {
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
        for (let RI = 0; RI < II.length; RI++) this.helperView.setUint8(RI % 8, II.charCodeAt(RI)), RI % 8 === 7 && this.writer.write(this.helper);
        II.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, II.length % 8))
      }
      writeBox(II) {
        if (this.offsets.set(II, this.writer.getPos()), II.contents && !II.children) this.writeBoxHeader(II, II.size ?? II.contents.byteLength + 8), this.writer.write(II.contents);
        else {
          const RI = this.writer.getPos();
          if (this.writeBoxHeader(II, 0), II.contents && this.writer.write(II.contents), II.children)
            for (const QI of II.children) QI && this.writeBox(QI);
          const sI = this.writer.getPos(),
            WI = II.size ?? sI - RI;
          this.writer.seek(RI), this.writeBoxHeader(II, WI), this.writer.seek(sI)
        }
      }
      writeBoxHeader(II, RI) {
        this.writeU32(II.largeSize ? 1 : RI), this.writeAscii(II.type), II.largeSize && this.writeU64(RI)
      }
      measureBoxHeader(II) {
        return 8 + (II.largeSize ? 8 : 0)
      }
      patchBox(II) {
        const RI = this.offsets.get(II);
        (0, gI.M)(void 0 !== RI);
        const sI = this.writer.getPos();
        this.writer.seek(RI), this.writeBox(II), this.writer.seek(sI)
      }
      measureBox(II) {
        if (II.contents && !II.children) {
          return this.measureBoxHeader(II) + II.contents.byteLength
        } {
          let RI = this.measureBoxHeader(II);
          if (II.contents && (RI += II.contents.byteLength), II.children)
            for (const sI of II.children) sI && (RI += this.measureBox(sI));
          return RI
        }
      }
    }
    const bI = new Uint8Array(8),
      xI = new DataView(bI.buffer),
      SI = II => [(II % 256 + 256) % 256],
      HI = II => (xI.setUint16(0, II, !1), [bI[0], bI[1]]),
      pI = II => (xI.setInt16(0, II, !1), [bI[0], bI[1]]),
      vI = II => (xI.setUint32(0, II, !1), [bI[1], bI[2], bI[3]]),
      KI = II => (xI.setUint32(0, II, !1), [bI[0], bI[1], bI[2], bI[3]]),
      rI = II => (xI.setInt32(0, II, !1), [bI[0], bI[1], bI[2], bI[3]]),
      dI = II => (xI.setUint32(0, Math.floor(II / 2 ** 32), !1), xI.setUint32(4, II, !1), [bI[0], bI[1], bI[2], bI[3], bI[4], bI[5], bI[6], bI[7]]),
      jI = II => (xI.setInt32(0, Math.floor(II / 2 ** 32), !1), xI.setUint32(4, II, !1), [bI[0], bI[1], bI[2], bI[3], bI[4], bI[5], bI[6], bI[7]]),
      nI = II => (xI.setInt16(0, 256 * II, !1), [bI[0], bI[1]]),
      ZI = II => (xI.setInt32(0, 65536 * II, !1), [bI[0], bI[1], bI[2], bI[3]]),
      LI = II => (xI.setInt32(0, 2 ** 30 * II, !1), [bI[0], bI[1], bI[2], bI[3]]),
      CI = (II, RI) => {
        const sI = [];
        let WI = II;
        do {
          let II = 127 & WI;
          WI >>= 7, sI.length > 0 && (II |= 128), sI.push(II), void 0 !== RI && RI--
        } while (WI > 0 || RI);
        return sI.reverse()
      },
      FI = function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const sI = Array(II.length).fill(null).map(((RI, sI) => II.charCodeAt(sI)));
        return RI && sI.push(0), sI
      },
      iI = II => [ZI(II[0]), ZI(II[1]), LI(II[2]), ZI(II[3]), ZI(II[4]), LI(II[5]), ZI(II[6]), ZI(II[7]), LI(II[8])],
      mI = (II, RI, sI) => ({
        type: II,
        contents: RI && new Uint8Array(RI.flat(10)),
        children: sI
      }),
      VI = (II, RI, sI, WI, QI) => mI(II, [SI(RI), vI(sI), WI ?? []], QI),
      DI = () => mI("styp", [FI("iso5"), KI(0), FI("iso5"), FI("iso6"), FI("mp41"), FI("cmfc"), FI("dash")]),
      BI = (II, RI) => {
        const sI = Math.max(0, II.minWrittenTimestamp);
        let WI = Math.max(0, II.maxWrittenEndTimestamp - sI);
        return Number.isFinite(WI) || (WI = 0), VI("sidx", 1, 0, [KI(1), KI(ls), dI(cs(sI, ls)), dI(0), HI(0), HI(1), KI(2147483647 & RI), KI(cs(WI, ls)), KI(0)])
      },
      tI = II => ({
        type: "mdat",
        largeSize: II
      }),
      fI = II => mI("moov", void 0, [YI(II.creationTime, II.trackDatas), ...II.trackDatas.map((RI => UI(RI, II.creationTime))), II.isFragmented ? nR(II.trackDatas) : null, GR(II)]),
      YI = (II, RI) => {
        const sI = Math.max(0, ...RI.map((II => Math.max(0, cs(zs(II), ls) + cs(II.startTimestampOffset ?? 0, ls))))),
          WI = Math.max(0, ...RI.map((II => II.track.id))) + 1,
          QI = !(0, gI.bc)(II) || !(0, gI.bc)(sI),
          TI = QI ? dI : KI;
        return VI("mvhd", +QI, 0, [TI(II), TI(II), KI(ls), TI(sI), ZI(1), nI(1), Array(10).fill(0), iI(gI.p), Array(24).fill(0), KI(WI)])
      },
      UI = (II, RI) => {
        const sI = As(II),
          WI = null !== II.startTimestampOffset && 0 !== II.startTimestampOffset;
        return mI("trak", void 0, [GI(II, RI), WI ? uI(II) : null, NI(II, RI), void 0 !== sI.name ? mI("udta", void 0, [mI("name", [...gI.od.encode(sI.name)])]) : null])
      },
      GI = (II, RI) => {
        const sI = Math.max(0, cs(zs(II), ls) + cs(II.startTimestampOffset ?? 0, ls)),
          WI = !(0, gI.bc)(RI) || !(0, gI.bc)(sI),
          QI = WI ? dI : KI;
        let TI;
        if ("video" === II.type && II.track.metadata.transformationMatrix) TI = II.track.metadata.transformationMatrix;
        else if ("video" === II.type) {
          const {
            rotation: RI,
            flip: sI
          } = II.track.metadata, WI = (0, gI.wc)((0, gI.Oc)(RI ?? 0), (0, gI.Wc)(sI ? -1 : 1, 1));
          TI = (0, gI.Y)(WI, II.info.width, II.info.height)
        } else TI = gI.p;
        let eI = 2;
        !1 !== II.track.metadata.disposition?.default && (eI |= 1);
        const MI = "video" === II.type ? 0 : "audio" === II.type ? 1 : "subtitle" === II.type ? 2 : (0, gI.I)(II);
        return VI("tkhd", +WI, eI, [QI(RI), QI(RI), KI(II.track.id), KI(0), QI(sI), Array(8).fill(0), HI(0), HI(MI), nI("audio" === II.type ? 1 : 0), HI(0), iI(TI), ZI("video" === II.type ? II.info.width : 0), ZI("video" === II.type ? II.info.height : 0)])
      },
      uI = II => {
        const RI = II.startTimestampOffset;
        if ((0, gI.M)(null !== RI), RI > 0) {
          const sI = cs(RI, ls),
            WI = cs(zs(II), ls),
            QI = !(0, gI.bc)(sI) || !(0, gI.bc)(WI),
            TI = QI ? dI : KI,
            eI = QI ? jI : rI;
          return mI("edts", void 0, [VI("elst", QI ? 1 : 0, 0, [KI(2), TI(sI), eI(-1), ZI(1), TI(WI), eI(0), ZI(1)])])
        } {
          const sI = cs(-RI, II.timescale),
            WI = Math.max(0, cs(zs(II), ls) + cs(RI, ls)),
            QI = !(0, gI.Rb)(sI) || !(0, gI.bc)(WI),
            TI = QI ? dI : KI,
            eI = QI ? jI : rI;
          return mI("edts", void 0, [VI("elst", QI ? 1 : 0, 0, [KI(1), TI(WI), eI(sI), ZI(1)])])
        }
      },
      NI = (II, RI) => mI("mdia", void 0, [aI(II, RI), yI(!0, oI[II.type], PI[II.type]), hI(II)]),
      aI = (II, RI) => {
        const sI = cs(zs(II), II.timescale),
          WI = !(0, gI.bc)(RI) || !(0, gI.bc)(sI),
          QI = WI ? dI : KI;
        return VI("mdhd", +WI, 0, [QI(RI), QI(RI), KI(II.timescale), QI(sI), HI(es(II.track.metadata.languageCode ?? gI.B)), HI(0)])
      },
      oI = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      PI = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      yI = function(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return VI("hdlr", 0, 0, [II ? FI("mhlr") : KI(0), FI(RI), FI(WI), KI(0), KI(0), FI(sI, !0)])
      },
      hI = II => mI("minf", void 0, [IR[II.type](), RR(), QR(II)]),
      IR = {
        video: () => VI("vmhd", 0, 1, [HI(0), HI(0), HI(0), HI(0)]),
        audio: () => VI("smhd", 0, 0, [HI(0), HI(0)]),
        subtitle: () => VI("nmhd", 0, 0)
      },
      RR = () => mI("dinf", void 0, [sR()]),
      sR = () => VI("dref", 0, 0, [KI(1)], [WR()]),
      WR = () => VI("url ", 0, 1),
      QR = II => {
        const RI = II.compositionTimeOffsetTable.length > 1 || II.compositionTimeOffsetTable.some((II => 0 !== II.sampleCompositionTimeOffset));
        return mI("stbl", void 0, [TR(II), HR(II), RI ? dR(II) : null, RI ? jR(II) : null, vR(II), KR(II), rR(II), pR(II)])
      },
      TR = II => {
        let RI;
        if ("video" === II.type) RI = eR(Is(II.track.source._codec, II.info.decoderConfig.codec), II);
        else if ("audio" === II.type) {
          const sI = ss(II.track.source._codec, II.info.decoderConfig.codec, II.muxer.isQuickTime);
          (0, gI.M)(sI), RI = AR(sI, II)
        } else "subtitle" === II.type && (RI = SR(Qs[II.track.source._codec], II));
        return (0, gI.M)(RI), VI("stsd", 0, 0, [KI(1)], [RI])
      },
      eR = (II, RI) => mI(II, [Array(6).fill(0), HI(1), HI(0), HI(0), Array(12).fill(0), HI(RI.info.width), HI(RI.info.height), KI(4718592), KI(4718592), KI(0), HI(1), SI(EI.b.length), FI(EI.b), Array(31 - EI.b.length).fill(0), HI(RI.info.hasAlphaChannel ? 32 : 24), pI(65535)], [Rs[RI.track.source._codec]?.(RI) ?? null, MR(RI), (0, gI.hb)(RI.info.decoderConfig.colorSpace) ? null : OR(RI), gR(RI)]),
      gR = II => 0 === II.avgBitrate && 0 === II.maxBitrate ? null : mI("btrt", [KI(0), KI(II.maxBitrate), KI(II.avgBitrate)]),
      MR = II => II.info.pixelAspectRatio.num === II.info.pixelAspectRatio.den ? null : mI("pasp", [KI(II.info.pixelAspectRatio.num), KI(II.info.pixelAspectRatio.den)]),
      OR = II => {
        const RI = II.info.decoderConfig.colorSpace;
        return mI("colr", [FI(II.muxer.isQuickTime ? "nclc" : "nclx"), HI(null != RI?.primaries ? gI.f[RI.primaries] : 2), HI(null != RI?.transfer ? gI.x[RI.transfer] : 2), HI(null != RI?.matrix ? gI.s[RI.matrix] : 2), II.muxer.isQuickTime ? [] : SI((RI?.fullRange ? 1 : 0) << 7)])
      },
      lR = II => {
        if (!II.info.decoderConfig) return null;
        const RI = II.info.decoderConfig,
          sI = RI.codec.split("."),
          WI = Number(sI[1]),
          QI = Number(sI[2]),
          TI = (Number(sI[3]) << 4) + ((sI[4] ? Number(sI[4]) : 1) << 1) + (sI[8] ? Number(sI[8]) : Number(RI.colorSpace?.fullRange ?? 0)),
          eI = sI[5] ? Number(sI[5]) : RI.colorSpace?.primaries ? gI.f[RI.colorSpace.primaries] : 1,
          MI = sI[6] ? Number(sI[6]) : RI.colorSpace?.transfer ? gI.x[RI.colorSpace.transfer] : 1,
          OI = sI[7] ? Number(sI[7]) : RI.colorSpace?.matrix ? gI.s[RI.colorSpace.matrix] : 1;
        return VI("vpcC", 1, 0, [SI(WI), SI(QI), SI(TI), SI(eI), SI(MI), SI(OI), HI(0)])
      },
      AR = (II, RI) => {
        let sI, WI = 0,
          TI = 16;
        const eI = QI.t.includes(RI.track.source._codec);
        if (eI) {
          const II = RI.track.source._codec,
            {
              sampleSize: sI
            } = (0, QI.V)(II);
          TI = 8 * sI, TI > 16 && (WI = 1)
        }
        if (RI.muxer.isQuickTime && (WI = 1), 0 === WI) sI = [Array(6).fill(0), HI(1), HI(WI), HI(0), KI(0), HI(RI.info.numberOfChannels), HI(TI), HI(0), HI(0), HI(RI.info.sampleRate < 65536 ? RI.info.sampleRate : 0), HI(0)];
        else {
          const II = eI ? 0 : -2;
          sI = [Array(6).fill(0), HI(1), HI(WI), HI(0), KI(0), HI(RI.info.numberOfChannels), HI(Math.min(TI, 16)), pI(II), HI(0), HI(RI.info.sampleRate < 65536 ? RI.info.sampleRate : 0), HI(0), eI ? [KI(1), KI(TI / 8), KI(RI.info.numberOfChannels * TI / 8)] : [KI(0), KI(0), KI(0)], KI(2)]
        }
        return mI(II, sI, [Ws(RI.track.source._codec, RI.muxer.isQuickTime)?.(RI) ?? null, gR(RI)])
      },
      cR = II => {
        let RI;
        switch (II.track.source._codec) {
          case "aac":
            RI = 64;
            break;
          case "mp3":
            RI = 107;
            break;
          case "vorbis":
            RI = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${II.track.source._codec}`)
        }
        let sI = [...SI(RI), ...SI(21), ...vI(0), ...KI(II.maxBitrate), ...KI(II.avgBitrate)];
        if (II.info.decoderConfig.description) {
          const RI = (0, gI.td)(II.info.decoderConfig.description);
          sI = [...sI, ...SI(5), ...CI(RI.byteLength), ...RI]
        }
        return sI = [...HI(1), ...SI(0), ...SI(4), ...CI(sI.length), ...sI, ...SI(6), ...SI(1), ...SI(2)], sI = [...SI(3), ...CI(sI.length), ...sI], VI("esds", 0, 0, sI)
      },
      zR = II => mI("wave", void 0, [JR(II), qR(II), mI("\0\0\0\0")]),
      JR = II => mI("frma", [FI(ss(II.track.source._codec, II.info.decoderConfig.codec, II.muxer.isQuickTime))]),
      qR = II => {
        const {
          littleEndian: RI
        } = (0, QI.V)(II.track.source._codec);
        return mI("enda", [HI(+RI)])
      },
      XR = II => {
        let RI = II.info.numberOfChannels,
          sI = 3840,
          WI = II.info.sampleRate,
          QI = 0,
          TI = 0,
          eI = new Uint8Array(0);
        const MI = II.info.decoderConfig?.description;
        if (MI) {
          (0, gI.M)(MI.byteLength >= 18);
          const II = (0, gI.td)(MI),
            OI = (0, qI.hb)(II);
          RI = OI.outputChannelCount, sI = OI.preSkip, WI = OI.inputSampleRate, QI = OI.outputGain, TI = OI.channelMappingFamily, OI.channelMappingTable && (eI = OI.channelMappingTable)
        }
        return mI("dOps", [SI(0), SI(RI), HI(sI), KI(WI), pI(QI), SI(TI), ...eI])
      },
      wR = II => {
        const RI = II.info.decoderConfig?.description;
        (0, gI.M)(RI);
        const sI = (0, gI.td)(RI);
        return VI("dfLa", 0, 0, [...sI.subarray(4)])
      },
      ER = II => {
        const {
          littleEndian: RI,
          sampleSize: sI
        } = (0, QI.V)(II.track.source._codec);
        return VI("pcmC", 0, 0, [SI(+RI), SI(8 * sI)])
      },
      kR = II => {
        (0, gI.M)(II.info.primingPacket);
        const RI = (0, qI.bb)(II.info.primingPacket.data);
        if (!RI) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const sI = new Uint8Array(3),
          WI = new XI.e(sI);
        return WI.writeBits(2, RI.fscod), WI.writeBits(5, RI.bsid), WI.writeBits(3, RI.bsmod), WI.writeBits(3, RI.acmod), WI.writeBits(1, RI.lfeon), WI.writeBits(5, RI.bitRateCode), WI.writeBits(5, 0), mI("dac3", [...sI])
      },
      bR = II => {
        (0, gI.M)(II.info.primingPacket);
        const RI = (0, qI.db)(II.info.primingPacket.data);
        if (!RI) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let sI = 16;
        for (const eI of RI.substreams) sI += 23, eI.numDepSub > 0 ? sI += 9 : sI += 1;
        const WI = Math.ceil(sI / 8),
          QI = new Uint8Array(WI),
          TI = new XI.e(QI);
        TI.writeBits(13, RI.dataRate), TI.writeBits(3, RI.substreams.length - 1);
        for (const eI of RI.substreams) TI.writeBits(2, eI.fscod), TI.writeBits(5, eI.bsid), TI.writeBits(1, 0), TI.writeBits(1, 0), TI.writeBits(3, eI.bsmod), TI.writeBits(3, eI.acmod), TI.writeBits(1, eI.lfeon), TI.writeBits(3, 0), TI.writeBits(4, eI.numDepSub), eI.numDepSub > 0 ? TI.writeBits(9, eI.chanLoc) : TI.writeBits(1, 0);
        return mI("dec3", [...QI])
      },
      xR = II => {
        (0, gI.M)(II.info.primingPacket);
        const RI = (0, qI.cb)(II.info.primingPacket.data);
        if (!RI) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return mI("ddts", [...(0, qI.l)(RI)])
      },
      SR = (II, RI) => mI(II, [Array(6).fill(0), HI(1)], [Ts[RI.track.source._codec](RI), gR(RI)]),
      HR = II => VI("stts", 0, 0, [KI(II.timeToSampleTable.length), II.timeToSampleTable.map((II => [KI(II.sampleCount), KI(II.sampleDelta)]))]),
      pR = II => {
        if (II.samples.every((II => "key" === II.type))) return null;
        const RI = [...II.samples.entries()].filter((II => {
          let [, RI] = II;
          return "key" === RI.type
        }));
        return VI("stss", 0, 0, [KI(RI.length), RI.map((II => {
          let [RI] = II;
          return KI(RI + 1)
        }))])
      },
      vR = II => VI("stsc", 0, 0, [KI(II.compactlyCodedChunkTable.length), II.compactlyCodedChunkTable.map((II => [KI(II.firstChunk), KI(II.samplesPerChunk), KI(1)]))]),
      KR = II => {
        if ("audio" === II.type && II.info.requiresPcmTransformation) {
          const {
            sampleSize: RI
          } = (0, QI.V)(II.track.source._codec);
          return VI("stsz", 0, 0, [KI(RI * II.info.numberOfChannels), KI(II.samples.reduce(((RI, sI) => RI + cs(sI.duration, II.timescale)), 0))])
        }
        return VI("stsz", 0, 0, [KI(0), KI(II.samples.length), II.samples.map((II => KI(II.size)))])
      },
      rR = II => II.finalizedChunks.length > 0 && (0, gI.pc)(II.finalizedChunks).offset >= 2 ** 32 ? VI("co64", 0, 0, [KI(II.finalizedChunks.length), II.finalizedChunks.map((II => dI(II.offset)))]) : VI("stco", 0, 0, [KI(II.finalizedChunks.length), II.finalizedChunks.map((II => KI(II.offset)))]),
      dR = II => VI("ctts", 1, 0, [KI(II.compositionTimeOffsetTable.length), II.compositionTimeOffsetTable.map((II => [KI(II.sampleCount), rI(II.sampleCompositionTimeOffset)]))]),
      jR = II => {
        let RI = 1 / 0,
          sI = -1 / 0,
          WI = 1 / 0,
          QI = -1 / 0;
        (0, gI.M)(II.compositionTimeOffsetTable.length > 0), (0, gI.M)(II.samples.length > 0);
        for (let eI = 0; eI < II.compositionTimeOffsetTable.length; eI++) {
          const WI = II.compositionTimeOffsetTable[eI];
          RI = Math.min(RI, WI.sampleCompositionTimeOffset), sI = Math.max(sI, WI.sampleCompositionTimeOffset)
        }
        for (let eI = 0; eI < II.samples.length; eI++) {
          const RI = II.samples[eI];
          WI = Math.min(WI, cs(RI.timestamp, II.timescale)), QI = Math.max(QI, cs(RI.timestamp + RI.duration, II.timescale))
        }
        const TI = Math.max(-RI, 0);
        return QI >= 2 ** 31 ? null : VI("cslg", 0, 0, [rI(TI), rI(RI), rI(sI), rI(WI), rI(QI)])
      },
      nR = II => mI("mvex", void 0, II.map(ZR)),
      ZR = II => VI("trex", 0, 0, [KI(II.track.id), KI(1), KI(0), KI(0), KI(0)]),
      LR = (II, RI) => mI("moof", void 0, [CR(II), ...RI.map(iR)]),
      CR = II => VI("mfhd", 0, 0, [KI(II)]),
      FR = II => {
        let RI = 0,
          sI = 0;
        const WI = "delta" === II.type;
        return sI |= +WI, RI |= WI ? 1 : 2, RI << 24 | sI << 16
      },
      iR = II => mI("traf", void 0, [mR(II), VR(II), DR(II)]),
      mR = II => {
        (0, gI.M)(II.currentChunk);
        let RI = 0;
        RI |= 8, RI |= 16, RI |= 32, RI |= 131072;
        const sI = II.currentChunk.samples[1] ?? II.currentChunk.samples[0],
          WI = {
            duration: sI.timescaleUnitsToNextSample,
            size: sI.size,
            flags: FR(sI)
          };
        return VI("tfhd", 0, 131128, [KI(II.track.id), KI(WI.duration), KI(WI.size), KI(WI.flags)])
      },
      VR = II => ((0, gI.M)(II.currentChunk), VI("tfdt", 1, 0, [dI(cs(II.currentChunk.startTimestamp, II.timescale))])),
      DR = II => {
        (0, gI.M)(II.currentChunk);
        const RI = II.currentChunk.samples.map((II => II.timescaleUnitsToNextSample)),
          sI = II.currentChunk.samples.map((II => II.size)),
          WI = II.currentChunk.samples.map(FR),
          QI = II.currentChunk.samples.map((RI => cs(RI.timestamp - RI.decodeTimestamp, II.timescale))),
          TI = new Set(RI),
          eI = new Set(sI),
          MI = new Set(WI),
          OI = new Set(QI),
          lI = 2 === MI.size && WI[0] !== WI[1],
          AI = TI.size > 1,
          cI = eI.size > 1,
          zI = !lI && MI.size > 1,
          JI = OI.size > 1 || [...OI].some((II => 0 !== II));
        let qI = 0;
        return qI |= 1, qI |= 4 * +lI, qI |= 256 * +AI, qI |= 512 * +cI, qI |= 1024 * +zI, qI |= 2048 * +JI, VI("trun", 1, qI, [KI(II.currentChunk.samples.length), KI(II.currentChunk.offset - II.currentChunk.moofOffset || 0), lI ? KI(WI[0]) : [], II.currentChunk.samples.map(((II, TI) => [AI ? KI(RI[TI]) : [], cI ? KI(sI[TI]) : [], zI ? KI(WI[TI]) : [], JI ? rI(QI[TI]) : []]))])
      },
      BR = II => VI("tfra", 1, 0, [KI(II.track.id), KI(63), KI(II.finalizedChunks.length), II.finalizedChunks.map((RI => [dI(cs(RI.samples[0].timestamp, II.timescale)), dI(RI.moofOffset), KI(RI.trafIndex + 1), KI(1), KI(1)]))]),
      tR = () => VI("mfro", 0, 0, [KI(0)]),
      fR = () => mI("vtte"),
      YR = (II, RI, sI, WI, QI) => mI("vttc", void 0, [null !== QI ? mI("vsid", [rI(QI)]) : null, null !== sI ? mI("iden", [...gI.od.encode(sI)]) : null, null !== RI ? mI("ctim", [...gI.od.encode((0, wI.f)(RI))]) : null, null !== WI ? mI("sttg", [...gI.od.encode(WI)]) : null, mI("payl", [...gI.od.encode(II)])]),
      UR = II => mI("vtta", [...gI.od.encode(II)]),
      GR = II => {
        const RI = [],
          sI = II.format._options.metadataFormat ?? "auto",
          WI = II.output._metadataTags;
        if ("mdir" === sI || "auto" === sI && !II.isQuickTime) {
          const II = PR(WI);
          II && RI.push(II)
        } else if ("mdta" === sI) {
          const II = yR(WI);
          II && RI.push(II)
        } else("udta" === sI || "auto" === sI && II.isQuickTime) && uR(RI, II.output._metadataTags);
        return 0 === RI.length ? null : mI("udta", void 0, RI)
      },
      uR = (II, RI) => {
        for (const {
            key: sI,
            value: WI
          }
          of(0, gI.lc)(RI)) switch (sI) {
          case "title":
            II.push(NR("\xa9nam", WI));
            break;
          case "description":
            II.push(NR("\xa9des", WI));
            break;
          case "artist":
            II.push(NR("\xa9ART", WI));
            break;
          case "album":
            II.push(NR("\xa9alb", WI));
            break;
          case "albumArtist":
            II.push(NR("albr", WI));
            break;
          case "genre":
            II.push(NR("\xa9gen", WI));
            break;
          case "date":
            II.push(NR("\xa9day", WI.toISOString().slice(0, 10)));
            break;
          case "comment":
            II.push(NR("\xa9cmt", WI));
            break;
          case "lyrics":
            II.push(NR("\xa9lyr", WI));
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
            (0, gI.I)(sI)
        }
        if (RI.raw)
          for (const sI in RI.raw) {
            const WI = RI.raw[sI];
            null == WI || 4 !== sI.length || II.some((II => II.type === sI)) || ("string" === typeof WI ? II.push(NR(sI, WI)) : WI instanceof Uint8Array && II.push(mI(sI, Array.from(WI))))
          }
      },
      NR = (II, RI) => {
        const sI = gI.od.encode(RI);
        return mI(II, [HI(sI.length), HI(es("und")), Array.from(sI)])
      },
      aR = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      oR = (II, RI) => {
        const sI = [];
        for (const {
            key: WI,
            value: QI
          }
          of(0, gI.lc)(II)) switch (WI) {
          case "title":
            sI.push({
              key: RI ? "title" : "\xa9nam",
              value: hR(QI)
            });
            break;
          case "description":
            sI.push({
              key: RI ? "description" : "\xa9des",
              value: hR(QI)
            });
            break;
          case "artist":
            sI.push({
              key: RI ? "artist" : "\xa9ART",
              value: hR(QI)
            });
            break;
          case "album":
            sI.push({
              key: RI ? "album" : "\xa9alb",
              value: hR(QI)
            });
            break;
          case "albumArtist":
            sI.push({
              key: RI ? "album_artist" : "aART",
              value: hR(QI)
            });
            break;
          case "comment":
            sI.push({
              key: RI ? "comment" : "\xa9cmt",
              value: hR(QI)
            });
            break;
          case "genre":
            sI.push({
              key: RI ? "genre" : "\xa9gen",
              value: hR(QI)
            });
            break;
          case "beatsPerMinute":
            RI || sI.push({
              key: "tmpo",
              value: mI("data", [KI(21), KI(0), HI(QI)])
            });
            break;
          case "lyrics":
            sI.push({
              key: RI ? "lyrics" : "\xa9lyr",
              value: hR(QI)
            });
            break;
          case "date":
            sI.push({
              key: RI ? "date" : "\xa9day",
              value: hR(QI.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const II of QI) "coverFront" === II.kind && sI.push({
              key: "covr",
              value: mI("data", [KI(aR[II.mimeType] ?? 0), KI(0), Array.from(II.data)])
            });
            break;
          case "trackNumber":
            if (RI) {
              const RI = void 0 !== II.tracksTotal ? `${QI}/${II.tracksTotal}` : QI.toString();
              sI.push({
                key: "track",
                value: hR(RI)
              })
            } else sI.push({
              key: "trkn",
              value: mI("data", [KI(0), KI(0), HI(0), HI(QI), HI(II.tracksTotal ?? 0), HI(0)])
            });
            break;
          case "discNumber":
            RI || sI.push({
              key: "disc",
              value: mI("data", [KI(0), KI(0), HI(0), HI(QI), HI(II.discsTotal ?? 0), HI(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, gI.I)(WI)
        }
        if (II.raw)
          for (const WI in II.raw) {
            const QI = II.raw[WI];
            null == QI || !RI && 4 !== WI.length || sI.some((II => II.key === WI)) || ("string" === typeof QI ? sI.push({
              key: WI,
              value: hR(QI)
            }) : QI instanceof Uint8Array ? sI.push({
              key: WI,
              value: mI("data", [KI(0), KI(0), Array.from(QI)])
            }) : QI instanceof zI.h && sI.push({
              key: WI,
              value: mI("data", [KI(aR[QI.mimeType] ?? 0), KI(0), Array.from(QI.data)])
            }))
          }
        return sI
      },
      PR = II => {
        const RI = oR(II, !1);
        return 0 === RI.length ? null : VI("meta", 0, 0, void 0, [yI(!1, "mdir", "", "appl"), mI("ilst", void 0, RI.map((II => mI(II.key, void 0, [II.value]))))])
      },
      yR = II => {
        const RI = oR(II, !0);
        return 0 === RI.length ? null : mI("meta", void 0, [yI(!1, "mdta", ""), VI("keys", 0, 0, [KI(RI.length)], RI.map((II => mI("mdta", [...gI.od.encode(II.key)])))), mI("ilst", void 0, RI.map(((II, RI) => {
          const sI = String.fromCharCode(...KI(RI + 1));
          return mI(sI, void 0, [II.value])
        })))])
      },
      hR = II => mI("data", [KI(1), KI(0), ...gI.od.encode(II)]),
      Is = (II, RI) => {
        switch (II) {
          case "avc":
            return RI.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return RI
        }
      },
      Rs = {
        avc: II => II.info.decoderConfig && mI("avcC", [...(0, gI.td)(II.info.decoderConfig.description)]),
        hevc: II => II.info.decoderConfig && mI("hvcC", [...(0, gI.td)(II.info.decoderConfig.description)]),
        vp8: lR,
        vp9: lR,
        av1: II => mI("av1C", (0, QI.I)(II.info.decoderConfig.codec)),
        prores: null
      },
      ss = (II, RI, sI) => {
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
            return RI
        }
        if (sI) switch (II) {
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
      Ws = (II, RI) => {
        switch (II) {
          case "aac":
          case "mp3":
          case "vorbis":
            return cR;
          case "opus":
            return XR;
          case "flac":
            return wR;
          case "ac3":
            return kR;
          case "eac3":
            return bR;
          case "dts":
            return xR
        }
        if (RI) switch (II) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return zR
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
            return ER
        }
        return null
      },
      Qs = {
        webvtt: "wvtt"
      },
      Ts = {
        webvtt: II => mI("vttC", [...gI.od.encode(II.info.config.description)])
      },
      es = II => {
        (0, gI.M)(3 === II.length);
        let RI = 0;
        for (let sI = 0; sI < 3; sI++) RI <<= 5, RI += II.charCodeAt(sI) - 96;
        return RI
      };
    var gs = sI(43244),
      Ms = sI(43253);
    const Os = II => {
        const RI = II.filePos,
          sI = lI(II, 9),
          WI = new XI.e(sI);
        if (4095 !== WI.readBits(12)) return null;
        WI.skipBits(1);
        if (0 !== WI.readBits(2)) return null;
        const QI = WI.readBits(1),
          TI = WI.readBits(2) + 1,
          eI = WI.readBits(4);
        if (15 === eI) return null;
        WI.skipBits(1);
        const gI = WI.readBits(3);
        if (0 === gI) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        WI.skipBits(1), WI.skipBits(1), WI.skipBits(1), WI.skipBits(1);
        const MI = WI.readBits(13);
        WI.skipBits(11);
        const OI = WI.readBits(2) + 1;
        if (1 !== OI) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let AI = null;
        return 1 === QI ? II.filePos -= 2 : AI = WI.readBits(16), {
          objectType: TI,
          samplingFrequencyIndex: eI,
          channelConfiguration: gI,
          frameLength: MI,
          numberOfAacFrames: OI,
          crcCheck: AI,
          startPos: RI
        }
      },
      ls = 57600,
      As = II => {
        const RI = {},
          sI = II.track;
        return void 0 !== sI.metadata.name && (RI.name = sI.metadata.name), RI
      },
      cs = function(II, RI) {
        const sI = II * RI;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(sI) : sI
      },
      zs = II => {
        if (0 === II.samples.length) return 0;
        let RI = 1 / 0,
          sI = -1 / 0;
        for (let WI = 0; WI < II.samples.length; WI++) {
          const QI = II.samples[WI];
          QI.timestamp < RI && (RI = QI.timestamp), QI.timestamp + QI.duration > sI && (sI = QI.timestamp + QI.duration)
        }
        return RI === 1 / 0 ? 0 : sI - RI
      };
    class qs extends JI {
      constructor(II, RI) {
        super(II), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new Ms.d, this.auxWriter = new gs.c(this.auxTarget, !1), this.auxBoxWriter = new kI(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, gI.Hc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = RI, this.formatOptions = {
          ...RI._options
        }, this.isQuickTime = RI instanceof Ds, this.isCmaf = RI instanceof Vs, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (RI instanceof Vs ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const II = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((II => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : II instanceof Ms.d)), this.boxWriter = new kI(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof Ms.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const II = await this.output._getInitTarget(),
            RI = new gs.c(II, !0);
          RI.start(), this.initWriter = RI, this.initBoxWriter = new kI(RI)
        }
        const RI = this.output.tracks.some((II => II.isVideoTrack() && "avc" === II.source._codec));
        {
          const II = this.initBoxWriter ?? this.boxWriter;
          if ((0, gI.M)(II), this.formatOptions.onFtyp && II.writer.startTrackingWrites(), II.writeBox((II => {
              const RI = 512;
              return II.isQuickTime ? mI("ftyp", [FI("qt  "), KI(RI), FI("qt  ")]) : II.fragmented ? II.cmaf ? mI("ftyp", [FI("iso5"), KI(RI), FI("iso5"), FI("iso6"), FI("mp41"), FI("cmfc"), FI("dash")]) : mI("ftyp", [FI("iso5"), KI(RI), FI("iso5"), FI("iso6"), FI("mp41")]) : mI("ftyp", [FI("isom"), KI(RI), FI("isom"), II.holdsAvc ? FI("avc1") : [], FI("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: RI,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: RI,
              start: sI
            } = II.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(RI, sI)
          }
          this.ftypSize = II.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const sI of this.output.tracks)
            if (void 0 === sI.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, gI.M)(this.writer), (0, gI.M)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = tI(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const sI of this.output.tracks) sI.isVideoTrack() && sI.metadata.decoderConfig ? this.getVideoTrackData(sI, sI.metadata.primingPacket ?? null, {
          decoderConfig: sI.metadata.decoderConfig
        }) : sI.isAudioTrack() && sI.metadata.decoderConfig && this.getAudioTrackData(sI, sI.metadata.primingPacket ?? null, {
          decoderConfig: sI.metadata.decoderConfig
        });
        II()
      }
      allTracksAreKnown() {
        for (const II of this.output.tracks)
          if (!II.source._closed && !this.trackDatas.some((RI => RI.track === II))) return !1;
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
          let RI = (II.hasVideo ? "video/" : II.hasAudio ? "audio/" : "application/") + (II.isQuickTime ? "quicktime" : "mp4");
          II.codecStrings.length > 0 && (RI += `; codecs="${[...new Set(II.codecStrings)].join(", ")}"`);
          return RI
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((II => "video" === II.type)),
          hasAudio: this.trackDatas.some((II => "audio" === II.type)),
          codecStrings: II
        })
      }
      getVideoTrackData(II, RI, sI) {
        const WI = this.trackDatas.find((RI => RI.track === II));
        if (WI) return WI;
        (0, QI.cb)(sI, II.source._codec), (0, gI.M)(sI), (0, gI.M)(sI.decoderConfig);
        const TI = {
          ...sI.decoderConfig
        };
        (0, gI.M)(void 0 !== TI.codedWidth), (0, gI.M)(void 0 !== TI.codedHeight);
        let eI = !1;
        if ("avc" !== II.source._codec || TI.description) {
          if ("hevc" === II.source._codec && !TI.description) {
            if (!RI) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const II = (0, qI.N)(RI.data);
            if (!II) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            TI.description = (0, qI.sb)(II), eI = !0
          }
        } else {
          if (!RI) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const II = (0, qI.K)(RI.data);
          if (!II) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          TI.description = (0, qI.ob)(II), eI = !0
        }
        const MI = (0, gI.ob)(1 / (II.metadata.frameRate ?? ls), 1e6).den,
          OI = TI.displayAspectWidth,
          lI = TI.displayAspectHeight,
          AI = void 0 === OI || void 0 === lI ? {
            num: 1,
            den: 1
          } : (0, gI.hd)({
            num: OI * TI.codedHeight,
            den: lI * TI.codedWidth
          }),
          cI = "ap4h" === TI.codec || "ap4x" === TI.codec,
          zI = {
            muxer: this,
            track: II,
            type: "video",
            info: {
              width: TI.codedWidth,
              height: TI.codedHeight,
              pixelAspectRatio: AI,
              decoderConfig: TI,
              requiresAnnexBTransformation: eI,
              hasAlphaChannel: cI
            },
            timescale: MI,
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
        return this.trackDatas.push(zI), this.trackDatas.sort(((II, RI) => II.track.id - RI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), zI
      }
      getAudioTrackData(II, RI, sI) {
        const TI = this.trackDatas.find((RI => RI.track === II));
        if (TI) return TI;
        (0, QI.Z)(sI, II.source._codec), (0, gI.M)(sI), (0, gI.M)(sI.decoderConfig);
        const eI = {
          ...sI.decoderConfig
        };
        let OI = !1;
        if ("aac" === II.source._codec && !eI.description) {
          if (!RI) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const II = Os(MI.tempFromBytes(RI.data));
          if (!II) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const sI = WI.c[II.samplingFrequencyIndex],
            QI = WI.b[II.channelConfiguration];
          if (void 0 === sI || void 0 === QI) throw new Error("Invalid ADTS frame header.");
          eI.description = (0, WI.d)({
            objectType: II.objectType,
            outputSampleRate: sI,
            outputNumberOfChannels: QI
          }), OI = !0
        }
        if (!RI) {
          if ("ac3" === II.source._codec || "eac3" === II.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === II.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const lI = {
          muxer: this,
          track: II,
          type: "audio",
          info: {
            numberOfChannels: sI.decoderConfig.numberOfChannels,
            sampleRate: sI.decoderConfig.sampleRate,
            decoderConfig: eI,
            requiresPcmTransformation: !this.isFragmented && QI.t.includes(II.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: OI,
            primingPacket: RI
          },
          timescale: eI.sampleRate,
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
        return this.trackDatas.push(lI), this.trackDatas.sort(((II, RI) => II.track.id - RI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), lI
      }
      getSubtitleTrackData(II, RI) {
        const sI = this.trackDatas.find((RI => RI.track === II));
        if (sI) return sI;
        (0, QI.ab)(RI), (0, gI.M)(RI), (0, gI.M)(RI.config);
        const WI = {
          muxer: this,
          track: II,
          type: "subtitle",
          info: {
            config: RI.config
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
        return this.trackDatas.push(WI), this.trackDatas.sort(((II, RI) => II.track.id - RI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), WI
      }
      async addEncodedVideoPacket(II, RI, sI) {
        const WI = await this.mutex.acquire();
        try {
          const WI = this.getVideoTrackData(II, RI, sI);
          let QI = RI.data;
          if (WI.info.requiresAnnexBTransformation) {
            const II = [...(0, qI._)(QI)].map((II => QI.subarray(II.offset, II.offset + II.length)));
            if (0 === II.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            QI = (0, qI.r)(II, 4)
          }
          this.validateTimestamp(WI.track, RI.timestamp, "key" === RI.type);
          const TI = this.createSampleForTrack(WI, QI, RI.timestamp, RI.duration, RI.type);
          await this.registerSample(WI, TI)
        } finally {
          WI()
        }
      }
      async addEncodedAudioPacket(II, RI, sI) {
        const WI = await this.mutex.acquire();
        try {
          const WI = this.getAudioTrackData(II, RI, sI);
          let TI = RI.data;
          if (WI.info.requiresAdtsStripping) {
            const II = Os(MI.tempFromBytes(TI));
            if (!II) throw new Error("Expected ADTS frame, didn't get one.");
            const RI = null === II.crcCheck ? 7 : 9;
            TI = TI.subarray(RI)
          }
          this.validateTimestamp(WI.track, RI.timestamp, "key" === RI.type);
          let eI = RI.timestamp,
            gI = RI.duration;
          if (WI.info.requiresPcmTransformation) {
            const II = (0, QI.V)(WI.info.decoderConfig.codec).sampleSize * WI.info.numberOfChannels;
            if (gI = TI.byteLength / II / WI.info.sampleRate, null !== WI.info.expectedNextPcmPacketTimestamp) {
              const II = eI - WI.info.expectedNextPcmPacketTimestamp;
              if (II < .01) eI = WI.info.expectedNextPcmPacketTimestamp;
              else {
                const RI = await this.padWithSilence(WI, WI.info.expectedNextPcmPacketTimestamp, II);
                eI = WI.info.expectedNextPcmPacketTimestamp + RI
              }
            }
            WI.info.expectedNextPcmPacketTimestamp = eI + gI
          }
          const OI = this.createSampleForTrack(WI, TI, eI, gI, RI.type);
          await this.registerSample(WI, OI)
        } finally {
          WI()
        }
      }
      async padWithSilence(II, RI, sI) {
        const WI = cs(sI, II.timescale);
        if (sI = WI / II.timescale, WI > 0) {
          const {
            sampleSize: TI,
            silentValue: eI
          } = (0, QI.V)(II.info.decoderConfig.codec), gI = WI * II.info.numberOfChannels, MI = new Uint8Array(TI * gI).fill(eI), OI = this.createSampleForTrack(II, new Uint8Array(MI.buffer), RI, sI, "key");
          await this.registerSample(II, OI)
        }
        return sI
      }
      async addSubtitleCue(II, RI, sI) {
        const WI = await this.mutex.acquire();
        try {
          const WI = this.getSubtitleTrackData(II, sI);
          this.validateTimestamp(WI.track, RI.timestamp, !0), "webvtt" === II.source._codec && (WI.cueQueue.push(RI), await this.processWebVTTCues(WI, RI.timestamp))
        } finally {
          WI()
        }
      }
      async processWebVTTCues(II, RI) {
        for (; II.cueQueue.length > 0;) {
          II.lastCueEndTimestamp ??= Math.min(0, II.cueQueue[0].timestamp);
          const sI = new Set([]);
          for (const OI of II.cueQueue)(0, gI.M)(OI.timestamp <= RI), (0, gI.M)(II.lastCueEndTimestamp <= OI.timestamp + OI.duration), sI.add(Math.max(OI.timestamp, II.lastCueEndTimestamp)), sI.add(OI.timestamp + OI.duration);
          const WI = [...sI].sort(((II, RI) => II - RI)),
            QI = WI[0],
            TI = WI[1] ?? QI;
          if (RI < TI) break;
          if (II.lastCueEndTimestamp < QI) {
            this.auxWriter.seek(0);
            const RI = fR();
            this.auxBoxWriter.writeBox(RI);
            const sI = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              WI = this.createSampleForTrack(II, sI, II.lastCueEndTimestamp, QI - II.lastCueEndTimestamp, "key");
            await this.registerSample(II, WI), II.lastCueEndTimestamp = QI
          }
          this.auxWriter.seek(0);
          for (let RI = 0; RI < II.cueQueue.length; RI++) {
            const sI = II.cueQueue[RI];
            if (sI.timestamp >= TI) break;
            wI.j.lastIndex = 0;
            const WI = wI.j.test(sI.text),
              eI = sI.timestamp + sI.duration;
            let gI = II.cueToSourceId.get(sI);
            if (void 0 === gI && TI < eI && (gI = II.nextSourceId++, II.cueToSourceId.set(sI, gI)), sI.notes) {
              const II = UR(sI.notes);
              this.auxBoxWriter.writeBox(II)
            }
            const MI = YR(sI.text, WI ? QI : null, sI.identifier ?? null, sI.settings ?? null, gI ?? null);
            this.auxBoxWriter.writeBox(MI), eI === TI && II.cueQueue.splice(RI--, 1)
          }
          const eI = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            MI = this.createSampleForTrack(II, eI, QI, TI - QI, "key");
          await this.registerSample(II, MI), II.lastCueEndTimestamp = TI
        }
      }
      createSampleForTrack(II, RI, sI, WI, QI) {
        return {
          timestamp: sI,
          decodeTimestamp: sI,
          duration: WI,
          data: RI,
          size: RI.byteLength,
          type: QI,
          timescaleUnitsToNextSample: cs(WI, II.timescale)
        }
      }
      processTimestamps(II, RI) {
        if (0 === II.timestampProcessingQueue.length) return;
        if ("audio" === II.type && II.info.requiresPcmTransformation) {
          (0, gI.M)(!this.isFragmented), II.startTimestampOffset ??= II.timestampProcessingQueue[0].timestamp;
          let RI = 0;
          for (let sI = 0; sI < II.timestampProcessingQueue.length; sI++) {
            const WI = II.timestampProcessingQueue[sI];
            RI += cs(WI.duration, II.timescale)
          }
          if (0 === II.timeToSampleTable.length) II.timeToSampleTable.push({
            sampleCount: RI,
            sampleDelta: 1
          });
          else {
            (0, gI.pc)(II.timeToSampleTable).sampleCount += RI
          }
          return void(II.timestampProcessingQueue.length = 0)
        }
        const sI = II.timestampProcessingQueue.map((II => II.timestamp)).sort(((II, RI) => II - RI));
        this.isFragmented ? II.startTimestampOffset ??= Math.min(sI[0], 0) : II.startTimestampOffset ??= sI[0];
        for (let WI = 0; WI < II.timestampProcessingQueue.length; WI++) {
          const RI = II.timestampProcessingQueue[WI];
          RI.decodeTimestamp = sI[WI];
          const QI = cs(RI.timestamp - RI.decodeTimestamp, II.timescale),
            TI = cs(RI.duration, II.timescale);
          if (null !== II.lastTimescaleUnits) {
            (0, gI.M)(II.lastSample);
            const sI = cs(RI.decodeTimestamp, II.timescale, !1),
              WI = Math.round(sI - II.lastTimescaleUnits);
            if ((0, gI.M)(WI >= 0), II.lastTimescaleUnits += WI, II.lastSample.timescaleUnitsToNextSample = WI, !this.isFragmented) {
              let RI = (0, gI.pc)(II.timeToSampleTable);
              if ((0, gI.M)(RI), 1 === RI.sampleCount) {
                RI.sampleDelta = WI;
                const sI = II.timeToSampleTable[II.timeToSampleTable.length - 2];
                sI && sI.sampleDelta === WI && (sI.sampleCount++, II.timeToSampleTable.pop(), RI = sI)
              } else RI.sampleDelta !== WI && (RI.sampleCount--, II.timeToSampleTable.push(RI = {
                sampleCount: 1,
                sampleDelta: WI
              }));
              RI.sampleDelta === TI ? RI.sampleCount++ : II.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: TI
              });
              const sI = (0, gI.pc)(II.compositionTimeOffsetTable);
              (0, gI.M)(sI), sI.sampleCompositionTimeOffset === QI ? sI.sampleCount++ : II.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: QI
              })
            }
          } else II.lastTimescaleUnits = cs(RI.decodeTimestamp, II.timescale, !1), this.isFragmented || (II.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: TI
          }), II.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: QI
          }));
          II.lastSample = RI
        }
        if (II.timestampProcessingQueue.length = 0, (0, gI.M)(II.lastSample), (0, gI.M)(null !== II.lastTimescaleUnits), void 0 !== RI && 0 === II.lastSample.timescaleUnitsToNextSample) {
          (0, gI.M)("key" === RI.type);
          const sI = cs(RI.timestamp, II.timescale, !1),
            WI = Math.round(sI - II.lastTimescaleUnits);
          II.lastSample.timescaleUnitsToNextSample = WI
        }
      }
      async registerSample(II, RI) {
        "key" === RI.type && this.processTimestamps(II, RI), II.timestampProcessingQueue.push(RI), this.isFragmented ? (II.sampleQueue.push(RI), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(II, RI) : await this.addSampleToTrack(II, RI)
      }
      async addSampleToTrack(II, RI) {
        if (!this.isFragmented && (II.samples.push(RI), "reserve" === this.fastStart)) {
          const RI = II.track.metadata.maximumPacketCount;
          if ((0, gI.M)(void 0 !== RI), II.samples.length > RI) throw new Error(`Track #${II.track.id} has already reached the maximum packet count (${RI}). Either add less packets or increase the maximum packet count.`)
        }
        let sI = !1;
        if (II.currentChunk) {
          II.currentChunk.startTimestamp = Math.min(II.currentChunk.startTimestamp, RI.timestamp);
          const WI = RI.timestamp - II.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const QI = this.trackDatas.every((sI => {
              if (II === sI) return "key" === RI.type;
              const WI = sI.sampleQueue[0];
              return WI ? "key" === WI.type : sI.closed
            }));
            WI >= this.minimumFragmentDuration && QI && RI.timestamp > this.maxWrittenTimestamp && (sI = !0, await this.finalizeFragment())
          } else sI = WI >= .5
        } else sI = !0;
        sI && (II.currentChunk && await this.finalizeCurrentChunk(II), II.currentChunk = {
          startTimestamp: RI.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, gI.M)(II.currentChunk), II.currentChunk.samples.push(RI), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, RI.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, RI.timestamp + RI.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, RI.timestamp))
      }
      async finalizeCurrentChunk(II) {
        if ((0, gI.M)(!this.isFragmented), (0, gI.M)(this.writer), !II.currentChunk) return;
        II.finalizedChunks.push(II.currentChunk), this.finalizedChunks.push(II.currentChunk);
        let RI = II.currentChunk.samples.length;
        if ("audio" === II.type && II.info.requiresPcmTransformation && (RI = II.currentChunk.samples.reduce(((RI, sI) => RI + cs(sI.duration, II.timescale)), 0)), 0 !== II.compactlyCodedChunkTable.length && (0, gI.pc)(II.compactlyCodedChunkTable).samplesPerChunk === RI || II.compactlyCodedChunkTable.push({
            firstChunk: II.finalizedChunks.length,
            samplesPerChunk: RI
          }), "in-memory" !== this.fastStart) {
          II.currentChunk.offset = this.writer.getPos();
          for (const RI of II.currentChunk.samples)(0, gI.M)(RI.data), this.writer.write(RI.data), RI.data = null;
          await this.writer.flush()
        } else II.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, gI.M)(this.isFragmented), II || this.allTracksAreKnown()) II: for (;;) {
          let RI = null,
            sI = 1 / 0;
          for (const QI of this.trackDatas) {
            if (!II && 0 === QI.sampleQueue.length && !QI.closed) break II;
            QI.sampleQueue.length > 0 && QI.sampleQueue[0].timestamp < sI && (RI = QI, sI = QI.sampleQueue[0].timestamp)
          }
          if (!RI) break;
          const WI = RI.sampleQueue.shift();
          await this.addSampleToTrack(RI, WI)
        }
      }
      async finalizeFragment() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, gI.M)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const II = this.initBoxWriter ?? this.boxWriter;
          (0, gI.M)(II), this.formatOptions.onMoov && II.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const RI = fI(this);
          if (II.writeBox(RI), this.formatOptions.onMoov) {
            const {
              data: RI,
              start: sI
            } = II.writer.stopTrackingWrites();
            this.formatOptions.onMoov(RI, sI)
          }
          if (this.isCmaf) {
            (0, gI.M)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new kI(this.writer);
            const II = this.boxWriter.measureBox(DI()),
              RI = this.boxWriter.measureBox(BI(this, 0));
            this.segmentHeaderSize = II + RI, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, gI.M)(this.writer), (0, gI.M)(this.boxWriter);
        const RI = this.trackDatas.filter((II => II.currentChunk));
        if (0 === RI.length) return void(II && await this.writer.flush());
        const sI = this.nextFragmentNumber++,
          WI = LR(sI, RI),
          QI = this.writer.getPos(),
          TI = QI + this.boxWriter.measureBox(WI);
        let eI = TI + 8,
          MI = 1 / 0;
        for (let zI = 0; zI < RI.length; zI++) {
          const II = RI[zI];
          (0, gI.M)(II.currentChunk), (0, gI.M)(null !== II.startTimestampOffset), II.currentChunk.offset = eI, II.currentChunk.moofOffset = QI, II.currentChunk.trafIndex = zI, II.currentChunk.startTimestamp -= II.startTimestampOffset;
          for (const RI of II.currentChunk.samples) eI += RI.size, RI.timestamp -= II.startTimestampOffset, RI.decodeTimestamp -= II.startTimestampOffset;
          MI = Math.min(MI, II.currentChunk.startTimestamp)
        }
        const OI = eI - TI,
          lI = OI >= 2 ** 32;
        if (lI)
          for (const gI of RI) gI.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const AI = LR(sI, RI);
        if (this.boxWriter.writeBox(AI), this.formatOptions.onMoof) {
          const {
            data: II,
            start: RI
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(II, RI, MI)
        }(0, gI.M)(this.writer.getPos() === TI), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const cI = tI(lI);
        cI.size = OI, this.boxWriter.writeBox(cI), this.writer.seek(TI + (lI ? 16 : 8));
        for (const gI of RI)
          for (const II of gI.currentChunk.samples) this.writer.write(II.data), II.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: II,
            start: RI
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(II, RI)
        }
        for (const gI of RI) gI.finalizedChunks.push(gI.currentChunk), this.finalizedChunks.push(gI.currentChunk), gI.currentChunk = null;
        II && await this.writer.flush()
      }
      async registerSampleFastStartReserve(II, RI) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(II, RI)) : II.sampleQueue.push(RI)
      }
      async createFastStartReserveMdat() {
        (0, gI.M)(this.writer), (0, gI.M)(this.boxWriter), this.ensureOneEnabledTrack();
        const II = fI(this),
          RI = this.boxWriter.measureBox(II) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, gI.M)(null !== this.ftypSize), this.writer.seek(this.ftypSize + RI), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = tI(!0), this.boxWriter.writeBox(this.mdat);
        for (const sI of this.trackDatas) {
          for (const II of sI.sampleQueue) await this.addSampleToTrack(sI, II);
          sI.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, gI.M)("reserve" === this.fastStart);
        let II = 0;
        for (const RI of this.trackDatas) {
          const sI = RI.track.metadata.maximumPacketCount;
          (0, gI.M)(void 0 !== sI), II += 8 * Math.ceil(2 / 3 * sI), II += 4 * sI, II += 8 * Math.ceil(2 / 3 * sI), II += 12 * Math.ceil(2 / 3 * sI), II += 4 * sI, II += 8 * sI
        }
        return II
      }
      async onTrackClose(II) {
        const RI = await this.mutex.acquire(),
          sI = this.trackDatas.find((RI => RI.track === II));
        sI && (sI.closed = !0, "subtitle" === sI.type && "webvtt" === II.source._codec && await this.processWebVTTCues(sI, 1 / 0), this.processTimestamps(sI)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), RI()
      }
      ensureOneEnabledTrack() {
        for (const II of ["video", "audio", "subtitle"]) {
          const RI = this.trackDatas.filter((RI => RI.type === II));
          if (0 === RI.length) continue;
          if (!RI.some((II => !1 !== II.track.metadata.disposition?.default))) {
            const II = RI[0];
            II.track.metadata.disposition = {
              ...II.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, gI.M)(this.isFragmented);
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
        for (const sI of this.trackDatas) sI.closed = !0, "subtitle" === sI.type && "webvtt" === sI.track.source._codec && await this.processWebVTTCues(sI, 1 / 0), this.processTimestamps(sI);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const sI of this.trackDatas) {
            await this.finalizeCurrentChunk(sI);
            const II = zs(sI);
            if (II > 0) {
              let RI = 0;
              for (const II of sI.samples) RI += II.size;
              sI.avgBitrate = Math.round(8 * RI / II)
            } else sI.avgBitrate = 0;
            let RI = 0,
              WI = 0,
              QI = 0;
            for (let TI = 0; TI < sI.samples.length; TI++) {
              const II = sI.samples[TI];
              for (WI += II.size; II.decodeTimestamp - sI.samples[RI].decodeTimestamp >= 1;) WI -= sI.samples[RI].size, RI++;
              QI = Math.max(QI, WI)
            }
            if (sI.maxBitrate = 8 * QI, null !== sI.startTimestampOffset)
              for (let TI = 0; TI < sI.samples.length; TI++) {
                const II = sI.samples[TI];
                II.timestamp -= sI.startTimestampOffset, II.decodeTimestamp -= sI.startTimestampOffset
              }
          }
        if ((0, gI.M)(this.writer), (0, gI.M)(this.boxWriter), "in-memory" === this.fastStart) {
          let II;
          this.mdat = tI(!1);
          for (let sI = 0; sI < 2; sI++) {
            const RI = fI(this),
              sI = this.boxWriter.measureBox(RI);
            II = this.boxWriter.measureBox(this.mdat);
            let WI = this.writer.getPos() + sI + II;
            for (const QI of this.finalizedChunks) {
              QI.offset = WI;
              for (const {
                  data: RI
                }
                of QI.samples)(0, gI.M)(RI), WI += RI.byteLength, II += RI.byteLength
            }
            if (WI < 2 ** 32) break;
            II >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const RI = fI(this);
          if (this.boxWriter.writeBox(RI), this.formatOptions.onMoov) {
            const {
              data: II,
              start: RI
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(II, RI)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = II, this.boxWriter.writeBox(this.mdat);
          for (const sI of this.finalizedChunks)
            for (const II of sI.samples)(0, gI.M)(II.data), this.writer.write(II.data), II.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: II,
              start: RI
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(II, RI)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const II = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(DI()), this.boxWriter.writeBox(BI(this, II))
          } else {
            const II = this.writer.getPos(),
              sI = (RI = this.trackDatas, mI("mfra", void 0, [...RI.map(BR), tR()]));
            this.boxWriter.writeBox(sI);
            const WI = this.writer.getPos() - II;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(WI)
          }
        else {
          (0, gI.M)(this.mdat);
          const II = this.boxWriter.offsets.get(this.mdat);
          (0, gI.M)(void 0 !== II);
          const RI = this.writer.getPos() - II;
          if (this.mdat.size = RI, this.mdat.largeSize = RI >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: II,
              start: RI
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(II, RI)
          }
          const sI = fI(this);
          if ("reserve" === this.fastStart) {
            (0, gI.M)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(sI);
            const II = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: II
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(sI);
          if (this.formatOptions.onMoov) {
            const {
              data: II,
              start: RI
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(II, RI)
          }
        }
        var RI;
        II()
      }
    }
    class Xs {
      constructor(II) {
        this.value = II
      }
    }
    class ws {
      constructor(II) {
        this.value = II
      }
    }
    class Es {
      constructor(II) {
        this.value = II
      }
    }
    class ks {
      constructor(II) {
        this.value = II
      }
    }
    var bs;
    ! function(II) {
      II[II.EBML = 440786851] = "EBML", II[II.EBMLVersion = 17030] = "EBMLVersion", II[II.EBMLReadVersion = 17143] = "EBMLReadVersion", II[II.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", II[II.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", II[II.DocType = 17026] = "DocType", II[II.DocTypeVersion = 17031] = "DocTypeVersion", II[II.DocTypeReadVersion = 17029] = "DocTypeReadVersion", II[II.Void = 236] = "Void", II[II.Segment = 408125543] = "Segment", II[II.SeekHead = 290298740] = "SeekHead", II[II.Seek = 19899] = "Seek", II[II.SeekID = 21419] = "SeekID", II[II.SeekPosition = 21420] = "SeekPosition", II[II.Duration = 17545] = "Duration", II[II.Info = 357149030] = "Info", II[II.TimestampScale = 2807729] = "TimestampScale", II[II.MuxingApp = 19840] = "MuxingApp", II[II.WritingApp = 22337] = "WritingApp", II[II.Tracks = 374648427] = "Tracks", II[II.TrackEntry = 174] = "TrackEntry", II[II.TrackNumber = 215] = "TrackNumber", II[II.TrackUID = 29637] = "TrackUID", II[II.TrackType = 131] = "TrackType", II[II.FlagEnabled = 185] = "FlagEnabled", II[II.FlagDefault = 136] = "FlagDefault", II[II.FlagForced = 21930] = "FlagForced", II[II.FlagOriginal = 21934] = "FlagOriginal", II[II.FlagHearingImpaired = 21931] = "FlagHearingImpaired", II[II.FlagVisualImpaired = 21932] = "FlagVisualImpaired", II[II.FlagCommentary = 21935] = "FlagCommentary", II[II.FlagLacing = 156] = "FlagLacing", II[II.Name = 21358] = "Name", II[II.Language = 2274716] = "Language", II[II.LanguageBCP47 = 2274717] = "LanguageBCP47", II[II.CodecID = 134] = "CodecID", II[II.CodecPrivate = 25506] = "CodecPrivate", II[II.CodecDelay = 22186] = "CodecDelay", II[II.SeekPreRoll = 22203] = "SeekPreRoll", II[II.DefaultDuration = 2352003] = "DefaultDuration", II[II.Video = 224] = "Video", II[II.PixelWidth = 176] = "PixelWidth", II[II.PixelHeight = 186] = "PixelHeight", II[II.DisplayWidth = 21680] = "DisplayWidth", II[II.DisplayHeight = 21690] = "DisplayHeight", II[II.DisplayUnit = 21682] = "DisplayUnit", II[II.AlphaMode = 21440] = "AlphaMode", II[II.Audio = 225] = "Audio", II[II.SamplingFrequency = 181] = "SamplingFrequency", II[II.Channels = 159] = "Channels", II[II.BitDepth = 25188] = "BitDepth", II[II.SimpleBlock = 163] = "SimpleBlock", II[II.BlockGroup = 160] = "BlockGroup", II[II.Block = 161] = "Block", II[II.BlockAdditions = 30113] = "BlockAdditions", II[II.BlockMore = 166] = "BlockMore", II[II.BlockAdditional = 165] = "BlockAdditional", II[II.BlockAddID = 238] = "BlockAddID", II[II.BlockDuration = 155] = "BlockDuration", II[II.ReferenceBlock = 251] = "ReferenceBlock", II[II.Cluster = 524531317] = "Cluster", II[II.Timestamp = 231] = "Timestamp", II[II.Cues = 475249515] = "Cues", II[II.CuePoint = 187] = "CuePoint", II[II.CueTime = 179] = "CueTime", II[II.CueTrackPositions = 183] = "CueTrackPositions", II[II.CueTrack = 247] = "CueTrack", II[II.CueClusterPosition = 241] = "CueClusterPosition", II[II.Colour = 21936] = "Colour", II[II.MatrixCoefficients = 21937] = "MatrixCoefficients", II[II.TransferCharacteristics = 21946] = "TransferCharacteristics", II[II.Primaries = 21947] = "Primaries", II[II.Range = 21945] = "Range", II[II.Projection = 30320] = "Projection", II[II.ProjectionType = 30321] = "ProjectionType", II[II.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", II[II.ProjectionPosePitch = 30324] = "ProjectionPosePitch", II[II.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", II[II.Attachments = 423732329] = "Attachments", II[II.AttachedFile = 24999] = "AttachedFile", II[II.FileDescription = 18046] = "FileDescription", II[II.FileName = 18030] = "FileName", II[II.FileMediaType = 18016] = "FileMediaType", II[II.FileData = 18012] = "FileData", II[II.FileUID = 18094] = "FileUID", II[II.Chapters = 272869232] = "Chapters", II[II.Tags = 307544935] = "Tags", II[II.Tag = 29555] = "Tag", II[II.Targets = 25536] = "Targets", II[II.TargetTypeValue = 26826] = "TargetTypeValue", II[II.TargetType = 25546] = "TargetType", II[II.TagTrackUID = 25541] = "TagTrackUID", II[II.TagEditionUID = 25545] = "TagEditionUID", II[II.TagChapterUID = 25540] = "TagChapterUID", II[II.TagAttachmentUID = 25542] = "TagAttachmentUID", II[II.SimpleTag = 26568] = "SimpleTag", II[II.TagName = 17827] = "TagName", II[II.TagLanguage = 17530] = "TagLanguage", II[II.TagString = 17543] = "TagString", II[II.TagBinary = 17541] = "TagBinary", II[II.ContentEncodings = 28032] = "ContentEncodings", II[II.ContentEncoding = 25152] = "ContentEncoding", II[II.ContentEncodingOrder = 20529] = "ContentEncodingOrder", II[II.ContentEncodingScope = 20530] = "ContentEncodingScope", II[II.ContentCompression = 20532] = "ContentCompression", II[II.ContentCompAlgo = 16980] = "ContentCompAlgo", II[II.ContentCompSettings = 16981] = "ContentCompSettings", II[II.ContentEncryption = 20533] = "ContentEncryption"
    }(bs || (bs = {}));
    bs.EBML, bs.Segment, bs.SeekHead, bs.Info, bs.Cluster, bs.Tracks, bs.Cues, bs.Attachments, bs.Chapters, bs.Tags;
    const xs = II => II < 256 ? 1 : II < 65536 ? 2 : II < 1 << 24 ? 3 : II < 2 ** 32 ? 4 : II < 2 ** 40 ? 5 : 6,
      Ss = II => II < 256n ? 1 : II < 65536n ? 2 : II < 1n << 24n ? 3 : II < 1n << 32n ? 4 : II < 1n << 40n ? 5 : II < 1n << 48n ? 6 : II < 1n << 56n ? 7 : 8,
      Hs = II => II >= -64 && II < 64 ? 1 : II >= -8192 && II < 8192 ? 2 : II >= -1048576 && II < 1 << 20 ? 3 : II >= -(1 << 27) && II < 1 << 27 ? 4 : II >= -(2 ** 34) && II < 2 ** 34 ? 5 : 6;
    class ps {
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
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xs(II),
          sI = 0;
        switch (RI) {
          case 6:
            this.helperView.setUint8(sI++, II / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(sI++, II / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(sI++, II >> 24);
          case 3:
            this.helperView.setUint8(sI++, II >> 16);
          case 2:
            this.helperView.setUint8(sI++, II >> 8);
          case 1:
            this.helperView.setUint8(sI++, II);
            break;
          default:
            throw new Error("Bad unsigned int size " + RI)
        }
        this.writer.write(this.helper.subarray(0, sI))
      }
      writeUnsignedBigInt(II) {
        let RI = 0;
        for (let sI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ss(II)) - 1; sI >= 0; sI--) this.helperView.setUint8(RI++, Number(II >> BigInt(8 * sI) & 0xffn));
        this.writer.write(this.helper.subarray(0, RI))
      }
      writeSignedInt(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hs(II);
        II < 0 && (II += 2 ** (8 * RI)), this.writeUnsignedInt(II, RI)
      }
      writeVarInt(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (II => {
            if (II < 127) return 1;
            if (II < 16383) return 2;
            if (II < 2097151) return 3;
            if (II < 268435455) return 4;
            if (II < 2 ** 35 - 1) return 5;
            if (II < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + II)
          })(II),
          sI = 0;
        switch (RI) {
          case 1:
            this.helperView.setUint8(sI++, 128 | II);
            break;
          case 2:
            this.helperView.setUint8(sI++, 64 | II >> 8), this.helperView.setUint8(sI++, II);
            break;
          case 3:
            this.helperView.setUint8(sI++, 32 | II >> 16), this.helperView.setUint8(sI++, II >> 8), this.helperView.setUint8(sI++, II);
            break;
          case 4:
            this.helperView.setUint8(sI++, 16 | II >> 24), this.helperView.setUint8(sI++, II >> 16), this.helperView.setUint8(sI++, II >> 8), this.helperView.setUint8(sI++, II);
            break;
          case 5:
            this.helperView.setUint8(sI++, 8 | II / 2 ** 32 & 7), this.helperView.setUint8(sI++, II >> 24), this.helperView.setUint8(sI++, II >> 16), this.helperView.setUint8(sI++, II >> 8), this.helperView.setUint8(sI++, II);
            break;
          case 6:
            this.helperView.setUint8(sI++, 4 | II / 2 ** 40 & 3), this.helperView.setUint8(sI++, II / 2 ** 32 | 0), this.helperView.setUint8(sI++, II >> 24), this.helperView.setUint8(sI++, II >> 16), this.helperView.setUint8(sI++, II >> 8), this.helperView.setUint8(sI++, II);
            break;
          default:
            throw new Error("Bad EBML varint size " + RI)
        }
        this.writer.write(this.helper.subarray(0, sI))
      }
      writeAsciiString(II) {
        this.writer.write(new Uint8Array(II.split("").map((II => II.charCodeAt(0)))))
      }
      writeEBML(II) {
        if (null !== II)
          if (II instanceof Uint8Array) this.writer.write(II);
          else if (Array.isArray(II))
          for (const RI of II) this.writeEBML(RI);
        else if (this.offsets.set(II, this.writer.getPos()), this.writeUnsignedInt(II.id), Array.isArray(II.data)) {
          const RI = this.writer.getPos(),
            sI = -1 === II.size ? 1 : II.size ?? 4; - 1 === II.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + sI);
          const WI = this.writer.getPos();
          if (this.dataOffsets.set(II, WI), this.writeEBML(II.data), -1 !== II.size) {
            const II = this.writer.getPos() - WI,
              QI = this.writer.getPos();
            this.writer.seek(RI), this.writeVarInt(II, sI), this.writer.seek(QI)
          }
        } else if ("number" === typeof II.data) {
          const RI = II.size ?? xs(II.data);
          this.writeVarInt(RI), this.writeUnsignedInt(II.data, RI)
        } else if ("bigint" === typeof II.data) {
          const RI = II.size ?? Ss(II.data);
          this.writeVarInt(RI), this.writeUnsignedBigInt(II.data, RI)
        } else if ("string" === typeof II.data) this.writeVarInt(II.data.length), this.writeAsciiString(II.data);
        else if (II.data instanceof Uint8Array) this.writeVarInt(II.data.byteLength, II.size), this.writer.write(II.data);
        else if (II.data instanceof Xs) this.writeVarInt(4), this.writeFloat32(II.data.value);
        else if (II.data instanceof ws) this.writeVarInt(8), this.writeFloat64(II.data.value);
        else if (II.data instanceof Es) {
          const RI = II.size ?? Hs(II.data.value);
          this.writeVarInt(RI), this.writeSignedInt(II.data.value, RI)
        } else if (II.data instanceof ks) {
          const RI = gI.od.encode(II.data.value);
          this.writeVarInt(RI.length), this.writer.write(RI)
        } else(0, gI.I)(II.data)
      }
    }
    const vs = {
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
    const Ks = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class rs extends JI {
      constructor(II, RI) {
        super(II), this.trackDatas = [], this.allTracksKnown = (0, gI.Hc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = RI
      }
      async start() {
        const II = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new ps(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const RI of this.output.tracks) RI.isVideoTrack() && RI.metadata.decoderConfig ? this.getVideoTrackData(RI, RI.metadata.primingPacket ?? null, {
          decoderConfig: RI.metadata.decoderConfig
        }) : RI.isAudioTrack() && RI.metadata.decoderConfig && this.getAudioTrackData(RI, RI.metadata.primingPacket ?? null, {
          decoderConfig: RI.metadata.decoderConfig
        });
        II()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const II = {
          id: bs.EBML,
          data: [{
            id: bs.EBMLVersion,
            data: 1
          }, {
            id: bs.EBMLReadVersion,
            data: 1
          }, {
            id: bs.EBMLMaxIDLength,
            data: 4
          }, {
            id: bs.EBMLMaxSizeLength,
            data: 8
          }, {
            id: bs.DocType,
            data: this.format instanceof ts ? "webm" : "matroska"
          }, {
            id: bs.DocTypeVersion,
            data: 4
          }, {
            id: bs.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(II), this.format._options.onEbmlHeader) {
          const {
            data: II,
            start: RI
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(II, RI)
        }
      }
      maybeCreateSeekHead(II) {
        if (this.format._options.appendOnly) return;
        const RI = new Uint8Array([28, 83, 187, 107]),
          sI = new Uint8Array([21, 73, 169, 102]),
          WI = new Uint8Array([22, 84, 174, 107]),
          QI = new Uint8Array([25, 65, 164, 105]),
          TI = new Uint8Array([18, 84, 195, 103]),
          eI = {
            id: bs.SeekHead,
            data: [{
              id: bs.Seek,
              data: [{
                id: bs.SeekID,
                data: sI
              }, {
                id: bs.SeekPosition,
                size: 5,
                data: II ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: bs.Seek,
              data: [{
                id: bs.SeekID,
                data: WI
              }, {
                id: bs.SeekPosition,
                size: 5,
                data: II ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: bs.Seek,
              data: [{
                id: bs.SeekID,
                data: QI
              }, {
                id: bs.SeekPosition,
                size: 5,
                data: II ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: bs.Seek,
              data: [{
                id: bs.SeekID,
                data: TI
              }, {
                id: bs.SeekPosition,
                size: 5,
                data: II ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: bs.Seek,
              data: [{
                id: bs.SeekID,
                data: RI
              }, {
                id: bs.SeekPosition,
                size: 5,
                data: II ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = eI
      }
      createSegmentInfo() {
        const II = {
          id: bs.Duration,
          data: new ws(0)
        };
        this.segmentDuration = II;
        const RI = {
          id: bs.Info,
          data: [{
            id: bs.TimestampScale,
            data: 1e6
          }, {
            id: bs.MuxingApp,
            data: EI.b
          }, {
            id: bs.WritingApp,
            data: EI.b
          }, this.format._options.appendOnly ? null : II]
        };
        this.segmentInfo = RI
      }
      createTracks() {
        const II = {
          id: bs.Tracks,
          data: []
        };
        this.tracksElement = II;
        for (const RI of this.trackDatas) {
          let sI = vs[RI.track.source._codec];
          (0, gI.M)(sI), "audio" === RI.type && "dts" === RI.track.source._codec && ("dtse" === RI.info.decoderConfig.codec ? sI = "A_DTS/EXPRESS" : "dtsl" === RI.info.decoderConfig.codec && (sI = "A_DTS/LOSSLESS"));
          let WI = 0;
          if ("audio" === RI.type && "opus" === RI.track.source._codec) {
            WI = 8e7;
            const II = RI.info.decoderConfig.description;
            if (II) {
              const RI = (0, gI.td)(II),
                sI = (0, qI.hb)(RI);
              WI = Math.round(sI.preSkip / QI.q * 1e9)
            }
          }
          II.data.push({
            id: bs.TrackEntry,
            data: [{
              id: bs.TrackNumber,
              data: RI.track.id
            }, {
              id: bs.TrackUID,
              data: RI.track.id
            }, {
              id: bs.TrackType,
              data: Ks[RI.type]
            }, !1 === RI.track.metadata.disposition?.default ? {
              id: bs.FlagDefault,
              data: 0
            } : null, RI.track.metadata.disposition?.forced ? {
              id: bs.FlagForced,
              data: 1
            } : null, RI.track.metadata.disposition?.hearingImpaired ? {
              id: bs.FlagHearingImpaired,
              data: 1
            } : null, RI.track.metadata.disposition?.visuallyImpaired ? {
              id: bs.FlagVisualImpaired,
              data: 1
            } : null, RI.track.metadata.disposition?.original ? {
              id: bs.FlagOriginal,
              data: 1
            } : null, RI.track.metadata.disposition?.commentary ? {
              id: bs.FlagCommentary,
              data: 1
            } : null, {
              id: bs.FlagLacing,
              data: 0
            }, {
              id: bs.Language,
              data: RI.track.metadata.languageCode ?? gI.B
            }, {
              id: bs.CodecID,
              data: sI
            }, RI.codecPrivate ? {
              id: bs.CodecPrivate,
              data: (0, gI.td)(RI.codecPrivate)
            } : null, WI > 0 ? {
              id: bs.SeekPreRoll,
              data: WI
            } : null, void 0 !== RI.track.metadata.name ? {
              id: bs.Name,
              data: new ks(RI.track.metadata.name)
            } : null, "video" === RI.type ? this.videoSpecificTrackInfo(RI) : null, "audio" === RI.type ? this.audioSpecificTrackInfo(RI) : null, "subtitle" === RI.type ? this.subtitleSpecificTrackInfo(RI) : null]
          })
        }
      }
      videoSpecificTrackInfo(II) {
        const {
          frameRate: RI,
          transformationMatrix: sI
        } = II.track.metadata, WI = [RI ? {
          id: bs.DefaultDuration,
          data: 1e9 / RI
        } : null];
        let QI, TI, eI;
        if (sI) {
          QI = (0, gI.qb)(sI);
          const II = (0, gI.wc)((0, gI.Oc)(-QI), sI);
          TI = Math.sign(II[0]), eI = Math.sign(II[4]), -1 === eI && (eI = 1, TI = -TI, QI = (0, gI.Ac)(QI + 180))
        } else QI = II.track.metadata.rotation ?? 0, TI = II.track.metadata.flip ? -1 : 1, eI = 1;
        const MI = QI ? (0, gI.Ac)(-1 === TI ? QI : -QI) : 0,
          OI = Math.round(Math.acos(TI) * gI.v),
          lI = Math.round(Math.acos(eI) * gI.v),
          AI = !!II.info.aspectRatio && II.info.aspectRatio.num * II.info.height !== II.info.aspectRatio.den * II.info.width,
          cI = II.info.decoderConfig.colorSpace,
          zI = {
            id: bs.Video,
            data: [{
              id: bs.PixelWidth,
              data: II.info.width
            }, {
              id: bs.PixelHeight,
              data: II.info.height
            }, AI ? {
              id: bs.DisplayWidth,
              data: II.info.aspectRatio.num
            } : null, AI ? {
              id: bs.DisplayHeight,
              data: II.info.aspectRatio.den
            } : null, AI ? {
              id: bs.DisplayUnit,
              data: 3
            } : null, II.info.alphaMode ? {
              id: bs.AlphaMode,
              data: 1
            } : null, (0, gI.hb)(cI) ? null : {
              id: bs.Colour,
              data: [{
                id: bs.MatrixCoefficients,
                data: null != cI?.matrix ? gI.s[cI.matrix] : 2
              }, {
                id: bs.TransferCharacteristics,
                data: null != cI?.transfer ? gI.x[cI.transfer] : 2
              }, {
                id: bs.Primaries,
                data: null != cI?.primaries ? gI.f[cI.primaries] : 2
              }, {
                id: bs.Range,
                data: null != cI?.fullRange ? cI.fullRange ? 2 : 1 : 0
              }]
            }, MI || OI || lI ? {
              id: bs.Projection,
              data: [{
                id: bs.ProjectionType,
                data: 0
              }, OI ? {
                id: bs.ProjectionPoseYaw,
                data: new Xs(OI)
              } : null, lI ? {
                id: bs.ProjectionPosePitch,
                data: new Xs(lI)
              } : null, MI ? {
                id: bs.ProjectionPoseRoll,
                data: new Xs((MI + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return WI.push(zI), WI
      }
      audioSpecificTrackInfo(II) {
        const RI = QI.t.includes(II.track.source._codec) ? (0, QI.V)(II.track.source._codec) : null;
        return [{
          id: bs.Audio,
          data: [{
            id: bs.SamplingFrequency,
            data: new Xs(II.info.sampleRate)
          }, {
            id: bs.Channels,
            data: II.info.numberOfChannels
          }, RI ? {
            id: bs.BitDepth,
            data: 8 * RI.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(II) {
        return []
      }
      maybeCreateTags() {
        const II = [],
          RI = (RI, sI) => {
            II.push({
              id: bs.SimpleTag,
              data: [{
                id: bs.TagName,
                data: new ks(RI)
              }, "string" === typeof sI ? {
                id: bs.TagString,
                data: new ks(sI)
              } : {
                id: bs.TagBinary,
                data: sI
              }]
            })
          },
          sI = this.output._metadataTags,
          WI = new Set;
        for (const {
            key: QI,
            value: TI
          }
          of(0, gI.lc)(sI)) switch (QI) {
          case "title":
            RI("TITLE", TI), WI.add("TITLE");
            break;
          case "description":
            RI("DESCRIPTION", TI), WI.add("DESCRIPTION");
            break;
          case "artist":
            RI("ARTIST", TI), WI.add("ARTIST");
            break;
          case "album":
            RI("ALBUM", TI), WI.add("ALBUM");
            break;
          case "albumArtist":
            RI("ALBUM_ARTIST", TI), WI.add("ALBUM_ARTIST");
            break;
          case "genre":
            RI("GENRE", TI), WI.add("GENRE");
            break;
          case "beatsPerMinute":
            RI("BPM", TI.toString()), WI.add("BPM");
            break;
          case "comment":
            RI("COMMENT", TI), WI.add("COMMENT");
            break;
          case "lyrics":
            RI("LYRICS", TI), WI.add("LYRICS");
            break;
          case "date":
            RI("DATE", TI.toISOString().slice(0, 10)), WI.add("DATE");
            break;
          case "trackNumber":
            RI("PART_NUMBER", void 0 !== sI.tracksTotal ? `${TI}/${sI.tracksTotal}` : TI.toString()), WI.add("PART_NUMBER");
            break;
          case "discNumber":
            RI("DISC", void 0 !== sI.discsTotal ? `${TI}/${sI.discsTotal}` : TI.toString()), WI.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, gI.I)(QI)
        }
        if (sI.raw)
          for (const QI in sI.raw) {
            const II = sI.raw[QI];
            null == II || WI.has(QI) || ("string" === typeof II || II instanceof Uint8Array) && RI(QI, II)
          }
        0 !== II.length && (this.tagsElement = {
          id: bs.Tags,
          data: [{
            id: bs.Tag,
            data: [{
              id: bs.Targets,
              data: [{
                id: bs.TargetTypeValue,
                data: 50
              }, {
                id: bs.TargetType,
                data: "MOVIE"
              }]
            }, ...II]
          }]
        })
      }
      maybeCreateAttachments() {
        const II = this.output._metadataTags,
          RI = [],
          sI = new Set,
          WI = II.images ?? [];
        for (const QI of WI) {
          let II, WI = QI.name;
          if (void 0 === WI) {
            WI = ("coverFront" === QI.kind ? "cover" : "coverBack" === QI.kind ? "back" : "image") + ((0, gI.Cb)(QI.mimeType) ?? "")
          }
          for (;;) {
            II = 0n;
            for (let RI = 0; RI < 8; RI++) II <<= 8n, II |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== II && !sI.has(II)) break
          }
          sI.add(II), RI.push({
            id: bs.AttachedFile,
            data: [void 0 !== QI.description ? {
              id: bs.FileDescription,
              data: new ks(QI.description)
            } : null, {
              id: bs.FileName,
              data: new ks(WI)
            }, {
              id: bs.FileMediaType,
              data: QI.mimeType
            }, {
              id: bs.FileData,
              data: QI.data
            }, {
              id: bs.FileUID,
              data: II
            }]
          })
        }
        for (const [QI, TI] of Object.entries(II.raw ?? {})) {
          if (!(TI instanceof zI.d)) continue;
          /^\d+$/.test(QI) && (WI.find((II => II.mimeType === TI.mimeType && (0, gI.ud)(II.data, TI.data))) || RI.push({
            id: bs.AttachedFile,
            data: [void 0 !== TI.description ? {
              id: bs.FileDescription,
              data: new ks(TI.description)
            } : null, {
              id: bs.FileName,
              data: new ks(TI.name ?? "")
            }, {
              id: bs.FileMediaType,
              data: TI.mimeType ?? ""
            }, {
              id: bs.FileData,
              data: TI.data
            }, {
              id: bs.FileUID,
              data: BigInt(QI)
            }]
          }))
        }
        0 !== RI.length && (this.attachmentsElement = {
          id: bs.Attachments,
          data: RI
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const II = {
          id: bs.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = II, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(II), this.format._options.onSegmentHeader) {
          const {
            data: II,
            start: RI
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(II, RI)
        }
      }
      createCues() {
        this.cues = {
          id: bs.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, gI.M)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const II of this.output.tracks)
          if (!II.source._closed && !this.trackDatas.some((RI => RI.track === II))) return !1;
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
          let RI = (II.hasVideo ? "video/" : II.hasAudio ? "audio/" : "application/") + (II.isWebM ? "webm" : "x-matroska");
          II.codecStrings.length > 0 && (RI += `; codecs="${[...new Set(II.codecStrings.filter(Boolean))].join(", ")}"`);
          return RI
        })({
          isWebM: this.format instanceof ts,
          hasVideo: this.trackDatas.some((II => "video" === II.type)),
          hasAudio: this.trackDatas.some((II => "audio" === II.type)),
          codecStrings: II
        })
      }
      getVideoTrackData(II, RI, sI) {
        const WI = this.trackDatas.find((RI => RI.track === II));
        if (WI) return WI;
        (0, QI.cb)(sI, II.source._codec), (0, gI.M)(sI), (0, gI.M)(sI.decoderConfig), (0, gI.M)(void 0 !== sI.decoderConfig.codedWidth), (0, gI.M)(void 0 !== sI.decoderConfig.codedHeight);
        const TI = sI.decoderConfig.displayAspectWidth,
          eI = sI.decoderConfig.displayAspectHeight,
          MI = void 0 === TI || void 0 === eI ? null : (0, gI.hd)({
            num: TI,
            den: eI
          }),
          OI = {
            track: II,
            type: "video",
            info: {
              width: sI.decoderConfig.codedWidth,
              height: sI.decoderConfig.codedHeight,
              aspectRatio: MI,
              decoderConfig: sI.decoderConfig,
              alphaMode: II.metadata.canBeTransparent || (RI ? !!RI.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: sI.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === II.source._codec ? OI.codecPrivate = new Uint8Array((0, QI.K)(OI.info.decoderConfig.codec)) : "av1" === II.source._codec ? OI.codecPrivate = new Uint8Array((0, QI.I)(OI.info.decoderConfig.codec)) : "prores" === II.source._codec && (OI.codecPrivate = gI.od.encode(sI.decoderConfig.codec)), this.trackDatas.push(OI), this.trackDatas.sort(((II, RI) => II.track.id - RI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), OI
      }
      getAudioTrackData(II, RI, sI) {
        const TI = this.trackDatas.find((RI => RI.track === II));
        if (TI) return TI;
        (0, QI.Z)(sI, II.source._codec), (0, gI.M)(sI), (0, gI.M)(sI.decoderConfig);
        const eI = {
          ...sI.decoderConfig
        };
        let OI = !1;
        if ("aac" === II.source._codec && !eI.description) {
          if (!RI) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const II = Os(MI.tempFromBytes(RI.data));
          if (!II) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const sI = WI.c[II.samplingFrequencyIndex],
            QI = WI.b[II.channelConfiguration];
          if (void 0 === sI || void 0 === QI) throw new Error("Invalid ADTS frame header.");
          eI.description = (0, WI.d)({
            objectType: II.objectType,
            outputSampleRate: sI,
            outputNumberOfChannels: QI
          }), OI = !0
        }
        const lI = {
          track: II,
          type: "audio",
          info: {
            numberOfChannels: sI.decoderConfig.numberOfChannels,
            sampleRate: sI.decoderConfig.sampleRate,
            decoderConfig: eI,
            requiresAdtsStripping: OI
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: eI.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(lI), this.trackDatas.sort(((II, RI) => II.track.id - RI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), lI
      }
      getSubtitleTrackData(II, RI) {
        const sI = this.trackDatas.find((RI => RI.track === II));
        if (sI) return sI;
        (0, QI.ab)(RI), (0, gI.M)(RI), (0, gI.M)(RI.config);
        const WI = {
          track: II,
          type: "subtitle",
          info: {
            config: RI.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: gI.od.encode(RI.config.description),
          closed: !1
        };
        return this.trackDatas.push(WI), this.trackDatas.sort(((II, RI) => II.track.id - RI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), WI
      }
      async addEncodedVideoPacket(II, RI, sI) {
        const WI = await this.mutex.acquire();
        try {
          const WI = this.getVideoTrackData(II, RI, sI);
          WI.info.alphaMode ??= !!RI.sideData.alpha;
          let QI = RI.data;
          if ("prores" === II.source._codec) {
            if (QI.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            QI = QI.subarray(8)
          }
          const TI = "key" === RI.type;
          this.validateTimestamp(WI.track, RI.timestamp, TI);
          let eI = RI.timestamp,
            MI = RI.duration;
          void 0 !== II.metadata.frameRate && (eI = (0, gI.Pc)(eI, II.metadata.frameRate), MI = (0, gI.Pc)(MI, II.metadata.frameRate));
          const OI = WI.info.alphaMode ? RI.sideData.alpha ?? null : null,
            lI = this.createInternalChunk(QI, eI, MI, RI.type, OI);
          "vp9" === II.source._codec && this.fixVP9ColorSpace(WI, lI), WI.chunkQueue.push(lI), await this.interleaveChunks()
        } finally {
          WI()
        }
      }
      async addEncodedAudioPacket(II, RI, sI) {
        const WI = await this.mutex.acquire();
        try {
          const WI = this.getAudioTrackData(II, RI, sI);
          let QI = RI.data;
          if (WI.info.requiresAdtsStripping) {
            const II = Os(MI.tempFromBytes(QI));
            if (!II) throw new Error("Expected ADTS frame, didn't get one.");
            const RI = null === II.crcCheck ? 7 : 9;
            QI = QI.subarray(RI)
          }
          const TI = "key" === RI.type;
          this.validateTimestamp(WI.track, RI.timestamp, TI);
          const eI = this.createInternalChunk(QI, RI.timestamp, RI.duration, RI.type);
          WI.chunkQueue.push(eI), await this.interleaveChunks()
        } finally {
          WI()
        }
      }
      async addSubtitleCue(II, RI, sI) {
        const WI = await this.mutex.acquire();
        try {
          const WI = this.getSubtitleTrackData(II, sI);
          this.validateTimestamp(WI.track, RI.timestamp, !0);
          let QI = RI.text;
          const TI = Math.round(1e3 * RI.timestamp);
          wI.j.lastIndex = 0, QI = QI.replace(wI.j, (II => {
            const RI = (0, wI.n)(II.slice(1, -1)) - TI;
            return `<${(0,wI.f)(RI)}>`
          }));
          const eI = gI.od.encode(QI),
            MI = `${RI.settings??""}\n${RI.identifier??""}\n${RI.notes??""}`,
            OI = this.createInternalChunk(eI, RI.timestamp, RI.duration, "key", MI.trim() ? gI.od.encode(MI) : null);
          WI.chunkQueue.push(OI), await this.interleaveChunks()
        } finally {
          WI()
        }
      }
      async interleaveChunks() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (II || this.allTracksAreKnown()) {
          II: for (;;) {
            let RI = null,
              sI = 1 / 0;
            for (const QI of this.trackDatas) {
              if (!II && 0 === QI.chunkQueue.length && !QI.closed) break II;
              QI.chunkQueue.length > 0 && QI.chunkQueue[0].timestamp < sI && (RI = QI, sI = QI.chunkQueue[0].timestamp)
            }
            if (!RI) break;
            const WI = RI.chunkQueue.shift();
            this.writeBlock(RI, WI)
          }
          II || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(II, RI) {
        if ("key" !== RI.type) return;
        if (!II.info.decoderConfig.colorSpace || !II.info.decoderConfig.colorSpace.matrix) return;
        const sI = new XI.e(RI.data);
        sI.skipBits(2);
        const WI = sI.readBits(1),
          QI = (sI.readBits(1) << 1) + WI;
        3 === QI && sI.skipBits(1);
        if (sI.readBits(1)) return;
        if (0 !== sI.readBits(1)) return;
        sI.skipBits(2);
        if (4817730 !== sI.readBits(24)) return;
        QI >= 2 && sI.skipBits(1);
        const TI = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [II.info.decoderConfig.colorSpace.matrix];
        (0, gI.Dd)(RI.data, sI.pos, sI.pos + 3, TI)
      }
      createInternalChunk(II, RI, sI, WI) {
        return {
          data: II,
          type: WI,
          timestamp: RI,
          duration: sI,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(II, RI) {
        this.segment || this.createSegment();
        const sI = Math.round(1e3 * RI.timestamp),
          WI = this.trackDatas.every((sI => {
            if (II === sI) return "key" === RI.type;
            const WI = sI.chunkQueue[0];
            return WI ? "key" === WI.type : sI.closed
          }));
        let QI = !1;
        if (this.currentCluster) {
          (0, gI.M)(null !== this.currentClusterStartMsTimestamp), (0, gI.M)(null !== this.currentClusterMaxMsTimestamp);
          const II = sI - this.currentClusterStartMsTimestamp;
          QI = WI && sI > this.currentClusterMaxMsTimestamp && II >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || II > 32767
        } else QI = !0;
        QI && this.createNewCluster(sI);
        const TI = sI - this.currentClusterStartMsTimestamp;
        if (TI < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const II = this.format instanceof ts ? "WebM" : "Matroska";
            eI.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${II}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const MI = new Uint8Array(4),
          OI = new DataView(MI.buffer);
        OI.setUint8(0, 128 | II.track.id), OI.setInt16(1, TI, !1);
        const lI = Math.round(1e3 * RI.duration);
        if (!!RI.additions || "subtitle" === II.type) {
          const WI = {
            id: bs.BlockGroup,
            data: [{
              id: bs.Block,
              data: [MI, RI.data]
            }, "delta" === RI.type ? {
              id: bs.ReferenceBlock,
              data: new Es(II.lastWrittenMsTimestamp - sI)
            } : null, RI.additions ? {
              id: bs.BlockAdditions,
              data: [{
                id: bs.BlockMore,
                data: [{
                  id: bs.BlockAddID,
                  data: 1
                }, {
                  id: bs.BlockAdditional,
                  data: RI.additions
                }]
              }]
            } : null, lI > 0 ? {
              id: bs.BlockDuration,
              data: lI
            } : null]
          };
          this.ebmlWriter.writeEBML(WI)
        } else {
          OI.setUint8(3, Number("key" === RI.type) << 7);
          const II = {
            id: bs.SimpleBlock,
            data: [MI, RI.data]
          };
          this.ebmlWriter.writeEBML(II)
        }
        this.startTimestamp = Math.min(this.startTimestamp, sI), this.endTimestamp = Math.max(this.endTimestamp, sI + lI), II.lastWrittenMsTimestamp = sI, this.trackDatasInCurrentCluster.has(II) || this.trackDatasInCurrentCluster.set(II, {
          firstMsTimestamp: sI
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, sI)
      }
      createNewCluster(II) {
        II = Math.max(0, II), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: bs.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: bs.Timestamp,
            data: II
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = II, this.currentClusterMaxMsTimestamp = II, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, gI.M)(this.currentCluster), !this.format._options.appendOnly) {
          const II = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            RI = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(II, 5), this.writer.seek(RI)
        }
        if (this.format._options.onCluster) {
          (0, gI.M)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: II,
            start: RI
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(II, RI, this.currentClusterStartMsTimestamp / 1e3)
        }
        const II = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          RI = new Map;
        for (const [WI, {
            firstMsTimestamp: QI
          }] of this.trackDatasInCurrentCluster) RI.has(QI) || RI.set(QI, []), RI.get(QI).push(WI);
        const sI = [...RI.entries()].sort(((II, RI) => II[0] - RI[0]));
        for (const [WI, QI] of sI)(0, gI.M)(this.cues), this.cues.data.push({
          id: bs.CuePoint,
          data: [{
            id: bs.CueTime,
            data: Math.max(0, WI)
          }, ...QI.map((RI => ({
            id: bs.CueTrackPositions,
            data: [{
              id: bs.CueTrack,
              data: RI.track.id
            }, {
              id: bs.CueClusterPosition,
              data: II
            }]
          })))]
        })
      }
      async onTrackClose(II) {
        const RI = await this.mutex.acquire(),
          sI = this.trackDatas.find((RI => RI.track === II));
        sI && (sI.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), RI()
      }
      async finalize() {
        const II = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const RI of this.trackDatas) RI.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, gI.M)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const II = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(II, 6);
          const RI = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new ws(RI), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, gI.M)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        II()
      }
    }
    const ds = new Uint32Array(256);
    for (let fs = 0; fs < 256; fs++) {
      let II = fs << 24;
      for (let RI = 0; RI < 8; RI++) II = 2147483648 & II ? II << 1 ^ 79764919 : II << 1;
      ds[fs] = II >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const ns = new Uint32Array(256);
    for (let fs = 0; fs < 256; fs++) {
      let II = fs << 24;
      for (let RI = 0; RI < 8; RI++) II = 2147483648 & II ? II << 1 ^ 79764919 : II << 1;
      ns[fs] = II >>> 0 & 4294967295
    }
    const Zs = II => {
        let RI = 4294967295;
        for (let sI = 0; sI < II.length; sI++) {
          const WI = II[sI];
          RI = (RI << 8 ^ ns[RI >>> 24 ^ WI]) >>> 0
        }
        return RI
      },
      Ls = new Uint8Array(16);
    {
      const II = (0, gI.qd)(Ls);
      Ls[0] = 0, II.setUint16(1, 45069, !1), II.setUint16(3, 1, !1), Ls[5] = 193, Ls[6] = 0, Ls[7] = 0, II.setUint16(8, 1, !1), II.setUint16(10, 61440, !1), II.setUint32(12, Zs(Ls.subarray(0, 12)), !1)
    }
    var Cs;
    sI(43261);
    ! function(II) {
      II[II.PCM = 1] = "PCM", II[II.IEEE_FLOAT = 3] = "IEEE_FLOAT", II[II.ALAW = 6] = "ALAW", II[II.MULAW = 7] = "MULAW", II[II.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(Cs || (Cs = {}));
    sI(43268), sI(43274), sI(43194);
    class Fs {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((II => QI.w.includes(II)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((II => QI.e.includes(II)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((II => QI.u.includes(II)))
      }
      _codecUnsupportedHint(II) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class is extends Fs {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (void 0 !== II.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(II.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== II.minimumFragmentDuration && (!(0, gI.Sb)(II.minimumFragmentDuration) || II.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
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
        return new qs(II, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class ms extends is {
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
        return [...QI.w, ...QI.m, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...QI.u]
      }
      _codecUnsupportedHint(II) {
        return (new Ds).getSupportedCodecs().includes(II) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class Vs extends is {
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
        return [...QI.w, ...QI.m, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...QI.u]
      }
    }
    class Ds extends is {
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
        return [...QI.w, ...QI.e]
      }
      _codecUnsupportedHint(II) {
        return (new ms).getSupportedCodecs().includes(II) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class Bs extends Fs {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (void 0 !== II.appendOnly && "boolean" !== typeof II.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== II.minimumClusterDuration && (!(0, gI.Sb)(II.minimumClusterDuration) || II.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== II.onEbmlHeader && "function" !== typeof II.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== II.onSegmentHeader && "function" !== typeof II.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== II.onCluster && "function" !== typeof II.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = II
      }
      _createMuxer(II) {
        return new rs(II, this)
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
        return [...QI.w, ...QI.m, ...QI.t.filter((II => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(II))), ...QI.u]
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
    class ts extends Bs {
      constructor(II) {
        super(II)
      }
      getSupportedCodecs() {
        return [...QI.w.filter((II => ["vp8", "vp9", "av1"].includes(II))), ...QI.e.filter((II => ["opus", "vorbis"].includes(II))), ...QI.u]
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
        return (new Bs).getSupportedCodecs().includes(II) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43194: (II, RI, sI) => {
    sI.d(RI, {
      c: () => kI
    });
    var WI = sI(43200),
      QI = sI(43204),
      TI = sI(43206),
      eI = sI(43274),
      gI = sI(43253),
      MI = sI(43244),
      OI = sI(43227),
      lI = sI(43261),
      AI = sI(43215);
    const cI = ["video", "audio", "subtitle"];
    class zI {
      constructor(II, RI, sI, WI, QI) {
        this.id = II, this.output = RI, this.type = sI, this.source = WI, this.metadata = QI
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
        if (!(II instanceof zI)) throw new TypeError("other must be an OutputTrack.");
        if (this === II) return !1;
        const RI = (0, WI.pd)(this.metadata.group),
          sI = (0, WI.pd)(II.metadata.group);
        for (const WI of RI) {
          if (this.type !== II.type && sI.some((II => WI === II))) return !0;
          if (sI.some((II => WI._pairedGroups.has(II)))) return !0
        }
        return !1
      }
    }
    class JI extends zI {
      constructor(II, RI, sI, WI) {
        super(II, RI, "video", sI, WI)
      }
    }
    class qI extends zI {
      constructor(II, RI, sI, WI) {
        super(II, RI, "audio", sI, WI)
      }
    }
    class XI extends zI {
      constructor(II, RI, sI, WI) {
        super(II, RI, "subtitle", sI, WI)
      }
    }
    class wI {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(II) {
        if (!(II instanceof wI)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === II) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(II), II._pairedGroups.add(this)
      }
    }
    const EI = II => {
      if (!II || "object" !== typeof II) throw new TypeError("metadata must be an object.");
      if (void 0 !== II.languageCode && !(0, WI.Lb)(II.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== II.name && "string" !== typeof II.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== II.disposition && (0, QI.l)(II.disposition), void 0 !== II.maximumPacketCount && (!Number.isInteger(II.maximumPacketCount) || II.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== II.bitrate && (!Number.isFinite(II.bitrate) || II.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== II.averageBitrate && (!Number.isFinite(II.averageBitrate) || II.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== II.group && !(II.group instanceof wI) && (!Array.isArray(II.group) || II.group.some((II => !(II instanceof wI))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class kI extends WI.m {
      get target() {
        const II = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(II);
        const RI = this._getRootTarget();
        if ((0, WI._b)(RI)) throw new TypeError(II);
        return RI
      }
      constructor(II) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new wI, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new WI.c, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (!(II.format instanceof TI.m)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(II.target instanceof gI.h || II.target instanceof gI.g)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (II.target instanceof gI.h && this._rememberTarget(II.target), void 0 !== II.initTarget && !(II.initTarget instanceof gI.h) && "function" !== typeof II.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== II.onFinalize && "function" !== typeof II.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = II.format, this.ZA = II.target, this._onFinalize = II.onFinalize ?? null, this._initTarget = II.initTarget ?? null, this._initTarget instanceof gI.h && this._rememberTarget(this._initTarget), this._muxer = II.format._createMuxer(this)
      }
      _getTargetValidated(II) {
        (0, WI.M)(this.ZA instanceof gI.g);
        const RI = this.ZA.getTarget(II),
          sI = II => {
            if (!(II instanceof gI.h)) throw new TypeError("getTarget must return a Target.");
            return II
          };
        return (0, WI._b)(RI) ? RI.then(sI) : sI(RI)
      }
      async _getTarget(II) {
        (0, WI.M)(this.ZA instanceof gI.g);
        const RI = await this._getTargetValidated(II);
        return this._emit("target", {
          target: RI,
          request: II,
          isRoot: II.isRoot
        }), "canceled" === this.state ? await RI._close() : this._rememberTarget(RI), RI
      }
      _rememberTarget(II) {
        this._unfinalizedTargets.add(II), II.on("finalized", (() => this._unfinalizedTargets.delete(II)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, WI.M)(null !== this._initTarget), this._initTarget instanceof gI.h) return this._initTarget;
        const II = await this._initTarget();
        return "canceled" === this.state ? await II._close() : this._rememberTarget(II), II
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.ZA instanceof gI.h) return this._emit("target", {
          target: this.ZA,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.ZA, this.ZA;
        const II = {
            path: this.ZA.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          RI = this._getTargetValidated(II),
          sI = RI => ("canceled" === this.state ? RI._close() : this._rememberTarget(RI), this._emit("target", {
            target: RI,
            request: II,
            isRoot: !0
          }), this._rootTarget = RI, RI);
        return (0, WI._b)(RI) ? this._rootTargetPromise = RI.then(sI) : sI(RI)
      }
      _getRootWriter(II) {
        return this._rootWriterPromise ??= (async () => {
          const RI = await this._getRootTarget(),
            sI = new MI.c(RI, "boolean" === typeof II ? II : II(RI));
          return sI.start(), sI
        })()
      }
      addVideoTrack(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(II instanceof eI.l)) throw new TypeError("source must be a VideoSource.");
        if (EI(RI), void 0 !== RI.rotation && ![0, 90, 180, 270].includes(RI.rotation)) throw new TypeError(`Invalid video rotation: ${RI.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== RI.flip && "boolean" !== typeof RI.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== RI.transformationMatrix && (!Array.isArray(RI.transformationMatrix) || 9 !== RI.transformationMatrix.length || !RI.transformationMatrix.every((II => Number.isFinite(II))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== RI.frameRate && (!Number.isFinite(RI.frameRate) || RI.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${RI.frameRate}. Must be a positive number.`);
        if (void 0 !== RI.hasOnlyKeyPackets && "boolean" !== typeof RI.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== RI.canBeTransparent && "boolean" !== typeof RI.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== RI.decoderConfig && (0, AI.cb)({
            decoderConfig: RI.decoderConfig
          }, II._codec), void 0 !== RI.primingPacket) {
          if (!(RI.primingPacket instanceof lI.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === RI.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const sI = {
          ...RI
        };
        return sI.group ??= this.defaultTrackGroup, this._addTrack(new JI(this.tracks.length + 1, this, II, sI))
      }
      addAudioTrack(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(II instanceof eI.b)) throw new TypeError("source must be an AudioSource.");
        if (EI(RI), void 0 !== RI.decoderConfig && (0, AI.Z)({
            decoderConfig: RI.decoderConfig
          }, II._codec), void 0 !== RI.primingPacket) {
          if (!(RI.primingPacket instanceof lI.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === RI.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const sI = {
          ...RI
        };
        return sI.group ??= this.defaultTrackGroup, this._addTrack(new qI(this.tracks.length + 1, this, II, sI))
      }
      addSubtitleTrack(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(II instanceof eI.k)) throw new TypeError("source must be a SubtitleSource.");
        EI(RI);
        const sI = {
          ...RI
        };
        return sI.group ??= this.defaultTrackGroup, this._addTrack(new XI(this.tracks.length + 1, this, II, sI))
      }
      setMetadataTags(II) {
        if ((0, QI.k)(II), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = II
      }
      _addTrack(II) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (II.source._connectedTrack) throw new Error("Source is already used for a track.");
        const RI = this.format.getSupportedTrackCounts(),
          sI = this.tracks.reduce(((RI, sI) => RI + (sI.type === II.type ? 1 : 0)), 0),
          WI = RI[II.type].max;
        if (sI === WI) throw new Error(0 === WI ? `${this.format._name} does not support ${II.type} tracks.` : `${this.format._name} does not support more than ${WI} ${II.type} track` + (1 === WI ? "" : "s") + ".");
        const QI = RI.total.max;
        if (this.tracks.length === QI) throw new Error(`${this.format._name} does not support more than ${QI} tracks` + (1 === QI ? "" : "s") + " in total.");
        if (II.isVideoTrack()) {
          const RI = this.format.getSupportedVideoCodecs();
          if (0 === RI.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(II.source._codec));
          if (!RI.includes(II.source._codec)) throw new Error(`Codec '${II.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${RI.map((II=>`'${II}'`)).join(", ")}.` + this.format._codecUnsupportedHint(II.source._codec))
        } else if (II.isAudioTrack()) {
          const RI = this.format.getSupportedAudioCodecs();
          if (0 === RI.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(II.source._codec));
          if (!RI.includes(II.source._codec)) throw new Error(`Codec '${II.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${RI.map((II=>`'${II}'`)).join(", ")}.` + this.format._codecUnsupportedHint(II.source._codec))
        } else if (II.isSubtitleTrack()) {
          const RI = this.format.getSupportedSubtitleCodecs();
          if (0 === RI.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(II.source._codec));
          if (!RI.includes(II.source._codec)) throw new Error(`Codec '${II.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${RI.map((II=>`'${II}'`)).join(", ")}.` + this.format._codecUnsupportedHint(II.source._codec))
        }
        return this.tracks.push(II), II.source._connectedTrack = II, II
      }
      hasEnoughTracks() {
        const II = this.format.getSupportedTrackCounts();
        for (const sI of cI) {
          if (this.tracks.reduce(((II, RI) => II + (RI.type === sI ? 1 : 0)), 0) < II[sI].min) return !1
        }
        const RI = II.total.min;
        return !(this.tracks.length < RI)
      }
      async start() {
        const II = this.format.getSupportedTrackCounts();
        for (const sI of cI) {
          const RI = this.tracks.reduce(((II, RI) => II + (RI.type === sI ? 1 : 0)), 0),
            WI = II[sI].min;
          if (RI < WI) throw new Error(WI === II[sI].max ? `${this.format._name} requires exactly ${WI} ${sI} track${1===WI?"":"s"}.` : `${this.format._name} requires at least ${WI} ${sI} track${1===WI?"":"s"}.`)
        }
        const RI = II.total.min;
        if (this.tracks.length < RI) throw new Error(RI === II.total.max ? `${this.format._name} requires exactly ${RI} track` + (1 === RI ? "" : "s") + "." : `${this.format._name} requires at least ${RI} track` + (1 === RI ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (OI.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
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
        })() : void("finalized" === this.state && OI.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (OI.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const II = await this._mutex.acquire();
          try {
            const II = this.tracks.map((II => II.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(II), await this._muxer.finalize(), this._rootWriterPromise) {
              const II = await this._rootWriterPromise;
              II.finalized || (await II.flush(), await II.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (RI) {
            throw this.state = "canceled", RI
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((II => II._close().catch((() => {}))))), this._unfinalizedTargets.clear(), II()
          }
        })()
      }
    }
  },
  43261: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      f: () => QI
    });
    var WI = sI(43200);
    const QI = new Uint8Array(0);
    class TI {
      constructor(II, RI, sI, WI) {
        let TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          eI = arguments.length > 5 ? arguments[5] : void 0,
          gI = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = II, this.type = RI, this.timestamp = sI, this.duration = WI, this.sequenceNumber = TI, II === QI && void 0 === eI) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === eI && (eI = II.byteLength), !(II instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== RI && "delta" !== RI) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(sI)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(WI) || WI < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(TI)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(eI) || eI < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== gI && ("object" !== typeof gI || !gI)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== gI?.alpha && !(gI.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== gI?.alphaByteLength && (!Number.isInteger(gI.alphaByteLength) || gI.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = eI, this.sideData = gI ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === QI
      }
      get microsecondTimestamp() {
        return Math.trunc(WI.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(WI.w * this.duration)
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
      static fromEncodedChunk(II, RI) {
        if (!(II instanceof EncodedVideoChunk || II instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const sI = new Uint8Array(II.byteLength);
        return II.copyTo(sI), new TI(sI, II.type, II.timestamp / 1e6, (II.duration ?? 0) / 1e6, void 0, void 0, RI)
      }
      clone(II) {
        if (void 0 !== II && ("object" !== typeof II || null === II)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== II?.data && !(II.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== II?.type && "key" !== II.type && "delta" !== II.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== II?.timestamp && !Number.isFinite(II.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== II?.duration && !Number.isFinite(II.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== II?.sequenceNumber && !Number.isFinite(II.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== II?.sideData && ("object" !== typeof II.sideData || null === II.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new TI(II?.data ?? this.data, II?.type ?? this.type, II?.timestamp ?? this.timestamp, II?.duration ?? this.duration, II?.sequenceNumber ?? this.sequenceNumber, this.byteLength, II?.sideData ?? this.sideData)
      }
    }
  },
  43270: (II, RI, sI) => {
    sI.d(RI, {
      e: () => ZI,
      i: () => zI,
      m: () => BI,
      q: () => VI,
      s: () => xI
    });
    var WI = sI(43200),
      QI = sI(43227),
      TI = function(II, RI, sI) {
        if (null !== RI && void 0 !== RI) {
          if ("object" !== typeof RI && "function" !== typeof RI) throw new TypeError("Object expected.");
          var WI, QI;
          if (sI) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            WI = RI[Symbol.asyncDispose]
          }
          if (void 0 === WI) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            WI = RI[Symbol.dispose], sI && (QI = WI)
          }
          if ("function" !== typeof WI) throw new TypeError("Object not disposable.");
          QI && (WI = function() {
            try {
              QI.call(this)
            } catch (II) {
              return Promise.reject(II)
            }
          }), II.stack.push({
            value: RI,
            dispose: WI,
            async: sI
          })
        } else sI && II.stack.push({
          async: !0
        });
        return RI
      },
      eI = function(II) {
        return function(RI) {
          function sI(sI) {
            RI.error = RI.hasError ? new II(sI, RI.error, "An error was suppressed during disposal.") : sI, RI.hasError = !0
          }
          var WI, QI = 0;
          return function II() {
            for (; WI = RI.stack.pop();) try {
              if (!WI.async && 1 === QI) return QI = 0, RI.stack.push(WI), Promise.resolve().then(II);
              if (WI.dispose) {
                var TI = WI.dispose.call(WI.value);
                if (WI.async) return QI |= 2, Promise.resolve(TI).then(II, (function(RI) {
                  return sI(RI), II()
                }))
              } else QI |= 1
            } catch (eI) {
              sI(eI)
            }
            if (1 === QI) return RI.hasError ? Promise.reject(RI.error) : Promise.resolve();
            if (RI.hasError) throw RI.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(II, RI, sI) {
        var WI = new Error(sI);
        return WI.name = "SuppressedError", WI.error = II, WI.suppressed = RI, WI
      });
    (0, WI.Dc)();
    let gI = -1 / 0,
      MI = -1 / 0,
      OI = null;
    "undefined" !== typeof FinalizationRegistry && (OI = new FinalizationRegistry((II => {
      const RI = performance.now();
      "video" === II.type ? (RI - gI >= 1e3 && (QI.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), gI = RI), "undefined" !== typeof VideoFrame && II.data instanceof VideoFrame && II.data.close()) : (RI - MI >= 1e3 && (QI.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), MI = RI), "undefined" !== typeof AudioData && II.data instanceof AudioData && II.data.close())
    })));
    class lI {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const AI = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      cI = new Set(AI);
    class zI {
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
        return Math.trunc(WI.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(WI.w * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(II, RI) {
        if (this._closed = !1, II instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && II instanceof SharedArrayBuffer || ArrayBuffer.isView(II)) {
          if (!RI || "object" !== typeof RI) throw new TypeError("init must be an object.");
          if (void 0 === RI.format || !cI.has(RI.format)) throw new TypeError("init.format must be one of: " + AI.join(", "));
          if (!Number.isInteger(RI.codedWidth) || RI.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(RI.codedHeight) || RI.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== RI.rotation && ![0, 90, 180, 270].includes(RI.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== RI.flip && "boolean" !== typeof RI.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(RI.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== RI.duration && (!Number.isFinite(RI.duration) || RI.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== RI.layout) {
            if (!Array.isArray(RI.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const II of RI.layout) {
              if (!II || "object" !== typeof II || Array.isArray(II)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(II.offset) || II.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(II.stride) || II.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== RI.visibleRect && (0, WI.yd)(RI.visibleRect, "init.visibleRect"), void 0 !== RI.displayWidth && (!Number.isInteger(RI.displayWidth) || RI.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== RI.displayHeight && (!Number.isInteger(RI.displayHeight) || RI.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== RI.displayWidth !== (void 0 !== RI.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = RI.format, this.rotation = RI.rotation ?? 0, this.flip = RI.flip ?? !1, this.timestamp = RI.timestamp, this.duration = RI.duration ?? 0;
          const sI = RI.layout ?? HI(RI.format, RI.codedWidth, RI.codedHeight);
          let QI = RI.colorSpace ?? null;
          null === QI && (QI = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: RI.visibleRect?.left ?? 0,
            top: RI.visibleRect?.top ?? 0,
            width: RI.visibleRect?.width ?? RI.codedWidth,
            height: RI.visibleRect?.height ?? RI.codedHeight
          }, void 0 !== RI.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? RI.displayWidth : RI.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? RI.displayHeight : RI.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = RI._doNotCopy ? (0, WI.td)(II) : (0, WI.td)(II).slice(), this._layout = sI, this.colorSpace = new EI(QI)
        } else if ("undefined" !== typeof VideoFrame && II instanceof VideoFrame) {
          if (void 0 !== RI?.rotation && ![0, 90, 180, 270].includes(RI.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== RI?.flip && "boolean" !== typeof RI.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== RI?.timestamp && !Number.isFinite(RI?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== RI?.duration && (!Number.isFinite(RI.duration) || RI.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== RI?.visibleRect && (0, WI.yd)(RI.visibleRect, "init.visibleRect"), this._data = II, this._layout = null, this.format = II.format, this.visibleRect = {
            left: II.visibleRect?.x ?? 0,
            top: II.visibleRect?.y ?? 0,
            width: II.visibleRect?.width ?? II.codedWidth,
            height: II.visibleRect?.height ?? II.codedHeight
          }, this.rotation = RI?.rotation ?? 0, this.flip = RI?.flip ?? !1, this.squarePixelWidth = II.displayWidth, this.squarePixelHeight = II.displayHeight, this.timestamp = RI?.timestamp ?? II.timestamp / 1e6, this.duration = RI?.duration ?? (II.duration ?? 0) / 1e6, this.colorSpace = new EI(II.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && II instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && II instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && II instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && II instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && II instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && II instanceof OffscreenCanvas) {
          if (!RI || "object" !== typeof RI) throw new TypeError("init must be an object.");
          if (void 0 !== RI.rotation && ![0, 90, 180, 270].includes(RI.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== RI.flip && "boolean" !== typeof RI.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(RI.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== RI.duration && (!Number.isFinite(RI.duration) || RI.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== RI.visibleRect && (0, WI.yd)(RI.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new zI(new VideoFrame(II, {
            timestamp: Math.trunc(RI.timestamp * WI.w),
            duration: Math.trunc((RI.duration ?? 0) * WI.w) || void 0,
            visibleRect: RI.visibleRect && {
              x: RI.visibleRect.left,
              y: RI.visibleRect.top,
              width: RI.visibleRect.width,
              height: RI.visibleRect.height
            }
          }), RI);
          let sI = 0,
            QI = 0;
          if ("naturalWidth" in II ? (sI = II.naturalWidth, QI = II.naturalHeight) : "videoWidth" in II ? (sI = II.videoWidth, QI = II.videoHeight) : "width" in II && (sI = Number(II.width), QI = Number(II.height)), !sI || !QI) throw new TypeError("Could not determine dimensions.");
          const TI = RI.visibleRect ?? {
              left: 0,
              top: 0,
              width: sI,
              height: QI
            },
            eI = new OffscreenCanvas(TI.width, TI.height),
            gI = eI.getContext("2d", {
              alpha: (0, WI.Ib)(),
              willReadFrequently: !0
            });
          if (!gI) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          gI.drawImage(II, -TI.left, -TI.top), this._data = eI, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: TI.width,
            height: TI.height
          }, this.squarePixelWidth = TI.width, this.squarePixelHeight = TI.height, this.rotation = RI.rotation ?? 0, this.flip = RI.flip ?? !1, this.timestamp = RI.timestamp, this.duration = RI.duration ?? 0, this.colorSpace = new EI({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(II instanceof lI)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!RI || "object" !== typeof RI) throw new TypeError("init must be an object.");
          if (void 0 !== RI.rotation && ![0, 90, 180, 270].includes(RI.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== RI.flip && "boolean" !== typeof RI.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(RI.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== RI.duration && (!Number.isFinite(RI.duration) || RI.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = II, II._referenceCount++, this.format = II.getFormat(), null !== this.format && !AI.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: II.getCodedWidth(),
              height: II.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = II.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = II.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = RI.rotation ?? 0, this.flip = RI.flip ?? !1, this.timestamp = RI.timestamp, this.duration = RI.duration ?? 0, this.colorSpace = II.getColorSpace()
        }
        this.encodeOptions = RI?.encodeOptions ?? {}, this.pixelAspectRatio = (0, WI.hd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), OI?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, WI.M)(null !== this._data), this._data instanceof lI ? new zI(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : kI(this._data) ? new zI(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, WI.M)(this._layout), new zI(this._data, {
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
        })) : new zI(this._data, {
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
        this._closed || (OI?.unregister(this), this._data instanceof lI ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : kI(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (SI(II), this._closed) throw new Error("VideoSample is closed.");
        if (null == (II.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (kI(this._data)) return this._data.allocationSize(II);
        return vI(this, II).allocationSize
      }
      async copyTo(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, WI.Eb)(II)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (SI(RI), this._closed) throw new Error("VideoSample is closed.");
        if (null == (RI.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, WI.M)(null !== this._data), kI(this._data)) return this._data.copyTo(II, RI);
        if (RI.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(RI.format)) {
          if (!(this._data instanceof lI)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const sI = this.toVideoFrame(),
              WI = await sI.copyTo(II, RI);
            return sI.close(), WI
          } {
            const sI = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const WI = TI(sI, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, RI.colorSpace ?? "srgb"), !1);
              if (!(WI instanceof zI)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(WI.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${WI.format}' instead.`);
              return await WI.copyTo(II, RI)
            } catch (cI) {
              sI.error = cI, sI.hasError = !0
            } finally {
              eI(sI)
            }
          }
        }
        const sI = vI(this, RI);
        (0, WI.M)(this.format);
        const QI = (0, WI.td)(II);
        if (QI.byteLength < sI.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${sI.allocationSize}, Available: ${QI.byteLength}`);
        const gI = pI(this.format);
        let MI;
        if (this._data instanceof lI) {
          let II = this._data.getDataPlanes();
          if ((0, WI._b)(II) && (II = await II), !Array.isArray(II) || II.some((II => !(II.data instanceof Uint8Array) || !Number.isInteger(II.stride) || II.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          MI = II
        } else if (this._data instanceof Uint8Array)(0, WI.M)(this._layout), (0, WI.M)(this._layout.length === gI.length), MI = this._layout.map(((II, RI) => {
          const sI = Math.ceil(this.codedHeight / gI[RI].heightDivisor);
          return {
            data: this._data.subarray(II.offset, II.offset + II.stride * sI),
            stride: II.stride
          }
        }));
        else {
          const II = this._data.getContext("2d");
          (0, WI.M)(II);
          const RI = II.getImageData(0, 0, this.codedWidth, this.codedHeight);
          MI = [{
            data: (0, WI.td)(RI.data),
            stride: 4 * this.codedWidth
          }]
        }
        const OI = [],
          AI = gI.length;
        for (let WI = 0; WI < AI; WI++) {
          const II = sI.computedLayouts[WI],
            RI = MI[WI].stride,
            TI = MI[WI].data;
          let eI = II.sourceTop * RI;
          eI += II.sourceLeftBytes;
          let gI = II.destinationOffset;
          const lI = II.sourceWidthBytes,
            AI = {
              offset: gI,
              stride: II.destinationStride
            };
          for (let sI = 0; sI < II.sourceHeight; sI++) {
            if (eI + lI > TI.byteLength) throw new Error("Source buffer OOB read.");
            if (gI + lI > QI.byteLength) throw new Error("Destination buffer OOB write.");
            const sI = TI.subarray(eI, eI + lI);
            QI.set(sI, gI), eI += RI, gI += II.destinationStride
          }
          OI.push(AI)
        }
        if (void 0 !== RI.format) {
          const II = this.format.startsWith("RGB") !== RI.format.startsWith("RGB"),
            WI = this.format.includes("X") && RI.format.includes("A");
          if (II || WI)
            for (let RI = 0; RI < sI.allocationSize; RI += 4) {
              if (II) {
                const II = QI[RI],
                  sI = QI[RI + 2];
                QI[RI] = sI, QI[RI + 2] = II
              }
              WI && (QI[RI + 3] = 255)
            }
        }
        return OI
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, WI.M)(null !== this._data), this._data instanceof lI) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const II = this._data.getDataPlanes();
          if ((0, WI._b)(II)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const RI = II.reduce(((II, RI) => II + RI.data.byteLength), 0),
            sI = new Uint8Array(RI);
          let QI = 0;
          const TI = [];
          for (const WI of II) sI.set(WI.data, QI), TI.push(QI), QI += WI.data.byteLength;
          return new VideoFrame(sI, {
            format: this.format,
            layout: II.map(((II, RI) => ({
              offset: TI[RI],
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
        return kI(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, WI.M)(this._layout), new VideoFrame(this._data, {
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
      draw(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        let OI = 0,
          lI = 0,
          AI = this.displayWidth,
          cI = this.displayHeight,
          zI = 0,
          JI = 0,
          qI = this.displayWidth,
          XI = this.displayHeight;
        if (void 0 !== TI ? (OI = RI, lI = sI, AI = WI, cI = QI, zI = TI, JI = eI, void 0 !== gI ? (qI = gI, XI = MI) : (qI = AI, XI = cI)) : (zI = RI, JI = sI, void 0 !== WI && (qI = WI, XI = QI)), !("undefined" !== typeof CanvasRenderingContext2D && II instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && II instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(OI)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(lI)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(AI) || AI < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(cI) || cI < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(zI)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(JI)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(qI) || qI < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(XI) || XI < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: OI,
          sy: lI,
          sWidth: AI,
          sHeight: cI
        } = this._unmapSourceRegion(OI, lI, AI, cI, this.rotation, this.flip));
        const wI = this.toCanvasImageSource();
        II.save();
        const EI = zI + qI / 2,
          kI = JI + XI / 2;
        II.translate(EI, kI), this.flip && II.scale(-1, 1), II.rotate(this.rotation * Math.PI / 180);
        const bI = this.rotation % 180 === 0 ? 1 : qI / XI;
        II.scale(1 / bI, bI), II.drawImage(wI, OI, lI, AI, cI, -qI / 2, -XI / 2, qI, XI), II.restore()
      }
      drawWithFit(II, RI) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && II instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && II instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!RI || "object" !== typeof RI) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(RI.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== RI.rotation && ![0, 90, 180, 270].includes(RI.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== RI.flip && "boolean" !== typeof RI.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== RI.crop && xI(RI.crop, "options.");
        const sI = II.canvas.width,
          WI = II.canvas.height,
          QI = RI.rotation ?? this.rotation,
          TI = RI.flip ?? this.flip,
          [eI, gI] = QI % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let MI, OI, lI, AI, cI = RI.crop;
        cI && (cI = bI(cI, eI, gI));
        const {
          sx: zI,
          sy: JI,
          sWidth: qI,
          sHeight: XI
        } = this._unmapSourceRegion(RI.crop?.left ?? 0, RI.crop?.top ?? 0, RI.crop?.width ?? eI, RI.crop?.height ?? gI, QI, TI);
        if ("fill" === RI.fit) MI = 0, OI = 0, lI = sI, AI = WI;
        else {
          const [II, QI] = RI.crop ? [RI.crop.width, RI.crop.height] : [eI, gI], TI = "contain" === RI.fit ? Math.min(sI / II, WI / QI) : Math.max(sI / II, WI / QI);
          lI = II * TI, AI = QI * TI, MI = (sI - lI) / 2, OI = (WI - AI) / 2
        }
        II.save();
        const wI = QI % 180 === 0 ? 1 : lI / AI;
        II.translate(sI / 2, WI / 2), TI && II.scale(-1, 1), II.rotate(QI * Math.PI / 180), II.scale(1 / wI, wI), II.translate(-sI / 2, -WI / 2), II.drawImage(this.toCanvasImageSource(), zI, JI, qI, XI, MI, OI, lI, AI), II.restore()
      }
      _unmapSourceRegion(II, RI, sI, WI, QI, TI) {
        if (TI) {
          II = (QI % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - II - sI
        }
        return 90 === QI ? [II, RI, sI, WI] = [RI, this.squarePixelHeight - II - sI, WI, sI] : 180 === QI ? [II, RI] = [this.squarePixelWidth - II - sI, this.squarePixelHeight - RI - WI] : 270 === QI && ([II, RI, sI, WI] = [this.squarePixelWidth - RI - WI, II, WI, sI]), {
          sx: II,
          sy: RI,
          sWidth: sI,
          sHeight: WI
        }
      }
      _drawWithFitAndMipmapping(II, RI, sI) {
        const WI = II.width,
          QI = II.height,
          [TI, eI] = sI.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          gI = sI.crop ? sI.crop.width : TI,
          MI = sI.crop ? sI.crop.height : eI;
        let OI = 0;
        2 * WI < gI && 2 * QI < MI && (OI = Math.floor(Math.log2(Math.min(gI / WI, MI / QI))));
        const lI = WI * 2 ** OI,
          AI = QI * 2 ** OI,
          {
            canvas: cI,
            context: zI,
            isNew: JI
          } = OI > 0 ? wI(lI, AI) : {
            canvas: II,
            context: RI,
            isNew: sI.targetIsFresh
          };
        zI.imageSmoothingQuality = "high", sI.fillBlack ? (zI.fillStyle = "black", zI.fillRect(0, 0, lI, AI)) : JI || zI.clearRect(0, 0, lI, AI), this.drawWithFit(zI, {
          fit: sI.fit,
          rotation: sI.rotation,
          flip: sI.flip,
          crop: sI.crop
        }), zI.globalCompositeOperation = "copy";
        for (let qI = OI; qI > 1; qI--) {
          const II = WI * 2 ** qI,
            RI = QI * 2 ** qI;
          zI.drawImage(cI, 0, 0, II, RI, 0, 0, II / 2, RI / 2)
        }
        zI.globalCompositeOperation = "source-over", OI > 0 && (RI.imageSmoothingQuality = "high", RI.globalCompositeOperation = "copy", RI.drawImage(cI, 0, 0, 2 * WI, 2 * QI, 0, 0, WI, QI), RI.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, WI.M)(null !== this._data), this._data instanceof lI || this._data instanceof Uint8Array) {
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
        if (void 0 !== II.crop && xI(II.crop, "options."), void 0 !== II.alpha && !["keep", "discard"].includes(II.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: RI,
          flip: sI
        } = (0, WI.lb)(this.rotation, this.flip, II.rotate ?? 0, II.flip ?? !1), [QI, TI] = RI % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let eI = II.crop;
        eI && (eI = bI(eI, QI, TI));
        const gI = eI ? eI.width : QI,
          MI = eI ? eI.height : TI,
          OI = gI / MI;
        let lI, AI;
        void 0 !== II.width && void 0 === II.height ? (lI = II.width, AI = lI / OI) : void 0 === II.width && void 0 !== II.height ? (AI = II.height, lI = AI * OI) : void 0 !== II.width && void 0 !== II.height ? (lI = II.width, AI = II.height) : (lI = gI, AI = MI), lI = (0, WI.Sc)(lI, II.roundDimensionsTo ?? 1), AI = (0, WI.Sc)(AI, II.roundDimensionsTo ?? 1);
        const cI = {
          width: lI,
          height: AI,
          fit: II.fit ?? "fill",
          rotation: RI,
          flip: sI,
          crop: eI ?? {
            left: 0,
            top: 0,
            width: QI,
            height: TI
          },
          alpha: II.alpha ?? "keep"
        };
        for (const zI of JI) {
          let II = zI(this, cI);
          if ((0, WI._b)(II) && (II = await II), null !== II) return II
        }
        const {
          canvas: qI,
          context: XI,
          isNew: EI
        } = wI(cI.width, cI.height);
        return this._drawWithFitAndMipmapping(qI, XI, {
          fit: cI.fit,
          rotation: cI.rotation,
          flip: cI.flip,
          crop: cI.crop,
          targetIsFresh: EI,
          fillBlack: "discard" === cI.alpha
        }), new zI(qI, {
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
    const JI = [],
      qI = [];
    let XI = 0;
    const wI = (II, RI) => {
      for (const WI of qI)
        if (WI.canvas.width === II && WI.canvas.height === RI) return WI.age = XI++, {
          canvas: WI.canvas,
          context: WI.context,
          isNew: !1
        };
      let sI;
      if ("undefined" !== typeof OffscreenCanvas) sI = new OffscreenCanvas(II, RI);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        sI = document.createElement("canvas"), sI.width = II, sI.height = RI
      }
      const QI = sI.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!QI) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return qI.length >= 3 && qI.splice((0, WI.G)(qI, (II => II.age)), 1), qI.push({
        canvas: sI,
        context: QI,
        age: XI++
      }), {
        canvas: sI,
        context: QI,
        isNew: !0
      }
    };
    class EI {
      constructor(II) {
        if (void 0 !== II) {
          if (!II || "object" !== typeof II) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const RI = Object.keys(WI.f);
          if (null != II.primaries && !RI.includes(II.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${RI.join(", ")}.`);
          const sI = Object.keys(WI.x);
          if (null != II.transfer && !sI.includes(II.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${sI.join(", ")}.`);
          const QI = Object.keys(WI.s);
          if (null != II.matrix && !QI.includes(II.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${QI.join(", ")}.`);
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
    const kI = II => "undefined" !== typeof VideoFrame && II instanceof VideoFrame,
      bI = (II, RI, sI) => {
        const QI = Math.min(II.left, RI),
          TI = Math.min(II.top, sI),
          eI = Math.min(II.width, RI - QI),
          gI = Math.min(II.height, sI - TI);
        return (0, WI.M)(eI >= 0), (0, WI.M)(gI >= 0), {
          left: QI,
          top: TI,
          width: eI,
          height: gI
        }
      },
      xI = (II, RI) => {
        if (!II || "object" !== typeof II) throw new TypeError(RI + "crop, when provided, must be an object.");
        if (!Number.isInteger(II.left) || II.left < 0) throw new TypeError(RI + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(II.top) || II.top < 0) throw new TypeError(RI + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(II.width) || II.width < 0) throw new TypeError(RI + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(II.height) || II.height < 0) throw new TypeError(RI + "crop.height must be a non-negative integer.")
      },
      SI = II => {
        if (!II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (void 0 !== II.colorSpace && !["display-p3", "srgb"].includes(II.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== II.format && "string" !== typeof II.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== II.layout) {
          if (!Array.isArray(II.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const RI of II.layout) {
            if (!RI || "object" !== typeof RI) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(RI.offset) || RI.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(RI.stride) || RI.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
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
      HI = (II, RI, sI) => {
        const WI = pI(II),
          QI = [];
        let TI = 0;
        for (const eI of WI) {
          const II = Math.ceil(RI / eI.widthDivisor),
            WI = Math.ceil(sI / eI.heightDivisor),
            gI = II * eI.sampleBytes,
            MI = gI * WI;
          QI.push({
            offset: TI,
            stride: gI
          }), TI += MI
        }
        return QI
      },
      pI = II => {
        const RI = (II, RI, sI, WI, QI) => {
          const TI = [{
            sampleBytes: II,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: RI,
            widthDivisor: sI,
            heightDivisor: WI
          }, {
            sampleBytes: RI,
            widthDivisor: sI,
            heightDivisor: WI
          }];
          return QI && TI.push({
            sampleBytes: II,
            widthDivisor: 1,
            heightDivisor: 1
          }), TI
        };
        switch (II) {
          case "I420":
            return RI(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return RI(2, 2, 2, 2, !1);
          case "I420A":
            return RI(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return RI(2, 2, 2, 2, !0);
          case "I422":
            return RI(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return RI(2, 2, 2, 1, !1);
          case "I422A":
            return RI(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return RI(2, 2, 2, 1, !0);
          case "I444":
            return RI(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return RI(2, 2, 1, 1, !1);
          case "I444A":
            return RI(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return RI(2, 2, 1, 1, !0);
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
            (0, WI.I)(II), (0, WI.M)(!1)
        }
      },
      vI = (II, RI) => {
        const sI = {
            left: 0,
            top: 0,
            width: II.codedWidth,
            height: II.codedHeight
          },
          WI = RI.rect,
          QI = KI(sI, WI, II.codedWidth, II.codedHeight, II.format),
          TI = RI.layout;
        let eI;
        if (RI.format && RI.format !== II.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(RI.format)) throw new Error("NotSupportedError: Invalid destination format.");
          eI = RI.format
        } else eI = II.format;
        return dI(QI, eI, TI)
      },
      KI = (II, RI, sI, WI, QI) => {
        const TI = {
          ...II
        };
        if (void 0 !== RI) {
          if (0 === RI.width || 0 === RI.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((RI.x || 0) + (RI.width || 0) > sI) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((RI.y || 0) + (RI.height || 0) > WI) throw new TypeError("visibleRect exceeds codedHeight.");
          TI.x = RI.x || 0, TI.y = RI.y || 0, TI.width = RI.width || 0, TI.height = RI.height || 0
        }
        if (!rI(QI, TI)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return TI
      },
      rI = (II, RI) => {
        if (null === II) return !0;
        const sI = pI(II);
        for (let WI = 0; WI < sI.length; WI++) {
          const II = sI[WI],
            QI = II.widthDivisor,
            TI = II.heightDivisor;
          if ((RI.x || 0) % QI !== 0) return !1;
          if ((RI.y || 0) % TI !== 0) return !1
        }
        return !0
      },
      dI = (II, RI, sI) => {
        const WI = pI(RI),
          QI = WI.length;
        if (void 0 !== sI && sI.length !== QI) throw new TypeError(`Layout must have ${QI} planes.`);
        let TI = 0;
        const eI = [],
          gI = [];
        for (let MI = 0; MI < QI; MI++) {
          const RI = WI[MI],
            QI = RI.sampleBytes,
            OI = RI.widthDivisor,
            lI = RI.heightDivisor,
            AI = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (AI.sourceTop = Math.ceil(Math.trunc(II.y || 0) / lI), AI.sourceHeight = Math.ceil(Math.trunc(II.height || 0) / lI), AI.sourceLeftBytes = Math.floor(Math.trunc(II.x || 0) / OI) * QI, AI.sourceWidthBytes = Math.floor(Math.trunc(II.width || 0) / OI) * QI, void 0 !== sI) {
            const II = sI[MI];
            if (II.stride < AI.sourceWidthBytes) throw new TypeError(`Stride for plane ${MI} is too small.`);
            AI.destinationOffset = II.offset, AI.destinationStride = II.stride
          } else AI.destinationOffset = TI, AI.destinationStride = AI.sourceWidthBytes;
          const cI = AI.destinationStride * AI.sourceHeight + AI.destinationOffset;
          if (cI > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          gI.push(cI), TI = Math.max(TI, cI);
          for (let II = 0; II < MI; II++) {
            const RI = eI[II];
            if (!(gI[MI] <= RI.destinationOffset || gI[II] <= AI.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          eI.push(AI)
        }
        return {
          allocationSize: TI,
          computedLayouts: eI
        }
      },
      jI = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class nI {
      constructor() {
        this._referenceCount = 0
      }
    }
    class ZI {
      get microsecondTimestamp() {
        return Math.trunc(WI.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(WI.w * this.duration)
      }
      constructor(II) {
        if (this._closed = !1, mI(II)) {
          if (null === II.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = II, this.format = II.format, this.sampleRate = II.sampleRate, this.numberOfFrames = II.numberOfFrames, this.numberOfChannels = II.numberOfChannels, this.timestamp = II.timestamp / 1e6, this.duration = II.numberOfFrames / II.sampleRate
        } else if (II instanceof nI) {
          if (this._data = II, II._referenceCount++, this.format = II.getFormat(), !jI.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = II.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = II.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = II.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = II.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!II || "object" !== typeof II) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!jI.has(II.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(II.sampleRate) || II.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(II.numberOfChannels) || 0 === II.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(II?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const RI = II.data.byteLength / (LI(II.format) * II.numberOfChannels);
          if (!Number.isInteger(RI)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let sI;
          if (this.format = II.format, this.sampleRate = II.sampleRate, this.numberOfFrames = RI, this.numberOfChannels = II.numberOfChannels, this.timestamp = II.timestamp, this.duration = RI / II.sampleRate, II.data instanceof ArrayBuffer) sI = new Uint8Array(II.data);
          else {
            if (!ArrayBuffer.isView(II.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            sI = new Uint8Array(II.data.buffer, II.data.byteOffset, II.data.byteLength)
          }
          const WI = this.numberOfFrames * this.numberOfChannels * LI(this.format);
          if (sI.byteLength < WI) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = sI
        }
        OI?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(II) {
        if (!II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (!Number.isInteger(II.planeIndex) || II.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== II.format && !jI.has(II.format)) throw new TypeError("Invalid format.");
        if (void 0 !== II.frameOffset && (!Number.isInteger(II.frameOffset) || II.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== II.frameCount && (!Number.isInteger(II.frameCount) || II.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const RI = II.format ?? this.format,
          sI = II.frameOffset ?? 0;
        if (sI >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const WI = void 0 !== II.frameCount ? II.frameCount : this.numberOfFrames - sI;
        if (WI > this.numberOfFrames - sI) throw new RangeError("frameCount out of range");
        const QI = LI(RI),
          TI = CI(RI);
        if (TI && II.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!TI && 0 !== II.planeIndex) throw new RangeError("planeIndex out of range");
        return (TI ? WI : WI * this.numberOfChannels) * QI
      }
      copyTo(II, RI) {
        if (!(0, WI.Eb)(II)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!RI || "object" !== typeof RI) throw new TypeError("options must be an object.");
        if (!Number.isInteger(RI.planeIndex) || RI.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== RI.format && !jI.has(RI.format)) throw new TypeError("Invalid format.");
        if (void 0 !== RI.frameOffset && (!Number.isInteger(RI.frameOffset) || RI.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== RI.frameCount && (!Number.isInteger(RI.frameCount) || RI.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: sI,
          frameCount: QI,
          frameOffset: TI
        } = RI;
        let {
          planeIndex: eI
        } = RI, gI = this.format;
        const MI = sI ?? this.format;
        if (!MI) throw new Error("Destination format not determined");
        const OI = this.numberOfFrames,
          lI = this.numberOfChannels,
          AI = TI ?? 0;
        if (AI >= OI) throw new RangeError("frameOffset out of range");
        const cI = void 0 !== QI ? QI : OI - AI;
        if (cI > OI - AI) throw new RangeError("frameCount out of range");
        const zI = LI(MI),
          JI = CI(MI);
        if (JI && eI >= lI) throw new RangeError("planeIndex out of range");
        if (!JI && 0 !== eI) throw new RangeError("planeIndex out of range");
        const qI = (JI ? cI : cI * lI) * zI;
        if (II.byteLength < qI) throw new RangeError("Destination buffer is too small");
        const XI = (0, WI.qd)(II),
          wI = iI(MI);
        if (mI(this._data)) {
          if ((0, WI.dc)() && lI > 2 && MI !== gI) return void DI(this._data, XI, gI, MI, lI, eI, AI, cI);
          try {
            return void this._data.copyTo(II, {
              planeIndex: eI,
              frameOffset: AI,
              frameCount: cI,
              format: MI
            })
          } catch (HI) {
            if ("f32-planar" === MI) throw HI;
            gI = "f32-planar"
          }
        }
        const EI = FI(gI),
          kI = LI(gI),
          bI = CI(gI);
        let xI;
        if (this._data instanceof nI) {
          const II = II => {
            const RI = this._data.getDataPlane(II);
            if (!(RI instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const sI = OI * kI * (bI ? 1 : lI);
            if (RI.byteLength !== sI) throw new TypeError(`Data plane ${II} has invalid size. Expected exactly ${sI} bytes, got ${RI.byteLength} bytes.`);
            return RI
          };
          if (bI)
            if (JI) xI = II(eI), eI = 0;
            else {
              xI = new Uint8Array(OI * kI * lI);
              for (let RI = 0; RI < lI; RI++) {
                const sI = II(RI);
                xI.set(sI, RI * OI * kI)
              }
            }
          else xI = II(0)
        } else if (this._data instanceof Uint8Array) xI = this._data;
        else if ((0, WI.M)("f32-planar" === gI), JI) xI = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: eI
        })), this._data.copyTo(xI, {
          format: "f32-planar",
          planeIndex: eI
        }), eI = 0;
        else {
          xI = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * lI);
          for (let II = 0; II < lI; II++) this._data.copyTo(xI.subarray(II * OI * kI, (II + 1) * OI * kI), {
            format: "f32-planar",
            planeIndex: II
          })
        }
        const SI = (0, WI.qd)(xI);
        for (let WI = 0; WI < cI; WI++)
          if (JI) {
            let II;
            II = bI ? (eI * OI + (WI + AI)) * kI : ((WI + AI) * lI + eI) * kI;
            wI(XI, WI * zI, EI(SI, II))
          } else
            for (let II = 0; II < lI; II++) {
              let RI;
              RI = bI ? (II * OI + (WI + AI)) * kI : ((WI + AI) * lI + II) * kI;
              wI(XI, (WI * lI + II) * zI, EI(SI, RI))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof nI) {
          const II = new ZI(this._data);
          return II.setTimestamp(this.timestamp), II
        }
        if (mI(this._data)) {
          const II = new ZI(this._data.clone());
          return II.setTimestamp(this.timestamp), II
        }
        return new ZI({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(II) || II < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(RI) || RI < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (II > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (RI > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (RI < II) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const sI = RI - II,
          WI = LI(this.format);
        let QI;
        if (CI(this.format)) {
          const RI = sI * WI;
          if (QI = new Uint8Array(RI * this.numberOfChannels), sI > 0)
            for (let WI = 0; WI < this.numberOfChannels; WI++) this.copyTo(QI.subarray(WI * RI, (WI + 1) * RI), {
              planeIndex: WI,
              format: this.format,
              frameOffset: II,
              frameCount: sI
            })
        } else QI = new Uint8Array(sI * this.numberOfChannels * WI), sI > 0 && this.copyTo(QI, {
          planeIndex: 0,
          format: this.format,
          frameOffset: II,
          frameCount: sI
        });
        return new ZI({
          data: QI,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + II / this.sampleRate
        })
      }
      close() {
        this._closed || (OI?.unregister(this), this._data instanceof nI ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : mI(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof nI ? this._createAudioDataFromData() : mI(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (CI(this.format)) {
          const II = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            RI = new ArrayBuffer(II * this.numberOfChannels);
          for (let sI = 0; sI < this.numberOfChannels; sI++) this.copyTo(new Uint8Array(RI, sI * II, II), {
            planeIndex: sI,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: RI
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
          RI = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let sI = 0; sI < this.numberOfChannels; sI++) this.copyTo(RI, {
          planeIndex: sI,
          format: "f32-planar"
        }), II.copyToChannel(RI, sI);
        return II
      }
      setTimestamp(II) {
        if (!Number.isFinite(II)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = II
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(II, RI) {
        if (!(II instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const sI = II.numberOfChannels,
          WI = II.sampleRate,
          QI = II.length,
          TI = Math.floor(24e4 / sI);
        let eI = 0,
          gI = QI;
        for (; gI > 0;) {
          const QI = Math.min(TI, gI),
            MI = new Float32Array(sI * QI);
          for (let RI = 0; RI < sI; RI++) II.copyFromChannel(MI.subarray(RI * QI, (RI + 1) * QI), RI, eI);
          yield new ZI({
            format: "f32-planar",
            sampleRate: WI,
            numberOfFrames: QI,
            numberOfChannels: sI,
            timestamp: RI + eI / WI,
            data: MI
          }), eI += QI, gI -= QI
        }
      }
      static fromAudioBuffer(II, RI) {
        if (!(II instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const sI = II.numberOfChannels,
          WI = II.sampleRate,
          QI = II.length,
          TI = Math.floor(24e4 / sI);
        let eI = 0,
          gI = QI;
        const MI = [];
        for (; gI > 0;) {
          const QI = Math.min(TI, gI),
            OI = new Float32Array(sI * QI);
          for (let RI = 0; RI < sI; RI++) II.copyFromChannel(OI.subarray(RI * QI, (RI + 1) * QI), RI, eI);
          const lI = new ZI({
            format: "f32-planar",
            sampleRate: WI,
            numberOfFrames: QI,
            numberOfChannels: sI,
            timestamp: RI + eI / WI,
            data: OI
          });
          MI.push(lI), eI += QI, gI -= QI
        }
        return MI
      }
    }
    const LI = II => {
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
      CI = II => {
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
      FI = II => {
        switch (II) {
          case "u8":
          case "u8-planar":
            return (II, RI) => (II.getUint8(RI) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (II, RI) => II.getInt16(RI, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (II, RI) => II.getInt32(RI, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (II, RI) => II.getFloat32(RI, !0)
        }
      },
      iI = II => {
        switch (II) {
          case "u8":
          case "u8-planar":
            return (II, RI, sI) => II.setUint8(RI, (0, WI.ab)(Math.round(128 * sI) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (II, RI, sI) => II.setInt16(RI, (0, WI.ab)(Math.round(32768 * sI), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (II, RI, sI) => II.setInt32(RI, (0, WI.ab)(Math.round(2147483648 * sI), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (II, RI, sI) => II.setFloat32(RI, sI, !0)
        }
      },
      mI = II => "undefined" !== typeof AudioData && II instanceof AudioData,
      VI = II => {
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
      DI = (II, RI, sI, QI, TI, eI, gI, MI) => {
        const OI = FI(sI),
          lI = iI(QI),
          AI = LI(sI),
          cI = LI(QI),
          zI = CI(sI);
        if (CI(QI))
          if (zI) {
            const QI = new ArrayBuffer(MI * AI),
              TI = (0, WI.qd)(QI);
            II.copyTo(QI, {
              planeIndex: eI,
              frameOffset: gI,
              frameCount: MI,
              format: sI
            });
            for (let II = 0; II < MI; II++) {
              lI(RI, II * cI, OI(TI, II * AI))
            }
          } else {
            const QI = new ArrayBuffer(MI * TI * AI),
              zI = (0, WI.qd)(QI);
            II.copyTo(QI, {
              planeIndex: 0,
              frameOffset: gI,
              frameCount: MI,
              format: sI
            });
            for (let II = 0; II < MI; II++) {
              lI(RI, II * cI, OI(zI, (II * TI + eI) * AI))
            }
          }
        else if (zI) {
          const QI = new ArrayBuffer(MI * AI),
            eI = (0, WI.qd)(QI);
          for (let WI = 0; WI < TI; WI++) {
            II.copyTo(QI, {
              planeIndex: WI,
              frameOffset: gI,
              frameCount: MI,
              format: sI
            });
            for (let II = 0; II < MI; II++) {
              lI(RI, (II * TI + WI) * cI, OI(eI, II * AI))
            }
          }
        } else {
          const QI = new ArrayBuffer(MI * TI * AI),
            eI = (0, WI.qd)(QI);
          II.copyTo(QI, {
            planeIndex: 0,
            frameOffset: gI,
            frameCount: MI,
            format: sI
          });
          for (let II = 0; II < MI; II++)
            for (let sI = 0; sI < TI; sI++) {
              const WI = II * TI + sI;
              lI(RI, WI * cI, OI(eI, WI * AI))
            }
        }
      },
      BI = (II, RI) => {
        const sI = II.allocationSize({
            format: RI,
            planeIndex: 0
          }),
          WI = new ArrayBuffer(sI);
        return II.copyTo(WI, {
          format: RI,
          planeIndex: 0
        }), new ZI({
          data: WI,
          format: RI,
          numberOfChannels: II.numberOfChannels,
          sampleRate: II.sampleRate,
          timestamp: II.timestamp,
          duration: II.duration
        })
      }
  },
  43240: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      f: () => OI,
      j: () => TI,
      n: () => MI
    });
    const WI = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      QI = /^WEBVTT(.|\n)*?\n{2}/,
      TI = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class eI {
      constructor(II) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = II
      }
      parse(II) {
        let RI;
        if (II = II.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), WI.lastIndex = 0, !this.preambleText) {
          if (!QI.test(II)) throw new Error("WebVTT preamble incorrect.");
          RI = WI.exec(II);
          const sI = II.slice(0, RI?.index ?? II.length).trimEnd();
          if (!sI) throw new Error("No WebVTT preamble provided.");
          this.preambleText = sI, RI && (II = II.slice(RI.index), WI.lastIndex = 0)
        }
        for (; RI = WI.exec(II);) {
          const sI = II.slice(0, RI.index),
            QI = RI[1],
            TI = RI.index + RI[0].length,
            eI = II.indexOf("\n", TI) + 1,
            gI = II.slice(TI, eI).trim();
          let OI = II.indexOf("\n\n", TI); - 1 === OI && (OI = II.length);
          const lI = MI(RI[2]),
            AI = MI(RI[3]) - lI,
            cI = II.slice(eI, OI).trim();
          II = II.slice(OI).trimStart(), WI.lastIndex = 0;
          const zI = {
              timestamp: lI / 1e3,
              duration: AI / 1e3,
              text: cI,
              identifier: QI,
              settings: gI,
              notes: sI
            },
            JI = {};
          this.preambleEmitted || (JI.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(zI, JI)
        }
      }
    }
    const gI = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      MI = II => {
        const RI = gI.exec(II);
        if (!RI) throw new Error("Expected match.");
        return 36e5 * Number(RI[1] || "0") + 6e4 * Number(RI[2]) + 1e3 * Number(RI[3]) + Number(RI[4])
      },
      OI = II => {
        const RI = Math.floor(II / 36e5),
          sI = Math.floor(II % 36e5 / 6e4),
          WI = Math.floor(II % 6e4 / 1e3),
          QI = II % 1e3;
        return RI.toString().padStart(2, "0") + ":" + sI.toString().padStart(2, "0") + ":" + WI.toString().padStart(2, "0") + "." + QI.toString().padStart(3, "0")
      }
  },
  43253: (II, RI, sI) => {
    var WI;
    sI.d(RI, {
      d: () => OI,
      f: () => lI,
      g: () => cI,
      h: () => eI
    });
    var QI = sI(43256),
      TI = sI(43200);
    "undefined" !== typeof(WI || (WI = sI.t(QI, 2))) && (WI || (WI = sI.t(QI, 2)));
    class eI extends TI.m {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(II) {
        !1 !== this._monotonicity && (this._monotonicity = II)
      }
      _dispatchWrite(II, RI) {
        this.onwrite?.(II, RI), this._emit("write", {
          start: II,
          end: RI
        })
      }
      slice(II) {
        if (!Number.isInteger(II) || II < 0) throw new TypeError("offset must be a non-negative integer.");
        return new AI(this, II)
      }
    }
    const gI = 65536,
      MI = 2 ** 32;
    class OI extends eI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !II || "object" !== typeof II) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== II.onFinalize && "function" !== typeof II.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = II, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(gI, {
            maxByteLength: MI
          })
        } catch {
          this._buffer = new ArrayBuffer(gI), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(gI);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(II) {
        let RI = this._buffer.byteLength;
        for (; RI < II;) RI *= 2;
        if (RI !== this._buffer.byteLength) {
          if (RI > MI) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(RI);
          else {
            const II = new ArrayBuffer(RI),
              sI = new Uint8Array(II);
            sI.set(this._bytes, 0), this._buffer = II, this._bytes = sI
          }
        }
      }
      _start() {}
      _write(II, RI) {
        this._ensureSize(RI + II.byteLength), this._bytes.set(II, RI), this._maxPos = Math.max(this._maxPos, RI + II.byteLength), this._dispatchWrite(RI, RI + II.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(II, RI) {
        return this._bytes.slice(II, RI)
      }
    }
    class lI extends eI {
      _start() {}
      _write(II, RI) {
        this._dispatchWrite(RI, RI + II.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class AI extends eI {
      constructor(II, RI) {
        super(), this._baseTarget = II, this._offset = RI
      }
      _start() {}
      _write(II, RI) {
        this._baseTarget._write(II, this._offset + RI), this._dispatchWrite(RI, RI + II.byteLength)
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
    class cI {
      constructor(II, RI) {
        if (this.rootPath = II, this.getTarget = RI, "string" !== typeof II) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof RI) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43232: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI
    });
    const WI = "Mediabunny v1.61.3"
  },
  43244: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI
    });
    var WI = sI(43200);
    class QI {
      constructor(II, RI) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, II._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = II, II._setMonotonicity(RI), II._writerAcquired = !0
      }
      start() {
        (0, WI.M)(!this.started), this.target._start(), this.started = !0
      }
      write(II) {
        (0, WI.M)(this.started && !this.finalized), this.maybeTrackWrites(II), this.target._write(II, this.pos), this.pos += II.byteLength
      }
      seek(II) {
        this.pos = II
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, WI.M)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, WI.M)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(II) {
        if (!this.trackedWrites) return;
        let RI = this.getPos();
        if (RI < this.trackedStart) {
          if (RI + II.byteLength <= this.trackedStart) return;
          II = II.subarray(this.trackedStart - RI), RI = 0
        }
        const sI = RI + II.byteLength - this.trackedStart;
        let WI = this.trackedWrites.byteLength;
        for (; WI < sI;) WI *= 2;
        if (WI !== this.trackedWrites.byteLength) {
          const II = new Uint8Array(WI);
          II.set(this.trackedWrites, 0), this.trackedWrites = II
        }
        this.trackedWrites.set(II, RI - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, RI + II.byteLength)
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