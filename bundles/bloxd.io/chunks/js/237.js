/*! For license information please see rsoc6a.237.76dc3c4f.chunk.js.LICENSE.txt */
export const id = 237;
export const ids = [237];
export const modules = {
  41419: (XX, RX, CX) => {
    function fX() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function aX(XX) {
      return XX instanceof Uint8Array && (!fX() || !Buffer.isBuffer(XX))
    }

    function nX(XX) {
      return XX instanceof ArrayBuffer
    }

    function AX(XX) {
      return !!fX() && Buffer.isBuffer(XX)
    }
    var oX = CX(41421).e,
      iX = CX(41426).b,
      LX = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    RX.c = function(XX) {
      if (!aX(XX) && !nX(XX) && !AX(XX)) throw new TypeError(LX);
      var RX = !1,
        CX = !1;
      aX(XX) ? RX = !0 : nX(XX) && (CX = !0, XX = new Uint8Array(XX));
      var fX, oX, cX, dX = new iX(XX),
        hX = dX.maxCompressedLength();
      if (RX ? (fX = new Uint8Array(hX), cX = dX.compressToBuffer(fX)) : CX ? (fX = new ArrayBuffer(hX), oX = new Uint8Array(fX), cX = dX.compressToBuffer(oX)) : (fX = Buffer.alloc(hX), cX = dX.compressToBuffer(fX)), !fX.slice) {
        var PX = new Uint8Array(Array.prototype.slice.call(fX, 0, cX));
        if (RX) return PX;
        if (CX) return PX.buffer;
        throw new Error("Not implemented")
      }
      return fX.slice(0, cX)
    }
  },
  41426: (XX, RX) => {
    var CX = new Array(15);

    function fX(XX, RX) {
      return 506832829 * XX >>> RX
    }

    function aX(XX, RX) {
      return XX[RX] + (XX[RX + 1] << 8) + (XX[RX + 2] << 16) + (XX[RX + 3] << 24)
    }

    function nX(XX, RX, CX) {
      return XX[RX] === XX[CX] && XX[RX + 1] === XX[CX + 1] && XX[RX + 2] === XX[CX + 2] && XX[RX + 3] === XX[CX + 3]
    }

    function AX(XX, RX, CX, fX, aX) {
      return CX <= 60 ? (fX[aX] = CX - 1 << 2, aX += 1) : CX < 256 ? (fX[aX] = 240, fX[aX + 1] = CX - 1, aX += 2) : (fX[aX] = 244, fX[aX + 1] = CX - 1 & 255, fX[aX + 2] = CX - 1 >>> 8, aX += 3),
        function(XX, RX, CX, fX, aX) {
          var nX;
          for (nX = 0; nX < aX; nX++) CX[fX + nX] = XX[RX + nX]
        }(XX, RX, fX, aX, CX), aX + CX
    }

    function oX(XX, RX, CX, fX) {
      return fX < 12 && CX < 2048 ? (XX[RX] = 1 + (fX - 4 << 2) + (CX >>> 8 << 5), XX[RX + 1] = 255 & CX, RX + 2) : (XX[RX] = 2 + (fX - 1 << 2), XX[RX + 1] = 255 & CX, XX[RX + 2] = CX >>> 8, RX + 3)
    }

    function iX(XX, RX, CX, fX) {
      for (; fX >= 68;) RX = oX(XX, RX, CX, 64), fX -= 64;
      return fX > 64 && (RX = oX(XX, RX, CX, 60), fX -= 60), oX(XX, RX, CX, fX)
    }

    function LX(XX, RX, oX, LX, cX) {
      for (var dX = 1; 1 << dX <= oX && dX <= 14;) dX += 1;
      var hX = 32 - (dX -= 1);
      "undefined" === typeof CX[dX] && (CX[dX] = new Uint16Array(1 << dX));
      var PX, GX = CX[dX];
      for (PX = 0; PX < GX.length; PX++) GX[PX] = 0;
      var NX, eX, bX, QX, TX, uX, jX, SX, zX, WX, ZX = RX + oX,
        JX = RX,
        pX = RX,
        BX = !0;
      if (oX >= 15)
        for (NX = ZX - 15, bX = fX(aX(XX, RX += 1), hX); BX;) {
          uX = 32, QX = RX;
          do {
            if (eX = bX, jX = uX >>> 5, uX += 1, QX = (RX = QX) + jX, RX > NX) {
              BX = !1;
              break
            }
            bX = fX(aX(XX, QX), hX), TX = JX + GX[eX], GX[eX] = RX - JX
          } while (!nX(XX, RX, TX));
          if (!BX) break;
          cX = AX(XX, pX, RX - pX, LX, cX);
          do {
            for (SX = RX, zX = 4; RX + zX < ZX && XX[RX + zX] === XX[TX + zX];) zX += 1;
            if (RX += zX, cX = iX(LX, cX, SX - TX, zX), pX = RX, RX >= NX) {
              BX = !1;
              break
            }
            GX[fX(aX(XX, RX - 1), hX)] = RX - 1 - JX, TX = JX + GX[WX = fX(aX(XX, RX), hX)], GX[WX] = RX - JX
          } while (nX(XX, RX, TX));
          if (!BX) break;
          bX = fX(aX(XX, RX += 1), hX)
        }
      return pX < ZX && (cX = AX(XX, pX, ZX - pX, LX, cX)), cX
    }

    function cX(XX) {
      this.array = XX
    }
    cX.prototype.maxCompressedLength = function() {
      var XX = this.array.length;
      return 32 + XX + Math.floor(XX / 6)
    }, cX.prototype.compressToBuffer = function(XX) {
      var RX, CX = this.array,
        fX = CX.length,
        aX = 0,
        nX = 0;
      for (nX = function(XX, RX, CX) {
          do {
            RX[CX] = 127 & XX, (XX >>>= 7) > 0 && (RX[CX] += 128), CX += 1
          } while (XX > 0);
          return CX
        }(fX, XX, nX); aX < fX;) nX = LX(CX, aX, RX = Math.min(fX - aX, 65536), XX, nX), aX += RX;
      return nX
    }, RX.b = cX
  },
  41421: (XX, RX) => {
    var CX = [0, 255, 65535, 16777215, 4294967295];

    function fX(XX, RX, CX, fX, aX) {
      var nX;
      for (nX = 0; nX < aX; nX++) CX[fX + nX] = XX[RX + nX]
    }

    function aX(XX, RX, CX, fX) {
      var aX;
      for (aX = 0; aX < fX; aX++) XX[RX + aX] = XX[RX - CX + aX]
    }

    function nX(XX) {
      this.array = XX, this.pos = 0
    }
    nX.prototype.readUncompressedLength = function() {
      for (var XX, RX, CX = 0, fX = 0; fX < 32 && this.pos < this.array.length;) {
        if (XX = this.array[this.pos], this.pos += 1, (RX = 127 & XX) << fX >>> fX !== RX) return -1;
        if (CX |= RX << fX, XX < 128) return CX;
        fX += 7
      }
      return -1
    }, nX.prototype.uncompressToBuffer = function(XX) {
      for (var RX, nX, AX, oX, iX = this.array, LX = iX.length, cX = this.pos, dX = 0; cX < iX.length;)
        if (RX = iX[cX], cX += 1, 0 === (3 & RX)) {
          if ((nX = 1 + (RX >>> 2)) > 60) {
            if (cX + 3 >= LX) return !1;
            AX = nX - 60, nX = 1 + ((nX = iX[cX] + (iX[cX + 1] << 8) + (iX[cX + 2] << 16) + (iX[cX + 3] << 24)) & CX[AX]), cX += AX
          }
          if (cX + nX > LX) return !1;
          fX(iX, cX, XX, dX, nX), cX += nX, dX += nX
        } else {
          switch (3 & RX) {
            case 1:
              nX = 4 + (RX >>> 2 & 7), oX = iX[cX] + (RX >>> 5 << 8), cX += 1;
              break;
            case 2:
              if (cX + 1 >= LX) return !1;
              nX = 1 + (RX >>> 2), oX = iX[cX] + (iX[cX + 1] << 8), cX += 2;
              break;
            case 3:
              if (cX + 3 >= LX) return !1;
              nX = 1 + (RX >>> 2), oX = iX[cX] + (iX[cX + 1] << 8) + (iX[cX + 2] << 16) + (iX[cX + 3] << 24), cX += 4
          }
          if (0 === oX || oX > dX) return !1;
          aX(XX, dX, oX, nX), dX += nX
        } return !0
    }, RX.e = nX
  },
  37540: XX => {
    XX.exports = function(XX, RX, CX, fX) {
      var aX = self || window;
      try {
        try {
          var nX;
          try {
            nX = new aX.Blob([XX])
          } catch (LX) {
            (nX = new(aX.BlobBuilder || aX.WebKitBlobBuilder || aX.MozBlobBuilder || aX.MSBlobBuilder)).append(XX), nX = nX.getBlob()
          }
          var AX = aX.URL || aX.webkitURL,
            oX = AX.createObjectURL(nX),
            iX = new aX[RX](oX, CX);
          return AX.revokeObjectURL(oX), iX
        } catch (LX) {
          return new aX[RX]("data:application/javascript,".concat(encodeURIComponent(XX)), CX)
        }
      } catch (LX) {
        if (!fX) throw Error("Inline worker is not supported");
        return new aX[RX](fX, CX)
      }
    }
  },
  41534: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      i: () => aX,
      j: () => LX,
      l: () => PX,
      o: () => AX,
      s: () => GX
    });
    var fX = CX(41543);
    const aX = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      nX = [-1, 1, 2, 3, 4, 5, 6, 8],
      AX = XX => {
        if (!XX || XX.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const RX = new fX.d(XX),
          CX = oX(RX),
          {
            frequencyIndex: aX,
            sampleRate: AX
          } = iX(RX),
          LX = RX.readBits(4);
        let cX = null;
        LX >= 1 && LX <= 7 && (cX = nX[LX]);
        let dX = CX,
          hX = !1,
          PX = AX;
        if (5 === CX || 29 === CX) hX = 29 === CX, PX = iX(RX).sampleRate, dX = oX(RX), 22 === dX && RX.skipBits(4);
        else
          for (; RX.getBitsLeft() > 15;) {
            const XX = RX.pos;
            if (695 === RX.readBits(11)) {
              5 === oX(RX) && RX.readBits(1) && (PX = iX(RX).sampleRate, RX.getBitsLeft() > 11 && 1352 === RX.readBits(11) && (hX = !!RX.readBits(1)));
              break
            }
            RX.pos = XX + 1
          }
        return null !== cX && cX > 1 && (hX = !1), {
          objectType: CX,
          coreObjectType: dX,
          frequencyIndex: aX,
          channelConfiguration: LX,
          outputSampleRate: PX,
          outputNumberOfChannels: hX && 1 === cX ? 2 : cX
        }
      },
      oX = XX => {
        const RX = XX.readBits(5);
        return 31 === RX ? 32 + XX.readBits(6) : RX
      },
      iX = XX => {
        const RX = XX.readBits(4);
        return 15 === RX ? {
          frequencyIndex: RX,
          sampleRate: XX.readBits(24)
        } : {
          frequencyIndex: RX,
          sampleRate: RX < aX.length ? aX[RX] : null
        }
      },
      LX = XX => {
        const RX = 5 === XX.objectType || 29 === XX.objectType,
          CX = 29 === XX.objectType,
          aX = RX ? XX.outputSampleRate / 2 : XX.outputSampleRate,
          AX = CX ? 1 : XX.outputNumberOfChannels,
          oX = nX.indexOf(AX);
        if (-1 === oX) throw new TypeError(`Unsupported number of channels: ${XX.outputNumberOfChannels}`);
        let iX = 16;
        XX.objectType >= 32 && (iX += 6), 15 === hX(aX) && (iX += 24), RX && (iX += 9, 15 === hX(XX.outputSampleRate) && (iX += 24));
        const LX = Math.ceil(iX / 8),
          PX = new Uint8Array(LX),
          GX = new fX.d(PX);
        return cX(GX, XX.objectType), dX(GX, aX), GX.writeBits(4, oX), RX && (dX(GX, XX.outputSampleRate), cX(GX, 2)), GX.writeBits(3, 0), PX
      },
      cX = (XX, RX) => {
        RX < 32 ? XX.writeBits(5, RX) : (XX.writeBits(5, 31), XX.writeBits(6, RX - 32))
      },
      dX = (XX, RX) => {
        const CX = hX(RX);
        XX.writeBits(4, CX), 15 === CX && XX.writeBits(24, RX)
      },
      hX = XX => {
        const RX = aX.indexOf(XX);
        return -1 === RX ? 15 : RX
      },
      PX = XX => {
        const RX = new Uint8Array(7),
          CX = new fX.d(RX),
          {
            coreObjectType: aX,
            frequencyIndex: nX,
            channelConfiguration: AX
          } = XX,
          oX = aX - 1;
        return CX.writeBits(12, 4095), CX.writeBits(1, 0), CX.writeBits(2, 0), CX.writeBits(1, 1), CX.writeBits(2, oX), CX.writeBits(4, nX), CX.writeBits(1, 0), CX.writeBits(3, AX), CX.writeBits(1, 0), CX.writeBits(1, 0), CX.writeBits(1, 0), CX.writeBits(1, 0), CX.skipBits(13), CX.writeBits(11, 2047), CX.writeBits(2, 0), {
          header: RX,
          bitstream: CX
        }
      },
      GX = (XX, RX) => {
        XX.pos = 30, XX.writeBits(13, RX)
      }
  },
  41543: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX
    });
    class fX {
      constructor(XX) {
        this.bytes = XX, this.pos = 0
      }
      seekToByte(XX) {
        this.pos = 8 * XX
      }
      readBit() {
        const XX = Math.floor(this.pos / 8),
          RX = this.bytes[XX] ?? 0,
          CX = 7 - (7 & this.pos),
          fX = (RX & 1 << CX) >> CX;
        return this.pos++, fX
      }
      readBits(XX) {
        if (1 === XX) return this.readBit();
        let RX = 0;
        for (let CX = 0; CX < XX; CX++) RX <<= 1, RX |= this.readBit();
        return RX
      }
      writeBits(XX, RX) {
        const CX = this.pos + XX;
        for (let fX = this.pos; fX < CX; fX++) {
          const XX = Math.floor(fX / 8);
          let aX = this.bytes[XX];
          const nX = 7 - (7 & fX);
          aX &= ~(1 << nX), aX |= (RX & 1 << CX - fX - 1) >> CX - fX - 1 << nX, this.bytes[XX] = aX
        }
        this.pos = CX
      }
      copyBits(XX, RX) {
        let CX = 0;
        for (; CX < XX - 7; CX += 8) this.writeBits(8, RX.readBits(8));
        const fX = XX - CX;
        fX > 0 && this.writeBits(fX, RX.readBits(fX))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const XX = this.pos / 8,
          RX = this.bytes[XX] ?? 0;
        return this.pos += 8, RX
      }
      skipBits(XX) {
        this.pos += XX
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const XX = new fX(this.bytes);
        return XX.pos = this.pos, XX
      }
    }
  },
  41557: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => rX,
      h: () => iX,
      l: () => XR,
      m: () => gX,
      p: () => LX,
      r: () => DX,
      t: () => GR,
      v: () => bX,
      w: () => QX,
      z: () => EX,
      B: () => jX,
      E: () => mX,
      F: () => OX,
      K: () => YX,
      J: () => TX,
      N: () => pX,
      P: () => GX,
      T: () => JX,
      W: () => qX,
      Y: () => hX,
      $: () => PX,
      cb: () => tX,
      db: () => dR,
      fb: () => CR,
      hb: () => sX,
      ib: () => IX,
      mb: () => HX,
      nb: () => uX,
      ob: () => kX
    });
    var fX = CX(41551),
      aX = CX(41516),
      nX = CX(41565);
    const AX = [48e3, 44100, 32e3],
      oX = [24e3, 22050, 16e3];
    var iX, LX, cX = CX(41543),
      dX = CX(41568);
    ! function(XX) {
      XX[XX.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", XX[XX.SLICE_DPA = 2] = "SLICE_DPA", XX[XX.SLICE_DPB = 3] = "SLICE_DPB", XX[XX.SLICE_DPC = 4] = "SLICE_DPC", XX[XX.IDR = 5] = "IDR", XX[XX.SEI = 6] = "SEI", XX[XX.SPS = 7] = "SPS", XX[XX.PPS = 8] = "PPS", XX[XX.AUD = 9] = "AUD", XX[XX.SPS_EXT = 13] = "SPS_EXT"
    }(iX || (iX = {})),
    function(XX) {
      XX[XX.RASL_N = 8] = "RASL_N", XX[XX.RASL_R = 9] = "RASL_R", XX[XX.BLA_W_LP = 16] = "BLA_W_LP", XX[XX.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", XX[XX.VPS_NUT = 32] = "VPS_NUT", XX[XX.SPS_NUT = 33] = "SPS_NUT", XX[XX.PPS_NUT = 34] = "PPS_NUT", XX[XX.AUD_NUT = 35] = "AUD_NUT", XX[XX.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", XX[XX.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(LX || (LX = {}));
    const hX = function*(XX) {
        let RX = 0,
          CX = -1;
        for (; RX < XX.length - 2;) {
          const fX = XX.indexOf(0, RX);
          if (-1 === fX || fX >= XX.length - 2) break;
          RX = fX;
          let aX = 0;
          RX + 3 < XX.length && 0 === XX[RX + 1] && 0 === XX[RX + 2] && 1 === XX[RX + 3] ? aX = 4 : 0 === XX[RX + 1] && 1 === XX[RX + 2] && (aX = 3), 0 !== aX ? (-1 !== CX && RX > CX && (yield {
            offset: CX,
            length: RX - CX
          }), CX = RX + aX, RX = CX) : RX++
        } - 1 !== CX && CX < XX.length && (yield {
          offset: CX,
          length: XX.length - CX
        })
      },
      PX = function*(XX, RX) {
        let CX = 0;
        const fX = new DataView(XX.buffer, XX.byteOffset, XX.byteLength);
        for (; CX + RX <= XX.length;) {
          let XX;
          1 === RX ? XX = fX.getUint8(CX) : 2 === RX ? XX = fX.getUint16(CX, !1) : 3 === RX ? XX = (0, aX.pb)(fX, CX, !1) : ((0, aX.M)(4 === RX), XX = fX.getUint32(CX, !1)), CX += RX, yield {
            offset: CX,
            length: XX
          }, CX += XX
        }
      },
      GX = XX => 31 & XX,
      NX = XX => {
        const RX = [],
          CX = XX.length;
        for (let fX = 0; fX < CX; fX++) fX + 2 < CX && 0 === XX[fX] && 0 === XX[fX + 1] && 3 === XX[fX + 2] ? (RX.push(0, 0), fX += 2) : RX.push(XX[fX]);
        return new Uint8Array(RX)
      },
      eX = new Uint8Array([0, 0, 0, 1]),
      bX = XX => {
        const RX = XX.reduce(((XX, RX) => XX + eX.byteLength + RX.byteLength), 0),
          CX = new Uint8Array(RX);
        let fX = 0;
        for (const aX of XX) CX.set(eX, fX), fX += eX.byteLength, CX.set(aX, fX), fX += aX.byteLength;
        return CX
      },
      QX = (XX, RX) => {
        const CX = XX.reduce(((XX, CX) => XX + RX + CX.byteLength), 0),
          fX = new Uint8Array(CX);
        let nX = 0;
        for (const AX of XX) {
          const XX = new DataView(fX.buffer, fX.byteOffset, fX.byteLength);
          switch (RX) {
            case 1:
              XX.setUint8(nX, AX.byteLength);
              break;
            case 2:
              XX.setUint16(nX, AX.byteLength, !1);
              break;
            case 3:
              (0, aX.fd)(XX, nX, AX.byteLength, !1);
              break;
            case 4:
              XX.setUint32(nX, AX.byteLength, !1)
          }
          nX += RX, fX.set(AX, nX), nX += AX.byteLength
        }
        return fX
      },
      TX = XX => {
        try {
          const RX = [],
            CX = [],
            fX = [];
          for (const aX of hX(XX)) {
            const nX = XX.subarray(aX.offset, aX.offset + aX.length),
              AX = GX(nX[0]);
            AX === iX.SPS ? RX.push(nX) : AX === iX.PPS ? CX.push(nX) : AX === iX.SPS_EXT && fX.push(nX)
          }
          if (0 === RX.length) return null;
          if (0 === CX.length) return null;
          const nX = RX[0],
            AX = zX(nX);
          (0, aX.M)(null !== AX);
          const oX = 100 === AX.profileIdc || 110 === AX.profileIdc || 122 === AX.profileIdc || 144 === AX.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: AX.profileIdc,
            profileCompatibility: AX.constraintFlags,
            avcLevelIndication: AX.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: RX,
            pictureParameterSets: CX,
            chromaFormat: oX ? AX.chromaFormatIdc : null,
            bitDepthLumaMinus8: oX ? AX.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: oX ? AX.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: oX ? fX : null
          }
        } catch (RX) {
          return nX.c._error("Error building AVC Decoder Configuration Record:", RX), null
        }
      },
      uX = XX => {
        const RX = [];
        RX.push(XX.configurationVersion), RX.push(XX.avcProfileIndication), RX.push(XX.profileCompatibility), RX.push(XX.avcLevelIndication), RX.push(252 | 3 & XX.lengthSizeMinusOne), RX.push(224 | 31 & XX.sequenceParameterSets.length);
        for (const CX of XX.sequenceParameterSets) {
          const XX = CX.byteLength;
          RX.push(XX >> 8), RX.push(255 & XX);
          for (let fX = 0; fX < XX; fX++) RX.push(CX[fX])
        }
        RX.push(XX.pictureParameterSets.length);
        for (const CX of XX.pictureParameterSets) {
          const XX = CX.byteLength;
          RX.push(XX >> 8), RX.push(255 & XX);
          for (let fX = 0; fX < XX; fX++) RX.push(CX[fX])
        }
        if ((100 === XX.avcProfileIndication || 110 === XX.avcProfileIndication || 122 === XX.avcProfileIndication || 144 === XX.avcProfileIndication) && null !== XX.chromaFormat) {
          (0, aX.M)(null !== XX.bitDepthLumaMinus8), (0, aX.M)(null !== XX.bitDepthChromaMinus8), (0, aX.M)(null !== XX.sequenceParameterSetExt), RX.push(252 | 3 & XX.chromaFormat), RX.push(248 | 7 & XX.bitDepthLumaMinus8), RX.push(248 | 7 & XX.bitDepthChromaMinus8), RX.push(XX.sequenceParameterSetExt.length);
          for (const CX of XX.sequenceParameterSetExt) {
            const XX = CX.byteLength;
            RX.push(XX >> 8), RX.push(255 & XX);
            for (let fX = 0; fX < XX; fX++) RX.push(CX[fX])
          }
        }
        return new Uint8Array(RX)
      },
      jX = XX => {
        try {
          const RX = (0, aX.qd)(XX);
          let CX = 0;
          const fX = RX.getUint8(CX++),
            nX = RX.getUint8(CX++),
            AX = RX.getUint8(CX++),
            oX = RX.getUint8(CX++),
            iX = 3 & RX.getUint8(CX++),
            LX = 31 & RX.getUint8(CX++),
            cX = [];
          for (let aX = 0; aX < LX; aX++) {
            const fX = RX.getUint16(CX, !1);
            CX += 2, cX.push(XX.subarray(CX, CX + fX)), CX += fX
          }
          const dX = RX.getUint8(CX++),
            hX = [];
          for (let aX = 0; aX < dX; aX++) {
            const fX = RX.getUint16(CX, !1);
            CX += 2, hX.push(XX.subarray(CX, CX + fX)), CX += fX
          }
          const PX = {
            configurationVersion: fX,
            avcProfileIndication: nX,
            profileCompatibility: AX,
            avcLevelIndication: oX,
            lengthSizeMinusOne: iX,
            sequenceParameterSets: cX,
            pictureParameterSets: hX,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === nX || 110 === nX || 122 === nX || 144 === nX) && CX + 4 <= XX.length) {
            const fX = 3 & RX.getUint8(CX++),
              aX = 7 & RX.getUint8(CX++),
              nX = 7 & RX.getUint8(CX++),
              AX = RX.getUint8(CX++);
            PX.chromaFormat = fX, PX.bitDepthLumaMinus8 = aX, PX.bitDepthChromaMinus8 = nX;
            const oX = [];
            for (let iX = 0; iX < AX; iX++) {
              const fX = RX.getUint16(CX, !1);
              CX += 2, oX.push(XX.subarray(CX, CX + fX)), CX += fX
            }
            PX.sequenceParameterSetExt = oX
          }
          return PX
        } catch (RX) {
          return nX.c._error("Error deserializing AVC Decoder Configuration Record:", RX), null
        }
      },
      SX = {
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
      zX = XX => {
        try {
          const RX = NX(XX),
            CX = new cX.d(RX);
          CX.skipBits(1), CX.skipBits(2);
          if (7 !== CX.readBits(5)) return null;
          const nX = CX.readAlignedByte(),
            AX = CX.readAlignedByte(),
            oX = CX.readAlignedByte();
          (0, aX.Gc)(CX);
          let iX = 1,
            LX = 0,
            dX = 0,
            hX = 0;
          if (100 === nX || 110 === nX || 122 === nX || 244 === nX || 44 === nX || 83 === nX || 86 === nX || 118 === nX || 128 === nX) {
            iX = (0, aX.Gc)(CX), 3 === iX && (hX = CX.readBits(1)), LX = (0, aX.Gc)(CX), dX = (0, aX.Gc)(CX), CX.skipBits(1);
            if (CX.readBits(1))
              for (let XX = 0; XX < (3 !== iX ? 8 : 12); XX++) {
                if (CX.readBits(1)) {
                  const RX = XX < 6 ? 16 : 64;
                  let fX = 8,
                    nX = 8;
                  for (let XX = 0; XX < RX; XX++) {
                    if (0 !== nX) {
                      nX = (fX + (0, aX.Jc)(CX) + 256) % 256
                    }
                    fX = 0 === nX ? fX : nX
                  }
                }
              }
          }(0, aX.Gc)(CX);
          const PX = (0, aX.Gc)(CX);
          if (0 === PX)(0, aX.Gc)(CX);
          else if (1 === PX) {
            CX.skipBits(1), (0, aX.Jc)(CX), (0, aX.Jc)(CX);
            const XX = (0, aX.Gc)(CX);
            for (let RX = 0; RX < XX; RX++)(0, aX.Jc)(CX)
          }(0, aX.Gc)(CX), CX.skipBits(1);
          const GX = (0, aX.Gc)(CX),
            eX = (0, aX.Gc)(CX),
            bX = 16 * (GX + 1),
            QX = 16 * (eX + 1);
          let TX = bX,
            uX = QX;
          const jX = CX.readBits(1);
          jX || CX.skipBits(1), CX.skipBits(1);
          if (CX.readBits(1)) {
            const XX = (0, aX.Gc)(CX),
              RX = (0, aX.Gc)(CX),
              fX = (0, aX.Gc)(CX),
              nX = (0, aX.Gc)(CX);
            let AX, oX;
            if (0 === (0 === hX ? iX : 0)) AX = 1, oX = 2 - jX;
            else {
              AX = 3 === iX ? 1 : 2, oX = (1 === iX ? 2 : 1) * (2 - jX)
            }
            TX -= AX * (XX + RX), uX -= oX * (fX + nX)
          }
          let zX = 2,
            ZX = 2,
            JX = 2,
            pX = 0,
            BX = {
              num: 1,
              den: 1
            },
            VX = null,
            MX = null,
            UX = null,
            FX = null;
          const xX = CX.pos;
          if (CX.readBits(1)) {
            if (CX.readBits(1)) {
              const XX = CX.readBits(8);
              if (255 === XX) BX = {
                num: CX.readBits(16),
                den: CX.readBits(16)
              };
              else {
                const RX = SX[XX];
                RX && (BX = RX)
              }
            }
            CX.readBits(1) && CX.skipBits(1);
            if (CX.readBits(1)) {
              CX.skipBits(3), pX = CX.readBits(1);
              CX.readBits(1) && (zX = CX.readBits(8), ZX = CX.readBits(8), JX = CX.readBits(8))
            }
            CX.readBits(1) && ((0, aX.Gc)(CX), (0, aX.Gc)(CX));
            CX.readBits(1) && (CX.skipBits(32), CX.skipBits(32), CX.skipBits(1));
            const XX = CX.readBits(1);
            XX && WX(CX);
            const RX = CX.readBits(1);
            RX && WX(CX), (XX || RX) && CX.skipBits(1), CX.skipBits(1), UX = CX.pos, FX = CX.readBits(1), FX && (CX.skipBits(1), (0, aX.Gc)(CX), (0, aX.Gc)(CX), (0, aX.Gc)(CX), (0, aX.Gc)(CX), VX = (0, aX.Gc)(CX), MX = (0, aX.Gc)(CX))
          }
          if (null === VX) {
            (0, aX.M)(null === MX);
            if (44 !== nX && 86 !== nX && 100 !== nX && 110 !== nX && 122 !== nX && 244 !== nX || !(16 & AX)) {
              const XX = GX + 1,
                RX = (2 - jX) * (eX + 1),
                CX = fX.e.find((XX => XX.level >= oX)) ?? (0, aX.dc)(fX.e),
                nX = Math.min(Math.floor(CX.maxDpbMbs / (XX * RX)), 16);
              VX = nX, MX = nX
            } else VX = 0, MX = 0
          }
          return (0, aX.M)(null !== MX), {
            emulationUnpreventedBytes: RX,
            profileIdc: nX,
            constraintFlags: AX,
            levelIdc: oX,
            frameMbsOnlyFlag: jX,
            chromaFormatIdc: iX,
            bitDepthLumaMinus8: LX,
            bitDepthChromaMinus8: dX,
            codedWidth: bX,
            codedHeight: QX,
            displayWidth: TX,
            displayHeight: uX,
            pixelAspectRatio: BX,
            colourPrimaries: zX,
            matrixCoefficients: JX,
            transferCharacteristics: ZX,
            fullRangeFlag: pX,
            numReorderFrames: VX,
            maxDecFrameBuffering: MX,
            vuiParametersFlagBitOffset: xX,
            bitstreamRestrictionFlagBitOffset: UX,
            bitstreamRestrictionFlag: FX
          }
        } catch (RX) {
          return nX.c._error("Error parsing AVC SPS:", RX), null
        }
      },
      WX = XX => {
        const RX = (0, aX.Gc)(XX);
        XX.skipBits(4), XX.skipBits(4);
        for (let CX = 0; CX <= RX; CX++)(0, aX.Gc)(XX), (0, aX.Gc)(XX), XX.skipBits(1);
        XX.skipBits(5), XX.skipBits(5), XX.skipBits(5), XX.skipBits(5)
      },
      ZX = (XX, RX) => {
        if (RX.description) {
          const CX = 3 & (0, aX.sd)(RX.description)[21];
          return PX(XX, CX + 1)
        }
        return hX(XX)
      },
      JX = XX => XX >> 1 & 63,
      pX = XX => {
        try {
          const RX = [],
            CX = [],
            fX = [],
            AX = [];
          for (const aX of hX(XX)) {
            const nX = XX.subarray(aX.offset, aX.offset + aX.length),
              oX = JX(nX[0]);
            oX === LX.VPS_NUT ? RX.push(nX) : oX === LX.SPS_NUT ? CX.push(nX) : oX === LX.PPS_NUT ? fX.push(nX) : oX !== LX.PREFIX_SEI_NUT && oX !== LX.SUFFIX_SEI_NUT || AX.push(nX)
          }
          if (0 === CX.length || 0 === fX.length) return null;
          const oX = (XX => {
            try {
              const RX = new cX.d(NX(XX));
              RX.skipBits(16), RX.readBits(4);
              const CX = RX.readBits(3),
                fX = RX.readBits(1),
                {
                  general_profile_space: nX,
                  general_tier_flag: AX,
                  general_profile_idc: oX,
                  general_profile_compatibility_flags: iX,
                  general_constraint_indicator_flags: LX,
                  general_level_idc: dX
                } = BX(RX, CX);
              (0, aX.Gc)(RX);
              const hX = (0, aX.Gc)(RX);
              let PX = 0;
              3 === hX && (PX = RX.readBits(1));
              const GX = (0, aX.Gc)(RX),
                eX = (0, aX.Gc)(RX);
              let bX = GX,
                QX = eX;
              if (RX.readBits(1)) {
                const XX = (0, aX.Gc)(RX),
                  CX = (0, aX.Gc)(RX),
                  fX = (0, aX.Gc)(RX),
                  nX = (0, aX.Gc)(RX);
                let AX = 1,
                  oX = 1;
                const iX = 0 === PX ? hX : 0;
                1 === iX ? (AX = 2, oX = 2) : 2 === iX && (AX = 2, oX = 1), bX -= (XX + CX) * AX, QX -= (fX + nX) * oX
              }
              const TX = (0, aX.Gc)(RX),
                uX = (0, aX.Gc)(RX);
              (0, aX.Gc)(RX);
              const jX = RX.readBits(1);
              let SX = 0;
              for (let XX = jX ? 0 : CX; XX <= CX; XX++)(0, aX.Gc)(RX), SX = (0, aX.Gc)(RX), (0, aX.Gc)(RX);
              (0, aX.Gc)(RX), (0, aX.Gc)(RX), (0, aX.Gc)(RX), (0, aX.Gc)(RX), (0, aX.Gc)(RX), (0, aX.Gc)(RX), RX.readBits(1) && RX.readBits(1) && VX(RX), RX.skipBits(1), RX.skipBits(1), RX.readBits(1) && (RX.skipBits(4), RX.skipBits(4), (0, aX.Gc)(RX), (0, aX.Gc)(RX), RX.skipBits(1));
              const zX = (0, aX.Gc)(RX);
              if (MX(RX, zX), RX.readBits(1)) {
                const XX = (0, aX.Gc)(RX);
                for (let CX = 0; CX < XX; CX++)(0, aX.Gc)(RX), RX.skipBits(1)
              }
              RX.skipBits(1), RX.skipBits(1);
              let WX = 2,
                ZX = 2,
                JX = 2,
                pX = 0,
                UX = 0,
                xX = {
                  num: 1,
                  den: 1
                };
              if (RX.readBits(1)) {
                const XX = FX(RX, CX);
                xX = XX.pixelAspectRatio, WX = XX.colourPrimaries, ZX = XX.transferCharacteristics, JX = XX.matrixCoefficients, pX = XX.fullRangeFlag, UX = XX.minSpatialSegmentationIdc
              }
              return {
                displayWidth: bX,
                displayHeight: QX,
                pixelAspectRatio: xX,
                colourPrimaries: WX,
                transferCharacteristics: ZX,
                matrixCoefficients: JX,
                fullRangeFlag: pX,
                maxDecFrameBuffering: SX + 1,
                spsMaxSubLayersMinus1: CX,
                spsTemporalIdNestingFlag: fX,
                generalProfileSpace: nX,
                generalTierFlag: AX,
                generalProfileIdc: oX,
                generalProfileCompatibilityFlags: iX,
                generalConstraintIndicatorFlags: LX,
                generalLevelIdc: dX,
                chromaFormatIdc: hX,
                bitDepthLumaMinus8: TX,
                bitDepthChromaMinus8: uX,
                minSpatialSegmentationIdc: UX
              }
            } catch (RX) {
              return nX.c._error("Error parsing HEVC SPS:", RX), null
            }
          })(CX[0]);
          if (!oX) return null;
          let iX = 0;
          if (fX.length > 0) {
            const XX = fX[0],
              RX = new cX.d(NX(XX));
            RX.skipBits(16), (0, aX.Gc)(RX), (0, aX.Gc)(RX), RX.skipBits(1), RX.skipBits(1), RX.skipBits(3), RX.skipBits(1), RX.skipBits(1), (0, aX.Gc)(RX), (0, aX.Gc)(RX), (0, aX.Jc)(RX), RX.skipBits(1), RX.skipBits(1), RX.readBits(1) && (0, aX.Gc)(RX), (0, aX.Jc)(RX), (0, aX.Jc)(RX), RX.skipBits(1), RX.skipBits(1), RX.skipBits(1), RX.skipBits(1);
            const CX = RX.readBits(1),
              nX = RX.readBits(1);
            iX = CX || nX ? CX && !nX ? 2 : !CX && nX ? 3 : 0 : 0
          }
          const dX = [...RX.length ? [{
            arrayCompleteness: 1,
            nalUnitType: LX.VPS_NUT,
            nalUnits: RX
          }] : [], ...CX.length ? [{
            arrayCompleteness: 1,
            nalUnitType: LX.SPS_NUT,
            nalUnits: CX
          }] : [], ...fX.length ? [{
            arrayCompleteness: 1,
            nalUnitType: LX.PPS_NUT,
            nalUnits: fX
          }] : [], ...AX.length ? [{
            arrayCompleteness: 1,
            nalUnitType: JX(AX[0][0]),
            nalUnits: AX
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: oX.generalProfileSpace,
            generalTierFlag: oX.generalTierFlag,
            generalProfileIdc: oX.generalProfileIdc,
            generalProfileCompatibilityFlags: oX.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: oX.generalConstraintIndicatorFlags,
            generalLevelIdc: oX.generalLevelIdc,
            minSpatialSegmentationIdc: oX.minSpatialSegmentationIdc,
            parallelismType: iX,
            chromaFormatIdc: oX.chromaFormatIdc,
            bitDepthLumaMinus8: oX.bitDepthLumaMinus8,
            bitDepthChromaMinus8: oX.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: oX.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: oX.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: dX
          }
        } catch (RX) {
          return nX.c._error("Error building HEVC Decoder Configuration Record:", RX), null
        }
      },
      BX = (XX, RX) => {
        const CX = XX.readBits(2),
          fX = XX.readBits(1),
          aX = XX.readBits(5);
        let nX = 0;
        for (let cX = 0; cX < 32; cX++) nX = nX << 1 | XX.readBits(1);
        const AX = new Uint8Array(6);
        for (let cX = 0; cX < 6; cX++) AX[cX] = XX.readBits(8);
        const oX = XX.readBits(8),
          iX = [],
          LX = [];
        for (let cX = 0; cX < RX; cX++) iX.push(XX.readBits(1)), LX.push(XX.readBits(1));
        if (RX > 0)
          for (let cX = RX; cX < 8; cX++) XX.skipBits(2);
        for (let cX = 0; cX < RX; cX++) iX[cX] && XX.skipBits(88), LX[cX] && XX.skipBits(8);
        return {
          general_profile_space: CX,
          general_tier_flag: fX,
          general_profile_idc: aX,
          general_profile_compatibility_flags: nX,
          general_constraint_indicator_flags: AX,
          general_level_idc: oX
        }
      },
      VX = XX => {
        for (let RX = 0; RX < 4; RX++)
          for (let CX = 0; CX < (3 === RX ? 2 : 6); CX++) {
            if (XX.readBits(1)) {
              const CX = Math.min(64, 1 << 4 + (RX << 1));
              RX > 1 && (0, aX.Jc)(XX);
              for (let RX = 0; RX < CX; RX++)(0, aX.Jc)(XX)
            } else(0, aX.Gc)(XX)
          }
      },
      MX = (XX, RX) => {
        const CX = [];
        for (let fX = 0; fX < RX; fX++) CX[fX] = UX(XX, fX, RX, CX)
      },
      UX = (XX, RX, CX, fX) => {
        let nX = 0,
          AX = 0,
          oX = 0;
        if (0 !== RX && (AX = XX.readBits(1)), AX) {
          if (RX === CX) {
            oX = RX - ((0, aX.Gc)(XX) + 1)
          } else oX = RX - 1;
          XX.readBits(1), (0, aX.Gc)(XX);
          const AX = fX[oX] ?? 0;
          for (let RX = 0; RX <= AX; RX++) {
            XX.readBits(1) || XX.readBits(1)
          }
          nX = fX[oX]
        } else {
          const RX = (0, aX.Gc)(XX),
            CX = (0, aX.Gc)(XX);
          for (let fX = 0; fX < RX; fX++)(0, aX.Gc)(XX), XX.readBits(1);
          for (let fX = 0; fX < CX; fX++)(0, aX.Gc)(XX), XX.readBits(1);
          nX = RX + CX
        }
        return nX
      },
      FX = (XX, RX) => {
        let CX = 2,
          fX = 2,
          nX = 2,
          AX = 0,
          oX = 0,
          iX = {
            num: 1,
            den: 1
          };
        if (XX.readBits(1)) {
          const RX = XX.readBits(8);
          if (255 === RX) iX = {
            num: XX.readBits(16),
            den: XX.readBits(16)
          };
          else {
            const XX = SX[RX];
            XX && (iX = XX)
          }
        }
        return XX.readBits(1) && XX.readBits(1), XX.readBits(1) && (XX.readBits(3), AX = XX.readBits(1), XX.readBits(1) && (CX = XX.readBits(8), fX = XX.readBits(8), nX = XX.readBits(8))), XX.readBits(1) && ((0, aX.Gc)(XX), (0, aX.Gc)(XX)), XX.readBits(1), XX.readBits(1), XX.readBits(1), XX.readBits(1) && ((0, aX.Gc)(XX), (0, aX.Gc)(XX), (0, aX.Gc)(XX), (0, aX.Gc)(XX)), XX.readBits(1) && (XX.readBits(32), XX.readBits(32), XX.readBits(1) && (0, aX.Gc)(XX), XX.readBits(1) && xX(XX, !0, RX)), XX.readBits(1) && (XX.readBits(1), XX.readBits(1), XX.readBits(1), oX = (0, aX.Gc)(XX), (0, aX.Gc)(XX), (0, aX.Gc)(XX), (0, aX.Gc)(XX), (0, aX.Gc)(XX)), {
          pixelAspectRatio: iX,
          colourPrimaries: CX,
          transferCharacteristics: fX,
          matrixCoefficients: nX,
          fullRangeFlag: AX,
          minSpatialSegmentationIdc: oX
        }
      },
      xX = (XX, RX, CX) => {
        let fX = !1,
          nX = !1,
          AX = !1;
        RX && (fX = 1 === XX.readBits(1), nX = 1 === XX.readBits(1), (fX || nX) && (AX = 1 === XX.readBits(1), AX && (XX.readBits(8), XX.readBits(5), XX.readBits(1), XX.readBits(5)), XX.readBits(4), XX.readBits(4), AX && XX.readBits(4), XX.readBits(5), XX.readBits(5), XX.readBits(5)));
        for (let oX = 0; oX <= CX; oX++) {
          let RX = !0;
          1 === XX.readBits(1) || (RX = 1 === XX.readBits(1));
          let CX = !1;
          RX ? (0, aX.Gc)(XX) : CX = 1 === XX.readBits(1);
          let oX = 1;
          if (!CX) {
            oX = (0, aX.Gc)(XX) + 1
          }
          fX && yX(XX, oX, AX), nX && yX(XX, oX, AX)
        }
      },
      yX = (XX, RX, CX) => {
        for (let fX = 0; fX < RX; fX++)(0, aX.Gc)(XX), (0, aX.Gc)(XX), CX && ((0, aX.Gc)(XX), (0, aX.Gc)(XX)), XX.readBits(1)
      },
      kX = XX => {
        const RX = [];
        RX.push(XX.configurationVersion), RX.push((3 & XX.generalProfileSpace) << 6 | (1 & XX.generalTierFlag) << 5 | 31 & XX.generalProfileIdc), RX.push(XX.generalProfileCompatibilityFlags >>> 24 & 255), RX.push(XX.generalProfileCompatibilityFlags >>> 16 & 255), RX.push(XX.generalProfileCompatibilityFlags >>> 8 & 255), RX.push(255 & XX.generalProfileCompatibilityFlags), RX.push(...XX.generalConstraintIndicatorFlags), RX.push(255 & XX.generalLevelIdc), RX.push(240 | XX.minSpatialSegmentationIdc >> 8 & 15), RX.push(255 & XX.minSpatialSegmentationIdc), RX.push(252 | 3 & XX.parallelismType), RX.push(252 | 3 & XX.chromaFormatIdc), RX.push(248 | 7 & XX.bitDepthLumaMinus8), RX.push(248 | 7 & XX.bitDepthChromaMinus8), RX.push(XX.avgFrameRate >> 8 & 255), RX.push(255 & XX.avgFrameRate), RX.push((3 & XX.constantFrameRate) << 6 | (7 & XX.numTemporalLayers) << 3 | (1 & XX.temporalIdNested) << 2 | 3 & XX.lengthSizeMinusOne), RX.push(255 & XX.arrays.length);
        for (const CX of XX.arrays) {
          RX.push((1 & CX.arrayCompleteness) << 7 | 63 & CX.nalUnitType), RX.push(CX.nalUnits.length >> 8 & 255), RX.push(255 & CX.nalUnits.length);
          for (const XX of CX.nalUnits) {
            RX.push(XX.length >> 8 & 255), RX.push(255 & XX.length);
            for (let CX = 0; CX < XX.length; CX++) RX.push(XX[CX])
          }
        }
        return new Uint8Array(RX)
      },
      mX = XX => {
        try {
          const RX = (0, aX.qd)(XX);
          let CX = 0;
          const fX = RX.getUint8(CX++),
            nX = RX.getUint8(CX++),
            AX = nX >> 6 & 3,
            oX = nX >> 5 & 1,
            iX = 31 & nX,
            LX = RX.getUint32(CX, !1);
          CX += 4;
          const cX = XX.subarray(CX, CX + 6);
          CX += 6;
          const dX = RX.getUint8(CX++),
            hX = (15 & RX.getUint8(CX++)) << 8 | RX.getUint8(CX++),
            PX = 3 & RX.getUint8(CX++),
            GX = 3 & RX.getUint8(CX++),
            NX = 7 & RX.getUint8(CX++),
            eX = 7 & RX.getUint8(CX++),
            bX = RX.getUint16(CX, !1);
          CX += 2;
          const QX = RX.getUint8(CX++),
            TX = QX >> 6 & 3,
            uX = QX >> 3 & 7,
            jX = QX >> 2 & 1,
            SX = 3 & QX,
            zX = RX.getUint8(CX++),
            WX = [];
          for (let aX = 0; aX < zX; aX++) {
            const fX = RX.getUint8(CX++),
              aX = fX >> 7 & 1,
              nX = 63 & fX,
              AX = RX.getUint16(CX, !1);
            CX += 2;
            const oX = [];
            for (let iX = 0; iX < AX; iX++) {
              const fX = RX.getUint16(CX, !1);
              CX += 2, oX.push(XX.subarray(CX, CX + fX)), CX += fX
            }
            WX.push({
              arrayCompleteness: aX,
              nalUnitType: nX,
              nalUnits: oX
            })
          }
          return {
            configurationVersion: fX,
            generalProfileSpace: AX,
            generalTierFlag: oX,
            generalProfileIdc: iX,
            generalProfileCompatibilityFlags: LX,
            generalConstraintIndicatorFlags: cX,
            generalLevelIdc: dX,
            minSpatialSegmentationIdc: hX,
            parallelismType: PX,
            chromaFormatIdc: GX,
            bitDepthLumaMinus8: NX,
            bitDepthChromaMinus8: eX,
            avgFrameRate: bX,
            constantFrameRate: TX,
            numTemporalLayers: uX,
            temporalIdNested: jX,
            lengthSizeMinusOne: SX,
            arrays: WX
          }
        } catch (RX) {
          return nX.c._error("Error deserializing HEVC Decoder Configuration Record:", RX), null
        }
      };
    var vX;
    ! function(XX) {
      XX[XX.audAllowed = 0] = "audAllowed", XX[XX.beforeFirstVcl = 1] = "beforeFirstVcl", XX[XX.afterFirstVcl = 2] = "afterFirstVcl", XX[XX.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", XX[XX.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(vX || (vX = {}));
    const KX = {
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
      qX = XX => {
        const RX = new cX.d(XX);
        if (2 !== RX.readBits(2)) return null;
        const CX = RX.readBits(1),
          nX = (RX.readBits(1) << 1) + CX;
        3 === nX && RX.skipBits(1);
        if (1 === RX.readBits(1)) return null;
        if (0 !== RX.readBits(1)) return null;
        RX.skipBits(2);
        if (4817730 !== RX.readBits(24)) return null;
        let AX = 8;
        if (nX >= 2) {
          AX = RX.readBits(1) ? 12 : 10
        }
        const oX = RX.readBits(3);
        let iX = 0,
          LX = 0;
        if (7 !== oX) {
          if (LX = RX.readBits(1), 1 === nX || 3 === nX) {
            const XX = RX.readBits(1),
              CX = RX.readBits(1);
            iX = XX || CX ? XX && !CX ? 2 : 1 : 3, RX.skipBits(1)
          } else iX = 1
        } else iX = 3, LX = 1;
        const dX = (RX.readBits(16) + 1) * (RX.readBits(16) + 1);
        let hX = (0, aX.dc)(fX.s).level;
        for (const aX of fX.s)
          if (dX <= aX.maxPictureSize) {
            hX = aX.level;
            break
          } const PX = KX[oX];
        return {
          profile: nX,
          level: hX,
          bitDepth: AX,
          chromaSubsampling: iX,
          videoFullRangeFlag: LX,
          colourPrimaries: PX?.colourPrimaries ?? 2,
          transferCharacteristics: PX?.transferCharacteristics ?? 2,
          matrixCoefficients: PX?.matrixCoefficients ?? 2
        }
      },
      lX = function*(XX) {
        const RX = new cX.d(XX),
          CX = () => {
            let XX = 0;
            for (let CX = 0; CX < 8; CX++) {
              const fX = RX.readAlignedByte();
              if (XX += (127 & fX) * 2 ** (7 * CX), !(128 & fX)) break;
              if (7 === CX && 128 & fX) return null
            }
            return XX > 2 ** 32 - 1 ? null : XX
          };
        for (; RX.getBitsLeft() >= 8;) {
          RX.skipBits(1);
          const fX = RX.readBits(4),
            nX = RX.readBits(1),
            AX = RX.readBits(1);
          let oX;
          if (RX.skipBits(1), nX && RX.skipBits(8), AX) {
            const XX = CX();
            if (null === XX) return;
            oX = XX
          } else oX = Math.floor(RX.getBitsLeft() / 8);
          (0, aX.M)(RX.pos % 8 === 0), yield {
            type: fX,
            data: XX.subarray(RX.pos / 8, RX.pos / 8 + oX)
          }, RX.skipBits(8 * oX)
        }
      },
      YX = XX => {
        for (const {
            type: RX,
            data: CX
          }
          of lX(XX)) {
          if (1 !== RX) continue;
          const XX = new cX.d(CX),
            fX = XX.readBits(3),
            aX = (XX.readBits(1), XX.readBits(1));
          let nX = 0,
            AX = 0,
            oX = 0;
          if (aX) nX = XX.readBits(5);
          else {
            let RX = 0;
            if (XX.readBits(1)) {
              XX.skipBits(32), XX.skipBits(32);
              if (XX.readBits(1)) {
                let RX = 0;
                for (; RX < 32 && !XX.readBits(1);) RX++;
                RX < 32 && XX.skipBits(RX)
              }
              RX = XX.readBits(1), RX && (oX = XX.readBits(5), XX.skipBits(32), XX.skipBits(5), XX.skipBits(5))
            }
            const CX = XX.readBits(1),
              fX = XX.readBits(5);
            for (let aX = 0; aX <= fX; aX++) {
              XX.skipBits(12);
              const fX = XX.readBits(5);
              if (0 === aX && (nX = fX), fX > 7) {
                const RX = XX.readBits(1);
                0 === aX && (AX = RX)
              }
              if (RX) {
                if (XX.readBits(1)) {
                  const RX = oX + 1;
                  XX.skipBits(RX), XX.skipBits(RX), XX.skipBits(1)
                }
              }
              if (CX) {
                XX.readBits(1) && XX.skipBits(4)
              }
            }
          }
          const iX = XX.readBits(4),
            LX = XX.readBits(4),
            dX = iX + 1;
          XX.skipBits(dX);
          const hX = LX + 1;
          XX.skipBits(hX);
          let PX = 0;
          if (PX = aX ? 0 : XX.readBits(1), PX && (XX.skipBits(4), XX.skipBits(3)), XX.skipBits(1), XX.skipBits(1), XX.skipBits(1), !aX) {
            XX.skipBits(1), XX.skipBits(1), XX.skipBits(1), XX.skipBits(1);
            const RX = XX.readBits(1);
            RX && (XX.skipBits(1), XX.skipBits(1));
            let CX = 0;
            if (CX = XX.readBits(1) ? 2 : XX.readBits(1), CX > 0) {
              XX.readBits(1) || XX.skipBits(1)
            }
            RX && XX.skipBits(3)
          }
          XX.skipBits(1), XX.skipBits(1), XX.skipBits(1);
          const GX = XX.readBits(1);
          let NX = 8;
          if (2 === fX && GX) {
            NX = XX.readBits(1) ? 12 : 10
          } else fX <= 2 && (NX = GX ? 10 : 8);
          let eX = 0;
          1 !== fX && (eX = XX.readBits(1));
          let bX = 2,
            QX = 2,
            TX = 2;
          XX.readBits(1) && (bX = XX.readBits(8), QX = XX.readBits(8), TX = XX.readBits(8));
          let uX = 0,
            jX = 1,
            SX = 1,
            zX = 0;
          return eX ? uX = XX.readBits(1) : 1 === bX && 13 === QX && 0 === TX ? (uX = 1, jX = 0, SX = 0) : (uX = XX.readBits(1), 0 === fX ? (jX = 1, SX = 1) : 1 === fX ? (jX = 0, SX = 0) : 12 === NX ? (jX = XX.readBits(1), SX = jX ? XX.readBits(1) : 0) : (jX = 1, SX = 0), jX && SX && (zX = XX.readBits(2))), {
            profile: fX,
            level: nX,
            tier: AX,
            bitDepth: NX,
            monochrome: eX,
            chromaSubsamplingX: jX,
            chromaSubsamplingY: SX,
            chromaSamplePosition: zX,
            videoFullRangeFlag: uX,
            colourPrimaries: bX,
            transferCharacteristics: QX,
            matrixCoefficients: TX
          }
        }
        return null
      },
      DX = XX => 2 !== XX.colourPrimaries || 2 !== XX.transferCharacteristics || 2 !== XX.matrixCoefficients,
      IX = XX => {
        const RX = (0, aX.qd)(XX),
          CX = RX.getUint8(9),
          fX = RX.getUint16(10, !0),
          nX = RX.getUint32(12, !0),
          AX = RX.getInt16(16, !0),
          oX = RX.getUint8(18);
        let iX = null;
        return oX && (iX = XX.subarray(19, 21 + CX)), {
          outputChannelCount: CX,
          preSkip: fX,
          inputSampleRate: nX,
          outputGain: AX,
          channelMappingFamily: oX,
          channelMappingTable: iX
        }
      },
      wX = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      HX = XX => {
        const RX = XX[0] >> 3,
          CX = 3 & XX[0];
        let fX;
        return fX = 0 === CX ? 1 : 1 === CX || 2 === CX ? 2 : 63 & XX[1], {
          durationInSamples: wX[RX] * fX
        }
      },
      sX = XX => {
        if (XX.length < 7) throw new Error("Setup header is too short.");
        if (5 !== XX[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...XX.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const RX = XX.length,
          CX = new Uint8Array(RX);
        for (let cX = 0; cX < RX; cX++) CX[cX] = XX[RX - 1 - cX];
        const fX = new cX.d(CX);
        let aX = 0;
        for (; fX.getBitsLeft() > 97;)
          if (1 === fX.readBits(1)) {
            aX = fX.pos;
            break
          } if (0 === aX) throw new Error("Invalid Setup header: framing bit not found.");
        let nX = 0,
          AX = !1,
          oX = 0;
        for (; fX.getBitsLeft() >= 97;) {
          const XX = fX.pos,
            RX = fX.readBits(8),
            CX = fX.readBits(16),
            aX = fX.readBits(16);
          if (RX > 63 || 0 !== CX || 0 !== aX) {
            fX.pos = XX;
            break
          }
          if (fX.skipBits(1), nX++, nX > 64) break;
          fX.clone().readBits(6) + 1 === nX && (AX = !0, oX = nX)
        }
        if (!AX) throw new Error("Invalid Setup header: mode header not found.");
        if (oX > 63) throw new Error(`Unsupported mode count: ${oX}.`);
        const iX = oX;
        fX.pos = 0, fX.skipBits(aX);
        const LX = Array(iX).fill(0);
        for (let cX = iX - 1; cX >= 0; cX--) fX.skipBits(40), LX[cX] = fX.readBits(1);
        return {
          modeBlockflags: LX
        }
      },
      OX = (XX, RX, CX) => {
        switch (XX) {
          case "avc":
            for (const XX of ((XX, RX) => {
                if (RX.description) {
                  const CX = 3 & (0, aX.sd)(RX.description)[4];
                  return PX(XX, CX + 1)
                }
                return hX(XX)
              })(CX, RX)) {
              const RX = CX[XX.offset],
                fX = GX(RX);
              if (fX >= iX.NON_IDR_SLICE && fX <= iX.SLICE_DPC) return "delta";
              if (fX === iX.IDR) return "key";
              if (fX === iX.SEI && !(0, aX.yb)()) {
                const RX = CX.subarray(XX.offset, XX.offset + XX.length),
                  fX = NX(RX);
                let nX = 1;
                do {
                  let XX = 0;
                  for (;;) {
                    const RX = fX[nX++];
                    if (void 0 === RX) break;
                    if (XX += RX, RX < 255) break
                  }
                  let RX = 0;
                  for (;;) {
                    const XX = fX[nX++];
                    if (void 0 === XX) break;
                    if (RX += XX, XX < 255) break
                  }
                  if (XX === 6) {
                    const XX = new cX.d(fX);
                    XX.pos = 8 * nX;
                    const RX = (0, aX.Gc)(XX),
                      CX = XX.readBits(1);
                    if (0 === RX && 1 === CX) return "key"
                  }
                  nX += RX
                } while (nX < fX.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const XX of ZX(CX, RX)) {
              const RX = JX(CX[XX.offset]);
              if (RX < LX.BLA_W_LP) return "delta";
              if (RX <= LX.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & CX[0]) ? "key" : "delta";
          case "vp9": {
            const XX = new cX.d(CX);
            if (2 !== XX.readBits(2)) return null;
            const RX = XX.readBits(1);
            3 === (XX.readBits(1) << 1) + RX && XX.skipBits(1);
            if (XX.readBits(1)) return null;
            return 0 === XX.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let XX = !1;
            for (const {
                type: RX,
                data: fX
              }
              of lX(CX))
              if (1 === RX) {
                const RX = new cX.d(fX);
                RX.skipBits(4), XX = !!RX.readBits(1)
              } else if (3 === RX || 6 === RX || 7 === RX) {
              if (XX) return "key";
              const RX = new cX.d(fX);
              if (RX.readBits(1)) return null;
              return 0 === RX.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, aX.J)(XX), (0, aX.M)(!1)
        }
      };
    var gX;
    ! function(XX) {
      XX[XX.STREAMINFO = 0] = "STREAMINFO", XX[XX.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", XX[XX.PICTURE = 6] = "PICTURE"
    }(gX || (gX = {}));
    const EX = (XX, RX, CX) => {
        const fX = [XX],
          nX = aX.nd.encode(dX.c);
        let AX = new Uint8Array(4 + nX.length),
          oX = new DataView(AX.buffer);
        oX.setUint32(0, nX.length, !0), AX.set(nX, 4), fX.push(AX);
        const iX = [],
          LX = (XX, RX) => {
            const CX = `${XX}=${RX}`,
              nX = aX.nd.encode(CX);
            AX = new Uint8Array(4 + nX.length), oX = new DataView(AX.buffer), oX.setUint32(0, nX.length, !0), AX.set(nX, 4), fX.push(AX), iX.push(XX)
          };
        for (const {
            key: dX,
            value: NX
          }
          of(0, aX.$b)(RX)) switch (dX) {
          case "title":
            LX("TITLE", NX);
            break;
          case "description":
            LX("DESCRIPTION", NX);
            break;
          case "artist":
            LX("ARTIST", NX);
            break;
          case "album":
            LX("ALBUM", NX);
            break;
          case "albumArtist":
            LX("ALBUMARTIST", NX);
            break;
          case "genre":
            LX("GENRE", NX);
            break;
          case "date":
            LX("DATE", NX.toISOString().slice(0, 10));
            break;
          case "comment":
            LX("COMMENT", NX);
            break;
          case "lyrics":
            LX("LYRICS", NX);
            break;
          case "trackNumber":
            LX("TRACKNUMBER", NX.toString());
            break;
          case "tracksTotal":
            LX("TRACKTOTAL", NX.toString());
            break;
          case "discNumber":
            LX("DISCNUMBER", NX.toString());
            break;
          case "discsTotal":
            LX("DISCTOTAL", NX.toString());
            break;
          case "beatsPerMinute":
            LX("BPM", NX.toString());
            break;
          case "images":
            if (!CX) break;
            for (const XX of NX) {
              const RX = "coverFront" === XX.kind ? 3 : "coverBack" === XX.kind ? 4 : 0,
                CX = new Uint8Array(XX.mimeType.length);
              for (let aX = 0; aX < XX.mimeType.length; aX++) CX[aX] = XX.mimeType.charCodeAt(aX);
              const fX = aX.nd.encode(XX.description ?? ""),
                nX = new Uint8Array(8 + CX.length + 4 + fX.length + 16 + 4 + XX.data.length),
                AX = (0, aX.qd)(nX);
              AX.setUint32(0, RX, !1), AX.setUint32(4, CX.length, !1), nX.set(CX, 8), AX.setUint32(8 + CX.length, fX.length, !1), nX.set(fX, 12 + CX.length), AX.setUint32(28 + CX.length + fX.length, XX.data.length, !1), nX.set(XX.data, 32 + CX.length + fX.length);
              LX("METADATA_BLOCK_PICTURE", (0, aX.Q)(nX))
            }
            break;
          case "raw":
            break;
          default:
            (0, aX.J)(dX)
        }
        if (RX.raw)
          for (const aX in RX.raw) {
            const XX = RX.raw[aX] ?? RX.raw[aX.toLowerCase()];
            if ("vendor" !== aX && null != XX && !iX.includes(aX))
              if ("string" === typeof XX) LX(aX, XX);
              else if (Array.isArray(XX)) {
              if (XX.every((XX => "string" === typeof XX)))
                for (const RX of XX) LX(aX, RX)
            }
          }
        const cX = new Uint8Array(4);
        (0, aX.qd)(cX).setUint32(0, iX.length, !0), fX.splice(2, 0, cX);
        const hX = fX.reduce(((XX, RX) => XX + RX.length), 0),
          PX = new Uint8Array(hX);
        let GX = 0;
        for (const aX of fX) PX.set(aX, GX), GX += aX.length;
        return PX
      },
      tX = XX => {
        if (XX.length < 7) return null;
        if (11 !== XX[0] || 119 !== XX[1]) return null;
        const RX = new cX.d(XX);
        RX.skipBits(16), RX.skipBits(16);
        const CX = RX.readBits(2);
        if (3 === CX) return null;
        const fX = RX.readBits(6),
          aX = RX.readBits(5);
        if (aX > 8) return null;
        const nX = RX.readBits(3),
          AX = RX.readBits(3);
        0 !== (1 & AX) && 1 !== AX && RX.skipBits(2), 0 !== (4 & AX) && RX.skipBits(2), 2 === AX && RX.skipBits(2);
        return {
          fscod: CX,
          bsid: aX,
          bsmod: nX,
          acmod: AX,
          lfeon: RX.readBits(1),
          bitRateCode: Math.floor(fX / 2)
        }
      },
      rX = new Uint8Array([5, 4, 65, 67, 45, 51]),
      XR = new Uint8Array([5, 4, 69, 65, 67, 51]),
      RR = [1, 2, 3, 6],
      CR = XX => {
        if (XX.length < 6) return null;
        if (11 !== XX[0] || 119 !== XX[1]) return null;
        const RX = new cX.d(XX);
        RX.skipBits(16);
        const CX = RX.readBits(2);
        if (RX.skipBits(3), 0 !== CX && 2 !== CX) return null;
        const fX = RX.readBits(11),
          aX = RX.readBits(2);
        let nX, iX = 0;
        3 === aX ? (iX = RX.readBits(2), nX = 3) : nX = RX.readBits(2);
        const LX = RX.readBits(3),
          dX = RX.readBits(1),
          hX = RX.readBits(5);
        if (hX < 11 || hX > 16) return null;
        const PX = RR[nX];
        let GX;
        GX = aX < 3 ? AX[aX] / 1e3 : oX[iX] / 1e3;
        return {
          dataRate: Math.round((fX + 1) * GX / (16 * PX)),
          substreams: [{
            fscod: aX,
            fscod2: iX,
            bsid: hX,
            bsmod: 0,
            acmod: LX,
            lfeon: dX,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      fR = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      aR = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      nR = [16, 16, 20, 20, 0, 24, 24, 0],
      AR = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      oR = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      iR = [32e3, 44100, 48e3, 0],
      LR = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      cR = [512, 1024, 2048, 4096],
      dR = XX => {
        const RX = hR(XX),
          CX = (0, aX.qd)(XX);
        let fX = RX ? 4 * Math.ceil(RX.frameSize / 4) : 0,
          nX = null;
        for (; fX + 4 <= XX.length && 1683496997 === CX.getUint32(fX);) {
          const RX = PR(XX.subarray(fX));
          if (!RX) break;
          nX ??= RX, fX += RX.frameSize
        }
        if (RX) return {
          frameSize: nX ? fX : RX.frameSize,
          sampleRate: RX.sampleRate,
          numberOfChannels: RX.numberOfChannels,
          sampleCount: RX.sampleCount,
          channelLayout: RX.channelLayout,
          pcmResolution: RX.pcmResolution,
          bitRate: RX.bitRate,
          core: RX,
          hasExtensions: null !== nX
        };
        if (!nX?.asset) return null;
        const {
          asset: AX
        } = nX;
        return {
          frameSize: fX,
          sampleRate: AX.sampleRate,
          numberOfChannels: AX.numberOfChannels,
          sampleCount: AX.sampleCount,
          channelLayout: AX.channelLayout,
          pcmResolution: AX.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      hR = XX => {
        if (XX.length < 18) return null;
        if (127 !== XX[0] || 254 !== XX[1] || 128 !== XX[2] || 1 !== XX[3]) return null;
        const RX = new cX.d(XX);
        if (RX.skipBits(32), RX.skipBits(1), 31 !== RX.readBits(5)) return null;
        const CX = RX.readBits(1),
          fX = RX.readBits(7) + 1;
        if (fX % 8 !== 0) return null;
        const aX = RX.readBits(14) + 1;
        if (aX < 96) return null;
        const nX = RX.readBits(6);
        if (nX >= AR.length) return null;
        const AX = fR[RX.readBits(4)];
        if (0 === AX) return null;
        const oX = aR[RX.readBits(5)];
        if (0 !== RX.readBits(1)) return null;
        RX.skipBits(4), RX.skipBits(5);
        const iX = RX.readBits(2);
        if (3 === iX) return null;
        RX.skipBits(1), CX && RX.skipBits(16), RX.skipBits(7);
        const LX = nR[RX.readBits(3)];
        if (0 === LX) return null;
        const dX = 0 !== iX;
        return {
          frameSize: aX,
          sampleRate: AX,
          numberOfChannels: AR[nX] + (dX ? 1 : 0),
          sampleCount: 32 * fX,
          channelLayout: oR[nX] | (dX ? 8 : 0),
          amode: nX,
          lfePresent: dX,
          bitRate: oX,
          pcmResolution: LX
        }
      },
      PR = XX => {
        if (XX.length < 10) return null;
        if (100 !== XX[0] || 88 !== XX[1] || 32 !== XX[2] || 37 !== XX[3]) return null;
        const RX = new cX.d(XX);
        RX.skipBits(32), RX.skipBits(8);
        const CX = RX.readBits(2),
          fX = RX.readBits(1),
          nX = 8 + 4 * fX,
          AX = 16 + 4 * fX;
        RX.skipBits(nX);
        const oX = RX.readBits(AX) + 1,
          iX = {
            frameSize: oX,
            asset: null
          };
        if (!RX.readBits(1)) return iX;
        const LX = iR[RX.readBits(2)],
          dX = 512 * (RX.readBits(3) + 1);
        RX.readBits(1) && RX.skipBits(36);
        const hX = RX.readBits(3) + 1,
          PX = RX.readBits(3) + 1,
          GX = [];
        for (let aX = 0; aX < hX; aX++) GX.push(RX.readBits(CX + 1));
        for (const cX of GX) RX.skipBits(8 * (0, aX.Bc)(cX));
        if (RX.readBits(1)) {
          RX.skipBits(2);
          const XX = RX.readBits(2) + 1 << 2,
            CX = RX.readBits(2) + 1;
          RX.skipBits(CX * XX)
        }
        for (let aX = 0; aX < PX; aX++) RX.skipBits(AX);
        RX.skipBits(9), RX.skipBits(3), RX.readBits(1) && RX.skipBits(4), RX.readBits(1) && RX.skipBits(24), RX.readBits(1) && RX.skipBits(8 * (RX.readBits(10) + 1));
        const NX = RX.readBits(5) + 1,
          eX = LR[RX.readBits(4)],
          bX = RX.readBits(8) + 1;
        let QX = 0;
        if (RX.readBits(1) && (bX > 2 && RX.skipBits(1), bX > 6 && RX.skipBits(1), RX.readBits(1))) {
          const XX = RX.readBits(2) + 1 << 2;
          QX = RX.readBits(XX)
        }
        return 0 === LX || RX.getBitsLeft() < 0 ? iX : {
          frameSize: oX,
          asset: {
            sampleRate: eX,
            numberOfChannels: bX,
            sampleCount: Math.round(dX * eX / LX),
            channelLayout: QX,
            pcmResolution: NX
          }
        }
      },
      GR = XX => {
        const RX = new Uint8Array(20),
          CX = (0, aX.qd)(RX);
        CX.setUint32(0, XX.sampleRate), CX.setUint32(4, XX.bitRate), CX.setUint32(8, XX.bitRate), RX[12] = XX.pcmResolution;
        const fX = XX.core && !XX.hasExtensions ? 1 : 0,
          nX = new cX.d(RX);
        return nX.seekToByte(13), nX.writeBits(2, Math.max(cR.indexOf(XX.sampleCount), 0)), nX.writeBits(5, fX), nX.writeBits(1, XX.core?.lfePresent ? 1 : 0), nX.writeBits(6, XX.core?.amode ?? 0), nX.writeBits(14, XX.core ? XX.core.frameSize - 1 : 0), nX.writeBits(1, 0), nX.writeBits(3, 0), nX.writeBits(16, XX.channelLayout), nX.writeBits(1, 0), nX.writeBits(1, 0), nX.writeBits(1, 0), nX.writeBits(5, 0), RX
      }
  },
  41551: (XX, RX, CX) => {
    CX.d(RX, {
      C: () => uX,
      D: () => VX,
      E: () => BX,
      I: () => pX,
      M: () => JX,
      Q: () => vX,
      U: () => KX,
      Y: () => kX,
      d: () => iX,
      e: () => cX,
      f: () => oX,
      j: () => WX,
      n: () => AX,
      q: () => LX,
      r: () => nX,
      s: () => hX,
      t: () => zX,
      w: () => TX,
      y: () => SX,
      z: () => jX
    });
    var fX = CX(41557),
      aX = CX(41516);
    const nX = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      AX = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      oX = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      iX = [...oX, ...AX],
      LX = ["webvtt"],
      cX = [{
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
      dX = [{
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
      hX = [{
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
      PX = [{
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
      GX = ".01.01.01.01.00",
      NX = ".0.110.01.01.01.0",
      eX = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      bX = ["dtsc", "dtsh", "dtsl", "dtse"],
      QX = [{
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
      TX = (XX, RX, CX, fX, nX) => {
        if ("avc" === XX) {
          const XX = 100,
            nX = Math.ceil(RX / 16) * Math.ceil(CX / 16),
            AX = cX.find((XX => nX <= XX.maxMacroblocks && fX <= XX.maxBitrate)) ?? (0, aX.dc)(cX),
            oX = AX ? AX.level : 0;
          return `avc1.${XX.toString(16).padStart(2,"0")}${"00"}${oX.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === XX) {
          const XX = "",
            nX = 1,
            AX = "6",
            oX = RX * CX,
            iX = dX.find((XX => oX <= XX.maxPictureSize && fX <= XX.maxBitrate)) ?? (0, aX.dc)(dX),
            LX = "B0";
          return `hev1.${XX}${nX}.${AX}.${iX.tier}${iX.level}.${LX}`
        }
        if ("vp8" === XX) return "vp8";
        if ("vp9" === XX) {
          const XX = RX * CX,
            nX = "08";
          return `vp09.${"00"}.${(hX.find((RX=>XX<=RX.maxPictureSize&&fX<=RX.maxBitrate))??(0,aX.dc)(hX)).level.toString().padStart(2,"0")}.${nX}`
        }
        if ("av1" === XX) {
          const XX = 0,
            nX = RX * CX,
            AX = PX.find((XX => nX <= XX.maxPictureSize && fX <= XX.maxBitrate)) ?? (0, aX.dc)(PX),
            oX = "08";
          return `av01.${XX}.${AX.level.toString().padStart(2,"0")}${AX.tier}.${oX}`
        }
        if ("prores" === XX) {
          const XX = 2073600,
            aX = Math.pow(RX * CX / XX, .95),
            AX = QX.filter((XX => XX.alpha === nX));
          let oX = AX[0].fourCc,
            iX = 1 / 0;
          for (const {
              fourCc: RX,
              bitrate: CX
            }
            of AX) {
            const XX = Math.abs(CX * aX - fX);
            XX < iX && (iX = XX, oX = RX)
          }
          return oX
        }
        throw (0, aX.J)(XX), new TypeError(`Unhandled codec '${String(XX)}'.`)
      },
      uX = XX => {
        const RX = XX.split(".");
        return [1, 1, Number(RX[1]), 2, 1, Number(RX[2]), 3, 1, Number(RX[3]), 4, 1, RX[4] ? Number(RX[4]) : 1]
      },
      jX = XX => {
        const RX = XX.split("."),
          CX = Number(RX[1]),
          fX = RX[2],
          aX = (CX << 5) + Number(fX.slice(0, -1)),
          nX = "H" === fX.slice(-1) ? 1 : 0,
          AX = Number(RX[3]);
        return [129, aX, (nX << 7) + ((8 === AX ? 0 : 1) << 6) + ((12 === AX ? 1 : 0) << 5) + ((RX[4] ? Number(RX[4]) : 0) << 4) + ((RX[5] ? Number(RX[5][0]) : 1) << 3) + ((RX[5] ? Number(RX[5][1]) : 1) << 2) + (RX[5] ? Number(RX[5][2]) : 0), 0]
      },
      SX = XX => {
        const {
          codec: RX,
          codecDescription: CX,
          colorSpace: nX,
          avcCodecInfo: AX,
          hevcCodecInfo: oX,
          vp9CodecInfo: iX,
          av1CodecInfo: LX,
          proresFormat: cX
        } = XX;
        if ("avc" === RX) {
          if ((0, aX.M)(null !== XX.avcType), AX) {
            const RX = new Uint8Array([AX.avcProfileIndication, AX.profileCompatibility, AX.avcLevelIndication]);
            return `avc${XX.avcType}.${(0,aX.R)(RX)}`
          }
          if (!CX || CX.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${XX.avcType}.${(0,aX.R)(CX.subarray(1,4))}`
        }
        if ("hevc" === RX) {
          let XX, RX, fX, nX, AX, iX;
          if (oX) XX = oX.generalProfileSpace, RX = oX.generalProfileIdc, fX = (0, aX.Kc)(oX.generalProfileCompatibilityFlags), nX = oX.generalTierFlag, AX = oX.generalLevelIdc, iX = [...oX.generalConstraintIndicatorFlags];
          else {
            if (!CX || CX.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const oX = (0, aX.qd)(CX),
              LX = oX.getUint8(1);
            XX = LX >> 6 & 3, RX = 31 & LX, fX = (0, aX.Kc)(oX.getUint32(2)), nX = LX >> 5 & 1, AX = oX.getUint8(12), iX = [];
            for (let XX = 0; XX < 6; XX++) iX.push(oX.getUint8(6 + XX))
          }
          let LX = "hev1.";
          for (LX += ["", "A", "B", "C"][XX] + RX, LX += ".", LX += fX.toString(16).toUpperCase(), LX += ".", LX += 0 === nX ? "L" : "H", LX += AX; iX.length > 0 && 0 === iX[iX.length - 1];) iX.pop();
          return iX.length > 0 && (LX += ".", LX += iX.map((XX => XX.toString(16).toUpperCase())).join(".")), LX
        }
        if ("vp8" === RX) return "vp8";
        if ("vp9" === RX) {
          if (!iX) {
            const RX = XX.width * XX.height;
            let CX = (0, aX.dc)(hX).level;
            for (const XX of hX)
              if (RX <= XX.maxPictureSize) {
                CX = XX.level;
                break
              } return `vp09.00.${CX.toString().padStart(2,"0")}.08`
          }
          let RX = `vp09.${iX.profile.toString().padStart(2,"0")}.${iX.level.toString().padStart(2,"0")}.${iX.bitDepth.toString().padStart(2,"0")}.${iX.chromaSubsampling.toString().padStart(2,"0")}`;
          return RX += `.${iX.colourPrimaries.toString().padStart(2,"0")}.${iX.transferCharacteristics.toString().padStart(2,"0")}.${iX.matrixCoefficients.toString().padStart(2,"0")}.${iX.videoFullRangeFlag.toString().padStart(2,"0")}`, RX.endsWith(GX) && (RX = RX.slice(0, -15)), RX
        }
        if ("av1" === RX) {
          if (!LX) {
            const RX = XX.width * XX.height;
            let CX = (0, aX.dc)(hX).level;
            for (const XX of hX)
              if (RX <= XX.maxPictureSize) {
                CX = XX.level;
                break
              } return `av01.0.${CX.toString().padStart(2,"0")}M.08`
          }
          const RX = LX.profile,
            CX = LX.level.toString().padStart(2, "0"),
            AX = LX.tier ? "H" : "M",
            oX = LX.bitDepth.toString().padStart(2, "0"),
            iX = LX.monochrome ? "1" : "0",
            cX = 100 * LX.chromaSubsamplingX + 10 * LX.chromaSubsamplingY + 1 * (LX.chromaSubsamplingX && LX.chromaSubsamplingY ? LX.chromaSamplePosition : 0);
          let dX, PX, GX, eX;
          (0, fX.r)(LX) ? (dX = LX.colourPrimaries, PX = LX.transferCharacteristics, GX = LX.matrixCoefficients, eX = LX.videoFullRangeFlag) : (dX = nX?.primaries ? aX.e[nX.primaries] : 1, PX = nX?.transfer ? aX.x[nX.transfer] : 1, GX = nX?.matrix ? aX.p[nX.matrix] : 1, eX = nX?.fullRange ? 1 : 0);
          let bX = `av01.${RX}.${CX}${AX}.${oX}`;
          return bX += `.${iX}.${cX.toString().padStart(3,"0")}`, bX += `.${dX.toString().padStart(2,"0")}`, bX += `.${PX.toString().padStart(2,"0")}`, bX += `.${GX.toString().padStart(2,"0")}`, bX += `.${eX}`, bX.endsWith(NX) && (bX = bX.slice(0, -17)), bX
        }
        if ("prores" === RX) return cX ?? "apch";
        throw null !== RX && (0, aX.J)(RX), new TypeError(`Unhandled codec '${RX}'.`)
      },
      zX = (XX, RX, CX) => {
        if ("aac" === XX) return RX >= 2 && CX <= 24e3 ? "mp4a.40.29" : CX <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === XX) return "mp3";
        if ("opus" === XX) return "opus";
        if ("vorbis" === XX) return "vorbis";
        if ("flac" === XX) return "flac";
        if ("ac3" === XX) return "ac-3";
        if ("eac3" === XX) return "ec-3";
        if ("dts" === XX) return "dtsc";
        if (AX.includes(XX)) return XX;
        throw new TypeError(`Unhandled codec '${XX}'.`)
      },
      WX = 48e3,
      ZX = /^pcm-([usf])(\d+)(be)?$/,
      JX = XX => {
        if ((0, aX.M)(AX.includes(XX)), "ulaw" === XX) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === XX) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const RX = ZX.exec(XX);
        let CX;
        (0, aX.M)(RX), CX = "u" === RX[1] ? "unsigned" : "s" === RX[1] ? "signed" : "float";
        return {
          dataType: CX,
          sampleSize: Number(RX[2]) / 8,
          littleEndian: "be" !== RX[3],
          silentValue: "pcm-u8" === XX ? 128 : 0
        }
      },
      pX = XX => XX.startsWith("avc1") || XX.startsWith("avc3") ? "avc" : XX.startsWith("hev1") || XX.startsWith("hvc1") ? "hevc" : "vp8" === XX ? "vp8" : XX.startsWith("vp09") ? "vp9" : XX.startsWith("av01") ? "av1" : eX.includes(XX) ? "prores" : "mp3" === XX || "mp4a.69" === XX || "mp4a.6B" === XX || "mp4a.6b" === XX || "mp4a.40.34" === XX ? "mp3" : XX.startsWith("mp4a.40.") || "mp4a.67" === XX ? "aac" : "opus" === XX || "Opus" === XX ? "opus" : "vorbis" === XX ? "vorbis" : "flac" === XX ? "flac" : "ac-3" === XX || "ac3" === XX ? "ac3" : "ec-3" === XX || "eac3" === XX ? "eac3" : bX.includes(XX) ? "dts" : "ulaw" === XX ? "ulaw" : "alaw" === XX ? "alaw" : ZX.test(XX) ? XX : "webvtt" === XX ? "webvtt" : null,
      BX = XX => "avc" === XX ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === XX ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      VX = XX => "aac" === XX ? {
        aac: {
          format: "aac"
        }
      } : "opus" === XX ? {
        opus: {
          format: "opus"
        }
      } : {},
      MX = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...eX],
      UX = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      FX = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      xX = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      yX = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      kX = (XX, RX) => {
        if (!XX) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof XX) throw new TypeError("Video chunk metadata must be an object.");
        if (!XX.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof XX.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof XX.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!MX.some((RX => XX.decoderConfig.codec.startsWith(RX)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(XX.decoderConfig.codedWidth) || XX.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(XX.decoderConfig.codedHeight) || XX.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== XX.decoderConfig.displayAspectWidth && (!Number.isInteger(XX.decoderConfig.displayAspectWidth) || XX.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== XX.decoderConfig.displayAspectHeight && (!Number.isInteger(XX.decoderConfig.displayAspectHeight) || XX.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== XX.decoderConfig.displayAspectWidth !== (void 0 !== XX.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== XX.decoderConfig.description && !(0, aX.wb)(XX.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== XX.decoderConfig.colorSpace) {
          const {
            colorSpace: RX
          } = XX.decoderConfig;
          if ("object" !== typeof RX) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const CX = Object.keys(aX.e);
          if (null != RX.primaries && !CX.includes(RX.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${CX.join(", ")}.`);
          const fX = Object.keys(aX.x);
          if (null != RX.transfer && !fX.includes(RX.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${fX.join(", ")}.`);
          const nX = Object.keys(aX.p);
          if (null != RX.matrix && !nX.includes(RX.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${nX.join(", ")}.`);
          if (null != RX.fullRange && "boolean" !== typeof RX.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (XX.decoderConfig.codec.startsWith("avc1") || XX.decoderConfig.codec.startsWith("avc3")) {
          if (!UX.test(XX.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (XX.decoderConfig.codec.startsWith("hev1") || XX.decoderConfig.codec.startsWith("hvc1")) {
          if (!FX.test(XX.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (XX.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== XX.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (XX.decoderConfig.codec.startsWith("vp09")) {
          if (!xX.test(XX.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (XX.decoderConfig.codec.startsWith("av01")) {
          if (!yX.test(XX.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (eX.some((RX => XX.decoderConfig.codec.startsWith(RX))) && !eX.some((RX => XX.decoderConfig.codec === RX))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${eX.join(", ")}.`);
        if (null !== RX && pX(XX.decoderConfig.codec) !== RX) throw new TypeError(`Video chunk metadata decoder configuration codec string '${XX.decoderConfig.codec}' does not fit to the track codec '${RX}'.`)
      },
      mX = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      vX = (XX, RX) => {
        if (!XX) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof XX) throw new TypeError("Audio chunk metadata must be an object.");
        if (!XX.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof XX.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof XX.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!mX.some((RX => XX.decoderConfig.codec.startsWith(RX)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(XX.decoderConfig.sampleRate) || XX.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(XX.decoderConfig.numberOfChannels) || XX.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== XX.decoderConfig.description && !(0, aX.wb)(XX.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (XX.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== XX.decoderConfig.codec && "mp4a.6B" !== XX.decoderConfig.codec && "mp4a.6b" !== XX.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(XX.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (XX.decoderConfig.codec.startsWith("mp3") || XX.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== XX.decoderConfig.codec && "mp4a.69" !== XX.decoderConfig.codec && "mp4a.6B" !== XX.decoderConfig.codec && "mp4a.6b" !== XX.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (XX.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== XX.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (XX.decoderConfig.description && XX.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (XX.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== XX.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!XX.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (XX.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== XX.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const RX = 42;
          if (!XX.decoderConfig.description || XX.decoderConfig.description.byteLength < RX) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (XX.decoderConfig.codec.startsWith("ac-3") || XX.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== XX.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (XX.decoderConfig.codec.startsWith("ec-3") || XX.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== XX.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (XX.decoderConfig.codec.startsWith("dts")) {
          if (!bX.includes(XX.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${bX.join(", ")}.`)
        } else if ((XX.decoderConfig.codec.startsWith("pcm") || XX.decoderConfig.codec.startsWith("ulaw") || XX.decoderConfig.codec.startsWith("alaw")) && !AX.includes(XX.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${AX.join(", ")}).`);
        if (null !== RX && pX(XX.decoderConfig.codec) !== RX) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${XX.decoderConfig.codec}' does not fit to the track codec '${RX}'.`)
      },
      KX = XX => {
        if (!XX) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof XX) throw new TypeError("Subtitle metadata must be an object.");
        if (!XX.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof XX.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof XX.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  41606: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => hX,
      e: () => dX,
      f: () => bX,
      j: () => iX,
      l: () => QX,
      n: () => LX,
      p: () => AX
    });
    var fX = CX(41551),
      aX = CX(41516),
      nX = CX(41610);
    new Map, new Map;
    const AX = XX => {
        if (!XX || "object" !== typeof XX) throw new TypeError("Encoding config must be an object.");
        if (!fX.r.includes(XX.codec)) throw new TypeError(`Invalid video codec '${XX.codec}'. Must be one of: ${fX.r.join(", ")}.`);
        const RX = XX.bitrate;
        if (void 0 === XX.quality && void 0 === RX) throw new TypeError("config.quality must be provided.");
        if (void 0 !== XX.quality && void 0 !== RX) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== XX.quality && !(XX.quality instanceof hX)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== RX && !(RX instanceof hX) && (!Number.isInteger(RX) || RX <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== XX.keyFrameInterval && (!Number.isFinite(XX.keyFrameInterval) || XX.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== XX.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(XX.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== XX.transform) {
          if ("object" !== typeof XX.transform || !XX.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== XX.transform.width && (!Number.isInteger(XX.transform.width) || XX.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== XX.transform.height && (!Number.isInteger(XX.transform.height) || XX.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== XX.transform.fit && !["fill", "contain", "cover"].includes(XX.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== XX.transform.width && void 0 !== XX.transform.height && void 0 === XX.transform.fit && !["fill", "contain", "cover"].includes(XX.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== XX.transform.fit && ["fill", "contain", "cover"].includes(XX.sizeChangeBehavior) && XX.transform.fit !== XX.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== XX.transform.rotate && ![0, 90, 180, 270].includes(XX.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== XX.transform.flip && "boolean" !== typeof XX.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== XX.transform.crop && (0, nX.l)(XX.transform.crop, "config.transform."), void 0 !== XX.transform.process && "function" !== typeof XX.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== XX.transform.frameRate && (!Number.isFinite(XX.transform.frameRate) || XX.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== XX.transform.force && "boolean" !== typeof XX.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== XX.onEncodedPacket && "function" !== typeof XX.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== XX.onEncoderConfig && "function" !== typeof XX.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== XX.onEncodedSample && "function" !== typeof XX.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        oX(XX.codec, XX)
      },
      oX = (XX, RX) => {
        if (!RX || "object" !== typeof RX) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== RX.alpha && !["discard", "keep"].includes(RX.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const CX = RX.bitrateMode;
        if (void 0 !== CX && !["constant", "variable"].includes(CX)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== RX.latencyMode && !["quality", "realtime"].includes(RX.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== RX.fullCodecString && "string" !== typeof RX.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== RX.fullCodecString && (0, fX.I)(RX.fullCodecString) !== XX) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${XX}).`);
        if (void 0 !== RX.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(RX.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== RX.scalabilityMode && "string" !== typeof RX.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== RX.contentHint && "string" !== typeof RX.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      iX = XX => {
        const RX = XX.bitrateMode,
          CX = XX.quality._toVideoRateControl(XX.codec, XX.width, XX.height, RX),
          nX = (RX, CX, aX) => ({
            codec: XX.fullCodecString ?? (0, fX.w)(XX.codec, XX.width, XX.height, aX, "keep" === XX.alpha),
            width: XX.width,
            height: XX.height,
            displayWidth: XX.squarePixelWidth,
            displayHeight: XX.squarePixelHeight,
            bitrate: RX,
            bitrateMode: CX,
            alpha: XX.alpha ?? "discard",
            framerate: XX.framerate,
            latencyMode: XX.latencyMode,
            hardwareAcceleration: XX.hardwareAcceleration,
            scalabilityMode: XX.scalabilityMode,
            contentHint: XX.contentHint,
            ...(0, fX.E)(XX.codec)
          }),
          AX = [];
        return null !== CX.quantizer && AX.push({
          config: nX(void 0, "quantizer", CX.bitrate),
          quantizer: CX.quantizer
        }), "quantizer" !== CX.bitrateMode && AX.push({
          config: nX(CX.bitrate, CX.bitrateMode, CX.bitrate),
          quantizer: null
        }), (0, aX.M)(AX.length > 0), AX
      },
      LX = XX => {
        if (!XX || "object" !== typeof XX) throw new TypeError("Encoding config must be an object.");
        if (!fX.d.includes(XX.codec)) throw new TypeError(`Invalid audio codec '${XX.codec}'. Must be one of: ${fX.d.join(", ")}.`);
        const RX = XX.bitrate;
        if (void 0 === XX.quality && void 0 === RX && !fX.n.includes(XX.codec) && "flac" !== XX.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== XX.quality && void 0 !== RX) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== XX.quality && !(XX.quality instanceof hX)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== RX && !(RX instanceof hX) && (!Number.isInteger(RX) || RX <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== XX.transform) {
          if ("object" !== typeof XX.transform || !XX.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== XX.transform.numberOfChannels && (!Number.isInteger(XX.transform.numberOfChannels) || XX.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== XX.transform.sampleRate && (!Number.isInteger(XX.transform.sampleRate) || XX.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== XX.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(XX.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== XX.transform.process && "function" !== typeof XX.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== XX.onEncodedPacket && "function" !== typeof XX.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== XX.onEncoderConfig && "function" !== typeof XX.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== XX.onEncodedSample && "function" !== typeof XX.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        cX(XX.codec, XX)
      },
      cX = (XX, RX) => {
        if (!RX || "object" !== typeof RX) throw new TypeError("Encoding options must be an object.");
        const CX = RX.bitrateMode;
        if (void 0 !== CX && !["constant", "variable"].includes(CX)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== RX.fullCodecString && "string" !== typeof RX.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== RX.fullCodecString && (0, fX.I)(RX.fullCodecString) !== XX) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${XX}).`)
      },
      dX = XX => {
        const RX = XX.bitrateMode;
        return {
          codec: XX.fullCodecString ?? (0, fX.t)(XX.codec, XX.numberOfChannels, XX.sampleRate),
          numberOfChannels: XX.numberOfChannels,
          sampleRate: XX.sampleRate,
          bitrate: XX.quality?._toAudioBitrate(XX.codec),
          bitrateMode: XX.quality?._bitrateMode ?? RX,
          ...(0, fX.D)(XX.codec)
        }
      };
    class hX {
      constructor(XX) {
        if ("number" !== typeof XX && "string" !== typeof XX || (XX = {
            quality: XX
          }), !XX || "object" !== typeof XX) throw new TypeError("options must be an object.");
        if (void 0 !== XX.bitrateMode && !["constant", "variable"].includes(XX.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in XX) {
          if ("string" === typeof XX.quality ? !(XX.quality in PX) : "number" !== typeof XX.quality || Number.isNaN(XX.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== XX.preferBitrate && "boolean" !== typeof XX.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in XX || "quantizer" in XX) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof XX.quality ? PX[XX.quality] : XX.quality, this._preferBitrate = XX.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== XX.bitrate && (!Number.isInteger(XX.bitrate) || XX.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== XX.quantizer && (!Number.isInteger(XX.quantizer) || XX.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === XX.bitrate && void 0 === XX.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in XX) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = XX.bitrate, this._quantizer = XX.quantizer
        }
        this._bitrateMode = XX.bitrateMode
      }
      _toVideoRateControl(XX, RX, CX, fX) {
        const nX = GX[XX];
        let AX, oX = null,
          iX = this._bitrateMode ?? fX ?? "variable";
        if (void 0 !== this._quantizer) {
          if (nX)
            if (this._quantizer < nX.min || this._quantizer > nX.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${XX}'; must be between ${nX.min} and ${nX.max}.`)
            } else oX = this._quantizer, void 0 === this._bitrate && (iX = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${XX}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && nX && !this._preferBitrate && ((0, aX.M)(void 0 !== this._quality), oX = (0, aX.Z)(Math.round((0, aX.hc)(nX.worst, nX.best, this._quality)), nX.min, nX.max));
        if (void 0 !== this._bitrate) AX = this._bitrate;
        else {
          let fX = this._quality;
          void 0 === fX && ((0, aX.M)(null !== oX && nX), fX = (0, aX.Z)((oX - nX.worst) / (nX.best - nX.worst), 0, 1)), AX = eX(XX, RX, CX, NX(fX))
        }
        return {
          quantizer: oX,
          bitrate: AX,
          bitrateMode: iX
        }
      }
      _toVideoBitrate(XX, RX, CX) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, aX.M)(void 0 !== this._quality), eX(XX, RX, CX, NX(this._quality)))
      }
      _toAudioBitrate(XX) {
        if (fX.n.includes(XX) || "flac" === XX) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const RX = NX(this._quality),
          CX = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [XX];
        if (!CX) throw new Error(`Unhandled codec: ${XX}`);
        let aX = CX * RX;
        if ("aac" === XX) {
          aX = [96e3, 128e3, 16e4, 192e3].reduce(((XX, RX) => Math.abs(RX - aX) < Math.abs(XX - aX) ? RX : XX))
        } else if ("opus" === XX || "vorbis" === XX) aX = Math.max(6e3, aX);
        else if ("mp3" === XX) {
          aX = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((XX, RX) => Math.abs(RX - aX) < Math.abs(XX - aX) ? RX : XX))
        }
        return 1e3 * Math.round(aX / 1e3)
      }
    }
    const PX = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      GX = {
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
      NX = XX => .3 * Math.exp(2.5538 * XX),
      eX = (XX, RX, CX, fX) => {
        const aX = RX * CX,
          nX = 3e6,
          AX = nX * Math.pow(aX / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [XX] * fX;
        return 1e3 * Math.ceil(AX / 1e3)
      },
      bX = (XX, RX) => "avc" === XX ? {
        avc: {
          quantizer: RX
        }
      } : "hevc" === XX ? {
        hevc: {
          quantizer: RX
        }
      } : "vp9" === XX ? {
        vp9: {
          quantizer: RX
        }
      } : "av1" === XX ? {
        av1: {
          quantizer: RX
        }
      } : void(0, aX.M)(!1),
      QX = (XX, RX) => void 0 !== XX ? XX : void 0 !== RX ? RX instanceof hX ? RX : new hX({
        bitrate: RX
      }) : void 0
  },
  41565: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX
    });
    var fX, aX = CX(41516);
    ! function(XX) {
      XX[XX.Silent = 0] = "Silent", XX[XX.Errors = 1] = "Errors", XX[XX.Warnings = 2] = "Warnings", XX[XX.Info = 3] = "Info"
    }(fX || (fX = {}));
    class nX {
      constructor() {}
      static get level() {
        return nX._level
      }
      static set level(XX) {
        if (XX !== fX.Silent && XX !== fX.Errors && XX !== fX.Warnings && XX !== fX.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        nX._level = XX
      }
      static get _emitter() {
        return nX._emitterInstance ??= new aX.h
      }
      static on(XX, RX, CX) {
        return nX._emitter.on(XX, RX, CX)
      }
      static _error() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        nX._emitter._emit("error", RX), nX._level >= fX.Errors && console.error(...RX)
      }
      static _warn() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        nX._emitter._emit("warn", RX), nX._level >= fX.Warnings && console.warn(...RX)
      }
      static _info() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        nX._emitter._emit("info", RX), nX._level >= fX.Info && console.info(...RX)
      }
    }
    nX._level = fX.Info, nX._emitterInstance = null
  },
  41615: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX,
      f: () => cX,
      g: () => iX,
      j: () => dX,
      m: () => AX
    });
    CX(41534);
    var fX = CX(41551);
    CX(41516), CX(41570);
    var aX = CX(41603);
    CX(41610), CX(41606);
    CX(41557), CX(41565), "function" === typeof SuppressedError && SuppressedError;
    class nX {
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
      async _flushAndClose(XX) {}
      close() {
        if (this._closingPromise) return;
        const XX = this._connectedTrack;
        if (!XX) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === XX.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== XX.output.state && "finalized" !== XX.output.state && XX.output._muxer.onTrackClose(XX)
        })()
      }
      async _flushOrWaitForOngoingClose(XX) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(XX), this._closed = !0
        })()
      }
    }
    class AX extends nX {
      constructor(XX) {
        if (super(), !fX.r.includes(XX)) throw new TypeError(`Invalid video codec '${XX}'. Must be one of: ${fX.r.join(", ")}.`);
        this._codec = XX
      }
    }
    const oX = (XX, RX) => {
      if (XX.metadata.hasOnlyKeyPackets && "key" !== RX.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class iX extends AX {
      constructor(XX) {
        super(XX)
      }
      add(XX, RX) {
        if (!(XX instanceof aX.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (XX.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== RX && (!RX || "object" !== typeof RX)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), oX(this._connectedTrack, XX), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, XX, RX)
      }
    }
    class LX extends nX {
      constructor(XX) {
        if (super(), !fX.d.includes(XX)) throw new TypeError(`Invalid audio codec '${XX}'. Must be one of: ${fX.d.join(", ")}.`);
        this._codec = XX
      }
    }
    class cX extends LX {
      constructor(XX) {
        super(XX)
      }
      add(XX, RX) {
        if (!(XX instanceof aX.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (XX.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== RX && (!RX || "object" !== typeof RX)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, XX, RX)
      }
    }
    class dX extends nX {
      constructor(XX) {
        if (super(), !fX.q.includes(XX)) throw new TypeError(`Invalid subtitle codec '${XX}'. Must be one of: ${fX.q.join(", ")}.`);
        this._codec = XX
      }
    }
  },
  41523: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      g: () => iX,
      h: () => aX,
      k: () => oX,
      n: () => AX,
      o: () => LX
    });
    var fX = CX(41516);
    class aX {
      constructor(XX, RX) {
        if (this.data = XX, this.mimeType = RX, !(XX instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof RX) throw new TypeError("mimeType must be a string.")
      }
    }
    class nX {
      constructor(XX, RX, CX, fX) {
        if (this.data = XX, this.mimeType = RX, this.name = CX, this.description = fX, !(XX instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== RX && "string" !== typeof RX) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== CX && "string" !== typeof CX) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== fX && "string" !== typeof fX) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const AX = XX => {
        if (!XX || "object" !== typeof XX) throw new TypeError("tags must be an object.");
        if (void 0 !== XX.title && "string" !== typeof XX.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== XX.description && "string" !== typeof XX.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== XX.artist && "string" !== typeof XX.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== XX.album && "string" !== typeof XX.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== XX.albumArtist && "string" !== typeof XX.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== XX.trackNumber && (!Number.isInteger(XX.trackNumber) || XX.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== XX.tracksTotal && (!Number.isInteger(XX.tracksTotal) || XX.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== XX.discNumber && (!Number.isInteger(XX.discNumber) || XX.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== XX.discsTotal && (!Number.isInteger(XX.discsTotal) || XX.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== XX.genre && "string" !== typeof XX.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== XX.date && (!(XX.date instanceof Date) || Number.isNaN(XX.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== XX.beatsPerMinute && (!Number.isInteger(XX.beatsPerMinute) || XX.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== XX.lyrics && "string" !== typeof XX.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== XX.images) {
          if (!Array.isArray(XX.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const RX of XX.images) {
            if (!RX || "object" !== typeof RX) throw new TypeError("Each image in tags.images must be an object.");
            if (!(RX.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof RX.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(RX.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== XX.comment && "string" !== typeof XX.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== XX.raw) {
          if (!XX.raw || "object" !== typeof XX.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const RX of Object.values(XX.raw))
            if (null !== RX && "string" !== typeof RX && (!Array.isArray(RX) || !RX.every((XX => "string" === typeof XX))) && !(RX instanceof Uint8Array) && !(RX instanceof aX) && !(RX instanceof nX) && !(0, fX.Qb)(RX)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      oX = XX => void 0 === XX.title && void 0 === XX.description && void 0 === XX.artist && void 0 === XX.album && void 0 === XX.albumArtist && void 0 === XX.trackNumber && void 0 === XX.tracksTotal && void 0 === XX.discNumber && void 0 === XX.discsTotal && void 0 === XX.genre && void 0 === XX.beatsPerMinute && void 0 === XX.date && void 0 === XX.lyrics && (!XX.images || 0 === XX.images.length) && void 0 === XX.comment && (void 0 === XX.raw || 0 === Object.keys(XX.raw).length),
      iX = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      LX = XX => {
        if (!XX || "object" !== typeof XX) throw new TypeError("disposition must be an object.");
        if (void 0 !== XX.default && "boolean" !== typeof XX.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== XX.primary && "boolean" !== typeof XX.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== XX.forced && "boolean" !== typeof XX.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== XX.original && "boolean" !== typeof XX.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== XX.commentary && "boolean" !== typeof XX.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== XX.hearingImpaired && "boolean" !== typeof XX.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== XX.visuallyImpaired && "boolean" !== typeof XX.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  41516: (XX, RX, CX) => {
    function fX(XX) {
      if (!XX) throw new Error("Assertion failed.")
    }
    CX.d(RX, {
      $b: () => QR,
      Ab: () => GR,
      B: () => gX,
      Bc: () => RR,
      Db: () => cR,
      Dd: () => KR,
      E: () => JR,
      Fc: () => KX,
      Gc: () => TX,
      H: () => ZR,
      Hb: () => fR,
      Hd: () => jX,
      Ib: () => BX,
      J: () => lX,
      Jc: () => uX,
      Kc: () => mX,
      M: () => fX,
      Mb: () => QX,
      N: () => vX,
      Nb: () => zR,
      Nc: () => dX,
      Q: () => uR,
      Qb: () => YR,
      R: () => kX,
      Rc: () => tX,
      Sb: () => eR,
      V: () => iX,
      Vb: () => bX,
      Vc: () => EX,
      Wc: () => PX,
      Xb: () => iR,
      Yc: () => mR,
      Z: () => HX,
      _b: () => WR,
      _c: () => IX,
      ab: () => vR,
      c: () => yX,
      cb: () => bR,
      cd: () => wX,
      db: () => FX,
      dc: () => eX,
      e: () => VX,
      fd: () => DX,
      g: () => AR,
      gb: () => NX,
      h: () => lR,
      hb: () => nR,
      hc: () => sX,
      jb: () => LX,
      jc: () => PR,
      jd: () => pR,
      kb: () => qX,
      kd: () => JX,
      l: () => oX,
      nc: () => OX,
      nd: () => pX,
      ob: () => rX,
      p: () => UX,
      pb: () => YX,
      pd: () => qR,
      qb: () => XR,
      qd: () => zX,
      rc: () => GX,
      sd: () => SX,
      t: () => nX,
      tb: () => TR,
      u: () => aR,
      vc: () => AX,
      vd: () => jR,
      wb: () => xX,
      x: () => MX,
      yb: () => hR,
      yc: () => SR,
      z: () => ZX,
      zd: () => BR
    });
    const aX = Math.PI / 180,
      nX = 180 / Math.PI,
      AX = XX => {
        const RX = (XX % 360 + 360) % 360;
        if (0 === RX || 90 === RX || 180 === RX || 270 === RX) return RX;
        throw new Error(`Invalid rotation ${XX}.`)
      },
      oX = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      iX = (XX, RX, CX) => {
        const [fX, aX, , nX, AX] = XX, oX = Math.abs(fX) * RX + Math.abs(nX) * CX, iX = Math.abs(aX) * RX + Math.abs(AX) * CX;
        return GX(GX(hX(-RX / 2, -CX / 2), XX), hX(oX / 2, iX / 2))
      },
      LX = XX => {
        const [RX, CX] = XX, fX = Math.atan2(CX, cX(XX) ? -RX : RX);
        return AX(EX(fX * nX, 90))
      },
      cX = XX => {
        const [RX, CX, , fX, aX] = XX;
        return RX * aX - CX * fX < 0
      },
      dX = XX => {
        const RX = XX * aX,
          CX = Math.round(Math.cos(RX)),
          fX = Math.round(Math.sin(RX));
        return [CX, fX, 0, -fX, CX, 0, 0, 0, 1]
      },
      hX = (XX, RX) => [1, 0, 0, 0, 1, 0, XX, RX, 1],
      PX = (XX, RX) => [XX, 0, 0, 0, RX, 0, 0, 0, 1],
      GX = (XX, RX) => {
        const CX = new Array(9);
        for (let fX = 0; fX < 3; fX++)
          for (let aX = 0; aX < 3; aX++) CX[3 * fX + aX] = XX[3 * fX] * RX[aX] + XX[3 * fX + 1] * RX[3 + aX] + XX[3 * fX + 2] * RX[6 + aX];
        return CX
      },
      NX = (XX, RX, CX, fX) => ({
        rotation: AX(XX + (RX ? -CX : CX)),
        flip: RX !== fX
      }),
      eX = XX => XX && XX[XX.length - 1],
      bX = XX => XX >= 0 && XX < 2 ** 32,
      QX = XX => XX >= -(2 ** 31) && XX < 2 ** 31,
      TX = XX => {
        let RX = 0;
        for (; 0 === XX.readBits(1) && RX < 32;) RX++;
        if (RX >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << RX) - 1 + XX.readBits(RX)
      },
      uX = XX => {
        const RX = TX(XX);
        return 0 === (1 & RX) ? -(RX >> 1) : RX + 1 >> 1
      },
      jX = (XX, RX, CX, fX) => {
        for (let aX = RX; aX < CX; aX++) {
          const RX = Math.floor(aX / 8);
          let nX = XX[RX];
          const AX = 7 - (7 & aX);
          nX &= ~(1 << AX), nX |= (fX & 1 << CX - aX - 1) >> CX - aX - 1 << AX, XX[RX] = nX
        }
      },
      SX = XX => XX.constructor === Uint8Array ? XX : ArrayBuffer.isView(XX) ? new Uint8Array(XX.buffer, XX.byteOffset, XX.byteLength) : new Uint8Array(XX),
      zX = XX => XX.constructor === DataView ? XX : ArrayBuffer.isView(XX) ? new DataView(XX.buffer, XX.byteOffset, XX.byteLength) : new DataView(XX),
      WX = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const RX = new Uint8Array(3 * XX.length);
          let CX = 0;
          for (let fX = 0; fX < XX.length; fX++) {
            let aX = XX.charCodeAt(fX);
            if (aX < 128) RX[CX++] = aX;
            else if (aX < 2048) RX[CX++] = 192 | aX >> 6, RX[CX++] = 128 | 63 & aX;
            else if (aX < 55296 || aX > 57343) RX[CX++] = 224 | aX >> 12, RX[CX++] = 128 | aX >> 6 & 63, RX[CX++] = 128 | 63 & aX;
            else {
              const nX = fX + 1 < XX.length ? XX.charCodeAt(fX + 1) : 0;
              aX < 56320 && nX >= 56320 && nX <= 57343 ? (aX = 65536 + (aX - 55296 << 10) + (nX - 56320), fX++, RX[CX++] = 240 | aX >> 18, RX[CX++] = 128 | aX >> 12 & 63, RX[CX++] = 128 | aX >> 6 & 63, RX[CX++] = 128 | 63 & aX) : (RX[CX++] = 239, RX[CX++] = 191, RX[CX++] = 189)
            }
          }
          return RX.slice(0, CX)
        }
      },
      ZX = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const RX = XX.trim().toLowerCase();
          if ("utf-8" === RX || "utf8" === RX || "unicode-1-1-utf-8" === RX) this.encoding = "utf-8";
          else if ("utf-16le" === RX || "utf-16" === RX) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== RX) throw new RangeError(`The encoding label provided ('${XX}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(XX) {
          const RX = XX ? SX(XX) : new Uint8Array(0),
            CX = [];
          if ("utf-8" === this.encoding) {
            let XX = RX.length >= 3 && 239 === RX[0] && 187 === RX[1] && 191 === RX[2] ? 3 : 0;
            for (; XX < RX.length;) {
              const fX = RX[XX];
              if (fX < 128) {
                CX.push(fX), XX++;
                continue
              }
              let aX, nX;
              if (fX >= 194 && fX < 224) aX = 1, nX = 31 & fX;
              else if (fX >= 224 && fX < 240) aX = 2, nX = 15 & fX;
              else {
                if (!(fX >= 240 && fX < 245)) {
                  CX.push(65533), XX++;
                  continue
                }
                aX = 3, nX = 7 & fX
              }
              let AX = 224 === fX ? 160 : 240 === fX ? 144 : 128,
                oX = 237 === fX ? 159 : 244 === fX ? 143 : 191,
                iX = 1;
              for (; iX <= aX; iX++) {
                const CX = XX + iX < RX.length ? RX[XX + iX] : 0;
                if (CX < AX || CX > oX) break;
                nX = nX << 6 | 63 & CX, AX = 128, oX = 191
              }
              XX += iX, iX <= aX ? CX.push(65533) : nX >= 65536 ? (nX -= 65536, CX.push(55296 | nX >> 10, 56320 | 1023 & nX)) : CX.push(nX)
            }
          } else {
            const XX = "utf-16le" === this.encoding,
              fX = XX ? 255 : 254,
              aX = XX ? 254 : 255;
            let nX = RX.length >= 2 && RX[0] === fX && RX[1] === aX ? 2 : 0;
            for (; nX + 1 < RX.length;) {
              const fX = XX ? RX[nX] | RX[nX + 1] << 8 : RX[nX] << 8 | RX[nX + 1];
              if (nX += 2, fX >= 55296 && fX <= 56319) {
                const aX = nX + 1 < RX.length ? XX ? RX[nX] | RX[nX + 1] << 8 : RX[nX] << 8 | RX[nX + 1] : -1;
                aX >= 56320 && aX <= 57343 ? (CX.push(fX, aX), nX += 2) : CX.push(65533)
              } else fX >= 56320 && fX <= 57343 ? CX.push(65533) : CX.push(fX)
            }
            nX < RX.length && CX.push(65533)
          }
          let fX = "";
          for (let aX = 0; aX < CX.length; aX += 8192) fX += String.fromCharCode(...CX.slice(aX, aX + 8192));
          return fX
        }
      },
      JX = new ZX,
      pX = new WX,
      BX = XX => {
        for (let RX = 0; RX < XX.length; RX++) {
          if (XX.charCodeAt(RX) > 255) return !1
        }
        return !0
      },
      VX = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      MX = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      UX = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      FX = XX => !XX || null == XX.primaries && null == XX.transfer && null == XX.matrix && null == XX.fullRange,
      xX = XX => XX instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && XX instanceof SharedArrayBuffer || ArrayBuffer.isView(XX);
    class yX {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let XX;
        const RX = new Promise((RX => {
            let CX = !1;
            XX = () => {
              CX || (RX(), this.pending--, CX = !0)
            }
          })),
          CX = this.currentPromise;
        return this.currentPromise = RX, this.pending++, await CX, XX
      }
    }
    const kX = XX => [...XX].map((XX => XX.toString(16).padStart(2, "0"))).join(""),
      mX = XX => (XX = (XX = (XX = (XX = (XX = XX >> 1 & 1431655765 | (1431655765 & XX) << 1) >> 2 & 858993459 | (858993459 & XX) << 2) >> 4 & 252645135 | (252645135 & XX) << 4) >> 8 & 16711935 | (16711935 & XX) << 8) >> 16 & 65535 | (65535 & XX) << 16) >>> 0,
      vX = (XX, RX, CX) => {
        let fX = 0,
          aX = XX.length - 1,
          nX = -1;
        for (; fX <= aX;) {
          const AX = fX + (aX - fX + 1) / 2 | 0;
          CX(XX[AX]) <= RX ? (nX = AX, fX = AX + 1) : aX = AX - 1
        }
        return nX
      },
      KX = () => {
        let XX, RX;
        return {
          promise: new Promise(((CX, fX) => {
            XX = CX, RX = fX
          })),
          resolve: XX,
          reject: RX
        }
      },
      qX = (XX, RX) => {
        for (let CX = XX.length - 1; CX >= 0; CX--)
          if (RX(XX[CX])) return CX;
        return -1
      },
      lX = XX => {
        throw new Error(`Unexpected value: ${XX}`)
      },
      YX = (XX, RX, CX) => {
        const fX = XX.getUint8(RX),
          aX = XX.getUint8(RX + 1),
          nX = XX.getUint8(RX + 2);
        return CX ? fX | aX << 8 | nX << 16 : fX << 16 | aX << 8 | nX
      },
      DX = (XX, RX, CX, fX) => {
        CX >>>= 0, CX &= 16777215, fX ? (XX.setUint8(RX, 255 & CX), XX.setUint8(RX + 1, CX >>> 8 & 255), XX.setUint8(RX + 2, CX >>> 16 & 255)) : (XX.setUint8(RX, CX >>> 16 & 255), XX.setUint8(RX + 1, CX >>> 8 & 255), XX.setUint8(RX + 2, 255 & CX))
      },
      IX = (XX, RX, CX, fX) => {
        (CX = HX(CX, -8388608, 8388607)) < 0 && (CX = CX + 16777216 & 16777215), DX(XX, RX, CX, fX)
      },
      wX = (XX, RX, CX, fX) => {
        fX ? (XX.setUint32(RX + 0, CX, !0), XX.setInt32(RX + 4, Math.floor(CX / 2 ** 32), !0)) : (XX.setInt32(RX + 0, Math.floor(CX / 2 ** 32), !0), XX.setUint32(RX + 4, CX, !0))
      },
      HX = (XX, RX, CX) => Math.max(RX, Math.min(CX, XX)),
      sX = (XX, RX, CX) => XX + (RX - XX) * CX,
      OX = (XX, RX) => XX - Math.floor(XX / RX) * RX,
      gX = "und",
      EX = (XX, RX) => Math.round(XX / RX) * RX,
      tX = (XX, RX) => Math.round(XX * RX) / RX,
      rX = (XX, RX) => Math.floor(XX * RX) / RX,
      XR = XX => {
        let RX = 0;
        for (; XX;) RX++, XX >>= 1;
        return RX
      },
      RR = XX => {
        let RX = 0;
        for (; 0 !== XX;) XX &= XX - 1, RX++;
        return RX
      },
      CR = /^[a-z]{3}$/,
      fR = XX => CR.test(XX),
      aR = 1e6 * (1 + Number.EPSILON),
      nR = (XX, RX) => {
        const CX = XX < 0 ? -1 : 1;
        let fX = 0,
          aX = 1,
          nX = 1,
          AX = 0,
          oX = XX = Math.abs(XX);
        for (;;) {
          const XX = Math.floor(oX),
            iX = XX * nX + fX,
            LX = XX * AX + aX;
          if (LX > RX) return {
            num: CX * nX,
            den: AX
          };
          if (fX = nX, aX = AX, nX = iX, AX = LX, oX = 1 / (oX - XX), !isFinite(oX)) break
        }
        return {
          num: CX * nX,
          den: AX
        }
      };
    class AR {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(XX) {
        return this.currentPromise = this.currentPromise.then(XX)
      }
    }
    let oR = null;
    const iR = () => null !== oR ? oR : oR = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let LR = null;
    const cR = () => null !== LR ? LR : LR = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let dR = null;
    const hR = () => null !== dR ? dR : dR = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const PR = XX => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${XX} is not available in this environment.` : `${XX} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      GR = XX => XX instanceof DOMException && "QuotaExceededError" === XX.name && /reclaimed/i.test(XX.message),
      NR = (async () => {})().constructor,
      eR = XX => XX instanceof NR || XX instanceof Promise || "function" === typeof XX?.then,
      bR = (XX, RX) => -1 !== XX ? XX : RX,
      QR = function*(XX) {
        for (const RX in XX) {
          const CX = XX[RX];
          void 0 !== CX && (yield {
            key: RX,
            value: CX
          })
        }
      },
      TR = XX => {
        switch (XX.toLowerCase()) {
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
      uR = XX => {
        let RX = "";
        for (let CX = 0; CX < XX.length; CX++) RX += String.fromCharCode(XX[CX]);
        return btoa(RX)
      },
      jR = (XX, RX) => {
        if (XX.length !== RX.length) return !1;
        for (let CX = 0; CX < XX.length; CX++)
          if (XX[CX] !== RX[CX]) return !1;
        return !0
      },
      SR = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      zR = XX => "number" === typeof XX && !Number.isNaN(XX),
      WR = (XX, RX) => {
        if (RX.includes("://")) return RX;
        if (XX.includes("://")) {
          const RX = XX.indexOf("?"); - 1 !== RX && (XX = XX.slice(0, RX))
        }
        let CX;
        if (RX.startsWith("/")) {
          const fX = XX.indexOf("://");
          if (-1 === fX) CX = RX;
          else {
            const aX = XX.indexOf("/", fX + 3);
            CX = -1 === aX ? XX + RX : XX.slice(0, aX) + RX
          }
        } else {
          const fX = XX.lastIndexOf("/");
          CX = -1 === fX ? RX : XX.slice(0, fX + 1) + RX
        }
        let fX = "";
        const aX = CX.indexOf("://");
        if (-1 !== aX) {
          const XX = CX.indexOf("/", aX + 3); - 1 !== XX && (fX = CX.slice(0, XX), CX = CX.slice(XX))
        }
        const nX = CX.split("/"),
          AX = [];
        for (const oX of nX) ".." === oX ? AX.pop() : "." !== oX && AX.push(oX);
        return fX + AX.join("/")
      },
      ZR = (XX, RX) => {
        let CX = -1,
          fX = 1 / 0;
        for (let aX = 0; aX < XX.length; aX++) {
          const nX = RX(XX[aX]);
          nX < fX && (fX = nX, CX = aX)
        }
        return CX
      },
      JR = (XX, RX) => {
        let CX = -1,
          fX = -1 / 0;
        for (let aX = 0; aX < XX.length; aX++) {
          const nX = RX(XX[aX]);
          nX > fX && (fX = nX, CX = aX)
        }
        return CX
      },
      pR = XX => {
        fX(Number.isInteger(XX.num)), fX(Number.isInteger(XX.den)), fX(0 !== XX.den);
        let RX = Math.abs(XX.num),
          CX = Math.abs(XX.den);
        for (; 0 !== CX;) {
          const XX = RX % CX;
          RX = CX, CX = XX
        }
        const aX = RX || 1;
        return {
          num: XX.num / aX,
          den: XX.den / aX
        }
      },
      BR = (XX, RX) => {
        if ("object" !== typeof XX || !XX) throw new TypeError(`${RX} must be an object.`);
        if (!Number.isInteger(XX.left) || XX.left < 0) throw new TypeError(`${RX}.left must be a non-negative integer.`);
        if (!Number.isInteger(XX.top) || XX.top < 0) throw new TypeError(`${RX}.top must be a non-negative integer.`);
        if (!Number.isInteger(XX.width) || XX.width < 0) throw new TypeError(`${RX}.width must be a non-negative integer.`);
        if (!Number.isInteger(XX.height) || XX.height < 0) throw new TypeError(`${RX}.height must be a non-negative integer.`)
      };
    let VR, MR = 1;
    const UR = new Map,
      FR = new Map,
      xR = () => "undefined" === typeof window,
      yR = () => {
        const XX = new Map,
          RX = new Map;
        self.onmessage = CX => {
          const fX = CX.data;
          switch (fX.type) {
            case "set-timeout": {
              const RX = setTimeout((() => {
                XX.delete(fX.timerId), self.postMessage({
                  type: "fire",
                  timerId: fX.timerId
                })
              }), fX.delay);
              XX.set(fX.timerId, RX)
            }
            break;
            case "set-interval": {
              const XX = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: fX.timerId
                })
              }), fX.delay);
              RX.set(fX.timerId, XX)
            }
            break;
            case "clear-timeout": {
              const RX = XX.get(fX.timerId);
              void 0 !== RX && (clearTimeout(RX), XX.delete(fX.timerId))
            }
            break;
            case "clear-interval": {
              const XX = RX.get(fX.timerId);
              void 0 !== XX && (clearInterval(XX), RX.delete(fX.timerId))
            }
          }
        }
      },
      kR = () => {
        if (VR) return VR;
        const XX = `(${yR.toString()})();`,
          RX = URL.createObjectURL(new Blob([XX], {
            type: "text/javascript"
          }));
        return VR = new Worker(RX), URL.revokeObjectURL(RX), VR.onmessage = XX => {
          const RX = XX.data,
            CX = UR.get(RX.timerId);
          if (CX) return UR.delete(RX.timerId), void CX();
          const fX = FR.get(RX.timerId);
          fX && fX()
        }, VR
      },
      mR = (XX, RX) => {
        if (xR()) return {
          id: setInterval(XX, RX)
        };
        const CX = MR++;
        return FR.set(CX, (() => {
          XX()
        })), kR().postMessage({
          type: "set-interval",
          timerId: CX,
          delay: RX
        }), {
          id: CX
        }
      },
      vR = XX => {
        xR() ? clearInterval(XX.id) : (fX("number" === typeof XX.id), FR.delete(XX.id), kR().postMessage({
          type: "clear-interval",
          timerId: XX.id
        }))
      },
      KR = XX => new Promise((RX => setTimeout(RX, XX))),
      qR = XX => Array.isArray(XX) ? XX : [XX];
    class lR {
      constructor() {
        this._listeners = new Map
      }
      on(XX, RX, CX) {
        this._listeners.has(XX) || this._listeners.set(XX, new Set);
        const fX = {
          zd: RX,
          once: CX?.once ?? !1
        };
        return this._listeners.get(XX).add(fX), () => {
          this._listeners.get(XX)?.delete(fX)
        }
      }
      _emit() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        const [fX, aX] = RX, nX = this._listeners.get(fX);
        if (nX)
          for (const oX of nX) {
            try {
              oX.zd(aX)
            } catch (AX) {
              console.error(AX)
            }
            oX.once && nX.delete(oX)
          }
      }
    }
    const YR = XX => null !== XX && "object" === typeof XX && Object.getPrototypeOf(XX) === Object.prototype && Object.values(XX).every((XX => "string" === typeof XX))
  },
  41528: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => kC,
      h: () => mC,
      i: () => yC,
      j: () => FC,
      m: () => KC
    });
    var fX = CX(41534),
      aX = CX(41551);
    var nX;
    ! function(XX) {
      XX[XX.FrameCount = 1] = "FrameCount", XX[XX.FileSize = 2] = "FileSize", XX[XX.Toc = 4] = "Toc"
    }(nX || (nX = {}));
    var AX = CX(41565),
      oX = CX(41516);
    class iX {
      constructor(XX, RX, CX, fX, aX) {
        this.bytes = XX, this.view = RX, this.offset = CX, this.start = fX, this.end = aX, this.bufferPos = fX - CX
      }
      static tempFromBytes(XX) {
        return new iX(XX, (0, oX.qd)(XX), 0, 0, XX.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(XX) {
        this.bufferPos = XX - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(XX) {
        this.bufferPos += XX
      }
      slice(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - XX;
        if (XX < this.start || XX + RX > this.end) throw new RangeError("Slicing outside of original slice.");
        return new iX(this.bytes, this.view, this.offset, XX, XX + RX)
      }
    }
    const LX = (XX, RX) => {
        if (XX.filePos < XX.start || XX.filePos + RX > XX.end) throw new RangeError(`Tried reading [${XX.filePos}, ${XX.filePos+RX}), but slice is [${XX.start}, ${XX.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      cX = (XX, RX) => {
        LX(XX, RX);
        const CX = XX.bytes.subarray(XX.bufferPos, XX.bufferPos + RX);
        return XX.bufferPos += RX, CX
      };
    var dX, hX;
    ! function(XX) {
      XX[XX.Unsynchronisation = 128] = "Unsynchronisation", XX[XX.ExtendedHeader = 64] = "ExtendedHeader", XX[XX.ExperimentalIndicator = 32] = "ExperimentalIndicator", XX[XX.Footer = 16] = "Footer"
    }(dX || (dX = {})),
    function(XX) {
      XX[XX.ISO_8859_1 = 0] = "ISO_8859_1", XX[XX.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", XX[XX.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", XX[XX.UTF_8 = 3] = "UTF_8"
    }(hX || (hX = {}));
    var PX = CX(41523);
    class GX {
      constructor(XX) {
        this.mutex = new oX.c, this.trackTimestampInfo = new WeakMap, this.output = XX
      }
      onTrackClose(XX) {}
      validateTimestamp(XX, RX, CX) {
        let fX = this.trackTimestampInfo.get(XX);
        if (fX) {
          if (CX && (fX.maxTimestampBeforeLastKeyPacket = fX.maxTimestamp), null !== fX.maxTimestampBeforeLastKeyPacket && RX < fX.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${RX}s, but largest timestamp is ${fX.maxTimestampBeforeLastKeyPacket}s.`);
          fX.maxTimestamp = Math.max(fX.maxTimestamp, RX)
        } else {
          if (!CX) throw new Error("First packet must be a key packet.");
          fX = {
            maxTimestamp: RX,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(XX, fX)
        }
      }
    }
    var NX = CX(41557),
      eX = CX(41543);
    var bX = CX(41570),
      QX = CX(41568);
    class TX {
      constructor(XX) {
        this.writer = XX, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(XX) {
        this.helperView.setUint32(0, XX, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(XX) {
        this.helperView.setUint32(0, Math.floor(XX / 2 ** 32), !1), this.helperView.setUint32(4, XX, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(XX) {
        for (let RX = 0; RX < XX.length; RX++) this.helperView.setUint8(RX % 8, XX.charCodeAt(RX)), RX % 8 === 7 && this.writer.write(this.helper);
        XX.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, XX.length % 8))
      }
      writeBox(XX) {
        if (this.offsets.set(XX, this.writer.getPos()), XX.contents && !XX.children) this.writeBoxHeader(XX, XX.size ?? XX.contents.byteLength + 8), this.writer.write(XX.contents);
        else {
          const RX = this.writer.getPos();
          if (this.writeBoxHeader(XX, 0), XX.contents && this.writer.write(XX.contents), XX.children)
            for (const aX of XX.children) aX && this.writeBox(aX);
          const CX = this.writer.getPos(),
            fX = XX.size ?? CX - RX;
          this.writer.seek(RX), this.writeBoxHeader(XX, fX), this.writer.seek(CX)
        }
      }
      writeBoxHeader(XX, RX) {
        this.writeU32(XX.largeSize ? 1 : RX), this.writeAscii(XX.type), XX.largeSize && this.writeU64(RX)
      }
      measureBoxHeader(XX) {
        return 8 + (XX.largeSize ? 8 : 0)
      }
      patchBox(XX) {
        const RX = this.offsets.get(XX);
        (0, oX.M)(void 0 !== RX);
        const CX = this.writer.getPos();
        this.writer.seek(RX), this.writeBox(XX), this.writer.seek(CX)
      }
      measureBox(XX) {
        if (XX.contents && !XX.children) {
          return this.measureBoxHeader(XX) + XX.contents.byteLength
        } {
          let RX = this.measureBoxHeader(XX);
          if (XX.contents && (RX += XX.contents.byteLength), XX.children)
            for (const CX of XX.children) CX && (RX += this.measureBox(CX));
          return RX
        }
      }
    }
    const uX = new Uint8Array(8),
      jX = new DataView(uX.buffer),
      SX = XX => [(XX % 256 + 256) % 256],
      zX = XX => (jX.setUint16(0, XX, !1), [uX[0], uX[1]]),
      WX = XX => (jX.setInt16(0, XX, !1), [uX[0], uX[1]]),
      ZX = XX => (jX.setUint32(0, XX, !1), [uX[1], uX[2], uX[3]]),
      JX = XX => (jX.setUint32(0, XX, !1), [uX[0], uX[1], uX[2], uX[3]]),
      pX = XX => (jX.setInt32(0, XX, !1), [uX[0], uX[1], uX[2], uX[3]]),
      BX = XX => (jX.setUint32(0, Math.floor(XX / 2 ** 32), !1), jX.setUint32(4, XX, !1), [uX[0], uX[1], uX[2], uX[3], uX[4], uX[5], uX[6], uX[7]]),
      VX = XX => (jX.setInt32(0, Math.floor(XX / 2 ** 32), !1), jX.setUint32(4, XX, !1), [uX[0], uX[1], uX[2], uX[3], uX[4], uX[5], uX[6], uX[7]]),
      MX = XX => (jX.setInt16(0, 256 * XX, !1), [uX[0], uX[1]]),
      UX = XX => (jX.setInt32(0, 65536 * XX, !1), [uX[0], uX[1], uX[2], uX[3]]),
      FX = XX => (jX.setInt32(0, 2 ** 30 * XX, !1), [uX[0], uX[1], uX[2], uX[3]]),
      xX = (XX, RX) => {
        const CX = [];
        let fX = XX;
        do {
          let XX = 127 & fX;
          fX >>= 7, CX.length > 0 && (XX |= 128), CX.push(XX), void 0 !== RX && RX--
        } while (fX > 0 || RX);
        return CX.reverse()
      },
      yX = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const CX = Array(XX.length).fill(null).map(((RX, CX) => XX.charCodeAt(CX)));
        return RX && CX.push(0), CX
      },
      kX = XX => [UX(XX[0]), UX(XX[1]), FX(XX[2]), UX(XX[3]), UX(XX[4]), FX(XX[5]), UX(XX[6]), UX(XX[7]), FX(XX[8])],
      mX = (XX, RX, CX) => ({
        type: XX,
        contents: RX && new Uint8Array(RX.flat(10)),
        children: CX
      }),
      vX = (XX, RX, CX, fX, aX) => mX(XX, [SX(RX), ZX(CX), fX ?? []], aX),
      KX = () => mX("styp", [yX("iso5"), JX(0), yX("iso5"), yX("iso6"), yX("mp41"), yX("cmfc"), yX("dash")]),
      qX = (XX, RX) => {
        const CX = Math.max(0, XX.minWrittenTimestamp);
        let fX = Math.max(0, XX.maxWrittenEndTimestamp - CX);
        return Number.isFinite(fX) || (fX = 0), vX("sidx", 1, 0, [JX(1), JX(cC), BX(hC(CX, cC)), BX(0), zX(0), zX(1), JX(2147483647 & RX), JX(hC(fX, cC)), JX(0)])
      },
      lX = XX => ({
        type: "mdat",
        largeSize: XX
      }),
      YX = XX => mX("moov", void 0, [DX(XX.creationTime, XX.trackDatas), ...XX.trackDatas.map((RX => IX(RX, XX.creationTime))), XX.isFragmented ? MR(XX.trackDatas) : null, wR(XX)]),
      DX = (XX, RX) => {
        const CX = Math.max(0, ...RX.map((XX => Math.max(0, hC(PC(XX), cC) + hC(XX.startTimestampOffset ?? 0, cC))))),
          fX = Math.max(0, ...RX.map((XX => XX.track.id))) + 1,
          aX = !(0, oX.Vb)(XX) || !(0, oX.Vb)(CX),
          nX = aX ? BX : JX;
        return vX("mvhd", +aX, 0, [nX(XX), nX(XX), JX(cC), nX(CX), UX(1), MX(1), Array(10).fill(0), kX(oX.l), Array(24).fill(0), JX(fX)])
      },
      IX = (XX, RX) => {
        const CX = dC(XX),
          fX = null !== XX.startTimestampOffset && 0 !== XX.startTimestampOffset;
        return mX("trak", void 0, [wX(XX, RX), fX ? HX(XX) : null, sX(XX, RX), void 0 !== CX.name ? mX("udta", void 0, [mX("name", [...oX.nd.encode(CX.name)])]) : null])
      },
      wX = (XX, RX) => {
        const CX = Math.max(0, hC(PC(XX), cC) + hC(XX.startTimestampOffset ?? 0, cC)),
          fX = !(0, oX.Vb)(RX) || !(0, oX.Vb)(CX),
          aX = fX ? BX : JX;
        let nX;
        if ("video" === XX.type && XX.track.metadata.transformationMatrix) nX = XX.track.metadata.transformationMatrix;
        else if ("video" === XX.type) {
          const {
            rotation: RX,
            flip: CX
          } = XX.track.metadata, fX = (0, oX.rc)((0, oX.Nc)(RX ?? 0), (0, oX.Wc)(CX ? -1 : 1, 1));
          nX = (0, oX.V)(fX, XX.info.width, XX.info.height)
        } else nX = oX.l;
        let AX = 2;
        !1 !== XX.track.metadata.disposition?.default && (AX |= 1);
        const iX = "video" === XX.type ? 0 : "audio" === XX.type ? 1 : "subtitle" === XX.type ? 2 : (0, oX.J)(XX);
        return vX("tkhd", +fX, AX, [aX(RX), aX(RX), JX(XX.track.id), JX(0), aX(CX), Array(8).fill(0), zX(0), zX(iX), MX("audio" === XX.type ? 1 : 0), zX(0), kX(nX), UX("video" === XX.type ? XX.info.width : 0), UX("video" === XX.type ? XX.info.height : 0)])
      },
      HX = XX => {
        const RX = XX.startTimestampOffset;
        if ((0, oX.M)(null !== RX), RX > 0) {
          const CX = hC(RX, cC),
            fX = hC(PC(XX), cC),
            aX = !(0, oX.Vb)(CX) || !(0, oX.Vb)(fX),
            nX = aX ? BX : JX,
            AX = aX ? VX : pX;
          return mX("edts", void 0, [vX("elst", aX ? 1 : 0, 0, [JX(2), nX(CX), AX(-1), UX(1), nX(fX), AX(0), UX(1)])])
        } {
          const CX = hC(-RX, XX.timescale),
            fX = Math.max(0, hC(PC(XX), cC) + hC(RX, cC)),
            aX = !(0, oX.Mb)(CX) || !(0, oX.Vb)(fX),
            nX = aX ? BX : JX,
            AX = aX ? VX : pX;
          return mX("edts", void 0, [vX("elst", aX ? 1 : 0, 0, [JX(1), nX(fX), AX(CX), UX(1)])])
        }
      },
      sX = (XX, RX) => mX("mdia", void 0, [OX(XX, RX), tX(!0, gX[XX.type], EX[XX.type]), rX(XX)]),
      OX = (XX, RX) => {
        const CX = hC(PC(XX), XX.timescale),
          fX = !(0, oX.Vb)(RX) || !(0, oX.Vb)(CX),
          aX = fX ? BX : JX;
        return vX("mdhd", +fX, 0, [aX(RX), aX(RX), JX(XX.timescale), aX(CX), zX(AC(XX.track.metadata.languageCode ?? oX.B)), zX(0)])
      },
      gX = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      EX = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      tX = function(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return vX("hdlr", 0, 0, [XX ? yX("mhlr") : JX(0), yX(RX), yX(fX), JX(0), JX(0), yX(CX, !0)])
      },
      rX = XX => mX("minf", void 0, [XR[XX.type](), RR(), aR(XX)]),
      XR = {
        video: () => vX("vmhd", 0, 1, [zX(0), zX(0), zX(0), zX(0)]),
        audio: () => vX("smhd", 0, 0, [zX(0), zX(0)]),
        subtitle: () => vX("nmhd", 0, 0)
      },
      RR = () => mX("dinf", void 0, [CR()]),
      CR = () => vX("dref", 0, 0, [JX(1)], [fR()]),
      fR = () => vX("url ", 0, 1),
      aR = XX => {
        const RX = XX.compositionTimeOffsetTable.length > 1 || XX.compositionTimeOffsetTable.some((XX => 0 !== XX.sampleCompositionTimeOffset));
        return mX("stbl", void 0, [nR(XX), zR(XX), RX ? BR(XX) : null, RX ? VR(XX) : null, ZR(XX), JR(XX), pR(XX), WR(XX)])
      },
      nR = XX => {
        let RX;
        if ("video" === XX.type) RX = AR(XC(XX.track.source._codec, XX.info.decoderConfig.codec), XX);
        else if ("audio" === XX.type) {
          const CX = CC(XX.track.source._codec, XX.info.decoderConfig.codec, XX.muxer.isQuickTime);
          (0, oX.M)(CX), RX = dR(CX, XX)
        } else "subtitle" === XX.type && (RX = SR(aC[XX.track.source._codec], XX));
        return (0, oX.M)(RX), vX("stsd", 0, 0, [JX(1)], [RX])
      },
      AR = (XX, RX) => mX(XX, [Array(6).fill(0), zX(1), zX(0), zX(0), Array(12).fill(0), zX(RX.info.width), zX(RX.info.height), JX(4718592), JX(4718592), JX(0), zX(1), SX(QX.c.length), yX(QX.c), Array(31 - QX.c.length).fill(0), zX(RX.info.hasAlphaChannel ? 32 : 24), WX(65535)], [RC[RX.track.source._codec]?.(RX) ?? null, iR(RX), (0, oX.db)(RX.info.decoderConfig.colorSpace) ? null : LR(RX), oR(RX)]),
      oR = XX => 0 === XX.avgBitrate && 0 === XX.maxBitrate ? null : mX("btrt", [JX(0), JX(XX.maxBitrate), JX(XX.avgBitrate)]),
      iR = XX => XX.info.pixelAspectRatio.num === XX.info.pixelAspectRatio.den ? null : mX("pasp", [JX(XX.info.pixelAspectRatio.num), JX(XX.info.pixelAspectRatio.den)]),
      LR = XX => {
        const RX = XX.info.decoderConfig.colorSpace;
        return mX("colr", [yX(XX.muxer.isQuickTime ? "nclc" : "nclx"), zX(null != RX?.primaries ? oX.e[RX.primaries] : 2), zX(null != RX?.transfer ? oX.x[RX.transfer] : 2), zX(null != RX?.matrix ? oX.p[RX.matrix] : 2), XX.muxer.isQuickTime ? [] : SX((RX?.fullRange ? 1 : 0) << 7)])
      },
      cR = XX => {
        if (!XX.info.decoderConfig) return null;
        const RX = XX.info.decoderConfig,
          CX = RX.codec.split("."),
          fX = Number(CX[1]),
          aX = Number(CX[2]),
          nX = (Number(CX[3]) << 4) + ((CX[4] ? Number(CX[4]) : 1) << 1) + (CX[8] ? Number(CX[8]) : Number(RX.colorSpace?.fullRange ?? 0)),
          AX = CX[5] ? Number(CX[5]) : RX.colorSpace?.primaries ? oX.e[RX.colorSpace.primaries] : 1,
          iX = CX[6] ? Number(CX[6]) : RX.colorSpace?.transfer ? oX.x[RX.colorSpace.transfer] : 1,
          LX = CX[7] ? Number(CX[7]) : RX.colorSpace?.matrix ? oX.p[RX.colorSpace.matrix] : 1;
        return vX("vpcC", 1, 0, [SX(fX), SX(aX), SX(nX), SX(AX), SX(iX), SX(LX), zX(0)])
      },
      dR = (XX, RX) => {
        let CX, fX = 0,
          nX = 16;
        const AX = aX.n.includes(RX.track.source._codec);
        if (AX) {
          const XX = RX.track.source._codec,
            {
              sampleSize: CX
            } = (0, aX.M)(XX);
          nX = 8 * CX, nX > 16 && (fX = 1)
        }
        if (RX.muxer.isQuickTime && (fX = 1), 0 === fX) CX = [Array(6).fill(0), zX(1), zX(fX), zX(0), JX(0), zX(RX.info.numberOfChannels), zX(nX), zX(0), zX(0), zX(RX.info.sampleRate < 65536 ? RX.info.sampleRate : 0), zX(0)];
        else {
          const XX = AX ? 0 : -2;
          CX = [Array(6).fill(0), zX(1), zX(fX), zX(0), JX(0), zX(RX.info.numberOfChannels), zX(Math.min(nX, 16)), WX(XX), zX(0), zX(RX.info.sampleRate < 65536 ? RX.info.sampleRate : 0), zX(0), AX ? [JX(1), JX(nX / 8), JX(RX.info.numberOfChannels * nX / 8)] : [JX(0), JX(0), JX(0)], JX(2)]
        }
        return mX(XX, CX, [fC(RX.track.source._codec, RX.muxer.isQuickTime)?.(RX) ?? null, oR(RX)])
      },
      hR = XX => {
        let RX;
        switch (XX.track.source._codec) {
          case "aac":
            RX = 64;
            break;
          case "mp3":
            RX = 107;
            break;
          case "vorbis":
            RX = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${XX.track.source._codec}`)
        }
        let CX = [...SX(RX), ...SX(21), ...ZX(0), ...JX(XX.maxBitrate), ...JX(XX.avgBitrate)];
        if (XX.info.decoderConfig.description) {
          const RX = (0, oX.sd)(XX.info.decoderConfig.description);
          CX = [...CX, ...SX(5), ...xX(RX.byteLength), ...RX]
        }
        return CX = [...zX(1), ...SX(0), ...SX(4), ...xX(CX.length), ...CX, ...SX(6), ...SX(1), ...SX(2)], CX = [...SX(3), ...xX(CX.length), ...CX], vX("esds", 0, 0, CX)
      },
      PR = XX => mX("wave", void 0, [GR(XX), NR(XX), mX("\0\0\0\0")]),
      GR = XX => mX("frma", [yX(CC(XX.track.source._codec, XX.info.decoderConfig.codec, XX.muxer.isQuickTime))]),
      NR = XX => {
        const {
          littleEndian: RX
        } = (0, aX.M)(XX.track.source._codec);
        return mX("enda", [zX(+RX)])
      },
      eR = XX => {
        let RX = XX.info.numberOfChannels,
          CX = 3840,
          fX = XX.info.sampleRate,
          aX = 0,
          nX = 0,
          AX = new Uint8Array(0);
        const iX = XX.info.decoderConfig?.description;
        if (iX) {
          (0, oX.M)(iX.byteLength >= 18);
          const XX = (0, oX.sd)(iX),
            LX = (0, NX.ib)(XX);
          RX = LX.outputChannelCount, CX = LX.preSkip, fX = LX.inputSampleRate, aX = LX.outputGain, nX = LX.channelMappingFamily, LX.channelMappingTable && (AX = LX.channelMappingTable)
        }
        return mX("dOps", [SX(0), SX(RX), zX(CX), JX(fX), WX(aX), SX(nX), ...AX])
      },
      bR = XX => {
        const RX = XX.info.decoderConfig?.description;
        (0, oX.M)(RX);
        const CX = (0, oX.sd)(RX);
        return vX("dfLa", 0, 0, [...CX.subarray(4)])
      },
      QR = XX => {
        const {
          littleEndian: RX,
          sampleSize: CX
        } = (0, aX.M)(XX.track.source._codec);
        return vX("pcmC", 0, 0, [SX(+RX), SX(8 * CX)])
      },
      TR = XX => {
        (0, oX.M)(XX.info.primingPacket);
        const RX = (0, NX.cb)(XX.info.primingPacket.data);
        if (!RX) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const CX = new Uint8Array(3),
          fX = new eX.d(CX);
        return fX.writeBits(2, RX.fscod), fX.writeBits(5, RX.bsid), fX.writeBits(3, RX.bsmod), fX.writeBits(3, RX.acmod), fX.writeBits(1, RX.lfeon), fX.writeBits(5, RX.bitRateCode), fX.writeBits(5, 0), mX("dac3", [...CX])
      },
      uR = XX => {
        (0, oX.M)(XX.info.primingPacket);
        const RX = (0, NX.fb)(XX.info.primingPacket.data);
        if (!RX) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let CX = 16;
        for (const AX of RX.substreams) CX += 23, AX.numDepSub > 0 ? CX += 9 : CX += 1;
        const fX = Math.ceil(CX / 8),
          aX = new Uint8Array(fX),
          nX = new eX.d(aX);
        nX.writeBits(13, RX.dataRate), nX.writeBits(3, RX.substreams.length - 1);
        for (const AX of RX.substreams) nX.writeBits(2, AX.fscod), nX.writeBits(5, AX.bsid), nX.writeBits(1, 0), nX.writeBits(1, 0), nX.writeBits(3, AX.bsmod), nX.writeBits(3, AX.acmod), nX.writeBits(1, AX.lfeon), nX.writeBits(3, 0), nX.writeBits(4, AX.numDepSub), AX.numDepSub > 0 ? nX.writeBits(9, AX.chanLoc) : nX.writeBits(1, 0);
        return mX("dec3", [...aX])
      },
      jR = XX => {
        (0, oX.M)(XX.info.primingPacket);
        const RX = (0, NX.db)(XX.info.primingPacket.data);
        if (!RX) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return mX("ddts", [...(0, NX.t)(RX)])
      },
      SR = (XX, RX) => mX(XX, [Array(6).fill(0), zX(1)], [nC[RX.track.source._codec](RX), oR(RX)]),
      zR = XX => vX("stts", 0, 0, [JX(XX.timeToSampleTable.length), XX.timeToSampleTable.map((XX => [JX(XX.sampleCount), JX(XX.sampleDelta)]))]),
      WR = XX => {
        if (XX.samples.every((XX => "key" === XX.type))) return null;
        const RX = [...XX.samples.entries()].filter((XX => {
          let [, RX] = XX;
          return "key" === RX.type
        }));
        return vX("stss", 0, 0, [JX(RX.length), RX.map((XX => {
          let [RX] = XX;
          return JX(RX + 1)
        }))])
      },
      ZR = XX => vX("stsc", 0, 0, [JX(XX.compactlyCodedChunkTable.length), XX.compactlyCodedChunkTable.map((XX => [JX(XX.firstChunk), JX(XX.samplesPerChunk), JX(1)]))]),
      JR = XX => {
        if ("audio" === XX.type && XX.info.requiresPcmTransformation) {
          const {
            sampleSize: RX
          } = (0, aX.M)(XX.track.source._codec);
          return vX("stsz", 0, 0, [JX(RX * XX.info.numberOfChannels), JX(XX.samples.reduce(((RX, CX) => RX + hC(CX.duration, XX.timescale)), 0))])
        }
        return vX("stsz", 0, 0, [JX(0), JX(XX.samples.length), XX.samples.map((XX => JX(XX.size)))])
      },
      pR = XX => XX.finalizedChunks.length > 0 && (0, oX.dc)(XX.finalizedChunks).offset >= 2 ** 32 ? vX("co64", 0, 0, [JX(XX.finalizedChunks.length), XX.finalizedChunks.map((XX => BX(XX.offset)))]) : vX("stco", 0, 0, [JX(XX.finalizedChunks.length), XX.finalizedChunks.map((XX => JX(XX.offset)))]),
      BR = XX => vX("ctts", 1, 0, [JX(XX.compositionTimeOffsetTable.length), XX.compositionTimeOffsetTable.map((XX => [JX(XX.sampleCount), pX(XX.sampleCompositionTimeOffset)]))]),
      VR = XX => {
        let RX = 1 / 0,
          CX = -1 / 0,
          fX = 1 / 0,
          aX = -1 / 0;
        (0, oX.M)(XX.compositionTimeOffsetTable.length > 0), (0, oX.M)(XX.samples.length > 0);
        for (let AX = 0; AX < XX.compositionTimeOffsetTable.length; AX++) {
          const fX = XX.compositionTimeOffsetTable[AX];
          RX = Math.min(RX, fX.sampleCompositionTimeOffset), CX = Math.max(CX, fX.sampleCompositionTimeOffset)
        }
        for (let AX = 0; AX < XX.samples.length; AX++) {
          const RX = XX.samples[AX];
          fX = Math.min(fX, hC(RX.timestamp, XX.timescale)), aX = Math.max(aX, hC(RX.timestamp + RX.duration, XX.timescale))
        }
        const nX = Math.max(-RX, 0);
        return aX >= 2 ** 31 ? null : vX("cslg", 0, 0, [pX(nX), pX(RX), pX(CX), pX(fX), pX(aX)])
      },
      MR = XX => mX("mvex", void 0, XX.map(UR)),
      UR = XX => vX("trex", 0, 0, [JX(XX.track.id), JX(1), JX(0), JX(0), JX(0)]),
      FR = (XX, RX) => mX("moof", void 0, [xR(XX), ...RX.map(kR)]),
      xR = XX => vX("mfhd", 0, 0, [JX(XX)]),
      yR = XX => {
        let RX = 0,
          CX = 0;
        const fX = "delta" === XX.type;
        return CX |= +fX, RX |= fX ? 1 : 2, RX << 24 | CX << 16
      },
      kR = XX => mX("traf", void 0, [mR(XX), vR(XX), KR(XX)]),
      mR = XX => {
        (0, oX.M)(XX.currentChunk);
        let RX = 0;
        RX |= 8, RX |= 16, RX |= 32, RX |= 131072;
        const CX = XX.currentChunk.samples[1] ?? XX.currentChunk.samples[0],
          fX = {
            duration: CX.timescaleUnitsToNextSample,
            size: CX.size,
            flags: yR(CX)
          };
        return vX("tfhd", 0, 131128, [JX(XX.track.id), JX(fX.duration), JX(fX.size), JX(fX.flags)])
      },
      vR = XX => ((0, oX.M)(XX.currentChunk), vX("tfdt", 1, 0, [BX(hC(XX.currentChunk.startTimestamp, XX.timescale))])),
      KR = XX => {
        (0, oX.M)(XX.currentChunk);
        const RX = XX.currentChunk.samples.map((XX => XX.timescaleUnitsToNextSample)),
          CX = XX.currentChunk.samples.map((XX => XX.size)),
          fX = XX.currentChunk.samples.map(yR),
          aX = XX.currentChunk.samples.map((RX => hC(RX.timestamp - RX.decodeTimestamp, XX.timescale))),
          nX = new Set(RX),
          AX = new Set(CX),
          iX = new Set(fX),
          LX = new Set(aX),
          cX = 2 === iX.size && fX[0] !== fX[1],
          dX = nX.size > 1,
          hX = AX.size > 1,
          PX = !cX && iX.size > 1,
          GX = LX.size > 1 || [...LX].some((XX => 0 !== XX));
        let NX = 0;
        return NX |= 1, NX |= 4 * +cX, NX |= 256 * +dX, NX |= 512 * +hX, NX |= 1024 * +PX, NX |= 2048 * +GX, vX("trun", 1, NX, [JX(XX.currentChunk.samples.length), JX(XX.currentChunk.offset - XX.currentChunk.moofOffset || 0), cX ? JX(fX[0]) : [], XX.currentChunk.samples.map(((XX, nX) => [dX ? JX(RX[nX]) : [], hX ? JX(CX[nX]) : [], PX ? JX(fX[nX]) : [], GX ? pX(aX[nX]) : []]))])
      },
      qR = XX => vX("tfra", 1, 0, [JX(XX.track.id), JX(63), JX(XX.finalizedChunks.length), XX.finalizedChunks.map((RX => [BX(hC(RX.samples[0].timestamp, XX.timescale)), BX(RX.moofOffset), JX(RX.trafIndex + 1), JX(1), JX(1)]))]),
      lR = () => vX("mfro", 0, 0, [JX(0)]),
      YR = () => mX("vtte"),
      DR = (XX, RX, CX, fX, aX) => mX("vttc", void 0, [null !== aX ? mX("vsid", [pX(aX)]) : null, null !== CX ? mX("iden", [...oX.nd.encode(CX)]) : null, null !== RX ? mX("ctim", [...oX.nd.encode((0, bX.e)(RX))]) : null, null !== fX ? mX("sttg", [...oX.nd.encode(fX)]) : null, mX("payl", [...oX.nd.encode(XX)])]),
      IR = XX => mX("vtta", [...oX.nd.encode(XX)]),
      wR = XX => {
        const RX = [],
          CX = XX.format._options.metadataFormat ?? "auto",
          fX = XX.output._metadataTags;
        if ("mdir" === CX || "auto" === CX && !XX.isQuickTime) {
          const XX = ER(fX);
          XX && RX.push(XX)
        } else if ("mdta" === CX) {
          const XX = tR(fX);
          XX && RX.push(XX)
        } else("udta" === CX || "auto" === CX && XX.isQuickTime) && HR(RX, XX.output._metadataTags);
        return 0 === RX.length ? null : mX("udta", void 0, RX)
      },
      HR = (XX, RX) => {
        for (const {
            key: CX,
            value: fX
          }
          of(0, oX.$b)(RX)) switch (CX) {
          case "title":
            XX.push(sR("\xa9nam", fX));
            break;
          case "description":
            XX.push(sR("\xa9des", fX));
            break;
          case "artist":
            XX.push(sR("\xa9ART", fX));
            break;
          case "album":
            XX.push(sR("\xa9alb", fX));
            break;
          case "albumArtist":
            XX.push(sR("albr", fX));
            break;
          case "genre":
            XX.push(sR("\xa9gen", fX));
            break;
          case "date":
            XX.push(sR("\xa9day", fX.toISOString().slice(0, 10)));
            break;
          case "comment":
            XX.push(sR("\xa9cmt", fX));
            break;
          case "lyrics":
            XX.push(sR("\xa9lyr", fX));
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
            (0, oX.J)(CX)
        }
        if (RX.raw)
          for (const CX in RX.raw) {
            const fX = RX.raw[CX];
            null == fX || 4 !== CX.length || XX.some((XX => XX.type === CX)) || ("string" === typeof fX ? XX.push(sR(CX, fX)) : fX instanceof Uint8Array && XX.push(mX(CX, Array.from(fX))))
          }
      },
      sR = (XX, RX) => {
        const CX = oX.nd.encode(RX);
        return mX(XX, [zX(CX.length), zX(AC("und")), Array.from(CX)])
      },
      OR = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      gR = (XX, RX) => {
        const CX = [];
        for (const {
            key: fX,
            value: aX
          }
          of(0, oX.$b)(XX)) switch (fX) {
          case "title":
            CX.push({
              key: RX ? "title" : "\xa9nam",
              value: rR(aX)
            });
            break;
          case "description":
            CX.push({
              key: RX ? "description" : "\xa9des",
              value: rR(aX)
            });
            break;
          case "artist":
            CX.push({
              key: RX ? "artist" : "\xa9ART",
              value: rR(aX)
            });
            break;
          case "album":
            CX.push({
              key: RX ? "album" : "\xa9alb",
              value: rR(aX)
            });
            break;
          case "albumArtist":
            CX.push({
              key: RX ? "album_artist" : "aART",
              value: rR(aX)
            });
            break;
          case "comment":
            CX.push({
              key: RX ? "comment" : "\xa9cmt",
              value: rR(aX)
            });
            break;
          case "genre":
            CX.push({
              key: RX ? "genre" : "\xa9gen",
              value: rR(aX)
            });
            break;
          case "beatsPerMinute":
            RX || CX.push({
              key: "tmpo",
              value: mX("data", [JX(21), JX(0), zX(aX)])
            });
            break;
          case "lyrics":
            CX.push({
              key: RX ? "lyrics" : "\xa9lyr",
              value: rR(aX)
            });
            break;
          case "date":
            CX.push({
              key: RX ? "date" : "\xa9day",
              value: rR(aX.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const XX of aX) "coverFront" === XX.kind && CX.push({
              key: "covr",
              value: mX("data", [JX(OR[XX.mimeType] ?? 0), JX(0), Array.from(XX.data)])
            });
            break;
          case "trackNumber":
            if (RX) {
              const RX = void 0 !== XX.tracksTotal ? `${aX}/${XX.tracksTotal}` : aX.toString();
              CX.push({
                key: "track",
                value: rR(RX)
              })
            } else CX.push({
              key: "trkn",
              value: mX("data", [JX(0), JX(0), zX(0), zX(aX), zX(XX.tracksTotal ?? 0), zX(0)])
            });
            break;
          case "discNumber":
            RX || CX.push({
              key: "disc",
              value: mX("data", [JX(0), JX(0), zX(0), zX(aX), zX(XX.discsTotal ?? 0), zX(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, oX.J)(fX)
        }
        if (XX.raw)
          for (const fX in XX.raw) {
            const aX = XX.raw[fX];
            null == aX || !RX && 4 !== fX.length || CX.some((XX => XX.key === fX)) || ("string" === typeof aX ? CX.push({
              key: fX,
              value: rR(aX)
            }) : aX instanceof Uint8Array ? CX.push({
              key: fX,
              value: mX("data", [JX(0), JX(0), Array.from(aX)])
            }) : aX instanceof PX.h && CX.push({
              key: fX,
              value: mX("data", [JX(OR[aX.mimeType] ?? 0), JX(0), Array.from(aX.data)])
            }))
          }
        return CX
      },
      ER = XX => {
        const RX = gR(XX, !1);
        return 0 === RX.length ? null : vX("meta", 0, 0, void 0, [tX(!1, "mdir", "", "appl"), mX("ilst", void 0, RX.map((XX => mX(XX.key, void 0, [XX.value]))))])
      },
      tR = XX => {
        const RX = gR(XX, !0);
        return 0 === RX.length ? null : mX("meta", void 0, [tX(!1, "mdta", ""), vX("keys", 0, 0, [JX(RX.length)], RX.map((XX => mX("mdta", [...oX.nd.encode(XX.key)])))), mX("ilst", void 0, RX.map(((XX, RX) => {
          const CX = String.fromCharCode(...JX(RX + 1));
          return mX(CX, void 0, [XX.value])
        })))])
      },
      rR = XX => mX("data", [JX(1), JX(0), ...oX.nd.encode(XX)]),
      XC = (XX, RX) => {
        switch (XX) {
          case "avc":
            return RX.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return RX
        }
      },
      RC = {
        avc: XX => XX.info.decoderConfig && mX("avcC", [...(0, oX.sd)(XX.info.decoderConfig.description)]),
        hevc: XX => XX.info.decoderConfig && mX("hvcC", [...(0, oX.sd)(XX.info.decoderConfig.description)]),
        vp8: cR,
        vp9: cR,
        av1: XX => mX("av1C", (0, aX.z)(XX.info.decoderConfig.codec)),
        prores: null
      },
      CC = (XX, RX, CX) => {
        switch (XX) {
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
            return RX
        }
        if (CX) switch (XX) {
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
        } else switch (XX) {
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
      fC = (XX, RX) => {
        switch (XX) {
          case "aac":
          case "mp3":
          case "vorbis":
            return hR;
          case "opus":
            return eR;
          case "flac":
            return bR;
          case "ac3":
            return TR;
          case "eac3":
            return uR;
          case "dts":
            return jR
        }
        if (RX) switch (XX) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return PR
        } else switch (XX) {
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
            return QR
        }
        return null
      },
      aC = {
        webvtt: "wvtt"
      },
      nC = {
        webvtt: XX => mX("vttC", [...oX.nd.encode(XX.info.config.description)])
      },
      AC = XX => {
        (0, oX.M)(3 === XX.length);
        let RX = 0;
        for (let CX = 0; CX < 3; CX++) RX <<= 5, RX += XX.charCodeAt(CX) - 96;
        return RX
      };
    var oC = CX(41579),
      iC = CX(41588);
    const LC = XX => {
        const RX = XX.filePos,
          CX = cX(XX, 9),
          fX = new eX.d(CX);
        if (4095 !== fX.readBits(12)) return null;
        fX.skipBits(1);
        if (0 !== fX.readBits(2)) return null;
        const aX = fX.readBits(1),
          nX = fX.readBits(2) + 1,
          AX = fX.readBits(4);
        if (15 === AX) return null;
        fX.skipBits(1);
        const oX = fX.readBits(3);
        if (0 === oX) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        fX.skipBits(1), fX.skipBits(1), fX.skipBits(1), fX.skipBits(1);
        const iX = fX.readBits(13);
        fX.skipBits(11);
        const LX = fX.readBits(2) + 1;
        if (1 !== LX) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let dX = null;
        return 1 === aX ? XX.filePos -= 2 : dX = fX.readBits(16), {
          objectType: nX,
          samplingFrequencyIndex: AX,
          channelConfiguration: oX,
          frameLength: iX,
          numberOfAacFrames: LX,
          crcCheck: dX,
          startPos: RX
        }
      },
      cC = 57600,
      dC = XX => {
        const RX = {},
          CX = XX.track;
        return void 0 !== CX.metadata.name && (RX.name = CX.metadata.name), RX
      },
      hC = function(XX, RX) {
        const CX = XX * RX;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(CX) : CX
      },
      PC = XX => {
        if (0 === XX.samples.length) return 0;
        let RX = 1 / 0,
          CX = -1 / 0;
        for (let fX = 0; fX < XX.samples.length; fX++) {
          const aX = XX.samples[fX];
          aX.timestamp < RX && (RX = aX.timestamp), aX.timestamp + aX.duration > CX && (CX = aX.timestamp + aX.duration)
        }
        return RX === 1 / 0 ? 0 : CX - RX
      };
    class GC extends GX {
      constructor(XX, RX) {
        super(XX), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new iC.d, this.auxWriter = new oC.b(this.auxTarget, !1), this.auxBoxWriter = new TX(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, oX.Fc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = RX, this.formatOptions = {
          ...RX._options
        }, this.isQuickTime = RX instanceof mC, this.isCmaf = RX instanceof kC, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (RX instanceof kC ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const XX = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((XX => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : XX instanceof iC.d)), this.boxWriter = new TX(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof iC.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const XX = await this.output._getInitTarget(),
            RX = new oC.b(XX, !0);
          RX.start(), this.initWriter = RX, this.initBoxWriter = new TX(RX)
        }
        const RX = this.output.tracks.some((XX => XX.isVideoTrack() && "avc" === XX.source._codec));
        {
          const XX = this.initBoxWriter ?? this.boxWriter;
          if ((0, oX.M)(XX), this.formatOptions.onFtyp && XX.writer.startTrackingWrites(), XX.writeBox((XX => {
              const RX = 512;
              return XX.isQuickTime ? mX("ftyp", [yX("qt  "), JX(RX), yX("qt  ")]) : XX.fragmented ? XX.cmaf ? mX("ftyp", [yX("iso5"), JX(RX), yX("iso5"), yX("iso6"), yX("mp41"), yX("cmfc"), yX("dash")]) : mX("ftyp", [yX("iso5"), JX(RX), yX("iso5"), yX("iso6"), yX("mp41")]) : mX("ftyp", [yX("isom"), JX(RX), yX("isom"), XX.holdsAvc ? yX("avc1") : [], yX("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: RX,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: RX,
              start: CX
            } = XX.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(RX, CX)
          }
          this.ftypSize = XX.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const CX of this.output.tracks)
            if (void 0 === CX.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, oX.M)(this.writer), (0, oX.M)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = lX(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const CX of this.output.tracks) CX.isVideoTrack() && CX.metadata.decoderConfig ? this.getVideoTrackData(CX, CX.metadata.primingPacket ?? null, {
          decoderConfig: CX.metadata.decoderConfig
        }) : CX.isAudioTrack() && CX.metadata.decoderConfig && this.getAudioTrackData(CX, CX.metadata.primingPacket ?? null, {
          decoderConfig: CX.metadata.decoderConfig
        });
        XX()
      }
      allTracksAreKnown() {
        for (const XX of this.output.tracks)
          if (!XX.source._closed && !this.trackDatas.some((RX => RX.track === XX))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const XX = this.trackDatas.map((XX => {
          if ("video" === XX.type) return XX.info.decoderConfig.codec;
          if ("audio" === XX.type) return XX.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [XX.track.source._codec]
        }));
        return (XX => {
          let RX = (XX.hasVideo ? "video/" : XX.hasAudio ? "audio/" : "application/") + (XX.isQuickTime ? "quicktime" : "mp4");
          XX.codecStrings.length > 0 && (RX += `; codecs="${[...new Set(XX.codecStrings)].join(", ")}"`);
          return RX
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((XX => "video" === XX.type)),
          hasAudio: this.trackDatas.some((XX => "audio" === XX.type)),
          codecStrings: XX
        })
      }
      getVideoTrackData(XX, RX, CX) {
        const fX = this.trackDatas.find((RX => RX.track === XX));
        if (fX) return fX;
        (0, aX.Y)(CX, XX.source._codec), (0, oX.M)(CX), (0, oX.M)(CX.decoderConfig);
        const nX = {
          ...CX.decoderConfig
        };
        (0, oX.M)(void 0 !== nX.codedWidth), (0, oX.M)(void 0 !== nX.codedHeight);
        let AX = !1;
        if ("avc" !== XX.source._codec || nX.description) {
          if ("hevc" === XX.source._codec && !nX.description) {
            if (!RX) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const XX = (0, NX.N)(RX.data);
            if (!XX) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            nX.description = (0, NX.ob)(XX), AX = !0
          }
        } else {
          if (!RX) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const XX = (0, NX.J)(RX.data);
          if (!XX) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          nX.description = (0, NX.nb)(XX), AX = !0
        }
        const iX = (0, oX.hb)(1 / (XX.metadata.frameRate ?? cC), 1e6).den,
          LX = nX.displayAspectWidth,
          cX = nX.displayAspectHeight,
          dX = void 0 === LX || void 0 === cX ? {
            num: 1,
            den: 1
          } : (0, oX.jd)({
            num: LX * nX.codedHeight,
            den: cX * nX.codedWidth
          }),
          hX = "ap4h" === nX.codec || "ap4x" === nX.codec,
          PX = {
            muxer: this,
            track: XX,
            type: "video",
            info: {
              width: nX.codedWidth,
              height: nX.codedHeight,
              pixelAspectRatio: dX,
              decoderConfig: nX,
              requiresAnnexBTransformation: AX,
              hasAlphaChannel: hX
            },
            timescale: iX,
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
            avgBitrate: XX.source._nominalBitrate ?? XX.metadata.averageBitrate ?? 0,
            maxBitrate: XX.source._nominalBitrate ?? XX.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(PX), this.trackDatas.sort(((XX, RX) => XX.track.id - RX.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), PX
      }
      getAudioTrackData(XX, RX, CX) {
        const nX = this.trackDatas.find((RX => RX.track === XX));
        if (nX) return nX;
        (0, aX.Q)(CX, XX.source._codec), (0, oX.M)(CX), (0, oX.M)(CX.decoderConfig);
        const AX = {
          ...CX.decoderConfig
        };
        let LX = !1;
        if ("aac" === XX.source._codec && !AX.description) {
          if (!RX) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const XX = LC(iX.tempFromBytes(RX.data));
          if (!XX) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const CX = fX.i[XX.samplingFrequencyIndex],
            aX = fX.e[XX.channelConfiguration];
          if (void 0 === CX || void 0 === aX) throw new Error("Invalid ADTS frame header.");
          AX.description = (0, fX.j)({
            objectType: XX.objectType,
            outputSampleRate: CX,
            outputNumberOfChannels: aX
          }), LX = !0
        }
        if (!RX) {
          if ("ac3" === XX.source._codec || "eac3" === XX.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === XX.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const cX = {
          muxer: this,
          track: XX,
          type: "audio",
          info: {
            numberOfChannels: CX.decoderConfig.numberOfChannels,
            sampleRate: CX.decoderConfig.sampleRate,
            decoderConfig: AX,
            requiresPcmTransformation: !this.isFragmented && aX.n.includes(XX.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: LX,
            primingPacket: RX
          },
          timescale: AX.sampleRate,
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
          avgBitrate: XX.source._nominalBitrate ?? XX.metadata.averageBitrate ?? 0,
          maxBitrate: XX.source._nominalBitrate ?? XX.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(cX), this.trackDatas.sort(((XX, RX) => XX.track.id - RX.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), cX
      }
      getSubtitleTrackData(XX, RX) {
        const CX = this.trackDatas.find((RX => RX.track === XX));
        if (CX) return CX;
        (0, aX.U)(RX), (0, oX.M)(RX), (0, oX.M)(RX.config);
        const fX = {
          muxer: this,
          track: XX,
          type: "subtitle",
          info: {
            config: RX.config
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
          avgBitrate: XX.source._nominalBitrate ?? XX.metadata.averageBitrate ?? 0,
          maxBitrate: XX.source._nominalBitrate ?? XX.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(fX), this.trackDatas.sort(((XX, RX) => XX.track.id - RX.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), fX
      }
      async addEncodedVideoPacket(XX, RX, CX) {
        const fX = await this.mutex.acquire();
        try {
          const fX = this.getVideoTrackData(XX, RX, CX);
          let aX = RX.data;
          if (fX.info.requiresAnnexBTransformation) {
            const XX = [...(0, NX.Y)(aX)].map((XX => aX.subarray(XX.offset, XX.offset + XX.length)));
            if (0 === XX.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            aX = (0, NX.w)(XX, 4)
          }
          this.validateTimestamp(fX.track, RX.timestamp, "key" === RX.type);
          const nX = this.createSampleForTrack(fX, aX, RX.timestamp, RX.duration, RX.type);
          await this.registerSample(fX, nX)
        } finally {
          fX()
        }
      }
      async addEncodedAudioPacket(XX, RX, CX) {
        const fX = await this.mutex.acquire();
        try {
          const fX = this.getAudioTrackData(XX, RX, CX);
          let nX = RX.data;
          if (fX.info.requiresAdtsStripping) {
            const XX = LC(iX.tempFromBytes(nX));
            if (!XX) throw new Error("Expected ADTS frame, didn't get one.");
            const RX = null === XX.crcCheck ? 7 : 9;
            nX = nX.subarray(RX)
          }
          this.validateTimestamp(fX.track, RX.timestamp, "key" === RX.type);
          let AX = RX.timestamp,
            oX = RX.duration;
          if (fX.info.requiresPcmTransformation) {
            const XX = (0, aX.M)(fX.info.decoderConfig.codec).sampleSize * fX.info.numberOfChannels;
            if (oX = nX.byteLength / XX / fX.info.sampleRate, null !== fX.info.expectedNextPcmPacketTimestamp) {
              const XX = AX - fX.info.expectedNextPcmPacketTimestamp;
              if (XX < .01) AX = fX.info.expectedNextPcmPacketTimestamp;
              else {
                const RX = await this.padWithSilence(fX, fX.info.expectedNextPcmPacketTimestamp, XX);
                AX = fX.info.expectedNextPcmPacketTimestamp + RX
              }
            }
            fX.info.expectedNextPcmPacketTimestamp = AX + oX
          }
          const LX = this.createSampleForTrack(fX, nX, AX, oX, RX.type);
          await this.registerSample(fX, LX)
        } finally {
          fX()
        }
      }
      async padWithSilence(XX, RX, CX) {
        const fX = hC(CX, XX.timescale);
        if (CX = fX / XX.timescale, fX > 0) {
          const {
            sampleSize: nX,
            silentValue: AX
          } = (0, aX.M)(XX.info.decoderConfig.codec), oX = fX * XX.info.numberOfChannels, iX = new Uint8Array(nX * oX).fill(AX), LX = this.createSampleForTrack(XX, new Uint8Array(iX.buffer), RX, CX, "key");
          await this.registerSample(XX, LX)
        }
        return CX
      }
      async addSubtitleCue(XX, RX, CX) {
        const fX = await this.mutex.acquire();
        try {
          const fX = this.getSubtitleTrackData(XX, CX);
          this.validateTimestamp(fX.track, RX.timestamp, !0), "webvtt" === XX.source._codec && (fX.cueQueue.push(RX), await this.processWebVTTCues(fX, RX.timestamp))
        } finally {
          fX()
        }
      }
      async processWebVTTCues(XX, RX) {
        for (; XX.cueQueue.length > 0;) {
          XX.lastCueEndTimestamp ??= Math.min(0, XX.cueQueue[0].timestamp);
          const CX = new Set([]);
          for (const LX of XX.cueQueue)(0, oX.M)(LX.timestamp <= RX), (0, oX.M)(XX.lastCueEndTimestamp <= LX.timestamp + LX.duration), CX.add(Math.max(LX.timestamp, XX.lastCueEndTimestamp)), CX.add(LX.timestamp + LX.duration);
          const fX = [...CX].sort(((XX, RX) => XX - RX)),
            aX = fX[0],
            nX = fX[1] ?? aX;
          if (RX < nX) break;
          if (XX.lastCueEndTimestamp < aX) {
            this.auxWriter.seek(0);
            const RX = YR();
            this.auxBoxWriter.writeBox(RX);
            const CX = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              fX = this.createSampleForTrack(XX, CX, XX.lastCueEndTimestamp, aX - XX.lastCueEndTimestamp, "key");
            await this.registerSample(XX, fX), XX.lastCueEndTimestamp = aX
          }
          this.auxWriter.seek(0);
          for (let RX = 0; RX < XX.cueQueue.length; RX++) {
            const CX = XX.cueQueue[RX];
            if (CX.timestamp >= nX) break;
            bX.f.lastIndex = 0;
            const fX = bX.f.test(CX.text),
              AX = CX.timestamp + CX.duration;
            let oX = XX.cueToSourceId.get(CX);
            if (void 0 === oX && nX < AX && (oX = XX.nextSourceId++, XX.cueToSourceId.set(CX, oX)), CX.notes) {
              const XX = IR(CX.notes);
              this.auxBoxWriter.writeBox(XX)
            }
            const iX = DR(CX.text, fX ? aX : null, CX.identifier ?? null, CX.settings ?? null, oX ?? null);
            this.auxBoxWriter.writeBox(iX), AX === nX && XX.cueQueue.splice(RX--, 1)
          }
          const AX = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            iX = this.createSampleForTrack(XX, AX, aX, nX - aX, "key");
          await this.registerSample(XX, iX), XX.lastCueEndTimestamp = nX
        }
      }
      createSampleForTrack(XX, RX, CX, fX, aX) {
        return {
          timestamp: CX,
          decodeTimestamp: CX,
          duration: fX,
          data: RX,
          size: RX.byteLength,
          type: aX,
          timescaleUnitsToNextSample: hC(fX, XX.timescale)
        }
      }
      processTimestamps(XX, RX) {
        if (0 === XX.timestampProcessingQueue.length) return;
        if ("audio" === XX.type && XX.info.requiresPcmTransformation) {
          (0, oX.M)(!this.isFragmented), XX.startTimestampOffset ??= XX.timestampProcessingQueue[0].timestamp;
          let RX = 0;
          for (let CX = 0; CX < XX.timestampProcessingQueue.length; CX++) {
            const fX = XX.timestampProcessingQueue[CX];
            RX += hC(fX.duration, XX.timescale)
          }
          if (0 === XX.timeToSampleTable.length) XX.timeToSampleTable.push({
            sampleCount: RX,
            sampleDelta: 1
          });
          else {
            (0, oX.dc)(XX.timeToSampleTable).sampleCount += RX
          }
          return void(XX.timestampProcessingQueue.length = 0)
        }
        const CX = XX.timestampProcessingQueue.map((XX => XX.timestamp)).sort(((XX, RX) => XX - RX));
        this.isFragmented ? XX.startTimestampOffset ??= Math.min(CX[0], 0) : XX.startTimestampOffset ??= CX[0];
        for (let fX = 0; fX < XX.timestampProcessingQueue.length; fX++) {
          const RX = XX.timestampProcessingQueue[fX];
          RX.decodeTimestamp = CX[fX];
          const aX = hC(RX.timestamp - RX.decodeTimestamp, XX.timescale),
            nX = hC(RX.duration, XX.timescale);
          if (null !== XX.lastTimescaleUnits) {
            (0, oX.M)(XX.lastSample);
            const CX = hC(RX.decodeTimestamp, XX.timescale, !1),
              fX = Math.round(CX - XX.lastTimescaleUnits);
            if ((0, oX.M)(fX >= 0), XX.lastTimescaleUnits += fX, XX.lastSample.timescaleUnitsToNextSample = fX, !this.isFragmented) {
              let RX = (0, oX.dc)(XX.timeToSampleTable);
              if ((0, oX.M)(RX), 1 === RX.sampleCount) {
                RX.sampleDelta = fX;
                const CX = XX.timeToSampleTable[XX.timeToSampleTable.length - 2];
                CX && CX.sampleDelta === fX && (CX.sampleCount++, XX.timeToSampleTable.pop(), RX = CX)
              } else RX.sampleDelta !== fX && (RX.sampleCount--, XX.timeToSampleTable.push(RX = {
                sampleCount: 1,
                sampleDelta: fX
              }));
              RX.sampleDelta === nX ? RX.sampleCount++ : XX.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: nX
              });
              const CX = (0, oX.dc)(XX.compositionTimeOffsetTable);
              (0, oX.M)(CX), CX.sampleCompositionTimeOffset === aX ? CX.sampleCount++ : XX.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: aX
              })
            }
          } else XX.lastTimescaleUnits = hC(RX.decodeTimestamp, XX.timescale, !1), this.isFragmented || (XX.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: nX
          }), XX.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: aX
          }));
          XX.lastSample = RX
        }
        if (XX.timestampProcessingQueue.length = 0, (0, oX.M)(XX.lastSample), (0, oX.M)(null !== XX.lastTimescaleUnits), void 0 !== RX && 0 === XX.lastSample.timescaleUnitsToNextSample) {
          (0, oX.M)("key" === RX.type);
          const CX = hC(RX.timestamp, XX.timescale, !1),
            fX = Math.round(CX - XX.lastTimescaleUnits);
          XX.lastSample.timescaleUnitsToNextSample = fX
        }
      }
      async registerSample(XX, RX) {
        "key" === RX.type && this.processTimestamps(XX, RX), XX.timestampProcessingQueue.push(RX), this.isFragmented ? (XX.sampleQueue.push(RX), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(XX, RX) : await this.addSampleToTrack(XX, RX)
      }
      async addSampleToTrack(XX, RX) {
        if (!this.isFragmented && (XX.samples.push(RX), "reserve" === this.fastStart)) {
          const RX = XX.track.metadata.maximumPacketCount;
          if ((0, oX.M)(void 0 !== RX), XX.samples.length > RX) throw new Error(`Track #${XX.track.id} has already reached the maximum packet count (${RX}). Either add less packets or increase the maximum packet count.`)
        }
        let CX = !1;
        if (XX.currentChunk) {
          XX.currentChunk.startTimestamp = Math.min(XX.currentChunk.startTimestamp, RX.timestamp);
          const fX = RX.timestamp - XX.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const aX = this.trackDatas.every((CX => {
              if (XX === CX) return "key" === RX.type;
              const fX = CX.sampleQueue[0];
              return fX ? "key" === fX.type : CX.closed
            }));
            fX >= this.minimumFragmentDuration && aX && RX.timestamp > this.maxWrittenTimestamp && (CX = !0, await this.finalizeFragment())
          } else CX = fX >= .5
        } else CX = !0;
        CX && (XX.currentChunk && await this.finalizeCurrentChunk(XX), XX.currentChunk = {
          startTimestamp: RX.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, oX.M)(XX.currentChunk), XX.currentChunk.samples.push(RX), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, RX.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, RX.timestamp + RX.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, RX.timestamp))
      }
      async finalizeCurrentChunk(XX) {
        if ((0, oX.M)(!this.isFragmented), (0, oX.M)(this.writer), !XX.currentChunk) return;
        XX.finalizedChunks.push(XX.currentChunk), this.finalizedChunks.push(XX.currentChunk);
        let RX = XX.currentChunk.samples.length;
        if ("audio" === XX.type && XX.info.requiresPcmTransformation && (RX = XX.currentChunk.samples.reduce(((RX, CX) => RX + hC(CX.duration, XX.timescale)), 0)), 0 !== XX.compactlyCodedChunkTable.length && (0, oX.dc)(XX.compactlyCodedChunkTable).samplesPerChunk === RX || XX.compactlyCodedChunkTable.push({
            firstChunk: XX.finalizedChunks.length,
            samplesPerChunk: RX
          }), "in-memory" !== this.fastStart) {
          XX.currentChunk.offset = this.writer.getPos();
          for (const RX of XX.currentChunk.samples)(0, oX.M)(RX.data), this.writer.write(RX.data), RX.data = null;
          await this.writer.flush()
        } else XX.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, oX.M)(this.isFragmented), XX || this.allTracksAreKnown()) XX: for (;;) {
          let RX = null,
            CX = 1 / 0;
          for (const aX of this.trackDatas) {
            if (!XX && 0 === aX.sampleQueue.length && !aX.closed) break XX;
            aX.sampleQueue.length > 0 && aX.sampleQueue[0].timestamp < CX && (RX = aX, CX = aX.sampleQueue[0].timestamp)
          }
          if (!RX) break;
          const fX = RX.sampleQueue.shift();
          await this.addSampleToTrack(RX, fX)
        }
      }
      async finalizeFragment() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, oX.M)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const XX = this.initBoxWriter ?? this.boxWriter;
          (0, oX.M)(XX), this.formatOptions.onMoov && XX.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const RX = YX(this);
          if (XX.writeBox(RX), this.formatOptions.onMoov) {
            const {
              data: RX,
              start: CX
            } = XX.writer.stopTrackingWrites();
            this.formatOptions.onMoov(RX, CX)
          }
          if (this.isCmaf) {
            (0, oX.M)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new TX(this.writer);
            const XX = this.boxWriter.measureBox(KX()),
              RX = this.boxWriter.measureBox(qX(this, 0));
            this.segmentHeaderSize = XX + RX, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, oX.M)(this.writer), (0, oX.M)(this.boxWriter);
        const RX = this.trackDatas.filter((XX => XX.currentChunk));
        if (0 === RX.length) return void(XX && await this.writer.flush());
        const CX = this.nextFragmentNumber++,
          fX = FR(CX, RX),
          aX = this.writer.getPos(),
          nX = aX + this.boxWriter.measureBox(fX);
        let AX = nX + 8,
          iX = 1 / 0;
        for (let PX = 0; PX < RX.length; PX++) {
          const XX = RX[PX];
          (0, oX.M)(XX.currentChunk), (0, oX.M)(null !== XX.startTimestampOffset), XX.currentChunk.offset = AX, XX.currentChunk.moofOffset = aX, XX.currentChunk.trafIndex = PX, XX.currentChunk.startTimestamp -= XX.startTimestampOffset;
          for (const RX of XX.currentChunk.samples) AX += RX.size, RX.timestamp -= XX.startTimestampOffset, RX.decodeTimestamp -= XX.startTimestampOffset;
          iX = Math.min(iX, XX.currentChunk.startTimestamp)
        }
        const LX = AX - nX,
          cX = LX >= 2 ** 32;
        if (cX)
          for (const oX of RX) oX.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const dX = FR(CX, RX);
        if (this.boxWriter.writeBox(dX), this.formatOptions.onMoof) {
          const {
            data: XX,
            start: RX
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(XX, RX, iX)
        }(0, oX.M)(this.writer.getPos() === nX), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const hX = lX(cX);
        hX.size = LX, this.boxWriter.writeBox(hX), this.writer.seek(nX + (cX ? 16 : 8));
        for (const oX of RX)
          for (const XX of oX.currentChunk.samples) this.writer.write(XX.data), XX.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: XX,
            start: RX
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(XX, RX)
        }
        for (const oX of RX) oX.finalizedChunks.push(oX.currentChunk), this.finalizedChunks.push(oX.currentChunk), oX.currentChunk = null;
        XX && await this.writer.flush()
      }
      async registerSampleFastStartReserve(XX, RX) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(XX, RX)) : XX.sampleQueue.push(RX)
      }
      async createFastStartReserveMdat() {
        (0, oX.M)(this.writer), (0, oX.M)(this.boxWriter), this.ensureOneEnabledTrack();
        const XX = YX(this),
          RX = this.boxWriter.measureBox(XX) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, oX.M)(null !== this.ftypSize), this.writer.seek(this.ftypSize + RX), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = lX(!0), this.boxWriter.writeBox(this.mdat);
        for (const CX of this.trackDatas) {
          for (const XX of CX.sampleQueue) await this.addSampleToTrack(CX, XX);
          CX.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, oX.M)("reserve" === this.fastStart);
        let XX = 0;
        for (const RX of this.trackDatas) {
          const CX = RX.track.metadata.maximumPacketCount;
          (0, oX.M)(void 0 !== CX), XX += 8 * Math.ceil(2 / 3 * CX), XX += 4 * CX, XX += 8 * Math.ceil(2 / 3 * CX), XX += 12 * Math.ceil(2 / 3 * CX), XX += 4 * CX, XX += 8 * CX
        }
        return XX
      }
      async onTrackClose(XX) {
        const RX = await this.mutex.acquire(),
          CX = this.trackDatas.find((RX => RX.track === XX));
        CX && (CX.closed = !0, "subtitle" === CX.type && "webvtt" === XX.source._codec && await this.processWebVTTCues(CX, 1 / 0), this.processTimestamps(CX)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), RX()
      }
      ensureOneEnabledTrack() {
        for (const XX of ["video", "audio", "subtitle"]) {
          const RX = this.trackDatas.filter((RX => RX.type === XX));
          if (0 === RX.length) continue;
          if (!RX.some((XX => !1 !== XX.track.metadata.disposition?.default))) {
            const XX = RX[0];
            XX.track.metadata.disposition = {
              ...XX.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, oX.M)(this.isFragmented);
        const XX = await this.mutex.acquire();
        try {
          for (const XX of this.trackDatas) "subtitle" === XX.type && "webvtt" === XX.track.source._codec && await this.processWebVTTCues(XX, 1 / 0), this.processTimestamps(XX);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          XX()
        }
      }
      async finalize() {
        const XX = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const CX of this.trackDatas) CX.closed = !0, "subtitle" === CX.type && "webvtt" === CX.track.source._codec && await this.processWebVTTCues(CX, 1 / 0), this.processTimestamps(CX);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const CX of this.trackDatas) {
            await this.finalizeCurrentChunk(CX);
            const XX = PC(CX);
            if (XX > 0) {
              let RX = 0;
              for (const XX of CX.samples) RX += XX.size;
              CX.avgBitrate = Math.round(8 * RX / XX)
            } else CX.avgBitrate = 0;
            let RX = 0,
              fX = 0,
              aX = 0;
            for (let nX = 0; nX < CX.samples.length; nX++) {
              const XX = CX.samples[nX];
              for (fX += XX.size; XX.decodeTimestamp - CX.samples[RX].decodeTimestamp >= 1;) fX -= CX.samples[RX].size, RX++;
              aX = Math.max(aX, fX)
            }
            if (CX.maxBitrate = 8 * aX, null !== CX.startTimestampOffset)
              for (let nX = 0; nX < CX.samples.length; nX++) {
                const XX = CX.samples[nX];
                XX.timestamp -= CX.startTimestampOffset, XX.decodeTimestamp -= CX.startTimestampOffset
              }
          }
        if ((0, oX.M)(this.writer), (0, oX.M)(this.boxWriter), "in-memory" === this.fastStart) {
          let XX;
          this.mdat = lX(!1);
          for (let CX = 0; CX < 2; CX++) {
            const RX = YX(this),
              CX = this.boxWriter.measureBox(RX);
            XX = this.boxWriter.measureBox(this.mdat);
            let fX = this.writer.getPos() + CX + XX;
            for (const aX of this.finalizedChunks) {
              aX.offset = fX;
              for (const {
                  data: RX
                }
                of aX.samples)(0, oX.M)(RX), fX += RX.byteLength, XX += RX.byteLength
            }
            if (fX < 2 ** 32) break;
            XX >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const RX = YX(this);
          if (this.boxWriter.writeBox(RX), this.formatOptions.onMoov) {
            const {
              data: XX,
              start: RX
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(XX, RX)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = XX, this.boxWriter.writeBox(this.mdat);
          for (const CX of this.finalizedChunks)
            for (const XX of CX.samples)(0, oX.M)(XX.data), this.writer.write(XX.data), XX.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: XX,
              start: RX
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(XX, RX)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const XX = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(KX()), this.boxWriter.writeBox(qX(this, XX))
          } else {
            const XX = this.writer.getPos(),
              CX = (RX = this.trackDatas, mX("mfra", void 0, [...RX.map(qR), lR()]));
            this.boxWriter.writeBox(CX);
            const fX = this.writer.getPos() - XX;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(fX)
          }
        else {
          (0, oX.M)(this.mdat);
          const XX = this.boxWriter.offsets.get(this.mdat);
          (0, oX.M)(void 0 !== XX);
          const RX = this.writer.getPos() - XX;
          if (this.mdat.size = RX, this.mdat.largeSize = RX >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: XX,
              start: RX
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(XX, RX)
          }
          const CX = YX(this);
          if ("reserve" === this.fastStart) {
            (0, oX.M)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(CX);
            const XX = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: XX
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(CX);
          if (this.formatOptions.onMoov) {
            const {
              data: XX,
              start: RX
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(XX, RX)
          }
        }
        var RX;
        XX()
      }
    }
    class NC {
      constructor(XX) {
        this.value = XX
      }
    }
    class eC {
      constructor(XX) {
        this.value = XX
      }
    }
    class bC {
      constructor(XX) {
        this.value = XX
      }
    }
    class QC {
      constructor(XX) {
        this.value = XX
      }
    }
    var TC;
    ! function(XX) {
      XX[XX.EBML = 440786851] = "EBML", XX[XX.EBMLVersion = 17030] = "EBMLVersion", XX[XX.EBMLReadVersion = 17143] = "EBMLReadVersion", XX[XX.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", XX[XX.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", XX[XX.DocType = 17026] = "DocType", XX[XX.DocTypeVersion = 17031] = "DocTypeVersion", XX[XX.DocTypeReadVersion = 17029] = "DocTypeReadVersion", XX[XX.Void = 236] = "Void", XX[XX.Segment = 408125543] = "Segment", XX[XX.SeekHead = 290298740] = "SeekHead", XX[XX.Seek = 19899] = "Seek", XX[XX.SeekID = 21419] = "SeekID", XX[XX.SeekPosition = 21420] = "SeekPosition", XX[XX.Duration = 17545] = "Duration", XX[XX.Info = 357149030] = "Info", XX[XX.TimestampScale = 2807729] = "TimestampScale", XX[XX.MuxingApp = 19840] = "MuxingApp", XX[XX.WritingApp = 22337] = "WritingApp", XX[XX.Tracks = 374648427] = "Tracks", XX[XX.TrackEntry = 174] = "TrackEntry", XX[XX.TrackNumber = 215] = "TrackNumber", XX[XX.TrackUID = 29637] = "TrackUID", XX[XX.TrackType = 131] = "TrackType", XX[XX.FlagEnabled = 185] = "FlagEnabled", XX[XX.FlagDefault = 136] = "FlagDefault", XX[XX.FlagForced = 21930] = "FlagForced", XX[XX.FlagOriginal = 21934] = "FlagOriginal", XX[XX.FlagHearingImpaired = 21931] = "FlagHearingImpaired", XX[XX.FlagVisualImpaired = 21932] = "FlagVisualImpaired", XX[XX.FlagCommentary = 21935] = "FlagCommentary", XX[XX.FlagLacing = 156] = "FlagLacing", XX[XX.Name = 21358] = "Name", XX[XX.Language = 2274716] = "Language", XX[XX.LanguageBCP47 = 2274717] = "LanguageBCP47", XX[XX.CodecID = 134] = "CodecID", XX[XX.CodecPrivate = 25506] = "CodecPrivate", XX[XX.CodecDelay = 22186] = "CodecDelay", XX[XX.SeekPreRoll = 22203] = "SeekPreRoll", XX[XX.DefaultDuration = 2352003] = "DefaultDuration", XX[XX.Video = 224] = "Video", XX[XX.PixelWidth = 176] = "PixelWidth", XX[XX.PixelHeight = 186] = "PixelHeight", XX[XX.DisplayWidth = 21680] = "DisplayWidth", XX[XX.DisplayHeight = 21690] = "DisplayHeight", XX[XX.DisplayUnit = 21682] = "DisplayUnit", XX[XX.AlphaMode = 21440] = "AlphaMode", XX[XX.Audio = 225] = "Audio", XX[XX.SamplingFrequency = 181] = "SamplingFrequency", XX[XX.Channels = 159] = "Channels", XX[XX.BitDepth = 25188] = "BitDepth", XX[XX.SimpleBlock = 163] = "SimpleBlock", XX[XX.BlockGroup = 160] = "BlockGroup", XX[XX.Block = 161] = "Block", XX[XX.BlockAdditions = 30113] = "BlockAdditions", XX[XX.BlockMore = 166] = "BlockMore", XX[XX.BlockAdditional = 165] = "BlockAdditional", XX[XX.BlockAddID = 238] = "BlockAddID", XX[XX.BlockDuration = 155] = "BlockDuration", XX[XX.ReferenceBlock = 251] = "ReferenceBlock", XX[XX.Cluster = 524531317] = "Cluster", XX[XX.Timestamp = 231] = "Timestamp", XX[XX.Cues = 475249515] = "Cues", XX[XX.CuePoint = 187] = "CuePoint", XX[XX.CueTime = 179] = "CueTime", XX[XX.CueTrackPositions = 183] = "CueTrackPositions", XX[XX.CueTrack = 247] = "CueTrack", XX[XX.CueClusterPosition = 241] = "CueClusterPosition", XX[XX.Colour = 21936] = "Colour", XX[XX.MatrixCoefficients = 21937] = "MatrixCoefficients", XX[XX.TransferCharacteristics = 21946] = "TransferCharacteristics", XX[XX.Primaries = 21947] = "Primaries", XX[XX.Range = 21945] = "Range", XX[XX.Projection = 30320] = "Projection", XX[XX.ProjectionType = 30321] = "ProjectionType", XX[XX.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", XX[XX.ProjectionPosePitch = 30324] = "ProjectionPosePitch", XX[XX.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", XX[XX.Attachments = 423732329] = "Attachments", XX[XX.AttachedFile = 24999] = "AttachedFile", XX[XX.FileDescription = 18046] = "FileDescription", XX[XX.FileName = 18030] = "FileName", XX[XX.FileMediaType = 18016] = "FileMediaType", XX[XX.FileData = 18012] = "FileData", XX[XX.FileUID = 18094] = "FileUID", XX[XX.Chapters = 272869232] = "Chapters", XX[XX.Tags = 307544935] = "Tags", XX[XX.Tag = 29555] = "Tag", XX[XX.Targets = 25536] = "Targets", XX[XX.TargetTypeValue = 26826] = "TargetTypeValue", XX[XX.TargetType = 25546] = "TargetType", XX[XX.TagTrackUID = 25541] = "TagTrackUID", XX[XX.TagEditionUID = 25545] = "TagEditionUID", XX[XX.TagChapterUID = 25540] = "TagChapterUID", XX[XX.TagAttachmentUID = 25542] = "TagAttachmentUID", XX[XX.SimpleTag = 26568] = "SimpleTag", XX[XX.TagName = 17827] = "TagName", XX[XX.TagLanguage = 17530] = "TagLanguage", XX[XX.TagString = 17543] = "TagString", XX[XX.TagBinary = 17541] = "TagBinary", XX[XX.ContentEncodings = 28032] = "ContentEncodings", XX[XX.ContentEncoding = 25152] = "ContentEncoding", XX[XX.ContentEncodingOrder = 20529] = "ContentEncodingOrder", XX[XX.ContentEncodingScope = 20530] = "ContentEncodingScope", XX[XX.ContentCompression = 20532] = "ContentCompression", XX[XX.ContentCompAlgo = 16980] = "ContentCompAlgo", XX[XX.ContentCompSettings = 16981] = "ContentCompSettings", XX[XX.ContentEncryption = 20533] = "ContentEncryption"
    }(TC || (TC = {}));
    TC.EBML, TC.Segment, TC.SeekHead, TC.Info, TC.Cluster, TC.Tracks, TC.Cues, TC.Attachments, TC.Chapters, TC.Tags;
    const uC = XX => XX < 256 ? 1 : XX < 65536 ? 2 : XX < 1 << 24 ? 3 : XX < 2 ** 32 ? 4 : XX < 2 ** 40 ? 5 : 6,
      jC = XX => XX < 256n ? 1 : XX < 65536n ? 2 : XX < 1n << 24n ? 3 : XX < 1n << 32n ? 4 : XX < 1n << 40n ? 5 : XX < 1n << 48n ? 6 : XX < 1n << 56n ? 7 : 8,
      SC = XX => XX >= -64 && XX < 64 ? 1 : XX >= -8192 && XX < 8192 ? 2 : XX >= -1048576 && XX < 1 << 20 ? 3 : XX >= -(1 << 27) && XX < 1 << 27 ? 4 : XX >= -(2 ** 34) && XX < 2 ** 34 ? 5 : 6;
    class zC {
      constructor(XX) {
        this.writer = XX, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(XX) {
        this.helperView.setUint8(0, XX), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(XX) {
        this.helperView.setFloat32(0, XX, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(XX) {
        this.helperView.setFloat64(0, XX, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uC(XX),
          CX = 0;
        switch (RX) {
          case 6:
            this.helperView.setUint8(CX++, XX / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(CX++, XX / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(CX++, XX >> 24);
          case 3:
            this.helperView.setUint8(CX++, XX >> 16);
          case 2:
            this.helperView.setUint8(CX++, XX >> 8);
          case 1:
            this.helperView.setUint8(CX++, XX);
            break;
          default:
            throw new Error("Bad unsigned int size " + RX)
        }
        this.writer.write(this.helper.subarray(0, CX))
      }
      writeUnsignedBigInt(XX) {
        let RX = 0;
        for (let CX = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jC(XX)) - 1; CX >= 0; CX--) this.helperView.setUint8(RX++, Number(XX >> BigInt(8 * CX) & 0xffn));
        this.writer.write(this.helper.subarray(0, RX))
      }
      writeSignedInt(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SC(XX);
        XX < 0 && (XX += 2 ** (8 * RX)), this.writeUnsignedInt(XX, RX)
      }
      writeVarInt(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (XX => {
            if (XX < 127) return 1;
            if (XX < 16383) return 2;
            if (XX < 2097151) return 3;
            if (XX < 268435455) return 4;
            if (XX < 2 ** 35 - 1) return 5;
            if (XX < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + XX)
          })(XX),
          CX = 0;
        switch (RX) {
          case 1:
            this.helperView.setUint8(CX++, 128 | XX);
            break;
          case 2:
            this.helperView.setUint8(CX++, 64 | XX >> 8), this.helperView.setUint8(CX++, XX);
            break;
          case 3:
            this.helperView.setUint8(CX++, 32 | XX >> 16), this.helperView.setUint8(CX++, XX >> 8), this.helperView.setUint8(CX++, XX);
            break;
          case 4:
            this.helperView.setUint8(CX++, 16 | XX >> 24), this.helperView.setUint8(CX++, XX >> 16), this.helperView.setUint8(CX++, XX >> 8), this.helperView.setUint8(CX++, XX);
            break;
          case 5:
            this.helperView.setUint8(CX++, 8 | XX / 2 ** 32 & 7), this.helperView.setUint8(CX++, XX >> 24), this.helperView.setUint8(CX++, XX >> 16), this.helperView.setUint8(CX++, XX >> 8), this.helperView.setUint8(CX++, XX);
            break;
          case 6:
            this.helperView.setUint8(CX++, 4 | XX / 2 ** 40 & 3), this.helperView.setUint8(CX++, XX / 2 ** 32 | 0), this.helperView.setUint8(CX++, XX >> 24), this.helperView.setUint8(CX++, XX >> 16), this.helperView.setUint8(CX++, XX >> 8), this.helperView.setUint8(CX++, XX);
            break;
          default:
            throw new Error("Bad EBML varint size " + RX)
        }
        this.writer.write(this.helper.subarray(0, CX))
      }
      writeAsciiString(XX) {
        this.writer.write(new Uint8Array(XX.split("").map((XX => XX.charCodeAt(0)))))
      }
      writeEBML(XX) {
        if (null !== XX)
          if (XX instanceof Uint8Array) this.writer.write(XX);
          else if (Array.isArray(XX))
          for (const RX of XX) this.writeEBML(RX);
        else if (this.offsets.set(XX, this.writer.getPos()), this.writeUnsignedInt(XX.id), Array.isArray(XX.data)) {
          const RX = this.writer.getPos(),
            CX = -1 === XX.size ? 1 : XX.size ?? 4; - 1 === XX.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + CX);
          const fX = this.writer.getPos();
          if (this.dataOffsets.set(XX, fX), this.writeEBML(XX.data), -1 !== XX.size) {
            const XX = this.writer.getPos() - fX,
              aX = this.writer.getPos();
            this.writer.seek(RX), this.writeVarInt(XX, CX), this.writer.seek(aX)
          }
        } else if ("number" === typeof XX.data) {
          const RX = XX.size ?? uC(XX.data);
          this.writeVarInt(RX), this.writeUnsignedInt(XX.data, RX)
        } else if ("bigint" === typeof XX.data) {
          const RX = XX.size ?? jC(XX.data);
          this.writeVarInt(RX), this.writeUnsignedBigInt(XX.data, RX)
        } else if ("string" === typeof XX.data) this.writeVarInt(XX.data.length), this.writeAsciiString(XX.data);
        else if (XX.data instanceof Uint8Array) this.writeVarInt(XX.data.byteLength, XX.size), this.writer.write(XX.data);
        else if (XX.data instanceof NC) this.writeVarInt(4), this.writeFloat32(XX.data.value);
        else if (XX.data instanceof eC) this.writeVarInt(8), this.writeFloat64(XX.data.value);
        else if (XX.data instanceof bC) {
          const RX = XX.size ?? SC(XX.data.value);
          this.writeVarInt(RX), this.writeSignedInt(XX.data.value, RX)
        } else if (XX.data instanceof QC) {
          const RX = oX.nd.encode(XX.data.value);
          this.writeVarInt(RX.length), this.writer.write(RX)
        } else(0, oX.J)(XX.data)
      }
    }
    const WC = {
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
    const ZC = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class JC extends GX {
      constructor(XX, RX) {
        super(XX), this.trackDatas = [], this.allTracksKnown = (0, oX.Fc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = RX
      }
      async start() {
        const XX = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new zC(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const RX of this.output.tracks) RX.isVideoTrack() && RX.metadata.decoderConfig ? this.getVideoTrackData(RX, RX.metadata.primingPacket ?? null, {
          decoderConfig: RX.metadata.decoderConfig
        }) : RX.isAudioTrack() && RX.metadata.decoderConfig && this.getAudioTrackData(RX, RX.metadata.primingPacket ?? null, {
          decoderConfig: RX.metadata.decoderConfig
        });
        XX()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const XX = {
          id: TC.EBML,
          data: [{
            id: TC.EBMLVersion,
            data: 1
          }, {
            id: TC.EBMLReadVersion,
            data: 1
          }, {
            id: TC.EBMLMaxIDLength,
            data: 4
          }, {
            id: TC.EBMLMaxSizeLength,
            data: 8
          }, {
            id: TC.DocType,
            data: this.format instanceof KC ? "webm" : "matroska"
          }, {
            id: TC.DocTypeVersion,
            data: 4
          }, {
            id: TC.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(XX), this.format._options.onEbmlHeader) {
          const {
            data: XX,
            start: RX
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(XX, RX)
        }
      }
      maybeCreateSeekHead(XX) {
        if (this.format._options.appendOnly) return;
        const RX = new Uint8Array([28, 83, 187, 107]),
          CX = new Uint8Array([21, 73, 169, 102]),
          fX = new Uint8Array([22, 84, 174, 107]),
          aX = new Uint8Array([25, 65, 164, 105]),
          nX = new Uint8Array([18, 84, 195, 103]),
          AX = {
            id: TC.SeekHead,
            data: [{
              id: TC.Seek,
              data: [{
                id: TC.SeekID,
                data: CX
              }, {
                id: TC.SeekPosition,
                size: 5,
                data: XX ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: TC.Seek,
              data: [{
                id: TC.SeekID,
                data: fX
              }, {
                id: TC.SeekPosition,
                size: 5,
                data: XX ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: TC.Seek,
              data: [{
                id: TC.SeekID,
                data: aX
              }, {
                id: TC.SeekPosition,
                size: 5,
                data: XX ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: TC.Seek,
              data: [{
                id: TC.SeekID,
                data: nX
              }, {
                id: TC.SeekPosition,
                size: 5,
                data: XX ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: TC.Seek,
              data: [{
                id: TC.SeekID,
                data: RX
              }, {
                id: TC.SeekPosition,
                size: 5,
                data: XX ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = AX
      }
      createSegmentInfo() {
        const XX = {
          id: TC.Duration,
          data: new eC(0)
        };
        this.segmentDuration = XX;
        const RX = {
          id: TC.Info,
          data: [{
            id: TC.TimestampScale,
            data: 1e6
          }, {
            id: TC.MuxingApp,
            data: QX.c
          }, {
            id: TC.WritingApp,
            data: QX.c
          }, this.format._options.appendOnly ? null : XX]
        };
        this.segmentInfo = RX
      }
      createTracks() {
        const XX = {
          id: TC.Tracks,
          data: []
        };
        this.tracksElement = XX;
        for (const RX of this.trackDatas) {
          let CX = WC[RX.track.source._codec];
          (0, oX.M)(CX), "audio" === RX.type && "dts" === RX.track.source._codec && ("dtse" === RX.info.decoderConfig.codec ? CX = "A_DTS/EXPRESS" : "dtsl" === RX.info.decoderConfig.codec && (CX = "A_DTS/LOSSLESS"));
          let fX = 0;
          if ("audio" === RX.type && "opus" === RX.track.source._codec) {
            fX = 8e7;
            const XX = RX.info.decoderConfig.description;
            if (XX) {
              const RX = (0, oX.sd)(XX),
                CX = (0, NX.ib)(RX);
              fX = Math.round(CX.preSkip / aX.j * 1e9)
            }
          }
          XX.data.push({
            id: TC.TrackEntry,
            data: [{
              id: TC.TrackNumber,
              data: RX.track.id
            }, {
              id: TC.TrackUID,
              data: RX.track.id
            }, {
              id: TC.TrackType,
              data: ZC[RX.type]
            }, !1 === RX.track.metadata.disposition?.default ? {
              id: TC.FlagDefault,
              data: 0
            } : null, RX.track.metadata.disposition?.forced ? {
              id: TC.FlagForced,
              data: 1
            } : null, RX.track.metadata.disposition?.hearingImpaired ? {
              id: TC.FlagHearingImpaired,
              data: 1
            } : null, RX.track.metadata.disposition?.visuallyImpaired ? {
              id: TC.FlagVisualImpaired,
              data: 1
            } : null, RX.track.metadata.disposition?.original ? {
              id: TC.FlagOriginal,
              data: 1
            } : null, RX.track.metadata.disposition?.commentary ? {
              id: TC.FlagCommentary,
              data: 1
            } : null, {
              id: TC.FlagLacing,
              data: 0
            }, {
              id: TC.Language,
              data: RX.track.metadata.languageCode ?? oX.B
            }, {
              id: TC.CodecID,
              data: CX
            }, RX.codecPrivate ? {
              id: TC.CodecPrivate,
              data: (0, oX.sd)(RX.codecPrivate)
            } : null, fX > 0 ? {
              id: TC.SeekPreRoll,
              data: fX
            } : null, void 0 !== RX.track.metadata.name ? {
              id: TC.Name,
              data: new QC(RX.track.metadata.name)
            } : null, "video" === RX.type ? this.videoSpecificTrackInfo(RX) : null, "audio" === RX.type ? this.audioSpecificTrackInfo(RX) : null, "subtitle" === RX.type ? this.subtitleSpecificTrackInfo(RX) : null]
          })
        }
      }
      videoSpecificTrackInfo(XX) {
        const {
          frameRate: RX,
          transformationMatrix: CX
        } = XX.track.metadata, fX = [RX ? {
          id: TC.DefaultDuration,
          data: 1e9 / RX
        } : null];
        let aX, nX, AX;
        if (CX) {
          aX = (0, oX.jb)(CX);
          const XX = (0, oX.rc)((0, oX.Nc)(-aX), CX);
          nX = Math.sign(XX[0]), AX = Math.sign(XX[4]), -1 === AX && (AX = 1, nX = -nX, aX = (0, oX.vc)(aX + 180))
        } else aX = XX.track.metadata.rotation ?? 0, nX = XX.track.metadata.flip ? -1 : 1, AX = 1;
        const iX = aX ? (0, oX.vc)(-1 === nX ? aX : -aX) : 0,
          LX = Math.round(Math.acos(nX) * oX.t),
          cX = Math.round(Math.acos(AX) * oX.t),
          dX = !!XX.info.aspectRatio && XX.info.aspectRatio.num * XX.info.height !== XX.info.aspectRatio.den * XX.info.width,
          hX = XX.info.decoderConfig.colorSpace,
          PX = {
            id: TC.Video,
            data: [{
              id: TC.PixelWidth,
              data: XX.info.width
            }, {
              id: TC.PixelHeight,
              data: XX.info.height
            }, dX ? {
              id: TC.DisplayWidth,
              data: XX.info.aspectRatio.num
            } : null, dX ? {
              id: TC.DisplayHeight,
              data: XX.info.aspectRatio.den
            } : null, dX ? {
              id: TC.DisplayUnit,
              data: 3
            } : null, XX.info.alphaMode ? {
              id: TC.AlphaMode,
              data: 1
            } : null, (0, oX.db)(hX) ? null : {
              id: TC.Colour,
              data: [{
                id: TC.MatrixCoefficients,
                data: null != hX?.matrix ? oX.p[hX.matrix] : 2
              }, {
                id: TC.TransferCharacteristics,
                data: null != hX?.transfer ? oX.x[hX.transfer] : 2
              }, {
                id: TC.Primaries,
                data: null != hX?.primaries ? oX.e[hX.primaries] : 2
              }, {
                id: TC.Range,
                data: null != hX?.fullRange ? hX.fullRange ? 2 : 1 : 0
              }]
            }, iX || LX || cX ? {
              id: TC.Projection,
              data: [{
                id: TC.ProjectionType,
                data: 0
              }, LX ? {
                id: TC.ProjectionPoseYaw,
                data: new NC(LX)
              } : null, cX ? {
                id: TC.ProjectionPosePitch,
                data: new NC(cX)
              } : null, iX ? {
                id: TC.ProjectionPoseRoll,
                data: new NC((iX + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return fX.push(PX), fX
      }
      audioSpecificTrackInfo(XX) {
        const RX = aX.n.includes(XX.track.source._codec) ? (0, aX.M)(XX.track.source._codec) : null;
        return [{
          id: TC.Audio,
          data: [{
            id: TC.SamplingFrequency,
            data: new NC(XX.info.sampleRate)
          }, {
            id: TC.Channels,
            data: XX.info.numberOfChannels
          }, RX ? {
            id: TC.BitDepth,
            data: 8 * RX.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(XX) {
        return []
      }
      maybeCreateTags() {
        const XX = [],
          RX = (RX, CX) => {
            XX.push({
              id: TC.SimpleTag,
              data: [{
                id: TC.TagName,
                data: new QC(RX)
              }, "string" === typeof CX ? {
                id: TC.TagString,
                data: new QC(CX)
              } : {
                id: TC.TagBinary,
                data: CX
              }]
            })
          },
          CX = this.output._metadataTags,
          fX = new Set;
        for (const {
            key: aX,
            value: nX
          }
          of(0, oX.$b)(CX)) switch (aX) {
          case "title":
            RX("TITLE", nX), fX.add("TITLE");
            break;
          case "description":
            RX("DESCRIPTION", nX), fX.add("DESCRIPTION");
            break;
          case "artist":
            RX("ARTIST", nX), fX.add("ARTIST");
            break;
          case "album":
            RX("ALBUM", nX), fX.add("ALBUM");
            break;
          case "albumArtist":
            RX("ALBUM_ARTIST", nX), fX.add("ALBUM_ARTIST");
            break;
          case "genre":
            RX("GENRE", nX), fX.add("GENRE");
            break;
          case "beatsPerMinute":
            RX("BPM", nX.toString()), fX.add("BPM");
            break;
          case "comment":
            RX("COMMENT", nX), fX.add("COMMENT");
            break;
          case "lyrics":
            RX("LYRICS", nX), fX.add("LYRICS");
            break;
          case "date":
            RX("DATE", nX.toISOString().slice(0, 10)), fX.add("DATE");
            break;
          case "trackNumber":
            RX("PART_NUMBER", void 0 !== CX.tracksTotal ? `${nX}/${CX.tracksTotal}` : nX.toString()), fX.add("PART_NUMBER");
            break;
          case "discNumber":
            RX("DISC", void 0 !== CX.discsTotal ? `${nX}/${CX.discsTotal}` : nX.toString()), fX.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, oX.J)(aX)
        }
        if (CX.raw)
          for (const aX in CX.raw) {
            const XX = CX.raw[aX];
            null == XX || fX.has(aX) || ("string" === typeof XX || XX instanceof Uint8Array) && RX(aX, XX)
          }
        0 !== XX.length && (this.tagsElement = {
          id: TC.Tags,
          data: [{
            id: TC.Tag,
            data: [{
              id: TC.Targets,
              data: [{
                id: TC.TargetTypeValue,
                data: 50
              }, {
                id: TC.TargetType,
                data: "MOVIE"
              }]
            }, ...XX]
          }]
        })
      }
      maybeCreateAttachments() {
        const XX = this.output._metadataTags,
          RX = [],
          CX = new Set,
          fX = XX.images ?? [];
        for (const aX of fX) {
          let XX, fX = aX.name;
          if (void 0 === fX) {
            fX = ("coverFront" === aX.kind ? "cover" : "coverBack" === aX.kind ? "back" : "image") + ((0, oX.tb)(aX.mimeType) ?? "")
          }
          for (;;) {
            XX = 0n;
            for (let RX = 0; RX < 8; RX++) XX <<= 8n, XX |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== XX && !CX.has(XX)) break
          }
          CX.add(XX), RX.push({
            id: TC.AttachedFile,
            data: [void 0 !== aX.description ? {
              id: TC.FileDescription,
              data: new QC(aX.description)
            } : null, {
              id: TC.FileName,
              data: new QC(fX)
            }, {
              id: TC.FileMediaType,
              data: aX.mimeType
            }, {
              id: TC.FileData,
              data: aX.data
            }, {
              id: TC.FileUID,
              data: XX
            }]
          })
        }
        for (const [aX, nX] of Object.entries(XX.raw ?? {})) {
          if (!(nX instanceof PX.e)) continue;
          /^\d+$/.test(aX) && (fX.find((XX => XX.mimeType === nX.mimeType && (0, oX.vd)(XX.data, nX.data))) || RX.push({
            id: TC.AttachedFile,
            data: [void 0 !== nX.description ? {
              id: TC.FileDescription,
              data: new QC(nX.description)
            } : null, {
              id: TC.FileName,
              data: new QC(nX.name ?? "")
            }, {
              id: TC.FileMediaType,
              data: nX.mimeType ?? ""
            }, {
              id: TC.FileData,
              data: nX.data
            }, {
              id: TC.FileUID,
              data: BigInt(aX)
            }]
          }))
        }
        0 !== RX.length && (this.attachmentsElement = {
          id: TC.Attachments,
          data: RX
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const XX = {
          id: TC.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = XX, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(XX), this.format._options.onSegmentHeader) {
          const {
            data: XX,
            start: RX
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(XX, RX)
        }
      }
      createCues() {
        this.cues = {
          id: TC.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, oX.M)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const XX of this.output.tracks)
          if (!XX.source._closed && !this.trackDatas.some((RX => RX.track === XX))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const XX = this.trackDatas.map((XX => {
          if ("video" === XX.type) return XX.info.decoderConfig.codec;
          if ("audio" === XX.type) return XX.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [XX.track.source._codec]
        }));
        return (XX => {
          let RX = (XX.hasVideo ? "video/" : XX.hasAudio ? "audio/" : "application/") + (XX.isWebM ? "webm" : "x-matroska");
          XX.codecStrings.length > 0 && (RX += `; codecs="${[...new Set(XX.codecStrings.filter(Boolean))].join(", ")}"`);
          return RX
        })({
          isWebM: this.format instanceof KC,
          hasVideo: this.trackDatas.some((XX => "video" === XX.type)),
          hasAudio: this.trackDatas.some((XX => "audio" === XX.type)),
          codecStrings: XX
        })
      }
      getVideoTrackData(XX, RX, CX) {
        const fX = this.trackDatas.find((RX => RX.track === XX));
        if (fX) return fX;
        (0, aX.Y)(CX, XX.source._codec), (0, oX.M)(CX), (0, oX.M)(CX.decoderConfig), (0, oX.M)(void 0 !== CX.decoderConfig.codedWidth), (0, oX.M)(void 0 !== CX.decoderConfig.codedHeight);
        const nX = CX.decoderConfig.displayAspectWidth,
          AX = CX.decoderConfig.displayAspectHeight,
          iX = void 0 === nX || void 0 === AX ? null : (0, oX.jd)({
            num: nX,
            den: AX
          }),
          LX = {
            track: XX,
            type: "video",
            info: {
              width: CX.decoderConfig.codedWidth,
              height: CX.decoderConfig.codedHeight,
              aspectRatio: iX,
              decoderConfig: CX.decoderConfig,
              alphaMode: XX.metadata.canBeTransparent || (RX ? !!RX.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: CX.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === XX.source._codec ? LX.codecPrivate = new Uint8Array((0, aX.C)(LX.info.decoderConfig.codec)) : "av1" === XX.source._codec ? LX.codecPrivate = new Uint8Array((0, aX.z)(LX.info.decoderConfig.codec)) : "prores" === XX.source._codec && (LX.codecPrivate = oX.nd.encode(CX.decoderConfig.codec)), this.trackDatas.push(LX), this.trackDatas.sort(((XX, RX) => XX.track.id - RX.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), LX
      }
      getAudioTrackData(XX, RX, CX) {
        const nX = this.trackDatas.find((RX => RX.track === XX));
        if (nX) return nX;
        (0, aX.Q)(CX, XX.source._codec), (0, oX.M)(CX), (0, oX.M)(CX.decoderConfig);
        const AX = {
          ...CX.decoderConfig
        };
        let LX = !1;
        if ("aac" === XX.source._codec && !AX.description) {
          if (!RX) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const XX = LC(iX.tempFromBytes(RX.data));
          if (!XX) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const CX = fX.i[XX.samplingFrequencyIndex],
            aX = fX.e[XX.channelConfiguration];
          if (void 0 === CX || void 0 === aX) throw new Error("Invalid ADTS frame header.");
          AX.description = (0, fX.j)({
            objectType: XX.objectType,
            outputSampleRate: CX,
            outputNumberOfChannels: aX
          }), LX = !0
        }
        const cX = {
          track: XX,
          type: "audio",
          info: {
            numberOfChannels: CX.decoderConfig.numberOfChannels,
            sampleRate: CX.decoderConfig.sampleRate,
            decoderConfig: AX,
            requiresAdtsStripping: LX
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: AX.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(cX), this.trackDatas.sort(((XX, RX) => XX.track.id - RX.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), cX
      }
      getSubtitleTrackData(XX, RX) {
        const CX = this.trackDatas.find((RX => RX.track === XX));
        if (CX) return CX;
        (0, aX.U)(RX), (0, oX.M)(RX), (0, oX.M)(RX.config);
        const fX = {
          track: XX,
          type: "subtitle",
          info: {
            config: RX.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: oX.nd.encode(RX.config.description),
          closed: !1
        };
        return this.trackDatas.push(fX), this.trackDatas.sort(((XX, RX) => XX.track.id - RX.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), fX
      }
      async addEncodedVideoPacket(XX, RX, CX) {
        const fX = await this.mutex.acquire();
        try {
          const fX = this.getVideoTrackData(XX, RX, CX);
          fX.info.alphaMode ??= !!RX.sideData.alpha;
          let aX = RX.data;
          if ("prores" === XX.source._codec) {
            if (aX.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            aX = aX.subarray(8)
          }
          const nX = "key" === RX.type;
          this.validateTimestamp(fX.track, RX.timestamp, nX);
          let AX = RX.timestamp,
            iX = RX.duration;
          void 0 !== XX.metadata.frameRate && (AX = (0, oX.Rc)(AX, XX.metadata.frameRate), iX = (0, oX.Rc)(iX, XX.metadata.frameRate));
          const LX = fX.info.alphaMode ? RX.sideData.alpha ?? null : null,
            cX = this.createInternalChunk(aX, AX, iX, RX.type, LX);
          "vp9" === XX.source._codec && this.fixVP9ColorSpace(fX, cX), fX.chunkQueue.push(cX), await this.interleaveChunks()
        } finally {
          fX()
        }
      }
      async addEncodedAudioPacket(XX, RX, CX) {
        const fX = await this.mutex.acquire();
        try {
          const fX = this.getAudioTrackData(XX, RX, CX);
          let aX = RX.data;
          if (fX.info.requiresAdtsStripping) {
            const XX = LC(iX.tempFromBytes(aX));
            if (!XX) throw new Error("Expected ADTS frame, didn't get one.");
            const RX = null === XX.crcCheck ? 7 : 9;
            aX = aX.subarray(RX)
          }
          const nX = "key" === RX.type;
          this.validateTimestamp(fX.track, RX.timestamp, nX);
          const AX = this.createInternalChunk(aX, RX.timestamp, RX.duration, RX.type);
          fX.chunkQueue.push(AX), await this.interleaveChunks()
        } finally {
          fX()
        }
      }
      async addSubtitleCue(XX, RX, CX) {
        const fX = await this.mutex.acquire();
        try {
          const fX = this.getSubtitleTrackData(XX, CX);
          this.validateTimestamp(fX.track, RX.timestamp, !0);
          let aX = RX.text;
          const nX = Math.round(1e3 * RX.timestamp);
          bX.f.lastIndex = 0, aX = aX.replace(bX.f, (XX => {
            const RX = (0, bX.g)(XX.slice(1, -1)) - nX;
            return `<${(0,bX.e)(RX)}>`
          }));
          const AX = oX.nd.encode(aX),
            iX = `${RX.settings??""}\n${RX.identifier??""}\n${RX.notes??""}`,
            LX = this.createInternalChunk(AX, RX.timestamp, RX.duration, "key", iX.trim() ? oX.nd.encode(iX) : null);
          fX.chunkQueue.push(LX), await this.interleaveChunks()
        } finally {
          fX()
        }
      }
      async interleaveChunks() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (XX || this.allTracksAreKnown()) {
          XX: for (;;) {
            let RX = null,
              CX = 1 / 0;
            for (const aX of this.trackDatas) {
              if (!XX && 0 === aX.chunkQueue.length && !aX.closed) break XX;
              aX.chunkQueue.length > 0 && aX.chunkQueue[0].timestamp < CX && (RX = aX, CX = aX.chunkQueue[0].timestamp)
            }
            if (!RX) break;
            const fX = RX.chunkQueue.shift();
            this.writeBlock(RX, fX)
          }
          XX || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(XX, RX) {
        if ("key" !== RX.type) return;
        if (!XX.info.decoderConfig.colorSpace || !XX.info.decoderConfig.colorSpace.matrix) return;
        const CX = new eX.d(RX.data);
        CX.skipBits(2);
        const fX = CX.readBits(1),
          aX = (CX.readBits(1) << 1) + fX;
        3 === aX && CX.skipBits(1);
        if (CX.readBits(1)) return;
        if (0 !== CX.readBits(1)) return;
        CX.skipBits(2);
        if (4817730 !== CX.readBits(24)) return;
        aX >= 2 && CX.skipBits(1);
        const nX = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [XX.info.decoderConfig.colorSpace.matrix];
        (0, oX.Hd)(RX.data, CX.pos, CX.pos + 3, nX)
      }
      createInternalChunk(XX, RX, CX, fX) {
        return {
          data: XX,
          type: fX,
          timestamp: RX,
          duration: CX,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(XX, RX) {
        this.segment || this.createSegment();
        const CX = Math.round(1e3 * RX.timestamp),
          fX = this.trackDatas.every((CX => {
            if (XX === CX) return "key" === RX.type;
            const fX = CX.chunkQueue[0];
            return fX ? "key" === fX.type : CX.closed
          }));
        let aX = !1;
        if (this.currentCluster) {
          (0, oX.M)(null !== this.currentClusterStartMsTimestamp), (0, oX.M)(null !== this.currentClusterMaxMsTimestamp);
          const XX = CX - this.currentClusterStartMsTimestamp;
          aX = fX && CX > this.currentClusterMaxMsTimestamp && XX >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || XX > 32767
        } else aX = !0;
        aX && this.createNewCluster(CX);
        const nX = CX - this.currentClusterStartMsTimestamp;
        if (nX < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const XX = this.format instanceof KC ? "WebM" : "Matroska";
            AX.c._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${XX}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const iX = new Uint8Array(4),
          LX = new DataView(iX.buffer);
        LX.setUint8(0, 128 | XX.track.id), LX.setInt16(1, nX, !1);
        const cX = Math.round(1e3 * RX.duration);
        if (!!RX.additions || "subtitle" === XX.type) {
          const fX = {
            id: TC.BlockGroup,
            data: [{
              id: TC.Block,
              data: [iX, RX.data]
            }, "delta" === RX.type ? {
              id: TC.ReferenceBlock,
              data: new bC(XX.lastWrittenMsTimestamp - CX)
            } : null, RX.additions ? {
              id: TC.BlockAdditions,
              data: [{
                id: TC.BlockMore,
                data: [{
                  id: TC.BlockAddID,
                  data: 1
                }, {
                  id: TC.BlockAdditional,
                  data: RX.additions
                }]
              }]
            } : null, cX > 0 ? {
              id: TC.BlockDuration,
              data: cX
            } : null]
          };
          this.ebmlWriter.writeEBML(fX)
        } else {
          LX.setUint8(3, Number("key" === RX.type) << 7);
          const XX = {
            id: TC.SimpleBlock,
            data: [iX, RX.data]
          };
          this.ebmlWriter.writeEBML(XX)
        }
        this.startTimestamp = Math.min(this.startTimestamp, CX), this.endTimestamp = Math.max(this.endTimestamp, CX + cX), XX.lastWrittenMsTimestamp = CX, this.trackDatasInCurrentCluster.has(XX) || this.trackDatasInCurrentCluster.set(XX, {
          firstMsTimestamp: CX
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, CX)
      }
      createNewCluster(XX) {
        XX = Math.max(0, XX), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: TC.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: TC.Timestamp,
            data: XX
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = XX, this.currentClusterMaxMsTimestamp = XX, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, oX.M)(this.currentCluster), !this.format._options.appendOnly) {
          const XX = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            RX = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(XX, 5), this.writer.seek(RX)
        }
        if (this.format._options.onCluster) {
          (0, oX.M)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: XX,
            start: RX
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(XX, RX, this.currentClusterStartMsTimestamp / 1e3)
        }
        const XX = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          RX = new Map;
        for (const [fX, {
            firstMsTimestamp: aX
          }] of this.trackDatasInCurrentCluster) RX.has(aX) || RX.set(aX, []), RX.get(aX).push(fX);
        const CX = [...RX.entries()].sort(((XX, RX) => XX[0] - RX[0]));
        for (const [fX, aX] of CX)(0, oX.M)(this.cues), this.cues.data.push({
          id: TC.CuePoint,
          data: [{
            id: TC.CueTime,
            data: Math.max(0, fX)
          }, ...aX.map((RX => ({
            id: TC.CueTrackPositions,
            data: [{
              id: TC.CueTrack,
              data: RX.track.id
            }, {
              id: TC.CueClusterPosition,
              data: XX
            }]
          })))]
        })
      }
      async onTrackClose(XX) {
        const RX = await this.mutex.acquire(),
          CX = this.trackDatas.find((RX => RX.track === XX));
        CX && (CX.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), RX()
      }
      async finalize() {
        const XX = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const RX of this.trackDatas) RX.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, oX.M)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const XX = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(XX, 6);
          const RX = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new eC(RX), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, oX.M)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        XX()
      }
    }
    const pC = new Uint32Array(256);
    for (let qC = 0; qC < 256; qC++) {
      let XX = qC << 24;
      for (let RX = 0; RX < 8; RX++) XX = 2147483648 & XX ? XX << 1 ^ 79764919 : XX << 1;
      pC[qC] = XX >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const BC = new Uint32Array(256);
    for (let qC = 0; qC < 256; qC++) {
      let XX = qC << 24;
      for (let RX = 0; RX < 8; RX++) XX = 2147483648 & XX ? XX << 1 ^ 79764919 : XX << 1;
      BC[qC] = XX >>> 0 & 4294967295
    }
    const VC = XX => {
        let RX = 4294967295;
        for (let CX = 0; CX < XX.length; CX++) {
          const fX = XX[CX];
          RX = (RX << 8 ^ BC[RX >>> 24 ^ fX]) >>> 0
        }
        return RX
      },
      MC = new Uint8Array(16);
    {
      const XX = (0, oX.qd)(MC);
      MC[0] = 0, XX.setUint16(1, 45069, !1), XX.setUint16(3, 1, !1), MC[5] = 193, MC[6] = 0, MC[7] = 0, XX.setUint16(8, 1, !1), XX.setUint16(10, 61440, !1), XX.setUint32(12, VC(MC.subarray(0, 12)), !1)
    }
    var UC;
    CX(41603);
    ! function(XX) {
      XX[XX.PCM = 1] = "PCM", XX[XX.IEEE_FLOAT = 3] = "IEEE_FLOAT", XX[XX.ALAW = 6] = "ALAW", XX[XX.MULAW = 7] = "MULAW", XX[XX.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(UC || (UC = {}));
    CX(41606), CX(41615), CX(41513);
    class FC {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((XX => aX.r.includes(XX)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((XX => aX.d.includes(XX)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((XX => aX.q.includes(XX)))
      }
      _codecUnsupportedHint(XX) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class xC extends FC {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!XX || "object" !== typeof XX) throw new TypeError("options must be an object.");
        if (void 0 !== XX.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(XX.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== XX.minimumFragmentDuration && (!(0, oX.Nb)(XX.minimumFragmentDuration) || XX.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== XX.onFtyp && "function" !== typeof XX.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== XX.onMoov && "function" !== typeof XX.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== XX.onMdat && "function" !== typeof XX.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== XX.onMoof && "function" !== typeof XX.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== XX.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(XX.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = XX
      }
      getSupportedTrackCounts() {
        const XX = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: XX
          },
          audio: {
            min: 0,
            max: XX
          },
          subtitle: {
            min: 0,
            max: XX
          },
          total: {
            min: 0,
            max: XX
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
      _createMuxer(XX) {
        return new GC(XX, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class yC extends xC {
      constructor(XX) {
        super(XX)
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
        return [...aX.r, ...aX.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...aX.q]
      }
      _codecUnsupportedHint(XX) {
        return (new mC).getSupportedCodecs().includes(XX) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class kC extends xC {
      constructor(XX) {
        super(XX)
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
        return [...aX.r, ...aX.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...aX.q]
      }
    }
    class mC extends xC {
      constructor(XX) {
        super(XX)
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
        return [...aX.r, ...aX.d]
      }
      _codecUnsupportedHint(XX) {
        return (new yC).getSupportedCodecs().includes(XX) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class vC extends FC {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!XX || "object" !== typeof XX) throw new TypeError("options must be an object.");
        if (void 0 !== XX.appendOnly && "boolean" !== typeof XX.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== XX.minimumClusterDuration && (!(0, oX.Nb)(XX.minimumClusterDuration) || XX.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== XX.onEbmlHeader && "function" !== typeof XX.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== XX.onSegmentHeader && "function" !== typeof XX.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== XX.onCluster && "function" !== typeof XX.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = XX
      }
      _createMuxer(XX) {
        return new JC(XX, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const XX = 127;
        return {
          video: {
            min: 0,
            max: XX
          },
          audio: {
            min: 0,
            max: XX
          },
          subtitle: {
            min: 0,
            max: XX
          },
          total: {
            min: 0,
            max: XX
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
        return [...aX.r, ...aX.f, ...aX.n.filter((XX => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(XX))), ...aX.q]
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
    class KC extends vC {
      constructor(XX) {
        super(XX)
      }
      getSupportedCodecs() {
        return [...aX.r.filter((XX => ["vp8", "vp9", "av1"].includes(XX))), ...aX.d.filter((XX => ["opus", "vorbis"].includes(XX))), ...aX.q]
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
      _codecUnsupportedHint(XX) {
        return (new vC).getSupportedCodecs().includes(XX) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  41513: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => TX
    });
    var fX = CX(41516),
      aX = CX(41523),
      nX = CX(41528),
      AX = CX(41615),
      oX = CX(41588),
      iX = CX(41579),
      LX = CX(41565),
      cX = CX(41603),
      dX = CX(41551);
    const hX = ["video", "audio", "subtitle"];
    class PX {
      constructor(XX, RX, CX, fX, aX) {
        this.id = XX, this.output = RX, this.type = CX, this.source = fX, this.metadata = aX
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
      canBePairedWith(XX) {
        if (!(XX instanceof PX)) throw new TypeError("other must be an OutputTrack.");
        if (this === XX) return !1;
        const RX = (0, fX.pd)(this.metadata.group),
          CX = (0, fX.pd)(XX.metadata.group);
        for (const fX of RX) {
          if (this.type !== XX.type && CX.some((XX => fX === XX))) return !0;
          if (CX.some((XX => fX._pairedGroups.has(XX)))) return !0
        }
        return !1
      }
    }
    class GX extends PX {
      constructor(XX, RX, CX, fX) {
        super(XX, RX, "video", CX, fX)
      }
    }
    class NX extends PX {
      constructor(XX, RX, CX, fX) {
        super(XX, RX, "audio", CX, fX)
      }
    }
    class eX extends PX {
      constructor(XX, RX, CX, fX) {
        super(XX, RX, "subtitle", CX, fX)
      }
    }
    class bX {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(XX) {
        if (!(XX instanceof bX)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === XX) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(XX), XX._pairedGroups.add(this)
      }
    }
    const QX = XX => {
      if (!XX || "object" !== typeof XX) throw new TypeError("metadata must be an object.");
      if (void 0 !== XX.languageCode && !(0, fX.Hb)(XX.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== XX.name && "string" !== typeof XX.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== XX.disposition && (0, aX.o)(XX.disposition), void 0 !== XX.maximumPacketCount && (!Number.isInteger(XX.maximumPacketCount) || XX.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== XX.bitrate && (!Number.isFinite(XX.bitrate) || XX.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== XX.averageBitrate && (!Number.isFinite(XX.averageBitrate) || XX.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== XX.group && !(XX.group instanceof bX) && (!Array.isArray(XX.group) || XX.group.some((XX => !(XX instanceof bX))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class TX extends fX.h {
      get target() {
        const XX = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(XX);
        const RX = this._getRootTarget();
        if ((0, fX.Sb)(RX)) throw new TypeError(XX);
        return RX
      }
      constructor(XX) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new bX, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new fX.c, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !XX || "object" !== typeof XX) throw new TypeError("options must be an object.");
        if (!(XX.format instanceof nX.j)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(XX.target instanceof oX.m || XX.target instanceof oX.l)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (XX.target instanceof oX.m && this._rememberTarget(XX.target), void 0 !== XX.initTarget && !(XX.initTarget instanceof oX.m) && "function" !== typeof XX.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== XX.onFinalize && "function" !== typeof XX.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = XX.format, this.wd = XX.target, this._onFinalize = XX.onFinalize ?? null, this._initTarget = XX.initTarget ?? null, this._initTarget instanceof oX.m && this._rememberTarget(this._initTarget), this._muxer = XX.format._createMuxer(this)
      }
      _getTargetValidated(XX) {
        (0, fX.M)(this.wd instanceof oX.l);
        const RX = this.wd.getTarget(XX),
          CX = XX => {
            if (!(XX instanceof oX.m)) throw new TypeError("getTarget must return a Target.");
            return XX
          };
        return (0, fX.Sb)(RX) ? RX.then(CX) : CX(RX)
      }
      async _getTarget(XX) {
        (0, fX.M)(this.wd instanceof oX.l);
        const RX = await this._getTargetValidated(XX);
        return this._emit("target", {
          target: RX,
          request: XX,
          isRoot: XX.isRoot
        }), "canceled" === this.state ? await RX._close() : this._rememberTarget(RX), RX
      }
      _rememberTarget(XX) {
        this._unfinalizedTargets.add(XX), XX.on("finalized", (() => this._unfinalizedTargets.delete(XX)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, fX.M)(null !== this._initTarget), this._initTarget instanceof oX.m) return this._initTarget;
        const XX = await this._initTarget();
        return "canceled" === this.state ? await XX._close() : this._rememberTarget(XX), XX
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.wd instanceof oX.m) return this._emit("target", {
          target: this.wd,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.wd, this.wd;
        const XX = {
            path: this.wd.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          RX = this._getTargetValidated(XX),
          CX = RX => ("canceled" === this.state ? RX._close() : this._rememberTarget(RX), this._emit("target", {
            target: RX,
            request: XX,
            isRoot: !0
          }), this._rootTarget = RX, RX);
        return (0, fX.Sb)(RX) ? this._rootTargetPromise = RX.then(CX) : CX(RX)
      }
      _getRootWriter(XX) {
        return this._rootWriterPromise ??= (async () => {
          const RX = await this._getRootTarget(),
            CX = new iX.b(RX, "boolean" === typeof XX ? XX : XX(RX));
          return CX.start(), CX
        })()
      }
      addVideoTrack(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(XX instanceof AX.m)) throw new TypeError("source must be a VideoSource.");
        if (QX(RX), void 0 !== RX.rotation && ![0, 90, 180, 270].includes(RX.rotation)) throw new TypeError(`Invalid video rotation: ${RX.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== RX.flip && "boolean" !== typeof RX.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== RX.transformationMatrix && (!Array.isArray(RX.transformationMatrix) || 9 !== RX.transformationMatrix.length || !RX.transformationMatrix.every((XX => Number.isFinite(XX))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== RX.frameRate && (!Number.isFinite(RX.frameRate) || RX.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${RX.frameRate}. Must be a positive number.`);
        if (void 0 !== RX.hasOnlyKeyPackets && "boolean" !== typeof RX.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== RX.canBeTransparent && "boolean" !== typeof RX.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== RX.decoderConfig && (0, dX.Y)({
            decoderConfig: RX.decoderConfig
          }, XX._codec), void 0 !== RX.primingPacket) {
          if (!(RX.primingPacket instanceof cX.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === RX.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const CX = {
          ...RX
        };
        return CX.group ??= this.defaultTrackGroup, this._addTrack(new GX(this.tracks.length + 1, this, XX, CX))
      }
      addAudioTrack(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(XX instanceof AX.d)) throw new TypeError("source must be an AudioSource.");
        if (QX(RX), void 0 !== RX.decoderConfig && (0, dX.Q)({
            decoderConfig: RX.decoderConfig
          }, XX._codec), void 0 !== RX.primingPacket) {
          if (!(RX.primingPacket instanceof cX.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === RX.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const CX = {
          ...RX
        };
        return CX.group ??= this.defaultTrackGroup, this._addTrack(new NX(this.tracks.length + 1, this, XX, CX))
      }
      addSubtitleTrack(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(XX instanceof AX.j)) throw new TypeError("source must be a SubtitleSource.");
        QX(RX);
        const CX = {
          ...RX
        };
        return CX.group ??= this.defaultTrackGroup, this._addTrack(new eX(this.tracks.length + 1, this, XX, CX))
      }
      setMetadataTags(XX) {
        if ((0, aX.n)(XX), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = XX
      }
      _addTrack(XX) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (XX.source._connectedTrack) throw new Error("Source is already used for a track.");
        const RX = this.format.getSupportedTrackCounts(),
          CX = this.tracks.reduce(((RX, CX) => RX + (CX.type === XX.type ? 1 : 0)), 0),
          fX = RX[XX.type].max;
        if (CX === fX) throw new Error(0 === fX ? `${this.format._name} does not support ${XX.type} tracks.` : `${this.format._name} does not support more than ${fX} ${XX.type} track` + (1 === fX ? "" : "s") + ".");
        const aX = RX.total.max;
        if (this.tracks.length === aX) throw new Error(`${this.format._name} does not support more than ${aX} tracks` + (1 === aX ? "" : "s") + " in total.");
        if (XX.isVideoTrack()) {
          const RX = this.format.getSupportedVideoCodecs();
          if (0 === RX.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(XX.source._codec));
          if (!RX.includes(XX.source._codec)) throw new Error(`Codec '${XX.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${RX.map((XX=>`'${XX}'`)).join(", ")}.` + this.format._codecUnsupportedHint(XX.source._codec))
        } else if (XX.isAudioTrack()) {
          const RX = this.format.getSupportedAudioCodecs();
          if (0 === RX.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(XX.source._codec));
          if (!RX.includes(XX.source._codec)) throw new Error(`Codec '${XX.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${RX.map((XX=>`'${XX}'`)).join(", ")}.` + this.format._codecUnsupportedHint(XX.source._codec))
        } else if (XX.isSubtitleTrack()) {
          const RX = this.format.getSupportedSubtitleCodecs();
          if (0 === RX.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(XX.source._codec));
          if (!RX.includes(XX.source._codec)) throw new Error(`Codec '${XX.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${RX.map((XX=>`'${XX}'`)).join(", ")}.` + this.format._codecUnsupportedHint(XX.source._codec))
        }
        return this.tracks.push(XX), XX.source._connectedTrack = XX, XX
      }
      hasEnoughTracks() {
        const XX = this.format.getSupportedTrackCounts();
        for (const CX of hX) {
          if (this.tracks.reduce(((XX, RX) => XX + (RX.type === CX ? 1 : 0)), 0) < XX[CX].min) return !1
        }
        const RX = XX.total.min;
        return !(this.tracks.length < RX)
      }
      async start() {
        const XX = this.format.getSupportedTrackCounts();
        for (const CX of hX) {
          const RX = this.tracks.reduce(((XX, RX) => XX + (RX.type === CX ? 1 : 0)), 0),
            fX = XX[CX].min;
          if (RX < fX) throw new Error(fX === XX[CX].max ? `${this.format._name} requires exactly ${fX} ${CX} track${1===fX?"":"s"}.` : `${this.format._name} requires at least ${fX} ${CX} track${1===fX?"":"s"}.`)
        }
        const RX = XX.total.min;
        if (this.tracks.length < RX) throw new Error(RX === XX.total.max ? `${this.format._name} requires exactly ${RX} track` + (1 === RX ? "" : "s") + "." : `${this.format._name} requires at least ${RX} track` + (1 === RX ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (LX.c._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const XX = this._mutex.acquire();
          try {
            await this._muxer.start();
            const XX = this.tracks.map((XX => XX.source._start()));
            await Promise.all(XX)
          } finally {
            (await XX)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const XX = await this._mutex.acquire();
          try {
            const XX = this.tracks.map((XX => XX.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(XX), await Promise.all([...this._unfinalizedTargets].map((XX => XX._close()))), this._unfinalizedTargets.clear()
          } finally {
            XX()
          }
        })() : void("finalized" === this.state && LX.c._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (LX.c._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const XX = await this._mutex.acquire();
          try {
            const XX = this.tracks.map((XX => XX.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(XX), await this._muxer.finalize(), this._rootWriterPromise) {
              const XX = await this._rootWriterPromise;
              XX.finalized || (await XX.flush(), await XX.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (RX) {
            throw this.state = "canceled", RX
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((XX => XX._close().catch((() => {}))))), this._unfinalizedTargets.clear(), XX()
          }
        })()
      }
    }
  },
  41603: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      h: () => aX
    });
    var fX = CX(41516);
    const aX = new Uint8Array(0);
    class nX {
      constructor(XX, RX, CX, fX) {
        let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          AX = arguments.length > 5 ? arguments[5] : void 0,
          oX = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = XX, this.type = RX, this.timestamp = CX, this.duration = fX, this.sequenceNumber = nX, XX === aX && void 0 === AX) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === AX && (AX = XX.byteLength), !(XX instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== RX && "delta" !== RX) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(CX)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(fX) || fX < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(nX)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(AX) || AX < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== oX && ("object" !== typeof oX || !oX)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== oX?.alpha && !(oX.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== oX?.alphaByteLength && (!Number.isInteger(oX.alphaByteLength) || oX.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = AX, this.sideData = oX ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === aX
      }
      get microsecondTimestamp() {
        return Math.trunc(fX.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(fX.u * this.duration)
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
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: XX,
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
      static fromEncodedChunk(XX, RX) {
        if (!(XX instanceof EncodedVideoChunk || XX instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const CX = new Uint8Array(XX.byteLength);
        return XX.copyTo(CX), new nX(CX, XX.type, XX.timestamp / 1e6, (XX.duration ?? 0) / 1e6, void 0, void 0, RX)
      }
      clone(XX) {
        if (void 0 !== XX && ("object" !== typeof XX || null === XX)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== XX?.data && !(XX.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== XX?.type && "key" !== XX.type && "delta" !== XX.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== XX?.timestamp && !Number.isFinite(XX.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== XX?.duration && !Number.isFinite(XX.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== XX?.sequenceNumber && !Number.isFinite(XX.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== XX?.sideData && ("object" !== typeof XX.sideData || null === XX.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new nX(XX?.data ?? this.data, XX?.type ?? this.type, XX?.timestamp ?? this.timestamp, XX?.duration ?? this.duration, XX?.sequenceNumber ?? this.sequenceNumber, this.byteLength, XX?.sideData ?? this.sideData)
      }
    }
  },
  41610: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => UX,
      e: () => PX,
      i: () => qX,
      j: () => vX,
      l: () => jX
    });
    var fX = CX(41516),
      aX = CX(41565),
      nX = function(XX, RX, CX) {
        if (null !== RX && void 0 !== RX) {
          if ("object" !== typeof RX && "function" !== typeof RX) throw new TypeError("Object expected.");
          var fX, aX;
          if (CX) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            fX = RX[Symbol.asyncDispose]
          }
          if (void 0 === fX) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            fX = RX[Symbol.dispose], CX && (aX = fX)
          }
          if ("function" !== typeof fX) throw new TypeError("Object not disposable.");
          aX && (fX = function() {
            try {
              aX.call(this)
            } catch (XX) {
              return Promise.reject(XX)
            }
          }), XX.stack.push({
            value: RX,
            dispose: fX,
            async: CX
          })
        } else CX && XX.stack.push({
          async: !0
        });
        return RX
      },
      AX = function(XX) {
        return function(RX) {
          function CX(CX) {
            RX.error = RX.hasError ? new XX(CX, RX.error, "An error was suppressed during disposal.") : CX, RX.hasError = !0
          }
          var fX, aX = 0;
          return function XX() {
            for (; fX = RX.stack.pop();) try {
              if (!fX.async && 1 === aX) return aX = 0, RX.stack.push(fX), Promise.resolve().then(XX);
              if (fX.dispose) {
                var nX = fX.dispose.call(fX.value);
                if (fX.async) return aX |= 2, Promise.resolve(nX).then(XX, (function(RX) {
                  return CX(RX), XX()
                }))
              } else aX |= 1
            } catch (AX) {
              CX(AX)
            }
            if (1 === aX) return RX.hasError ? Promise.reject(RX.error) : Promise.resolve();
            if (RX.hasError) throw RX.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(XX, RX, CX) {
        var fX = new Error(CX);
        return fX.name = "SuppressedError", fX.error = XX, fX.suppressed = RX, fX
      });
    (0, fX.yc)();
    let oX = -1 / 0,
      iX = -1 / 0,
      LX = null;
    "undefined" !== typeof FinalizationRegistry && (LX = new FinalizationRegistry((XX => {
      const RX = performance.now();
      "video" === XX.type ? (RX - oX >= 1e3 && (aX.c._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), oX = RX), "undefined" !== typeof VideoFrame && XX.data instanceof VideoFrame && XX.data.close()) : (RX - iX >= 1e3 && (aX.c._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), iX = RX), "undefined" !== typeof AudioData && XX.data instanceof AudioData && XX.data.close())
    })));
    class cX {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const dX = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      hX = new Set(dX);
    class PX {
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
        return Math.trunc(fX.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(fX.u * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(XX, RX) {
        if (this._closed = !1, XX instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && XX instanceof SharedArrayBuffer || ArrayBuffer.isView(XX)) {
          if (!RX || "object" !== typeof RX) throw new TypeError("init must be an object.");
          if (void 0 === RX.format || !hX.has(RX.format)) throw new TypeError("init.format must be one of: " + dX.join(", "));
          if (!Number.isInteger(RX.codedWidth) || RX.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(RX.codedHeight) || RX.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== RX.rotation && ![0, 90, 180, 270].includes(RX.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== RX.flip && "boolean" !== typeof RX.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(RX.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== RX.duration && (!Number.isFinite(RX.duration) || RX.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== RX.layout) {
            if (!Array.isArray(RX.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const XX of RX.layout) {
              if (!XX || "object" !== typeof XX || Array.isArray(XX)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(XX.offset) || XX.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(XX.stride) || XX.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== RX.visibleRect && (0, fX.zd)(RX.visibleRect, "init.visibleRect"), void 0 !== RX.displayWidth && (!Number.isInteger(RX.displayWidth) || RX.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== RX.displayHeight && (!Number.isInteger(RX.displayHeight) || RX.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== RX.displayWidth !== (void 0 !== RX.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = RX.format, this.rotation = RX.rotation ?? 0, this.flip = RX.flip ?? !1, this.timestamp = RX.timestamp, this.duration = RX.duration ?? 0;
          const CX = RX.layout ?? zX(RX.format, RX.codedWidth, RX.codedHeight);
          let aX = RX.colorSpace ?? null;
          null === aX && (aX = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: RX.visibleRect?.left ?? 0,
            top: RX.visibleRect?.top ?? 0,
            width: RX.visibleRect?.width ?? RX.codedWidth,
            height: RX.visibleRect?.height ?? RX.codedHeight
          }, void 0 !== RX.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? RX.displayWidth : RX.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? RX.displayHeight : RX.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = RX._doNotCopy ? (0, fX.sd)(XX) : (0, fX.sd)(XX).slice(), this._layout = CX, this.colorSpace = new QX(aX)
        } else if ("undefined" !== typeof VideoFrame && XX instanceof VideoFrame) {
          if (void 0 !== RX?.rotation && ![0, 90, 180, 270].includes(RX.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== RX?.flip && "boolean" !== typeof RX.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== RX?.timestamp && !Number.isFinite(RX?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== RX?.duration && (!Number.isFinite(RX.duration) || RX.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== RX?.visibleRect && (0, fX.zd)(RX.visibleRect, "init.visibleRect"), this._data = XX, this._layout = null, this.format = XX.format, this.visibleRect = {
            left: XX.visibleRect?.x ?? 0,
            top: XX.visibleRect?.y ?? 0,
            width: XX.visibleRect?.width ?? XX.codedWidth,
            height: XX.visibleRect?.height ?? XX.codedHeight
          }, this.rotation = RX?.rotation ?? 0, this.flip = RX?.flip ?? !1, this.squarePixelWidth = XX.displayWidth, this.squarePixelHeight = XX.displayHeight, this.timestamp = RX?.timestamp ?? XX.timestamp / 1e6, this.duration = RX?.duration ?? (XX.duration ?? 0) / 1e6, this.colorSpace = new QX(XX.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && XX instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && XX instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && XX instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && XX instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && XX instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && XX instanceof OffscreenCanvas) {
          if (!RX || "object" !== typeof RX) throw new TypeError("init must be an object.");
          if (void 0 !== RX.rotation && ![0, 90, 180, 270].includes(RX.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== RX.flip && "boolean" !== typeof RX.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(RX.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== RX.duration && (!Number.isFinite(RX.duration) || RX.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== RX.visibleRect && (0, fX.zd)(RX.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new PX(new VideoFrame(XX, {
            timestamp: Math.trunc(RX.timestamp * fX.u),
            duration: Math.trunc((RX.duration ?? 0) * fX.u) || void 0,
            visibleRect: RX.visibleRect && {
              x: RX.visibleRect.left,
              y: RX.visibleRect.top,
              width: RX.visibleRect.width,
              height: RX.visibleRect.height
            }
          }), RX);
          let CX = 0,
            aX = 0;
          if ("naturalWidth" in XX ? (CX = XX.naturalWidth, aX = XX.naturalHeight) : "videoWidth" in XX ? (CX = XX.videoWidth, aX = XX.videoHeight) : "width" in XX && (CX = Number(XX.width), aX = Number(XX.height)), !CX || !aX) throw new TypeError("Could not determine dimensions.");
          const nX = RX.visibleRect ?? {
              left: 0,
              top: 0,
              width: CX,
              height: aX
            },
            AX = new OffscreenCanvas(nX.width, nX.height),
            oX = AX.getContext("2d", {
              alpha: (0, fX.Db)(),
              willReadFrequently: !0
            });
          if (!oX) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          oX.drawImage(XX, -nX.left, -nX.top), this._data = AX, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: nX.width,
            height: nX.height
          }, this.squarePixelWidth = nX.width, this.squarePixelHeight = nX.height, this.rotation = RX.rotation ?? 0, this.flip = RX.flip ?? !1, this.timestamp = RX.timestamp, this.duration = RX.duration ?? 0, this.colorSpace = new QX({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(XX instanceof cX)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!RX || "object" !== typeof RX) throw new TypeError("init must be an object.");
          if (void 0 !== RX.rotation && ![0, 90, 180, 270].includes(RX.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== RX.flip && "boolean" !== typeof RX.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(RX.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== RX.duration && (!Number.isFinite(RX.duration) || RX.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = XX, XX._referenceCount++, this.format = XX.getFormat(), null !== this.format && !dX.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: XX.getCodedWidth(),
              height: XX.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = XX.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = XX.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = RX.rotation ?? 0, this.flip = RX.flip ?? !1, this.timestamp = RX.timestamp, this.duration = RX.duration ?? 0, this.colorSpace = XX.getColorSpace()
        }
        this.encodeOptions = RX?.encodeOptions ?? {}, this.pixelAspectRatio = (0, fX.jd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), LX?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, fX.M)(null !== this._data), this._data instanceof cX ? new PX(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : TX(this._data) ? new PX(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, fX.M)(this._layout), new PX(this._data, {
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
        })) : new PX(this._data, {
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
        this._closed || (LX?.unregister(this), this._data instanceof cX ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : TX(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (SX(XX), this._closed) throw new Error("VideoSample is closed.");
        if (null == (XX.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (TX(this._data)) return this._data.allocationSize(XX);
        return ZX(this, XX).allocationSize
      }
      async copyTo(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, fX.wb)(XX)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (SX(RX), this._closed) throw new Error("VideoSample is closed.");
        if (null == (RX.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, fX.M)(null !== this._data), TX(this._data)) return this._data.copyTo(XX, RX);
        if (RX.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(RX.format)) {
          if (!(this._data instanceof cX)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const CX = this.toVideoFrame(),
              fX = await CX.copyTo(XX, RX);
            return CX.close(), fX
          } {
            const CX = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const fX = nX(CX, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, RX.colorSpace ?? "srgb"), !1);
              if (!(fX instanceof PX)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(fX.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${fX.format}' instead.`);
              return await fX.copyTo(XX, RX)
            } catch (hX) {
              CX.error = hX, CX.hasError = !0
            } finally {
              AX(CX)
            }
          }
        }
        const CX = ZX(this, RX);
        (0, fX.M)(this.format);
        const aX = (0, fX.sd)(XX);
        if (aX.byteLength < CX.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${CX.allocationSize}, Available: ${aX.byteLength}`);
        const oX = WX(this.format);
        let iX;
        if (this._data instanceof cX) {
          let XX = this._data.getDataPlanes();
          if ((0, fX.Sb)(XX) && (XX = await XX), !Array.isArray(XX) || XX.some((XX => !(XX.data instanceof Uint8Array) || !Number.isInteger(XX.stride) || XX.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          iX = XX
        } else if (this._data instanceof Uint8Array)(0, fX.M)(this._layout), (0, fX.M)(this._layout.length === oX.length), iX = this._layout.map(((XX, RX) => {
          const CX = Math.ceil(this.codedHeight / oX[RX].heightDivisor);
          return {
            data: this._data.subarray(XX.offset, XX.offset + XX.stride * CX),
            stride: XX.stride
          }
        }));
        else {
          const XX = this._data.getContext("2d");
          (0, fX.M)(XX);
          const RX = XX.getImageData(0, 0, this.codedWidth, this.codedHeight);
          iX = [{
            data: (0, fX.sd)(RX.data),
            stride: 4 * this.codedWidth
          }]
        }
        const LX = [],
          dX = oX.length;
        for (let fX = 0; fX < dX; fX++) {
          const XX = CX.computedLayouts[fX],
            RX = iX[fX].stride,
            nX = iX[fX].data;
          let AX = XX.sourceTop * RX;
          AX += XX.sourceLeftBytes;
          let oX = XX.destinationOffset;
          const cX = XX.sourceWidthBytes,
            dX = {
              offset: oX,
              stride: XX.destinationStride
            };
          for (let CX = 0; CX < XX.sourceHeight; CX++) {
            if (AX + cX > nX.byteLength) throw new Error("Source buffer OOB read.");
            if (oX + cX > aX.byteLength) throw new Error("Destination buffer OOB write.");
            const CX = nX.subarray(AX, AX + cX);
            aX.set(CX, oX), AX += RX, oX += XX.destinationStride
          }
          LX.push(dX)
        }
        if (void 0 !== RX.format) {
          const XX = this.format.startsWith("RGB") !== RX.format.startsWith("RGB"),
            fX = this.format.includes("X") && RX.format.includes("A");
          if (XX || fX)
            for (let RX = 0; RX < CX.allocationSize; RX += 4) {
              if (XX) {
                const XX = aX[RX],
                  CX = aX[RX + 2];
                aX[RX] = CX, aX[RX + 2] = XX
              }
              fX && (aX[RX + 3] = 255)
            }
        }
        return LX
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, fX.M)(null !== this._data), this._data instanceof cX) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const XX = this._data.getDataPlanes();
          if ((0, fX.Sb)(XX)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const RX = XX.reduce(((XX, RX) => XX + RX.data.byteLength), 0),
            CX = new Uint8Array(RX);
          let aX = 0;
          const nX = [];
          for (const fX of XX) CX.set(fX.data, aX), nX.push(aX), aX += fX.data.byteLength;
          return new VideoFrame(CX, {
            format: this.format,
            layout: XX.map(((XX, RX) => ({
              offset: nX[RX],
              stride: XX.stride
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
        return TX(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, fX.M)(this._layout), new VideoFrame(this._data, {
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
      draw(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        let LX = 0,
          cX = 0,
          dX = this.displayWidth,
          hX = this.displayHeight,
          PX = 0,
          GX = 0,
          NX = this.displayWidth,
          eX = this.displayHeight;
        if (void 0 !== nX ? (LX = RX, cX = CX, dX = fX, hX = aX, PX = nX, GX = AX, void 0 !== oX ? (NX = oX, eX = iX) : (NX = dX, eX = hX)) : (PX = RX, GX = CX, void 0 !== fX && (NX = fX, eX = aX)), !("undefined" !== typeof CanvasRenderingContext2D && XX instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && XX instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(LX)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(cX)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(dX) || dX < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(hX) || hX < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(PX)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(GX)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(NX) || NX < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(eX) || eX < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: LX,
          sy: cX,
          sWidth: dX,
          sHeight: hX
        } = this._unmapSourceRegion(LX, cX, dX, hX, this.rotation, this.flip));
        const bX = this.toCanvasImageSource();
        XX.save();
        const QX = PX + NX / 2,
          TX = GX + eX / 2;
        XX.translate(QX, TX), this.flip && XX.scale(-1, 1), XX.rotate(this.rotation * Math.PI / 180);
        const uX = this.rotation % 180 === 0 ? 1 : NX / eX;
        XX.scale(1 / uX, uX), XX.drawImage(bX, LX, cX, dX, hX, -NX / 2, -eX / 2, NX, eX), XX.restore()
      }
      drawWithFit(XX, RX) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && XX instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && XX instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!RX || "object" !== typeof RX) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(RX.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== RX.rotation && ![0, 90, 180, 270].includes(RX.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== RX.flip && "boolean" !== typeof RX.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== RX.crop && jX(RX.crop, "options.");
        const CX = XX.canvas.width,
          fX = XX.canvas.height,
          aX = RX.rotation ?? this.rotation,
          nX = RX.flip ?? this.flip,
          [AX, oX] = aX % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let iX, LX, cX, dX, hX = RX.crop;
        hX && (hX = uX(hX, AX, oX));
        const {
          sx: PX,
          sy: GX,
          sWidth: NX,
          sHeight: eX
        } = this._unmapSourceRegion(RX.crop?.left ?? 0, RX.crop?.top ?? 0, RX.crop?.width ?? AX, RX.crop?.height ?? oX, aX, nX);
        if ("fill" === RX.fit) iX = 0, LX = 0, cX = CX, dX = fX;
        else {
          const [XX, aX] = RX.crop ? [RX.crop.width, RX.crop.height] : [AX, oX], nX = "contain" === RX.fit ? Math.min(CX / XX, fX / aX) : Math.max(CX / XX, fX / aX);
          cX = XX * nX, dX = aX * nX, iX = (CX - cX) / 2, LX = (fX - dX) / 2
        }
        XX.save();
        const bX = aX % 180 === 0 ? 1 : cX / dX;
        XX.translate(CX / 2, fX / 2), nX && XX.scale(-1, 1), XX.rotate(aX * Math.PI / 180), XX.scale(1 / bX, bX), XX.translate(-CX / 2, -fX / 2), XX.drawImage(this.toCanvasImageSource(), PX, GX, NX, eX, iX, LX, cX, dX), XX.restore()
      }
      _unmapSourceRegion(XX, RX, CX, fX, aX, nX) {
        if (nX) {
          XX = (aX % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - XX - CX
        }
        return 90 === aX ? [XX, RX, CX, fX] = [RX, this.squarePixelHeight - XX - CX, fX, CX] : 180 === aX ? [XX, RX] = [this.squarePixelWidth - XX - CX, this.squarePixelHeight - RX - fX] : 270 === aX && ([XX, RX, CX, fX] = [this.squarePixelWidth - RX - fX, XX, fX, CX]), {
          sx: XX,
          sy: RX,
          sWidth: CX,
          sHeight: fX
        }
      }
      _drawWithFitAndMipmapping(XX, RX, CX) {
        const fX = XX.width,
          aX = XX.height,
          [nX, AX] = CX.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          oX = CX.crop ? CX.crop.width : nX,
          iX = CX.crop ? CX.crop.height : AX;
        let LX = 0;
        2 * fX < oX && 2 * aX < iX && (LX = Math.floor(Math.log2(Math.min(oX / fX, iX / aX))));
        const cX = fX * 2 ** LX,
          dX = aX * 2 ** LX,
          {
            canvas: hX,
            context: PX,
            isNew: GX
          } = LX > 0 ? bX(cX, dX) : {
            canvas: XX,
            context: RX,
            isNew: CX.targetIsFresh
          };
        PX.imageSmoothingQuality = "high", CX.fillBlack ? (PX.fillStyle = "black", PX.fillRect(0, 0, cX, dX)) : GX || PX.clearRect(0, 0, cX, dX), this.drawWithFit(PX, {
          fit: CX.fit,
          rotation: CX.rotation,
          flip: CX.flip,
          crop: CX.crop
        }), PX.globalCompositeOperation = "copy";
        for (let NX = LX; NX > 1; NX--) {
          const XX = fX * 2 ** NX,
            RX = aX * 2 ** NX;
          PX.drawImage(hX, 0, 0, XX, RX, 0, 0, XX / 2, RX / 2)
        }
        PX.globalCompositeOperation = "source-over", LX > 0 && (RX.imageSmoothingQuality = "high", RX.globalCompositeOperation = "copy", RX.drawImage(hX, 0, 0, 2 * fX, 2 * aX, 0, 0, fX, aX), RX.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, fX.M)(null !== this._data), this._data instanceof cX || this._data instanceof Uint8Array) {
          const XX = this.toVideoFrame();
          return queueMicrotask((() => XX.close())), XX
        }
        return this._data
      }
      async transform(XX) {
        if (!XX || "object" !== typeof XX) throw new TypeError("options must be an object.");
        if (void 0 !== XX.width && (!Number.isInteger(XX.width) || XX.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== XX.height && (!Number.isInteger(XX.height) || XX.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== XX.roundDimensionsTo && (!Number.isInteger(XX.roundDimensionsTo) || XX.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== XX.fit && !["fill", "contain", "cover"].includes(XX.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== XX.width && void 0 !== XX.height && void 0 === XX.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== XX.rotate && ![0, 90, 180, 270].includes(XX.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== XX.flip && "boolean" !== typeof XX.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== XX.crop && jX(XX.crop, "options."), void 0 !== XX.alpha && !["keep", "discard"].includes(XX.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: RX,
          flip: CX
        } = (0, fX.gb)(this.rotation, this.flip, XX.rotate ?? 0, XX.flip ?? !1), [aX, nX] = RX % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let AX = XX.crop;
        AX && (AX = uX(AX, aX, nX));
        const oX = AX ? AX.width : aX,
          iX = AX ? AX.height : nX,
          LX = oX / iX;
        let cX, dX;
        void 0 !== XX.width && void 0 === XX.height ? (cX = XX.width, dX = cX / LX) : void 0 === XX.width && void 0 !== XX.height ? (dX = XX.height, cX = dX * LX) : void 0 !== XX.width && void 0 !== XX.height ? (cX = XX.width, dX = XX.height) : (cX = oX, dX = iX), cX = (0, fX.Vc)(cX, XX.roundDimensionsTo ?? 1), dX = (0, fX.Vc)(dX, XX.roundDimensionsTo ?? 1);
        const hX = {
          width: cX,
          height: dX,
          fit: XX.fit ?? "fill",
          rotation: RX,
          flip: CX,
          crop: AX ?? {
            left: 0,
            top: 0,
            width: aX,
            height: nX
          },
          alpha: XX.alpha ?? "keep"
        };
        for (const PX of GX) {
          let XX = PX(this, hX);
          if ((0, fX.Sb)(XX) && (XX = await XX), null !== XX) return XX
        }
        const {
          canvas: NX,
          context: eX,
          isNew: QX
        } = bX(hX.width, hX.height);
        return this._drawWithFitAndMipmapping(NX, eX, {
          fit: hX.fit,
          rotation: hX.rotation,
          flip: hX.flip,
          crop: hX.crop,
          targetIsFresh: QX,
          fillBlack: "discard" === hX.alpha
        }), new PX(NX, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(XX) {
        if (![0, 90, 180, 270].includes(XX)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = XX
      }
      setFlip(XX) {
        if ("boolean" !== typeof XX) throw new TypeError("newFlip must be a boolean.");
        this.flip = XX
      }
      setTimestamp(XX) {
        if (!Number.isFinite(XX)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = XX
      }
      setDuration(XX) {
        if (!Number.isFinite(XX) || XX < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = XX
      }
      setEncodeOptions(XX) {
        if (!XX || "object" !== typeof XX) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = XX
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const GX = [],
      NX = [];
    let eX = 0;
    const bX = (XX, RX) => {
      for (const fX of NX)
        if (fX.canvas.width === XX && fX.canvas.height === RX) return fX.age = eX++, {
          canvas: fX.canvas,
          context: fX.context,
          isNew: !1
        };
      let CX;
      if ("undefined" !== typeof OffscreenCanvas) CX = new OffscreenCanvas(XX, RX);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        CX = document.createElement("canvas"), CX.width = XX, CX.height = RX
      }
      const aX = CX.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!aX) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return NX.length >= 3 && NX.splice((0, fX.H)(NX, (XX => XX.age)), 1), NX.push({
        canvas: CX,
        context: aX,
        age: eX++
      }), {
        canvas: CX,
        context: aX,
        isNew: !0
      }
    };
    class QX {
      constructor(XX) {
        if (void 0 !== XX) {
          if (!XX || "object" !== typeof XX) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const RX = Object.keys(fX.e);
          if (null != XX.primaries && !RX.includes(XX.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${RX.join(", ")}.`);
          const CX = Object.keys(fX.x);
          if (null != XX.transfer && !CX.includes(XX.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${CX.join(", ")}.`);
          const aX = Object.keys(fX.p);
          if (null != XX.matrix && !aX.includes(XX.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${aX.join(", ")}.`);
          if (null != XX.fullRange && "boolean" !== typeof XX.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = XX?.primaries ?? null, this.transfer = XX?.transfer ?? null, this.matrix = XX?.matrix ?? null, this.fullRange = XX?.fullRange ?? null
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
    const TX = XX => "undefined" !== typeof VideoFrame && XX instanceof VideoFrame,
      uX = (XX, RX, CX) => {
        const aX = Math.min(XX.left, RX),
          nX = Math.min(XX.top, CX),
          AX = Math.min(XX.width, RX - aX),
          oX = Math.min(XX.height, CX - nX);
        return (0, fX.M)(AX >= 0), (0, fX.M)(oX >= 0), {
          left: aX,
          top: nX,
          width: AX,
          height: oX
        }
      },
      jX = (XX, RX) => {
        if (!XX || "object" !== typeof XX) throw new TypeError(RX + "crop, when provided, must be an object.");
        if (!Number.isInteger(XX.left) || XX.left < 0) throw new TypeError(RX + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(XX.top) || XX.top < 0) throw new TypeError(RX + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(XX.width) || XX.width < 0) throw new TypeError(RX + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(XX.height) || XX.height < 0) throw new TypeError(RX + "crop.height must be a non-negative integer.")
      },
      SX = XX => {
        if (!XX || "object" !== typeof XX) throw new TypeError("options must be an object.");
        if (void 0 !== XX.colorSpace && !["display-p3", "srgb"].includes(XX.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== XX.format && "string" !== typeof XX.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== XX.layout) {
          if (!Array.isArray(XX.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const RX of XX.layout) {
            if (!RX || "object" !== typeof RX) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(RX.offset) || RX.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(RX.stride) || RX.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== XX.rect) {
          if (!XX.rect || "object" !== typeof XX.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== XX.rect.x && (!Number.isInteger(XX.rect.x) || XX.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== XX.rect.y && (!Number.isInteger(XX.rect.y) || XX.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== XX.rect.width && (!Number.isInteger(XX.rect.width) || XX.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== XX.rect.height && (!Number.isInteger(XX.rect.height) || XX.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      zX = (XX, RX, CX) => {
        const fX = WX(XX),
          aX = [];
        let nX = 0;
        for (const AX of fX) {
          const XX = Math.ceil(RX / AX.widthDivisor),
            fX = Math.ceil(CX / AX.heightDivisor),
            oX = XX * AX.sampleBytes,
            iX = oX * fX;
          aX.push({
            offset: nX,
            stride: oX
          }), nX += iX
        }
        return aX
      },
      WX = XX => {
        const RX = (XX, RX, CX, fX, aX) => {
          const nX = [{
            sampleBytes: XX,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: RX,
            widthDivisor: CX,
            heightDivisor: fX
          }, {
            sampleBytes: RX,
            widthDivisor: CX,
            heightDivisor: fX
          }];
          return aX && nX.push({
            sampleBytes: XX,
            widthDivisor: 1,
            heightDivisor: 1
          }), nX
        };
        switch (XX) {
          case "I420":
            return RX(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return RX(2, 2, 2, 2, !1);
          case "I420A":
            return RX(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return RX(2, 2, 2, 2, !0);
          case "I422":
            return RX(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return RX(2, 2, 2, 1, !1);
          case "I422A":
            return RX(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return RX(2, 2, 2, 1, !0);
          case "I444":
            return RX(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return RX(2, 2, 1, 1, !1);
          case "I444A":
            return RX(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return RX(2, 2, 1, 1, !0);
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
            (0, fX.J)(XX), (0, fX.M)(!1)
        }
      },
      ZX = (XX, RX) => {
        const CX = {
            left: 0,
            top: 0,
            width: XX.codedWidth,
            height: XX.codedHeight
          },
          fX = RX.rect,
          aX = JX(CX, fX, XX.codedWidth, XX.codedHeight, XX.format),
          nX = RX.layout;
        let AX;
        if (RX.format && RX.format !== XX.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(RX.format)) throw new Error("NotSupportedError: Invalid destination format.");
          AX = RX.format
        } else AX = XX.format;
        return BX(aX, AX, nX)
      },
      JX = (XX, RX, CX, fX, aX) => {
        const nX = {
          ...XX
        };
        if (void 0 !== RX) {
          if (0 === RX.width || 0 === RX.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((RX.x || 0) + (RX.width || 0) > CX) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((RX.y || 0) + (RX.height || 0) > fX) throw new TypeError("visibleRect exceeds codedHeight.");
          nX.x = RX.x || 0, nX.y = RX.y || 0, nX.width = RX.width || 0, nX.height = RX.height || 0
        }
        if (!pX(aX, nX)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return nX
      },
      pX = (XX, RX) => {
        if (null === XX) return !0;
        const CX = WX(XX);
        for (let fX = 0; fX < CX.length; fX++) {
          const XX = CX[fX],
            aX = XX.widthDivisor,
            nX = XX.heightDivisor;
          if ((RX.x || 0) % aX !== 0) return !1;
          if ((RX.y || 0) % nX !== 0) return !1
        }
        return !0
      },
      BX = (XX, RX, CX) => {
        const fX = WX(RX),
          aX = fX.length;
        if (void 0 !== CX && CX.length !== aX) throw new TypeError(`Layout must have ${aX} planes.`);
        let nX = 0;
        const AX = [],
          oX = [];
        for (let iX = 0; iX < aX; iX++) {
          const RX = fX[iX],
            aX = RX.sampleBytes,
            LX = RX.widthDivisor,
            cX = RX.heightDivisor,
            dX = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (dX.sourceTop = Math.ceil(Math.trunc(XX.y || 0) / cX), dX.sourceHeight = Math.ceil(Math.trunc(XX.height || 0) / cX), dX.sourceLeftBytes = Math.floor(Math.trunc(XX.x || 0) / LX) * aX, dX.sourceWidthBytes = Math.floor(Math.trunc(XX.width || 0) / LX) * aX, void 0 !== CX) {
            const XX = CX[iX];
            if (XX.stride < dX.sourceWidthBytes) throw new TypeError(`Stride for plane ${iX} is too small.`);
            dX.destinationOffset = XX.offset, dX.destinationStride = XX.stride
          } else dX.destinationOffset = nX, dX.destinationStride = dX.sourceWidthBytes;
          const hX = dX.destinationStride * dX.sourceHeight + dX.destinationOffset;
          if (hX > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          oX.push(hX), nX = Math.max(nX, hX);
          for (let XX = 0; XX < iX; XX++) {
            const RX = AX[XX];
            if (!(oX[iX] <= RX.destinationOffset || oX[XX] <= dX.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          AX.push(dX)
        }
        return {
          allocationSize: nX,
          computedLayouts: AX
        }
      },
      VX = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class MX {
      constructor() {
        this._referenceCount = 0
      }
    }
    class UX {
      get microsecondTimestamp() {
        return Math.trunc(fX.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(fX.u * this.duration)
      }
      constructor(XX) {
        if (this._closed = !1, mX(XX)) {
          if (null === XX.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = XX, this.format = XX.format, this.sampleRate = XX.sampleRate, this.numberOfFrames = XX.numberOfFrames, this.numberOfChannels = XX.numberOfChannels, this.timestamp = XX.timestamp / 1e6, this.duration = XX.numberOfFrames / XX.sampleRate
        } else if (XX instanceof MX) {
          if (this._data = XX, XX._referenceCount++, this.format = XX.getFormat(), !VX.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = XX.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = XX.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = XX.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = XX.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!XX || "object" !== typeof XX) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!VX.has(XX.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(XX.sampleRate) || XX.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(XX.numberOfChannels) || 0 === XX.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(XX?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const RX = XX.data.byteLength / (FX(XX.format) * XX.numberOfChannels);
          if (!Number.isInteger(RX)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let CX;
          if (this.format = XX.format, this.sampleRate = XX.sampleRate, this.numberOfFrames = RX, this.numberOfChannels = XX.numberOfChannels, this.timestamp = XX.timestamp, this.duration = RX / XX.sampleRate, XX.data instanceof ArrayBuffer) CX = new Uint8Array(XX.data);
          else {
            if (!ArrayBuffer.isView(XX.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            CX = new Uint8Array(XX.data.buffer, XX.data.byteOffset, XX.data.byteLength)
          }
          const fX = this.numberOfFrames * this.numberOfChannels * FX(this.format);
          if (CX.byteLength < fX) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = CX
        }
        LX?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(XX) {
        if (!XX || "object" !== typeof XX) throw new TypeError("options must be an object.");
        if (!Number.isInteger(XX.planeIndex) || XX.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== XX.format && !VX.has(XX.format)) throw new TypeError("Invalid format.");
        if (void 0 !== XX.frameOffset && (!Number.isInteger(XX.frameOffset) || XX.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== XX.frameCount && (!Number.isInteger(XX.frameCount) || XX.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const RX = XX.format ?? this.format,
          CX = XX.frameOffset ?? 0;
        if (CX >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const fX = void 0 !== XX.frameCount ? XX.frameCount : this.numberOfFrames - CX;
        if (fX > this.numberOfFrames - CX) throw new RangeError("frameCount out of range");
        const aX = FX(RX),
          nX = xX(RX);
        if (nX && XX.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!nX && 0 !== XX.planeIndex) throw new RangeError("planeIndex out of range");
        return (nX ? fX : fX * this.numberOfChannels) * aX
      }
      copyTo(XX, RX) {
        if (!(0, fX.wb)(XX)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!RX || "object" !== typeof RX) throw new TypeError("options must be an object.");
        if (!Number.isInteger(RX.planeIndex) || RX.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== RX.format && !VX.has(RX.format)) throw new TypeError("Invalid format.");
        if (void 0 !== RX.frameOffset && (!Number.isInteger(RX.frameOffset) || RX.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== RX.frameCount && (!Number.isInteger(RX.frameCount) || RX.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: CX,
          frameCount: aX,
          frameOffset: nX
        } = RX;
        let {
          planeIndex: AX
        } = RX, oX = this.format;
        const iX = CX ?? this.format;
        if (!iX) throw new Error("Destination format not determined");
        const LX = this.numberOfFrames,
          cX = this.numberOfChannels,
          dX = nX ?? 0;
        if (dX >= LX) throw new RangeError("frameOffset out of range");
        const hX = void 0 !== aX ? aX : LX - dX;
        if (hX > LX - dX) throw new RangeError("frameCount out of range");
        const PX = FX(iX),
          GX = xX(iX);
        if (GX && AX >= cX) throw new RangeError("planeIndex out of range");
        if (!GX && 0 !== AX) throw new RangeError("planeIndex out of range");
        const NX = (GX ? hX : hX * cX) * PX;
        if (XX.byteLength < NX) throw new RangeError("Destination buffer is too small");
        const eX = (0, fX.qd)(XX),
          bX = kX(iX);
        if (mX(this._data)) {
          if ((0, fX.Xb)() && cX > 2 && iX !== oX) return void KX(this._data, eX, oX, iX, cX, AX, dX, hX);
          try {
            return void this._data.copyTo(XX, {
              planeIndex: AX,
              frameOffset: dX,
              frameCount: hX,
              format: iX
            })
          } catch (zX) {
            if ("f32-planar" === iX) throw zX;
            oX = "f32-planar"
          }
        }
        const QX = yX(oX),
          TX = FX(oX),
          uX = xX(oX);
        let jX;
        if (this._data instanceof MX) {
          const XX = XX => {
            const RX = this._data.getDataPlane(XX);
            if (!(RX instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const CX = LX * TX * (uX ? 1 : cX);
            if (RX.byteLength !== CX) throw new TypeError(`Data plane ${XX} has invalid size. Expected exactly ${CX} bytes, got ${RX.byteLength} bytes.`);
            return RX
          };
          if (uX)
            if (GX) jX = XX(AX), AX = 0;
            else {
              jX = new Uint8Array(LX * TX * cX);
              for (let RX = 0; RX < cX; RX++) {
                const CX = XX(RX);
                jX.set(CX, RX * LX * TX)
              }
            }
          else jX = XX(0)
        } else if (this._data instanceof Uint8Array) jX = this._data;
        else if ((0, fX.M)("f32-planar" === oX), GX) jX = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: AX
        })), this._data.copyTo(jX, {
          format: "f32-planar",
          planeIndex: AX
        }), AX = 0;
        else {
          jX = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * cX);
          for (let XX = 0; XX < cX; XX++) this._data.copyTo(jX.subarray(XX * LX * TX, (XX + 1) * LX * TX), {
            format: "f32-planar",
            planeIndex: XX
          })
        }
        const SX = (0, fX.qd)(jX);
        for (let fX = 0; fX < hX; fX++)
          if (GX) {
            let XX;
            XX = uX ? (AX * LX + (fX + dX)) * TX : ((fX + dX) * cX + AX) * TX;
            bX(eX, fX * PX, QX(SX, XX))
          } else
            for (let XX = 0; XX < cX; XX++) {
              let RX;
              RX = uX ? (XX * LX + (fX + dX)) * TX : ((fX + dX) * cX + XX) * TX;
              bX(eX, (fX * cX + XX) * PX, QX(SX, RX))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof MX) {
          const XX = new UX(this._data);
          return XX.setTimestamp(this.timestamp), XX
        }
        if (mX(this._data)) {
          const XX = new UX(this._data.clone());
          return XX.setTimestamp(this.timestamp), XX
        }
        return new UX({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(XX) || XX < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(RX) || RX < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (XX > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (RX > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (RX < XX) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const CX = RX - XX,
          fX = FX(this.format);
        let aX;
        if (xX(this.format)) {
          const RX = CX * fX;
          if (aX = new Uint8Array(RX * this.numberOfChannels), CX > 0)
            for (let fX = 0; fX < this.numberOfChannels; fX++) this.copyTo(aX.subarray(fX * RX, (fX + 1) * RX), {
              planeIndex: fX,
              format: this.format,
              frameOffset: XX,
              frameCount: CX
            })
        } else aX = new Uint8Array(CX * this.numberOfChannels * fX), CX > 0 && this.copyTo(aX, {
          planeIndex: 0,
          format: this.format,
          frameOffset: XX,
          frameCount: CX
        });
        return new UX({
          data: aX,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + XX / this.sampleRate
        })
      }
      close() {
        this._closed || (LX?.unregister(this), this._data instanceof MX ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : mX(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof MX ? this._createAudioDataFromData() : mX(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (xX(this.format)) {
          const XX = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            RX = new ArrayBuffer(XX * this.numberOfChannels);
          for (let CX = 0; CX < this.numberOfChannels; CX++) this.copyTo(new Uint8Array(RX, CX * XX, XX), {
            planeIndex: CX,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: RX
          })
        } {
          const XX = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(XX, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: XX
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const XX = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          RX = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let CX = 0; CX < this.numberOfChannels; CX++) this.copyTo(RX, {
          planeIndex: CX,
          format: "f32-planar"
        }), XX.copyToChannel(RX, CX);
        return XX
      }
      setTimestamp(XX) {
        if (!Number.isFinite(XX)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = XX
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(XX, RX) {
        if (!(XX instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const CX = XX.numberOfChannels,
          fX = XX.sampleRate,
          aX = XX.length,
          nX = Math.floor(24e4 / CX);
        let AX = 0,
          oX = aX;
        for (; oX > 0;) {
          const aX = Math.min(nX, oX),
            iX = new Float32Array(CX * aX);
          for (let RX = 0; RX < CX; RX++) XX.copyFromChannel(iX.subarray(RX * aX, (RX + 1) * aX), RX, AX);
          yield new UX({
            format: "f32-planar",
            sampleRate: fX,
            numberOfFrames: aX,
            numberOfChannels: CX,
            timestamp: RX + AX / fX,
            data: iX
          }), AX += aX, oX -= aX
        }
      }
      static fromAudioBuffer(XX, RX) {
        if (!(XX instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const CX = XX.numberOfChannels,
          fX = XX.sampleRate,
          aX = XX.length,
          nX = Math.floor(24e4 / CX);
        let AX = 0,
          oX = aX;
        const iX = [];
        for (; oX > 0;) {
          const aX = Math.min(nX, oX),
            LX = new Float32Array(CX * aX);
          for (let RX = 0; RX < CX; RX++) XX.copyFromChannel(LX.subarray(RX * aX, (RX + 1) * aX), RX, AX);
          const cX = new UX({
            format: "f32-planar",
            sampleRate: fX,
            numberOfFrames: aX,
            numberOfChannels: CX,
            timestamp: RX + AX / fX,
            data: LX
          });
          iX.push(cX), AX += aX, oX -= aX
        }
        return iX
      }
    }
    const FX = XX => {
        switch (XX) {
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
      xX = XX => {
        switch (XX) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      yX = XX => {
        switch (XX) {
          case "u8":
          case "u8-planar":
            return (XX, RX) => (XX.getUint8(RX) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (XX, RX) => XX.getInt16(RX, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (XX, RX) => XX.getInt32(RX, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (XX, RX) => XX.getFloat32(RX, !0)
        }
      },
      kX = XX => {
        switch (XX) {
          case "u8":
          case "u8-planar":
            return (XX, RX, CX) => XX.setUint8(RX, (0, fX.Z)(Math.round(128 * CX) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (XX, RX, CX) => XX.setInt16(RX, (0, fX.Z)(Math.round(32768 * CX), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (XX, RX, CX) => XX.setInt32(RX, (0, fX.Z)(Math.round(2147483648 * CX), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (XX, RX, CX) => XX.setFloat32(RX, CX, !0)
        }
      },
      mX = XX => "undefined" !== typeof AudioData && XX instanceof AudioData,
      vX = XX => {
        switch (XX) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return XX
        }
      },
      KX = (XX, RX, CX, aX, nX, AX, oX, iX) => {
        const LX = yX(CX),
          cX = kX(aX),
          dX = FX(CX),
          hX = FX(aX),
          PX = xX(CX);
        if (xX(aX))
          if (PX) {
            const aX = new ArrayBuffer(iX * dX),
              nX = (0, fX.qd)(aX);
            XX.copyTo(aX, {
              planeIndex: AX,
              frameOffset: oX,
              frameCount: iX,
              format: CX
            });
            for (let XX = 0; XX < iX; XX++) {
              cX(RX, XX * hX, LX(nX, XX * dX))
            }
          } else {
            const aX = new ArrayBuffer(iX * nX * dX),
              PX = (0, fX.qd)(aX);
            XX.copyTo(aX, {
              planeIndex: 0,
              frameOffset: oX,
              frameCount: iX,
              format: CX
            });
            for (let XX = 0; XX < iX; XX++) {
              cX(RX, XX * hX, LX(PX, (XX * nX + AX) * dX))
            }
          }
        else if (PX) {
          const aX = new ArrayBuffer(iX * dX),
            AX = (0, fX.qd)(aX);
          for (let fX = 0; fX < nX; fX++) {
            XX.copyTo(aX, {
              planeIndex: fX,
              frameOffset: oX,
              frameCount: iX,
              format: CX
            });
            for (let XX = 0; XX < iX; XX++) {
              cX(RX, (XX * nX + fX) * hX, LX(AX, XX * dX))
            }
          }
        } else {
          const aX = new ArrayBuffer(iX * nX * dX),
            AX = (0, fX.qd)(aX);
          XX.copyTo(aX, {
            planeIndex: 0,
            frameOffset: oX,
            frameCount: iX,
            format: CX
          });
          for (let XX = 0; XX < iX; XX++)
            for (let CX = 0; CX < nX; CX++) {
              const fX = XX * nX + CX;
              cX(RX, fX * hX, LX(AX, fX * dX))
            }
        }
      },
      qX = (XX, RX) => {
        const CX = XX.allocationSize({
            format: RX,
            planeIndex: 0
          }),
          fX = new ArrayBuffer(CX);
        return XX.copyTo(fX, {
          format: RX,
          planeIndex: 0
        }), new UX({
          data: fX,
          format: RX,
          numberOfChannels: XX.numberOfChannels,
          sampleRate: XX.sampleRate,
          timestamp: XX.timestamp,
          duration: XX.duration
        })
      }
  },
  41570: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => AX,
      e: () => LX,
      f: () => nX,
      g: () => iX
    });
    const fX = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      aX = /^WEBVTT(.|\n)*?\n{2}/,
      nX = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class AX {
      constructor(XX) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = XX
      }
      parse(XX) {
        let RX;
        if (XX = XX.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), fX.lastIndex = 0, !this.preambleText) {
          if (!aX.test(XX)) throw new Error("WebVTT preamble incorrect.");
          RX = fX.exec(XX);
          const CX = XX.slice(0, RX?.index ?? XX.length).trimEnd();
          if (!CX) throw new Error("No WebVTT preamble provided.");
          this.preambleText = CX, RX && (XX = XX.slice(RX.index), fX.lastIndex = 0)
        }
        for (; RX = fX.exec(XX);) {
          const CX = XX.slice(0, RX.index),
            aX = RX[1],
            nX = RX.index + RX[0].length,
            AX = XX.indexOf("\n", nX) + 1,
            oX = XX.slice(nX, AX).trim();
          let LX = XX.indexOf("\n\n", nX); - 1 === LX && (LX = XX.length);
          const cX = iX(RX[2]),
            dX = iX(RX[3]) - cX,
            hX = XX.slice(AX, LX).trim();
          XX = XX.slice(LX).trimStart(), fX.lastIndex = 0;
          const PX = {
              timestamp: cX / 1e3,
              duration: dX / 1e3,
              text: hX,
              identifier: aX,
              settings: oX,
              notes: CX
            },
            GX = {};
          this.preambleEmitted || (GX.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(PX, GX)
        }
      }
    }
    const oX = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      iX = XX => {
        const RX = oX.exec(XX);
        if (!RX) throw new Error("Expected match.");
        return 36e5 * Number(RX[1] || "0") + 6e4 * Number(RX[2]) + 1e3 * Number(RX[3]) + Number(RX[4])
      },
      LX = XX => {
        const RX = Math.floor(XX / 36e5),
          CX = Math.floor(XX % 36e5 / 6e4),
          fX = Math.floor(XX % 6e4 / 1e3),
          aX = XX % 1e3;
        return RX.toString().padStart(2, "0") + ":" + CX.toString().padStart(2, "0") + ":" + fX.toString().padStart(2, "0") + "." + aX.toString().padStart(3, "0")
      }
  },
  41588: (XX, RX, CX) => {
    var fX;
    CX.d(RX, {
      d: () => LX,
      h: () => cX,
      l: () => hX,
      m: () => AX
    });
    var aX = CX(41594),
      nX = CX(41516);
    "undefined" !== typeof(fX || (fX = CX.t(aX, 2))) && (fX || (fX = CX.t(aX, 2)));
    class AX extends nX.h {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(XX) {
        !1 !== this._monotonicity && (this._monotonicity = XX)
      }
      _dispatchWrite(XX, RX) {
        this.onwrite?.(XX, RX), this._emit("write", {
          start: XX,
          end: RX
        })
      }
      slice(XX) {
        if (!Number.isInteger(XX) || XX < 0) throw new TypeError("offset must be a non-negative integer.");
        return new dX(this, XX)
      }
    }
    const oX = 65536,
      iX = 2 ** 32;
    class LX extends AX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !XX || "object" !== typeof XX) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== XX.onFinalize && "function" !== typeof XX.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = XX, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(oX, {
            maxByteLength: iX
          })
        } catch {
          this._buffer = new ArrayBuffer(oX), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(oX);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(XX) {
        let RX = this._buffer.byteLength;
        for (; RX < XX;) RX *= 2;
        if (RX !== this._buffer.byteLength) {
          if (RX > iX) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(RX);
          else {
            const XX = new ArrayBuffer(RX),
              CX = new Uint8Array(XX);
            CX.set(this._bytes, 0), this._buffer = XX, this._bytes = CX
          }
        }
      }
      _start() {}
      _write(XX, RX) {
        this._ensureSize(RX + XX.byteLength), this._bytes.set(XX, RX), this._maxPos = Math.max(this._maxPos, RX + XX.byteLength), this._dispatchWrite(RX, RX + XX.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(XX, RX) {
        return this._bytes.slice(XX, RX)
      }
    }
    class cX extends AX {
      _start() {}
      _write(XX, RX) {
        this._dispatchWrite(RX, RX + XX.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class dX extends AX {
      constructor(XX, RX) {
        super(), this._baseTarget = XX, this._offset = RX
      }
      _start() {}
      _write(XX, RX) {
        this._baseTarget._write(XX, this._offset + RX), this._dispatchWrite(RX, RX + XX.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(XX) {
        super._setMonotonicity(XX), this._baseTarget._setMonotonicity(XX)
      }
    }
    class hX {
      constructor(XX, RX) {
        if (this.rootPath = XX, this.getTarget = RX, "string" !== typeof XX) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof RX) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  41568: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    const fX = "Mediabunny v1.61.3"
  },
  41579: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    var fX = CX(41516);
    class aX {
      constructor(XX, RX) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, XX._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = XX, XX._setMonotonicity(RX), XX._writerAcquired = !0
      }
      start() {
        (0, fX.M)(!this.started), this.target._start(), this.started = !0
      }
      write(XX) {
        (0, fX.M)(this.started && !this.finalized), this.maybeTrackWrites(XX), this.target._write(XX, this.pos), this.pos += XX.byteLength
      }
      seek(XX) {
        this.pos = XX
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, fX.M)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, fX.M)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(XX) {
        if (!this.trackedWrites) return;
        let RX = this.getPos();
        if (RX < this.trackedStart) {
          if (RX + XX.byteLength <= this.trackedStart) return;
          XX = XX.subarray(this.trackedStart - RX), RX = 0
        }
        const CX = RX + XX.byteLength - this.trackedStart;
        let fX = this.trackedWrites.byteLength;
        for (; fX < CX;) fX *= 2;
        if (fX !== this.trackedWrites.byteLength) {
          const XX = new Uint8Array(fX);
          XX.set(this.trackedWrites, 0), this.trackedWrites = XX
        }
        this.trackedWrites.set(XX, RX - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, RX + XX.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const XX = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, XX
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);