/*! For license information please see gn1nl.261.d7ac76e7.chunk.js.LICENSE.txt */
export const id = 261;
export const ids = [261];
export const modules = {
  43237: (UU, uU, FU) => {
    function tU() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function aU(UU) {
      return UU instanceof Uint8Array && (!tU() || !Buffer.isBuffer(UU))
    }

    function gU(UU) {
      return UU instanceof ArrayBuffer
    }

    function pU(UU) {
      return !!tU() && Buffer.isBuffer(UU)
    }
    var nU = FU(43239).c,
      NU = FU(43247).b,
      dU = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    uU.e = function(UU) {
      if (!aU(UU) && !gU(UU) && !pU(UU)) throw new TypeError(dU);
      var uU = !1,
        FU = !1;
      aU(UU) ? uU = !0 : gU(UU) && (FU = !0, UU = new Uint8Array(UU));
      var tU, nU, AU, oU = new NU(UU),
        WU = oU.maxCompressedLength();
      if (uU ? (tU = new Uint8Array(WU), AU = oU.compressToBuffer(tU)) : FU ? (tU = new ArrayBuffer(WU), nU = new Uint8Array(tU), AU = oU.compressToBuffer(nU)) : (tU = Buffer.alloc(WU), AU = oU.compressToBuffer(tU)), !tU.slice) {
        var KU = new Uint8Array(Array.prototype.slice.call(tU, 0, AU));
        if (uU) return KU;
        if (FU) return KU.buffer;
        throw new Error("Not implemented")
      }
      return tU.slice(0, AU)
    }
  },
  43247: (UU, uU) => {
    var FU = new Array(15);

    function tU(UU, uU) {
      return 506832829 * UU >>> uU
    }

    function aU(UU, uU) {
      return UU[uU] + (UU[uU + 1] << 8) + (UU[uU + 2] << 16) + (UU[uU + 3] << 24)
    }

    function gU(UU, uU, FU) {
      return UU[uU] === UU[FU] && UU[uU + 1] === UU[FU + 1] && UU[uU + 2] === UU[FU + 2] && UU[uU + 3] === UU[FU + 3]
    }

    function pU(UU, uU, FU, tU, aU) {
      return FU <= 60 ? (tU[aU] = FU - 1 << 2, aU += 1) : FU < 256 ? (tU[aU] = 240, tU[aU + 1] = FU - 1, aU += 2) : (tU[aU] = 244, tU[aU + 1] = FU - 1 & 255, tU[aU + 2] = FU - 1 >>> 8, aU += 3),
        function(UU, uU, FU, tU, aU) {
          var gU;
          for (gU = 0; gU < aU; gU++) FU[tU + gU] = UU[uU + gU]
        }(UU, uU, tU, aU, FU), aU + FU
    }

    function nU(UU, uU, FU, tU) {
      return tU < 12 && FU < 2048 ? (UU[uU] = 1 + (tU - 4 << 2) + (FU >>> 8 << 5), UU[uU + 1] = 255 & FU, uU + 2) : (UU[uU] = 2 + (tU - 1 << 2), UU[uU + 1] = 255 & FU, UU[uU + 2] = FU >>> 8, uU + 3)
    }

    function NU(UU, uU, FU, tU) {
      for (; tU >= 68;) uU = nU(UU, uU, FU, 64), tU -= 64;
      return tU > 64 && (uU = nU(UU, uU, FU, 60), tU -= 60), nU(UU, uU, FU, tU)
    }

    function dU(UU, uU, nU, dU, AU) {
      for (var oU = 1; 1 << oU <= nU && oU <= 14;) oU += 1;
      var WU = 32 - (oU -= 1);
      "undefined" === typeof FU[oU] && (FU[oU] = new Uint16Array(1 << oU));
      var KU, xU = FU[oU];
      for (KU = 0; KU < xU.length; KU++) xU[KU] = 0;
      var LU, eU, bU, qU, CU, vU, iU, sU, GU, PU, hU = uU + nU,
        EU = uU,
        yU = uU,
        cU = !0;
      if (nU >= 15)
        for (LU = hU - 15, bU = tU(aU(UU, uU += 1), WU); cU;) {
          vU = 32, qU = uU;
          do {
            if (eU = bU, iU = vU >>> 5, vU += 1, qU = (uU = qU) + iU, uU > LU) {
              cU = !1;
              break
            }
            bU = tU(aU(UU, qU), WU), CU = EU + xU[eU], xU[eU] = uU - EU
          } while (!gU(UU, uU, CU));
          if (!cU) break;
          AU = pU(UU, yU, uU - yU, dU, AU);
          do {
            for (sU = uU, GU = 4; uU + GU < hU && UU[uU + GU] === UU[CU + GU];) GU += 1;
            if (uU += GU, AU = NU(dU, AU, sU - CU, GU), yU = uU, uU >= LU) {
              cU = !1;
              break
            }
            xU[tU(aU(UU, uU - 1), WU)] = uU - 1 - EU, CU = EU + xU[PU = tU(aU(UU, uU), WU)], xU[PU] = uU - EU
          } while (gU(UU, uU, CU));
          if (!cU) break;
          bU = tU(aU(UU, uU += 1), WU)
        }
      return yU < hU && (AU = pU(UU, yU, hU - yU, dU, AU)), AU
    }

    function AU(UU) {
      this.array = UU
    }
    AU.prototype.maxCompressedLength = function() {
      var UU = this.array.length;
      return 32 + UU + Math.floor(UU / 6)
    }, AU.prototype.compressToBuffer = function(UU) {
      var uU, FU = this.array,
        tU = FU.length,
        aU = 0,
        gU = 0;
      for (gU = function(UU, uU, FU) {
          do {
            uU[FU] = 127 & UU, (UU >>>= 7) > 0 && (uU[FU] += 128), FU += 1
          } while (UU > 0);
          return FU
        }(tU, UU, gU); aU < tU;) gU = dU(FU, aU, uU = Math.min(tU - aU, 65536), UU, gU), aU += uU;
      return gU
    }, uU.b = AU
  },
  43239: (UU, uU) => {
    var FU = [0, 255, 65535, 16777215, 4294967295];

    function tU(UU, uU, FU, tU, aU) {
      var gU;
      for (gU = 0; gU < aU; gU++) FU[tU + gU] = UU[uU + gU]
    }

    function aU(UU, uU, FU, tU) {
      var aU;
      for (aU = 0; aU < tU; aU++) UU[uU + aU] = UU[uU - FU + aU]
    }

    function gU(UU) {
      this.array = UU, this.pos = 0
    }
    gU.prototype.readUncompressedLength = function() {
      for (var UU, uU, FU = 0, tU = 0; tU < 32 && this.pos < this.array.length;) {
        if (UU = this.array[this.pos], this.pos += 1, (uU = 127 & UU) << tU >>> tU !== uU) return -1;
        if (FU |= uU << tU, UU < 128) return FU;
        tU += 7
      }
      return -1
    }, gU.prototype.uncompressToBuffer = function(UU) {
      for (var uU, gU, pU, nU, NU = this.array, dU = NU.length, AU = this.pos, oU = 0; AU < NU.length;)
        if (uU = NU[AU], AU += 1, 0 === (3 & uU)) {
          if ((gU = 1 + (uU >>> 2)) > 60) {
            if (AU + 3 >= dU) return !1;
            pU = gU - 60, gU = 1 + ((gU = NU[AU] + (NU[AU + 1] << 8) + (NU[AU + 2] << 16) + (NU[AU + 3] << 24)) & FU[pU]), AU += pU
          }
          if (AU + gU > dU) return !1;
          tU(NU, AU, UU, oU, gU), AU += gU, oU += gU
        } else {
          switch (3 & uU) {
            case 1:
              gU = 4 + (uU >>> 2 & 7), nU = NU[AU] + (uU >>> 5 << 8), AU += 1;
              break;
            case 2:
              if (AU + 1 >= dU) return !1;
              gU = 1 + (uU >>> 2), nU = NU[AU] + (NU[AU + 1] << 8), AU += 2;
              break;
            case 3:
              if (AU + 3 >= dU) return !1;
              gU = 1 + (uU >>> 2), nU = NU[AU] + (NU[AU + 1] << 8) + (NU[AU + 2] << 16) + (NU[AU + 3] << 24), AU += 4
          }
          if (0 === nU || nU > oU) return !1;
          aU(UU, oU, nU, gU), oU += gU
        } return !0
    }, uU.c = gU
  },
  39003: UU => {
    UU.exports = function(UU, uU, FU, tU) {
      var aU = self || window;
      try {
        try {
          var gU;
          try {
            gU = new aU.Blob([UU])
          } catch (dU) {
            (gU = new(aU.BlobBuilder || aU.WebKitBlobBuilder || aU.MozBlobBuilder || aU.MSBlobBuilder)).append(UU), gU = gU.getBlob()
          }
          var pU = aU.URL || aU.webkitURL,
            nU = pU.createObjectURL(gU),
            NU = new aU[uU](nU, FU);
          return pU.revokeObjectURL(nU), NU
        } catch (dU) {
          return new aU[uU]("data:application/javascript,".concat(encodeURIComponent(UU)), FU)
        }
      } catch (dU) {
        if (!tU) throw Error("Inline worker is not supported");
        return new aU[uU](tU, FU)
      }
    }
  },
  43372: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      e: () => aU,
      h: () => dU,
      l: () => KU,
      m: () => pU,
      p: () => xU
    });
    var tU = FU(43380);
    const aU = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      gU = [-1, 1, 2, 3, 4, 5, 6, 8],
      pU = UU => {
        if (!UU || UU.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const uU = new tU.e(UU),
          FU = nU(uU),
          {
            frequencyIndex: aU,
            sampleRate: pU
          } = NU(uU),
          dU = uU.readBits(4);
        let AU = null;
        dU >= 1 && dU <= 7 && (AU = gU[dU]);
        let oU = FU,
          WU = !1,
          KU = pU;
        if (5 === FU || 29 === FU) WU = 29 === FU, KU = NU(uU).sampleRate, oU = nU(uU), 22 === oU && uU.skipBits(4);
        else
          for (; uU.getBitsLeft() > 15;) {
            const UU = uU.pos;
            if (695 === uU.readBits(11)) {
              5 === nU(uU) && uU.readBits(1) && (KU = NU(uU).sampleRate, uU.getBitsLeft() > 11 && 1352 === uU.readBits(11) && (WU = !!uU.readBits(1)));
              break
            }
            uU.pos = UU + 1
          }
        return null !== AU && AU > 1 && (WU = !1), {
          objectType: FU,
          coreObjectType: oU,
          frequencyIndex: aU,
          channelConfiguration: dU,
          outputSampleRate: KU,
          outputNumberOfChannels: WU && 1 === AU ? 2 : AU
        }
      },
      nU = UU => {
        const uU = UU.readBits(5);
        return 31 === uU ? 32 + UU.readBits(6) : uU
      },
      NU = UU => {
        const uU = UU.readBits(4);
        return 15 === uU ? {
          frequencyIndex: uU,
          sampleRate: UU.readBits(24)
        } : {
          frequencyIndex: uU,
          sampleRate: uU < aU.length ? aU[uU] : null
        }
      },
      dU = UU => {
        const uU = 5 === UU.objectType || 29 === UU.objectType,
          FU = 29 === UU.objectType,
          aU = uU ? UU.outputSampleRate / 2 : UU.outputSampleRate,
          pU = FU ? 1 : UU.outputNumberOfChannels,
          nU = gU.indexOf(pU);
        if (-1 === nU) throw new TypeError(`Unsupported number of channels: ${UU.outputNumberOfChannels}`);
        let NU = 16;
        UU.objectType >= 32 && (NU += 6), 15 === WU(aU) && (NU += 24), uU && (NU += 9, 15 === WU(UU.outputSampleRate) && (NU += 24));
        const dU = Math.ceil(NU / 8),
          KU = new Uint8Array(dU),
          xU = new tU.e(KU);
        return AU(xU, UU.objectType), oU(xU, aU), xU.writeBits(4, nU), uU && (oU(xU, UU.outputSampleRate), AU(xU, 2)), xU.writeBits(3, 0), KU
      },
      AU = (UU, uU) => {
        uU < 32 ? UU.writeBits(5, uU) : (UU.writeBits(5, 31), UU.writeBits(6, uU - 32))
      },
      oU = (UU, uU) => {
        const FU = WU(uU);
        UU.writeBits(4, FU), 15 === FU && UU.writeBits(24, uU)
      },
      WU = UU => {
        const uU = aU.indexOf(UU);
        return -1 === uU ? 15 : uU
      },
      KU = UU => {
        const uU = new Uint8Array(7),
          FU = new tU.e(uU),
          {
            coreObjectType: aU,
            frequencyIndex: gU,
            channelConfiguration: pU
          } = UU,
          nU = aU - 1;
        return FU.writeBits(12, 4095), FU.writeBits(1, 0), FU.writeBits(2, 0), FU.writeBits(1, 1), FU.writeBits(2, nU), FU.writeBits(4, gU), FU.writeBits(1, 0), FU.writeBits(3, pU), FU.writeBits(1, 0), FU.writeBits(1, 0), FU.writeBits(1, 0), FU.writeBits(1, 0), FU.skipBits(13), FU.writeBits(11, 2047), FU.writeBits(2, 0), {
          header: uU,
          bitstream: FU
        }
      },
      xU = (UU, uU) => {
        UU.pos = 30, UU.writeBits(13, uU)
      }
  },
  43380: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    class tU {
      constructor(UU) {
        this.bytes = UU, this.pos = 0
      }
      seekToByte(UU) {
        this.pos = 8 * UU
      }
      readBit() {
        const UU = Math.floor(this.pos / 8),
          uU = this.bytes[UU] ?? 0,
          FU = 7 - (7 & this.pos),
          tU = (uU & 1 << FU) >> FU;
        return this.pos++, tU
      }
      readBits(UU) {
        if (1 === UU) return this.readBit();
        let uU = 0;
        for (let FU = 0; FU < UU; FU++) uU <<= 1, uU |= this.readBit();
        return uU
      }
      writeBits(UU, uU) {
        const FU = this.pos + UU;
        for (let tU = this.pos; tU < FU; tU++) {
          const UU = Math.floor(tU / 8);
          let aU = this.bytes[UU];
          const gU = 7 - (7 & tU);
          aU &= ~(1 << gU), aU |= (uU & 1 << FU - tU - 1) >> FU - tU - 1 << gU, this.bytes[UU] = aU
        }
        this.pos = FU
      }
      copyBits(UU, uU) {
        let FU = 0;
        for (; FU < UU - 7; FU += 8) this.writeBits(8, uU.readBits(8));
        const tU = UU - FU;
        tU > 0 && this.writeBits(tU, uU.readBits(tU))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const UU = this.pos / 8,
          uU = this.bytes[UU] ?? 0;
        return this.pos += 8, uU
      }
      skipBits(UU) {
        this.pos += UU
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const UU = new tU(this.bytes);
        return UU.pos = this.pos, UU
      }
    }
  },
  43387: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => DU,
      f: () => NU,
      i: () => Uu,
      m: () => wU,
      o: () => dU,
      r: () => fU,
      s: () => xu,
      v: () => bU,
      w: () => qU,
      y: () => YU,
      A: () => iU,
      D: () => IU,
      E: () => mU,
      K: () => RU,
      G: () => CU,
      N: () => yU,
      O: () => xU,
      P: () => EU,
      Q: () => MU,
      T: () => WU,
      V: () => KU,
      Y: () => VU,
      ab: () => ou,
      cb: () => Fu,
      db: () => HU,
      gb: () => lU,
      ib: () => TU,
      kb: () => vU,
      lb: () => rU
    });
    var tU = FU(43382),
      aU = FU(43354),
      gU = FU(43392);
    const pU = [48e3, 44100, 32e3],
      nU = [24e3, 22050, 16e3];
    var NU, dU, AU = FU(43380),
      oU = FU(43394);
    ! function(UU) {
      UU[UU.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", UU[UU.SLICE_DPA = 2] = "SLICE_DPA", UU[UU.SLICE_DPB = 3] = "SLICE_DPB", UU[UU.SLICE_DPC = 4] = "SLICE_DPC", UU[UU.IDR = 5] = "IDR", UU[UU.SEI = 6] = "SEI", UU[UU.SPS = 7] = "SPS", UU[UU.PPS = 8] = "PPS", UU[UU.AUD = 9] = "AUD", UU[UU.SPS_EXT = 13] = "SPS_EXT"
    }(NU || (NU = {})),
    function(UU) {
      UU[UU.RASL_N = 8] = "RASL_N", UU[UU.RASL_R = 9] = "RASL_R", UU[UU.BLA_W_LP = 16] = "BLA_W_LP", UU[UU.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", UU[UU.VPS_NUT = 32] = "VPS_NUT", UU[UU.SPS_NUT = 33] = "SPS_NUT", UU[UU.PPS_NUT = 34] = "PPS_NUT", UU[UU.AUD_NUT = 35] = "AUD_NUT", UU[UU.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", UU[UU.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(dU || (dU = {}));
    const WU = function*(UU) {
        let uU = 0,
          FU = -1;
        for (; uU < UU.length - 2;) {
          const tU = UU.indexOf(0, uU);
          if (-1 === tU || tU >= UU.length - 2) break;
          uU = tU;
          let aU = 0;
          uU + 3 < UU.length && 0 === UU[uU + 1] && 0 === UU[uU + 2] && 1 === UU[uU + 3] ? aU = 4 : 0 === UU[uU + 1] && 1 === UU[uU + 2] && (aU = 3), 0 !== aU ? (-1 !== FU && uU > FU && (yield {
            offset: FU,
            length: uU - FU
          }), FU = uU + aU, uU = FU) : uU++
        } - 1 !== FU && FU < UU.length && (yield {
          offset: FU,
          length: UU.length - FU
        })
      },
      KU = function*(UU, uU) {
        let FU = 0;
        const tU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
        for (; FU + uU <= UU.length;) {
          let UU;
          1 === uU ? UU = tU.getUint8(FU) : 2 === uU ? UU = tU.getUint16(FU, !1) : 3 === uU ? UU = (0, aU.wb)(tU, FU, !1) : ((0, aU.P)(4 === uU), UU = tU.getUint32(FU, !1)), FU += uU, yield {
            offset: FU,
            length: UU
          }, FU += UU
        }
      },
      xU = UU => 31 & UU,
      LU = UU => {
        const uU = [],
          FU = UU.length;
        for (let tU = 0; tU < FU; tU++) tU + 2 < FU && 0 === UU[tU] && 0 === UU[tU + 1] && 3 === UU[tU + 2] ? (uU.push(0, 0), tU += 2) : uU.push(UU[tU]);
        return new Uint8Array(uU)
      },
      eU = new Uint8Array([0, 0, 0, 1]),
      bU = UU => {
        const uU = UU.reduce(((UU, uU) => UU + eU.byteLength + uU.byteLength), 0),
          FU = new Uint8Array(uU);
        let tU = 0;
        for (const aU of UU) FU.set(eU, tU), tU += eU.byteLength, FU.set(aU, tU), tU += aU.byteLength;
        return FU
      },
      qU = (UU, uU) => {
        const FU = UU.reduce(((UU, FU) => UU + uU + FU.byteLength), 0),
          tU = new Uint8Array(FU);
        let gU = 0;
        for (const pU of UU) {
          const UU = new DataView(tU.buffer, tU.byteOffset, tU.byteLength);
          switch (uU) {
            case 1:
              UU.setUint8(gU, pU.byteLength);
              break;
            case 2:
              UU.setUint16(gU, pU.byteLength, !1);
              break;
            case 3:
              (0, aU.fd)(UU, gU, pU.byteLength, !1);
              break;
            case 4:
              UU.setUint32(gU, pU.byteLength, !1)
          }
          gU += uU, tU.set(pU, gU), gU += pU.byteLength
        }
        return tU
      },
      CU = UU => {
        try {
          const uU = [],
            FU = [],
            tU = [];
          for (const aU of WU(UU)) {
            const gU = UU.subarray(aU.offset, aU.offset + aU.length),
              pU = xU(gU[0]);
            pU === NU.SPS ? uU.push(gU) : pU === NU.PPS ? FU.push(gU) : pU === NU.SPS_EXT && tU.push(gU)
          }
          if (0 === uU.length) return null;
          if (0 === FU.length) return null;
          const gU = uU[0],
            pU = GU(gU);
          (0, aU.P)(null !== pU);
          const nU = 100 === pU.profileIdc || 110 === pU.profileIdc || 122 === pU.profileIdc || 144 === pU.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: pU.profileIdc,
            profileCompatibility: pU.constraintFlags,
            avcLevelIndication: pU.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: uU,
            pictureParameterSets: FU,
            chromaFormat: nU ? pU.chromaFormatIdc : null,
            bitDepthLumaMinus8: nU ? pU.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: nU ? pU.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: nU ? tU : null
          }
        } catch (uU) {
          return gU.b._error("Error building AVC Decoder Configuration Record:", uU), null
        }
      },
      vU = UU => {
        const uU = [];
        uU.push(UU.configurationVersion), uU.push(UU.avcProfileIndication), uU.push(UU.profileCompatibility), uU.push(UU.avcLevelIndication), uU.push(252 | 3 & UU.lengthSizeMinusOne), uU.push(224 | 31 & UU.sequenceParameterSets.length);
        for (const FU of UU.sequenceParameterSets) {
          const UU = FU.byteLength;
          uU.push(UU >> 8), uU.push(255 & UU);
          for (let tU = 0; tU < UU; tU++) uU.push(FU[tU])
        }
        uU.push(UU.pictureParameterSets.length);
        for (const FU of UU.pictureParameterSets) {
          const UU = FU.byteLength;
          uU.push(UU >> 8), uU.push(255 & UU);
          for (let tU = 0; tU < UU; tU++) uU.push(FU[tU])
        }
        if ((100 === UU.avcProfileIndication || 110 === UU.avcProfileIndication || 122 === UU.avcProfileIndication || 144 === UU.avcProfileIndication) && null !== UU.chromaFormat) {
          (0, aU.P)(null !== UU.bitDepthLumaMinus8), (0, aU.P)(null !== UU.bitDepthChromaMinus8), (0, aU.P)(null !== UU.sequenceParameterSetExt), uU.push(252 | 3 & UU.chromaFormat), uU.push(248 | 7 & UU.bitDepthLumaMinus8), uU.push(248 | 7 & UU.bitDepthChromaMinus8), uU.push(UU.sequenceParameterSetExt.length);
          for (const FU of UU.sequenceParameterSetExt) {
            const UU = FU.byteLength;
            uU.push(UU >> 8), uU.push(255 & UU);
            for (let tU = 0; tU < UU; tU++) uU.push(FU[tU])
          }
        }
        return new Uint8Array(uU)
      },
      iU = UU => {
        try {
          const uU = (0, aU.qd)(UU);
          let FU = 0;
          const tU = uU.getUint8(FU++),
            gU = uU.getUint8(FU++),
            pU = uU.getUint8(FU++),
            nU = uU.getUint8(FU++),
            NU = 3 & uU.getUint8(FU++),
            dU = 31 & uU.getUint8(FU++),
            AU = [];
          for (let aU = 0; aU < dU; aU++) {
            const tU = uU.getUint16(FU, !1);
            FU += 2, AU.push(UU.subarray(FU, FU + tU)), FU += tU
          }
          const oU = uU.getUint8(FU++),
            WU = [];
          for (let aU = 0; aU < oU; aU++) {
            const tU = uU.getUint16(FU, !1);
            FU += 2, WU.push(UU.subarray(FU, FU + tU)), FU += tU
          }
          const KU = {
            configurationVersion: tU,
            avcProfileIndication: gU,
            profileCompatibility: pU,
            avcLevelIndication: nU,
            lengthSizeMinusOne: NU,
            sequenceParameterSets: AU,
            pictureParameterSets: WU,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === gU || 110 === gU || 122 === gU || 144 === gU) && FU + 4 <= UU.length) {
            const tU = 3 & uU.getUint8(FU++),
              aU = 7 & uU.getUint8(FU++),
              gU = 7 & uU.getUint8(FU++),
              pU = uU.getUint8(FU++);
            KU.chromaFormat = tU, KU.bitDepthLumaMinus8 = aU, KU.bitDepthChromaMinus8 = gU;
            const nU = [];
            for (let NU = 0; NU < pU; NU++) {
              const tU = uU.getUint16(FU, !1);
              FU += 2, nU.push(UU.subarray(FU, FU + tU)), FU += tU
            }
            KU.sequenceParameterSetExt = nU
          }
          return KU
        } catch (uU) {
          return gU.b._error("Error deserializing AVC Decoder Configuration Record:", uU), null
        }
      },
      sU = {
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
      GU = UU => {
        try {
          const uU = LU(UU),
            FU = new AU.e(uU);
          FU.skipBits(1), FU.skipBits(2);
          if (7 !== FU.readBits(5)) return null;
          const gU = FU.readAlignedByte(),
            pU = FU.readAlignedByte(),
            nU = FU.readAlignedByte();
          (0, aU.Dc)(FU);
          let NU = 1,
            dU = 0,
            oU = 0,
            WU = 0;
          if (100 === gU || 110 === gU || 122 === gU || 244 === gU || 44 === gU || 83 === gU || 86 === gU || 118 === gU || 128 === gU) {
            NU = (0, aU.Dc)(FU), 3 === NU && (WU = FU.readBits(1)), dU = (0, aU.Dc)(FU), oU = (0, aU.Dc)(FU), FU.skipBits(1);
            if (FU.readBits(1))
              for (let UU = 0; UU < (3 !== NU ? 8 : 12); UU++) {
                if (FU.readBits(1)) {
                  const uU = UU < 6 ? 16 : 64;
                  let tU = 8,
                    gU = 8;
                  for (let UU = 0; UU < uU; UU++) {
                    if (0 !== gU) {
                      gU = (tU + (0, aU.Fc)(FU) + 256) % 256
                    }
                    tU = 0 === gU ? tU : gU
                  }
                }
              }
          }(0, aU.Dc)(FU);
          const KU = (0, aU.Dc)(FU);
          if (0 === KU)(0, aU.Dc)(FU);
          else if (1 === KU) {
            FU.skipBits(1), (0, aU.Fc)(FU), (0, aU.Fc)(FU);
            const UU = (0, aU.Dc)(FU);
            for (let uU = 0; uU < UU; uU++)(0, aU.Fc)(FU)
          }(0, aU.Dc)(FU), FU.skipBits(1);
          const xU = (0, aU.Dc)(FU),
            eU = (0, aU.Dc)(FU),
            bU = 16 * (xU + 1),
            qU = 16 * (eU + 1);
          let CU = bU,
            vU = qU;
          const iU = FU.readBits(1);
          iU || FU.skipBits(1), FU.skipBits(1);
          if (FU.readBits(1)) {
            const UU = (0, aU.Dc)(FU),
              uU = (0, aU.Dc)(FU),
              tU = (0, aU.Dc)(FU),
              gU = (0, aU.Dc)(FU);
            let pU, nU;
            if (0 === (0 === WU ? NU : 0)) pU = 1, nU = 2 - iU;
            else {
              pU = 3 === NU ? 1 : 2, nU = (1 === NU ? 2 : 1) * (2 - iU)
            }
            CU -= pU * (UU + uU), vU -= nU * (tU + gU)
          }
          let GU = 2,
            hU = 2,
            EU = 2,
            yU = 0,
            cU = {
              num: 1,
              den: 1
            },
            zU = null,
            JU = null,
            SU = null,
            ZU = null;
          const jU = FU.pos;
          if (FU.readBits(1)) {
            if (FU.readBits(1)) {
              const UU = FU.readBits(8);
              if (255 === UU) cU = {
                num: FU.readBits(16),
                den: FU.readBits(16)
              };
              else {
                const uU = sU[UU];
                uU && (cU = uU)
              }
            }
            FU.readBits(1) && FU.skipBits(1);
            if (FU.readBits(1)) {
              FU.skipBits(3), yU = FU.readBits(1);
              FU.readBits(1) && (GU = FU.readBits(8), hU = FU.readBits(8), EU = FU.readBits(8))
            }
            FU.readBits(1) && ((0, aU.Dc)(FU), (0, aU.Dc)(FU));
            FU.readBits(1) && (FU.skipBits(32), FU.skipBits(32), FU.skipBits(1));
            const UU = FU.readBits(1);
            UU && PU(FU);
            const uU = FU.readBits(1);
            uU && PU(FU), (UU || uU) && FU.skipBits(1), FU.skipBits(1), SU = FU.pos, ZU = FU.readBits(1), ZU && (FU.skipBits(1), (0, aU.Dc)(FU), (0, aU.Dc)(FU), (0, aU.Dc)(FU), (0, aU.Dc)(FU), zU = (0, aU.Dc)(FU), JU = (0, aU.Dc)(FU))
          }
          if (null === zU) {
            (0, aU.P)(null === JU);
            if (44 !== gU && 86 !== gU && 100 !== gU && 110 !== gU && 122 !== gU && 244 !== gU || !(16 & pU)) {
              const UU = xU + 1,
                uU = (2 - iU) * (eU + 1),
                FU = tU.f.find((UU => UU.level >= nU)) ?? (0, aU.ic)(tU.f),
                gU = Math.min(Math.floor(FU.maxDpbMbs / (UU * uU)), 16);
              zU = gU, JU = gU
            } else zU = 0, JU = 0
          }
          return (0, aU.P)(null !== JU), {
            emulationUnpreventedBytes: uU,
            profileIdc: gU,
            constraintFlags: pU,
            levelIdc: nU,
            frameMbsOnlyFlag: iU,
            chromaFormatIdc: NU,
            bitDepthLumaMinus8: dU,
            bitDepthChromaMinus8: oU,
            codedWidth: bU,
            codedHeight: qU,
            displayWidth: CU,
            displayHeight: vU,
            pixelAspectRatio: cU,
            colourPrimaries: GU,
            matrixCoefficients: EU,
            transferCharacteristics: hU,
            fullRangeFlag: yU,
            numReorderFrames: zU,
            maxDecFrameBuffering: JU,
            vuiParametersFlagBitOffset: jU,
            bitstreamRestrictionFlagBitOffset: SU,
            bitstreamRestrictionFlag: ZU
          }
        } catch (uU) {
          return gU.b._error("Error parsing AVC SPS:", uU), null
        }
      },
      PU = UU => {
        const uU = (0, aU.Dc)(UU);
        UU.skipBits(4), UU.skipBits(4);
        for (let FU = 0; FU <= uU; FU++)(0, aU.Dc)(UU), (0, aU.Dc)(UU), UU.skipBits(1);
        UU.skipBits(5), UU.skipBits(5), UU.skipBits(5), UU.skipBits(5)
      },
      hU = (UU, uU) => {
        if (uU.description) {
          const FU = 3 & (0, aU.td)(uU.description)[21];
          return KU(UU, FU + 1)
        }
        return WU(UU)
      },
      EU = UU => UU >> 1 & 63,
      yU = UU => {
        try {
          const uU = [],
            FU = [],
            tU = [],
            pU = [];
          for (const aU of WU(UU)) {
            const gU = UU.subarray(aU.offset, aU.offset + aU.length),
              nU = EU(gU[0]);
            nU === dU.VPS_NUT ? uU.push(gU) : nU === dU.SPS_NUT ? FU.push(gU) : nU === dU.PPS_NUT ? tU.push(gU) : nU !== dU.PREFIX_SEI_NUT && nU !== dU.SUFFIX_SEI_NUT || pU.push(gU)
          }
          if (0 === FU.length || 0 === tU.length) return null;
          const nU = (UU => {
            try {
              const uU = new AU.e(LU(UU));
              uU.skipBits(16), uU.readBits(4);
              const FU = uU.readBits(3),
                tU = uU.readBits(1),
                {
                  general_profile_space: gU,
                  general_tier_flag: pU,
                  general_profile_idc: nU,
                  general_profile_compatibility_flags: NU,
                  general_constraint_indicator_flags: dU,
                  general_level_idc: oU
                } = cU(uU, FU);
              (0, aU.Dc)(uU);
              const WU = (0, aU.Dc)(uU);
              let KU = 0;
              3 === WU && (KU = uU.readBits(1));
              const xU = (0, aU.Dc)(uU),
                eU = (0, aU.Dc)(uU);
              let bU = xU,
                qU = eU;
              if (uU.readBits(1)) {
                const UU = (0, aU.Dc)(uU),
                  FU = (0, aU.Dc)(uU),
                  tU = (0, aU.Dc)(uU),
                  gU = (0, aU.Dc)(uU);
                let pU = 1,
                  nU = 1;
                const NU = 0 === KU ? WU : 0;
                1 === NU ? (pU = 2, nU = 2) : 2 === NU && (pU = 2, nU = 1), bU -= (UU + FU) * pU, qU -= (tU + gU) * nU
              }
              const CU = (0, aU.Dc)(uU),
                vU = (0, aU.Dc)(uU);
              (0, aU.Dc)(uU);
              const iU = uU.readBits(1);
              let sU = 0;
              for (let UU = iU ? 0 : FU; UU <= FU; UU++)(0, aU.Dc)(uU), sU = (0, aU.Dc)(uU), (0, aU.Dc)(uU);
              (0, aU.Dc)(uU), (0, aU.Dc)(uU), (0, aU.Dc)(uU), (0, aU.Dc)(uU), (0, aU.Dc)(uU), (0, aU.Dc)(uU), uU.readBits(1) && uU.readBits(1) && zU(uU), uU.skipBits(1), uU.skipBits(1), uU.readBits(1) && (uU.skipBits(4), uU.skipBits(4), (0, aU.Dc)(uU), (0, aU.Dc)(uU), uU.skipBits(1));
              const GU = (0, aU.Dc)(uU);
              if (JU(uU, GU), uU.readBits(1)) {
                const UU = (0, aU.Dc)(uU);
                for (let FU = 0; FU < UU; FU++)(0, aU.Dc)(uU), uU.skipBits(1)
              }
              uU.skipBits(1), uU.skipBits(1);
              let PU = 2,
                hU = 2,
                EU = 2,
                yU = 0,
                SU = 0,
                jU = {
                  num: 1,
                  den: 1
                };
              if (uU.readBits(1)) {
                const UU = ZU(uU, FU);
                jU = UU.pixelAspectRatio, PU = UU.colourPrimaries, hU = UU.transferCharacteristics, EU = UU.matrixCoefficients, yU = UU.fullRangeFlag, SU = UU.minSpatialSegmentationIdc
              }
              return {
                displayWidth: bU,
                displayHeight: qU,
                pixelAspectRatio: jU,
                colourPrimaries: PU,
                transferCharacteristics: hU,
                matrixCoefficients: EU,
                fullRangeFlag: yU,
                maxDecFrameBuffering: sU + 1,
                spsMaxSubLayersMinus1: FU,
                spsTemporalIdNestingFlag: tU,
                generalProfileSpace: gU,
                generalTierFlag: pU,
                generalProfileIdc: nU,
                generalProfileCompatibilityFlags: NU,
                generalConstraintIndicatorFlags: dU,
                generalLevelIdc: oU,
                chromaFormatIdc: WU,
                bitDepthLumaMinus8: CU,
                bitDepthChromaMinus8: vU,
                minSpatialSegmentationIdc: SU
              }
            } catch (uU) {
              return gU.b._error("Error parsing HEVC SPS:", uU), null
            }
          })(FU[0]);
          if (!nU) return null;
          let NU = 0;
          if (tU.length > 0) {
            const UU = tU[0],
              uU = new AU.e(LU(UU));
            uU.skipBits(16), (0, aU.Dc)(uU), (0, aU.Dc)(uU), uU.skipBits(1), uU.skipBits(1), uU.skipBits(3), uU.skipBits(1), uU.skipBits(1), (0, aU.Dc)(uU), (0, aU.Dc)(uU), (0, aU.Fc)(uU), uU.skipBits(1), uU.skipBits(1), uU.readBits(1) && (0, aU.Dc)(uU), (0, aU.Fc)(uU), (0, aU.Fc)(uU), uU.skipBits(1), uU.skipBits(1), uU.skipBits(1), uU.skipBits(1);
            const FU = uU.readBits(1),
              gU = uU.readBits(1);
            NU = FU || gU ? FU && !gU ? 2 : !FU && gU ? 3 : 0 : 0
          }
          const oU = [...uU.length ? [{
            arrayCompleteness: 1,
            nalUnitType: dU.VPS_NUT,
            nalUnits: uU
          }] : [], ...FU.length ? [{
            arrayCompleteness: 1,
            nalUnitType: dU.SPS_NUT,
            nalUnits: FU
          }] : [], ...tU.length ? [{
            arrayCompleteness: 1,
            nalUnitType: dU.PPS_NUT,
            nalUnits: tU
          }] : [], ...pU.length ? [{
            arrayCompleteness: 1,
            nalUnitType: EU(pU[0][0]),
            nalUnits: pU
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: nU.generalProfileSpace,
            generalTierFlag: nU.generalTierFlag,
            generalProfileIdc: nU.generalProfileIdc,
            generalProfileCompatibilityFlags: nU.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: nU.generalConstraintIndicatorFlags,
            generalLevelIdc: nU.generalLevelIdc,
            minSpatialSegmentationIdc: nU.minSpatialSegmentationIdc,
            parallelismType: NU,
            chromaFormatIdc: nU.chromaFormatIdc,
            bitDepthLumaMinus8: nU.bitDepthLumaMinus8,
            bitDepthChromaMinus8: nU.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: nU.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: nU.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: oU
          }
        } catch (uU) {
          return gU.b._error("Error building HEVC Decoder Configuration Record:", uU), null
        }
      },
      cU = (UU, uU) => {
        const FU = UU.readBits(2),
          tU = UU.readBits(1),
          aU = UU.readBits(5);
        let gU = 0;
        for (let AU = 0; AU < 32; AU++) gU = gU << 1 | UU.readBits(1);
        const pU = new Uint8Array(6);
        for (let AU = 0; AU < 6; AU++) pU[AU] = UU.readBits(8);
        const nU = UU.readBits(8),
          NU = [],
          dU = [];
        for (let AU = 0; AU < uU; AU++) NU.push(UU.readBits(1)), dU.push(UU.readBits(1));
        if (uU > 0)
          for (let AU = uU; AU < 8; AU++) UU.skipBits(2);
        for (let AU = 0; AU < uU; AU++) NU[AU] && UU.skipBits(88), dU[AU] && UU.skipBits(8);
        return {
          general_profile_space: FU,
          general_tier_flag: tU,
          general_profile_idc: aU,
          general_profile_compatibility_flags: gU,
          general_constraint_indicator_flags: pU,
          general_level_idc: nU
        }
      },
      zU = UU => {
        for (let uU = 0; uU < 4; uU++)
          for (let FU = 0; FU < (3 === uU ? 2 : 6); FU++) {
            if (UU.readBits(1)) {
              const FU = Math.min(64, 1 << 4 + (uU << 1));
              uU > 1 && (0, aU.Fc)(UU);
              for (let uU = 0; uU < FU; uU++)(0, aU.Fc)(UU)
            } else(0, aU.Dc)(UU)
          }
      },
      JU = (UU, uU) => {
        const FU = [];
        for (let tU = 0; tU < uU; tU++) FU[tU] = SU(UU, tU, uU, FU)
      },
      SU = (UU, uU, FU, tU) => {
        let gU = 0,
          pU = 0,
          nU = 0;
        if (0 !== uU && (pU = UU.readBits(1)), pU) {
          if (uU === FU) {
            nU = uU - ((0, aU.Dc)(UU) + 1)
          } else nU = uU - 1;
          UU.readBits(1), (0, aU.Dc)(UU);
          const pU = tU[nU] ?? 0;
          for (let uU = 0; uU <= pU; uU++) {
            UU.readBits(1) || UU.readBits(1)
          }
          gU = tU[nU]
        } else {
          const uU = (0, aU.Dc)(UU),
            FU = (0, aU.Dc)(UU);
          for (let tU = 0; tU < uU; tU++)(0, aU.Dc)(UU), UU.readBits(1);
          for (let tU = 0; tU < FU; tU++)(0, aU.Dc)(UU), UU.readBits(1);
          gU = uU + FU
        }
        return gU
      },
      ZU = (UU, uU) => {
        let FU = 2,
          tU = 2,
          gU = 2,
          pU = 0,
          nU = 0,
          NU = {
            num: 1,
            den: 1
          };
        if (UU.readBits(1)) {
          const uU = UU.readBits(8);
          if (255 === uU) NU = {
            num: UU.readBits(16),
            den: UU.readBits(16)
          };
          else {
            const UU = sU[uU];
            UU && (NU = UU)
          }
        }
        return UU.readBits(1) && UU.readBits(1), UU.readBits(1) && (UU.readBits(3), pU = UU.readBits(1), UU.readBits(1) && (FU = UU.readBits(8), tU = UU.readBits(8), gU = UU.readBits(8))), UU.readBits(1) && ((0, aU.Dc)(UU), (0, aU.Dc)(UU)), UU.readBits(1), UU.readBits(1), UU.readBits(1), UU.readBits(1) && ((0, aU.Dc)(UU), (0, aU.Dc)(UU), (0, aU.Dc)(UU), (0, aU.Dc)(UU)), UU.readBits(1) && (UU.readBits(32), UU.readBits(32), UU.readBits(1) && (0, aU.Dc)(UU), UU.readBits(1) && jU(UU, !0, uU)), UU.readBits(1) && (UU.readBits(1), UU.readBits(1), UU.readBits(1), nU = (0, aU.Dc)(UU), (0, aU.Dc)(UU), (0, aU.Dc)(UU), (0, aU.Dc)(UU), (0, aU.Dc)(UU)), {
          pixelAspectRatio: NU,
          colourPrimaries: FU,
          transferCharacteristics: tU,
          matrixCoefficients: gU,
          fullRangeFlag: pU,
          minSpatialSegmentationIdc: nU
        }
      },
      jU = (UU, uU, FU) => {
        let tU = !1,
          gU = !1,
          pU = !1;
        uU && (tU = 1 === UU.readBits(1), gU = 1 === UU.readBits(1), (tU || gU) && (pU = 1 === UU.readBits(1), pU && (UU.readBits(8), UU.readBits(5), UU.readBits(1), UU.readBits(5)), UU.readBits(4), UU.readBits(4), pU && UU.readBits(4), UU.readBits(5), UU.readBits(5), UU.readBits(5)));
        for (let nU = 0; nU <= FU; nU++) {
          let uU = !0;
          1 === UU.readBits(1) || (uU = 1 === UU.readBits(1));
          let FU = !1;
          uU ? (0, aU.Dc)(UU) : FU = 1 === UU.readBits(1);
          let nU = 1;
          if (!FU) {
            nU = (0, aU.Dc)(UU) + 1
          }
          tU && QU(UU, nU, pU), gU && QU(UU, nU, pU)
        }
      },
      QU = (UU, uU, FU) => {
        for (let tU = 0; tU < uU; tU++)(0, aU.Dc)(UU), (0, aU.Dc)(UU), FU && ((0, aU.Dc)(UU), (0, aU.Dc)(UU)), UU.readBits(1)
      },
      rU = UU => {
        const uU = [];
        uU.push(UU.configurationVersion), uU.push((3 & UU.generalProfileSpace) << 6 | (1 & UU.generalTierFlag) << 5 | 31 & UU.generalProfileIdc), uU.push(UU.generalProfileCompatibilityFlags >>> 24 & 255), uU.push(UU.generalProfileCompatibilityFlags >>> 16 & 255), uU.push(UU.generalProfileCompatibilityFlags >>> 8 & 255), uU.push(255 & UU.generalProfileCompatibilityFlags), uU.push(...UU.generalConstraintIndicatorFlags), uU.push(255 & UU.generalLevelIdc), uU.push(240 | UU.minSpatialSegmentationIdc >> 8 & 15), uU.push(255 & UU.minSpatialSegmentationIdc), uU.push(252 | 3 & UU.parallelismType), uU.push(252 | 3 & UU.chromaFormatIdc), uU.push(248 | 7 & UU.bitDepthLumaMinus8), uU.push(248 | 7 & UU.bitDepthChromaMinus8), uU.push(UU.avgFrameRate >> 8 & 255), uU.push(255 & UU.avgFrameRate), uU.push((3 & UU.constantFrameRate) << 6 | (7 & UU.numTemporalLayers) << 3 | (1 & UU.temporalIdNested) << 2 | 3 & UU.lengthSizeMinusOne), uU.push(255 & UU.arrays.length);
        for (const FU of UU.arrays) {
          uU.push((1 & FU.arrayCompleteness) << 7 | 63 & FU.nalUnitType), uU.push(FU.nalUnits.length >> 8 & 255), uU.push(255 & FU.nalUnits.length);
          for (const UU of FU.nalUnits) {
            uU.push(UU.length >> 8 & 255), uU.push(255 & UU.length);
            for (let FU = 0; FU < UU.length; FU++) uU.push(UU[FU])
          }
        }
        return new Uint8Array(uU)
      },
      IU = UU => {
        try {
          const uU = (0, aU.qd)(UU);
          let FU = 0;
          const tU = uU.getUint8(FU++),
            gU = uU.getUint8(FU++),
            pU = gU >> 6 & 3,
            nU = gU >> 5 & 1,
            NU = 31 & gU,
            dU = uU.getUint32(FU, !1);
          FU += 4;
          const AU = UU.subarray(FU, FU + 6);
          FU += 6;
          const oU = uU.getUint8(FU++),
            WU = (15 & uU.getUint8(FU++)) << 8 | uU.getUint8(FU++),
            KU = 3 & uU.getUint8(FU++),
            xU = 3 & uU.getUint8(FU++),
            LU = 7 & uU.getUint8(FU++),
            eU = 7 & uU.getUint8(FU++),
            bU = uU.getUint16(FU, !1);
          FU += 2;
          const qU = uU.getUint8(FU++),
            CU = qU >> 6 & 3,
            vU = qU >> 3 & 7,
            iU = qU >> 2 & 1,
            sU = 3 & qU,
            GU = uU.getUint8(FU++),
            PU = [];
          for (let aU = 0; aU < GU; aU++) {
            const tU = uU.getUint8(FU++),
              aU = tU >> 7 & 1,
              gU = 63 & tU,
              pU = uU.getUint16(FU, !1);
            FU += 2;
            const nU = [];
            for (let NU = 0; NU < pU; NU++) {
              const tU = uU.getUint16(FU, !1);
              FU += 2, nU.push(UU.subarray(FU, FU + tU)), FU += tU
            }
            PU.push({
              arrayCompleteness: aU,
              nalUnitType: gU,
              nalUnits: nU
            })
          }
          return {
            configurationVersion: tU,
            generalProfileSpace: pU,
            generalTierFlag: nU,
            generalProfileIdc: NU,
            generalProfileCompatibilityFlags: dU,
            generalConstraintIndicatorFlags: AU,
            generalLevelIdc: oU,
            minSpatialSegmentationIdc: WU,
            parallelismType: KU,
            chromaFormatIdc: xU,
            bitDepthLumaMinus8: LU,
            bitDepthChromaMinus8: eU,
            avgFrameRate: bU,
            constantFrameRate: CU,
            numTemporalLayers: vU,
            temporalIdNested: iU,
            lengthSizeMinusOne: sU,
            arrays: PU
          }
        } catch (uU) {
          return gU.b._error("Error deserializing HEVC Decoder Configuration Record:", uU), null
        }
      };
    var kU;
    ! function(UU) {
      UU[UU.audAllowed = 0] = "audAllowed", UU[UU.beforeFirstVcl = 1] = "beforeFirstVcl", UU[UU.afterFirstVcl = 2] = "afterFirstVcl", UU[UU.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", UU[UU.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(kU || (kU = {}));
    const BU = {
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
      MU = UU => {
        const uU = new AU.e(UU);
        if (2 !== uU.readBits(2)) return null;
        const FU = uU.readBits(1),
          gU = (uU.readBits(1) << 1) + FU;
        3 === gU && uU.skipBits(1);
        if (1 === uU.readBits(1)) return null;
        if (0 !== uU.readBits(1)) return null;
        uU.skipBits(2);
        if (4817730 !== uU.readBits(24)) return null;
        let pU = 8;
        if (gU >= 2) {
          pU = uU.readBits(1) ? 12 : 10
        }
        const nU = uU.readBits(3);
        let NU = 0,
          dU = 0;
        if (7 !== nU) {
          if (dU = uU.readBits(1), 1 === gU || 3 === gU) {
            const UU = uU.readBits(1),
              FU = uU.readBits(1);
            NU = UU || FU ? UU && !FU ? 2 : 1 : 3, uU.skipBits(1)
          } else NU = 1
        } else NU = 3, dU = 1;
        const oU = (uU.readBits(16) + 1) * (uU.readBits(16) + 1);
        let WU = (0, aU.ic)(tU.w).level;
        for (const aU of tU.w)
          if (oU <= aU.maxPictureSize) {
            WU = aU.level;
            break
          } const KU = BU[nU];
        return {
          profile: gU,
          level: WU,
          bitDepth: pU,
          chromaSubsampling: NU,
          videoFullRangeFlag: dU,
          colourPrimaries: KU?.colourPrimaries ?? 2,
          transferCharacteristics: KU?.transferCharacteristics ?? 2,
          matrixCoefficients: KU?.matrixCoefficients ?? 2
        }
      },
      XU = function*(UU) {
        const uU = new AU.e(UU),
          FU = () => {
            let UU = 0;
            for (let FU = 0; FU < 8; FU++) {
              const tU = uU.readAlignedByte();
              if (UU += (127 & tU) * 2 ** (7 * FU), !(128 & tU)) break;
              if (7 === FU && 128 & tU) return null
            }
            return UU > 2 ** 32 - 1 ? null : UU
          };
        for (; uU.getBitsLeft() >= 8;) {
          uU.skipBits(1);
          const tU = uU.readBits(4),
            gU = uU.readBits(1),
            pU = uU.readBits(1);
          let nU;
          if (uU.skipBits(1), gU && uU.skipBits(8), pU) {
            const UU = FU();
            if (null === UU) return;
            nU = UU
          } else nU = Math.floor(uU.getBitsLeft() / 8);
          (0, aU.P)(uU.pos % 8 === 0), yield {
            type: tU,
            data: UU.subarray(uU.pos / 8, uU.pos / 8 + nU)
          }, uU.skipBits(8 * nU)
        }
      },
      RU = UU => {
        for (const {
            type: uU,
            data: FU
          }
          of XU(UU)) {
          if (1 !== uU) continue;
          const UU = new AU.e(FU),
            tU = UU.readBits(3),
            aU = (UU.readBits(1), UU.readBits(1));
          let gU = 0,
            pU = 0,
            nU = 0;
          if (aU) gU = UU.readBits(5);
          else {
            let uU = 0;
            if (UU.readBits(1)) {
              UU.skipBits(32), UU.skipBits(32);
              if (UU.readBits(1)) {
                let uU = 0;
                for (; uU < 32 && !UU.readBits(1);) uU++;
                uU < 32 && UU.skipBits(uU)
              }
              uU = UU.readBits(1), uU && (nU = UU.readBits(5), UU.skipBits(32), UU.skipBits(5), UU.skipBits(5))
            }
            const FU = UU.readBits(1),
              tU = UU.readBits(5);
            for (let aU = 0; aU <= tU; aU++) {
              UU.skipBits(12);
              const tU = UU.readBits(5);
              if (0 === aU && (gU = tU), tU > 7) {
                const uU = UU.readBits(1);
                0 === aU && (pU = uU)
              }
              if (uU) {
                if (UU.readBits(1)) {
                  const uU = nU + 1;
                  UU.skipBits(uU), UU.skipBits(uU), UU.skipBits(1)
                }
              }
              if (FU) {
                UU.readBits(1) && UU.skipBits(4)
              }
            }
          }
          const NU = UU.readBits(4),
            dU = UU.readBits(4),
            oU = NU + 1;
          UU.skipBits(oU);
          const WU = dU + 1;
          UU.skipBits(WU);
          let KU = 0;
          if (KU = aU ? 0 : UU.readBits(1), KU && (UU.skipBits(4), UU.skipBits(3)), UU.skipBits(1), UU.skipBits(1), UU.skipBits(1), !aU) {
            UU.skipBits(1), UU.skipBits(1), UU.skipBits(1), UU.skipBits(1);
            const uU = UU.readBits(1);
            uU && (UU.skipBits(1), UU.skipBits(1));
            let FU = 0;
            if (FU = UU.readBits(1) ? 2 : UU.readBits(1), FU > 0) {
              UU.readBits(1) || UU.skipBits(1)
            }
            uU && UU.skipBits(3)
          }
          UU.skipBits(1), UU.skipBits(1), UU.skipBits(1);
          const xU = UU.readBits(1);
          let LU = 8;
          if (2 === tU && xU) {
            LU = UU.readBits(1) ? 12 : 10
          } else tU <= 2 && (LU = xU ? 10 : 8);
          let eU = 0;
          1 !== tU && (eU = UU.readBits(1));
          let bU = 2,
            qU = 2,
            CU = 2;
          UU.readBits(1) && (bU = UU.readBits(8), qU = UU.readBits(8), CU = UU.readBits(8));
          let vU = 0,
            iU = 1,
            sU = 1,
            GU = 0;
          return eU ? vU = UU.readBits(1) : 1 === bU && 13 === qU && 0 === CU ? (vU = 1, iU = 0, sU = 0) : (vU = UU.readBits(1), 0 === tU ? (iU = 1, sU = 1) : 1 === tU ? (iU = 0, sU = 0) : 12 === LU ? (iU = UU.readBits(1), sU = iU ? UU.readBits(1) : 0) : (iU = 1, sU = 0), iU && sU && (GU = UU.readBits(2))), {
            profile: tU,
            level: gU,
            tier: pU,
            bitDepth: LU,
            monochrome: eU,
            chromaSubsamplingX: iU,
            chromaSubsamplingY: sU,
            chromaSamplePosition: GU,
            videoFullRangeFlag: vU,
            colourPrimaries: bU,
            transferCharacteristics: qU,
            matrixCoefficients: CU
          }
        }
        return null
      },
      fU = UU => 2 !== UU.colourPrimaries || 2 !== UU.transferCharacteristics || 2 !== UU.matrixCoefficients,
      lU = UU => {
        const uU = (0, aU.qd)(UU),
          FU = uU.getUint8(9),
          tU = uU.getUint16(10, !0),
          gU = uU.getUint32(12, !0),
          pU = uU.getInt16(16, !0),
          nU = uU.getUint8(18);
        let NU = null;
        return nU && (NU = UU.subarray(19, 21 + FU)), {
          outputChannelCount: FU,
          preSkip: tU,
          inputSampleRate: gU,
          outputGain: pU,
          channelMappingFamily: nU,
          channelMappingTable: NU
        }
      },
      OU = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      TU = UU => {
        const uU = UU[0] >> 3,
          FU = 3 & UU[0];
        let tU;
        return tU = 0 === FU ? 1 : 1 === FU || 2 === FU ? 2 : 63 & UU[1], {
          durationInSamples: OU[uU] * tU
        }
      },
      HU = UU => {
        if (UU.length < 7) throw new Error("Setup header is too short.");
        if (5 !== UU[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...UU.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const uU = UU.length,
          FU = new Uint8Array(uU);
        for (let AU = 0; AU < uU; AU++) FU[AU] = UU[uU - 1 - AU];
        const tU = new AU.e(FU);
        let aU = 0;
        for (; tU.getBitsLeft() > 97;)
          if (1 === tU.readBits(1)) {
            aU = tU.pos;
            break
          } if (0 === aU) throw new Error("Invalid Setup header: framing bit not found.");
        let gU = 0,
          pU = !1,
          nU = 0;
        for (; tU.getBitsLeft() >= 97;) {
          const UU = tU.pos,
            uU = tU.readBits(8),
            FU = tU.readBits(16),
            aU = tU.readBits(16);
          if (uU > 63 || 0 !== FU || 0 !== aU) {
            tU.pos = UU;
            break
          }
          if (tU.skipBits(1), gU++, gU > 64) break;
          tU.clone().readBits(6) + 1 === gU && (pU = !0, nU = gU)
        }
        if (!pU) throw new Error("Invalid Setup header: mode header not found.");
        if (nU > 63) throw new Error(`Unsupported mode count: ${nU}.`);
        const NU = nU;
        tU.pos = 0, tU.skipBits(aU);
        const dU = Array(NU).fill(0);
        for (let AU = NU - 1; AU >= 0; AU--) tU.skipBits(40), dU[AU] = tU.readBits(1);
        return {
          modeBlockflags: dU
        }
      },
      mU = (UU, uU, FU) => {
        switch (UU) {
          case "avc":
            for (const UU of ((UU, uU) => {
                if (uU.description) {
                  const FU = 3 & (0, aU.td)(uU.description)[4];
                  return KU(UU, FU + 1)
                }
                return WU(UU)
              })(FU, uU)) {
              const uU = FU[UU.offset],
                tU = xU(uU);
              if (tU >= NU.NON_IDR_SLICE && tU <= NU.SLICE_DPC) return "delta";
              if (tU === NU.IDR) return "key";
              if (tU === NU.SEI && !(0, aU.Fb)()) {
                const uU = FU.subarray(UU.offset, UU.offset + UU.length),
                  tU = LU(uU);
                let gU = 1;
                do {
                  let UU = 0;
                  for (;;) {
                    const uU = tU[gU++];
                    if (void 0 === uU) break;
                    if (UU += uU, uU < 255) break
                  }
                  let uU = 0;
                  for (;;) {
                    const UU = tU[gU++];
                    if (void 0 === UU) break;
                    if (uU += UU, UU < 255) break
                  }
                  if (UU === 6) {
                    const UU = new AU.e(tU);
                    UU.pos = 8 * gU;
                    const uU = (0, aU.Dc)(UU),
                      FU = UU.readBits(1);
                    if (0 === uU && 1 === FU) return "key"
                  }
                  gU += uU
                } while (gU < tU.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const UU of hU(FU, uU)) {
              const uU = EU(FU[UU.offset]);
              if (uU < dU.BLA_W_LP) return "delta";
              if (uU <= dU.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & FU[0]) ? "key" : "delta";
          case "vp9": {
            const UU = new AU.e(FU);
            if (2 !== UU.readBits(2)) return null;
            const uU = UU.readBits(1);
            3 === (UU.readBits(1) << 1) + uU && UU.skipBits(1);
            if (UU.readBits(1)) return null;
            return 0 === UU.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let UU = !1;
            for (const {
                type: uU,
                data: tU
              }
              of XU(FU))
              if (1 === uU) {
                const uU = new AU.e(tU);
                uU.skipBits(4), UU = !!uU.readBits(1)
              } else if (3 === uU || 6 === uU || 7 === uU) {
              if (UU) return "key";
              const uU = new AU.e(tU);
              if (uU.readBits(1)) return null;
              return 0 === uU.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, aU.N)(UU), (0, aU.P)(!1)
        }
      };
    var wU;
    ! function(UU) {
      UU[UU.STREAMINFO = 0] = "STREAMINFO", UU[UU.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", UU[UU.PICTURE = 6] = "PICTURE"
    }(wU || (wU = {}));
    const YU = (UU, uU, FU) => {
        const tU = [UU],
          gU = aU.ld.encode(oU.b);
        let pU = new Uint8Array(4 + gU.length),
          nU = new DataView(pU.buffer);
        nU.setUint32(0, gU.length, !0), pU.set(gU, 4), tU.push(pU);
        const NU = [],
          dU = (UU, uU) => {
            const FU = `${UU}=${uU}`,
              gU = aU.ld.encode(FU);
            pU = new Uint8Array(4 + gU.length), nU = new DataView(pU.buffer), nU.setUint32(0, gU.length, !0), pU.set(gU, 4), tU.push(pU), NU.push(UU)
          };
        for (const {
            key: oU,
            value: LU
          }
          of(0, aU.fc)(uU)) switch (oU) {
          case "title":
            dU("TITLE", LU);
            break;
          case "description":
            dU("DESCRIPTION", LU);
            break;
          case "artist":
            dU("ARTIST", LU);
            break;
          case "album":
            dU("ALBUM", LU);
            break;
          case "albumArtist":
            dU("ALBUMARTIST", LU);
            break;
          case "genre":
            dU("GENRE", LU);
            break;
          case "date":
            dU("DATE", LU.toISOString().slice(0, 10));
            break;
          case "comment":
            dU("COMMENT", LU);
            break;
          case "lyrics":
            dU("LYRICS", LU);
            break;
          case "trackNumber":
            dU("TRACKNUMBER", LU.toString());
            break;
          case "tracksTotal":
            dU("TRACKTOTAL", LU.toString());
            break;
          case "discNumber":
            dU("DISCNUMBER", LU.toString());
            break;
          case "discsTotal":
            dU("DISCTOTAL", LU.toString());
            break;
          case "beatsPerMinute":
            dU("BPM", LU.toString());
            break;
          case "images":
            if (!FU) break;
            for (const UU of LU) {
              const uU = "coverFront" === UU.kind ? 3 : "coverBack" === UU.kind ? 4 : 0,
                FU = new Uint8Array(UU.mimeType.length);
              for (let aU = 0; aU < UU.mimeType.length; aU++) FU[aU] = UU.mimeType.charCodeAt(aU);
              const tU = aU.ld.encode(UU.description ?? ""),
                gU = new Uint8Array(8 + FU.length + 4 + tU.length + 16 + 4 + UU.data.length),
                pU = (0, aU.qd)(gU);
              pU.setUint32(0, uU, !1), pU.setUint32(4, FU.length, !1), gU.set(FU, 8), pU.setUint32(8 + FU.length, tU.length, !1), gU.set(tU, 12 + FU.length), pU.setUint32(28 + FU.length + tU.length, UU.data.length, !1), gU.set(UU.data, 32 + FU.length + tU.length);
              dU("METADATA_BLOCK_PICTURE", (0, aU.U)(gU))
            }
            break;
          case "raw":
            break;
          default:
            (0, aU.N)(oU)
        }
        if (uU.raw)
          for (const aU in uU.raw) {
            const UU = uU.raw[aU] ?? uU.raw[aU.toLowerCase()];
            if ("vendor" !== aU && null != UU && !NU.includes(aU))
              if ("string" === typeof UU) dU(aU, UU);
              else if (Array.isArray(UU)) {
              if (UU.every((UU => "string" === typeof UU)))
                for (const uU of UU) dU(aU, uU)
            }
          }
        const AU = new Uint8Array(4);
        (0, aU.qd)(AU).setUint32(0, NU.length, !0), tU.splice(2, 0, AU);
        const WU = tU.reduce(((UU, uU) => UU + uU.length), 0),
          KU = new Uint8Array(WU);
        let xU = 0;
        for (const aU of tU) KU.set(aU, xU), xU += aU.length;
        return KU
      },
      VU = UU => {
        if (UU.length < 7) return null;
        if (11 !== UU[0] || 119 !== UU[1]) return null;
        const uU = new AU.e(UU);
        uU.skipBits(16), uU.skipBits(16);
        const FU = uU.readBits(2);
        if (3 === FU) return null;
        const tU = uU.readBits(6),
          aU = uU.readBits(5);
        if (aU > 8) return null;
        const gU = uU.readBits(3),
          pU = uU.readBits(3);
        0 !== (1 & pU) && 1 !== pU && uU.skipBits(2), 0 !== (4 & pU) && uU.skipBits(2), 2 === pU && uU.skipBits(2);
        return {
          fscod: FU,
          bsid: aU,
          bsmod: gU,
          acmod: pU,
          lfeon: uU.readBits(1),
          bitRateCode: Math.floor(tU / 2)
        }
      },
      DU = new Uint8Array([5, 4, 65, 67, 45, 51]),
      Uu = new Uint8Array([5, 4, 69, 65, 67, 51]),
      uu = [1, 2, 3, 6],
      Fu = UU => {
        if (UU.length < 6) return null;
        if (11 !== UU[0] || 119 !== UU[1]) return null;
        const uU = new AU.e(UU);
        uU.skipBits(16);
        const FU = uU.readBits(2);
        if (uU.skipBits(3), 0 !== FU && 2 !== FU) return null;
        const tU = uU.readBits(11),
          aU = uU.readBits(2);
        let gU, NU = 0;
        3 === aU ? (NU = uU.readBits(2), gU = 3) : gU = uU.readBits(2);
        const dU = uU.readBits(3),
          oU = uU.readBits(1),
          WU = uU.readBits(5);
        if (WU < 11 || WU > 16) return null;
        const KU = uu[gU];
        let xU;
        xU = aU < 3 ? pU[aU] / 1e3 : nU[NU] / 1e3;
        return {
          dataRate: Math.round((tU + 1) * xU / (16 * KU)),
          substreams: [{
            fscod: aU,
            fscod2: NU,
            bsid: WU,
            bsmod: 0,
            acmod: dU,
            lfeon: oU,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      tu = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      au = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      gu = [16, 16, 20, 20, 0, 24, 24, 0],
      pu = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      nu = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      Nu = [32e3, 44100, 48e3, 0],
      du = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      Au = [512, 1024, 2048, 4096],
      ou = UU => {
        const uU = Wu(UU),
          FU = (0, aU.qd)(UU);
        let tU = uU ? 4 * Math.ceil(uU.frameSize / 4) : 0,
          gU = null;
        for (; tU + 4 <= UU.length && 1683496997 === FU.getUint32(tU);) {
          const uU = Ku(UU.subarray(tU));
          if (!uU) break;
          gU ??= uU, tU += uU.frameSize
        }
        if (uU) return {
          frameSize: gU ? tU : uU.frameSize,
          sampleRate: uU.sampleRate,
          numberOfChannels: uU.numberOfChannels,
          sampleCount: uU.sampleCount,
          channelLayout: uU.channelLayout,
          pcmResolution: uU.pcmResolution,
          bitRate: uU.bitRate,
          core: uU,
          hasExtensions: null !== gU
        };
        if (!gU?.asset) return null;
        const {
          asset: pU
        } = gU;
        return {
          frameSize: tU,
          sampleRate: pU.sampleRate,
          numberOfChannels: pU.numberOfChannels,
          sampleCount: pU.sampleCount,
          channelLayout: pU.channelLayout,
          pcmResolution: pU.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      Wu = UU => {
        if (UU.length < 18) return null;
        if (127 !== UU[0] || 254 !== UU[1] || 128 !== UU[2] || 1 !== UU[3]) return null;
        const uU = new AU.e(UU);
        if (uU.skipBits(32), uU.skipBits(1), 31 !== uU.readBits(5)) return null;
        const FU = uU.readBits(1),
          tU = uU.readBits(7) + 1;
        if (tU % 8 !== 0) return null;
        const aU = uU.readBits(14) + 1;
        if (aU < 96) return null;
        const gU = uU.readBits(6);
        if (gU >= pu.length) return null;
        const pU = tu[uU.readBits(4)];
        if (0 === pU) return null;
        const nU = au[uU.readBits(5)];
        if (0 !== uU.readBits(1)) return null;
        uU.skipBits(4), uU.skipBits(5);
        const NU = uU.readBits(2);
        if (3 === NU) return null;
        uU.skipBits(1), FU && uU.skipBits(16), uU.skipBits(7);
        const dU = gu[uU.readBits(3)];
        if (0 === dU) return null;
        const oU = 0 !== NU;
        return {
          frameSize: aU,
          sampleRate: pU,
          numberOfChannels: pu[gU] + (oU ? 1 : 0),
          sampleCount: 32 * tU,
          channelLayout: nu[gU] | (oU ? 8 : 0),
          amode: gU,
          lfePresent: oU,
          bitRate: nU,
          pcmResolution: dU
        }
      },
      Ku = UU => {
        if (UU.length < 10) return null;
        if (100 !== UU[0] || 88 !== UU[1] || 32 !== UU[2] || 37 !== UU[3]) return null;
        const uU = new AU.e(UU);
        uU.skipBits(32), uU.skipBits(8);
        const FU = uU.readBits(2),
          tU = uU.readBits(1),
          gU = 8 + 4 * tU,
          pU = 16 + 4 * tU;
        uU.skipBits(gU);
        const nU = uU.readBits(pU) + 1,
          NU = {
            frameSize: nU,
            asset: null
          };
        if (!uU.readBits(1)) return NU;
        const dU = Nu[uU.readBits(2)],
          oU = 512 * (uU.readBits(3) + 1);
        uU.readBits(1) && uU.skipBits(36);
        const WU = uU.readBits(3) + 1,
          KU = uU.readBits(3) + 1,
          xU = [];
        for (let aU = 0; aU < WU; aU++) xU.push(uU.readBits(FU + 1));
        for (const AU of xU) uU.skipBits(8 * (0, aU.zc)(AU));
        if (uU.readBits(1)) {
          uU.skipBits(2);
          const UU = uU.readBits(2) + 1 << 2,
            FU = uU.readBits(2) + 1;
          uU.skipBits(FU * UU)
        }
        for (let aU = 0; aU < KU; aU++) uU.skipBits(pU);
        uU.skipBits(9), uU.skipBits(3), uU.readBits(1) && uU.skipBits(4), uU.readBits(1) && uU.skipBits(24), uU.readBits(1) && uU.skipBits(8 * (uU.readBits(10) + 1));
        const LU = uU.readBits(5) + 1,
          eU = du[uU.readBits(4)],
          bU = uU.readBits(8) + 1;
        let qU = 0;
        if (uU.readBits(1) && (bU > 2 && uU.skipBits(1), bU > 6 && uU.skipBits(1), uU.readBits(1))) {
          const UU = uU.readBits(2) + 1 << 2;
          qU = uU.readBits(UU)
        }
        return 0 === dU || uU.getBitsLeft() < 0 ? NU : {
          frameSize: nU,
          asset: {
            sampleRate: eU,
            numberOfChannels: bU,
            sampleCount: Math.round(oU * eU / dU),
            channelLayout: qU,
            pcmResolution: LU
          }
        }
      },
      xu = UU => {
        const uU = new Uint8Array(20),
          FU = (0, aU.qd)(uU);
        FU.setUint32(0, UU.sampleRate), FU.setUint32(4, UU.bitRate), FU.setUint32(8, UU.bitRate), uU[12] = UU.pcmResolution;
        const tU = UU.core && !UU.hasExtensions ? 1 : 0,
          gU = new AU.e(uU);
        return gU.seekToByte(13), gU.writeBits(2, Math.max(Au.indexOf(UU.sampleCount), 0)), gU.writeBits(5, tU), gU.writeBits(1, UU.core?.lfePresent ? 1 : 0), gU.writeBits(6, UU.core?.amode ?? 0), gU.writeBits(14, UU.core ? UU.core.frameSize - 1 : 0), gU.writeBits(1, 0), gU.writeBits(3, 0), gU.writeBits(16, UU.channelLayout), gU.writeBits(1, 0), gU.writeBits(1, 0), gU.writeBits(1, 0), gU.writeBits(5, 0), uU
      }
  },
  43382: (UU, uU, FU) => {
    FU.d(uU, {
      C: () => CU,
      E: () => sU,
      F: () => iU,
      I: () => vU,
      M: () => zU,
      N: () => cU,
      O: () => yU,
      S: () => EU,
      T: () => kU,
      W: () => BU,
      _: () => rU,
      d: () => NU,
      f: () => AU,
      j: () => nU,
      m: () => PU,
      n: () => pU,
      r: () => dU,
      v: () => gU,
      w: () => WU,
      y: () => GU
    });
    var tU = FU(43387),
      aU = FU(43354);
    const gU = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      pU = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      nU = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      NU = [...nU, ...pU],
      dU = ["webvtt"],
      AU = [{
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
      oU = [{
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
      WU = [{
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
      KU = [{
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
      xU = ".01.01.01.01.00",
      LU = ".0.110.01.01.01.0",
      eU = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      bU = ["dtsc", "dtsh", "dtsl", "dtse"],
      qU = [{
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
      CU = (UU, uU, FU, tU, gU) => {
        if ("avc" === UU) {
          const UU = 100,
            gU = Math.ceil(uU / 16) * Math.ceil(FU / 16),
            pU = AU.find((UU => gU <= UU.maxMacroblocks && tU <= UU.maxBitrate)) ?? (0, aU.ic)(AU),
            nU = pU ? pU.level : 0;
          return `avc1.${UU.toString(16).padStart(2,"0")}${"00"}${nU.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === UU) {
          const UU = "",
            gU = 1,
            pU = "6",
            nU = uU * FU,
            NU = oU.find((UU => nU <= UU.maxPictureSize && tU <= UU.maxBitrate)) ?? (0, aU.ic)(oU),
            dU = "B0";
          return `hev1.${UU}${gU}.${pU}.${NU.tier}${NU.level}.${dU}`
        }
        if ("vp8" === UU) return "vp8";
        if ("vp9" === UU) {
          const UU = uU * FU,
            gU = "08";
          return `vp09.${"00"}.${(WU.find((uU=>UU<=uU.maxPictureSize&&tU<=uU.maxBitrate))??(0,aU.ic)(WU)).level.toString().padStart(2,"0")}.${gU}`
        }
        if ("av1" === UU) {
          const UU = 0,
            gU = uU * FU,
            pU = KU.find((UU => gU <= UU.maxPictureSize && tU <= UU.maxBitrate)) ?? (0, aU.ic)(KU),
            nU = "08";
          return `av01.${UU}.${pU.level.toString().padStart(2,"0")}${pU.tier}.${nU}`
        }
        if ("prores" === UU) {
          const UU = 2073600,
            aU = Math.pow(uU * FU / UU, .95),
            pU = qU.filter((UU => UU.alpha === gU));
          let nU = pU[0].fourCc,
            NU = 1 / 0;
          for (const {
              fourCc: uU,
              bitrate: FU
            }
            of pU) {
            const UU = Math.abs(FU * aU - tU);
            UU < NU && (NU = UU, nU = uU)
          }
          return nU
        }
        throw (0, aU.N)(UU), new TypeError(`Unhandled codec '${String(UU)}'.`)
      },
      vU = UU => {
        const uU = UU.split(".");
        return [1, 1, Number(uU[1]), 2, 1, Number(uU[2]), 3, 1, Number(uU[3]), 4, 1, uU[4] ? Number(uU[4]) : 1]
      },
      iU = UU => {
        const uU = UU.split("."),
          FU = Number(uU[1]),
          tU = uU[2],
          aU = (FU << 5) + Number(tU.slice(0, -1)),
          gU = "H" === tU.slice(-1) ? 1 : 0,
          pU = Number(uU[3]);
        return [129, aU, (gU << 7) + ((8 === pU ? 0 : 1) << 6) + ((12 === pU ? 1 : 0) << 5) + ((uU[4] ? Number(uU[4]) : 0) << 4) + ((uU[5] ? Number(uU[5][0]) : 1) << 3) + ((uU[5] ? Number(uU[5][1]) : 1) << 2) + (uU[5] ? Number(uU[5][2]) : 0), 0]
      },
      sU = UU => {
        const {
          codec: uU,
          codecDescription: FU,
          colorSpace: gU,
          avcCodecInfo: pU,
          hevcCodecInfo: nU,
          vp9CodecInfo: NU,
          av1CodecInfo: dU,
          proresFormat: AU
        } = UU;
        if ("avc" === uU) {
          if ((0, aU.P)(null !== UU.avcType), pU) {
            const uU = new Uint8Array([pU.avcProfileIndication, pU.profileCompatibility, pU.avcLevelIndication]);
            return `avc${UU.avcType}.${(0,aU.Y)(uU)}`
          }
          if (!FU || FU.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${UU.avcType}.${(0,aU.Y)(FU.subarray(1,4))}`
        }
        if ("hevc" === uU) {
          let UU, uU, tU, gU, pU, NU;
          if (nU) UU = nU.generalProfileSpace, uU = nU.generalProfileIdc, tU = (0, aU.Jc)(nU.generalProfileCompatibilityFlags), gU = nU.generalTierFlag, pU = nU.generalLevelIdc, NU = [...nU.generalConstraintIndicatorFlags];
          else {
            if (!FU || FU.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const nU = (0, aU.qd)(FU),
              dU = nU.getUint8(1);
            UU = dU >> 6 & 3, uU = 31 & dU, tU = (0, aU.Jc)(nU.getUint32(2)), gU = dU >> 5 & 1, pU = nU.getUint8(12), NU = [];
            for (let UU = 0; UU < 6; UU++) NU.push(nU.getUint8(6 + UU))
          }
          let dU = "hev1.";
          for (dU += ["", "A", "B", "C"][UU] + uU, dU += ".", dU += tU.toString(16).toUpperCase(), dU += ".", dU += 0 === gU ? "L" : "H", dU += pU; NU.length > 0 && 0 === NU[NU.length - 1];) NU.pop();
          return NU.length > 0 && (dU += ".", dU += NU.map((UU => UU.toString(16).toUpperCase())).join(".")), dU
        }
        if ("vp8" === uU) return "vp8";
        if ("vp9" === uU) {
          if (!NU) {
            const uU = UU.width * UU.height;
            let FU = (0, aU.ic)(WU).level;
            for (const UU of WU)
              if (uU <= UU.maxPictureSize) {
                FU = UU.level;
                break
              } return `vp09.00.${FU.toString().padStart(2,"0")}.08`
          }
          let uU = `vp09.${NU.profile.toString().padStart(2,"0")}.${NU.level.toString().padStart(2,"0")}.${NU.bitDepth.toString().padStart(2,"0")}.${NU.chromaSubsampling.toString().padStart(2,"0")}`;
          return uU += `.${NU.colourPrimaries.toString().padStart(2,"0")}.${NU.transferCharacteristics.toString().padStart(2,"0")}.${NU.matrixCoefficients.toString().padStart(2,"0")}.${NU.videoFullRangeFlag.toString().padStart(2,"0")}`, uU.endsWith(xU) && (uU = uU.slice(0, -15)), uU
        }
        if ("av1" === uU) {
          if (!dU) {
            const uU = UU.width * UU.height;
            let FU = (0, aU.ic)(WU).level;
            for (const UU of WU)
              if (uU <= UU.maxPictureSize) {
                FU = UU.level;
                break
              } return `av01.0.${FU.toString().padStart(2,"0")}M.08`
          }
          const uU = dU.profile,
            FU = dU.level.toString().padStart(2, "0"),
            pU = dU.tier ? "H" : "M",
            nU = dU.bitDepth.toString().padStart(2, "0"),
            NU = dU.monochrome ? "1" : "0",
            AU = 100 * dU.chromaSubsamplingX + 10 * dU.chromaSubsamplingY + 1 * (dU.chromaSubsamplingX && dU.chromaSubsamplingY ? dU.chromaSamplePosition : 0);
          let oU, KU, xU, eU;
          (0, tU.r)(dU) ? (oU = dU.colourPrimaries, KU = dU.transferCharacteristics, xU = dU.matrixCoefficients, eU = dU.videoFullRangeFlag) : (oU = gU?.primaries ? aU.h[gU.primaries] : 1, KU = gU?.transfer ? aU.y[gU.transfer] : 1, xU = gU?.matrix ? aU.r[gU.matrix] : 1, eU = gU?.fullRange ? 1 : 0);
          let bU = `av01.${uU}.${FU}${pU}.${nU}`;
          return bU += `.${NU}.${AU.toString().padStart(3,"0")}`, bU += `.${oU.toString().padStart(2,"0")}`, bU += `.${KU.toString().padStart(2,"0")}`, bU += `.${xU.toString().padStart(2,"0")}`, bU += `.${eU}`, bU.endsWith(LU) && (bU = bU.slice(0, -17)), bU
        }
        if ("prores" === uU) return AU ?? "apch";
        throw null !== uU && (0, aU.N)(uU), new TypeError(`Unhandled codec '${uU}'.`)
      },
      GU = (UU, uU, FU) => {
        if ("aac" === UU) return uU >= 2 && FU <= 24e3 ? "mp4a.40.29" : FU <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === UU) return "mp3";
        if ("opus" === UU) return "opus";
        if ("vorbis" === UU) return "vorbis";
        if ("flac" === UU) return "flac";
        if ("ac3" === UU) return "ac-3";
        if ("eac3" === UU) return "ec-3";
        if ("dts" === UU) return "dtsc";
        if (pU.includes(UU)) return UU;
        throw new TypeError(`Unhandled codec '${UU}'.`)
      },
      PU = 48e3,
      hU = /^pcm-([usf])(\d+)(be)?$/,
      EU = UU => {
        if ((0, aU.P)(pU.includes(UU)), "ulaw" === UU) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === UU) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const uU = hU.exec(UU);
        let FU;
        (0, aU.P)(uU), FU = "u" === uU[1] ? "unsigned" : "s" === uU[1] ? "signed" : "float";
        return {
          dataType: FU,
          sampleSize: Number(uU[2]) / 8,
          littleEndian: "be" !== uU[3],
          silentValue: "pcm-u8" === UU ? 128 : 0
        }
      },
      yU = UU => UU.startsWith("avc1") || UU.startsWith("avc3") ? "avc" : UU.startsWith("hev1") || UU.startsWith("hvc1") ? "hevc" : "vp8" === UU ? "vp8" : UU.startsWith("vp09") ? "vp9" : UU.startsWith("av01") ? "av1" : eU.includes(UU) ? "prores" : "mp3" === UU || "mp4a.69" === UU || "mp4a.6B" === UU || "mp4a.6b" === UU || "mp4a.40.34" === UU ? "mp3" : UU.startsWith("mp4a.40.") || "mp4a.67" === UU ? "aac" : "opus" === UU || "Opus" === UU ? "opus" : "vorbis" === UU ? "vorbis" : "flac" === UU ? "flac" : "ac-3" === UU || "ac3" === UU ? "ac3" : "ec-3" === UU || "eac3" === UU ? "eac3" : bU.includes(UU) ? "dts" : "ulaw" === UU ? "ulaw" : "alaw" === UU ? "alaw" : hU.test(UU) ? UU : "webvtt" === UU ? "webvtt" : null,
      cU = UU => "avc" === UU ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === UU ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      zU = UU => "aac" === UU ? {
        aac: {
          format: "aac"
        }
      } : "opus" === UU ? {
        opus: {
          format: "opus"
        }
      } : {},
      JU = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...eU],
      SU = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      ZU = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      jU = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      QU = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      rU = (UU, uU) => {
        if (!UU) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof UU) throw new TypeError("Video chunk metadata must be an object.");
        if (!UU.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof UU.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof UU.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!JU.some((uU => UU.decoderConfig.codec.startsWith(uU)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(UU.decoderConfig.codedWidth) || UU.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(UU.decoderConfig.codedHeight) || UU.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== UU.decoderConfig.displayAspectWidth && (!Number.isInteger(UU.decoderConfig.displayAspectWidth) || UU.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== UU.decoderConfig.displayAspectHeight && (!Number.isInteger(UU.decoderConfig.displayAspectHeight) || UU.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== UU.decoderConfig.displayAspectWidth !== (void 0 !== UU.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== UU.decoderConfig.description && !(0, aU.Eb)(UU.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== UU.decoderConfig.colorSpace) {
          const {
            colorSpace: uU
          } = UU.decoderConfig;
          if ("object" !== typeof uU) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const FU = Object.keys(aU.h);
          if (null != uU.primaries && !FU.includes(uU.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${FU.join(", ")}.`);
          const tU = Object.keys(aU.y);
          if (null != uU.transfer && !tU.includes(uU.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${tU.join(", ")}.`);
          const gU = Object.keys(aU.r);
          if (null != uU.matrix && !gU.includes(uU.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${gU.join(", ")}.`);
          if (null != uU.fullRange && "boolean" !== typeof uU.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (UU.decoderConfig.codec.startsWith("avc1") || UU.decoderConfig.codec.startsWith("avc3")) {
          if (!SU.test(UU.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (UU.decoderConfig.codec.startsWith("hev1") || UU.decoderConfig.codec.startsWith("hvc1")) {
          if (!ZU.test(UU.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (UU.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== UU.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (UU.decoderConfig.codec.startsWith("vp09")) {
          if (!jU.test(UU.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (UU.decoderConfig.codec.startsWith("av01")) {
          if (!QU.test(UU.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (eU.some((uU => UU.decoderConfig.codec.startsWith(uU))) && !eU.some((uU => UU.decoderConfig.codec === uU))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${eU.join(", ")}.`);
        if (null !== uU && yU(UU.decoderConfig.codec) !== uU) throw new TypeError(`Video chunk metadata decoder configuration codec string '${UU.decoderConfig.codec}' does not fit to the track codec '${uU}'.`)
      },
      IU = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      kU = (UU, uU) => {
        if (!UU) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof UU) throw new TypeError("Audio chunk metadata must be an object.");
        if (!UU.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof UU.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof UU.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!IU.some((uU => UU.decoderConfig.codec.startsWith(uU)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(UU.decoderConfig.sampleRate) || UU.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(UU.decoderConfig.numberOfChannels) || UU.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== UU.decoderConfig.description && !(0, aU.Eb)(UU.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (UU.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== UU.decoderConfig.codec && "mp4a.6B" !== UU.decoderConfig.codec && "mp4a.6b" !== UU.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(UU.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (UU.decoderConfig.codec.startsWith("mp3") || UU.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== UU.decoderConfig.codec && "mp4a.69" !== UU.decoderConfig.codec && "mp4a.6B" !== UU.decoderConfig.codec && "mp4a.6b" !== UU.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (UU.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== UU.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (UU.decoderConfig.description && UU.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (UU.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== UU.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!UU.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (UU.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== UU.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const uU = 42;
          if (!UU.decoderConfig.description || UU.decoderConfig.description.byteLength < uU) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (UU.decoderConfig.codec.startsWith("ac-3") || UU.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== UU.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (UU.decoderConfig.codec.startsWith("ec-3") || UU.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== UU.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (UU.decoderConfig.codec.startsWith("dts")) {
          if (!bU.includes(UU.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${bU.join(", ")}.`)
        } else if ((UU.decoderConfig.codec.startsWith("pcm") || UU.decoderConfig.codec.startsWith("ulaw") || UU.decoderConfig.codec.startsWith("alaw")) && !pU.includes(UU.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${pU.join(", ")}).`);
        if (null !== uU && yU(UU.decoderConfig.codec) !== uU) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${UU.decoderConfig.codec}' does not fit to the track codec '${uU}'.`)
      },
      BU = UU => {
        if (!UU) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof UU) throw new TypeError("Subtitle metadata must be an object.");
        if (!UU.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof UU.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof UU.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43429: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => WU,
      g: () => oU,
      j: () => bU,
      l: () => NU,
      m: () => qU,
      p: () => dU,
      t: () => pU
    });
    var tU = FU(43382),
      aU = FU(43354),
      gU = FU(43432);
    new Map, new Map;
    const pU = UU => {
        if (!UU || "object" !== typeof UU) throw new TypeError("Encoding config must be an object.");
        if (!tU.v.includes(UU.codec)) throw new TypeError(`Invalid video codec '${UU.codec}'. Must be one of: ${tU.v.join(", ")}.`);
        const uU = UU.bitrate;
        if (void 0 === UU.quality && void 0 === uU) throw new TypeError("config.quality must be provided.");
        if (void 0 !== UU.quality && void 0 !== uU) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== UU.quality && !(UU.quality instanceof WU)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== uU && !(uU instanceof WU) && (!Number.isInteger(uU) || uU <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== UU.keyFrameInterval && (!Number.isFinite(UU.keyFrameInterval) || UU.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== UU.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(UU.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== UU.transform) {
          if ("object" !== typeof UU.transform || !UU.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== UU.transform.width && (!Number.isInteger(UU.transform.width) || UU.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== UU.transform.height && (!Number.isInteger(UU.transform.height) || UU.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== UU.transform.fit && !["fill", "contain", "cover"].includes(UU.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== UU.transform.width && void 0 !== UU.transform.height && void 0 === UU.transform.fit && !["fill", "contain", "cover"].includes(UU.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== UU.transform.fit && ["fill", "contain", "cover"].includes(UU.sizeChangeBehavior) && UU.transform.fit !== UU.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== UU.transform.rotate && ![0, 90, 180, 270].includes(UU.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== UU.transform.flip && "boolean" !== typeof UU.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== UU.transform.crop && (0, gU.n)(UU.transform.crop, "config.transform."), void 0 !== UU.transform.process && "function" !== typeof UU.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== UU.transform.frameRate && (!Number.isFinite(UU.transform.frameRate) || UU.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== UU.transform.force && "boolean" !== typeof UU.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== UU.onEncodedPacket && "function" !== typeof UU.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== UU.onEncoderConfig && "function" !== typeof UU.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== UU.onEncodedSample && "function" !== typeof UU.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        nU(UU.codec, UU)
      },
      nU = (UU, uU) => {
        if (!uU || "object" !== typeof uU) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== uU.alpha && !["discard", "keep"].includes(uU.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const FU = uU.bitrateMode;
        if (void 0 !== FU && !["constant", "variable"].includes(FU)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== uU.latencyMode && !["quality", "realtime"].includes(uU.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== uU.fullCodecString && "string" !== typeof uU.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== uU.fullCodecString && (0, tU.O)(uU.fullCodecString) !== UU) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${UU}).`);
        if (void 0 !== uU.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(uU.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== uU.scalabilityMode && "string" !== typeof uU.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== uU.contentHint && "string" !== typeof uU.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      NU = UU => {
        const uU = UU.bitrateMode,
          FU = UU.quality._toVideoRateControl(UU.codec, UU.width, UU.height, uU),
          gU = (uU, FU, aU) => ({
            codec: UU.fullCodecString ?? (0, tU.C)(UU.codec, UU.width, UU.height, aU, "keep" === UU.alpha),
            width: UU.width,
            height: UU.height,
            displayWidth: UU.squarePixelWidth,
            displayHeight: UU.squarePixelHeight,
            bitrate: uU,
            bitrateMode: FU,
            alpha: UU.alpha ?? "discard",
            framerate: UU.framerate,
            latencyMode: UU.latencyMode,
            hardwareAcceleration: UU.hardwareAcceleration,
            scalabilityMode: UU.scalabilityMode,
            contentHint: UU.contentHint,
            ...(0, tU.N)(UU.codec)
          }),
          pU = [];
        return null !== FU.quantizer && pU.push({
          config: gU(void 0, "quantizer", FU.bitrate),
          quantizer: FU.quantizer
        }), "quantizer" !== FU.bitrateMode && pU.push({
          config: gU(FU.bitrate, FU.bitrateMode, FU.bitrate),
          quantizer: null
        }), (0, aU.P)(pU.length > 0), pU
      },
      dU = UU => {
        if (!UU || "object" !== typeof UU) throw new TypeError("Encoding config must be an object.");
        if (!tU.d.includes(UU.codec)) throw new TypeError(`Invalid audio codec '${UU.codec}'. Must be one of: ${tU.d.join(", ")}.`);
        const uU = UU.bitrate;
        if (void 0 === UU.quality && void 0 === uU && !tU.n.includes(UU.codec) && "flac" !== UU.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== UU.quality && void 0 !== uU) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== UU.quality && !(UU.quality instanceof WU)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== uU && !(uU instanceof WU) && (!Number.isInteger(uU) || uU <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== UU.transform) {
          if ("object" !== typeof UU.transform || !UU.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== UU.transform.numberOfChannels && (!Number.isInteger(UU.transform.numberOfChannels) || UU.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== UU.transform.sampleRate && (!Number.isInteger(UU.transform.sampleRate) || UU.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== UU.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(UU.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== UU.transform.process && "function" !== typeof UU.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== UU.onEncodedPacket && "function" !== typeof UU.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== UU.onEncoderConfig && "function" !== typeof UU.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== UU.onEncodedSample && "function" !== typeof UU.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        AU(UU.codec, UU)
      },
      AU = (UU, uU) => {
        if (!uU || "object" !== typeof uU) throw new TypeError("Encoding options must be an object.");
        const FU = uU.bitrateMode;
        if (void 0 !== FU && !["constant", "variable"].includes(FU)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== uU.fullCodecString && "string" !== typeof uU.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== uU.fullCodecString && (0, tU.O)(uU.fullCodecString) !== UU) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${UU}).`)
      },
      oU = UU => {
        const uU = UU.bitrateMode;
        return {
          codec: UU.fullCodecString ?? (0, tU.y)(UU.codec, UU.numberOfChannels, UU.sampleRate),
          numberOfChannels: UU.numberOfChannels,
          sampleRate: UU.sampleRate,
          bitrate: UU.quality?._toAudioBitrate(UU.codec),
          bitrateMode: UU.quality?._bitrateMode ?? uU,
          ...(0, tU.M)(UU.codec)
        }
      };
    class WU {
      constructor(UU) {
        if ("number" !== typeof UU && "string" !== typeof UU || (UU = {
            quality: UU
          }), !UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (void 0 !== UU.bitrateMode && !["constant", "variable"].includes(UU.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in UU) {
          if ("string" === typeof UU.quality ? !(UU.quality in KU) : "number" !== typeof UU.quality || Number.isNaN(UU.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== UU.preferBitrate && "boolean" !== typeof UU.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in UU || "quantizer" in UU) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof UU.quality ? KU[UU.quality] : UU.quality, this._preferBitrate = UU.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== UU.bitrate && (!Number.isInteger(UU.bitrate) || UU.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== UU.quantizer && (!Number.isInteger(UU.quantizer) || UU.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === UU.bitrate && void 0 === UU.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in UU) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = UU.bitrate, this._quantizer = UU.quantizer
        }
        this._bitrateMode = UU.bitrateMode
      }
      _toVideoRateControl(UU, uU, FU, tU) {
        const gU = xU[UU];
        let pU, nU = null,
          NU = this._bitrateMode ?? tU ?? "variable";
        if (void 0 !== this._quantizer) {
          if (gU)
            if (this._quantizer < gU.min || this._quantizer > gU.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${UU}'; must be between ${gU.min} and ${gU.max}.`)
            } else nU = this._quantizer, void 0 === this._bitrate && (NU = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${UU}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && gU && !this._preferBitrate && ((0, aU.P)(void 0 !== this._quality), nU = (0, aU.cb)(Math.round((0, aU.mc)(gU.worst, gU.best, this._quality)), gU.min, gU.max));
        if (void 0 !== this._bitrate) pU = this._bitrate;
        else {
          let tU = this._quality;
          void 0 === tU && ((0, aU.P)(null !== nU && gU), tU = (0, aU.cb)((nU - gU.worst) / (gU.best - gU.worst), 0, 1)), pU = eU(UU, uU, FU, LU(tU))
        }
        return {
          quantizer: nU,
          bitrate: pU,
          bitrateMode: NU
        }
      }
      _toVideoBitrate(UU, uU, FU) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, aU.P)(void 0 !== this._quality), eU(UU, uU, FU, LU(this._quality)))
      }
      _toAudioBitrate(UU) {
        if (tU.n.includes(UU) || "flac" === UU) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const uU = LU(this._quality),
          FU = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [UU];
        if (!FU) throw new Error(`Unhandled codec: ${UU}`);
        let aU = FU * uU;
        if ("aac" === UU) {
          aU = [96e3, 128e3, 16e4, 192e3].reduce(((UU, uU) => Math.abs(uU - aU) < Math.abs(UU - aU) ? uU : UU))
        } else if ("opus" === UU || "vorbis" === UU) aU = Math.max(6e3, aU);
        else if ("mp3" === UU) {
          aU = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((UU, uU) => Math.abs(uU - aU) < Math.abs(UU - aU) ? uU : UU))
        }
        return 1e3 * Math.round(aU / 1e3)
      }
    }
    const KU = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      xU = {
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
      LU = UU => .3 * Math.exp(2.5538 * UU),
      eU = (UU, uU, FU, tU) => {
        const aU = uU * FU,
          gU = 3e6,
          pU = gU * Math.pow(aU / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [UU] * tU;
        return 1e3 * Math.ceil(pU / 1e3)
      },
      bU = (UU, uU) => "avc" === UU ? {
        avc: {
          quantizer: uU
        }
      } : "hevc" === UU ? {
        hevc: {
          quantizer: uU
        }
      } : "vp9" === UU ? {
        vp9: {
          quantizer: uU
        }
      } : "av1" === UU ? {
        av1: {
          quantizer: uU
        }
      } : void(0, aU.P)(!1),
      qU = (UU, uU) => void 0 !== UU ? UU : void 0 !== uU ? uU instanceof WU ? uU : new WU({
        bitrate: uU
      }) : void 0
  },
  43392: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU
    });
    var tU, aU = FU(43354);
    ! function(UU) {
      UU[UU.Silent = 0] = "Silent", UU[UU.Errors = 1] = "Errors", UU[UU.Warnings = 2] = "Warnings", UU[UU.Info = 3] = "Info"
    }(tU || (tU = {}));
    class gU {
      constructor() {}
      static get level() {
        return gU._level
      }
      static set level(UU) {
        if (UU !== tU.Silent && UU !== tU.Errors && UU !== tU.Warnings && UU !== tU.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        gU._level = UU
      }
      static get _emitter() {
        return gU._emitterInstance ??= new aU.m
      }
      static on(UU, uU, FU) {
        return gU._emitter.on(UU, uU, FU)
      }
      static _error() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        gU._emitter._emit("error", uU), gU._level >= tU.Errors && console.error(...uU)
      }
      static _warn() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        gU._emitter._emit("warn", uU), gU._level >= tU.Warnings && console.warn(...uU)
      }
      static _info() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        gU._emitter._emit("info", uU), gU._level >= tU.Info && console.info(...uU)
      }
    }
    gU._level = tU.Info, gU._emitterInstance = null
  },
  43438: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => dU,
      g: () => AU,
      j: () => NU,
      m: () => oU,
      q: () => pU
    });
    FU(43372);
    var tU = FU(43382);
    FU(43354), FU(43401);
    var aU = FU(43425);
    FU(43432), FU(43429);
    FU(43387), FU(43392), "function" === typeof SuppressedError && SuppressedError;
    class gU {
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
      async _flushAndClose(UU) {}
      close() {
        if (this._closingPromise) return;
        const UU = this._connectedTrack;
        if (!UU) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === UU.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== UU.output.state && "finalized" !== UU.output.state && UU.output._muxer.onTrackClose(UU)
        })()
      }
      async _flushOrWaitForOngoingClose(UU) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(UU), this._closed = !0
        })()
      }
    }
    class pU extends gU {
      constructor(UU) {
        if (super(), !tU.v.includes(UU)) throw new TypeError(`Invalid video codec '${UU}'. Must be one of: ${tU.v.join(", ")}.`);
        this._codec = UU
      }
    }
    const nU = (UU, uU) => {
      if (UU.metadata.hasOnlyKeyPackets && "key" !== uU.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class NU extends pU {
      constructor(UU) {
        super(UU)
      }
      add(UU, uU) {
        if (!(UU instanceof aU.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (UU.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== uU && (!uU || "object" !== typeof uU)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), nU(this._connectedTrack, UU), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, UU, uU)
      }
    }
    class dU extends gU {
      constructor(UU) {
        if (super(), !tU.d.includes(UU)) throw new TypeError(`Invalid audio codec '${UU}'. Must be one of: ${tU.d.join(", ")}.`);
        this._codec = UU
      }
    }
    class AU extends dU {
      constructor(UU) {
        super(UU)
      }
      add(UU, uU) {
        if (!(UU instanceof aU.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (UU.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== uU && (!uU || "object" !== typeof uU)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, UU, uU)
      }
    }
    class oU extends gU {
      constructor(UU) {
        if (super(), !tU.r.includes(UU)) throw new TypeError(`Invalid subtitle codec '${UU}'. Must be one of: ${tU.r.join(", ")}.`);
        this._codec = UU
      }
    }
  },
  43361: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      h: () => NU,
      j: () => aU,
      k: () => nU,
      n: () => pU,
      q: () => dU
    });
    var tU = FU(43354);
    class aU {
      constructor(UU, uU) {
        if (this.data = UU, this.mimeType = uU, !(UU instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof uU) throw new TypeError("mimeType must be a string.")
      }
    }
    class gU {
      constructor(UU, uU, FU, tU) {
        if (this.data = UU, this.mimeType = uU, this.name = FU, this.description = tU, !(UU instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== uU && "string" !== typeof uU) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== FU && "string" !== typeof FU) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== tU && "string" !== typeof tU) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const pU = UU => {
        if (!UU || "object" !== typeof UU) throw new TypeError("tags must be an object.");
        if (void 0 !== UU.title && "string" !== typeof UU.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== UU.description && "string" !== typeof UU.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== UU.artist && "string" !== typeof UU.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== UU.album && "string" !== typeof UU.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== UU.albumArtist && "string" !== typeof UU.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== UU.trackNumber && (!Number.isInteger(UU.trackNumber) || UU.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== UU.tracksTotal && (!Number.isInteger(UU.tracksTotal) || UU.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== UU.discNumber && (!Number.isInteger(UU.discNumber) || UU.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== UU.discsTotal && (!Number.isInteger(UU.discsTotal) || UU.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== UU.genre && "string" !== typeof UU.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== UU.date && (!(UU.date instanceof Date) || Number.isNaN(UU.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== UU.beatsPerMinute && (!Number.isInteger(UU.beatsPerMinute) || UU.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== UU.lyrics && "string" !== typeof UU.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== UU.images) {
          if (!Array.isArray(UU.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const uU of UU.images) {
            if (!uU || "object" !== typeof uU) throw new TypeError("Each image in tags.images must be an object.");
            if (!(uU.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof uU.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(uU.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== UU.comment && "string" !== typeof UU.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== UU.raw) {
          if (!UU.raw || "object" !== typeof UU.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const uU of Object.values(UU.raw))
            if (null !== uU && "string" !== typeof uU && (!Array.isArray(uU) || !uU.every((UU => "string" === typeof UU))) && !(uU instanceof Uint8Array) && !(uU instanceof aU) && !(uU instanceof gU) && !(0, tU.Xb)(uU)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      nU = UU => void 0 === UU.title && void 0 === UU.description && void 0 === UU.artist && void 0 === UU.album && void 0 === UU.albumArtist && void 0 === UU.trackNumber && void 0 === UU.tracksTotal && void 0 === UU.discNumber && void 0 === UU.discsTotal && void 0 === UU.genre && void 0 === UU.beatsPerMinute && void 0 === UU.date && void 0 === UU.lyrics && (!UU.images || 0 === UU.images.length) && void 0 === UU.comment && (void 0 === UU.raw || 0 === Object.keys(UU.raw).length),
      NU = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      dU = UU => {
        if (!UU || "object" !== typeof UU) throw new TypeError("disposition must be an object.");
        if (void 0 !== UU.default && "boolean" !== typeof UU.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== UU.primary && "boolean" !== typeof UU.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== UU.forced && "boolean" !== typeof UU.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== UU.original && "boolean" !== typeof UU.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== UU.commentary && "boolean" !== typeof UU.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== UU.hearingImpaired && "boolean" !== typeof UU.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== UU.visuallyImpaired && "boolean" !== typeof UU.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  43354: (UU, uU, FU) => {
    function tU(UU) {
      if (!UU) throw new Error("Assertion failed.")
    }
    FU.d(uU, {
      Ab: () => Cu,
      B: () => hU,
      Cc: () => BU,
      Dc: () => CU,
      Eb: () => jU,
      F: () => wU,
      Fb: () => Wu,
      Fc: () => vU,
      Ib: () => xu,
      J: () => Eu,
      Jb: () => Au,
      Jc: () => IU,
      K: () => hu,
      Mb: () => tu,
      N: () => XU,
      Nc: () => oU,
      Oc: () => VU,
      P: () => tU,
      Qb: () => cU,
      S: () => kU,
      Sb: () => qU,
      Sc: () => YU,
      Tb: () => Gu,
      U: () => vu,
      Wc: () => KU,
      Xb: () => Ru,
      Y: () => rU,
      _b: () => eu,
      _c: () => Iu,
      ab: () => NU,
      bc: () => bU,
      bd: () => lU,
      cb: () => TU,
      cc: () => Nu,
      d: () => QU,
      dd: () => OU,
      eb: () => ku,
      ec: () => Pu,
      fc: () => qu,
      fd: () => fU,
      gd: () => yu,
      h: () => zU,
      ib: () => bu,
      ic: () => eU,
      j: () => pu,
      kb: () => ZU,
      kd: () => EU,
      ld: () => yU,
      m: () => Xu,
      mc: () => HU,
      md: () => Mu,
      nb: () => LU,
      pb: () => gu,
      pc: () => Ku,
      q: () => nU,
      qb: () => dU,
      qd: () => GU,
      r: () => SU,
      rb: () => MU,
      s: () => gU,
      sc: () => mU,
      tc: () => xU,
      td: () => sU,
      ub: () => DU,
      ud: () => iu,
      v: () => au,
      wb: () => RU,
      wc: () => pU,
      wd: () => cu,
      xd: () => Bu,
      y: () => JU,
      yb: () => Uu,
      yc: () => su,
      yd: () => iU,
      zc: () => uu
    });
    const aU = Math.PI / 180,
      gU = 180 / Math.PI,
      pU = UU => {
        const uU = (UU % 360 + 360) % 360;
        if (0 === uU || 90 === uU || 180 === uU || 270 === uU) return uU;
        throw new Error(`Invalid rotation ${UU}.`)
      },
      nU = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      NU = (UU, uU, FU) => {
        const [tU, aU, , gU, pU] = UU, nU = Math.abs(tU) * uU + Math.abs(gU) * FU, NU = Math.abs(aU) * uU + Math.abs(pU) * FU;
        return xU(xU(WU(-uU / 2, -FU / 2), UU), WU(nU / 2, NU / 2))
      },
      dU = UU => {
        const [uU, FU] = UU, tU = Math.atan2(FU, AU(UU) ? -uU : uU);
        return pU(YU(tU * gU, 90))
      },
      AU = UU => {
        const [uU, FU, , tU, aU] = UU;
        return uU * aU - FU * tU < 0
      },
      oU = UU => {
        const uU = UU * aU,
          FU = Math.round(Math.cos(uU)),
          tU = Math.round(Math.sin(uU));
        return [FU, tU, 0, -tU, FU, 0, 0, 0, 1]
      },
      WU = (UU, uU) => [1, 0, 0, 0, 1, 0, UU, uU, 1],
      KU = (UU, uU) => [UU, 0, 0, 0, uU, 0, 0, 0, 1],
      xU = (UU, uU) => {
        const FU = new Array(9);
        for (let tU = 0; tU < 3; tU++)
          for (let aU = 0; aU < 3; aU++) FU[3 * tU + aU] = UU[3 * tU] * uU[aU] + UU[3 * tU + 1] * uU[3 + aU] + UU[3 * tU + 2] * uU[6 + aU];
        return FU
      },
      LU = (UU, uU, FU, tU) => ({
        rotation: pU(UU + (uU ? -FU : FU)),
        flip: uU !== tU
      }),
      eU = UU => UU && UU[UU.length - 1],
      bU = UU => UU >= 0 && UU < 2 ** 32,
      qU = UU => UU >= -(2 ** 31) && UU < 2 ** 31,
      CU = UU => {
        let uU = 0;
        for (; 0 === UU.readBits(1) && uU < 32;) uU++;
        if (uU >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << uU) - 1 + UU.readBits(uU)
      },
      vU = UU => {
        const uU = CU(UU);
        return 0 === (1 & uU) ? -(uU >> 1) : uU + 1 >> 1
      },
      iU = (UU, uU, FU, tU) => {
        for (let aU = uU; aU < FU; aU++) {
          const uU = Math.floor(aU / 8);
          let gU = UU[uU];
          const pU = 7 - (7 & aU);
          gU &= ~(1 << pU), gU |= (tU & 1 << FU - aU - 1) >> FU - aU - 1 << pU, UU[uU] = gU
        }
      },
      sU = UU => UU.constructor === Uint8Array ? UU : ArrayBuffer.isView(UU) ? new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength) : new Uint8Array(UU),
      GU = UU => UU.constructor === DataView ? UU : ArrayBuffer.isView(UU) ? new DataView(UU.buffer, UU.byteOffset, UU.byteLength) : new DataView(UU),
      PU = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const uU = new Uint8Array(3 * UU.length);
          let FU = 0;
          for (let tU = 0; tU < UU.length; tU++) {
            let aU = UU.charCodeAt(tU);
            if (aU < 128) uU[FU++] = aU;
            else if (aU < 2048) uU[FU++] = 192 | aU >> 6, uU[FU++] = 128 | 63 & aU;
            else if (aU < 55296 || aU > 57343) uU[FU++] = 224 | aU >> 12, uU[FU++] = 128 | aU >> 6 & 63, uU[FU++] = 128 | 63 & aU;
            else {
              const gU = tU + 1 < UU.length ? UU.charCodeAt(tU + 1) : 0;
              aU < 56320 && gU >= 56320 && gU <= 57343 ? (aU = 65536 + (aU - 55296 << 10) + (gU - 56320), tU++, uU[FU++] = 240 | aU >> 18, uU[FU++] = 128 | aU >> 12 & 63, uU[FU++] = 128 | aU >> 6 & 63, uU[FU++] = 128 | 63 & aU) : (uU[FU++] = 239, uU[FU++] = 191, uU[FU++] = 189)
            }
          }
          return uU.slice(0, FU)
        }
      },
      hU = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const uU = UU.trim().toLowerCase();
          if ("utf-8" === uU || "utf8" === uU || "unicode-1-1-utf-8" === uU) this.encoding = "utf-8";
          else if ("utf-16le" === uU || "utf-16" === uU) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== uU) throw new RangeError(`The encoding label provided ('${UU}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(UU) {
          const uU = UU ? sU(UU) : new Uint8Array(0),
            FU = [];
          if ("utf-8" === this.encoding) {
            let UU = uU.length >= 3 && 239 === uU[0] && 187 === uU[1] && 191 === uU[2] ? 3 : 0;
            for (; UU < uU.length;) {
              const tU = uU[UU];
              if (tU < 128) {
                FU.push(tU), UU++;
                continue
              }
              let aU, gU;
              if (tU >= 194 && tU < 224) aU = 1, gU = 31 & tU;
              else if (tU >= 224 && tU < 240) aU = 2, gU = 15 & tU;
              else {
                if (!(tU >= 240 && tU < 245)) {
                  FU.push(65533), UU++;
                  continue
                }
                aU = 3, gU = 7 & tU
              }
              let pU = 224 === tU ? 160 : 240 === tU ? 144 : 128,
                nU = 237 === tU ? 159 : 244 === tU ? 143 : 191,
                NU = 1;
              for (; NU <= aU; NU++) {
                const FU = UU + NU < uU.length ? uU[UU + NU] : 0;
                if (FU < pU || FU > nU) break;
                gU = gU << 6 | 63 & FU, pU = 128, nU = 191
              }
              UU += NU, NU <= aU ? FU.push(65533) : gU >= 65536 ? (gU -= 65536, FU.push(55296 | gU >> 10, 56320 | 1023 & gU)) : FU.push(gU)
            }
          } else {
            const UU = "utf-16le" === this.encoding,
              tU = UU ? 255 : 254,
              aU = UU ? 254 : 255;
            let gU = uU.length >= 2 && uU[0] === tU && uU[1] === aU ? 2 : 0;
            for (; gU + 1 < uU.length;) {
              const tU = UU ? uU[gU] | uU[gU + 1] << 8 : uU[gU] << 8 | uU[gU + 1];
              if (gU += 2, tU >= 55296 && tU <= 56319) {
                const aU = gU + 1 < uU.length ? UU ? uU[gU] | uU[gU + 1] << 8 : uU[gU] << 8 | uU[gU + 1] : -1;
                aU >= 56320 && aU <= 57343 ? (FU.push(tU, aU), gU += 2) : FU.push(65533)
              } else tU >= 56320 && tU <= 57343 ? FU.push(65533) : FU.push(tU)
            }
            gU < uU.length && FU.push(65533)
          }
          let tU = "";
          for (let aU = 0; aU < FU.length; aU += 8192) tU += String.fromCharCode(...FU.slice(aU, aU + 8192));
          return tU
        }
      },
      EU = new hU,
      yU = new PU,
      cU = UU => {
        for (let uU = 0; uU < UU.length; uU++) {
          if (UU.charCodeAt(uU) > 255) return !1
        }
        return !0
      },
      zU = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      JU = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      SU = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      ZU = UU => !UU || null == UU.primaries && null == UU.transfer && null == UU.matrix && null == UU.fullRange,
      jU = UU => UU instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && UU instanceof SharedArrayBuffer || ArrayBuffer.isView(UU);
    class QU {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let UU;
        const uU = new Promise((uU => {
            let FU = !1;
            UU = () => {
              FU || (uU(), this.pending--, FU = !0)
            }
          })),
          FU = this.currentPromise;
        return this.currentPromise = uU, this.pending++, await FU, UU
      }
    }
    const rU = UU => [...UU].map((UU => UU.toString(16).padStart(2, "0"))).join(""),
      IU = UU => (UU = (UU = (UU = (UU = (UU = UU >> 1 & 1431655765 | (1431655765 & UU) << 1) >> 2 & 858993459 | (858993459 & UU) << 2) >> 4 & 252645135 | (252645135 & UU) << 4) >> 8 & 16711935 | (16711935 & UU) << 8) >> 16 & 65535 | (65535 & UU) << 16) >>> 0,
      kU = (UU, uU, FU) => {
        let tU = 0,
          aU = UU.length - 1,
          gU = -1;
        for (; tU <= aU;) {
          const pU = tU + (aU - tU + 1) / 2 | 0;
          FU(UU[pU]) <= uU ? (gU = pU, tU = pU + 1) : aU = pU - 1
        }
        return gU
      },
      BU = () => {
        let UU, uU;
        return {
          promise: new Promise(((FU, tU) => {
            UU = FU, uU = tU
          })),
          resolve: UU,
          reject: uU
        }
      },
      MU = (UU, uU) => {
        for (let FU = UU.length - 1; FU >= 0; FU--)
          if (uU(UU[FU])) return FU;
        return -1
      },
      XU = UU => {
        throw new Error(`Unexpected value: ${UU}`)
      },
      RU = (UU, uU, FU) => {
        const tU = UU.getUint8(uU),
          aU = UU.getUint8(uU + 1),
          gU = UU.getUint8(uU + 2);
        return FU ? tU | aU << 8 | gU << 16 : tU << 16 | aU << 8 | gU
      },
      fU = (UU, uU, FU, tU) => {
        FU >>>= 0, FU &= 16777215, tU ? (UU.setUint8(uU, 255 & FU), UU.setUint8(uU + 1, FU >>> 8 & 255), UU.setUint8(uU + 2, FU >>> 16 & 255)) : (UU.setUint8(uU, FU >>> 16 & 255), UU.setUint8(uU + 1, FU >>> 8 & 255), UU.setUint8(uU + 2, 255 & FU))
      },
      lU = (UU, uU, FU, tU) => {
        (FU = TU(FU, -8388608, 8388607)) < 0 && (FU = FU + 16777216 & 16777215), fU(UU, uU, FU, tU)
      },
      OU = (UU, uU, FU, tU) => {
        tU ? (UU.setUint32(uU + 0, FU, !0), UU.setInt32(uU + 4, Math.floor(FU / 2 ** 32), !0)) : (UU.setInt32(uU + 0, Math.floor(FU / 2 ** 32), !0), UU.setUint32(uU + 4, FU, !0))
      },
      TU = (UU, uU, FU) => Math.max(uU, Math.min(FU, UU)),
      HU = (UU, uU, FU) => UU + (uU - UU) * FU,
      mU = (UU, uU) => UU - Math.floor(UU / uU) * uU,
      wU = "und",
      YU = (UU, uU) => Math.round(UU / uU) * uU,
      VU = (UU, uU) => Math.round(UU * uU) / uU,
      DU = (UU, uU) => Math.floor(UU * uU) / uU,
      Uu = UU => {
        let uU = 0;
        for (; UU;) uU++, UU >>= 1;
        return uU
      },
      uu = UU => {
        let uU = 0;
        for (; 0 !== UU;) UU &= UU - 1, uU++;
        return uU
      },
      Fu = /^[a-z]{3}$/,
      tu = UU => Fu.test(UU),
      au = 1e6 * (1 + Number.EPSILON),
      gu = (UU, uU) => {
        const FU = UU < 0 ? -1 : 1;
        let tU = 0,
          aU = 1,
          gU = 1,
          pU = 0,
          nU = UU = Math.abs(UU);
        for (;;) {
          const UU = Math.floor(nU),
            NU = UU * gU + tU,
            dU = UU * pU + aU;
          if (dU > uU) return {
            num: FU * gU,
            den: pU
          };
          if (tU = gU, aU = pU, gU = NU, pU = dU, nU = 1 / (nU - UU), !isFinite(nU)) break
        }
        return {
          num: FU * gU,
          den: pU
        }
      };
    class pu {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(UU) {
        return this.currentPromise = this.currentPromise.then(UU)
      }
    }
    let nu = null;
    const Nu = () => null !== nu ? nu : nu = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let du = null;
    const Au = () => null !== du ? du : du = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let ou = null;
    const Wu = () => null !== ou ? ou : ou = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const Ku = UU => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${UU} is not available in this environment.` : `${UU} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      xu = UU => UU instanceof DOMException && "QuotaExceededError" === UU.name && /reclaimed/i.test(UU.message),
      Lu = (async () => {})().constructor,
      eu = UU => UU instanceof Lu || UU instanceof Promise || "function" === typeof UU?.then,
      bu = (UU, uU) => -1 !== UU ? UU : uU,
      qu = function*(UU) {
        for (const uU in UU) {
          const FU = UU[uU];
          void 0 !== FU && (yield {
            key: uU,
            value: FU
          })
        }
      },
      Cu = UU => {
        switch (UU.toLowerCase()) {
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
      vu = UU => {
        let uU = "";
        for (let FU = 0; FU < UU.length; FU++) uU += String.fromCharCode(UU[FU]);
        return btoa(uU)
      },
      iu = (UU, uU) => {
        if (UU.length !== uU.length) return !1;
        for (let FU = 0; FU < UU.length; FU++)
          if (UU[FU] !== uU[FU]) return !1;
        return !0
      },
      su = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      Gu = UU => "number" === typeof UU && !Number.isNaN(UU),
      Pu = (UU, uU) => {
        if (uU.includes("://")) return uU;
        if (UU.includes("://")) {
          const uU = UU.indexOf("?"); - 1 !== uU && (UU = UU.slice(0, uU))
        }
        let FU;
        if (uU.startsWith("/")) {
          const tU = UU.indexOf("://");
          if (-1 === tU) FU = uU;
          else {
            const aU = UU.indexOf("/", tU + 3);
            FU = -1 === aU ? UU + uU : UU.slice(0, aU) + uU
          }
        } else {
          const tU = UU.lastIndexOf("/");
          FU = -1 === tU ? uU : UU.slice(0, tU + 1) + uU
        }
        let tU = "";
        const aU = FU.indexOf("://");
        if (-1 !== aU) {
          const UU = FU.indexOf("/", aU + 3); - 1 !== UU && (tU = FU.slice(0, UU), FU = FU.slice(UU))
        }
        const gU = FU.split("/"),
          pU = [];
        for (const nU of gU) ".." === nU ? pU.pop() : "." !== nU && pU.push(nU);
        return tU + pU.join("/")
      },
      hu = (UU, uU) => {
        let FU = -1,
          tU = 1 / 0;
        for (let aU = 0; aU < UU.length; aU++) {
          const gU = uU(UU[aU]);
          gU < tU && (tU = gU, FU = aU)
        }
        return FU
      },
      Eu = (UU, uU) => {
        let FU = -1,
          tU = -1 / 0;
        for (let aU = 0; aU < UU.length; aU++) {
          const gU = uU(UU[aU]);
          gU > tU && (tU = gU, FU = aU)
        }
        return FU
      },
      yu = UU => {
        tU(Number.isInteger(UU.num)), tU(Number.isInteger(UU.den)), tU(0 !== UU.den);
        let uU = Math.abs(UU.num),
          FU = Math.abs(UU.den);
        for (; 0 !== FU;) {
          const UU = uU % FU;
          uU = FU, FU = UU
        }
        const aU = uU || 1;
        return {
          num: UU.num / aU,
          den: UU.den / aU
        }
      },
      cu = (UU, uU) => {
        if ("object" !== typeof UU || !UU) throw new TypeError(`${uU} must be an object.`);
        if (!Number.isInteger(UU.left) || UU.left < 0) throw new TypeError(`${uU}.left must be a non-negative integer.`);
        if (!Number.isInteger(UU.top) || UU.top < 0) throw new TypeError(`${uU}.top must be a non-negative integer.`);
        if (!Number.isInteger(UU.width) || UU.width < 0) throw new TypeError(`${uU}.width must be a non-negative integer.`);
        if (!Number.isInteger(UU.height) || UU.height < 0) throw new TypeError(`${uU}.height must be a non-negative integer.`)
      };
    let zu, Ju = 1;
    const Su = new Map,
      Zu = new Map,
      ju = () => "undefined" === typeof window,
      Qu = () => {
        const UU = new Map,
          uU = new Map;
        self.onmessage = FU => {
          const tU = FU.data;
          switch (tU.type) {
            case "set-timeout": {
              const uU = setTimeout((() => {
                UU.delete(tU.timerId), self.postMessage({
                  type: "fire",
                  timerId: tU.timerId
                })
              }), tU.delay);
              UU.set(tU.timerId, uU)
            }
            break;
            case "set-interval": {
              const UU = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: tU.timerId
                })
              }), tU.delay);
              uU.set(tU.timerId, UU)
            }
            break;
            case "clear-timeout": {
              const uU = UU.get(tU.timerId);
              void 0 !== uU && (clearTimeout(uU), UU.delete(tU.timerId))
            }
            break;
            case "clear-interval": {
              const UU = uU.get(tU.timerId);
              void 0 !== UU && (clearInterval(UU), uU.delete(tU.timerId))
            }
          }
        }
      },
      ru = () => {
        if (zu) return zu;
        const UU = `(${Qu.toString()})();`,
          uU = URL.createObjectURL(new Blob([UU], {
            type: "text/javascript"
          }));
        return zu = new Worker(uU), URL.revokeObjectURL(uU), zu.onmessage = UU => {
          const uU = UU.data,
            FU = Su.get(uU.timerId);
          if (FU) return Su.delete(uU.timerId), void FU();
          const tU = Zu.get(uU.timerId);
          tU && tU()
        }, zu
      },
      Iu = (UU, uU) => {
        if (ju()) return {
          id: setInterval(UU, uU)
        };
        const FU = Ju++;
        return Zu.set(FU, (() => {
          UU()
        })), ru().postMessage({
          type: "set-interval",
          timerId: FU,
          delay: uU
        }), {
          id: FU
        }
      },
      ku = UU => {
        ju() ? clearInterval(UU.id) : (tU("number" === typeof UU.id), Zu.delete(UU.id), ru().postMessage({
          type: "clear-interval",
          timerId: UU.id
        }))
      },
      Bu = UU => new Promise((uU => setTimeout(uU, UU))),
      Mu = UU => Array.isArray(UU) ? UU : [UU];
    class Xu {
      constructor() {
        this._listeners = new Map
      }
      on(UU, uU, FU) {
        this._listeners.has(UU) || this._listeners.set(UU, new Set);
        const tU = {
          eo: uU,
          once: FU?.once ?? !1
        };
        return this._listeners.get(UU).add(tU), () => {
          this._listeners.get(UU)?.delete(tU)
        }
      }
      _emit() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        const [tU, aU] = uU, gU = this._listeners.get(tU);
        if (gU)
          for (const nU of gU) {
            try {
              nU.eo(aU)
            } catch (pU) {
              console.error(pU)
            }
            nU.once && gU.delete(nU)
          }
      }
    }
    const Ru = UU => null !== UU && "object" === typeof UU && Object.getPrototypeOf(UU) === Object.prototype && Object.values(UU).every((UU => "string" === typeof UU))
  },
  43365: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => rF,
      g: () => IF,
      j: () => QF,
      m: () => ZF,
      q: () => BF
    });
    var tU = FU(43372),
      aU = FU(43382);
    var gU;
    ! function(UU) {
      UU[UU.FrameCount = 1] = "FrameCount", UU[UU.FileSize = 2] = "FileSize", UU[UU.Toc = 4] = "Toc"
    }(gU || (gU = {}));
    var pU = FU(43392),
      nU = FU(43354);
    class NU {
      constructor(UU, uU, FU, tU, aU) {
        this.bytes = UU, this.view = uU, this.offset = FU, this.start = tU, this.end = aU, this.bufferPos = tU - FU
      }
      static tempFromBytes(UU) {
        return new NU(UU, (0, nU.qd)(UU), 0, 0, UU.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(UU) {
        this.bufferPos = UU - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(UU) {
        this.bufferPos += UU
      }
      slice(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - UU;
        if (UU < this.start || UU + uU > this.end) throw new RangeError("Slicing outside of original slice.");
        return new NU(this.bytes, this.view, this.offset, UU, UU + uU)
      }
    }
    const dU = (UU, uU) => {
        if (UU.filePos < UU.start || UU.filePos + uU > UU.end) throw new RangeError(`Tried reading [${UU.filePos}, ${UU.filePos+uU}), but slice is [${UU.start}, ${UU.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      AU = (UU, uU) => {
        dU(UU, uU);
        const FU = UU.bytes.subarray(UU.bufferPos, UU.bufferPos + uU);
        return UU.bufferPos += uU, FU
      };
    var oU, WU;
    ! function(UU) {
      UU[UU.Unsynchronisation = 128] = "Unsynchronisation", UU[UU.ExtendedHeader = 64] = "ExtendedHeader", UU[UU.ExperimentalIndicator = 32] = "ExperimentalIndicator", UU[UU.Footer = 16] = "Footer"
    }(oU || (oU = {})),
    function(UU) {
      UU[UU.ISO_8859_1 = 0] = "ISO_8859_1", UU[UU.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", UU[UU.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", UU[UU.UTF_8 = 3] = "UTF_8"
    }(WU || (WU = {}));
    var KU = FU(43361);
    class xU {
      constructor(UU) {
        this.mutex = new nU.d, this.trackTimestampInfo = new WeakMap, this.output = UU
      }
      onTrackClose(UU) {}
      validateTimestamp(UU, uU, FU) {
        let tU = this.trackTimestampInfo.get(UU);
        if (tU) {
          if (FU && (tU.maxTimestampBeforeLastKeyPacket = tU.maxTimestamp), null !== tU.maxTimestampBeforeLastKeyPacket && uU < tU.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${uU}s, but largest timestamp is ${tU.maxTimestampBeforeLastKeyPacket}s.`);
          tU.maxTimestamp = Math.max(tU.maxTimestamp, uU)
        } else {
          if (!FU) throw new Error("First packet must be a key packet.");
          tU = {
            maxTimestamp: uU,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(UU, tU)
        }
      }
    }
    var LU = FU(43387),
      eU = FU(43380);
    var bU = FU(43401),
      qU = FU(43394);
    class CU {
      constructor(UU) {
        this.writer = UU, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(UU) {
        this.helperView.setUint32(0, UU, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(UU) {
        this.helperView.setUint32(0, Math.floor(UU / 2 ** 32), !1), this.helperView.setUint32(4, UU, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(UU) {
        for (let uU = 0; uU < UU.length; uU++) this.helperView.setUint8(uU % 8, UU.charCodeAt(uU)), uU % 8 === 7 && this.writer.write(this.helper);
        UU.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, UU.length % 8))
      }
      writeBox(UU) {
        if (this.offsets.set(UU, this.writer.getPos()), UU.contents && !UU.children) this.writeBoxHeader(UU, UU.size ?? UU.contents.byteLength + 8), this.writer.write(UU.contents);
        else {
          const uU = this.writer.getPos();
          if (this.writeBoxHeader(UU, 0), UU.contents && this.writer.write(UU.contents), UU.children)
            for (const aU of UU.children) aU && this.writeBox(aU);
          const FU = this.writer.getPos(),
            tU = UU.size ?? FU - uU;
          this.writer.seek(uU), this.writeBoxHeader(UU, tU), this.writer.seek(FU)
        }
      }
      writeBoxHeader(UU, uU) {
        this.writeU32(UU.largeSize ? 1 : uU), this.writeAscii(UU.type), UU.largeSize && this.writeU64(uU)
      }
      measureBoxHeader(UU) {
        return 8 + (UU.largeSize ? 8 : 0)
      }
      patchBox(UU) {
        const uU = this.offsets.get(UU);
        (0, nU.P)(void 0 !== uU);
        const FU = this.writer.getPos();
        this.writer.seek(uU), this.writeBox(UU), this.writer.seek(FU)
      }
      measureBox(UU) {
        if (UU.contents && !UU.children) {
          return this.measureBoxHeader(UU) + UU.contents.byteLength
        } {
          let uU = this.measureBoxHeader(UU);
          if (UU.contents && (uU += UU.contents.byteLength), UU.children)
            for (const FU of UU.children) FU && (uU += this.measureBox(FU));
          return uU
        }
      }
    }
    const vU = new Uint8Array(8),
      iU = new DataView(vU.buffer),
      sU = UU => [(UU % 256 + 256) % 256],
      GU = UU => (iU.setUint16(0, UU, !1), [vU[0], vU[1]]),
      PU = UU => (iU.setInt16(0, UU, !1), [vU[0], vU[1]]),
      hU = UU => (iU.setUint32(0, UU, !1), [vU[1], vU[2], vU[3]]),
      EU = UU => (iU.setUint32(0, UU, !1), [vU[0], vU[1], vU[2], vU[3]]),
      yU = UU => (iU.setInt32(0, UU, !1), [vU[0], vU[1], vU[2], vU[3]]),
      cU = UU => (iU.setUint32(0, Math.floor(UU / 2 ** 32), !1), iU.setUint32(4, UU, !1), [vU[0], vU[1], vU[2], vU[3], vU[4], vU[5], vU[6], vU[7]]),
      zU = UU => (iU.setInt32(0, Math.floor(UU / 2 ** 32), !1), iU.setUint32(4, UU, !1), [vU[0], vU[1], vU[2], vU[3], vU[4], vU[5], vU[6], vU[7]]),
      JU = UU => (iU.setInt16(0, 256 * UU, !1), [vU[0], vU[1]]),
      SU = UU => (iU.setInt32(0, 65536 * UU, !1), [vU[0], vU[1], vU[2], vU[3]]),
      ZU = UU => (iU.setInt32(0, 2 ** 30 * UU, !1), [vU[0], vU[1], vU[2], vU[3]]),
      jU = (UU, uU) => {
        const FU = [];
        let tU = UU;
        do {
          let UU = 127 & tU;
          tU >>= 7, FU.length > 0 && (UU |= 128), FU.push(UU), void 0 !== uU && uU--
        } while (tU > 0 || uU);
        return FU.reverse()
      },
      QU = function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FU = Array(UU.length).fill(null).map(((uU, FU) => UU.charCodeAt(FU)));
        return uU && FU.push(0), FU
      },
      rU = UU => [SU(UU[0]), SU(UU[1]), ZU(UU[2]), SU(UU[3]), SU(UU[4]), ZU(UU[5]), SU(UU[6]), SU(UU[7]), ZU(UU[8])],
      IU = (UU, uU, FU) => ({
        type: UU,
        contents: uU && new Uint8Array(uU.flat(10)),
        children: FU
      }),
      kU = (UU, uU, FU, tU, aU) => IU(UU, [sU(uU), hU(FU), tU ?? []], aU),
      BU = () => IU("styp", [QU("iso5"), EU(0), QU("iso5"), QU("iso6"), QU("mp41"), QU("cmfc"), QU("dash")]),
      MU = (UU, uU) => {
        const FU = Math.max(0, UU.minWrittenTimestamp);
        let tU = Math.max(0, UU.maxWrittenEndTimestamp - FU);
        return Number.isFinite(tU) || (tU = 0), kU("sidx", 1, 0, [EU(1), EU(AF), cU(WF(FU, AF)), cU(0), GU(0), GU(1), EU(2147483647 & uU), EU(WF(tU, AF)), EU(0)])
      },
      XU = UU => ({
        type: "mdat",
        largeSize: UU
      }),
      RU = UU => IU("moov", void 0, [fU(UU.creationTime, UU.trackDatas), ...UU.trackDatas.map((uU => lU(uU, UU.creationTime))), UU.isFragmented ? Ju(UU.trackDatas) : null, Ou(UU)]),
      fU = (UU, uU) => {
        const FU = Math.max(0, ...uU.map((UU => Math.max(0, WF(KF(UU), AF) + WF(UU.startTimestampOffset ?? 0, AF))))),
          tU = Math.max(0, ...uU.map((UU => UU.track.id))) + 1,
          aU = !(0, nU.bc)(UU) || !(0, nU.bc)(FU),
          gU = aU ? cU : EU;
        return kU("mvhd", +aU, 0, [gU(UU), gU(UU), EU(AF), gU(FU), SU(1), JU(1), Array(10).fill(0), rU(nU.q), Array(24).fill(0), EU(tU)])
      },
      lU = (UU, uU) => {
        const FU = oF(UU),
          tU = null !== UU.startTimestampOffset && 0 !== UU.startTimestampOffset;
        return IU("trak", void 0, [OU(UU, uU), tU ? TU(UU) : null, HU(UU, uU), void 0 !== FU.name ? IU("udta", void 0, [IU("name", [...nU.ld.encode(FU.name)])]) : null])
      },
      OU = (UU, uU) => {
        const FU = Math.max(0, WF(KF(UU), AF) + WF(UU.startTimestampOffset ?? 0, AF)),
          tU = !(0, nU.bc)(uU) || !(0, nU.bc)(FU),
          aU = tU ? cU : EU;
        let gU;
        if ("video" === UU.type && UU.track.metadata.transformationMatrix) gU = UU.track.metadata.transformationMatrix;
        else if ("video" === UU.type) {
          const {
            rotation: uU,
            flip: FU
          } = UU.track.metadata, tU = (0, nU.tc)((0, nU.Nc)(uU ?? 0), (0, nU.Wc)(FU ? -1 : 1, 1));
          gU = (0, nU.ab)(tU, UU.info.width, UU.info.height)
        } else gU = nU.q;
        let pU = 2;
        !1 !== UU.track.metadata.disposition?.default && (pU |= 1);
        const NU = "video" === UU.type ? 0 : "audio" === UU.type ? 1 : "subtitle" === UU.type ? 2 : (0, nU.N)(UU);
        return kU("tkhd", +tU, pU, [aU(uU), aU(uU), EU(UU.track.id), EU(0), aU(FU), Array(8).fill(0), GU(0), GU(NU), JU("audio" === UU.type ? 1 : 0), GU(0), rU(gU), SU("video" === UU.type ? UU.info.width : 0), SU("video" === UU.type ? UU.info.height : 0)])
      },
      TU = UU => {
        const uU = UU.startTimestampOffset;
        if ((0, nU.P)(null !== uU), uU > 0) {
          const FU = WF(uU, AF),
            tU = WF(KF(UU), AF),
            aU = !(0, nU.bc)(FU) || !(0, nU.bc)(tU),
            gU = aU ? cU : EU,
            pU = aU ? zU : yU;
          return IU("edts", void 0, [kU("elst", aU ? 1 : 0, 0, [EU(2), gU(FU), pU(-1), SU(1), gU(tU), pU(0), SU(1)])])
        } {
          const FU = WF(-uU, UU.timescale),
            tU = Math.max(0, WF(KF(UU), AF) + WF(uU, AF)),
            aU = !(0, nU.Sb)(FU) || !(0, nU.bc)(tU),
            gU = aU ? cU : EU,
            pU = aU ? zU : yU;
          return IU("edts", void 0, [kU("elst", aU ? 1 : 0, 0, [EU(1), gU(tU), pU(FU), SU(1)])])
        }
      },
      HU = (UU, uU) => IU("mdia", void 0, [mU(UU, uU), VU(!0, wU[UU.type], YU[UU.type]), DU(UU)]),
      mU = (UU, uU) => {
        const FU = WF(KF(UU), UU.timescale),
          tU = !(0, nU.bc)(uU) || !(0, nU.bc)(FU),
          aU = tU ? cU : EU;
        return kU("mdhd", +tU, 0, [aU(uU), aU(uU), EU(UU.timescale), aU(FU), GU(pF(UU.track.metadata.languageCode ?? nU.F)), GU(0)])
      },
      wU = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      YU = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      VU = function(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return kU("hdlr", 0, 0, [UU ? QU("mhlr") : EU(0), QU(uU), QU(tU), EU(0), EU(0), QU(FU, !0)])
      },
      DU = UU => IU("minf", void 0, [Uu[UU.type](), uu(), au(UU)]),
      Uu = {
        video: () => kU("vmhd", 0, 1, [GU(0), GU(0), GU(0), GU(0)]),
        audio: () => kU("smhd", 0, 0, [GU(0), GU(0)]),
        subtitle: () => kU("nmhd", 0, 0)
      },
      uu = () => IU("dinf", void 0, [Fu()]),
      Fu = () => kU("dref", 0, 0, [EU(1)], [tu()]),
      tu = () => kU("url ", 0, 1),
      au = UU => {
        const uU = UU.compositionTimeOffsetTable.length > 1 || UU.compositionTimeOffsetTable.some((UU => 0 !== UU.sampleCompositionTimeOffset));
        return IU("stbl", void 0, [gu(UU), Gu(UU), uU ? cu(UU) : null, uU ? zu(UU) : null, hu(UU), Eu(UU), yu(UU), Pu(UU)])
      },
      gu = UU => {
        let uU;
        if ("video" === UU.type) uU = pu(UF(UU.track.source._codec, UU.info.decoderConfig.codec), UU);
        else if ("audio" === UU.type) {
          const FU = FF(UU.track.source._codec, UU.info.decoderConfig.codec, UU.muxer.isQuickTime);
          (0, nU.P)(FU), uU = ou(FU, UU)
        } else "subtitle" === UU.type && (uU = su(aF[UU.track.source._codec], UU));
        return (0, nU.P)(uU), kU("stsd", 0, 0, [EU(1)], [uU])
      },
      pu = (UU, uU) => IU(UU, [Array(6).fill(0), GU(1), GU(0), GU(0), Array(12).fill(0), GU(uU.info.width), GU(uU.info.height), EU(4718592), EU(4718592), EU(0), GU(1), sU(qU.b.length), QU(qU.b), Array(31 - qU.b.length).fill(0), GU(uU.info.hasAlphaChannel ? 32 : 24), PU(65535)], [uF[uU.track.source._codec]?.(uU) ?? null, Nu(uU), (0, nU.kb)(uU.info.decoderConfig.colorSpace) ? null : du(uU), nu(uU)]),
      nu = UU => 0 === UU.avgBitrate && 0 === UU.maxBitrate ? null : IU("btrt", [EU(0), EU(UU.maxBitrate), EU(UU.avgBitrate)]),
      Nu = UU => UU.info.pixelAspectRatio.num === UU.info.pixelAspectRatio.den ? null : IU("pasp", [EU(UU.info.pixelAspectRatio.num), EU(UU.info.pixelAspectRatio.den)]),
      du = UU => {
        const uU = UU.info.decoderConfig.colorSpace;
        return IU("colr", [QU(UU.muxer.isQuickTime ? "nclc" : "nclx"), GU(null != uU?.primaries ? nU.h[uU.primaries] : 2), GU(null != uU?.transfer ? nU.y[uU.transfer] : 2), GU(null != uU?.matrix ? nU.r[uU.matrix] : 2), UU.muxer.isQuickTime ? [] : sU((uU?.fullRange ? 1 : 0) << 7)])
      },
      Au = UU => {
        if (!UU.info.decoderConfig) return null;
        const uU = UU.info.decoderConfig,
          FU = uU.codec.split("."),
          tU = Number(FU[1]),
          aU = Number(FU[2]),
          gU = (Number(FU[3]) << 4) + ((FU[4] ? Number(FU[4]) : 1) << 1) + (FU[8] ? Number(FU[8]) : Number(uU.colorSpace?.fullRange ?? 0)),
          pU = FU[5] ? Number(FU[5]) : uU.colorSpace?.primaries ? nU.h[uU.colorSpace.primaries] : 1,
          NU = FU[6] ? Number(FU[6]) : uU.colorSpace?.transfer ? nU.y[uU.colorSpace.transfer] : 1,
          dU = FU[7] ? Number(FU[7]) : uU.colorSpace?.matrix ? nU.r[uU.colorSpace.matrix] : 1;
        return kU("vpcC", 1, 0, [sU(tU), sU(aU), sU(gU), sU(pU), sU(NU), sU(dU), GU(0)])
      },
      ou = (UU, uU) => {
        let FU, tU = 0,
          gU = 16;
        const pU = aU.n.includes(uU.track.source._codec);
        if (pU) {
          const UU = uU.track.source._codec,
            {
              sampleSize: FU
            } = (0, aU.S)(UU);
          gU = 8 * FU, gU > 16 && (tU = 1)
        }
        if (uU.muxer.isQuickTime && (tU = 1), 0 === tU) FU = [Array(6).fill(0), GU(1), GU(tU), GU(0), EU(0), GU(uU.info.numberOfChannels), GU(gU), GU(0), GU(0), GU(uU.info.sampleRate < 65536 ? uU.info.sampleRate : 0), GU(0)];
        else {
          const UU = pU ? 0 : -2;
          FU = [Array(6).fill(0), GU(1), GU(tU), GU(0), EU(0), GU(uU.info.numberOfChannels), GU(Math.min(gU, 16)), PU(UU), GU(0), GU(uU.info.sampleRate < 65536 ? uU.info.sampleRate : 0), GU(0), pU ? [EU(1), EU(gU / 8), EU(uU.info.numberOfChannels * gU / 8)] : [EU(0), EU(0), EU(0)], EU(2)]
        }
        return IU(UU, FU, [tF(uU.track.source._codec, uU.muxer.isQuickTime)?.(uU) ?? null, nu(uU)])
      },
      Wu = UU => {
        let uU;
        switch (UU.track.source._codec) {
          case "aac":
            uU = 64;
            break;
          case "mp3":
            uU = 107;
            break;
          case "vorbis":
            uU = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${UU.track.source._codec}`)
        }
        let FU = [...sU(uU), ...sU(21), ...hU(0), ...EU(UU.maxBitrate), ...EU(UU.avgBitrate)];
        if (UU.info.decoderConfig.description) {
          const uU = (0, nU.td)(UU.info.decoderConfig.description);
          FU = [...FU, ...sU(5), ...jU(uU.byteLength), ...uU]
        }
        return FU = [...GU(1), ...sU(0), ...sU(4), ...jU(FU.length), ...FU, ...sU(6), ...sU(1), ...sU(2)], FU = [...sU(3), ...jU(FU.length), ...FU], kU("esds", 0, 0, FU)
      },
      Ku = UU => IU("wave", void 0, [xu(UU), Lu(UU), IU("\0\0\0\0")]),
      xu = UU => IU("frma", [QU(FF(UU.track.source._codec, UU.info.decoderConfig.codec, UU.muxer.isQuickTime))]),
      Lu = UU => {
        const {
          littleEndian: uU
        } = (0, aU.S)(UU.track.source._codec);
        return IU("enda", [GU(+uU)])
      },
      eu = UU => {
        let uU = UU.info.numberOfChannels,
          FU = 3840,
          tU = UU.info.sampleRate,
          aU = 0,
          gU = 0,
          pU = new Uint8Array(0);
        const NU = UU.info.decoderConfig?.description;
        if (NU) {
          (0, nU.P)(NU.byteLength >= 18);
          const UU = (0, nU.td)(NU),
            dU = (0, LU.gb)(UU);
          uU = dU.outputChannelCount, FU = dU.preSkip, tU = dU.inputSampleRate, aU = dU.outputGain, gU = dU.channelMappingFamily, dU.channelMappingTable && (pU = dU.channelMappingTable)
        }
        return IU("dOps", [sU(0), sU(uU), GU(FU), EU(tU), PU(aU), sU(gU), ...pU])
      },
      bu = UU => {
        const uU = UU.info.decoderConfig?.description;
        (0, nU.P)(uU);
        const FU = (0, nU.td)(uU);
        return kU("dfLa", 0, 0, [...FU.subarray(4)])
      },
      qu = UU => {
        const {
          littleEndian: uU,
          sampleSize: FU
        } = (0, aU.S)(UU.track.source._codec);
        return kU("pcmC", 0, 0, [sU(+uU), sU(8 * FU)])
      },
      Cu = UU => {
        (0, nU.P)(UU.info.primingPacket);
        const uU = (0, LU.Y)(UU.info.primingPacket.data);
        if (!uU) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const FU = new Uint8Array(3),
          tU = new eU.e(FU);
        return tU.writeBits(2, uU.fscod), tU.writeBits(5, uU.bsid), tU.writeBits(3, uU.bsmod), tU.writeBits(3, uU.acmod), tU.writeBits(1, uU.lfeon), tU.writeBits(5, uU.bitRateCode), tU.writeBits(5, 0), IU("dac3", [...FU])
      },
      vu = UU => {
        (0, nU.P)(UU.info.primingPacket);
        const uU = (0, LU.cb)(UU.info.primingPacket.data);
        if (!uU) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let FU = 16;
        for (const pU of uU.substreams) FU += 23, pU.numDepSub > 0 ? FU += 9 : FU += 1;
        const tU = Math.ceil(FU / 8),
          aU = new Uint8Array(tU),
          gU = new eU.e(aU);
        gU.writeBits(13, uU.dataRate), gU.writeBits(3, uU.substreams.length - 1);
        for (const pU of uU.substreams) gU.writeBits(2, pU.fscod), gU.writeBits(5, pU.bsid), gU.writeBits(1, 0), gU.writeBits(1, 0), gU.writeBits(3, pU.bsmod), gU.writeBits(3, pU.acmod), gU.writeBits(1, pU.lfeon), gU.writeBits(3, 0), gU.writeBits(4, pU.numDepSub), pU.numDepSub > 0 ? gU.writeBits(9, pU.chanLoc) : gU.writeBits(1, 0);
        return IU("dec3", [...aU])
      },
      iu = UU => {
        (0, nU.P)(UU.info.primingPacket);
        const uU = (0, LU.ab)(UU.info.primingPacket.data);
        if (!uU) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return IU("ddts", [...(0, LU.s)(uU)])
      },
      su = (UU, uU) => IU(UU, [Array(6).fill(0), GU(1)], [gF[uU.track.source._codec](uU), nu(uU)]),
      Gu = UU => kU("stts", 0, 0, [EU(UU.timeToSampleTable.length), UU.timeToSampleTable.map((UU => [EU(UU.sampleCount), EU(UU.sampleDelta)]))]),
      Pu = UU => {
        if (UU.samples.every((UU => "key" === UU.type))) return null;
        const uU = [...UU.samples.entries()].filter((UU => {
          let [, uU] = UU;
          return "key" === uU.type
        }));
        return kU("stss", 0, 0, [EU(uU.length), uU.map((UU => {
          let [uU] = UU;
          return EU(uU + 1)
        }))])
      },
      hu = UU => kU("stsc", 0, 0, [EU(UU.compactlyCodedChunkTable.length), UU.compactlyCodedChunkTable.map((UU => [EU(UU.firstChunk), EU(UU.samplesPerChunk), EU(1)]))]),
      Eu = UU => {
        if ("audio" === UU.type && UU.info.requiresPcmTransformation) {
          const {
            sampleSize: uU
          } = (0, aU.S)(UU.track.source._codec);
          return kU("stsz", 0, 0, [EU(uU * UU.info.numberOfChannels), EU(UU.samples.reduce(((uU, FU) => uU + WF(FU.duration, UU.timescale)), 0))])
        }
        return kU("stsz", 0, 0, [EU(0), EU(UU.samples.length), UU.samples.map((UU => EU(UU.size)))])
      },
      yu = UU => UU.finalizedChunks.length > 0 && (0, nU.ic)(UU.finalizedChunks).offset >= 2 ** 32 ? kU("co64", 0, 0, [EU(UU.finalizedChunks.length), UU.finalizedChunks.map((UU => cU(UU.offset)))]) : kU("stco", 0, 0, [EU(UU.finalizedChunks.length), UU.finalizedChunks.map((UU => EU(UU.offset)))]),
      cu = UU => kU("ctts", 1, 0, [EU(UU.compositionTimeOffsetTable.length), UU.compositionTimeOffsetTable.map((UU => [EU(UU.sampleCount), yU(UU.sampleCompositionTimeOffset)]))]),
      zu = UU => {
        let uU = 1 / 0,
          FU = -1 / 0,
          tU = 1 / 0,
          aU = -1 / 0;
        (0, nU.P)(UU.compositionTimeOffsetTable.length > 0), (0, nU.P)(UU.samples.length > 0);
        for (let pU = 0; pU < UU.compositionTimeOffsetTable.length; pU++) {
          const tU = UU.compositionTimeOffsetTable[pU];
          uU = Math.min(uU, tU.sampleCompositionTimeOffset), FU = Math.max(FU, tU.sampleCompositionTimeOffset)
        }
        for (let pU = 0; pU < UU.samples.length; pU++) {
          const uU = UU.samples[pU];
          tU = Math.min(tU, WF(uU.timestamp, UU.timescale)), aU = Math.max(aU, WF(uU.timestamp + uU.duration, UU.timescale))
        }
        const gU = Math.max(-uU, 0);
        return aU >= 2 ** 31 ? null : kU("cslg", 0, 0, [yU(gU), yU(uU), yU(FU), yU(tU), yU(aU)])
      },
      Ju = UU => IU("mvex", void 0, UU.map(Su)),
      Su = UU => kU("trex", 0, 0, [EU(UU.track.id), EU(1), EU(0), EU(0), EU(0)]),
      Zu = (UU, uU) => IU("moof", void 0, [ju(UU), ...uU.map(ru)]),
      ju = UU => kU("mfhd", 0, 0, [EU(UU)]),
      Qu = UU => {
        let uU = 0,
          FU = 0;
        const tU = "delta" === UU.type;
        return FU |= +tU, uU |= tU ? 1 : 2, uU << 24 | FU << 16
      },
      ru = UU => IU("traf", void 0, [Iu(UU), ku(UU), Bu(UU)]),
      Iu = UU => {
        (0, nU.P)(UU.currentChunk);
        let uU = 0;
        uU |= 8, uU |= 16, uU |= 32, uU |= 131072;
        const FU = UU.currentChunk.samples[1] ?? UU.currentChunk.samples[0],
          tU = {
            duration: FU.timescaleUnitsToNextSample,
            size: FU.size,
            flags: Qu(FU)
          };
        return kU("tfhd", 0, 131128, [EU(UU.track.id), EU(tU.duration), EU(tU.size), EU(tU.flags)])
      },
      ku = UU => ((0, nU.P)(UU.currentChunk), kU("tfdt", 1, 0, [cU(WF(UU.currentChunk.startTimestamp, UU.timescale))])),
      Bu = UU => {
        (0, nU.P)(UU.currentChunk);
        const uU = UU.currentChunk.samples.map((UU => UU.timescaleUnitsToNextSample)),
          FU = UU.currentChunk.samples.map((UU => UU.size)),
          tU = UU.currentChunk.samples.map(Qu),
          aU = UU.currentChunk.samples.map((uU => WF(uU.timestamp - uU.decodeTimestamp, UU.timescale))),
          gU = new Set(uU),
          pU = new Set(FU),
          NU = new Set(tU),
          dU = new Set(aU),
          AU = 2 === NU.size && tU[0] !== tU[1],
          oU = gU.size > 1,
          WU = pU.size > 1,
          KU = !AU && NU.size > 1,
          xU = dU.size > 1 || [...dU].some((UU => 0 !== UU));
        let LU = 0;
        return LU |= 1, LU |= 4 * +AU, LU |= 256 * +oU, LU |= 512 * +WU, LU |= 1024 * +KU, LU |= 2048 * +xU, kU("trun", 1, LU, [EU(UU.currentChunk.samples.length), EU(UU.currentChunk.offset - UU.currentChunk.moofOffset || 0), AU ? EU(tU[0]) : [], UU.currentChunk.samples.map(((UU, gU) => [oU ? EU(uU[gU]) : [], WU ? EU(FU[gU]) : [], KU ? EU(tU[gU]) : [], xU ? yU(aU[gU]) : []]))])
      },
      Mu = UU => kU("tfra", 1, 0, [EU(UU.track.id), EU(63), EU(UU.finalizedChunks.length), UU.finalizedChunks.map((uU => [cU(WF(uU.samples[0].timestamp, UU.timescale)), cU(uU.moofOffset), EU(uU.trafIndex + 1), EU(1), EU(1)]))]),
      Xu = () => kU("mfro", 0, 0, [EU(0)]),
      Ru = () => IU("vtte"),
      fu = (UU, uU, FU, tU, aU) => IU("vttc", void 0, [null !== aU ? IU("vsid", [yU(aU)]) : null, null !== FU ? IU("iden", [...nU.ld.encode(FU)]) : null, null !== uU ? IU("ctim", [...nU.ld.encode((0, bU.c)(uU))]) : null, null !== tU ? IU("sttg", [...nU.ld.encode(tU)]) : null, IU("payl", [...nU.ld.encode(UU)])]),
      lu = UU => IU("vtta", [...nU.ld.encode(UU)]),
      Ou = UU => {
        const uU = [],
          FU = UU.format._options.metadataFormat ?? "auto",
          tU = UU.output._metadataTags;
        if ("mdir" === FU || "auto" === FU && !UU.isQuickTime) {
          const UU = Yu(tU);
          UU && uU.push(UU)
        } else if ("mdta" === FU) {
          const UU = Vu(tU);
          UU && uU.push(UU)
        } else("udta" === FU || "auto" === FU && UU.isQuickTime) && Tu(uU, UU.output._metadataTags);
        return 0 === uU.length ? null : IU("udta", void 0, uU)
      },
      Tu = (UU, uU) => {
        for (const {
            key: FU,
            value: tU
          }
          of(0, nU.fc)(uU)) switch (FU) {
          case "title":
            UU.push(Hu("\xa9nam", tU));
            break;
          case "description":
            UU.push(Hu("\xa9des", tU));
            break;
          case "artist":
            UU.push(Hu("\xa9ART", tU));
            break;
          case "album":
            UU.push(Hu("\xa9alb", tU));
            break;
          case "albumArtist":
            UU.push(Hu("albr", tU));
            break;
          case "genre":
            UU.push(Hu("\xa9gen", tU));
            break;
          case "date":
            UU.push(Hu("\xa9day", tU.toISOString().slice(0, 10)));
            break;
          case "comment":
            UU.push(Hu("\xa9cmt", tU));
            break;
          case "lyrics":
            UU.push(Hu("\xa9lyr", tU));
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
            (0, nU.N)(FU)
        }
        if (uU.raw)
          for (const FU in uU.raw) {
            const tU = uU.raw[FU];
            null == tU || 4 !== FU.length || UU.some((UU => UU.type === FU)) || ("string" === typeof tU ? UU.push(Hu(FU, tU)) : tU instanceof Uint8Array && UU.push(IU(FU, Array.from(tU))))
          }
      },
      Hu = (UU, uU) => {
        const FU = nU.ld.encode(uU);
        return IU(UU, [GU(FU.length), GU(pF("und")), Array.from(FU)])
      },
      mu = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      wu = (UU, uU) => {
        const FU = [];
        for (const {
            key: tU,
            value: aU
          }
          of(0, nU.fc)(UU)) switch (tU) {
          case "title":
            FU.push({
              key: uU ? "title" : "\xa9nam",
              value: Du(aU)
            });
            break;
          case "description":
            FU.push({
              key: uU ? "description" : "\xa9des",
              value: Du(aU)
            });
            break;
          case "artist":
            FU.push({
              key: uU ? "artist" : "\xa9ART",
              value: Du(aU)
            });
            break;
          case "album":
            FU.push({
              key: uU ? "album" : "\xa9alb",
              value: Du(aU)
            });
            break;
          case "albumArtist":
            FU.push({
              key: uU ? "album_artist" : "aART",
              value: Du(aU)
            });
            break;
          case "comment":
            FU.push({
              key: uU ? "comment" : "\xa9cmt",
              value: Du(aU)
            });
            break;
          case "genre":
            FU.push({
              key: uU ? "genre" : "\xa9gen",
              value: Du(aU)
            });
            break;
          case "beatsPerMinute":
            uU || FU.push({
              key: "tmpo",
              value: IU("data", [EU(21), EU(0), GU(aU)])
            });
            break;
          case "lyrics":
            FU.push({
              key: uU ? "lyrics" : "\xa9lyr",
              value: Du(aU)
            });
            break;
          case "date":
            FU.push({
              key: uU ? "date" : "\xa9day",
              value: Du(aU.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const UU of aU) "coverFront" === UU.kind && FU.push({
              key: "covr",
              value: IU("data", [EU(mu[UU.mimeType] ?? 0), EU(0), Array.from(UU.data)])
            });
            break;
          case "trackNumber":
            if (uU) {
              const uU = void 0 !== UU.tracksTotal ? `${aU}/${UU.tracksTotal}` : aU.toString();
              FU.push({
                key: "track",
                value: Du(uU)
              })
            } else FU.push({
              key: "trkn",
              value: IU("data", [EU(0), EU(0), GU(0), GU(aU), GU(UU.tracksTotal ?? 0), GU(0)])
            });
            break;
          case "discNumber":
            uU || FU.push({
              key: "disc",
              value: IU("data", [EU(0), EU(0), GU(0), GU(aU), GU(UU.discsTotal ?? 0), GU(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, nU.N)(tU)
        }
        if (UU.raw)
          for (const tU in UU.raw) {
            const aU = UU.raw[tU];
            null == aU || !uU && 4 !== tU.length || FU.some((UU => UU.key === tU)) || ("string" === typeof aU ? FU.push({
              key: tU,
              value: Du(aU)
            }) : aU instanceof Uint8Array ? FU.push({
              key: tU,
              value: IU("data", [EU(0), EU(0), Array.from(aU)])
            }) : aU instanceof KU.j && FU.push({
              key: tU,
              value: IU("data", [EU(mu[aU.mimeType] ?? 0), EU(0), Array.from(aU.data)])
            }))
          }
        return FU
      },
      Yu = UU => {
        const uU = wu(UU, !1);
        return 0 === uU.length ? null : kU("meta", 0, 0, void 0, [VU(!1, "mdir", "", "appl"), IU("ilst", void 0, uU.map((UU => IU(UU.key, void 0, [UU.value]))))])
      },
      Vu = UU => {
        const uU = wu(UU, !0);
        return 0 === uU.length ? null : IU("meta", void 0, [VU(!1, "mdta", ""), kU("keys", 0, 0, [EU(uU.length)], uU.map((UU => IU("mdta", [...nU.ld.encode(UU.key)])))), IU("ilst", void 0, uU.map(((UU, uU) => {
          const FU = String.fromCharCode(...EU(uU + 1));
          return IU(FU, void 0, [UU.value])
        })))])
      },
      Du = UU => IU("data", [EU(1), EU(0), ...nU.ld.encode(UU)]),
      UF = (UU, uU) => {
        switch (UU) {
          case "avc":
            return uU.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return uU
        }
      },
      uF = {
        avc: UU => UU.info.decoderConfig && IU("avcC", [...(0, nU.td)(UU.info.decoderConfig.description)]),
        hevc: UU => UU.info.decoderConfig && IU("hvcC", [...(0, nU.td)(UU.info.decoderConfig.description)]),
        vp8: Au,
        vp9: Au,
        av1: UU => IU("av1C", (0, aU.F)(UU.info.decoderConfig.codec)),
        prores: null
      },
      FF = (UU, uU, FU) => {
        switch (UU) {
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
            return uU
        }
        if (FU) switch (UU) {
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
        } else switch (UU) {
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
      tF = (UU, uU) => {
        switch (UU) {
          case "aac":
          case "mp3":
          case "vorbis":
            return Wu;
          case "opus":
            return eu;
          case "flac":
            return bu;
          case "ac3":
            return Cu;
          case "eac3":
            return vu;
          case "dts":
            return iu
        }
        if (uU) switch (UU) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return Ku
        } else switch (UU) {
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
            return qu
        }
        return null
      },
      aF = {
        webvtt: "wvtt"
      },
      gF = {
        webvtt: UU => IU("vttC", [...nU.ld.encode(UU.info.config.description)])
      },
      pF = UU => {
        (0, nU.P)(3 === UU.length);
        let uU = 0;
        for (let FU = 0; FU < 3; FU++) uU <<= 5, uU += UU.charCodeAt(FU) - 96;
        return uU
      };
    var nF = FU(43406),
      NF = FU(43414);
    const dF = UU => {
        const uU = UU.filePos,
          FU = AU(UU, 9),
          tU = new eU.e(FU);
        if (4095 !== tU.readBits(12)) return null;
        tU.skipBits(1);
        if (0 !== tU.readBits(2)) return null;
        const aU = tU.readBits(1),
          gU = tU.readBits(2) + 1,
          pU = tU.readBits(4);
        if (15 === pU) return null;
        tU.skipBits(1);
        const nU = tU.readBits(3);
        if (0 === nU) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        tU.skipBits(1), tU.skipBits(1), tU.skipBits(1), tU.skipBits(1);
        const NU = tU.readBits(13);
        tU.skipBits(11);
        const dU = tU.readBits(2) + 1;
        if (1 !== dU) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let oU = null;
        return 1 === aU ? UU.filePos -= 2 : oU = tU.readBits(16), {
          objectType: gU,
          samplingFrequencyIndex: pU,
          channelConfiguration: nU,
          frameLength: NU,
          numberOfAacFrames: dU,
          crcCheck: oU,
          startPos: uU
        }
      },
      AF = 57600,
      oF = UU => {
        const uU = {},
          FU = UU.track;
        return void 0 !== FU.metadata.name && (uU.name = FU.metadata.name), uU
      },
      WF = function(UU, uU) {
        const FU = UU * uU;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(FU) : FU
      },
      KF = UU => {
        if (0 === UU.samples.length) return 0;
        let uU = 1 / 0,
          FU = -1 / 0;
        for (let tU = 0; tU < UU.samples.length; tU++) {
          const aU = UU.samples[tU];
          aU.timestamp < uU && (uU = aU.timestamp), aU.timestamp + aU.duration > FU && (FU = aU.timestamp + aU.duration)
        }
        return uU === 1 / 0 ? 0 : FU - uU
      };
    class xF extends xU {
      constructor(UU, uU) {
        super(UU), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new NF.c, this.auxWriter = new nF.d(this.auxTarget, !1), this.auxBoxWriter = new CU(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, nU.Cc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = uU, this.formatOptions = {
          ...uU._options
        }, this.isQuickTime = uU instanceof IF, this.isCmaf = uU instanceof rF, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (uU instanceof rF ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const UU = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((UU => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : UU instanceof NF.c)), this.boxWriter = new CU(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof NF.c && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const UU = await this.output._getInitTarget(),
            uU = new nF.d(UU, !0);
          uU.start(), this.initWriter = uU, this.initBoxWriter = new CU(uU)
        }
        const uU = this.output.tracks.some((UU => UU.isVideoTrack() && "avc" === UU.source._codec));
        {
          const UU = this.initBoxWriter ?? this.boxWriter;
          if ((0, nU.P)(UU), this.formatOptions.onFtyp && UU.writer.startTrackingWrites(), UU.writeBox((UU => {
              const uU = 512;
              return UU.isQuickTime ? IU("ftyp", [QU("qt  "), EU(uU), QU("qt  ")]) : UU.fragmented ? UU.cmaf ? IU("ftyp", [QU("iso5"), EU(uU), QU("iso5"), QU("iso6"), QU("mp41"), QU("cmfc"), QU("dash")]) : IU("ftyp", [QU("iso5"), EU(uU), QU("iso5"), QU("iso6"), QU("mp41")]) : IU("ftyp", [QU("isom"), EU(uU), QU("isom"), UU.holdsAvc ? QU("avc1") : [], QU("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: uU,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: uU,
              start: FU
            } = UU.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(uU, FU)
          }
          this.ftypSize = UU.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const FU of this.output.tracks)
            if (void 0 === FU.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, nU.P)(this.writer), (0, nU.P)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = XU(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const FU of this.output.tracks) FU.isVideoTrack() && FU.metadata.decoderConfig ? this.getVideoTrackData(FU, FU.metadata.primingPacket ?? null, {
          decoderConfig: FU.metadata.decoderConfig
        }) : FU.isAudioTrack() && FU.metadata.decoderConfig && this.getAudioTrackData(FU, FU.metadata.primingPacket ?? null, {
          decoderConfig: FU.metadata.decoderConfig
        });
        UU()
      }
      allTracksAreKnown() {
        for (const UU of this.output.tracks)
          if (!UU.source._closed && !this.trackDatas.some((uU => uU.track === UU))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const UU = this.trackDatas.map((UU => {
          if ("video" === UU.type) return UU.info.decoderConfig.codec;
          if ("audio" === UU.type) return UU.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [UU.track.source._codec]
        }));
        return (UU => {
          let uU = (UU.hasVideo ? "video/" : UU.hasAudio ? "audio/" : "application/") + (UU.isQuickTime ? "quicktime" : "mp4");
          UU.codecStrings.length > 0 && (uU += `; codecs="${[...new Set(UU.codecStrings)].join(", ")}"`);
          return uU
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((UU => "video" === UU.type)),
          hasAudio: this.trackDatas.some((UU => "audio" === UU.type)),
          codecStrings: UU
        })
      }
      getVideoTrackData(UU, uU, FU) {
        const tU = this.trackDatas.find((uU => uU.track === UU));
        if (tU) return tU;
        (0, aU._)(FU, UU.source._codec), (0, nU.P)(FU), (0, nU.P)(FU.decoderConfig);
        const gU = {
          ...FU.decoderConfig
        };
        (0, nU.P)(void 0 !== gU.codedWidth), (0, nU.P)(void 0 !== gU.codedHeight);
        let pU = !1;
        if ("avc" !== UU.source._codec || gU.description) {
          if ("hevc" === UU.source._codec && !gU.description) {
            if (!uU) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const UU = (0, LU.N)(uU.data);
            if (!UU) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            gU.description = (0, LU.lb)(UU), pU = !0
          }
        } else {
          if (!uU) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const UU = (0, LU.G)(uU.data);
          if (!UU) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          gU.description = (0, LU.kb)(UU), pU = !0
        }
        const NU = (0, nU.pb)(1 / (UU.metadata.frameRate ?? AF), 1e6).den,
          dU = gU.displayAspectWidth,
          AU = gU.displayAspectHeight,
          oU = void 0 === dU || void 0 === AU ? {
            num: 1,
            den: 1
          } : (0, nU.gd)({
            num: dU * gU.codedHeight,
            den: AU * gU.codedWidth
          }),
          WU = "ap4h" === gU.codec || "ap4x" === gU.codec,
          KU = {
            muxer: this,
            track: UU,
            type: "video",
            info: {
              width: gU.codedWidth,
              height: gU.codedHeight,
              pixelAspectRatio: oU,
              decoderConfig: gU,
              requiresAnnexBTransformation: pU,
              hasAlphaChannel: WU
            },
            timescale: NU,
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
            avgBitrate: UU.source._nominalBitrate ?? UU.metadata.averageBitrate ?? 0,
            maxBitrate: UU.source._nominalBitrate ?? UU.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(KU), this.trackDatas.sort(((UU, uU) => UU.track.id - uU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), KU
      }
      getAudioTrackData(UU, uU, FU) {
        const gU = this.trackDatas.find((uU => uU.track === UU));
        if (gU) return gU;
        (0, aU.T)(FU, UU.source._codec), (0, nU.P)(FU), (0, nU.P)(FU.decoderConfig);
        const pU = {
          ...FU.decoderConfig
        };
        let dU = !1;
        if ("aac" === UU.source._codec && !pU.description) {
          if (!uU) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const UU = dF(NU.tempFromBytes(uU.data));
          if (!UU) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const FU = tU.e[UU.samplingFrequencyIndex],
            aU = tU.d[UU.channelConfiguration];
          if (void 0 === FU || void 0 === aU) throw new Error("Invalid ADTS frame header.");
          pU.description = (0, tU.h)({
            objectType: UU.objectType,
            outputSampleRate: FU,
            outputNumberOfChannels: aU
          }), dU = !0
        }
        if (!uU) {
          if ("ac3" === UU.source._codec || "eac3" === UU.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === UU.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const AU = {
          muxer: this,
          track: UU,
          type: "audio",
          info: {
            numberOfChannels: FU.decoderConfig.numberOfChannels,
            sampleRate: FU.decoderConfig.sampleRate,
            decoderConfig: pU,
            requiresPcmTransformation: !this.isFragmented && aU.n.includes(UU.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: dU,
            primingPacket: uU
          },
          timescale: pU.sampleRate,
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
          avgBitrate: UU.source._nominalBitrate ?? UU.metadata.averageBitrate ?? 0,
          maxBitrate: UU.source._nominalBitrate ?? UU.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(AU), this.trackDatas.sort(((UU, uU) => UU.track.id - uU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), AU
      }
      getSubtitleTrackData(UU, uU) {
        const FU = this.trackDatas.find((uU => uU.track === UU));
        if (FU) return FU;
        (0, aU.W)(uU), (0, nU.P)(uU), (0, nU.P)(uU.config);
        const tU = {
          muxer: this,
          track: UU,
          type: "subtitle",
          info: {
            config: uU.config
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
          avgBitrate: UU.source._nominalBitrate ?? UU.metadata.averageBitrate ?? 0,
          maxBitrate: UU.source._nominalBitrate ?? UU.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(tU), this.trackDatas.sort(((UU, uU) => UU.track.id - uU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), tU
      }
      async addEncodedVideoPacket(UU, uU, FU) {
        const tU = await this.mutex.acquire();
        try {
          const tU = this.getVideoTrackData(UU, uU, FU);
          let aU = uU.data;
          if (tU.info.requiresAnnexBTransformation) {
            const UU = [...(0, LU.T)(aU)].map((UU => aU.subarray(UU.offset, UU.offset + UU.length)));
            if (0 === UU.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            aU = (0, LU.w)(UU, 4)
          }
          this.validateTimestamp(tU.track, uU.timestamp, "key" === uU.type);
          const gU = this.createSampleForTrack(tU, aU, uU.timestamp, uU.duration, uU.type);
          await this.registerSample(tU, gU)
        } finally {
          tU()
        }
      }
      async addEncodedAudioPacket(UU, uU, FU) {
        const tU = await this.mutex.acquire();
        try {
          const tU = this.getAudioTrackData(UU, uU, FU);
          let gU = uU.data;
          if (tU.info.requiresAdtsStripping) {
            const UU = dF(NU.tempFromBytes(gU));
            if (!UU) throw new Error("Expected ADTS frame, didn't get one.");
            const uU = null === UU.crcCheck ? 7 : 9;
            gU = gU.subarray(uU)
          }
          this.validateTimestamp(tU.track, uU.timestamp, "key" === uU.type);
          let pU = uU.timestamp,
            nU = uU.duration;
          if (tU.info.requiresPcmTransformation) {
            const UU = (0, aU.S)(tU.info.decoderConfig.codec).sampleSize * tU.info.numberOfChannels;
            if (nU = gU.byteLength / UU / tU.info.sampleRate, null !== tU.info.expectedNextPcmPacketTimestamp) {
              const UU = pU - tU.info.expectedNextPcmPacketTimestamp;
              if (UU < .01) pU = tU.info.expectedNextPcmPacketTimestamp;
              else {
                const uU = await this.padWithSilence(tU, tU.info.expectedNextPcmPacketTimestamp, UU);
                pU = tU.info.expectedNextPcmPacketTimestamp + uU
              }
            }
            tU.info.expectedNextPcmPacketTimestamp = pU + nU
          }
          const dU = this.createSampleForTrack(tU, gU, pU, nU, uU.type);
          await this.registerSample(tU, dU)
        } finally {
          tU()
        }
      }
      async padWithSilence(UU, uU, FU) {
        const tU = WF(FU, UU.timescale);
        if (FU = tU / UU.timescale, tU > 0) {
          const {
            sampleSize: gU,
            silentValue: pU
          } = (0, aU.S)(UU.info.decoderConfig.codec), nU = tU * UU.info.numberOfChannels, NU = new Uint8Array(gU * nU).fill(pU), dU = this.createSampleForTrack(UU, new Uint8Array(NU.buffer), uU, FU, "key");
          await this.registerSample(UU, dU)
        }
        return FU
      }
      async addSubtitleCue(UU, uU, FU) {
        const tU = await this.mutex.acquire();
        try {
          const tU = this.getSubtitleTrackData(UU, FU);
          this.validateTimestamp(tU.track, uU.timestamp, !0), "webvtt" === UU.source._codec && (tU.cueQueue.push(uU), await this.processWebVTTCues(tU, uU.timestamp))
        } finally {
          tU()
        }
      }
      async processWebVTTCues(UU, uU) {
        for (; UU.cueQueue.length > 0;) {
          UU.lastCueEndTimestamp ??= Math.min(0, UU.cueQueue[0].timestamp);
          const FU = new Set([]);
          for (const dU of UU.cueQueue)(0, nU.P)(dU.timestamp <= uU), (0, nU.P)(UU.lastCueEndTimestamp <= dU.timestamp + dU.duration), FU.add(Math.max(dU.timestamp, UU.lastCueEndTimestamp)), FU.add(dU.timestamp + dU.duration);
          const tU = [...FU].sort(((UU, uU) => UU - uU)),
            aU = tU[0],
            gU = tU[1] ?? aU;
          if (uU < gU) break;
          if (UU.lastCueEndTimestamp < aU) {
            this.auxWriter.seek(0);
            const uU = Ru();
            this.auxBoxWriter.writeBox(uU);
            const FU = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              tU = this.createSampleForTrack(UU, FU, UU.lastCueEndTimestamp, aU - UU.lastCueEndTimestamp, "key");
            await this.registerSample(UU, tU), UU.lastCueEndTimestamp = aU
          }
          this.auxWriter.seek(0);
          for (let uU = 0; uU < UU.cueQueue.length; uU++) {
            const FU = UU.cueQueue[uU];
            if (FU.timestamp >= gU) break;
            bU.e.lastIndex = 0;
            const tU = bU.e.test(FU.text),
              pU = FU.timestamp + FU.duration;
            let nU = UU.cueToSourceId.get(FU);
            if (void 0 === nU && gU < pU && (nU = UU.nextSourceId++, UU.cueToSourceId.set(FU, nU)), FU.notes) {
              const UU = lu(FU.notes);
              this.auxBoxWriter.writeBox(UU)
            }
            const NU = fu(FU.text, tU ? aU : null, FU.identifier ?? null, FU.settings ?? null, nU ?? null);
            this.auxBoxWriter.writeBox(NU), pU === gU && UU.cueQueue.splice(uU--, 1)
          }
          const pU = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            NU = this.createSampleForTrack(UU, pU, aU, gU - aU, "key");
          await this.registerSample(UU, NU), UU.lastCueEndTimestamp = gU
        }
      }
      createSampleForTrack(UU, uU, FU, tU, aU) {
        return {
          timestamp: FU,
          decodeTimestamp: FU,
          duration: tU,
          data: uU,
          size: uU.byteLength,
          type: aU,
          timescaleUnitsToNextSample: WF(tU, UU.timescale)
        }
      }
      processTimestamps(UU, uU) {
        if (0 === UU.timestampProcessingQueue.length) return;
        if ("audio" === UU.type && UU.info.requiresPcmTransformation) {
          (0, nU.P)(!this.isFragmented), UU.startTimestampOffset ??= UU.timestampProcessingQueue[0].timestamp;
          let uU = 0;
          for (let FU = 0; FU < UU.timestampProcessingQueue.length; FU++) {
            const tU = UU.timestampProcessingQueue[FU];
            uU += WF(tU.duration, UU.timescale)
          }
          if (0 === UU.timeToSampleTable.length) UU.timeToSampleTable.push({
            sampleCount: uU,
            sampleDelta: 1
          });
          else {
            (0, nU.ic)(UU.timeToSampleTable).sampleCount += uU
          }
          return void(UU.timestampProcessingQueue.length = 0)
        }
        const FU = UU.timestampProcessingQueue.map((UU => UU.timestamp)).sort(((UU, uU) => UU - uU));
        this.isFragmented ? UU.startTimestampOffset ??= Math.min(FU[0], 0) : UU.startTimestampOffset ??= FU[0];
        for (let tU = 0; tU < UU.timestampProcessingQueue.length; tU++) {
          const uU = UU.timestampProcessingQueue[tU];
          uU.decodeTimestamp = FU[tU];
          const aU = WF(uU.timestamp - uU.decodeTimestamp, UU.timescale),
            gU = WF(uU.duration, UU.timescale);
          if (null !== UU.lastTimescaleUnits) {
            (0, nU.P)(UU.lastSample);
            const FU = WF(uU.decodeTimestamp, UU.timescale, !1),
              tU = Math.round(FU - UU.lastTimescaleUnits);
            if ((0, nU.P)(tU >= 0), UU.lastTimescaleUnits += tU, UU.lastSample.timescaleUnitsToNextSample = tU, !this.isFragmented) {
              let uU = (0, nU.ic)(UU.timeToSampleTable);
              if ((0, nU.P)(uU), 1 === uU.sampleCount) {
                uU.sampleDelta = tU;
                const FU = UU.timeToSampleTable[UU.timeToSampleTable.length - 2];
                FU && FU.sampleDelta === tU && (FU.sampleCount++, UU.timeToSampleTable.pop(), uU = FU)
              } else uU.sampleDelta !== tU && (uU.sampleCount--, UU.timeToSampleTable.push(uU = {
                sampleCount: 1,
                sampleDelta: tU
              }));
              uU.sampleDelta === gU ? uU.sampleCount++ : UU.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: gU
              });
              const FU = (0, nU.ic)(UU.compositionTimeOffsetTable);
              (0, nU.P)(FU), FU.sampleCompositionTimeOffset === aU ? FU.sampleCount++ : UU.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: aU
              })
            }
          } else UU.lastTimescaleUnits = WF(uU.decodeTimestamp, UU.timescale, !1), this.isFragmented || (UU.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: gU
          }), UU.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: aU
          }));
          UU.lastSample = uU
        }
        if (UU.timestampProcessingQueue.length = 0, (0, nU.P)(UU.lastSample), (0, nU.P)(null !== UU.lastTimescaleUnits), void 0 !== uU && 0 === UU.lastSample.timescaleUnitsToNextSample) {
          (0, nU.P)("key" === uU.type);
          const FU = WF(uU.timestamp, UU.timescale, !1),
            tU = Math.round(FU - UU.lastTimescaleUnits);
          UU.lastSample.timescaleUnitsToNextSample = tU
        }
      }
      async registerSample(UU, uU) {
        "key" === uU.type && this.processTimestamps(UU, uU), UU.timestampProcessingQueue.push(uU), this.isFragmented ? (UU.sampleQueue.push(uU), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(UU, uU) : await this.addSampleToTrack(UU, uU)
      }
      async addSampleToTrack(UU, uU) {
        if (!this.isFragmented && (UU.samples.push(uU), "reserve" === this.fastStart)) {
          const uU = UU.track.metadata.maximumPacketCount;
          if ((0, nU.P)(void 0 !== uU), UU.samples.length > uU) throw new Error(`Track #${UU.track.id} has already reached the maximum packet count (${uU}). Either add less packets or increase the maximum packet count.`)
        }
        let FU = !1;
        if (UU.currentChunk) {
          UU.currentChunk.startTimestamp = Math.min(UU.currentChunk.startTimestamp, uU.timestamp);
          const tU = uU.timestamp - UU.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const aU = this.trackDatas.every((FU => {
              if (UU === FU) return "key" === uU.type;
              const tU = FU.sampleQueue[0];
              return tU ? "key" === tU.type : FU.closed
            }));
            tU >= this.minimumFragmentDuration && aU && uU.timestamp > this.maxWrittenTimestamp && (FU = !0, await this.finalizeFragment())
          } else FU = tU >= .5
        } else FU = !0;
        FU && (UU.currentChunk && await this.finalizeCurrentChunk(UU), UU.currentChunk = {
          startTimestamp: uU.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, nU.P)(UU.currentChunk), UU.currentChunk.samples.push(uU), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, uU.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, uU.timestamp + uU.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, uU.timestamp))
      }
      async finalizeCurrentChunk(UU) {
        if ((0, nU.P)(!this.isFragmented), (0, nU.P)(this.writer), !UU.currentChunk) return;
        UU.finalizedChunks.push(UU.currentChunk), this.finalizedChunks.push(UU.currentChunk);
        let uU = UU.currentChunk.samples.length;
        if ("audio" === UU.type && UU.info.requiresPcmTransformation && (uU = UU.currentChunk.samples.reduce(((uU, FU) => uU + WF(FU.duration, UU.timescale)), 0)), 0 !== UU.compactlyCodedChunkTable.length && (0, nU.ic)(UU.compactlyCodedChunkTable).samplesPerChunk === uU || UU.compactlyCodedChunkTable.push({
            firstChunk: UU.finalizedChunks.length,
            samplesPerChunk: uU
          }), "in-memory" !== this.fastStart) {
          UU.currentChunk.offset = this.writer.getPos();
          for (const uU of UU.currentChunk.samples)(0, nU.P)(uU.data), this.writer.write(uU.data), uU.data = null;
          await this.writer.flush()
        } else UU.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, nU.P)(this.isFragmented), UU || this.allTracksAreKnown()) UU: for (;;) {
          let uU = null,
            FU = 1 / 0;
          for (const aU of this.trackDatas) {
            if (!UU && 0 === aU.sampleQueue.length && !aU.closed) break UU;
            aU.sampleQueue.length > 0 && aU.sampleQueue[0].timestamp < FU && (uU = aU, FU = aU.sampleQueue[0].timestamp)
          }
          if (!uU) break;
          const tU = uU.sampleQueue.shift();
          await this.addSampleToTrack(uU, tU)
        }
      }
      async finalizeFragment() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, nU.P)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const UU = this.initBoxWriter ?? this.boxWriter;
          (0, nU.P)(UU), this.formatOptions.onMoov && UU.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const uU = RU(this);
          if (UU.writeBox(uU), this.formatOptions.onMoov) {
            const {
              data: uU,
              start: FU
            } = UU.writer.stopTrackingWrites();
            this.formatOptions.onMoov(uU, FU)
          }
          if (this.isCmaf) {
            (0, nU.P)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new CU(this.writer);
            const UU = this.boxWriter.measureBox(BU()),
              uU = this.boxWriter.measureBox(MU(this, 0));
            this.segmentHeaderSize = UU + uU, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, nU.P)(this.writer), (0, nU.P)(this.boxWriter);
        const uU = this.trackDatas.filter((UU => UU.currentChunk));
        if (0 === uU.length) return void(UU && await this.writer.flush());
        const FU = this.nextFragmentNumber++,
          tU = Zu(FU, uU),
          aU = this.writer.getPos(),
          gU = aU + this.boxWriter.measureBox(tU);
        let pU = gU + 8,
          NU = 1 / 0;
        for (let KU = 0; KU < uU.length; KU++) {
          const UU = uU[KU];
          (0, nU.P)(UU.currentChunk), (0, nU.P)(null !== UU.startTimestampOffset), UU.currentChunk.offset = pU, UU.currentChunk.moofOffset = aU, UU.currentChunk.trafIndex = KU, UU.currentChunk.startTimestamp -= UU.startTimestampOffset;
          for (const uU of UU.currentChunk.samples) pU += uU.size, uU.timestamp -= UU.startTimestampOffset, uU.decodeTimestamp -= UU.startTimestampOffset;
          NU = Math.min(NU, UU.currentChunk.startTimestamp)
        }
        const dU = pU - gU,
          AU = dU >= 2 ** 32;
        if (AU)
          for (const nU of uU) nU.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const oU = Zu(FU, uU);
        if (this.boxWriter.writeBox(oU), this.formatOptions.onMoof) {
          const {
            data: UU,
            start: uU
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(UU, uU, NU)
        }(0, nU.P)(this.writer.getPos() === gU), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const WU = XU(AU);
        WU.size = dU, this.boxWriter.writeBox(WU), this.writer.seek(gU + (AU ? 16 : 8));
        for (const nU of uU)
          for (const UU of nU.currentChunk.samples) this.writer.write(UU.data), UU.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: UU,
            start: uU
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(UU, uU)
        }
        for (const nU of uU) nU.finalizedChunks.push(nU.currentChunk), this.finalizedChunks.push(nU.currentChunk), nU.currentChunk = null;
        UU && await this.writer.flush()
      }
      async registerSampleFastStartReserve(UU, uU) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(UU, uU)) : UU.sampleQueue.push(uU)
      }
      async createFastStartReserveMdat() {
        (0, nU.P)(this.writer), (0, nU.P)(this.boxWriter), this.ensureOneEnabledTrack();
        const UU = RU(this),
          uU = this.boxWriter.measureBox(UU) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, nU.P)(null !== this.ftypSize), this.writer.seek(this.ftypSize + uU), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = XU(!0), this.boxWriter.writeBox(this.mdat);
        for (const FU of this.trackDatas) {
          for (const UU of FU.sampleQueue) await this.addSampleToTrack(FU, UU);
          FU.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, nU.P)("reserve" === this.fastStart);
        let UU = 0;
        for (const uU of this.trackDatas) {
          const FU = uU.track.metadata.maximumPacketCount;
          (0, nU.P)(void 0 !== FU), UU += 8 * Math.ceil(2 / 3 * FU), UU += 4 * FU, UU += 8 * Math.ceil(2 / 3 * FU), UU += 12 * Math.ceil(2 / 3 * FU), UU += 4 * FU, UU += 8 * FU
        }
        return UU
      }
      async onTrackClose(UU) {
        const uU = await this.mutex.acquire(),
          FU = this.trackDatas.find((uU => uU.track === UU));
        FU && (FU.closed = !0, "subtitle" === FU.type && "webvtt" === UU.source._codec && await this.processWebVTTCues(FU, 1 / 0), this.processTimestamps(FU)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), uU()
      }
      ensureOneEnabledTrack() {
        for (const UU of ["video", "audio", "subtitle"]) {
          const uU = this.trackDatas.filter((uU => uU.type === UU));
          if (0 === uU.length) continue;
          if (!uU.some((UU => !1 !== UU.track.metadata.disposition?.default))) {
            const UU = uU[0];
            UU.track.metadata.disposition = {
              ...UU.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, nU.P)(this.isFragmented);
        const UU = await this.mutex.acquire();
        try {
          for (const UU of this.trackDatas) "subtitle" === UU.type && "webvtt" === UU.track.source._codec && await this.processWebVTTCues(UU, 1 / 0), this.processTimestamps(UU);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          UU()
        }
      }
      async finalize() {
        const UU = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const FU of this.trackDatas) FU.closed = !0, "subtitle" === FU.type && "webvtt" === FU.track.source._codec && await this.processWebVTTCues(FU, 1 / 0), this.processTimestamps(FU);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const FU of this.trackDatas) {
            await this.finalizeCurrentChunk(FU);
            const UU = KF(FU);
            if (UU > 0) {
              let uU = 0;
              for (const UU of FU.samples) uU += UU.size;
              FU.avgBitrate = Math.round(8 * uU / UU)
            } else FU.avgBitrate = 0;
            let uU = 0,
              tU = 0,
              aU = 0;
            for (let gU = 0; gU < FU.samples.length; gU++) {
              const UU = FU.samples[gU];
              for (tU += UU.size; UU.decodeTimestamp - FU.samples[uU].decodeTimestamp >= 1;) tU -= FU.samples[uU].size, uU++;
              aU = Math.max(aU, tU)
            }
            if (FU.maxBitrate = 8 * aU, null !== FU.startTimestampOffset)
              for (let gU = 0; gU < FU.samples.length; gU++) {
                const UU = FU.samples[gU];
                UU.timestamp -= FU.startTimestampOffset, UU.decodeTimestamp -= FU.startTimestampOffset
              }
          }
        if ((0, nU.P)(this.writer), (0, nU.P)(this.boxWriter), "in-memory" === this.fastStart) {
          let UU;
          this.mdat = XU(!1);
          for (let FU = 0; FU < 2; FU++) {
            const uU = RU(this),
              FU = this.boxWriter.measureBox(uU);
            UU = this.boxWriter.measureBox(this.mdat);
            let tU = this.writer.getPos() + FU + UU;
            for (const aU of this.finalizedChunks) {
              aU.offset = tU;
              for (const {
                  data: uU
                }
                of aU.samples)(0, nU.P)(uU), tU += uU.byteLength, UU += uU.byteLength
            }
            if (tU < 2 ** 32) break;
            UU >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const uU = RU(this);
          if (this.boxWriter.writeBox(uU), this.formatOptions.onMoov) {
            const {
              data: UU,
              start: uU
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(UU, uU)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = UU, this.boxWriter.writeBox(this.mdat);
          for (const FU of this.finalizedChunks)
            for (const UU of FU.samples)(0, nU.P)(UU.data), this.writer.write(UU.data), UU.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: UU,
              start: uU
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(UU, uU)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const UU = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(BU()), this.boxWriter.writeBox(MU(this, UU))
          } else {
            const UU = this.writer.getPos(),
              FU = (uU = this.trackDatas, IU("mfra", void 0, [...uU.map(Mu), Xu()]));
            this.boxWriter.writeBox(FU);
            const tU = this.writer.getPos() - UU;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(tU)
          }
        else {
          (0, nU.P)(this.mdat);
          const UU = this.boxWriter.offsets.get(this.mdat);
          (0, nU.P)(void 0 !== UU);
          const uU = this.writer.getPos() - UU;
          if (this.mdat.size = uU, this.mdat.largeSize = uU >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: UU,
              start: uU
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(UU, uU)
          }
          const FU = RU(this);
          if ("reserve" === this.fastStart) {
            (0, nU.P)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(FU);
            const UU = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: UU
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(FU);
          if (this.formatOptions.onMoov) {
            const {
              data: UU,
              start: uU
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(UU, uU)
          }
        }
        var uU;
        UU()
      }
    }
    class LF {
      constructor(UU) {
        this.value = UU
      }
    }
    class eF {
      constructor(UU) {
        this.value = UU
      }
    }
    class bF {
      constructor(UU) {
        this.value = UU
      }
    }
    class qF {
      constructor(UU) {
        this.value = UU
      }
    }
    var CF;
    ! function(UU) {
      UU[UU.EBML = 440786851] = "EBML", UU[UU.EBMLVersion = 17030] = "EBMLVersion", UU[UU.EBMLReadVersion = 17143] = "EBMLReadVersion", UU[UU.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", UU[UU.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", UU[UU.DocType = 17026] = "DocType", UU[UU.DocTypeVersion = 17031] = "DocTypeVersion", UU[UU.DocTypeReadVersion = 17029] = "DocTypeReadVersion", UU[UU.Void = 236] = "Void", UU[UU.Segment = 408125543] = "Segment", UU[UU.SeekHead = 290298740] = "SeekHead", UU[UU.Seek = 19899] = "Seek", UU[UU.SeekID = 21419] = "SeekID", UU[UU.SeekPosition = 21420] = "SeekPosition", UU[UU.Duration = 17545] = "Duration", UU[UU.Info = 357149030] = "Info", UU[UU.TimestampScale = 2807729] = "TimestampScale", UU[UU.MuxingApp = 19840] = "MuxingApp", UU[UU.WritingApp = 22337] = "WritingApp", UU[UU.Tracks = 374648427] = "Tracks", UU[UU.TrackEntry = 174] = "TrackEntry", UU[UU.TrackNumber = 215] = "TrackNumber", UU[UU.TrackUID = 29637] = "TrackUID", UU[UU.TrackType = 131] = "TrackType", UU[UU.FlagEnabled = 185] = "FlagEnabled", UU[UU.FlagDefault = 136] = "FlagDefault", UU[UU.FlagForced = 21930] = "FlagForced", UU[UU.FlagOriginal = 21934] = "FlagOriginal", UU[UU.FlagHearingImpaired = 21931] = "FlagHearingImpaired", UU[UU.FlagVisualImpaired = 21932] = "FlagVisualImpaired", UU[UU.FlagCommentary = 21935] = "FlagCommentary", UU[UU.FlagLacing = 156] = "FlagLacing", UU[UU.Name = 21358] = "Name", UU[UU.Language = 2274716] = "Language", UU[UU.LanguageBCP47 = 2274717] = "LanguageBCP47", UU[UU.CodecID = 134] = "CodecID", UU[UU.CodecPrivate = 25506] = "CodecPrivate", UU[UU.CodecDelay = 22186] = "CodecDelay", UU[UU.SeekPreRoll = 22203] = "SeekPreRoll", UU[UU.DefaultDuration = 2352003] = "DefaultDuration", UU[UU.Video = 224] = "Video", UU[UU.PixelWidth = 176] = "PixelWidth", UU[UU.PixelHeight = 186] = "PixelHeight", UU[UU.DisplayWidth = 21680] = "DisplayWidth", UU[UU.DisplayHeight = 21690] = "DisplayHeight", UU[UU.DisplayUnit = 21682] = "DisplayUnit", UU[UU.AlphaMode = 21440] = "AlphaMode", UU[UU.Audio = 225] = "Audio", UU[UU.SamplingFrequency = 181] = "SamplingFrequency", UU[UU.Channels = 159] = "Channels", UU[UU.BitDepth = 25188] = "BitDepth", UU[UU.SimpleBlock = 163] = "SimpleBlock", UU[UU.BlockGroup = 160] = "BlockGroup", UU[UU.Block = 161] = "Block", UU[UU.BlockAdditions = 30113] = "BlockAdditions", UU[UU.BlockMore = 166] = "BlockMore", UU[UU.BlockAdditional = 165] = "BlockAdditional", UU[UU.BlockAddID = 238] = "BlockAddID", UU[UU.BlockDuration = 155] = "BlockDuration", UU[UU.ReferenceBlock = 251] = "ReferenceBlock", UU[UU.Cluster = 524531317] = "Cluster", UU[UU.Timestamp = 231] = "Timestamp", UU[UU.Cues = 475249515] = "Cues", UU[UU.CuePoint = 187] = "CuePoint", UU[UU.CueTime = 179] = "CueTime", UU[UU.CueTrackPositions = 183] = "CueTrackPositions", UU[UU.CueTrack = 247] = "CueTrack", UU[UU.CueClusterPosition = 241] = "CueClusterPosition", UU[UU.Colour = 21936] = "Colour", UU[UU.MatrixCoefficients = 21937] = "MatrixCoefficients", UU[UU.TransferCharacteristics = 21946] = "TransferCharacteristics", UU[UU.Primaries = 21947] = "Primaries", UU[UU.Range = 21945] = "Range", UU[UU.Projection = 30320] = "Projection", UU[UU.ProjectionType = 30321] = "ProjectionType", UU[UU.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", UU[UU.ProjectionPosePitch = 30324] = "ProjectionPosePitch", UU[UU.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", UU[UU.Attachments = 423732329] = "Attachments", UU[UU.AttachedFile = 24999] = "AttachedFile", UU[UU.FileDescription = 18046] = "FileDescription", UU[UU.FileName = 18030] = "FileName", UU[UU.FileMediaType = 18016] = "FileMediaType", UU[UU.FileData = 18012] = "FileData", UU[UU.FileUID = 18094] = "FileUID", UU[UU.Chapters = 272869232] = "Chapters", UU[UU.Tags = 307544935] = "Tags", UU[UU.Tag = 29555] = "Tag", UU[UU.Targets = 25536] = "Targets", UU[UU.TargetTypeValue = 26826] = "TargetTypeValue", UU[UU.TargetType = 25546] = "TargetType", UU[UU.TagTrackUID = 25541] = "TagTrackUID", UU[UU.TagEditionUID = 25545] = "TagEditionUID", UU[UU.TagChapterUID = 25540] = "TagChapterUID", UU[UU.TagAttachmentUID = 25542] = "TagAttachmentUID", UU[UU.SimpleTag = 26568] = "SimpleTag", UU[UU.TagName = 17827] = "TagName", UU[UU.TagLanguage = 17530] = "TagLanguage", UU[UU.TagString = 17543] = "TagString", UU[UU.TagBinary = 17541] = "TagBinary", UU[UU.ContentEncodings = 28032] = "ContentEncodings", UU[UU.ContentEncoding = 25152] = "ContentEncoding", UU[UU.ContentEncodingOrder = 20529] = "ContentEncodingOrder", UU[UU.ContentEncodingScope = 20530] = "ContentEncodingScope", UU[UU.ContentCompression = 20532] = "ContentCompression", UU[UU.ContentCompAlgo = 16980] = "ContentCompAlgo", UU[UU.ContentCompSettings = 16981] = "ContentCompSettings", UU[UU.ContentEncryption = 20533] = "ContentEncryption"
    }(CF || (CF = {}));
    CF.EBML, CF.Segment, CF.SeekHead, CF.Info, CF.Cluster, CF.Tracks, CF.Cues, CF.Attachments, CF.Chapters, CF.Tags;
    const vF = UU => UU < 256 ? 1 : UU < 65536 ? 2 : UU < 1 << 24 ? 3 : UU < 2 ** 32 ? 4 : UU < 2 ** 40 ? 5 : 6,
      iF = UU => UU < 256n ? 1 : UU < 65536n ? 2 : UU < 1n << 24n ? 3 : UU < 1n << 32n ? 4 : UU < 1n << 40n ? 5 : UU < 1n << 48n ? 6 : UU < 1n << 56n ? 7 : 8,
      sF = UU => UU >= -64 && UU < 64 ? 1 : UU >= -8192 && UU < 8192 ? 2 : UU >= -1048576 && UU < 1 << 20 ? 3 : UU >= -(1 << 27) && UU < 1 << 27 ? 4 : UU >= -(2 ** 34) && UU < 2 ** 34 ? 5 : 6;
    class GF {
      constructor(UU) {
        this.writer = UU, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(UU) {
        this.helperView.setUint8(0, UU), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(UU) {
        this.helperView.setFloat32(0, UU, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(UU) {
        this.helperView.setFloat64(0, UU, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vF(UU),
          FU = 0;
        switch (uU) {
          case 6:
            this.helperView.setUint8(FU++, UU / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(FU++, UU / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(FU++, UU >> 24);
          case 3:
            this.helperView.setUint8(FU++, UU >> 16);
          case 2:
            this.helperView.setUint8(FU++, UU >> 8);
          case 1:
            this.helperView.setUint8(FU++, UU);
            break;
          default:
            throw new Error("Bad unsigned int size " + uU)
        }
        this.writer.write(this.helper.subarray(0, FU))
      }
      writeUnsignedBigInt(UU) {
        let uU = 0;
        for (let FU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iF(UU)) - 1; FU >= 0; FU--) this.helperView.setUint8(uU++, Number(UU >> BigInt(8 * FU) & 0xffn));
        this.writer.write(this.helper.subarray(0, uU))
      }
      writeSignedInt(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF(UU);
        UU < 0 && (UU += 2 ** (8 * uU)), this.writeUnsignedInt(UU, uU)
      }
      writeVarInt(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (UU => {
            if (UU < 127) return 1;
            if (UU < 16383) return 2;
            if (UU < 2097151) return 3;
            if (UU < 268435455) return 4;
            if (UU < 2 ** 35 - 1) return 5;
            if (UU < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + UU)
          })(UU),
          FU = 0;
        switch (uU) {
          case 1:
            this.helperView.setUint8(FU++, 128 | UU);
            break;
          case 2:
            this.helperView.setUint8(FU++, 64 | UU >> 8), this.helperView.setUint8(FU++, UU);
            break;
          case 3:
            this.helperView.setUint8(FU++, 32 | UU >> 16), this.helperView.setUint8(FU++, UU >> 8), this.helperView.setUint8(FU++, UU);
            break;
          case 4:
            this.helperView.setUint8(FU++, 16 | UU >> 24), this.helperView.setUint8(FU++, UU >> 16), this.helperView.setUint8(FU++, UU >> 8), this.helperView.setUint8(FU++, UU);
            break;
          case 5:
            this.helperView.setUint8(FU++, 8 | UU / 2 ** 32 & 7), this.helperView.setUint8(FU++, UU >> 24), this.helperView.setUint8(FU++, UU >> 16), this.helperView.setUint8(FU++, UU >> 8), this.helperView.setUint8(FU++, UU);
            break;
          case 6:
            this.helperView.setUint8(FU++, 4 | UU / 2 ** 40 & 3), this.helperView.setUint8(FU++, UU / 2 ** 32 | 0), this.helperView.setUint8(FU++, UU >> 24), this.helperView.setUint8(FU++, UU >> 16), this.helperView.setUint8(FU++, UU >> 8), this.helperView.setUint8(FU++, UU);
            break;
          default:
            throw new Error("Bad EBML varint size " + uU)
        }
        this.writer.write(this.helper.subarray(0, FU))
      }
      writeAsciiString(UU) {
        this.writer.write(new Uint8Array(UU.split("").map((UU => UU.charCodeAt(0)))))
      }
      writeEBML(UU) {
        if (null !== UU)
          if (UU instanceof Uint8Array) this.writer.write(UU);
          else if (Array.isArray(UU))
          for (const uU of UU) this.writeEBML(uU);
        else if (this.offsets.set(UU, this.writer.getPos()), this.writeUnsignedInt(UU.id), Array.isArray(UU.data)) {
          const uU = this.writer.getPos(),
            FU = -1 === UU.size ? 1 : UU.size ?? 4; - 1 === UU.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + FU);
          const tU = this.writer.getPos();
          if (this.dataOffsets.set(UU, tU), this.writeEBML(UU.data), -1 !== UU.size) {
            const UU = this.writer.getPos() - tU,
              aU = this.writer.getPos();
            this.writer.seek(uU), this.writeVarInt(UU, FU), this.writer.seek(aU)
          }
        } else if ("number" === typeof UU.data) {
          const uU = UU.size ?? vF(UU.data);
          this.writeVarInt(uU), this.writeUnsignedInt(UU.data, uU)
        } else if ("bigint" === typeof UU.data) {
          const uU = UU.size ?? iF(UU.data);
          this.writeVarInt(uU), this.writeUnsignedBigInt(UU.data, uU)
        } else if ("string" === typeof UU.data) this.writeVarInt(UU.data.length), this.writeAsciiString(UU.data);
        else if (UU.data instanceof Uint8Array) this.writeVarInt(UU.data.byteLength, UU.size), this.writer.write(UU.data);
        else if (UU.data instanceof LF) this.writeVarInt(4), this.writeFloat32(UU.data.value);
        else if (UU.data instanceof eF) this.writeVarInt(8), this.writeFloat64(UU.data.value);
        else if (UU.data instanceof bF) {
          const uU = UU.size ?? sF(UU.data.value);
          this.writeVarInt(uU), this.writeSignedInt(UU.data.value, uU)
        } else if (UU.data instanceof qF) {
          const uU = nU.ld.encode(UU.data.value);
          this.writeVarInt(uU.length), this.writer.write(uU)
        } else(0, nU.N)(UU.data)
      }
    }
    const PF = {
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
    const hF = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class EF extends xU {
      constructor(UU, uU) {
        super(UU), this.trackDatas = [], this.allTracksKnown = (0, nU.Cc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = uU
      }
      async start() {
        const UU = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new GF(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const uU of this.output.tracks) uU.isVideoTrack() && uU.metadata.decoderConfig ? this.getVideoTrackData(uU, uU.metadata.primingPacket ?? null, {
          decoderConfig: uU.metadata.decoderConfig
        }) : uU.isAudioTrack() && uU.metadata.decoderConfig && this.getAudioTrackData(uU, uU.metadata.primingPacket ?? null, {
          decoderConfig: uU.metadata.decoderConfig
        });
        UU()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const UU = {
          id: CF.EBML,
          data: [{
            id: CF.EBMLVersion,
            data: 1
          }, {
            id: CF.EBMLReadVersion,
            data: 1
          }, {
            id: CF.EBMLMaxIDLength,
            data: 4
          }, {
            id: CF.EBMLMaxSizeLength,
            data: 8
          }, {
            id: CF.DocType,
            data: this.format instanceof BF ? "webm" : "matroska"
          }, {
            id: CF.DocTypeVersion,
            data: 4
          }, {
            id: CF.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(UU), this.format._options.onEbmlHeader) {
          const {
            data: UU,
            start: uU
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(UU, uU)
        }
      }
      maybeCreateSeekHead(UU) {
        if (this.format._options.appendOnly) return;
        const uU = new Uint8Array([28, 83, 187, 107]),
          FU = new Uint8Array([21, 73, 169, 102]),
          tU = new Uint8Array([22, 84, 174, 107]),
          aU = new Uint8Array([25, 65, 164, 105]),
          gU = new Uint8Array([18, 84, 195, 103]),
          pU = {
            id: CF.SeekHead,
            data: [{
              id: CF.Seek,
              data: [{
                id: CF.SeekID,
                data: FU
              }, {
                id: CF.SeekPosition,
                size: 5,
                data: UU ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: CF.Seek,
              data: [{
                id: CF.SeekID,
                data: tU
              }, {
                id: CF.SeekPosition,
                size: 5,
                data: UU ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: CF.Seek,
              data: [{
                id: CF.SeekID,
                data: aU
              }, {
                id: CF.SeekPosition,
                size: 5,
                data: UU ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: CF.Seek,
              data: [{
                id: CF.SeekID,
                data: gU
              }, {
                id: CF.SeekPosition,
                size: 5,
                data: UU ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: CF.Seek,
              data: [{
                id: CF.SeekID,
                data: uU
              }, {
                id: CF.SeekPosition,
                size: 5,
                data: UU ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = pU
      }
      createSegmentInfo() {
        const UU = {
          id: CF.Duration,
          data: new eF(0)
        };
        this.segmentDuration = UU;
        const uU = {
          id: CF.Info,
          data: [{
            id: CF.TimestampScale,
            data: 1e6
          }, {
            id: CF.MuxingApp,
            data: qU.b
          }, {
            id: CF.WritingApp,
            data: qU.b
          }, this.format._options.appendOnly ? null : UU]
        };
        this.segmentInfo = uU
      }
      createTracks() {
        const UU = {
          id: CF.Tracks,
          data: []
        };
        this.tracksElement = UU;
        for (const uU of this.trackDatas) {
          let FU = PF[uU.track.source._codec];
          (0, nU.P)(FU), "audio" === uU.type && "dts" === uU.track.source._codec && ("dtse" === uU.info.decoderConfig.codec ? FU = "A_DTS/EXPRESS" : "dtsl" === uU.info.decoderConfig.codec && (FU = "A_DTS/LOSSLESS"));
          let tU = 0;
          if ("audio" === uU.type && "opus" === uU.track.source._codec) {
            tU = 8e7;
            const UU = uU.info.decoderConfig.description;
            if (UU) {
              const uU = (0, nU.td)(UU),
                FU = (0, LU.gb)(uU);
              tU = Math.round(FU.preSkip / aU.m * 1e9)
            }
          }
          UU.data.push({
            id: CF.TrackEntry,
            data: [{
              id: CF.TrackNumber,
              data: uU.track.id
            }, {
              id: CF.TrackUID,
              data: uU.track.id
            }, {
              id: CF.TrackType,
              data: hF[uU.type]
            }, !1 === uU.track.metadata.disposition?.default ? {
              id: CF.FlagDefault,
              data: 0
            } : null, uU.track.metadata.disposition?.forced ? {
              id: CF.FlagForced,
              data: 1
            } : null, uU.track.metadata.disposition?.hearingImpaired ? {
              id: CF.FlagHearingImpaired,
              data: 1
            } : null, uU.track.metadata.disposition?.visuallyImpaired ? {
              id: CF.FlagVisualImpaired,
              data: 1
            } : null, uU.track.metadata.disposition?.original ? {
              id: CF.FlagOriginal,
              data: 1
            } : null, uU.track.metadata.disposition?.commentary ? {
              id: CF.FlagCommentary,
              data: 1
            } : null, {
              id: CF.FlagLacing,
              data: 0
            }, {
              id: CF.Language,
              data: uU.track.metadata.languageCode ?? nU.F
            }, {
              id: CF.CodecID,
              data: FU
            }, uU.codecPrivate ? {
              id: CF.CodecPrivate,
              data: (0, nU.td)(uU.codecPrivate)
            } : null, tU > 0 ? {
              id: CF.SeekPreRoll,
              data: tU
            } : null, void 0 !== uU.track.metadata.name ? {
              id: CF.Name,
              data: new qF(uU.track.metadata.name)
            } : null, "video" === uU.type ? this.videoSpecificTrackInfo(uU) : null, "audio" === uU.type ? this.audioSpecificTrackInfo(uU) : null, "subtitle" === uU.type ? this.subtitleSpecificTrackInfo(uU) : null]
          })
        }
      }
      videoSpecificTrackInfo(UU) {
        const {
          frameRate: uU,
          transformationMatrix: FU
        } = UU.track.metadata, tU = [uU ? {
          id: CF.DefaultDuration,
          data: 1e9 / uU
        } : null];
        let aU, gU, pU;
        if (FU) {
          aU = (0, nU.qb)(FU);
          const UU = (0, nU.tc)((0, nU.Nc)(-aU), FU);
          gU = Math.sign(UU[0]), pU = Math.sign(UU[4]), -1 === pU && (pU = 1, gU = -gU, aU = (0, nU.wc)(aU + 180))
        } else aU = UU.track.metadata.rotation ?? 0, gU = UU.track.metadata.flip ? -1 : 1, pU = 1;
        const NU = aU ? (0, nU.wc)(-1 === gU ? aU : -aU) : 0,
          dU = Math.round(Math.acos(gU) * nU.s),
          AU = Math.round(Math.acos(pU) * nU.s),
          oU = !!UU.info.aspectRatio && UU.info.aspectRatio.num * UU.info.height !== UU.info.aspectRatio.den * UU.info.width,
          WU = UU.info.decoderConfig.colorSpace,
          KU = {
            id: CF.Video,
            data: [{
              id: CF.PixelWidth,
              data: UU.info.width
            }, {
              id: CF.PixelHeight,
              data: UU.info.height
            }, oU ? {
              id: CF.DisplayWidth,
              data: UU.info.aspectRatio.num
            } : null, oU ? {
              id: CF.DisplayHeight,
              data: UU.info.aspectRatio.den
            } : null, oU ? {
              id: CF.DisplayUnit,
              data: 3
            } : null, UU.info.alphaMode ? {
              id: CF.AlphaMode,
              data: 1
            } : null, (0, nU.kb)(WU) ? null : {
              id: CF.Colour,
              data: [{
                id: CF.MatrixCoefficients,
                data: null != WU?.matrix ? nU.r[WU.matrix] : 2
              }, {
                id: CF.TransferCharacteristics,
                data: null != WU?.transfer ? nU.y[WU.transfer] : 2
              }, {
                id: CF.Primaries,
                data: null != WU?.primaries ? nU.h[WU.primaries] : 2
              }, {
                id: CF.Range,
                data: null != WU?.fullRange ? WU.fullRange ? 2 : 1 : 0
              }]
            }, NU || dU || AU ? {
              id: CF.Projection,
              data: [{
                id: CF.ProjectionType,
                data: 0
              }, dU ? {
                id: CF.ProjectionPoseYaw,
                data: new LF(dU)
              } : null, AU ? {
                id: CF.ProjectionPosePitch,
                data: new LF(AU)
              } : null, NU ? {
                id: CF.ProjectionPoseRoll,
                data: new LF((NU + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return tU.push(KU), tU
      }
      audioSpecificTrackInfo(UU) {
        const uU = aU.n.includes(UU.track.source._codec) ? (0, aU.S)(UU.track.source._codec) : null;
        return [{
          id: CF.Audio,
          data: [{
            id: CF.SamplingFrequency,
            data: new LF(UU.info.sampleRate)
          }, {
            id: CF.Channels,
            data: UU.info.numberOfChannels
          }, uU ? {
            id: CF.BitDepth,
            data: 8 * uU.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(UU) {
        return []
      }
      maybeCreateTags() {
        const UU = [],
          uU = (uU, FU) => {
            UU.push({
              id: CF.SimpleTag,
              data: [{
                id: CF.TagName,
                data: new qF(uU)
              }, "string" === typeof FU ? {
                id: CF.TagString,
                data: new qF(FU)
              } : {
                id: CF.TagBinary,
                data: FU
              }]
            })
          },
          FU = this.output._metadataTags,
          tU = new Set;
        for (const {
            key: aU,
            value: gU
          }
          of(0, nU.fc)(FU)) switch (aU) {
          case "title":
            uU("TITLE", gU), tU.add("TITLE");
            break;
          case "description":
            uU("DESCRIPTION", gU), tU.add("DESCRIPTION");
            break;
          case "artist":
            uU("ARTIST", gU), tU.add("ARTIST");
            break;
          case "album":
            uU("ALBUM", gU), tU.add("ALBUM");
            break;
          case "albumArtist":
            uU("ALBUM_ARTIST", gU), tU.add("ALBUM_ARTIST");
            break;
          case "genre":
            uU("GENRE", gU), tU.add("GENRE");
            break;
          case "beatsPerMinute":
            uU("BPM", gU.toString()), tU.add("BPM");
            break;
          case "comment":
            uU("COMMENT", gU), tU.add("COMMENT");
            break;
          case "lyrics":
            uU("LYRICS", gU), tU.add("LYRICS");
            break;
          case "date":
            uU("DATE", gU.toISOString().slice(0, 10)), tU.add("DATE");
            break;
          case "trackNumber":
            uU("PART_NUMBER", void 0 !== FU.tracksTotal ? `${gU}/${FU.tracksTotal}` : gU.toString()), tU.add("PART_NUMBER");
            break;
          case "discNumber":
            uU("DISC", void 0 !== FU.discsTotal ? `${gU}/${FU.discsTotal}` : gU.toString()), tU.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, nU.N)(aU)
        }
        if (FU.raw)
          for (const aU in FU.raw) {
            const UU = FU.raw[aU];
            null == UU || tU.has(aU) || ("string" === typeof UU || UU instanceof Uint8Array) && uU(aU, UU)
          }
        0 !== UU.length && (this.tagsElement = {
          id: CF.Tags,
          data: [{
            id: CF.Tag,
            data: [{
              id: CF.Targets,
              data: [{
                id: CF.TargetTypeValue,
                data: 50
              }, {
                id: CF.TargetType,
                data: "MOVIE"
              }]
            }, ...UU]
          }]
        })
      }
      maybeCreateAttachments() {
        const UU = this.output._metadataTags,
          uU = [],
          FU = new Set,
          tU = UU.images ?? [];
        for (const aU of tU) {
          let UU, tU = aU.name;
          if (void 0 === tU) {
            tU = ("coverFront" === aU.kind ? "cover" : "coverBack" === aU.kind ? "back" : "image") + ((0, nU.Ab)(aU.mimeType) ?? "")
          }
          for (;;) {
            UU = 0n;
            for (let uU = 0; uU < 8; uU++) UU <<= 8n, UU |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== UU && !FU.has(UU)) break
          }
          FU.add(UU), uU.push({
            id: CF.AttachedFile,
            data: [void 0 !== aU.description ? {
              id: CF.FileDescription,
              data: new qF(aU.description)
            } : null, {
              id: CF.FileName,
              data: new qF(tU)
            }, {
              id: CF.FileMediaType,
              data: aU.mimeType
            }, {
              id: CF.FileData,
              data: aU.data
            }, {
              id: CF.FileUID,
              data: UU
            }]
          })
        }
        for (const [aU, gU] of Object.entries(UU.raw ?? {})) {
          if (!(gU instanceof KU.d)) continue;
          /^\d+$/.test(aU) && (tU.find((UU => UU.mimeType === gU.mimeType && (0, nU.ud)(UU.data, gU.data))) || uU.push({
            id: CF.AttachedFile,
            data: [void 0 !== gU.description ? {
              id: CF.FileDescription,
              data: new qF(gU.description)
            } : null, {
              id: CF.FileName,
              data: new qF(gU.name ?? "")
            }, {
              id: CF.FileMediaType,
              data: gU.mimeType ?? ""
            }, {
              id: CF.FileData,
              data: gU.data
            }, {
              id: CF.FileUID,
              data: BigInt(aU)
            }]
          }))
        }
        0 !== uU.length && (this.attachmentsElement = {
          id: CF.Attachments,
          data: uU
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const UU = {
          id: CF.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = UU, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(UU), this.format._options.onSegmentHeader) {
          const {
            data: UU,
            start: uU
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(UU, uU)
        }
      }
      createCues() {
        this.cues = {
          id: CF.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, nU.P)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const UU of this.output.tracks)
          if (!UU.source._closed && !this.trackDatas.some((uU => uU.track === UU))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const UU = this.trackDatas.map((UU => {
          if ("video" === UU.type) return UU.info.decoderConfig.codec;
          if ("audio" === UU.type) return UU.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [UU.track.source._codec]
        }));
        return (UU => {
          let uU = (UU.hasVideo ? "video/" : UU.hasAudio ? "audio/" : "application/") + (UU.isWebM ? "webm" : "x-matroska");
          UU.codecStrings.length > 0 && (uU += `; codecs="${[...new Set(UU.codecStrings.filter(Boolean))].join(", ")}"`);
          return uU
        })({
          isWebM: this.format instanceof BF,
          hasVideo: this.trackDatas.some((UU => "video" === UU.type)),
          hasAudio: this.trackDatas.some((UU => "audio" === UU.type)),
          codecStrings: UU
        })
      }
      getVideoTrackData(UU, uU, FU) {
        const tU = this.trackDatas.find((uU => uU.track === UU));
        if (tU) return tU;
        (0, aU._)(FU, UU.source._codec), (0, nU.P)(FU), (0, nU.P)(FU.decoderConfig), (0, nU.P)(void 0 !== FU.decoderConfig.codedWidth), (0, nU.P)(void 0 !== FU.decoderConfig.codedHeight);
        const gU = FU.decoderConfig.displayAspectWidth,
          pU = FU.decoderConfig.displayAspectHeight,
          NU = void 0 === gU || void 0 === pU ? null : (0, nU.gd)({
            num: gU,
            den: pU
          }),
          dU = {
            track: UU,
            type: "video",
            info: {
              width: FU.decoderConfig.codedWidth,
              height: FU.decoderConfig.codedHeight,
              aspectRatio: NU,
              decoderConfig: FU.decoderConfig,
              alphaMode: UU.metadata.canBeTransparent || (uU ? !!uU.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: FU.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === UU.source._codec ? dU.codecPrivate = new Uint8Array((0, aU.I)(dU.info.decoderConfig.codec)) : "av1" === UU.source._codec ? dU.codecPrivate = new Uint8Array((0, aU.F)(dU.info.decoderConfig.codec)) : "prores" === UU.source._codec && (dU.codecPrivate = nU.ld.encode(FU.decoderConfig.codec)), this.trackDatas.push(dU), this.trackDatas.sort(((UU, uU) => UU.track.id - uU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), dU
      }
      getAudioTrackData(UU, uU, FU) {
        const gU = this.trackDatas.find((uU => uU.track === UU));
        if (gU) return gU;
        (0, aU.T)(FU, UU.source._codec), (0, nU.P)(FU), (0, nU.P)(FU.decoderConfig);
        const pU = {
          ...FU.decoderConfig
        };
        let dU = !1;
        if ("aac" === UU.source._codec && !pU.description) {
          if (!uU) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const UU = dF(NU.tempFromBytes(uU.data));
          if (!UU) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const FU = tU.e[UU.samplingFrequencyIndex],
            aU = tU.d[UU.channelConfiguration];
          if (void 0 === FU || void 0 === aU) throw new Error("Invalid ADTS frame header.");
          pU.description = (0, tU.h)({
            objectType: UU.objectType,
            outputSampleRate: FU,
            outputNumberOfChannels: aU
          }), dU = !0
        }
        const AU = {
          track: UU,
          type: "audio",
          info: {
            numberOfChannels: FU.decoderConfig.numberOfChannels,
            sampleRate: FU.decoderConfig.sampleRate,
            decoderConfig: pU,
            requiresAdtsStripping: dU
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: pU.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(AU), this.trackDatas.sort(((UU, uU) => UU.track.id - uU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), AU
      }
      getSubtitleTrackData(UU, uU) {
        const FU = this.trackDatas.find((uU => uU.track === UU));
        if (FU) return FU;
        (0, aU.W)(uU), (0, nU.P)(uU), (0, nU.P)(uU.config);
        const tU = {
          track: UU,
          type: "subtitle",
          info: {
            config: uU.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: nU.ld.encode(uU.config.description),
          closed: !1
        };
        return this.trackDatas.push(tU), this.trackDatas.sort(((UU, uU) => UU.track.id - uU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), tU
      }
      async addEncodedVideoPacket(UU, uU, FU) {
        const tU = await this.mutex.acquire();
        try {
          const tU = this.getVideoTrackData(UU, uU, FU);
          tU.info.alphaMode ??= !!uU.sideData.alpha;
          let aU = uU.data;
          if ("prores" === UU.source._codec) {
            if (aU.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            aU = aU.subarray(8)
          }
          const gU = "key" === uU.type;
          this.validateTimestamp(tU.track, uU.timestamp, gU);
          let pU = uU.timestamp,
            NU = uU.duration;
          void 0 !== UU.metadata.frameRate && (pU = (0, nU.Oc)(pU, UU.metadata.frameRate), NU = (0, nU.Oc)(NU, UU.metadata.frameRate));
          const dU = tU.info.alphaMode ? uU.sideData.alpha ?? null : null,
            AU = this.createInternalChunk(aU, pU, NU, uU.type, dU);
          "vp9" === UU.source._codec && this.fixVP9ColorSpace(tU, AU), tU.chunkQueue.push(AU), await this.interleaveChunks()
        } finally {
          tU()
        }
      }
      async addEncodedAudioPacket(UU, uU, FU) {
        const tU = await this.mutex.acquire();
        try {
          const tU = this.getAudioTrackData(UU, uU, FU);
          let aU = uU.data;
          if (tU.info.requiresAdtsStripping) {
            const UU = dF(NU.tempFromBytes(aU));
            if (!UU) throw new Error("Expected ADTS frame, didn't get one.");
            const uU = null === UU.crcCheck ? 7 : 9;
            aU = aU.subarray(uU)
          }
          const gU = "key" === uU.type;
          this.validateTimestamp(tU.track, uU.timestamp, gU);
          const pU = this.createInternalChunk(aU, uU.timestamp, uU.duration, uU.type);
          tU.chunkQueue.push(pU), await this.interleaveChunks()
        } finally {
          tU()
        }
      }
      async addSubtitleCue(UU, uU, FU) {
        const tU = await this.mutex.acquire();
        try {
          const tU = this.getSubtitleTrackData(UU, FU);
          this.validateTimestamp(tU.track, uU.timestamp, !0);
          let aU = uU.text;
          const gU = Math.round(1e3 * uU.timestamp);
          bU.e.lastIndex = 0, aU = aU.replace(bU.e, (UU => {
            const uU = (0, bU.i)(UU.slice(1, -1)) - gU;
            return `<${(0,bU.c)(uU)}>`
          }));
          const pU = nU.ld.encode(aU),
            NU = `${uU.settings??""}\n${uU.identifier??""}\n${uU.notes??""}`,
            dU = this.createInternalChunk(pU, uU.timestamp, uU.duration, "key", NU.trim() ? nU.ld.encode(NU) : null);
          tU.chunkQueue.push(dU), await this.interleaveChunks()
        } finally {
          tU()
        }
      }
      async interleaveChunks() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (UU || this.allTracksAreKnown()) {
          UU: for (;;) {
            let uU = null,
              FU = 1 / 0;
            for (const aU of this.trackDatas) {
              if (!UU && 0 === aU.chunkQueue.length && !aU.closed) break UU;
              aU.chunkQueue.length > 0 && aU.chunkQueue[0].timestamp < FU && (uU = aU, FU = aU.chunkQueue[0].timestamp)
            }
            if (!uU) break;
            const tU = uU.chunkQueue.shift();
            this.writeBlock(uU, tU)
          }
          UU || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(UU, uU) {
        if ("key" !== uU.type) return;
        if (!UU.info.decoderConfig.colorSpace || !UU.info.decoderConfig.colorSpace.matrix) return;
        const FU = new eU.e(uU.data);
        FU.skipBits(2);
        const tU = FU.readBits(1),
          aU = (FU.readBits(1) << 1) + tU;
        3 === aU && FU.skipBits(1);
        if (FU.readBits(1)) return;
        if (0 !== FU.readBits(1)) return;
        FU.skipBits(2);
        if (4817730 !== FU.readBits(24)) return;
        aU >= 2 && FU.skipBits(1);
        const gU = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [UU.info.decoderConfig.colorSpace.matrix];
        (0, nU.yd)(uU.data, FU.pos, FU.pos + 3, gU)
      }
      createInternalChunk(UU, uU, FU, tU) {
        return {
          data: UU,
          type: tU,
          timestamp: uU,
          duration: FU,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(UU, uU) {
        this.segment || this.createSegment();
        const FU = Math.round(1e3 * uU.timestamp),
          tU = this.trackDatas.every((FU => {
            if (UU === FU) return "key" === uU.type;
            const tU = FU.chunkQueue[0];
            return tU ? "key" === tU.type : FU.closed
          }));
        let aU = !1;
        if (this.currentCluster) {
          (0, nU.P)(null !== this.currentClusterStartMsTimestamp), (0, nU.P)(null !== this.currentClusterMaxMsTimestamp);
          const UU = FU - this.currentClusterStartMsTimestamp;
          aU = tU && FU > this.currentClusterMaxMsTimestamp && UU >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || UU > 32767
        } else aU = !0;
        aU && this.createNewCluster(FU);
        const gU = FU - this.currentClusterStartMsTimestamp;
        if (gU < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const UU = this.format instanceof BF ? "WebM" : "Matroska";
            pU.b._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${UU}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const NU = new Uint8Array(4),
          dU = new DataView(NU.buffer);
        dU.setUint8(0, 128 | UU.track.id), dU.setInt16(1, gU, !1);
        const AU = Math.round(1e3 * uU.duration);
        if (!!uU.additions || "subtitle" === UU.type) {
          const tU = {
            id: CF.BlockGroup,
            data: [{
              id: CF.Block,
              data: [NU, uU.data]
            }, "delta" === uU.type ? {
              id: CF.ReferenceBlock,
              data: new bF(UU.lastWrittenMsTimestamp - FU)
            } : null, uU.additions ? {
              id: CF.BlockAdditions,
              data: [{
                id: CF.BlockMore,
                data: [{
                  id: CF.BlockAddID,
                  data: 1
                }, {
                  id: CF.BlockAdditional,
                  data: uU.additions
                }]
              }]
            } : null, AU > 0 ? {
              id: CF.BlockDuration,
              data: AU
            } : null]
          };
          this.ebmlWriter.writeEBML(tU)
        } else {
          dU.setUint8(3, Number("key" === uU.type) << 7);
          const UU = {
            id: CF.SimpleBlock,
            data: [NU, uU.data]
          };
          this.ebmlWriter.writeEBML(UU)
        }
        this.startTimestamp = Math.min(this.startTimestamp, FU), this.endTimestamp = Math.max(this.endTimestamp, FU + AU), UU.lastWrittenMsTimestamp = FU, this.trackDatasInCurrentCluster.has(UU) || this.trackDatasInCurrentCluster.set(UU, {
          firstMsTimestamp: FU
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, FU)
      }
      createNewCluster(UU) {
        UU = Math.max(0, UU), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: CF.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: CF.Timestamp,
            data: UU
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = UU, this.currentClusterMaxMsTimestamp = UU, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, nU.P)(this.currentCluster), !this.format._options.appendOnly) {
          const UU = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            uU = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(UU, 5), this.writer.seek(uU)
        }
        if (this.format._options.onCluster) {
          (0, nU.P)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: UU,
            start: uU
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(UU, uU, this.currentClusterStartMsTimestamp / 1e3)
        }
        const UU = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          uU = new Map;
        for (const [tU, {
            firstMsTimestamp: aU
          }] of this.trackDatasInCurrentCluster) uU.has(aU) || uU.set(aU, []), uU.get(aU).push(tU);
        const FU = [...uU.entries()].sort(((UU, uU) => UU[0] - uU[0]));
        for (const [tU, aU] of FU)(0, nU.P)(this.cues), this.cues.data.push({
          id: CF.CuePoint,
          data: [{
            id: CF.CueTime,
            data: Math.max(0, tU)
          }, ...aU.map((uU => ({
            id: CF.CueTrackPositions,
            data: [{
              id: CF.CueTrack,
              data: uU.track.id
            }, {
              id: CF.CueClusterPosition,
              data: UU
            }]
          })))]
        })
      }
      async onTrackClose(UU) {
        const uU = await this.mutex.acquire(),
          FU = this.trackDatas.find((uU => uU.track === UU));
        FU && (FU.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), uU()
      }
      async finalize() {
        const UU = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const uU of this.trackDatas) uU.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, nU.P)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const UU = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(UU, 6);
          const uU = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new eF(uU), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, nU.P)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        UU()
      }
    }
    const yF = new Uint32Array(256);
    for (let MF = 0; MF < 256; MF++) {
      let UU = MF << 24;
      for (let uU = 0; uU < 8; uU++) UU = 2147483648 & UU ? UU << 1 ^ 79764919 : UU << 1;
      yF[MF] = UU >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const cF = new Uint32Array(256);
    for (let MF = 0; MF < 256; MF++) {
      let UU = MF << 24;
      for (let uU = 0; uU < 8; uU++) UU = 2147483648 & UU ? UU << 1 ^ 79764919 : UU << 1;
      cF[MF] = UU >>> 0 & 4294967295
    }
    const zF = UU => {
        let uU = 4294967295;
        for (let FU = 0; FU < UU.length; FU++) {
          const tU = UU[FU];
          uU = (uU << 8 ^ cF[uU >>> 24 ^ tU]) >>> 0
        }
        return uU
      },
      JF = new Uint8Array(16);
    {
      const UU = (0, nU.qd)(JF);
      JF[0] = 0, UU.setUint16(1, 45069, !1), UU.setUint16(3, 1, !1), JF[5] = 193, JF[6] = 0, JF[7] = 0, UU.setUint16(8, 1, !1), UU.setUint16(10, 61440, !1), UU.setUint32(12, zF(JF.subarray(0, 12)), !1)
    }
    var SF;
    FU(43425);
    ! function(UU) {
      UU[UU.PCM = 1] = "PCM", UU[UU.IEEE_FLOAT = 3] = "IEEE_FLOAT", UU[UU.ALAW = 6] = "ALAW", UU[UU.MULAW = 7] = "MULAW", UU[UU.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(SF || (SF = {}));
    FU(43429), FU(43438), FU(43348);
    class ZF {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((UU => aU.v.includes(UU)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((UU => aU.d.includes(UU)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((UU => aU.r.includes(UU)))
      }
      _codecUnsupportedHint(UU) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class jF extends ZF {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (void 0 !== UU.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(UU.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== UU.minimumFragmentDuration && (!(0, nU.Tb)(UU.minimumFragmentDuration) || UU.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== UU.onFtyp && "function" !== typeof UU.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== UU.onMoov && "function" !== typeof UU.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== UU.onMdat && "function" !== typeof UU.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== UU.onMoof && "function" !== typeof UU.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== UU.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(UU.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = UU
      }
      getSupportedTrackCounts() {
        const UU = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: UU
          },
          audio: {
            min: 0,
            max: UU
          },
          subtitle: {
            min: 0,
            max: UU
          },
          total: {
            min: 0,
            max: UU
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
      _createMuxer(UU) {
        return new xF(UU, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class QF extends jF {
      constructor(UU) {
        super(UU)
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
        return [...aU.v, ...aU.j, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...aU.r]
      }
      _codecUnsupportedHint(UU) {
        return (new IF).getSupportedCodecs().includes(UU) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class rF extends jF {
      constructor(UU) {
        super(UU)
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
        return [...aU.v, ...aU.j, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...aU.r]
      }
    }
    class IF extends jF {
      constructor(UU) {
        super(UU)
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
        return [...aU.v, ...aU.d]
      }
      _codecUnsupportedHint(UU) {
        return (new QF).getSupportedCodecs().includes(UU) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class kF extends ZF {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (void 0 !== UU.appendOnly && "boolean" !== typeof UU.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== UU.minimumClusterDuration && (!(0, nU.Tb)(UU.minimumClusterDuration) || UU.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== UU.onEbmlHeader && "function" !== typeof UU.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== UU.onSegmentHeader && "function" !== typeof UU.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== UU.onCluster && "function" !== typeof UU.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = UU
      }
      _createMuxer(UU) {
        return new EF(UU, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const UU = 127;
        return {
          video: {
            min: 0,
            max: UU
          },
          audio: {
            min: 0,
            max: UU
          },
          subtitle: {
            min: 0,
            max: UU
          },
          total: {
            min: 0,
            max: UU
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
        return [...aU.v, ...aU.j, ...aU.n.filter((UU => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(UU))), ...aU.r]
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
    class BF extends kF {
      constructor(UU) {
        super(UU)
      }
      getSupportedCodecs() {
        return [...aU.v.filter((UU => ["vp8", "vp9", "av1"].includes(UU))), ...aU.d.filter((UU => ["opus", "vorbis"].includes(UU))), ...aU.r]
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
      _codecUnsupportedHint(UU) {
        return (new kF).getSupportedCodecs().includes(UU) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43348: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => CU
    });
    var tU = FU(43354),
      aU = FU(43361),
      gU = FU(43365),
      pU = FU(43438),
      nU = FU(43414),
      NU = FU(43406),
      dU = FU(43392),
      AU = FU(43425),
      oU = FU(43382);
    const WU = ["video", "audio", "subtitle"];
    class KU {
      constructor(UU, uU, FU, tU, aU) {
        this.id = UU, this.output = uU, this.type = FU, this.source = tU, this.metadata = aU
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
      canBePairedWith(UU) {
        if (!(UU instanceof KU)) throw new TypeError("other must be an OutputTrack.");
        if (this === UU) return !1;
        const uU = (0, tU.md)(this.metadata.group),
          FU = (0, tU.md)(UU.metadata.group);
        for (const tU of uU) {
          if (this.type !== UU.type && FU.some((UU => tU === UU))) return !0;
          if (FU.some((UU => tU._pairedGroups.has(UU)))) return !0
        }
        return !1
      }
    }
    class xU extends KU {
      constructor(UU, uU, FU, tU) {
        super(UU, uU, "video", FU, tU)
      }
    }
    class LU extends KU {
      constructor(UU, uU, FU, tU) {
        super(UU, uU, "audio", FU, tU)
      }
    }
    class eU extends KU {
      constructor(UU, uU, FU, tU) {
        super(UU, uU, "subtitle", FU, tU)
      }
    }
    class bU {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(UU) {
        if (!(UU instanceof bU)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === UU) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(UU), UU._pairedGroups.add(this)
      }
    }
    const qU = UU => {
      if (!UU || "object" !== typeof UU) throw new TypeError("metadata must be an object.");
      if (void 0 !== UU.languageCode && !(0, tU.Mb)(UU.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== UU.name && "string" !== typeof UU.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== UU.disposition && (0, aU.q)(UU.disposition), void 0 !== UU.maximumPacketCount && (!Number.isInteger(UU.maximumPacketCount) || UU.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== UU.bitrate && (!Number.isFinite(UU.bitrate) || UU.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== UU.averageBitrate && (!Number.isFinite(UU.averageBitrate) || UU.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== UU.group && !(UU.group instanceof bU) && (!Array.isArray(UU.group) || UU.group.some((UU => !(UU instanceof bU))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class CU extends tU.m {
      get target() {
        const UU = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(UU);
        const uU = this._getRootTarget();
        if ((0, tU._b)(uU)) throw new TypeError(UU);
        return uU
      }
      constructor(UU) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new bU, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new tU.d, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (!(UU.format instanceof gU.m)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(UU.target instanceof nU.g || UU.target instanceof nU.f)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (UU.target instanceof nU.g && this._rememberTarget(UU.target), void 0 !== UU.initTarget && !(UU.initTarget instanceof nU.g) && "function" !== typeof UU.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== UU.onFinalize && "function" !== typeof UU.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = UU.format, this.Mo = UU.target, this._onFinalize = UU.onFinalize ?? null, this._initTarget = UU.initTarget ?? null, this._initTarget instanceof nU.g && this._rememberTarget(this._initTarget), this._muxer = UU.format._createMuxer(this)
      }
      _getTargetValidated(UU) {
        (0, tU.P)(this.Mo instanceof nU.f);
        const uU = this.Mo.getTarget(UU),
          FU = UU => {
            if (!(UU instanceof nU.g)) throw new TypeError("getTarget must return a Target.");
            return UU
          };
        return (0, tU._b)(uU) ? uU.then(FU) : FU(uU)
      }
      async _getTarget(UU) {
        (0, tU.P)(this.Mo instanceof nU.f);
        const uU = await this._getTargetValidated(UU);
        return this._emit("target", {
          target: uU,
          request: UU,
          isRoot: UU.isRoot
        }), "canceled" === this.state ? await uU._close() : this._rememberTarget(uU), uU
      }
      _rememberTarget(UU) {
        this._unfinalizedTargets.add(UU), UU.on("finalized", (() => this._unfinalizedTargets.delete(UU)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, tU.P)(null !== this._initTarget), this._initTarget instanceof nU.g) return this._initTarget;
        const UU = await this._initTarget();
        return "canceled" === this.state ? await UU._close() : this._rememberTarget(UU), UU
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Mo instanceof nU.g) return this._emit("target", {
          target: this.Mo,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Mo, this.Mo;
        const UU = {
            path: this.Mo.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          uU = this._getTargetValidated(UU),
          FU = uU => ("canceled" === this.state ? uU._close() : this._rememberTarget(uU), this._emit("target", {
            target: uU,
            request: UU,
            isRoot: !0
          }), this._rootTarget = uU, uU);
        return (0, tU._b)(uU) ? this._rootTargetPromise = uU.then(FU) : FU(uU)
      }
      _getRootWriter(UU) {
        return this._rootWriterPromise ??= (async () => {
          const uU = await this._getRootTarget(),
            FU = new NU.d(uU, "boolean" === typeof UU ? UU : UU(uU));
          return FU.start(), FU
        })()
      }
      addVideoTrack(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(UU instanceof pU.q)) throw new TypeError("source must be a VideoSource.");
        if (qU(uU), void 0 !== uU.rotation && ![0, 90, 180, 270].includes(uU.rotation)) throw new TypeError(`Invalid video rotation: ${uU.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== uU.flip && "boolean" !== typeof uU.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== uU.transformationMatrix && (!Array.isArray(uU.transformationMatrix) || 9 !== uU.transformationMatrix.length || !uU.transformationMatrix.every((UU => Number.isFinite(UU))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== uU.frameRate && (!Number.isFinite(uU.frameRate) || uU.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${uU.frameRate}. Must be a positive number.`);
        if (void 0 !== uU.hasOnlyKeyPackets && "boolean" !== typeof uU.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== uU.canBeTransparent && "boolean" !== typeof uU.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== uU.decoderConfig && (0, oU._)({
            decoderConfig: uU.decoderConfig
          }, UU._codec), void 0 !== uU.primingPacket) {
          if (!(uU.primingPacket instanceof AU.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === uU.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const FU = {
          ...uU
        };
        return FU.group ??= this.defaultTrackGroup, this._addTrack(new xU(this.tracks.length + 1, this, UU, FU))
      }
      addAudioTrack(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(UU instanceof pU.c)) throw new TypeError("source must be an AudioSource.");
        if (qU(uU), void 0 !== uU.decoderConfig && (0, oU.T)({
            decoderConfig: uU.decoderConfig
          }, UU._codec), void 0 !== uU.primingPacket) {
          if (!(uU.primingPacket instanceof AU.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === uU.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const FU = {
          ...uU
        };
        return FU.group ??= this.defaultTrackGroup, this._addTrack(new LU(this.tracks.length + 1, this, UU, FU))
      }
      addSubtitleTrack(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(UU instanceof pU.m)) throw new TypeError("source must be a SubtitleSource.");
        qU(uU);
        const FU = {
          ...uU
        };
        return FU.group ??= this.defaultTrackGroup, this._addTrack(new eU(this.tracks.length + 1, this, UU, FU))
      }
      setMetadataTags(UU) {
        if ((0, aU.n)(UU), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = UU
      }
      _addTrack(UU) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (UU.source._connectedTrack) throw new Error("Source is already used for a track.");
        const uU = this.format.getSupportedTrackCounts(),
          FU = this.tracks.reduce(((uU, FU) => uU + (FU.type === UU.type ? 1 : 0)), 0),
          tU = uU[UU.type].max;
        if (FU === tU) throw new Error(0 === tU ? `${this.format._name} does not support ${UU.type} tracks.` : `${this.format._name} does not support more than ${tU} ${UU.type} track` + (1 === tU ? "" : "s") + ".");
        const aU = uU.total.max;
        if (this.tracks.length === aU) throw new Error(`${this.format._name} does not support more than ${aU} tracks` + (1 === aU ? "" : "s") + " in total.");
        if (UU.isVideoTrack()) {
          const uU = this.format.getSupportedVideoCodecs();
          if (0 === uU.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(UU.source._codec));
          if (!uU.includes(UU.source._codec)) throw new Error(`Codec '${UU.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${uU.map((UU=>`'${UU}'`)).join(", ")}.` + this.format._codecUnsupportedHint(UU.source._codec))
        } else if (UU.isAudioTrack()) {
          const uU = this.format.getSupportedAudioCodecs();
          if (0 === uU.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(UU.source._codec));
          if (!uU.includes(UU.source._codec)) throw new Error(`Codec '${UU.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${uU.map((UU=>`'${UU}'`)).join(", ")}.` + this.format._codecUnsupportedHint(UU.source._codec))
        } else if (UU.isSubtitleTrack()) {
          const uU = this.format.getSupportedSubtitleCodecs();
          if (0 === uU.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(UU.source._codec));
          if (!uU.includes(UU.source._codec)) throw new Error(`Codec '${UU.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${uU.map((UU=>`'${UU}'`)).join(", ")}.` + this.format._codecUnsupportedHint(UU.source._codec))
        }
        return this.tracks.push(UU), UU.source._connectedTrack = UU, UU
      }
      hasEnoughTracks() {
        const UU = this.format.getSupportedTrackCounts();
        for (const FU of WU) {
          if (this.tracks.reduce(((UU, uU) => UU + (uU.type === FU ? 1 : 0)), 0) < UU[FU].min) return !1
        }
        const uU = UU.total.min;
        return !(this.tracks.length < uU)
      }
      async start() {
        const UU = this.format.getSupportedTrackCounts();
        for (const FU of WU) {
          const uU = this.tracks.reduce(((UU, uU) => UU + (uU.type === FU ? 1 : 0)), 0),
            tU = UU[FU].min;
          if (uU < tU) throw new Error(tU === UU[FU].max ? `${this.format._name} requires exactly ${tU} ${FU} track${1===tU?"":"s"}.` : `${this.format._name} requires at least ${tU} ${FU} track${1===tU?"":"s"}.`)
        }
        const uU = UU.total.min;
        if (this.tracks.length < uU) throw new Error(uU === UU.total.max ? `${this.format._name} requires exactly ${uU} track` + (1 === uU ? "" : "s") + "." : `${this.format._name} requires at least ${uU} track` + (1 === uU ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (dU.b._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const UU = this._mutex.acquire();
          try {
            await this._muxer.start();
            const UU = this.tracks.map((UU => UU.source._start()));
            await Promise.all(UU)
          } finally {
            (await UU)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const UU = await this._mutex.acquire();
          try {
            const UU = this.tracks.map((UU => UU.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(UU), await Promise.all([...this._unfinalizedTargets].map((UU => UU._close()))), this._unfinalizedTargets.clear()
          } finally {
            UU()
          }
        })() : void("finalized" === this.state && dU.b._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (dU.b._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const UU = await this._mutex.acquire();
          try {
            const UU = this.tracks.map((UU => UU.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(UU), await this._muxer.finalize(), this._rootWriterPromise) {
              const UU = await this._rootWriterPromise;
              UU.finalized || (await UU.flush(), await UU.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (uU) {
            throw this.state = "canceled", uU
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((UU => UU._close().catch((() => {}))))), this._unfinalizedTargets.clear(), UU()
          }
        })()
      }
    }
  },
  43425: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      g: () => aU
    });
    var tU = FU(43354);
    const aU = new Uint8Array(0);
    class gU {
      constructor(UU, uU, FU, tU) {
        let gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          pU = arguments.length > 5 ? arguments[5] : void 0,
          nU = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = UU, this.type = uU, this.timestamp = FU, this.duration = tU, this.sequenceNumber = gU, UU === aU && void 0 === pU) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === pU && (pU = UU.byteLength), !(UU instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== uU && "delta" !== uU) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(FU)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(tU) || tU < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(gU)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(pU) || pU < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== nU && ("object" !== typeof nU || !nU)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== nU?.alpha && !(nU.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== nU?.alphaByteLength && (!Number.isInteger(nU.alphaByteLength) || nU.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = pU, this.sideData = nU ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === aU
      }
      get microsecondTimestamp() {
        return Math.trunc(tU.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(tU.v * this.duration)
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
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: UU,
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
      static fromEncodedChunk(UU, uU) {
        if (!(UU instanceof EncodedVideoChunk || UU instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const FU = new Uint8Array(UU.byteLength);
        return UU.copyTo(FU), new gU(FU, UU.type, UU.timestamp / 1e6, (UU.duration ?? 0) / 1e6, void 0, void 0, uU)
      }
      clone(UU) {
        if (void 0 !== UU && ("object" !== typeof UU || null === UU)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== UU?.data && !(UU.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== UU?.type && "key" !== UU.type && "delta" !== UU.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== UU?.timestamp && !Number.isFinite(UU.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== UU?.duration && !Number.isFinite(UU.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== UU?.sequenceNumber && !Number.isFinite(UU.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== UU?.sideData && ("object" !== typeof UU.sideData || null === UU.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new gU(UU?.data ?? this.data, UU?.type ?? this.type, UU?.timestamp ?? this.timestamp, UU?.duration ?? this.duration, UU?.sequenceNumber ?? this.sequenceNumber, this.byteLength, UU?.sideData ?? this.sideData)
      }
    }
  },
  43432: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => SU,
      h: () => KU,
      j: () => MU,
      l: () => kU,
      n: () => iU
    });
    var tU = FU(43354),
      aU = FU(43392),
      gU = function(UU, uU, FU) {
        if (null !== uU && void 0 !== uU) {
          if ("object" !== typeof uU && "function" !== typeof uU) throw new TypeError("Object expected.");
          var tU, aU;
          if (FU) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            tU = uU[Symbol.asyncDispose]
          }
          if (void 0 === tU) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            tU = uU[Symbol.dispose], FU && (aU = tU)
          }
          if ("function" !== typeof tU) throw new TypeError("Object not disposable.");
          aU && (tU = function() {
            try {
              aU.call(this)
            } catch (UU) {
              return Promise.reject(UU)
            }
          }), UU.stack.push({
            value: uU,
            dispose: tU,
            async: FU
          })
        } else FU && UU.stack.push({
          async: !0
        });
        return uU
      },
      pU = function(UU) {
        return function(uU) {
          function FU(FU) {
            uU.error = uU.hasError ? new UU(FU, uU.error, "An error was suppressed during disposal.") : FU, uU.hasError = !0
          }
          var tU, aU = 0;
          return function UU() {
            for (; tU = uU.stack.pop();) try {
              if (!tU.async && 1 === aU) return aU = 0, uU.stack.push(tU), Promise.resolve().then(UU);
              if (tU.dispose) {
                var gU = tU.dispose.call(tU.value);
                if (tU.async) return aU |= 2, Promise.resolve(gU).then(UU, (function(uU) {
                  return FU(uU), UU()
                }))
              } else aU |= 1
            } catch (pU) {
              FU(pU)
            }
            if (1 === aU) return uU.hasError ? Promise.reject(uU.error) : Promise.resolve();
            if (uU.hasError) throw uU.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(UU, uU, FU) {
        var tU = new Error(FU);
        return tU.name = "SuppressedError", tU.error = UU, tU.suppressed = uU, tU
      });
    (0, tU.yc)();
    let nU = -1 / 0,
      NU = -1 / 0,
      dU = null;
    "undefined" !== typeof FinalizationRegistry && (dU = new FinalizationRegistry((UU => {
      const uU = performance.now();
      "video" === UU.type ? (uU - nU >= 1e3 && (aU.b._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), nU = uU), "undefined" !== typeof VideoFrame && UU.data instanceof VideoFrame && UU.data.close()) : (uU - NU >= 1e3 && (aU.b._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), NU = uU), "undefined" !== typeof AudioData && UU.data instanceof AudioData && UU.data.close())
    })));
    class AU {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const oU = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      WU = new Set(oU);
    class KU {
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
        return Math.trunc(tU.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(tU.v * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(UU, uU) {
        if (this._closed = !1, UU instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && UU instanceof SharedArrayBuffer || ArrayBuffer.isView(UU)) {
          if (!uU || "object" !== typeof uU) throw new TypeError("init must be an object.");
          if (void 0 === uU.format || !WU.has(uU.format)) throw new TypeError("init.format must be one of: " + oU.join(", "));
          if (!Number.isInteger(uU.codedWidth) || uU.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(uU.codedHeight) || uU.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== uU.rotation && ![0, 90, 180, 270].includes(uU.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== uU.flip && "boolean" !== typeof uU.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(uU.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== uU.duration && (!Number.isFinite(uU.duration) || uU.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== uU.layout) {
            if (!Array.isArray(uU.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const UU of uU.layout) {
              if (!UU || "object" !== typeof UU || Array.isArray(UU)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(UU.offset) || UU.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(UU.stride) || UU.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== uU.visibleRect && (0, tU.wd)(uU.visibleRect, "init.visibleRect"), void 0 !== uU.displayWidth && (!Number.isInteger(uU.displayWidth) || uU.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== uU.displayHeight && (!Number.isInteger(uU.displayHeight) || uU.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== uU.displayWidth !== (void 0 !== uU.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = uU.format, this.rotation = uU.rotation ?? 0, this.flip = uU.flip ?? !1, this.timestamp = uU.timestamp, this.duration = uU.duration ?? 0;
          const FU = uU.layout ?? GU(uU.format, uU.codedWidth, uU.codedHeight);
          let aU = uU.colorSpace ?? null;
          null === aU && (aU = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: uU.visibleRect?.left ?? 0,
            top: uU.visibleRect?.top ?? 0,
            width: uU.visibleRect?.width ?? uU.codedWidth,
            height: uU.visibleRect?.height ?? uU.codedHeight
          }, void 0 !== uU.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? uU.displayWidth : uU.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? uU.displayHeight : uU.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = uU._doNotCopy ? (0, tU.td)(UU) : (0, tU.td)(UU).slice(), this._layout = FU, this.colorSpace = new qU(aU)
        } else if ("undefined" !== typeof VideoFrame && UU instanceof VideoFrame) {
          if (void 0 !== uU?.rotation && ![0, 90, 180, 270].includes(uU.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== uU?.flip && "boolean" !== typeof uU.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== uU?.timestamp && !Number.isFinite(uU?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== uU?.duration && (!Number.isFinite(uU.duration) || uU.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== uU?.visibleRect && (0, tU.wd)(uU.visibleRect, "init.visibleRect"), this._data = UU, this._layout = null, this.format = UU.format, this.visibleRect = {
            left: UU.visibleRect?.x ?? 0,
            top: UU.visibleRect?.y ?? 0,
            width: UU.visibleRect?.width ?? UU.codedWidth,
            height: UU.visibleRect?.height ?? UU.codedHeight
          }, this.rotation = uU?.rotation ?? 0, this.flip = uU?.flip ?? !1, this.squarePixelWidth = UU.displayWidth, this.squarePixelHeight = UU.displayHeight, this.timestamp = uU?.timestamp ?? UU.timestamp / 1e6, this.duration = uU?.duration ?? (UU.duration ?? 0) / 1e6, this.colorSpace = new qU(UU.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && UU instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && UU instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && UU instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && UU instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && UU instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && UU instanceof OffscreenCanvas) {
          if (!uU || "object" !== typeof uU) throw new TypeError("init must be an object.");
          if (void 0 !== uU.rotation && ![0, 90, 180, 270].includes(uU.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== uU.flip && "boolean" !== typeof uU.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(uU.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== uU.duration && (!Number.isFinite(uU.duration) || uU.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== uU.visibleRect && (0, tU.wd)(uU.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new KU(new VideoFrame(UU, {
            timestamp: Math.trunc(uU.timestamp * tU.v),
            duration: Math.trunc((uU.duration ?? 0) * tU.v) || void 0,
            visibleRect: uU.visibleRect && {
              x: uU.visibleRect.left,
              y: uU.visibleRect.top,
              width: uU.visibleRect.width,
              height: uU.visibleRect.height
            }
          }), uU);
          let FU = 0,
            aU = 0;
          if ("naturalWidth" in UU ? (FU = UU.naturalWidth, aU = UU.naturalHeight) : "videoWidth" in UU ? (FU = UU.videoWidth, aU = UU.videoHeight) : "width" in UU && (FU = Number(UU.width), aU = Number(UU.height)), !FU || !aU) throw new TypeError("Could not determine dimensions.");
          const gU = uU.visibleRect ?? {
              left: 0,
              top: 0,
              width: FU,
              height: aU
            },
            pU = new OffscreenCanvas(gU.width, gU.height),
            nU = pU.getContext("2d", {
              alpha: (0, tU.Jb)(),
              willReadFrequently: !0
            });
          if (!nU) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          nU.drawImage(UU, -gU.left, -gU.top), this._data = pU, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: gU.width,
            height: gU.height
          }, this.squarePixelWidth = gU.width, this.squarePixelHeight = gU.height, this.rotation = uU.rotation ?? 0, this.flip = uU.flip ?? !1, this.timestamp = uU.timestamp, this.duration = uU.duration ?? 0, this.colorSpace = new qU({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(UU instanceof AU)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!uU || "object" !== typeof uU) throw new TypeError("init must be an object.");
          if (void 0 !== uU.rotation && ![0, 90, 180, 270].includes(uU.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== uU.flip && "boolean" !== typeof uU.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(uU.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== uU.duration && (!Number.isFinite(uU.duration) || uU.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = UU, UU._referenceCount++, this.format = UU.getFormat(), null !== this.format && !oU.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: UU.getCodedWidth(),
              height: UU.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = UU.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = UU.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = uU.rotation ?? 0, this.flip = uU.flip ?? !1, this.timestamp = uU.timestamp, this.duration = uU.duration ?? 0, this.colorSpace = UU.getColorSpace()
        }
        this.encodeOptions = uU?.encodeOptions ?? {}, this.pixelAspectRatio = (0, tU.gd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), dU?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, tU.P)(null !== this._data), this._data instanceof AU ? new KU(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : CU(this._data) ? new KU(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, tU.P)(this._layout), new KU(this._data, {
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
        })) : new KU(this._data, {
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
        this._closed || (dU?.unregister(this), this._data instanceof AU ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : CU(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (sU(UU), this._closed) throw new Error("VideoSample is closed.");
        if (null == (UU.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (CU(this._data)) return this._data.allocationSize(UU);
        return hU(this, UU).allocationSize
      }
      async copyTo(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, tU.Eb)(UU)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (sU(uU), this._closed) throw new Error("VideoSample is closed.");
        if (null == (uU.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, tU.P)(null !== this._data), CU(this._data)) return this._data.copyTo(UU, uU);
        if (uU.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(uU.format)) {
          if (!(this._data instanceof AU)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const FU = this.toVideoFrame(),
              tU = await FU.copyTo(UU, uU);
            return FU.close(), tU
          } {
            const FU = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const tU = gU(FU, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, uU.colorSpace ?? "srgb"), !1);
              if (!(tU instanceof KU)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(tU.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${tU.format}' instead.`);
              return await tU.copyTo(UU, uU)
            } catch (WU) {
              FU.error = WU, FU.hasError = !0
            } finally {
              pU(FU)
            }
          }
        }
        const FU = hU(this, uU);
        (0, tU.P)(this.format);
        const aU = (0, tU.td)(UU);
        if (aU.byteLength < FU.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${FU.allocationSize}, Available: ${aU.byteLength}`);
        const nU = PU(this.format);
        let NU;
        if (this._data instanceof AU) {
          let UU = this._data.getDataPlanes();
          if ((0, tU._b)(UU) && (UU = await UU), !Array.isArray(UU) || UU.some((UU => !(UU.data instanceof Uint8Array) || !Number.isInteger(UU.stride) || UU.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          NU = UU
        } else if (this._data instanceof Uint8Array)(0, tU.P)(this._layout), (0, tU.P)(this._layout.length === nU.length), NU = this._layout.map(((UU, uU) => {
          const FU = Math.ceil(this.codedHeight / nU[uU].heightDivisor);
          return {
            data: this._data.subarray(UU.offset, UU.offset + UU.stride * FU),
            stride: UU.stride
          }
        }));
        else {
          const UU = this._data.getContext("2d");
          (0, tU.P)(UU);
          const uU = UU.getImageData(0, 0, this.codedWidth, this.codedHeight);
          NU = [{
            data: (0, tU.td)(uU.data),
            stride: 4 * this.codedWidth
          }]
        }
        const dU = [],
          oU = nU.length;
        for (let tU = 0; tU < oU; tU++) {
          const UU = FU.computedLayouts[tU],
            uU = NU[tU].stride,
            gU = NU[tU].data;
          let pU = UU.sourceTop * uU;
          pU += UU.sourceLeftBytes;
          let nU = UU.destinationOffset;
          const AU = UU.sourceWidthBytes,
            oU = {
              offset: nU,
              stride: UU.destinationStride
            };
          for (let FU = 0; FU < UU.sourceHeight; FU++) {
            if (pU + AU > gU.byteLength) throw new Error("Source buffer OOB read.");
            if (nU + AU > aU.byteLength) throw new Error("Destination buffer OOB write.");
            const FU = gU.subarray(pU, pU + AU);
            aU.set(FU, nU), pU += uU, nU += UU.destinationStride
          }
          dU.push(oU)
        }
        if (void 0 !== uU.format) {
          const UU = this.format.startsWith("RGB") !== uU.format.startsWith("RGB"),
            tU = this.format.includes("X") && uU.format.includes("A");
          if (UU || tU)
            for (let uU = 0; uU < FU.allocationSize; uU += 4) {
              if (UU) {
                const UU = aU[uU],
                  FU = aU[uU + 2];
                aU[uU] = FU, aU[uU + 2] = UU
              }
              tU && (aU[uU + 3] = 255)
            }
        }
        return dU
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, tU.P)(null !== this._data), this._data instanceof AU) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const UU = this._data.getDataPlanes();
          if ((0, tU._b)(UU)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const uU = UU.reduce(((UU, uU) => UU + uU.data.byteLength), 0),
            FU = new Uint8Array(uU);
          let aU = 0;
          const gU = [];
          for (const tU of UU) FU.set(tU.data, aU), gU.push(aU), aU += tU.data.byteLength;
          return new VideoFrame(FU, {
            format: this.format,
            layout: UU.map(((UU, uU) => ({
              offset: gU[uU],
              stride: UU.stride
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
        return CU(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, tU.P)(this._layout), new VideoFrame(this._data, {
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
      draw(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        let dU = 0,
          AU = 0,
          oU = this.displayWidth,
          WU = this.displayHeight,
          KU = 0,
          xU = 0,
          LU = this.displayWidth,
          eU = this.displayHeight;
        if (void 0 !== gU ? (dU = uU, AU = FU, oU = tU, WU = aU, KU = gU, xU = pU, void 0 !== nU ? (LU = nU, eU = NU) : (LU = oU, eU = WU)) : (KU = uU, xU = FU, void 0 !== tU && (LU = tU, eU = aU)), !("undefined" !== typeof CanvasRenderingContext2D && UU instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && UU instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(dU)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(AU)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(oU) || oU < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(WU) || WU < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(KU)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(xU)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(LU) || LU < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(eU) || eU < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: dU,
          sy: AU,
          sWidth: oU,
          sHeight: WU
        } = this._unmapSourceRegion(dU, AU, oU, WU, this.rotation, this.flip));
        const bU = this.toCanvasImageSource();
        UU.save();
        const qU = KU + LU / 2,
          CU = xU + eU / 2;
        UU.translate(qU, CU), this.flip && UU.scale(-1, 1), UU.rotate(this.rotation * Math.PI / 180);
        const vU = this.rotation % 180 === 0 ? 1 : LU / eU;
        UU.scale(1 / vU, vU), UU.drawImage(bU, dU, AU, oU, WU, -LU / 2, -eU / 2, LU, eU), UU.restore()
      }
      drawWithFit(UU, uU) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && UU instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && UU instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!uU || "object" !== typeof uU) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(uU.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== uU.rotation && ![0, 90, 180, 270].includes(uU.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== uU.flip && "boolean" !== typeof uU.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== uU.crop && iU(uU.crop, "options.");
        const FU = UU.canvas.width,
          tU = UU.canvas.height,
          aU = uU.rotation ?? this.rotation,
          gU = uU.flip ?? this.flip,
          [pU, nU] = aU % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let NU, dU, AU, oU, WU = uU.crop;
        WU && (WU = vU(WU, pU, nU));
        const {
          sx: KU,
          sy: xU,
          sWidth: LU,
          sHeight: eU
        } = this._unmapSourceRegion(uU.crop?.left ?? 0, uU.crop?.top ?? 0, uU.crop?.width ?? pU, uU.crop?.height ?? nU, aU, gU);
        if ("fill" === uU.fit) NU = 0, dU = 0, AU = FU, oU = tU;
        else {
          const [UU, aU] = uU.crop ? [uU.crop.width, uU.crop.height] : [pU, nU], gU = "contain" === uU.fit ? Math.min(FU / UU, tU / aU) : Math.max(FU / UU, tU / aU);
          AU = UU * gU, oU = aU * gU, NU = (FU - AU) / 2, dU = (tU - oU) / 2
        }
        UU.save();
        const bU = aU % 180 === 0 ? 1 : AU / oU;
        UU.translate(FU / 2, tU / 2), gU && UU.scale(-1, 1), UU.rotate(aU * Math.PI / 180), UU.scale(1 / bU, bU), UU.translate(-FU / 2, -tU / 2), UU.drawImage(this.toCanvasImageSource(), KU, xU, LU, eU, NU, dU, AU, oU), UU.restore()
      }
      _unmapSourceRegion(UU, uU, FU, tU, aU, gU) {
        if (gU) {
          UU = (aU % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - UU - FU
        }
        return 90 === aU ? [UU, uU, FU, tU] = [uU, this.squarePixelHeight - UU - FU, tU, FU] : 180 === aU ? [UU, uU] = [this.squarePixelWidth - UU - FU, this.squarePixelHeight - uU - tU] : 270 === aU && ([UU, uU, FU, tU] = [this.squarePixelWidth - uU - tU, UU, tU, FU]), {
          sx: UU,
          sy: uU,
          sWidth: FU,
          sHeight: tU
        }
      }
      _drawWithFitAndMipmapping(UU, uU, FU) {
        const tU = UU.width,
          aU = UU.height,
          [gU, pU] = FU.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          nU = FU.crop ? FU.crop.width : gU,
          NU = FU.crop ? FU.crop.height : pU;
        let dU = 0;
        2 * tU < nU && 2 * aU < NU && (dU = Math.floor(Math.log2(Math.min(nU / tU, NU / aU))));
        const AU = tU * 2 ** dU,
          oU = aU * 2 ** dU,
          {
            canvas: WU,
            context: KU,
            isNew: xU
          } = dU > 0 ? bU(AU, oU) : {
            canvas: UU,
            context: uU,
            isNew: FU.targetIsFresh
          };
        KU.imageSmoothingQuality = "high", FU.fillBlack ? (KU.fillStyle = "black", KU.fillRect(0, 0, AU, oU)) : xU || KU.clearRect(0, 0, AU, oU), this.drawWithFit(KU, {
          fit: FU.fit,
          rotation: FU.rotation,
          flip: FU.flip,
          crop: FU.crop
        }), KU.globalCompositeOperation = "copy";
        for (let LU = dU; LU > 1; LU--) {
          const UU = tU * 2 ** LU,
            uU = aU * 2 ** LU;
          KU.drawImage(WU, 0, 0, UU, uU, 0, 0, UU / 2, uU / 2)
        }
        KU.globalCompositeOperation = "source-over", dU > 0 && (uU.imageSmoothingQuality = "high", uU.globalCompositeOperation = "copy", uU.drawImage(WU, 0, 0, 2 * tU, 2 * aU, 0, 0, tU, aU), uU.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, tU.P)(null !== this._data), this._data instanceof AU || this._data instanceof Uint8Array) {
          const UU = this.toVideoFrame();
          return queueMicrotask((() => UU.close())), UU
        }
        return this._data
      }
      async transform(UU) {
        if (!UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (void 0 !== UU.width && (!Number.isInteger(UU.width) || UU.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== UU.height && (!Number.isInteger(UU.height) || UU.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== UU.roundDimensionsTo && (!Number.isInteger(UU.roundDimensionsTo) || UU.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== UU.fit && !["fill", "contain", "cover"].includes(UU.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== UU.width && void 0 !== UU.height && void 0 === UU.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== UU.rotate && ![0, 90, 180, 270].includes(UU.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== UU.flip && "boolean" !== typeof UU.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== UU.crop && iU(UU.crop, "options."), void 0 !== UU.alpha && !["keep", "discard"].includes(UU.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: uU,
          flip: FU
        } = (0, tU.nb)(this.rotation, this.flip, UU.rotate ?? 0, UU.flip ?? !1), [aU, gU] = uU % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let pU = UU.crop;
        pU && (pU = vU(pU, aU, gU));
        const nU = pU ? pU.width : aU,
          NU = pU ? pU.height : gU,
          dU = nU / NU;
        let AU, oU;
        void 0 !== UU.width && void 0 === UU.height ? (AU = UU.width, oU = AU / dU) : void 0 === UU.width && void 0 !== UU.height ? (oU = UU.height, AU = oU * dU) : void 0 !== UU.width && void 0 !== UU.height ? (AU = UU.width, oU = UU.height) : (AU = nU, oU = NU), AU = (0, tU.Sc)(AU, UU.roundDimensionsTo ?? 1), oU = (0, tU.Sc)(oU, UU.roundDimensionsTo ?? 1);
        const WU = {
          width: AU,
          height: oU,
          fit: UU.fit ?? "fill",
          rotation: uU,
          flip: FU,
          crop: pU ?? {
            left: 0,
            top: 0,
            width: aU,
            height: gU
          },
          alpha: UU.alpha ?? "keep"
        };
        for (const KU of xU) {
          let UU = KU(this, WU);
          if ((0, tU._b)(UU) && (UU = await UU), null !== UU) return UU
        }
        const {
          canvas: LU,
          context: eU,
          isNew: qU
        } = bU(WU.width, WU.height);
        return this._drawWithFitAndMipmapping(LU, eU, {
          fit: WU.fit,
          rotation: WU.rotation,
          flip: WU.flip,
          crop: WU.crop,
          targetIsFresh: qU,
          fillBlack: "discard" === WU.alpha
        }), new KU(LU, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(UU) {
        if (![0, 90, 180, 270].includes(UU)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = UU
      }
      setFlip(UU) {
        if ("boolean" !== typeof UU) throw new TypeError("newFlip must be a boolean.");
        this.flip = UU
      }
      setTimestamp(UU) {
        if (!Number.isFinite(UU)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = UU
      }
      setDuration(UU) {
        if (!Number.isFinite(UU) || UU < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = UU
      }
      setEncodeOptions(UU) {
        if (!UU || "object" !== typeof UU) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = UU
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const xU = [],
      LU = [];
    let eU = 0;
    const bU = (UU, uU) => {
      for (const tU of LU)
        if (tU.canvas.width === UU && tU.canvas.height === uU) return tU.age = eU++, {
          canvas: tU.canvas,
          context: tU.context,
          isNew: !1
        };
      let FU;
      if ("undefined" !== typeof OffscreenCanvas) FU = new OffscreenCanvas(UU, uU);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        FU = document.createElement("canvas"), FU.width = UU, FU.height = uU
      }
      const aU = FU.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!aU) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return LU.length >= 3 && LU.splice((0, tU.K)(LU, (UU => UU.age)), 1), LU.push({
        canvas: FU,
        context: aU,
        age: eU++
      }), {
        canvas: FU,
        context: aU,
        isNew: !0
      }
    };
    class qU {
      constructor(UU) {
        if (void 0 !== UU) {
          if (!UU || "object" !== typeof UU) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const uU = Object.keys(tU.h);
          if (null != UU.primaries && !uU.includes(UU.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${uU.join(", ")}.`);
          const FU = Object.keys(tU.y);
          if (null != UU.transfer && !FU.includes(UU.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${FU.join(", ")}.`);
          const aU = Object.keys(tU.r);
          if (null != UU.matrix && !aU.includes(UU.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${aU.join(", ")}.`);
          if (null != UU.fullRange && "boolean" !== typeof UU.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = UU?.primaries ?? null, this.transfer = UU?.transfer ?? null, this.matrix = UU?.matrix ?? null, this.fullRange = UU?.fullRange ?? null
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
    const CU = UU => "undefined" !== typeof VideoFrame && UU instanceof VideoFrame,
      vU = (UU, uU, FU) => {
        const aU = Math.min(UU.left, uU),
          gU = Math.min(UU.top, FU),
          pU = Math.min(UU.width, uU - aU),
          nU = Math.min(UU.height, FU - gU);
        return (0, tU.P)(pU >= 0), (0, tU.P)(nU >= 0), {
          left: aU,
          top: gU,
          width: pU,
          height: nU
        }
      },
      iU = (UU, uU) => {
        if (!UU || "object" !== typeof UU) throw new TypeError(uU + "crop, when provided, must be an object.");
        if (!Number.isInteger(UU.left) || UU.left < 0) throw new TypeError(uU + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(UU.top) || UU.top < 0) throw new TypeError(uU + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(UU.width) || UU.width < 0) throw new TypeError(uU + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(UU.height) || UU.height < 0) throw new TypeError(uU + "crop.height must be a non-negative integer.")
      },
      sU = UU => {
        if (!UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (void 0 !== UU.colorSpace && !["display-p3", "srgb"].includes(UU.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== UU.format && "string" !== typeof UU.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== UU.layout) {
          if (!Array.isArray(UU.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const uU of UU.layout) {
            if (!uU || "object" !== typeof uU) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(uU.offset) || uU.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(uU.stride) || uU.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== UU.rect) {
          if (!UU.rect || "object" !== typeof UU.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== UU.rect.x && (!Number.isInteger(UU.rect.x) || UU.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== UU.rect.y && (!Number.isInteger(UU.rect.y) || UU.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== UU.rect.width && (!Number.isInteger(UU.rect.width) || UU.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== UU.rect.height && (!Number.isInteger(UU.rect.height) || UU.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      GU = (UU, uU, FU) => {
        const tU = PU(UU),
          aU = [];
        let gU = 0;
        for (const pU of tU) {
          const UU = Math.ceil(uU / pU.widthDivisor),
            tU = Math.ceil(FU / pU.heightDivisor),
            nU = UU * pU.sampleBytes,
            NU = nU * tU;
          aU.push({
            offset: gU,
            stride: nU
          }), gU += NU
        }
        return aU
      },
      PU = UU => {
        const uU = (UU, uU, FU, tU, aU) => {
          const gU = [{
            sampleBytes: UU,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: uU,
            widthDivisor: FU,
            heightDivisor: tU
          }, {
            sampleBytes: uU,
            widthDivisor: FU,
            heightDivisor: tU
          }];
          return aU && gU.push({
            sampleBytes: UU,
            widthDivisor: 1,
            heightDivisor: 1
          }), gU
        };
        switch (UU) {
          case "I420":
            return uU(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return uU(2, 2, 2, 2, !1);
          case "I420A":
            return uU(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return uU(2, 2, 2, 2, !0);
          case "I422":
            return uU(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return uU(2, 2, 2, 1, !1);
          case "I422A":
            return uU(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return uU(2, 2, 2, 1, !0);
          case "I444":
            return uU(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return uU(2, 2, 1, 1, !1);
          case "I444A":
            return uU(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return uU(2, 2, 1, 1, !0);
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
            (0, tU.N)(UU), (0, tU.P)(!1)
        }
      },
      hU = (UU, uU) => {
        const FU = {
            left: 0,
            top: 0,
            width: UU.codedWidth,
            height: UU.codedHeight
          },
          tU = uU.rect,
          aU = EU(FU, tU, UU.codedWidth, UU.codedHeight, UU.format),
          gU = uU.layout;
        let pU;
        if (uU.format && uU.format !== UU.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(uU.format)) throw new Error("NotSupportedError: Invalid destination format.");
          pU = uU.format
        } else pU = UU.format;
        return cU(aU, pU, gU)
      },
      EU = (UU, uU, FU, tU, aU) => {
        const gU = {
          ...UU
        };
        if (void 0 !== uU) {
          if (0 === uU.width || 0 === uU.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((uU.x || 0) + (uU.width || 0) > FU) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((uU.y || 0) + (uU.height || 0) > tU) throw new TypeError("visibleRect exceeds codedHeight.");
          gU.x = uU.x || 0, gU.y = uU.y || 0, gU.width = uU.width || 0, gU.height = uU.height || 0
        }
        if (!yU(aU, gU)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return gU
      },
      yU = (UU, uU) => {
        if (null === UU) return !0;
        const FU = PU(UU);
        for (let tU = 0; tU < FU.length; tU++) {
          const UU = FU[tU],
            aU = UU.widthDivisor,
            gU = UU.heightDivisor;
          if ((uU.x || 0) % aU !== 0) return !1;
          if ((uU.y || 0) % gU !== 0) return !1
        }
        return !0
      },
      cU = (UU, uU, FU) => {
        const tU = PU(uU),
          aU = tU.length;
        if (void 0 !== FU && FU.length !== aU) throw new TypeError(`Layout must have ${aU} planes.`);
        let gU = 0;
        const pU = [],
          nU = [];
        for (let NU = 0; NU < aU; NU++) {
          const uU = tU[NU],
            aU = uU.sampleBytes,
            dU = uU.widthDivisor,
            AU = uU.heightDivisor,
            oU = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (oU.sourceTop = Math.ceil(Math.trunc(UU.y || 0) / AU), oU.sourceHeight = Math.ceil(Math.trunc(UU.height || 0) / AU), oU.sourceLeftBytes = Math.floor(Math.trunc(UU.x || 0) / dU) * aU, oU.sourceWidthBytes = Math.floor(Math.trunc(UU.width || 0) / dU) * aU, void 0 !== FU) {
            const UU = FU[NU];
            if (UU.stride < oU.sourceWidthBytes) throw new TypeError(`Stride for plane ${NU} is too small.`);
            oU.destinationOffset = UU.offset, oU.destinationStride = UU.stride
          } else oU.destinationOffset = gU, oU.destinationStride = oU.sourceWidthBytes;
          const WU = oU.destinationStride * oU.sourceHeight + oU.destinationOffset;
          if (WU > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          nU.push(WU), gU = Math.max(gU, WU);
          for (let UU = 0; UU < NU; UU++) {
            const uU = pU[UU];
            if (!(nU[NU] <= uU.destinationOffset || nU[UU] <= oU.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          pU.push(oU)
        }
        return {
          allocationSize: gU,
          computedLayouts: pU
        }
      },
      zU = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class JU {
      constructor() {
        this._referenceCount = 0
      }
    }
    class SU {
      get microsecondTimestamp() {
        return Math.trunc(tU.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(tU.v * this.duration)
      }
      constructor(UU) {
        if (this._closed = !1, IU(UU)) {
          if (null === UU.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = UU, this.format = UU.format, this.sampleRate = UU.sampleRate, this.numberOfFrames = UU.numberOfFrames, this.numberOfChannels = UU.numberOfChannels, this.timestamp = UU.timestamp / 1e6, this.duration = UU.numberOfFrames / UU.sampleRate
        } else if (UU instanceof JU) {
          if (this._data = UU, UU._referenceCount++, this.format = UU.getFormat(), !zU.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = UU.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = UU.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = UU.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = UU.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!UU || "object" !== typeof UU) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!zU.has(UU.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(UU.sampleRate) || UU.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(UU.numberOfChannels) || 0 === UU.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(UU?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const uU = UU.data.byteLength / (ZU(UU.format) * UU.numberOfChannels);
          if (!Number.isInteger(uU)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let FU;
          if (this.format = UU.format, this.sampleRate = UU.sampleRate, this.numberOfFrames = uU, this.numberOfChannels = UU.numberOfChannels, this.timestamp = UU.timestamp, this.duration = uU / UU.sampleRate, UU.data instanceof ArrayBuffer) FU = new Uint8Array(UU.data);
          else {
            if (!ArrayBuffer.isView(UU.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            FU = new Uint8Array(UU.data.buffer, UU.data.byteOffset, UU.data.byteLength)
          }
          const tU = this.numberOfFrames * this.numberOfChannels * ZU(this.format);
          if (FU.byteLength < tU) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = FU
        }
        dU?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(UU) {
        if (!UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (!Number.isInteger(UU.planeIndex) || UU.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== UU.format && !zU.has(UU.format)) throw new TypeError("Invalid format.");
        if (void 0 !== UU.frameOffset && (!Number.isInteger(UU.frameOffset) || UU.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== UU.frameCount && (!Number.isInteger(UU.frameCount) || UU.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const uU = UU.format ?? this.format,
          FU = UU.frameOffset ?? 0;
        if (FU >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const tU = void 0 !== UU.frameCount ? UU.frameCount : this.numberOfFrames - FU;
        if (tU > this.numberOfFrames - FU) throw new RangeError("frameCount out of range");
        const aU = ZU(uU),
          gU = jU(uU);
        if (gU && UU.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!gU && 0 !== UU.planeIndex) throw new RangeError("planeIndex out of range");
        return (gU ? tU : tU * this.numberOfChannels) * aU
      }
      copyTo(UU, uU) {
        if (!(0, tU.Eb)(UU)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!uU || "object" !== typeof uU) throw new TypeError("options must be an object.");
        if (!Number.isInteger(uU.planeIndex) || uU.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== uU.format && !zU.has(uU.format)) throw new TypeError("Invalid format.");
        if (void 0 !== uU.frameOffset && (!Number.isInteger(uU.frameOffset) || uU.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== uU.frameCount && (!Number.isInteger(uU.frameCount) || uU.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: FU,
          frameCount: aU,
          frameOffset: gU
        } = uU;
        let {
          planeIndex: pU
        } = uU, nU = this.format;
        const NU = FU ?? this.format;
        if (!NU) throw new Error("Destination format not determined");
        const dU = this.numberOfFrames,
          AU = this.numberOfChannels,
          oU = gU ?? 0;
        if (oU >= dU) throw new RangeError("frameOffset out of range");
        const WU = void 0 !== aU ? aU : dU - oU;
        if (WU > dU - oU) throw new RangeError("frameCount out of range");
        const KU = ZU(NU),
          xU = jU(NU);
        if (xU && pU >= AU) throw new RangeError("planeIndex out of range");
        if (!xU && 0 !== pU) throw new RangeError("planeIndex out of range");
        const LU = (xU ? WU : WU * AU) * KU;
        if (UU.byteLength < LU) throw new RangeError("Destination buffer is too small");
        const eU = (0, tU.qd)(UU),
          bU = rU(NU);
        if (IU(this._data)) {
          if ((0, tU.cc)() && AU > 2 && NU !== nU) return void BU(this._data, eU, nU, NU, AU, pU, oU, WU);
          try {
            return void this._data.copyTo(UU, {
              planeIndex: pU,
              frameOffset: oU,
              frameCount: WU,
              format: NU
            })
          } catch (GU) {
            if ("f32-planar" === NU) throw GU;
            nU = "f32-planar"
          }
        }
        const qU = QU(nU),
          CU = ZU(nU),
          vU = jU(nU);
        let iU;
        if (this._data instanceof JU) {
          const UU = UU => {
            const uU = this._data.getDataPlane(UU);
            if (!(uU instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const FU = dU * CU * (vU ? 1 : AU);
            if (uU.byteLength !== FU) throw new TypeError(`Data plane ${UU} has invalid size. Expected exactly ${FU} bytes, got ${uU.byteLength} bytes.`);
            return uU
          };
          if (vU)
            if (xU) iU = UU(pU), pU = 0;
            else {
              iU = new Uint8Array(dU * CU * AU);
              for (let uU = 0; uU < AU; uU++) {
                const FU = UU(uU);
                iU.set(FU, uU * dU * CU)
              }
            }
          else iU = UU(0)
        } else if (this._data instanceof Uint8Array) iU = this._data;
        else if ((0, tU.P)("f32-planar" === nU), xU) iU = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: pU
        })), this._data.copyTo(iU, {
          format: "f32-planar",
          planeIndex: pU
        }), pU = 0;
        else {
          iU = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * AU);
          for (let UU = 0; UU < AU; UU++) this._data.copyTo(iU.subarray(UU * dU * CU, (UU + 1) * dU * CU), {
            format: "f32-planar",
            planeIndex: UU
          })
        }
        const sU = (0, tU.qd)(iU);
        for (let tU = 0; tU < WU; tU++)
          if (xU) {
            let UU;
            UU = vU ? (pU * dU + (tU + oU)) * CU : ((tU + oU) * AU + pU) * CU;
            bU(eU, tU * KU, qU(sU, UU))
          } else
            for (let UU = 0; UU < AU; UU++) {
              let uU;
              uU = vU ? (UU * dU + (tU + oU)) * CU : ((tU + oU) * AU + UU) * CU;
              bU(eU, (tU * AU + UU) * KU, qU(sU, uU))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof JU) {
          const UU = new SU(this._data);
          return UU.setTimestamp(this.timestamp), UU
        }
        if (IU(this._data)) {
          const UU = new SU(this._data.clone());
          return UU.setTimestamp(this.timestamp), UU
        }
        return new SU({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(UU) || UU < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(uU) || uU < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (UU > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (uU > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (uU < UU) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const FU = uU - UU,
          tU = ZU(this.format);
        let aU;
        if (jU(this.format)) {
          const uU = FU * tU;
          if (aU = new Uint8Array(uU * this.numberOfChannels), FU > 0)
            for (let tU = 0; tU < this.numberOfChannels; tU++) this.copyTo(aU.subarray(tU * uU, (tU + 1) * uU), {
              planeIndex: tU,
              format: this.format,
              frameOffset: UU,
              frameCount: FU
            })
        } else aU = new Uint8Array(FU * this.numberOfChannels * tU), FU > 0 && this.copyTo(aU, {
          planeIndex: 0,
          format: this.format,
          frameOffset: UU,
          frameCount: FU
        });
        return new SU({
          data: aU,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + UU / this.sampleRate
        })
      }
      close() {
        this._closed || (dU?.unregister(this), this._data instanceof JU ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : IU(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof JU ? this._createAudioDataFromData() : IU(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (jU(this.format)) {
          const UU = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            uU = new ArrayBuffer(UU * this.numberOfChannels);
          for (let FU = 0; FU < this.numberOfChannels; FU++) this.copyTo(new Uint8Array(uU, FU * UU, UU), {
            planeIndex: FU,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: uU
          })
        } {
          const UU = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(UU, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: UU
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const UU = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          uU = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let FU = 0; FU < this.numberOfChannels; FU++) this.copyTo(uU, {
          planeIndex: FU,
          format: "f32-planar"
        }), UU.copyToChannel(uU, FU);
        return UU
      }
      setTimestamp(UU) {
        if (!Number.isFinite(UU)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = UU
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(UU, uU) {
        if (!(UU instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const FU = UU.numberOfChannels,
          tU = UU.sampleRate,
          aU = UU.length,
          gU = Math.floor(24e4 / FU);
        let pU = 0,
          nU = aU;
        for (; nU > 0;) {
          const aU = Math.min(gU, nU),
            NU = new Float32Array(FU * aU);
          for (let uU = 0; uU < FU; uU++) UU.copyFromChannel(NU.subarray(uU * aU, (uU + 1) * aU), uU, pU);
          yield new SU({
            format: "f32-planar",
            sampleRate: tU,
            numberOfFrames: aU,
            numberOfChannels: FU,
            timestamp: uU + pU / tU,
            data: NU
          }), pU += aU, nU -= aU
        }
      }
      static fromAudioBuffer(UU, uU) {
        if (!(UU instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const FU = UU.numberOfChannels,
          tU = UU.sampleRate,
          aU = UU.length,
          gU = Math.floor(24e4 / FU);
        let pU = 0,
          nU = aU;
        const NU = [];
        for (; nU > 0;) {
          const aU = Math.min(gU, nU),
            dU = new Float32Array(FU * aU);
          for (let uU = 0; uU < FU; uU++) UU.copyFromChannel(dU.subarray(uU * aU, (uU + 1) * aU), uU, pU);
          const AU = new SU({
            format: "f32-planar",
            sampleRate: tU,
            numberOfFrames: aU,
            numberOfChannels: FU,
            timestamp: uU + pU / tU,
            data: dU
          });
          NU.push(AU), pU += aU, nU -= aU
        }
        return NU
      }
    }
    const ZU = UU => {
        switch (UU) {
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
      jU = UU => {
        switch (UU) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      QU = UU => {
        switch (UU) {
          case "u8":
          case "u8-planar":
            return (UU, uU) => (UU.getUint8(uU) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (UU, uU) => UU.getInt16(uU, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (UU, uU) => UU.getInt32(uU, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (UU, uU) => UU.getFloat32(uU, !0)
        }
      },
      rU = UU => {
        switch (UU) {
          case "u8":
          case "u8-planar":
            return (UU, uU, FU) => UU.setUint8(uU, (0, tU.cb)(Math.round(128 * FU) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (UU, uU, FU) => UU.setInt16(uU, (0, tU.cb)(Math.round(32768 * FU), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (UU, uU, FU) => UU.setInt32(uU, (0, tU.cb)(Math.round(2147483648 * FU), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (UU, uU, FU) => UU.setFloat32(uU, FU, !0)
        }
      },
      IU = UU => "undefined" !== typeof AudioData && UU instanceof AudioData,
      kU = UU => {
        switch (UU) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return UU
        }
      },
      BU = (UU, uU, FU, aU, gU, pU, nU, NU) => {
        const dU = QU(FU),
          AU = rU(aU),
          oU = ZU(FU),
          WU = ZU(aU),
          KU = jU(FU);
        if (jU(aU))
          if (KU) {
            const aU = new ArrayBuffer(NU * oU),
              gU = (0, tU.qd)(aU);
            UU.copyTo(aU, {
              planeIndex: pU,
              frameOffset: nU,
              frameCount: NU,
              format: FU
            });
            for (let UU = 0; UU < NU; UU++) {
              AU(uU, UU * WU, dU(gU, UU * oU))
            }
          } else {
            const aU = new ArrayBuffer(NU * gU * oU),
              KU = (0, tU.qd)(aU);
            UU.copyTo(aU, {
              planeIndex: 0,
              frameOffset: nU,
              frameCount: NU,
              format: FU
            });
            for (let UU = 0; UU < NU; UU++) {
              AU(uU, UU * WU, dU(KU, (UU * gU + pU) * oU))
            }
          }
        else if (KU) {
          const aU = new ArrayBuffer(NU * oU),
            pU = (0, tU.qd)(aU);
          for (let tU = 0; tU < gU; tU++) {
            UU.copyTo(aU, {
              planeIndex: tU,
              frameOffset: nU,
              frameCount: NU,
              format: FU
            });
            for (let UU = 0; UU < NU; UU++) {
              AU(uU, (UU * gU + tU) * WU, dU(pU, UU * oU))
            }
          }
        } else {
          const aU = new ArrayBuffer(NU * gU * oU),
            pU = (0, tU.qd)(aU);
          UU.copyTo(aU, {
            planeIndex: 0,
            frameOffset: nU,
            frameCount: NU,
            format: FU
          });
          for (let UU = 0; UU < NU; UU++)
            for (let FU = 0; FU < gU; FU++) {
              const tU = UU * gU + FU;
              AU(uU, tU * WU, dU(pU, tU * oU))
            }
        }
      },
      MU = (UU, uU) => {
        const FU = UU.allocationSize({
            format: uU,
            planeIndex: 0
          }),
          tU = new ArrayBuffer(FU);
        return UU.copyTo(tU, {
          format: uU,
          planeIndex: 0
        }), new SU({
          data: tU,
          format: uU,
          numberOfChannels: UU.numberOfChannels,
          sampleRate: UU.sampleRate,
          timestamp: UU.timestamp,
          duration: UU.duration
        })
      }
  },
  43401: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      c: () => dU,
      e: () => gU,
      i: () => NU
    });
    const tU = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      aU = /^WEBVTT(.|\n)*?\n{2}/,
      gU = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class pU {
      constructor(UU) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = UU
      }
      parse(UU) {
        let uU;
        if (UU = UU.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), tU.lastIndex = 0, !this.preambleText) {
          if (!aU.test(UU)) throw new Error("WebVTT preamble incorrect.");
          uU = tU.exec(UU);
          const FU = UU.slice(0, uU?.index ?? UU.length).trimEnd();
          if (!FU) throw new Error("No WebVTT preamble provided.");
          this.preambleText = FU, uU && (UU = UU.slice(uU.index), tU.lastIndex = 0)
        }
        for (; uU = tU.exec(UU);) {
          const FU = UU.slice(0, uU.index),
            aU = uU[1],
            gU = uU.index + uU[0].length,
            pU = UU.indexOf("\n", gU) + 1,
            nU = UU.slice(gU, pU).trim();
          let dU = UU.indexOf("\n\n", gU); - 1 === dU && (dU = UU.length);
          const AU = NU(uU[2]),
            oU = NU(uU[3]) - AU,
            WU = UU.slice(pU, dU).trim();
          UU = UU.slice(dU).trimStart(), tU.lastIndex = 0;
          const KU = {
              timestamp: AU / 1e3,
              duration: oU / 1e3,
              text: WU,
              identifier: aU,
              settings: nU,
              notes: FU
            },
            xU = {};
          this.preambleEmitted || (xU.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(KU, xU)
        }
      }
    }
    const nU = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      NU = UU => {
        const uU = nU.exec(UU);
        if (!uU) throw new Error("Expected match.");
        return 36e5 * Number(uU[1] || "0") + 6e4 * Number(uU[2]) + 1e3 * Number(uU[3]) + Number(uU[4])
      },
      dU = UU => {
        const uU = Math.floor(UU / 36e5),
          FU = Math.floor(UU % 36e5 / 6e4),
          tU = Math.floor(UU % 6e4 / 1e3),
          aU = UU % 1e3;
        return uU.toString().padStart(2, "0") + ":" + FU.toString().padStart(2, "0") + ":" + tU.toString().padStart(2, "0") + "." + aU.toString().padStart(3, "0")
      }
  },
  43414: (UU, uU, FU) => {
    var tU;
    FU.d(uU, {
      c: () => dU,
      e: () => AU,
      f: () => WU,
      g: () => pU
    });
    var aU = FU(43422),
      gU = FU(43354);
    "undefined" !== typeof(tU || (tU = FU.t(aU, 2))) && (tU || (tU = FU.t(aU, 2)));
    class pU extends gU.m {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(UU) {
        !1 !== this._monotonicity && (this._monotonicity = UU)
      }
      _dispatchWrite(UU, uU) {
        this.onwrite?.(UU, uU), this._emit("write", {
          start: UU,
          end: uU
        })
      }
      slice(UU) {
        if (!Number.isInteger(UU) || UU < 0) throw new TypeError("offset must be a non-negative integer.");
        return new oU(this, UU)
      }
    }
    const nU = 65536,
      NU = 2 ** 32;
    class dU extends pU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !UU || "object" !== typeof UU) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== UU.onFinalize && "function" !== typeof UU.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = UU, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(nU, {
            maxByteLength: NU
          })
        } catch {
          this._buffer = new ArrayBuffer(nU), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(nU);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(UU) {
        let uU = this._buffer.byteLength;
        for (; uU < UU;) uU *= 2;
        if (uU !== this._buffer.byteLength) {
          if (uU > NU) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(uU);
          else {
            const UU = new ArrayBuffer(uU),
              FU = new Uint8Array(UU);
            FU.set(this._bytes, 0), this._buffer = UU, this._bytes = FU
          }
        }
      }
      _start() {}
      _write(UU, uU) {
        this._ensureSize(uU + UU.byteLength), this._bytes.set(UU, uU), this._maxPos = Math.max(this._maxPos, uU + UU.byteLength), this._dispatchWrite(uU, uU + UU.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(UU, uU) {
        return this._bytes.slice(UU, uU)
      }
    }
    class AU extends pU {
      _start() {}
      _write(UU, uU) {
        this._dispatchWrite(uU, uU + UU.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class oU extends pU {
      constructor(UU, uU) {
        super(), this._baseTarget = UU, this._offset = uU
      }
      _start() {}
      _write(UU, uU) {
        this._baseTarget._write(UU, this._offset + uU), this._dispatchWrite(uU, uU + UU.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(UU) {
        super._setMonotonicity(UU), this._baseTarget._setMonotonicity(UU)
      }
    }
    class WU {
      constructor(UU, uU) {
        if (this.rootPath = UU, this.getTarget = uU, "string" !== typeof UU) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof uU) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43394: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    const tU = "Mediabunny v1.61.3"
  },
  43406: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU
    });
    var tU = FU(43354);
    class aU {
      constructor(UU, uU) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, UU._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = UU, UU._setMonotonicity(uU), UU._writerAcquired = !0
      }
      start() {
        (0, tU.P)(!this.started), this.target._start(), this.started = !0
      }
      write(UU) {
        (0, tU.P)(this.started && !this.finalized), this.maybeTrackWrites(UU), this.target._write(UU, this.pos), this.pos += UU.byteLength
      }
      seek(UU) {
        this.pos = UU
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, tU.P)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, tU.P)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(UU) {
        if (!this.trackedWrites) return;
        let uU = this.getPos();
        if (uU < this.trackedStart) {
          if (uU + UU.byteLength <= this.trackedStart) return;
          UU = UU.subarray(this.trackedStart - uU), uU = 0
        }
        const FU = uU + UU.byteLength - this.trackedStart;
        let tU = this.trackedWrites.byteLength;
        for (; tU < FU;) tU *= 2;
        if (tU !== this.trackedWrites.byteLength) {
          const UU = new Uint8Array(tU);
          UU.set(this.trackedWrites, 0), this.trackedWrites = UU
        }
        this.trackedWrites.set(UU, uU - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, uU + UU.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const UU = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, UU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);