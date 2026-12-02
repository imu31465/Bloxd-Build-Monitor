/*! For license information please see e4gpbt.251.26b7396b.chunk.js.LICENSE.txt */
export const id = 251;
export const ids = [251];
export const modules = {
  42779: (VV, XV, PV) => {
    function tV() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function pV(VV) {
      return VV instanceof Uint8Array && (!tV() || !Buffer.isBuffer(VV))
    }

    function fV(VV) {
      return VV instanceof ArrayBuffer
    }

    function IV(VV) {
      return !!tV() && Buffer.isBuffer(VV)
    }
    var SV = PV(42784).d,
      gV = PV(42786).c,
      jV = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    XV.e = function(VV) {
      if (!pV(VV) && !fV(VV) && !IV(VV)) throw new TypeError(jV);
      var XV = !1,
        PV = !1;
      pV(VV) ? XV = !0 : fV(VV) && (PV = !0, VV = new Uint8Array(VV));
      var tV, SV, ZV, cV = new gV(VV),
        bV = cV.maxCompressedLength();
      if (XV ? (tV = new Uint8Array(bV), ZV = cV.compressToBuffer(tV)) : PV ? (tV = new ArrayBuffer(bV), SV = new Uint8Array(tV), ZV = cV.compressToBuffer(SV)) : (tV = Buffer.alloc(bV), ZV = cV.compressToBuffer(tV)), !tV.slice) {
        var kV = new Uint8Array(Array.prototype.slice.call(tV, 0, ZV));
        if (XV) return kV;
        if (PV) return kV.buffer;
        throw new Error("Not implemented")
      }
      return tV.slice(0, ZV)
    }
  },
  42786: (VV, XV) => {
    var PV = new Array(15);

    function tV(VV, XV) {
      return 506832829 * VV >>> XV
    }

    function pV(VV, XV) {
      return VV[XV] + (VV[XV + 1] << 8) + (VV[XV + 2] << 16) + (VV[XV + 3] << 24)
    }

    function fV(VV, XV, PV) {
      return VV[XV] === VV[PV] && VV[XV + 1] === VV[PV + 1] && VV[XV + 2] === VV[PV + 2] && VV[XV + 3] === VV[PV + 3]
    }

    function IV(VV, XV, PV, tV, pV) {
      return PV <= 60 ? (tV[pV] = PV - 1 << 2, pV += 1) : PV < 256 ? (tV[pV] = 240, tV[pV + 1] = PV - 1, pV += 2) : (tV[pV] = 244, tV[pV + 1] = PV - 1 & 255, tV[pV + 2] = PV - 1 >>> 8, pV += 3),
        function(VV, XV, PV, tV, pV) {
          var fV;
          for (fV = 0; fV < pV; fV++) PV[tV + fV] = VV[XV + fV]
        }(VV, XV, tV, pV, PV), pV + PV
    }

    function SV(VV, XV, PV, tV) {
      return tV < 12 && PV < 2048 ? (VV[XV] = 1 + (tV - 4 << 2) + (PV >>> 8 << 5), VV[XV + 1] = 255 & PV, XV + 2) : (VV[XV] = 2 + (tV - 1 << 2), VV[XV + 1] = 255 & PV, VV[XV + 2] = PV >>> 8, XV + 3)
    }

    function gV(VV, XV, PV, tV) {
      for (; tV >= 68;) XV = SV(VV, XV, PV, 64), tV -= 64;
      return tV > 64 && (XV = SV(VV, XV, PV, 60), tV -= 60), SV(VV, XV, PV, tV)
    }

    function jV(VV, XV, SV, jV, ZV) {
      for (var cV = 1; 1 << cV <= SV && cV <= 14;) cV += 1;
      var bV = 32 - (cV -= 1);
      "undefined" === typeof PV[cV] && (PV[cV] = new Uint16Array(1 << cV));
      var kV, LV = PV[cV];
      for (kV = 0; kV < LV.length; kV++) LV[kV] = 0;
      var TV, wV, nV, eV, sV, YV, UV, CV, lV, EV, OV = XV + SV,
        FV = XV,
        KV = XV,
        rV = !0;
      if (SV >= 15)
        for (TV = OV - 15, nV = tV(pV(VV, XV += 1), bV); rV;) {
          YV = 32, eV = XV;
          do {
            if (wV = nV, UV = YV >>> 5, YV += 1, eV = (XV = eV) + UV, XV > TV) {
              rV = !1;
              break
            }
            nV = tV(pV(VV, eV), bV), sV = FV + LV[wV], LV[wV] = XV - FV
          } while (!fV(VV, XV, sV));
          if (!rV) break;
          ZV = IV(VV, KV, XV - KV, jV, ZV);
          do {
            for (CV = XV, lV = 4; XV + lV < OV && VV[XV + lV] === VV[sV + lV];) lV += 1;
            if (XV += lV, ZV = gV(jV, ZV, CV - sV, lV), KV = XV, XV >= TV) {
              rV = !1;
              break
            }
            LV[tV(pV(VV, XV - 1), bV)] = XV - 1 - FV, sV = FV + LV[EV = tV(pV(VV, XV), bV)], LV[EV] = XV - FV
          } while (fV(VV, XV, sV));
          if (!rV) break;
          nV = tV(pV(VV, XV += 1), bV)
        }
      return KV < OV && (ZV = IV(VV, KV, OV - KV, jV, ZV)), ZV
    }

    function ZV(VV) {
      this.array = VV
    }
    ZV.prototype.maxCompressedLength = function() {
      var VV = this.array.length;
      return 32 + VV + Math.floor(VV / 6)
    }, ZV.prototype.compressToBuffer = function(VV) {
      var XV, PV = this.array,
        tV = PV.length,
        pV = 0,
        fV = 0;
      for (fV = function(VV, XV, PV) {
          do {
            XV[PV] = 127 & VV, (VV >>>= 7) > 0 && (XV[PV] += 128), PV += 1
          } while (VV > 0);
          return PV
        }(tV, VV, fV); pV < tV;) fV = jV(PV, pV, XV = Math.min(tV - pV, 65536), VV, fV), pV += XV;
      return fV
    }, XV.c = ZV
  },
  42784: (VV, XV) => {
    var PV = [0, 255, 65535, 16777215, 4294967295];

    function tV(VV, XV, PV, tV, pV) {
      var fV;
      for (fV = 0; fV < pV; fV++) PV[tV + fV] = VV[XV + fV]
    }

    function pV(VV, XV, PV, tV) {
      var pV;
      for (pV = 0; pV < tV; pV++) VV[XV + pV] = VV[XV - PV + pV]
    }

    function fV(VV) {
      this.array = VV, this.pos = 0
    }
    fV.prototype.readUncompressedLength = function() {
      for (var VV, XV, PV = 0, tV = 0; tV < 32 && this.pos < this.array.length;) {
        if (VV = this.array[this.pos], this.pos += 1, (XV = 127 & VV) << tV >>> tV !== XV) return -1;
        if (PV |= XV << tV, VV < 128) return PV;
        tV += 7
      }
      return -1
    }, fV.prototype.uncompressToBuffer = function(VV) {
      for (var XV, fV, IV, SV, gV = this.array, jV = gV.length, ZV = this.pos, cV = 0; ZV < gV.length;)
        if (XV = gV[ZV], ZV += 1, 0 === (3 & XV)) {
          if ((fV = 1 + (XV >>> 2)) > 60) {
            if (ZV + 3 >= jV) return !1;
            IV = fV - 60, fV = 1 + ((fV = gV[ZV] + (gV[ZV + 1] << 8) + (gV[ZV + 2] << 16) + (gV[ZV + 3] << 24)) & PV[IV]), ZV += IV
          }
          if (ZV + fV > jV) return !1;
          tV(gV, ZV, VV, cV, fV), ZV += fV, cV += fV
        } else {
          switch (3 & XV) {
            case 1:
              fV = 4 + (XV >>> 2 & 7), SV = gV[ZV] + (XV >>> 5 << 8), ZV += 1;
              break;
            case 2:
              if (ZV + 1 >= jV) return !1;
              fV = 1 + (XV >>> 2), SV = gV[ZV] + (gV[ZV + 1] << 8), ZV += 2;
              break;
            case 3:
              if (ZV + 3 >= jV) return !1;
              fV = 1 + (XV >>> 2), SV = gV[ZV] + (gV[ZV + 1] << 8) + (gV[ZV + 2] << 16) + (gV[ZV + 3] << 24), ZV += 4
          }
          if (0 === SV || SV > cV) return !1;
          pV(VV, cV, SV, fV), cV += fV
        } return !0
    }, XV.d = fV
  },
  38690: VV => {
    VV.exports = function(VV, XV, PV, tV) {
      var pV = self || window;
      try {
        try {
          var fV;
          try {
            fV = new pV.Blob([VV])
          } catch (jV) {
            (fV = new(pV.BlobBuilder || pV.WebKitBlobBuilder || pV.MozBlobBuilder || pV.MSBlobBuilder)).append(VV), fV = fV.getBlob()
          }
          var IV = pV.URL || pV.webkitURL,
            SV = IV.createObjectURL(fV),
            gV = new pV[XV](SV, PV);
          return IV.revokeObjectURL(SV), gV
        } catch (jV) {
          return new pV[XV]("data:application/javascript,".concat(encodeURIComponent(VV)), PV)
        }
      } catch (jV) {
        if (!tV) throw Error("Inline worker is not supported");
        return new pV[XV](tV, PV)
      }
    }
  },
  42916: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      f: () => pV,
      i: () => jV,
      m: () => kV,
      n: () => IV,
      q: () => LV
    });
    var tV = PV(42922);
    const pV = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      fV = [-1, 1, 2, 3, 4, 5, 6, 8],
      IV = VV => {
        if (!VV || VV.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const XV = new tV.d(VV),
          PV = SV(XV),
          {
            frequencyIndex: pV,
            sampleRate: IV
          } = gV(XV),
          jV = XV.readBits(4);
        let ZV = null;
        jV >= 1 && jV <= 7 && (ZV = fV[jV]);
        let cV = PV,
          bV = !1,
          kV = IV;
        if (5 === PV || 29 === PV) bV = 29 === PV, kV = gV(XV).sampleRate, cV = SV(XV), 22 === cV && XV.skipBits(4);
        else
          for (; XV.getBitsLeft() > 15;) {
            const VV = XV.pos;
            if (695 === XV.readBits(11)) {
              5 === SV(XV) && XV.readBits(1) && (kV = gV(XV).sampleRate, XV.getBitsLeft() > 11 && 1352 === XV.readBits(11) && (bV = !!XV.readBits(1)));
              break
            }
            XV.pos = VV + 1
          }
        return null !== ZV && ZV > 1 && (bV = !1), {
          objectType: PV,
          coreObjectType: cV,
          frequencyIndex: pV,
          channelConfiguration: jV,
          outputSampleRate: kV,
          outputNumberOfChannels: bV && 1 === ZV ? 2 : ZV
        }
      },
      SV = VV => {
        const XV = VV.readBits(5);
        return 31 === XV ? 32 + VV.readBits(6) : XV
      },
      gV = VV => {
        const XV = VV.readBits(4);
        return 15 === XV ? {
          frequencyIndex: XV,
          sampleRate: VV.readBits(24)
        } : {
          frequencyIndex: XV,
          sampleRate: XV < pV.length ? pV[XV] : null
        }
      },
      jV = VV => {
        const XV = 5 === VV.objectType || 29 === VV.objectType,
          PV = 29 === VV.objectType,
          pV = XV ? VV.outputSampleRate / 2 : VV.outputSampleRate,
          IV = PV ? 1 : VV.outputNumberOfChannels,
          SV = fV.indexOf(IV);
        if (-1 === SV) throw new TypeError(`Unsupported number of channels: ${VV.outputNumberOfChannels}`);
        let gV = 16;
        VV.objectType >= 32 && (gV += 6), 15 === bV(pV) && (gV += 24), XV && (gV += 9, 15 === bV(VV.outputSampleRate) && (gV += 24));
        const jV = Math.ceil(gV / 8),
          kV = new Uint8Array(jV),
          LV = new tV.d(kV);
        return ZV(LV, VV.objectType), cV(LV, pV), LV.writeBits(4, SV), XV && (cV(LV, VV.outputSampleRate), ZV(LV, 2)), LV.writeBits(3, 0), kV
      },
      ZV = (VV, XV) => {
        XV < 32 ? VV.writeBits(5, XV) : (VV.writeBits(5, 31), VV.writeBits(6, XV - 32))
      },
      cV = (VV, XV) => {
        const PV = bV(XV);
        VV.writeBits(4, PV), 15 === PV && VV.writeBits(24, XV)
      },
      bV = VV => {
        const XV = pV.indexOf(VV);
        return -1 === XV ? 15 : XV
      },
      kV = VV => {
        const XV = new Uint8Array(7),
          PV = new tV.d(XV),
          {
            coreObjectType: pV,
            frequencyIndex: fV,
            channelConfiguration: IV
          } = VV,
          SV = pV - 1;
        return PV.writeBits(12, 4095), PV.writeBits(1, 0), PV.writeBits(2, 0), PV.writeBits(1, 1), PV.writeBits(2, SV), PV.writeBits(4, fV), PV.writeBits(1, 0), PV.writeBits(3, IV), PV.writeBits(1, 0), PV.writeBits(1, 0), PV.writeBits(1, 0), PV.writeBits(1, 0), PV.skipBits(13), PV.writeBits(11, 2047), PV.writeBits(2, 0), {
          header: XV,
          bitstream: PV
        }
      },
      LV = (VV, XV) => {
        VV.pos = 30, VV.writeBits(13, XV)
      }
  },
  42922: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV
    });
    class tV {
      constructor(VV) {
        this.bytes = VV, this.pos = 0
      }
      seekToByte(VV) {
        this.pos = 8 * VV
      }
      readBit() {
        const VV = Math.floor(this.pos / 8),
          XV = this.bytes[VV] ?? 0,
          PV = 7 - (7 & this.pos),
          tV = (XV & 1 << PV) >> PV;
        return this.pos++, tV
      }
      readBits(VV) {
        if (1 === VV) return this.readBit();
        let XV = 0;
        for (let PV = 0; PV < VV; PV++) XV <<= 1, XV |= this.readBit();
        return XV
      }
      writeBits(VV, XV) {
        const PV = this.pos + VV;
        for (let tV = this.pos; tV < PV; tV++) {
          const VV = Math.floor(tV / 8);
          let pV = this.bytes[VV];
          const fV = 7 - (7 & tV);
          pV &= ~(1 << fV), pV |= (XV & 1 << PV - tV - 1) >> PV - tV - 1 << fV, this.bytes[VV] = pV
        }
        this.pos = PV
      }
      copyBits(VV, XV) {
        let PV = 0;
        for (; PV < VV - 7; PV += 8) this.writeBits(8, XV.readBits(8));
        const tV = VV - PV;
        tV > 0 && this.writeBits(tV, XV.readBits(tV))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const VV = this.pos / 8,
          XV = this.bytes[VV] ?? 0;
        return this.pos += 8, XV
      }
      skipBits(VV) {
        this.pos += VV
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const VV = new tV(this.bytes);
        return VV.pos = this.pos, VV
      }
    }
  },
  42929: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => mV,
      f: () => gV,
      h: () => VX,
      j: () => yV,
      m: () => jV,
      p: () => GV,
      s: () => LX,
      u: () => nV,
      w: () => eV,
      z: () => xV,
      A: () => UV,
      C: () => DV,
      G: () => AV,
      K: () => qV,
      H: () => sV,
      L: () => KV,
      M: () => LV,
      N: () => FV,
      Q: () => oV,
      U: () => bV,
      X: () => kV,
      $: () => HV,
      db: () => cX,
      hb: () => PX,
      jb: () => MV,
      mb: () => JV,
      pb: () => RV,
      tb: () => YV,
      ub: () => vV
    });
    var tV = PV(42927),
      pV = PV(42897),
      fV = PV(42932);
    const IV = [48e3, 44100, 32e3],
      SV = [24e3, 22050, 16e3];
    var gV, jV, ZV = PV(42922),
      cV = PV(42935);
    ! function(VV) {
      VV[VV.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", VV[VV.SLICE_DPA = 2] = "SLICE_DPA", VV[VV.SLICE_DPB = 3] = "SLICE_DPB", VV[VV.SLICE_DPC = 4] = "SLICE_DPC", VV[VV.IDR = 5] = "IDR", VV[VV.SEI = 6] = "SEI", VV[VV.SPS = 7] = "SPS", VV[VV.PPS = 8] = "PPS", VV[VV.AUD = 9] = "AUD", VV[VV.SPS_EXT = 13] = "SPS_EXT"
    }(gV || (gV = {})),
    function(VV) {
      VV[VV.RASL_N = 8] = "RASL_N", VV[VV.RASL_R = 9] = "RASL_R", VV[VV.BLA_W_LP = 16] = "BLA_W_LP", VV[VV.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", VV[VV.VPS_NUT = 32] = "VPS_NUT", VV[VV.SPS_NUT = 33] = "SPS_NUT", VV[VV.PPS_NUT = 34] = "PPS_NUT", VV[VV.AUD_NUT = 35] = "AUD_NUT", VV[VV.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", VV[VV.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(jV || (jV = {}));
    const bV = function*(VV) {
        let XV = 0,
          PV = -1;
        for (; XV < VV.length - 2;) {
          const tV = VV.indexOf(0, XV);
          if (-1 === tV || tV >= VV.length - 2) break;
          XV = tV;
          let pV = 0;
          XV + 3 < VV.length && 0 === VV[XV + 1] && 0 === VV[XV + 2] && 1 === VV[XV + 3] ? pV = 4 : 0 === VV[XV + 1] && 1 === VV[XV + 2] && (pV = 3), 0 !== pV ? (-1 !== PV && XV > PV && (yield {
            offset: PV,
            length: XV - PV
          }), PV = XV + pV, XV = PV) : XV++
        } - 1 !== PV && PV < VV.length && (yield {
          offset: PV,
          length: VV.length - PV
        })
      },
      kV = function*(VV, XV) {
        let PV = 0;
        const tV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
        for (; PV + XV <= VV.length;) {
          let VV;
          1 === XV ? VV = tV.getUint8(PV) : 2 === XV ? VV = tV.getUint16(PV, !1) : 3 === XV ? VV = (0, pV.yb)(tV, PV, !1) : ((0, pV.K)(4 === XV), VV = tV.getUint32(PV, !1)), PV += XV, yield {
            offset: PV,
            length: VV
          }, PV += VV
        }
      },
      LV = VV => 31 & VV,
      TV = VV => {
        const XV = [],
          PV = VV.length;
        for (let tV = 0; tV < PV; tV++) tV + 2 < PV && 0 === VV[tV] && 0 === VV[tV + 1] && 3 === VV[tV + 2] ? (XV.push(0, 0), tV += 2) : XV.push(VV[tV]);
        return new Uint8Array(XV)
      },
      wV = new Uint8Array([0, 0, 0, 1]),
      nV = VV => {
        const XV = VV.reduce(((VV, XV) => VV + wV.byteLength + XV.byteLength), 0),
          PV = new Uint8Array(XV);
        let tV = 0;
        for (const pV of VV) PV.set(wV, tV), tV += wV.byteLength, PV.set(pV, tV), tV += pV.byteLength;
        return PV
      },
      eV = (VV, XV) => {
        const PV = VV.reduce(((VV, PV) => VV + XV + PV.byteLength), 0),
          tV = new Uint8Array(PV);
        let fV = 0;
        for (const IV of VV) {
          const VV = new DataView(tV.buffer, tV.byteOffset, tV.byteLength);
          switch (XV) {
            case 1:
              VV.setUint8(fV, IV.byteLength);
              break;
            case 2:
              VV.setUint16(fV, IV.byteLength, !1);
              break;
            case 3:
              (0, pV.nd)(VV, fV, IV.byteLength, !1);
              break;
            case 4:
              VV.setUint32(fV, IV.byteLength, !1)
          }
          fV += XV, tV.set(IV, fV), fV += IV.byteLength
        }
        return tV
      },
      sV = VV => {
        try {
          const XV = [],
            PV = [],
            tV = [];
          for (const pV of bV(VV)) {
            const fV = VV.subarray(pV.offset, pV.offset + pV.length),
              IV = LV(fV[0]);
            IV === gV.SPS ? XV.push(fV) : IV === gV.PPS ? PV.push(fV) : IV === gV.SPS_EXT && tV.push(fV)
          }
          if (0 === XV.length) return null;
          if (0 === PV.length) return null;
          const fV = XV[0],
            IV = lV(fV);
          (0, pV.K)(null !== IV);
          const SV = 100 === IV.profileIdc || 110 === IV.profileIdc || 122 === IV.profileIdc || 144 === IV.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: IV.profileIdc,
            profileCompatibility: IV.constraintFlags,
            avcLevelIndication: IV.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: XV,
            pictureParameterSets: PV,
            chromaFormat: SV ? IV.chromaFormatIdc : null,
            bitDepthLumaMinus8: SV ? IV.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: SV ? IV.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: SV ? tV : null
          }
        } catch (XV) {
          return fV.d._error("Error building AVC Decoder Configuration Record:", XV), null
        }
      },
      YV = VV => {
        const XV = [];
        XV.push(VV.configurationVersion), XV.push(VV.avcProfileIndication), XV.push(VV.profileCompatibility), XV.push(VV.avcLevelIndication), XV.push(252 | 3 & VV.lengthSizeMinusOne), XV.push(224 | 31 & VV.sequenceParameterSets.length);
        for (const PV of VV.sequenceParameterSets) {
          const VV = PV.byteLength;
          XV.push(VV >> 8), XV.push(255 & VV);
          for (let tV = 0; tV < VV; tV++) XV.push(PV[tV])
        }
        XV.push(VV.pictureParameterSets.length);
        for (const PV of VV.pictureParameterSets) {
          const VV = PV.byteLength;
          XV.push(VV >> 8), XV.push(255 & VV);
          for (let tV = 0; tV < VV; tV++) XV.push(PV[tV])
        }
        if ((100 === VV.avcProfileIndication || 110 === VV.avcProfileIndication || 122 === VV.avcProfileIndication || 144 === VV.avcProfileIndication) && null !== VV.chromaFormat) {
          (0, pV.K)(null !== VV.bitDepthLumaMinus8), (0, pV.K)(null !== VV.bitDepthChromaMinus8), (0, pV.K)(null !== VV.sequenceParameterSetExt), XV.push(252 | 3 & VV.chromaFormat), XV.push(248 | 7 & VV.bitDepthLumaMinus8), XV.push(248 | 7 & VV.bitDepthChromaMinus8), XV.push(VV.sequenceParameterSetExt.length);
          for (const PV of VV.sequenceParameterSetExt) {
            const VV = PV.byteLength;
            XV.push(VV >> 8), XV.push(255 & VV);
            for (let tV = 0; tV < VV; tV++) XV.push(PV[tV])
          }
        }
        return new Uint8Array(XV)
      },
      UV = VV => {
        try {
          const XV = (0, pV.zd)(VV);
          let PV = 0;
          const tV = XV.getUint8(PV++),
            fV = XV.getUint8(PV++),
            IV = XV.getUint8(PV++),
            SV = XV.getUint8(PV++),
            gV = 3 & XV.getUint8(PV++),
            jV = 31 & XV.getUint8(PV++),
            ZV = [];
          for (let pV = 0; pV < jV; pV++) {
            const tV = XV.getUint16(PV, !1);
            PV += 2, ZV.push(VV.subarray(PV, PV + tV)), PV += tV
          }
          const cV = XV.getUint8(PV++),
            bV = [];
          for (let pV = 0; pV < cV; pV++) {
            const tV = XV.getUint16(PV, !1);
            PV += 2, bV.push(VV.subarray(PV, PV + tV)), PV += tV
          }
          const kV = {
            configurationVersion: tV,
            avcProfileIndication: fV,
            profileCompatibility: IV,
            avcLevelIndication: SV,
            lengthSizeMinusOne: gV,
            sequenceParameterSets: ZV,
            pictureParameterSets: bV,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === fV || 110 === fV || 122 === fV || 144 === fV) && PV + 4 <= VV.length) {
            const tV = 3 & XV.getUint8(PV++),
              pV = 7 & XV.getUint8(PV++),
              fV = 7 & XV.getUint8(PV++),
              IV = XV.getUint8(PV++);
            kV.chromaFormat = tV, kV.bitDepthLumaMinus8 = pV, kV.bitDepthChromaMinus8 = fV;
            const SV = [];
            for (let gV = 0; gV < IV; gV++) {
              const tV = XV.getUint16(PV, !1);
              PV += 2, SV.push(VV.subarray(PV, PV + tV)), PV += tV
            }
            kV.sequenceParameterSetExt = SV
          }
          return kV
        } catch (XV) {
          return fV.d._error("Error deserializing AVC Decoder Configuration Record:", XV), null
        }
      },
      CV = {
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
      lV = VV => {
        try {
          const XV = TV(VV),
            PV = new ZV.d(XV);
          PV.skipBits(1), PV.skipBits(2);
          if (7 !== PV.readBits(5)) return null;
          const fV = PV.readAlignedByte(),
            IV = PV.readAlignedByte(),
            SV = PV.readAlignedByte();
          (0, pV.Oc)(PV);
          let gV = 1,
            jV = 0,
            cV = 0,
            bV = 0;
          if (100 === fV || 110 === fV || 122 === fV || 244 === fV || 44 === fV || 83 === fV || 86 === fV || 118 === fV || 128 === fV) {
            gV = (0, pV.Oc)(PV), 3 === gV && (bV = PV.readBits(1)), jV = (0, pV.Oc)(PV), cV = (0, pV.Oc)(PV), PV.skipBits(1);
            if (PV.readBits(1))
              for (let VV = 0; VV < (3 !== gV ? 8 : 12); VV++) {
                if (PV.readBits(1)) {
                  const XV = VV < 6 ? 16 : 64;
                  let tV = 8,
                    fV = 8;
                  for (let VV = 0; VV < XV; VV++) {
                    if (0 !== fV) {
                      fV = (tV + (0, pV.Qc)(PV) + 256) % 256
                    }
                    tV = 0 === fV ? tV : fV
                  }
                }
              }
          }(0, pV.Oc)(PV);
          const kV = (0, pV.Oc)(PV);
          if (0 === kV)(0, pV.Oc)(PV);
          else if (1 === kV) {
            PV.skipBits(1), (0, pV.Qc)(PV), (0, pV.Qc)(PV);
            const VV = (0, pV.Oc)(PV);
            for (let XV = 0; XV < VV; XV++)(0, pV.Qc)(PV)
          }(0, pV.Oc)(PV), PV.skipBits(1);
          const LV = (0, pV.Oc)(PV),
            wV = (0, pV.Oc)(PV),
            nV = 16 * (LV + 1),
            eV = 16 * (wV + 1);
          let sV = nV,
            YV = eV;
          const UV = PV.readBits(1);
          UV || PV.skipBits(1), PV.skipBits(1);
          if (PV.readBits(1)) {
            const VV = (0, pV.Oc)(PV),
              XV = (0, pV.Oc)(PV),
              tV = (0, pV.Oc)(PV),
              fV = (0, pV.Oc)(PV);
            let IV, SV;
            if (0 === (0 === bV ? gV : 0)) IV = 1, SV = 2 - UV;
            else {
              IV = 3 === gV ? 1 : 2, SV = (1 === gV ? 2 : 1) * (2 - UV)
            }
            sV -= IV * (VV + XV), YV -= SV * (tV + fV)
          }
          let lV = 2,
            OV = 2,
            FV = 2,
            KV = 0,
            rV = {
              num: 1,
              den: 1
            },
            WV = null,
            dV = null,
            aV = null,
            iV = null;
          const zV = PV.pos;
          if (PV.readBits(1)) {
            if (PV.readBits(1)) {
              const VV = PV.readBits(8);
              if (255 === VV) rV = {
                num: PV.readBits(16),
                den: PV.readBits(16)
              };
              else {
                const XV = CV[VV];
                XV && (rV = XV)
              }
            }
            PV.readBits(1) && PV.skipBits(1);
            if (PV.readBits(1)) {
              PV.skipBits(3), KV = PV.readBits(1);
              PV.readBits(1) && (lV = PV.readBits(8), OV = PV.readBits(8), FV = PV.readBits(8))
            }
            PV.readBits(1) && ((0, pV.Oc)(PV), (0, pV.Oc)(PV));
            PV.readBits(1) && (PV.skipBits(32), PV.skipBits(32), PV.skipBits(1));
            const VV = PV.readBits(1);
            VV && EV(PV);
            const XV = PV.readBits(1);
            XV && EV(PV), (VV || XV) && PV.skipBits(1), PV.skipBits(1), aV = PV.pos, iV = PV.readBits(1), iV && (PV.skipBits(1), (0, pV.Oc)(PV), (0, pV.Oc)(PV), (0, pV.Oc)(PV), (0, pV.Oc)(PV), WV = (0, pV.Oc)(PV), dV = (0, pV.Oc)(PV))
          }
          if (null === WV) {
            (0, pV.K)(null === dV);
            if (44 !== fV && 86 !== fV && 100 !== fV && 110 !== fV && 122 !== fV && 244 !== fV || !(16 & IV)) {
              const VV = LV + 1,
                XV = (2 - UV) * (wV + 1),
                PV = tV.g.find((VV => VV.level >= SV)) ?? (0, pV.tc)(tV.g),
                fV = Math.min(Math.floor(PV.maxDpbMbs / (VV * XV)), 16);
              WV = fV, dV = fV
            } else WV = 0, dV = 0
          }
          return (0, pV.K)(null !== dV), {
            emulationUnpreventedBytes: XV,
            profileIdc: fV,
            constraintFlags: IV,
            levelIdc: SV,
            frameMbsOnlyFlag: UV,
            chromaFormatIdc: gV,
            bitDepthLumaMinus8: jV,
            bitDepthChromaMinus8: cV,
            codedWidth: nV,
            codedHeight: eV,
            displayWidth: sV,
            displayHeight: YV,
            pixelAspectRatio: rV,
            colourPrimaries: lV,
            matrixCoefficients: FV,
            transferCharacteristics: OV,
            fullRangeFlag: KV,
            numReorderFrames: WV,
            maxDecFrameBuffering: dV,
            vuiParametersFlagBitOffset: zV,
            bitstreamRestrictionFlagBitOffset: aV,
            bitstreamRestrictionFlag: iV
          }
        } catch (XV) {
          return fV.d._error("Error parsing AVC SPS:", XV), null
        }
      },
      EV = VV => {
        const XV = (0, pV.Oc)(VV);
        VV.skipBits(4), VV.skipBits(4);
        for (let PV = 0; PV <= XV; PV++)(0, pV.Oc)(VV), (0, pV.Oc)(VV), VV.skipBits(1);
        VV.skipBits(5), VV.skipBits(5), VV.skipBits(5), VV.skipBits(5)
      },
      OV = (VV, XV) => {
        if (XV.description) {
          const PV = 3 & (0, pV.Ad)(XV.description)[21];
          return kV(VV, PV + 1)
        }
        return bV(VV)
      },
      FV = VV => VV >> 1 & 63,
      KV = VV => {
        try {
          const XV = [],
            PV = [],
            tV = [],
            IV = [];
          for (const pV of bV(VV)) {
            const fV = VV.subarray(pV.offset, pV.offset + pV.length),
              SV = FV(fV[0]);
            SV === jV.VPS_NUT ? XV.push(fV) : SV === jV.SPS_NUT ? PV.push(fV) : SV === jV.PPS_NUT ? tV.push(fV) : SV !== jV.PREFIX_SEI_NUT && SV !== jV.SUFFIX_SEI_NUT || IV.push(fV)
          }
          if (0 === PV.length || 0 === tV.length) return null;
          const SV = (VV => {
            try {
              const XV = new ZV.d(TV(VV));
              XV.skipBits(16), XV.readBits(4);
              const PV = XV.readBits(3),
                tV = XV.readBits(1),
                {
                  general_profile_space: fV,
                  general_tier_flag: IV,
                  general_profile_idc: SV,
                  general_profile_compatibility_flags: gV,
                  general_constraint_indicator_flags: jV,
                  general_level_idc: cV
                } = rV(XV, PV);
              (0, pV.Oc)(XV);
              const bV = (0, pV.Oc)(XV);
              let kV = 0;
              3 === bV && (kV = XV.readBits(1));
              const LV = (0, pV.Oc)(XV),
                wV = (0, pV.Oc)(XV);
              let nV = LV,
                eV = wV;
              if (XV.readBits(1)) {
                const VV = (0, pV.Oc)(XV),
                  PV = (0, pV.Oc)(XV),
                  tV = (0, pV.Oc)(XV),
                  fV = (0, pV.Oc)(XV);
                let IV = 1,
                  SV = 1;
                const gV = 0 === kV ? bV : 0;
                1 === gV ? (IV = 2, SV = 2) : 2 === gV && (IV = 2, SV = 1), nV -= (VV + PV) * IV, eV -= (tV + fV) * SV
              }
              const sV = (0, pV.Oc)(XV),
                YV = (0, pV.Oc)(XV);
              (0, pV.Oc)(XV);
              const UV = XV.readBits(1);
              let CV = 0;
              for (let VV = UV ? 0 : PV; VV <= PV; VV++)(0, pV.Oc)(XV), CV = (0, pV.Oc)(XV), (0, pV.Oc)(XV);
              (0, pV.Oc)(XV), (0, pV.Oc)(XV), (0, pV.Oc)(XV), (0, pV.Oc)(XV), (0, pV.Oc)(XV), (0, pV.Oc)(XV), XV.readBits(1) && XV.readBits(1) && WV(XV), XV.skipBits(1), XV.skipBits(1), XV.readBits(1) && (XV.skipBits(4), XV.skipBits(4), (0, pV.Oc)(XV), (0, pV.Oc)(XV), XV.skipBits(1));
              const lV = (0, pV.Oc)(XV);
              if (dV(XV, lV), XV.readBits(1)) {
                const VV = (0, pV.Oc)(XV);
                for (let PV = 0; PV < VV; PV++)(0, pV.Oc)(XV), XV.skipBits(1)
              }
              XV.skipBits(1), XV.skipBits(1);
              let EV = 2,
                OV = 2,
                FV = 2,
                KV = 0,
                aV = 0,
                zV = {
                  num: 1,
                  den: 1
                };
              if (XV.readBits(1)) {
                const VV = iV(XV, PV);
                zV = VV.pixelAspectRatio, EV = VV.colourPrimaries, OV = VV.transferCharacteristics, FV = VV.matrixCoefficients, KV = VV.fullRangeFlag, aV = VV.minSpatialSegmentationIdc
              }
              return {
                displayWidth: nV,
                displayHeight: eV,
                pixelAspectRatio: zV,
                colourPrimaries: EV,
                transferCharacteristics: OV,
                matrixCoefficients: FV,
                fullRangeFlag: KV,
                maxDecFrameBuffering: CV + 1,
                spsMaxSubLayersMinus1: PV,
                spsTemporalIdNestingFlag: tV,
                generalProfileSpace: fV,
                generalTierFlag: IV,
                generalProfileIdc: SV,
                generalProfileCompatibilityFlags: gV,
                generalConstraintIndicatorFlags: jV,
                generalLevelIdc: cV,
                chromaFormatIdc: bV,
                bitDepthLumaMinus8: sV,
                bitDepthChromaMinus8: YV,
                minSpatialSegmentationIdc: aV
              }
            } catch (XV) {
              return fV.d._error("Error parsing HEVC SPS:", XV), null
            }
          })(PV[0]);
          if (!SV) return null;
          let gV = 0;
          if (tV.length > 0) {
            const VV = tV[0],
              XV = new ZV.d(TV(VV));
            XV.skipBits(16), (0, pV.Oc)(XV), (0, pV.Oc)(XV), XV.skipBits(1), XV.skipBits(1), XV.skipBits(3), XV.skipBits(1), XV.skipBits(1), (0, pV.Oc)(XV), (0, pV.Oc)(XV), (0, pV.Qc)(XV), XV.skipBits(1), XV.skipBits(1), XV.readBits(1) && (0, pV.Oc)(XV), (0, pV.Qc)(XV), (0, pV.Qc)(XV), XV.skipBits(1), XV.skipBits(1), XV.skipBits(1), XV.skipBits(1);
            const PV = XV.readBits(1),
              fV = XV.readBits(1);
            gV = PV || fV ? PV && !fV ? 2 : !PV && fV ? 3 : 0 : 0
          }
          const cV = [...XV.length ? [{
            arrayCompleteness: 1,
            nalUnitType: jV.VPS_NUT,
            nalUnits: XV
          }] : [], ...PV.length ? [{
            arrayCompleteness: 1,
            nalUnitType: jV.SPS_NUT,
            nalUnits: PV
          }] : [], ...tV.length ? [{
            arrayCompleteness: 1,
            nalUnitType: jV.PPS_NUT,
            nalUnits: tV
          }] : [], ...IV.length ? [{
            arrayCompleteness: 1,
            nalUnitType: FV(IV[0][0]),
            nalUnits: IV
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: SV.generalProfileSpace,
            generalTierFlag: SV.generalTierFlag,
            generalProfileIdc: SV.generalProfileIdc,
            generalProfileCompatibilityFlags: SV.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: SV.generalConstraintIndicatorFlags,
            generalLevelIdc: SV.generalLevelIdc,
            minSpatialSegmentationIdc: SV.minSpatialSegmentationIdc,
            parallelismType: gV,
            chromaFormatIdc: SV.chromaFormatIdc,
            bitDepthLumaMinus8: SV.bitDepthLumaMinus8,
            bitDepthChromaMinus8: SV.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: SV.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: SV.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: cV
          }
        } catch (XV) {
          return fV.d._error("Error building HEVC Decoder Configuration Record:", XV), null
        }
      },
      rV = (VV, XV) => {
        const PV = VV.readBits(2),
          tV = VV.readBits(1),
          pV = VV.readBits(5);
        let fV = 0;
        for (let ZV = 0; ZV < 32; ZV++) fV = fV << 1 | VV.readBits(1);
        const IV = new Uint8Array(6);
        for (let ZV = 0; ZV < 6; ZV++) IV[ZV] = VV.readBits(8);
        const SV = VV.readBits(8),
          gV = [],
          jV = [];
        for (let ZV = 0; ZV < XV; ZV++) gV.push(VV.readBits(1)), jV.push(VV.readBits(1));
        if (XV > 0)
          for (let ZV = XV; ZV < 8; ZV++) VV.skipBits(2);
        for (let ZV = 0; ZV < XV; ZV++) gV[ZV] && VV.skipBits(88), jV[ZV] && VV.skipBits(8);
        return {
          general_profile_space: PV,
          general_tier_flag: tV,
          general_profile_idc: pV,
          general_profile_compatibility_flags: fV,
          general_constraint_indicator_flags: IV,
          general_level_idc: SV
        }
      },
      WV = VV => {
        for (let XV = 0; XV < 4; XV++)
          for (let PV = 0; PV < (3 === XV ? 2 : 6); PV++) {
            if (VV.readBits(1)) {
              const PV = Math.min(64, 1 << 4 + (XV << 1));
              XV > 1 && (0, pV.Qc)(VV);
              for (let XV = 0; XV < PV; XV++)(0, pV.Qc)(VV)
            } else(0, pV.Oc)(VV)
          }
      },
      dV = (VV, XV) => {
        const PV = [];
        for (let tV = 0; tV < XV; tV++) PV[tV] = aV(VV, tV, XV, PV)
      },
      aV = (VV, XV, PV, tV) => {
        let fV = 0,
          IV = 0,
          SV = 0;
        if (0 !== XV && (IV = VV.readBits(1)), IV) {
          if (XV === PV) {
            SV = XV - ((0, pV.Oc)(VV) + 1)
          } else SV = XV - 1;
          VV.readBits(1), (0, pV.Oc)(VV);
          const IV = tV[SV] ?? 0;
          for (let XV = 0; XV <= IV; XV++) {
            VV.readBits(1) || VV.readBits(1)
          }
          fV = tV[SV]
        } else {
          const XV = (0, pV.Oc)(VV),
            PV = (0, pV.Oc)(VV);
          for (let tV = 0; tV < XV; tV++)(0, pV.Oc)(VV), VV.readBits(1);
          for (let tV = 0; tV < PV; tV++)(0, pV.Oc)(VV), VV.readBits(1);
          fV = XV + PV
        }
        return fV
      },
      iV = (VV, XV) => {
        let PV = 2,
          tV = 2,
          fV = 2,
          IV = 0,
          SV = 0,
          gV = {
            num: 1,
            den: 1
          };
        if (VV.readBits(1)) {
          const XV = VV.readBits(8);
          if (255 === XV) gV = {
            num: VV.readBits(16),
            den: VV.readBits(16)
          };
          else {
            const VV = CV[XV];
            VV && (gV = VV)
          }
        }
        return VV.readBits(1) && VV.readBits(1), VV.readBits(1) && (VV.readBits(3), IV = VV.readBits(1), VV.readBits(1) && (PV = VV.readBits(8), tV = VV.readBits(8), fV = VV.readBits(8))), VV.readBits(1) && ((0, pV.Oc)(VV), (0, pV.Oc)(VV)), VV.readBits(1), VV.readBits(1), VV.readBits(1), VV.readBits(1) && ((0, pV.Oc)(VV), (0, pV.Oc)(VV), (0, pV.Oc)(VV), (0, pV.Oc)(VV)), VV.readBits(1) && (VV.readBits(32), VV.readBits(32), VV.readBits(1) && (0, pV.Oc)(VV), VV.readBits(1) && zV(VV, !0, XV)), VV.readBits(1) && (VV.readBits(1), VV.readBits(1), VV.readBits(1), SV = (0, pV.Oc)(VV), (0, pV.Oc)(VV), (0, pV.Oc)(VV), (0, pV.Oc)(VV), (0, pV.Oc)(VV)), {
          pixelAspectRatio: gV,
          colourPrimaries: PV,
          transferCharacteristics: tV,
          matrixCoefficients: fV,
          fullRangeFlag: IV,
          minSpatialSegmentationIdc: SV
        }
      },
      zV = (VV, XV, PV) => {
        let tV = !1,
          fV = !1,
          IV = !1;
        XV && (tV = 1 === VV.readBits(1), fV = 1 === VV.readBits(1), (tV || fV) && (IV = 1 === VV.readBits(1), IV && (VV.readBits(8), VV.readBits(5), VV.readBits(1), VV.readBits(5)), VV.readBits(4), VV.readBits(4), IV && VV.readBits(4), VV.readBits(5), VV.readBits(5), VV.readBits(5)));
        for (let SV = 0; SV <= PV; SV++) {
          let XV = !0;
          1 === VV.readBits(1) || (XV = 1 === VV.readBits(1));
          let PV = !1;
          XV ? (0, pV.Oc)(VV) : PV = 1 === VV.readBits(1);
          let SV = 1;
          if (!PV) {
            SV = (0, pV.Oc)(VV) + 1
          }
          tV && uV(VV, SV, IV), fV && uV(VV, SV, IV)
        }
      },
      uV = (VV, XV, PV) => {
        for (let tV = 0; tV < XV; tV++)(0, pV.Oc)(VV), (0, pV.Oc)(VV), PV && ((0, pV.Oc)(VV), (0, pV.Oc)(VV)), VV.readBits(1)
      },
      vV = VV => {
        const XV = [];
        XV.push(VV.configurationVersion), XV.push((3 & VV.generalProfileSpace) << 6 | (1 & VV.generalTierFlag) << 5 | 31 & VV.generalProfileIdc), XV.push(VV.generalProfileCompatibilityFlags >>> 24 & 255), XV.push(VV.generalProfileCompatibilityFlags >>> 16 & 255), XV.push(VV.generalProfileCompatibilityFlags >>> 8 & 255), XV.push(255 & VV.generalProfileCompatibilityFlags), XV.push(...VV.generalConstraintIndicatorFlags), XV.push(255 & VV.generalLevelIdc), XV.push(240 | VV.minSpatialSegmentationIdc >> 8 & 15), XV.push(255 & VV.minSpatialSegmentationIdc), XV.push(252 | 3 & VV.parallelismType), XV.push(252 | 3 & VV.chromaFormatIdc), XV.push(248 | 7 & VV.bitDepthLumaMinus8), XV.push(248 | 7 & VV.bitDepthChromaMinus8), XV.push(VV.avgFrameRate >> 8 & 255), XV.push(255 & VV.avgFrameRate), XV.push((3 & VV.constantFrameRate) << 6 | (7 & VV.numTemporalLayers) << 3 | (1 & VV.temporalIdNested) << 2 | 3 & VV.lengthSizeMinusOne), XV.push(255 & VV.arrays.length);
        for (const PV of VV.arrays) {
          XV.push((1 & PV.arrayCompleteness) << 7 | 63 & PV.nalUnitType), XV.push(PV.nalUnits.length >> 8 & 255), XV.push(255 & PV.nalUnits.length);
          for (const VV of PV.nalUnits) {
            XV.push(VV.length >> 8 & 255), XV.push(255 & VV.length);
            for (let PV = 0; PV < VV.length; PV++) XV.push(VV[PV])
          }
        }
        return new Uint8Array(XV)
      },
      DV = VV => {
        try {
          const XV = (0, pV.zd)(VV);
          let PV = 0;
          const tV = XV.getUint8(PV++),
            fV = XV.getUint8(PV++),
            IV = fV >> 6 & 3,
            SV = fV >> 5 & 1,
            gV = 31 & fV,
            jV = XV.getUint32(PV, !1);
          PV += 4;
          const ZV = VV.subarray(PV, PV + 6);
          PV += 6;
          const cV = XV.getUint8(PV++),
            bV = (15 & XV.getUint8(PV++)) << 8 | XV.getUint8(PV++),
            kV = 3 & XV.getUint8(PV++),
            LV = 3 & XV.getUint8(PV++),
            TV = 7 & XV.getUint8(PV++),
            wV = 7 & XV.getUint8(PV++),
            nV = XV.getUint16(PV, !1);
          PV += 2;
          const eV = XV.getUint8(PV++),
            sV = eV >> 6 & 3,
            YV = eV >> 3 & 7,
            UV = eV >> 2 & 1,
            CV = 3 & eV,
            lV = XV.getUint8(PV++),
            EV = [];
          for (let pV = 0; pV < lV; pV++) {
            const tV = XV.getUint8(PV++),
              pV = tV >> 7 & 1,
              fV = 63 & tV,
              IV = XV.getUint16(PV, !1);
            PV += 2;
            const SV = [];
            for (let gV = 0; gV < IV; gV++) {
              const tV = XV.getUint16(PV, !1);
              PV += 2, SV.push(VV.subarray(PV, PV + tV)), PV += tV
            }
            EV.push({
              arrayCompleteness: pV,
              nalUnitType: fV,
              nalUnits: SV
            })
          }
          return {
            configurationVersion: tV,
            generalProfileSpace: IV,
            generalTierFlag: SV,
            generalProfileIdc: gV,
            generalProfileCompatibilityFlags: jV,
            generalConstraintIndicatorFlags: ZV,
            generalLevelIdc: cV,
            minSpatialSegmentationIdc: bV,
            parallelismType: kV,
            chromaFormatIdc: LV,
            bitDepthLumaMinus8: TV,
            bitDepthChromaMinus8: wV,
            avgFrameRate: nV,
            constantFrameRate: sV,
            numTemporalLayers: YV,
            temporalIdNested: UV,
            lengthSizeMinusOne: CV,
            arrays: EV
          }
        } catch (XV) {
          return fV.d._error("Error deserializing HEVC Decoder Configuration Record:", XV), null
        }
      };
    var BV;
    ! function(VV) {
      VV[VV.audAllowed = 0] = "audAllowed", VV[VV.beforeFirstVcl = 1] = "beforeFirstVcl", VV[VV.afterFirstVcl = 2] = "afterFirstVcl", VV[VV.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", VV[VV.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(BV || (BV = {}));
    const QV = {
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
      oV = VV => {
        const XV = new ZV.d(VV);
        if (2 !== XV.readBits(2)) return null;
        const PV = XV.readBits(1),
          fV = (XV.readBits(1) << 1) + PV;
        3 === fV && XV.skipBits(1);
        if (1 === XV.readBits(1)) return null;
        if (0 !== XV.readBits(1)) return null;
        XV.skipBits(2);
        if (4817730 !== XV.readBits(24)) return null;
        let IV = 8;
        if (fV >= 2) {
          IV = XV.readBits(1) ? 12 : 10
        }
        const SV = XV.readBits(3);
        let gV = 0,
          jV = 0;
        if (7 !== SV) {
          if (jV = XV.readBits(1), 1 === fV || 3 === fV) {
            const VV = XV.readBits(1),
              PV = XV.readBits(1);
            gV = VV || PV ? VV && !PV ? 2 : 1 : 3, XV.skipBits(1)
          } else gV = 1
        } else gV = 3, jV = 1;
        const cV = (XV.readBits(16) + 1) * (XV.readBits(16) + 1);
        let bV = (0, pV.tc)(tV.y).level;
        for (const pV of tV.y)
          if (cV <= pV.maxPictureSize) {
            bV = pV.level;
            break
          } const kV = QV[SV];
        return {
          profile: fV,
          level: bV,
          bitDepth: IV,
          chromaSubsampling: gV,
          videoFullRangeFlag: jV,
          colourPrimaries: kV?.colourPrimaries ?? 2,
          transferCharacteristics: kV?.transferCharacteristics ?? 2,
          matrixCoefficients: kV?.matrixCoefficients ?? 2
        }
      },
      hV = function*(VV) {
        const XV = new ZV.d(VV),
          PV = () => {
            let VV = 0;
            for (let PV = 0; PV < 8; PV++) {
              const tV = XV.readAlignedByte();
              if (VV += (127 & tV) * 2 ** (7 * PV), !(128 & tV)) break;
              if (7 === PV && 128 & tV) return null
            }
            return VV > 2 ** 32 - 1 ? null : VV
          };
        for (; XV.getBitsLeft() >= 8;) {
          XV.skipBits(1);
          const tV = XV.readBits(4),
            fV = XV.readBits(1),
            IV = XV.readBits(1);
          let SV;
          if (XV.skipBits(1), fV && XV.skipBits(8), IV) {
            const VV = PV();
            if (null === VV) return;
            SV = VV
          } else SV = Math.floor(XV.getBitsLeft() / 8);
          (0, pV.K)(XV.pos % 8 === 0), yield {
            type: tV,
            data: VV.subarray(XV.pos / 8, XV.pos / 8 + SV)
          }, XV.skipBits(8 * SV)
        }
      },
      qV = VV => {
        for (const {
            type: XV,
            data: PV
          }
          of hV(VV)) {
          if (1 !== XV) continue;
          const VV = new ZV.d(PV),
            tV = VV.readBits(3),
            pV = (VV.readBits(1), VV.readBits(1));
          let fV = 0,
            IV = 0,
            SV = 0;
          if (pV) fV = VV.readBits(5);
          else {
            let XV = 0;
            if (VV.readBits(1)) {
              VV.skipBits(32), VV.skipBits(32);
              if (VV.readBits(1)) {
                let XV = 0;
                for (; XV < 32 && !VV.readBits(1);) XV++;
                XV < 32 && VV.skipBits(XV)
              }
              XV = VV.readBits(1), XV && (SV = VV.readBits(5), VV.skipBits(32), VV.skipBits(5), VV.skipBits(5))
            }
            const PV = VV.readBits(1),
              tV = VV.readBits(5);
            for (let pV = 0; pV <= tV; pV++) {
              VV.skipBits(12);
              const tV = VV.readBits(5);
              if (0 === pV && (fV = tV), tV > 7) {
                const XV = VV.readBits(1);
                0 === pV && (IV = XV)
              }
              if (XV) {
                if (VV.readBits(1)) {
                  const XV = SV + 1;
                  VV.skipBits(XV), VV.skipBits(XV), VV.skipBits(1)
                }
              }
              if (PV) {
                VV.readBits(1) && VV.skipBits(4)
              }
            }
          }
          const gV = VV.readBits(4),
            jV = VV.readBits(4),
            cV = gV + 1;
          VV.skipBits(cV);
          const bV = jV + 1;
          VV.skipBits(bV);
          let kV = 0;
          if (kV = pV ? 0 : VV.readBits(1), kV && (VV.skipBits(4), VV.skipBits(3)), VV.skipBits(1), VV.skipBits(1), VV.skipBits(1), !pV) {
            VV.skipBits(1), VV.skipBits(1), VV.skipBits(1), VV.skipBits(1);
            const XV = VV.readBits(1);
            XV && (VV.skipBits(1), VV.skipBits(1));
            let PV = 0;
            if (PV = VV.readBits(1) ? 2 : VV.readBits(1), PV > 0) {
              VV.readBits(1) || VV.skipBits(1)
            }
            XV && VV.skipBits(3)
          }
          VV.skipBits(1), VV.skipBits(1), VV.skipBits(1);
          const LV = VV.readBits(1);
          let TV = 8;
          if (2 === tV && LV) {
            TV = VV.readBits(1) ? 12 : 10
          } else tV <= 2 && (TV = LV ? 10 : 8);
          let wV = 0;
          1 !== tV && (wV = VV.readBits(1));
          let nV = 2,
            eV = 2,
            sV = 2;
          VV.readBits(1) && (nV = VV.readBits(8), eV = VV.readBits(8), sV = VV.readBits(8));
          let YV = 0,
            UV = 1,
            CV = 1,
            lV = 0;
          return wV ? YV = VV.readBits(1) : 1 === nV && 13 === eV && 0 === sV ? (YV = 1, UV = 0, CV = 0) : (YV = VV.readBits(1), 0 === tV ? (UV = 1, CV = 1) : 1 === tV ? (UV = 0, CV = 0) : 12 === TV ? (UV = VV.readBits(1), CV = UV ? VV.readBits(1) : 0) : (UV = 1, CV = 0), UV && CV && (lV = VV.readBits(2))), {
            profile: tV,
            level: fV,
            tier: IV,
            bitDepth: TV,
            monochrome: wV,
            chromaSubsamplingX: UV,
            chromaSubsamplingY: CV,
            chromaSamplePosition: lV,
            videoFullRangeFlag: YV,
            colourPrimaries: nV,
            transferCharacteristics: eV,
            matrixCoefficients: sV
          }
        }
        return null
      },
      GV = VV => 2 !== VV.colourPrimaries || 2 !== VV.transferCharacteristics || 2 !== VV.matrixCoefficients,
      JV = VV => {
        const XV = (0, pV.zd)(VV),
          PV = XV.getUint8(9),
          tV = XV.getUint16(10, !0),
          fV = XV.getUint32(12, !0),
          IV = XV.getInt16(16, !0),
          SV = XV.getUint8(18);
        let gV = null;
        return SV && (gV = VV.subarray(19, 21 + PV)), {
          outputChannelCount: PV,
          preSkip: tV,
          inputSampleRate: fV,
          outputGain: IV,
          channelMappingFamily: SV,
          channelMappingTable: gV
        }
      },
      NV = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      RV = VV => {
        const XV = VV[0] >> 3,
          PV = 3 & VV[0];
        let tV;
        return tV = 0 === PV ? 1 : 1 === PV || 2 === PV ? 2 : 63 & VV[1], {
          durationInSamples: NV[XV] * tV
        }
      },
      MV = VV => {
        if (VV.length < 7) throw new Error("Setup header is too short.");
        if (5 !== VV[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...VV.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const XV = VV.length,
          PV = new Uint8Array(XV);
        for (let ZV = 0; ZV < XV; ZV++) PV[ZV] = VV[XV - 1 - ZV];
        const tV = new ZV.d(PV);
        let pV = 0;
        for (; tV.getBitsLeft() > 97;)
          if (1 === tV.readBits(1)) {
            pV = tV.pos;
            break
          } if (0 === pV) throw new Error("Invalid Setup header: framing bit not found.");
        let fV = 0,
          IV = !1,
          SV = 0;
        for (; tV.getBitsLeft() >= 97;) {
          const VV = tV.pos,
            XV = tV.readBits(8),
            PV = tV.readBits(16),
            pV = tV.readBits(16);
          if (XV > 63 || 0 !== PV || 0 !== pV) {
            tV.pos = VV;
            break
          }
          if (tV.skipBits(1), fV++, fV > 64) break;
          tV.clone().readBits(6) + 1 === fV && (IV = !0, SV = fV)
        }
        if (!IV) throw new Error("Invalid Setup header: mode header not found.");
        if (SV > 63) throw new Error(`Unsupported mode count: ${SV}.`);
        const gV = SV;
        tV.pos = 0, tV.skipBits(pV);
        const jV = Array(gV).fill(0);
        for (let ZV = gV - 1; ZV >= 0; ZV--) tV.skipBits(40), jV[ZV] = tV.readBits(1);
        return {
          modeBlockflags: jV
        }
      },
      AV = (VV, XV, PV) => {
        switch (VV) {
          case "avc":
            for (const VV of ((VV, XV) => {
                if (XV.description) {
                  const PV = 3 & (0, pV.Ad)(XV.description)[4];
                  return kV(VV, PV + 1)
                }
                return bV(VV)
              })(PV, XV)) {
              const XV = PV[VV.offset],
                tV = LV(XV);
              if (tV >= gV.NON_IDR_SLICE && tV <= gV.SLICE_DPC) return "delta";
              if (tV === gV.IDR) return "key";
              if (tV === gV.SEI && !(0, pV.Jb)()) {
                const XV = PV.subarray(VV.offset, VV.offset + VV.length),
                  tV = TV(XV);
                let fV = 1;
                do {
                  let VV = 0;
                  for (;;) {
                    const XV = tV[fV++];
                    if (void 0 === XV) break;
                    if (VV += XV, XV < 255) break
                  }
                  let XV = 0;
                  for (;;) {
                    const VV = tV[fV++];
                    if (void 0 === VV) break;
                    if (XV += VV, VV < 255) break
                  }
                  if (VV === 6) {
                    const VV = new ZV.d(tV);
                    VV.pos = 8 * fV;
                    const XV = (0, pV.Oc)(VV),
                      PV = VV.readBits(1);
                    if (0 === XV && 1 === PV) return "key"
                  }
                  fV += XV
                } while (fV < tV.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const VV of OV(PV, XV)) {
              const XV = FV(PV[VV.offset]);
              if (XV < jV.BLA_W_LP) return "delta";
              if (XV <= jV.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & PV[0]) ? "key" : "delta";
          case "vp9": {
            const VV = new ZV.d(PV);
            if (2 !== VV.readBits(2)) return null;
            const XV = VV.readBits(1);
            3 === (VV.readBits(1) << 1) + XV && VV.skipBits(1);
            if (VV.readBits(1)) return null;
            return 0 === VV.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let VV = !1;
            for (const {
                type: XV,
                data: tV
              }
              of hV(PV))
              if (1 === XV) {
                const XV = new ZV.d(tV);
                XV.skipBits(4), VV = !!XV.readBits(1)
              } else if (3 === XV || 6 === XV || 7 === XV) {
              if (VV) return "key";
              const XV = new ZV.d(tV);
              if (XV.readBits(1)) return null;
              return 0 === XV.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, pV.I)(VV), (0, pV.K)(!1)
        }
      };
    var yV;
    ! function(VV) {
      VV[VV.STREAMINFO = 0] = "STREAMINFO", VV[VV.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", VV[VV.PICTURE = 6] = "PICTURE"
    }(yV || (yV = {}));
    const xV = (VV, XV, PV) => {
        const tV = [VV],
          fV = pV.td.encode(cV.e);
        let IV = new Uint8Array(4 + fV.length),
          SV = new DataView(IV.buffer);
        SV.setUint32(0, fV.length, !0), IV.set(fV, 4), tV.push(IV);
        const gV = [],
          jV = (VV, XV) => {
            const PV = `${VV}=${XV}`,
              fV = pV.td.encode(PV);
            IV = new Uint8Array(4 + fV.length), SV = new DataView(IV.buffer), SV.setUint32(0, fV.length, !0), IV.set(fV, 4), tV.push(IV), gV.push(VV)
          };
        for (const {
            key: cV,
            value: TV
          }
          of(0, pV.pc)(XV)) switch (cV) {
          case "title":
            jV("TITLE", TV);
            break;
          case "description":
            jV("DESCRIPTION", TV);
            break;
          case "artist":
            jV("ARTIST", TV);
            break;
          case "album":
            jV("ALBUM", TV);
            break;
          case "albumArtist":
            jV("ALBUMARTIST", TV);
            break;
          case "genre":
            jV("GENRE", TV);
            break;
          case "date":
            jV("DATE", TV.toISOString().slice(0, 10));
            break;
          case "comment":
            jV("COMMENT", TV);
            break;
          case "lyrics":
            jV("LYRICS", TV);
            break;
          case "trackNumber":
            jV("TRACKNUMBER", TV.toString());
            break;
          case "tracksTotal":
            jV("TRACKTOTAL", TV.toString());
            break;
          case "discNumber":
            jV("DISCNUMBER", TV.toString());
            break;
          case "discsTotal":
            jV("DISCTOTAL", TV.toString());
            break;
          case "beatsPerMinute":
            jV("BPM", TV.toString());
            break;
          case "images":
            if (!PV) break;
            for (const VV of TV) {
              const XV = "coverFront" === VV.kind ? 3 : "coverBack" === VV.kind ? 4 : 0,
                PV = new Uint8Array(VV.mimeType.length);
              for (let pV = 0; pV < VV.mimeType.length; pV++) PV[pV] = VV.mimeType.charCodeAt(pV);
              const tV = pV.td.encode(VV.description ?? ""),
                fV = new Uint8Array(8 + PV.length + 4 + tV.length + 16 + 4 + VV.data.length),
                IV = (0, pV.zd)(fV);
              IV.setUint32(0, XV, !1), IV.setUint32(4, PV.length, !1), fV.set(PV, 8), IV.setUint32(8 + PV.length, tV.length, !1), fV.set(tV, 12 + PV.length), IV.setUint32(28 + PV.length + tV.length, VV.data.length, !1), fV.set(VV.data, 32 + PV.length + tV.length);
              jV("METADATA_BLOCK_PICTURE", (0, pV.Q)(fV))
            }
            break;
          case "raw":
            break;
          default:
            (0, pV.I)(cV)
        }
        if (XV.raw)
          for (const pV in XV.raw) {
            const VV = XV.raw[pV] ?? XV.raw[pV.toLowerCase()];
            if ("vendor" !== pV && null != VV && !gV.includes(pV))
              if ("string" === typeof VV) jV(pV, VV);
              else if (Array.isArray(VV)) {
              if (VV.every((VV => "string" === typeof VV)))
                for (const XV of VV) jV(pV, XV)
            }
          }
        const ZV = new Uint8Array(4);
        (0, pV.zd)(ZV).setUint32(0, gV.length, !0), tV.splice(2, 0, ZV);
        const bV = tV.reduce(((VV, XV) => VV + XV.length), 0),
          kV = new Uint8Array(bV);
        let LV = 0;
        for (const pV of tV) kV.set(pV, LV), LV += pV.length;
        return kV
      },
      HV = VV => {
        if (VV.length < 7) return null;
        if (11 !== VV[0] || 119 !== VV[1]) return null;
        const XV = new ZV.d(VV);
        XV.skipBits(16), XV.skipBits(16);
        const PV = XV.readBits(2);
        if (3 === PV) return null;
        const tV = XV.readBits(6),
          pV = XV.readBits(5);
        if (pV > 8) return null;
        const fV = XV.readBits(3),
          IV = XV.readBits(3);
        0 !== (1 & IV) && 1 !== IV && XV.skipBits(2), 0 !== (4 & IV) && XV.skipBits(2), 2 === IV && XV.skipBits(2);
        return {
          fscod: PV,
          bsid: pV,
          bsmod: fV,
          acmod: IV,
          lfeon: XV.readBits(1),
          bitRateCode: Math.floor(tV / 2)
        }
      },
      mV = new Uint8Array([5, 4, 65, 67, 45, 51]),
      VX = new Uint8Array([5, 4, 69, 65, 67, 51]),
      XX = [1, 2, 3, 6],
      PX = VV => {
        if (VV.length < 6) return null;
        if (11 !== VV[0] || 119 !== VV[1]) return null;
        const XV = new ZV.d(VV);
        XV.skipBits(16);
        const PV = XV.readBits(2);
        if (XV.skipBits(3), 0 !== PV && 2 !== PV) return null;
        const tV = XV.readBits(11),
          pV = XV.readBits(2);
        let fV, gV = 0;
        3 === pV ? (gV = XV.readBits(2), fV = 3) : fV = XV.readBits(2);
        const jV = XV.readBits(3),
          cV = XV.readBits(1),
          bV = XV.readBits(5);
        if (bV < 11 || bV > 16) return null;
        const kV = XX[fV];
        let LV;
        LV = pV < 3 ? IV[pV] / 1e3 : SV[gV] / 1e3;
        return {
          dataRate: Math.round((tV + 1) * LV / (16 * kV)),
          substreams: [{
            fscod: pV,
            fscod2: gV,
            bsid: bV,
            bsmod: 0,
            acmod: jV,
            lfeon: cV,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      tX = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      pX = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      fX = [16, 16, 20, 20, 0, 24, 24, 0],
      IX = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      SX = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      gX = [32e3, 44100, 48e3, 0],
      jX = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      ZX = [512, 1024, 2048, 4096],
      cX = VV => {
        const XV = bX(VV),
          PV = (0, pV.zd)(VV);
        let tV = XV ? 4 * Math.ceil(XV.frameSize / 4) : 0,
          fV = null;
        for (; tV + 4 <= VV.length && 1683496997 === PV.getUint32(tV);) {
          const XV = kX(VV.subarray(tV));
          if (!XV) break;
          fV ??= XV, tV += XV.frameSize
        }
        if (XV) return {
          frameSize: fV ? tV : XV.frameSize,
          sampleRate: XV.sampleRate,
          numberOfChannels: XV.numberOfChannels,
          sampleCount: XV.sampleCount,
          channelLayout: XV.channelLayout,
          pcmResolution: XV.pcmResolution,
          bitRate: XV.bitRate,
          core: XV,
          hasExtensions: null !== fV
        };
        if (!fV?.asset) return null;
        const {
          asset: IV
        } = fV;
        return {
          frameSize: tV,
          sampleRate: IV.sampleRate,
          numberOfChannels: IV.numberOfChannels,
          sampleCount: IV.sampleCount,
          channelLayout: IV.channelLayout,
          pcmResolution: IV.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      bX = VV => {
        if (VV.length < 18) return null;
        if (127 !== VV[0] || 254 !== VV[1] || 128 !== VV[2] || 1 !== VV[3]) return null;
        const XV = new ZV.d(VV);
        if (XV.skipBits(32), XV.skipBits(1), 31 !== XV.readBits(5)) return null;
        const PV = XV.readBits(1),
          tV = XV.readBits(7) + 1;
        if (tV % 8 !== 0) return null;
        const pV = XV.readBits(14) + 1;
        if (pV < 96) return null;
        const fV = XV.readBits(6);
        if (fV >= IX.length) return null;
        const IV = tX[XV.readBits(4)];
        if (0 === IV) return null;
        const SV = pX[XV.readBits(5)];
        if (0 !== XV.readBits(1)) return null;
        XV.skipBits(4), XV.skipBits(5);
        const gV = XV.readBits(2);
        if (3 === gV) return null;
        XV.skipBits(1), PV && XV.skipBits(16), XV.skipBits(7);
        const jV = fX[XV.readBits(3)];
        if (0 === jV) return null;
        const cV = 0 !== gV;
        return {
          frameSize: pV,
          sampleRate: IV,
          numberOfChannels: IX[fV] + (cV ? 1 : 0),
          sampleCount: 32 * tV,
          channelLayout: SX[fV] | (cV ? 8 : 0),
          amode: fV,
          lfePresent: cV,
          bitRate: SV,
          pcmResolution: jV
        }
      },
      kX = VV => {
        if (VV.length < 10) return null;
        if (100 !== VV[0] || 88 !== VV[1] || 32 !== VV[2] || 37 !== VV[3]) return null;
        const XV = new ZV.d(VV);
        XV.skipBits(32), XV.skipBits(8);
        const PV = XV.readBits(2),
          tV = XV.readBits(1),
          fV = 8 + 4 * tV,
          IV = 16 + 4 * tV;
        XV.skipBits(fV);
        const SV = XV.readBits(IV) + 1,
          gV = {
            frameSize: SV,
            asset: null
          };
        if (!XV.readBits(1)) return gV;
        const jV = gX[XV.readBits(2)],
          cV = 512 * (XV.readBits(3) + 1);
        XV.readBits(1) && XV.skipBits(36);
        const bV = XV.readBits(3) + 1,
          kV = XV.readBits(3) + 1,
          LV = [];
        for (let pV = 0; pV < bV; pV++) LV.push(XV.readBits(PV + 1));
        for (const ZV of LV) XV.skipBits(8 * (0, pV.Kc)(ZV));
        if (XV.readBits(1)) {
          XV.skipBits(2);
          const VV = XV.readBits(2) + 1 << 2,
            PV = XV.readBits(2) + 1;
          XV.skipBits(PV * VV)
        }
        for (let pV = 0; pV < kV; pV++) XV.skipBits(IV);
        XV.skipBits(9), XV.skipBits(3), XV.readBits(1) && XV.skipBits(4), XV.readBits(1) && XV.skipBits(24), XV.readBits(1) && XV.skipBits(8 * (XV.readBits(10) + 1));
        const TV = XV.readBits(5) + 1,
          wV = jX[XV.readBits(4)],
          nV = XV.readBits(8) + 1;
        let eV = 0;
        if (XV.readBits(1) && (nV > 2 && XV.skipBits(1), nV > 6 && XV.skipBits(1), XV.readBits(1))) {
          const VV = XV.readBits(2) + 1 << 2;
          eV = XV.readBits(VV)
        }
        return 0 === jV || XV.getBitsLeft() < 0 ? gV : {
          frameSize: SV,
          asset: {
            sampleRate: wV,
            numberOfChannels: nV,
            sampleCount: Math.round(cV * wV / jV),
            channelLayout: eV,
            pcmResolution: TV
          }
        }
      },
      LX = VV => {
        const XV = new Uint8Array(20),
          PV = (0, pV.zd)(XV);
        PV.setUint32(0, VV.sampleRate), PV.setUint32(4, VV.bitRate), PV.setUint32(8, VV.bitRate), XV[12] = VV.pcmResolution;
        const tV = VV.core && !VV.hasExtensions ? 1 : 0,
          fV = new ZV.d(XV);
        return fV.seekToByte(13), fV.writeBits(2, Math.max(ZX.indexOf(VV.sampleCount), 0)), fV.writeBits(5, tV), fV.writeBits(1, VV.core?.lfePresent ? 1 : 0), fV.writeBits(6, VV.core?.amode ?? 0), fV.writeBits(14, VV.core ? VV.core.frameSize - 1 : 0), fV.writeBits(1, 0), fV.writeBits(3, 0), fV.writeBits(16, VV.channelLayout), fV.writeBits(1, 0), fV.writeBits(1, 0), fV.writeBits(1, 0), fV.writeBits(5, 0), XV
      }
  },
  42927: (VV, XV, PV) => {
    PV.d(XV, {
      $: () => vV,
      B: () => sV,
      F: () => CV,
      J: () => UV,
      K: () => YV,
      M: () => WV,
      P: () => rV,
      T: () => KV,
      U: () => FV,
      W: () => BV,
      X: () => QV,
      c: () => gV,
      g: () => ZV,
      j: () => SV,
      n: () => EV,
      p: () => IV,
      s: () => jV,
      u: () => fV,
      y: () => bV,
      z: () => lV
    });
    var tV = PV(42929),
      pV = PV(42897);
    const fV = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      IV = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      SV = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      gV = [...SV, ...IV],
      jV = ["webvtt"],
      ZV = [{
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
      cV = [{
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
      bV = [{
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
      kV = [{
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
      LV = ".01.01.01.01.00",
      TV = ".0.110.01.01.01.0",
      wV = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      nV = ["dtsc", "dtsh", "dtsl", "dtse"],
      eV = [{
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
      sV = (VV, XV, PV, tV, fV) => {
        if ("avc" === VV) {
          const VV = 100,
            fV = Math.ceil(XV / 16) * Math.ceil(PV / 16),
            IV = ZV.find((VV => fV <= VV.maxMacroblocks && tV <= VV.maxBitrate)) ?? (0, pV.tc)(ZV),
            SV = IV ? IV.level : 0;
          return `avc1.${VV.toString(16).padStart(2,"0")}${"00"}${SV.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === VV) {
          const VV = "",
            fV = 1,
            IV = "6",
            SV = XV * PV,
            gV = cV.find((VV => SV <= VV.maxPictureSize && tV <= VV.maxBitrate)) ?? (0, pV.tc)(cV),
            jV = "B0";
          return `hev1.${VV}${fV}.${IV}.${gV.tier}${gV.level}.${jV}`
        }
        if ("vp8" === VV) return "vp8";
        if ("vp9" === VV) {
          const VV = XV * PV,
            fV = "08";
          return `vp09.${"00"}.${(bV.find((XV=>VV<=XV.maxPictureSize&&tV<=XV.maxBitrate))??(0,pV.tc)(bV)).level.toString().padStart(2,"0")}.${fV}`
        }
        if ("av1" === VV) {
          const VV = 0,
            fV = XV * PV,
            IV = kV.find((VV => fV <= VV.maxPictureSize && tV <= VV.maxBitrate)) ?? (0, pV.tc)(kV),
            SV = "08";
          return `av01.${VV}.${IV.level.toString().padStart(2,"0")}${IV.tier}.${SV}`
        }
        if ("prores" === VV) {
          const VV = 2073600,
            pV = Math.pow(XV * PV / VV, .95),
            IV = eV.filter((VV => VV.alpha === fV));
          let SV = IV[0].fourCc,
            gV = 1 / 0;
          for (const {
              fourCc: XV,
              bitrate: PV
            }
            of IV) {
            const VV = Math.abs(PV * pV - tV);
            VV < gV && (gV = VV, SV = XV)
          }
          return SV
        }
        throw (0, pV.I)(VV), new TypeError(`Unhandled codec '${String(VV)}'.`)
      },
      YV = VV => {
        const XV = VV.split(".");
        return [1, 1, Number(XV[1]), 2, 1, Number(XV[2]), 3, 1, Number(XV[3]), 4, 1, XV[4] ? Number(XV[4]) : 1]
      },
      UV = VV => {
        const XV = VV.split("."),
          PV = Number(XV[1]),
          tV = XV[2],
          pV = (PV << 5) + Number(tV.slice(0, -1)),
          fV = "H" === tV.slice(-1) ? 1 : 0,
          IV = Number(XV[3]);
        return [129, pV, (fV << 7) + ((8 === IV ? 0 : 1) << 6) + ((12 === IV ? 1 : 0) << 5) + ((XV[4] ? Number(XV[4]) : 0) << 4) + ((XV[5] ? Number(XV[5][0]) : 1) << 3) + ((XV[5] ? Number(XV[5][1]) : 1) << 2) + (XV[5] ? Number(XV[5][2]) : 0), 0]
      },
      CV = VV => {
        const {
          codec: XV,
          codecDescription: PV,
          colorSpace: fV,
          avcCodecInfo: IV,
          hevcCodecInfo: SV,
          vp9CodecInfo: gV,
          av1CodecInfo: jV,
          proresFormat: ZV
        } = VV;
        if ("avc" === XV) {
          if ((0, pV.K)(null !== VV.avcType), IV) {
            const XV = new Uint8Array([IV.avcProfileIndication, IV.profileCompatibility, IV.avcLevelIndication]);
            return `avc${VV.avcType}.${(0,pV.T)(XV)}`
          }
          if (!PV || PV.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${VV.avcType}.${(0,pV.T)(PV.subarray(1,4))}`
        }
        if ("hevc" === XV) {
          let VV, XV, tV, fV, IV, gV;
          if (SV) VV = SV.generalProfileSpace, XV = SV.generalProfileIdc, tV = (0, pV.Uc)(SV.generalProfileCompatibilityFlags), fV = SV.generalTierFlag, IV = SV.generalLevelIdc, gV = [...SV.generalConstraintIndicatorFlags];
          else {
            if (!PV || PV.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const SV = (0, pV.zd)(PV),
              jV = SV.getUint8(1);
            VV = jV >> 6 & 3, XV = 31 & jV, tV = (0, pV.Uc)(SV.getUint32(2)), fV = jV >> 5 & 1, IV = SV.getUint8(12), gV = [];
            for (let VV = 0; VV < 6; VV++) gV.push(SV.getUint8(6 + VV))
          }
          let jV = "hev1.";
          for (jV += ["", "A", "B", "C"][VV] + XV, jV += ".", jV += tV.toString(16).toUpperCase(), jV += ".", jV += 0 === fV ? "L" : "H", jV += IV; gV.length > 0 && 0 === gV[gV.length - 1];) gV.pop();
          return gV.length > 0 && (jV += ".", jV += gV.map((VV => VV.toString(16).toUpperCase())).join(".")), jV
        }
        if ("vp8" === XV) return "vp8";
        if ("vp9" === XV) {
          if (!gV) {
            const XV = VV.width * VV.height;
            let PV = (0, pV.tc)(bV).level;
            for (const VV of bV)
              if (XV <= VV.maxPictureSize) {
                PV = VV.level;
                break
              } return `vp09.00.${PV.toString().padStart(2,"0")}.08`
          }
          let XV = `vp09.${gV.profile.toString().padStart(2,"0")}.${gV.level.toString().padStart(2,"0")}.${gV.bitDepth.toString().padStart(2,"0")}.${gV.chromaSubsampling.toString().padStart(2,"0")}`;
          return XV += `.${gV.colourPrimaries.toString().padStart(2,"0")}.${gV.transferCharacteristics.toString().padStart(2,"0")}.${gV.matrixCoefficients.toString().padStart(2,"0")}.${gV.videoFullRangeFlag.toString().padStart(2,"0")}`, XV.endsWith(LV) && (XV = XV.slice(0, -15)), XV
        }
        if ("av1" === XV) {
          if (!jV) {
            const XV = VV.width * VV.height;
            let PV = (0, pV.tc)(bV).level;
            for (const VV of bV)
              if (XV <= VV.maxPictureSize) {
                PV = VV.level;
                break
              } return `av01.0.${PV.toString().padStart(2,"0")}M.08`
          }
          const XV = jV.profile,
            PV = jV.level.toString().padStart(2, "0"),
            IV = jV.tier ? "H" : "M",
            SV = jV.bitDepth.toString().padStart(2, "0"),
            gV = jV.monochrome ? "1" : "0",
            ZV = 100 * jV.chromaSubsamplingX + 10 * jV.chromaSubsamplingY + 1 * (jV.chromaSubsamplingX && jV.chromaSubsamplingY ? jV.chromaSamplePosition : 0);
          let cV, kV, LV, wV;
          (0, tV.p)(jV) ? (cV = jV.colourPrimaries, kV = jV.transferCharacteristics, LV = jV.matrixCoefficients, wV = jV.videoFullRangeFlag) : (cV = fV?.primaries ? pV.h[fV.primaries] : 1, kV = fV?.transfer ? pV.v[fV.transfer] : 1, LV = fV?.matrix ? pV.q[fV.matrix] : 1, wV = fV?.fullRange ? 1 : 0);
          let nV = `av01.${XV}.${PV}${IV}.${SV}`;
          return nV += `.${gV}.${ZV.toString().padStart(3,"0")}`, nV += `.${cV.toString().padStart(2,"0")}`, nV += `.${kV.toString().padStart(2,"0")}`, nV += `.${LV.toString().padStart(2,"0")}`, nV += `.${wV}`, nV.endsWith(TV) && (nV = nV.slice(0, -17)), nV
        }
        if ("prores" === XV) return ZV ?? "apch";
        throw null !== XV && (0, pV.I)(XV), new TypeError(`Unhandled codec '${XV}'.`)
      },
      lV = (VV, XV, PV) => {
        if ("aac" === VV) return XV >= 2 && PV <= 24e3 ? "mp4a.40.29" : PV <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === VV) return "mp3";
        if ("opus" === VV) return "opus";
        if ("vorbis" === VV) return "vorbis";
        if ("flac" === VV) return "flac";
        if ("ac3" === VV) return "ac-3";
        if ("eac3" === VV) return "ec-3";
        if ("dts" === VV) return "dtsc";
        if (IV.includes(VV)) return VV;
        throw new TypeError(`Unhandled codec '${VV}'.`)
      },
      EV = 48e3,
      OV = /^pcm-([usf])(\d+)(be)?$/,
      FV = VV => {
        if ((0, pV.K)(IV.includes(VV)), "ulaw" === VV) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === VV) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const XV = OV.exec(VV);
        let PV;
        (0, pV.K)(XV), PV = "u" === XV[1] ? "unsigned" : "s" === XV[1] ? "signed" : "float";
        return {
          dataType: PV,
          sampleSize: Number(XV[2]) / 8,
          littleEndian: "be" !== XV[3],
          silentValue: "pcm-u8" === VV ? 128 : 0
        }
      },
      KV = VV => VV.startsWith("avc1") || VV.startsWith("avc3") ? "avc" : VV.startsWith("hev1") || VV.startsWith("hvc1") ? "hevc" : "vp8" === VV ? "vp8" : VV.startsWith("vp09") ? "vp9" : VV.startsWith("av01") ? "av1" : wV.includes(VV) ? "prores" : "mp3" === VV || "mp4a.69" === VV || "mp4a.6B" === VV || "mp4a.6b" === VV || "mp4a.40.34" === VV ? "mp3" : VV.startsWith("mp4a.40.") || "mp4a.67" === VV ? "aac" : "opus" === VV || "Opus" === VV ? "opus" : "vorbis" === VV ? "vorbis" : "flac" === VV ? "flac" : "ac-3" === VV || "ac3" === VV ? "ac3" : "ec-3" === VV || "eac3" === VV ? "eac3" : nV.includes(VV) ? "dts" : "ulaw" === VV ? "ulaw" : "alaw" === VV ? "alaw" : OV.test(VV) ? VV : "webvtt" === VV ? "webvtt" : null,
      rV = VV => "avc" === VV ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === VV ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      WV = VV => "aac" === VV ? {
        aac: {
          format: "aac"
        }
      } : "opus" === VV ? {
        opus: {
          format: "opus"
        }
      } : {},
      dV = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...wV],
      aV = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      iV = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      zV = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      uV = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      vV = (VV, XV) => {
        if (!VV) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof VV) throw new TypeError("Video chunk metadata must be an object.");
        if (!VV.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof VV.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof VV.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!dV.some((XV => VV.decoderConfig.codec.startsWith(XV)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(VV.decoderConfig.codedWidth) || VV.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(VV.decoderConfig.codedHeight) || VV.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== VV.decoderConfig.displayAspectWidth && (!Number.isInteger(VV.decoderConfig.displayAspectWidth) || VV.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== VV.decoderConfig.displayAspectHeight && (!Number.isInteger(VV.decoderConfig.displayAspectHeight) || VV.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== VV.decoderConfig.displayAspectWidth !== (void 0 !== VV.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== VV.decoderConfig.description && !(0, pV.Fb)(VV.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== VV.decoderConfig.colorSpace) {
          const {
            colorSpace: XV
          } = VV.decoderConfig;
          if ("object" !== typeof XV) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const PV = Object.keys(pV.h);
          if (null != XV.primaries && !PV.includes(XV.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${PV.join(", ")}.`);
          const tV = Object.keys(pV.v);
          if (null != XV.transfer && !tV.includes(XV.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${tV.join(", ")}.`);
          const fV = Object.keys(pV.q);
          if (null != XV.matrix && !fV.includes(XV.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${fV.join(", ")}.`);
          if (null != XV.fullRange && "boolean" !== typeof XV.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (VV.decoderConfig.codec.startsWith("avc1") || VV.decoderConfig.codec.startsWith("avc3")) {
          if (!aV.test(VV.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (VV.decoderConfig.codec.startsWith("hev1") || VV.decoderConfig.codec.startsWith("hvc1")) {
          if (!iV.test(VV.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (VV.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== VV.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (VV.decoderConfig.codec.startsWith("vp09")) {
          if (!zV.test(VV.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (VV.decoderConfig.codec.startsWith("av01")) {
          if (!uV.test(VV.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (wV.some((XV => VV.decoderConfig.codec.startsWith(XV))) && !wV.some((XV => VV.decoderConfig.codec === XV))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${wV.join(", ")}.`);
        if (null !== XV && KV(VV.decoderConfig.codec) !== XV) throw new TypeError(`Video chunk metadata decoder configuration codec string '${VV.decoderConfig.codec}' does not fit to the track codec '${XV}'.`)
      },
      DV = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      BV = (VV, XV) => {
        if (!VV) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof VV) throw new TypeError("Audio chunk metadata must be an object.");
        if (!VV.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof VV.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof VV.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!DV.some((XV => VV.decoderConfig.codec.startsWith(XV)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(VV.decoderConfig.sampleRate) || VV.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(VV.decoderConfig.numberOfChannels) || VV.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== VV.decoderConfig.description && !(0, pV.Fb)(VV.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (VV.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== VV.decoderConfig.codec && "mp4a.6B" !== VV.decoderConfig.codec && "mp4a.6b" !== VV.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(VV.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (VV.decoderConfig.codec.startsWith("mp3") || VV.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== VV.decoderConfig.codec && "mp4a.69" !== VV.decoderConfig.codec && "mp4a.6B" !== VV.decoderConfig.codec && "mp4a.6b" !== VV.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (VV.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== VV.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (VV.decoderConfig.description && VV.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (VV.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== VV.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!VV.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (VV.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== VV.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const XV = 42;
          if (!VV.decoderConfig.description || VV.decoderConfig.description.byteLength < XV) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (VV.decoderConfig.codec.startsWith("ac-3") || VV.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== VV.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (VV.decoderConfig.codec.startsWith("ec-3") || VV.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== VV.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (VV.decoderConfig.codec.startsWith("dts")) {
          if (!nV.includes(VV.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${nV.join(", ")}.`)
        } else if ((VV.decoderConfig.codec.startsWith("pcm") || VV.decoderConfig.codec.startsWith("ulaw") || VV.decoderConfig.codec.startsWith("alaw")) && !IV.includes(VV.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${IV.join(", ")}).`);
        if (null !== XV && KV(VV.decoderConfig.codec) !== XV) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${VV.decoderConfig.codec}' does not fit to the track codec '${XV}'.`)
      },
      QV = VV => {
        if (!VV) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof VV) throw new TypeError("Subtitle metadata must be an object.");
        if (!VV.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof VV.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof VV.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42967: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => bV,
      f: () => cV,
      g: () => nV,
      h: () => gV,
      j: () => eV,
      m: () => jV,
      q: () => IV
    });
    var tV = PV(42927),
      pV = PV(42897),
      fV = PV(42976);
    new Map, new Map;
    const IV = VV => {
        if (!VV || "object" !== typeof VV) throw new TypeError("Encoding config must be an object.");
        if (!tV.u.includes(VV.codec)) throw new TypeError(`Invalid video codec '${VV.codec}'. Must be one of: ${tV.u.join(", ")}.`);
        const XV = VV.bitrate;
        if (void 0 === VV.quality && void 0 === XV) throw new TypeError("config.quality must be provided.");
        if (void 0 !== VV.quality && void 0 !== XV) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== VV.quality && !(VV.quality instanceof bV)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== XV && !(XV instanceof bV) && (!Number.isInteger(XV) || XV <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== VV.keyFrameInterval && (!Number.isFinite(VV.keyFrameInterval) || VV.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== VV.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(VV.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== VV.transform) {
          if ("object" !== typeof VV.transform || !VV.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== VV.transform.width && (!Number.isInteger(VV.transform.width) || VV.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== VV.transform.height && (!Number.isInteger(VV.transform.height) || VV.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== VV.transform.fit && !["fill", "contain", "cover"].includes(VV.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== VV.transform.width && void 0 !== VV.transform.height && void 0 === VV.transform.fit && !["fill", "contain", "cover"].includes(VV.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== VV.transform.fit && ["fill", "contain", "cover"].includes(VV.sizeChangeBehavior) && VV.transform.fit !== VV.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== VV.transform.rotate && ![0, 90, 180, 270].includes(VV.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== VV.transform.flip && "boolean" !== typeof VV.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== VV.transform.crop && (0, fV.k)(VV.transform.crop, "config.transform."), void 0 !== VV.transform.process && "function" !== typeof VV.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== VV.transform.frameRate && (!Number.isFinite(VV.transform.frameRate) || VV.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== VV.transform.force && "boolean" !== typeof VV.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== VV.onEncodedPacket && "function" !== typeof VV.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== VV.onEncoderConfig && "function" !== typeof VV.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== VV.onEncodedSample && "function" !== typeof VV.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        SV(VV.codec, VV)
      },
      SV = (VV, XV) => {
        if (!XV || "object" !== typeof XV) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== XV.alpha && !["discard", "keep"].includes(XV.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const PV = XV.bitrateMode;
        if (void 0 !== PV && !["constant", "variable"].includes(PV)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== XV.latencyMode && !["quality", "realtime"].includes(XV.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== XV.fullCodecString && "string" !== typeof XV.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== XV.fullCodecString && (0, tV.T)(XV.fullCodecString) !== VV) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${VV}).`);
        if (void 0 !== XV.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(XV.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== XV.scalabilityMode && "string" !== typeof XV.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== XV.contentHint && "string" !== typeof XV.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      gV = VV => {
        const XV = VV.bitrateMode,
          PV = VV.quality._toVideoRateControl(VV.codec, VV.width, VV.height, XV),
          fV = (XV, PV, pV) => ({
            codec: VV.fullCodecString ?? (0, tV.B)(VV.codec, VV.width, VV.height, pV, "keep" === VV.alpha),
            width: VV.width,
            height: VV.height,
            displayWidth: VV.squarePixelWidth,
            displayHeight: VV.squarePixelHeight,
            bitrate: XV,
            bitrateMode: PV,
            alpha: VV.alpha ?? "discard",
            framerate: VV.framerate,
            latencyMode: VV.latencyMode,
            hardwareAcceleration: VV.hardwareAcceleration,
            scalabilityMode: VV.scalabilityMode,
            contentHint: VV.contentHint,
            ...(0, tV.P)(VV.codec)
          }),
          IV = [];
        return null !== PV.quantizer && IV.push({
          config: fV(void 0, "quantizer", PV.bitrate),
          quantizer: PV.quantizer
        }), "quantizer" !== PV.bitrateMode && IV.push({
          config: fV(PV.bitrate, PV.bitrateMode, PV.bitrate),
          quantizer: null
        }), (0, pV.K)(IV.length > 0), IV
      },
      jV = VV => {
        if (!VV || "object" !== typeof VV) throw new TypeError("Encoding config must be an object.");
        if (!tV.c.includes(VV.codec)) throw new TypeError(`Invalid audio codec '${VV.codec}'. Must be one of: ${tV.c.join(", ")}.`);
        const XV = VV.bitrate;
        if (void 0 === VV.quality && void 0 === XV && !tV.p.includes(VV.codec) && "flac" !== VV.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== VV.quality && void 0 !== XV) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== VV.quality && !(VV.quality instanceof bV)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== XV && !(XV instanceof bV) && (!Number.isInteger(XV) || XV <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== VV.transform) {
          if ("object" !== typeof VV.transform || !VV.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== VV.transform.numberOfChannels && (!Number.isInteger(VV.transform.numberOfChannels) || VV.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== VV.transform.sampleRate && (!Number.isInteger(VV.transform.sampleRate) || VV.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== VV.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(VV.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== VV.transform.process && "function" !== typeof VV.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== VV.onEncodedPacket && "function" !== typeof VV.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== VV.onEncoderConfig && "function" !== typeof VV.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== VV.onEncodedSample && "function" !== typeof VV.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        ZV(VV.codec, VV)
      },
      ZV = (VV, XV) => {
        if (!XV || "object" !== typeof XV) throw new TypeError("Encoding options must be an object.");
        const PV = XV.bitrateMode;
        if (void 0 !== PV && !["constant", "variable"].includes(PV)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== XV.fullCodecString && "string" !== typeof XV.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== XV.fullCodecString && (0, tV.T)(XV.fullCodecString) !== VV) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${VV}).`)
      },
      cV = VV => {
        const XV = VV.bitrateMode;
        return {
          codec: VV.fullCodecString ?? (0, tV.z)(VV.codec, VV.numberOfChannels, VV.sampleRate),
          numberOfChannels: VV.numberOfChannels,
          sampleRate: VV.sampleRate,
          bitrate: VV.quality?._toAudioBitrate(VV.codec),
          bitrateMode: VV.quality?._bitrateMode ?? XV,
          ...(0, tV.M)(VV.codec)
        }
      };
    class bV {
      constructor(VV) {
        if ("number" !== typeof VV && "string" !== typeof VV || (VV = {
            quality: VV
          }), !VV || "object" !== typeof VV) throw new TypeError("options must be an object.");
        if (void 0 !== VV.bitrateMode && !["constant", "variable"].includes(VV.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in VV) {
          if ("string" === typeof VV.quality ? !(VV.quality in kV) : "number" !== typeof VV.quality || Number.isNaN(VV.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== VV.preferBitrate && "boolean" !== typeof VV.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in VV || "quantizer" in VV) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof VV.quality ? kV[VV.quality] : VV.quality, this._preferBitrate = VV.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== VV.bitrate && (!Number.isInteger(VV.bitrate) || VV.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== VV.quantizer && (!Number.isInteger(VV.quantizer) || VV.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === VV.bitrate && void 0 === VV.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in VV) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = VV.bitrate, this._quantizer = VV.quantizer
        }
        this._bitrateMode = VV.bitrateMode
      }
      _toVideoRateControl(VV, XV, PV, tV) {
        const fV = LV[VV];
        let IV, SV = null,
          gV = this._bitrateMode ?? tV ?? "variable";
        if (void 0 !== this._quantizer) {
          if (fV)
            if (this._quantizer < fV.min || this._quantizer > fV.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${VV}'; must be between ${fV.min} and ${fV.max}.`)
            } else SV = this._quantizer, void 0 === this._bitrate && (gV = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${VV}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && fV && !this._preferBitrate && ((0, pV.K)(void 0 !== this._quality), SV = (0, pV.Z)(Math.round((0, pV.xc)(fV.worst, fV.best, this._quality)), fV.min, fV.max));
        if (void 0 !== this._bitrate) IV = this._bitrate;
        else {
          let tV = this._quality;
          void 0 === tV && ((0, pV.K)(null !== SV && fV), tV = (0, pV.Z)((SV - fV.worst) / (fV.best - fV.worst), 0, 1)), IV = wV(VV, XV, PV, TV(tV))
        }
        return {
          quantizer: SV,
          bitrate: IV,
          bitrateMode: gV
        }
      }
      _toVideoBitrate(VV, XV, PV) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, pV.K)(void 0 !== this._quality), wV(VV, XV, PV, TV(this._quality)))
      }
      _toAudioBitrate(VV) {
        if (tV.p.includes(VV) || "flac" === VV) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const XV = TV(this._quality),
          PV = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [VV];
        if (!PV) throw new Error(`Unhandled codec: ${VV}`);
        let pV = PV * XV;
        if ("aac" === VV) {
          pV = [96e3, 128e3, 16e4, 192e3].reduce(((VV, XV) => Math.abs(XV - pV) < Math.abs(VV - pV) ? XV : VV))
        } else if ("opus" === VV || "vorbis" === VV) pV = Math.max(6e3, pV);
        else if ("mp3" === VV) {
          pV = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((VV, XV) => Math.abs(XV - pV) < Math.abs(VV - pV) ? XV : VV))
        }
        return 1e3 * Math.round(pV / 1e3)
      }
    }
    const kV = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      LV = {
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
      TV = VV => .3 * Math.exp(2.5538 * VV),
      wV = (VV, XV, PV, tV) => {
        const pV = XV * PV,
          fV = 3e6,
          IV = fV * Math.pow(pV / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [VV] * tV;
        return 1e3 * Math.ceil(IV / 1e3)
      },
      nV = (VV, XV) => "avc" === VV ? {
        avc: {
          quantizer: XV
        }
      } : "hevc" === VV ? {
        hevc: {
          quantizer: XV
        }
      } : "vp9" === VV ? {
        vp9: {
          quantizer: XV
        }
      } : "av1" === VV ? {
        av1: {
          quantizer: XV
        }
      } : void(0, pV.K)(!1),
      eV = (VV, XV) => void 0 !== VV ? VV : void 0 !== XV ? XV instanceof bV ? XV : new bV({
        bitrate: XV
      }) : void 0
  },
  42932: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV, pV = PV(42897);
    ! function(VV) {
      VV[VV.Silent = 0] = "Silent", VV[VV.Errors = 1] = "Errors", VV[VV.Warnings = 2] = "Warnings", VV[VV.Info = 3] = "Info"
    }(tV || (tV = {}));
    class fV {
      constructor() {}
      static get level() {
        return fV._level
      }
      static set level(VV) {
        if (VV !== tV.Silent && VV !== tV.Errors && VV !== tV.Warnings && VV !== tV.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        fV._level = VV
      }
      static get _emitter() {
        return fV._emitterInstance ??= new pV.k
      }
      static on(VV, XV, PV) {
        return fV._emitter.on(VV, XV, PV)
      }
      static _error() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        fV._emitter._emit("error", XV), fV._level >= tV.Errors && console.error(...XV)
      }
      static _warn() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        fV._emitter._emit("warn", XV), fV._level >= tV.Warnings && console.warn(...XV)
      }
      static _info() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        fV._emitter._emit("info", XV), fV._level >= tV.Info && console.info(...XV)
      }
    }
    fV._level = tV.Info, fV._emitterInstance = null
  },
  42981: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => jV,
      f: () => ZV,
      i: () => gV,
      l: () => cV,
      o: () => IV
    });
    PV(42916);
    var tV = PV(42927);
    PV(42897), PV(42942);
    var pV = PV(42963);
    PV(42976), PV(42967);
    PV(42929), PV(42932), "function" === typeof SuppressedError && SuppressedError;
    class fV {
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
      async _flushAndClose(VV) {}
      close() {
        if (this._closingPromise) return;
        const VV = this._connectedTrack;
        if (!VV) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === VV.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== VV.output.state && "finalized" !== VV.output.state && VV.output._muxer.onTrackClose(VV)
        })()
      }
      async _flushOrWaitForOngoingClose(VV) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(VV), this._closed = !0
        })()
      }
    }
    class IV extends fV {
      constructor(VV) {
        if (super(), !tV.u.includes(VV)) throw new TypeError(`Invalid video codec '${VV}'. Must be one of: ${tV.u.join(", ")}.`);
        this._codec = VV
      }
    }
    const SV = (VV, XV) => {
      if (VV.metadata.hasOnlyKeyPackets && "key" !== XV.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class gV extends IV {
      constructor(VV) {
        super(VV)
      }
      add(VV, XV) {
        if (!(VV instanceof pV.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (VV.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== XV && (!XV || "object" !== typeof XV)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), SV(this._connectedTrack, VV), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, VV, XV)
      }
    }
    class jV extends fV {
      constructor(VV) {
        if (super(), !tV.c.includes(VV)) throw new TypeError(`Invalid audio codec '${VV}'. Must be one of: ${tV.c.join(", ")}.`);
        this._codec = VV
      }
    }
    class ZV extends jV {
      constructor(VV) {
        super(VV)
      }
      add(VV, XV) {
        if (!(VV instanceof pV.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (VV.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== XV && (!XV || "object" !== typeof XV)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, VV, XV)
      }
    }
    class cV extends fV {
      constructor(VV) {
        if (super(), !tV.s.includes(VV)) throw new TypeError(`Invalid subtitle codec '${VV}'. Must be one of: ${tV.s.join(", ")}.`);
        this._codec = VV
      }
    }
  },
  42904: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV,
      f: () => gV,
      i: () => pV,
      m: () => SV,
      n: () => IV,
      p: () => jV
    });
    var tV = PV(42897);
    class pV {
      constructor(VV, XV) {
        if (this.data = VV, this.mimeType = XV, !(VV instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof XV) throw new TypeError("mimeType must be a string.")
      }
    }
    class fV {
      constructor(VV, XV, PV, tV) {
        if (this.data = VV, this.mimeType = XV, this.name = PV, this.description = tV, !(VV instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== XV && "string" !== typeof XV) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== PV && "string" !== typeof PV) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== tV && "string" !== typeof tV) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const IV = VV => {
        if (!VV || "object" !== typeof VV) throw new TypeError("tags must be an object.");
        if (void 0 !== VV.title && "string" !== typeof VV.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== VV.description && "string" !== typeof VV.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== VV.artist && "string" !== typeof VV.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== VV.album && "string" !== typeof VV.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== VV.albumArtist && "string" !== typeof VV.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== VV.trackNumber && (!Number.isInteger(VV.trackNumber) || VV.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== VV.tracksTotal && (!Number.isInteger(VV.tracksTotal) || VV.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== VV.discNumber && (!Number.isInteger(VV.discNumber) || VV.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== VV.discsTotal && (!Number.isInteger(VV.discsTotal) || VV.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== VV.genre && "string" !== typeof VV.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== VV.date && (!(VV.date instanceof Date) || Number.isNaN(VV.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== VV.beatsPerMinute && (!Number.isInteger(VV.beatsPerMinute) || VV.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== VV.lyrics && "string" !== typeof VV.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== VV.images) {
          if (!Array.isArray(VV.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const XV of VV.images) {
            if (!XV || "object" !== typeof XV) throw new TypeError("Each image in tags.images must be an object.");
            if (!(XV.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof XV.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(XV.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== VV.comment && "string" !== typeof VV.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== VV.raw) {
          if (!VV.raw || "object" !== typeof VV.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const XV of Object.values(VV.raw))
            if (null !== XV && "string" !== typeof XV && (!Array.isArray(XV) || !XV.every((VV => "string" === typeof VV))) && !(XV instanceof Uint8Array) && !(XV instanceof pV) && !(XV instanceof fV) && !(0, tV.$b)(XV)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      SV = VV => void 0 === VV.title && void 0 === VV.description && void 0 === VV.artist && void 0 === VV.album && void 0 === VV.albumArtist && void 0 === VV.trackNumber && void 0 === VV.tracksTotal && void 0 === VV.discNumber && void 0 === VV.discsTotal && void 0 === VV.genre && void 0 === VV.beatsPerMinute && void 0 === VV.date && void 0 === VV.lyrics && (!VV.images || 0 === VV.images.length) && void 0 === VV.comment && (void 0 === VV.raw || 0 === Object.keys(VV.raw).length),
      gV = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      jV = VV => {
        if (!VV || "object" !== typeof VV) throw new TypeError("disposition must be an object.");
        if (void 0 !== VV.default && "boolean" !== typeof VV.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== VV.primary && "boolean" !== typeof VV.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== VV.forced && "boolean" !== typeof VV.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== VV.original && "boolean" !== typeof VV.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== VV.commentary && "boolean" !== typeof VV.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== VV.hearingImpaired && "boolean" !== typeof VV.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== VV.visuallyImpaired && "boolean" !== typeof VV.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  42897: (VV, XV, PV) => {
    function tV(VV) {
      if (!VV) throw new Error("Assertion failed.")
    }
    PV.d(XV, {
      $b: () => qX,
      $c: () => xV,
      Ad: () => CV,
      B: () => yV,
      Bc: () => kX,
      Cc: () => AV,
      Cd: () => UX,
      D: () => FX,
      Db: () => sX,
      Dc: () => LV,
      Dd: () => rX,
      E: () => OX,
      Ec: () => IV,
      Ed: () => QX,
      Fb: () => zV,
      Hc: () => CX,
      I: () => hV,
      Id: () => UV,
      Jb: () => bX,
      K: () => tV,
      Kc: () => XX,
      Mb: () => LX,
      Nb: () => ZX,
      Nc: () => QV,
      O: () => BV,
      Oc: () => sV,
      Q: () => YX,
      Qb: () => tX,
      Qc: () => YV,
      T: () => vV,
      Ub: () => rV,
      Uc: () => DV,
      V: () => gV,
      Vb: () => eV,
      Vc: () => cV,
      Xb: () => lX,
      Yc: () => HV,
      Z: () => RV,
      _: () => BX,
      cb: () => nX,
      cc: () => wX,
      d: () => uV,
      dd: () => kV,
      fb: () => iV,
      fc: () => nV,
      fd: () => DX,
      h: () => WV,
      hd: () => JV,
      ib: () => TV,
      ic: () => gX,
      j: () => IX,
      jd: () => NV,
      k: () => hX,
      mb: () => fX,
      mc: () => EX,
      n: () => SV,
      nd: () => GV,
      pc: () => eX,
      pd: () => KX,
      q: () => aV,
      qb: () => jV,
      qd: () => FV,
      s: () => fV,
      tc: () => wV,
      td: () => KV,
      u: () => pX,
      ub: () => oV,
      v: () => dV,
      wb: () => mV,
      wd: () => oX,
      xc: () => MV,
      y: () => OV,
      yb: () => qV,
      zb: () => VX,
      zd: () => lV
    });
    const pV = Math.PI / 180,
      fV = 180 / Math.PI,
      IV = VV => {
        const XV = (VV % 360 + 360) % 360;
        if (0 === XV || 90 === XV || 180 === XV || 270 === XV) return XV;
        throw new Error(`Invalid rotation ${VV}.`)
      },
      SV = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      gV = (VV, XV, PV) => {
        const [tV, pV, , fV, IV] = VV, SV = Math.abs(tV) * XV + Math.abs(fV) * PV, gV = Math.abs(pV) * XV + Math.abs(IV) * PV;
        return LV(LV(bV(-XV / 2, -PV / 2), VV), bV(SV / 2, gV / 2))
      },
      jV = VV => {
        const [XV, PV] = VV, tV = Math.atan2(PV, ZV(VV) ? -XV : XV);
        return IV(xV(tV * fV, 90))
      },
      ZV = VV => {
        const [XV, PV, , tV, pV] = VV;
        return XV * pV - PV * tV < 0
      },
      cV = VV => {
        const XV = VV * pV,
          PV = Math.round(Math.cos(XV)),
          tV = Math.round(Math.sin(XV));
        return [PV, tV, 0, -tV, PV, 0, 0, 0, 1]
      },
      bV = (VV, XV) => [1, 0, 0, 0, 1, 0, VV, XV, 1],
      kV = (VV, XV) => [VV, 0, 0, 0, XV, 0, 0, 0, 1],
      LV = (VV, XV) => {
        const PV = new Array(9);
        for (let tV = 0; tV < 3; tV++)
          for (let pV = 0; pV < 3; pV++) PV[3 * tV + pV] = VV[3 * tV] * XV[pV] + VV[3 * tV + 1] * XV[3 + pV] + VV[3 * tV + 2] * XV[6 + pV];
        return PV
      },
      TV = (VV, XV, PV, tV) => ({
        rotation: IV(VV + (XV ? -PV : PV)),
        flip: XV !== tV
      }),
      wV = VV => VV && VV[VV.length - 1],
      nV = VV => VV >= 0 && VV < 2 ** 32,
      eV = VV => VV >= -(2 ** 31) && VV < 2 ** 31,
      sV = VV => {
        let XV = 0;
        for (; 0 === VV.readBits(1) && XV < 32;) XV++;
        if (XV >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << XV) - 1 + VV.readBits(XV)
      },
      YV = VV => {
        const XV = sV(VV);
        return 0 === (1 & XV) ? -(XV >> 1) : XV + 1 >> 1
      },
      UV = (VV, XV, PV, tV) => {
        for (let pV = XV; pV < PV; pV++) {
          const XV = Math.floor(pV / 8);
          let fV = VV[XV];
          const IV = 7 - (7 & pV);
          fV &= ~(1 << IV), fV |= (tV & 1 << PV - pV - 1) >> PV - pV - 1 << IV, VV[XV] = fV
        }
      },
      CV = VV => VV.constructor === Uint8Array ? VV : ArrayBuffer.isView(VV) ? new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength) : new Uint8Array(VV),
      lV = VV => VV.constructor === DataView ? VV : ArrayBuffer.isView(VV) ? new DataView(VV.buffer, VV.byteOffset, VV.byteLength) : new DataView(VV),
      EV = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const XV = new Uint8Array(3 * VV.length);
          let PV = 0;
          for (let tV = 0; tV < VV.length; tV++) {
            let pV = VV.charCodeAt(tV);
            if (pV < 128) XV[PV++] = pV;
            else if (pV < 2048) XV[PV++] = 192 | pV >> 6, XV[PV++] = 128 | 63 & pV;
            else if (pV < 55296 || pV > 57343) XV[PV++] = 224 | pV >> 12, XV[PV++] = 128 | pV >> 6 & 63, XV[PV++] = 128 | 63 & pV;
            else {
              const fV = tV + 1 < VV.length ? VV.charCodeAt(tV + 1) : 0;
              pV < 56320 && fV >= 56320 && fV <= 57343 ? (pV = 65536 + (pV - 55296 << 10) + (fV - 56320), tV++, XV[PV++] = 240 | pV >> 18, XV[PV++] = 128 | pV >> 12 & 63, XV[PV++] = 128 | pV >> 6 & 63, XV[PV++] = 128 | 63 & pV) : (XV[PV++] = 239, XV[PV++] = 191, XV[PV++] = 189)
            }
          }
          return XV.slice(0, PV)
        }
      },
      OV = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const XV = VV.trim().toLowerCase();
          if ("utf-8" === XV || "utf8" === XV || "unicode-1-1-utf-8" === XV) this.encoding = "utf-8";
          else if ("utf-16le" === XV || "utf-16" === XV) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== XV) throw new RangeError(`The encoding label provided ('${VV}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(VV) {
          const XV = VV ? CV(VV) : new Uint8Array(0),
            PV = [];
          if ("utf-8" === this.encoding) {
            let VV = XV.length >= 3 && 239 === XV[0] && 187 === XV[1] && 191 === XV[2] ? 3 : 0;
            for (; VV < XV.length;) {
              const tV = XV[VV];
              if (tV < 128) {
                PV.push(tV), VV++;
                continue
              }
              let pV, fV;
              if (tV >= 194 && tV < 224) pV = 1, fV = 31 & tV;
              else if (tV >= 224 && tV < 240) pV = 2, fV = 15 & tV;
              else {
                if (!(tV >= 240 && tV < 245)) {
                  PV.push(65533), VV++;
                  continue
                }
                pV = 3, fV = 7 & tV
              }
              let IV = 224 === tV ? 160 : 240 === tV ? 144 : 128,
                SV = 237 === tV ? 159 : 244 === tV ? 143 : 191,
                gV = 1;
              for (; gV <= pV; gV++) {
                const PV = VV + gV < XV.length ? XV[VV + gV] : 0;
                if (PV < IV || PV > SV) break;
                fV = fV << 6 | 63 & PV, IV = 128, SV = 191
              }
              VV += gV, gV <= pV ? PV.push(65533) : fV >= 65536 ? (fV -= 65536, PV.push(55296 | fV >> 10, 56320 | 1023 & fV)) : PV.push(fV)
            }
          } else {
            const VV = "utf-16le" === this.encoding,
              tV = VV ? 255 : 254,
              pV = VV ? 254 : 255;
            let fV = XV.length >= 2 && XV[0] === tV && XV[1] === pV ? 2 : 0;
            for (; fV + 1 < XV.length;) {
              const tV = VV ? XV[fV] | XV[fV + 1] << 8 : XV[fV] << 8 | XV[fV + 1];
              if (fV += 2, tV >= 55296 && tV <= 56319) {
                const pV = fV + 1 < XV.length ? VV ? XV[fV] | XV[fV + 1] << 8 : XV[fV] << 8 | XV[fV + 1] : -1;
                pV >= 56320 && pV <= 57343 ? (PV.push(tV, pV), fV += 2) : PV.push(65533)
              } else tV >= 56320 && tV <= 57343 ? PV.push(65533) : PV.push(tV)
            }
            fV < XV.length && PV.push(65533)
          }
          let tV = "";
          for (let pV = 0; pV < PV.length; pV += 8192) tV += String.fromCharCode(...PV.slice(pV, pV + 8192));
          return tV
        }
      },
      FV = new OV,
      KV = new EV,
      rV = VV => {
        for (let XV = 0; XV < VV.length; XV++) {
          if (VV.charCodeAt(XV) > 255) return !1
        }
        return !0
      },
      WV = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      dV = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      aV = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      iV = VV => !VV || null == VV.primaries && null == VV.transfer && null == VV.matrix && null == VV.fullRange,
      zV = VV => VV instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && VV instanceof SharedArrayBuffer || ArrayBuffer.isView(VV);
    class uV {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let VV;
        const XV = new Promise((XV => {
            let PV = !1;
            VV = () => {
              PV || (XV(), this.pending--, PV = !0)
            }
          })),
          PV = this.currentPromise;
        return this.currentPromise = XV, this.pending++, await PV, VV
      }
    }
    const vV = VV => [...VV].map((VV => VV.toString(16).padStart(2, "0"))).join(""),
      DV = VV => (VV = (VV = (VV = (VV = (VV = VV >> 1 & 1431655765 | (1431655765 & VV) << 1) >> 2 & 858993459 | (858993459 & VV) << 2) >> 4 & 252645135 | (252645135 & VV) << 4) >> 8 & 16711935 | (16711935 & VV) << 8) >> 16 & 65535 | (65535 & VV) << 16) >>> 0,
      BV = (VV, XV, PV) => {
        let tV = 0,
          pV = VV.length - 1,
          fV = -1;
        for (; tV <= pV;) {
          const IV = tV + (pV - tV + 1) / 2 | 0;
          PV(VV[IV]) <= XV ? (fV = IV, tV = IV + 1) : pV = IV - 1
        }
        return fV
      },
      QV = () => {
        let VV, XV;
        return {
          promise: new Promise(((PV, tV) => {
            VV = PV, XV = tV
          })),
          resolve: VV,
          reject: XV
        }
      },
      oV = (VV, XV) => {
        for (let PV = VV.length - 1; PV >= 0; PV--)
          if (XV(VV[PV])) return PV;
        return -1
      },
      hV = VV => {
        throw new Error(`Unexpected value: ${VV}`)
      },
      qV = (VV, XV, PV) => {
        const tV = VV.getUint8(XV),
          pV = VV.getUint8(XV + 1),
          fV = VV.getUint8(XV + 2);
        return PV ? tV | pV << 8 | fV << 16 : tV << 16 | pV << 8 | fV
      },
      GV = (VV, XV, PV, tV) => {
        PV >>>= 0, PV &= 16777215, tV ? (VV.setUint8(XV, 255 & PV), VV.setUint8(XV + 1, PV >>> 8 & 255), VV.setUint8(XV + 2, PV >>> 16 & 255)) : (VV.setUint8(XV, PV >>> 16 & 255), VV.setUint8(XV + 1, PV >>> 8 & 255), VV.setUint8(XV + 2, 255 & PV))
      },
      JV = (VV, XV, PV, tV) => {
        (PV = RV(PV, -8388608, 8388607)) < 0 && (PV = PV + 16777216 & 16777215), GV(VV, XV, PV, tV)
      },
      NV = (VV, XV, PV, tV) => {
        tV ? (VV.setUint32(XV + 0, PV, !0), VV.setInt32(XV + 4, Math.floor(PV / 2 ** 32), !0)) : (VV.setInt32(XV + 0, Math.floor(PV / 2 ** 32), !0), VV.setUint32(XV + 4, PV, !0))
      },
      RV = (VV, XV, PV) => Math.max(XV, Math.min(PV, VV)),
      MV = (VV, XV, PV) => VV + (XV - VV) * PV,
      AV = (VV, XV) => VV - Math.floor(VV / XV) * XV,
      yV = "und",
      xV = (VV, XV) => Math.round(VV / XV) * XV,
      HV = (VV, XV) => Math.round(VV * XV) / XV,
      mV = (VV, XV) => Math.floor(VV * XV) / XV,
      VX = VV => {
        let XV = 0;
        for (; VV;) XV++, VV >>= 1;
        return XV
      },
      XX = VV => {
        let XV = 0;
        for (; 0 !== VV;) VV &= VV - 1, XV++;
        return XV
      },
      PX = /^[a-z]{3}$/,
      tX = VV => PX.test(VV),
      pX = 1e6 * (1 + Number.EPSILON),
      fX = (VV, XV) => {
        const PV = VV < 0 ? -1 : 1;
        let tV = 0,
          pV = 1,
          fV = 1,
          IV = 0,
          SV = VV = Math.abs(VV);
        for (;;) {
          const VV = Math.floor(SV),
            gV = VV * fV + tV,
            jV = VV * IV + pV;
          if (jV > XV) return {
            num: PV * fV,
            den: IV
          };
          if (tV = fV, pV = IV, fV = gV, IV = jV, SV = 1 / (SV - VV), !isFinite(SV)) break
        }
        return {
          num: PV * fV,
          den: IV
        }
      };
    class IX {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(VV) {
        return this.currentPromise = this.currentPromise.then(VV)
      }
    }
    let SX = null;
    const gX = () => null !== SX ? SX : SX = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let jX = null;
    const ZX = () => null !== jX ? jX : jX = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let cX = null;
    const bX = () => null !== cX ? cX : cX = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const kX = VV => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${VV} is not available in this environment.` : `${VV} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      LX = VV => VV instanceof DOMException && "QuotaExceededError" === VV.name && /reclaimed/i.test(VV.message),
      TX = (async () => {})().constructor,
      wX = VV => VV instanceof TX || VV instanceof Promise || "function" === typeof VV?.then,
      nX = (VV, XV) => -1 !== VV ? VV : XV,
      eX = function*(VV) {
        for (const XV in VV) {
          const PV = VV[XV];
          void 0 !== PV && (yield {
            key: XV,
            value: PV
          })
        }
      },
      sX = VV => {
        switch (VV.toLowerCase()) {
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
      YX = VV => {
        let XV = "";
        for (let PV = 0; PV < VV.length; PV++) XV += String.fromCharCode(VV[PV]);
        return btoa(XV)
      },
      UX = (VV, XV) => {
        if (VV.length !== XV.length) return !1;
        for (let PV = 0; PV < VV.length; PV++)
          if (VV[PV] !== XV[PV]) return !1;
        return !0
      },
      CX = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      lX = VV => "number" === typeof VV && !Number.isNaN(VV),
      EX = (VV, XV) => {
        if (XV.includes("://")) return XV;
        if (VV.includes("://")) {
          const XV = VV.indexOf("?"); - 1 !== XV && (VV = VV.slice(0, XV))
        }
        let PV;
        if (XV.startsWith("/")) {
          const tV = VV.indexOf("://");
          if (-1 === tV) PV = XV;
          else {
            const pV = VV.indexOf("/", tV + 3);
            PV = -1 === pV ? VV + XV : VV.slice(0, pV) + XV
          }
        } else {
          const tV = VV.lastIndexOf("/");
          PV = -1 === tV ? XV : VV.slice(0, tV + 1) + XV
        }
        let tV = "";
        const pV = PV.indexOf("://");
        if (-1 !== pV) {
          const VV = PV.indexOf("/", pV + 3); - 1 !== VV && (tV = PV.slice(0, VV), PV = PV.slice(VV))
        }
        const fV = PV.split("/"),
          IV = [];
        for (const SV of fV) ".." === SV ? IV.pop() : "." !== SV && IV.push(SV);
        return tV + IV.join("/")
      },
      OX = (VV, XV) => {
        let PV = -1,
          tV = 1 / 0;
        for (let pV = 0; pV < VV.length; pV++) {
          const fV = XV(VV[pV]);
          fV < tV && (tV = fV, PV = pV)
        }
        return PV
      },
      FX = (VV, XV) => {
        let PV = -1,
          tV = -1 / 0;
        for (let pV = 0; pV < VV.length; pV++) {
          const fV = XV(VV[pV]);
          fV > tV && (tV = fV, PV = pV)
        }
        return PV
      },
      KX = VV => {
        tV(Number.isInteger(VV.num)), tV(Number.isInteger(VV.den)), tV(0 !== VV.den);
        let XV = Math.abs(VV.num),
          PV = Math.abs(VV.den);
        for (; 0 !== PV;) {
          const VV = XV % PV;
          XV = PV, PV = VV
        }
        const pV = XV || 1;
        return {
          num: VV.num / pV,
          den: VV.den / pV
        }
      },
      rX = (VV, XV) => {
        if ("object" !== typeof VV || !VV) throw new TypeError(`${XV} must be an object.`);
        if (!Number.isInteger(VV.left) || VV.left < 0) throw new TypeError(`${XV}.left must be a non-negative integer.`);
        if (!Number.isInteger(VV.top) || VV.top < 0) throw new TypeError(`${XV}.top must be a non-negative integer.`);
        if (!Number.isInteger(VV.width) || VV.width < 0) throw new TypeError(`${XV}.width must be a non-negative integer.`);
        if (!Number.isInteger(VV.height) || VV.height < 0) throw new TypeError(`${XV}.height must be a non-negative integer.`)
      };
    let WX, dX = 1;
    const aX = new Map,
      iX = new Map,
      zX = () => "undefined" === typeof window,
      uX = () => {
        const VV = new Map,
          XV = new Map;
        self.onmessage = PV => {
          const tV = PV.data;
          switch (tV.type) {
            case "set-timeout": {
              const XV = setTimeout((() => {
                VV.delete(tV.timerId), self.postMessage({
                  type: "fire",
                  timerId: tV.timerId
                })
              }), tV.delay);
              VV.set(tV.timerId, XV)
            }
            break;
            case "set-interval": {
              const VV = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: tV.timerId
                })
              }), tV.delay);
              XV.set(tV.timerId, VV)
            }
            break;
            case "clear-timeout": {
              const XV = VV.get(tV.timerId);
              void 0 !== XV && (clearTimeout(XV), VV.delete(tV.timerId))
            }
            break;
            case "clear-interval": {
              const VV = XV.get(tV.timerId);
              void 0 !== VV && (clearInterval(VV), XV.delete(tV.timerId))
            }
          }
        }
      },
      vX = () => {
        if (WX) return WX;
        const VV = `(${uX.toString()})();`,
          XV = URL.createObjectURL(new Blob([VV], {
            type: "text/javascript"
          }));
        return WX = new Worker(XV), URL.revokeObjectURL(XV), WX.onmessage = VV => {
          const XV = VV.data,
            PV = aX.get(XV.timerId);
          if (PV) return aX.delete(XV.timerId), void PV();
          const tV = iX.get(XV.timerId);
          tV && tV()
        }, WX
      },
      DX = (VV, XV) => {
        if (zX()) return {
          id: setInterval(VV, XV)
        };
        const PV = dX++;
        return iX.set(PV, (() => {
          VV()
        })), vX().postMessage({
          type: "set-interval",
          timerId: PV,
          delay: XV
        }), {
          id: PV
        }
      },
      BX = VV => {
        zX() ? clearInterval(VV.id) : (tV("number" === typeof VV.id), iX.delete(VV.id), vX().postMessage({
          type: "clear-interval",
          timerId: VV.id
        }))
      },
      QX = VV => new Promise((XV => setTimeout(XV, VV))),
      oX = VV => Array.isArray(VV) ? VV : [VV];
    class hX {
      constructor() {
        this._listeners = new Map
      }
      on(VV, XV, PV) {
        this._listeners.has(VV) || this._listeners.set(VV, new Set);
        const tV = {
          Sc: XV,
          once: PV?.once ?? !1
        };
        return this._listeners.get(VV).add(tV), () => {
          this._listeners.get(VV)?.delete(tV)
        }
      }
      _emit() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        const [tV, pV] = XV, fV = this._listeners.get(tV);
        if (fV)
          for (const SV of fV) {
            try {
              SV.Sc(pV)
            } catch (IV) {
              console.error(IV)
            }
            SV.once && fV.delete(SV)
          }
      }
    }
    const qX = VV => null !== VV && "object" === typeof VV && Object.getPrototypeOf(VV) === Object.prototype && Object.values(VV).every((VV => "string" === typeof VV))
  },
  42911: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => vP,
      f: () => DP,
      h: () => uP,
      j: () => iP,
      n: () => QP
    });
    var tV = PV(42916),
      pV = PV(42927);
    var fV;
    ! function(VV) {
      VV[VV.FrameCount = 1] = "FrameCount", VV[VV.FileSize = 2] = "FileSize", VV[VV.Toc = 4] = "Toc"
    }(fV || (fV = {}));
    var IV = PV(42932),
      SV = PV(42897);
    class gV {
      constructor(VV, XV, PV, tV, pV) {
        this.bytes = VV, this.view = XV, this.offset = PV, this.start = tV, this.end = pV, this.bufferPos = tV - PV
      }
      static tempFromBytes(VV) {
        return new gV(VV, (0, SV.zd)(VV), 0, 0, VV.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(VV) {
        this.bufferPos = VV - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(VV) {
        this.bufferPos += VV
      }
      slice(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - VV;
        if (VV < this.start || VV + XV > this.end) throw new RangeError("Slicing outside of original slice.");
        return new gV(this.bytes, this.view, this.offset, VV, VV + XV)
      }
    }
    const jV = (VV, XV) => {
        if (VV.filePos < VV.start || VV.filePos + XV > VV.end) throw new RangeError(`Tried reading [${VV.filePos}, ${VV.filePos+XV}), but slice is [${VV.start}, ${VV.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      ZV = (VV, XV) => {
        jV(VV, XV);
        const PV = VV.bytes.subarray(VV.bufferPos, VV.bufferPos + XV);
        return VV.bufferPos += XV, PV
      };
    var cV, bV;
    ! function(VV) {
      VV[VV.Unsynchronisation = 128] = "Unsynchronisation", VV[VV.ExtendedHeader = 64] = "ExtendedHeader", VV[VV.ExperimentalIndicator = 32] = "ExperimentalIndicator", VV[VV.Footer = 16] = "Footer"
    }(cV || (cV = {})),
    function(VV) {
      VV[VV.ISO_8859_1 = 0] = "ISO_8859_1", VV[VV.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", VV[VV.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", VV[VV.UTF_8 = 3] = "UTF_8"
    }(bV || (bV = {}));
    var kV = PV(42904);
    class LV {
      constructor(VV) {
        this.mutex = new SV.d, this.trackTimestampInfo = new WeakMap, this.output = VV
      }
      onTrackClose(VV) {}
      validateTimestamp(VV, XV, PV) {
        let tV = this.trackTimestampInfo.get(VV);
        if (tV) {
          if (PV && (tV.maxTimestampBeforeLastKeyPacket = tV.maxTimestamp), null !== tV.maxTimestampBeforeLastKeyPacket && XV < tV.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${XV}s, but largest timestamp is ${tV.maxTimestampBeforeLastKeyPacket}s.`);
          tV.maxTimestamp = Math.max(tV.maxTimestamp, XV)
        } else {
          if (!PV) throw new Error("First packet must be a key packet.");
          tV = {
            maxTimestamp: XV,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(VV, tV)
        }
      }
    }
    var TV = PV(42929),
      wV = PV(42922);
    var nV = PV(42942),
      eV = PV(42935);
    class sV {
      constructor(VV) {
        this.writer = VV, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(VV) {
        this.helperView.setUint32(0, VV, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(VV) {
        this.helperView.setUint32(0, Math.floor(VV / 2 ** 32), !1), this.helperView.setUint32(4, VV, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(VV) {
        for (let XV = 0; XV < VV.length; XV++) this.helperView.setUint8(XV % 8, VV.charCodeAt(XV)), XV % 8 === 7 && this.writer.write(this.helper);
        VV.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, VV.length % 8))
      }
      writeBox(VV) {
        if (this.offsets.set(VV, this.writer.getPos()), VV.contents && !VV.children) this.writeBoxHeader(VV, VV.size ?? VV.contents.byteLength + 8), this.writer.write(VV.contents);
        else {
          const XV = this.writer.getPos();
          if (this.writeBoxHeader(VV, 0), VV.contents && this.writer.write(VV.contents), VV.children)
            for (const pV of VV.children) pV && this.writeBox(pV);
          const PV = this.writer.getPos(),
            tV = VV.size ?? PV - XV;
          this.writer.seek(XV), this.writeBoxHeader(VV, tV), this.writer.seek(PV)
        }
      }
      writeBoxHeader(VV, XV) {
        this.writeU32(VV.largeSize ? 1 : XV), this.writeAscii(VV.type), VV.largeSize && this.writeU64(XV)
      }
      measureBoxHeader(VV) {
        return 8 + (VV.largeSize ? 8 : 0)
      }
      patchBox(VV) {
        const XV = this.offsets.get(VV);
        (0, SV.K)(void 0 !== XV);
        const PV = this.writer.getPos();
        this.writer.seek(XV), this.writeBox(VV), this.writer.seek(PV)
      }
      measureBox(VV) {
        if (VV.contents && !VV.children) {
          return this.measureBoxHeader(VV) + VV.contents.byteLength
        } {
          let XV = this.measureBoxHeader(VV);
          if (VV.contents && (XV += VV.contents.byteLength), VV.children)
            for (const PV of VV.children) PV && (XV += this.measureBox(PV));
          return XV
        }
      }
    }
    const YV = new Uint8Array(8),
      UV = new DataView(YV.buffer),
      CV = VV => [(VV % 256 + 256) % 256],
      lV = VV => (UV.setUint16(0, VV, !1), [YV[0], YV[1]]),
      EV = VV => (UV.setInt16(0, VV, !1), [YV[0], YV[1]]),
      OV = VV => (UV.setUint32(0, VV, !1), [YV[1], YV[2], YV[3]]),
      FV = VV => (UV.setUint32(0, VV, !1), [YV[0], YV[1], YV[2], YV[3]]),
      KV = VV => (UV.setInt32(0, VV, !1), [YV[0], YV[1], YV[2], YV[3]]),
      rV = VV => (UV.setUint32(0, Math.floor(VV / 2 ** 32), !1), UV.setUint32(4, VV, !1), [YV[0], YV[1], YV[2], YV[3], YV[4], YV[5], YV[6], YV[7]]),
      WV = VV => (UV.setInt32(0, Math.floor(VV / 2 ** 32), !1), UV.setUint32(4, VV, !1), [YV[0], YV[1], YV[2], YV[3], YV[4], YV[5], YV[6], YV[7]]),
      dV = VV => (UV.setInt16(0, 256 * VV, !1), [YV[0], YV[1]]),
      aV = VV => (UV.setInt32(0, 65536 * VV, !1), [YV[0], YV[1], YV[2], YV[3]]),
      iV = VV => (UV.setInt32(0, 2 ** 30 * VV, !1), [YV[0], YV[1], YV[2], YV[3]]),
      zV = (VV, XV) => {
        const PV = [];
        let tV = VV;
        do {
          let VV = 127 & tV;
          tV >>= 7, PV.length > 0 && (VV |= 128), PV.push(VV), void 0 !== XV && XV--
        } while (tV > 0 || XV);
        return PV.reverse()
      },
      uV = function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const PV = Array(VV.length).fill(null).map(((XV, PV) => VV.charCodeAt(PV)));
        return XV && PV.push(0), PV
      },
      vV = VV => [aV(VV[0]), aV(VV[1]), iV(VV[2]), aV(VV[3]), aV(VV[4]), iV(VV[5]), aV(VV[6]), aV(VV[7]), iV(VV[8])],
      DV = (VV, XV, PV) => ({
        type: VV,
        contents: XV && new Uint8Array(XV.flat(10)),
        children: PV
      }),
      BV = (VV, XV, PV, tV, pV) => DV(VV, [CV(XV), OV(PV), tV ?? []], pV),
      QV = () => DV("styp", [uV("iso5"), FV(0), uV("iso5"), uV("iso6"), uV("mp41"), uV("cmfc"), uV("dash")]),
      oV = (VV, XV) => {
        const PV = Math.max(0, VV.minWrittenTimestamp);
        let tV = Math.max(0, VV.maxWrittenEndTimestamp - PV);
        return Number.isFinite(tV) || (tV = 0), BV("sidx", 1, 0, [FV(1), FV(ZP), rV(bP(PV, ZP)), rV(0), lV(0), lV(1), FV(2147483647 & XV), FV(bP(tV, ZP)), FV(0)])
      },
      hV = VV => ({
        type: "mdat",
        largeSize: VV
      }),
      qV = VV => DV("moov", void 0, [GV(VV.creationTime, VV.trackDatas), ...VV.trackDatas.map((XV => JV(XV, VV.creationTime))), VV.isFragmented ? dX(VV.trackDatas) : null, NX(VV)]),
      GV = (VV, XV) => {
        const PV = Math.max(0, ...XV.map((VV => Math.max(0, bP(kP(VV), ZP) + bP(VV.startTimestampOffset ?? 0, ZP))))),
          tV = Math.max(0, ...XV.map((VV => VV.track.id))) + 1,
          pV = !(0, SV.fc)(VV) || !(0, SV.fc)(PV),
          fV = pV ? rV : FV;
        return BV("mvhd", +pV, 0, [fV(VV), fV(VV), FV(ZP), fV(PV), aV(1), dV(1), Array(10).fill(0), vV(SV.n), Array(24).fill(0), FV(tV)])
      },
      JV = (VV, XV) => {
        const PV = cP(VV),
          tV = null !== VV.startTimestampOffset && 0 !== VV.startTimestampOffset;
        return DV("trak", void 0, [NV(VV, XV), tV ? RV(VV) : null, MV(VV, XV), void 0 !== PV.name ? DV("udta", void 0, [DV("name", [...SV.td.encode(PV.name)])]) : null])
      },
      NV = (VV, XV) => {
        const PV = Math.max(0, bP(kP(VV), ZP) + bP(VV.startTimestampOffset ?? 0, ZP)),
          tV = !(0, SV.fc)(XV) || !(0, SV.fc)(PV),
          pV = tV ? rV : FV;
        let fV;
        if ("video" === VV.type && VV.track.metadata.transformationMatrix) fV = VV.track.metadata.transformationMatrix;
        else if ("video" === VV.type) {
          const {
            rotation: XV,
            flip: PV
          } = VV.track.metadata, tV = (0, SV.Dc)((0, SV.Vc)(XV ?? 0), (0, SV.dd)(PV ? -1 : 1, 1));
          fV = (0, SV.V)(tV, VV.info.width, VV.info.height)
        } else fV = SV.n;
        let IV = 2;
        !1 !== VV.track.metadata.disposition?.default && (IV |= 1);
        const gV = "video" === VV.type ? 0 : "audio" === VV.type ? 1 : "subtitle" === VV.type ? 2 : (0, SV.I)(VV);
        return BV("tkhd", +tV, IV, [pV(XV), pV(XV), FV(VV.track.id), FV(0), pV(PV), Array(8).fill(0), lV(0), lV(gV), dV("audio" === VV.type ? 1 : 0), lV(0), vV(fV), aV("video" === VV.type ? VV.info.width : 0), aV("video" === VV.type ? VV.info.height : 0)])
      },
      RV = VV => {
        const XV = VV.startTimestampOffset;
        if ((0, SV.K)(null !== XV), XV > 0) {
          const PV = bP(XV, ZP),
            tV = bP(kP(VV), ZP),
            pV = !(0, SV.fc)(PV) || !(0, SV.fc)(tV),
            fV = pV ? rV : FV,
            IV = pV ? WV : KV;
          return DV("edts", void 0, [BV("elst", pV ? 1 : 0, 0, [FV(2), fV(PV), IV(-1), aV(1), fV(tV), IV(0), aV(1)])])
        } {
          const PV = bP(-XV, VV.timescale),
            tV = Math.max(0, bP(kP(VV), ZP) + bP(XV, ZP)),
            pV = !(0, SV.Vb)(PV) || !(0, SV.fc)(tV),
            fV = pV ? rV : FV,
            IV = pV ? WV : KV;
          return DV("edts", void 0, [BV("elst", pV ? 1 : 0, 0, [FV(1), fV(tV), IV(PV), aV(1)])])
        }
      },
      MV = (VV, XV) => DV("mdia", void 0, [AV(VV, XV), HV(!0, yV[VV.type], xV[VV.type]), mV(VV)]),
      AV = (VV, XV) => {
        const PV = bP(kP(VV), VV.timescale),
          tV = !(0, SV.fc)(XV) || !(0, SV.fc)(PV),
          pV = tV ? rV : FV;
        return BV("mdhd", +tV, 0, [pV(XV), pV(XV), FV(VV.timescale), pV(PV), lV(IP(VV.track.metadata.languageCode ?? SV.B)), lV(0)])
      },
      yV = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      xV = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      HV = function(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return BV("hdlr", 0, 0, [VV ? uV("mhlr") : FV(0), uV(XV), uV(tV), FV(0), FV(0), uV(PV, !0)])
      },
      mV = VV => DV("minf", void 0, [VX[VV.type](), XX(), pX(VV)]),
      VX = {
        video: () => BV("vmhd", 0, 1, [lV(0), lV(0), lV(0), lV(0)]),
        audio: () => BV("smhd", 0, 0, [lV(0), lV(0)]),
        subtitle: () => BV("nmhd", 0, 0)
      },
      XX = () => DV("dinf", void 0, [PX()]),
      PX = () => BV("dref", 0, 0, [FV(1)], [tX()]),
      tX = () => BV("url ", 0, 1),
      pX = VV => {
        const XV = VV.compositionTimeOffsetTable.length > 1 || VV.compositionTimeOffsetTable.some((VV => 0 !== VV.sampleCompositionTimeOffset));
        return DV("stbl", void 0, [fX(VV), lX(VV), XV ? rX(VV) : null, XV ? WX(VV) : null, OX(VV), FX(VV), KX(VV), EX(VV)])
      },
      fX = VV => {
        let XV;
        if ("video" === VV.type) XV = IX(VP(VV.track.source._codec, VV.info.decoderConfig.codec), VV);
        else if ("audio" === VV.type) {
          const PV = PP(VV.track.source._codec, VV.info.decoderConfig.codec, VV.muxer.isQuickTime);
          (0, SV.K)(PV), XV = cX(PV, VV)
        } else "subtitle" === VV.type && (XV = CX(pP[VV.track.source._codec], VV));
        return (0, SV.K)(XV), BV("stsd", 0, 0, [FV(1)], [XV])
      },
      IX = (VV, XV) => DV(VV, [Array(6).fill(0), lV(1), lV(0), lV(0), Array(12).fill(0), lV(XV.info.width), lV(XV.info.height), FV(4718592), FV(4718592), FV(0), lV(1), CV(eV.e.length), uV(eV.e), Array(31 - eV.e.length).fill(0), lV(XV.info.hasAlphaChannel ? 32 : 24), EV(65535)], [XP[XV.track.source._codec]?.(XV) ?? null, gX(XV), (0, SV.fb)(XV.info.decoderConfig.colorSpace) ? null : jX(XV), SX(XV)]),
      SX = VV => 0 === VV.avgBitrate && 0 === VV.maxBitrate ? null : DV("btrt", [FV(0), FV(VV.maxBitrate), FV(VV.avgBitrate)]),
      gX = VV => VV.info.pixelAspectRatio.num === VV.info.pixelAspectRatio.den ? null : DV("pasp", [FV(VV.info.pixelAspectRatio.num), FV(VV.info.pixelAspectRatio.den)]),
      jX = VV => {
        const XV = VV.info.decoderConfig.colorSpace;
        return DV("colr", [uV(VV.muxer.isQuickTime ? "nclc" : "nclx"), lV(null != XV?.primaries ? SV.h[XV.primaries] : 2), lV(null != XV?.transfer ? SV.v[XV.transfer] : 2), lV(null != XV?.matrix ? SV.q[XV.matrix] : 2), VV.muxer.isQuickTime ? [] : CV((XV?.fullRange ? 1 : 0) << 7)])
      },
      ZX = VV => {
        if (!VV.info.decoderConfig) return null;
        const XV = VV.info.decoderConfig,
          PV = XV.codec.split("."),
          tV = Number(PV[1]),
          pV = Number(PV[2]),
          fV = (Number(PV[3]) << 4) + ((PV[4] ? Number(PV[4]) : 1) << 1) + (PV[8] ? Number(PV[8]) : Number(XV.colorSpace?.fullRange ?? 0)),
          IV = PV[5] ? Number(PV[5]) : XV.colorSpace?.primaries ? SV.h[XV.colorSpace.primaries] : 1,
          gV = PV[6] ? Number(PV[6]) : XV.colorSpace?.transfer ? SV.v[XV.colorSpace.transfer] : 1,
          jV = PV[7] ? Number(PV[7]) : XV.colorSpace?.matrix ? SV.q[XV.colorSpace.matrix] : 1;
        return BV("vpcC", 1, 0, [CV(tV), CV(pV), CV(fV), CV(IV), CV(gV), CV(jV), lV(0)])
      },
      cX = (VV, XV) => {
        let PV, tV = 0,
          fV = 16;
        const IV = pV.p.includes(XV.track.source._codec);
        if (IV) {
          const VV = XV.track.source._codec,
            {
              sampleSize: PV
            } = (0, pV.U)(VV);
          fV = 8 * PV, fV > 16 && (tV = 1)
        }
        if (XV.muxer.isQuickTime && (tV = 1), 0 === tV) PV = [Array(6).fill(0), lV(1), lV(tV), lV(0), FV(0), lV(XV.info.numberOfChannels), lV(fV), lV(0), lV(0), lV(XV.info.sampleRate < 65536 ? XV.info.sampleRate : 0), lV(0)];
        else {
          const VV = IV ? 0 : -2;
          PV = [Array(6).fill(0), lV(1), lV(tV), lV(0), FV(0), lV(XV.info.numberOfChannels), lV(Math.min(fV, 16)), EV(VV), lV(0), lV(XV.info.sampleRate < 65536 ? XV.info.sampleRate : 0), lV(0), IV ? [FV(1), FV(fV / 8), FV(XV.info.numberOfChannels * fV / 8)] : [FV(0), FV(0), FV(0)], FV(2)]
        }
        return DV(VV, PV, [tP(XV.track.source._codec, XV.muxer.isQuickTime)?.(XV) ?? null, SX(XV)])
      },
      bX = VV => {
        let XV;
        switch (VV.track.source._codec) {
          case "aac":
            XV = 64;
            break;
          case "mp3":
            XV = 107;
            break;
          case "vorbis":
            XV = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${VV.track.source._codec}`)
        }
        let PV = [...CV(XV), ...CV(21), ...OV(0), ...FV(VV.maxBitrate), ...FV(VV.avgBitrate)];
        if (VV.info.decoderConfig.description) {
          const XV = (0, SV.Ad)(VV.info.decoderConfig.description);
          PV = [...PV, ...CV(5), ...zV(XV.byteLength), ...XV]
        }
        return PV = [...lV(1), ...CV(0), ...CV(4), ...zV(PV.length), ...PV, ...CV(6), ...CV(1), ...CV(2)], PV = [...CV(3), ...zV(PV.length), ...PV], BV("esds", 0, 0, PV)
      },
      kX = VV => DV("wave", void 0, [LX(VV), TX(VV), DV("\0\0\0\0")]),
      LX = VV => DV("frma", [uV(PP(VV.track.source._codec, VV.info.decoderConfig.codec, VV.muxer.isQuickTime))]),
      TX = VV => {
        const {
          littleEndian: XV
        } = (0, pV.U)(VV.track.source._codec);
        return DV("enda", [lV(+XV)])
      },
      wX = VV => {
        let XV = VV.info.numberOfChannels,
          PV = 3840,
          tV = VV.info.sampleRate,
          pV = 0,
          fV = 0,
          IV = new Uint8Array(0);
        const gV = VV.info.decoderConfig?.description;
        if (gV) {
          (0, SV.K)(gV.byteLength >= 18);
          const VV = (0, SV.Ad)(gV),
            jV = (0, TV.mb)(VV);
          XV = jV.outputChannelCount, PV = jV.preSkip, tV = jV.inputSampleRate, pV = jV.outputGain, fV = jV.channelMappingFamily, jV.channelMappingTable && (IV = jV.channelMappingTable)
        }
        return DV("dOps", [CV(0), CV(XV), lV(PV), FV(tV), EV(pV), CV(fV), ...IV])
      },
      nX = VV => {
        const XV = VV.info.decoderConfig?.description;
        (0, SV.K)(XV);
        const PV = (0, SV.Ad)(XV);
        return BV("dfLa", 0, 0, [...PV.subarray(4)])
      },
      eX = VV => {
        const {
          littleEndian: XV,
          sampleSize: PV
        } = (0, pV.U)(VV.track.source._codec);
        return BV("pcmC", 0, 0, [CV(+XV), CV(8 * PV)])
      },
      sX = VV => {
        (0, SV.K)(VV.info.primingPacket);
        const XV = (0, TV.$)(VV.info.primingPacket.data);
        if (!XV) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const PV = new Uint8Array(3),
          tV = new wV.d(PV);
        return tV.writeBits(2, XV.fscod), tV.writeBits(5, XV.bsid), tV.writeBits(3, XV.bsmod), tV.writeBits(3, XV.acmod), tV.writeBits(1, XV.lfeon), tV.writeBits(5, XV.bitRateCode), tV.writeBits(5, 0), DV("dac3", [...PV])
      },
      YX = VV => {
        (0, SV.K)(VV.info.primingPacket);
        const XV = (0, TV.hb)(VV.info.primingPacket.data);
        if (!XV) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let PV = 16;
        for (const IV of XV.substreams) PV += 23, IV.numDepSub > 0 ? PV += 9 : PV += 1;
        const tV = Math.ceil(PV / 8),
          pV = new Uint8Array(tV),
          fV = new wV.d(pV);
        fV.writeBits(13, XV.dataRate), fV.writeBits(3, XV.substreams.length - 1);
        for (const IV of XV.substreams) fV.writeBits(2, IV.fscod), fV.writeBits(5, IV.bsid), fV.writeBits(1, 0), fV.writeBits(1, 0), fV.writeBits(3, IV.bsmod), fV.writeBits(3, IV.acmod), fV.writeBits(1, IV.lfeon), fV.writeBits(3, 0), fV.writeBits(4, IV.numDepSub), IV.numDepSub > 0 ? fV.writeBits(9, IV.chanLoc) : fV.writeBits(1, 0);
        return DV("dec3", [...pV])
      },
      UX = VV => {
        (0, SV.K)(VV.info.primingPacket);
        const XV = (0, TV.db)(VV.info.primingPacket.data);
        if (!XV) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return DV("ddts", [...(0, TV.s)(XV)])
      },
      CX = (VV, XV) => DV(VV, [Array(6).fill(0), lV(1)], [fP[XV.track.source._codec](XV), SX(XV)]),
      lX = VV => BV("stts", 0, 0, [FV(VV.timeToSampleTable.length), VV.timeToSampleTable.map((VV => [FV(VV.sampleCount), FV(VV.sampleDelta)]))]),
      EX = VV => {
        if (VV.samples.every((VV => "key" === VV.type))) return null;
        const XV = [...VV.samples.entries()].filter((VV => {
          let [, XV] = VV;
          return "key" === XV.type
        }));
        return BV("stss", 0, 0, [FV(XV.length), XV.map((VV => {
          let [XV] = VV;
          return FV(XV + 1)
        }))])
      },
      OX = VV => BV("stsc", 0, 0, [FV(VV.compactlyCodedChunkTable.length), VV.compactlyCodedChunkTable.map((VV => [FV(VV.firstChunk), FV(VV.samplesPerChunk), FV(1)]))]),
      FX = VV => {
        if ("audio" === VV.type && VV.info.requiresPcmTransformation) {
          const {
            sampleSize: XV
          } = (0, pV.U)(VV.track.source._codec);
          return BV("stsz", 0, 0, [FV(XV * VV.info.numberOfChannels), FV(VV.samples.reduce(((XV, PV) => XV + bP(PV.duration, VV.timescale)), 0))])
        }
        return BV("stsz", 0, 0, [FV(0), FV(VV.samples.length), VV.samples.map((VV => FV(VV.size)))])
      },
      KX = VV => VV.finalizedChunks.length > 0 && (0, SV.tc)(VV.finalizedChunks).offset >= 2 ** 32 ? BV("co64", 0, 0, [FV(VV.finalizedChunks.length), VV.finalizedChunks.map((VV => rV(VV.offset)))]) : BV("stco", 0, 0, [FV(VV.finalizedChunks.length), VV.finalizedChunks.map((VV => FV(VV.offset)))]),
      rX = VV => BV("ctts", 1, 0, [FV(VV.compositionTimeOffsetTable.length), VV.compositionTimeOffsetTable.map((VV => [FV(VV.sampleCount), KV(VV.sampleCompositionTimeOffset)]))]),
      WX = VV => {
        let XV = 1 / 0,
          PV = -1 / 0,
          tV = 1 / 0,
          pV = -1 / 0;
        (0, SV.K)(VV.compositionTimeOffsetTable.length > 0), (0, SV.K)(VV.samples.length > 0);
        for (let IV = 0; IV < VV.compositionTimeOffsetTable.length; IV++) {
          const tV = VV.compositionTimeOffsetTable[IV];
          XV = Math.min(XV, tV.sampleCompositionTimeOffset), PV = Math.max(PV, tV.sampleCompositionTimeOffset)
        }
        for (let IV = 0; IV < VV.samples.length; IV++) {
          const XV = VV.samples[IV];
          tV = Math.min(tV, bP(XV.timestamp, VV.timescale)), pV = Math.max(pV, bP(XV.timestamp + XV.duration, VV.timescale))
        }
        const fV = Math.max(-XV, 0);
        return pV >= 2 ** 31 ? null : BV("cslg", 0, 0, [KV(fV), KV(XV), KV(PV), KV(tV), KV(pV)])
      },
      dX = VV => DV("mvex", void 0, VV.map(aX)),
      aX = VV => BV("trex", 0, 0, [FV(VV.track.id), FV(1), FV(0), FV(0), FV(0)]),
      iX = (VV, XV) => DV("moof", void 0, [zX(VV), ...XV.map(vX)]),
      zX = VV => BV("mfhd", 0, 0, [FV(VV)]),
      uX = VV => {
        let XV = 0,
          PV = 0;
        const tV = "delta" === VV.type;
        return PV |= +tV, XV |= tV ? 1 : 2, XV << 24 | PV << 16
      },
      vX = VV => DV("traf", void 0, [DX(VV), BX(VV), QX(VV)]),
      DX = VV => {
        (0, SV.K)(VV.currentChunk);
        let XV = 0;
        XV |= 8, XV |= 16, XV |= 32, XV |= 131072;
        const PV = VV.currentChunk.samples[1] ?? VV.currentChunk.samples[0],
          tV = {
            duration: PV.timescaleUnitsToNextSample,
            size: PV.size,
            flags: uX(PV)
          };
        return BV("tfhd", 0, 131128, [FV(VV.track.id), FV(tV.duration), FV(tV.size), FV(tV.flags)])
      },
      BX = VV => ((0, SV.K)(VV.currentChunk), BV("tfdt", 1, 0, [rV(bP(VV.currentChunk.startTimestamp, VV.timescale))])),
      QX = VV => {
        (0, SV.K)(VV.currentChunk);
        const XV = VV.currentChunk.samples.map((VV => VV.timescaleUnitsToNextSample)),
          PV = VV.currentChunk.samples.map((VV => VV.size)),
          tV = VV.currentChunk.samples.map(uX),
          pV = VV.currentChunk.samples.map((XV => bP(XV.timestamp - XV.decodeTimestamp, VV.timescale))),
          fV = new Set(XV),
          IV = new Set(PV),
          gV = new Set(tV),
          jV = new Set(pV),
          ZV = 2 === gV.size && tV[0] !== tV[1],
          cV = fV.size > 1,
          bV = IV.size > 1,
          kV = !ZV && gV.size > 1,
          LV = jV.size > 1 || [...jV].some((VV => 0 !== VV));
        let TV = 0;
        return TV |= 1, TV |= 4 * +ZV, TV |= 256 * +cV, TV |= 512 * +bV, TV |= 1024 * +kV, TV |= 2048 * +LV, BV("trun", 1, TV, [FV(VV.currentChunk.samples.length), FV(VV.currentChunk.offset - VV.currentChunk.moofOffset || 0), ZV ? FV(tV[0]) : [], VV.currentChunk.samples.map(((VV, fV) => [cV ? FV(XV[fV]) : [], bV ? FV(PV[fV]) : [], kV ? FV(tV[fV]) : [], LV ? KV(pV[fV]) : []]))])
      },
      oX = VV => BV("tfra", 1, 0, [FV(VV.track.id), FV(63), FV(VV.finalizedChunks.length), VV.finalizedChunks.map((XV => [rV(bP(XV.samples[0].timestamp, VV.timescale)), rV(XV.moofOffset), FV(XV.trafIndex + 1), FV(1), FV(1)]))]),
      hX = () => BV("mfro", 0, 0, [FV(0)]),
      qX = () => DV("vtte"),
      GX = (VV, XV, PV, tV, pV) => DV("vttc", void 0, [null !== pV ? DV("vsid", [KV(pV)]) : null, null !== PV ? DV("iden", [...SV.td.encode(PV)]) : null, null !== XV ? DV("ctim", [...SV.td.encode((0, nV.c)(XV))]) : null, null !== tV ? DV("sttg", [...SV.td.encode(tV)]) : null, DV("payl", [...SV.td.encode(VV)])]),
      JX = VV => DV("vtta", [...SV.td.encode(VV)]),
      NX = VV => {
        const XV = [],
          PV = VV.format._options.metadataFormat ?? "auto",
          tV = VV.output._metadataTags;
        if ("mdir" === PV || "auto" === PV && !VV.isQuickTime) {
          const VV = xX(tV);
          VV && XV.push(VV)
        } else if ("mdta" === PV) {
          const VV = HX(tV);
          VV && XV.push(VV)
        } else("udta" === PV || "auto" === PV && VV.isQuickTime) && RX(XV, VV.output._metadataTags);
        return 0 === XV.length ? null : DV("udta", void 0, XV)
      },
      RX = (VV, XV) => {
        for (const {
            key: PV,
            value: tV
          }
          of(0, SV.pc)(XV)) switch (PV) {
          case "title":
            VV.push(MX("\xa9nam", tV));
            break;
          case "description":
            VV.push(MX("\xa9des", tV));
            break;
          case "artist":
            VV.push(MX("\xa9ART", tV));
            break;
          case "album":
            VV.push(MX("\xa9alb", tV));
            break;
          case "albumArtist":
            VV.push(MX("albr", tV));
            break;
          case "genre":
            VV.push(MX("\xa9gen", tV));
            break;
          case "date":
            VV.push(MX("\xa9day", tV.toISOString().slice(0, 10)));
            break;
          case "comment":
            VV.push(MX("\xa9cmt", tV));
            break;
          case "lyrics":
            VV.push(MX("\xa9lyr", tV));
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
            (0, SV.I)(PV)
        }
        if (XV.raw)
          for (const PV in XV.raw) {
            const tV = XV.raw[PV];
            null == tV || 4 !== PV.length || VV.some((VV => VV.type === PV)) || ("string" === typeof tV ? VV.push(MX(PV, tV)) : tV instanceof Uint8Array && VV.push(DV(PV, Array.from(tV))))
          }
      },
      MX = (VV, XV) => {
        const PV = SV.td.encode(XV);
        return DV(VV, [lV(PV.length), lV(IP("und")), Array.from(PV)])
      },
      AX = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      yX = (VV, XV) => {
        const PV = [];
        for (const {
            key: tV,
            value: pV
          }
          of(0, SV.pc)(VV)) switch (tV) {
          case "title":
            PV.push({
              key: XV ? "title" : "\xa9nam",
              value: mX(pV)
            });
            break;
          case "description":
            PV.push({
              key: XV ? "description" : "\xa9des",
              value: mX(pV)
            });
            break;
          case "artist":
            PV.push({
              key: XV ? "artist" : "\xa9ART",
              value: mX(pV)
            });
            break;
          case "album":
            PV.push({
              key: XV ? "album" : "\xa9alb",
              value: mX(pV)
            });
            break;
          case "albumArtist":
            PV.push({
              key: XV ? "album_artist" : "aART",
              value: mX(pV)
            });
            break;
          case "comment":
            PV.push({
              key: XV ? "comment" : "\xa9cmt",
              value: mX(pV)
            });
            break;
          case "genre":
            PV.push({
              key: XV ? "genre" : "\xa9gen",
              value: mX(pV)
            });
            break;
          case "beatsPerMinute":
            XV || PV.push({
              key: "tmpo",
              value: DV("data", [FV(21), FV(0), lV(pV)])
            });
            break;
          case "lyrics":
            PV.push({
              key: XV ? "lyrics" : "\xa9lyr",
              value: mX(pV)
            });
            break;
          case "date":
            PV.push({
              key: XV ? "date" : "\xa9day",
              value: mX(pV.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const VV of pV) "coverFront" === VV.kind && PV.push({
              key: "covr",
              value: DV("data", [FV(AX[VV.mimeType] ?? 0), FV(0), Array.from(VV.data)])
            });
            break;
          case "trackNumber":
            if (XV) {
              const XV = void 0 !== VV.tracksTotal ? `${pV}/${VV.tracksTotal}` : pV.toString();
              PV.push({
                key: "track",
                value: mX(XV)
              })
            } else PV.push({
              key: "trkn",
              value: DV("data", [FV(0), FV(0), lV(0), lV(pV), lV(VV.tracksTotal ?? 0), lV(0)])
            });
            break;
          case "discNumber":
            XV || PV.push({
              key: "disc",
              value: DV("data", [FV(0), FV(0), lV(0), lV(pV), lV(VV.discsTotal ?? 0), lV(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, SV.I)(tV)
        }
        if (VV.raw)
          for (const tV in VV.raw) {
            const pV = VV.raw[tV];
            null == pV || !XV && 4 !== tV.length || PV.some((VV => VV.key === tV)) || ("string" === typeof pV ? PV.push({
              key: tV,
              value: mX(pV)
            }) : pV instanceof Uint8Array ? PV.push({
              key: tV,
              value: DV("data", [FV(0), FV(0), Array.from(pV)])
            }) : pV instanceof kV.i && PV.push({
              key: tV,
              value: DV("data", [FV(AX[pV.mimeType] ?? 0), FV(0), Array.from(pV.data)])
            }))
          }
        return PV
      },
      xX = VV => {
        const XV = yX(VV, !1);
        return 0 === XV.length ? null : BV("meta", 0, 0, void 0, [HV(!1, "mdir", "", "appl"), DV("ilst", void 0, XV.map((VV => DV(VV.key, void 0, [VV.value]))))])
      },
      HX = VV => {
        const XV = yX(VV, !0);
        return 0 === XV.length ? null : DV("meta", void 0, [HV(!1, "mdta", ""), BV("keys", 0, 0, [FV(XV.length)], XV.map((VV => DV("mdta", [...SV.td.encode(VV.key)])))), DV("ilst", void 0, XV.map(((VV, XV) => {
          const PV = String.fromCharCode(...FV(XV + 1));
          return DV(PV, void 0, [VV.value])
        })))])
      },
      mX = VV => DV("data", [FV(1), FV(0), ...SV.td.encode(VV)]),
      VP = (VV, XV) => {
        switch (VV) {
          case "avc":
            return XV.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return XV
        }
      },
      XP = {
        avc: VV => VV.info.decoderConfig && DV("avcC", [...(0, SV.Ad)(VV.info.decoderConfig.description)]),
        hevc: VV => VV.info.decoderConfig && DV("hvcC", [...(0, SV.Ad)(VV.info.decoderConfig.description)]),
        vp8: ZX,
        vp9: ZX,
        av1: VV => DV("av1C", (0, pV.J)(VV.info.decoderConfig.codec)),
        prores: null
      },
      PP = (VV, XV, PV) => {
        switch (VV) {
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
            return XV
        }
        if (PV) switch (VV) {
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
        } else switch (VV) {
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
      tP = (VV, XV) => {
        switch (VV) {
          case "aac":
          case "mp3":
          case "vorbis":
            return bX;
          case "opus":
            return wX;
          case "flac":
            return nX;
          case "ac3":
            return sX;
          case "eac3":
            return YX;
          case "dts":
            return UX
        }
        if (XV) switch (VV) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return kX
        } else switch (VV) {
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
            return eX
        }
        return null
      },
      pP = {
        webvtt: "wvtt"
      },
      fP = {
        webvtt: VV => DV("vttC", [...SV.td.encode(VV.info.config.description)])
      },
      IP = VV => {
        (0, SV.K)(3 === VV.length);
        let XV = 0;
        for (let PV = 0; PV < 3; PV++) XV <<= 5, XV += VV.charCodeAt(PV) - 96;
        return XV
      };
    var SP = PV(42946),
      gP = PV(42950);
    const jP = VV => {
        const XV = VV.filePos,
          PV = ZV(VV, 9),
          tV = new wV.d(PV);
        if (4095 !== tV.readBits(12)) return null;
        tV.skipBits(1);
        if (0 !== tV.readBits(2)) return null;
        const pV = tV.readBits(1),
          fV = tV.readBits(2) + 1,
          IV = tV.readBits(4);
        if (15 === IV) return null;
        tV.skipBits(1);
        const SV = tV.readBits(3);
        if (0 === SV) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        tV.skipBits(1), tV.skipBits(1), tV.skipBits(1), tV.skipBits(1);
        const gV = tV.readBits(13);
        tV.skipBits(11);
        const jV = tV.readBits(2) + 1;
        if (1 !== jV) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let cV = null;
        return 1 === pV ? VV.filePos -= 2 : cV = tV.readBits(16), {
          objectType: fV,
          samplingFrequencyIndex: IV,
          channelConfiguration: SV,
          frameLength: gV,
          numberOfAacFrames: jV,
          crcCheck: cV,
          startPos: XV
        }
      },
      ZP = 57600,
      cP = VV => {
        const XV = {},
          PV = VV.track;
        return void 0 !== PV.metadata.name && (XV.name = PV.metadata.name), XV
      },
      bP = function(VV, XV) {
        const PV = VV * XV;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(PV) : PV
      },
      kP = VV => {
        if (0 === VV.samples.length) return 0;
        let XV = 1 / 0,
          PV = -1 / 0;
        for (let tV = 0; tV < VV.samples.length; tV++) {
          const pV = VV.samples[tV];
          pV.timestamp < XV && (XV = pV.timestamp), pV.timestamp + pV.duration > PV && (PV = pV.timestamp + pV.duration)
        }
        return XV === 1 / 0 ? 0 : PV - XV
      };
    class LP extends LV {
      constructor(VV, XV) {
        super(VV), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new gP.b, this.auxWriter = new SP.d(this.auxTarget, !1), this.auxBoxWriter = new sV(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, SV.Nc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = XV, this.formatOptions = {
          ...XV._options
        }, this.isQuickTime = XV instanceof DP, this.isCmaf = XV instanceof vP, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (XV instanceof vP ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const VV = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((VV => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : VV instanceof gP.b)), this.boxWriter = new sV(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof gP.b && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const VV = await this.output._getInitTarget(),
            XV = new SP.d(VV, !0);
          XV.start(), this.initWriter = XV, this.initBoxWriter = new sV(XV)
        }
        const XV = this.output.tracks.some((VV => VV.isVideoTrack() && "avc" === VV.source._codec));
        {
          const VV = this.initBoxWriter ?? this.boxWriter;
          if ((0, SV.K)(VV), this.formatOptions.onFtyp && VV.writer.startTrackingWrites(), VV.writeBox((VV => {
              const XV = 512;
              return VV.isQuickTime ? DV("ftyp", [uV("qt  "), FV(XV), uV("qt  ")]) : VV.fragmented ? VV.cmaf ? DV("ftyp", [uV("iso5"), FV(XV), uV("iso5"), uV("iso6"), uV("mp41"), uV("cmfc"), uV("dash")]) : DV("ftyp", [uV("iso5"), FV(XV), uV("iso5"), uV("iso6"), uV("mp41")]) : DV("ftyp", [uV("isom"), FV(XV), uV("isom"), VV.holdsAvc ? uV("avc1") : [], uV("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: XV,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: XV,
              start: PV
            } = VV.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(XV, PV)
          }
          this.ftypSize = VV.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const PV of this.output.tracks)
            if (void 0 === PV.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, SV.K)(this.writer), (0, SV.K)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = hV(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const PV of this.output.tracks) PV.isVideoTrack() && PV.metadata.decoderConfig ? this.getVideoTrackData(PV, PV.metadata.primingPacket ?? null, {
          decoderConfig: PV.metadata.decoderConfig
        }) : PV.isAudioTrack() && PV.metadata.decoderConfig && this.getAudioTrackData(PV, PV.metadata.primingPacket ?? null, {
          decoderConfig: PV.metadata.decoderConfig
        });
        VV()
      }
      allTracksAreKnown() {
        for (const VV of this.output.tracks)
          if (!VV.source._closed && !this.trackDatas.some((XV => XV.track === VV))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const VV = this.trackDatas.map((VV => {
          if ("video" === VV.type) return VV.info.decoderConfig.codec;
          if ("audio" === VV.type) return VV.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [VV.track.source._codec]
        }));
        return (VV => {
          let XV = (VV.hasVideo ? "video/" : VV.hasAudio ? "audio/" : "application/") + (VV.isQuickTime ? "quicktime" : "mp4");
          VV.codecStrings.length > 0 && (XV += `; codecs="${[...new Set(VV.codecStrings)].join(", ")}"`);
          return XV
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((VV => "video" === VV.type)),
          hasAudio: this.trackDatas.some((VV => "audio" === VV.type)),
          codecStrings: VV
        })
      }
      getVideoTrackData(VV, XV, PV) {
        const tV = this.trackDatas.find((XV => XV.track === VV));
        if (tV) return tV;
        (0, pV.$)(PV, VV.source._codec), (0, SV.K)(PV), (0, SV.K)(PV.decoderConfig);
        const fV = {
          ...PV.decoderConfig
        };
        (0, SV.K)(void 0 !== fV.codedWidth), (0, SV.K)(void 0 !== fV.codedHeight);
        let IV = !1;
        if ("avc" !== VV.source._codec || fV.description) {
          if ("hevc" === VV.source._codec && !fV.description) {
            if (!XV) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const VV = (0, TV.L)(XV.data);
            if (!VV) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            fV.description = (0, TV.ub)(VV), IV = !0
          }
        } else {
          if (!XV) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const VV = (0, TV.H)(XV.data);
          if (!VV) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          fV.description = (0, TV.tb)(VV), IV = !0
        }
        const gV = (0, SV.mb)(1 / (VV.metadata.frameRate ?? ZP), 1e6).den,
          jV = fV.displayAspectWidth,
          ZV = fV.displayAspectHeight,
          cV = void 0 === jV || void 0 === ZV ? {
            num: 1,
            den: 1
          } : (0, SV.pd)({
            num: jV * fV.codedHeight,
            den: ZV * fV.codedWidth
          }),
          bV = "ap4h" === fV.codec || "ap4x" === fV.codec,
          kV = {
            muxer: this,
            track: VV,
            type: "video",
            info: {
              width: fV.codedWidth,
              height: fV.codedHeight,
              pixelAspectRatio: cV,
              decoderConfig: fV,
              requiresAnnexBTransformation: IV,
              hasAlphaChannel: bV
            },
            timescale: gV,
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
            avgBitrate: VV.source._nominalBitrate ?? VV.metadata.averageBitrate ?? 0,
            maxBitrate: VV.source._nominalBitrate ?? VV.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(kV), this.trackDatas.sort(((VV, XV) => VV.track.id - XV.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), kV
      }
      getAudioTrackData(VV, XV, PV) {
        const fV = this.trackDatas.find((XV => XV.track === VV));
        if (fV) return fV;
        (0, pV.W)(PV, VV.source._codec), (0, SV.K)(PV), (0, SV.K)(PV.decoderConfig);
        const IV = {
          ...PV.decoderConfig
        };
        let jV = !1;
        if ("aac" === VV.source._codec && !IV.description) {
          if (!XV) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const VV = jP(gV.tempFromBytes(XV.data));
          if (!VV) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const PV = tV.f[VV.samplingFrequencyIndex],
            pV = tV.d[VV.channelConfiguration];
          if (void 0 === PV || void 0 === pV) throw new Error("Invalid ADTS frame header.");
          IV.description = (0, tV.i)({
            objectType: VV.objectType,
            outputSampleRate: PV,
            outputNumberOfChannels: pV
          }), jV = !0
        }
        if (!XV) {
          if ("ac3" === VV.source._codec || "eac3" === VV.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === VV.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const ZV = {
          muxer: this,
          track: VV,
          type: "audio",
          info: {
            numberOfChannels: PV.decoderConfig.numberOfChannels,
            sampleRate: PV.decoderConfig.sampleRate,
            decoderConfig: IV,
            requiresPcmTransformation: !this.isFragmented && pV.p.includes(VV.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: jV,
            primingPacket: XV
          },
          timescale: IV.sampleRate,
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
          avgBitrate: VV.source._nominalBitrate ?? VV.metadata.averageBitrate ?? 0,
          maxBitrate: VV.source._nominalBitrate ?? VV.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(ZV), this.trackDatas.sort(((VV, XV) => VV.track.id - XV.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), ZV
      }
      getSubtitleTrackData(VV, XV) {
        const PV = this.trackDatas.find((XV => XV.track === VV));
        if (PV) return PV;
        (0, pV.X)(XV), (0, SV.K)(XV), (0, SV.K)(XV.config);
        const tV = {
          muxer: this,
          track: VV,
          type: "subtitle",
          info: {
            config: XV.config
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
          avgBitrate: VV.source._nominalBitrate ?? VV.metadata.averageBitrate ?? 0,
          maxBitrate: VV.source._nominalBitrate ?? VV.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(tV), this.trackDatas.sort(((VV, XV) => VV.track.id - XV.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), tV
      }
      async addEncodedVideoPacket(VV, XV, PV) {
        const tV = await this.mutex.acquire();
        try {
          const tV = this.getVideoTrackData(VV, XV, PV);
          let pV = XV.data;
          if (tV.info.requiresAnnexBTransformation) {
            const VV = [...(0, TV.U)(pV)].map((VV => pV.subarray(VV.offset, VV.offset + VV.length)));
            if (0 === VV.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            pV = (0, TV.w)(VV, 4)
          }
          this.validateTimestamp(tV.track, XV.timestamp, "key" === XV.type);
          const fV = this.createSampleForTrack(tV, pV, XV.timestamp, XV.duration, XV.type);
          await this.registerSample(tV, fV)
        } finally {
          tV()
        }
      }
      async addEncodedAudioPacket(VV, XV, PV) {
        const tV = await this.mutex.acquire();
        try {
          const tV = this.getAudioTrackData(VV, XV, PV);
          let fV = XV.data;
          if (tV.info.requiresAdtsStripping) {
            const VV = jP(gV.tempFromBytes(fV));
            if (!VV) throw new Error("Expected ADTS frame, didn't get one.");
            const XV = null === VV.crcCheck ? 7 : 9;
            fV = fV.subarray(XV)
          }
          this.validateTimestamp(tV.track, XV.timestamp, "key" === XV.type);
          let IV = XV.timestamp,
            SV = XV.duration;
          if (tV.info.requiresPcmTransformation) {
            const VV = (0, pV.U)(tV.info.decoderConfig.codec).sampleSize * tV.info.numberOfChannels;
            if (SV = fV.byteLength / VV / tV.info.sampleRate, null !== tV.info.expectedNextPcmPacketTimestamp) {
              const VV = IV - tV.info.expectedNextPcmPacketTimestamp;
              if (VV < .01) IV = tV.info.expectedNextPcmPacketTimestamp;
              else {
                const XV = await this.padWithSilence(tV, tV.info.expectedNextPcmPacketTimestamp, VV);
                IV = tV.info.expectedNextPcmPacketTimestamp + XV
              }
            }
            tV.info.expectedNextPcmPacketTimestamp = IV + SV
          }
          const jV = this.createSampleForTrack(tV, fV, IV, SV, XV.type);
          await this.registerSample(tV, jV)
        } finally {
          tV()
        }
      }
      async padWithSilence(VV, XV, PV) {
        const tV = bP(PV, VV.timescale);
        if (PV = tV / VV.timescale, tV > 0) {
          const {
            sampleSize: fV,
            silentValue: IV
          } = (0, pV.U)(VV.info.decoderConfig.codec), SV = tV * VV.info.numberOfChannels, gV = new Uint8Array(fV * SV).fill(IV), jV = this.createSampleForTrack(VV, new Uint8Array(gV.buffer), XV, PV, "key");
          await this.registerSample(VV, jV)
        }
        return PV
      }
      async addSubtitleCue(VV, XV, PV) {
        const tV = await this.mutex.acquire();
        try {
          const tV = this.getSubtitleTrackData(VV, PV);
          this.validateTimestamp(tV.track, XV.timestamp, !0), "webvtt" === VV.source._codec && (tV.cueQueue.push(XV), await this.processWebVTTCues(tV, XV.timestamp))
        } finally {
          tV()
        }
      }
      async processWebVTTCues(VV, XV) {
        for (; VV.cueQueue.length > 0;) {
          VV.lastCueEndTimestamp ??= Math.min(0, VV.cueQueue[0].timestamp);
          const PV = new Set([]);
          for (const jV of VV.cueQueue)(0, SV.K)(jV.timestamp <= XV), (0, SV.K)(VV.lastCueEndTimestamp <= jV.timestamp + jV.duration), PV.add(Math.max(jV.timestamp, VV.lastCueEndTimestamp)), PV.add(jV.timestamp + jV.duration);
          const tV = [...PV].sort(((VV, XV) => VV - XV)),
            pV = tV[0],
            fV = tV[1] ?? pV;
          if (XV < fV) break;
          if (VV.lastCueEndTimestamp < pV) {
            this.auxWriter.seek(0);
            const XV = qX();
            this.auxBoxWriter.writeBox(XV);
            const PV = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              tV = this.createSampleForTrack(VV, PV, VV.lastCueEndTimestamp, pV - VV.lastCueEndTimestamp, "key");
            await this.registerSample(VV, tV), VV.lastCueEndTimestamp = pV
          }
          this.auxWriter.seek(0);
          for (let XV = 0; XV < VV.cueQueue.length; XV++) {
            const PV = VV.cueQueue[XV];
            if (PV.timestamp >= fV) break;
            nV.g.lastIndex = 0;
            const tV = nV.g.test(PV.text),
              IV = PV.timestamp + PV.duration;
            let SV = VV.cueToSourceId.get(PV);
            if (void 0 === SV && fV < IV && (SV = VV.nextSourceId++, VV.cueToSourceId.set(PV, SV)), PV.notes) {
              const VV = JX(PV.notes);
              this.auxBoxWriter.writeBox(VV)
            }
            const gV = GX(PV.text, tV ? pV : null, PV.identifier ?? null, PV.settings ?? null, SV ?? null);
            this.auxBoxWriter.writeBox(gV), IV === fV && VV.cueQueue.splice(XV--, 1)
          }
          const IV = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            gV = this.createSampleForTrack(VV, IV, pV, fV - pV, "key");
          await this.registerSample(VV, gV), VV.lastCueEndTimestamp = fV
        }
      }
      createSampleForTrack(VV, XV, PV, tV, pV) {
        return {
          timestamp: PV,
          decodeTimestamp: PV,
          duration: tV,
          data: XV,
          size: XV.byteLength,
          type: pV,
          timescaleUnitsToNextSample: bP(tV, VV.timescale)
        }
      }
      processTimestamps(VV, XV) {
        if (0 === VV.timestampProcessingQueue.length) return;
        if ("audio" === VV.type && VV.info.requiresPcmTransformation) {
          (0, SV.K)(!this.isFragmented), VV.startTimestampOffset ??= VV.timestampProcessingQueue[0].timestamp;
          let XV = 0;
          for (let PV = 0; PV < VV.timestampProcessingQueue.length; PV++) {
            const tV = VV.timestampProcessingQueue[PV];
            XV += bP(tV.duration, VV.timescale)
          }
          if (0 === VV.timeToSampleTable.length) VV.timeToSampleTable.push({
            sampleCount: XV,
            sampleDelta: 1
          });
          else {
            (0, SV.tc)(VV.timeToSampleTable).sampleCount += XV
          }
          return void(VV.timestampProcessingQueue.length = 0)
        }
        const PV = VV.timestampProcessingQueue.map((VV => VV.timestamp)).sort(((VV, XV) => VV - XV));
        this.isFragmented ? VV.startTimestampOffset ??= Math.min(PV[0], 0) : VV.startTimestampOffset ??= PV[0];
        for (let tV = 0; tV < VV.timestampProcessingQueue.length; tV++) {
          const XV = VV.timestampProcessingQueue[tV];
          XV.decodeTimestamp = PV[tV];
          const pV = bP(XV.timestamp - XV.decodeTimestamp, VV.timescale),
            fV = bP(XV.duration, VV.timescale);
          if (null !== VV.lastTimescaleUnits) {
            (0, SV.K)(VV.lastSample);
            const PV = bP(XV.decodeTimestamp, VV.timescale, !1),
              tV = Math.round(PV - VV.lastTimescaleUnits);
            if ((0, SV.K)(tV >= 0), VV.lastTimescaleUnits += tV, VV.lastSample.timescaleUnitsToNextSample = tV, !this.isFragmented) {
              let XV = (0, SV.tc)(VV.timeToSampleTable);
              if ((0, SV.K)(XV), 1 === XV.sampleCount) {
                XV.sampleDelta = tV;
                const PV = VV.timeToSampleTable[VV.timeToSampleTable.length - 2];
                PV && PV.sampleDelta === tV && (PV.sampleCount++, VV.timeToSampleTable.pop(), XV = PV)
              } else XV.sampleDelta !== tV && (XV.sampleCount--, VV.timeToSampleTable.push(XV = {
                sampleCount: 1,
                sampleDelta: tV
              }));
              XV.sampleDelta === fV ? XV.sampleCount++ : VV.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: fV
              });
              const PV = (0, SV.tc)(VV.compositionTimeOffsetTable);
              (0, SV.K)(PV), PV.sampleCompositionTimeOffset === pV ? PV.sampleCount++ : VV.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: pV
              })
            }
          } else VV.lastTimescaleUnits = bP(XV.decodeTimestamp, VV.timescale, !1), this.isFragmented || (VV.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: fV
          }), VV.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: pV
          }));
          VV.lastSample = XV
        }
        if (VV.timestampProcessingQueue.length = 0, (0, SV.K)(VV.lastSample), (0, SV.K)(null !== VV.lastTimescaleUnits), void 0 !== XV && 0 === VV.lastSample.timescaleUnitsToNextSample) {
          (0, SV.K)("key" === XV.type);
          const PV = bP(XV.timestamp, VV.timescale, !1),
            tV = Math.round(PV - VV.lastTimescaleUnits);
          VV.lastSample.timescaleUnitsToNextSample = tV
        }
      }
      async registerSample(VV, XV) {
        "key" === XV.type && this.processTimestamps(VV, XV), VV.timestampProcessingQueue.push(XV), this.isFragmented ? (VV.sampleQueue.push(XV), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(VV, XV) : await this.addSampleToTrack(VV, XV)
      }
      async addSampleToTrack(VV, XV) {
        if (!this.isFragmented && (VV.samples.push(XV), "reserve" === this.fastStart)) {
          const XV = VV.track.metadata.maximumPacketCount;
          if ((0, SV.K)(void 0 !== XV), VV.samples.length > XV) throw new Error(`Track #${VV.track.id} has already reached the maximum packet count (${XV}). Either add less packets or increase the maximum packet count.`)
        }
        let PV = !1;
        if (VV.currentChunk) {
          VV.currentChunk.startTimestamp = Math.min(VV.currentChunk.startTimestamp, XV.timestamp);
          const tV = XV.timestamp - VV.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const pV = this.trackDatas.every((PV => {
              if (VV === PV) return "key" === XV.type;
              const tV = PV.sampleQueue[0];
              return tV ? "key" === tV.type : PV.closed
            }));
            tV >= this.minimumFragmentDuration && pV && XV.timestamp > this.maxWrittenTimestamp && (PV = !0, await this.finalizeFragment())
          } else PV = tV >= .5
        } else PV = !0;
        PV && (VV.currentChunk && await this.finalizeCurrentChunk(VV), VV.currentChunk = {
          startTimestamp: XV.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, SV.K)(VV.currentChunk), VV.currentChunk.samples.push(XV), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, XV.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, XV.timestamp + XV.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, XV.timestamp))
      }
      async finalizeCurrentChunk(VV) {
        if ((0, SV.K)(!this.isFragmented), (0, SV.K)(this.writer), !VV.currentChunk) return;
        VV.finalizedChunks.push(VV.currentChunk), this.finalizedChunks.push(VV.currentChunk);
        let XV = VV.currentChunk.samples.length;
        if ("audio" === VV.type && VV.info.requiresPcmTransformation && (XV = VV.currentChunk.samples.reduce(((XV, PV) => XV + bP(PV.duration, VV.timescale)), 0)), 0 !== VV.compactlyCodedChunkTable.length && (0, SV.tc)(VV.compactlyCodedChunkTable).samplesPerChunk === XV || VV.compactlyCodedChunkTable.push({
            firstChunk: VV.finalizedChunks.length,
            samplesPerChunk: XV
          }), "in-memory" !== this.fastStart) {
          VV.currentChunk.offset = this.writer.getPos();
          for (const XV of VV.currentChunk.samples)(0, SV.K)(XV.data), this.writer.write(XV.data), XV.data = null;
          await this.writer.flush()
        } else VV.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, SV.K)(this.isFragmented), VV || this.allTracksAreKnown()) VV: for (;;) {
          let XV = null,
            PV = 1 / 0;
          for (const pV of this.trackDatas) {
            if (!VV && 0 === pV.sampleQueue.length && !pV.closed) break VV;
            pV.sampleQueue.length > 0 && pV.sampleQueue[0].timestamp < PV && (XV = pV, PV = pV.sampleQueue[0].timestamp)
          }
          if (!XV) break;
          const tV = XV.sampleQueue.shift();
          await this.addSampleToTrack(XV, tV)
        }
      }
      async finalizeFragment() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, SV.K)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const VV = this.initBoxWriter ?? this.boxWriter;
          (0, SV.K)(VV), this.formatOptions.onMoov && VV.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const XV = qV(this);
          if (VV.writeBox(XV), this.formatOptions.onMoov) {
            const {
              data: XV,
              start: PV
            } = VV.writer.stopTrackingWrites();
            this.formatOptions.onMoov(XV, PV)
          }
          if (this.isCmaf) {
            (0, SV.K)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new sV(this.writer);
            const VV = this.boxWriter.measureBox(QV()),
              XV = this.boxWriter.measureBox(oV(this, 0));
            this.segmentHeaderSize = VV + XV, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, SV.K)(this.writer), (0, SV.K)(this.boxWriter);
        const XV = this.trackDatas.filter((VV => VV.currentChunk));
        if (0 === XV.length) return void(VV && await this.writer.flush());
        const PV = this.nextFragmentNumber++,
          tV = iX(PV, XV),
          pV = this.writer.getPos(),
          fV = pV + this.boxWriter.measureBox(tV);
        let IV = fV + 8,
          gV = 1 / 0;
        for (let kV = 0; kV < XV.length; kV++) {
          const VV = XV[kV];
          (0, SV.K)(VV.currentChunk), (0, SV.K)(null !== VV.startTimestampOffset), VV.currentChunk.offset = IV, VV.currentChunk.moofOffset = pV, VV.currentChunk.trafIndex = kV, VV.currentChunk.startTimestamp -= VV.startTimestampOffset;
          for (const XV of VV.currentChunk.samples) IV += XV.size, XV.timestamp -= VV.startTimestampOffset, XV.decodeTimestamp -= VV.startTimestampOffset;
          gV = Math.min(gV, VV.currentChunk.startTimestamp)
        }
        const jV = IV - fV,
          ZV = jV >= 2 ** 32;
        if (ZV)
          for (const SV of XV) SV.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const cV = iX(PV, XV);
        if (this.boxWriter.writeBox(cV), this.formatOptions.onMoof) {
          const {
            data: VV,
            start: XV
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(VV, XV, gV)
        }(0, SV.K)(this.writer.getPos() === fV), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const bV = hV(ZV);
        bV.size = jV, this.boxWriter.writeBox(bV), this.writer.seek(fV + (ZV ? 16 : 8));
        for (const SV of XV)
          for (const VV of SV.currentChunk.samples) this.writer.write(VV.data), VV.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: VV,
            start: XV
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(VV, XV)
        }
        for (const SV of XV) SV.finalizedChunks.push(SV.currentChunk), this.finalizedChunks.push(SV.currentChunk), SV.currentChunk = null;
        VV && await this.writer.flush()
      }
      async registerSampleFastStartReserve(VV, XV) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(VV, XV)) : VV.sampleQueue.push(XV)
      }
      async createFastStartReserveMdat() {
        (0, SV.K)(this.writer), (0, SV.K)(this.boxWriter), this.ensureOneEnabledTrack();
        const VV = qV(this),
          XV = this.boxWriter.measureBox(VV) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, SV.K)(null !== this.ftypSize), this.writer.seek(this.ftypSize + XV), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = hV(!0), this.boxWriter.writeBox(this.mdat);
        for (const PV of this.trackDatas) {
          for (const VV of PV.sampleQueue) await this.addSampleToTrack(PV, VV);
          PV.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, SV.K)("reserve" === this.fastStart);
        let VV = 0;
        for (const XV of this.trackDatas) {
          const PV = XV.track.metadata.maximumPacketCount;
          (0, SV.K)(void 0 !== PV), VV += 8 * Math.ceil(2 / 3 * PV), VV += 4 * PV, VV += 8 * Math.ceil(2 / 3 * PV), VV += 12 * Math.ceil(2 / 3 * PV), VV += 4 * PV, VV += 8 * PV
        }
        return VV
      }
      async onTrackClose(VV) {
        const XV = await this.mutex.acquire(),
          PV = this.trackDatas.find((XV => XV.track === VV));
        PV && (PV.closed = !0, "subtitle" === PV.type && "webvtt" === VV.source._codec && await this.processWebVTTCues(PV, 1 / 0), this.processTimestamps(PV)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), XV()
      }
      ensureOneEnabledTrack() {
        for (const VV of ["video", "audio", "subtitle"]) {
          const XV = this.trackDatas.filter((XV => XV.type === VV));
          if (0 === XV.length) continue;
          if (!XV.some((VV => !1 !== VV.track.metadata.disposition?.default))) {
            const VV = XV[0];
            VV.track.metadata.disposition = {
              ...VV.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, SV.K)(this.isFragmented);
        const VV = await this.mutex.acquire();
        try {
          for (const VV of this.trackDatas) "subtitle" === VV.type && "webvtt" === VV.track.source._codec && await this.processWebVTTCues(VV, 1 / 0), this.processTimestamps(VV);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          VV()
        }
      }
      async finalize() {
        const VV = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const PV of this.trackDatas) PV.closed = !0, "subtitle" === PV.type && "webvtt" === PV.track.source._codec && await this.processWebVTTCues(PV, 1 / 0), this.processTimestamps(PV);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const PV of this.trackDatas) {
            await this.finalizeCurrentChunk(PV);
            const VV = kP(PV);
            if (VV > 0) {
              let XV = 0;
              for (const VV of PV.samples) XV += VV.size;
              PV.avgBitrate = Math.round(8 * XV / VV)
            } else PV.avgBitrate = 0;
            let XV = 0,
              tV = 0,
              pV = 0;
            for (let fV = 0; fV < PV.samples.length; fV++) {
              const VV = PV.samples[fV];
              for (tV += VV.size; VV.decodeTimestamp - PV.samples[XV].decodeTimestamp >= 1;) tV -= PV.samples[XV].size, XV++;
              pV = Math.max(pV, tV)
            }
            if (PV.maxBitrate = 8 * pV, null !== PV.startTimestampOffset)
              for (let fV = 0; fV < PV.samples.length; fV++) {
                const VV = PV.samples[fV];
                VV.timestamp -= PV.startTimestampOffset, VV.decodeTimestamp -= PV.startTimestampOffset
              }
          }
        if ((0, SV.K)(this.writer), (0, SV.K)(this.boxWriter), "in-memory" === this.fastStart) {
          let VV;
          this.mdat = hV(!1);
          for (let PV = 0; PV < 2; PV++) {
            const XV = qV(this),
              PV = this.boxWriter.measureBox(XV);
            VV = this.boxWriter.measureBox(this.mdat);
            let tV = this.writer.getPos() + PV + VV;
            for (const pV of this.finalizedChunks) {
              pV.offset = tV;
              for (const {
                  data: XV
                }
                of pV.samples)(0, SV.K)(XV), tV += XV.byteLength, VV += XV.byteLength
            }
            if (tV < 2 ** 32) break;
            VV >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const XV = qV(this);
          if (this.boxWriter.writeBox(XV), this.formatOptions.onMoov) {
            const {
              data: VV,
              start: XV
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(VV, XV)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = VV, this.boxWriter.writeBox(this.mdat);
          for (const PV of this.finalizedChunks)
            for (const VV of PV.samples)(0, SV.K)(VV.data), this.writer.write(VV.data), VV.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: VV,
              start: XV
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(VV, XV)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const VV = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(QV()), this.boxWriter.writeBox(oV(this, VV))
          } else {
            const VV = this.writer.getPos(),
              PV = (XV = this.trackDatas, DV("mfra", void 0, [...XV.map(oX), hX()]));
            this.boxWriter.writeBox(PV);
            const tV = this.writer.getPos() - VV;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(tV)
          }
        else {
          (0, SV.K)(this.mdat);
          const VV = this.boxWriter.offsets.get(this.mdat);
          (0, SV.K)(void 0 !== VV);
          const XV = this.writer.getPos() - VV;
          if (this.mdat.size = XV, this.mdat.largeSize = XV >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: VV,
              start: XV
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(VV, XV)
          }
          const PV = qV(this);
          if ("reserve" === this.fastStart) {
            (0, SV.K)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(PV);
            const VV = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: VV
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(PV);
          if (this.formatOptions.onMoov) {
            const {
              data: VV,
              start: XV
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(VV, XV)
          }
        }
        var XV;
        VV()
      }
    }
    class TP {
      constructor(VV) {
        this.value = VV
      }
    }
    class wP {
      constructor(VV) {
        this.value = VV
      }
    }
    class nP {
      constructor(VV) {
        this.value = VV
      }
    }
    class eP {
      constructor(VV) {
        this.value = VV
      }
    }
    var sP;
    ! function(VV) {
      VV[VV.EBML = 440786851] = "EBML", VV[VV.EBMLVersion = 17030] = "EBMLVersion", VV[VV.EBMLReadVersion = 17143] = "EBMLReadVersion", VV[VV.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", VV[VV.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", VV[VV.DocType = 17026] = "DocType", VV[VV.DocTypeVersion = 17031] = "DocTypeVersion", VV[VV.DocTypeReadVersion = 17029] = "DocTypeReadVersion", VV[VV.Void = 236] = "Void", VV[VV.Segment = 408125543] = "Segment", VV[VV.SeekHead = 290298740] = "SeekHead", VV[VV.Seek = 19899] = "Seek", VV[VV.SeekID = 21419] = "SeekID", VV[VV.SeekPosition = 21420] = "SeekPosition", VV[VV.Duration = 17545] = "Duration", VV[VV.Info = 357149030] = "Info", VV[VV.TimestampScale = 2807729] = "TimestampScale", VV[VV.MuxingApp = 19840] = "MuxingApp", VV[VV.WritingApp = 22337] = "WritingApp", VV[VV.Tracks = 374648427] = "Tracks", VV[VV.TrackEntry = 174] = "TrackEntry", VV[VV.TrackNumber = 215] = "TrackNumber", VV[VV.TrackUID = 29637] = "TrackUID", VV[VV.TrackType = 131] = "TrackType", VV[VV.FlagEnabled = 185] = "FlagEnabled", VV[VV.FlagDefault = 136] = "FlagDefault", VV[VV.FlagForced = 21930] = "FlagForced", VV[VV.FlagOriginal = 21934] = "FlagOriginal", VV[VV.FlagHearingImpaired = 21931] = "FlagHearingImpaired", VV[VV.FlagVisualImpaired = 21932] = "FlagVisualImpaired", VV[VV.FlagCommentary = 21935] = "FlagCommentary", VV[VV.FlagLacing = 156] = "FlagLacing", VV[VV.Name = 21358] = "Name", VV[VV.Language = 2274716] = "Language", VV[VV.LanguageBCP47 = 2274717] = "LanguageBCP47", VV[VV.CodecID = 134] = "CodecID", VV[VV.CodecPrivate = 25506] = "CodecPrivate", VV[VV.CodecDelay = 22186] = "CodecDelay", VV[VV.SeekPreRoll = 22203] = "SeekPreRoll", VV[VV.DefaultDuration = 2352003] = "DefaultDuration", VV[VV.Video = 224] = "Video", VV[VV.PixelWidth = 176] = "PixelWidth", VV[VV.PixelHeight = 186] = "PixelHeight", VV[VV.DisplayWidth = 21680] = "DisplayWidth", VV[VV.DisplayHeight = 21690] = "DisplayHeight", VV[VV.DisplayUnit = 21682] = "DisplayUnit", VV[VV.AlphaMode = 21440] = "AlphaMode", VV[VV.Audio = 225] = "Audio", VV[VV.SamplingFrequency = 181] = "SamplingFrequency", VV[VV.Channels = 159] = "Channels", VV[VV.BitDepth = 25188] = "BitDepth", VV[VV.SimpleBlock = 163] = "SimpleBlock", VV[VV.BlockGroup = 160] = "BlockGroup", VV[VV.Block = 161] = "Block", VV[VV.BlockAdditions = 30113] = "BlockAdditions", VV[VV.BlockMore = 166] = "BlockMore", VV[VV.BlockAdditional = 165] = "BlockAdditional", VV[VV.BlockAddID = 238] = "BlockAddID", VV[VV.BlockDuration = 155] = "BlockDuration", VV[VV.ReferenceBlock = 251] = "ReferenceBlock", VV[VV.Cluster = 524531317] = "Cluster", VV[VV.Timestamp = 231] = "Timestamp", VV[VV.Cues = 475249515] = "Cues", VV[VV.CuePoint = 187] = "CuePoint", VV[VV.CueTime = 179] = "CueTime", VV[VV.CueTrackPositions = 183] = "CueTrackPositions", VV[VV.CueTrack = 247] = "CueTrack", VV[VV.CueClusterPosition = 241] = "CueClusterPosition", VV[VV.Colour = 21936] = "Colour", VV[VV.MatrixCoefficients = 21937] = "MatrixCoefficients", VV[VV.TransferCharacteristics = 21946] = "TransferCharacteristics", VV[VV.Primaries = 21947] = "Primaries", VV[VV.Range = 21945] = "Range", VV[VV.Projection = 30320] = "Projection", VV[VV.ProjectionType = 30321] = "ProjectionType", VV[VV.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", VV[VV.ProjectionPosePitch = 30324] = "ProjectionPosePitch", VV[VV.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", VV[VV.Attachments = 423732329] = "Attachments", VV[VV.AttachedFile = 24999] = "AttachedFile", VV[VV.FileDescription = 18046] = "FileDescription", VV[VV.FileName = 18030] = "FileName", VV[VV.FileMediaType = 18016] = "FileMediaType", VV[VV.FileData = 18012] = "FileData", VV[VV.FileUID = 18094] = "FileUID", VV[VV.Chapters = 272869232] = "Chapters", VV[VV.Tags = 307544935] = "Tags", VV[VV.Tag = 29555] = "Tag", VV[VV.Targets = 25536] = "Targets", VV[VV.TargetTypeValue = 26826] = "TargetTypeValue", VV[VV.TargetType = 25546] = "TargetType", VV[VV.TagTrackUID = 25541] = "TagTrackUID", VV[VV.TagEditionUID = 25545] = "TagEditionUID", VV[VV.TagChapterUID = 25540] = "TagChapterUID", VV[VV.TagAttachmentUID = 25542] = "TagAttachmentUID", VV[VV.SimpleTag = 26568] = "SimpleTag", VV[VV.TagName = 17827] = "TagName", VV[VV.TagLanguage = 17530] = "TagLanguage", VV[VV.TagString = 17543] = "TagString", VV[VV.TagBinary = 17541] = "TagBinary", VV[VV.ContentEncodings = 28032] = "ContentEncodings", VV[VV.ContentEncoding = 25152] = "ContentEncoding", VV[VV.ContentEncodingOrder = 20529] = "ContentEncodingOrder", VV[VV.ContentEncodingScope = 20530] = "ContentEncodingScope", VV[VV.ContentCompression = 20532] = "ContentCompression", VV[VV.ContentCompAlgo = 16980] = "ContentCompAlgo", VV[VV.ContentCompSettings = 16981] = "ContentCompSettings", VV[VV.ContentEncryption = 20533] = "ContentEncryption"
    }(sP || (sP = {}));
    sP.EBML, sP.Segment, sP.SeekHead, sP.Info, sP.Cluster, sP.Tracks, sP.Cues, sP.Attachments, sP.Chapters, sP.Tags;
    const YP = VV => VV < 256 ? 1 : VV < 65536 ? 2 : VV < 1 << 24 ? 3 : VV < 2 ** 32 ? 4 : VV < 2 ** 40 ? 5 : 6,
      UP = VV => VV < 256n ? 1 : VV < 65536n ? 2 : VV < 1n << 24n ? 3 : VV < 1n << 32n ? 4 : VV < 1n << 40n ? 5 : VV < 1n << 48n ? 6 : VV < 1n << 56n ? 7 : 8,
      CP = VV => VV >= -64 && VV < 64 ? 1 : VV >= -8192 && VV < 8192 ? 2 : VV >= -1048576 && VV < 1 << 20 ? 3 : VV >= -(1 << 27) && VV < 1 << 27 ? 4 : VV >= -(2 ** 34) && VV < 2 ** 34 ? 5 : 6;
    class lP {
      constructor(VV) {
        this.writer = VV, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(VV) {
        this.helperView.setUint8(0, VV), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(VV) {
        this.helperView.setFloat32(0, VV, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(VV) {
        this.helperView.setFloat64(0, VV, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YP(VV),
          PV = 0;
        switch (XV) {
          case 6:
            this.helperView.setUint8(PV++, VV / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(PV++, VV / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(PV++, VV >> 24);
          case 3:
            this.helperView.setUint8(PV++, VV >> 16);
          case 2:
            this.helperView.setUint8(PV++, VV >> 8);
          case 1:
            this.helperView.setUint8(PV++, VV);
            break;
          default:
            throw new Error("Bad unsigned int size " + XV)
        }
        this.writer.write(this.helper.subarray(0, PV))
      }
      writeUnsignedBigInt(VV) {
        let XV = 0;
        for (let PV = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UP(VV)) - 1; PV >= 0; PV--) this.helperView.setUint8(XV++, Number(VV >> BigInt(8 * PV) & 0xffn));
        this.writer.write(this.helper.subarray(0, XV))
      }
      writeSignedInt(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CP(VV);
        VV < 0 && (VV += 2 ** (8 * XV)), this.writeUnsignedInt(VV, XV)
      }
      writeVarInt(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (VV => {
            if (VV < 127) return 1;
            if (VV < 16383) return 2;
            if (VV < 2097151) return 3;
            if (VV < 268435455) return 4;
            if (VV < 2 ** 35 - 1) return 5;
            if (VV < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + VV)
          })(VV),
          PV = 0;
        switch (XV) {
          case 1:
            this.helperView.setUint8(PV++, 128 | VV);
            break;
          case 2:
            this.helperView.setUint8(PV++, 64 | VV >> 8), this.helperView.setUint8(PV++, VV);
            break;
          case 3:
            this.helperView.setUint8(PV++, 32 | VV >> 16), this.helperView.setUint8(PV++, VV >> 8), this.helperView.setUint8(PV++, VV);
            break;
          case 4:
            this.helperView.setUint8(PV++, 16 | VV >> 24), this.helperView.setUint8(PV++, VV >> 16), this.helperView.setUint8(PV++, VV >> 8), this.helperView.setUint8(PV++, VV);
            break;
          case 5:
            this.helperView.setUint8(PV++, 8 | VV / 2 ** 32 & 7), this.helperView.setUint8(PV++, VV >> 24), this.helperView.setUint8(PV++, VV >> 16), this.helperView.setUint8(PV++, VV >> 8), this.helperView.setUint8(PV++, VV);
            break;
          case 6:
            this.helperView.setUint8(PV++, 4 | VV / 2 ** 40 & 3), this.helperView.setUint8(PV++, VV / 2 ** 32 | 0), this.helperView.setUint8(PV++, VV >> 24), this.helperView.setUint8(PV++, VV >> 16), this.helperView.setUint8(PV++, VV >> 8), this.helperView.setUint8(PV++, VV);
            break;
          default:
            throw new Error("Bad EBML varint size " + XV)
        }
        this.writer.write(this.helper.subarray(0, PV))
      }
      writeAsciiString(VV) {
        this.writer.write(new Uint8Array(VV.split("").map((VV => VV.charCodeAt(0)))))
      }
      writeEBML(VV) {
        if (null !== VV)
          if (VV instanceof Uint8Array) this.writer.write(VV);
          else if (Array.isArray(VV))
          for (const XV of VV) this.writeEBML(XV);
        else if (this.offsets.set(VV, this.writer.getPos()), this.writeUnsignedInt(VV.id), Array.isArray(VV.data)) {
          const XV = this.writer.getPos(),
            PV = -1 === VV.size ? 1 : VV.size ?? 4; - 1 === VV.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + PV);
          const tV = this.writer.getPos();
          if (this.dataOffsets.set(VV, tV), this.writeEBML(VV.data), -1 !== VV.size) {
            const VV = this.writer.getPos() - tV,
              pV = this.writer.getPos();
            this.writer.seek(XV), this.writeVarInt(VV, PV), this.writer.seek(pV)
          }
        } else if ("number" === typeof VV.data) {
          const XV = VV.size ?? YP(VV.data);
          this.writeVarInt(XV), this.writeUnsignedInt(VV.data, XV)
        } else if ("bigint" === typeof VV.data) {
          const XV = VV.size ?? UP(VV.data);
          this.writeVarInt(XV), this.writeUnsignedBigInt(VV.data, XV)
        } else if ("string" === typeof VV.data) this.writeVarInt(VV.data.length), this.writeAsciiString(VV.data);
        else if (VV.data instanceof Uint8Array) this.writeVarInt(VV.data.byteLength, VV.size), this.writer.write(VV.data);
        else if (VV.data instanceof TP) this.writeVarInt(4), this.writeFloat32(VV.data.value);
        else if (VV.data instanceof wP) this.writeVarInt(8), this.writeFloat64(VV.data.value);
        else if (VV.data instanceof nP) {
          const XV = VV.size ?? CP(VV.data.value);
          this.writeVarInt(XV), this.writeSignedInt(VV.data.value, XV)
        } else if (VV.data instanceof eP) {
          const XV = SV.td.encode(VV.data.value);
          this.writeVarInt(XV.length), this.writer.write(XV)
        } else(0, SV.I)(VV.data)
      }
    }
    const EP = {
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
    const OP = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class FP extends LV {
      constructor(VV, XV) {
        super(VV), this.trackDatas = [], this.allTracksKnown = (0, SV.Nc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = XV
      }
      async start() {
        const VV = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new lP(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const XV of this.output.tracks) XV.isVideoTrack() && XV.metadata.decoderConfig ? this.getVideoTrackData(XV, XV.metadata.primingPacket ?? null, {
          decoderConfig: XV.metadata.decoderConfig
        }) : XV.isAudioTrack() && XV.metadata.decoderConfig && this.getAudioTrackData(XV, XV.metadata.primingPacket ?? null, {
          decoderConfig: XV.metadata.decoderConfig
        });
        VV()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const VV = {
          id: sP.EBML,
          data: [{
            id: sP.EBMLVersion,
            data: 1
          }, {
            id: sP.EBMLReadVersion,
            data: 1
          }, {
            id: sP.EBMLMaxIDLength,
            data: 4
          }, {
            id: sP.EBMLMaxSizeLength,
            data: 8
          }, {
            id: sP.DocType,
            data: this.format instanceof QP ? "webm" : "matroska"
          }, {
            id: sP.DocTypeVersion,
            data: 4
          }, {
            id: sP.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(VV), this.format._options.onEbmlHeader) {
          const {
            data: VV,
            start: XV
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(VV, XV)
        }
      }
      maybeCreateSeekHead(VV) {
        if (this.format._options.appendOnly) return;
        const XV = new Uint8Array([28, 83, 187, 107]),
          PV = new Uint8Array([21, 73, 169, 102]),
          tV = new Uint8Array([22, 84, 174, 107]),
          pV = new Uint8Array([25, 65, 164, 105]),
          fV = new Uint8Array([18, 84, 195, 103]),
          IV = {
            id: sP.SeekHead,
            data: [{
              id: sP.Seek,
              data: [{
                id: sP.SeekID,
                data: PV
              }, {
                id: sP.SeekPosition,
                size: 5,
                data: VV ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: sP.Seek,
              data: [{
                id: sP.SeekID,
                data: tV
              }, {
                id: sP.SeekPosition,
                size: 5,
                data: VV ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: sP.Seek,
              data: [{
                id: sP.SeekID,
                data: pV
              }, {
                id: sP.SeekPosition,
                size: 5,
                data: VV ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: sP.Seek,
              data: [{
                id: sP.SeekID,
                data: fV
              }, {
                id: sP.SeekPosition,
                size: 5,
                data: VV ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: sP.Seek,
              data: [{
                id: sP.SeekID,
                data: XV
              }, {
                id: sP.SeekPosition,
                size: 5,
                data: VV ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = IV
      }
      createSegmentInfo() {
        const VV = {
          id: sP.Duration,
          data: new wP(0)
        };
        this.segmentDuration = VV;
        const XV = {
          id: sP.Info,
          data: [{
            id: sP.TimestampScale,
            data: 1e6
          }, {
            id: sP.MuxingApp,
            data: eV.e
          }, {
            id: sP.WritingApp,
            data: eV.e
          }, this.format._options.appendOnly ? null : VV]
        };
        this.segmentInfo = XV
      }
      createTracks() {
        const VV = {
          id: sP.Tracks,
          data: []
        };
        this.tracksElement = VV;
        for (const XV of this.trackDatas) {
          let PV = EP[XV.track.source._codec];
          (0, SV.K)(PV), "audio" === XV.type && "dts" === XV.track.source._codec && ("dtse" === XV.info.decoderConfig.codec ? PV = "A_DTS/EXPRESS" : "dtsl" === XV.info.decoderConfig.codec && (PV = "A_DTS/LOSSLESS"));
          let tV = 0;
          if ("audio" === XV.type && "opus" === XV.track.source._codec) {
            tV = 8e7;
            const VV = XV.info.decoderConfig.description;
            if (VV) {
              const XV = (0, SV.Ad)(VV),
                PV = (0, TV.mb)(XV);
              tV = Math.round(PV.preSkip / pV.n * 1e9)
            }
          }
          VV.data.push({
            id: sP.TrackEntry,
            data: [{
              id: sP.TrackNumber,
              data: XV.track.id
            }, {
              id: sP.TrackUID,
              data: XV.track.id
            }, {
              id: sP.TrackType,
              data: OP[XV.type]
            }, !1 === XV.track.metadata.disposition?.default ? {
              id: sP.FlagDefault,
              data: 0
            } : null, XV.track.metadata.disposition?.forced ? {
              id: sP.FlagForced,
              data: 1
            } : null, XV.track.metadata.disposition?.hearingImpaired ? {
              id: sP.FlagHearingImpaired,
              data: 1
            } : null, XV.track.metadata.disposition?.visuallyImpaired ? {
              id: sP.FlagVisualImpaired,
              data: 1
            } : null, XV.track.metadata.disposition?.original ? {
              id: sP.FlagOriginal,
              data: 1
            } : null, XV.track.metadata.disposition?.commentary ? {
              id: sP.FlagCommentary,
              data: 1
            } : null, {
              id: sP.FlagLacing,
              data: 0
            }, {
              id: sP.Language,
              data: XV.track.metadata.languageCode ?? SV.B
            }, {
              id: sP.CodecID,
              data: PV
            }, XV.codecPrivate ? {
              id: sP.CodecPrivate,
              data: (0, SV.Ad)(XV.codecPrivate)
            } : null, tV > 0 ? {
              id: sP.SeekPreRoll,
              data: tV
            } : null, void 0 !== XV.track.metadata.name ? {
              id: sP.Name,
              data: new eP(XV.track.metadata.name)
            } : null, "video" === XV.type ? this.videoSpecificTrackInfo(XV) : null, "audio" === XV.type ? this.audioSpecificTrackInfo(XV) : null, "subtitle" === XV.type ? this.subtitleSpecificTrackInfo(XV) : null]
          })
        }
      }
      videoSpecificTrackInfo(VV) {
        const {
          frameRate: XV,
          transformationMatrix: PV
        } = VV.track.metadata, tV = [XV ? {
          id: sP.DefaultDuration,
          data: 1e9 / XV
        } : null];
        let pV, fV, IV;
        if (PV) {
          pV = (0, SV.qb)(PV);
          const VV = (0, SV.Dc)((0, SV.Vc)(-pV), PV);
          fV = Math.sign(VV[0]), IV = Math.sign(VV[4]), -1 === IV && (IV = 1, fV = -fV, pV = (0, SV.Ec)(pV + 180))
        } else pV = VV.track.metadata.rotation ?? 0, fV = VV.track.metadata.flip ? -1 : 1, IV = 1;
        const gV = pV ? (0, SV.Ec)(-1 === fV ? pV : -pV) : 0,
          jV = Math.round(Math.acos(fV) * SV.s),
          ZV = Math.round(Math.acos(IV) * SV.s),
          cV = !!VV.info.aspectRatio && VV.info.aspectRatio.num * VV.info.height !== VV.info.aspectRatio.den * VV.info.width,
          bV = VV.info.decoderConfig.colorSpace,
          kV = {
            id: sP.Video,
            data: [{
              id: sP.PixelWidth,
              data: VV.info.width
            }, {
              id: sP.PixelHeight,
              data: VV.info.height
            }, cV ? {
              id: sP.DisplayWidth,
              data: VV.info.aspectRatio.num
            } : null, cV ? {
              id: sP.DisplayHeight,
              data: VV.info.aspectRatio.den
            } : null, cV ? {
              id: sP.DisplayUnit,
              data: 3
            } : null, VV.info.alphaMode ? {
              id: sP.AlphaMode,
              data: 1
            } : null, (0, SV.fb)(bV) ? null : {
              id: sP.Colour,
              data: [{
                id: sP.MatrixCoefficients,
                data: null != bV?.matrix ? SV.q[bV.matrix] : 2
              }, {
                id: sP.TransferCharacteristics,
                data: null != bV?.transfer ? SV.v[bV.transfer] : 2
              }, {
                id: sP.Primaries,
                data: null != bV?.primaries ? SV.h[bV.primaries] : 2
              }, {
                id: sP.Range,
                data: null != bV?.fullRange ? bV.fullRange ? 2 : 1 : 0
              }]
            }, gV || jV || ZV ? {
              id: sP.Projection,
              data: [{
                id: sP.ProjectionType,
                data: 0
              }, jV ? {
                id: sP.ProjectionPoseYaw,
                data: new TP(jV)
              } : null, ZV ? {
                id: sP.ProjectionPosePitch,
                data: new TP(ZV)
              } : null, gV ? {
                id: sP.ProjectionPoseRoll,
                data: new TP((gV + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return tV.push(kV), tV
      }
      audioSpecificTrackInfo(VV) {
        const XV = pV.p.includes(VV.track.source._codec) ? (0, pV.U)(VV.track.source._codec) : null;
        return [{
          id: sP.Audio,
          data: [{
            id: sP.SamplingFrequency,
            data: new TP(VV.info.sampleRate)
          }, {
            id: sP.Channels,
            data: VV.info.numberOfChannels
          }, XV ? {
            id: sP.BitDepth,
            data: 8 * XV.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(VV) {
        return []
      }
      maybeCreateTags() {
        const VV = [],
          XV = (XV, PV) => {
            VV.push({
              id: sP.SimpleTag,
              data: [{
                id: sP.TagName,
                data: new eP(XV)
              }, "string" === typeof PV ? {
                id: sP.TagString,
                data: new eP(PV)
              } : {
                id: sP.TagBinary,
                data: PV
              }]
            })
          },
          PV = this.output._metadataTags,
          tV = new Set;
        for (const {
            key: pV,
            value: fV
          }
          of(0, SV.pc)(PV)) switch (pV) {
          case "title":
            XV("TITLE", fV), tV.add("TITLE");
            break;
          case "description":
            XV("DESCRIPTION", fV), tV.add("DESCRIPTION");
            break;
          case "artist":
            XV("ARTIST", fV), tV.add("ARTIST");
            break;
          case "album":
            XV("ALBUM", fV), tV.add("ALBUM");
            break;
          case "albumArtist":
            XV("ALBUM_ARTIST", fV), tV.add("ALBUM_ARTIST");
            break;
          case "genre":
            XV("GENRE", fV), tV.add("GENRE");
            break;
          case "beatsPerMinute":
            XV("BPM", fV.toString()), tV.add("BPM");
            break;
          case "comment":
            XV("COMMENT", fV), tV.add("COMMENT");
            break;
          case "lyrics":
            XV("LYRICS", fV), tV.add("LYRICS");
            break;
          case "date":
            XV("DATE", fV.toISOString().slice(0, 10)), tV.add("DATE");
            break;
          case "trackNumber":
            XV("PART_NUMBER", void 0 !== PV.tracksTotal ? `${fV}/${PV.tracksTotal}` : fV.toString()), tV.add("PART_NUMBER");
            break;
          case "discNumber":
            XV("DISC", void 0 !== PV.discsTotal ? `${fV}/${PV.discsTotal}` : fV.toString()), tV.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, SV.I)(pV)
        }
        if (PV.raw)
          for (const pV in PV.raw) {
            const VV = PV.raw[pV];
            null == VV || tV.has(pV) || ("string" === typeof VV || VV instanceof Uint8Array) && XV(pV, VV)
          }
        0 !== VV.length && (this.tagsElement = {
          id: sP.Tags,
          data: [{
            id: sP.Tag,
            data: [{
              id: sP.Targets,
              data: [{
                id: sP.TargetTypeValue,
                data: 50
              }, {
                id: sP.TargetType,
                data: "MOVIE"
              }]
            }, ...VV]
          }]
        })
      }
      maybeCreateAttachments() {
        const VV = this.output._metadataTags,
          XV = [],
          PV = new Set,
          tV = VV.images ?? [];
        for (const pV of tV) {
          let VV, tV = pV.name;
          if (void 0 === tV) {
            tV = ("coverFront" === pV.kind ? "cover" : "coverBack" === pV.kind ? "back" : "image") + ((0, SV.Db)(pV.mimeType) ?? "")
          }
          for (;;) {
            VV = 0n;
            for (let XV = 0; XV < 8; XV++) VV <<= 8n, VV |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== VV && !PV.has(VV)) break
          }
          PV.add(VV), XV.push({
            id: sP.AttachedFile,
            data: [void 0 !== pV.description ? {
              id: sP.FileDescription,
              data: new eP(pV.description)
            } : null, {
              id: sP.FileName,
              data: new eP(tV)
            }, {
              id: sP.FileMediaType,
              data: pV.mimeType
            }, {
              id: sP.FileData,
              data: pV.data
            }, {
              id: sP.FileUID,
              data: VV
            }]
          })
        }
        for (const [pV, fV] of Object.entries(VV.raw ?? {})) {
          if (!(fV instanceof kV.e)) continue;
          /^\d+$/.test(pV) && (tV.find((VV => VV.mimeType === fV.mimeType && (0, SV.Cd)(VV.data, fV.data))) || XV.push({
            id: sP.AttachedFile,
            data: [void 0 !== fV.description ? {
              id: sP.FileDescription,
              data: new eP(fV.description)
            } : null, {
              id: sP.FileName,
              data: new eP(fV.name ?? "")
            }, {
              id: sP.FileMediaType,
              data: fV.mimeType ?? ""
            }, {
              id: sP.FileData,
              data: fV.data
            }, {
              id: sP.FileUID,
              data: BigInt(pV)
            }]
          }))
        }
        0 !== XV.length && (this.attachmentsElement = {
          id: sP.Attachments,
          data: XV
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const VV = {
          id: sP.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = VV, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(VV), this.format._options.onSegmentHeader) {
          const {
            data: VV,
            start: XV
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(VV, XV)
        }
      }
      createCues() {
        this.cues = {
          id: sP.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, SV.K)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const VV of this.output.tracks)
          if (!VV.source._closed && !this.trackDatas.some((XV => XV.track === VV))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const VV = this.trackDatas.map((VV => {
          if ("video" === VV.type) return VV.info.decoderConfig.codec;
          if ("audio" === VV.type) return VV.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [VV.track.source._codec]
        }));
        return (VV => {
          let XV = (VV.hasVideo ? "video/" : VV.hasAudio ? "audio/" : "application/") + (VV.isWebM ? "webm" : "x-matroska");
          VV.codecStrings.length > 0 && (XV += `; codecs="${[...new Set(VV.codecStrings.filter(Boolean))].join(", ")}"`);
          return XV
        })({
          isWebM: this.format instanceof QP,
          hasVideo: this.trackDatas.some((VV => "video" === VV.type)),
          hasAudio: this.trackDatas.some((VV => "audio" === VV.type)),
          codecStrings: VV
        })
      }
      getVideoTrackData(VV, XV, PV) {
        const tV = this.trackDatas.find((XV => XV.track === VV));
        if (tV) return tV;
        (0, pV.$)(PV, VV.source._codec), (0, SV.K)(PV), (0, SV.K)(PV.decoderConfig), (0, SV.K)(void 0 !== PV.decoderConfig.codedWidth), (0, SV.K)(void 0 !== PV.decoderConfig.codedHeight);
        const fV = PV.decoderConfig.displayAspectWidth,
          IV = PV.decoderConfig.displayAspectHeight,
          gV = void 0 === fV || void 0 === IV ? null : (0, SV.pd)({
            num: fV,
            den: IV
          }),
          jV = {
            track: VV,
            type: "video",
            info: {
              width: PV.decoderConfig.codedWidth,
              height: PV.decoderConfig.codedHeight,
              aspectRatio: gV,
              decoderConfig: PV.decoderConfig,
              alphaMode: VV.metadata.canBeTransparent || (XV ? !!XV.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: PV.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === VV.source._codec ? jV.codecPrivate = new Uint8Array((0, pV.K)(jV.info.decoderConfig.codec)) : "av1" === VV.source._codec ? jV.codecPrivate = new Uint8Array((0, pV.J)(jV.info.decoderConfig.codec)) : "prores" === VV.source._codec && (jV.codecPrivate = SV.td.encode(PV.decoderConfig.codec)), this.trackDatas.push(jV), this.trackDatas.sort(((VV, XV) => VV.track.id - XV.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), jV
      }
      getAudioTrackData(VV, XV, PV) {
        const fV = this.trackDatas.find((XV => XV.track === VV));
        if (fV) return fV;
        (0, pV.W)(PV, VV.source._codec), (0, SV.K)(PV), (0, SV.K)(PV.decoderConfig);
        const IV = {
          ...PV.decoderConfig
        };
        let jV = !1;
        if ("aac" === VV.source._codec && !IV.description) {
          if (!XV) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const VV = jP(gV.tempFromBytes(XV.data));
          if (!VV) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const PV = tV.f[VV.samplingFrequencyIndex],
            pV = tV.d[VV.channelConfiguration];
          if (void 0 === PV || void 0 === pV) throw new Error("Invalid ADTS frame header.");
          IV.description = (0, tV.i)({
            objectType: VV.objectType,
            outputSampleRate: PV,
            outputNumberOfChannels: pV
          }), jV = !0
        }
        const ZV = {
          track: VV,
          type: "audio",
          info: {
            numberOfChannels: PV.decoderConfig.numberOfChannels,
            sampleRate: PV.decoderConfig.sampleRate,
            decoderConfig: IV,
            requiresAdtsStripping: jV
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: IV.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(ZV), this.trackDatas.sort(((VV, XV) => VV.track.id - XV.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), ZV
      }
      getSubtitleTrackData(VV, XV) {
        const PV = this.trackDatas.find((XV => XV.track === VV));
        if (PV) return PV;
        (0, pV.X)(XV), (0, SV.K)(XV), (0, SV.K)(XV.config);
        const tV = {
          track: VV,
          type: "subtitle",
          info: {
            config: XV.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: SV.td.encode(XV.config.description),
          closed: !1
        };
        return this.trackDatas.push(tV), this.trackDatas.sort(((VV, XV) => VV.track.id - XV.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), tV
      }
      async addEncodedVideoPacket(VV, XV, PV) {
        const tV = await this.mutex.acquire();
        try {
          const tV = this.getVideoTrackData(VV, XV, PV);
          tV.info.alphaMode ??= !!XV.sideData.alpha;
          let pV = XV.data;
          if ("prores" === VV.source._codec) {
            if (pV.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            pV = pV.subarray(8)
          }
          const fV = "key" === XV.type;
          this.validateTimestamp(tV.track, XV.timestamp, fV);
          let IV = XV.timestamp,
            gV = XV.duration;
          void 0 !== VV.metadata.frameRate && (IV = (0, SV.Yc)(IV, VV.metadata.frameRate), gV = (0, SV.Yc)(gV, VV.metadata.frameRate));
          const jV = tV.info.alphaMode ? XV.sideData.alpha ?? null : null,
            ZV = this.createInternalChunk(pV, IV, gV, XV.type, jV);
          "vp9" === VV.source._codec && this.fixVP9ColorSpace(tV, ZV), tV.chunkQueue.push(ZV), await this.interleaveChunks()
        } finally {
          tV()
        }
      }
      async addEncodedAudioPacket(VV, XV, PV) {
        const tV = await this.mutex.acquire();
        try {
          const tV = this.getAudioTrackData(VV, XV, PV);
          let pV = XV.data;
          if (tV.info.requiresAdtsStripping) {
            const VV = jP(gV.tempFromBytes(pV));
            if (!VV) throw new Error("Expected ADTS frame, didn't get one.");
            const XV = null === VV.crcCheck ? 7 : 9;
            pV = pV.subarray(XV)
          }
          const fV = "key" === XV.type;
          this.validateTimestamp(tV.track, XV.timestamp, fV);
          const IV = this.createInternalChunk(pV, XV.timestamp, XV.duration, XV.type);
          tV.chunkQueue.push(IV), await this.interleaveChunks()
        } finally {
          tV()
        }
      }
      async addSubtitleCue(VV, XV, PV) {
        const tV = await this.mutex.acquire();
        try {
          const tV = this.getSubtitleTrackData(VV, PV);
          this.validateTimestamp(tV.track, XV.timestamp, !0);
          let pV = XV.text;
          const fV = Math.round(1e3 * XV.timestamp);
          nV.g.lastIndex = 0, pV = pV.replace(nV.g, (VV => {
            const XV = (0, nV.j)(VV.slice(1, -1)) - fV;
            return `<${(0,nV.c)(XV)}>`
          }));
          const IV = SV.td.encode(pV),
            gV = `${XV.settings??""}\n${XV.identifier??""}\n${XV.notes??""}`,
            jV = this.createInternalChunk(IV, XV.timestamp, XV.duration, "key", gV.trim() ? SV.td.encode(gV) : null);
          tV.chunkQueue.push(jV), await this.interleaveChunks()
        } finally {
          tV()
        }
      }
      async interleaveChunks() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (VV || this.allTracksAreKnown()) {
          VV: for (;;) {
            let XV = null,
              PV = 1 / 0;
            for (const pV of this.trackDatas) {
              if (!VV && 0 === pV.chunkQueue.length && !pV.closed) break VV;
              pV.chunkQueue.length > 0 && pV.chunkQueue[0].timestamp < PV && (XV = pV, PV = pV.chunkQueue[0].timestamp)
            }
            if (!XV) break;
            const tV = XV.chunkQueue.shift();
            this.writeBlock(XV, tV)
          }
          VV || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(VV, XV) {
        if ("key" !== XV.type) return;
        if (!VV.info.decoderConfig.colorSpace || !VV.info.decoderConfig.colorSpace.matrix) return;
        const PV = new wV.d(XV.data);
        PV.skipBits(2);
        const tV = PV.readBits(1),
          pV = (PV.readBits(1) << 1) + tV;
        3 === pV && PV.skipBits(1);
        if (PV.readBits(1)) return;
        if (0 !== PV.readBits(1)) return;
        PV.skipBits(2);
        if (4817730 !== PV.readBits(24)) return;
        pV >= 2 && PV.skipBits(1);
        const fV = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [VV.info.decoderConfig.colorSpace.matrix];
        (0, SV.Id)(XV.data, PV.pos, PV.pos + 3, fV)
      }
      createInternalChunk(VV, XV, PV, tV) {
        return {
          data: VV,
          type: tV,
          timestamp: XV,
          duration: PV,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(VV, XV) {
        this.segment || this.createSegment();
        const PV = Math.round(1e3 * XV.timestamp),
          tV = this.trackDatas.every((PV => {
            if (VV === PV) return "key" === XV.type;
            const tV = PV.chunkQueue[0];
            return tV ? "key" === tV.type : PV.closed
          }));
        let pV = !1;
        if (this.currentCluster) {
          (0, SV.K)(null !== this.currentClusterStartMsTimestamp), (0, SV.K)(null !== this.currentClusterMaxMsTimestamp);
          const VV = PV - this.currentClusterStartMsTimestamp;
          pV = tV && PV > this.currentClusterMaxMsTimestamp && VV >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || VV > 32767
        } else pV = !0;
        pV && this.createNewCluster(PV);
        const fV = PV - this.currentClusterStartMsTimestamp;
        if (fV < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const VV = this.format instanceof QP ? "WebM" : "Matroska";
            IV.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${VV}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const gV = new Uint8Array(4),
          jV = new DataView(gV.buffer);
        jV.setUint8(0, 128 | VV.track.id), jV.setInt16(1, fV, !1);
        const ZV = Math.round(1e3 * XV.duration);
        if (!!XV.additions || "subtitle" === VV.type) {
          const tV = {
            id: sP.BlockGroup,
            data: [{
              id: sP.Block,
              data: [gV, XV.data]
            }, "delta" === XV.type ? {
              id: sP.ReferenceBlock,
              data: new nP(VV.lastWrittenMsTimestamp - PV)
            } : null, XV.additions ? {
              id: sP.BlockAdditions,
              data: [{
                id: sP.BlockMore,
                data: [{
                  id: sP.BlockAddID,
                  data: 1
                }, {
                  id: sP.BlockAdditional,
                  data: XV.additions
                }]
              }]
            } : null, ZV > 0 ? {
              id: sP.BlockDuration,
              data: ZV
            } : null]
          };
          this.ebmlWriter.writeEBML(tV)
        } else {
          jV.setUint8(3, Number("key" === XV.type) << 7);
          const VV = {
            id: sP.SimpleBlock,
            data: [gV, XV.data]
          };
          this.ebmlWriter.writeEBML(VV)
        }
        this.startTimestamp = Math.min(this.startTimestamp, PV), this.endTimestamp = Math.max(this.endTimestamp, PV + ZV), VV.lastWrittenMsTimestamp = PV, this.trackDatasInCurrentCluster.has(VV) || this.trackDatasInCurrentCluster.set(VV, {
          firstMsTimestamp: PV
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, PV)
      }
      createNewCluster(VV) {
        VV = Math.max(0, VV), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: sP.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: sP.Timestamp,
            data: VV
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = VV, this.currentClusterMaxMsTimestamp = VV, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, SV.K)(this.currentCluster), !this.format._options.appendOnly) {
          const VV = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            XV = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(VV, 5), this.writer.seek(XV)
        }
        if (this.format._options.onCluster) {
          (0, SV.K)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: VV,
            start: XV
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(VV, XV, this.currentClusterStartMsTimestamp / 1e3)
        }
        const VV = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          XV = new Map;
        for (const [tV, {
            firstMsTimestamp: pV
          }] of this.trackDatasInCurrentCluster) XV.has(pV) || XV.set(pV, []), XV.get(pV).push(tV);
        const PV = [...XV.entries()].sort(((VV, XV) => VV[0] - XV[0]));
        for (const [tV, pV] of PV)(0, SV.K)(this.cues), this.cues.data.push({
          id: sP.CuePoint,
          data: [{
            id: sP.CueTime,
            data: Math.max(0, tV)
          }, ...pV.map((XV => ({
            id: sP.CueTrackPositions,
            data: [{
              id: sP.CueTrack,
              data: XV.track.id
            }, {
              id: sP.CueClusterPosition,
              data: VV
            }]
          })))]
        })
      }
      async onTrackClose(VV) {
        const XV = await this.mutex.acquire(),
          PV = this.trackDatas.find((XV => XV.track === VV));
        PV && (PV.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), XV()
      }
      async finalize() {
        const VV = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const XV of this.trackDatas) XV.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, SV.K)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const VV = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(VV, 6);
          const XV = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new wP(XV), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, SV.K)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        VV()
      }
    }
    const KP = new Uint32Array(256);
    for (let oP = 0; oP < 256; oP++) {
      let VV = oP << 24;
      for (let XV = 0; XV < 8; XV++) VV = 2147483648 & VV ? VV << 1 ^ 79764919 : VV << 1;
      KP[oP] = VV >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const rP = new Uint32Array(256);
    for (let oP = 0; oP < 256; oP++) {
      let VV = oP << 24;
      for (let XV = 0; XV < 8; XV++) VV = 2147483648 & VV ? VV << 1 ^ 79764919 : VV << 1;
      rP[oP] = VV >>> 0 & 4294967295
    }
    const WP = VV => {
        let XV = 4294967295;
        for (let PV = 0; PV < VV.length; PV++) {
          const tV = VV[PV];
          XV = (XV << 8 ^ rP[XV >>> 24 ^ tV]) >>> 0
        }
        return XV
      },
      dP = new Uint8Array(16);
    {
      const VV = (0, SV.zd)(dP);
      dP[0] = 0, VV.setUint16(1, 45069, !1), VV.setUint16(3, 1, !1), dP[5] = 193, dP[6] = 0, dP[7] = 0, VV.setUint16(8, 1, !1), VV.setUint16(10, 61440, !1), VV.setUint32(12, WP(dP.subarray(0, 12)), !1)
    }
    var aP;
    PV(42963);
    ! function(VV) {
      VV[VV.PCM = 1] = "PCM", VV[VV.IEEE_FLOAT = 3] = "IEEE_FLOAT", VV[VV.ALAW = 6] = "ALAW", VV[VV.MULAW = 7] = "MULAW", VV[VV.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(aP || (aP = {}));
    PV(42967), PV(42981), PV(42892);
    class iP {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((VV => pV.u.includes(VV)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((VV => pV.c.includes(VV)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((VV => pV.s.includes(VV)))
      }
      _codecUnsupportedHint(VV) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class zP extends iP {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!VV || "object" !== typeof VV) throw new TypeError("options must be an object.");
        if (void 0 !== VV.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(VV.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== VV.minimumFragmentDuration && (!(0, SV.Xb)(VV.minimumFragmentDuration) || VV.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== VV.onFtyp && "function" !== typeof VV.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== VV.onMoov && "function" !== typeof VV.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== VV.onMdat && "function" !== typeof VV.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== VV.onMoof && "function" !== typeof VV.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== VV.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(VV.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = VV
      }
      getSupportedTrackCounts() {
        const VV = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: VV
          },
          audio: {
            min: 0,
            max: VV
          },
          subtitle: {
            min: 0,
            max: VV
          },
          total: {
            min: 0,
            max: VV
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
      _createMuxer(VV) {
        return new LP(VV, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class uP extends zP {
      constructor(VV) {
        super(VV)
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
        return [...pV.u, ...pV.j, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...pV.s]
      }
      _codecUnsupportedHint(VV) {
        return (new DP).getSupportedCodecs().includes(VV) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class vP extends zP {
      constructor(VV) {
        super(VV)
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
        return [...pV.u, ...pV.j, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...pV.s]
      }
    }
    class DP extends zP {
      constructor(VV) {
        super(VV)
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
        return [...pV.u, ...pV.c]
      }
      _codecUnsupportedHint(VV) {
        return (new uP).getSupportedCodecs().includes(VV) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class BP extends iP {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!VV || "object" !== typeof VV) throw new TypeError("options must be an object.");
        if (void 0 !== VV.appendOnly && "boolean" !== typeof VV.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== VV.minimumClusterDuration && (!(0, SV.Xb)(VV.minimumClusterDuration) || VV.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== VV.onEbmlHeader && "function" !== typeof VV.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== VV.onSegmentHeader && "function" !== typeof VV.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== VV.onCluster && "function" !== typeof VV.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = VV
      }
      _createMuxer(VV) {
        return new FP(VV, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const VV = 127;
        return {
          video: {
            min: 0,
            max: VV
          },
          audio: {
            min: 0,
            max: VV
          },
          subtitle: {
            min: 0,
            max: VV
          },
          total: {
            min: 0,
            max: VV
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
        return [...pV.u, ...pV.j, ...pV.p.filter((VV => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(VV))), ...pV.s]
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
    class QP extends BP {
      constructor(VV) {
        super(VV)
      }
      getSupportedCodecs() {
        return [...pV.u.filter((VV => ["vp8", "vp9", "av1"].includes(VV))), ...pV.c.filter((VV => ["opus", "vorbis"].includes(VV))), ...pV.s]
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
      _codecUnsupportedHint(VV) {
        return (new BP).getSupportedCodecs().includes(VV) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42892: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => sV
    });
    var tV = PV(42897),
      pV = PV(42904),
      fV = PV(42911),
      IV = PV(42981),
      SV = PV(42950),
      gV = PV(42946),
      jV = PV(42932),
      ZV = PV(42963),
      cV = PV(42927);
    const bV = ["video", "audio", "subtitle"];
    class kV {
      constructor(VV, XV, PV, tV, pV) {
        this.id = VV, this.output = XV, this.type = PV, this.source = tV, this.metadata = pV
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
      canBePairedWith(VV) {
        if (!(VV instanceof kV)) throw new TypeError("other must be an OutputTrack.");
        if (this === VV) return !1;
        const XV = (0, tV.wd)(this.metadata.group),
          PV = (0, tV.wd)(VV.metadata.group);
        for (const tV of XV) {
          if (this.type !== VV.type && PV.some((VV => tV === VV))) return !0;
          if (PV.some((VV => tV._pairedGroups.has(VV)))) return !0
        }
        return !1
      }
    }
    class LV extends kV {
      constructor(VV, XV, PV, tV) {
        super(VV, XV, "video", PV, tV)
      }
    }
    class TV extends kV {
      constructor(VV, XV, PV, tV) {
        super(VV, XV, "audio", PV, tV)
      }
    }
    class wV extends kV {
      constructor(VV, XV, PV, tV) {
        super(VV, XV, "subtitle", PV, tV)
      }
    }
    class nV {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(VV) {
        if (!(VV instanceof nV)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === VV) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(VV), VV._pairedGroups.add(this)
      }
    }
    const eV = VV => {
      if (!VV || "object" !== typeof VV) throw new TypeError("metadata must be an object.");
      if (void 0 !== VV.languageCode && !(0, tV.Qb)(VV.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== VV.name && "string" !== typeof VV.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== VV.disposition && (0, pV.p)(VV.disposition), void 0 !== VV.maximumPacketCount && (!Number.isInteger(VV.maximumPacketCount) || VV.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== VV.bitrate && (!Number.isFinite(VV.bitrate) || VV.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== VV.averageBitrate && (!Number.isFinite(VV.averageBitrate) || VV.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== VV.group && !(VV.group instanceof nV) && (!Array.isArray(VV.group) || VV.group.some((VV => !(VV instanceof nV))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class sV extends tV.k {
      get target() {
        const VV = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(VV);
        const XV = this._getRootTarget();
        if ((0, tV.cc)(XV)) throw new TypeError(VV);
        return XV
      }
      constructor(VV) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new nV, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new tV.d, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !VV || "object" !== typeof VV) throw new TypeError("options must be an object.");
        if (!(VV.format instanceof fV.j)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(VV.target instanceof SV.f || VV.target instanceof SV.e)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (VV.target instanceof SV.f && this._rememberTarget(VV.target), void 0 !== VV.initTarget && !(VV.initTarget instanceof SV.f) && "function" !== typeof VV.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== VV.onFinalize && "function" !== typeof VV.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = VV.format, this.Wc = VV.target, this._onFinalize = VV.onFinalize ?? null, this._initTarget = VV.initTarget ?? null, this._initTarget instanceof SV.f && this._rememberTarget(this._initTarget), this._muxer = VV.format._createMuxer(this)
      }
      _getTargetValidated(VV) {
        (0, tV.K)(this.Wc instanceof SV.e);
        const XV = this.Wc.getTarget(VV),
          PV = VV => {
            if (!(VV instanceof SV.f)) throw new TypeError("getTarget must return a Target.");
            return VV
          };
        return (0, tV.cc)(XV) ? XV.then(PV) : PV(XV)
      }
      async _getTarget(VV) {
        (0, tV.K)(this.Wc instanceof SV.e);
        const XV = await this._getTargetValidated(VV);
        return this._emit("target", {
          target: XV,
          request: VV,
          isRoot: VV.isRoot
        }), "canceled" === this.state ? await XV._close() : this._rememberTarget(XV), XV
      }
      _rememberTarget(VV) {
        this._unfinalizedTargets.add(VV), VV.on("finalized", (() => this._unfinalizedTargets.delete(VV)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, tV.K)(null !== this._initTarget), this._initTarget instanceof SV.f) return this._initTarget;
        const VV = await this._initTarget();
        return "canceled" === this.state ? await VV._close() : this._rememberTarget(VV), VV
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Wc instanceof SV.f) return this._emit("target", {
          target: this.Wc,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Wc, this.Wc;
        const VV = {
            path: this.Wc.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          XV = this._getTargetValidated(VV),
          PV = XV => ("canceled" === this.state ? XV._close() : this._rememberTarget(XV), this._emit("target", {
            target: XV,
            request: VV,
            isRoot: !0
          }), this._rootTarget = XV, XV);
        return (0, tV.cc)(XV) ? this._rootTargetPromise = XV.then(PV) : PV(XV)
      }
      _getRootWriter(VV) {
        return this._rootWriterPromise ??= (async () => {
          const XV = await this._getRootTarget(),
            PV = new gV.d(XV, "boolean" === typeof VV ? VV : VV(XV));
          return PV.start(), PV
        })()
      }
      addVideoTrack(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(VV instanceof IV.o)) throw new TypeError("source must be a VideoSource.");
        if (eV(XV), void 0 !== XV.rotation && ![0, 90, 180, 270].includes(XV.rotation)) throw new TypeError(`Invalid video rotation: ${XV.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== XV.flip && "boolean" !== typeof XV.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== XV.transformationMatrix && (!Array.isArray(XV.transformationMatrix) || 9 !== XV.transformationMatrix.length || !XV.transformationMatrix.every((VV => Number.isFinite(VV))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== XV.frameRate && (!Number.isFinite(XV.frameRate) || XV.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${XV.frameRate}. Must be a positive number.`);
        if (void 0 !== XV.hasOnlyKeyPackets && "boolean" !== typeof XV.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== XV.canBeTransparent && "boolean" !== typeof XV.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== XV.decoderConfig && (0, cV.$)({
            decoderConfig: XV.decoderConfig
          }, VV._codec), void 0 !== XV.primingPacket) {
          if (!(XV.primingPacket instanceof ZV.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === XV.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const PV = {
          ...XV
        };
        return PV.group ??= this.defaultTrackGroup, this._addTrack(new LV(this.tracks.length + 1, this, VV, PV))
      }
      addAudioTrack(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(VV instanceof IV.e)) throw new TypeError("source must be an AudioSource.");
        if (eV(XV), void 0 !== XV.decoderConfig && (0, cV.W)({
            decoderConfig: XV.decoderConfig
          }, VV._codec), void 0 !== XV.primingPacket) {
          if (!(XV.primingPacket instanceof ZV.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === XV.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const PV = {
          ...XV
        };
        return PV.group ??= this.defaultTrackGroup, this._addTrack(new TV(this.tracks.length + 1, this, VV, PV))
      }
      addSubtitleTrack(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(VV instanceof IV.l)) throw new TypeError("source must be a SubtitleSource.");
        eV(XV);
        const PV = {
          ...XV
        };
        return PV.group ??= this.defaultTrackGroup, this._addTrack(new wV(this.tracks.length + 1, this, VV, PV))
      }
      setMetadataTags(VV) {
        if ((0, pV.n)(VV), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = VV
      }
      _addTrack(VV) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (VV.source._connectedTrack) throw new Error("Source is already used for a track.");
        const XV = this.format.getSupportedTrackCounts(),
          PV = this.tracks.reduce(((XV, PV) => XV + (PV.type === VV.type ? 1 : 0)), 0),
          tV = XV[VV.type].max;
        if (PV === tV) throw new Error(0 === tV ? `${this.format._name} does not support ${VV.type} tracks.` : `${this.format._name} does not support more than ${tV} ${VV.type} track` + (1 === tV ? "" : "s") + ".");
        const pV = XV.total.max;
        if (this.tracks.length === pV) throw new Error(`${this.format._name} does not support more than ${pV} tracks` + (1 === pV ? "" : "s") + " in total.");
        if (VV.isVideoTrack()) {
          const XV = this.format.getSupportedVideoCodecs();
          if (0 === XV.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(VV.source._codec));
          if (!XV.includes(VV.source._codec)) throw new Error(`Codec '${VV.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${XV.map((VV=>`'${VV}'`)).join(", ")}.` + this.format._codecUnsupportedHint(VV.source._codec))
        } else if (VV.isAudioTrack()) {
          const XV = this.format.getSupportedAudioCodecs();
          if (0 === XV.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(VV.source._codec));
          if (!XV.includes(VV.source._codec)) throw new Error(`Codec '${VV.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${XV.map((VV=>`'${VV}'`)).join(", ")}.` + this.format._codecUnsupportedHint(VV.source._codec))
        } else if (VV.isSubtitleTrack()) {
          const XV = this.format.getSupportedSubtitleCodecs();
          if (0 === XV.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(VV.source._codec));
          if (!XV.includes(VV.source._codec)) throw new Error(`Codec '${VV.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${XV.map((VV=>`'${VV}'`)).join(", ")}.` + this.format._codecUnsupportedHint(VV.source._codec))
        }
        return this.tracks.push(VV), VV.source._connectedTrack = VV, VV
      }
      hasEnoughTracks() {
        const VV = this.format.getSupportedTrackCounts();
        for (const PV of bV) {
          if (this.tracks.reduce(((VV, XV) => VV + (XV.type === PV ? 1 : 0)), 0) < VV[PV].min) return !1
        }
        const XV = VV.total.min;
        return !(this.tracks.length < XV)
      }
      async start() {
        const VV = this.format.getSupportedTrackCounts();
        for (const PV of bV) {
          const XV = this.tracks.reduce(((VV, XV) => VV + (XV.type === PV ? 1 : 0)), 0),
            tV = VV[PV].min;
          if (XV < tV) throw new Error(tV === VV[PV].max ? `${this.format._name} requires exactly ${tV} ${PV} track${1===tV?"":"s"}.` : `${this.format._name} requires at least ${tV} ${PV} track${1===tV?"":"s"}.`)
        }
        const XV = VV.total.min;
        if (this.tracks.length < XV) throw new Error(XV === VV.total.max ? `${this.format._name} requires exactly ${XV} track` + (1 === XV ? "" : "s") + "." : `${this.format._name} requires at least ${XV} track` + (1 === XV ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (jV.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const VV = this._mutex.acquire();
          try {
            await this._muxer.start();
            const VV = this.tracks.map((VV => VV.source._start()));
            await Promise.all(VV)
          } finally {
            (await VV)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const VV = await this._mutex.acquire();
          try {
            const VV = this.tracks.map((VV => VV.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(VV), await Promise.all([...this._unfinalizedTargets].map((VV => VV._close()))), this._unfinalizedTargets.clear()
          } finally {
            VV()
          }
        })() : void("finalized" === this.state && jV.d._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (jV.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const VV = await this._mutex.acquire();
          try {
            const VV = this.tracks.map((VV => VV.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(VV), await this._muxer.finalize(), this._rootWriterPromise) {
              const VV = await this._rootWriterPromise;
              VV.finalized || (await VV.flush(), await VV.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (XV) {
            throw this.state = "canceled", XV
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((VV => VV._close().catch((() => {}))))), this._unfinalizedTargets.clear(), VV()
          }
        })()
      }
    }
  },
  42963: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      d: () => pV
    });
    var tV = PV(42897);
    const pV = new Uint8Array(0);
    class fV {
      constructor(VV, XV, PV, tV) {
        let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          IV = arguments.length > 5 ? arguments[5] : void 0,
          SV = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = VV, this.type = XV, this.timestamp = PV, this.duration = tV, this.sequenceNumber = fV, VV === pV && void 0 === IV) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === IV && (IV = VV.byteLength), !(VV instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== XV && "delta" !== XV) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(PV)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(tV) || tV < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(fV)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(IV) || IV < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== SV && ("object" !== typeof SV || !SV)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== SV?.alpha && !(SV.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== SV?.alphaByteLength && (!Number.isInteger(SV.alphaByteLength) || SV.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = IV, this.sideData = SV ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === pV
      }
      get microsecondTimestamp() {
        return Math.trunc(tV.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(tV.u * this.duration)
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
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: VV,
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
      static fromEncodedChunk(VV, XV) {
        if (!(VV instanceof EncodedVideoChunk || VV instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const PV = new Uint8Array(VV.byteLength);
        return VV.copyTo(PV), new fV(PV, VV.type, VV.timestamp / 1e6, (VV.duration ?? 0) / 1e6, void 0, void 0, XV)
      }
      clone(VV) {
        if (void 0 !== VV && ("object" !== typeof VV || null === VV)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== VV?.data && !(VV.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== VV?.type && "key" !== VV.type && "delta" !== VV.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== VV?.timestamp && !Number.isFinite(VV.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== VV?.duration && !Number.isFinite(VV.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== VV?.sequenceNumber && !Number.isFinite(VV.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== VV?.sideData && ("object" !== typeof VV.sideData || null === VV.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new fV(VV?.data ?? this.data, VV?.type ?? this.type, VV?.timestamp ?? this.timestamp, VV?.duration ?? this.duration, VV?.sequenceNumber ?? this.sequenceNumber, this.byteLength, VV?.sideData ?? this.sideData)
      }
    }
  },
  42976: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => aV,
      e: () => kV,
      f: () => oV,
      g: () => BV,
      k: () => UV
    });
    var tV = PV(42897),
      pV = PV(42932),
      fV = function(VV, XV, PV) {
        if (null !== XV && void 0 !== XV) {
          if ("object" !== typeof XV && "function" !== typeof XV) throw new TypeError("Object expected.");
          var tV, pV;
          if (PV) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            tV = XV[Symbol.asyncDispose]
          }
          if (void 0 === tV) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            tV = XV[Symbol.dispose], PV && (pV = tV)
          }
          if ("function" !== typeof tV) throw new TypeError("Object not disposable.");
          pV && (tV = function() {
            try {
              pV.call(this)
            } catch (VV) {
              return Promise.reject(VV)
            }
          }), VV.stack.push({
            value: XV,
            dispose: tV,
            async: PV
          })
        } else PV && VV.stack.push({
          async: !0
        });
        return XV
      },
      IV = function(VV) {
        return function(XV) {
          function PV(PV) {
            XV.error = XV.hasError ? new VV(PV, XV.error, "An error was suppressed during disposal.") : PV, XV.hasError = !0
          }
          var tV, pV = 0;
          return function VV() {
            for (; tV = XV.stack.pop();) try {
              if (!tV.async && 1 === pV) return pV = 0, XV.stack.push(tV), Promise.resolve().then(VV);
              if (tV.dispose) {
                var fV = tV.dispose.call(tV.value);
                if (tV.async) return pV |= 2, Promise.resolve(fV).then(VV, (function(XV) {
                  return PV(XV), VV()
                }))
              } else pV |= 1
            } catch (IV) {
              PV(IV)
            }
            if (1 === pV) return XV.hasError ? Promise.reject(XV.error) : Promise.resolve();
            if (XV.hasError) throw XV.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(VV, XV, PV) {
        var tV = new Error(PV);
        return tV.name = "SuppressedError", tV.error = VV, tV.suppressed = XV, tV
      });
    (0, tV.Hc)();
    let SV = -1 / 0,
      gV = -1 / 0,
      jV = null;
    "undefined" !== typeof FinalizationRegistry && (jV = new FinalizationRegistry((VV => {
      const XV = performance.now();
      "video" === VV.type ? (XV - SV >= 1e3 && (pV.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), SV = XV), "undefined" !== typeof VideoFrame && VV.data instanceof VideoFrame && VV.data.close()) : (XV - gV >= 1e3 && (pV.d._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), gV = XV), "undefined" !== typeof AudioData && VV.data instanceof AudioData && VV.data.close())
    })));
    class ZV {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const cV = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      bV = new Set(cV);
    class kV {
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
        return Math.trunc(tV.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(tV.u * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(VV, XV) {
        if (this._closed = !1, VV instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && VV instanceof SharedArrayBuffer || ArrayBuffer.isView(VV)) {
          if (!XV || "object" !== typeof XV) throw new TypeError("init must be an object.");
          if (void 0 === XV.format || !bV.has(XV.format)) throw new TypeError("init.format must be one of: " + cV.join(", "));
          if (!Number.isInteger(XV.codedWidth) || XV.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(XV.codedHeight) || XV.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== XV.rotation && ![0, 90, 180, 270].includes(XV.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== XV.flip && "boolean" !== typeof XV.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(XV.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== XV.duration && (!Number.isFinite(XV.duration) || XV.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== XV.layout) {
            if (!Array.isArray(XV.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const VV of XV.layout) {
              if (!VV || "object" !== typeof VV || Array.isArray(VV)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(VV.offset) || VV.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(VV.stride) || VV.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== XV.visibleRect && (0, tV.Dd)(XV.visibleRect, "init.visibleRect"), void 0 !== XV.displayWidth && (!Number.isInteger(XV.displayWidth) || XV.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== XV.displayHeight && (!Number.isInteger(XV.displayHeight) || XV.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== XV.displayWidth !== (void 0 !== XV.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = XV.format, this.rotation = XV.rotation ?? 0, this.flip = XV.flip ?? !1, this.timestamp = XV.timestamp, this.duration = XV.duration ?? 0;
          const PV = XV.layout ?? lV(XV.format, XV.codedWidth, XV.codedHeight);
          let pV = XV.colorSpace ?? null;
          null === pV && (pV = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: XV.visibleRect?.left ?? 0,
            top: XV.visibleRect?.top ?? 0,
            width: XV.visibleRect?.width ?? XV.codedWidth,
            height: XV.visibleRect?.height ?? XV.codedHeight
          }, void 0 !== XV.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? XV.displayWidth : XV.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? XV.displayHeight : XV.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = XV._doNotCopy ? (0, tV.Ad)(VV) : (0, tV.Ad)(VV).slice(), this._layout = PV, this.colorSpace = new eV(pV)
        } else if ("undefined" !== typeof VideoFrame && VV instanceof VideoFrame) {
          if (void 0 !== XV?.rotation && ![0, 90, 180, 270].includes(XV.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== XV?.flip && "boolean" !== typeof XV.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== XV?.timestamp && !Number.isFinite(XV?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== XV?.duration && (!Number.isFinite(XV.duration) || XV.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== XV?.visibleRect && (0, tV.Dd)(XV.visibleRect, "init.visibleRect"), this._data = VV, this._layout = null, this.format = VV.format, this.visibleRect = {
            left: VV.visibleRect?.x ?? 0,
            top: VV.visibleRect?.y ?? 0,
            width: VV.visibleRect?.width ?? VV.codedWidth,
            height: VV.visibleRect?.height ?? VV.codedHeight
          }, this.rotation = XV?.rotation ?? 0, this.flip = XV?.flip ?? !1, this.squarePixelWidth = VV.displayWidth, this.squarePixelHeight = VV.displayHeight, this.timestamp = XV?.timestamp ?? VV.timestamp / 1e6, this.duration = XV?.duration ?? (VV.duration ?? 0) / 1e6, this.colorSpace = new eV(VV.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && VV instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && VV instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && VV instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && VV instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && VV instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && VV instanceof OffscreenCanvas) {
          if (!XV || "object" !== typeof XV) throw new TypeError("init must be an object.");
          if (void 0 !== XV.rotation && ![0, 90, 180, 270].includes(XV.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== XV.flip && "boolean" !== typeof XV.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(XV.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== XV.duration && (!Number.isFinite(XV.duration) || XV.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== XV.visibleRect && (0, tV.Dd)(XV.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new kV(new VideoFrame(VV, {
            timestamp: Math.trunc(XV.timestamp * tV.u),
            duration: Math.trunc((XV.duration ?? 0) * tV.u) || void 0,
            visibleRect: XV.visibleRect && {
              x: XV.visibleRect.left,
              y: XV.visibleRect.top,
              width: XV.visibleRect.width,
              height: XV.visibleRect.height
            }
          }), XV);
          let PV = 0,
            pV = 0;
          if ("naturalWidth" in VV ? (PV = VV.naturalWidth, pV = VV.naturalHeight) : "videoWidth" in VV ? (PV = VV.videoWidth, pV = VV.videoHeight) : "width" in VV && (PV = Number(VV.width), pV = Number(VV.height)), !PV || !pV) throw new TypeError("Could not determine dimensions.");
          const fV = XV.visibleRect ?? {
              left: 0,
              top: 0,
              width: PV,
              height: pV
            },
            IV = new OffscreenCanvas(fV.width, fV.height),
            SV = IV.getContext("2d", {
              alpha: (0, tV.Nb)(),
              willReadFrequently: !0
            });
          if (!SV) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          SV.drawImage(VV, -fV.left, -fV.top), this._data = IV, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: fV.width,
            height: fV.height
          }, this.squarePixelWidth = fV.width, this.squarePixelHeight = fV.height, this.rotation = XV.rotation ?? 0, this.flip = XV.flip ?? !1, this.timestamp = XV.timestamp, this.duration = XV.duration ?? 0, this.colorSpace = new eV({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(VV instanceof ZV)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!XV || "object" !== typeof XV) throw new TypeError("init must be an object.");
          if (void 0 !== XV.rotation && ![0, 90, 180, 270].includes(XV.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== XV.flip && "boolean" !== typeof XV.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(XV.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== XV.duration && (!Number.isFinite(XV.duration) || XV.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = VV, VV._referenceCount++, this.format = VV.getFormat(), null !== this.format && !cV.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: VV.getCodedWidth(),
              height: VV.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = VV.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = VV.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = XV.rotation ?? 0, this.flip = XV.flip ?? !1, this.timestamp = XV.timestamp, this.duration = XV.duration ?? 0, this.colorSpace = VV.getColorSpace()
        }
        this.encodeOptions = XV?.encodeOptions ?? {}, this.pixelAspectRatio = (0, tV.pd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), jV?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, tV.K)(null !== this._data), this._data instanceof ZV ? new kV(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : sV(this._data) ? new kV(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, tV.K)(this._layout), new kV(this._data, {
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
        })) : new kV(this._data, {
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
        this._closed || (jV?.unregister(this), this._data instanceof ZV ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : sV(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (CV(VV), this._closed) throw new Error("VideoSample is closed.");
        if (null == (VV.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (sV(this._data)) return this._data.allocationSize(VV);
        return OV(this, VV).allocationSize
      }
      async copyTo(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, tV.Fb)(VV)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (CV(XV), this._closed) throw new Error("VideoSample is closed.");
        if (null == (XV.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, tV.K)(null !== this._data), sV(this._data)) return this._data.copyTo(VV, XV);
        if (XV.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(XV.format)) {
          if (!(this._data instanceof ZV)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const PV = this.toVideoFrame(),
              tV = await PV.copyTo(VV, XV);
            return PV.close(), tV
          } {
            const PV = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const tV = fV(PV, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, XV.colorSpace ?? "srgb"), !1);
              if (!(tV instanceof kV)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(tV.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${tV.format}' instead.`);
              return await tV.copyTo(VV, XV)
            } catch (bV) {
              PV.error = bV, PV.hasError = !0
            } finally {
              IV(PV)
            }
          }
        }
        const PV = OV(this, XV);
        (0, tV.K)(this.format);
        const pV = (0, tV.Ad)(VV);
        if (pV.byteLength < PV.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${PV.allocationSize}, Available: ${pV.byteLength}`);
        const SV = EV(this.format);
        let gV;
        if (this._data instanceof ZV) {
          let VV = this._data.getDataPlanes();
          if ((0, tV.cc)(VV) && (VV = await VV), !Array.isArray(VV) || VV.some((VV => !(VV.data instanceof Uint8Array) || !Number.isInteger(VV.stride) || VV.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          gV = VV
        } else if (this._data instanceof Uint8Array)(0, tV.K)(this._layout), (0, tV.K)(this._layout.length === SV.length), gV = this._layout.map(((VV, XV) => {
          const PV = Math.ceil(this.codedHeight / SV[XV].heightDivisor);
          return {
            data: this._data.subarray(VV.offset, VV.offset + VV.stride * PV),
            stride: VV.stride
          }
        }));
        else {
          const VV = this._data.getContext("2d");
          (0, tV.K)(VV);
          const XV = VV.getImageData(0, 0, this.codedWidth, this.codedHeight);
          gV = [{
            data: (0, tV.Ad)(XV.data),
            stride: 4 * this.codedWidth
          }]
        }
        const jV = [],
          cV = SV.length;
        for (let tV = 0; tV < cV; tV++) {
          const VV = PV.computedLayouts[tV],
            XV = gV[tV].stride,
            fV = gV[tV].data;
          let IV = VV.sourceTop * XV;
          IV += VV.sourceLeftBytes;
          let SV = VV.destinationOffset;
          const ZV = VV.sourceWidthBytes,
            cV = {
              offset: SV,
              stride: VV.destinationStride
            };
          for (let PV = 0; PV < VV.sourceHeight; PV++) {
            if (IV + ZV > fV.byteLength) throw new Error("Source buffer OOB read.");
            if (SV + ZV > pV.byteLength) throw new Error("Destination buffer OOB write.");
            const PV = fV.subarray(IV, IV + ZV);
            pV.set(PV, SV), IV += XV, SV += VV.destinationStride
          }
          jV.push(cV)
        }
        if (void 0 !== XV.format) {
          const VV = this.format.startsWith("RGB") !== XV.format.startsWith("RGB"),
            tV = this.format.includes("X") && XV.format.includes("A");
          if (VV || tV)
            for (let XV = 0; XV < PV.allocationSize; XV += 4) {
              if (VV) {
                const VV = pV[XV],
                  PV = pV[XV + 2];
                pV[XV] = PV, pV[XV + 2] = VV
              }
              tV && (pV[XV + 3] = 255)
            }
        }
        return jV
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, tV.K)(null !== this._data), this._data instanceof ZV) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const VV = this._data.getDataPlanes();
          if ((0, tV.cc)(VV)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const XV = VV.reduce(((VV, XV) => VV + XV.data.byteLength), 0),
            PV = new Uint8Array(XV);
          let pV = 0;
          const fV = [];
          for (const tV of VV) PV.set(tV.data, pV), fV.push(pV), pV += tV.data.byteLength;
          return new VideoFrame(PV, {
            format: this.format,
            layout: VV.map(((VV, XV) => ({
              offset: fV[XV],
              stride: VV.stride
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
        return sV(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, tV.K)(this._layout), new VideoFrame(this._data, {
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
      draw(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        let jV = 0,
          ZV = 0,
          cV = this.displayWidth,
          bV = this.displayHeight,
          kV = 0,
          LV = 0,
          TV = this.displayWidth,
          wV = this.displayHeight;
        if (void 0 !== fV ? (jV = XV, ZV = PV, cV = tV, bV = pV, kV = fV, LV = IV, void 0 !== SV ? (TV = SV, wV = gV) : (TV = cV, wV = bV)) : (kV = XV, LV = PV, void 0 !== tV && (TV = tV, wV = pV)), !("undefined" !== typeof CanvasRenderingContext2D && VV instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && VV instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(jV)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(ZV)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(cV) || cV < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(bV) || bV < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(kV)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(LV)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(TV) || TV < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(wV) || wV < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: jV,
          sy: ZV,
          sWidth: cV,
          sHeight: bV
        } = this._unmapSourceRegion(jV, ZV, cV, bV, this.rotation, this.flip));
        const nV = this.toCanvasImageSource();
        VV.save();
        const eV = kV + TV / 2,
          sV = LV + wV / 2;
        VV.translate(eV, sV), this.flip && VV.scale(-1, 1), VV.rotate(this.rotation * Math.PI / 180);
        const YV = this.rotation % 180 === 0 ? 1 : TV / wV;
        VV.scale(1 / YV, YV), VV.drawImage(nV, jV, ZV, cV, bV, -TV / 2, -wV / 2, TV, wV), VV.restore()
      }
      drawWithFit(VV, XV) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && VV instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && VV instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!XV || "object" !== typeof XV) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(XV.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== XV.rotation && ![0, 90, 180, 270].includes(XV.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== XV.flip && "boolean" !== typeof XV.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== XV.crop && UV(XV.crop, "options.");
        const PV = VV.canvas.width,
          tV = VV.canvas.height,
          pV = XV.rotation ?? this.rotation,
          fV = XV.flip ?? this.flip,
          [IV, SV] = pV % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let gV, jV, ZV, cV, bV = XV.crop;
        bV && (bV = YV(bV, IV, SV));
        const {
          sx: kV,
          sy: LV,
          sWidth: TV,
          sHeight: wV
        } = this._unmapSourceRegion(XV.crop?.left ?? 0, XV.crop?.top ?? 0, XV.crop?.width ?? IV, XV.crop?.height ?? SV, pV, fV);
        if ("fill" === XV.fit) gV = 0, jV = 0, ZV = PV, cV = tV;
        else {
          const [VV, pV] = XV.crop ? [XV.crop.width, XV.crop.height] : [IV, SV], fV = "contain" === XV.fit ? Math.min(PV / VV, tV / pV) : Math.max(PV / VV, tV / pV);
          ZV = VV * fV, cV = pV * fV, gV = (PV - ZV) / 2, jV = (tV - cV) / 2
        }
        VV.save();
        const nV = pV % 180 === 0 ? 1 : ZV / cV;
        VV.translate(PV / 2, tV / 2), fV && VV.scale(-1, 1), VV.rotate(pV * Math.PI / 180), VV.scale(1 / nV, nV), VV.translate(-PV / 2, -tV / 2), VV.drawImage(this.toCanvasImageSource(), kV, LV, TV, wV, gV, jV, ZV, cV), VV.restore()
      }
      _unmapSourceRegion(VV, XV, PV, tV, pV, fV) {
        if (fV) {
          VV = (pV % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - VV - PV
        }
        return 90 === pV ? [VV, XV, PV, tV] = [XV, this.squarePixelHeight - VV - PV, tV, PV] : 180 === pV ? [VV, XV] = [this.squarePixelWidth - VV - PV, this.squarePixelHeight - XV - tV] : 270 === pV && ([VV, XV, PV, tV] = [this.squarePixelWidth - XV - tV, VV, tV, PV]), {
          sx: VV,
          sy: XV,
          sWidth: PV,
          sHeight: tV
        }
      }
      _drawWithFitAndMipmapping(VV, XV, PV) {
        const tV = VV.width,
          pV = VV.height,
          [fV, IV] = PV.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          SV = PV.crop ? PV.crop.width : fV,
          gV = PV.crop ? PV.crop.height : IV;
        let jV = 0;
        2 * tV < SV && 2 * pV < gV && (jV = Math.floor(Math.log2(Math.min(SV / tV, gV / pV))));
        const ZV = tV * 2 ** jV,
          cV = pV * 2 ** jV,
          {
            canvas: bV,
            context: kV,
            isNew: LV
          } = jV > 0 ? nV(ZV, cV) : {
            canvas: VV,
            context: XV,
            isNew: PV.targetIsFresh
          };
        kV.imageSmoothingQuality = "high", PV.fillBlack ? (kV.fillStyle = "black", kV.fillRect(0, 0, ZV, cV)) : LV || kV.clearRect(0, 0, ZV, cV), this.drawWithFit(kV, {
          fit: PV.fit,
          rotation: PV.rotation,
          flip: PV.flip,
          crop: PV.crop
        }), kV.globalCompositeOperation = "copy";
        for (let TV = jV; TV > 1; TV--) {
          const VV = tV * 2 ** TV,
            XV = pV * 2 ** TV;
          kV.drawImage(bV, 0, 0, VV, XV, 0, 0, VV / 2, XV / 2)
        }
        kV.globalCompositeOperation = "source-over", jV > 0 && (XV.imageSmoothingQuality = "high", XV.globalCompositeOperation = "copy", XV.drawImage(bV, 0, 0, 2 * tV, 2 * pV, 0, 0, tV, pV), XV.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, tV.K)(null !== this._data), this._data instanceof ZV || this._data instanceof Uint8Array) {
          const VV = this.toVideoFrame();
          return queueMicrotask((() => VV.close())), VV
        }
        return this._data
      }
      async transform(VV) {
        if (!VV || "object" !== typeof VV) throw new TypeError("options must be an object.");
        if (void 0 !== VV.width && (!Number.isInteger(VV.width) || VV.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== VV.height && (!Number.isInteger(VV.height) || VV.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== VV.roundDimensionsTo && (!Number.isInteger(VV.roundDimensionsTo) || VV.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== VV.fit && !["fill", "contain", "cover"].includes(VV.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== VV.width && void 0 !== VV.height && void 0 === VV.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== VV.rotate && ![0, 90, 180, 270].includes(VV.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== VV.flip && "boolean" !== typeof VV.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== VV.crop && UV(VV.crop, "options."), void 0 !== VV.alpha && !["keep", "discard"].includes(VV.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: XV,
          flip: PV
        } = (0, tV.ib)(this.rotation, this.flip, VV.rotate ?? 0, VV.flip ?? !1), [pV, fV] = XV % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let IV = VV.crop;
        IV && (IV = YV(IV, pV, fV));
        const SV = IV ? IV.width : pV,
          gV = IV ? IV.height : fV,
          jV = SV / gV;
        let ZV, cV;
        void 0 !== VV.width && void 0 === VV.height ? (ZV = VV.width, cV = ZV / jV) : void 0 === VV.width && void 0 !== VV.height ? (cV = VV.height, ZV = cV * jV) : void 0 !== VV.width && void 0 !== VV.height ? (ZV = VV.width, cV = VV.height) : (ZV = SV, cV = gV), ZV = (0, tV.$c)(ZV, VV.roundDimensionsTo ?? 1), cV = (0, tV.$c)(cV, VV.roundDimensionsTo ?? 1);
        const bV = {
          width: ZV,
          height: cV,
          fit: VV.fit ?? "fill",
          rotation: XV,
          flip: PV,
          crop: IV ?? {
            left: 0,
            top: 0,
            width: pV,
            height: fV
          },
          alpha: VV.alpha ?? "keep"
        };
        for (const kV of LV) {
          let VV = kV(this, bV);
          if ((0, tV.cc)(VV) && (VV = await VV), null !== VV) return VV
        }
        const {
          canvas: TV,
          context: wV,
          isNew: eV
        } = nV(bV.width, bV.height);
        return this._drawWithFitAndMipmapping(TV, wV, {
          fit: bV.fit,
          rotation: bV.rotation,
          flip: bV.flip,
          crop: bV.crop,
          targetIsFresh: eV,
          fillBlack: "discard" === bV.alpha
        }), new kV(TV, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(VV) {
        if (![0, 90, 180, 270].includes(VV)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = VV
      }
      setFlip(VV) {
        if ("boolean" !== typeof VV) throw new TypeError("newFlip must be a boolean.");
        this.flip = VV
      }
      setTimestamp(VV) {
        if (!Number.isFinite(VV)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = VV
      }
      setDuration(VV) {
        if (!Number.isFinite(VV) || VV < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = VV
      }
      setEncodeOptions(VV) {
        if (!VV || "object" !== typeof VV) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = VV
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const LV = [],
      TV = [];
    let wV = 0;
    const nV = (VV, XV) => {
      for (const tV of TV)
        if (tV.canvas.width === VV && tV.canvas.height === XV) return tV.age = wV++, {
          canvas: tV.canvas,
          context: tV.context,
          isNew: !1
        };
      let PV;
      if ("undefined" !== typeof OffscreenCanvas) PV = new OffscreenCanvas(VV, XV);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        PV = document.createElement("canvas"), PV.width = VV, PV.height = XV
      }
      const pV = PV.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!pV) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return TV.length >= 3 && TV.splice((0, tV.E)(TV, (VV => VV.age)), 1), TV.push({
        canvas: PV,
        context: pV,
        age: wV++
      }), {
        canvas: PV,
        context: pV,
        isNew: !0
      }
    };
    class eV {
      constructor(VV) {
        if (void 0 !== VV) {
          if (!VV || "object" !== typeof VV) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const XV = Object.keys(tV.h);
          if (null != VV.primaries && !XV.includes(VV.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${XV.join(", ")}.`);
          const PV = Object.keys(tV.v);
          if (null != VV.transfer && !PV.includes(VV.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${PV.join(", ")}.`);
          const pV = Object.keys(tV.q);
          if (null != VV.matrix && !pV.includes(VV.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${pV.join(", ")}.`);
          if (null != VV.fullRange && "boolean" !== typeof VV.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = VV?.primaries ?? null, this.transfer = VV?.transfer ?? null, this.matrix = VV?.matrix ?? null, this.fullRange = VV?.fullRange ?? null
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
    const sV = VV => "undefined" !== typeof VideoFrame && VV instanceof VideoFrame,
      YV = (VV, XV, PV) => {
        const pV = Math.min(VV.left, XV),
          fV = Math.min(VV.top, PV),
          IV = Math.min(VV.width, XV - pV),
          SV = Math.min(VV.height, PV - fV);
        return (0, tV.K)(IV >= 0), (0, tV.K)(SV >= 0), {
          left: pV,
          top: fV,
          width: IV,
          height: SV
        }
      },
      UV = (VV, XV) => {
        if (!VV || "object" !== typeof VV) throw new TypeError(XV + "crop, when provided, must be an object.");
        if (!Number.isInteger(VV.left) || VV.left < 0) throw new TypeError(XV + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(VV.top) || VV.top < 0) throw new TypeError(XV + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(VV.width) || VV.width < 0) throw new TypeError(XV + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(VV.height) || VV.height < 0) throw new TypeError(XV + "crop.height must be a non-negative integer.")
      },
      CV = VV => {
        if (!VV || "object" !== typeof VV) throw new TypeError("options must be an object.");
        if (void 0 !== VV.colorSpace && !["display-p3", "srgb"].includes(VV.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== VV.format && "string" !== typeof VV.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== VV.layout) {
          if (!Array.isArray(VV.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const XV of VV.layout) {
            if (!XV || "object" !== typeof XV) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(XV.offset) || XV.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(XV.stride) || XV.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== VV.rect) {
          if (!VV.rect || "object" !== typeof VV.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== VV.rect.x && (!Number.isInteger(VV.rect.x) || VV.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== VV.rect.y && (!Number.isInteger(VV.rect.y) || VV.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== VV.rect.width && (!Number.isInteger(VV.rect.width) || VV.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== VV.rect.height && (!Number.isInteger(VV.rect.height) || VV.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      lV = (VV, XV, PV) => {
        const tV = EV(VV),
          pV = [];
        let fV = 0;
        for (const IV of tV) {
          const VV = Math.ceil(XV / IV.widthDivisor),
            tV = Math.ceil(PV / IV.heightDivisor),
            SV = VV * IV.sampleBytes,
            gV = SV * tV;
          pV.push({
            offset: fV,
            stride: SV
          }), fV += gV
        }
        return pV
      },
      EV = VV => {
        const XV = (VV, XV, PV, tV, pV) => {
          const fV = [{
            sampleBytes: VV,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: XV,
            widthDivisor: PV,
            heightDivisor: tV
          }, {
            sampleBytes: XV,
            widthDivisor: PV,
            heightDivisor: tV
          }];
          return pV && fV.push({
            sampleBytes: VV,
            widthDivisor: 1,
            heightDivisor: 1
          }), fV
        };
        switch (VV) {
          case "I420":
            return XV(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return XV(2, 2, 2, 2, !1);
          case "I420A":
            return XV(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return XV(2, 2, 2, 2, !0);
          case "I422":
            return XV(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return XV(2, 2, 2, 1, !1);
          case "I422A":
            return XV(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return XV(2, 2, 2, 1, !0);
          case "I444":
            return XV(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return XV(2, 2, 1, 1, !1);
          case "I444A":
            return XV(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return XV(2, 2, 1, 1, !0);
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
            (0, tV.I)(VV), (0, tV.K)(!1)
        }
      },
      OV = (VV, XV) => {
        const PV = {
            left: 0,
            top: 0,
            width: VV.codedWidth,
            height: VV.codedHeight
          },
          tV = XV.rect,
          pV = FV(PV, tV, VV.codedWidth, VV.codedHeight, VV.format),
          fV = XV.layout;
        let IV;
        if (XV.format && XV.format !== VV.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(XV.format)) throw new Error("NotSupportedError: Invalid destination format.");
          IV = XV.format
        } else IV = VV.format;
        return rV(pV, IV, fV)
      },
      FV = (VV, XV, PV, tV, pV) => {
        const fV = {
          ...VV
        };
        if (void 0 !== XV) {
          if (0 === XV.width || 0 === XV.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((XV.x || 0) + (XV.width || 0) > PV) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((XV.y || 0) + (XV.height || 0) > tV) throw new TypeError("visibleRect exceeds codedHeight.");
          fV.x = XV.x || 0, fV.y = XV.y || 0, fV.width = XV.width || 0, fV.height = XV.height || 0
        }
        if (!KV(pV, fV)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return fV
      },
      KV = (VV, XV) => {
        if (null === VV) return !0;
        const PV = EV(VV);
        for (let tV = 0; tV < PV.length; tV++) {
          const VV = PV[tV],
            pV = VV.widthDivisor,
            fV = VV.heightDivisor;
          if ((XV.x || 0) % pV !== 0) return !1;
          if ((XV.y || 0) % fV !== 0) return !1
        }
        return !0
      },
      rV = (VV, XV, PV) => {
        const tV = EV(XV),
          pV = tV.length;
        if (void 0 !== PV && PV.length !== pV) throw new TypeError(`Layout must have ${pV} planes.`);
        let fV = 0;
        const IV = [],
          SV = [];
        for (let gV = 0; gV < pV; gV++) {
          const XV = tV[gV],
            pV = XV.sampleBytes,
            jV = XV.widthDivisor,
            ZV = XV.heightDivisor,
            cV = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (cV.sourceTop = Math.ceil(Math.trunc(VV.y || 0) / ZV), cV.sourceHeight = Math.ceil(Math.trunc(VV.height || 0) / ZV), cV.sourceLeftBytes = Math.floor(Math.trunc(VV.x || 0) / jV) * pV, cV.sourceWidthBytes = Math.floor(Math.trunc(VV.width || 0) / jV) * pV, void 0 !== PV) {
            const VV = PV[gV];
            if (VV.stride < cV.sourceWidthBytes) throw new TypeError(`Stride for plane ${gV} is too small.`);
            cV.destinationOffset = VV.offset, cV.destinationStride = VV.stride
          } else cV.destinationOffset = fV, cV.destinationStride = cV.sourceWidthBytes;
          const bV = cV.destinationStride * cV.sourceHeight + cV.destinationOffset;
          if (bV > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          SV.push(bV), fV = Math.max(fV, bV);
          for (let VV = 0; VV < gV; VV++) {
            const XV = IV[VV];
            if (!(SV[gV] <= XV.destinationOffset || SV[VV] <= cV.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          IV.push(cV)
        }
        return {
          allocationSize: fV,
          computedLayouts: IV
        }
      },
      WV = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class dV {
      constructor() {
        this._referenceCount = 0
      }
    }
    class aV {
      get microsecondTimestamp() {
        return Math.trunc(tV.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(tV.u * this.duration)
      }
      constructor(VV) {
        if (this._closed = !1, DV(VV)) {
          if (null === VV.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = VV, this.format = VV.format, this.sampleRate = VV.sampleRate, this.numberOfFrames = VV.numberOfFrames, this.numberOfChannels = VV.numberOfChannels, this.timestamp = VV.timestamp / 1e6, this.duration = VV.numberOfFrames / VV.sampleRate
        } else if (VV instanceof dV) {
          if (this._data = VV, VV._referenceCount++, this.format = VV.getFormat(), !WV.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = VV.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = VV.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = VV.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = VV.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!VV || "object" !== typeof VV) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!WV.has(VV.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(VV.sampleRate) || VV.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(VV.numberOfChannels) || 0 === VV.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(VV?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const XV = VV.data.byteLength / (iV(VV.format) * VV.numberOfChannels);
          if (!Number.isInteger(XV)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let PV;
          if (this.format = VV.format, this.sampleRate = VV.sampleRate, this.numberOfFrames = XV, this.numberOfChannels = VV.numberOfChannels, this.timestamp = VV.timestamp, this.duration = XV / VV.sampleRate, VV.data instanceof ArrayBuffer) PV = new Uint8Array(VV.data);
          else {
            if (!ArrayBuffer.isView(VV.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            PV = new Uint8Array(VV.data.buffer, VV.data.byteOffset, VV.data.byteLength)
          }
          const tV = this.numberOfFrames * this.numberOfChannels * iV(this.format);
          if (PV.byteLength < tV) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = PV
        }
        jV?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(VV) {
        if (!VV || "object" !== typeof VV) throw new TypeError("options must be an object.");
        if (!Number.isInteger(VV.planeIndex) || VV.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== VV.format && !WV.has(VV.format)) throw new TypeError("Invalid format.");
        if (void 0 !== VV.frameOffset && (!Number.isInteger(VV.frameOffset) || VV.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== VV.frameCount && (!Number.isInteger(VV.frameCount) || VV.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const XV = VV.format ?? this.format,
          PV = VV.frameOffset ?? 0;
        if (PV >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const tV = void 0 !== VV.frameCount ? VV.frameCount : this.numberOfFrames - PV;
        if (tV > this.numberOfFrames - PV) throw new RangeError("frameCount out of range");
        const pV = iV(XV),
          fV = zV(XV);
        if (fV && VV.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!fV && 0 !== VV.planeIndex) throw new RangeError("planeIndex out of range");
        return (fV ? tV : tV * this.numberOfChannels) * pV
      }
      copyTo(VV, XV) {
        if (!(0, tV.Fb)(VV)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!XV || "object" !== typeof XV) throw new TypeError("options must be an object.");
        if (!Number.isInteger(XV.planeIndex) || XV.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== XV.format && !WV.has(XV.format)) throw new TypeError("Invalid format.");
        if (void 0 !== XV.frameOffset && (!Number.isInteger(XV.frameOffset) || XV.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== XV.frameCount && (!Number.isInteger(XV.frameCount) || XV.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: PV,
          frameCount: pV,
          frameOffset: fV
        } = XV;
        let {
          planeIndex: IV
        } = XV, SV = this.format;
        const gV = PV ?? this.format;
        if (!gV) throw new Error("Destination format not determined");
        const jV = this.numberOfFrames,
          ZV = this.numberOfChannels,
          cV = fV ?? 0;
        if (cV >= jV) throw new RangeError("frameOffset out of range");
        const bV = void 0 !== pV ? pV : jV - cV;
        if (bV > jV - cV) throw new RangeError("frameCount out of range");
        const kV = iV(gV),
          LV = zV(gV);
        if (LV && IV >= ZV) throw new RangeError("planeIndex out of range");
        if (!LV && 0 !== IV) throw new RangeError("planeIndex out of range");
        const TV = (LV ? bV : bV * ZV) * kV;
        if (VV.byteLength < TV) throw new RangeError("Destination buffer is too small");
        const wV = (0, tV.zd)(VV),
          nV = vV(gV);
        if (DV(this._data)) {
          if ((0, tV.ic)() && ZV > 2 && gV !== SV) return void QV(this._data, wV, SV, gV, ZV, IV, cV, bV);
          try {
            return void this._data.copyTo(VV, {
              planeIndex: IV,
              frameOffset: cV,
              frameCount: bV,
              format: gV
            })
          } catch (lV) {
            if ("f32-planar" === gV) throw lV;
            SV = "f32-planar"
          }
        }
        const eV = uV(SV),
          sV = iV(SV),
          YV = zV(SV);
        let UV;
        if (this._data instanceof dV) {
          const VV = VV => {
            const XV = this._data.getDataPlane(VV);
            if (!(XV instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const PV = jV * sV * (YV ? 1 : ZV);
            if (XV.byteLength !== PV) throw new TypeError(`Data plane ${VV} has invalid size. Expected exactly ${PV} bytes, got ${XV.byteLength} bytes.`);
            return XV
          };
          if (YV)
            if (LV) UV = VV(IV), IV = 0;
            else {
              UV = new Uint8Array(jV * sV * ZV);
              for (let XV = 0; XV < ZV; XV++) {
                const PV = VV(XV);
                UV.set(PV, XV * jV * sV)
              }
            }
          else UV = VV(0)
        } else if (this._data instanceof Uint8Array) UV = this._data;
        else if ((0, tV.K)("f32-planar" === SV), LV) UV = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: IV
        })), this._data.copyTo(UV, {
          format: "f32-planar",
          planeIndex: IV
        }), IV = 0;
        else {
          UV = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * ZV);
          for (let VV = 0; VV < ZV; VV++) this._data.copyTo(UV.subarray(VV * jV * sV, (VV + 1) * jV * sV), {
            format: "f32-planar",
            planeIndex: VV
          })
        }
        const CV = (0, tV.zd)(UV);
        for (let tV = 0; tV < bV; tV++)
          if (LV) {
            let VV;
            VV = YV ? (IV * jV + (tV + cV)) * sV : ((tV + cV) * ZV + IV) * sV;
            nV(wV, tV * kV, eV(CV, VV))
          } else
            for (let VV = 0; VV < ZV; VV++) {
              let XV;
              XV = YV ? (VV * jV + (tV + cV)) * sV : ((tV + cV) * ZV + VV) * sV;
              nV(wV, (tV * ZV + VV) * kV, eV(CV, XV))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof dV) {
          const VV = new aV(this._data);
          return VV.setTimestamp(this.timestamp), VV
        }
        if (DV(this._data)) {
          const VV = new aV(this._data.clone());
          return VV.setTimestamp(this.timestamp), VV
        }
        return new aV({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(VV) || VV < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(XV) || XV < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (VV > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (XV > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (XV < VV) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const PV = XV - VV,
          tV = iV(this.format);
        let pV;
        if (zV(this.format)) {
          const XV = PV * tV;
          if (pV = new Uint8Array(XV * this.numberOfChannels), PV > 0)
            for (let tV = 0; tV < this.numberOfChannels; tV++) this.copyTo(pV.subarray(tV * XV, (tV + 1) * XV), {
              planeIndex: tV,
              format: this.format,
              frameOffset: VV,
              frameCount: PV
            })
        } else pV = new Uint8Array(PV * this.numberOfChannels * tV), PV > 0 && this.copyTo(pV, {
          planeIndex: 0,
          format: this.format,
          frameOffset: VV,
          frameCount: PV
        });
        return new aV({
          data: pV,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + VV / this.sampleRate
        })
      }
      close() {
        this._closed || (jV?.unregister(this), this._data instanceof dV ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : DV(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof dV ? this._createAudioDataFromData() : DV(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (zV(this.format)) {
          const VV = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            XV = new ArrayBuffer(VV * this.numberOfChannels);
          for (let PV = 0; PV < this.numberOfChannels; PV++) this.copyTo(new Uint8Array(XV, PV * VV, VV), {
            planeIndex: PV,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: XV
          })
        } {
          const VV = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(VV, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: VV
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const VV = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          XV = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let PV = 0; PV < this.numberOfChannels; PV++) this.copyTo(XV, {
          planeIndex: PV,
          format: "f32-planar"
        }), VV.copyToChannel(XV, PV);
        return VV
      }
      setTimestamp(VV) {
        if (!Number.isFinite(VV)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = VV
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(VV, XV) {
        if (!(VV instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const PV = VV.numberOfChannels,
          tV = VV.sampleRate,
          pV = VV.length,
          fV = Math.floor(24e4 / PV);
        let IV = 0,
          SV = pV;
        for (; SV > 0;) {
          const pV = Math.min(fV, SV),
            gV = new Float32Array(PV * pV);
          for (let XV = 0; XV < PV; XV++) VV.copyFromChannel(gV.subarray(XV * pV, (XV + 1) * pV), XV, IV);
          yield new aV({
            format: "f32-planar",
            sampleRate: tV,
            numberOfFrames: pV,
            numberOfChannels: PV,
            timestamp: XV + IV / tV,
            data: gV
          }), IV += pV, SV -= pV
        }
      }
      static fromAudioBuffer(VV, XV) {
        if (!(VV instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const PV = VV.numberOfChannels,
          tV = VV.sampleRate,
          pV = VV.length,
          fV = Math.floor(24e4 / PV);
        let IV = 0,
          SV = pV;
        const gV = [];
        for (; SV > 0;) {
          const pV = Math.min(fV, SV),
            jV = new Float32Array(PV * pV);
          for (let XV = 0; XV < PV; XV++) VV.copyFromChannel(jV.subarray(XV * pV, (XV + 1) * pV), XV, IV);
          const ZV = new aV({
            format: "f32-planar",
            sampleRate: tV,
            numberOfFrames: pV,
            numberOfChannels: PV,
            timestamp: XV + IV / tV,
            data: jV
          });
          gV.push(ZV), IV += pV, SV -= pV
        }
        return gV
      }
    }
    const iV = VV => {
        switch (VV) {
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
      zV = VV => {
        switch (VV) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      uV = VV => {
        switch (VV) {
          case "u8":
          case "u8-planar":
            return (VV, XV) => (VV.getUint8(XV) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (VV, XV) => VV.getInt16(XV, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (VV, XV) => VV.getInt32(XV, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (VV, XV) => VV.getFloat32(XV, !0)
        }
      },
      vV = VV => {
        switch (VV) {
          case "u8":
          case "u8-planar":
            return (VV, XV, PV) => VV.setUint8(XV, (0, tV.Z)(Math.round(128 * PV) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (VV, XV, PV) => VV.setInt16(XV, (0, tV.Z)(Math.round(32768 * PV), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (VV, XV, PV) => VV.setInt32(XV, (0, tV.Z)(Math.round(2147483648 * PV), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (VV, XV, PV) => VV.setFloat32(XV, PV, !0)
        }
      },
      DV = VV => "undefined" !== typeof AudioData && VV instanceof AudioData,
      BV = VV => {
        switch (VV) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return VV
        }
      },
      QV = (VV, XV, PV, pV, fV, IV, SV, gV) => {
        const jV = uV(PV),
          ZV = vV(pV),
          cV = iV(PV),
          bV = iV(pV),
          kV = zV(PV);
        if (zV(pV))
          if (kV) {
            const pV = new ArrayBuffer(gV * cV),
              fV = (0, tV.zd)(pV);
            VV.copyTo(pV, {
              planeIndex: IV,
              frameOffset: SV,
              frameCount: gV,
              format: PV
            });
            for (let VV = 0; VV < gV; VV++) {
              ZV(XV, VV * bV, jV(fV, VV * cV))
            }
          } else {
            const pV = new ArrayBuffer(gV * fV * cV),
              kV = (0, tV.zd)(pV);
            VV.copyTo(pV, {
              planeIndex: 0,
              frameOffset: SV,
              frameCount: gV,
              format: PV
            });
            for (let VV = 0; VV < gV; VV++) {
              ZV(XV, VV * bV, jV(kV, (VV * fV + IV) * cV))
            }
          }
        else if (kV) {
          const pV = new ArrayBuffer(gV * cV),
            IV = (0, tV.zd)(pV);
          for (let tV = 0; tV < fV; tV++) {
            VV.copyTo(pV, {
              planeIndex: tV,
              frameOffset: SV,
              frameCount: gV,
              format: PV
            });
            for (let VV = 0; VV < gV; VV++) {
              ZV(XV, (VV * fV + tV) * bV, jV(IV, VV * cV))
            }
          }
        } else {
          const pV = new ArrayBuffer(gV * fV * cV),
            IV = (0, tV.zd)(pV);
          VV.copyTo(pV, {
            planeIndex: 0,
            frameOffset: SV,
            frameCount: gV,
            format: PV
          });
          for (let VV = 0; VV < gV; VV++)
            for (let PV = 0; PV < fV; PV++) {
              const tV = VV * fV + PV;
              ZV(XV, tV * bV, jV(IV, tV * cV))
            }
        }
      },
      oV = (VV, XV) => {
        const PV = VV.allocationSize({
            format: XV,
            planeIndex: 0
          }),
          tV = new ArrayBuffer(PV);
        return VV.copyTo(tV, {
          format: XV,
          planeIndex: 0
        }), new aV({
          data: tV,
          format: XV,
          numberOfChannels: VV.numberOfChannels,
          sampleRate: VV.sampleRate,
          timestamp: VV.timestamp,
          duration: VV.duration
        })
      }
  },
  42942: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV,
      c: () => jV,
      g: () => fV,
      j: () => gV
    });
    const tV = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      pV = /^WEBVTT(.|\n)*?\n{2}/,
      fV = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class IV {
      constructor(VV) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = VV
      }
      parse(VV) {
        let XV;
        if (VV = VV.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), tV.lastIndex = 0, !this.preambleText) {
          if (!pV.test(VV)) throw new Error("WebVTT preamble incorrect.");
          XV = tV.exec(VV);
          const PV = VV.slice(0, XV?.index ?? VV.length).trimEnd();
          if (!PV) throw new Error("No WebVTT preamble provided.");
          this.preambleText = PV, XV && (VV = VV.slice(XV.index), tV.lastIndex = 0)
        }
        for (; XV = tV.exec(VV);) {
          const PV = VV.slice(0, XV.index),
            pV = XV[1],
            fV = XV.index + XV[0].length,
            IV = VV.indexOf("\n", fV) + 1,
            SV = VV.slice(fV, IV).trim();
          let jV = VV.indexOf("\n\n", fV); - 1 === jV && (jV = VV.length);
          const ZV = gV(XV[2]),
            cV = gV(XV[3]) - ZV,
            bV = VV.slice(IV, jV).trim();
          VV = VV.slice(jV).trimStart(), tV.lastIndex = 0;
          const kV = {
              timestamp: ZV / 1e3,
              duration: cV / 1e3,
              text: bV,
              identifier: pV,
              settings: SV,
              notes: PV
            },
            LV = {};
          this.preambleEmitted || (LV.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(kV, LV)
        }
      }
    }
    const SV = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      gV = VV => {
        const XV = SV.exec(VV);
        if (!XV) throw new Error("Expected match.");
        return 36e5 * Number(XV[1] || "0") + 6e4 * Number(XV[2]) + 1e3 * Number(XV[3]) + Number(XV[4])
      },
      jV = VV => {
        const XV = Math.floor(VV / 36e5),
          PV = Math.floor(VV % 36e5 / 6e4),
          tV = Math.floor(VV % 6e4 / 1e3),
          pV = VV % 1e3;
        return XV.toString().padStart(2, "0") + ":" + PV.toString().padStart(2, "0") + ":" + tV.toString().padStart(2, "0") + "." + pV.toString().padStart(3, "0")
      }
  },
  42950: (VV, XV, PV) => {
    var tV;
    PV.d(XV, {
      b: () => jV,
      d: () => ZV,
      e: () => bV,
      f: () => IV
    });
    var pV = PV(42957),
      fV = PV(42897);
    "undefined" !== typeof(tV || (tV = PV.t(pV, 2))) && (tV || (tV = PV.t(pV, 2)));
    class IV extends fV.k {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(VV) {
        !1 !== this._monotonicity && (this._monotonicity = VV)
      }
      _dispatchWrite(VV, XV) {
        this.onwrite?.(VV, XV), this._emit("write", {
          start: VV,
          end: XV
        })
      }
      slice(VV) {
        if (!Number.isInteger(VV) || VV < 0) throw new TypeError("offset must be a non-negative integer.");
        return new cV(this, VV)
      }
    }
    const SV = 65536,
      gV = 2 ** 32;
    class jV extends IV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !VV || "object" !== typeof VV) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== VV.onFinalize && "function" !== typeof VV.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = VV, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(SV, {
            maxByteLength: gV
          })
        } catch {
          this._buffer = new ArrayBuffer(SV), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(SV);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(VV) {
        let XV = this._buffer.byteLength;
        for (; XV < VV;) XV *= 2;
        if (XV !== this._buffer.byteLength) {
          if (XV > gV) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(XV);
          else {
            const VV = new ArrayBuffer(XV),
              PV = new Uint8Array(VV);
            PV.set(this._bytes, 0), this._buffer = VV, this._bytes = PV
          }
        }
      }
      _start() {}
      _write(VV, XV) {
        this._ensureSize(XV + VV.byteLength), this._bytes.set(VV, XV), this._maxPos = Math.max(this._maxPos, XV + VV.byteLength), this._dispatchWrite(XV, XV + VV.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(VV, XV) {
        return this._bytes.slice(VV, XV)
      }
    }
    class ZV extends IV {
      _start() {}
      _write(VV, XV) {
        this._dispatchWrite(XV, XV + VV.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class cV extends IV {
      constructor(VV, XV) {
        super(), this._baseTarget = VV, this._offset = XV
      }
      _start() {}
      _write(VV, XV) {
        this._baseTarget._write(VV, this._offset + XV), this._dispatchWrite(XV, XV + VV.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(VV) {
        super._setMonotonicity(VV), this._baseTarget._setMonotonicity(VV)
      }
    }
    class bV {
      constructor(VV, XV) {
        if (this.rootPath = VV, this.getTarget = XV, "string" !== typeof VV) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof XV) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42935: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV
    });
    const tV = "Mediabunny v1.61.3"
  },
  42946: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(42897);
    class pV {
      constructor(VV, XV) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, VV._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = VV, VV._setMonotonicity(XV), VV._writerAcquired = !0
      }
      start() {
        (0, tV.K)(!this.started), this.target._start(), this.started = !0
      }
      write(VV) {
        (0, tV.K)(this.started && !this.finalized), this.maybeTrackWrites(VV), this.target._write(VV, this.pos), this.pos += VV.byteLength
      }
      seek(VV) {
        this.pos = VV
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, tV.K)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, tV.K)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(VV) {
        if (!this.trackedWrites) return;
        let XV = this.getPos();
        if (XV < this.trackedStart) {
          if (XV + VV.byteLength <= this.trackedStart) return;
          VV = VV.subarray(this.trackedStart - XV), XV = 0
        }
        const PV = XV + VV.byteLength - this.trackedStart;
        let tV = this.trackedWrites.byteLength;
        for (; tV < PV;) tV *= 2;
        if (tV !== this.trackedWrites.byteLength) {
          const VV = new Uint8Array(tV);
          VV.set(this.trackedWrites, 0), this.trackedWrites = VV
        }
        this.trackedWrites.set(VV, XV - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, XV + VV.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const VV = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, VV
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);