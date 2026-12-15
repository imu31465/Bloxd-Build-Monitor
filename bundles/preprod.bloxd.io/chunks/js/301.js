/*! For license information please see f5x29.301.e13f5803.chunk.js.LICENSE.txt */
export const id = 301;
export const ids = [301];
export const modules = {
  42493: (DD, JD, FD) => {
    function kD() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function sD(DD) {
      return DD instanceof Uint8Array && (!kD() || !Buffer.isBuffer(DD))
    }

    function UD(DD) {
      return DD instanceof ArrayBuffer
    }

    function xD(DD) {
      return !!kD() && Buffer.isBuffer(DD)
    }
    var dD = FD(42501).c,
      uD = FD(42503).e,
      pD = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    JD.c = function(DD) {
      if (!sD(DD) && !UD(DD) && !xD(DD)) throw new TypeError(pD);
      var JD = !1,
        FD = !1;
      sD(DD) ? JD = !0 : UD(DD) && (FD = !0, DD = new Uint8Array(DD));
      var kD, dD, zD, jD = new uD(DD),
        tD = jD.maxCompressedLength();
      if (JD ? (kD = new Uint8Array(tD), zD = jD.compressToBuffer(kD)) : FD ? (kD = new ArrayBuffer(tD), dD = new Uint8Array(kD), zD = jD.compressToBuffer(dD)) : (kD = Buffer.alloc(tD), zD = jD.compressToBuffer(kD)), !kD.slice) {
        var eD = new Uint8Array(Array.prototype.slice.call(kD, 0, zD));
        if (JD) return eD;
        if (FD) return eD.buffer;
        throw new Error("Not implemented")
      }
      return kD.slice(0, zD)
    }
  },
  42503: (DD, JD) => {
    var FD = new Array(15);

    function kD(DD, JD) {
      return 506832829 * DD >>> JD
    }

    function sD(DD, JD) {
      return DD[JD] + (DD[JD + 1] << 8) + (DD[JD + 2] << 16) + (DD[JD + 3] << 24)
    }

    function UD(DD, JD, FD) {
      return DD[JD] === DD[FD] && DD[JD + 1] === DD[FD + 1] && DD[JD + 2] === DD[FD + 2] && DD[JD + 3] === DD[FD + 3]
    }

    function xD(DD, JD, FD, kD, sD) {
      return FD <= 60 ? (kD[sD] = FD - 1 << 2, sD += 1) : FD < 256 ? (kD[sD] = 240, kD[sD + 1] = FD - 1, sD += 2) : (kD[sD] = 244, kD[sD + 1] = FD - 1 & 255, kD[sD + 2] = FD - 1 >>> 8, sD += 3),
        function(DD, JD, FD, kD, sD) {
          var UD;
          for (UD = 0; UD < sD; UD++) FD[kD + UD] = DD[JD + UD]
        }(DD, JD, kD, sD, FD), sD + FD
    }

    function dD(DD, JD, FD, kD) {
      return kD < 12 && FD < 2048 ? (DD[JD] = 1 + (kD - 4 << 2) + (FD >>> 8 << 5), DD[JD + 1] = 255 & FD, JD + 2) : (DD[JD] = 2 + (kD - 1 << 2), DD[JD + 1] = 255 & FD, DD[JD + 2] = FD >>> 8, JD + 3)
    }

    function uD(DD, JD, FD, kD) {
      for (; kD >= 68;) JD = dD(DD, JD, FD, 64), kD -= 64;
      return kD > 64 && (JD = dD(DD, JD, FD, 60), kD -= 60), dD(DD, JD, FD, kD)
    }

    function pD(DD, JD, dD, pD, zD) {
      for (var jD = 1; 1 << jD <= dD && jD <= 14;) jD += 1;
      var tD = 32 - (jD -= 1);
      "undefined" === typeof FD[jD] && (FD[jD] = new Uint16Array(1 << jD));
      var eD, yD = FD[jD];
      for (eD = 0; eD < yD.length; eD++) yD[eD] = 0;
      var hD, rD, GD, BD, LD, SD, fD, nD, qD, ID, cD = JD + dD,
        CD = JD,
        ZD = JD,
        VD = !0;
      if (dD >= 15)
        for (hD = cD - 15, GD = kD(sD(DD, JD += 1), tD); VD;) {
          SD = 32, BD = JD;
          do {
            if (rD = GD, fD = SD >>> 5, SD += 1, BD = (JD = BD) + fD, JD > hD) {
              VD = !1;
              break
            }
            GD = kD(sD(DD, BD), tD), LD = CD + yD[rD], yD[rD] = JD - CD
          } while (!UD(DD, JD, LD));
          if (!VD) break;
          zD = xD(DD, ZD, JD - ZD, pD, zD);
          do {
            for (nD = JD, qD = 4; JD + qD < cD && DD[JD + qD] === DD[LD + qD];) qD += 1;
            if (JD += qD, zD = uD(pD, zD, nD - LD, qD), ZD = JD, JD >= hD) {
              VD = !1;
              break
            }
            yD[kD(sD(DD, JD - 1), tD)] = JD - 1 - CD, LD = CD + yD[ID = kD(sD(DD, JD), tD)], yD[ID] = JD - CD
          } while (UD(DD, JD, LD));
          if (!VD) break;
          GD = kD(sD(DD, JD += 1), tD)
        }
      return ZD < cD && (zD = xD(DD, ZD, cD - ZD, pD, zD)), zD
    }

    function zD(DD) {
      this.array = DD
    }
    zD.prototype.maxCompressedLength = function() {
      var DD = this.array.length;
      return 32 + DD + Math.floor(DD / 6)
    }, zD.prototype.compressToBuffer = function(DD) {
      var JD, FD = this.array,
        kD = FD.length,
        sD = 0,
        UD = 0;
      for (UD = function(DD, JD, FD) {
          do {
            JD[FD] = 127 & DD, (DD >>>= 7) > 0 && (JD[FD] += 128), FD += 1
          } while (DD > 0);
          return FD
        }(kD, DD, UD); sD < kD;) UD = pD(FD, sD, JD = Math.min(kD - sD, 65536), DD, UD), sD += JD;
      return UD
    }, JD.e = zD
  },
  42501: (DD, JD) => {
    var FD = [0, 255, 65535, 16777215, 4294967295];

    function kD(DD, JD, FD, kD, sD) {
      var UD;
      for (UD = 0; UD < sD; UD++) FD[kD + UD] = DD[JD + UD]
    }

    function sD(DD, JD, FD, kD) {
      var sD;
      for (sD = 0; sD < kD; sD++) DD[JD + sD] = DD[JD - FD + sD]
    }

    function UD(DD) {
      this.array = DD, this.pos = 0
    }
    UD.prototype.readUncompressedLength = function() {
      for (var DD, JD, FD = 0, kD = 0; kD < 32 && this.pos < this.array.length;) {
        if (DD = this.array[this.pos], this.pos += 1, (JD = 127 & DD) << kD >>> kD !== JD) return -1;
        if (FD |= JD << kD, DD < 128) return FD;
        kD += 7
      }
      return -1
    }, UD.prototype.uncompressToBuffer = function(DD) {
      for (var JD, UD, xD, dD, uD = this.array, pD = uD.length, zD = this.pos, jD = 0; zD < uD.length;)
        if (JD = uD[zD], zD += 1, 0 === (3 & JD)) {
          if ((UD = 1 + (JD >>> 2)) > 60) {
            if (zD + 3 >= pD) return !1;
            xD = UD - 60, UD = 1 + ((UD = uD[zD] + (uD[zD + 1] << 8) + (uD[zD + 2] << 16) + (uD[zD + 3] << 24)) & FD[xD]), zD += xD
          }
          if (zD + UD > pD) return !1;
          kD(uD, zD, DD, jD, UD), zD += UD, jD += UD
        } else {
          switch (3 & JD) {
            case 1:
              UD = 4 + (JD >>> 2 & 7), dD = uD[zD] + (JD >>> 5 << 8), zD += 1;
              break;
            case 2:
              if (zD + 1 >= pD) return !1;
              UD = 1 + (JD >>> 2), dD = uD[zD] + (uD[zD + 1] << 8), zD += 2;
              break;
            case 3:
              if (zD + 3 >= pD) return !1;
              UD = 1 + (JD >>> 2), dD = uD[zD] + (uD[zD + 1] << 8) + (uD[zD + 2] << 16) + (uD[zD + 3] << 24), zD += 4
          }
          if (0 === dD || dD > jD) return !1;
          sD(DD, jD, dD, UD), jD += UD
        } return !0
    }, JD.c = UD
  },
  41146: DD => {
    DD.exports = function(DD, JD, FD, kD) {
      var sD = self || window;
      try {
        try {
          var UD;
          try {
            UD = new sD.Blob([DD])
          } catch (pD) {
            (UD = new(sD.BlobBuilder || sD.WebKitBlobBuilder || sD.MozBlobBuilder || sD.MSBlobBuilder)).append(DD), UD = UD.getBlob()
          }
          var xD = sD.URL || sD.webkitURL,
            dD = xD.createObjectURL(UD),
            uD = new sD[JD](dD, FD);
          return xD.revokeObjectURL(dD), uD
        } catch (pD) {
          return new sD[JD]("data:application/javascript,".concat(encodeURIComponent(DD)), FD)
        }
      } catch (pD) {
        if (!kD) throw Error("Inline worker is not supported");
        return new sD[JD](kD, FD)
      }
    }
  },
  42647: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      e: () => sD,
      g: () => pD,
      i: () => eD,
      m: () => xD,
      o: () => yD
    });
    var kD = FD(42655);
    const sD = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      UD = [-1, 1, 2, 3, 4, 5, 6, 8],
      xD = DD => {
        if (!DD || DD.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const JD = new kD.d(DD),
          FD = dD(JD),
          {
            frequencyIndex: sD,
            sampleRate: xD
          } = uD(JD),
          pD = JD.readBits(4);
        let zD = null;
        pD >= 1 && pD <= 7 && (zD = UD[pD]);
        let jD = FD,
          tD = !1,
          eD = xD;
        if (5 === FD || 29 === FD) tD = 29 === FD, eD = uD(JD).sampleRate, jD = dD(JD), 22 === jD && JD.skipBits(4);
        else
          for (; JD.getBitsLeft() > 15;) {
            const DD = JD.pos;
            if (695 === JD.readBits(11)) {
              5 === dD(JD) && JD.readBits(1) && (eD = uD(JD).sampleRate, JD.getBitsLeft() > 11 && 1352 === JD.readBits(11) && (tD = !!JD.readBits(1)));
              break
            }
            JD.pos = DD + 1
          }
        return null !== zD && zD > 1 && (tD = !1), {
          objectType: FD,
          coreObjectType: jD,
          frequencyIndex: sD,
          channelConfiguration: pD,
          outputSampleRate: eD,
          outputNumberOfChannels: tD && 1 === zD ? 2 : zD
        }
      },
      dD = DD => {
        const JD = DD.readBits(5);
        return 31 === JD ? 32 + DD.readBits(6) : JD
      },
      uD = DD => {
        const JD = DD.readBits(4);
        return 15 === JD ? {
          frequencyIndex: JD,
          sampleRate: DD.readBits(24)
        } : {
          frequencyIndex: JD,
          sampleRate: JD < sD.length ? sD[JD] : null
        }
      },
      pD = DD => {
        const JD = 5 === DD.objectType || 29 === DD.objectType,
          FD = 29 === DD.objectType,
          sD = JD ? DD.outputSampleRate / 2 : DD.outputSampleRate,
          xD = FD ? 1 : DD.outputNumberOfChannels,
          dD = UD.indexOf(xD);
        if (-1 === dD) throw new TypeError(`Unsupported number of channels: ${DD.outputNumberOfChannels}`);
        let uD = 16;
        DD.objectType >= 32 && (uD += 6), 15 === tD(sD) && (uD += 24), JD && (uD += 9, 15 === tD(DD.outputSampleRate) && (uD += 24));
        const pD = Math.ceil(uD / 8),
          eD = new Uint8Array(pD),
          yD = new kD.d(eD);
        return zD(yD, DD.objectType), jD(yD, sD), yD.writeBits(4, dD), JD && (jD(yD, DD.outputSampleRate), zD(yD, 2)), yD.writeBits(3, 0), eD
      },
      zD = (DD, JD) => {
        JD < 32 ? DD.writeBits(5, JD) : (DD.writeBits(5, 31), DD.writeBits(6, JD - 32))
      },
      jD = (DD, JD) => {
        const FD = tD(JD);
        DD.writeBits(4, FD), 15 === FD && DD.writeBits(24, JD)
      },
      tD = DD => {
        const JD = sD.indexOf(DD);
        return -1 === JD ? 15 : JD
      },
      eD = DD => {
        const JD = new Uint8Array(7),
          FD = new kD.d(JD),
          {
            coreObjectType: sD,
            frequencyIndex: UD,
            channelConfiguration: xD
          } = DD,
          dD = sD - 1;
        return FD.writeBits(12, 4095), FD.writeBits(1, 0), FD.writeBits(2, 0), FD.writeBits(1, 1), FD.writeBits(2, dD), FD.writeBits(4, UD), FD.writeBits(1, 0), FD.writeBits(3, xD), FD.writeBits(1, 0), FD.writeBits(1, 0), FD.writeBits(1, 0), FD.writeBits(1, 0), FD.skipBits(13), FD.writeBits(11, 2047), FD.writeBits(2, 0), {
          header: JD,
          bitstream: FD
        }
      },
      yD = (DD, JD) => {
        DD.pos = 30, DD.writeBits(13, JD)
      }
  },
  42655: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD
    });
    class kD {
      constructor(DD) {
        this.bytes = DD, this.pos = 0
      }
      seekToByte(DD) {
        this.pos = 8 * DD
      }
      readBit() {
        const DD = Math.floor(this.pos / 8),
          JD = this.bytes[DD] ?? 0,
          FD = 7 - (7 & this.pos),
          kD = (JD & 1 << FD) >> FD;
        return this.pos++, kD
      }
      readBits(DD) {
        if (1 === DD) return this.readBit();
        let JD = 0;
        for (let FD = 0; FD < DD; FD++) JD <<= 1, JD |= this.readBit();
        return JD
      }
      writeBits(DD, JD) {
        const FD = this.pos + DD;
        for (let kD = this.pos; kD < FD; kD++) {
          const DD = Math.floor(kD / 8);
          let sD = this.bytes[DD];
          const UD = 7 - (7 & kD);
          sD &= ~(1 << UD), sD |= (JD & 1 << FD - kD - 1) >> FD - kD - 1 << UD, this.bytes[DD] = sD
        }
        this.pos = FD
      }
      copyBits(DD, JD) {
        let FD = 0;
        for (; FD < DD - 7; FD += 8) this.writeBits(8, JD.readBits(8));
        const kD = DD - FD;
        kD > 0 && this.writeBits(kD, JD.readBits(kD))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const DD = this.pos / 8,
          JD = this.bytes[DD] ?? 0;
        return this.pos += 8, JD
      }
      skipBits(DD) {
        this.pos += DD
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const DD = new kD(this.bytes);
        return DD.pos = this.pos, DD
      }
    }
  },
  42668: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => AD,
      g: () => uD,
      k: () => DJ,
      m: () => XD,
      n: () => pD,
      q: () => gD,
      u: () => yJ,
      v: () => GD,
      x: () => BD,
      B: () => wD,
      E: () => fD,
      H: () => MD,
      K: () => QD,
      N: () => oD,
      L: () => LD,
      R: () => ZD,
      V: () => yD,
      Z: () => CD,
      ab: () => RD,
      bb: () => tD,
      db: () => eD,
      gb: () => WD,
      kb: () => jJ,
      mb: () => FJ,
      nb: () => OD,
      pb: () => vD,
      tb: () => lD,
      xb: () => SD,
      yb: () => YD
    });
    var kD = FD(42662),
      sD = FD(42635),
      UD = FD(42676);
    const xD = [48e3, 44100, 32e3],
      dD = [24e3, 22050, 16e3];
    var uD, pD, zD = FD(42655),
      jD = FD(42679);
    ! function(DD) {
      DD[DD.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", DD[DD.SLICE_DPA = 2] = "SLICE_DPA", DD[DD.SLICE_DPB = 3] = "SLICE_DPB", DD[DD.SLICE_DPC = 4] = "SLICE_DPC", DD[DD.IDR = 5] = "IDR", DD[DD.SEI = 6] = "SEI", DD[DD.SPS = 7] = "SPS", DD[DD.PPS = 8] = "PPS", DD[DD.AUD = 9] = "AUD", DD[DD.SPS_EXT = 13] = "SPS_EXT"
    }(uD || (uD = {})),
    function(DD) {
      DD[DD.RASL_N = 8] = "RASL_N", DD[DD.RASL_R = 9] = "RASL_R", DD[DD.BLA_W_LP = 16] = "BLA_W_LP", DD[DD.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", DD[DD.VPS_NUT = 32] = "VPS_NUT", DD[DD.SPS_NUT = 33] = "SPS_NUT", DD[DD.PPS_NUT = 34] = "PPS_NUT", DD[DD.AUD_NUT = 35] = "AUD_NUT", DD[DD.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", DD[DD.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(pD || (pD = {}));
    const tD = function*(DD) {
        let JD = 0,
          FD = -1;
        for (; JD < DD.length - 2;) {
          const kD = DD.indexOf(0, JD);
          if (-1 === kD || kD >= DD.length - 2) break;
          JD = kD;
          let sD = 0;
          JD + 3 < DD.length && 0 === DD[JD + 1] && 0 === DD[JD + 2] && 1 === DD[JD + 3] ? sD = 4 : 0 === DD[JD + 1] && 1 === DD[JD + 2] && (sD = 3), 0 !== sD ? (-1 !== FD && JD > FD && (yield {
            offset: FD,
            length: JD - FD
          }), FD = JD + sD, JD = FD) : JD++
        } - 1 !== FD && FD < DD.length && (yield {
          offset: FD,
          length: DD.length - FD
        })
      },
      eD = function*(DD, JD) {
        let FD = 0;
        const kD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
        for (; FD + JD <= DD.length;) {
          let DD;
          1 === JD ? DD = kD.getUint8(FD) : 2 === JD ? DD = kD.getUint16(FD, !1) : 3 === JD ? DD = (0, sD.pb)(kD, FD, !1) : ((0, sD.N)(4 === JD), DD = kD.getUint32(FD, !1)), FD += JD, yield {
            offset: FD,
            length: DD
          }, FD += DD
        }
      },
      yD = DD => 31 & DD,
      hD = DD => {
        const JD = [],
          FD = DD.length;
        for (let kD = 0; kD < FD; kD++) kD + 2 < FD && 0 === DD[kD] && 0 === DD[kD + 1] && 3 === DD[kD + 2] ? (JD.push(0, 0), kD += 2) : JD.push(DD[kD]);
        return new Uint8Array(JD)
      },
      rD = new Uint8Array([0, 0, 0, 1]),
      GD = DD => {
        const JD = DD.reduce(((DD, JD) => DD + rD.byteLength + JD.byteLength), 0),
          FD = new Uint8Array(JD);
        let kD = 0;
        for (const sD of DD) FD.set(rD, kD), kD += rD.byteLength, FD.set(sD, kD), kD += sD.byteLength;
        return FD
      },
      BD = (DD, JD) => {
        const FD = DD.reduce(((DD, FD) => DD + JD + FD.byteLength), 0),
          kD = new Uint8Array(FD);
        let UD = 0;
        for (const xD of DD) {
          const DD = new DataView(kD.buffer, kD.byteOffset, kD.byteLength);
          switch (JD) {
            case 1:
              DD.setUint8(UD, xD.byteLength);
              break;
            case 2:
              DD.setUint16(UD, xD.byteLength, !1);
              break;
            case 3:
              (0, sD.Vc)(DD, UD, xD.byteLength, !1);
              break;
            case 4:
              DD.setUint32(UD, xD.byteLength, !1)
          }
          UD += JD, kD.set(xD, UD), UD += xD.byteLength
        }
        return kD
      },
      LD = DD => {
        try {
          const JD = [],
            FD = [],
            kD = [];
          for (const sD of tD(DD)) {
            const UD = DD.subarray(sD.offset, sD.offset + sD.length),
              xD = yD(UD[0]);
            xD === uD.SPS ? JD.push(UD) : xD === uD.PPS ? FD.push(UD) : xD === uD.SPS_EXT && kD.push(UD)
          }
          if (0 === JD.length) return null;
          if (0 === FD.length) return null;
          const UD = JD[0],
            xD = qD(UD);
          (0, sD.N)(null !== xD);
          const dD = 100 === xD.profileIdc || 110 === xD.profileIdc || 122 === xD.profileIdc || 144 === xD.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: xD.profileIdc,
            profileCompatibility: xD.constraintFlags,
            avcLevelIndication: xD.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: JD,
            pictureParameterSets: FD,
            chromaFormat: dD ? xD.chromaFormatIdc : null,
            bitDepthLumaMinus8: dD ? xD.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: dD ? xD.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: dD ? kD : null
          }
        } catch (JD) {
          return UD.c._error("Error building AVC Decoder Configuration Record:", JD), null
        }
      },
      SD = DD => {
        const JD = [];
        JD.push(DD.configurationVersion), JD.push(DD.avcProfileIndication), JD.push(DD.profileCompatibility), JD.push(DD.avcLevelIndication), JD.push(252 | 3 & DD.lengthSizeMinusOne), JD.push(224 | 31 & DD.sequenceParameterSets.length);
        for (const FD of DD.sequenceParameterSets) {
          const DD = FD.byteLength;
          JD.push(DD >> 8), JD.push(255 & DD);
          for (let kD = 0; kD < DD; kD++) JD.push(FD[kD])
        }
        JD.push(DD.pictureParameterSets.length);
        for (const FD of DD.pictureParameterSets) {
          const DD = FD.byteLength;
          JD.push(DD >> 8), JD.push(255 & DD);
          for (let kD = 0; kD < DD; kD++) JD.push(FD[kD])
        }
        if ((100 === DD.avcProfileIndication || 110 === DD.avcProfileIndication || 122 === DD.avcProfileIndication || 144 === DD.avcProfileIndication) && null !== DD.chromaFormat) {
          (0, sD.N)(null !== DD.bitDepthLumaMinus8), (0, sD.N)(null !== DD.bitDepthChromaMinus8), (0, sD.N)(null !== DD.sequenceParameterSetExt), JD.push(252 | 3 & DD.chromaFormat), JD.push(248 | 7 & DD.bitDepthLumaMinus8), JD.push(248 | 7 & DD.bitDepthChromaMinus8), JD.push(DD.sequenceParameterSetExt.length);
          for (const FD of DD.sequenceParameterSetExt) {
            const DD = FD.byteLength;
            JD.push(DD >> 8), JD.push(255 & DD);
            for (let kD = 0; kD < DD; kD++) JD.push(FD[kD])
          }
        }
        return new Uint8Array(JD)
      },
      fD = DD => {
        try {
          const JD = (0, sD.id)(DD);
          let FD = 0;
          const kD = JD.getUint8(FD++),
            UD = JD.getUint8(FD++),
            xD = JD.getUint8(FD++),
            dD = JD.getUint8(FD++),
            uD = 3 & JD.getUint8(FD++),
            pD = 31 & JD.getUint8(FD++),
            zD = [];
          for (let sD = 0; sD < pD; sD++) {
            const kD = JD.getUint16(FD, !1);
            FD += 2, zD.push(DD.subarray(FD, FD + kD)), FD += kD
          }
          const jD = JD.getUint8(FD++),
            tD = [];
          for (let sD = 0; sD < jD; sD++) {
            const kD = JD.getUint16(FD, !1);
            FD += 2, tD.push(DD.subarray(FD, FD + kD)), FD += kD
          }
          const eD = {
            configurationVersion: kD,
            avcProfileIndication: UD,
            profileCompatibility: xD,
            avcLevelIndication: dD,
            lengthSizeMinusOne: uD,
            sequenceParameterSets: zD,
            pictureParameterSets: tD,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === UD || 110 === UD || 122 === UD || 144 === UD) && FD + 4 <= DD.length) {
            const kD = 3 & JD.getUint8(FD++),
              sD = 7 & JD.getUint8(FD++),
              UD = 7 & JD.getUint8(FD++),
              xD = JD.getUint8(FD++);
            eD.chromaFormat = kD, eD.bitDepthLumaMinus8 = sD, eD.bitDepthChromaMinus8 = UD;
            const dD = [];
            for (let uD = 0; uD < xD; uD++) {
              const kD = JD.getUint16(FD, !1);
              FD += 2, dD.push(DD.subarray(FD, FD + kD)), FD += kD
            }
            eD.sequenceParameterSetExt = dD
          }
          return eD
        } catch (JD) {
          return UD.c._error("Error deserializing AVC Decoder Configuration Record:", JD), null
        }
      },
      nD = {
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
      qD = DD => {
        try {
          const JD = hD(DD),
            FD = new zD.d(JD);
          FD.skipBits(1), FD.skipBits(2);
          if (7 !== FD.readBits(5)) return null;
          const UD = FD.readAlignedByte(),
            xD = FD.readAlignedByte(),
            dD = FD.readAlignedByte();
          (0, sD.zc)(FD);
          let uD = 1,
            pD = 0,
            jD = 0,
            tD = 0;
          if (100 === UD || 110 === UD || 122 === UD || 244 === UD || 44 === UD || 83 === UD || 86 === UD || 118 === UD || 128 === UD) {
            uD = (0, sD.zc)(FD), 3 === uD && (tD = FD.readBits(1)), pD = (0, sD.zc)(FD), jD = (0, sD.zc)(FD), FD.skipBits(1);
            if (FD.readBits(1))
              for (let DD = 0; DD < (3 !== uD ? 8 : 12); DD++) {
                if (FD.readBits(1)) {
                  const JD = DD < 6 ? 16 : 64;
                  let kD = 8,
                    UD = 8;
                  for (let DD = 0; DD < JD; DD++) {
                    if (0 !== UD) {
                      UD = (kD + (0, sD.Cc)(FD) + 256) % 256
                    }
                    kD = 0 === UD ? kD : UD
                  }
                }
              }
          }(0, sD.zc)(FD);
          const eD = (0, sD.zc)(FD);
          if (0 === eD)(0, sD.zc)(FD);
          else if (1 === eD) {
            FD.skipBits(1), (0, sD.Cc)(FD), (0, sD.Cc)(FD);
            const DD = (0, sD.zc)(FD);
            for (let JD = 0; JD < DD; JD++)(0, sD.Cc)(FD)
          }(0, sD.zc)(FD), FD.skipBits(1);
          const yD = (0, sD.zc)(FD),
            rD = (0, sD.zc)(FD),
            GD = 16 * (yD + 1),
            BD = 16 * (rD + 1);
          let LD = GD,
            SD = BD;
          const fD = FD.readBits(1);
          fD || FD.skipBits(1), FD.skipBits(1);
          if (FD.readBits(1)) {
            const DD = (0, sD.zc)(FD),
              JD = (0, sD.zc)(FD),
              kD = (0, sD.zc)(FD),
              UD = (0, sD.zc)(FD);
            let xD, dD;
            if (0 === (0 === tD ? uD : 0)) xD = 1, dD = 2 - fD;
            else {
              xD = 3 === uD ? 1 : 2, dD = (1 === uD ? 2 : 1) * (2 - fD)
            }
            LD -= xD * (DD + JD), SD -= dD * (kD + UD)
          }
          let qD = 2,
            cD = 2,
            CD = 2,
            ZD = 0,
            VD = {
              num: 1,
              den: 1
            },
            bD = null,
            TD = null,
            iD = null,
            mD = null;
          const KD = FD.pos;
          if (FD.readBits(1)) {
            if (FD.readBits(1)) {
              const DD = FD.readBits(8);
              if (255 === DD) VD = {
                num: FD.readBits(16),
                den: FD.readBits(16)
              };
              else {
                const JD = nD[DD];
                JD && (VD = JD)
              }
            }
            FD.readBits(1) && FD.skipBits(1);
            if (FD.readBits(1)) {
              FD.skipBits(3), ZD = FD.readBits(1);
              FD.readBits(1) && (qD = FD.readBits(8), cD = FD.readBits(8), CD = FD.readBits(8))
            }
            FD.readBits(1) && ((0, sD.zc)(FD), (0, sD.zc)(FD));
            FD.readBits(1) && (FD.skipBits(32), FD.skipBits(32), FD.skipBits(1));
            const DD = FD.readBits(1);
            DD && ID(FD);
            const JD = FD.readBits(1);
            JD && ID(FD), (DD || JD) && FD.skipBits(1), FD.skipBits(1), iD = FD.pos, mD = FD.readBits(1), mD && (FD.skipBits(1), (0, sD.zc)(FD), (0, sD.zc)(FD), (0, sD.zc)(FD), (0, sD.zc)(FD), bD = (0, sD.zc)(FD), TD = (0, sD.zc)(FD))
          }
          if (null === bD) {
            (0, sD.N)(null === TD);
            if (44 !== UD && 86 !== UD && 100 !== UD && 110 !== UD && 122 !== UD && 244 !== UD || !(16 & xD)) {
              const DD = yD + 1,
                JD = (2 - fD) * (rD + 1),
                FD = kD.f.find((DD => DD.level >= dD)) ?? (0, sD.gc)(kD.f),
                UD = Math.min(Math.floor(FD.maxDpbMbs / (DD * JD)), 16);
              bD = UD, TD = UD
            } else bD = 0, TD = 0
          }
          return (0, sD.N)(null !== TD), {
            emulationUnpreventedBytes: JD,
            profileIdc: UD,
            constraintFlags: xD,
            levelIdc: dD,
            frameMbsOnlyFlag: fD,
            chromaFormatIdc: uD,
            bitDepthLumaMinus8: pD,
            bitDepthChromaMinus8: jD,
            codedWidth: GD,
            codedHeight: BD,
            displayWidth: LD,
            displayHeight: SD,
            pixelAspectRatio: VD,
            colourPrimaries: qD,
            matrixCoefficients: CD,
            transferCharacteristics: cD,
            fullRangeFlag: ZD,
            numReorderFrames: bD,
            maxDecFrameBuffering: TD,
            vuiParametersFlagBitOffset: KD,
            bitstreamRestrictionFlagBitOffset: iD,
            bitstreamRestrictionFlag: mD
          }
        } catch (JD) {
          return UD.c._error("Error parsing AVC SPS:", JD), null
        }
      },
      ID = DD => {
        const JD = (0, sD.zc)(DD);
        DD.skipBits(4), DD.skipBits(4);
        for (let FD = 0; FD <= JD; FD++)(0, sD.zc)(DD), (0, sD.zc)(DD), DD.skipBits(1);
        DD.skipBits(5), DD.skipBits(5), DD.skipBits(5), DD.skipBits(5)
      },
      cD = (DD, JD) => {
        if (JD.description) {
          const FD = 3 & (0, sD.kd)(JD.description)[21];
          return eD(DD, FD + 1)
        }
        return tD(DD)
      },
      CD = DD => DD >> 1 & 63,
      ZD = DD => {
        try {
          const JD = [],
            FD = [],
            kD = [],
            xD = [];
          for (const sD of tD(DD)) {
            const UD = DD.subarray(sD.offset, sD.offset + sD.length),
              dD = CD(UD[0]);
            dD === pD.VPS_NUT ? JD.push(UD) : dD === pD.SPS_NUT ? FD.push(UD) : dD === pD.PPS_NUT ? kD.push(UD) : dD !== pD.PREFIX_SEI_NUT && dD !== pD.SUFFIX_SEI_NUT || xD.push(UD)
          }
          if (0 === FD.length || 0 === kD.length) return null;
          const dD = (DD => {
            try {
              const JD = new zD.d(hD(DD));
              JD.skipBits(16), JD.readBits(4);
              const FD = JD.readBits(3),
                kD = JD.readBits(1),
                {
                  general_profile_space: UD,
                  general_tier_flag: xD,
                  general_profile_idc: dD,
                  general_profile_compatibility_flags: uD,
                  general_constraint_indicator_flags: pD,
                  general_level_idc: jD
                } = VD(JD, FD);
              (0, sD.zc)(JD);
              const tD = (0, sD.zc)(JD);
              let eD = 0;
              3 === tD && (eD = JD.readBits(1));
              const yD = (0, sD.zc)(JD),
                rD = (0, sD.zc)(JD);
              let GD = yD,
                BD = rD;
              if (JD.readBits(1)) {
                const DD = (0, sD.zc)(JD),
                  FD = (0, sD.zc)(JD),
                  kD = (0, sD.zc)(JD),
                  UD = (0, sD.zc)(JD);
                let xD = 1,
                  dD = 1;
                const uD = 0 === eD ? tD : 0;
                1 === uD ? (xD = 2, dD = 2) : 2 === uD && (xD = 2, dD = 1), GD -= (DD + FD) * xD, BD -= (kD + UD) * dD
              }
              const LD = (0, sD.zc)(JD),
                SD = (0, sD.zc)(JD);
              (0, sD.zc)(JD);
              const fD = JD.readBits(1);
              let nD = 0;
              for (let DD = fD ? 0 : FD; DD <= FD; DD++)(0, sD.zc)(JD), nD = (0, sD.zc)(JD), (0, sD.zc)(JD);
              (0, sD.zc)(JD), (0, sD.zc)(JD), (0, sD.zc)(JD), (0, sD.zc)(JD), (0, sD.zc)(JD), (0, sD.zc)(JD), JD.readBits(1) && JD.readBits(1) && bD(JD), JD.skipBits(1), JD.skipBits(1), JD.readBits(1) && (JD.skipBits(4), JD.skipBits(4), (0, sD.zc)(JD), (0, sD.zc)(JD), JD.skipBits(1));
              const qD = (0, sD.zc)(JD);
              if (TD(JD, qD), JD.readBits(1)) {
                const DD = (0, sD.zc)(JD);
                for (let FD = 0; FD < DD; FD++)(0, sD.zc)(JD), JD.skipBits(1)
              }
              JD.skipBits(1), JD.skipBits(1);
              let ID = 2,
                cD = 2,
                CD = 2,
                ZD = 0,
                iD = 0,
                KD = {
                  num: 1,
                  den: 1
                };
              if (JD.readBits(1)) {
                const DD = mD(JD, FD);
                KD = DD.pixelAspectRatio, ID = DD.colourPrimaries, cD = DD.transferCharacteristics, CD = DD.matrixCoefficients, ZD = DD.fullRangeFlag, iD = DD.minSpatialSegmentationIdc
              }
              return {
                displayWidth: GD,
                displayHeight: BD,
                pixelAspectRatio: KD,
                colourPrimaries: ID,
                transferCharacteristics: cD,
                matrixCoefficients: CD,
                fullRangeFlag: ZD,
                maxDecFrameBuffering: nD + 1,
                spsMaxSubLayersMinus1: FD,
                spsTemporalIdNestingFlag: kD,
                generalProfileSpace: UD,
                generalTierFlag: xD,
                generalProfileIdc: dD,
                generalProfileCompatibilityFlags: uD,
                generalConstraintIndicatorFlags: pD,
                generalLevelIdc: jD,
                chromaFormatIdc: tD,
                bitDepthLumaMinus8: LD,
                bitDepthChromaMinus8: SD,
                minSpatialSegmentationIdc: iD
              }
            } catch (JD) {
              return UD.c._error("Error parsing HEVC SPS:", JD), null
            }
          })(FD[0]);
          if (!dD) return null;
          let uD = 0;
          if (kD.length > 0) {
            const DD = kD[0],
              JD = new zD.d(hD(DD));
            JD.skipBits(16), (0, sD.zc)(JD), (0, sD.zc)(JD), JD.skipBits(1), JD.skipBits(1), JD.skipBits(3), JD.skipBits(1), JD.skipBits(1), (0, sD.zc)(JD), (0, sD.zc)(JD), (0, sD.Cc)(JD), JD.skipBits(1), JD.skipBits(1), JD.readBits(1) && (0, sD.zc)(JD), (0, sD.Cc)(JD), (0, sD.Cc)(JD), JD.skipBits(1), JD.skipBits(1), JD.skipBits(1), JD.skipBits(1);
            const FD = JD.readBits(1),
              UD = JD.readBits(1);
            uD = FD || UD ? FD && !UD ? 2 : !FD && UD ? 3 : 0 : 0
          }
          const jD = [...JD.length ? [{
            arrayCompleteness: 1,
            nalUnitType: pD.VPS_NUT,
            nalUnits: JD
          }] : [], ...FD.length ? [{
            arrayCompleteness: 1,
            nalUnitType: pD.SPS_NUT,
            nalUnits: FD
          }] : [], ...kD.length ? [{
            arrayCompleteness: 1,
            nalUnitType: pD.PPS_NUT,
            nalUnits: kD
          }] : [], ...xD.length ? [{
            arrayCompleteness: 1,
            nalUnitType: CD(xD[0][0]),
            nalUnits: xD
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: dD.generalProfileSpace,
            generalTierFlag: dD.generalTierFlag,
            generalProfileIdc: dD.generalProfileIdc,
            generalProfileCompatibilityFlags: dD.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: dD.generalConstraintIndicatorFlags,
            generalLevelIdc: dD.generalLevelIdc,
            minSpatialSegmentationIdc: dD.minSpatialSegmentationIdc,
            parallelismType: uD,
            chromaFormatIdc: dD.chromaFormatIdc,
            bitDepthLumaMinus8: dD.bitDepthLumaMinus8,
            bitDepthChromaMinus8: dD.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: dD.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: dD.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: jD
          }
        } catch (JD) {
          return UD.c._error("Error building HEVC Decoder Configuration Record:", JD), null
        }
      },
      VD = (DD, JD) => {
        const FD = DD.readBits(2),
          kD = DD.readBits(1),
          sD = DD.readBits(5);
        let UD = 0;
        for (let zD = 0; zD < 32; zD++) UD = UD << 1 | DD.readBits(1);
        const xD = new Uint8Array(6);
        for (let zD = 0; zD < 6; zD++) xD[zD] = DD.readBits(8);
        const dD = DD.readBits(8),
          uD = [],
          pD = [];
        for (let zD = 0; zD < JD; zD++) uD.push(DD.readBits(1)), pD.push(DD.readBits(1));
        if (JD > 0)
          for (let zD = JD; zD < 8; zD++) DD.skipBits(2);
        for (let zD = 0; zD < JD; zD++) uD[zD] && DD.skipBits(88), pD[zD] && DD.skipBits(8);
        return {
          general_profile_space: FD,
          general_tier_flag: kD,
          general_profile_idc: sD,
          general_profile_compatibility_flags: UD,
          general_constraint_indicator_flags: xD,
          general_level_idc: dD
        }
      },
      bD = DD => {
        for (let JD = 0; JD < 4; JD++)
          for (let FD = 0; FD < (3 === JD ? 2 : 6); FD++) {
            if (DD.readBits(1)) {
              const FD = Math.min(64, 1 << 4 + (JD << 1));
              JD > 1 && (0, sD.Cc)(DD);
              for (let JD = 0; JD < FD; JD++)(0, sD.Cc)(DD)
            } else(0, sD.zc)(DD)
          }
      },
      TD = (DD, JD) => {
        const FD = [];
        for (let kD = 0; kD < JD; kD++) FD[kD] = iD(DD, kD, JD, FD)
      },
      iD = (DD, JD, FD, kD) => {
        let UD = 0,
          xD = 0,
          dD = 0;
        if (0 !== JD && (xD = DD.readBits(1)), xD) {
          if (JD === FD) {
            dD = JD - ((0, sD.zc)(DD) + 1)
          } else dD = JD - 1;
          DD.readBits(1), (0, sD.zc)(DD);
          const xD = kD[dD] ?? 0;
          for (let JD = 0; JD <= xD; JD++) {
            DD.readBits(1) || DD.readBits(1)
          }
          UD = kD[dD]
        } else {
          const JD = (0, sD.zc)(DD),
            FD = (0, sD.zc)(DD);
          for (let kD = 0; kD < JD; kD++)(0, sD.zc)(DD), DD.readBits(1);
          for (let kD = 0; kD < FD; kD++)(0, sD.zc)(DD), DD.readBits(1);
          UD = JD + FD
        }
        return UD
      },
      mD = (DD, JD) => {
        let FD = 2,
          kD = 2,
          UD = 2,
          xD = 0,
          dD = 0,
          uD = {
            num: 1,
            den: 1
          };
        if (DD.readBits(1)) {
          const JD = DD.readBits(8);
          if (255 === JD) uD = {
            num: DD.readBits(16),
            den: DD.readBits(16)
          };
          else {
            const DD = nD[JD];
            DD && (uD = DD)
          }
        }
        return DD.readBits(1) && DD.readBits(1), DD.readBits(1) && (DD.readBits(3), xD = DD.readBits(1), DD.readBits(1) && (FD = DD.readBits(8), kD = DD.readBits(8), UD = DD.readBits(8))), DD.readBits(1) && ((0, sD.zc)(DD), (0, sD.zc)(DD)), DD.readBits(1), DD.readBits(1), DD.readBits(1), DD.readBits(1) && ((0, sD.zc)(DD), (0, sD.zc)(DD), (0, sD.zc)(DD), (0, sD.zc)(DD)), DD.readBits(1) && (DD.readBits(32), DD.readBits(32), DD.readBits(1) && (0, sD.zc)(DD), DD.readBits(1) && KD(DD, !0, JD)), DD.readBits(1) && (DD.readBits(1), DD.readBits(1), DD.readBits(1), dD = (0, sD.zc)(DD), (0, sD.zc)(DD), (0, sD.zc)(DD), (0, sD.zc)(DD), (0, sD.zc)(DD)), {
          pixelAspectRatio: uD,
          colourPrimaries: FD,
          transferCharacteristics: kD,
          matrixCoefficients: UD,
          fullRangeFlag: xD,
          minSpatialSegmentationIdc: dD
        }
      },
      KD = (DD, JD, FD) => {
        let kD = !1,
          UD = !1,
          xD = !1;
        JD && (kD = 1 === DD.readBits(1), UD = 1 === DD.readBits(1), (kD || UD) && (xD = 1 === DD.readBits(1), xD && (DD.readBits(8), DD.readBits(5), DD.readBits(1), DD.readBits(5)), DD.readBits(4), DD.readBits(4), xD && DD.readBits(4), DD.readBits(5), DD.readBits(5), DD.readBits(5)));
        for (let dD = 0; dD <= FD; dD++) {
          let JD = !0;
          1 === DD.readBits(1) || (JD = 1 === DD.readBits(1));
          let FD = !1;
          JD ? (0, sD.zc)(DD) : FD = 1 === DD.readBits(1);
          let dD = 1;
          if (!FD) {
            dD = (0, sD.zc)(DD) + 1
          }
          kD && ED(DD, dD, xD), UD && ED(DD, dD, xD)
        }
      },
      ED = (DD, JD, FD) => {
        for (let kD = 0; kD < JD; kD++)(0, sD.zc)(DD), (0, sD.zc)(DD), FD && ((0, sD.zc)(DD), (0, sD.zc)(DD)), DD.readBits(1)
      },
      YD = DD => {
        const JD = [];
        JD.push(DD.configurationVersion), JD.push((3 & DD.generalProfileSpace) << 6 | (1 & DD.generalTierFlag) << 5 | 31 & DD.generalProfileIdc), JD.push(DD.generalProfileCompatibilityFlags >>> 24 & 255), JD.push(DD.generalProfileCompatibilityFlags >>> 16 & 255), JD.push(DD.generalProfileCompatibilityFlags >>> 8 & 255), JD.push(255 & DD.generalProfileCompatibilityFlags), JD.push(...DD.generalConstraintIndicatorFlags), JD.push(255 & DD.generalLevelIdc), JD.push(240 | DD.minSpatialSegmentationIdc >> 8 & 15), JD.push(255 & DD.minSpatialSegmentationIdc), JD.push(252 | 3 & DD.parallelismType), JD.push(252 | 3 & DD.chromaFormatIdc), JD.push(248 | 7 & DD.bitDepthLumaMinus8), JD.push(248 | 7 & DD.bitDepthChromaMinus8), JD.push(DD.avgFrameRate >> 8 & 255), JD.push(255 & DD.avgFrameRate), JD.push((3 & DD.constantFrameRate) << 6 | (7 & DD.numTemporalLayers) << 3 | (1 & DD.temporalIdNested) << 2 | 3 & DD.lengthSizeMinusOne), JD.push(255 & DD.arrays.length);
        for (const FD of DD.arrays) {
          JD.push((1 & FD.arrayCompleteness) << 7 | 63 & FD.nalUnitType), JD.push(FD.nalUnits.length >> 8 & 255), JD.push(255 & FD.nalUnits.length);
          for (const DD of FD.nalUnits) {
            JD.push(DD.length >> 8 & 255), JD.push(255 & DD.length);
            for (let FD = 0; FD < DD.length; FD++) JD.push(DD[FD])
          }
        }
        return new Uint8Array(JD)
      },
      MD = DD => {
        try {
          const JD = (0, sD.id)(DD);
          let FD = 0;
          const kD = JD.getUint8(FD++),
            UD = JD.getUint8(FD++),
            xD = UD >> 6 & 3,
            dD = UD >> 5 & 1,
            uD = 31 & UD,
            pD = JD.getUint32(FD, !1);
          FD += 4;
          const zD = DD.subarray(FD, FD + 6);
          FD += 6;
          const jD = JD.getUint8(FD++),
            tD = (15 & JD.getUint8(FD++)) << 8 | JD.getUint8(FD++),
            eD = 3 & JD.getUint8(FD++),
            yD = 3 & JD.getUint8(FD++),
            hD = 7 & JD.getUint8(FD++),
            rD = 7 & JD.getUint8(FD++),
            GD = JD.getUint16(FD, !1);
          FD += 2;
          const BD = JD.getUint8(FD++),
            LD = BD >> 6 & 3,
            SD = BD >> 3 & 7,
            fD = BD >> 2 & 1,
            nD = 3 & BD,
            qD = JD.getUint8(FD++),
            ID = [];
          for (let sD = 0; sD < qD; sD++) {
            const kD = JD.getUint8(FD++),
              sD = kD >> 7 & 1,
              UD = 63 & kD,
              xD = JD.getUint16(FD, !1);
            FD += 2;
            const dD = [];
            for (let uD = 0; uD < xD; uD++) {
              const kD = JD.getUint16(FD, !1);
              FD += 2, dD.push(DD.subarray(FD, FD + kD)), FD += kD
            }
            ID.push({
              arrayCompleteness: sD,
              nalUnitType: UD,
              nalUnits: dD
            })
          }
          return {
            configurationVersion: kD,
            generalProfileSpace: xD,
            generalTierFlag: dD,
            generalProfileIdc: uD,
            generalProfileCompatibilityFlags: pD,
            generalConstraintIndicatorFlags: zD,
            generalLevelIdc: jD,
            minSpatialSegmentationIdc: tD,
            parallelismType: eD,
            chromaFormatIdc: yD,
            bitDepthLumaMinus8: hD,
            bitDepthChromaMinus8: rD,
            avgFrameRate: GD,
            constantFrameRate: LD,
            numTemporalLayers: SD,
            temporalIdNested: fD,
            lengthSizeMinusOne: nD,
            arrays: ID
          }
        } catch (JD) {
          return UD.c._error("Error deserializing HEVC Decoder Configuration Record:", JD), null
        }
      };
    var ND;
    ! function(DD) {
      DD[DD.audAllowed = 0] = "audAllowed", DD[DD.beforeFirstVcl = 1] = "beforeFirstVcl", DD[DD.afterFirstVcl = 2] = "afterFirstVcl", DD[DD.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", DD[DD.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(ND || (ND = {}));
    const aD = {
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
      RD = DD => {
        const JD = new zD.d(DD);
        if (2 !== JD.readBits(2)) return null;
        const FD = JD.readBits(1),
          UD = (JD.readBits(1) << 1) + FD;
        3 === UD && JD.skipBits(1);
        if (1 === JD.readBits(1)) return null;
        if (0 !== JD.readBits(1)) return null;
        JD.skipBits(2);
        if (4817730 !== JD.readBits(24)) return null;
        let xD = 8;
        if (UD >= 2) {
          xD = JD.readBits(1) ? 12 : 10
        }
        const dD = JD.readBits(3);
        let uD = 0,
          pD = 0;
        if (7 !== dD) {
          if (pD = JD.readBits(1), 1 === UD || 3 === UD) {
            const DD = JD.readBits(1),
              FD = JD.readBits(1);
            uD = DD || FD ? DD && !FD ? 2 : 1 : 3, JD.skipBits(1)
          } else uD = 1
        } else uD = 3, pD = 1;
        const jD = (JD.readBits(16) + 1) * (JD.readBits(16) + 1);
        let tD = (0, sD.gc)(kD.s).level;
        for (const sD of kD.s)
          if (jD <= sD.maxPictureSize) {
            tD = sD.level;
            break
          } const eD = aD[dD];
        return {
          profile: UD,
          level: tD,
          bitDepth: xD,
          chromaSubsampling: uD,
          videoFullRangeFlag: pD,
          colourPrimaries: eD?.colourPrimaries ?? 2,
          transferCharacteristics: eD?.transferCharacteristics ?? 2,
          matrixCoefficients: eD?.matrixCoefficients ?? 2
        }
      },
      HD = function*(DD) {
        const JD = new zD.d(DD),
          FD = () => {
            let DD = 0;
            for (let FD = 0; FD < 8; FD++) {
              const kD = JD.readAlignedByte();
              if (DD += (127 & kD) * 2 ** (7 * FD), !(128 & kD)) break;
              if (7 === FD && 128 & kD) return null
            }
            return DD > 2 ** 32 - 1 ? null : DD
          };
        for (; JD.getBitsLeft() >= 8;) {
          JD.skipBits(1);
          const kD = JD.readBits(4),
            UD = JD.readBits(1),
            xD = JD.readBits(1);
          let dD;
          if (JD.skipBits(1), UD && JD.skipBits(8), xD) {
            const DD = FD();
            if (null === DD) return;
            dD = DD
          } else dD = Math.floor(JD.getBitsLeft() / 8);
          (0, sD.N)(JD.pos % 8 === 0), yield {
            type: kD,
            data: DD.subarray(JD.pos / 8, JD.pos / 8 + dD)
          }, JD.skipBits(8 * dD)
        }
      },
      oD = DD => {
        for (const {
            type: JD,
            data: FD
          }
          of HD(DD)) {
          if (1 !== JD) continue;
          const DD = new zD.d(FD),
            kD = DD.readBits(3),
            sD = (DD.readBits(1), DD.readBits(1));
          let UD = 0,
            xD = 0,
            dD = 0;
          if (sD) UD = DD.readBits(5);
          else {
            let JD = 0;
            if (DD.readBits(1)) {
              DD.skipBits(32), DD.skipBits(32);
              if (DD.readBits(1)) {
                let JD = 0;
                for (; JD < 32 && !DD.readBits(1);) JD++;
                JD < 32 && DD.skipBits(JD)
              }
              JD = DD.readBits(1), JD && (dD = DD.readBits(5), DD.skipBits(32), DD.skipBits(5), DD.skipBits(5))
            }
            const FD = DD.readBits(1),
              kD = DD.readBits(5);
            for (let sD = 0; sD <= kD; sD++) {
              DD.skipBits(12);
              const kD = DD.readBits(5);
              if (0 === sD && (UD = kD), kD > 7) {
                const JD = DD.readBits(1);
                0 === sD && (xD = JD)
              }
              if (JD) {
                if (DD.readBits(1)) {
                  const JD = dD + 1;
                  DD.skipBits(JD), DD.skipBits(JD), DD.skipBits(1)
                }
              }
              if (FD) {
                DD.readBits(1) && DD.skipBits(4)
              }
            }
          }
          const uD = DD.readBits(4),
            pD = DD.readBits(4),
            jD = uD + 1;
          DD.skipBits(jD);
          const tD = pD + 1;
          DD.skipBits(tD);
          let eD = 0;
          if (eD = sD ? 0 : DD.readBits(1), eD && (DD.skipBits(4), DD.skipBits(3)), DD.skipBits(1), DD.skipBits(1), DD.skipBits(1), !sD) {
            DD.skipBits(1), DD.skipBits(1), DD.skipBits(1), DD.skipBits(1);
            const JD = DD.readBits(1);
            JD && (DD.skipBits(1), DD.skipBits(1));
            let FD = 0;
            if (FD = DD.readBits(1) ? 2 : DD.readBits(1), FD > 0) {
              DD.readBits(1) || DD.skipBits(1)
            }
            JD && DD.skipBits(3)
          }
          DD.skipBits(1), DD.skipBits(1), DD.skipBits(1);
          const yD = DD.readBits(1);
          let hD = 8;
          if (2 === kD && yD) {
            hD = DD.readBits(1) ? 12 : 10
          } else kD <= 2 && (hD = yD ? 10 : 8);
          let rD = 0;
          1 !== kD && (rD = DD.readBits(1));
          let GD = 2,
            BD = 2,
            LD = 2;
          DD.readBits(1) && (GD = DD.readBits(8), BD = DD.readBits(8), LD = DD.readBits(8));
          let SD = 0,
            fD = 1,
            nD = 1,
            qD = 0;
          return rD ? SD = DD.readBits(1) : 1 === GD && 13 === BD && 0 === LD ? (SD = 1, fD = 0, nD = 0) : (SD = DD.readBits(1), 0 === kD ? (fD = 1, nD = 1) : 1 === kD ? (fD = 0, nD = 0) : 12 === hD ? (fD = DD.readBits(1), nD = fD ? DD.readBits(1) : 0) : (fD = 1, nD = 0), fD && nD && (qD = DD.readBits(2))), {
            profile: kD,
            level: UD,
            tier: xD,
            bitDepth: hD,
            monochrome: rD,
            chromaSubsamplingX: fD,
            chromaSubsamplingY: nD,
            chromaSamplePosition: qD,
            videoFullRangeFlag: SD,
            colourPrimaries: GD,
            transferCharacteristics: BD,
            matrixCoefficients: LD
          }
        }
        return null
      },
      gD = DD => 2 !== DD.colourPrimaries || 2 !== DD.transferCharacteristics || 2 !== DD.matrixCoefficients,
      vD = DD => {
        const JD = (0, sD.id)(DD),
          FD = JD.getUint8(9),
          kD = JD.getUint16(10, !0),
          UD = JD.getUint32(12, !0),
          xD = JD.getInt16(16, !0),
          dD = JD.getUint8(18);
        let uD = null;
        return dD && (uD = DD.subarray(19, 21 + FD)), {
          outputChannelCount: FD,
          preSkip: kD,
          inputSampleRate: UD,
          outputGain: xD,
          channelMappingFamily: dD,
          channelMappingTable: uD
        }
      },
      PD = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      lD = DD => {
        const JD = DD[0] >> 3,
          FD = 3 & DD[0];
        let kD;
        return kD = 0 === FD ? 1 : 1 === FD || 2 === FD ? 2 : 63 & DD[1], {
          durationInSamples: PD[JD] * kD
        }
      },
      OD = DD => {
        if (DD.length < 7) throw new Error("Setup header is too short.");
        if (5 !== DD[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...DD.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const JD = DD.length,
          FD = new Uint8Array(JD);
        for (let zD = 0; zD < JD; zD++) FD[zD] = DD[JD - 1 - zD];
        const kD = new zD.d(FD);
        let sD = 0;
        for (; kD.getBitsLeft() > 97;)
          if (1 === kD.readBits(1)) {
            sD = kD.pos;
            break
          } if (0 === sD) throw new Error("Invalid Setup header: framing bit not found.");
        let UD = 0,
          xD = !1,
          dD = 0;
        for (; kD.getBitsLeft() >= 97;) {
          const DD = kD.pos,
            JD = kD.readBits(8),
            FD = kD.readBits(16),
            sD = kD.readBits(16);
          if (JD > 63 || 0 !== FD || 0 !== sD) {
            kD.pos = DD;
            break
          }
          if (kD.skipBits(1), UD++, UD > 64) break;
          kD.clone().readBits(6) + 1 === UD && (xD = !0, dD = UD)
        }
        if (!xD) throw new Error("Invalid Setup header: mode header not found.");
        if (dD > 63) throw new Error(`Unsupported mode count: ${dD}.`);
        const uD = dD;
        kD.pos = 0, kD.skipBits(sD);
        const pD = Array(uD).fill(0);
        for (let zD = uD - 1; zD >= 0; zD--) kD.skipBits(40), pD[zD] = kD.readBits(1);
        return {
          modeBlockflags: pD
        }
      },
      QD = (DD, JD, FD) => {
        switch (DD) {
          case "avc":
            for (const DD of ((DD, JD) => {
                if (JD.description) {
                  const FD = 3 & (0, sD.kd)(JD.description)[4];
                  return eD(DD, FD + 1)
                }
                return tD(DD)
              })(FD, JD)) {
              const JD = FD[DD.offset],
                kD = yD(JD);
              if (kD >= uD.NON_IDR_SLICE && kD <= uD.SLICE_DPC) return "delta";
              if (kD === uD.IDR) return "key";
              if (kD === uD.SEI && !(0, sD.xb)()) {
                const JD = FD.subarray(DD.offset, DD.offset + DD.length),
                  kD = hD(JD);
                let UD = 1;
                do {
                  let DD = 0;
                  for (;;) {
                    const JD = kD[UD++];
                    if (void 0 === JD) break;
                    if (DD += JD, JD < 255) break
                  }
                  let JD = 0;
                  for (;;) {
                    const DD = kD[UD++];
                    if (void 0 === DD) break;
                    if (JD += DD, DD < 255) break
                  }
                  if (DD === 6) {
                    const DD = new zD.d(kD);
                    DD.pos = 8 * UD;
                    const JD = (0, sD.zc)(DD),
                      FD = DD.readBits(1);
                    if (0 === JD && 1 === FD) return "key"
                  }
                  UD += JD
                } while (UD < kD.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const DD of cD(FD, JD)) {
              const JD = CD(FD[DD.offset]);
              if (JD < pD.BLA_W_LP) return "delta";
              if (JD <= pD.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & FD[0]) ? "key" : "delta";
          case "vp9": {
            const DD = new zD.d(FD);
            if (2 !== DD.readBits(2)) return null;
            const JD = DD.readBits(1);
            3 === (DD.readBits(1) << 1) + JD && DD.skipBits(1);
            if (DD.readBits(1)) return null;
            return 0 === DD.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let DD = !1;
            for (const {
                type: JD,
                data: kD
              }
              of HD(FD))
              if (1 === JD) {
                const JD = new zD.d(kD);
                JD.skipBits(4), DD = !!JD.readBits(1)
              } else if (3 === JD || 6 === JD || 7 === JD) {
              if (DD) return "key";
              const JD = new zD.d(kD);
              if (JD.readBits(1)) return null;
              return 0 === JD.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, sD.J)(DD), (0, sD.N)(!1)
        }
      };
    var XD;
    ! function(DD) {
      DD[DD.STREAMINFO = 0] = "STREAMINFO", DD[DD.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", DD[DD.PICTURE = 6] = "PICTURE"
    }(XD || (XD = {}));
    const wD = (DD, JD, FD) => {
        const kD = [DD],
          UD = sD.dd.encode(jD.d);
        let xD = new Uint8Array(4 + UD.length),
          dD = new DataView(xD.buffer);
        dD.setUint32(0, UD.length, !0), xD.set(UD, 4), kD.push(xD);
        const uD = [],
          pD = (DD, JD) => {
            const FD = `${DD}=${JD}`,
              UD = sD.dd.encode(FD);
            xD = new Uint8Array(4 + UD.length), dD = new DataView(xD.buffer), dD.setUint32(0, UD.length, !0), xD.set(UD, 4), kD.push(xD), uD.push(DD)
          };
        for (const {
            key: jD,
            value: hD
          }
          of(0, sD.ec)(JD)) switch (jD) {
          case "title":
            pD("TITLE", hD);
            break;
          case "description":
            pD("DESCRIPTION", hD);
            break;
          case "artist":
            pD("ARTIST", hD);
            break;
          case "album":
            pD("ALBUM", hD);
            break;
          case "albumArtist":
            pD("ALBUMARTIST", hD);
            break;
          case "genre":
            pD("GENRE", hD);
            break;
          case "date":
            pD("DATE", hD.toISOString().slice(0, 10));
            break;
          case "comment":
            pD("COMMENT", hD);
            break;
          case "lyrics":
            pD("LYRICS", hD);
            break;
          case "trackNumber":
            pD("TRACKNUMBER", hD.toString());
            break;
          case "tracksTotal":
            pD("TRACKTOTAL", hD.toString());
            break;
          case "discNumber":
            pD("DISCNUMBER", hD.toString());
            break;
          case "discsTotal":
            pD("DISCTOTAL", hD.toString());
            break;
          case "beatsPerMinute":
            pD("BPM", hD.toString());
            break;
          case "images":
            if (!FD) break;
            for (const DD of hD) {
              const JD = "coverFront" === DD.kind ? 3 : "coverBack" === DD.kind ? 4 : 0,
                FD = new Uint8Array(DD.mimeType.length);
              for (let sD = 0; sD < DD.mimeType.length; sD++) FD[sD] = DD.mimeType.charCodeAt(sD);
              const kD = sD.dd.encode(DD.description ?? ""),
                UD = new Uint8Array(8 + FD.length + 4 + kD.length + 16 + 4 + DD.data.length),
                xD = (0, sD.id)(UD);
              xD.setUint32(0, JD, !1), xD.setUint32(4, FD.length, !1), UD.set(FD, 8), xD.setUint32(8 + FD.length, kD.length, !1), UD.set(kD, 12 + FD.length), xD.setUint32(28 + FD.length + kD.length, DD.data.length, !1), UD.set(DD.data, 32 + FD.length + kD.length);
              pD("METADATA_BLOCK_PICTURE", (0, sD.S)(UD))
            }
            break;
          case "raw":
            break;
          default:
            (0, sD.J)(jD)
        }
        if (JD.raw)
          for (const sD in JD.raw) {
            const DD = JD.raw[sD] ?? JD.raw[sD.toLowerCase()];
            if ("vendor" !== sD && null != DD && !uD.includes(sD))
              if ("string" === typeof DD) pD(sD, DD);
              else if (Array.isArray(DD)) {
              if (DD.every((DD => "string" === typeof DD)))
                for (const JD of DD) pD(sD, JD)
            }
          }
        const zD = new Uint8Array(4);
        (0, sD.id)(zD).setUint32(0, uD.length, !0), kD.splice(2, 0, zD);
        const tD = kD.reduce(((DD, JD) => DD + JD.length), 0),
          eD = new Uint8Array(tD);
        let yD = 0;
        for (const sD of kD) eD.set(sD, yD), yD += sD.length;
        return eD
      },
      WD = DD => {
        if (DD.length < 7) return null;
        if (11 !== DD[0] || 119 !== DD[1]) return null;
        const JD = new zD.d(DD);
        JD.skipBits(16), JD.skipBits(16);
        const FD = JD.readBits(2);
        if (3 === FD) return null;
        const kD = JD.readBits(6),
          sD = JD.readBits(5);
        if (sD > 8) return null;
        const UD = JD.readBits(3),
          xD = JD.readBits(3);
        0 !== (1 & xD) && 1 !== xD && JD.skipBits(2), 0 !== (4 & xD) && JD.skipBits(2), 2 === xD && JD.skipBits(2);
        return {
          fscod: FD,
          bsid: sD,
          bsmod: UD,
          acmod: xD,
          lfeon: JD.readBits(1),
          bitRateCode: Math.floor(kD / 2)
        }
      },
      AD = new Uint8Array([5, 4, 65, 67, 45, 51]),
      DJ = new Uint8Array([5, 4, 69, 65, 67, 51]),
      JJ = [1, 2, 3, 6],
      FJ = DD => {
        if (DD.length < 6) return null;
        if (11 !== DD[0] || 119 !== DD[1]) return null;
        const JD = new zD.d(DD);
        JD.skipBits(16);
        const FD = JD.readBits(2);
        if (JD.skipBits(3), 0 !== FD && 2 !== FD) return null;
        const kD = JD.readBits(11),
          sD = JD.readBits(2);
        let UD, uD = 0;
        3 === sD ? (uD = JD.readBits(2), UD = 3) : UD = JD.readBits(2);
        const pD = JD.readBits(3),
          jD = JD.readBits(1),
          tD = JD.readBits(5);
        if (tD < 11 || tD > 16) return null;
        const eD = JJ[UD];
        let yD;
        yD = sD < 3 ? xD[sD] / 1e3 : dD[uD] / 1e3;
        return {
          dataRate: Math.round((kD + 1) * yD / (16 * eD)),
          substreams: [{
            fscod: sD,
            fscod2: uD,
            bsid: tD,
            bsmod: 0,
            acmod: pD,
            lfeon: jD,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      kJ = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      sJ = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      UJ = [16, 16, 20, 20, 0, 24, 24, 0],
      xJ = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      dJ = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      uJ = [32e3, 44100, 48e3, 0],
      pJ = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      zJ = [512, 1024, 2048, 4096],
      jJ = DD => {
        const JD = tJ(DD),
          FD = (0, sD.id)(DD);
        let kD = JD ? 4 * Math.ceil(JD.frameSize / 4) : 0,
          UD = null;
        for (; kD + 4 <= DD.length && 1683496997 === FD.getUint32(kD);) {
          const JD = eJ(DD.subarray(kD));
          if (!JD) break;
          UD ??= JD, kD += JD.frameSize
        }
        if (JD) return {
          frameSize: UD ? kD : JD.frameSize,
          sampleRate: JD.sampleRate,
          numberOfChannels: JD.numberOfChannels,
          sampleCount: JD.sampleCount,
          channelLayout: JD.channelLayout,
          pcmResolution: JD.pcmResolution,
          bitRate: JD.bitRate,
          core: JD,
          hasExtensions: null !== UD
        };
        if (!UD?.asset) return null;
        const {
          asset: xD
        } = UD;
        return {
          frameSize: kD,
          sampleRate: xD.sampleRate,
          numberOfChannels: xD.numberOfChannels,
          sampleCount: xD.sampleCount,
          channelLayout: xD.channelLayout,
          pcmResolution: xD.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      tJ = DD => {
        if (DD.length < 18) return null;
        if (127 !== DD[0] || 254 !== DD[1] || 128 !== DD[2] || 1 !== DD[3]) return null;
        const JD = new zD.d(DD);
        if (JD.skipBits(32), JD.skipBits(1), 31 !== JD.readBits(5)) return null;
        const FD = JD.readBits(1),
          kD = JD.readBits(7) + 1;
        if (kD % 8 !== 0) return null;
        const sD = JD.readBits(14) + 1;
        if (sD < 96) return null;
        const UD = JD.readBits(6);
        if (UD >= xJ.length) return null;
        const xD = kJ[JD.readBits(4)];
        if (0 === xD) return null;
        const dD = sJ[JD.readBits(5)];
        if (0 !== JD.readBits(1)) return null;
        JD.skipBits(4), JD.skipBits(5);
        const uD = JD.readBits(2);
        if (3 === uD) return null;
        JD.skipBits(1), FD && JD.skipBits(16), JD.skipBits(7);
        const pD = UJ[JD.readBits(3)];
        if (0 === pD) return null;
        const jD = 0 !== uD;
        return {
          frameSize: sD,
          sampleRate: xD,
          numberOfChannels: xJ[UD] + (jD ? 1 : 0),
          sampleCount: 32 * kD,
          channelLayout: dJ[UD] | (jD ? 8 : 0),
          amode: UD,
          lfePresent: jD,
          bitRate: dD,
          pcmResolution: pD
        }
      },
      eJ = DD => {
        if (DD.length < 10) return null;
        if (100 !== DD[0] || 88 !== DD[1] || 32 !== DD[2] || 37 !== DD[3]) return null;
        const JD = new zD.d(DD);
        JD.skipBits(32), JD.skipBits(8);
        const FD = JD.readBits(2),
          kD = JD.readBits(1),
          UD = 8 + 4 * kD,
          xD = 16 + 4 * kD;
        JD.skipBits(UD);
        const dD = JD.readBits(xD) + 1,
          uD = {
            frameSize: dD,
            asset: null
          };
        if (!JD.readBits(1)) return uD;
        const pD = uJ[JD.readBits(2)],
          jD = 512 * (JD.readBits(3) + 1);
        JD.readBits(1) && JD.skipBits(36);
        const tD = JD.readBits(3) + 1,
          eD = JD.readBits(3) + 1,
          yD = [];
        for (let sD = 0; sD < tD; sD++) yD.push(JD.readBits(FD + 1));
        for (const zD of yD) JD.skipBits(8 * (0, sD.uc)(zD));
        if (JD.readBits(1)) {
          JD.skipBits(2);
          const DD = JD.readBits(2) + 1 << 2,
            FD = JD.readBits(2) + 1;
          JD.skipBits(FD * DD)
        }
        for (let sD = 0; sD < eD; sD++) JD.skipBits(xD);
        JD.skipBits(9), JD.skipBits(3), JD.readBits(1) && JD.skipBits(4), JD.readBits(1) && JD.skipBits(24), JD.readBits(1) && JD.skipBits(8 * (JD.readBits(10) + 1));
        const hD = JD.readBits(5) + 1,
          rD = pJ[JD.readBits(4)],
          GD = JD.readBits(8) + 1;
        let BD = 0;
        if (JD.readBits(1) && (GD > 2 && JD.skipBits(1), GD > 6 && JD.skipBits(1), JD.readBits(1))) {
          const DD = JD.readBits(2) + 1 << 2;
          BD = JD.readBits(DD)
        }
        return 0 === pD || JD.getBitsLeft() < 0 ? uD : {
          frameSize: dD,
          asset: {
            sampleRate: rD,
            numberOfChannels: GD,
            sampleCount: Math.round(jD * rD / pD),
            channelLayout: BD,
            pcmResolution: hD
          }
        }
      },
      yJ = DD => {
        const JD = new Uint8Array(20),
          FD = (0, sD.id)(JD);
        FD.setUint32(0, DD.sampleRate), FD.setUint32(4, DD.bitRate), FD.setUint32(8, DD.bitRate), JD[12] = DD.pcmResolution;
        const kD = DD.core && !DD.hasExtensions ? 1 : 0,
          UD = new zD.d(JD);
        return UD.seekToByte(13), UD.writeBits(2, Math.max(zJ.indexOf(DD.sampleCount), 0)), UD.writeBits(5, kD), UD.writeBits(1, DD.core?.lfePresent ? 1 : 0), UD.writeBits(6, DD.core?.amode ?? 0), UD.writeBits(14, DD.core ? DD.core.frameSize - 1 : 0), UD.writeBits(1, 0), UD.writeBits(3, 0), UD.writeBits(16, DD.channelLayout), UD.writeBits(1, 0), UD.writeBits(1, 0), UD.writeBits(1, 0), UD.writeBits(5, 0), JD
      }
  },
  42662: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => fD,
      E: () => SD,
      I: () => bD,
      K: () => VD,
      O: () => ZD,
      Q: () => CD,
      R: () => ND,
      U: () => aD,
      Y: () => YD,
      e: () => uD,
      f: () => zD,
      i: () => dD,
      j: () => ID,
      m: () => xD,
      n: () => pD,
      q: () => UD,
      s: () => tD,
      u: () => qD,
      v: () => LD,
      x: () => nD
    });
    var kD = FD(42668),
      sD = FD(42635);
    const UD = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      xD = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      dD = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      uD = [...dD, ...xD],
      pD = ["webvtt"],
      zD = [{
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
      jD = [{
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
      tD = [{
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
      eD = [{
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
      yD = ".01.01.01.01.00",
      hD = ".0.110.01.01.01.0",
      rD = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      GD = ["dtsc", "dtsh", "dtsl", "dtse"],
      BD = [{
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
      LD = (DD, JD, FD, kD, UD) => {
        if ("avc" === DD) {
          const DD = 100,
            UD = Math.ceil(JD / 16) * Math.ceil(FD / 16),
            xD = zD.find((DD => UD <= DD.maxMacroblocks && kD <= DD.maxBitrate)) ?? (0, sD.gc)(zD),
            dD = xD ? xD.level : 0;
          return `avc1.${DD.toString(16).padStart(2,"0")}${"00"}${dD.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === DD) {
          const DD = "",
            UD = 1,
            xD = "6",
            dD = JD * FD,
            uD = jD.find((DD => dD <= DD.maxPictureSize && kD <= DD.maxBitrate)) ?? (0, sD.gc)(jD),
            pD = "B0";
          return `hev1.${DD}${UD}.${xD}.${uD.tier}${uD.level}.${pD}`
        }
        if ("vp8" === DD) return "vp8";
        if ("vp9" === DD) {
          const DD = JD * FD,
            UD = "08";
          return `vp09.${"00"}.${(tD.find((JD=>DD<=JD.maxPictureSize&&kD<=JD.maxBitrate))??(0,sD.gc)(tD)).level.toString().padStart(2,"0")}.${UD}`
        }
        if ("av1" === DD) {
          const DD = 0,
            UD = JD * FD,
            xD = eD.find((DD => UD <= DD.maxPictureSize && kD <= DD.maxBitrate)) ?? (0, sD.gc)(eD),
            dD = "08";
          return `av01.${DD}.${xD.level.toString().padStart(2,"0")}${xD.tier}.${dD}`
        }
        if ("prores" === DD) {
          const DD = 2073600,
            sD = Math.pow(JD * FD / DD, .95),
            xD = BD.filter((DD => DD.alpha === UD));
          let dD = xD[0].fourCc,
            uD = 1 / 0;
          for (const {
              fourCc: JD,
              bitrate: FD
            }
            of xD) {
            const DD = Math.abs(FD * sD - kD);
            DD < uD && (uD = DD, dD = JD)
          }
          return dD
        }
        throw (0, sD.J)(DD), new TypeError(`Unhandled codec '${String(DD)}'.`)
      },
      SD = DD => {
        const JD = DD.split(".");
        return [1, 1, Number(JD[1]), 2, 1, Number(JD[2]), 3, 1, Number(JD[3]), 4, 1, JD[4] ? Number(JD[4]) : 1]
      },
      fD = DD => {
        const JD = DD.split("."),
          FD = Number(JD[1]),
          kD = JD[2],
          sD = (FD << 5) + Number(kD.slice(0, -1)),
          UD = "H" === kD.slice(-1) ? 1 : 0,
          xD = Number(JD[3]);
        return [129, sD, (UD << 7) + ((8 === xD ? 0 : 1) << 6) + ((12 === xD ? 1 : 0) << 5) + ((JD[4] ? Number(JD[4]) : 0) << 4) + ((JD[5] ? Number(JD[5][0]) : 1) << 3) + ((JD[5] ? Number(JD[5][1]) : 1) << 2) + (JD[5] ? Number(JD[5][2]) : 0), 0]
      },
      nD = DD => {
        const {
          codec: JD,
          codecDescription: FD,
          colorSpace: UD,
          avcCodecInfo: xD,
          hevcCodecInfo: dD,
          vp9CodecInfo: uD,
          av1CodecInfo: pD,
          proresFormat: zD
        } = DD;
        if ("avc" === JD) {
          if ((0, sD.N)(null !== DD.avcType), xD) {
            const JD = new Uint8Array([xD.avcProfileIndication, xD.profileCompatibility, xD.avcLevelIndication]);
            return `avc${DD.avcType}.${(0,sD.U)(JD)}`
          }
          if (!FD || FD.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${DD.avcType}.${(0,sD.U)(FD.subarray(1,4))}`
        }
        if ("hevc" === JD) {
          let DD, JD, kD, UD, xD, uD;
          if (dD) DD = dD.generalProfileSpace, JD = dD.generalProfileIdc, kD = (0, sD.Fc)(dD.generalProfileCompatibilityFlags), UD = dD.generalTierFlag, xD = dD.generalLevelIdc, uD = [...dD.generalConstraintIndicatorFlags];
          else {
            if (!FD || FD.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const dD = (0, sD.id)(FD),
              pD = dD.getUint8(1);
            DD = pD >> 6 & 3, JD = 31 & pD, kD = (0, sD.Fc)(dD.getUint32(2)), UD = pD >> 5 & 1, xD = dD.getUint8(12), uD = [];
            for (let DD = 0; DD < 6; DD++) uD.push(dD.getUint8(6 + DD))
          }
          let pD = "hev1.";
          for (pD += ["", "A", "B", "C"][DD] + JD, pD += ".", pD += kD.toString(16).toUpperCase(), pD += ".", pD += 0 === UD ? "L" : "H", pD += xD; uD.length > 0 && 0 === uD[uD.length - 1];) uD.pop();
          return uD.length > 0 && (pD += ".", pD += uD.map((DD => DD.toString(16).toUpperCase())).join(".")), pD
        }
        if ("vp8" === JD) return "vp8";
        if ("vp9" === JD) {
          if (!uD) {
            const JD = DD.width * DD.height;
            let FD = (0, sD.gc)(tD).level;
            for (const DD of tD)
              if (JD <= DD.maxPictureSize) {
                FD = DD.level;
                break
              } return `vp09.00.${FD.toString().padStart(2,"0")}.08`
          }
          let JD = `vp09.${uD.profile.toString().padStart(2,"0")}.${uD.level.toString().padStart(2,"0")}.${uD.bitDepth.toString().padStart(2,"0")}.${uD.chromaSubsampling.toString().padStart(2,"0")}`;
          return JD += `.${uD.colourPrimaries.toString().padStart(2,"0")}.${uD.transferCharacteristics.toString().padStart(2,"0")}.${uD.matrixCoefficients.toString().padStart(2,"0")}.${uD.videoFullRangeFlag.toString().padStart(2,"0")}`, JD.endsWith(yD) && (JD = JD.slice(0, -15)), JD
        }
        if ("av1" === JD) {
          if (!pD) {
            const JD = DD.width * DD.height;
            let FD = (0, sD.gc)(tD).level;
            for (const DD of tD)
              if (JD <= DD.maxPictureSize) {
                FD = DD.level;
                break
              } return `av01.0.${FD.toString().padStart(2,"0")}M.08`
          }
          const JD = pD.profile,
            FD = pD.level.toString().padStart(2, "0"),
            xD = pD.tier ? "H" : "M",
            dD = pD.bitDepth.toString().padStart(2, "0"),
            uD = pD.monochrome ? "1" : "0",
            zD = 100 * pD.chromaSubsamplingX + 10 * pD.chromaSubsamplingY + 1 * (pD.chromaSubsamplingX && pD.chromaSubsamplingY ? pD.chromaSamplePosition : 0);
          let jD, eD, yD, rD;
          (0, kD.q)(pD) ? (jD = pD.colourPrimaries, eD = pD.transferCharacteristics, yD = pD.matrixCoefficients, rD = pD.videoFullRangeFlag) : (jD = UD?.primaries ? sD.d[UD.primaries] : 1, eD = UD?.transfer ? sD.v[UD.transfer] : 1, yD = UD?.matrix ? sD.n[UD.matrix] : 1, rD = UD?.fullRange ? 1 : 0);
          let GD = `av01.${JD}.${FD}${xD}.${dD}`;
          return GD += `.${uD}.${zD.toString().padStart(3,"0")}`, GD += `.${jD.toString().padStart(2,"0")}`, GD += `.${eD.toString().padStart(2,"0")}`, GD += `.${yD.toString().padStart(2,"0")}`, GD += `.${rD}`, GD.endsWith(hD) && (GD = GD.slice(0, -17)), GD
        }
        if ("prores" === JD) return zD ?? "apch";
        throw null !== JD && (0, sD.J)(JD), new TypeError(`Unhandled codec '${JD}'.`)
      },
      qD = (DD, JD, FD) => {
        if ("aac" === DD) return JD >= 2 && FD <= 24e3 ? "mp4a.40.29" : FD <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === DD) return "mp3";
        if ("opus" === DD) return "opus";
        if ("vorbis" === DD) return "vorbis";
        if ("flac" === DD) return "flac";
        if ("ac3" === DD) return "ac-3";
        if ("eac3" === DD) return "ec-3";
        if ("dts" === DD) return "dtsc";
        if (xD.includes(DD)) return DD;
        throw new TypeError(`Unhandled codec '${DD}'.`)
      },
      ID = 48e3,
      cD = /^pcm-([usf])(\d+)(be)?$/,
      CD = DD => {
        if ((0, sD.N)(xD.includes(DD)), "ulaw" === DD) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === DD) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const JD = cD.exec(DD);
        let FD;
        (0, sD.N)(JD), FD = "u" === JD[1] ? "unsigned" : "s" === JD[1] ? "signed" : "float";
        return {
          dataType: FD,
          sampleSize: Number(JD[2]) / 8,
          littleEndian: "be" !== JD[3],
          silentValue: "pcm-u8" === DD ? 128 : 0
        }
      },
      ZD = DD => DD.startsWith("avc1") || DD.startsWith("avc3") ? "avc" : DD.startsWith("hev1") || DD.startsWith("hvc1") ? "hevc" : "vp8" === DD ? "vp8" : DD.startsWith("vp09") ? "vp9" : DD.startsWith("av01") ? "av1" : rD.includes(DD) ? "prores" : "mp3" === DD || "mp4a.69" === DD || "mp4a.6B" === DD || "mp4a.6b" === DD || "mp4a.40.34" === DD ? "mp3" : DD.startsWith("mp4a.40.") || "mp4a.67" === DD ? "aac" : "opus" === DD || "Opus" === DD ? "opus" : "vorbis" === DD ? "vorbis" : "flac" === DD ? "flac" : "ac-3" === DD || "ac3" === DD ? "ac3" : "ec-3" === DD || "eac3" === DD ? "eac3" : GD.includes(DD) ? "dts" : "ulaw" === DD ? "ulaw" : "alaw" === DD ? "alaw" : cD.test(DD) ? DD : "webvtt" === DD ? "webvtt" : null,
      VD = DD => "avc" === DD ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === DD ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      bD = DD => "aac" === DD ? {
        aac: {
          format: "aac"
        }
      } : "opus" === DD ? {
        opus: {
          format: "opus"
        }
      } : {},
      TD = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...rD],
      iD = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      mD = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      KD = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      ED = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      YD = (DD, JD) => {
        if (!DD) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof DD) throw new TypeError("Video chunk metadata must be an object.");
        if (!DD.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof DD.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof DD.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!TD.some((JD => DD.decoderConfig.codec.startsWith(JD)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(DD.decoderConfig.codedWidth) || DD.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(DD.decoderConfig.codedHeight) || DD.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== DD.decoderConfig.displayAspectWidth && (!Number.isInteger(DD.decoderConfig.displayAspectWidth) || DD.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== DD.decoderConfig.displayAspectHeight && (!Number.isInteger(DD.decoderConfig.displayAspectHeight) || DD.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== DD.decoderConfig.displayAspectWidth !== (void 0 !== DD.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== DD.decoderConfig.description && !(0, sD.vb)(DD.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== DD.decoderConfig.colorSpace) {
          const {
            colorSpace: JD
          } = DD.decoderConfig;
          if ("object" !== typeof JD) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const FD = Object.keys(sD.d);
          if (null != JD.primaries && !FD.includes(JD.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${FD.join(", ")}.`);
          const kD = Object.keys(sD.v);
          if (null != JD.transfer && !kD.includes(JD.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${kD.join(", ")}.`);
          const UD = Object.keys(sD.n);
          if (null != JD.matrix && !UD.includes(JD.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${UD.join(", ")}.`);
          if (null != JD.fullRange && "boolean" !== typeof JD.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (DD.decoderConfig.codec.startsWith("avc1") || DD.decoderConfig.codec.startsWith("avc3")) {
          if (!iD.test(DD.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (DD.decoderConfig.codec.startsWith("hev1") || DD.decoderConfig.codec.startsWith("hvc1")) {
          if (!mD.test(DD.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (DD.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== DD.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (DD.decoderConfig.codec.startsWith("vp09")) {
          if (!KD.test(DD.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (DD.decoderConfig.codec.startsWith("av01")) {
          if (!ED.test(DD.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (rD.some((JD => DD.decoderConfig.codec.startsWith(JD))) && !rD.some((JD => DD.decoderConfig.codec === JD))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${rD.join(", ")}.`);
        if (null !== JD && ZD(DD.decoderConfig.codec) !== JD) throw new TypeError(`Video chunk metadata decoder configuration codec string '${DD.decoderConfig.codec}' does not fit to the track codec '${JD}'.`)
      },
      MD = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      ND = (DD, JD) => {
        if (!DD) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof DD) throw new TypeError("Audio chunk metadata must be an object.");
        if (!DD.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof DD.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof DD.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!MD.some((JD => DD.decoderConfig.codec.startsWith(JD)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(DD.decoderConfig.sampleRate) || DD.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(DD.decoderConfig.numberOfChannels) || DD.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== DD.decoderConfig.description && !(0, sD.vb)(DD.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (DD.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== DD.decoderConfig.codec && "mp4a.6B" !== DD.decoderConfig.codec && "mp4a.6b" !== DD.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(DD.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (DD.decoderConfig.codec.startsWith("mp3") || DD.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== DD.decoderConfig.codec && "mp4a.69" !== DD.decoderConfig.codec && "mp4a.6B" !== DD.decoderConfig.codec && "mp4a.6b" !== DD.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (DD.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== DD.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (DD.decoderConfig.description && DD.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (DD.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== DD.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!DD.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (DD.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== DD.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const JD = 42;
          if (!DD.decoderConfig.description || DD.decoderConfig.description.byteLength < JD) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (DD.decoderConfig.codec.startsWith("ac-3") || DD.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== DD.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (DD.decoderConfig.codec.startsWith("ec-3") || DD.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== DD.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (DD.decoderConfig.codec.startsWith("dts")) {
          if (!GD.includes(DD.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${GD.join(", ")}.`)
        } else if ((DD.decoderConfig.codec.startsWith("pcm") || DD.decoderConfig.codec.startsWith("ulaw") || DD.decoderConfig.codec.startsWith("alaw")) && !xD.includes(DD.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${xD.join(", ")}).`);
        if (null !== JD && ZD(DD.decoderConfig.codec) !== JD) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${DD.decoderConfig.codec}' does not fit to the track codec '${JD}'.`)
      },
      aD = DD => {
        if (!DD) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof DD) throw new TypeError("Subtitle metadata must be an object.");
        if (!DD.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof DD.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof DD.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42718: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => tD,
      h: () => jD,
      j: () => GD,
      l: () => uD,
      o: () => BD,
      s: () => pD,
      u: () => xD
    });
    var kD = FD(42662),
      sD = FD(42635),
      UD = FD(42723);
    new Map, new Map;
    const xD = DD => {
        if (!DD || "object" !== typeof DD) throw new TypeError("Encoding config must be an object.");
        if (!kD.q.includes(DD.codec)) throw new TypeError(`Invalid video codec '${DD.codec}'. Must be one of: ${kD.q.join(", ")}.`);
        const JD = DD.bitrate;
        if (void 0 === DD.quality && void 0 === JD) throw new TypeError("config.quality must be provided.");
        if (void 0 !== DD.quality && void 0 !== JD) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== DD.quality && !(DD.quality instanceof tD)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== JD && !(JD instanceof tD) && (!Number.isInteger(JD) || JD <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== DD.keyFrameInterval && (!Number.isFinite(DD.keyFrameInterval) || DD.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== DD.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(DD.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== DD.transform) {
          if ("object" !== typeof DD.transform || !DD.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== DD.transform.width && (!Number.isInteger(DD.transform.width) || DD.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== DD.transform.height && (!Number.isInteger(DD.transform.height) || DD.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== DD.transform.fit && !["fill", "contain", "cover"].includes(DD.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== DD.transform.width && void 0 !== DD.transform.height && void 0 === DD.transform.fit && !["fill", "contain", "cover"].includes(DD.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== DD.transform.fit && ["fill", "contain", "cover"].includes(DD.sizeChangeBehavior) && DD.transform.fit !== DD.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== DD.transform.rotate && ![0, 90, 180, 270].includes(DD.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== DD.transform.flip && "boolean" !== typeof DD.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== DD.transform.crop && (0, UD.n)(DD.transform.crop, "config.transform."), void 0 !== DD.transform.process && "function" !== typeof DD.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== DD.transform.frameRate && (!Number.isFinite(DD.transform.frameRate) || DD.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== DD.transform.force && "boolean" !== typeof DD.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== DD.onEncodedPacket && "function" !== typeof DD.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== DD.onEncoderConfig && "function" !== typeof DD.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== DD.onEncodedSample && "function" !== typeof DD.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        dD(DD.codec, DD)
      },
      dD = (DD, JD) => {
        if (!JD || "object" !== typeof JD) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== JD.alpha && !["discard", "keep"].includes(JD.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const FD = JD.bitrateMode;
        if (void 0 !== FD && !["constant", "variable"].includes(FD)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== JD.latencyMode && !["quality", "realtime"].includes(JD.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== JD.fullCodecString && "string" !== typeof JD.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== JD.fullCodecString && (0, kD.O)(JD.fullCodecString) !== DD) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${DD}).`);
        if (void 0 !== JD.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(JD.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== JD.scalabilityMode && "string" !== typeof JD.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== JD.contentHint && "string" !== typeof JD.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      uD = DD => {
        const JD = DD.bitrateMode,
          FD = DD.quality._toVideoRateControl(DD.codec, DD.width, DD.height, JD),
          UD = (JD, FD, sD) => ({
            codec: DD.fullCodecString ?? (0, kD.v)(DD.codec, DD.width, DD.height, sD, "keep" === DD.alpha),
            width: DD.width,
            height: DD.height,
            displayWidth: DD.squarePixelWidth,
            displayHeight: DD.squarePixelHeight,
            bitrate: JD,
            bitrateMode: FD,
            alpha: DD.alpha ?? "discard",
            framerate: DD.framerate,
            latencyMode: DD.latencyMode,
            hardwareAcceleration: DD.hardwareAcceleration,
            scalabilityMode: DD.scalabilityMode,
            contentHint: DD.contentHint,
            ...(0, kD.K)(DD.codec)
          }),
          xD = [];
        return null !== FD.quantizer && xD.push({
          config: UD(void 0, "quantizer", FD.bitrate),
          quantizer: FD.quantizer
        }), "quantizer" !== FD.bitrateMode && xD.push({
          config: UD(FD.bitrate, FD.bitrateMode, FD.bitrate),
          quantizer: null
        }), (0, sD.N)(xD.length > 0), xD
      },
      pD = DD => {
        if (!DD || "object" !== typeof DD) throw new TypeError("Encoding config must be an object.");
        if (!kD.e.includes(DD.codec)) throw new TypeError(`Invalid audio codec '${DD.codec}'. Must be one of: ${kD.e.join(", ")}.`);
        const JD = DD.bitrate;
        if (void 0 === DD.quality && void 0 === JD && !kD.m.includes(DD.codec) && "flac" !== DD.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== DD.quality && void 0 !== JD) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== DD.quality && !(DD.quality instanceof tD)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== JD && !(JD instanceof tD) && (!Number.isInteger(JD) || JD <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== DD.transform) {
          if ("object" !== typeof DD.transform || !DD.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== DD.transform.numberOfChannels && (!Number.isInteger(DD.transform.numberOfChannels) || DD.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== DD.transform.sampleRate && (!Number.isInteger(DD.transform.sampleRate) || DD.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== DD.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(DD.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== DD.transform.process && "function" !== typeof DD.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== DD.onEncodedPacket && "function" !== typeof DD.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== DD.onEncoderConfig && "function" !== typeof DD.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== DD.onEncodedSample && "function" !== typeof DD.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        zD(DD.codec, DD)
      },
      zD = (DD, JD) => {
        if (!JD || "object" !== typeof JD) throw new TypeError("Encoding options must be an object.");
        const FD = JD.bitrateMode;
        if (void 0 !== FD && !["constant", "variable"].includes(FD)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== JD.fullCodecString && "string" !== typeof JD.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== JD.fullCodecString && (0, kD.O)(JD.fullCodecString) !== DD) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${DD}).`)
      },
      jD = DD => {
        const JD = DD.bitrateMode;
        return {
          codec: DD.fullCodecString ?? (0, kD.u)(DD.codec, DD.numberOfChannels, DD.sampleRate),
          numberOfChannels: DD.numberOfChannels,
          sampleRate: DD.sampleRate,
          bitrate: DD.quality?._toAudioBitrate(DD.codec),
          bitrateMode: DD.quality?._bitrateMode ?? JD,
          ...(0, kD.I)(DD.codec)
        }
      };
    class tD {
      constructor(DD) {
        if ("number" !== typeof DD && "string" !== typeof DD || (DD = {
            quality: DD
          }), !DD || "object" !== typeof DD) throw new TypeError("options must be an object.");
        if (void 0 !== DD.bitrateMode && !["constant", "variable"].includes(DD.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in DD) {
          if ("string" === typeof DD.quality ? !(DD.quality in eD) : "number" !== typeof DD.quality || Number.isNaN(DD.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== DD.preferBitrate && "boolean" !== typeof DD.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in DD || "quantizer" in DD) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof DD.quality ? eD[DD.quality] : DD.quality, this._preferBitrate = DD.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== DD.bitrate && (!Number.isInteger(DD.bitrate) || DD.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== DD.quantizer && (!Number.isInteger(DD.quantizer) || DD.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === DD.bitrate && void 0 === DD.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in DD) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = DD.bitrate, this._quantizer = DD.quantizer
        }
        this._bitrateMode = DD.bitrateMode
      }
      _toVideoRateControl(DD, JD, FD, kD) {
        const UD = yD[DD];
        let xD, dD = null,
          uD = this._bitrateMode ?? kD ?? "variable";
        if (void 0 !== this._quantizer) {
          if (UD)
            if (this._quantizer < UD.min || this._quantizer > UD.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${DD}'; must be between ${UD.min} and ${UD.max}.`)
            } else dD = this._quantizer, void 0 === this._bitrate && (uD = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${DD}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && UD && !this._preferBitrate && ((0, sD.N)(void 0 !== this._quality), dD = (0, sD._)(Math.round((0, sD.ic)(UD.worst, UD.best, this._quality)), UD.min, UD.max));
        if (void 0 !== this._bitrate) xD = this._bitrate;
        else {
          let kD = this._quality;
          void 0 === kD && ((0, sD.N)(null !== dD && UD), kD = (0, sD._)((dD - UD.worst) / (UD.best - UD.worst), 0, 1)), xD = rD(DD, JD, FD, hD(kD))
        }
        return {
          quantizer: dD,
          bitrate: xD,
          bitrateMode: uD
        }
      }
      _toVideoBitrate(DD, JD, FD) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, sD.N)(void 0 !== this._quality), rD(DD, JD, FD, hD(this._quality)))
      }
      _toAudioBitrate(DD) {
        if (kD.m.includes(DD) || "flac" === DD) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const JD = hD(this._quality),
          FD = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [DD];
        if (!FD) throw new Error(`Unhandled codec: ${DD}`);
        let sD = FD * JD;
        if ("aac" === DD) {
          sD = [96e3, 128e3, 16e4, 192e3].reduce(((DD, JD) => Math.abs(JD - sD) < Math.abs(DD - sD) ? JD : DD))
        } else if ("opus" === DD || "vorbis" === DD) sD = Math.max(6e3, sD);
        else if ("mp3" === DD) {
          sD = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((DD, JD) => Math.abs(JD - sD) < Math.abs(DD - sD) ? JD : DD))
        }
        return 1e3 * Math.round(sD / 1e3)
      }
    }
    const eD = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      yD = {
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
      hD = DD => .3 * Math.exp(2.5538 * DD),
      rD = (DD, JD, FD, kD) => {
        const sD = JD * FD,
          UD = 3e6,
          xD = UD * Math.pow(sD / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [DD] * kD;
        return 1e3 * Math.ceil(xD / 1e3)
      },
      GD = (DD, JD) => "avc" === DD ? {
        avc: {
          quantizer: JD
        }
      } : "hevc" === DD ? {
        hevc: {
          quantizer: JD
        }
      } : "vp9" === DD ? {
        vp9: {
          quantizer: JD
        }
      } : "av1" === DD ? {
        av1: {
          quantizer: JD
        }
      } : void(0, sD.N)(!1),
      BD = (DD, JD) => void 0 !== DD ? DD : void 0 !== JD ? JD instanceof tD ? JD : new tD({
        bitrate: JD
      }) : void 0
  },
  42676: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD
    });
    var kD, sD = FD(42635);
    ! function(DD) {
      DD[DD.Silent = 0] = "Silent", DD[DD.Errors = 1] = "Errors", DD[DD.Warnings = 2] = "Warnings", DD[DD.Info = 3] = "Info"
    }(kD || (kD = {}));
    class UD {
      constructor() {}
      static get level() {
        return UD._level
      }
      static set level(DD) {
        if (DD !== kD.Silent && DD !== kD.Errors && DD !== kD.Warnings && DD !== kD.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        UD._level = DD
      }
      static get _emitter() {
        return UD._emitterInstance ??= new sD.i
      }
      static on(DD, JD, FD) {
        return UD._emitter.on(DD, JD, FD)
      }
      static _error() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        UD._emitter._emit("error", JD), UD._level >= kD.Errors && console.error(...JD)
      }
      static _warn() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        UD._emitter._emit("warn", JD), UD._level >= kD.Warnings && console.warn(...JD)
      }
      static _info() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        UD._emitter._emit("info", JD), UD._level >= kD.Info && console.info(...JD)
      }
    }
    UD._level = kD.Info, UD._emitterInstance = null
  },
  42727: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => pD,
      i: () => zD,
      l: () => uD,
      o: () => jD,
      p: () => xD
    });
    FD(42647);
    var kD = FD(42662);
    FD(42635), FD(42688);
    var sD = FD(42714);
    FD(42723), FD(42718);
    FD(42668), FD(42676), "function" === typeof SuppressedError && SuppressedError;
    class UD {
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
      async _flushAndClose(DD) {}
      close() {
        if (this._closingPromise) return;
        const DD = this._connectedTrack;
        if (!DD) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === DD.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== DD.output.state && "finalized" !== DD.output.state && DD.output._muxer.onTrackClose(DD)
        })()
      }
      async _flushOrWaitForOngoingClose(DD) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(DD), this._closed = !0
        })()
      }
    }
    class xD extends UD {
      constructor(DD) {
        if (super(), !kD.q.includes(DD)) throw new TypeError(`Invalid video codec '${DD}'. Must be one of: ${kD.q.join(", ")}.`);
        this._codec = DD
      }
    }
    const dD = (DD, JD) => {
      if (DD.metadata.hasOnlyKeyPackets && "key" !== JD.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class uD extends xD {
      constructor(DD) {
        super(DD)
      }
      add(DD, JD) {
        if (!(DD instanceof sD.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (DD.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== JD && (!JD || "object" !== typeof JD)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), dD(this._connectedTrack, DD), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, DD, JD)
      }
    }
    class pD extends UD {
      constructor(DD) {
        if (super(), !kD.e.includes(DD)) throw new TypeError(`Invalid audio codec '${DD}'. Must be one of: ${kD.e.join(", ")}.`);
        this._codec = DD
      }
    }
    class zD extends pD {
      constructor(DD) {
        super(DD)
      }
      add(DD, JD) {
        if (!(DD instanceof sD.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (DD.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== JD && (!JD || "object" !== typeof JD)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, DD, JD)
      }
    }
    class jD extends UD {
      constructor(DD) {
        if (super(), !kD.n.includes(DD)) throw new TypeError(`Invalid subtitle codec '${DD}'. Must be one of: ${kD.n.join(", ")}.`);
        this._codec = DD
      }
    }
  },
  42637: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      h: () => uD,
      k: () => sD,
      m: () => dD,
      p: () => xD,
      t: () => pD
    });
    var kD = FD(42635);
    class sD {
      constructor(DD, JD) {
        if (this.data = DD, this.mimeType = JD, !(DD instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof JD) throw new TypeError("mimeType must be a string.")
      }
    }
    class UD {
      constructor(DD, JD, FD, kD) {
        if (this.data = DD, this.mimeType = JD, this.name = FD, this.description = kD, !(DD instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== JD && "string" !== typeof JD) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== FD && "string" !== typeof FD) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== kD && "string" !== typeof kD) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const xD = DD => {
        if (!DD || "object" !== typeof DD) throw new TypeError("tags must be an object.");
        if (void 0 !== DD.title && "string" !== typeof DD.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== DD.description && "string" !== typeof DD.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== DD.artist && "string" !== typeof DD.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== DD.album && "string" !== typeof DD.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== DD.albumArtist && "string" !== typeof DD.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== DD.trackNumber && (!Number.isInteger(DD.trackNumber) || DD.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== DD.tracksTotal && (!Number.isInteger(DD.tracksTotal) || DD.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== DD.discNumber && (!Number.isInteger(DD.discNumber) || DD.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== DD.discsTotal && (!Number.isInteger(DD.discsTotal) || DD.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== DD.genre && "string" !== typeof DD.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== DD.date && (!(DD.date instanceof Date) || Number.isNaN(DD.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== DD.beatsPerMinute && (!Number.isInteger(DD.beatsPerMinute) || DD.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== DD.lyrics && "string" !== typeof DD.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== DD.images) {
          if (!Array.isArray(DD.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const JD of DD.images) {
            if (!JD || "object" !== typeof JD) throw new TypeError("Each image in tags.images must be an object.");
            if (!(JD.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof JD.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(JD.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== DD.comment && "string" !== typeof DD.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== DD.raw) {
          if (!DD.raw || "object" !== typeof DD.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const JD of Object.values(DD.raw))
            if (null !== JD && "string" !== typeof JD && (!Array.isArray(JD) || !JD.every((DD => "string" === typeof DD))) && !(JD instanceof Uint8Array) && !(JD instanceof sD) && !(JD instanceof UD) && !(0, kD.Qb)(JD)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      dD = DD => void 0 === DD.title && void 0 === DD.description && void 0 === DD.artist && void 0 === DD.album && void 0 === DD.albumArtist && void 0 === DD.trackNumber && void 0 === DD.tracksTotal && void 0 === DD.discNumber && void 0 === DD.discsTotal && void 0 === DD.genre && void 0 === DD.beatsPerMinute && void 0 === DD.date && void 0 === DD.lyrics && (!DD.images || 0 === DD.images.length) && void 0 === DD.comment && (void 0 === DD.raw || 0 === Object.keys(DD.raw).length),
      uD = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      pD = DD => {
        if (!DD || "object" !== typeof DD) throw new TypeError("disposition must be an object.");
        if (void 0 !== DD.default && "boolean" !== typeof DD.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== DD.primary && "boolean" !== typeof DD.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== DD.forced && "boolean" !== typeof DD.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== DD.original && "boolean" !== typeof DD.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== DD.commentary && "boolean" !== typeof DD.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== DD.hearingImpaired && "boolean" !== typeof DD.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== DD.visuallyImpaired && "boolean" !== typeof DD.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  42635: (DD, JD, FD) => {
    function kD(DD) {
      if (!DD) throw new Error("Assertion failed.")
    }
    FD.d(JD, {
      $b: () => uJ,
      A: () => XD,
      Bb: () => yJ,
      Cc: () => SD,
      D: () => CJ,
      Db: () => zJ,
      F: () => cJ,
      Fb: () => kJ,
      Fc: () => MD,
      Gc: () => jD,
      Hc: () => WD,
      Ic: () => wD,
      J: () => HD,
      Jb: () => VD,
      Lb: () => BD,
      Lc: () => eD,
      N: () => kD,
      Nb: () => qJ,
      Nc: () => MJ,
      O: () => ND,
      Pc: () => vD,
      Qb: () => oJ,
      Rc: () => PD,
      S: () => SJ,
      U: () => YD,
      Ub: () => rJ,
      Vc: () => gD,
      X: () => uD,
      Yb: () => GD,
      Zc: () => ZJ,
      _: () => lD,
      b: () => ED,
      bb: () => NJ,
      bd: () => CD,
      cc: () => IJ,
      d: () => bD,
      db: () => GJ,
      dd: () => ZD,
      eb: () => mD,
      ec: () => BJ,
      ed: () => RJ,
      g: () => xJ,
      gc: () => rD,
      i: () => HJ,
      ib: () => hD,
      ic: () => OD,
      id: () => qD,
      jb: () => UJ,
      kb: () => pD,
      kd: () => nD,
      l: () => dD,
      lb: () => RD,
      lc: () => eJ,
      mc: () => QD,
      n: () => iD,
      ob: () => AD,
      oc: () => yD,
      od: () => fJ,
      pb: () => oD,
      qb: () => DJ,
      r: () => UD,
      rb: () => LJ,
      rc: () => xD,
      rd: () => VJ,
      sc: () => nJ,
      u: () => sJ,
      uc: () => JJ,
      ud: () => aJ,
      v: () => TD,
      vb: () => KD,
      xb: () => tJ,
      yc: () => aD,
      yd: () => fD,
      z: () => cD,
      zc: () => LD
    });
    const sD = Math.PI / 180,
      UD = 180 / Math.PI,
      xD = DD => {
        const JD = (DD % 360 + 360) % 360;
        if (0 === JD || 90 === JD || 180 === JD || 270 === JD) return JD;
        throw new Error(`Invalid rotation ${DD}.`)
      },
      dD = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      uD = (DD, JD, FD) => {
        const [kD, sD, , UD, xD] = DD, dD = Math.abs(kD) * JD + Math.abs(UD) * FD, uD = Math.abs(sD) * JD + Math.abs(xD) * FD;
        return yD(yD(tD(-JD / 2, -FD / 2), DD), tD(dD / 2, uD / 2))
      },
      pD = DD => {
        const [JD, FD] = DD, kD = Math.atan2(FD, zD(DD) ? -JD : JD);
        return xD(wD(kD * UD, 90))
      },
      zD = DD => {
        const [JD, FD, , kD, sD] = DD;
        return JD * sD - FD * kD < 0
      },
      jD = DD => {
        const JD = DD * sD,
          FD = Math.round(Math.cos(JD)),
          kD = Math.round(Math.sin(JD));
        return [FD, kD, 0, -kD, FD, 0, 0, 0, 1]
      },
      tD = (DD, JD) => [1, 0, 0, 0, 1, 0, DD, JD, 1],
      eD = (DD, JD) => [DD, 0, 0, 0, JD, 0, 0, 0, 1],
      yD = (DD, JD) => {
        const FD = new Array(9);
        for (let kD = 0; kD < 3; kD++)
          for (let sD = 0; sD < 3; sD++) FD[3 * kD + sD] = DD[3 * kD] * JD[sD] + DD[3 * kD + 1] * JD[3 + sD] + DD[3 * kD + 2] * JD[6 + sD];
        return FD
      },
      hD = (DD, JD, FD, kD) => ({
        rotation: xD(DD + (JD ? -FD : FD)),
        flip: JD !== kD
      }),
      rD = DD => DD && DD[DD.length - 1],
      GD = DD => DD >= 0 && DD < 2 ** 32,
      BD = DD => DD >= -(2 ** 31) && DD < 2 ** 31,
      LD = DD => {
        let JD = 0;
        for (; 0 === DD.readBits(1) && JD < 32;) JD++;
        if (JD >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << JD) - 1 + DD.readBits(JD)
      },
      SD = DD => {
        const JD = LD(DD);
        return 0 === (1 & JD) ? -(JD >> 1) : JD + 1 >> 1
      },
      fD = (DD, JD, FD, kD) => {
        for (let sD = JD; sD < FD; sD++) {
          const JD = Math.floor(sD / 8);
          let UD = DD[JD];
          const xD = 7 - (7 & sD);
          UD &= ~(1 << xD), UD |= (kD & 1 << FD - sD - 1) >> FD - sD - 1 << xD, DD[JD] = UD
        }
      },
      nD = DD => DD.constructor === Uint8Array ? DD : ArrayBuffer.isView(DD) ? new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength) : new Uint8Array(DD),
      qD = DD => DD.constructor === DataView ? DD : ArrayBuffer.isView(DD) ? new DataView(DD.buffer, DD.byteOffset, DD.byteLength) : new DataView(DD),
      ID = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const JD = new Uint8Array(3 * DD.length);
          let FD = 0;
          for (let kD = 0; kD < DD.length; kD++) {
            let sD = DD.charCodeAt(kD);
            if (sD < 128) JD[FD++] = sD;
            else if (sD < 2048) JD[FD++] = 192 | sD >> 6, JD[FD++] = 128 | 63 & sD;
            else if (sD < 55296 || sD > 57343) JD[FD++] = 224 | sD >> 12, JD[FD++] = 128 | sD >> 6 & 63, JD[FD++] = 128 | 63 & sD;
            else {
              const UD = kD + 1 < DD.length ? DD.charCodeAt(kD + 1) : 0;
              sD < 56320 && UD >= 56320 && UD <= 57343 ? (sD = 65536 + (sD - 55296 << 10) + (UD - 56320), kD++, JD[FD++] = 240 | sD >> 18, JD[FD++] = 128 | sD >> 12 & 63, JD[FD++] = 128 | sD >> 6 & 63, JD[FD++] = 128 | 63 & sD) : (JD[FD++] = 239, JD[FD++] = 191, JD[FD++] = 189)
            }
          }
          return JD.slice(0, FD)
        }
      },
      cD = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const JD = DD.trim().toLowerCase();
          if ("utf-8" === JD || "utf8" === JD || "unicode-1-1-utf-8" === JD) this.encoding = "utf-8";
          else if ("utf-16le" === JD || "utf-16" === JD) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== JD) throw new RangeError(`The encoding label provided ('${DD}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(DD) {
          const JD = DD ? nD(DD) : new Uint8Array(0),
            FD = [];
          if ("utf-8" === this.encoding) {
            let DD = JD.length >= 3 && 239 === JD[0] && 187 === JD[1] && 191 === JD[2] ? 3 : 0;
            for (; DD < JD.length;) {
              const kD = JD[DD];
              if (kD < 128) {
                FD.push(kD), DD++;
                continue
              }
              let sD, UD;
              if (kD >= 194 && kD < 224) sD = 1, UD = 31 & kD;
              else if (kD >= 224 && kD < 240) sD = 2, UD = 15 & kD;
              else {
                if (!(kD >= 240 && kD < 245)) {
                  FD.push(65533), DD++;
                  continue
                }
                sD = 3, UD = 7 & kD
              }
              let xD = 224 === kD ? 160 : 240 === kD ? 144 : 128,
                dD = 237 === kD ? 159 : 244 === kD ? 143 : 191,
                uD = 1;
              for (; uD <= sD; uD++) {
                const FD = DD + uD < JD.length ? JD[DD + uD] : 0;
                if (FD < xD || FD > dD) break;
                UD = UD << 6 | 63 & FD, xD = 128, dD = 191
              }
              DD += uD, uD <= sD ? FD.push(65533) : UD >= 65536 ? (UD -= 65536, FD.push(55296 | UD >> 10, 56320 | 1023 & UD)) : FD.push(UD)
            }
          } else {
            const DD = "utf-16le" === this.encoding,
              kD = DD ? 255 : 254,
              sD = DD ? 254 : 255;
            let UD = JD.length >= 2 && JD[0] === kD && JD[1] === sD ? 2 : 0;
            for (; UD + 1 < JD.length;) {
              const kD = DD ? JD[UD] | JD[UD + 1] << 8 : JD[UD] << 8 | JD[UD + 1];
              if (UD += 2, kD >= 55296 && kD <= 56319) {
                const sD = UD + 1 < JD.length ? DD ? JD[UD] | JD[UD + 1] << 8 : JD[UD] << 8 | JD[UD + 1] : -1;
                sD >= 56320 && sD <= 57343 ? (FD.push(kD, sD), UD += 2) : FD.push(65533)
              } else kD >= 56320 && kD <= 57343 ? FD.push(65533) : FD.push(kD)
            }
            UD < JD.length && FD.push(65533)
          }
          let kD = "";
          for (let sD = 0; sD < FD.length; sD += 8192) kD += String.fromCharCode(...FD.slice(sD, sD + 8192));
          return kD
        }
      },
      CD = new cD,
      ZD = new ID,
      VD = DD => {
        for (let JD = 0; JD < DD.length; JD++) {
          if (DD.charCodeAt(JD) > 255) return !1
        }
        return !0
      },
      bD = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      TD = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      iD = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      mD = DD => !DD || null == DD.primaries && null == DD.transfer && null == DD.matrix && null == DD.fullRange,
      KD = DD => DD instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && DD instanceof SharedArrayBuffer || ArrayBuffer.isView(DD);
    class ED {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let DD;
        const JD = new Promise((JD => {
            let FD = !1;
            DD = () => {
              FD || (JD(), this.pending--, FD = !0)
            }
          })),
          FD = this.currentPromise;
        return this.currentPromise = JD, this.pending++, await FD, DD
      }
    }
    const YD = DD => [...DD].map((DD => DD.toString(16).padStart(2, "0"))).join(""),
      MD = DD => (DD = (DD = (DD = (DD = (DD = DD >> 1 & 1431655765 | (1431655765 & DD) << 1) >> 2 & 858993459 | (858993459 & DD) << 2) >> 4 & 252645135 | (252645135 & DD) << 4) >> 8 & 16711935 | (16711935 & DD) << 8) >> 16 & 65535 | (65535 & DD) << 16) >>> 0,
      ND = (DD, JD, FD) => {
        let kD = 0,
          sD = DD.length - 1,
          UD = -1;
        for (; kD <= sD;) {
          const xD = kD + (sD - kD + 1) / 2 | 0;
          FD(DD[xD]) <= JD ? (UD = xD, kD = xD + 1) : sD = xD - 1
        }
        return UD
      },
      aD = () => {
        let DD, JD;
        return {
          promise: new Promise(((FD, kD) => {
            DD = FD, JD = kD
          })),
          resolve: DD,
          reject: JD
        }
      },
      RD = (DD, JD) => {
        for (let FD = DD.length - 1; FD >= 0; FD--)
          if (JD(DD[FD])) return FD;
        return -1
      },
      HD = DD => {
        throw new Error(`Unexpected value: ${DD}`)
      },
      oD = (DD, JD, FD) => {
        const kD = DD.getUint8(JD),
          sD = DD.getUint8(JD + 1),
          UD = DD.getUint8(JD + 2);
        return FD ? kD | sD << 8 | UD << 16 : kD << 16 | sD << 8 | UD
      },
      gD = (DD, JD, FD, kD) => {
        FD >>>= 0, FD &= 16777215, kD ? (DD.setUint8(JD, 255 & FD), DD.setUint8(JD + 1, FD >>> 8 & 255), DD.setUint8(JD + 2, FD >>> 16 & 255)) : (DD.setUint8(JD, FD >>> 16 & 255), DD.setUint8(JD + 1, FD >>> 8 & 255), DD.setUint8(JD + 2, 255 & FD))
      },
      vD = (DD, JD, FD, kD) => {
        (FD = lD(FD, -8388608, 8388607)) < 0 && (FD = FD + 16777216 & 16777215), gD(DD, JD, FD, kD)
      },
      PD = (DD, JD, FD, kD) => {
        kD ? (DD.setUint32(JD + 0, FD, !0), DD.setInt32(JD + 4, Math.floor(FD / 2 ** 32), !0)) : (DD.setInt32(JD + 0, Math.floor(FD / 2 ** 32), !0), DD.setUint32(JD + 4, FD, !0))
      },
      lD = (DD, JD, FD) => Math.max(JD, Math.min(FD, DD)),
      OD = (DD, JD, FD) => DD + (JD - DD) * FD,
      QD = (DD, JD) => DD - Math.floor(DD / JD) * JD,
      XD = "und",
      wD = (DD, JD) => Math.round(DD / JD) * JD,
      WD = (DD, JD) => Math.round(DD * JD) / JD,
      AD = (DD, JD) => Math.floor(DD * JD) / JD,
      DJ = DD => {
        let JD = 0;
        for (; DD;) JD++, DD >>= 1;
        return JD
      },
      JJ = DD => {
        let JD = 0;
        for (; 0 !== DD;) DD &= DD - 1, JD++;
        return JD
      },
      FJ = /^[a-z]{3}$/,
      kJ = DD => FJ.test(DD),
      sJ = 1e6 * (1 + Number.EPSILON),
      UJ = (DD, JD) => {
        const FD = DD < 0 ? -1 : 1;
        let kD = 0,
          sD = 1,
          UD = 1,
          xD = 0,
          dD = DD = Math.abs(DD);
        for (;;) {
          const DD = Math.floor(dD),
            uD = DD * UD + kD,
            pD = DD * xD + sD;
          if (pD > JD) return {
            num: FD * UD,
            den: xD
          };
          if (kD = UD, sD = xD, UD = uD, xD = pD, dD = 1 / (dD - DD), !isFinite(dD)) break
        }
        return {
          num: FD * UD,
          den: xD
        }
      };
    class xJ {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(DD) {
        return this.currentPromise = this.currentPromise.then(DD)
      }
    }
    let dJ = null;
    const uJ = () => null !== dJ ? dJ : dJ = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let pJ = null;
    const zJ = () => null !== pJ ? pJ : pJ = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let jJ = null;
    const tJ = () => null !== jJ ? jJ : jJ = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const eJ = DD => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${DD} is not available in this environment.` : `${DD} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      yJ = DD => DD instanceof DOMException && "QuotaExceededError" === DD.name && /reclaimed/i.test(DD.message),
      hJ = (async () => {})().constructor,
      rJ = DD => DD instanceof hJ || DD instanceof Promise || "function" === typeof DD?.then,
      GJ = (DD, JD) => -1 !== DD ? DD : JD,
      BJ = function*(DD) {
        for (const JD in DD) {
          const FD = DD[JD];
          void 0 !== FD && (yield {
            key: JD,
            value: FD
          })
        }
      },
      LJ = DD => {
        switch (DD.toLowerCase()) {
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
      SJ = DD => {
        let JD = "";
        for (let FD = 0; FD < DD.length; FD++) JD += String.fromCharCode(DD[FD]);
        return btoa(JD)
      },
      fJ = (DD, JD) => {
        if (DD.length !== JD.length) return !1;
        for (let FD = 0; FD < DD.length; FD++)
          if (DD[FD] !== JD[FD]) return !1;
        return !0
      },
      nJ = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      qJ = DD => "number" === typeof DD && !Number.isNaN(DD),
      IJ = (DD, JD) => {
        if (JD.includes("://")) return JD;
        if (DD.includes("://")) {
          const JD = DD.indexOf("?"); - 1 !== JD && (DD = DD.slice(0, JD))
        }
        let FD;
        if (JD.startsWith("/")) {
          const kD = DD.indexOf("://");
          if (-1 === kD) FD = JD;
          else {
            const sD = DD.indexOf("/", kD + 3);
            FD = -1 === sD ? DD + JD : DD.slice(0, sD) + JD
          }
        } else {
          const kD = DD.lastIndexOf("/");
          FD = -1 === kD ? JD : DD.slice(0, kD + 1) + JD
        }
        let kD = "";
        const sD = FD.indexOf("://");
        if (-1 !== sD) {
          const DD = FD.indexOf("/", sD + 3); - 1 !== DD && (kD = FD.slice(0, DD), FD = FD.slice(DD))
        }
        const UD = FD.split("/"),
          xD = [];
        for (const dD of UD) ".." === dD ? xD.pop() : "." !== dD && xD.push(dD);
        return kD + xD.join("/")
      },
      cJ = (DD, JD) => {
        let FD = -1,
          kD = 1 / 0;
        for (let sD = 0; sD < DD.length; sD++) {
          const UD = JD(DD[sD]);
          UD < kD && (kD = UD, FD = sD)
        }
        return FD
      },
      CJ = (DD, JD) => {
        let FD = -1,
          kD = -1 / 0;
        for (let sD = 0; sD < DD.length; sD++) {
          const UD = JD(DD[sD]);
          UD > kD && (kD = UD, FD = sD)
        }
        return FD
      },
      ZJ = DD => {
        kD(Number.isInteger(DD.num)), kD(Number.isInteger(DD.den)), kD(0 !== DD.den);
        let JD = Math.abs(DD.num),
          FD = Math.abs(DD.den);
        for (; 0 !== FD;) {
          const DD = JD % FD;
          JD = FD, FD = DD
        }
        const sD = JD || 1;
        return {
          num: DD.num / sD,
          den: DD.den / sD
        }
      },
      VJ = (DD, JD) => {
        if ("object" !== typeof DD || !DD) throw new TypeError(`${JD} must be an object.`);
        if (!Number.isInteger(DD.left) || DD.left < 0) throw new TypeError(`${JD}.left must be a non-negative integer.`);
        if (!Number.isInteger(DD.top) || DD.top < 0) throw new TypeError(`${JD}.top must be a non-negative integer.`);
        if (!Number.isInteger(DD.width) || DD.width < 0) throw new TypeError(`${JD}.width must be a non-negative integer.`);
        if (!Number.isInteger(DD.height) || DD.height < 0) throw new TypeError(`${JD}.height must be a non-negative integer.`)
      };
    let bJ, TJ = 1;
    const iJ = new Map,
      mJ = new Map,
      KJ = () => "undefined" === typeof window,
      EJ = () => {
        const DD = new Map,
          JD = new Map;
        self.onmessage = FD => {
          const kD = FD.data;
          switch (kD.type) {
            case "set-timeout": {
              const JD = setTimeout((() => {
                DD.delete(kD.timerId), self.postMessage({
                  type: "fire",
                  timerId: kD.timerId
                })
              }), kD.delay);
              DD.set(kD.timerId, JD)
            }
            break;
            case "set-interval": {
              const DD = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: kD.timerId
                })
              }), kD.delay);
              JD.set(kD.timerId, DD)
            }
            break;
            case "clear-timeout": {
              const JD = DD.get(kD.timerId);
              void 0 !== JD && (clearTimeout(JD), DD.delete(kD.timerId))
            }
            break;
            case "clear-interval": {
              const DD = JD.get(kD.timerId);
              void 0 !== DD && (clearInterval(DD), JD.delete(kD.timerId))
            }
          }
        }
      },
      YJ = () => {
        if (bJ) return bJ;
        const DD = `(${EJ.toString()})();`,
          JD = URL.createObjectURL(new Blob([DD], {
            type: "text/javascript"
          }));
        return bJ = new Worker(JD), URL.revokeObjectURL(JD), bJ.onmessage = DD => {
          const JD = DD.data,
            FD = iJ.get(JD.timerId);
          if (FD) return iJ.delete(JD.timerId), void FD();
          const kD = mJ.get(JD.timerId);
          kD && kD()
        }, bJ
      },
      MJ = (DD, JD) => {
        if (KJ()) return {
          id: setInterval(DD, JD)
        };
        const FD = TJ++;
        return mJ.set(FD, (() => {
          DD()
        })), YJ().postMessage({
          type: "set-interval",
          timerId: FD,
          delay: JD
        }), {
          id: FD
        }
      },
      NJ = DD => {
        KJ() ? clearInterval(DD.id) : (kD("number" === typeof DD.id), mJ.delete(DD.id), YJ().postMessage({
          type: "clear-interval",
          timerId: DD.id
        }))
      },
      aJ = DD => new Promise((JD => setTimeout(JD, DD))),
      RJ = DD => Array.isArray(DD) ? DD : [DD];
    class HJ {
      constructor() {
        this._listeners = new Map
      }
      on(DD, JD, FD) {
        this._listeners.has(DD) || this._listeners.set(DD, new Set);
        const kD = {
          Gj: JD,
          once: FD?.once ?? !1
        };
        return this._listeners.get(DD).add(kD), () => {
          this._listeners.get(DD)?.delete(kD)
        }
      }
      _emit() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        const [kD, sD] = JD, UD = this._listeners.get(kD);
        if (UD)
          for (const dD of UD) {
            try {
              dD.Gj(sD)
            } catch (xD) {
              console.error(xD)
            }
            dD.once && UD.delete(dD)
          }
      }
    }
    const oJ = DD => null !== DD && "object" === typeof DD && Object.getPrototypeOf(DD) === Object.prototype && Object.values(DD).every((DD => "string" === typeof DD))
  },
  42639: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => YF,
      g: () => MF,
      h: () => EF,
      l: () => mF,
      m: () => aF
    });
    var kD = FD(42647),
      sD = FD(42662);
    var UD;
    ! function(DD) {
      DD[DD.FrameCount = 1] = "FrameCount", DD[DD.FileSize = 2] = "FileSize", DD[DD.Toc = 4] = "Toc"
    }(UD || (UD = {}));
    var xD = FD(42676),
      dD = FD(42635);
    class uD {
      constructor(DD, JD, FD, kD, sD) {
        this.bytes = DD, this.view = JD, this.offset = FD, this.start = kD, this.end = sD, this.bufferPos = kD - FD
      }
      static tempFromBytes(DD) {
        return new uD(DD, (0, dD.id)(DD), 0, 0, DD.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(DD) {
        this.bufferPos = DD - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(DD) {
        this.bufferPos += DD
      }
      slice(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - DD;
        if (DD < this.start || DD + JD > this.end) throw new RangeError("Slicing outside of original slice.");
        return new uD(this.bytes, this.view, this.offset, DD, DD + JD)
      }
    }
    const pD = (DD, JD) => {
        if (DD.filePos < DD.start || DD.filePos + JD > DD.end) throw new RangeError(`Tried reading [${DD.filePos}, ${DD.filePos+JD}), but slice is [${DD.start}, ${DD.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      zD = (DD, JD) => {
        pD(DD, JD);
        const FD = DD.bytes.subarray(DD.bufferPos, DD.bufferPos + JD);
        return DD.bufferPos += JD, FD
      };
    var jD, tD;
    ! function(DD) {
      DD[DD.Unsynchronisation = 128] = "Unsynchronisation", DD[DD.ExtendedHeader = 64] = "ExtendedHeader", DD[DD.ExperimentalIndicator = 32] = "ExperimentalIndicator", DD[DD.Footer = 16] = "Footer"
    }(jD || (jD = {})),
    function(DD) {
      DD[DD.ISO_8859_1 = 0] = "ISO_8859_1", DD[DD.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", DD[DD.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", DD[DD.UTF_8 = 3] = "UTF_8"
    }(tD || (tD = {}));
    var eD = FD(42637);
    class yD {
      constructor(DD) {
        this.mutex = new dD.b, this.trackTimestampInfo = new WeakMap, this.output = DD
      }
      onTrackClose(DD) {}
      validateTimestamp(DD, JD, FD) {
        let kD = this.trackTimestampInfo.get(DD);
        if (kD) {
          if (FD && (kD.maxTimestampBeforeLastKeyPacket = kD.maxTimestamp), null !== kD.maxTimestampBeforeLastKeyPacket && JD < kD.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${JD}s, but largest timestamp is ${kD.maxTimestampBeforeLastKeyPacket}s.`);
          kD.maxTimestamp = Math.max(kD.maxTimestamp, JD)
        } else {
          if (!FD) throw new Error("First packet must be a key packet.");
          kD = {
            maxTimestamp: JD,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(DD, kD)
        }
      }
    }
    var hD = FD(42668),
      rD = FD(42655);
    var GD = FD(42688),
      BD = FD(42679);
    class LD {
      constructor(DD) {
        this.writer = DD, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(DD) {
        this.helperView.setUint32(0, DD, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(DD) {
        this.helperView.setUint32(0, Math.floor(DD / 2 ** 32), !1), this.helperView.setUint32(4, DD, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(DD) {
        for (let JD = 0; JD < DD.length; JD++) this.helperView.setUint8(JD % 8, DD.charCodeAt(JD)), JD % 8 === 7 && this.writer.write(this.helper);
        DD.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, DD.length % 8))
      }
      writeBox(DD) {
        if (this.offsets.set(DD, this.writer.getPos()), DD.contents && !DD.children) this.writeBoxHeader(DD, DD.size ?? DD.contents.byteLength + 8), this.writer.write(DD.contents);
        else {
          const JD = this.writer.getPos();
          if (this.writeBoxHeader(DD, 0), DD.contents && this.writer.write(DD.contents), DD.children)
            for (const sD of DD.children) sD && this.writeBox(sD);
          const FD = this.writer.getPos(),
            kD = DD.size ?? FD - JD;
          this.writer.seek(JD), this.writeBoxHeader(DD, kD), this.writer.seek(FD)
        }
      }
      writeBoxHeader(DD, JD) {
        this.writeU32(DD.largeSize ? 1 : JD), this.writeAscii(DD.type), DD.largeSize && this.writeU64(JD)
      }
      measureBoxHeader(DD) {
        return 8 + (DD.largeSize ? 8 : 0)
      }
      patchBox(DD) {
        const JD = this.offsets.get(DD);
        (0, dD.N)(void 0 !== JD);
        const FD = this.writer.getPos();
        this.writer.seek(JD), this.writeBox(DD), this.writer.seek(FD)
      }
      measureBox(DD) {
        if (DD.contents && !DD.children) {
          return this.measureBoxHeader(DD) + DD.contents.byteLength
        } {
          let JD = this.measureBoxHeader(DD);
          if (DD.contents && (JD += DD.contents.byteLength), DD.children)
            for (const FD of DD.children) FD && (JD += this.measureBox(FD));
          return JD
        }
      }
    }
    const SD = new Uint8Array(8),
      fD = new DataView(SD.buffer),
      nD = DD => [(DD % 256 + 256) % 256],
      qD = DD => (fD.setUint16(0, DD, !1), [SD[0], SD[1]]),
      ID = DD => (fD.setInt16(0, DD, !1), [SD[0], SD[1]]),
      cD = DD => (fD.setUint32(0, DD, !1), [SD[1], SD[2], SD[3]]),
      CD = DD => (fD.setUint32(0, DD, !1), [SD[0], SD[1], SD[2], SD[3]]),
      ZD = DD => (fD.setInt32(0, DD, !1), [SD[0], SD[1], SD[2], SD[3]]),
      VD = DD => (fD.setUint32(0, Math.floor(DD / 2 ** 32), !1), fD.setUint32(4, DD, !1), [SD[0], SD[1], SD[2], SD[3], SD[4], SD[5], SD[6], SD[7]]),
      bD = DD => (fD.setInt32(0, Math.floor(DD / 2 ** 32), !1), fD.setUint32(4, DD, !1), [SD[0], SD[1], SD[2], SD[3], SD[4], SD[5], SD[6], SD[7]]),
      TD = DD => (fD.setInt16(0, 256 * DD, !1), [SD[0], SD[1]]),
      iD = DD => (fD.setInt32(0, 65536 * DD, !1), [SD[0], SD[1], SD[2], SD[3]]),
      mD = DD => (fD.setInt32(0, 2 ** 30 * DD, !1), [SD[0], SD[1], SD[2], SD[3]]),
      KD = (DD, JD) => {
        const FD = [];
        let kD = DD;
        do {
          let DD = 127 & kD;
          kD >>= 7, FD.length > 0 && (DD |= 128), FD.push(DD), void 0 !== JD && JD--
        } while (kD > 0 || JD);
        return FD.reverse()
      },
      ED = function(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FD = Array(DD.length).fill(null).map(((JD, FD) => DD.charCodeAt(FD)));
        return JD && FD.push(0), FD
      },
      YD = DD => [iD(DD[0]), iD(DD[1]), mD(DD[2]), iD(DD[3]), iD(DD[4]), mD(DD[5]), iD(DD[6]), iD(DD[7]), mD(DD[8])],
      MD = (DD, JD, FD) => ({
        type: DD,
        contents: JD && new Uint8Array(JD.flat(10)),
        children: FD
      }),
      ND = (DD, JD, FD, kD, sD) => MD(DD, [nD(JD), cD(FD), kD ?? []], sD),
      aD = () => MD("styp", [ED("iso5"), CD(0), ED("iso5"), ED("iso6"), ED("mp41"), ED("cmfc"), ED("dash")]),
      RD = (DD, JD) => {
        const FD = Math.max(0, DD.minWrittenTimestamp);
        let kD = Math.max(0, DD.maxWrittenEndTimestamp - FD);
        return Number.isFinite(kD) || (kD = 0), ND("sidx", 1, 0, [CD(1), CD(zF), VD(tF(FD, zF)), VD(0), qD(0), qD(1), CD(2147483647 & JD), CD(tF(kD, zF)), CD(0)])
      },
      HD = DD => ({
        type: "mdat",
        largeSize: DD
      }),
      oD = DD => MD("moov", void 0, [gD(DD.creationTime, DD.trackDatas), ...DD.trackDatas.map((JD => vD(JD, DD.creationTime))), DD.isFragmented ? TJ(DD.trackDatas) : null, PJ(DD)]),
      gD = (DD, JD) => {
        const FD = Math.max(0, ...JD.map((DD => Math.max(0, tF(eF(DD), zF) + tF(DD.startTimestampOffset ?? 0, zF))))),
          kD = Math.max(0, ...JD.map((DD => DD.track.id))) + 1,
          sD = !(0, dD.Yb)(DD) || !(0, dD.Yb)(FD),
          UD = sD ? VD : CD;
        return ND("mvhd", +sD, 0, [UD(DD), UD(DD), CD(zF), UD(FD), iD(1), TD(1), Array(10).fill(0), YD(dD.l), Array(24).fill(0), CD(kD)])
      },
      vD = (DD, JD) => {
        const FD = jF(DD),
          kD = null !== DD.startTimestampOffset && 0 !== DD.startTimestampOffset;
        return MD("trak", void 0, [PD(DD, JD), kD ? lD(DD) : null, OD(DD, JD), void 0 !== FD.name ? MD("udta", void 0, [MD("name", [...dD.dd.encode(FD.name)])]) : null])
      },
      PD = (DD, JD) => {
        const FD = Math.max(0, tF(eF(DD), zF) + tF(DD.startTimestampOffset ?? 0, zF)),
          kD = !(0, dD.Yb)(JD) || !(0, dD.Yb)(FD),
          sD = kD ? VD : CD;
        let UD;
        if ("video" === DD.type && DD.track.metadata.transformationMatrix) UD = DD.track.metadata.transformationMatrix;
        else if ("video" === DD.type) {
          const {
            rotation: JD,
            flip: FD
          } = DD.track.metadata, kD = (0, dD.oc)((0, dD.Gc)(JD ?? 0), (0, dD.Lc)(FD ? -1 : 1, 1));
          UD = (0, dD.X)(kD, DD.info.width, DD.info.height)
        } else UD = dD.l;
        let xD = 2;
        !1 !== DD.track.metadata.disposition?.default && (xD |= 1);
        const uD = "video" === DD.type ? 0 : "audio" === DD.type ? 1 : "subtitle" === DD.type ? 2 : (0, dD.J)(DD);
        return ND("tkhd", +kD, xD, [sD(JD), sD(JD), CD(DD.track.id), CD(0), sD(FD), Array(8).fill(0), qD(0), qD(uD), TD("audio" === DD.type ? 1 : 0), qD(0), YD(UD), iD("video" === DD.type ? DD.info.width : 0), iD("video" === DD.type ? DD.info.height : 0)])
      },
      lD = DD => {
        const JD = DD.startTimestampOffset;
        if ((0, dD.N)(null !== JD), JD > 0) {
          const FD = tF(JD, zF),
            kD = tF(eF(DD), zF),
            sD = !(0, dD.Yb)(FD) || !(0, dD.Yb)(kD),
            UD = sD ? VD : CD,
            xD = sD ? bD : ZD;
          return MD("edts", void 0, [ND("elst", sD ? 1 : 0, 0, [CD(2), UD(FD), xD(-1), iD(1), UD(kD), xD(0), iD(1)])])
        } {
          const FD = tF(-JD, DD.timescale),
            kD = Math.max(0, tF(eF(DD), zF) + tF(JD, zF)),
            sD = !(0, dD.Lb)(FD) || !(0, dD.Yb)(kD),
            UD = sD ? VD : CD,
            xD = sD ? bD : ZD;
          return MD("edts", void 0, [ND("elst", sD ? 1 : 0, 0, [CD(1), UD(kD), xD(FD), iD(1)])])
        }
      },
      OD = (DD, JD) => MD("mdia", void 0, [QD(DD, JD), WD(!0, XD[DD.type], wD[DD.type]), AD(DD)]),
      QD = (DD, JD) => {
        const FD = tF(eF(DD), DD.timescale),
          kD = !(0, dD.Yb)(JD) || !(0, dD.Yb)(FD),
          sD = kD ? VD : CD;
        return ND("mdhd", +kD, 0, [sD(JD), sD(JD), CD(DD.timescale), sD(FD), qD(xF(DD.track.metadata.languageCode ?? dD.A)), qD(0)])
      },
      XD = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      wD = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      WD = function(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return ND("hdlr", 0, 0, [DD ? ED("mhlr") : CD(0), ED(JD), ED(kD), CD(0), CD(0), ED(FD, !0)])
      },
      AD = DD => MD("minf", void 0, [DJ[DD.type](), JJ(), sJ(DD)]),
      DJ = {
        video: () => ND("vmhd", 0, 1, [qD(0), qD(0), qD(0), qD(0)]),
        audio: () => ND("smhd", 0, 0, [qD(0), qD(0)]),
        subtitle: () => ND("nmhd", 0, 0)
      },
      JJ = () => MD("dinf", void 0, [FJ()]),
      FJ = () => ND("dref", 0, 0, [CD(1)], [kJ()]),
      kJ = () => ND("url ", 0, 1),
      sJ = DD => {
        const JD = DD.compositionTimeOffsetTable.length > 1 || DD.compositionTimeOffsetTable.some((DD => 0 !== DD.sampleCompositionTimeOffset));
        return MD("stbl", void 0, [UJ(DD), qJ(DD), JD ? VJ(DD) : null, JD ? bJ(DD) : null, cJ(DD), CJ(DD), ZJ(DD), IJ(DD)])
      },
      UJ = DD => {
        let JD;
        if ("video" === DD.type) JD = xJ(DF(DD.track.source._codec, DD.info.decoderConfig.codec), DD);
        else if ("audio" === DD.type) {
          const FD = FF(DD.track.source._codec, DD.info.decoderConfig.codec, DD.muxer.isQuickTime);
          (0, dD.N)(FD), JD = jJ(FD, DD)
        } else "subtitle" === DD.type && (JD = nJ(sF[DD.track.source._codec], DD));
        return (0, dD.N)(JD), ND("stsd", 0, 0, [CD(1)], [JD])
      },
      xJ = (DD, JD) => MD(DD, [Array(6).fill(0), qD(1), qD(0), qD(0), Array(12).fill(0), qD(JD.info.width), qD(JD.info.height), CD(4718592), CD(4718592), CD(0), qD(1), nD(BD.d.length), ED(BD.d), Array(31 - BD.d.length).fill(0), qD(JD.info.hasAlphaChannel ? 32 : 24), ID(65535)], [JF[JD.track.source._codec]?.(JD) ?? null, uJ(JD), (0, dD.eb)(JD.info.decoderConfig.colorSpace) ? null : pJ(JD), dJ(JD)]),
      dJ = DD => 0 === DD.avgBitrate && 0 === DD.maxBitrate ? null : MD("btrt", [CD(0), CD(DD.maxBitrate), CD(DD.avgBitrate)]),
      uJ = DD => DD.info.pixelAspectRatio.num === DD.info.pixelAspectRatio.den ? null : MD("pasp", [CD(DD.info.pixelAspectRatio.num), CD(DD.info.pixelAspectRatio.den)]),
      pJ = DD => {
        const JD = DD.info.decoderConfig.colorSpace;
        return MD("colr", [ED(DD.muxer.isQuickTime ? "nclc" : "nclx"), qD(null != JD?.primaries ? dD.d[JD.primaries] : 2), qD(null != JD?.transfer ? dD.v[JD.transfer] : 2), qD(null != JD?.matrix ? dD.n[JD.matrix] : 2), DD.muxer.isQuickTime ? [] : nD((JD?.fullRange ? 1 : 0) << 7)])
      },
      zJ = DD => {
        if (!DD.info.decoderConfig) return null;
        const JD = DD.info.decoderConfig,
          FD = JD.codec.split("."),
          kD = Number(FD[1]),
          sD = Number(FD[2]),
          UD = (Number(FD[3]) << 4) + ((FD[4] ? Number(FD[4]) : 1) << 1) + (FD[8] ? Number(FD[8]) : Number(JD.colorSpace?.fullRange ?? 0)),
          xD = FD[5] ? Number(FD[5]) : JD.colorSpace?.primaries ? dD.d[JD.colorSpace.primaries] : 1,
          uD = FD[6] ? Number(FD[6]) : JD.colorSpace?.transfer ? dD.v[JD.colorSpace.transfer] : 1,
          pD = FD[7] ? Number(FD[7]) : JD.colorSpace?.matrix ? dD.n[JD.colorSpace.matrix] : 1;
        return ND("vpcC", 1, 0, [nD(kD), nD(sD), nD(UD), nD(xD), nD(uD), nD(pD), qD(0)])
      },
      jJ = (DD, JD) => {
        let FD, kD = 0,
          UD = 16;
        const xD = sD.m.includes(JD.track.source._codec);
        if (xD) {
          const DD = JD.track.source._codec,
            {
              sampleSize: FD
            } = (0, sD.Q)(DD);
          UD = 8 * FD, UD > 16 && (kD = 1)
        }
        if (JD.muxer.isQuickTime && (kD = 1), 0 === kD) FD = [Array(6).fill(0), qD(1), qD(kD), qD(0), CD(0), qD(JD.info.numberOfChannels), qD(UD), qD(0), qD(0), qD(JD.info.sampleRate < 65536 ? JD.info.sampleRate : 0), qD(0)];
        else {
          const DD = xD ? 0 : -2;
          FD = [Array(6).fill(0), qD(1), qD(kD), qD(0), CD(0), qD(JD.info.numberOfChannels), qD(Math.min(UD, 16)), ID(DD), qD(0), qD(JD.info.sampleRate < 65536 ? JD.info.sampleRate : 0), qD(0), xD ? [CD(1), CD(UD / 8), CD(JD.info.numberOfChannels * UD / 8)] : [CD(0), CD(0), CD(0)], CD(2)]
        }
        return MD(DD, FD, [kF(JD.track.source._codec, JD.muxer.isQuickTime)?.(JD) ?? null, dJ(JD)])
      },
      tJ = DD => {
        let JD;
        switch (DD.track.source._codec) {
          case "aac":
            JD = 64;
            break;
          case "mp3":
            JD = 107;
            break;
          case "vorbis":
            JD = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${DD.track.source._codec}`)
        }
        let FD = [...nD(JD), ...nD(21), ...cD(0), ...CD(DD.maxBitrate), ...CD(DD.avgBitrate)];
        if (DD.info.decoderConfig.description) {
          const JD = (0, dD.kd)(DD.info.decoderConfig.description);
          FD = [...FD, ...nD(5), ...KD(JD.byteLength), ...JD]
        }
        return FD = [...qD(1), ...nD(0), ...nD(4), ...KD(FD.length), ...FD, ...nD(6), ...nD(1), ...nD(2)], FD = [...nD(3), ...KD(FD.length), ...FD], ND("esds", 0, 0, FD)
      },
      eJ = DD => MD("wave", void 0, [yJ(DD), hJ(DD), MD("\0\0\0\0")]),
      yJ = DD => MD("frma", [ED(FF(DD.track.source._codec, DD.info.decoderConfig.codec, DD.muxer.isQuickTime))]),
      hJ = DD => {
        const {
          littleEndian: JD
        } = (0, sD.Q)(DD.track.source._codec);
        return MD("enda", [qD(+JD)])
      },
      rJ = DD => {
        let JD = DD.info.numberOfChannels,
          FD = 3840,
          kD = DD.info.sampleRate,
          sD = 0,
          UD = 0,
          xD = new Uint8Array(0);
        const uD = DD.info.decoderConfig?.description;
        if (uD) {
          (0, dD.N)(uD.byteLength >= 18);
          const DD = (0, dD.kd)(uD),
            pD = (0, hD.pb)(DD);
          JD = pD.outputChannelCount, FD = pD.preSkip, kD = pD.inputSampleRate, sD = pD.outputGain, UD = pD.channelMappingFamily, pD.channelMappingTable && (xD = pD.channelMappingTable)
        }
        return MD("dOps", [nD(0), nD(JD), qD(FD), CD(kD), ID(sD), nD(UD), ...xD])
      },
      GJ = DD => {
        const JD = DD.info.decoderConfig?.description;
        (0, dD.N)(JD);
        const FD = (0, dD.kd)(JD);
        return ND("dfLa", 0, 0, [...FD.subarray(4)])
      },
      BJ = DD => {
        const {
          littleEndian: JD,
          sampleSize: FD
        } = (0, sD.Q)(DD.track.source._codec);
        return ND("pcmC", 0, 0, [nD(+JD), nD(8 * FD)])
      },
      LJ = DD => {
        (0, dD.N)(DD.info.primingPacket);
        const JD = (0, hD.gb)(DD.info.primingPacket.data);
        if (!JD) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const FD = new Uint8Array(3),
          kD = new rD.d(FD);
        return kD.writeBits(2, JD.fscod), kD.writeBits(5, JD.bsid), kD.writeBits(3, JD.bsmod), kD.writeBits(3, JD.acmod), kD.writeBits(1, JD.lfeon), kD.writeBits(5, JD.bitRateCode), kD.writeBits(5, 0), MD("dac3", [...FD])
      },
      SJ = DD => {
        (0, dD.N)(DD.info.primingPacket);
        const JD = (0, hD.mb)(DD.info.primingPacket.data);
        if (!JD) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let FD = 16;
        for (const xD of JD.substreams) FD += 23, xD.numDepSub > 0 ? FD += 9 : FD += 1;
        const kD = Math.ceil(FD / 8),
          sD = new Uint8Array(kD),
          UD = new rD.d(sD);
        UD.writeBits(13, JD.dataRate), UD.writeBits(3, JD.substreams.length - 1);
        for (const xD of JD.substreams) UD.writeBits(2, xD.fscod), UD.writeBits(5, xD.bsid), UD.writeBits(1, 0), UD.writeBits(1, 0), UD.writeBits(3, xD.bsmod), UD.writeBits(3, xD.acmod), UD.writeBits(1, xD.lfeon), UD.writeBits(3, 0), UD.writeBits(4, xD.numDepSub), xD.numDepSub > 0 ? UD.writeBits(9, xD.chanLoc) : UD.writeBits(1, 0);
        return MD("dec3", [...sD])
      },
      fJ = DD => {
        (0, dD.N)(DD.info.primingPacket);
        const JD = (0, hD.kb)(DD.info.primingPacket.data);
        if (!JD) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return MD("ddts", [...(0, hD.u)(JD)])
      },
      nJ = (DD, JD) => MD(DD, [Array(6).fill(0), qD(1)], [UF[JD.track.source._codec](JD), dJ(JD)]),
      qJ = DD => ND("stts", 0, 0, [CD(DD.timeToSampleTable.length), DD.timeToSampleTable.map((DD => [CD(DD.sampleCount), CD(DD.sampleDelta)]))]),
      IJ = DD => {
        if (DD.samples.every((DD => "key" === DD.type))) return null;
        const JD = [...DD.samples.entries()].filter((DD => {
          let [, JD] = DD;
          return "key" === JD.type
        }));
        return ND("stss", 0, 0, [CD(JD.length), JD.map((DD => {
          let [JD] = DD;
          return CD(JD + 1)
        }))])
      },
      cJ = DD => ND("stsc", 0, 0, [CD(DD.compactlyCodedChunkTable.length), DD.compactlyCodedChunkTable.map((DD => [CD(DD.firstChunk), CD(DD.samplesPerChunk), CD(1)]))]),
      CJ = DD => {
        if ("audio" === DD.type && DD.info.requiresPcmTransformation) {
          const {
            sampleSize: JD
          } = (0, sD.Q)(DD.track.source._codec);
          return ND("stsz", 0, 0, [CD(JD * DD.info.numberOfChannels), CD(DD.samples.reduce(((JD, FD) => JD + tF(FD.duration, DD.timescale)), 0))])
        }
        return ND("stsz", 0, 0, [CD(0), CD(DD.samples.length), DD.samples.map((DD => CD(DD.size)))])
      },
      ZJ = DD => DD.finalizedChunks.length > 0 && (0, dD.gc)(DD.finalizedChunks).offset >= 2 ** 32 ? ND("co64", 0, 0, [CD(DD.finalizedChunks.length), DD.finalizedChunks.map((DD => VD(DD.offset)))]) : ND("stco", 0, 0, [CD(DD.finalizedChunks.length), DD.finalizedChunks.map((DD => CD(DD.offset)))]),
      VJ = DD => ND("ctts", 1, 0, [CD(DD.compositionTimeOffsetTable.length), DD.compositionTimeOffsetTable.map((DD => [CD(DD.sampleCount), ZD(DD.sampleCompositionTimeOffset)]))]),
      bJ = DD => {
        let JD = 1 / 0,
          FD = -1 / 0,
          kD = 1 / 0,
          sD = -1 / 0;
        (0, dD.N)(DD.compositionTimeOffsetTable.length > 0), (0, dD.N)(DD.samples.length > 0);
        for (let xD = 0; xD < DD.compositionTimeOffsetTable.length; xD++) {
          const kD = DD.compositionTimeOffsetTable[xD];
          JD = Math.min(JD, kD.sampleCompositionTimeOffset), FD = Math.max(FD, kD.sampleCompositionTimeOffset)
        }
        for (let xD = 0; xD < DD.samples.length; xD++) {
          const JD = DD.samples[xD];
          kD = Math.min(kD, tF(JD.timestamp, DD.timescale)), sD = Math.max(sD, tF(JD.timestamp + JD.duration, DD.timescale))
        }
        const UD = Math.max(-JD, 0);
        return sD >= 2 ** 31 ? null : ND("cslg", 0, 0, [ZD(UD), ZD(JD), ZD(FD), ZD(kD), ZD(sD)])
      },
      TJ = DD => MD("mvex", void 0, DD.map(iJ)),
      iJ = DD => ND("trex", 0, 0, [CD(DD.track.id), CD(1), CD(0), CD(0), CD(0)]),
      mJ = (DD, JD) => MD("moof", void 0, [KJ(DD), ...JD.map(YJ)]),
      KJ = DD => ND("mfhd", 0, 0, [CD(DD)]),
      EJ = DD => {
        let JD = 0,
          FD = 0;
        const kD = "delta" === DD.type;
        return FD |= +kD, JD |= kD ? 1 : 2, JD << 24 | FD << 16
      },
      YJ = DD => MD("traf", void 0, [MJ(DD), NJ(DD), aJ(DD)]),
      MJ = DD => {
        (0, dD.N)(DD.currentChunk);
        let JD = 0;
        JD |= 8, JD |= 16, JD |= 32, JD |= 131072;
        const FD = DD.currentChunk.samples[1] ?? DD.currentChunk.samples[0],
          kD = {
            duration: FD.timescaleUnitsToNextSample,
            size: FD.size,
            flags: EJ(FD)
          };
        return ND("tfhd", 0, 131128, [CD(DD.track.id), CD(kD.duration), CD(kD.size), CD(kD.flags)])
      },
      NJ = DD => ((0, dD.N)(DD.currentChunk), ND("tfdt", 1, 0, [VD(tF(DD.currentChunk.startTimestamp, DD.timescale))])),
      aJ = DD => {
        (0, dD.N)(DD.currentChunk);
        const JD = DD.currentChunk.samples.map((DD => DD.timescaleUnitsToNextSample)),
          FD = DD.currentChunk.samples.map((DD => DD.size)),
          kD = DD.currentChunk.samples.map(EJ),
          sD = DD.currentChunk.samples.map((JD => tF(JD.timestamp - JD.decodeTimestamp, DD.timescale))),
          UD = new Set(JD),
          xD = new Set(FD),
          uD = new Set(kD),
          pD = new Set(sD),
          zD = 2 === uD.size && kD[0] !== kD[1],
          jD = UD.size > 1,
          tD = xD.size > 1,
          eD = !zD && uD.size > 1,
          yD = pD.size > 1 || [...pD].some((DD => 0 !== DD));
        let hD = 0;
        return hD |= 1, hD |= 4 * +zD, hD |= 256 * +jD, hD |= 512 * +tD, hD |= 1024 * +eD, hD |= 2048 * +yD, ND("trun", 1, hD, [CD(DD.currentChunk.samples.length), CD(DD.currentChunk.offset - DD.currentChunk.moofOffset || 0), zD ? CD(kD[0]) : [], DD.currentChunk.samples.map(((DD, UD) => [jD ? CD(JD[UD]) : [], tD ? CD(FD[UD]) : [], eD ? CD(kD[UD]) : [], yD ? ZD(sD[UD]) : []]))])
      },
      RJ = DD => ND("tfra", 1, 0, [CD(DD.track.id), CD(63), CD(DD.finalizedChunks.length), DD.finalizedChunks.map((JD => [VD(tF(JD.samples[0].timestamp, DD.timescale)), VD(JD.moofOffset), CD(JD.trafIndex + 1), CD(1), CD(1)]))]),
      HJ = () => ND("mfro", 0, 0, [CD(0)]),
      oJ = () => MD("vtte"),
      gJ = (DD, JD, FD, kD, sD) => MD("vttc", void 0, [null !== sD ? MD("vsid", [ZD(sD)]) : null, null !== FD ? MD("iden", [...dD.dd.encode(FD)]) : null, null !== JD ? MD("ctim", [...dD.dd.encode((0, GD.h)(JD))]) : null, null !== kD ? MD("sttg", [...dD.dd.encode(kD)]) : null, MD("payl", [...dD.dd.encode(DD)])]),
      vJ = DD => MD("vtta", [...dD.dd.encode(DD)]),
      PJ = DD => {
        const JD = [],
          FD = DD.format._options.metadataFormat ?? "auto",
          kD = DD.output._metadataTags;
        if ("mdir" === FD || "auto" === FD && !DD.isQuickTime) {
          const DD = wJ(kD);
          DD && JD.push(DD)
        } else if ("mdta" === FD) {
          const DD = WJ(kD);
          DD && JD.push(DD)
        } else("udta" === FD || "auto" === FD && DD.isQuickTime) && lJ(JD, DD.output._metadataTags);
        return 0 === JD.length ? null : MD("udta", void 0, JD)
      },
      lJ = (DD, JD) => {
        for (const {
            key: FD,
            value: kD
          }
          of(0, dD.ec)(JD)) switch (FD) {
          case "title":
            DD.push(OJ("\xa9nam", kD));
            break;
          case "description":
            DD.push(OJ("\xa9des", kD));
            break;
          case "artist":
            DD.push(OJ("\xa9ART", kD));
            break;
          case "album":
            DD.push(OJ("\xa9alb", kD));
            break;
          case "albumArtist":
            DD.push(OJ("albr", kD));
            break;
          case "genre":
            DD.push(OJ("\xa9gen", kD));
            break;
          case "date":
            DD.push(OJ("\xa9day", kD.toISOString().slice(0, 10)));
            break;
          case "comment":
            DD.push(OJ("\xa9cmt", kD));
            break;
          case "lyrics":
            DD.push(OJ("\xa9lyr", kD));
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
            (0, dD.J)(FD)
        }
        if (JD.raw)
          for (const FD in JD.raw) {
            const kD = JD.raw[FD];
            null == kD || 4 !== FD.length || DD.some((DD => DD.type === FD)) || ("string" === typeof kD ? DD.push(OJ(FD, kD)) : kD instanceof Uint8Array && DD.push(MD(FD, Array.from(kD))))
          }
      },
      OJ = (DD, JD) => {
        const FD = dD.dd.encode(JD);
        return MD(DD, [qD(FD.length), qD(xF("und")), Array.from(FD)])
      },
      QJ = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      XJ = (DD, JD) => {
        const FD = [];
        for (const {
            key: kD,
            value: sD
          }
          of(0, dD.ec)(DD)) switch (kD) {
          case "title":
            FD.push({
              key: JD ? "title" : "\xa9nam",
              value: AJ(sD)
            });
            break;
          case "description":
            FD.push({
              key: JD ? "description" : "\xa9des",
              value: AJ(sD)
            });
            break;
          case "artist":
            FD.push({
              key: JD ? "artist" : "\xa9ART",
              value: AJ(sD)
            });
            break;
          case "album":
            FD.push({
              key: JD ? "album" : "\xa9alb",
              value: AJ(sD)
            });
            break;
          case "albumArtist":
            FD.push({
              key: JD ? "album_artist" : "aART",
              value: AJ(sD)
            });
            break;
          case "comment":
            FD.push({
              key: JD ? "comment" : "\xa9cmt",
              value: AJ(sD)
            });
            break;
          case "genre":
            FD.push({
              key: JD ? "genre" : "\xa9gen",
              value: AJ(sD)
            });
            break;
          case "beatsPerMinute":
            JD || FD.push({
              key: "tmpo",
              value: MD("data", [CD(21), CD(0), qD(sD)])
            });
            break;
          case "lyrics":
            FD.push({
              key: JD ? "lyrics" : "\xa9lyr",
              value: AJ(sD)
            });
            break;
          case "date":
            FD.push({
              key: JD ? "date" : "\xa9day",
              value: AJ(sD.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const DD of sD) "coverFront" === DD.kind && FD.push({
              key: "covr",
              value: MD("data", [CD(QJ[DD.mimeType] ?? 0), CD(0), Array.from(DD.data)])
            });
            break;
          case "trackNumber":
            if (JD) {
              const JD = void 0 !== DD.tracksTotal ? `${sD}/${DD.tracksTotal}` : sD.toString();
              FD.push({
                key: "track",
                value: AJ(JD)
              })
            } else FD.push({
              key: "trkn",
              value: MD("data", [CD(0), CD(0), qD(0), qD(sD), qD(DD.tracksTotal ?? 0), qD(0)])
            });
            break;
          case "discNumber":
            JD || FD.push({
              key: "disc",
              value: MD("data", [CD(0), CD(0), qD(0), qD(sD), qD(DD.discsTotal ?? 0), qD(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, dD.J)(kD)
        }
        if (DD.raw)
          for (const kD in DD.raw) {
            const sD = DD.raw[kD];
            null == sD || !JD && 4 !== kD.length || FD.some((DD => DD.key === kD)) || ("string" === typeof sD ? FD.push({
              key: kD,
              value: AJ(sD)
            }) : sD instanceof Uint8Array ? FD.push({
              key: kD,
              value: MD("data", [CD(0), CD(0), Array.from(sD)])
            }) : sD instanceof eD.k && FD.push({
              key: kD,
              value: MD("data", [CD(QJ[sD.mimeType] ?? 0), CD(0), Array.from(sD.data)])
            }))
          }
        return FD
      },
      wJ = DD => {
        const JD = XJ(DD, !1);
        return 0 === JD.length ? null : ND("meta", 0, 0, void 0, [WD(!1, "mdir", "", "appl"), MD("ilst", void 0, JD.map((DD => MD(DD.key, void 0, [DD.value]))))])
      },
      WJ = DD => {
        const JD = XJ(DD, !0);
        return 0 === JD.length ? null : MD("meta", void 0, [WD(!1, "mdta", ""), ND("keys", 0, 0, [CD(JD.length)], JD.map((DD => MD("mdta", [...dD.dd.encode(DD.key)])))), MD("ilst", void 0, JD.map(((DD, JD) => {
          const FD = String.fromCharCode(...CD(JD + 1));
          return MD(FD, void 0, [DD.value])
        })))])
      },
      AJ = DD => MD("data", [CD(1), CD(0), ...dD.dd.encode(DD)]),
      DF = (DD, JD) => {
        switch (DD) {
          case "avc":
            return JD.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return JD
        }
      },
      JF = {
        avc: DD => DD.info.decoderConfig && MD("avcC", [...(0, dD.kd)(DD.info.decoderConfig.description)]),
        hevc: DD => DD.info.decoderConfig && MD("hvcC", [...(0, dD.kd)(DD.info.decoderConfig.description)]),
        vp8: zJ,
        vp9: zJ,
        av1: DD => MD("av1C", (0, sD.A)(DD.info.decoderConfig.codec)),
        prores: null
      },
      FF = (DD, JD, FD) => {
        switch (DD) {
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
            return JD
        }
        if (FD) switch (DD) {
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
        } else switch (DD) {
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
      kF = (DD, JD) => {
        switch (DD) {
          case "aac":
          case "mp3":
          case "vorbis":
            return tJ;
          case "opus":
            return rJ;
          case "flac":
            return GJ;
          case "ac3":
            return LJ;
          case "eac3":
            return SJ;
          case "dts":
            return fJ
        }
        if (JD) switch (DD) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return eJ
        } else switch (DD) {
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
            return BJ
        }
        return null
      },
      sF = {
        webvtt: "wvtt"
      },
      UF = {
        webvtt: DD => MD("vttC", [...dD.dd.encode(DD.info.config.description)])
      },
      xF = DD => {
        (0, dD.N)(3 === DD.length);
        let JD = 0;
        for (let FD = 0; FD < 3; FD++) JD <<= 5, JD += DD.charCodeAt(FD) - 96;
        return JD
      };
    var dF = FD(42691),
      uF = FD(42699);
    const pF = DD => {
        const JD = DD.filePos,
          FD = zD(DD, 9),
          kD = new rD.d(FD);
        if (4095 !== kD.readBits(12)) return null;
        kD.skipBits(1);
        if (0 !== kD.readBits(2)) return null;
        const sD = kD.readBits(1),
          UD = kD.readBits(2) + 1,
          xD = kD.readBits(4);
        if (15 === xD) return null;
        kD.skipBits(1);
        const dD = kD.readBits(3);
        if (0 === dD) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        kD.skipBits(1), kD.skipBits(1), kD.skipBits(1), kD.skipBits(1);
        const uD = kD.readBits(13);
        kD.skipBits(11);
        const pD = kD.readBits(2) + 1;
        if (1 !== pD) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let jD = null;
        return 1 === sD ? DD.filePos -= 2 : jD = kD.readBits(16), {
          objectType: UD,
          samplingFrequencyIndex: xD,
          channelConfiguration: dD,
          frameLength: uD,
          numberOfAacFrames: pD,
          crcCheck: jD,
          startPos: JD
        }
      },
      zF = 57600,
      jF = DD => {
        const JD = {},
          FD = DD.track;
        return void 0 !== FD.metadata.name && (JD.name = FD.metadata.name), JD
      },
      tF = function(DD, JD) {
        const FD = DD * JD;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(FD) : FD
      },
      eF = DD => {
        if (0 === DD.samples.length) return 0;
        let JD = 1 / 0,
          FD = -1 / 0;
        for (let kD = 0; kD < DD.samples.length; kD++) {
          const sD = DD.samples[kD];
          sD.timestamp < JD && (JD = sD.timestamp), sD.timestamp + sD.duration > FD && (FD = sD.timestamp + sD.duration)
        }
        return JD === 1 / 0 ? 0 : FD - JD
      };
    class yF extends yD {
      constructor(DD, JD) {
        super(DD), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new uF.c, this.auxWriter = new dF.c(this.auxTarget, !1), this.auxBoxWriter = new LD(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, dD.yc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = JD, this.formatOptions = {
          ...JD._options
        }, this.isQuickTime = JD instanceof MF, this.isCmaf = JD instanceof YF, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (JD instanceof YF ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const DD = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((DD => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : DD instanceof uF.c)), this.boxWriter = new LD(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof uF.c && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const DD = await this.output._getInitTarget(),
            JD = new dF.c(DD, !0);
          JD.start(), this.initWriter = JD, this.initBoxWriter = new LD(JD)
        }
        const JD = this.output.tracks.some((DD => DD.isVideoTrack() && "avc" === DD.source._codec));
        {
          const DD = this.initBoxWriter ?? this.boxWriter;
          if ((0, dD.N)(DD), this.formatOptions.onFtyp && DD.writer.startTrackingWrites(), DD.writeBox((DD => {
              const JD = 512;
              return DD.isQuickTime ? MD("ftyp", [ED("qt  "), CD(JD), ED("qt  ")]) : DD.fragmented ? DD.cmaf ? MD("ftyp", [ED("iso5"), CD(JD), ED("iso5"), ED("iso6"), ED("mp41"), ED("cmfc"), ED("dash")]) : MD("ftyp", [ED("iso5"), CD(JD), ED("iso5"), ED("iso6"), ED("mp41")]) : MD("ftyp", [ED("isom"), CD(JD), ED("isom"), DD.holdsAvc ? ED("avc1") : [], ED("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: JD,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: JD,
              start: FD
            } = DD.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(JD, FD)
          }
          this.ftypSize = DD.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const FD of this.output.tracks)
            if (void 0 === FD.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, dD.N)(this.writer), (0, dD.N)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = HD(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const FD of this.output.tracks) FD.isVideoTrack() && FD.metadata.decoderConfig ? this.getVideoTrackData(FD, FD.metadata.primingPacket ?? null, {
          decoderConfig: FD.metadata.decoderConfig
        }) : FD.isAudioTrack() && FD.metadata.decoderConfig && this.getAudioTrackData(FD, FD.metadata.primingPacket ?? null, {
          decoderConfig: FD.metadata.decoderConfig
        });
        DD()
      }
      allTracksAreKnown() {
        for (const DD of this.output.tracks)
          if (!DD.source._closed && !this.trackDatas.some((JD => JD.track === DD))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const DD = this.trackDatas.map((DD => {
          if ("video" === DD.type) return DD.info.decoderConfig.codec;
          if ("audio" === DD.type) return DD.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [DD.track.source._codec]
        }));
        return (DD => {
          let JD = (DD.hasVideo ? "video/" : DD.hasAudio ? "audio/" : "application/") + (DD.isQuickTime ? "quicktime" : "mp4");
          DD.codecStrings.length > 0 && (JD += `; codecs="${[...new Set(DD.codecStrings)].join(", ")}"`);
          return JD
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((DD => "video" === DD.type)),
          hasAudio: this.trackDatas.some((DD => "audio" === DD.type)),
          codecStrings: DD
        })
      }
      getVideoTrackData(DD, JD, FD) {
        const kD = this.trackDatas.find((JD => JD.track === DD));
        if (kD) return kD;
        (0, sD.Y)(FD, DD.source._codec), (0, dD.N)(FD), (0, dD.N)(FD.decoderConfig);
        const UD = {
          ...FD.decoderConfig
        };
        (0, dD.N)(void 0 !== UD.codedWidth), (0, dD.N)(void 0 !== UD.codedHeight);
        let xD = !1;
        if ("avc" !== DD.source._codec || UD.description) {
          if ("hevc" === DD.source._codec && !UD.description) {
            if (!JD) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const DD = (0, hD.R)(JD.data);
            if (!DD) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            UD.description = (0, hD.yb)(DD), xD = !0
          }
        } else {
          if (!JD) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const DD = (0, hD.L)(JD.data);
          if (!DD) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          UD.description = (0, hD.xb)(DD), xD = !0
        }
        const uD = (0, dD.jb)(1 / (DD.metadata.frameRate ?? zF), 1e6).den,
          pD = UD.displayAspectWidth,
          zD = UD.displayAspectHeight,
          jD = void 0 === pD || void 0 === zD ? {
            num: 1,
            den: 1
          } : (0, dD.Zc)({
            num: pD * UD.codedHeight,
            den: zD * UD.codedWidth
          }),
          tD = "ap4h" === UD.codec || "ap4x" === UD.codec,
          eD = {
            muxer: this,
            track: DD,
            type: "video",
            info: {
              width: UD.codedWidth,
              height: UD.codedHeight,
              pixelAspectRatio: jD,
              decoderConfig: UD,
              requiresAnnexBTransformation: xD,
              hasAlphaChannel: tD
            },
            timescale: uD,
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
            avgBitrate: DD.source._nominalBitrate ?? DD.metadata.averageBitrate ?? 0,
            maxBitrate: DD.source._nominalBitrate ?? DD.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(eD), this.trackDatas.sort(((DD, JD) => DD.track.id - JD.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), eD
      }
      getAudioTrackData(DD, JD, FD) {
        const UD = this.trackDatas.find((JD => JD.track === DD));
        if (UD) return UD;
        (0, sD.R)(FD, DD.source._codec), (0, dD.N)(FD), (0, dD.N)(FD.decoderConfig);
        const xD = {
          ...FD.decoderConfig
        };
        let pD = !1;
        if ("aac" === DD.source._codec && !xD.description) {
          if (!JD) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const DD = pF(uD.tempFromBytes(JD.data));
          if (!DD) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const FD = kD.e[DD.samplingFrequencyIndex],
            sD = kD.c[DD.channelConfiguration];
          if (void 0 === FD || void 0 === sD) throw new Error("Invalid ADTS frame header.");
          xD.description = (0, kD.g)({
            objectType: DD.objectType,
            outputSampleRate: FD,
            outputNumberOfChannels: sD
          }), pD = !0
        }
        if (!JD) {
          if ("ac3" === DD.source._codec || "eac3" === DD.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === DD.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const zD = {
          muxer: this,
          track: DD,
          type: "audio",
          info: {
            numberOfChannels: FD.decoderConfig.numberOfChannels,
            sampleRate: FD.decoderConfig.sampleRate,
            decoderConfig: xD,
            requiresPcmTransformation: !this.isFragmented && sD.m.includes(DD.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: pD,
            primingPacket: JD
          },
          timescale: xD.sampleRate,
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
          avgBitrate: DD.source._nominalBitrate ?? DD.metadata.averageBitrate ?? 0,
          maxBitrate: DD.source._nominalBitrate ?? DD.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(zD), this.trackDatas.sort(((DD, JD) => DD.track.id - JD.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), zD
      }
      getSubtitleTrackData(DD, JD) {
        const FD = this.trackDatas.find((JD => JD.track === DD));
        if (FD) return FD;
        (0, sD.U)(JD), (0, dD.N)(JD), (0, dD.N)(JD.config);
        const kD = {
          muxer: this,
          track: DD,
          type: "subtitle",
          info: {
            config: JD.config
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
          avgBitrate: DD.source._nominalBitrate ?? DD.metadata.averageBitrate ?? 0,
          maxBitrate: DD.source._nominalBitrate ?? DD.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(kD), this.trackDatas.sort(((DD, JD) => DD.track.id - JD.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), kD
      }
      async addEncodedVideoPacket(DD, JD, FD) {
        const kD = await this.mutex.acquire();
        try {
          const kD = this.getVideoTrackData(DD, JD, FD);
          let sD = JD.data;
          if (kD.info.requiresAnnexBTransformation) {
            const DD = [...(0, hD.bb)(sD)].map((DD => sD.subarray(DD.offset, DD.offset + DD.length)));
            if (0 === DD.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            sD = (0, hD.x)(DD, 4)
          }
          this.validateTimestamp(kD.track, JD.timestamp, "key" === JD.type);
          const UD = this.createSampleForTrack(kD, sD, JD.timestamp, JD.duration, JD.type);
          await this.registerSample(kD, UD)
        } finally {
          kD()
        }
      }
      async addEncodedAudioPacket(DD, JD, FD) {
        const kD = await this.mutex.acquire();
        try {
          const kD = this.getAudioTrackData(DD, JD, FD);
          let UD = JD.data;
          if (kD.info.requiresAdtsStripping) {
            const DD = pF(uD.tempFromBytes(UD));
            if (!DD) throw new Error("Expected ADTS frame, didn't get one.");
            const JD = null === DD.crcCheck ? 7 : 9;
            UD = UD.subarray(JD)
          }
          this.validateTimestamp(kD.track, JD.timestamp, "key" === JD.type);
          let xD = JD.timestamp,
            dD = JD.duration;
          if (kD.info.requiresPcmTransformation) {
            const DD = (0, sD.Q)(kD.info.decoderConfig.codec).sampleSize * kD.info.numberOfChannels;
            if (dD = UD.byteLength / DD / kD.info.sampleRate, null !== kD.info.expectedNextPcmPacketTimestamp) {
              const DD = xD - kD.info.expectedNextPcmPacketTimestamp;
              if (DD < .01) xD = kD.info.expectedNextPcmPacketTimestamp;
              else {
                const JD = await this.padWithSilence(kD, kD.info.expectedNextPcmPacketTimestamp, DD);
                xD = kD.info.expectedNextPcmPacketTimestamp + JD
              }
            }
            kD.info.expectedNextPcmPacketTimestamp = xD + dD
          }
          const pD = this.createSampleForTrack(kD, UD, xD, dD, JD.type);
          await this.registerSample(kD, pD)
        } finally {
          kD()
        }
      }
      async padWithSilence(DD, JD, FD) {
        const kD = tF(FD, DD.timescale);
        if (FD = kD / DD.timescale, kD > 0) {
          const {
            sampleSize: UD,
            silentValue: xD
          } = (0, sD.Q)(DD.info.decoderConfig.codec), dD = kD * DD.info.numberOfChannels, uD = new Uint8Array(UD * dD).fill(xD), pD = this.createSampleForTrack(DD, new Uint8Array(uD.buffer), JD, FD, "key");
          await this.registerSample(DD, pD)
        }
        return FD
      }
      async addSubtitleCue(DD, JD, FD) {
        const kD = await this.mutex.acquire();
        try {
          const kD = this.getSubtitleTrackData(DD, FD);
          this.validateTimestamp(kD.track, JD.timestamp, !0), "webvtt" === DD.source._codec && (kD.cueQueue.push(JD), await this.processWebVTTCues(kD, JD.timestamp))
        } finally {
          kD()
        }
      }
      async processWebVTTCues(DD, JD) {
        for (; DD.cueQueue.length > 0;) {
          DD.lastCueEndTimestamp ??= Math.min(0, DD.cueQueue[0].timestamp);
          const FD = new Set([]);
          for (const pD of DD.cueQueue)(0, dD.N)(pD.timestamp <= JD), (0, dD.N)(DD.lastCueEndTimestamp <= pD.timestamp + pD.duration), FD.add(Math.max(pD.timestamp, DD.lastCueEndTimestamp)), FD.add(pD.timestamp + pD.duration);
          const kD = [...FD].sort(((DD, JD) => DD - JD)),
            sD = kD[0],
            UD = kD[1] ?? sD;
          if (JD < UD) break;
          if (DD.lastCueEndTimestamp < sD) {
            this.auxWriter.seek(0);
            const JD = oJ();
            this.auxBoxWriter.writeBox(JD);
            const FD = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              kD = this.createSampleForTrack(DD, FD, DD.lastCueEndTimestamp, sD - DD.lastCueEndTimestamp, "key");
            await this.registerSample(DD, kD), DD.lastCueEndTimestamp = sD
          }
          this.auxWriter.seek(0);
          for (let JD = 0; JD < DD.cueQueue.length; JD++) {
            const FD = DD.cueQueue[JD];
            if (FD.timestamp >= UD) break;
            GD.i.lastIndex = 0;
            const kD = GD.i.test(FD.text),
              xD = FD.timestamp + FD.duration;
            let dD = DD.cueToSourceId.get(FD);
            if (void 0 === dD && UD < xD && (dD = DD.nextSourceId++, DD.cueToSourceId.set(FD, dD)), FD.notes) {
              const DD = vJ(FD.notes);
              this.auxBoxWriter.writeBox(DD)
            }
            const uD = gJ(FD.text, kD ? sD : null, FD.identifier ?? null, FD.settings ?? null, dD ?? null);
            this.auxBoxWriter.writeBox(uD), xD === UD && DD.cueQueue.splice(JD--, 1)
          }
          const xD = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            uD = this.createSampleForTrack(DD, xD, sD, UD - sD, "key");
          await this.registerSample(DD, uD), DD.lastCueEndTimestamp = UD
        }
      }
      createSampleForTrack(DD, JD, FD, kD, sD) {
        return {
          timestamp: FD,
          decodeTimestamp: FD,
          duration: kD,
          data: JD,
          size: JD.byteLength,
          type: sD,
          timescaleUnitsToNextSample: tF(kD, DD.timescale)
        }
      }
      processTimestamps(DD, JD) {
        if (0 === DD.timestampProcessingQueue.length) return;
        if ("audio" === DD.type && DD.info.requiresPcmTransformation) {
          (0, dD.N)(!this.isFragmented), DD.startTimestampOffset ??= DD.timestampProcessingQueue[0].timestamp;
          let JD = 0;
          for (let FD = 0; FD < DD.timestampProcessingQueue.length; FD++) {
            const kD = DD.timestampProcessingQueue[FD];
            JD += tF(kD.duration, DD.timescale)
          }
          if (0 === DD.timeToSampleTable.length) DD.timeToSampleTable.push({
            sampleCount: JD,
            sampleDelta: 1
          });
          else {
            (0, dD.gc)(DD.timeToSampleTable).sampleCount += JD
          }
          return void(DD.timestampProcessingQueue.length = 0)
        }
        const FD = DD.timestampProcessingQueue.map((DD => DD.timestamp)).sort(((DD, JD) => DD - JD));
        this.isFragmented ? DD.startTimestampOffset ??= Math.min(FD[0], 0) : DD.startTimestampOffset ??= FD[0];
        for (let kD = 0; kD < DD.timestampProcessingQueue.length; kD++) {
          const JD = DD.timestampProcessingQueue[kD];
          JD.decodeTimestamp = FD[kD];
          const sD = tF(JD.timestamp - JD.decodeTimestamp, DD.timescale),
            UD = tF(JD.duration, DD.timescale);
          if (null !== DD.lastTimescaleUnits) {
            (0, dD.N)(DD.lastSample);
            const FD = tF(JD.decodeTimestamp, DD.timescale, !1),
              kD = Math.round(FD - DD.lastTimescaleUnits);
            if ((0, dD.N)(kD >= 0), DD.lastTimescaleUnits += kD, DD.lastSample.timescaleUnitsToNextSample = kD, !this.isFragmented) {
              let JD = (0, dD.gc)(DD.timeToSampleTable);
              if ((0, dD.N)(JD), 1 === JD.sampleCount) {
                JD.sampleDelta = kD;
                const FD = DD.timeToSampleTable[DD.timeToSampleTable.length - 2];
                FD && FD.sampleDelta === kD && (FD.sampleCount++, DD.timeToSampleTable.pop(), JD = FD)
              } else JD.sampleDelta !== kD && (JD.sampleCount--, DD.timeToSampleTable.push(JD = {
                sampleCount: 1,
                sampleDelta: kD
              }));
              JD.sampleDelta === UD ? JD.sampleCount++ : DD.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: UD
              });
              const FD = (0, dD.gc)(DD.compositionTimeOffsetTable);
              (0, dD.N)(FD), FD.sampleCompositionTimeOffset === sD ? FD.sampleCount++ : DD.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: sD
              })
            }
          } else DD.lastTimescaleUnits = tF(JD.decodeTimestamp, DD.timescale, !1), this.isFragmented || (DD.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: UD
          }), DD.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: sD
          }));
          DD.lastSample = JD
        }
        if (DD.timestampProcessingQueue.length = 0, (0, dD.N)(DD.lastSample), (0, dD.N)(null !== DD.lastTimescaleUnits), void 0 !== JD && 0 === DD.lastSample.timescaleUnitsToNextSample) {
          (0, dD.N)("key" === JD.type);
          const FD = tF(JD.timestamp, DD.timescale, !1),
            kD = Math.round(FD - DD.lastTimescaleUnits);
          DD.lastSample.timescaleUnitsToNextSample = kD
        }
      }
      async registerSample(DD, JD) {
        "key" === JD.type && this.processTimestamps(DD, JD), DD.timestampProcessingQueue.push(JD), this.isFragmented ? (DD.sampleQueue.push(JD), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(DD, JD) : await this.addSampleToTrack(DD, JD)
      }
      async addSampleToTrack(DD, JD) {
        if (!this.isFragmented && (DD.samples.push(JD), "reserve" === this.fastStart)) {
          const JD = DD.track.metadata.maximumPacketCount;
          if ((0, dD.N)(void 0 !== JD), DD.samples.length > JD) throw new Error(`Track #${DD.track.id} has already reached the maximum packet count (${JD}). Either add less packets or increase the maximum packet count.`)
        }
        let FD = !1;
        if (DD.currentChunk) {
          DD.currentChunk.startTimestamp = Math.min(DD.currentChunk.startTimestamp, JD.timestamp);
          const kD = JD.timestamp - DD.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const sD = this.trackDatas.every((FD => {
              if (DD === FD) return "key" === JD.type;
              const kD = FD.sampleQueue[0];
              return kD ? "key" === kD.type : FD.closed
            }));
            kD >= this.minimumFragmentDuration && sD && JD.timestamp > this.maxWrittenTimestamp && (FD = !0, await this.finalizeFragment())
          } else FD = kD >= .5
        } else FD = !0;
        FD && (DD.currentChunk && await this.finalizeCurrentChunk(DD), DD.currentChunk = {
          startTimestamp: JD.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, dD.N)(DD.currentChunk), DD.currentChunk.samples.push(JD), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, JD.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, JD.timestamp + JD.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, JD.timestamp))
      }
      async finalizeCurrentChunk(DD) {
        if ((0, dD.N)(!this.isFragmented), (0, dD.N)(this.writer), !DD.currentChunk) return;
        DD.finalizedChunks.push(DD.currentChunk), this.finalizedChunks.push(DD.currentChunk);
        let JD = DD.currentChunk.samples.length;
        if ("audio" === DD.type && DD.info.requiresPcmTransformation && (JD = DD.currentChunk.samples.reduce(((JD, FD) => JD + tF(FD.duration, DD.timescale)), 0)), 0 !== DD.compactlyCodedChunkTable.length && (0, dD.gc)(DD.compactlyCodedChunkTable).samplesPerChunk === JD || DD.compactlyCodedChunkTable.push({
            firstChunk: DD.finalizedChunks.length,
            samplesPerChunk: JD
          }), "in-memory" !== this.fastStart) {
          DD.currentChunk.offset = this.writer.getPos();
          for (const JD of DD.currentChunk.samples)(0, dD.N)(JD.data), this.writer.write(JD.data), JD.data = null;
          await this.writer.flush()
        } else DD.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, dD.N)(this.isFragmented), DD || this.allTracksAreKnown()) DD: for (;;) {
          let JD = null,
            FD = 1 / 0;
          for (const sD of this.trackDatas) {
            if (!DD && 0 === sD.sampleQueue.length && !sD.closed) break DD;
            sD.sampleQueue.length > 0 && sD.sampleQueue[0].timestamp < FD && (JD = sD, FD = sD.sampleQueue[0].timestamp)
          }
          if (!JD) break;
          const kD = JD.sampleQueue.shift();
          await this.addSampleToTrack(JD, kD)
        }
      }
      async finalizeFragment() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, dD.N)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const DD = this.initBoxWriter ?? this.boxWriter;
          (0, dD.N)(DD), this.formatOptions.onMoov && DD.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const JD = oD(this);
          if (DD.writeBox(JD), this.formatOptions.onMoov) {
            const {
              data: JD,
              start: FD
            } = DD.writer.stopTrackingWrites();
            this.formatOptions.onMoov(JD, FD)
          }
          if (this.isCmaf) {
            (0, dD.N)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new LD(this.writer);
            const DD = this.boxWriter.measureBox(aD()),
              JD = this.boxWriter.measureBox(RD(this, 0));
            this.segmentHeaderSize = DD + JD, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, dD.N)(this.writer), (0, dD.N)(this.boxWriter);
        const JD = this.trackDatas.filter((DD => DD.currentChunk));
        if (0 === JD.length) return void(DD && await this.writer.flush());
        const FD = this.nextFragmentNumber++,
          kD = mJ(FD, JD),
          sD = this.writer.getPos(),
          UD = sD + this.boxWriter.measureBox(kD);
        let xD = UD + 8,
          uD = 1 / 0;
        for (let eD = 0; eD < JD.length; eD++) {
          const DD = JD[eD];
          (0, dD.N)(DD.currentChunk), (0, dD.N)(null !== DD.startTimestampOffset), DD.currentChunk.offset = xD, DD.currentChunk.moofOffset = sD, DD.currentChunk.trafIndex = eD, DD.currentChunk.startTimestamp -= DD.startTimestampOffset;
          for (const JD of DD.currentChunk.samples) xD += JD.size, JD.timestamp -= DD.startTimestampOffset, JD.decodeTimestamp -= DD.startTimestampOffset;
          uD = Math.min(uD, DD.currentChunk.startTimestamp)
        }
        const pD = xD - UD,
          zD = pD >= 2 ** 32;
        if (zD)
          for (const dD of JD) dD.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const jD = mJ(FD, JD);
        if (this.boxWriter.writeBox(jD), this.formatOptions.onMoof) {
          const {
            data: DD,
            start: JD
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(DD, JD, uD)
        }(0, dD.N)(this.writer.getPos() === UD), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const tD = HD(zD);
        tD.size = pD, this.boxWriter.writeBox(tD), this.writer.seek(UD + (zD ? 16 : 8));
        for (const dD of JD)
          for (const DD of dD.currentChunk.samples) this.writer.write(DD.data), DD.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: DD,
            start: JD
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(DD, JD)
        }
        for (const dD of JD) dD.finalizedChunks.push(dD.currentChunk), this.finalizedChunks.push(dD.currentChunk), dD.currentChunk = null;
        DD && await this.writer.flush()
      }
      async registerSampleFastStartReserve(DD, JD) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(DD, JD)) : DD.sampleQueue.push(JD)
      }
      async createFastStartReserveMdat() {
        (0, dD.N)(this.writer), (0, dD.N)(this.boxWriter), this.ensureOneEnabledTrack();
        const DD = oD(this),
          JD = this.boxWriter.measureBox(DD) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, dD.N)(null !== this.ftypSize), this.writer.seek(this.ftypSize + JD), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = HD(!0), this.boxWriter.writeBox(this.mdat);
        for (const FD of this.trackDatas) {
          for (const DD of FD.sampleQueue) await this.addSampleToTrack(FD, DD);
          FD.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, dD.N)("reserve" === this.fastStart);
        let DD = 0;
        for (const JD of this.trackDatas) {
          const FD = JD.track.metadata.maximumPacketCount;
          (0, dD.N)(void 0 !== FD), DD += 8 * Math.ceil(2 / 3 * FD), DD += 4 * FD, DD += 8 * Math.ceil(2 / 3 * FD), DD += 12 * Math.ceil(2 / 3 * FD), DD += 4 * FD, DD += 8 * FD
        }
        return DD
      }
      async onTrackClose(DD) {
        const JD = await this.mutex.acquire(),
          FD = this.trackDatas.find((JD => JD.track === DD));
        FD && (FD.closed = !0, "subtitle" === FD.type && "webvtt" === DD.source._codec && await this.processWebVTTCues(FD, 1 / 0), this.processTimestamps(FD)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), JD()
      }
      ensureOneEnabledTrack() {
        for (const DD of ["video", "audio", "subtitle"]) {
          const JD = this.trackDatas.filter((JD => JD.type === DD));
          if (0 === JD.length) continue;
          if (!JD.some((DD => !1 !== DD.track.metadata.disposition?.default))) {
            const DD = JD[0];
            DD.track.metadata.disposition = {
              ...DD.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, dD.N)(this.isFragmented);
        const DD = await this.mutex.acquire();
        try {
          for (const DD of this.trackDatas) "subtitle" === DD.type && "webvtt" === DD.track.source._codec && await this.processWebVTTCues(DD, 1 / 0), this.processTimestamps(DD);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          DD()
        }
      }
      async finalize() {
        const DD = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const FD of this.trackDatas) FD.closed = !0, "subtitle" === FD.type && "webvtt" === FD.track.source._codec && await this.processWebVTTCues(FD, 1 / 0), this.processTimestamps(FD);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const FD of this.trackDatas) {
            await this.finalizeCurrentChunk(FD);
            const DD = eF(FD);
            if (DD > 0) {
              let JD = 0;
              for (const DD of FD.samples) JD += DD.size;
              FD.avgBitrate = Math.round(8 * JD / DD)
            } else FD.avgBitrate = 0;
            let JD = 0,
              kD = 0,
              sD = 0;
            for (let UD = 0; UD < FD.samples.length; UD++) {
              const DD = FD.samples[UD];
              for (kD += DD.size; DD.decodeTimestamp - FD.samples[JD].decodeTimestamp >= 1;) kD -= FD.samples[JD].size, JD++;
              sD = Math.max(sD, kD)
            }
            if (FD.maxBitrate = 8 * sD, null !== FD.startTimestampOffset)
              for (let UD = 0; UD < FD.samples.length; UD++) {
                const DD = FD.samples[UD];
                DD.timestamp -= FD.startTimestampOffset, DD.decodeTimestamp -= FD.startTimestampOffset
              }
          }
        if ((0, dD.N)(this.writer), (0, dD.N)(this.boxWriter), "in-memory" === this.fastStart) {
          let DD;
          this.mdat = HD(!1);
          for (let FD = 0; FD < 2; FD++) {
            const JD = oD(this),
              FD = this.boxWriter.measureBox(JD);
            DD = this.boxWriter.measureBox(this.mdat);
            let kD = this.writer.getPos() + FD + DD;
            for (const sD of this.finalizedChunks) {
              sD.offset = kD;
              for (const {
                  data: JD
                }
                of sD.samples)(0, dD.N)(JD), kD += JD.byteLength, DD += JD.byteLength
            }
            if (kD < 2 ** 32) break;
            DD >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const JD = oD(this);
          if (this.boxWriter.writeBox(JD), this.formatOptions.onMoov) {
            const {
              data: DD,
              start: JD
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(DD, JD)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = DD, this.boxWriter.writeBox(this.mdat);
          for (const FD of this.finalizedChunks)
            for (const DD of FD.samples)(0, dD.N)(DD.data), this.writer.write(DD.data), DD.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: DD,
              start: JD
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(DD, JD)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const DD = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(aD()), this.boxWriter.writeBox(RD(this, DD))
          } else {
            const DD = this.writer.getPos(),
              FD = (JD = this.trackDatas, MD("mfra", void 0, [...JD.map(RJ), HJ()]));
            this.boxWriter.writeBox(FD);
            const kD = this.writer.getPos() - DD;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(kD)
          }
        else {
          (0, dD.N)(this.mdat);
          const DD = this.boxWriter.offsets.get(this.mdat);
          (0, dD.N)(void 0 !== DD);
          const JD = this.writer.getPos() - DD;
          if (this.mdat.size = JD, this.mdat.largeSize = JD >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: DD,
              start: JD
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(DD, JD)
          }
          const FD = oD(this);
          if ("reserve" === this.fastStart) {
            (0, dD.N)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(FD);
            const DD = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: DD
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(FD);
          if (this.formatOptions.onMoov) {
            const {
              data: DD,
              start: JD
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(DD, JD)
          }
        }
        var JD;
        DD()
      }
    }
    class hF {
      constructor(DD) {
        this.value = DD
      }
    }
    class rF {
      constructor(DD) {
        this.value = DD
      }
    }
    class GF {
      constructor(DD) {
        this.value = DD
      }
    }
    class BF {
      constructor(DD) {
        this.value = DD
      }
    }
    var LF;
    ! function(DD) {
      DD[DD.EBML = 440786851] = "EBML", DD[DD.EBMLVersion = 17030] = "EBMLVersion", DD[DD.EBMLReadVersion = 17143] = "EBMLReadVersion", DD[DD.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", DD[DD.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", DD[DD.DocType = 17026] = "DocType", DD[DD.DocTypeVersion = 17031] = "DocTypeVersion", DD[DD.DocTypeReadVersion = 17029] = "DocTypeReadVersion", DD[DD.Void = 236] = "Void", DD[DD.Segment = 408125543] = "Segment", DD[DD.SeekHead = 290298740] = "SeekHead", DD[DD.Seek = 19899] = "Seek", DD[DD.SeekID = 21419] = "SeekID", DD[DD.SeekPosition = 21420] = "SeekPosition", DD[DD.Duration = 17545] = "Duration", DD[DD.Info = 357149030] = "Info", DD[DD.TimestampScale = 2807729] = "TimestampScale", DD[DD.MuxingApp = 19840] = "MuxingApp", DD[DD.WritingApp = 22337] = "WritingApp", DD[DD.Tracks = 374648427] = "Tracks", DD[DD.TrackEntry = 174] = "TrackEntry", DD[DD.TrackNumber = 215] = "TrackNumber", DD[DD.TrackUID = 29637] = "TrackUID", DD[DD.TrackType = 131] = "TrackType", DD[DD.FlagEnabled = 185] = "FlagEnabled", DD[DD.FlagDefault = 136] = "FlagDefault", DD[DD.FlagForced = 21930] = "FlagForced", DD[DD.FlagOriginal = 21934] = "FlagOriginal", DD[DD.FlagHearingImpaired = 21931] = "FlagHearingImpaired", DD[DD.FlagVisualImpaired = 21932] = "FlagVisualImpaired", DD[DD.FlagCommentary = 21935] = "FlagCommentary", DD[DD.FlagLacing = 156] = "FlagLacing", DD[DD.Name = 21358] = "Name", DD[DD.Language = 2274716] = "Language", DD[DD.LanguageBCP47 = 2274717] = "LanguageBCP47", DD[DD.CodecID = 134] = "CodecID", DD[DD.CodecPrivate = 25506] = "CodecPrivate", DD[DD.CodecDelay = 22186] = "CodecDelay", DD[DD.SeekPreRoll = 22203] = "SeekPreRoll", DD[DD.DefaultDuration = 2352003] = "DefaultDuration", DD[DD.Video = 224] = "Video", DD[DD.PixelWidth = 176] = "PixelWidth", DD[DD.PixelHeight = 186] = "PixelHeight", DD[DD.DisplayWidth = 21680] = "DisplayWidth", DD[DD.DisplayHeight = 21690] = "DisplayHeight", DD[DD.DisplayUnit = 21682] = "DisplayUnit", DD[DD.AlphaMode = 21440] = "AlphaMode", DD[DD.Audio = 225] = "Audio", DD[DD.SamplingFrequency = 181] = "SamplingFrequency", DD[DD.Channels = 159] = "Channels", DD[DD.BitDepth = 25188] = "BitDepth", DD[DD.SimpleBlock = 163] = "SimpleBlock", DD[DD.BlockGroup = 160] = "BlockGroup", DD[DD.Block = 161] = "Block", DD[DD.BlockAdditions = 30113] = "BlockAdditions", DD[DD.BlockMore = 166] = "BlockMore", DD[DD.BlockAdditional = 165] = "BlockAdditional", DD[DD.BlockAddID = 238] = "BlockAddID", DD[DD.BlockDuration = 155] = "BlockDuration", DD[DD.ReferenceBlock = 251] = "ReferenceBlock", DD[DD.Cluster = 524531317] = "Cluster", DD[DD.Timestamp = 231] = "Timestamp", DD[DD.Cues = 475249515] = "Cues", DD[DD.CuePoint = 187] = "CuePoint", DD[DD.CueTime = 179] = "CueTime", DD[DD.CueTrackPositions = 183] = "CueTrackPositions", DD[DD.CueTrack = 247] = "CueTrack", DD[DD.CueClusterPosition = 241] = "CueClusterPosition", DD[DD.Colour = 21936] = "Colour", DD[DD.MatrixCoefficients = 21937] = "MatrixCoefficients", DD[DD.TransferCharacteristics = 21946] = "TransferCharacteristics", DD[DD.Primaries = 21947] = "Primaries", DD[DD.Range = 21945] = "Range", DD[DD.Projection = 30320] = "Projection", DD[DD.ProjectionType = 30321] = "ProjectionType", DD[DD.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", DD[DD.ProjectionPosePitch = 30324] = "ProjectionPosePitch", DD[DD.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", DD[DD.Attachments = 423732329] = "Attachments", DD[DD.AttachedFile = 24999] = "AttachedFile", DD[DD.FileDescription = 18046] = "FileDescription", DD[DD.FileName = 18030] = "FileName", DD[DD.FileMediaType = 18016] = "FileMediaType", DD[DD.FileData = 18012] = "FileData", DD[DD.FileUID = 18094] = "FileUID", DD[DD.Chapters = 272869232] = "Chapters", DD[DD.Tags = 307544935] = "Tags", DD[DD.Tag = 29555] = "Tag", DD[DD.Targets = 25536] = "Targets", DD[DD.TargetTypeValue = 26826] = "TargetTypeValue", DD[DD.TargetType = 25546] = "TargetType", DD[DD.TagTrackUID = 25541] = "TagTrackUID", DD[DD.TagEditionUID = 25545] = "TagEditionUID", DD[DD.TagChapterUID = 25540] = "TagChapterUID", DD[DD.TagAttachmentUID = 25542] = "TagAttachmentUID", DD[DD.SimpleTag = 26568] = "SimpleTag", DD[DD.TagName = 17827] = "TagName", DD[DD.TagLanguage = 17530] = "TagLanguage", DD[DD.TagString = 17543] = "TagString", DD[DD.TagBinary = 17541] = "TagBinary", DD[DD.ContentEncodings = 28032] = "ContentEncodings", DD[DD.ContentEncoding = 25152] = "ContentEncoding", DD[DD.ContentEncodingOrder = 20529] = "ContentEncodingOrder", DD[DD.ContentEncodingScope = 20530] = "ContentEncodingScope", DD[DD.ContentCompression = 20532] = "ContentCompression", DD[DD.ContentCompAlgo = 16980] = "ContentCompAlgo", DD[DD.ContentCompSettings = 16981] = "ContentCompSettings", DD[DD.ContentEncryption = 20533] = "ContentEncryption"
    }(LF || (LF = {}));
    LF.EBML, LF.Segment, LF.SeekHead, LF.Info, LF.Cluster, LF.Tracks, LF.Cues, LF.Attachments, LF.Chapters, LF.Tags;
    const SF = DD => DD < 256 ? 1 : DD < 65536 ? 2 : DD < 1 << 24 ? 3 : DD < 2 ** 32 ? 4 : DD < 2 ** 40 ? 5 : 6,
      fF = DD => DD < 256n ? 1 : DD < 65536n ? 2 : DD < 1n << 24n ? 3 : DD < 1n << 32n ? 4 : DD < 1n << 40n ? 5 : DD < 1n << 48n ? 6 : DD < 1n << 56n ? 7 : 8,
      nF = DD => DD >= -64 && DD < 64 ? 1 : DD >= -8192 && DD < 8192 ? 2 : DD >= -1048576 && DD < 1 << 20 ? 3 : DD >= -(1 << 27) && DD < 1 << 27 ? 4 : DD >= -(2 ** 34) && DD < 2 ** 34 ? 5 : 6;
    class qF {
      constructor(DD) {
        this.writer = DD, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(DD) {
        this.helperView.setUint8(0, DD), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(DD) {
        this.helperView.setFloat32(0, DD, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(DD) {
        this.helperView.setFloat64(0, DD, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SF(DD),
          FD = 0;
        switch (JD) {
          case 6:
            this.helperView.setUint8(FD++, DD / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(FD++, DD / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(FD++, DD >> 24);
          case 3:
            this.helperView.setUint8(FD++, DD >> 16);
          case 2:
            this.helperView.setUint8(FD++, DD >> 8);
          case 1:
            this.helperView.setUint8(FD++, DD);
            break;
          default:
            throw new Error("Bad unsigned int size " + JD)
        }
        this.writer.write(this.helper.subarray(0, FD))
      }
      writeUnsignedBigInt(DD) {
        let JD = 0;
        for (let FD = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fF(DD)) - 1; FD >= 0; FD--) this.helperView.setUint8(JD++, Number(DD >> BigInt(8 * FD) & 0xffn));
        this.writer.write(this.helper.subarray(0, JD))
      }
      writeSignedInt(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nF(DD);
        DD < 0 && (DD += 2 ** (8 * JD)), this.writeUnsignedInt(DD, JD)
      }
      writeVarInt(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (DD => {
            if (DD < 127) return 1;
            if (DD < 16383) return 2;
            if (DD < 2097151) return 3;
            if (DD < 268435455) return 4;
            if (DD < 2 ** 35 - 1) return 5;
            if (DD < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + DD)
          })(DD),
          FD = 0;
        switch (JD) {
          case 1:
            this.helperView.setUint8(FD++, 128 | DD);
            break;
          case 2:
            this.helperView.setUint8(FD++, 64 | DD >> 8), this.helperView.setUint8(FD++, DD);
            break;
          case 3:
            this.helperView.setUint8(FD++, 32 | DD >> 16), this.helperView.setUint8(FD++, DD >> 8), this.helperView.setUint8(FD++, DD);
            break;
          case 4:
            this.helperView.setUint8(FD++, 16 | DD >> 24), this.helperView.setUint8(FD++, DD >> 16), this.helperView.setUint8(FD++, DD >> 8), this.helperView.setUint8(FD++, DD);
            break;
          case 5:
            this.helperView.setUint8(FD++, 8 | DD / 2 ** 32 & 7), this.helperView.setUint8(FD++, DD >> 24), this.helperView.setUint8(FD++, DD >> 16), this.helperView.setUint8(FD++, DD >> 8), this.helperView.setUint8(FD++, DD);
            break;
          case 6:
            this.helperView.setUint8(FD++, 4 | DD / 2 ** 40 & 3), this.helperView.setUint8(FD++, DD / 2 ** 32 | 0), this.helperView.setUint8(FD++, DD >> 24), this.helperView.setUint8(FD++, DD >> 16), this.helperView.setUint8(FD++, DD >> 8), this.helperView.setUint8(FD++, DD);
            break;
          default:
            throw new Error("Bad EBML varint size " + JD)
        }
        this.writer.write(this.helper.subarray(0, FD))
      }
      writeAsciiString(DD) {
        this.writer.write(new Uint8Array(DD.split("").map((DD => DD.charCodeAt(0)))))
      }
      writeEBML(DD) {
        if (null !== DD)
          if (DD instanceof Uint8Array) this.writer.write(DD);
          else if (Array.isArray(DD))
          for (const JD of DD) this.writeEBML(JD);
        else if (this.offsets.set(DD, this.writer.getPos()), this.writeUnsignedInt(DD.id), Array.isArray(DD.data)) {
          const JD = this.writer.getPos(),
            FD = -1 === DD.size ? 1 : DD.size ?? 4; - 1 === DD.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + FD);
          const kD = this.writer.getPos();
          if (this.dataOffsets.set(DD, kD), this.writeEBML(DD.data), -1 !== DD.size) {
            const DD = this.writer.getPos() - kD,
              sD = this.writer.getPos();
            this.writer.seek(JD), this.writeVarInt(DD, FD), this.writer.seek(sD)
          }
        } else if ("number" === typeof DD.data) {
          const JD = DD.size ?? SF(DD.data);
          this.writeVarInt(JD), this.writeUnsignedInt(DD.data, JD)
        } else if ("bigint" === typeof DD.data) {
          const JD = DD.size ?? fF(DD.data);
          this.writeVarInt(JD), this.writeUnsignedBigInt(DD.data, JD)
        } else if ("string" === typeof DD.data) this.writeVarInt(DD.data.length), this.writeAsciiString(DD.data);
        else if (DD.data instanceof Uint8Array) this.writeVarInt(DD.data.byteLength, DD.size), this.writer.write(DD.data);
        else if (DD.data instanceof hF) this.writeVarInt(4), this.writeFloat32(DD.data.value);
        else if (DD.data instanceof rF) this.writeVarInt(8), this.writeFloat64(DD.data.value);
        else if (DD.data instanceof GF) {
          const JD = DD.size ?? nF(DD.data.value);
          this.writeVarInt(JD), this.writeSignedInt(DD.data.value, JD)
        } else if (DD.data instanceof BF) {
          const JD = dD.dd.encode(DD.data.value);
          this.writeVarInt(JD.length), this.writer.write(JD)
        } else(0, dD.J)(DD.data)
      }
    }
    const IF = {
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
    const cF = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class CF extends yD {
      constructor(DD, JD) {
        super(DD), this.trackDatas = [], this.allTracksKnown = (0, dD.yc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = JD
      }
      async start() {
        const DD = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new qF(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const JD of this.output.tracks) JD.isVideoTrack() && JD.metadata.decoderConfig ? this.getVideoTrackData(JD, JD.metadata.primingPacket ?? null, {
          decoderConfig: JD.metadata.decoderConfig
        }) : JD.isAudioTrack() && JD.metadata.decoderConfig && this.getAudioTrackData(JD, JD.metadata.primingPacket ?? null, {
          decoderConfig: JD.metadata.decoderConfig
        });
        DD()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const DD = {
          id: LF.EBML,
          data: [{
            id: LF.EBMLVersion,
            data: 1
          }, {
            id: LF.EBMLReadVersion,
            data: 1
          }, {
            id: LF.EBMLMaxIDLength,
            data: 4
          }, {
            id: LF.EBMLMaxSizeLength,
            data: 8
          }, {
            id: LF.DocType,
            data: this.format instanceof aF ? "webm" : "matroska"
          }, {
            id: LF.DocTypeVersion,
            data: 4
          }, {
            id: LF.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(DD), this.format._options.onEbmlHeader) {
          const {
            data: DD,
            start: JD
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(DD, JD)
        }
      }
      maybeCreateSeekHead(DD) {
        if (this.format._options.appendOnly) return;
        const JD = new Uint8Array([28, 83, 187, 107]),
          FD = new Uint8Array([21, 73, 169, 102]),
          kD = new Uint8Array([22, 84, 174, 107]),
          sD = new Uint8Array([25, 65, 164, 105]),
          UD = new Uint8Array([18, 84, 195, 103]),
          xD = {
            id: LF.SeekHead,
            data: [{
              id: LF.Seek,
              data: [{
                id: LF.SeekID,
                data: FD
              }, {
                id: LF.SeekPosition,
                size: 5,
                data: DD ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: LF.Seek,
              data: [{
                id: LF.SeekID,
                data: kD
              }, {
                id: LF.SeekPosition,
                size: 5,
                data: DD ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: LF.Seek,
              data: [{
                id: LF.SeekID,
                data: sD
              }, {
                id: LF.SeekPosition,
                size: 5,
                data: DD ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: LF.Seek,
              data: [{
                id: LF.SeekID,
                data: UD
              }, {
                id: LF.SeekPosition,
                size: 5,
                data: DD ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: LF.Seek,
              data: [{
                id: LF.SeekID,
                data: JD
              }, {
                id: LF.SeekPosition,
                size: 5,
                data: DD ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = xD
      }
      createSegmentInfo() {
        const DD = {
          id: LF.Duration,
          data: new rF(0)
        };
        this.segmentDuration = DD;
        const JD = {
          id: LF.Info,
          data: [{
            id: LF.TimestampScale,
            data: 1e6
          }, {
            id: LF.MuxingApp,
            data: BD.d
          }, {
            id: LF.WritingApp,
            data: BD.d
          }, this.format._options.appendOnly ? null : DD]
        };
        this.segmentInfo = JD
      }
      createTracks() {
        const DD = {
          id: LF.Tracks,
          data: []
        };
        this.tracksElement = DD;
        for (const JD of this.trackDatas) {
          let FD = IF[JD.track.source._codec];
          (0, dD.N)(FD), "audio" === JD.type && "dts" === JD.track.source._codec && ("dtse" === JD.info.decoderConfig.codec ? FD = "A_DTS/EXPRESS" : "dtsl" === JD.info.decoderConfig.codec && (FD = "A_DTS/LOSSLESS"));
          let kD = 0;
          if ("audio" === JD.type && "opus" === JD.track.source._codec) {
            kD = 8e7;
            const DD = JD.info.decoderConfig.description;
            if (DD) {
              const JD = (0, dD.kd)(DD),
                FD = (0, hD.pb)(JD);
              kD = Math.round(FD.preSkip / sD.j * 1e9)
            }
          }
          DD.data.push({
            id: LF.TrackEntry,
            data: [{
              id: LF.TrackNumber,
              data: JD.track.id
            }, {
              id: LF.TrackUID,
              data: JD.track.id
            }, {
              id: LF.TrackType,
              data: cF[JD.type]
            }, !1 === JD.track.metadata.disposition?.default ? {
              id: LF.FlagDefault,
              data: 0
            } : null, JD.track.metadata.disposition?.forced ? {
              id: LF.FlagForced,
              data: 1
            } : null, JD.track.metadata.disposition?.hearingImpaired ? {
              id: LF.FlagHearingImpaired,
              data: 1
            } : null, JD.track.metadata.disposition?.visuallyImpaired ? {
              id: LF.FlagVisualImpaired,
              data: 1
            } : null, JD.track.metadata.disposition?.original ? {
              id: LF.FlagOriginal,
              data: 1
            } : null, JD.track.metadata.disposition?.commentary ? {
              id: LF.FlagCommentary,
              data: 1
            } : null, {
              id: LF.FlagLacing,
              data: 0
            }, {
              id: LF.Language,
              data: JD.track.metadata.languageCode ?? dD.A
            }, {
              id: LF.CodecID,
              data: FD
            }, JD.codecPrivate ? {
              id: LF.CodecPrivate,
              data: (0, dD.kd)(JD.codecPrivate)
            } : null, kD > 0 ? {
              id: LF.SeekPreRoll,
              data: kD
            } : null, void 0 !== JD.track.metadata.name ? {
              id: LF.Name,
              data: new BF(JD.track.metadata.name)
            } : null, "video" === JD.type ? this.videoSpecificTrackInfo(JD) : null, "audio" === JD.type ? this.audioSpecificTrackInfo(JD) : null, "subtitle" === JD.type ? this.subtitleSpecificTrackInfo(JD) : null]
          })
        }
      }
      videoSpecificTrackInfo(DD) {
        const {
          frameRate: JD,
          transformationMatrix: FD
        } = DD.track.metadata, kD = [JD ? {
          id: LF.DefaultDuration,
          data: 1e9 / JD
        } : null];
        let sD, UD, xD;
        if (FD) {
          sD = (0, dD.kb)(FD);
          const DD = (0, dD.oc)((0, dD.Gc)(-sD), FD);
          UD = Math.sign(DD[0]), xD = Math.sign(DD[4]), -1 === xD && (xD = 1, UD = -UD, sD = (0, dD.rc)(sD + 180))
        } else sD = DD.track.metadata.rotation ?? 0, UD = DD.track.metadata.flip ? -1 : 1, xD = 1;
        const uD = sD ? (0, dD.rc)(-1 === UD ? sD : -sD) : 0,
          pD = Math.round(Math.acos(UD) * dD.r),
          zD = Math.round(Math.acos(xD) * dD.r),
          jD = !!DD.info.aspectRatio && DD.info.aspectRatio.num * DD.info.height !== DD.info.aspectRatio.den * DD.info.width,
          tD = DD.info.decoderConfig.colorSpace,
          eD = {
            id: LF.Video,
            data: [{
              id: LF.PixelWidth,
              data: DD.info.width
            }, {
              id: LF.PixelHeight,
              data: DD.info.height
            }, jD ? {
              id: LF.DisplayWidth,
              data: DD.info.aspectRatio.num
            } : null, jD ? {
              id: LF.DisplayHeight,
              data: DD.info.aspectRatio.den
            } : null, jD ? {
              id: LF.DisplayUnit,
              data: 3
            } : null, DD.info.alphaMode ? {
              id: LF.AlphaMode,
              data: 1
            } : null, (0, dD.eb)(tD) ? null : {
              id: LF.Colour,
              data: [{
                id: LF.MatrixCoefficients,
                data: null != tD?.matrix ? dD.n[tD.matrix] : 2
              }, {
                id: LF.TransferCharacteristics,
                data: null != tD?.transfer ? dD.v[tD.transfer] : 2
              }, {
                id: LF.Primaries,
                data: null != tD?.primaries ? dD.d[tD.primaries] : 2
              }, {
                id: LF.Range,
                data: null != tD?.fullRange ? tD.fullRange ? 2 : 1 : 0
              }]
            }, uD || pD || zD ? {
              id: LF.Projection,
              data: [{
                id: LF.ProjectionType,
                data: 0
              }, pD ? {
                id: LF.ProjectionPoseYaw,
                data: new hF(pD)
              } : null, zD ? {
                id: LF.ProjectionPosePitch,
                data: new hF(zD)
              } : null, uD ? {
                id: LF.ProjectionPoseRoll,
                data: new hF((uD + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return kD.push(eD), kD
      }
      audioSpecificTrackInfo(DD) {
        const JD = sD.m.includes(DD.track.source._codec) ? (0, sD.Q)(DD.track.source._codec) : null;
        return [{
          id: LF.Audio,
          data: [{
            id: LF.SamplingFrequency,
            data: new hF(DD.info.sampleRate)
          }, {
            id: LF.Channels,
            data: DD.info.numberOfChannels
          }, JD ? {
            id: LF.BitDepth,
            data: 8 * JD.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(DD) {
        return []
      }
      maybeCreateTags() {
        const DD = [],
          JD = (JD, FD) => {
            DD.push({
              id: LF.SimpleTag,
              data: [{
                id: LF.TagName,
                data: new BF(JD)
              }, "string" === typeof FD ? {
                id: LF.TagString,
                data: new BF(FD)
              } : {
                id: LF.TagBinary,
                data: FD
              }]
            })
          },
          FD = this.output._metadataTags,
          kD = new Set;
        for (const {
            key: sD,
            value: UD
          }
          of(0, dD.ec)(FD)) switch (sD) {
          case "title":
            JD("TITLE", UD), kD.add("TITLE");
            break;
          case "description":
            JD("DESCRIPTION", UD), kD.add("DESCRIPTION");
            break;
          case "artist":
            JD("ARTIST", UD), kD.add("ARTIST");
            break;
          case "album":
            JD("ALBUM", UD), kD.add("ALBUM");
            break;
          case "albumArtist":
            JD("ALBUM_ARTIST", UD), kD.add("ALBUM_ARTIST");
            break;
          case "genre":
            JD("GENRE", UD), kD.add("GENRE");
            break;
          case "beatsPerMinute":
            JD("BPM", UD.toString()), kD.add("BPM");
            break;
          case "comment":
            JD("COMMENT", UD), kD.add("COMMENT");
            break;
          case "lyrics":
            JD("LYRICS", UD), kD.add("LYRICS");
            break;
          case "date":
            JD("DATE", UD.toISOString().slice(0, 10)), kD.add("DATE");
            break;
          case "trackNumber":
            JD("PART_NUMBER", void 0 !== FD.tracksTotal ? `${UD}/${FD.tracksTotal}` : UD.toString()), kD.add("PART_NUMBER");
            break;
          case "discNumber":
            JD("DISC", void 0 !== FD.discsTotal ? `${UD}/${FD.discsTotal}` : UD.toString()), kD.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, dD.J)(sD)
        }
        if (FD.raw)
          for (const sD in FD.raw) {
            const DD = FD.raw[sD];
            null == DD || kD.has(sD) || ("string" === typeof DD || DD instanceof Uint8Array) && JD(sD, DD)
          }
        0 !== DD.length && (this.tagsElement = {
          id: LF.Tags,
          data: [{
            id: LF.Tag,
            data: [{
              id: LF.Targets,
              data: [{
                id: LF.TargetTypeValue,
                data: 50
              }, {
                id: LF.TargetType,
                data: "MOVIE"
              }]
            }, ...DD]
          }]
        })
      }
      maybeCreateAttachments() {
        const DD = this.output._metadataTags,
          JD = [],
          FD = new Set,
          kD = DD.images ?? [];
        for (const sD of kD) {
          let DD, kD = sD.name;
          if (void 0 === kD) {
            kD = ("coverFront" === sD.kind ? "cover" : "coverBack" === sD.kind ? "back" : "image") + ((0, dD.rb)(sD.mimeType) ?? "")
          }
          for (;;) {
            DD = 0n;
            for (let JD = 0; JD < 8; JD++) DD <<= 8n, DD |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== DD && !FD.has(DD)) break
          }
          FD.add(DD), JD.push({
            id: LF.AttachedFile,
            data: [void 0 !== sD.description ? {
              id: LF.FileDescription,
              data: new BF(sD.description)
            } : null, {
              id: LF.FileName,
              data: new BF(kD)
            }, {
              id: LF.FileMediaType,
              data: sD.mimeType
            }, {
              id: LF.FileData,
              data: sD.data
            }, {
              id: LF.FileUID,
              data: DD
            }]
          })
        }
        for (const [sD, UD] of Object.entries(DD.raw ?? {})) {
          if (!(UD instanceof eD.d)) continue;
          /^\d+$/.test(sD) && (kD.find((DD => DD.mimeType === UD.mimeType && (0, dD.od)(DD.data, UD.data))) || JD.push({
            id: LF.AttachedFile,
            data: [void 0 !== UD.description ? {
              id: LF.FileDescription,
              data: new BF(UD.description)
            } : null, {
              id: LF.FileName,
              data: new BF(UD.name ?? "")
            }, {
              id: LF.FileMediaType,
              data: UD.mimeType ?? ""
            }, {
              id: LF.FileData,
              data: UD.data
            }, {
              id: LF.FileUID,
              data: BigInt(sD)
            }]
          }))
        }
        0 !== JD.length && (this.attachmentsElement = {
          id: LF.Attachments,
          data: JD
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const DD = {
          id: LF.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = DD, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(DD), this.format._options.onSegmentHeader) {
          const {
            data: DD,
            start: JD
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(DD, JD)
        }
      }
      createCues() {
        this.cues = {
          id: LF.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, dD.N)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const DD of this.output.tracks)
          if (!DD.source._closed && !this.trackDatas.some((JD => JD.track === DD))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const DD = this.trackDatas.map((DD => {
          if ("video" === DD.type) return DD.info.decoderConfig.codec;
          if ("audio" === DD.type) return DD.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [DD.track.source._codec]
        }));
        return (DD => {
          let JD = (DD.hasVideo ? "video/" : DD.hasAudio ? "audio/" : "application/") + (DD.isWebM ? "webm" : "x-matroska");
          DD.codecStrings.length > 0 && (JD += `; codecs="${[...new Set(DD.codecStrings.filter(Boolean))].join(", ")}"`);
          return JD
        })({
          isWebM: this.format instanceof aF,
          hasVideo: this.trackDatas.some((DD => "video" === DD.type)),
          hasAudio: this.trackDatas.some((DD => "audio" === DD.type)),
          codecStrings: DD
        })
      }
      getVideoTrackData(DD, JD, FD) {
        const kD = this.trackDatas.find((JD => JD.track === DD));
        if (kD) return kD;
        (0, sD.Y)(FD, DD.source._codec), (0, dD.N)(FD), (0, dD.N)(FD.decoderConfig), (0, dD.N)(void 0 !== FD.decoderConfig.codedWidth), (0, dD.N)(void 0 !== FD.decoderConfig.codedHeight);
        const UD = FD.decoderConfig.displayAspectWidth,
          xD = FD.decoderConfig.displayAspectHeight,
          uD = void 0 === UD || void 0 === xD ? null : (0, dD.Zc)({
            num: UD,
            den: xD
          }),
          pD = {
            track: DD,
            type: "video",
            info: {
              width: FD.decoderConfig.codedWidth,
              height: FD.decoderConfig.codedHeight,
              aspectRatio: uD,
              decoderConfig: FD.decoderConfig,
              alphaMode: DD.metadata.canBeTransparent || (JD ? !!JD.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: FD.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === DD.source._codec ? pD.codecPrivate = new Uint8Array((0, sD.E)(pD.info.decoderConfig.codec)) : "av1" === DD.source._codec ? pD.codecPrivate = new Uint8Array((0, sD.A)(pD.info.decoderConfig.codec)) : "prores" === DD.source._codec && (pD.codecPrivate = dD.dd.encode(FD.decoderConfig.codec)), this.trackDatas.push(pD), this.trackDatas.sort(((DD, JD) => DD.track.id - JD.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), pD
      }
      getAudioTrackData(DD, JD, FD) {
        const UD = this.trackDatas.find((JD => JD.track === DD));
        if (UD) return UD;
        (0, sD.R)(FD, DD.source._codec), (0, dD.N)(FD), (0, dD.N)(FD.decoderConfig);
        const xD = {
          ...FD.decoderConfig
        };
        let pD = !1;
        if ("aac" === DD.source._codec && !xD.description) {
          if (!JD) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const DD = pF(uD.tempFromBytes(JD.data));
          if (!DD) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const FD = kD.e[DD.samplingFrequencyIndex],
            sD = kD.c[DD.channelConfiguration];
          if (void 0 === FD || void 0 === sD) throw new Error("Invalid ADTS frame header.");
          xD.description = (0, kD.g)({
            objectType: DD.objectType,
            outputSampleRate: FD,
            outputNumberOfChannels: sD
          }), pD = !0
        }
        const zD = {
          track: DD,
          type: "audio",
          info: {
            numberOfChannels: FD.decoderConfig.numberOfChannels,
            sampleRate: FD.decoderConfig.sampleRate,
            decoderConfig: xD,
            requiresAdtsStripping: pD
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: xD.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(zD), this.trackDatas.sort(((DD, JD) => DD.track.id - JD.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), zD
      }
      getSubtitleTrackData(DD, JD) {
        const FD = this.trackDatas.find((JD => JD.track === DD));
        if (FD) return FD;
        (0, sD.U)(JD), (0, dD.N)(JD), (0, dD.N)(JD.config);
        const kD = {
          track: DD,
          type: "subtitle",
          info: {
            config: JD.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: dD.dd.encode(JD.config.description),
          closed: !1
        };
        return this.trackDatas.push(kD), this.trackDatas.sort(((DD, JD) => DD.track.id - JD.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), kD
      }
      async addEncodedVideoPacket(DD, JD, FD) {
        const kD = await this.mutex.acquire();
        try {
          const kD = this.getVideoTrackData(DD, JD, FD);
          kD.info.alphaMode ??= !!JD.sideData.alpha;
          let sD = JD.data;
          if ("prores" === DD.source._codec) {
            if (sD.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            sD = sD.subarray(8)
          }
          const UD = "key" === JD.type;
          this.validateTimestamp(kD.track, JD.timestamp, UD);
          let xD = JD.timestamp,
            uD = JD.duration;
          void 0 !== DD.metadata.frameRate && (xD = (0, dD.Hc)(xD, DD.metadata.frameRate), uD = (0, dD.Hc)(uD, DD.metadata.frameRate));
          const pD = kD.info.alphaMode ? JD.sideData.alpha ?? null : null,
            zD = this.createInternalChunk(sD, xD, uD, JD.type, pD);
          "vp9" === DD.source._codec && this.fixVP9ColorSpace(kD, zD), kD.chunkQueue.push(zD), await this.interleaveChunks()
        } finally {
          kD()
        }
      }
      async addEncodedAudioPacket(DD, JD, FD) {
        const kD = await this.mutex.acquire();
        try {
          const kD = this.getAudioTrackData(DD, JD, FD);
          let sD = JD.data;
          if (kD.info.requiresAdtsStripping) {
            const DD = pF(uD.tempFromBytes(sD));
            if (!DD) throw new Error("Expected ADTS frame, didn't get one.");
            const JD = null === DD.crcCheck ? 7 : 9;
            sD = sD.subarray(JD)
          }
          const UD = "key" === JD.type;
          this.validateTimestamp(kD.track, JD.timestamp, UD);
          const xD = this.createInternalChunk(sD, JD.timestamp, JD.duration, JD.type);
          kD.chunkQueue.push(xD), await this.interleaveChunks()
        } finally {
          kD()
        }
      }
      async addSubtitleCue(DD, JD, FD) {
        const kD = await this.mutex.acquire();
        try {
          const kD = this.getSubtitleTrackData(DD, FD);
          this.validateTimestamp(kD.track, JD.timestamp, !0);
          let sD = JD.text;
          const UD = Math.round(1e3 * JD.timestamp);
          GD.i.lastIndex = 0, sD = sD.replace(GD.i, (DD => {
            const JD = (0, GD.m)(DD.slice(1, -1)) - UD;
            return `<${(0,GD.h)(JD)}>`
          }));
          const xD = dD.dd.encode(sD),
            uD = `${JD.settings??""}\n${JD.identifier??""}\n${JD.notes??""}`,
            pD = this.createInternalChunk(xD, JD.timestamp, JD.duration, "key", uD.trim() ? dD.dd.encode(uD) : null);
          kD.chunkQueue.push(pD), await this.interleaveChunks()
        } finally {
          kD()
        }
      }
      async interleaveChunks() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (DD || this.allTracksAreKnown()) {
          DD: for (;;) {
            let JD = null,
              FD = 1 / 0;
            for (const sD of this.trackDatas) {
              if (!DD && 0 === sD.chunkQueue.length && !sD.closed) break DD;
              sD.chunkQueue.length > 0 && sD.chunkQueue[0].timestamp < FD && (JD = sD, FD = sD.chunkQueue[0].timestamp)
            }
            if (!JD) break;
            const kD = JD.chunkQueue.shift();
            this.writeBlock(JD, kD)
          }
          DD || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(DD, JD) {
        if ("key" !== JD.type) return;
        if (!DD.info.decoderConfig.colorSpace || !DD.info.decoderConfig.colorSpace.matrix) return;
        const FD = new rD.d(JD.data);
        FD.skipBits(2);
        const kD = FD.readBits(1),
          sD = (FD.readBits(1) << 1) + kD;
        3 === sD && FD.skipBits(1);
        if (FD.readBits(1)) return;
        if (0 !== FD.readBits(1)) return;
        FD.skipBits(2);
        if (4817730 !== FD.readBits(24)) return;
        sD >= 2 && FD.skipBits(1);
        const UD = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [DD.info.decoderConfig.colorSpace.matrix];
        (0, dD.yd)(JD.data, FD.pos, FD.pos + 3, UD)
      }
      createInternalChunk(DD, JD, FD, kD) {
        return {
          data: DD,
          type: kD,
          timestamp: JD,
          duration: FD,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(DD, JD) {
        this.segment || this.createSegment();
        const FD = Math.round(1e3 * JD.timestamp),
          kD = this.trackDatas.every((FD => {
            if (DD === FD) return "key" === JD.type;
            const kD = FD.chunkQueue[0];
            return kD ? "key" === kD.type : FD.closed
          }));
        let sD = !1;
        if (this.currentCluster) {
          (0, dD.N)(null !== this.currentClusterStartMsTimestamp), (0, dD.N)(null !== this.currentClusterMaxMsTimestamp);
          const DD = FD - this.currentClusterStartMsTimestamp;
          sD = kD && FD > this.currentClusterMaxMsTimestamp && DD >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || DD > 32767
        } else sD = !0;
        sD && this.createNewCluster(FD);
        const UD = FD - this.currentClusterStartMsTimestamp;
        if (UD < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const DD = this.format instanceof aF ? "WebM" : "Matroska";
            xD.c._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${DD}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const uD = new Uint8Array(4),
          pD = new DataView(uD.buffer);
        pD.setUint8(0, 128 | DD.track.id), pD.setInt16(1, UD, !1);
        const zD = Math.round(1e3 * JD.duration);
        if (!!JD.additions || "subtitle" === DD.type) {
          const kD = {
            id: LF.BlockGroup,
            data: [{
              id: LF.Block,
              data: [uD, JD.data]
            }, "delta" === JD.type ? {
              id: LF.ReferenceBlock,
              data: new GF(DD.lastWrittenMsTimestamp - FD)
            } : null, JD.additions ? {
              id: LF.BlockAdditions,
              data: [{
                id: LF.BlockMore,
                data: [{
                  id: LF.BlockAddID,
                  data: 1
                }, {
                  id: LF.BlockAdditional,
                  data: JD.additions
                }]
              }]
            } : null, zD > 0 ? {
              id: LF.BlockDuration,
              data: zD
            } : null]
          };
          this.ebmlWriter.writeEBML(kD)
        } else {
          pD.setUint8(3, Number("key" === JD.type) << 7);
          const DD = {
            id: LF.SimpleBlock,
            data: [uD, JD.data]
          };
          this.ebmlWriter.writeEBML(DD)
        }
        this.startTimestamp = Math.min(this.startTimestamp, FD), this.endTimestamp = Math.max(this.endTimestamp, FD + zD), DD.lastWrittenMsTimestamp = FD, this.trackDatasInCurrentCluster.has(DD) || this.trackDatasInCurrentCluster.set(DD, {
          firstMsTimestamp: FD
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, FD)
      }
      createNewCluster(DD) {
        DD = Math.max(0, DD), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: LF.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: LF.Timestamp,
            data: DD
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = DD, this.currentClusterMaxMsTimestamp = DD, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, dD.N)(this.currentCluster), !this.format._options.appendOnly) {
          const DD = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            JD = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(DD, 5), this.writer.seek(JD)
        }
        if (this.format._options.onCluster) {
          (0, dD.N)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: DD,
            start: JD
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(DD, JD, this.currentClusterStartMsTimestamp / 1e3)
        }
        const DD = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          JD = new Map;
        for (const [kD, {
            firstMsTimestamp: sD
          }] of this.trackDatasInCurrentCluster) JD.has(sD) || JD.set(sD, []), JD.get(sD).push(kD);
        const FD = [...JD.entries()].sort(((DD, JD) => DD[0] - JD[0]));
        for (const [kD, sD] of FD)(0, dD.N)(this.cues), this.cues.data.push({
          id: LF.CuePoint,
          data: [{
            id: LF.CueTime,
            data: Math.max(0, kD)
          }, ...sD.map((JD => ({
            id: LF.CueTrackPositions,
            data: [{
              id: LF.CueTrack,
              data: JD.track.id
            }, {
              id: LF.CueClusterPosition,
              data: DD
            }]
          })))]
        })
      }
      async onTrackClose(DD) {
        const JD = await this.mutex.acquire(),
          FD = this.trackDatas.find((JD => JD.track === DD));
        FD && (FD.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), JD()
      }
      async finalize() {
        const DD = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const JD of this.trackDatas) JD.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, dD.N)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const DD = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(DD, 6);
          const JD = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new rF(JD), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, dD.N)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        DD()
      }
    }
    const ZF = new Uint32Array(256);
    for (let RF = 0; RF < 256; RF++) {
      let DD = RF << 24;
      for (let JD = 0; JD < 8; JD++) DD = 2147483648 & DD ? DD << 1 ^ 79764919 : DD << 1;
      ZF[RF] = DD >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const VF = new Uint32Array(256);
    for (let RF = 0; RF < 256; RF++) {
      let DD = RF << 24;
      for (let JD = 0; JD < 8; JD++) DD = 2147483648 & DD ? DD << 1 ^ 79764919 : DD << 1;
      VF[RF] = DD >>> 0 & 4294967295
    }
    const bF = DD => {
        let JD = 4294967295;
        for (let FD = 0; FD < DD.length; FD++) {
          const kD = DD[FD];
          JD = (JD << 8 ^ VF[JD >>> 24 ^ kD]) >>> 0
        }
        return JD
      },
      TF = new Uint8Array(16);
    {
      const DD = (0, dD.id)(TF);
      TF[0] = 0, DD.setUint16(1, 45069, !1), DD.setUint16(3, 1, !1), TF[5] = 193, TF[6] = 0, TF[7] = 0, DD.setUint16(8, 1, !1), DD.setUint16(10, 61440, !1), DD.setUint32(12, bF(TF.subarray(0, 12)), !1)
    }
    var iF;
    FD(42714);
    ! function(DD) {
      DD[DD.PCM = 1] = "PCM", DD[DD.IEEE_FLOAT = 3] = "IEEE_FLOAT", DD[DD.ALAW = 6] = "ALAW", DD[DD.MULAW = 7] = "MULAW", DD[DD.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(iF || (iF = {}));
    FD(42718), FD(42727), FD(42627);
    class mF {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((DD => sD.q.includes(DD)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((DD => sD.e.includes(DD)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((DD => sD.n.includes(DD)))
      }
      _codecUnsupportedHint(DD) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class KF extends mF {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!DD || "object" !== typeof DD) throw new TypeError("options must be an object.");
        if (void 0 !== DD.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(DD.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== DD.minimumFragmentDuration && (!(0, dD.Nb)(DD.minimumFragmentDuration) || DD.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== DD.onFtyp && "function" !== typeof DD.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== DD.onMoov && "function" !== typeof DD.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== DD.onMdat && "function" !== typeof DD.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== DD.onMoof && "function" !== typeof DD.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== DD.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(DD.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = DD
      }
      getSupportedTrackCounts() {
        const DD = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: DD
          },
          audio: {
            min: 0,
            max: DD
          },
          subtitle: {
            min: 0,
            max: DD
          },
          total: {
            min: 0,
            max: DD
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
      _createMuxer(DD) {
        return new yF(DD, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class EF extends KF {
      constructor(DD) {
        super(DD)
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
        return [...sD.q, ...sD.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...sD.n]
      }
      _codecUnsupportedHint(DD) {
        return (new MF).getSupportedCodecs().includes(DD) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class YF extends KF {
      constructor(DD) {
        super(DD)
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
        return [...sD.q, ...sD.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...sD.n]
      }
    }
    class MF extends KF {
      constructor(DD) {
        super(DD)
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
        return [...sD.q, ...sD.e]
      }
      _codecUnsupportedHint(DD) {
        return (new EF).getSupportedCodecs().includes(DD) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class NF extends mF {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!DD || "object" !== typeof DD) throw new TypeError("options must be an object.");
        if (void 0 !== DD.appendOnly && "boolean" !== typeof DD.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== DD.minimumClusterDuration && (!(0, dD.Nb)(DD.minimumClusterDuration) || DD.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== DD.onEbmlHeader && "function" !== typeof DD.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== DD.onSegmentHeader && "function" !== typeof DD.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== DD.onCluster && "function" !== typeof DD.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = DD
      }
      _createMuxer(DD) {
        return new CF(DD, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const DD = 127;
        return {
          video: {
            min: 0,
            max: DD
          },
          audio: {
            min: 0,
            max: DD
          },
          subtitle: {
            min: 0,
            max: DD
          },
          total: {
            min: 0,
            max: DD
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
        return [...sD.q, ...sD.i, ...sD.m.filter((DD => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(DD))), ...sD.n]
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
    class aF extends NF {
      constructor(DD) {
        super(DD)
      }
      getSupportedCodecs() {
        return [...sD.q.filter((DD => ["vp8", "vp9", "av1"].includes(DD))), ...sD.e.filter((DD => ["opus", "vorbis"].includes(DD))), ...sD.n]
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
      _codecUnsupportedHint(DD) {
        return (new NF).getSupportedCodecs().includes(DD) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42627: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => LD
    });
    var kD = FD(42635),
      sD = FD(42637),
      UD = FD(42639),
      xD = FD(42727),
      dD = FD(42699),
      uD = FD(42691),
      pD = FD(42676),
      zD = FD(42714),
      jD = FD(42662);
    const tD = ["video", "audio", "subtitle"];
    class eD {
      constructor(DD, JD, FD, kD, sD) {
        this.id = DD, this.output = JD, this.type = FD, this.source = kD, this.metadata = sD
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
      canBePairedWith(DD) {
        if (!(DD instanceof eD)) throw new TypeError("other must be an OutputTrack.");
        if (this === DD) return !1;
        const JD = (0, kD.ed)(this.metadata.group),
          FD = (0, kD.ed)(DD.metadata.group);
        for (const kD of JD) {
          if (this.type !== DD.type && FD.some((DD => kD === DD))) return !0;
          if (FD.some((DD => kD._pairedGroups.has(DD)))) return !0
        }
        return !1
      }
    }
    class yD extends eD {
      constructor(DD, JD, FD, kD) {
        super(DD, JD, "video", FD, kD)
      }
    }
    class hD extends eD {
      constructor(DD, JD, FD, kD) {
        super(DD, JD, "audio", FD, kD)
      }
    }
    class rD extends eD {
      constructor(DD, JD, FD, kD) {
        super(DD, JD, "subtitle", FD, kD)
      }
    }
    class GD {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(DD) {
        if (!(DD instanceof GD)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === DD) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(DD), DD._pairedGroups.add(this)
      }
    }
    const BD = DD => {
      if (!DD || "object" !== typeof DD) throw new TypeError("metadata must be an object.");
      if (void 0 !== DD.languageCode && !(0, kD.Fb)(DD.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== DD.name && "string" !== typeof DD.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== DD.disposition && (0, sD.t)(DD.disposition), void 0 !== DD.maximumPacketCount && (!Number.isInteger(DD.maximumPacketCount) || DD.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== DD.bitrate && (!Number.isFinite(DD.bitrate) || DD.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== DD.averageBitrate && (!Number.isFinite(DD.averageBitrate) || DD.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== DD.group && !(DD.group instanceof GD) && (!Array.isArray(DD.group) || DD.group.some((DD => !(DD instanceof GD))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class LD extends kD.i {
      get target() {
        const DD = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(DD);
        const JD = this._getRootTarget();
        if ((0, kD.Ub)(JD)) throw new TypeError(DD);
        return JD
      }
      constructor(DD) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new GD, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new kD.b, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !DD || "object" !== typeof DD) throw new TypeError("options must be an object.");
        if (!(DD.format instanceof UD.l)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(DD.target instanceof dD.g || DD.target instanceof dD.f)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (DD.target instanceof dD.g && this._rememberTarget(DD.target), void 0 !== DD.initTarget && !(DD.initTarget instanceof dD.g) && "function" !== typeof DD.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== DD.onFinalize && "function" !== typeof DD.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = DD.format, this.Mj = DD.target, this._onFinalize = DD.onFinalize ?? null, this._initTarget = DD.initTarget ?? null, this._initTarget instanceof dD.g && this._rememberTarget(this._initTarget), this._muxer = DD.format._createMuxer(this)
      }
      _getTargetValidated(DD) {
        (0, kD.N)(this.Mj instanceof dD.f);
        const JD = this.Mj.getTarget(DD),
          FD = DD => {
            if (!(DD instanceof dD.g)) throw new TypeError("getTarget must return a Target.");
            return DD
          };
        return (0, kD.Ub)(JD) ? JD.then(FD) : FD(JD)
      }
      async _getTarget(DD) {
        (0, kD.N)(this.Mj instanceof dD.f);
        const JD = await this._getTargetValidated(DD);
        return this._emit("target", {
          target: JD,
          request: DD,
          isRoot: DD.isRoot
        }), "canceled" === this.state ? await JD._close() : this._rememberTarget(JD), JD
      }
      _rememberTarget(DD) {
        this._unfinalizedTargets.add(DD), DD.on("finalized", (() => this._unfinalizedTargets.delete(DD)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, kD.N)(null !== this._initTarget), this._initTarget instanceof dD.g) return this._initTarget;
        const DD = await this._initTarget();
        return "canceled" === this.state ? await DD._close() : this._rememberTarget(DD), DD
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Mj instanceof dD.g) return this._emit("target", {
          target: this.Mj,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Mj, this.Mj;
        const DD = {
            path: this.Mj.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          JD = this._getTargetValidated(DD),
          FD = JD => ("canceled" === this.state ? JD._close() : this._rememberTarget(JD), this._emit("target", {
            target: JD,
            request: DD,
            isRoot: !0
          }), this._rootTarget = JD, JD);
        return (0, kD.Ub)(JD) ? this._rootTargetPromise = JD.then(FD) : FD(JD)
      }
      _getRootWriter(DD) {
        return this._rootWriterPromise ??= (async () => {
          const JD = await this._getRootTarget(),
            FD = new uD.c(JD, "boolean" === typeof DD ? DD : DD(JD));
          return FD.start(), FD
        })()
      }
      addVideoTrack(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(DD instanceof xD.p)) throw new TypeError("source must be a VideoSource.");
        if (BD(JD), void 0 !== JD.rotation && ![0, 90, 180, 270].includes(JD.rotation)) throw new TypeError(`Invalid video rotation: ${JD.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== JD.flip && "boolean" !== typeof JD.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== JD.transformationMatrix && (!Array.isArray(JD.transformationMatrix) || 9 !== JD.transformationMatrix.length || !JD.transformationMatrix.every((DD => Number.isFinite(DD))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== JD.frameRate && (!Number.isFinite(JD.frameRate) || JD.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${JD.frameRate}. Must be a positive number.`);
        if (void 0 !== JD.hasOnlyKeyPackets && "boolean" !== typeof JD.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== JD.canBeTransparent && "boolean" !== typeof JD.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== JD.decoderConfig && (0, jD.Y)({
            decoderConfig: JD.decoderConfig
          }, DD._codec), void 0 !== JD.primingPacket) {
          if (!(JD.primingPacket instanceof zD.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === JD.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const FD = {
          ...JD
        };
        return FD.group ??= this.defaultTrackGroup, this._addTrack(new yD(this.tracks.length + 1, this, DD, FD))
      }
      addAudioTrack(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(DD instanceof xD.e)) throw new TypeError("source must be an AudioSource.");
        if (BD(JD), void 0 !== JD.decoderConfig && (0, jD.R)({
            decoderConfig: JD.decoderConfig
          }, DD._codec), void 0 !== JD.primingPacket) {
          if (!(JD.primingPacket instanceof zD.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === JD.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const FD = {
          ...JD
        };
        return FD.group ??= this.defaultTrackGroup, this._addTrack(new hD(this.tracks.length + 1, this, DD, FD))
      }
      addSubtitleTrack(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(DD instanceof xD.o)) throw new TypeError("source must be a SubtitleSource.");
        BD(JD);
        const FD = {
          ...JD
        };
        return FD.group ??= this.defaultTrackGroup, this._addTrack(new rD(this.tracks.length + 1, this, DD, FD))
      }
      setMetadataTags(DD) {
        if ((0, sD.p)(DD), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = DD
      }
      _addTrack(DD) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (DD.source._connectedTrack) throw new Error("Source is already used for a track.");
        const JD = this.format.getSupportedTrackCounts(),
          FD = this.tracks.reduce(((JD, FD) => JD + (FD.type === DD.type ? 1 : 0)), 0),
          kD = JD[DD.type].max;
        if (FD === kD) throw new Error(0 === kD ? `${this.format._name} does not support ${DD.type} tracks.` : `${this.format._name} does not support more than ${kD} ${DD.type} track` + (1 === kD ? "" : "s") + ".");
        const sD = JD.total.max;
        if (this.tracks.length === sD) throw new Error(`${this.format._name} does not support more than ${sD} tracks` + (1 === sD ? "" : "s") + " in total.");
        if (DD.isVideoTrack()) {
          const JD = this.format.getSupportedVideoCodecs();
          if (0 === JD.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(DD.source._codec));
          if (!JD.includes(DD.source._codec)) throw new Error(`Codec '${DD.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${JD.map((DD=>`'${DD}'`)).join(", ")}.` + this.format._codecUnsupportedHint(DD.source._codec))
        } else if (DD.isAudioTrack()) {
          const JD = this.format.getSupportedAudioCodecs();
          if (0 === JD.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(DD.source._codec));
          if (!JD.includes(DD.source._codec)) throw new Error(`Codec '${DD.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${JD.map((DD=>`'${DD}'`)).join(", ")}.` + this.format._codecUnsupportedHint(DD.source._codec))
        } else if (DD.isSubtitleTrack()) {
          const JD = this.format.getSupportedSubtitleCodecs();
          if (0 === JD.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(DD.source._codec));
          if (!JD.includes(DD.source._codec)) throw new Error(`Codec '${DD.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${JD.map((DD=>`'${DD}'`)).join(", ")}.` + this.format._codecUnsupportedHint(DD.source._codec))
        }
        return this.tracks.push(DD), DD.source._connectedTrack = DD, DD
      }
      hasEnoughTracks() {
        const DD = this.format.getSupportedTrackCounts();
        for (const FD of tD) {
          if (this.tracks.reduce(((DD, JD) => DD + (JD.type === FD ? 1 : 0)), 0) < DD[FD].min) return !1
        }
        const JD = DD.total.min;
        return !(this.tracks.length < JD)
      }
      async start() {
        const DD = this.format.getSupportedTrackCounts();
        for (const FD of tD) {
          const JD = this.tracks.reduce(((DD, JD) => DD + (JD.type === FD ? 1 : 0)), 0),
            kD = DD[FD].min;
          if (JD < kD) throw new Error(kD === DD[FD].max ? `${this.format._name} requires exactly ${kD} ${FD} track${1===kD?"":"s"}.` : `${this.format._name} requires at least ${kD} ${FD} track${1===kD?"":"s"}.`)
        }
        const JD = DD.total.min;
        if (this.tracks.length < JD) throw new Error(JD === DD.total.max ? `${this.format._name} requires exactly ${JD} track` + (1 === JD ? "" : "s") + "." : `${this.format._name} requires at least ${JD} track` + (1 === JD ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (pD.c._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const DD = this._mutex.acquire();
          try {
            await this._muxer.start();
            const DD = this.tracks.map((DD => DD.source._start()));
            await Promise.all(DD)
          } finally {
            (await DD)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const DD = await this._mutex.acquire();
          try {
            const DD = this.tracks.map((DD => DD.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(DD), await Promise.all([...this._unfinalizedTargets].map((DD => DD._close()))), this._unfinalizedTargets.clear()
          } finally {
            DD()
          }
        })() : void("finalized" === this.state && pD.c._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (pD.c._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const DD = await this._mutex.acquire();
          try {
            const DD = this.tracks.map((DD => DD.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(DD), await this._muxer.finalize(), this._rootWriterPromise) {
              const DD = await this._rootWriterPromise;
              DD.finalized || (await DD.flush(), await DD.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (JD) {
            throw this.state = "canceled", JD
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((DD => DD._close().catch((() => {}))))), this._unfinalizedTargets.clear(), DD()
          }
        })()
      }
    }
  },
  42714: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      h: () => sD
    });
    var kD = FD(42635);
    const sD = new Uint8Array(0);
    class UD {
      constructor(DD, JD, FD, kD) {
        let UD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          xD = arguments.length > 5 ? arguments[5] : void 0,
          dD = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = DD, this.type = JD, this.timestamp = FD, this.duration = kD, this.sequenceNumber = UD, DD === sD && void 0 === xD) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === xD && (xD = DD.byteLength), !(DD instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== JD && "delta" !== JD) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(FD)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(kD) || kD < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(UD)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(xD) || xD < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== dD && ("object" !== typeof dD || !dD)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== dD?.alpha && !(dD.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== dD?.alphaByteLength && (!Number.isInteger(dD.alphaByteLength) || dD.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = xD, this.sideData = dD ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === sD
      }
      get microsecondTimestamp() {
        return Math.trunc(kD.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(kD.u * this.duration)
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
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: DD,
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
      static fromEncodedChunk(DD, JD) {
        if (!(DD instanceof EncodedVideoChunk || DD instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const FD = new Uint8Array(DD.byteLength);
        return DD.copyTo(FD), new UD(FD, DD.type, DD.timestamp / 1e6, (DD.duration ?? 0) / 1e6, void 0, void 0, JD)
      }
      clone(DD) {
        if (void 0 !== DD && ("object" !== typeof DD || null === DD)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== DD?.data && !(DD.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== DD?.type && "key" !== DD.type && "delta" !== DD.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== DD?.timestamp && !Number.isFinite(DD.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== DD?.duration && !Number.isFinite(DD.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== DD?.sequenceNumber && !Number.isFinite(DD.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== DD?.sideData && ("object" !== typeof DD.sideData || null === DD.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new UD(DD?.data ?? this.data, DD?.type ?? this.type, DD?.timestamp ?? this.timestamp, DD?.duration ?? this.duration, DD?.sequenceNumber ?? this.sequenceNumber, this.byteLength, DD?.sideData ?? this.sideData)
      }
    }
  },
  42723: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => iD,
      g: () => eD,
      i: () => RD,
      j: () => ND,
      n: () => fD
    });
    var kD = FD(42635),
      sD = FD(42676),
      UD = function(DD, JD, FD) {
        if (null !== JD && void 0 !== JD) {
          if ("object" !== typeof JD && "function" !== typeof JD) throw new TypeError("Object expected.");
          var kD, sD;
          if (FD) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            kD = JD[Symbol.asyncDispose]
          }
          if (void 0 === kD) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            kD = JD[Symbol.dispose], FD && (sD = kD)
          }
          if ("function" !== typeof kD) throw new TypeError("Object not disposable.");
          sD && (kD = function() {
            try {
              sD.call(this)
            } catch (DD) {
              return Promise.reject(DD)
            }
          }), DD.stack.push({
            value: JD,
            dispose: kD,
            async: FD
          })
        } else FD && DD.stack.push({
          async: !0
        });
        return JD
      },
      xD = function(DD) {
        return function(JD) {
          function FD(FD) {
            JD.error = JD.hasError ? new DD(FD, JD.error, "An error was suppressed during disposal.") : FD, JD.hasError = !0
          }
          var kD, sD = 0;
          return function DD() {
            for (; kD = JD.stack.pop();) try {
              if (!kD.async && 1 === sD) return sD = 0, JD.stack.push(kD), Promise.resolve().then(DD);
              if (kD.dispose) {
                var UD = kD.dispose.call(kD.value);
                if (kD.async) return sD |= 2, Promise.resolve(UD).then(DD, (function(JD) {
                  return FD(JD), DD()
                }))
              } else sD |= 1
            } catch (xD) {
              FD(xD)
            }
            if (1 === sD) return JD.hasError ? Promise.reject(JD.error) : Promise.resolve();
            if (JD.hasError) throw JD.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(DD, JD, FD) {
        var kD = new Error(FD);
        return kD.name = "SuppressedError", kD.error = DD, kD.suppressed = JD, kD
      });
    (0, kD.sc)();
    let dD = -1 / 0,
      uD = -1 / 0,
      pD = null;
    "undefined" !== typeof FinalizationRegistry && (pD = new FinalizationRegistry((DD => {
      const JD = performance.now();
      "video" === DD.type ? (JD - dD >= 1e3 && (sD.c._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), dD = JD), "undefined" !== typeof VideoFrame && DD.data instanceof VideoFrame && DD.data.close()) : (JD - uD >= 1e3 && (sD.c._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), uD = JD), "undefined" !== typeof AudioData && DD.data instanceof AudioData && DD.data.close())
    })));
    class zD {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const jD = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      tD = new Set(jD);
    class eD {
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
        return Math.trunc(kD.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(kD.u * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(DD, JD) {
        if (this._closed = !1, DD instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && DD instanceof SharedArrayBuffer || ArrayBuffer.isView(DD)) {
          if (!JD || "object" !== typeof JD) throw new TypeError("init must be an object.");
          if (void 0 === JD.format || !tD.has(JD.format)) throw new TypeError("init.format must be one of: " + jD.join(", "));
          if (!Number.isInteger(JD.codedWidth) || JD.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(JD.codedHeight) || JD.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== JD.rotation && ![0, 90, 180, 270].includes(JD.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== JD.flip && "boolean" !== typeof JD.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(JD.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== JD.duration && (!Number.isFinite(JD.duration) || JD.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== JD.layout) {
            if (!Array.isArray(JD.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const DD of JD.layout) {
              if (!DD || "object" !== typeof DD || Array.isArray(DD)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(DD.offset) || DD.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(DD.stride) || DD.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== JD.visibleRect && (0, kD.rd)(JD.visibleRect, "init.visibleRect"), void 0 !== JD.displayWidth && (!Number.isInteger(JD.displayWidth) || JD.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== JD.displayHeight && (!Number.isInteger(JD.displayHeight) || JD.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== JD.displayWidth !== (void 0 !== JD.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = JD.format, this.rotation = JD.rotation ?? 0, this.flip = JD.flip ?? !1, this.timestamp = JD.timestamp, this.duration = JD.duration ?? 0;
          const FD = JD.layout ?? qD(JD.format, JD.codedWidth, JD.codedHeight);
          let sD = JD.colorSpace ?? null;
          null === sD && (sD = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: JD.visibleRect?.left ?? 0,
            top: JD.visibleRect?.top ?? 0,
            width: JD.visibleRect?.width ?? JD.codedWidth,
            height: JD.visibleRect?.height ?? JD.codedHeight
          }, void 0 !== JD.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? JD.displayWidth : JD.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? JD.displayHeight : JD.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = JD._doNotCopy ? (0, kD.kd)(DD) : (0, kD.kd)(DD).slice(), this._layout = FD, this.colorSpace = new BD(sD)
        } else if ("undefined" !== typeof VideoFrame && DD instanceof VideoFrame) {
          if (void 0 !== JD?.rotation && ![0, 90, 180, 270].includes(JD.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== JD?.flip && "boolean" !== typeof JD.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== JD?.timestamp && !Number.isFinite(JD?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== JD?.duration && (!Number.isFinite(JD.duration) || JD.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== JD?.visibleRect && (0, kD.rd)(JD.visibleRect, "init.visibleRect"), this._data = DD, this._layout = null, this.format = DD.format, this.visibleRect = {
            left: DD.visibleRect?.x ?? 0,
            top: DD.visibleRect?.y ?? 0,
            width: DD.visibleRect?.width ?? DD.codedWidth,
            height: DD.visibleRect?.height ?? DD.codedHeight
          }, this.rotation = JD?.rotation ?? 0, this.flip = JD?.flip ?? !1, this.squarePixelWidth = DD.displayWidth, this.squarePixelHeight = DD.displayHeight, this.timestamp = JD?.timestamp ?? DD.timestamp / 1e6, this.duration = JD?.duration ?? (DD.duration ?? 0) / 1e6, this.colorSpace = new BD(DD.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && DD instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && DD instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && DD instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && DD instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && DD instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && DD instanceof OffscreenCanvas) {
          if (!JD || "object" !== typeof JD) throw new TypeError("init must be an object.");
          if (void 0 !== JD.rotation && ![0, 90, 180, 270].includes(JD.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== JD.flip && "boolean" !== typeof JD.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(JD.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== JD.duration && (!Number.isFinite(JD.duration) || JD.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== JD.visibleRect && (0, kD.rd)(JD.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new eD(new VideoFrame(DD, {
            timestamp: Math.trunc(JD.timestamp * kD.u),
            duration: Math.trunc((JD.duration ?? 0) * kD.u) || void 0,
            visibleRect: JD.visibleRect && {
              x: JD.visibleRect.left,
              y: JD.visibleRect.top,
              width: JD.visibleRect.width,
              height: JD.visibleRect.height
            }
          }), JD);
          let FD = 0,
            sD = 0;
          if ("naturalWidth" in DD ? (FD = DD.naturalWidth, sD = DD.naturalHeight) : "videoWidth" in DD ? (FD = DD.videoWidth, sD = DD.videoHeight) : "width" in DD && (FD = Number(DD.width), sD = Number(DD.height)), !FD || !sD) throw new TypeError("Could not determine dimensions.");
          const UD = JD.visibleRect ?? {
              left: 0,
              top: 0,
              width: FD,
              height: sD
            },
            xD = new OffscreenCanvas(UD.width, UD.height),
            dD = xD.getContext("2d", {
              alpha: (0, kD.Db)(),
              willReadFrequently: !0
            });
          if (!dD) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          dD.drawImage(DD, -UD.left, -UD.top), this._data = xD, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: UD.width,
            height: UD.height
          }, this.squarePixelWidth = UD.width, this.squarePixelHeight = UD.height, this.rotation = JD.rotation ?? 0, this.flip = JD.flip ?? !1, this.timestamp = JD.timestamp, this.duration = JD.duration ?? 0, this.colorSpace = new BD({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(DD instanceof zD)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!JD || "object" !== typeof JD) throw new TypeError("init must be an object.");
          if (void 0 !== JD.rotation && ![0, 90, 180, 270].includes(JD.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== JD.flip && "boolean" !== typeof JD.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(JD.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== JD.duration && (!Number.isFinite(JD.duration) || JD.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = DD, DD._referenceCount++, this.format = DD.getFormat(), null !== this.format && !jD.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: DD.getCodedWidth(),
              height: DD.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = DD.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = DD.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = JD.rotation ?? 0, this.flip = JD.flip ?? !1, this.timestamp = JD.timestamp, this.duration = JD.duration ?? 0, this.colorSpace = DD.getColorSpace()
        }
        this.encodeOptions = JD?.encodeOptions ?? {}, this.pixelAspectRatio = (0, kD.Zc)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), pD?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, kD.N)(null !== this._data), this._data instanceof zD ? new eD(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : LD(this._data) ? new eD(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, kD.N)(this._layout), new eD(this._data, {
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
        })) : new eD(this._data, {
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
        this._closed || (pD?.unregister(this), this._data instanceof zD ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : LD(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (nD(DD), this._closed) throw new Error("VideoSample is closed.");
        if (null == (DD.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (LD(this._data)) return this._data.allocationSize(DD);
        return cD(this, DD).allocationSize
      }
      async copyTo(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, kD.vb)(DD)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (nD(JD), this._closed) throw new Error("VideoSample is closed.");
        if (null == (JD.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, kD.N)(null !== this._data), LD(this._data)) return this._data.copyTo(DD, JD);
        if (JD.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(JD.format)) {
          if (!(this._data instanceof zD)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const FD = this.toVideoFrame(),
              kD = await FD.copyTo(DD, JD);
            return FD.close(), kD
          } {
            const FD = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const kD = UD(FD, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, JD.colorSpace ?? "srgb"), !1);
              if (!(kD instanceof eD)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(kD.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${kD.format}' instead.`);
              return await kD.copyTo(DD, JD)
            } catch (tD) {
              FD.error = tD, FD.hasError = !0
            } finally {
              xD(FD)
            }
          }
        }
        const FD = cD(this, JD);
        (0, kD.N)(this.format);
        const sD = (0, kD.kd)(DD);
        if (sD.byteLength < FD.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${FD.allocationSize}, Available: ${sD.byteLength}`);
        const dD = ID(this.format);
        let uD;
        if (this._data instanceof zD) {
          let DD = this._data.getDataPlanes();
          if ((0, kD.Ub)(DD) && (DD = await DD), !Array.isArray(DD) || DD.some((DD => !(DD.data instanceof Uint8Array) || !Number.isInteger(DD.stride) || DD.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          uD = DD
        } else if (this._data instanceof Uint8Array)(0, kD.N)(this._layout), (0, kD.N)(this._layout.length === dD.length), uD = this._layout.map(((DD, JD) => {
          const FD = Math.ceil(this.codedHeight / dD[JD].heightDivisor);
          return {
            data: this._data.subarray(DD.offset, DD.offset + DD.stride * FD),
            stride: DD.stride
          }
        }));
        else {
          const DD = this._data.getContext("2d");
          (0, kD.N)(DD);
          const JD = DD.getImageData(0, 0, this.codedWidth, this.codedHeight);
          uD = [{
            data: (0, kD.kd)(JD.data),
            stride: 4 * this.codedWidth
          }]
        }
        const pD = [],
          jD = dD.length;
        for (let kD = 0; kD < jD; kD++) {
          const DD = FD.computedLayouts[kD],
            JD = uD[kD].stride,
            UD = uD[kD].data;
          let xD = DD.sourceTop * JD;
          xD += DD.sourceLeftBytes;
          let dD = DD.destinationOffset;
          const zD = DD.sourceWidthBytes,
            jD = {
              offset: dD,
              stride: DD.destinationStride
            };
          for (let FD = 0; FD < DD.sourceHeight; FD++) {
            if (xD + zD > UD.byteLength) throw new Error("Source buffer OOB read.");
            if (dD + zD > sD.byteLength) throw new Error("Destination buffer OOB write.");
            const FD = UD.subarray(xD, xD + zD);
            sD.set(FD, dD), xD += JD, dD += DD.destinationStride
          }
          pD.push(jD)
        }
        if (void 0 !== JD.format) {
          const DD = this.format.startsWith("RGB") !== JD.format.startsWith("RGB"),
            kD = this.format.includes("X") && JD.format.includes("A");
          if (DD || kD)
            for (let JD = 0; JD < FD.allocationSize; JD += 4) {
              if (DD) {
                const DD = sD[JD],
                  FD = sD[JD + 2];
                sD[JD] = FD, sD[JD + 2] = DD
              }
              kD && (sD[JD + 3] = 255)
            }
        }
        return pD
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, kD.N)(null !== this._data), this._data instanceof zD) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const DD = this._data.getDataPlanes();
          if ((0, kD.Ub)(DD)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const JD = DD.reduce(((DD, JD) => DD + JD.data.byteLength), 0),
            FD = new Uint8Array(JD);
          let sD = 0;
          const UD = [];
          for (const kD of DD) FD.set(kD.data, sD), UD.push(sD), sD += kD.data.byteLength;
          return new VideoFrame(FD, {
            format: this.format,
            layout: DD.map(((DD, JD) => ({
              offset: UD[JD],
              stride: DD.stride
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
        return LD(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, kD.N)(this._layout), new VideoFrame(this._data, {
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
      draw(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
        let pD = 0,
          zD = 0,
          jD = this.displayWidth,
          tD = this.displayHeight,
          eD = 0,
          yD = 0,
          hD = this.displayWidth,
          rD = this.displayHeight;
        if (void 0 !== UD ? (pD = JD, zD = FD, jD = kD, tD = sD, eD = UD, yD = xD, void 0 !== dD ? (hD = dD, rD = uD) : (hD = jD, rD = tD)) : (eD = JD, yD = FD, void 0 !== kD && (hD = kD, rD = sD)), !("undefined" !== typeof CanvasRenderingContext2D && DD instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && DD instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(pD)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(zD)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(jD) || jD < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(tD) || tD < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(eD)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(yD)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(hD) || hD < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(rD) || rD < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: pD,
          sy: zD,
          sWidth: jD,
          sHeight: tD
        } = this._unmapSourceRegion(pD, zD, jD, tD, this.rotation, this.flip));
        const GD = this.toCanvasImageSource();
        DD.save();
        const BD = eD + hD / 2,
          LD = yD + rD / 2;
        DD.translate(BD, LD), this.flip && DD.scale(-1, 1), DD.rotate(this.rotation * Math.PI / 180);
        const SD = this.rotation % 180 === 0 ? 1 : hD / rD;
        DD.scale(1 / SD, SD), DD.drawImage(GD, pD, zD, jD, tD, -hD / 2, -rD / 2, hD, rD), DD.restore()
      }
      drawWithFit(DD, JD) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && DD instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && DD instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!JD || "object" !== typeof JD) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(JD.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== JD.rotation && ![0, 90, 180, 270].includes(JD.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== JD.flip && "boolean" !== typeof JD.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== JD.crop && fD(JD.crop, "options.");
        const FD = DD.canvas.width,
          kD = DD.canvas.height,
          sD = JD.rotation ?? this.rotation,
          UD = JD.flip ?? this.flip,
          [xD, dD] = sD % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let uD, pD, zD, jD, tD = JD.crop;
        tD && (tD = SD(tD, xD, dD));
        const {
          sx: eD,
          sy: yD,
          sWidth: hD,
          sHeight: rD
        } = this._unmapSourceRegion(JD.crop?.left ?? 0, JD.crop?.top ?? 0, JD.crop?.width ?? xD, JD.crop?.height ?? dD, sD, UD);
        if ("fill" === JD.fit) uD = 0, pD = 0, zD = FD, jD = kD;
        else {
          const [DD, sD] = JD.crop ? [JD.crop.width, JD.crop.height] : [xD, dD], UD = "contain" === JD.fit ? Math.min(FD / DD, kD / sD) : Math.max(FD / DD, kD / sD);
          zD = DD * UD, jD = sD * UD, uD = (FD - zD) / 2, pD = (kD - jD) / 2
        }
        DD.save();
        const GD = sD % 180 === 0 ? 1 : zD / jD;
        DD.translate(FD / 2, kD / 2), UD && DD.scale(-1, 1), DD.rotate(sD * Math.PI / 180), DD.scale(1 / GD, GD), DD.translate(-FD / 2, -kD / 2), DD.drawImage(this.toCanvasImageSource(), eD, yD, hD, rD, uD, pD, zD, jD), DD.restore()
      }
      _unmapSourceRegion(DD, JD, FD, kD, sD, UD) {
        if (UD) {
          DD = (sD % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - DD - FD
        }
        return 90 === sD ? [DD, JD, FD, kD] = [JD, this.squarePixelHeight - DD - FD, kD, FD] : 180 === sD ? [DD, JD] = [this.squarePixelWidth - DD - FD, this.squarePixelHeight - JD - kD] : 270 === sD && ([DD, JD, FD, kD] = [this.squarePixelWidth - JD - kD, DD, kD, FD]), {
          sx: DD,
          sy: JD,
          sWidth: FD,
          sHeight: kD
        }
      }
      _drawWithFitAndMipmapping(DD, JD, FD) {
        const kD = DD.width,
          sD = DD.height,
          [UD, xD] = FD.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          dD = FD.crop ? FD.crop.width : UD,
          uD = FD.crop ? FD.crop.height : xD;
        let pD = 0;
        2 * kD < dD && 2 * sD < uD && (pD = Math.floor(Math.log2(Math.min(dD / kD, uD / sD))));
        const zD = kD * 2 ** pD,
          jD = sD * 2 ** pD,
          {
            canvas: tD,
            context: eD,
            isNew: yD
          } = pD > 0 ? GD(zD, jD) : {
            canvas: DD,
            context: JD,
            isNew: FD.targetIsFresh
          };
        eD.imageSmoothingQuality = "high", FD.fillBlack ? (eD.fillStyle = "black", eD.fillRect(0, 0, zD, jD)) : yD || eD.clearRect(0, 0, zD, jD), this.drawWithFit(eD, {
          fit: FD.fit,
          rotation: FD.rotation,
          flip: FD.flip,
          crop: FD.crop
        }), eD.globalCompositeOperation = "copy";
        for (let hD = pD; hD > 1; hD--) {
          const DD = kD * 2 ** hD,
            JD = sD * 2 ** hD;
          eD.drawImage(tD, 0, 0, DD, JD, 0, 0, DD / 2, JD / 2)
        }
        eD.globalCompositeOperation = "source-over", pD > 0 && (JD.imageSmoothingQuality = "high", JD.globalCompositeOperation = "copy", JD.drawImage(tD, 0, 0, 2 * kD, 2 * sD, 0, 0, kD, sD), JD.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, kD.N)(null !== this._data), this._data instanceof zD || this._data instanceof Uint8Array) {
          const DD = this.toVideoFrame();
          return queueMicrotask((() => DD.close())), DD
        }
        return this._data
      }
      async transform(DD) {
        if (!DD || "object" !== typeof DD) throw new TypeError("options must be an object.");
        if (void 0 !== DD.width && (!Number.isInteger(DD.width) || DD.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== DD.height && (!Number.isInteger(DD.height) || DD.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== DD.roundDimensionsTo && (!Number.isInteger(DD.roundDimensionsTo) || DD.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== DD.fit && !["fill", "contain", "cover"].includes(DD.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== DD.width && void 0 !== DD.height && void 0 === DD.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== DD.rotate && ![0, 90, 180, 270].includes(DD.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== DD.flip && "boolean" !== typeof DD.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== DD.crop && fD(DD.crop, "options."), void 0 !== DD.alpha && !["keep", "discard"].includes(DD.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: JD,
          flip: FD
        } = (0, kD.ib)(this.rotation, this.flip, DD.rotate ?? 0, DD.flip ?? !1), [sD, UD] = JD % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let xD = DD.crop;
        xD && (xD = SD(xD, sD, UD));
        const dD = xD ? xD.width : sD,
          uD = xD ? xD.height : UD,
          pD = dD / uD;
        let zD, jD;
        void 0 !== DD.width && void 0 === DD.height ? (zD = DD.width, jD = zD / pD) : void 0 === DD.width && void 0 !== DD.height ? (jD = DD.height, zD = jD * pD) : void 0 !== DD.width && void 0 !== DD.height ? (zD = DD.width, jD = DD.height) : (zD = dD, jD = uD), zD = (0, kD.Ic)(zD, DD.roundDimensionsTo ?? 1), jD = (0, kD.Ic)(jD, DD.roundDimensionsTo ?? 1);
        const tD = {
          width: zD,
          height: jD,
          fit: DD.fit ?? "fill",
          rotation: JD,
          flip: FD,
          crop: xD ?? {
            left: 0,
            top: 0,
            width: sD,
            height: UD
          },
          alpha: DD.alpha ?? "keep"
        };
        for (const eD of yD) {
          let DD = eD(this, tD);
          if ((0, kD.Ub)(DD) && (DD = await DD), null !== DD) return DD
        }
        const {
          canvas: hD,
          context: rD,
          isNew: BD
        } = GD(tD.width, tD.height);
        return this._drawWithFitAndMipmapping(hD, rD, {
          fit: tD.fit,
          rotation: tD.rotation,
          flip: tD.flip,
          crop: tD.crop,
          targetIsFresh: BD,
          fillBlack: "discard" === tD.alpha
        }), new eD(hD, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(DD) {
        if (![0, 90, 180, 270].includes(DD)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = DD
      }
      setFlip(DD) {
        if ("boolean" !== typeof DD) throw new TypeError("newFlip must be a boolean.");
        this.flip = DD
      }
      setTimestamp(DD) {
        if (!Number.isFinite(DD)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = DD
      }
      setDuration(DD) {
        if (!Number.isFinite(DD) || DD < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = DD
      }
      setEncodeOptions(DD) {
        if (!DD || "object" !== typeof DD) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = DD
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const yD = [],
      hD = [];
    let rD = 0;
    const GD = (DD, JD) => {
      for (const kD of hD)
        if (kD.canvas.width === DD && kD.canvas.height === JD) return kD.age = rD++, {
          canvas: kD.canvas,
          context: kD.context,
          isNew: !1
        };
      let FD;
      if ("undefined" !== typeof OffscreenCanvas) FD = new OffscreenCanvas(DD, JD);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        FD = document.createElement("canvas"), FD.width = DD, FD.height = JD
      }
      const sD = FD.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!sD) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return hD.length >= 3 && hD.splice((0, kD.F)(hD, (DD => DD.age)), 1), hD.push({
        canvas: FD,
        context: sD,
        age: rD++
      }), {
        canvas: FD,
        context: sD,
        isNew: !0
      }
    };
    class BD {
      constructor(DD) {
        if (void 0 !== DD) {
          if (!DD || "object" !== typeof DD) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const JD = Object.keys(kD.d);
          if (null != DD.primaries && !JD.includes(DD.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${JD.join(", ")}.`);
          const FD = Object.keys(kD.v);
          if (null != DD.transfer && !FD.includes(DD.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${FD.join(", ")}.`);
          const sD = Object.keys(kD.n);
          if (null != DD.matrix && !sD.includes(DD.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${sD.join(", ")}.`);
          if (null != DD.fullRange && "boolean" !== typeof DD.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = DD?.primaries ?? null, this.transfer = DD?.transfer ?? null, this.matrix = DD?.matrix ?? null, this.fullRange = DD?.fullRange ?? null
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
    const LD = DD => "undefined" !== typeof VideoFrame && DD instanceof VideoFrame,
      SD = (DD, JD, FD) => {
        const sD = Math.min(DD.left, JD),
          UD = Math.min(DD.top, FD),
          xD = Math.min(DD.width, JD - sD),
          dD = Math.min(DD.height, FD - UD);
        return (0, kD.N)(xD >= 0), (0, kD.N)(dD >= 0), {
          left: sD,
          top: UD,
          width: xD,
          height: dD
        }
      },
      fD = (DD, JD) => {
        if (!DD || "object" !== typeof DD) throw new TypeError(JD + "crop, when provided, must be an object.");
        if (!Number.isInteger(DD.left) || DD.left < 0) throw new TypeError(JD + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(DD.top) || DD.top < 0) throw new TypeError(JD + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(DD.width) || DD.width < 0) throw new TypeError(JD + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(DD.height) || DD.height < 0) throw new TypeError(JD + "crop.height must be a non-negative integer.")
      },
      nD = DD => {
        if (!DD || "object" !== typeof DD) throw new TypeError("options must be an object.");
        if (void 0 !== DD.colorSpace && !["display-p3", "srgb"].includes(DD.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== DD.format && "string" !== typeof DD.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== DD.layout) {
          if (!Array.isArray(DD.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const JD of DD.layout) {
            if (!JD || "object" !== typeof JD) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(JD.offset) || JD.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(JD.stride) || JD.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== DD.rect) {
          if (!DD.rect || "object" !== typeof DD.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== DD.rect.x && (!Number.isInteger(DD.rect.x) || DD.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== DD.rect.y && (!Number.isInteger(DD.rect.y) || DD.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== DD.rect.width && (!Number.isInteger(DD.rect.width) || DD.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== DD.rect.height && (!Number.isInteger(DD.rect.height) || DD.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      qD = (DD, JD, FD) => {
        const kD = ID(DD),
          sD = [];
        let UD = 0;
        for (const xD of kD) {
          const DD = Math.ceil(JD / xD.widthDivisor),
            kD = Math.ceil(FD / xD.heightDivisor),
            dD = DD * xD.sampleBytes,
            uD = dD * kD;
          sD.push({
            offset: UD,
            stride: dD
          }), UD += uD
        }
        return sD
      },
      ID = DD => {
        const JD = (DD, JD, FD, kD, sD) => {
          const UD = [{
            sampleBytes: DD,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: JD,
            widthDivisor: FD,
            heightDivisor: kD
          }, {
            sampleBytes: JD,
            widthDivisor: FD,
            heightDivisor: kD
          }];
          return sD && UD.push({
            sampleBytes: DD,
            widthDivisor: 1,
            heightDivisor: 1
          }), UD
        };
        switch (DD) {
          case "I420":
            return JD(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return JD(2, 2, 2, 2, !1);
          case "I420A":
            return JD(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return JD(2, 2, 2, 2, !0);
          case "I422":
            return JD(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return JD(2, 2, 2, 1, !1);
          case "I422A":
            return JD(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return JD(2, 2, 2, 1, !0);
          case "I444":
            return JD(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return JD(2, 2, 1, 1, !1);
          case "I444A":
            return JD(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return JD(2, 2, 1, 1, !0);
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
            (0, kD.J)(DD), (0, kD.N)(!1)
        }
      },
      cD = (DD, JD) => {
        const FD = {
            left: 0,
            top: 0,
            width: DD.codedWidth,
            height: DD.codedHeight
          },
          kD = JD.rect,
          sD = CD(FD, kD, DD.codedWidth, DD.codedHeight, DD.format),
          UD = JD.layout;
        let xD;
        if (JD.format && JD.format !== DD.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(JD.format)) throw new Error("NotSupportedError: Invalid destination format.");
          xD = JD.format
        } else xD = DD.format;
        return VD(sD, xD, UD)
      },
      CD = (DD, JD, FD, kD, sD) => {
        const UD = {
          ...DD
        };
        if (void 0 !== JD) {
          if (0 === JD.width || 0 === JD.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((JD.x || 0) + (JD.width || 0) > FD) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((JD.y || 0) + (JD.height || 0) > kD) throw new TypeError("visibleRect exceeds codedHeight.");
          UD.x = JD.x || 0, UD.y = JD.y || 0, UD.width = JD.width || 0, UD.height = JD.height || 0
        }
        if (!ZD(sD, UD)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return UD
      },
      ZD = (DD, JD) => {
        if (null === DD) return !0;
        const FD = ID(DD);
        for (let kD = 0; kD < FD.length; kD++) {
          const DD = FD[kD],
            sD = DD.widthDivisor,
            UD = DD.heightDivisor;
          if ((JD.x || 0) % sD !== 0) return !1;
          if ((JD.y || 0) % UD !== 0) return !1
        }
        return !0
      },
      VD = (DD, JD, FD) => {
        const kD = ID(JD),
          sD = kD.length;
        if (void 0 !== FD && FD.length !== sD) throw new TypeError(`Layout must have ${sD} planes.`);
        let UD = 0;
        const xD = [],
          dD = [];
        for (let uD = 0; uD < sD; uD++) {
          const JD = kD[uD],
            sD = JD.sampleBytes,
            pD = JD.widthDivisor,
            zD = JD.heightDivisor,
            jD = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (jD.sourceTop = Math.ceil(Math.trunc(DD.y || 0) / zD), jD.sourceHeight = Math.ceil(Math.trunc(DD.height || 0) / zD), jD.sourceLeftBytes = Math.floor(Math.trunc(DD.x || 0) / pD) * sD, jD.sourceWidthBytes = Math.floor(Math.trunc(DD.width || 0) / pD) * sD, void 0 !== FD) {
            const DD = FD[uD];
            if (DD.stride < jD.sourceWidthBytes) throw new TypeError(`Stride for plane ${uD} is too small.`);
            jD.destinationOffset = DD.offset, jD.destinationStride = DD.stride
          } else jD.destinationOffset = UD, jD.destinationStride = jD.sourceWidthBytes;
          const tD = jD.destinationStride * jD.sourceHeight + jD.destinationOffset;
          if (tD > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          dD.push(tD), UD = Math.max(UD, tD);
          for (let DD = 0; DD < uD; DD++) {
            const JD = xD[DD];
            if (!(dD[uD] <= JD.destinationOffset || dD[DD] <= jD.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          xD.push(jD)
        }
        return {
          allocationSize: UD,
          computedLayouts: xD
        }
      },
      bD = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class TD {
      constructor() {
        this._referenceCount = 0
      }
    }
    class iD {
      get microsecondTimestamp() {
        return Math.trunc(kD.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(kD.u * this.duration)
      }
      constructor(DD) {
        if (this._closed = !1, MD(DD)) {
          if (null === DD.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = DD, this.format = DD.format, this.sampleRate = DD.sampleRate, this.numberOfFrames = DD.numberOfFrames, this.numberOfChannels = DD.numberOfChannels, this.timestamp = DD.timestamp / 1e6, this.duration = DD.numberOfFrames / DD.sampleRate
        } else if (DD instanceof TD) {
          if (this._data = DD, DD._referenceCount++, this.format = DD.getFormat(), !bD.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = DD.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = DD.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = DD.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = DD.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!DD || "object" !== typeof DD) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!bD.has(DD.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(DD.sampleRate) || DD.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(DD.numberOfChannels) || 0 === DD.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(DD?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const JD = DD.data.byteLength / (mD(DD.format) * DD.numberOfChannels);
          if (!Number.isInteger(JD)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let FD;
          if (this.format = DD.format, this.sampleRate = DD.sampleRate, this.numberOfFrames = JD, this.numberOfChannels = DD.numberOfChannels, this.timestamp = DD.timestamp, this.duration = JD / DD.sampleRate, DD.data instanceof ArrayBuffer) FD = new Uint8Array(DD.data);
          else {
            if (!ArrayBuffer.isView(DD.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            FD = new Uint8Array(DD.data.buffer, DD.data.byteOffset, DD.data.byteLength)
          }
          const kD = this.numberOfFrames * this.numberOfChannels * mD(this.format);
          if (FD.byteLength < kD) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = FD
        }
        pD?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(DD) {
        if (!DD || "object" !== typeof DD) throw new TypeError("options must be an object.");
        if (!Number.isInteger(DD.planeIndex) || DD.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== DD.format && !bD.has(DD.format)) throw new TypeError("Invalid format.");
        if (void 0 !== DD.frameOffset && (!Number.isInteger(DD.frameOffset) || DD.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== DD.frameCount && (!Number.isInteger(DD.frameCount) || DD.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const JD = DD.format ?? this.format,
          FD = DD.frameOffset ?? 0;
        if (FD >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const kD = void 0 !== DD.frameCount ? DD.frameCount : this.numberOfFrames - FD;
        if (kD > this.numberOfFrames - FD) throw new RangeError("frameCount out of range");
        const sD = mD(JD),
          UD = KD(JD);
        if (UD && DD.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!UD && 0 !== DD.planeIndex) throw new RangeError("planeIndex out of range");
        return (UD ? kD : kD * this.numberOfChannels) * sD
      }
      copyTo(DD, JD) {
        if (!(0, kD.vb)(DD)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!JD || "object" !== typeof JD) throw new TypeError("options must be an object.");
        if (!Number.isInteger(JD.planeIndex) || JD.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== JD.format && !bD.has(JD.format)) throw new TypeError("Invalid format.");
        if (void 0 !== JD.frameOffset && (!Number.isInteger(JD.frameOffset) || JD.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== JD.frameCount && (!Number.isInteger(JD.frameCount) || JD.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: FD,
          frameCount: sD,
          frameOffset: UD
        } = JD;
        let {
          planeIndex: xD
        } = JD, dD = this.format;
        const uD = FD ?? this.format;
        if (!uD) throw new Error("Destination format not determined");
        const pD = this.numberOfFrames,
          zD = this.numberOfChannels,
          jD = UD ?? 0;
        if (jD >= pD) throw new RangeError("frameOffset out of range");
        const tD = void 0 !== sD ? sD : pD - jD;
        if (tD > pD - jD) throw new RangeError("frameCount out of range");
        const eD = mD(uD),
          yD = KD(uD);
        if (yD && xD >= zD) throw new RangeError("planeIndex out of range");
        if (!yD && 0 !== xD) throw new RangeError("planeIndex out of range");
        const hD = (yD ? tD : tD * zD) * eD;
        if (DD.byteLength < hD) throw new RangeError("Destination buffer is too small");
        const rD = (0, kD.id)(DD),
          GD = YD(uD);
        if (MD(this._data)) {
          if ((0, kD.$b)() && zD > 2 && uD !== dD) return void aD(this._data, rD, dD, uD, zD, xD, jD, tD);
          try {
            return void this._data.copyTo(DD, {
              planeIndex: xD,
              frameOffset: jD,
              frameCount: tD,
              format: uD
            })
          } catch (qD) {
            if ("f32-planar" === uD) throw qD;
            dD = "f32-planar"
          }
        }
        const BD = ED(dD),
          LD = mD(dD),
          SD = KD(dD);
        let fD;
        if (this._data instanceof TD) {
          const DD = DD => {
            const JD = this._data.getDataPlane(DD);
            if (!(JD instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const FD = pD * LD * (SD ? 1 : zD);
            if (JD.byteLength !== FD) throw new TypeError(`Data plane ${DD} has invalid size. Expected exactly ${FD} bytes, got ${JD.byteLength} bytes.`);
            return JD
          };
          if (SD)
            if (yD) fD = DD(xD), xD = 0;
            else {
              fD = new Uint8Array(pD * LD * zD);
              for (let JD = 0; JD < zD; JD++) {
                const FD = DD(JD);
                fD.set(FD, JD * pD * LD)
              }
            }
          else fD = DD(0)
        } else if (this._data instanceof Uint8Array) fD = this._data;
        else if ((0, kD.N)("f32-planar" === dD), yD) fD = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: xD
        })), this._data.copyTo(fD, {
          format: "f32-planar",
          planeIndex: xD
        }), xD = 0;
        else {
          fD = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * zD);
          for (let DD = 0; DD < zD; DD++) this._data.copyTo(fD.subarray(DD * pD * LD, (DD + 1) * pD * LD), {
            format: "f32-planar",
            planeIndex: DD
          })
        }
        const nD = (0, kD.id)(fD);
        for (let kD = 0; kD < tD; kD++)
          if (yD) {
            let DD;
            DD = SD ? (xD * pD + (kD + jD)) * LD : ((kD + jD) * zD + xD) * LD;
            GD(rD, kD * eD, BD(nD, DD))
          } else
            for (let DD = 0; DD < zD; DD++) {
              let JD;
              JD = SD ? (DD * pD + (kD + jD)) * LD : ((kD + jD) * zD + DD) * LD;
              GD(rD, (kD * zD + DD) * eD, BD(nD, JD))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof TD) {
          const DD = new iD(this._data);
          return DD.setTimestamp(this.timestamp), DD
        }
        if (MD(this._data)) {
          const DD = new iD(this._data.clone());
          return DD.setTimestamp(this.timestamp), DD
        }
        return new iD({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(DD) || DD < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(JD) || JD < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (DD > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (JD > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (JD < DD) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const FD = JD - DD,
          kD = mD(this.format);
        let sD;
        if (KD(this.format)) {
          const JD = FD * kD;
          if (sD = new Uint8Array(JD * this.numberOfChannels), FD > 0)
            for (let kD = 0; kD < this.numberOfChannels; kD++) this.copyTo(sD.subarray(kD * JD, (kD + 1) * JD), {
              planeIndex: kD,
              format: this.format,
              frameOffset: DD,
              frameCount: FD
            })
        } else sD = new Uint8Array(FD * this.numberOfChannels * kD), FD > 0 && this.copyTo(sD, {
          planeIndex: 0,
          format: this.format,
          frameOffset: DD,
          frameCount: FD
        });
        return new iD({
          data: sD,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + DD / this.sampleRate
        })
      }
      close() {
        this._closed || (pD?.unregister(this), this._data instanceof TD ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : MD(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof TD ? this._createAudioDataFromData() : MD(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (KD(this.format)) {
          const DD = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            JD = new ArrayBuffer(DD * this.numberOfChannels);
          for (let FD = 0; FD < this.numberOfChannels; FD++) this.copyTo(new Uint8Array(JD, FD * DD, DD), {
            planeIndex: FD,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: JD
          })
        } {
          const DD = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(DD, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: DD
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const DD = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          JD = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let FD = 0; FD < this.numberOfChannels; FD++) this.copyTo(JD, {
          planeIndex: FD,
          format: "f32-planar"
        }), DD.copyToChannel(JD, FD);
        return DD
      }
      setTimestamp(DD) {
        if (!Number.isFinite(DD)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = DD
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(DD, JD) {
        if (!(DD instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const FD = DD.numberOfChannels,
          kD = DD.sampleRate,
          sD = DD.length,
          UD = Math.floor(24e4 / FD);
        let xD = 0,
          dD = sD;
        for (; dD > 0;) {
          const sD = Math.min(UD, dD),
            uD = new Float32Array(FD * sD);
          for (let JD = 0; JD < FD; JD++) DD.copyFromChannel(uD.subarray(JD * sD, (JD + 1) * sD), JD, xD);
          yield new iD({
            format: "f32-planar",
            sampleRate: kD,
            numberOfFrames: sD,
            numberOfChannels: FD,
            timestamp: JD + xD / kD,
            data: uD
          }), xD += sD, dD -= sD
        }
      }
      static fromAudioBuffer(DD, JD) {
        if (!(DD instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const FD = DD.numberOfChannels,
          kD = DD.sampleRate,
          sD = DD.length,
          UD = Math.floor(24e4 / FD);
        let xD = 0,
          dD = sD;
        const uD = [];
        for (; dD > 0;) {
          const sD = Math.min(UD, dD),
            pD = new Float32Array(FD * sD);
          for (let JD = 0; JD < FD; JD++) DD.copyFromChannel(pD.subarray(JD * sD, (JD + 1) * sD), JD, xD);
          const zD = new iD({
            format: "f32-planar",
            sampleRate: kD,
            numberOfFrames: sD,
            numberOfChannels: FD,
            timestamp: JD + xD / kD,
            data: pD
          });
          uD.push(zD), xD += sD, dD -= sD
        }
        return uD
      }
    }
    const mD = DD => {
        switch (DD) {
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
      KD = DD => {
        switch (DD) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      ED = DD => {
        switch (DD) {
          case "u8":
          case "u8-planar":
            return (DD, JD) => (DD.getUint8(JD) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (DD, JD) => DD.getInt16(JD, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (DD, JD) => DD.getInt32(JD, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (DD, JD) => DD.getFloat32(JD, !0)
        }
      },
      YD = DD => {
        switch (DD) {
          case "u8":
          case "u8-planar":
            return (DD, JD, FD) => DD.setUint8(JD, (0, kD._)(Math.round(128 * FD) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (DD, JD, FD) => DD.setInt16(JD, (0, kD._)(Math.round(32768 * FD), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (DD, JD, FD) => DD.setInt32(JD, (0, kD._)(Math.round(2147483648 * FD), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (DD, JD, FD) => DD.setFloat32(JD, FD, !0)
        }
      },
      MD = DD => "undefined" !== typeof AudioData && DD instanceof AudioData,
      ND = DD => {
        switch (DD) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return DD
        }
      },
      aD = (DD, JD, FD, sD, UD, xD, dD, uD) => {
        const pD = ED(FD),
          zD = YD(sD),
          jD = mD(FD),
          tD = mD(sD),
          eD = KD(FD);
        if (KD(sD))
          if (eD) {
            const sD = new ArrayBuffer(uD * jD),
              UD = (0, kD.id)(sD);
            DD.copyTo(sD, {
              planeIndex: xD,
              frameOffset: dD,
              frameCount: uD,
              format: FD
            });
            for (let DD = 0; DD < uD; DD++) {
              zD(JD, DD * tD, pD(UD, DD * jD))
            }
          } else {
            const sD = new ArrayBuffer(uD * UD * jD),
              eD = (0, kD.id)(sD);
            DD.copyTo(sD, {
              planeIndex: 0,
              frameOffset: dD,
              frameCount: uD,
              format: FD
            });
            for (let DD = 0; DD < uD; DD++) {
              zD(JD, DD * tD, pD(eD, (DD * UD + xD) * jD))
            }
          }
        else if (eD) {
          const sD = new ArrayBuffer(uD * jD),
            xD = (0, kD.id)(sD);
          for (let kD = 0; kD < UD; kD++) {
            DD.copyTo(sD, {
              planeIndex: kD,
              frameOffset: dD,
              frameCount: uD,
              format: FD
            });
            for (let DD = 0; DD < uD; DD++) {
              zD(JD, (DD * UD + kD) * tD, pD(xD, DD * jD))
            }
          }
        } else {
          const sD = new ArrayBuffer(uD * UD * jD),
            xD = (0, kD.id)(sD);
          DD.copyTo(sD, {
            planeIndex: 0,
            frameOffset: dD,
            frameCount: uD,
            format: FD
          });
          for (let DD = 0; DD < uD; DD++)
            for (let FD = 0; FD < UD; FD++) {
              const kD = DD * UD + FD;
              zD(JD, kD * tD, pD(xD, kD * jD))
            }
        }
      },
      RD = (DD, JD) => {
        const FD = DD.allocationSize({
            format: JD,
            planeIndex: 0
          }),
          kD = new ArrayBuffer(FD);
        return DD.copyTo(kD, {
          format: JD,
          planeIndex: 0
        }), new iD({
          data: kD,
          format: JD,
          numberOfChannels: DD.numberOfChannels,
          sampleRate: DD.sampleRate,
          timestamp: DD.timestamp,
          duration: DD.duration
        })
      }
  },
  42688: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      h: () => pD,
      i: () => UD,
      m: () => uD
    });
    const kD = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      sD = /^WEBVTT(.|\n)*?\n{2}/,
      UD = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class xD {
      constructor(DD) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = DD
      }
      parse(DD) {
        let JD;
        if (DD = DD.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), kD.lastIndex = 0, !this.preambleText) {
          if (!sD.test(DD)) throw new Error("WebVTT preamble incorrect.");
          JD = kD.exec(DD);
          const FD = DD.slice(0, JD?.index ?? DD.length).trimEnd();
          if (!FD) throw new Error("No WebVTT preamble provided.");
          this.preambleText = FD, JD && (DD = DD.slice(JD.index), kD.lastIndex = 0)
        }
        for (; JD = kD.exec(DD);) {
          const FD = DD.slice(0, JD.index),
            sD = JD[1],
            UD = JD.index + JD[0].length,
            xD = DD.indexOf("\n", UD) + 1,
            dD = DD.slice(UD, xD).trim();
          let pD = DD.indexOf("\n\n", UD); - 1 === pD && (pD = DD.length);
          const zD = uD(JD[2]),
            jD = uD(JD[3]) - zD,
            tD = DD.slice(xD, pD).trim();
          DD = DD.slice(pD).trimStart(), kD.lastIndex = 0;
          const eD = {
              timestamp: zD / 1e3,
              duration: jD / 1e3,
              text: tD,
              identifier: sD,
              settings: dD,
              notes: FD
            },
            yD = {};
          this.preambleEmitted || (yD.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(eD, yD)
        }
      }
    }
    const dD = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      uD = DD => {
        const JD = dD.exec(DD);
        if (!JD) throw new Error("Expected match.");
        return 36e5 * Number(JD[1] || "0") + 6e4 * Number(JD[2]) + 1e3 * Number(JD[3]) + Number(JD[4])
      },
      pD = DD => {
        const JD = Math.floor(DD / 36e5),
          FD = Math.floor(DD % 36e5 / 6e4),
          kD = Math.floor(DD % 6e4 / 1e3),
          sD = DD % 1e3;
        return JD.toString().padStart(2, "0") + ":" + FD.toString().padStart(2, "0") + ":" + kD.toString().padStart(2, "0") + "." + sD.toString().padStart(3, "0")
      }
  },
  42699: (DD, JD, FD) => {
    var kD;
    FD.d(JD, {
      c: () => pD,
      e: () => zD,
      f: () => tD,
      g: () => xD
    });
    var sD = FD(42705),
      UD = FD(42635);
    "undefined" !== typeof(kD || (kD = FD.t(sD, 2))) && (kD || (kD = FD.t(sD, 2)));
    class xD extends UD.i {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(DD) {
        !1 !== this._monotonicity && (this._monotonicity = DD)
      }
      _dispatchWrite(DD, JD) {
        this.onwrite?.(DD, JD), this._emit("write", {
          start: DD,
          end: JD
        })
      }
      slice(DD) {
        if (!Number.isInteger(DD) || DD < 0) throw new TypeError("offset must be a non-negative integer.");
        return new jD(this, DD)
      }
    }
    const dD = 65536,
      uD = 2 ** 32;
    class pD extends xD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !DD || "object" !== typeof DD) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== DD.onFinalize && "function" !== typeof DD.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = DD, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(dD, {
            maxByteLength: uD
          })
        } catch {
          this._buffer = new ArrayBuffer(dD), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(dD);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(DD) {
        let JD = this._buffer.byteLength;
        for (; JD < DD;) JD *= 2;
        if (JD !== this._buffer.byteLength) {
          if (JD > uD) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(JD);
          else {
            const DD = new ArrayBuffer(JD),
              FD = new Uint8Array(DD);
            FD.set(this._bytes, 0), this._buffer = DD, this._bytes = FD
          }
        }
      }
      _start() {}
      _write(DD, JD) {
        this._ensureSize(JD + DD.byteLength), this._bytes.set(DD, JD), this._maxPos = Math.max(this._maxPos, JD + DD.byteLength), this._dispatchWrite(JD, JD + DD.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(DD, JD) {
        return this._bytes.slice(DD, JD)
      }
    }
    class zD extends xD {
      _start() {}
      _write(DD, JD) {
        this._dispatchWrite(JD, JD + DD.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class jD extends xD {
      constructor(DD, JD) {
        super(), this._baseTarget = DD, this._offset = JD
      }
      _start() {}
      _write(DD, JD) {
        this._baseTarget._write(DD, this._offset + JD), this._dispatchWrite(JD, JD + DD.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(DD) {
        super._setMonotonicity(DD), this._baseTarget._setMonotonicity(DD)
      }
    }
    class tD {
      constructor(DD, JD) {
        if (this.rootPath = DD, this.getTarget = JD, "string" !== typeof DD) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof JD) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42679: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD
    });
    const kD = "Mediabunny v1.61.3"
  },
  42691: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD
    });
    var kD = FD(42635);
    class sD {
      constructor(DD, JD) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, DD._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = DD, DD._setMonotonicity(JD), DD._writerAcquired = !0
      }
      start() {
        (0, kD.N)(!this.started), this.target._start(), this.started = !0
      }
      write(DD) {
        (0, kD.N)(this.started && !this.finalized), this.maybeTrackWrites(DD), this.target._write(DD, this.pos), this.pos += DD.byteLength
      }
      seek(DD) {
        this.pos = DD
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, kD.N)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, kD.N)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(DD) {
        if (!this.trackedWrites) return;
        let JD = this.getPos();
        if (JD < this.trackedStart) {
          if (JD + DD.byteLength <= this.trackedStart) return;
          DD = DD.subarray(this.trackedStart - JD), JD = 0
        }
        const FD = JD + DD.byteLength - this.trackedStart;
        let kD = this.trackedWrites.byteLength;
        for (; kD < FD;) kD *= 2;
        if (kD !== this.trackedWrites.byteLength) {
          const DD = new Uint8Array(kD);
          DD.set(this.trackedWrites, 0), this.trackedWrites = DD
        }
        this.trackedWrites.set(DD, JD - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, JD + DD.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const DD = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, DD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);