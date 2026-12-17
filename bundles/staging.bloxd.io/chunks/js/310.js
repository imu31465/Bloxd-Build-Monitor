/*! For license information please see a7xjci.310.56891473.chunk.js.LICENSE.txt */
export const id = 310;
export const ids = [310];
export const modules = {
  42818: (UU, jU, eU) => {
    function nU() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function FU(UU) {
      return UU instanceof Uint8Array && (!nU() || !Buffer.isBuffer(UU))
    }

    function OU(UU) {
      return UU instanceof ArrayBuffer
    }

    function pU(UU) {
      return !!nU() && Buffer.isBuffer(UU)
    }
    var KU = eU(42823).b,
      TU = eU(42825).e,
      wU = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    jU.c = function(UU) {
      if (!FU(UU) && !OU(UU) && !pU(UU)) throw new TypeError(wU);
      var jU = !1,
        eU = !1;
      FU(UU) ? jU = !0 : OU(UU) && (eU = !0, UU = new Uint8Array(UU));
      var nU, KU, qU, uU = new TU(UU),
        AU = uU.maxCompressedLength();
      if (jU ? (nU = new Uint8Array(AU), qU = uU.compressToBuffer(nU)) : eU ? (nU = new ArrayBuffer(AU), KU = new Uint8Array(nU), qU = uU.compressToBuffer(KU)) : (nU = Buffer.alloc(AU), qU = uU.compressToBuffer(nU)), !nU.slice) {
        var lU = new Uint8Array(Array.prototype.slice.call(nU, 0, qU));
        if (jU) return lU;
        if (eU) return lU.buffer;
        throw new Error("Not implemented")
      }
      return nU.slice(0, qU)
    }
  },
  42825: (UU, jU) => {
    var eU = new Array(15);

    function nU(UU, jU) {
      return 506832829 * UU >>> jU
    }

    function FU(UU, jU) {
      return UU[jU] + (UU[jU + 1] << 8) + (UU[jU + 2] << 16) + (UU[jU + 3] << 24)
    }

    function OU(UU, jU, eU) {
      return UU[jU] === UU[eU] && UU[jU + 1] === UU[eU + 1] && UU[jU + 2] === UU[eU + 2] && UU[jU + 3] === UU[eU + 3]
    }

    function pU(UU, jU, eU, nU, FU) {
      return eU <= 60 ? (nU[FU] = eU - 1 << 2, FU += 1) : eU < 256 ? (nU[FU] = 240, nU[FU + 1] = eU - 1, FU += 2) : (nU[FU] = 244, nU[FU + 1] = eU - 1 & 255, nU[FU + 2] = eU - 1 >>> 8, FU += 3),
        function(UU, jU, eU, nU, FU) {
          var OU;
          for (OU = 0; OU < FU; OU++) eU[nU + OU] = UU[jU + OU]
        }(UU, jU, nU, FU, eU), FU + eU
    }

    function KU(UU, jU, eU, nU) {
      return nU < 12 && eU < 2048 ? (UU[jU] = 1 + (nU - 4 << 2) + (eU >>> 8 << 5), UU[jU + 1] = 255 & eU, jU + 2) : (UU[jU] = 2 + (nU - 1 << 2), UU[jU + 1] = 255 & eU, UU[jU + 2] = eU >>> 8, jU + 3)
    }

    function TU(UU, jU, eU, nU) {
      for (; nU >= 68;) jU = KU(UU, jU, eU, 64), nU -= 64;
      return nU > 64 && (jU = KU(UU, jU, eU, 60), nU -= 60), KU(UU, jU, eU, nU)
    }

    function wU(UU, jU, KU, wU, qU) {
      for (var uU = 1; 1 << uU <= KU && uU <= 14;) uU += 1;
      var AU = 32 - (uU -= 1);
      "undefined" === typeof eU[uU] && (eU[uU] = new Uint16Array(1 << uU));
      var lU, JU = eU[uU];
      for (lU = 0; lU < JU.length; lU++) JU[lU] = 0;
      var WU, aU, zU, fU, tU, HU, DU, RU, LU, SU, cU = jU + KU,
        NU = jU,
        XU = jU,
        oU = !0;
      if (KU >= 15)
        for (WU = cU - 15, zU = nU(FU(UU, jU += 1), AU); oU;) {
          HU = 32, fU = jU;
          do {
            if (aU = zU, DU = HU >>> 5, HU += 1, fU = (jU = fU) + DU, jU > WU) {
              oU = !1;
              break
            }
            zU = nU(FU(UU, fU), AU), tU = NU + JU[aU], JU[aU] = jU - NU
          } while (!OU(UU, jU, tU));
          if (!oU) break;
          qU = pU(UU, XU, jU - XU, wU, qU);
          do {
            for (RU = jU, LU = 4; jU + LU < cU && UU[jU + LU] === UU[tU + LU];) LU += 1;
            if (jU += LU, qU = TU(wU, qU, RU - tU, LU), XU = jU, jU >= WU) {
              oU = !1;
              break
            }
            JU[nU(FU(UU, jU - 1), AU)] = jU - 1 - NU, tU = NU + JU[SU = nU(FU(UU, jU), AU)], JU[SU] = jU - NU
          } while (OU(UU, jU, tU));
          if (!oU) break;
          zU = nU(FU(UU, jU += 1), AU)
        }
      return XU < cU && (qU = pU(UU, XU, cU - XU, wU, qU)), qU
    }

    function qU(UU) {
      this.array = UU
    }
    qU.prototype.maxCompressedLength = function() {
      var UU = this.array.length;
      return 32 + UU + Math.floor(UU / 6)
    }, qU.prototype.compressToBuffer = function(UU) {
      var jU, eU = this.array,
        nU = eU.length,
        FU = 0,
        OU = 0;
      for (OU = function(UU, jU, eU) {
          do {
            jU[eU] = 127 & UU, (UU >>>= 7) > 0 && (jU[eU] += 128), eU += 1
          } while (UU > 0);
          return eU
        }(nU, UU, OU); FU < nU;) OU = wU(eU, FU, jU = Math.min(nU - FU, 65536), UU, OU), FU += jU;
      return OU
    }, jU.e = qU
  },
  42823: (UU, jU) => {
    var eU = [0, 255, 65535, 16777215, 4294967295];

    function nU(UU, jU, eU, nU, FU) {
      var OU;
      for (OU = 0; OU < FU; OU++) eU[nU + OU] = UU[jU + OU]
    }

    function FU(UU, jU, eU, nU) {
      var FU;
      for (FU = 0; FU < nU; FU++) UU[jU + FU] = UU[jU - eU + FU]
    }

    function OU(UU) {
      this.array = UU, this.pos = 0
    }
    OU.prototype.readUncompressedLength = function() {
      for (var UU, jU, eU = 0, nU = 0; nU < 32 && this.pos < this.array.length;) {
        if (UU = this.array[this.pos], this.pos += 1, (jU = 127 & UU) << nU >>> nU !== jU) return -1;
        if (eU |= jU << nU, UU < 128) return eU;
        nU += 7
      }
      return -1
    }, OU.prototype.uncompressToBuffer = function(UU) {
      for (var jU, OU, pU, KU, TU = this.array, wU = TU.length, qU = this.pos, uU = 0; qU < TU.length;)
        if (jU = TU[qU], qU += 1, 0 === (3 & jU)) {
          if ((OU = 1 + (jU >>> 2)) > 60) {
            if (qU + 3 >= wU) return !1;
            pU = OU - 60, OU = 1 + ((OU = TU[qU] + (TU[qU + 1] << 8) + (TU[qU + 2] << 16) + (TU[qU + 3] << 24)) & eU[pU]), qU += pU
          }
          if (qU + OU > wU) return !1;
          nU(TU, qU, UU, uU, OU), qU += OU, uU += OU
        } else {
          switch (3 & jU) {
            case 1:
              OU = 4 + (jU >>> 2 & 7), KU = TU[qU] + (jU >>> 5 << 8), qU += 1;
              break;
            case 2:
              if (qU + 1 >= wU) return !1;
              OU = 1 + (jU >>> 2), KU = TU[qU] + (TU[qU + 1] << 8), qU += 2;
              break;
            case 3:
              if (qU + 3 >= wU) return !1;
              OU = 1 + (jU >>> 2), KU = TU[qU] + (TU[qU + 1] << 8) + (TU[qU + 2] << 16) + (TU[qU + 3] << 24), qU += 4
          }
          if (0 === KU || KU > uU) return !1;
          FU(UU, uU, KU, OU), uU += OU
        } return !0
    }, jU.b = OU
  },
  41584: UU => {
    UU.exports = function(UU, jU, eU, nU) {
      var FU = self || window;
      try {
        try {
          var OU;
          try {
            OU = new FU.Blob([UU])
          } catch (wU) {
            (OU = new(FU.BlobBuilder || FU.WebKitBlobBuilder || FU.MozBlobBuilder || FU.MSBlobBuilder)).append(UU), OU = OU.getBlob()
          }
          var pU = FU.URL || FU.webkitURL,
            KU = pU.createObjectURL(OU),
            TU = new FU[jU](KU, eU);
          return pU.revokeObjectURL(KU), TU
        } catch (wU) {
          return new FU[jU]("data:application/javascript,".concat(encodeURIComponent(UU)), eU)
        }
      } catch (wU) {
        if (!nU) throw Error("Inline worker is not supported");
        return new FU[jU](nU, eU)
      }
    }
  },
  42979: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU,
      g: () => FU,
      j: () => wU,
      l: () => lU,
      o: () => pU,
      s: () => JU
    });
    var nU = eU(42985);
    const FU = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      OU = [-1, 1, 2, 3, 4, 5, 6, 8],
      pU = UU => {
        if (!UU || UU.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const jU = new nU.d(UU),
          eU = KU(jU),
          {
            frequencyIndex: FU,
            sampleRate: pU
          } = TU(jU),
          wU = jU.readBits(4);
        let qU = null;
        wU >= 1 && wU <= 7 && (qU = OU[wU]);
        let uU = eU,
          AU = !1,
          lU = pU;
        if (5 === eU || 29 === eU) AU = 29 === eU, lU = TU(jU).sampleRate, uU = KU(jU), 22 === uU && jU.skipBits(4);
        else
          for (; jU.getBitsLeft() > 15;) {
            const UU = jU.pos;
            if (695 === jU.readBits(11)) {
              5 === KU(jU) && jU.readBits(1) && (lU = TU(jU).sampleRate, jU.getBitsLeft() > 11 && 1352 === jU.readBits(11) && (AU = !!jU.readBits(1)));
              break
            }
            jU.pos = UU + 1
          }
        return null !== qU && qU > 1 && (AU = !1), {
          objectType: eU,
          coreObjectType: uU,
          frequencyIndex: FU,
          channelConfiguration: wU,
          outputSampleRate: lU,
          outputNumberOfChannels: AU && 1 === qU ? 2 : qU
        }
      },
      KU = UU => {
        const jU = UU.readBits(5);
        return 31 === jU ? 32 + UU.readBits(6) : jU
      },
      TU = UU => {
        const jU = UU.readBits(4);
        return 15 === jU ? {
          frequencyIndex: jU,
          sampleRate: UU.readBits(24)
        } : {
          frequencyIndex: jU,
          sampleRate: jU < FU.length ? FU[jU] : null
        }
      },
      wU = UU => {
        const jU = 5 === UU.objectType || 29 === UU.objectType,
          eU = 29 === UU.objectType,
          FU = jU ? UU.outputSampleRate / 2 : UU.outputSampleRate,
          pU = eU ? 1 : UU.outputNumberOfChannels,
          KU = OU.indexOf(pU);
        if (-1 === KU) throw new TypeError(`Unsupported number of channels: ${UU.outputNumberOfChannels}`);
        let TU = 16;
        UU.objectType >= 32 && (TU += 6), 15 === AU(FU) && (TU += 24), jU && (TU += 9, 15 === AU(UU.outputSampleRate) && (TU += 24));
        const wU = Math.ceil(TU / 8),
          lU = new Uint8Array(wU),
          JU = new nU.d(lU);
        return qU(JU, UU.objectType), uU(JU, FU), JU.writeBits(4, KU), jU && (uU(JU, UU.outputSampleRate), qU(JU, 2)), JU.writeBits(3, 0), lU
      },
      qU = (UU, jU) => {
        jU < 32 ? UU.writeBits(5, jU) : (UU.writeBits(5, 31), UU.writeBits(6, jU - 32))
      },
      uU = (UU, jU) => {
        const eU = AU(jU);
        UU.writeBits(4, eU), 15 === eU && UU.writeBits(24, jU)
      },
      AU = UU => {
        const jU = FU.indexOf(UU);
        return -1 === jU ? 15 : jU
      },
      lU = UU => {
        const jU = new Uint8Array(7),
          eU = new nU.d(jU),
          {
            coreObjectType: FU,
            frequencyIndex: OU,
            channelConfiguration: pU
          } = UU,
          KU = FU - 1;
        return eU.writeBits(12, 4095), eU.writeBits(1, 0), eU.writeBits(2, 0), eU.writeBits(1, 1), eU.writeBits(2, KU), eU.writeBits(4, OU), eU.writeBits(1, 0), eU.writeBits(3, pU), eU.writeBits(1, 0), eU.writeBits(1, 0), eU.writeBits(1, 0), eU.writeBits(1, 0), eU.skipBits(13), eU.writeBits(11, 2047), eU.writeBits(2, 0), {
          header: jU,
          bitstream: eU
        }
      },
      JU = (UU, jU) => {
        UU.pos = 30, UU.writeBits(13, jU)
      }
  },
  42985: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU
    });
    class nU {
      constructor(UU) {
        this.bytes = UU, this.pos = 0
      }
      seekToByte(UU) {
        this.pos = 8 * UU
      }
      readBit() {
        const UU = Math.floor(this.pos / 8),
          jU = this.bytes[UU] ?? 0,
          eU = 7 - (7 & this.pos),
          nU = (jU & 1 << eU) >> eU;
        return this.pos++, nU
      }
      readBits(UU) {
        if (1 === UU) return this.readBit();
        let jU = 0;
        for (let eU = 0; eU < UU; eU++) jU <<= 1, jU |= this.readBit();
        return jU
      }
      writeBits(UU, jU) {
        const eU = this.pos + UU;
        for (let nU = this.pos; nU < eU; nU++) {
          const UU = Math.floor(nU / 8);
          let FU = this.bytes[UU];
          const OU = 7 - (7 & nU);
          FU &= ~(1 << OU), FU |= (jU & 1 << eU - nU - 1) >> eU - nU - 1 << OU, this.bytes[UU] = FU
        }
        this.pos = eU
      }
      copyBits(UU, jU) {
        let eU = 0;
        for (; eU < UU - 7; eU += 8) this.writeBits(8, jU.readBits(8));
        const nU = UU - eU;
        nU > 0 && this.writeBits(nU, jU.readBits(nU))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const UU = this.pos / 8,
          jU = this.bytes[UU] ?? 0;
        return this.pos += 8, jU
      }
      skipBits(UU) {
        this.pos += UU
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const UU = new nU(this.bytes);
        return UU.pos = this.pos, UU
      }
    }
  },
  42994: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => dU,
      g: () => TU,
      i: () => Uj,
      j: () => xU,
      n: () => wU,
      p: () => CU,
      s: () => Jj,
      v: () => zU,
      z: () => fU,
      C: () => vU,
      F: () => DU,
      J: () => hU,
      M: () => MU,
      Q: () => QU,
      N: () => tU,
      S: () => XU,
      T: () => JU,
      V: () => NU,
      Z: () => iU,
      $: () => AU,
      bb: () => lU,
      db: () => PU,
      fb: () => uj,
      jb: () => ej,
      lb: () => bU,
      nb: () => mU,
      ob: () => sU,
      sb: () => HU,
      ub: () => GU
    });
    var nU = eU(42987),
      FU = eU(42958),
      OU = eU(43003);
    const pU = [48e3, 44100, 32e3],
      KU = [24e3, 22050, 16e3];
    var TU, wU, qU = eU(42985),
      uU = eU(43008);
    ! function(UU) {
      UU[UU.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", UU[UU.SLICE_DPA = 2] = "SLICE_DPA", UU[UU.SLICE_DPB = 3] = "SLICE_DPB", UU[UU.SLICE_DPC = 4] = "SLICE_DPC", UU[UU.IDR = 5] = "IDR", UU[UU.SEI = 6] = "SEI", UU[UU.SPS = 7] = "SPS", UU[UU.PPS = 8] = "PPS", UU[UU.AUD = 9] = "AUD", UU[UU.SPS_EXT = 13] = "SPS_EXT"
    }(TU || (TU = {})),
    function(UU) {
      UU[UU.RASL_N = 8] = "RASL_N", UU[UU.RASL_R = 9] = "RASL_R", UU[UU.BLA_W_LP = 16] = "BLA_W_LP", UU[UU.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", UU[UU.VPS_NUT = 32] = "VPS_NUT", UU[UU.SPS_NUT = 33] = "SPS_NUT", UU[UU.PPS_NUT = 34] = "PPS_NUT", UU[UU.AUD_NUT = 35] = "AUD_NUT", UU[UU.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", UU[UU.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(wU || (wU = {}));
    const AU = function*(UU) {
        let jU = 0,
          eU = -1;
        for (; jU < UU.length - 2;) {
          const nU = UU.indexOf(0, jU);
          if (-1 === nU || nU >= UU.length - 2) break;
          jU = nU;
          let FU = 0;
          jU + 3 < UU.length && 0 === UU[jU + 1] && 0 === UU[jU + 2] && 1 === UU[jU + 3] ? FU = 4 : 0 === UU[jU + 1] && 1 === UU[jU + 2] && (FU = 3), 0 !== FU ? (-1 !== eU && jU > eU && (yield {
            offset: eU,
            length: jU - eU
          }), eU = jU + FU, jU = eU) : jU++
        } - 1 !== eU && eU < UU.length && (yield {
          offset: eU,
          length: UU.length - eU
        })
      },
      lU = function*(UU, jU) {
        let eU = 0;
        const nU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
        for (; eU + jU <= UU.length;) {
          let UU;
          1 === jU ? UU = nU.getUint8(eU) : 2 === jU ? UU = nU.getUint16(eU, !1) : 3 === jU ? UU = (0, FU.nb)(nU, eU, !1) : ((0, FU.L)(4 === jU), UU = nU.getUint32(eU, !1)), eU += jU, yield {
            offset: eU,
            length: UU
          }, eU += UU
        }
      },
      JU = UU => 31 & UU,
      WU = UU => {
        const jU = [],
          eU = UU.length;
        for (let nU = 0; nU < eU; nU++) nU + 2 < eU && 0 === UU[nU] && 0 === UU[nU + 1] && 3 === UU[nU + 2] ? (jU.push(0, 0), nU += 2) : jU.push(UU[nU]);
        return new Uint8Array(jU)
      },
      aU = new Uint8Array([0, 0, 0, 1]),
      zU = UU => {
        const jU = UU.reduce(((UU, jU) => UU + aU.byteLength + jU.byteLength), 0),
          eU = new Uint8Array(jU);
        let nU = 0;
        for (const FU of UU) eU.set(aU, nU), nU += aU.byteLength, eU.set(FU, nU), nU += FU.byteLength;
        return eU
      },
      fU = (UU, jU) => {
        const eU = UU.reduce(((UU, eU) => UU + jU + eU.byteLength), 0),
          nU = new Uint8Array(eU);
        let OU = 0;
        for (const pU of UU) {
          const UU = new DataView(nU.buffer, nU.byteOffset, nU.byteLength);
          switch (jU) {
            case 1:
              UU.setUint8(OU, pU.byteLength);
              break;
            case 2:
              UU.setUint16(OU, pU.byteLength, !1);
              break;
            case 3:
              (0, FU.Yc)(UU, OU, pU.byteLength, !1);
              break;
            case 4:
              UU.setUint32(OU, pU.byteLength, !1)
          }
          OU += jU, nU.set(pU, OU), OU += pU.byteLength
        }
        return nU
      },
      tU = UU => {
        try {
          const jU = [],
            eU = [],
            nU = [];
          for (const FU of AU(UU)) {
            const OU = UU.subarray(FU.offset, FU.offset + FU.length),
              pU = JU(OU[0]);
            pU === TU.SPS ? jU.push(OU) : pU === TU.PPS ? eU.push(OU) : pU === TU.SPS_EXT && nU.push(OU)
          }
          if (0 === jU.length) return null;
          if (0 === eU.length) return null;
          const OU = jU[0],
            pU = LU(OU);
          (0, FU.L)(null !== pU);
          const KU = 100 === pU.profileIdc || 110 === pU.profileIdc || 122 === pU.profileIdc || 144 === pU.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: pU.profileIdc,
            profileCompatibility: pU.constraintFlags,
            avcLevelIndication: pU.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: jU,
            pictureParameterSets: eU,
            chromaFormat: KU ? pU.chromaFormatIdc : null,
            bitDepthLumaMinus8: KU ? pU.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: KU ? pU.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: KU ? nU : null
          }
        } catch (jU) {
          return OU.b._error("Error building AVC Decoder Configuration Record:", jU), null
        }
      },
      HU = UU => {
        const jU = [];
        jU.push(UU.configurationVersion), jU.push(UU.avcProfileIndication), jU.push(UU.profileCompatibility), jU.push(UU.avcLevelIndication), jU.push(252 | 3 & UU.lengthSizeMinusOne), jU.push(224 | 31 & UU.sequenceParameterSets.length);
        for (const eU of UU.sequenceParameterSets) {
          const UU = eU.byteLength;
          jU.push(UU >> 8), jU.push(255 & UU);
          for (let nU = 0; nU < UU; nU++) jU.push(eU[nU])
        }
        jU.push(UU.pictureParameterSets.length);
        for (const eU of UU.pictureParameterSets) {
          const UU = eU.byteLength;
          jU.push(UU >> 8), jU.push(255 & UU);
          for (let nU = 0; nU < UU; nU++) jU.push(eU[nU])
        }
        if ((100 === UU.avcProfileIndication || 110 === UU.avcProfileIndication || 122 === UU.avcProfileIndication || 144 === UU.avcProfileIndication) && null !== UU.chromaFormat) {
          (0, FU.L)(null !== UU.bitDepthLumaMinus8), (0, FU.L)(null !== UU.bitDepthChromaMinus8), (0, FU.L)(null !== UU.sequenceParameterSetExt), jU.push(252 | 3 & UU.chromaFormat), jU.push(248 | 7 & UU.bitDepthLumaMinus8), jU.push(248 | 7 & UU.bitDepthChromaMinus8), jU.push(UU.sequenceParameterSetExt.length);
          for (const eU of UU.sequenceParameterSetExt) {
            const UU = eU.byteLength;
            jU.push(UU >> 8), jU.push(255 & UU);
            for (let nU = 0; nU < UU; nU++) jU.push(eU[nU])
          }
        }
        return new Uint8Array(jU)
      },
      DU = UU => {
        try {
          const jU = (0, FU.ld)(UU);
          let eU = 0;
          const nU = jU.getUint8(eU++),
            OU = jU.getUint8(eU++),
            pU = jU.getUint8(eU++),
            KU = jU.getUint8(eU++),
            TU = 3 & jU.getUint8(eU++),
            wU = 31 & jU.getUint8(eU++),
            qU = [];
          for (let FU = 0; FU < wU; FU++) {
            const nU = jU.getUint16(eU, !1);
            eU += 2, qU.push(UU.subarray(eU, eU + nU)), eU += nU
          }
          const uU = jU.getUint8(eU++),
            AU = [];
          for (let FU = 0; FU < uU; FU++) {
            const nU = jU.getUint16(eU, !1);
            eU += 2, AU.push(UU.subarray(eU, eU + nU)), eU += nU
          }
          const lU = {
            configurationVersion: nU,
            avcProfileIndication: OU,
            profileCompatibility: pU,
            avcLevelIndication: KU,
            lengthSizeMinusOne: TU,
            sequenceParameterSets: qU,
            pictureParameterSets: AU,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === OU || 110 === OU || 122 === OU || 144 === OU) && eU + 4 <= UU.length) {
            const nU = 3 & jU.getUint8(eU++),
              FU = 7 & jU.getUint8(eU++),
              OU = 7 & jU.getUint8(eU++),
              pU = jU.getUint8(eU++);
            lU.chromaFormat = nU, lU.bitDepthLumaMinus8 = FU, lU.bitDepthChromaMinus8 = OU;
            const KU = [];
            for (let TU = 0; TU < pU; TU++) {
              const nU = jU.getUint16(eU, !1);
              eU += 2, KU.push(UU.subarray(eU, eU + nU)), eU += nU
            }
            lU.sequenceParameterSetExt = KU
          }
          return lU
        } catch (jU) {
          return OU.b._error("Error deserializing AVC Decoder Configuration Record:", jU), null
        }
      },
      RU = {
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
      LU = UU => {
        try {
          const jU = WU(UU),
            eU = new qU.d(jU);
          eU.skipBits(1), eU.skipBits(2);
          if (7 !== eU.readBits(5)) return null;
          const OU = eU.readAlignedByte(),
            pU = eU.readAlignedByte(),
            KU = eU.readAlignedByte();
          (0, FU.zc)(eU);
          let TU = 1,
            wU = 0,
            uU = 0,
            AU = 0;
          if (100 === OU || 110 === OU || 122 === OU || 244 === OU || 44 === OU || 83 === OU || 86 === OU || 118 === OU || 128 === OU) {
            TU = (0, FU.zc)(eU), 3 === TU && (AU = eU.readBits(1)), wU = (0, FU.zc)(eU), uU = (0, FU.zc)(eU), eU.skipBits(1);
            if (eU.readBits(1))
              for (let UU = 0; UU < (3 !== TU ? 8 : 12); UU++) {
                if (eU.readBits(1)) {
                  const jU = UU < 6 ? 16 : 64;
                  let nU = 8,
                    OU = 8;
                  for (let UU = 0; UU < jU; UU++) {
                    if (0 !== OU) {
                      OU = (nU + (0, FU.Bc)(eU) + 256) % 256
                    }
                    nU = 0 === OU ? nU : OU
                  }
                }
              }
          }(0, FU.zc)(eU);
          const lU = (0, FU.zc)(eU);
          if (0 === lU)(0, FU.zc)(eU);
          else if (1 === lU) {
            eU.skipBits(1), (0, FU.Bc)(eU), (0, FU.Bc)(eU);
            const UU = (0, FU.zc)(eU);
            for (let jU = 0; jU < UU; jU++)(0, FU.Bc)(eU)
          }(0, FU.zc)(eU), eU.skipBits(1);
          const JU = (0, FU.zc)(eU),
            aU = (0, FU.zc)(eU),
            zU = 16 * (JU + 1),
            fU = 16 * (aU + 1);
          let tU = zU,
            HU = fU;
          const DU = eU.readBits(1);
          DU || eU.skipBits(1), eU.skipBits(1);
          if (eU.readBits(1)) {
            const UU = (0, FU.zc)(eU),
              jU = (0, FU.zc)(eU),
              nU = (0, FU.zc)(eU),
              OU = (0, FU.zc)(eU);
            let pU, KU;
            if (0 === (0 === AU ? TU : 0)) pU = 1, KU = 2 - DU;
            else {
              pU = 3 === TU ? 1 : 2, KU = (1 === TU ? 2 : 1) * (2 - DU)
            }
            tU -= pU * (UU + jU), HU -= KU * (nU + OU)
          }
          let LU = 2,
            cU = 2,
            NU = 2,
            XU = 0,
            oU = {
              num: 1,
              den: 1
            },
            EU = null,
            BU = null,
            ZU = null,
            rU = null;
          const YU = eU.pos;
          if (eU.readBits(1)) {
            if (eU.readBits(1)) {
              const UU = eU.readBits(8);
              if (255 === UU) oU = {
                num: eU.readBits(16),
                den: eU.readBits(16)
              };
              else {
                const jU = RU[UU];
                jU && (oU = jU)
              }
            }
            eU.readBits(1) && eU.skipBits(1);
            if (eU.readBits(1)) {
              eU.skipBits(3), XU = eU.readBits(1);
              eU.readBits(1) && (LU = eU.readBits(8), cU = eU.readBits(8), NU = eU.readBits(8))
            }
            eU.readBits(1) && ((0, FU.zc)(eU), (0, FU.zc)(eU));
            eU.readBits(1) && (eU.skipBits(32), eU.skipBits(32), eU.skipBits(1));
            const UU = eU.readBits(1);
            UU && SU(eU);
            const jU = eU.readBits(1);
            jU && SU(eU), (UU || jU) && eU.skipBits(1), eU.skipBits(1), ZU = eU.pos, rU = eU.readBits(1), rU && (eU.skipBits(1), (0, FU.zc)(eU), (0, FU.zc)(eU), (0, FU.zc)(eU), (0, FU.zc)(eU), EU = (0, FU.zc)(eU), BU = (0, FU.zc)(eU))
          }
          if (null === EU) {
            (0, FU.L)(null === BU);
            if (44 !== OU && 86 !== OU && 100 !== OU && 110 !== OU && 122 !== OU && 244 !== OU || !(16 & pU)) {
              const UU = JU + 1,
                jU = (2 - DU) * (aU + 1),
                eU = nU.h.find((UU => UU.level >= KU)) ?? (0, FU.cc)(nU.h),
                OU = Math.min(Math.floor(eU.maxDpbMbs / (UU * jU)), 16);
              EU = OU, BU = OU
            } else EU = 0, BU = 0
          }
          return (0, FU.L)(null !== BU), {
            emulationUnpreventedBytes: jU,
            profileIdc: OU,
            constraintFlags: pU,
            levelIdc: KU,
            frameMbsOnlyFlag: DU,
            chromaFormatIdc: TU,
            bitDepthLumaMinus8: wU,
            bitDepthChromaMinus8: uU,
            codedWidth: zU,
            codedHeight: fU,
            displayWidth: tU,
            displayHeight: HU,
            pixelAspectRatio: oU,
            colourPrimaries: LU,
            matrixCoefficients: NU,
            transferCharacteristics: cU,
            fullRangeFlag: XU,
            numReorderFrames: EU,
            maxDecFrameBuffering: BU,
            vuiParametersFlagBitOffset: YU,
            bitstreamRestrictionFlagBitOffset: ZU,
            bitstreamRestrictionFlag: rU
          }
        } catch (jU) {
          return OU.b._error("Error parsing AVC SPS:", jU), null
        }
      },
      SU = UU => {
        const jU = (0, FU.zc)(UU);
        UU.skipBits(4), UU.skipBits(4);
        for (let eU = 0; eU <= jU; eU++)(0, FU.zc)(UU), (0, FU.zc)(UU), UU.skipBits(1);
        UU.skipBits(5), UU.skipBits(5), UU.skipBits(5), UU.skipBits(5)
      },
      cU = (UU, jU) => {
        if (jU.description) {
          const eU = 3 & (0, FU.nd)(jU.description)[21];
          return lU(UU, eU + 1)
        }
        return AU(UU)
      },
      NU = UU => UU >> 1 & 63,
      XU = UU => {
        try {
          const jU = [],
            eU = [],
            nU = [],
            pU = [];
          for (const FU of AU(UU)) {
            const OU = UU.subarray(FU.offset, FU.offset + FU.length),
              KU = NU(OU[0]);
            KU === wU.VPS_NUT ? jU.push(OU) : KU === wU.SPS_NUT ? eU.push(OU) : KU === wU.PPS_NUT ? nU.push(OU) : KU !== wU.PREFIX_SEI_NUT && KU !== wU.SUFFIX_SEI_NUT || pU.push(OU)
          }
          if (0 === eU.length || 0 === nU.length) return null;
          const KU = (UU => {
            try {
              const jU = new qU.d(WU(UU));
              jU.skipBits(16), jU.readBits(4);
              const eU = jU.readBits(3),
                nU = jU.readBits(1),
                {
                  general_profile_space: OU,
                  general_tier_flag: pU,
                  general_profile_idc: KU,
                  general_profile_compatibility_flags: TU,
                  general_constraint_indicator_flags: wU,
                  general_level_idc: uU
                } = oU(jU, eU);
              (0, FU.zc)(jU);
              const AU = (0, FU.zc)(jU);
              let lU = 0;
              3 === AU && (lU = jU.readBits(1));
              const JU = (0, FU.zc)(jU),
                aU = (0, FU.zc)(jU);
              let zU = JU,
                fU = aU;
              if (jU.readBits(1)) {
                const UU = (0, FU.zc)(jU),
                  eU = (0, FU.zc)(jU),
                  nU = (0, FU.zc)(jU),
                  OU = (0, FU.zc)(jU);
                let pU = 1,
                  KU = 1;
                const TU = 0 === lU ? AU : 0;
                1 === TU ? (pU = 2, KU = 2) : 2 === TU && (pU = 2, KU = 1), zU -= (UU + eU) * pU, fU -= (nU + OU) * KU
              }
              const tU = (0, FU.zc)(jU),
                HU = (0, FU.zc)(jU);
              (0, FU.zc)(jU);
              const DU = jU.readBits(1);
              let RU = 0;
              for (let UU = DU ? 0 : eU; UU <= eU; UU++)(0, FU.zc)(jU), RU = (0, FU.zc)(jU), (0, FU.zc)(jU);
              (0, FU.zc)(jU), (0, FU.zc)(jU), (0, FU.zc)(jU), (0, FU.zc)(jU), (0, FU.zc)(jU), (0, FU.zc)(jU), jU.readBits(1) && jU.readBits(1) && EU(jU), jU.skipBits(1), jU.skipBits(1), jU.readBits(1) && (jU.skipBits(4), jU.skipBits(4), (0, FU.zc)(jU), (0, FU.zc)(jU), jU.skipBits(1));
              const LU = (0, FU.zc)(jU);
              if (BU(jU, LU), jU.readBits(1)) {
                const UU = (0, FU.zc)(jU);
                for (let eU = 0; eU < UU; eU++)(0, FU.zc)(jU), jU.skipBits(1)
              }
              jU.skipBits(1), jU.skipBits(1);
              let SU = 2,
                cU = 2,
                NU = 2,
                XU = 0,
                ZU = 0,
                YU = {
                  num: 1,
                  den: 1
                };
              if (jU.readBits(1)) {
                const UU = rU(jU, eU);
                YU = UU.pixelAspectRatio, SU = UU.colourPrimaries, cU = UU.transferCharacteristics, NU = UU.matrixCoefficients, XU = UU.fullRangeFlag, ZU = UU.minSpatialSegmentationIdc
              }
              return {
                displayWidth: zU,
                displayHeight: fU,
                pixelAspectRatio: YU,
                colourPrimaries: SU,
                transferCharacteristics: cU,
                matrixCoefficients: NU,
                fullRangeFlag: XU,
                maxDecFrameBuffering: RU + 1,
                spsMaxSubLayersMinus1: eU,
                spsTemporalIdNestingFlag: nU,
                generalProfileSpace: OU,
                generalTierFlag: pU,
                generalProfileIdc: KU,
                generalProfileCompatibilityFlags: TU,
                generalConstraintIndicatorFlags: wU,
                generalLevelIdc: uU,
                chromaFormatIdc: AU,
                bitDepthLumaMinus8: tU,
                bitDepthChromaMinus8: HU,
                minSpatialSegmentationIdc: ZU
              }
            } catch (jU) {
              return OU.b._error("Error parsing HEVC SPS:", jU), null
            }
          })(eU[0]);
          if (!KU) return null;
          let TU = 0;
          if (nU.length > 0) {
            const UU = nU[0],
              jU = new qU.d(WU(UU));
            jU.skipBits(16), (0, FU.zc)(jU), (0, FU.zc)(jU), jU.skipBits(1), jU.skipBits(1), jU.skipBits(3), jU.skipBits(1), jU.skipBits(1), (0, FU.zc)(jU), (0, FU.zc)(jU), (0, FU.Bc)(jU), jU.skipBits(1), jU.skipBits(1), jU.readBits(1) && (0, FU.zc)(jU), (0, FU.Bc)(jU), (0, FU.Bc)(jU), jU.skipBits(1), jU.skipBits(1), jU.skipBits(1), jU.skipBits(1);
            const eU = jU.readBits(1),
              OU = jU.readBits(1);
            TU = eU || OU ? eU && !OU ? 2 : !eU && OU ? 3 : 0 : 0
          }
          const uU = [...jU.length ? [{
            arrayCompleteness: 1,
            nalUnitType: wU.VPS_NUT,
            nalUnits: jU
          }] : [], ...eU.length ? [{
            arrayCompleteness: 1,
            nalUnitType: wU.SPS_NUT,
            nalUnits: eU
          }] : [], ...nU.length ? [{
            arrayCompleteness: 1,
            nalUnitType: wU.PPS_NUT,
            nalUnits: nU
          }] : [], ...pU.length ? [{
            arrayCompleteness: 1,
            nalUnitType: NU(pU[0][0]),
            nalUnits: pU
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: KU.generalProfileSpace,
            generalTierFlag: KU.generalTierFlag,
            generalProfileIdc: KU.generalProfileIdc,
            generalProfileCompatibilityFlags: KU.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: KU.generalConstraintIndicatorFlags,
            generalLevelIdc: KU.generalLevelIdc,
            minSpatialSegmentationIdc: KU.minSpatialSegmentationIdc,
            parallelismType: TU,
            chromaFormatIdc: KU.chromaFormatIdc,
            bitDepthLumaMinus8: KU.bitDepthLumaMinus8,
            bitDepthChromaMinus8: KU.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: KU.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: KU.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: uU
          }
        } catch (jU) {
          return OU.b._error("Error building HEVC Decoder Configuration Record:", jU), null
        }
      },
      oU = (UU, jU) => {
        const eU = UU.readBits(2),
          nU = UU.readBits(1),
          FU = UU.readBits(5);
        let OU = 0;
        for (let qU = 0; qU < 32; qU++) OU = OU << 1 | UU.readBits(1);
        const pU = new Uint8Array(6);
        for (let qU = 0; qU < 6; qU++) pU[qU] = UU.readBits(8);
        const KU = UU.readBits(8),
          TU = [],
          wU = [];
        for (let qU = 0; qU < jU; qU++) TU.push(UU.readBits(1)), wU.push(UU.readBits(1));
        if (jU > 0)
          for (let qU = jU; qU < 8; qU++) UU.skipBits(2);
        for (let qU = 0; qU < jU; qU++) TU[qU] && UU.skipBits(88), wU[qU] && UU.skipBits(8);
        return {
          general_profile_space: eU,
          general_tier_flag: nU,
          general_profile_idc: FU,
          general_profile_compatibility_flags: OU,
          general_constraint_indicator_flags: pU,
          general_level_idc: KU
        }
      },
      EU = UU => {
        for (let jU = 0; jU < 4; jU++)
          for (let eU = 0; eU < (3 === jU ? 2 : 6); eU++) {
            if (UU.readBits(1)) {
              const eU = Math.min(64, 1 << 4 + (jU << 1));
              jU > 1 && (0, FU.Bc)(UU);
              for (let jU = 0; jU < eU; jU++)(0, FU.Bc)(UU)
            } else(0, FU.zc)(UU)
          }
      },
      BU = (UU, jU) => {
        const eU = [];
        for (let nU = 0; nU < jU; nU++) eU[nU] = ZU(UU, nU, jU, eU)
      },
      ZU = (UU, jU, eU, nU) => {
        let OU = 0,
          pU = 0,
          KU = 0;
        if (0 !== jU && (pU = UU.readBits(1)), pU) {
          if (jU === eU) {
            KU = jU - ((0, FU.zc)(UU) + 1)
          } else KU = jU - 1;
          UU.readBits(1), (0, FU.zc)(UU);
          const pU = nU[KU] ?? 0;
          for (let jU = 0; jU <= pU; jU++) {
            UU.readBits(1) || UU.readBits(1)
          }
          OU = nU[KU]
        } else {
          const jU = (0, FU.zc)(UU),
            eU = (0, FU.zc)(UU);
          for (let nU = 0; nU < jU; nU++)(0, FU.zc)(UU), UU.readBits(1);
          for (let nU = 0; nU < eU; nU++)(0, FU.zc)(UU), UU.readBits(1);
          OU = jU + eU
        }
        return OU
      },
      rU = (UU, jU) => {
        let eU = 2,
          nU = 2,
          OU = 2,
          pU = 0,
          KU = 0,
          TU = {
            num: 1,
            den: 1
          };
        if (UU.readBits(1)) {
          const jU = UU.readBits(8);
          if (255 === jU) TU = {
            num: UU.readBits(16),
            den: UU.readBits(16)
          };
          else {
            const UU = RU[jU];
            UU && (TU = UU)
          }
        }
        return UU.readBits(1) && UU.readBits(1), UU.readBits(1) && (UU.readBits(3), pU = UU.readBits(1), UU.readBits(1) && (eU = UU.readBits(8), nU = UU.readBits(8), OU = UU.readBits(8))), UU.readBits(1) && ((0, FU.zc)(UU), (0, FU.zc)(UU)), UU.readBits(1), UU.readBits(1), UU.readBits(1), UU.readBits(1) && ((0, FU.zc)(UU), (0, FU.zc)(UU), (0, FU.zc)(UU), (0, FU.zc)(UU)), UU.readBits(1) && (UU.readBits(32), UU.readBits(32), UU.readBits(1) && (0, FU.zc)(UU), UU.readBits(1) && YU(UU, !0, jU)), UU.readBits(1) && (UU.readBits(1), UU.readBits(1), UU.readBits(1), KU = (0, FU.zc)(UU), (0, FU.zc)(UU), (0, FU.zc)(UU), (0, FU.zc)(UU), (0, FU.zc)(UU)), {
          pixelAspectRatio: TU,
          colourPrimaries: eU,
          transferCharacteristics: nU,
          matrixCoefficients: OU,
          fullRangeFlag: pU,
          minSpatialSegmentationIdc: KU
        }
      },
      YU = (UU, jU, eU) => {
        let nU = !1,
          OU = !1,
          pU = !1;
        jU && (nU = 1 === UU.readBits(1), OU = 1 === UU.readBits(1), (nU || OU) && (pU = 1 === UU.readBits(1), pU && (UU.readBits(8), UU.readBits(5), UU.readBits(1), UU.readBits(5)), UU.readBits(4), UU.readBits(4), pU && UU.readBits(4), UU.readBits(5), UU.readBits(5), UU.readBits(5)));
        for (let KU = 0; KU <= eU; KU++) {
          let jU = !0;
          1 === UU.readBits(1) || (jU = 1 === UU.readBits(1));
          let eU = !1;
          jU ? (0, FU.zc)(UU) : eU = 1 === UU.readBits(1);
          let KU = 1;
          if (!eU) {
            KU = (0, FU.zc)(UU) + 1
          }
          nU && IU(UU, KU, pU), OU && IU(UU, KU, pU)
        }
      },
      IU = (UU, jU, eU) => {
        for (let nU = 0; nU < jU; nU++)(0, FU.zc)(UU), (0, FU.zc)(UU), eU && ((0, FU.zc)(UU), (0, FU.zc)(UU)), UU.readBits(1)
      },
      GU = UU => {
        const jU = [];
        jU.push(UU.configurationVersion), jU.push((3 & UU.generalProfileSpace) << 6 | (1 & UU.generalTierFlag) << 5 | 31 & UU.generalProfileIdc), jU.push(UU.generalProfileCompatibilityFlags >>> 24 & 255), jU.push(UU.generalProfileCompatibilityFlags >>> 16 & 255), jU.push(UU.generalProfileCompatibilityFlags >>> 8 & 255), jU.push(255 & UU.generalProfileCompatibilityFlags), jU.push(...UU.generalConstraintIndicatorFlags), jU.push(255 & UU.generalLevelIdc), jU.push(240 | UU.minSpatialSegmentationIdc >> 8 & 15), jU.push(255 & UU.minSpatialSegmentationIdc), jU.push(252 | 3 & UU.parallelismType), jU.push(252 | 3 & UU.chromaFormatIdc), jU.push(248 | 7 & UU.bitDepthLumaMinus8), jU.push(248 | 7 & UU.bitDepthChromaMinus8), jU.push(UU.avgFrameRate >> 8 & 255), jU.push(255 & UU.avgFrameRate), jU.push((3 & UU.constantFrameRate) << 6 | (7 & UU.numTemporalLayers) << 3 | (1 & UU.temporalIdNested) << 2 | 3 & UU.lengthSizeMinusOne), jU.push(255 & UU.arrays.length);
        for (const eU of UU.arrays) {
          jU.push((1 & eU.arrayCompleteness) << 7 | 63 & eU.nalUnitType), jU.push(eU.nalUnits.length >> 8 & 255), jU.push(255 & eU.nalUnits.length);
          for (const UU of eU.nalUnits) {
            jU.push(UU.length >> 8 & 255), jU.push(255 & UU.length);
            for (let eU = 0; eU < UU.length; eU++) jU.push(UU[eU])
          }
        }
        return new Uint8Array(jU)
      },
      hU = UU => {
        try {
          const jU = (0, FU.ld)(UU);
          let eU = 0;
          const nU = jU.getUint8(eU++),
            OU = jU.getUint8(eU++),
            pU = OU >> 6 & 3,
            KU = OU >> 5 & 1,
            TU = 31 & OU,
            wU = jU.getUint32(eU, !1);
          eU += 4;
          const qU = UU.subarray(eU, eU + 6);
          eU += 6;
          const uU = jU.getUint8(eU++),
            AU = (15 & jU.getUint8(eU++)) << 8 | jU.getUint8(eU++),
            lU = 3 & jU.getUint8(eU++),
            JU = 3 & jU.getUint8(eU++),
            WU = 7 & jU.getUint8(eU++),
            aU = 7 & jU.getUint8(eU++),
            zU = jU.getUint16(eU, !1);
          eU += 2;
          const fU = jU.getUint8(eU++),
            tU = fU >> 6 & 3,
            HU = fU >> 3 & 7,
            DU = fU >> 2 & 1,
            RU = 3 & fU,
            LU = jU.getUint8(eU++),
            SU = [];
          for (let FU = 0; FU < LU; FU++) {
            const nU = jU.getUint8(eU++),
              FU = nU >> 7 & 1,
              OU = 63 & nU,
              pU = jU.getUint16(eU, !1);
            eU += 2;
            const KU = [];
            for (let TU = 0; TU < pU; TU++) {
              const nU = jU.getUint16(eU, !1);
              eU += 2, KU.push(UU.subarray(eU, eU + nU)), eU += nU
            }
            SU.push({
              arrayCompleteness: FU,
              nalUnitType: OU,
              nalUnits: KU
            })
          }
          return {
            configurationVersion: nU,
            generalProfileSpace: pU,
            generalTierFlag: KU,
            generalProfileIdc: TU,
            generalProfileCompatibilityFlags: wU,
            generalConstraintIndicatorFlags: qU,
            generalLevelIdc: uU,
            minSpatialSegmentationIdc: AU,
            parallelismType: lU,
            chromaFormatIdc: JU,
            bitDepthLumaMinus8: WU,
            bitDepthChromaMinus8: aU,
            avgFrameRate: zU,
            constantFrameRate: tU,
            numTemporalLayers: HU,
            temporalIdNested: DU,
            lengthSizeMinusOne: RU,
            arrays: SU
          }
        } catch (jU) {
          return OU.b._error("Error deserializing HEVC Decoder Configuration Record:", jU), null
        }
      };
    var VU;
    ! function(UU) {
      UU[UU.audAllowed = 0] = "audAllowed", UU[UU.beforeFirstVcl = 1] = "beforeFirstVcl", UU[UU.afterFirstVcl = 2] = "afterFirstVcl", UU[UU.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", UU[UU.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(VU || (VU = {}));
    const yU = {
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
      iU = UU => {
        const jU = new qU.d(UU);
        if (2 !== jU.readBits(2)) return null;
        const eU = jU.readBits(1),
          OU = (jU.readBits(1) << 1) + eU;
        3 === OU && jU.skipBits(1);
        if (1 === jU.readBits(1)) return null;
        if (0 !== jU.readBits(1)) return null;
        jU.skipBits(2);
        if (4817730 !== jU.readBits(24)) return null;
        let pU = 8;
        if (OU >= 2) {
          pU = jU.readBits(1) ? 12 : 10
        }
        const KU = jU.readBits(3);
        let TU = 0,
          wU = 0;
        if (7 !== KU) {
          if (wU = jU.readBits(1), 1 === OU || 3 === OU) {
            const UU = jU.readBits(1),
              eU = jU.readBits(1);
            TU = UU || eU ? UU && !eU ? 2 : 1 : 3, jU.skipBits(1)
          } else TU = 1
        } else TU = 3, wU = 1;
        const uU = (jU.readBits(16) + 1) * (jU.readBits(16) + 1);
        let AU = (0, FU.cc)(nU.w).level;
        for (const FU of nU.w)
          if (uU <= FU.maxPictureSize) {
            AU = FU.level;
            break
          } const lU = yU[KU];
        return {
          profile: OU,
          level: AU,
          bitDepth: pU,
          chromaSubsampling: TU,
          videoFullRangeFlag: wU,
          colourPrimaries: lU?.colourPrimaries ?? 2,
          transferCharacteristics: lU?.transferCharacteristics ?? 2,
          matrixCoefficients: lU?.matrixCoefficients ?? 2
        }
      },
      gU = function*(UU) {
        const jU = new qU.d(UU),
          eU = () => {
            let UU = 0;
            for (let eU = 0; eU < 8; eU++) {
              const nU = jU.readAlignedByte();
              if (UU += (127 & nU) * 2 ** (7 * eU), !(128 & nU)) break;
              if (7 === eU && 128 & nU) return null
            }
            return UU > 2 ** 32 - 1 ? null : UU
          };
        for (; jU.getBitsLeft() >= 8;) {
          jU.skipBits(1);
          const nU = jU.readBits(4),
            OU = jU.readBits(1),
            pU = jU.readBits(1);
          let KU;
          if (jU.skipBits(1), OU && jU.skipBits(8), pU) {
            const UU = eU();
            if (null === UU) return;
            KU = UU
          } else KU = Math.floor(jU.getBitsLeft() / 8);
          (0, FU.L)(jU.pos % 8 === 0), yield {
            type: nU,
            data: UU.subarray(jU.pos / 8, jU.pos / 8 + KU)
          }, jU.skipBits(8 * KU)
        }
      },
      QU = UU => {
        for (const {
            type: jU,
            data: eU
          }
          of gU(UU)) {
          if (1 !== jU) continue;
          const UU = new qU.d(eU),
            nU = UU.readBits(3),
            FU = (UU.readBits(1), UU.readBits(1));
          let OU = 0,
            pU = 0,
            KU = 0;
          if (FU) OU = UU.readBits(5);
          else {
            let jU = 0;
            if (UU.readBits(1)) {
              UU.skipBits(32), UU.skipBits(32);
              if (UU.readBits(1)) {
                let jU = 0;
                for (; jU < 32 && !UU.readBits(1);) jU++;
                jU < 32 && UU.skipBits(jU)
              }
              jU = UU.readBits(1), jU && (KU = UU.readBits(5), UU.skipBits(32), UU.skipBits(5), UU.skipBits(5))
            }
            const eU = UU.readBits(1),
              nU = UU.readBits(5);
            for (let FU = 0; FU <= nU; FU++) {
              UU.skipBits(12);
              const nU = UU.readBits(5);
              if (0 === FU && (OU = nU), nU > 7) {
                const jU = UU.readBits(1);
                0 === FU && (pU = jU)
              }
              if (jU) {
                if (UU.readBits(1)) {
                  const jU = KU + 1;
                  UU.skipBits(jU), UU.skipBits(jU), UU.skipBits(1)
                }
              }
              if (eU) {
                UU.readBits(1) && UU.skipBits(4)
              }
            }
          }
          const TU = UU.readBits(4),
            wU = UU.readBits(4),
            uU = TU + 1;
          UU.skipBits(uU);
          const AU = wU + 1;
          UU.skipBits(AU);
          let lU = 0;
          if (lU = FU ? 0 : UU.readBits(1), lU && (UU.skipBits(4), UU.skipBits(3)), UU.skipBits(1), UU.skipBits(1), UU.skipBits(1), !FU) {
            UU.skipBits(1), UU.skipBits(1), UU.skipBits(1), UU.skipBits(1);
            const jU = UU.readBits(1);
            jU && (UU.skipBits(1), UU.skipBits(1));
            let eU = 0;
            if (eU = UU.readBits(1) ? 2 : UU.readBits(1), eU > 0) {
              UU.readBits(1) || UU.skipBits(1)
            }
            jU && UU.skipBits(3)
          }
          UU.skipBits(1), UU.skipBits(1), UU.skipBits(1);
          const JU = UU.readBits(1);
          let WU = 8;
          if (2 === nU && JU) {
            WU = UU.readBits(1) ? 12 : 10
          } else nU <= 2 && (WU = JU ? 10 : 8);
          let aU = 0;
          1 !== nU && (aU = UU.readBits(1));
          let zU = 2,
            fU = 2,
            tU = 2;
          UU.readBits(1) && (zU = UU.readBits(8), fU = UU.readBits(8), tU = UU.readBits(8));
          let HU = 0,
            DU = 1,
            RU = 1,
            LU = 0;
          return aU ? HU = UU.readBits(1) : 1 === zU && 13 === fU && 0 === tU ? (HU = 1, DU = 0, RU = 0) : (HU = UU.readBits(1), 0 === nU ? (DU = 1, RU = 1) : 1 === nU ? (DU = 0, RU = 0) : 12 === WU ? (DU = UU.readBits(1), RU = DU ? UU.readBits(1) : 0) : (DU = 1, RU = 0), DU && RU && (LU = UU.readBits(2))), {
            profile: nU,
            level: OU,
            tier: pU,
            bitDepth: WU,
            monochrome: aU,
            chromaSubsamplingX: DU,
            chromaSubsamplingY: RU,
            chromaSamplePosition: LU,
            videoFullRangeFlag: HU,
            colourPrimaries: zU,
            transferCharacteristics: fU,
            matrixCoefficients: tU
          }
        }
        return null
      },
      CU = UU => 2 !== UU.colourPrimaries || 2 !== UU.transferCharacteristics || 2 !== UU.matrixCoefficients,
      mU = UU => {
        const jU = (0, FU.ld)(UU),
          eU = jU.getUint8(9),
          nU = jU.getUint16(10, !0),
          OU = jU.getUint32(12, !0),
          pU = jU.getInt16(16, !0),
          KU = jU.getUint8(18);
        let TU = null;
        return KU && (TU = UU.subarray(19, 21 + eU)), {
          outputChannelCount: eU,
          preSkip: nU,
          inputSampleRate: OU,
          outputGain: pU,
          channelMappingFamily: KU,
          channelMappingTable: TU
        }
      },
      kU = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      sU = UU => {
        const jU = UU[0] >> 3,
          eU = 3 & UU[0];
        let nU;
        return nU = 0 === eU ? 1 : 1 === eU || 2 === eU ? 2 : 63 & UU[1], {
          durationInSamples: kU[jU] * nU
        }
      },
      bU = UU => {
        if (UU.length < 7) throw new Error("Setup header is too short.");
        if (5 !== UU[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...UU.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const jU = UU.length,
          eU = new Uint8Array(jU);
        for (let qU = 0; qU < jU; qU++) eU[qU] = UU[jU - 1 - qU];
        const nU = new qU.d(eU);
        let FU = 0;
        for (; nU.getBitsLeft() > 97;)
          if (1 === nU.readBits(1)) {
            FU = nU.pos;
            break
          } if (0 === FU) throw new Error("Invalid Setup header: framing bit not found.");
        let OU = 0,
          pU = !1,
          KU = 0;
        for (; nU.getBitsLeft() >= 97;) {
          const UU = nU.pos,
            jU = nU.readBits(8),
            eU = nU.readBits(16),
            FU = nU.readBits(16);
          if (jU > 63 || 0 !== eU || 0 !== FU) {
            nU.pos = UU;
            break
          }
          if (nU.skipBits(1), OU++, OU > 64) break;
          nU.clone().readBits(6) + 1 === OU && (pU = !0, KU = OU)
        }
        if (!pU) throw new Error("Invalid Setup header: mode header not found.");
        if (KU > 63) throw new Error(`Unsupported mode count: ${KU}.`);
        const TU = KU;
        nU.pos = 0, nU.skipBits(FU);
        const wU = Array(TU).fill(0);
        for (let qU = TU - 1; qU >= 0; qU--) nU.skipBits(40), wU[qU] = nU.readBits(1);
        return {
          modeBlockflags: wU
        }
      },
      MU = (UU, jU, eU) => {
        switch (UU) {
          case "avc":
            for (const UU of ((UU, jU) => {
                if (jU.description) {
                  const eU = 3 & (0, FU.nd)(jU.description)[4];
                  return lU(UU, eU + 1)
                }
                return AU(UU)
              })(eU, jU)) {
              const jU = eU[UU.offset],
                nU = JU(jU);
              if (nU >= TU.NON_IDR_SLICE && nU <= TU.SLICE_DPC) return "delta";
              if (nU === TU.IDR) return "key";
              if (nU === TU.SEI && !(0, FU.yb)()) {
                const jU = eU.subarray(UU.offset, UU.offset + UU.length),
                  nU = WU(jU);
                let OU = 1;
                do {
                  let UU = 0;
                  for (;;) {
                    const jU = nU[OU++];
                    if (void 0 === jU) break;
                    if (UU += jU, jU < 255) break
                  }
                  let jU = 0;
                  for (;;) {
                    const UU = nU[OU++];
                    if (void 0 === UU) break;
                    if (jU += UU, UU < 255) break
                  }
                  if (UU === 6) {
                    const UU = new qU.d(nU);
                    UU.pos = 8 * OU;
                    const jU = (0, FU.zc)(UU),
                      eU = UU.readBits(1);
                    if (0 === jU && 1 === eU) return "key"
                  }
                  OU += jU
                } while (OU < nU.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const UU of cU(eU, jU)) {
              const jU = NU(eU[UU.offset]);
              if (jU < wU.BLA_W_LP) return "delta";
              if (jU <= wU.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & eU[0]) ? "key" : "delta";
          case "vp9": {
            const UU = new qU.d(eU);
            if (2 !== UU.readBits(2)) return null;
            const jU = UU.readBits(1);
            3 === (UU.readBits(1) << 1) + jU && UU.skipBits(1);
            if (UU.readBits(1)) return null;
            return 0 === UU.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let UU = !1;
            for (const {
                type: jU,
                data: nU
              }
              of gU(eU))
              if (1 === jU) {
                const jU = new qU.d(nU);
                jU.skipBits(4), UU = !!jU.readBits(1)
              } else if (3 === jU || 6 === jU || 7 === jU) {
              if (UU) return "key";
              const jU = new qU.d(nU);
              if (jU.readBits(1)) return null;
              return 0 === jU.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, FU.J)(UU), (0, FU.L)(!1)
        }
      };
    var xU;
    ! function(UU) {
      UU[UU.STREAMINFO = 0] = "STREAMINFO", UU[UU.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", UU[UU.PICTURE = 6] = "PICTURE"
    }(xU || (xU = {}));
    const vU = (UU, jU, eU) => {
        const nU = [UU],
          OU = FU.dd.encode(uU.b);
        let pU = new Uint8Array(4 + OU.length),
          KU = new DataView(pU.buffer);
        KU.setUint32(0, OU.length, !0), pU.set(OU, 4), nU.push(pU);
        const TU = [],
          wU = (UU, jU) => {
            const eU = `${UU}=${jU}`,
              OU = FU.dd.encode(eU);
            pU = new Uint8Array(4 + OU.length), KU = new DataView(pU.buffer), KU.setUint32(0, OU.length, !0), pU.set(OU, 4), nU.push(pU), TU.push(UU)
          };
        for (const {
            key: uU,
            value: WU
          }
          of(0, FU.ac)(jU)) switch (uU) {
          case "title":
            wU("TITLE", WU);
            break;
          case "description":
            wU("DESCRIPTION", WU);
            break;
          case "artist":
            wU("ARTIST", WU);
            break;
          case "album":
            wU("ALBUM", WU);
            break;
          case "albumArtist":
            wU("ALBUMARTIST", WU);
            break;
          case "genre":
            wU("GENRE", WU);
            break;
          case "date":
            wU("DATE", WU.toISOString().slice(0, 10));
            break;
          case "comment":
            wU("COMMENT", WU);
            break;
          case "lyrics":
            wU("LYRICS", WU);
            break;
          case "trackNumber":
            wU("TRACKNUMBER", WU.toString());
            break;
          case "tracksTotal":
            wU("TRACKTOTAL", WU.toString());
            break;
          case "discNumber":
            wU("DISCNUMBER", WU.toString());
            break;
          case "discsTotal":
            wU("DISCTOTAL", WU.toString());
            break;
          case "beatsPerMinute":
            wU("BPM", WU.toString());
            break;
          case "images":
            if (!eU) break;
            for (const UU of WU) {
              const jU = "coverFront" === UU.kind ? 3 : "coverBack" === UU.kind ? 4 : 0,
                eU = new Uint8Array(UU.mimeType.length);
              for (let FU = 0; FU < UU.mimeType.length; FU++) eU[FU] = UU.mimeType.charCodeAt(FU);
              const nU = FU.dd.encode(UU.description ?? ""),
                OU = new Uint8Array(8 + eU.length + 4 + nU.length + 16 + 4 + UU.data.length),
                pU = (0, FU.ld)(OU);
              pU.setUint32(0, jU, !1), pU.setUint32(4, eU.length, !1), OU.set(eU, 8), pU.setUint32(8 + eU.length, nU.length, !1), OU.set(nU, 12 + eU.length), pU.setUint32(28 + eU.length + nU.length, UU.data.length, !1), OU.set(UU.data, 32 + eU.length + nU.length);
              wU("METADATA_BLOCK_PICTURE", (0, FU.Q)(OU))
            }
            break;
          case "raw":
            break;
          default:
            (0, FU.J)(uU)
        }
        if (jU.raw)
          for (const FU in jU.raw) {
            const UU = jU.raw[FU] ?? jU.raw[FU.toLowerCase()];
            if ("vendor" !== FU && null != UU && !TU.includes(FU))
              if ("string" === typeof UU) wU(FU, UU);
              else if (Array.isArray(UU)) {
              if (UU.every((UU => "string" === typeof UU)))
                for (const jU of UU) wU(FU, jU)
            }
          }
        const qU = new Uint8Array(4);
        (0, FU.ld)(qU).setUint32(0, TU.length, !0), nU.splice(2, 0, qU);
        const AU = nU.reduce(((UU, jU) => UU + jU.length), 0),
          lU = new Uint8Array(AU);
        let JU = 0;
        for (const FU of nU) lU.set(FU, JU), JU += FU.length;
        return lU
      },
      PU = UU => {
        if (UU.length < 7) return null;
        if (11 !== UU[0] || 119 !== UU[1]) return null;
        const jU = new qU.d(UU);
        jU.skipBits(16), jU.skipBits(16);
        const eU = jU.readBits(2);
        if (3 === eU) return null;
        const nU = jU.readBits(6),
          FU = jU.readBits(5);
        if (FU > 8) return null;
        const OU = jU.readBits(3),
          pU = jU.readBits(3);
        0 !== (1 & pU) && 1 !== pU && jU.skipBits(2), 0 !== (4 & pU) && jU.skipBits(2), 2 === pU && jU.skipBits(2);
        return {
          fscod: eU,
          bsid: FU,
          bsmod: OU,
          acmod: pU,
          lfeon: jU.readBits(1),
          bitRateCode: Math.floor(nU / 2)
        }
      },
      dU = new Uint8Array([5, 4, 65, 67, 45, 51]),
      Uj = new Uint8Array([5, 4, 69, 65, 67, 51]),
      jj = [1, 2, 3, 6],
      ej = UU => {
        if (UU.length < 6) return null;
        if (11 !== UU[0] || 119 !== UU[1]) return null;
        const jU = new qU.d(UU);
        jU.skipBits(16);
        const eU = jU.readBits(2);
        if (jU.skipBits(3), 0 !== eU && 2 !== eU) return null;
        const nU = jU.readBits(11),
          FU = jU.readBits(2);
        let OU, TU = 0;
        3 === FU ? (TU = jU.readBits(2), OU = 3) : OU = jU.readBits(2);
        const wU = jU.readBits(3),
          uU = jU.readBits(1),
          AU = jU.readBits(5);
        if (AU < 11 || AU > 16) return null;
        const lU = jj[OU];
        let JU;
        JU = FU < 3 ? pU[FU] / 1e3 : KU[TU] / 1e3;
        return {
          dataRate: Math.round((nU + 1) * JU / (16 * lU)),
          substreams: [{
            fscod: FU,
            fscod2: TU,
            bsid: AU,
            bsmod: 0,
            acmod: wU,
            lfeon: uU,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      nj = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      Fj = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      Oj = [16, 16, 20, 20, 0, 24, 24, 0],
      pj = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      Kj = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      Tj = [32e3, 44100, 48e3, 0],
      wj = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      qj = [512, 1024, 2048, 4096],
      uj = UU => {
        const jU = Aj(UU),
          eU = (0, FU.ld)(UU);
        let nU = jU ? 4 * Math.ceil(jU.frameSize / 4) : 0,
          OU = null;
        for (; nU + 4 <= UU.length && 1683496997 === eU.getUint32(nU);) {
          const jU = lj(UU.subarray(nU));
          if (!jU) break;
          OU ??= jU, nU += jU.frameSize
        }
        if (jU) return {
          frameSize: OU ? nU : jU.frameSize,
          sampleRate: jU.sampleRate,
          numberOfChannels: jU.numberOfChannels,
          sampleCount: jU.sampleCount,
          channelLayout: jU.channelLayout,
          pcmResolution: jU.pcmResolution,
          bitRate: jU.bitRate,
          core: jU,
          hasExtensions: null !== OU
        };
        if (!OU?.asset) return null;
        const {
          asset: pU
        } = OU;
        return {
          frameSize: nU,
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
      Aj = UU => {
        if (UU.length < 18) return null;
        if (127 !== UU[0] || 254 !== UU[1] || 128 !== UU[2] || 1 !== UU[3]) return null;
        const jU = new qU.d(UU);
        if (jU.skipBits(32), jU.skipBits(1), 31 !== jU.readBits(5)) return null;
        const eU = jU.readBits(1),
          nU = jU.readBits(7) + 1;
        if (nU % 8 !== 0) return null;
        const FU = jU.readBits(14) + 1;
        if (FU < 96) return null;
        const OU = jU.readBits(6);
        if (OU >= pj.length) return null;
        const pU = nj[jU.readBits(4)];
        if (0 === pU) return null;
        const KU = Fj[jU.readBits(5)];
        if (0 !== jU.readBits(1)) return null;
        jU.skipBits(4), jU.skipBits(5);
        const TU = jU.readBits(2);
        if (3 === TU) return null;
        jU.skipBits(1), eU && jU.skipBits(16), jU.skipBits(7);
        const wU = Oj[jU.readBits(3)];
        if (0 === wU) return null;
        const uU = 0 !== TU;
        return {
          frameSize: FU,
          sampleRate: pU,
          numberOfChannels: pj[OU] + (uU ? 1 : 0),
          sampleCount: 32 * nU,
          channelLayout: Kj[OU] | (uU ? 8 : 0),
          amode: OU,
          lfePresent: uU,
          bitRate: KU,
          pcmResolution: wU
        }
      },
      lj = UU => {
        if (UU.length < 10) return null;
        if (100 !== UU[0] || 88 !== UU[1] || 32 !== UU[2] || 37 !== UU[3]) return null;
        const jU = new qU.d(UU);
        jU.skipBits(32), jU.skipBits(8);
        const eU = jU.readBits(2),
          nU = jU.readBits(1),
          OU = 8 + 4 * nU,
          pU = 16 + 4 * nU;
        jU.skipBits(OU);
        const KU = jU.readBits(pU) + 1,
          TU = {
            frameSize: KU,
            asset: null
          };
        if (!jU.readBits(1)) return TU;
        const wU = Tj[jU.readBits(2)],
          uU = 512 * (jU.readBits(3) + 1);
        jU.readBits(1) && jU.skipBits(36);
        const AU = jU.readBits(3) + 1,
          lU = jU.readBits(3) + 1,
          JU = [];
        for (let FU = 0; FU < AU; FU++) JU.push(jU.readBits(eU + 1));
        for (const qU of JU) jU.skipBits(8 * (0, FU.uc)(qU));
        if (jU.readBits(1)) {
          jU.skipBits(2);
          const UU = jU.readBits(2) + 1 << 2,
            eU = jU.readBits(2) + 1;
          jU.skipBits(eU * UU)
        }
        for (let FU = 0; FU < lU; FU++) jU.skipBits(pU);
        jU.skipBits(9), jU.skipBits(3), jU.readBits(1) && jU.skipBits(4), jU.readBits(1) && jU.skipBits(24), jU.readBits(1) && jU.skipBits(8 * (jU.readBits(10) + 1));
        const WU = jU.readBits(5) + 1,
          aU = wj[jU.readBits(4)],
          zU = jU.readBits(8) + 1;
        let fU = 0;
        if (jU.readBits(1) && (zU > 2 && jU.skipBits(1), zU > 6 && jU.skipBits(1), jU.readBits(1))) {
          const UU = jU.readBits(2) + 1 << 2;
          fU = jU.readBits(UU)
        }
        return 0 === wU || jU.getBitsLeft() < 0 ? TU : {
          frameSize: KU,
          asset: {
            sampleRate: aU,
            numberOfChannels: zU,
            sampleCount: Math.round(uU * aU / wU),
            channelLayout: fU,
            pcmResolution: WU
          }
        }
      },
      Jj = UU => {
        const jU = new Uint8Array(20),
          eU = (0, FU.ld)(jU);
        eU.setUint32(0, UU.sampleRate), eU.setUint32(4, UU.bitRate), eU.setUint32(8, UU.bitRate), jU[12] = UU.pcmResolution;
        const nU = UU.core && !UU.hasExtensions ? 1 : 0,
          OU = new qU.d(jU);
        return OU.seekToByte(13), OU.writeBits(2, Math.max(qj.indexOf(UU.sampleCount), 0)), OU.writeBits(5, nU), OU.writeBits(1, UU.core?.lfePresent ? 1 : 0), OU.writeBits(6, UU.core?.amode ?? 0), OU.writeBits(14, UU.core ? UU.core.frameSize - 1 : 0), OU.writeBits(1, 0), OU.writeBits(3, 0), OU.writeBits(16, UU.channelLayout), OU.writeBits(1, 0), OU.writeBits(1, 0), OU.writeBits(1, 0), OU.writeBits(5, 0), jU
      }
  },
  42987: (UU, jU, eU) => {
    eU.d(jU, {
      A: () => tU,
      B: () => RU,
      D: () => DU,
      F: () => HU,
      J: () => EU,
      M: () => oU,
      N: () => XU,
      O: () => NU,
      S: () => VU,
      U: () => yU,
      Y: () => GU,
      e: () => TU,
      h: () => qU,
      i: () => KU,
      l: () => SU,
      o: () => pU,
      s: () => wU,
      v: () => OU,
      w: () => AU,
      x: () => LU
    });
    var nU = eU(42994),
      FU = eU(42958);
    const OU = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      pU = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      KU = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      TU = [...KU, ...pU],
      wU = ["webvtt"],
      qU = [{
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
      uU = [{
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
      AU = [{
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
      lU = [{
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
      JU = ".01.01.01.01.00",
      WU = ".0.110.01.01.01.0",
      aU = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      zU = ["dtsc", "dtsh", "dtsl", "dtse"],
      fU = [{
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
      tU = (UU, jU, eU, nU, OU) => {
        if ("avc" === UU) {
          const UU = 100,
            OU = Math.ceil(jU / 16) * Math.ceil(eU / 16),
            pU = qU.find((UU => OU <= UU.maxMacroblocks && nU <= UU.maxBitrate)) ?? (0, FU.cc)(qU),
            KU = pU ? pU.level : 0;
          return `avc1.${UU.toString(16).padStart(2,"0")}${"00"}${KU.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === UU) {
          const UU = "",
            OU = 1,
            pU = "6",
            KU = jU * eU,
            TU = uU.find((UU => KU <= UU.maxPictureSize && nU <= UU.maxBitrate)) ?? (0, FU.cc)(uU),
            wU = "B0";
          return `hev1.${UU}${OU}.${pU}.${TU.tier}${TU.level}.${wU}`
        }
        if ("vp8" === UU) return "vp8";
        if ("vp9" === UU) {
          const UU = jU * eU,
            OU = "08";
          return `vp09.${"00"}.${(AU.find((jU=>UU<=jU.maxPictureSize&&nU<=jU.maxBitrate))??(0,FU.cc)(AU)).level.toString().padStart(2,"0")}.${OU}`
        }
        if ("av1" === UU) {
          const UU = 0,
            OU = jU * eU,
            pU = lU.find((UU => OU <= UU.maxPictureSize && nU <= UU.maxBitrate)) ?? (0, FU.cc)(lU),
            KU = "08";
          return `av01.${UU}.${pU.level.toString().padStart(2,"0")}${pU.tier}.${KU}`
        }
        if ("prores" === UU) {
          const UU = 2073600,
            FU = Math.pow(jU * eU / UU, .95),
            pU = fU.filter((UU => UU.alpha === OU));
          let KU = pU[0].fourCc,
            TU = 1 / 0;
          for (const {
              fourCc: jU,
              bitrate: eU
            }
            of pU) {
            const UU = Math.abs(eU * FU - nU);
            UU < TU && (TU = UU, KU = jU)
          }
          return KU
        }
        throw (0, FU.J)(UU), new TypeError(`Unhandled codec '${String(UU)}'.`)
      },
      HU = UU => {
        const jU = UU.split(".");
        return [1, 1, Number(jU[1]), 2, 1, Number(jU[2]), 3, 1, Number(jU[3]), 4, 1, jU[4] ? Number(jU[4]) : 1]
      },
      DU = UU => {
        const jU = UU.split("."),
          eU = Number(jU[1]),
          nU = jU[2],
          FU = (eU << 5) + Number(nU.slice(0, -1)),
          OU = "H" === nU.slice(-1) ? 1 : 0,
          pU = Number(jU[3]);
        return [129, FU, (OU << 7) + ((8 === pU ? 0 : 1) << 6) + ((12 === pU ? 1 : 0) << 5) + ((jU[4] ? Number(jU[4]) : 0) << 4) + ((jU[5] ? Number(jU[5][0]) : 1) << 3) + ((jU[5] ? Number(jU[5][1]) : 1) << 2) + (jU[5] ? Number(jU[5][2]) : 0), 0]
      },
      RU = UU => {
        const {
          codec: jU,
          codecDescription: eU,
          colorSpace: OU,
          avcCodecInfo: pU,
          hevcCodecInfo: KU,
          vp9CodecInfo: TU,
          av1CodecInfo: wU,
          proresFormat: qU
        } = UU;
        if ("avc" === jU) {
          if ((0, FU.L)(null !== UU.avcType), pU) {
            const jU = new Uint8Array([pU.avcProfileIndication, pU.profileCompatibility, pU.avcLevelIndication]);
            return `avc${UU.avcType}.${(0,FU.S)(jU)}`
          }
          if (!eU || eU.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${UU.avcType}.${(0,FU.S)(eU.subarray(1,4))}`
        }
        if ("hevc" === jU) {
          let UU, jU, nU, OU, pU, TU;
          if (KU) UU = KU.generalProfileSpace, jU = KU.generalProfileIdc, nU = (0, FU.Fc)(KU.generalProfileCompatibilityFlags), OU = KU.generalTierFlag, pU = KU.generalLevelIdc, TU = [...KU.generalConstraintIndicatorFlags];
          else {
            if (!eU || eU.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const KU = (0, FU.ld)(eU),
              wU = KU.getUint8(1);
            UU = wU >> 6 & 3, jU = 31 & wU, nU = (0, FU.Fc)(KU.getUint32(2)), OU = wU >> 5 & 1, pU = KU.getUint8(12), TU = [];
            for (let UU = 0; UU < 6; UU++) TU.push(KU.getUint8(6 + UU))
          }
          let wU = "hev1.";
          for (wU += ["", "A", "B", "C"][UU] + jU, wU += ".", wU += nU.toString(16).toUpperCase(), wU += ".", wU += 0 === OU ? "L" : "H", wU += pU; TU.length > 0 && 0 === TU[TU.length - 1];) TU.pop();
          return TU.length > 0 && (wU += ".", wU += TU.map((UU => UU.toString(16).toUpperCase())).join(".")), wU
        }
        if ("vp8" === jU) return "vp8";
        if ("vp9" === jU) {
          if (!TU) {
            const jU = UU.width * UU.height;
            let eU = (0, FU.cc)(AU).level;
            for (const UU of AU)
              if (jU <= UU.maxPictureSize) {
                eU = UU.level;
                break
              } return `vp09.00.${eU.toString().padStart(2,"0")}.08`
          }
          let jU = `vp09.${TU.profile.toString().padStart(2,"0")}.${TU.level.toString().padStart(2,"0")}.${TU.bitDepth.toString().padStart(2,"0")}.${TU.chromaSubsampling.toString().padStart(2,"0")}`;
          return jU += `.${TU.colourPrimaries.toString().padStart(2,"0")}.${TU.transferCharacteristics.toString().padStart(2,"0")}.${TU.matrixCoefficients.toString().padStart(2,"0")}.${TU.videoFullRangeFlag.toString().padStart(2,"0")}`, jU.endsWith(JU) && (jU = jU.slice(0, -15)), jU
        }
        if ("av1" === jU) {
          if (!wU) {
            const jU = UU.width * UU.height;
            let eU = (0, FU.cc)(AU).level;
            for (const UU of AU)
              if (jU <= UU.maxPictureSize) {
                eU = UU.level;
                break
              } return `av01.0.${eU.toString().padStart(2,"0")}M.08`
          }
          const jU = wU.profile,
            eU = wU.level.toString().padStart(2, "0"),
            pU = wU.tier ? "H" : "M",
            KU = wU.bitDepth.toString().padStart(2, "0"),
            TU = wU.monochrome ? "1" : "0",
            qU = 100 * wU.chromaSubsamplingX + 10 * wU.chromaSubsamplingY + 1 * (wU.chromaSubsamplingX && wU.chromaSubsamplingY ? wU.chromaSamplePosition : 0);
          let uU, lU, JU, aU;
          (0, nU.p)(wU) ? (uU = wU.colourPrimaries, lU = wU.transferCharacteristics, JU = wU.matrixCoefficients, aU = wU.videoFullRangeFlag) : (uU = OU?.primaries ? FU.e[OU.primaries] : 1, lU = OU?.transfer ? FU.w[OU.transfer] : 1, JU = OU?.matrix ? FU.p[OU.matrix] : 1, aU = OU?.fullRange ? 1 : 0);
          let zU = `av01.${jU}.${eU}${pU}.${KU}`;
          return zU += `.${TU}.${qU.toString().padStart(3,"0")}`, zU += `.${uU.toString().padStart(2,"0")}`, zU += `.${lU.toString().padStart(2,"0")}`, zU += `.${JU.toString().padStart(2,"0")}`, zU += `.${aU}`, zU.endsWith(WU) && (zU = zU.slice(0, -17)), zU
        }
        if ("prores" === jU) return qU ?? "apch";
        throw null !== jU && (0, FU.J)(jU), new TypeError(`Unhandled codec '${jU}'.`)
      },
      LU = (UU, jU, eU) => {
        if ("aac" === UU) return jU >= 2 && eU <= 24e3 ? "mp4a.40.29" : eU <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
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
      SU = 48e3,
      cU = /^pcm-([usf])(\d+)(be)?$/,
      NU = UU => {
        if ((0, FU.L)(pU.includes(UU)), "ulaw" === UU) return {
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
        const jU = cU.exec(UU);
        let eU;
        (0, FU.L)(jU), eU = "u" === jU[1] ? "unsigned" : "s" === jU[1] ? "signed" : "float";
        return {
          dataType: eU,
          sampleSize: Number(jU[2]) / 8,
          littleEndian: "be" !== jU[3],
          silentValue: "pcm-u8" === UU ? 128 : 0
        }
      },
      XU = UU => UU.startsWith("avc1") || UU.startsWith("avc3") ? "avc" : UU.startsWith("hev1") || UU.startsWith("hvc1") ? "hevc" : "vp8" === UU ? "vp8" : UU.startsWith("vp09") ? "vp9" : UU.startsWith("av01") ? "av1" : aU.includes(UU) ? "prores" : "mp3" === UU || "mp4a.69" === UU || "mp4a.6B" === UU || "mp4a.6b" === UU || "mp4a.40.34" === UU ? "mp3" : UU.startsWith("mp4a.40.") || "mp4a.67" === UU ? "aac" : "opus" === UU || "Opus" === UU ? "opus" : "vorbis" === UU ? "vorbis" : "flac" === UU ? "flac" : "ac-3" === UU || "ac3" === UU ? "ac3" : "ec-3" === UU || "eac3" === UU ? "eac3" : zU.includes(UU) ? "dts" : "ulaw" === UU ? "ulaw" : "alaw" === UU ? "alaw" : cU.test(UU) ? UU : "webvtt" === UU ? "webvtt" : null,
      oU = UU => "avc" === UU ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === UU ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      EU = UU => "aac" === UU ? {
        aac: {
          format: "aac"
        }
      } : "opus" === UU ? {
        opus: {
          format: "opus"
        }
      } : {},
      BU = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...aU],
      ZU = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      rU = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      YU = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      IU = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      GU = (UU, jU) => {
        if (!UU) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof UU) throw new TypeError("Video chunk metadata must be an object.");
        if (!UU.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof UU.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof UU.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!BU.some((jU => UU.decoderConfig.codec.startsWith(jU)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(UU.decoderConfig.codedWidth) || UU.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(UU.decoderConfig.codedHeight) || UU.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== UU.decoderConfig.displayAspectWidth && (!Number.isInteger(UU.decoderConfig.displayAspectWidth) || UU.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== UU.decoderConfig.displayAspectHeight && (!Number.isInteger(UU.decoderConfig.displayAspectHeight) || UU.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== UU.decoderConfig.displayAspectWidth !== (void 0 !== UU.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== UU.decoderConfig.description && !(0, FU.xb)(UU.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== UU.decoderConfig.colorSpace) {
          const {
            colorSpace: jU
          } = UU.decoderConfig;
          if ("object" !== typeof jU) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const eU = Object.keys(FU.e);
          if (null != jU.primaries && !eU.includes(jU.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${eU.join(", ")}.`);
          const nU = Object.keys(FU.w);
          if (null != jU.transfer && !nU.includes(jU.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${nU.join(", ")}.`);
          const OU = Object.keys(FU.p);
          if (null != jU.matrix && !OU.includes(jU.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${OU.join(", ")}.`);
          if (null != jU.fullRange && "boolean" !== typeof jU.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (UU.decoderConfig.codec.startsWith("avc1") || UU.decoderConfig.codec.startsWith("avc3")) {
          if (!ZU.test(UU.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (UU.decoderConfig.codec.startsWith("hev1") || UU.decoderConfig.codec.startsWith("hvc1")) {
          if (!rU.test(UU.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (UU.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== UU.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (UU.decoderConfig.codec.startsWith("vp09")) {
          if (!YU.test(UU.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (UU.decoderConfig.codec.startsWith("av01")) {
          if (!IU.test(UU.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (aU.some((jU => UU.decoderConfig.codec.startsWith(jU))) && !aU.some((jU => UU.decoderConfig.codec === jU))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${aU.join(", ")}.`);
        if (null !== jU && XU(UU.decoderConfig.codec) !== jU) throw new TypeError(`Video chunk metadata decoder configuration codec string '${UU.decoderConfig.codec}' does not fit to the track codec '${jU}'.`)
      },
      hU = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      VU = (UU, jU) => {
        if (!UU) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof UU) throw new TypeError("Audio chunk metadata must be an object.");
        if (!UU.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof UU.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof UU.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!hU.some((jU => UU.decoderConfig.codec.startsWith(jU)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(UU.decoderConfig.sampleRate) || UU.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(UU.decoderConfig.numberOfChannels) || UU.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== UU.decoderConfig.description && !(0, FU.xb)(UU.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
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
          const jU = 42;
          if (!UU.decoderConfig.description || UU.decoderConfig.description.byteLength < jU) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (UU.decoderConfig.codec.startsWith("ac-3") || UU.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== UU.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (UU.decoderConfig.codec.startsWith("ec-3") || UU.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== UU.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (UU.decoderConfig.codec.startsWith("dts")) {
          if (!zU.includes(UU.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${zU.join(", ")}.`)
        } else if ((UU.decoderConfig.codec.startsWith("pcm") || UU.decoderConfig.codec.startsWith("ulaw") || UU.decoderConfig.codec.startsWith("alaw")) && !pU.includes(UU.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${pU.join(", ")}).`);
        if (null !== jU && XU(UU.decoderConfig.codec) !== jU) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${UU.decoderConfig.codec}' does not fit to the track codec '${jU}'.`)
      },
      yU = UU => {
        if (!UU) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof UU) throw new TypeError("Subtitle metadata must be an object.");
        if (!UU.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof UU.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof UU.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43049: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => AU,
      h: () => uU,
      j: () => zU,
      k: () => TU,
      n: () => fU,
      q: () => wU,
      u: () => pU
    });
    var nU = eU(42987),
      FU = eU(42958),
      OU = eU(43054);
    new Map, new Map;
    const pU = UU => {
        if (!UU || "object" !== typeof UU) throw new TypeError("Encoding config must be an object.");
        if (!nU.v.includes(UU.codec)) throw new TypeError(`Invalid video codec '${UU.codec}'. Must be one of: ${nU.v.join(", ")}.`);
        const jU = UU.bitrate;
        if (void 0 === UU.quality && void 0 === jU) throw new TypeError("config.quality must be provided.");
        if (void 0 !== UU.quality && void 0 !== jU) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== UU.quality && !(UU.quality instanceof AU)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== jU && !(jU instanceof AU) && (!Number.isInteger(jU) || jU <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
          if (void 0 !== UU.transform.crop && (0, OU.n)(UU.transform.crop, "config.transform."), void 0 !== UU.transform.process && "function" !== typeof UU.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== UU.transform.frameRate && (!Number.isFinite(UU.transform.frameRate) || UU.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== UU.transform.force && "boolean" !== typeof UU.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== UU.onEncodedPacket && "function" !== typeof UU.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== UU.onEncoderConfig && "function" !== typeof UU.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== UU.onEncodedSample && "function" !== typeof UU.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        KU(UU.codec, UU)
      },
      KU = (UU, jU) => {
        if (!jU || "object" !== typeof jU) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== jU.alpha && !["discard", "keep"].includes(jU.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const eU = jU.bitrateMode;
        if (void 0 !== eU && !["constant", "variable"].includes(eU)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== jU.latencyMode && !["quality", "realtime"].includes(jU.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== jU.fullCodecString && "string" !== typeof jU.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== jU.fullCodecString && (0, nU.N)(jU.fullCodecString) !== UU) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${UU}).`);
        if (void 0 !== jU.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(jU.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== jU.scalabilityMode && "string" !== typeof jU.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== jU.contentHint && "string" !== typeof jU.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      TU = UU => {
        const jU = UU.bitrateMode,
          eU = UU.quality._toVideoRateControl(UU.codec, UU.width, UU.height, jU),
          OU = (jU, eU, FU) => ({
            codec: UU.fullCodecString ?? (0, nU.A)(UU.codec, UU.width, UU.height, FU, "keep" === UU.alpha),
            width: UU.width,
            height: UU.height,
            displayWidth: UU.squarePixelWidth,
            displayHeight: UU.squarePixelHeight,
            bitrate: jU,
            bitrateMode: eU,
            alpha: UU.alpha ?? "discard",
            framerate: UU.framerate,
            latencyMode: UU.latencyMode,
            hardwareAcceleration: UU.hardwareAcceleration,
            scalabilityMode: UU.scalabilityMode,
            contentHint: UU.contentHint,
            ...(0, nU.M)(UU.codec)
          }),
          pU = [];
        return null !== eU.quantizer && pU.push({
          config: OU(void 0, "quantizer", eU.bitrate),
          quantizer: eU.quantizer
        }), "quantizer" !== eU.bitrateMode && pU.push({
          config: OU(eU.bitrate, eU.bitrateMode, eU.bitrate),
          quantizer: null
        }), (0, FU.L)(pU.length > 0), pU
      },
      wU = UU => {
        if (!UU || "object" !== typeof UU) throw new TypeError("Encoding config must be an object.");
        if (!nU.e.includes(UU.codec)) throw new TypeError(`Invalid audio codec '${UU.codec}'. Must be one of: ${nU.e.join(", ")}.`);
        const jU = UU.bitrate;
        if (void 0 === UU.quality && void 0 === jU && !nU.o.includes(UU.codec) && "flac" !== UU.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== UU.quality && void 0 !== jU) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== UU.quality && !(UU.quality instanceof AU)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== jU && !(jU instanceof AU) && (!Number.isInteger(jU) || jU <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
        qU(UU.codec, UU)
      },
      qU = (UU, jU) => {
        if (!jU || "object" !== typeof jU) throw new TypeError("Encoding options must be an object.");
        const eU = jU.bitrateMode;
        if (void 0 !== eU && !["constant", "variable"].includes(eU)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== jU.fullCodecString && "string" !== typeof jU.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== jU.fullCodecString && (0, nU.N)(jU.fullCodecString) !== UU) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${UU}).`)
      },
      uU = UU => {
        const jU = UU.bitrateMode;
        return {
          codec: UU.fullCodecString ?? (0, nU.x)(UU.codec, UU.numberOfChannels, UU.sampleRate),
          numberOfChannels: UU.numberOfChannels,
          sampleRate: UU.sampleRate,
          bitrate: UU.quality?._toAudioBitrate(UU.codec),
          bitrateMode: UU.quality?._bitrateMode ?? jU,
          ...(0, nU.J)(UU.codec)
        }
      };
    class AU {
      constructor(UU) {
        if ("number" !== typeof UU && "string" !== typeof UU || (UU = {
            quality: UU
          }), !UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (void 0 !== UU.bitrateMode && !["constant", "variable"].includes(UU.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in UU) {
          if ("string" === typeof UU.quality ? !(UU.quality in lU) : "number" !== typeof UU.quality || Number.isNaN(UU.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== UU.preferBitrate && "boolean" !== typeof UU.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in UU || "quantizer" in UU) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof UU.quality ? lU[UU.quality] : UU.quality, this._preferBitrate = UU.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== UU.bitrate && (!Number.isInteger(UU.bitrate) || UU.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== UU.quantizer && (!Number.isInteger(UU.quantizer) || UU.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === UU.bitrate && void 0 === UU.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in UU) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = UU.bitrate, this._quantizer = UU.quantizer
        }
        this._bitrateMode = UU.bitrateMode
      }
      _toVideoRateControl(UU, jU, eU, nU) {
        const OU = JU[UU];
        let pU, KU = null,
          TU = this._bitrateMode ?? nU ?? "variable";
        if (void 0 !== this._quantizer) {
          if (OU)
            if (this._quantizer < OU.min || this._quantizer > OU.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${UU}'; must be between ${OU.min} and ${OU.max}.`)
            } else KU = this._quantizer, void 0 === this._bitrate && (TU = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${UU}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && OU && !this._preferBitrate && ((0, FU.L)(void 0 !== this._quality), KU = (0, FU.V)(Math.round((0, FU.dc)(OU.worst, OU.best, this._quality)), OU.min, OU.max));
        if (void 0 !== this._bitrate) pU = this._bitrate;
        else {
          let nU = this._quality;
          void 0 === nU && ((0, FU.L)(null !== KU && OU), nU = (0, FU.V)((KU - OU.worst) / (OU.best - OU.worst), 0, 1)), pU = aU(UU, jU, eU, WU(nU))
        }
        return {
          quantizer: KU,
          bitrate: pU,
          bitrateMode: TU
        }
      }
      _toVideoBitrate(UU, jU, eU) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, FU.L)(void 0 !== this._quality), aU(UU, jU, eU, WU(this._quality)))
      }
      _toAudioBitrate(UU) {
        if (nU.o.includes(UU) || "flac" === UU) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const jU = WU(this._quality),
          eU = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [UU];
        if (!eU) throw new Error(`Unhandled codec: ${UU}`);
        let FU = eU * jU;
        if ("aac" === UU) {
          FU = [96e3, 128e3, 16e4, 192e3].reduce(((UU, jU) => Math.abs(jU - FU) < Math.abs(UU - FU) ? jU : UU))
        } else if ("opus" === UU || "vorbis" === UU) FU = Math.max(6e3, FU);
        else if ("mp3" === UU) {
          FU = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((UU, jU) => Math.abs(jU - FU) < Math.abs(UU - FU) ? jU : UU))
        }
        return 1e3 * Math.round(FU / 1e3)
      }
    }
    const lU = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      JU = {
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
      WU = UU => .3 * Math.exp(2.5538 * UU),
      aU = (UU, jU, eU, nU) => {
        const FU = jU * eU,
          OU = 3e6,
          pU = OU * Math.pow(FU / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [UU] * nU;
        return 1e3 * Math.ceil(pU / 1e3)
      },
      zU = (UU, jU) => "avc" === UU ? {
        avc: {
          quantizer: jU
        }
      } : "hevc" === UU ? {
        hevc: {
          quantizer: jU
        }
      } : "vp9" === UU ? {
        vp9: {
          quantizer: jU
        }
      } : "av1" === UU ? {
        av1: {
          quantizer: jU
        }
      } : void(0, FU.L)(!1),
      fU = (UU, jU) => void 0 !== UU ? UU : void 0 !== jU ? jU instanceof AU ? jU : new AU({
        bitrate: jU
      }) : void 0
  },
  43003: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU
    });
    var nU, FU = eU(42958);
    ! function(UU) {
      UU[UU.Silent = 0] = "Silent", UU[UU.Errors = 1] = "Errors", UU[UU.Warnings = 2] = "Warnings", UU[UU.Info = 3] = "Info"
    }(nU || (nU = {}));
    class OU {
      constructor() {}
      static get level() {
        return OU._level
      }
      static set level(UU) {
        if (UU !== nU.Silent && UU !== nU.Errors && UU !== nU.Warnings && UU !== nU.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        OU._level = UU
      }
      static get _emitter() {
        return OU._emitterInstance ??= new FU.j
      }
      static on(UU, jU, eU) {
        return OU._emitter.on(UU, jU, eU)
      }
      static _error() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        OU._emitter._emit("error", jU), OU._level >= nU.Errors && console.error(...jU)
      }
      static _warn() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        OU._emitter._emit("warn", jU), OU._level >= nU.Warnings && console.warn(...jU)
      }
      static _info() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        OU._emitter._emit("info", jU), OU._level >= nU.Info && console.info(...jU)
      }
    }
    OU._level = nU.Info, OU._emitterInstance = null
  },
  43060: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => wU,
      c: () => qU,
      e: () => TU,
      i: () => uU,
      k: () => pU
    });
    eU(42979);
    var nU = eU(42987);
    eU(42958), eU(43014);
    var FU = eU(43042);
    eU(43054), eU(43049);
    eU(42994), eU(43003), "function" === typeof SuppressedError && SuppressedError;
    class OU {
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
    class pU extends OU {
      constructor(UU) {
        if (super(), !nU.v.includes(UU)) throw new TypeError(`Invalid video codec '${UU}'. Must be one of: ${nU.v.join(", ")}.`);
        this._codec = UU
      }
    }
    const KU = (UU, jU) => {
      if (UU.metadata.hasOnlyKeyPackets && "key" !== jU.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class TU extends pU {
      constructor(UU) {
        super(UU)
      }
      add(UU, jU) {
        if (!(UU instanceof FU.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (UU.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== jU && (!jU || "object" !== typeof jU)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), KU(this._connectedTrack, UU), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, UU, jU)
      }
    }
    class wU extends OU {
      constructor(UU) {
        if (super(), !nU.e.includes(UU)) throw new TypeError(`Invalid audio codec '${UU}'. Must be one of: ${nU.e.join(", ")}.`);
        this._codec = UU
      }
    }
    class qU extends wU {
      constructor(UU) {
        super(UU)
      }
      add(UU, jU) {
        if (!(UU instanceof FU.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (UU.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== jU && (!jU || "object" !== typeof jU)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, UU, jU)
      }
    }
    class uU extends OU {
      constructor(UU) {
        if (super(), !nU.s.includes(UU)) throw new TypeError(`Invalid subtitle codec '${UU}'. Must be one of: ${nU.s.join(", ")}.`);
        this._codec = UU
      }
    }
  },
  42964: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      f: () => TU,
      j: () => FU,
      n: () => KU,
      r: () => pU,
      t: () => wU
    });
    var nU = eU(42958);
    class FU {
      constructor(UU, jU) {
        if (this.data = UU, this.mimeType = jU, !(UU instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof jU) throw new TypeError("mimeType must be a string.")
      }
    }
    class OU {
      constructor(UU, jU, eU, nU) {
        if (this.data = UU, this.mimeType = jU, this.name = eU, this.description = nU, !(UU instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== jU && "string" !== typeof jU) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== eU && "string" !== typeof eU) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== nU && "string" !== typeof nU) throw new TypeError("description, when provided, must be a string.")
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
          for (const jU of UU.images) {
            if (!jU || "object" !== typeof jU) throw new TypeError("Each image in tags.images must be an object.");
            if (!(jU.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof jU.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(jU.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== UU.comment && "string" !== typeof UU.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== UU.raw) {
          if (!UU.raw || "object" !== typeof UU.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const jU of Object.values(UU.raw))
            if (null !== jU && "string" !== typeof jU && (!Array.isArray(jU) || !jU.every((UU => "string" === typeof UU))) && !(jU instanceof Uint8Array) && !(jU instanceof FU) && !(jU instanceof OU) && !(0, nU.Rb)(jU)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      KU = UU => void 0 === UU.title && void 0 === UU.description && void 0 === UU.artist && void 0 === UU.album && void 0 === UU.albumArtist && void 0 === UU.trackNumber && void 0 === UU.tracksTotal && void 0 === UU.discNumber && void 0 === UU.discsTotal && void 0 === UU.genre && void 0 === UU.beatsPerMinute && void 0 === UU.date && void 0 === UU.lyrics && (!UU.images || 0 === UU.images.length) && void 0 === UU.comment && (void 0 === UU.raw || 0 === Object.keys(UU.raw).length),
      TU = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      wU = UU => {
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
  42958: (UU, jU, eU) => {
    function nU(UU) {
      if (!UU) throw new Error("Assertion failed.")
    }
    eU.d(jU, {
      B: () => xU,
      Bb: () => qj,
      Bc: () => HU,
      F: () => Nj,
      Fb: () => nj,
      Fc: () => hU,
      H: () => cj,
      Hb: () => oU,
      J: () => gU,
      Jc: () => uU,
      L: () => nU,
      Lb: () => fU,
      Lc: () => PU,
      Nb: () => Lj,
      O: () => VU,
      Oc: () => vU,
      Q: () => Hj,
      Qc: () => lU,
      Rb: () => Qj,
      S: () => GU,
      U: () => TU,
      Ub: () => aj,
      Uc: () => hj,
      V: () => sU,
      Vb: () => zU,
      Vc: () => mU,
      Wb: () => Tj,
      Xc: () => kU,
      Yc: () => CU,
      Z: () => Vj,
      Zb: () => Sj,
      _c: () => Xj,
      ac: () => fj,
      ad: () => NU,
      b: () => IU,
      bb: () => zj,
      cb: () => rU,
      cc: () => aU,
      dc: () => bU,
      dd: () => XU,
      e: () => EU,
      eb: () => WU,
      ec: () => lj,
      gb: () => Oj,
      hd: () => ij,
      i: () => pj,
      ic: () => MU,
      j: () => gj,
      jb: () => wU,
      kb: () => iU,
      kc: () => JU,
      lb: () => dU,
      ld: () => LU,
      m: () => KU,
      nb: () => QU,
      nd: () => RU,
      oc: () => pU,
      p: () => ZU,
      pd: () => Dj,
      rb: () => Uj,
      rc: () => Rj,
      s: () => OU,
      td: () => oj,
      u: () => Fj,
      uc: () => jj,
      vb: () => tj,
      vd: () => yj,
      w: () => BU,
      wc: () => yU,
      wd: () => DU,
      x: () => cU,
      xb: () => YU,
      yb: () => Aj,
      zb: () => Jj,
      zc: () => tU
    });
    const FU = Math.PI / 180,
      OU = 180 / Math.PI,
      pU = UU => {
        const jU = (UU % 360 + 360) % 360;
        if (0 === jU || 90 === jU || 180 === jU || 270 === jU) return jU;
        throw new Error(`Invalid rotation ${UU}.`)
      },
      KU = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      TU = (UU, jU, eU) => {
        const [nU, FU, , OU, pU] = UU, KU = Math.abs(nU) * jU + Math.abs(OU) * eU, TU = Math.abs(FU) * jU + Math.abs(pU) * eU;
        return JU(JU(AU(-jU / 2, -eU / 2), UU), AU(KU / 2, TU / 2))
      },
      wU = UU => {
        const [jU, eU] = UU, nU = Math.atan2(eU, qU(UU) ? -jU : jU);
        return pU(vU(nU * OU, 90))
      },
      qU = UU => {
        const [jU, eU, , nU, FU] = UU;
        return jU * FU - eU * nU < 0
      },
      uU = UU => {
        const jU = UU * FU,
          eU = Math.round(Math.cos(jU)),
          nU = Math.round(Math.sin(jU));
        return [eU, nU, 0, -nU, eU, 0, 0, 0, 1]
      },
      AU = (UU, jU) => [1, 0, 0, 0, 1, 0, UU, jU, 1],
      lU = (UU, jU) => [UU, 0, 0, 0, jU, 0, 0, 0, 1],
      JU = (UU, jU) => {
        const eU = new Array(9);
        for (let nU = 0; nU < 3; nU++)
          for (let FU = 0; FU < 3; FU++) eU[3 * nU + FU] = UU[3 * nU] * jU[FU] + UU[3 * nU + 1] * jU[3 + FU] + UU[3 * nU + 2] * jU[6 + FU];
        return eU
      },
      WU = (UU, jU, eU, nU) => ({
        rotation: pU(UU + (jU ? -eU : eU)),
        flip: jU !== nU
      }),
      aU = UU => UU && UU[UU.length - 1],
      zU = UU => UU >= 0 && UU < 2 ** 32,
      fU = UU => UU >= -(2 ** 31) && UU < 2 ** 31,
      tU = UU => {
        let jU = 0;
        for (; 0 === UU.readBits(1) && jU < 32;) jU++;
        if (jU >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << jU) - 1 + UU.readBits(jU)
      },
      HU = UU => {
        const jU = tU(UU);
        return 0 === (1 & jU) ? -(jU >> 1) : jU + 1 >> 1
      },
      DU = (UU, jU, eU, nU) => {
        for (let FU = jU; FU < eU; FU++) {
          const jU = Math.floor(FU / 8);
          let OU = UU[jU];
          const pU = 7 - (7 & FU);
          OU &= ~(1 << pU), OU |= (nU & 1 << eU - FU - 1) >> eU - FU - 1 << pU, UU[jU] = OU
        }
      },
      RU = UU => UU.constructor === Uint8Array ? UU : ArrayBuffer.isView(UU) ? new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength) : new Uint8Array(UU),
      LU = UU => UU.constructor === DataView ? UU : ArrayBuffer.isView(UU) ? new DataView(UU.buffer, UU.byteOffset, UU.byteLength) : new DataView(UU),
      SU = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const jU = new Uint8Array(3 * UU.length);
          let eU = 0;
          for (let nU = 0; nU < UU.length; nU++) {
            let FU = UU.charCodeAt(nU);
            if (FU < 128) jU[eU++] = FU;
            else if (FU < 2048) jU[eU++] = 192 | FU >> 6, jU[eU++] = 128 | 63 & FU;
            else if (FU < 55296 || FU > 57343) jU[eU++] = 224 | FU >> 12, jU[eU++] = 128 | FU >> 6 & 63, jU[eU++] = 128 | 63 & FU;
            else {
              const OU = nU + 1 < UU.length ? UU.charCodeAt(nU + 1) : 0;
              FU < 56320 && OU >= 56320 && OU <= 57343 ? (FU = 65536 + (FU - 55296 << 10) + (OU - 56320), nU++, jU[eU++] = 240 | FU >> 18, jU[eU++] = 128 | FU >> 12 & 63, jU[eU++] = 128 | FU >> 6 & 63, jU[eU++] = 128 | 63 & FU) : (jU[eU++] = 239, jU[eU++] = 191, jU[eU++] = 189)
            }
          }
          return jU.slice(0, eU)
        }
      },
      cU = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const jU = UU.trim().toLowerCase();
          if ("utf-8" === jU || "utf8" === jU || "unicode-1-1-utf-8" === jU) this.encoding = "utf-8";
          else if ("utf-16le" === jU || "utf-16" === jU) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== jU) throw new RangeError(`The encoding label provided ('${UU}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(UU) {
          const jU = UU ? RU(UU) : new Uint8Array(0),
            eU = [];
          if ("utf-8" === this.encoding) {
            let UU = jU.length >= 3 && 239 === jU[0] && 187 === jU[1] && 191 === jU[2] ? 3 : 0;
            for (; UU < jU.length;) {
              const nU = jU[UU];
              if (nU < 128) {
                eU.push(nU), UU++;
                continue
              }
              let FU, OU;
              if (nU >= 194 && nU < 224) FU = 1, OU = 31 & nU;
              else if (nU >= 224 && nU < 240) FU = 2, OU = 15 & nU;
              else {
                if (!(nU >= 240 && nU < 245)) {
                  eU.push(65533), UU++;
                  continue
                }
                FU = 3, OU = 7 & nU
              }
              let pU = 224 === nU ? 160 : 240 === nU ? 144 : 128,
                KU = 237 === nU ? 159 : 244 === nU ? 143 : 191,
                TU = 1;
              for (; TU <= FU; TU++) {
                const eU = UU + TU < jU.length ? jU[UU + TU] : 0;
                if (eU < pU || eU > KU) break;
                OU = OU << 6 | 63 & eU, pU = 128, KU = 191
              }
              UU += TU, TU <= FU ? eU.push(65533) : OU >= 65536 ? (OU -= 65536, eU.push(55296 | OU >> 10, 56320 | 1023 & OU)) : eU.push(OU)
            }
          } else {
            const UU = "utf-16le" === this.encoding,
              nU = UU ? 255 : 254,
              FU = UU ? 254 : 255;
            let OU = jU.length >= 2 && jU[0] === nU && jU[1] === FU ? 2 : 0;
            for (; OU + 1 < jU.length;) {
              const nU = UU ? jU[OU] | jU[OU + 1] << 8 : jU[OU] << 8 | jU[OU + 1];
              if (OU += 2, nU >= 55296 && nU <= 56319) {
                const FU = OU + 1 < jU.length ? UU ? jU[OU] | jU[OU + 1] << 8 : jU[OU] << 8 | jU[OU + 1] : -1;
                FU >= 56320 && FU <= 57343 ? (eU.push(nU, FU), OU += 2) : eU.push(65533)
              } else nU >= 56320 && nU <= 57343 ? eU.push(65533) : eU.push(nU)
            }
            OU < jU.length && eU.push(65533)
          }
          let nU = "";
          for (let FU = 0; FU < eU.length; FU += 8192) nU += String.fromCharCode(...eU.slice(FU, FU + 8192));
          return nU
        }
      },
      NU = new cU,
      XU = new SU,
      oU = UU => {
        for (let jU = 0; jU < UU.length; jU++) {
          if (UU.charCodeAt(jU) > 255) return !1
        }
        return !0
      },
      EU = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      BU = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      ZU = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      rU = UU => !UU || null == UU.primaries && null == UU.transfer && null == UU.matrix && null == UU.fullRange,
      YU = UU => UU instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && UU instanceof SharedArrayBuffer || ArrayBuffer.isView(UU);
    class IU {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let UU;
        const jU = new Promise((jU => {
            let eU = !1;
            UU = () => {
              eU || (jU(), this.pending--, eU = !0)
            }
          })),
          eU = this.currentPromise;
        return this.currentPromise = jU, this.pending++, await eU, UU
      }
    }
    const GU = UU => [...UU].map((UU => UU.toString(16).padStart(2, "0"))).join(""),
      hU = UU => (UU = (UU = (UU = (UU = (UU = UU >> 1 & 1431655765 | (1431655765 & UU) << 1) >> 2 & 858993459 | (858993459 & UU) << 2) >> 4 & 252645135 | (252645135 & UU) << 4) >> 8 & 16711935 | (16711935 & UU) << 8) >> 16 & 65535 | (65535 & UU) << 16) >>> 0,
      VU = (UU, jU, eU) => {
        let nU = 0,
          FU = UU.length - 1,
          OU = -1;
        for (; nU <= FU;) {
          const pU = nU + (FU - nU + 1) / 2 | 0;
          eU(UU[pU]) <= jU ? (OU = pU, nU = pU + 1) : FU = pU - 1
        }
        return OU
      },
      yU = () => {
        let UU, jU;
        return {
          promise: new Promise(((eU, nU) => {
            UU = eU, jU = nU
          })),
          resolve: UU,
          reject: jU
        }
      },
      iU = (UU, jU) => {
        for (let eU = UU.length - 1; eU >= 0; eU--)
          if (jU(UU[eU])) return eU;
        return -1
      },
      gU = UU => {
        throw new Error(`Unexpected value: ${UU}`)
      },
      QU = (UU, jU, eU) => {
        const nU = UU.getUint8(jU),
          FU = UU.getUint8(jU + 1),
          OU = UU.getUint8(jU + 2);
        return eU ? nU | FU << 8 | OU << 16 : nU << 16 | FU << 8 | OU
      },
      CU = (UU, jU, eU, nU) => {
        eU >>>= 0, eU &= 16777215, nU ? (UU.setUint8(jU, 255 & eU), UU.setUint8(jU + 1, eU >>> 8 & 255), UU.setUint8(jU + 2, eU >>> 16 & 255)) : (UU.setUint8(jU, eU >>> 16 & 255), UU.setUint8(jU + 1, eU >>> 8 & 255), UU.setUint8(jU + 2, 255 & eU))
      },
      mU = (UU, jU, eU, nU) => {
        (eU = sU(eU, -8388608, 8388607)) < 0 && (eU = eU + 16777216 & 16777215), CU(UU, jU, eU, nU)
      },
      kU = (UU, jU, eU, nU) => {
        nU ? (UU.setUint32(jU + 0, eU, !0), UU.setInt32(jU + 4, Math.floor(eU / 2 ** 32), !0)) : (UU.setInt32(jU + 0, Math.floor(eU / 2 ** 32), !0), UU.setUint32(jU + 4, eU, !0))
      },
      sU = (UU, jU, eU) => Math.max(jU, Math.min(eU, UU)),
      bU = (UU, jU, eU) => UU + (jU - UU) * eU,
      MU = (UU, jU) => UU - Math.floor(UU / jU) * jU,
      xU = "und",
      vU = (UU, jU) => Math.round(UU / jU) * jU,
      PU = (UU, jU) => Math.round(UU * jU) / jU,
      dU = (UU, jU) => Math.floor(UU * jU) / jU,
      Uj = UU => {
        let jU = 0;
        for (; UU;) jU++, UU >>= 1;
        return jU
      },
      jj = UU => {
        let jU = 0;
        for (; 0 !== UU;) UU &= UU - 1, jU++;
        return jU
      },
      ej = /^[a-z]{3}$/,
      nj = UU => ej.test(UU),
      Fj = 1e6 * (1 + Number.EPSILON),
      Oj = (UU, jU) => {
        const eU = UU < 0 ? -1 : 1;
        let nU = 0,
          FU = 1,
          OU = 1,
          pU = 0,
          KU = UU = Math.abs(UU);
        for (;;) {
          const UU = Math.floor(KU),
            TU = UU * OU + nU,
            wU = UU * pU + FU;
          if (wU > jU) return {
            num: eU * OU,
            den: pU
          };
          if (nU = OU, FU = pU, OU = TU, pU = wU, KU = 1 / (KU - UU), !isFinite(KU)) break
        }
        return {
          num: eU * OU,
          den: pU
        }
      };
    class pj {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(UU) {
        return this.currentPromise = this.currentPromise.then(UU)
      }
    }
    let Kj = null;
    const Tj = () => null !== Kj ? Kj : Kj = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let wj = null;
    const qj = () => null !== wj ? wj : wj = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let uj = null;
    const Aj = () => null !== uj ? uj : uj = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const lj = UU => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${UU} is not available in this environment.` : `${UU} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      Jj = UU => UU instanceof DOMException && "QuotaExceededError" === UU.name && /reclaimed/i.test(UU.message),
      Wj = (async () => {})().constructor,
      aj = UU => UU instanceof Wj || UU instanceof Promise || "function" === typeof UU?.then,
      zj = (UU, jU) => -1 !== UU ? UU : jU,
      fj = function*(UU) {
        for (const jU in UU) {
          const eU = UU[jU];
          void 0 !== eU && (yield {
            key: jU,
            value: eU
          })
        }
      },
      tj = UU => {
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
      Hj = UU => {
        let jU = "";
        for (let eU = 0; eU < UU.length; eU++) jU += String.fromCharCode(UU[eU]);
        return btoa(jU)
      },
      Dj = (UU, jU) => {
        if (UU.length !== jU.length) return !1;
        for (let eU = 0; eU < UU.length; eU++)
          if (UU[eU] !== jU[eU]) return !1;
        return !0
      },
      Rj = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      Lj = UU => "number" === typeof UU && !Number.isNaN(UU),
      Sj = (UU, jU) => {
        if (jU.includes("://")) return jU;
        if (UU.includes("://")) {
          const jU = UU.indexOf("?"); - 1 !== jU && (UU = UU.slice(0, jU))
        }
        let eU;
        if (jU.startsWith("/")) {
          const nU = UU.indexOf("://");
          if (-1 === nU) eU = jU;
          else {
            const FU = UU.indexOf("/", nU + 3);
            eU = -1 === FU ? UU + jU : UU.slice(0, FU) + jU
          }
        } else {
          const nU = UU.lastIndexOf("/");
          eU = -1 === nU ? jU : UU.slice(0, nU + 1) + jU
        }
        let nU = "";
        const FU = eU.indexOf("://");
        if (-1 !== FU) {
          const UU = eU.indexOf("/", FU + 3); - 1 !== UU && (nU = eU.slice(0, UU), eU = eU.slice(UU))
        }
        const OU = eU.split("/"),
          pU = [];
        for (const KU of OU) ".." === KU ? pU.pop() : "." !== KU && pU.push(KU);
        return nU + pU.join("/")
      },
      cj = (UU, jU) => {
        let eU = -1,
          nU = 1 / 0;
        for (let FU = 0; FU < UU.length; FU++) {
          const OU = jU(UU[FU]);
          OU < nU && (nU = OU, eU = FU)
        }
        return eU
      },
      Nj = (UU, jU) => {
        let eU = -1,
          nU = -1 / 0;
        for (let FU = 0; FU < UU.length; FU++) {
          const OU = jU(UU[FU]);
          OU > nU && (nU = OU, eU = FU)
        }
        return eU
      },
      Xj = UU => {
        nU(Number.isInteger(UU.num)), nU(Number.isInteger(UU.den)), nU(0 !== UU.den);
        let jU = Math.abs(UU.num),
          eU = Math.abs(UU.den);
        for (; 0 !== eU;) {
          const UU = jU % eU;
          jU = eU, eU = UU
        }
        const FU = jU || 1;
        return {
          num: UU.num / FU,
          den: UU.den / FU
        }
      },
      oj = (UU, jU) => {
        if ("object" !== typeof UU || !UU) throw new TypeError(`${jU} must be an object.`);
        if (!Number.isInteger(UU.left) || UU.left < 0) throw new TypeError(`${jU}.left must be a non-negative integer.`);
        if (!Number.isInteger(UU.top) || UU.top < 0) throw new TypeError(`${jU}.top must be a non-negative integer.`);
        if (!Number.isInteger(UU.width) || UU.width < 0) throw new TypeError(`${jU}.width must be a non-negative integer.`);
        if (!Number.isInteger(UU.height) || UU.height < 0) throw new TypeError(`${jU}.height must be a non-negative integer.`)
      };
    let Ej, Bj = 1;
    const Zj = new Map,
      rj = new Map,
      Yj = () => "undefined" === typeof window,
      Ij = () => {
        const UU = new Map,
          jU = new Map;
        self.onmessage = eU => {
          const nU = eU.data;
          switch (nU.type) {
            case "set-timeout": {
              const jU = setTimeout((() => {
                UU.delete(nU.timerId), self.postMessage({
                  type: "fire",
                  timerId: nU.timerId
                })
              }), nU.delay);
              UU.set(nU.timerId, jU)
            }
            break;
            case "set-interval": {
              const UU = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: nU.timerId
                })
              }), nU.delay);
              jU.set(nU.timerId, UU)
            }
            break;
            case "clear-timeout": {
              const jU = UU.get(nU.timerId);
              void 0 !== jU && (clearTimeout(jU), UU.delete(nU.timerId))
            }
            break;
            case "clear-interval": {
              const UU = jU.get(nU.timerId);
              void 0 !== UU && (clearInterval(UU), jU.delete(nU.timerId))
            }
          }
        }
      },
      Gj = () => {
        if (Ej) return Ej;
        const UU = `(${Ij.toString()})();`,
          jU = URL.createObjectURL(new Blob([UU], {
            type: "text/javascript"
          }));
        return Ej = new Worker(jU), URL.revokeObjectURL(jU), Ej.onmessage = UU => {
          const jU = UU.data,
            eU = Zj.get(jU.timerId);
          if (eU) return Zj.delete(jU.timerId), void eU();
          const nU = rj.get(jU.timerId);
          nU && nU()
        }, Ej
      },
      hj = (UU, jU) => {
        if (Yj()) return {
          id: setInterval(UU, jU)
        };
        const eU = Bj++;
        return rj.set(eU, (() => {
          UU()
        })), Gj().postMessage({
          type: "set-interval",
          timerId: eU,
          delay: jU
        }), {
          id: eU
        }
      },
      Vj = UU => {
        Yj() ? clearInterval(UU.id) : (nU("number" === typeof UU.id), rj.delete(UU.id), Gj().postMessage({
          type: "clear-interval",
          timerId: UU.id
        }))
      },
      yj = UU => new Promise((jU => setTimeout(jU, UU))),
      ij = UU => Array.isArray(UU) ? UU : [UU];
    class gj {
      constructor() {
        this._listeners = new Map
      }
      on(UU, jU, eU) {
        this._listeners.has(UU) || this._listeners.set(UU, new Set);
        const nU = {
          tu: jU,
          once: eU?.once ?? !1
        };
        return this._listeners.get(UU).add(nU), () => {
          this._listeners.get(UU)?.delete(nU)
        }
      }
      _emit() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        const [nU, FU] = jU, OU = this._listeners.get(nU);
        if (OU)
          for (const KU of OU) {
            try {
              KU.tu(FU)
            } catch (pU) {
              console.error(pU)
            }
            KU.once && OU.delete(KU)
          }
      }
    }
    const Qj = UU => null !== UU && "object" === typeof UU && Object.getPrototypeOf(UU) === Object.prototype && Object.values(UU).every((UU => "string" === typeof UU))
  },
  42970: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => Ge,
      e: () => he,
      g: () => Ie,
      j: () => re,
      k: () => ye
    });
    var nU = eU(42979),
      FU = eU(42987);
    var OU;
    ! function(UU) {
      UU[UU.FrameCount = 1] = "FrameCount", UU[UU.FileSize = 2] = "FileSize", UU[UU.Toc = 4] = "Toc"
    }(OU || (OU = {}));
    var pU = eU(43003),
      KU = eU(42958);
    class TU {
      constructor(UU, jU, eU, nU, FU) {
        this.bytes = UU, this.view = jU, this.offset = eU, this.start = nU, this.end = FU, this.bufferPos = nU - eU
      }
      static tempFromBytes(UU) {
        return new TU(UU, (0, KU.ld)(UU), 0, 0, UU.length)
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
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - UU;
        if (UU < this.start || UU + jU > this.end) throw new RangeError("Slicing outside of original slice.");
        return new TU(this.bytes, this.view, this.offset, UU, UU + jU)
      }
    }
    const wU = (UU, jU) => {
        if (UU.filePos < UU.start || UU.filePos + jU > UU.end) throw new RangeError(`Tried reading [${UU.filePos}, ${UU.filePos+jU}), but slice is [${UU.start}, ${UU.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      qU = (UU, jU) => {
        wU(UU, jU);
        const eU = UU.bytes.subarray(UU.bufferPos, UU.bufferPos + jU);
        return UU.bufferPos += jU, eU
      };
    var uU, AU;
    ! function(UU) {
      UU[UU.Unsynchronisation = 128] = "Unsynchronisation", UU[UU.ExtendedHeader = 64] = "ExtendedHeader", UU[UU.ExperimentalIndicator = 32] = "ExperimentalIndicator", UU[UU.Footer = 16] = "Footer"
    }(uU || (uU = {})),
    function(UU) {
      UU[UU.ISO_8859_1 = 0] = "ISO_8859_1", UU[UU.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", UU[UU.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", UU[UU.UTF_8 = 3] = "UTF_8"
    }(AU || (AU = {}));
    var lU = eU(42964);
    class JU {
      constructor(UU) {
        this.mutex = new KU.b, this.trackTimestampInfo = new WeakMap, this.output = UU
      }
      onTrackClose(UU) {}
      validateTimestamp(UU, jU, eU) {
        let nU = this.trackTimestampInfo.get(UU);
        if (nU) {
          if (eU && (nU.maxTimestampBeforeLastKeyPacket = nU.maxTimestamp), null !== nU.maxTimestampBeforeLastKeyPacket && jU < nU.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${jU}s, but largest timestamp is ${nU.maxTimestampBeforeLastKeyPacket}s.`);
          nU.maxTimestamp = Math.max(nU.maxTimestamp, jU)
        } else {
          if (!eU) throw new Error("First packet must be a key packet.");
          nU = {
            maxTimestamp: jU,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(UU, nU)
        }
      }
    }
    var WU = eU(42994),
      aU = eU(42985);
    var zU = eU(43014),
      fU = eU(43008);
    class tU {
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
        for (let jU = 0; jU < UU.length; jU++) this.helperView.setUint8(jU % 8, UU.charCodeAt(jU)), jU % 8 === 7 && this.writer.write(this.helper);
        UU.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, UU.length % 8))
      }
      writeBox(UU) {
        if (this.offsets.set(UU, this.writer.getPos()), UU.contents && !UU.children) this.writeBoxHeader(UU, UU.size ?? UU.contents.byteLength + 8), this.writer.write(UU.contents);
        else {
          const jU = this.writer.getPos();
          if (this.writeBoxHeader(UU, 0), UU.contents && this.writer.write(UU.contents), UU.children)
            for (const FU of UU.children) FU && this.writeBox(FU);
          const eU = this.writer.getPos(),
            nU = UU.size ?? eU - jU;
          this.writer.seek(jU), this.writeBoxHeader(UU, nU), this.writer.seek(eU)
        }
      }
      writeBoxHeader(UU, jU) {
        this.writeU32(UU.largeSize ? 1 : jU), this.writeAscii(UU.type), UU.largeSize && this.writeU64(jU)
      }
      measureBoxHeader(UU) {
        return 8 + (UU.largeSize ? 8 : 0)
      }
      patchBox(UU) {
        const jU = this.offsets.get(UU);
        (0, KU.L)(void 0 !== jU);
        const eU = this.writer.getPos();
        this.writer.seek(jU), this.writeBox(UU), this.writer.seek(eU)
      }
      measureBox(UU) {
        if (UU.contents && !UU.children) {
          return this.measureBoxHeader(UU) + UU.contents.byteLength
        } {
          let jU = this.measureBoxHeader(UU);
          if (UU.contents && (jU += UU.contents.byteLength), UU.children)
            for (const eU of UU.children) eU && (jU += this.measureBox(eU));
          return jU
        }
      }
    }
    const HU = new Uint8Array(8),
      DU = new DataView(HU.buffer),
      RU = UU => [(UU % 256 + 256) % 256],
      LU = UU => (DU.setUint16(0, UU, !1), [HU[0], HU[1]]),
      SU = UU => (DU.setInt16(0, UU, !1), [HU[0], HU[1]]),
      cU = UU => (DU.setUint32(0, UU, !1), [HU[1], HU[2], HU[3]]),
      NU = UU => (DU.setUint32(0, UU, !1), [HU[0], HU[1], HU[2], HU[3]]),
      XU = UU => (DU.setInt32(0, UU, !1), [HU[0], HU[1], HU[2], HU[3]]),
      oU = UU => (DU.setUint32(0, Math.floor(UU / 2 ** 32), !1), DU.setUint32(4, UU, !1), [HU[0], HU[1], HU[2], HU[3], HU[4], HU[5], HU[6], HU[7]]),
      EU = UU => (DU.setInt32(0, Math.floor(UU / 2 ** 32), !1), DU.setUint32(4, UU, !1), [HU[0], HU[1], HU[2], HU[3], HU[4], HU[5], HU[6], HU[7]]),
      BU = UU => (DU.setInt16(0, 256 * UU, !1), [HU[0], HU[1]]),
      ZU = UU => (DU.setInt32(0, 65536 * UU, !1), [HU[0], HU[1], HU[2], HU[3]]),
      rU = UU => (DU.setInt32(0, 2 ** 30 * UU, !1), [HU[0], HU[1], HU[2], HU[3]]),
      YU = (UU, jU) => {
        const eU = [];
        let nU = UU;
        do {
          let UU = 127 & nU;
          nU >>= 7, eU.length > 0 && (UU |= 128), eU.push(UU), void 0 !== jU && jU--
        } while (nU > 0 || jU);
        return eU.reverse()
      },
      IU = function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eU = Array(UU.length).fill(null).map(((jU, eU) => UU.charCodeAt(eU)));
        return jU && eU.push(0), eU
      },
      GU = UU => [ZU(UU[0]), ZU(UU[1]), rU(UU[2]), ZU(UU[3]), ZU(UU[4]), rU(UU[5]), ZU(UU[6]), ZU(UU[7]), rU(UU[8])],
      hU = (UU, jU, eU) => ({
        type: UU,
        contents: jU && new Uint8Array(jU.flat(10)),
        children: eU
      }),
      VU = (UU, jU, eU, nU, FU) => hU(UU, [RU(jU), cU(eU), nU ?? []], FU),
      yU = () => hU("styp", [IU("iso5"), NU(0), IU("iso5"), IU("iso6"), IU("mp41"), IU("cmfc"), IU("dash")]),
      iU = (UU, jU) => {
        const eU = Math.max(0, UU.minWrittenTimestamp);
        let nU = Math.max(0, UU.maxWrittenEndTimestamp - eU);
        return Number.isFinite(nU) || (nU = 0), VU("sidx", 1, 0, [NU(1), NU(qe), oU(Ae(eU, qe)), oU(0), LU(0), LU(1), NU(2147483647 & jU), NU(Ae(nU, qe)), NU(0)])
      },
      gU = UU => ({
        type: "mdat",
        largeSize: UU
      }),
      QU = UU => hU("moov", void 0, [CU(UU.creationTime, UU.trackDatas), ...UU.trackDatas.map((jU => mU(jU, UU.creationTime))), UU.isFragmented ? Bj(UU.trackDatas) : null, kj(UU)]),
      CU = (UU, jU) => {
        const eU = Math.max(0, ...jU.map((UU => Math.max(0, Ae(le(UU), qe) + Ae(UU.startTimestampOffset ?? 0, qe))))),
          nU = Math.max(0, ...jU.map((UU => UU.track.id))) + 1,
          FU = !(0, KU.Vb)(UU) || !(0, KU.Vb)(eU),
          OU = FU ? oU : NU;
        return VU("mvhd", +FU, 0, [OU(UU), OU(UU), NU(qe), OU(eU), ZU(1), BU(1), Array(10).fill(0), GU(KU.m), Array(24).fill(0), NU(nU)])
      },
      mU = (UU, jU) => {
        const eU = ue(UU),
          nU = null !== UU.startTimestampOffset && 0 !== UU.startTimestampOffset;
        return hU("trak", void 0, [kU(UU, jU), nU ? sU(UU) : null, bU(UU, jU), void 0 !== eU.name ? hU("udta", void 0, [hU("name", [...KU.dd.encode(eU.name)])]) : null])
      },
      kU = (UU, jU) => {
        const eU = Math.max(0, Ae(le(UU), qe) + Ae(UU.startTimestampOffset ?? 0, qe)),
          nU = !(0, KU.Vb)(jU) || !(0, KU.Vb)(eU),
          FU = nU ? oU : NU;
        let OU;
        if ("video" === UU.type && UU.track.metadata.transformationMatrix) OU = UU.track.metadata.transformationMatrix;
        else if ("video" === UU.type) {
          const {
            rotation: jU,
            flip: eU
          } = UU.track.metadata, nU = (0, KU.kc)((0, KU.Jc)(jU ?? 0), (0, KU.Qc)(eU ? -1 : 1, 1));
          OU = (0, KU.U)(nU, UU.info.width, UU.info.height)
        } else OU = KU.m;
        let pU = 2;
        !1 !== UU.track.metadata.disposition?.default && (pU |= 1);
        const TU = "video" === UU.type ? 0 : "audio" === UU.type ? 1 : "subtitle" === UU.type ? 2 : (0, KU.J)(UU);
        return VU("tkhd", +nU, pU, [FU(jU), FU(jU), NU(UU.track.id), NU(0), FU(eU), Array(8).fill(0), LU(0), LU(TU), BU("audio" === UU.type ? 1 : 0), LU(0), GU(OU), ZU("video" === UU.type ? UU.info.width : 0), ZU("video" === UU.type ? UU.info.height : 0)])
      },
      sU = UU => {
        const jU = UU.startTimestampOffset;
        if ((0, KU.L)(null !== jU), jU > 0) {
          const eU = Ae(jU, qe),
            nU = Ae(le(UU), qe),
            FU = !(0, KU.Vb)(eU) || !(0, KU.Vb)(nU),
            OU = FU ? oU : NU,
            pU = FU ? EU : XU;
          return hU("edts", void 0, [VU("elst", FU ? 1 : 0, 0, [NU(2), OU(eU), pU(-1), ZU(1), OU(nU), pU(0), ZU(1)])])
        } {
          const eU = Ae(-jU, UU.timescale),
            nU = Math.max(0, Ae(le(UU), qe) + Ae(jU, qe)),
            FU = !(0, KU.Lb)(eU) || !(0, KU.Vb)(nU),
            OU = FU ? oU : NU,
            pU = FU ? EU : XU;
          return hU("edts", void 0, [VU("elst", FU ? 1 : 0, 0, [NU(1), OU(nU), pU(eU), ZU(1)])])
        }
      },
      bU = (UU, jU) => hU("mdia", void 0, [MU(UU, jU), PU(!0, xU[UU.type], vU[UU.type]), dU(UU)]),
      MU = (UU, jU) => {
        const eU = Ae(le(UU), UU.timescale),
          nU = !(0, KU.Vb)(jU) || !(0, KU.Vb)(eU),
          FU = nU ? oU : NU;
        return VU("mdhd", +nU, 0, [FU(jU), FU(jU), NU(UU.timescale), FU(eU), LU(pe(UU.track.metadata.languageCode ?? KU.B)), LU(0)])
      },
      xU = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      vU = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      PU = function(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return VU("hdlr", 0, 0, [UU ? IU("mhlr") : NU(0), IU(jU), IU(nU), NU(0), NU(0), IU(eU, !0)])
      },
      dU = UU => hU("minf", void 0, [Uj[UU.type](), jj(), Fj(UU)]),
      Uj = {
        video: () => VU("vmhd", 0, 1, [LU(0), LU(0), LU(0), LU(0)]),
        audio: () => VU("smhd", 0, 0, [LU(0), LU(0)]),
        subtitle: () => VU("nmhd", 0, 0)
      },
      jj = () => hU("dinf", void 0, [ej()]),
      ej = () => VU("dref", 0, 0, [NU(1)], [nj()]),
      nj = () => VU("url ", 0, 1),
      Fj = UU => {
        const jU = UU.compositionTimeOffsetTable.length > 1 || UU.compositionTimeOffsetTable.some((UU => 0 !== UU.sampleCompositionTimeOffset));
        return hU("stbl", void 0, [Oj(UU), Lj(UU), jU ? oj(UU) : null, jU ? Ej(UU) : null, cj(UU), Nj(UU), Xj(UU), Sj(UU)])
      },
      Oj = UU => {
        let jU;
        if ("video" === UU.type) jU = pj(Ue(UU.track.source._codec, UU.info.decoderConfig.codec), UU);
        else if ("audio" === UU.type) {
          const eU = ee(UU.track.source._codec, UU.info.decoderConfig.codec, UU.muxer.isQuickTime);
          (0, KU.L)(eU), jU = uj(eU, UU)
        } else "subtitle" === UU.type && (jU = Rj(Fe[UU.track.source._codec], UU));
        return (0, KU.L)(jU), VU("stsd", 0, 0, [NU(1)], [jU])
      },
      pj = (UU, jU) => hU(UU, [Array(6).fill(0), LU(1), LU(0), LU(0), Array(12).fill(0), LU(jU.info.width), LU(jU.info.height), NU(4718592), NU(4718592), NU(0), LU(1), RU(fU.b.length), IU(fU.b), Array(31 - fU.b.length).fill(0), LU(jU.info.hasAlphaChannel ? 32 : 24), SU(65535)], [je[jU.track.source._codec]?.(jU) ?? null, Tj(jU), (0, KU.cb)(jU.info.decoderConfig.colorSpace) ? null : wj(jU), Kj(jU)]),
      Kj = UU => 0 === UU.avgBitrate && 0 === UU.maxBitrate ? null : hU("btrt", [NU(0), NU(UU.maxBitrate), NU(UU.avgBitrate)]),
      Tj = UU => UU.info.pixelAspectRatio.num === UU.info.pixelAspectRatio.den ? null : hU("pasp", [NU(UU.info.pixelAspectRatio.num), NU(UU.info.pixelAspectRatio.den)]),
      wj = UU => {
        const jU = UU.info.decoderConfig.colorSpace;
        return hU("colr", [IU(UU.muxer.isQuickTime ? "nclc" : "nclx"), LU(null != jU?.primaries ? KU.e[jU.primaries] : 2), LU(null != jU?.transfer ? KU.w[jU.transfer] : 2), LU(null != jU?.matrix ? KU.p[jU.matrix] : 2), UU.muxer.isQuickTime ? [] : RU((jU?.fullRange ? 1 : 0) << 7)])
      },
      qj = UU => {
        if (!UU.info.decoderConfig) return null;
        const jU = UU.info.decoderConfig,
          eU = jU.codec.split("."),
          nU = Number(eU[1]),
          FU = Number(eU[2]),
          OU = (Number(eU[3]) << 4) + ((eU[4] ? Number(eU[4]) : 1) << 1) + (eU[8] ? Number(eU[8]) : Number(jU.colorSpace?.fullRange ?? 0)),
          pU = eU[5] ? Number(eU[5]) : jU.colorSpace?.primaries ? KU.e[jU.colorSpace.primaries] : 1,
          TU = eU[6] ? Number(eU[6]) : jU.colorSpace?.transfer ? KU.w[jU.colorSpace.transfer] : 1,
          wU = eU[7] ? Number(eU[7]) : jU.colorSpace?.matrix ? KU.p[jU.colorSpace.matrix] : 1;
        return VU("vpcC", 1, 0, [RU(nU), RU(FU), RU(OU), RU(pU), RU(TU), RU(wU), LU(0)])
      },
      uj = (UU, jU) => {
        let eU, nU = 0,
          OU = 16;
        const pU = FU.o.includes(jU.track.source._codec);
        if (pU) {
          const UU = jU.track.source._codec,
            {
              sampleSize: eU
            } = (0, FU.O)(UU);
          OU = 8 * eU, OU > 16 && (nU = 1)
        }
        if (jU.muxer.isQuickTime && (nU = 1), 0 === nU) eU = [Array(6).fill(0), LU(1), LU(nU), LU(0), NU(0), LU(jU.info.numberOfChannels), LU(OU), LU(0), LU(0), LU(jU.info.sampleRate < 65536 ? jU.info.sampleRate : 0), LU(0)];
        else {
          const UU = pU ? 0 : -2;
          eU = [Array(6).fill(0), LU(1), LU(nU), LU(0), NU(0), LU(jU.info.numberOfChannels), LU(Math.min(OU, 16)), SU(UU), LU(0), LU(jU.info.sampleRate < 65536 ? jU.info.sampleRate : 0), LU(0), pU ? [NU(1), NU(OU / 8), NU(jU.info.numberOfChannels * OU / 8)] : [NU(0), NU(0), NU(0)], NU(2)]
        }
        return hU(UU, eU, [ne(jU.track.source._codec, jU.muxer.isQuickTime)?.(jU) ?? null, Kj(jU)])
      },
      Aj = UU => {
        let jU;
        switch (UU.track.source._codec) {
          case "aac":
            jU = 64;
            break;
          case "mp3":
            jU = 107;
            break;
          case "vorbis":
            jU = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${UU.track.source._codec}`)
        }
        let eU = [...RU(jU), ...RU(21), ...cU(0), ...NU(UU.maxBitrate), ...NU(UU.avgBitrate)];
        if (UU.info.decoderConfig.description) {
          const jU = (0, KU.nd)(UU.info.decoderConfig.description);
          eU = [...eU, ...RU(5), ...YU(jU.byteLength), ...jU]
        }
        return eU = [...LU(1), ...RU(0), ...RU(4), ...YU(eU.length), ...eU, ...RU(6), ...RU(1), ...RU(2)], eU = [...RU(3), ...YU(eU.length), ...eU], VU("esds", 0, 0, eU)
      },
      lj = UU => hU("wave", void 0, [Jj(UU), Wj(UU), hU("\0\0\0\0")]),
      Jj = UU => hU("frma", [IU(ee(UU.track.source._codec, UU.info.decoderConfig.codec, UU.muxer.isQuickTime))]),
      Wj = UU => {
        const {
          littleEndian: jU
        } = (0, FU.O)(UU.track.source._codec);
        return hU("enda", [LU(+jU)])
      },
      aj = UU => {
        let jU = UU.info.numberOfChannels,
          eU = 3840,
          nU = UU.info.sampleRate,
          FU = 0,
          OU = 0,
          pU = new Uint8Array(0);
        const TU = UU.info.decoderConfig?.description;
        if (TU) {
          (0, KU.L)(TU.byteLength >= 18);
          const UU = (0, KU.nd)(TU),
            wU = (0, WU.nb)(UU);
          jU = wU.outputChannelCount, eU = wU.preSkip, nU = wU.inputSampleRate, FU = wU.outputGain, OU = wU.channelMappingFamily, wU.channelMappingTable && (pU = wU.channelMappingTable)
        }
        return hU("dOps", [RU(0), RU(jU), LU(eU), NU(nU), SU(FU), RU(OU), ...pU])
      },
      zj = UU => {
        const jU = UU.info.decoderConfig?.description;
        (0, KU.L)(jU);
        const eU = (0, KU.nd)(jU);
        return VU("dfLa", 0, 0, [...eU.subarray(4)])
      },
      fj = UU => {
        const {
          littleEndian: jU,
          sampleSize: eU
        } = (0, FU.O)(UU.track.source._codec);
        return VU("pcmC", 0, 0, [RU(+jU), RU(8 * eU)])
      },
      tj = UU => {
        (0, KU.L)(UU.info.primingPacket);
        const jU = (0, WU.db)(UU.info.primingPacket.data);
        if (!jU) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const eU = new Uint8Array(3),
          nU = new aU.d(eU);
        return nU.writeBits(2, jU.fscod), nU.writeBits(5, jU.bsid), nU.writeBits(3, jU.bsmod), nU.writeBits(3, jU.acmod), nU.writeBits(1, jU.lfeon), nU.writeBits(5, jU.bitRateCode), nU.writeBits(5, 0), hU("dac3", [...eU])
      },
      Hj = UU => {
        (0, KU.L)(UU.info.primingPacket);
        const jU = (0, WU.jb)(UU.info.primingPacket.data);
        if (!jU) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let eU = 16;
        for (const pU of jU.substreams) eU += 23, pU.numDepSub > 0 ? eU += 9 : eU += 1;
        const nU = Math.ceil(eU / 8),
          FU = new Uint8Array(nU),
          OU = new aU.d(FU);
        OU.writeBits(13, jU.dataRate), OU.writeBits(3, jU.substreams.length - 1);
        for (const pU of jU.substreams) OU.writeBits(2, pU.fscod), OU.writeBits(5, pU.bsid), OU.writeBits(1, 0), OU.writeBits(1, 0), OU.writeBits(3, pU.bsmod), OU.writeBits(3, pU.acmod), OU.writeBits(1, pU.lfeon), OU.writeBits(3, 0), OU.writeBits(4, pU.numDepSub), pU.numDepSub > 0 ? OU.writeBits(9, pU.chanLoc) : OU.writeBits(1, 0);
        return hU("dec3", [...FU])
      },
      Dj = UU => {
        (0, KU.L)(UU.info.primingPacket);
        const jU = (0, WU.fb)(UU.info.primingPacket.data);
        if (!jU) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return hU("ddts", [...(0, WU.s)(jU)])
      },
      Rj = (UU, jU) => hU(UU, [Array(6).fill(0), LU(1)], [Oe[jU.track.source._codec](jU), Kj(jU)]),
      Lj = UU => VU("stts", 0, 0, [NU(UU.timeToSampleTable.length), UU.timeToSampleTable.map((UU => [NU(UU.sampleCount), NU(UU.sampleDelta)]))]),
      Sj = UU => {
        if (UU.samples.every((UU => "key" === UU.type))) return null;
        const jU = [...UU.samples.entries()].filter((UU => {
          let [, jU] = UU;
          return "key" === jU.type
        }));
        return VU("stss", 0, 0, [NU(jU.length), jU.map((UU => {
          let [jU] = UU;
          return NU(jU + 1)
        }))])
      },
      cj = UU => VU("stsc", 0, 0, [NU(UU.compactlyCodedChunkTable.length), UU.compactlyCodedChunkTable.map((UU => [NU(UU.firstChunk), NU(UU.samplesPerChunk), NU(1)]))]),
      Nj = UU => {
        if ("audio" === UU.type && UU.info.requiresPcmTransformation) {
          const {
            sampleSize: jU
          } = (0, FU.O)(UU.track.source._codec);
          return VU("stsz", 0, 0, [NU(jU * UU.info.numberOfChannels), NU(UU.samples.reduce(((jU, eU) => jU + Ae(eU.duration, UU.timescale)), 0))])
        }
        return VU("stsz", 0, 0, [NU(0), NU(UU.samples.length), UU.samples.map((UU => NU(UU.size)))])
      },
      Xj = UU => UU.finalizedChunks.length > 0 && (0, KU.cc)(UU.finalizedChunks).offset >= 2 ** 32 ? VU("co64", 0, 0, [NU(UU.finalizedChunks.length), UU.finalizedChunks.map((UU => oU(UU.offset)))]) : VU("stco", 0, 0, [NU(UU.finalizedChunks.length), UU.finalizedChunks.map((UU => NU(UU.offset)))]),
      oj = UU => VU("ctts", 1, 0, [NU(UU.compositionTimeOffsetTable.length), UU.compositionTimeOffsetTable.map((UU => [NU(UU.sampleCount), XU(UU.sampleCompositionTimeOffset)]))]),
      Ej = UU => {
        let jU = 1 / 0,
          eU = -1 / 0,
          nU = 1 / 0,
          FU = -1 / 0;
        (0, KU.L)(UU.compositionTimeOffsetTable.length > 0), (0, KU.L)(UU.samples.length > 0);
        for (let pU = 0; pU < UU.compositionTimeOffsetTable.length; pU++) {
          const nU = UU.compositionTimeOffsetTable[pU];
          jU = Math.min(jU, nU.sampleCompositionTimeOffset), eU = Math.max(eU, nU.sampleCompositionTimeOffset)
        }
        for (let pU = 0; pU < UU.samples.length; pU++) {
          const jU = UU.samples[pU];
          nU = Math.min(nU, Ae(jU.timestamp, UU.timescale)), FU = Math.max(FU, Ae(jU.timestamp + jU.duration, UU.timescale))
        }
        const OU = Math.max(-jU, 0);
        return FU >= 2 ** 31 ? null : VU("cslg", 0, 0, [XU(OU), XU(jU), XU(eU), XU(nU), XU(FU)])
      },
      Bj = UU => hU("mvex", void 0, UU.map(Zj)),
      Zj = UU => VU("trex", 0, 0, [NU(UU.track.id), NU(1), NU(0), NU(0), NU(0)]),
      rj = (UU, jU) => hU("moof", void 0, [Yj(UU), ...jU.map(Gj)]),
      Yj = UU => VU("mfhd", 0, 0, [NU(UU)]),
      Ij = UU => {
        let jU = 0,
          eU = 0;
        const nU = "delta" === UU.type;
        return eU |= +nU, jU |= nU ? 1 : 2, jU << 24 | eU << 16
      },
      Gj = UU => hU("traf", void 0, [hj(UU), Vj(UU), yj(UU)]),
      hj = UU => {
        (0, KU.L)(UU.currentChunk);
        let jU = 0;
        jU |= 8, jU |= 16, jU |= 32, jU |= 131072;
        const eU = UU.currentChunk.samples[1] ?? UU.currentChunk.samples[0],
          nU = {
            duration: eU.timescaleUnitsToNextSample,
            size: eU.size,
            flags: Ij(eU)
          };
        return VU("tfhd", 0, 131128, [NU(UU.track.id), NU(nU.duration), NU(nU.size), NU(nU.flags)])
      },
      Vj = UU => ((0, KU.L)(UU.currentChunk), VU("tfdt", 1, 0, [oU(Ae(UU.currentChunk.startTimestamp, UU.timescale))])),
      yj = UU => {
        (0, KU.L)(UU.currentChunk);
        const jU = UU.currentChunk.samples.map((UU => UU.timescaleUnitsToNextSample)),
          eU = UU.currentChunk.samples.map((UU => UU.size)),
          nU = UU.currentChunk.samples.map(Ij),
          FU = UU.currentChunk.samples.map((jU => Ae(jU.timestamp - jU.decodeTimestamp, UU.timescale))),
          OU = new Set(jU),
          pU = new Set(eU),
          TU = new Set(nU),
          wU = new Set(FU),
          qU = 2 === TU.size && nU[0] !== nU[1],
          uU = OU.size > 1,
          AU = pU.size > 1,
          lU = !qU && TU.size > 1,
          JU = wU.size > 1 || [...wU].some((UU => 0 !== UU));
        let WU = 0;
        return WU |= 1, WU |= 4 * +qU, WU |= 256 * +uU, WU |= 512 * +AU, WU |= 1024 * +lU, WU |= 2048 * +JU, VU("trun", 1, WU, [NU(UU.currentChunk.samples.length), NU(UU.currentChunk.offset - UU.currentChunk.moofOffset || 0), qU ? NU(nU[0]) : [], UU.currentChunk.samples.map(((UU, OU) => [uU ? NU(jU[OU]) : [], AU ? NU(eU[OU]) : [], lU ? NU(nU[OU]) : [], JU ? XU(FU[OU]) : []]))])
      },
      ij = UU => VU("tfra", 1, 0, [NU(UU.track.id), NU(63), NU(UU.finalizedChunks.length), UU.finalizedChunks.map((jU => [oU(Ae(jU.samples[0].timestamp, UU.timescale)), oU(jU.moofOffset), NU(jU.trafIndex + 1), NU(1), NU(1)]))]),
      gj = () => VU("mfro", 0, 0, [NU(0)]),
      Qj = () => hU("vtte"),
      Cj = (UU, jU, eU, nU, FU) => hU("vttc", void 0, [null !== FU ? hU("vsid", [XU(FU)]) : null, null !== eU ? hU("iden", [...KU.dd.encode(eU)]) : null, null !== jU ? hU("ctim", [...KU.dd.encode((0, zU.d)(jU))]) : null, null !== nU ? hU("sttg", [...KU.dd.encode(nU)]) : null, hU("payl", [...KU.dd.encode(UU)])]),
      mj = UU => hU("vtta", [...KU.dd.encode(UU)]),
      kj = UU => {
        const jU = [],
          eU = UU.format._options.metadataFormat ?? "auto",
          nU = UU.output._metadataTags;
        if ("mdir" === eU || "auto" === eU && !UU.isQuickTime) {
          const UU = vj(nU);
          UU && jU.push(UU)
        } else if ("mdta" === eU) {
          const UU = Pj(nU);
          UU && jU.push(UU)
        } else("udta" === eU || "auto" === eU && UU.isQuickTime) && sj(jU, UU.output._metadataTags);
        return 0 === jU.length ? null : hU("udta", void 0, jU)
      },
      sj = (UU, jU) => {
        for (const {
            key: eU,
            value: nU
          }
          of(0, KU.ac)(jU)) switch (eU) {
          case "title":
            UU.push(bj("\xa9nam", nU));
            break;
          case "description":
            UU.push(bj("\xa9des", nU));
            break;
          case "artist":
            UU.push(bj("\xa9ART", nU));
            break;
          case "album":
            UU.push(bj("\xa9alb", nU));
            break;
          case "albumArtist":
            UU.push(bj("albr", nU));
            break;
          case "genre":
            UU.push(bj("\xa9gen", nU));
            break;
          case "date":
            UU.push(bj("\xa9day", nU.toISOString().slice(0, 10)));
            break;
          case "comment":
            UU.push(bj("\xa9cmt", nU));
            break;
          case "lyrics":
            UU.push(bj("\xa9lyr", nU));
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
            (0, KU.J)(eU)
        }
        if (jU.raw)
          for (const eU in jU.raw) {
            const nU = jU.raw[eU];
            null == nU || 4 !== eU.length || UU.some((UU => UU.type === eU)) || ("string" === typeof nU ? UU.push(bj(eU, nU)) : nU instanceof Uint8Array && UU.push(hU(eU, Array.from(nU))))
          }
      },
      bj = (UU, jU) => {
        const eU = KU.dd.encode(jU);
        return hU(UU, [LU(eU.length), LU(pe("und")), Array.from(eU)])
      },
      Mj = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      xj = (UU, jU) => {
        const eU = [];
        for (const {
            key: nU,
            value: FU
          }
          of(0, KU.ac)(UU)) switch (nU) {
          case "title":
            eU.push({
              key: jU ? "title" : "\xa9nam",
              value: dj(FU)
            });
            break;
          case "description":
            eU.push({
              key: jU ? "description" : "\xa9des",
              value: dj(FU)
            });
            break;
          case "artist":
            eU.push({
              key: jU ? "artist" : "\xa9ART",
              value: dj(FU)
            });
            break;
          case "album":
            eU.push({
              key: jU ? "album" : "\xa9alb",
              value: dj(FU)
            });
            break;
          case "albumArtist":
            eU.push({
              key: jU ? "album_artist" : "aART",
              value: dj(FU)
            });
            break;
          case "comment":
            eU.push({
              key: jU ? "comment" : "\xa9cmt",
              value: dj(FU)
            });
            break;
          case "genre":
            eU.push({
              key: jU ? "genre" : "\xa9gen",
              value: dj(FU)
            });
            break;
          case "beatsPerMinute":
            jU || eU.push({
              key: "tmpo",
              value: hU("data", [NU(21), NU(0), LU(FU)])
            });
            break;
          case "lyrics":
            eU.push({
              key: jU ? "lyrics" : "\xa9lyr",
              value: dj(FU)
            });
            break;
          case "date":
            eU.push({
              key: jU ? "date" : "\xa9day",
              value: dj(FU.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const UU of FU) "coverFront" === UU.kind && eU.push({
              key: "covr",
              value: hU("data", [NU(Mj[UU.mimeType] ?? 0), NU(0), Array.from(UU.data)])
            });
            break;
          case "trackNumber":
            if (jU) {
              const jU = void 0 !== UU.tracksTotal ? `${FU}/${UU.tracksTotal}` : FU.toString();
              eU.push({
                key: "track",
                value: dj(jU)
              })
            } else eU.push({
              key: "trkn",
              value: hU("data", [NU(0), NU(0), LU(0), LU(FU), LU(UU.tracksTotal ?? 0), LU(0)])
            });
            break;
          case "discNumber":
            jU || eU.push({
              key: "disc",
              value: hU("data", [NU(0), NU(0), LU(0), LU(FU), LU(UU.discsTotal ?? 0), LU(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, KU.J)(nU)
        }
        if (UU.raw)
          for (const nU in UU.raw) {
            const FU = UU.raw[nU];
            null == FU || !jU && 4 !== nU.length || eU.some((UU => UU.key === nU)) || ("string" === typeof FU ? eU.push({
              key: nU,
              value: dj(FU)
            }) : FU instanceof Uint8Array ? eU.push({
              key: nU,
              value: hU("data", [NU(0), NU(0), Array.from(FU)])
            }) : FU instanceof lU.j && eU.push({
              key: nU,
              value: hU("data", [NU(Mj[FU.mimeType] ?? 0), NU(0), Array.from(FU.data)])
            }))
          }
        return eU
      },
      vj = UU => {
        const jU = xj(UU, !1);
        return 0 === jU.length ? null : VU("meta", 0, 0, void 0, [PU(!1, "mdir", "", "appl"), hU("ilst", void 0, jU.map((UU => hU(UU.key, void 0, [UU.value]))))])
      },
      Pj = UU => {
        const jU = xj(UU, !0);
        return 0 === jU.length ? null : hU("meta", void 0, [PU(!1, "mdta", ""), VU("keys", 0, 0, [NU(jU.length)], jU.map((UU => hU("mdta", [...KU.dd.encode(UU.key)])))), hU("ilst", void 0, jU.map(((UU, jU) => {
          const eU = String.fromCharCode(...NU(jU + 1));
          return hU(eU, void 0, [UU.value])
        })))])
      },
      dj = UU => hU("data", [NU(1), NU(0), ...KU.dd.encode(UU)]),
      Ue = (UU, jU) => {
        switch (UU) {
          case "avc":
            return jU.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return jU
        }
      },
      je = {
        avc: UU => UU.info.decoderConfig && hU("avcC", [...(0, KU.nd)(UU.info.decoderConfig.description)]),
        hevc: UU => UU.info.decoderConfig && hU("hvcC", [...(0, KU.nd)(UU.info.decoderConfig.description)]),
        vp8: qj,
        vp9: qj,
        av1: UU => hU("av1C", (0, FU.D)(UU.info.decoderConfig.codec)),
        prores: null
      },
      ee = (UU, jU, eU) => {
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
            return jU
        }
        if (eU) switch (UU) {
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
      ne = (UU, jU) => {
        switch (UU) {
          case "aac":
          case "mp3":
          case "vorbis":
            return Aj;
          case "opus":
            return aj;
          case "flac":
            return zj;
          case "ac3":
            return tj;
          case "eac3":
            return Hj;
          case "dts":
            return Dj
        }
        if (jU) switch (UU) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return lj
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
            return fj
        }
        return null
      },
      Fe = {
        webvtt: "wvtt"
      },
      Oe = {
        webvtt: UU => hU("vttC", [...KU.dd.encode(UU.info.config.description)])
      },
      pe = UU => {
        (0, KU.L)(3 === UU.length);
        let jU = 0;
        for (let eU = 0; eU < 3; eU++) jU <<= 5, jU += UU.charCodeAt(eU) - 96;
        return jU
      };
    var Ke = eU(43023),
      Te = eU(43027);
    const we = UU => {
        const jU = UU.filePos,
          eU = qU(UU, 9),
          nU = new aU.d(eU);
        if (4095 !== nU.readBits(12)) return null;
        nU.skipBits(1);
        if (0 !== nU.readBits(2)) return null;
        const FU = nU.readBits(1),
          OU = nU.readBits(2) + 1,
          pU = nU.readBits(4);
        if (15 === pU) return null;
        nU.skipBits(1);
        const KU = nU.readBits(3);
        if (0 === KU) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        nU.skipBits(1), nU.skipBits(1), nU.skipBits(1), nU.skipBits(1);
        const TU = nU.readBits(13);
        nU.skipBits(11);
        const wU = nU.readBits(2) + 1;
        if (1 !== wU) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let uU = null;
        return 1 === FU ? UU.filePos -= 2 : uU = nU.readBits(16), {
          objectType: OU,
          samplingFrequencyIndex: pU,
          channelConfiguration: KU,
          frameLength: TU,
          numberOfAacFrames: wU,
          crcCheck: uU,
          startPos: jU
        }
      },
      qe = 57600,
      ue = UU => {
        const jU = {},
          eU = UU.track;
        return void 0 !== eU.metadata.name && (jU.name = eU.metadata.name), jU
      },
      Ae = function(UU, jU) {
        const eU = UU * jU;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(eU) : eU
      },
      le = UU => {
        if (0 === UU.samples.length) return 0;
        let jU = 1 / 0,
          eU = -1 / 0;
        for (let nU = 0; nU < UU.samples.length; nU++) {
          const FU = UU.samples[nU];
          FU.timestamp < jU && (jU = FU.timestamp), FU.timestamp + FU.duration > eU && (eU = FU.timestamp + FU.duration)
        }
        return jU === 1 / 0 ? 0 : eU - jU
      };
    class Je extends JU {
      constructor(UU, jU) {
        super(UU), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new Te.b, this.auxWriter = new Ke.c(this.auxTarget, !1), this.auxBoxWriter = new tU(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, KU.wc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = jU, this.formatOptions = {
          ...jU._options
        }, this.isQuickTime = jU instanceof he, this.isCmaf = jU instanceof Ge, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (jU instanceof Ge ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const UU = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((UU => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : UU instanceof Te.b)), this.boxWriter = new tU(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof Te.b && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const UU = await this.output._getInitTarget(),
            jU = new Ke.c(UU, !0);
          jU.start(), this.initWriter = jU, this.initBoxWriter = new tU(jU)
        }
        const jU = this.output.tracks.some((UU => UU.isVideoTrack() && "avc" === UU.source._codec));
        {
          const UU = this.initBoxWriter ?? this.boxWriter;
          if ((0, KU.L)(UU), this.formatOptions.onFtyp && UU.writer.startTrackingWrites(), UU.writeBox((UU => {
              const jU = 512;
              return UU.isQuickTime ? hU("ftyp", [IU("qt  "), NU(jU), IU("qt  ")]) : UU.fragmented ? UU.cmaf ? hU("ftyp", [IU("iso5"), NU(jU), IU("iso5"), IU("iso6"), IU("mp41"), IU("cmfc"), IU("dash")]) : hU("ftyp", [IU("iso5"), NU(jU), IU("iso5"), IU("iso6"), IU("mp41")]) : hU("ftyp", [IU("isom"), NU(jU), IU("isom"), UU.holdsAvc ? IU("avc1") : [], IU("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: jU,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: jU,
              start: eU
            } = UU.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(jU, eU)
          }
          this.ftypSize = UU.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const eU of this.output.tracks)
            if (void 0 === eU.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, KU.L)(this.writer), (0, KU.L)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = gU(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const eU of this.output.tracks) eU.isVideoTrack() && eU.metadata.decoderConfig ? this.getVideoTrackData(eU, eU.metadata.primingPacket ?? null, {
          decoderConfig: eU.metadata.decoderConfig
        }) : eU.isAudioTrack() && eU.metadata.decoderConfig && this.getAudioTrackData(eU, eU.metadata.primingPacket ?? null, {
          decoderConfig: eU.metadata.decoderConfig
        });
        UU()
      }
      allTracksAreKnown() {
        for (const UU of this.output.tracks)
          if (!UU.source._closed && !this.trackDatas.some((jU => jU.track === UU))) return !1;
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
          let jU = (UU.hasVideo ? "video/" : UU.hasAudio ? "audio/" : "application/") + (UU.isQuickTime ? "quicktime" : "mp4");
          UU.codecStrings.length > 0 && (jU += `; codecs="${[...new Set(UU.codecStrings)].join(", ")}"`);
          return jU
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((UU => "video" === UU.type)),
          hasAudio: this.trackDatas.some((UU => "audio" === UU.type)),
          codecStrings: UU
        })
      }
      getVideoTrackData(UU, jU, eU) {
        const nU = this.trackDatas.find((jU => jU.track === UU));
        if (nU) return nU;
        (0, FU.Y)(eU, UU.source._codec), (0, KU.L)(eU), (0, KU.L)(eU.decoderConfig);
        const OU = {
          ...eU.decoderConfig
        };
        (0, KU.L)(void 0 !== OU.codedWidth), (0, KU.L)(void 0 !== OU.codedHeight);
        let pU = !1;
        if ("avc" !== UU.source._codec || OU.description) {
          if ("hevc" === UU.source._codec && !OU.description) {
            if (!jU) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const UU = (0, WU.S)(jU.data);
            if (!UU) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            OU.description = (0, WU.ub)(UU), pU = !0
          }
        } else {
          if (!jU) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const UU = (0, WU.N)(jU.data);
          if (!UU) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          OU.description = (0, WU.sb)(UU), pU = !0
        }
        const TU = (0, KU.gb)(1 / (UU.metadata.frameRate ?? qe), 1e6).den,
          wU = OU.displayAspectWidth,
          qU = OU.displayAspectHeight,
          uU = void 0 === wU || void 0 === qU ? {
            num: 1,
            den: 1
          } : (0, KU._c)({
            num: wU * OU.codedHeight,
            den: qU * OU.codedWidth
          }),
          AU = "ap4h" === OU.codec || "ap4x" === OU.codec,
          lU = {
            muxer: this,
            track: UU,
            type: "video",
            info: {
              width: OU.codedWidth,
              height: OU.codedHeight,
              pixelAspectRatio: uU,
              decoderConfig: OU,
              requiresAnnexBTransformation: pU,
              hasAlphaChannel: AU
            },
            timescale: TU,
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
        return this.trackDatas.push(lU), this.trackDatas.sort(((UU, jU) => UU.track.id - jU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), lU
      }
      getAudioTrackData(UU, jU, eU) {
        const OU = this.trackDatas.find((jU => jU.track === UU));
        if (OU) return OU;
        (0, FU.S)(eU, UU.source._codec), (0, KU.L)(eU), (0, KU.L)(eU.decoderConfig);
        const pU = {
          ...eU.decoderConfig
        };
        let wU = !1;
        if ("aac" === UU.source._codec && !pU.description) {
          if (!jU) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const UU = we(TU.tempFromBytes(jU.data));
          if (!UU) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const eU = nU.g[UU.samplingFrequencyIndex],
            FU = nU.c[UU.channelConfiguration];
          if (void 0 === eU || void 0 === FU) throw new Error("Invalid ADTS frame header.");
          pU.description = (0, nU.j)({
            objectType: UU.objectType,
            outputSampleRate: eU,
            outputNumberOfChannels: FU
          }), wU = !0
        }
        if (!jU) {
          if ("ac3" === UU.source._codec || "eac3" === UU.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === UU.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const qU = {
          muxer: this,
          track: UU,
          type: "audio",
          info: {
            numberOfChannels: eU.decoderConfig.numberOfChannels,
            sampleRate: eU.decoderConfig.sampleRate,
            decoderConfig: pU,
            requiresPcmTransformation: !this.isFragmented && FU.o.includes(UU.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: wU,
            primingPacket: jU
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
        return this.trackDatas.push(qU), this.trackDatas.sort(((UU, jU) => UU.track.id - jU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), qU
      }
      getSubtitleTrackData(UU, jU) {
        const eU = this.trackDatas.find((jU => jU.track === UU));
        if (eU) return eU;
        (0, FU.U)(jU), (0, KU.L)(jU), (0, KU.L)(jU.config);
        const nU = {
          muxer: this,
          track: UU,
          type: "subtitle",
          info: {
            config: jU.config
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
        return this.trackDatas.push(nU), this.trackDatas.sort(((UU, jU) => UU.track.id - jU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), nU
      }
      async addEncodedVideoPacket(UU, jU, eU) {
        const nU = await this.mutex.acquire();
        try {
          const nU = this.getVideoTrackData(UU, jU, eU);
          let FU = jU.data;
          if (nU.info.requiresAnnexBTransformation) {
            const UU = [...(0, WU.$)(FU)].map((UU => FU.subarray(UU.offset, UU.offset + UU.length)));
            if (0 === UU.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            FU = (0, WU.z)(UU, 4)
          }
          this.validateTimestamp(nU.track, jU.timestamp, "key" === jU.type);
          const OU = this.createSampleForTrack(nU, FU, jU.timestamp, jU.duration, jU.type);
          await this.registerSample(nU, OU)
        } finally {
          nU()
        }
      }
      async addEncodedAudioPacket(UU, jU, eU) {
        const nU = await this.mutex.acquire();
        try {
          const nU = this.getAudioTrackData(UU, jU, eU);
          let OU = jU.data;
          if (nU.info.requiresAdtsStripping) {
            const UU = we(TU.tempFromBytes(OU));
            if (!UU) throw new Error("Expected ADTS frame, didn't get one.");
            const jU = null === UU.crcCheck ? 7 : 9;
            OU = OU.subarray(jU)
          }
          this.validateTimestamp(nU.track, jU.timestamp, "key" === jU.type);
          let pU = jU.timestamp,
            KU = jU.duration;
          if (nU.info.requiresPcmTransformation) {
            const UU = (0, FU.O)(nU.info.decoderConfig.codec).sampleSize * nU.info.numberOfChannels;
            if (KU = OU.byteLength / UU / nU.info.sampleRate, null !== nU.info.expectedNextPcmPacketTimestamp) {
              const UU = pU - nU.info.expectedNextPcmPacketTimestamp;
              if (UU < .01) pU = nU.info.expectedNextPcmPacketTimestamp;
              else {
                const jU = await this.padWithSilence(nU, nU.info.expectedNextPcmPacketTimestamp, UU);
                pU = nU.info.expectedNextPcmPacketTimestamp + jU
              }
            }
            nU.info.expectedNextPcmPacketTimestamp = pU + KU
          }
          const wU = this.createSampleForTrack(nU, OU, pU, KU, jU.type);
          await this.registerSample(nU, wU)
        } finally {
          nU()
        }
      }
      async padWithSilence(UU, jU, eU) {
        const nU = Ae(eU, UU.timescale);
        if (eU = nU / UU.timescale, nU > 0) {
          const {
            sampleSize: OU,
            silentValue: pU
          } = (0, FU.O)(UU.info.decoderConfig.codec), KU = nU * UU.info.numberOfChannels, TU = new Uint8Array(OU * KU).fill(pU), wU = this.createSampleForTrack(UU, new Uint8Array(TU.buffer), jU, eU, "key");
          await this.registerSample(UU, wU)
        }
        return eU
      }
      async addSubtitleCue(UU, jU, eU) {
        const nU = await this.mutex.acquire();
        try {
          const nU = this.getSubtitleTrackData(UU, eU);
          this.validateTimestamp(nU.track, jU.timestamp, !0), "webvtt" === UU.source._codec && (nU.cueQueue.push(jU), await this.processWebVTTCues(nU, jU.timestamp))
        } finally {
          nU()
        }
      }
      async processWebVTTCues(UU, jU) {
        for (; UU.cueQueue.length > 0;) {
          UU.lastCueEndTimestamp ??= Math.min(0, UU.cueQueue[0].timestamp);
          const eU = new Set([]);
          for (const wU of UU.cueQueue)(0, KU.L)(wU.timestamp <= jU), (0, KU.L)(UU.lastCueEndTimestamp <= wU.timestamp + wU.duration), eU.add(Math.max(wU.timestamp, UU.lastCueEndTimestamp)), eU.add(wU.timestamp + wU.duration);
          const nU = [...eU].sort(((UU, jU) => UU - jU)),
            FU = nU[0],
            OU = nU[1] ?? FU;
          if (jU < OU) break;
          if (UU.lastCueEndTimestamp < FU) {
            this.auxWriter.seek(0);
            const jU = Qj();
            this.auxBoxWriter.writeBox(jU);
            const eU = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              nU = this.createSampleForTrack(UU, eU, UU.lastCueEndTimestamp, FU - UU.lastCueEndTimestamp, "key");
            await this.registerSample(UU, nU), UU.lastCueEndTimestamp = FU
          }
          this.auxWriter.seek(0);
          for (let jU = 0; jU < UU.cueQueue.length; jU++) {
            const eU = UU.cueQueue[jU];
            if (eU.timestamp >= OU) break;
            zU.e.lastIndex = 0;
            const nU = zU.e.test(eU.text),
              pU = eU.timestamp + eU.duration;
            let KU = UU.cueToSourceId.get(eU);
            if (void 0 === KU && OU < pU && (KU = UU.nextSourceId++, UU.cueToSourceId.set(eU, KU)), eU.notes) {
              const UU = mj(eU.notes);
              this.auxBoxWriter.writeBox(UU)
            }
            const TU = Cj(eU.text, nU ? FU : null, eU.identifier ?? null, eU.settings ?? null, KU ?? null);
            this.auxBoxWriter.writeBox(TU), pU === OU && UU.cueQueue.splice(jU--, 1)
          }
          const pU = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            TU = this.createSampleForTrack(UU, pU, FU, OU - FU, "key");
          await this.registerSample(UU, TU), UU.lastCueEndTimestamp = OU
        }
      }
      createSampleForTrack(UU, jU, eU, nU, FU) {
        return {
          timestamp: eU,
          decodeTimestamp: eU,
          duration: nU,
          data: jU,
          size: jU.byteLength,
          type: FU,
          timescaleUnitsToNextSample: Ae(nU, UU.timescale)
        }
      }
      processTimestamps(UU, jU) {
        if (0 === UU.timestampProcessingQueue.length) return;
        if ("audio" === UU.type && UU.info.requiresPcmTransformation) {
          (0, KU.L)(!this.isFragmented), UU.startTimestampOffset ??= UU.timestampProcessingQueue[0].timestamp;
          let jU = 0;
          for (let eU = 0; eU < UU.timestampProcessingQueue.length; eU++) {
            const nU = UU.timestampProcessingQueue[eU];
            jU += Ae(nU.duration, UU.timescale)
          }
          if (0 === UU.timeToSampleTable.length) UU.timeToSampleTable.push({
            sampleCount: jU,
            sampleDelta: 1
          });
          else {
            (0, KU.cc)(UU.timeToSampleTable).sampleCount += jU
          }
          return void(UU.timestampProcessingQueue.length = 0)
        }
        const eU = UU.timestampProcessingQueue.map((UU => UU.timestamp)).sort(((UU, jU) => UU - jU));
        this.isFragmented ? UU.startTimestampOffset ??= Math.min(eU[0], 0) : UU.startTimestampOffset ??= eU[0];
        for (let nU = 0; nU < UU.timestampProcessingQueue.length; nU++) {
          const jU = UU.timestampProcessingQueue[nU];
          jU.decodeTimestamp = eU[nU];
          const FU = Ae(jU.timestamp - jU.decodeTimestamp, UU.timescale),
            OU = Ae(jU.duration, UU.timescale);
          if (null !== UU.lastTimescaleUnits) {
            (0, KU.L)(UU.lastSample);
            const eU = Ae(jU.decodeTimestamp, UU.timescale, !1),
              nU = Math.round(eU - UU.lastTimescaleUnits);
            if ((0, KU.L)(nU >= 0), UU.lastTimescaleUnits += nU, UU.lastSample.timescaleUnitsToNextSample = nU, !this.isFragmented) {
              let jU = (0, KU.cc)(UU.timeToSampleTable);
              if ((0, KU.L)(jU), 1 === jU.sampleCount) {
                jU.sampleDelta = nU;
                const eU = UU.timeToSampleTable[UU.timeToSampleTable.length - 2];
                eU && eU.sampleDelta === nU && (eU.sampleCount++, UU.timeToSampleTable.pop(), jU = eU)
              } else jU.sampleDelta !== nU && (jU.sampleCount--, UU.timeToSampleTable.push(jU = {
                sampleCount: 1,
                sampleDelta: nU
              }));
              jU.sampleDelta === OU ? jU.sampleCount++ : UU.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: OU
              });
              const eU = (0, KU.cc)(UU.compositionTimeOffsetTable);
              (0, KU.L)(eU), eU.sampleCompositionTimeOffset === FU ? eU.sampleCount++ : UU.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: FU
              })
            }
          } else UU.lastTimescaleUnits = Ae(jU.decodeTimestamp, UU.timescale, !1), this.isFragmented || (UU.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: OU
          }), UU.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: FU
          }));
          UU.lastSample = jU
        }
        if (UU.timestampProcessingQueue.length = 0, (0, KU.L)(UU.lastSample), (0, KU.L)(null !== UU.lastTimescaleUnits), void 0 !== jU && 0 === UU.lastSample.timescaleUnitsToNextSample) {
          (0, KU.L)("key" === jU.type);
          const eU = Ae(jU.timestamp, UU.timescale, !1),
            nU = Math.round(eU - UU.lastTimescaleUnits);
          UU.lastSample.timescaleUnitsToNextSample = nU
        }
      }
      async registerSample(UU, jU) {
        "key" === jU.type && this.processTimestamps(UU, jU), UU.timestampProcessingQueue.push(jU), this.isFragmented ? (UU.sampleQueue.push(jU), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(UU, jU) : await this.addSampleToTrack(UU, jU)
      }
      async addSampleToTrack(UU, jU) {
        if (!this.isFragmented && (UU.samples.push(jU), "reserve" === this.fastStart)) {
          const jU = UU.track.metadata.maximumPacketCount;
          if ((0, KU.L)(void 0 !== jU), UU.samples.length > jU) throw new Error(`Track #${UU.track.id} has already reached the maximum packet count (${jU}). Either add less packets or increase the maximum packet count.`)
        }
        let eU = !1;
        if (UU.currentChunk) {
          UU.currentChunk.startTimestamp = Math.min(UU.currentChunk.startTimestamp, jU.timestamp);
          const nU = jU.timestamp - UU.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const FU = this.trackDatas.every((eU => {
              if (UU === eU) return "key" === jU.type;
              const nU = eU.sampleQueue[0];
              return nU ? "key" === nU.type : eU.closed
            }));
            nU >= this.minimumFragmentDuration && FU && jU.timestamp > this.maxWrittenTimestamp && (eU = !0, await this.finalizeFragment())
          } else eU = nU >= .5
        } else eU = !0;
        eU && (UU.currentChunk && await this.finalizeCurrentChunk(UU), UU.currentChunk = {
          startTimestamp: jU.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, KU.L)(UU.currentChunk), UU.currentChunk.samples.push(jU), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, jU.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, jU.timestamp + jU.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, jU.timestamp))
      }
      async finalizeCurrentChunk(UU) {
        if ((0, KU.L)(!this.isFragmented), (0, KU.L)(this.writer), !UU.currentChunk) return;
        UU.finalizedChunks.push(UU.currentChunk), this.finalizedChunks.push(UU.currentChunk);
        let jU = UU.currentChunk.samples.length;
        if ("audio" === UU.type && UU.info.requiresPcmTransformation && (jU = UU.currentChunk.samples.reduce(((jU, eU) => jU + Ae(eU.duration, UU.timescale)), 0)), 0 !== UU.compactlyCodedChunkTable.length && (0, KU.cc)(UU.compactlyCodedChunkTable).samplesPerChunk === jU || UU.compactlyCodedChunkTable.push({
            firstChunk: UU.finalizedChunks.length,
            samplesPerChunk: jU
          }), "in-memory" !== this.fastStart) {
          UU.currentChunk.offset = this.writer.getPos();
          for (const jU of UU.currentChunk.samples)(0, KU.L)(jU.data), this.writer.write(jU.data), jU.data = null;
          await this.writer.flush()
        } else UU.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, KU.L)(this.isFragmented), UU || this.allTracksAreKnown()) UU: for (;;) {
          let jU = null,
            eU = 1 / 0;
          for (const FU of this.trackDatas) {
            if (!UU && 0 === FU.sampleQueue.length && !FU.closed) break UU;
            FU.sampleQueue.length > 0 && FU.sampleQueue[0].timestamp < eU && (jU = FU, eU = FU.sampleQueue[0].timestamp)
          }
          if (!jU) break;
          const nU = jU.sampleQueue.shift();
          await this.addSampleToTrack(jU, nU)
        }
      }
      async finalizeFragment() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, KU.L)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const UU = this.initBoxWriter ?? this.boxWriter;
          (0, KU.L)(UU), this.formatOptions.onMoov && UU.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const jU = QU(this);
          if (UU.writeBox(jU), this.formatOptions.onMoov) {
            const {
              data: jU,
              start: eU
            } = UU.writer.stopTrackingWrites();
            this.formatOptions.onMoov(jU, eU)
          }
          if (this.isCmaf) {
            (0, KU.L)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new tU(this.writer);
            const UU = this.boxWriter.measureBox(yU()),
              jU = this.boxWriter.measureBox(iU(this, 0));
            this.segmentHeaderSize = UU + jU, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, KU.L)(this.writer), (0, KU.L)(this.boxWriter);
        const jU = this.trackDatas.filter((UU => UU.currentChunk));
        if (0 === jU.length) return void(UU && await this.writer.flush());
        const eU = this.nextFragmentNumber++,
          nU = rj(eU, jU),
          FU = this.writer.getPos(),
          OU = FU + this.boxWriter.measureBox(nU);
        let pU = OU + 8,
          TU = 1 / 0;
        for (let lU = 0; lU < jU.length; lU++) {
          const UU = jU[lU];
          (0, KU.L)(UU.currentChunk), (0, KU.L)(null !== UU.startTimestampOffset), UU.currentChunk.offset = pU, UU.currentChunk.moofOffset = FU, UU.currentChunk.trafIndex = lU, UU.currentChunk.startTimestamp -= UU.startTimestampOffset;
          for (const jU of UU.currentChunk.samples) pU += jU.size, jU.timestamp -= UU.startTimestampOffset, jU.decodeTimestamp -= UU.startTimestampOffset;
          TU = Math.min(TU, UU.currentChunk.startTimestamp)
        }
        const wU = pU - OU,
          qU = wU >= 2 ** 32;
        if (qU)
          for (const KU of jU) KU.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const uU = rj(eU, jU);
        if (this.boxWriter.writeBox(uU), this.formatOptions.onMoof) {
          const {
            data: UU,
            start: jU
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(UU, jU, TU)
        }(0, KU.L)(this.writer.getPos() === OU), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const AU = gU(qU);
        AU.size = wU, this.boxWriter.writeBox(AU), this.writer.seek(OU + (qU ? 16 : 8));
        for (const KU of jU)
          for (const UU of KU.currentChunk.samples) this.writer.write(UU.data), UU.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: UU,
            start: jU
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(UU, jU)
        }
        for (const KU of jU) KU.finalizedChunks.push(KU.currentChunk), this.finalizedChunks.push(KU.currentChunk), KU.currentChunk = null;
        UU && await this.writer.flush()
      }
      async registerSampleFastStartReserve(UU, jU) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(UU, jU)) : UU.sampleQueue.push(jU)
      }
      async createFastStartReserveMdat() {
        (0, KU.L)(this.writer), (0, KU.L)(this.boxWriter), this.ensureOneEnabledTrack();
        const UU = QU(this),
          jU = this.boxWriter.measureBox(UU) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, KU.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize + jU), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = gU(!0), this.boxWriter.writeBox(this.mdat);
        for (const eU of this.trackDatas) {
          for (const UU of eU.sampleQueue) await this.addSampleToTrack(eU, UU);
          eU.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, KU.L)("reserve" === this.fastStart);
        let UU = 0;
        for (const jU of this.trackDatas) {
          const eU = jU.track.metadata.maximumPacketCount;
          (0, KU.L)(void 0 !== eU), UU += 8 * Math.ceil(2 / 3 * eU), UU += 4 * eU, UU += 8 * Math.ceil(2 / 3 * eU), UU += 12 * Math.ceil(2 / 3 * eU), UU += 4 * eU, UU += 8 * eU
        }
        return UU
      }
      async onTrackClose(UU) {
        const jU = await this.mutex.acquire(),
          eU = this.trackDatas.find((jU => jU.track === UU));
        eU && (eU.closed = !0, "subtitle" === eU.type && "webvtt" === UU.source._codec && await this.processWebVTTCues(eU, 1 / 0), this.processTimestamps(eU)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), jU()
      }
      ensureOneEnabledTrack() {
        for (const UU of ["video", "audio", "subtitle"]) {
          const jU = this.trackDatas.filter((jU => jU.type === UU));
          if (0 === jU.length) continue;
          if (!jU.some((UU => !1 !== UU.track.metadata.disposition?.default))) {
            const UU = jU[0];
            UU.track.metadata.disposition = {
              ...UU.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, KU.L)(this.isFragmented);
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
        for (const eU of this.trackDatas) eU.closed = !0, "subtitle" === eU.type && "webvtt" === eU.track.source._codec && await this.processWebVTTCues(eU, 1 / 0), this.processTimestamps(eU);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const eU of this.trackDatas) {
            await this.finalizeCurrentChunk(eU);
            const UU = le(eU);
            if (UU > 0) {
              let jU = 0;
              for (const UU of eU.samples) jU += UU.size;
              eU.avgBitrate = Math.round(8 * jU / UU)
            } else eU.avgBitrate = 0;
            let jU = 0,
              nU = 0,
              FU = 0;
            for (let OU = 0; OU < eU.samples.length; OU++) {
              const UU = eU.samples[OU];
              for (nU += UU.size; UU.decodeTimestamp - eU.samples[jU].decodeTimestamp >= 1;) nU -= eU.samples[jU].size, jU++;
              FU = Math.max(FU, nU)
            }
            if (eU.maxBitrate = 8 * FU, null !== eU.startTimestampOffset)
              for (let OU = 0; OU < eU.samples.length; OU++) {
                const UU = eU.samples[OU];
                UU.timestamp -= eU.startTimestampOffset, UU.decodeTimestamp -= eU.startTimestampOffset
              }
          }
        if ((0, KU.L)(this.writer), (0, KU.L)(this.boxWriter), "in-memory" === this.fastStart) {
          let UU;
          this.mdat = gU(!1);
          for (let eU = 0; eU < 2; eU++) {
            const jU = QU(this),
              eU = this.boxWriter.measureBox(jU);
            UU = this.boxWriter.measureBox(this.mdat);
            let nU = this.writer.getPos() + eU + UU;
            for (const FU of this.finalizedChunks) {
              FU.offset = nU;
              for (const {
                  data: jU
                }
                of FU.samples)(0, KU.L)(jU), nU += jU.byteLength, UU += jU.byteLength
            }
            if (nU < 2 ** 32) break;
            UU >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const jU = QU(this);
          if (this.boxWriter.writeBox(jU), this.formatOptions.onMoov) {
            const {
              data: UU,
              start: jU
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(UU, jU)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = UU, this.boxWriter.writeBox(this.mdat);
          for (const eU of this.finalizedChunks)
            for (const UU of eU.samples)(0, KU.L)(UU.data), this.writer.write(UU.data), UU.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: UU,
              start: jU
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(UU, jU)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const UU = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(yU()), this.boxWriter.writeBox(iU(this, UU))
          } else {
            const UU = this.writer.getPos(),
              eU = (jU = this.trackDatas, hU("mfra", void 0, [...jU.map(ij), gj()]));
            this.boxWriter.writeBox(eU);
            const nU = this.writer.getPos() - UU;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(nU)
          }
        else {
          (0, KU.L)(this.mdat);
          const UU = this.boxWriter.offsets.get(this.mdat);
          (0, KU.L)(void 0 !== UU);
          const jU = this.writer.getPos() - UU;
          if (this.mdat.size = jU, this.mdat.largeSize = jU >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: UU,
              start: jU
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(UU, jU)
          }
          const eU = QU(this);
          if ("reserve" === this.fastStart) {
            (0, KU.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(eU);
            const UU = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: UU
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(eU);
          if (this.formatOptions.onMoov) {
            const {
              data: UU,
              start: jU
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(UU, jU)
          }
        }
        var jU;
        UU()
      }
    }
    class We {
      constructor(UU) {
        this.value = UU
      }
    }
    class ae {
      constructor(UU) {
        this.value = UU
      }
    }
    class ze {
      constructor(UU) {
        this.value = UU
      }
    }
    class fe {
      constructor(UU) {
        this.value = UU
      }
    }
    var te;
    ! function(UU) {
      UU[UU.EBML = 440786851] = "EBML", UU[UU.EBMLVersion = 17030] = "EBMLVersion", UU[UU.EBMLReadVersion = 17143] = "EBMLReadVersion", UU[UU.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", UU[UU.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", UU[UU.DocType = 17026] = "DocType", UU[UU.DocTypeVersion = 17031] = "DocTypeVersion", UU[UU.DocTypeReadVersion = 17029] = "DocTypeReadVersion", UU[UU.Void = 236] = "Void", UU[UU.Segment = 408125543] = "Segment", UU[UU.SeekHead = 290298740] = "SeekHead", UU[UU.Seek = 19899] = "Seek", UU[UU.SeekID = 21419] = "SeekID", UU[UU.SeekPosition = 21420] = "SeekPosition", UU[UU.Duration = 17545] = "Duration", UU[UU.Info = 357149030] = "Info", UU[UU.TimestampScale = 2807729] = "TimestampScale", UU[UU.MuxingApp = 19840] = "MuxingApp", UU[UU.WritingApp = 22337] = "WritingApp", UU[UU.Tracks = 374648427] = "Tracks", UU[UU.TrackEntry = 174] = "TrackEntry", UU[UU.TrackNumber = 215] = "TrackNumber", UU[UU.TrackUID = 29637] = "TrackUID", UU[UU.TrackType = 131] = "TrackType", UU[UU.FlagEnabled = 185] = "FlagEnabled", UU[UU.FlagDefault = 136] = "FlagDefault", UU[UU.FlagForced = 21930] = "FlagForced", UU[UU.FlagOriginal = 21934] = "FlagOriginal", UU[UU.FlagHearingImpaired = 21931] = "FlagHearingImpaired", UU[UU.FlagVisualImpaired = 21932] = "FlagVisualImpaired", UU[UU.FlagCommentary = 21935] = "FlagCommentary", UU[UU.FlagLacing = 156] = "FlagLacing", UU[UU.Name = 21358] = "Name", UU[UU.Language = 2274716] = "Language", UU[UU.LanguageBCP47 = 2274717] = "LanguageBCP47", UU[UU.CodecID = 134] = "CodecID", UU[UU.CodecPrivate = 25506] = "CodecPrivate", UU[UU.CodecDelay = 22186] = "CodecDelay", UU[UU.SeekPreRoll = 22203] = "SeekPreRoll", UU[UU.DefaultDuration = 2352003] = "DefaultDuration", UU[UU.Video = 224] = "Video", UU[UU.PixelWidth = 176] = "PixelWidth", UU[UU.PixelHeight = 186] = "PixelHeight", UU[UU.DisplayWidth = 21680] = "DisplayWidth", UU[UU.DisplayHeight = 21690] = "DisplayHeight", UU[UU.DisplayUnit = 21682] = "DisplayUnit", UU[UU.AlphaMode = 21440] = "AlphaMode", UU[UU.Audio = 225] = "Audio", UU[UU.SamplingFrequency = 181] = "SamplingFrequency", UU[UU.Channels = 159] = "Channels", UU[UU.BitDepth = 25188] = "BitDepth", UU[UU.SimpleBlock = 163] = "SimpleBlock", UU[UU.BlockGroup = 160] = "BlockGroup", UU[UU.Block = 161] = "Block", UU[UU.BlockAdditions = 30113] = "BlockAdditions", UU[UU.BlockMore = 166] = "BlockMore", UU[UU.BlockAdditional = 165] = "BlockAdditional", UU[UU.BlockAddID = 238] = "BlockAddID", UU[UU.BlockDuration = 155] = "BlockDuration", UU[UU.ReferenceBlock = 251] = "ReferenceBlock", UU[UU.Cluster = 524531317] = "Cluster", UU[UU.Timestamp = 231] = "Timestamp", UU[UU.Cues = 475249515] = "Cues", UU[UU.CuePoint = 187] = "CuePoint", UU[UU.CueTime = 179] = "CueTime", UU[UU.CueTrackPositions = 183] = "CueTrackPositions", UU[UU.CueTrack = 247] = "CueTrack", UU[UU.CueClusterPosition = 241] = "CueClusterPosition", UU[UU.Colour = 21936] = "Colour", UU[UU.MatrixCoefficients = 21937] = "MatrixCoefficients", UU[UU.TransferCharacteristics = 21946] = "TransferCharacteristics", UU[UU.Primaries = 21947] = "Primaries", UU[UU.Range = 21945] = "Range", UU[UU.Projection = 30320] = "Projection", UU[UU.ProjectionType = 30321] = "ProjectionType", UU[UU.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", UU[UU.ProjectionPosePitch = 30324] = "ProjectionPosePitch", UU[UU.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", UU[UU.Attachments = 423732329] = "Attachments", UU[UU.AttachedFile = 24999] = "AttachedFile", UU[UU.FileDescription = 18046] = "FileDescription", UU[UU.FileName = 18030] = "FileName", UU[UU.FileMediaType = 18016] = "FileMediaType", UU[UU.FileData = 18012] = "FileData", UU[UU.FileUID = 18094] = "FileUID", UU[UU.Chapters = 272869232] = "Chapters", UU[UU.Tags = 307544935] = "Tags", UU[UU.Tag = 29555] = "Tag", UU[UU.Targets = 25536] = "Targets", UU[UU.TargetTypeValue = 26826] = "TargetTypeValue", UU[UU.TargetType = 25546] = "TargetType", UU[UU.TagTrackUID = 25541] = "TagTrackUID", UU[UU.TagEditionUID = 25545] = "TagEditionUID", UU[UU.TagChapterUID = 25540] = "TagChapterUID", UU[UU.TagAttachmentUID = 25542] = "TagAttachmentUID", UU[UU.SimpleTag = 26568] = "SimpleTag", UU[UU.TagName = 17827] = "TagName", UU[UU.TagLanguage = 17530] = "TagLanguage", UU[UU.TagString = 17543] = "TagString", UU[UU.TagBinary = 17541] = "TagBinary", UU[UU.ContentEncodings = 28032] = "ContentEncodings", UU[UU.ContentEncoding = 25152] = "ContentEncoding", UU[UU.ContentEncodingOrder = 20529] = "ContentEncodingOrder", UU[UU.ContentEncodingScope = 20530] = "ContentEncodingScope", UU[UU.ContentCompression = 20532] = "ContentCompression", UU[UU.ContentCompAlgo = 16980] = "ContentCompAlgo", UU[UU.ContentCompSettings = 16981] = "ContentCompSettings", UU[UU.ContentEncryption = 20533] = "ContentEncryption"
    }(te || (te = {}));
    te.EBML, te.Segment, te.SeekHead, te.Info, te.Cluster, te.Tracks, te.Cues, te.Attachments, te.Chapters, te.Tags;
    const He = UU => UU < 256 ? 1 : UU < 65536 ? 2 : UU < 1 << 24 ? 3 : UU < 2 ** 32 ? 4 : UU < 2 ** 40 ? 5 : 6,
      De = UU => UU < 256n ? 1 : UU < 65536n ? 2 : UU < 1n << 24n ? 3 : UU < 1n << 32n ? 4 : UU < 1n << 40n ? 5 : UU < 1n << 48n ? 6 : UU < 1n << 56n ? 7 : 8,
      Re = UU => UU >= -64 && UU < 64 ? 1 : UU >= -8192 && UU < 8192 ? 2 : UU >= -1048576 && UU < 1 << 20 ? 3 : UU >= -(1 << 27) && UU < 1 << 27 ? 4 : UU >= -(2 ** 34) && UU < 2 ** 34 ? 5 : 6;
    class Le {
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
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : He(UU),
          eU = 0;
        switch (jU) {
          case 6:
            this.helperView.setUint8(eU++, UU / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(eU++, UU / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(eU++, UU >> 24);
          case 3:
            this.helperView.setUint8(eU++, UU >> 16);
          case 2:
            this.helperView.setUint8(eU++, UU >> 8);
          case 1:
            this.helperView.setUint8(eU++, UU);
            break;
          default:
            throw new Error("Bad unsigned int size " + jU)
        }
        this.writer.write(this.helper.subarray(0, eU))
      }
      writeUnsignedBigInt(UU) {
        let jU = 0;
        for (let eU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : De(UU)) - 1; eU >= 0; eU--) this.helperView.setUint8(jU++, Number(UU >> BigInt(8 * eU) & 0xffn));
        this.writer.write(this.helper.subarray(0, jU))
      }
      writeSignedInt(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Re(UU);
        UU < 0 && (UU += 2 ** (8 * jU)), this.writeUnsignedInt(UU, jU)
      }
      writeVarInt(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (UU => {
            if (UU < 127) return 1;
            if (UU < 16383) return 2;
            if (UU < 2097151) return 3;
            if (UU < 268435455) return 4;
            if (UU < 2 ** 35 - 1) return 5;
            if (UU < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + UU)
          })(UU),
          eU = 0;
        switch (jU) {
          case 1:
            this.helperView.setUint8(eU++, 128 | UU);
            break;
          case 2:
            this.helperView.setUint8(eU++, 64 | UU >> 8), this.helperView.setUint8(eU++, UU);
            break;
          case 3:
            this.helperView.setUint8(eU++, 32 | UU >> 16), this.helperView.setUint8(eU++, UU >> 8), this.helperView.setUint8(eU++, UU);
            break;
          case 4:
            this.helperView.setUint8(eU++, 16 | UU >> 24), this.helperView.setUint8(eU++, UU >> 16), this.helperView.setUint8(eU++, UU >> 8), this.helperView.setUint8(eU++, UU);
            break;
          case 5:
            this.helperView.setUint8(eU++, 8 | UU / 2 ** 32 & 7), this.helperView.setUint8(eU++, UU >> 24), this.helperView.setUint8(eU++, UU >> 16), this.helperView.setUint8(eU++, UU >> 8), this.helperView.setUint8(eU++, UU);
            break;
          case 6:
            this.helperView.setUint8(eU++, 4 | UU / 2 ** 40 & 3), this.helperView.setUint8(eU++, UU / 2 ** 32 | 0), this.helperView.setUint8(eU++, UU >> 24), this.helperView.setUint8(eU++, UU >> 16), this.helperView.setUint8(eU++, UU >> 8), this.helperView.setUint8(eU++, UU);
            break;
          default:
            throw new Error("Bad EBML varint size " + jU)
        }
        this.writer.write(this.helper.subarray(0, eU))
      }
      writeAsciiString(UU) {
        this.writer.write(new Uint8Array(UU.split("").map((UU => UU.charCodeAt(0)))))
      }
      writeEBML(UU) {
        if (null !== UU)
          if (UU instanceof Uint8Array) this.writer.write(UU);
          else if (Array.isArray(UU))
          for (const jU of UU) this.writeEBML(jU);
        else if (this.offsets.set(UU, this.writer.getPos()), this.writeUnsignedInt(UU.id), Array.isArray(UU.data)) {
          const jU = this.writer.getPos(),
            eU = -1 === UU.size ? 1 : UU.size ?? 4; - 1 === UU.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + eU);
          const nU = this.writer.getPos();
          if (this.dataOffsets.set(UU, nU), this.writeEBML(UU.data), -1 !== UU.size) {
            const UU = this.writer.getPos() - nU,
              FU = this.writer.getPos();
            this.writer.seek(jU), this.writeVarInt(UU, eU), this.writer.seek(FU)
          }
        } else if ("number" === typeof UU.data) {
          const jU = UU.size ?? He(UU.data);
          this.writeVarInt(jU), this.writeUnsignedInt(UU.data, jU)
        } else if ("bigint" === typeof UU.data) {
          const jU = UU.size ?? De(UU.data);
          this.writeVarInt(jU), this.writeUnsignedBigInt(UU.data, jU)
        } else if ("string" === typeof UU.data) this.writeVarInt(UU.data.length), this.writeAsciiString(UU.data);
        else if (UU.data instanceof Uint8Array) this.writeVarInt(UU.data.byteLength, UU.size), this.writer.write(UU.data);
        else if (UU.data instanceof We) this.writeVarInt(4), this.writeFloat32(UU.data.value);
        else if (UU.data instanceof ae) this.writeVarInt(8), this.writeFloat64(UU.data.value);
        else if (UU.data instanceof ze) {
          const jU = UU.size ?? Re(UU.data.value);
          this.writeVarInt(jU), this.writeSignedInt(UU.data.value, jU)
        } else if (UU.data instanceof fe) {
          const jU = KU.dd.encode(UU.data.value);
          this.writeVarInt(jU.length), this.writer.write(jU)
        } else(0, KU.J)(UU.data)
      }
    }
    const Se = {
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
    const ce = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class Ne extends JU {
      constructor(UU, jU) {
        super(UU), this.trackDatas = [], this.allTracksKnown = (0, KU.wc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = jU
      }
      async start() {
        const UU = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new Le(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const jU of this.output.tracks) jU.isVideoTrack() && jU.metadata.decoderConfig ? this.getVideoTrackData(jU, jU.metadata.primingPacket ?? null, {
          decoderConfig: jU.metadata.decoderConfig
        }) : jU.isAudioTrack() && jU.metadata.decoderConfig && this.getAudioTrackData(jU, jU.metadata.primingPacket ?? null, {
          decoderConfig: jU.metadata.decoderConfig
        });
        UU()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const UU = {
          id: te.EBML,
          data: [{
            id: te.EBMLVersion,
            data: 1
          }, {
            id: te.EBMLReadVersion,
            data: 1
          }, {
            id: te.EBMLMaxIDLength,
            data: 4
          }, {
            id: te.EBMLMaxSizeLength,
            data: 8
          }, {
            id: te.DocType,
            data: this.format instanceof ye ? "webm" : "matroska"
          }, {
            id: te.DocTypeVersion,
            data: 4
          }, {
            id: te.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(UU), this.format._options.onEbmlHeader) {
          const {
            data: UU,
            start: jU
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(UU, jU)
        }
      }
      maybeCreateSeekHead(UU) {
        if (this.format._options.appendOnly) return;
        const jU = new Uint8Array([28, 83, 187, 107]),
          eU = new Uint8Array([21, 73, 169, 102]),
          nU = new Uint8Array([22, 84, 174, 107]),
          FU = new Uint8Array([25, 65, 164, 105]),
          OU = new Uint8Array([18, 84, 195, 103]),
          pU = {
            id: te.SeekHead,
            data: [{
              id: te.Seek,
              data: [{
                id: te.SeekID,
                data: eU
              }, {
                id: te.SeekPosition,
                size: 5,
                data: UU ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: te.Seek,
              data: [{
                id: te.SeekID,
                data: nU
              }, {
                id: te.SeekPosition,
                size: 5,
                data: UU ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: te.Seek,
              data: [{
                id: te.SeekID,
                data: FU
              }, {
                id: te.SeekPosition,
                size: 5,
                data: UU ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: te.Seek,
              data: [{
                id: te.SeekID,
                data: OU
              }, {
                id: te.SeekPosition,
                size: 5,
                data: UU ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: te.Seek,
              data: [{
                id: te.SeekID,
                data: jU
              }, {
                id: te.SeekPosition,
                size: 5,
                data: UU ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = pU
      }
      createSegmentInfo() {
        const UU = {
          id: te.Duration,
          data: new ae(0)
        };
        this.segmentDuration = UU;
        const jU = {
          id: te.Info,
          data: [{
            id: te.TimestampScale,
            data: 1e6
          }, {
            id: te.MuxingApp,
            data: fU.b
          }, {
            id: te.WritingApp,
            data: fU.b
          }, this.format._options.appendOnly ? null : UU]
        };
        this.segmentInfo = jU
      }
      createTracks() {
        const UU = {
          id: te.Tracks,
          data: []
        };
        this.tracksElement = UU;
        for (const jU of this.trackDatas) {
          let eU = Se[jU.track.source._codec];
          (0, KU.L)(eU), "audio" === jU.type && "dts" === jU.track.source._codec && ("dtse" === jU.info.decoderConfig.codec ? eU = "A_DTS/EXPRESS" : "dtsl" === jU.info.decoderConfig.codec && (eU = "A_DTS/LOSSLESS"));
          let nU = 0;
          if ("audio" === jU.type && "opus" === jU.track.source._codec) {
            nU = 8e7;
            const UU = jU.info.decoderConfig.description;
            if (UU) {
              const jU = (0, KU.nd)(UU),
                eU = (0, WU.nb)(jU);
              nU = Math.round(eU.preSkip / FU.l * 1e9)
            }
          }
          UU.data.push({
            id: te.TrackEntry,
            data: [{
              id: te.TrackNumber,
              data: jU.track.id
            }, {
              id: te.TrackUID,
              data: jU.track.id
            }, {
              id: te.TrackType,
              data: ce[jU.type]
            }, !1 === jU.track.metadata.disposition?.default ? {
              id: te.FlagDefault,
              data: 0
            } : null, jU.track.metadata.disposition?.forced ? {
              id: te.FlagForced,
              data: 1
            } : null, jU.track.metadata.disposition?.hearingImpaired ? {
              id: te.FlagHearingImpaired,
              data: 1
            } : null, jU.track.metadata.disposition?.visuallyImpaired ? {
              id: te.FlagVisualImpaired,
              data: 1
            } : null, jU.track.metadata.disposition?.original ? {
              id: te.FlagOriginal,
              data: 1
            } : null, jU.track.metadata.disposition?.commentary ? {
              id: te.FlagCommentary,
              data: 1
            } : null, {
              id: te.FlagLacing,
              data: 0
            }, {
              id: te.Language,
              data: jU.track.metadata.languageCode ?? KU.B
            }, {
              id: te.CodecID,
              data: eU
            }, jU.codecPrivate ? {
              id: te.CodecPrivate,
              data: (0, KU.nd)(jU.codecPrivate)
            } : null, nU > 0 ? {
              id: te.SeekPreRoll,
              data: nU
            } : null, void 0 !== jU.track.metadata.name ? {
              id: te.Name,
              data: new fe(jU.track.metadata.name)
            } : null, "video" === jU.type ? this.videoSpecificTrackInfo(jU) : null, "audio" === jU.type ? this.audioSpecificTrackInfo(jU) : null, "subtitle" === jU.type ? this.subtitleSpecificTrackInfo(jU) : null]
          })
        }
      }
      videoSpecificTrackInfo(UU) {
        const {
          frameRate: jU,
          transformationMatrix: eU
        } = UU.track.metadata, nU = [jU ? {
          id: te.DefaultDuration,
          data: 1e9 / jU
        } : null];
        let FU, OU, pU;
        if (eU) {
          FU = (0, KU.jb)(eU);
          const UU = (0, KU.kc)((0, KU.Jc)(-FU), eU);
          OU = Math.sign(UU[0]), pU = Math.sign(UU[4]), -1 === pU && (pU = 1, OU = -OU, FU = (0, KU.oc)(FU + 180))
        } else FU = UU.track.metadata.rotation ?? 0, OU = UU.track.metadata.flip ? -1 : 1, pU = 1;
        const TU = FU ? (0, KU.oc)(-1 === OU ? FU : -FU) : 0,
          wU = Math.round(Math.acos(OU) * KU.s),
          qU = Math.round(Math.acos(pU) * KU.s),
          uU = !!UU.info.aspectRatio && UU.info.aspectRatio.num * UU.info.height !== UU.info.aspectRatio.den * UU.info.width,
          AU = UU.info.decoderConfig.colorSpace,
          lU = {
            id: te.Video,
            data: [{
              id: te.PixelWidth,
              data: UU.info.width
            }, {
              id: te.PixelHeight,
              data: UU.info.height
            }, uU ? {
              id: te.DisplayWidth,
              data: UU.info.aspectRatio.num
            } : null, uU ? {
              id: te.DisplayHeight,
              data: UU.info.aspectRatio.den
            } : null, uU ? {
              id: te.DisplayUnit,
              data: 3
            } : null, UU.info.alphaMode ? {
              id: te.AlphaMode,
              data: 1
            } : null, (0, KU.cb)(AU) ? null : {
              id: te.Colour,
              data: [{
                id: te.MatrixCoefficients,
                data: null != AU?.matrix ? KU.p[AU.matrix] : 2
              }, {
                id: te.TransferCharacteristics,
                data: null != AU?.transfer ? KU.w[AU.transfer] : 2
              }, {
                id: te.Primaries,
                data: null != AU?.primaries ? KU.e[AU.primaries] : 2
              }, {
                id: te.Range,
                data: null != AU?.fullRange ? AU.fullRange ? 2 : 1 : 0
              }]
            }, TU || wU || qU ? {
              id: te.Projection,
              data: [{
                id: te.ProjectionType,
                data: 0
              }, wU ? {
                id: te.ProjectionPoseYaw,
                data: new We(wU)
              } : null, qU ? {
                id: te.ProjectionPosePitch,
                data: new We(qU)
              } : null, TU ? {
                id: te.ProjectionPoseRoll,
                data: new We((TU + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return nU.push(lU), nU
      }
      audioSpecificTrackInfo(UU) {
        const jU = FU.o.includes(UU.track.source._codec) ? (0, FU.O)(UU.track.source._codec) : null;
        return [{
          id: te.Audio,
          data: [{
            id: te.SamplingFrequency,
            data: new We(UU.info.sampleRate)
          }, {
            id: te.Channels,
            data: UU.info.numberOfChannels
          }, jU ? {
            id: te.BitDepth,
            data: 8 * jU.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(UU) {
        return []
      }
      maybeCreateTags() {
        const UU = [],
          jU = (jU, eU) => {
            UU.push({
              id: te.SimpleTag,
              data: [{
                id: te.TagName,
                data: new fe(jU)
              }, "string" === typeof eU ? {
                id: te.TagString,
                data: new fe(eU)
              } : {
                id: te.TagBinary,
                data: eU
              }]
            })
          },
          eU = this.output._metadataTags,
          nU = new Set;
        for (const {
            key: FU,
            value: OU
          }
          of(0, KU.ac)(eU)) switch (FU) {
          case "title":
            jU("TITLE", OU), nU.add("TITLE");
            break;
          case "description":
            jU("DESCRIPTION", OU), nU.add("DESCRIPTION");
            break;
          case "artist":
            jU("ARTIST", OU), nU.add("ARTIST");
            break;
          case "album":
            jU("ALBUM", OU), nU.add("ALBUM");
            break;
          case "albumArtist":
            jU("ALBUM_ARTIST", OU), nU.add("ALBUM_ARTIST");
            break;
          case "genre":
            jU("GENRE", OU), nU.add("GENRE");
            break;
          case "beatsPerMinute":
            jU("BPM", OU.toString()), nU.add("BPM");
            break;
          case "comment":
            jU("COMMENT", OU), nU.add("COMMENT");
            break;
          case "lyrics":
            jU("LYRICS", OU), nU.add("LYRICS");
            break;
          case "date":
            jU("DATE", OU.toISOString().slice(0, 10)), nU.add("DATE");
            break;
          case "trackNumber":
            jU("PART_NUMBER", void 0 !== eU.tracksTotal ? `${OU}/${eU.tracksTotal}` : OU.toString()), nU.add("PART_NUMBER");
            break;
          case "discNumber":
            jU("DISC", void 0 !== eU.discsTotal ? `${OU}/${eU.discsTotal}` : OU.toString()), nU.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, KU.J)(FU)
        }
        if (eU.raw)
          for (const FU in eU.raw) {
            const UU = eU.raw[FU];
            null == UU || nU.has(FU) || ("string" === typeof UU || UU instanceof Uint8Array) && jU(FU, UU)
          }
        0 !== UU.length && (this.tagsElement = {
          id: te.Tags,
          data: [{
            id: te.Tag,
            data: [{
              id: te.Targets,
              data: [{
                id: te.TargetTypeValue,
                data: 50
              }, {
                id: te.TargetType,
                data: "MOVIE"
              }]
            }, ...UU]
          }]
        })
      }
      maybeCreateAttachments() {
        const UU = this.output._metadataTags,
          jU = [],
          eU = new Set,
          nU = UU.images ?? [];
        for (const FU of nU) {
          let UU, nU = FU.name;
          if (void 0 === nU) {
            nU = ("coverFront" === FU.kind ? "cover" : "coverBack" === FU.kind ? "back" : "image") + ((0, KU.vb)(FU.mimeType) ?? "")
          }
          for (;;) {
            UU = 0n;
            for (let jU = 0; jU < 8; jU++) UU <<= 8n, UU |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== UU && !eU.has(UU)) break
          }
          eU.add(UU), jU.push({
            id: te.AttachedFile,
            data: [void 0 !== FU.description ? {
              id: te.FileDescription,
              data: new fe(FU.description)
            } : null, {
              id: te.FileName,
              data: new fe(nU)
            }, {
              id: te.FileMediaType,
              data: FU.mimeType
            }, {
              id: te.FileData,
              data: FU.data
            }, {
              id: te.FileUID,
              data: UU
            }]
          })
        }
        for (const [FU, OU] of Object.entries(UU.raw ?? {})) {
          if (!(OU instanceof lU.b)) continue;
          /^\d+$/.test(FU) && (nU.find((UU => UU.mimeType === OU.mimeType && (0, KU.pd)(UU.data, OU.data))) || jU.push({
            id: te.AttachedFile,
            data: [void 0 !== OU.description ? {
              id: te.FileDescription,
              data: new fe(OU.description)
            } : null, {
              id: te.FileName,
              data: new fe(OU.name ?? "")
            }, {
              id: te.FileMediaType,
              data: OU.mimeType ?? ""
            }, {
              id: te.FileData,
              data: OU.data
            }, {
              id: te.FileUID,
              data: BigInt(FU)
            }]
          }))
        }
        0 !== jU.length && (this.attachmentsElement = {
          id: te.Attachments,
          data: jU
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const UU = {
          id: te.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = UU, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(UU), this.format._options.onSegmentHeader) {
          const {
            data: UU,
            start: jU
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(UU, jU)
        }
      }
      createCues() {
        this.cues = {
          id: te.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, KU.L)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const UU of this.output.tracks)
          if (!UU.source._closed && !this.trackDatas.some((jU => jU.track === UU))) return !1;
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
          let jU = (UU.hasVideo ? "video/" : UU.hasAudio ? "audio/" : "application/") + (UU.isWebM ? "webm" : "x-matroska");
          UU.codecStrings.length > 0 && (jU += `; codecs="${[...new Set(UU.codecStrings.filter(Boolean))].join(", ")}"`);
          return jU
        })({
          isWebM: this.format instanceof ye,
          hasVideo: this.trackDatas.some((UU => "video" === UU.type)),
          hasAudio: this.trackDatas.some((UU => "audio" === UU.type)),
          codecStrings: UU
        })
      }
      getVideoTrackData(UU, jU, eU) {
        const nU = this.trackDatas.find((jU => jU.track === UU));
        if (nU) return nU;
        (0, FU.Y)(eU, UU.source._codec), (0, KU.L)(eU), (0, KU.L)(eU.decoderConfig), (0, KU.L)(void 0 !== eU.decoderConfig.codedWidth), (0, KU.L)(void 0 !== eU.decoderConfig.codedHeight);
        const OU = eU.decoderConfig.displayAspectWidth,
          pU = eU.decoderConfig.displayAspectHeight,
          TU = void 0 === OU || void 0 === pU ? null : (0, KU._c)({
            num: OU,
            den: pU
          }),
          wU = {
            track: UU,
            type: "video",
            info: {
              width: eU.decoderConfig.codedWidth,
              height: eU.decoderConfig.codedHeight,
              aspectRatio: TU,
              decoderConfig: eU.decoderConfig,
              alphaMode: UU.metadata.canBeTransparent || (jU ? !!jU.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: eU.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === UU.source._codec ? wU.codecPrivate = new Uint8Array((0, FU.F)(wU.info.decoderConfig.codec)) : "av1" === UU.source._codec ? wU.codecPrivate = new Uint8Array((0, FU.D)(wU.info.decoderConfig.codec)) : "prores" === UU.source._codec && (wU.codecPrivate = KU.dd.encode(eU.decoderConfig.codec)), this.trackDatas.push(wU), this.trackDatas.sort(((UU, jU) => UU.track.id - jU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), wU
      }
      getAudioTrackData(UU, jU, eU) {
        const OU = this.trackDatas.find((jU => jU.track === UU));
        if (OU) return OU;
        (0, FU.S)(eU, UU.source._codec), (0, KU.L)(eU), (0, KU.L)(eU.decoderConfig);
        const pU = {
          ...eU.decoderConfig
        };
        let wU = !1;
        if ("aac" === UU.source._codec && !pU.description) {
          if (!jU) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const UU = we(TU.tempFromBytes(jU.data));
          if (!UU) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const eU = nU.g[UU.samplingFrequencyIndex],
            FU = nU.c[UU.channelConfiguration];
          if (void 0 === eU || void 0 === FU) throw new Error("Invalid ADTS frame header.");
          pU.description = (0, nU.j)({
            objectType: UU.objectType,
            outputSampleRate: eU,
            outputNumberOfChannels: FU
          }), wU = !0
        }
        const qU = {
          track: UU,
          type: "audio",
          info: {
            numberOfChannels: eU.decoderConfig.numberOfChannels,
            sampleRate: eU.decoderConfig.sampleRate,
            decoderConfig: pU,
            requiresAdtsStripping: wU
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: pU.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(qU), this.trackDatas.sort(((UU, jU) => UU.track.id - jU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), qU
      }
      getSubtitleTrackData(UU, jU) {
        const eU = this.trackDatas.find((jU => jU.track === UU));
        if (eU) return eU;
        (0, FU.U)(jU), (0, KU.L)(jU), (0, KU.L)(jU.config);
        const nU = {
          track: UU,
          type: "subtitle",
          info: {
            config: jU.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: KU.dd.encode(jU.config.description),
          closed: !1
        };
        return this.trackDatas.push(nU), this.trackDatas.sort(((UU, jU) => UU.track.id - jU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), nU
      }
      async addEncodedVideoPacket(UU, jU, eU) {
        const nU = await this.mutex.acquire();
        try {
          const nU = this.getVideoTrackData(UU, jU, eU);
          nU.info.alphaMode ??= !!jU.sideData.alpha;
          let FU = jU.data;
          if ("prores" === UU.source._codec) {
            if (FU.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            FU = FU.subarray(8)
          }
          const OU = "key" === jU.type;
          this.validateTimestamp(nU.track, jU.timestamp, OU);
          let pU = jU.timestamp,
            TU = jU.duration;
          void 0 !== UU.metadata.frameRate && (pU = (0, KU.Lc)(pU, UU.metadata.frameRate), TU = (0, KU.Lc)(TU, UU.metadata.frameRate));
          const wU = nU.info.alphaMode ? jU.sideData.alpha ?? null : null,
            qU = this.createInternalChunk(FU, pU, TU, jU.type, wU);
          "vp9" === UU.source._codec && this.fixVP9ColorSpace(nU, qU), nU.chunkQueue.push(qU), await this.interleaveChunks()
        } finally {
          nU()
        }
      }
      async addEncodedAudioPacket(UU, jU, eU) {
        const nU = await this.mutex.acquire();
        try {
          const nU = this.getAudioTrackData(UU, jU, eU);
          let FU = jU.data;
          if (nU.info.requiresAdtsStripping) {
            const UU = we(TU.tempFromBytes(FU));
            if (!UU) throw new Error("Expected ADTS frame, didn't get one.");
            const jU = null === UU.crcCheck ? 7 : 9;
            FU = FU.subarray(jU)
          }
          const OU = "key" === jU.type;
          this.validateTimestamp(nU.track, jU.timestamp, OU);
          const pU = this.createInternalChunk(FU, jU.timestamp, jU.duration, jU.type);
          nU.chunkQueue.push(pU), await this.interleaveChunks()
        } finally {
          nU()
        }
      }
      async addSubtitleCue(UU, jU, eU) {
        const nU = await this.mutex.acquire();
        try {
          const nU = this.getSubtitleTrackData(UU, eU);
          this.validateTimestamp(nU.track, jU.timestamp, !0);
          let FU = jU.text;
          const OU = Math.round(1e3 * jU.timestamp);
          zU.e.lastIndex = 0, FU = FU.replace(zU.e, (UU => {
            const jU = (0, zU.f)(UU.slice(1, -1)) - OU;
            return `<${(0,zU.d)(jU)}>`
          }));
          const pU = KU.dd.encode(FU),
            TU = `${jU.settings??""}\n${jU.identifier??""}\n${jU.notes??""}`,
            wU = this.createInternalChunk(pU, jU.timestamp, jU.duration, "key", TU.trim() ? KU.dd.encode(TU) : null);
          nU.chunkQueue.push(wU), await this.interleaveChunks()
        } finally {
          nU()
        }
      }
      async interleaveChunks() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (UU || this.allTracksAreKnown()) {
          UU: for (;;) {
            let jU = null,
              eU = 1 / 0;
            for (const FU of this.trackDatas) {
              if (!UU && 0 === FU.chunkQueue.length && !FU.closed) break UU;
              FU.chunkQueue.length > 0 && FU.chunkQueue[0].timestamp < eU && (jU = FU, eU = FU.chunkQueue[0].timestamp)
            }
            if (!jU) break;
            const nU = jU.chunkQueue.shift();
            this.writeBlock(jU, nU)
          }
          UU || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(UU, jU) {
        if ("key" !== jU.type) return;
        if (!UU.info.decoderConfig.colorSpace || !UU.info.decoderConfig.colorSpace.matrix) return;
        const eU = new aU.d(jU.data);
        eU.skipBits(2);
        const nU = eU.readBits(1),
          FU = (eU.readBits(1) << 1) + nU;
        3 === FU && eU.skipBits(1);
        if (eU.readBits(1)) return;
        if (0 !== eU.readBits(1)) return;
        eU.skipBits(2);
        if (4817730 !== eU.readBits(24)) return;
        FU >= 2 && eU.skipBits(1);
        const OU = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [UU.info.decoderConfig.colorSpace.matrix];
        (0, KU.wd)(jU.data, eU.pos, eU.pos + 3, OU)
      }
      createInternalChunk(UU, jU, eU, nU) {
        return {
          data: UU,
          type: nU,
          timestamp: jU,
          duration: eU,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(UU, jU) {
        this.segment || this.createSegment();
        const eU = Math.round(1e3 * jU.timestamp),
          nU = this.trackDatas.every((eU => {
            if (UU === eU) return "key" === jU.type;
            const nU = eU.chunkQueue[0];
            return nU ? "key" === nU.type : eU.closed
          }));
        let FU = !1;
        if (this.currentCluster) {
          (0, KU.L)(null !== this.currentClusterStartMsTimestamp), (0, KU.L)(null !== this.currentClusterMaxMsTimestamp);
          const UU = eU - this.currentClusterStartMsTimestamp;
          FU = nU && eU > this.currentClusterMaxMsTimestamp && UU >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || UU > 32767
        } else FU = !0;
        FU && this.createNewCluster(eU);
        const OU = eU - this.currentClusterStartMsTimestamp;
        if (OU < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const UU = this.format instanceof ye ? "WebM" : "Matroska";
            pU.b._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${UU}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const TU = new Uint8Array(4),
          wU = new DataView(TU.buffer);
        wU.setUint8(0, 128 | UU.track.id), wU.setInt16(1, OU, !1);
        const qU = Math.round(1e3 * jU.duration);
        if (!!jU.additions || "subtitle" === UU.type) {
          const nU = {
            id: te.BlockGroup,
            data: [{
              id: te.Block,
              data: [TU, jU.data]
            }, "delta" === jU.type ? {
              id: te.ReferenceBlock,
              data: new ze(UU.lastWrittenMsTimestamp - eU)
            } : null, jU.additions ? {
              id: te.BlockAdditions,
              data: [{
                id: te.BlockMore,
                data: [{
                  id: te.BlockAddID,
                  data: 1
                }, {
                  id: te.BlockAdditional,
                  data: jU.additions
                }]
              }]
            } : null, qU > 0 ? {
              id: te.BlockDuration,
              data: qU
            } : null]
          };
          this.ebmlWriter.writeEBML(nU)
        } else {
          wU.setUint8(3, Number("key" === jU.type) << 7);
          const UU = {
            id: te.SimpleBlock,
            data: [TU, jU.data]
          };
          this.ebmlWriter.writeEBML(UU)
        }
        this.startTimestamp = Math.min(this.startTimestamp, eU), this.endTimestamp = Math.max(this.endTimestamp, eU + qU), UU.lastWrittenMsTimestamp = eU, this.trackDatasInCurrentCluster.has(UU) || this.trackDatasInCurrentCluster.set(UU, {
          firstMsTimestamp: eU
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, eU)
      }
      createNewCluster(UU) {
        UU = Math.max(0, UU), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: te.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: te.Timestamp,
            data: UU
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = UU, this.currentClusterMaxMsTimestamp = UU, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, KU.L)(this.currentCluster), !this.format._options.appendOnly) {
          const UU = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            jU = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(UU, 5), this.writer.seek(jU)
        }
        if (this.format._options.onCluster) {
          (0, KU.L)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: UU,
            start: jU
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(UU, jU, this.currentClusterStartMsTimestamp / 1e3)
        }
        const UU = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          jU = new Map;
        for (const [nU, {
            firstMsTimestamp: FU
          }] of this.trackDatasInCurrentCluster) jU.has(FU) || jU.set(FU, []), jU.get(FU).push(nU);
        const eU = [...jU.entries()].sort(((UU, jU) => UU[0] - jU[0]));
        for (const [nU, FU] of eU)(0, KU.L)(this.cues), this.cues.data.push({
          id: te.CuePoint,
          data: [{
            id: te.CueTime,
            data: Math.max(0, nU)
          }, ...FU.map((jU => ({
            id: te.CueTrackPositions,
            data: [{
              id: te.CueTrack,
              data: jU.track.id
            }, {
              id: te.CueClusterPosition,
              data: UU
            }]
          })))]
        })
      }
      async onTrackClose(UU) {
        const jU = await this.mutex.acquire(),
          eU = this.trackDatas.find((jU => jU.track === UU));
        eU && (eU.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), jU()
      }
      async finalize() {
        const UU = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const jU of this.trackDatas) jU.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, KU.L)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const UU = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(UU, 6);
          const jU = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new ae(jU), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, KU.L)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        UU()
      }
    }
    const Xe = new Uint32Array(256);
    for (let ie = 0; ie < 256; ie++) {
      let UU = ie << 24;
      for (let jU = 0; jU < 8; jU++) UU = 2147483648 & UU ? UU << 1 ^ 79764919 : UU << 1;
      Xe[ie] = UU >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const oe = new Uint32Array(256);
    for (let ie = 0; ie < 256; ie++) {
      let UU = ie << 24;
      for (let jU = 0; jU < 8; jU++) UU = 2147483648 & UU ? UU << 1 ^ 79764919 : UU << 1;
      oe[ie] = UU >>> 0 & 4294967295
    }
    const Ee = UU => {
        let jU = 4294967295;
        for (let eU = 0; eU < UU.length; eU++) {
          const nU = UU[eU];
          jU = (jU << 8 ^ oe[jU >>> 24 ^ nU]) >>> 0
        }
        return jU
      },
      Be = new Uint8Array(16);
    {
      const UU = (0, KU.ld)(Be);
      Be[0] = 0, UU.setUint16(1, 45069, !1), UU.setUint16(3, 1, !1), Be[5] = 193, Be[6] = 0, Be[7] = 0, UU.setUint16(8, 1, !1), UU.setUint16(10, 61440, !1), UU.setUint32(12, Ee(Be.subarray(0, 12)), !1)
    }
    var Ze;
    eU(43042);
    ! function(UU) {
      UU[UU.PCM = 1] = "PCM", UU[UU.IEEE_FLOAT = 3] = "IEEE_FLOAT", UU[UU.ALAW = 6] = "ALAW", UU[UU.MULAW = 7] = "MULAW", UU[UU.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(Ze || (Ze = {}));
    eU(43049), eU(43060), eU(42954);
    class re {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((UU => FU.v.includes(UU)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((UU => FU.e.includes(UU)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((UU => FU.s.includes(UU)))
      }
      _codecUnsupportedHint(UU) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class Ye extends re {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (void 0 !== UU.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(UU.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== UU.minimumFragmentDuration && (!(0, KU.Nb)(UU.minimumFragmentDuration) || UU.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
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
        return new Je(UU, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class Ie extends Ye {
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
        return [...FU.v, ...FU.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...FU.s]
      }
      _codecUnsupportedHint(UU) {
        return (new he).getSupportedCodecs().includes(UU) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class Ge extends Ye {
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
        return [...FU.v, ...FU.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...FU.s]
      }
    }
    class he extends Ye {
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
        return [...FU.v, ...FU.e]
      }
      _codecUnsupportedHint(UU) {
        return (new Ie).getSupportedCodecs().includes(UU) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class Ve extends re {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (void 0 !== UU.appendOnly && "boolean" !== typeof UU.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== UU.minimumClusterDuration && (!(0, KU.Nb)(UU.minimumClusterDuration) || UU.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== UU.onEbmlHeader && "function" !== typeof UU.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== UU.onSegmentHeader && "function" !== typeof UU.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== UU.onCluster && "function" !== typeof UU.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = UU
      }
      _createMuxer(UU) {
        return new Ne(UU, this)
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
        return [...FU.v, ...FU.i, ...FU.o.filter((UU => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(UU))), ...FU.s]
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
    class ye extends Ve {
      constructor(UU) {
        super(UU)
      }
      getSupportedCodecs() {
        return [...FU.v.filter((UU => ["vp8", "vp9", "av1"].includes(UU))), ...FU.e.filter((UU => ["opus", "vorbis"].includes(UU))), ...FU.s]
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
        return (new Ve).getSupportedCodecs().includes(UU) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42954: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => tU
    });
    var nU = eU(42958),
      FU = eU(42964),
      OU = eU(42970),
      pU = eU(43060),
      KU = eU(43027),
      TU = eU(43023),
      wU = eU(43003),
      qU = eU(43042),
      uU = eU(42987);
    const AU = ["video", "audio", "subtitle"];
    class lU {
      constructor(UU, jU, eU, nU, FU) {
        this.id = UU, this.output = jU, this.type = eU, this.source = nU, this.metadata = FU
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
        if (!(UU instanceof lU)) throw new TypeError("other must be an OutputTrack.");
        if (this === UU) return !1;
        const jU = (0, nU.hd)(this.metadata.group),
          eU = (0, nU.hd)(UU.metadata.group);
        for (const nU of jU) {
          if (this.type !== UU.type && eU.some((UU => nU === UU))) return !0;
          if (eU.some((UU => nU._pairedGroups.has(UU)))) return !0
        }
        return !1
      }
    }
    class JU extends lU {
      constructor(UU, jU, eU, nU) {
        super(UU, jU, "video", eU, nU)
      }
    }
    class WU extends lU {
      constructor(UU, jU, eU, nU) {
        super(UU, jU, "audio", eU, nU)
      }
    }
    class aU extends lU {
      constructor(UU, jU, eU, nU) {
        super(UU, jU, "subtitle", eU, nU)
      }
    }
    class zU {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(UU) {
        if (!(UU instanceof zU)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === UU) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(UU), UU._pairedGroups.add(this)
      }
    }
    const fU = UU => {
      if (!UU || "object" !== typeof UU) throw new TypeError("metadata must be an object.");
      if (void 0 !== UU.languageCode && !(0, nU.Fb)(UU.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== UU.name && "string" !== typeof UU.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== UU.disposition && (0, FU.t)(UU.disposition), void 0 !== UU.maximumPacketCount && (!Number.isInteger(UU.maximumPacketCount) || UU.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== UU.bitrate && (!Number.isFinite(UU.bitrate) || UU.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== UU.averageBitrate && (!Number.isFinite(UU.averageBitrate) || UU.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== UU.group && !(UU.group instanceof zU) && (!Array.isArray(UU.group) || UU.group.some((UU => !(UU instanceof zU))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class tU extends nU.j {
      get target() {
        const UU = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(UU);
        const jU = this._getRootTarget();
        if ((0, nU.Ub)(jU)) throw new TypeError(UU);
        return jU
      }
      constructor(UU) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new zU, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new nU.b, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (!(UU.format instanceof OU.j)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(UU.target instanceof KU.i || UU.target instanceof KU.f)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (UU.target instanceof KU.i && this._rememberTarget(UU.target), void 0 !== UU.initTarget && !(UU.initTarget instanceof KU.i) && "function" !== typeof UU.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== UU.onFinalize && "function" !== typeof UU.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = UU.format, this.iu = UU.target, this._onFinalize = UU.onFinalize ?? null, this._initTarget = UU.initTarget ?? null, this._initTarget instanceof KU.i && this._rememberTarget(this._initTarget), this._muxer = UU.format._createMuxer(this)
      }
      _getTargetValidated(UU) {
        (0, nU.L)(this.iu instanceof KU.f);
        const jU = this.iu.getTarget(UU),
          eU = UU => {
            if (!(UU instanceof KU.i)) throw new TypeError("getTarget must return a Target.");
            return UU
          };
        return (0, nU.Ub)(jU) ? jU.then(eU) : eU(jU)
      }
      async _getTarget(UU) {
        (0, nU.L)(this.iu instanceof KU.f);
        const jU = await this._getTargetValidated(UU);
        return this._emit("target", {
          target: jU,
          request: UU,
          isRoot: UU.isRoot
        }), "canceled" === this.state ? await jU._close() : this._rememberTarget(jU), jU
      }
      _rememberTarget(UU) {
        this._unfinalizedTargets.add(UU), UU.on("finalized", (() => this._unfinalizedTargets.delete(UU)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, nU.L)(null !== this._initTarget), this._initTarget instanceof KU.i) return this._initTarget;
        const UU = await this._initTarget();
        return "canceled" === this.state ? await UU._close() : this._rememberTarget(UU), UU
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.iu instanceof KU.i) return this._emit("target", {
          target: this.iu,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.iu, this.iu;
        const UU = {
            path: this.iu.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          jU = this._getTargetValidated(UU),
          eU = jU => ("canceled" === this.state ? jU._close() : this._rememberTarget(jU), this._emit("target", {
            target: jU,
            request: UU,
            isRoot: !0
          }), this._rootTarget = jU, jU);
        return (0, nU.Ub)(jU) ? this._rootTargetPromise = jU.then(eU) : eU(jU)
      }
      _getRootWriter(UU) {
        return this._rootWriterPromise ??= (async () => {
          const jU = await this._getRootTarget(),
            eU = new TU.c(jU, "boolean" === typeof UU ? UU : UU(jU));
          return eU.start(), eU
        })()
      }
      addVideoTrack(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(UU instanceof pU.k)) throw new TypeError("source must be a VideoSource.");
        if (fU(jU), void 0 !== jU.rotation && ![0, 90, 180, 270].includes(jU.rotation)) throw new TypeError(`Invalid video rotation: ${jU.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== jU.flip && "boolean" !== typeof jU.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== jU.transformationMatrix && (!Array.isArray(jU.transformationMatrix) || 9 !== jU.transformationMatrix.length || !jU.transformationMatrix.every((UU => Number.isFinite(UU))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== jU.frameRate && (!Number.isFinite(jU.frameRate) || jU.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${jU.frameRate}. Must be a positive number.`);
        if (void 0 !== jU.hasOnlyKeyPackets && "boolean" !== typeof jU.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== jU.canBeTransparent && "boolean" !== typeof jU.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== jU.decoderConfig && (0, uU.Y)({
            decoderConfig: jU.decoderConfig
          }, UU._codec), void 0 !== jU.primingPacket) {
          if (!(jU.primingPacket instanceof qU.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === jU.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const eU = {
          ...jU
        };
        return eU.group ??= this.defaultTrackGroup, this._addTrack(new JU(this.tracks.length + 1, this, UU, eU))
      }
      addAudioTrack(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(UU instanceof pU.b)) throw new TypeError("source must be an AudioSource.");
        if (fU(jU), void 0 !== jU.decoderConfig && (0, uU.S)({
            decoderConfig: jU.decoderConfig
          }, UU._codec), void 0 !== jU.primingPacket) {
          if (!(jU.primingPacket instanceof qU.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === jU.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const eU = {
          ...jU
        };
        return eU.group ??= this.defaultTrackGroup, this._addTrack(new WU(this.tracks.length + 1, this, UU, eU))
      }
      addSubtitleTrack(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(UU instanceof pU.i)) throw new TypeError("source must be a SubtitleSource.");
        fU(jU);
        const eU = {
          ...jU
        };
        return eU.group ??= this.defaultTrackGroup, this._addTrack(new aU(this.tracks.length + 1, this, UU, eU))
      }
      setMetadataTags(UU) {
        if ((0, FU.r)(UU), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = UU
      }
      _addTrack(UU) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (UU.source._connectedTrack) throw new Error("Source is already used for a track.");
        const jU = this.format.getSupportedTrackCounts(),
          eU = this.tracks.reduce(((jU, eU) => jU + (eU.type === UU.type ? 1 : 0)), 0),
          nU = jU[UU.type].max;
        if (eU === nU) throw new Error(0 === nU ? `${this.format._name} does not support ${UU.type} tracks.` : `${this.format._name} does not support more than ${nU} ${UU.type} track` + (1 === nU ? "" : "s") + ".");
        const FU = jU.total.max;
        if (this.tracks.length === FU) throw new Error(`${this.format._name} does not support more than ${FU} tracks` + (1 === FU ? "" : "s") + " in total.");
        if (UU.isVideoTrack()) {
          const jU = this.format.getSupportedVideoCodecs();
          if (0 === jU.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(UU.source._codec));
          if (!jU.includes(UU.source._codec)) throw new Error(`Codec '${UU.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${jU.map((UU=>`'${UU}'`)).join(", ")}.` + this.format._codecUnsupportedHint(UU.source._codec))
        } else if (UU.isAudioTrack()) {
          const jU = this.format.getSupportedAudioCodecs();
          if (0 === jU.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(UU.source._codec));
          if (!jU.includes(UU.source._codec)) throw new Error(`Codec '${UU.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${jU.map((UU=>`'${UU}'`)).join(", ")}.` + this.format._codecUnsupportedHint(UU.source._codec))
        } else if (UU.isSubtitleTrack()) {
          const jU = this.format.getSupportedSubtitleCodecs();
          if (0 === jU.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(UU.source._codec));
          if (!jU.includes(UU.source._codec)) throw new Error(`Codec '${UU.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${jU.map((UU=>`'${UU}'`)).join(", ")}.` + this.format._codecUnsupportedHint(UU.source._codec))
        }
        return this.tracks.push(UU), UU.source._connectedTrack = UU, UU
      }
      hasEnoughTracks() {
        const UU = this.format.getSupportedTrackCounts();
        for (const eU of AU) {
          if (this.tracks.reduce(((UU, jU) => UU + (jU.type === eU ? 1 : 0)), 0) < UU[eU].min) return !1
        }
        const jU = UU.total.min;
        return !(this.tracks.length < jU)
      }
      async start() {
        const UU = this.format.getSupportedTrackCounts();
        for (const eU of AU) {
          const jU = this.tracks.reduce(((UU, jU) => UU + (jU.type === eU ? 1 : 0)), 0),
            nU = UU[eU].min;
          if (jU < nU) throw new Error(nU === UU[eU].max ? `${this.format._name} requires exactly ${nU} ${eU} track${1===nU?"":"s"}.` : `${this.format._name} requires at least ${nU} ${eU} track${1===nU?"":"s"}.`)
        }
        const jU = UU.total.min;
        if (this.tracks.length < jU) throw new Error(jU === UU.total.max ? `${this.format._name} requires exactly ${jU} track` + (1 === jU ? "" : "s") + "." : `${this.format._name} requires at least ${jU} track` + (1 === jU ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (wU.b._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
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
        })() : void("finalized" === this.state && wU.b._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (wU.b._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const UU = await this._mutex.acquire();
          try {
            const UU = this.tracks.map((UU => UU.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(UU), await this._muxer.finalize(), this._rootWriterPromise) {
              const UU = await this._rootWriterPromise;
              UU.finalized || (await UU.flush(), await UU.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (jU) {
            throw this.state = "canceled", jU
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((UU => UU._close().catch((() => {}))))), this._unfinalizedTargets.clear(), UU()
          }
        })()
      }
    }
  },
  43042: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      h: () => FU
    });
    var nU = eU(42958);
    const FU = new Uint8Array(0);
    class OU {
      constructor(UU, jU, eU, nU) {
        let OU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          pU = arguments.length > 5 ? arguments[5] : void 0,
          KU = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = UU, this.type = jU, this.timestamp = eU, this.duration = nU, this.sequenceNumber = OU, UU === FU && void 0 === pU) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === pU && (pU = UU.byteLength), !(UU instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== jU && "delta" !== jU) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(eU)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(nU) || nU < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(OU)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(pU) || pU < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== KU && ("object" !== typeof KU || !KU)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== KU?.alpha && !(KU.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== KU?.alphaByteLength && (!Number.isInteger(KU.alphaByteLength) || KU.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = pU, this.sideData = KU ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === FU
      }
      get microsecondTimestamp() {
        return Math.trunc(nU.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(nU.u * this.duration)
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
      static fromEncodedChunk(UU, jU) {
        if (!(UU instanceof EncodedVideoChunk || UU instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const eU = new Uint8Array(UU.byteLength);
        return UU.copyTo(eU), new OU(eU, UU.type, UU.timestamp / 1e6, (UU.duration ?? 0) / 1e6, void 0, void 0, jU)
      }
      clone(UU) {
        if (void 0 !== UU && ("object" !== typeof UU || null === UU)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== UU?.data && !(UU.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== UU?.type && "key" !== UU.type && "delta" !== UU.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== UU?.timestamp && !Number.isFinite(UU.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== UU?.duration && !Number.isFinite(UU.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== UU?.sequenceNumber && !Number.isFinite(UU.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== UU?.sideData && ("object" !== typeof UU.sideData || null === UU.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new OU(UU?.data ?? this.data, UU?.type ?? this.type, UU?.timestamp ?? this.timestamp, UU?.duration ?? this.duration, UU?.sequenceNumber ?? this.sequenceNumber, this.byteLength, UU?.sideData ?? this.sideData)
      }
    }
  },
  43054: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => ZU,
      d: () => lU,
      g: () => iU,
      j: () => VU,
      n: () => DU
    });
    var nU = eU(42958),
      FU = eU(43003),
      OU = function(UU, jU, eU) {
        if (null !== jU && void 0 !== jU) {
          if ("object" !== typeof jU && "function" !== typeof jU) throw new TypeError("Object expected.");
          var nU, FU;
          if (eU) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            nU = jU[Symbol.asyncDispose]
          }
          if (void 0 === nU) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            nU = jU[Symbol.dispose], eU && (FU = nU)
          }
          if ("function" !== typeof nU) throw new TypeError("Object not disposable.");
          FU && (nU = function() {
            try {
              FU.call(this)
            } catch (UU) {
              return Promise.reject(UU)
            }
          }), UU.stack.push({
            value: jU,
            dispose: nU,
            async: eU
          })
        } else eU && UU.stack.push({
          async: !0
        });
        return jU
      },
      pU = function(UU) {
        return function(jU) {
          function eU(eU) {
            jU.error = jU.hasError ? new UU(eU, jU.error, "An error was suppressed during disposal.") : eU, jU.hasError = !0
          }
          var nU, FU = 0;
          return function UU() {
            for (; nU = jU.stack.pop();) try {
              if (!nU.async && 1 === FU) return FU = 0, jU.stack.push(nU), Promise.resolve().then(UU);
              if (nU.dispose) {
                var OU = nU.dispose.call(nU.value);
                if (nU.async) return FU |= 2, Promise.resolve(OU).then(UU, (function(jU) {
                  return eU(jU), UU()
                }))
              } else FU |= 1
            } catch (pU) {
              eU(pU)
            }
            if (1 === FU) return jU.hasError ? Promise.reject(jU.error) : Promise.resolve();
            if (jU.hasError) throw jU.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(UU, jU, eU) {
        var nU = new Error(eU);
        return nU.name = "SuppressedError", nU.error = UU, nU.suppressed = jU, nU
      });
    (0, nU.rc)();
    let KU = -1 / 0,
      TU = -1 / 0,
      wU = null;
    "undefined" !== typeof FinalizationRegistry && (wU = new FinalizationRegistry((UU => {
      const jU = performance.now();
      "video" === UU.type ? (jU - KU >= 1e3 && (FU.b._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), KU = jU), "undefined" !== typeof VideoFrame && UU.data instanceof VideoFrame && UU.data.close()) : (jU - TU >= 1e3 && (FU.b._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), TU = jU), "undefined" !== typeof AudioData && UU.data instanceof AudioData && UU.data.close())
    })));
    class qU {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const uU = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      AU = new Set(uU);
    class lU {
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
        return Math.trunc(nU.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(nU.u * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(UU, jU) {
        if (this._closed = !1, UU instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && UU instanceof SharedArrayBuffer || ArrayBuffer.isView(UU)) {
          if (!jU || "object" !== typeof jU) throw new TypeError("init must be an object.");
          if (void 0 === jU.format || !AU.has(jU.format)) throw new TypeError("init.format must be one of: " + uU.join(", "));
          if (!Number.isInteger(jU.codedWidth) || jU.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(jU.codedHeight) || jU.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== jU.rotation && ![0, 90, 180, 270].includes(jU.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== jU.flip && "boolean" !== typeof jU.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(jU.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== jU.duration && (!Number.isFinite(jU.duration) || jU.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== jU.layout) {
            if (!Array.isArray(jU.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const UU of jU.layout) {
              if (!UU || "object" !== typeof UU || Array.isArray(UU)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(UU.offset) || UU.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(UU.stride) || UU.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== jU.visibleRect && (0, nU.td)(jU.visibleRect, "init.visibleRect"), void 0 !== jU.displayWidth && (!Number.isInteger(jU.displayWidth) || jU.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== jU.displayHeight && (!Number.isInteger(jU.displayHeight) || jU.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== jU.displayWidth !== (void 0 !== jU.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = jU.format, this.rotation = jU.rotation ?? 0, this.flip = jU.flip ?? !1, this.timestamp = jU.timestamp, this.duration = jU.duration ?? 0;
          const eU = jU.layout ?? LU(jU.format, jU.codedWidth, jU.codedHeight);
          let FU = jU.colorSpace ?? null;
          null === FU && (FU = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: jU.visibleRect?.left ?? 0,
            top: jU.visibleRect?.top ?? 0,
            width: jU.visibleRect?.width ?? jU.codedWidth,
            height: jU.visibleRect?.height ?? jU.codedHeight
          }, void 0 !== jU.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? jU.displayWidth : jU.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? jU.displayHeight : jU.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = jU._doNotCopy ? (0, nU.nd)(UU) : (0, nU.nd)(UU).slice(), this._layout = eU, this.colorSpace = new fU(FU)
        } else if ("undefined" !== typeof VideoFrame && UU instanceof VideoFrame) {
          if (void 0 !== jU?.rotation && ![0, 90, 180, 270].includes(jU.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== jU?.flip && "boolean" !== typeof jU.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== jU?.timestamp && !Number.isFinite(jU?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== jU?.duration && (!Number.isFinite(jU.duration) || jU.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== jU?.visibleRect && (0, nU.td)(jU.visibleRect, "init.visibleRect"), this._data = UU, this._layout = null, this.format = UU.format, this.visibleRect = {
            left: UU.visibleRect?.x ?? 0,
            top: UU.visibleRect?.y ?? 0,
            width: UU.visibleRect?.width ?? UU.codedWidth,
            height: UU.visibleRect?.height ?? UU.codedHeight
          }, this.rotation = jU?.rotation ?? 0, this.flip = jU?.flip ?? !1, this.squarePixelWidth = UU.displayWidth, this.squarePixelHeight = UU.displayHeight, this.timestamp = jU?.timestamp ?? UU.timestamp / 1e6, this.duration = jU?.duration ?? (UU.duration ?? 0) / 1e6, this.colorSpace = new fU(UU.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && UU instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && UU instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && UU instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && UU instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && UU instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && UU instanceof OffscreenCanvas) {
          if (!jU || "object" !== typeof jU) throw new TypeError("init must be an object.");
          if (void 0 !== jU.rotation && ![0, 90, 180, 270].includes(jU.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== jU.flip && "boolean" !== typeof jU.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(jU.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== jU.duration && (!Number.isFinite(jU.duration) || jU.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== jU.visibleRect && (0, nU.td)(jU.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new lU(new VideoFrame(UU, {
            timestamp: Math.trunc(jU.timestamp * nU.u),
            duration: Math.trunc((jU.duration ?? 0) * nU.u) || void 0,
            visibleRect: jU.visibleRect && {
              x: jU.visibleRect.left,
              y: jU.visibleRect.top,
              width: jU.visibleRect.width,
              height: jU.visibleRect.height
            }
          }), jU);
          let eU = 0,
            FU = 0;
          if ("naturalWidth" in UU ? (eU = UU.naturalWidth, FU = UU.naturalHeight) : "videoWidth" in UU ? (eU = UU.videoWidth, FU = UU.videoHeight) : "width" in UU && (eU = Number(UU.width), FU = Number(UU.height)), !eU || !FU) throw new TypeError("Could not determine dimensions.");
          const OU = jU.visibleRect ?? {
              left: 0,
              top: 0,
              width: eU,
              height: FU
            },
            pU = new OffscreenCanvas(OU.width, OU.height),
            KU = pU.getContext("2d", {
              alpha: (0, nU.Bb)(),
              willReadFrequently: !0
            });
          if (!KU) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          KU.drawImage(UU, -OU.left, -OU.top), this._data = pU, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: OU.width,
            height: OU.height
          }, this.squarePixelWidth = OU.width, this.squarePixelHeight = OU.height, this.rotation = jU.rotation ?? 0, this.flip = jU.flip ?? !1, this.timestamp = jU.timestamp, this.duration = jU.duration ?? 0, this.colorSpace = new fU({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(UU instanceof qU)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!jU || "object" !== typeof jU) throw new TypeError("init must be an object.");
          if (void 0 !== jU.rotation && ![0, 90, 180, 270].includes(jU.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== jU.flip && "boolean" !== typeof jU.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(jU.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== jU.duration && (!Number.isFinite(jU.duration) || jU.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = UU, UU._referenceCount++, this.format = UU.getFormat(), null !== this.format && !uU.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: UU.getCodedWidth(),
              height: UU.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = UU.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = UU.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = jU.rotation ?? 0, this.flip = jU.flip ?? !1, this.timestamp = jU.timestamp, this.duration = jU.duration ?? 0, this.colorSpace = UU.getColorSpace()
        }
        this.encodeOptions = jU?.encodeOptions ?? {}, this.pixelAspectRatio = (0, nU._c)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), wU?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, nU.L)(null !== this._data), this._data instanceof qU ? new lU(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : tU(this._data) ? new lU(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, nU.L)(this._layout), new lU(this._data, {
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
        })) : new lU(this._data, {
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
        this._closed || (wU?.unregister(this), this._data instanceof qU ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : tU(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (RU(UU), this._closed) throw new Error("VideoSample is closed.");
        if (null == (UU.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (tU(this._data)) return this._data.allocationSize(UU);
        return cU(this, UU).allocationSize
      }
      async copyTo(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, nU.xb)(UU)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (RU(jU), this._closed) throw new Error("VideoSample is closed.");
        if (null == (jU.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, nU.L)(null !== this._data), tU(this._data)) return this._data.copyTo(UU, jU);
        if (jU.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(jU.format)) {
          if (!(this._data instanceof qU)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const eU = this.toVideoFrame(),
              nU = await eU.copyTo(UU, jU);
            return eU.close(), nU
          } {
            const eU = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const nU = OU(eU, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, jU.colorSpace ?? "srgb"), !1);
              if (!(nU instanceof lU)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(nU.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${nU.format}' instead.`);
              return await nU.copyTo(UU, jU)
            } catch (AU) {
              eU.error = AU, eU.hasError = !0
            } finally {
              pU(eU)
            }
          }
        }
        const eU = cU(this, jU);
        (0, nU.L)(this.format);
        const FU = (0, nU.nd)(UU);
        if (FU.byteLength < eU.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${eU.allocationSize}, Available: ${FU.byteLength}`);
        const KU = SU(this.format);
        let TU;
        if (this._data instanceof qU) {
          let UU = this._data.getDataPlanes();
          if ((0, nU.Ub)(UU) && (UU = await UU), !Array.isArray(UU) || UU.some((UU => !(UU.data instanceof Uint8Array) || !Number.isInteger(UU.stride) || UU.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          TU = UU
        } else if (this._data instanceof Uint8Array)(0, nU.L)(this._layout), (0, nU.L)(this._layout.length === KU.length), TU = this._layout.map(((UU, jU) => {
          const eU = Math.ceil(this.codedHeight / KU[jU].heightDivisor);
          return {
            data: this._data.subarray(UU.offset, UU.offset + UU.stride * eU),
            stride: UU.stride
          }
        }));
        else {
          const UU = this._data.getContext("2d");
          (0, nU.L)(UU);
          const jU = UU.getImageData(0, 0, this.codedWidth, this.codedHeight);
          TU = [{
            data: (0, nU.nd)(jU.data),
            stride: 4 * this.codedWidth
          }]
        }
        const wU = [],
          uU = KU.length;
        for (let nU = 0; nU < uU; nU++) {
          const UU = eU.computedLayouts[nU],
            jU = TU[nU].stride,
            OU = TU[nU].data;
          let pU = UU.sourceTop * jU;
          pU += UU.sourceLeftBytes;
          let KU = UU.destinationOffset;
          const qU = UU.sourceWidthBytes,
            uU = {
              offset: KU,
              stride: UU.destinationStride
            };
          for (let eU = 0; eU < UU.sourceHeight; eU++) {
            if (pU + qU > OU.byteLength) throw new Error("Source buffer OOB read.");
            if (KU + qU > FU.byteLength) throw new Error("Destination buffer OOB write.");
            const eU = OU.subarray(pU, pU + qU);
            FU.set(eU, KU), pU += jU, KU += UU.destinationStride
          }
          wU.push(uU)
        }
        if (void 0 !== jU.format) {
          const UU = this.format.startsWith("RGB") !== jU.format.startsWith("RGB"),
            nU = this.format.includes("X") && jU.format.includes("A");
          if (UU || nU)
            for (let jU = 0; jU < eU.allocationSize; jU += 4) {
              if (UU) {
                const UU = FU[jU],
                  eU = FU[jU + 2];
                FU[jU] = eU, FU[jU + 2] = UU
              }
              nU && (FU[jU + 3] = 255)
            }
        }
        return wU
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, nU.L)(null !== this._data), this._data instanceof qU) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const UU = this._data.getDataPlanes();
          if ((0, nU.Ub)(UU)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const jU = UU.reduce(((UU, jU) => UU + jU.data.byteLength), 0),
            eU = new Uint8Array(jU);
          let FU = 0;
          const OU = [];
          for (const nU of UU) eU.set(nU.data, FU), OU.push(FU), FU += nU.data.byteLength;
          return new VideoFrame(eU, {
            format: this.format,
            layout: UU.map(((UU, jU) => ({
              offset: OU[jU],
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
        return tU(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, nU.L)(this._layout), new VideoFrame(this._data, {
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
      draw(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
        let wU = 0,
          qU = 0,
          uU = this.displayWidth,
          AU = this.displayHeight,
          lU = 0,
          JU = 0,
          WU = this.displayWidth,
          aU = this.displayHeight;
        if (void 0 !== OU ? (wU = jU, qU = eU, uU = nU, AU = FU, lU = OU, JU = pU, void 0 !== KU ? (WU = KU, aU = TU) : (WU = uU, aU = AU)) : (lU = jU, JU = eU, void 0 !== nU && (WU = nU, aU = FU)), !("undefined" !== typeof CanvasRenderingContext2D && UU instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && UU instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(wU)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(qU)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(uU) || uU < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(AU) || AU < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(lU)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(JU)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(WU) || WU < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(aU) || aU < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: wU,
          sy: qU,
          sWidth: uU,
          sHeight: AU
        } = this._unmapSourceRegion(wU, qU, uU, AU, this.rotation, this.flip));
        const zU = this.toCanvasImageSource();
        UU.save();
        const fU = lU + WU / 2,
          tU = JU + aU / 2;
        UU.translate(fU, tU), this.flip && UU.scale(-1, 1), UU.rotate(this.rotation * Math.PI / 180);
        const HU = this.rotation % 180 === 0 ? 1 : WU / aU;
        UU.scale(1 / HU, HU), UU.drawImage(zU, wU, qU, uU, AU, -WU / 2, -aU / 2, WU, aU), UU.restore()
      }
      drawWithFit(UU, jU) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && UU instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && UU instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!jU || "object" !== typeof jU) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(jU.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== jU.rotation && ![0, 90, 180, 270].includes(jU.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== jU.flip && "boolean" !== typeof jU.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== jU.crop && DU(jU.crop, "options.");
        const eU = UU.canvas.width,
          nU = UU.canvas.height,
          FU = jU.rotation ?? this.rotation,
          OU = jU.flip ?? this.flip,
          [pU, KU] = FU % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let TU, wU, qU, uU, AU = jU.crop;
        AU && (AU = HU(AU, pU, KU));
        const {
          sx: lU,
          sy: JU,
          sWidth: WU,
          sHeight: aU
        } = this._unmapSourceRegion(jU.crop?.left ?? 0, jU.crop?.top ?? 0, jU.crop?.width ?? pU, jU.crop?.height ?? KU, FU, OU);
        if ("fill" === jU.fit) TU = 0, wU = 0, qU = eU, uU = nU;
        else {
          const [UU, FU] = jU.crop ? [jU.crop.width, jU.crop.height] : [pU, KU], OU = "contain" === jU.fit ? Math.min(eU / UU, nU / FU) : Math.max(eU / UU, nU / FU);
          qU = UU * OU, uU = FU * OU, TU = (eU - qU) / 2, wU = (nU - uU) / 2
        }
        UU.save();
        const zU = FU % 180 === 0 ? 1 : qU / uU;
        UU.translate(eU / 2, nU / 2), OU && UU.scale(-1, 1), UU.rotate(FU * Math.PI / 180), UU.scale(1 / zU, zU), UU.translate(-eU / 2, -nU / 2), UU.drawImage(this.toCanvasImageSource(), lU, JU, WU, aU, TU, wU, qU, uU), UU.restore()
      }
      _unmapSourceRegion(UU, jU, eU, nU, FU, OU) {
        if (OU) {
          UU = (FU % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - UU - eU
        }
        return 90 === FU ? [UU, jU, eU, nU] = [jU, this.squarePixelHeight - UU - eU, nU, eU] : 180 === FU ? [UU, jU] = [this.squarePixelWidth - UU - eU, this.squarePixelHeight - jU - nU] : 270 === FU && ([UU, jU, eU, nU] = [this.squarePixelWidth - jU - nU, UU, nU, eU]), {
          sx: UU,
          sy: jU,
          sWidth: eU,
          sHeight: nU
        }
      }
      _drawWithFitAndMipmapping(UU, jU, eU) {
        const nU = UU.width,
          FU = UU.height,
          [OU, pU] = eU.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          KU = eU.crop ? eU.crop.width : OU,
          TU = eU.crop ? eU.crop.height : pU;
        let wU = 0;
        2 * nU < KU && 2 * FU < TU && (wU = Math.floor(Math.log2(Math.min(KU / nU, TU / FU))));
        const qU = nU * 2 ** wU,
          uU = FU * 2 ** wU,
          {
            canvas: AU,
            context: lU,
            isNew: JU
          } = wU > 0 ? zU(qU, uU) : {
            canvas: UU,
            context: jU,
            isNew: eU.targetIsFresh
          };
        lU.imageSmoothingQuality = "high", eU.fillBlack ? (lU.fillStyle = "black", lU.fillRect(0, 0, qU, uU)) : JU || lU.clearRect(0, 0, qU, uU), this.drawWithFit(lU, {
          fit: eU.fit,
          rotation: eU.rotation,
          flip: eU.flip,
          crop: eU.crop
        }), lU.globalCompositeOperation = "copy";
        for (let WU = wU; WU > 1; WU--) {
          const UU = nU * 2 ** WU,
            jU = FU * 2 ** WU;
          lU.drawImage(AU, 0, 0, UU, jU, 0, 0, UU / 2, jU / 2)
        }
        lU.globalCompositeOperation = "source-over", wU > 0 && (jU.imageSmoothingQuality = "high", jU.globalCompositeOperation = "copy", jU.drawImage(AU, 0, 0, 2 * nU, 2 * FU, 0, 0, nU, FU), jU.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, nU.L)(null !== this._data), this._data instanceof qU || this._data instanceof Uint8Array) {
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
        if (void 0 !== UU.crop && DU(UU.crop, "options."), void 0 !== UU.alpha && !["keep", "discard"].includes(UU.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: jU,
          flip: eU
        } = (0, nU.eb)(this.rotation, this.flip, UU.rotate ?? 0, UU.flip ?? !1), [FU, OU] = jU % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let pU = UU.crop;
        pU && (pU = HU(pU, FU, OU));
        const KU = pU ? pU.width : FU,
          TU = pU ? pU.height : OU,
          wU = KU / TU;
        let qU, uU;
        void 0 !== UU.width && void 0 === UU.height ? (qU = UU.width, uU = qU / wU) : void 0 === UU.width && void 0 !== UU.height ? (uU = UU.height, qU = uU * wU) : void 0 !== UU.width && void 0 !== UU.height ? (qU = UU.width, uU = UU.height) : (qU = KU, uU = TU), qU = (0, nU.Oc)(qU, UU.roundDimensionsTo ?? 1), uU = (0, nU.Oc)(uU, UU.roundDimensionsTo ?? 1);
        const AU = {
          width: qU,
          height: uU,
          fit: UU.fit ?? "fill",
          rotation: jU,
          flip: eU,
          crop: pU ?? {
            left: 0,
            top: 0,
            width: FU,
            height: OU
          },
          alpha: UU.alpha ?? "keep"
        };
        for (const lU of JU) {
          let UU = lU(this, AU);
          if ((0, nU.Ub)(UU) && (UU = await UU), null !== UU) return UU
        }
        const {
          canvas: WU,
          context: aU,
          isNew: fU
        } = zU(AU.width, AU.height);
        return this._drawWithFitAndMipmapping(WU, aU, {
          fit: AU.fit,
          rotation: AU.rotation,
          flip: AU.flip,
          crop: AU.crop,
          targetIsFresh: fU,
          fillBlack: "discard" === AU.alpha
        }), new lU(WU, {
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
    const JU = [],
      WU = [];
    let aU = 0;
    const zU = (UU, jU) => {
      for (const nU of WU)
        if (nU.canvas.width === UU && nU.canvas.height === jU) return nU.age = aU++, {
          canvas: nU.canvas,
          context: nU.context,
          isNew: !1
        };
      let eU;
      if ("undefined" !== typeof OffscreenCanvas) eU = new OffscreenCanvas(UU, jU);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        eU = document.createElement("canvas"), eU.width = UU, eU.height = jU
      }
      const FU = eU.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!FU) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return WU.length >= 3 && WU.splice((0, nU.H)(WU, (UU => UU.age)), 1), WU.push({
        canvas: eU,
        context: FU,
        age: aU++
      }), {
        canvas: eU,
        context: FU,
        isNew: !0
      }
    };
    class fU {
      constructor(UU) {
        if (void 0 !== UU) {
          if (!UU || "object" !== typeof UU) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const jU = Object.keys(nU.e);
          if (null != UU.primaries && !jU.includes(UU.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${jU.join(", ")}.`);
          const eU = Object.keys(nU.w);
          if (null != UU.transfer && !eU.includes(UU.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${eU.join(", ")}.`);
          const FU = Object.keys(nU.p);
          if (null != UU.matrix && !FU.includes(UU.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${FU.join(", ")}.`);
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
    const tU = UU => "undefined" !== typeof VideoFrame && UU instanceof VideoFrame,
      HU = (UU, jU, eU) => {
        const FU = Math.min(UU.left, jU),
          OU = Math.min(UU.top, eU),
          pU = Math.min(UU.width, jU - FU),
          KU = Math.min(UU.height, eU - OU);
        return (0, nU.L)(pU >= 0), (0, nU.L)(KU >= 0), {
          left: FU,
          top: OU,
          width: pU,
          height: KU
        }
      },
      DU = (UU, jU) => {
        if (!UU || "object" !== typeof UU) throw new TypeError(jU + "crop, when provided, must be an object.");
        if (!Number.isInteger(UU.left) || UU.left < 0) throw new TypeError(jU + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(UU.top) || UU.top < 0) throw new TypeError(jU + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(UU.width) || UU.width < 0) throw new TypeError(jU + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(UU.height) || UU.height < 0) throw new TypeError(jU + "crop.height must be a non-negative integer.")
      },
      RU = UU => {
        if (!UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (void 0 !== UU.colorSpace && !["display-p3", "srgb"].includes(UU.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== UU.format && "string" !== typeof UU.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== UU.layout) {
          if (!Array.isArray(UU.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const jU of UU.layout) {
            if (!jU || "object" !== typeof jU) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(jU.offset) || jU.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(jU.stride) || jU.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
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
      LU = (UU, jU, eU) => {
        const nU = SU(UU),
          FU = [];
        let OU = 0;
        for (const pU of nU) {
          const UU = Math.ceil(jU / pU.widthDivisor),
            nU = Math.ceil(eU / pU.heightDivisor),
            KU = UU * pU.sampleBytes,
            TU = KU * nU;
          FU.push({
            offset: OU,
            stride: KU
          }), OU += TU
        }
        return FU
      },
      SU = UU => {
        const jU = (UU, jU, eU, nU, FU) => {
          const OU = [{
            sampleBytes: UU,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: jU,
            widthDivisor: eU,
            heightDivisor: nU
          }, {
            sampleBytes: jU,
            widthDivisor: eU,
            heightDivisor: nU
          }];
          return FU && OU.push({
            sampleBytes: UU,
            widthDivisor: 1,
            heightDivisor: 1
          }), OU
        };
        switch (UU) {
          case "I420":
            return jU(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return jU(2, 2, 2, 2, !1);
          case "I420A":
            return jU(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return jU(2, 2, 2, 2, !0);
          case "I422":
            return jU(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return jU(2, 2, 2, 1, !1);
          case "I422A":
            return jU(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return jU(2, 2, 2, 1, !0);
          case "I444":
            return jU(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return jU(2, 2, 1, 1, !1);
          case "I444A":
            return jU(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return jU(2, 2, 1, 1, !0);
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
            (0, nU.J)(UU), (0, nU.L)(!1)
        }
      },
      cU = (UU, jU) => {
        const eU = {
            left: 0,
            top: 0,
            width: UU.codedWidth,
            height: UU.codedHeight
          },
          nU = jU.rect,
          FU = NU(eU, nU, UU.codedWidth, UU.codedHeight, UU.format),
          OU = jU.layout;
        let pU;
        if (jU.format && jU.format !== UU.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(jU.format)) throw new Error("NotSupportedError: Invalid destination format.");
          pU = jU.format
        } else pU = UU.format;
        return oU(FU, pU, OU)
      },
      NU = (UU, jU, eU, nU, FU) => {
        const OU = {
          ...UU
        };
        if (void 0 !== jU) {
          if (0 === jU.width || 0 === jU.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((jU.x || 0) + (jU.width || 0) > eU) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((jU.y || 0) + (jU.height || 0) > nU) throw new TypeError("visibleRect exceeds codedHeight.");
          OU.x = jU.x || 0, OU.y = jU.y || 0, OU.width = jU.width || 0, OU.height = jU.height || 0
        }
        if (!XU(FU, OU)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return OU
      },
      XU = (UU, jU) => {
        if (null === UU) return !0;
        const eU = SU(UU);
        for (let nU = 0; nU < eU.length; nU++) {
          const UU = eU[nU],
            FU = UU.widthDivisor,
            OU = UU.heightDivisor;
          if ((jU.x || 0) % FU !== 0) return !1;
          if ((jU.y || 0) % OU !== 0) return !1
        }
        return !0
      },
      oU = (UU, jU, eU) => {
        const nU = SU(jU),
          FU = nU.length;
        if (void 0 !== eU && eU.length !== FU) throw new TypeError(`Layout must have ${FU} planes.`);
        let OU = 0;
        const pU = [],
          KU = [];
        for (let TU = 0; TU < FU; TU++) {
          const jU = nU[TU],
            FU = jU.sampleBytes,
            wU = jU.widthDivisor,
            qU = jU.heightDivisor,
            uU = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (uU.sourceTop = Math.ceil(Math.trunc(UU.y || 0) / qU), uU.sourceHeight = Math.ceil(Math.trunc(UU.height || 0) / qU), uU.sourceLeftBytes = Math.floor(Math.trunc(UU.x || 0) / wU) * FU, uU.sourceWidthBytes = Math.floor(Math.trunc(UU.width || 0) / wU) * FU, void 0 !== eU) {
            const UU = eU[TU];
            if (UU.stride < uU.sourceWidthBytes) throw new TypeError(`Stride for plane ${TU} is too small.`);
            uU.destinationOffset = UU.offset, uU.destinationStride = UU.stride
          } else uU.destinationOffset = OU, uU.destinationStride = uU.sourceWidthBytes;
          const AU = uU.destinationStride * uU.sourceHeight + uU.destinationOffset;
          if (AU > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          KU.push(AU), OU = Math.max(OU, AU);
          for (let UU = 0; UU < TU; UU++) {
            const jU = pU[UU];
            if (!(KU[TU] <= jU.destinationOffset || KU[UU] <= uU.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          pU.push(uU)
        }
        return {
          allocationSize: OU,
          computedLayouts: pU
        }
      },
      EU = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class BU {
      constructor() {
        this._referenceCount = 0
      }
    }
    class ZU {
      get microsecondTimestamp() {
        return Math.trunc(nU.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(nU.u * this.duration)
      }
      constructor(UU) {
        if (this._closed = !1, hU(UU)) {
          if (null === UU.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = UU, this.format = UU.format, this.sampleRate = UU.sampleRate, this.numberOfFrames = UU.numberOfFrames, this.numberOfChannels = UU.numberOfChannels, this.timestamp = UU.timestamp / 1e6, this.duration = UU.numberOfFrames / UU.sampleRate
        } else if (UU instanceof BU) {
          if (this._data = UU, UU._referenceCount++, this.format = UU.getFormat(), !EU.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = UU.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = UU.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = UU.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = UU.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!UU || "object" !== typeof UU) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!EU.has(UU.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(UU.sampleRate) || UU.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(UU.numberOfChannels) || 0 === UU.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(UU?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const jU = UU.data.byteLength / (rU(UU.format) * UU.numberOfChannels);
          if (!Number.isInteger(jU)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let eU;
          if (this.format = UU.format, this.sampleRate = UU.sampleRate, this.numberOfFrames = jU, this.numberOfChannels = UU.numberOfChannels, this.timestamp = UU.timestamp, this.duration = jU / UU.sampleRate, UU.data instanceof ArrayBuffer) eU = new Uint8Array(UU.data);
          else {
            if (!ArrayBuffer.isView(UU.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            eU = new Uint8Array(UU.data.buffer, UU.data.byteOffset, UU.data.byteLength)
          }
          const nU = this.numberOfFrames * this.numberOfChannels * rU(this.format);
          if (eU.byteLength < nU) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = eU
        }
        wU?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(UU) {
        if (!UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (!Number.isInteger(UU.planeIndex) || UU.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== UU.format && !EU.has(UU.format)) throw new TypeError("Invalid format.");
        if (void 0 !== UU.frameOffset && (!Number.isInteger(UU.frameOffset) || UU.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== UU.frameCount && (!Number.isInteger(UU.frameCount) || UU.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const jU = UU.format ?? this.format,
          eU = UU.frameOffset ?? 0;
        if (eU >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const nU = void 0 !== UU.frameCount ? UU.frameCount : this.numberOfFrames - eU;
        if (nU > this.numberOfFrames - eU) throw new RangeError("frameCount out of range");
        const FU = rU(jU),
          OU = YU(jU);
        if (OU && UU.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!OU && 0 !== UU.planeIndex) throw new RangeError("planeIndex out of range");
        return (OU ? nU : nU * this.numberOfChannels) * FU
      }
      copyTo(UU, jU) {
        if (!(0, nU.xb)(UU)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!jU || "object" !== typeof jU) throw new TypeError("options must be an object.");
        if (!Number.isInteger(jU.planeIndex) || jU.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== jU.format && !EU.has(jU.format)) throw new TypeError("Invalid format.");
        if (void 0 !== jU.frameOffset && (!Number.isInteger(jU.frameOffset) || jU.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== jU.frameCount && (!Number.isInteger(jU.frameCount) || jU.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: eU,
          frameCount: FU,
          frameOffset: OU
        } = jU;
        let {
          planeIndex: pU
        } = jU, KU = this.format;
        const TU = eU ?? this.format;
        if (!TU) throw new Error("Destination format not determined");
        const wU = this.numberOfFrames,
          qU = this.numberOfChannels,
          uU = OU ?? 0;
        if (uU >= wU) throw new RangeError("frameOffset out of range");
        const AU = void 0 !== FU ? FU : wU - uU;
        if (AU > wU - uU) throw new RangeError("frameCount out of range");
        const lU = rU(TU),
          JU = YU(TU);
        if (JU && pU >= qU) throw new RangeError("planeIndex out of range");
        if (!JU && 0 !== pU) throw new RangeError("planeIndex out of range");
        const WU = (JU ? AU : AU * qU) * lU;
        if (UU.byteLength < WU) throw new RangeError("Destination buffer is too small");
        const aU = (0, nU.ld)(UU),
          zU = GU(TU);
        if (hU(this._data)) {
          if ((0, nU.Wb)() && qU > 2 && TU !== KU) return void yU(this._data, aU, KU, TU, qU, pU, uU, AU);
          try {
            return void this._data.copyTo(UU, {
              planeIndex: pU,
              frameOffset: uU,
              frameCount: AU,
              format: TU
            })
          } catch (LU) {
            if ("f32-planar" === TU) throw LU;
            KU = "f32-planar"
          }
        }
        const fU = IU(KU),
          tU = rU(KU),
          HU = YU(KU);
        let DU;
        if (this._data instanceof BU) {
          const UU = UU => {
            const jU = this._data.getDataPlane(UU);
            if (!(jU instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const eU = wU * tU * (HU ? 1 : qU);
            if (jU.byteLength !== eU) throw new TypeError(`Data plane ${UU} has invalid size. Expected exactly ${eU} bytes, got ${jU.byteLength} bytes.`);
            return jU
          };
          if (HU)
            if (JU) DU = UU(pU), pU = 0;
            else {
              DU = new Uint8Array(wU * tU * qU);
              for (let jU = 0; jU < qU; jU++) {
                const eU = UU(jU);
                DU.set(eU, jU * wU * tU)
              }
            }
          else DU = UU(0)
        } else if (this._data instanceof Uint8Array) DU = this._data;
        else if ((0, nU.L)("f32-planar" === KU), JU) DU = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: pU
        })), this._data.copyTo(DU, {
          format: "f32-planar",
          planeIndex: pU
        }), pU = 0;
        else {
          DU = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * qU);
          for (let UU = 0; UU < qU; UU++) this._data.copyTo(DU.subarray(UU * wU * tU, (UU + 1) * wU * tU), {
            format: "f32-planar",
            planeIndex: UU
          })
        }
        const RU = (0, nU.ld)(DU);
        for (let nU = 0; nU < AU; nU++)
          if (JU) {
            let UU;
            UU = HU ? (pU * wU + (nU + uU)) * tU : ((nU + uU) * qU + pU) * tU;
            zU(aU, nU * lU, fU(RU, UU))
          } else
            for (let UU = 0; UU < qU; UU++) {
              let jU;
              jU = HU ? (UU * wU + (nU + uU)) * tU : ((nU + uU) * qU + UU) * tU;
              zU(aU, (nU * qU + UU) * lU, fU(RU, jU))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof BU) {
          const UU = new ZU(this._data);
          return UU.setTimestamp(this.timestamp), UU
        }
        if (hU(this._data)) {
          const UU = new ZU(this._data.clone());
          return UU.setTimestamp(this.timestamp), UU
        }
        return new ZU({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(UU) || UU < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(jU) || jU < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (UU > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (jU > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (jU < UU) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const eU = jU - UU,
          nU = rU(this.format);
        let FU;
        if (YU(this.format)) {
          const jU = eU * nU;
          if (FU = new Uint8Array(jU * this.numberOfChannels), eU > 0)
            for (let nU = 0; nU < this.numberOfChannels; nU++) this.copyTo(FU.subarray(nU * jU, (nU + 1) * jU), {
              planeIndex: nU,
              format: this.format,
              frameOffset: UU,
              frameCount: eU
            })
        } else FU = new Uint8Array(eU * this.numberOfChannels * nU), eU > 0 && this.copyTo(FU, {
          planeIndex: 0,
          format: this.format,
          frameOffset: UU,
          frameCount: eU
        });
        return new ZU({
          data: FU,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + UU / this.sampleRate
        })
      }
      close() {
        this._closed || (wU?.unregister(this), this._data instanceof BU ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : hU(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof BU ? this._createAudioDataFromData() : hU(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (YU(this.format)) {
          const UU = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            jU = new ArrayBuffer(UU * this.numberOfChannels);
          for (let eU = 0; eU < this.numberOfChannels; eU++) this.copyTo(new Uint8Array(jU, eU * UU, UU), {
            planeIndex: eU,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: jU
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
          jU = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let eU = 0; eU < this.numberOfChannels; eU++) this.copyTo(jU, {
          planeIndex: eU,
          format: "f32-planar"
        }), UU.copyToChannel(jU, eU);
        return UU
      }
      setTimestamp(UU) {
        if (!Number.isFinite(UU)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = UU
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(UU, jU) {
        if (!(UU instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const eU = UU.numberOfChannels,
          nU = UU.sampleRate,
          FU = UU.length,
          OU = Math.floor(24e4 / eU);
        let pU = 0,
          KU = FU;
        for (; KU > 0;) {
          const FU = Math.min(OU, KU),
            TU = new Float32Array(eU * FU);
          for (let jU = 0; jU < eU; jU++) UU.copyFromChannel(TU.subarray(jU * FU, (jU + 1) * FU), jU, pU);
          yield new ZU({
            format: "f32-planar",
            sampleRate: nU,
            numberOfFrames: FU,
            numberOfChannels: eU,
            timestamp: jU + pU / nU,
            data: TU
          }), pU += FU, KU -= FU
        }
      }
      static fromAudioBuffer(UU, jU) {
        if (!(UU instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const eU = UU.numberOfChannels,
          nU = UU.sampleRate,
          FU = UU.length,
          OU = Math.floor(24e4 / eU);
        let pU = 0,
          KU = FU;
        const TU = [];
        for (; KU > 0;) {
          const FU = Math.min(OU, KU),
            wU = new Float32Array(eU * FU);
          for (let jU = 0; jU < eU; jU++) UU.copyFromChannel(wU.subarray(jU * FU, (jU + 1) * FU), jU, pU);
          const qU = new ZU({
            format: "f32-planar",
            sampleRate: nU,
            numberOfFrames: FU,
            numberOfChannels: eU,
            timestamp: jU + pU / nU,
            data: wU
          });
          TU.push(qU), pU += FU, KU -= FU
        }
        return TU
      }
    }
    const rU = UU => {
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
      YU = UU => {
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
      IU = UU => {
        switch (UU) {
          case "u8":
          case "u8-planar":
            return (UU, jU) => (UU.getUint8(jU) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (UU, jU) => UU.getInt16(jU, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (UU, jU) => UU.getInt32(jU, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (UU, jU) => UU.getFloat32(jU, !0)
        }
      },
      GU = UU => {
        switch (UU) {
          case "u8":
          case "u8-planar":
            return (UU, jU, eU) => UU.setUint8(jU, (0, nU.V)(Math.round(128 * eU) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (UU, jU, eU) => UU.setInt16(jU, (0, nU.V)(Math.round(32768 * eU), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (UU, jU, eU) => UU.setInt32(jU, (0, nU.V)(Math.round(2147483648 * eU), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (UU, jU, eU) => UU.setFloat32(jU, eU, !0)
        }
      },
      hU = UU => "undefined" !== typeof AudioData && UU instanceof AudioData,
      VU = UU => {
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
      yU = (UU, jU, eU, FU, OU, pU, KU, TU) => {
        const wU = IU(eU),
          qU = GU(FU),
          uU = rU(eU),
          AU = rU(FU),
          lU = YU(eU);
        if (YU(FU))
          if (lU) {
            const FU = new ArrayBuffer(TU * uU),
              OU = (0, nU.ld)(FU);
            UU.copyTo(FU, {
              planeIndex: pU,
              frameOffset: KU,
              frameCount: TU,
              format: eU
            });
            for (let UU = 0; UU < TU; UU++) {
              qU(jU, UU * AU, wU(OU, UU * uU))
            }
          } else {
            const FU = new ArrayBuffer(TU * OU * uU),
              lU = (0, nU.ld)(FU);
            UU.copyTo(FU, {
              planeIndex: 0,
              frameOffset: KU,
              frameCount: TU,
              format: eU
            });
            for (let UU = 0; UU < TU; UU++) {
              qU(jU, UU * AU, wU(lU, (UU * OU + pU) * uU))
            }
          }
        else if (lU) {
          const FU = new ArrayBuffer(TU * uU),
            pU = (0, nU.ld)(FU);
          for (let nU = 0; nU < OU; nU++) {
            UU.copyTo(FU, {
              planeIndex: nU,
              frameOffset: KU,
              frameCount: TU,
              format: eU
            });
            for (let UU = 0; UU < TU; UU++) {
              qU(jU, (UU * OU + nU) * AU, wU(pU, UU * uU))
            }
          }
        } else {
          const FU = new ArrayBuffer(TU * OU * uU),
            pU = (0, nU.ld)(FU);
          UU.copyTo(FU, {
            planeIndex: 0,
            frameOffset: KU,
            frameCount: TU,
            format: eU
          });
          for (let UU = 0; UU < TU; UU++)
            for (let eU = 0; eU < OU; eU++) {
              const nU = UU * OU + eU;
              qU(jU, nU * AU, wU(pU, nU * uU))
            }
        }
      },
      iU = (UU, jU) => {
        const eU = UU.allocationSize({
            format: jU,
            planeIndex: 0
          }),
          nU = new ArrayBuffer(eU);
        return UU.copyTo(nU, {
          format: jU,
          planeIndex: 0
        }), new ZU({
          data: nU,
          format: jU,
          numberOfChannels: UU.numberOfChannels,
          sampleRate: UU.sampleRate,
          timestamp: UU.timestamp,
          duration: UU.duration
        })
      }
  },
  43014: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      d: () => wU,
      e: () => OU,
      f: () => TU
    });
    const nU = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      FU = /^WEBVTT(.|\n)*?\n{2}/,
      OU = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class pU {
      constructor(UU) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = UU
      }
      parse(UU) {
        let jU;
        if (UU = UU.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), nU.lastIndex = 0, !this.preambleText) {
          if (!FU.test(UU)) throw new Error("WebVTT preamble incorrect.");
          jU = nU.exec(UU);
          const eU = UU.slice(0, jU?.index ?? UU.length).trimEnd();
          if (!eU) throw new Error("No WebVTT preamble provided.");
          this.preambleText = eU, jU && (UU = UU.slice(jU.index), nU.lastIndex = 0)
        }
        for (; jU = nU.exec(UU);) {
          const eU = UU.slice(0, jU.index),
            FU = jU[1],
            OU = jU.index + jU[0].length,
            pU = UU.indexOf("\n", OU) + 1,
            KU = UU.slice(OU, pU).trim();
          let wU = UU.indexOf("\n\n", OU); - 1 === wU && (wU = UU.length);
          const qU = TU(jU[2]),
            uU = TU(jU[3]) - qU,
            AU = UU.slice(pU, wU).trim();
          UU = UU.slice(wU).trimStart(), nU.lastIndex = 0;
          const lU = {
              timestamp: qU / 1e3,
              duration: uU / 1e3,
              text: AU,
              identifier: FU,
              settings: KU,
              notes: eU
            },
            JU = {};
          this.preambleEmitted || (JU.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(lU, JU)
        }
      }
    }
    const KU = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      TU = UU => {
        const jU = KU.exec(UU);
        if (!jU) throw new Error("Expected match.");
        return 36e5 * Number(jU[1] || "0") + 6e4 * Number(jU[2]) + 1e3 * Number(jU[3]) + Number(jU[4])
      },
      wU = UU => {
        const jU = Math.floor(UU / 36e5),
          eU = Math.floor(UU % 36e5 / 6e4),
          nU = Math.floor(UU % 6e4 / 1e3),
          FU = UU % 1e3;
        return jU.toString().padStart(2, "0") + ":" + eU.toString().padStart(2, "0") + ":" + nU.toString().padStart(2, "0") + "." + FU.toString().padStart(3, "0")
      }
  },
  43027: (UU, jU, eU) => {
    var nU;
    eU.d(jU, {
      b: () => wU,
      d: () => qU,
      f: () => AU,
      i: () => pU
    });
    var FU = eU(43035),
      OU = eU(42958);
    "undefined" !== typeof(nU || (nU = eU.t(FU, 2))) && (nU || (nU = eU.t(FU, 2)));
    class pU extends OU.j {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(UU) {
        !1 !== this._monotonicity && (this._monotonicity = UU)
      }
      _dispatchWrite(UU, jU) {
        this.onwrite?.(UU, jU), this._emit("write", {
          start: UU,
          end: jU
        })
      }
      slice(UU) {
        if (!Number.isInteger(UU) || UU < 0) throw new TypeError("offset must be a non-negative integer.");
        return new uU(this, UU)
      }
    }
    const KU = 65536,
      TU = 2 ** 32;
    class wU extends pU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !UU || "object" !== typeof UU) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== UU.onFinalize && "function" !== typeof UU.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = UU, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(KU, {
            maxByteLength: TU
          })
        } catch {
          this._buffer = new ArrayBuffer(KU), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(KU);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(UU) {
        let jU = this._buffer.byteLength;
        for (; jU < UU;) jU *= 2;
        if (jU !== this._buffer.byteLength) {
          if (jU > TU) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(jU);
          else {
            const UU = new ArrayBuffer(jU),
              eU = new Uint8Array(UU);
            eU.set(this._bytes, 0), this._buffer = UU, this._bytes = eU
          }
        }
      }
      _start() {}
      _write(UU, jU) {
        this._ensureSize(jU + UU.byteLength), this._bytes.set(UU, jU), this._maxPos = Math.max(this._maxPos, jU + UU.byteLength), this._dispatchWrite(jU, jU + UU.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(UU, jU) {
        return this._bytes.slice(UU, jU)
      }
    }
    class qU extends pU {
      _start() {}
      _write(UU, jU) {
        this._dispatchWrite(jU, jU + UU.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class uU extends pU {
      constructor(UU, jU) {
        super(), this._baseTarget = UU, this._offset = jU
      }
      _start() {}
      _write(UU, jU) {
        this._baseTarget._write(UU, this._offset + jU), this._dispatchWrite(jU, jU + UU.byteLength)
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
    class AU {
      constructor(UU, jU) {
        if (this.rootPath = UU, this.getTarget = jU, "string" !== typeof UU) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof jU) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43008: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU
    });
    const nU = "Mediabunny v1.61.3"
  },
  43023: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU
    });
    var nU = eU(42958);
    class FU {
      constructor(UU, jU) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, UU._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = UU, UU._setMonotonicity(jU), UU._writerAcquired = !0
      }
      start() {
        (0, nU.L)(!this.started), this.target._start(), this.started = !0
      }
      write(UU) {
        (0, nU.L)(this.started && !this.finalized), this.maybeTrackWrites(UU), this.target._write(UU, this.pos), this.pos += UU.byteLength
      }
      seek(UU) {
        this.pos = UU
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, nU.L)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, nU.L)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(UU) {
        if (!this.trackedWrites) return;
        let jU = this.getPos();
        if (jU < this.trackedStart) {
          if (jU + UU.byteLength <= this.trackedStart) return;
          UU = UU.subarray(this.trackedStart - jU), jU = 0
        }
        const eU = jU + UU.byteLength - this.trackedStart;
        let nU = this.trackedWrites.byteLength;
        for (; nU < eU;) nU *= 2;
        if (nU !== this.trackedWrites.byteLength) {
          const UU = new Uint8Array(nU);
          UU.set(this.trackedWrites, 0), this.trackedWrites = UU
        }
        this.trackedWrites.set(UU, jU - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, jU + UU.byteLength)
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