/*! For license information please see hvkwon.270.0f2fafd6.chunk.js.LICENSE.txt */
export const id = 270;
export const ids = [270];
export const modules = {
  44217: (NN, nN, eN) => {
    function tN() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function ON(NN) {
      return NN instanceof Uint8Array && (!tN() || !Buffer.isBuffer(NN))
    }

    function VN(NN) {
      return NN instanceof ArrayBuffer
    }

    function uN(NN) {
      return !!tN() && Buffer.isBuffer(NN)
    }
    var KN = eN(44219).e,
      HN = eN(44228).b,
      FN = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    nN.b = function(NN) {
      if (!ON(NN) && !VN(NN) && !uN(NN)) throw new TypeError(FN);
      var nN = !1,
        eN = !1;
      ON(NN) ? nN = !0 : VN(NN) && (eN = !0, NN = new Uint8Array(NN));
      var tN, KN, fN, rN = new HN(NN),
        dN = rN.maxCompressedLength();
      if (nN ? (tN = new Uint8Array(dN), fN = rN.compressToBuffer(tN)) : eN ? (tN = new ArrayBuffer(dN), KN = new Uint8Array(tN), fN = rN.compressToBuffer(KN)) : (tN = Buffer.alloc(dN), fN = rN.compressToBuffer(tN)), !tN.slice) {
        var LN = new Uint8Array(Array.prototype.slice.call(tN, 0, fN));
        if (nN) return LN;
        if (eN) return LN.buffer;
        throw new Error("Not implemented")
      }
      return tN.slice(0, fN)
    }
  },
  44228: (NN, nN) => {
    var eN = new Array(15);

    function tN(NN, nN) {
      return 506832829 * NN >>> nN
    }

    function ON(NN, nN) {
      return NN[nN] + (NN[nN + 1] << 8) + (NN[nN + 2] << 16) + (NN[nN + 3] << 24)
    }

    function VN(NN, nN, eN) {
      return NN[nN] === NN[eN] && NN[nN + 1] === NN[eN + 1] && NN[nN + 2] === NN[eN + 2] && NN[nN + 3] === NN[eN + 3]
    }

    function uN(NN, nN, eN, tN, ON) {
      return eN <= 60 ? (tN[ON] = eN - 1 << 2, ON += 1) : eN < 256 ? (tN[ON] = 240, tN[ON + 1] = eN - 1, ON += 2) : (tN[ON] = 244, tN[ON + 1] = eN - 1 & 255, tN[ON + 2] = eN - 1 >>> 8, ON += 3),
        function(NN, nN, eN, tN, ON) {
          var VN;
          for (VN = 0; VN < ON; VN++) eN[tN + VN] = NN[nN + VN]
        }(NN, nN, tN, ON, eN), ON + eN
    }

    function KN(NN, nN, eN, tN) {
      return tN < 12 && eN < 2048 ? (NN[nN] = 1 + (tN - 4 << 2) + (eN >>> 8 << 5), NN[nN + 1] = 255 & eN, nN + 2) : (NN[nN] = 2 + (tN - 1 << 2), NN[nN + 1] = 255 & eN, NN[nN + 2] = eN >>> 8, nN + 3)
    }

    function HN(NN, nN, eN, tN) {
      for (; tN >= 68;) nN = KN(NN, nN, eN, 64), tN -= 64;
      return tN > 64 && (nN = KN(NN, nN, eN, 60), tN -= 60), KN(NN, nN, eN, tN)
    }

    function FN(NN, nN, KN, FN, fN) {
      for (var rN = 1; 1 << rN <= KN && rN <= 14;) rN += 1;
      var dN = 32 - (rN -= 1);
      "undefined" === typeof eN[rN] && (eN[rN] = new Uint16Array(1 << rN));
      var LN, BN = eN[rN];
      for (LN = 0; LN < BN.length; LN++) BN[LN] = 0;
      var jN, TN, hN, RN, XN, YN, gN, JN, iN, wN, ZN = nN + KN,
        bN = nN,
        GN = nN,
        sN = !0;
      if (KN >= 15)
        for (jN = ZN - 15, hN = tN(ON(NN, nN += 1), dN); sN;) {
          YN = 32, RN = nN;
          do {
            if (TN = hN, gN = YN >>> 5, YN += 1, RN = (nN = RN) + gN, nN > jN) {
              sN = !1;
              break
            }
            hN = tN(ON(NN, RN), dN), XN = bN + BN[TN], BN[TN] = nN - bN
          } while (!VN(NN, nN, XN));
          if (!sN) break;
          fN = uN(NN, GN, nN - GN, FN, fN);
          do {
            for (JN = nN, iN = 4; nN + iN < ZN && NN[nN + iN] === NN[XN + iN];) iN += 1;
            if (nN += iN, fN = HN(FN, fN, JN - XN, iN), GN = nN, nN >= jN) {
              sN = !1;
              break
            }
            BN[tN(ON(NN, nN - 1), dN)] = nN - 1 - bN, XN = bN + BN[wN = tN(ON(NN, nN), dN)], BN[wN] = nN - bN
          } while (VN(NN, nN, XN));
          if (!sN) break;
          hN = tN(ON(NN, nN += 1), dN)
        }
      return GN < ZN && (fN = uN(NN, GN, ZN - GN, FN, fN)), fN
    }

    function fN(NN) {
      this.array = NN
    }
    fN.prototype.maxCompressedLength = function() {
      var NN = this.array.length;
      return 32 + NN + Math.floor(NN / 6)
    }, fN.prototype.compressToBuffer = function(NN) {
      var nN, eN = this.array,
        tN = eN.length,
        ON = 0,
        VN = 0;
      for (VN = function(NN, nN, eN) {
          do {
            nN[eN] = 127 & NN, (NN >>>= 7) > 0 && (nN[eN] += 128), eN += 1
          } while (NN > 0);
          return eN
        }(tN, NN, VN); ON < tN;) VN = FN(eN, ON, nN = Math.min(tN - ON, 65536), NN, VN), ON += nN;
      return VN
    }, nN.b = fN
  },
  44219: (NN, nN) => {
    var eN = [0, 255, 65535, 16777215, 4294967295];

    function tN(NN, nN, eN, tN, ON) {
      var VN;
      for (VN = 0; VN < ON; VN++) eN[tN + VN] = NN[nN + VN]
    }

    function ON(NN, nN, eN, tN) {
      var ON;
      for (ON = 0; ON < tN; ON++) NN[nN + ON] = NN[nN - eN + ON]
    }

    function VN(NN) {
      this.array = NN, this.pos = 0
    }
    VN.prototype.readUncompressedLength = function() {
      for (var NN, nN, eN = 0, tN = 0; tN < 32 && this.pos < this.array.length;) {
        if (NN = this.array[this.pos], this.pos += 1, (nN = 127 & NN) << tN >>> tN !== nN) return -1;
        if (eN |= nN << tN, NN < 128) return eN;
        tN += 7
      }
      return -1
    }, VN.prototype.uncompressToBuffer = function(NN) {
      for (var nN, VN, uN, KN, HN = this.array, FN = HN.length, fN = this.pos, rN = 0; fN < HN.length;)
        if (nN = HN[fN], fN += 1, 0 === (3 & nN)) {
          if ((VN = 1 + (nN >>> 2)) > 60) {
            if (fN + 3 >= FN) return !1;
            uN = VN - 60, VN = 1 + ((VN = HN[fN] + (HN[fN + 1] << 8) + (HN[fN + 2] << 16) + (HN[fN + 3] << 24)) & eN[uN]), fN += uN
          }
          if (fN + VN > FN) return !1;
          tN(HN, fN, NN, rN, VN), fN += VN, rN += VN
        } else {
          switch (3 & nN) {
            case 1:
              VN = 4 + (nN >>> 2 & 7), KN = HN[fN] + (nN >>> 5 << 8), fN += 1;
              break;
            case 2:
              if (fN + 1 >= FN) return !1;
              VN = 1 + (nN >>> 2), KN = HN[fN] + (HN[fN + 1] << 8), fN += 2;
              break;
            case 3:
              if (fN + 3 >= FN) return !1;
              VN = 1 + (nN >>> 2), KN = HN[fN] + (HN[fN + 1] << 8) + (HN[fN + 2] << 16) + (HN[fN + 3] << 24), fN += 4
          }
          if (0 === KN || KN > rN) return !1;
          ON(NN, rN, KN, VN), rN += VN
        } return !0
    }, nN.e = VN
  },
  39628: NN => {
    NN.exports = function(NN, nN, eN, tN) {
      var ON = self || window;
      try {
        try {
          var VN;
          try {
            VN = new ON.Blob([NN])
          } catch (FN) {
            (VN = new(ON.BlobBuilder || ON.WebKitBlobBuilder || ON.MozBlobBuilder || ON.MSBlobBuilder)).append(NN), VN = VN.getBlob()
          }
          var uN = ON.URL || ON.webkitURL,
            KN = uN.createObjectURL(VN),
            HN = new ON[nN](KN, eN);
          return uN.revokeObjectURL(KN), HN
        } catch (FN) {
          return new ON[nN]("data:application/javascript,".concat(encodeURIComponent(NN)), eN)
        }
      } catch (FN) {
        if (!tN) throw Error("Inline worker is not supported");
        return new ON[nN](tN, eN)
      }
    }
  },
  44366: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      e: () => ON,
      g: () => FN,
      k: () => LN,
      o: () => uN,
      p: () => BN
    });
    var tN = eN(44372);
    const ON = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      VN = [-1, 1, 2, 3, 4, 5, 6, 8],
      uN = NN => {
        if (!NN || NN.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const nN = new tN.d(NN),
          eN = KN(nN),
          {
            frequencyIndex: ON,
            sampleRate: uN
          } = HN(nN),
          FN = nN.readBits(4);
        let fN = null;
        FN >= 1 && FN <= 7 && (fN = VN[FN]);
        let rN = eN,
          dN = !1,
          LN = uN;
        if (5 === eN || 29 === eN) dN = 29 === eN, LN = HN(nN).sampleRate, rN = KN(nN), 22 === rN && nN.skipBits(4);
        else
          for (; nN.getBitsLeft() > 15;) {
            const NN = nN.pos;
            if (695 === nN.readBits(11)) {
              5 === KN(nN) && nN.readBits(1) && (LN = HN(nN).sampleRate, nN.getBitsLeft() > 11 && 1352 === nN.readBits(11) && (dN = !!nN.readBits(1)));
              break
            }
            nN.pos = NN + 1
          }
        return null !== fN && fN > 1 && (dN = !1), {
          objectType: eN,
          coreObjectType: rN,
          frequencyIndex: ON,
          channelConfiguration: FN,
          outputSampleRate: LN,
          outputNumberOfChannels: dN && 1 === fN ? 2 : fN
        }
      },
      KN = NN => {
        const nN = NN.readBits(5);
        return 31 === nN ? 32 + NN.readBits(6) : nN
      },
      HN = NN => {
        const nN = NN.readBits(4);
        return 15 === nN ? {
          frequencyIndex: nN,
          sampleRate: NN.readBits(24)
        } : {
          frequencyIndex: nN,
          sampleRate: nN < ON.length ? ON[nN] : null
        }
      },
      FN = NN => {
        const nN = 5 === NN.objectType || 29 === NN.objectType,
          eN = 29 === NN.objectType,
          ON = nN ? NN.outputSampleRate / 2 : NN.outputSampleRate,
          uN = eN ? 1 : NN.outputNumberOfChannels,
          KN = VN.indexOf(uN);
        if (-1 === KN) throw new TypeError(`Unsupported number of channels: ${NN.outputNumberOfChannels}`);
        let HN = 16;
        NN.objectType >= 32 && (HN += 6), 15 === dN(ON) && (HN += 24), nN && (HN += 9, 15 === dN(NN.outputSampleRate) && (HN += 24));
        const FN = Math.ceil(HN / 8),
          LN = new Uint8Array(FN),
          BN = new tN.d(LN);
        return fN(BN, NN.objectType), rN(BN, ON), BN.writeBits(4, KN), nN && (rN(BN, NN.outputSampleRate), fN(BN, 2)), BN.writeBits(3, 0), LN
      },
      fN = (NN, nN) => {
        nN < 32 ? NN.writeBits(5, nN) : (NN.writeBits(5, 31), NN.writeBits(6, nN - 32))
      },
      rN = (NN, nN) => {
        const eN = dN(nN);
        NN.writeBits(4, eN), 15 === eN && NN.writeBits(24, nN)
      },
      dN = NN => {
        const nN = ON.indexOf(NN);
        return -1 === nN ? 15 : nN
      },
      LN = NN => {
        const nN = new Uint8Array(7),
          eN = new tN.d(nN),
          {
            coreObjectType: ON,
            frequencyIndex: VN,
            channelConfiguration: uN
          } = NN,
          KN = ON - 1;
        return eN.writeBits(12, 4095), eN.writeBits(1, 0), eN.writeBits(2, 0), eN.writeBits(1, 1), eN.writeBits(2, KN), eN.writeBits(4, VN), eN.writeBits(1, 0), eN.writeBits(3, uN), eN.writeBits(1, 0), eN.writeBits(1, 0), eN.writeBits(1, 0), eN.writeBits(1, 0), eN.skipBits(13), eN.writeBits(11, 2047), eN.writeBits(2, 0), {
          header: nN,
          bitstream: eN
        }
      },
      BN = (NN, nN) => {
        NN.pos = 30, NN.writeBits(13, nN)
      }
  },
  44372: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    class tN {
      constructor(NN) {
        this.bytes = NN, this.pos = 0
      }
      seekToByte(NN) {
        this.pos = 8 * NN
      }
      readBit() {
        const NN = Math.floor(this.pos / 8),
          nN = this.bytes[NN] ?? 0,
          eN = 7 - (7 & this.pos),
          tN = (nN & 1 << eN) >> eN;
        return this.pos++, tN
      }
      readBits(NN) {
        if (1 === NN) return this.readBit();
        let nN = 0;
        for (let eN = 0; eN < NN; eN++) nN <<= 1, nN |= this.readBit();
        return nN
      }
      writeBits(NN, nN) {
        const eN = this.pos + NN;
        for (let tN = this.pos; tN < eN; tN++) {
          const NN = Math.floor(tN / 8);
          let ON = this.bytes[NN];
          const VN = 7 - (7 & tN);
          ON &= ~(1 << VN), ON |= (nN & 1 << eN - tN - 1) >> eN - tN - 1 << VN, this.bytes[NN] = ON
        }
        this.pos = eN
      }
      copyBits(NN, nN) {
        let eN = 0;
        for (; eN < NN - 7; eN += 8) this.writeBits(8, nN.readBits(8));
        const tN = NN - eN;
        tN > 0 && this.writeBits(tN, nN.readBits(tN))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const NN = this.pos / 8,
          nN = this.bytes[NN] ?? 0;
        return this.pos += 8, nN
      }
      skipBits(NN) {
        this.pos += NN
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const NN = new tN(this.bytes);
        return NN.pos = this.pos, NN
      }
    }
  },
  44381: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => AN,
      d: () => HN,
      g: () => Nn,
      k: () => WN,
      m: () => FN,
      p: () => lN,
      r: () => Bn,
      t: () => hN,
      x: () => RN,
      y: () => zN,
      C: () => gN,
      G: () => vN,
      K: () => mN,
      M: () => QN,
      L: () => XN,
      Q: () => GN,
      S: () => BN,
      T: () => bN,
      X: () => kN,
      _: () => dN,
      bb: () => LN,
      db: () => qN,
      eb: () => rn,
      hb: () => en,
      kb: () => EN,
      mb: () => xN,
      nb: () => PN,
      qb: () => YN,
      rb: () => pN
    });
    var tN = eN(44377),
      ON = eN(44351),
      VN = eN(44385);
    const uN = [48e3, 44100, 32e3],
      KN = [24e3, 22050, 16e3];
    var HN, FN, fN = eN(44372),
      rN = eN(44387);
    ! function(NN) {
      NN[NN.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", NN[NN.SLICE_DPA = 2] = "SLICE_DPA", NN[NN.SLICE_DPB = 3] = "SLICE_DPB", NN[NN.SLICE_DPC = 4] = "SLICE_DPC", NN[NN.IDR = 5] = "IDR", NN[NN.SEI = 6] = "SEI", NN[NN.SPS = 7] = "SPS", NN[NN.PPS = 8] = "PPS", NN[NN.AUD = 9] = "AUD", NN[NN.SPS_EXT = 13] = "SPS_EXT"
    }(HN || (HN = {})),
    function(NN) {
      NN[NN.RASL_N = 8] = "RASL_N", NN[NN.RASL_R = 9] = "RASL_R", NN[NN.BLA_W_LP = 16] = "BLA_W_LP", NN[NN.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", NN[NN.VPS_NUT = 32] = "VPS_NUT", NN[NN.SPS_NUT = 33] = "SPS_NUT", NN[NN.PPS_NUT = 34] = "PPS_NUT", NN[NN.AUD_NUT = 35] = "AUD_NUT", NN[NN.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", NN[NN.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(FN || (FN = {}));
    const dN = function*(NN) {
        let nN = 0,
          eN = -1;
        for (; nN < NN.length - 2;) {
          const tN = NN.indexOf(0, nN);
          if (-1 === tN || tN >= NN.length - 2) break;
          nN = tN;
          let ON = 0;
          nN + 3 < NN.length && 0 === NN[nN + 1] && 0 === NN[nN + 2] && 1 === NN[nN + 3] ? ON = 4 : 0 === NN[nN + 1] && 1 === NN[nN + 2] && (ON = 3), 0 !== ON ? (-1 !== eN && nN > eN && (yield {
            offset: eN,
            length: nN - eN
          }), eN = nN + ON, nN = eN) : nN++
        } - 1 !== eN && eN < NN.length && (yield {
          offset: eN,
          length: NN.length - eN
        })
      },
      LN = function*(NN, nN) {
        let eN = 0;
        const tN = new DataView(NN.buffer, NN.byteOffset, NN.byteLength);
        for (; eN + nN <= NN.length;) {
          let NN;
          1 === nN ? NN = tN.getUint8(eN) : 2 === nN ? NN = tN.getUint16(eN, !1) : 3 === nN ? NN = (0, ON.kb)(tN, eN, !1) : ((0, ON.G)(4 === nN), NN = tN.getUint32(eN, !1)), eN += nN, yield {
            offset: eN,
            length: NN
          }, eN += NN
        }
      },
      BN = NN => 31 & NN,
      jN = NN => {
        const nN = [],
          eN = NN.length;
        for (let tN = 0; tN < eN; tN++) tN + 2 < eN && 0 === NN[tN] && 0 === NN[tN + 1] && 3 === NN[tN + 2] ? (nN.push(0, 0), tN += 2) : nN.push(NN[tN]);
        return new Uint8Array(nN)
      },
      TN = new Uint8Array([0, 0, 0, 1]),
      hN = NN => {
        const nN = NN.reduce(((NN, nN) => NN + TN.byteLength + nN.byteLength), 0),
          eN = new Uint8Array(nN);
        let tN = 0;
        for (const ON of NN) eN.set(TN, tN), tN += TN.byteLength, eN.set(ON, tN), tN += ON.byteLength;
        return eN
      },
      RN = (NN, nN) => {
        const eN = NN.reduce(((NN, eN) => NN + nN + eN.byteLength), 0),
          tN = new Uint8Array(eN);
        let VN = 0;
        for (const uN of NN) {
          const NN = new DataView(tN.buffer, tN.byteOffset, tN.byteLength);
          switch (nN) {
            case 1:
              NN.setUint8(VN, uN.byteLength);
              break;
            case 2:
              NN.setUint16(VN, uN.byteLength, !1);
              break;
            case 3:
              (0, ON.Tc)(NN, VN, uN.byteLength, !1);
              break;
            case 4:
              NN.setUint32(VN, uN.byteLength, !1)
          }
          VN += nN, tN.set(uN, VN), VN += uN.byteLength
        }
        return tN
      },
      XN = NN => {
        try {
          const nN = [],
            eN = [],
            tN = [];
          for (const ON of dN(NN)) {
            const VN = NN.subarray(ON.offset, ON.offset + ON.length),
              uN = BN(VN[0]);
            uN === HN.SPS ? nN.push(VN) : uN === HN.PPS ? eN.push(VN) : uN === HN.SPS_EXT && tN.push(VN)
          }
          if (0 === nN.length) return null;
          if (0 === eN.length) return null;
          const VN = nN[0],
            uN = iN(VN);
          (0, ON.G)(null !== uN);
          const KN = 100 === uN.profileIdc || 110 === uN.profileIdc || 122 === uN.profileIdc || 144 === uN.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: uN.profileIdc,
            profileCompatibility: uN.constraintFlags,
            avcLevelIndication: uN.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: nN,
            pictureParameterSets: eN,
            chromaFormat: KN ? uN.chromaFormatIdc : null,
            bitDepthLumaMinus8: KN ? uN.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: KN ? uN.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: KN ? tN : null
          }
        } catch (nN) {
          return VN.c._error("Error building AVC Decoder Configuration Record:", nN), null
        }
      },
      YN = NN => {
        const nN = [];
        nN.push(NN.configurationVersion), nN.push(NN.avcProfileIndication), nN.push(NN.profileCompatibility), nN.push(NN.avcLevelIndication), nN.push(252 | 3 & NN.lengthSizeMinusOne), nN.push(224 | 31 & NN.sequenceParameterSets.length);
        for (const eN of NN.sequenceParameterSets) {
          const NN = eN.byteLength;
          nN.push(NN >> 8), nN.push(255 & NN);
          for (let tN = 0; tN < NN; tN++) nN.push(eN[tN])
        }
        nN.push(NN.pictureParameterSets.length);
        for (const eN of NN.pictureParameterSets) {
          const NN = eN.byteLength;
          nN.push(NN >> 8), nN.push(255 & NN);
          for (let tN = 0; tN < NN; tN++) nN.push(eN[tN])
        }
        if ((100 === NN.avcProfileIndication || 110 === NN.avcProfileIndication || 122 === NN.avcProfileIndication || 144 === NN.avcProfileIndication) && null !== NN.chromaFormat) {
          (0, ON.G)(null !== NN.bitDepthLumaMinus8), (0, ON.G)(null !== NN.bitDepthChromaMinus8), (0, ON.G)(null !== NN.sequenceParameterSetExt), nN.push(252 | 3 & NN.chromaFormat), nN.push(248 | 7 & NN.bitDepthLumaMinus8), nN.push(248 | 7 & NN.bitDepthChromaMinus8), nN.push(NN.sequenceParameterSetExt.length);
          for (const eN of NN.sequenceParameterSetExt) {
            const NN = eN.byteLength;
            nN.push(NN >> 8), nN.push(255 & NN);
            for (let tN = 0; tN < NN; tN++) nN.push(eN[tN])
          }
        }
        return new Uint8Array(nN)
      },
      gN = NN => {
        try {
          const nN = (0, ON.cd)(NN);
          let eN = 0;
          const tN = nN.getUint8(eN++),
            VN = nN.getUint8(eN++),
            uN = nN.getUint8(eN++),
            KN = nN.getUint8(eN++),
            HN = 3 & nN.getUint8(eN++),
            FN = 31 & nN.getUint8(eN++),
            fN = [];
          for (let ON = 0; ON < FN; ON++) {
            const tN = nN.getUint16(eN, !1);
            eN += 2, fN.push(NN.subarray(eN, eN + tN)), eN += tN
          }
          const rN = nN.getUint8(eN++),
            dN = [];
          for (let ON = 0; ON < rN; ON++) {
            const tN = nN.getUint16(eN, !1);
            eN += 2, dN.push(NN.subarray(eN, eN + tN)), eN += tN
          }
          const LN = {
            configurationVersion: tN,
            avcProfileIndication: VN,
            profileCompatibility: uN,
            avcLevelIndication: KN,
            lengthSizeMinusOne: HN,
            sequenceParameterSets: fN,
            pictureParameterSets: dN,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === VN || 110 === VN || 122 === VN || 144 === VN) && eN + 4 <= NN.length) {
            const tN = 3 & nN.getUint8(eN++),
              ON = 7 & nN.getUint8(eN++),
              VN = 7 & nN.getUint8(eN++),
              uN = nN.getUint8(eN++);
            LN.chromaFormat = tN, LN.bitDepthLumaMinus8 = ON, LN.bitDepthChromaMinus8 = VN;
            const KN = [];
            for (let HN = 0; HN < uN; HN++) {
              const tN = nN.getUint16(eN, !1);
              eN += 2, KN.push(NN.subarray(eN, eN + tN)), eN += tN
            }
            LN.sequenceParameterSetExt = KN
          }
          return LN
        } catch (nN) {
          return VN.c._error("Error deserializing AVC Decoder Configuration Record:", nN), null
        }
      },
      JN = {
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
      iN = NN => {
        try {
          const nN = jN(NN),
            eN = new fN.d(nN);
          eN.skipBits(1), eN.skipBits(2);
          if (7 !== eN.readBits(5)) return null;
          const VN = eN.readAlignedByte(),
            uN = eN.readAlignedByte(),
            KN = eN.readAlignedByte();
          (0, ON.uc)(eN);
          let HN = 1,
            FN = 0,
            rN = 0,
            dN = 0;
          if (100 === VN || 110 === VN || 122 === VN || 244 === VN || 44 === VN || 83 === VN || 86 === VN || 118 === VN || 128 === VN) {
            HN = (0, ON.uc)(eN), 3 === HN && (dN = eN.readBits(1)), FN = (0, ON.uc)(eN), rN = (0, ON.uc)(eN), eN.skipBits(1);
            if (eN.readBits(1))
              for (let NN = 0; NN < (3 !== HN ? 8 : 12); NN++) {
                if (eN.readBits(1)) {
                  const nN = NN < 6 ? 16 : 64;
                  let tN = 8,
                    VN = 8;
                  for (let NN = 0; NN < nN; NN++) {
                    if (0 !== VN) {
                      VN = (tN + (0, ON.yc)(eN) + 256) % 256
                    }
                    tN = 0 === VN ? tN : VN
                  }
                }
              }
          }(0, ON.uc)(eN);
          const LN = (0, ON.uc)(eN);
          if (0 === LN)(0, ON.uc)(eN);
          else if (1 === LN) {
            eN.skipBits(1), (0, ON.yc)(eN), (0, ON.yc)(eN);
            const NN = (0, ON.uc)(eN);
            for (let nN = 0; nN < NN; nN++)(0, ON.yc)(eN)
          }(0, ON.uc)(eN), eN.skipBits(1);
          const BN = (0, ON.uc)(eN),
            TN = (0, ON.uc)(eN),
            hN = 16 * (BN + 1),
            RN = 16 * (TN + 1);
          let XN = hN,
            YN = RN;
          const gN = eN.readBits(1);
          gN || eN.skipBits(1), eN.skipBits(1);
          if (eN.readBits(1)) {
            const NN = (0, ON.uc)(eN),
              nN = (0, ON.uc)(eN),
              tN = (0, ON.uc)(eN),
              VN = (0, ON.uc)(eN);
            let uN, KN;
            if (0 === (0 === dN ? HN : 0)) uN = 1, KN = 2 - gN;
            else {
              uN = 3 === HN ? 1 : 2, KN = (1 === HN ? 2 : 1) * (2 - gN)
            }
            XN -= uN * (NN + nN), YN -= KN * (tN + VN)
          }
          let iN = 2,
            ZN = 2,
            bN = 2,
            GN = 0,
            sN = {
              num: 1,
              den: 1
            },
            cN = null,
            oN = null,
            yN = null,
            CN = null;
          const MN = eN.pos;
          if (eN.readBits(1)) {
            if (eN.readBits(1)) {
              const NN = eN.readBits(8);
              if (255 === NN) sN = {
                num: eN.readBits(16),
                den: eN.readBits(16)
              };
              else {
                const nN = JN[NN];
                nN && (sN = nN)
              }
            }
            eN.readBits(1) && eN.skipBits(1);
            if (eN.readBits(1)) {
              eN.skipBits(3), GN = eN.readBits(1);
              eN.readBits(1) && (iN = eN.readBits(8), ZN = eN.readBits(8), bN = eN.readBits(8))
            }
            eN.readBits(1) && ((0, ON.uc)(eN), (0, ON.uc)(eN));
            eN.readBits(1) && (eN.skipBits(32), eN.skipBits(32), eN.skipBits(1));
            const NN = eN.readBits(1);
            NN && wN(eN);
            const nN = eN.readBits(1);
            nN && wN(eN), (NN || nN) && eN.skipBits(1), eN.skipBits(1), yN = eN.pos, CN = eN.readBits(1), CN && (eN.skipBits(1), (0, ON.uc)(eN), (0, ON.uc)(eN), (0, ON.uc)(eN), (0, ON.uc)(eN), cN = (0, ON.uc)(eN), oN = (0, ON.uc)(eN))
          }
          if (null === cN) {
            (0, ON.G)(null === oN);
            if (44 !== VN && 86 !== VN && 100 !== VN && 110 !== VN && 122 !== VN && 244 !== VN || !(16 & uN)) {
              const NN = BN + 1,
                nN = (2 - gN) * (TN + 1),
                eN = tN.f.find((NN => NN.level >= KN)) ?? (0, ON.$b)(tN.f),
                VN = Math.min(Math.floor(eN.maxDpbMbs / (NN * nN)), 16);
              cN = VN, oN = VN
            } else cN = 0, oN = 0
          }
          return (0, ON.G)(null !== oN), {
            emulationUnpreventedBytes: nN,
            profileIdc: VN,
            constraintFlags: uN,
            levelIdc: KN,
            frameMbsOnlyFlag: gN,
            chromaFormatIdc: HN,
            bitDepthLumaMinus8: FN,
            bitDepthChromaMinus8: rN,
            codedWidth: hN,
            codedHeight: RN,
            displayWidth: XN,
            displayHeight: YN,
            pixelAspectRatio: sN,
            colourPrimaries: iN,
            matrixCoefficients: bN,
            transferCharacteristics: ZN,
            fullRangeFlag: GN,
            numReorderFrames: cN,
            maxDecFrameBuffering: oN,
            vuiParametersFlagBitOffset: MN,
            bitstreamRestrictionFlagBitOffset: yN,
            bitstreamRestrictionFlag: CN
          }
        } catch (nN) {
          return VN.c._error("Error parsing AVC SPS:", nN), null
        }
      },
      wN = NN => {
        const nN = (0, ON.uc)(NN);
        NN.skipBits(4), NN.skipBits(4);
        for (let eN = 0; eN <= nN; eN++)(0, ON.uc)(NN), (0, ON.uc)(NN), NN.skipBits(1);
        NN.skipBits(5), NN.skipBits(5), NN.skipBits(5), NN.skipBits(5)
      },
      ZN = (NN, nN) => {
        if (nN.description) {
          const eN = 3 & (0, ON.ed)(nN.description)[21];
          return LN(NN, eN + 1)
        }
        return dN(NN)
      },
      bN = NN => NN >> 1 & 63,
      GN = NN => {
        try {
          const nN = [],
            eN = [],
            tN = [],
            uN = [];
          for (const ON of dN(NN)) {
            const VN = NN.subarray(ON.offset, ON.offset + ON.length),
              KN = bN(VN[0]);
            KN === FN.VPS_NUT ? nN.push(VN) : KN === FN.SPS_NUT ? eN.push(VN) : KN === FN.PPS_NUT ? tN.push(VN) : KN !== FN.PREFIX_SEI_NUT && KN !== FN.SUFFIX_SEI_NUT || uN.push(VN)
          }
          if (0 === eN.length || 0 === tN.length) return null;
          const KN = (NN => {
            try {
              const nN = new fN.d(jN(NN));
              nN.skipBits(16), nN.readBits(4);
              const eN = nN.readBits(3),
                tN = nN.readBits(1),
                {
                  general_profile_space: VN,
                  general_tier_flag: uN,
                  general_profile_idc: KN,
                  general_profile_compatibility_flags: HN,
                  general_constraint_indicator_flags: FN,
                  general_level_idc: rN
                } = sN(nN, eN);
              (0, ON.uc)(nN);
              const dN = (0, ON.uc)(nN);
              let LN = 0;
              3 === dN && (LN = nN.readBits(1));
              const BN = (0, ON.uc)(nN),
                TN = (0, ON.uc)(nN);
              let hN = BN,
                RN = TN;
              if (nN.readBits(1)) {
                const NN = (0, ON.uc)(nN),
                  eN = (0, ON.uc)(nN),
                  tN = (0, ON.uc)(nN),
                  VN = (0, ON.uc)(nN);
                let uN = 1,
                  KN = 1;
                const HN = 0 === LN ? dN : 0;
                1 === HN ? (uN = 2, KN = 2) : 2 === HN && (uN = 2, KN = 1), hN -= (NN + eN) * uN, RN -= (tN + VN) * KN
              }
              const XN = (0, ON.uc)(nN),
                YN = (0, ON.uc)(nN);
              (0, ON.uc)(nN);
              const gN = nN.readBits(1);
              let JN = 0;
              for (let NN = gN ? 0 : eN; NN <= eN; NN++)(0, ON.uc)(nN), JN = (0, ON.uc)(nN), (0, ON.uc)(nN);
              (0, ON.uc)(nN), (0, ON.uc)(nN), (0, ON.uc)(nN), (0, ON.uc)(nN), (0, ON.uc)(nN), (0, ON.uc)(nN), nN.readBits(1) && nN.readBits(1) && cN(nN), nN.skipBits(1), nN.skipBits(1), nN.readBits(1) && (nN.skipBits(4), nN.skipBits(4), (0, ON.uc)(nN), (0, ON.uc)(nN), nN.skipBits(1));
              const iN = (0, ON.uc)(nN);
              if (oN(nN, iN), nN.readBits(1)) {
                const NN = (0, ON.uc)(nN);
                for (let eN = 0; eN < NN; eN++)(0, ON.uc)(nN), nN.skipBits(1)
              }
              nN.skipBits(1), nN.skipBits(1);
              let wN = 2,
                ZN = 2,
                bN = 2,
                GN = 0,
                yN = 0,
                MN = {
                  num: 1,
                  den: 1
                };
              if (nN.readBits(1)) {
                const NN = CN(nN, eN);
                MN = NN.pixelAspectRatio, wN = NN.colourPrimaries, ZN = NN.transferCharacteristics, bN = NN.matrixCoefficients, GN = NN.fullRangeFlag, yN = NN.minSpatialSegmentationIdc
              }
              return {
                displayWidth: hN,
                displayHeight: RN,
                pixelAspectRatio: MN,
                colourPrimaries: wN,
                transferCharacteristics: ZN,
                matrixCoefficients: bN,
                fullRangeFlag: GN,
                maxDecFrameBuffering: JN + 1,
                spsMaxSubLayersMinus1: eN,
                spsTemporalIdNestingFlag: tN,
                generalProfileSpace: VN,
                generalTierFlag: uN,
                generalProfileIdc: KN,
                generalProfileCompatibilityFlags: HN,
                generalConstraintIndicatorFlags: FN,
                generalLevelIdc: rN,
                chromaFormatIdc: dN,
                bitDepthLumaMinus8: XN,
                bitDepthChromaMinus8: YN,
                minSpatialSegmentationIdc: yN
              }
            } catch (nN) {
              return VN.c._error("Error parsing HEVC SPS:", nN), null
            }
          })(eN[0]);
          if (!KN) return null;
          let HN = 0;
          if (tN.length > 0) {
            const NN = tN[0],
              nN = new fN.d(jN(NN));
            nN.skipBits(16), (0, ON.uc)(nN), (0, ON.uc)(nN), nN.skipBits(1), nN.skipBits(1), nN.skipBits(3), nN.skipBits(1), nN.skipBits(1), (0, ON.uc)(nN), (0, ON.uc)(nN), (0, ON.yc)(nN), nN.skipBits(1), nN.skipBits(1), nN.readBits(1) && (0, ON.uc)(nN), (0, ON.yc)(nN), (0, ON.yc)(nN), nN.skipBits(1), nN.skipBits(1), nN.skipBits(1), nN.skipBits(1);
            const eN = nN.readBits(1),
              VN = nN.readBits(1);
            HN = eN || VN ? eN && !VN ? 2 : !eN && VN ? 3 : 0 : 0
          }
          const rN = [...nN.length ? [{
            arrayCompleteness: 1,
            nalUnitType: FN.VPS_NUT,
            nalUnits: nN
          }] : [], ...eN.length ? [{
            arrayCompleteness: 1,
            nalUnitType: FN.SPS_NUT,
            nalUnits: eN
          }] : [], ...tN.length ? [{
            arrayCompleteness: 1,
            nalUnitType: FN.PPS_NUT,
            nalUnits: tN
          }] : [], ...uN.length ? [{
            arrayCompleteness: 1,
            nalUnitType: bN(uN[0][0]),
            nalUnits: uN
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: KN.generalProfileSpace,
            generalTierFlag: KN.generalTierFlag,
            generalProfileIdc: KN.generalProfileIdc,
            generalProfileCompatibilityFlags: KN.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: KN.generalConstraintIndicatorFlags,
            generalLevelIdc: KN.generalLevelIdc,
            minSpatialSegmentationIdc: KN.minSpatialSegmentationIdc,
            parallelismType: HN,
            chromaFormatIdc: KN.chromaFormatIdc,
            bitDepthLumaMinus8: KN.bitDepthLumaMinus8,
            bitDepthChromaMinus8: KN.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: KN.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: KN.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: rN
          }
        } catch (nN) {
          return VN.c._error("Error building HEVC Decoder Configuration Record:", nN), null
        }
      },
      sN = (NN, nN) => {
        const eN = NN.readBits(2),
          tN = NN.readBits(1),
          ON = NN.readBits(5);
        let VN = 0;
        for (let fN = 0; fN < 32; fN++) VN = VN << 1 | NN.readBits(1);
        const uN = new Uint8Array(6);
        for (let fN = 0; fN < 6; fN++) uN[fN] = NN.readBits(8);
        const KN = NN.readBits(8),
          HN = [],
          FN = [];
        for (let fN = 0; fN < nN; fN++) HN.push(NN.readBits(1)), FN.push(NN.readBits(1));
        if (nN > 0)
          for (let fN = nN; fN < 8; fN++) NN.skipBits(2);
        for (let fN = 0; fN < nN; fN++) HN[fN] && NN.skipBits(88), FN[fN] && NN.skipBits(8);
        return {
          general_profile_space: eN,
          general_tier_flag: tN,
          general_profile_idc: ON,
          general_profile_compatibility_flags: VN,
          general_constraint_indicator_flags: uN,
          general_level_idc: KN
        }
      },
      cN = NN => {
        for (let nN = 0; nN < 4; nN++)
          for (let eN = 0; eN < (3 === nN ? 2 : 6); eN++) {
            if (NN.readBits(1)) {
              const eN = Math.min(64, 1 << 4 + (nN << 1));
              nN > 1 && (0, ON.yc)(NN);
              for (let nN = 0; nN < eN; nN++)(0, ON.yc)(NN)
            } else(0, ON.uc)(NN)
          }
      },
      oN = (NN, nN) => {
        const eN = [];
        for (let tN = 0; tN < nN; tN++) eN[tN] = yN(NN, tN, nN, eN)
      },
      yN = (NN, nN, eN, tN) => {
        let VN = 0,
          uN = 0,
          KN = 0;
        if (0 !== nN && (uN = NN.readBits(1)), uN) {
          if (nN === eN) {
            KN = nN - ((0, ON.uc)(NN) + 1)
          } else KN = nN - 1;
          NN.readBits(1), (0, ON.uc)(NN);
          const uN = tN[KN] ?? 0;
          for (let nN = 0; nN <= uN; nN++) {
            NN.readBits(1) || NN.readBits(1)
          }
          VN = tN[KN]
        } else {
          const nN = (0, ON.uc)(NN),
            eN = (0, ON.uc)(NN);
          for (let tN = 0; tN < nN; tN++)(0, ON.uc)(NN), NN.readBits(1);
          for (let tN = 0; tN < eN; tN++)(0, ON.uc)(NN), NN.readBits(1);
          VN = nN + eN
        }
        return VN
      },
      CN = (NN, nN) => {
        let eN = 2,
          tN = 2,
          VN = 2,
          uN = 0,
          KN = 0,
          HN = {
            num: 1,
            den: 1
          };
        if (NN.readBits(1)) {
          const nN = NN.readBits(8);
          if (255 === nN) HN = {
            num: NN.readBits(16),
            den: NN.readBits(16)
          };
          else {
            const NN = JN[nN];
            NN && (HN = NN)
          }
        }
        return NN.readBits(1) && NN.readBits(1), NN.readBits(1) && (NN.readBits(3), uN = NN.readBits(1), NN.readBits(1) && (eN = NN.readBits(8), tN = NN.readBits(8), VN = NN.readBits(8))), NN.readBits(1) && ((0, ON.uc)(NN), (0, ON.uc)(NN)), NN.readBits(1), NN.readBits(1), NN.readBits(1), NN.readBits(1) && ((0, ON.uc)(NN), (0, ON.uc)(NN), (0, ON.uc)(NN), (0, ON.uc)(NN)), NN.readBits(1) && (NN.readBits(32), NN.readBits(32), NN.readBits(1) && (0, ON.uc)(NN), NN.readBits(1) && MN(NN, !0, nN)), NN.readBits(1) && (NN.readBits(1), NN.readBits(1), NN.readBits(1), KN = (0, ON.uc)(NN), (0, ON.uc)(NN), (0, ON.uc)(NN), (0, ON.uc)(NN), (0, ON.uc)(NN)), {
          pixelAspectRatio: HN,
          colourPrimaries: eN,
          transferCharacteristics: tN,
          matrixCoefficients: VN,
          fullRangeFlag: uN,
          minSpatialSegmentationIdc: KN
        }
      },
      MN = (NN, nN, eN) => {
        let tN = !1,
          VN = !1,
          uN = !1;
        nN && (tN = 1 === NN.readBits(1), VN = 1 === NN.readBits(1), (tN || VN) && (uN = 1 === NN.readBits(1), uN && (NN.readBits(8), NN.readBits(5), NN.readBits(1), NN.readBits(5)), NN.readBits(4), NN.readBits(4), uN && NN.readBits(4), NN.readBits(5), NN.readBits(5), NN.readBits(5)));
        for (let KN = 0; KN <= eN; KN++) {
          let nN = !0;
          1 === NN.readBits(1) || (nN = 1 === NN.readBits(1));
          let eN = !1;
          nN ? (0, ON.uc)(NN) : eN = 1 === NN.readBits(1);
          let KN = 1;
          if (!eN) {
            KN = (0, ON.uc)(NN) + 1
          }
          tN && DN(NN, KN, uN), VN && DN(NN, KN, uN)
        }
      },
      DN = (NN, nN, eN) => {
        for (let tN = 0; tN < nN; tN++)(0, ON.uc)(NN), (0, ON.uc)(NN), eN && ((0, ON.uc)(NN), (0, ON.uc)(NN)), NN.readBits(1)
      },
      pN = NN => {
        const nN = [];
        nN.push(NN.configurationVersion), nN.push((3 & NN.generalProfileSpace) << 6 | (1 & NN.generalTierFlag) << 5 | 31 & NN.generalProfileIdc), nN.push(NN.generalProfileCompatibilityFlags >>> 24 & 255), nN.push(NN.generalProfileCompatibilityFlags >>> 16 & 255), nN.push(NN.generalProfileCompatibilityFlags >>> 8 & 255), nN.push(255 & NN.generalProfileCompatibilityFlags), nN.push(...NN.generalConstraintIndicatorFlags), nN.push(255 & NN.generalLevelIdc), nN.push(240 | NN.minSpatialSegmentationIdc >> 8 & 15), nN.push(255 & NN.minSpatialSegmentationIdc), nN.push(252 | 3 & NN.parallelismType), nN.push(252 | 3 & NN.chromaFormatIdc), nN.push(248 | 7 & NN.bitDepthLumaMinus8), nN.push(248 | 7 & NN.bitDepthChromaMinus8), nN.push(NN.avgFrameRate >> 8 & 255), nN.push(255 & NN.avgFrameRate), nN.push((3 & NN.constantFrameRate) << 6 | (7 & NN.numTemporalLayers) << 3 | (1 & NN.temporalIdNested) << 2 | 3 & NN.lengthSizeMinusOne), nN.push(255 & NN.arrays.length);
        for (const eN of NN.arrays) {
          nN.push((1 & eN.arrayCompleteness) << 7 | 63 & eN.nalUnitType), nN.push(eN.nalUnits.length >> 8 & 255), nN.push(255 & eN.nalUnits.length);
          for (const NN of eN.nalUnits) {
            nN.push(NN.length >> 8 & 255), nN.push(255 & NN.length);
            for (let eN = 0; eN < NN.length; eN++) nN.push(NN[eN])
          }
        }
        return new Uint8Array(nN)
      },
      vN = NN => {
        try {
          const nN = (0, ON.cd)(NN);
          let eN = 0;
          const tN = nN.getUint8(eN++),
            VN = nN.getUint8(eN++),
            uN = VN >> 6 & 3,
            KN = VN >> 5 & 1,
            HN = 31 & VN,
            FN = nN.getUint32(eN, !1);
          eN += 4;
          const fN = NN.subarray(eN, eN + 6);
          eN += 6;
          const rN = nN.getUint8(eN++),
            dN = (15 & nN.getUint8(eN++)) << 8 | nN.getUint8(eN++),
            LN = 3 & nN.getUint8(eN++),
            BN = 3 & nN.getUint8(eN++),
            jN = 7 & nN.getUint8(eN++),
            TN = 7 & nN.getUint8(eN++),
            hN = nN.getUint16(eN, !1);
          eN += 2;
          const RN = nN.getUint8(eN++),
            XN = RN >> 6 & 3,
            YN = RN >> 3 & 7,
            gN = RN >> 2 & 1,
            JN = 3 & RN,
            iN = nN.getUint8(eN++),
            wN = [];
          for (let ON = 0; ON < iN; ON++) {
            const tN = nN.getUint8(eN++),
              ON = tN >> 7 & 1,
              VN = 63 & tN,
              uN = nN.getUint16(eN, !1);
            eN += 2;
            const KN = [];
            for (let HN = 0; HN < uN; HN++) {
              const tN = nN.getUint16(eN, !1);
              eN += 2, KN.push(NN.subarray(eN, eN + tN)), eN += tN
            }
            wN.push({
              arrayCompleteness: ON,
              nalUnitType: VN,
              nalUnits: KN
            })
          }
          return {
            configurationVersion: tN,
            generalProfileSpace: uN,
            generalTierFlag: KN,
            generalProfileIdc: HN,
            generalProfileCompatibilityFlags: FN,
            generalConstraintIndicatorFlags: fN,
            generalLevelIdc: rN,
            minSpatialSegmentationIdc: dN,
            parallelismType: LN,
            chromaFormatIdc: BN,
            bitDepthLumaMinus8: jN,
            bitDepthChromaMinus8: TN,
            avgFrameRate: hN,
            constantFrameRate: XN,
            numTemporalLayers: YN,
            temporalIdNested: gN,
            lengthSizeMinusOne: JN,
            arrays: wN
          }
        } catch (nN) {
          return VN.c._error("Error deserializing HEVC Decoder Configuration Record:", nN), null
        }
      };
    var IN;
    ! function(NN) {
      NN[NN.audAllowed = 0] = "audAllowed", NN[NN.beforeFirstVcl = 1] = "beforeFirstVcl", NN[NN.afterFirstVcl = 2] = "afterFirstVcl", NN[NN.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", NN[NN.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(IN || (IN = {}));
    const SN = {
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
      kN = NN => {
        const nN = new fN.d(NN);
        if (2 !== nN.readBits(2)) return null;
        const eN = nN.readBits(1),
          VN = (nN.readBits(1) << 1) + eN;
        3 === VN && nN.skipBits(1);
        if (1 === nN.readBits(1)) return null;
        if (0 !== nN.readBits(1)) return null;
        nN.skipBits(2);
        if (4817730 !== nN.readBits(24)) return null;
        let uN = 8;
        if (VN >= 2) {
          uN = nN.readBits(1) ? 12 : 10
        }
        const KN = nN.readBits(3);
        let HN = 0,
          FN = 0;
        if (7 !== KN) {
          if (FN = nN.readBits(1), 1 === VN || 3 === VN) {
            const NN = nN.readBits(1),
              eN = nN.readBits(1);
            HN = NN || eN ? NN && !eN ? 2 : 1 : 3, nN.skipBits(1)
          } else HN = 1
        } else HN = 3, FN = 1;
        const rN = (nN.readBits(16) + 1) * (nN.readBits(16) + 1);
        let dN = (0, ON.$b)(tN.u).level;
        for (const ON of tN.u)
          if (rN <= ON.maxPictureSize) {
            dN = ON.level;
            break
          } const LN = SN[KN];
        return {
          profile: VN,
          level: dN,
          bitDepth: uN,
          chromaSubsampling: HN,
          videoFullRangeFlag: FN,
          colourPrimaries: LN?.colourPrimaries ?? 2,
          transferCharacteristics: LN?.transferCharacteristics ?? 2,
          matrixCoefficients: LN?.matrixCoefficients ?? 2
        }
      },
      UN = function*(NN) {
        const nN = new fN.d(NN),
          eN = () => {
            let NN = 0;
            for (let eN = 0; eN < 8; eN++) {
              const tN = nN.readAlignedByte();
              if (NN += (127 & tN) * 2 ** (7 * eN), !(128 & tN)) break;
              if (7 === eN && 128 & tN) return null
            }
            return NN > 2 ** 32 - 1 ? null : NN
          };
        for (; nN.getBitsLeft() >= 8;) {
          nN.skipBits(1);
          const tN = nN.readBits(4),
            VN = nN.readBits(1),
            uN = nN.readBits(1);
          let KN;
          if (nN.skipBits(1), VN && nN.skipBits(8), uN) {
            const NN = eN();
            if (null === NN) return;
            KN = NN
          } else KN = Math.floor(nN.getBitsLeft() / 8);
          (0, ON.G)(nN.pos % 8 === 0), yield {
            type: tN,
            data: NN.subarray(nN.pos / 8, nN.pos / 8 + KN)
          }, nN.skipBits(8 * KN)
        }
      },
      QN = NN => {
        for (const {
            type: nN,
            data: eN
          }
          of UN(NN)) {
          if (1 !== nN) continue;
          const NN = new fN.d(eN),
            tN = NN.readBits(3),
            ON = (NN.readBits(1), NN.readBits(1));
          let VN = 0,
            uN = 0,
            KN = 0;
          if (ON) VN = NN.readBits(5);
          else {
            let nN = 0;
            if (NN.readBits(1)) {
              NN.skipBits(32), NN.skipBits(32);
              if (NN.readBits(1)) {
                let nN = 0;
                for (; nN < 32 && !NN.readBits(1);) nN++;
                nN < 32 && NN.skipBits(nN)
              }
              nN = NN.readBits(1), nN && (KN = NN.readBits(5), NN.skipBits(32), NN.skipBits(5), NN.skipBits(5))
            }
            const eN = NN.readBits(1),
              tN = NN.readBits(5);
            for (let ON = 0; ON <= tN; ON++) {
              NN.skipBits(12);
              const tN = NN.readBits(5);
              if (0 === ON && (VN = tN), tN > 7) {
                const nN = NN.readBits(1);
                0 === ON && (uN = nN)
              }
              if (nN) {
                if (NN.readBits(1)) {
                  const nN = KN + 1;
                  NN.skipBits(nN), NN.skipBits(nN), NN.skipBits(1)
                }
              }
              if (eN) {
                NN.readBits(1) && NN.skipBits(4)
              }
            }
          }
          const HN = NN.readBits(4),
            FN = NN.readBits(4),
            rN = HN + 1;
          NN.skipBits(rN);
          const dN = FN + 1;
          NN.skipBits(dN);
          let LN = 0;
          if (LN = ON ? 0 : NN.readBits(1), LN && (NN.skipBits(4), NN.skipBits(3)), NN.skipBits(1), NN.skipBits(1), NN.skipBits(1), !ON) {
            NN.skipBits(1), NN.skipBits(1), NN.skipBits(1), NN.skipBits(1);
            const nN = NN.readBits(1);
            nN && (NN.skipBits(1), NN.skipBits(1));
            let eN = 0;
            if (eN = NN.readBits(1) ? 2 : NN.readBits(1), eN > 0) {
              NN.readBits(1) || NN.skipBits(1)
            }
            nN && NN.skipBits(3)
          }
          NN.skipBits(1), NN.skipBits(1), NN.skipBits(1);
          const BN = NN.readBits(1);
          let jN = 8;
          if (2 === tN && BN) {
            jN = NN.readBits(1) ? 12 : 10
          } else tN <= 2 && (jN = BN ? 10 : 8);
          let TN = 0;
          1 !== tN && (TN = NN.readBits(1));
          let hN = 2,
            RN = 2,
            XN = 2;
          NN.readBits(1) && (hN = NN.readBits(8), RN = NN.readBits(8), XN = NN.readBits(8));
          let YN = 0,
            gN = 1,
            JN = 1,
            iN = 0;
          return TN ? YN = NN.readBits(1) : 1 === hN && 13 === RN && 0 === XN ? (YN = 1, gN = 0, JN = 0) : (YN = NN.readBits(1), 0 === tN ? (gN = 1, JN = 1) : 1 === tN ? (gN = 0, JN = 0) : 12 === jN ? (gN = NN.readBits(1), JN = gN ? NN.readBits(1) : 0) : (gN = 1, JN = 0), gN && JN && (iN = NN.readBits(2))), {
            profile: tN,
            level: VN,
            tier: uN,
            bitDepth: jN,
            monochrome: TN,
            chromaSubsamplingX: gN,
            chromaSubsamplingY: JN,
            chromaSamplePosition: iN,
            videoFullRangeFlag: YN,
            colourPrimaries: hN,
            transferCharacteristics: RN,
            matrixCoefficients: XN
          }
        }
        return null
      },
      lN = NN => 2 !== NN.colourPrimaries || 2 !== NN.transferCharacteristics || 2 !== NN.matrixCoefficients,
      xN = NN => {
        const nN = (0, ON.cd)(NN),
          eN = nN.getUint8(9),
          tN = nN.getUint16(10, !0),
          VN = nN.getUint32(12, !0),
          uN = nN.getInt16(16, !0),
          KN = nN.getUint8(18);
        let HN = null;
        return KN && (HN = NN.subarray(19, 21 + eN)), {
          outputChannelCount: eN,
          preSkip: tN,
          inputSampleRate: VN,
          outputGain: uN,
          channelMappingFamily: KN,
          channelMappingTable: HN
        }
      },
      aN = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      PN = NN => {
        const nN = NN[0] >> 3,
          eN = 3 & NN[0];
        let tN;
        return tN = 0 === eN ? 1 : 1 === eN || 2 === eN ? 2 : 63 & NN[1], {
          durationInSamples: aN[nN] * tN
        }
      },
      EN = NN => {
        if (NN.length < 7) throw new Error("Setup header is too short.");
        if (5 !== NN[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...NN.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const nN = NN.length,
          eN = new Uint8Array(nN);
        for (let fN = 0; fN < nN; fN++) eN[fN] = NN[nN - 1 - fN];
        const tN = new fN.d(eN);
        let ON = 0;
        for (; tN.getBitsLeft() > 97;)
          if (1 === tN.readBits(1)) {
            ON = tN.pos;
            break
          } if (0 === ON) throw new Error("Invalid Setup header: framing bit not found.");
        let VN = 0,
          uN = !1,
          KN = 0;
        for (; tN.getBitsLeft() >= 97;) {
          const NN = tN.pos,
            nN = tN.readBits(8),
            eN = tN.readBits(16),
            ON = tN.readBits(16);
          if (nN > 63 || 0 !== eN || 0 !== ON) {
            tN.pos = NN;
            break
          }
          if (tN.skipBits(1), VN++, VN > 64) break;
          tN.clone().readBits(6) + 1 === VN && (uN = !0, KN = VN)
        }
        if (!uN) throw new Error("Invalid Setup header: mode header not found.");
        if (KN > 63) throw new Error(`Unsupported mode count: ${KN}.`);
        const HN = KN;
        tN.pos = 0, tN.skipBits(ON);
        const FN = Array(HN).fill(0);
        for (let fN = HN - 1; fN >= 0; fN--) tN.skipBits(40), FN[fN] = tN.readBits(1);
        return {
          modeBlockflags: FN
        }
      },
      mN = (NN, nN, eN) => {
        switch (NN) {
          case "avc":
            for (const NN of ((NN, nN) => {
                if (nN.description) {
                  const eN = 3 & (0, ON.ed)(nN.description)[4];
                  return LN(NN, eN + 1)
                }
                return dN(NN)
              })(eN, nN)) {
              const nN = eN[NN.offset],
                tN = BN(nN);
              if (tN >= HN.NON_IDR_SLICE && tN <= HN.SLICE_DPC) return "delta";
              if (tN === HN.IDR) return "key";
              if (tN === HN.SEI && !(0, ON.wb)()) {
                const nN = eN.subarray(NN.offset, NN.offset + NN.length),
                  tN = jN(nN);
                let VN = 1;
                do {
                  let NN = 0;
                  for (;;) {
                    const nN = tN[VN++];
                    if (void 0 === nN) break;
                    if (NN += nN, nN < 255) break
                  }
                  let nN = 0;
                  for (;;) {
                    const NN = tN[VN++];
                    if (void 0 === NN) break;
                    if (nN += NN, NN < 255) break
                  }
                  if (NN === 6) {
                    const NN = new fN.d(tN);
                    NN.pos = 8 * VN;
                    const nN = (0, ON.uc)(NN),
                      eN = NN.readBits(1);
                    if (0 === nN && 1 === eN) return "key"
                  }
                  VN += nN
                } while (VN < tN.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const NN of ZN(eN, nN)) {
              const nN = bN(eN[NN.offset]);
              if (nN < FN.BLA_W_LP) return "delta";
              if (nN <= FN.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & eN[0]) ? "key" : "delta";
          case "vp9": {
            const NN = new fN.d(eN);
            if (2 !== NN.readBits(2)) return null;
            const nN = NN.readBits(1);
            3 === (NN.readBits(1) << 1) + nN && NN.skipBits(1);
            if (NN.readBits(1)) return null;
            return 0 === NN.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let NN = !1;
            for (const {
                type: nN,
                data: tN
              }
              of UN(eN))
              if (1 === nN) {
                const nN = new fN.d(tN);
                nN.skipBits(4), NN = !!nN.readBits(1)
              } else if (3 === nN || 6 === nN || 7 === nN) {
              if (NN) return "key";
              const nN = new fN.d(tN);
              if (nN.readBits(1)) return null;
              return 0 === nN.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, ON.D)(NN), (0, ON.G)(!1)
        }
      };
    var WN;
    ! function(NN) {
      NN[NN.STREAMINFO = 0] = "STREAMINFO", NN[NN.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", NN[NN.PICTURE = 6] = "PICTURE"
    }(WN || (WN = {}));
    const zN = (NN, nN, eN) => {
        const tN = [NN],
          VN = ON.$c.encode(rN.d);
        let uN = new Uint8Array(4 + VN.length),
          KN = new DataView(uN.buffer);
        KN.setUint32(0, VN.length, !0), uN.set(VN, 4), tN.push(uN);
        const HN = [],
          FN = (NN, nN) => {
            const eN = `${NN}=${nN}`,
              VN = ON.$c.encode(eN);
            uN = new Uint8Array(4 + VN.length), KN = new DataView(uN.buffer), KN.setUint32(0, VN.length, !0), uN.set(VN, 4), tN.push(uN), HN.push(NN)
          };
        for (const {
            key: rN,
            value: jN
          }
          of(0, ON.Yb)(nN)) switch (rN) {
          case "title":
            FN("TITLE", jN);
            break;
          case "description":
            FN("DESCRIPTION", jN);
            break;
          case "artist":
            FN("ARTIST", jN);
            break;
          case "album":
            FN("ALBUM", jN);
            break;
          case "albumArtist":
            FN("ALBUMARTIST", jN);
            break;
          case "genre":
            FN("GENRE", jN);
            break;
          case "date":
            FN("DATE", jN.toISOString().slice(0, 10));
            break;
          case "comment":
            FN("COMMENT", jN);
            break;
          case "lyrics":
            FN("LYRICS", jN);
            break;
          case "trackNumber":
            FN("TRACKNUMBER", jN.toString());
            break;
          case "tracksTotal":
            FN("TRACKTOTAL", jN.toString());
            break;
          case "discNumber":
            FN("DISCNUMBER", jN.toString());
            break;
          case "discsTotal":
            FN("DISCTOTAL", jN.toString());
            break;
          case "beatsPerMinute":
            FN("BPM", jN.toString());
            break;
          case "images":
            if (!eN) break;
            for (const NN of jN) {
              const nN = "coverFront" === NN.kind ? 3 : "coverBack" === NN.kind ? 4 : 0,
                eN = new Uint8Array(NN.mimeType.length);
              for (let ON = 0; ON < NN.mimeType.length; ON++) eN[ON] = NN.mimeType.charCodeAt(ON);
              const tN = ON.$c.encode(NN.description ?? ""),
                VN = new Uint8Array(8 + eN.length + 4 + tN.length + 16 + 4 + NN.data.length),
                uN = (0, ON.cd)(VN);
              uN.setUint32(0, nN, !1), uN.setUint32(4, eN.length, !1), VN.set(eN, 8), uN.setUint32(8 + eN.length, tN.length, !1), VN.set(tN, 12 + eN.length), uN.setUint32(28 + eN.length + tN.length, NN.data.length, !1), VN.set(NN.data, 32 + eN.length + tN.length);
              FN("METADATA_BLOCK_PICTURE", (0, ON.L)(VN))
            }
            break;
          case "raw":
            break;
          default:
            (0, ON.D)(rN)
        }
        if (nN.raw)
          for (const ON in nN.raw) {
            const NN = nN.raw[ON] ?? nN.raw[ON.toLowerCase()];
            if ("vendor" !== ON && null != NN && !HN.includes(ON))
              if ("string" === typeof NN) FN(ON, NN);
              else if (Array.isArray(NN)) {
              if (NN.every((NN => "string" === typeof NN)))
                for (const nN of NN) FN(ON, nN)
            }
          }
        const fN = new Uint8Array(4);
        (0, ON.cd)(fN).setUint32(0, HN.length, !0), tN.splice(2, 0, fN);
        const dN = tN.reduce(((NN, nN) => NN + nN.length), 0),
          LN = new Uint8Array(dN);
        let BN = 0;
        for (const ON of tN) LN.set(ON, BN), BN += ON.length;
        return LN
      },
      qN = NN => {
        if (NN.length < 7) return null;
        if (11 !== NN[0] || 119 !== NN[1]) return null;
        const nN = new fN.d(NN);
        nN.skipBits(16), nN.skipBits(16);
        const eN = nN.readBits(2);
        if (3 === eN) return null;
        const tN = nN.readBits(6),
          ON = nN.readBits(5);
        if (ON > 8) return null;
        const VN = nN.readBits(3),
          uN = nN.readBits(3);
        0 !== (1 & uN) && 1 !== uN && nN.skipBits(2), 0 !== (4 & uN) && nN.skipBits(2), 2 === uN && nN.skipBits(2);
        return {
          fscod: eN,
          bsid: ON,
          bsmod: VN,
          acmod: uN,
          lfeon: nN.readBits(1),
          bitRateCode: Math.floor(tN / 2)
        }
      },
      AN = new Uint8Array([5, 4, 65, 67, 45, 51]),
      Nn = new Uint8Array([5, 4, 69, 65, 67, 51]),
      nn = [1, 2, 3, 6],
      en = NN => {
        if (NN.length < 6) return null;
        if (11 !== NN[0] || 119 !== NN[1]) return null;
        const nN = new fN.d(NN);
        nN.skipBits(16);
        const eN = nN.readBits(2);
        if (nN.skipBits(3), 0 !== eN && 2 !== eN) return null;
        const tN = nN.readBits(11),
          ON = nN.readBits(2);
        let VN, HN = 0;
        3 === ON ? (HN = nN.readBits(2), VN = 3) : VN = nN.readBits(2);
        const FN = nN.readBits(3),
          rN = nN.readBits(1),
          dN = nN.readBits(5);
        if (dN < 11 || dN > 16) return null;
        const LN = nn[VN];
        let BN;
        BN = ON < 3 ? uN[ON] / 1e3 : KN[HN] / 1e3;
        return {
          dataRate: Math.round((tN + 1) * BN / (16 * LN)),
          substreams: [{
            fscod: ON,
            fscod2: HN,
            bsid: dN,
            bsmod: 0,
            acmod: FN,
            lfeon: rN,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      tn = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      On = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      Vn = [16, 16, 20, 20, 0, 24, 24, 0],
      un = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      Kn = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      Hn = [32e3, 44100, 48e3, 0],
      Fn = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      fn = [512, 1024, 2048, 4096],
      rn = NN => {
        const nN = dn(NN),
          eN = (0, ON.cd)(NN);
        let tN = nN ? 4 * Math.ceil(nN.frameSize / 4) : 0,
          VN = null;
        for (; tN + 4 <= NN.length && 1683496997 === eN.getUint32(tN);) {
          const nN = Ln(NN.subarray(tN));
          if (!nN) break;
          VN ??= nN, tN += nN.frameSize
        }
        if (nN) return {
          frameSize: VN ? tN : nN.frameSize,
          sampleRate: nN.sampleRate,
          numberOfChannels: nN.numberOfChannels,
          sampleCount: nN.sampleCount,
          channelLayout: nN.channelLayout,
          pcmResolution: nN.pcmResolution,
          bitRate: nN.bitRate,
          core: nN,
          hasExtensions: null !== VN
        };
        if (!VN?.asset) return null;
        const {
          asset: uN
        } = VN;
        return {
          frameSize: tN,
          sampleRate: uN.sampleRate,
          numberOfChannels: uN.numberOfChannels,
          sampleCount: uN.sampleCount,
          channelLayout: uN.channelLayout,
          pcmResolution: uN.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      dn = NN => {
        if (NN.length < 18) return null;
        if (127 !== NN[0] || 254 !== NN[1] || 128 !== NN[2] || 1 !== NN[3]) return null;
        const nN = new fN.d(NN);
        if (nN.skipBits(32), nN.skipBits(1), 31 !== nN.readBits(5)) return null;
        const eN = nN.readBits(1),
          tN = nN.readBits(7) + 1;
        if (tN % 8 !== 0) return null;
        const ON = nN.readBits(14) + 1;
        if (ON < 96) return null;
        const VN = nN.readBits(6);
        if (VN >= un.length) return null;
        const uN = tn[nN.readBits(4)];
        if (0 === uN) return null;
        const KN = On[nN.readBits(5)];
        if (0 !== nN.readBits(1)) return null;
        nN.skipBits(4), nN.skipBits(5);
        const HN = nN.readBits(2);
        if (3 === HN) return null;
        nN.skipBits(1), eN && nN.skipBits(16), nN.skipBits(7);
        const FN = Vn[nN.readBits(3)];
        if (0 === FN) return null;
        const rN = 0 !== HN;
        return {
          frameSize: ON,
          sampleRate: uN,
          numberOfChannels: un[VN] + (rN ? 1 : 0),
          sampleCount: 32 * tN,
          channelLayout: Kn[VN] | (rN ? 8 : 0),
          amode: VN,
          lfePresent: rN,
          bitRate: KN,
          pcmResolution: FN
        }
      },
      Ln = NN => {
        if (NN.length < 10) return null;
        if (100 !== NN[0] || 88 !== NN[1] || 32 !== NN[2] || 37 !== NN[3]) return null;
        const nN = new fN.d(NN);
        nN.skipBits(32), nN.skipBits(8);
        const eN = nN.readBits(2),
          tN = nN.readBits(1),
          VN = 8 + 4 * tN,
          uN = 16 + 4 * tN;
        nN.skipBits(VN);
        const KN = nN.readBits(uN) + 1,
          HN = {
            frameSize: KN,
            asset: null
          };
        if (!nN.readBits(1)) return HN;
        const FN = Hn[nN.readBits(2)],
          rN = 512 * (nN.readBits(3) + 1);
        nN.readBits(1) && nN.skipBits(36);
        const dN = nN.readBits(3) + 1,
          LN = nN.readBits(3) + 1,
          BN = [];
        for (let ON = 0; ON < dN; ON++) BN.push(nN.readBits(eN + 1));
        for (const fN of BN) nN.skipBits(8 * (0, ON.oc)(fN));
        if (nN.readBits(1)) {
          nN.skipBits(2);
          const NN = nN.readBits(2) + 1 << 2,
            eN = nN.readBits(2) + 1;
          nN.skipBits(eN * NN)
        }
        for (let ON = 0; ON < LN; ON++) nN.skipBits(uN);
        nN.skipBits(9), nN.skipBits(3), nN.readBits(1) && nN.skipBits(4), nN.readBits(1) && nN.skipBits(24), nN.readBits(1) && nN.skipBits(8 * (nN.readBits(10) + 1));
        const jN = nN.readBits(5) + 1,
          TN = Fn[nN.readBits(4)],
          hN = nN.readBits(8) + 1;
        let RN = 0;
        if (nN.readBits(1) && (hN > 2 && nN.skipBits(1), hN > 6 && nN.skipBits(1), nN.readBits(1))) {
          const NN = nN.readBits(2) + 1 << 2;
          RN = nN.readBits(NN)
        }
        return 0 === FN || nN.getBitsLeft() < 0 ? HN : {
          frameSize: KN,
          asset: {
            sampleRate: TN,
            numberOfChannels: hN,
            sampleCount: Math.round(rN * TN / FN),
            channelLayout: RN,
            pcmResolution: jN
          }
        }
      },
      Bn = NN => {
        const nN = new Uint8Array(20),
          eN = (0, ON.cd)(nN);
        eN.setUint32(0, NN.sampleRate), eN.setUint32(4, NN.bitRate), eN.setUint32(8, NN.bitRate), nN[12] = NN.pcmResolution;
        const tN = NN.core && !NN.hasExtensions ? 1 : 0,
          VN = new fN.d(nN);
        return VN.seekToByte(13), VN.writeBits(2, Math.max(fn.indexOf(NN.sampleCount), 0)), VN.writeBits(5, tN), VN.writeBits(1, NN.core?.lfePresent ? 1 : 0), VN.writeBits(6, NN.core?.amode ?? 0), VN.writeBits(14, NN.core ? NN.core.frameSize - 1 : 0), VN.writeBits(1, 0), VN.writeBits(3, 0), VN.writeBits(16, NN.channelLayout), VN.writeBits(1, 0), VN.writeBits(1, 0), VN.writeBits(1, 0), VN.writeBits(5, 0), nN
      }
  },
  44377: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => JN,
      E: () => gN,
      H: () => YN,
      I: () => cN,
      L: () => sN,
      P: () => GN,
      R: () => bN,
      S: () => IN,
      W: () => SN,
      Y: () => pN,
      c: () => HN,
      f: () => fN,
      h: () => KN,
      k: () => wN,
      o: () => uN,
      q: () => FN,
      s: () => VN,
      u: () => dN,
      x: () => iN,
      y: () => XN
    });
    var tN = eN(44381),
      ON = eN(44351);
    const VN = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      uN = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      KN = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      HN = [...KN, ...uN],
      FN = ["webvtt"],
      fN = [{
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
      rN = [{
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
      dN = [{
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
      LN = [{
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
      BN = ".01.01.01.01.00",
      jN = ".0.110.01.01.01.0",
      TN = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      hN = ["dtsc", "dtsh", "dtsl", "dtse"],
      RN = [{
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
      XN = (NN, nN, eN, tN, VN) => {
        if ("avc" === NN) {
          const NN = 100,
            VN = Math.ceil(nN / 16) * Math.ceil(eN / 16),
            uN = fN.find((NN => VN <= NN.maxMacroblocks && tN <= NN.maxBitrate)) ?? (0, ON.$b)(fN),
            KN = uN ? uN.level : 0;
          return `avc1.${NN.toString(16).padStart(2,"0")}${"00"}${KN.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === NN) {
          const NN = "",
            VN = 1,
            uN = "6",
            KN = nN * eN,
            HN = rN.find((NN => KN <= NN.maxPictureSize && tN <= NN.maxBitrate)) ?? (0, ON.$b)(rN),
            FN = "B0";
          return `hev1.${NN}${VN}.${uN}.${HN.tier}${HN.level}.${FN}`
        }
        if ("vp8" === NN) return "vp8";
        if ("vp9" === NN) {
          const NN = nN * eN,
            VN = "08";
          return `vp09.${"00"}.${(dN.find((nN=>NN<=nN.maxPictureSize&&tN<=nN.maxBitrate))??(0,ON.$b)(dN)).level.toString().padStart(2,"0")}.${VN}`
        }
        if ("av1" === NN) {
          const NN = 0,
            VN = nN * eN,
            uN = LN.find((NN => VN <= NN.maxPictureSize && tN <= NN.maxBitrate)) ?? (0, ON.$b)(LN),
            KN = "08";
          return `av01.${NN}.${uN.level.toString().padStart(2,"0")}${uN.tier}.${KN}`
        }
        if ("prores" === NN) {
          const NN = 2073600,
            ON = Math.pow(nN * eN / NN, .95),
            uN = RN.filter((NN => NN.alpha === VN));
          let KN = uN[0].fourCc,
            HN = 1 / 0;
          for (const {
              fourCc: nN,
              bitrate: eN
            }
            of uN) {
            const NN = Math.abs(eN * ON - tN);
            NN < HN && (HN = NN, KN = nN)
          }
          return KN
        }
        throw (0, ON.D)(NN), new TypeError(`Unhandled codec '${String(NN)}'.`)
      },
      YN = NN => {
        const nN = NN.split(".");
        return [1, 1, Number(nN[1]), 2, 1, Number(nN[2]), 3, 1, Number(nN[3]), 4, 1, nN[4] ? Number(nN[4]) : 1]
      },
      gN = NN => {
        const nN = NN.split("."),
          eN = Number(nN[1]),
          tN = nN[2],
          ON = (eN << 5) + Number(tN.slice(0, -1)),
          VN = "H" === tN.slice(-1) ? 1 : 0,
          uN = Number(nN[3]);
        return [129, ON, (VN << 7) + ((8 === uN ? 0 : 1) << 6) + ((12 === uN ? 1 : 0) << 5) + ((nN[4] ? Number(nN[4]) : 0) << 4) + ((nN[5] ? Number(nN[5][0]) : 1) << 3) + ((nN[5] ? Number(nN[5][1]) : 1) << 2) + (nN[5] ? Number(nN[5][2]) : 0), 0]
      },
      JN = NN => {
        const {
          codec: nN,
          codecDescription: eN,
          colorSpace: VN,
          avcCodecInfo: uN,
          hevcCodecInfo: KN,
          vp9CodecInfo: HN,
          av1CodecInfo: FN,
          proresFormat: fN
        } = NN;
        if ("avc" === nN) {
          if ((0, ON.G)(null !== NN.avcType), uN) {
            const nN = new Uint8Array([uN.avcProfileIndication, uN.profileCompatibility, uN.avcLevelIndication]);
            return `avc${NN.avcType}.${(0,ON.O)(nN)}`
          }
          if (!eN || eN.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${NN.avcType}.${(0,ON.O)(eN.subarray(1,4))}`
        }
        if ("hevc" === nN) {
          let NN, nN, tN, VN, uN, HN;
          if (KN) NN = KN.generalProfileSpace, nN = KN.generalProfileIdc, tN = (0, ON.zc)(KN.generalProfileCompatibilityFlags), VN = KN.generalTierFlag, uN = KN.generalLevelIdc, HN = [...KN.generalConstraintIndicatorFlags];
          else {
            if (!eN || eN.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const KN = (0, ON.cd)(eN),
              FN = KN.getUint8(1);
            NN = FN >> 6 & 3, nN = 31 & FN, tN = (0, ON.zc)(KN.getUint32(2)), VN = FN >> 5 & 1, uN = KN.getUint8(12), HN = [];
            for (let NN = 0; NN < 6; NN++) HN.push(KN.getUint8(6 + NN))
          }
          let FN = "hev1.";
          for (FN += ["", "A", "B", "C"][NN] + nN, FN += ".", FN += tN.toString(16).toUpperCase(), FN += ".", FN += 0 === VN ? "L" : "H", FN += uN; HN.length > 0 && 0 === HN[HN.length - 1];) HN.pop();
          return HN.length > 0 && (FN += ".", FN += HN.map((NN => NN.toString(16).toUpperCase())).join(".")), FN
        }
        if ("vp8" === nN) return "vp8";
        if ("vp9" === nN) {
          if (!HN) {
            const nN = NN.width * NN.height;
            let eN = (0, ON.$b)(dN).level;
            for (const NN of dN)
              if (nN <= NN.maxPictureSize) {
                eN = NN.level;
                break
              } return `vp09.00.${eN.toString().padStart(2,"0")}.08`
          }
          let nN = `vp09.${HN.profile.toString().padStart(2,"0")}.${HN.level.toString().padStart(2,"0")}.${HN.bitDepth.toString().padStart(2,"0")}.${HN.chromaSubsampling.toString().padStart(2,"0")}`;
          return nN += `.${HN.colourPrimaries.toString().padStart(2,"0")}.${HN.transferCharacteristics.toString().padStart(2,"0")}.${HN.matrixCoefficients.toString().padStart(2,"0")}.${HN.videoFullRangeFlag.toString().padStart(2,"0")}`, nN.endsWith(BN) && (nN = nN.slice(0, -15)), nN
        }
        if ("av1" === nN) {
          if (!FN) {
            const nN = NN.width * NN.height;
            let eN = (0, ON.$b)(dN).level;
            for (const NN of dN)
              if (nN <= NN.maxPictureSize) {
                eN = NN.level;
                break
              } return `av01.0.${eN.toString().padStart(2,"0")}M.08`
          }
          const nN = FN.profile,
            eN = FN.level.toString().padStart(2, "0"),
            uN = FN.tier ? "H" : "M",
            KN = FN.bitDepth.toString().padStart(2, "0"),
            HN = FN.monochrome ? "1" : "0",
            fN = 100 * FN.chromaSubsamplingX + 10 * FN.chromaSubsamplingY + 1 * (FN.chromaSubsamplingX && FN.chromaSubsamplingY ? FN.chromaSamplePosition : 0);
          let rN, LN, BN, TN;
          (0, tN.p)(FN) ? (rN = FN.colourPrimaries, LN = FN.transferCharacteristics, BN = FN.matrixCoefficients, TN = FN.videoFullRangeFlag) : (rN = VN?.primaries ? ON.f[VN.primaries] : 1, LN = VN?.transfer ? ON.r[VN.transfer] : 1, BN = VN?.matrix ? ON.k[VN.matrix] : 1, TN = VN?.fullRange ? 1 : 0);
          let hN = `av01.${nN}.${eN}${uN}.${KN}`;
          return hN += `.${HN}.${fN.toString().padStart(3,"0")}`, hN += `.${rN.toString().padStart(2,"0")}`, hN += `.${LN.toString().padStart(2,"0")}`, hN += `.${BN.toString().padStart(2,"0")}`, hN += `.${TN}`, hN.endsWith(jN) && (hN = hN.slice(0, -17)), hN
        }
        if ("prores" === nN) return fN ?? "apch";
        throw null !== nN && (0, ON.D)(nN), new TypeError(`Unhandled codec '${nN}'.`)
      },
      iN = (NN, nN, eN) => {
        if ("aac" === NN) return nN >= 2 && eN <= 24e3 ? "mp4a.40.29" : eN <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === NN) return "mp3";
        if ("opus" === NN) return "opus";
        if ("vorbis" === NN) return "vorbis";
        if ("flac" === NN) return "flac";
        if ("ac3" === NN) return "ac-3";
        if ("eac3" === NN) return "ec-3";
        if ("dts" === NN) return "dtsc";
        if (uN.includes(NN)) return NN;
        throw new TypeError(`Unhandled codec '${NN}'.`)
      },
      wN = 48e3,
      ZN = /^pcm-([usf])(\d+)(be)?$/,
      bN = NN => {
        if ((0, ON.G)(uN.includes(NN)), "ulaw" === NN) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === NN) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const nN = ZN.exec(NN);
        let eN;
        (0, ON.G)(nN), eN = "u" === nN[1] ? "unsigned" : "s" === nN[1] ? "signed" : "float";
        return {
          dataType: eN,
          sampleSize: Number(nN[2]) / 8,
          littleEndian: "be" !== nN[3],
          silentValue: "pcm-u8" === NN ? 128 : 0
        }
      },
      GN = NN => NN.startsWith("avc1") || NN.startsWith("avc3") ? "avc" : NN.startsWith("hev1") || NN.startsWith("hvc1") ? "hevc" : "vp8" === NN ? "vp8" : NN.startsWith("vp09") ? "vp9" : NN.startsWith("av01") ? "av1" : TN.includes(NN) ? "prores" : "mp3" === NN || "mp4a.69" === NN || "mp4a.6B" === NN || "mp4a.6b" === NN || "mp4a.40.34" === NN ? "mp3" : NN.startsWith("mp4a.40.") || "mp4a.67" === NN ? "aac" : "opus" === NN || "Opus" === NN ? "opus" : "vorbis" === NN ? "vorbis" : "flac" === NN ? "flac" : "ac-3" === NN || "ac3" === NN ? "ac3" : "ec-3" === NN || "eac3" === NN ? "eac3" : hN.includes(NN) ? "dts" : "ulaw" === NN ? "ulaw" : "alaw" === NN ? "alaw" : ZN.test(NN) ? NN : "webvtt" === NN ? "webvtt" : null,
      sN = NN => "avc" === NN ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === NN ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      cN = NN => "aac" === NN ? {
        aac: {
          format: "aac"
        }
      } : "opus" === NN ? {
        opus: {
          format: "opus"
        }
      } : {},
      oN = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...TN],
      yN = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      CN = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      MN = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      DN = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      pN = (NN, nN) => {
        if (!NN) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof NN) throw new TypeError("Video chunk metadata must be an object.");
        if (!NN.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof NN.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof NN.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!oN.some((nN => NN.decoderConfig.codec.startsWith(nN)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(NN.decoderConfig.codedWidth) || NN.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(NN.decoderConfig.codedHeight) || NN.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== NN.decoderConfig.displayAspectWidth && (!Number.isInteger(NN.decoderConfig.displayAspectWidth) || NN.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== NN.decoderConfig.displayAspectHeight && (!Number.isInteger(NN.decoderConfig.displayAspectHeight) || NN.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== NN.decoderConfig.displayAspectWidth !== (void 0 !== NN.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== NN.decoderConfig.description && !(0, ON.tb)(NN.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== NN.decoderConfig.colorSpace) {
          const {
            colorSpace: nN
          } = NN.decoderConfig;
          if ("object" !== typeof nN) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const eN = Object.keys(ON.f);
          if (null != nN.primaries && !eN.includes(nN.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${eN.join(", ")}.`);
          const tN = Object.keys(ON.r);
          if (null != nN.transfer && !tN.includes(nN.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${tN.join(", ")}.`);
          const VN = Object.keys(ON.k);
          if (null != nN.matrix && !VN.includes(nN.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${VN.join(", ")}.`);
          if (null != nN.fullRange && "boolean" !== typeof nN.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (NN.decoderConfig.codec.startsWith("avc1") || NN.decoderConfig.codec.startsWith("avc3")) {
          if (!yN.test(NN.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (NN.decoderConfig.codec.startsWith("hev1") || NN.decoderConfig.codec.startsWith("hvc1")) {
          if (!CN.test(NN.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (NN.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== NN.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (NN.decoderConfig.codec.startsWith("vp09")) {
          if (!MN.test(NN.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (NN.decoderConfig.codec.startsWith("av01")) {
          if (!DN.test(NN.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (TN.some((nN => NN.decoderConfig.codec.startsWith(nN))) && !TN.some((nN => NN.decoderConfig.codec === nN))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${TN.join(", ")}.`);
        if (null !== nN && GN(NN.decoderConfig.codec) !== nN) throw new TypeError(`Video chunk metadata decoder configuration codec string '${NN.decoderConfig.codec}' does not fit to the track codec '${nN}'.`)
      },
      vN = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      IN = (NN, nN) => {
        if (!NN) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof NN) throw new TypeError("Audio chunk metadata must be an object.");
        if (!NN.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof NN.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof NN.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!vN.some((nN => NN.decoderConfig.codec.startsWith(nN)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(NN.decoderConfig.sampleRate) || NN.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(NN.decoderConfig.numberOfChannels) || NN.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== NN.decoderConfig.description && !(0, ON.tb)(NN.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (NN.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== NN.decoderConfig.codec && "mp4a.6B" !== NN.decoderConfig.codec && "mp4a.6b" !== NN.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(NN.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (NN.decoderConfig.codec.startsWith("mp3") || NN.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== NN.decoderConfig.codec && "mp4a.69" !== NN.decoderConfig.codec && "mp4a.6B" !== NN.decoderConfig.codec && "mp4a.6b" !== NN.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (NN.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== NN.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (NN.decoderConfig.description && NN.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (NN.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== NN.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!NN.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (NN.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== NN.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const nN = 42;
          if (!NN.decoderConfig.description || NN.decoderConfig.description.byteLength < nN) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (NN.decoderConfig.codec.startsWith("ac-3") || NN.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== NN.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (NN.decoderConfig.codec.startsWith("ec-3") || NN.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== NN.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (NN.decoderConfig.codec.startsWith("dts")) {
          if (!hN.includes(NN.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${hN.join(", ")}.`)
        } else if ((NN.decoderConfig.codec.startsWith("pcm") || NN.decoderConfig.codec.startsWith("ulaw") || NN.decoderConfig.codec.startsWith("alaw")) && !uN.includes(NN.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${uN.join(", ")}).`);
        if (null !== nN && GN(NN.decoderConfig.codec) !== nN) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${NN.decoderConfig.codec}' does not fit to the track codec '${nN}'.`)
      },
      SN = NN => {
        if (!NN) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof NN) throw new TypeError("Subtitle metadata must be an object.");
        if (!NN.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof NN.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof NN.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  44424: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => dN,
      f: () => rN,
      i: () => hN,
      m: () => HN,
      q: () => RN,
      s: () => FN,
      u: () => uN
    });
    var tN = eN(44377),
      ON = eN(44351),
      VN = eN(44428);
    new Map, new Map;
    const uN = NN => {
        if (!NN || "object" !== typeof NN) throw new TypeError("Encoding config must be an object.");
        if (!tN.s.includes(NN.codec)) throw new TypeError(`Invalid video codec '${NN.codec}'. Must be one of: ${tN.s.join(", ")}.`);
        const nN = NN.bitrate;
        if (void 0 === NN.quality && void 0 === nN) throw new TypeError("config.quality must be provided.");
        if (void 0 !== NN.quality && void 0 !== nN) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== NN.quality && !(NN.quality instanceof dN)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== nN && !(nN instanceof dN) && (!Number.isInteger(nN) || nN <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== NN.keyFrameInterval && (!Number.isFinite(NN.keyFrameInterval) || NN.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== NN.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(NN.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== NN.transform) {
          if ("object" !== typeof NN.transform || !NN.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== NN.transform.width && (!Number.isInteger(NN.transform.width) || NN.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== NN.transform.height && (!Number.isInteger(NN.transform.height) || NN.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== NN.transform.fit && !["fill", "contain", "cover"].includes(NN.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== NN.transform.width && void 0 !== NN.transform.height && void 0 === NN.transform.fit && !["fill", "contain", "cover"].includes(NN.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== NN.transform.fit && ["fill", "contain", "cover"].includes(NN.sizeChangeBehavior) && NN.transform.fit !== NN.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== NN.transform.rotate && ![0, 90, 180, 270].includes(NN.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== NN.transform.flip && "boolean" !== typeof NN.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== NN.transform.crop && (0, VN.n)(NN.transform.crop, "config.transform."), void 0 !== NN.transform.process && "function" !== typeof NN.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== NN.transform.frameRate && (!Number.isFinite(NN.transform.frameRate) || NN.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== NN.transform.force && "boolean" !== typeof NN.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== NN.onEncodedPacket && "function" !== typeof NN.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== NN.onEncoderConfig && "function" !== typeof NN.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== NN.onEncodedSample && "function" !== typeof NN.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        KN(NN.codec, NN)
      },
      KN = (NN, nN) => {
        if (!nN || "object" !== typeof nN) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== nN.alpha && !["discard", "keep"].includes(nN.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const eN = nN.bitrateMode;
        if (void 0 !== eN && !["constant", "variable"].includes(eN)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== nN.latencyMode && !["quality", "realtime"].includes(nN.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== nN.fullCodecString && "string" !== typeof nN.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== nN.fullCodecString && (0, tN.P)(nN.fullCodecString) !== NN) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${NN}).`);
        if (void 0 !== nN.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(nN.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== nN.scalabilityMode && "string" !== typeof nN.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== nN.contentHint && "string" !== typeof nN.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      HN = NN => {
        const nN = NN.bitrateMode,
          eN = NN.quality._toVideoRateControl(NN.codec, NN.width, NN.height, nN),
          VN = (nN, eN, ON) => ({
            codec: NN.fullCodecString ?? (0, tN.y)(NN.codec, NN.width, NN.height, ON, "keep" === NN.alpha),
            width: NN.width,
            height: NN.height,
            displayWidth: NN.squarePixelWidth,
            displayHeight: NN.squarePixelHeight,
            bitrate: nN,
            bitrateMode: eN,
            alpha: NN.alpha ?? "discard",
            framerate: NN.framerate,
            latencyMode: NN.latencyMode,
            hardwareAcceleration: NN.hardwareAcceleration,
            scalabilityMode: NN.scalabilityMode,
            contentHint: NN.contentHint,
            ...(0, tN.L)(NN.codec)
          }),
          uN = [];
        return null !== eN.quantizer && uN.push({
          config: VN(void 0, "quantizer", eN.bitrate),
          quantizer: eN.quantizer
        }), "quantizer" !== eN.bitrateMode && uN.push({
          config: VN(eN.bitrate, eN.bitrateMode, eN.bitrate),
          quantizer: null
        }), (0, ON.G)(uN.length > 0), uN
      },
      FN = NN => {
        if (!NN || "object" !== typeof NN) throw new TypeError("Encoding config must be an object.");
        if (!tN.c.includes(NN.codec)) throw new TypeError(`Invalid audio codec '${NN.codec}'. Must be one of: ${tN.c.join(", ")}.`);
        const nN = NN.bitrate;
        if (void 0 === NN.quality && void 0 === nN && !tN.o.includes(NN.codec) && "flac" !== NN.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== NN.quality && void 0 !== nN) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== NN.quality && !(NN.quality instanceof dN)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== nN && !(nN instanceof dN) && (!Number.isInteger(nN) || nN <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== NN.transform) {
          if ("object" !== typeof NN.transform || !NN.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== NN.transform.numberOfChannels && (!Number.isInteger(NN.transform.numberOfChannels) || NN.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== NN.transform.sampleRate && (!Number.isInteger(NN.transform.sampleRate) || NN.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== NN.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(NN.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== NN.transform.process && "function" !== typeof NN.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== NN.onEncodedPacket && "function" !== typeof NN.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== NN.onEncoderConfig && "function" !== typeof NN.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== NN.onEncodedSample && "function" !== typeof NN.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        fN(NN.codec, NN)
      },
      fN = (NN, nN) => {
        if (!nN || "object" !== typeof nN) throw new TypeError("Encoding options must be an object.");
        const eN = nN.bitrateMode;
        if (void 0 !== eN && !["constant", "variable"].includes(eN)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== nN.fullCodecString && "string" !== typeof nN.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== nN.fullCodecString && (0, tN.P)(nN.fullCodecString) !== NN) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${NN}).`)
      },
      rN = NN => {
        const nN = NN.bitrateMode;
        return {
          codec: NN.fullCodecString ?? (0, tN.x)(NN.codec, NN.numberOfChannels, NN.sampleRate),
          numberOfChannels: NN.numberOfChannels,
          sampleRate: NN.sampleRate,
          bitrate: NN.quality?._toAudioBitrate(NN.codec),
          bitrateMode: NN.quality?._bitrateMode ?? nN,
          ...(0, tN.I)(NN.codec)
        }
      };
    class dN {
      constructor(NN) {
        if ("number" !== typeof NN && "string" !== typeof NN || (NN = {
            quality: NN
          }), !NN || "object" !== typeof NN) throw new TypeError("options must be an object.");
        if (void 0 !== NN.bitrateMode && !["constant", "variable"].includes(NN.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in NN) {
          if ("string" === typeof NN.quality ? !(NN.quality in LN) : "number" !== typeof NN.quality || Number.isNaN(NN.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== NN.preferBitrate && "boolean" !== typeof NN.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in NN || "quantizer" in NN) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof NN.quality ? LN[NN.quality] : NN.quality, this._preferBitrate = NN.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== NN.bitrate && (!Number.isInteger(NN.bitrate) || NN.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== NN.quantizer && (!Number.isInteger(NN.quantizer) || NN.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === NN.bitrate && void 0 === NN.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in NN) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = NN.bitrate, this._quantizer = NN.quantizer
        }
        this._bitrateMode = NN.bitrateMode
      }
      _toVideoRateControl(NN, nN, eN, tN) {
        const VN = BN[NN];
        let uN, KN = null,
          HN = this._bitrateMode ?? tN ?? "variable";
        if (void 0 !== this._quantizer) {
          if (VN)
            if (this._quantizer < VN.min || this._quantizer > VN.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${NN}'; must be between ${VN.min} and ${VN.max}.`)
            } else KN = this._quantizer, void 0 === this._bitrate && (HN = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${NN}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && VN && !this._preferBitrate && ((0, ON.G)(void 0 !== this._quality), KN = (0, ON.T)(Math.round((0, ON.ac)(VN.worst, VN.best, this._quality)), VN.min, VN.max));
        if (void 0 !== this._bitrate) uN = this._bitrate;
        else {
          let tN = this._quality;
          void 0 === tN && ((0, ON.G)(null !== KN && VN), tN = (0, ON.T)((KN - VN.worst) / (VN.best - VN.worst), 0, 1)), uN = TN(NN, nN, eN, jN(tN))
        }
        return {
          quantizer: KN,
          bitrate: uN,
          bitrateMode: HN
        }
      }
      _toVideoBitrate(NN, nN, eN) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, ON.G)(void 0 !== this._quality), TN(NN, nN, eN, jN(this._quality)))
      }
      _toAudioBitrate(NN) {
        if (tN.o.includes(NN) || "flac" === NN) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const nN = jN(this._quality),
          eN = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [NN];
        if (!eN) throw new Error(`Unhandled codec: ${NN}`);
        let ON = eN * nN;
        if ("aac" === NN) {
          ON = [96e3, 128e3, 16e4, 192e3].reduce(((NN, nN) => Math.abs(nN - ON) < Math.abs(NN - ON) ? nN : NN))
        } else if ("opus" === NN || "vorbis" === NN) ON = Math.max(6e3, ON);
        else if ("mp3" === NN) {
          ON = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((NN, nN) => Math.abs(nN - ON) < Math.abs(NN - ON) ? nN : NN))
        }
        return 1e3 * Math.round(ON / 1e3)
      }
    }
    const LN = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      BN = {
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
      jN = NN => .3 * Math.exp(2.5538 * NN),
      TN = (NN, nN, eN, tN) => {
        const ON = nN * eN,
          VN = 3e6,
          uN = VN * Math.pow(ON / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [NN] * tN;
        return 1e3 * Math.ceil(uN / 1e3)
      },
      hN = (NN, nN) => "avc" === NN ? {
        avc: {
          quantizer: nN
        }
      } : "hevc" === NN ? {
        hevc: {
          quantizer: nN
        }
      } : "vp9" === NN ? {
        vp9: {
          quantizer: nN
        }
      } : "av1" === NN ? {
        av1: {
          quantizer: nN
        }
      } : void(0, ON.G)(!1),
      RN = (NN, nN) => void 0 !== NN ? NN : void 0 !== nN ? nN instanceof dN ? nN : new dN({
        bitrate: nN
      }) : void 0
  },
  44385: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    var tN, ON = eN(44351);
    ! function(NN) {
      NN[NN.Silent = 0] = "Silent", NN[NN.Errors = 1] = "Errors", NN[NN.Warnings = 2] = "Warnings", NN[NN.Info = 3] = "Info"
    }(tN || (tN = {}));
    class VN {
      constructor() {}
      static get level() {
        return VN._level
      }
      static set level(NN) {
        if (NN !== tN.Silent && NN !== tN.Errors && NN !== tN.Warnings && NN !== tN.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        VN._level = NN
      }
      static get _emitter() {
        return VN._emitterInstance ??= new ON.h
      }
      static on(NN, nN, eN) {
        return VN._emitter.on(NN, nN, eN)
      }
      static _error() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        VN._emitter._emit("error", nN), VN._level >= tN.Errors && console.error(...nN)
      }
      static _warn() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        VN._emitter._emit("warn", nN), VN._level >= tN.Warnings && console.warn(...nN)
      }
      static _info() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        VN._emitter._emit("info", nN), VN._level >= tN.Info && console.info(...nN)
      }
    }
    VN._level = tN.Info, VN._emitterInstance = null
  },
  44435: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      h: () => fN,
      l: () => HN,
      p: () => rN,
      t: () => uN
    });
    eN(44366);
    var tN = eN(44377);
    eN(44351), eN(44394);
    var ON = eN(44421);
    eN(44428), eN(44424);
    eN(44381), eN(44385), "function" === typeof SuppressedError && SuppressedError;
    class VN {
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
      async _flushAndClose(NN) {}
      close() {
        if (this._closingPromise) return;
        const NN = this._connectedTrack;
        if (!NN) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === NN.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== NN.output.state && "finalized" !== NN.output.state && NN.output._muxer.onTrackClose(NN)
        })()
      }
      async _flushOrWaitForOngoingClose(NN) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(NN), this._closed = !0
        })()
      }
    }
    class uN extends VN {
      constructor(NN) {
        if (super(), !tN.s.includes(NN)) throw new TypeError(`Invalid video codec '${NN}'. Must be one of: ${tN.s.join(", ")}.`);
        this._codec = NN
      }
    }
    const KN = (NN, nN) => {
      if (NN.metadata.hasOnlyKeyPackets && "key" !== nN.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class HN extends uN {
      constructor(NN) {
        super(NN)
      }
      add(NN, nN) {
        if (!(NN instanceof ON.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (NN.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== nN && (!nN || "object" !== typeof nN)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), KN(this._connectedTrack, NN), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, NN, nN)
      }
    }
    class FN extends VN {
      constructor(NN) {
        if (super(), !tN.c.includes(NN)) throw new TypeError(`Invalid audio codec '${NN}'. Must be one of: ${tN.c.join(", ")}.`);
        this._codec = NN
      }
    }
    class fN extends FN {
      constructor(NN) {
        super(NN)
      }
      add(NN, nN) {
        if (!(NN instanceof ON.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (NN.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== nN && (!nN || "object" !== typeof nN)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, NN, nN)
      }
    }
    class rN extends VN {
      constructor(NN) {
        if (super(), !tN.q.includes(NN)) throw new TypeError(`Invalid subtitle codec '${NN}'. Must be one of: ${tN.q.join(", ")}.`);
        this._codec = NN
      }
    }
  },
  44354: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      f: () => HN,
      j: () => ON,
      l: () => KN,
      n: () => uN,
      p: () => FN
    });
    var tN = eN(44351);
    class ON {
      constructor(NN, nN) {
        if (this.data = NN, this.mimeType = nN, !(NN instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof nN) throw new TypeError("mimeType must be a string.")
      }
    }
    class VN {
      constructor(NN, nN, eN, tN) {
        if (this.data = NN, this.mimeType = nN, this.name = eN, this.description = tN, !(NN instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== nN && "string" !== typeof nN) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== eN && "string" !== typeof eN) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== tN && "string" !== typeof tN) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const uN = NN => {
        if (!NN || "object" !== typeof NN) throw new TypeError("tags must be an object.");
        if (void 0 !== NN.title && "string" !== typeof NN.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== NN.description && "string" !== typeof NN.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== NN.artist && "string" !== typeof NN.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== NN.album && "string" !== typeof NN.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== NN.albumArtist && "string" !== typeof NN.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== NN.trackNumber && (!Number.isInteger(NN.trackNumber) || NN.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== NN.tracksTotal && (!Number.isInteger(NN.tracksTotal) || NN.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== NN.discNumber && (!Number.isInteger(NN.discNumber) || NN.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== NN.discsTotal && (!Number.isInteger(NN.discsTotal) || NN.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== NN.genre && "string" !== typeof NN.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== NN.date && (!(NN.date instanceof Date) || Number.isNaN(NN.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== NN.beatsPerMinute && (!Number.isInteger(NN.beatsPerMinute) || NN.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== NN.lyrics && "string" !== typeof NN.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== NN.images) {
          if (!Array.isArray(NN.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const nN of NN.images) {
            if (!nN || "object" !== typeof nN) throw new TypeError("Each image in tags.images must be an object.");
            if (!(nN.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof nN.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(nN.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== NN.comment && "string" !== typeof NN.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== NN.raw) {
          if (!NN.raw || "object" !== typeof NN.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const nN of Object.values(NN.raw))
            if (null !== nN && "string" !== typeof nN && (!Array.isArray(nN) || !nN.every((NN => "string" === typeof NN))) && !(nN instanceof Uint8Array) && !(nN instanceof ON) && !(nN instanceof VN) && !(0, tN.Jb)(nN)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      KN = NN => void 0 === NN.title && void 0 === NN.description && void 0 === NN.artist && void 0 === NN.album && void 0 === NN.albumArtist && void 0 === NN.trackNumber && void 0 === NN.tracksTotal && void 0 === NN.discNumber && void 0 === NN.discsTotal && void 0 === NN.genre && void 0 === NN.beatsPerMinute && void 0 === NN.date && void 0 === NN.lyrics && (!NN.images || 0 === NN.images.length) && void 0 === NN.comment && (void 0 === NN.raw || 0 === Object.keys(NN.raw).length),
      HN = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      FN = NN => {
        if (!NN || "object" !== typeof NN) throw new TypeError("disposition must be an object.");
        if (void 0 !== NN.default && "boolean" !== typeof NN.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== NN.primary && "boolean" !== typeof NN.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== NN.forced && "boolean" !== typeof NN.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== NN.original && "boolean" !== typeof NN.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== NN.commentary && "boolean" !== typeof NN.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== NN.hearingImpaired && "boolean" !== typeof NN.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== NN.visuallyImpaired && "boolean" !== typeof NN.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  44351: (NN, nN, eN) => {
    function tN(NN) {
      if (!NN) throw new Error("Assertion failed.")
    }
    eN.d(nN, {
      $b: () => TN,
      $c: () => GN,
      Ab: () => fn,
      Bb: () => tn,
      Cb: () => sN,
      D: () => UN,
      Dc: () => rN,
      Fb: () => RN,
      Fc: () => qN,
      G: () => tN,
      Hc: () => zN,
      Ib: () => wn,
      J: () => IN,
      Jb: () => an,
      Kc: () => LN,
      L: () => Yn,
      Lb: () => Tn,
      Nc: () => Sn,
      O: () => pN,
      Pb: () => hN,
      Pc: () => xN,
      Q: () => HN,
      Sc: () => aN,
      T: () => PN,
      Tb: () => Hn,
      Tc: () => lN,
      U: () => kn,
      Vb: () => Zn,
      Xc: () => sn,
      Y: () => hn,
      Yb: () => Rn,
      Z: () => CN,
      Zc: () => bN,
      ab: () => jN,
      ac: () => EN,
      bd: () => Qn,
      cc: () => Ln,
      cd: () => iN,
      db: () => Vn,
      dc: () => mN,
      e: () => DN,
      ed: () => JN,
      f: () => cN,
      fb: () => FN,
      fc: () => BN,
      g: () => un,
      gb: () => kN,
      h: () => xn,
      hc: () => uN,
      i: () => KN,
      ib: () => AN,
      id: () => gn,
      jd: () => cn,
      k: () => yN,
      kb: () => QN,
      kc: () => Jn,
      nd: () => Un,
      o: () => VN,
      ob: () => Nn,
      oc: () => nn,
      od: () => gN,
      p: () => On,
      qb: () => Xn,
      qc: () => SN,
      r: () => oN,
      tb: () => MN,
      u: () => ZN,
      uc: () => XN,
      w: () => WN,
      wb: () => dn,
      xb: () => Bn,
      y: () => Gn,
      yc: () => YN,
      z: () => bn,
      zc: () => vN
    });
    const ON = Math.PI / 180,
      VN = 180 / Math.PI,
      uN = NN => {
        const nN = (NN % 360 + 360) % 360;
        if (0 === nN || 90 === nN || 180 === nN || 270 === nN) return nN;
        throw new Error(`Invalid rotation ${NN}.`)
      },
      KN = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      HN = (NN, nN, eN) => {
        const [tN, ON, , VN, uN] = NN, KN = Math.abs(tN) * nN + Math.abs(VN) * eN, HN = Math.abs(ON) * nN + Math.abs(uN) * eN;
        return BN(BN(dN(-nN / 2, -eN / 2), NN), dN(KN / 2, HN / 2))
      },
      FN = NN => {
        const [nN, eN] = NN, tN = Math.atan2(eN, fN(NN) ? -nN : nN);
        return uN(zN(tN * VN, 90))
      },
      fN = NN => {
        const [nN, eN, , tN, ON] = NN;
        return nN * ON - eN * tN < 0
      },
      rN = NN => {
        const nN = NN * ON,
          eN = Math.round(Math.cos(nN)),
          tN = Math.round(Math.sin(nN));
        return [eN, tN, 0, -tN, eN, 0, 0, 0, 1]
      },
      dN = (NN, nN) => [1, 0, 0, 0, 1, 0, NN, nN, 1],
      LN = (NN, nN) => [NN, 0, 0, 0, nN, 0, 0, 0, 1],
      BN = (NN, nN) => {
        const eN = new Array(9);
        for (let tN = 0; tN < 3; tN++)
          for (let ON = 0; ON < 3; ON++) eN[3 * tN + ON] = NN[3 * tN] * nN[ON] + NN[3 * tN + 1] * nN[3 + ON] + NN[3 * tN + 2] * nN[6 + ON];
        return eN
      },
      jN = (NN, nN, eN, tN) => ({
        rotation: uN(NN + (nN ? -eN : eN)),
        flip: nN !== tN
      }),
      TN = NN => NN && NN[NN.length - 1],
      hN = NN => NN >= 0 && NN < 2 ** 32,
      RN = NN => NN >= -(2 ** 31) && NN < 2 ** 31,
      XN = NN => {
        let nN = 0;
        for (; 0 === NN.readBits(1) && nN < 32;) nN++;
        if (nN >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << nN) - 1 + NN.readBits(nN)
      },
      YN = NN => {
        const nN = XN(NN);
        return 0 === (1 & nN) ? -(nN >> 1) : nN + 1 >> 1
      },
      gN = (NN, nN, eN, tN) => {
        for (let ON = nN; ON < eN; ON++) {
          const nN = Math.floor(ON / 8);
          let VN = NN[nN];
          const uN = 7 - (7 & ON);
          VN &= ~(1 << uN), VN |= (tN & 1 << eN - ON - 1) >> eN - ON - 1 << uN, NN[nN] = VN
        }
      },
      JN = NN => NN.constructor === Uint8Array ? NN : ArrayBuffer.isView(NN) ? new Uint8Array(NN.buffer, NN.byteOffset, NN.byteLength) : new Uint8Array(NN),
      iN = NN => NN.constructor === DataView ? NN : ArrayBuffer.isView(NN) ? new DataView(NN.buffer, NN.byteOffset, NN.byteLength) : new DataView(NN),
      wN = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const nN = new Uint8Array(3 * NN.length);
          let eN = 0;
          for (let tN = 0; tN < NN.length; tN++) {
            let ON = NN.charCodeAt(tN);
            if (ON < 128) nN[eN++] = ON;
            else if (ON < 2048) nN[eN++] = 192 | ON >> 6, nN[eN++] = 128 | 63 & ON;
            else if (ON < 55296 || ON > 57343) nN[eN++] = 224 | ON >> 12, nN[eN++] = 128 | ON >> 6 & 63, nN[eN++] = 128 | 63 & ON;
            else {
              const VN = tN + 1 < NN.length ? NN.charCodeAt(tN + 1) : 0;
              ON < 56320 && VN >= 56320 && VN <= 57343 ? (ON = 65536 + (ON - 55296 << 10) + (VN - 56320), tN++, nN[eN++] = 240 | ON >> 18, nN[eN++] = 128 | ON >> 12 & 63, nN[eN++] = 128 | ON >> 6 & 63, nN[eN++] = 128 | 63 & ON) : (nN[eN++] = 239, nN[eN++] = 191, nN[eN++] = 189)
            }
          }
          return nN.slice(0, eN)
        }
      },
      ZN = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const nN = NN.trim().toLowerCase();
          if ("utf-8" === nN || "utf8" === nN || "unicode-1-1-utf-8" === nN) this.encoding = "utf-8";
          else if ("utf-16le" === nN || "utf-16" === nN) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== nN) throw new RangeError(`The encoding label provided ('${NN}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(NN) {
          const nN = NN ? JN(NN) : new Uint8Array(0),
            eN = [];
          if ("utf-8" === this.encoding) {
            let NN = nN.length >= 3 && 239 === nN[0] && 187 === nN[1] && 191 === nN[2] ? 3 : 0;
            for (; NN < nN.length;) {
              const tN = nN[NN];
              if (tN < 128) {
                eN.push(tN), NN++;
                continue
              }
              let ON, VN;
              if (tN >= 194 && tN < 224) ON = 1, VN = 31 & tN;
              else if (tN >= 224 && tN < 240) ON = 2, VN = 15 & tN;
              else {
                if (!(tN >= 240 && tN < 245)) {
                  eN.push(65533), NN++;
                  continue
                }
                ON = 3, VN = 7 & tN
              }
              let uN = 224 === tN ? 160 : 240 === tN ? 144 : 128,
                KN = 237 === tN ? 159 : 244 === tN ? 143 : 191,
                HN = 1;
              for (; HN <= ON; HN++) {
                const eN = NN + HN < nN.length ? nN[NN + HN] : 0;
                if (eN < uN || eN > KN) break;
                VN = VN << 6 | 63 & eN, uN = 128, KN = 191
              }
              NN += HN, HN <= ON ? eN.push(65533) : VN >= 65536 ? (VN -= 65536, eN.push(55296 | VN >> 10, 56320 | 1023 & VN)) : eN.push(VN)
            }
          } else {
            const NN = "utf-16le" === this.encoding,
              tN = NN ? 255 : 254,
              ON = NN ? 254 : 255;
            let VN = nN.length >= 2 && nN[0] === tN && nN[1] === ON ? 2 : 0;
            for (; VN + 1 < nN.length;) {
              const tN = NN ? nN[VN] | nN[VN + 1] << 8 : nN[VN] << 8 | nN[VN + 1];
              if (VN += 2, tN >= 55296 && tN <= 56319) {
                const ON = VN + 1 < nN.length ? NN ? nN[VN] | nN[VN + 1] << 8 : nN[VN] << 8 | nN[VN + 1] : -1;
                ON >= 56320 && ON <= 57343 ? (eN.push(tN, ON), VN += 2) : eN.push(65533)
              } else tN >= 56320 && tN <= 57343 ? eN.push(65533) : eN.push(tN)
            }
            VN < nN.length && eN.push(65533)
          }
          let tN = "";
          for (let ON = 0; ON < eN.length; ON += 8192) tN += String.fromCharCode(...eN.slice(ON, ON + 8192));
          return tN
        }
      },
      bN = new ZN,
      GN = new wN,
      sN = NN => {
        for (let nN = 0; nN < NN.length; nN++) {
          if (NN.charCodeAt(nN) > 255) return !1
        }
        return !0
      },
      cN = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      oN = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      yN = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      CN = NN => !NN || null == NN.primaries && null == NN.transfer && null == NN.matrix && null == NN.fullRange,
      MN = NN => NN instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && NN instanceof SharedArrayBuffer || ArrayBuffer.isView(NN);
    class DN {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let NN;
        const nN = new Promise((nN => {
            let eN = !1;
            NN = () => {
              eN || (nN(), this.pending--, eN = !0)
            }
          })),
          eN = this.currentPromise;
        return this.currentPromise = nN, this.pending++, await eN, NN
      }
    }
    const pN = NN => [...NN].map((NN => NN.toString(16).padStart(2, "0"))).join(""),
      vN = NN => (NN = (NN = (NN = (NN = (NN = NN >> 1 & 1431655765 | (1431655765 & NN) << 1) >> 2 & 858993459 | (858993459 & NN) << 2) >> 4 & 252645135 | (252645135 & NN) << 4) >> 8 & 16711935 | (16711935 & NN) << 8) >> 16 & 65535 | (65535 & NN) << 16) >>> 0,
      IN = (NN, nN, eN) => {
        let tN = 0,
          ON = NN.length - 1,
          VN = -1;
        for (; tN <= ON;) {
          const uN = tN + (ON - tN + 1) / 2 | 0;
          eN(NN[uN]) <= nN ? (VN = uN, tN = uN + 1) : ON = uN - 1
        }
        return VN
      },
      SN = () => {
        let NN, nN;
        return {
          promise: new Promise(((eN, tN) => {
            NN = eN, nN = tN
          })),
          resolve: NN,
          reject: nN
        }
      },
      kN = (NN, nN) => {
        for (let eN = NN.length - 1; eN >= 0; eN--)
          if (nN(NN[eN])) return eN;
        return -1
      },
      UN = NN => {
        throw new Error(`Unexpected value: ${NN}`)
      },
      QN = (NN, nN, eN) => {
        const tN = NN.getUint8(nN),
          ON = NN.getUint8(nN + 1),
          VN = NN.getUint8(nN + 2);
        return eN ? tN | ON << 8 | VN << 16 : tN << 16 | ON << 8 | VN
      },
      lN = (NN, nN, eN, tN) => {
        eN >>>= 0, eN &= 16777215, tN ? (NN.setUint8(nN, 255 & eN), NN.setUint8(nN + 1, eN >>> 8 & 255), NN.setUint8(nN + 2, eN >>> 16 & 255)) : (NN.setUint8(nN, eN >>> 16 & 255), NN.setUint8(nN + 1, eN >>> 8 & 255), NN.setUint8(nN + 2, 255 & eN))
      },
      xN = (NN, nN, eN, tN) => {
        (eN = PN(eN, -8388608, 8388607)) < 0 && (eN = eN + 16777216 & 16777215), lN(NN, nN, eN, tN)
      },
      aN = (NN, nN, eN, tN) => {
        tN ? (NN.setUint32(nN + 0, eN, !0), NN.setInt32(nN + 4, Math.floor(eN / 2 ** 32), !0)) : (NN.setInt32(nN + 0, Math.floor(eN / 2 ** 32), !0), NN.setUint32(nN + 4, eN, !0))
      },
      PN = (NN, nN, eN) => Math.max(nN, Math.min(eN, NN)),
      EN = (NN, nN, eN) => NN + (nN - NN) * eN,
      mN = (NN, nN) => NN - Math.floor(NN / nN) * nN,
      WN = "und",
      zN = (NN, nN) => Math.round(NN / nN) * nN,
      qN = (NN, nN) => Math.round(NN * nN) / nN,
      AN = (NN, nN) => Math.floor(NN * nN) / nN,
      Nn = NN => {
        let nN = 0;
        for (; NN;) nN++, NN >>= 1;
        return nN
      },
      nn = NN => {
        let nN = 0;
        for (; 0 !== NN;) NN &= NN - 1, nN++;
        return nN
      },
      en = /^[a-z]{3}$/,
      tn = NN => en.test(NN),
      On = 1e6 * (1 + Number.EPSILON),
      Vn = (NN, nN) => {
        const eN = NN < 0 ? -1 : 1;
        let tN = 0,
          ON = 1,
          VN = 1,
          uN = 0,
          KN = NN = Math.abs(NN);
        for (;;) {
          const NN = Math.floor(KN),
            HN = NN * VN + tN,
            FN = NN * uN + ON;
          if (FN > nN) return {
            num: eN * VN,
            den: uN
          };
          if (tN = VN, ON = uN, VN = HN, uN = FN, KN = 1 / (KN - NN), !isFinite(KN)) break
        }
        return {
          num: eN * VN,
          den: uN
        }
      };
    class un {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(NN) {
        return this.currentPromise = this.currentPromise.then(NN)
      }
    }
    let Kn = null;
    const Hn = () => null !== Kn ? Kn : Kn = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let Fn = null;
    const fn = () => null !== Fn ? Fn : Fn = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let rn = null;
    const dn = () => null !== rn ? rn : rn = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const Ln = NN => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${NN} is not available in this environment.` : `${NN} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      Bn = NN => NN instanceof DOMException && "QuotaExceededError" === NN.name && /reclaimed/i.test(NN.message),
      jn = (async () => {})().constructor,
      Tn = NN => NN instanceof jn || NN instanceof Promise || "function" === typeof NN?.then,
      hn = (NN, nN) => -1 !== NN ? NN : nN,
      Rn = function*(NN) {
        for (const nN in NN) {
          const eN = NN[nN];
          void 0 !== eN && (yield {
            key: nN,
            value: eN
          })
        }
      },
      Xn = NN => {
        switch (NN.toLowerCase()) {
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
      Yn = NN => {
        let nN = "";
        for (let eN = 0; eN < NN.length; eN++) nN += String.fromCharCode(NN[eN]);
        return btoa(nN)
      },
      gn = (NN, nN) => {
        if (NN.length !== nN.length) return !1;
        for (let eN = 0; eN < NN.length; eN++)
          if (NN[eN] !== nN[eN]) return !1;
        return !0
      },
      Jn = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      wn = NN => "number" === typeof NN && !Number.isNaN(NN),
      Zn = (NN, nN) => {
        if (nN.includes("://")) return nN;
        if (NN.includes("://")) {
          const nN = NN.indexOf("?"); - 1 !== nN && (NN = NN.slice(0, nN))
        }
        let eN;
        if (nN.startsWith("/")) {
          const tN = NN.indexOf("://");
          if (-1 === tN) eN = nN;
          else {
            const ON = NN.indexOf("/", tN + 3);
            eN = -1 === ON ? NN + nN : NN.slice(0, ON) + nN
          }
        } else {
          const tN = NN.lastIndexOf("/");
          eN = -1 === tN ? nN : NN.slice(0, tN + 1) + nN
        }
        let tN = "";
        const ON = eN.indexOf("://");
        if (-1 !== ON) {
          const NN = eN.indexOf("/", ON + 3); - 1 !== NN && (tN = eN.slice(0, NN), eN = eN.slice(NN))
        }
        const VN = eN.split("/"),
          uN = [];
        for (const KN of VN) ".." === KN ? uN.pop() : "." !== KN && uN.push(KN);
        return tN + uN.join("/")
      },
      bn = (NN, nN) => {
        let eN = -1,
          tN = 1 / 0;
        for (let ON = 0; ON < NN.length; ON++) {
          const VN = nN(NN[ON]);
          VN < tN && (tN = VN, eN = ON)
        }
        return eN
      },
      Gn = (NN, nN) => {
        let eN = -1,
          tN = -1 / 0;
        for (let ON = 0; ON < NN.length; ON++) {
          const VN = nN(NN[ON]);
          VN > tN && (tN = VN, eN = ON)
        }
        return eN
      },
      sn = NN => {
        tN(Number.isInteger(NN.num)), tN(Number.isInteger(NN.den)), tN(0 !== NN.den);
        let nN = Math.abs(NN.num),
          eN = Math.abs(NN.den);
        for (; 0 !== eN;) {
          const NN = nN % eN;
          nN = eN, eN = NN
        }
        const ON = nN || 1;
        return {
          num: NN.num / ON,
          den: NN.den / ON
        }
      },
      cn = (NN, nN) => {
        if ("object" !== typeof NN || !NN) throw new TypeError(`${nN} must be an object.`);
        if (!Number.isInteger(NN.left) || NN.left < 0) throw new TypeError(`${nN}.left must be a non-negative integer.`);
        if (!Number.isInteger(NN.top) || NN.top < 0) throw new TypeError(`${nN}.top must be a non-negative integer.`);
        if (!Number.isInteger(NN.width) || NN.width < 0) throw new TypeError(`${nN}.width must be a non-negative integer.`);
        if (!Number.isInteger(NN.height) || NN.height < 0) throw new TypeError(`${nN}.height must be a non-negative integer.`)
      };
    let yn, Cn = 1;
    const Mn = new Map,
      Dn = new Map,
      pn = () => "undefined" === typeof window,
      vn = () => {
        const NN = new Map,
          nN = new Map;
        self.onmessage = eN => {
          const tN = eN.data;
          switch (tN.type) {
            case "set-timeout": {
              const nN = setTimeout((() => {
                NN.delete(tN.timerId), self.postMessage({
                  type: "fire",
                  timerId: tN.timerId
                })
              }), tN.delay);
              NN.set(tN.timerId, nN)
            }
            break;
            case "set-interval": {
              const NN = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: tN.timerId
                })
              }), tN.delay);
              nN.set(tN.timerId, NN)
            }
            break;
            case "clear-timeout": {
              const nN = NN.get(tN.timerId);
              void 0 !== nN && (clearTimeout(nN), NN.delete(tN.timerId))
            }
            break;
            case "clear-interval": {
              const NN = nN.get(tN.timerId);
              void 0 !== NN && (clearInterval(NN), nN.delete(tN.timerId))
            }
          }
        }
      },
      In = () => {
        if (yn) return yn;
        const NN = `(${vn.toString()})();`,
          nN = URL.createObjectURL(new Blob([NN], {
            type: "text/javascript"
          }));
        return yn = new Worker(nN), URL.revokeObjectURL(nN), yn.onmessage = NN => {
          const nN = NN.data,
            eN = Mn.get(nN.timerId);
          if (eN) return Mn.delete(nN.timerId), void eN();
          const tN = Dn.get(nN.timerId);
          tN && tN()
        }, yn
      },
      Sn = (NN, nN) => {
        if (pn()) return {
          id: setInterval(NN, nN)
        };
        const eN = Cn++;
        return Dn.set(eN, (() => {
          NN()
        })), In().postMessage({
          type: "set-interval",
          timerId: eN,
          delay: nN
        }), {
          id: eN
        }
      },
      kn = NN => {
        pn() ? clearInterval(NN.id) : (tN("number" === typeof NN.id), Dn.delete(NN.id), In().postMessage({
          type: "clear-interval",
          timerId: NN.id
        }))
      },
      Un = NN => new Promise((nN => setTimeout(nN, NN))),
      Qn = NN => Array.isArray(NN) ? NN : [NN];
    class xn {
      constructor() {
        this._listeners = new Map
      }
      on(NN, nN, eN) {
        this._listeners.has(NN) || this._listeners.set(NN, new Set);
        const tN = {
          Xr: nN,
          once: eN?.once ?? !1
        };
        return this._listeners.get(NN).add(tN), () => {
          this._listeners.get(NN)?.delete(tN)
        }
      }
      _emit() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        const [tN, ON] = nN, VN = this._listeners.get(tN);
        if (VN)
          for (const KN of VN) {
            try {
              KN.Xr(ON)
            } catch (uN) {
              console.error(uN)
            }
            KN.once && VN.delete(KN)
          }
      }
    }
    const an = NN => null !== NN && "object" === typeof NN && Object.getPrototypeOf(NN) === Object.prototype && Object.values(NN).every((NN => "string" === typeof NN))
  },
  44363: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => Se,
      g: () => ke,
      h: () => Ie,
      j: () => pe,
      l: () => Qe
    });
    var tN = eN(44366),
      ON = eN(44377);
    var VN;
    ! function(NN) {
      NN[NN.FrameCount = 1] = "FrameCount", NN[NN.FileSize = 2] = "FileSize", NN[NN.Toc = 4] = "Toc"
    }(VN || (VN = {}));
    var uN = eN(44385),
      KN = eN(44351);
    class HN {
      constructor(NN, nN, eN, tN, ON) {
        this.bytes = NN, this.view = nN, this.offset = eN, this.start = tN, this.end = ON, this.bufferPos = tN - eN
      }
      static tempFromBytes(NN) {
        return new HN(NN, (0, KN.cd)(NN), 0, 0, NN.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(NN) {
        this.bufferPos = NN - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(NN) {
        this.bufferPos += NN
      }
      slice(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - NN;
        if (NN < this.start || NN + nN > this.end) throw new RangeError("Slicing outside of original slice.");
        return new HN(this.bytes, this.view, this.offset, NN, NN + nN)
      }
    }
    const FN = (NN, nN) => {
        if (NN.filePos < NN.start || NN.filePos + nN > NN.end) throw new RangeError(`Tried reading [${NN.filePos}, ${NN.filePos+nN}), but slice is [${NN.start}, ${NN.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      fN = (NN, nN) => {
        FN(NN, nN);
        const eN = NN.bytes.subarray(NN.bufferPos, NN.bufferPos + nN);
        return NN.bufferPos += nN, eN
      };
    var rN, dN;
    ! function(NN) {
      NN[NN.Unsynchronisation = 128] = "Unsynchronisation", NN[NN.ExtendedHeader = 64] = "ExtendedHeader", NN[NN.ExperimentalIndicator = 32] = "ExperimentalIndicator", NN[NN.Footer = 16] = "Footer"
    }(rN || (rN = {})),
    function(NN) {
      NN[NN.ISO_8859_1 = 0] = "ISO_8859_1", NN[NN.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", NN[NN.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", NN[NN.UTF_8 = 3] = "UTF_8"
    }(dN || (dN = {}));
    var LN = eN(44354);
    class BN {
      constructor(NN) {
        this.mutex = new KN.e, this.trackTimestampInfo = new WeakMap, this.output = NN
      }
      onTrackClose(NN) {}
      validateTimestamp(NN, nN, eN) {
        let tN = this.trackTimestampInfo.get(NN);
        if (tN) {
          if (eN && (tN.maxTimestampBeforeLastKeyPacket = tN.maxTimestamp), null !== tN.maxTimestampBeforeLastKeyPacket && nN < tN.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${nN}s, but largest timestamp is ${tN.maxTimestampBeforeLastKeyPacket}s.`);
          tN.maxTimestamp = Math.max(tN.maxTimestamp, nN)
        } else {
          if (!eN) throw new Error("First packet must be a key packet.");
          tN = {
            maxTimestamp: nN,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(NN, tN)
        }
      }
    }
    var jN = eN(44381),
      TN = eN(44372);
    var hN = eN(44394),
      RN = eN(44387);
    class XN {
      constructor(NN) {
        this.writer = NN, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(NN) {
        this.helperView.setUint32(0, NN, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(NN) {
        this.helperView.setUint32(0, Math.floor(NN / 2 ** 32), !1), this.helperView.setUint32(4, NN, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(NN) {
        for (let nN = 0; nN < NN.length; nN++) this.helperView.setUint8(nN % 8, NN.charCodeAt(nN)), nN % 8 === 7 && this.writer.write(this.helper);
        NN.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, NN.length % 8))
      }
      writeBox(NN) {
        if (this.offsets.set(NN, this.writer.getPos()), NN.contents && !NN.children) this.writeBoxHeader(NN, NN.size ?? NN.contents.byteLength + 8), this.writer.write(NN.contents);
        else {
          const nN = this.writer.getPos();
          if (this.writeBoxHeader(NN, 0), NN.contents && this.writer.write(NN.contents), NN.children)
            for (const ON of NN.children) ON && this.writeBox(ON);
          const eN = this.writer.getPos(),
            tN = NN.size ?? eN - nN;
          this.writer.seek(nN), this.writeBoxHeader(NN, tN), this.writer.seek(eN)
        }
      }
      writeBoxHeader(NN, nN) {
        this.writeU32(NN.largeSize ? 1 : nN), this.writeAscii(NN.type), NN.largeSize && this.writeU64(nN)
      }
      measureBoxHeader(NN) {
        return 8 + (NN.largeSize ? 8 : 0)
      }
      patchBox(NN) {
        const nN = this.offsets.get(NN);
        (0, KN.G)(void 0 !== nN);
        const eN = this.writer.getPos();
        this.writer.seek(nN), this.writeBox(NN), this.writer.seek(eN)
      }
      measureBox(NN) {
        if (NN.contents && !NN.children) {
          return this.measureBoxHeader(NN) + NN.contents.byteLength
        } {
          let nN = this.measureBoxHeader(NN);
          if (NN.contents && (nN += NN.contents.byteLength), NN.children)
            for (const eN of NN.children) eN && (nN += this.measureBox(eN));
          return nN
        }
      }
    }
    const YN = new Uint8Array(8),
      gN = new DataView(YN.buffer),
      JN = NN => [(NN % 256 + 256) % 256],
      iN = NN => (gN.setUint16(0, NN, !1), [YN[0], YN[1]]),
      wN = NN => (gN.setInt16(0, NN, !1), [YN[0], YN[1]]),
      ZN = NN => (gN.setUint32(0, NN, !1), [YN[1], YN[2], YN[3]]),
      bN = NN => (gN.setUint32(0, NN, !1), [YN[0], YN[1], YN[2], YN[3]]),
      GN = NN => (gN.setInt32(0, NN, !1), [YN[0], YN[1], YN[2], YN[3]]),
      sN = NN => (gN.setUint32(0, Math.floor(NN / 2 ** 32), !1), gN.setUint32(4, NN, !1), [YN[0], YN[1], YN[2], YN[3], YN[4], YN[5], YN[6], YN[7]]),
      cN = NN => (gN.setInt32(0, Math.floor(NN / 2 ** 32), !1), gN.setUint32(4, NN, !1), [YN[0], YN[1], YN[2], YN[3], YN[4], YN[5], YN[6], YN[7]]),
      oN = NN => (gN.setInt16(0, 256 * NN, !1), [YN[0], YN[1]]),
      yN = NN => (gN.setInt32(0, 65536 * NN, !1), [YN[0], YN[1], YN[2], YN[3]]),
      CN = NN => (gN.setInt32(0, 2 ** 30 * NN, !1), [YN[0], YN[1], YN[2], YN[3]]),
      MN = (NN, nN) => {
        const eN = [];
        let tN = NN;
        do {
          let NN = 127 & tN;
          tN >>= 7, eN.length > 0 && (NN |= 128), eN.push(NN), void 0 !== nN && nN--
        } while (tN > 0 || nN);
        return eN.reverse()
      },
      DN = function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eN = Array(NN.length).fill(null).map(((nN, eN) => NN.charCodeAt(eN)));
        return nN && eN.push(0), eN
      },
      pN = NN => [yN(NN[0]), yN(NN[1]), CN(NN[2]), yN(NN[3]), yN(NN[4]), CN(NN[5]), yN(NN[6]), yN(NN[7]), CN(NN[8])],
      vN = (NN, nN, eN) => ({
        type: NN,
        contents: nN && new Uint8Array(nN.flat(10)),
        children: eN
      }),
      IN = (NN, nN, eN, tN, ON) => vN(NN, [JN(nN), ZN(eN), tN ?? []], ON),
      SN = () => vN("styp", [DN("iso5"), bN(0), DN("iso5"), DN("iso6"), DN("mp41"), DN("cmfc"), DN("dash")]),
      kN = (NN, nN) => {
        const eN = Math.max(0, NN.minWrittenTimestamp);
        let tN = Math.max(0, NN.maxWrittenEndTimestamp - eN);
        return Number.isFinite(tN) || (tN = 0), IN("sidx", 1, 0, [bN(1), bN(Le), sN(je(eN, Le)), sN(0), iN(0), iN(1), bN(2147483647 & nN), bN(je(tN, Le)), bN(0)])
      },
      UN = NN => ({
        type: "mdat",
        largeSize: NN
      }),
      QN = NN => vN("moov", void 0, [lN(NN.creationTime, NN.trackDatas), ...NN.trackDatas.map((nN => xN(nN, NN.creationTime))), NN.isFragmented ? Cn(NN.trackDatas) : null, mn(NN)]),
      lN = (NN, nN) => {
        const eN = Math.max(0, ...nN.map((NN => Math.max(0, je(Te(NN), Le) + je(NN.startTimestampOffset ?? 0, Le))))),
          tN = Math.max(0, ...nN.map((NN => NN.track.id))) + 1,
          ON = !(0, KN.Pb)(NN) || !(0, KN.Pb)(eN),
          VN = ON ? sN : bN;
        return IN("mvhd", +ON, 0, [VN(NN), VN(NN), bN(Le), VN(eN), yN(1), oN(1), Array(10).fill(0), pN(KN.i), Array(24).fill(0), bN(tN)])
      },
      xN = (NN, nN) => {
        const eN = Be(NN),
          tN = null !== NN.startTimestampOffset && 0 !== NN.startTimestampOffset;
        return vN("trak", void 0, [aN(NN, nN), tN ? PN(NN) : null, EN(NN, nN), void 0 !== eN.name ? vN("udta", void 0, [vN("name", [...KN.$c.encode(eN.name)])]) : null])
      },
      aN = (NN, nN) => {
        const eN = Math.max(0, je(Te(NN), Le) + je(NN.startTimestampOffset ?? 0, Le)),
          tN = !(0, KN.Pb)(nN) || !(0, KN.Pb)(eN),
          ON = tN ? sN : bN;
        let VN;
        if ("video" === NN.type && NN.track.metadata.transformationMatrix) VN = NN.track.metadata.transformationMatrix;
        else if ("video" === NN.type) {
          const {
            rotation: nN,
            flip: eN
          } = NN.track.metadata, tN = (0, KN.fc)((0, KN.Dc)(nN ?? 0), (0, KN.Kc)(eN ? -1 : 1, 1));
          VN = (0, KN.Q)(tN, NN.info.width, NN.info.height)
        } else VN = KN.i;
        let uN = 2;
        !1 !== NN.track.metadata.disposition?.default && (uN |= 1);
        const HN = "video" === NN.type ? 0 : "audio" === NN.type ? 1 : "subtitle" === NN.type ? 2 : (0, KN.D)(NN);
        return IN("tkhd", +tN, uN, [ON(nN), ON(nN), bN(NN.track.id), bN(0), ON(eN), Array(8).fill(0), iN(0), iN(HN), oN("audio" === NN.type ? 1 : 0), iN(0), pN(VN), yN("video" === NN.type ? NN.info.width : 0), yN("video" === NN.type ? NN.info.height : 0)])
      },
      PN = NN => {
        const nN = NN.startTimestampOffset;
        if ((0, KN.G)(null !== nN), nN > 0) {
          const eN = je(nN, Le),
            tN = je(Te(NN), Le),
            ON = !(0, KN.Pb)(eN) || !(0, KN.Pb)(tN),
            VN = ON ? sN : bN,
            uN = ON ? cN : GN;
          return vN("edts", void 0, [IN("elst", ON ? 1 : 0, 0, [bN(2), VN(eN), uN(-1), yN(1), VN(tN), uN(0), yN(1)])])
        } {
          const eN = je(-nN, NN.timescale),
            tN = Math.max(0, je(Te(NN), Le) + je(nN, Le)),
            ON = !(0, KN.Fb)(eN) || !(0, KN.Pb)(tN),
            VN = ON ? sN : bN,
            uN = ON ? cN : GN;
          return vN("edts", void 0, [IN("elst", ON ? 1 : 0, 0, [bN(1), VN(tN), uN(eN), yN(1)])])
        }
      },
      EN = (NN, nN) => vN("mdia", void 0, [mN(NN, nN), qN(!0, WN[NN.type], zN[NN.type]), AN(NN)]),
      mN = (NN, nN) => {
        const eN = je(Te(NN), NN.timescale),
          tN = !(0, KN.Pb)(nN) || !(0, KN.Pb)(eN),
          ON = tN ? sN : bN;
        return IN("mdhd", +tN, 0, [ON(nN), ON(nN), bN(NN.timescale), ON(eN), iN(Fe(NN.track.metadata.languageCode ?? KN.w)), iN(0)])
      },
      WN = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      zN = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      qN = function(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return IN("hdlr", 0, 0, [NN ? DN("mhlr") : bN(0), DN(nN), DN(tN), bN(0), bN(0), DN(eN, !0)])
      },
      AN = NN => vN("minf", void 0, [Nn[NN.type](), nn(), On(NN)]),
      Nn = {
        video: () => IN("vmhd", 0, 1, [iN(0), iN(0), iN(0), iN(0)]),
        audio: () => IN("smhd", 0, 0, [iN(0), iN(0)]),
        subtitle: () => IN("nmhd", 0, 0)
      },
      nn = () => vN("dinf", void 0, [en()]),
      en = () => IN("dref", 0, 0, [bN(1)], [tn()]),
      tn = () => IN("url ", 0, 1),
      On = NN => {
        const nN = NN.compositionTimeOffsetTable.length > 1 || NN.compositionTimeOffsetTable.some((NN => 0 !== NN.sampleCompositionTimeOffset));
        return vN("stbl", void 0, [Vn(NN), wn(NN), nN ? cn(NN) : null, nN ? yn(NN) : null, bn(NN), Gn(NN), sn(NN), Zn(NN)])
      },
      Vn = NN => {
        let nN;
        if ("video" === NN.type) nN = un(te(NN.track.source._codec, NN.info.decoderConfig.codec), NN);
        else if ("audio" === NN.type) {
          const eN = Ve(NN.track.source._codec, NN.info.decoderConfig.codec, NN.muxer.isQuickTime);
          (0, KN.G)(eN), nN = rn(eN, NN)
        } else "subtitle" === NN.type && (nN = Jn(Ke[NN.track.source._codec], NN));
        return (0, KN.G)(nN), IN("stsd", 0, 0, [bN(1)], [nN])
      },
      un = (NN, nN) => vN(NN, [Array(6).fill(0), iN(1), iN(0), iN(0), Array(12).fill(0), iN(nN.info.width), iN(nN.info.height), bN(4718592), bN(4718592), bN(0), iN(1), JN(RN.d.length), DN(RN.d), Array(31 - RN.d.length).fill(0), iN(nN.info.hasAlphaChannel ? 32 : 24), wN(65535)], [Oe[nN.track.source._codec]?.(nN) ?? null, Hn(nN), (0, KN.Z)(nN.info.decoderConfig.colorSpace) ? null : Fn(nN), Kn(nN)]),
      Kn = NN => 0 === NN.avgBitrate && 0 === NN.maxBitrate ? null : vN("btrt", [bN(0), bN(NN.maxBitrate), bN(NN.avgBitrate)]),
      Hn = NN => NN.info.pixelAspectRatio.num === NN.info.pixelAspectRatio.den ? null : vN("pasp", [bN(NN.info.pixelAspectRatio.num), bN(NN.info.pixelAspectRatio.den)]),
      Fn = NN => {
        const nN = NN.info.decoderConfig.colorSpace;
        return vN("colr", [DN(NN.muxer.isQuickTime ? "nclc" : "nclx"), iN(null != nN?.primaries ? KN.f[nN.primaries] : 2), iN(null != nN?.transfer ? KN.r[nN.transfer] : 2), iN(null != nN?.matrix ? KN.k[nN.matrix] : 2), NN.muxer.isQuickTime ? [] : JN((nN?.fullRange ? 1 : 0) << 7)])
      },
      fn = NN => {
        if (!NN.info.decoderConfig) return null;
        const nN = NN.info.decoderConfig,
          eN = nN.codec.split("."),
          tN = Number(eN[1]),
          ON = Number(eN[2]),
          VN = (Number(eN[3]) << 4) + ((eN[4] ? Number(eN[4]) : 1) << 1) + (eN[8] ? Number(eN[8]) : Number(nN.colorSpace?.fullRange ?? 0)),
          uN = eN[5] ? Number(eN[5]) : nN.colorSpace?.primaries ? KN.f[nN.colorSpace.primaries] : 1,
          HN = eN[6] ? Number(eN[6]) : nN.colorSpace?.transfer ? KN.r[nN.colorSpace.transfer] : 1,
          FN = eN[7] ? Number(eN[7]) : nN.colorSpace?.matrix ? KN.k[nN.colorSpace.matrix] : 1;
        return IN("vpcC", 1, 0, [JN(tN), JN(ON), JN(VN), JN(uN), JN(HN), JN(FN), iN(0)])
      },
      rn = (NN, nN) => {
        let eN, tN = 0,
          VN = 16;
        const uN = ON.o.includes(nN.track.source._codec);
        if (uN) {
          const NN = nN.track.source._codec,
            {
              sampleSize: eN
            } = (0, ON.R)(NN);
          VN = 8 * eN, VN > 16 && (tN = 1)
        }
        if (nN.muxer.isQuickTime && (tN = 1), 0 === tN) eN = [Array(6).fill(0), iN(1), iN(tN), iN(0), bN(0), iN(nN.info.numberOfChannels), iN(VN), iN(0), iN(0), iN(nN.info.sampleRate < 65536 ? nN.info.sampleRate : 0), iN(0)];
        else {
          const NN = uN ? 0 : -2;
          eN = [Array(6).fill(0), iN(1), iN(tN), iN(0), bN(0), iN(nN.info.numberOfChannels), iN(Math.min(VN, 16)), wN(NN), iN(0), iN(nN.info.sampleRate < 65536 ? nN.info.sampleRate : 0), iN(0), uN ? [bN(1), bN(VN / 8), bN(nN.info.numberOfChannels * VN / 8)] : [bN(0), bN(0), bN(0)], bN(2)]
        }
        return vN(NN, eN, [ue(nN.track.source._codec, nN.muxer.isQuickTime)?.(nN) ?? null, Kn(nN)])
      },
      dn = NN => {
        let nN;
        switch (NN.track.source._codec) {
          case "aac":
            nN = 64;
            break;
          case "mp3":
            nN = 107;
            break;
          case "vorbis":
            nN = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${NN.track.source._codec}`)
        }
        let eN = [...JN(nN), ...JN(21), ...ZN(0), ...bN(NN.maxBitrate), ...bN(NN.avgBitrate)];
        if (NN.info.decoderConfig.description) {
          const nN = (0, KN.ed)(NN.info.decoderConfig.description);
          eN = [...eN, ...JN(5), ...MN(nN.byteLength), ...nN]
        }
        return eN = [...iN(1), ...JN(0), ...JN(4), ...MN(eN.length), ...eN, ...JN(6), ...JN(1), ...JN(2)], eN = [...JN(3), ...MN(eN.length), ...eN], IN("esds", 0, 0, eN)
      },
      Ln = NN => vN("wave", void 0, [Bn(NN), jn(NN), vN("\0\0\0\0")]),
      Bn = NN => vN("frma", [DN(Ve(NN.track.source._codec, NN.info.decoderConfig.codec, NN.muxer.isQuickTime))]),
      jn = NN => {
        const {
          littleEndian: nN
        } = (0, ON.R)(NN.track.source._codec);
        return vN("enda", [iN(+nN)])
      },
      Tn = NN => {
        let nN = NN.info.numberOfChannels,
          eN = 3840,
          tN = NN.info.sampleRate,
          ON = 0,
          VN = 0,
          uN = new Uint8Array(0);
        const HN = NN.info.decoderConfig?.description;
        if (HN) {
          (0, KN.G)(HN.byteLength >= 18);
          const NN = (0, KN.ed)(HN),
            FN = (0, jN.mb)(NN);
          nN = FN.outputChannelCount, eN = FN.preSkip, tN = FN.inputSampleRate, ON = FN.outputGain, VN = FN.channelMappingFamily, FN.channelMappingTable && (uN = FN.channelMappingTable)
        }
        return vN("dOps", [JN(0), JN(nN), iN(eN), bN(tN), wN(ON), JN(VN), ...uN])
      },
      hn = NN => {
        const nN = NN.info.decoderConfig?.description;
        (0, KN.G)(nN);
        const eN = (0, KN.ed)(nN);
        return IN("dfLa", 0, 0, [...eN.subarray(4)])
      },
      Rn = NN => {
        const {
          littleEndian: nN,
          sampleSize: eN
        } = (0, ON.R)(NN.track.source._codec);
        return IN("pcmC", 0, 0, [JN(+nN), JN(8 * eN)])
      },
      Xn = NN => {
        (0, KN.G)(NN.info.primingPacket);
        const nN = (0, jN.db)(NN.info.primingPacket.data);
        if (!nN) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const eN = new Uint8Array(3),
          tN = new TN.d(eN);
        return tN.writeBits(2, nN.fscod), tN.writeBits(5, nN.bsid), tN.writeBits(3, nN.bsmod), tN.writeBits(3, nN.acmod), tN.writeBits(1, nN.lfeon), tN.writeBits(5, nN.bitRateCode), tN.writeBits(5, 0), vN("dac3", [...eN])
      },
      Yn = NN => {
        (0, KN.G)(NN.info.primingPacket);
        const nN = (0, jN.hb)(NN.info.primingPacket.data);
        if (!nN) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let eN = 16;
        for (const uN of nN.substreams) eN += 23, uN.numDepSub > 0 ? eN += 9 : eN += 1;
        const tN = Math.ceil(eN / 8),
          ON = new Uint8Array(tN),
          VN = new TN.d(ON);
        VN.writeBits(13, nN.dataRate), VN.writeBits(3, nN.substreams.length - 1);
        for (const uN of nN.substreams) VN.writeBits(2, uN.fscod), VN.writeBits(5, uN.bsid), VN.writeBits(1, 0), VN.writeBits(1, 0), VN.writeBits(3, uN.bsmod), VN.writeBits(3, uN.acmod), VN.writeBits(1, uN.lfeon), VN.writeBits(3, 0), VN.writeBits(4, uN.numDepSub), uN.numDepSub > 0 ? VN.writeBits(9, uN.chanLoc) : VN.writeBits(1, 0);
        return vN("dec3", [...ON])
      },
      gn = NN => {
        (0, KN.G)(NN.info.primingPacket);
        const nN = (0, jN.eb)(NN.info.primingPacket.data);
        if (!nN) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return vN("ddts", [...(0, jN.r)(nN)])
      },
      Jn = (NN, nN) => vN(NN, [Array(6).fill(0), iN(1)], [He[nN.track.source._codec](nN), Kn(nN)]),
      wn = NN => IN("stts", 0, 0, [bN(NN.timeToSampleTable.length), NN.timeToSampleTable.map((NN => [bN(NN.sampleCount), bN(NN.sampleDelta)]))]),
      Zn = NN => {
        if (NN.samples.every((NN => "key" === NN.type))) return null;
        const nN = [...NN.samples.entries()].filter((NN => {
          let [, nN] = NN;
          return "key" === nN.type
        }));
        return IN("stss", 0, 0, [bN(nN.length), nN.map((NN => {
          let [nN] = NN;
          return bN(nN + 1)
        }))])
      },
      bn = NN => IN("stsc", 0, 0, [bN(NN.compactlyCodedChunkTable.length), NN.compactlyCodedChunkTable.map((NN => [bN(NN.firstChunk), bN(NN.samplesPerChunk), bN(1)]))]),
      Gn = NN => {
        if ("audio" === NN.type && NN.info.requiresPcmTransformation) {
          const {
            sampleSize: nN
          } = (0, ON.R)(NN.track.source._codec);
          return IN("stsz", 0, 0, [bN(nN * NN.info.numberOfChannels), bN(NN.samples.reduce(((nN, eN) => nN + je(eN.duration, NN.timescale)), 0))])
        }
        return IN("stsz", 0, 0, [bN(0), bN(NN.samples.length), NN.samples.map((NN => bN(NN.size)))])
      },
      sn = NN => NN.finalizedChunks.length > 0 && (0, KN.$b)(NN.finalizedChunks).offset >= 2 ** 32 ? IN("co64", 0, 0, [bN(NN.finalizedChunks.length), NN.finalizedChunks.map((NN => sN(NN.offset)))]) : IN("stco", 0, 0, [bN(NN.finalizedChunks.length), NN.finalizedChunks.map((NN => bN(NN.offset)))]),
      cn = NN => IN("ctts", 1, 0, [bN(NN.compositionTimeOffsetTable.length), NN.compositionTimeOffsetTable.map((NN => [bN(NN.sampleCount), GN(NN.sampleCompositionTimeOffset)]))]),
      yn = NN => {
        let nN = 1 / 0,
          eN = -1 / 0,
          tN = 1 / 0,
          ON = -1 / 0;
        (0, KN.G)(NN.compositionTimeOffsetTable.length > 0), (0, KN.G)(NN.samples.length > 0);
        for (let uN = 0; uN < NN.compositionTimeOffsetTable.length; uN++) {
          const tN = NN.compositionTimeOffsetTable[uN];
          nN = Math.min(nN, tN.sampleCompositionTimeOffset), eN = Math.max(eN, tN.sampleCompositionTimeOffset)
        }
        for (let uN = 0; uN < NN.samples.length; uN++) {
          const nN = NN.samples[uN];
          tN = Math.min(tN, je(nN.timestamp, NN.timescale)), ON = Math.max(ON, je(nN.timestamp + nN.duration, NN.timescale))
        }
        const VN = Math.max(-nN, 0);
        return ON >= 2 ** 31 ? null : IN("cslg", 0, 0, [GN(VN), GN(nN), GN(eN), GN(tN), GN(ON)])
      },
      Cn = NN => vN("mvex", void 0, NN.map(Mn)),
      Mn = NN => IN("trex", 0, 0, [bN(NN.track.id), bN(1), bN(0), bN(0), bN(0)]),
      Dn = (NN, nN) => vN("moof", void 0, [pn(NN), ...nN.map(In)]),
      pn = NN => IN("mfhd", 0, 0, [bN(NN)]),
      vn = NN => {
        let nN = 0,
          eN = 0;
        const tN = "delta" === NN.type;
        return eN |= +tN, nN |= tN ? 1 : 2, nN << 24 | eN << 16
      },
      In = NN => vN("traf", void 0, [Sn(NN), kn(NN), Un(NN)]),
      Sn = NN => {
        (0, KN.G)(NN.currentChunk);
        let nN = 0;
        nN |= 8, nN |= 16, nN |= 32, nN |= 131072;
        const eN = NN.currentChunk.samples[1] ?? NN.currentChunk.samples[0],
          tN = {
            duration: eN.timescaleUnitsToNextSample,
            size: eN.size,
            flags: vn(eN)
          };
        return IN("tfhd", 0, 131128, [bN(NN.track.id), bN(tN.duration), bN(tN.size), bN(tN.flags)])
      },
      kn = NN => ((0, KN.G)(NN.currentChunk), IN("tfdt", 1, 0, [sN(je(NN.currentChunk.startTimestamp, NN.timescale))])),
      Un = NN => {
        (0, KN.G)(NN.currentChunk);
        const nN = NN.currentChunk.samples.map((NN => NN.timescaleUnitsToNextSample)),
          eN = NN.currentChunk.samples.map((NN => NN.size)),
          tN = NN.currentChunk.samples.map(vn),
          ON = NN.currentChunk.samples.map((nN => je(nN.timestamp - nN.decodeTimestamp, NN.timescale))),
          VN = new Set(nN),
          uN = new Set(eN),
          HN = new Set(tN),
          FN = new Set(ON),
          fN = 2 === HN.size && tN[0] !== tN[1],
          rN = VN.size > 1,
          dN = uN.size > 1,
          LN = !fN && HN.size > 1,
          BN = FN.size > 1 || [...FN].some((NN => 0 !== NN));
        let jN = 0;
        return jN |= 1, jN |= 4 * +fN, jN |= 256 * +rN, jN |= 512 * +dN, jN |= 1024 * +LN, jN |= 2048 * +BN, IN("trun", 1, jN, [bN(NN.currentChunk.samples.length), bN(NN.currentChunk.offset - NN.currentChunk.moofOffset || 0), fN ? bN(tN[0]) : [], NN.currentChunk.samples.map(((NN, VN) => [rN ? bN(nN[VN]) : [], dN ? bN(eN[VN]) : [], LN ? bN(tN[VN]) : [], BN ? GN(ON[VN]) : []]))])
      },
      Qn = NN => IN("tfra", 1, 0, [bN(NN.track.id), bN(63), bN(NN.finalizedChunks.length), NN.finalizedChunks.map((nN => [sN(je(nN.samples[0].timestamp, NN.timescale)), sN(nN.moofOffset), bN(nN.trafIndex + 1), bN(1), bN(1)]))]),
      xn = () => IN("mfro", 0, 0, [bN(0)]),
      an = () => vN("vtte"),
      Pn = (NN, nN, eN, tN, ON) => vN("vttc", void 0, [null !== ON ? vN("vsid", [GN(ON)]) : null, null !== eN ? vN("iden", [...KN.$c.encode(eN)]) : null, null !== nN ? vN("ctim", [...KN.$c.encode((0, hN.e)(nN))]) : null, null !== tN ? vN("sttg", [...KN.$c.encode(tN)]) : null, vN("payl", [...KN.$c.encode(NN)])]),
      En = NN => vN("vtta", [...KN.$c.encode(NN)]),
      mn = NN => {
        const nN = [],
          eN = NN.format._options.metadataFormat ?? "auto",
          tN = NN.output._metadataTags;
        if ("mdir" === eN || "auto" === eN && !NN.isQuickTime) {
          const NN = Ne(tN);
          NN && nN.push(NN)
        } else if ("mdta" === eN) {
          const NN = ne(tN);
          NN && nN.push(NN)
        } else("udta" === eN || "auto" === eN && NN.isQuickTime) && Wn(nN, NN.output._metadataTags);
        return 0 === nN.length ? null : vN("udta", void 0, nN)
      },
      Wn = (NN, nN) => {
        for (const {
            key: eN,
            value: tN
          }
          of(0, KN.Yb)(nN)) switch (eN) {
          case "title":
            NN.push(zn("\xa9nam", tN));
            break;
          case "description":
            NN.push(zn("\xa9des", tN));
            break;
          case "artist":
            NN.push(zn("\xa9ART", tN));
            break;
          case "album":
            NN.push(zn("\xa9alb", tN));
            break;
          case "albumArtist":
            NN.push(zn("albr", tN));
            break;
          case "genre":
            NN.push(zn("\xa9gen", tN));
            break;
          case "date":
            NN.push(zn("\xa9day", tN.toISOString().slice(0, 10)));
            break;
          case "comment":
            NN.push(zn("\xa9cmt", tN));
            break;
          case "lyrics":
            NN.push(zn("\xa9lyr", tN));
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
            (0, KN.D)(eN)
        }
        if (nN.raw)
          for (const eN in nN.raw) {
            const tN = nN.raw[eN];
            null == tN || 4 !== eN.length || NN.some((NN => NN.type === eN)) || ("string" === typeof tN ? NN.push(zn(eN, tN)) : tN instanceof Uint8Array && NN.push(vN(eN, Array.from(tN))))
          }
      },
      zn = (NN, nN) => {
        const eN = KN.$c.encode(nN);
        return vN(NN, [iN(eN.length), iN(Fe("und")), Array.from(eN)])
      },
      qn = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      An = (NN, nN) => {
        const eN = [];
        for (const {
            key: tN,
            value: ON
          }
          of(0, KN.Yb)(NN)) switch (tN) {
          case "title":
            eN.push({
              key: nN ? "title" : "\xa9nam",
              value: ee(ON)
            });
            break;
          case "description":
            eN.push({
              key: nN ? "description" : "\xa9des",
              value: ee(ON)
            });
            break;
          case "artist":
            eN.push({
              key: nN ? "artist" : "\xa9ART",
              value: ee(ON)
            });
            break;
          case "album":
            eN.push({
              key: nN ? "album" : "\xa9alb",
              value: ee(ON)
            });
            break;
          case "albumArtist":
            eN.push({
              key: nN ? "album_artist" : "aART",
              value: ee(ON)
            });
            break;
          case "comment":
            eN.push({
              key: nN ? "comment" : "\xa9cmt",
              value: ee(ON)
            });
            break;
          case "genre":
            eN.push({
              key: nN ? "genre" : "\xa9gen",
              value: ee(ON)
            });
            break;
          case "beatsPerMinute":
            nN || eN.push({
              key: "tmpo",
              value: vN("data", [bN(21), bN(0), iN(ON)])
            });
            break;
          case "lyrics":
            eN.push({
              key: nN ? "lyrics" : "\xa9lyr",
              value: ee(ON)
            });
            break;
          case "date":
            eN.push({
              key: nN ? "date" : "\xa9day",
              value: ee(ON.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const NN of ON) "coverFront" === NN.kind && eN.push({
              key: "covr",
              value: vN("data", [bN(qn[NN.mimeType] ?? 0), bN(0), Array.from(NN.data)])
            });
            break;
          case "trackNumber":
            if (nN) {
              const nN = void 0 !== NN.tracksTotal ? `${ON}/${NN.tracksTotal}` : ON.toString();
              eN.push({
                key: "track",
                value: ee(nN)
              })
            } else eN.push({
              key: "trkn",
              value: vN("data", [bN(0), bN(0), iN(0), iN(ON), iN(NN.tracksTotal ?? 0), iN(0)])
            });
            break;
          case "discNumber":
            nN || eN.push({
              key: "disc",
              value: vN("data", [bN(0), bN(0), iN(0), iN(ON), iN(NN.discsTotal ?? 0), iN(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, KN.D)(tN)
        }
        if (NN.raw)
          for (const tN in NN.raw) {
            const ON = NN.raw[tN];
            null == ON || !nN && 4 !== tN.length || eN.some((NN => NN.key === tN)) || ("string" === typeof ON ? eN.push({
              key: tN,
              value: ee(ON)
            }) : ON instanceof Uint8Array ? eN.push({
              key: tN,
              value: vN("data", [bN(0), bN(0), Array.from(ON)])
            }) : ON instanceof LN.j && eN.push({
              key: tN,
              value: vN("data", [bN(qn[ON.mimeType] ?? 0), bN(0), Array.from(ON.data)])
            }))
          }
        return eN
      },
      Ne = NN => {
        const nN = An(NN, !1);
        return 0 === nN.length ? null : IN("meta", 0, 0, void 0, [qN(!1, "mdir", "", "appl"), vN("ilst", void 0, nN.map((NN => vN(NN.key, void 0, [NN.value]))))])
      },
      ne = NN => {
        const nN = An(NN, !0);
        return 0 === nN.length ? null : vN("meta", void 0, [qN(!1, "mdta", ""), IN("keys", 0, 0, [bN(nN.length)], nN.map((NN => vN("mdta", [...KN.$c.encode(NN.key)])))), vN("ilst", void 0, nN.map(((NN, nN) => {
          const eN = String.fromCharCode(...bN(nN + 1));
          return vN(eN, void 0, [NN.value])
        })))])
      },
      ee = NN => vN("data", [bN(1), bN(0), ...KN.$c.encode(NN)]),
      te = (NN, nN) => {
        switch (NN) {
          case "avc":
            return nN.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return nN
        }
      },
      Oe = {
        avc: NN => NN.info.decoderConfig && vN("avcC", [...(0, KN.ed)(NN.info.decoderConfig.description)]),
        hevc: NN => NN.info.decoderConfig && vN("hvcC", [...(0, KN.ed)(NN.info.decoderConfig.description)]),
        vp8: fn,
        vp9: fn,
        av1: NN => vN("av1C", (0, ON.E)(NN.info.decoderConfig.codec)),
        prores: null
      },
      Ve = (NN, nN, eN) => {
        switch (NN) {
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
            return nN
        }
        if (eN) switch (NN) {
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
        } else switch (NN) {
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
      ue = (NN, nN) => {
        switch (NN) {
          case "aac":
          case "mp3":
          case "vorbis":
            return dn;
          case "opus":
            return Tn;
          case "flac":
            return hn;
          case "ac3":
            return Xn;
          case "eac3":
            return Yn;
          case "dts":
            return gn
        }
        if (nN) switch (NN) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return Ln
        } else switch (NN) {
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
            return Rn
        }
        return null
      },
      Ke = {
        webvtt: "wvtt"
      },
      He = {
        webvtt: NN => vN("vttC", [...KN.$c.encode(NN.info.config.description)])
      },
      Fe = NN => {
        (0, KN.G)(3 === NN.length);
        let nN = 0;
        for (let eN = 0; eN < 3; eN++) nN <<= 5, nN += NN.charCodeAt(eN) - 96;
        return nN
      };
    var fe = eN(44403),
      re = eN(44409);
    const de = NN => {
        const nN = NN.filePos,
          eN = fN(NN, 9),
          tN = new TN.d(eN);
        if (4095 !== tN.readBits(12)) return null;
        tN.skipBits(1);
        if (0 !== tN.readBits(2)) return null;
        const ON = tN.readBits(1),
          VN = tN.readBits(2) + 1,
          uN = tN.readBits(4);
        if (15 === uN) return null;
        tN.skipBits(1);
        const KN = tN.readBits(3);
        if (0 === KN) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        tN.skipBits(1), tN.skipBits(1), tN.skipBits(1), tN.skipBits(1);
        const HN = tN.readBits(13);
        tN.skipBits(11);
        const FN = tN.readBits(2) + 1;
        if (1 !== FN) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let rN = null;
        return 1 === ON ? NN.filePos -= 2 : rN = tN.readBits(16), {
          objectType: VN,
          samplingFrequencyIndex: uN,
          channelConfiguration: KN,
          frameLength: HN,
          numberOfAacFrames: FN,
          crcCheck: rN,
          startPos: nN
        }
      },
      Le = 57600,
      Be = NN => {
        const nN = {},
          eN = NN.track;
        return void 0 !== eN.metadata.name && (nN.name = eN.metadata.name), nN
      },
      je = function(NN, nN) {
        const eN = NN * nN;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(eN) : eN
      },
      Te = NN => {
        if (0 === NN.samples.length) return 0;
        let nN = 1 / 0,
          eN = -1 / 0;
        for (let tN = 0; tN < NN.samples.length; tN++) {
          const ON = NN.samples[tN];
          ON.timestamp < nN && (nN = ON.timestamp), ON.timestamp + ON.duration > eN && (eN = ON.timestamp + ON.duration)
        }
        return nN === 1 / 0 ? 0 : eN - nN
      };
    class he extends BN {
      constructor(NN, nN) {
        super(NN), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new re.d, this.auxWriter = new fe.c(this.auxTarget, !1), this.auxBoxWriter = new XN(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, KN.qc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = nN, this.formatOptions = {
          ...nN._options
        }, this.isQuickTime = nN instanceof ke, this.isCmaf = nN instanceof Se, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (nN instanceof Se ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const NN = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((NN => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : NN instanceof re.d)), this.boxWriter = new XN(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof re.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const NN = await this.output._getInitTarget(),
            nN = new fe.c(NN, !0);
          nN.start(), this.initWriter = nN, this.initBoxWriter = new XN(nN)
        }
        const nN = this.output.tracks.some((NN => NN.isVideoTrack() && "avc" === NN.source._codec));
        {
          const NN = this.initBoxWriter ?? this.boxWriter;
          if ((0, KN.G)(NN), this.formatOptions.onFtyp && NN.writer.startTrackingWrites(), NN.writeBox((NN => {
              const nN = 512;
              return NN.isQuickTime ? vN("ftyp", [DN("qt  "), bN(nN), DN("qt  ")]) : NN.fragmented ? NN.cmaf ? vN("ftyp", [DN("iso5"), bN(nN), DN("iso5"), DN("iso6"), DN("mp41"), DN("cmfc"), DN("dash")]) : vN("ftyp", [DN("iso5"), bN(nN), DN("iso5"), DN("iso6"), DN("mp41")]) : vN("ftyp", [DN("isom"), bN(nN), DN("isom"), NN.holdsAvc ? DN("avc1") : [], DN("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: nN,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: nN,
              start: eN
            } = NN.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(nN, eN)
          }
          this.ftypSize = NN.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const eN of this.output.tracks)
            if (void 0 === eN.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, KN.G)(this.writer), (0, KN.G)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = UN(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const eN of this.output.tracks) eN.isVideoTrack() && eN.metadata.decoderConfig ? this.getVideoTrackData(eN, eN.metadata.primingPacket ?? null, {
          decoderConfig: eN.metadata.decoderConfig
        }) : eN.isAudioTrack() && eN.metadata.decoderConfig && this.getAudioTrackData(eN, eN.metadata.primingPacket ?? null, {
          decoderConfig: eN.metadata.decoderConfig
        });
        NN()
      }
      allTracksAreKnown() {
        for (const NN of this.output.tracks)
          if (!NN.source._closed && !this.trackDatas.some((nN => nN.track === NN))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const NN = this.trackDatas.map((NN => {
          if ("video" === NN.type) return NN.info.decoderConfig.codec;
          if ("audio" === NN.type) return NN.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [NN.track.source._codec]
        }));
        return (NN => {
          let nN = (NN.hasVideo ? "video/" : NN.hasAudio ? "audio/" : "application/") + (NN.isQuickTime ? "quicktime" : "mp4");
          NN.codecStrings.length > 0 && (nN += `; codecs="${[...new Set(NN.codecStrings)].join(", ")}"`);
          return nN
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((NN => "video" === NN.type)),
          hasAudio: this.trackDatas.some((NN => "audio" === NN.type)),
          codecStrings: NN
        })
      }
      getVideoTrackData(NN, nN, eN) {
        const tN = this.trackDatas.find((nN => nN.track === NN));
        if (tN) return tN;
        (0, ON.Y)(eN, NN.source._codec), (0, KN.G)(eN), (0, KN.G)(eN.decoderConfig);
        const VN = {
          ...eN.decoderConfig
        };
        (0, KN.G)(void 0 !== VN.codedWidth), (0, KN.G)(void 0 !== VN.codedHeight);
        let uN = !1;
        if ("avc" !== NN.source._codec || VN.description) {
          if ("hevc" === NN.source._codec && !VN.description) {
            if (!nN) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const NN = (0, jN.Q)(nN.data);
            if (!NN) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            VN.description = (0, jN.rb)(NN), uN = !0
          }
        } else {
          if (!nN) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const NN = (0, jN.L)(nN.data);
          if (!NN) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          VN.description = (0, jN.qb)(NN), uN = !0
        }
        const HN = (0, KN.db)(1 / (NN.metadata.frameRate ?? Le), 1e6).den,
          FN = VN.displayAspectWidth,
          fN = VN.displayAspectHeight,
          rN = void 0 === FN || void 0 === fN ? {
            num: 1,
            den: 1
          } : (0, KN.Xc)({
            num: FN * VN.codedHeight,
            den: fN * VN.codedWidth
          }),
          dN = "ap4h" === VN.codec || "ap4x" === VN.codec,
          LN = {
            muxer: this,
            track: NN,
            type: "video",
            info: {
              width: VN.codedWidth,
              height: VN.codedHeight,
              pixelAspectRatio: rN,
              decoderConfig: VN,
              requiresAnnexBTransformation: uN,
              hasAlphaChannel: dN
            },
            timescale: HN,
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
            avgBitrate: NN.source._nominalBitrate ?? NN.metadata.averageBitrate ?? 0,
            maxBitrate: NN.source._nominalBitrate ?? NN.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(LN), this.trackDatas.sort(((NN, nN) => NN.track.id - nN.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), LN
      }
      getAudioTrackData(NN, nN, eN) {
        const VN = this.trackDatas.find((nN => nN.track === NN));
        if (VN) return VN;
        (0, ON.S)(eN, NN.source._codec), (0, KN.G)(eN), (0, KN.G)(eN.decoderConfig);
        const uN = {
          ...eN.decoderConfig
        };
        let FN = !1;
        if ("aac" === NN.source._codec && !uN.description) {
          if (!nN) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const NN = de(HN.tempFromBytes(nN.data));
          if (!NN) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const eN = tN.e[NN.samplingFrequencyIndex],
            ON = tN.c[NN.channelConfiguration];
          if (void 0 === eN || void 0 === ON) throw new Error("Invalid ADTS frame header.");
          uN.description = (0, tN.g)({
            objectType: NN.objectType,
            outputSampleRate: eN,
            outputNumberOfChannels: ON
          }), FN = !0
        }
        if (!nN) {
          if ("ac3" === NN.source._codec || "eac3" === NN.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === NN.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const fN = {
          muxer: this,
          track: NN,
          type: "audio",
          info: {
            numberOfChannels: eN.decoderConfig.numberOfChannels,
            sampleRate: eN.decoderConfig.sampleRate,
            decoderConfig: uN,
            requiresPcmTransformation: !this.isFragmented && ON.o.includes(NN.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: FN,
            primingPacket: nN
          },
          timescale: uN.sampleRate,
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
          avgBitrate: NN.source._nominalBitrate ?? NN.metadata.averageBitrate ?? 0,
          maxBitrate: NN.source._nominalBitrate ?? NN.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(fN), this.trackDatas.sort(((NN, nN) => NN.track.id - nN.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), fN
      }
      getSubtitleTrackData(NN, nN) {
        const eN = this.trackDatas.find((nN => nN.track === NN));
        if (eN) return eN;
        (0, ON.W)(nN), (0, KN.G)(nN), (0, KN.G)(nN.config);
        const tN = {
          muxer: this,
          track: NN,
          type: "subtitle",
          info: {
            config: nN.config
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
          avgBitrate: NN.source._nominalBitrate ?? NN.metadata.averageBitrate ?? 0,
          maxBitrate: NN.source._nominalBitrate ?? NN.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(tN), this.trackDatas.sort(((NN, nN) => NN.track.id - nN.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), tN
      }
      async addEncodedVideoPacket(NN, nN, eN) {
        const tN = await this.mutex.acquire();
        try {
          const tN = this.getVideoTrackData(NN, nN, eN);
          let ON = nN.data;
          if (tN.info.requiresAnnexBTransformation) {
            const NN = [...(0, jN._)(ON)].map((NN => ON.subarray(NN.offset, NN.offset + NN.length)));
            if (0 === NN.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            ON = (0, jN.x)(NN, 4)
          }
          this.validateTimestamp(tN.track, nN.timestamp, "key" === nN.type);
          const VN = this.createSampleForTrack(tN, ON, nN.timestamp, nN.duration, nN.type);
          await this.registerSample(tN, VN)
        } finally {
          tN()
        }
      }
      async addEncodedAudioPacket(NN, nN, eN) {
        const tN = await this.mutex.acquire();
        try {
          const tN = this.getAudioTrackData(NN, nN, eN);
          let VN = nN.data;
          if (tN.info.requiresAdtsStripping) {
            const NN = de(HN.tempFromBytes(VN));
            if (!NN) throw new Error("Expected ADTS frame, didn't get one.");
            const nN = null === NN.crcCheck ? 7 : 9;
            VN = VN.subarray(nN)
          }
          this.validateTimestamp(tN.track, nN.timestamp, "key" === nN.type);
          let uN = nN.timestamp,
            KN = nN.duration;
          if (tN.info.requiresPcmTransformation) {
            const NN = (0, ON.R)(tN.info.decoderConfig.codec).sampleSize * tN.info.numberOfChannels;
            if (KN = VN.byteLength / NN / tN.info.sampleRate, null !== tN.info.expectedNextPcmPacketTimestamp) {
              const NN = uN - tN.info.expectedNextPcmPacketTimestamp;
              if (NN < .01) uN = tN.info.expectedNextPcmPacketTimestamp;
              else {
                const nN = await this.padWithSilence(tN, tN.info.expectedNextPcmPacketTimestamp, NN);
                uN = tN.info.expectedNextPcmPacketTimestamp + nN
              }
            }
            tN.info.expectedNextPcmPacketTimestamp = uN + KN
          }
          const FN = this.createSampleForTrack(tN, VN, uN, KN, nN.type);
          await this.registerSample(tN, FN)
        } finally {
          tN()
        }
      }
      async padWithSilence(NN, nN, eN) {
        const tN = je(eN, NN.timescale);
        if (eN = tN / NN.timescale, tN > 0) {
          const {
            sampleSize: VN,
            silentValue: uN
          } = (0, ON.R)(NN.info.decoderConfig.codec), KN = tN * NN.info.numberOfChannels, HN = new Uint8Array(VN * KN).fill(uN), FN = this.createSampleForTrack(NN, new Uint8Array(HN.buffer), nN, eN, "key");
          await this.registerSample(NN, FN)
        }
        return eN
      }
      async addSubtitleCue(NN, nN, eN) {
        const tN = await this.mutex.acquire();
        try {
          const tN = this.getSubtitleTrackData(NN, eN);
          this.validateTimestamp(tN.track, nN.timestamp, !0), "webvtt" === NN.source._codec && (tN.cueQueue.push(nN), await this.processWebVTTCues(tN, nN.timestamp))
        } finally {
          tN()
        }
      }
      async processWebVTTCues(NN, nN) {
        for (; NN.cueQueue.length > 0;) {
          NN.lastCueEndTimestamp ??= Math.min(0, NN.cueQueue[0].timestamp);
          const eN = new Set([]);
          for (const FN of NN.cueQueue)(0, KN.G)(FN.timestamp <= nN), (0, KN.G)(NN.lastCueEndTimestamp <= FN.timestamp + FN.duration), eN.add(Math.max(FN.timestamp, NN.lastCueEndTimestamp)), eN.add(FN.timestamp + FN.duration);
          const tN = [...eN].sort(((NN, nN) => NN - nN)),
            ON = tN[0],
            VN = tN[1] ?? ON;
          if (nN < VN) break;
          if (NN.lastCueEndTimestamp < ON) {
            this.auxWriter.seek(0);
            const nN = an();
            this.auxBoxWriter.writeBox(nN);
            const eN = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              tN = this.createSampleForTrack(NN, eN, NN.lastCueEndTimestamp, ON - NN.lastCueEndTimestamp, "key");
            await this.registerSample(NN, tN), NN.lastCueEndTimestamp = ON
          }
          this.auxWriter.seek(0);
          for (let nN = 0; nN < NN.cueQueue.length; nN++) {
            const eN = NN.cueQueue[nN];
            if (eN.timestamp >= VN) break;
            hN.i.lastIndex = 0;
            const tN = hN.i.test(eN.text),
              uN = eN.timestamp + eN.duration;
            let KN = NN.cueToSourceId.get(eN);
            if (void 0 === KN && VN < uN && (KN = NN.nextSourceId++, NN.cueToSourceId.set(eN, KN)), eN.notes) {
              const NN = En(eN.notes);
              this.auxBoxWriter.writeBox(NN)
            }
            const HN = Pn(eN.text, tN ? ON : null, eN.identifier ?? null, eN.settings ?? null, KN ?? null);
            this.auxBoxWriter.writeBox(HN), uN === VN && NN.cueQueue.splice(nN--, 1)
          }
          const uN = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            HN = this.createSampleForTrack(NN, uN, ON, VN - ON, "key");
          await this.registerSample(NN, HN), NN.lastCueEndTimestamp = VN
        }
      }
      createSampleForTrack(NN, nN, eN, tN, ON) {
        return {
          timestamp: eN,
          decodeTimestamp: eN,
          duration: tN,
          data: nN,
          size: nN.byteLength,
          type: ON,
          timescaleUnitsToNextSample: je(tN, NN.timescale)
        }
      }
      processTimestamps(NN, nN) {
        if (0 === NN.timestampProcessingQueue.length) return;
        if ("audio" === NN.type && NN.info.requiresPcmTransformation) {
          (0, KN.G)(!this.isFragmented), NN.startTimestampOffset ??= NN.timestampProcessingQueue[0].timestamp;
          let nN = 0;
          for (let eN = 0; eN < NN.timestampProcessingQueue.length; eN++) {
            const tN = NN.timestampProcessingQueue[eN];
            nN += je(tN.duration, NN.timescale)
          }
          if (0 === NN.timeToSampleTable.length) NN.timeToSampleTable.push({
            sampleCount: nN,
            sampleDelta: 1
          });
          else {
            (0, KN.$b)(NN.timeToSampleTable).sampleCount += nN
          }
          return void(NN.timestampProcessingQueue.length = 0)
        }
        const eN = NN.timestampProcessingQueue.map((NN => NN.timestamp)).sort(((NN, nN) => NN - nN));
        this.isFragmented ? NN.startTimestampOffset ??= Math.min(eN[0], 0) : NN.startTimestampOffset ??= eN[0];
        for (let tN = 0; tN < NN.timestampProcessingQueue.length; tN++) {
          const nN = NN.timestampProcessingQueue[tN];
          nN.decodeTimestamp = eN[tN];
          const ON = je(nN.timestamp - nN.decodeTimestamp, NN.timescale),
            VN = je(nN.duration, NN.timescale);
          if (null !== NN.lastTimescaleUnits) {
            (0, KN.G)(NN.lastSample);
            const eN = je(nN.decodeTimestamp, NN.timescale, !1),
              tN = Math.round(eN - NN.lastTimescaleUnits);
            if ((0, KN.G)(tN >= 0), NN.lastTimescaleUnits += tN, NN.lastSample.timescaleUnitsToNextSample = tN, !this.isFragmented) {
              let nN = (0, KN.$b)(NN.timeToSampleTable);
              if ((0, KN.G)(nN), 1 === nN.sampleCount) {
                nN.sampleDelta = tN;
                const eN = NN.timeToSampleTable[NN.timeToSampleTable.length - 2];
                eN && eN.sampleDelta === tN && (eN.sampleCount++, NN.timeToSampleTable.pop(), nN = eN)
              } else nN.sampleDelta !== tN && (nN.sampleCount--, NN.timeToSampleTable.push(nN = {
                sampleCount: 1,
                sampleDelta: tN
              }));
              nN.sampleDelta === VN ? nN.sampleCount++ : NN.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: VN
              });
              const eN = (0, KN.$b)(NN.compositionTimeOffsetTable);
              (0, KN.G)(eN), eN.sampleCompositionTimeOffset === ON ? eN.sampleCount++ : NN.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: ON
              })
            }
          } else NN.lastTimescaleUnits = je(nN.decodeTimestamp, NN.timescale, !1), this.isFragmented || (NN.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: VN
          }), NN.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: ON
          }));
          NN.lastSample = nN
        }
        if (NN.timestampProcessingQueue.length = 0, (0, KN.G)(NN.lastSample), (0, KN.G)(null !== NN.lastTimescaleUnits), void 0 !== nN && 0 === NN.lastSample.timescaleUnitsToNextSample) {
          (0, KN.G)("key" === nN.type);
          const eN = je(nN.timestamp, NN.timescale, !1),
            tN = Math.round(eN - NN.lastTimescaleUnits);
          NN.lastSample.timescaleUnitsToNextSample = tN
        }
      }
      async registerSample(NN, nN) {
        "key" === nN.type && this.processTimestamps(NN, nN), NN.timestampProcessingQueue.push(nN), this.isFragmented ? (NN.sampleQueue.push(nN), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(NN, nN) : await this.addSampleToTrack(NN, nN)
      }
      async addSampleToTrack(NN, nN) {
        if (!this.isFragmented && (NN.samples.push(nN), "reserve" === this.fastStart)) {
          const nN = NN.track.metadata.maximumPacketCount;
          if ((0, KN.G)(void 0 !== nN), NN.samples.length > nN) throw new Error(`Track #${NN.track.id} has already reached the maximum packet count (${nN}). Either add less packets or increase the maximum packet count.`)
        }
        let eN = !1;
        if (NN.currentChunk) {
          NN.currentChunk.startTimestamp = Math.min(NN.currentChunk.startTimestamp, nN.timestamp);
          const tN = nN.timestamp - NN.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const ON = this.trackDatas.every((eN => {
              if (NN === eN) return "key" === nN.type;
              const tN = eN.sampleQueue[0];
              return tN ? "key" === tN.type : eN.closed
            }));
            tN >= this.minimumFragmentDuration && ON && nN.timestamp > this.maxWrittenTimestamp && (eN = !0, await this.finalizeFragment())
          } else eN = tN >= .5
        } else eN = !0;
        eN && (NN.currentChunk && await this.finalizeCurrentChunk(NN), NN.currentChunk = {
          startTimestamp: nN.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, KN.G)(NN.currentChunk), NN.currentChunk.samples.push(nN), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, nN.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, nN.timestamp + nN.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, nN.timestamp))
      }
      async finalizeCurrentChunk(NN) {
        if ((0, KN.G)(!this.isFragmented), (0, KN.G)(this.writer), !NN.currentChunk) return;
        NN.finalizedChunks.push(NN.currentChunk), this.finalizedChunks.push(NN.currentChunk);
        let nN = NN.currentChunk.samples.length;
        if ("audio" === NN.type && NN.info.requiresPcmTransformation && (nN = NN.currentChunk.samples.reduce(((nN, eN) => nN + je(eN.duration, NN.timescale)), 0)), 0 !== NN.compactlyCodedChunkTable.length && (0, KN.$b)(NN.compactlyCodedChunkTable).samplesPerChunk === nN || NN.compactlyCodedChunkTable.push({
            firstChunk: NN.finalizedChunks.length,
            samplesPerChunk: nN
          }), "in-memory" !== this.fastStart) {
          NN.currentChunk.offset = this.writer.getPos();
          for (const nN of NN.currentChunk.samples)(0, KN.G)(nN.data), this.writer.write(nN.data), nN.data = null;
          await this.writer.flush()
        } else NN.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, KN.G)(this.isFragmented), NN || this.allTracksAreKnown()) NN: for (;;) {
          let nN = null,
            eN = 1 / 0;
          for (const ON of this.trackDatas) {
            if (!NN && 0 === ON.sampleQueue.length && !ON.closed) break NN;
            ON.sampleQueue.length > 0 && ON.sampleQueue[0].timestamp < eN && (nN = ON, eN = ON.sampleQueue[0].timestamp)
          }
          if (!nN) break;
          const tN = nN.sampleQueue.shift();
          await this.addSampleToTrack(nN, tN)
        }
      }
      async finalizeFragment() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, KN.G)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const NN = this.initBoxWriter ?? this.boxWriter;
          (0, KN.G)(NN), this.formatOptions.onMoov && NN.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const nN = QN(this);
          if (NN.writeBox(nN), this.formatOptions.onMoov) {
            const {
              data: nN,
              start: eN
            } = NN.writer.stopTrackingWrites();
            this.formatOptions.onMoov(nN, eN)
          }
          if (this.isCmaf) {
            (0, KN.G)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new XN(this.writer);
            const NN = this.boxWriter.measureBox(SN()),
              nN = this.boxWriter.measureBox(kN(this, 0));
            this.segmentHeaderSize = NN + nN, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, KN.G)(this.writer), (0, KN.G)(this.boxWriter);
        const nN = this.trackDatas.filter((NN => NN.currentChunk));
        if (0 === nN.length) return void(NN && await this.writer.flush());
        const eN = this.nextFragmentNumber++,
          tN = Dn(eN, nN),
          ON = this.writer.getPos(),
          VN = ON + this.boxWriter.measureBox(tN);
        let uN = VN + 8,
          HN = 1 / 0;
        for (let LN = 0; LN < nN.length; LN++) {
          const NN = nN[LN];
          (0, KN.G)(NN.currentChunk), (0, KN.G)(null !== NN.startTimestampOffset), NN.currentChunk.offset = uN, NN.currentChunk.moofOffset = ON, NN.currentChunk.trafIndex = LN, NN.currentChunk.startTimestamp -= NN.startTimestampOffset;
          for (const nN of NN.currentChunk.samples) uN += nN.size, nN.timestamp -= NN.startTimestampOffset, nN.decodeTimestamp -= NN.startTimestampOffset;
          HN = Math.min(HN, NN.currentChunk.startTimestamp)
        }
        const FN = uN - VN,
          fN = FN >= 2 ** 32;
        if (fN)
          for (const KN of nN) KN.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const rN = Dn(eN, nN);
        if (this.boxWriter.writeBox(rN), this.formatOptions.onMoof) {
          const {
            data: NN,
            start: nN
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(NN, nN, HN)
        }(0, KN.G)(this.writer.getPos() === VN), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const dN = UN(fN);
        dN.size = FN, this.boxWriter.writeBox(dN), this.writer.seek(VN + (fN ? 16 : 8));
        for (const KN of nN)
          for (const NN of KN.currentChunk.samples) this.writer.write(NN.data), NN.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: NN,
            start: nN
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(NN, nN)
        }
        for (const KN of nN) KN.finalizedChunks.push(KN.currentChunk), this.finalizedChunks.push(KN.currentChunk), KN.currentChunk = null;
        NN && await this.writer.flush()
      }
      async registerSampleFastStartReserve(NN, nN) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(NN, nN)) : NN.sampleQueue.push(nN)
      }
      async createFastStartReserveMdat() {
        (0, KN.G)(this.writer), (0, KN.G)(this.boxWriter), this.ensureOneEnabledTrack();
        const NN = QN(this),
          nN = this.boxWriter.measureBox(NN) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, KN.G)(null !== this.ftypSize), this.writer.seek(this.ftypSize + nN), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = UN(!0), this.boxWriter.writeBox(this.mdat);
        for (const eN of this.trackDatas) {
          for (const NN of eN.sampleQueue) await this.addSampleToTrack(eN, NN);
          eN.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, KN.G)("reserve" === this.fastStart);
        let NN = 0;
        for (const nN of this.trackDatas) {
          const eN = nN.track.metadata.maximumPacketCount;
          (0, KN.G)(void 0 !== eN), NN += 8 * Math.ceil(2 / 3 * eN), NN += 4 * eN, NN += 8 * Math.ceil(2 / 3 * eN), NN += 12 * Math.ceil(2 / 3 * eN), NN += 4 * eN, NN += 8 * eN
        }
        return NN
      }
      async onTrackClose(NN) {
        const nN = await this.mutex.acquire(),
          eN = this.trackDatas.find((nN => nN.track === NN));
        eN && (eN.closed = !0, "subtitle" === eN.type && "webvtt" === NN.source._codec && await this.processWebVTTCues(eN, 1 / 0), this.processTimestamps(eN)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), nN()
      }
      ensureOneEnabledTrack() {
        for (const NN of ["video", "audio", "subtitle"]) {
          const nN = this.trackDatas.filter((nN => nN.type === NN));
          if (0 === nN.length) continue;
          if (!nN.some((NN => !1 !== NN.track.metadata.disposition?.default))) {
            const NN = nN[0];
            NN.track.metadata.disposition = {
              ...NN.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, KN.G)(this.isFragmented);
        const NN = await this.mutex.acquire();
        try {
          for (const NN of this.trackDatas) "subtitle" === NN.type && "webvtt" === NN.track.source._codec && await this.processWebVTTCues(NN, 1 / 0), this.processTimestamps(NN);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          NN()
        }
      }
      async finalize() {
        const NN = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const eN of this.trackDatas) eN.closed = !0, "subtitle" === eN.type && "webvtt" === eN.track.source._codec && await this.processWebVTTCues(eN, 1 / 0), this.processTimestamps(eN);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const eN of this.trackDatas) {
            await this.finalizeCurrentChunk(eN);
            const NN = Te(eN);
            if (NN > 0) {
              let nN = 0;
              for (const NN of eN.samples) nN += NN.size;
              eN.avgBitrate = Math.round(8 * nN / NN)
            } else eN.avgBitrate = 0;
            let nN = 0,
              tN = 0,
              ON = 0;
            for (let VN = 0; VN < eN.samples.length; VN++) {
              const NN = eN.samples[VN];
              for (tN += NN.size; NN.decodeTimestamp - eN.samples[nN].decodeTimestamp >= 1;) tN -= eN.samples[nN].size, nN++;
              ON = Math.max(ON, tN)
            }
            if (eN.maxBitrate = 8 * ON, null !== eN.startTimestampOffset)
              for (let VN = 0; VN < eN.samples.length; VN++) {
                const NN = eN.samples[VN];
                NN.timestamp -= eN.startTimestampOffset, NN.decodeTimestamp -= eN.startTimestampOffset
              }
          }
        if ((0, KN.G)(this.writer), (0, KN.G)(this.boxWriter), "in-memory" === this.fastStart) {
          let NN;
          this.mdat = UN(!1);
          for (let eN = 0; eN < 2; eN++) {
            const nN = QN(this),
              eN = this.boxWriter.measureBox(nN);
            NN = this.boxWriter.measureBox(this.mdat);
            let tN = this.writer.getPos() + eN + NN;
            for (const ON of this.finalizedChunks) {
              ON.offset = tN;
              for (const {
                  data: nN
                }
                of ON.samples)(0, KN.G)(nN), tN += nN.byteLength, NN += nN.byteLength
            }
            if (tN < 2 ** 32) break;
            NN >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const nN = QN(this);
          if (this.boxWriter.writeBox(nN), this.formatOptions.onMoov) {
            const {
              data: NN,
              start: nN
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(NN, nN)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = NN, this.boxWriter.writeBox(this.mdat);
          for (const eN of this.finalizedChunks)
            for (const NN of eN.samples)(0, KN.G)(NN.data), this.writer.write(NN.data), NN.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: NN,
              start: nN
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(NN, nN)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const NN = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(SN()), this.boxWriter.writeBox(kN(this, NN))
          } else {
            const NN = this.writer.getPos(),
              eN = (nN = this.trackDatas, vN("mfra", void 0, [...nN.map(Qn), xn()]));
            this.boxWriter.writeBox(eN);
            const tN = this.writer.getPos() - NN;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(tN)
          }
        else {
          (0, KN.G)(this.mdat);
          const NN = this.boxWriter.offsets.get(this.mdat);
          (0, KN.G)(void 0 !== NN);
          const nN = this.writer.getPos() - NN;
          if (this.mdat.size = nN, this.mdat.largeSize = nN >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: NN,
              start: nN
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(NN, nN)
          }
          const eN = QN(this);
          if ("reserve" === this.fastStart) {
            (0, KN.G)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(eN);
            const NN = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: NN
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(eN);
          if (this.formatOptions.onMoov) {
            const {
              data: NN,
              start: nN
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(NN, nN)
          }
        }
        var nN;
        NN()
      }
    }
    class Re {
      constructor(NN) {
        this.value = NN
      }
    }
    class Xe {
      constructor(NN) {
        this.value = NN
      }
    }
    class Ye {
      constructor(NN) {
        this.value = NN
      }
    }
    class ge {
      constructor(NN) {
        this.value = NN
      }
    }
    var Je;
    ! function(NN) {
      NN[NN.EBML = 440786851] = "EBML", NN[NN.EBMLVersion = 17030] = "EBMLVersion", NN[NN.EBMLReadVersion = 17143] = "EBMLReadVersion", NN[NN.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", NN[NN.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", NN[NN.DocType = 17026] = "DocType", NN[NN.DocTypeVersion = 17031] = "DocTypeVersion", NN[NN.DocTypeReadVersion = 17029] = "DocTypeReadVersion", NN[NN.Void = 236] = "Void", NN[NN.Segment = 408125543] = "Segment", NN[NN.SeekHead = 290298740] = "SeekHead", NN[NN.Seek = 19899] = "Seek", NN[NN.SeekID = 21419] = "SeekID", NN[NN.SeekPosition = 21420] = "SeekPosition", NN[NN.Duration = 17545] = "Duration", NN[NN.Info = 357149030] = "Info", NN[NN.TimestampScale = 2807729] = "TimestampScale", NN[NN.MuxingApp = 19840] = "MuxingApp", NN[NN.WritingApp = 22337] = "WritingApp", NN[NN.Tracks = 374648427] = "Tracks", NN[NN.TrackEntry = 174] = "TrackEntry", NN[NN.TrackNumber = 215] = "TrackNumber", NN[NN.TrackUID = 29637] = "TrackUID", NN[NN.TrackType = 131] = "TrackType", NN[NN.FlagEnabled = 185] = "FlagEnabled", NN[NN.FlagDefault = 136] = "FlagDefault", NN[NN.FlagForced = 21930] = "FlagForced", NN[NN.FlagOriginal = 21934] = "FlagOriginal", NN[NN.FlagHearingImpaired = 21931] = "FlagHearingImpaired", NN[NN.FlagVisualImpaired = 21932] = "FlagVisualImpaired", NN[NN.FlagCommentary = 21935] = "FlagCommentary", NN[NN.FlagLacing = 156] = "FlagLacing", NN[NN.Name = 21358] = "Name", NN[NN.Language = 2274716] = "Language", NN[NN.LanguageBCP47 = 2274717] = "LanguageBCP47", NN[NN.CodecID = 134] = "CodecID", NN[NN.CodecPrivate = 25506] = "CodecPrivate", NN[NN.CodecDelay = 22186] = "CodecDelay", NN[NN.SeekPreRoll = 22203] = "SeekPreRoll", NN[NN.DefaultDuration = 2352003] = "DefaultDuration", NN[NN.Video = 224] = "Video", NN[NN.PixelWidth = 176] = "PixelWidth", NN[NN.PixelHeight = 186] = "PixelHeight", NN[NN.DisplayWidth = 21680] = "DisplayWidth", NN[NN.DisplayHeight = 21690] = "DisplayHeight", NN[NN.DisplayUnit = 21682] = "DisplayUnit", NN[NN.AlphaMode = 21440] = "AlphaMode", NN[NN.Audio = 225] = "Audio", NN[NN.SamplingFrequency = 181] = "SamplingFrequency", NN[NN.Channels = 159] = "Channels", NN[NN.BitDepth = 25188] = "BitDepth", NN[NN.SimpleBlock = 163] = "SimpleBlock", NN[NN.BlockGroup = 160] = "BlockGroup", NN[NN.Block = 161] = "Block", NN[NN.BlockAdditions = 30113] = "BlockAdditions", NN[NN.BlockMore = 166] = "BlockMore", NN[NN.BlockAdditional = 165] = "BlockAdditional", NN[NN.BlockAddID = 238] = "BlockAddID", NN[NN.BlockDuration = 155] = "BlockDuration", NN[NN.ReferenceBlock = 251] = "ReferenceBlock", NN[NN.Cluster = 524531317] = "Cluster", NN[NN.Timestamp = 231] = "Timestamp", NN[NN.Cues = 475249515] = "Cues", NN[NN.CuePoint = 187] = "CuePoint", NN[NN.CueTime = 179] = "CueTime", NN[NN.CueTrackPositions = 183] = "CueTrackPositions", NN[NN.CueTrack = 247] = "CueTrack", NN[NN.CueClusterPosition = 241] = "CueClusterPosition", NN[NN.Colour = 21936] = "Colour", NN[NN.MatrixCoefficients = 21937] = "MatrixCoefficients", NN[NN.TransferCharacteristics = 21946] = "TransferCharacteristics", NN[NN.Primaries = 21947] = "Primaries", NN[NN.Range = 21945] = "Range", NN[NN.Projection = 30320] = "Projection", NN[NN.ProjectionType = 30321] = "ProjectionType", NN[NN.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", NN[NN.ProjectionPosePitch = 30324] = "ProjectionPosePitch", NN[NN.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", NN[NN.Attachments = 423732329] = "Attachments", NN[NN.AttachedFile = 24999] = "AttachedFile", NN[NN.FileDescription = 18046] = "FileDescription", NN[NN.FileName = 18030] = "FileName", NN[NN.FileMediaType = 18016] = "FileMediaType", NN[NN.FileData = 18012] = "FileData", NN[NN.FileUID = 18094] = "FileUID", NN[NN.Chapters = 272869232] = "Chapters", NN[NN.Tags = 307544935] = "Tags", NN[NN.Tag = 29555] = "Tag", NN[NN.Targets = 25536] = "Targets", NN[NN.TargetTypeValue = 26826] = "TargetTypeValue", NN[NN.TargetType = 25546] = "TargetType", NN[NN.TagTrackUID = 25541] = "TagTrackUID", NN[NN.TagEditionUID = 25545] = "TagEditionUID", NN[NN.TagChapterUID = 25540] = "TagChapterUID", NN[NN.TagAttachmentUID = 25542] = "TagAttachmentUID", NN[NN.SimpleTag = 26568] = "SimpleTag", NN[NN.TagName = 17827] = "TagName", NN[NN.TagLanguage = 17530] = "TagLanguage", NN[NN.TagString = 17543] = "TagString", NN[NN.TagBinary = 17541] = "TagBinary", NN[NN.ContentEncodings = 28032] = "ContentEncodings", NN[NN.ContentEncoding = 25152] = "ContentEncoding", NN[NN.ContentEncodingOrder = 20529] = "ContentEncodingOrder", NN[NN.ContentEncodingScope = 20530] = "ContentEncodingScope", NN[NN.ContentCompression = 20532] = "ContentCompression", NN[NN.ContentCompAlgo = 16980] = "ContentCompAlgo", NN[NN.ContentCompSettings = 16981] = "ContentCompSettings", NN[NN.ContentEncryption = 20533] = "ContentEncryption"
    }(Je || (Je = {}));
    Je.EBML, Je.Segment, Je.SeekHead, Je.Info, Je.Cluster, Je.Tracks, Je.Cues, Je.Attachments, Je.Chapters, Je.Tags;
    const ie = NN => NN < 256 ? 1 : NN < 65536 ? 2 : NN < 1 << 24 ? 3 : NN < 2 ** 32 ? 4 : NN < 2 ** 40 ? 5 : 6,
      we = NN => NN < 256n ? 1 : NN < 65536n ? 2 : NN < 1n << 24n ? 3 : NN < 1n << 32n ? 4 : NN < 1n << 40n ? 5 : NN < 1n << 48n ? 6 : NN < 1n << 56n ? 7 : 8,
      Ze = NN => NN >= -64 && NN < 64 ? 1 : NN >= -8192 && NN < 8192 ? 2 : NN >= -1048576 && NN < 1 << 20 ? 3 : NN >= -(1 << 27) && NN < 1 << 27 ? 4 : NN >= -(2 ** 34) && NN < 2 ** 34 ? 5 : 6;
    class be {
      constructor(NN) {
        this.writer = NN, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(NN) {
        this.helperView.setUint8(0, NN), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(NN) {
        this.helperView.setFloat32(0, NN, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(NN) {
        this.helperView.setFloat64(0, NN, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ie(NN),
          eN = 0;
        switch (nN) {
          case 6:
            this.helperView.setUint8(eN++, NN / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(eN++, NN / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(eN++, NN >> 24);
          case 3:
            this.helperView.setUint8(eN++, NN >> 16);
          case 2:
            this.helperView.setUint8(eN++, NN >> 8);
          case 1:
            this.helperView.setUint8(eN++, NN);
            break;
          default:
            throw new Error("Bad unsigned int size " + nN)
        }
        this.writer.write(this.helper.subarray(0, eN))
      }
      writeUnsignedBigInt(NN) {
        let nN = 0;
        for (let eN = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : we(NN)) - 1; eN >= 0; eN--) this.helperView.setUint8(nN++, Number(NN >> BigInt(8 * eN) & 0xffn));
        this.writer.write(this.helper.subarray(0, nN))
      }
      writeSignedInt(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ze(NN);
        NN < 0 && (NN += 2 ** (8 * nN)), this.writeUnsignedInt(NN, nN)
      }
      writeVarInt(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (NN => {
            if (NN < 127) return 1;
            if (NN < 16383) return 2;
            if (NN < 2097151) return 3;
            if (NN < 268435455) return 4;
            if (NN < 2 ** 35 - 1) return 5;
            if (NN < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + NN)
          })(NN),
          eN = 0;
        switch (nN) {
          case 1:
            this.helperView.setUint8(eN++, 128 | NN);
            break;
          case 2:
            this.helperView.setUint8(eN++, 64 | NN >> 8), this.helperView.setUint8(eN++, NN);
            break;
          case 3:
            this.helperView.setUint8(eN++, 32 | NN >> 16), this.helperView.setUint8(eN++, NN >> 8), this.helperView.setUint8(eN++, NN);
            break;
          case 4:
            this.helperView.setUint8(eN++, 16 | NN >> 24), this.helperView.setUint8(eN++, NN >> 16), this.helperView.setUint8(eN++, NN >> 8), this.helperView.setUint8(eN++, NN);
            break;
          case 5:
            this.helperView.setUint8(eN++, 8 | NN / 2 ** 32 & 7), this.helperView.setUint8(eN++, NN >> 24), this.helperView.setUint8(eN++, NN >> 16), this.helperView.setUint8(eN++, NN >> 8), this.helperView.setUint8(eN++, NN);
            break;
          case 6:
            this.helperView.setUint8(eN++, 4 | NN / 2 ** 40 & 3), this.helperView.setUint8(eN++, NN / 2 ** 32 | 0), this.helperView.setUint8(eN++, NN >> 24), this.helperView.setUint8(eN++, NN >> 16), this.helperView.setUint8(eN++, NN >> 8), this.helperView.setUint8(eN++, NN);
            break;
          default:
            throw new Error("Bad EBML varint size " + nN)
        }
        this.writer.write(this.helper.subarray(0, eN))
      }
      writeAsciiString(NN) {
        this.writer.write(new Uint8Array(NN.split("").map((NN => NN.charCodeAt(0)))))
      }
      writeEBML(NN) {
        if (null !== NN)
          if (NN instanceof Uint8Array) this.writer.write(NN);
          else if (Array.isArray(NN))
          for (const nN of NN) this.writeEBML(nN);
        else if (this.offsets.set(NN, this.writer.getPos()), this.writeUnsignedInt(NN.id), Array.isArray(NN.data)) {
          const nN = this.writer.getPos(),
            eN = -1 === NN.size ? 1 : NN.size ?? 4; - 1 === NN.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + eN);
          const tN = this.writer.getPos();
          if (this.dataOffsets.set(NN, tN), this.writeEBML(NN.data), -1 !== NN.size) {
            const NN = this.writer.getPos() - tN,
              ON = this.writer.getPos();
            this.writer.seek(nN), this.writeVarInt(NN, eN), this.writer.seek(ON)
          }
        } else if ("number" === typeof NN.data) {
          const nN = NN.size ?? ie(NN.data);
          this.writeVarInt(nN), this.writeUnsignedInt(NN.data, nN)
        } else if ("bigint" === typeof NN.data) {
          const nN = NN.size ?? we(NN.data);
          this.writeVarInt(nN), this.writeUnsignedBigInt(NN.data, nN)
        } else if ("string" === typeof NN.data) this.writeVarInt(NN.data.length), this.writeAsciiString(NN.data);
        else if (NN.data instanceof Uint8Array) this.writeVarInt(NN.data.byteLength, NN.size), this.writer.write(NN.data);
        else if (NN.data instanceof Re) this.writeVarInt(4), this.writeFloat32(NN.data.value);
        else if (NN.data instanceof Xe) this.writeVarInt(8), this.writeFloat64(NN.data.value);
        else if (NN.data instanceof Ye) {
          const nN = NN.size ?? Ze(NN.data.value);
          this.writeVarInt(nN), this.writeSignedInt(NN.data.value, nN)
        } else if (NN.data instanceof ge) {
          const nN = KN.$c.encode(NN.data.value);
          this.writeVarInt(nN.length), this.writer.write(nN)
        } else(0, KN.D)(NN.data)
      }
    }
    const Ge = {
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
    const se = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class ce extends BN {
      constructor(NN, nN) {
        super(NN), this.trackDatas = [], this.allTracksKnown = (0, KN.qc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = nN
      }
      async start() {
        const NN = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new be(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const nN of this.output.tracks) nN.isVideoTrack() && nN.metadata.decoderConfig ? this.getVideoTrackData(nN, nN.metadata.primingPacket ?? null, {
          decoderConfig: nN.metadata.decoderConfig
        }) : nN.isAudioTrack() && nN.metadata.decoderConfig && this.getAudioTrackData(nN, nN.metadata.primingPacket ?? null, {
          decoderConfig: nN.metadata.decoderConfig
        });
        NN()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const NN = {
          id: Je.EBML,
          data: [{
            id: Je.EBMLVersion,
            data: 1
          }, {
            id: Je.EBMLReadVersion,
            data: 1
          }, {
            id: Je.EBMLMaxIDLength,
            data: 4
          }, {
            id: Je.EBMLMaxSizeLength,
            data: 8
          }, {
            id: Je.DocType,
            data: this.format instanceof Qe ? "webm" : "matroska"
          }, {
            id: Je.DocTypeVersion,
            data: 4
          }, {
            id: Je.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(NN), this.format._options.onEbmlHeader) {
          const {
            data: NN,
            start: nN
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(NN, nN)
        }
      }
      maybeCreateSeekHead(NN) {
        if (this.format._options.appendOnly) return;
        const nN = new Uint8Array([28, 83, 187, 107]),
          eN = new Uint8Array([21, 73, 169, 102]),
          tN = new Uint8Array([22, 84, 174, 107]),
          ON = new Uint8Array([25, 65, 164, 105]),
          VN = new Uint8Array([18, 84, 195, 103]),
          uN = {
            id: Je.SeekHead,
            data: [{
              id: Je.Seek,
              data: [{
                id: Je.SeekID,
                data: eN
              }, {
                id: Je.SeekPosition,
                size: 5,
                data: NN ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: Je.Seek,
              data: [{
                id: Je.SeekID,
                data: tN
              }, {
                id: Je.SeekPosition,
                size: 5,
                data: NN ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: Je.Seek,
              data: [{
                id: Je.SeekID,
                data: ON
              }, {
                id: Je.SeekPosition,
                size: 5,
                data: NN ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: Je.Seek,
              data: [{
                id: Je.SeekID,
                data: VN
              }, {
                id: Je.SeekPosition,
                size: 5,
                data: NN ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: Je.Seek,
              data: [{
                id: Je.SeekID,
                data: nN
              }, {
                id: Je.SeekPosition,
                size: 5,
                data: NN ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = uN
      }
      createSegmentInfo() {
        const NN = {
          id: Je.Duration,
          data: new Xe(0)
        };
        this.segmentDuration = NN;
        const nN = {
          id: Je.Info,
          data: [{
            id: Je.TimestampScale,
            data: 1e6
          }, {
            id: Je.MuxingApp,
            data: RN.d
          }, {
            id: Je.WritingApp,
            data: RN.d
          }, this.format._options.appendOnly ? null : NN]
        };
        this.segmentInfo = nN
      }
      createTracks() {
        const NN = {
          id: Je.Tracks,
          data: []
        };
        this.tracksElement = NN;
        for (const nN of this.trackDatas) {
          let eN = Ge[nN.track.source._codec];
          (0, KN.G)(eN), "audio" === nN.type && "dts" === nN.track.source._codec && ("dtse" === nN.info.decoderConfig.codec ? eN = "A_DTS/EXPRESS" : "dtsl" === nN.info.decoderConfig.codec && (eN = "A_DTS/LOSSLESS"));
          let tN = 0;
          if ("audio" === nN.type && "opus" === nN.track.source._codec) {
            tN = 8e7;
            const NN = nN.info.decoderConfig.description;
            if (NN) {
              const nN = (0, KN.ed)(NN),
                eN = (0, jN.mb)(nN);
              tN = Math.round(eN.preSkip / ON.k * 1e9)
            }
          }
          NN.data.push({
            id: Je.TrackEntry,
            data: [{
              id: Je.TrackNumber,
              data: nN.track.id
            }, {
              id: Je.TrackUID,
              data: nN.track.id
            }, {
              id: Je.TrackType,
              data: se[nN.type]
            }, !1 === nN.track.metadata.disposition?.default ? {
              id: Je.FlagDefault,
              data: 0
            } : null, nN.track.metadata.disposition?.forced ? {
              id: Je.FlagForced,
              data: 1
            } : null, nN.track.metadata.disposition?.hearingImpaired ? {
              id: Je.FlagHearingImpaired,
              data: 1
            } : null, nN.track.metadata.disposition?.visuallyImpaired ? {
              id: Je.FlagVisualImpaired,
              data: 1
            } : null, nN.track.metadata.disposition?.original ? {
              id: Je.FlagOriginal,
              data: 1
            } : null, nN.track.metadata.disposition?.commentary ? {
              id: Je.FlagCommentary,
              data: 1
            } : null, {
              id: Je.FlagLacing,
              data: 0
            }, {
              id: Je.Language,
              data: nN.track.metadata.languageCode ?? KN.w
            }, {
              id: Je.CodecID,
              data: eN
            }, nN.codecPrivate ? {
              id: Je.CodecPrivate,
              data: (0, KN.ed)(nN.codecPrivate)
            } : null, tN > 0 ? {
              id: Je.SeekPreRoll,
              data: tN
            } : null, void 0 !== nN.track.metadata.name ? {
              id: Je.Name,
              data: new ge(nN.track.metadata.name)
            } : null, "video" === nN.type ? this.videoSpecificTrackInfo(nN) : null, "audio" === nN.type ? this.audioSpecificTrackInfo(nN) : null, "subtitle" === nN.type ? this.subtitleSpecificTrackInfo(nN) : null]
          })
        }
      }
      videoSpecificTrackInfo(NN) {
        const {
          frameRate: nN,
          transformationMatrix: eN
        } = NN.track.metadata, tN = [nN ? {
          id: Je.DefaultDuration,
          data: 1e9 / nN
        } : null];
        let ON, VN, uN;
        if (eN) {
          ON = (0, KN.fb)(eN);
          const NN = (0, KN.fc)((0, KN.Dc)(-ON), eN);
          VN = Math.sign(NN[0]), uN = Math.sign(NN[4]), -1 === uN && (uN = 1, VN = -VN, ON = (0, KN.hc)(ON + 180))
        } else ON = NN.track.metadata.rotation ?? 0, VN = NN.track.metadata.flip ? -1 : 1, uN = 1;
        const HN = ON ? (0, KN.hc)(-1 === VN ? ON : -ON) : 0,
          FN = Math.round(Math.acos(VN) * KN.o),
          fN = Math.round(Math.acos(uN) * KN.o),
          rN = !!NN.info.aspectRatio && NN.info.aspectRatio.num * NN.info.height !== NN.info.aspectRatio.den * NN.info.width,
          dN = NN.info.decoderConfig.colorSpace,
          LN = {
            id: Je.Video,
            data: [{
              id: Je.PixelWidth,
              data: NN.info.width
            }, {
              id: Je.PixelHeight,
              data: NN.info.height
            }, rN ? {
              id: Je.DisplayWidth,
              data: NN.info.aspectRatio.num
            } : null, rN ? {
              id: Je.DisplayHeight,
              data: NN.info.aspectRatio.den
            } : null, rN ? {
              id: Je.DisplayUnit,
              data: 3
            } : null, NN.info.alphaMode ? {
              id: Je.AlphaMode,
              data: 1
            } : null, (0, KN.Z)(dN) ? null : {
              id: Je.Colour,
              data: [{
                id: Je.MatrixCoefficients,
                data: null != dN?.matrix ? KN.k[dN.matrix] : 2
              }, {
                id: Je.TransferCharacteristics,
                data: null != dN?.transfer ? KN.r[dN.transfer] : 2
              }, {
                id: Je.Primaries,
                data: null != dN?.primaries ? KN.f[dN.primaries] : 2
              }, {
                id: Je.Range,
                data: null != dN?.fullRange ? dN.fullRange ? 2 : 1 : 0
              }]
            }, HN || FN || fN ? {
              id: Je.Projection,
              data: [{
                id: Je.ProjectionType,
                data: 0
              }, FN ? {
                id: Je.ProjectionPoseYaw,
                data: new Re(FN)
              } : null, fN ? {
                id: Je.ProjectionPosePitch,
                data: new Re(fN)
              } : null, HN ? {
                id: Je.ProjectionPoseRoll,
                data: new Re((HN + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return tN.push(LN), tN
      }
      audioSpecificTrackInfo(NN) {
        const nN = ON.o.includes(NN.track.source._codec) ? (0, ON.R)(NN.track.source._codec) : null;
        return [{
          id: Je.Audio,
          data: [{
            id: Je.SamplingFrequency,
            data: new Re(NN.info.sampleRate)
          }, {
            id: Je.Channels,
            data: NN.info.numberOfChannels
          }, nN ? {
            id: Je.BitDepth,
            data: 8 * nN.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(NN) {
        return []
      }
      maybeCreateTags() {
        const NN = [],
          nN = (nN, eN) => {
            NN.push({
              id: Je.SimpleTag,
              data: [{
                id: Je.TagName,
                data: new ge(nN)
              }, "string" === typeof eN ? {
                id: Je.TagString,
                data: new ge(eN)
              } : {
                id: Je.TagBinary,
                data: eN
              }]
            })
          },
          eN = this.output._metadataTags,
          tN = new Set;
        for (const {
            key: ON,
            value: VN
          }
          of(0, KN.Yb)(eN)) switch (ON) {
          case "title":
            nN("TITLE", VN), tN.add("TITLE");
            break;
          case "description":
            nN("DESCRIPTION", VN), tN.add("DESCRIPTION");
            break;
          case "artist":
            nN("ARTIST", VN), tN.add("ARTIST");
            break;
          case "album":
            nN("ALBUM", VN), tN.add("ALBUM");
            break;
          case "albumArtist":
            nN("ALBUM_ARTIST", VN), tN.add("ALBUM_ARTIST");
            break;
          case "genre":
            nN("GENRE", VN), tN.add("GENRE");
            break;
          case "beatsPerMinute":
            nN("BPM", VN.toString()), tN.add("BPM");
            break;
          case "comment":
            nN("COMMENT", VN), tN.add("COMMENT");
            break;
          case "lyrics":
            nN("LYRICS", VN), tN.add("LYRICS");
            break;
          case "date":
            nN("DATE", VN.toISOString().slice(0, 10)), tN.add("DATE");
            break;
          case "trackNumber":
            nN("PART_NUMBER", void 0 !== eN.tracksTotal ? `${VN}/${eN.tracksTotal}` : VN.toString()), tN.add("PART_NUMBER");
            break;
          case "discNumber":
            nN("DISC", void 0 !== eN.discsTotal ? `${VN}/${eN.discsTotal}` : VN.toString()), tN.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, KN.D)(ON)
        }
        if (eN.raw)
          for (const ON in eN.raw) {
            const NN = eN.raw[ON];
            null == NN || tN.has(ON) || ("string" === typeof NN || NN instanceof Uint8Array) && nN(ON, NN)
          }
        0 !== NN.length && (this.tagsElement = {
          id: Je.Tags,
          data: [{
            id: Je.Tag,
            data: [{
              id: Je.Targets,
              data: [{
                id: Je.TargetTypeValue,
                data: 50
              }, {
                id: Je.TargetType,
                data: "MOVIE"
              }]
            }, ...NN]
          }]
        })
      }
      maybeCreateAttachments() {
        const NN = this.output._metadataTags,
          nN = [],
          eN = new Set,
          tN = NN.images ?? [];
        for (const ON of tN) {
          let NN, tN = ON.name;
          if (void 0 === tN) {
            tN = ("coverFront" === ON.kind ? "cover" : "coverBack" === ON.kind ? "back" : "image") + ((0, KN.qb)(ON.mimeType) ?? "")
          }
          for (;;) {
            NN = 0n;
            for (let nN = 0; nN < 8; nN++) NN <<= 8n, NN |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== NN && !eN.has(NN)) break
          }
          eN.add(NN), nN.push({
            id: Je.AttachedFile,
            data: [void 0 !== ON.description ? {
              id: Je.FileDescription,
              data: new ge(ON.description)
            } : null, {
              id: Je.FileName,
              data: new ge(tN)
            }, {
              id: Je.FileMediaType,
              data: ON.mimeType
            }, {
              id: Je.FileData,
              data: ON.data
            }, {
              id: Je.FileUID,
              data: NN
            }]
          })
        }
        for (const [ON, VN] of Object.entries(NN.raw ?? {})) {
          if (!(VN instanceof LN.c)) continue;
          /^\d+$/.test(ON) && (tN.find((NN => NN.mimeType === VN.mimeType && (0, KN.id)(NN.data, VN.data))) || nN.push({
            id: Je.AttachedFile,
            data: [void 0 !== VN.description ? {
              id: Je.FileDescription,
              data: new ge(VN.description)
            } : null, {
              id: Je.FileName,
              data: new ge(VN.name ?? "")
            }, {
              id: Je.FileMediaType,
              data: VN.mimeType ?? ""
            }, {
              id: Je.FileData,
              data: VN.data
            }, {
              id: Je.FileUID,
              data: BigInt(ON)
            }]
          }))
        }
        0 !== nN.length && (this.attachmentsElement = {
          id: Je.Attachments,
          data: nN
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const NN = {
          id: Je.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = NN, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(NN), this.format._options.onSegmentHeader) {
          const {
            data: NN,
            start: nN
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(NN, nN)
        }
      }
      createCues() {
        this.cues = {
          id: Je.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, KN.G)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const NN of this.output.tracks)
          if (!NN.source._closed && !this.trackDatas.some((nN => nN.track === NN))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const NN = this.trackDatas.map((NN => {
          if ("video" === NN.type) return NN.info.decoderConfig.codec;
          if ("audio" === NN.type) return NN.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [NN.track.source._codec]
        }));
        return (NN => {
          let nN = (NN.hasVideo ? "video/" : NN.hasAudio ? "audio/" : "application/") + (NN.isWebM ? "webm" : "x-matroska");
          NN.codecStrings.length > 0 && (nN += `; codecs="${[...new Set(NN.codecStrings.filter(Boolean))].join(", ")}"`);
          return nN
        })({
          isWebM: this.format instanceof Qe,
          hasVideo: this.trackDatas.some((NN => "video" === NN.type)),
          hasAudio: this.trackDatas.some((NN => "audio" === NN.type)),
          codecStrings: NN
        })
      }
      getVideoTrackData(NN, nN, eN) {
        const tN = this.trackDatas.find((nN => nN.track === NN));
        if (tN) return tN;
        (0, ON.Y)(eN, NN.source._codec), (0, KN.G)(eN), (0, KN.G)(eN.decoderConfig), (0, KN.G)(void 0 !== eN.decoderConfig.codedWidth), (0, KN.G)(void 0 !== eN.decoderConfig.codedHeight);
        const VN = eN.decoderConfig.displayAspectWidth,
          uN = eN.decoderConfig.displayAspectHeight,
          HN = void 0 === VN || void 0 === uN ? null : (0, KN.Xc)({
            num: VN,
            den: uN
          }),
          FN = {
            track: NN,
            type: "video",
            info: {
              width: eN.decoderConfig.codedWidth,
              height: eN.decoderConfig.codedHeight,
              aspectRatio: HN,
              decoderConfig: eN.decoderConfig,
              alphaMode: NN.metadata.canBeTransparent || (nN ? !!nN.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: eN.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === NN.source._codec ? FN.codecPrivate = new Uint8Array((0, ON.H)(FN.info.decoderConfig.codec)) : "av1" === NN.source._codec ? FN.codecPrivate = new Uint8Array((0, ON.E)(FN.info.decoderConfig.codec)) : "prores" === NN.source._codec && (FN.codecPrivate = KN.$c.encode(eN.decoderConfig.codec)), this.trackDatas.push(FN), this.trackDatas.sort(((NN, nN) => NN.track.id - nN.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), FN
      }
      getAudioTrackData(NN, nN, eN) {
        const VN = this.trackDatas.find((nN => nN.track === NN));
        if (VN) return VN;
        (0, ON.S)(eN, NN.source._codec), (0, KN.G)(eN), (0, KN.G)(eN.decoderConfig);
        const uN = {
          ...eN.decoderConfig
        };
        let FN = !1;
        if ("aac" === NN.source._codec && !uN.description) {
          if (!nN) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const NN = de(HN.tempFromBytes(nN.data));
          if (!NN) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const eN = tN.e[NN.samplingFrequencyIndex],
            ON = tN.c[NN.channelConfiguration];
          if (void 0 === eN || void 0 === ON) throw new Error("Invalid ADTS frame header.");
          uN.description = (0, tN.g)({
            objectType: NN.objectType,
            outputSampleRate: eN,
            outputNumberOfChannels: ON
          }), FN = !0
        }
        const fN = {
          track: NN,
          type: "audio",
          info: {
            numberOfChannels: eN.decoderConfig.numberOfChannels,
            sampleRate: eN.decoderConfig.sampleRate,
            decoderConfig: uN,
            requiresAdtsStripping: FN
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: uN.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(fN), this.trackDatas.sort(((NN, nN) => NN.track.id - nN.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), fN
      }
      getSubtitleTrackData(NN, nN) {
        const eN = this.trackDatas.find((nN => nN.track === NN));
        if (eN) return eN;
        (0, ON.W)(nN), (0, KN.G)(nN), (0, KN.G)(nN.config);
        const tN = {
          track: NN,
          type: "subtitle",
          info: {
            config: nN.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: KN.$c.encode(nN.config.description),
          closed: !1
        };
        return this.trackDatas.push(tN), this.trackDatas.sort(((NN, nN) => NN.track.id - nN.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), tN
      }
      async addEncodedVideoPacket(NN, nN, eN) {
        const tN = await this.mutex.acquire();
        try {
          const tN = this.getVideoTrackData(NN, nN, eN);
          tN.info.alphaMode ??= !!nN.sideData.alpha;
          let ON = nN.data;
          if ("prores" === NN.source._codec) {
            if (ON.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            ON = ON.subarray(8)
          }
          const VN = "key" === nN.type;
          this.validateTimestamp(tN.track, nN.timestamp, VN);
          let uN = nN.timestamp,
            HN = nN.duration;
          void 0 !== NN.metadata.frameRate && (uN = (0, KN.Fc)(uN, NN.metadata.frameRate), HN = (0, KN.Fc)(HN, NN.metadata.frameRate));
          const FN = tN.info.alphaMode ? nN.sideData.alpha ?? null : null,
            fN = this.createInternalChunk(ON, uN, HN, nN.type, FN);
          "vp9" === NN.source._codec && this.fixVP9ColorSpace(tN, fN), tN.chunkQueue.push(fN), await this.interleaveChunks()
        } finally {
          tN()
        }
      }
      async addEncodedAudioPacket(NN, nN, eN) {
        const tN = await this.mutex.acquire();
        try {
          const tN = this.getAudioTrackData(NN, nN, eN);
          let ON = nN.data;
          if (tN.info.requiresAdtsStripping) {
            const NN = de(HN.tempFromBytes(ON));
            if (!NN) throw new Error("Expected ADTS frame, didn't get one.");
            const nN = null === NN.crcCheck ? 7 : 9;
            ON = ON.subarray(nN)
          }
          const VN = "key" === nN.type;
          this.validateTimestamp(tN.track, nN.timestamp, VN);
          const uN = this.createInternalChunk(ON, nN.timestamp, nN.duration, nN.type);
          tN.chunkQueue.push(uN), await this.interleaveChunks()
        } finally {
          tN()
        }
      }
      async addSubtitleCue(NN, nN, eN) {
        const tN = await this.mutex.acquire();
        try {
          const tN = this.getSubtitleTrackData(NN, eN);
          this.validateTimestamp(tN.track, nN.timestamp, !0);
          let ON = nN.text;
          const VN = Math.round(1e3 * nN.timestamp);
          hN.i.lastIndex = 0, ON = ON.replace(hN.i, (NN => {
            const nN = (0, hN.m)(NN.slice(1, -1)) - VN;
            return `<${(0,hN.e)(nN)}>`
          }));
          const uN = KN.$c.encode(ON),
            HN = `${nN.settings??""}\n${nN.identifier??""}\n${nN.notes??""}`,
            FN = this.createInternalChunk(uN, nN.timestamp, nN.duration, "key", HN.trim() ? KN.$c.encode(HN) : null);
          tN.chunkQueue.push(FN), await this.interleaveChunks()
        } finally {
          tN()
        }
      }
      async interleaveChunks() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (NN || this.allTracksAreKnown()) {
          NN: for (;;) {
            let nN = null,
              eN = 1 / 0;
            for (const ON of this.trackDatas) {
              if (!NN && 0 === ON.chunkQueue.length && !ON.closed) break NN;
              ON.chunkQueue.length > 0 && ON.chunkQueue[0].timestamp < eN && (nN = ON, eN = ON.chunkQueue[0].timestamp)
            }
            if (!nN) break;
            const tN = nN.chunkQueue.shift();
            this.writeBlock(nN, tN)
          }
          NN || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(NN, nN) {
        if ("key" !== nN.type) return;
        if (!NN.info.decoderConfig.colorSpace || !NN.info.decoderConfig.colorSpace.matrix) return;
        const eN = new TN.d(nN.data);
        eN.skipBits(2);
        const tN = eN.readBits(1),
          ON = (eN.readBits(1) << 1) + tN;
        3 === ON && eN.skipBits(1);
        if (eN.readBits(1)) return;
        if (0 !== eN.readBits(1)) return;
        eN.skipBits(2);
        if (4817730 !== eN.readBits(24)) return;
        ON >= 2 && eN.skipBits(1);
        const VN = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [NN.info.decoderConfig.colorSpace.matrix];
        (0, KN.od)(nN.data, eN.pos, eN.pos + 3, VN)
      }
      createInternalChunk(NN, nN, eN, tN) {
        return {
          data: NN,
          type: tN,
          timestamp: nN,
          duration: eN,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(NN, nN) {
        this.segment || this.createSegment();
        const eN = Math.round(1e3 * nN.timestamp),
          tN = this.trackDatas.every((eN => {
            if (NN === eN) return "key" === nN.type;
            const tN = eN.chunkQueue[0];
            return tN ? "key" === tN.type : eN.closed
          }));
        let ON = !1;
        if (this.currentCluster) {
          (0, KN.G)(null !== this.currentClusterStartMsTimestamp), (0, KN.G)(null !== this.currentClusterMaxMsTimestamp);
          const NN = eN - this.currentClusterStartMsTimestamp;
          ON = tN && eN > this.currentClusterMaxMsTimestamp && NN >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || NN > 32767
        } else ON = !0;
        ON && this.createNewCluster(eN);
        const VN = eN - this.currentClusterStartMsTimestamp;
        if (VN < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const NN = this.format instanceof Qe ? "WebM" : "Matroska";
            uN.c._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${NN}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const HN = new Uint8Array(4),
          FN = new DataView(HN.buffer);
        FN.setUint8(0, 128 | NN.track.id), FN.setInt16(1, VN, !1);
        const fN = Math.round(1e3 * nN.duration);
        if (!!nN.additions || "subtitle" === NN.type) {
          const tN = {
            id: Je.BlockGroup,
            data: [{
              id: Je.Block,
              data: [HN, nN.data]
            }, "delta" === nN.type ? {
              id: Je.ReferenceBlock,
              data: new Ye(NN.lastWrittenMsTimestamp - eN)
            } : null, nN.additions ? {
              id: Je.BlockAdditions,
              data: [{
                id: Je.BlockMore,
                data: [{
                  id: Je.BlockAddID,
                  data: 1
                }, {
                  id: Je.BlockAdditional,
                  data: nN.additions
                }]
              }]
            } : null, fN > 0 ? {
              id: Je.BlockDuration,
              data: fN
            } : null]
          };
          this.ebmlWriter.writeEBML(tN)
        } else {
          FN.setUint8(3, Number("key" === nN.type) << 7);
          const NN = {
            id: Je.SimpleBlock,
            data: [HN, nN.data]
          };
          this.ebmlWriter.writeEBML(NN)
        }
        this.startTimestamp = Math.min(this.startTimestamp, eN), this.endTimestamp = Math.max(this.endTimestamp, eN + fN), NN.lastWrittenMsTimestamp = eN, this.trackDatasInCurrentCluster.has(NN) || this.trackDatasInCurrentCluster.set(NN, {
          firstMsTimestamp: eN
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, eN)
      }
      createNewCluster(NN) {
        NN = Math.max(0, NN), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: Je.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: Je.Timestamp,
            data: NN
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = NN, this.currentClusterMaxMsTimestamp = NN, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, KN.G)(this.currentCluster), !this.format._options.appendOnly) {
          const NN = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            nN = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(NN, 5), this.writer.seek(nN)
        }
        if (this.format._options.onCluster) {
          (0, KN.G)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: NN,
            start: nN
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(NN, nN, this.currentClusterStartMsTimestamp / 1e3)
        }
        const NN = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          nN = new Map;
        for (const [tN, {
            firstMsTimestamp: ON
          }] of this.trackDatasInCurrentCluster) nN.has(ON) || nN.set(ON, []), nN.get(ON).push(tN);
        const eN = [...nN.entries()].sort(((NN, nN) => NN[0] - nN[0]));
        for (const [tN, ON] of eN)(0, KN.G)(this.cues), this.cues.data.push({
          id: Je.CuePoint,
          data: [{
            id: Je.CueTime,
            data: Math.max(0, tN)
          }, ...ON.map((nN => ({
            id: Je.CueTrackPositions,
            data: [{
              id: Je.CueTrack,
              data: nN.track.id
            }, {
              id: Je.CueClusterPosition,
              data: NN
            }]
          })))]
        })
      }
      async onTrackClose(NN) {
        const nN = await this.mutex.acquire(),
          eN = this.trackDatas.find((nN => nN.track === NN));
        eN && (eN.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), nN()
      }
      async finalize() {
        const NN = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const nN of this.trackDatas) nN.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, KN.G)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const NN = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(NN, 6);
          const nN = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new Xe(nN), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, KN.G)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        NN()
      }
    }
    const oe = new Uint32Array(256);
    for (let le = 0; le < 256; le++) {
      let NN = le << 24;
      for (let nN = 0; nN < 8; nN++) NN = 2147483648 & NN ? NN << 1 ^ 79764919 : NN << 1;
      oe[le] = NN >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const ye = new Uint32Array(256);
    for (let le = 0; le < 256; le++) {
      let NN = le << 24;
      for (let nN = 0; nN < 8; nN++) NN = 2147483648 & NN ? NN << 1 ^ 79764919 : NN << 1;
      ye[le] = NN >>> 0 & 4294967295
    }
    const Ce = NN => {
        let nN = 4294967295;
        for (let eN = 0; eN < NN.length; eN++) {
          const tN = NN[eN];
          nN = (nN << 8 ^ ye[nN >>> 24 ^ tN]) >>> 0
        }
        return nN
      },
      Me = new Uint8Array(16);
    {
      const NN = (0, KN.cd)(Me);
      Me[0] = 0, NN.setUint16(1, 45069, !1), NN.setUint16(3, 1, !1), Me[5] = 193, Me[6] = 0, Me[7] = 0, NN.setUint16(8, 1, !1), NN.setUint16(10, 61440, !1), NN.setUint32(12, Ce(Me.subarray(0, 12)), !1)
    }
    var De;
    eN(44421);
    ! function(NN) {
      NN[NN.PCM = 1] = "PCM", NN[NN.IEEE_FLOAT = 3] = "IEEE_FLOAT", NN[NN.ALAW = 6] = "ALAW", NN[NN.MULAW = 7] = "MULAW", NN[NN.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(De || (De = {}));
    eN(44424), eN(44435), eN(44349);
    class pe {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((NN => ON.s.includes(NN)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((NN => ON.c.includes(NN)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((NN => ON.q.includes(NN)))
      }
      _codecUnsupportedHint(NN) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class ve extends pe {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!NN || "object" !== typeof NN) throw new TypeError("options must be an object.");
        if (void 0 !== NN.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(NN.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== NN.minimumFragmentDuration && (!(0, KN.Ib)(NN.minimumFragmentDuration) || NN.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== NN.onFtyp && "function" !== typeof NN.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== NN.onMoov && "function" !== typeof NN.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== NN.onMdat && "function" !== typeof NN.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== NN.onMoof && "function" !== typeof NN.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== NN.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(NN.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = NN
      }
      getSupportedTrackCounts() {
        const NN = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: NN
          },
          audio: {
            min: 0,
            max: NN
          },
          subtitle: {
            min: 0,
            max: NN
          },
          total: {
            min: 0,
            max: NN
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
      _createMuxer(NN) {
        return new he(NN, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class Ie extends ve {
      constructor(NN) {
        super(NN)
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
        return [...ON.s, ...ON.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...ON.q]
      }
      _codecUnsupportedHint(NN) {
        return (new ke).getSupportedCodecs().includes(NN) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class Se extends ve {
      constructor(NN) {
        super(NN)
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
        return [...ON.s, ...ON.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...ON.q]
      }
    }
    class ke extends ve {
      constructor(NN) {
        super(NN)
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
        return [...ON.s, ...ON.c]
      }
      _codecUnsupportedHint(NN) {
        return (new Ie).getSupportedCodecs().includes(NN) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class Ue extends pe {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!NN || "object" !== typeof NN) throw new TypeError("options must be an object.");
        if (void 0 !== NN.appendOnly && "boolean" !== typeof NN.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== NN.minimumClusterDuration && (!(0, KN.Ib)(NN.minimumClusterDuration) || NN.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== NN.onEbmlHeader && "function" !== typeof NN.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== NN.onSegmentHeader && "function" !== typeof NN.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== NN.onCluster && "function" !== typeof NN.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = NN
      }
      _createMuxer(NN) {
        return new ce(NN, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const NN = 127;
        return {
          video: {
            min: 0,
            max: NN
          },
          audio: {
            min: 0,
            max: NN
          },
          subtitle: {
            min: 0,
            max: NN
          },
          total: {
            min: 0,
            max: NN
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
        return [...ON.s, ...ON.h, ...ON.o.filter((NN => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(NN))), ...ON.q]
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
    class Qe extends Ue {
      constructor(NN) {
        super(NN)
      }
      getSupportedCodecs() {
        return [...ON.s.filter((NN => ["vp8", "vp9", "av1"].includes(NN))), ...ON.c.filter((NN => ["opus", "vorbis"].includes(NN))), ...ON.q]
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
      _codecUnsupportedHint(NN) {
        return (new Ue).getSupportedCodecs().includes(NN) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  44349: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => XN
    });
    var tN = eN(44351),
      ON = eN(44354),
      VN = eN(44363),
      uN = eN(44435),
      KN = eN(44409),
      HN = eN(44403),
      FN = eN(44385),
      fN = eN(44421),
      rN = eN(44377);
    const dN = ["video", "audio", "subtitle"];
    class LN {
      constructor(NN, nN, eN, tN, ON) {
        this.id = NN, this.output = nN, this.type = eN, this.source = tN, this.metadata = ON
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
      canBePairedWith(NN) {
        if (!(NN instanceof LN)) throw new TypeError("other must be an OutputTrack.");
        if (this === NN) return !1;
        const nN = (0, tN.bd)(this.metadata.group),
          eN = (0, tN.bd)(NN.metadata.group);
        for (const tN of nN) {
          if (this.type !== NN.type && eN.some((NN => tN === NN))) return !0;
          if (eN.some((NN => tN._pairedGroups.has(NN)))) return !0
        }
        return !1
      }
    }
    class BN extends LN {
      constructor(NN, nN, eN, tN) {
        super(NN, nN, "video", eN, tN)
      }
    }
    class jN extends LN {
      constructor(NN, nN, eN, tN) {
        super(NN, nN, "audio", eN, tN)
      }
    }
    class TN extends LN {
      constructor(NN, nN, eN, tN) {
        super(NN, nN, "subtitle", eN, tN)
      }
    }
    class hN {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(NN) {
        if (!(NN instanceof hN)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === NN) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(NN), NN._pairedGroups.add(this)
      }
    }
    const RN = NN => {
      if (!NN || "object" !== typeof NN) throw new TypeError("metadata must be an object.");
      if (void 0 !== NN.languageCode && !(0, tN.Bb)(NN.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== NN.name && "string" !== typeof NN.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== NN.disposition && (0, ON.p)(NN.disposition), void 0 !== NN.maximumPacketCount && (!Number.isInteger(NN.maximumPacketCount) || NN.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== NN.bitrate && (!Number.isFinite(NN.bitrate) || NN.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== NN.averageBitrate && (!Number.isFinite(NN.averageBitrate) || NN.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== NN.group && !(NN.group instanceof hN) && (!Array.isArray(NN.group) || NN.group.some((NN => !(NN instanceof hN))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class XN extends tN.h {
      get target() {
        const NN = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(NN);
        const nN = this._getRootTarget();
        if ((0, tN.Lb)(nN)) throw new TypeError(NN);
        return nN
      }
      constructor(NN) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new hN, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new tN.e, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !NN || "object" !== typeof NN) throw new TypeError("options must be an object.");
        if (!(NN.format instanceof VN.j)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(NN.target instanceof KN.k || NN.target instanceof KN.i)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (NN.target instanceof KN.k && this._rememberTarget(NN.target), void 0 !== NN.initTarget && !(NN.initTarget instanceof KN.k) && "function" !== typeof NN.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== NN.onFinalize && "function" !== typeof NN.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = NN.format, this.Ur = NN.target, this._onFinalize = NN.onFinalize ?? null, this._initTarget = NN.initTarget ?? null, this._initTarget instanceof KN.k && this._rememberTarget(this._initTarget), this._muxer = NN.format._createMuxer(this)
      }
      _getTargetValidated(NN) {
        (0, tN.G)(this.Ur instanceof KN.i);
        const nN = this.Ur.getTarget(NN),
          eN = NN => {
            if (!(NN instanceof KN.k)) throw new TypeError("getTarget must return a Target.");
            return NN
          };
        return (0, tN.Lb)(nN) ? nN.then(eN) : eN(nN)
      }
      async _getTarget(NN) {
        (0, tN.G)(this.Ur instanceof KN.i);
        const nN = await this._getTargetValidated(NN);
        return this._emit("target", {
          target: nN,
          request: NN,
          isRoot: NN.isRoot
        }), "canceled" === this.state ? await nN._close() : this._rememberTarget(nN), nN
      }
      _rememberTarget(NN) {
        this._unfinalizedTargets.add(NN), NN.on("finalized", (() => this._unfinalizedTargets.delete(NN)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, tN.G)(null !== this._initTarget), this._initTarget instanceof KN.k) return this._initTarget;
        const NN = await this._initTarget();
        return "canceled" === this.state ? await NN._close() : this._rememberTarget(NN), NN
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Ur instanceof KN.k) return this._emit("target", {
          target: this.Ur,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Ur, this.Ur;
        const NN = {
            path: this.Ur.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          nN = this._getTargetValidated(NN),
          eN = nN => ("canceled" === this.state ? nN._close() : this._rememberTarget(nN), this._emit("target", {
            target: nN,
            request: NN,
            isRoot: !0
          }), this._rootTarget = nN, nN);
        return (0, tN.Lb)(nN) ? this._rootTargetPromise = nN.then(eN) : eN(nN)
      }
      _getRootWriter(NN) {
        return this._rootWriterPromise ??= (async () => {
          const nN = await this._getRootTarget(),
            eN = new HN.c(nN, "boolean" === typeof NN ? NN : NN(nN));
          return eN.start(), eN
        })()
      }
      addVideoTrack(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(NN instanceof uN.t)) throw new TypeError("source must be a VideoSource.");
        if (RN(nN), void 0 !== nN.rotation && ![0, 90, 180, 270].includes(nN.rotation)) throw new TypeError(`Invalid video rotation: ${nN.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== nN.flip && "boolean" !== typeof nN.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== nN.transformationMatrix && (!Array.isArray(nN.transformationMatrix) || 9 !== nN.transformationMatrix.length || !nN.transformationMatrix.every((NN => Number.isFinite(NN))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== nN.frameRate && (!Number.isFinite(nN.frameRate) || nN.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${nN.frameRate}. Must be a positive number.`);
        if (void 0 !== nN.hasOnlyKeyPackets && "boolean" !== typeof nN.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== nN.canBeTransparent && "boolean" !== typeof nN.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== nN.decoderConfig && (0, rN.Y)({
            decoderConfig: nN.decoderConfig
          }, NN._codec), void 0 !== nN.primingPacket) {
          if (!(nN.primingPacket instanceof fN.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === nN.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const eN = {
          ...nN
        };
        return eN.group ??= this.defaultTrackGroup, this._addTrack(new BN(this.tracks.length + 1, this, NN, eN))
      }
      addAudioTrack(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(NN instanceof uN.e)) throw new TypeError("source must be an AudioSource.");
        if (RN(nN), void 0 !== nN.decoderConfig && (0, rN.S)({
            decoderConfig: nN.decoderConfig
          }, NN._codec), void 0 !== nN.primingPacket) {
          if (!(nN.primingPacket instanceof fN.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === nN.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const eN = {
          ...nN
        };
        return eN.group ??= this.defaultTrackGroup, this._addTrack(new jN(this.tracks.length + 1, this, NN, eN))
      }
      addSubtitleTrack(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(NN instanceof uN.p)) throw new TypeError("source must be a SubtitleSource.");
        RN(nN);
        const eN = {
          ...nN
        };
        return eN.group ??= this.defaultTrackGroup, this._addTrack(new TN(this.tracks.length + 1, this, NN, eN))
      }
      setMetadataTags(NN) {
        if ((0, ON.n)(NN), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = NN
      }
      _addTrack(NN) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (NN.source._connectedTrack) throw new Error("Source is already used for a track.");
        const nN = this.format.getSupportedTrackCounts(),
          eN = this.tracks.reduce(((nN, eN) => nN + (eN.type === NN.type ? 1 : 0)), 0),
          tN = nN[NN.type].max;
        if (eN === tN) throw new Error(0 === tN ? `${this.format._name} does not support ${NN.type} tracks.` : `${this.format._name} does not support more than ${tN} ${NN.type} track` + (1 === tN ? "" : "s") + ".");
        const ON = nN.total.max;
        if (this.tracks.length === ON) throw new Error(`${this.format._name} does not support more than ${ON} tracks` + (1 === ON ? "" : "s") + " in total.");
        if (NN.isVideoTrack()) {
          const nN = this.format.getSupportedVideoCodecs();
          if (0 === nN.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(NN.source._codec));
          if (!nN.includes(NN.source._codec)) throw new Error(`Codec '${NN.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${nN.map((NN=>`'${NN}'`)).join(", ")}.` + this.format._codecUnsupportedHint(NN.source._codec))
        } else if (NN.isAudioTrack()) {
          const nN = this.format.getSupportedAudioCodecs();
          if (0 === nN.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(NN.source._codec));
          if (!nN.includes(NN.source._codec)) throw new Error(`Codec '${NN.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${nN.map((NN=>`'${NN}'`)).join(", ")}.` + this.format._codecUnsupportedHint(NN.source._codec))
        } else if (NN.isSubtitleTrack()) {
          const nN = this.format.getSupportedSubtitleCodecs();
          if (0 === nN.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(NN.source._codec));
          if (!nN.includes(NN.source._codec)) throw new Error(`Codec '${NN.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${nN.map((NN=>`'${NN}'`)).join(", ")}.` + this.format._codecUnsupportedHint(NN.source._codec))
        }
        return this.tracks.push(NN), NN.source._connectedTrack = NN, NN
      }
      hasEnoughTracks() {
        const NN = this.format.getSupportedTrackCounts();
        for (const eN of dN) {
          if (this.tracks.reduce(((NN, nN) => NN + (nN.type === eN ? 1 : 0)), 0) < NN[eN].min) return !1
        }
        const nN = NN.total.min;
        return !(this.tracks.length < nN)
      }
      async start() {
        const NN = this.format.getSupportedTrackCounts();
        for (const eN of dN) {
          const nN = this.tracks.reduce(((NN, nN) => NN + (nN.type === eN ? 1 : 0)), 0),
            tN = NN[eN].min;
          if (nN < tN) throw new Error(tN === NN[eN].max ? `${this.format._name} requires exactly ${tN} ${eN} track${1===tN?"":"s"}.` : `${this.format._name} requires at least ${tN} ${eN} track${1===tN?"":"s"}.`)
        }
        const nN = NN.total.min;
        if (this.tracks.length < nN) throw new Error(nN === NN.total.max ? `${this.format._name} requires exactly ${nN} track` + (1 === nN ? "" : "s") + "." : `${this.format._name} requires at least ${nN} track` + (1 === nN ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (FN.c._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const NN = this._mutex.acquire();
          try {
            await this._muxer.start();
            const NN = this.tracks.map((NN => NN.source._start()));
            await Promise.all(NN)
          } finally {
            (await NN)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const NN = await this._mutex.acquire();
          try {
            const NN = this.tracks.map((NN => NN.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(NN), await Promise.all([...this._unfinalizedTargets].map((NN => NN._close()))), this._unfinalizedTargets.clear()
          } finally {
            NN()
          }
        })() : void("finalized" === this.state && FN.c._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (FN.c._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const NN = await this._mutex.acquire();
          try {
            const NN = this.tracks.map((NN => NN.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(NN), await this._muxer.finalize(), this._rootWriterPromise) {
              const NN = await this._rootWriterPromise;
              NN.finalized || (await NN.flush(), await NN.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (nN) {
            throw this.state = "canceled", nN
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((NN => NN._close().catch((() => {}))))), this._unfinalizedTargets.clear(), NN()
          }
        })()
      }
    }
  },
  44421: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      d: () => ON
    });
    var tN = eN(44351);
    const ON = new Uint8Array(0);
    class VN {
      constructor(NN, nN, eN, tN) {
        let VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          uN = arguments.length > 5 ? arguments[5] : void 0,
          KN = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = NN, this.type = nN, this.timestamp = eN, this.duration = tN, this.sequenceNumber = VN, NN === ON && void 0 === uN) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === uN && (uN = NN.byteLength), !(NN instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== nN && "delta" !== nN) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(eN)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(tN) || tN < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(VN)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(uN) || uN < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== KN && ("object" !== typeof KN || !KN)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== KN?.alpha && !(KN.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== KN?.alphaByteLength && (!Number.isInteger(KN.alphaByteLength) || KN.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = uN, this.sideData = KN ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === ON
      }
      get microsecondTimestamp() {
        return Math.trunc(tN.p * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(tN.p * this.duration)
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
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: NN,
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
      static fromEncodedChunk(NN, nN) {
        if (!(NN instanceof EncodedVideoChunk || NN instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const eN = new Uint8Array(NN.byteLength);
        return NN.copyTo(eN), new VN(eN, NN.type, NN.timestamp / 1e6, (NN.duration ?? 0) / 1e6, void 0, void 0, nN)
      }
      clone(NN) {
        if (void 0 !== NN && ("object" !== typeof NN || null === NN)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== NN?.data && !(NN.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== NN?.type && "key" !== NN.type && "delta" !== NN.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== NN?.timestamp && !Number.isFinite(NN.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== NN?.duration && !Number.isFinite(NN.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== NN?.sequenceNumber && !Number.isFinite(NN.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== NN?.sideData && ("object" !== typeof NN.sideData || null === NN.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new VN(NN?.data ?? this.data, NN?.type ?? this.type, NN?.timestamp ?? this.timestamp, NN?.duration ?? this.duration, NN?.sequenceNumber ?? this.sequenceNumber, this.byteLength, NN?.sideData ?? this.sideData)
      }
    }
  },
  44428: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => yN,
      g: () => LN,
      h: () => kN,
      l: () => IN,
      n: () => gN
    });
    var tN = eN(44351),
      ON = eN(44385),
      VN = function(NN, nN, eN) {
        if (null !== nN && void 0 !== nN) {
          if ("object" !== typeof nN && "function" !== typeof nN) throw new TypeError("Object expected.");
          var tN, ON;
          if (eN) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            tN = nN[Symbol.asyncDispose]
          }
          if (void 0 === tN) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            tN = nN[Symbol.dispose], eN && (ON = tN)
          }
          if ("function" !== typeof tN) throw new TypeError("Object not disposable.");
          ON && (tN = function() {
            try {
              ON.call(this)
            } catch (NN) {
              return Promise.reject(NN)
            }
          }), NN.stack.push({
            value: nN,
            dispose: tN,
            async: eN
          })
        } else eN && NN.stack.push({
          async: !0
        });
        return nN
      },
      uN = function(NN) {
        return function(nN) {
          function eN(eN) {
            nN.error = nN.hasError ? new NN(eN, nN.error, "An error was suppressed during disposal.") : eN, nN.hasError = !0
          }
          var tN, ON = 0;
          return function NN() {
            for (; tN = nN.stack.pop();) try {
              if (!tN.async && 1 === ON) return ON = 0, nN.stack.push(tN), Promise.resolve().then(NN);
              if (tN.dispose) {
                var VN = tN.dispose.call(tN.value);
                if (tN.async) return ON |= 2, Promise.resolve(VN).then(NN, (function(nN) {
                  return eN(nN), NN()
                }))
              } else ON |= 1
            } catch (uN) {
              eN(uN)
            }
            if (1 === ON) return nN.hasError ? Promise.reject(nN.error) : Promise.resolve();
            if (nN.hasError) throw nN.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(NN, nN, eN) {
        var tN = new Error(eN);
        return tN.name = "SuppressedError", tN.error = NN, tN.suppressed = nN, tN
      });
    (0, tN.kc)();
    let KN = -1 / 0,
      HN = -1 / 0,
      FN = null;
    "undefined" !== typeof FinalizationRegistry && (FN = new FinalizationRegistry((NN => {
      const nN = performance.now();
      "video" === NN.type ? (nN - KN >= 1e3 && (ON.c._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), KN = nN), "undefined" !== typeof VideoFrame && NN.data instanceof VideoFrame && NN.data.close()) : (nN - HN >= 1e3 && (ON.c._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), HN = nN), "undefined" !== typeof AudioData && NN.data instanceof AudioData && NN.data.close())
    })));
    class fN {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const rN = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      dN = new Set(rN);
    class LN {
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
        return Math.trunc(tN.p * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(tN.p * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(NN, nN) {
        if (this._closed = !1, NN instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && NN instanceof SharedArrayBuffer || ArrayBuffer.isView(NN)) {
          if (!nN || "object" !== typeof nN) throw new TypeError("init must be an object.");
          if (void 0 === nN.format || !dN.has(nN.format)) throw new TypeError("init.format must be one of: " + rN.join(", "));
          if (!Number.isInteger(nN.codedWidth) || nN.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(nN.codedHeight) || nN.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== nN.rotation && ![0, 90, 180, 270].includes(nN.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== nN.flip && "boolean" !== typeof nN.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(nN.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== nN.duration && (!Number.isFinite(nN.duration) || nN.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== nN.layout) {
            if (!Array.isArray(nN.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const NN of nN.layout) {
              if (!NN || "object" !== typeof NN || Array.isArray(NN)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(NN.offset) || NN.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(NN.stride) || NN.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== nN.visibleRect && (0, tN.jd)(nN.visibleRect, "init.visibleRect"), void 0 !== nN.displayWidth && (!Number.isInteger(nN.displayWidth) || nN.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== nN.displayHeight && (!Number.isInteger(nN.displayHeight) || nN.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== nN.displayWidth !== (void 0 !== nN.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = nN.format, this.rotation = nN.rotation ?? 0, this.flip = nN.flip ?? !1, this.timestamp = nN.timestamp, this.duration = nN.duration ?? 0;
          const eN = nN.layout ?? iN(nN.format, nN.codedWidth, nN.codedHeight);
          let ON = nN.colorSpace ?? null;
          null === ON && (ON = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: nN.visibleRect?.left ?? 0,
            top: nN.visibleRect?.top ?? 0,
            width: nN.visibleRect?.width ?? nN.codedWidth,
            height: nN.visibleRect?.height ?? nN.codedHeight
          }, void 0 !== nN.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? nN.displayWidth : nN.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? nN.displayHeight : nN.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = nN._doNotCopy ? (0, tN.ed)(NN) : (0, tN.ed)(NN).slice(), this._layout = eN, this.colorSpace = new RN(ON)
        } else if ("undefined" !== typeof VideoFrame && NN instanceof VideoFrame) {
          if (void 0 !== nN?.rotation && ![0, 90, 180, 270].includes(nN.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== nN?.flip && "boolean" !== typeof nN.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== nN?.timestamp && !Number.isFinite(nN?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== nN?.duration && (!Number.isFinite(nN.duration) || nN.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== nN?.visibleRect && (0, tN.jd)(nN.visibleRect, "init.visibleRect"), this._data = NN, this._layout = null, this.format = NN.format, this.visibleRect = {
            left: NN.visibleRect?.x ?? 0,
            top: NN.visibleRect?.y ?? 0,
            width: NN.visibleRect?.width ?? NN.codedWidth,
            height: NN.visibleRect?.height ?? NN.codedHeight
          }, this.rotation = nN?.rotation ?? 0, this.flip = nN?.flip ?? !1, this.squarePixelWidth = NN.displayWidth, this.squarePixelHeight = NN.displayHeight, this.timestamp = nN?.timestamp ?? NN.timestamp / 1e6, this.duration = nN?.duration ?? (NN.duration ?? 0) / 1e6, this.colorSpace = new RN(NN.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && NN instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && NN instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && NN instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && NN instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && NN instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && NN instanceof OffscreenCanvas) {
          if (!nN || "object" !== typeof nN) throw new TypeError("init must be an object.");
          if (void 0 !== nN.rotation && ![0, 90, 180, 270].includes(nN.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== nN.flip && "boolean" !== typeof nN.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(nN.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== nN.duration && (!Number.isFinite(nN.duration) || nN.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== nN.visibleRect && (0, tN.jd)(nN.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new LN(new VideoFrame(NN, {
            timestamp: Math.trunc(nN.timestamp * tN.p),
            duration: Math.trunc((nN.duration ?? 0) * tN.p) || void 0,
            visibleRect: nN.visibleRect && {
              x: nN.visibleRect.left,
              y: nN.visibleRect.top,
              width: nN.visibleRect.width,
              height: nN.visibleRect.height
            }
          }), nN);
          let eN = 0,
            ON = 0;
          if ("naturalWidth" in NN ? (eN = NN.naturalWidth, ON = NN.naturalHeight) : "videoWidth" in NN ? (eN = NN.videoWidth, ON = NN.videoHeight) : "width" in NN && (eN = Number(NN.width), ON = Number(NN.height)), !eN || !ON) throw new TypeError("Could not determine dimensions.");
          const VN = nN.visibleRect ?? {
              left: 0,
              top: 0,
              width: eN,
              height: ON
            },
            uN = new OffscreenCanvas(VN.width, VN.height),
            KN = uN.getContext("2d", {
              alpha: (0, tN.Ab)(),
              willReadFrequently: !0
            });
          if (!KN) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          KN.drawImage(NN, -VN.left, -VN.top), this._data = uN, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: VN.width,
            height: VN.height
          }, this.squarePixelWidth = VN.width, this.squarePixelHeight = VN.height, this.rotation = nN.rotation ?? 0, this.flip = nN.flip ?? !1, this.timestamp = nN.timestamp, this.duration = nN.duration ?? 0, this.colorSpace = new RN({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(NN instanceof fN)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!nN || "object" !== typeof nN) throw new TypeError("init must be an object.");
          if (void 0 !== nN.rotation && ![0, 90, 180, 270].includes(nN.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== nN.flip && "boolean" !== typeof nN.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(nN.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== nN.duration && (!Number.isFinite(nN.duration) || nN.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = NN, NN._referenceCount++, this.format = NN.getFormat(), null !== this.format && !rN.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: NN.getCodedWidth(),
              height: NN.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = NN.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = NN.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = nN.rotation ?? 0, this.flip = nN.flip ?? !1, this.timestamp = nN.timestamp, this.duration = nN.duration ?? 0, this.colorSpace = NN.getColorSpace()
        }
        this.encodeOptions = nN?.encodeOptions ?? {}, this.pixelAspectRatio = (0, tN.Xc)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), FN?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, tN.G)(null !== this._data), this._data instanceof fN ? new LN(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : XN(this._data) ? new LN(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, tN.G)(this._layout), new LN(this._data, {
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
        })) : new LN(this._data, {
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
        this._closed || (FN?.unregister(this), this._data instanceof fN ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : XN(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (JN(NN), this._closed) throw new Error("VideoSample is closed.");
        if (null == (NN.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (XN(this._data)) return this._data.allocationSize(NN);
        return ZN(this, NN).allocationSize
      }
      async copyTo(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, tN.tb)(NN)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (JN(nN), this._closed) throw new Error("VideoSample is closed.");
        if (null == (nN.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, tN.G)(null !== this._data), XN(this._data)) return this._data.copyTo(NN, nN);
        if (nN.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(nN.format)) {
          if (!(this._data instanceof fN)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const eN = this.toVideoFrame(),
              tN = await eN.copyTo(NN, nN);
            return eN.close(), tN
          } {
            const eN = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const tN = VN(eN, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, nN.colorSpace ?? "srgb"), !1);
              if (!(tN instanceof LN)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(tN.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${tN.format}' instead.`);
              return await tN.copyTo(NN, nN)
            } catch (dN) {
              eN.error = dN, eN.hasError = !0
            } finally {
              uN(eN)
            }
          }
        }
        const eN = ZN(this, nN);
        (0, tN.G)(this.format);
        const ON = (0, tN.ed)(NN);
        if (ON.byteLength < eN.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${eN.allocationSize}, Available: ${ON.byteLength}`);
        const KN = wN(this.format);
        let HN;
        if (this._data instanceof fN) {
          let NN = this._data.getDataPlanes();
          if ((0, tN.Lb)(NN) && (NN = await NN), !Array.isArray(NN) || NN.some((NN => !(NN.data instanceof Uint8Array) || !Number.isInteger(NN.stride) || NN.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          HN = NN
        } else if (this._data instanceof Uint8Array)(0, tN.G)(this._layout), (0, tN.G)(this._layout.length === KN.length), HN = this._layout.map(((NN, nN) => {
          const eN = Math.ceil(this.codedHeight / KN[nN].heightDivisor);
          return {
            data: this._data.subarray(NN.offset, NN.offset + NN.stride * eN),
            stride: NN.stride
          }
        }));
        else {
          const NN = this._data.getContext("2d");
          (0, tN.G)(NN);
          const nN = NN.getImageData(0, 0, this.codedWidth, this.codedHeight);
          HN = [{
            data: (0, tN.ed)(nN.data),
            stride: 4 * this.codedWidth
          }]
        }
        const FN = [],
          rN = KN.length;
        for (let tN = 0; tN < rN; tN++) {
          const NN = eN.computedLayouts[tN],
            nN = HN[tN].stride,
            VN = HN[tN].data;
          let uN = NN.sourceTop * nN;
          uN += NN.sourceLeftBytes;
          let KN = NN.destinationOffset;
          const fN = NN.sourceWidthBytes,
            rN = {
              offset: KN,
              stride: NN.destinationStride
            };
          for (let eN = 0; eN < NN.sourceHeight; eN++) {
            if (uN + fN > VN.byteLength) throw new Error("Source buffer OOB read.");
            if (KN + fN > ON.byteLength) throw new Error("Destination buffer OOB write.");
            const eN = VN.subarray(uN, uN + fN);
            ON.set(eN, KN), uN += nN, KN += NN.destinationStride
          }
          FN.push(rN)
        }
        if (void 0 !== nN.format) {
          const NN = this.format.startsWith("RGB") !== nN.format.startsWith("RGB"),
            tN = this.format.includes("X") && nN.format.includes("A");
          if (NN || tN)
            for (let nN = 0; nN < eN.allocationSize; nN += 4) {
              if (NN) {
                const NN = ON[nN],
                  eN = ON[nN + 2];
                ON[nN] = eN, ON[nN + 2] = NN
              }
              tN && (ON[nN + 3] = 255)
            }
        }
        return FN
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, tN.G)(null !== this._data), this._data instanceof fN) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const NN = this._data.getDataPlanes();
          if ((0, tN.Lb)(NN)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const nN = NN.reduce(((NN, nN) => NN + nN.data.byteLength), 0),
            eN = new Uint8Array(nN);
          let ON = 0;
          const VN = [];
          for (const tN of NN) eN.set(tN.data, ON), VN.push(ON), ON += tN.data.byteLength;
          return new VideoFrame(eN, {
            format: this.format,
            layout: NN.map(((NN, nN) => ({
              offset: VN[nN],
              stride: NN.stride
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
        return XN(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, tN.G)(this._layout), new VideoFrame(this._data, {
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
      draw(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        let FN = 0,
          fN = 0,
          rN = this.displayWidth,
          dN = this.displayHeight,
          LN = 0,
          BN = 0,
          jN = this.displayWidth,
          TN = this.displayHeight;
        if (void 0 !== VN ? (FN = nN, fN = eN, rN = tN, dN = ON, LN = VN, BN = uN, void 0 !== KN ? (jN = KN, TN = HN) : (jN = rN, TN = dN)) : (LN = nN, BN = eN, void 0 !== tN && (jN = tN, TN = ON)), !("undefined" !== typeof CanvasRenderingContext2D && NN instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && NN instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(FN)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(fN)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(rN) || rN < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(dN) || dN < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(LN)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(BN)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(jN) || jN < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(TN) || TN < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: FN,
          sy: fN,
          sWidth: rN,
          sHeight: dN
        } = this._unmapSourceRegion(FN, fN, rN, dN, this.rotation, this.flip));
        const hN = this.toCanvasImageSource();
        NN.save();
        const RN = LN + jN / 2,
          XN = BN + TN / 2;
        NN.translate(RN, XN), this.flip && NN.scale(-1, 1), NN.rotate(this.rotation * Math.PI / 180);
        const YN = this.rotation % 180 === 0 ? 1 : jN / TN;
        NN.scale(1 / YN, YN), NN.drawImage(hN, FN, fN, rN, dN, -jN / 2, -TN / 2, jN, TN), NN.restore()
      }
      drawWithFit(NN, nN) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && NN instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && NN instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!nN || "object" !== typeof nN) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(nN.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== nN.rotation && ![0, 90, 180, 270].includes(nN.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== nN.flip && "boolean" !== typeof nN.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== nN.crop && gN(nN.crop, "options.");
        const eN = NN.canvas.width,
          tN = NN.canvas.height,
          ON = nN.rotation ?? this.rotation,
          VN = nN.flip ?? this.flip,
          [uN, KN] = ON % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let HN, FN, fN, rN, dN = nN.crop;
        dN && (dN = YN(dN, uN, KN));
        const {
          sx: LN,
          sy: BN,
          sWidth: jN,
          sHeight: TN
        } = this._unmapSourceRegion(nN.crop?.left ?? 0, nN.crop?.top ?? 0, nN.crop?.width ?? uN, nN.crop?.height ?? KN, ON, VN);
        if ("fill" === nN.fit) HN = 0, FN = 0, fN = eN, rN = tN;
        else {
          const [NN, ON] = nN.crop ? [nN.crop.width, nN.crop.height] : [uN, KN], VN = "contain" === nN.fit ? Math.min(eN / NN, tN / ON) : Math.max(eN / NN, tN / ON);
          fN = NN * VN, rN = ON * VN, HN = (eN - fN) / 2, FN = (tN - rN) / 2
        }
        NN.save();
        const hN = ON % 180 === 0 ? 1 : fN / rN;
        NN.translate(eN / 2, tN / 2), VN && NN.scale(-1, 1), NN.rotate(ON * Math.PI / 180), NN.scale(1 / hN, hN), NN.translate(-eN / 2, -tN / 2), NN.drawImage(this.toCanvasImageSource(), LN, BN, jN, TN, HN, FN, fN, rN), NN.restore()
      }
      _unmapSourceRegion(NN, nN, eN, tN, ON, VN) {
        if (VN) {
          NN = (ON % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - NN - eN
        }
        return 90 === ON ? [NN, nN, eN, tN] = [nN, this.squarePixelHeight - NN - eN, tN, eN] : 180 === ON ? [NN, nN] = [this.squarePixelWidth - NN - eN, this.squarePixelHeight - nN - tN] : 270 === ON && ([NN, nN, eN, tN] = [this.squarePixelWidth - nN - tN, NN, tN, eN]), {
          sx: NN,
          sy: nN,
          sWidth: eN,
          sHeight: tN
        }
      }
      _drawWithFitAndMipmapping(NN, nN, eN) {
        const tN = NN.width,
          ON = NN.height,
          [VN, uN] = eN.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          KN = eN.crop ? eN.crop.width : VN,
          HN = eN.crop ? eN.crop.height : uN;
        let FN = 0;
        2 * tN < KN && 2 * ON < HN && (FN = Math.floor(Math.log2(Math.min(KN / tN, HN / ON))));
        const fN = tN * 2 ** FN,
          rN = ON * 2 ** FN,
          {
            canvas: dN,
            context: LN,
            isNew: BN
          } = FN > 0 ? hN(fN, rN) : {
            canvas: NN,
            context: nN,
            isNew: eN.targetIsFresh
          };
        LN.imageSmoothingQuality = "high", eN.fillBlack ? (LN.fillStyle = "black", LN.fillRect(0, 0, fN, rN)) : BN || LN.clearRect(0, 0, fN, rN), this.drawWithFit(LN, {
          fit: eN.fit,
          rotation: eN.rotation,
          flip: eN.flip,
          crop: eN.crop
        }), LN.globalCompositeOperation = "copy";
        for (let jN = FN; jN > 1; jN--) {
          const NN = tN * 2 ** jN,
            nN = ON * 2 ** jN;
          LN.drawImage(dN, 0, 0, NN, nN, 0, 0, NN / 2, nN / 2)
        }
        LN.globalCompositeOperation = "source-over", FN > 0 && (nN.imageSmoothingQuality = "high", nN.globalCompositeOperation = "copy", nN.drawImage(dN, 0, 0, 2 * tN, 2 * ON, 0, 0, tN, ON), nN.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, tN.G)(null !== this._data), this._data instanceof fN || this._data instanceof Uint8Array) {
          const NN = this.toVideoFrame();
          return queueMicrotask((() => NN.close())), NN
        }
        return this._data
      }
      async transform(NN) {
        if (!NN || "object" !== typeof NN) throw new TypeError("options must be an object.");
        if (void 0 !== NN.width && (!Number.isInteger(NN.width) || NN.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== NN.height && (!Number.isInteger(NN.height) || NN.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== NN.roundDimensionsTo && (!Number.isInteger(NN.roundDimensionsTo) || NN.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== NN.fit && !["fill", "contain", "cover"].includes(NN.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== NN.width && void 0 !== NN.height && void 0 === NN.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== NN.rotate && ![0, 90, 180, 270].includes(NN.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== NN.flip && "boolean" !== typeof NN.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== NN.crop && gN(NN.crop, "options."), void 0 !== NN.alpha && !["keep", "discard"].includes(NN.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: nN,
          flip: eN
        } = (0, tN.ab)(this.rotation, this.flip, NN.rotate ?? 0, NN.flip ?? !1), [ON, VN] = nN % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let uN = NN.crop;
        uN && (uN = YN(uN, ON, VN));
        const KN = uN ? uN.width : ON,
          HN = uN ? uN.height : VN,
          FN = KN / HN;
        let fN, rN;
        void 0 !== NN.width && void 0 === NN.height ? (fN = NN.width, rN = fN / FN) : void 0 === NN.width && void 0 !== NN.height ? (rN = NN.height, fN = rN * FN) : void 0 !== NN.width && void 0 !== NN.height ? (fN = NN.width, rN = NN.height) : (fN = KN, rN = HN), fN = (0, tN.Hc)(fN, NN.roundDimensionsTo ?? 1), rN = (0, tN.Hc)(rN, NN.roundDimensionsTo ?? 1);
        const dN = {
          width: fN,
          height: rN,
          fit: NN.fit ?? "fill",
          rotation: nN,
          flip: eN,
          crop: uN ?? {
            left: 0,
            top: 0,
            width: ON,
            height: VN
          },
          alpha: NN.alpha ?? "keep"
        };
        for (const LN of BN) {
          let NN = LN(this, dN);
          if ((0, tN.Lb)(NN) && (NN = await NN), null !== NN) return NN
        }
        const {
          canvas: jN,
          context: TN,
          isNew: RN
        } = hN(dN.width, dN.height);
        return this._drawWithFitAndMipmapping(jN, TN, {
          fit: dN.fit,
          rotation: dN.rotation,
          flip: dN.flip,
          crop: dN.crop,
          targetIsFresh: RN,
          fillBlack: "discard" === dN.alpha
        }), new LN(jN, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(NN) {
        if (![0, 90, 180, 270].includes(NN)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = NN
      }
      setFlip(NN) {
        if ("boolean" !== typeof NN) throw new TypeError("newFlip must be a boolean.");
        this.flip = NN
      }
      setTimestamp(NN) {
        if (!Number.isFinite(NN)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = NN
      }
      setDuration(NN) {
        if (!Number.isFinite(NN) || NN < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = NN
      }
      setEncodeOptions(NN) {
        if (!NN || "object" !== typeof NN) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = NN
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const BN = [],
      jN = [];
    let TN = 0;
    const hN = (NN, nN) => {
      for (const tN of jN)
        if (tN.canvas.width === NN && tN.canvas.height === nN) return tN.age = TN++, {
          canvas: tN.canvas,
          context: tN.context,
          isNew: !1
        };
      let eN;
      if ("undefined" !== typeof OffscreenCanvas) eN = new OffscreenCanvas(NN, nN);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        eN = document.createElement("canvas"), eN.width = NN, eN.height = nN
      }
      const ON = eN.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!ON) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return jN.length >= 3 && jN.splice((0, tN.z)(jN, (NN => NN.age)), 1), jN.push({
        canvas: eN,
        context: ON,
        age: TN++
      }), {
        canvas: eN,
        context: ON,
        isNew: !0
      }
    };
    class RN {
      constructor(NN) {
        if (void 0 !== NN) {
          if (!NN || "object" !== typeof NN) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const nN = Object.keys(tN.f);
          if (null != NN.primaries && !nN.includes(NN.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${nN.join(", ")}.`);
          const eN = Object.keys(tN.r);
          if (null != NN.transfer && !eN.includes(NN.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${eN.join(", ")}.`);
          const ON = Object.keys(tN.k);
          if (null != NN.matrix && !ON.includes(NN.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${ON.join(", ")}.`);
          if (null != NN.fullRange && "boolean" !== typeof NN.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = NN?.primaries ?? null, this.transfer = NN?.transfer ?? null, this.matrix = NN?.matrix ?? null, this.fullRange = NN?.fullRange ?? null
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
    const XN = NN => "undefined" !== typeof VideoFrame && NN instanceof VideoFrame,
      YN = (NN, nN, eN) => {
        const ON = Math.min(NN.left, nN),
          VN = Math.min(NN.top, eN),
          uN = Math.min(NN.width, nN - ON),
          KN = Math.min(NN.height, eN - VN);
        return (0, tN.G)(uN >= 0), (0, tN.G)(KN >= 0), {
          left: ON,
          top: VN,
          width: uN,
          height: KN
        }
      },
      gN = (NN, nN) => {
        if (!NN || "object" !== typeof NN) throw new TypeError(nN + "crop, when provided, must be an object.");
        if (!Number.isInteger(NN.left) || NN.left < 0) throw new TypeError(nN + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(NN.top) || NN.top < 0) throw new TypeError(nN + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(NN.width) || NN.width < 0) throw new TypeError(nN + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(NN.height) || NN.height < 0) throw new TypeError(nN + "crop.height must be a non-negative integer.")
      },
      JN = NN => {
        if (!NN || "object" !== typeof NN) throw new TypeError("options must be an object.");
        if (void 0 !== NN.colorSpace && !["display-p3", "srgb"].includes(NN.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== NN.format && "string" !== typeof NN.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== NN.layout) {
          if (!Array.isArray(NN.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const nN of NN.layout) {
            if (!nN || "object" !== typeof nN) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(nN.offset) || nN.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(nN.stride) || nN.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== NN.rect) {
          if (!NN.rect || "object" !== typeof NN.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== NN.rect.x && (!Number.isInteger(NN.rect.x) || NN.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== NN.rect.y && (!Number.isInteger(NN.rect.y) || NN.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== NN.rect.width && (!Number.isInteger(NN.rect.width) || NN.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== NN.rect.height && (!Number.isInteger(NN.rect.height) || NN.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      iN = (NN, nN, eN) => {
        const tN = wN(NN),
          ON = [];
        let VN = 0;
        for (const uN of tN) {
          const NN = Math.ceil(nN / uN.widthDivisor),
            tN = Math.ceil(eN / uN.heightDivisor),
            KN = NN * uN.sampleBytes,
            HN = KN * tN;
          ON.push({
            offset: VN,
            stride: KN
          }), VN += HN
        }
        return ON
      },
      wN = NN => {
        const nN = (NN, nN, eN, tN, ON) => {
          const VN = [{
            sampleBytes: NN,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: nN,
            widthDivisor: eN,
            heightDivisor: tN
          }, {
            sampleBytes: nN,
            widthDivisor: eN,
            heightDivisor: tN
          }];
          return ON && VN.push({
            sampleBytes: NN,
            widthDivisor: 1,
            heightDivisor: 1
          }), VN
        };
        switch (NN) {
          case "I420":
            return nN(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return nN(2, 2, 2, 2, !1);
          case "I420A":
            return nN(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return nN(2, 2, 2, 2, !0);
          case "I422":
            return nN(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return nN(2, 2, 2, 1, !1);
          case "I422A":
            return nN(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return nN(2, 2, 2, 1, !0);
          case "I444":
            return nN(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return nN(2, 2, 1, 1, !1);
          case "I444A":
            return nN(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return nN(2, 2, 1, 1, !0);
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
            (0, tN.D)(NN), (0, tN.G)(!1)
        }
      },
      ZN = (NN, nN) => {
        const eN = {
            left: 0,
            top: 0,
            width: NN.codedWidth,
            height: NN.codedHeight
          },
          tN = nN.rect,
          ON = bN(eN, tN, NN.codedWidth, NN.codedHeight, NN.format),
          VN = nN.layout;
        let uN;
        if (nN.format && nN.format !== NN.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(nN.format)) throw new Error("NotSupportedError: Invalid destination format.");
          uN = nN.format
        } else uN = NN.format;
        return sN(ON, uN, VN)
      },
      bN = (NN, nN, eN, tN, ON) => {
        const VN = {
          ...NN
        };
        if (void 0 !== nN) {
          if (0 === nN.width || 0 === nN.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((nN.x || 0) + (nN.width || 0) > eN) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((nN.y || 0) + (nN.height || 0) > tN) throw new TypeError("visibleRect exceeds codedHeight.");
          VN.x = nN.x || 0, VN.y = nN.y || 0, VN.width = nN.width || 0, VN.height = nN.height || 0
        }
        if (!GN(ON, VN)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return VN
      },
      GN = (NN, nN) => {
        if (null === NN) return !0;
        const eN = wN(NN);
        for (let tN = 0; tN < eN.length; tN++) {
          const NN = eN[tN],
            ON = NN.widthDivisor,
            VN = NN.heightDivisor;
          if ((nN.x || 0) % ON !== 0) return !1;
          if ((nN.y || 0) % VN !== 0) return !1
        }
        return !0
      },
      sN = (NN, nN, eN) => {
        const tN = wN(nN),
          ON = tN.length;
        if (void 0 !== eN && eN.length !== ON) throw new TypeError(`Layout must have ${ON} planes.`);
        let VN = 0;
        const uN = [],
          KN = [];
        for (let HN = 0; HN < ON; HN++) {
          const nN = tN[HN],
            ON = nN.sampleBytes,
            FN = nN.widthDivisor,
            fN = nN.heightDivisor,
            rN = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (rN.sourceTop = Math.ceil(Math.trunc(NN.y || 0) / fN), rN.sourceHeight = Math.ceil(Math.trunc(NN.height || 0) / fN), rN.sourceLeftBytes = Math.floor(Math.trunc(NN.x || 0) / FN) * ON, rN.sourceWidthBytes = Math.floor(Math.trunc(NN.width || 0) / FN) * ON, void 0 !== eN) {
            const NN = eN[HN];
            if (NN.stride < rN.sourceWidthBytes) throw new TypeError(`Stride for plane ${HN} is too small.`);
            rN.destinationOffset = NN.offset, rN.destinationStride = NN.stride
          } else rN.destinationOffset = VN, rN.destinationStride = rN.sourceWidthBytes;
          const dN = rN.destinationStride * rN.sourceHeight + rN.destinationOffset;
          if (dN > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          KN.push(dN), VN = Math.max(VN, dN);
          for (let NN = 0; NN < HN; NN++) {
            const nN = uN[NN];
            if (!(KN[HN] <= nN.destinationOffset || KN[NN] <= rN.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          uN.push(rN)
        }
        return {
          allocationSize: VN,
          computedLayouts: uN
        }
      },
      cN = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class oN {
      constructor() {
        this._referenceCount = 0
      }
    }
    class yN {
      get microsecondTimestamp() {
        return Math.trunc(tN.p * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(tN.p * this.duration)
      }
      constructor(NN) {
        if (this._closed = !1, vN(NN)) {
          if (null === NN.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = NN, this.format = NN.format, this.sampleRate = NN.sampleRate, this.numberOfFrames = NN.numberOfFrames, this.numberOfChannels = NN.numberOfChannels, this.timestamp = NN.timestamp / 1e6, this.duration = NN.numberOfFrames / NN.sampleRate
        } else if (NN instanceof oN) {
          if (this._data = NN, NN._referenceCount++, this.format = NN.getFormat(), !cN.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = NN.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = NN.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = NN.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = NN.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!NN || "object" !== typeof NN) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!cN.has(NN.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(NN.sampleRate) || NN.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(NN.numberOfChannels) || 0 === NN.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(NN?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const nN = NN.data.byteLength / (CN(NN.format) * NN.numberOfChannels);
          if (!Number.isInteger(nN)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let eN;
          if (this.format = NN.format, this.sampleRate = NN.sampleRate, this.numberOfFrames = nN, this.numberOfChannels = NN.numberOfChannels, this.timestamp = NN.timestamp, this.duration = nN / NN.sampleRate, NN.data instanceof ArrayBuffer) eN = new Uint8Array(NN.data);
          else {
            if (!ArrayBuffer.isView(NN.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            eN = new Uint8Array(NN.data.buffer, NN.data.byteOffset, NN.data.byteLength)
          }
          const tN = this.numberOfFrames * this.numberOfChannels * CN(this.format);
          if (eN.byteLength < tN) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = eN
        }
        FN?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(NN) {
        if (!NN || "object" !== typeof NN) throw new TypeError("options must be an object.");
        if (!Number.isInteger(NN.planeIndex) || NN.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== NN.format && !cN.has(NN.format)) throw new TypeError("Invalid format.");
        if (void 0 !== NN.frameOffset && (!Number.isInteger(NN.frameOffset) || NN.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== NN.frameCount && (!Number.isInteger(NN.frameCount) || NN.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const nN = NN.format ?? this.format,
          eN = NN.frameOffset ?? 0;
        if (eN >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const tN = void 0 !== NN.frameCount ? NN.frameCount : this.numberOfFrames - eN;
        if (tN > this.numberOfFrames - eN) throw new RangeError("frameCount out of range");
        const ON = CN(nN),
          VN = MN(nN);
        if (VN && NN.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!VN && 0 !== NN.planeIndex) throw new RangeError("planeIndex out of range");
        return (VN ? tN : tN * this.numberOfChannels) * ON
      }
      copyTo(NN, nN) {
        if (!(0, tN.tb)(NN)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!nN || "object" !== typeof nN) throw new TypeError("options must be an object.");
        if (!Number.isInteger(nN.planeIndex) || nN.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== nN.format && !cN.has(nN.format)) throw new TypeError("Invalid format.");
        if (void 0 !== nN.frameOffset && (!Number.isInteger(nN.frameOffset) || nN.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== nN.frameCount && (!Number.isInteger(nN.frameCount) || nN.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: eN,
          frameCount: ON,
          frameOffset: VN
        } = nN;
        let {
          planeIndex: uN
        } = nN, KN = this.format;
        const HN = eN ?? this.format;
        if (!HN) throw new Error("Destination format not determined");
        const FN = this.numberOfFrames,
          fN = this.numberOfChannels,
          rN = VN ?? 0;
        if (rN >= FN) throw new RangeError("frameOffset out of range");
        const dN = void 0 !== ON ? ON : FN - rN;
        if (dN > FN - rN) throw new RangeError("frameCount out of range");
        const LN = CN(HN),
          BN = MN(HN);
        if (BN && uN >= fN) throw new RangeError("planeIndex out of range");
        if (!BN && 0 !== uN) throw new RangeError("planeIndex out of range");
        const jN = (BN ? dN : dN * fN) * LN;
        if (NN.byteLength < jN) throw new RangeError("Destination buffer is too small");
        const TN = (0, tN.cd)(NN),
          hN = pN(HN);
        if (vN(this._data)) {
          if ((0, tN.Tb)() && fN > 2 && HN !== KN) return void SN(this._data, TN, KN, HN, fN, uN, rN, dN);
          try {
            return void this._data.copyTo(NN, {
              planeIndex: uN,
              frameOffset: rN,
              frameCount: dN,
              format: HN
            })
          } catch (iN) {
            if ("f32-planar" === HN) throw iN;
            KN = "f32-planar"
          }
        }
        const RN = DN(KN),
          XN = CN(KN),
          YN = MN(KN);
        let gN;
        if (this._data instanceof oN) {
          const NN = NN => {
            const nN = this._data.getDataPlane(NN);
            if (!(nN instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const eN = FN * XN * (YN ? 1 : fN);
            if (nN.byteLength !== eN) throw new TypeError(`Data plane ${NN} has invalid size. Expected exactly ${eN} bytes, got ${nN.byteLength} bytes.`);
            return nN
          };
          if (YN)
            if (BN) gN = NN(uN), uN = 0;
            else {
              gN = new Uint8Array(FN * XN * fN);
              for (let nN = 0; nN < fN; nN++) {
                const eN = NN(nN);
                gN.set(eN, nN * FN * XN)
              }
            }
          else gN = NN(0)
        } else if (this._data instanceof Uint8Array) gN = this._data;
        else if ((0, tN.G)("f32-planar" === KN), BN) gN = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: uN
        })), this._data.copyTo(gN, {
          format: "f32-planar",
          planeIndex: uN
        }), uN = 0;
        else {
          gN = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * fN);
          for (let NN = 0; NN < fN; NN++) this._data.copyTo(gN.subarray(NN * FN * XN, (NN + 1) * FN * XN), {
            format: "f32-planar",
            planeIndex: NN
          })
        }
        const JN = (0, tN.cd)(gN);
        for (let tN = 0; tN < dN; tN++)
          if (BN) {
            let NN;
            NN = YN ? (uN * FN + (tN + rN)) * XN : ((tN + rN) * fN + uN) * XN;
            hN(TN, tN * LN, RN(JN, NN))
          } else
            for (let NN = 0; NN < fN; NN++) {
              let nN;
              nN = YN ? (NN * FN + (tN + rN)) * XN : ((tN + rN) * fN + NN) * XN;
              hN(TN, (tN * fN + NN) * LN, RN(JN, nN))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof oN) {
          const NN = new yN(this._data);
          return NN.setTimestamp(this.timestamp), NN
        }
        if (vN(this._data)) {
          const NN = new yN(this._data.clone());
          return NN.setTimestamp(this.timestamp), NN
        }
        return new yN({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(NN) || NN < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(nN) || nN < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (NN > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (nN > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (nN < NN) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const eN = nN - NN,
          tN = CN(this.format);
        let ON;
        if (MN(this.format)) {
          const nN = eN * tN;
          if (ON = new Uint8Array(nN * this.numberOfChannels), eN > 0)
            for (let tN = 0; tN < this.numberOfChannels; tN++) this.copyTo(ON.subarray(tN * nN, (tN + 1) * nN), {
              planeIndex: tN,
              format: this.format,
              frameOffset: NN,
              frameCount: eN
            })
        } else ON = new Uint8Array(eN * this.numberOfChannels * tN), eN > 0 && this.copyTo(ON, {
          planeIndex: 0,
          format: this.format,
          frameOffset: NN,
          frameCount: eN
        });
        return new yN({
          data: ON,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + NN / this.sampleRate
        })
      }
      close() {
        this._closed || (FN?.unregister(this), this._data instanceof oN ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : vN(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof oN ? this._createAudioDataFromData() : vN(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (MN(this.format)) {
          const NN = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            nN = new ArrayBuffer(NN * this.numberOfChannels);
          for (let eN = 0; eN < this.numberOfChannels; eN++) this.copyTo(new Uint8Array(nN, eN * NN, NN), {
            planeIndex: eN,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: nN
          })
        } {
          const NN = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(NN, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: NN
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const NN = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          nN = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let eN = 0; eN < this.numberOfChannels; eN++) this.copyTo(nN, {
          planeIndex: eN,
          format: "f32-planar"
        }), NN.copyToChannel(nN, eN);
        return NN
      }
      setTimestamp(NN) {
        if (!Number.isFinite(NN)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = NN
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(NN, nN) {
        if (!(NN instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const eN = NN.numberOfChannels,
          tN = NN.sampleRate,
          ON = NN.length,
          VN = Math.floor(24e4 / eN);
        let uN = 0,
          KN = ON;
        for (; KN > 0;) {
          const ON = Math.min(VN, KN),
            HN = new Float32Array(eN * ON);
          for (let nN = 0; nN < eN; nN++) NN.copyFromChannel(HN.subarray(nN * ON, (nN + 1) * ON), nN, uN);
          yield new yN({
            format: "f32-planar",
            sampleRate: tN,
            numberOfFrames: ON,
            numberOfChannels: eN,
            timestamp: nN + uN / tN,
            data: HN
          }), uN += ON, KN -= ON
        }
      }
      static fromAudioBuffer(NN, nN) {
        if (!(NN instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const eN = NN.numberOfChannels,
          tN = NN.sampleRate,
          ON = NN.length,
          VN = Math.floor(24e4 / eN);
        let uN = 0,
          KN = ON;
        const HN = [];
        for (; KN > 0;) {
          const ON = Math.min(VN, KN),
            FN = new Float32Array(eN * ON);
          for (let nN = 0; nN < eN; nN++) NN.copyFromChannel(FN.subarray(nN * ON, (nN + 1) * ON), nN, uN);
          const fN = new yN({
            format: "f32-planar",
            sampleRate: tN,
            numberOfFrames: ON,
            numberOfChannels: eN,
            timestamp: nN + uN / tN,
            data: FN
          });
          HN.push(fN), uN += ON, KN -= ON
        }
        return HN
      }
    }
    const CN = NN => {
        switch (NN) {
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
      MN = NN => {
        switch (NN) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      DN = NN => {
        switch (NN) {
          case "u8":
          case "u8-planar":
            return (NN, nN) => (NN.getUint8(nN) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (NN, nN) => NN.getInt16(nN, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (NN, nN) => NN.getInt32(nN, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (NN, nN) => NN.getFloat32(nN, !0)
        }
      },
      pN = NN => {
        switch (NN) {
          case "u8":
          case "u8-planar":
            return (NN, nN, eN) => NN.setUint8(nN, (0, tN.T)(Math.round(128 * eN) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (NN, nN, eN) => NN.setInt16(nN, (0, tN.T)(Math.round(32768 * eN), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (NN, nN, eN) => NN.setInt32(nN, (0, tN.T)(Math.round(2147483648 * eN), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (NN, nN, eN) => NN.setFloat32(nN, eN, !0)
        }
      },
      vN = NN => "undefined" !== typeof AudioData && NN instanceof AudioData,
      IN = NN => {
        switch (NN) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return NN
        }
      },
      SN = (NN, nN, eN, ON, VN, uN, KN, HN) => {
        const FN = DN(eN),
          fN = pN(ON),
          rN = CN(eN),
          dN = CN(ON),
          LN = MN(eN);
        if (MN(ON))
          if (LN) {
            const ON = new ArrayBuffer(HN * rN),
              VN = (0, tN.cd)(ON);
            NN.copyTo(ON, {
              planeIndex: uN,
              frameOffset: KN,
              frameCount: HN,
              format: eN
            });
            for (let NN = 0; NN < HN; NN++) {
              fN(nN, NN * dN, FN(VN, NN * rN))
            }
          } else {
            const ON = new ArrayBuffer(HN * VN * rN),
              LN = (0, tN.cd)(ON);
            NN.copyTo(ON, {
              planeIndex: 0,
              frameOffset: KN,
              frameCount: HN,
              format: eN
            });
            for (let NN = 0; NN < HN; NN++) {
              fN(nN, NN * dN, FN(LN, (NN * VN + uN) * rN))
            }
          }
        else if (LN) {
          const ON = new ArrayBuffer(HN * rN),
            uN = (0, tN.cd)(ON);
          for (let tN = 0; tN < VN; tN++) {
            NN.copyTo(ON, {
              planeIndex: tN,
              frameOffset: KN,
              frameCount: HN,
              format: eN
            });
            for (let NN = 0; NN < HN; NN++) {
              fN(nN, (NN * VN + tN) * dN, FN(uN, NN * rN))
            }
          }
        } else {
          const ON = new ArrayBuffer(HN * VN * rN),
            uN = (0, tN.cd)(ON);
          NN.copyTo(ON, {
            planeIndex: 0,
            frameOffset: KN,
            frameCount: HN,
            format: eN
          });
          for (let NN = 0; NN < HN; NN++)
            for (let eN = 0; eN < VN; eN++) {
              const tN = NN * VN + eN;
              fN(nN, tN * dN, FN(uN, tN * rN))
            }
        }
      },
      kN = (NN, nN) => {
        const eN = NN.allocationSize({
            format: nN,
            planeIndex: 0
          }),
          tN = new ArrayBuffer(eN);
        return NN.copyTo(tN, {
          format: nN,
          planeIndex: 0
        }), new yN({
          data: tN,
          format: nN,
          numberOfChannels: NN.numberOfChannels,
          sampleRate: NN.sampleRate,
          timestamp: NN.timestamp,
          duration: NN.duration
        })
      }
  },
  44394: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN,
      e: () => FN,
      i: () => VN,
      m: () => HN
    });
    const tN = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      ON = /^WEBVTT(.|\n)*?\n{2}/,
      VN = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class uN {
      constructor(NN) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = NN
      }
      parse(NN) {
        let nN;
        if (NN = NN.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), tN.lastIndex = 0, !this.preambleText) {
          if (!ON.test(NN)) throw new Error("WebVTT preamble incorrect.");
          nN = tN.exec(NN);
          const eN = NN.slice(0, nN?.index ?? NN.length).trimEnd();
          if (!eN) throw new Error("No WebVTT preamble provided.");
          this.preambleText = eN, nN && (NN = NN.slice(nN.index), tN.lastIndex = 0)
        }
        for (; nN = tN.exec(NN);) {
          const eN = NN.slice(0, nN.index),
            ON = nN[1],
            VN = nN.index + nN[0].length,
            uN = NN.indexOf("\n", VN) + 1,
            KN = NN.slice(VN, uN).trim();
          let FN = NN.indexOf("\n\n", VN); - 1 === FN && (FN = NN.length);
          const fN = HN(nN[2]),
            rN = HN(nN[3]) - fN,
            dN = NN.slice(uN, FN).trim();
          NN = NN.slice(FN).trimStart(), tN.lastIndex = 0;
          const LN = {
              timestamp: fN / 1e3,
              duration: rN / 1e3,
              text: dN,
              identifier: ON,
              settings: KN,
              notes: eN
            },
            BN = {};
          this.preambleEmitted || (BN.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(LN, BN)
        }
      }
    }
    const KN = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      HN = NN => {
        const nN = KN.exec(NN);
        if (!nN) throw new Error("Expected match.");
        return 36e5 * Number(nN[1] || "0") + 6e4 * Number(nN[2]) + 1e3 * Number(nN[3]) + Number(nN[4])
      },
      FN = NN => {
        const nN = Math.floor(NN / 36e5),
          eN = Math.floor(NN % 36e5 / 6e4),
          tN = Math.floor(NN % 6e4 / 1e3),
          ON = NN % 1e3;
        return nN.toString().padStart(2, "0") + ":" + eN.toString().padStart(2, "0") + ":" + tN.toString().padStart(2, "0") + "." + ON.toString().padStart(3, "0")
      }
  },
  44409: (NN, nN, eN) => {
    var tN;
    eN.d(nN, {
      d: () => FN,
      f: () => fN,
      i: () => dN,
      k: () => uN
    });
    var ON = eN(44415),
      VN = eN(44351);
    "undefined" !== typeof(tN || (tN = eN.t(ON, 2))) && (tN || (tN = eN.t(ON, 2)));
    class uN extends VN.h {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(NN) {
        !1 !== this._monotonicity && (this._monotonicity = NN)
      }
      _dispatchWrite(NN, nN) {
        this.onwrite?.(NN, nN), this._emit("write", {
          start: NN,
          end: nN
        })
      }
      slice(NN) {
        if (!Number.isInteger(NN) || NN < 0) throw new TypeError("offset must be a non-negative integer.");
        return new rN(this, NN)
      }
    }
    const KN = 65536,
      HN = 2 ** 32;
    class FN extends uN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !NN || "object" !== typeof NN) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== NN.onFinalize && "function" !== typeof NN.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = NN, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(KN, {
            maxByteLength: HN
          })
        } catch {
          this._buffer = new ArrayBuffer(KN), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(KN);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(NN) {
        let nN = this._buffer.byteLength;
        for (; nN < NN;) nN *= 2;
        if (nN !== this._buffer.byteLength) {
          if (nN > HN) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(nN);
          else {
            const NN = new ArrayBuffer(nN),
              eN = new Uint8Array(NN);
            eN.set(this._bytes, 0), this._buffer = NN, this._bytes = eN
          }
        }
      }
      _start() {}
      _write(NN, nN) {
        this._ensureSize(nN + NN.byteLength), this._bytes.set(NN, nN), this._maxPos = Math.max(this._maxPos, nN + NN.byteLength), this._dispatchWrite(nN, nN + NN.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(NN, nN) {
        return this._bytes.slice(NN, nN)
      }
    }
    class fN extends uN {
      _start() {}
      _write(NN, nN) {
        this._dispatchWrite(nN, nN + NN.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class rN extends uN {
      constructor(NN, nN) {
        super(), this._baseTarget = NN, this._offset = nN
      }
      _start() {}
      _write(NN, nN) {
        this._baseTarget._write(NN, this._offset + nN), this._dispatchWrite(nN, nN + NN.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(NN) {
        super._setMonotonicity(NN), this._baseTarget._setMonotonicity(NN)
      }
    }
    class dN {
      constructor(NN, nN) {
        if (this.rootPath = NN, this.getTarget = nN, "string" !== typeof NN) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof nN) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  44387: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    const tN = "Mediabunny v1.61.3"
  },
  44403: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON
    });
    var tN = eN(44351);
    class ON {
      constructor(NN, nN) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, NN._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = NN, NN._setMonotonicity(nN), NN._writerAcquired = !0
      }
      start() {
        (0, tN.G)(!this.started), this.target._start(), this.started = !0
      }
      write(NN) {
        (0, tN.G)(this.started && !this.finalized), this.maybeTrackWrites(NN), this.target._write(NN, this.pos), this.pos += NN.byteLength
      }
      seek(NN) {
        this.pos = NN
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, tN.G)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, tN.G)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(NN) {
        if (!this.trackedWrites) return;
        let nN = this.getPos();
        if (nN < this.trackedStart) {
          if (nN + NN.byteLength <= this.trackedStart) return;
          NN = NN.subarray(this.trackedStart - nN), nN = 0
        }
        const eN = nN + NN.byteLength - this.trackedStart;
        let tN = this.trackedWrites.byteLength;
        for (; tN < eN;) tN *= 2;
        if (tN !== this.trackedWrites.byteLength) {
          const NN = new Uint8Array(tN);
          NN.set(this.trackedWrites, 0), this.trackedWrites = NN
        }
        this.trackedWrites.set(NN, nN - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, nN + NN.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const NN = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, NN
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);