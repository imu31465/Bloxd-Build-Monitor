/*! For license information please see i61msn.265.a3760d84.chunk.js.LICENSE.txt */
export const id = 265;
export const ids = [265];
export const modules = {
  43952: (PP, JP, RP) => {
    function AP() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function fP(PP) {
      return PP instanceof Uint8Array && (!AP() || !Buffer.isBuffer(PP))
    }

    function sP(PP) {
      return PP instanceof ArrayBuffer
    }

    function SP(PP) {
      return !!AP() && Buffer.isBuffer(PP)
    }
    var GP = RP(43958).c,
      lP = RP(43966).d,
      wP = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    JP.c = function(PP) {
      if (!fP(PP) && !sP(PP) && !SP(PP)) throw new TypeError(wP);
      var JP = !1,
        RP = !1;
      fP(PP) ? JP = !0 : sP(PP) && (RP = !0, PP = new Uint8Array(PP));
      var AP, GP, IP, gP = new lP(PP),
        jP = gP.maxCompressedLength();
      if (JP ? (AP = new Uint8Array(jP), IP = gP.compressToBuffer(AP)) : RP ? (AP = new ArrayBuffer(jP), GP = new Uint8Array(AP), IP = gP.compressToBuffer(GP)) : (AP = Buffer.alloc(jP), IP = gP.compressToBuffer(AP)), !AP.slice) {
        var vP = new Uint8Array(Array.prototype.slice.call(AP, 0, IP));
        if (JP) return vP;
        if (RP) return vP.buffer;
        throw new Error("Not implemented")
      }
      return AP.slice(0, IP)
    }
  },
  43966: (PP, JP) => {
    var RP = new Array(15);

    function AP(PP, JP) {
      return 506832829 * PP >>> JP
    }

    function fP(PP, JP) {
      return PP[JP] + (PP[JP + 1] << 8) + (PP[JP + 2] << 16) + (PP[JP + 3] << 24)
    }

    function sP(PP, JP, RP) {
      return PP[JP] === PP[RP] && PP[JP + 1] === PP[RP + 1] && PP[JP + 2] === PP[RP + 2] && PP[JP + 3] === PP[RP + 3]
    }

    function SP(PP, JP, RP, AP, fP) {
      return RP <= 60 ? (AP[fP] = RP - 1 << 2, fP += 1) : RP < 256 ? (AP[fP] = 240, AP[fP + 1] = RP - 1, fP += 2) : (AP[fP] = 244, AP[fP + 1] = RP - 1 & 255, AP[fP + 2] = RP - 1 >>> 8, fP += 3),
        function(PP, JP, RP, AP, fP) {
          var sP;
          for (sP = 0; sP < fP; sP++) RP[AP + sP] = PP[JP + sP]
        }(PP, JP, AP, fP, RP), fP + RP
    }

    function GP(PP, JP, RP, AP) {
      return AP < 12 && RP < 2048 ? (PP[JP] = 1 + (AP - 4 << 2) + (RP >>> 8 << 5), PP[JP + 1] = 255 & RP, JP + 2) : (PP[JP] = 2 + (AP - 1 << 2), PP[JP + 1] = 255 & RP, PP[JP + 2] = RP >>> 8, JP + 3)
    }

    function lP(PP, JP, RP, AP) {
      for (; AP >= 68;) JP = GP(PP, JP, RP, 64), AP -= 64;
      return AP > 64 && (JP = GP(PP, JP, RP, 60), AP -= 60), GP(PP, JP, RP, AP)
    }

    function wP(PP, JP, GP, wP, IP) {
      for (var gP = 1; 1 << gP <= GP && gP <= 14;) gP += 1;
      var jP = 32 - (gP -= 1);
      "undefined" === typeof RP[gP] && (RP[gP] = new Uint16Array(1 << gP));
      var vP, yP = RP[gP];
      for (vP = 0; vP < yP.length; vP++) yP[vP] = 0;
      var zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP, aP = JP + GP,
        YP = JP,
        iP = JP,
        WP = !0;
      if (GP >= 15)
        for (zP = aP - 15, xP = AP(fP(PP, JP += 1), jP); WP;) {
          ZP = 32, LP = JP;
          do {
            if (pP = xP, nP = ZP >>> 5, ZP += 1, LP = (JP = LP) + nP, JP > zP) {
              WP = !1;
              break
            }
            xP = AP(fP(PP, LP), jP), HP = YP + yP[pP], yP[pP] = JP - YP
          } while (!sP(PP, JP, HP));
          if (!WP) break;
          IP = SP(PP, iP, JP - iP, wP, IP);
          do {
            for (DP = JP, TP = 4; JP + TP < aP && PP[JP + TP] === PP[HP + TP];) TP += 1;
            if (JP += TP, IP = lP(wP, IP, DP - HP, TP), iP = JP, JP >= zP) {
              WP = !1;
              break
            }
            yP[AP(fP(PP, JP - 1), jP)] = JP - 1 - YP, HP = YP + yP[hP = AP(fP(PP, JP), jP)], yP[hP] = JP - YP
          } while (sP(PP, JP, HP));
          if (!WP) break;
          xP = AP(fP(PP, JP += 1), jP)
        }
      return iP < aP && (IP = SP(PP, iP, aP - iP, wP, IP)), IP
    }

    function IP(PP) {
      this.array = PP
    }
    IP.prototype.maxCompressedLength = function() {
      var PP = this.array.length;
      return 32 + PP + Math.floor(PP / 6)
    }, IP.prototype.compressToBuffer = function(PP) {
      var JP, RP = this.array,
        AP = RP.length,
        fP = 0,
        sP = 0;
      for (sP = function(PP, JP, RP) {
          do {
            JP[RP] = 127 & PP, (PP >>>= 7) > 0 && (JP[RP] += 128), RP += 1
          } while (PP > 0);
          return RP
        }(AP, PP, sP); fP < AP;) sP = wP(RP, fP, JP = Math.min(AP - fP, 65536), PP, sP), fP += JP;
      return sP
    }, JP.d = IP
  },
  43958: (PP, JP) => {
    var RP = [0, 255, 65535, 16777215, 4294967295];

    function AP(PP, JP, RP, AP, fP) {
      var sP;
      for (sP = 0; sP < fP; sP++) RP[AP + sP] = PP[JP + sP]
    }

    function fP(PP, JP, RP, AP) {
      var fP;
      for (fP = 0; fP < AP; fP++) PP[JP + fP] = PP[JP - RP + fP]
    }

    function sP(PP) {
      this.array = PP, this.pos = 0
    }
    sP.prototype.readUncompressedLength = function() {
      for (var PP, JP, RP = 0, AP = 0; AP < 32 && this.pos < this.array.length;) {
        if (PP = this.array[this.pos], this.pos += 1, (JP = 127 & PP) << AP >>> AP !== JP) return -1;
        if (RP |= JP << AP, PP < 128) return RP;
        AP += 7
      }
      return -1
    }, sP.prototype.uncompressToBuffer = function(PP) {
      for (var JP, sP, SP, GP, lP = this.array, wP = lP.length, IP = this.pos, gP = 0; IP < lP.length;)
        if (JP = lP[IP], IP += 1, 0 === (3 & JP)) {
          if ((sP = 1 + (JP >>> 2)) > 60) {
            if (IP + 3 >= wP) return !1;
            SP = sP - 60, sP = 1 + ((sP = lP[IP] + (lP[IP + 1] << 8) + (lP[IP + 2] << 16) + (lP[IP + 3] << 24)) & RP[SP]), IP += SP
          }
          if (IP + sP > wP) return !1;
          AP(lP, IP, PP, gP, sP), IP += sP, gP += sP
        } else {
          switch (3 & JP) {
            case 1:
              sP = 4 + (JP >>> 2 & 7), GP = lP[IP] + (JP >>> 5 << 8), IP += 1;
              break;
            case 2:
              if (IP + 1 >= wP) return !1;
              sP = 1 + (JP >>> 2), GP = lP[IP] + (lP[IP + 1] << 8), IP += 2;
              break;
            case 3:
              if (IP + 3 >= wP) return !1;
              sP = 1 + (JP >>> 2), GP = lP[IP] + (lP[IP + 1] << 8) + (lP[IP + 2] << 16) + (lP[IP + 3] << 24), IP += 4
          }
          if (0 === GP || GP > gP) return !1;
          fP(PP, gP, GP, sP), gP += sP
        } return !0
    }, JP.c = sP
  },
  39393: PP => {
    PP.exports = function(PP, JP, RP, AP) {
      var fP = self || window;
      try {
        try {
          var sP;
          try {
            sP = new fP.Blob([PP])
          } catch (wP) {
            (sP = new(fP.BlobBuilder || fP.WebKitBlobBuilder || fP.MozBlobBuilder || fP.MSBlobBuilder)).append(PP), sP = sP.getBlob()
          }
          var SP = fP.URL || fP.webkitURL,
            GP = SP.createObjectURL(sP),
            lP = new fP[JP](GP, RP);
          return SP.revokeObjectURL(GP), lP
        } catch (wP) {
          return new fP[JP]("data:application/javascript,".concat(encodeURIComponent(PP)), RP)
        }
      } catch (wP) {
        if (!AP) throw Error("Inline worker is not supported");
        return new fP[JP](AP, RP)
      }
    }
  },
  44127: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP,
      i: () => fP,
      j: () => wP,
      k: () => vP,
      m: () => SP,
      p: () => yP
    });
    var AP = RP(44136);
    const fP = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      sP = [-1, 1, 2, 3, 4, 5, 6, 8],
      SP = PP => {
        if (!PP || PP.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const JP = new AP.d(PP),
          RP = GP(JP),
          {
            frequencyIndex: fP,
            sampleRate: SP
          } = lP(JP),
          wP = JP.readBits(4);
        let IP = null;
        wP >= 1 && wP <= 7 && (IP = sP[wP]);
        let gP = RP,
          jP = !1,
          vP = SP;
        if (5 === RP || 29 === RP) jP = 29 === RP, vP = lP(JP).sampleRate, gP = GP(JP), 22 === gP && JP.skipBits(4);
        else
          for (; JP.getBitsLeft() > 15;) {
            const PP = JP.pos;
            if (695 === JP.readBits(11)) {
              5 === GP(JP) && JP.readBits(1) && (vP = lP(JP).sampleRate, JP.getBitsLeft() > 11 && 1352 === JP.readBits(11) && (jP = !!JP.readBits(1)));
              break
            }
            JP.pos = PP + 1
          }
        return null !== IP && IP > 1 && (jP = !1), {
          objectType: RP,
          coreObjectType: gP,
          frequencyIndex: fP,
          channelConfiguration: wP,
          outputSampleRate: vP,
          outputNumberOfChannels: jP && 1 === IP ? 2 : IP
        }
      },
      GP = PP => {
        const JP = PP.readBits(5);
        return 31 === JP ? 32 + PP.readBits(6) : JP
      },
      lP = PP => {
        const JP = PP.readBits(4);
        return 15 === JP ? {
          frequencyIndex: JP,
          sampleRate: PP.readBits(24)
        } : {
          frequencyIndex: JP,
          sampleRate: JP < fP.length ? fP[JP] : null
        }
      },
      wP = PP => {
        const JP = 5 === PP.objectType || 29 === PP.objectType,
          RP = 29 === PP.objectType,
          fP = JP ? PP.outputSampleRate / 2 : PP.outputSampleRate,
          SP = RP ? 1 : PP.outputNumberOfChannels,
          GP = sP.indexOf(SP);
        if (-1 === GP) throw new TypeError(`Unsupported number of channels: ${PP.outputNumberOfChannels}`);
        let lP = 16;
        PP.objectType >= 32 && (lP += 6), 15 === jP(fP) && (lP += 24), JP && (lP += 9, 15 === jP(PP.outputSampleRate) && (lP += 24));
        const wP = Math.ceil(lP / 8),
          vP = new Uint8Array(wP),
          yP = new AP.d(vP);
        return IP(yP, PP.objectType), gP(yP, fP), yP.writeBits(4, GP), JP && (gP(yP, PP.outputSampleRate), IP(yP, 2)), yP.writeBits(3, 0), vP
      },
      IP = (PP, JP) => {
        JP < 32 ? PP.writeBits(5, JP) : (PP.writeBits(5, 31), PP.writeBits(6, JP - 32))
      },
      gP = (PP, JP) => {
        const RP = jP(JP);
        PP.writeBits(4, RP), 15 === RP && PP.writeBits(24, JP)
      },
      jP = PP => {
        const JP = fP.indexOf(PP);
        return -1 === JP ? 15 : JP
      },
      vP = PP => {
        const JP = new Uint8Array(7),
          RP = new AP.d(JP),
          {
            coreObjectType: fP,
            frequencyIndex: sP,
            channelConfiguration: SP
          } = PP,
          GP = fP - 1;
        return RP.writeBits(12, 4095), RP.writeBits(1, 0), RP.writeBits(2, 0), RP.writeBits(1, 1), RP.writeBits(2, GP), RP.writeBits(4, sP), RP.writeBits(1, 0), RP.writeBits(3, SP), RP.writeBits(1, 0), RP.writeBits(1, 0), RP.writeBits(1, 0), RP.writeBits(1, 0), RP.skipBits(13), RP.writeBits(11, 2047), RP.writeBits(2, 0), {
          header: JP,
          bitstream: RP
        }
      },
      yP = (PP, JP) => {
        PP.pos = 30, PP.writeBits(13, JP)
      }
  },
  44136: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP
    });
    class AP {
      constructor(PP) {
        this.bytes = PP, this.pos = 0
      }
      seekToByte(PP) {
        this.pos = 8 * PP
      }
      readBit() {
        const PP = Math.floor(this.pos / 8),
          JP = this.bytes[PP] ?? 0,
          RP = 7 - (7 & this.pos),
          AP = (JP & 1 << RP) >> RP;
        return this.pos++, AP
      }
      readBits(PP) {
        if (1 === PP) return this.readBit();
        let JP = 0;
        for (let RP = 0; RP < PP; RP++) JP <<= 1, JP |= this.readBit();
        return JP
      }
      writeBits(PP, JP) {
        const RP = this.pos + PP;
        for (let AP = this.pos; AP < RP; AP++) {
          const PP = Math.floor(AP / 8);
          let fP = this.bytes[PP];
          const sP = 7 - (7 & AP);
          fP &= ~(1 << sP), fP |= (JP & 1 << RP - AP - 1) >> RP - AP - 1 << sP, this.bytes[PP] = fP
        }
        this.pos = RP
      }
      copyBits(PP, JP) {
        let RP = 0;
        for (; RP < PP - 7; RP += 8) this.writeBits(8, JP.readBits(8));
        const AP = PP - RP;
        AP > 0 && this.writeBits(AP, JP.readBits(AP))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const PP = this.pos / 8,
          JP = this.bytes[PP] ?? 0;
        return this.pos += 8, JP
      }
      skipBits(PP) {
        this.pos += PP
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const PP = new AP(this.bytes);
        return PP.pos = this.pos, PP
      }
    }
  },
  44149: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => uP,
      e: () => lP,
      h: () => PJ,
      j: () => bP,
      m: () => wP,
      n: () => BP,
      q: () => yJ,
      r: () => xP,
      s: () => LP,
      t: () => VP,
      u: () => nP,
      w: () => FP,
      y: () => tP,
      E: () => KP,
      B: () => HP,
      F: () => iP,
      I: () => yP,
      K: () => YP,
      O: () => eP,
      Q: () => jP,
      T: () => vP,
      X: () => EP,
      Z: () => gJ,
      _: () => RJ,
      cb: () => UP,
      gb: () => QP,
      kb: () => MP,
      ob: () => ZP,
      rb: () => cP
    });
    var AP = RP(44142),
      fP = RP(44102),
      sP = RP(44153);
    const SP = [48e3, 44100, 32e3],
      GP = [24e3, 22050, 16e3];
    var lP, wP, IP = RP(44136),
      gP = RP(44156);
    ! function(PP) {
      PP[PP.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", PP[PP.SLICE_DPA = 2] = "SLICE_DPA", PP[PP.SLICE_DPB = 3] = "SLICE_DPB", PP[PP.SLICE_DPC = 4] = "SLICE_DPC", PP[PP.IDR = 5] = "IDR", PP[PP.SEI = 6] = "SEI", PP[PP.SPS = 7] = "SPS", PP[PP.PPS = 8] = "PPS", PP[PP.AUD = 9] = "AUD", PP[PP.SPS_EXT = 13] = "SPS_EXT"
    }(lP || (lP = {})),
    function(PP) {
      PP[PP.RASL_N = 8] = "RASL_N", PP[PP.RASL_R = 9] = "RASL_R", PP[PP.BLA_W_LP = 16] = "BLA_W_LP", PP[PP.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", PP[PP.VPS_NUT = 32] = "VPS_NUT", PP[PP.SPS_NUT = 33] = "SPS_NUT", PP[PP.PPS_NUT = 34] = "PPS_NUT", PP[PP.AUD_NUT = 35] = "AUD_NUT", PP[PP.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", PP[PP.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(wP || (wP = {}));
    const jP = function*(PP) {
        let JP = 0,
          RP = -1;
        for (; JP < PP.length - 2;) {
          const AP = PP.indexOf(0, JP);
          if (-1 === AP || AP >= PP.length - 2) break;
          JP = AP;
          let fP = 0;
          JP + 3 < PP.length && 0 === PP[JP + 1] && 0 === PP[JP + 2] && 1 === PP[JP + 3] ? fP = 4 : 0 === PP[JP + 1] && 1 === PP[JP + 2] && (fP = 3), 0 !== fP ? (-1 !== RP && JP > RP && (yield {
            offset: RP,
            length: JP - RP
          }), RP = JP + fP, JP = RP) : JP++
        } - 1 !== RP && RP < PP.length && (yield {
          offset: RP,
          length: PP.length - RP
        })
      },
      vP = function*(PP, JP) {
        let RP = 0;
        const AP = new DataView(PP.buffer, PP.byteOffset, PP.byteLength);
        for (; RP + JP <= PP.length;) {
          let PP;
          1 === JP ? PP = AP.getUint8(RP) : 2 === JP ? PP = AP.getUint16(RP, !1) : 3 === JP ? PP = (0, fP.tb)(AP, RP, !1) : ((0, fP.I)(4 === JP), PP = AP.getUint32(RP, !1)), RP += JP, yield {
            offset: RP,
            length: PP
          }, RP += PP
        }
      },
      yP = PP => 31 & PP,
      zP = PP => {
        const JP = [],
          RP = PP.length;
        for (let AP = 0; AP < RP; AP++) AP + 2 < RP && 0 === PP[AP] && 0 === PP[AP + 1] && 3 === PP[AP + 2] ? (JP.push(0, 0), AP += 2) : JP.push(PP[AP]);
        return new Uint8Array(JP)
      },
      pP = new Uint8Array([0, 0, 0, 1]),
      xP = PP => {
        const JP = PP.reduce(((PP, JP) => PP + pP.byteLength + JP.byteLength), 0),
          RP = new Uint8Array(JP);
        let AP = 0;
        for (const fP of PP) RP.set(pP, AP), AP += pP.byteLength, RP.set(fP, AP), AP += fP.byteLength;
        return RP
      },
      LP = (PP, JP) => {
        const RP = PP.reduce(((PP, RP) => PP + JP + RP.byteLength), 0),
          AP = new Uint8Array(RP);
        let sP = 0;
        for (const SP of PP) {
          const PP = new DataView(AP.buffer, AP.byteOffset, AP.byteLength);
          switch (JP) {
            case 1:
              PP.setUint8(sP, SP.byteLength);
              break;
            case 2:
              PP.setUint16(sP, SP.byteLength, !1);
              break;
            case 3:
              (0, fP.dd)(PP, sP, SP.byteLength, !1);
              break;
            case 4:
              PP.setUint32(sP, SP.byteLength, !1)
          }
          sP += JP, AP.set(SP, sP), sP += SP.byteLength
        }
        return AP
      },
      HP = PP => {
        try {
          const JP = [],
            RP = [],
            AP = [];
          for (const fP of jP(PP)) {
            const sP = PP.subarray(fP.offset, fP.offset + fP.length),
              SP = yP(sP[0]);
            SP === lP.SPS ? JP.push(sP) : SP === lP.PPS ? RP.push(sP) : SP === lP.SPS_EXT && AP.push(sP)
          }
          if (0 === JP.length) return null;
          if (0 === RP.length) return null;
          const sP = JP[0],
            SP = TP(sP);
          (0, fP.I)(null !== SP);
          const GP = 100 === SP.profileIdc || 110 === SP.profileIdc || 122 === SP.profileIdc || 144 === SP.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: SP.profileIdc,
            profileCompatibility: SP.constraintFlags,
            avcLevelIndication: SP.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: JP,
            pictureParameterSets: RP,
            chromaFormat: GP ? SP.chromaFormatIdc : null,
            bitDepthLumaMinus8: GP ? SP.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: GP ? SP.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: GP ? AP : null
          }
        } catch (JP) {
          return sP.d._error("Error building AVC Decoder Configuration Record:", JP), null
        }
      },
      ZP = PP => {
        const JP = [];
        JP.push(PP.configurationVersion), JP.push(PP.avcProfileIndication), JP.push(PP.profileCompatibility), JP.push(PP.avcLevelIndication), JP.push(252 | 3 & PP.lengthSizeMinusOne), JP.push(224 | 31 & PP.sequenceParameterSets.length);
        for (const RP of PP.sequenceParameterSets) {
          const PP = RP.byteLength;
          JP.push(PP >> 8), JP.push(255 & PP);
          for (let AP = 0; AP < PP; AP++) JP.push(RP[AP])
        }
        JP.push(PP.pictureParameterSets.length);
        for (const RP of PP.pictureParameterSets) {
          const PP = RP.byteLength;
          JP.push(PP >> 8), JP.push(255 & PP);
          for (let AP = 0; AP < PP; AP++) JP.push(RP[AP])
        }
        if ((100 === PP.avcProfileIndication || 110 === PP.avcProfileIndication || 122 === PP.avcProfileIndication || 144 === PP.avcProfileIndication) && null !== PP.chromaFormat) {
          (0, fP.I)(null !== PP.bitDepthLumaMinus8), (0, fP.I)(null !== PP.bitDepthChromaMinus8), (0, fP.I)(null !== PP.sequenceParameterSetExt), JP.push(252 | 3 & PP.chromaFormat), JP.push(248 | 7 & PP.bitDepthLumaMinus8), JP.push(248 | 7 & PP.bitDepthChromaMinus8), JP.push(PP.sequenceParameterSetExt.length);
          for (const RP of PP.sequenceParameterSetExt) {
            const PP = RP.byteLength;
            JP.push(PP >> 8), JP.push(255 & PP);
            for (let AP = 0; AP < PP; AP++) JP.push(RP[AP])
          }
        }
        return new Uint8Array(JP)
      },
      nP = PP => {
        try {
          const JP = (0, fP.md)(PP);
          let RP = 0;
          const AP = JP.getUint8(RP++),
            sP = JP.getUint8(RP++),
            SP = JP.getUint8(RP++),
            GP = JP.getUint8(RP++),
            lP = 3 & JP.getUint8(RP++),
            wP = 31 & JP.getUint8(RP++),
            IP = [];
          for (let fP = 0; fP < wP; fP++) {
            const AP = JP.getUint16(RP, !1);
            RP += 2, IP.push(PP.subarray(RP, RP + AP)), RP += AP
          }
          const gP = JP.getUint8(RP++),
            jP = [];
          for (let fP = 0; fP < gP; fP++) {
            const AP = JP.getUint16(RP, !1);
            RP += 2, jP.push(PP.subarray(RP, RP + AP)), RP += AP
          }
          const vP = {
            configurationVersion: AP,
            avcProfileIndication: sP,
            profileCompatibility: SP,
            avcLevelIndication: GP,
            lengthSizeMinusOne: lP,
            sequenceParameterSets: IP,
            pictureParameterSets: jP,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === sP || 110 === sP || 122 === sP || 144 === sP) && RP + 4 <= PP.length) {
            const AP = 3 & JP.getUint8(RP++),
              fP = 7 & JP.getUint8(RP++),
              sP = 7 & JP.getUint8(RP++),
              SP = JP.getUint8(RP++);
            vP.chromaFormat = AP, vP.bitDepthLumaMinus8 = fP, vP.bitDepthChromaMinus8 = sP;
            const GP = [];
            for (let lP = 0; lP < SP; lP++) {
              const AP = JP.getUint16(RP, !1);
              RP += 2, GP.push(PP.subarray(RP, RP + AP)), RP += AP
            }
            vP.sequenceParameterSetExt = GP
          }
          return vP
        } catch (JP) {
          return sP.d._error("Error deserializing AVC Decoder Configuration Record:", JP), null
        }
      },
      DP = {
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
      TP = PP => {
        try {
          const JP = zP(PP),
            RP = new IP.d(JP);
          RP.skipBits(1), RP.skipBits(2);
          if (7 !== RP.readBits(5)) return null;
          const sP = RP.readAlignedByte(),
            SP = RP.readAlignedByte(),
            GP = RP.readAlignedByte();
          (0, fP.Jc)(RP);
          let lP = 1,
            wP = 0,
            gP = 0,
            jP = 0;
          if (100 === sP || 110 === sP || 122 === sP || 244 === sP || 44 === sP || 83 === sP || 86 === sP || 118 === sP || 128 === sP) {
            lP = (0, fP.Jc)(RP), 3 === lP && (jP = RP.readBits(1)), wP = (0, fP.Jc)(RP), gP = (0, fP.Jc)(RP), RP.skipBits(1);
            if (RP.readBits(1))
              for (let PP = 0; PP < (3 !== lP ? 8 : 12); PP++) {
                if (RP.readBits(1)) {
                  const JP = PP < 6 ? 16 : 64;
                  let AP = 8,
                    sP = 8;
                  for (let PP = 0; PP < JP; PP++) {
                    if (0 !== sP) {
                      sP = (AP + (0, fP.Kc)(RP) + 256) % 256
                    }
                    AP = 0 === sP ? AP : sP
                  }
                }
              }
          }(0, fP.Jc)(RP);
          const vP = (0, fP.Jc)(RP);
          if (0 === vP)(0, fP.Jc)(RP);
          else if (1 === vP) {
            RP.skipBits(1), (0, fP.Kc)(RP), (0, fP.Kc)(RP);
            const PP = (0, fP.Jc)(RP);
            for (let JP = 0; JP < PP; JP++)(0, fP.Kc)(RP)
          }(0, fP.Jc)(RP), RP.skipBits(1);
          const yP = (0, fP.Jc)(RP),
            pP = (0, fP.Jc)(RP),
            xP = 16 * (yP + 1),
            LP = 16 * (pP + 1);
          let HP = xP,
            ZP = LP;
          const nP = RP.readBits(1);
          nP || RP.skipBits(1), RP.skipBits(1);
          if (RP.readBits(1)) {
            const PP = (0, fP.Jc)(RP),
              JP = (0, fP.Jc)(RP),
              AP = (0, fP.Jc)(RP),
              sP = (0, fP.Jc)(RP);
            let SP, GP;
            if (0 === (0 === jP ? lP : 0)) SP = 1, GP = 2 - nP;
            else {
              SP = 3 === lP ? 1 : 2, GP = (1 === lP ? 2 : 1) * (2 - nP)
            }
            HP -= SP * (PP + JP), ZP -= GP * (AP + sP)
          }
          let TP = 2,
            aP = 2,
            YP = 2,
            iP = 0,
            WP = {
              num: 1,
              den: 1
            },
            mP = null,
            OP = null,
            rP = null,
            XP = null;
          const oP = RP.pos;
          if (RP.readBits(1)) {
            if (RP.readBits(1)) {
              const PP = RP.readBits(8);
              if (255 === PP) WP = {
                num: RP.readBits(16),
                den: RP.readBits(16)
              };
              else {
                const JP = DP[PP];
                JP && (WP = JP)
              }
            }
            RP.readBits(1) && RP.skipBits(1);
            if (RP.readBits(1)) {
              RP.skipBits(3), iP = RP.readBits(1);
              RP.readBits(1) && (TP = RP.readBits(8), aP = RP.readBits(8), YP = RP.readBits(8))
            }
            RP.readBits(1) && ((0, fP.Jc)(RP), (0, fP.Jc)(RP));
            RP.readBits(1) && (RP.skipBits(32), RP.skipBits(32), RP.skipBits(1));
            const PP = RP.readBits(1);
            PP && hP(RP);
            const JP = RP.readBits(1);
            JP && hP(RP), (PP || JP) && RP.skipBits(1), RP.skipBits(1), rP = RP.pos, XP = RP.readBits(1), XP && (RP.skipBits(1), (0, fP.Jc)(RP), (0, fP.Jc)(RP), (0, fP.Jc)(RP), (0, fP.Jc)(RP), mP = (0, fP.Jc)(RP), OP = (0, fP.Jc)(RP))
          }
          if (null === mP) {
            (0, fP.I)(null === OP);
            if (44 !== sP && 86 !== sP && 100 !== sP && 110 !== sP && 122 !== sP && 244 !== sP || !(16 & SP)) {
              const PP = yP + 1,
                JP = (2 - nP) * (pP + 1),
                RP = AP.e.find((PP => PP.level >= GP)) ?? (0, fP.nc)(AP.e),
                sP = Math.min(Math.floor(RP.maxDpbMbs / (PP * JP)), 16);
              mP = sP, OP = sP
            } else mP = 0, OP = 0
          }
          return (0, fP.I)(null !== OP), {
            emulationUnpreventedBytes: JP,
            profileIdc: sP,
            constraintFlags: SP,
            levelIdc: GP,
            frameMbsOnlyFlag: nP,
            chromaFormatIdc: lP,
            bitDepthLumaMinus8: wP,
            bitDepthChromaMinus8: gP,
            codedWidth: xP,
            codedHeight: LP,
            displayWidth: HP,
            displayHeight: ZP,
            pixelAspectRatio: WP,
            colourPrimaries: TP,
            matrixCoefficients: YP,
            transferCharacteristics: aP,
            fullRangeFlag: iP,
            numReorderFrames: mP,
            maxDecFrameBuffering: OP,
            vuiParametersFlagBitOffset: oP,
            bitstreamRestrictionFlagBitOffset: rP,
            bitstreamRestrictionFlag: XP
          }
        } catch (JP) {
          return sP.d._error("Error parsing AVC SPS:", JP), null
        }
      },
      hP = PP => {
        const JP = (0, fP.Jc)(PP);
        PP.skipBits(4), PP.skipBits(4);
        for (let RP = 0; RP <= JP; RP++)(0, fP.Jc)(PP), (0, fP.Jc)(PP), PP.skipBits(1);
        PP.skipBits(5), PP.skipBits(5), PP.skipBits(5), PP.skipBits(5)
      },
      aP = (PP, JP) => {
        if (JP.description) {
          const RP = 3 & (0, fP.pd)(JP.description)[21];
          return vP(PP, RP + 1)
        }
        return jP(PP)
      },
      YP = PP => PP >> 1 & 63,
      iP = PP => {
        try {
          const JP = [],
            RP = [],
            AP = [],
            SP = [];
          for (const fP of jP(PP)) {
            const sP = PP.subarray(fP.offset, fP.offset + fP.length),
              GP = YP(sP[0]);
            GP === wP.VPS_NUT ? JP.push(sP) : GP === wP.SPS_NUT ? RP.push(sP) : GP === wP.PPS_NUT ? AP.push(sP) : GP !== wP.PREFIX_SEI_NUT && GP !== wP.SUFFIX_SEI_NUT || SP.push(sP)
          }
          if (0 === RP.length || 0 === AP.length) return null;
          const GP = (PP => {
            try {
              const JP = new IP.d(zP(PP));
              JP.skipBits(16), JP.readBits(4);
              const RP = JP.readBits(3),
                AP = JP.readBits(1),
                {
                  general_profile_space: sP,
                  general_tier_flag: SP,
                  general_profile_idc: GP,
                  general_profile_compatibility_flags: lP,
                  general_constraint_indicator_flags: wP,
                  general_level_idc: gP
                } = WP(JP, RP);
              (0, fP.Jc)(JP);
              const jP = (0, fP.Jc)(JP);
              let vP = 0;
              3 === jP && (vP = JP.readBits(1));
              const yP = (0, fP.Jc)(JP),
                pP = (0, fP.Jc)(JP);
              let xP = yP,
                LP = pP;
              if (JP.readBits(1)) {
                const PP = (0, fP.Jc)(JP),
                  RP = (0, fP.Jc)(JP),
                  AP = (0, fP.Jc)(JP),
                  sP = (0, fP.Jc)(JP);
                let SP = 1,
                  GP = 1;
                const lP = 0 === vP ? jP : 0;
                1 === lP ? (SP = 2, GP = 2) : 2 === lP && (SP = 2, GP = 1), xP -= (PP + RP) * SP, LP -= (AP + sP) * GP
              }
              const HP = (0, fP.Jc)(JP),
                ZP = (0, fP.Jc)(JP);
              (0, fP.Jc)(JP);
              const nP = JP.readBits(1);
              let DP = 0;
              for (let PP = nP ? 0 : RP; PP <= RP; PP++)(0, fP.Jc)(JP), DP = (0, fP.Jc)(JP), (0, fP.Jc)(JP);
              (0, fP.Jc)(JP), (0, fP.Jc)(JP), (0, fP.Jc)(JP), (0, fP.Jc)(JP), (0, fP.Jc)(JP), (0, fP.Jc)(JP), JP.readBits(1) && JP.readBits(1) && mP(JP), JP.skipBits(1), JP.skipBits(1), JP.readBits(1) && (JP.skipBits(4), JP.skipBits(4), (0, fP.Jc)(JP), (0, fP.Jc)(JP), JP.skipBits(1));
              const TP = (0, fP.Jc)(JP);
              if (OP(JP, TP), JP.readBits(1)) {
                const PP = (0, fP.Jc)(JP);
                for (let RP = 0; RP < PP; RP++)(0, fP.Jc)(JP), JP.skipBits(1)
              }
              JP.skipBits(1), JP.skipBits(1);
              let hP = 2,
                aP = 2,
                YP = 2,
                iP = 0,
                rP = 0,
                oP = {
                  num: 1,
                  den: 1
                };
              if (JP.readBits(1)) {
                const PP = XP(JP, RP);
                oP = PP.pixelAspectRatio, hP = PP.colourPrimaries, aP = PP.transferCharacteristics, YP = PP.matrixCoefficients, iP = PP.fullRangeFlag, rP = PP.minSpatialSegmentationIdc
              }
              return {
                displayWidth: xP,
                displayHeight: LP,
                pixelAspectRatio: oP,
                colourPrimaries: hP,
                transferCharacteristics: aP,
                matrixCoefficients: YP,
                fullRangeFlag: iP,
                maxDecFrameBuffering: DP + 1,
                spsMaxSubLayersMinus1: RP,
                spsTemporalIdNestingFlag: AP,
                generalProfileSpace: sP,
                generalTierFlag: SP,
                generalProfileIdc: GP,
                generalProfileCompatibilityFlags: lP,
                generalConstraintIndicatorFlags: wP,
                generalLevelIdc: gP,
                chromaFormatIdc: jP,
                bitDepthLumaMinus8: HP,
                bitDepthChromaMinus8: ZP,
                minSpatialSegmentationIdc: rP
              }
            } catch (JP) {
              return sP.d._error("Error parsing HEVC SPS:", JP), null
            }
          })(RP[0]);
          if (!GP) return null;
          let lP = 0;
          if (AP.length > 0) {
            const PP = AP[0],
              JP = new IP.d(zP(PP));
            JP.skipBits(16), (0, fP.Jc)(JP), (0, fP.Jc)(JP), JP.skipBits(1), JP.skipBits(1), JP.skipBits(3), JP.skipBits(1), JP.skipBits(1), (0, fP.Jc)(JP), (0, fP.Jc)(JP), (0, fP.Kc)(JP), JP.skipBits(1), JP.skipBits(1), JP.readBits(1) && (0, fP.Jc)(JP), (0, fP.Kc)(JP), (0, fP.Kc)(JP), JP.skipBits(1), JP.skipBits(1), JP.skipBits(1), JP.skipBits(1);
            const RP = JP.readBits(1),
              sP = JP.readBits(1);
            lP = RP || sP ? RP && !sP ? 2 : !RP && sP ? 3 : 0 : 0
          }
          const gP = [...JP.length ? [{
            arrayCompleteness: 1,
            nalUnitType: wP.VPS_NUT,
            nalUnits: JP
          }] : [], ...RP.length ? [{
            arrayCompleteness: 1,
            nalUnitType: wP.SPS_NUT,
            nalUnits: RP
          }] : [], ...AP.length ? [{
            arrayCompleteness: 1,
            nalUnitType: wP.PPS_NUT,
            nalUnits: AP
          }] : [], ...SP.length ? [{
            arrayCompleteness: 1,
            nalUnitType: YP(SP[0][0]),
            nalUnits: SP
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: GP.generalProfileSpace,
            generalTierFlag: GP.generalTierFlag,
            generalProfileIdc: GP.generalProfileIdc,
            generalProfileCompatibilityFlags: GP.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: GP.generalConstraintIndicatorFlags,
            generalLevelIdc: GP.generalLevelIdc,
            minSpatialSegmentationIdc: GP.minSpatialSegmentationIdc,
            parallelismType: lP,
            chromaFormatIdc: GP.chromaFormatIdc,
            bitDepthLumaMinus8: GP.bitDepthLumaMinus8,
            bitDepthChromaMinus8: GP.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: GP.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: GP.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: gP
          }
        } catch (JP) {
          return sP.d._error("Error building HEVC Decoder Configuration Record:", JP), null
        }
      },
      WP = (PP, JP) => {
        const RP = PP.readBits(2),
          AP = PP.readBits(1),
          fP = PP.readBits(5);
        let sP = 0;
        for (let IP = 0; IP < 32; IP++) sP = sP << 1 | PP.readBits(1);
        const SP = new Uint8Array(6);
        for (let IP = 0; IP < 6; IP++) SP[IP] = PP.readBits(8);
        const GP = PP.readBits(8),
          lP = [],
          wP = [];
        for (let IP = 0; IP < JP; IP++) lP.push(PP.readBits(1)), wP.push(PP.readBits(1));
        if (JP > 0)
          for (let IP = JP; IP < 8; IP++) PP.skipBits(2);
        for (let IP = 0; IP < JP; IP++) lP[IP] && PP.skipBits(88), wP[IP] && PP.skipBits(8);
        return {
          general_profile_space: RP,
          general_tier_flag: AP,
          general_profile_idc: fP,
          general_profile_compatibility_flags: sP,
          general_constraint_indicator_flags: SP,
          general_level_idc: GP
        }
      },
      mP = PP => {
        for (let JP = 0; JP < 4; JP++)
          for (let RP = 0; RP < (3 === JP ? 2 : 6); RP++) {
            if (PP.readBits(1)) {
              const RP = Math.min(64, 1 << 4 + (JP << 1));
              JP > 1 && (0, fP.Kc)(PP);
              for (let JP = 0; JP < RP; JP++)(0, fP.Kc)(PP)
            } else(0, fP.Jc)(PP)
          }
      },
      OP = (PP, JP) => {
        const RP = [];
        for (let AP = 0; AP < JP; AP++) RP[AP] = rP(PP, AP, JP, RP)
      },
      rP = (PP, JP, RP, AP) => {
        let sP = 0,
          SP = 0,
          GP = 0;
        if (0 !== JP && (SP = PP.readBits(1)), SP) {
          if (JP === RP) {
            GP = JP - ((0, fP.Jc)(PP) + 1)
          } else GP = JP - 1;
          PP.readBits(1), (0, fP.Jc)(PP);
          const SP = AP[GP] ?? 0;
          for (let JP = 0; JP <= SP; JP++) {
            PP.readBits(1) || PP.readBits(1)
          }
          sP = AP[GP]
        } else {
          const JP = (0, fP.Jc)(PP),
            RP = (0, fP.Jc)(PP);
          for (let AP = 0; AP < JP; AP++)(0, fP.Jc)(PP), PP.readBits(1);
          for (let AP = 0; AP < RP; AP++)(0, fP.Jc)(PP), PP.readBits(1);
          sP = JP + RP
        }
        return sP
      },
      XP = (PP, JP) => {
        let RP = 2,
          AP = 2,
          sP = 2,
          SP = 0,
          GP = 0,
          lP = {
            num: 1,
            den: 1
          };
        if (PP.readBits(1)) {
          const JP = PP.readBits(8);
          if (255 === JP) lP = {
            num: PP.readBits(16),
            den: PP.readBits(16)
          };
          else {
            const PP = DP[JP];
            PP && (lP = PP)
          }
        }
        return PP.readBits(1) && PP.readBits(1), PP.readBits(1) && (PP.readBits(3), SP = PP.readBits(1), PP.readBits(1) && (RP = PP.readBits(8), AP = PP.readBits(8), sP = PP.readBits(8))), PP.readBits(1) && ((0, fP.Jc)(PP), (0, fP.Jc)(PP)), PP.readBits(1), PP.readBits(1), PP.readBits(1), PP.readBits(1) && ((0, fP.Jc)(PP), (0, fP.Jc)(PP), (0, fP.Jc)(PP), (0, fP.Jc)(PP)), PP.readBits(1) && (PP.readBits(32), PP.readBits(32), PP.readBits(1) && (0, fP.Jc)(PP), PP.readBits(1) && oP(PP, !0, JP)), PP.readBits(1) && (PP.readBits(1), PP.readBits(1), PP.readBits(1), GP = (0, fP.Jc)(PP), (0, fP.Jc)(PP), (0, fP.Jc)(PP), (0, fP.Jc)(PP), (0, fP.Jc)(PP)), {
          pixelAspectRatio: lP,
          colourPrimaries: RP,
          transferCharacteristics: AP,
          matrixCoefficients: sP,
          fullRangeFlag: SP,
          minSpatialSegmentationIdc: GP
        }
      },
      oP = (PP, JP, RP) => {
        let AP = !1,
          sP = !1,
          SP = !1;
        JP && (AP = 1 === PP.readBits(1), sP = 1 === PP.readBits(1), (AP || sP) && (SP = 1 === PP.readBits(1), SP && (PP.readBits(8), PP.readBits(5), PP.readBits(1), PP.readBits(5)), PP.readBits(4), PP.readBits(4), SP && PP.readBits(4), PP.readBits(5), PP.readBits(5), PP.readBits(5)));
        for (let GP = 0; GP <= RP; GP++) {
          let JP = !0;
          1 === PP.readBits(1) || (JP = 1 === PP.readBits(1));
          let RP = !1;
          JP ? (0, fP.Jc)(PP) : RP = 1 === PP.readBits(1);
          let GP = 1;
          if (!RP) {
            GP = (0, fP.Jc)(PP) + 1
          }
          AP && NP(PP, GP, SP), sP && NP(PP, GP, SP)
        }
      },
      NP = (PP, JP, RP) => {
        for (let AP = 0; AP < JP; AP++)(0, fP.Jc)(PP), (0, fP.Jc)(PP), RP && ((0, fP.Jc)(PP), (0, fP.Jc)(PP)), PP.readBits(1)
      },
      cP = PP => {
        const JP = [];
        JP.push(PP.configurationVersion), JP.push((3 & PP.generalProfileSpace) << 6 | (1 & PP.generalTierFlag) << 5 | 31 & PP.generalProfileIdc), JP.push(PP.generalProfileCompatibilityFlags >>> 24 & 255), JP.push(PP.generalProfileCompatibilityFlags >>> 16 & 255), JP.push(PP.generalProfileCompatibilityFlags >>> 8 & 255), JP.push(255 & PP.generalProfileCompatibilityFlags), JP.push(...PP.generalConstraintIndicatorFlags), JP.push(255 & PP.generalLevelIdc), JP.push(240 | PP.minSpatialSegmentationIdc >> 8 & 15), JP.push(255 & PP.minSpatialSegmentationIdc), JP.push(252 | 3 & PP.parallelismType), JP.push(252 | 3 & PP.chromaFormatIdc), JP.push(248 | 7 & PP.bitDepthLumaMinus8), JP.push(248 | 7 & PP.bitDepthChromaMinus8), JP.push(PP.avgFrameRate >> 8 & 255), JP.push(255 & PP.avgFrameRate), JP.push((3 & PP.constantFrameRate) << 6 | (7 & PP.numTemporalLayers) << 3 | (1 & PP.temporalIdNested) << 2 | 3 & PP.lengthSizeMinusOne), JP.push(255 & PP.arrays.length);
        for (const RP of PP.arrays) {
          JP.push((1 & RP.arrayCompleteness) << 7 | 63 & RP.nalUnitType), JP.push(RP.nalUnits.length >> 8 & 255), JP.push(255 & RP.nalUnits.length);
          for (const PP of RP.nalUnits) {
            JP.push(PP.length >> 8 & 255), JP.push(255 & PP.length);
            for (let RP = 0; RP < PP.length; RP++) JP.push(PP[RP])
          }
        }
        return new Uint8Array(JP)
      },
      FP = PP => {
        try {
          const JP = (0, fP.md)(PP);
          let RP = 0;
          const AP = JP.getUint8(RP++),
            sP = JP.getUint8(RP++),
            SP = sP >> 6 & 3,
            GP = sP >> 5 & 1,
            lP = 31 & sP,
            wP = JP.getUint32(RP, !1);
          RP += 4;
          const IP = PP.subarray(RP, RP + 6);
          RP += 6;
          const gP = JP.getUint8(RP++),
            jP = (15 & JP.getUint8(RP++)) << 8 | JP.getUint8(RP++),
            vP = 3 & JP.getUint8(RP++),
            yP = 3 & JP.getUint8(RP++),
            zP = 7 & JP.getUint8(RP++),
            pP = 7 & JP.getUint8(RP++),
            xP = JP.getUint16(RP, !1);
          RP += 2;
          const LP = JP.getUint8(RP++),
            HP = LP >> 6 & 3,
            ZP = LP >> 3 & 7,
            nP = LP >> 2 & 1,
            DP = 3 & LP,
            TP = JP.getUint8(RP++),
            hP = [];
          for (let fP = 0; fP < TP; fP++) {
            const AP = JP.getUint8(RP++),
              fP = AP >> 7 & 1,
              sP = 63 & AP,
              SP = JP.getUint16(RP, !1);
            RP += 2;
            const GP = [];
            for (let lP = 0; lP < SP; lP++) {
              const AP = JP.getUint16(RP, !1);
              RP += 2, GP.push(PP.subarray(RP, RP + AP)), RP += AP
            }
            hP.push({
              arrayCompleteness: fP,
              nalUnitType: sP,
              nalUnits: GP
            })
          }
          return {
            configurationVersion: AP,
            generalProfileSpace: SP,
            generalTierFlag: GP,
            generalProfileIdc: lP,
            generalProfileCompatibilityFlags: wP,
            generalConstraintIndicatorFlags: IP,
            generalLevelIdc: gP,
            minSpatialSegmentationIdc: jP,
            parallelismType: vP,
            chromaFormatIdc: yP,
            bitDepthLumaMinus8: zP,
            bitDepthChromaMinus8: pP,
            avgFrameRate: xP,
            constantFrameRate: HP,
            numTemporalLayers: ZP,
            temporalIdNested: nP,
            lengthSizeMinusOne: DP,
            arrays: hP
          }
        } catch (JP) {
          return sP.d._error("Error deserializing HEVC Decoder Configuration Record:", JP), null
        }
      };
    var kP;
    ! function(PP) {
      PP[PP.audAllowed = 0] = "audAllowed", PP[PP.beforeFirstVcl = 1] = "beforeFirstVcl", PP[PP.afterFirstVcl = 2] = "afterFirstVcl", PP[PP.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", PP[PP.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(kP || (kP = {}));
    const qP = {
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
      eP = PP => {
        const JP = new IP.d(PP);
        if (2 !== JP.readBits(2)) return null;
        const RP = JP.readBits(1),
          sP = (JP.readBits(1) << 1) + RP;
        3 === sP && JP.skipBits(1);
        if (1 === JP.readBits(1)) return null;
        if (0 !== JP.readBits(1)) return null;
        JP.skipBits(2);
        if (4817730 !== JP.readBits(24)) return null;
        let SP = 8;
        if (sP >= 2) {
          SP = JP.readBits(1) ? 12 : 10
        }
        const GP = JP.readBits(3);
        let lP = 0,
          wP = 0;
        if (7 !== GP) {
          if (wP = JP.readBits(1), 1 === sP || 3 === sP) {
            const PP = JP.readBits(1),
              RP = JP.readBits(1);
            lP = PP || RP ? PP && !RP ? 2 : 1 : 3, JP.skipBits(1)
          } else lP = 1
        } else lP = 3, wP = 1;
        const gP = (JP.readBits(16) + 1) * (JP.readBits(16) + 1);
        let jP = (0, fP.nc)(AP.q).level;
        for (const fP of AP.q)
          if (gP <= fP.maxPictureSize) {
            jP = fP.level;
            break
          } const vP = qP[GP];
        return {
          profile: sP,
          level: jP,
          bitDepth: SP,
          chromaSubsampling: lP,
          videoFullRangeFlag: wP,
          colourPrimaries: vP?.colourPrimaries ?? 2,
          transferCharacteristics: vP?.transferCharacteristics ?? 2,
          matrixCoefficients: vP?.matrixCoefficients ?? 2
        }
      },
      dP = function*(PP) {
        const JP = new IP.d(PP),
          RP = () => {
            let PP = 0;
            for (let RP = 0; RP < 8; RP++) {
              const AP = JP.readAlignedByte();
              if (PP += (127 & AP) * 2 ** (7 * RP), !(128 & AP)) break;
              if (7 === RP && 128 & AP) return null
            }
            return PP > 2 ** 32 - 1 ? null : PP
          };
        for (; JP.getBitsLeft() >= 8;) {
          JP.skipBits(1);
          const AP = JP.readBits(4),
            sP = JP.readBits(1),
            SP = JP.readBits(1);
          let GP;
          if (JP.skipBits(1), sP && JP.skipBits(8), SP) {
            const PP = RP();
            if (null === PP) return;
            GP = PP
          } else GP = Math.floor(JP.getBitsLeft() / 8);
          (0, fP.I)(JP.pos % 8 === 0), yield {
            type: AP,
            data: PP.subarray(JP.pos / 8, JP.pos / 8 + GP)
          }, JP.skipBits(8 * GP)
        }
      },
      KP = PP => {
        for (const {
            type: JP,
            data: RP
          }
          of dP(PP)) {
          if (1 !== JP) continue;
          const PP = new IP.d(RP),
            AP = PP.readBits(3),
            fP = (PP.readBits(1), PP.readBits(1));
          let sP = 0,
            SP = 0,
            GP = 0;
          if (fP) sP = PP.readBits(5);
          else {
            let JP = 0;
            if (PP.readBits(1)) {
              PP.skipBits(32), PP.skipBits(32);
              if (PP.readBits(1)) {
                let JP = 0;
                for (; JP < 32 && !PP.readBits(1);) JP++;
                JP < 32 && PP.skipBits(JP)
              }
              JP = PP.readBits(1), JP && (GP = PP.readBits(5), PP.skipBits(32), PP.skipBits(5), PP.skipBits(5))
            }
            const RP = PP.readBits(1),
              AP = PP.readBits(5);
            for (let fP = 0; fP <= AP; fP++) {
              PP.skipBits(12);
              const AP = PP.readBits(5);
              if (0 === fP && (sP = AP), AP > 7) {
                const JP = PP.readBits(1);
                0 === fP && (SP = JP)
              }
              if (JP) {
                if (PP.readBits(1)) {
                  const JP = GP + 1;
                  PP.skipBits(JP), PP.skipBits(JP), PP.skipBits(1)
                }
              }
              if (RP) {
                PP.readBits(1) && PP.skipBits(4)
              }
            }
          }
          const lP = PP.readBits(4),
            wP = PP.readBits(4),
            gP = lP + 1;
          PP.skipBits(gP);
          const jP = wP + 1;
          PP.skipBits(jP);
          let vP = 0;
          if (vP = fP ? 0 : PP.readBits(1), vP && (PP.skipBits(4), PP.skipBits(3)), PP.skipBits(1), PP.skipBits(1), PP.skipBits(1), !fP) {
            PP.skipBits(1), PP.skipBits(1), PP.skipBits(1), PP.skipBits(1);
            const JP = PP.readBits(1);
            JP && (PP.skipBits(1), PP.skipBits(1));
            let RP = 0;
            if (RP = PP.readBits(1) ? 2 : PP.readBits(1), RP > 0) {
              PP.readBits(1) || PP.skipBits(1)
            }
            JP && PP.skipBits(3)
          }
          PP.skipBits(1), PP.skipBits(1), PP.skipBits(1);
          const yP = PP.readBits(1);
          let zP = 8;
          if (2 === AP && yP) {
            zP = PP.readBits(1) ? 12 : 10
          } else AP <= 2 && (zP = yP ? 10 : 8);
          let pP = 0;
          1 !== AP && (pP = PP.readBits(1));
          let xP = 2,
            LP = 2,
            HP = 2;
          PP.readBits(1) && (xP = PP.readBits(8), LP = PP.readBits(8), HP = PP.readBits(8));
          let ZP = 0,
            nP = 1,
            DP = 1,
            TP = 0;
          return pP ? ZP = PP.readBits(1) : 1 === xP && 13 === LP && 0 === HP ? (ZP = 1, nP = 0, DP = 0) : (ZP = PP.readBits(1), 0 === AP ? (nP = 1, DP = 1) : 1 === AP ? (nP = 0, DP = 0) : 12 === zP ? (nP = PP.readBits(1), DP = nP ? PP.readBits(1) : 0) : (nP = 1, DP = 0), nP && DP && (TP = PP.readBits(2))), {
            profile: AP,
            level: sP,
            tier: SP,
            bitDepth: zP,
            monochrome: pP,
            chromaSubsamplingX: nP,
            chromaSubsamplingY: DP,
            chromaSamplePosition: TP,
            videoFullRangeFlag: ZP,
            colourPrimaries: xP,
            transferCharacteristics: LP,
            matrixCoefficients: HP
          }
        }
        return null
      },
      BP = PP => 2 !== PP.colourPrimaries || 2 !== PP.transferCharacteristics || 2 !== PP.matrixCoefficients,
      QP = PP => {
        const JP = (0, fP.md)(PP),
          RP = JP.getUint8(9),
          AP = JP.getUint16(10, !0),
          sP = JP.getUint32(12, !0),
          SP = JP.getInt16(16, !0),
          GP = JP.getUint8(18);
        let lP = null;
        return GP && (lP = PP.subarray(19, 21 + RP)), {
          outputChannelCount: RP,
          preSkip: AP,
          inputSampleRate: sP,
          outputGain: SP,
          channelMappingFamily: GP,
          channelMappingTable: lP
        }
      },
      CP = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      MP = PP => {
        const JP = PP[0] >> 3,
          RP = 3 & PP[0];
        let AP;
        return AP = 0 === RP ? 1 : 1 === RP || 2 === RP ? 2 : 63 & PP[1], {
          durationInSamples: CP[JP] * AP
        }
      },
      UP = PP => {
        if (PP.length < 7) throw new Error("Setup header is too short.");
        if (5 !== PP[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...PP.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const JP = PP.length,
          RP = new Uint8Array(JP);
        for (let IP = 0; IP < JP; IP++) RP[IP] = PP[JP - 1 - IP];
        const AP = new IP.d(RP);
        let fP = 0;
        for (; AP.getBitsLeft() > 97;)
          if (1 === AP.readBits(1)) {
            fP = AP.pos;
            break
          } if (0 === fP) throw new Error("Invalid Setup header: framing bit not found.");
        let sP = 0,
          SP = !1,
          GP = 0;
        for (; AP.getBitsLeft() >= 97;) {
          const PP = AP.pos,
            JP = AP.readBits(8),
            RP = AP.readBits(16),
            fP = AP.readBits(16);
          if (JP > 63 || 0 !== RP || 0 !== fP) {
            AP.pos = PP;
            break
          }
          if (AP.skipBits(1), sP++, sP > 64) break;
          AP.clone().readBits(6) + 1 === sP && (SP = !0, GP = sP)
        }
        if (!SP) throw new Error("Invalid Setup header: mode header not found.");
        if (GP > 63) throw new Error(`Unsupported mode count: ${GP}.`);
        const lP = GP;
        AP.pos = 0, AP.skipBits(fP);
        const wP = Array(lP).fill(0);
        for (let IP = lP - 1; IP >= 0; IP--) AP.skipBits(40), wP[IP] = AP.readBits(1);
        return {
          modeBlockflags: wP
        }
      },
      tP = (PP, JP, RP) => {
        switch (PP) {
          case "avc":
            for (const PP of ((PP, JP) => {
                if (JP.description) {
                  const RP = 3 & (0, fP.pd)(JP.description)[4];
                  return vP(PP, RP + 1)
                }
                return jP(PP)
              })(RP, JP)) {
              const JP = RP[PP.offset],
                AP = yP(JP);
              if (AP >= lP.NON_IDR_SLICE && AP <= lP.SLICE_DPC) return "delta";
              if (AP === lP.IDR) return "key";
              if (AP === lP.SEI && !(0, fP.Bb)()) {
                const JP = RP.subarray(PP.offset, PP.offset + PP.length),
                  AP = zP(JP);
                let sP = 1;
                do {
                  let PP = 0;
                  for (;;) {
                    const JP = AP[sP++];
                    if (void 0 === JP) break;
                    if (PP += JP, JP < 255) break
                  }
                  let JP = 0;
                  for (;;) {
                    const PP = AP[sP++];
                    if (void 0 === PP) break;
                    if (JP += PP, PP < 255) break
                  }
                  if (PP === 6) {
                    const PP = new IP.d(AP);
                    PP.pos = 8 * sP;
                    const JP = (0, fP.Jc)(PP),
                      RP = PP.readBits(1);
                    if (0 === JP && 1 === RP) return "key"
                  }
                  sP += JP
                } while (sP < AP.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const PP of aP(RP, JP)) {
              const JP = YP(RP[PP.offset]);
              if (JP < wP.BLA_W_LP) return "delta";
              if (JP <= wP.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & RP[0]) ? "key" : "delta";
          case "vp9": {
            const PP = new IP.d(RP);
            if (2 !== PP.readBits(2)) return null;
            const JP = PP.readBits(1);
            3 === (PP.readBits(1) << 1) + JP && PP.skipBits(1);
            if (PP.readBits(1)) return null;
            return 0 === PP.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let PP = !1;
            for (const {
                type: JP,
                data: AP
              }
              of dP(RP))
              if (1 === JP) {
                const JP = new IP.d(AP);
                JP.skipBits(4), PP = !!JP.readBits(1)
              } else if (3 === JP || 6 === JP || 7 === JP) {
              if (PP) return "key";
              const JP = new IP.d(AP);
              if (JP.readBits(1)) return null;
              return 0 === JP.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, fP.E)(PP), (0, fP.I)(!1)
        }
      };
    var bP;
    ! function(PP) {
      PP[PP.STREAMINFO = 0] = "STREAMINFO", PP[PP.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", PP[PP.PICTURE = 6] = "PICTURE"
    }(bP || (bP = {}));
    const VP = (PP, JP, RP) => {
        const AP = [PP],
          sP = fP.hd.encode(gP.b);
        let SP = new Uint8Array(4 + sP.length),
          GP = new DataView(SP.buffer);
        GP.setUint32(0, sP.length, !0), SP.set(sP, 4), AP.push(SP);
        const lP = [],
          wP = (PP, JP) => {
            const RP = `${PP}=${JP}`,
              sP = fP.hd.encode(RP);
            SP = new Uint8Array(4 + sP.length), GP = new DataView(SP.buffer), GP.setUint32(0, sP.length, !0), SP.set(sP, 4), AP.push(SP), lP.push(PP)
          };
        for (const {
            key: gP,
            value: zP
          }
          of(0, fP.jc)(JP)) switch (gP) {
          case "title":
            wP("TITLE", zP);
            break;
          case "description":
            wP("DESCRIPTION", zP);
            break;
          case "artist":
            wP("ARTIST", zP);
            break;
          case "album":
            wP("ALBUM", zP);
            break;
          case "albumArtist":
            wP("ALBUMARTIST", zP);
            break;
          case "genre":
            wP("GENRE", zP);
            break;
          case "date":
            wP("DATE", zP.toISOString().slice(0, 10));
            break;
          case "comment":
            wP("COMMENT", zP);
            break;
          case "lyrics":
            wP("LYRICS", zP);
            break;
          case "trackNumber":
            wP("TRACKNUMBER", zP.toString());
            break;
          case "tracksTotal":
            wP("TRACKTOTAL", zP.toString());
            break;
          case "discNumber":
            wP("DISCNUMBER", zP.toString());
            break;
          case "discsTotal":
            wP("DISCTOTAL", zP.toString());
            break;
          case "beatsPerMinute":
            wP("BPM", zP.toString());
            break;
          case "images":
            if (!RP) break;
            for (const PP of zP) {
              const JP = "coverFront" === PP.kind ? 3 : "coverBack" === PP.kind ? 4 : 0,
                RP = new Uint8Array(PP.mimeType.length);
              for (let fP = 0; fP < PP.mimeType.length; fP++) RP[fP] = PP.mimeType.charCodeAt(fP);
              const AP = fP.hd.encode(PP.description ?? ""),
                sP = new Uint8Array(8 + RP.length + 4 + AP.length + 16 + 4 + PP.data.length),
                SP = (0, fP.md)(sP);
              SP.setUint32(0, JP, !1), SP.setUint32(4, RP.length, !1), sP.set(RP, 8), SP.setUint32(8 + RP.length, AP.length, !1), sP.set(AP, 12 + RP.length), SP.setUint32(28 + RP.length + AP.length, PP.data.length, !1), sP.set(PP.data, 32 + RP.length + AP.length);
              wP("METADATA_BLOCK_PICTURE", (0, fP.O)(sP))
            }
            break;
          case "raw":
            break;
          default:
            (0, fP.E)(gP)
        }
        if (JP.raw)
          for (const fP in JP.raw) {
            const PP = JP.raw[fP] ?? JP.raw[fP.toLowerCase()];
            if ("vendor" !== fP && null != PP && !lP.includes(fP))
              if ("string" === typeof PP) wP(fP, PP);
              else if (Array.isArray(PP)) {
              if (PP.every((PP => "string" === typeof PP)))
                for (const JP of PP) wP(fP, JP)
            }
          }
        const IP = new Uint8Array(4);
        (0, fP.md)(IP).setUint32(0, lP.length, !0), AP.splice(2, 0, IP);
        const jP = AP.reduce(((PP, JP) => PP + JP.length), 0),
          vP = new Uint8Array(jP);
        let yP = 0;
        for (const fP of AP) vP.set(fP, yP), yP += fP.length;
        return vP
      },
      EP = PP => {
        if (PP.length < 7) return null;
        if (11 !== PP[0] || 119 !== PP[1]) return null;
        const JP = new IP.d(PP);
        JP.skipBits(16), JP.skipBits(16);
        const RP = JP.readBits(2);
        if (3 === RP) return null;
        const AP = JP.readBits(6),
          fP = JP.readBits(5);
        if (fP > 8) return null;
        const sP = JP.readBits(3),
          SP = JP.readBits(3);
        0 !== (1 & SP) && 1 !== SP && JP.skipBits(2), 0 !== (4 & SP) && JP.skipBits(2), 2 === SP && JP.skipBits(2);
        return {
          fscod: RP,
          bsid: fP,
          bsmod: sP,
          acmod: SP,
          lfeon: JP.readBits(1),
          bitRateCode: Math.floor(AP / 2)
        }
      },
      uP = new Uint8Array([5, 4, 65, 67, 45, 51]),
      PJ = new Uint8Array([5, 4, 69, 65, 67, 51]),
      JJ = [1, 2, 3, 6],
      RJ = PP => {
        if (PP.length < 6) return null;
        if (11 !== PP[0] || 119 !== PP[1]) return null;
        const JP = new IP.d(PP);
        JP.skipBits(16);
        const RP = JP.readBits(2);
        if (JP.skipBits(3), 0 !== RP && 2 !== RP) return null;
        const AP = JP.readBits(11),
          fP = JP.readBits(2);
        let sP, lP = 0;
        3 === fP ? (lP = JP.readBits(2), sP = 3) : sP = JP.readBits(2);
        const wP = JP.readBits(3),
          gP = JP.readBits(1),
          jP = JP.readBits(5);
        if (jP < 11 || jP > 16) return null;
        const vP = JJ[sP];
        let yP;
        yP = fP < 3 ? SP[fP] / 1e3 : GP[lP] / 1e3;
        return {
          dataRate: Math.round((AP + 1) * yP / (16 * vP)),
          substreams: [{
            fscod: fP,
            fscod2: lP,
            bsid: jP,
            bsmod: 0,
            acmod: wP,
            lfeon: gP,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      AJ = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      fJ = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      sJ = [16, 16, 20, 20, 0, 24, 24, 0],
      SJ = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      GJ = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      lJ = [32e3, 44100, 48e3, 0],
      wJ = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      IJ = [512, 1024, 2048, 4096],
      gJ = PP => {
        const JP = jJ(PP),
          RP = (0, fP.md)(PP);
        let AP = JP ? 4 * Math.ceil(JP.frameSize / 4) : 0,
          sP = null;
        for (; AP + 4 <= PP.length && 1683496997 === RP.getUint32(AP);) {
          const JP = vJ(PP.subarray(AP));
          if (!JP) break;
          sP ??= JP, AP += JP.frameSize
        }
        if (JP) return {
          frameSize: sP ? AP : JP.frameSize,
          sampleRate: JP.sampleRate,
          numberOfChannels: JP.numberOfChannels,
          sampleCount: JP.sampleCount,
          channelLayout: JP.channelLayout,
          pcmResolution: JP.pcmResolution,
          bitRate: JP.bitRate,
          core: JP,
          hasExtensions: null !== sP
        };
        if (!sP?.asset) return null;
        const {
          asset: SP
        } = sP;
        return {
          frameSize: AP,
          sampleRate: SP.sampleRate,
          numberOfChannels: SP.numberOfChannels,
          sampleCount: SP.sampleCount,
          channelLayout: SP.channelLayout,
          pcmResolution: SP.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      jJ = PP => {
        if (PP.length < 18) return null;
        if (127 !== PP[0] || 254 !== PP[1] || 128 !== PP[2] || 1 !== PP[3]) return null;
        const JP = new IP.d(PP);
        if (JP.skipBits(32), JP.skipBits(1), 31 !== JP.readBits(5)) return null;
        const RP = JP.readBits(1),
          AP = JP.readBits(7) + 1;
        if (AP % 8 !== 0) return null;
        const fP = JP.readBits(14) + 1;
        if (fP < 96) return null;
        const sP = JP.readBits(6);
        if (sP >= SJ.length) return null;
        const SP = AJ[JP.readBits(4)];
        if (0 === SP) return null;
        const GP = fJ[JP.readBits(5)];
        if (0 !== JP.readBits(1)) return null;
        JP.skipBits(4), JP.skipBits(5);
        const lP = JP.readBits(2);
        if (3 === lP) return null;
        JP.skipBits(1), RP && JP.skipBits(16), JP.skipBits(7);
        const wP = sJ[JP.readBits(3)];
        if (0 === wP) return null;
        const gP = 0 !== lP;
        return {
          frameSize: fP,
          sampleRate: SP,
          numberOfChannels: SJ[sP] + (gP ? 1 : 0),
          sampleCount: 32 * AP,
          channelLayout: GJ[sP] | (gP ? 8 : 0),
          amode: sP,
          lfePresent: gP,
          bitRate: GP,
          pcmResolution: wP
        }
      },
      vJ = PP => {
        if (PP.length < 10) return null;
        if (100 !== PP[0] || 88 !== PP[1] || 32 !== PP[2] || 37 !== PP[3]) return null;
        const JP = new IP.d(PP);
        JP.skipBits(32), JP.skipBits(8);
        const RP = JP.readBits(2),
          AP = JP.readBits(1),
          sP = 8 + 4 * AP,
          SP = 16 + 4 * AP;
        JP.skipBits(sP);
        const GP = JP.readBits(SP) + 1,
          lP = {
            frameSize: GP,
            asset: null
          };
        if (!JP.readBits(1)) return lP;
        const wP = lJ[JP.readBits(2)],
          gP = 512 * (JP.readBits(3) + 1);
        JP.readBits(1) && JP.skipBits(36);
        const jP = JP.readBits(3) + 1,
          vP = JP.readBits(3) + 1,
          yP = [];
        for (let fP = 0; fP < jP; fP++) yP.push(JP.readBits(RP + 1));
        for (const IP of yP) JP.skipBits(8 * (0, fP.Ec)(IP));
        if (JP.readBits(1)) {
          JP.skipBits(2);
          const PP = JP.readBits(2) + 1 << 2,
            RP = JP.readBits(2) + 1;
          JP.skipBits(RP * PP)
        }
        for (let fP = 0; fP < vP; fP++) JP.skipBits(SP);
        JP.skipBits(9), JP.skipBits(3), JP.readBits(1) && JP.skipBits(4), JP.readBits(1) && JP.skipBits(24), JP.readBits(1) && JP.skipBits(8 * (JP.readBits(10) + 1));
        const zP = JP.readBits(5) + 1,
          pP = wJ[JP.readBits(4)],
          xP = JP.readBits(8) + 1;
        let LP = 0;
        if (JP.readBits(1) && (xP > 2 && JP.skipBits(1), xP > 6 && JP.skipBits(1), JP.readBits(1))) {
          const PP = JP.readBits(2) + 1 << 2;
          LP = JP.readBits(PP)
        }
        return 0 === wP || JP.getBitsLeft() < 0 ? lP : {
          frameSize: GP,
          asset: {
            sampleRate: pP,
            numberOfChannels: xP,
            sampleCount: Math.round(gP * pP / wP),
            channelLayout: LP,
            pcmResolution: zP
          }
        }
      },
      yJ = PP => {
        const JP = new Uint8Array(20),
          RP = (0, fP.md)(JP);
        RP.setUint32(0, PP.sampleRate), RP.setUint32(4, PP.bitRate), RP.setUint32(8, PP.bitRate), JP[12] = PP.pcmResolution;
        const AP = PP.core && !PP.hasExtensions ? 1 : 0,
          sP = new IP.d(JP);
        return sP.seekToByte(13), sP.writeBits(2, Math.max(IJ.indexOf(PP.sampleCount), 0)), sP.writeBits(5, AP), sP.writeBits(1, PP.core?.lfePresent ? 1 : 0), sP.writeBits(6, PP.core?.amode ?? 0), sP.writeBits(14, PP.core ? PP.core.frameSize - 1 : 0), sP.writeBits(1, 0), sP.writeBits(3, 0), sP.writeBits(16, PP.channelLayout), sP.writeBits(1, 0), sP.writeBits(1, 0), sP.writeBits(1, 0), sP.writeBits(5, 0), JP
      }
  },
  44142: (PP, JP, RP) => {
    RP.d(JP, {
      C: () => mP,
      F: () => WP,
      I: () => iP,
      L: () => YP,
      M: () => kP,
      N: () => qP,
      R: () => cP,
      c: () => lP,
      e: () => IP,
      f: () => GP,
      h: () => hP,
      l: () => SP,
      m: () => wP,
      o: () => sP,
      q: () => jP,
      u: () => TP,
      v: () => HP,
      w: () => DP,
      x: () => nP,
      z: () => ZP
    });
    var AP = RP(44149),
      fP = RP(44102);
    const sP = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      SP = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      GP = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      lP = [...GP, ...SP],
      wP = ["webvtt"],
      IP = [{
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
      gP = [{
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
      jP = [{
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
      vP = [{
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
      yP = ".01.01.01.01.00",
      zP = ".0.110.01.01.01.0",
      pP = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      xP = ["dtsc", "dtsh", "dtsl", "dtse"],
      LP = [{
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
      HP = (PP, JP, RP, AP, sP) => {
        if ("avc" === PP) {
          const PP = 100,
            sP = Math.ceil(JP / 16) * Math.ceil(RP / 16),
            SP = IP.find((PP => sP <= PP.maxMacroblocks && AP <= PP.maxBitrate)) ?? (0, fP.nc)(IP),
            GP = SP ? SP.level : 0;
          return `avc1.${PP.toString(16).padStart(2,"0")}${"00"}${GP.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === PP) {
          const PP = "",
            sP = 1,
            SP = "6",
            GP = JP * RP,
            lP = gP.find((PP => GP <= PP.maxPictureSize && AP <= PP.maxBitrate)) ?? (0, fP.nc)(gP),
            wP = "B0";
          return `hev1.${PP}${sP}.${SP}.${lP.tier}${lP.level}.${wP}`
        }
        if ("vp8" === PP) return "vp8";
        if ("vp9" === PP) {
          const PP = JP * RP,
            sP = "08";
          return `vp09.${"00"}.${(jP.find((JP=>PP<=JP.maxPictureSize&&AP<=JP.maxBitrate))??(0,fP.nc)(jP)).level.toString().padStart(2,"0")}.${sP}`
        }
        if ("av1" === PP) {
          const PP = 0,
            sP = JP * RP,
            SP = vP.find((PP => sP <= PP.maxPictureSize && AP <= PP.maxBitrate)) ?? (0, fP.nc)(vP),
            GP = "08";
          return `av01.${PP}.${SP.level.toString().padStart(2,"0")}${SP.tier}.${GP}`
        }
        if ("prores" === PP) {
          const PP = 2073600,
            fP = Math.pow(JP * RP / PP, .95),
            SP = LP.filter((PP => PP.alpha === sP));
          let GP = SP[0].fourCc,
            lP = 1 / 0;
          for (const {
              fourCc: JP,
              bitrate: RP
            }
            of SP) {
            const PP = Math.abs(RP * fP - AP);
            PP < lP && (lP = PP, GP = JP)
          }
          return GP
        }
        throw (0, fP.E)(PP), new TypeError(`Unhandled codec '${String(PP)}'.`)
      },
      ZP = PP => {
        const JP = PP.split(".");
        return [1, 1, Number(JP[1]), 2, 1, Number(JP[2]), 3, 1, Number(JP[3]), 4, 1, JP[4] ? Number(JP[4]) : 1]
      },
      nP = PP => {
        const JP = PP.split("."),
          RP = Number(JP[1]),
          AP = JP[2],
          fP = (RP << 5) + Number(AP.slice(0, -1)),
          sP = "H" === AP.slice(-1) ? 1 : 0,
          SP = Number(JP[3]);
        return [129, fP, (sP << 7) + ((8 === SP ? 0 : 1) << 6) + ((12 === SP ? 1 : 0) << 5) + ((JP[4] ? Number(JP[4]) : 0) << 4) + ((JP[5] ? Number(JP[5][0]) : 1) << 3) + ((JP[5] ? Number(JP[5][1]) : 1) << 2) + (JP[5] ? Number(JP[5][2]) : 0), 0]
      },
      DP = PP => {
        const {
          codec: JP,
          codecDescription: RP,
          colorSpace: sP,
          avcCodecInfo: SP,
          hevcCodecInfo: GP,
          vp9CodecInfo: lP,
          av1CodecInfo: wP,
          proresFormat: IP
        } = PP;
        if ("avc" === JP) {
          if ((0, fP.I)(null !== PP.avcType), SP) {
            const JP = new Uint8Array([SP.avcProfileIndication, SP.profileCompatibility, SP.avcLevelIndication]);
            return `avc${PP.avcType}.${(0,fP.Q)(JP)}`
          }
          if (!RP || RP.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${PP.avcType}.${(0,fP.Q)(RP.subarray(1,4))}`
        }
        if ("hevc" === JP) {
          let PP, JP, AP, sP, SP, lP;
          if (GP) PP = GP.generalProfileSpace, JP = GP.generalProfileIdc, AP = (0, fP.Lc)(GP.generalProfileCompatibilityFlags), sP = GP.generalTierFlag, SP = GP.generalLevelIdc, lP = [...GP.generalConstraintIndicatorFlags];
          else {
            if (!RP || RP.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const GP = (0, fP.md)(RP),
              wP = GP.getUint8(1);
            PP = wP >> 6 & 3, JP = 31 & wP, AP = (0, fP.Lc)(GP.getUint32(2)), sP = wP >> 5 & 1, SP = GP.getUint8(12), lP = [];
            for (let PP = 0; PP < 6; PP++) lP.push(GP.getUint8(6 + PP))
          }
          let wP = "hev1.";
          for (wP += ["", "A", "B", "C"][PP] + JP, wP += ".", wP += AP.toString(16).toUpperCase(), wP += ".", wP += 0 === sP ? "L" : "H", wP += SP; lP.length > 0 && 0 === lP[lP.length - 1];) lP.pop();
          return lP.length > 0 && (wP += ".", wP += lP.map((PP => PP.toString(16).toUpperCase())).join(".")), wP
        }
        if ("vp8" === JP) return "vp8";
        if ("vp9" === JP) {
          if (!lP) {
            const JP = PP.width * PP.height;
            let RP = (0, fP.nc)(jP).level;
            for (const PP of jP)
              if (JP <= PP.maxPictureSize) {
                RP = PP.level;
                break
              } return `vp09.00.${RP.toString().padStart(2,"0")}.08`
          }
          let JP = `vp09.${lP.profile.toString().padStart(2,"0")}.${lP.level.toString().padStart(2,"0")}.${lP.bitDepth.toString().padStart(2,"0")}.${lP.chromaSubsampling.toString().padStart(2,"0")}`;
          return JP += `.${lP.colourPrimaries.toString().padStart(2,"0")}.${lP.transferCharacteristics.toString().padStart(2,"0")}.${lP.matrixCoefficients.toString().padStart(2,"0")}.${lP.videoFullRangeFlag.toString().padStart(2,"0")}`, JP.endsWith(yP) && (JP = JP.slice(0, -15)), JP
        }
        if ("av1" === JP) {
          if (!wP) {
            const JP = PP.width * PP.height;
            let RP = (0, fP.nc)(jP).level;
            for (const PP of jP)
              if (JP <= PP.maxPictureSize) {
                RP = PP.level;
                break
              } return `av01.0.${RP.toString().padStart(2,"0")}M.08`
          }
          const JP = wP.profile,
            RP = wP.level.toString().padStart(2, "0"),
            SP = wP.tier ? "H" : "M",
            GP = wP.bitDepth.toString().padStart(2, "0"),
            lP = wP.monochrome ? "1" : "0",
            IP = 100 * wP.chromaSubsamplingX + 10 * wP.chromaSubsamplingY + 1 * (wP.chromaSubsamplingX && wP.chromaSubsamplingY ? wP.chromaSamplePosition : 0);
          let gP, vP, yP, pP;
          (0, AP.n)(wP) ? (gP = wP.colourPrimaries, vP = wP.transferCharacteristics, yP = wP.matrixCoefficients, pP = wP.videoFullRangeFlag) : (gP = sP?.primaries ? fP.e[sP.primaries] : 1, vP = sP?.transfer ? fP.r[sP.transfer] : 1, yP = sP?.matrix ? fP.l[sP.matrix] : 1, pP = sP?.fullRange ? 1 : 0);
          let xP = `av01.${JP}.${RP}${SP}.${GP}`;
          return xP += `.${lP}.${IP.toString().padStart(3,"0")}`, xP += `.${gP.toString().padStart(2,"0")}`, xP += `.${vP.toString().padStart(2,"0")}`, xP += `.${yP.toString().padStart(2,"0")}`, xP += `.${pP}`, xP.endsWith(zP) && (xP = xP.slice(0, -17)), xP
        }
        if ("prores" === JP) return IP ?? "apch";
        throw null !== JP && (0, fP.E)(JP), new TypeError(`Unhandled codec '${JP}'.`)
      },
      TP = (PP, JP, RP) => {
        if ("aac" === PP) return JP >= 2 && RP <= 24e3 ? "mp4a.40.29" : RP <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === PP) return "mp3";
        if ("opus" === PP) return "opus";
        if ("vorbis" === PP) return "vorbis";
        if ("flac" === PP) return "flac";
        if ("ac3" === PP) return "ac-3";
        if ("eac3" === PP) return "ec-3";
        if ("dts" === PP) return "dtsc";
        if (SP.includes(PP)) return PP;
        throw new TypeError(`Unhandled codec '${PP}'.`)
      },
      hP = 48e3,
      aP = /^pcm-([usf])(\d+)(be)?$/,
      YP = PP => {
        if ((0, fP.I)(SP.includes(PP)), "ulaw" === PP) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === PP) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const JP = aP.exec(PP);
        let RP;
        (0, fP.I)(JP), RP = "u" === JP[1] ? "unsigned" : "s" === JP[1] ? "signed" : "float";
        return {
          dataType: RP,
          sampleSize: Number(JP[2]) / 8,
          littleEndian: "be" !== JP[3],
          silentValue: "pcm-u8" === PP ? 128 : 0
        }
      },
      iP = PP => PP.startsWith("avc1") || PP.startsWith("avc3") ? "avc" : PP.startsWith("hev1") || PP.startsWith("hvc1") ? "hevc" : "vp8" === PP ? "vp8" : PP.startsWith("vp09") ? "vp9" : PP.startsWith("av01") ? "av1" : pP.includes(PP) ? "prores" : "mp3" === PP || "mp4a.69" === PP || "mp4a.6B" === PP || "mp4a.6b" === PP || "mp4a.40.34" === PP ? "mp3" : PP.startsWith("mp4a.40.") || "mp4a.67" === PP ? "aac" : "opus" === PP || "Opus" === PP ? "opus" : "vorbis" === PP ? "vorbis" : "flac" === PP ? "flac" : "ac-3" === PP || "ac3" === PP ? "ac3" : "ec-3" === PP || "eac3" === PP ? "eac3" : xP.includes(PP) ? "dts" : "ulaw" === PP ? "ulaw" : "alaw" === PP ? "alaw" : aP.test(PP) ? PP : "webvtt" === PP ? "webvtt" : null,
      WP = PP => "avc" === PP ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === PP ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      mP = PP => "aac" === PP ? {
        aac: {
          format: "aac"
        }
      } : "opus" === PP ? {
        opus: {
          format: "opus"
        }
      } : {},
      OP = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...pP],
      rP = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      XP = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      oP = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      NP = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      cP = (PP, JP) => {
        if (!PP) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof PP) throw new TypeError("Video chunk metadata must be an object.");
        if (!PP.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof PP.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof PP.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!OP.some((JP => PP.decoderConfig.codec.startsWith(JP)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(PP.decoderConfig.codedWidth) || PP.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(PP.decoderConfig.codedHeight) || PP.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== PP.decoderConfig.displayAspectWidth && (!Number.isInteger(PP.decoderConfig.displayAspectWidth) || PP.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== PP.decoderConfig.displayAspectHeight && (!Number.isInteger(PP.decoderConfig.displayAspectHeight) || PP.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== PP.decoderConfig.displayAspectWidth !== (void 0 !== PP.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== PP.decoderConfig.description && !(0, fP.yb)(PP.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== PP.decoderConfig.colorSpace) {
          const {
            colorSpace: JP
          } = PP.decoderConfig;
          if ("object" !== typeof JP) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const RP = Object.keys(fP.e);
          if (null != JP.primaries && !RP.includes(JP.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${RP.join(", ")}.`);
          const AP = Object.keys(fP.r);
          if (null != JP.transfer && !AP.includes(JP.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${AP.join(", ")}.`);
          const sP = Object.keys(fP.l);
          if (null != JP.matrix && !sP.includes(JP.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${sP.join(", ")}.`);
          if (null != JP.fullRange && "boolean" !== typeof JP.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (PP.decoderConfig.codec.startsWith("avc1") || PP.decoderConfig.codec.startsWith("avc3")) {
          if (!rP.test(PP.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (PP.decoderConfig.codec.startsWith("hev1") || PP.decoderConfig.codec.startsWith("hvc1")) {
          if (!XP.test(PP.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (PP.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== PP.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (PP.decoderConfig.codec.startsWith("vp09")) {
          if (!oP.test(PP.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (PP.decoderConfig.codec.startsWith("av01")) {
          if (!NP.test(PP.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (pP.some((JP => PP.decoderConfig.codec.startsWith(JP))) && !pP.some((JP => PP.decoderConfig.codec === JP))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${pP.join(", ")}.`);
        if (null !== JP && iP(PP.decoderConfig.codec) !== JP) throw new TypeError(`Video chunk metadata decoder configuration codec string '${PP.decoderConfig.codec}' does not fit to the track codec '${JP}'.`)
      },
      FP = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      kP = (PP, JP) => {
        if (!PP) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof PP) throw new TypeError("Audio chunk metadata must be an object.");
        if (!PP.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof PP.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof PP.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!FP.some((JP => PP.decoderConfig.codec.startsWith(JP)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(PP.decoderConfig.sampleRate) || PP.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(PP.decoderConfig.numberOfChannels) || PP.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== PP.decoderConfig.description && !(0, fP.yb)(PP.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (PP.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== PP.decoderConfig.codec && "mp4a.6B" !== PP.decoderConfig.codec && "mp4a.6b" !== PP.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(PP.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (PP.decoderConfig.codec.startsWith("mp3") || PP.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== PP.decoderConfig.codec && "mp4a.69" !== PP.decoderConfig.codec && "mp4a.6B" !== PP.decoderConfig.codec && "mp4a.6b" !== PP.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (PP.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== PP.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (PP.decoderConfig.description && PP.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (PP.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== PP.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!PP.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (PP.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== PP.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const JP = 42;
          if (!PP.decoderConfig.description || PP.decoderConfig.description.byteLength < JP) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (PP.decoderConfig.codec.startsWith("ac-3") || PP.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== PP.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (PP.decoderConfig.codec.startsWith("ec-3") || PP.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== PP.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (PP.decoderConfig.codec.startsWith("dts")) {
          if (!xP.includes(PP.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${xP.join(", ")}.`)
        } else if ((PP.decoderConfig.codec.startsWith("pcm") || PP.decoderConfig.codec.startsWith("ulaw") || PP.decoderConfig.codec.startsWith("alaw")) && !SP.includes(PP.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${SP.join(", ")}).`);
        if (null !== JP && iP(PP.decoderConfig.codec) !== JP) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${PP.decoderConfig.codec}' does not fit to the track codec '${JP}'.`)
      },
      qP = PP => {
        if (!PP) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof PP) throw new TypeError("Subtitle metadata must be an object.");
        if (!PP.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof PP.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof PP.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  44189: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => jP,
      d: () => gP,
      f: () => xP,
      i: () => lP,
      j: () => LP,
      l: () => wP,
      o: () => SP
    });
    var AP = RP(44142),
      fP = RP(44102),
      sP = RP(44191);
    new Map, new Map;
    const SP = PP => {
        if (!PP || "object" !== typeof PP) throw new TypeError("Encoding config must be an object.");
        if (!AP.o.includes(PP.codec)) throw new TypeError(`Invalid video codec '${PP.codec}'. Must be one of: ${AP.o.join(", ")}.`);
        const JP = PP.bitrate;
        if (void 0 === PP.quality && void 0 === JP) throw new TypeError("config.quality must be provided.");
        if (void 0 !== PP.quality && void 0 !== JP) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== PP.quality && !(PP.quality instanceof jP)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== JP && !(JP instanceof jP) && (!Number.isInteger(JP) || JP <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== PP.keyFrameInterval && (!Number.isFinite(PP.keyFrameInterval) || PP.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== PP.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(PP.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== PP.transform) {
          if ("object" !== typeof PP.transform || !PP.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== PP.transform.width && (!Number.isInteger(PP.transform.width) || PP.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== PP.transform.height && (!Number.isInteger(PP.transform.height) || PP.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== PP.transform.fit && !["fill", "contain", "cover"].includes(PP.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== PP.transform.width && void 0 !== PP.transform.height && void 0 === PP.transform.fit && !["fill", "contain", "cover"].includes(PP.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== PP.transform.fit && ["fill", "contain", "cover"].includes(PP.sizeChangeBehavior) && PP.transform.fit !== PP.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== PP.transform.rotate && ![0, 90, 180, 270].includes(PP.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== PP.transform.flip && "boolean" !== typeof PP.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== PP.transform.crop && (0, sP.l)(PP.transform.crop, "config.transform."), void 0 !== PP.transform.process && "function" !== typeof PP.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== PP.transform.frameRate && (!Number.isFinite(PP.transform.frameRate) || PP.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== PP.transform.force && "boolean" !== typeof PP.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== PP.onEncodedPacket && "function" !== typeof PP.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== PP.onEncoderConfig && "function" !== typeof PP.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== PP.onEncodedSample && "function" !== typeof PP.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        GP(PP.codec, PP)
      },
      GP = (PP, JP) => {
        if (!JP || "object" !== typeof JP) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== JP.alpha && !["discard", "keep"].includes(JP.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const RP = JP.bitrateMode;
        if (void 0 !== RP && !["constant", "variable"].includes(RP)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== JP.latencyMode && !["quality", "realtime"].includes(JP.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== JP.fullCodecString && "string" !== typeof JP.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== JP.fullCodecString && (0, AP.I)(JP.fullCodecString) !== PP) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${PP}).`);
        if (void 0 !== JP.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(JP.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== JP.scalabilityMode && "string" !== typeof JP.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== JP.contentHint && "string" !== typeof JP.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      lP = PP => {
        const JP = PP.bitrateMode,
          RP = PP.quality._toVideoRateControl(PP.codec, PP.width, PP.height, JP),
          sP = (JP, RP, fP) => ({
            codec: PP.fullCodecString ?? (0, AP.v)(PP.codec, PP.width, PP.height, fP, "keep" === PP.alpha),
            width: PP.width,
            height: PP.height,
            displayWidth: PP.squarePixelWidth,
            displayHeight: PP.squarePixelHeight,
            bitrate: JP,
            bitrateMode: RP,
            alpha: PP.alpha ?? "discard",
            framerate: PP.framerate,
            latencyMode: PP.latencyMode,
            hardwareAcceleration: PP.hardwareAcceleration,
            scalabilityMode: PP.scalabilityMode,
            contentHint: PP.contentHint,
            ...(0, AP.F)(PP.codec)
          }),
          SP = [];
        return null !== RP.quantizer && SP.push({
          config: sP(void 0, "quantizer", RP.bitrate),
          quantizer: RP.quantizer
        }), "quantizer" !== RP.bitrateMode && SP.push({
          config: sP(RP.bitrate, RP.bitrateMode, RP.bitrate),
          quantizer: null
        }), (0, fP.I)(SP.length > 0), SP
      },
      wP = PP => {
        if (!PP || "object" !== typeof PP) throw new TypeError("Encoding config must be an object.");
        if (!AP.c.includes(PP.codec)) throw new TypeError(`Invalid audio codec '${PP.codec}'. Must be one of: ${AP.c.join(", ")}.`);
        const JP = PP.bitrate;
        if (void 0 === PP.quality && void 0 === JP && !AP.l.includes(PP.codec) && "flac" !== PP.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== PP.quality && void 0 !== JP) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== PP.quality && !(PP.quality instanceof jP)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== JP && !(JP instanceof jP) && (!Number.isInteger(JP) || JP <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== PP.transform) {
          if ("object" !== typeof PP.transform || !PP.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== PP.transform.numberOfChannels && (!Number.isInteger(PP.transform.numberOfChannels) || PP.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== PP.transform.sampleRate && (!Number.isInteger(PP.transform.sampleRate) || PP.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== PP.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(PP.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== PP.transform.process && "function" !== typeof PP.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== PP.onEncodedPacket && "function" !== typeof PP.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== PP.onEncoderConfig && "function" !== typeof PP.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== PP.onEncodedSample && "function" !== typeof PP.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        IP(PP.codec, PP)
      },
      IP = (PP, JP) => {
        if (!JP || "object" !== typeof JP) throw new TypeError("Encoding options must be an object.");
        const RP = JP.bitrateMode;
        if (void 0 !== RP && !["constant", "variable"].includes(RP)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== JP.fullCodecString && "string" !== typeof JP.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== JP.fullCodecString && (0, AP.I)(JP.fullCodecString) !== PP) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${PP}).`)
      },
      gP = PP => {
        const JP = PP.bitrateMode;
        return {
          codec: PP.fullCodecString ?? (0, AP.u)(PP.codec, PP.numberOfChannels, PP.sampleRate),
          numberOfChannels: PP.numberOfChannels,
          sampleRate: PP.sampleRate,
          bitrate: PP.quality?._toAudioBitrate(PP.codec),
          bitrateMode: PP.quality?._bitrateMode ?? JP,
          ...(0, AP.C)(PP.codec)
        }
      };
    class jP {
      constructor(PP) {
        if ("number" !== typeof PP && "string" !== typeof PP || (PP = {
            quality: PP
          }), !PP || "object" !== typeof PP) throw new TypeError("options must be an object.");
        if (void 0 !== PP.bitrateMode && !["constant", "variable"].includes(PP.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in PP) {
          if ("string" === typeof PP.quality ? !(PP.quality in vP) : "number" !== typeof PP.quality || Number.isNaN(PP.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== PP.preferBitrate && "boolean" !== typeof PP.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in PP || "quantizer" in PP) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof PP.quality ? vP[PP.quality] : PP.quality, this._preferBitrate = PP.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== PP.bitrate && (!Number.isInteger(PP.bitrate) || PP.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== PP.quantizer && (!Number.isInteger(PP.quantizer) || PP.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === PP.bitrate && void 0 === PP.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in PP) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = PP.bitrate, this._quantizer = PP.quantizer
        }
        this._bitrateMode = PP.bitrateMode
      }
      _toVideoRateControl(PP, JP, RP, AP) {
        const sP = yP[PP];
        let SP, GP = null,
          lP = this._bitrateMode ?? AP ?? "variable";
        if (void 0 !== this._quantizer) {
          if (sP)
            if (this._quantizer < sP.min || this._quantizer > sP.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${PP}'; must be between ${sP.min} and ${sP.max}.`)
            } else GP = this._quantizer, void 0 === this._bitrate && (lP = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${PP}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && sP && !this._preferBitrate && ((0, fP.I)(void 0 !== this._quality), GP = (0, fP.W)(Math.round((0, fP.oc)(sP.worst, sP.best, this._quality)), sP.min, sP.max));
        if (void 0 !== this._bitrate) SP = this._bitrate;
        else {
          let AP = this._quality;
          void 0 === AP && ((0, fP.I)(null !== GP && sP), AP = (0, fP.W)((GP - sP.worst) / (sP.best - sP.worst), 0, 1)), SP = pP(PP, JP, RP, zP(AP))
        }
        return {
          quantizer: GP,
          bitrate: SP,
          bitrateMode: lP
        }
      }
      _toVideoBitrate(PP, JP, RP) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, fP.I)(void 0 !== this._quality), pP(PP, JP, RP, zP(this._quality)))
      }
      _toAudioBitrate(PP) {
        if (AP.l.includes(PP) || "flac" === PP) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const JP = zP(this._quality),
          RP = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [PP];
        if (!RP) throw new Error(`Unhandled codec: ${PP}`);
        let fP = RP * JP;
        if ("aac" === PP) {
          fP = [96e3, 128e3, 16e4, 192e3].reduce(((PP, JP) => Math.abs(JP - fP) < Math.abs(PP - fP) ? JP : PP))
        } else if ("opus" === PP || "vorbis" === PP) fP = Math.max(6e3, fP);
        else if ("mp3" === PP) {
          fP = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((PP, JP) => Math.abs(JP - fP) < Math.abs(PP - fP) ? JP : PP))
        }
        return 1e3 * Math.round(fP / 1e3)
      }
    }
    const vP = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      yP = {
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
      zP = PP => .3 * Math.exp(2.5538 * PP),
      pP = (PP, JP, RP, AP) => {
        const fP = JP * RP,
          sP = 3e6,
          SP = sP * Math.pow(fP / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [PP] * AP;
        return 1e3 * Math.ceil(SP / 1e3)
      },
      xP = (PP, JP) => "avc" === PP ? {
        avc: {
          quantizer: JP
        }
      } : "hevc" === PP ? {
        hevc: {
          quantizer: JP
        }
      } : "vp9" === PP ? {
        vp9: {
          quantizer: JP
        }
      } : "av1" === PP ? {
        av1: {
          quantizer: JP
        }
      } : void(0, fP.I)(!1),
      LP = (PP, JP) => void 0 !== PP ? PP : void 0 !== JP ? JP instanceof jP ? JP : new jP({
        bitrate: JP
      }) : void 0
  },
  44153: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    var AP, fP = RP(44102);
    ! function(PP) {
      PP[PP.Silent = 0] = "Silent", PP[PP.Errors = 1] = "Errors", PP[PP.Warnings = 2] = "Warnings", PP[PP.Info = 3] = "Info"
    }(AP || (AP = {}));
    class sP {
      constructor() {}
      static get level() {
        return sP._level
      }
      static set level(PP) {
        if (PP !== AP.Silent && PP !== AP.Errors && PP !== AP.Warnings && PP !== AP.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        sP._level = PP
      }
      static get _emitter() {
        return sP._emitterInstance ??= new fP.i
      }
      static on(PP, JP, RP) {
        return sP._emitter.on(PP, JP, RP)
      }
      static _error() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        sP._emitter._emit("error", JP), sP._level >= AP.Errors && console.error(...JP)
      }
      static _warn() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        sP._emitter._emit("warn", JP), sP._level >= AP.Warnings && console.warn(...JP)
      }
      static _info() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        sP._emitter._emit("info", JP), sP._level >= AP.Info && console.info(...JP)
      }
    }
    sP._level = AP.Info, sP._emitterInstance = null
  },
  44195: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => wP,
      c: () => IP,
      d: () => lP,
      h: () => gP,
      l: () => SP
    });
    RP(44127);
    var AP = RP(44142);
    RP(44102), RP(44158);
    var fP = RP(44182);
    RP(44191), RP(44189);
    RP(44149), RP(44153), "function" === typeof SuppressedError && SuppressedError;
    class sP {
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
      async _flushAndClose(PP) {}
      close() {
        if (this._closingPromise) return;
        const PP = this._connectedTrack;
        if (!PP) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === PP.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== PP.output.state && "finalized" !== PP.output.state && PP.output._muxer.onTrackClose(PP)
        })()
      }
      async _flushOrWaitForOngoingClose(PP) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(PP), this._closed = !0
        })()
      }
    }
    class SP extends sP {
      constructor(PP) {
        if (super(), !AP.o.includes(PP)) throw new TypeError(`Invalid video codec '${PP}'. Must be one of: ${AP.o.join(", ")}.`);
        this._codec = PP
      }
    }
    const GP = (PP, JP) => {
      if (PP.metadata.hasOnlyKeyPackets && "key" !== JP.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class lP extends SP {
      constructor(PP) {
        super(PP)
      }
      add(PP, JP) {
        if (!(PP instanceof fP.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (PP.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== JP && (!JP || "object" !== typeof JP)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), GP(this._connectedTrack, PP), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, PP, JP)
      }
    }
    class wP extends sP {
      constructor(PP) {
        if (super(), !AP.c.includes(PP)) throw new TypeError(`Invalid audio codec '${PP}'. Must be one of: ${AP.c.join(", ")}.`);
        this._codec = PP
      }
    }
    class IP extends wP {
      constructor(PP) {
        super(PP)
      }
      add(PP, JP) {
        if (!(PP instanceof fP.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (PP.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== JP && (!JP || "object" !== typeof JP)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, PP, JP)
      }
    }
    class gP extends sP {
      constructor(PP) {
        if (super(), !AP.m.includes(PP)) throw new TypeError(`Invalid subtitle codec '${PP}'. Must be one of: ${AP.m.join(", ")}.`);
        this._codec = PP
      }
    }
  },
  44110: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => lP,
      f: () => fP,
      g: () => GP,
      j: () => SP,
      k: () => wP
    });
    var AP = RP(44102);
    class fP {
      constructor(PP, JP) {
        if (this.data = PP, this.mimeType = JP, !(PP instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof JP) throw new TypeError("mimeType must be a string.")
      }
    }
    class sP {
      constructor(PP, JP, RP, AP) {
        if (this.data = PP, this.mimeType = JP, this.name = RP, this.description = AP, !(PP instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== JP && "string" !== typeof JP) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== RP && "string" !== typeof RP) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== AP && "string" !== typeof AP) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const SP = PP => {
        if (!PP || "object" !== typeof PP) throw new TypeError("tags must be an object.");
        if (void 0 !== PP.title && "string" !== typeof PP.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== PP.description && "string" !== typeof PP.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== PP.artist && "string" !== typeof PP.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== PP.album && "string" !== typeof PP.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== PP.albumArtist && "string" !== typeof PP.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== PP.trackNumber && (!Number.isInteger(PP.trackNumber) || PP.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== PP.tracksTotal && (!Number.isInteger(PP.tracksTotal) || PP.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== PP.discNumber && (!Number.isInteger(PP.discNumber) || PP.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== PP.discsTotal && (!Number.isInteger(PP.discsTotal) || PP.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== PP.genre && "string" !== typeof PP.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== PP.date && (!(PP.date instanceof Date) || Number.isNaN(PP.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== PP.beatsPerMinute && (!Number.isInteger(PP.beatsPerMinute) || PP.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== PP.lyrics && "string" !== typeof PP.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== PP.images) {
          if (!Array.isArray(PP.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const JP of PP.images) {
            if (!JP || "object" !== typeof JP) throw new TypeError("Each image in tags.images must be an object.");
            if (!(JP.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof JP.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(JP.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== PP.comment && "string" !== typeof PP.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== PP.raw) {
          if (!PP.raw || "object" !== typeof PP.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const JP of Object.values(PP.raw))
            if (null !== JP && "string" !== typeof JP && (!Array.isArray(JP) || !JP.every((PP => "string" === typeof PP))) && !(JP instanceof Uint8Array) && !(JP instanceof fP) && !(JP instanceof sP) && !(0, AP.Wb)(JP)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      GP = PP => void 0 === PP.title && void 0 === PP.description && void 0 === PP.artist && void 0 === PP.album && void 0 === PP.albumArtist && void 0 === PP.trackNumber && void 0 === PP.tracksTotal && void 0 === PP.discNumber && void 0 === PP.discsTotal && void 0 === PP.genre && void 0 === PP.beatsPerMinute && void 0 === PP.date && void 0 === PP.lyrics && (!PP.images || 0 === PP.images.length) && void 0 === PP.comment && (void 0 === PP.raw || 0 === Object.keys(PP.raw).length),
      lP = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      wP = PP => {
        if (!PP || "object" !== typeof PP) throw new TypeError("disposition must be an object.");
        if (void 0 !== PP.default && "boolean" !== typeof PP.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== PP.primary && "boolean" !== typeof PP.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== PP.forced && "boolean" !== typeof PP.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== PP.original && "boolean" !== typeof PP.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== PP.commentary && "boolean" !== typeof PP.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== PP.hearingImpaired && "boolean" !== typeof PP.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== PP.visuallyImpaired && "boolean" !== typeof PP.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  44102: (PP, JP, RP) => {
    function AP(PP) {
      if (!PP) throw new Error("Assertion failed.")
    }
    RP.d(JP, {
      $: () => xJ,
      Bb: () => jJ,
      C: () => aJ,
      Cc: () => DJ,
      E: () => dP,
      Ec: () => JJ,
      Fb: () => yJ,
      I: () => AP,
      Ib: () => IJ,
      Ic: () => qP,
      Jc: () => HP,
      Kc: () => ZP,
      L: () => kP,
      Lc: () => FP,
      Mb: () => AJ,
      Nb: () => WP,
      O: () => ZJ,
      Pc: () => gP,
      Q: () => cP,
      Rb: () => LP,
      Sb: () => TJ,
      T: () => lP,
      Tc: () => EP,
      Uc: () => VP,
      Vc: () => vP,
      W: () => MP,
      Wb: () => KJ,
      Wc: () => FJ,
      X: () => kJ,
      _b: () => pJ,
      _c: () => QP,
      bd: () => CP,
      cb: () => XP,
      cc: () => xP,
      d: () => NP,
      dd: () => BP,
      e: () => mP,
      ed: () => iJ,
      fc: () => lJ,
      fd: () => YP,
      g: () => SJ,
      gb: () => zP,
      gc: () => hJ,
      hd: () => iP,
      i: () => dJ,
      jb: () => sJ,
      jc: () => LJ,
      jd: () => eJ,
      k: () => GP,
      l: () => rP,
      mb: () => wP,
      md: () => TP,
      nb: () => eP,
      nc: () => pP,
      oc: () => UP,
      p: () => sP,
      pd: () => DP,
      q: () => fJ,
      qb: () => uP,
      r: () => OP,
      rc: () => vJ,
      rd: () => nJ,
      tb: () => KP,
      td: () => WJ,
      ud: () => qJ,
      v: () => aP,
      vb: () => PJ,
      vc: () => tP,
      wc: () => yP,
      x: () => bP,
      xb: () => HJ,
      yb: () => oP,
      yc: () => SP,
      yd: () => nP,
      z: () => YJ
    });
    const fP = Math.PI / 180,
      sP = 180 / Math.PI,
      SP = PP => {
        const JP = (PP % 360 + 360) % 360;
        if (0 === JP || 90 === JP || 180 === JP || 270 === JP) return JP;
        throw new Error(`Invalid rotation ${PP}.`)
      },
      GP = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      lP = (PP, JP, RP) => {
        const [AP, fP, , sP, SP] = PP, GP = Math.abs(AP) * JP + Math.abs(sP) * RP, lP = Math.abs(fP) * JP + Math.abs(SP) * RP;
        return yP(yP(jP(-JP / 2, -RP / 2), PP), jP(GP / 2, lP / 2))
      },
      wP = PP => {
        const [JP, RP] = PP, AP = Math.atan2(RP, IP(PP) ? -JP : JP);
        return SP(VP(AP * sP, 90))
      },
      IP = PP => {
        const [JP, RP, , AP, fP] = PP;
        return JP * fP - RP * AP < 0
      },
      gP = PP => {
        const JP = PP * fP,
          RP = Math.round(Math.cos(JP)),
          AP = Math.round(Math.sin(JP));
        return [RP, AP, 0, -AP, RP, 0, 0, 0, 1]
      },
      jP = (PP, JP) => [1, 0, 0, 0, 1, 0, PP, JP, 1],
      vP = (PP, JP) => [PP, 0, 0, 0, JP, 0, 0, 0, 1],
      yP = (PP, JP) => {
        const RP = new Array(9);
        for (let AP = 0; AP < 3; AP++)
          for (let fP = 0; fP < 3; fP++) RP[3 * AP + fP] = PP[3 * AP] * JP[fP] + PP[3 * AP + 1] * JP[3 + fP] + PP[3 * AP + 2] * JP[6 + fP];
        return RP
      },
      zP = (PP, JP, RP, AP) => ({
        rotation: SP(PP + (JP ? -RP : RP)),
        flip: JP !== AP
      }),
      pP = PP => PP && PP[PP.length - 1],
      xP = PP => PP >= 0 && PP < 2 ** 32,
      LP = PP => PP >= -(2 ** 31) && PP < 2 ** 31,
      HP = PP => {
        let JP = 0;
        for (; 0 === PP.readBits(1) && JP < 32;) JP++;
        if (JP >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << JP) - 1 + PP.readBits(JP)
      },
      ZP = PP => {
        const JP = HP(PP);
        return 0 === (1 & JP) ? -(JP >> 1) : JP + 1 >> 1
      },
      nP = (PP, JP, RP, AP) => {
        for (let fP = JP; fP < RP; fP++) {
          const JP = Math.floor(fP / 8);
          let sP = PP[JP];
          const SP = 7 - (7 & fP);
          sP &= ~(1 << SP), sP |= (AP & 1 << RP - fP - 1) >> RP - fP - 1 << SP, PP[JP] = sP
        }
      },
      DP = PP => PP.constructor === Uint8Array ? PP : ArrayBuffer.isView(PP) ? new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength) : new Uint8Array(PP),
      TP = PP => PP.constructor === DataView ? PP : ArrayBuffer.isView(PP) ? new DataView(PP.buffer, PP.byteOffset, PP.byteLength) : new DataView(PP),
      hP = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const JP = new Uint8Array(3 * PP.length);
          let RP = 0;
          for (let AP = 0; AP < PP.length; AP++) {
            let fP = PP.charCodeAt(AP);
            if (fP < 128) JP[RP++] = fP;
            else if (fP < 2048) JP[RP++] = 192 | fP >> 6, JP[RP++] = 128 | 63 & fP;
            else if (fP < 55296 || fP > 57343) JP[RP++] = 224 | fP >> 12, JP[RP++] = 128 | fP >> 6 & 63, JP[RP++] = 128 | 63 & fP;
            else {
              const sP = AP + 1 < PP.length ? PP.charCodeAt(AP + 1) : 0;
              fP < 56320 && sP >= 56320 && sP <= 57343 ? (fP = 65536 + (fP - 55296 << 10) + (sP - 56320), AP++, JP[RP++] = 240 | fP >> 18, JP[RP++] = 128 | fP >> 12 & 63, JP[RP++] = 128 | fP >> 6 & 63, JP[RP++] = 128 | 63 & fP) : (JP[RP++] = 239, JP[RP++] = 191, JP[RP++] = 189)
            }
          }
          return JP.slice(0, RP)
        }
      },
      aP = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const JP = PP.trim().toLowerCase();
          if ("utf-8" === JP || "utf8" === JP || "unicode-1-1-utf-8" === JP) this.encoding = "utf-8";
          else if ("utf-16le" === JP || "utf-16" === JP) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== JP) throw new RangeError(`The encoding label provided ('${PP}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(PP) {
          const JP = PP ? DP(PP) : new Uint8Array(0),
            RP = [];
          if ("utf-8" === this.encoding) {
            let PP = JP.length >= 3 && 239 === JP[0] && 187 === JP[1] && 191 === JP[2] ? 3 : 0;
            for (; PP < JP.length;) {
              const AP = JP[PP];
              if (AP < 128) {
                RP.push(AP), PP++;
                continue
              }
              let fP, sP;
              if (AP >= 194 && AP < 224) fP = 1, sP = 31 & AP;
              else if (AP >= 224 && AP < 240) fP = 2, sP = 15 & AP;
              else {
                if (!(AP >= 240 && AP < 245)) {
                  RP.push(65533), PP++;
                  continue
                }
                fP = 3, sP = 7 & AP
              }
              let SP = 224 === AP ? 160 : 240 === AP ? 144 : 128,
                GP = 237 === AP ? 159 : 244 === AP ? 143 : 191,
                lP = 1;
              for (; lP <= fP; lP++) {
                const RP = PP + lP < JP.length ? JP[PP + lP] : 0;
                if (RP < SP || RP > GP) break;
                sP = sP << 6 | 63 & RP, SP = 128, GP = 191
              }
              PP += lP, lP <= fP ? RP.push(65533) : sP >= 65536 ? (sP -= 65536, RP.push(55296 | sP >> 10, 56320 | 1023 & sP)) : RP.push(sP)
            }
          } else {
            const PP = "utf-16le" === this.encoding,
              AP = PP ? 255 : 254,
              fP = PP ? 254 : 255;
            let sP = JP.length >= 2 && JP[0] === AP && JP[1] === fP ? 2 : 0;
            for (; sP + 1 < JP.length;) {
              const AP = PP ? JP[sP] | JP[sP + 1] << 8 : JP[sP] << 8 | JP[sP + 1];
              if (sP += 2, AP >= 55296 && AP <= 56319) {
                const fP = sP + 1 < JP.length ? PP ? JP[sP] | JP[sP + 1] << 8 : JP[sP] << 8 | JP[sP + 1] : -1;
                fP >= 56320 && fP <= 57343 ? (RP.push(AP, fP), sP += 2) : RP.push(65533)
              } else AP >= 56320 && AP <= 57343 ? RP.push(65533) : RP.push(AP)
            }
            sP < JP.length && RP.push(65533)
          }
          let AP = "";
          for (let fP = 0; fP < RP.length; fP += 8192) AP += String.fromCharCode(...RP.slice(fP, fP + 8192));
          return AP
        }
      },
      YP = new aP,
      iP = new hP,
      WP = PP => {
        for (let JP = 0; JP < PP.length; JP++) {
          if (PP.charCodeAt(JP) > 255) return !1
        }
        return !0
      },
      mP = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      OP = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      rP = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      XP = PP => !PP || null == PP.primaries && null == PP.transfer && null == PP.matrix && null == PP.fullRange,
      oP = PP => PP instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && PP instanceof SharedArrayBuffer || ArrayBuffer.isView(PP);
    class NP {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let PP;
        const JP = new Promise((JP => {
            let RP = !1;
            PP = () => {
              RP || (JP(), this.pending--, RP = !0)
            }
          })),
          RP = this.currentPromise;
        return this.currentPromise = JP, this.pending++, await RP, PP
      }
    }
    const cP = PP => [...PP].map((PP => PP.toString(16).padStart(2, "0"))).join(""),
      FP = PP => (PP = (PP = (PP = (PP = (PP = PP >> 1 & 1431655765 | (1431655765 & PP) << 1) >> 2 & 858993459 | (858993459 & PP) << 2) >> 4 & 252645135 | (252645135 & PP) << 4) >> 8 & 16711935 | (16711935 & PP) << 8) >> 16 & 65535 | (65535 & PP) << 16) >>> 0,
      kP = (PP, JP, RP) => {
        let AP = 0,
          fP = PP.length - 1,
          sP = -1;
        for (; AP <= fP;) {
          const SP = AP + (fP - AP + 1) / 2 | 0;
          RP(PP[SP]) <= JP ? (sP = SP, AP = SP + 1) : fP = SP - 1
        }
        return sP
      },
      qP = () => {
        let PP, JP;
        return {
          promise: new Promise(((RP, AP) => {
            PP = RP, JP = AP
          })),
          resolve: PP,
          reject: JP
        }
      },
      eP = (PP, JP) => {
        for (let RP = PP.length - 1; RP >= 0; RP--)
          if (JP(PP[RP])) return RP;
        return -1
      },
      dP = PP => {
        throw new Error(`Unexpected value: ${PP}`)
      },
      KP = (PP, JP, RP) => {
        const AP = PP.getUint8(JP),
          fP = PP.getUint8(JP + 1),
          sP = PP.getUint8(JP + 2);
        return RP ? AP | fP << 8 | sP << 16 : AP << 16 | fP << 8 | sP
      },
      BP = (PP, JP, RP, AP) => {
        RP >>>= 0, RP &= 16777215, AP ? (PP.setUint8(JP, 255 & RP), PP.setUint8(JP + 1, RP >>> 8 & 255), PP.setUint8(JP + 2, RP >>> 16 & 255)) : (PP.setUint8(JP, RP >>> 16 & 255), PP.setUint8(JP + 1, RP >>> 8 & 255), PP.setUint8(JP + 2, 255 & RP))
      },
      QP = (PP, JP, RP, AP) => {
        (RP = MP(RP, -8388608, 8388607)) < 0 && (RP = RP + 16777216 & 16777215), BP(PP, JP, RP, AP)
      },
      CP = (PP, JP, RP, AP) => {
        AP ? (PP.setUint32(JP + 0, RP, !0), PP.setInt32(JP + 4, Math.floor(RP / 2 ** 32), !0)) : (PP.setInt32(JP + 0, Math.floor(RP / 2 ** 32), !0), PP.setUint32(JP + 4, RP, !0))
      },
      MP = (PP, JP, RP) => Math.max(JP, Math.min(RP, PP)),
      UP = (PP, JP, RP) => PP + (JP - PP) * RP,
      tP = (PP, JP) => PP - Math.floor(PP / JP) * JP,
      bP = "und",
      VP = (PP, JP) => Math.round(PP / JP) * JP,
      EP = (PP, JP) => Math.round(PP * JP) / JP,
      uP = (PP, JP) => Math.floor(PP * JP) / JP,
      PJ = PP => {
        let JP = 0;
        for (; PP;) JP++, PP >>= 1;
        return JP
      },
      JJ = PP => {
        let JP = 0;
        for (; 0 !== PP;) PP &= PP - 1, JP++;
        return JP
      },
      RJ = /^[a-z]{3}$/,
      AJ = PP => RJ.test(PP),
      fJ = 1e6 * (1 + Number.EPSILON),
      sJ = (PP, JP) => {
        const RP = PP < 0 ? -1 : 1;
        let AP = 0,
          fP = 1,
          sP = 1,
          SP = 0,
          GP = PP = Math.abs(PP);
        for (;;) {
          const PP = Math.floor(GP),
            lP = PP * sP + AP,
            wP = PP * SP + fP;
          if (wP > JP) return {
            num: RP * sP,
            den: SP
          };
          if (AP = sP, fP = SP, sP = lP, SP = wP, GP = 1 / (GP - PP), !isFinite(GP)) break
        }
        return {
          num: RP * sP,
          den: SP
        }
      };
    class SJ {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(PP) {
        return this.currentPromise = this.currentPromise.then(PP)
      }
    }
    let GJ = null;
    const lJ = () => null !== GJ ? GJ : GJ = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let wJ = null;
    const IJ = () => null !== wJ ? wJ : wJ = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let gJ = null;
    const jJ = () => null !== gJ ? gJ : gJ = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const vJ = PP => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${PP} is not available in this environment.` : `${PP} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      yJ = PP => PP instanceof DOMException && "QuotaExceededError" === PP.name && /reclaimed/i.test(PP.message),
      zJ = (async () => {})().constructor,
      pJ = PP => PP instanceof zJ || PP instanceof Promise || "function" === typeof PP?.then,
      xJ = (PP, JP) => -1 !== PP ? PP : JP,
      LJ = function*(PP) {
        for (const JP in PP) {
          const RP = PP[JP];
          void 0 !== RP && (yield {
            key: JP,
            value: RP
          })
        }
      },
      HJ = PP => {
        switch (PP.toLowerCase()) {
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
      ZJ = PP => {
        let JP = "";
        for (let RP = 0; RP < PP.length; RP++) JP += String.fromCharCode(PP[RP]);
        return btoa(JP)
      },
      nJ = (PP, JP) => {
        if (PP.length !== JP.length) return !1;
        for (let RP = 0; RP < PP.length; RP++)
          if (PP[RP] !== JP[RP]) return !1;
        return !0
      },
      DJ = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      TJ = PP => "number" === typeof PP && !Number.isNaN(PP),
      hJ = (PP, JP) => {
        if (JP.includes("://")) return JP;
        if (PP.includes("://")) {
          const JP = PP.indexOf("?"); - 1 !== JP && (PP = PP.slice(0, JP))
        }
        let RP;
        if (JP.startsWith("/")) {
          const AP = PP.indexOf("://");
          if (-1 === AP) RP = JP;
          else {
            const fP = PP.indexOf("/", AP + 3);
            RP = -1 === fP ? PP + JP : PP.slice(0, fP) + JP
          }
        } else {
          const AP = PP.lastIndexOf("/");
          RP = -1 === AP ? JP : PP.slice(0, AP + 1) + JP
        }
        let AP = "";
        const fP = RP.indexOf("://");
        if (-1 !== fP) {
          const PP = RP.indexOf("/", fP + 3); - 1 !== PP && (AP = RP.slice(0, PP), RP = RP.slice(PP))
        }
        const sP = RP.split("/"),
          SP = [];
        for (const GP of sP) ".." === GP ? SP.pop() : "." !== GP && SP.push(GP);
        return AP + SP.join("/")
      },
      aJ = (PP, JP) => {
        let RP = -1,
          AP = 1 / 0;
        for (let fP = 0; fP < PP.length; fP++) {
          const sP = JP(PP[fP]);
          sP < AP && (AP = sP, RP = fP)
        }
        return RP
      },
      YJ = (PP, JP) => {
        let RP = -1,
          AP = -1 / 0;
        for (let fP = 0; fP < PP.length; fP++) {
          const sP = JP(PP[fP]);
          sP > AP && (AP = sP, RP = fP)
        }
        return RP
      },
      iJ = PP => {
        AP(Number.isInteger(PP.num)), AP(Number.isInteger(PP.den)), AP(0 !== PP.den);
        let JP = Math.abs(PP.num),
          RP = Math.abs(PP.den);
        for (; 0 !== RP;) {
          const PP = JP % RP;
          JP = RP, RP = PP
        }
        const fP = JP || 1;
        return {
          num: PP.num / fP,
          den: PP.den / fP
        }
      },
      WJ = (PP, JP) => {
        if ("object" !== typeof PP || !PP) throw new TypeError(`${JP} must be an object.`);
        if (!Number.isInteger(PP.left) || PP.left < 0) throw new TypeError(`${JP}.left must be a non-negative integer.`);
        if (!Number.isInteger(PP.top) || PP.top < 0) throw new TypeError(`${JP}.top must be a non-negative integer.`);
        if (!Number.isInteger(PP.width) || PP.width < 0) throw new TypeError(`${JP}.width must be a non-negative integer.`);
        if (!Number.isInteger(PP.height) || PP.height < 0) throw new TypeError(`${JP}.height must be a non-negative integer.`)
      };
    let mJ, OJ = 1;
    const rJ = new Map,
      XJ = new Map,
      oJ = () => "undefined" === typeof window,
      NJ = () => {
        const PP = new Map,
          JP = new Map;
        self.onmessage = RP => {
          const AP = RP.data;
          switch (AP.type) {
            case "set-timeout": {
              const JP = setTimeout((() => {
                PP.delete(AP.timerId), self.postMessage({
                  type: "fire",
                  timerId: AP.timerId
                })
              }), AP.delay);
              PP.set(AP.timerId, JP)
            }
            break;
            case "set-interval": {
              const PP = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: AP.timerId
                })
              }), AP.delay);
              JP.set(AP.timerId, PP)
            }
            break;
            case "clear-timeout": {
              const JP = PP.get(AP.timerId);
              void 0 !== JP && (clearTimeout(JP), PP.delete(AP.timerId))
            }
            break;
            case "clear-interval": {
              const PP = JP.get(AP.timerId);
              void 0 !== PP && (clearInterval(PP), JP.delete(AP.timerId))
            }
          }
        }
      },
      cJ = () => {
        if (mJ) return mJ;
        const PP = `(${NJ.toString()})();`,
          JP = URL.createObjectURL(new Blob([PP], {
            type: "text/javascript"
          }));
        return mJ = new Worker(JP), URL.revokeObjectURL(JP), mJ.onmessage = PP => {
          const JP = PP.data,
            RP = rJ.get(JP.timerId);
          if (RP) return rJ.delete(JP.timerId), void RP();
          const AP = XJ.get(JP.timerId);
          AP && AP()
        }, mJ
      },
      FJ = (PP, JP) => {
        if (oJ()) return {
          id: setInterval(PP, JP)
        };
        const RP = OJ++;
        return XJ.set(RP, (() => {
          PP()
        })), cJ().postMessage({
          type: "set-interval",
          timerId: RP,
          delay: JP
        }), {
          id: RP
        }
      },
      kJ = PP => {
        oJ() ? clearInterval(PP.id) : (AP("number" === typeof PP.id), XJ.delete(PP.id), cJ().postMessage({
          type: "clear-interval",
          timerId: PP.id
        }))
      },
      qJ = PP => new Promise((JP => setTimeout(JP, PP))),
      eJ = PP => Array.isArray(PP) ? PP : [PP];
    class dJ {
      constructor() {
        this._listeners = new Map
      }
      on(PP, JP, RP) {
        this._listeners.has(PP) || this._listeners.set(PP, new Set);
        const AP = {
          pg: JP,
          once: RP?.once ?? !1
        };
        return this._listeners.get(PP).add(AP), () => {
          this._listeners.get(PP)?.delete(AP)
        }
      }
      _emit() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        const [AP, fP] = JP, sP = this._listeners.get(AP);
        if (sP)
          for (const GP of sP) {
            try {
              GP.pg(fP)
            } catch (SP) {
              console.error(SP)
            }
            GP.once && sP.delete(GP)
          }
      }
    }
    const KJ = PP => null !== PP && "object" === typeof PP && Object.getPrototypeOf(PP) === Object.prototype && Object.values(PP).every((PP => "string" === typeof PP))
  },
  44118: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => cR,
      f: () => FR,
      g: () => NR,
      h: () => XR,
      k: () => qR
    });
    var AP = RP(44127),
      fP = RP(44142);
    var sP;
    ! function(PP) {
      PP[PP.FrameCount = 1] = "FrameCount", PP[PP.FileSize = 2] = "FileSize", PP[PP.Toc = 4] = "Toc"
    }(sP || (sP = {}));
    var SP = RP(44153),
      GP = RP(44102);
    class lP {
      constructor(PP, JP, RP, AP, fP) {
        this.bytes = PP, this.view = JP, this.offset = RP, this.start = AP, this.end = fP, this.bufferPos = AP - RP
      }
      static tempFromBytes(PP) {
        return new lP(PP, (0, GP.md)(PP), 0, 0, PP.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(PP) {
        this.bufferPos = PP - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(PP) {
        this.bufferPos += PP
      }
      slice(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - PP;
        if (PP < this.start || PP + JP > this.end) throw new RangeError("Slicing outside of original slice.");
        return new lP(this.bytes, this.view, this.offset, PP, PP + JP)
      }
    }
    const wP = (PP, JP) => {
        if (PP.filePos < PP.start || PP.filePos + JP > PP.end) throw new RangeError(`Tried reading [${PP.filePos}, ${PP.filePos+JP}), but slice is [${PP.start}, ${PP.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      IP = (PP, JP) => {
        wP(PP, JP);
        const RP = PP.bytes.subarray(PP.bufferPos, PP.bufferPos + JP);
        return PP.bufferPos += JP, RP
      };
    var gP, jP;
    ! function(PP) {
      PP[PP.Unsynchronisation = 128] = "Unsynchronisation", PP[PP.ExtendedHeader = 64] = "ExtendedHeader", PP[PP.ExperimentalIndicator = 32] = "ExperimentalIndicator", PP[PP.Footer = 16] = "Footer"
    }(gP || (gP = {})),
    function(PP) {
      PP[PP.ISO_8859_1 = 0] = "ISO_8859_1", PP[PP.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", PP[PP.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", PP[PP.UTF_8 = 3] = "UTF_8"
    }(jP || (jP = {}));
    var vP = RP(44110);
    class yP {
      constructor(PP) {
        this.mutex = new GP.d, this.trackTimestampInfo = new WeakMap, this.output = PP
      }
      onTrackClose(PP) {}
      validateTimestamp(PP, JP, RP) {
        let AP = this.trackTimestampInfo.get(PP);
        if (AP) {
          if (RP && (AP.maxTimestampBeforeLastKeyPacket = AP.maxTimestamp), null !== AP.maxTimestampBeforeLastKeyPacket && JP < AP.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${JP}s, but largest timestamp is ${AP.maxTimestampBeforeLastKeyPacket}s.`);
          AP.maxTimestamp = Math.max(AP.maxTimestamp, JP)
        } else {
          if (!RP) throw new Error("First packet must be a key packet.");
          AP = {
            maxTimestamp: JP,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(PP, AP)
        }
      }
    }
    var zP = RP(44149),
      pP = RP(44136);
    var xP = RP(44158),
      LP = RP(44156);
    class HP {
      constructor(PP) {
        this.writer = PP, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(PP) {
        this.helperView.setUint32(0, PP, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(PP) {
        this.helperView.setUint32(0, Math.floor(PP / 2 ** 32), !1), this.helperView.setUint32(4, PP, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(PP) {
        for (let JP = 0; JP < PP.length; JP++) this.helperView.setUint8(JP % 8, PP.charCodeAt(JP)), JP % 8 === 7 && this.writer.write(this.helper);
        PP.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, PP.length % 8))
      }
      writeBox(PP) {
        if (this.offsets.set(PP, this.writer.getPos()), PP.contents && !PP.children) this.writeBoxHeader(PP, PP.size ?? PP.contents.byteLength + 8), this.writer.write(PP.contents);
        else {
          const JP = this.writer.getPos();
          if (this.writeBoxHeader(PP, 0), PP.contents && this.writer.write(PP.contents), PP.children)
            for (const fP of PP.children) fP && this.writeBox(fP);
          const RP = this.writer.getPos(),
            AP = PP.size ?? RP - JP;
          this.writer.seek(JP), this.writeBoxHeader(PP, AP), this.writer.seek(RP)
        }
      }
      writeBoxHeader(PP, JP) {
        this.writeU32(PP.largeSize ? 1 : JP), this.writeAscii(PP.type), PP.largeSize && this.writeU64(JP)
      }
      measureBoxHeader(PP) {
        return 8 + (PP.largeSize ? 8 : 0)
      }
      patchBox(PP) {
        const JP = this.offsets.get(PP);
        (0, GP.I)(void 0 !== JP);
        const RP = this.writer.getPos();
        this.writer.seek(JP), this.writeBox(PP), this.writer.seek(RP)
      }
      measureBox(PP) {
        if (PP.contents && !PP.children) {
          return this.measureBoxHeader(PP) + PP.contents.byteLength
        } {
          let JP = this.measureBoxHeader(PP);
          if (PP.contents && (JP += PP.contents.byteLength), PP.children)
            for (const RP of PP.children) RP && (JP += this.measureBox(RP));
          return JP
        }
      }
    }
    const ZP = new Uint8Array(8),
      nP = new DataView(ZP.buffer),
      DP = PP => [(PP % 256 + 256) % 256],
      TP = PP => (nP.setUint16(0, PP, !1), [ZP[0], ZP[1]]),
      hP = PP => (nP.setInt16(0, PP, !1), [ZP[0], ZP[1]]),
      aP = PP => (nP.setUint32(0, PP, !1), [ZP[1], ZP[2], ZP[3]]),
      YP = PP => (nP.setUint32(0, PP, !1), [ZP[0], ZP[1], ZP[2], ZP[3]]),
      iP = PP => (nP.setInt32(0, PP, !1), [ZP[0], ZP[1], ZP[2], ZP[3]]),
      WP = PP => (nP.setUint32(0, Math.floor(PP / 2 ** 32), !1), nP.setUint32(4, PP, !1), [ZP[0], ZP[1], ZP[2], ZP[3], ZP[4], ZP[5], ZP[6], ZP[7]]),
      mP = PP => (nP.setInt32(0, Math.floor(PP / 2 ** 32), !1), nP.setUint32(4, PP, !1), [ZP[0], ZP[1], ZP[2], ZP[3], ZP[4], ZP[5], ZP[6], ZP[7]]),
      OP = PP => (nP.setInt16(0, 256 * PP, !1), [ZP[0], ZP[1]]),
      rP = PP => (nP.setInt32(0, 65536 * PP, !1), [ZP[0], ZP[1], ZP[2], ZP[3]]),
      XP = PP => (nP.setInt32(0, 2 ** 30 * PP, !1), [ZP[0], ZP[1], ZP[2], ZP[3]]),
      oP = (PP, JP) => {
        const RP = [];
        let AP = PP;
        do {
          let PP = 127 & AP;
          AP >>= 7, RP.length > 0 && (PP |= 128), RP.push(PP), void 0 !== JP && JP--
        } while (AP > 0 || JP);
        return RP.reverse()
      },
      NP = function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const RP = Array(PP.length).fill(null).map(((JP, RP) => PP.charCodeAt(RP)));
        return JP && RP.push(0), RP
      },
      cP = PP => [rP(PP[0]), rP(PP[1]), XP(PP[2]), rP(PP[3]), rP(PP[4]), XP(PP[5]), rP(PP[6]), rP(PP[7]), XP(PP[8])],
      FP = (PP, JP, RP) => ({
        type: PP,
        contents: JP && new Uint8Array(JP.flat(10)),
        children: RP
      }),
      kP = (PP, JP, RP, AP, fP) => FP(PP, [DP(JP), aP(RP), AP ?? []], fP),
      qP = () => FP("styp", [NP("iso5"), YP(0), NP("iso5"), NP("iso6"), NP("mp41"), NP("cmfc"), NP("dash")]),
      eP = (PP, JP) => {
        const RP = Math.max(0, PP.minWrittenTimestamp);
        let AP = Math.max(0, PP.maxWrittenEndTimestamp - RP);
        return Number.isFinite(AP) || (AP = 0), kP("sidx", 1, 0, [YP(1), YP(IR), WP(jR(RP, IR)), WP(0), TP(0), TP(1), YP(2147483647 & JP), YP(jR(AP, IR)), YP(0)])
      },
      dP = PP => ({
        type: "mdat",
        largeSize: PP
      }),
      KP = PP => FP("moov", void 0, [BP(PP.creationTime, PP.trackDatas), ...PP.trackDatas.map((JP => QP(JP, PP.creationTime))), PP.isFragmented ? OJ(PP.trackDatas) : null, CJ(PP)]),
      BP = (PP, JP) => {
        const RP = Math.max(0, ...JP.map((PP => Math.max(0, jR(vR(PP), IR) + jR(PP.startTimestampOffset ?? 0, IR))))),
          AP = Math.max(0, ...JP.map((PP => PP.track.id))) + 1,
          fP = !(0, GP.cc)(PP) || !(0, GP.cc)(RP),
          sP = fP ? WP : YP;
        return kP("mvhd", +fP, 0, [sP(PP), sP(PP), YP(IR), sP(RP), rP(1), OP(1), Array(10).fill(0), cP(GP.k), Array(24).fill(0), YP(AP)])
      },
      QP = (PP, JP) => {
        const RP = gR(PP),
          AP = null !== PP.startTimestampOffset && 0 !== PP.startTimestampOffset;
        return FP("trak", void 0, [CP(PP, JP), AP ? MP(PP) : null, UP(PP, JP), void 0 !== RP.name ? FP("udta", void 0, [FP("name", [...GP.hd.encode(RP.name)])]) : null])
      },
      CP = (PP, JP) => {
        const RP = Math.max(0, jR(vR(PP), IR) + jR(PP.startTimestampOffset ?? 0, IR)),
          AP = !(0, GP.cc)(JP) || !(0, GP.cc)(RP),
          fP = AP ? WP : YP;
        let sP;
        if ("video" === PP.type && PP.track.metadata.transformationMatrix) sP = PP.track.metadata.transformationMatrix;
        else if ("video" === PP.type) {
          const {
            rotation: JP,
            flip: RP
          } = PP.track.metadata, AP = (0, GP.wc)((0, GP.Pc)(JP ?? 0), (0, GP.Vc)(RP ? -1 : 1, 1));
          sP = (0, GP.T)(AP, PP.info.width, PP.info.height)
        } else sP = GP.k;
        let SP = 2;
        !1 !== PP.track.metadata.disposition?.default && (SP |= 1);
        const lP = "video" === PP.type ? 0 : "audio" === PP.type ? 1 : "subtitle" === PP.type ? 2 : (0, GP.E)(PP);
        return kP("tkhd", +AP, SP, [fP(JP), fP(JP), YP(PP.track.id), YP(0), fP(RP), Array(8).fill(0), TP(0), TP(lP), OP("audio" === PP.type ? 1 : 0), TP(0), cP(sP), rP("video" === PP.type ? PP.info.width : 0), rP("video" === PP.type ? PP.info.height : 0)])
      },
      MP = PP => {
        const JP = PP.startTimestampOffset;
        if ((0, GP.I)(null !== JP), JP > 0) {
          const RP = jR(JP, IR),
            AP = jR(vR(PP), IR),
            fP = !(0, GP.cc)(RP) || !(0, GP.cc)(AP),
            sP = fP ? WP : YP,
            SP = fP ? mP : iP;
          return FP("edts", void 0, [kP("elst", fP ? 1 : 0, 0, [YP(2), sP(RP), SP(-1), rP(1), sP(AP), SP(0), rP(1)])])
        } {
          const RP = jR(-JP, PP.timescale),
            AP = Math.max(0, jR(vR(PP), IR) + jR(JP, IR)),
            fP = !(0, GP.Rb)(RP) || !(0, GP.cc)(AP),
            sP = fP ? WP : YP,
            SP = fP ? mP : iP;
          return FP("edts", void 0, [kP("elst", fP ? 1 : 0, 0, [YP(1), sP(AP), SP(RP), rP(1)])])
        }
      },
      UP = (PP, JP) => FP("mdia", void 0, [tP(PP, JP), EP(!0, bP[PP.type], VP[PP.type]), uP(PP)]),
      tP = (PP, JP) => {
        const RP = jR(vR(PP), PP.timescale),
          AP = !(0, GP.cc)(JP) || !(0, GP.cc)(RP),
          fP = AP ? WP : YP;
        return kP("mdhd", +AP, 0, [fP(JP), fP(JP), YP(PP.timescale), fP(RP), TP(SR(PP.track.metadata.languageCode ?? GP.x)), TP(0)])
      },
      bP = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      VP = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      EP = function(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return kP("hdlr", 0, 0, [PP ? NP("mhlr") : YP(0), NP(JP), NP(AP), YP(0), YP(0), NP(RP, !0)])
      },
      uP = PP => FP("minf", void 0, [PJ[PP.type](), JJ(), fJ(PP)]),
      PJ = {
        video: () => kP("vmhd", 0, 1, [TP(0), TP(0), TP(0), TP(0)]),
        audio: () => kP("smhd", 0, 0, [TP(0), TP(0)]),
        subtitle: () => kP("nmhd", 0, 0)
      },
      JJ = () => FP("dinf", void 0, [RJ()]),
      RJ = () => kP("dref", 0, 0, [YP(1)], [AJ()]),
      AJ = () => kP("url ", 0, 1),
      fJ = PP => {
        const JP = PP.compositionTimeOffsetTable.length > 1 || PP.compositionTimeOffsetTable.some((PP => 0 !== PP.sampleCompositionTimeOffset));
        return FP("stbl", void 0, [sJ(PP), TJ(PP), JP ? WJ(PP) : null, JP ? mJ(PP) : null, aJ(PP), YJ(PP), iJ(PP), hJ(PP)])
      },
      sJ = PP => {
        let JP;
        if ("video" === PP.type) JP = SJ(PR(PP.track.source._codec, PP.info.decoderConfig.codec), PP);
        else if ("audio" === PP.type) {
          const RP = RR(PP.track.source._codec, PP.info.decoderConfig.codec, PP.muxer.isQuickTime);
          (0, GP.I)(RP), JP = gJ(RP, PP)
        } else "subtitle" === PP.type && (JP = DJ(fR[PP.track.source._codec], PP));
        return (0, GP.I)(JP), kP("stsd", 0, 0, [YP(1)], [JP])
      },
      SJ = (PP, JP) => FP(PP, [Array(6).fill(0), TP(1), TP(0), TP(0), Array(12).fill(0), TP(JP.info.width), TP(JP.info.height), YP(4718592), YP(4718592), YP(0), TP(1), DP(LP.b.length), NP(LP.b), Array(31 - LP.b.length).fill(0), TP(JP.info.hasAlphaChannel ? 32 : 24), hP(65535)], [JR[JP.track.source._codec]?.(JP) ?? null, lJ(JP), (0, GP.cb)(JP.info.decoderConfig.colorSpace) ? null : wJ(JP), GJ(JP)]),
      GJ = PP => 0 === PP.avgBitrate && 0 === PP.maxBitrate ? null : FP("btrt", [YP(0), YP(PP.maxBitrate), YP(PP.avgBitrate)]),
      lJ = PP => PP.info.pixelAspectRatio.num === PP.info.pixelAspectRatio.den ? null : FP("pasp", [YP(PP.info.pixelAspectRatio.num), YP(PP.info.pixelAspectRatio.den)]),
      wJ = PP => {
        const JP = PP.info.decoderConfig.colorSpace;
        return FP("colr", [NP(PP.muxer.isQuickTime ? "nclc" : "nclx"), TP(null != JP?.primaries ? GP.e[JP.primaries] : 2), TP(null != JP?.transfer ? GP.r[JP.transfer] : 2), TP(null != JP?.matrix ? GP.l[JP.matrix] : 2), PP.muxer.isQuickTime ? [] : DP((JP?.fullRange ? 1 : 0) << 7)])
      },
      IJ = PP => {
        if (!PP.info.decoderConfig) return null;
        const JP = PP.info.decoderConfig,
          RP = JP.codec.split("."),
          AP = Number(RP[1]),
          fP = Number(RP[2]),
          sP = (Number(RP[3]) << 4) + ((RP[4] ? Number(RP[4]) : 1) << 1) + (RP[8] ? Number(RP[8]) : Number(JP.colorSpace?.fullRange ?? 0)),
          SP = RP[5] ? Number(RP[5]) : JP.colorSpace?.primaries ? GP.e[JP.colorSpace.primaries] : 1,
          lP = RP[6] ? Number(RP[6]) : JP.colorSpace?.transfer ? GP.r[JP.colorSpace.transfer] : 1,
          wP = RP[7] ? Number(RP[7]) : JP.colorSpace?.matrix ? GP.l[JP.colorSpace.matrix] : 1;
        return kP("vpcC", 1, 0, [DP(AP), DP(fP), DP(sP), DP(SP), DP(lP), DP(wP), TP(0)])
      },
      gJ = (PP, JP) => {
        let RP, AP = 0,
          sP = 16;
        const SP = fP.l.includes(JP.track.source._codec);
        if (SP) {
          const PP = JP.track.source._codec,
            {
              sampleSize: RP
            } = (0, fP.L)(PP);
          sP = 8 * RP, sP > 16 && (AP = 1)
        }
        if (JP.muxer.isQuickTime && (AP = 1), 0 === AP) RP = [Array(6).fill(0), TP(1), TP(AP), TP(0), YP(0), TP(JP.info.numberOfChannels), TP(sP), TP(0), TP(0), TP(JP.info.sampleRate < 65536 ? JP.info.sampleRate : 0), TP(0)];
        else {
          const PP = SP ? 0 : -2;
          RP = [Array(6).fill(0), TP(1), TP(AP), TP(0), YP(0), TP(JP.info.numberOfChannels), TP(Math.min(sP, 16)), hP(PP), TP(0), TP(JP.info.sampleRate < 65536 ? JP.info.sampleRate : 0), TP(0), SP ? [YP(1), YP(sP / 8), YP(JP.info.numberOfChannels * sP / 8)] : [YP(0), YP(0), YP(0)], YP(2)]
        }
        return FP(PP, RP, [AR(JP.track.source._codec, JP.muxer.isQuickTime)?.(JP) ?? null, GJ(JP)])
      },
      jJ = PP => {
        let JP;
        switch (PP.track.source._codec) {
          case "aac":
            JP = 64;
            break;
          case "mp3":
            JP = 107;
            break;
          case "vorbis":
            JP = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${PP.track.source._codec}`)
        }
        let RP = [...DP(JP), ...DP(21), ...aP(0), ...YP(PP.maxBitrate), ...YP(PP.avgBitrate)];
        if (PP.info.decoderConfig.description) {
          const JP = (0, GP.pd)(PP.info.decoderConfig.description);
          RP = [...RP, ...DP(5), ...oP(JP.byteLength), ...JP]
        }
        return RP = [...TP(1), ...DP(0), ...DP(4), ...oP(RP.length), ...RP, ...DP(6), ...DP(1), ...DP(2)], RP = [...DP(3), ...oP(RP.length), ...RP], kP("esds", 0, 0, RP)
      },
      vJ = PP => FP("wave", void 0, [yJ(PP), zJ(PP), FP("\0\0\0\0")]),
      yJ = PP => FP("frma", [NP(RR(PP.track.source._codec, PP.info.decoderConfig.codec, PP.muxer.isQuickTime))]),
      zJ = PP => {
        const {
          littleEndian: JP
        } = (0, fP.L)(PP.track.source._codec);
        return FP("enda", [TP(+JP)])
      },
      pJ = PP => {
        let JP = PP.info.numberOfChannels,
          RP = 3840,
          AP = PP.info.sampleRate,
          fP = 0,
          sP = 0,
          SP = new Uint8Array(0);
        const lP = PP.info.decoderConfig?.description;
        if (lP) {
          (0, GP.I)(lP.byteLength >= 18);
          const PP = (0, GP.pd)(lP),
            wP = (0, zP.gb)(PP);
          JP = wP.outputChannelCount, RP = wP.preSkip, AP = wP.inputSampleRate, fP = wP.outputGain, sP = wP.channelMappingFamily, wP.channelMappingTable && (SP = wP.channelMappingTable)
        }
        return FP("dOps", [DP(0), DP(JP), TP(RP), YP(AP), hP(fP), DP(sP), ...SP])
      },
      xJ = PP => {
        const JP = PP.info.decoderConfig?.description;
        (0, GP.I)(JP);
        const RP = (0, GP.pd)(JP);
        return kP("dfLa", 0, 0, [...RP.subarray(4)])
      },
      LJ = PP => {
        const {
          littleEndian: JP,
          sampleSize: RP
        } = (0, fP.L)(PP.track.source._codec);
        return kP("pcmC", 0, 0, [DP(+JP), DP(8 * RP)])
      },
      HJ = PP => {
        (0, GP.I)(PP.info.primingPacket);
        const JP = (0, zP.X)(PP.info.primingPacket.data);
        if (!JP) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const RP = new Uint8Array(3),
          AP = new pP.d(RP);
        return AP.writeBits(2, JP.fscod), AP.writeBits(5, JP.bsid), AP.writeBits(3, JP.bsmod), AP.writeBits(3, JP.acmod), AP.writeBits(1, JP.lfeon), AP.writeBits(5, JP.bitRateCode), AP.writeBits(5, 0), FP("dac3", [...RP])
      },
      ZJ = PP => {
        (0, GP.I)(PP.info.primingPacket);
        const JP = (0, zP._)(PP.info.primingPacket.data);
        if (!JP) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let RP = 16;
        for (const SP of JP.substreams) RP += 23, SP.numDepSub > 0 ? RP += 9 : RP += 1;
        const AP = Math.ceil(RP / 8),
          fP = new Uint8Array(AP),
          sP = new pP.d(fP);
        sP.writeBits(13, JP.dataRate), sP.writeBits(3, JP.substreams.length - 1);
        for (const SP of JP.substreams) sP.writeBits(2, SP.fscod), sP.writeBits(5, SP.bsid), sP.writeBits(1, 0), sP.writeBits(1, 0), sP.writeBits(3, SP.bsmod), sP.writeBits(3, SP.acmod), sP.writeBits(1, SP.lfeon), sP.writeBits(3, 0), sP.writeBits(4, SP.numDepSub), SP.numDepSub > 0 ? sP.writeBits(9, SP.chanLoc) : sP.writeBits(1, 0);
        return FP("dec3", [...fP])
      },
      nJ = PP => {
        (0, GP.I)(PP.info.primingPacket);
        const JP = (0, zP.Z)(PP.info.primingPacket.data);
        if (!JP) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return FP("ddts", [...(0, zP.q)(JP)])
      },
      DJ = (PP, JP) => FP(PP, [Array(6).fill(0), TP(1)], [sR[JP.track.source._codec](JP), GJ(JP)]),
      TJ = PP => kP("stts", 0, 0, [YP(PP.timeToSampleTable.length), PP.timeToSampleTable.map((PP => [YP(PP.sampleCount), YP(PP.sampleDelta)]))]),
      hJ = PP => {
        if (PP.samples.every((PP => "key" === PP.type))) return null;
        const JP = [...PP.samples.entries()].filter((PP => {
          let [, JP] = PP;
          return "key" === JP.type
        }));
        return kP("stss", 0, 0, [YP(JP.length), JP.map((PP => {
          let [JP] = PP;
          return YP(JP + 1)
        }))])
      },
      aJ = PP => kP("stsc", 0, 0, [YP(PP.compactlyCodedChunkTable.length), PP.compactlyCodedChunkTable.map((PP => [YP(PP.firstChunk), YP(PP.samplesPerChunk), YP(1)]))]),
      YJ = PP => {
        if ("audio" === PP.type && PP.info.requiresPcmTransformation) {
          const {
            sampleSize: JP
          } = (0, fP.L)(PP.track.source._codec);
          return kP("stsz", 0, 0, [YP(JP * PP.info.numberOfChannels), YP(PP.samples.reduce(((JP, RP) => JP + jR(RP.duration, PP.timescale)), 0))])
        }
        return kP("stsz", 0, 0, [YP(0), YP(PP.samples.length), PP.samples.map((PP => YP(PP.size)))])
      },
      iJ = PP => PP.finalizedChunks.length > 0 && (0, GP.nc)(PP.finalizedChunks).offset >= 2 ** 32 ? kP("co64", 0, 0, [YP(PP.finalizedChunks.length), PP.finalizedChunks.map((PP => WP(PP.offset)))]) : kP("stco", 0, 0, [YP(PP.finalizedChunks.length), PP.finalizedChunks.map((PP => YP(PP.offset)))]),
      WJ = PP => kP("ctts", 1, 0, [YP(PP.compositionTimeOffsetTable.length), PP.compositionTimeOffsetTable.map((PP => [YP(PP.sampleCount), iP(PP.sampleCompositionTimeOffset)]))]),
      mJ = PP => {
        let JP = 1 / 0,
          RP = -1 / 0,
          AP = 1 / 0,
          fP = -1 / 0;
        (0, GP.I)(PP.compositionTimeOffsetTable.length > 0), (0, GP.I)(PP.samples.length > 0);
        for (let SP = 0; SP < PP.compositionTimeOffsetTable.length; SP++) {
          const AP = PP.compositionTimeOffsetTable[SP];
          JP = Math.min(JP, AP.sampleCompositionTimeOffset), RP = Math.max(RP, AP.sampleCompositionTimeOffset)
        }
        for (let SP = 0; SP < PP.samples.length; SP++) {
          const JP = PP.samples[SP];
          AP = Math.min(AP, jR(JP.timestamp, PP.timescale)), fP = Math.max(fP, jR(JP.timestamp + JP.duration, PP.timescale))
        }
        const sP = Math.max(-JP, 0);
        return fP >= 2 ** 31 ? null : kP("cslg", 0, 0, [iP(sP), iP(JP), iP(RP), iP(AP), iP(fP)])
      },
      OJ = PP => FP("mvex", void 0, PP.map(rJ)),
      rJ = PP => kP("trex", 0, 0, [YP(PP.track.id), YP(1), YP(0), YP(0), YP(0)]),
      XJ = (PP, JP) => FP("moof", void 0, [oJ(PP), ...JP.map(cJ)]),
      oJ = PP => kP("mfhd", 0, 0, [YP(PP)]),
      NJ = PP => {
        let JP = 0,
          RP = 0;
        const AP = "delta" === PP.type;
        return RP |= +AP, JP |= AP ? 1 : 2, JP << 24 | RP << 16
      },
      cJ = PP => FP("traf", void 0, [FJ(PP), kJ(PP), qJ(PP)]),
      FJ = PP => {
        (0, GP.I)(PP.currentChunk);
        let JP = 0;
        JP |= 8, JP |= 16, JP |= 32, JP |= 131072;
        const RP = PP.currentChunk.samples[1] ?? PP.currentChunk.samples[0],
          AP = {
            duration: RP.timescaleUnitsToNextSample,
            size: RP.size,
            flags: NJ(RP)
          };
        return kP("tfhd", 0, 131128, [YP(PP.track.id), YP(AP.duration), YP(AP.size), YP(AP.flags)])
      },
      kJ = PP => ((0, GP.I)(PP.currentChunk), kP("tfdt", 1, 0, [WP(jR(PP.currentChunk.startTimestamp, PP.timescale))])),
      qJ = PP => {
        (0, GP.I)(PP.currentChunk);
        const JP = PP.currentChunk.samples.map((PP => PP.timescaleUnitsToNextSample)),
          RP = PP.currentChunk.samples.map((PP => PP.size)),
          AP = PP.currentChunk.samples.map(NJ),
          fP = PP.currentChunk.samples.map((JP => jR(JP.timestamp - JP.decodeTimestamp, PP.timescale))),
          sP = new Set(JP),
          SP = new Set(RP),
          lP = new Set(AP),
          wP = new Set(fP),
          IP = 2 === lP.size && AP[0] !== AP[1],
          gP = sP.size > 1,
          jP = SP.size > 1,
          vP = !IP && lP.size > 1,
          yP = wP.size > 1 || [...wP].some((PP => 0 !== PP));
        let zP = 0;
        return zP |= 1, zP |= 4 * +IP, zP |= 256 * +gP, zP |= 512 * +jP, zP |= 1024 * +vP, zP |= 2048 * +yP, kP("trun", 1, zP, [YP(PP.currentChunk.samples.length), YP(PP.currentChunk.offset - PP.currentChunk.moofOffset || 0), IP ? YP(AP[0]) : [], PP.currentChunk.samples.map(((PP, sP) => [gP ? YP(JP[sP]) : [], jP ? YP(RP[sP]) : [], vP ? YP(AP[sP]) : [], yP ? iP(fP[sP]) : []]))])
      },
      eJ = PP => kP("tfra", 1, 0, [YP(PP.track.id), YP(63), YP(PP.finalizedChunks.length), PP.finalizedChunks.map((JP => [WP(jR(JP.samples[0].timestamp, PP.timescale)), WP(JP.moofOffset), YP(JP.trafIndex + 1), YP(1), YP(1)]))]),
      dJ = () => kP("mfro", 0, 0, [YP(0)]),
      KJ = () => FP("vtte"),
      BJ = (PP, JP, RP, AP, fP) => FP("vttc", void 0, [null !== fP ? FP("vsid", [iP(fP)]) : null, null !== RP ? FP("iden", [...GP.hd.encode(RP)]) : null, null !== JP ? FP("ctim", [...GP.hd.encode((0, xP.h)(JP))]) : null, null !== AP ? FP("sttg", [...GP.hd.encode(AP)]) : null, FP("payl", [...GP.hd.encode(PP)])]),
      QJ = PP => FP("vtta", [...GP.hd.encode(PP)]),
      CJ = PP => {
        const JP = [],
          RP = PP.format._options.metadataFormat ?? "auto",
          AP = PP.output._metadataTags;
        if ("mdir" === RP || "auto" === RP && !PP.isQuickTime) {
          const PP = VJ(AP);
          PP && JP.push(PP)
        } else if ("mdta" === RP) {
          const PP = EJ(AP);
          PP && JP.push(PP)
        } else("udta" === RP || "auto" === RP && PP.isQuickTime) && MJ(JP, PP.output._metadataTags);
        return 0 === JP.length ? null : FP("udta", void 0, JP)
      },
      MJ = (PP, JP) => {
        for (const {
            key: RP,
            value: AP
          }
          of(0, GP.jc)(JP)) switch (RP) {
          case "title":
            PP.push(UJ("\xa9nam", AP));
            break;
          case "description":
            PP.push(UJ("\xa9des", AP));
            break;
          case "artist":
            PP.push(UJ("\xa9ART", AP));
            break;
          case "album":
            PP.push(UJ("\xa9alb", AP));
            break;
          case "albumArtist":
            PP.push(UJ("albr", AP));
            break;
          case "genre":
            PP.push(UJ("\xa9gen", AP));
            break;
          case "date":
            PP.push(UJ("\xa9day", AP.toISOString().slice(0, 10)));
            break;
          case "comment":
            PP.push(UJ("\xa9cmt", AP));
            break;
          case "lyrics":
            PP.push(UJ("\xa9lyr", AP));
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
            (0, GP.E)(RP)
        }
        if (JP.raw)
          for (const RP in JP.raw) {
            const AP = JP.raw[RP];
            null == AP || 4 !== RP.length || PP.some((PP => PP.type === RP)) || ("string" === typeof AP ? PP.push(UJ(RP, AP)) : AP instanceof Uint8Array && PP.push(FP(RP, Array.from(AP))))
          }
      },
      UJ = (PP, JP) => {
        const RP = GP.hd.encode(JP);
        return FP(PP, [TP(RP.length), TP(SR("und")), Array.from(RP)])
      },
      tJ = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      bJ = (PP, JP) => {
        const RP = [];
        for (const {
            key: AP,
            value: fP
          }
          of(0, GP.jc)(PP)) switch (AP) {
          case "title":
            RP.push({
              key: JP ? "title" : "\xa9nam",
              value: uJ(fP)
            });
            break;
          case "description":
            RP.push({
              key: JP ? "description" : "\xa9des",
              value: uJ(fP)
            });
            break;
          case "artist":
            RP.push({
              key: JP ? "artist" : "\xa9ART",
              value: uJ(fP)
            });
            break;
          case "album":
            RP.push({
              key: JP ? "album" : "\xa9alb",
              value: uJ(fP)
            });
            break;
          case "albumArtist":
            RP.push({
              key: JP ? "album_artist" : "aART",
              value: uJ(fP)
            });
            break;
          case "comment":
            RP.push({
              key: JP ? "comment" : "\xa9cmt",
              value: uJ(fP)
            });
            break;
          case "genre":
            RP.push({
              key: JP ? "genre" : "\xa9gen",
              value: uJ(fP)
            });
            break;
          case "beatsPerMinute":
            JP || RP.push({
              key: "tmpo",
              value: FP("data", [YP(21), YP(0), TP(fP)])
            });
            break;
          case "lyrics":
            RP.push({
              key: JP ? "lyrics" : "\xa9lyr",
              value: uJ(fP)
            });
            break;
          case "date":
            RP.push({
              key: JP ? "date" : "\xa9day",
              value: uJ(fP.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const PP of fP) "coverFront" === PP.kind && RP.push({
              key: "covr",
              value: FP("data", [YP(tJ[PP.mimeType] ?? 0), YP(0), Array.from(PP.data)])
            });
            break;
          case "trackNumber":
            if (JP) {
              const JP = void 0 !== PP.tracksTotal ? `${fP}/${PP.tracksTotal}` : fP.toString();
              RP.push({
                key: "track",
                value: uJ(JP)
              })
            } else RP.push({
              key: "trkn",
              value: FP("data", [YP(0), YP(0), TP(0), TP(fP), TP(PP.tracksTotal ?? 0), TP(0)])
            });
            break;
          case "discNumber":
            JP || RP.push({
              key: "disc",
              value: FP("data", [YP(0), YP(0), TP(0), TP(fP), TP(PP.discsTotal ?? 0), TP(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, GP.E)(AP)
        }
        if (PP.raw)
          for (const AP in PP.raw) {
            const fP = PP.raw[AP];
            null == fP || !JP && 4 !== AP.length || RP.some((PP => PP.key === AP)) || ("string" === typeof fP ? RP.push({
              key: AP,
              value: uJ(fP)
            }) : fP instanceof Uint8Array ? RP.push({
              key: AP,
              value: FP("data", [YP(0), YP(0), Array.from(fP)])
            }) : fP instanceof vP.f && RP.push({
              key: AP,
              value: FP("data", [YP(tJ[fP.mimeType] ?? 0), YP(0), Array.from(fP.data)])
            }))
          }
        return RP
      },
      VJ = PP => {
        const JP = bJ(PP, !1);
        return 0 === JP.length ? null : kP("meta", 0, 0, void 0, [EP(!1, "mdir", "", "appl"), FP("ilst", void 0, JP.map((PP => FP(PP.key, void 0, [PP.value]))))])
      },
      EJ = PP => {
        const JP = bJ(PP, !0);
        return 0 === JP.length ? null : FP("meta", void 0, [EP(!1, "mdta", ""), kP("keys", 0, 0, [YP(JP.length)], JP.map((PP => FP("mdta", [...GP.hd.encode(PP.key)])))), FP("ilst", void 0, JP.map(((PP, JP) => {
          const RP = String.fromCharCode(...YP(JP + 1));
          return FP(RP, void 0, [PP.value])
        })))])
      },
      uJ = PP => FP("data", [YP(1), YP(0), ...GP.hd.encode(PP)]),
      PR = (PP, JP) => {
        switch (PP) {
          case "avc":
            return JP.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return JP
        }
      },
      JR = {
        avc: PP => PP.info.decoderConfig && FP("avcC", [...(0, GP.pd)(PP.info.decoderConfig.description)]),
        hevc: PP => PP.info.decoderConfig && FP("hvcC", [...(0, GP.pd)(PP.info.decoderConfig.description)]),
        vp8: IJ,
        vp9: IJ,
        av1: PP => FP("av1C", (0, fP.x)(PP.info.decoderConfig.codec)),
        prores: null
      },
      RR = (PP, JP, RP) => {
        switch (PP) {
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
            return JP
        }
        if (RP) switch (PP) {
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
        } else switch (PP) {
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
      AR = (PP, JP) => {
        switch (PP) {
          case "aac":
          case "mp3":
          case "vorbis":
            return jJ;
          case "opus":
            return pJ;
          case "flac":
            return xJ;
          case "ac3":
            return HJ;
          case "eac3":
            return ZJ;
          case "dts":
            return nJ
        }
        if (JP) switch (PP) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return vJ
        } else switch (PP) {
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
            return LJ
        }
        return null
      },
      fR = {
        webvtt: "wvtt"
      },
      sR = {
        webvtt: PP => FP("vttC", [...GP.hd.encode(PP.info.config.description)])
      },
      SR = PP => {
        (0, GP.I)(3 === PP.length);
        let JP = 0;
        for (let RP = 0; RP < 3; RP++) JP <<= 5, JP += PP.charCodeAt(RP) - 96;
        return JP
      };
    var GR = RP(44163),
      lR = RP(44171);
    const wR = PP => {
        const JP = PP.filePos,
          RP = IP(PP, 9),
          AP = new pP.d(RP);
        if (4095 !== AP.readBits(12)) return null;
        AP.skipBits(1);
        if (0 !== AP.readBits(2)) return null;
        const fP = AP.readBits(1),
          sP = AP.readBits(2) + 1,
          SP = AP.readBits(4);
        if (15 === SP) return null;
        AP.skipBits(1);
        const GP = AP.readBits(3);
        if (0 === GP) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        AP.skipBits(1), AP.skipBits(1), AP.skipBits(1), AP.skipBits(1);
        const lP = AP.readBits(13);
        AP.skipBits(11);
        const wP = AP.readBits(2) + 1;
        if (1 !== wP) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let gP = null;
        return 1 === fP ? PP.filePos -= 2 : gP = AP.readBits(16), {
          objectType: sP,
          samplingFrequencyIndex: SP,
          channelConfiguration: GP,
          frameLength: lP,
          numberOfAacFrames: wP,
          crcCheck: gP,
          startPos: JP
        }
      },
      IR = 57600,
      gR = PP => {
        const JP = {},
          RP = PP.track;
        return void 0 !== RP.metadata.name && (JP.name = RP.metadata.name), JP
      },
      jR = function(PP, JP) {
        const RP = PP * JP;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(RP) : RP
      },
      vR = PP => {
        if (0 === PP.samples.length) return 0;
        let JP = 1 / 0,
          RP = -1 / 0;
        for (let AP = 0; AP < PP.samples.length; AP++) {
          const fP = PP.samples[AP];
          fP.timestamp < JP && (JP = fP.timestamp), fP.timestamp + fP.duration > RP && (RP = fP.timestamp + fP.duration)
        }
        return JP === 1 / 0 ? 0 : RP - JP
      };
    class yR extends yP {
      constructor(PP, JP) {
        super(PP), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new lR.d, this.auxWriter = new GR.d(this.auxTarget, !1), this.auxBoxWriter = new HP(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, GP.Ic)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = JP, this.formatOptions = {
          ...JP._options
        }, this.isQuickTime = JP instanceof FR, this.isCmaf = JP instanceof cR, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (JP instanceof cR ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const PP = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((PP => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : PP instanceof lR.d)), this.boxWriter = new HP(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof lR.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const PP = await this.output._getInitTarget(),
            JP = new GR.d(PP, !0);
          JP.start(), this.initWriter = JP, this.initBoxWriter = new HP(JP)
        }
        const JP = this.output.tracks.some((PP => PP.isVideoTrack() && "avc" === PP.source._codec));
        {
          const PP = this.initBoxWriter ?? this.boxWriter;
          if ((0, GP.I)(PP), this.formatOptions.onFtyp && PP.writer.startTrackingWrites(), PP.writeBox((PP => {
              const JP = 512;
              return PP.isQuickTime ? FP("ftyp", [NP("qt  "), YP(JP), NP("qt  ")]) : PP.fragmented ? PP.cmaf ? FP("ftyp", [NP("iso5"), YP(JP), NP("iso5"), NP("iso6"), NP("mp41"), NP("cmfc"), NP("dash")]) : FP("ftyp", [NP("iso5"), YP(JP), NP("iso5"), NP("iso6"), NP("mp41")]) : FP("ftyp", [NP("isom"), YP(JP), NP("isom"), PP.holdsAvc ? NP("avc1") : [], NP("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: JP,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: JP,
              start: RP
            } = PP.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(JP, RP)
          }
          this.ftypSize = PP.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const RP of this.output.tracks)
            if (void 0 === RP.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, GP.I)(this.writer), (0, GP.I)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = dP(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const RP of this.output.tracks) RP.isVideoTrack() && RP.metadata.decoderConfig ? this.getVideoTrackData(RP, RP.metadata.primingPacket ?? null, {
          decoderConfig: RP.metadata.decoderConfig
        }) : RP.isAudioTrack() && RP.metadata.decoderConfig && this.getAudioTrackData(RP, RP.metadata.primingPacket ?? null, {
          decoderConfig: RP.metadata.decoderConfig
        });
        PP()
      }
      allTracksAreKnown() {
        for (const PP of this.output.tracks)
          if (!PP.source._closed && !this.trackDatas.some((JP => JP.track === PP))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const PP = this.trackDatas.map((PP => {
          if ("video" === PP.type) return PP.info.decoderConfig.codec;
          if ("audio" === PP.type) return PP.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [PP.track.source._codec]
        }));
        return (PP => {
          let JP = (PP.hasVideo ? "video/" : PP.hasAudio ? "audio/" : "application/") + (PP.isQuickTime ? "quicktime" : "mp4");
          PP.codecStrings.length > 0 && (JP += `; codecs="${[...new Set(PP.codecStrings)].join(", ")}"`);
          return JP
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((PP => "video" === PP.type)),
          hasAudio: this.trackDatas.some((PP => "audio" === PP.type)),
          codecStrings: PP
        })
      }
      getVideoTrackData(PP, JP, RP) {
        const AP = this.trackDatas.find((JP => JP.track === PP));
        if (AP) return AP;
        (0, fP.R)(RP, PP.source._codec), (0, GP.I)(RP), (0, GP.I)(RP.decoderConfig);
        const sP = {
          ...RP.decoderConfig
        };
        (0, GP.I)(void 0 !== sP.codedWidth), (0, GP.I)(void 0 !== sP.codedHeight);
        let SP = !1;
        if ("avc" !== PP.source._codec || sP.description) {
          if ("hevc" === PP.source._codec && !sP.description) {
            if (!JP) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const PP = (0, zP.F)(JP.data);
            if (!PP) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            sP.description = (0, zP.rb)(PP), SP = !0
          }
        } else {
          if (!JP) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const PP = (0, zP.B)(JP.data);
          if (!PP) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          sP.description = (0, zP.ob)(PP), SP = !0
        }
        const lP = (0, GP.jb)(1 / (PP.metadata.frameRate ?? IR), 1e6).den,
          wP = sP.displayAspectWidth,
          IP = sP.displayAspectHeight,
          gP = void 0 === wP || void 0 === IP ? {
            num: 1,
            den: 1
          } : (0, GP.ed)({
            num: wP * sP.codedHeight,
            den: IP * sP.codedWidth
          }),
          jP = "ap4h" === sP.codec || "ap4x" === sP.codec,
          vP = {
            muxer: this,
            track: PP,
            type: "video",
            info: {
              width: sP.codedWidth,
              height: sP.codedHeight,
              pixelAspectRatio: gP,
              decoderConfig: sP,
              requiresAnnexBTransformation: SP,
              hasAlphaChannel: jP
            },
            timescale: lP,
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
            avgBitrate: PP.source._nominalBitrate ?? PP.metadata.averageBitrate ?? 0,
            maxBitrate: PP.source._nominalBitrate ?? PP.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(vP), this.trackDatas.sort(((PP, JP) => PP.track.id - JP.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), vP
      }
      getAudioTrackData(PP, JP, RP) {
        const sP = this.trackDatas.find((JP => JP.track === PP));
        if (sP) return sP;
        (0, fP.M)(RP, PP.source._codec), (0, GP.I)(RP), (0, GP.I)(RP.decoderConfig);
        const SP = {
          ...RP.decoderConfig
        };
        let wP = !1;
        if ("aac" === PP.source._codec && !SP.description) {
          if (!JP) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const PP = wR(lP.tempFromBytes(JP.data));
          if (!PP) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const RP = AP.i[PP.samplingFrequencyIndex],
            fP = AP.e[PP.channelConfiguration];
          if (void 0 === RP || void 0 === fP) throw new Error("Invalid ADTS frame header.");
          SP.description = (0, AP.j)({
            objectType: PP.objectType,
            outputSampleRate: RP,
            outputNumberOfChannels: fP
          }), wP = !0
        }
        if (!JP) {
          if ("ac3" === PP.source._codec || "eac3" === PP.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === PP.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const IP = {
          muxer: this,
          track: PP,
          type: "audio",
          info: {
            numberOfChannels: RP.decoderConfig.numberOfChannels,
            sampleRate: RP.decoderConfig.sampleRate,
            decoderConfig: SP,
            requiresPcmTransformation: !this.isFragmented && fP.l.includes(PP.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: wP,
            primingPacket: JP
          },
          timescale: SP.sampleRate,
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
          avgBitrate: PP.source._nominalBitrate ?? PP.metadata.averageBitrate ?? 0,
          maxBitrate: PP.source._nominalBitrate ?? PP.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(IP), this.trackDatas.sort(((PP, JP) => PP.track.id - JP.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), IP
      }
      getSubtitleTrackData(PP, JP) {
        const RP = this.trackDatas.find((JP => JP.track === PP));
        if (RP) return RP;
        (0, fP.N)(JP), (0, GP.I)(JP), (0, GP.I)(JP.config);
        const AP = {
          muxer: this,
          track: PP,
          type: "subtitle",
          info: {
            config: JP.config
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
          avgBitrate: PP.source._nominalBitrate ?? PP.metadata.averageBitrate ?? 0,
          maxBitrate: PP.source._nominalBitrate ?? PP.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(AP), this.trackDatas.sort(((PP, JP) => PP.track.id - JP.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), AP
      }
      async addEncodedVideoPacket(PP, JP, RP) {
        const AP = await this.mutex.acquire();
        try {
          const AP = this.getVideoTrackData(PP, JP, RP);
          let fP = JP.data;
          if (AP.info.requiresAnnexBTransformation) {
            const PP = [...(0, zP.Q)(fP)].map((PP => fP.subarray(PP.offset, PP.offset + PP.length)));
            if (0 === PP.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            fP = (0, zP.s)(PP, 4)
          }
          this.validateTimestamp(AP.track, JP.timestamp, "key" === JP.type);
          const sP = this.createSampleForTrack(AP, fP, JP.timestamp, JP.duration, JP.type);
          await this.registerSample(AP, sP)
        } finally {
          AP()
        }
      }
      async addEncodedAudioPacket(PP, JP, RP) {
        const AP = await this.mutex.acquire();
        try {
          const AP = this.getAudioTrackData(PP, JP, RP);
          let sP = JP.data;
          if (AP.info.requiresAdtsStripping) {
            const PP = wR(lP.tempFromBytes(sP));
            if (!PP) throw new Error("Expected ADTS frame, didn't get one.");
            const JP = null === PP.crcCheck ? 7 : 9;
            sP = sP.subarray(JP)
          }
          this.validateTimestamp(AP.track, JP.timestamp, "key" === JP.type);
          let SP = JP.timestamp,
            GP = JP.duration;
          if (AP.info.requiresPcmTransformation) {
            const PP = (0, fP.L)(AP.info.decoderConfig.codec).sampleSize * AP.info.numberOfChannels;
            if (GP = sP.byteLength / PP / AP.info.sampleRate, null !== AP.info.expectedNextPcmPacketTimestamp) {
              const PP = SP - AP.info.expectedNextPcmPacketTimestamp;
              if (PP < .01) SP = AP.info.expectedNextPcmPacketTimestamp;
              else {
                const JP = await this.padWithSilence(AP, AP.info.expectedNextPcmPacketTimestamp, PP);
                SP = AP.info.expectedNextPcmPacketTimestamp + JP
              }
            }
            AP.info.expectedNextPcmPacketTimestamp = SP + GP
          }
          const wP = this.createSampleForTrack(AP, sP, SP, GP, JP.type);
          await this.registerSample(AP, wP)
        } finally {
          AP()
        }
      }
      async padWithSilence(PP, JP, RP) {
        const AP = jR(RP, PP.timescale);
        if (RP = AP / PP.timescale, AP > 0) {
          const {
            sampleSize: sP,
            silentValue: SP
          } = (0, fP.L)(PP.info.decoderConfig.codec), GP = AP * PP.info.numberOfChannels, lP = new Uint8Array(sP * GP).fill(SP), wP = this.createSampleForTrack(PP, new Uint8Array(lP.buffer), JP, RP, "key");
          await this.registerSample(PP, wP)
        }
        return RP
      }
      async addSubtitleCue(PP, JP, RP) {
        const AP = await this.mutex.acquire();
        try {
          const AP = this.getSubtitleTrackData(PP, RP);
          this.validateTimestamp(AP.track, JP.timestamp, !0), "webvtt" === PP.source._codec && (AP.cueQueue.push(JP), await this.processWebVTTCues(AP, JP.timestamp))
        } finally {
          AP()
        }
      }
      async processWebVTTCues(PP, JP) {
        for (; PP.cueQueue.length > 0;) {
          PP.lastCueEndTimestamp ??= Math.min(0, PP.cueQueue[0].timestamp);
          const RP = new Set([]);
          for (const wP of PP.cueQueue)(0, GP.I)(wP.timestamp <= JP), (0, GP.I)(PP.lastCueEndTimestamp <= wP.timestamp + wP.duration), RP.add(Math.max(wP.timestamp, PP.lastCueEndTimestamp)), RP.add(wP.timestamp + wP.duration);
          const AP = [...RP].sort(((PP, JP) => PP - JP)),
            fP = AP[0],
            sP = AP[1] ?? fP;
          if (JP < sP) break;
          if (PP.lastCueEndTimestamp < fP) {
            this.auxWriter.seek(0);
            const JP = KJ();
            this.auxBoxWriter.writeBox(JP);
            const RP = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              AP = this.createSampleForTrack(PP, RP, PP.lastCueEndTimestamp, fP - PP.lastCueEndTimestamp, "key");
            await this.registerSample(PP, AP), PP.lastCueEndTimestamp = fP
          }
          this.auxWriter.seek(0);
          for (let JP = 0; JP < PP.cueQueue.length; JP++) {
            const RP = PP.cueQueue[JP];
            if (RP.timestamp >= sP) break;
            xP.i.lastIndex = 0;
            const AP = xP.i.test(RP.text),
              SP = RP.timestamp + RP.duration;
            let GP = PP.cueToSourceId.get(RP);
            if (void 0 === GP && sP < SP && (GP = PP.nextSourceId++, PP.cueToSourceId.set(RP, GP)), RP.notes) {
              const PP = QJ(RP.notes);
              this.auxBoxWriter.writeBox(PP)
            }
            const lP = BJ(RP.text, AP ? fP : null, RP.identifier ?? null, RP.settings ?? null, GP ?? null);
            this.auxBoxWriter.writeBox(lP), SP === sP && PP.cueQueue.splice(JP--, 1)
          }
          const SP = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            lP = this.createSampleForTrack(PP, SP, fP, sP - fP, "key");
          await this.registerSample(PP, lP), PP.lastCueEndTimestamp = sP
        }
      }
      createSampleForTrack(PP, JP, RP, AP, fP) {
        return {
          timestamp: RP,
          decodeTimestamp: RP,
          duration: AP,
          data: JP,
          size: JP.byteLength,
          type: fP,
          timescaleUnitsToNextSample: jR(AP, PP.timescale)
        }
      }
      processTimestamps(PP, JP) {
        if (0 === PP.timestampProcessingQueue.length) return;
        if ("audio" === PP.type && PP.info.requiresPcmTransformation) {
          (0, GP.I)(!this.isFragmented), PP.startTimestampOffset ??= PP.timestampProcessingQueue[0].timestamp;
          let JP = 0;
          for (let RP = 0; RP < PP.timestampProcessingQueue.length; RP++) {
            const AP = PP.timestampProcessingQueue[RP];
            JP += jR(AP.duration, PP.timescale)
          }
          if (0 === PP.timeToSampleTable.length) PP.timeToSampleTable.push({
            sampleCount: JP,
            sampleDelta: 1
          });
          else {
            (0, GP.nc)(PP.timeToSampleTable).sampleCount += JP
          }
          return void(PP.timestampProcessingQueue.length = 0)
        }
        const RP = PP.timestampProcessingQueue.map((PP => PP.timestamp)).sort(((PP, JP) => PP - JP));
        this.isFragmented ? PP.startTimestampOffset ??= Math.min(RP[0], 0) : PP.startTimestampOffset ??= RP[0];
        for (let AP = 0; AP < PP.timestampProcessingQueue.length; AP++) {
          const JP = PP.timestampProcessingQueue[AP];
          JP.decodeTimestamp = RP[AP];
          const fP = jR(JP.timestamp - JP.decodeTimestamp, PP.timescale),
            sP = jR(JP.duration, PP.timescale);
          if (null !== PP.lastTimescaleUnits) {
            (0, GP.I)(PP.lastSample);
            const RP = jR(JP.decodeTimestamp, PP.timescale, !1),
              AP = Math.round(RP - PP.lastTimescaleUnits);
            if ((0, GP.I)(AP >= 0), PP.lastTimescaleUnits += AP, PP.lastSample.timescaleUnitsToNextSample = AP, !this.isFragmented) {
              let JP = (0, GP.nc)(PP.timeToSampleTable);
              if ((0, GP.I)(JP), 1 === JP.sampleCount) {
                JP.sampleDelta = AP;
                const RP = PP.timeToSampleTable[PP.timeToSampleTable.length - 2];
                RP && RP.sampleDelta === AP && (RP.sampleCount++, PP.timeToSampleTable.pop(), JP = RP)
              } else JP.sampleDelta !== AP && (JP.sampleCount--, PP.timeToSampleTable.push(JP = {
                sampleCount: 1,
                sampleDelta: AP
              }));
              JP.sampleDelta === sP ? JP.sampleCount++ : PP.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: sP
              });
              const RP = (0, GP.nc)(PP.compositionTimeOffsetTable);
              (0, GP.I)(RP), RP.sampleCompositionTimeOffset === fP ? RP.sampleCount++ : PP.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: fP
              })
            }
          } else PP.lastTimescaleUnits = jR(JP.decodeTimestamp, PP.timescale, !1), this.isFragmented || (PP.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: sP
          }), PP.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: fP
          }));
          PP.lastSample = JP
        }
        if (PP.timestampProcessingQueue.length = 0, (0, GP.I)(PP.lastSample), (0, GP.I)(null !== PP.lastTimescaleUnits), void 0 !== JP && 0 === PP.lastSample.timescaleUnitsToNextSample) {
          (0, GP.I)("key" === JP.type);
          const RP = jR(JP.timestamp, PP.timescale, !1),
            AP = Math.round(RP - PP.lastTimescaleUnits);
          PP.lastSample.timescaleUnitsToNextSample = AP
        }
      }
      async registerSample(PP, JP) {
        "key" === JP.type && this.processTimestamps(PP, JP), PP.timestampProcessingQueue.push(JP), this.isFragmented ? (PP.sampleQueue.push(JP), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(PP, JP) : await this.addSampleToTrack(PP, JP)
      }
      async addSampleToTrack(PP, JP) {
        if (!this.isFragmented && (PP.samples.push(JP), "reserve" === this.fastStart)) {
          const JP = PP.track.metadata.maximumPacketCount;
          if ((0, GP.I)(void 0 !== JP), PP.samples.length > JP) throw new Error(`Track #${PP.track.id} has already reached the maximum packet count (${JP}). Either add less packets or increase the maximum packet count.`)
        }
        let RP = !1;
        if (PP.currentChunk) {
          PP.currentChunk.startTimestamp = Math.min(PP.currentChunk.startTimestamp, JP.timestamp);
          const AP = JP.timestamp - PP.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const fP = this.trackDatas.every((RP => {
              if (PP === RP) return "key" === JP.type;
              const AP = RP.sampleQueue[0];
              return AP ? "key" === AP.type : RP.closed
            }));
            AP >= this.minimumFragmentDuration && fP && JP.timestamp > this.maxWrittenTimestamp && (RP = !0, await this.finalizeFragment())
          } else RP = AP >= .5
        } else RP = !0;
        RP && (PP.currentChunk && await this.finalizeCurrentChunk(PP), PP.currentChunk = {
          startTimestamp: JP.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, GP.I)(PP.currentChunk), PP.currentChunk.samples.push(JP), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, JP.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, JP.timestamp + JP.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, JP.timestamp))
      }
      async finalizeCurrentChunk(PP) {
        if ((0, GP.I)(!this.isFragmented), (0, GP.I)(this.writer), !PP.currentChunk) return;
        PP.finalizedChunks.push(PP.currentChunk), this.finalizedChunks.push(PP.currentChunk);
        let JP = PP.currentChunk.samples.length;
        if ("audio" === PP.type && PP.info.requiresPcmTransformation && (JP = PP.currentChunk.samples.reduce(((JP, RP) => JP + jR(RP.duration, PP.timescale)), 0)), 0 !== PP.compactlyCodedChunkTable.length && (0, GP.nc)(PP.compactlyCodedChunkTable).samplesPerChunk === JP || PP.compactlyCodedChunkTable.push({
            firstChunk: PP.finalizedChunks.length,
            samplesPerChunk: JP
          }), "in-memory" !== this.fastStart) {
          PP.currentChunk.offset = this.writer.getPos();
          for (const JP of PP.currentChunk.samples)(0, GP.I)(JP.data), this.writer.write(JP.data), JP.data = null;
          await this.writer.flush()
        } else PP.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, GP.I)(this.isFragmented), PP || this.allTracksAreKnown()) PP: for (;;) {
          let JP = null,
            RP = 1 / 0;
          for (const fP of this.trackDatas) {
            if (!PP && 0 === fP.sampleQueue.length && !fP.closed) break PP;
            fP.sampleQueue.length > 0 && fP.sampleQueue[0].timestamp < RP && (JP = fP, RP = fP.sampleQueue[0].timestamp)
          }
          if (!JP) break;
          const AP = JP.sampleQueue.shift();
          await this.addSampleToTrack(JP, AP)
        }
      }
      async finalizeFragment() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, GP.I)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const PP = this.initBoxWriter ?? this.boxWriter;
          (0, GP.I)(PP), this.formatOptions.onMoov && PP.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const JP = KP(this);
          if (PP.writeBox(JP), this.formatOptions.onMoov) {
            const {
              data: JP,
              start: RP
            } = PP.writer.stopTrackingWrites();
            this.formatOptions.onMoov(JP, RP)
          }
          if (this.isCmaf) {
            (0, GP.I)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new HP(this.writer);
            const PP = this.boxWriter.measureBox(qP()),
              JP = this.boxWriter.measureBox(eP(this, 0));
            this.segmentHeaderSize = PP + JP, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, GP.I)(this.writer), (0, GP.I)(this.boxWriter);
        const JP = this.trackDatas.filter((PP => PP.currentChunk));
        if (0 === JP.length) return void(PP && await this.writer.flush());
        const RP = this.nextFragmentNumber++,
          AP = XJ(RP, JP),
          fP = this.writer.getPos(),
          sP = fP + this.boxWriter.measureBox(AP);
        let SP = sP + 8,
          lP = 1 / 0;
        for (let vP = 0; vP < JP.length; vP++) {
          const PP = JP[vP];
          (0, GP.I)(PP.currentChunk), (0, GP.I)(null !== PP.startTimestampOffset), PP.currentChunk.offset = SP, PP.currentChunk.moofOffset = fP, PP.currentChunk.trafIndex = vP, PP.currentChunk.startTimestamp -= PP.startTimestampOffset;
          for (const JP of PP.currentChunk.samples) SP += JP.size, JP.timestamp -= PP.startTimestampOffset, JP.decodeTimestamp -= PP.startTimestampOffset;
          lP = Math.min(lP, PP.currentChunk.startTimestamp)
        }
        const wP = SP - sP,
          IP = wP >= 2 ** 32;
        if (IP)
          for (const GP of JP) GP.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const gP = XJ(RP, JP);
        if (this.boxWriter.writeBox(gP), this.formatOptions.onMoof) {
          const {
            data: PP,
            start: JP
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(PP, JP, lP)
        }(0, GP.I)(this.writer.getPos() === sP), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const jP = dP(IP);
        jP.size = wP, this.boxWriter.writeBox(jP), this.writer.seek(sP + (IP ? 16 : 8));
        for (const GP of JP)
          for (const PP of GP.currentChunk.samples) this.writer.write(PP.data), PP.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: PP,
            start: JP
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(PP, JP)
        }
        for (const GP of JP) GP.finalizedChunks.push(GP.currentChunk), this.finalizedChunks.push(GP.currentChunk), GP.currentChunk = null;
        PP && await this.writer.flush()
      }
      async registerSampleFastStartReserve(PP, JP) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(PP, JP)) : PP.sampleQueue.push(JP)
      }
      async createFastStartReserveMdat() {
        (0, GP.I)(this.writer), (0, GP.I)(this.boxWriter), this.ensureOneEnabledTrack();
        const PP = KP(this),
          JP = this.boxWriter.measureBox(PP) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, GP.I)(null !== this.ftypSize), this.writer.seek(this.ftypSize + JP), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = dP(!0), this.boxWriter.writeBox(this.mdat);
        for (const RP of this.trackDatas) {
          for (const PP of RP.sampleQueue) await this.addSampleToTrack(RP, PP);
          RP.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, GP.I)("reserve" === this.fastStart);
        let PP = 0;
        for (const JP of this.trackDatas) {
          const RP = JP.track.metadata.maximumPacketCount;
          (0, GP.I)(void 0 !== RP), PP += 8 * Math.ceil(2 / 3 * RP), PP += 4 * RP, PP += 8 * Math.ceil(2 / 3 * RP), PP += 12 * Math.ceil(2 / 3 * RP), PP += 4 * RP, PP += 8 * RP
        }
        return PP
      }
      async onTrackClose(PP) {
        const JP = await this.mutex.acquire(),
          RP = this.trackDatas.find((JP => JP.track === PP));
        RP && (RP.closed = !0, "subtitle" === RP.type && "webvtt" === PP.source._codec && await this.processWebVTTCues(RP, 1 / 0), this.processTimestamps(RP)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), JP()
      }
      ensureOneEnabledTrack() {
        for (const PP of ["video", "audio", "subtitle"]) {
          const JP = this.trackDatas.filter((JP => JP.type === PP));
          if (0 === JP.length) continue;
          if (!JP.some((PP => !1 !== PP.track.metadata.disposition?.default))) {
            const PP = JP[0];
            PP.track.metadata.disposition = {
              ...PP.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, GP.I)(this.isFragmented);
        const PP = await this.mutex.acquire();
        try {
          for (const PP of this.trackDatas) "subtitle" === PP.type && "webvtt" === PP.track.source._codec && await this.processWebVTTCues(PP, 1 / 0), this.processTimestamps(PP);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          PP()
        }
      }
      async finalize() {
        const PP = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const RP of this.trackDatas) RP.closed = !0, "subtitle" === RP.type && "webvtt" === RP.track.source._codec && await this.processWebVTTCues(RP, 1 / 0), this.processTimestamps(RP);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const RP of this.trackDatas) {
            await this.finalizeCurrentChunk(RP);
            const PP = vR(RP);
            if (PP > 0) {
              let JP = 0;
              for (const PP of RP.samples) JP += PP.size;
              RP.avgBitrate = Math.round(8 * JP / PP)
            } else RP.avgBitrate = 0;
            let JP = 0,
              AP = 0,
              fP = 0;
            for (let sP = 0; sP < RP.samples.length; sP++) {
              const PP = RP.samples[sP];
              for (AP += PP.size; PP.decodeTimestamp - RP.samples[JP].decodeTimestamp >= 1;) AP -= RP.samples[JP].size, JP++;
              fP = Math.max(fP, AP)
            }
            if (RP.maxBitrate = 8 * fP, null !== RP.startTimestampOffset)
              for (let sP = 0; sP < RP.samples.length; sP++) {
                const PP = RP.samples[sP];
                PP.timestamp -= RP.startTimestampOffset, PP.decodeTimestamp -= RP.startTimestampOffset
              }
          }
        if ((0, GP.I)(this.writer), (0, GP.I)(this.boxWriter), "in-memory" === this.fastStart) {
          let PP;
          this.mdat = dP(!1);
          for (let RP = 0; RP < 2; RP++) {
            const JP = KP(this),
              RP = this.boxWriter.measureBox(JP);
            PP = this.boxWriter.measureBox(this.mdat);
            let AP = this.writer.getPos() + RP + PP;
            for (const fP of this.finalizedChunks) {
              fP.offset = AP;
              for (const {
                  data: JP
                }
                of fP.samples)(0, GP.I)(JP), AP += JP.byteLength, PP += JP.byteLength
            }
            if (AP < 2 ** 32) break;
            PP >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const JP = KP(this);
          if (this.boxWriter.writeBox(JP), this.formatOptions.onMoov) {
            const {
              data: PP,
              start: JP
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(PP, JP)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = PP, this.boxWriter.writeBox(this.mdat);
          for (const RP of this.finalizedChunks)
            for (const PP of RP.samples)(0, GP.I)(PP.data), this.writer.write(PP.data), PP.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: PP,
              start: JP
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(PP, JP)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const PP = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(qP()), this.boxWriter.writeBox(eP(this, PP))
          } else {
            const PP = this.writer.getPos(),
              RP = (JP = this.trackDatas, FP("mfra", void 0, [...JP.map(eJ), dJ()]));
            this.boxWriter.writeBox(RP);
            const AP = this.writer.getPos() - PP;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(AP)
          }
        else {
          (0, GP.I)(this.mdat);
          const PP = this.boxWriter.offsets.get(this.mdat);
          (0, GP.I)(void 0 !== PP);
          const JP = this.writer.getPos() - PP;
          if (this.mdat.size = JP, this.mdat.largeSize = JP >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: PP,
              start: JP
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(PP, JP)
          }
          const RP = KP(this);
          if ("reserve" === this.fastStart) {
            (0, GP.I)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(RP);
            const PP = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: PP
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(RP);
          if (this.formatOptions.onMoov) {
            const {
              data: PP,
              start: JP
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(PP, JP)
          }
        }
        var JP;
        PP()
      }
    }
    class zR {
      constructor(PP) {
        this.value = PP
      }
    }
    class pR {
      constructor(PP) {
        this.value = PP
      }
    }
    class xR {
      constructor(PP) {
        this.value = PP
      }
    }
    class LR {
      constructor(PP) {
        this.value = PP
      }
    }
    var HR;
    ! function(PP) {
      PP[PP.EBML = 440786851] = "EBML", PP[PP.EBMLVersion = 17030] = "EBMLVersion", PP[PP.EBMLReadVersion = 17143] = "EBMLReadVersion", PP[PP.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", PP[PP.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", PP[PP.DocType = 17026] = "DocType", PP[PP.DocTypeVersion = 17031] = "DocTypeVersion", PP[PP.DocTypeReadVersion = 17029] = "DocTypeReadVersion", PP[PP.Void = 236] = "Void", PP[PP.Segment = 408125543] = "Segment", PP[PP.SeekHead = 290298740] = "SeekHead", PP[PP.Seek = 19899] = "Seek", PP[PP.SeekID = 21419] = "SeekID", PP[PP.SeekPosition = 21420] = "SeekPosition", PP[PP.Duration = 17545] = "Duration", PP[PP.Info = 357149030] = "Info", PP[PP.TimestampScale = 2807729] = "TimestampScale", PP[PP.MuxingApp = 19840] = "MuxingApp", PP[PP.WritingApp = 22337] = "WritingApp", PP[PP.Tracks = 374648427] = "Tracks", PP[PP.TrackEntry = 174] = "TrackEntry", PP[PP.TrackNumber = 215] = "TrackNumber", PP[PP.TrackUID = 29637] = "TrackUID", PP[PP.TrackType = 131] = "TrackType", PP[PP.FlagEnabled = 185] = "FlagEnabled", PP[PP.FlagDefault = 136] = "FlagDefault", PP[PP.FlagForced = 21930] = "FlagForced", PP[PP.FlagOriginal = 21934] = "FlagOriginal", PP[PP.FlagHearingImpaired = 21931] = "FlagHearingImpaired", PP[PP.FlagVisualImpaired = 21932] = "FlagVisualImpaired", PP[PP.FlagCommentary = 21935] = "FlagCommentary", PP[PP.FlagLacing = 156] = "FlagLacing", PP[PP.Name = 21358] = "Name", PP[PP.Language = 2274716] = "Language", PP[PP.LanguageBCP47 = 2274717] = "LanguageBCP47", PP[PP.CodecID = 134] = "CodecID", PP[PP.CodecPrivate = 25506] = "CodecPrivate", PP[PP.CodecDelay = 22186] = "CodecDelay", PP[PP.SeekPreRoll = 22203] = "SeekPreRoll", PP[PP.DefaultDuration = 2352003] = "DefaultDuration", PP[PP.Video = 224] = "Video", PP[PP.PixelWidth = 176] = "PixelWidth", PP[PP.PixelHeight = 186] = "PixelHeight", PP[PP.DisplayWidth = 21680] = "DisplayWidth", PP[PP.DisplayHeight = 21690] = "DisplayHeight", PP[PP.DisplayUnit = 21682] = "DisplayUnit", PP[PP.AlphaMode = 21440] = "AlphaMode", PP[PP.Audio = 225] = "Audio", PP[PP.SamplingFrequency = 181] = "SamplingFrequency", PP[PP.Channels = 159] = "Channels", PP[PP.BitDepth = 25188] = "BitDepth", PP[PP.SimpleBlock = 163] = "SimpleBlock", PP[PP.BlockGroup = 160] = "BlockGroup", PP[PP.Block = 161] = "Block", PP[PP.BlockAdditions = 30113] = "BlockAdditions", PP[PP.BlockMore = 166] = "BlockMore", PP[PP.BlockAdditional = 165] = "BlockAdditional", PP[PP.BlockAddID = 238] = "BlockAddID", PP[PP.BlockDuration = 155] = "BlockDuration", PP[PP.ReferenceBlock = 251] = "ReferenceBlock", PP[PP.Cluster = 524531317] = "Cluster", PP[PP.Timestamp = 231] = "Timestamp", PP[PP.Cues = 475249515] = "Cues", PP[PP.CuePoint = 187] = "CuePoint", PP[PP.CueTime = 179] = "CueTime", PP[PP.CueTrackPositions = 183] = "CueTrackPositions", PP[PP.CueTrack = 247] = "CueTrack", PP[PP.CueClusterPosition = 241] = "CueClusterPosition", PP[PP.Colour = 21936] = "Colour", PP[PP.MatrixCoefficients = 21937] = "MatrixCoefficients", PP[PP.TransferCharacteristics = 21946] = "TransferCharacteristics", PP[PP.Primaries = 21947] = "Primaries", PP[PP.Range = 21945] = "Range", PP[PP.Projection = 30320] = "Projection", PP[PP.ProjectionType = 30321] = "ProjectionType", PP[PP.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", PP[PP.ProjectionPosePitch = 30324] = "ProjectionPosePitch", PP[PP.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", PP[PP.Attachments = 423732329] = "Attachments", PP[PP.AttachedFile = 24999] = "AttachedFile", PP[PP.FileDescription = 18046] = "FileDescription", PP[PP.FileName = 18030] = "FileName", PP[PP.FileMediaType = 18016] = "FileMediaType", PP[PP.FileData = 18012] = "FileData", PP[PP.FileUID = 18094] = "FileUID", PP[PP.Chapters = 272869232] = "Chapters", PP[PP.Tags = 307544935] = "Tags", PP[PP.Tag = 29555] = "Tag", PP[PP.Targets = 25536] = "Targets", PP[PP.TargetTypeValue = 26826] = "TargetTypeValue", PP[PP.TargetType = 25546] = "TargetType", PP[PP.TagTrackUID = 25541] = "TagTrackUID", PP[PP.TagEditionUID = 25545] = "TagEditionUID", PP[PP.TagChapterUID = 25540] = "TagChapterUID", PP[PP.TagAttachmentUID = 25542] = "TagAttachmentUID", PP[PP.SimpleTag = 26568] = "SimpleTag", PP[PP.TagName = 17827] = "TagName", PP[PP.TagLanguage = 17530] = "TagLanguage", PP[PP.TagString = 17543] = "TagString", PP[PP.TagBinary = 17541] = "TagBinary", PP[PP.ContentEncodings = 28032] = "ContentEncodings", PP[PP.ContentEncoding = 25152] = "ContentEncoding", PP[PP.ContentEncodingOrder = 20529] = "ContentEncodingOrder", PP[PP.ContentEncodingScope = 20530] = "ContentEncodingScope", PP[PP.ContentCompression = 20532] = "ContentCompression", PP[PP.ContentCompAlgo = 16980] = "ContentCompAlgo", PP[PP.ContentCompSettings = 16981] = "ContentCompSettings", PP[PP.ContentEncryption = 20533] = "ContentEncryption"
    }(HR || (HR = {}));
    HR.EBML, HR.Segment, HR.SeekHead, HR.Info, HR.Cluster, HR.Tracks, HR.Cues, HR.Attachments, HR.Chapters, HR.Tags;
    const ZR = PP => PP < 256 ? 1 : PP < 65536 ? 2 : PP < 1 << 24 ? 3 : PP < 2 ** 32 ? 4 : PP < 2 ** 40 ? 5 : 6,
      nR = PP => PP < 256n ? 1 : PP < 65536n ? 2 : PP < 1n << 24n ? 3 : PP < 1n << 32n ? 4 : PP < 1n << 40n ? 5 : PP < 1n << 48n ? 6 : PP < 1n << 56n ? 7 : 8,
      DR = PP => PP >= -64 && PP < 64 ? 1 : PP >= -8192 && PP < 8192 ? 2 : PP >= -1048576 && PP < 1 << 20 ? 3 : PP >= -(1 << 27) && PP < 1 << 27 ? 4 : PP >= -(2 ** 34) && PP < 2 ** 34 ? 5 : 6;
    class TR {
      constructor(PP) {
        this.writer = PP, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(PP) {
        this.helperView.setUint8(0, PP), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(PP) {
        this.helperView.setFloat32(0, PP, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(PP) {
        this.helperView.setFloat64(0, PP, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZR(PP),
          RP = 0;
        switch (JP) {
          case 6:
            this.helperView.setUint8(RP++, PP / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(RP++, PP / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(RP++, PP >> 24);
          case 3:
            this.helperView.setUint8(RP++, PP >> 16);
          case 2:
            this.helperView.setUint8(RP++, PP >> 8);
          case 1:
            this.helperView.setUint8(RP++, PP);
            break;
          default:
            throw new Error("Bad unsigned int size " + JP)
        }
        this.writer.write(this.helper.subarray(0, RP))
      }
      writeUnsignedBigInt(PP) {
        let JP = 0;
        for (let RP = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nR(PP)) - 1; RP >= 0; RP--) this.helperView.setUint8(JP++, Number(PP >> BigInt(8 * RP) & 0xffn));
        this.writer.write(this.helper.subarray(0, JP))
      }
      writeSignedInt(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DR(PP);
        PP < 0 && (PP += 2 ** (8 * JP)), this.writeUnsignedInt(PP, JP)
      }
      writeVarInt(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (PP => {
            if (PP < 127) return 1;
            if (PP < 16383) return 2;
            if (PP < 2097151) return 3;
            if (PP < 268435455) return 4;
            if (PP < 2 ** 35 - 1) return 5;
            if (PP < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + PP)
          })(PP),
          RP = 0;
        switch (JP) {
          case 1:
            this.helperView.setUint8(RP++, 128 | PP);
            break;
          case 2:
            this.helperView.setUint8(RP++, 64 | PP >> 8), this.helperView.setUint8(RP++, PP);
            break;
          case 3:
            this.helperView.setUint8(RP++, 32 | PP >> 16), this.helperView.setUint8(RP++, PP >> 8), this.helperView.setUint8(RP++, PP);
            break;
          case 4:
            this.helperView.setUint8(RP++, 16 | PP >> 24), this.helperView.setUint8(RP++, PP >> 16), this.helperView.setUint8(RP++, PP >> 8), this.helperView.setUint8(RP++, PP);
            break;
          case 5:
            this.helperView.setUint8(RP++, 8 | PP / 2 ** 32 & 7), this.helperView.setUint8(RP++, PP >> 24), this.helperView.setUint8(RP++, PP >> 16), this.helperView.setUint8(RP++, PP >> 8), this.helperView.setUint8(RP++, PP);
            break;
          case 6:
            this.helperView.setUint8(RP++, 4 | PP / 2 ** 40 & 3), this.helperView.setUint8(RP++, PP / 2 ** 32 | 0), this.helperView.setUint8(RP++, PP >> 24), this.helperView.setUint8(RP++, PP >> 16), this.helperView.setUint8(RP++, PP >> 8), this.helperView.setUint8(RP++, PP);
            break;
          default:
            throw new Error("Bad EBML varint size " + JP)
        }
        this.writer.write(this.helper.subarray(0, RP))
      }
      writeAsciiString(PP) {
        this.writer.write(new Uint8Array(PP.split("").map((PP => PP.charCodeAt(0)))))
      }
      writeEBML(PP) {
        if (null !== PP)
          if (PP instanceof Uint8Array) this.writer.write(PP);
          else if (Array.isArray(PP))
          for (const JP of PP) this.writeEBML(JP);
        else if (this.offsets.set(PP, this.writer.getPos()), this.writeUnsignedInt(PP.id), Array.isArray(PP.data)) {
          const JP = this.writer.getPos(),
            RP = -1 === PP.size ? 1 : PP.size ?? 4; - 1 === PP.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + RP);
          const AP = this.writer.getPos();
          if (this.dataOffsets.set(PP, AP), this.writeEBML(PP.data), -1 !== PP.size) {
            const PP = this.writer.getPos() - AP,
              fP = this.writer.getPos();
            this.writer.seek(JP), this.writeVarInt(PP, RP), this.writer.seek(fP)
          }
        } else if ("number" === typeof PP.data) {
          const JP = PP.size ?? ZR(PP.data);
          this.writeVarInt(JP), this.writeUnsignedInt(PP.data, JP)
        } else if ("bigint" === typeof PP.data) {
          const JP = PP.size ?? nR(PP.data);
          this.writeVarInt(JP), this.writeUnsignedBigInt(PP.data, JP)
        } else if ("string" === typeof PP.data) this.writeVarInt(PP.data.length), this.writeAsciiString(PP.data);
        else if (PP.data instanceof Uint8Array) this.writeVarInt(PP.data.byteLength, PP.size), this.writer.write(PP.data);
        else if (PP.data instanceof zR) this.writeVarInt(4), this.writeFloat32(PP.data.value);
        else if (PP.data instanceof pR) this.writeVarInt(8), this.writeFloat64(PP.data.value);
        else if (PP.data instanceof xR) {
          const JP = PP.size ?? DR(PP.data.value);
          this.writeVarInt(JP), this.writeSignedInt(PP.data.value, JP)
        } else if (PP.data instanceof LR) {
          const JP = GP.hd.encode(PP.data.value);
          this.writeVarInt(JP.length), this.writer.write(JP)
        } else(0, GP.E)(PP.data)
      }
    }
    const hR = {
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
    const aR = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class YR extends yP {
      constructor(PP, JP) {
        super(PP), this.trackDatas = [], this.allTracksKnown = (0, GP.Ic)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = JP
      }
      async start() {
        const PP = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new TR(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const JP of this.output.tracks) JP.isVideoTrack() && JP.metadata.decoderConfig ? this.getVideoTrackData(JP, JP.metadata.primingPacket ?? null, {
          decoderConfig: JP.metadata.decoderConfig
        }) : JP.isAudioTrack() && JP.metadata.decoderConfig && this.getAudioTrackData(JP, JP.metadata.primingPacket ?? null, {
          decoderConfig: JP.metadata.decoderConfig
        });
        PP()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const PP = {
          id: HR.EBML,
          data: [{
            id: HR.EBMLVersion,
            data: 1
          }, {
            id: HR.EBMLReadVersion,
            data: 1
          }, {
            id: HR.EBMLMaxIDLength,
            data: 4
          }, {
            id: HR.EBMLMaxSizeLength,
            data: 8
          }, {
            id: HR.DocType,
            data: this.format instanceof qR ? "webm" : "matroska"
          }, {
            id: HR.DocTypeVersion,
            data: 4
          }, {
            id: HR.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(PP), this.format._options.onEbmlHeader) {
          const {
            data: PP,
            start: JP
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(PP, JP)
        }
      }
      maybeCreateSeekHead(PP) {
        if (this.format._options.appendOnly) return;
        const JP = new Uint8Array([28, 83, 187, 107]),
          RP = new Uint8Array([21, 73, 169, 102]),
          AP = new Uint8Array([22, 84, 174, 107]),
          fP = new Uint8Array([25, 65, 164, 105]),
          sP = new Uint8Array([18, 84, 195, 103]),
          SP = {
            id: HR.SeekHead,
            data: [{
              id: HR.Seek,
              data: [{
                id: HR.SeekID,
                data: RP
              }, {
                id: HR.SeekPosition,
                size: 5,
                data: PP ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: HR.Seek,
              data: [{
                id: HR.SeekID,
                data: AP
              }, {
                id: HR.SeekPosition,
                size: 5,
                data: PP ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: HR.Seek,
              data: [{
                id: HR.SeekID,
                data: fP
              }, {
                id: HR.SeekPosition,
                size: 5,
                data: PP ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: HR.Seek,
              data: [{
                id: HR.SeekID,
                data: sP
              }, {
                id: HR.SeekPosition,
                size: 5,
                data: PP ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: HR.Seek,
              data: [{
                id: HR.SeekID,
                data: JP
              }, {
                id: HR.SeekPosition,
                size: 5,
                data: PP ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = SP
      }
      createSegmentInfo() {
        const PP = {
          id: HR.Duration,
          data: new pR(0)
        };
        this.segmentDuration = PP;
        const JP = {
          id: HR.Info,
          data: [{
            id: HR.TimestampScale,
            data: 1e6
          }, {
            id: HR.MuxingApp,
            data: LP.b
          }, {
            id: HR.WritingApp,
            data: LP.b
          }, this.format._options.appendOnly ? null : PP]
        };
        this.segmentInfo = JP
      }
      createTracks() {
        const PP = {
          id: HR.Tracks,
          data: []
        };
        this.tracksElement = PP;
        for (const JP of this.trackDatas) {
          let RP = hR[JP.track.source._codec];
          (0, GP.I)(RP), "audio" === JP.type && "dts" === JP.track.source._codec && ("dtse" === JP.info.decoderConfig.codec ? RP = "A_DTS/EXPRESS" : "dtsl" === JP.info.decoderConfig.codec && (RP = "A_DTS/LOSSLESS"));
          let AP = 0;
          if ("audio" === JP.type && "opus" === JP.track.source._codec) {
            AP = 8e7;
            const PP = JP.info.decoderConfig.description;
            if (PP) {
              const JP = (0, GP.pd)(PP),
                RP = (0, zP.gb)(JP);
              AP = Math.round(RP.preSkip / fP.h * 1e9)
            }
          }
          PP.data.push({
            id: HR.TrackEntry,
            data: [{
              id: HR.TrackNumber,
              data: JP.track.id
            }, {
              id: HR.TrackUID,
              data: JP.track.id
            }, {
              id: HR.TrackType,
              data: aR[JP.type]
            }, !1 === JP.track.metadata.disposition?.default ? {
              id: HR.FlagDefault,
              data: 0
            } : null, JP.track.metadata.disposition?.forced ? {
              id: HR.FlagForced,
              data: 1
            } : null, JP.track.metadata.disposition?.hearingImpaired ? {
              id: HR.FlagHearingImpaired,
              data: 1
            } : null, JP.track.metadata.disposition?.visuallyImpaired ? {
              id: HR.FlagVisualImpaired,
              data: 1
            } : null, JP.track.metadata.disposition?.original ? {
              id: HR.FlagOriginal,
              data: 1
            } : null, JP.track.metadata.disposition?.commentary ? {
              id: HR.FlagCommentary,
              data: 1
            } : null, {
              id: HR.FlagLacing,
              data: 0
            }, {
              id: HR.Language,
              data: JP.track.metadata.languageCode ?? GP.x
            }, {
              id: HR.CodecID,
              data: RP
            }, JP.codecPrivate ? {
              id: HR.CodecPrivate,
              data: (0, GP.pd)(JP.codecPrivate)
            } : null, AP > 0 ? {
              id: HR.SeekPreRoll,
              data: AP
            } : null, void 0 !== JP.track.metadata.name ? {
              id: HR.Name,
              data: new LR(JP.track.metadata.name)
            } : null, "video" === JP.type ? this.videoSpecificTrackInfo(JP) : null, "audio" === JP.type ? this.audioSpecificTrackInfo(JP) : null, "subtitle" === JP.type ? this.subtitleSpecificTrackInfo(JP) : null]
          })
        }
      }
      videoSpecificTrackInfo(PP) {
        const {
          frameRate: JP,
          transformationMatrix: RP
        } = PP.track.metadata, AP = [JP ? {
          id: HR.DefaultDuration,
          data: 1e9 / JP
        } : null];
        let fP, sP, SP;
        if (RP) {
          fP = (0, GP.mb)(RP);
          const PP = (0, GP.wc)((0, GP.Pc)(-fP), RP);
          sP = Math.sign(PP[0]), SP = Math.sign(PP[4]), -1 === SP && (SP = 1, sP = -sP, fP = (0, GP.yc)(fP + 180))
        } else fP = PP.track.metadata.rotation ?? 0, sP = PP.track.metadata.flip ? -1 : 1, SP = 1;
        const lP = fP ? (0, GP.yc)(-1 === sP ? fP : -fP) : 0,
          wP = Math.round(Math.acos(sP) * GP.p),
          IP = Math.round(Math.acos(SP) * GP.p),
          gP = !!PP.info.aspectRatio && PP.info.aspectRatio.num * PP.info.height !== PP.info.aspectRatio.den * PP.info.width,
          jP = PP.info.decoderConfig.colorSpace,
          vP = {
            id: HR.Video,
            data: [{
              id: HR.PixelWidth,
              data: PP.info.width
            }, {
              id: HR.PixelHeight,
              data: PP.info.height
            }, gP ? {
              id: HR.DisplayWidth,
              data: PP.info.aspectRatio.num
            } : null, gP ? {
              id: HR.DisplayHeight,
              data: PP.info.aspectRatio.den
            } : null, gP ? {
              id: HR.DisplayUnit,
              data: 3
            } : null, PP.info.alphaMode ? {
              id: HR.AlphaMode,
              data: 1
            } : null, (0, GP.cb)(jP) ? null : {
              id: HR.Colour,
              data: [{
                id: HR.MatrixCoefficients,
                data: null != jP?.matrix ? GP.l[jP.matrix] : 2
              }, {
                id: HR.TransferCharacteristics,
                data: null != jP?.transfer ? GP.r[jP.transfer] : 2
              }, {
                id: HR.Primaries,
                data: null != jP?.primaries ? GP.e[jP.primaries] : 2
              }, {
                id: HR.Range,
                data: null != jP?.fullRange ? jP.fullRange ? 2 : 1 : 0
              }]
            }, lP || wP || IP ? {
              id: HR.Projection,
              data: [{
                id: HR.ProjectionType,
                data: 0
              }, wP ? {
                id: HR.ProjectionPoseYaw,
                data: new zR(wP)
              } : null, IP ? {
                id: HR.ProjectionPosePitch,
                data: new zR(IP)
              } : null, lP ? {
                id: HR.ProjectionPoseRoll,
                data: new zR((lP + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return AP.push(vP), AP
      }
      audioSpecificTrackInfo(PP) {
        const JP = fP.l.includes(PP.track.source._codec) ? (0, fP.L)(PP.track.source._codec) : null;
        return [{
          id: HR.Audio,
          data: [{
            id: HR.SamplingFrequency,
            data: new zR(PP.info.sampleRate)
          }, {
            id: HR.Channels,
            data: PP.info.numberOfChannels
          }, JP ? {
            id: HR.BitDepth,
            data: 8 * JP.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(PP) {
        return []
      }
      maybeCreateTags() {
        const PP = [],
          JP = (JP, RP) => {
            PP.push({
              id: HR.SimpleTag,
              data: [{
                id: HR.TagName,
                data: new LR(JP)
              }, "string" === typeof RP ? {
                id: HR.TagString,
                data: new LR(RP)
              } : {
                id: HR.TagBinary,
                data: RP
              }]
            })
          },
          RP = this.output._metadataTags,
          AP = new Set;
        for (const {
            key: fP,
            value: sP
          }
          of(0, GP.jc)(RP)) switch (fP) {
          case "title":
            JP("TITLE", sP), AP.add("TITLE");
            break;
          case "description":
            JP("DESCRIPTION", sP), AP.add("DESCRIPTION");
            break;
          case "artist":
            JP("ARTIST", sP), AP.add("ARTIST");
            break;
          case "album":
            JP("ALBUM", sP), AP.add("ALBUM");
            break;
          case "albumArtist":
            JP("ALBUM_ARTIST", sP), AP.add("ALBUM_ARTIST");
            break;
          case "genre":
            JP("GENRE", sP), AP.add("GENRE");
            break;
          case "beatsPerMinute":
            JP("BPM", sP.toString()), AP.add("BPM");
            break;
          case "comment":
            JP("COMMENT", sP), AP.add("COMMENT");
            break;
          case "lyrics":
            JP("LYRICS", sP), AP.add("LYRICS");
            break;
          case "date":
            JP("DATE", sP.toISOString().slice(0, 10)), AP.add("DATE");
            break;
          case "trackNumber":
            JP("PART_NUMBER", void 0 !== RP.tracksTotal ? `${sP}/${RP.tracksTotal}` : sP.toString()), AP.add("PART_NUMBER");
            break;
          case "discNumber":
            JP("DISC", void 0 !== RP.discsTotal ? `${sP}/${RP.discsTotal}` : sP.toString()), AP.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, GP.E)(fP)
        }
        if (RP.raw)
          for (const fP in RP.raw) {
            const PP = RP.raw[fP];
            null == PP || AP.has(fP) || ("string" === typeof PP || PP instanceof Uint8Array) && JP(fP, PP)
          }
        0 !== PP.length && (this.tagsElement = {
          id: HR.Tags,
          data: [{
            id: HR.Tag,
            data: [{
              id: HR.Targets,
              data: [{
                id: HR.TargetTypeValue,
                data: 50
              }, {
                id: HR.TargetType,
                data: "MOVIE"
              }]
            }, ...PP]
          }]
        })
      }
      maybeCreateAttachments() {
        const PP = this.output._metadataTags,
          JP = [],
          RP = new Set,
          AP = PP.images ?? [];
        for (const fP of AP) {
          let PP, AP = fP.name;
          if (void 0 === AP) {
            AP = ("coverFront" === fP.kind ? "cover" : "coverBack" === fP.kind ? "back" : "image") + ((0, GP.xb)(fP.mimeType) ?? "")
          }
          for (;;) {
            PP = 0n;
            for (let JP = 0; JP < 8; JP++) PP <<= 8n, PP |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== PP && !RP.has(PP)) break
          }
          RP.add(PP), JP.push({
            id: HR.AttachedFile,
            data: [void 0 !== fP.description ? {
              id: HR.FileDescription,
              data: new LR(fP.description)
            } : null, {
              id: HR.FileName,
              data: new LR(AP)
            }, {
              id: HR.FileMediaType,
              data: fP.mimeType
            }, {
              id: HR.FileData,
              data: fP.data
            }, {
              id: HR.FileUID,
              data: PP
            }]
          })
        }
        for (const [fP, sP] of Object.entries(PP.raw ?? {})) {
          if (!(sP instanceof vP.d)) continue;
          /^\d+$/.test(fP) && (AP.find((PP => PP.mimeType === sP.mimeType && (0, GP.rd)(PP.data, sP.data))) || JP.push({
            id: HR.AttachedFile,
            data: [void 0 !== sP.description ? {
              id: HR.FileDescription,
              data: new LR(sP.description)
            } : null, {
              id: HR.FileName,
              data: new LR(sP.name ?? "")
            }, {
              id: HR.FileMediaType,
              data: sP.mimeType ?? ""
            }, {
              id: HR.FileData,
              data: sP.data
            }, {
              id: HR.FileUID,
              data: BigInt(fP)
            }]
          }))
        }
        0 !== JP.length && (this.attachmentsElement = {
          id: HR.Attachments,
          data: JP
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const PP = {
          id: HR.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = PP, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(PP), this.format._options.onSegmentHeader) {
          const {
            data: PP,
            start: JP
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(PP, JP)
        }
      }
      createCues() {
        this.cues = {
          id: HR.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, GP.I)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const PP of this.output.tracks)
          if (!PP.source._closed && !this.trackDatas.some((JP => JP.track === PP))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const PP = this.trackDatas.map((PP => {
          if ("video" === PP.type) return PP.info.decoderConfig.codec;
          if ("audio" === PP.type) return PP.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [PP.track.source._codec]
        }));
        return (PP => {
          let JP = (PP.hasVideo ? "video/" : PP.hasAudio ? "audio/" : "application/") + (PP.isWebM ? "webm" : "x-matroska");
          PP.codecStrings.length > 0 && (JP += `; codecs="${[...new Set(PP.codecStrings.filter(Boolean))].join(", ")}"`);
          return JP
        })({
          isWebM: this.format instanceof qR,
          hasVideo: this.trackDatas.some((PP => "video" === PP.type)),
          hasAudio: this.trackDatas.some((PP => "audio" === PP.type)),
          codecStrings: PP
        })
      }
      getVideoTrackData(PP, JP, RP) {
        const AP = this.trackDatas.find((JP => JP.track === PP));
        if (AP) return AP;
        (0, fP.R)(RP, PP.source._codec), (0, GP.I)(RP), (0, GP.I)(RP.decoderConfig), (0, GP.I)(void 0 !== RP.decoderConfig.codedWidth), (0, GP.I)(void 0 !== RP.decoderConfig.codedHeight);
        const sP = RP.decoderConfig.displayAspectWidth,
          SP = RP.decoderConfig.displayAspectHeight,
          lP = void 0 === sP || void 0 === SP ? null : (0, GP.ed)({
            num: sP,
            den: SP
          }),
          wP = {
            track: PP,
            type: "video",
            info: {
              width: RP.decoderConfig.codedWidth,
              height: RP.decoderConfig.codedHeight,
              aspectRatio: lP,
              decoderConfig: RP.decoderConfig,
              alphaMode: PP.metadata.canBeTransparent || (JP ? !!JP.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: RP.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === PP.source._codec ? wP.codecPrivate = new Uint8Array((0, fP.z)(wP.info.decoderConfig.codec)) : "av1" === PP.source._codec ? wP.codecPrivate = new Uint8Array((0, fP.x)(wP.info.decoderConfig.codec)) : "prores" === PP.source._codec && (wP.codecPrivate = GP.hd.encode(RP.decoderConfig.codec)), this.trackDatas.push(wP), this.trackDatas.sort(((PP, JP) => PP.track.id - JP.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), wP
      }
      getAudioTrackData(PP, JP, RP) {
        const sP = this.trackDatas.find((JP => JP.track === PP));
        if (sP) return sP;
        (0, fP.M)(RP, PP.source._codec), (0, GP.I)(RP), (0, GP.I)(RP.decoderConfig);
        const SP = {
          ...RP.decoderConfig
        };
        let wP = !1;
        if ("aac" === PP.source._codec && !SP.description) {
          if (!JP) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const PP = wR(lP.tempFromBytes(JP.data));
          if (!PP) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const RP = AP.i[PP.samplingFrequencyIndex],
            fP = AP.e[PP.channelConfiguration];
          if (void 0 === RP || void 0 === fP) throw new Error("Invalid ADTS frame header.");
          SP.description = (0, AP.j)({
            objectType: PP.objectType,
            outputSampleRate: RP,
            outputNumberOfChannels: fP
          }), wP = !0
        }
        const IP = {
          track: PP,
          type: "audio",
          info: {
            numberOfChannels: RP.decoderConfig.numberOfChannels,
            sampleRate: RP.decoderConfig.sampleRate,
            decoderConfig: SP,
            requiresAdtsStripping: wP
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: SP.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(IP), this.trackDatas.sort(((PP, JP) => PP.track.id - JP.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), IP
      }
      getSubtitleTrackData(PP, JP) {
        const RP = this.trackDatas.find((JP => JP.track === PP));
        if (RP) return RP;
        (0, fP.N)(JP), (0, GP.I)(JP), (0, GP.I)(JP.config);
        const AP = {
          track: PP,
          type: "subtitle",
          info: {
            config: JP.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: GP.hd.encode(JP.config.description),
          closed: !1
        };
        return this.trackDatas.push(AP), this.trackDatas.sort(((PP, JP) => PP.track.id - JP.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), AP
      }
      async addEncodedVideoPacket(PP, JP, RP) {
        const AP = await this.mutex.acquire();
        try {
          const AP = this.getVideoTrackData(PP, JP, RP);
          AP.info.alphaMode ??= !!JP.sideData.alpha;
          let fP = JP.data;
          if ("prores" === PP.source._codec) {
            if (fP.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            fP = fP.subarray(8)
          }
          const sP = "key" === JP.type;
          this.validateTimestamp(AP.track, JP.timestamp, sP);
          let SP = JP.timestamp,
            lP = JP.duration;
          void 0 !== PP.metadata.frameRate && (SP = (0, GP.Tc)(SP, PP.metadata.frameRate), lP = (0, GP.Tc)(lP, PP.metadata.frameRate));
          const wP = AP.info.alphaMode ? JP.sideData.alpha ?? null : null,
            IP = this.createInternalChunk(fP, SP, lP, JP.type, wP);
          "vp9" === PP.source._codec && this.fixVP9ColorSpace(AP, IP), AP.chunkQueue.push(IP), await this.interleaveChunks()
        } finally {
          AP()
        }
      }
      async addEncodedAudioPacket(PP, JP, RP) {
        const AP = await this.mutex.acquire();
        try {
          const AP = this.getAudioTrackData(PP, JP, RP);
          let fP = JP.data;
          if (AP.info.requiresAdtsStripping) {
            const PP = wR(lP.tempFromBytes(fP));
            if (!PP) throw new Error("Expected ADTS frame, didn't get one.");
            const JP = null === PP.crcCheck ? 7 : 9;
            fP = fP.subarray(JP)
          }
          const sP = "key" === JP.type;
          this.validateTimestamp(AP.track, JP.timestamp, sP);
          const SP = this.createInternalChunk(fP, JP.timestamp, JP.duration, JP.type);
          AP.chunkQueue.push(SP), await this.interleaveChunks()
        } finally {
          AP()
        }
      }
      async addSubtitleCue(PP, JP, RP) {
        const AP = await this.mutex.acquire();
        try {
          const AP = this.getSubtitleTrackData(PP, RP);
          this.validateTimestamp(AP.track, JP.timestamp, !0);
          let fP = JP.text;
          const sP = Math.round(1e3 * JP.timestamp);
          xP.i.lastIndex = 0, fP = fP.replace(xP.i, (PP => {
            const JP = (0, xP.k)(PP.slice(1, -1)) - sP;
            return `<${(0,xP.h)(JP)}>`
          }));
          const SP = GP.hd.encode(fP),
            lP = `${JP.settings??""}\n${JP.identifier??""}\n${JP.notes??""}`,
            wP = this.createInternalChunk(SP, JP.timestamp, JP.duration, "key", lP.trim() ? GP.hd.encode(lP) : null);
          AP.chunkQueue.push(wP), await this.interleaveChunks()
        } finally {
          AP()
        }
      }
      async interleaveChunks() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (PP || this.allTracksAreKnown()) {
          PP: for (;;) {
            let JP = null,
              RP = 1 / 0;
            for (const fP of this.trackDatas) {
              if (!PP && 0 === fP.chunkQueue.length && !fP.closed) break PP;
              fP.chunkQueue.length > 0 && fP.chunkQueue[0].timestamp < RP && (JP = fP, RP = fP.chunkQueue[0].timestamp)
            }
            if (!JP) break;
            const AP = JP.chunkQueue.shift();
            this.writeBlock(JP, AP)
          }
          PP || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(PP, JP) {
        if ("key" !== JP.type) return;
        if (!PP.info.decoderConfig.colorSpace || !PP.info.decoderConfig.colorSpace.matrix) return;
        const RP = new pP.d(JP.data);
        RP.skipBits(2);
        const AP = RP.readBits(1),
          fP = (RP.readBits(1) << 1) + AP;
        3 === fP && RP.skipBits(1);
        if (RP.readBits(1)) return;
        if (0 !== RP.readBits(1)) return;
        RP.skipBits(2);
        if (4817730 !== RP.readBits(24)) return;
        fP >= 2 && RP.skipBits(1);
        const sP = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [PP.info.decoderConfig.colorSpace.matrix];
        (0, GP.yd)(JP.data, RP.pos, RP.pos + 3, sP)
      }
      createInternalChunk(PP, JP, RP, AP) {
        return {
          data: PP,
          type: AP,
          timestamp: JP,
          duration: RP,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(PP, JP) {
        this.segment || this.createSegment();
        const RP = Math.round(1e3 * JP.timestamp),
          AP = this.trackDatas.every((RP => {
            if (PP === RP) return "key" === JP.type;
            const AP = RP.chunkQueue[0];
            return AP ? "key" === AP.type : RP.closed
          }));
        let fP = !1;
        if (this.currentCluster) {
          (0, GP.I)(null !== this.currentClusterStartMsTimestamp), (0, GP.I)(null !== this.currentClusterMaxMsTimestamp);
          const PP = RP - this.currentClusterStartMsTimestamp;
          fP = AP && RP > this.currentClusterMaxMsTimestamp && PP >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || PP > 32767
        } else fP = !0;
        fP && this.createNewCluster(RP);
        const sP = RP - this.currentClusterStartMsTimestamp;
        if (sP < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const PP = this.format instanceof qR ? "WebM" : "Matroska";
            SP.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${PP}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const lP = new Uint8Array(4),
          wP = new DataView(lP.buffer);
        wP.setUint8(0, 128 | PP.track.id), wP.setInt16(1, sP, !1);
        const IP = Math.round(1e3 * JP.duration);
        if (!!JP.additions || "subtitle" === PP.type) {
          const AP = {
            id: HR.BlockGroup,
            data: [{
              id: HR.Block,
              data: [lP, JP.data]
            }, "delta" === JP.type ? {
              id: HR.ReferenceBlock,
              data: new xR(PP.lastWrittenMsTimestamp - RP)
            } : null, JP.additions ? {
              id: HR.BlockAdditions,
              data: [{
                id: HR.BlockMore,
                data: [{
                  id: HR.BlockAddID,
                  data: 1
                }, {
                  id: HR.BlockAdditional,
                  data: JP.additions
                }]
              }]
            } : null, IP > 0 ? {
              id: HR.BlockDuration,
              data: IP
            } : null]
          };
          this.ebmlWriter.writeEBML(AP)
        } else {
          wP.setUint8(3, Number("key" === JP.type) << 7);
          const PP = {
            id: HR.SimpleBlock,
            data: [lP, JP.data]
          };
          this.ebmlWriter.writeEBML(PP)
        }
        this.startTimestamp = Math.min(this.startTimestamp, RP), this.endTimestamp = Math.max(this.endTimestamp, RP + IP), PP.lastWrittenMsTimestamp = RP, this.trackDatasInCurrentCluster.has(PP) || this.trackDatasInCurrentCluster.set(PP, {
          firstMsTimestamp: RP
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, RP)
      }
      createNewCluster(PP) {
        PP = Math.max(0, PP), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: HR.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: HR.Timestamp,
            data: PP
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = PP, this.currentClusterMaxMsTimestamp = PP, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, GP.I)(this.currentCluster), !this.format._options.appendOnly) {
          const PP = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            JP = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(PP, 5), this.writer.seek(JP)
        }
        if (this.format._options.onCluster) {
          (0, GP.I)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: PP,
            start: JP
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(PP, JP, this.currentClusterStartMsTimestamp / 1e3)
        }
        const PP = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          JP = new Map;
        for (const [AP, {
            firstMsTimestamp: fP
          }] of this.trackDatasInCurrentCluster) JP.has(fP) || JP.set(fP, []), JP.get(fP).push(AP);
        const RP = [...JP.entries()].sort(((PP, JP) => PP[0] - JP[0]));
        for (const [AP, fP] of RP)(0, GP.I)(this.cues), this.cues.data.push({
          id: HR.CuePoint,
          data: [{
            id: HR.CueTime,
            data: Math.max(0, AP)
          }, ...fP.map((JP => ({
            id: HR.CueTrackPositions,
            data: [{
              id: HR.CueTrack,
              data: JP.track.id
            }, {
              id: HR.CueClusterPosition,
              data: PP
            }]
          })))]
        })
      }
      async onTrackClose(PP) {
        const JP = await this.mutex.acquire(),
          RP = this.trackDatas.find((JP => JP.track === PP));
        RP && (RP.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), JP()
      }
      async finalize() {
        const PP = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const JP of this.trackDatas) JP.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, GP.I)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const PP = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(PP, 6);
          const JP = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new pR(JP), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, GP.I)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        PP()
      }
    }
    const iR = new Uint32Array(256);
    for (let eR = 0; eR < 256; eR++) {
      let PP = eR << 24;
      for (let JP = 0; JP < 8; JP++) PP = 2147483648 & PP ? PP << 1 ^ 79764919 : PP << 1;
      iR[eR] = PP >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const WR = new Uint32Array(256);
    for (let eR = 0; eR < 256; eR++) {
      let PP = eR << 24;
      for (let JP = 0; JP < 8; JP++) PP = 2147483648 & PP ? PP << 1 ^ 79764919 : PP << 1;
      WR[eR] = PP >>> 0 & 4294967295
    }
    const mR = PP => {
        let JP = 4294967295;
        for (let RP = 0; RP < PP.length; RP++) {
          const AP = PP[RP];
          JP = (JP << 8 ^ WR[JP >>> 24 ^ AP]) >>> 0
        }
        return JP
      },
      OR = new Uint8Array(16);
    {
      const PP = (0, GP.md)(OR);
      OR[0] = 0, PP.setUint16(1, 45069, !1), PP.setUint16(3, 1, !1), OR[5] = 193, OR[6] = 0, OR[7] = 0, PP.setUint16(8, 1, !1), PP.setUint16(10, 61440, !1), PP.setUint32(12, mR(OR.subarray(0, 12)), !1)
    }
    var rR;
    RP(44182);
    ! function(PP) {
      PP[PP.PCM = 1] = "PCM", PP[PP.IEEE_FLOAT = 3] = "IEEE_FLOAT", PP[PP.ALAW = 6] = "ALAW", PP[PP.MULAW = 7] = "MULAW", PP[PP.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(rR || (rR = {}));
    RP(44189), RP(44195), RP(44096);
    class XR {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((PP => fP.o.includes(PP)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((PP => fP.c.includes(PP)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((PP => fP.m.includes(PP)))
      }
      _codecUnsupportedHint(PP) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class oR extends XR {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!PP || "object" !== typeof PP) throw new TypeError("options must be an object.");
        if (void 0 !== PP.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(PP.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== PP.minimumFragmentDuration && (!(0, GP.Sb)(PP.minimumFragmentDuration) || PP.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== PP.onFtyp && "function" !== typeof PP.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== PP.onMoov && "function" !== typeof PP.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== PP.onMdat && "function" !== typeof PP.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== PP.onMoof && "function" !== typeof PP.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== PP.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(PP.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = PP
      }
      getSupportedTrackCounts() {
        const PP = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: PP
          },
          audio: {
            min: 0,
            max: PP
          },
          subtitle: {
            min: 0,
            max: PP
          },
          total: {
            min: 0,
            max: PP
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
      _createMuxer(PP) {
        return new yR(PP, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class NR extends oR {
      constructor(PP) {
        super(PP)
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
        return [...fP.o, ...fP.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...fP.m]
      }
      _codecUnsupportedHint(PP) {
        return (new FR).getSupportedCodecs().includes(PP) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class cR extends oR {
      constructor(PP) {
        super(PP)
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
        return [...fP.o, ...fP.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...fP.m]
      }
    }
    class FR extends oR {
      constructor(PP) {
        super(PP)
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
        return [...fP.o, ...fP.c]
      }
      _codecUnsupportedHint(PP) {
        return (new NR).getSupportedCodecs().includes(PP) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class kR extends XR {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!PP || "object" !== typeof PP) throw new TypeError("options must be an object.");
        if (void 0 !== PP.appendOnly && "boolean" !== typeof PP.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== PP.minimumClusterDuration && (!(0, GP.Sb)(PP.minimumClusterDuration) || PP.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== PP.onEbmlHeader && "function" !== typeof PP.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== PP.onSegmentHeader && "function" !== typeof PP.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== PP.onCluster && "function" !== typeof PP.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = PP
      }
      _createMuxer(PP) {
        return new YR(PP, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const PP = 127;
        return {
          video: {
            min: 0,
            max: PP
          },
          audio: {
            min: 0,
            max: PP
          },
          subtitle: {
            min: 0,
            max: PP
          },
          total: {
            min: 0,
            max: PP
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
        return [...fP.o, ...fP.f, ...fP.l.filter((PP => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(PP))), ...fP.m]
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
    class qR extends kR {
      constructor(PP) {
        super(PP)
      }
      getSupportedCodecs() {
        return [...fP.o.filter((PP => ["vp8", "vp9", "av1"].includes(PP))), ...fP.c.filter((PP => ["opus", "vorbis"].includes(PP))), ...fP.m]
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
      _codecUnsupportedHint(PP) {
        return (new kR).getSupportedCodecs().includes(PP) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  44096: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => HP
    });
    var AP = RP(44102),
      fP = RP(44110),
      sP = RP(44118),
      SP = RP(44195),
      GP = RP(44171),
      lP = RP(44163),
      wP = RP(44153),
      IP = RP(44182),
      gP = RP(44142);
    const jP = ["video", "audio", "subtitle"];
    class vP {
      constructor(PP, JP, RP, AP, fP) {
        this.id = PP, this.output = JP, this.type = RP, this.source = AP, this.metadata = fP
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
      canBePairedWith(PP) {
        if (!(PP instanceof vP)) throw new TypeError("other must be an OutputTrack.");
        if (this === PP) return !1;
        const JP = (0, AP.jd)(this.metadata.group),
          RP = (0, AP.jd)(PP.metadata.group);
        for (const AP of JP) {
          if (this.type !== PP.type && RP.some((PP => AP === PP))) return !0;
          if (RP.some((PP => AP._pairedGroups.has(PP)))) return !0
        }
        return !1
      }
    }
    class yP extends vP {
      constructor(PP, JP, RP, AP) {
        super(PP, JP, "video", RP, AP)
      }
    }
    class zP extends vP {
      constructor(PP, JP, RP, AP) {
        super(PP, JP, "audio", RP, AP)
      }
    }
    class pP extends vP {
      constructor(PP, JP, RP, AP) {
        super(PP, JP, "subtitle", RP, AP)
      }
    }
    class xP {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(PP) {
        if (!(PP instanceof xP)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === PP) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(PP), PP._pairedGroups.add(this)
      }
    }
    const LP = PP => {
      if (!PP || "object" !== typeof PP) throw new TypeError("metadata must be an object.");
      if (void 0 !== PP.languageCode && !(0, AP.Mb)(PP.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== PP.name && "string" !== typeof PP.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== PP.disposition && (0, fP.k)(PP.disposition), void 0 !== PP.maximumPacketCount && (!Number.isInteger(PP.maximumPacketCount) || PP.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== PP.bitrate && (!Number.isFinite(PP.bitrate) || PP.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== PP.averageBitrate && (!Number.isFinite(PP.averageBitrate) || PP.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== PP.group && !(PP.group instanceof xP) && (!Array.isArray(PP.group) || PP.group.some((PP => !(PP instanceof xP))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class HP extends AP.i {
      get target() {
        const PP = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(PP);
        const JP = this._getRootTarget();
        if ((0, AP._b)(JP)) throw new TypeError(PP);
        return JP
      }
      constructor(PP) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new xP, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new AP.d, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !PP || "object" !== typeof PP) throw new TypeError("options must be an object.");
        if (!(PP.format instanceof sP.h)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(PP.target instanceof GP.j || PP.target instanceof GP.i)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (PP.target instanceof GP.j && this._rememberTarget(PP.target), void 0 !== PP.initTarget && !(PP.initTarget instanceof GP.j) && "function" !== typeof PP.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== PP.onFinalize && "function" !== typeof PP.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = PP.format, this.Fg = PP.target, this._onFinalize = PP.onFinalize ?? null, this._initTarget = PP.initTarget ?? null, this._initTarget instanceof GP.j && this._rememberTarget(this._initTarget), this._muxer = PP.format._createMuxer(this)
      }
      _getTargetValidated(PP) {
        (0, AP.I)(this.Fg instanceof GP.i);
        const JP = this.Fg.getTarget(PP),
          RP = PP => {
            if (!(PP instanceof GP.j)) throw new TypeError("getTarget must return a Target.");
            return PP
          };
        return (0, AP._b)(JP) ? JP.then(RP) : RP(JP)
      }
      async _getTarget(PP) {
        (0, AP.I)(this.Fg instanceof GP.i);
        const JP = await this._getTargetValidated(PP);
        return this._emit("target", {
          target: JP,
          request: PP,
          isRoot: PP.isRoot
        }), "canceled" === this.state ? await JP._close() : this._rememberTarget(JP), JP
      }
      _rememberTarget(PP) {
        this._unfinalizedTargets.add(PP), PP.on("finalized", (() => this._unfinalizedTargets.delete(PP)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, AP.I)(null !== this._initTarget), this._initTarget instanceof GP.j) return this._initTarget;
        const PP = await this._initTarget();
        return "canceled" === this.state ? await PP._close() : this._rememberTarget(PP), PP
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Fg instanceof GP.j) return this._emit("target", {
          target: this.Fg,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Fg, this.Fg;
        const PP = {
            path: this.Fg.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          JP = this._getTargetValidated(PP),
          RP = JP => ("canceled" === this.state ? JP._close() : this._rememberTarget(JP), this._emit("target", {
            target: JP,
            request: PP,
            isRoot: !0
          }), this._rootTarget = JP, JP);
        return (0, AP._b)(JP) ? this._rootTargetPromise = JP.then(RP) : RP(JP)
      }
      _getRootWriter(PP) {
        return this._rootWriterPromise ??= (async () => {
          const JP = await this._getRootTarget(),
            RP = new lP.d(JP, "boolean" === typeof PP ? PP : PP(JP));
          return RP.start(), RP
        })()
      }
      addVideoTrack(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(PP instanceof SP.l)) throw new TypeError("source must be a VideoSource.");
        if (LP(JP), void 0 !== JP.rotation && ![0, 90, 180, 270].includes(JP.rotation)) throw new TypeError(`Invalid video rotation: ${JP.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== JP.flip && "boolean" !== typeof JP.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== JP.transformationMatrix && (!Array.isArray(JP.transformationMatrix) || 9 !== JP.transformationMatrix.length || !JP.transformationMatrix.every((PP => Number.isFinite(PP))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== JP.frameRate && (!Number.isFinite(JP.frameRate) || JP.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${JP.frameRate}. Must be a positive number.`);
        if (void 0 !== JP.hasOnlyKeyPackets && "boolean" !== typeof JP.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== JP.canBeTransparent && "boolean" !== typeof JP.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== JP.decoderConfig && (0, gP.R)({
            decoderConfig: JP.decoderConfig
          }, PP._codec), void 0 !== JP.primingPacket) {
          if (!(JP.primingPacket instanceof IP.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === JP.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const RP = {
          ...JP
        };
        return RP.group ??= this.defaultTrackGroup, this._addTrack(new yP(this.tracks.length + 1, this, PP, RP))
      }
      addAudioTrack(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(PP instanceof SP.b)) throw new TypeError("source must be an AudioSource.");
        if (LP(JP), void 0 !== JP.decoderConfig && (0, gP.M)({
            decoderConfig: JP.decoderConfig
          }, PP._codec), void 0 !== JP.primingPacket) {
          if (!(JP.primingPacket instanceof IP.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === JP.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const RP = {
          ...JP
        };
        return RP.group ??= this.defaultTrackGroup, this._addTrack(new zP(this.tracks.length + 1, this, PP, RP))
      }
      addSubtitleTrack(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(PP instanceof SP.h)) throw new TypeError("source must be a SubtitleSource.");
        LP(JP);
        const RP = {
          ...JP
        };
        return RP.group ??= this.defaultTrackGroup, this._addTrack(new pP(this.tracks.length + 1, this, PP, RP))
      }
      setMetadataTags(PP) {
        if ((0, fP.j)(PP), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = PP
      }
      _addTrack(PP) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (PP.source._connectedTrack) throw new Error("Source is already used for a track.");
        const JP = this.format.getSupportedTrackCounts(),
          RP = this.tracks.reduce(((JP, RP) => JP + (RP.type === PP.type ? 1 : 0)), 0),
          AP = JP[PP.type].max;
        if (RP === AP) throw new Error(0 === AP ? `${this.format._name} does not support ${PP.type} tracks.` : `${this.format._name} does not support more than ${AP} ${PP.type} track` + (1 === AP ? "" : "s") + ".");
        const fP = JP.total.max;
        if (this.tracks.length === fP) throw new Error(`${this.format._name} does not support more than ${fP} tracks` + (1 === fP ? "" : "s") + " in total.");
        if (PP.isVideoTrack()) {
          const JP = this.format.getSupportedVideoCodecs();
          if (0 === JP.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(PP.source._codec));
          if (!JP.includes(PP.source._codec)) throw new Error(`Codec '${PP.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${JP.map((PP=>`'${PP}'`)).join(", ")}.` + this.format._codecUnsupportedHint(PP.source._codec))
        } else if (PP.isAudioTrack()) {
          const JP = this.format.getSupportedAudioCodecs();
          if (0 === JP.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(PP.source._codec));
          if (!JP.includes(PP.source._codec)) throw new Error(`Codec '${PP.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${JP.map((PP=>`'${PP}'`)).join(", ")}.` + this.format._codecUnsupportedHint(PP.source._codec))
        } else if (PP.isSubtitleTrack()) {
          const JP = this.format.getSupportedSubtitleCodecs();
          if (0 === JP.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(PP.source._codec));
          if (!JP.includes(PP.source._codec)) throw new Error(`Codec '${PP.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${JP.map((PP=>`'${PP}'`)).join(", ")}.` + this.format._codecUnsupportedHint(PP.source._codec))
        }
        return this.tracks.push(PP), PP.source._connectedTrack = PP, PP
      }
      hasEnoughTracks() {
        const PP = this.format.getSupportedTrackCounts();
        for (const RP of jP) {
          if (this.tracks.reduce(((PP, JP) => PP + (JP.type === RP ? 1 : 0)), 0) < PP[RP].min) return !1
        }
        const JP = PP.total.min;
        return !(this.tracks.length < JP)
      }
      async start() {
        const PP = this.format.getSupportedTrackCounts();
        for (const RP of jP) {
          const JP = this.tracks.reduce(((PP, JP) => PP + (JP.type === RP ? 1 : 0)), 0),
            AP = PP[RP].min;
          if (JP < AP) throw new Error(AP === PP[RP].max ? `${this.format._name} requires exactly ${AP} ${RP} track${1===AP?"":"s"}.` : `${this.format._name} requires at least ${AP} ${RP} track${1===AP?"":"s"}.`)
        }
        const JP = PP.total.min;
        if (this.tracks.length < JP) throw new Error(JP === PP.total.max ? `${this.format._name} requires exactly ${JP} track` + (1 === JP ? "" : "s") + "." : `${this.format._name} requires at least ${JP} track` + (1 === JP ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (wP.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const PP = this._mutex.acquire();
          try {
            await this._muxer.start();
            const PP = this.tracks.map((PP => PP.source._start()));
            await Promise.all(PP)
          } finally {
            (await PP)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const PP = await this._mutex.acquire();
          try {
            const PP = this.tracks.map((PP => PP.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(PP), await Promise.all([...this._unfinalizedTargets].map((PP => PP._close()))), this._unfinalizedTargets.clear()
          } finally {
            PP()
          }
        })() : void("finalized" === this.state && wP.d._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (wP.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const PP = await this._mutex.acquire();
          try {
            const PP = this.tracks.map((PP => PP.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(PP), await this._muxer.finalize(), this._rootWriterPromise) {
              const PP = await this._rootWriterPromise;
              PP.finalized || (await PP.flush(), await PP.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (JP) {
            throw this.state = "canceled", JP
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((PP => PP._close().catch((() => {}))))), this._unfinalizedTargets.clear(), PP()
          }
        })()
      }
    }
  },
  44182: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP,
      i: () => fP
    });
    var AP = RP(44102);
    const fP = new Uint8Array(0);
    class sP {
      constructor(PP, JP, RP, AP) {
        let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          SP = arguments.length > 5 ? arguments[5] : void 0,
          GP = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = PP, this.type = JP, this.timestamp = RP, this.duration = AP, this.sequenceNumber = sP, PP === fP && void 0 === SP) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === SP && (SP = PP.byteLength), !(PP instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== JP && "delta" !== JP) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(RP)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(AP) || AP < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(sP)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(SP) || SP < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== GP && ("object" !== typeof GP || !GP)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== GP?.alpha && !(GP.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== GP?.alphaByteLength && (!Number.isInteger(GP.alphaByteLength) || GP.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = SP, this.sideData = GP ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === fP
      }
      get microsecondTimestamp() {
        return Math.trunc(AP.q * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(AP.q * this.duration)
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
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: PP,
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
      static fromEncodedChunk(PP, JP) {
        if (!(PP instanceof EncodedVideoChunk || PP instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const RP = new Uint8Array(PP.byteLength);
        return PP.copyTo(RP), new sP(RP, PP.type, PP.timestamp / 1e6, (PP.duration ?? 0) / 1e6, void 0, void 0, JP)
      }
      clone(PP) {
        if (void 0 !== PP && ("object" !== typeof PP || null === PP)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== PP?.data && !(PP.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== PP?.type && "key" !== PP.type && "delta" !== PP.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== PP?.timestamp && !Number.isFinite(PP.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== PP?.duration && !Number.isFinite(PP.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== PP?.sequenceNumber && !Number.isFinite(PP.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== PP?.sideData && ("object" !== typeof PP.sideData || null === PP.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new sP(PP?.data ?? this.data, PP?.type ?? this.type, PP?.timestamp ?? this.timestamp, PP?.duration ?? this.duration, PP?.sequenceNumber ?? this.sequenceNumber, this.byteLength, PP?.sideData ?? this.sideData)
      }
    }
  },
  44191: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => rP,
      d: () => vP,
      g: () => eP,
      h: () => kP,
      l: () => nP
    });
    var AP = RP(44102),
      fP = RP(44153),
      sP = function(PP, JP, RP) {
        if (null !== JP && void 0 !== JP) {
          if ("object" !== typeof JP && "function" !== typeof JP) throw new TypeError("Object expected.");
          var AP, fP;
          if (RP) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            AP = JP[Symbol.asyncDispose]
          }
          if (void 0 === AP) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            AP = JP[Symbol.dispose], RP && (fP = AP)
          }
          if ("function" !== typeof AP) throw new TypeError("Object not disposable.");
          fP && (AP = function() {
            try {
              fP.call(this)
            } catch (PP) {
              return Promise.reject(PP)
            }
          }), PP.stack.push({
            value: JP,
            dispose: AP,
            async: RP
          })
        } else RP && PP.stack.push({
          async: !0
        });
        return JP
      },
      SP = function(PP) {
        return function(JP) {
          function RP(RP) {
            JP.error = JP.hasError ? new PP(RP, JP.error, "An error was suppressed during disposal.") : RP, JP.hasError = !0
          }
          var AP, fP = 0;
          return function PP() {
            for (; AP = JP.stack.pop();) try {
              if (!AP.async && 1 === fP) return fP = 0, JP.stack.push(AP), Promise.resolve().then(PP);
              if (AP.dispose) {
                var sP = AP.dispose.call(AP.value);
                if (AP.async) return fP |= 2, Promise.resolve(sP).then(PP, (function(JP) {
                  return RP(JP), PP()
                }))
              } else fP |= 1
            } catch (SP) {
              RP(SP)
            }
            if (1 === fP) return JP.hasError ? Promise.reject(JP.error) : Promise.resolve();
            if (JP.hasError) throw JP.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(PP, JP, RP) {
        var AP = new Error(RP);
        return AP.name = "SuppressedError", AP.error = PP, AP.suppressed = JP, AP
      });
    (0, AP.Cc)();
    let GP = -1 / 0,
      lP = -1 / 0,
      wP = null;
    "undefined" !== typeof FinalizationRegistry && (wP = new FinalizationRegistry((PP => {
      const JP = performance.now();
      "video" === PP.type ? (JP - GP >= 1e3 && (fP.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), GP = JP), "undefined" !== typeof VideoFrame && PP.data instanceof VideoFrame && PP.data.close()) : (JP - lP >= 1e3 && (fP.d._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), lP = JP), "undefined" !== typeof AudioData && PP.data instanceof AudioData && PP.data.close())
    })));
    class IP {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const gP = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      jP = new Set(gP);
    class vP {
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
        return Math.trunc(AP.q * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(AP.q * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(PP, JP) {
        if (this._closed = !1, PP instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && PP instanceof SharedArrayBuffer || ArrayBuffer.isView(PP)) {
          if (!JP || "object" !== typeof JP) throw new TypeError("init must be an object.");
          if (void 0 === JP.format || !jP.has(JP.format)) throw new TypeError("init.format must be one of: " + gP.join(", "));
          if (!Number.isInteger(JP.codedWidth) || JP.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(JP.codedHeight) || JP.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== JP.rotation && ![0, 90, 180, 270].includes(JP.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== JP.flip && "boolean" !== typeof JP.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(JP.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== JP.duration && (!Number.isFinite(JP.duration) || JP.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== JP.layout) {
            if (!Array.isArray(JP.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const PP of JP.layout) {
              if (!PP || "object" !== typeof PP || Array.isArray(PP)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(PP.offset) || PP.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(PP.stride) || PP.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== JP.visibleRect && (0, AP.td)(JP.visibleRect, "init.visibleRect"), void 0 !== JP.displayWidth && (!Number.isInteger(JP.displayWidth) || JP.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== JP.displayHeight && (!Number.isInteger(JP.displayHeight) || JP.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== JP.displayWidth !== (void 0 !== JP.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = JP.format, this.rotation = JP.rotation ?? 0, this.flip = JP.flip ?? !1, this.timestamp = JP.timestamp, this.duration = JP.duration ?? 0;
          const RP = JP.layout ?? TP(JP.format, JP.codedWidth, JP.codedHeight);
          let fP = JP.colorSpace ?? null;
          null === fP && (fP = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: JP.visibleRect?.left ?? 0,
            top: JP.visibleRect?.top ?? 0,
            width: JP.visibleRect?.width ?? JP.codedWidth,
            height: JP.visibleRect?.height ?? JP.codedHeight
          }, void 0 !== JP.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? JP.displayWidth : JP.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? JP.displayHeight : JP.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = JP._doNotCopy ? (0, AP.pd)(PP) : (0, AP.pd)(PP).slice(), this._layout = RP, this.colorSpace = new LP(fP)
        } else if ("undefined" !== typeof VideoFrame && PP instanceof VideoFrame) {
          if (void 0 !== JP?.rotation && ![0, 90, 180, 270].includes(JP.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== JP?.flip && "boolean" !== typeof JP.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== JP?.timestamp && !Number.isFinite(JP?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== JP?.duration && (!Number.isFinite(JP.duration) || JP.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== JP?.visibleRect && (0, AP.td)(JP.visibleRect, "init.visibleRect"), this._data = PP, this._layout = null, this.format = PP.format, this.visibleRect = {
            left: PP.visibleRect?.x ?? 0,
            top: PP.visibleRect?.y ?? 0,
            width: PP.visibleRect?.width ?? PP.codedWidth,
            height: PP.visibleRect?.height ?? PP.codedHeight
          }, this.rotation = JP?.rotation ?? 0, this.flip = JP?.flip ?? !1, this.squarePixelWidth = PP.displayWidth, this.squarePixelHeight = PP.displayHeight, this.timestamp = JP?.timestamp ?? PP.timestamp / 1e6, this.duration = JP?.duration ?? (PP.duration ?? 0) / 1e6, this.colorSpace = new LP(PP.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && PP instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && PP instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && PP instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && PP instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && PP instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && PP instanceof OffscreenCanvas) {
          if (!JP || "object" !== typeof JP) throw new TypeError("init must be an object.");
          if (void 0 !== JP.rotation && ![0, 90, 180, 270].includes(JP.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== JP.flip && "boolean" !== typeof JP.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(JP.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== JP.duration && (!Number.isFinite(JP.duration) || JP.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== JP.visibleRect && (0, AP.td)(JP.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new vP(new VideoFrame(PP, {
            timestamp: Math.trunc(JP.timestamp * AP.q),
            duration: Math.trunc((JP.duration ?? 0) * AP.q) || void 0,
            visibleRect: JP.visibleRect && {
              x: JP.visibleRect.left,
              y: JP.visibleRect.top,
              width: JP.visibleRect.width,
              height: JP.visibleRect.height
            }
          }), JP);
          let RP = 0,
            fP = 0;
          if ("naturalWidth" in PP ? (RP = PP.naturalWidth, fP = PP.naturalHeight) : "videoWidth" in PP ? (RP = PP.videoWidth, fP = PP.videoHeight) : "width" in PP && (RP = Number(PP.width), fP = Number(PP.height)), !RP || !fP) throw new TypeError("Could not determine dimensions.");
          const sP = JP.visibleRect ?? {
              left: 0,
              top: 0,
              width: RP,
              height: fP
            },
            SP = new OffscreenCanvas(sP.width, sP.height),
            GP = SP.getContext("2d", {
              alpha: (0, AP.Ib)(),
              willReadFrequently: !0
            });
          if (!GP) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          GP.drawImage(PP, -sP.left, -sP.top), this._data = SP, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: sP.width,
            height: sP.height
          }, this.squarePixelWidth = sP.width, this.squarePixelHeight = sP.height, this.rotation = JP.rotation ?? 0, this.flip = JP.flip ?? !1, this.timestamp = JP.timestamp, this.duration = JP.duration ?? 0, this.colorSpace = new LP({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(PP instanceof IP)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!JP || "object" !== typeof JP) throw new TypeError("init must be an object.");
          if (void 0 !== JP.rotation && ![0, 90, 180, 270].includes(JP.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== JP.flip && "boolean" !== typeof JP.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(JP.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== JP.duration && (!Number.isFinite(JP.duration) || JP.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = PP, PP._referenceCount++, this.format = PP.getFormat(), null !== this.format && !gP.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: PP.getCodedWidth(),
              height: PP.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = PP.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = PP.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = JP.rotation ?? 0, this.flip = JP.flip ?? !1, this.timestamp = JP.timestamp, this.duration = JP.duration ?? 0, this.colorSpace = PP.getColorSpace()
        }
        this.encodeOptions = JP?.encodeOptions ?? {}, this.pixelAspectRatio = (0, AP.ed)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), wP?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, AP.I)(null !== this._data), this._data instanceof IP ? new vP(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : HP(this._data) ? new vP(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, AP.I)(this._layout), new vP(this._data, {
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
        })) : new vP(this._data, {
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
        this._closed || (wP?.unregister(this), this._data instanceof IP ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : HP(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (DP(PP), this._closed) throw new Error("VideoSample is closed.");
        if (null == (PP.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (HP(this._data)) return this._data.allocationSize(PP);
        return aP(this, PP).allocationSize
      }
      async copyTo(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, AP.yb)(PP)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (DP(JP), this._closed) throw new Error("VideoSample is closed.");
        if (null == (JP.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, AP.I)(null !== this._data), HP(this._data)) return this._data.copyTo(PP, JP);
        if (JP.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(JP.format)) {
          if (!(this._data instanceof IP)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const RP = this.toVideoFrame(),
              AP = await RP.copyTo(PP, JP);
            return RP.close(), AP
          } {
            const RP = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const AP = sP(RP, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, JP.colorSpace ?? "srgb"), !1);
              if (!(AP instanceof vP)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(AP.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${AP.format}' instead.`);
              return await AP.copyTo(PP, JP)
            } catch (jP) {
              RP.error = jP, RP.hasError = !0
            } finally {
              SP(RP)
            }
          }
        }
        const RP = aP(this, JP);
        (0, AP.I)(this.format);
        const fP = (0, AP.pd)(PP);
        if (fP.byteLength < RP.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${RP.allocationSize}, Available: ${fP.byteLength}`);
        const GP = hP(this.format);
        let lP;
        if (this._data instanceof IP) {
          let PP = this._data.getDataPlanes();
          if ((0, AP._b)(PP) && (PP = await PP), !Array.isArray(PP) || PP.some((PP => !(PP.data instanceof Uint8Array) || !Number.isInteger(PP.stride) || PP.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          lP = PP
        } else if (this._data instanceof Uint8Array)(0, AP.I)(this._layout), (0, AP.I)(this._layout.length === GP.length), lP = this._layout.map(((PP, JP) => {
          const RP = Math.ceil(this.codedHeight / GP[JP].heightDivisor);
          return {
            data: this._data.subarray(PP.offset, PP.offset + PP.stride * RP),
            stride: PP.stride
          }
        }));
        else {
          const PP = this._data.getContext("2d");
          (0, AP.I)(PP);
          const JP = PP.getImageData(0, 0, this.codedWidth, this.codedHeight);
          lP = [{
            data: (0, AP.pd)(JP.data),
            stride: 4 * this.codedWidth
          }]
        }
        const wP = [],
          gP = GP.length;
        for (let AP = 0; AP < gP; AP++) {
          const PP = RP.computedLayouts[AP],
            JP = lP[AP].stride,
            sP = lP[AP].data;
          let SP = PP.sourceTop * JP;
          SP += PP.sourceLeftBytes;
          let GP = PP.destinationOffset;
          const IP = PP.sourceWidthBytes,
            gP = {
              offset: GP,
              stride: PP.destinationStride
            };
          for (let RP = 0; RP < PP.sourceHeight; RP++) {
            if (SP + IP > sP.byteLength) throw new Error("Source buffer OOB read.");
            if (GP + IP > fP.byteLength) throw new Error("Destination buffer OOB write.");
            const RP = sP.subarray(SP, SP + IP);
            fP.set(RP, GP), SP += JP, GP += PP.destinationStride
          }
          wP.push(gP)
        }
        if (void 0 !== JP.format) {
          const PP = this.format.startsWith("RGB") !== JP.format.startsWith("RGB"),
            AP = this.format.includes("X") && JP.format.includes("A");
          if (PP || AP)
            for (let JP = 0; JP < RP.allocationSize; JP += 4) {
              if (PP) {
                const PP = fP[JP],
                  RP = fP[JP + 2];
                fP[JP] = RP, fP[JP + 2] = PP
              }
              AP && (fP[JP + 3] = 255)
            }
        }
        return wP
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, AP.I)(null !== this._data), this._data instanceof IP) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const PP = this._data.getDataPlanes();
          if ((0, AP._b)(PP)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const JP = PP.reduce(((PP, JP) => PP + JP.data.byteLength), 0),
            RP = new Uint8Array(JP);
          let fP = 0;
          const sP = [];
          for (const AP of PP) RP.set(AP.data, fP), sP.push(fP), fP += AP.data.byteLength;
          return new VideoFrame(RP, {
            format: this.format,
            layout: PP.map(((PP, JP) => ({
              offset: sP[JP],
              stride: PP.stride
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
        return HP(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, AP.I)(this._layout), new VideoFrame(this._data, {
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
      draw(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        let wP = 0,
          IP = 0,
          gP = this.displayWidth,
          jP = this.displayHeight,
          vP = 0,
          yP = 0,
          zP = this.displayWidth,
          pP = this.displayHeight;
        if (void 0 !== sP ? (wP = JP, IP = RP, gP = AP, jP = fP, vP = sP, yP = SP, void 0 !== GP ? (zP = GP, pP = lP) : (zP = gP, pP = jP)) : (vP = JP, yP = RP, void 0 !== AP && (zP = AP, pP = fP)), !("undefined" !== typeof CanvasRenderingContext2D && PP instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && PP instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(wP)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(IP)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(gP) || gP < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(jP) || jP < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(vP)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(yP)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(zP) || zP < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(pP) || pP < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: wP,
          sy: IP,
          sWidth: gP,
          sHeight: jP
        } = this._unmapSourceRegion(wP, IP, gP, jP, this.rotation, this.flip));
        const xP = this.toCanvasImageSource();
        PP.save();
        const LP = vP + zP / 2,
          HP = yP + pP / 2;
        PP.translate(LP, HP), this.flip && PP.scale(-1, 1), PP.rotate(this.rotation * Math.PI / 180);
        const ZP = this.rotation % 180 === 0 ? 1 : zP / pP;
        PP.scale(1 / ZP, ZP), PP.drawImage(xP, wP, IP, gP, jP, -zP / 2, -pP / 2, zP, pP), PP.restore()
      }
      drawWithFit(PP, JP) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && PP instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && PP instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!JP || "object" !== typeof JP) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(JP.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== JP.rotation && ![0, 90, 180, 270].includes(JP.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== JP.flip && "boolean" !== typeof JP.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== JP.crop && nP(JP.crop, "options.");
        const RP = PP.canvas.width,
          AP = PP.canvas.height,
          fP = JP.rotation ?? this.rotation,
          sP = JP.flip ?? this.flip,
          [SP, GP] = fP % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let lP, wP, IP, gP, jP = JP.crop;
        jP && (jP = ZP(jP, SP, GP));
        const {
          sx: vP,
          sy: yP,
          sWidth: zP,
          sHeight: pP
        } = this._unmapSourceRegion(JP.crop?.left ?? 0, JP.crop?.top ?? 0, JP.crop?.width ?? SP, JP.crop?.height ?? GP, fP, sP);
        if ("fill" === JP.fit) lP = 0, wP = 0, IP = RP, gP = AP;
        else {
          const [PP, fP] = JP.crop ? [JP.crop.width, JP.crop.height] : [SP, GP], sP = "contain" === JP.fit ? Math.min(RP / PP, AP / fP) : Math.max(RP / PP, AP / fP);
          IP = PP * sP, gP = fP * sP, lP = (RP - IP) / 2, wP = (AP - gP) / 2
        }
        PP.save();
        const xP = fP % 180 === 0 ? 1 : IP / gP;
        PP.translate(RP / 2, AP / 2), sP && PP.scale(-1, 1), PP.rotate(fP * Math.PI / 180), PP.scale(1 / xP, xP), PP.translate(-RP / 2, -AP / 2), PP.drawImage(this.toCanvasImageSource(), vP, yP, zP, pP, lP, wP, IP, gP), PP.restore()
      }
      _unmapSourceRegion(PP, JP, RP, AP, fP, sP) {
        if (sP) {
          PP = (fP % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - PP - RP
        }
        return 90 === fP ? [PP, JP, RP, AP] = [JP, this.squarePixelHeight - PP - RP, AP, RP] : 180 === fP ? [PP, JP] = [this.squarePixelWidth - PP - RP, this.squarePixelHeight - JP - AP] : 270 === fP && ([PP, JP, RP, AP] = [this.squarePixelWidth - JP - AP, PP, AP, RP]), {
          sx: PP,
          sy: JP,
          sWidth: RP,
          sHeight: AP
        }
      }
      _drawWithFitAndMipmapping(PP, JP, RP) {
        const AP = PP.width,
          fP = PP.height,
          [sP, SP] = RP.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          GP = RP.crop ? RP.crop.width : sP,
          lP = RP.crop ? RP.crop.height : SP;
        let wP = 0;
        2 * AP < GP && 2 * fP < lP && (wP = Math.floor(Math.log2(Math.min(GP / AP, lP / fP))));
        const IP = AP * 2 ** wP,
          gP = fP * 2 ** wP,
          {
            canvas: jP,
            context: vP,
            isNew: yP
          } = wP > 0 ? xP(IP, gP) : {
            canvas: PP,
            context: JP,
            isNew: RP.targetIsFresh
          };
        vP.imageSmoothingQuality = "high", RP.fillBlack ? (vP.fillStyle = "black", vP.fillRect(0, 0, IP, gP)) : yP || vP.clearRect(0, 0, IP, gP), this.drawWithFit(vP, {
          fit: RP.fit,
          rotation: RP.rotation,
          flip: RP.flip,
          crop: RP.crop
        }), vP.globalCompositeOperation = "copy";
        for (let zP = wP; zP > 1; zP--) {
          const PP = AP * 2 ** zP,
            JP = fP * 2 ** zP;
          vP.drawImage(jP, 0, 0, PP, JP, 0, 0, PP / 2, JP / 2)
        }
        vP.globalCompositeOperation = "source-over", wP > 0 && (JP.imageSmoothingQuality = "high", JP.globalCompositeOperation = "copy", JP.drawImage(jP, 0, 0, 2 * AP, 2 * fP, 0, 0, AP, fP), JP.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, AP.I)(null !== this._data), this._data instanceof IP || this._data instanceof Uint8Array) {
          const PP = this.toVideoFrame();
          return queueMicrotask((() => PP.close())), PP
        }
        return this._data
      }
      async transform(PP) {
        if (!PP || "object" !== typeof PP) throw new TypeError("options must be an object.");
        if (void 0 !== PP.width && (!Number.isInteger(PP.width) || PP.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== PP.height && (!Number.isInteger(PP.height) || PP.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== PP.roundDimensionsTo && (!Number.isInteger(PP.roundDimensionsTo) || PP.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== PP.fit && !["fill", "contain", "cover"].includes(PP.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== PP.width && void 0 !== PP.height && void 0 === PP.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== PP.rotate && ![0, 90, 180, 270].includes(PP.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== PP.flip && "boolean" !== typeof PP.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== PP.crop && nP(PP.crop, "options."), void 0 !== PP.alpha && !["keep", "discard"].includes(PP.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: JP,
          flip: RP
        } = (0, AP.gb)(this.rotation, this.flip, PP.rotate ?? 0, PP.flip ?? !1), [fP, sP] = JP % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let SP = PP.crop;
        SP && (SP = ZP(SP, fP, sP));
        const GP = SP ? SP.width : fP,
          lP = SP ? SP.height : sP,
          wP = GP / lP;
        let IP, gP;
        void 0 !== PP.width && void 0 === PP.height ? (IP = PP.width, gP = IP / wP) : void 0 === PP.width && void 0 !== PP.height ? (gP = PP.height, IP = gP * wP) : void 0 !== PP.width && void 0 !== PP.height ? (IP = PP.width, gP = PP.height) : (IP = GP, gP = lP), IP = (0, AP.Uc)(IP, PP.roundDimensionsTo ?? 1), gP = (0, AP.Uc)(gP, PP.roundDimensionsTo ?? 1);
        const jP = {
          width: IP,
          height: gP,
          fit: PP.fit ?? "fill",
          rotation: JP,
          flip: RP,
          crop: SP ?? {
            left: 0,
            top: 0,
            width: fP,
            height: sP
          },
          alpha: PP.alpha ?? "keep"
        };
        for (const vP of yP) {
          let PP = vP(this, jP);
          if ((0, AP._b)(PP) && (PP = await PP), null !== PP) return PP
        }
        const {
          canvas: zP,
          context: pP,
          isNew: LP
        } = xP(jP.width, jP.height);
        return this._drawWithFitAndMipmapping(zP, pP, {
          fit: jP.fit,
          rotation: jP.rotation,
          flip: jP.flip,
          crop: jP.crop,
          targetIsFresh: LP,
          fillBlack: "discard" === jP.alpha
        }), new vP(zP, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(PP) {
        if (![0, 90, 180, 270].includes(PP)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = PP
      }
      setFlip(PP) {
        if ("boolean" !== typeof PP) throw new TypeError("newFlip must be a boolean.");
        this.flip = PP
      }
      setTimestamp(PP) {
        if (!Number.isFinite(PP)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = PP
      }
      setDuration(PP) {
        if (!Number.isFinite(PP) || PP < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = PP
      }
      setEncodeOptions(PP) {
        if (!PP || "object" !== typeof PP) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = PP
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const yP = [],
      zP = [];
    let pP = 0;
    const xP = (PP, JP) => {
      for (const AP of zP)
        if (AP.canvas.width === PP && AP.canvas.height === JP) return AP.age = pP++, {
          canvas: AP.canvas,
          context: AP.context,
          isNew: !1
        };
      let RP;
      if ("undefined" !== typeof OffscreenCanvas) RP = new OffscreenCanvas(PP, JP);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        RP = document.createElement("canvas"), RP.width = PP, RP.height = JP
      }
      const fP = RP.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!fP) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return zP.length >= 3 && zP.splice((0, AP.C)(zP, (PP => PP.age)), 1), zP.push({
        canvas: RP,
        context: fP,
        age: pP++
      }), {
        canvas: RP,
        context: fP,
        isNew: !0
      }
    };
    class LP {
      constructor(PP) {
        if (void 0 !== PP) {
          if (!PP || "object" !== typeof PP) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const JP = Object.keys(AP.e);
          if (null != PP.primaries && !JP.includes(PP.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${JP.join(", ")}.`);
          const RP = Object.keys(AP.r);
          if (null != PP.transfer && !RP.includes(PP.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${RP.join(", ")}.`);
          const fP = Object.keys(AP.l);
          if (null != PP.matrix && !fP.includes(PP.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${fP.join(", ")}.`);
          if (null != PP.fullRange && "boolean" !== typeof PP.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = PP?.primaries ?? null, this.transfer = PP?.transfer ?? null, this.matrix = PP?.matrix ?? null, this.fullRange = PP?.fullRange ?? null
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
    const HP = PP => "undefined" !== typeof VideoFrame && PP instanceof VideoFrame,
      ZP = (PP, JP, RP) => {
        const fP = Math.min(PP.left, JP),
          sP = Math.min(PP.top, RP),
          SP = Math.min(PP.width, JP - fP),
          GP = Math.min(PP.height, RP - sP);
        return (0, AP.I)(SP >= 0), (0, AP.I)(GP >= 0), {
          left: fP,
          top: sP,
          width: SP,
          height: GP
        }
      },
      nP = (PP, JP) => {
        if (!PP || "object" !== typeof PP) throw new TypeError(JP + "crop, when provided, must be an object.");
        if (!Number.isInteger(PP.left) || PP.left < 0) throw new TypeError(JP + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(PP.top) || PP.top < 0) throw new TypeError(JP + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(PP.width) || PP.width < 0) throw new TypeError(JP + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(PP.height) || PP.height < 0) throw new TypeError(JP + "crop.height must be a non-negative integer.")
      },
      DP = PP => {
        if (!PP || "object" !== typeof PP) throw new TypeError("options must be an object.");
        if (void 0 !== PP.colorSpace && !["display-p3", "srgb"].includes(PP.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== PP.format && "string" !== typeof PP.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== PP.layout) {
          if (!Array.isArray(PP.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const JP of PP.layout) {
            if (!JP || "object" !== typeof JP) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(JP.offset) || JP.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(JP.stride) || JP.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== PP.rect) {
          if (!PP.rect || "object" !== typeof PP.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== PP.rect.x && (!Number.isInteger(PP.rect.x) || PP.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== PP.rect.y && (!Number.isInteger(PP.rect.y) || PP.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== PP.rect.width && (!Number.isInteger(PP.rect.width) || PP.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== PP.rect.height && (!Number.isInteger(PP.rect.height) || PP.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      TP = (PP, JP, RP) => {
        const AP = hP(PP),
          fP = [];
        let sP = 0;
        for (const SP of AP) {
          const PP = Math.ceil(JP / SP.widthDivisor),
            AP = Math.ceil(RP / SP.heightDivisor),
            GP = PP * SP.sampleBytes,
            lP = GP * AP;
          fP.push({
            offset: sP,
            stride: GP
          }), sP += lP
        }
        return fP
      },
      hP = PP => {
        const JP = (PP, JP, RP, AP, fP) => {
          const sP = [{
            sampleBytes: PP,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: JP,
            widthDivisor: RP,
            heightDivisor: AP
          }, {
            sampleBytes: JP,
            widthDivisor: RP,
            heightDivisor: AP
          }];
          return fP && sP.push({
            sampleBytes: PP,
            widthDivisor: 1,
            heightDivisor: 1
          }), sP
        };
        switch (PP) {
          case "I420":
            return JP(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return JP(2, 2, 2, 2, !1);
          case "I420A":
            return JP(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return JP(2, 2, 2, 2, !0);
          case "I422":
            return JP(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return JP(2, 2, 2, 1, !1);
          case "I422A":
            return JP(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return JP(2, 2, 2, 1, !0);
          case "I444":
            return JP(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return JP(2, 2, 1, 1, !1);
          case "I444A":
            return JP(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return JP(2, 2, 1, 1, !0);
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
            (0, AP.E)(PP), (0, AP.I)(!1)
        }
      },
      aP = (PP, JP) => {
        const RP = {
            left: 0,
            top: 0,
            width: PP.codedWidth,
            height: PP.codedHeight
          },
          AP = JP.rect,
          fP = YP(RP, AP, PP.codedWidth, PP.codedHeight, PP.format),
          sP = JP.layout;
        let SP;
        if (JP.format && JP.format !== PP.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(JP.format)) throw new Error("NotSupportedError: Invalid destination format.");
          SP = JP.format
        } else SP = PP.format;
        return WP(fP, SP, sP)
      },
      YP = (PP, JP, RP, AP, fP) => {
        const sP = {
          ...PP
        };
        if (void 0 !== JP) {
          if (0 === JP.width || 0 === JP.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((JP.x || 0) + (JP.width || 0) > RP) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((JP.y || 0) + (JP.height || 0) > AP) throw new TypeError("visibleRect exceeds codedHeight.");
          sP.x = JP.x || 0, sP.y = JP.y || 0, sP.width = JP.width || 0, sP.height = JP.height || 0
        }
        if (!iP(fP, sP)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return sP
      },
      iP = (PP, JP) => {
        if (null === PP) return !0;
        const RP = hP(PP);
        for (let AP = 0; AP < RP.length; AP++) {
          const PP = RP[AP],
            fP = PP.widthDivisor,
            sP = PP.heightDivisor;
          if ((JP.x || 0) % fP !== 0) return !1;
          if ((JP.y || 0) % sP !== 0) return !1
        }
        return !0
      },
      WP = (PP, JP, RP) => {
        const AP = hP(JP),
          fP = AP.length;
        if (void 0 !== RP && RP.length !== fP) throw new TypeError(`Layout must have ${fP} planes.`);
        let sP = 0;
        const SP = [],
          GP = [];
        for (let lP = 0; lP < fP; lP++) {
          const JP = AP[lP],
            fP = JP.sampleBytes,
            wP = JP.widthDivisor,
            IP = JP.heightDivisor,
            gP = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (gP.sourceTop = Math.ceil(Math.trunc(PP.y || 0) / IP), gP.sourceHeight = Math.ceil(Math.trunc(PP.height || 0) / IP), gP.sourceLeftBytes = Math.floor(Math.trunc(PP.x || 0) / wP) * fP, gP.sourceWidthBytes = Math.floor(Math.trunc(PP.width || 0) / wP) * fP, void 0 !== RP) {
            const PP = RP[lP];
            if (PP.stride < gP.sourceWidthBytes) throw new TypeError(`Stride for plane ${lP} is too small.`);
            gP.destinationOffset = PP.offset, gP.destinationStride = PP.stride
          } else gP.destinationOffset = sP, gP.destinationStride = gP.sourceWidthBytes;
          const jP = gP.destinationStride * gP.sourceHeight + gP.destinationOffset;
          if (jP > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          GP.push(jP), sP = Math.max(sP, jP);
          for (let PP = 0; PP < lP; PP++) {
            const JP = SP[PP];
            if (!(GP[lP] <= JP.destinationOffset || GP[PP] <= gP.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          SP.push(gP)
        }
        return {
          allocationSize: sP,
          computedLayouts: SP
        }
      },
      mP = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class OP {
      constructor() {
        this._referenceCount = 0
      }
    }
    class rP {
      get microsecondTimestamp() {
        return Math.trunc(AP.q * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(AP.q * this.duration)
      }
      constructor(PP) {
        if (this._closed = !1, FP(PP)) {
          if (null === PP.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = PP, this.format = PP.format, this.sampleRate = PP.sampleRate, this.numberOfFrames = PP.numberOfFrames, this.numberOfChannels = PP.numberOfChannels, this.timestamp = PP.timestamp / 1e6, this.duration = PP.numberOfFrames / PP.sampleRate
        } else if (PP instanceof OP) {
          if (this._data = PP, PP._referenceCount++, this.format = PP.getFormat(), !mP.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = PP.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = PP.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = PP.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = PP.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!PP || "object" !== typeof PP) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!mP.has(PP.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(PP.sampleRate) || PP.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(PP.numberOfChannels) || 0 === PP.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(PP?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const JP = PP.data.byteLength / (XP(PP.format) * PP.numberOfChannels);
          if (!Number.isInteger(JP)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let RP;
          if (this.format = PP.format, this.sampleRate = PP.sampleRate, this.numberOfFrames = JP, this.numberOfChannels = PP.numberOfChannels, this.timestamp = PP.timestamp, this.duration = JP / PP.sampleRate, PP.data instanceof ArrayBuffer) RP = new Uint8Array(PP.data);
          else {
            if (!ArrayBuffer.isView(PP.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            RP = new Uint8Array(PP.data.buffer, PP.data.byteOffset, PP.data.byteLength)
          }
          const AP = this.numberOfFrames * this.numberOfChannels * XP(this.format);
          if (RP.byteLength < AP) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = RP
        }
        wP?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(PP) {
        if (!PP || "object" !== typeof PP) throw new TypeError("options must be an object.");
        if (!Number.isInteger(PP.planeIndex) || PP.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== PP.format && !mP.has(PP.format)) throw new TypeError("Invalid format.");
        if (void 0 !== PP.frameOffset && (!Number.isInteger(PP.frameOffset) || PP.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== PP.frameCount && (!Number.isInteger(PP.frameCount) || PP.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const JP = PP.format ?? this.format,
          RP = PP.frameOffset ?? 0;
        if (RP >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const AP = void 0 !== PP.frameCount ? PP.frameCount : this.numberOfFrames - RP;
        if (AP > this.numberOfFrames - RP) throw new RangeError("frameCount out of range");
        const fP = XP(JP),
          sP = oP(JP);
        if (sP && PP.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!sP && 0 !== PP.planeIndex) throw new RangeError("planeIndex out of range");
        return (sP ? AP : AP * this.numberOfChannels) * fP
      }
      copyTo(PP, JP) {
        if (!(0, AP.yb)(PP)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!JP || "object" !== typeof JP) throw new TypeError("options must be an object.");
        if (!Number.isInteger(JP.planeIndex) || JP.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== JP.format && !mP.has(JP.format)) throw new TypeError("Invalid format.");
        if (void 0 !== JP.frameOffset && (!Number.isInteger(JP.frameOffset) || JP.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== JP.frameCount && (!Number.isInteger(JP.frameCount) || JP.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: RP,
          frameCount: fP,
          frameOffset: sP
        } = JP;
        let {
          planeIndex: SP
        } = JP, GP = this.format;
        const lP = RP ?? this.format;
        if (!lP) throw new Error("Destination format not determined");
        const wP = this.numberOfFrames,
          IP = this.numberOfChannels,
          gP = sP ?? 0;
        if (gP >= wP) throw new RangeError("frameOffset out of range");
        const jP = void 0 !== fP ? fP : wP - gP;
        if (jP > wP - gP) throw new RangeError("frameCount out of range");
        const vP = XP(lP),
          yP = oP(lP);
        if (yP && SP >= IP) throw new RangeError("planeIndex out of range");
        if (!yP && 0 !== SP) throw new RangeError("planeIndex out of range");
        const zP = (yP ? jP : jP * IP) * vP;
        if (PP.byteLength < zP) throw new RangeError("Destination buffer is too small");
        const pP = (0, AP.md)(PP),
          xP = cP(lP);
        if (FP(this._data)) {
          if ((0, AP.fc)() && IP > 2 && lP !== GP) return void qP(this._data, pP, GP, lP, IP, SP, gP, jP);
          try {
            return void this._data.copyTo(PP, {
              planeIndex: SP,
              frameOffset: gP,
              frameCount: jP,
              format: lP
            })
          } catch (TP) {
            if ("f32-planar" === lP) throw TP;
            GP = "f32-planar"
          }
        }
        const LP = NP(GP),
          HP = XP(GP),
          ZP = oP(GP);
        let nP;
        if (this._data instanceof OP) {
          const PP = PP => {
            const JP = this._data.getDataPlane(PP);
            if (!(JP instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const RP = wP * HP * (ZP ? 1 : IP);
            if (JP.byteLength !== RP) throw new TypeError(`Data plane ${PP} has invalid size. Expected exactly ${RP} bytes, got ${JP.byteLength} bytes.`);
            return JP
          };
          if (ZP)
            if (yP) nP = PP(SP), SP = 0;
            else {
              nP = new Uint8Array(wP * HP * IP);
              for (let JP = 0; JP < IP; JP++) {
                const RP = PP(JP);
                nP.set(RP, JP * wP * HP)
              }
            }
          else nP = PP(0)
        } else if (this._data instanceof Uint8Array) nP = this._data;
        else if ((0, AP.I)("f32-planar" === GP), yP) nP = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: SP
        })), this._data.copyTo(nP, {
          format: "f32-planar",
          planeIndex: SP
        }), SP = 0;
        else {
          nP = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * IP);
          for (let PP = 0; PP < IP; PP++) this._data.copyTo(nP.subarray(PP * wP * HP, (PP + 1) * wP * HP), {
            format: "f32-planar",
            planeIndex: PP
          })
        }
        const DP = (0, AP.md)(nP);
        for (let AP = 0; AP < jP; AP++)
          if (yP) {
            let PP;
            PP = ZP ? (SP * wP + (AP + gP)) * HP : ((AP + gP) * IP + SP) * HP;
            xP(pP, AP * vP, LP(DP, PP))
          } else
            for (let PP = 0; PP < IP; PP++) {
              let JP;
              JP = ZP ? (PP * wP + (AP + gP)) * HP : ((AP + gP) * IP + PP) * HP;
              xP(pP, (AP * IP + PP) * vP, LP(DP, JP))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof OP) {
          const PP = new rP(this._data);
          return PP.setTimestamp(this.timestamp), PP
        }
        if (FP(this._data)) {
          const PP = new rP(this._data.clone());
          return PP.setTimestamp(this.timestamp), PP
        }
        return new rP({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(PP) || PP < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(JP) || JP < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (PP > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (JP > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (JP < PP) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const RP = JP - PP,
          AP = XP(this.format);
        let fP;
        if (oP(this.format)) {
          const JP = RP * AP;
          if (fP = new Uint8Array(JP * this.numberOfChannels), RP > 0)
            for (let AP = 0; AP < this.numberOfChannels; AP++) this.copyTo(fP.subarray(AP * JP, (AP + 1) * JP), {
              planeIndex: AP,
              format: this.format,
              frameOffset: PP,
              frameCount: RP
            })
        } else fP = new Uint8Array(RP * this.numberOfChannels * AP), RP > 0 && this.copyTo(fP, {
          planeIndex: 0,
          format: this.format,
          frameOffset: PP,
          frameCount: RP
        });
        return new rP({
          data: fP,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + PP / this.sampleRate
        })
      }
      close() {
        this._closed || (wP?.unregister(this), this._data instanceof OP ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : FP(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof OP ? this._createAudioDataFromData() : FP(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (oP(this.format)) {
          const PP = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            JP = new ArrayBuffer(PP * this.numberOfChannels);
          for (let RP = 0; RP < this.numberOfChannels; RP++) this.copyTo(new Uint8Array(JP, RP * PP, PP), {
            planeIndex: RP,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: JP
          })
        } {
          const PP = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(PP, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: PP
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const PP = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          JP = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let RP = 0; RP < this.numberOfChannels; RP++) this.copyTo(JP, {
          planeIndex: RP,
          format: "f32-planar"
        }), PP.copyToChannel(JP, RP);
        return PP
      }
      setTimestamp(PP) {
        if (!Number.isFinite(PP)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = PP
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(PP, JP) {
        if (!(PP instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const RP = PP.numberOfChannels,
          AP = PP.sampleRate,
          fP = PP.length,
          sP = Math.floor(24e4 / RP);
        let SP = 0,
          GP = fP;
        for (; GP > 0;) {
          const fP = Math.min(sP, GP),
            lP = new Float32Array(RP * fP);
          for (let JP = 0; JP < RP; JP++) PP.copyFromChannel(lP.subarray(JP * fP, (JP + 1) * fP), JP, SP);
          yield new rP({
            format: "f32-planar",
            sampleRate: AP,
            numberOfFrames: fP,
            numberOfChannels: RP,
            timestamp: JP + SP / AP,
            data: lP
          }), SP += fP, GP -= fP
        }
      }
      static fromAudioBuffer(PP, JP) {
        if (!(PP instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const RP = PP.numberOfChannels,
          AP = PP.sampleRate,
          fP = PP.length,
          sP = Math.floor(24e4 / RP);
        let SP = 0,
          GP = fP;
        const lP = [];
        for (; GP > 0;) {
          const fP = Math.min(sP, GP),
            wP = new Float32Array(RP * fP);
          for (let JP = 0; JP < RP; JP++) PP.copyFromChannel(wP.subarray(JP * fP, (JP + 1) * fP), JP, SP);
          const IP = new rP({
            format: "f32-planar",
            sampleRate: AP,
            numberOfFrames: fP,
            numberOfChannels: RP,
            timestamp: JP + SP / AP,
            data: wP
          });
          lP.push(IP), SP += fP, GP -= fP
        }
        return lP
      }
    }
    const XP = PP => {
        switch (PP) {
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
      oP = PP => {
        switch (PP) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      NP = PP => {
        switch (PP) {
          case "u8":
          case "u8-planar":
            return (PP, JP) => (PP.getUint8(JP) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (PP, JP) => PP.getInt16(JP, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (PP, JP) => PP.getInt32(JP, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (PP, JP) => PP.getFloat32(JP, !0)
        }
      },
      cP = PP => {
        switch (PP) {
          case "u8":
          case "u8-planar":
            return (PP, JP, RP) => PP.setUint8(JP, (0, AP.W)(Math.round(128 * RP) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (PP, JP, RP) => PP.setInt16(JP, (0, AP.W)(Math.round(32768 * RP), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (PP, JP, RP) => PP.setInt32(JP, (0, AP.W)(Math.round(2147483648 * RP), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (PP, JP, RP) => PP.setFloat32(JP, RP, !0)
        }
      },
      FP = PP => "undefined" !== typeof AudioData && PP instanceof AudioData,
      kP = PP => {
        switch (PP) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return PP
        }
      },
      qP = (PP, JP, RP, fP, sP, SP, GP, lP) => {
        const wP = NP(RP),
          IP = cP(fP),
          gP = XP(RP),
          jP = XP(fP),
          vP = oP(RP);
        if (oP(fP))
          if (vP) {
            const fP = new ArrayBuffer(lP * gP),
              sP = (0, AP.md)(fP);
            PP.copyTo(fP, {
              planeIndex: SP,
              frameOffset: GP,
              frameCount: lP,
              format: RP
            });
            for (let PP = 0; PP < lP; PP++) {
              IP(JP, PP * jP, wP(sP, PP * gP))
            }
          } else {
            const fP = new ArrayBuffer(lP * sP * gP),
              vP = (0, AP.md)(fP);
            PP.copyTo(fP, {
              planeIndex: 0,
              frameOffset: GP,
              frameCount: lP,
              format: RP
            });
            for (let PP = 0; PP < lP; PP++) {
              IP(JP, PP * jP, wP(vP, (PP * sP + SP) * gP))
            }
          }
        else if (vP) {
          const fP = new ArrayBuffer(lP * gP),
            SP = (0, AP.md)(fP);
          for (let AP = 0; AP < sP; AP++) {
            PP.copyTo(fP, {
              planeIndex: AP,
              frameOffset: GP,
              frameCount: lP,
              format: RP
            });
            for (let PP = 0; PP < lP; PP++) {
              IP(JP, (PP * sP + AP) * jP, wP(SP, PP * gP))
            }
          }
        } else {
          const fP = new ArrayBuffer(lP * sP * gP),
            SP = (0, AP.md)(fP);
          PP.copyTo(fP, {
            planeIndex: 0,
            frameOffset: GP,
            frameCount: lP,
            format: RP
          });
          for (let PP = 0; PP < lP; PP++)
            for (let RP = 0; RP < sP; RP++) {
              const AP = PP * sP + RP;
              IP(JP, AP * jP, wP(SP, AP * gP))
            }
        }
      },
      eP = (PP, JP) => {
        const RP = PP.allocationSize({
            format: JP,
            planeIndex: 0
          }),
          AP = new ArrayBuffer(RP);
        return PP.copyTo(AP, {
          format: JP,
          planeIndex: 0
        }), new rP({
          data: AP,
          format: JP,
          numberOfChannels: PP.numberOfChannels,
          sampleRate: PP.sampleRate,
          timestamp: PP.timestamp,
          duration: PP.duration
        })
      }
  },
  44158: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      h: () => wP,
      i: () => sP,
      k: () => lP
    });
    const AP = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      fP = /^WEBVTT(.|\n)*?\n{2}/,
      sP = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class SP {
      constructor(PP) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = PP
      }
      parse(PP) {
        let JP;
        if (PP = PP.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), AP.lastIndex = 0, !this.preambleText) {
          if (!fP.test(PP)) throw new Error("WebVTT preamble incorrect.");
          JP = AP.exec(PP);
          const RP = PP.slice(0, JP?.index ?? PP.length).trimEnd();
          if (!RP) throw new Error("No WebVTT preamble provided.");
          this.preambleText = RP, JP && (PP = PP.slice(JP.index), AP.lastIndex = 0)
        }
        for (; JP = AP.exec(PP);) {
          const RP = PP.slice(0, JP.index),
            fP = JP[1],
            sP = JP.index + JP[0].length,
            SP = PP.indexOf("\n", sP) + 1,
            GP = PP.slice(sP, SP).trim();
          let wP = PP.indexOf("\n\n", sP); - 1 === wP && (wP = PP.length);
          const IP = lP(JP[2]),
            gP = lP(JP[3]) - IP,
            jP = PP.slice(SP, wP).trim();
          PP = PP.slice(wP).trimStart(), AP.lastIndex = 0;
          const vP = {
              timestamp: IP / 1e3,
              duration: gP / 1e3,
              text: jP,
              identifier: fP,
              settings: GP,
              notes: RP
            },
            yP = {};
          this.preambleEmitted || (yP.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(vP, yP)
        }
      }
    }
    const GP = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      lP = PP => {
        const JP = GP.exec(PP);
        if (!JP) throw new Error("Expected match.");
        return 36e5 * Number(JP[1] || "0") + 6e4 * Number(JP[2]) + 1e3 * Number(JP[3]) + Number(JP[4])
      },
      wP = PP => {
        const JP = Math.floor(PP / 36e5),
          RP = Math.floor(PP % 36e5 / 6e4),
          AP = Math.floor(PP % 6e4 / 1e3),
          fP = PP % 1e3;
        return JP.toString().padStart(2, "0") + ":" + RP.toString().padStart(2, "0") + ":" + AP.toString().padStart(2, "0") + "." + fP.toString().padStart(3, "0")
      }
  },
  44171: (PP, JP, RP) => {
    var AP;
    RP.d(JP, {
      d: () => wP,
      h: () => IP,
      i: () => jP,
      j: () => SP
    });
    var fP = RP(44174),
      sP = RP(44102);
    "undefined" !== typeof(AP || (AP = RP.t(fP, 2))) && (AP || (AP = RP.t(fP, 2)));
    class SP extends sP.i {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(PP) {
        !1 !== this._monotonicity && (this._monotonicity = PP)
      }
      _dispatchWrite(PP, JP) {
        this.onwrite?.(PP, JP), this._emit("write", {
          start: PP,
          end: JP
        })
      }
      slice(PP) {
        if (!Number.isInteger(PP) || PP < 0) throw new TypeError("offset must be a non-negative integer.");
        return new gP(this, PP)
      }
    }
    const GP = 65536,
      lP = 2 ** 32;
    class wP extends SP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !PP || "object" !== typeof PP) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== PP.onFinalize && "function" !== typeof PP.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = PP, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(GP, {
            maxByteLength: lP
          })
        } catch {
          this._buffer = new ArrayBuffer(GP), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(GP);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(PP) {
        let JP = this._buffer.byteLength;
        for (; JP < PP;) JP *= 2;
        if (JP !== this._buffer.byteLength) {
          if (JP > lP) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(JP);
          else {
            const PP = new ArrayBuffer(JP),
              RP = new Uint8Array(PP);
            RP.set(this._bytes, 0), this._buffer = PP, this._bytes = RP
          }
        }
      }
      _start() {}
      _write(PP, JP) {
        this._ensureSize(JP + PP.byteLength), this._bytes.set(PP, JP), this._maxPos = Math.max(this._maxPos, JP + PP.byteLength), this._dispatchWrite(JP, JP + PP.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(PP, JP) {
        return this._bytes.slice(PP, JP)
      }
    }
    class IP extends SP {
      _start() {}
      _write(PP, JP) {
        this._dispatchWrite(JP, JP + PP.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class gP extends SP {
      constructor(PP, JP) {
        super(), this._baseTarget = PP, this._offset = JP
      }
      _start() {}
      _write(PP, JP) {
        this._baseTarget._write(PP, this._offset + JP), this._dispatchWrite(JP, JP + PP.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(PP) {
        super._setMonotonicity(PP), this._baseTarget._setMonotonicity(PP)
      }
    }
    class jP {
      constructor(PP, JP) {
        if (this.rootPath = PP, this.getTarget = JP, "string" !== typeof PP) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof JP) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  44156: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    const AP = "Mediabunny v1.61.3"
  },
  44163: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    var AP = RP(44102);
    class fP {
      constructor(PP, JP) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, PP._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = PP, PP._setMonotonicity(JP), PP._writerAcquired = !0
      }
      start() {
        (0, AP.I)(!this.started), this.target._start(), this.started = !0
      }
      write(PP) {
        (0, AP.I)(this.started && !this.finalized), this.maybeTrackWrites(PP), this.target._write(PP, this.pos), this.pos += PP.byteLength
      }
      seek(PP) {
        this.pos = PP
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, AP.I)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, AP.I)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(PP) {
        if (!this.trackedWrites) return;
        let JP = this.getPos();
        if (JP < this.trackedStart) {
          if (JP + PP.byteLength <= this.trackedStart) return;
          PP = PP.subarray(this.trackedStart - JP), JP = 0
        }
        const RP = JP + PP.byteLength - this.trackedStart;
        let AP = this.trackedWrites.byteLength;
        for (; AP < RP;) AP *= 2;
        if (AP !== this.trackedWrites.byteLength) {
          const PP = new Uint8Array(AP);
          PP.set(this.trackedWrites, 0), this.trackedWrites = PP
        }
        this.trackedWrites.set(PP, JP - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, JP + PP.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const PP = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, PP
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);