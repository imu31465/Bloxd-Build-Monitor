/*! For license information please see bgtm8b.288.42380447.chunk.js.LICENSE.txt */
export const id = 288;
export const ids = [288];
export const modules = {
  41718: (OO, yO, EO) => {
    function kO() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function LO(OO) {
      return OO instanceof Uint8Array && (!kO() || !Buffer.isBuffer(OO))
    }

    function zO(OO) {
      return OO instanceof ArrayBuffer
    }

    function nO(OO) {
      return !!kO() && Buffer.isBuffer(OO)
    }
    var dO = EO(41723).e,
      BO = EO(41728).c,
      HO = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    yO.e = function(OO) {
      if (!LO(OO) && !zO(OO) && !nO(OO)) throw new TypeError(HO);
      var yO = !1,
        EO = !1;
      LO(OO) ? yO = !0 : zO(OO) && (EO = !0, OO = new Uint8Array(OO));
      var kO, dO, QO, hO = new BO(OO),
        VO = hO.maxCompressedLength();
      if (yO ? (kO = new Uint8Array(VO), QO = hO.compressToBuffer(kO)) : EO ? (kO = new ArrayBuffer(VO), dO = new Uint8Array(kO), QO = hO.compressToBuffer(dO)) : (kO = Buffer.alloc(VO), QO = hO.compressToBuffer(kO)), !kO.slice) {
        var tO = new Uint8Array(Array.prototype.slice.call(kO, 0, QO));
        if (yO) return tO;
        if (EO) return tO.buffer;
        throw new Error("Not implemented")
      }
      return kO.slice(0, QO)
    }
  },
  41728: (OO, yO) => {
    var EO = new Array(15);

    function kO(OO, yO) {
      return 506832829 * OO >>> yO
    }

    function LO(OO, yO) {
      return OO[yO] + (OO[yO + 1] << 8) + (OO[yO + 2] << 16) + (OO[yO + 3] << 24)
    }

    function zO(OO, yO, EO) {
      return OO[yO] === OO[EO] && OO[yO + 1] === OO[EO + 1] && OO[yO + 2] === OO[EO + 2] && OO[yO + 3] === OO[EO + 3]
    }

    function nO(OO, yO, EO, kO, LO) {
      return EO <= 60 ? (kO[LO] = EO - 1 << 2, LO += 1) : EO < 256 ? (kO[LO] = 240, kO[LO + 1] = EO - 1, LO += 2) : (kO[LO] = 244, kO[LO + 1] = EO - 1 & 255, kO[LO + 2] = EO - 1 >>> 8, LO += 3),
        function(OO, yO, EO, kO, LO) {
          var zO;
          for (zO = 0; zO < LO; zO++) EO[kO + zO] = OO[yO + zO]
        }(OO, yO, kO, LO, EO), LO + EO
    }

    function dO(OO, yO, EO, kO) {
      return kO < 12 && EO < 2048 ? (OO[yO] = 1 + (kO - 4 << 2) + (EO >>> 8 << 5), OO[yO + 1] = 255 & EO, yO + 2) : (OO[yO] = 2 + (kO - 1 << 2), OO[yO + 1] = 255 & EO, OO[yO + 2] = EO >>> 8, yO + 3)
    }

    function BO(OO, yO, EO, kO) {
      for (; kO >= 68;) yO = dO(OO, yO, EO, 64), kO -= 64;
      return kO > 64 && (yO = dO(OO, yO, EO, 60), kO -= 60), dO(OO, yO, EO, kO)
    }

    function HO(OO, yO, dO, HO, QO) {
      for (var hO = 1; 1 << hO <= dO && hO <= 14;) hO += 1;
      var VO = 32 - (hO -= 1);
      "undefined" === typeof EO[hO] && (EO[hO] = new Uint16Array(1 << hO));
      var tO, gO = EO[hO];
      for (tO = 0; tO < gO.length; tO++) gO[tO] = 0;
      var wO, bO, DO, UO, RO, KO, cO, FO, fO, GO, ZO = yO + dO,
        vO = yO,
        JO = yO,
        pO = !0;
      if (dO >= 15)
        for (wO = ZO - 15, DO = kO(LO(OO, yO += 1), VO); pO;) {
          KO = 32, UO = yO;
          do {
            if (bO = DO, cO = KO >>> 5, KO += 1, UO = (yO = UO) + cO, yO > wO) {
              pO = !1;
              break
            }
            DO = kO(LO(OO, UO), VO), RO = vO + gO[bO], gO[bO] = yO - vO
          } while (!zO(OO, yO, RO));
          if (!pO) break;
          QO = nO(OO, JO, yO - JO, HO, QO);
          do {
            for (FO = yO, fO = 4; yO + fO < ZO && OO[yO + fO] === OO[RO + fO];) fO += 1;
            if (yO += fO, QO = BO(HO, QO, FO - RO, fO), JO = yO, yO >= wO) {
              pO = !1;
              break
            }
            gO[kO(LO(OO, yO - 1), VO)] = yO - 1 - vO, RO = vO + gO[GO = kO(LO(OO, yO), VO)], gO[GO] = yO - vO
          } while (zO(OO, yO, RO));
          if (!pO) break;
          DO = kO(LO(OO, yO += 1), VO)
        }
      return JO < ZO && (QO = nO(OO, JO, ZO - JO, HO, QO)), QO
    }

    function QO(OO) {
      this.array = OO
    }
    QO.prototype.maxCompressedLength = function() {
      var OO = this.array.length;
      return 32 + OO + Math.floor(OO / 6)
    }, QO.prototype.compressToBuffer = function(OO) {
      var yO, EO = this.array,
        kO = EO.length,
        LO = 0,
        zO = 0;
      for (zO = function(OO, yO, EO) {
          do {
            yO[EO] = 127 & OO, (OO >>>= 7) > 0 && (yO[EO] += 128), EO += 1
          } while (OO > 0);
          return EO
        }(kO, OO, zO); LO < kO;) zO = HO(EO, LO, yO = Math.min(kO - LO, 65536), OO, zO), LO += yO;
      return zO
    }, yO.c = QO
  },
  41723: (OO, yO) => {
    var EO = [0, 255, 65535, 16777215, 4294967295];

    function kO(OO, yO, EO, kO, LO) {
      var zO;
      for (zO = 0; zO < LO; zO++) EO[kO + zO] = OO[yO + zO]
    }

    function LO(OO, yO, EO, kO) {
      var LO;
      for (LO = 0; LO < kO; LO++) OO[yO + LO] = OO[yO - EO + LO]
    }

    function zO(OO) {
      this.array = OO, this.pos = 0
    }
    zO.prototype.readUncompressedLength = function() {
      for (var OO, yO, EO = 0, kO = 0; kO < 32 && this.pos < this.array.length;) {
        if (OO = this.array[this.pos], this.pos += 1, (yO = 127 & OO) << kO >>> kO !== yO) return -1;
        if (EO |= yO << kO, OO < 128) return EO;
        kO += 7
      }
      return -1
    }, zO.prototype.uncompressToBuffer = function(OO) {
      for (var yO, zO, nO, dO, BO = this.array, HO = BO.length, QO = this.pos, hO = 0; QO < BO.length;)
        if (yO = BO[QO], QO += 1, 0 === (3 & yO)) {
          if ((zO = 1 + (yO >>> 2)) > 60) {
            if (QO + 3 >= HO) return !1;
            nO = zO - 60, zO = 1 + ((zO = BO[QO] + (BO[QO + 1] << 8) + (BO[QO + 2] << 16) + (BO[QO + 3] << 24)) & EO[nO]), QO += nO
          }
          if (QO + zO > HO) return !1;
          kO(BO, QO, OO, hO, zO), QO += zO, hO += zO
        } else {
          switch (3 & yO) {
            case 1:
              zO = 4 + (yO >>> 2 & 7), dO = BO[QO] + (yO >>> 5 << 8), QO += 1;
              break;
            case 2:
              if (QO + 1 >= HO) return !1;
              zO = 1 + (yO >>> 2), dO = BO[QO] + (BO[QO + 1] << 8), QO += 2;
              break;
            case 3:
              if (QO + 3 >= HO) return !1;
              zO = 1 + (yO >>> 2), dO = BO[QO] + (BO[QO + 1] << 8) + (BO[QO + 2] << 16) + (BO[QO + 3] << 24), QO += 4
          }
          if (0 === dO || dO > hO) return !1;
          LO(OO, hO, dO, zO), hO += zO
        } return !0
    }, yO.e = zO
  },
  40432: OO => {
    OO.exports = function(OO, yO, EO, kO) {
      var LO = self || window;
      try {
        try {
          var zO;
          try {
            zO = new LO.Blob([OO])
          } catch (HO) {
            (zO = new(LO.BlobBuilder || LO.WebKitBlobBuilder || LO.MozBlobBuilder || LO.MSBlobBuilder)).append(OO), zO = zO.getBlob()
          }
          var nO = LO.URL || LO.webkitURL,
            dO = nO.createObjectURL(zO),
            BO = new LO[yO](dO, EO);
          return nO.revokeObjectURL(dO), BO
        } catch (HO) {
          return new LO[yO]("data:application/javascript,".concat(encodeURIComponent(OO)), EO)
        }
      } catch (HO) {
        if (!kO) throw Error("Inline worker is not supported");
        return new LO[yO](kO, EO)
      }
    }
  },
  41864: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      f: () => LO,
      i: () => HO,
      j: () => tO,
      m: () => nO,
      o: () => gO
    });
    var kO = EO(41871);
    const LO = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      zO = [-1, 1, 2, 3, 4, 5, 6, 8],
      nO = OO => {
        if (!OO || OO.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const yO = new kO.e(OO),
          EO = dO(yO),
          {
            frequencyIndex: LO,
            sampleRate: nO
          } = BO(yO),
          HO = yO.readBits(4);
        let QO = null;
        HO >= 1 && HO <= 7 && (QO = zO[HO]);
        let hO = EO,
          VO = !1,
          tO = nO;
        if (5 === EO || 29 === EO) VO = 29 === EO, tO = BO(yO).sampleRate, hO = dO(yO), 22 === hO && yO.skipBits(4);
        else
          for (; yO.getBitsLeft() > 15;) {
            const OO = yO.pos;
            if (695 === yO.readBits(11)) {
              5 === dO(yO) && yO.readBits(1) && (tO = BO(yO).sampleRate, yO.getBitsLeft() > 11 && 1352 === yO.readBits(11) && (VO = !!yO.readBits(1)));
              break
            }
            yO.pos = OO + 1
          }
        return null !== QO && QO > 1 && (VO = !1), {
          objectType: EO,
          coreObjectType: hO,
          frequencyIndex: LO,
          channelConfiguration: HO,
          outputSampleRate: tO,
          outputNumberOfChannels: VO && 1 === QO ? 2 : QO
        }
      },
      dO = OO => {
        const yO = OO.readBits(5);
        return 31 === yO ? 32 + OO.readBits(6) : yO
      },
      BO = OO => {
        const yO = OO.readBits(4);
        return 15 === yO ? {
          frequencyIndex: yO,
          sampleRate: OO.readBits(24)
        } : {
          frequencyIndex: yO,
          sampleRate: yO < LO.length ? LO[yO] : null
        }
      },
      HO = OO => {
        const yO = 5 === OO.objectType || 29 === OO.objectType,
          EO = 29 === OO.objectType,
          LO = yO ? OO.outputSampleRate / 2 : OO.outputSampleRate,
          nO = EO ? 1 : OO.outputNumberOfChannels,
          dO = zO.indexOf(nO);
        if (-1 === dO) throw new TypeError(`Unsupported number of channels: ${OO.outputNumberOfChannels}`);
        let BO = 16;
        OO.objectType >= 32 && (BO += 6), 15 === VO(LO) && (BO += 24), yO && (BO += 9, 15 === VO(OO.outputSampleRate) && (BO += 24));
        const HO = Math.ceil(BO / 8),
          tO = new Uint8Array(HO),
          gO = new kO.e(tO);
        return QO(gO, OO.objectType), hO(gO, LO), gO.writeBits(4, dO), yO && (hO(gO, OO.outputSampleRate), QO(gO, 2)), gO.writeBits(3, 0), tO
      },
      QO = (OO, yO) => {
        yO < 32 ? OO.writeBits(5, yO) : (OO.writeBits(5, 31), OO.writeBits(6, yO - 32))
      },
      hO = (OO, yO) => {
        const EO = VO(yO);
        OO.writeBits(4, EO), 15 === EO && OO.writeBits(24, yO)
      },
      VO = OO => {
        const yO = LO.indexOf(OO);
        return -1 === yO ? 15 : yO
      },
      tO = OO => {
        const yO = new Uint8Array(7),
          EO = new kO.e(yO),
          {
            coreObjectType: LO,
            frequencyIndex: zO,
            channelConfiguration: nO
          } = OO,
          dO = LO - 1;
        return EO.writeBits(12, 4095), EO.writeBits(1, 0), EO.writeBits(2, 0), EO.writeBits(1, 1), EO.writeBits(2, dO), EO.writeBits(4, zO), EO.writeBits(1, 0), EO.writeBits(3, nO), EO.writeBits(1, 0), EO.writeBits(1, 0), EO.writeBits(1, 0), EO.writeBits(1, 0), EO.skipBits(13), EO.writeBits(11, 2047), EO.writeBits(2, 0), {
          header: yO,
          bitstream: EO
        }
      },
      gO = (OO, yO) => {
        OO.pos = 30, OO.writeBits(13, yO)
      }
  },
  41871: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO
    });
    class kO {
      constructor(OO) {
        this.bytes = OO, this.pos = 0
      }
      seekToByte(OO) {
        this.pos = 8 * OO
      }
      readBit() {
        const OO = Math.floor(this.pos / 8),
          yO = this.bytes[OO] ?? 0,
          EO = 7 - (7 & this.pos),
          kO = (yO & 1 << EO) >> EO;
        return this.pos++, kO
      }
      readBits(OO) {
        if (1 === OO) return this.readBit();
        let yO = 0;
        for (let EO = 0; EO < OO; EO++) yO <<= 1, yO |= this.readBit();
        return yO
      }
      writeBits(OO, yO) {
        const EO = this.pos + OO;
        for (let kO = this.pos; kO < EO; kO++) {
          const OO = Math.floor(kO / 8);
          let LO = this.bytes[OO];
          const zO = 7 - (7 & kO);
          LO &= ~(1 << zO), LO |= (yO & 1 << EO - kO - 1) >> EO - kO - 1 << zO, this.bytes[OO] = LO
        }
        this.pos = EO
      }
      copyBits(OO, yO) {
        let EO = 0;
        for (; EO < OO - 7; EO += 8) this.writeBits(8, yO.readBits(8));
        const kO = OO - EO;
        kO > 0 && this.writeBits(kO, yO.readBits(kO))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const OO = this.pos / 8,
          yO = this.bytes[OO] ?? 0;
        return this.pos += 8, yO
      }
      skipBits(OO) {
        this.pos += OO
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const OO = new kO(this.bytes);
        return OO.pos = this.pos, OO
      }
    }
  },
  41877: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => MO,
      g: () => BO,
      i: () => Oy,
      k: () => AO,
      n: () => HO,
      p: () => XO,
      t: () => gy,
      w: () => DO,
      x: () => UO,
      B: () => eO,
      C: () => cO,
      E: () => uO,
      G: () => WO,
      J: () => YO,
      H: () => RO,
      M: () => JO,
      Q: () => gO,
      U: () => vO,
      Y: () => NO,
      _: () => VO,
      bb: () => tO,
      eb: () => SO,
      ib: () => hy,
      jb: () => Ey,
      kb: () => rO,
      lb: () => aO,
      pb: () => PO,
      tb: () => KO,
      wb: () => TO
    });
    var kO = EO(41873),
      LO = EO(41848),
      zO = EO(41882);
    const nO = [48e3, 44100, 32e3],
      dO = [24e3, 22050, 16e3];
    var BO, HO, QO = EO(41871),
      hO = EO(41886);
    ! function(OO) {
      OO[OO.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", OO[OO.SLICE_DPA = 2] = "SLICE_DPA", OO[OO.SLICE_DPB = 3] = "SLICE_DPB", OO[OO.SLICE_DPC = 4] = "SLICE_DPC", OO[OO.IDR = 5] = "IDR", OO[OO.SEI = 6] = "SEI", OO[OO.SPS = 7] = "SPS", OO[OO.PPS = 8] = "PPS", OO[OO.AUD = 9] = "AUD", OO[OO.SPS_EXT = 13] = "SPS_EXT"
    }(BO || (BO = {})),
    function(OO) {
      OO[OO.RASL_N = 8] = "RASL_N", OO[OO.RASL_R = 9] = "RASL_R", OO[OO.BLA_W_LP = 16] = "BLA_W_LP", OO[OO.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", OO[OO.VPS_NUT = 32] = "VPS_NUT", OO[OO.SPS_NUT = 33] = "SPS_NUT", OO[OO.PPS_NUT = 34] = "PPS_NUT", OO[OO.AUD_NUT = 35] = "AUD_NUT", OO[OO.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", OO[OO.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(HO || (HO = {}));
    const VO = function*(OO) {
        let yO = 0,
          EO = -1;
        for (; yO < OO.length - 2;) {
          const kO = OO.indexOf(0, yO);
          if (-1 === kO || kO >= OO.length - 2) break;
          yO = kO;
          let LO = 0;
          yO + 3 < OO.length && 0 === OO[yO + 1] && 0 === OO[yO + 2] && 1 === OO[yO + 3] ? LO = 4 : 0 === OO[yO + 1] && 1 === OO[yO + 2] && (LO = 3), 0 !== LO ? (-1 !== EO && yO > EO && (yield {
            offset: EO,
            length: yO - EO
          }), EO = yO + LO, yO = EO) : yO++
        } - 1 !== EO && EO < OO.length && (yield {
          offset: EO,
          length: OO.length - EO
        })
      },
      tO = function*(OO, yO) {
        let EO = 0;
        const kO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
        for (; EO + yO <= OO.length;) {
          let OO;
          1 === yO ? OO = kO.getUint8(EO) : 2 === yO ? OO = kO.getUint16(EO, !1) : 3 === yO ? OO = (0, LO.nb)(kO, EO, !1) : ((0, LO.N)(4 === yO), OO = kO.getUint32(EO, !1)), EO += yO, yield {
            offset: EO,
            length: OO
          }, EO += OO
        }
      },
      gO = OO => 31 & OO,
      wO = OO => {
        const yO = [],
          EO = OO.length;
        for (let kO = 0; kO < EO; kO++) kO + 2 < EO && 0 === OO[kO] && 0 === OO[kO + 1] && 3 === OO[kO + 2] ? (yO.push(0, 0), kO += 2) : yO.push(OO[kO]);
        return new Uint8Array(yO)
      },
      bO = new Uint8Array([0, 0, 0, 1]),
      DO = OO => {
        const yO = OO.reduce(((OO, yO) => OO + bO.byteLength + yO.byteLength), 0),
          EO = new Uint8Array(yO);
        let kO = 0;
        for (const LO of OO) EO.set(bO, kO), kO += bO.byteLength, EO.set(LO, kO), kO += LO.byteLength;
        return EO
      },
      UO = (OO, yO) => {
        const EO = OO.reduce(((OO, EO) => OO + yO + EO.byteLength), 0),
          kO = new Uint8Array(EO);
        let zO = 0;
        for (const nO of OO) {
          const OO = new DataView(kO.buffer, kO.byteOffset, kO.byteLength);
          switch (yO) {
            case 1:
              OO.setUint8(zO, nO.byteLength);
              break;
            case 2:
              OO.setUint16(zO, nO.byteLength, !1);
              break;
            case 3:
              (0, LO.Tc)(OO, zO, nO.byteLength, !1);
              break;
            case 4:
              OO.setUint32(zO, nO.byteLength, !1)
          }
          zO += yO, kO.set(nO, zO), zO += nO.byteLength
        }
        return kO
      },
      RO = OO => {
        try {
          const yO = [],
            EO = [],
            kO = [];
          for (const LO of VO(OO)) {
            const zO = OO.subarray(LO.offset, LO.offset + LO.length),
              nO = gO(zO[0]);
            nO === BO.SPS ? yO.push(zO) : nO === BO.PPS ? EO.push(zO) : nO === BO.SPS_EXT && kO.push(zO)
          }
          if (0 === yO.length) return null;
          if (0 === EO.length) return null;
          const zO = yO[0],
            nO = fO(zO);
          (0, LO.N)(null !== nO);
          const dO = 100 === nO.profileIdc || 110 === nO.profileIdc || 122 === nO.profileIdc || 144 === nO.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: nO.profileIdc,
            profileCompatibility: nO.constraintFlags,
            avcLevelIndication: nO.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: yO,
            pictureParameterSets: EO,
            chromaFormat: dO ? nO.chromaFormatIdc : null,
            bitDepthLumaMinus8: dO ? nO.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: dO ? nO.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: dO ? kO : null
          }
        } catch (yO) {
          return zO.d._error("Error building AVC Decoder Configuration Record:", yO), null
        }
      },
      KO = OO => {
        const yO = [];
        yO.push(OO.configurationVersion), yO.push(OO.avcProfileIndication), yO.push(OO.profileCompatibility), yO.push(OO.avcLevelIndication), yO.push(252 | 3 & OO.lengthSizeMinusOne), yO.push(224 | 31 & OO.sequenceParameterSets.length);
        for (const EO of OO.sequenceParameterSets) {
          const OO = EO.byteLength;
          yO.push(OO >> 8), yO.push(255 & OO);
          for (let kO = 0; kO < OO; kO++) yO.push(EO[kO])
        }
        yO.push(OO.pictureParameterSets.length);
        for (const EO of OO.pictureParameterSets) {
          const OO = EO.byteLength;
          yO.push(OO >> 8), yO.push(255 & OO);
          for (let kO = 0; kO < OO; kO++) yO.push(EO[kO])
        }
        if ((100 === OO.avcProfileIndication || 110 === OO.avcProfileIndication || 122 === OO.avcProfileIndication || 144 === OO.avcProfileIndication) && null !== OO.chromaFormat) {
          (0, LO.N)(null !== OO.bitDepthLumaMinus8), (0, LO.N)(null !== OO.bitDepthChromaMinus8), (0, LO.N)(null !== OO.sequenceParameterSetExt), yO.push(252 | 3 & OO.chromaFormat), yO.push(248 | 7 & OO.bitDepthLumaMinus8), yO.push(248 | 7 & OO.bitDepthChromaMinus8), yO.push(OO.sequenceParameterSetExt.length);
          for (const EO of OO.sequenceParameterSetExt) {
            const OO = EO.byteLength;
            yO.push(OO >> 8), yO.push(255 & OO);
            for (let kO = 0; kO < OO; kO++) yO.push(EO[kO])
          }
        }
        return new Uint8Array(yO)
      },
      cO = OO => {
        try {
          const yO = (0, LO.fd)(OO);
          let EO = 0;
          const kO = yO.getUint8(EO++),
            zO = yO.getUint8(EO++),
            nO = yO.getUint8(EO++),
            dO = yO.getUint8(EO++),
            BO = 3 & yO.getUint8(EO++),
            HO = 31 & yO.getUint8(EO++),
            QO = [];
          for (let LO = 0; LO < HO; LO++) {
            const kO = yO.getUint16(EO, !1);
            EO += 2, QO.push(OO.subarray(EO, EO + kO)), EO += kO
          }
          const hO = yO.getUint8(EO++),
            VO = [];
          for (let LO = 0; LO < hO; LO++) {
            const kO = yO.getUint16(EO, !1);
            EO += 2, VO.push(OO.subarray(EO, EO + kO)), EO += kO
          }
          const tO = {
            configurationVersion: kO,
            avcProfileIndication: zO,
            profileCompatibility: nO,
            avcLevelIndication: dO,
            lengthSizeMinusOne: BO,
            sequenceParameterSets: QO,
            pictureParameterSets: VO,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === zO || 110 === zO || 122 === zO || 144 === zO) && EO + 4 <= OO.length) {
            const kO = 3 & yO.getUint8(EO++),
              LO = 7 & yO.getUint8(EO++),
              zO = 7 & yO.getUint8(EO++),
              nO = yO.getUint8(EO++);
            tO.chromaFormat = kO, tO.bitDepthLumaMinus8 = LO, tO.bitDepthChromaMinus8 = zO;
            const dO = [];
            for (let BO = 0; BO < nO; BO++) {
              const kO = yO.getUint16(EO, !1);
              EO += 2, dO.push(OO.subarray(EO, EO + kO)), EO += kO
            }
            tO.sequenceParameterSetExt = dO
          }
          return tO
        } catch (yO) {
          return zO.d._error("Error deserializing AVC Decoder Configuration Record:", yO), null
        }
      },
      FO = {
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
      fO = OO => {
        try {
          const yO = wO(OO),
            EO = new QO.e(yO);
          EO.skipBits(1), EO.skipBits(2);
          if (7 !== EO.readBits(5)) return null;
          const zO = EO.readAlignedByte(),
            nO = EO.readAlignedByte(),
            dO = EO.readAlignedByte();
          (0, LO.vc)(EO);
          let BO = 1,
            HO = 0,
            hO = 0,
            VO = 0;
          if (100 === zO || 110 === zO || 122 === zO || 244 === zO || 44 === zO || 83 === zO || 86 === zO || 118 === zO || 128 === zO) {
            BO = (0, LO.vc)(EO), 3 === BO && (VO = EO.readBits(1)), HO = (0, LO.vc)(EO), hO = (0, LO.vc)(EO), EO.skipBits(1);
            if (EO.readBits(1))
              for (let OO = 0; OO < (3 !== BO ? 8 : 12); OO++) {
                if (EO.readBits(1)) {
                  const yO = OO < 6 ? 16 : 64;
                  let kO = 8,
                    zO = 8;
                  for (let OO = 0; OO < yO; OO++) {
                    if (0 !== zO) {
                      zO = (kO + (0, LO.wc)(EO) + 256) % 256
                    }
                    kO = 0 === zO ? kO : zO
                  }
                }
              }
          }(0, LO.vc)(EO);
          const tO = (0, LO.vc)(EO);
          if (0 === tO)(0, LO.vc)(EO);
          else if (1 === tO) {
            EO.skipBits(1), (0, LO.wc)(EO), (0, LO.wc)(EO);
            const OO = (0, LO.vc)(EO);
            for (let yO = 0; yO < OO; yO++)(0, LO.wc)(EO)
          }(0, LO.vc)(EO), EO.skipBits(1);
          const gO = (0, LO.vc)(EO),
            bO = (0, LO.vc)(EO),
            DO = 16 * (gO + 1),
            UO = 16 * (bO + 1);
          let RO = DO,
            KO = UO;
          const cO = EO.readBits(1);
          cO || EO.skipBits(1), EO.skipBits(1);
          if (EO.readBits(1)) {
            const OO = (0, LO.vc)(EO),
              yO = (0, LO.vc)(EO),
              kO = (0, LO.vc)(EO),
              zO = (0, LO.vc)(EO);
            let nO, dO;
            if (0 === (0 === VO ? BO : 0)) nO = 1, dO = 2 - cO;
            else {
              nO = 3 === BO ? 1 : 2, dO = (1 === BO ? 2 : 1) * (2 - cO)
            }
            RO -= nO * (OO + yO), KO -= dO * (kO + zO)
          }
          let fO = 2,
            ZO = 2,
            vO = 2,
            JO = 0,
            pO = {
              num: 1,
              den: 1
            },
            mO = null,
            jO = null,
            sO = null,
            oO = null;
          const iO = EO.pos;
          if (EO.readBits(1)) {
            if (EO.readBits(1)) {
              const OO = EO.readBits(8);
              if (255 === OO) pO = {
                num: EO.readBits(16),
                den: EO.readBits(16)
              };
              else {
                const yO = FO[OO];
                yO && (pO = yO)
              }
            }
            EO.readBits(1) && EO.skipBits(1);
            if (EO.readBits(1)) {
              EO.skipBits(3), JO = EO.readBits(1);
              EO.readBits(1) && (fO = EO.readBits(8), ZO = EO.readBits(8), vO = EO.readBits(8))
            }
            EO.readBits(1) && ((0, LO.vc)(EO), (0, LO.vc)(EO));
            EO.readBits(1) && (EO.skipBits(32), EO.skipBits(32), EO.skipBits(1));
            const OO = EO.readBits(1);
            OO && GO(EO);
            const yO = EO.readBits(1);
            yO && GO(EO), (OO || yO) && EO.skipBits(1), EO.skipBits(1), sO = EO.pos, oO = EO.readBits(1), oO && (EO.skipBits(1), (0, LO.vc)(EO), (0, LO.vc)(EO), (0, LO.vc)(EO), (0, LO.vc)(EO), mO = (0, LO.vc)(EO), jO = (0, LO.vc)(EO))
          }
          if (null === mO) {
            (0, LO.N)(null === jO);
            if (44 !== zO && 86 !== zO && 100 !== zO && 110 !== zO && 122 !== zO && 244 !== zO || !(16 & nO)) {
              const OO = gO + 1,
                yO = (2 - cO) * (bO + 1),
                EO = kO.h.find((OO => OO.level >= dO)) ?? (0, LO.dc)(kO.h),
                zO = Math.min(Math.floor(EO.maxDpbMbs / (OO * yO)), 16);
              mO = zO, jO = zO
            } else mO = 0, jO = 0
          }
          return (0, LO.N)(null !== jO), {
            emulationUnpreventedBytes: yO,
            profileIdc: zO,
            constraintFlags: nO,
            levelIdc: dO,
            frameMbsOnlyFlag: cO,
            chromaFormatIdc: BO,
            bitDepthLumaMinus8: HO,
            bitDepthChromaMinus8: hO,
            codedWidth: DO,
            codedHeight: UO,
            displayWidth: RO,
            displayHeight: KO,
            pixelAspectRatio: pO,
            colourPrimaries: fO,
            matrixCoefficients: vO,
            transferCharacteristics: ZO,
            fullRangeFlag: JO,
            numReorderFrames: mO,
            maxDecFrameBuffering: jO,
            vuiParametersFlagBitOffset: iO,
            bitstreamRestrictionFlagBitOffset: sO,
            bitstreamRestrictionFlag: oO
          }
        } catch (yO) {
          return zO.d._error("Error parsing AVC SPS:", yO), null
        }
      },
      GO = OO => {
        const yO = (0, LO.vc)(OO);
        OO.skipBits(4), OO.skipBits(4);
        for (let EO = 0; EO <= yO; EO++)(0, LO.vc)(OO), (0, LO.vc)(OO), OO.skipBits(1);
        OO.skipBits(5), OO.skipBits(5), OO.skipBits(5), OO.skipBits(5)
      },
      ZO = (OO, yO) => {
        if (yO.description) {
          const EO = 3 & (0, LO.gd)(yO.description)[21];
          return tO(OO, EO + 1)
        }
        return VO(OO)
      },
      vO = OO => OO >> 1 & 63,
      JO = OO => {
        try {
          const yO = [],
            EO = [],
            kO = [],
            nO = [];
          for (const LO of VO(OO)) {
            const zO = OO.subarray(LO.offset, LO.offset + LO.length),
              dO = vO(zO[0]);
            dO === HO.VPS_NUT ? yO.push(zO) : dO === HO.SPS_NUT ? EO.push(zO) : dO === HO.PPS_NUT ? kO.push(zO) : dO !== HO.PREFIX_SEI_NUT && dO !== HO.SUFFIX_SEI_NUT || nO.push(zO)
          }
          if (0 === EO.length || 0 === kO.length) return null;
          const dO = (OO => {
            try {
              const yO = new QO.e(wO(OO));
              yO.skipBits(16), yO.readBits(4);
              const EO = yO.readBits(3),
                kO = yO.readBits(1),
                {
                  general_profile_space: zO,
                  general_tier_flag: nO,
                  general_profile_idc: dO,
                  general_profile_compatibility_flags: BO,
                  general_constraint_indicator_flags: HO,
                  general_level_idc: hO
                } = pO(yO, EO);
              (0, LO.vc)(yO);
              const VO = (0, LO.vc)(yO);
              let tO = 0;
              3 === VO && (tO = yO.readBits(1));
              const gO = (0, LO.vc)(yO),
                bO = (0, LO.vc)(yO);
              let DO = gO,
                UO = bO;
              if (yO.readBits(1)) {
                const OO = (0, LO.vc)(yO),
                  EO = (0, LO.vc)(yO),
                  kO = (0, LO.vc)(yO),
                  zO = (0, LO.vc)(yO);
                let nO = 1,
                  dO = 1;
                const BO = 0 === tO ? VO : 0;
                1 === BO ? (nO = 2, dO = 2) : 2 === BO && (nO = 2, dO = 1), DO -= (OO + EO) * nO, UO -= (kO + zO) * dO
              }
              const RO = (0, LO.vc)(yO),
                KO = (0, LO.vc)(yO);
              (0, LO.vc)(yO);
              const cO = yO.readBits(1);
              let FO = 0;
              for (let OO = cO ? 0 : EO; OO <= EO; OO++)(0, LO.vc)(yO), FO = (0, LO.vc)(yO), (0, LO.vc)(yO);
              (0, LO.vc)(yO), (0, LO.vc)(yO), (0, LO.vc)(yO), (0, LO.vc)(yO), (0, LO.vc)(yO), (0, LO.vc)(yO), yO.readBits(1) && yO.readBits(1) && mO(yO), yO.skipBits(1), yO.skipBits(1), yO.readBits(1) && (yO.skipBits(4), yO.skipBits(4), (0, LO.vc)(yO), (0, LO.vc)(yO), yO.skipBits(1));
              const fO = (0, LO.vc)(yO);
              if (jO(yO, fO), yO.readBits(1)) {
                const OO = (0, LO.vc)(yO);
                for (let EO = 0; EO < OO; EO++)(0, LO.vc)(yO), yO.skipBits(1)
              }
              yO.skipBits(1), yO.skipBits(1);
              let GO = 2,
                ZO = 2,
                vO = 2,
                JO = 0,
                sO = 0,
                iO = {
                  num: 1,
                  den: 1
                };
              if (yO.readBits(1)) {
                const OO = oO(yO, EO);
                iO = OO.pixelAspectRatio, GO = OO.colourPrimaries, ZO = OO.transferCharacteristics, vO = OO.matrixCoefficients, JO = OO.fullRangeFlag, sO = OO.minSpatialSegmentationIdc
              }
              return {
                displayWidth: DO,
                displayHeight: UO,
                pixelAspectRatio: iO,
                colourPrimaries: GO,
                transferCharacteristics: ZO,
                matrixCoefficients: vO,
                fullRangeFlag: JO,
                maxDecFrameBuffering: FO + 1,
                spsMaxSubLayersMinus1: EO,
                spsTemporalIdNestingFlag: kO,
                generalProfileSpace: zO,
                generalTierFlag: nO,
                generalProfileIdc: dO,
                generalProfileCompatibilityFlags: BO,
                generalConstraintIndicatorFlags: HO,
                generalLevelIdc: hO,
                chromaFormatIdc: VO,
                bitDepthLumaMinus8: RO,
                bitDepthChromaMinus8: KO,
                minSpatialSegmentationIdc: sO
              }
            } catch (yO) {
              return zO.d._error("Error parsing HEVC SPS:", yO), null
            }
          })(EO[0]);
          if (!dO) return null;
          let BO = 0;
          if (kO.length > 0) {
            const OO = kO[0],
              yO = new QO.e(wO(OO));
            yO.skipBits(16), (0, LO.vc)(yO), (0, LO.vc)(yO), yO.skipBits(1), yO.skipBits(1), yO.skipBits(3), yO.skipBits(1), yO.skipBits(1), (0, LO.vc)(yO), (0, LO.vc)(yO), (0, LO.wc)(yO), yO.skipBits(1), yO.skipBits(1), yO.readBits(1) && (0, LO.vc)(yO), (0, LO.wc)(yO), (0, LO.wc)(yO), yO.skipBits(1), yO.skipBits(1), yO.skipBits(1), yO.skipBits(1);
            const EO = yO.readBits(1),
              zO = yO.readBits(1);
            BO = EO || zO ? EO && !zO ? 2 : !EO && zO ? 3 : 0 : 0
          }
          const hO = [...yO.length ? [{
            arrayCompleteness: 1,
            nalUnitType: HO.VPS_NUT,
            nalUnits: yO
          }] : [], ...EO.length ? [{
            arrayCompleteness: 1,
            nalUnitType: HO.SPS_NUT,
            nalUnits: EO
          }] : [], ...kO.length ? [{
            arrayCompleteness: 1,
            nalUnitType: HO.PPS_NUT,
            nalUnits: kO
          }] : [], ...nO.length ? [{
            arrayCompleteness: 1,
            nalUnitType: vO(nO[0][0]),
            nalUnits: nO
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: dO.generalProfileSpace,
            generalTierFlag: dO.generalTierFlag,
            generalProfileIdc: dO.generalProfileIdc,
            generalProfileCompatibilityFlags: dO.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: dO.generalConstraintIndicatorFlags,
            generalLevelIdc: dO.generalLevelIdc,
            minSpatialSegmentationIdc: dO.minSpatialSegmentationIdc,
            parallelismType: BO,
            chromaFormatIdc: dO.chromaFormatIdc,
            bitDepthLumaMinus8: dO.bitDepthLumaMinus8,
            bitDepthChromaMinus8: dO.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: dO.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: dO.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: hO
          }
        } catch (yO) {
          return zO.d._error("Error building HEVC Decoder Configuration Record:", yO), null
        }
      },
      pO = (OO, yO) => {
        const EO = OO.readBits(2),
          kO = OO.readBits(1),
          LO = OO.readBits(5);
        let zO = 0;
        for (let QO = 0; QO < 32; QO++) zO = zO << 1 | OO.readBits(1);
        const nO = new Uint8Array(6);
        for (let QO = 0; QO < 6; QO++) nO[QO] = OO.readBits(8);
        const dO = OO.readBits(8),
          BO = [],
          HO = [];
        for (let QO = 0; QO < yO; QO++) BO.push(OO.readBits(1)), HO.push(OO.readBits(1));
        if (yO > 0)
          for (let QO = yO; QO < 8; QO++) OO.skipBits(2);
        for (let QO = 0; QO < yO; QO++) BO[QO] && OO.skipBits(88), HO[QO] && OO.skipBits(8);
        return {
          general_profile_space: EO,
          general_tier_flag: kO,
          general_profile_idc: LO,
          general_profile_compatibility_flags: zO,
          general_constraint_indicator_flags: nO,
          general_level_idc: dO
        }
      },
      mO = OO => {
        for (let yO = 0; yO < 4; yO++)
          for (let EO = 0; EO < (3 === yO ? 2 : 6); EO++) {
            if (OO.readBits(1)) {
              const EO = Math.min(64, 1 << 4 + (yO << 1));
              yO > 1 && (0, LO.wc)(OO);
              for (let yO = 0; yO < EO; yO++)(0, LO.wc)(OO)
            } else(0, LO.vc)(OO)
          }
      },
      jO = (OO, yO) => {
        const EO = [];
        for (let kO = 0; kO < yO; kO++) EO[kO] = sO(OO, kO, yO, EO)
      },
      sO = (OO, yO, EO, kO) => {
        let zO = 0,
          nO = 0,
          dO = 0;
        if (0 !== yO && (nO = OO.readBits(1)), nO) {
          if (yO === EO) {
            dO = yO - ((0, LO.vc)(OO) + 1)
          } else dO = yO - 1;
          OO.readBits(1), (0, LO.vc)(OO);
          const nO = kO[dO] ?? 0;
          for (let yO = 0; yO <= nO; yO++) {
            OO.readBits(1) || OO.readBits(1)
          }
          zO = kO[dO]
        } else {
          const yO = (0, LO.vc)(OO),
            EO = (0, LO.vc)(OO);
          for (let kO = 0; kO < yO; kO++)(0, LO.vc)(OO), OO.readBits(1);
          for (let kO = 0; kO < EO; kO++)(0, LO.vc)(OO), OO.readBits(1);
          zO = yO + EO
        }
        return zO
      },
      oO = (OO, yO) => {
        let EO = 2,
          kO = 2,
          zO = 2,
          nO = 0,
          dO = 0,
          BO = {
            num: 1,
            den: 1
          };
        if (OO.readBits(1)) {
          const yO = OO.readBits(8);
          if (255 === yO) BO = {
            num: OO.readBits(16),
            den: OO.readBits(16)
          };
          else {
            const OO = FO[yO];
            OO && (BO = OO)
          }
        }
        return OO.readBits(1) && OO.readBits(1), OO.readBits(1) && (OO.readBits(3), nO = OO.readBits(1), OO.readBits(1) && (EO = OO.readBits(8), kO = OO.readBits(8), zO = OO.readBits(8))), OO.readBits(1) && ((0, LO.vc)(OO), (0, LO.vc)(OO)), OO.readBits(1), OO.readBits(1), OO.readBits(1), OO.readBits(1) && ((0, LO.vc)(OO), (0, LO.vc)(OO), (0, LO.vc)(OO), (0, LO.vc)(OO)), OO.readBits(1) && (OO.readBits(32), OO.readBits(32), OO.readBits(1) && (0, LO.vc)(OO), OO.readBits(1) && iO(OO, !0, yO)), OO.readBits(1) && (OO.readBits(1), OO.readBits(1), OO.readBits(1), dO = (0, LO.vc)(OO), (0, LO.vc)(OO), (0, LO.vc)(OO), (0, LO.vc)(OO), (0, LO.vc)(OO)), {
          pixelAspectRatio: BO,
          colourPrimaries: EO,
          transferCharacteristics: kO,
          matrixCoefficients: zO,
          fullRangeFlag: nO,
          minSpatialSegmentationIdc: dO
        }
      },
      iO = (OO, yO, EO) => {
        let kO = !1,
          zO = !1,
          nO = !1;
        yO && (kO = 1 === OO.readBits(1), zO = 1 === OO.readBits(1), (kO || zO) && (nO = 1 === OO.readBits(1), nO && (OO.readBits(8), OO.readBits(5), OO.readBits(1), OO.readBits(5)), OO.readBits(4), OO.readBits(4), nO && OO.readBits(4), OO.readBits(5), OO.readBits(5), OO.readBits(5)));
        for (let dO = 0; dO <= EO; dO++) {
          let yO = !0;
          1 === OO.readBits(1) || (yO = 1 === OO.readBits(1));
          let EO = !1;
          yO ? (0, LO.vc)(OO) : EO = 1 === OO.readBits(1);
          let dO = 1;
          if (!EO) {
            dO = (0, LO.vc)(OO) + 1
          }
          kO && lO(OO, dO, nO), zO && lO(OO, dO, nO)
        }
      },
      lO = (OO, yO, EO) => {
        for (let kO = 0; kO < yO; kO++)(0, LO.vc)(OO), (0, LO.vc)(OO), EO && ((0, LO.vc)(OO), (0, LO.vc)(OO)), OO.readBits(1)
      },
      TO = OO => {
        const yO = [];
        yO.push(OO.configurationVersion), yO.push((3 & OO.generalProfileSpace) << 6 | (1 & OO.generalTierFlag) << 5 | 31 & OO.generalProfileIdc), yO.push(OO.generalProfileCompatibilityFlags >>> 24 & 255), yO.push(OO.generalProfileCompatibilityFlags >>> 16 & 255), yO.push(OO.generalProfileCompatibilityFlags >>> 8 & 255), yO.push(255 & OO.generalProfileCompatibilityFlags), yO.push(...OO.generalConstraintIndicatorFlags), yO.push(255 & OO.generalLevelIdc), yO.push(240 | OO.minSpatialSegmentationIdc >> 8 & 15), yO.push(255 & OO.minSpatialSegmentationIdc), yO.push(252 | 3 & OO.parallelismType), yO.push(252 | 3 & OO.chromaFormatIdc), yO.push(248 | 7 & OO.bitDepthLumaMinus8), yO.push(248 | 7 & OO.bitDepthChromaMinus8), yO.push(OO.avgFrameRate >> 8 & 255), yO.push(255 & OO.avgFrameRate), yO.push((3 & OO.constantFrameRate) << 6 | (7 & OO.numTemporalLayers) << 3 | (1 & OO.temporalIdNested) << 2 | 3 & OO.lengthSizeMinusOne), yO.push(255 & OO.arrays.length);
        for (const EO of OO.arrays) {
          yO.push((1 & EO.arrayCompleteness) << 7 | 63 & EO.nalUnitType), yO.push(EO.nalUnits.length >> 8 & 255), yO.push(255 & EO.nalUnits.length);
          for (const OO of EO.nalUnits) {
            yO.push(OO.length >> 8 & 255), yO.push(255 & OO.length);
            for (let EO = 0; EO < OO.length; EO++) yO.push(OO[EO])
          }
        }
        return new Uint8Array(yO)
      },
      uO = OO => {
        try {
          const yO = (0, LO.fd)(OO);
          let EO = 0;
          const kO = yO.getUint8(EO++),
            zO = yO.getUint8(EO++),
            nO = zO >> 6 & 3,
            dO = zO >> 5 & 1,
            BO = 31 & zO,
            HO = yO.getUint32(EO, !1);
          EO += 4;
          const QO = OO.subarray(EO, EO + 6);
          EO += 6;
          const hO = yO.getUint8(EO++),
            VO = (15 & yO.getUint8(EO++)) << 8 | yO.getUint8(EO++),
            tO = 3 & yO.getUint8(EO++),
            gO = 3 & yO.getUint8(EO++),
            wO = 7 & yO.getUint8(EO++),
            bO = 7 & yO.getUint8(EO++),
            DO = yO.getUint16(EO, !1);
          EO += 2;
          const UO = yO.getUint8(EO++),
            RO = UO >> 6 & 3,
            KO = UO >> 3 & 7,
            cO = UO >> 2 & 1,
            FO = 3 & UO,
            fO = yO.getUint8(EO++),
            GO = [];
          for (let LO = 0; LO < fO; LO++) {
            const kO = yO.getUint8(EO++),
              LO = kO >> 7 & 1,
              zO = 63 & kO,
              nO = yO.getUint16(EO, !1);
            EO += 2;
            const dO = [];
            for (let BO = 0; BO < nO; BO++) {
              const kO = yO.getUint16(EO, !1);
              EO += 2, dO.push(OO.subarray(EO, EO + kO)), EO += kO
            }
            GO.push({
              arrayCompleteness: LO,
              nalUnitType: zO,
              nalUnits: dO
            })
          }
          return {
            configurationVersion: kO,
            generalProfileSpace: nO,
            generalTierFlag: dO,
            generalProfileIdc: BO,
            generalProfileCompatibilityFlags: HO,
            generalConstraintIndicatorFlags: QO,
            generalLevelIdc: hO,
            minSpatialSegmentationIdc: VO,
            parallelismType: tO,
            chromaFormatIdc: gO,
            bitDepthLumaMinus8: wO,
            bitDepthChromaMinus8: bO,
            avgFrameRate: DO,
            constantFrameRate: RO,
            numTemporalLayers: KO,
            temporalIdNested: cO,
            lengthSizeMinusOne: FO,
            arrays: GO
          }
        } catch (yO) {
          return zO.d._error("Error deserializing HEVC Decoder Configuration Record:", yO), null
        }
      };
    var qO;
    ! function(OO) {
      OO[OO.audAllowed = 0] = "audAllowed", OO[OO.beforeFirstVcl = 1] = "beforeFirstVcl", OO[OO.afterFirstVcl = 2] = "afterFirstVcl", OO[OO.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", OO[OO.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(qO || (qO = {}));
    const xO = {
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
      NO = OO => {
        const yO = new QO.e(OO);
        if (2 !== yO.readBits(2)) return null;
        const EO = yO.readBits(1),
          zO = (yO.readBits(1) << 1) + EO;
        3 === zO && yO.skipBits(1);
        if (1 === yO.readBits(1)) return null;
        if (0 !== yO.readBits(1)) return null;
        yO.skipBits(2);
        if (4817730 !== yO.readBits(24)) return null;
        let nO = 8;
        if (zO >= 2) {
          nO = yO.readBits(1) ? 12 : 10
        }
        const dO = yO.readBits(3);
        let BO = 0,
          HO = 0;
        if (7 !== dO) {
          if (HO = yO.readBits(1), 1 === zO || 3 === zO) {
            const OO = yO.readBits(1),
              EO = yO.readBits(1);
            BO = OO || EO ? OO && !EO ? 2 : 1 : 3, yO.skipBits(1)
          } else BO = 1
        } else BO = 3, HO = 1;
        const hO = (yO.readBits(16) + 1) * (yO.readBits(16) + 1);
        let VO = (0, LO.dc)(kO.y).level;
        for (const LO of kO.y)
          if (hO <= LO.maxPictureSize) {
            VO = LO.level;
            break
          } const tO = xO[dO];
        return {
          profile: zO,
          level: VO,
          bitDepth: nO,
          chromaSubsampling: BO,
          videoFullRangeFlag: HO,
          colourPrimaries: tO?.colourPrimaries ?? 2,
          transferCharacteristics: tO?.transferCharacteristics ?? 2,
          matrixCoefficients: tO?.matrixCoefficients ?? 2
        }
      },
      IO = function*(OO) {
        const yO = new QO.e(OO),
          EO = () => {
            let OO = 0;
            for (let EO = 0; EO < 8; EO++) {
              const kO = yO.readAlignedByte();
              if (OO += (127 & kO) * 2 ** (7 * EO), !(128 & kO)) break;
              if (7 === EO && 128 & kO) return null
            }
            return OO > 2 ** 32 - 1 ? null : OO
          };
        for (; yO.getBitsLeft() >= 8;) {
          yO.skipBits(1);
          const kO = yO.readBits(4),
            zO = yO.readBits(1),
            nO = yO.readBits(1);
          let dO;
          if (yO.skipBits(1), zO && yO.skipBits(8), nO) {
            const OO = EO();
            if (null === OO) return;
            dO = OO
          } else dO = Math.floor(yO.getBitsLeft() / 8);
          (0, LO.N)(yO.pos % 8 === 0), yield {
            type: kO,
            data: OO.subarray(yO.pos / 8, yO.pos / 8 + dO)
          }, yO.skipBits(8 * dO)
        }
      },
      YO = OO => {
        for (const {
            type: yO,
            data: EO
          }
          of IO(OO)) {
          if (1 !== yO) continue;
          const OO = new QO.e(EO),
            kO = OO.readBits(3),
            LO = (OO.readBits(1), OO.readBits(1));
          let zO = 0,
            nO = 0,
            dO = 0;
          if (LO) zO = OO.readBits(5);
          else {
            let yO = 0;
            if (OO.readBits(1)) {
              OO.skipBits(32), OO.skipBits(32);
              if (OO.readBits(1)) {
                let yO = 0;
                for (; yO < 32 && !OO.readBits(1);) yO++;
                yO < 32 && OO.skipBits(yO)
              }
              yO = OO.readBits(1), yO && (dO = OO.readBits(5), OO.skipBits(32), OO.skipBits(5), OO.skipBits(5))
            }
            const EO = OO.readBits(1),
              kO = OO.readBits(5);
            for (let LO = 0; LO <= kO; LO++) {
              OO.skipBits(12);
              const kO = OO.readBits(5);
              if (0 === LO && (zO = kO), kO > 7) {
                const yO = OO.readBits(1);
                0 === LO && (nO = yO)
              }
              if (yO) {
                if (OO.readBits(1)) {
                  const yO = dO + 1;
                  OO.skipBits(yO), OO.skipBits(yO), OO.skipBits(1)
                }
              }
              if (EO) {
                OO.readBits(1) && OO.skipBits(4)
              }
            }
          }
          const BO = OO.readBits(4),
            HO = OO.readBits(4),
            hO = BO + 1;
          OO.skipBits(hO);
          const VO = HO + 1;
          OO.skipBits(VO);
          let tO = 0;
          if (tO = LO ? 0 : OO.readBits(1), tO && (OO.skipBits(4), OO.skipBits(3)), OO.skipBits(1), OO.skipBits(1), OO.skipBits(1), !LO) {
            OO.skipBits(1), OO.skipBits(1), OO.skipBits(1), OO.skipBits(1);
            const yO = OO.readBits(1);
            yO && (OO.skipBits(1), OO.skipBits(1));
            let EO = 0;
            if (EO = OO.readBits(1) ? 2 : OO.readBits(1), EO > 0) {
              OO.readBits(1) || OO.skipBits(1)
            }
            yO && OO.skipBits(3)
          }
          OO.skipBits(1), OO.skipBits(1), OO.skipBits(1);
          const gO = OO.readBits(1);
          let wO = 8;
          if (2 === kO && gO) {
            wO = OO.readBits(1) ? 12 : 10
          } else kO <= 2 && (wO = gO ? 10 : 8);
          let bO = 0;
          1 !== kO && (bO = OO.readBits(1));
          let DO = 2,
            UO = 2,
            RO = 2;
          OO.readBits(1) && (DO = OO.readBits(8), UO = OO.readBits(8), RO = OO.readBits(8));
          let KO = 0,
            cO = 1,
            FO = 1,
            fO = 0;
          return bO ? KO = OO.readBits(1) : 1 === DO && 13 === UO && 0 === RO ? (KO = 1, cO = 0, FO = 0) : (KO = OO.readBits(1), 0 === kO ? (cO = 1, FO = 1) : 1 === kO ? (cO = 0, FO = 0) : 12 === wO ? (cO = OO.readBits(1), FO = cO ? OO.readBits(1) : 0) : (cO = 1, FO = 0), cO && FO && (fO = OO.readBits(2))), {
            profile: kO,
            level: zO,
            tier: nO,
            bitDepth: wO,
            monochrome: bO,
            chromaSubsamplingX: cO,
            chromaSubsamplingY: FO,
            chromaSamplePosition: fO,
            videoFullRangeFlag: KO,
            colourPrimaries: DO,
            transferCharacteristics: UO,
            matrixCoefficients: RO
          }
        }
        return null
      },
      XO = OO => 2 !== OO.colourPrimaries || 2 !== OO.transferCharacteristics || 2 !== OO.matrixCoefficients,
      aO = OO => {
        const yO = (0, LO.fd)(OO),
          EO = yO.getUint8(9),
          kO = yO.getUint16(10, !0),
          zO = yO.getUint32(12, !0),
          nO = yO.getInt16(16, !0),
          dO = yO.getUint8(18);
        let BO = null;
        return dO && (BO = OO.subarray(19, 21 + EO)), {
          outputChannelCount: EO,
          preSkip: kO,
          inputSampleRate: zO,
          outputGain: nO,
          channelMappingFamily: dO,
          channelMappingTable: BO
        }
      },
      CO = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      PO = OO => {
        const yO = OO[0] >> 3,
          EO = 3 & OO[0];
        let kO;
        return kO = 0 === EO ? 1 : 1 === EO || 2 === EO ? 2 : 63 & OO[1], {
          durationInSamples: CO[yO] * kO
        }
      },
      rO = OO => {
        if (OO.length < 7) throw new Error("Setup header is too short.");
        if (5 !== OO[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...OO.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const yO = OO.length,
          EO = new Uint8Array(yO);
        for (let QO = 0; QO < yO; QO++) EO[QO] = OO[yO - 1 - QO];
        const kO = new QO.e(EO);
        let LO = 0;
        for (; kO.getBitsLeft() > 97;)
          if (1 === kO.readBits(1)) {
            LO = kO.pos;
            break
          } if (0 === LO) throw new Error("Invalid Setup header: framing bit not found.");
        let zO = 0,
          nO = !1,
          dO = 0;
        for (; kO.getBitsLeft() >= 97;) {
          const OO = kO.pos,
            yO = kO.readBits(8),
            EO = kO.readBits(16),
            LO = kO.readBits(16);
          if (yO > 63 || 0 !== EO || 0 !== LO) {
            kO.pos = OO;
            break
          }
          if (kO.skipBits(1), zO++, zO > 64) break;
          kO.clone().readBits(6) + 1 === zO && (nO = !0, dO = zO)
        }
        if (!nO) throw new Error("Invalid Setup header: mode header not found.");
        if (dO > 63) throw new Error(`Unsupported mode count: ${dO}.`);
        const BO = dO;
        kO.pos = 0, kO.skipBits(LO);
        const HO = Array(BO).fill(0);
        for (let QO = BO - 1; QO >= 0; QO--) kO.skipBits(40), HO[QO] = kO.readBits(1);
        return {
          modeBlockflags: HO
        }
      },
      WO = (OO, yO, EO) => {
        switch (OO) {
          case "avc":
            for (const OO of ((OO, yO) => {
                if (yO.description) {
                  const EO = 3 & (0, LO.gd)(yO.description)[4];
                  return tO(OO, EO + 1)
                }
                return VO(OO)
              })(EO, yO)) {
              const yO = EO[OO.offset],
                kO = gO(yO);
              if (kO >= BO.NON_IDR_SLICE && kO <= BO.SLICE_DPC) return "delta";
              if (kO === BO.IDR) return "key";
              if (kO === BO.SEI && !(0, LO.vb)()) {
                const yO = EO.subarray(OO.offset, OO.offset + OO.length),
                  kO = wO(yO);
                let zO = 1;
                do {
                  let OO = 0;
                  for (;;) {
                    const yO = kO[zO++];
                    if (void 0 === yO) break;
                    if (OO += yO, yO < 255) break
                  }
                  let yO = 0;
                  for (;;) {
                    const OO = kO[zO++];
                    if (void 0 === OO) break;
                    if (yO += OO, OO < 255) break
                  }
                  if (OO === 6) {
                    const OO = new QO.e(kO);
                    OO.pos = 8 * zO;
                    const yO = (0, LO.vc)(OO),
                      EO = OO.readBits(1);
                    if (0 === yO && 1 === EO) return "key"
                  }
                  zO += yO
                } while (zO < kO.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const OO of ZO(EO, yO)) {
              const yO = vO(EO[OO.offset]);
              if (yO < HO.BLA_W_LP) return "delta";
              if (yO <= HO.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & EO[0]) ? "key" : "delta";
          case "vp9": {
            const OO = new QO.e(EO);
            if (2 !== OO.readBits(2)) return null;
            const yO = OO.readBits(1);
            3 === (OO.readBits(1) << 1) + yO && OO.skipBits(1);
            if (OO.readBits(1)) return null;
            return 0 === OO.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let OO = !1;
            for (const {
                type: yO,
                data: kO
              }
              of IO(EO))
              if (1 === yO) {
                const yO = new QO.e(kO);
                yO.skipBits(4), OO = !!yO.readBits(1)
              } else if (3 === yO || 6 === yO || 7 === yO) {
              if (OO) return "key";
              const yO = new QO.e(kO);
              if (yO.readBits(1)) return null;
              return 0 === yO.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, LO.M)(OO), (0, LO.N)(!1)
        }
      };
    var AO;
    ! function(OO) {
      OO[OO.STREAMINFO = 0] = "STREAMINFO", OO[OO.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", OO[OO.PICTURE = 6] = "PICTURE"
    }(AO || (AO = {}));
    const eO = (OO, yO, EO) => {
        const kO = [OO],
          zO = LO.$c.encode(hO.c);
        let nO = new Uint8Array(4 + zO.length),
          dO = new DataView(nO.buffer);
        dO.setUint32(0, zO.length, !0), nO.set(zO, 4), kO.push(nO);
        const BO = [],
          HO = (OO, yO) => {
            const EO = `${OO}=${yO}`,
              zO = LO.$c.encode(EO);
            nO = new Uint8Array(4 + zO.length), dO = new DataView(nO.buffer), dO.setUint32(0, zO.length, !0), nO.set(zO, 4), kO.push(nO), BO.push(OO)
          };
        for (const {
            key: hO,
            value: wO
          }
          of(0, LO.$b)(yO)) switch (hO) {
          case "title":
            HO("TITLE", wO);
            break;
          case "description":
            HO("DESCRIPTION", wO);
            break;
          case "artist":
            HO("ARTIST", wO);
            break;
          case "album":
            HO("ALBUM", wO);
            break;
          case "albumArtist":
            HO("ALBUMARTIST", wO);
            break;
          case "genre":
            HO("GENRE", wO);
            break;
          case "date":
            HO("DATE", wO.toISOString().slice(0, 10));
            break;
          case "comment":
            HO("COMMENT", wO);
            break;
          case "lyrics":
            HO("LYRICS", wO);
            break;
          case "trackNumber":
            HO("TRACKNUMBER", wO.toString());
            break;
          case "tracksTotal":
            HO("TRACKTOTAL", wO.toString());
            break;
          case "discNumber":
            HO("DISCNUMBER", wO.toString());
            break;
          case "discsTotal":
            HO("DISCTOTAL", wO.toString());
            break;
          case "beatsPerMinute":
            HO("BPM", wO.toString());
            break;
          case "images":
            if (!EO) break;
            for (const OO of wO) {
              const yO = "coverFront" === OO.kind ? 3 : "coverBack" === OO.kind ? 4 : 0,
                EO = new Uint8Array(OO.mimeType.length);
              for (let LO = 0; LO < OO.mimeType.length; LO++) EO[LO] = OO.mimeType.charCodeAt(LO);
              const kO = LO.$c.encode(OO.description ?? ""),
                zO = new Uint8Array(8 + EO.length + 4 + kO.length + 16 + 4 + OO.data.length),
                nO = (0, LO.fd)(zO);
              nO.setUint32(0, yO, !1), nO.setUint32(4, EO.length, !1), zO.set(EO, 8), nO.setUint32(8 + EO.length, kO.length, !1), zO.set(kO, 12 + EO.length), nO.setUint32(28 + EO.length + kO.length, OO.data.length, !1), zO.set(OO.data, 32 + EO.length + kO.length);
              HO("METADATA_BLOCK_PICTURE", (0, LO.Q)(zO))
            }
            break;
          case "raw":
            break;
          default:
            (0, LO.M)(hO)
        }
        if (yO.raw)
          for (const LO in yO.raw) {
            const OO = yO.raw[LO] ?? yO.raw[LO.toLowerCase()];
            if ("vendor" !== LO && null != OO && !BO.includes(LO))
              if ("string" === typeof OO) HO(LO, OO);
              else if (Array.isArray(OO)) {
              if (OO.every((OO => "string" === typeof OO)))
                for (const yO of OO) HO(LO, yO)
            }
          }
        const QO = new Uint8Array(4);
        (0, LO.fd)(QO).setUint32(0, BO.length, !0), kO.splice(2, 0, QO);
        const VO = kO.reduce(((OO, yO) => OO + yO.length), 0),
          tO = new Uint8Array(VO);
        let gO = 0;
        for (const LO of kO) tO.set(LO, gO), gO += LO.length;
        return tO
      },
      SO = OO => {
        if (OO.length < 7) return null;
        if (11 !== OO[0] || 119 !== OO[1]) return null;
        const yO = new QO.e(OO);
        yO.skipBits(16), yO.skipBits(16);
        const EO = yO.readBits(2);
        if (3 === EO) return null;
        const kO = yO.readBits(6),
          LO = yO.readBits(5);
        if (LO > 8) return null;
        const zO = yO.readBits(3),
          nO = yO.readBits(3);
        0 !== (1 & nO) && 1 !== nO && yO.skipBits(2), 0 !== (4 & nO) && yO.skipBits(2), 2 === nO && yO.skipBits(2);
        return {
          fscod: EO,
          bsid: LO,
          bsmod: zO,
          acmod: nO,
          lfeon: yO.readBits(1),
          bitRateCode: Math.floor(kO / 2)
        }
      },
      MO = new Uint8Array([5, 4, 65, 67, 45, 51]),
      Oy = new Uint8Array([5, 4, 69, 65, 67, 51]),
      yy = [1, 2, 3, 6],
      Ey = OO => {
        if (OO.length < 6) return null;
        if (11 !== OO[0] || 119 !== OO[1]) return null;
        const yO = new QO.e(OO);
        yO.skipBits(16);
        const EO = yO.readBits(2);
        if (yO.skipBits(3), 0 !== EO && 2 !== EO) return null;
        const kO = yO.readBits(11),
          LO = yO.readBits(2);
        let zO, BO = 0;
        3 === LO ? (BO = yO.readBits(2), zO = 3) : zO = yO.readBits(2);
        const HO = yO.readBits(3),
          hO = yO.readBits(1),
          VO = yO.readBits(5);
        if (VO < 11 || VO > 16) return null;
        const tO = yy[zO];
        let gO;
        gO = LO < 3 ? nO[LO] / 1e3 : dO[BO] / 1e3;
        return {
          dataRate: Math.round((kO + 1) * gO / (16 * tO)),
          substreams: [{
            fscod: LO,
            fscod2: BO,
            bsid: VO,
            bsmod: 0,
            acmod: HO,
            lfeon: hO,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      ky = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      Ly = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      zy = [16, 16, 20, 20, 0, 24, 24, 0],
      ny = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      dy = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      By = [32e3, 44100, 48e3, 0],
      Hy = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      Qy = [512, 1024, 2048, 4096],
      hy = OO => {
        const yO = Vy(OO),
          EO = (0, LO.fd)(OO);
        let kO = yO ? 4 * Math.ceil(yO.frameSize / 4) : 0,
          zO = null;
        for (; kO + 4 <= OO.length && 1683496997 === EO.getUint32(kO);) {
          const yO = ty(OO.subarray(kO));
          if (!yO) break;
          zO ??= yO, kO += yO.frameSize
        }
        if (yO) return {
          frameSize: zO ? kO : yO.frameSize,
          sampleRate: yO.sampleRate,
          numberOfChannels: yO.numberOfChannels,
          sampleCount: yO.sampleCount,
          channelLayout: yO.channelLayout,
          pcmResolution: yO.pcmResolution,
          bitRate: yO.bitRate,
          core: yO,
          hasExtensions: null !== zO
        };
        if (!zO?.asset) return null;
        const {
          asset: nO
        } = zO;
        return {
          frameSize: kO,
          sampleRate: nO.sampleRate,
          numberOfChannels: nO.numberOfChannels,
          sampleCount: nO.sampleCount,
          channelLayout: nO.channelLayout,
          pcmResolution: nO.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      Vy = OO => {
        if (OO.length < 18) return null;
        if (127 !== OO[0] || 254 !== OO[1] || 128 !== OO[2] || 1 !== OO[3]) return null;
        const yO = new QO.e(OO);
        if (yO.skipBits(32), yO.skipBits(1), 31 !== yO.readBits(5)) return null;
        const EO = yO.readBits(1),
          kO = yO.readBits(7) + 1;
        if (kO % 8 !== 0) return null;
        const LO = yO.readBits(14) + 1;
        if (LO < 96) return null;
        const zO = yO.readBits(6);
        if (zO >= ny.length) return null;
        const nO = ky[yO.readBits(4)];
        if (0 === nO) return null;
        const dO = Ly[yO.readBits(5)];
        if (0 !== yO.readBits(1)) return null;
        yO.skipBits(4), yO.skipBits(5);
        const BO = yO.readBits(2);
        if (3 === BO) return null;
        yO.skipBits(1), EO && yO.skipBits(16), yO.skipBits(7);
        const HO = zy[yO.readBits(3)];
        if (0 === HO) return null;
        const hO = 0 !== BO;
        return {
          frameSize: LO,
          sampleRate: nO,
          numberOfChannels: ny[zO] + (hO ? 1 : 0),
          sampleCount: 32 * kO,
          channelLayout: dy[zO] | (hO ? 8 : 0),
          amode: zO,
          lfePresent: hO,
          bitRate: dO,
          pcmResolution: HO
        }
      },
      ty = OO => {
        if (OO.length < 10) return null;
        if (100 !== OO[0] || 88 !== OO[1] || 32 !== OO[2] || 37 !== OO[3]) return null;
        const yO = new QO.e(OO);
        yO.skipBits(32), yO.skipBits(8);
        const EO = yO.readBits(2),
          kO = yO.readBits(1),
          zO = 8 + 4 * kO,
          nO = 16 + 4 * kO;
        yO.skipBits(zO);
        const dO = yO.readBits(nO) + 1,
          BO = {
            frameSize: dO,
            asset: null
          };
        if (!yO.readBits(1)) return BO;
        const HO = By[yO.readBits(2)],
          hO = 512 * (yO.readBits(3) + 1);
        yO.readBits(1) && yO.skipBits(36);
        const VO = yO.readBits(3) + 1,
          tO = yO.readBits(3) + 1,
          gO = [];
        for (let LO = 0; LO < VO; LO++) gO.push(yO.readBits(EO + 1));
        for (const QO of gO) yO.skipBits(8 * (0, LO.tc)(QO));
        if (yO.readBits(1)) {
          yO.skipBits(2);
          const OO = yO.readBits(2) + 1 << 2,
            EO = yO.readBits(2) + 1;
          yO.skipBits(EO * OO)
        }
        for (let LO = 0; LO < tO; LO++) yO.skipBits(nO);
        yO.skipBits(9), yO.skipBits(3), yO.readBits(1) && yO.skipBits(4), yO.readBits(1) && yO.skipBits(24), yO.readBits(1) && yO.skipBits(8 * (yO.readBits(10) + 1));
        const wO = yO.readBits(5) + 1,
          bO = Hy[yO.readBits(4)],
          DO = yO.readBits(8) + 1;
        let UO = 0;
        if (yO.readBits(1) && (DO > 2 && yO.skipBits(1), DO > 6 && yO.skipBits(1), yO.readBits(1))) {
          const OO = yO.readBits(2) + 1 << 2;
          UO = yO.readBits(OO)
        }
        return 0 === HO || yO.getBitsLeft() < 0 ? BO : {
          frameSize: dO,
          asset: {
            sampleRate: bO,
            numberOfChannels: DO,
            sampleCount: Math.round(hO * bO / HO),
            channelLayout: UO,
            pcmResolution: wO
          }
        }
      },
      gy = OO => {
        const yO = new Uint8Array(20),
          EO = (0, LO.fd)(yO);
        EO.setUint32(0, OO.sampleRate), EO.setUint32(4, OO.bitRate), EO.setUint32(8, OO.bitRate), yO[12] = OO.pcmResolution;
        const kO = OO.core && !OO.hasExtensions ? 1 : 0,
          zO = new QO.e(yO);
        return zO.seekToByte(13), zO.writeBits(2, Math.max(Qy.indexOf(OO.sampleCount), 0)), zO.writeBits(5, kO), zO.writeBits(1, OO.core?.lfePresent ? 1 : 0), zO.writeBits(6, OO.core?.amode ?? 0), zO.writeBits(14, OO.core ? OO.core.frameSize - 1 : 0), zO.writeBits(1, 0), zO.writeBits(3, 0), zO.writeBits(16, OO.channelLayout), zO.writeBits(1, 0), zO.writeBits(1, 0), zO.writeBits(1, 0), zO.writeBits(5, 0), yO
      }
  },
  41873: (OO, yO, EO) => {
    EO.d(yO, {
      C: () => fO,
      G: () => RO,
      J: () => FO,
      L: () => cO,
      N: () => KO,
      O: () => mO,
      Q: () => pO,
      T: () => JO,
      V: () => vO,
      X: () => qO,
      Y: () => xO,
      ab: () => TO,
      d: () => BO,
      h: () => QO,
      i: () => dO,
      l: () => GO,
      p: () => nO,
      r: () => HO,
      u: () => zO,
      y: () => VO
    });
    var kO = EO(41877),
      LO = EO(41848);
    const zO = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      nO = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      dO = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      BO = [...dO, ...nO],
      HO = ["webvtt"],
      QO = [{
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
      hO = [{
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
      VO = [{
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
      tO = [{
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
      gO = ".01.01.01.01.00",
      wO = ".0.110.01.01.01.0",
      bO = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      DO = ["dtsc", "dtsh", "dtsl", "dtse"],
      UO = [{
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
      RO = (OO, yO, EO, kO, zO) => {
        if ("avc" === OO) {
          const OO = 100,
            zO = Math.ceil(yO / 16) * Math.ceil(EO / 16),
            nO = QO.find((OO => zO <= OO.maxMacroblocks && kO <= OO.maxBitrate)) ?? (0, LO.dc)(QO),
            dO = nO ? nO.level : 0;
          return `avc1.${OO.toString(16).padStart(2,"0")}${"00"}${dO.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === OO) {
          const OO = "",
            zO = 1,
            nO = "6",
            dO = yO * EO,
            BO = hO.find((OO => dO <= OO.maxPictureSize && kO <= OO.maxBitrate)) ?? (0, LO.dc)(hO),
            HO = "B0";
          return `hev1.${OO}${zO}.${nO}.${BO.tier}${BO.level}.${HO}`
        }
        if ("vp8" === OO) return "vp8";
        if ("vp9" === OO) {
          const OO = yO * EO,
            zO = "08";
          return `vp09.${"00"}.${(VO.find((yO=>OO<=yO.maxPictureSize&&kO<=yO.maxBitrate))??(0,LO.dc)(VO)).level.toString().padStart(2,"0")}.${zO}`
        }
        if ("av1" === OO) {
          const OO = 0,
            zO = yO * EO,
            nO = tO.find((OO => zO <= OO.maxPictureSize && kO <= OO.maxBitrate)) ?? (0, LO.dc)(tO),
            dO = "08";
          return `av01.${OO}.${nO.level.toString().padStart(2,"0")}${nO.tier}.${dO}`
        }
        if ("prores" === OO) {
          const OO = 2073600,
            LO = Math.pow(yO * EO / OO, .95),
            nO = UO.filter((OO => OO.alpha === zO));
          let dO = nO[0].fourCc,
            BO = 1 / 0;
          for (const {
              fourCc: yO,
              bitrate: EO
            }
            of nO) {
            const OO = Math.abs(EO * LO - kO);
            OO < BO && (BO = OO, dO = yO)
          }
          return dO
        }
        throw (0, LO.M)(OO), new TypeError(`Unhandled codec '${String(OO)}'.`)
      },
      KO = OO => {
        const yO = OO.split(".");
        return [1, 1, Number(yO[1]), 2, 1, Number(yO[2]), 3, 1, Number(yO[3]), 4, 1, yO[4] ? Number(yO[4]) : 1]
      },
      cO = OO => {
        const yO = OO.split("."),
          EO = Number(yO[1]),
          kO = yO[2],
          LO = (EO << 5) + Number(kO.slice(0, -1)),
          zO = "H" === kO.slice(-1) ? 1 : 0,
          nO = Number(yO[3]);
        return [129, LO, (zO << 7) + ((8 === nO ? 0 : 1) << 6) + ((12 === nO ? 1 : 0) << 5) + ((yO[4] ? Number(yO[4]) : 0) << 4) + ((yO[5] ? Number(yO[5][0]) : 1) << 3) + ((yO[5] ? Number(yO[5][1]) : 1) << 2) + (yO[5] ? Number(yO[5][2]) : 0), 0]
      },
      FO = OO => {
        const {
          codec: yO,
          codecDescription: EO,
          colorSpace: zO,
          avcCodecInfo: nO,
          hevcCodecInfo: dO,
          vp9CodecInfo: BO,
          av1CodecInfo: HO,
          proresFormat: QO
        } = OO;
        if ("avc" === yO) {
          if ((0, LO.N)(null !== OO.avcType), nO) {
            const yO = new Uint8Array([nO.avcProfileIndication, nO.profileCompatibility, nO.avcLevelIndication]);
            return `avc${OO.avcType}.${(0,LO.U)(yO)}`
          }
          if (!EO || EO.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${OO.avcType}.${(0,LO.U)(EO.subarray(1,4))}`
        }
        if ("hevc" === yO) {
          let OO, yO, kO, zO, nO, BO;
          if (dO) OO = dO.generalProfileSpace, yO = dO.generalProfileIdc, kO = (0, LO.Ac)(dO.generalProfileCompatibilityFlags), zO = dO.generalTierFlag, nO = dO.generalLevelIdc, BO = [...dO.generalConstraintIndicatorFlags];
          else {
            if (!EO || EO.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const dO = (0, LO.fd)(EO),
              HO = dO.getUint8(1);
            OO = HO >> 6 & 3, yO = 31 & HO, kO = (0, LO.Ac)(dO.getUint32(2)), zO = HO >> 5 & 1, nO = dO.getUint8(12), BO = [];
            for (let OO = 0; OO < 6; OO++) BO.push(dO.getUint8(6 + OO))
          }
          let HO = "hev1.";
          for (HO += ["", "A", "B", "C"][OO] + yO, HO += ".", HO += kO.toString(16).toUpperCase(), HO += ".", HO += 0 === zO ? "L" : "H", HO += nO; BO.length > 0 && 0 === BO[BO.length - 1];) BO.pop();
          return BO.length > 0 && (HO += ".", HO += BO.map((OO => OO.toString(16).toUpperCase())).join(".")), HO
        }
        if ("vp8" === yO) return "vp8";
        if ("vp9" === yO) {
          if (!BO) {
            const yO = OO.width * OO.height;
            let EO = (0, LO.dc)(VO).level;
            for (const OO of VO)
              if (yO <= OO.maxPictureSize) {
                EO = OO.level;
                break
              } return `vp09.00.${EO.toString().padStart(2,"0")}.08`
          }
          let yO = `vp09.${BO.profile.toString().padStart(2,"0")}.${BO.level.toString().padStart(2,"0")}.${BO.bitDepth.toString().padStart(2,"0")}.${BO.chromaSubsampling.toString().padStart(2,"0")}`;
          return yO += `.${BO.colourPrimaries.toString().padStart(2,"0")}.${BO.transferCharacteristics.toString().padStart(2,"0")}.${BO.matrixCoefficients.toString().padStart(2,"0")}.${BO.videoFullRangeFlag.toString().padStart(2,"0")}`, yO.endsWith(gO) && (yO = yO.slice(0, -15)), yO
        }
        if ("av1" === yO) {
          if (!HO) {
            const yO = OO.width * OO.height;
            let EO = (0, LO.dc)(VO).level;
            for (const OO of VO)
              if (yO <= OO.maxPictureSize) {
                EO = OO.level;
                break
              } return `av01.0.${EO.toString().padStart(2,"0")}M.08`
          }
          const yO = HO.profile,
            EO = HO.level.toString().padStart(2, "0"),
            nO = HO.tier ? "H" : "M",
            dO = HO.bitDepth.toString().padStart(2, "0"),
            BO = HO.monochrome ? "1" : "0",
            QO = 100 * HO.chromaSubsamplingX + 10 * HO.chromaSubsamplingY + 1 * (HO.chromaSubsamplingX && HO.chromaSubsamplingY ? HO.chromaSamplePosition : 0);
          let hO, tO, gO, bO;
          (0, kO.p)(HO) ? (hO = HO.colourPrimaries, tO = HO.transferCharacteristics, gO = HO.matrixCoefficients, bO = HO.videoFullRangeFlag) : (hO = zO?.primaries ? LO.h[zO.primaries] : 1, tO = zO?.transfer ? LO.C[zO.transfer] : 1, gO = zO?.matrix ? LO.t[zO.matrix] : 1, bO = zO?.fullRange ? 1 : 0);
          let DO = `av01.${yO}.${EO}${nO}.${dO}`;
          return DO += `.${BO}.${QO.toString().padStart(3,"0")}`, DO += `.${hO.toString().padStart(2,"0")}`, DO += `.${tO.toString().padStart(2,"0")}`, DO += `.${gO.toString().padStart(2,"0")}`, DO += `.${bO}`, DO.endsWith(wO) && (DO = DO.slice(0, -17)), DO
        }
        if ("prores" === yO) return QO ?? "apch";
        throw null !== yO && (0, LO.M)(yO), new TypeError(`Unhandled codec '${yO}'.`)
      },
      fO = (OO, yO, EO) => {
        if ("aac" === OO) return yO >= 2 && EO <= 24e3 ? "mp4a.40.29" : EO <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === OO) return "mp3";
        if ("opus" === OO) return "opus";
        if ("vorbis" === OO) return "vorbis";
        if ("flac" === OO) return "flac";
        if ("ac3" === OO) return "ac-3";
        if ("eac3" === OO) return "ec-3";
        if ("dts" === OO) return "dtsc";
        if (nO.includes(OO)) return OO;
        throw new TypeError(`Unhandled codec '${OO}'.`)
      },
      GO = 48e3,
      ZO = /^pcm-([usf])(\d+)(be)?$/,
      vO = OO => {
        if ((0, LO.N)(nO.includes(OO)), "ulaw" === OO) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === OO) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const yO = ZO.exec(OO);
        let EO;
        (0, LO.N)(yO), EO = "u" === yO[1] ? "unsigned" : "s" === yO[1] ? "signed" : "float";
        return {
          dataType: EO,
          sampleSize: Number(yO[2]) / 8,
          littleEndian: "be" !== yO[3],
          silentValue: "pcm-u8" === OO ? 128 : 0
        }
      },
      JO = OO => OO.startsWith("avc1") || OO.startsWith("avc3") ? "avc" : OO.startsWith("hev1") || OO.startsWith("hvc1") ? "hevc" : "vp8" === OO ? "vp8" : OO.startsWith("vp09") ? "vp9" : OO.startsWith("av01") ? "av1" : bO.includes(OO) ? "prores" : "mp3" === OO || "mp4a.69" === OO || "mp4a.6B" === OO || "mp4a.6b" === OO || "mp4a.40.34" === OO ? "mp3" : OO.startsWith("mp4a.40.") || "mp4a.67" === OO ? "aac" : "opus" === OO || "Opus" === OO ? "opus" : "vorbis" === OO ? "vorbis" : "flac" === OO ? "flac" : "ac-3" === OO || "ac3" === OO ? "ac3" : "ec-3" === OO || "eac3" === OO ? "eac3" : DO.includes(OO) ? "dts" : "ulaw" === OO ? "ulaw" : "alaw" === OO ? "alaw" : ZO.test(OO) ? OO : "webvtt" === OO ? "webvtt" : null,
      pO = OO => "avc" === OO ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === OO ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      mO = OO => "aac" === OO ? {
        aac: {
          format: "aac"
        }
      } : "opus" === OO ? {
        opus: {
          format: "opus"
        }
      } : {},
      jO = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...bO],
      sO = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      oO = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      iO = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      lO = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      TO = (OO, yO) => {
        if (!OO) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof OO) throw new TypeError("Video chunk metadata must be an object.");
        if (!OO.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof OO.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof OO.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!jO.some((yO => OO.decoderConfig.codec.startsWith(yO)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(OO.decoderConfig.codedWidth) || OO.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(OO.decoderConfig.codedHeight) || OO.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== OO.decoderConfig.displayAspectWidth && (!Number.isInteger(OO.decoderConfig.displayAspectWidth) || OO.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== OO.decoderConfig.displayAspectHeight && (!Number.isInteger(OO.decoderConfig.displayAspectHeight) || OO.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== OO.decoderConfig.displayAspectWidth !== (void 0 !== OO.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== OO.decoderConfig.description && !(0, LO.sb)(OO.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== OO.decoderConfig.colorSpace) {
          const {
            colorSpace: yO
          } = OO.decoderConfig;
          if ("object" !== typeof yO) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const EO = Object.keys(LO.h);
          if (null != yO.primaries && !EO.includes(yO.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${EO.join(", ")}.`);
          const kO = Object.keys(LO.C);
          if (null != yO.transfer && !kO.includes(yO.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${kO.join(", ")}.`);
          const zO = Object.keys(LO.t);
          if (null != yO.matrix && !zO.includes(yO.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${zO.join(", ")}.`);
          if (null != yO.fullRange && "boolean" !== typeof yO.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (OO.decoderConfig.codec.startsWith("avc1") || OO.decoderConfig.codec.startsWith("avc3")) {
          if (!sO.test(OO.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (OO.decoderConfig.codec.startsWith("hev1") || OO.decoderConfig.codec.startsWith("hvc1")) {
          if (!oO.test(OO.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (OO.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== OO.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (OO.decoderConfig.codec.startsWith("vp09")) {
          if (!iO.test(OO.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (OO.decoderConfig.codec.startsWith("av01")) {
          if (!lO.test(OO.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (bO.some((yO => OO.decoderConfig.codec.startsWith(yO))) && !bO.some((yO => OO.decoderConfig.codec === yO))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${bO.join(", ")}.`);
        if (null !== yO && JO(OO.decoderConfig.codec) !== yO) throw new TypeError(`Video chunk metadata decoder configuration codec string '${OO.decoderConfig.codec}' does not fit to the track codec '${yO}'.`)
      },
      uO = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      qO = (OO, yO) => {
        if (!OO) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof OO) throw new TypeError("Audio chunk metadata must be an object.");
        if (!OO.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof OO.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof OO.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!uO.some((yO => OO.decoderConfig.codec.startsWith(yO)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(OO.decoderConfig.sampleRate) || OO.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(OO.decoderConfig.numberOfChannels) || OO.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== OO.decoderConfig.description && !(0, LO.sb)(OO.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (OO.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== OO.decoderConfig.codec && "mp4a.6B" !== OO.decoderConfig.codec && "mp4a.6b" !== OO.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(OO.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (OO.decoderConfig.codec.startsWith("mp3") || OO.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== OO.decoderConfig.codec && "mp4a.69" !== OO.decoderConfig.codec && "mp4a.6B" !== OO.decoderConfig.codec && "mp4a.6b" !== OO.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (OO.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== OO.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (OO.decoderConfig.description && OO.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (OO.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== OO.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!OO.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (OO.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== OO.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const yO = 42;
          if (!OO.decoderConfig.description || OO.decoderConfig.description.byteLength < yO) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (OO.decoderConfig.codec.startsWith("ac-3") || OO.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== OO.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (OO.decoderConfig.codec.startsWith("ec-3") || OO.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== OO.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (OO.decoderConfig.codec.startsWith("dts")) {
          if (!DO.includes(OO.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${DO.join(", ")}.`)
        } else if ((OO.decoderConfig.codec.startsWith("pcm") || OO.decoderConfig.codec.startsWith("ulaw") || OO.decoderConfig.codec.startsWith("alaw")) && !nO.includes(OO.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${nO.join(", ")}).`);
        if (null !== yO && JO(OO.decoderConfig.codec) !== yO) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${OO.decoderConfig.codec}' does not fit to the track codec '${yO}'.`)
      },
      xO = OO => {
        if (!OO) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof OO) throw new TypeError("Subtitle metadata must be an object.");
        if (!OO.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof OO.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof OO.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  41925: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => VO,
      d: () => hO,
      e: () => DO,
      i: () => BO,
      k: () => UO,
      n: () => HO,
      p: () => nO
    });
    var kO = EO(41873),
      LO = EO(41848),
      zO = EO(41934);
    new Map, new Map;
    const nO = OO => {
        if (!OO || "object" !== typeof OO) throw new TypeError("Encoding config must be an object.");
        if (!kO.u.includes(OO.codec)) throw new TypeError(`Invalid video codec '${OO.codec}'. Must be one of: ${kO.u.join(", ")}.`);
        const yO = OO.bitrate;
        if (void 0 === OO.quality && void 0 === yO) throw new TypeError("config.quality must be provided.");
        if (void 0 !== OO.quality && void 0 !== yO) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== OO.quality && !(OO.quality instanceof VO)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== yO && !(yO instanceof VO) && (!Number.isInteger(yO) || yO <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== OO.keyFrameInterval && (!Number.isFinite(OO.keyFrameInterval) || OO.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== OO.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(OO.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== OO.transform) {
          if ("object" !== typeof OO.transform || !OO.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== OO.transform.width && (!Number.isInteger(OO.transform.width) || OO.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== OO.transform.height && (!Number.isInteger(OO.transform.height) || OO.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== OO.transform.fit && !["fill", "contain", "cover"].includes(OO.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== OO.transform.width && void 0 !== OO.transform.height && void 0 === OO.transform.fit && !["fill", "contain", "cover"].includes(OO.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== OO.transform.fit && ["fill", "contain", "cover"].includes(OO.sizeChangeBehavior) && OO.transform.fit !== OO.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== OO.transform.rotate && ![0, 90, 180, 270].includes(OO.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== OO.transform.flip && "boolean" !== typeof OO.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== OO.transform.crop && (0, zO.m)(OO.transform.crop, "config.transform."), void 0 !== OO.transform.process && "function" !== typeof OO.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== OO.transform.frameRate && (!Number.isFinite(OO.transform.frameRate) || OO.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== OO.transform.force && "boolean" !== typeof OO.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== OO.onEncodedPacket && "function" !== typeof OO.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== OO.onEncoderConfig && "function" !== typeof OO.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== OO.onEncodedSample && "function" !== typeof OO.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        dO(OO.codec, OO)
      },
      dO = (OO, yO) => {
        if (!yO || "object" !== typeof yO) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== yO.alpha && !["discard", "keep"].includes(yO.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const EO = yO.bitrateMode;
        if (void 0 !== EO && !["constant", "variable"].includes(EO)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== yO.latencyMode && !["quality", "realtime"].includes(yO.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== yO.fullCodecString && "string" !== typeof yO.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== yO.fullCodecString && (0, kO.T)(yO.fullCodecString) !== OO) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${OO}).`);
        if (void 0 !== yO.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(yO.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== yO.scalabilityMode && "string" !== typeof yO.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== yO.contentHint && "string" !== typeof yO.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      BO = OO => {
        const yO = OO.bitrateMode,
          EO = OO.quality._toVideoRateControl(OO.codec, OO.width, OO.height, yO),
          zO = (yO, EO, LO) => ({
            codec: OO.fullCodecString ?? (0, kO.G)(OO.codec, OO.width, OO.height, LO, "keep" === OO.alpha),
            width: OO.width,
            height: OO.height,
            displayWidth: OO.squarePixelWidth,
            displayHeight: OO.squarePixelHeight,
            bitrate: yO,
            bitrateMode: EO,
            alpha: OO.alpha ?? "discard",
            framerate: OO.framerate,
            latencyMode: OO.latencyMode,
            hardwareAcceleration: OO.hardwareAcceleration,
            scalabilityMode: OO.scalabilityMode,
            contentHint: OO.contentHint,
            ...(0, kO.Q)(OO.codec)
          }),
          nO = [];
        return null !== EO.quantizer && nO.push({
          config: zO(void 0, "quantizer", EO.bitrate),
          quantizer: EO.quantizer
        }), "quantizer" !== EO.bitrateMode && nO.push({
          config: zO(EO.bitrate, EO.bitrateMode, EO.bitrate),
          quantizer: null
        }), (0, LO.N)(nO.length > 0), nO
      },
      HO = OO => {
        if (!OO || "object" !== typeof OO) throw new TypeError("Encoding config must be an object.");
        if (!kO.d.includes(OO.codec)) throw new TypeError(`Invalid audio codec '${OO.codec}'. Must be one of: ${kO.d.join(", ")}.`);
        const yO = OO.bitrate;
        if (void 0 === OO.quality && void 0 === yO && !kO.p.includes(OO.codec) && "flac" !== OO.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== OO.quality && void 0 !== yO) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== OO.quality && !(OO.quality instanceof VO)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== yO && !(yO instanceof VO) && (!Number.isInteger(yO) || yO <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== OO.transform) {
          if ("object" !== typeof OO.transform || !OO.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== OO.transform.numberOfChannels && (!Number.isInteger(OO.transform.numberOfChannels) || OO.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== OO.transform.sampleRate && (!Number.isInteger(OO.transform.sampleRate) || OO.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== OO.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(OO.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== OO.transform.process && "function" !== typeof OO.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== OO.onEncodedPacket && "function" !== typeof OO.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== OO.onEncoderConfig && "function" !== typeof OO.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== OO.onEncodedSample && "function" !== typeof OO.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        QO(OO.codec, OO)
      },
      QO = (OO, yO) => {
        if (!yO || "object" !== typeof yO) throw new TypeError("Encoding options must be an object.");
        const EO = yO.bitrateMode;
        if (void 0 !== EO && !["constant", "variable"].includes(EO)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== yO.fullCodecString && "string" !== typeof yO.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== yO.fullCodecString && (0, kO.T)(yO.fullCodecString) !== OO) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${OO}).`)
      },
      hO = OO => {
        const yO = OO.bitrateMode;
        return {
          codec: OO.fullCodecString ?? (0, kO.C)(OO.codec, OO.numberOfChannels, OO.sampleRate),
          numberOfChannels: OO.numberOfChannels,
          sampleRate: OO.sampleRate,
          bitrate: OO.quality?._toAudioBitrate(OO.codec),
          bitrateMode: OO.quality?._bitrateMode ?? yO,
          ...(0, kO.O)(OO.codec)
        }
      };
    class VO {
      constructor(OO) {
        if ("number" !== typeof OO && "string" !== typeof OO || (OO = {
            quality: OO
          }), !OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
        if (void 0 !== OO.bitrateMode && !["constant", "variable"].includes(OO.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in OO) {
          if ("string" === typeof OO.quality ? !(OO.quality in tO) : "number" !== typeof OO.quality || Number.isNaN(OO.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== OO.preferBitrate && "boolean" !== typeof OO.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in OO || "quantizer" in OO) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof OO.quality ? tO[OO.quality] : OO.quality, this._preferBitrate = OO.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== OO.bitrate && (!Number.isInteger(OO.bitrate) || OO.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== OO.quantizer && (!Number.isInteger(OO.quantizer) || OO.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === OO.bitrate && void 0 === OO.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in OO) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = OO.bitrate, this._quantizer = OO.quantizer
        }
        this._bitrateMode = OO.bitrateMode
      }
      _toVideoRateControl(OO, yO, EO, kO) {
        const zO = gO[OO];
        let nO, dO = null,
          BO = this._bitrateMode ?? kO ?? "variable";
        if (void 0 !== this._quantizer) {
          if (zO)
            if (this._quantizer < zO.min || this._quantizer > zO.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${OO}'; must be between ${zO.min} and ${zO.max}.`)
            } else dO = this._quantizer, void 0 === this._bitrate && (BO = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${OO}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && zO && !this._preferBitrate && ((0, LO.N)(void 0 !== this._quality), dO = (0, LO.Y)(Math.round((0, LO.ec)(zO.worst, zO.best, this._quality)), zO.min, zO.max));
        if (void 0 !== this._bitrate) nO = this._bitrate;
        else {
          let kO = this._quality;
          void 0 === kO && ((0, LO.N)(null !== dO && zO), kO = (0, LO.Y)((dO - zO.worst) / (zO.best - zO.worst), 0, 1)), nO = bO(OO, yO, EO, wO(kO))
        }
        return {
          quantizer: dO,
          bitrate: nO,
          bitrateMode: BO
        }
      }
      _toVideoBitrate(OO, yO, EO) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, LO.N)(void 0 !== this._quality), bO(OO, yO, EO, wO(this._quality)))
      }
      _toAudioBitrate(OO) {
        if (kO.p.includes(OO) || "flac" === OO) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const yO = wO(this._quality),
          EO = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [OO];
        if (!EO) throw new Error(`Unhandled codec: ${OO}`);
        let LO = EO * yO;
        if ("aac" === OO) {
          LO = [96e3, 128e3, 16e4, 192e3].reduce(((OO, yO) => Math.abs(yO - LO) < Math.abs(OO - LO) ? yO : OO))
        } else if ("opus" === OO || "vorbis" === OO) LO = Math.max(6e3, LO);
        else if ("mp3" === OO) {
          LO = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((OO, yO) => Math.abs(yO - LO) < Math.abs(OO - LO) ? yO : OO))
        }
        return 1e3 * Math.round(LO / 1e3)
      }
    }
    const tO = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      gO = {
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
      wO = OO => .3 * Math.exp(2.5538 * OO),
      bO = (OO, yO, EO, kO) => {
        const LO = yO * EO,
          zO = 3e6,
          nO = zO * Math.pow(LO / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [OO] * kO;
        return 1e3 * Math.ceil(nO / 1e3)
      },
      DO = (OO, yO) => "avc" === OO ? {
        avc: {
          quantizer: yO
        }
      } : "hevc" === OO ? {
        hevc: {
          quantizer: yO
        }
      } : "vp9" === OO ? {
        vp9: {
          quantizer: yO
        }
      } : "av1" === OO ? {
        av1: {
          quantizer: yO
        }
      } : void(0, LO.N)(!1),
      UO = (OO, yO) => void 0 !== OO ? OO : void 0 !== yO ? yO instanceof VO ? yO : new VO({
        bitrate: yO
      }) : void 0
  },
  41882: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO
    });
    var kO, LO = EO(41848);
    ! function(OO) {
      OO[OO.Silent = 0] = "Silent", OO[OO.Errors = 1] = "Errors", OO[OO.Warnings = 2] = "Warnings", OO[OO.Info = 3] = "Info"
    }(kO || (kO = {}));
    class zO {
      constructor() {}
      static get level() {
        return zO._level
      }
      static set level(OO) {
        if (OO !== kO.Silent && OO !== kO.Errors && OO !== kO.Warnings && OO !== kO.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        zO._level = OO
      }
      static get _emitter() {
        return zO._emitterInstance ??= new LO.o
      }
      static on(OO, yO, EO) {
        return zO._emitter.on(OO, yO, EO)
      }
      static _error() {
        for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
        zO._emitter._emit("error", yO), zO._level >= kO.Errors && console.error(...yO)
      }
      static _warn() {
        for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
        zO._emitter._emit("warn", yO), zO._level >= kO.Warnings && console.warn(...yO)
      }
      static _info() {
        for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
        zO._emitter._emit("info", yO), zO._level >= kO.Info && console.info(...yO)
      }
    }
    zO._level = kO.Info, zO._emitterInstance = null
  },
  41939: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => HO,
      d: () => QO,
      e: () => BO,
      h: () => hO,
      i: () => nO
    });
    EO(41864);
    var kO = EO(41873);
    EO(41848), EO(41895);
    var LO = EO(41917);
    EO(41934), EO(41925);
    EO(41877), EO(41882), "function" === typeof SuppressedError && SuppressedError;
    class zO {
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
      async _flushAndClose(OO) {}
      close() {
        if (this._closingPromise) return;
        const OO = this._connectedTrack;
        if (!OO) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === OO.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== OO.output.state && "finalized" !== OO.output.state && OO.output._muxer.onTrackClose(OO)
        })()
      }
      async _flushOrWaitForOngoingClose(OO) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(OO), this._closed = !0
        })()
      }
    }
    class nO extends zO {
      constructor(OO) {
        if (super(), !kO.u.includes(OO)) throw new TypeError(`Invalid video codec '${OO}'. Must be one of: ${kO.u.join(", ")}.`);
        this._codec = OO
      }
    }
    const dO = (OO, yO) => {
      if (OO.metadata.hasOnlyKeyPackets && "key" !== yO.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class BO extends nO {
      constructor(OO) {
        super(OO)
      }
      add(OO, yO) {
        if (!(OO instanceof LO.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (OO.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== yO && (!yO || "object" !== typeof yO)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), dO(this._connectedTrack, OO), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, OO, yO)
      }
    }
    class HO extends zO {
      constructor(OO) {
        if (super(), !kO.d.includes(OO)) throw new TypeError(`Invalid audio codec '${OO}'. Must be one of: ${kO.d.join(", ")}.`);
        this._codec = OO
      }
    }
    class QO extends HO {
      constructor(OO) {
        super(OO)
      }
      add(OO, yO) {
        if (!(OO instanceof LO.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (OO.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== yO && (!yO || "object" !== typeof yO)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, OO, yO)
      }
    }
    class hO extends zO {
      constructor(OO) {
        if (super(), !kO.r.includes(OO)) throw new TypeError(`Invalid subtitle codec '${OO}'. Must be one of: ${kO.r.join(", ")}.`);
        this._codec = OO
      }
    }
  },
  41850: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      d: () => BO,
      f: () => LO,
      h: () => dO,
      k: () => nO,
      l: () => HO
    });
    var kO = EO(41848);
    class LO {
      constructor(OO, yO) {
        if (this.data = OO, this.mimeType = yO, !(OO instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof yO) throw new TypeError("mimeType must be a string.")
      }
    }
    class zO {
      constructor(OO, yO, EO, kO) {
        if (this.data = OO, this.mimeType = yO, this.name = EO, this.description = kO, !(OO instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== yO && "string" !== typeof yO) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== EO && "string" !== typeof EO) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== kO && "string" !== typeof kO) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const nO = OO => {
        if (!OO || "object" !== typeof OO) throw new TypeError("tags must be an object.");
        if (void 0 !== OO.title && "string" !== typeof OO.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== OO.description && "string" !== typeof OO.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== OO.artist && "string" !== typeof OO.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== OO.album && "string" !== typeof OO.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== OO.albumArtist && "string" !== typeof OO.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== OO.trackNumber && (!Number.isInteger(OO.trackNumber) || OO.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== OO.tracksTotal && (!Number.isInteger(OO.tracksTotal) || OO.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== OO.discNumber && (!Number.isInteger(OO.discNumber) || OO.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== OO.discsTotal && (!Number.isInteger(OO.discsTotal) || OO.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== OO.genre && "string" !== typeof OO.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== OO.date && (!(OO.date instanceof Date) || Number.isNaN(OO.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== OO.beatsPerMinute && (!Number.isInteger(OO.beatsPerMinute) || OO.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== OO.lyrics && "string" !== typeof OO.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== OO.images) {
          if (!Array.isArray(OO.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const yO of OO.images) {
            if (!yO || "object" !== typeof yO) throw new TypeError("Each image in tags.images must be an object.");
            if (!(yO.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof yO.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(yO.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== OO.comment && "string" !== typeof OO.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== OO.raw) {
          if (!OO.raw || "object" !== typeof OO.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const yO of Object.values(OO.raw))
            if (null !== yO && "string" !== typeof yO && (!Array.isArray(yO) || !yO.every((OO => "string" === typeof OO))) && !(yO instanceof Uint8Array) && !(yO instanceof LO) && !(yO instanceof zO) && !(0, kO.Lb)(yO)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      dO = OO => void 0 === OO.title && void 0 === OO.description && void 0 === OO.artist && void 0 === OO.album && void 0 === OO.albumArtist && void 0 === OO.trackNumber && void 0 === OO.tracksTotal && void 0 === OO.discNumber && void 0 === OO.discsTotal && void 0 === OO.genre && void 0 === OO.beatsPerMinute && void 0 === OO.date && void 0 === OO.lyrics && (!OO.images || 0 === OO.images.length) && void 0 === OO.comment && (void 0 === OO.raw || 0 === Object.keys(OO.raw).length),
      BO = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      HO = OO => {
        if (!OO || "object" !== typeof OO) throw new TypeError("disposition must be an object.");
        if (void 0 !== OO.default && "boolean" !== typeof OO.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== OO.primary && "boolean" !== typeof OO.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== OO.forced && "boolean" !== typeof OO.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== OO.original && "boolean" !== typeof OO.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== OO.commentary && "boolean" !== typeof OO.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== OO.hearingImpaired && "boolean" !== typeof OO.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== OO.visuallyImpaired && "boolean" !== typeof OO.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  41848: (OO, yO, EO) => {
    function kO(OO) {
      if (!OO) throw new Error("Assertion failed.")
    }
    EO.d(yO, {
      $b: () => Uy,
      $c: () => JO,
      Ac: () => uO,
      B: () => Ly,
      C: () => jO,
      Cb: () => ky,
      Cc: () => hO,
      D: () => ZO,
      Db: () => pO,
      Dc: () => SO,
      Fb: () => UO,
      H: () => AO,
      Hc: () => eO,
      Ib: () => fy,
      J: () => vy,
      Kc: () => tO,
      L: () => Zy,
      Lb: () => Yy,
      Lc: () => uy,
      M: () => IO,
      N: () => kO,
      Nc: () => aO,
      O: () => qO,
      Ob: () => by,
      Pc: () => CO,
      Q: () => Ky,
      Sb: () => DO,
      Tb: () => By,
      Tc: () => XO,
      U: () => TO,
      W: () => BO,
      Xb: () => Gy,
      Xc: () => Jy,
      Y: () => PO,
      Z: () => qy,
      _c: () => vO,
      bb: () => Dy,
      d: () => lO,
      db: () => oO,
      dc: () => bO,
      dd: () => Ny,
      ec: () => rO,
      fb: () => wO,
      fc: () => ty,
      fd: () => fO,
      gb: () => zy,
      gd: () => FO,
      h: () => mO,
      ib: () => HO,
      ic: () => WO,
      jb: () => NO,
      jd: () => cy,
      l: () => ny,
      lb: () => MO,
      lc: () => gO,
      md: () => py,
      nb: () => YO,
      nc: () => nO,
      nd: () => xy,
      o: () => Iy,
      ob: () => Oy,
      p: () => dO,
      pc: () => Fy,
      qb: () => Ry,
      qd: () => cO,
      sb: () => iO,
      t: () => sO,
      tc: () => yy,
      uc: () => xO,
      vb: () => Vy,
      vc: () => RO,
      wb: () => gy,
      wc: () => KO,
      x: () => zO,
      yb: () => Qy
    });
    const LO = Math.PI / 180,
      zO = 180 / Math.PI,
      nO = OO => {
        const yO = (OO % 360 + 360) % 360;
        if (0 === yO || 90 === yO || 180 === yO || 270 === yO) return yO;
        throw new Error(`Invalid rotation ${OO}.`)
      },
      dO = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      BO = (OO, yO, EO) => {
        const [kO, LO, , zO, nO] = OO, dO = Math.abs(kO) * yO + Math.abs(zO) * EO, BO = Math.abs(LO) * yO + Math.abs(nO) * EO;
        return gO(gO(VO(-yO / 2, -EO / 2), OO), VO(dO / 2, BO / 2))
      },
      HO = OO => {
        const [yO, EO] = OO, kO = Math.atan2(EO, QO(OO) ? -yO : yO);
        return nO(eO(kO * zO, 90))
      },
      QO = OO => {
        const [yO, EO, , kO, LO] = OO;
        return yO * LO - EO * kO < 0
      },
      hO = OO => {
        const yO = OO * LO,
          EO = Math.round(Math.cos(yO)),
          kO = Math.round(Math.sin(yO));
        return [EO, kO, 0, -kO, EO, 0, 0, 0, 1]
      },
      VO = (OO, yO) => [1, 0, 0, 0, 1, 0, OO, yO, 1],
      tO = (OO, yO) => [OO, 0, 0, 0, yO, 0, 0, 0, 1],
      gO = (OO, yO) => {
        const EO = new Array(9);
        for (let kO = 0; kO < 3; kO++)
          for (let LO = 0; LO < 3; LO++) EO[3 * kO + LO] = OO[3 * kO] * yO[LO] + OO[3 * kO + 1] * yO[3 + LO] + OO[3 * kO + 2] * yO[6 + LO];
        return EO
      },
      wO = (OO, yO, EO, kO) => ({
        rotation: nO(OO + (yO ? -EO : EO)),
        flip: yO !== kO
      }),
      bO = OO => OO && OO[OO.length - 1],
      DO = OO => OO >= 0 && OO < 2 ** 32,
      UO = OO => OO >= -(2 ** 31) && OO < 2 ** 31,
      RO = OO => {
        let yO = 0;
        for (; 0 === OO.readBits(1) && yO < 32;) yO++;
        if (yO >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << yO) - 1 + OO.readBits(yO)
      },
      KO = OO => {
        const yO = RO(OO);
        return 0 === (1 & yO) ? -(yO >> 1) : yO + 1 >> 1
      },
      cO = (OO, yO, EO, kO) => {
        for (let LO = yO; LO < EO; LO++) {
          const yO = Math.floor(LO / 8);
          let zO = OO[yO];
          const nO = 7 - (7 & LO);
          zO &= ~(1 << nO), zO |= (kO & 1 << EO - LO - 1) >> EO - LO - 1 << nO, OO[yO] = zO
        }
      },
      FO = OO => OO.constructor === Uint8Array ? OO : ArrayBuffer.isView(OO) ? new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength) : new Uint8Array(OO),
      fO = OO => OO.constructor === DataView ? OO : ArrayBuffer.isView(OO) ? new DataView(OO.buffer, OO.byteOffset, OO.byteLength) : new DataView(OO),
      GO = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const yO = new Uint8Array(3 * OO.length);
          let EO = 0;
          for (let kO = 0; kO < OO.length; kO++) {
            let LO = OO.charCodeAt(kO);
            if (LO < 128) yO[EO++] = LO;
            else if (LO < 2048) yO[EO++] = 192 | LO >> 6, yO[EO++] = 128 | 63 & LO;
            else if (LO < 55296 || LO > 57343) yO[EO++] = 224 | LO >> 12, yO[EO++] = 128 | LO >> 6 & 63, yO[EO++] = 128 | 63 & LO;
            else {
              const zO = kO + 1 < OO.length ? OO.charCodeAt(kO + 1) : 0;
              LO < 56320 && zO >= 56320 && zO <= 57343 ? (LO = 65536 + (LO - 55296 << 10) + (zO - 56320), kO++, yO[EO++] = 240 | LO >> 18, yO[EO++] = 128 | LO >> 12 & 63, yO[EO++] = 128 | LO >> 6 & 63, yO[EO++] = 128 | 63 & LO) : (yO[EO++] = 239, yO[EO++] = 191, yO[EO++] = 189)
            }
          }
          return yO.slice(0, EO)
        }
      },
      ZO = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const yO = OO.trim().toLowerCase();
          if ("utf-8" === yO || "utf8" === yO || "unicode-1-1-utf-8" === yO) this.encoding = "utf-8";
          else if ("utf-16le" === yO || "utf-16" === yO) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== yO) throw new RangeError(`The encoding label provided ('${OO}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(OO) {
          const yO = OO ? FO(OO) : new Uint8Array(0),
            EO = [];
          if ("utf-8" === this.encoding) {
            let OO = yO.length >= 3 && 239 === yO[0] && 187 === yO[1] && 191 === yO[2] ? 3 : 0;
            for (; OO < yO.length;) {
              const kO = yO[OO];
              if (kO < 128) {
                EO.push(kO), OO++;
                continue
              }
              let LO, zO;
              if (kO >= 194 && kO < 224) LO = 1, zO = 31 & kO;
              else if (kO >= 224 && kO < 240) LO = 2, zO = 15 & kO;
              else {
                if (!(kO >= 240 && kO < 245)) {
                  EO.push(65533), OO++;
                  continue
                }
                LO = 3, zO = 7 & kO
              }
              let nO = 224 === kO ? 160 : 240 === kO ? 144 : 128,
                dO = 237 === kO ? 159 : 244 === kO ? 143 : 191,
                BO = 1;
              for (; BO <= LO; BO++) {
                const EO = OO + BO < yO.length ? yO[OO + BO] : 0;
                if (EO < nO || EO > dO) break;
                zO = zO << 6 | 63 & EO, nO = 128, dO = 191
              }
              OO += BO, BO <= LO ? EO.push(65533) : zO >= 65536 ? (zO -= 65536, EO.push(55296 | zO >> 10, 56320 | 1023 & zO)) : EO.push(zO)
            }
          } else {
            const OO = "utf-16le" === this.encoding,
              kO = OO ? 255 : 254,
              LO = OO ? 254 : 255;
            let zO = yO.length >= 2 && yO[0] === kO && yO[1] === LO ? 2 : 0;
            for (; zO + 1 < yO.length;) {
              const kO = OO ? yO[zO] | yO[zO + 1] << 8 : yO[zO] << 8 | yO[zO + 1];
              if (zO += 2, kO >= 55296 && kO <= 56319) {
                const LO = zO + 1 < yO.length ? OO ? yO[zO] | yO[zO + 1] << 8 : yO[zO] << 8 | yO[zO + 1] : -1;
                LO >= 56320 && LO <= 57343 ? (EO.push(kO, LO), zO += 2) : EO.push(65533)
              } else kO >= 56320 && kO <= 57343 ? EO.push(65533) : EO.push(kO)
            }
            zO < yO.length && EO.push(65533)
          }
          let kO = "";
          for (let LO = 0; LO < EO.length; LO += 8192) kO += String.fromCharCode(...EO.slice(LO, LO + 8192));
          return kO
        }
      },
      vO = new ZO,
      JO = new GO,
      pO = OO => {
        for (let yO = 0; yO < OO.length; yO++) {
          if (OO.charCodeAt(yO) > 255) return !1
        }
        return !0
      },
      mO = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      jO = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      sO = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      oO = OO => !OO || null == OO.primaries && null == OO.transfer && null == OO.matrix && null == OO.fullRange,
      iO = OO => OO instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && OO instanceof SharedArrayBuffer || ArrayBuffer.isView(OO);
    class lO {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let OO;
        const yO = new Promise((yO => {
            let EO = !1;
            OO = () => {
              EO || (yO(), this.pending--, EO = !0)
            }
          })),
          EO = this.currentPromise;
        return this.currentPromise = yO, this.pending++, await EO, OO
      }
    }
    const TO = OO => [...OO].map((OO => OO.toString(16).padStart(2, "0"))).join(""),
      uO = OO => (OO = (OO = (OO = (OO = (OO = OO >> 1 & 1431655765 | (1431655765 & OO) << 1) >> 2 & 858993459 | (858993459 & OO) << 2) >> 4 & 252645135 | (252645135 & OO) << 4) >> 8 & 16711935 | (16711935 & OO) << 8) >> 16 & 65535 | (65535 & OO) << 16) >>> 0,
      qO = (OO, yO, EO) => {
        let kO = 0,
          LO = OO.length - 1,
          zO = -1;
        for (; kO <= LO;) {
          const nO = kO + (LO - kO + 1) / 2 | 0;
          EO(OO[nO]) <= yO ? (zO = nO, kO = nO + 1) : LO = nO - 1
        }
        return zO
      },
      xO = () => {
        let OO, yO;
        return {
          promise: new Promise(((EO, kO) => {
            OO = EO, yO = kO
          })),
          resolve: OO,
          reject: yO
        }
      },
      NO = (OO, yO) => {
        for (let EO = OO.length - 1; EO >= 0; EO--)
          if (yO(OO[EO])) return EO;
        return -1
      },
      IO = OO => {
        throw new Error(`Unexpected value: ${OO}`)
      },
      YO = (OO, yO, EO) => {
        const kO = OO.getUint8(yO),
          LO = OO.getUint8(yO + 1),
          zO = OO.getUint8(yO + 2);
        return EO ? kO | LO << 8 | zO << 16 : kO << 16 | LO << 8 | zO
      },
      XO = (OO, yO, EO, kO) => {
        EO >>>= 0, EO &= 16777215, kO ? (OO.setUint8(yO, 255 & EO), OO.setUint8(yO + 1, EO >>> 8 & 255), OO.setUint8(yO + 2, EO >>> 16 & 255)) : (OO.setUint8(yO, EO >>> 16 & 255), OO.setUint8(yO + 1, EO >>> 8 & 255), OO.setUint8(yO + 2, 255 & EO))
      },
      aO = (OO, yO, EO, kO) => {
        (EO = PO(EO, -8388608, 8388607)) < 0 && (EO = EO + 16777216 & 16777215), XO(OO, yO, EO, kO)
      },
      CO = (OO, yO, EO, kO) => {
        kO ? (OO.setUint32(yO + 0, EO, !0), OO.setInt32(yO + 4, Math.floor(EO / 2 ** 32), !0)) : (OO.setInt32(yO + 0, Math.floor(EO / 2 ** 32), !0), OO.setUint32(yO + 4, EO, !0))
      },
      PO = (OO, yO, EO) => Math.max(yO, Math.min(EO, OO)),
      rO = (OO, yO, EO) => OO + (yO - OO) * EO,
      WO = (OO, yO) => OO - Math.floor(OO / yO) * yO,
      AO = "und",
      eO = (OO, yO) => Math.round(OO / yO) * yO,
      SO = (OO, yO) => Math.round(OO * yO) / yO,
      MO = (OO, yO) => Math.floor(OO * yO) / yO,
      Oy = OO => {
        let yO = 0;
        for (; OO;) yO++, OO >>= 1;
        return yO
      },
      yy = OO => {
        let yO = 0;
        for (; 0 !== OO;) OO &= OO - 1, yO++;
        return yO
      },
      Ey = /^[a-z]{3}$/,
      ky = OO => Ey.test(OO),
      Ly = 1e6 * (1 + Number.EPSILON),
      zy = (OO, yO) => {
        const EO = OO < 0 ? -1 : 1;
        let kO = 0,
          LO = 1,
          zO = 1,
          nO = 0,
          dO = OO = Math.abs(OO);
        for (;;) {
          const OO = Math.floor(dO),
            BO = OO * zO + kO,
            HO = OO * nO + LO;
          if (HO > yO) return {
            num: EO * zO,
            den: nO
          };
          if (kO = zO, LO = nO, zO = BO, nO = HO, dO = 1 / (dO - OO), !isFinite(dO)) break
        }
        return {
          num: EO * zO,
          den: nO
        }
      };
    class ny {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(OO) {
        return this.currentPromise = this.currentPromise.then(OO)
      }
    }
    let dy = null;
    const By = () => null !== dy ? dy : dy = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let Hy = null;
    const Qy = () => null !== Hy ? Hy : Hy = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let hy = null;
    const Vy = () => null !== hy ? hy : hy = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const ty = OO => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${OO} is not available in this environment.` : `${OO} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      gy = OO => OO instanceof DOMException && "QuotaExceededError" === OO.name && /reclaimed/i.test(OO.message),
      wy = (async () => {})().constructor,
      by = OO => OO instanceof wy || OO instanceof Promise || "function" === typeof OO?.then,
      Dy = (OO, yO) => -1 !== OO ? OO : yO,
      Uy = function*(OO) {
        for (const yO in OO) {
          const EO = OO[yO];
          void 0 !== EO && (yield {
            key: yO,
            value: EO
          })
        }
      },
      Ry = OO => {
        switch (OO.toLowerCase()) {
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
      Ky = OO => {
        let yO = "";
        for (let EO = 0; EO < OO.length; EO++) yO += String.fromCharCode(OO[EO]);
        return btoa(yO)
      },
      cy = (OO, yO) => {
        if (OO.length !== yO.length) return !1;
        for (let EO = 0; EO < OO.length; EO++)
          if (OO[EO] !== yO[EO]) return !1;
        return !0
      },
      Fy = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      fy = OO => "number" === typeof OO && !Number.isNaN(OO),
      Gy = (OO, yO) => {
        if (yO.includes("://")) return yO;
        if (OO.includes("://")) {
          const yO = OO.indexOf("?"); - 1 !== yO && (OO = OO.slice(0, yO))
        }
        let EO;
        if (yO.startsWith("/")) {
          const kO = OO.indexOf("://");
          if (-1 === kO) EO = yO;
          else {
            const LO = OO.indexOf("/", kO + 3);
            EO = -1 === LO ? OO + yO : OO.slice(0, LO) + yO
          }
        } else {
          const kO = OO.lastIndexOf("/");
          EO = -1 === kO ? yO : OO.slice(0, kO + 1) + yO
        }
        let kO = "";
        const LO = EO.indexOf("://");
        if (-1 !== LO) {
          const OO = EO.indexOf("/", LO + 3); - 1 !== OO && (kO = EO.slice(0, OO), EO = EO.slice(OO))
        }
        const zO = EO.split("/"),
          nO = [];
        for (const dO of zO) ".." === dO ? nO.pop() : "." !== dO && nO.push(dO);
        return kO + nO.join("/")
      },
      Zy = (OO, yO) => {
        let EO = -1,
          kO = 1 / 0;
        for (let LO = 0; LO < OO.length; LO++) {
          const zO = yO(OO[LO]);
          zO < kO && (kO = zO, EO = LO)
        }
        return EO
      },
      vy = (OO, yO) => {
        let EO = -1,
          kO = -1 / 0;
        for (let LO = 0; LO < OO.length; LO++) {
          const zO = yO(OO[LO]);
          zO > kO && (kO = zO, EO = LO)
        }
        return EO
      },
      Jy = OO => {
        kO(Number.isInteger(OO.num)), kO(Number.isInteger(OO.den)), kO(0 !== OO.den);
        let yO = Math.abs(OO.num),
          EO = Math.abs(OO.den);
        for (; 0 !== EO;) {
          const OO = yO % EO;
          yO = EO, EO = OO
        }
        const LO = yO || 1;
        return {
          num: OO.num / LO,
          den: OO.den / LO
        }
      },
      py = (OO, yO) => {
        if ("object" !== typeof OO || !OO) throw new TypeError(`${yO} must be an object.`);
        if (!Number.isInteger(OO.left) || OO.left < 0) throw new TypeError(`${yO}.left must be a non-negative integer.`);
        if (!Number.isInteger(OO.top) || OO.top < 0) throw new TypeError(`${yO}.top must be a non-negative integer.`);
        if (!Number.isInteger(OO.width) || OO.width < 0) throw new TypeError(`${yO}.width must be a non-negative integer.`);
        if (!Number.isInteger(OO.height) || OO.height < 0) throw new TypeError(`${yO}.height must be a non-negative integer.`)
      };
    let my, jy = 1;
    const sy = new Map,
      oy = new Map,
      iy = () => "undefined" === typeof window,
      ly = () => {
        const OO = new Map,
          yO = new Map;
        self.onmessage = EO => {
          const kO = EO.data;
          switch (kO.type) {
            case "set-timeout": {
              const yO = setTimeout((() => {
                OO.delete(kO.timerId), self.postMessage({
                  type: "fire",
                  timerId: kO.timerId
                })
              }), kO.delay);
              OO.set(kO.timerId, yO)
            }
            break;
            case "set-interval": {
              const OO = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: kO.timerId
                })
              }), kO.delay);
              yO.set(kO.timerId, OO)
            }
            break;
            case "clear-timeout": {
              const yO = OO.get(kO.timerId);
              void 0 !== yO && (clearTimeout(yO), OO.delete(kO.timerId))
            }
            break;
            case "clear-interval": {
              const OO = yO.get(kO.timerId);
              void 0 !== OO && (clearInterval(OO), yO.delete(kO.timerId))
            }
          }
        }
      },
      Ty = () => {
        if (my) return my;
        const OO = `(${ly.toString()})();`,
          yO = URL.createObjectURL(new Blob([OO], {
            type: "text/javascript"
          }));
        return my = new Worker(yO), URL.revokeObjectURL(yO), my.onmessage = OO => {
          const yO = OO.data,
            EO = sy.get(yO.timerId);
          if (EO) return sy.delete(yO.timerId), void EO();
          const kO = oy.get(yO.timerId);
          kO && kO()
        }, my
      },
      uy = (OO, yO) => {
        if (iy()) return {
          id: setInterval(OO, yO)
        };
        const EO = jy++;
        return oy.set(EO, (() => {
          OO()
        })), Ty().postMessage({
          type: "set-interval",
          timerId: EO,
          delay: yO
        }), {
          id: EO
        }
      },
      qy = OO => {
        iy() ? clearInterval(OO.id) : (kO("number" === typeof OO.id), oy.delete(OO.id), Ty().postMessage({
          type: "clear-interval",
          timerId: OO.id
        }))
      },
      xy = OO => new Promise((yO => setTimeout(yO, OO))),
      Ny = OO => Array.isArray(OO) ? OO : [OO];
    class Iy {
      constructor() {
        this._listeners = new Map
      }
      on(OO, yO, EO) {
        this._listeners.has(OO) || this._listeners.set(OO, new Set);
        const kO = {
          bh: yO,
          once: EO?.once ?? !1
        };
        return this._listeners.get(OO).add(kO), () => {
          this._listeners.get(OO)?.delete(kO)
        }
      }
      _emit() {
        for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
        const [kO, LO] = yO, zO = this._listeners.get(kO);
        if (zO)
          for (const dO of zO) {
            try {
              dO.bh(LO)
            } catch (nO) {
              console.error(nO)
            }
            dO.once && zO.delete(dO)
          }
      }
    }
    const Yy = OO => null !== OO && "object" === typeof OO && Object.getPrototypeOf(OO) === Object.prototype && Object.values(OO).every((OO => "string" === typeof OO))
  },
  41855: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => TE,
      g: () => uE,
      h: () => lE,
      l: () => oE,
      p: () => xE
    });
    var kO = EO(41864),
      LO = EO(41873);
    var zO;
    ! function(OO) {
      OO[OO.FrameCount = 1] = "FrameCount", OO[OO.FileSize = 2] = "FileSize", OO[OO.Toc = 4] = "Toc"
    }(zO || (zO = {}));
    var nO = EO(41882),
      dO = EO(41848);
    class BO {
      constructor(OO, yO, EO, kO, LO) {
        this.bytes = OO, this.view = yO, this.offset = EO, this.start = kO, this.end = LO, this.bufferPos = kO - EO
      }
      static tempFromBytes(OO) {
        return new BO(OO, (0, dO.fd)(OO), 0, 0, OO.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(OO) {
        this.bufferPos = OO - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(OO) {
        this.bufferPos += OO
      }
      slice(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - OO;
        if (OO < this.start || OO + yO > this.end) throw new RangeError("Slicing outside of original slice.");
        return new BO(this.bytes, this.view, this.offset, OO, OO + yO)
      }
    }
    const HO = (OO, yO) => {
        if (OO.filePos < OO.start || OO.filePos + yO > OO.end) throw new RangeError(`Tried reading [${OO.filePos}, ${OO.filePos+yO}), but slice is [${OO.start}, ${OO.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      QO = (OO, yO) => {
        HO(OO, yO);
        const EO = OO.bytes.subarray(OO.bufferPos, OO.bufferPos + yO);
        return OO.bufferPos += yO, EO
      };
    var hO, VO;
    ! function(OO) {
      OO[OO.Unsynchronisation = 128] = "Unsynchronisation", OO[OO.ExtendedHeader = 64] = "ExtendedHeader", OO[OO.ExperimentalIndicator = 32] = "ExperimentalIndicator", OO[OO.Footer = 16] = "Footer"
    }(hO || (hO = {})),
    function(OO) {
      OO[OO.ISO_8859_1 = 0] = "ISO_8859_1", OO[OO.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", OO[OO.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", OO[OO.UTF_8 = 3] = "UTF_8"
    }(VO || (VO = {}));
    var tO = EO(41850);
    class gO {
      constructor(OO) {
        this.mutex = new dO.d, this.trackTimestampInfo = new WeakMap, this.output = OO
      }
      onTrackClose(OO) {}
      validateTimestamp(OO, yO, EO) {
        let kO = this.trackTimestampInfo.get(OO);
        if (kO) {
          if (EO && (kO.maxTimestampBeforeLastKeyPacket = kO.maxTimestamp), null !== kO.maxTimestampBeforeLastKeyPacket && yO < kO.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${yO}s, but largest timestamp is ${kO.maxTimestampBeforeLastKeyPacket}s.`);
          kO.maxTimestamp = Math.max(kO.maxTimestamp, yO)
        } else {
          if (!EO) throw new Error("First packet must be a key packet.");
          kO = {
            maxTimestamp: yO,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(OO, kO)
        }
      }
    }
    var wO = EO(41877),
      bO = EO(41871);
    var DO = EO(41895),
      UO = EO(41886);
    class RO {
      constructor(OO) {
        this.writer = OO, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(OO) {
        this.helperView.setUint32(0, OO, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(OO) {
        this.helperView.setUint32(0, Math.floor(OO / 2 ** 32), !1), this.helperView.setUint32(4, OO, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(OO) {
        for (let yO = 0; yO < OO.length; yO++) this.helperView.setUint8(yO % 8, OO.charCodeAt(yO)), yO % 8 === 7 && this.writer.write(this.helper);
        OO.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, OO.length % 8))
      }
      writeBox(OO) {
        if (this.offsets.set(OO, this.writer.getPos()), OO.contents && !OO.children) this.writeBoxHeader(OO, OO.size ?? OO.contents.byteLength + 8), this.writer.write(OO.contents);
        else {
          const yO = this.writer.getPos();
          if (this.writeBoxHeader(OO, 0), OO.contents && this.writer.write(OO.contents), OO.children)
            for (const LO of OO.children) LO && this.writeBox(LO);
          const EO = this.writer.getPos(),
            kO = OO.size ?? EO - yO;
          this.writer.seek(yO), this.writeBoxHeader(OO, kO), this.writer.seek(EO)
        }
      }
      writeBoxHeader(OO, yO) {
        this.writeU32(OO.largeSize ? 1 : yO), this.writeAscii(OO.type), OO.largeSize && this.writeU64(yO)
      }
      measureBoxHeader(OO) {
        return 8 + (OO.largeSize ? 8 : 0)
      }
      patchBox(OO) {
        const yO = this.offsets.get(OO);
        (0, dO.N)(void 0 !== yO);
        const EO = this.writer.getPos();
        this.writer.seek(yO), this.writeBox(OO), this.writer.seek(EO)
      }
      measureBox(OO) {
        if (OO.contents && !OO.children) {
          return this.measureBoxHeader(OO) + OO.contents.byteLength
        } {
          let yO = this.measureBoxHeader(OO);
          if (OO.contents && (yO += OO.contents.byteLength), OO.children)
            for (const EO of OO.children) EO && (yO += this.measureBox(EO));
          return yO
        }
      }
    }
    const KO = new Uint8Array(8),
      cO = new DataView(KO.buffer),
      FO = OO => [(OO % 256 + 256) % 256],
      fO = OO => (cO.setUint16(0, OO, !1), [KO[0], KO[1]]),
      GO = OO => (cO.setInt16(0, OO, !1), [KO[0], KO[1]]),
      ZO = OO => (cO.setUint32(0, OO, !1), [KO[1], KO[2], KO[3]]),
      vO = OO => (cO.setUint32(0, OO, !1), [KO[0], KO[1], KO[2], KO[3]]),
      JO = OO => (cO.setInt32(0, OO, !1), [KO[0], KO[1], KO[2], KO[3]]),
      pO = OO => (cO.setUint32(0, Math.floor(OO / 2 ** 32), !1), cO.setUint32(4, OO, !1), [KO[0], KO[1], KO[2], KO[3], KO[4], KO[5], KO[6], KO[7]]),
      mO = OO => (cO.setInt32(0, Math.floor(OO / 2 ** 32), !1), cO.setUint32(4, OO, !1), [KO[0], KO[1], KO[2], KO[3], KO[4], KO[5], KO[6], KO[7]]),
      jO = OO => (cO.setInt16(0, 256 * OO, !1), [KO[0], KO[1]]),
      sO = OO => (cO.setInt32(0, 65536 * OO, !1), [KO[0], KO[1], KO[2], KO[3]]),
      oO = OO => (cO.setInt32(0, 2 ** 30 * OO, !1), [KO[0], KO[1], KO[2], KO[3]]),
      iO = (OO, yO) => {
        const EO = [];
        let kO = OO;
        do {
          let OO = 127 & kO;
          kO >>= 7, EO.length > 0 && (OO |= 128), EO.push(OO), void 0 !== yO && yO--
        } while (kO > 0 || yO);
        return EO.reverse()
      },
      lO = function(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const EO = Array(OO.length).fill(null).map(((yO, EO) => OO.charCodeAt(EO)));
        return yO && EO.push(0), EO
      },
      TO = OO => [sO(OO[0]), sO(OO[1]), oO(OO[2]), sO(OO[3]), sO(OO[4]), oO(OO[5]), sO(OO[6]), sO(OO[7]), oO(OO[8])],
      uO = (OO, yO, EO) => ({
        type: OO,
        contents: yO && new Uint8Array(yO.flat(10)),
        children: EO
      }),
      qO = (OO, yO, EO, kO, LO) => uO(OO, [FO(yO), ZO(EO), kO ?? []], LO),
      xO = () => uO("styp", [lO("iso5"), vO(0), lO("iso5"), lO("iso6"), lO("mp41"), lO("cmfc"), lO("dash")]),
      NO = (OO, yO) => {
        const EO = Math.max(0, OO.minWrittenTimestamp);
        let kO = Math.max(0, OO.maxWrittenEndTimestamp - EO);
        return Number.isFinite(kO) || (kO = 0), qO("sidx", 1, 0, [vO(1), vO(QE), pO(VE(EO, QE)), pO(0), fO(0), fO(1), vO(2147483647 & yO), vO(VE(kO, QE)), vO(0)])
      },
      IO = OO => ({
        type: "mdat",
        largeSize: OO
      }),
      YO = OO => uO("moov", void 0, [XO(OO.creationTime, OO.trackDatas), ...OO.trackDatas.map((yO => aO(yO, OO.creationTime))), OO.isFragmented ? jy(OO.trackDatas) : null, Cy(OO)]),
      XO = (OO, yO) => {
        const EO = Math.max(0, ...yO.map((OO => Math.max(0, VE(tE(OO), QE) + VE(OO.startTimestampOffset ?? 0, QE))))),
          kO = Math.max(0, ...yO.map((OO => OO.track.id))) + 1,
          LO = !(0, dO.Sb)(OO) || !(0, dO.Sb)(EO),
          zO = LO ? pO : vO;
        return qO("mvhd", +LO, 0, [zO(OO), zO(OO), vO(QE), zO(EO), sO(1), jO(1), Array(10).fill(0), TO(dO.p), Array(24).fill(0), vO(kO)])
      },
      aO = (OO, yO) => {
        const EO = hE(OO),
          kO = null !== OO.startTimestampOffset && 0 !== OO.startTimestampOffset;
        return uO("trak", void 0, [CO(OO, yO), kO ? PO(OO) : null, rO(OO, yO), void 0 !== EO.name ? uO("udta", void 0, [uO("name", [...dO.$c.encode(EO.name)])]) : null])
      },
      CO = (OO, yO) => {
        const EO = Math.max(0, VE(tE(OO), QE) + VE(OO.startTimestampOffset ?? 0, QE)),
          kO = !(0, dO.Sb)(yO) || !(0, dO.Sb)(EO),
          LO = kO ? pO : vO;
        let zO;
        if ("video" === OO.type && OO.track.metadata.transformationMatrix) zO = OO.track.metadata.transformationMatrix;
        else if ("video" === OO.type) {
          const {
            rotation: yO,
            flip: EO
          } = OO.track.metadata, kO = (0, dO.lc)((0, dO.Cc)(yO ?? 0), (0, dO.Kc)(EO ? -1 : 1, 1));
          zO = (0, dO.W)(kO, OO.info.width, OO.info.height)
        } else zO = dO.p;
        let nO = 2;
        !1 !== OO.track.metadata.disposition?.default && (nO |= 1);
        const BO = "video" === OO.type ? 0 : "audio" === OO.type ? 1 : "subtitle" === OO.type ? 2 : (0, dO.M)(OO);
        return qO("tkhd", +kO, nO, [LO(yO), LO(yO), vO(OO.track.id), vO(0), LO(EO), Array(8).fill(0), fO(0), fO(BO), jO("audio" === OO.type ? 1 : 0), fO(0), TO(zO), sO("video" === OO.type ? OO.info.width : 0), sO("video" === OO.type ? OO.info.height : 0)])
      },
      PO = OO => {
        const yO = OO.startTimestampOffset;
        if ((0, dO.N)(null !== yO), yO > 0) {
          const EO = VE(yO, QE),
            kO = VE(tE(OO), QE),
            LO = !(0, dO.Sb)(EO) || !(0, dO.Sb)(kO),
            zO = LO ? pO : vO,
            nO = LO ? mO : JO;
          return uO("edts", void 0, [qO("elst", LO ? 1 : 0, 0, [vO(2), zO(EO), nO(-1), sO(1), zO(kO), nO(0), sO(1)])])
        } {
          const EO = VE(-yO, OO.timescale),
            kO = Math.max(0, VE(tE(OO), QE) + VE(yO, QE)),
            LO = !(0, dO.Fb)(EO) || !(0, dO.Sb)(kO),
            zO = LO ? pO : vO,
            nO = LO ? mO : JO;
          return uO("edts", void 0, [qO("elst", LO ? 1 : 0, 0, [vO(1), zO(kO), nO(EO), sO(1)])])
        }
      },
      rO = (OO, yO) => uO("mdia", void 0, [WO(OO, yO), SO(!0, AO[OO.type], eO[OO.type]), MO(OO)]),
      WO = (OO, yO) => {
        const EO = VE(tE(OO), OO.timescale),
          kO = !(0, dO.Sb)(yO) || !(0, dO.Sb)(EO),
          LO = kO ? pO : vO;
        return qO("mdhd", +kO, 0, [LO(yO), LO(yO), vO(OO.timescale), LO(EO), fO(nE(OO.track.metadata.languageCode ?? dO.H)), fO(0)])
      },
      AO = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      eO = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      SO = function(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return qO("hdlr", 0, 0, [OO ? lO("mhlr") : vO(0), lO(yO), lO(kO), vO(0), vO(0), lO(EO, !0)])
      },
      MO = OO => uO("minf", void 0, [Oy[OO.type](), yy(), Ly(OO)]),
      Oy = {
        video: () => qO("vmhd", 0, 1, [fO(0), fO(0), fO(0), fO(0)]),
        audio: () => qO("smhd", 0, 0, [fO(0), fO(0)]),
        subtitle: () => qO("nmhd", 0, 0)
      },
      yy = () => uO("dinf", void 0, [Ey()]),
      Ey = () => qO("dref", 0, 0, [vO(1)], [ky()]),
      ky = () => qO("url ", 0, 1),
      Ly = OO => {
        const yO = OO.compositionTimeOffsetTable.length > 1 || OO.compositionTimeOffsetTable.some((OO => 0 !== OO.sampleCompositionTimeOffset));
        return uO("stbl", void 0, [zy(OO), fy(OO), yO ? py(OO) : null, yO ? my(OO) : null, Zy(OO), vy(OO), Jy(OO), Gy(OO)])
      },
      zy = OO => {
        let yO;
        if ("video" === OO.type) yO = ny(OE(OO.track.source._codec, OO.info.decoderConfig.codec), OO);
        else if ("audio" === OO.type) {
          const EO = EE(OO.track.source._codec, OO.info.decoderConfig.codec, OO.muxer.isQuickTime);
          (0, dO.N)(EO), yO = hy(EO, OO)
        } else "subtitle" === OO.type && (yO = Fy(LE[OO.track.source._codec], OO));
        return (0, dO.N)(yO), qO("stsd", 0, 0, [vO(1)], [yO])
      },
      ny = (OO, yO) => uO(OO, [Array(6).fill(0), fO(1), fO(0), fO(0), Array(12).fill(0), fO(yO.info.width), fO(yO.info.height), vO(4718592), vO(4718592), vO(0), fO(1), FO(UO.c.length), lO(UO.c), Array(31 - UO.c.length).fill(0), fO(yO.info.hasAlphaChannel ? 32 : 24), GO(65535)], [yE[yO.track.source._codec]?.(yO) ?? null, By(yO), (0, dO.db)(yO.info.decoderConfig.colorSpace) ? null : Hy(yO), dy(yO)]),
      dy = OO => 0 === OO.avgBitrate && 0 === OO.maxBitrate ? null : uO("btrt", [vO(0), vO(OO.maxBitrate), vO(OO.avgBitrate)]),
      By = OO => OO.info.pixelAspectRatio.num === OO.info.pixelAspectRatio.den ? null : uO("pasp", [vO(OO.info.pixelAspectRatio.num), vO(OO.info.pixelAspectRatio.den)]),
      Hy = OO => {
        const yO = OO.info.decoderConfig.colorSpace;
        return uO("colr", [lO(OO.muxer.isQuickTime ? "nclc" : "nclx"), fO(null != yO?.primaries ? dO.h[yO.primaries] : 2), fO(null != yO?.transfer ? dO.C[yO.transfer] : 2), fO(null != yO?.matrix ? dO.t[yO.matrix] : 2), OO.muxer.isQuickTime ? [] : FO((yO?.fullRange ? 1 : 0) << 7)])
      },
      Qy = OO => {
        if (!OO.info.decoderConfig) return null;
        const yO = OO.info.decoderConfig,
          EO = yO.codec.split("."),
          kO = Number(EO[1]),
          LO = Number(EO[2]),
          zO = (Number(EO[3]) << 4) + ((EO[4] ? Number(EO[4]) : 1) << 1) + (EO[8] ? Number(EO[8]) : Number(yO.colorSpace?.fullRange ?? 0)),
          nO = EO[5] ? Number(EO[5]) : yO.colorSpace?.primaries ? dO.h[yO.colorSpace.primaries] : 1,
          BO = EO[6] ? Number(EO[6]) : yO.colorSpace?.transfer ? dO.C[yO.colorSpace.transfer] : 1,
          HO = EO[7] ? Number(EO[7]) : yO.colorSpace?.matrix ? dO.t[yO.colorSpace.matrix] : 1;
        return qO("vpcC", 1, 0, [FO(kO), FO(LO), FO(zO), FO(nO), FO(BO), FO(HO), fO(0)])
      },
      hy = (OO, yO) => {
        let EO, kO = 0,
          zO = 16;
        const nO = LO.p.includes(yO.track.source._codec);
        if (nO) {
          const OO = yO.track.source._codec,
            {
              sampleSize: EO
            } = (0, LO.V)(OO);
          zO = 8 * EO, zO > 16 && (kO = 1)
        }
        if (yO.muxer.isQuickTime && (kO = 1), 0 === kO) EO = [Array(6).fill(0), fO(1), fO(kO), fO(0), vO(0), fO(yO.info.numberOfChannels), fO(zO), fO(0), fO(0), fO(yO.info.sampleRate < 65536 ? yO.info.sampleRate : 0), fO(0)];
        else {
          const OO = nO ? 0 : -2;
          EO = [Array(6).fill(0), fO(1), fO(kO), fO(0), vO(0), fO(yO.info.numberOfChannels), fO(Math.min(zO, 16)), GO(OO), fO(0), fO(yO.info.sampleRate < 65536 ? yO.info.sampleRate : 0), fO(0), nO ? [vO(1), vO(zO / 8), vO(yO.info.numberOfChannels * zO / 8)] : [vO(0), vO(0), vO(0)], vO(2)]
        }
        return uO(OO, EO, [kE(yO.track.source._codec, yO.muxer.isQuickTime)?.(yO) ?? null, dy(yO)])
      },
      Vy = OO => {
        let yO;
        switch (OO.track.source._codec) {
          case "aac":
            yO = 64;
            break;
          case "mp3":
            yO = 107;
            break;
          case "vorbis":
            yO = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${OO.track.source._codec}`)
        }
        let EO = [...FO(yO), ...FO(21), ...ZO(0), ...vO(OO.maxBitrate), ...vO(OO.avgBitrate)];
        if (OO.info.decoderConfig.description) {
          const yO = (0, dO.gd)(OO.info.decoderConfig.description);
          EO = [...EO, ...FO(5), ...iO(yO.byteLength), ...yO]
        }
        return EO = [...fO(1), ...FO(0), ...FO(4), ...iO(EO.length), ...EO, ...FO(6), ...FO(1), ...FO(2)], EO = [...FO(3), ...iO(EO.length), ...EO], qO("esds", 0, 0, EO)
      },
      ty = OO => uO("wave", void 0, [gy(OO), wy(OO), uO("\0\0\0\0")]),
      gy = OO => uO("frma", [lO(EE(OO.track.source._codec, OO.info.decoderConfig.codec, OO.muxer.isQuickTime))]),
      wy = OO => {
        const {
          littleEndian: yO
        } = (0, LO.V)(OO.track.source._codec);
        return uO("enda", [fO(+yO)])
      },
      by = OO => {
        let yO = OO.info.numberOfChannels,
          EO = 3840,
          kO = OO.info.sampleRate,
          LO = 0,
          zO = 0,
          nO = new Uint8Array(0);
        const BO = OO.info.decoderConfig?.description;
        if (BO) {
          (0, dO.N)(BO.byteLength >= 18);
          const OO = (0, dO.gd)(BO),
            HO = (0, wO.lb)(OO);
          yO = HO.outputChannelCount, EO = HO.preSkip, kO = HO.inputSampleRate, LO = HO.outputGain, zO = HO.channelMappingFamily, HO.channelMappingTable && (nO = HO.channelMappingTable)
        }
        return uO("dOps", [FO(0), FO(yO), fO(EO), vO(kO), GO(LO), FO(zO), ...nO])
      },
      Dy = OO => {
        const yO = OO.info.decoderConfig?.description;
        (0, dO.N)(yO);
        const EO = (0, dO.gd)(yO);
        return qO("dfLa", 0, 0, [...EO.subarray(4)])
      },
      Uy = OO => {
        const {
          littleEndian: yO,
          sampleSize: EO
        } = (0, LO.V)(OO.track.source._codec);
        return qO("pcmC", 0, 0, [FO(+yO), FO(8 * EO)])
      },
      Ry = OO => {
        (0, dO.N)(OO.info.primingPacket);
        const yO = (0, wO.eb)(OO.info.primingPacket.data);
        if (!yO) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const EO = new Uint8Array(3),
          kO = new bO.e(EO);
        return kO.writeBits(2, yO.fscod), kO.writeBits(5, yO.bsid), kO.writeBits(3, yO.bsmod), kO.writeBits(3, yO.acmod), kO.writeBits(1, yO.lfeon), kO.writeBits(5, yO.bitRateCode), kO.writeBits(5, 0), uO("dac3", [...EO])
      },
      Ky = OO => {
        (0, dO.N)(OO.info.primingPacket);
        const yO = (0, wO.jb)(OO.info.primingPacket.data);
        if (!yO) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let EO = 16;
        for (const nO of yO.substreams) EO += 23, nO.numDepSub > 0 ? EO += 9 : EO += 1;
        const kO = Math.ceil(EO / 8),
          LO = new Uint8Array(kO),
          zO = new bO.e(LO);
        zO.writeBits(13, yO.dataRate), zO.writeBits(3, yO.substreams.length - 1);
        for (const nO of yO.substreams) zO.writeBits(2, nO.fscod), zO.writeBits(5, nO.bsid), zO.writeBits(1, 0), zO.writeBits(1, 0), zO.writeBits(3, nO.bsmod), zO.writeBits(3, nO.acmod), zO.writeBits(1, nO.lfeon), zO.writeBits(3, 0), zO.writeBits(4, nO.numDepSub), nO.numDepSub > 0 ? zO.writeBits(9, nO.chanLoc) : zO.writeBits(1, 0);
        return uO("dec3", [...LO])
      },
      cy = OO => {
        (0, dO.N)(OO.info.primingPacket);
        const yO = (0, wO.ib)(OO.info.primingPacket.data);
        if (!yO) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return uO("ddts", [...(0, wO.t)(yO)])
      },
      Fy = (OO, yO) => uO(OO, [Array(6).fill(0), fO(1)], [zE[yO.track.source._codec](yO), dy(yO)]),
      fy = OO => qO("stts", 0, 0, [vO(OO.timeToSampleTable.length), OO.timeToSampleTable.map((OO => [vO(OO.sampleCount), vO(OO.sampleDelta)]))]),
      Gy = OO => {
        if (OO.samples.every((OO => "key" === OO.type))) return null;
        const yO = [...OO.samples.entries()].filter((OO => {
          let [, yO] = OO;
          return "key" === yO.type
        }));
        return qO("stss", 0, 0, [vO(yO.length), yO.map((OO => {
          let [yO] = OO;
          return vO(yO + 1)
        }))])
      },
      Zy = OO => qO("stsc", 0, 0, [vO(OO.compactlyCodedChunkTable.length), OO.compactlyCodedChunkTable.map((OO => [vO(OO.firstChunk), vO(OO.samplesPerChunk), vO(1)]))]),
      vy = OO => {
        if ("audio" === OO.type && OO.info.requiresPcmTransformation) {
          const {
            sampleSize: yO
          } = (0, LO.V)(OO.track.source._codec);
          return qO("stsz", 0, 0, [vO(yO * OO.info.numberOfChannels), vO(OO.samples.reduce(((yO, EO) => yO + VE(EO.duration, OO.timescale)), 0))])
        }
        return qO("stsz", 0, 0, [vO(0), vO(OO.samples.length), OO.samples.map((OO => vO(OO.size)))])
      },
      Jy = OO => OO.finalizedChunks.length > 0 && (0, dO.dc)(OO.finalizedChunks).offset >= 2 ** 32 ? qO("co64", 0, 0, [vO(OO.finalizedChunks.length), OO.finalizedChunks.map((OO => pO(OO.offset)))]) : qO("stco", 0, 0, [vO(OO.finalizedChunks.length), OO.finalizedChunks.map((OO => vO(OO.offset)))]),
      py = OO => qO("ctts", 1, 0, [vO(OO.compositionTimeOffsetTable.length), OO.compositionTimeOffsetTable.map((OO => [vO(OO.sampleCount), JO(OO.sampleCompositionTimeOffset)]))]),
      my = OO => {
        let yO = 1 / 0,
          EO = -1 / 0,
          kO = 1 / 0,
          LO = -1 / 0;
        (0, dO.N)(OO.compositionTimeOffsetTable.length > 0), (0, dO.N)(OO.samples.length > 0);
        for (let nO = 0; nO < OO.compositionTimeOffsetTable.length; nO++) {
          const kO = OO.compositionTimeOffsetTable[nO];
          yO = Math.min(yO, kO.sampleCompositionTimeOffset), EO = Math.max(EO, kO.sampleCompositionTimeOffset)
        }
        for (let nO = 0; nO < OO.samples.length; nO++) {
          const yO = OO.samples[nO];
          kO = Math.min(kO, VE(yO.timestamp, OO.timescale)), LO = Math.max(LO, VE(yO.timestamp + yO.duration, OO.timescale))
        }
        const zO = Math.max(-yO, 0);
        return LO >= 2 ** 31 ? null : qO("cslg", 0, 0, [JO(zO), JO(yO), JO(EO), JO(kO), JO(LO)])
      },
      jy = OO => uO("mvex", void 0, OO.map(sy)),
      sy = OO => qO("trex", 0, 0, [vO(OO.track.id), vO(1), vO(0), vO(0), vO(0)]),
      oy = (OO, yO) => uO("moof", void 0, [iy(OO), ...yO.map(Ty)]),
      iy = OO => qO("mfhd", 0, 0, [vO(OO)]),
      ly = OO => {
        let yO = 0,
          EO = 0;
        const kO = "delta" === OO.type;
        return EO |= +kO, yO |= kO ? 1 : 2, yO << 24 | EO << 16
      },
      Ty = OO => uO("traf", void 0, [uy(OO), qy(OO), xy(OO)]),
      uy = OO => {
        (0, dO.N)(OO.currentChunk);
        let yO = 0;
        yO |= 8, yO |= 16, yO |= 32, yO |= 131072;
        const EO = OO.currentChunk.samples[1] ?? OO.currentChunk.samples[0],
          kO = {
            duration: EO.timescaleUnitsToNextSample,
            size: EO.size,
            flags: ly(EO)
          };
        return qO("tfhd", 0, 131128, [vO(OO.track.id), vO(kO.duration), vO(kO.size), vO(kO.flags)])
      },
      qy = OO => ((0, dO.N)(OO.currentChunk), qO("tfdt", 1, 0, [pO(VE(OO.currentChunk.startTimestamp, OO.timescale))])),
      xy = OO => {
        (0, dO.N)(OO.currentChunk);
        const yO = OO.currentChunk.samples.map((OO => OO.timescaleUnitsToNextSample)),
          EO = OO.currentChunk.samples.map((OO => OO.size)),
          kO = OO.currentChunk.samples.map(ly),
          LO = OO.currentChunk.samples.map((yO => VE(yO.timestamp - yO.decodeTimestamp, OO.timescale))),
          zO = new Set(yO),
          nO = new Set(EO),
          BO = new Set(kO),
          HO = new Set(LO),
          QO = 2 === BO.size && kO[0] !== kO[1],
          hO = zO.size > 1,
          VO = nO.size > 1,
          tO = !QO && BO.size > 1,
          gO = HO.size > 1 || [...HO].some((OO => 0 !== OO));
        let wO = 0;
        return wO |= 1, wO |= 4 * +QO, wO |= 256 * +hO, wO |= 512 * +VO, wO |= 1024 * +tO, wO |= 2048 * +gO, qO("trun", 1, wO, [vO(OO.currentChunk.samples.length), vO(OO.currentChunk.offset - OO.currentChunk.moofOffset || 0), QO ? vO(kO[0]) : [], OO.currentChunk.samples.map(((OO, zO) => [hO ? vO(yO[zO]) : [], VO ? vO(EO[zO]) : [], tO ? vO(kO[zO]) : [], gO ? JO(LO[zO]) : []]))])
      },
      Ny = OO => qO("tfra", 1, 0, [vO(OO.track.id), vO(63), vO(OO.finalizedChunks.length), OO.finalizedChunks.map((yO => [pO(VE(yO.samples[0].timestamp, OO.timescale)), pO(yO.moofOffset), vO(yO.trafIndex + 1), vO(1), vO(1)]))]),
      Iy = () => qO("mfro", 0, 0, [vO(0)]),
      Yy = () => uO("vtte"),
      Xy = (OO, yO, EO, kO, LO) => uO("vttc", void 0, [null !== LO ? uO("vsid", [JO(LO)]) : null, null !== EO ? uO("iden", [...dO.$c.encode(EO)]) : null, null !== yO ? uO("ctim", [...dO.$c.encode((0, DO.h)(yO))]) : null, null !== kO ? uO("sttg", [...dO.$c.encode(kO)]) : null, uO("payl", [...dO.$c.encode(OO)])]),
      ay = OO => uO("vtta", [...dO.$c.encode(OO)]),
      Cy = OO => {
        const yO = [],
          EO = OO.format._options.metadataFormat ?? "auto",
          kO = OO.output._metadataTags;
        if ("mdir" === EO || "auto" === EO && !OO.isQuickTime) {
          const OO = ey(kO);
          OO && yO.push(OO)
        } else if ("mdta" === EO) {
          const OO = Sy(kO);
          OO && yO.push(OO)
        } else("udta" === EO || "auto" === EO && OO.isQuickTime) && Py(yO, OO.output._metadataTags);
        return 0 === yO.length ? null : uO("udta", void 0, yO)
      },
      Py = (OO, yO) => {
        for (const {
            key: EO,
            value: kO
          }
          of(0, dO.$b)(yO)) switch (EO) {
          case "title":
            OO.push(ry("\xa9nam", kO));
            break;
          case "description":
            OO.push(ry("\xa9des", kO));
            break;
          case "artist":
            OO.push(ry("\xa9ART", kO));
            break;
          case "album":
            OO.push(ry("\xa9alb", kO));
            break;
          case "albumArtist":
            OO.push(ry("albr", kO));
            break;
          case "genre":
            OO.push(ry("\xa9gen", kO));
            break;
          case "date":
            OO.push(ry("\xa9day", kO.toISOString().slice(0, 10)));
            break;
          case "comment":
            OO.push(ry("\xa9cmt", kO));
            break;
          case "lyrics":
            OO.push(ry("\xa9lyr", kO));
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
            (0, dO.M)(EO)
        }
        if (yO.raw)
          for (const EO in yO.raw) {
            const kO = yO.raw[EO];
            null == kO || 4 !== EO.length || OO.some((OO => OO.type === EO)) || ("string" === typeof kO ? OO.push(ry(EO, kO)) : kO instanceof Uint8Array && OO.push(uO(EO, Array.from(kO))))
          }
      },
      ry = (OO, yO) => {
        const EO = dO.$c.encode(yO);
        return uO(OO, [fO(EO.length), fO(nE("und")), Array.from(EO)])
      },
      Wy = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      Ay = (OO, yO) => {
        const EO = [];
        for (const {
            key: kO,
            value: LO
          }
          of(0, dO.$b)(OO)) switch (kO) {
          case "title":
            EO.push({
              key: yO ? "title" : "\xa9nam",
              value: My(LO)
            });
            break;
          case "description":
            EO.push({
              key: yO ? "description" : "\xa9des",
              value: My(LO)
            });
            break;
          case "artist":
            EO.push({
              key: yO ? "artist" : "\xa9ART",
              value: My(LO)
            });
            break;
          case "album":
            EO.push({
              key: yO ? "album" : "\xa9alb",
              value: My(LO)
            });
            break;
          case "albumArtist":
            EO.push({
              key: yO ? "album_artist" : "aART",
              value: My(LO)
            });
            break;
          case "comment":
            EO.push({
              key: yO ? "comment" : "\xa9cmt",
              value: My(LO)
            });
            break;
          case "genre":
            EO.push({
              key: yO ? "genre" : "\xa9gen",
              value: My(LO)
            });
            break;
          case "beatsPerMinute":
            yO || EO.push({
              key: "tmpo",
              value: uO("data", [vO(21), vO(0), fO(LO)])
            });
            break;
          case "lyrics":
            EO.push({
              key: yO ? "lyrics" : "\xa9lyr",
              value: My(LO)
            });
            break;
          case "date":
            EO.push({
              key: yO ? "date" : "\xa9day",
              value: My(LO.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const OO of LO) "coverFront" === OO.kind && EO.push({
              key: "covr",
              value: uO("data", [vO(Wy[OO.mimeType] ?? 0), vO(0), Array.from(OO.data)])
            });
            break;
          case "trackNumber":
            if (yO) {
              const yO = void 0 !== OO.tracksTotal ? `${LO}/${OO.tracksTotal}` : LO.toString();
              EO.push({
                key: "track",
                value: My(yO)
              })
            } else EO.push({
              key: "trkn",
              value: uO("data", [vO(0), vO(0), fO(0), fO(LO), fO(OO.tracksTotal ?? 0), fO(0)])
            });
            break;
          case "discNumber":
            yO || EO.push({
              key: "disc",
              value: uO("data", [vO(0), vO(0), fO(0), fO(LO), fO(OO.discsTotal ?? 0), fO(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, dO.M)(kO)
        }
        if (OO.raw)
          for (const kO in OO.raw) {
            const LO = OO.raw[kO];
            null == LO || !yO && 4 !== kO.length || EO.some((OO => OO.key === kO)) || ("string" === typeof LO ? EO.push({
              key: kO,
              value: My(LO)
            }) : LO instanceof Uint8Array ? EO.push({
              key: kO,
              value: uO("data", [vO(0), vO(0), Array.from(LO)])
            }) : LO instanceof tO.f && EO.push({
              key: kO,
              value: uO("data", [vO(Wy[LO.mimeType] ?? 0), vO(0), Array.from(LO.data)])
            }))
          }
        return EO
      },
      ey = OO => {
        const yO = Ay(OO, !1);
        return 0 === yO.length ? null : qO("meta", 0, 0, void 0, [SO(!1, "mdir", "", "appl"), uO("ilst", void 0, yO.map((OO => uO(OO.key, void 0, [OO.value]))))])
      },
      Sy = OO => {
        const yO = Ay(OO, !0);
        return 0 === yO.length ? null : uO("meta", void 0, [SO(!1, "mdta", ""), qO("keys", 0, 0, [vO(yO.length)], yO.map((OO => uO("mdta", [...dO.$c.encode(OO.key)])))), uO("ilst", void 0, yO.map(((OO, yO) => {
          const EO = String.fromCharCode(...vO(yO + 1));
          return uO(EO, void 0, [OO.value])
        })))])
      },
      My = OO => uO("data", [vO(1), vO(0), ...dO.$c.encode(OO)]),
      OE = (OO, yO) => {
        switch (OO) {
          case "avc":
            return yO.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return yO
        }
      },
      yE = {
        avc: OO => OO.info.decoderConfig && uO("avcC", [...(0, dO.gd)(OO.info.decoderConfig.description)]),
        hevc: OO => OO.info.decoderConfig && uO("hvcC", [...(0, dO.gd)(OO.info.decoderConfig.description)]),
        vp8: Qy,
        vp9: Qy,
        av1: OO => uO("av1C", (0, LO.L)(OO.info.decoderConfig.codec)),
        prores: null
      },
      EE = (OO, yO, EO) => {
        switch (OO) {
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
            return yO
        }
        if (EO) switch (OO) {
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
        } else switch (OO) {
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
      kE = (OO, yO) => {
        switch (OO) {
          case "aac":
          case "mp3":
          case "vorbis":
            return Vy;
          case "opus":
            return by;
          case "flac":
            return Dy;
          case "ac3":
            return Ry;
          case "eac3":
            return Ky;
          case "dts":
            return cy
        }
        if (yO) switch (OO) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return ty
        } else switch (OO) {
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
            return Uy
        }
        return null
      },
      LE = {
        webvtt: "wvtt"
      },
      zE = {
        webvtt: OO => uO("vttC", [...dO.$c.encode(OO.info.config.description)])
      },
      nE = OO => {
        (0, dO.N)(3 === OO.length);
        let yO = 0;
        for (let EO = 0; EO < 3; EO++) yO <<= 5, yO += OO.charCodeAt(EO) - 96;
        return yO
      };
    var dE = EO(41898),
      BE = EO(41906);
    const HE = OO => {
        const yO = OO.filePos,
          EO = QO(OO, 9),
          kO = new bO.e(EO);
        if (4095 !== kO.readBits(12)) return null;
        kO.skipBits(1);
        if (0 !== kO.readBits(2)) return null;
        const LO = kO.readBits(1),
          zO = kO.readBits(2) + 1,
          nO = kO.readBits(4);
        if (15 === nO) return null;
        kO.skipBits(1);
        const dO = kO.readBits(3);
        if (0 === dO) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        kO.skipBits(1), kO.skipBits(1), kO.skipBits(1), kO.skipBits(1);
        const BO = kO.readBits(13);
        kO.skipBits(11);
        const HO = kO.readBits(2) + 1;
        if (1 !== HO) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let hO = null;
        return 1 === LO ? OO.filePos -= 2 : hO = kO.readBits(16), {
          objectType: zO,
          samplingFrequencyIndex: nO,
          channelConfiguration: dO,
          frameLength: BO,
          numberOfAacFrames: HO,
          crcCheck: hO,
          startPos: yO
        }
      },
      QE = 57600,
      hE = OO => {
        const yO = {},
          EO = OO.track;
        return void 0 !== EO.metadata.name && (yO.name = EO.metadata.name), yO
      },
      VE = function(OO, yO) {
        const EO = OO * yO;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(EO) : EO
      },
      tE = OO => {
        if (0 === OO.samples.length) return 0;
        let yO = 1 / 0,
          EO = -1 / 0;
        for (let kO = 0; kO < OO.samples.length; kO++) {
          const LO = OO.samples[kO];
          LO.timestamp < yO && (yO = LO.timestamp), LO.timestamp + LO.duration > EO && (EO = LO.timestamp + LO.duration)
        }
        return yO === 1 / 0 ? 0 : EO - yO
      };
    class gE extends gO {
      constructor(OO, yO) {
        super(OO), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new BE.d, this.auxWriter = new dE.d(this.auxTarget, !1), this.auxBoxWriter = new RO(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, dO.uc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = yO, this.formatOptions = {
          ...yO._options
        }, this.isQuickTime = yO instanceof uE, this.isCmaf = yO instanceof TE, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (yO instanceof TE ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const OO = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((OO => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : OO instanceof BE.d)), this.boxWriter = new RO(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof BE.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const OO = await this.output._getInitTarget(),
            yO = new dE.d(OO, !0);
          yO.start(), this.initWriter = yO, this.initBoxWriter = new RO(yO)
        }
        const yO = this.output.tracks.some((OO => OO.isVideoTrack() && "avc" === OO.source._codec));
        {
          const OO = this.initBoxWriter ?? this.boxWriter;
          if ((0, dO.N)(OO), this.formatOptions.onFtyp && OO.writer.startTrackingWrites(), OO.writeBox((OO => {
              const yO = 512;
              return OO.isQuickTime ? uO("ftyp", [lO("qt  "), vO(yO), lO("qt  ")]) : OO.fragmented ? OO.cmaf ? uO("ftyp", [lO("iso5"), vO(yO), lO("iso5"), lO("iso6"), lO("mp41"), lO("cmfc"), lO("dash")]) : uO("ftyp", [lO("iso5"), vO(yO), lO("iso5"), lO("iso6"), lO("mp41")]) : uO("ftyp", [lO("isom"), vO(yO), lO("isom"), OO.holdsAvc ? lO("avc1") : [], lO("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: yO,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: yO,
              start: EO
            } = OO.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(yO, EO)
          }
          this.ftypSize = OO.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const EO of this.output.tracks)
            if (void 0 === EO.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, dO.N)(this.writer), (0, dO.N)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = IO(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const EO of this.output.tracks) EO.isVideoTrack() && EO.metadata.decoderConfig ? this.getVideoTrackData(EO, EO.metadata.primingPacket ?? null, {
          decoderConfig: EO.metadata.decoderConfig
        }) : EO.isAudioTrack() && EO.metadata.decoderConfig && this.getAudioTrackData(EO, EO.metadata.primingPacket ?? null, {
          decoderConfig: EO.metadata.decoderConfig
        });
        OO()
      }
      allTracksAreKnown() {
        for (const OO of this.output.tracks)
          if (!OO.source._closed && !this.trackDatas.some((yO => yO.track === OO))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const OO = this.trackDatas.map((OO => {
          if ("video" === OO.type) return OO.info.decoderConfig.codec;
          if ("audio" === OO.type) return OO.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [OO.track.source._codec]
        }));
        return (OO => {
          let yO = (OO.hasVideo ? "video/" : OO.hasAudio ? "audio/" : "application/") + (OO.isQuickTime ? "quicktime" : "mp4");
          OO.codecStrings.length > 0 && (yO += `; codecs="${[...new Set(OO.codecStrings)].join(", ")}"`);
          return yO
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((OO => "video" === OO.type)),
          hasAudio: this.trackDatas.some((OO => "audio" === OO.type)),
          codecStrings: OO
        })
      }
      getVideoTrackData(OO, yO, EO) {
        const kO = this.trackDatas.find((yO => yO.track === OO));
        if (kO) return kO;
        (0, LO.ab)(EO, OO.source._codec), (0, dO.N)(EO), (0, dO.N)(EO.decoderConfig);
        const zO = {
          ...EO.decoderConfig
        };
        (0, dO.N)(void 0 !== zO.codedWidth), (0, dO.N)(void 0 !== zO.codedHeight);
        let nO = !1;
        if ("avc" !== OO.source._codec || zO.description) {
          if ("hevc" === OO.source._codec && !zO.description) {
            if (!yO) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const OO = (0, wO.M)(yO.data);
            if (!OO) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            zO.description = (0, wO.wb)(OO), nO = !0
          }
        } else {
          if (!yO) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const OO = (0, wO.H)(yO.data);
          if (!OO) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          zO.description = (0, wO.tb)(OO), nO = !0
        }
        const BO = (0, dO.gb)(1 / (OO.metadata.frameRate ?? QE), 1e6).den,
          HO = zO.displayAspectWidth,
          QO = zO.displayAspectHeight,
          hO = void 0 === HO || void 0 === QO ? {
            num: 1,
            den: 1
          } : (0, dO.Xc)({
            num: HO * zO.codedHeight,
            den: QO * zO.codedWidth
          }),
          VO = "ap4h" === zO.codec || "ap4x" === zO.codec,
          tO = {
            muxer: this,
            track: OO,
            type: "video",
            info: {
              width: zO.codedWidth,
              height: zO.codedHeight,
              pixelAspectRatio: hO,
              decoderConfig: zO,
              requiresAnnexBTransformation: nO,
              hasAlphaChannel: VO
            },
            timescale: BO,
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
            avgBitrate: OO.source._nominalBitrate ?? OO.metadata.averageBitrate ?? 0,
            maxBitrate: OO.source._nominalBitrate ?? OO.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(tO), this.trackDatas.sort(((OO, yO) => OO.track.id - yO.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), tO
      }
      getAudioTrackData(OO, yO, EO) {
        const zO = this.trackDatas.find((yO => yO.track === OO));
        if (zO) return zO;
        (0, LO.X)(EO, OO.source._codec), (0, dO.N)(EO), (0, dO.N)(EO.decoderConfig);
        const nO = {
          ...EO.decoderConfig
        };
        let HO = !1;
        if ("aac" === OO.source._codec && !nO.description) {
          if (!yO) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const OO = HE(BO.tempFromBytes(yO.data));
          if (!OO) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const EO = kO.f[OO.samplingFrequencyIndex],
            LO = kO.c[OO.channelConfiguration];
          if (void 0 === EO || void 0 === LO) throw new Error("Invalid ADTS frame header.");
          nO.description = (0, kO.i)({
            objectType: OO.objectType,
            outputSampleRate: EO,
            outputNumberOfChannels: LO
          }), HO = !0
        }
        if (!yO) {
          if ("ac3" === OO.source._codec || "eac3" === OO.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === OO.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const QO = {
          muxer: this,
          track: OO,
          type: "audio",
          info: {
            numberOfChannels: EO.decoderConfig.numberOfChannels,
            sampleRate: EO.decoderConfig.sampleRate,
            decoderConfig: nO,
            requiresPcmTransformation: !this.isFragmented && LO.p.includes(OO.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: HO,
            primingPacket: yO
          },
          timescale: nO.sampleRate,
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
          avgBitrate: OO.source._nominalBitrate ?? OO.metadata.averageBitrate ?? 0,
          maxBitrate: OO.source._nominalBitrate ?? OO.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(QO), this.trackDatas.sort(((OO, yO) => OO.track.id - yO.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), QO
      }
      getSubtitleTrackData(OO, yO) {
        const EO = this.trackDatas.find((yO => yO.track === OO));
        if (EO) return EO;
        (0, LO.Y)(yO), (0, dO.N)(yO), (0, dO.N)(yO.config);
        const kO = {
          muxer: this,
          track: OO,
          type: "subtitle",
          info: {
            config: yO.config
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
          avgBitrate: OO.source._nominalBitrate ?? OO.metadata.averageBitrate ?? 0,
          maxBitrate: OO.source._nominalBitrate ?? OO.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(kO), this.trackDatas.sort(((OO, yO) => OO.track.id - yO.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), kO
      }
      async addEncodedVideoPacket(OO, yO, EO) {
        const kO = await this.mutex.acquire();
        try {
          const kO = this.getVideoTrackData(OO, yO, EO);
          let LO = yO.data;
          if (kO.info.requiresAnnexBTransformation) {
            const OO = [...(0, wO._)(LO)].map((OO => LO.subarray(OO.offset, OO.offset + OO.length)));
            if (0 === OO.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            LO = (0, wO.x)(OO, 4)
          }
          this.validateTimestamp(kO.track, yO.timestamp, "key" === yO.type);
          const zO = this.createSampleForTrack(kO, LO, yO.timestamp, yO.duration, yO.type);
          await this.registerSample(kO, zO)
        } finally {
          kO()
        }
      }
      async addEncodedAudioPacket(OO, yO, EO) {
        const kO = await this.mutex.acquire();
        try {
          const kO = this.getAudioTrackData(OO, yO, EO);
          let zO = yO.data;
          if (kO.info.requiresAdtsStripping) {
            const OO = HE(BO.tempFromBytes(zO));
            if (!OO) throw new Error("Expected ADTS frame, didn't get one.");
            const yO = null === OO.crcCheck ? 7 : 9;
            zO = zO.subarray(yO)
          }
          this.validateTimestamp(kO.track, yO.timestamp, "key" === yO.type);
          let nO = yO.timestamp,
            dO = yO.duration;
          if (kO.info.requiresPcmTransformation) {
            const OO = (0, LO.V)(kO.info.decoderConfig.codec).sampleSize * kO.info.numberOfChannels;
            if (dO = zO.byteLength / OO / kO.info.sampleRate, null !== kO.info.expectedNextPcmPacketTimestamp) {
              const OO = nO - kO.info.expectedNextPcmPacketTimestamp;
              if (OO < .01) nO = kO.info.expectedNextPcmPacketTimestamp;
              else {
                const yO = await this.padWithSilence(kO, kO.info.expectedNextPcmPacketTimestamp, OO);
                nO = kO.info.expectedNextPcmPacketTimestamp + yO
              }
            }
            kO.info.expectedNextPcmPacketTimestamp = nO + dO
          }
          const HO = this.createSampleForTrack(kO, zO, nO, dO, yO.type);
          await this.registerSample(kO, HO)
        } finally {
          kO()
        }
      }
      async padWithSilence(OO, yO, EO) {
        const kO = VE(EO, OO.timescale);
        if (EO = kO / OO.timescale, kO > 0) {
          const {
            sampleSize: zO,
            silentValue: nO
          } = (0, LO.V)(OO.info.decoderConfig.codec), dO = kO * OO.info.numberOfChannels, BO = new Uint8Array(zO * dO).fill(nO), HO = this.createSampleForTrack(OO, new Uint8Array(BO.buffer), yO, EO, "key");
          await this.registerSample(OO, HO)
        }
        return EO
      }
      async addSubtitleCue(OO, yO, EO) {
        const kO = await this.mutex.acquire();
        try {
          const kO = this.getSubtitleTrackData(OO, EO);
          this.validateTimestamp(kO.track, yO.timestamp, !0), "webvtt" === OO.source._codec && (kO.cueQueue.push(yO), await this.processWebVTTCues(kO, yO.timestamp))
        } finally {
          kO()
        }
      }
      async processWebVTTCues(OO, yO) {
        for (; OO.cueQueue.length > 0;) {
          OO.lastCueEndTimestamp ??= Math.min(0, OO.cueQueue[0].timestamp);
          const EO = new Set([]);
          for (const HO of OO.cueQueue)(0, dO.N)(HO.timestamp <= yO), (0, dO.N)(OO.lastCueEndTimestamp <= HO.timestamp + HO.duration), EO.add(Math.max(HO.timestamp, OO.lastCueEndTimestamp)), EO.add(HO.timestamp + HO.duration);
          const kO = [...EO].sort(((OO, yO) => OO - yO)),
            LO = kO[0],
            zO = kO[1] ?? LO;
          if (yO < zO) break;
          if (OO.lastCueEndTimestamp < LO) {
            this.auxWriter.seek(0);
            const yO = Yy();
            this.auxBoxWriter.writeBox(yO);
            const EO = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              kO = this.createSampleForTrack(OO, EO, OO.lastCueEndTimestamp, LO - OO.lastCueEndTimestamp, "key");
            await this.registerSample(OO, kO), OO.lastCueEndTimestamp = LO
          }
          this.auxWriter.seek(0);
          for (let yO = 0; yO < OO.cueQueue.length; yO++) {
            const EO = OO.cueQueue[yO];
            if (EO.timestamp >= zO) break;
            DO.k.lastIndex = 0;
            const kO = DO.k.test(EO.text),
              nO = EO.timestamp + EO.duration;
            let dO = OO.cueToSourceId.get(EO);
            if (void 0 === dO && zO < nO && (dO = OO.nextSourceId++, OO.cueToSourceId.set(EO, dO)), EO.notes) {
              const OO = ay(EO.notes);
              this.auxBoxWriter.writeBox(OO)
            }
            const BO = Xy(EO.text, kO ? LO : null, EO.identifier ?? null, EO.settings ?? null, dO ?? null);
            this.auxBoxWriter.writeBox(BO), nO === zO && OO.cueQueue.splice(yO--, 1)
          }
          const nO = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            BO = this.createSampleForTrack(OO, nO, LO, zO - LO, "key");
          await this.registerSample(OO, BO), OO.lastCueEndTimestamp = zO
        }
      }
      createSampleForTrack(OO, yO, EO, kO, LO) {
        return {
          timestamp: EO,
          decodeTimestamp: EO,
          duration: kO,
          data: yO,
          size: yO.byteLength,
          type: LO,
          timescaleUnitsToNextSample: VE(kO, OO.timescale)
        }
      }
      processTimestamps(OO, yO) {
        if (0 === OO.timestampProcessingQueue.length) return;
        if ("audio" === OO.type && OO.info.requiresPcmTransformation) {
          (0, dO.N)(!this.isFragmented), OO.startTimestampOffset ??= OO.timestampProcessingQueue[0].timestamp;
          let yO = 0;
          for (let EO = 0; EO < OO.timestampProcessingQueue.length; EO++) {
            const kO = OO.timestampProcessingQueue[EO];
            yO += VE(kO.duration, OO.timescale)
          }
          if (0 === OO.timeToSampleTable.length) OO.timeToSampleTable.push({
            sampleCount: yO,
            sampleDelta: 1
          });
          else {
            (0, dO.dc)(OO.timeToSampleTable).sampleCount += yO
          }
          return void(OO.timestampProcessingQueue.length = 0)
        }
        const EO = OO.timestampProcessingQueue.map((OO => OO.timestamp)).sort(((OO, yO) => OO - yO));
        this.isFragmented ? OO.startTimestampOffset ??= Math.min(EO[0], 0) : OO.startTimestampOffset ??= EO[0];
        for (let kO = 0; kO < OO.timestampProcessingQueue.length; kO++) {
          const yO = OO.timestampProcessingQueue[kO];
          yO.decodeTimestamp = EO[kO];
          const LO = VE(yO.timestamp - yO.decodeTimestamp, OO.timescale),
            zO = VE(yO.duration, OO.timescale);
          if (null !== OO.lastTimescaleUnits) {
            (0, dO.N)(OO.lastSample);
            const EO = VE(yO.decodeTimestamp, OO.timescale, !1),
              kO = Math.round(EO - OO.lastTimescaleUnits);
            if ((0, dO.N)(kO >= 0), OO.lastTimescaleUnits += kO, OO.lastSample.timescaleUnitsToNextSample = kO, !this.isFragmented) {
              let yO = (0, dO.dc)(OO.timeToSampleTable);
              if ((0, dO.N)(yO), 1 === yO.sampleCount) {
                yO.sampleDelta = kO;
                const EO = OO.timeToSampleTable[OO.timeToSampleTable.length - 2];
                EO && EO.sampleDelta === kO && (EO.sampleCount++, OO.timeToSampleTable.pop(), yO = EO)
              } else yO.sampleDelta !== kO && (yO.sampleCount--, OO.timeToSampleTable.push(yO = {
                sampleCount: 1,
                sampleDelta: kO
              }));
              yO.sampleDelta === zO ? yO.sampleCount++ : OO.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: zO
              });
              const EO = (0, dO.dc)(OO.compositionTimeOffsetTable);
              (0, dO.N)(EO), EO.sampleCompositionTimeOffset === LO ? EO.sampleCount++ : OO.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: LO
              })
            }
          } else OO.lastTimescaleUnits = VE(yO.decodeTimestamp, OO.timescale, !1), this.isFragmented || (OO.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: zO
          }), OO.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: LO
          }));
          OO.lastSample = yO
        }
        if (OO.timestampProcessingQueue.length = 0, (0, dO.N)(OO.lastSample), (0, dO.N)(null !== OO.lastTimescaleUnits), void 0 !== yO && 0 === OO.lastSample.timescaleUnitsToNextSample) {
          (0, dO.N)("key" === yO.type);
          const EO = VE(yO.timestamp, OO.timescale, !1),
            kO = Math.round(EO - OO.lastTimescaleUnits);
          OO.lastSample.timescaleUnitsToNextSample = kO
        }
      }
      async registerSample(OO, yO) {
        "key" === yO.type && this.processTimestamps(OO, yO), OO.timestampProcessingQueue.push(yO), this.isFragmented ? (OO.sampleQueue.push(yO), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(OO, yO) : await this.addSampleToTrack(OO, yO)
      }
      async addSampleToTrack(OO, yO) {
        if (!this.isFragmented && (OO.samples.push(yO), "reserve" === this.fastStart)) {
          const yO = OO.track.metadata.maximumPacketCount;
          if ((0, dO.N)(void 0 !== yO), OO.samples.length > yO) throw new Error(`Track #${OO.track.id} has already reached the maximum packet count (${yO}). Either add less packets or increase the maximum packet count.`)
        }
        let EO = !1;
        if (OO.currentChunk) {
          OO.currentChunk.startTimestamp = Math.min(OO.currentChunk.startTimestamp, yO.timestamp);
          const kO = yO.timestamp - OO.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const LO = this.trackDatas.every((EO => {
              if (OO === EO) return "key" === yO.type;
              const kO = EO.sampleQueue[0];
              return kO ? "key" === kO.type : EO.closed
            }));
            kO >= this.minimumFragmentDuration && LO && yO.timestamp > this.maxWrittenTimestamp && (EO = !0, await this.finalizeFragment())
          } else EO = kO >= .5
        } else EO = !0;
        EO && (OO.currentChunk && await this.finalizeCurrentChunk(OO), OO.currentChunk = {
          startTimestamp: yO.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, dO.N)(OO.currentChunk), OO.currentChunk.samples.push(yO), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, yO.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, yO.timestamp + yO.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, yO.timestamp))
      }
      async finalizeCurrentChunk(OO) {
        if ((0, dO.N)(!this.isFragmented), (0, dO.N)(this.writer), !OO.currentChunk) return;
        OO.finalizedChunks.push(OO.currentChunk), this.finalizedChunks.push(OO.currentChunk);
        let yO = OO.currentChunk.samples.length;
        if ("audio" === OO.type && OO.info.requiresPcmTransformation && (yO = OO.currentChunk.samples.reduce(((yO, EO) => yO + VE(EO.duration, OO.timescale)), 0)), 0 !== OO.compactlyCodedChunkTable.length && (0, dO.dc)(OO.compactlyCodedChunkTable).samplesPerChunk === yO || OO.compactlyCodedChunkTable.push({
            firstChunk: OO.finalizedChunks.length,
            samplesPerChunk: yO
          }), "in-memory" !== this.fastStart) {
          OO.currentChunk.offset = this.writer.getPos();
          for (const yO of OO.currentChunk.samples)(0, dO.N)(yO.data), this.writer.write(yO.data), yO.data = null;
          await this.writer.flush()
        } else OO.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, dO.N)(this.isFragmented), OO || this.allTracksAreKnown()) OO: for (;;) {
          let yO = null,
            EO = 1 / 0;
          for (const LO of this.trackDatas) {
            if (!OO && 0 === LO.sampleQueue.length && !LO.closed) break OO;
            LO.sampleQueue.length > 0 && LO.sampleQueue[0].timestamp < EO && (yO = LO, EO = LO.sampleQueue[0].timestamp)
          }
          if (!yO) break;
          const kO = yO.sampleQueue.shift();
          await this.addSampleToTrack(yO, kO)
        }
      }
      async finalizeFragment() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, dO.N)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const OO = this.initBoxWriter ?? this.boxWriter;
          (0, dO.N)(OO), this.formatOptions.onMoov && OO.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const yO = YO(this);
          if (OO.writeBox(yO), this.formatOptions.onMoov) {
            const {
              data: yO,
              start: EO
            } = OO.writer.stopTrackingWrites();
            this.formatOptions.onMoov(yO, EO)
          }
          if (this.isCmaf) {
            (0, dO.N)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new RO(this.writer);
            const OO = this.boxWriter.measureBox(xO()),
              yO = this.boxWriter.measureBox(NO(this, 0));
            this.segmentHeaderSize = OO + yO, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, dO.N)(this.writer), (0, dO.N)(this.boxWriter);
        const yO = this.trackDatas.filter((OO => OO.currentChunk));
        if (0 === yO.length) return void(OO && await this.writer.flush());
        const EO = this.nextFragmentNumber++,
          kO = oy(EO, yO),
          LO = this.writer.getPos(),
          zO = LO + this.boxWriter.measureBox(kO);
        let nO = zO + 8,
          BO = 1 / 0;
        for (let tO = 0; tO < yO.length; tO++) {
          const OO = yO[tO];
          (0, dO.N)(OO.currentChunk), (0, dO.N)(null !== OO.startTimestampOffset), OO.currentChunk.offset = nO, OO.currentChunk.moofOffset = LO, OO.currentChunk.trafIndex = tO, OO.currentChunk.startTimestamp -= OO.startTimestampOffset;
          for (const yO of OO.currentChunk.samples) nO += yO.size, yO.timestamp -= OO.startTimestampOffset, yO.decodeTimestamp -= OO.startTimestampOffset;
          BO = Math.min(BO, OO.currentChunk.startTimestamp)
        }
        const HO = nO - zO,
          QO = HO >= 2 ** 32;
        if (QO)
          for (const dO of yO) dO.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const hO = oy(EO, yO);
        if (this.boxWriter.writeBox(hO), this.formatOptions.onMoof) {
          const {
            data: OO,
            start: yO
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(OO, yO, BO)
        }(0, dO.N)(this.writer.getPos() === zO), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const VO = IO(QO);
        VO.size = HO, this.boxWriter.writeBox(VO), this.writer.seek(zO + (QO ? 16 : 8));
        for (const dO of yO)
          for (const OO of dO.currentChunk.samples) this.writer.write(OO.data), OO.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: OO,
            start: yO
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(OO, yO)
        }
        for (const dO of yO) dO.finalizedChunks.push(dO.currentChunk), this.finalizedChunks.push(dO.currentChunk), dO.currentChunk = null;
        OO && await this.writer.flush()
      }
      async registerSampleFastStartReserve(OO, yO) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(OO, yO)) : OO.sampleQueue.push(yO)
      }
      async createFastStartReserveMdat() {
        (0, dO.N)(this.writer), (0, dO.N)(this.boxWriter), this.ensureOneEnabledTrack();
        const OO = YO(this),
          yO = this.boxWriter.measureBox(OO) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, dO.N)(null !== this.ftypSize), this.writer.seek(this.ftypSize + yO), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = IO(!0), this.boxWriter.writeBox(this.mdat);
        for (const EO of this.trackDatas) {
          for (const OO of EO.sampleQueue) await this.addSampleToTrack(EO, OO);
          EO.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, dO.N)("reserve" === this.fastStart);
        let OO = 0;
        for (const yO of this.trackDatas) {
          const EO = yO.track.metadata.maximumPacketCount;
          (0, dO.N)(void 0 !== EO), OO += 8 * Math.ceil(2 / 3 * EO), OO += 4 * EO, OO += 8 * Math.ceil(2 / 3 * EO), OO += 12 * Math.ceil(2 / 3 * EO), OO += 4 * EO, OO += 8 * EO
        }
        return OO
      }
      async onTrackClose(OO) {
        const yO = await this.mutex.acquire(),
          EO = this.trackDatas.find((yO => yO.track === OO));
        EO && (EO.closed = !0, "subtitle" === EO.type && "webvtt" === OO.source._codec && await this.processWebVTTCues(EO, 1 / 0), this.processTimestamps(EO)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), yO()
      }
      ensureOneEnabledTrack() {
        for (const OO of ["video", "audio", "subtitle"]) {
          const yO = this.trackDatas.filter((yO => yO.type === OO));
          if (0 === yO.length) continue;
          if (!yO.some((OO => !1 !== OO.track.metadata.disposition?.default))) {
            const OO = yO[0];
            OO.track.metadata.disposition = {
              ...OO.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, dO.N)(this.isFragmented);
        const OO = await this.mutex.acquire();
        try {
          for (const OO of this.trackDatas) "subtitle" === OO.type && "webvtt" === OO.track.source._codec && await this.processWebVTTCues(OO, 1 / 0), this.processTimestamps(OO);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          OO()
        }
      }
      async finalize() {
        const OO = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const EO of this.trackDatas) EO.closed = !0, "subtitle" === EO.type && "webvtt" === EO.track.source._codec && await this.processWebVTTCues(EO, 1 / 0), this.processTimestamps(EO);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const EO of this.trackDatas) {
            await this.finalizeCurrentChunk(EO);
            const OO = tE(EO);
            if (OO > 0) {
              let yO = 0;
              for (const OO of EO.samples) yO += OO.size;
              EO.avgBitrate = Math.round(8 * yO / OO)
            } else EO.avgBitrate = 0;
            let yO = 0,
              kO = 0,
              LO = 0;
            for (let zO = 0; zO < EO.samples.length; zO++) {
              const OO = EO.samples[zO];
              for (kO += OO.size; OO.decodeTimestamp - EO.samples[yO].decodeTimestamp >= 1;) kO -= EO.samples[yO].size, yO++;
              LO = Math.max(LO, kO)
            }
            if (EO.maxBitrate = 8 * LO, null !== EO.startTimestampOffset)
              for (let zO = 0; zO < EO.samples.length; zO++) {
                const OO = EO.samples[zO];
                OO.timestamp -= EO.startTimestampOffset, OO.decodeTimestamp -= EO.startTimestampOffset
              }
          }
        if ((0, dO.N)(this.writer), (0, dO.N)(this.boxWriter), "in-memory" === this.fastStart) {
          let OO;
          this.mdat = IO(!1);
          for (let EO = 0; EO < 2; EO++) {
            const yO = YO(this),
              EO = this.boxWriter.measureBox(yO);
            OO = this.boxWriter.measureBox(this.mdat);
            let kO = this.writer.getPos() + EO + OO;
            for (const LO of this.finalizedChunks) {
              LO.offset = kO;
              for (const {
                  data: yO
                }
                of LO.samples)(0, dO.N)(yO), kO += yO.byteLength, OO += yO.byteLength
            }
            if (kO < 2 ** 32) break;
            OO >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const yO = YO(this);
          if (this.boxWriter.writeBox(yO), this.formatOptions.onMoov) {
            const {
              data: OO,
              start: yO
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(OO, yO)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = OO, this.boxWriter.writeBox(this.mdat);
          for (const EO of this.finalizedChunks)
            for (const OO of EO.samples)(0, dO.N)(OO.data), this.writer.write(OO.data), OO.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: OO,
              start: yO
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(OO, yO)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const OO = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(xO()), this.boxWriter.writeBox(NO(this, OO))
          } else {
            const OO = this.writer.getPos(),
              EO = (yO = this.trackDatas, uO("mfra", void 0, [...yO.map(Ny), Iy()]));
            this.boxWriter.writeBox(EO);
            const kO = this.writer.getPos() - OO;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(kO)
          }
        else {
          (0, dO.N)(this.mdat);
          const OO = this.boxWriter.offsets.get(this.mdat);
          (0, dO.N)(void 0 !== OO);
          const yO = this.writer.getPos() - OO;
          if (this.mdat.size = yO, this.mdat.largeSize = yO >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: OO,
              start: yO
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(OO, yO)
          }
          const EO = YO(this);
          if ("reserve" === this.fastStart) {
            (0, dO.N)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(EO);
            const OO = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: OO
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(EO);
          if (this.formatOptions.onMoov) {
            const {
              data: OO,
              start: yO
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(OO, yO)
          }
        }
        var yO;
        OO()
      }
    }
    class wE {
      constructor(OO) {
        this.value = OO
      }
    }
    class bE {
      constructor(OO) {
        this.value = OO
      }
    }
    class DE {
      constructor(OO) {
        this.value = OO
      }
    }
    class UE {
      constructor(OO) {
        this.value = OO
      }
    }
    var RE;
    ! function(OO) {
      OO[OO.EBML = 440786851] = "EBML", OO[OO.EBMLVersion = 17030] = "EBMLVersion", OO[OO.EBMLReadVersion = 17143] = "EBMLReadVersion", OO[OO.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", OO[OO.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", OO[OO.DocType = 17026] = "DocType", OO[OO.DocTypeVersion = 17031] = "DocTypeVersion", OO[OO.DocTypeReadVersion = 17029] = "DocTypeReadVersion", OO[OO.Void = 236] = "Void", OO[OO.Segment = 408125543] = "Segment", OO[OO.SeekHead = 290298740] = "SeekHead", OO[OO.Seek = 19899] = "Seek", OO[OO.SeekID = 21419] = "SeekID", OO[OO.SeekPosition = 21420] = "SeekPosition", OO[OO.Duration = 17545] = "Duration", OO[OO.Info = 357149030] = "Info", OO[OO.TimestampScale = 2807729] = "TimestampScale", OO[OO.MuxingApp = 19840] = "MuxingApp", OO[OO.WritingApp = 22337] = "WritingApp", OO[OO.Tracks = 374648427] = "Tracks", OO[OO.TrackEntry = 174] = "TrackEntry", OO[OO.TrackNumber = 215] = "TrackNumber", OO[OO.TrackUID = 29637] = "TrackUID", OO[OO.TrackType = 131] = "TrackType", OO[OO.FlagEnabled = 185] = "FlagEnabled", OO[OO.FlagDefault = 136] = "FlagDefault", OO[OO.FlagForced = 21930] = "FlagForced", OO[OO.FlagOriginal = 21934] = "FlagOriginal", OO[OO.FlagHearingImpaired = 21931] = "FlagHearingImpaired", OO[OO.FlagVisualImpaired = 21932] = "FlagVisualImpaired", OO[OO.FlagCommentary = 21935] = "FlagCommentary", OO[OO.FlagLacing = 156] = "FlagLacing", OO[OO.Name = 21358] = "Name", OO[OO.Language = 2274716] = "Language", OO[OO.LanguageBCP47 = 2274717] = "LanguageBCP47", OO[OO.CodecID = 134] = "CodecID", OO[OO.CodecPrivate = 25506] = "CodecPrivate", OO[OO.CodecDelay = 22186] = "CodecDelay", OO[OO.SeekPreRoll = 22203] = "SeekPreRoll", OO[OO.DefaultDuration = 2352003] = "DefaultDuration", OO[OO.Video = 224] = "Video", OO[OO.PixelWidth = 176] = "PixelWidth", OO[OO.PixelHeight = 186] = "PixelHeight", OO[OO.DisplayWidth = 21680] = "DisplayWidth", OO[OO.DisplayHeight = 21690] = "DisplayHeight", OO[OO.DisplayUnit = 21682] = "DisplayUnit", OO[OO.AlphaMode = 21440] = "AlphaMode", OO[OO.Audio = 225] = "Audio", OO[OO.SamplingFrequency = 181] = "SamplingFrequency", OO[OO.Channels = 159] = "Channels", OO[OO.BitDepth = 25188] = "BitDepth", OO[OO.SimpleBlock = 163] = "SimpleBlock", OO[OO.BlockGroup = 160] = "BlockGroup", OO[OO.Block = 161] = "Block", OO[OO.BlockAdditions = 30113] = "BlockAdditions", OO[OO.BlockMore = 166] = "BlockMore", OO[OO.BlockAdditional = 165] = "BlockAdditional", OO[OO.BlockAddID = 238] = "BlockAddID", OO[OO.BlockDuration = 155] = "BlockDuration", OO[OO.ReferenceBlock = 251] = "ReferenceBlock", OO[OO.Cluster = 524531317] = "Cluster", OO[OO.Timestamp = 231] = "Timestamp", OO[OO.Cues = 475249515] = "Cues", OO[OO.CuePoint = 187] = "CuePoint", OO[OO.CueTime = 179] = "CueTime", OO[OO.CueTrackPositions = 183] = "CueTrackPositions", OO[OO.CueTrack = 247] = "CueTrack", OO[OO.CueClusterPosition = 241] = "CueClusterPosition", OO[OO.Colour = 21936] = "Colour", OO[OO.MatrixCoefficients = 21937] = "MatrixCoefficients", OO[OO.TransferCharacteristics = 21946] = "TransferCharacteristics", OO[OO.Primaries = 21947] = "Primaries", OO[OO.Range = 21945] = "Range", OO[OO.Projection = 30320] = "Projection", OO[OO.ProjectionType = 30321] = "ProjectionType", OO[OO.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", OO[OO.ProjectionPosePitch = 30324] = "ProjectionPosePitch", OO[OO.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", OO[OO.Attachments = 423732329] = "Attachments", OO[OO.AttachedFile = 24999] = "AttachedFile", OO[OO.FileDescription = 18046] = "FileDescription", OO[OO.FileName = 18030] = "FileName", OO[OO.FileMediaType = 18016] = "FileMediaType", OO[OO.FileData = 18012] = "FileData", OO[OO.FileUID = 18094] = "FileUID", OO[OO.Chapters = 272869232] = "Chapters", OO[OO.Tags = 307544935] = "Tags", OO[OO.Tag = 29555] = "Tag", OO[OO.Targets = 25536] = "Targets", OO[OO.TargetTypeValue = 26826] = "TargetTypeValue", OO[OO.TargetType = 25546] = "TargetType", OO[OO.TagTrackUID = 25541] = "TagTrackUID", OO[OO.TagEditionUID = 25545] = "TagEditionUID", OO[OO.TagChapterUID = 25540] = "TagChapterUID", OO[OO.TagAttachmentUID = 25542] = "TagAttachmentUID", OO[OO.SimpleTag = 26568] = "SimpleTag", OO[OO.TagName = 17827] = "TagName", OO[OO.TagLanguage = 17530] = "TagLanguage", OO[OO.TagString = 17543] = "TagString", OO[OO.TagBinary = 17541] = "TagBinary", OO[OO.ContentEncodings = 28032] = "ContentEncodings", OO[OO.ContentEncoding = 25152] = "ContentEncoding", OO[OO.ContentEncodingOrder = 20529] = "ContentEncodingOrder", OO[OO.ContentEncodingScope = 20530] = "ContentEncodingScope", OO[OO.ContentCompression = 20532] = "ContentCompression", OO[OO.ContentCompAlgo = 16980] = "ContentCompAlgo", OO[OO.ContentCompSettings = 16981] = "ContentCompSettings", OO[OO.ContentEncryption = 20533] = "ContentEncryption"
    }(RE || (RE = {}));
    RE.EBML, RE.Segment, RE.SeekHead, RE.Info, RE.Cluster, RE.Tracks, RE.Cues, RE.Attachments, RE.Chapters, RE.Tags;
    const KE = OO => OO < 256 ? 1 : OO < 65536 ? 2 : OO < 1 << 24 ? 3 : OO < 2 ** 32 ? 4 : OO < 2 ** 40 ? 5 : 6,
      cE = OO => OO < 256n ? 1 : OO < 65536n ? 2 : OO < 1n << 24n ? 3 : OO < 1n << 32n ? 4 : OO < 1n << 40n ? 5 : OO < 1n << 48n ? 6 : OO < 1n << 56n ? 7 : 8,
      FE = OO => OO >= -64 && OO < 64 ? 1 : OO >= -8192 && OO < 8192 ? 2 : OO >= -1048576 && OO < 1 << 20 ? 3 : OO >= -(1 << 27) && OO < 1 << 27 ? 4 : OO >= -(2 ** 34) && OO < 2 ** 34 ? 5 : 6;
    class fE {
      constructor(OO) {
        this.writer = OO, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(OO) {
        this.helperView.setUint8(0, OO), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(OO) {
        this.helperView.setFloat32(0, OO, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(OO) {
        this.helperView.setFloat64(0, OO, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KE(OO),
          EO = 0;
        switch (yO) {
          case 6:
            this.helperView.setUint8(EO++, OO / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(EO++, OO / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(EO++, OO >> 24);
          case 3:
            this.helperView.setUint8(EO++, OO >> 16);
          case 2:
            this.helperView.setUint8(EO++, OO >> 8);
          case 1:
            this.helperView.setUint8(EO++, OO);
            break;
          default:
            throw new Error("Bad unsigned int size " + yO)
        }
        this.writer.write(this.helper.subarray(0, EO))
      }
      writeUnsignedBigInt(OO) {
        let yO = 0;
        for (let EO = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cE(OO)) - 1; EO >= 0; EO--) this.helperView.setUint8(yO++, Number(OO >> BigInt(8 * EO) & 0xffn));
        this.writer.write(this.helper.subarray(0, yO))
      }
      writeSignedInt(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FE(OO);
        OO < 0 && (OO += 2 ** (8 * yO)), this.writeUnsignedInt(OO, yO)
      }
      writeVarInt(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (OO => {
            if (OO < 127) return 1;
            if (OO < 16383) return 2;
            if (OO < 2097151) return 3;
            if (OO < 268435455) return 4;
            if (OO < 2 ** 35 - 1) return 5;
            if (OO < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + OO)
          })(OO),
          EO = 0;
        switch (yO) {
          case 1:
            this.helperView.setUint8(EO++, 128 | OO);
            break;
          case 2:
            this.helperView.setUint8(EO++, 64 | OO >> 8), this.helperView.setUint8(EO++, OO);
            break;
          case 3:
            this.helperView.setUint8(EO++, 32 | OO >> 16), this.helperView.setUint8(EO++, OO >> 8), this.helperView.setUint8(EO++, OO);
            break;
          case 4:
            this.helperView.setUint8(EO++, 16 | OO >> 24), this.helperView.setUint8(EO++, OO >> 16), this.helperView.setUint8(EO++, OO >> 8), this.helperView.setUint8(EO++, OO);
            break;
          case 5:
            this.helperView.setUint8(EO++, 8 | OO / 2 ** 32 & 7), this.helperView.setUint8(EO++, OO >> 24), this.helperView.setUint8(EO++, OO >> 16), this.helperView.setUint8(EO++, OO >> 8), this.helperView.setUint8(EO++, OO);
            break;
          case 6:
            this.helperView.setUint8(EO++, 4 | OO / 2 ** 40 & 3), this.helperView.setUint8(EO++, OO / 2 ** 32 | 0), this.helperView.setUint8(EO++, OO >> 24), this.helperView.setUint8(EO++, OO >> 16), this.helperView.setUint8(EO++, OO >> 8), this.helperView.setUint8(EO++, OO);
            break;
          default:
            throw new Error("Bad EBML varint size " + yO)
        }
        this.writer.write(this.helper.subarray(0, EO))
      }
      writeAsciiString(OO) {
        this.writer.write(new Uint8Array(OO.split("").map((OO => OO.charCodeAt(0)))))
      }
      writeEBML(OO) {
        if (null !== OO)
          if (OO instanceof Uint8Array) this.writer.write(OO);
          else if (Array.isArray(OO))
          for (const yO of OO) this.writeEBML(yO);
        else if (this.offsets.set(OO, this.writer.getPos()), this.writeUnsignedInt(OO.id), Array.isArray(OO.data)) {
          const yO = this.writer.getPos(),
            EO = -1 === OO.size ? 1 : OO.size ?? 4; - 1 === OO.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + EO);
          const kO = this.writer.getPos();
          if (this.dataOffsets.set(OO, kO), this.writeEBML(OO.data), -1 !== OO.size) {
            const OO = this.writer.getPos() - kO,
              LO = this.writer.getPos();
            this.writer.seek(yO), this.writeVarInt(OO, EO), this.writer.seek(LO)
          }
        } else if ("number" === typeof OO.data) {
          const yO = OO.size ?? KE(OO.data);
          this.writeVarInt(yO), this.writeUnsignedInt(OO.data, yO)
        } else if ("bigint" === typeof OO.data) {
          const yO = OO.size ?? cE(OO.data);
          this.writeVarInt(yO), this.writeUnsignedBigInt(OO.data, yO)
        } else if ("string" === typeof OO.data) this.writeVarInt(OO.data.length), this.writeAsciiString(OO.data);
        else if (OO.data instanceof Uint8Array) this.writeVarInt(OO.data.byteLength, OO.size), this.writer.write(OO.data);
        else if (OO.data instanceof wE) this.writeVarInt(4), this.writeFloat32(OO.data.value);
        else if (OO.data instanceof bE) this.writeVarInt(8), this.writeFloat64(OO.data.value);
        else if (OO.data instanceof DE) {
          const yO = OO.size ?? FE(OO.data.value);
          this.writeVarInt(yO), this.writeSignedInt(OO.data.value, yO)
        } else if (OO.data instanceof UE) {
          const yO = dO.$c.encode(OO.data.value);
          this.writeVarInt(yO.length), this.writer.write(yO)
        } else(0, dO.M)(OO.data)
      }
    }
    const GE = {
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
    const ZE = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class vE extends gO {
      constructor(OO, yO) {
        super(OO), this.trackDatas = [], this.allTracksKnown = (0, dO.uc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = yO
      }
      async start() {
        const OO = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new fE(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const yO of this.output.tracks) yO.isVideoTrack() && yO.metadata.decoderConfig ? this.getVideoTrackData(yO, yO.metadata.primingPacket ?? null, {
          decoderConfig: yO.metadata.decoderConfig
        }) : yO.isAudioTrack() && yO.metadata.decoderConfig && this.getAudioTrackData(yO, yO.metadata.primingPacket ?? null, {
          decoderConfig: yO.metadata.decoderConfig
        });
        OO()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const OO = {
          id: RE.EBML,
          data: [{
            id: RE.EBMLVersion,
            data: 1
          }, {
            id: RE.EBMLReadVersion,
            data: 1
          }, {
            id: RE.EBMLMaxIDLength,
            data: 4
          }, {
            id: RE.EBMLMaxSizeLength,
            data: 8
          }, {
            id: RE.DocType,
            data: this.format instanceof xE ? "webm" : "matroska"
          }, {
            id: RE.DocTypeVersion,
            data: 4
          }, {
            id: RE.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(OO), this.format._options.onEbmlHeader) {
          const {
            data: OO,
            start: yO
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(OO, yO)
        }
      }
      maybeCreateSeekHead(OO) {
        if (this.format._options.appendOnly) return;
        const yO = new Uint8Array([28, 83, 187, 107]),
          EO = new Uint8Array([21, 73, 169, 102]),
          kO = new Uint8Array([22, 84, 174, 107]),
          LO = new Uint8Array([25, 65, 164, 105]),
          zO = new Uint8Array([18, 84, 195, 103]),
          nO = {
            id: RE.SeekHead,
            data: [{
              id: RE.Seek,
              data: [{
                id: RE.SeekID,
                data: EO
              }, {
                id: RE.SeekPosition,
                size: 5,
                data: OO ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: RE.Seek,
              data: [{
                id: RE.SeekID,
                data: kO
              }, {
                id: RE.SeekPosition,
                size: 5,
                data: OO ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: RE.Seek,
              data: [{
                id: RE.SeekID,
                data: LO
              }, {
                id: RE.SeekPosition,
                size: 5,
                data: OO ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: RE.Seek,
              data: [{
                id: RE.SeekID,
                data: zO
              }, {
                id: RE.SeekPosition,
                size: 5,
                data: OO ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: RE.Seek,
              data: [{
                id: RE.SeekID,
                data: yO
              }, {
                id: RE.SeekPosition,
                size: 5,
                data: OO ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = nO
      }
      createSegmentInfo() {
        const OO = {
          id: RE.Duration,
          data: new bE(0)
        };
        this.segmentDuration = OO;
        const yO = {
          id: RE.Info,
          data: [{
            id: RE.TimestampScale,
            data: 1e6
          }, {
            id: RE.MuxingApp,
            data: UO.c
          }, {
            id: RE.WritingApp,
            data: UO.c
          }, this.format._options.appendOnly ? null : OO]
        };
        this.segmentInfo = yO
      }
      createTracks() {
        const OO = {
          id: RE.Tracks,
          data: []
        };
        this.tracksElement = OO;
        for (const yO of this.trackDatas) {
          let EO = GE[yO.track.source._codec];
          (0, dO.N)(EO), "audio" === yO.type && "dts" === yO.track.source._codec && ("dtse" === yO.info.decoderConfig.codec ? EO = "A_DTS/EXPRESS" : "dtsl" === yO.info.decoderConfig.codec && (EO = "A_DTS/LOSSLESS"));
          let kO = 0;
          if ("audio" === yO.type && "opus" === yO.track.source._codec) {
            kO = 8e7;
            const OO = yO.info.decoderConfig.description;
            if (OO) {
              const yO = (0, dO.gd)(OO),
                EO = (0, wO.lb)(yO);
              kO = Math.round(EO.preSkip / LO.l * 1e9)
            }
          }
          OO.data.push({
            id: RE.TrackEntry,
            data: [{
              id: RE.TrackNumber,
              data: yO.track.id
            }, {
              id: RE.TrackUID,
              data: yO.track.id
            }, {
              id: RE.TrackType,
              data: ZE[yO.type]
            }, !1 === yO.track.metadata.disposition?.default ? {
              id: RE.FlagDefault,
              data: 0
            } : null, yO.track.metadata.disposition?.forced ? {
              id: RE.FlagForced,
              data: 1
            } : null, yO.track.metadata.disposition?.hearingImpaired ? {
              id: RE.FlagHearingImpaired,
              data: 1
            } : null, yO.track.metadata.disposition?.visuallyImpaired ? {
              id: RE.FlagVisualImpaired,
              data: 1
            } : null, yO.track.metadata.disposition?.original ? {
              id: RE.FlagOriginal,
              data: 1
            } : null, yO.track.metadata.disposition?.commentary ? {
              id: RE.FlagCommentary,
              data: 1
            } : null, {
              id: RE.FlagLacing,
              data: 0
            }, {
              id: RE.Language,
              data: yO.track.metadata.languageCode ?? dO.H
            }, {
              id: RE.CodecID,
              data: EO
            }, yO.codecPrivate ? {
              id: RE.CodecPrivate,
              data: (0, dO.gd)(yO.codecPrivate)
            } : null, kO > 0 ? {
              id: RE.SeekPreRoll,
              data: kO
            } : null, void 0 !== yO.track.metadata.name ? {
              id: RE.Name,
              data: new UE(yO.track.metadata.name)
            } : null, "video" === yO.type ? this.videoSpecificTrackInfo(yO) : null, "audio" === yO.type ? this.audioSpecificTrackInfo(yO) : null, "subtitle" === yO.type ? this.subtitleSpecificTrackInfo(yO) : null]
          })
        }
      }
      videoSpecificTrackInfo(OO) {
        const {
          frameRate: yO,
          transformationMatrix: EO
        } = OO.track.metadata, kO = [yO ? {
          id: RE.DefaultDuration,
          data: 1e9 / yO
        } : null];
        let LO, zO, nO;
        if (EO) {
          LO = (0, dO.ib)(EO);
          const OO = (0, dO.lc)((0, dO.Cc)(-LO), EO);
          zO = Math.sign(OO[0]), nO = Math.sign(OO[4]), -1 === nO && (nO = 1, zO = -zO, LO = (0, dO.nc)(LO + 180))
        } else LO = OO.track.metadata.rotation ?? 0, zO = OO.track.metadata.flip ? -1 : 1, nO = 1;
        const BO = LO ? (0, dO.nc)(-1 === zO ? LO : -LO) : 0,
          HO = Math.round(Math.acos(zO) * dO.x),
          QO = Math.round(Math.acos(nO) * dO.x),
          hO = !!OO.info.aspectRatio && OO.info.aspectRatio.num * OO.info.height !== OO.info.aspectRatio.den * OO.info.width,
          VO = OO.info.decoderConfig.colorSpace,
          tO = {
            id: RE.Video,
            data: [{
              id: RE.PixelWidth,
              data: OO.info.width
            }, {
              id: RE.PixelHeight,
              data: OO.info.height
            }, hO ? {
              id: RE.DisplayWidth,
              data: OO.info.aspectRatio.num
            } : null, hO ? {
              id: RE.DisplayHeight,
              data: OO.info.aspectRatio.den
            } : null, hO ? {
              id: RE.DisplayUnit,
              data: 3
            } : null, OO.info.alphaMode ? {
              id: RE.AlphaMode,
              data: 1
            } : null, (0, dO.db)(VO) ? null : {
              id: RE.Colour,
              data: [{
                id: RE.MatrixCoefficients,
                data: null != VO?.matrix ? dO.t[VO.matrix] : 2
              }, {
                id: RE.TransferCharacteristics,
                data: null != VO?.transfer ? dO.C[VO.transfer] : 2
              }, {
                id: RE.Primaries,
                data: null != VO?.primaries ? dO.h[VO.primaries] : 2
              }, {
                id: RE.Range,
                data: null != VO?.fullRange ? VO.fullRange ? 2 : 1 : 0
              }]
            }, BO || HO || QO ? {
              id: RE.Projection,
              data: [{
                id: RE.ProjectionType,
                data: 0
              }, HO ? {
                id: RE.ProjectionPoseYaw,
                data: new wE(HO)
              } : null, QO ? {
                id: RE.ProjectionPosePitch,
                data: new wE(QO)
              } : null, BO ? {
                id: RE.ProjectionPoseRoll,
                data: new wE((BO + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return kO.push(tO), kO
      }
      audioSpecificTrackInfo(OO) {
        const yO = LO.p.includes(OO.track.source._codec) ? (0, LO.V)(OO.track.source._codec) : null;
        return [{
          id: RE.Audio,
          data: [{
            id: RE.SamplingFrequency,
            data: new wE(OO.info.sampleRate)
          }, {
            id: RE.Channels,
            data: OO.info.numberOfChannels
          }, yO ? {
            id: RE.BitDepth,
            data: 8 * yO.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(OO) {
        return []
      }
      maybeCreateTags() {
        const OO = [],
          yO = (yO, EO) => {
            OO.push({
              id: RE.SimpleTag,
              data: [{
                id: RE.TagName,
                data: new UE(yO)
              }, "string" === typeof EO ? {
                id: RE.TagString,
                data: new UE(EO)
              } : {
                id: RE.TagBinary,
                data: EO
              }]
            })
          },
          EO = this.output._metadataTags,
          kO = new Set;
        for (const {
            key: LO,
            value: zO
          }
          of(0, dO.$b)(EO)) switch (LO) {
          case "title":
            yO("TITLE", zO), kO.add("TITLE");
            break;
          case "description":
            yO("DESCRIPTION", zO), kO.add("DESCRIPTION");
            break;
          case "artist":
            yO("ARTIST", zO), kO.add("ARTIST");
            break;
          case "album":
            yO("ALBUM", zO), kO.add("ALBUM");
            break;
          case "albumArtist":
            yO("ALBUM_ARTIST", zO), kO.add("ALBUM_ARTIST");
            break;
          case "genre":
            yO("GENRE", zO), kO.add("GENRE");
            break;
          case "beatsPerMinute":
            yO("BPM", zO.toString()), kO.add("BPM");
            break;
          case "comment":
            yO("COMMENT", zO), kO.add("COMMENT");
            break;
          case "lyrics":
            yO("LYRICS", zO), kO.add("LYRICS");
            break;
          case "date":
            yO("DATE", zO.toISOString().slice(0, 10)), kO.add("DATE");
            break;
          case "trackNumber":
            yO("PART_NUMBER", void 0 !== EO.tracksTotal ? `${zO}/${EO.tracksTotal}` : zO.toString()), kO.add("PART_NUMBER");
            break;
          case "discNumber":
            yO("DISC", void 0 !== EO.discsTotal ? `${zO}/${EO.discsTotal}` : zO.toString()), kO.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, dO.M)(LO)
        }
        if (EO.raw)
          for (const LO in EO.raw) {
            const OO = EO.raw[LO];
            null == OO || kO.has(LO) || ("string" === typeof OO || OO instanceof Uint8Array) && yO(LO, OO)
          }
        0 !== OO.length && (this.tagsElement = {
          id: RE.Tags,
          data: [{
            id: RE.Tag,
            data: [{
              id: RE.Targets,
              data: [{
                id: RE.TargetTypeValue,
                data: 50
              }, {
                id: RE.TargetType,
                data: "MOVIE"
              }]
            }, ...OO]
          }]
        })
      }
      maybeCreateAttachments() {
        const OO = this.output._metadataTags,
          yO = [],
          EO = new Set,
          kO = OO.images ?? [];
        for (const LO of kO) {
          let OO, kO = LO.name;
          if (void 0 === kO) {
            kO = ("coverFront" === LO.kind ? "cover" : "coverBack" === LO.kind ? "back" : "image") + ((0, dO.qb)(LO.mimeType) ?? "")
          }
          for (;;) {
            OO = 0n;
            for (let yO = 0; yO < 8; yO++) OO <<= 8n, OO |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== OO && !EO.has(OO)) break
          }
          EO.add(OO), yO.push({
            id: RE.AttachedFile,
            data: [void 0 !== LO.description ? {
              id: RE.FileDescription,
              data: new UE(LO.description)
            } : null, {
              id: RE.FileName,
              data: new UE(kO)
            }, {
              id: RE.FileMediaType,
              data: LO.mimeType
            }, {
              id: RE.FileData,
              data: LO.data
            }, {
              id: RE.FileUID,
              data: OO
            }]
          })
        }
        for (const [LO, zO] of Object.entries(OO.raw ?? {})) {
          if (!(zO instanceof tO.c)) continue;
          /^\d+$/.test(LO) && (kO.find((OO => OO.mimeType === zO.mimeType && (0, dO.jd)(OO.data, zO.data))) || yO.push({
            id: RE.AttachedFile,
            data: [void 0 !== zO.description ? {
              id: RE.FileDescription,
              data: new UE(zO.description)
            } : null, {
              id: RE.FileName,
              data: new UE(zO.name ?? "")
            }, {
              id: RE.FileMediaType,
              data: zO.mimeType ?? ""
            }, {
              id: RE.FileData,
              data: zO.data
            }, {
              id: RE.FileUID,
              data: BigInt(LO)
            }]
          }))
        }
        0 !== yO.length && (this.attachmentsElement = {
          id: RE.Attachments,
          data: yO
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const OO = {
          id: RE.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = OO, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(OO), this.format._options.onSegmentHeader) {
          const {
            data: OO,
            start: yO
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(OO, yO)
        }
      }
      createCues() {
        this.cues = {
          id: RE.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, dO.N)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const OO of this.output.tracks)
          if (!OO.source._closed && !this.trackDatas.some((yO => yO.track === OO))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const OO = this.trackDatas.map((OO => {
          if ("video" === OO.type) return OO.info.decoderConfig.codec;
          if ("audio" === OO.type) return OO.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [OO.track.source._codec]
        }));
        return (OO => {
          let yO = (OO.hasVideo ? "video/" : OO.hasAudio ? "audio/" : "application/") + (OO.isWebM ? "webm" : "x-matroska");
          OO.codecStrings.length > 0 && (yO += `; codecs="${[...new Set(OO.codecStrings.filter(Boolean))].join(", ")}"`);
          return yO
        })({
          isWebM: this.format instanceof xE,
          hasVideo: this.trackDatas.some((OO => "video" === OO.type)),
          hasAudio: this.trackDatas.some((OO => "audio" === OO.type)),
          codecStrings: OO
        })
      }
      getVideoTrackData(OO, yO, EO) {
        const kO = this.trackDatas.find((yO => yO.track === OO));
        if (kO) return kO;
        (0, LO.ab)(EO, OO.source._codec), (0, dO.N)(EO), (0, dO.N)(EO.decoderConfig), (0, dO.N)(void 0 !== EO.decoderConfig.codedWidth), (0, dO.N)(void 0 !== EO.decoderConfig.codedHeight);
        const zO = EO.decoderConfig.displayAspectWidth,
          nO = EO.decoderConfig.displayAspectHeight,
          BO = void 0 === zO || void 0 === nO ? null : (0, dO.Xc)({
            num: zO,
            den: nO
          }),
          HO = {
            track: OO,
            type: "video",
            info: {
              width: EO.decoderConfig.codedWidth,
              height: EO.decoderConfig.codedHeight,
              aspectRatio: BO,
              decoderConfig: EO.decoderConfig,
              alphaMode: OO.metadata.canBeTransparent || (yO ? !!yO.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: EO.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === OO.source._codec ? HO.codecPrivate = new Uint8Array((0, LO.N)(HO.info.decoderConfig.codec)) : "av1" === OO.source._codec ? HO.codecPrivate = new Uint8Array((0, LO.L)(HO.info.decoderConfig.codec)) : "prores" === OO.source._codec && (HO.codecPrivate = dO.$c.encode(EO.decoderConfig.codec)), this.trackDatas.push(HO), this.trackDatas.sort(((OO, yO) => OO.track.id - yO.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), HO
      }
      getAudioTrackData(OO, yO, EO) {
        const zO = this.trackDatas.find((yO => yO.track === OO));
        if (zO) return zO;
        (0, LO.X)(EO, OO.source._codec), (0, dO.N)(EO), (0, dO.N)(EO.decoderConfig);
        const nO = {
          ...EO.decoderConfig
        };
        let HO = !1;
        if ("aac" === OO.source._codec && !nO.description) {
          if (!yO) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const OO = HE(BO.tempFromBytes(yO.data));
          if (!OO) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const EO = kO.f[OO.samplingFrequencyIndex],
            LO = kO.c[OO.channelConfiguration];
          if (void 0 === EO || void 0 === LO) throw new Error("Invalid ADTS frame header.");
          nO.description = (0, kO.i)({
            objectType: OO.objectType,
            outputSampleRate: EO,
            outputNumberOfChannels: LO
          }), HO = !0
        }
        const QO = {
          track: OO,
          type: "audio",
          info: {
            numberOfChannels: EO.decoderConfig.numberOfChannels,
            sampleRate: EO.decoderConfig.sampleRate,
            decoderConfig: nO,
            requiresAdtsStripping: HO
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: nO.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(QO), this.trackDatas.sort(((OO, yO) => OO.track.id - yO.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), QO
      }
      getSubtitleTrackData(OO, yO) {
        const EO = this.trackDatas.find((yO => yO.track === OO));
        if (EO) return EO;
        (0, LO.Y)(yO), (0, dO.N)(yO), (0, dO.N)(yO.config);
        const kO = {
          track: OO,
          type: "subtitle",
          info: {
            config: yO.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: dO.$c.encode(yO.config.description),
          closed: !1
        };
        return this.trackDatas.push(kO), this.trackDatas.sort(((OO, yO) => OO.track.id - yO.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), kO
      }
      async addEncodedVideoPacket(OO, yO, EO) {
        const kO = await this.mutex.acquire();
        try {
          const kO = this.getVideoTrackData(OO, yO, EO);
          kO.info.alphaMode ??= !!yO.sideData.alpha;
          let LO = yO.data;
          if ("prores" === OO.source._codec) {
            if (LO.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            LO = LO.subarray(8)
          }
          const zO = "key" === yO.type;
          this.validateTimestamp(kO.track, yO.timestamp, zO);
          let nO = yO.timestamp,
            BO = yO.duration;
          void 0 !== OO.metadata.frameRate && (nO = (0, dO.Dc)(nO, OO.metadata.frameRate), BO = (0, dO.Dc)(BO, OO.metadata.frameRate));
          const HO = kO.info.alphaMode ? yO.sideData.alpha ?? null : null,
            QO = this.createInternalChunk(LO, nO, BO, yO.type, HO);
          "vp9" === OO.source._codec && this.fixVP9ColorSpace(kO, QO), kO.chunkQueue.push(QO), await this.interleaveChunks()
        } finally {
          kO()
        }
      }
      async addEncodedAudioPacket(OO, yO, EO) {
        const kO = await this.mutex.acquire();
        try {
          const kO = this.getAudioTrackData(OO, yO, EO);
          let LO = yO.data;
          if (kO.info.requiresAdtsStripping) {
            const OO = HE(BO.tempFromBytes(LO));
            if (!OO) throw new Error("Expected ADTS frame, didn't get one.");
            const yO = null === OO.crcCheck ? 7 : 9;
            LO = LO.subarray(yO)
          }
          const zO = "key" === yO.type;
          this.validateTimestamp(kO.track, yO.timestamp, zO);
          const nO = this.createInternalChunk(LO, yO.timestamp, yO.duration, yO.type);
          kO.chunkQueue.push(nO), await this.interleaveChunks()
        } finally {
          kO()
        }
      }
      async addSubtitleCue(OO, yO, EO) {
        const kO = await this.mutex.acquire();
        try {
          const kO = this.getSubtitleTrackData(OO, EO);
          this.validateTimestamp(kO.track, yO.timestamp, !0);
          let LO = yO.text;
          const zO = Math.round(1e3 * yO.timestamp);
          DO.k.lastIndex = 0, LO = LO.replace(DO.k, (OO => {
            const yO = (0, DO.n)(OO.slice(1, -1)) - zO;
            return `<${(0,DO.h)(yO)}>`
          }));
          const nO = dO.$c.encode(LO),
            BO = `${yO.settings??""}\n${yO.identifier??""}\n${yO.notes??""}`,
            HO = this.createInternalChunk(nO, yO.timestamp, yO.duration, "key", BO.trim() ? dO.$c.encode(BO) : null);
          kO.chunkQueue.push(HO), await this.interleaveChunks()
        } finally {
          kO()
        }
      }
      async interleaveChunks() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (OO || this.allTracksAreKnown()) {
          OO: for (;;) {
            let yO = null,
              EO = 1 / 0;
            for (const LO of this.trackDatas) {
              if (!OO && 0 === LO.chunkQueue.length && !LO.closed) break OO;
              LO.chunkQueue.length > 0 && LO.chunkQueue[0].timestamp < EO && (yO = LO, EO = LO.chunkQueue[0].timestamp)
            }
            if (!yO) break;
            const kO = yO.chunkQueue.shift();
            this.writeBlock(yO, kO)
          }
          OO || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(OO, yO) {
        if ("key" !== yO.type) return;
        if (!OO.info.decoderConfig.colorSpace || !OO.info.decoderConfig.colorSpace.matrix) return;
        const EO = new bO.e(yO.data);
        EO.skipBits(2);
        const kO = EO.readBits(1),
          LO = (EO.readBits(1) << 1) + kO;
        3 === LO && EO.skipBits(1);
        if (EO.readBits(1)) return;
        if (0 !== EO.readBits(1)) return;
        EO.skipBits(2);
        if (4817730 !== EO.readBits(24)) return;
        LO >= 2 && EO.skipBits(1);
        const zO = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [OO.info.decoderConfig.colorSpace.matrix];
        (0, dO.qd)(yO.data, EO.pos, EO.pos + 3, zO)
      }
      createInternalChunk(OO, yO, EO, kO) {
        return {
          data: OO,
          type: kO,
          timestamp: yO,
          duration: EO,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(OO, yO) {
        this.segment || this.createSegment();
        const EO = Math.round(1e3 * yO.timestamp),
          kO = this.trackDatas.every((EO => {
            if (OO === EO) return "key" === yO.type;
            const kO = EO.chunkQueue[0];
            return kO ? "key" === kO.type : EO.closed
          }));
        let LO = !1;
        if (this.currentCluster) {
          (0, dO.N)(null !== this.currentClusterStartMsTimestamp), (0, dO.N)(null !== this.currentClusterMaxMsTimestamp);
          const OO = EO - this.currentClusterStartMsTimestamp;
          LO = kO && EO > this.currentClusterMaxMsTimestamp && OO >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || OO > 32767
        } else LO = !0;
        LO && this.createNewCluster(EO);
        const zO = EO - this.currentClusterStartMsTimestamp;
        if (zO < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const OO = this.format instanceof xE ? "WebM" : "Matroska";
            nO.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${OO}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const BO = new Uint8Array(4),
          HO = new DataView(BO.buffer);
        HO.setUint8(0, 128 | OO.track.id), HO.setInt16(1, zO, !1);
        const QO = Math.round(1e3 * yO.duration);
        if (!!yO.additions || "subtitle" === OO.type) {
          const kO = {
            id: RE.BlockGroup,
            data: [{
              id: RE.Block,
              data: [BO, yO.data]
            }, "delta" === yO.type ? {
              id: RE.ReferenceBlock,
              data: new DE(OO.lastWrittenMsTimestamp - EO)
            } : null, yO.additions ? {
              id: RE.BlockAdditions,
              data: [{
                id: RE.BlockMore,
                data: [{
                  id: RE.BlockAddID,
                  data: 1
                }, {
                  id: RE.BlockAdditional,
                  data: yO.additions
                }]
              }]
            } : null, QO > 0 ? {
              id: RE.BlockDuration,
              data: QO
            } : null]
          };
          this.ebmlWriter.writeEBML(kO)
        } else {
          HO.setUint8(3, Number("key" === yO.type) << 7);
          const OO = {
            id: RE.SimpleBlock,
            data: [BO, yO.data]
          };
          this.ebmlWriter.writeEBML(OO)
        }
        this.startTimestamp = Math.min(this.startTimestamp, EO), this.endTimestamp = Math.max(this.endTimestamp, EO + QO), OO.lastWrittenMsTimestamp = EO, this.trackDatasInCurrentCluster.has(OO) || this.trackDatasInCurrentCluster.set(OO, {
          firstMsTimestamp: EO
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, EO)
      }
      createNewCluster(OO) {
        OO = Math.max(0, OO), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: RE.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: RE.Timestamp,
            data: OO
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = OO, this.currentClusterMaxMsTimestamp = OO, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, dO.N)(this.currentCluster), !this.format._options.appendOnly) {
          const OO = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            yO = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(OO, 5), this.writer.seek(yO)
        }
        if (this.format._options.onCluster) {
          (0, dO.N)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: OO,
            start: yO
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(OO, yO, this.currentClusterStartMsTimestamp / 1e3)
        }
        const OO = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          yO = new Map;
        for (const [kO, {
            firstMsTimestamp: LO
          }] of this.trackDatasInCurrentCluster) yO.has(LO) || yO.set(LO, []), yO.get(LO).push(kO);
        const EO = [...yO.entries()].sort(((OO, yO) => OO[0] - yO[0]));
        for (const [kO, LO] of EO)(0, dO.N)(this.cues), this.cues.data.push({
          id: RE.CuePoint,
          data: [{
            id: RE.CueTime,
            data: Math.max(0, kO)
          }, ...LO.map((yO => ({
            id: RE.CueTrackPositions,
            data: [{
              id: RE.CueTrack,
              data: yO.track.id
            }, {
              id: RE.CueClusterPosition,
              data: OO
            }]
          })))]
        })
      }
      async onTrackClose(OO) {
        const yO = await this.mutex.acquire(),
          EO = this.trackDatas.find((yO => yO.track === OO));
        EO && (EO.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), yO()
      }
      async finalize() {
        const OO = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const yO of this.trackDatas) yO.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, dO.N)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const OO = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(OO, 6);
          const yO = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new bE(yO), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, dO.N)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        OO()
      }
    }
    const JE = new Uint32Array(256);
    for (let NE = 0; NE < 256; NE++) {
      let OO = NE << 24;
      for (let yO = 0; yO < 8; yO++) OO = 2147483648 & OO ? OO << 1 ^ 79764919 : OO << 1;
      JE[NE] = OO >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const pE = new Uint32Array(256);
    for (let NE = 0; NE < 256; NE++) {
      let OO = NE << 24;
      for (let yO = 0; yO < 8; yO++) OO = 2147483648 & OO ? OO << 1 ^ 79764919 : OO << 1;
      pE[NE] = OO >>> 0 & 4294967295
    }
    const mE = OO => {
        let yO = 4294967295;
        for (let EO = 0; EO < OO.length; EO++) {
          const kO = OO[EO];
          yO = (yO << 8 ^ pE[yO >>> 24 ^ kO]) >>> 0
        }
        return yO
      },
      jE = new Uint8Array(16);
    {
      const OO = (0, dO.fd)(jE);
      jE[0] = 0, OO.setUint16(1, 45069, !1), OO.setUint16(3, 1, !1), jE[5] = 193, jE[6] = 0, jE[7] = 0, OO.setUint16(8, 1, !1), OO.setUint16(10, 61440, !1), OO.setUint32(12, mE(jE.subarray(0, 12)), !1)
    }
    var sE;
    EO(41917);
    ! function(OO) {
      OO[OO.PCM = 1] = "PCM", OO[OO.IEEE_FLOAT = 3] = "IEEE_FLOAT", OO[OO.ALAW = 6] = "ALAW", OO[OO.MULAW = 7] = "MULAW", OO[OO.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(sE || (sE = {}));
    EO(41925), EO(41939), EO(41842);
    class oE {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((OO => LO.u.includes(OO)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((OO => LO.d.includes(OO)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((OO => LO.r.includes(OO)))
      }
      _codecUnsupportedHint(OO) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class iE extends oE {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
        if (void 0 !== OO.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(OO.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== OO.minimumFragmentDuration && (!(0, dO.Ib)(OO.minimumFragmentDuration) || OO.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== OO.onFtyp && "function" !== typeof OO.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== OO.onMoov && "function" !== typeof OO.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== OO.onMdat && "function" !== typeof OO.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== OO.onMoof && "function" !== typeof OO.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== OO.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(OO.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = OO
      }
      getSupportedTrackCounts() {
        const OO = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: OO
          },
          audio: {
            min: 0,
            max: OO
          },
          subtitle: {
            min: 0,
            max: OO
          },
          total: {
            min: 0,
            max: OO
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
      _createMuxer(OO) {
        return new gE(OO, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class lE extends iE {
      constructor(OO) {
        super(OO)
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
        return [...LO.u, ...LO.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...LO.r]
      }
      _codecUnsupportedHint(OO) {
        return (new uE).getSupportedCodecs().includes(OO) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class TE extends iE {
      constructor(OO) {
        super(OO)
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
        return [...LO.u, ...LO.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...LO.r]
      }
    }
    class uE extends iE {
      constructor(OO) {
        super(OO)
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
        return [...LO.u, ...LO.d]
      }
      _codecUnsupportedHint(OO) {
        return (new lE).getSupportedCodecs().includes(OO) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class qE extends oE {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
        if (void 0 !== OO.appendOnly && "boolean" !== typeof OO.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== OO.minimumClusterDuration && (!(0, dO.Ib)(OO.minimumClusterDuration) || OO.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== OO.onEbmlHeader && "function" !== typeof OO.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== OO.onSegmentHeader && "function" !== typeof OO.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== OO.onCluster && "function" !== typeof OO.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = OO
      }
      _createMuxer(OO) {
        return new vE(OO, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const OO = 127;
        return {
          video: {
            min: 0,
            max: OO
          },
          audio: {
            min: 0,
            max: OO
          },
          subtitle: {
            min: 0,
            max: OO
          },
          total: {
            min: 0,
            max: OO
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
        return [...LO.u, ...LO.i, ...LO.p.filter((OO => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(OO))), ...LO.r]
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
    class xE extends qE {
      constructor(OO) {
        super(OO)
      }
      getSupportedCodecs() {
        return [...LO.u.filter((OO => ["vp8", "vp9", "av1"].includes(OO))), ...LO.d.filter((OO => ["opus", "vorbis"].includes(OO))), ...LO.r]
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
      _codecUnsupportedHint(OO) {
        return (new qE).getSupportedCodecs().includes(OO) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  41842: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => RO
    });
    var kO = EO(41848),
      LO = EO(41850),
      zO = EO(41855),
      nO = EO(41939),
      dO = EO(41906),
      BO = EO(41898),
      HO = EO(41882),
      QO = EO(41917),
      hO = EO(41873);
    const VO = ["video", "audio", "subtitle"];
    class tO {
      constructor(OO, yO, EO, kO, LO) {
        this.id = OO, this.output = yO, this.type = EO, this.source = kO, this.metadata = LO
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
      canBePairedWith(OO) {
        if (!(OO instanceof tO)) throw new TypeError("other must be an OutputTrack.");
        if (this === OO) return !1;
        const yO = (0, kO.dd)(this.metadata.group),
          EO = (0, kO.dd)(OO.metadata.group);
        for (const kO of yO) {
          if (this.type !== OO.type && EO.some((OO => kO === OO))) return !0;
          if (EO.some((OO => kO._pairedGroups.has(OO)))) return !0
        }
        return !1
      }
    }
    class gO extends tO {
      constructor(OO, yO, EO, kO) {
        super(OO, yO, "video", EO, kO)
      }
    }
    class wO extends tO {
      constructor(OO, yO, EO, kO) {
        super(OO, yO, "audio", EO, kO)
      }
    }
    class bO extends tO {
      constructor(OO, yO, EO, kO) {
        super(OO, yO, "subtitle", EO, kO)
      }
    }
    class DO {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(OO) {
        if (!(OO instanceof DO)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === OO) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(OO), OO._pairedGroups.add(this)
      }
    }
    const UO = OO => {
      if (!OO || "object" !== typeof OO) throw new TypeError("metadata must be an object.");
      if (void 0 !== OO.languageCode && !(0, kO.Cb)(OO.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== OO.name && "string" !== typeof OO.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== OO.disposition && (0, LO.l)(OO.disposition), void 0 !== OO.maximumPacketCount && (!Number.isInteger(OO.maximumPacketCount) || OO.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== OO.bitrate && (!Number.isFinite(OO.bitrate) || OO.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== OO.averageBitrate && (!Number.isFinite(OO.averageBitrate) || OO.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== OO.group && !(OO.group instanceof DO) && (!Array.isArray(OO.group) || OO.group.some((OO => !(OO instanceof DO))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class RO extends kO.o {
      get target() {
        const OO = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(OO);
        const yO = this._getRootTarget();
        if ((0, kO.Ob)(yO)) throw new TypeError(OO);
        return yO
      }
      constructor(OO) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new DO, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new kO.d, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
        if (!(OO.format instanceof zO.l)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(OO.target instanceof dO.k || OO.target instanceof dO.h)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (OO.target instanceof dO.k && this._rememberTarget(OO.target), void 0 !== OO.initTarget && !(OO.initTarget instanceof dO.k) && "function" !== typeof OO.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== OO.onFinalize && "function" !== typeof OO.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = OO.format, this.Nh = OO.target, this._onFinalize = OO.onFinalize ?? null, this._initTarget = OO.initTarget ?? null, this._initTarget instanceof dO.k && this._rememberTarget(this._initTarget), this._muxer = OO.format._createMuxer(this)
      }
      _getTargetValidated(OO) {
        (0, kO.N)(this.Nh instanceof dO.h);
        const yO = this.Nh.getTarget(OO),
          EO = OO => {
            if (!(OO instanceof dO.k)) throw new TypeError("getTarget must return a Target.");
            return OO
          };
        return (0, kO.Ob)(yO) ? yO.then(EO) : EO(yO)
      }
      async _getTarget(OO) {
        (0, kO.N)(this.Nh instanceof dO.h);
        const yO = await this._getTargetValidated(OO);
        return this._emit("target", {
          target: yO,
          request: OO,
          isRoot: OO.isRoot
        }), "canceled" === this.state ? await yO._close() : this._rememberTarget(yO), yO
      }
      _rememberTarget(OO) {
        this._unfinalizedTargets.add(OO), OO.on("finalized", (() => this._unfinalizedTargets.delete(OO)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, kO.N)(null !== this._initTarget), this._initTarget instanceof dO.k) return this._initTarget;
        const OO = await this._initTarget();
        return "canceled" === this.state ? await OO._close() : this._rememberTarget(OO), OO
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Nh instanceof dO.k) return this._emit("target", {
          target: this.Nh,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Nh, this.Nh;
        const OO = {
            path: this.Nh.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          yO = this._getTargetValidated(OO),
          EO = yO => ("canceled" === this.state ? yO._close() : this._rememberTarget(yO), this._emit("target", {
            target: yO,
            request: OO,
            isRoot: !0
          }), this._rootTarget = yO, yO);
        return (0, kO.Ob)(yO) ? this._rootTargetPromise = yO.then(EO) : EO(yO)
      }
      _getRootWriter(OO) {
        return this._rootWriterPromise ??= (async () => {
          const yO = await this._getRootTarget(),
            EO = new BO.d(yO, "boolean" === typeof OO ? OO : OO(yO));
          return EO.start(), EO
        })()
      }
      addVideoTrack(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(OO instanceof nO.i)) throw new TypeError("source must be a VideoSource.");
        if (UO(yO), void 0 !== yO.rotation && ![0, 90, 180, 270].includes(yO.rotation)) throw new TypeError(`Invalid video rotation: ${yO.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== yO.flip && "boolean" !== typeof yO.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== yO.transformationMatrix && (!Array.isArray(yO.transformationMatrix) || 9 !== yO.transformationMatrix.length || !yO.transformationMatrix.every((OO => Number.isFinite(OO))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== yO.frameRate && (!Number.isFinite(yO.frameRate) || yO.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${yO.frameRate}. Must be a positive number.`);
        if (void 0 !== yO.hasOnlyKeyPackets && "boolean" !== typeof yO.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== yO.canBeTransparent && "boolean" !== typeof yO.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== yO.decoderConfig && (0, hO.ab)({
            decoderConfig: yO.decoderConfig
          }, OO._codec), void 0 !== yO.primingPacket) {
          if (!(yO.primingPacket instanceof QO.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === yO.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const EO = {
          ...yO
        };
        return EO.group ??= this.defaultTrackGroup, this._addTrack(new gO(this.tracks.length + 1, this, OO, EO))
      }
      addAudioTrack(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(OO instanceof nO.c)) throw new TypeError("source must be an AudioSource.");
        if (UO(yO), void 0 !== yO.decoderConfig && (0, hO.X)({
            decoderConfig: yO.decoderConfig
          }, OO._codec), void 0 !== yO.primingPacket) {
          if (!(yO.primingPacket instanceof QO.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === yO.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const EO = {
          ...yO
        };
        return EO.group ??= this.defaultTrackGroup, this._addTrack(new wO(this.tracks.length + 1, this, OO, EO))
      }
      addSubtitleTrack(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(OO instanceof nO.h)) throw new TypeError("source must be a SubtitleSource.");
        UO(yO);
        const EO = {
          ...yO
        };
        return EO.group ??= this.defaultTrackGroup, this._addTrack(new bO(this.tracks.length + 1, this, OO, EO))
      }
      setMetadataTags(OO) {
        if ((0, LO.k)(OO), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = OO
      }
      _addTrack(OO) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (OO.source._connectedTrack) throw new Error("Source is already used for a track.");
        const yO = this.format.getSupportedTrackCounts(),
          EO = this.tracks.reduce(((yO, EO) => yO + (EO.type === OO.type ? 1 : 0)), 0),
          kO = yO[OO.type].max;
        if (EO === kO) throw new Error(0 === kO ? `${this.format._name} does not support ${OO.type} tracks.` : `${this.format._name} does not support more than ${kO} ${OO.type} track` + (1 === kO ? "" : "s") + ".");
        const LO = yO.total.max;
        if (this.tracks.length === LO) throw new Error(`${this.format._name} does not support more than ${LO} tracks` + (1 === LO ? "" : "s") + " in total.");
        if (OO.isVideoTrack()) {
          const yO = this.format.getSupportedVideoCodecs();
          if (0 === yO.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(OO.source._codec));
          if (!yO.includes(OO.source._codec)) throw new Error(`Codec '${OO.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${yO.map((OO=>`'${OO}'`)).join(", ")}.` + this.format._codecUnsupportedHint(OO.source._codec))
        } else if (OO.isAudioTrack()) {
          const yO = this.format.getSupportedAudioCodecs();
          if (0 === yO.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(OO.source._codec));
          if (!yO.includes(OO.source._codec)) throw new Error(`Codec '${OO.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${yO.map((OO=>`'${OO}'`)).join(", ")}.` + this.format._codecUnsupportedHint(OO.source._codec))
        } else if (OO.isSubtitleTrack()) {
          const yO = this.format.getSupportedSubtitleCodecs();
          if (0 === yO.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(OO.source._codec));
          if (!yO.includes(OO.source._codec)) throw new Error(`Codec '${OO.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${yO.map((OO=>`'${OO}'`)).join(", ")}.` + this.format._codecUnsupportedHint(OO.source._codec))
        }
        return this.tracks.push(OO), OO.source._connectedTrack = OO, OO
      }
      hasEnoughTracks() {
        const OO = this.format.getSupportedTrackCounts();
        for (const EO of VO) {
          if (this.tracks.reduce(((OO, yO) => OO + (yO.type === EO ? 1 : 0)), 0) < OO[EO].min) return !1
        }
        const yO = OO.total.min;
        return !(this.tracks.length < yO)
      }
      async start() {
        const OO = this.format.getSupportedTrackCounts();
        for (const EO of VO) {
          const yO = this.tracks.reduce(((OO, yO) => OO + (yO.type === EO ? 1 : 0)), 0),
            kO = OO[EO].min;
          if (yO < kO) throw new Error(kO === OO[EO].max ? `${this.format._name} requires exactly ${kO} ${EO} track${1===kO?"":"s"}.` : `${this.format._name} requires at least ${kO} ${EO} track${1===kO?"":"s"}.`)
        }
        const yO = OO.total.min;
        if (this.tracks.length < yO) throw new Error(yO === OO.total.max ? `${this.format._name} requires exactly ${yO} track` + (1 === yO ? "" : "s") + "." : `${this.format._name} requires at least ${yO} track` + (1 === yO ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (HO.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const OO = this._mutex.acquire();
          try {
            await this._muxer.start();
            const OO = this.tracks.map((OO => OO.source._start()));
            await Promise.all(OO)
          } finally {
            (await OO)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const OO = await this._mutex.acquire();
          try {
            const OO = this.tracks.map((OO => OO.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(OO), await Promise.all([...this._unfinalizedTargets].map((OO => OO._close()))), this._unfinalizedTargets.clear()
          } finally {
            OO()
          }
        })() : void("finalized" === this.state && HO.d._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (HO.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const OO = await this._mutex.acquire();
          try {
            const OO = this.tracks.map((OO => OO.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(OO), await this._muxer.finalize(), this._rootWriterPromise) {
              const OO = await this._rootWriterPromise;
              OO.finalized || (await OO.flush(), await OO.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (yO) {
            throw this.state = "canceled", yO
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((OO => OO._close().catch((() => {}))))), this._unfinalizedTargets.clear(), OO()
          }
        })()
      }
    }
  },
  41917: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      f: () => LO
    });
    var kO = EO(41848);
    const LO = new Uint8Array(0);
    class zO {
      constructor(OO, yO, EO, kO) {
        let zO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          nO = arguments.length > 5 ? arguments[5] : void 0,
          dO = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = OO, this.type = yO, this.timestamp = EO, this.duration = kO, this.sequenceNumber = zO, OO === LO && void 0 === nO) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === nO && (nO = OO.byteLength), !(OO instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== yO && "delta" !== yO) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(EO)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(kO) || kO < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(zO)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(nO) || nO < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== dO && ("object" !== typeof dO || !dO)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== dO?.alpha && !(dO.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== dO?.alphaByteLength && (!Number.isInteger(dO.alphaByteLength) || dO.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = nO, this.sideData = dO ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === LO
      }
      get microsecondTimestamp() {
        return Math.trunc(kO.B * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(kO.B * this.duration)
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
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: OO,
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
      static fromEncodedChunk(OO, yO) {
        if (!(OO instanceof EncodedVideoChunk || OO instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const EO = new Uint8Array(OO.byteLength);
        return OO.copyTo(EO), new zO(EO, OO.type, OO.timestamp / 1e6, (OO.duration ?? 0) / 1e6, void 0, void 0, yO)
      }
      clone(OO) {
        if (void 0 !== OO && ("object" !== typeof OO || null === OO)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== OO?.data && !(OO.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== OO?.type && "key" !== OO.type && "delta" !== OO.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== OO?.timestamp && !Number.isFinite(OO.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== OO?.duration && !Number.isFinite(OO.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== OO?.sequenceNumber && !Number.isFinite(OO.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== OO?.sideData && ("object" !== typeof OO.sideData || null === OO.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new zO(OO?.data ?? this.data, OO?.type ?? this.type, OO?.timestamp ?? this.timestamp, OO?.duration ?? this.duration, OO?.sequenceNumber ?? this.sequenceNumber, this.byteLength, OO?.sideData ?? this.sideData)
      }
    }
  },
  41934: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => sO,
      e: () => tO,
      f: () => NO,
      i: () => qO,
      m: () => cO
    });
    var kO = EO(41848),
      LO = EO(41882),
      zO = function(OO, yO, EO) {
        if (null !== yO && void 0 !== yO) {
          if ("object" !== typeof yO && "function" !== typeof yO) throw new TypeError("Object expected.");
          var kO, LO;
          if (EO) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            kO = yO[Symbol.asyncDispose]
          }
          if (void 0 === kO) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            kO = yO[Symbol.dispose], EO && (LO = kO)
          }
          if ("function" !== typeof kO) throw new TypeError("Object not disposable.");
          LO && (kO = function() {
            try {
              LO.call(this)
            } catch (OO) {
              return Promise.reject(OO)
            }
          }), OO.stack.push({
            value: yO,
            dispose: kO,
            async: EO
          })
        } else EO && OO.stack.push({
          async: !0
        });
        return yO
      },
      nO = function(OO) {
        return function(yO) {
          function EO(EO) {
            yO.error = yO.hasError ? new OO(EO, yO.error, "An error was suppressed during disposal.") : EO, yO.hasError = !0
          }
          var kO, LO = 0;
          return function OO() {
            for (; kO = yO.stack.pop();) try {
              if (!kO.async && 1 === LO) return LO = 0, yO.stack.push(kO), Promise.resolve().then(OO);
              if (kO.dispose) {
                var zO = kO.dispose.call(kO.value);
                if (kO.async) return LO |= 2, Promise.resolve(zO).then(OO, (function(yO) {
                  return EO(yO), OO()
                }))
              } else LO |= 1
            } catch (nO) {
              EO(nO)
            }
            if (1 === LO) return yO.hasError ? Promise.reject(yO.error) : Promise.resolve();
            if (yO.hasError) throw yO.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(OO, yO, EO) {
        var kO = new Error(EO);
        return kO.name = "SuppressedError", kO.error = OO, kO.suppressed = yO, kO
      });
    (0, kO.pc)();
    let dO = -1 / 0,
      BO = -1 / 0,
      HO = null;
    "undefined" !== typeof FinalizationRegistry && (HO = new FinalizationRegistry((OO => {
      const yO = performance.now();
      "video" === OO.type ? (yO - dO >= 1e3 && (LO.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), dO = yO), "undefined" !== typeof VideoFrame && OO.data instanceof VideoFrame && OO.data.close()) : (yO - BO >= 1e3 && (LO.d._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), BO = yO), "undefined" !== typeof AudioData && OO.data instanceof AudioData && OO.data.close())
    })));
    class QO {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const hO = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      VO = new Set(hO);
    class tO {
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
        return Math.trunc(kO.B * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(kO.B * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(OO, yO) {
        if (this._closed = !1, OO instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && OO instanceof SharedArrayBuffer || ArrayBuffer.isView(OO)) {
          if (!yO || "object" !== typeof yO) throw new TypeError("init must be an object.");
          if (void 0 === yO.format || !VO.has(yO.format)) throw new TypeError("init.format must be one of: " + hO.join(", "));
          if (!Number.isInteger(yO.codedWidth) || yO.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(yO.codedHeight) || yO.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== yO.rotation && ![0, 90, 180, 270].includes(yO.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== yO.flip && "boolean" !== typeof yO.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(yO.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== yO.duration && (!Number.isFinite(yO.duration) || yO.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== yO.layout) {
            if (!Array.isArray(yO.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const OO of yO.layout) {
              if (!OO || "object" !== typeof OO || Array.isArray(OO)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(OO.offset) || OO.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(OO.stride) || OO.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== yO.visibleRect && (0, kO.md)(yO.visibleRect, "init.visibleRect"), void 0 !== yO.displayWidth && (!Number.isInteger(yO.displayWidth) || yO.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== yO.displayHeight && (!Number.isInteger(yO.displayHeight) || yO.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== yO.displayWidth !== (void 0 !== yO.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = yO.format, this.rotation = yO.rotation ?? 0, this.flip = yO.flip ?? !1, this.timestamp = yO.timestamp, this.duration = yO.duration ?? 0;
          const EO = yO.layout ?? fO(yO.format, yO.codedWidth, yO.codedHeight);
          let LO = yO.colorSpace ?? null;
          null === LO && (LO = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: yO.visibleRect?.left ?? 0,
            top: yO.visibleRect?.top ?? 0,
            width: yO.visibleRect?.width ?? yO.codedWidth,
            height: yO.visibleRect?.height ?? yO.codedHeight
          }, void 0 !== yO.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? yO.displayWidth : yO.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? yO.displayHeight : yO.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = yO._doNotCopy ? (0, kO.gd)(OO) : (0, kO.gd)(OO).slice(), this._layout = EO, this.colorSpace = new UO(LO)
        } else if ("undefined" !== typeof VideoFrame && OO instanceof VideoFrame) {
          if (void 0 !== yO?.rotation && ![0, 90, 180, 270].includes(yO.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== yO?.flip && "boolean" !== typeof yO.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== yO?.timestamp && !Number.isFinite(yO?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== yO?.duration && (!Number.isFinite(yO.duration) || yO.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== yO?.visibleRect && (0, kO.md)(yO.visibleRect, "init.visibleRect"), this._data = OO, this._layout = null, this.format = OO.format, this.visibleRect = {
            left: OO.visibleRect?.x ?? 0,
            top: OO.visibleRect?.y ?? 0,
            width: OO.visibleRect?.width ?? OO.codedWidth,
            height: OO.visibleRect?.height ?? OO.codedHeight
          }, this.rotation = yO?.rotation ?? 0, this.flip = yO?.flip ?? !1, this.squarePixelWidth = OO.displayWidth, this.squarePixelHeight = OO.displayHeight, this.timestamp = yO?.timestamp ?? OO.timestamp / 1e6, this.duration = yO?.duration ?? (OO.duration ?? 0) / 1e6, this.colorSpace = new UO(OO.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && OO instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && OO instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && OO instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && OO instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && OO instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && OO instanceof OffscreenCanvas) {
          if (!yO || "object" !== typeof yO) throw new TypeError("init must be an object.");
          if (void 0 !== yO.rotation && ![0, 90, 180, 270].includes(yO.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== yO.flip && "boolean" !== typeof yO.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(yO.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== yO.duration && (!Number.isFinite(yO.duration) || yO.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== yO.visibleRect && (0, kO.md)(yO.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new tO(new VideoFrame(OO, {
            timestamp: Math.trunc(yO.timestamp * kO.B),
            duration: Math.trunc((yO.duration ?? 0) * kO.B) || void 0,
            visibleRect: yO.visibleRect && {
              x: yO.visibleRect.left,
              y: yO.visibleRect.top,
              width: yO.visibleRect.width,
              height: yO.visibleRect.height
            }
          }), yO);
          let EO = 0,
            LO = 0;
          if ("naturalWidth" in OO ? (EO = OO.naturalWidth, LO = OO.naturalHeight) : "videoWidth" in OO ? (EO = OO.videoWidth, LO = OO.videoHeight) : "width" in OO && (EO = Number(OO.width), LO = Number(OO.height)), !EO || !LO) throw new TypeError("Could not determine dimensions.");
          const zO = yO.visibleRect ?? {
              left: 0,
              top: 0,
              width: EO,
              height: LO
            },
            nO = new OffscreenCanvas(zO.width, zO.height),
            dO = nO.getContext("2d", {
              alpha: (0, kO.yb)(),
              willReadFrequently: !0
            });
          if (!dO) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          dO.drawImage(OO, -zO.left, -zO.top), this._data = nO, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: zO.width,
            height: zO.height
          }, this.squarePixelWidth = zO.width, this.squarePixelHeight = zO.height, this.rotation = yO.rotation ?? 0, this.flip = yO.flip ?? !1, this.timestamp = yO.timestamp, this.duration = yO.duration ?? 0, this.colorSpace = new UO({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(OO instanceof QO)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!yO || "object" !== typeof yO) throw new TypeError("init must be an object.");
          if (void 0 !== yO.rotation && ![0, 90, 180, 270].includes(yO.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== yO.flip && "boolean" !== typeof yO.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(yO.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== yO.duration && (!Number.isFinite(yO.duration) || yO.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = OO, OO._referenceCount++, this.format = OO.getFormat(), null !== this.format && !hO.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: OO.getCodedWidth(),
              height: OO.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = OO.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = OO.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = yO.rotation ?? 0, this.flip = yO.flip ?? !1, this.timestamp = yO.timestamp, this.duration = yO.duration ?? 0, this.colorSpace = OO.getColorSpace()
        }
        this.encodeOptions = yO?.encodeOptions ?? {}, this.pixelAspectRatio = (0, kO.Xc)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), HO?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, kO.N)(null !== this._data), this._data instanceof QO ? new tO(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : RO(this._data) ? new tO(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, kO.N)(this._layout), new tO(this._data, {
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
        })) : new tO(this._data, {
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
        this._closed || (HO?.unregister(this), this._data instanceof QO ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : RO(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (FO(OO), this._closed) throw new Error("VideoSample is closed.");
        if (null == (OO.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (RO(this._data)) return this._data.allocationSize(OO);
        return ZO(this, OO).allocationSize
      }
      async copyTo(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, kO.sb)(OO)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (FO(yO), this._closed) throw new Error("VideoSample is closed.");
        if (null == (yO.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, kO.N)(null !== this._data), RO(this._data)) return this._data.copyTo(OO, yO);
        if (yO.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(yO.format)) {
          if (!(this._data instanceof QO)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const EO = this.toVideoFrame(),
              kO = await EO.copyTo(OO, yO);
            return EO.close(), kO
          } {
            const EO = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const kO = zO(EO, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, yO.colorSpace ?? "srgb"), !1);
              if (!(kO instanceof tO)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(kO.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${kO.format}' instead.`);
              return await kO.copyTo(OO, yO)
            } catch (VO) {
              EO.error = VO, EO.hasError = !0
            } finally {
              nO(EO)
            }
          }
        }
        const EO = ZO(this, yO);
        (0, kO.N)(this.format);
        const LO = (0, kO.gd)(OO);
        if (LO.byteLength < EO.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${EO.allocationSize}, Available: ${LO.byteLength}`);
        const dO = GO(this.format);
        let BO;
        if (this._data instanceof QO) {
          let OO = this._data.getDataPlanes();
          if ((0, kO.Ob)(OO) && (OO = await OO), !Array.isArray(OO) || OO.some((OO => !(OO.data instanceof Uint8Array) || !Number.isInteger(OO.stride) || OO.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          BO = OO
        } else if (this._data instanceof Uint8Array)(0, kO.N)(this._layout), (0, kO.N)(this._layout.length === dO.length), BO = this._layout.map(((OO, yO) => {
          const EO = Math.ceil(this.codedHeight / dO[yO].heightDivisor);
          return {
            data: this._data.subarray(OO.offset, OO.offset + OO.stride * EO),
            stride: OO.stride
          }
        }));
        else {
          const OO = this._data.getContext("2d");
          (0, kO.N)(OO);
          const yO = OO.getImageData(0, 0, this.codedWidth, this.codedHeight);
          BO = [{
            data: (0, kO.gd)(yO.data),
            stride: 4 * this.codedWidth
          }]
        }
        const HO = [],
          hO = dO.length;
        for (let kO = 0; kO < hO; kO++) {
          const OO = EO.computedLayouts[kO],
            yO = BO[kO].stride,
            zO = BO[kO].data;
          let nO = OO.sourceTop * yO;
          nO += OO.sourceLeftBytes;
          let dO = OO.destinationOffset;
          const QO = OO.sourceWidthBytes,
            hO = {
              offset: dO,
              stride: OO.destinationStride
            };
          for (let EO = 0; EO < OO.sourceHeight; EO++) {
            if (nO + QO > zO.byteLength) throw new Error("Source buffer OOB read.");
            if (dO + QO > LO.byteLength) throw new Error("Destination buffer OOB write.");
            const EO = zO.subarray(nO, nO + QO);
            LO.set(EO, dO), nO += yO, dO += OO.destinationStride
          }
          HO.push(hO)
        }
        if (void 0 !== yO.format) {
          const OO = this.format.startsWith("RGB") !== yO.format.startsWith("RGB"),
            kO = this.format.includes("X") && yO.format.includes("A");
          if (OO || kO)
            for (let yO = 0; yO < EO.allocationSize; yO += 4) {
              if (OO) {
                const OO = LO[yO],
                  EO = LO[yO + 2];
                LO[yO] = EO, LO[yO + 2] = OO
              }
              kO && (LO[yO + 3] = 255)
            }
        }
        return HO
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, kO.N)(null !== this._data), this._data instanceof QO) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const OO = this._data.getDataPlanes();
          if ((0, kO.Ob)(OO)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const yO = OO.reduce(((OO, yO) => OO + yO.data.byteLength), 0),
            EO = new Uint8Array(yO);
          let LO = 0;
          const zO = [];
          for (const kO of OO) EO.set(kO.data, LO), zO.push(LO), LO += kO.data.byteLength;
          return new VideoFrame(EO, {
            format: this.format,
            layout: OO.map(((OO, yO) => ({
              offset: zO[yO],
              stride: OO.stride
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
        return RO(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, kO.N)(this._layout), new VideoFrame(this._data, {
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
      draw(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
        let HO = 0,
          QO = 0,
          hO = this.displayWidth,
          VO = this.displayHeight,
          tO = 0,
          gO = 0,
          wO = this.displayWidth,
          bO = this.displayHeight;
        if (void 0 !== zO ? (HO = yO, QO = EO, hO = kO, VO = LO, tO = zO, gO = nO, void 0 !== dO ? (wO = dO, bO = BO) : (wO = hO, bO = VO)) : (tO = yO, gO = EO, void 0 !== kO && (wO = kO, bO = LO)), !("undefined" !== typeof CanvasRenderingContext2D && OO instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && OO instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(HO)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(QO)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(hO) || hO < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(VO) || VO < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(tO)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(gO)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(wO) || wO < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(bO) || bO < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: HO,
          sy: QO,
          sWidth: hO,
          sHeight: VO
        } = this._unmapSourceRegion(HO, QO, hO, VO, this.rotation, this.flip));
        const DO = this.toCanvasImageSource();
        OO.save();
        const UO = tO + wO / 2,
          RO = gO + bO / 2;
        OO.translate(UO, RO), this.flip && OO.scale(-1, 1), OO.rotate(this.rotation * Math.PI / 180);
        const KO = this.rotation % 180 === 0 ? 1 : wO / bO;
        OO.scale(1 / KO, KO), OO.drawImage(DO, HO, QO, hO, VO, -wO / 2, -bO / 2, wO, bO), OO.restore()
      }
      drawWithFit(OO, yO) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && OO instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && OO instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!yO || "object" !== typeof yO) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(yO.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== yO.rotation && ![0, 90, 180, 270].includes(yO.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== yO.flip && "boolean" !== typeof yO.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== yO.crop && cO(yO.crop, "options.");
        const EO = OO.canvas.width,
          kO = OO.canvas.height,
          LO = yO.rotation ?? this.rotation,
          zO = yO.flip ?? this.flip,
          [nO, dO] = LO % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let BO, HO, QO, hO, VO = yO.crop;
        VO && (VO = KO(VO, nO, dO));
        const {
          sx: tO,
          sy: gO,
          sWidth: wO,
          sHeight: bO
        } = this._unmapSourceRegion(yO.crop?.left ?? 0, yO.crop?.top ?? 0, yO.crop?.width ?? nO, yO.crop?.height ?? dO, LO, zO);
        if ("fill" === yO.fit) BO = 0, HO = 0, QO = EO, hO = kO;
        else {
          const [OO, LO] = yO.crop ? [yO.crop.width, yO.crop.height] : [nO, dO], zO = "contain" === yO.fit ? Math.min(EO / OO, kO / LO) : Math.max(EO / OO, kO / LO);
          QO = OO * zO, hO = LO * zO, BO = (EO - QO) / 2, HO = (kO - hO) / 2
        }
        OO.save();
        const DO = LO % 180 === 0 ? 1 : QO / hO;
        OO.translate(EO / 2, kO / 2), zO && OO.scale(-1, 1), OO.rotate(LO * Math.PI / 180), OO.scale(1 / DO, DO), OO.translate(-EO / 2, -kO / 2), OO.drawImage(this.toCanvasImageSource(), tO, gO, wO, bO, BO, HO, QO, hO), OO.restore()
      }
      _unmapSourceRegion(OO, yO, EO, kO, LO, zO) {
        if (zO) {
          OO = (LO % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - OO - EO
        }
        return 90 === LO ? [OO, yO, EO, kO] = [yO, this.squarePixelHeight - OO - EO, kO, EO] : 180 === LO ? [OO, yO] = [this.squarePixelWidth - OO - EO, this.squarePixelHeight - yO - kO] : 270 === LO && ([OO, yO, EO, kO] = [this.squarePixelWidth - yO - kO, OO, kO, EO]), {
          sx: OO,
          sy: yO,
          sWidth: EO,
          sHeight: kO
        }
      }
      _drawWithFitAndMipmapping(OO, yO, EO) {
        const kO = OO.width,
          LO = OO.height,
          [zO, nO] = EO.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          dO = EO.crop ? EO.crop.width : zO,
          BO = EO.crop ? EO.crop.height : nO;
        let HO = 0;
        2 * kO < dO && 2 * LO < BO && (HO = Math.floor(Math.log2(Math.min(dO / kO, BO / LO))));
        const QO = kO * 2 ** HO,
          hO = LO * 2 ** HO,
          {
            canvas: VO,
            context: tO,
            isNew: gO
          } = HO > 0 ? DO(QO, hO) : {
            canvas: OO,
            context: yO,
            isNew: EO.targetIsFresh
          };
        tO.imageSmoothingQuality = "high", EO.fillBlack ? (tO.fillStyle = "black", tO.fillRect(0, 0, QO, hO)) : gO || tO.clearRect(0, 0, QO, hO), this.drawWithFit(tO, {
          fit: EO.fit,
          rotation: EO.rotation,
          flip: EO.flip,
          crop: EO.crop
        }), tO.globalCompositeOperation = "copy";
        for (let wO = HO; wO > 1; wO--) {
          const OO = kO * 2 ** wO,
            yO = LO * 2 ** wO;
          tO.drawImage(VO, 0, 0, OO, yO, 0, 0, OO / 2, yO / 2)
        }
        tO.globalCompositeOperation = "source-over", HO > 0 && (yO.imageSmoothingQuality = "high", yO.globalCompositeOperation = "copy", yO.drawImage(VO, 0, 0, 2 * kO, 2 * LO, 0, 0, kO, LO), yO.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, kO.N)(null !== this._data), this._data instanceof QO || this._data instanceof Uint8Array) {
          const OO = this.toVideoFrame();
          return queueMicrotask((() => OO.close())), OO
        }
        return this._data
      }
      async transform(OO) {
        if (!OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
        if (void 0 !== OO.width && (!Number.isInteger(OO.width) || OO.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== OO.height && (!Number.isInteger(OO.height) || OO.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== OO.roundDimensionsTo && (!Number.isInteger(OO.roundDimensionsTo) || OO.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== OO.fit && !["fill", "contain", "cover"].includes(OO.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== OO.width && void 0 !== OO.height && void 0 === OO.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== OO.rotate && ![0, 90, 180, 270].includes(OO.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== OO.flip && "boolean" !== typeof OO.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== OO.crop && cO(OO.crop, "options."), void 0 !== OO.alpha && !["keep", "discard"].includes(OO.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: yO,
          flip: EO
        } = (0, kO.fb)(this.rotation, this.flip, OO.rotate ?? 0, OO.flip ?? !1), [LO, zO] = yO % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let nO = OO.crop;
        nO && (nO = KO(nO, LO, zO));
        const dO = nO ? nO.width : LO,
          BO = nO ? nO.height : zO,
          HO = dO / BO;
        let QO, hO;
        void 0 !== OO.width && void 0 === OO.height ? (QO = OO.width, hO = QO / HO) : void 0 === OO.width && void 0 !== OO.height ? (hO = OO.height, QO = hO * HO) : void 0 !== OO.width && void 0 !== OO.height ? (QO = OO.width, hO = OO.height) : (QO = dO, hO = BO), QO = (0, kO.Hc)(QO, OO.roundDimensionsTo ?? 1), hO = (0, kO.Hc)(hO, OO.roundDimensionsTo ?? 1);
        const VO = {
          width: QO,
          height: hO,
          fit: OO.fit ?? "fill",
          rotation: yO,
          flip: EO,
          crop: nO ?? {
            left: 0,
            top: 0,
            width: LO,
            height: zO
          },
          alpha: OO.alpha ?? "keep"
        };
        for (const tO of gO) {
          let OO = tO(this, VO);
          if ((0, kO.Ob)(OO) && (OO = await OO), null !== OO) return OO
        }
        const {
          canvas: wO,
          context: bO,
          isNew: UO
        } = DO(VO.width, VO.height);
        return this._drawWithFitAndMipmapping(wO, bO, {
          fit: VO.fit,
          rotation: VO.rotation,
          flip: VO.flip,
          crop: VO.crop,
          targetIsFresh: UO,
          fillBlack: "discard" === VO.alpha
        }), new tO(wO, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(OO) {
        if (![0, 90, 180, 270].includes(OO)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = OO
      }
      setFlip(OO) {
        if ("boolean" !== typeof OO) throw new TypeError("newFlip must be a boolean.");
        this.flip = OO
      }
      setTimestamp(OO) {
        if (!Number.isFinite(OO)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = OO
      }
      setDuration(OO) {
        if (!Number.isFinite(OO) || OO < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = OO
      }
      setEncodeOptions(OO) {
        if (!OO || "object" !== typeof OO) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = OO
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const gO = [],
      wO = [];
    let bO = 0;
    const DO = (OO, yO) => {
      for (const kO of wO)
        if (kO.canvas.width === OO && kO.canvas.height === yO) return kO.age = bO++, {
          canvas: kO.canvas,
          context: kO.context,
          isNew: !1
        };
      let EO;
      if ("undefined" !== typeof OffscreenCanvas) EO = new OffscreenCanvas(OO, yO);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        EO = document.createElement("canvas"), EO.width = OO, EO.height = yO
      }
      const LO = EO.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!LO) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return wO.length >= 3 && wO.splice((0, kO.L)(wO, (OO => OO.age)), 1), wO.push({
        canvas: EO,
        context: LO,
        age: bO++
      }), {
        canvas: EO,
        context: LO,
        isNew: !0
      }
    };
    class UO {
      constructor(OO) {
        if (void 0 !== OO) {
          if (!OO || "object" !== typeof OO) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const yO = Object.keys(kO.h);
          if (null != OO.primaries && !yO.includes(OO.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${yO.join(", ")}.`);
          const EO = Object.keys(kO.C);
          if (null != OO.transfer && !EO.includes(OO.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${EO.join(", ")}.`);
          const LO = Object.keys(kO.t);
          if (null != OO.matrix && !LO.includes(OO.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${LO.join(", ")}.`);
          if (null != OO.fullRange && "boolean" !== typeof OO.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = OO?.primaries ?? null, this.transfer = OO?.transfer ?? null, this.matrix = OO?.matrix ?? null, this.fullRange = OO?.fullRange ?? null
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
    const RO = OO => "undefined" !== typeof VideoFrame && OO instanceof VideoFrame,
      KO = (OO, yO, EO) => {
        const LO = Math.min(OO.left, yO),
          zO = Math.min(OO.top, EO),
          nO = Math.min(OO.width, yO - LO),
          dO = Math.min(OO.height, EO - zO);
        return (0, kO.N)(nO >= 0), (0, kO.N)(dO >= 0), {
          left: LO,
          top: zO,
          width: nO,
          height: dO
        }
      },
      cO = (OO, yO) => {
        if (!OO || "object" !== typeof OO) throw new TypeError(yO + "crop, when provided, must be an object.");
        if (!Number.isInteger(OO.left) || OO.left < 0) throw new TypeError(yO + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(OO.top) || OO.top < 0) throw new TypeError(yO + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(OO.width) || OO.width < 0) throw new TypeError(yO + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(OO.height) || OO.height < 0) throw new TypeError(yO + "crop.height must be a non-negative integer.")
      },
      FO = OO => {
        if (!OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
        if (void 0 !== OO.colorSpace && !["display-p3", "srgb"].includes(OO.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== OO.format && "string" !== typeof OO.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== OO.layout) {
          if (!Array.isArray(OO.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const yO of OO.layout) {
            if (!yO || "object" !== typeof yO) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(yO.offset) || yO.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(yO.stride) || yO.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== OO.rect) {
          if (!OO.rect || "object" !== typeof OO.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== OO.rect.x && (!Number.isInteger(OO.rect.x) || OO.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== OO.rect.y && (!Number.isInteger(OO.rect.y) || OO.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== OO.rect.width && (!Number.isInteger(OO.rect.width) || OO.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== OO.rect.height && (!Number.isInteger(OO.rect.height) || OO.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      fO = (OO, yO, EO) => {
        const kO = GO(OO),
          LO = [];
        let zO = 0;
        for (const nO of kO) {
          const OO = Math.ceil(yO / nO.widthDivisor),
            kO = Math.ceil(EO / nO.heightDivisor),
            dO = OO * nO.sampleBytes,
            BO = dO * kO;
          LO.push({
            offset: zO,
            stride: dO
          }), zO += BO
        }
        return LO
      },
      GO = OO => {
        const yO = (OO, yO, EO, kO, LO) => {
          const zO = [{
            sampleBytes: OO,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: yO,
            widthDivisor: EO,
            heightDivisor: kO
          }, {
            sampleBytes: yO,
            widthDivisor: EO,
            heightDivisor: kO
          }];
          return LO && zO.push({
            sampleBytes: OO,
            widthDivisor: 1,
            heightDivisor: 1
          }), zO
        };
        switch (OO) {
          case "I420":
            return yO(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return yO(2, 2, 2, 2, !1);
          case "I420A":
            return yO(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return yO(2, 2, 2, 2, !0);
          case "I422":
            return yO(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return yO(2, 2, 2, 1, !1);
          case "I422A":
            return yO(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return yO(2, 2, 2, 1, !0);
          case "I444":
            return yO(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return yO(2, 2, 1, 1, !1);
          case "I444A":
            return yO(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return yO(2, 2, 1, 1, !0);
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
            (0, kO.M)(OO), (0, kO.N)(!1)
        }
      },
      ZO = (OO, yO) => {
        const EO = {
            left: 0,
            top: 0,
            width: OO.codedWidth,
            height: OO.codedHeight
          },
          kO = yO.rect,
          LO = vO(EO, kO, OO.codedWidth, OO.codedHeight, OO.format),
          zO = yO.layout;
        let nO;
        if (yO.format && yO.format !== OO.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(yO.format)) throw new Error("NotSupportedError: Invalid destination format.");
          nO = yO.format
        } else nO = OO.format;
        return pO(LO, nO, zO)
      },
      vO = (OO, yO, EO, kO, LO) => {
        const zO = {
          ...OO
        };
        if (void 0 !== yO) {
          if (0 === yO.width || 0 === yO.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((yO.x || 0) + (yO.width || 0) > EO) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((yO.y || 0) + (yO.height || 0) > kO) throw new TypeError("visibleRect exceeds codedHeight.");
          zO.x = yO.x || 0, zO.y = yO.y || 0, zO.width = yO.width || 0, zO.height = yO.height || 0
        }
        if (!JO(LO, zO)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return zO
      },
      JO = (OO, yO) => {
        if (null === OO) return !0;
        const EO = GO(OO);
        for (let kO = 0; kO < EO.length; kO++) {
          const OO = EO[kO],
            LO = OO.widthDivisor,
            zO = OO.heightDivisor;
          if ((yO.x || 0) % LO !== 0) return !1;
          if ((yO.y || 0) % zO !== 0) return !1
        }
        return !0
      },
      pO = (OO, yO, EO) => {
        const kO = GO(yO),
          LO = kO.length;
        if (void 0 !== EO && EO.length !== LO) throw new TypeError(`Layout must have ${LO} planes.`);
        let zO = 0;
        const nO = [],
          dO = [];
        for (let BO = 0; BO < LO; BO++) {
          const yO = kO[BO],
            LO = yO.sampleBytes,
            HO = yO.widthDivisor,
            QO = yO.heightDivisor,
            hO = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (hO.sourceTop = Math.ceil(Math.trunc(OO.y || 0) / QO), hO.sourceHeight = Math.ceil(Math.trunc(OO.height || 0) / QO), hO.sourceLeftBytes = Math.floor(Math.trunc(OO.x || 0) / HO) * LO, hO.sourceWidthBytes = Math.floor(Math.trunc(OO.width || 0) / HO) * LO, void 0 !== EO) {
            const OO = EO[BO];
            if (OO.stride < hO.sourceWidthBytes) throw new TypeError(`Stride for plane ${BO} is too small.`);
            hO.destinationOffset = OO.offset, hO.destinationStride = OO.stride
          } else hO.destinationOffset = zO, hO.destinationStride = hO.sourceWidthBytes;
          const VO = hO.destinationStride * hO.sourceHeight + hO.destinationOffset;
          if (VO > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          dO.push(VO), zO = Math.max(zO, VO);
          for (let OO = 0; OO < BO; OO++) {
            const yO = nO[OO];
            if (!(dO[BO] <= yO.destinationOffset || dO[OO] <= hO.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          nO.push(hO)
        }
        return {
          allocationSize: zO,
          computedLayouts: nO
        }
      },
      mO = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class jO {
      constructor() {
        this._referenceCount = 0
      }
    }
    class sO {
      get microsecondTimestamp() {
        return Math.trunc(kO.B * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(kO.B * this.duration)
      }
      constructor(OO) {
        if (this._closed = !1, uO(OO)) {
          if (null === OO.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = OO, this.format = OO.format, this.sampleRate = OO.sampleRate, this.numberOfFrames = OO.numberOfFrames, this.numberOfChannels = OO.numberOfChannels, this.timestamp = OO.timestamp / 1e6, this.duration = OO.numberOfFrames / OO.sampleRate
        } else if (OO instanceof jO) {
          if (this._data = OO, OO._referenceCount++, this.format = OO.getFormat(), !mO.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = OO.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = OO.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = OO.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = OO.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!OO || "object" !== typeof OO) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!mO.has(OO.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(OO.sampleRate) || OO.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(OO.numberOfChannels) || 0 === OO.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(OO?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const yO = OO.data.byteLength / (oO(OO.format) * OO.numberOfChannels);
          if (!Number.isInteger(yO)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let EO;
          if (this.format = OO.format, this.sampleRate = OO.sampleRate, this.numberOfFrames = yO, this.numberOfChannels = OO.numberOfChannels, this.timestamp = OO.timestamp, this.duration = yO / OO.sampleRate, OO.data instanceof ArrayBuffer) EO = new Uint8Array(OO.data);
          else {
            if (!ArrayBuffer.isView(OO.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            EO = new Uint8Array(OO.data.buffer, OO.data.byteOffset, OO.data.byteLength)
          }
          const kO = this.numberOfFrames * this.numberOfChannels * oO(this.format);
          if (EO.byteLength < kO) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = EO
        }
        HO?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(OO) {
        if (!OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
        if (!Number.isInteger(OO.planeIndex) || OO.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== OO.format && !mO.has(OO.format)) throw new TypeError("Invalid format.");
        if (void 0 !== OO.frameOffset && (!Number.isInteger(OO.frameOffset) || OO.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== OO.frameCount && (!Number.isInteger(OO.frameCount) || OO.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const yO = OO.format ?? this.format,
          EO = OO.frameOffset ?? 0;
        if (EO >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const kO = void 0 !== OO.frameCount ? OO.frameCount : this.numberOfFrames - EO;
        if (kO > this.numberOfFrames - EO) throw new RangeError("frameCount out of range");
        const LO = oO(yO),
          zO = iO(yO);
        if (zO && OO.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!zO && 0 !== OO.planeIndex) throw new RangeError("planeIndex out of range");
        return (zO ? kO : kO * this.numberOfChannels) * LO
      }
      copyTo(OO, yO) {
        if (!(0, kO.sb)(OO)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!yO || "object" !== typeof yO) throw new TypeError("options must be an object.");
        if (!Number.isInteger(yO.planeIndex) || yO.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== yO.format && !mO.has(yO.format)) throw new TypeError("Invalid format.");
        if (void 0 !== yO.frameOffset && (!Number.isInteger(yO.frameOffset) || yO.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== yO.frameCount && (!Number.isInteger(yO.frameCount) || yO.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: EO,
          frameCount: LO,
          frameOffset: zO
        } = yO;
        let {
          planeIndex: nO
        } = yO, dO = this.format;
        const BO = EO ?? this.format;
        if (!BO) throw new Error("Destination format not determined");
        const HO = this.numberOfFrames,
          QO = this.numberOfChannels,
          hO = zO ?? 0;
        if (hO >= HO) throw new RangeError("frameOffset out of range");
        const VO = void 0 !== LO ? LO : HO - hO;
        if (VO > HO - hO) throw new RangeError("frameCount out of range");
        const tO = oO(BO),
          gO = iO(BO);
        if (gO && nO >= QO) throw new RangeError("planeIndex out of range");
        if (!gO && 0 !== nO) throw new RangeError("planeIndex out of range");
        const wO = (gO ? VO : VO * QO) * tO;
        if (OO.byteLength < wO) throw new RangeError("Destination buffer is too small");
        const bO = (0, kO.fd)(OO),
          DO = TO(BO);
        if (uO(this._data)) {
          if ((0, kO.Tb)() && QO > 2 && BO !== dO) return void xO(this._data, bO, dO, BO, QO, nO, hO, VO);
          try {
            return void this._data.copyTo(OO, {
              planeIndex: nO,
              frameOffset: hO,
              frameCount: VO,
              format: BO
            })
          } catch (fO) {
            if ("f32-planar" === BO) throw fO;
            dO = "f32-planar"
          }
        }
        const UO = lO(dO),
          RO = oO(dO),
          KO = iO(dO);
        let cO;
        if (this._data instanceof jO) {
          const OO = OO => {
            const yO = this._data.getDataPlane(OO);
            if (!(yO instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const EO = HO * RO * (KO ? 1 : QO);
            if (yO.byteLength !== EO) throw new TypeError(`Data plane ${OO} has invalid size. Expected exactly ${EO} bytes, got ${yO.byteLength} bytes.`);
            return yO
          };
          if (KO)
            if (gO) cO = OO(nO), nO = 0;
            else {
              cO = new Uint8Array(HO * RO * QO);
              for (let yO = 0; yO < QO; yO++) {
                const EO = OO(yO);
                cO.set(EO, yO * HO * RO)
              }
            }
          else cO = OO(0)
        } else if (this._data instanceof Uint8Array) cO = this._data;
        else if ((0, kO.N)("f32-planar" === dO), gO) cO = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: nO
        })), this._data.copyTo(cO, {
          format: "f32-planar",
          planeIndex: nO
        }), nO = 0;
        else {
          cO = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * QO);
          for (let OO = 0; OO < QO; OO++) this._data.copyTo(cO.subarray(OO * HO * RO, (OO + 1) * HO * RO), {
            format: "f32-planar",
            planeIndex: OO
          })
        }
        const FO = (0, kO.fd)(cO);
        for (let kO = 0; kO < VO; kO++)
          if (gO) {
            let OO;
            OO = KO ? (nO * HO + (kO + hO)) * RO : ((kO + hO) * QO + nO) * RO;
            DO(bO, kO * tO, UO(FO, OO))
          } else
            for (let OO = 0; OO < QO; OO++) {
              let yO;
              yO = KO ? (OO * HO + (kO + hO)) * RO : ((kO + hO) * QO + OO) * RO;
              DO(bO, (kO * QO + OO) * tO, UO(FO, yO))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof jO) {
          const OO = new sO(this._data);
          return OO.setTimestamp(this.timestamp), OO
        }
        if (uO(this._data)) {
          const OO = new sO(this._data.clone());
          return OO.setTimestamp(this.timestamp), OO
        }
        return new sO({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(OO) || OO < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(yO) || yO < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (OO > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (yO > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (yO < OO) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const EO = yO - OO,
          kO = oO(this.format);
        let LO;
        if (iO(this.format)) {
          const yO = EO * kO;
          if (LO = new Uint8Array(yO * this.numberOfChannels), EO > 0)
            for (let kO = 0; kO < this.numberOfChannels; kO++) this.copyTo(LO.subarray(kO * yO, (kO + 1) * yO), {
              planeIndex: kO,
              format: this.format,
              frameOffset: OO,
              frameCount: EO
            })
        } else LO = new Uint8Array(EO * this.numberOfChannels * kO), EO > 0 && this.copyTo(LO, {
          planeIndex: 0,
          format: this.format,
          frameOffset: OO,
          frameCount: EO
        });
        return new sO({
          data: LO,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + OO / this.sampleRate
        })
      }
      close() {
        this._closed || (HO?.unregister(this), this._data instanceof jO ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : uO(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof jO ? this._createAudioDataFromData() : uO(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (iO(this.format)) {
          const OO = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            yO = new ArrayBuffer(OO * this.numberOfChannels);
          for (let EO = 0; EO < this.numberOfChannels; EO++) this.copyTo(new Uint8Array(yO, EO * OO, OO), {
            planeIndex: EO,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: yO
          })
        } {
          const OO = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(OO, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: OO
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const OO = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          yO = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let EO = 0; EO < this.numberOfChannels; EO++) this.copyTo(yO, {
          planeIndex: EO,
          format: "f32-planar"
        }), OO.copyToChannel(yO, EO);
        return OO
      }
      setTimestamp(OO) {
        if (!Number.isFinite(OO)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = OO
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(OO, yO) {
        if (!(OO instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const EO = OO.numberOfChannels,
          kO = OO.sampleRate,
          LO = OO.length,
          zO = Math.floor(24e4 / EO);
        let nO = 0,
          dO = LO;
        for (; dO > 0;) {
          const LO = Math.min(zO, dO),
            BO = new Float32Array(EO * LO);
          for (let yO = 0; yO < EO; yO++) OO.copyFromChannel(BO.subarray(yO * LO, (yO + 1) * LO), yO, nO);
          yield new sO({
            format: "f32-planar",
            sampleRate: kO,
            numberOfFrames: LO,
            numberOfChannels: EO,
            timestamp: yO + nO / kO,
            data: BO
          }), nO += LO, dO -= LO
        }
      }
      static fromAudioBuffer(OO, yO) {
        if (!(OO instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const EO = OO.numberOfChannels,
          kO = OO.sampleRate,
          LO = OO.length,
          zO = Math.floor(24e4 / EO);
        let nO = 0,
          dO = LO;
        const BO = [];
        for (; dO > 0;) {
          const LO = Math.min(zO, dO),
            HO = new Float32Array(EO * LO);
          for (let yO = 0; yO < EO; yO++) OO.copyFromChannel(HO.subarray(yO * LO, (yO + 1) * LO), yO, nO);
          const QO = new sO({
            format: "f32-planar",
            sampleRate: kO,
            numberOfFrames: LO,
            numberOfChannels: EO,
            timestamp: yO + nO / kO,
            data: HO
          });
          BO.push(QO), nO += LO, dO -= LO
        }
        return BO
      }
    }
    const oO = OO => {
        switch (OO) {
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
      iO = OO => {
        switch (OO) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      lO = OO => {
        switch (OO) {
          case "u8":
          case "u8-planar":
            return (OO, yO) => (OO.getUint8(yO) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (OO, yO) => OO.getInt16(yO, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (OO, yO) => OO.getInt32(yO, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (OO, yO) => OO.getFloat32(yO, !0)
        }
      },
      TO = OO => {
        switch (OO) {
          case "u8":
          case "u8-planar":
            return (OO, yO, EO) => OO.setUint8(yO, (0, kO.Y)(Math.round(128 * EO) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (OO, yO, EO) => OO.setInt16(yO, (0, kO.Y)(Math.round(32768 * EO), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (OO, yO, EO) => OO.setInt32(yO, (0, kO.Y)(Math.round(2147483648 * EO), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (OO, yO, EO) => OO.setFloat32(yO, EO, !0)
        }
      },
      uO = OO => "undefined" !== typeof AudioData && OO instanceof AudioData,
      qO = OO => {
        switch (OO) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return OO
        }
      },
      xO = (OO, yO, EO, LO, zO, nO, dO, BO) => {
        const HO = lO(EO),
          QO = TO(LO),
          hO = oO(EO),
          VO = oO(LO),
          tO = iO(EO);
        if (iO(LO))
          if (tO) {
            const LO = new ArrayBuffer(BO * hO),
              zO = (0, kO.fd)(LO);
            OO.copyTo(LO, {
              planeIndex: nO,
              frameOffset: dO,
              frameCount: BO,
              format: EO
            });
            for (let OO = 0; OO < BO; OO++) {
              QO(yO, OO * VO, HO(zO, OO * hO))
            }
          } else {
            const LO = new ArrayBuffer(BO * zO * hO),
              tO = (0, kO.fd)(LO);
            OO.copyTo(LO, {
              planeIndex: 0,
              frameOffset: dO,
              frameCount: BO,
              format: EO
            });
            for (let OO = 0; OO < BO; OO++) {
              QO(yO, OO * VO, HO(tO, (OO * zO + nO) * hO))
            }
          }
        else if (tO) {
          const LO = new ArrayBuffer(BO * hO),
            nO = (0, kO.fd)(LO);
          for (let kO = 0; kO < zO; kO++) {
            OO.copyTo(LO, {
              planeIndex: kO,
              frameOffset: dO,
              frameCount: BO,
              format: EO
            });
            for (let OO = 0; OO < BO; OO++) {
              QO(yO, (OO * zO + kO) * VO, HO(nO, OO * hO))
            }
          }
        } else {
          const LO = new ArrayBuffer(BO * zO * hO),
            nO = (0, kO.fd)(LO);
          OO.copyTo(LO, {
            planeIndex: 0,
            frameOffset: dO,
            frameCount: BO,
            format: EO
          });
          for (let OO = 0; OO < BO; OO++)
            for (let EO = 0; EO < zO; EO++) {
              const kO = OO * zO + EO;
              QO(yO, kO * VO, HO(nO, kO * hO))
            }
        }
      },
      NO = (OO, yO) => {
        const EO = OO.allocationSize({
            format: yO,
            planeIndex: 0
          }),
          kO = new ArrayBuffer(EO);
        return OO.copyTo(kO, {
          format: yO,
          planeIndex: 0
        }), new sO({
          data: kO,
          format: yO,
          numberOfChannels: OO.numberOfChannels,
          sampleRate: OO.sampleRate,
          timestamp: OO.timestamp,
          duration: OO.duration
        })
      }
  },
  41895: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      h: () => HO,
      k: () => zO,
      n: () => BO
    });
    const kO = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      LO = /^WEBVTT(.|\n)*?\n{2}/,
      zO = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class nO {
      constructor(OO) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = OO
      }
      parse(OO) {
        let yO;
        if (OO = OO.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), kO.lastIndex = 0, !this.preambleText) {
          if (!LO.test(OO)) throw new Error("WebVTT preamble incorrect.");
          yO = kO.exec(OO);
          const EO = OO.slice(0, yO?.index ?? OO.length).trimEnd();
          if (!EO) throw new Error("No WebVTT preamble provided.");
          this.preambleText = EO, yO && (OO = OO.slice(yO.index), kO.lastIndex = 0)
        }
        for (; yO = kO.exec(OO);) {
          const EO = OO.slice(0, yO.index),
            LO = yO[1],
            zO = yO.index + yO[0].length,
            nO = OO.indexOf("\n", zO) + 1,
            dO = OO.slice(zO, nO).trim();
          let HO = OO.indexOf("\n\n", zO); - 1 === HO && (HO = OO.length);
          const QO = BO(yO[2]),
            hO = BO(yO[3]) - QO,
            VO = OO.slice(nO, HO).trim();
          OO = OO.slice(HO).trimStart(), kO.lastIndex = 0;
          const tO = {
              timestamp: QO / 1e3,
              duration: hO / 1e3,
              text: VO,
              identifier: LO,
              settings: dO,
              notes: EO
            },
            gO = {};
          this.preambleEmitted || (gO.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(tO, gO)
        }
      }
    }
    const dO = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      BO = OO => {
        const yO = dO.exec(OO);
        if (!yO) throw new Error("Expected match.");
        return 36e5 * Number(yO[1] || "0") + 6e4 * Number(yO[2]) + 1e3 * Number(yO[3]) + Number(yO[4])
      },
      HO = OO => {
        const yO = Math.floor(OO / 36e5),
          EO = Math.floor(OO % 36e5 / 6e4),
          kO = Math.floor(OO % 6e4 / 1e3),
          LO = OO % 1e3;
        return yO.toString().padStart(2, "0") + ":" + EO.toString().padStart(2, "0") + ":" + kO.toString().padStart(2, "0") + "." + LO.toString().padStart(3, "0")
      }
  },
  41906: (OO, yO, EO) => {
    var kO;
    EO.d(yO, {
      d: () => HO,
      e: () => QO,
      h: () => VO,
      k: () => nO
    });
    var LO = EO(41914),
      zO = EO(41848);
    "undefined" !== typeof(kO || (kO = EO.t(LO, 2))) && (kO || (kO = EO.t(LO, 2)));
    class nO extends zO.o {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(OO) {
        !1 !== this._monotonicity && (this._monotonicity = OO)
      }
      _dispatchWrite(OO, yO) {
        this.onwrite?.(OO, yO), this._emit("write", {
          start: OO,
          end: yO
        })
      }
      slice(OO) {
        if (!Number.isInteger(OO) || OO < 0) throw new TypeError("offset must be a non-negative integer.");
        return new hO(this, OO)
      }
    }
    const dO = 65536,
      BO = 2 ** 32;
    class HO extends nO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !OO || "object" !== typeof OO) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== OO.onFinalize && "function" !== typeof OO.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = OO, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(dO, {
            maxByteLength: BO
          })
        } catch {
          this._buffer = new ArrayBuffer(dO), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(dO);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(OO) {
        let yO = this._buffer.byteLength;
        for (; yO < OO;) yO *= 2;
        if (yO !== this._buffer.byteLength) {
          if (yO > BO) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(yO);
          else {
            const OO = new ArrayBuffer(yO),
              EO = new Uint8Array(OO);
            EO.set(this._bytes, 0), this._buffer = OO, this._bytes = EO
          }
        }
      }
      _start() {}
      _write(OO, yO) {
        this._ensureSize(yO + OO.byteLength), this._bytes.set(OO, yO), this._maxPos = Math.max(this._maxPos, yO + OO.byteLength), this._dispatchWrite(yO, yO + OO.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(OO, yO) {
        return this._bytes.slice(OO, yO)
      }
    }
    class QO extends nO {
      _start() {}
      _write(OO, yO) {
        this._dispatchWrite(yO, yO + OO.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class hO extends nO {
      constructor(OO, yO) {
        super(), this._baseTarget = OO, this._offset = yO
      }
      _start() {}
      _write(OO, yO) {
        this._baseTarget._write(OO, this._offset + yO), this._dispatchWrite(yO, yO + OO.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(OO) {
        super._setMonotonicity(OO), this._baseTarget._setMonotonicity(OO)
      }
    }
    class VO {
      constructor(OO, yO) {
        if (this.rootPath = OO, this.getTarget = yO, "string" !== typeof OO) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof yO) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  41886: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO
    });
    const kO = "Mediabunny v1.61.3"
  },
  41898: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    var kO = EO(41848);
    class LO {
      constructor(OO, yO) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, OO._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = OO, OO._setMonotonicity(yO), OO._writerAcquired = !0
      }
      start() {
        (0, kO.N)(!this.started), this.target._start(), this.started = !0
      }
      write(OO) {
        (0, kO.N)(this.started && !this.finalized), this.maybeTrackWrites(OO), this.target._write(OO, this.pos), this.pos += OO.byteLength
      }
      seek(OO) {
        this.pos = OO
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, kO.N)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, kO.N)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(OO) {
        if (!this.trackedWrites) return;
        let yO = this.getPos();
        if (yO < this.trackedStart) {
          if (yO + OO.byteLength <= this.trackedStart) return;
          OO = OO.subarray(this.trackedStart - yO), yO = 0
        }
        const EO = yO + OO.byteLength - this.trackedStart;
        let kO = this.trackedWrites.byteLength;
        for (; kO < EO;) kO *= 2;
        if (kO !== this.trackedWrites.byteLength) {
          const OO = new Uint8Array(kO);
          OO.set(this.trackedWrites, 0), this.trackedWrites = OO
        }
        this.trackedWrites.set(OO, yO - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, yO + OO.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const OO = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, OO
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);