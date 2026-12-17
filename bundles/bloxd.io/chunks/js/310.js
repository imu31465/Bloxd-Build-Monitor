/*! For license information please see kq0h7.310.f53ba4bf.chunk.js.LICENSE.txt */
export const id = 310;
export const ids = [310];
export const modules = {
  42469: (OO, DO, MO) => {
    function TO() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function SO(OO) {
      return OO instanceof Uint8Array && (!TO() || !Buffer.isBuffer(OO))
    }

    function HO(OO) {
      return OO instanceof ArrayBuffer
    }

    function IO(OO) {
      return !!TO() && Buffer.isBuffer(OO)
    }
    var uO = MO(42473).c,
      kO = MO(42477).c,
      aO = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    DO.e = function(OO) {
      if (!SO(OO) && !HO(OO) && !IO(OO)) throw new TypeError(aO);
      var DO = !1,
        MO = !1;
      SO(OO) ? DO = !0 : HO(OO) && (MO = !0, OO = new Uint8Array(OO));
      var TO, uO, QO, LO = new kO(OO),
        gO = LO.maxCompressedLength();
      if (DO ? (TO = new Uint8Array(gO), QO = LO.compressToBuffer(TO)) : MO ? (TO = new ArrayBuffer(gO), uO = new Uint8Array(TO), QO = LO.compressToBuffer(uO)) : (TO = Buffer.alloc(gO), QO = LO.compressToBuffer(TO)), !TO.slice) {
        var zO = new Uint8Array(Array.prototype.slice.call(TO, 0, QO));
        if (DO) return zO;
        if (MO) return zO.buffer;
        throw new Error("Not implemented")
      }
      return TO.slice(0, QO)
    }
  },
  42477: (OO, DO) => {
    var MO = new Array(15);

    function TO(OO, DO) {
      return 506832829 * OO >>> DO
    }

    function SO(OO, DO) {
      return OO[DO] + (OO[DO + 1] << 8) + (OO[DO + 2] << 16) + (OO[DO + 3] << 24)
    }

    function HO(OO, DO, MO) {
      return OO[DO] === OO[MO] && OO[DO + 1] === OO[MO + 1] && OO[DO + 2] === OO[MO + 2] && OO[DO + 3] === OO[MO + 3]
    }

    function IO(OO, DO, MO, TO, SO) {
      return MO <= 60 ? (TO[SO] = MO - 1 << 2, SO += 1) : MO < 256 ? (TO[SO] = 240, TO[SO + 1] = MO - 1, SO += 2) : (TO[SO] = 244, TO[SO + 1] = MO - 1 & 255, TO[SO + 2] = MO - 1 >>> 8, SO += 3),
        function(OO, DO, MO, TO, SO) {
          var HO;
          for (HO = 0; HO < SO; HO++) MO[TO + HO] = OO[DO + HO]
        }(OO, DO, TO, SO, MO), SO + MO
    }

    function uO(OO, DO, MO, TO) {
      return TO < 12 && MO < 2048 ? (OO[DO] = 1 + (TO - 4 << 2) + (MO >>> 8 << 5), OO[DO + 1] = 255 & MO, DO + 2) : (OO[DO] = 2 + (TO - 1 << 2), OO[DO + 1] = 255 & MO, OO[DO + 2] = MO >>> 8, DO + 3)
    }

    function kO(OO, DO, MO, TO) {
      for (; TO >= 68;) DO = uO(OO, DO, MO, 64), TO -= 64;
      return TO > 64 && (DO = uO(OO, DO, MO, 60), TO -= 60), uO(OO, DO, MO, TO)
    }

    function aO(OO, DO, uO, aO, QO) {
      for (var LO = 1; 1 << LO <= uO && LO <= 14;) LO += 1;
      var gO = 32 - (LO -= 1);
      "undefined" === typeof MO[LO] && (MO[LO] = new Uint16Array(1 << LO));
      var zO, EO = MO[LO];
      for (zO = 0; zO < EO.length; zO++) EO[zO] = 0;
      var PO, xO, XO, pO, wO, CO, ZO, KO, UO, sO, AO = DO + uO,
        RO = DO,
        jO = DO,
        eO = !0;
      if (uO >= 15)
        for (PO = AO - 15, XO = TO(SO(OO, DO += 1), gO); eO;) {
          CO = 32, pO = DO;
          do {
            if (xO = XO, ZO = CO >>> 5, CO += 1, pO = (DO = pO) + ZO, DO > PO) {
              eO = !1;
              break
            }
            XO = TO(SO(OO, pO), gO), wO = RO + EO[xO], EO[xO] = DO - RO
          } while (!HO(OO, DO, wO));
          if (!eO) break;
          QO = IO(OO, jO, DO - jO, aO, QO);
          do {
            for (KO = DO, UO = 4; DO + UO < AO && OO[DO + UO] === OO[wO + UO];) UO += 1;
            if (DO += UO, QO = kO(aO, QO, KO - wO, UO), jO = DO, DO >= PO) {
              eO = !1;
              break
            }
            EO[TO(SO(OO, DO - 1), gO)] = DO - 1 - RO, wO = RO + EO[sO = TO(SO(OO, DO), gO)], EO[sO] = DO - RO
          } while (HO(OO, DO, wO));
          if (!eO) break;
          XO = TO(SO(OO, DO += 1), gO)
        }
      return jO < AO && (QO = IO(OO, jO, AO - jO, aO, QO)), QO
    }

    function QO(OO) {
      this.array = OO
    }
    QO.prototype.maxCompressedLength = function() {
      var OO = this.array.length;
      return 32 + OO + Math.floor(OO / 6)
    }, QO.prototype.compressToBuffer = function(OO) {
      var DO, MO = this.array,
        TO = MO.length,
        SO = 0,
        HO = 0;
      for (HO = function(OO, DO, MO) {
          do {
            DO[MO] = 127 & OO, (OO >>>= 7) > 0 && (DO[MO] += 128), MO += 1
          } while (OO > 0);
          return MO
        }(TO, OO, HO); SO < TO;) HO = aO(MO, SO, DO = Math.min(TO - SO, 65536), OO, HO), SO += DO;
      return HO
    }, DO.c = QO
  },
  42473: (OO, DO) => {
    var MO = [0, 255, 65535, 16777215, 4294967295];

    function TO(OO, DO, MO, TO, SO) {
      var HO;
      for (HO = 0; HO < SO; HO++) MO[TO + HO] = OO[DO + HO]
    }

    function SO(OO, DO, MO, TO) {
      var SO;
      for (SO = 0; SO < TO; SO++) OO[DO + SO] = OO[DO - MO + SO]
    }

    function HO(OO) {
      this.array = OO, this.pos = 0
    }
    HO.prototype.readUncompressedLength = function() {
      for (var OO, DO, MO = 0, TO = 0; TO < 32 && this.pos < this.array.length;) {
        if (OO = this.array[this.pos], this.pos += 1, (DO = 127 & OO) << TO >>> TO !== DO) return -1;
        if (MO |= DO << TO, OO < 128) return MO;
        TO += 7
      }
      return -1
    }, HO.prototype.uncompressToBuffer = function(OO) {
      for (var DO, HO, IO, uO, kO = this.array, aO = kO.length, QO = this.pos, LO = 0; QO < kO.length;)
        if (DO = kO[QO], QO += 1, 0 === (3 & DO)) {
          if ((HO = 1 + (DO >>> 2)) > 60) {
            if (QO + 3 >= aO) return !1;
            IO = HO - 60, HO = 1 + ((HO = kO[QO] + (kO[QO + 1] << 8) + (kO[QO + 2] << 16) + (kO[QO + 3] << 24)) & MO[IO]), QO += IO
          }
          if (QO + HO > aO) return !1;
          TO(kO, QO, OO, LO, HO), QO += HO, LO += HO
        } else {
          switch (3 & DO) {
            case 1:
              HO = 4 + (DO >>> 2 & 7), uO = kO[QO] + (DO >>> 5 << 8), QO += 1;
              break;
            case 2:
              if (QO + 1 >= aO) return !1;
              HO = 1 + (DO >>> 2), uO = kO[QO] + (kO[QO + 1] << 8), QO += 2;
              break;
            case 3:
              if (QO + 3 >= aO) return !1;
              HO = 1 + (DO >>> 2), uO = kO[QO] + (kO[QO + 1] << 8) + (kO[QO + 2] << 16) + (kO[QO + 3] << 24), QO += 4
          }
          if (0 === uO || uO > LO) return !1;
          SO(OO, LO, uO, HO), LO += HO
        } return !0
    }, DO.c = HO
  },
  41154: OO => {
    OO.exports = function(OO, DO, MO, TO) {
      var SO = self || window;
      try {
        try {
          var HO;
          try {
            HO = new SO.Blob([OO])
          } catch (aO) {
            (HO = new(SO.BlobBuilder || SO.WebKitBlobBuilder || SO.MozBlobBuilder || SO.MSBlobBuilder)).append(OO), HO = HO.getBlob()
          }
          var IO = SO.URL || SO.webkitURL,
            uO = IO.createObjectURL(HO),
            kO = new SO[DO](uO, MO);
          return IO.revokeObjectURL(uO), kO
        } catch (aO) {
          return new SO[DO]("data:application/javascript,".concat(encodeURIComponent(OO)), MO)
        }
      } catch (aO) {
        if (!TO) throw Error("Inline worker is not supported");
        return new SO[DO](TO, MO)
      }
    }
  },
  42637: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO,
      c: () => SO,
      g: () => aO,
      i: () => zO,
      k: () => IO,
      n: () => EO
    });
    var TO = MO(42646);
    const SO = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      HO = [-1, 1, 2, 3, 4, 5, 6, 8],
      IO = OO => {
        if (!OO || OO.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const DO = new TO.c(OO),
          MO = uO(DO),
          {
            frequencyIndex: SO,
            sampleRate: IO
          } = kO(DO),
          aO = DO.readBits(4);
        let QO = null;
        aO >= 1 && aO <= 7 && (QO = HO[aO]);
        let LO = MO,
          gO = !1,
          zO = IO;
        if (5 === MO || 29 === MO) gO = 29 === MO, zO = kO(DO).sampleRate, LO = uO(DO), 22 === LO && DO.skipBits(4);
        else
          for (; DO.getBitsLeft() > 15;) {
            const OO = DO.pos;
            if (695 === DO.readBits(11)) {
              5 === uO(DO) && DO.readBits(1) && (zO = kO(DO).sampleRate, DO.getBitsLeft() > 11 && 1352 === DO.readBits(11) && (gO = !!DO.readBits(1)));
              break
            }
            DO.pos = OO + 1
          }
        return null !== QO && QO > 1 && (gO = !1), {
          objectType: MO,
          coreObjectType: LO,
          frequencyIndex: SO,
          channelConfiguration: aO,
          outputSampleRate: zO,
          outputNumberOfChannels: gO && 1 === QO ? 2 : QO
        }
      },
      uO = OO => {
        const DO = OO.readBits(5);
        return 31 === DO ? 32 + OO.readBits(6) : DO
      },
      kO = OO => {
        const DO = OO.readBits(4);
        return 15 === DO ? {
          frequencyIndex: DO,
          sampleRate: OO.readBits(24)
        } : {
          frequencyIndex: DO,
          sampleRate: DO < SO.length ? SO[DO] : null
        }
      },
      aO = OO => {
        const DO = 5 === OO.objectType || 29 === OO.objectType,
          MO = 29 === OO.objectType,
          SO = DO ? OO.outputSampleRate / 2 : OO.outputSampleRate,
          IO = MO ? 1 : OO.outputNumberOfChannels,
          uO = HO.indexOf(IO);
        if (-1 === uO) throw new TypeError(`Unsupported number of channels: ${OO.outputNumberOfChannels}`);
        let kO = 16;
        OO.objectType >= 32 && (kO += 6), 15 === gO(SO) && (kO += 24), DO && (kO += 9, 15 === gO(OO.outputSampleRate) && (kO += 24));
        const aO = Math.ceil(kO / 8),
          zO = new Uint8Array(aO),
          EO = new TO.c(zO);
        return QO(EO, OO.objectType), LO(EO, SO), EO.writeBits(4, uO), DO && (LO(EO, OO.outputSampleRate), QO(EO, 2)), EO.writeBits(3, 0), zO
      },
      QO = (OO, DO) => {
        DO < 32 ? OO.writeBits(5, DO) : (OO.writeBits(5, 31), OO.writeBits(6, DO - 32))
      },
      LO = (OO, DO) => {
        const MO = gO(DO);
        OO.writeBits(4, MO), 15 === MO && OO.writeBits(24, DO)
      },
      gO = OO => {
        const DO = SO.indexOf(OO);
        return -1 === DO ? 15 : DO
      },
      zO = OO => {
        const DO = new Uint8Array(7),
          MO = new TO.c(DO),
          {
            coreObjectType: SO,
            frequencyIndex: HO,
            channelConfiguration: IO
          } = OO,
          uO = SO - 1;
        return MO.writeBits(12, 4095), MO.writeBits(1, 0), MO.writeBits(2, 0), MO.writeBits(1, 1), MO.writeBits(2, uO), MO.writeBits(4, HO), MO.writeBits(1, 0), MO.writeBits(3, IO), MO.writeBits(1, 0), MO.writeBits(1, 0), MO.writeBits(1, 0), MO.writeBits(1, 0), MO.skipBits(13), MO.writeBits(11, 2047), MO.writeBits(2, 0), {
          header: DO,
          bitstream: MO
        }
      },
      EO = (OO, DO) => {
        OO.pos = 30, OO.writeBits(13, DO)
      }
  },
  42646: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO
    });
    class TO {
      constructor(OO) {
        this.bytes = OO, this.pos = 0
      }
      seekToByte(OO) {
        this.pos = 8 * OO
      }
      readBit() {
        const OO = Math.floor(this.pos / 8),
          DO = this.bytes[OO] ?? 0,
          MO = 7 - (7 & this.pos),
          TO = (DO & 1 << MO) >> MO;
        return this.pos++, TO
      }
      readBits(OO) {
        if (1 === OO) return this.readBit();
        let DO = 0;
        for (let MO = 0; MO < OO; MO++) DO <<= 1, DO |= this.readBit();
        return DO
      }
      writeBits(OO, DO) {
        const MO = this.pos + OO;
        for (let TO = this.pos; TO < MO; TO++) {
          const OO = Math.floor(TO / 8);
          let SO = this.bytes[OO];
          const HO = 7 - (7 & TO);
          SO &= ~(1 << HO), SO |= (DO & 1 << MO - TO - 1) >> MO - TO - 1 << HO, this.bytes[OO] = SO
        }
        this.pos = MO
      }
      copyBits(OO, DO) {
        let MO = 0;
        for (; MO < OO - 7; MO += 8) this.writeBits(8, DO.readBits(8));
        const TO = OO - MO;
        TO > 0 && this.writeBits(TO, DO.readBits(TO))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const OO = this.pos / 8,
          DO = this.bytes[OO] ?? 0;
        return this.pos += 8, DO
      }
      skipBits(OO) {
        this.pos += OO
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const OO = new TO(this.bytes);
        return OO.pos = this.pos, OO
      }
    }
  },
  42653: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => nO,
      f: () => kO,
      j: () => OD,
      k: () => VO,
      l: () => aO,
      m: () => BO,
      o: () => ED,
      r: () => XO,
      v: () => pO,
      x: () => bO,
      B: () => ZO,
      C: () => dO,
      G: () => vO,
      K: () => JO,
      I: () => wO,
      N: () => jO,
      O: () => EO,
      S: () => RO,
      V: () => rO,
      W: () => gO,
      X: () => zO,
      _: () => GO,
      bb: () => LD,
      db: () => MD,
      gb: () => oO,
      jb: () => mO,
      lb: () => tO,
      pb: () => CO,
      sb: () => lO
    });
    var TO = MO(42651),
      SO = MO(42614),
      HO = MO(42657);
    const IO = [48e3, 44100, 32e3],
      uO = [24e3, 22050, 16e3];
    var kO, aO, QO = MO(42646),
      LO = MO(42664);
    ! function(OO) {
      OO[OO.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", OO[OO.SLICE_DPA = 2] = "SLICE_DPA", OO[OO.SLICE_DPB = 3] = "SLICE_DPB", OO[OO.SLICE_DPC = 4] = "SLICE_DPC", OO[OO.IDR = 5] = "IDR", OO[OO.SEI = 6] = "SEI", OO[OO.SPS = 7] = "SPS", OO[OO.PPS = 8] = "PPS", OO[OO.AUD = 9] = "AUD", OO[OO.SPS_EXT = 13] = "SPS_EXT"
    }(kO || (kO = {})),
    function(OO) {
      OO[OO.RASL_N = 8] = "RASL_N", OO[OO.RASL_R = 9] = "RASL_R", OO[OO.BLA_W_LP = 16] = "BLA_W_LP", OO[OO.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", OO[OO.VPS_NUT = 32] = "VPS_NUT", OO[OO.SPS_NUT = 33] = "SPS_NUT", OO[OO.PPS_NUT = 34] = "PPS_NUT", OO[OO.AUD_NUT = 35] = "AUD_NUT", OO[OO.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", OO[OO.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(aO || (aO = {}));
    const gO = function*(OO) {
        let DO = 0,
          MO = -1;
        for (; DO < OO.length - 2;) {
          const TO = OO.indexOf(0, DO);
          if (-1 === TO || TO >= OO.length - 2) break;
          DO = TO;
          let SO = 0;
          DO + 3 < OO.length && 0 === OO[DO + 1] && 0 === OO[DO + 2] && 1 === OO[DO + 3] ? SO = 4 : 0 === OO[DO + 1] && 1 === OO[DO + 2] && (SO = 3), 0 !== SO ? (-1 !== MO && DO > MO && (yield {
            offset: MO,
            length: DO - MO
          }), MO = DO + SO, DO = MO) : DO++
        } - 1 !== MO && MO < OO.length && (yield {
          offset: MO,
          length: OO.length - MO
        })
      },
      zO = function*(OO, DO) {
        let MO = 0;
        const TO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
        for (; MO + DO <= OO.length;) {
          let OO;
          1 === DO ? OO = TO.getUint8(MO) : 2 === DO ? OO = TO.getUint16(MO, !1) : 3 === DO ? OO = (0, SO.wb)(TO, MO, !1) : ((0, SO.Q)(4 === DO), OO = TO.getUint32(MO, !1)), MO += DO, yield {
            offset: MO,
            length: OO
          }, MO += OO
        }
      },
      EO = OO => 31 & OO,
      PO = OO => {
        const DO = [],
          MO = OO.length;
        for (let TO = 0; TO < MO; TO++) TO + 2 < MO && 0 === OO[TO] && 0 === OO[TO + 1] && 3 === OO[TO + 2] ? (DO.push(0, 0), TO += 2) : DO.push(OO[TO]);
        return new Uint8Array(DO)
      },
      xO = new Uint8Array([0, 0, 0, 1]),
      XO = OO => {
        const DO = OO.reduce(((OO, DO) => OO + xO.byteLength + DO.byteLength), 0),
          MO = new Uint8Array(DO);
        let TO = 0;
        for (const SO of OO) MO.set(xO, TO), TO += xO.byteLength, MO.set(SO, TO), TO += SO.byteLength;
        return MO
      },
      pO = (OO, DO) => {
        const MO = OO.reduce(((OO, MO) => OO + DO + MO.byteLength), 0),
          TO = new Uint8Array(MO);
        let HO = 0;
        for (const IO of OO) {
          const OO = new DataView(TO.buffer, TO.byteOffset, TO.byteLength);
          switch (DO) {
            case 1:
              OO.setUint8(HO, IO.byteLength);
              break;
            case 2:
              OO.setUint16(HO, IO.byteLength, !1);
              break;
            case 3:
              (0, SO.od)(OO, HO, IO.byteLength, !1);
              break;
            case 4:
              OO.setUint32(HO, IO.byteLength, !1)
          }
          HO += DO, TO.set(IO, HO), HO += IO.byteLength
        }
        return TO
      },
      wO = OO => {
        try {
          const DO = [],
            MO = [],
            TO = [];
          for (const SO of gO(OO)) {
            const HO = OO.subarray(SO.offset, SO.offset + SO.length),
              IO = EO(HO[0]);
            IO === kO.SPS ? DO.push(HO) : IO === kO.PPS ? MO.push(HO) : IO === kO.SPS_EXT && TO.push(HO)
          }
          if (0 === DO.length) return null;
          if (0 === MO.length) return null;
          const HO = DO[0],
            IO = UO(HO);
          (0, SO.Q)(null !== IO);
          const uO = 100 === IO.profileIdc || 110 === IO.profileIdc || 122 === IO.profileIdc || 144 === IO.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: IO.profileIdc,
            profileCompatibility: IO.constraintFlags,
            avcLevelIndication: IO.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: DO,
            pictureParameterSets: MO,
            chromaFormat: uO ? IO.chromaFormatIdc : null,
            bitDepthLumaMinus8: uO ? IO.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: uO ? IO.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: uO ? TO : null
          }
        } catch (DO) {
          return HO.d._error("Error building AVC Decoder Configuration Record:", DO), null
        }
      },
      CO = OO => {
        const DO = [];
        DO.push(OO.configurationVersion), DO.push(OO.avcProfileIndication), DO.push(OO.profileCompatibility), DO.push(OO.avcLevelIndication), DO.push(252 | 3 & OO.lengthSizeMinusOne), DO.push(224 | 31 & OO.sequenceParameterSets.length);
        for (const MO of OO.sequenceParameterSets) {
          const OO = MO.byteLength;
          DO.push(OO >> 8), DO.push(255 & OO);
          for (let TO = 0; TO < OO; TO++) DO.push(MO[TO])
        }
        DO.push(OO.pictureParameterSets.length);
        for (const MO of OO.pictureParameterSets) {
          const OO = MO.byteLength;
          DO.push(OO >> 8), DO.push(255 & OO);
          for (let TO = 0; TO < OO; TO++) DO.push(MO[TO])
        }
        if ((100 === OO.avcProfileIndication || 110 === OO.avcProfileIndication || 122 === OO.avcProfileIndication || 144 === OO.avcProfileIndication) && null !== OO.chromaFormat) {
          (0, SO.Q)(null !== OO.bitDepthLumaMinus8), (0, SO.Q)(null !== OO.bitDepthChromaMinus8), (0, SO.Q)(null !== OO.sequenceParameterSetExt), DO.push(252 | 3 & OO.chromaFormat), DO.push(248 | 7 & OO.bitDepthLumaMinus8), DO.push(248 | 7 & OO.bitDepthChromaMinus8), DO.push(OO.sequenceParameterSetExt.length);
          for (const MO of OO.sequenceParameterSetExt) {
            const OO = MO.byteLength;
            DO.push(OO >> 8), DO.push(255 & OO);
            for (let TO = 0; TO < OO; TO++) DO.push(MO[TO])
          }
        }
        return new Uint8Array(DO)
      },
      ZO = OO => {
        try {
          const DO = (0, SO.Ad)(OO);
          let MO = 0;
          const TO = DO.getUint8(MO++),
            HO = DO.getUint8(MO++),
            IO = DO.getUint8(MO++),
            uO = DO.getUint8(MO++),
            kO = 3 & DO.getUint8(MO++),
            aO = 31 & DO.getUint8(MO++),
            QO = [];
          for (let SO = 0; SO < aO; SO++) {
            const TO = DO.getUint16(MO, !1);
            MO += 2, QO.push(OO.subarray(MO, MO + TO)), MO += TO
          }
          const LO = DO.getUint8(MO++),
            gO = [];
          for (let SO = 0; SO < LO; SO++) {
            const TO = DO.getUint16(MO, !1);
            MO += 2, gO.push(OO.subarray(MO, MO + TO)), MO += TO
          }
          const zO = {
            configurationVersion: TO,
            avcProfileIndication: HO,
            profileCompatibility: IO,
            avcLevelIndication: uO,
            lengthSizeMinusOne: kO,
            sequenceParameterSets: QO,
            pictureParameterSets: gO,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === HO || 110 === HO || 122 === HO || 144 === HO) && MO + 4 <= OO.length) {
            const TO = 3 & DO.getUint8(MO++),
              SO = 7 & DO.getUint8(MO++),
              HO = 7 & DO.getUint8(MO++),
              IO = DO.getUint8(MO++);
            zO.chromaFormat = TO, zO.bitDepthLumaMinus8 = SO, zO.bitDepthChromaMinus8 = HO;
            const uO = [];
            for (let kO = 0; kO < IO; kO++) {
              const TO = DO.getUint16(MO, !1);
              MO += 2, uO.push(OO.subarray(MO, MO + TO)), MO += TO
            }
            zO.sequenceParameterSetExt = uO
          }
          return zO
        } catch (DO) {
          return HO.d._error("Error deserializing AVC Decoder Configuration Record:", DO), null
        }
      },
      KO = {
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
      UO = OO => {
        try {
          const DO = PO(OO),
            MO = new QO.c(DO);
          MO.skipBits(1), MO.skipBits(2);
          if (7 !== MO.readBits(5)) return null;
          const HO = MO.readAlignedByte(),
            IO = MO.readAlignedByte(),
            uO = MO.readAlignedByte();
          (0, SO.Nc)(MO);
          let kO = 1,
            aO = 0,
            LO = 0,
            gO = 0;
          if (100 === HO || 110 === HO || 122 === HO || 244 === HO || 44 === HO || 83 === HO || 86 === HO || 118 === HO || 128 === HO) {
            kO = (0, SO.Nc)(MO), 3 === kO && (gO = MO.readBits(1)), aO = (0, SO.Nc)(MO), LO = (0, SO.Nc)(MO), MO.skipBits(1);
            if (MO.readBits(1))
              for (let OO = 0; OO < (3 !== kO ? 8 : 12); OO++) {
                if (MO.readBits(1)) {
                  const DO = OO < 6 ? 16 : 64;
                  let TO = 8,
                    HO = 8;
                  for (let OO = 0; OO < DO; OO++) {
                    if (0 !== HO) {
                      HO = (TO + (0, SO.Pc)(MO) + 256) % 256
                    }
                    TO = 0 === HO ? TO : HO
                  }
                }
              }
          }(0, SO.Nc)(MO);
          const zO = (0, SO.Nc)(MO);
          if (0 === zO)(0, SO.Nc)(MO);
          else if (1 === zO) {
            MO.skipBits(1), (0, SO.Pc)(MO), (0, SO.Pc)(MO);
            const OO = (0, SO.Nc)(MO);
            for (let DO = 0; DO < OO; DO++)(0, SO.Pc)(MO)
          }(0, SO.Nc)(MO), MO.skipBits(1);
          const EO = (0, SO.Nc)(MO),
            xO = (0, SO.Nc)(MO),
            XO = 16 * (EO + 1),
            pO = 16 * (xO + 1);
          let wO = XO,
            CO = pO;
          const ZO = MO.readBits(1);
          ZO || MO.skipBits(1), MO.skipBits(1);
          if (MO.readBits(1)) {
            const OO = (0, SO.Nc)(MO),
              DO = (0, SO.Nc)(MO),
              TO = (0, SO.Nc)(MO),
              HO = (0, SO.Nc)(MO);
            let IO, uO;
            if (0 === (0 === gO ? kO : 0)) IO = 1, uO = 2 - ZO;
            else {
              IO = 3 === kO ? 1 : 2, uO = (1 === kO ? 2 : 1) * (2 - ZO)
            }
            wO -= IO * (OO + DO), CO -= uO * (TO + HO)
          }
          let UO = 2,
            AO = 2,
            RO = 2,
            jO = 0,
            eO = {
              num: 1,
              den: 1
            },
            yO = null,
            iO = null,
            YO = null,
            WO = null;
          const fO = MO.pos;
          if (MO.readBits(1)) {
            if (MO.readBits(1)) {
              const OO = MO.readBits(8);
              if (255 === OO) eO = {
                num: MO.readBits(16),
                den: MO.readBits(16)
              };
              else {
                const DO = KO[OO];
                DO && (eO = DO)
              }
            }
            MO.readBits(1) && MO.skipBits(1);
            if (MO.readBits(1)) {
              MO.skipBits(3), jO = MO.readBits(1);
              MO.readBits(1) && (UO = MO.readBits(8), AO = MO.readBits(8), RO = MO.readBits(8))
            }
            MO.readBits(1) && ((0, SO.Nc)(MO), (0, SO.Nc)(MO));
            MO.readBits(1) && (MO.skipBits(32), MO.skipBits(32), MO.skipBits(1));
            const OO = MO.readBits(1);
            OO && sO(MO);
            const DO = MO.readBits(1);
            DO && sO(MO), (OO || DO) && MO.skipBits(1), MO.skipBits(1), YO = MO.pos, WO = MO.readBits(1), WO && (MO.skipBits(1), (0, SO.Nc)(MO), (0, SO.Nc)(MO), (0, SO.Nc)(MO), (0, SO.Nc)(MO), yO = (0, SO.Nc)(MO), iO = (0, SO.Nc)(MO))
          }
          if (null === yO) {
            (0, SO.Q)(null === iO);
            if (44 !== HO && 86 !== HO && 100 !== HO && 110 !== HO && 122 !== HO && 244 !== HO || !(16 & IO)) {
              const OO = EO + 1,
                DO = (2 - ZO) * (xO + 1),
                MO = TO.d.find((OO => OO.level >= uO)) ?? (0, SO.qc)(TO.d),
                HO = Math.min(Math.floor(MO.maxDpbMbs / (OO * DO)), 16);
              yO = HO, iO = HO
            } else yO = 0, iO = 0
          }
          return (0, SO.Q)(null !== iO), {
            emulationUnpreventedBytes: DO,
            profileIdc: HO,
            constraintFlags: IO,
            levelIdc: uO,
            frameMbsOnlyFlag: ZO,
            chromaFormatIdc: kO,
            bitDepthLumaMinus8: aO,
            bitDepthChromaMinus8: LO,
            codedWidth: XO,
            codedHeight: pO,
            displayWidth: wO,
            displayHeight: CO,
            pixelAspectRatio: eO,
            colourPrimaries: UO,
            matrixCoefficients: RO,
            transferCharacteristics: AO,
            fullRangeFlag: jO,
            numReorderFrames: yO,
            maxDecFrameBuffering: iO,
            vuiParametersFlagBitOffset: fO,
            bitstreamRestrictionFlagBitOffset: YO,
            bitstreamRestrictionFlag: WO
          }
        } catch (DO) {
          return HO.d._error("Error parsing AVC SPS:", DO), null
        }
      },
      sO = OO => {
        const DO = (0, SO.Nc)(OO);
        OO.skipBits(4), OO.skipBits(4);
        for (let MO = 0; MO <= DO; MO++)(0, SO.Nc)(OO), (0, SO.Nc)(OO), OO.skipBits(1);
        OO.skipBits(5), OO.skipBits(5), OO.skipBits(5), OO.skipBits(5)
      },
      AO = (OO, DO) => {
        if (DO.description) {
          const MO = 3 & (0, SO.Bd)(DO.description)[21];
          return zO(OO, MO + 1)
        }
        return gO(OO)
      },
      RO = OO => OO >> 1 & 63,
      jO = OO => {
        try {
          const DO = [],
            MO = [],
            TO = [],
            IO = [];
          for (const SO of gO(OO)) {
            const HO = OO.subarray(SO.offset, SO.offset + SO.length),
              uO = RO(HO[0]);
            uO === aO.VPS_NUT ? DO.push(HO) : uO === aO.SPS_NUT ? MO.push(HO) : uO === aO.PPS_NUT ? TO.push(HO) : uO !== aO.PREFIX_SEI_NUT && uO !== aO.SUFFIX_SEI_NUT || IO.push(HO)
          }
          if (0 === MO.length || 0 === TO.length) return null;
          const uO = (OO => {
            try {
              const DO = new QO.c(PO(OO));
              DO.skipBits(16), DO.readBits(4);
              const MO = DO.readBits(3),
                TO = DO.readBits(1),
                {
                  general_profile_space: HO,
                  general_tier_flag: IO,
                  general_profile_idc: uO,
                  general_profile_compatibility_flags: kO,
                  general_constraint_indicator_flags: aO,
                  general_level_idc: LO
                } = eO(DO, MO);
              (0, SO.Nc)(DO);
              const gO = (0, SO.Nc)(DO);
              let zO = 0;
              3 === gO && (zO = DO.readBits(1));
              const EO = (0, SO.Nc)(DO),
                xO = (0, SO.Nc)(DO);
              let XO = EO,
                pO = xO;
              if (DO.readBits(1)) {
                const OO = (0, SO.Nc)(DO),
                  MO = (0, SO.Nc)(DO),
                  TO = (0, SO.Nc)(DO),
                  HO = (0, SO.Nc)(DO);
                let IO = 1,
                  uO = 1;
                const kO = 0 === zO ? gO : 0;
                1 === kO ? (IO = 2, uO = 2) : 2 === kO && (IO = 2, uO = 1), XO -= (OO + MO) * IO, pO -= (TO + HO) * uO
              }
              const wO = (0, SO.Nc)(DO),
                CO = (0, SO.Nc)(DO);
              (0, SO.Nc)(DO);
              const ZO = DO.readBits(1);
              let KO = 0;
              for (let OO = ZO ? 0 : MO; OO <= MO; OO++)(0, SO.Nc)(DO), KO = (0, SO.Nc)(DO), (0, SO.Nc)(DO);
              (0, SO.Nc)(DO), (0, SO.Nc)(DO), (0, SO.Nc)(DO), (0, SO.Nc)(DO), (0, SO.Nc)(DO), (0, SO.Nc)(DO), DO.readBits(1) && DO.readBits(1) && yO(DO), DO.skipBits(1), DO.skipBits(1), DO.readBits(1) && (DO.skipBits(4), DO.skipBits(4), (0, SO.Nc)(DO), (0, SO.Nc)(DO), DO.skipBits(1));
              const UO = (0, SO.Nc)(DO);
              if (iO(DO, UO), DO.readBits(1)) {
                const OO = (0, SO.Nc)(DO);
                for (let MO = 0; MO < OO; MO++)(0, SO.Nc)(DO), DO.skipBits(1)
              }
              DO.skipBits(1), DO.skipBits(1);
              let sO = 2,
                AO = 2,
                RO = 2,
                jO = 0,
                YO = 0,
                fO = {
                  num: 1,
                  den: 1
                };
              if (DO.readBits(1)) {
                const OO = WO(DO, MO);
                fO = OO.pixelAspectRatio, sO = OO.colourPrimaries, AO = OO.transferCharacteristics, RO = OO.matrixCoefficients, jO = OO.fullRangeFlag, YO = OO.minSpatialSegmentationIdc
              }
              return {
                displayWidth: XO,
                displayHeight: pO,
                pixelAspectRatio: fO,
                colourPrimaries: sO,
                transferCharacteristics: AO,
                matrixCoefficients: RO,
                fullRangeFlag: jO,
                maxDecFrameBuffering: KO + 1,
                spsMaxSubLayersMinus1: MO,
                spsTemporalIdNestingFlag: TO,
                generalProfileSpace: HO,
                generalTierFlag: IO,
                generalProfileIdc: uO,
                generalProfileCompatibilityFlags: kO,
                generalConstraintIndicatorFlags: aO,
                generalLevelIdc: LO,
                chromaFormatIdc: gO,
                bitDepthLumaMinus8: wO,
                bitDepthChromaMinus8: CO,
                minSpatialSegmentationIdc: YO
              }
            } catch (DO) {
              return HO.d._error("Error parsing HEVC SPS:", DO), null
            }
          })(MO[0]);
          if (!uO) return null;
          let kO = 0;
          if (TO.length > 0) {
            const OO = TO[0],
              DO = new QO.c(PO(OO));
            DO.skipBits(16), (0, SO.Nc)(DO), (0, SO.Nc)(DO), DO.skipBits(1), DO.skipBits(1), DO.skipBits(3), DO.skipBits(1), DO.skipBits(1), (0, SO.Nc)(DO), (0, SO.Nc)(DO), (0, SO.Pc)(DO), DO.skipBits(1), DO.skipBits(1), DO.readBits(1) && (0, SO.Nc)(DO), (0, SO.Pc)(DO), (0, SO.Pc)(DO), DO.skipBits(1), DO.skipBits(1), DO.skipBits(1), DO.skipBits(1);
            const MO = DO.readBits(1),
              HO = DO.readBits(1);
            kO = MO || HO ? MO && !HO ? 2 : !MO && HO ? 3 : 0 : 0
          }
          const LO = [...DO.length ? [{
            arrayCompleteness: 1,
            nalUnitType: aO.VPS_NUT,
            nalUnits: DO
          }] : [], ...MO.length ? [{
            arrayCompleteness: 1,
            nalUnitType: aO.SPS_NUT,
            nalUnits: MO
          }] : [], ...TO.length ? [{
            arrayCompleteness: 1,
            nalUnitType: aO.PPS_NUT,
            nalUnits: TO
          }] : [], ...IO.length ? [{
            arrayCompleteness: 1,
            nalUnitType: RO(IO[0][0]),
            nalUnits: IO
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: uO.generalProfileSpace,
            generalTierFlag: uO.generalTierFlag,
            generalProfileIdc: uO.generalProfileIdc,
            generalProfileCompatibilityFlags: uO.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: uO.generalConstraintIndicatorFlags,
            generalLevelIdc: uO.generalLevelIdc,
            minSpatialSegmentationIdc: uO.minSpatialSegmentationIdc,
            parallelismType: kO,
            chromaFormatIdc: uO.chromaFormatIdc,
            bitDepthLumaMinus8: uO.bitDepthLumaMinus8,
            bitDepthChromaMinus8: uO.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: uO.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: uO.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: LO
          }
        } catch (DO) {
          return HO.d._error("Error building HEVC Decoder Configuration Record:", DO), null
        }
      },
      eO = (OO, DO) => {
        const MO = OO.readBits(2),
          TO = OO.readBits(1),
          SO = OO.readBits(5);
        let HO = 0;
        for (let QO = 0; QO < 32; QO++) HO = HO << 1 | OO.readBits(1);
        const IO = new Uint8Array(6);
        for (let QO = 0; QO < 6; QO++) IO[QO] = OO.readBits(8);
        const uO = OO.readBits(8),
          kO = [],
          aO = [];
        for (let QO = 0; QO < DO; QO++) kO.push(OO.readBits(1)), aO.push(OO.readBits(1));
        if (DO > 0)
          for (let QO = DO; QO < 8; QO++) OO.skipBits(2);
        for (let QO = 0; QO < DO; QO++) kO[QO] && OO.skipBits(88), aO[QO] && OO.skipBits(8);
        return {
          general_profile_space: MO,
          general_tier_flag: TO,
          general_profile_idc: SO,
          general_profile_compatibility_flags: HO,
          general_constraint_indicator_flags: IO,
          general_level_idc: uO
        }
      },
      yO = OO => {
        for (let DO = 0; DO < 4; DO++)
          for (let MO = 0; MO < (3 === DO ? 2 : 6); MO++) {
            if (OO.readBits(1)) {
              const MO = Math.min(64, 1 << 4 + (DO << 1));
              DO > 1 && (0, SO.Pc)(OO);
              for (let DO = 0; DO < MO; DO++)(0, SO.Pc)(OO)
            } else(0, SO.Nc)(OO)
          }
      },
      iO = (OO, DO) => {
        const MO = [];
        for (let TO = 0; TO < DO; TO++) MO[TO] = YO(OO, TO, DO, MO)
      },
      YO = (OO, DO, MO, TO) => {
        let HO = 0,
          IO = 0,
          uO = 0;
        if (0 !== DO && (IO = OO.readBits(1)), IO) {
          if (DO === MO) {
            uO = DO - ((0, SO.Nc)(OO) + 1)
          } else uO = DO - 1;
          OO.readBits(1), (0, SO.Nc)(OO);
          const IO = TO[uO] ?? 0;
          for (let DO = 0; DO <= IO; DO++) {
            OO.readBits(1) || OO.readBits(1)
          }
          HO = TO[uO]
        } else {
          const DO = (0, SO.Nc)(OO),
            MO = (0, SO.Nc)(OO);
          for (let TO = 0; TO < DO; TO++)(0, SO.Nc)(OO), OO.readBits(1);
          for (let TO = 0; TO < MO; TO++)(0, SO.Nc)(OO), OO.readBits(1);
          HO = DO + MO
        }
        return HO
      },
      WO = (OO, DO) => {
        let MO = 2,
          TO = 2,
          HO = 2,
          IO = 0,
          uO = 0,
          kO = {
            num: 1,
            den: 1
          };
        if (OO.readBits(1)) {
          const DO = OO.readBits(8);
          if (255 === DO) kO = {
            num: OO.readBits(16),
            den: OO.readBits(16)
          };
          else {
            const OO = KO[DO];
            OO && (kO = OO)
          }
        }
        return OO.readBits(1) && OO.readBits(1), OO.readBits(1) && (OO.readBits(3), IO = OO.readBits(1), OO.readBits(1) && (MO = OO.readBits(8), TO = OO.readBits(8), HO = OO.readBits(8))), OO.readBits(1) && ((0, SO.Nc)(OO), (0, SO.Nc)(OO)), OO.readBits(1), OO.readBits(1), OO.readBits(1), OO.readBits(1) && ((0, SO.Nc)(OO), (0, SO.Nc)(OO), (0, SO.Nc)(OO), (0, SO.Nc)(OO)), OO.readBits(1) && (OO.readBits(32), OO.readBits(32), OO.readBits(1) && (0, SO.Nc)(OO), OO.readBits(1) && fO(OO, !0, DO)), OO.readBits(1) && (OO.readBits(1), OO.readBits(1), OO.readBits(1), uO = (0, SO.Nc)(OO), (0, SO.Nc)(OO), (0, SO.Nc)(OO), (0, SO.Nc)(OO), (0, SO.Nc)(OO)), {
          pixelAspectRatio: kO,
          colourPrimaries: MO,
          transferCharacteristics: TO,
          matrixCoefficients: HO,
          fullRangeFlag: IO,
          minSpatialSegmentationIdc: uO
        }
      },
      fO = (OO, DO, MO) => {
        let TO = !1,
          HO = !1,
          IO = !1;
        DO && (TO = 1 === OO.readBits(1), HO = 1 === OO.readBits(1), (TO || HO) && (IO = 1 === OO.readBits(1), IO && (OO.readBits(8), OO.readBits(5), OO.readBits(1), OO.readBits(5)), OO.readBits(4), OO.readBits(4), IO && OO.readBits(4), OO.readBits(5), OO.readBits(5), OO.readBits(5)));
        for (let uO = 0; uO <= MO; uO++) {
          let DO = !0;
          1 === OO.readBits(1) || (DO = 1 === OO.readBits(1));
          let MO = !1;
          DO ? (0, SO.Nc)(OO) : MO = 1 === OO.readBits(1);
          let uO = 1;
          if (!MO) {
            uO = (0, SO.Nc)(OO) + 1
          }
          TO && NO(OO, uO, IO), HO && NO(OO, uO, IO)
        }
      },
      NO = (OO, DO, MO) => {
        for (let TO = 0; TO < DO; TO++)(0, SO.Nc)(OO), (0, SO.Nc)(OO), MO && ((0, SO.Nc)(OO), (0, SO.Nc)(OO)), OO.readBits(1)
      },
      lO = OO => {
        const DO = [];
        DO.push(OO.configurationVersion), DO.push((3 & OO.generalProfileSpace) << 6 | (1 & OO.generalTierFlag) << 5 | 31 & OO.generalProfileIdc), DO.push(OO.generalProfileCompatibilityFlags >>> 24 & 255), DO.push(OO.generalProfileCompatibilityFlags >>> 16 & 255), DO.push(OO.generalProfileCompatibilityFlags >>> 8 & 255), DO.push(255 & OO.generalProfileCompatibilityFlags), DO.push(...OO.generalConstraintIndicatorFlags), DO.push(255 & OO.generalLevelIdc), DO.push(240 | OO.minSpatialSegmentationIdc >> 8 & 15), DO.push(255 & OO.minSpatialSegmentationIdc), DO.push(252 | 3 & OO.parallelismType), DO.push(252 | 3 & OO.chromaFormatIdc), DO.push(248 | 7 & OO.bitDepthLumaMinus8), DO.push(248 | 7 & OO.bitDepthChromaMinus8), DO.push(OO.avgFrameRate >> 8 & 255), DO.push(255 & OO.avgFrameRate), DO.push((3 & OO.constantFrameRate) << 6 | (7 & OO.numTemporalLayers) << 3 | (1 & OO.temporalIdNested) << 2 | 3 & OO.lengthSizeMinusOne), DO.push(255 & OO.arrays.length);
        for (const MO of OO.arrays) {
          DO.push((1 & MO.arrayCompleteness) << 7 | 63 & MO.nalUnitType), DO.push(MO.nalUnits.length >> 8 & 255), DO.push(255 & MO.nalUnits.length);
          for (const OO of MO.nalUnits) {
            DO.push(OO.length >> 8 & 255), DO.push(255 & OO.length);
            for (let MO = 0; MO < OO.length; MO++) DO.push(OO[MO])
          }
        }
        return new Uint8Array(DO)
      },
      dO = OO => {
        try {
          const DO = (0, SO.Ad)(OO);
          let MO = 0;
          const TO = DO.getUint8(MO++),
            HO = DO.getUint8(MO++),
            IO = HO >> 6 & 3,
            uO = HO >> 5 & 1,
            kO = 31 & HO,
            aO = DO.getUint32(MO, !1);
          MO += 4;
          const QO = OO.subarray(MO, MO + 6);
          MO += 6;
          const LO = DO.getUint8(MO++),
            gO = (15 & DO.getUint8(MO++)) << 8 | DO.getUint8(MO++),
            zO = 3 & DO.getUint8(MO++),
            EO = 3 & DO.getUint8(MO++),
            PO = 7 & DO.getUint8(MO++),
            xO = 7 & DO.getUint8(MO++),
            XO = DO.getUint16(MO, !1);
          MO += 2;
          const pO = DO.getUint8(MO++),
            wO = pO >> 6 & 3,
            CO = pO >> 3 & 7,
            ZO = pO >> 2 & 1,
            KO = 3 & pO,
            UO = DO.getUint8(MO++),
            sO = [];
          for (let SO = 0; SO < UO; SO++) {
            const TO = DO.getUint8(MO++),
              SO = TO >> 7 & 1,
              HO = 63 & TO,
              IO = DO.getUint16(MO, !1);
            MO += 2;
            const uO = [];
            for (let kO = 0; kO < IO; kO++) {
              const TO = DO.getUint16(MO, !1);
              MO += 2, uO.push(OO.subarray(MO, MO + TO)), MO += TO
            }
            sO.push({
              arrayCompleteness: SO,
              nalUnitType: HO,
              nalUnits: uO
            })
          }
          return {
            configurationVersion: TO,
            generalProfileSpace: IO,
            generalTierFlag: uO,
            generalProfileIdc: kO,
            generalProfileCompatibilityFlags: aO,
            generalConstraintIndicatorFlags: QO,
            generalLevelIdc: LO,
            minSpatialSegmentationIdc: gO,
            parallelismType: zO,
            chromaFormatIdc: EO,
            bitDepthLumaMinus8: PO,
            bitDepthChromaMinus8: xO,
            avgFrameRate: XO,
            constantFrameRate: wO,
            numTemporalLayers: CO,
            temporalIdNested: ZO,
            lengthSizeMinusOne: KO,
            arrays: sO
          }
        } catch (DO) {
          return HO.d._error("Error deserializing HEVC Decoder Configuration Record:", DO), null
        }
      };
    var qO;
    ! function(OO) {
      OO[OO.audAllowed = 0] = "audAllowed", OO[OO.beforeFirstVcl = 1] = "beforeFirstVcl", OO[OO.afterFirstVcl = 2] = "afterFirstVcl", OO[OO.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", OO[OO.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(qO || (qO = {}));
    const hO = {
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
      rO = OO => {
        const DO = new QO.c(OO);
        if (2 !== DO.readBits(2)) return null;
        const MO = DO.readBits(1),
          HO = (DO.readBits(1) << 1) + MO;
        3 === HO && DO.skipBits(1);
        if (1 === DO.readBits(1)) return null;
        if (0 !== DO.readBits(1)) return null;
        DO.skipBits(2);
        if (4817730 !== DO.readBits(24)) return null;
        let IO = 8;
        if (HO >= 2) {
          IO = DO.readBits(1) ? 12 : 10
        }
        const uO = DO.readBits(3);
        let kO = 0,
          aO = 0;
        if (7 !== uO) {
          if (aO = DO.readBits(1), 1 === HO || 3 === HO) {
            const OO = DO.readBits(1),
              MO = DO.readBits(1);
            kO = OO || MO ? OO && !MO ? 2 : 1 : 3, DO.skipBits(1)
          } else kO = 1
        } else kO = 3, aO = 1;
        const LO = (DO.readBits(16) + 1) * (DO.readBits(16) + 1);
        let gO = (0, SO.qc)(TO.p).level;
        for (const SO of TO.p)
          if (LO <= SO.maxPictureSize) {
            gO = SO.level;
            break
          } const zO = hO[uO];
        return {
          profile: HO,
          level: gO,
          bitDepth: IO,
          chromaSubsampling: kO,
          videoFullRangeFlag: aO,
          colourPrimaries: zO?.colourPrimaries ?? 2,
          transferCharacteristics: zO?.transferCharacteristics ?? 2,
          matrixCoefficients: zO?.matrixCoefficients ?? 2
        }
      },
      cO = function*(OO) {
        const DO = new QO.c(OO),
          MO = () => {
            let OO = 0;
            for (let MO = 0; MO < 8; MO++) {
              const TO = DO.readAlignedByte();
              if (OO += (127 & TO) * 2 ** (7 * MO), !(128 & TO)) break;
              if (7 === MO && 128 & TO) return null
            }
            return OO > 2 ** 32 - 1 ? null : OO
          };
        for (; DO.getBitsLeft() >= 8;) {
          DO.skipBits(1);
          const TO = DO.readBits(4),
            HO = DO.readBits(1),
            IO = DO.readBits(1);
          let uO;
          if (DO.skipBits(1), HO && DO.skipBits(8), IO) {
            const OO = MO();
            if (null === OO) return;
            uO = OO
          } else uO = Math.floor(DO.getBitsLeft() / 8);
          (0, SO.Q)(DO.pos % 8 === 0), yield {
            type: TO,
            data: OO.subarray(DO.pos / 8, DO.pos / 8 + uO)
          }, DO.skipBits(8 * uO)
        }
      },
      JO = OO => {
        for (const {
            type: DO,
            data: MO
          }
          of cO(OO)) {
          if (1 !== DO) continue;
          const OO = new QO.c(MO),
            TO = OO.readBits(3),
            SO = (OO.readBits(1), OO.readBits(1));
          let HO = 0,
            IO = 0,
            uO = 0;
          if (SO) HO = OO.readBits(5);
          else {
            let DO = 0;
            if (OO.readBits(1)) {
              OO.skipBits(32), OO.skipBits(32);
              if (OO.readBits(1)) {
                let DO = 0;
                for (; DO < 32 && !OO.readBits(1);) DO++;
                DO < 32 && OO.skipBits(DO)
              }
              DO = OO.readBits(1), DO && (uO = OO.readBits(5), OO.skipBits(32), OO.skipBits(5), OO.skipBits(5))
            }
            const MO = OO.readBits(1),
              TO = OO.readBits(5);
            for (let SO = 0; SO <= TO; SO++) {
              OO.skipBits(12);
              const TO = OO.readBits(5);
              if (0 === SO && (HO = TO), TO > 7) {
                const DO = OO.readBits(1);
                0 === SO && (IO = DO)
              }
              if (DO) {
                if (OO.readBits(1)) {
                  const DO = uO + 1;
                  OO.skipBits(DO), OO.skipBits(DO), OO.skipBits(1)
                }
              }
              if (MO) {
                OO.readBits(1) && OO.skipBits(4)
              }
            }
          }
          const kO = OO.readBits(4),
            aO = OO.readBits(4),
            LO = kO + 1;
          OO.skipBits(LO);
          const gO = aO + 1;
          OO.skipBits(gO);
          let zO = 0;
          if (zO = SO ? 0 : OO.readBits(1), zO && (OO.skipBits(4), OO.skipBits(3)), OO.skipBits(1), OO.skipBits(1), OO.skipBits(1), !SO) {
            OO.skipBits(1), OO.skipBits(1), OO.skipBits(1), OO.skipBits(1);
            const DO = OO.readBits(1);
            DO && (OO.skipBits(1), OO.skipBits(1));
            let MO = 0;
            if (MO = OO.readBits(1) ? 2 : OO.readBits(1), MO > 0) {
              OO.readBits(1) || OO.skipBits(1)
            }
            DO && OO.skipBits(3)
          }
          OO.skipBits(1), OO.skipBits(1), OO.skipBits(1);
          const EO = OO.readBits(1);
          let PO = 8;
          if (2 === TO && EO) {
            PO = OO.readBits(1) ? 12 : 10
          } else TO <= 2 && (PO = EO ? 10 : 8);
          let xO = 0;
          1 !== TO && (xO = OO.readBits(1));
          let XO = 2,
            pO = 2,
            wO = 2;
          OO.readBits(1) && (XO = OO.readBits(8), pO = OO.readBits(8), wO = OO.readBits(8));
          let CO = 0,
            ZO = 1,
            KO = 1,
            UO = 0;
          return xO ? CO = OO.readBits(1) : 1 === XO && 13 === pO && 0 === wO ? (CO = 1, ZO = 0, KO = 0) : (CO = OO.readBits(1), 0 === TO ? (ZO = 1, KO = 1) : 1 === TO ? (ZO = 0, KO = 0) : 12 === PO ? (ZO = OO.readBits(1), KO = ZO ? OO.readBits(1) : 0) : (ZO = 1, KO = 0), ZO && KO && (UO = OO.readBits(2))), {
            profile: TO,
            level: HO,
            tier: IO,
            bitDepth: PO,
            monochrome: xO,
            chromaSubsamplingX: ZO,
            chromaSubsamplingY: KO,
            chromaSamplePosition: UO,
            videoFullRangeFlag: CO,
            colourPrimaries: XO,
            transferCharacteristics: pO,
            matrixCoefficients: wO
          }
        }
        return null
      },
      BO = OO => 2 !== OO.colourPrimaries || 2 !== OO.transferCharacteristics || 2 !== OO.matrixCoefficients,
      mO = OO => {
        const DO = (0, SO.Ad)(OO),
          MO = DO.getUint8(9),
          TO = DO.getUint16(10, !0),
          HO = DO.getUint32(12, !0),
          IO = DO.getInt16(16, !0),
          uO = DO.getUint8(18);
        let kO = null;
        return uO && (kO = OO.subarray(19, 21 + MO)), {
          outputChannelCount: MO,
          preSkip: TO,
          inputSampleRate: HO,
          outputGain: IO,
          channelMappingFamily: uO,
          channelMappingTable: kO
        }
      },
      FO = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      tO = OO => {
        const DO = OO[0] >> 3,
          MO = 3 & OO[0];
        let TO;
        return TO = 0 === MO ? 1 : 1 === MO || 2 === MO ? 2 : 63 & OO[1], {
          durationInSamples: FO[DO] * TO
        }
      },
      oO = OO => {
        if (OO.length < 7) throw new Error("Setup header is too short.");
        if (5 !== OO[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...OO.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const DO = OO.length,
          MO = new Uint8Array(DO);
        for (let QO = 0; QO < DO; QO++) MO[QO] = OO[DO - 1 - QO];
        const TO = new QO.c(MO);
        let SO = 0;
        for (; TO.getBitsLeft() > 97;)
          if (1 === TO.readBits(1)) {
            SO = TO.pos;
            break
          } if (0 === SO) throw new Error("Invalid Setup header: framing bit not found.");
        let HO = 0,
          IO = !1,
          uO = 0;
        for (; TO.getBitsLeft() >= 97;) {
          const OO = TO.pos,
            DO = TO.readBits(8),
            MO = TO.readBits(16),
            SO = TO.readBits(16);
          if (DO > 63 || 0 !== MO || 0 !== SO) {
            TO.pos = OO;
            break
          }
          if (TO.skipBits(1), HO++, HO > 64) break;
          TO.clone().readBits(6) + 1 === HO && (IO = !0, uO = HO)
        }
        if (!IO) throw new Error("Invalid Setup header: mode header not found.");
        if (uO > 63) throw new Error(`Unsupported mode count: ${uO}.`);
        const kO = uO;
        TO.pos = 0, TO.skipBits(SO);
        const aO = Array(kO).fill(0);
        for (let QO = kO - 1; QO >= 0; QO--) TO.skipBits(40), aO[QO] = TO.readBits(1);
        return {
          modeBlockflags: aO
        }
      },
      vO = (OO, DO, MO) => {
        switch (OO) {
          case "avc":
            for (const OO of ((OO, DO) => {
                if (DO.description) {
                  const MO = 3 & (0, SO.Bd)(DO.description)[4];
                  return zO(OO, MO + 1)
                }
                return gO(OO)
              })(MO, DO)) {
              const DO = MO[OO.offset],
                TO = EO(DO);
              if (TO >= kO.NON_IDR_SLICE && TO <= kO.SLICE_DPC) return "delta";
              if (TO === kO.IDR) return "key";
              if (TO === kO.SEI && !(0, SO.Gb)()) {
                const DO = MO.subarray(OO.offset, OO.offset + OO.length),
                  TO = PO(DO);
                let HO = 1;
                do {
                  let OO = 0;
                  for (;;) {
                    const DO = TO[HO++];
                    if (void 0 === DO) break;
                    if (OO += DO, DO < 255) break
                  }
                  let DO = 0;
                  for (;;) {
                    const OO = TO[HO++];
                    if (void 0 === OO) break;
                    if (DO += OO, OO < 255) break
                  }
                  if (OO === 6) {
                    const OO = new QO.c(TO);
                    OO.pos = 8 * HO;
                    const DO = (0, SO.Nc)(OO),
                      MO = OO.readBits(1);
                    if (0 === DO && 1 === MO) return "key"
                  }
                  HO += DO
                } while (HO < TO.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const OO of AO(MO, DO)) {
              const DO = RO(MO[OO.offset]);
              if (DO < aO.BLA_W_LP) return "delta";
              if (DO <= aO.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & MO[0]) ? "key" : "delta";
          case "vp9": {
            const OO = new QO.c(MO);
            if (2 !== OO.readBits(2)) return null;
            const DO = OO.readBits(1);
            3 === (OO.readBits(1) << 1) + DO && OO.skipBits(1);
            if (OO.readBits(1)) return null;
            return 0 === OO.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let OO = !1;
            for (const {
                type: DO,
                data: TO
              }
              of cO(MO))
              if (1 === DO) {
                const DO = new QO.c(TO);
                DO.skipBits(4), OO = !!DO.readBits(1)
              } else if (3 === DO || 6 === DO || 7 === DO) {
              if (OO) return "key";
              const DO = new QO.c(TO);
              if (DO.readBits(1)) return null;
              return 0 === DO.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, SO.M)(OO), (0, SO.Q)(!1)
        }
      };
    var VO;
    ! function(OO) {
      OO[OO.STREAMINFO = 0] = "STREAMINFO", OO[OO.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", OO[OO.PICTURE = 6] = "PICTURE"
    }(VO || (VO = {}));
    const bO = (OO, DO, MO) => {
        const TO = [OO],
          HO = SO.vd.encode(LO.c);
        let IO = new Uint8Array(4 + HO.length),
          uO = new DataView(IO.buffer);
        uO.setUint32(0, HO.length, !0), IO.set(HO, 4), TO.push(IO);
        const kO = [],
          aO = (OO, DO) => {
            const MO = `${OO}=${DO}`,
              HO = SO.vd.encode(MO);
            IO = new Uint8Array(4 + HO.length), uO = new DataView(IO.buffer), uO.setUint32(0, HO.length, !0), IO.set(HO, 4), TO.push(IO), kO.push(OO)
          };
        for (const {
            key: LO,
            value: PO
          }
          of(0, SO.pc)(DO)) switch (LO) {
          case "title":
            aO("TITLE", PO);
            break;
          case "description":
            aO("DESCRIPTION", PO);
            break;
          case "artist":
            aO("ARTIST", PO);
            break;
          case "album":
            aO("ALBUM", PO);
            break;
          case "albumArtist":
            aO("ALBUMARTIST", PO);
            break;
          case "genre":
            aO("GENRE", PO);
            break;
          case "date":
            aO("DATE", PO.toISOString().slice(0, 10));
            break;
          case "comment":
            aO("COMMENT", PO);
            break;
          case "lyrics":
            aO("LYRICS", PO);
            break;
          case "trackNumber":
            aO("TRACKNUMBER", PO.toString());
            break;
          case "tracksTotal":
            aO("TRACKTOTAL", PO.toString());
            break;
          case "discNumber":
            aO("DISCNUMBER", PO.toString());
            break;
          case "discsTotal":
            aO("DISCTOTAL", PO.toString());
            break;
          case "beatsPerMinute":
            aO("BPM", PO.toString());
            break;
          case "images":
            if (!MO) break;
            for (const OO of PO) {
              const DO = "coverFront" === OO.kind ? 3 : "coverBack" === OO.kind ? 4 : 0,
                MO = new Uint8Array(OO.mimeType.length);
              for (let SO = 0; SO < OO.mimeType.length; SO++) MO[SO] = OO.mimeType.charCodeAt(SO);
              const TO = SO.vd.encode(OO.description ?? ""),
                HO = new Uint8Array(8 + MO.length + 4 + TO.length + 16 + 4 + OO.data.length),
                IO = (0, SO.Ad)(HO);
              IO.setUint32(0, DO, !1), IO.setUint32(4, MO.length, !1), HO.set(MO, 8), IO.setUint32(8 + MO.length, TO.length, !1), HO.set(TO, 12 + MO.length), IO.setUint32(28 + MO.length + TO.length, OO.data.length, !1), HO.set(OO.data, 32 + MO.length + TO.length);
              aO("METADATA_BLOCK_PICTURE", (0, SO.T)(HO))
            }
            break;
          case "raw":
            break;
          default:
            (0, SO.M)(LO)
        }
        if (DO.raw)
          for (const SO in DO.raw) {
            const OO = DO.raw[SO] ?? DO.raw[SO.toLowerCase()];
            if ("vendor" !== SO && null != OO && !kO.includes(SO))
              if ("string" === typeof OO) aO(SO, OO);
              else if (Array.isArray(OO)) {
              if (OO.every((OO => "string" === typeof OO)))
                for (const DO of OO) aO(SO, DO)
            }
          }
        const QO = new Uint8Array(4);
        (0, SO.Ad)(QO).setUint32(0, kO.length, !0), TO.splice(2, 0, QO);
        const gO = TO.reduce(((OO, DO) => OO + DO.length), 0),
          zO = new Uint8Array(gO);
        let EO = 0;
        for (const SO of TO) zO.set(SO, EO), EO += SO.length;
        return zO
      },
      GO = OO => {
        if (OO.length < 7) return null;
        if (11 !== OO[0] || 119 !== OO[1]) return null;
        const DO = new QO.c(OO);
        DO.skipBits(16), DO.skipBits(16);
        const MO = DO.readBits(2);
        if (3 === MO) return null;
        const TO = DO.readBits(6),
          SO = DO.readBits(5);
        if (SO > 8) return null;
        const HO = DO.readBits(3),
          IO = DO.readBits(3);
        0 !== (1 & IO) && 1 !== IO && DO.skipBits(2), 0 !== (4 & IO) && DO.skipBits(2), 2 === IO && DO.skipBits(2);
        return {
          fscod: MO,
          bsid: SO,
          bsmod: HO,
          acmod: IO,
          lfeon: DO.readBits(1),
          bitRateCode: Math.floor(TO / 2)
        }
      },
      nO = new Uint8Array([5, 4, 65, 67, 45, 51]),
      OD = new Uint8Array([5, 4, 69, 65, 67, 51]),
      DD = [1, 2, 3, 6],
      MD = OO => {
        if (OO.length < 6) return null;
        if (11 !== OO[0] || 119 !== OO[1]) return null;
        const DO = new QO.c(OO);
        DO.skipBits(16);
        const MO = DO.readBits(2);
        if (DO.skipBits(3), 0 !== MO && 2 !== MO) return null;
        const TO = DO.readBits(11),
          SO = DO.readBits(2);
        let HO, kO = 0;
        3 === SO ? (kO = DO.readBits(2), HO = 3) : HO = DO.readBits(2);
        const aO = DO.readBits(3),
          LO = DO.readBits(1),
          gO = DO.readBits(5);
        if (gO < 11 || gO > 16) return null;
        const zO = DD[HO];
        let EO;
        EO = SO < 3 ? IO[SO] / 1e3 : uO[kO] / 1e3;
        return {
          dataRate: Math.round((TO + 1) * EO / (16 * zO)),
          substreams: [{
            fscod: SO,
            fscod2: kO,
            bsid: gO,
            bsmod: 0,
            acmod: aO,
            lfeon: LO,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      TD = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      SD = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      HD = [16, 16, 20, 20, 0, 24, 24, 0],
      ID = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      uD = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      kD = [32e3, 44100, 48e3, 0],
      aD = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      QD = [512, 1024, 2048, 4096],
      LD = OO => {
        const DO = gD(OO),
          MO = (0, SO.Ad)(OO);
        let TO = DO ? 4 * Math.ceil(DO.frameSize / 4) : 0,
          HO = null;
        for (; TO + 4 <= OO.length && 1683496997 === MO.getUint32(TO);) {
          const DO = zD(OO.subarray(TO));
          if (!DO) break;
          HO ??= DO, TO += DO.frameSize
        }
        if (DO) return {
          frameSize: HO ? TO : DO.frameSize,
          sampleRate: DO.sampleRate,
          numberOfChannels: DO.numberOfChannels,
          sampleCount: DO.sampleCount,
          channelLayout: DO.channelLayout,
          pcmResolution: DO.pcmResolution,
          bitRate: DO.bitRate,
          core: DO,
          hasExtensions: null !== HO
        };
        if (!HO?.asset) return null;
        const {
          asset: IO
        } = HO;
        return {
          frameSize: TO,
          sampleRate: IO.sampleRate,
          numberOfChannels: IO.numberOfChannels,
          sampleCount: IO.sampleCount,
          channelLayout: IO.channelLayout,
          pcmResolution: IO.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      gD = OO => {
        if (OO.length < 18) return null;
        if (127 !== OO[0] || 254 !== OO[1] || 128 !== OO[2] || 1 !== OO[3]) return null;
        const DO = new QO.c(OO);
        if (DO.skipBits(32), DO.skipBits(1), 31 !== DO.readBits(5)) return null;
        const MO = DO.readBits(1),
          TO = DO.readBits(7) + 1;
        if (TO % 8 !== 0) return null;
        const SO = DO.readBits(14) + 1;
        if (SO < 96) return null;
        const HO = DO.readBits(6);
        if (HO >= ID.length) return null;
        const IO = TD[DO.readBits(4)];
        if (0 === IO) return null;
        const uO = SD[DO.readBits(5)];
        if (0 !== DO.readBits(1)) return null;
        DO.skipBits(4), DO.skipBits(5);
        const kO = DO.readBits(2);
        if (3 === kO) return null;
        DO.skipBits(1), MO && DO.skipBits(16), DO.skipBits(7);
        const aO = HD[DO.readBits(3)];
        if (0 === aO) return null;
        const LO = 0 !== kO;
        return {
          frameSize: SO,
          sampleRate: IO,
          numberOfChannels: ID[HO] + (LO ? 1 : 0),
          sampleCount: 32 * TO,
          channelLayout: uD[HO] | (LO ? 8 : 0),
          amode: HO,
          lfePresent: LO,
          bitRate: uO,
          pcmResolution: aO
        }
      },
      zD = OO => {
        if (OO.length < 10) return null;
        if (100 !== OO[0] || 88 !== OO[1] || 32 !== OO[2] || 37 !== OO[3]) return null;
        const DO = new QO.c(OO);
        DO.skipBits(32), DO.skipBits(8);
        const MO = DO.readBits(2),
          TO = DO.readBits(1),
          HO = 8 + 4 * TO,
          IO = 16 + 4 * TO;
        DO.skipBits(HO);
        const uO = DO.readBits(IO) + 1,
          kO = {
            frameSize: uO,
            asset: null
          };
        if (!DO.readBits(1)) return kO;
        const aO = kD[DO.readBits(2)],
          LO = 512 * (DO.readBits(3) + 1);
        DO.readBits(1) && DO.skipBits(36);
        const gO = DO.readBits(3) + 1,
          zO = DO.readBits(3) + 1,
          EO = [];
        for (let SO = 0; SO < gO; SO++) EO.push(DO.readBits(MO + 1));
        for (const QO of EO) DO.skipBits(8 * (0, SO.Ic)(QO));
        if (DO.readBits(1)) {
          DO.skipBits(2);
          const OO = DO.readBits(2) + 1 << 2,
            MO = DO.readBits(2) + 1;
          DO.skipBits(MO * OO)
        }
        for (let SO = 0; SO < zO; SO++) DO.skipBits(IO);
        DO.skipBits(9), DO.skipBits(3), DO.readBits(1) && DO.skipBits(4), DO.readBits(1) && DO.skipBits(24), DO.readBits(1) && DO.skipBits(8 * (DO.readBits(10) + 1));
        const PO = DO.readBits(5) + 1,
          xO = aD[DO.readBits(4)],
          XO = DO.readBits(8) + 1;
        let pO = 0;
        if (DO.readBits(1) && (XO > 2 && DO.skipBits(1), XO > 6 && DO.skipBits(1), DO.readBits(1))) {
          const OO = DO.readBits(2) + 1 << 2;
          pO = DO.readBits(OO)
        }
        return 0 === aO || DO.getBitsLeft() < 0 ? kO : {
          frameSize: uO,
          asset: {
            sampleRate: xO,
            numberOfChannels: XO,
            sampleCount: Math.round(LO * xO / aO),
            channelLayout: pO,
            pcmResolution: PO
          }
        }
      },
      ED = OO => {
        const DO = new Uint8Array(20),
          MO = (0, SO.Ad)(DO);
        MO.setUint32(0, OO.sampleRate), MO.setUint32(4, OO.bitRate), MO.setUint32(8, OO.bitRate), DO[12] = OO.pcmResolution;
        const TO = OO.core && !OO.hasExtensions ? 1 : 0,
          HO = new QO.c(DO);
        return HO.seekToByte(13), HO.writeBits(2, Math.max(QD.indexOf(OO.sampleCount), 0)), HO.writeBits(5, TO), HO.writeBits(1, OO.core?.lfePresent ? 1 : 0), HO.writeBits(6, OO.core?.amode ?? 0), HO.writeBits(14, OO.core ? OO.core.frameSize - 1 : 0), HO.writeBits(1, 0), HO.writeBits(3, 0), HO.writeBits(16, OO.channelLayout), HO.writeBits(1, 0), HO.writeBits(1, 0), HO.writeBits(1, 0), HO.writeBits(5, 0), DO
      }
  },
  42651: (OO, DO, MO) => {
    MO.d(DO, {
      C: () => CO,
      E: () => yO,
      I: () => eO,
      K: () => jO,
      N: () => RO,
      O: () => qO,
      R: () => hO,
      T: () => lO,
      b: () => kO,
      d: () => QO,
      f: () => uO,
      i: () => sO,
      j: () => IO,
      n: () => aO,
      o: () => HO,
      p: () => gO,
      t: () => UO,
      x: () => wO,
      y: () => KO,
      z: () => ZO
    });
    var TO = MO(42653),
      SO = MO(42614);
    const HO = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      IO = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      uO = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      kO = [...uO, ...IO],
      aO = ["webvtt"],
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
      LO = [{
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
      gO = [{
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
      zO = [{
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
      EO = ".01.01.01.01.00",
      PO = ".0.110.01.01.01.0",
      xO = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      XO = ["dtsc", "dtsh", "dtsl", "dtse"],
      pO = [{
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
      wO = (OO, DO, MO, TO, HO) => {
        if ("avc" === OO) {
          const OO = 100,
            HO = Math.ceil(DO / 16) * Math.ceil(MO / 16),
            IO = QO.find((OO => HO <= OO.maxMacroblocks && TO <= OO.maxBitrate)) ?? (0, SO.qc)(QO),
            uO = IO ? IO.level : 0;
          return `avc1.${OO.toString(16).padStart(2,"0")}${"00"}${uO.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === OO) {
          const OO = "",
            HO = 1,
            IO = "6",
            uO = DO * MO,
            kO = LO.find((OO => uO <= OO.maxPictureSize && TO <= OO.maxBitrate)) ?? (0, SO.qc)(LO),
            aO = "B0";
          return `hev1.${OO}${HO}.${IO}.${kO.tier}${kO.level}.${aO}`
        }
        if ("vp8" === OO) return "vp8";
        if ("vp9" === OO) {
          const OO = DO * MO,
            HO = "08";
          return `vp09.${"00"}.${(gO.find((DO=>OO<=DO.maxPictureSize&&TO<=DO.maxBitrate))??(0,SO.qc)(gO)).level.toString().padStart(2,"0")}.${HO}`
        }
        if ("av1" === OO) {
          const OO = 0,
            HO = DO * MO,
            IO = zO.find((OO => HO <= OO.maxPictureSize && TO <= OO.maxBitrate)) ?? (0, SO.qc)(zO),
            uO = "08";
          return `av01.${OO}.${IO.level.toString().padStart(2,"0")}${IO.tier}.${uO}`
        }
        if ("prores" === OO) {
          const OO = 2073600,
            SO = Math.pow(DO * MO / OO, .95),
            IO = pO.filter((OO => OO.alpha === HO));
          let uO = IO[0].fourCc,
            kO = 1 / 0;
          for (const {
              fourCc: DO,
              bitrate: MO
            }
            of IO) {
            const OO = Math.abs(MO * SO - TO);
            OO < kO && (kO = OO, uO = DO)
          }
          return uO
        }
        throw (0, SO.M)(OO), new TypeError(`Unhandled codec '${String(OO)}'.`)
      },
      CO = OO => {
        const DO = OO.split(".");
        return [1, 1, Number(DO[1]), 2, 1, Number(DO[2]), 3, 1, Number(DO[3]), 4, 1, DO[4] ? Number(DO[4]) : 1]
      },
      ZO = OO => {
        const DO = OO.split("."),
          MO = Number(DO[1]),
          TO = DO[2],
          SO = (MO << 5) + Number(TO.slice(0, -1)),
          HO = "H" === TO.slice(-1) ? 1 : 0,
          IO = Number(DO[3]);
        return [129, SO, (HO << 7) + ((8 === IO ? 0 : 1) << 6) + ((12 === IO ? 1 : 0) << 5) + ((DO[4] ? Number(DO[4]) : 0) << 4) + ((DO[5] ? Number(DO[5][0]) : 1) << 3) + ((DO[5] ? Number(DO[5][1]) : 1) << 2) + (DO[5] ? Number(DO[5][2]) : 0), 0]
      },
      KO = OO => {
        const {
          codec: DO,
          codecDescription: MO,
          colorSpace: HO,
          avcCodecInfo: IO,
          hevcCodecInfo: uO,
          vp9CodecInfo: kO,
          av1CodecInfo: aO,
          proresFormat: QO
        } = OO;
        if ("avc" === DO) {
          if ((0, SO.Q)(null !== OO.avcType), IO) {
            const DO = new Uint8Array([IO.avcProfileIndication, IO.profileCompatibility, IO.avcLevelIndication]);
            return `avc${OO.avcType}.${(0,SO.X)(DO)}`
          }
          if (!MO || MO.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${OO.avcType}.${(0,SO.X)(MO.subarray(1,4))}`
        }
        if ("hevc" === DO) {
          let OO, DO, TO, HO, IO, kO;
          if (uO) OO = uO.generalProfileSpace, DO = uO.generalProfileIdc, TO = (0, SO.Tc)(uO.generalProfileCompatibilityFlags), HO = uO.generalTierFlag, IO = uO.generalLevelIdc, kO = [...uO.generalConstraintIndicatorFlags];
          else {
            if (!MO || MO.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const uO = (0, SO.Ad)(MO),
              aO = uO.getUint8(1);
            OO = aO >> 6 & 3, DO = 31 & aO, TO = (0, SO.Tc)(uO.getUint32(2)), HO = aO >> 5 & 1, IO = uO.getUint8(12), kO = [];
            for (let OO = 0; OO < 6; OO++) kO.push(uO.getUint8(6 + OO))
          }
          let aO = "hev1.";
          for (aO += ["", "A", "B", "C"][OO] + DO, aO += ".", aO += TO.toString(16).toUpperCase(), aO += ".", aO += 0 === HO ? "L" : "H", aO += IO; kO.length > 0 && 0 === kO[kO.length - 1];) kO.pop();
          return kO.length > 0 && (aO += ".", aO += kO.map((OO => OO.toString(16).toUpperCase())).join(".")), aO
        }
        if ("vp8" === DO) return "vp8";
        if ("vp9" === DO) {
          if (!kO) {
            const DO = OO.width * OO.height;
            let MO = (0, SO.qc)(gO).level;
            for (const OO of gO)
              if (DO <= OO.maxPictureSize) {
                MO = OO.level;
                break
              } return `vp09.00.${MO.toString().padStart(2,"0")}.08`
          }
          let DO = `vp09.${kO.profile.toString().padStart(2,"0")}.${kO.level.toString().padStart(2,"0")}.${kO.bitDepth.toString().padStart(2,"0")}.${kO.chromaSubsampling.toString().padStart(2,"0")}`;
          return DO += `.${kO.colourPrimaries.toString().padStart(2,"0")}.${kO.transferCharacteristics.toString().padStart(2,"0")}.${kO.matrixCoefficients.toString().padStart(2,"0")}.${kO.videoFullRangeFlag.toString().padStart(2,"0")}`, DO.endsWith(EO) && (DO = DO.slice(0, -15)), DO
        }
        if ("av1" === DO) {
          if (!aO) {
            const DO = OO.width * OO.height;
            let MO = (0, SO.qc)(gO).level;
            for (const OO of gO)
              if (DO <= OO.maxPictureSize) {
                MO = OO.level;
                break
              } return `av01.0.${MO.toString().padStart(2,"0")}M.08`
          }
          const DO = aO.profile,
            MO = aO.level.toString().padStart(2, "0"),
            IO = aO.tier ? "H" : "M",
            uO = aO.bitDepth.toString().padStart(2, "0"),
            kO = aO.monochrome ? "1" : "0",
            QO = 100 * aO.chromaSubsamplingX + 10 * aO.chromaSubsamplingY + 1 * (aO.chromaSubsamplingX && aO.chromaSubsamplingY ? aO.chromaSamplePosition : 0);
          let LO, zO, EO, xO;
          (0, TO.m)(aO) ? (LO = aO.colourPrimaries, zO = aO.transferCharacteristics, EO = aO.matrixCoefficients, xO = aO.videoFullRangeFlag) : (LO = HO?.primaries ? SO.h[HO.primaries] : 1, zO = HO?.transfer ? SO.z[HO.transfer] : 1, EO = HO?.matrix ? SO.u[HO.matrix] : 1, xO = HO?.fullRange ? 1 : 0);
          let XO = `av01.${DO}.${MO}${IO}.${uO}`;
          return XO += `.${kO}.${QO.toString().padStart(3,"0")}`, XO += `.${LO.toString().padStart(2,"0")}`, XO += `.${zO.toString().padStart(2,"0")}`, XO += `.${EO.toString().padStart(2,"0")}`, XO += `.${xO}`, XO.endsWith(PO) && (XO = XO.slice(0, -17)), XO
        }
        if ("prores" === DO) return QO ?? "apch";
        throw null !== DO && (0, SO.M)(DO), new TypeError(`Unhandled codec '${DO}'.`)
      },
      UO = (OO, DO, MO) => {
        if ("aac" === OO) return DO >= 2 && MO <= 24e3 ? "mp4a.40.29" : MO <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === OO) return "mp3";
        if ("opus" === OO) return "opus";
        if ("vorbis" === OO) return "vorbis";
        if ("flac" === OO) return "flac";
        if ("ac3" === OO) return "ac-3";
        if ("eac3" === OO) return "ec-3";
        if ("dts" === OO) return "dtsc";
        if (IO.includes(OO)) return OO;
        throw new TypeError(`Unhandled codec '${OO}'.`)
      },
      sO = 48e3,
      AO = /^pcm-([usf])(\d+)(be)?$/,
      RO = OO => {
        if ((0, SO.Q)(IO.includes(OO)), "ulaw" === OO) return {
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
        const DO = AO.exec(OO);
        let MO;
        (0, SO.Q)(DO), MO = "u" === DO[1] ? "unsigned" : "s" === DO[1] ? "signed" : "float";
        return {
          dataType: MO,
          sampleSize: Number(DO[2]) / 8,
          littleEndian: "be" !== DO[3],
          silentValue: "pcm-u8" === OO ? 128 : 0
        }
      },
      jO = OO => OO.startsWith("avc1") || OO.startsWith("avc3") ? "avc" : OO.startsWith("hev1") || OO.startsWith("hvc1") ? "hevc" : "vp8" === OO ? "vp8" : OO.startsWith("vp09") ? "vp9" : OO.startsWith("av01") ? "av1" : xO.includes(OO) ? "prores" : "mp3" === OO || "mp4a.69" === OO || "mp4a.6B" === OO || "mp4a.6b" === OO || "mp4a.40.34" === OO ? "mp3" : OO.startsWith("mp4a.40.") || "mp4a.67" === OO ? "aac" : "opus" === OO || "Opus" === OO ? "opus" : "vorbis" === OO ? "vorbis" : "flac" === OO ? "flac" : "ac-3" === OO || "ac3" === OO ? "ac3" : "ec-3" === OO || "eac3" === OO ? "eac3" : XO.includes(OO) ? "dts" : "ulaw" === OO ? "ulaw" : "alaw" === OO ? "alaw" : AO.test(OO) ? OO : "webvtt" === OO ? "webvtt" : null,
      eO = OO => "avc" === OO ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === OO ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      yO = OO => "aac" === OO ? {
        aac: {
          format: "aac"
        }
      } : "opus" === OO ? {
        opus: {
          format: "opus"
        }
      } : {},
      iO = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...xO],
      YO = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      WO = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      fO = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      NO = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      lO = (OO, DO) => {
        if (!OO) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof OO) throw new TypeError("Video chunk metadata must be an object.");
        if (!OO.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof OO.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof OO.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!iO.some((DO => OO.decoderConfig.codec.startsWith(DO)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(OO.decoderConfig.codedWidth) || OO.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(OO.decoderConfig.codedHeight) || OO.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== OO.decoderConfig.displayAspectWidth && (!Number.isInteger(OO.decoderConfig.displayAspectWidth) || OO.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== OO.decoderConfig.displayAspectHeight && (!Number.isInteger(OO.decoderConfig.displayAspectHeight) || OO.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== OO.decoderConfig.displayAspectWidth !== (void 0 !== OO.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== OO.decoderConfig.description && !(0, SO.Eb)(OO.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== OO.decoderConfig.colorSpace) {
          const {
            colorSpace: DO
          } = OO.decoderConfig;
          if ("object" !== typeof DO) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const MO = Object.keys(SO.h);
          if (null != DO.primaries && !MO.includes(DO.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${MO.join(", ")}.`);
          const TO = Object.keys(SO.z);
          if (null != DO.transfer && !TO.includes(DO.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${TO.join(", ")}.`);
          const HO = Object.keys(SO.u);
          if (null != DO.matrix && !HO.includes(DO.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${HO.join(", ")}.`);
          if (null != DO.fullRange && "boolean" !== typeof DO.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (OO.decoderConfig.codec.startsWith("avc1") || OO.decoderConfig.codec.startsWith("avc3")) {
          if (!YO.test(OO.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (OO.decoderConfig.codec.startsWith("hev1") || OO.decoderConfig.codec.startsWith("hvc1")) {
          if (!WO.test(OO.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (OO.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== OO.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (OO.decoderConfig.codec.startsWith("vp09")) {
          if (!fO.test(OO.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (OO.decoderConfig.codec.startsWith("av01")) {
          if (!NO.test(OO.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (xO.some((DO => OO.decoderConfig.codec.startsWith(DO))) && !xO.some((DO => OO.decoderConfig.codec === DO))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${xO.join(", ")}.`);
        if (null !== DO && jO(OO.decoderConfig.codec) !== DO) throw new TypeError(`Video chunk metadata decoder configuration codec string '${OO.decoderConfig.codec}' does not fit to the track codec '${DO}'.`)
      },
      dO = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      qO = (OO, DO) => {
        if (!OO) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof OO) throw new TypeError("Audio chunk metadata must be an object.");
        if (!OO.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof OO.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof OO.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!dO.some((DO => OO.decoderConfig.codec.startsWith(DO)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(OO.decoderConfig.sampleRate) || OO.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(OO.decoderConfig.numberOfChannels) || OO.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== OO.decoderConfig.description && !(0, SO.Eb)(OO.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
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
          const DO = 42;
          if (!OO.decoderConfig.description || OO.decoderConfig.description.byteLength < DO) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (OO.decoderConfig.codec.startsWith("ac-3") || OO.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== OO.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (OO.decoderConfig.codec.startsWith("ec-3") || OO.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== OO.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (OO.decoderConfig.codec.startsWith("dts")) {
          if (!XO.includes(OO.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${XO.join(", ")}.`)
        } else if ((OO.decoderConfig.codec.startsWith("pcm") || OO.decoderConfig.codec.startsWith("ulaw") || OO.decoderConfig.codec.startsWith("alaw")) && !IO.includes(OO.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${IO.join(", ")}).`);
        if (null !== DO && jO(OO.decoderConfig.codec) !== DO) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${OO.decoderConfig.codec}' does not fit to the track codec '${DO}'.`)
      },
      hO = OO => {
        if (!OO) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof OO) throw new TypeError("Subtitle metadata must be an object.");
        if (!OO.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof OO.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof OO.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42701: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => gO,
      f: () => LO,
      h: () => XO,
      l: () => kO,
      m: () => pO,
      q: () => aO,
      s: () => IO
    });
    var TO = MO(42651),
      SO = MO(42614),
      HO = MO(42703);
    new Map, new Map;
    const IO = OO => {
        if (!OO || "object" !== typeof OO) throw new TypeError("Encoding config must be an object.");
        if (!TO.o.includes(OO.codec)) throw new TypeError(`Invalid video codec '${OO.codec}'. Must be one of: ${TO.o.join(", ")}.`);
        const DO = OO.bitrate;
        if (void 0 === OO.quality && void 0 === DO) throw new TypeError("config.quality must be provided.");
        if (void 0 !== OO.quality && void 0 !== DO) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== OO.quality && !(OO.quality instanceof gO)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== DO && !(DO instanceof gO) && (!Number.isInteger(DO) || DO <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
          if (void 0 !== OO.transform.crop && (0, HO.m)(OO.transform.crop, "config.transform."), void 0 !== OO.transform.process && "function" !== typeof OO.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== OO.transform.frameRate && (!Number.isFinite(OO.transform.frameRate) || OO.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== OO.transform.force && "boolean" !== typeof OO.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== OO.onEncodedPacket && "function" !== typeof OO.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== OO.onEncoderConfig && "function" !== typeof OO.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== OO.onEncodedSample && "function" !== typeof OO.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        uO(OO.codec, OO)
      },
      uO = (OO, DO) => {
        if (!DO || "object" !== typeof DO) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== DO.alpha && !["discard", "keep"].includes(DO.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const MO = DO.bitrateMode;
        if (void 0 !== MO && !["constant", "variable"].includes(MO)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== DO.latencyMode && !["quality", "realtime"].includes(DO.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== DO.fullCodecString && "string" !== typeof DO.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== DO.fullCodecString && (0, TO.K)(DO.fullCodecString) !== OO) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${OO}).`);
        if (void 0 !== DO.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(DO.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== DO.scalabilityMode && "string" !== typeof DO.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== DO.contentHint && "string" !== typeof DO.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      kO = OO => {
        const DO = OO.bitrateMode,
          MO = OO.quality._toVideoRateControl(OO.codec, OO.width, OO.height, DO),
          HO = (DO, MO, SO) => ({
            codec: OO.fullCodecString ?? (0, TO.x)(OO.codec, OO.width, OO.height, SO, "keep" === OO.alpha),
            width: OO.width,
            height: OO.height,
            displayWidth: OO.squarePixelWidth,
            displayHeight: OO.squarePixelHeight,
            bitrate: DO,
            bitrateMode: MO,
            alpha: OO.alpha ?? "discard",
            framerate: OO.framerate,
            latencyMode: OO.latencyMode,
            hardwareAcceleration: OO.hardwareAcceleration,
            scalabilityMode: OO.scalabilityMode,
            contentHint: OO.contentHint,
            ...(0, TO.I)(OO.codec)
          }),
          IO = [];
        return null !== MO.quantizer && IO.push({
          config: HO(void 0, "quantizer", MO.bitrate),
          quantizer: MO.quantizer
        }), "quantizer" !== MO.bitrateMode && IO.push({
          config: HO(MO.bitrate, MO.bitrateMode, MO.bitrate),
          quantizer: null
        }), (0, SO.Q)(IO.length > 0), IO
      },
      aO = OO => {
        if (!OO || "object" !== typeof OO) throw new TypeError("Encoding config must be an object.");
        if (!TO.b.includes(OO.codec)) throw new TypeError(`Invalid audio codec '${OO.codec}'. Must be one of: ${TO.b.join(", ")}.`);
        const DO = OO.bitrate;
        if (void 0 === OO.quality && void 0 === DO && !TO.j.includes(OO.codec) && "flac" !== OO.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== OO.quality && void 0 !== DO) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== OO.quality && !(OO.quality instanceof gO)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== DO && !(DO instanceof gO) && (!Number.isInteger(DO) || DO <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
      QO = (OO, DO) => {
        if (!DO || "object" !== typeof DO) throw new TypeError("Encoding options must be an object.");
        const MO = DO.bitrateMode;
        if (void 0 !== MO && !["constant", "variable"].includes(MO)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== DO.fullCodecString && "string" !== typeof DO.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== DO.fullCodecString && (0, TO.K)(DO.fullCodecString) !== OO) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${OO}).`)
      },
      LO = OO => {
        const DO = OO.bitrateMode;
        return {
          codec: OO.fullCodecString ?? (0, TO.t)(OO.codec, OO.numberOfChannels, OO.sampleRate),
          numberOfChannels: OO.numberOfChannels,
          sampleRate: OO.sampleRate,
          bitrate: OO.quality?._toAudioBitrate(OO.codec),
          bitrateMode: OO.quality?._bitrateMode ?? DO,
          ...(0, TO.E)(OO.codec)
        }
      };
    class gO {
      constructor(OO) {
        if ("number" !== typeof OO && "string" !== typeof OO || (OO = {
            quality: OO
          }), !OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
        if (void 0 !== OO.bitrateMode && !["constant", "variable"].includes(OO.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in OO) {
          if ("string" === typeof OO.quality ? !(OO.quality in zO) : "number" !== typeof OO.quality || Number.isNaN(OO.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== OO.preferBitrate && "boolean" !== typeof OO.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in OO || "quantizer" in OO) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof OO.quality ? zO[OO.quality] : OO.quality, this._preferBitrate = OO.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== OO.bitrate && (!Number.isInteger(OO.bitrate) || OO.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== OO.quantizer && (!Number.isInteger(OO.quantizer) || OO.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === OO.bitrate && void 0 === OO.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in OO) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = OO.bitrate, this._quantizer = OO.quantizer
        }
        this._bitrateMode = OO.bitrateMode
      }
      _toVideoRateControl(OO, DO, MO, TO) {
        const HO = EO[OO];
        let IO, uO = null,
          kO = this._bitrateMode ?? TO ?? "variable";
        if (void 0 !== this._quantizer) {
          if (HO)
            if (this._quantizer < HO.min || this._quantizer > HO.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${OO}'; must be between ${HO.min} and ${HO.max}.`)
            } else uO = this._quantizer, void 0 === this._bitrate && (kO = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${OO}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && HO && !this._preferBitrate && ((0, SO.Q)(void 0 !== this._quality), uO = (0, SO.cb)(Math.round((0, SO.tc)(HO.worst, HO.best, this._quality)), HO.min, HO.max));
        if (void 0 !== this._bitrate) IO = this._bitrate;
        else {
          let TO = this._quality;
          void 0 === TO && ((0, SO.Q)(null !== uO && HO), TO = (0, SO.cb)((uO - HO.worst) / (HO.best - HO.worst), 0, 1)), IO = xO(OO, DO, MO, PO(TO))
        }
        return {
          quantizer: uO,
          bitrate: IO,
          bitrateMode: kO
        }
      }
      _toVideoBitrate(OO, DO, MO) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, SO.Q)(void 0 !== this._quality), xO(OO, DO, MO, PO(this._quality)))
      }
      _toAudioBitrate(OO) {
        if (TO.j.includes(OO) || "flac" === OO) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const DO = PO(this._quality),
          MO = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [OO];
        if (!MO) throw new Error(`Unhandled codec: ${OO}`);
        let SO = MO * DO;
        if ("aac" === OO) {
          SO = [96e3, 128e3, 16e4, 192e3].reduce(((OO, DO) => Math.abs(DO - SO) < Math.abs(OO - SO) ? DO : OO))
        } else if ("opus" === OO || "vorbis" === OO) SO = Math.max(6e3, SO);
        else if ("mp3" === OO) {
          SO = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((OO, DO) => Math.abs(DO - SO) < Math.abs(OO - SO) ? DO : OO))
        }
        return 1e3 * Math.round(SO / 1e3)
      }
    }
    const zO = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      EO = {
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
      PO = OO => .3 * Math.exp(2.5538 * OO),
      xO = (OO, DO, MO, TO) => {
        const SO = DO * MO,
          HO = 3e6,
          IO = HO * Math.pow(SO / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [OO] * TO;
        return 1e3 * Math.ceil(IO / 1e3)
      },
      XO = (OO, DO) => "avc" === OO ? {
        avc: {
          quantizer: DO
        }
      } : "hevc" === OO ? {
        hevc: {
          quantizer: DO
        }
      } : "vp9" === OO ? {
        vp9: {
          quantizer: DO
        }
      } : "av1" === OO ? {
        av1: {
          quantizer: DO
        }
      } : void(0, SO.Q)(!1),
      pO = (OO, DO) => void 0 !== OO ? OO : void 0 !== DO ? DO instanceof gO ? DO : new gO({
        bitrate: DO
      }) : void 0
  },
  42657: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO
    });
    var TO, SO = MO(42614);
    ! function(OO) {
      OO[OO.Silent = 0] = "Silent", OO[OO.Errors = 1] = "Errors", OO[OO.Warnings = 2] = "Warnings", OO[OO.Info = 3] = "Info"
    }(TO || (TO = {}));
    class HO {
      constructor() {}
      static get level() {
        return HO._level
      }
      static set level(OO) {
        if (OO !== TO.Silent && OO !== TO.Errors && OO !== TO.Warnings && OO !== TO.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        HO._level = OO
      }
      static get _emitter() {
        return HO._emitterInstance ??= new SO.m
      }
      static on(OO, DO, MO) {
        return HO._emitter.on(OO, DO, MO)
      }
      static _error() {
        for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
        HO._emitter._emit("error", DO), HO._level >= TO.Errors && console.error(...DO)
      }
      static _warn() {
        for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
        HO._emitter._emit("warn", DO), HO._level >= TO.Warnings && console.warn(...DO)
      }
      static _info() {
        for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
        HO._emitter._emit("info", DO), HO._level >= TO.Info && console.info(...DO)
      }
    }
    HO._level = TO.Info, HO._emitterInstance = null
  },
  42705: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO,
      f: () => QO,
      j: () => kO,
      n: () => LO,
      p: () => IO
    });
    MO(42637);
    var TO = MO(42651);
    MO(42614), MO(42673);
    var SO = MO(42692);
    MO(42703), MO(42701);
    MO(42653), MO(42657), "function" === typeof SuppressedError && SuppressedError;
    class HO {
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
    class IO extends HO {
      constructor(OO) {
        if (super(), !TO.o.includes(OO)) throw new TypeError(`Invalid video codec '${OO}'. Must be one of: ${TO.o.join(", ")}.`);
        this._codec = OO
      }
    }
    const uO = (OO, DO) => {
      if (OO.metadata.hasOnlyKeyPackets && "key" !== DO.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class kO extends IO {
      constructor(OO) {
        super(OO)
      }
      add(OO, DO) {
        if (!(OO instanceof SO.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (OO.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== DO && (!DO || "object" !== typeof DO)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), uO(this._connectedTrack, OO), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, OO, DO)
      }
    }
    class aO extends HO {
      constructor(OO) {
        if (super(), !TO.b.includes(OO)) throw new TypeError(`Invalid audio codec '${OO}'. Must be one of: ${TO.b.join(", ")}.`);
        this._codec = OO
      }
    }
    class QO extends aO {
      constructor(OO) {
        super(OO)
      }
      add(OO, DO) {
        if (!(OO instanceof SO.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (OO.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== DO && (!DO || "object" !== typeof DO)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, OO, DO)
      }
    }
    class LO extends HO {
      constructor(OO) {
        if (super(), !TO.n.includes(OO)) throw new TypeError(`Invalid subtitle codec '${OO}'. Must be one of: ${TO.n.join(", ")}.`);
        this._codec = OO
      }
    }
  },
  42622: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      i: () => kO,
      l: () => SO,
      o: () => uO,
      q: () => IO,
      s: () => aO
    });
    var TO = MO(42614);
    class SO {
      constructor(OO, DO) {
        if (this.data = OO, this.mimeType = DO, !(OO instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof DO) throw new TypeError("mimeType must be a string.")
      }
    }
    class HO {
      constructor(OO, DO, MO, TO) {
        if (this.data = OO, this.mimeType = DO, this.name = MO, this.description = TO, !(OO instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== DO && "string" !== typeof DO) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== MO && "string" !== typeof MO) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== TO && "string" !== typeof TO) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const IO = OO => {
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
          for (const DO of OO.images) {
            if (!DO || "object" !== typeof DO) throw new TypeError("Each image in tags.images must be an object.");
            if (!(DO.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof DO.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(DO.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== OO.comment && "string" !== typeof OO.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== OO.raw) {
          if (!OO.raw || "object" !== typeof OO.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const DO of Object.values(OO.raw))
            if (null !== DO && "string" !== typeof DO && (!Array.isArray(DO) || !DO.every((OO => "string" === typeof OO))) && !(DO instanceof Uint8Array) && !(DO instanceof SO) && !(DO instanceof HO) && !(0, TO.$b)(DO)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      uO = OO => void 0 === OO.title && void 0 === OO.description && void 0 === OO.artist && void 0 === OO.album && void 0 === OO.albumArtist && void 0 === OO.trackNumber && void 0 === OO.tracksTotal && void 0 === OO.discNumber && void 0 === OO.discsTotal && void 0 === OO.genre && void 0 === OO.beatsPerMinute && void 0 === OO.date && void 0 === OO.lyrics && (!OO.images || 0 === OO.images.length) && void 0 === OO.comment && (void 0 === OO.raw || 0 === Object.keys(OO.raw).length),
      kO = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      aO = OO => {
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
  42614: (OO, DO, MO) => {
    function TO(OO) {
      if (!OO) throw new Error("Assertion failed.")
    }
    MO.d(DO, {
      $: () => kO,
      $b: () => JD,
      A: () => AO,
      Ad: () => UO,
      Bb: () => wD,
      Bc: () => EO,
      Bd: () => KO,
      D: () => VO,
      Dc: () => IO,
      Dd: () => ZD,
      E: () => RD,
      Eb: () => fO,
      Gb: () => gD,
      Gc: () => KD,
      Gd: () => eD,
      Hd: () => hD,
      I: () => AD,
      Ic: () => DD,
      Id: () => ZO,
      Jb: () => ED,
      M: () => cO,
      Mb: () => QD,
      Mc: () => hO,
      Nc: () => wO,
      Pc: () => CO,
      Q: () => TO,
      Qb: () => TD,
      S: () => qO,
      Sb: () => eO,
      T: () => CD,
      Tc: () => dO,
      Wb: () => pO,
      Wc: () => LO,
      X: () => lO,
      _b: () => UD,
      _c: () => GO,
      ac: () => xD,
      ad: () => bO,
      cb: () => tO,
      d: () => NO,
      dd: () => zO,
      ec: () => XO,
      ed: () => dD,
      gb: () => qD,
      h: () => yO,
      hd: () => mO,
      ic: () => kD,
      k: () => ID,
      kb: () => XD,
      ld: () => FO,
      m: () => cD,
      mb: () => WO,
      mc: () => sD,
      od: () => BO,
      pc: () => pD,
      q: () => uO,
      qb: () => PO,
      qc: () => xO,
      qd: () => jD,
      rb: () => HD,
      sb: () => aO,
      tb: () => rO,
      tc: () => oO,
      td: () => RO,
      u: () => YO,
      ub: () => nO,
      uc: () => zD,
      vd: () => jO,
      wb: () => JO,
      x: () => HO,
      xd: () => rD,
      y: () => SD,
      yb: () => OD,
      yc: () => vO,
      z: () => iO
    });
    const SO = Math.PI / 180,
      HO = 180 / Math.PI,
      IO = OO => {
        const DO = (OO % 360 + 360) % 360;
        if (0 === DO || 90 === DO || 180 === DO || 270 === DO) return DO;
        throw new Error(`Invalid rotation ${OO}.`)
      },
      uO = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      kO = (OO, DO, MO) => {
        const [TO, SO, , HO, IO] = OO, uO = Math.abs(TO) * DO + Math.abs(HO) * MO, kO = Math.abs(SO) * DO + Math.abs(IO) * MO;
        return EO(EO(gO(-DO / 2, -MO / 2), OO), gO(uO / 2, kO / 2))
      },
      aO = OO => {
        const [DO, MO] = OO, TO = Math.atan2(MO, QO(OO) ? -DO : DO);
        return IO(bO(TO * HO, 90))
      },
      QO = OO => {
        const [DO, MO, , TO, SO] = OO;
        return DO * SO - MO * TO < 0
      },
      LO = OO => {
        const DO = OO * SO,
          MO = Math.round(Math.cos(DO)),
          TO = Math.round(Math.sin(DO));
        return [MO, TO, 0, -TO, MO, 0, 0, 0, 1]
      },
      gO = (OO, DO) => [1, 0, 0, 0, 1, 0, OO, DO, 1],
      zO = (OO, DO) => [OO, 0, 0, 0, DO, 0, 0, 0, 1],
      EO = (OO, DO) => {
        const MO = new Array(9);
        for (let TO = 0; TO < 3; TO++)
          for (let SO = 0; SO < 3; SO++) MO[3 * TO + SO] = OO[3 * TO] * DO[SO] + OO[3 * TO + 1] * DO[3 + SO] + OO[3 * TO + 2] * DO[6 + SO];
        return MO
      },
      PO = (OO, DO, MO, TO) => ({
        rotation: IO(OO + (DO ? -MO : MO)),
        flip: DO !== TO
      }),
      xO = OO => OO && OO[OO.length - 1],
      XO = OO => OO >= 0 && OO < 2 ** 32,
      pO = OO => OO >= -(2 ** 31) && OO < 2 ** 31,
      wO = OO => {
        let DO = 0;
        for (; 0 === OO.readBits(1) && DO < 32;) DO++;
        if (DO >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << DO) - 1 + OO.readBits(DO)
      },
      CO = OO => {
        const DO = wO(OO);
        return 0 === (1 & DO) ? -(DO >> 1) : DO + 1 >> 1
      },
      ZO = (OO, DO, MO, TO) => {
        for (let SO = DO; SO < MO; SO++) {
          const DO = Math.floor(SO / 8);
          let HO = OO[DO];
          const IO = 7 - (7 & SO);
          HO &= ~(1 << IO), HO |= (TO & 1 << MO - SO - 1) >> MO - SO - 1 << IO, OO[DO] = HO
        }
      },
      KO = OO => OO.constructor === Uint8Array ? OO : ArrayBuffer.isView(OO) ? new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength) : new Uint8Array(OO),
      UO = OO => OO.constructor === DataView ? OO : ArrayBuffer.isView(OO) ? new DataView(OO.buffer, OO.byteOffset, OO.byteLength) : new DataView(OO),
      sO = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const DO = new Uint8Array(3 * OO.length);
          let MO = 0;
          for (let TO = 0; TO < OO.length; TO++) {
            let SO = OO.charCodeAt(TO);
            if (SO < 128) DO[MO++] = SO;
            else if (SO < 2048) DO[MO++] = 192 | SO >> 6, DO[MO++] = 128 | 63 & SO;
            else if (SO < 55296 || SO > 57343) DO[MO++] = 224 | SO >> 12, DO[MO++] = 128 | SO >> 6 & 63, DO[MO++] = 128 | 63 & SO;
            else {
              const HO = TO + 1 < OO.length ? OO.charCodeAt(TO + 1) : 0;
              SO < 56320 && HO >= 56320 && HO <= 57343 ? (SO = 65536 + (SO - 55296 << 10) + (HO - 56320), TO++, DO[MO++] = 240 | SO >> 18, DO[MO++] = 128 | SO >> 12 & 63, DO[MO++] = 128 | SO >> 6 & 63, DO[MO++] = 128 | 63 & SO) : (DO[MO++] = 239, DO[MO++] = 191, DO[MO++] = 189)
            }
          }
          return DO.slice(0, MO)
        }
      },
      AO = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const DO = OO.trim().toLowerCase();
          if ("utf-8" === DO || "utf8" === DO || "unicode-1-1-utf-8" === DO) this.encoding = "utf-8";
          else if ("utf-16le" === DO || "utf-16" === DO) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== DO) throw new RangeError(`The encoding label provided ('${OO}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(OO) {
          const DO = OO ? KO(OO) : new Uint8Array(0),
            MO = [];
          if ("utf-8" === this.encoding) {
            let OO = DO.length >= 3 && 239 === DO[0] && 187 === DO[1] && 191 === DO[2] ? 3 : 0;
            for (; OO < DO.length;) {
              const TO = DO[OO];
              if (TO < 128) {
                MO.push(TO), OO++;
                continue
              }
              let SO, HO;
              if (TO >= 194 && TO < 224) SO = 1, HO = 31 & TO;
              else if (TO >= 224 && TO < 240) SO = 2, HO = 15 & TO;
              else {
                if (!(TO >= 240 && TO < 245)) {
                  MO.push(65533), OO++;
                  continue
                }
                SO = 3, HO = 7 & TO
              }
              let IO = 224 === TO ? 160 : 240 === TO ? 144 : 128,
                uO = 237 === TO ? 159 : 244 === TO ? 143 : 191,
                kO = 1;
              for (; kO <= SO; kO++) {
                const MO = OO + kO < DO.length ? DO[OO + kO] : 0;
                if (MO < IO || MO > uO) break;
                HO = HO << 6 | 63 & MO, IO = 128, uO = 191
              }
              OO += kO, kO <= SO ? MO.push(65533) : HO >= 65536 ? (HO -= 65536, MO.push(55296 | HO >> 10, 56320 | 1023 & HO)) : MO.push(HO)
            }
          } else {
            const OO = "utf-16le" === this.encoding,
              TO = OO ? 255 : 254,
              SO = OO ? 254 : 255;
            let HO = DO.length >= 2 && DO[0] === TO && DO[1] === SO ? 2 : 0;
            for (; HO + 1 < DO.length;) {
              const TO = OO ? DO[HO] | DO[HO + 1] << 8 : DO[HO] << 8 | DO[HO + 1];
              if (HO += 2, TO >= 55296 && TO <= 56319) {
                const SO = HO + 1 < DO.length ? OO ? DO[HO] | DO[HO + 1] << 8 : DO[HO] << 8 | DO[HO + 1] : -1;
                SO >= 56320 && SO <= 57343 ? (MO.push(TO, SO), HO += 2) : MO.push(65533)
              } else TO >= 56320 && TO <= 57343 ? MO.push(65533) : MO.push(TO)
            }
            HO < DO.length && MO.push(65533)
          }
          let TO = "";
          for (let SO = 0; SO < MO.length; SO += 8192) TO += String.fromCharCode(...MO.slice(SO, SO + 8192));
          return TO
        }
      },
      RO = new AO,
      jO = new sO,
      eO = OO => {
        for (let DO = 0; DO < OO.length; DO++) {
          if (OO.charCodeAt(DO) > 255) return !1
        }
        return !0
      },
      yO = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      iO = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      YO = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      WO = OO => !OO || null == OO.primaries && null == OO.transfer && null == OO.matrix && null == OO.fullRange,
      fO = OO => OO instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && OO instanceof SharedArrayBuffer || ArrayBuffer.isView(OO);
    class NO {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let OO;
        const DO = new Promise((DO => {
            let MO = !1;
            OO = () => {
              MO || (DO(), this.pending--, MO = !0)
            }
          })),
          MO = this.currentPromise;
        return this.currentPromise = DO, this.pending++, await MO, OO
      }
    }
    const lO = OO => [...OO].map((OO => OO.toString(16).padStart(2, "0"))).join(""),
      dO = OO => (OO = (OO = (OO = (OO = (OO = OO >> 1 & 1431655765 | (1431655765 & OO) << 1) >> 2 & 858993459 | (858993459 & OO) << 2) >> 4 & 252645135 | (252645135 & OO) << 4) >> 8 & 16711935 | (16711935 & OO) << 8) >> 16 & 65535 | (65535 & OO) << 16) >>> 0,
      qO = (OO, DO, MO) => {
        let TO = 0,
          SO = OO.length - 1,
          HO = -1;
        for (; TO <= SO;) {
          const IO = TO + (SO - TO + 1) / 2 | 0;
          MO(OO[IO]) <= DO ? (HO = IO, TO = IO + 1) : SO = IO - 1
        }
        return HO
      },
      hO = () => {
        let OO, DO;
        return {
          promise: new Promise(((MO, TO) => {
            OO = MO, DO = TO
          })),
          resolve: OO,
          reject: DO
        }
      },
      rO = (OO, DO) => {
        for (let MO = OO.length - 1; MO >= 0; MO--)
          if (DO(OO[MO])) return MO;
        return -1
      },
      cO = OO => {
        throw new Error(`Unexpected value: ${OO}`)
      },
      JO = (OO, DO, MO) => {
        const TO = OO.getUint8(DO),
          SO = OO.getUint8(DO + 1),
          HO = OO.getUint8(DO + 2);
        return MO ? TO | SO << 8 | HO << 16 : TO << 16 | SO << 8 | HO
      },
      BO = (OO, DO, MO, TO) => {
        MO >>>= 0, MO &= 16777215, TO ? (OO.setUint8(DO, 255 & MO), OO.setUint8(DO + 1, MO >>> 8 & 255), OO.setUint8(DO + 2, MO >>> 16 & 255)) : (OO.setUint8(DO, MO >>> 16 & 255), OO.setUint8(DO + 1, MO >>> 8 & 255), OO.setUint8(DO + 2, 255 & MO))
      },
      mO = (OO, DO, MO, TO) => {
        (MO = tO(MO, -8388608, 8388607)) < 0 && (MO = MO + 16777216 & 16777215), BO(OO, DO, MO, TO)
      },
      FO = (OO, DO, MO, TO) => {
        TO ? (OO.setUint32(DO + 0, MO, !0), OO.setInt32(DO + 4, Math.floor(MO / 2 ** 32), !0)) : (OO.setInt32(DO + 0, Math.floor(MO / 2 ** 32), !0), OO.setUint32(DO + 4, MO, !0))
      },
      tO = (OO, DO, MO) => Math.max(DO, Math.min(MO, OO)),
      oO = (OO, DO, MO) => OO + (DO - OO) * MO,
      vO = (OO, DO) => OO - Math.floor(OO / DO) * DO,
      VO = "und",
      bO = (OO, DO) => Math.round(OO / DO) * DO,
      GO = (OO, DO) => Math.round(OO * DO) / DO,
      nO = (OO, DO) => Math.floor(OO * DO) / DO,
      OD = OO => {
        let DO = 0;
        for (; OO;) DO++, OO >>= 1;
        return DO
      },
      DD = OO => {
        let DO = 0;
        for (; 0 !== OO;) OO &= OO - 1, DO++;
        return DO
      },
      MD = /^[a-z]{3}$/,
      TD = OO => MD.test(OO),
      SD = 1e6 * (1 + Number.EPSILON),
      HD = (OO, DO) => {
        const MO = OO < 0 ? -1 : 1;
        let TO = 0,
          SO = 1,
          HO = 1,
          IO = 0,
          uO = OO = Math.abs(OO);
        for (;;) {
          const OO = Math.floor(uO),
            kO = OO * HO + TO,
            aO = OO * IO + SO;
          if (aO > DO) return {
            num: MO * HO,
            den: IO
          };
          if (TO = HO, SO = IO, HO = kO, IO = aO, uO = 1 / (uO - OO), !isFinite(uO)) break
        }
        return {
          num: MO * HO,
          den: IO
        }
      };
    class ID {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(OO) {
        return this.currentPromise = this.currentPromise.then(OO)
      }
    }
    let uD = null;
    const kD = () => null !== uD ? uD : uD = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let aD = null;
    const QD = () => null !== aD ? aD : aD = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let LD = null;
    const gD = () => null !== LD ? LD : LD = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const zD = OO => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${OO} is not available in this environment.` : `${OO} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      ED = OO => OO instanceof DOMException && "QuotaExceededError" === OO.name && /reclaimed/i.test(OO.message),
      PD = (async () => {})().constructor,
      xD = OO => OO instanceof PD || OO instanceof Promise || "function" === typeof OO?.then,
      XD = (OO, DO) => -1 !== OO ? OO : DO,
      pD = function*(OO) {
        for (const DO in OO) {
          const MO = OO[DO];
          void 0 !== MO && (yield {
            key: DO,
            value: MO
          })
        }
      },
      wD = OO => {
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
      CD = OO => {
        let DO = "";
        for (let MO = 0; MO < OO.length; MO++) DO += String.fromCharCode(OO[MO]);
        return btoa(DO)
      },
      ZD = (OO, DO) => {
        if (OO.length !== DO.length) return !1;
        for (let MO = 0; MO < OO.length; MO++)
          if (OO[MO] !== DO[MO]) return !1;
        return !0
      },
      KD = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      UD = OO => "number" === typeof OO && !Number.isNaN(OO),
      sD = (OO, DO) => {
        if (DO.includes("://")) return DO;
        if (OO.includes("://")) {
          const DO = OO.indexOf("?"); - 1 !== DO && (OO = OO.slice(0, DO))
        }
        let MO;
        if (DO.startsWith("/")) {
          const TO = OO.indexOf("://");
          if (-1 === TO) MO = DO;
          else {
            const SO = OO.indexOf("/", TO + 3);
            MO = -1 === SO ? OO + DO : OO.slice(0, SO) + DO
          }
        } else {
          const TO = OO.lastIndexOf("/");
          MO = -1 === TO ? DO : OO.slice(0, TO + 1) + DO
        }
        let TO = "";
        const SO = MO.indexOf("://");
        if (-1 !== SO) {
          const OO = MO.indexOf("/", SO + 3); - 1 !== OO && (TO = MO.slice(0, OO), MO = MO.slice(OO))
        }
        const HO = MO.split("/"),
          IO = [];
        for (const uO of HO) ".." === uO ? IO.pop() : "." !== uO && IO.push(uO);
        return TO + IO.join("/")
      },
      AD = (OO, DO) => {
        let MO = -1,
          TO = 1 / 0;
        for (let SO = 0; SO < OO.length; SO++) {
          const HO = DO(OO[SO]);
          HO < TO && (TO = HO, MO = SO)
        }
        return MO
      },
      RD = (OO, DO) => {
        let MO = -1,
          TO = -1 / 0;
        for (let SO = 0; SO < OO.length; SO++) {
          const HO = DO(OO[SO]);
          HO > TO && (TO = HO, MO = SO)
        }
        return MO
      },
      jD = OO => {
        TO(Number.isInteger(OO.num)), TO(Number.isInteger(OO.den)), TO(0 !== OO.den);
        let DO = Math.abs(OO.num),
          MO = Math.abs(OO.den);
        for (; 0 !== MO;) {
          const OO = DO % MO;
          DO = MO, MO = OO
        }
        const SO = DO || 1;
        return {
          num: OO.num / SO,
          den: OO.den / SO
        }
      },
      eD = (OO, DO) => {
        if ("object" !== typeof OO || !OO) throw new TypeError(`${DO} must be an object.`);
        if (!Number.isInteger(OO.left) || OO.left < 0) throw new TypeError(`${DO}.left must be a non-negative integer.`);
        if (!Number.isInteger(OO.top) || OO.top < 0) throw new TypeError(`${DO}.top must be a non-negative integer.`);
        if (!Number.isInteger(OO.width) || OO.width < 0) throw new TypeError(`${DO}.width must be a non-negative integer.`);
        if (!Number.isInteger(OO.height) || OO.height < 0) throw new TypeError(`${DO}.height must be a non-negative integer.`)
      };
    let yD, iD = 1;
    const YD = new Map,
      WD = new Map,
      fD = () => "undefined" === typeof window,
      ND = () => {
        const OO = new Map,
          DO = new Map;
        self.onmessage = MO => {
          const TO = MO.data;
          switch (TO.type) {
            case "set-timeout": {
              const DO = setTimeout((() => {
                OO.delete(TO.timerId), self.postMessage({
                  type: "fire",
                  timerId: TO.timerId
                })
              }), TO.delay);
              OO.set(TO.timerId, DO)
            }
            break;
            case "set-interval": {
              const OO = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: TO.timerId
                })
              }), TO.delay);
              DO.set(TO.timerId, OO)
            }
            break;
            case "clear-timeout": {
              const DO = OO.get(TO.timerId);
              void 0 !== DO && (clearTimeout(DO), OO.delete(TO.timerId))
            }
            break;
            case "clear-interval": {
              const OO = DO.get(TO.timerId);
              void 0 !== OO && (clearInterval(OO), DO.delete(TO.timerId))
            }
          }
        }
      },
      lD = () => {
        if (yD) return yD;
        const OO = `(${ND.toString()})();`,
          DO = URL.createObjectURL(new Blob([OO], {
            type: "text/javascript"
          }));
        return yD = new Worker(DO), URL.revokeObjectURL(DO), yD.onmessage = OO => {
          const DO = OO.data,
            MO = YD.get(DO.timerId);
          if (MO) return YD.delete(DO.timerId), void MO();
          const TO = WD.get(DO.timerId);
          TO && TO()
        }, yD
      },
      dD = (OO, DO) => {
        if (fD()) return {
          id: setInterval(OO, DO)
        };
        const MO = iD++;
        return WD.set(MO, (() => {
          OO()
        })), lD().postMessage({
          type: "set-interval",
          timerId: MO,
          delay: DO
        }), {
          id: MO
        }
      },
      qD = OO => {
        fD() ? clearInterval(OO.id) : (TO("number" === typeof OO.id), WD.delete(OO.id), lD().postMessage({
          type: "clear-interval",
          timerId: OO.id
        }))
      },
      hD = OO => new Promise((DO => setTimeout(DO, OO))),
      rD = OO => Array.isArray(OO) ? OO : [OO];
    class cD {
      constructor() {
        this._listeners = new Map
      }
      on(OO, DO, MO) {
        this._listeners.has(OO) || this._listeners.set(OO, new Set);
        const TO = {
          PL: DO,
          once: MO?.once ?? !1
        };
        return this._listeners.get(OO).add(TO), () => {
          this._listeners.get(OO)?.delete(TO)
        }
      }
      _emit() {
        for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
        const [TO, SO] = DO, HO = this._listeners.get(TO);
        if (HO)
          for (const uO of HO) {
            try {
              uO.PL(SO)
            } catch (IO) {
              console.error(IO)
            }
            uO.once && HO.delete(uO)
          }
      }
    }
    const JD = OO => null !== OO && "object" === typeof OO && Object.getPrototypeOf(OO) === Object.prototype && Object.values(OO).every((OO => "string" === typeof OO))
  },
  42629: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => lM,
      g: () => dM,
      i: () => NM,
      k: () => WM,
      o: () => hM
    });
    var TO = MO(42637),
      SO = MO(42651);
    var HO;
    ! function(OO) {
      OO[OO.FrameCount = 1] = "FrameCount", OO[OO.FileSize = 2] = "FileSize", OO[OO.Toc = 4] = "Toc"
    }(HO || (HO = {}));
    var IO = MO(42657),
      uO = MO(42614);
    class kO {
      constructor(OO, DO, MO, TO, SO) {
        this.bytes = OO, this.view = DO, this.offset = MO, this.start = TO, this.end = SO, this.bufferPos = TO - MO
      }
      static tempFromBytes(OO) {
        return new kO(OO, (0, uO.Ad)(OO), 0, 0, OO.length)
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
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - OO;
        if (OO < this.start || OO + DO > this.end) throw new RangeError("Slicing outside of original slice.");
        return new kO(this.bytes, this.view, this.offset, OO, OO + DO)
      }
    }
    const aO = (OO, DO) => {
        if (OO.filePos < OO.start || OO.filePos + DO > OO.end) throw new RangeError(`Tried reading [${OO.filePos}, ${OO.filePos+DO}), but slice is [${OO.start}, ${OO.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      QO = (OO, DO) => {
        aO(OO, DO);
        const MO = OO.bytes.subarray(OO.bufferPos, OO.bufferPos + DO);
        return OO.bufferPos += DO, MO
      };
    var LO, gO;
    ! function(OO) {
      OO[OO.Unsynchronisation = 128] = "Unsynchronisation", OO[OO.ExtendedHeader = 64] = "ExtendedHeader", OO[OO.ExperimentalIndicator = 32] = "ExperimentalIndicator", OO[OO.Footer = 16] = "Footer"
    }(LO || (LO = {})),
    function(OO) {
      OO[OO.ISO_8859_1 = 0] = "ISO_8859_1", OO[OO.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", OO[OO.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", OO[OO.UTF_8 = 3] = "UTF_8"
    }(gO || (gO = {}));
    var zO = MO(42622);
    class EO {
      constructor(OO) {
        this.mutex = new uO.d, this.trackTimestampInfo = new WeakMap, this.output = OO
      }
      onTrackClose(OO) {}
      validateTimestamp(OO, DO, MO) {
        let TO = this.trackTimestampInfo.get(OO);
        if (TO) {
          if (MO && (TO.maxTimestampBeforeLastKeyPacket = TO.maxTimestamp), null !== TO.maxTimestampBeforeLastKeyPacket && DO < TO.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${DO}s, but largest timestamp is ${TO.maxTimestampBeforeLastKeyPacket}s.`);
          TO.maxTimestamp = Math.max(TO.maxTimestamp, DO)
        } else {
          if (!MO) throw new Error("First packet must be a key packet.");
          TO = {
            maxTimestamp: DO,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(OO, TO)
        }
      }
    }
    var PO = MO(42653),
      xO = MO(42646);
    var XO = MO(42673),
      pO = MO(42664);
    class wO {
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
        for (let DO = 0; DO < OO.length; DO++) this.helperView.setUint8(DO % 8, OO.charCodeAt(DO)), DO % 8 === 7 && this.writer.write(this.helper);
        OO.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, OO.length % 8))
      }
      writeBox(OO) {
        if (this.offsets.set(OO, this.writer.getPos()), OO.contents && !OO.children) this.writeBoxHeader(OO, OO.size ?? OO.contents.byteLength + 8), this.writer.write(OO.contents);
        else {
          const DO = this.writer.getPos();
          if (this.writeBoxHeader(OO, 0), OO.contents && this.writer.write(OO.contents), OO.children)
            for (const SO of OO.children) SO && this.writeBox(SO);
          const MO = this.writer.getPos(),
            TO = OO.size ?? MO - DO;
          this.writer.seek(DO), this.writeBoxHeader(OO, TO), this.writer.seek(MO)
        }
      }
      writeBoxHeader(OO, DO) {
        this.writeU32(OO.largeSize ? 1 : DO), this.writeAscii(OO.type), OO.largeSize && this.writeU64(DO)
      }
      measureBoxHeader(OO) {
        return 8 + (OO.largeSize ? 8 : 0)
      }
      patchBox(OO) {
        const DO = this.offsets.get(OO);
        (0, uO.Q)(void 0 !== DO);
        const MO = this.writer.getPos();
        this.writer.seek(DO), this.writeBox(OO), this.writer.seek(MO)
      }
      measureBox(OO) {
        if (OO.contents && !OO.children) {
          return this.measureBoxHeader(OO) + OO.contents.byteLength
        } {
          let DO = this.measureBoxHeader(OO);
          if (OO.contents && (DO += OO.contents.byteLength), OO.children)
            for (const MO of OO.children) MO && (DO += this.measureBox(MO));
          return DO
        }
      }
    }
    const CO = new Uint8Array(8),
      ZO = new DataView(CO.buffer),
      KO = OO => [(OO % 256 + 256) % 256],
      UO = OO => (ZO.setUint16(0, OO, !1), [CO[0], CO[1]]),
      sO = OO => (ZO.setInt16(0, OO, !1), [CO[0], CO[1]]),
      AO = OO => (ZO.setUint32(0, OO, !1), [CO[1], CO[2], CO[3]]),
      RO = OO => (ZO.setUint32(0, OO, !1), [CO[0], CO[1], CO[2], CO[3]]),
      jO = OO => (ZO.setInt32(0, OO, !1), [CO[0], CO[1], CO[2], CO[3]]),
      eO = OO => (ZO.setUint32(0, Math.floor(OO / 2 ** 32), !1), ZO.setUint32(4, OO, !1), [CO[0], CO[1], CO[2], CO[3], CO[4], CO[5], CO[6], CO[7]]),
      yO = OO => (ZO.setInt32(0, Math.floor(OO / 2 ** 32), !1), ZO.setUint32(4, OO, !1), [CO[0], CO[1], CO[2], CO[3], CO[4], CO[5], CO[6], CO[7]]),
      iO = OO => (ZO.setInt16(0, 256 * OO, !1), [CO[0], CO[1]]),
      YO = OO => (ZO.setInt32(0, 65536 * OO, !1), [CO[0], CO[1], CO[2], CO[3]]),
      WO = OO => (ZO.setInt32(0, 2 ** 30 * OO, !1), [CO[0], CO[1], CO[2], CO[3]]),
      fO = (OO, DO) => {
        const MO = [];
        let TO = OO;
        do {
          let OO = 127 & TO;
          TO >>= 7, MO.length > 0 && (OO |= 128), MO.push(OO), void 0 !== DO && DO--
        } while (TO > 0 || DO);
        return MO.reverse()
      },
      NO = function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const MO = Array(OO.length).fill(null).map(((DO, MO) => OO.charCodeAt(MO)));
        return DO && MO.push(0), MO
      },
      lO = OO => [YO(OO[0]), YO(OO[1]), WO(OO[2]), YO(OO[3]), YO(OO[4]), WO(OO[5]), YO(OO[6]), YO(OO[7]), WO(OO[8])],
      dO = (OO, DO, MO) => ({
        type: OO,
        contents: DO && new Uint8Array(DO.flat(10)),
        children: MO
      }),
      qO = (OO, DO, MO, TO, SO) => dO(OO, [KO(DO), AO(MO), TO ?? []], SO),
      hO = () => dO("styp", [NO("iso5"), RO(0), NO("iso5"), NO("iso6"), NO("mp41"), NO("cmfc"), NO("dash")]),
      rO = (OO, DO) => {
        const MO = Math.max(0, OO.minWrittenTimestamp);
        let TO = Math.max(0, OO.maxWrittenEndTimestamp - MO);
        return Number.isFinite(TO) || (TO = 0), qO("sidx", 1, 0, [RO(1), RO(QM), eO(gM(MO, QM)), eO(0), UO(0), UO(1), RO(2147483647 & DO), RO(gM(TO, QM)), RO(0)])
      },
      cO = OO => ({
        type: "mdat",
        largeSize: OO
      }),
      JO = OO => dO("moov", void 0, [BO(OO.creationTime, OO.trackDatas), ...OO.trackDatas.map((DO => mO(DO, OO.creationTime))), OO.isFragmented ? iD(OO.trackDatas) : null, FD(OO)]),
      BO = (OO, DO) => {
        const MO = Math.max(0, ...DO.map((OO => Math.max(0, gM(zM(OO), QM) + gM(OO.startTimestampOffset ?? 0, QM))))),
          TO = Math.max(0, ...DO.map((OO => OO.track.id))) + 1,
          SO = !(0, uO.ec)(OO) || !(0, uO.ec)(MO),
          HO = SO ? eO : RO;
        return qO("mvhd", +SO, 0, [HO(OO), HO(OO), RO(QM), HO(MO), YO(1), iO(1), Array(10).fill(0), lO(uO.q), Array(24).fill(0), RO(TO)])
      },
      mO = (OO, DO) => {
        const MO = LM(OO),
          TO = null !== OO.startTimestampOffset && 0 !== OO.startTimestampOffset;
        return dO("trak", void 0, [FO(OO, DO), TO ? tO(OO) : null, oO(OO, DO), void 0 !== MO.name ? dO("udta", void 0, [dO("name", [...uO.vd.encode(MO.name)])]) : null])
      },
      FO = (OO, DO) => {
        const MO = Math.max(0, gM(zM(OO), QM) + gM(OO.startTimestampOffset ?? 0, QM)),
          TO = !(0, uO.ec)(DO) || !(0, uO.ec)(MO),
          SO = TO ? eO : RO;
        let HO;
        if ("video" === OO.type && OO.track.metadata.transformationMatrix) HO = OO.track.metadata.transformationMatrix;
        else if ("video" === OO.type) {
          const {
            rotation: DO,
            flip: MO
          } = OO.track.metadata, TO = (0, uO.Bc)((0, uO.Wc)(DO ?? 0), (0, uO.dd)(MO ? -1 : 1, 1));
          HO = (0, uO.$)(TO, OO.info.width, OO.info.height)
        } else HO = uO.q;
        let IO = 2;
        !1 !== OO.track.metadata.disposition?.default && (IO |= 1);
        const kO = "video" === OO.type ? 0 : "audio" === OO.type ? 1 : "subtitle" === OO.type ? 2 : (0, uO.M)(OO);
        return qO("tkhd", +TO, IO, [SO(DO), SO(DO), RO(OO.track.id), RO(0), SO(MO), Array(8).fill(0), UO(0), UO(kO), iO("audio" === OO.type ? 1 : 0), UO(0), lO(HO), YO("video" === OO.type ? OO.info.width : 0), YO("video" === OO.type ? OO.info.height : 0)])
      },
      tO = OO => {
        const DO = OO.startTimestampOffset;
        if ((0, uO.Q)(null !== DO), DO > 0) {
          const MO = gM(DO, QM),
            TO = gM(zM(OO), QM),
            SO = !(0, uO.ec)(MO) || !(0, uO.ec)(TO),
            HO = SO ? eO : RO,
            IO = SO ? yO : jO;
          return dO("edts", void 0, [qO("elst", SO ? 1 : 0, 0, [RO(2), HO(MO), IO(-1), YO(1), HO(TO), IO(0), YO(1)])])
        } {
          const MO = gM(-DO, OO.timescale),
            TO = Math.max(0, gM(zM(OO), QM) + gM(DO, QM)),
            SO = !(0, uO.Wb)(MO) || !(0, uO.ec)(TO),
            HO = SO ? eO : RO,
            IO = SO ? yO : jO;
          return dO("edts", void 0, [qO("elst", SO ? 1 : 0, 0, [RO(1), HO(TO), IO(MO), YO(1)])])
        }
      },
      oO = (OO, DO) => dO("mdia", void 0, [vO(OO, DO), GO(!0, VO[OO.type], bO[OO.type]), nO(OO)]),
      vO = (OO, DO) => {
        const MO = gM(zM(OO), OO.timescale),
          TO = !(0, uO.ec)(DO) || !(0, uO.ec)(MO),
          SO = TO ? eO : RO;
        return qO("mdhd", +TO, 0, [SO(DO), SO(DO), RO(OO.timescale), SO(MO), UO(IM(OO.track.metadata.languageCode ?? uO.D)), UO(0)])
      },
      VO = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      bO = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      GO = function(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return qO("hdlr", 0, 0, [OO ? NO("mhlr") : RO(0), NO(DO), NO(TO), RO(0), RO(0), NO(MO, !0)])
      },
      nO = OO => dO("minf", void 0, [OD[OO.type](), DD(), SD(OO)]),
      OD = {
        video: () => qO("vmhd", 0, 1, [UO(0), UO(0), UO(0), UO(0)]),
        audio: () => qO("smhd", 0, 0, [UO(0), UO(0)]),
        subtitle: () => qO("nmhd", 0, 0)
      },
      DD = () => dO("dinf", void 0, [MD()]),
      MD = () => qO("dref", 0, 0, [RO(1)], [TD()]),
      TD = () => qO("url ", 0, 1),
      SD = OO => {
        const DO = OO.compositionTimeOffsetTable.length > 1 || OO.compositionTimeOffsetTable.some((OO => 0 !== OO.sampleCompositionTimeOffset));
        return dO("stbl", void 0, [HD(OO), UD(OO), DO ? eD(OO) : null, DO ? yD(OO) : null, AD(OO), RD(OO), jD(OO), sD(OO)])
      },
      HD = OO => {
        let DO;
        if ("video" === OO.type) DO = ID(OM(OO.track.source._codec, OO.info.decoderConfig.codec), OO);
        else if ("audio" === OO.type) {
          const MO = MM(OO.track.source._codec, OO.info.decoderConfig.codec, OO.muxer.isQuickTime);
          (0, uO.Q)(MO), DO = LD(MO, OO)
        } else "subtitle" === OO.type && (DO = KD(SM[OO.track.source._codec], OO));
        return (0, uO.Q)(DO), qO("stsd", 0, 0, [RO(1)], [DO])
      },
      ID = (OO, DO) => dO(OO, [Array(6).fill(0), UO(1), UO(0), UO(0), Array(12).fill(0), UO(DO.info.width), UO(DO.info.height), RO(4718592), RO(4718592), RO(0), UO(1), KO(pO.c.length), NO(pO.c), Array(31 - pO.c.length).fill(0), UO(DO.info.hasAlphaChannel ? 32 : 24), sO(65535)], [DM[DO.track.source._codec]?.(DO) ?? null, kD(DO), (0, uO.mb)(DO.info.decoderConfig.colorSpace) ? null : aD(DO), uD(DO)]),
      uD = OO => 0 === OO.avgBitrate && 0 === OO.maxBitrate ? null : dO("btrt", [RO(0), RO(OO.maxBitrate), RO(OO.avgBitrate)]),
      kD = OO => OO.info.pixelAspectRatio.num === OO.info.pixelAspectRatio.den ? null : dO("pasp", [RO(OO.info.pixelAspectRatio.num), RO(OO.info.pixelAspectRatio.den)]),
      aD = OO => {
        const DO = OO.info.decoderConfig.colorSpace;
        return dO("colr", [NO(OO.muxer.isQuickTime ? "nclc" : "nclx"), UO(null != DO?.primaries ? uO.h[DO.primaries] : 2), UO(null != DO?.transfer ? uO.z[DO.transfer] : 2), UO(null != DO?.matrix ? uO.u[DO.matrix] : 2), OO.muxer.isQuickTime ? [] : KO((DO?.fullRange ? 1 : 0) << 7)])
      },
      QD = OO => {
        if (!OO.info.decoderConfig) return null;
        const DO = OO.info.decoderConfig,
          MO = DO.codec.split("."),
          TO = Number(MO[1]),
          SO = Number(MO[2]),
          HO = (Number(MO[3]) << 4) + ((MO[4] ? Number(MO[4]) : 1) << 1) + (MO[8] ? Number(MO[8]) : Number(DO.colorSpace?.fullRange ?? 0)),
          IO = MO[5] ? Number(MO[5]) : DO.colorSpace?.primaries ? uO.h[DO.colorSpace.primaries] : 1,
          kO = MO[6] ? Number(MO[6]) : DO.colorSpace?.transfer ? uO.z[DO.colorSpace.transfer] : 1,
          aO = MO[7] ? Number(MO[7]) : DO.colorSpace?.matrix ? uO.u[DO.colorSpace.matrix] : 1;
        return qO("vpcC", 1, 0, [KO(TO), KO(SO), KO(HO), KO(IO), KO(kO), KO(aO), UO(0)])
      },
      LD = (OO, DO) => {
        let MO, TO = 0,
          HO = 16;
        const IO = SO.j.includes(DO.track.source._codec);
        if (IO) {
          const OO = DO.track.source._codec,
            {
              sampleSize: MO
            } = (0, SO.N)(OO);
          HO = 8 * MO, HO > 16 && (TO = 1)
        }
        if (DO.muxer.isQuickTime && (TO = 1), 0 === TO) MO = [Array(6).fill(0), UO(1), UO(TO), UO(0), RO(0), UO(DO.info.numberOfChannels), UO(HO), UO(0), UO(0), UO(DO.info.sampleRate < 65536 ? DO.info.sampleRate : 0), UO(0)];
        else {
          const OO = IO ? 0 : -2;
          MO = [Array(6).fill(0), UO(1), UO(TO), UO(0), RO(0), UO(DO.info.numberOfChannels), UO(Math.min(HO, 16)), sO(OO), UO(0), UO(DO.info.sampleRate < 65536 ? DO.info.sampleRate : 0), UO(0), IO ? [RO(1), RO(HO / 8), RO(DO.info.numberOfChannels * HO / 8)] : [RO(0), RO(0), RO(0)], RO(2)]
        }
        return dO(OO, MO, [TM(DO.track.source._codec, DO.muxer.isQuickTime)?.(DO) ?? null, uD(DO)])
      },
      gD = OO => {
        let DO;
        switch (OO.track.source._codec) {
          case "aac":
            DO = 64;
            break;
          case "mp3":
            DO = 107;
            break;
          case "vorbis":
            DO = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${OO.track.source._codec}`)
        }
        let MO = [...KO(DO), ...KO(21), ...AO(0), ...RO(OO.maxBitrate), ...RO(OO.avgBitrate)];
        if (OO.info.decoderConfig.description) {
          const DO = (0, uO.Bd)(OO.info.decoderConfig.description);
          MO = [...MO, ...KO(5), ...fO(DO.byteLength), ...DO]
        }
        return MO = [...UO(1), ...KO(0), ...KO(4), ...fO(MO.length), ...MO, ...KO(6), ...KO(1), ...KO(2)], MO = [...KO(3), ...fO(MO.length), ...MO], qO("esds", 0, 0, MO)
      },
      zD = OO => dO("wave", void 0, [ED(OO), PD(OO), dO("\0\0\0\0")]),
      ED = OO => dO("frma", [NO(MM(OO.track.source._codec, OO.info.decoderConfig.codec, OO.muxer.isQuickTime))]),
      PD = OO => {
        const {
          littleEndian: DO
        } = (0, SO.N)(OO.track.source._codec);
        return dO("enda", [UO(+DO)])
      },
      xD = OO => {
        let DO = OO.info.numberOfChannels,
          MO = 3840,
          TO = OO.info.sampleRate,
          SO = 0,
          HO = 0,
          IO = new Uint8Array(0);
        const kO = OO.info.decoderConfig?.description;
        if (kO) {
          (0, uO.Q)(kO.byteLength >= 18);
          const OO = (0, uO.Bd)(kO),
            aO = (0, PO.jb)(OO);
          DO = aO.outputChannelCount, MO = aO.preSkip, TO = aO.inputSampleRate, SO = aO.outputGain, HO = aO.channelMappingFamily, aO.channelMappingTable && (IO = aO.channelMappingTable)
        }
        return dO("dOps", [KO(0), KO(DO), UO(MO), RO(TO), sO(SO), KO(HO), ...IO])
      },
      XD = OO => {
        const DO = OO.info.decoderConfig?.description;
        (0, uO.Q)(DO);
        const MO = (0, uO.Bd)(DO);
        return qO("dfLa", 0, 0, [...MO.subarray(4)])
      },
      pD = OO => {
        const {
          littleEndian: DO,
          sampleSize: MO
        } = (0, SO.N)(OO.track.source._codec);
        return qO("pcmC", 0, 0, [KO(+DO), KO(8 * MO)])
      },
      wD = OO => {
        (0, uO.Q)(OO.info.primingPacket);
        const DO = (0, PO._)(OO.info.primingPacket.data);
        if (!DO) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const MO = new Uint8Array(3),
          TO = new xO.c(MO);
        return TO.writeBits(2, DO.fscod), TO.writeBits(5, DO.bsid), TO.writeBits(3, DO.bsmod), TO.writeBits(3, DO.acmod), TO.writeBits(1, DO.lfeon), TO.writeBits(5, DO.bitRateCode), TO.writeBits(5, 0), dO("dac3", [...MO])
      },
      CD = OO => {
        (0, uO.Q)(OO.info.primingPacket);
        const DO = (0, PO.db)(OO.info.primingPacket.data);
        if (!DO) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let MO = 16;
        for (const IO of DO.substreams) MO += 23, IO.numDepSub > 0 ? MO += 9 : MO += 1;
        const TO = Math.ceil(MO / 8),
          SO = new Uint8Array(TO),
          HO = new xO.c(SO);
        HO.writeBits(13, DO.dataRate), HO.writeBits(3, DO.substreams.length - 1);
        for (const IO of DO.substreams) HO.writeBits(2, IO.fscod), HO.writeBits(5, IO.bsid), HO.writeBits(1, 0), HO.writeBits(1, 0), HO.writeBits(3, IO.bsmod), HO.writeBits(3, IO.acmod), HO.writeBits(1, IO.lfeon), HO.writeBits(3, 0), HO.writeBits(4, IO.numDepSub), IO.numDepSub > 0 ? HO.writeBits(9, IO.chanLoc) : HO.writeBits(1, 0);
        return dO("dec3", [...SO])
      },
      ZD = OO => {
        (0, uO.Q)(OO.info.primingPacket);
        const DO = (0, PO.bb)(OO.info.primingPacket.data);
        if (!DO) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return dO("ddts", [...(0, PO.o)(DO)])
      },
      KD = (OO, DO) => dO(OO, [Array(6).fill(0), UO(1)], [HM[DO.track.source._codec](DO), uD(DO)]),
      UD = OO => qO("stts", 0, 0, [RO(OO.timeToSampleTable.length), OO.timeToSampleTable.map((OO => [RO(OO.sampleCount), RO(OO.sampleDelta)]))]),
      sD = OO => {
        if (OO.samples.every((OO => "key" === OO.type))) return null;
        const DO = [...OO.samples.entries()].filter((OO => {
          let [, DO] = OO;
          return "key" === DO.type
        }));
        return qO("stss", 0, 0, [RO(DO.length), DO.map((OO => {
          let [DO] = OO;
          return RO(DO + 1)
        }))])
      },
      AD = OO => qO("stsc", 0, 0, [RO(OO.compactlyCodedChunkTable.length), OO.compactlyCodedChunkTable.map((OO => [RO(OO.firstChunk), RO(OO.samplesPerChunk), RO(1)]))]),
      RD = OO => {
        if ("audio" === OO.type && OO.info.requiresPcmTransformation) {
          const {
            sampleSize: DO
          } = (0, SO.N)(OO.track.source._codec);
          return qO("stsz", 0, 0, [RO(DO * OO.info.numberOfChannels), RO(OO.samples.reduce(((DO, MO) => DO + gM(MO.duration, OO.timescale)), 0))])
        }
        return qO("stsz", 0, 0, [RO(0), RO(OO.samples.length), OO.samples.map((OO => RO(OO.size)))])
      },
      jD = OO => OO.finalizedChunks.length > 0 && (0, uO.qc)(OO.finalizedChunks).offset >= 2 ** 32 ? qO("co64", 0, 0, [RO(OO.finalizedChunks.length), OO.finalizedChunks.map((OO => eO(OO.offset)))]) : qO("stco", 0, 0, [RO(OO.finalizedChunks.length), OO.finalizedChunks.map((OO => RO(OO.offset)))]),
      eD = OO => qO("ctts", 1, 0, [RO(OO.compositionTimeOffsetTable.length), OO.compositionTimeOffsetTable.map((OO => [RO(OO.sampleCount), jO(OO.sampleCompositionTimeOffset)]))]),
      yD = OO => {
        let DO = 1 / 0,
          MO = -1 / 0,
          TO = 1 / 0,
          SO = -1 / 0;
        (0, uO.Q)(OO.compositionTimeOffsetTable.length > 0), (0, uO.Q)(OO.samples.length > 0);
        for (let IO = 0; IO < OO.compositionTimeOffsetTable.length; IO++) {
          const TO = OO.compositionTimeOffsetTable[IO];
          DO = Math.min(DO, TO.sampleCompositionTimeOffset), MO = Math.max(MO, TO.sampleCompositionTimeOffset)
        }
        for (let IO = 0; IO < OO.samples.length; IO++) {
          const DO = OO.samples[IO];
          TO = Math.min(TO, gM(DO.timestamp, OO.timescale)), SO = Math.max(SO, gM(DO.timestamp + DO.duration, OO.timescale))
        }
        const HO = Math.max(-DO, 0);
        return SO >= 2 ** 31 ? null : qO("cslg", 0, 0, [jO(HO), jO(DO), jO(MO), jO(TO), jO(SO)])
      },
      iD = OO => dO("mvex", void 0, OO.map(YD)),
      YD = OO => qO("trex", 0, 0, [RO(OO.track.id), RO(1), RO(0), RO(0), RO(0)]),
      WD = (OO, DO) => dO("moof", void 0, [fD(OO), ...DO.map(lD)]),
      fD = OO => qO("mfhd", 0, 0, [RO(OO)]),
      ND = OO => {
        let DO = 0,
          MO = 0;
        const TO = "delta" === OO.type;
        return MO |= +TO, DO |= TO ? 1 : 2, DO << 24 | MO << 16
      },
      lD = OO => dO("traf", void 0, [dD(OO), qD(OO), hD(OO)]),
      dD = OO => {
        (0, uO.Q)(OO.currentChunk);
        let DO = 0;
        DO |= 8, DO |= 16, DO |= 32, DO |= 131072;
        const MO = OO.currentChunk.samples[1] ?? OO.currentChunk.samples[0],
          TO = {
            duration: MO.timescaleUnitsToNextSample,
            size: MO.size,
            flags: ND(MO)
          };
        return qO("tfhd", 0, 131128, [RO(OO.track.id), RO(TO.duration), RO(TO.size), RO(TO.flags)])
      },
      qD = OO => ((0, uO.Q)(OO.currentChunk), qO("tfdt", 1, 0, [eO(gM(OO.currentChunk.startTimestamp, OO.timescale))])),
      hD = OO => {
        (0, uO.Q)(OO.currentChunk);
        const DO = OO.currentChunk.samples.map((OO => OO.timescaleUnitsToNextSample)),
          MO = OO.currentChunk.samples.map((OO => OO.size)),
          TO = OO.currentChunk.samples.map(ND),
          SO = OO.currentChunk.samples.map((DO => gM(DO.timestamp - DO.decodeTimestamp, OO.timescale))),
          HO = new Set(DO),
          IO = new Set(MO),
          kO = new Set(TO),
          aO = new Set(SO),
          QO = 2 === kO.size && TO[0] !== TO[1],
          LO = HO.size > 1,
          gO = IO.size > 1,
          zO = !QO && kO.size > 1,
          EO = aO.size > 1 || [...aO].some((OO => 0 !== OO));
        let PO = 0;
        return PO |= 1, PO |= 4 * +QO, PO |= 256 * +LO, PO |= 512 * +gO, PO |= 1024 * +zO, PO |= 2048 * +EO, qO("trun", 1, PO, [RO(OO.currentChunk.samples.length), RO(OO.currentChunk.offset - OO.currentChunk.moofOffset || 0), QO ? RO(TO[0]) : [], OO.currentChunk.samples.map(((OO, HO) => [LO ? RO(DO[HO]) : [], gO ? RO(MO[HO]) : [], zO ? RO(TO[HO]) : [], EO ? jO(SO[HO]) : []]))])
      },
      rD = OO => qO("tfra", 1, 0, [RO(OO.track.id), RO(63), RO(OO.finalizedChunks.length), OO.finalizedChunks.map((DO => [eO(gM(DO.samples[0].timestamp, OO.timescale)), eO(DO.moofOffset), RO(DO.trafIndex + 1), RO(1), RO(1)]))]),
      cD = () => qO("mfro", 0, 0, [RO(0)]),
      JD = () => dO("vtte"),
      BD = (OO, DO, MO, TO, SO) => dO("vttc", void 0, [null !== SO ? dO("vsid", [jO(SO)]) : null, null !== MO ? dO("iden", [...uO.vd.encode(MO)]) : null, null !== DO ? dO("ctim", [...uO.vd.encode((0, XO.f)(DO))]) : null, null !== TO ? dO("sttg", [...uO.vd.encode(TO)]) : null, dO("payl", [...uO.vd.encode(OO)])]),
      mD = OO => dO("vtta", [...uO.vd.encode(OO)]),
      FD = OO => {
        const DO = [],
          MO = OO.format._options.metadataFormat ?? "auto",
          TO = OO.output._metadataTags;
        if ("mdir" === MO || "auto" === MO && !OO.isQuickTime) {
          const OO = bD(TO);
          OO && DO.push(OO)
        } else if ("mdta" === MO) {
          const OO = GD(TO);
          OO && DO.push(OO)
        } else("udta" === MO || "auto" === MO && OO.isQuickTime) && tD(DO, OO.output._metadataTags);
        return 0 === DO.length ? null : dO("udta", void 0, DO)
      },
      tD = (OO, DO) => {
        for (const {
            key: MO,
            value: TO
          }
          of(0, uO.pc)(DO)) switch (MO) {
          case "title":
            OO.push(oD("\xa9nam", TO));
            break;
          case "description":
            OO.push(oD("\xa9des", TO));
            break;
          case "artist":
            OO.push(oD("\xa9ART", TO));
            break;
          case "album":
            OO.push(oD("\xa9alb", TO));
            break;
          case "albumArtist":
            OO.push(oD("albr", TO));
            break;
          case "genre":
            OO.push(oD("\xa9gen", TO));
            break;
          case "date":
            OO.push(oD("\xa9day", TO.toISOString().slice(0, 10)));
            break;
          case "comment":
            OO.push(oD("\xa9cmt", TO));
            break;
          case "lyrics":
            OO.push(oD("\xa9lyr", TO));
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
            (0, uO.M)(MO)
        }
        if (DO.raw)
          for (const MO in DO.raw) {
            const TO = DO.raw[MO];
            null == TO || 4 !== MO.length || OO.some((OO => OO.type === MO)) || ("string" === typeof TO ? OO.push(oD(MO, TO)) : TO instanceof Uint8Array && OO.push(dO(MO, Array.from(TO))))
          }
      },
      oD = (OO, DO) => {
        const MO = uO.vd.encode(DO);
        return dO(OO, [UO(MO.length), UO(IM("und")), Array.from(MO)])
      },
      vD = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      VD = (OO, DO) => {
        const MO = [];
        for (const {
            key: TO,
            value: SO
          }
          of(0, uO.pc)(OO)) switch (TO) {
          case "title":
            MO.push({
              key: DO ? "title" : "\xa9nam",
              value: nD(SO)
            });
            break;
          case "description":
            MO.push({
              key: DO ? "description" : "\xa9des",
              value: nD(SO)
            });
            break;
          case "artist":
            MO.push({
              key: DO ? "artist" : "\xa9ART",
              value: nD(SO)
            });
            break;
          case "album":
            MO.push({
              key: DO ? "album" : "\xa9alb",
              value: nD(SO)
            });
            break;
          case "albumArtist":
            MO.push({
              key: DO ? "album_artist" : "aART",
              value: nD(SO)
            });
            break;
          case "comment":
            MO.push({
              key: DO ? "comment" : "\xa9cmt",
              value: nD(SO)
            });
            break;
          case "genre":
            MO.push({
              key: DO ? "genre" : "\xa9gen",
              value: nD(SO)
            });
            break;
          case "beatsPerMinute":
            DO || MO.push({
              key: "tmpo",
              value: dO("data", [RO(21), RO(0), UO(SO)])
            });
            break;
          case "lyrics":
            MO.push({
              key: DO ? "lyrics" : "\xa9lyr",
              value: nD(SO)
            });
            break;
          case "date":
            MO.push({
              key: DO ? "date" : "\xa9day",
              value: nD(SO.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const OO of SO) "coverFront" === OO.kind && MO.push({
              key: "covr",
              value: dO("data", [RO(vD[OO.mimeType] ?? 0), RO(0), Array.from(OO.data)])
            });
            break;
          case "trackNumber":
            if (DO) {
              const DO = void 0 !== OO.tracksTotal ? `${SO}/${OO.tracksTotal}` : SO.toString();
              MO.push({
                key: "track",
                value: nD(DO)
              })
            } else MO.push({
              key: "trkn",
              value: dO("data", [RO(0), RO(0), UO(0), UO(SO), UO(OO.tracksTotal ?? 0), UO(0)])
            });
            break;
          case "discNumber":
            DO || MO.push({
              key: "disc",
              value: dO("data", [RO(0), RO(0), UO(0), UO(SO), UO(OO.discsTotal ?? 0), UO(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, uO.M)(TO)
        }
        if (OO.raw)
          for (const TO in OO.raw) {
            const SO = OO.raw[TO];
            null == SO || !DO && 4 !== TO.length || MO.some((OO => OO.key === TO)) || ("string" === typeof SO ? MO.push({
              key: TO,
              value: nD(SO)
            }) : SO instanceof Uint8Array ? MO.push({
              key: TO,
              value: dO("data", [RO(0), RO(0), Array.from(SO)])
            }) : SO instanceof zO.l && MO.push({
              key: TO,
              value: dO("data", [RO(vD[SO.mimeType] ?? 0), RO(0), Array.from(SO.data)])
            }))
          }
        return MO
      },
      bD = OO => {
        const DO = VD(OO, !1);
        return 0 === DO.length ? null : qO("meta", 0, 0, void 0, [GO(!1, "mdir", "", "appl"), dO("ilst", void 0, DO.map((OO => dO(OO.key, void 0, [OO.value]))))])
      },
      GD = OO => {
        const DO = VD(OO, !0);
        return 0 === DO.length ? null : dO("meta", void 0, [GO(!1, "mdta", ""), qO("keys", 0, 0, [RO(DO.length)], DO.map((OO => dO("mdta", [...uO.vd.encode(OO.key)])))), dO("ilst", void 0, DO.map(((OO, DO) => {
          const MO = String.fromCharCode(...RO(DO + 1));
          return dO(MO, void 0, [OO.value])
        })))])
      },
      nD = OO => dO("data", [RO(1), RO(0), ...uO.vd.encode(OO)]),
      OM = (OO, DO) => {
        switch (OO) {
          case "avc":
            return DO.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return DO
        }
      },
      DM = {
        avc: OO => OO.info.decoderConfig && dO("avcC", [...(0, uO.Bd)(OO.info.decoderConfig.description)]),
        hevc: OO => OO.info.decoderConfig && dO("hvcC", [...(0, uO.Bd)(OO.info.decoderConfig.description)]),
        vp8: QD,
        vp9: QD,
        av1: OO => dO("av1C", (0, SO.z)(OO.info.decoderConfig.codec)),
        prores: null
      },
      MM = (OO, DO, MO) => {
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
            return DO
        }
        if (MO) switch (OO) {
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
      TM = (OO, DO) => {
        switch (OO) {
          case "aac":
          case "mp3":
          case "vorbis":
            return gD;
          case "opus":
            return xD;
          case "flac":
            return XD;
          case "ac3":
            return wD;
          case "eac3":
            return CD;
          case "dts":
            return ZD
        }
        if (DO) switch (OO) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return zD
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
            return pD
        }
        return null
      },
      SM = {
        webvtt: "wvtt"
      },
      HM = {
        webvtt: OO => dO("vttC", [...uO.vd.encode(OO.info.config.description)])
      },
      IM = OO => {
        (0, uO.Q)(3 === OO.length);
        let DO = 0;
        for (let MO = 0; MO < 3; MO++) DO <<= 5, DO += OO.charCodeAt(MO) - 96;
        return DO
      };
    var uM = MO(42681),
      kM = MO(42684);
    const aM = OO => {
        const DO = OO.filePos,
          MO = QO(OO, 9),
          TO = new xO.c(MO);
        if (4095 !== TO.readBits(12)) return null;
        TO.skipBits(1);
        if (0 !== TO.readBits(2)) return null;
        const SO = TO.readBits(1),
          HO = TO.readBits(2) + 1,
          IO = TO.readBits(4);
        if (15 === IO) return null;
        TO.skipBits(1);
        const uO = TO.readBits(3);
        if (0 === uO) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        TO.skipBits(1), TO.skipBits(1), TO.skipBits(1), TO.skipBits(1);
        const kO = TO.readBits(13);
        TO.skipBits(11);
        const aO = TO.readBits(2) + 1;
        if (1 !== aO) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let LO = null;
        return 1 === SO ? OO.filePos -= 2 : LO = TO.readBits(16), {
          objectType: HO,
          samplingFrequencyIndex: IO,
          channelConfiguration: uO,
          frameLength: kO,
          numberOfAacFrames: aO,
          crcCheck: LO,
          startPos: DO
        }
      },
      QM = 57600,
      LM = OO => {
        const DO = {},
          MO = OO.track;
        return void 0 !== MO.metadata.name && (DO.name = MO.metadata.name), DO
      },
      gM = function(OO, DO) {
        const MO = OO * DO;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(MO) : MO
      },
      zM = OO => {
        if (0 === OO.samples.length) return 0;
        let DO = 1 / 0,
          MO = -1 / 0;
        for (let TO = 0; TO < OO.samples.length; TO++) {
          const SO = OO.samples[TO];
          SO.timestamp < DO && (DO = SO.timestamp), SO.timestamp + SO.duration > MO && (MO = SO.timestamp + SO.duration)
        }
        return DO === 1 / 0 ? 0 : MO - DO
      };
    class EM extends EO {
      constructor(OO, DO) {
        super(OO), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new kM.d, this.auxWriter = new uM.c(this.auxTarget, !1), this.auxBoxWriter = new wO(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, uO.Mc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = DO, this.formatOptions = {
          ...DO._options
        }, this.isQuickTime = DO instanceof dM, this.isCmaf = DO instanceof lM, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (DO instanceof lM ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const OO = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((OO => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : OO instanceof kM.d)), this.boxWriter = new wO(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof kM.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const OO = await this.output._getInitTarget(),
            DO = new uM.c(OO, !0);
          DO.start(), this.initWriter = DO, this.initBoxWriter = new wO(DO)
        }
        const DO = this.output.tracks.some((OO => OO.isVideoTrack() && "avc" === OO.source._codec));
        {
          const OO = this.initBoxWriter ?? this.boxWriter;
          if ((0, uO.Q)(OO), this.formatOptions.onFtyp && OO.writer.startTrackingWrites(), OO.writeBox((OO => {
              const DO = 512;
              return OO.isQuickTime ? dO("ftyp", [NO("qt  "), RO(DO), NO("qt  ")]) : OO.fragmented ? OO.cmaf ? dO("ftyp", [NO("iso5"), RO(DO), NO("iso5"), NO("iso6"), NO("mp41"), NO("cmfc"), NO("dash")]) : dO("ftyp", [NO("iso5"), RO(DO), NO("iso5"), NO("iso6"), NO("mp41")]) : dO("ftyp", [NO("isom"), RO(DO), NO("isom"), OO.holdsAvc ? NO("avc1") : [], NO("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: DO,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: DO,
              start: MO
            } = OO.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(DO, MO)
          }
          this.ftypSize = OO.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const MO of this.output.tracks)
            if (void 0 === MO.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, uO.Q)(this.writer), (0, uO.Q)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = cO(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const MO of this.output.tracks) MO.isVideoTrack() && MO.metadata.decoderConfig ? this.getVideoTrackData(MO, MO.metadata.primingPacket ?? null, {
          decoderConfig: MO.metadata.decoderConfig
        }) : MO.isAudioTrack() && MO.metadata.decoderConfig && this.getAudioTrackData(MO, MO.metadata.primingPacket ?? null, {
          decoderConfig: MO.metadata.decoderConfig
        });
        OO()
      }
      allTracksAreKnown() {
        for (const OO of this.output.tracks)
          if (!OO.source._closed && !this.trackDatas.some((DO => DO.track === OO))) return !1;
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
          let DO = (OO.hasVideo ? "video/" : OO.hasAudio ? "audio/" : "application/") + (OO.isQuickTime ? "quicktime" : "mp4");
          OO.codecStrings.length > 0 && (DO += `; codecs="${[...new Set(OO.codecStrings)].join(", ")}"`);
          return DO
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((OO => "video" === OO.type)),
          hasAudio: this.trackDatas.some((OO => "audio" === OO.type)),
          codecStrings: OO
        })
      }
      getVideoTrackData(OO, DO, MO) {
        const TO = this.trackDatas.find((DO => DO.track === OO));
        if (TO) return TO;
        (0, SO.T)(MO, OO.source._codec), (0, uO.Q)(MO), (0, uO.Q)(MO.decoderConfig);
        const HO = {
          ...MO.decoderConfig
        };
        (0, uO.Q)(void 0 !== HO.codedWidth), (0, uO.Q)(void 0 !== HO.codedHeight);
        let IO = !1;
        if ("avc" !== OO.source._codec || HO.description) {
          if ("hevc" === OO.source._codec && !HO.description) {
            if (!DO) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const OO = (0, PO.N)(DO.data);
            if (!OO) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            HO.description = (0, PO.sb)(OO), IO = !0
          }
        } else {
          if (!DO) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const OO = (0, PO.I)(DO.data);
          if (!OO) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          HO.description = (0, PO.pb)(OO), IO = !0
        }
        const kO = (0, uO.rb)(1 / (OO.metadata.frameRate ?? QM), 1e6).den,
          aO = HO.displayAspectWidth,
          QO = HO.displayAspectHeight,
          LO = void 0 === aO || void 0 === QO ? {
            num: 1,
            den: 1
          } : (0, uO.qd)({
            num: aO * HO.codedHeight,
            den: QO * HO.codedWidth
          }),
          gO = "ap4h" === HO.codec || "ap4x" === HO.codec,
          zO = {
            muxer: this,
            track: OO,
            type: "video",
            info: {
              width: HO.codedWidth,
              height: HO.codedHeight,
              pixelAspectRatio: LO,
              decoderConfig: HO,
              requiresAnnexBTransformation: IO,
              hasAlphaChannel: gO
            },
            timescale: kO,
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
        return this.trackDatas.push(zO), this.trackDatas.sort(((OO, DO) => OO.track.id - DO.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), zO
      }
      getAudioTrackData(OO, DO, MO) {
        const HO = this.trackDatas.find((DO => DO.track === OO));
        if (HO) return HO;
        (0, SO.O)(MO, OO.source._codec), (0, uO.Q)(MO), (0, uO.Q)(MO.decoderConfig);
        const IO = {
          ...MO.decoderConfig
        };
        let aO = !1;
        if ("aac" === OO.source._codec && !IO.description) {
          if (!DO) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const OO = aM(kO.tempFromBytes(DO.data));
          if (!OO) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const MO = TO.c[OO.samplingFrequencyIndex],
            SO = TO.b[OO.channelConfiguration];
          if (void 0 === MO || void 0 === SO) throw new Error("Invalid ADTS frame header.");
          IO.description = (0, TO.g)({
            objectType: OO.objectType,
            outputSampleRate: MO,
            outputNumberOfChannels: SO
          }), aO = !0
        }
        if (!DO) {
          if ("ac3" === OO.source._codec || "eac3" === OO.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === OO.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const QO = {
          muxer: this,
          track: OO,
          type: "audio",
          info: {
            numberOfChannels: MO.decoderConfig.numberOfChannels,
            sampleRate: MO.decoderConfig.sampleRate,
            decoderConfig: IO,
            requiresPcmTransformation: !this.isFragmented && SO.j.includes(OO.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: aO,
            primingPacket: DO
          },
          timescale: IO.sampleRate,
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
        return this.trackDatas.push(QO), this.trackDatas.sort(((OO, DO) => OO.track.id - DO.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), QO
      }
      getSubtitleTrackData(OO, DO) {
        const MO = this.trackDatas.find((DO => DO.track === OO));
        if (MO) return MO;
        (0, SO.R)(DO), (0, uO.Q)(DO), (0, uO.Q)(DO.config);
        const TO = {
          muxer: this,
          track: OO,
          type: "subtitle",
          info: {
            config: DO.config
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
        return this.trackDatas.push(TO), this.trackDatas.sort(((OO, DO) => OO.track.id - DO.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), TO
      }
      async addEncodedVideoPacket(OO, DO, MO) {
        const TO = await this.mutex.acquire();
        try {
          const TO = this.getVideoTrackData(OO, DO, MO);
          let SO = DO.data;
          if (TO.info.requiresAnnexBTransformation) {
            const OO = [...(0, PO.W)(SO)].map((OO => SO.subarray(OO.offset, OO.offset + OO.length)));
            if (0 === OO.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            SO = (0, PO.v)(OO, 4)
          }
          this.validateTimestamp(TO.track, DO.timestamp, "key" === DO.type);
          const HO = this.createSampleForTrack(TO, SO, DO.timestamp, DO.duration, DO.type);
          await this.registerSample(TO, HO)
        } finally {
          TO()
        }
      }
      async addEncodedAudioPacket(OO, DO, MO) {
        const TO = await this.mutex.acquire();
        try {
          const TO = this.getAudioTrackData(OO, DO, MO);
          let HO = DO.data;
          if (TO.info.requiresAdtsStripping) {
            const OO = aM(kO.tempFromBytes(HO));
            if (!OO) throw new Error("Expected ADTS frame, didn't get one.");
            const DO = null === OO.crcCheck ? 7 : 9;
            HO = HO.subarray(DO)
          }
          this.validateTimestamp(TO.track, DO.timestamp, "key" === DO.type);
          let IO = DO.timestamp,
            uO = DO.duration;
          if (TO.info.requiresPcmTransformation) {
            const OO = (0, SO.N)(TO.info.decoderConfig.codec).sampleSize * TO.info.numberOfChannels;
            if (uO = HO.byteLength / OO / TO.info.sampleRate, null !== TO.info.expectedNextPcmPacketTimestamp) {
              const OO = IO - TO.info.expectedNextPcmPacketTimestamp;
              if (OO < .01) IO = TO.info.expectedNextPcmPacketTimestamp;
              else {
                const DO = await this.padWithSilence(TO, TO.info.expectedNextPcmPacketTimestamp, OO);
                IO = TO.info.expectedNextPcmPacketTimestamp + DO
              }
            }
            TO.info.expectedNextPcmPacketTimestamp = IO + uO
          }
          const aO = this.createSampleForTrack(TO, HO, IO, uO, DO.type);
          await this.registerSample(TO, aO)
        } finally {
          TO()
        }
      }
      async padWithSilence(OO, DO, MO) {
        const TO = gM(MO, OO.timescale);
        if (MO = TO / OO.timescale, TO > 0) {
          const {
            sampleSize: HO,
            silentValue: IO
          } = (0, SO.N)(OO.info.decoderConfig.codec), uO = TO * OO.info.numberOfChannels, kO = new Uint8Array(HO * uO).fill(IO), aO = this.createSampleForTrack(OO, new Uint8Array(kO.buffer), DO, MO, "key");
          await this.registerSample(OO, aO)
        }
        return MO
      }
      async addSubtitleCue(OO, DO, MO) {
        const TO = await this.mutex.acquire();
        try {
          const TO = this.getSubtitleTrackData(OO, MO);
          this.validateTimestamp(TO.track, DO.timestamp, !0), "webvtt" === OO.source._codec && (TO.cueQueue.push(DO), await this.processWebVTTCues(TO, DO.timestamp))
        } finally {
          TO()
        }
      }
      async processWebVTTCues(OO, DO) {
        for (; OO.cueQueue.length > 0;) {
          OO.lastCueEndTimestamp ??= Math.min(0, OO.cueQueue[0].timestamp);
          const MO = new Set([]);
          for (const aO of OO.cueQueue)(0, uO.Q)(aO.timestamp <= DO), (0, uO.Q)(OO.lastCueEndTimestamp <= aO.timestamp + aO.duration), MO.add(Math.max(aO.timestamp, OO.lastCueEndTimestamp)), MO.add(aO.timestamp + aO.duration);
          const TO = [...MO].sort(((OO, DO) => OO - DO)),
            SO = TO[0],
            HO = TO[1] ?? SO;
          if (DO < HO) break;
          if (OO.lastCueEndTimestamp < SO) {
            this.auxWriter.seek(0);
            const DO = JD();
            this.auxBoxWriter.writeBox(DO);
            const MO = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              TO = this.createSampleForTrack(OO, MO, OO.lastCueEndTimestamp, SO - OO.lastCueEndTimestamp, "key");
            await this.registerSample(OO, TO), OO.lastCueEndTimestamp = SO
          }
          this.auxWriter.seek(0);
          for (let DO = 0; DO < OO.cueQueue.length; DO++) {
            const MO = OO.cueQueue[DO];
            if (MO.timestamp >= HO) break;
            XO.g.lastIndex = 0;
            const TO = XO.g.test(MO.text),
              IO = MO.timestamp + MO.duration;
            let uO = OO.cueToSourceId.get(MO);
            if (void 0 === uO && HO < IO && (uO = OO.nextSourceId++, OO.cueToSourceId.set(MO, uO)), MO.notes) {
              const OO = mD(MO.notes);
              this.auxBoxWriter.writeBox(OO)
            }
            const kO = BD(MO.text, TO ? SO : null, MO.identifier ?? null, MO.settings ?? null, uO ?? null);
            this.auxBoxWriter.writeBox(kO), IO === HO && OO.cueQueue.splice(DO--, 1)
          }
          const IO = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            kO = this.createSampleForTrack(OO, IO, SO, HO - SO, "key");
          await this.registerSample(OO, kO), OO.lastCueEndTimestamp = HO
        }
      }
      createSampleForTrack(OO, DO, MO, TO, SO) {
        return {
          timestamp: MO,
          decodeTimestamp: MO,
          duration: TO,
          data: DO,
          size: DO.byteLength,
          type: SO,
          timescaleUnitsToNextSample: gM(TO, OO.timescale)
        }
      }
      processTimestamps(OO, DO) {
        if (0 === OO.timestampProcessingQueue.length) return;
        if ("audio" === OO.type && OO.info.requiresPcmTransformation) {
          (0, uO.Q)(!this.isFragmented), OO.startTimestampOffset ??= OO.timestampProcessingQueue[0].timestamp;
          let DO = 0;
          for (let MO = 0; MO < OO.timestampProcessingQueue.length; MO++) {
            const TO = OO.timestampProcessingQueue[MO];
            DO += gM(TO.duration, OO.timescale)
          }
          if (0 === OO.timeToSampleTable.length) OO.timeToSampleTable.push({
            sampleCount: DO,
            sampleDelta: 1
          });
          else {
            (0, uO.qc)(OO.timeToSampleTable).sampleCount += DO
          }
          return void(OO.timestampProcessingQueue.length = 0)
        }
        const MO = OO.timestampProcessingQueue.map((OO => OO.timestamp)).sort(((OO, DO) => OO - DO));
        this.isFragmented ? OO.startTimestampOffset ??= Math.min(MO[0], 0) : OO.startTimestampOffset ??= MO[0];
        for (let TO = 0; TO < OO.timestampProcessingQueue.length; TO++) {
          const DO = OO.timestampProcessingQueue[TO];
          DO.decodeTimestamp = MO[TO];
          const SO = gM(DO.timestamp - DO.decodeTimestamp, OO.timescale),
            HO = gM(DO.duration, OO.timescale);
          if (null !== OO.lastTimescaleUnits) {
            (0, uO.Q)(OO.lastSample);
            const MO = gM(DO.decodeTimestamp, OO.timescale, !1),
              TO = Math.round(MO - OO.lastTimescaleUnits);
            if ((0, uO.Q)(TO >= 0), OO.lastTimescaleUnits += TO, OO.lastSample.timescaleUnitsToNextSample = TO, !this.isFragmented) {
              let DO = (0, uO.qc)(OO.timeToSampleTable);
              if ((0, uO.Q)(DO), 1 === DO.sampleCount) {
                DO.sampleDelta = TO;
                const MO = OO.timeToSampleTable[OO.timeToSampleTable.length - 2];
                MO && MO.sampleDelta === TO && (MO.sampleCount++, OO.timeToSampleTable.pop(), DO = MO)
              } else DO.sampleDelta !== TO && (DO.sampleCount--, OO.timeToSampleTable.push(DO = {
                sampleCount: 1,
                sampleDelta: TO
              }));
              DO.sampleDelta === HO ? DO.sampleCount++ : OO.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: HO
              });
              const MO = (0, uO.qc)(OO.compositionTimeOffsetTable);
              (0, uO.Q)(MO), MO.sampleCompositionTimeOffset === SO ? MO.sampleCount++ : OO.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: SO
              })
            }
          } else OO.lastTimescaleUnits = gM(DO.decodeTimestamp, OO.timescale, !1), this.isFragmented || (OO.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: HO
          }), OO.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: SO
          }));
          OO.lastSample = DO
        }
        if (OO.timestampProcessingQueue.length = 0, (0, uO.Q)(OO.lastSample), (0, uO.Q)(null !== OO.lastTimescaleUnits), void 0 !== DO && 0 === OO.lastSample.timescaleUnitsToNextSample) {
          (0, uO.Q)("key" === DO.type);
          const MO = gM(DO.timestamp, OO.timescale, !1),
            TO = Math.round(MO - OO.lastTimescaleUnits);
          OO.lastSample.timescaleUnitsToNextSample = TO
        }
      }
      async registerSample(OO, DO) {
        "key" === DO.type && this.processTimestamps(OO, DO), OO.timestampProcessingQueue.push(DO), this.isFragmented ? (OO.sampleQueue.push(DO), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(OO, DO) : await this.addSampleToTrack(OO, DO)
      }
      async addSampleToTrack(OO, DO) {
        if (!this.isFragmented && (OO.samples.push(DO), "reserve" === this.fastStart)) {
          const DO = OO.track.metadata.maximumPacketCount;
          if ((0, uO.Q)(void 0 !== DO), OO.samples.length > DO) throw new Error(`Track #${OO.track.id} has already reached the maximum packet count (${DO}). Either add less packets or increase the maximum packet count.`)
        }
        let MO = !1;
        if (OO.currentChunk) {
          OO.currentChunk.startTimestamp = Math.min(OO.currentChunk.startTimestamp, DO.timestamp);
          const TO = DO.timestamp - OO.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const SO = this.trackDatas.every((MO => {
              if (OO === MO) return "key" === DO.type;
              const TO = MO.sampleQueue[0];
              return TO ? "key" === TO.type : MO.closed
            }));
            TO >= this.minimumFragmentDuration && SO && DO.timestamp > this.maxWrittenTimestamp && (MO = !0, await this.finalizeFragment())
          } else MO = TO >= .5
        } else MO = !0;
        MO && (OO.currentChunk && await this.finalizeCurrentChunk(OO), OO.currentChunk = {
          startTimestamp: DO.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, uO.Q)(OO.currentChunk), OO.currentChunk.samples.push(DO), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, DO.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, DO.timestamp + DO.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, DO.timestamp))
      }
      async finalizeCurrentChunk(OO) {
        if ((0, uO.Q)(!this.isFragmented), (0, uO.Q)(this.writer), !OO.currentChunk) return;
        OO.finalizedChunks.push(OO.currentChunk), this.finalizedChunks.push(OO.currentChunk);
        let DO = OO.currentChunk.samples.length;
        if ("audio" === OO.type && OO.info.requiresPcmTransformation && (DO = OO.currentChunk.samples.reduce(((DO, MO) => DO + gM(MO.duration, OO.timescale)), 0)), 0 !== OO.compactlyCodedChunkTable.length && (0, uO.qc)(OO.compactlyCodedChunkTable).samplesPerChunk === DO || OO.compactlyCodedChunkTable.push({
            firstChunk: OO.finalizedChunks.length,
            samplesPerChunk: DO
          }), "in-memory" !== this.fastStart) {
          OO.currentChunk.offset = this.writer.getPos();
          for (const DO of OO.currentChunk.samples)(0, uO.Q)(DO.data), this.writer.write(DO.data), DO.data = null;
          await this.writer.flush()
        } else OO.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, uO.Q)(this.isFragmented), OO || this.allTracksAreKnown()) OO: for (;;) {
          let DO = null,
            MO = 1 / 0;
          for (const SO of this.trackDatas) {
            if (!OO && 0 === SO.sampleQueue.length && !SO.closed) break OO;
            SO.sampleQueue.length > 0 && SO.sampleQueue[0].timestamp < MO && (DO = SO, MO = SO.sampleQueue[0].timestamp)
          }
          if (!DO) break;
          const TO = DO.sampleQueue.shift();
          await this.addSampleToTrack(DO, TO)
        }
      }
      async finalizeFragment() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, uO.Q)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const OO = this.initBoxWriter ?? this.boxWriter;
          (0, uO.Q)(OO), this.formatOptions.onMoov && OO.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const DO = JO(this);
          if (OO.writeBox(DO), this.formatOptions.onMoov) {
            const {
              data: DO,
              start: MO
            } = OO.writer.stopTrackingWrites();
            this.formatOptions.onMoov(DO, MO)
          }
          if (this.isCmaf) {
            (0, uO.Q)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new wO(this.writer);
            const OO = this.boxWriter.measureBox(hO()),
              DO = this.boxWriter.measureBox(rO(this, 0));
            this.segmentHeaderSize = OO + DO, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, uO.Q)(this.writer), (0, uO.Q)(this.boxWriter);
        const DO = this.trackDatas.filter((OO => OO.currentChunk));
        if (0 === DO.length) return void(OO && await this.writer.flush());
        const MO = this.nextFragmentNumber++,
          TO = WD(MO, DO),
          SO = this.writer.getPos(),
          HO = SO + this.boxWriter.measureBox(TO);
        let IO = HO + 8,
          kO = 1 / 0;
        for (let zO = 0; zO < DO.length; zO++) {
          const OO = DO[zO];
          (0, uO.Q)(OO.currentChunk), (0, uO.Q)(null !== OO.startTimestampOffset), OO.currentChunk.offset = IO, OO.currentChunk.moofOffset = SO, OO.currentChunk.trafIndex = zO, OO.currentChunk.startTimestamp -= OO.startTimestampOffset;
          for (const DO of OO.currentChunk.samples) IO += DO.size, DO.timestamp -= OO.startTimestampOffset, DO.decodeTimestamp -= OO.startTimestampOffset;
          kO = Math.min(kO, OO.currentChunk.startTimestamp)
        }
        const aO = IO - HO,
          QO = aO >= 2 ** 32;
        if (QO)
          for (const uO of DO) uO.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const LO = WD(MO, DO);
        if (this.boxWriter.writeBox(LO), this.formatOptions.onMoof) {
          const {
            data: OO,
            start: DO
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(OO, DO, kO)
        }(0, uO.Q)(this.writer.getPos() === HO), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const gO = cO(QO);
        gO.size = aO, this.boxWriter.writeBox(gO), this.writer.seek(HO + (QO ? 16 : 8));
        for (const uO of DO)
          for (const OO of uO.currentChunk.samples) this.writer.write(OO.data), OO.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: OO,
            start: DO
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(OO, DO)
        }
        for (const uO of DO) uO.finalizedChunks.push(uO.currentChunk), this.finalizedChunks.push(uO.currentChunk), uO.currentChunk = null;
        OO && await this.writer.flush()
      }
      async registerSampleFastStartReserve(OO, DO) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(OO, DO)) : OO.sampleQueue.push(DO)
      }
      async createFastStartReserveMdat() {
        (0, uO.Q)(this.writer), (0, uO.Q)(this.boxWriter), this.ensureOneEnabledTrack();
        const OO = JO(this),
          DO = this.boxWriter.measureBox(OO) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, uO.Q)(null !== this.ftypSize), this.writer.seek(this.ftypSize + DO), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = cO(!0), this.boxWriter.writeBox(this.mdat);
        for (const MO of this.trackDatas) {
          for (const OO of MO.sampleQueue) await this.addSampleToTrack(MO, OO);
          MO.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, uO.Q)("reserve" === this.fastStart);
        let OO = 0;
        for (const DO of this.trackDatas) {
          const MO = DO.track.metadata.maximumPacketCount;
          (0, uO.Q)(void 0 !== MO), OO += 8 * Math.ceil(2 / 3 * MO), OO += 4 * MO, OO += 8 * Math.ceil(2 / 3 * MO), OO += 12 * Math.ceil(2 / 3 * MO), OO += 4 * MO, OO += 8 * MO
        }
        return OO
      }
      async onTrackClose(OO) {
        const DO = await this.mutex.acquire(),
          MO = this.trackDatas.find((DO => DO.track === OO));
        MO && (MO.closed = !0, "subtitle" === MO.type && "webvtt" === OO.source._codec && await this.processWebVTTCues(MO, 1 / 0), this.processTimestamps(MO)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), DO()
      }
      ensureOneEnabledTrack() {
        for (const OO of ["video", "audio", "subtitle"]) {
          const DO = this.trackDatas.filter((DO => DO.type === OO));
          if (0 === DO.length) continue;
          if (!DO.some((OO => !1 !== OO.track.metadata.disposition?.default))) {
            const OO = DO[0];
            OO.track.metadata.disposition = {
              ...OO.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, uO.Q)(this.isFragmented);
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
        for (const MO of this.trackDatas) MO.closed = !0, "subtitle" === MO.type && "webvtt" === MO.track.source._codec && await this.processWebVTTCues(MO, 1 / 0), this.processTimestamps(MO);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const MO of this.trackDatas) {
            await this.finalizeCurrentChunk(MO);
            const OO = zM(MO);
            if (OO > 0) {
              let DO = 0;
              for (const OO of MO.samples) DO += OO.size;
              MO.avgBitrate = Math.round(8 * DO / OO)
            } else MO.avgBitrate = 0;
            let DO = 0,
              TO = 0,
              SO = 0;
            for (let HO = 0; HO < MO.samples.length; HO++) {
              const OO = MO.samples[HO];
              for (TO += OO.size; OO.decodeTimestamp - MO.samples[DO].decodeTimestamp >= 1;) TO -= MO.samples[DO].size, DO++;
              SO = Math.max(SO, TO)
            }
            if (MO.maxBitrate = 8 * SO, null !== MO.startTimestampOffset)
              for (let HO = 0; HO < MO.samples.length; HO++) {
                const OO = MO.samples[HO];
                OO.timestamp -= MO.startTimestampOffset, OO.decodeTimestamp -= MO.startTimestampOffset
              }
          }
        if ((0, uO.Q)(this.writer), (0, uO.Q)(this.boxWriter), "in-memory" === this.fastStart) {
          let OO;
          this.mdat = cO(!1);
          for (let MO = 0; MO < 2; MO++) {
            const DO = JO(this),
              MO = this.boxWriter.measureBox(DO);
            OO = this.boxWriter.measureBox(this.mdat);
            let TO = this.writer.getPos() + MO + OO;
            for (const SO of this.finalizedChunks) {
              SO.offset = TO;
              for (const {
                  data: DO
                }
                of SO.samples)(0, uO.Q)(DO), TO += DO.byteLength, OO += DO.byteLength
            }
            if (TO < 2 ** 32) break;
            OO >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const DO = JO(this);
          if (this.boxWriter.writeBox(DO), this.formatOptions.onMoov) {
            const {
              data: OO,
              start: DO
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(OO, DO)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = OO, this.boxWriter.writeBox(this.mdat);
          for (const MO of this.finalizedChunks)
            for (const OO of MO.samples)(0, uO.Q)(OO.data), this.writer.write(OO.data), OO.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: OO,
              start: DO
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(OO, DO)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const OO = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(hO()), this.boxWriter.writeBox(rO(this, OO))
          } else {
            const OO = this.writer.getPos(),
              MO = (DO = this.trackDatas, dO("mfra", void 0, [...DO.map(rD), cD()]));
            this.boxWriter.writeBox(MO);
            const TO = this.writer.getPos() - OO;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(TO)
          }
        else {
          (0, uO.Q)(this.mdat);
          const OO = this.boxWriter.offsets.get(this.mdat);
          (0, uO.Q)(void 0 !== OO);
          const DO = this.writer.getPos() - OO;
          if (this.mdat.size = DO, this.mdat.largeSize = DO >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: OO,
              start: DO
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(OO, DO)
          }
          const MO = JO(this);
          if ("reserve" === this.fastStart) {
            (0, uO.Q)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(MO);
            const OO = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: OO
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(MO);
          if (this.formatOptions.onMoov) {
            const {
              data: OO,
              start: DO
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(OO, DO)
          }
        }
        var DO;
        OO()
      }
    }
    class PM {
      constructor(OO) {
        this.value = OO
      }
    }
    class xM {
      constructor(OO) {
        this.value = OO
      }
    }
    class XM {
      constructor(OO) {
        this.value = OO
      }
    }
    class pM {
      constructor(OO) {
        this.value = OO
      }
    }
    var wM;
    ! function(OO) {
      OO[OO.EBML = 440786851] = "EBML", OO[OO.EBMLVersion = 17030] = "EBMLVersion", OO[OO.EBMLReadVersion = 17143] = "EBMLReadVersion", OO[OO.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", OO[OO.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", OO[OO.DocType = 17026] = "DocType", OO[OO.DocTypeVersion = 17031] = "DocTypeVersion", OO[OO.DocTypeReadVersion = 17029] = "DocTypeReadVersion", OO[OO.Void = 236] = "Void", OO[OO.Segment = 408125543] = "Segment", OO[OO.SeekHead = 290298740] = "SeekHead", OO[OO.Seek = 19899] = "Seek", OO[OO.SeekID = 21419] = "SeekID", OO[OO.SeekPosition = 21420] = "SeekPosition", OO[OO.Duration = 17545] = "Duration", OO[OO.Info = 357149030] = "Info", OO[OO.TimestampScale = 2807729] = "TimestampScale", OO[OO.MuxingApp = 19840] = "MuxingApp", OO[OO.WritingApp = 22337] = "WritingApp", OO[OO.Tracks = 374648427] = "Tracks", OO[OO.TrackEntry = 174] = "TrackEntry", OO[OO.TrackNumber = 215] = "TrackNumber", OO[OO.TrackUID = 29637] = "TrackUID", OO[OO.TrackType = 131] = "TrackType", OO[OO.FlagEnabled = 185] = "FlagEnabled", OO[OO.FlagDefault = 136] = "FlagDefault", OO[OO.FlagForced = 21930] = "FlagForced", OO[OO.FlagOriginal = 21934] = "FlagOriginal", OO[OO.FlagHearingImpaired = 21931] = "FlagHearingImpaired", OO[OO.FlagVisualImpaired = 21932] = "FlagVisualImpaired", OO[OO.FlagCommentary = 21935] = "FlagCommentary", OO[OO.FlagLacing = 156] = "FlagLacing", OO[OO.Name = 21358] = "Name", OO[OO.Language = 2274716] = "Language", OO[OO.LanguageBCP47 = 2274717] = "LanguageBCP47", OO[OO.CodecID = 134] = "CodecID", OO[OO.CodecPrivate = 25506] = "CodecPrivate", OO[OO.CodecDelay = 22186] = "CodecDelay", OO[OO.SeekPreRoll = 22203] = "SeekPreRoll", OO[OO.DefaultDuration = 2352003] = "DefaultDuration", OO[OO.Video = 224] = "Video", OO[OO.PixelWidth = 176] = "PixelWidth", OO[OO.PixelHeight = 186] = "PixelHeight", OO[OO.DisplayWidth = 21680] = "DisplayWidth", OO[OO.DisplayHeight = 21690] = "DisplayHeight", OO[OO.DisplayUnit = 21682] = "DisplayUnit", OO[OO.AlphaMode = 21440] = "AlphaMode", OO[OO.Audio = 225] = "Audio", OO[OO.SamplingFrequency = 181] = "SamplingFrequency", OO[OO.Channels = 159] = "Channels", OO[OO.BitDepth = 25188] = "BitDepth", OO[OO.SimpleBlock = 163] = "SimpleBlock", OO[OO.BlockGroup = 160] = "BlockGroup", OO[OO.Block = 161] = "Block", OO[OO.BlockAdditions = 30113] = "BlockAdditions", OO[OO.BlockMore = 166] = "BlockMore", OO[OO.BlockAdditional = 165] = "BlockAdditional", OO[OO.BlockAddID = 238] = "BlockAddID", OO[OO.BlockDuration = 155] = "BlockDuration", OO[OO.ReferenceBlock = 251] = "ReferenceBlock", OO[OO.Cluster = 524531317] = "Cluster", OO[OO.Timestamp = 231] = "Timestamp", OO[OO.Cues = 475249515] = "Cues", OO[OO.CuePoint = 187] = "CuePoint", OO[OO.CueTime = 179] = "CueTime", OO[OO.CueTrackPositions = 183] = "CueTrackPositions", OO[OO.CueTrack = 247] = "CueTrack", OO[OO.CueClusterPosition = 241] = "CueClusterPosition", OO[OO.Colour = 21936] = "Colour", OO[OO.MatrixCoefficients = 21937] = "MatrixCoefficients", OO[OO.TransferCharacteristics = 21946] = "TransferCharacteristics", OO[OO.Primaries = 21947] = "Primaries", OO[OO.Range = 21945] = "Range", OO[OO.Projection = 30320] = "Projection", OO[OO.ProjectionType = 30321] = "ProjectionType", OO[OO.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", OO[OO.ProjectionPosePitch = 30324] = "ProjectionPosePitch", OO[OO.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", OO[OO.Attachments = 423732329] = "Attachments", OO[OO.AttachedFile = 24999] = "AttachedFile", OO[OO.FileDescription = 18046] = "FileDescription", OO[OO.FileName = 18030] = "FileName", OO[OO.FileMediaType = 18016] = "FileMediaType", OO[OO.FileData = 18012] = "FileData", OO[OO.FileUID = 18094] = "FileUID", OO[OO.Chapters = 272869232] = "Chapters", OO[OO.Tags = 307544935] = "Tags", OO[OO.Tag = 29555] = "Tag", OO[OO.Targets = 25536] = "Targets", OO[OO.TargetTypeValue = 26826] = "TargetTypeValue", OO[OO.TargetType = 25546] = "TargetType", OO[OO.TagTrackUID = 25541] = "TagTrackUID", OO[OO.TagEditionUID = 25545] = "TagEditionUID", OO[OO.TagChapterUID = 25540] = "TagChapterUID", OO[OO.TagAttachmentUID = 25542] = "TagAttachmentUID", OO[OO.SimpleTag = 26568] = "SimpleTag", OO[OO.TagName = 17827] = "TagName", OO[OO.TagLanguage = 17530] = "TagLanguage", OO[OO.TagString = 17543] = "TagString", OO[OO.TagBinary = 17541] = "TagBinary", OO[OO.ContentEncodings = 28032] = "ContentEncodings", OO[OO.ContentEncoding = 25152] = "ContentEncoding", OO[OO.ContentEncodingOrder = 20529] = "ContentEncodingOrder", OO[OO.ContentEncodingScope = 20530] = "ContentEncodingScope", OO[OO.ContentCompression = 20532] = "ContentCompression", OO[OO.ContentCompAlgo = 16980] = "ContentCompAlgo", OO[OO.ContentCompSettings = 16981] = "ContentCompSettings", OO[OO.ContentEncryption = 20533] = "ContentEncryption"
    }(wM || (wM = {}));
    wM.EBML, wM.Segment, wM.SeekHead, wM.Info, wM.Cluster, wM.Tracks, wM.Cues, wM.Attachments, wM.Chapters, wM.Tags;
    const CM = OO => OO < 256 ? 1 : OO < 65536 ? 2 : OO < 1 << 24 ? 3 : OO < 2 ** 32 ? 4 : OO < 2 ** 40 ? 5 : 6,
      ZM = OO => OO < 256n ? 1 : OO < 65536n ? 2 : OO < 1n << 24n ? 3 : OO < 1n << 32n ? 4 : OO < 1n << 40n ? 5 : OO < 1n << 48n ? 6 : OO < 1n << 56n ? 7 : 8,
      KM = OO => OO >= -64 && OO < 64 ? 1 : OO >= -8192 && OO < 8192 ? 2 : OO >= -1048576 && OO < 1 << 20 ? 3 : OO >= -(1 << 27) && OO < 1 << 27 ? 4 : OO >= -(2 ** 34) && OO < 2 ** 34 ? 5 : 6;
    class UM {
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
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CM(OO),
          MO = 0;
        switch (DO) {
          case 6:
            this.helperView.setUint8(MO++, OO / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(MO++, OO / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(MO++, OO >> 24);
          case 3:
            this.helperView.setUint8(MO++, OO >> 16);
          case 2:
            this.helperView.setUint8(MO++, OO >> 8);
          case 1:
            this.helperView.setUint8(MO++, OO);
            break;
          default:
            throw new Error("Bad unsigned int size " + DO)
        }
        this.writer.write(this.helper.subarray(0, MO))
      }
      writeUnsignedBigInt(OO) {
        let DO = 0;
        for (let MO = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZM(OO)) - 1; MO >= 0; MO--) this.helperView.setUint8(DO++, Number(OO >> BigInt(8 * MO) & 0xffn));
        this.writer.write(this.helper.subarray(0, DO))
      }
      writeSignedInt(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KM(OO);
        OO < 0 && (OO += 2 ** (8 * DO)), this.writeUnsignedInt(OO, DO)
      }
      writeVarInt(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (OO => {
            if (OO < 127) return 1;
            if (OO < 16383) return 2;
            if (OO < 2097151) return 3;
            if (OO < 268435455) return 4;
            if (OO < 2 ** 35 - 1) return 5;
            if (OO < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + OO)
          })(OO),
          MO = 0;
        switch (DO) {
          case 1:
            this.helperView.setUint8(MO++, 128 | OO);
            break;
          case 2:
            this.helperView.setUint8(MO++, 64 | OO >> 8), this.helperView.setUint8(MO++, OO);
            break;
          case 3:
            this.helperView.setUint8(MO++, 32 | OO >> 16), this.helperView.setUint8(MO++, OO >> 8), this.helperView.setUint8(MO++, OO);
            break;
          case 4:
            this.helperView.setUint8(MO++, 16 | OO >> 24), this.helperView.setUint8(MO++, OO >> 16), this.helperView.setUint8(MO++, OO >> 8), this.helperView.setUint8(MO++, OO);
            break;
          case 5:
            this.helperView.setUint8(MO++, 8 | OO / 2 ** 32 & 7), this.helperView.setUint8(MO++, OO >> 24), this.helperView.setUint8(MO++, OO >> 16), this.helperView.setUint8(MO++, OO >> 8), this.helperView.setUint8(MO++, OO);
            break;
          case 6:
            this.helperView.setUint8(MO++, 4 | OO / 2 ** 40 & 3), this.helperView.setUint8(MO++, OO / 2 ** 32 | 0), this.helperView.setUint8(MO++, OO >> 24), this.helperView.setUint8(MO++, OO >> 16), this.helperView.setUint8(MO++, OO >> 8), this.helperView.setUint8(MO++, OO);
            break;
          default:
            throw new Error("Bad EBML varint size " + DO)
        }
        this.writer.write(this.helper.subarray(0, MO))
      }
      writeAsciiString(OO) {
        this.writer.write(new Uint8Array(OO.split("").map((OO => OO.charCodeAt(0)))))
      }
      writeEBML(OO) {
        if (null !== OO)
          if (OO instanceof Uint8Array) this.writer.write(OO);
          else if (Array.isArray(OO))
          for (const DO of OO) this.writeEBML(DO);
        else if (this.offsets.set(OO, this.writer.getPos()), this.writeUnsignedInt(OO.id), Array.isArray(OO.data)) {
          const DO = this.writer.getPos(),
            MO = -1 === OO.size ? 1 : OO.size ?? 4; - 1 === OO.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + MO);
          const TO = this.writer.getPos();
          if (this.dataOffsets.set(OO, TO), this.writeEBML(OO.data), -1 !== OO.size) {
            const OO = this.writer.getPos() - TO,
              SO = this.writer.getPos();
            this.writer.seek(DO), this.writeVarInt(OO, MO), this.writer.seek(SO)
          }
        } else if ("number" === typeof OO.data) {
          const DO = OO.size ?? CM(OO.data);
          this.writeVarInt(DO), this.writeUnsignedInt(OO.data, DO)
        } else if ("bigint" === typeof OO.data) {
          const DO = OO.size ?? ZM(OO.data);
          this.writeVarInt(DO), this.writeUnsignedBigInt(OO.data, DO)
        } else if ("string" === typeof OO.data) this.writeVarInt(OO.data.length), this.writeAsciiString(OO.data);
        else if (OO.data instanceof Uint8Array) this.writeVarInt(OO.data.byteLength, OO.size), this.writer.write(OO.data);
        else if (OO.data instanceof PM) this.writeVarInt(4), this.writeFloat32(OO.data.value);
        else if (OO.data instanceof xM) this.writeVarInt(8), this.writeFloat64(OO.data.value);
        else if (OO.data instanceof XM) {
          const DO = OO.size ?? KM(OO.data.value);
          this.writeVarInt(DO), this.writeSignedInt(OO.data.value, DO)
        } else if (OO.data instanceof pM) {
          const DO = uO.vd.encode(OO.data.value);
          this.writeVarInt(DO.length), this.writer.write(DO)
        } else(0, uO.M)(OO.data)
      }
    }
    const sM = {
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
    const AM = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class RM extends EO {
      constructor(OO, DO) {
        super(OO), this.trackDatas = [], this.allTracksKnown = (0, uO.Mc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = DO
      }
      async start() {
        const OO = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new UM(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const DO of this.output.tracks) DO.isVideoTrack() && DO.metadata.decoderConfig ? this.getVideoTrackData(DO, DO.metadata.primingPacket ?? null, {
          decoderConfig: DO.metadata.decoderConfig
        }) : DO.isAudioTrack() && DO.metadata.decoderConfig && this.getAudioTrackData(DO, DO.metadata.primingPacket ?? null, {
          decoderConfig: DO.metadata.decoderConfig
        });
        OO()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const OO = {
          id: wM.EBML,
          data: [{
            id: wM.EBMLVersion,
            data: 1
          }, {
            id: wM.EBMLReadVersion,
            data: 1
          }, {
            id: wM.EBMLMaxIDLength,
            data: 4
          }, {
            id: wM.EBMLMaxSizeLength,
            data: 8
          }, {
            id: wM.DocType,
            data: this.format instanceof hM ? "webm" : "matroska"
          }, {
            id: wM.DocTypeVersion,
            data: 4
          }, {
            id: wM.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(OO), this.format._options.onEbmlHeader) {
          const {
            data: OO,
            start: DO
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(OO, DO)
        }
      }
      maybeCreateSeekHead(OO) {
        if (this.format._options.appendOnly) return;
        const DO = new Uint8Array([28, 83, 187, 107]),
          MO = new Uint8Array([21, 73, 169, 102]),
          TO = new Uint8Array([22, 84, 174, 107]),
          SO = new Uint8Array([25, 65, 164, 105]),
          HO = new Uint8Array([18, 84, 195, 103]),
          IO = {
            id: wM.SeekHead,
            data: [{
              id: wM.Seek,
              data: [{
                id: wM.SeekID,
                data: MO
              }, {
                id: wM.SeekPosition,
                size: 5,
                data: OO ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: wM.Seek,
              data: [{
                id: wM.SeekID,
                data: TO
              }, {
                id: wM.SeekPosition,
                size: 5,
                data: OO ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: wM.Seek,
              data: [{
                id: wM.SeekID,
                data: SO
              }, {
                id: wM.SeekPosition,
                size: 5,
                data: OO ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: wM.Seek,
              data: [{
                id: wM.SeekID,
                data: HO
              }, {
                id: wM.SeekPosition,
                size: 5,
                data: OO ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: wM.Seek,
              data: [{
                id: wM.SeekID,
                data: DO
              }, {
                id: wM.SeekPosition,
                size: 5,
                data: OO ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = IO
      }
      createSegmentInfo() {
        const OO = {
          id: wM.Duration,
          data: new xM(0)
        };
        this.segmentDuration = OO;
        const DO = {
          id: wM.Info,
          data: [{
            id: wM.TimestampScale,
            data: 1e6
          }, {
            id: wM.MuxingApp,
            data: pO.c
          }, {
            id: wM.WritingApp,
            data: pO.c
          }, this.format._options.appendOnly ? null : OO]
        };
        this.segmentInfo = DO
      }
      createTracks() {
        const OO = {
          id: wM.Tracks,
          data: []
        };
        this.tracksElement = OO;
        for (const DO of this.trackDatas) {
          let MO = sM[DO.track.source._codec];
          (0, uO.Q)(MO), "audio" === DO.type && "dts" === DO.track.source._codec && ("dtse" === DO.info.decoderConfig.codec ? MO = "A_DTS/EXPRESS" : "dtsl" === DO.info.decoderConfig.codec && (MO = "A_DTS/LOSSLESS"));
          let TO = 0;
          if ("audio" === DO.type && "opus" === DO.track.source._codec) {
            TO = 8e7;
            const OO = DO.info.decoderConfig.description;
            if (OO) {
              const DO = (0, uO.Bd)(OO),
                MO = (0, PO.jb)(DO);
              TO = Math.round(MO.preSkip / SO.i * 1e9)
            }
          }
          OO.data.push({
            id: wM.TrackEntry,
            data: [{
              id: wM.TrackNumber,
              data: DO.track.id
            }, {
              id: wM.TrackUID,
              data: DO.track.id
            }, {
              id: wM.TrackType,
              data: AM[DO.type]
            }, !1 === DO.track.metadata.disposition?.default ? {
              id: wM.FlagDefault,
              data: 0
            } : null, DO.track.metadata.disposition?.forced ? {
              id: wM.FlagForced,
              data: 1
            } : null, DO.track.metadata.disposition?.hearingImpaired ? {
              id: wM.FlagHearingImpaired,
              data: 1
            } : null, DO.track.metadata.disposition?.visuallyImpaired ? {
              id: wM.FlagVisualImpaired,
              data: 1
            } : null, DO.track.metadata.disposition?.original ? {
              id: wM.FlagOriginal,
              data: 1
            } : null, DO.track.metadata.disposition?.commentary ? {
              id: wM.FlagCommentary,
              data: 1
            } : null, {
              id: wM.FlagLacing,
              data: 0
            }, {
              id: wM.Language,
              data: DO.track.metadata.languageCode ?? uO.D
            }, {
              id: wM.CodecID,
              data: MO
            }, DO.codecPrivate ? {
              id: wM.CodecPrivate,
              data: (0, uO.Bd)(DO.codecPrivate)
            } : null, TO > 0 ? {
              id: wM.SeekPreRoll,
              data: TO
            } : null, void 0 !== DO.track.metadata.name ? {
              id: wM.Name,
              data: new pM(DO.track.metadata.name)
            } : null, "video" === DO.type ? this.videoSpecificTrackInfo(DO) : null, "audio" === DO.type ? this.audioSpecificTrackInfo(DO) : null, "subtitle" === DO.type ? this.subtitleSpecificTrackInfo(DO) : null]
          })
        }
      }
      videoSpecificTrackInfo(OO) {
        const {
          frameRate: DO,
          transformationMatrix: MO
        } = OO.track.metadata, TO = [DO ? {
          id: wM.DefaultDuration,
          data: 1e9 / DO
        } : null];
        let SO, HO, IO;
        if (MO) {
          SO = (0, uO.sb)(MO);
          const OO = (0, uO.Bc)((0, uO.Wc)(-SO), MO);
          HO = Math.sign(OO[0]), IO = Math.sign(OO[4]), -1 === IO && (IO = 1, HO = -HO, SO = (0, uO.Dc)(SO + 180))
        } else SO = OO.track.metadata.rotation ?? 0, HO = OO.track.metadata.flip ? -1 : 1, IO = 1;
        const kO = SO ? (0, uO.Dc)(-1 === HO ? SO : -SO) : 0,
          aO = Math.round(Math.acos(HO) * uO.x),
          QO = Math.round(Math.acos(IO) * uO.x),
          LO = !!OO.info.aspectRatio && OO.info.aspectRatio.num * OO.info.height !== OO.info.aspectRatio.den * OO.info.width,
          gO = OO.info.decoderConfig.colorSpace,
          zO = {
            id: wM.Video,
            data: [{
              id: wM.PixelWidth,
              data: OO.info.width
            }, {
              id: wM.PixelHeight,
              data: OO.info.height
            }, LO ? {
              id: wM.DisplayWidth,
              data: OO.info.aspectRatio.num
            } : null, LO ? {
              id: wM.DisplayHeight,
              data: OO.info.aspectRatio.den
            } : null, LO ? {
              id: wM.DisplayUnit,
              data: 3
            } : null, OO.info.alphaMode ? {
              id: wM.AlphaMode,
              data: 1
            } : null, (0, uO.mb)(gO) ? null : {
              id: wM.Colour,
              data: [{
                id: wM.MatrixCoefficients,
                data: null != gO?.matrix ? uO.u[gO.matrix] : 2
              }, {
                id: wM.TransferCharacteristics,
                data: null != gO?.transfer ? uO.z[gO.transfer] : 2
              }, {
                id: wM.Primaries,
                data: null != gO?.primaries ? uO.h[gO.primaries] : 2
              }, {
                id: wM.Range,
                data: null != gO?.fullRange ? gO.fullRange ? 2 : 1 : 0
              }]
            }, kO || aO || QO ? {
              id: wM.Projection,
              data: [{
                id: wM.ProjectionType,
                data: 0
              }, aO ? {
                id: wM.ProjectionPoseYaw,
                data: new PM(aO)
              } : null, QO ? {
                id: wM.ProjectionPosePitch,
                data: new PM(QO)
              } : null, kO ? {
                id: wM.ProjectionPoseRoll,
                data: new PM((kO + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return TO.push(zO), TO
      }
      audioSpecificTrackInfo(OO) {
        const DO = SO.j.includes(OO.track.source._codec) ? (0, SO.N)(OO.track.source._codec) : null;
        return [{
          id: wM.Audio,
          data: [{
            id: wM.SamplingFrequency,
            data: new PM(OO.info.sampleRate)
          }, {
            id: wM.Channels,
            data: OO.info.numberOfChannels
          }, DO ? {
            id: wM.BitDepth,
            data: 8 * DO.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(OO) {
        return []
      }
      maybeCreateTags() {
        const OO = [],
          DO = (DO, MO) => {
            OO.push({
              id: wM.SimpleTag,
              data: [{
                id: wM.TagName,
                data: new pM(DO)
              }, "string" === typeof MO ? {
                id: wM.TagString,
                data: new pM(MO)
              } : {
                id: wM.TagBinary,
                data: MO
              }]
            })
          },
          MO = this.output._metadataTags,
          TO = new Set;
        for (const {
            key: SO,
            value: HO
          }
          of(0, uO.pc)(MO)) switch (SO) {
          case "title":
            DO("TITLE", HO), TO.add("TITLE");
            break;
          case "description":
            DO("DESCRIPTION", HO), TO.add("DESCRIPTION");
            break;
          case "artist":
            DO("ARTIST", HO), TO.add("ARTIST");
            break;
          case "album":
            DO("ALBUM", HO), TO.add("ALBUM");
            break;
          case "albumArtist":
            DO("ALBUM_ARTIST", HO), TO.add("ALBUM_ARTIST");
            break;
          case "genre":
            DO("GENRE", HO), TO.add("GENRE");
            break;
          case "beatsPerMinute":
            DO("BPM", HO.toString()), TO.add("BPM");
            break;
          case "comment":
            DO("COMMENT", HO), TO.add("COMMENT");
            break;
          case "lyrics":
            DO("LYRICS", HO), TO.add("LYRICS");
            break;
          case "date":
            DO("DATE", HO.toISOString().slice(0, 10)), TO.add("DATE");
            break;
          case "trackNumber":
            DO("PART_NUMBER", void 0 !== MO.tracksTotal ? `${HO}/${MO.tracksTotal}` : HO.toString()), TO.add("PART_NUMBER");
            break;
          case "discNumber":
            DO("DISC", void 0 !== MO.discsTotal ? `${HO}/${MO.discsTotal}` : HO.toString()), TO.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, uO.M)(SO)
        }
        if (MO.raw)
          for (const SO in MO.raw) {
            const OO = MO.raw[SO];
            null == OO || TO.has(SO) || ("string" === typeof OO || OO instanceof Uint8Array) && DO(SO, OO)
          }
        0 !== OO.length && (this.tagsElement = {
          id: wM.Tags,
          data: [{
            id: wM.Tag,
            data: [{
              id: wM.Targets,
              data: [{
                id: wM.TargetTypeValue,
                data: 50
              }, {
                id: wM.TargetType,
                data: "MOVIE"
              }]
            }, ...OO]
          }]
        })
      }
      maybeCreateAttachments() {
        const OO = this.output._metadataTags,
          DO = [],
          MO = new Set,
          TO = OO.images ?? [];
        for (const SO of TO) {
          let OO, TO = SO.name;
          if (void 0 === TO) {
            TO = ("coverFront" === SO.kind ? "cover" : "coverBack" === SO.kind ? "back" : "image") + ((0, uO.Bb)(SO.mimeType) ?? "")
          }
          for (;;) {
            OO = 0n;
            for (let DO = 0; DO < 8; DO++) OO <<= 8n, OO |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== OO && !MO.has(OO)) break
          }
          MO.add(OO), DO.push({
            id: wM.AttachedFile,
            data: [void 0 !== SO.description ? {
              id: wM.FileDescription,
              data: new pM(SO.description)
            } : null, {
              id: wM.FileName,
              data: new pM(TO)
            }, {
              id: wM.FileMediaType,
              data: SO.mimeType
            }, {
              id: wM.FileData,
              data: SO.data
            }, {
              id: wM.FileUID,
              data: OO
            }]
          })
        }
        for (const [SO, HO] of Object.entries(OO.raw ?? {})) {
          if (!(HO instanceof zO.e)) continue;
          /^\d+$/.test(SO) && (TO.find((OO => OO.mimeType === HO.mimeType && (0, uO.Dd)(OO.data, HO.data))) || DO.push({
            id: wM.AttachedFile,
            data: [void 0 !== HO.description ? {
              id: wM.FileDescription,
              data: new pM(HO.description)
            } : null, {
              id: wM.FileName,
              data: new pM(HO.name ?? "")
            }, {
              id: wM.FileMediaType,
              data: HO.mimeType ?? ""
            }, {
              id: wM.FileData,
              data: HO.data
            }, {
              id: wM.FileUID,
              data: BigInt(SO)
            }]
          }))
        }
        0 !== DO.length && (this.attachmentsElement = {
          id: wM.Attachments,
          data: DO
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const OO = {
          id: wM.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = OO, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(OO), this.format._options.onSegmentHeader) {
          const {
            data: OO,
            start: DO
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(OO, DO)
        }
      }
      createCues() {
        this.cues = {
          id: wM.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, uO.Q)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const OO of this.output.tracks)
          if (!OO.source._closed && !this.trackDatas.some((DO => DO.track === OO))) return !1;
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
          let DO = (OO.hasVideo ? "video/" : OO.hasAudio ? "audio/" : "application/") + (OO.isWebM ? "webm" : "x-matroska");
          OO.codecStrings.length > 0 && (DO += `; codecs="${[...new Set(OO.codecStrings.filter(Boolean))].join(", ")}"`);
          return DO
        })({
          isWebM: this.format instanceof hM,
          hasVideo: this.trackDatas.some((OO => "video" === OO.type)),
          hasAudio: this.trackDatas.some((OO => "audio" === OO.type)),
          codecStrings: OO
        })
      }
      getVideoTrackData(OO, DO, MO) {
        const TO = this.trackDatas.find((DO => DO.track === OO));
        if (TO) return TO;
        (0, SO.T)(MO, OO.source._codec), (0, uO.Q)(MO), (0, uO.Q)(MO.decoderConfig), (0, uO.Q)(void 0 !== MO.decoderConfig.codedWidth), (0, uO.Q)(void 0 !== MO.decoderConfig.codedHeight);
        const HO = MO.decoderConfig.displayAspectWidth,
          IO = MO.decoderConfig.displayAspectHeight,
          kO = void 0 === HO || void 0 === IO ? null : (0, uO.qd)({
            num: HO,
            den: IO
          }),
          aO = {
            track: OO,
            type: "video",
            info: {
              width: MO.decoderConfig.codedWidth,
              height: MO.decoderConfig.codedHeight,
              aspectRatio: kO,
              decoderConfig: MO.decoderConfig,
              alphaMode: OO.metadata.canBeTransparent || (DO ? !!DO.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: MO.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === OO.source._codec ? aO.codecPrivate = new Uint8Array((0, SO.C)(aO.info.decoderConfig.codec)) : "av1" === OO.source._codec ? aO.codecPrivate = new Uint8Array((0, SO.z)(aO.info.decoderConfig.codec)) : "prores" === OO.source._codec && (aO.codecPrivate = uO.vd.encode(MO.decoderConfig.codec)), this.trackDatas.push(aO), this.trackDatas.sort(((OO, DO) => OO.track.id - DO.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), aO
      }
      getAudioTrackData(OO, DO, MO) {
        const HO = this.trackDatas.find((DO => DO.track === OO));
        if (HO) return HO;
        (0, SO.O)(MO, OO.source._codec), (0, uO.Q)(MO), (0, uO.Q)(MO.decoderConfig);
        const IO = {
          ...MO.decoderConfig
        };
        let aO = !1;
        if ("aac" === OO.source._codec && !IO.description) {
          if (!DO) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const OO = aM(kO.tempFromBytes(DO.data));
          if (!OO) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const MO = TO.c[OO.samplingFrequencyIndex],
            SO = TO.b[OO.channelConfiguration];
          if (void 0 === MO || void 0 === SO) throw new Error("Invalid ADTS frame header.");
          IO.description = (0, TO.g)({
            objectType: OO.objectType,
            outputSampleRate: MO,
            outputNumberOfChannels: SO
          }), aO = !0
        }
        const QO = {
          track: OO,
          type: "audio",
          info: {
            numberOfChannels: MO.decoderConfig.numberOfChannels,
            sampleRate: MO.decoderConfig.sampleRate,
            decoderConfig: IO,
            requiresAdtsStripping: aO
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: IO.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(QO), this.trackDatas.sort(((OO, DO) => OO.track.id - DO.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), QO
      }
      getSubtitleTrackData(OO, DO) {
        const MO = this.trackDatas.find((DO => DO.track === OO));
        if (MO) return MO;
        (0, SO.R)(DO), (0, uO.Q)(DO), (0, uO.Q)(DO.config);
        const TO = {
          track: OO,
          type: "subtitle",
          info: {
            config: DO.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: uO.vd.encode(DO.config.description),
          closed: !1
        };
        return this.trackDatas.push(TO), this.trackDatas.sort(((OO, DO) => OO.track.id - DO.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), TO
      }
      async addEncodedVideoPacket(OO, DO, MO) {
        const TO = await this.mutex.acquire();
        try {
          const TO = this.getVideoTrackData(OO, DO, MO);
          TO.info.alphaMode ??= !!DO.sideData.alpha;
          let SO = DO.data;
          if ("prores" === OO.source._codec) {
            if (SO.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            SO = SO.subarray(8)
          }
          const HO = "key" === DO.type;
          this.validateTimestamp(TO.track, DO.timestamp, HO);
          let IO = DO.timestamp,
            kO = DO.duration;
          void 0 !== OO.metadata.frameRate && (IO = (0, uO._c)(IO, OO.metadata.frameRate), kO = (0, uO._c)(kO, OO.metadata.frameRate));
          const aO = TO.info.alphaMode ? DO.sideData.alpha ?? null : null,
            QO = this.createInternalChunk(SO, IO, kO, DO.type, aO);
          "vp9" === OO.source._codec && this.fixVP9ColorSpace(TO, QO), TO.chunkQueue.push(QO), await this.interleaveChunks()
        } finally {
          TO()
        }
      }
      async addEncodedAudioPacket(OO, DO, MO) {
        const TO = await this.mutex.acquire();
        try {
          const TO = this.getAudioTrackData(OO, DO, MO);
          let SO = DO.data;
          if (TO.info.requiresAdtsStripping) {
            const OO = aM(kO.tempFromBytes(SO));
            if (!OO) throw new Error("Expected ADTS frame, didn't get one.");
            const DO = null === OO.crcCheck ? 7 : 9;
            SO = SO.subarray(DO)
          }
          const HO = "key" === DO.type;
          this.validateTimestamp(TO.track, DO.timestamp, HO);
          const IO = this.createInternalChunk(SO, DO.timestamp, DO.duration, DO.type);
          TO.chunkQueue.push(IO), await this.interleaveChunks()
        } finally {
          TO()
        }
      }
      async addSubtitleCue(OO, DO, MO) {
        const TO = await this.mutex.acquire();
        try {
          const TO = this.getSubtitleTrackData(OO, MO);
          this.validateTimestamp(TO.track, DO.timestamp, !0);
          let SO = DO.text;
          const HO = Math.round(1e3 * DO.timestamp);
          XO.g.lastIndex = 0, SO = SO.replace(XO.g, (OO => {
            const DO = (0, XO.h)(OO.slice(1, -1)) - HO;
            return `<${(0,XO.f)(DO)}>`
          }));
          const IO = uO.vd.encode(SO),
            kO = `${DO.settings??""}\n${DO.identifier??""}\n${DO.notes??""}`,
            aO = this.createInternalChunk(IO, DO.timestamp, DO.duration, "key", kO.trim() ? uO.vd.encode(kO) : null);
          TO.chunkQueue.push(aO), await this.interleaveChunks()
        } finally {
          TO()
        }
      }
      async interleaveChunks() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (OO || this.allTracksAreKnown()) {
          OO: for (;;) {
            let DO = null,
              MO = 1 / 0;
            for (const SO of this.trackDatas) {
              if (!OO && 0 === SO.chunkQueue.length && !SO.closed) break OO;
              SO.chunkQueue.length > 0 && SO.chunkQueue[0].timestamp < MO && (DO = SO, MO = SO.chunkQueue[0].timestamp)
            }
            if (!DO) break;
            const TO = DO.chunkQueue.shift();
            this.writeBlock(DO, TO)
          }
          OO || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(OO, DO) {
        if ("key" !== DO.type) return;
        if (!OO.info.decoderConfig.colorSpace || !OO.info.decoderConfig.colorSpace.matrix) return;
        const MO = new xO.c(DO.data);
        MO.skipBits(2);
        const TO = MO.readBits(1),
          SO = (MO.readBits(1) << 1) + TO;
        3 === SO && MO.skipBits(1);
        if (MO.readBits(1)) return;
        if (0 !== MO.readBits(1)) return;
        MO.skipBits(2);
        if (4817730 !== MO.readBits(24)) return;
        SO >= 2 && MO.skipBits(1);
        const HO = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [OO.info.decoderConfig.colorSpace.matrix];
        (0, uO.Id)(DO.data, MO.pos, MO.pos + 3, HO)
      }
      createInternalChunk(OO, DO, MO, TO) {
        return {
          data: OO,
          type: TO,
          timestamp: DO,
          duration: MO,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(OO, DO) {
        this.segment || this.createSegment();
        const MO = Math.round(1e3 * DO.timestamp),
          TO = this.trackDatas.every((MO => {
            if (OO === MO) return "key" === DO.type;
            const TO = MO.chunkQueue[0];
            return TO ? "key" === TO.type : MO.closed
          }));
        let SO = !1;
        if (this.currentCluster) {
          (0, uO.Q)(null !== this.currentClusterStartMsTimestamp), (0, uO.Q)(null !== this.currentClusterMaxMsTimestamp);
          const OO = MO - this.currentClusterStartMsTimestamp;
          SO = TO && MO > this.currentClusterMaxMsTimestamp && OO >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || OO > 32767
        } else SO = !0;
        SO && this.createNewCluster(MO);
        const HO = MO - this.currentClusterStartMsTimestamp;
        if (HO < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const OO = this.format instanceof hM ? "WebM" : "Matroska";
            IO.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${OO}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const kO = new Uint8Array(4),
          aO = new DataView(kO.buffer);
        aO.setUint8(0, 128 | OO.track.id), aO.setInt16(1, HO, !1);
        const QO = Math.round(1e3 * DO.duration);
        if (!!DO.additions || "subtitle" === OO.type) {
          const TO = {
            id: wM.BlockGroup,
            data: [{
              id: wM.Block,
              data: [kO, DO.data]
            }, "delta" === DO.type ? {
              id: wM.ReferenceBlock,
              data: new XM(OO.lastWrittenMsTimestamp - MO)
            } : null, DO.additions ? {
              id: wM.BlockAdditions,
              data: [{
                id: wM.BlockMore,
                data: [{
                  id: wM.BlockAddID,
                  data: 1
                }, {
                  id: wM.BlockAdditional,
                  data: DO.additions
                }]
              }]
            } : null, QO > 0 ? {
              id: wM.BlockDuration,
              data: QO
            } : null]
          };
          this.ebmlWriter.writeEBML(TO)
        } else {
          aO.setUint8(3, Number("key" === DO.type) << 7);
          const OO = {
            id: wM.SimpleBlock,
            data: [kO, DO.data]
          };
          this.ebmlWriter.writeEBML(OO)
        }
        this.startTimestamp = Math.min(this.startTimestamp, MO), this.endTimestamp = Math.max(this.endTimestamp, MO + QO), OO.lastWrittenMsTimestamp = MO, this.trackDatasInCurrentCluster.has(OO) || this.trackDatasInCurrentCluster.set(OO, {
          firstMsTimestamp: MO
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, MO)
      }
      createNewCluster(OO) {
        OO = Math.max(0, OO), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: wM.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: wM.Timestamp,
            data: OO
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = OO, this.currentClusterMaxMsTimestamp = OO, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, uO.Q)(this.currentCluster), !this.format._options.appendOnly) {
          const OO = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            DO = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(OO, 5), this.writer.seek(DO)
        }
        if (this.format._options.onCluster) {
          (0, uO.Q)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: OO,
            start: DO
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(OO, DO, this.currentClusterStartMsTimestamp / 1e3)
        }
        const OO = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          DO = new Map;
        for (const [TO, {
            firstMsTimestamp: SO
          }] of this.trackDatasInCurrentCluster) DO.has(SO) || DO.set(SO, []), DO.get(SO).push(TO);
        const MO = [...DO.entries()].sort(((OO, DO) => OO[0] - DO[0]));
        for (const [TO, SO] of MO)(0, uO.Q)(this.cues), this.cues.data.push({
          id: wM.CuePoint,
          data: [{
            id: wM.CueTime,
            data: Math.max(0, TO)
          }, ...SO.map((DO => ({
            id: wM.CueTrackPositions,
            data: [{
              id: wM.CueTrack,
              data: DO.track.id
            }, {
              id: wM.CueClusterPosition,
              data: OO
            }]
          })))]
        })
      }
      async onTrackClose(OO) {
        const DO = await this.mutex.acquire(),
          MO = this.trackDatas.find((DO => DO.track === OO));
        MO && (MO.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), DO()
      }
      async finalize() {
        const OO = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const DO of this.trackDatas) DO.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, uO.Q)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const OO = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(OO, 6);
          const DO = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new xM(DO), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, uO.Q)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        OO()
      }
    }
    const jM = new Uint32Array(256);
    for (let rM = 0; rM < 256; rM++) {
      let OO = rM << 24;
      for (let DO = 0; DO < 8; DO++) OO = 2147483648 & OO ? OO << 1 ^ 79764919 : OO << 1;
      jM[rM] = OO >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const eM = new Uint32Array(256);
    for (let rM = 0; rM < 256; rM++) {
      let OO = rM << 24;
      for (let DO = 0; DO < 8; DO++) OO = 2147483648 & OO ? OO << 1 ^ 79764919 : OO << 1;
      eM[rM] = OO >>> 0 & 4294967295
    }
    const yM = OO => {
        let DO = 4294967295;
        for (let MO = 0; MO < OO.length; MO++) {
          const TO = OO[MO];
          DO = (DO << 8 ^ eM[DO >>> 24 ^ TO]) >>> 0
        }
        return DO
      },
      iM = new Uint8Array(16);
    {
      const OO = (0, uO.Ad)(iM);
      iM[0] = 0, OO.setUint16(1, 45069, !1), OO.setUint16(3, 1, !1), iM[5] = 193, iM[6] = 0, iM[7] = 0, OO.setUint16(8, 1, !1), OO.setUint16(10, 61440, !1), OO.setUint32(12, yM(iM.subarray(0, 12)), !1)
    }
    var YM;
    MO(42692);
    ! function(OO) {
      OO[OO.PCM = 1] = "PCM", OO[OO.IEEE_FLOAT = 3] = "IEEE_FLOAT", OO[OO.ALAW = 6] = "ALAW", OO[OO.MULAW = 7] = "MULAW", OO[OO.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(YM || (YM = {}));
    MO(42701), MO(42705), MO(42608);
    class WM {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((OO => SO.o.includes(OO)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((OO => SO.b.includes(OO)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((OO => SO.n.includes(OO)))
      }
      _codecUnsupportedHint(OO) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class fM extends WM {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
        if (void 0 !== OO.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(OO.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== OO.minimumFragmentDuration && (!(0, uO._b)(OO.minimumFragmentDuration) || OO.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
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
        return new EM(OO, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class NM extends fM {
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
        return [...SO.o, ...SO.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...SO.n]
      }
      _codecUnsupportedHint(OO) {
        return (new dM).getSupportedCodecs().includes(OO) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class lM extends fM {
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
        return [...SO.o, ...SO.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...SO.n]
      }
    }
    class dM extends fM {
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
        return [...SO.o, ...SO.b]
      }
      _codecUnsupportedHint(OO) {
        return (new NM).getSupportedCodecs().includes(OO) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class qM extends WM {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
        if (void 0 !== OO.appendOnly && "boolean" !== typeof OO.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== OO.minimumClusterDuration && (!(0, uO._b)(OO.minimumClusterDuration) || OO.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== OO.onEbmlHeader && "function" !== typeof OO.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== OO.onSegmentHeader && "function" !== typeof OO.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== OO.onCluster && "function" !== typeof OO.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = OO
      }
      _createMuxer(OO) {
        return new RM(OO, this)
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
        return [...SO.o, ...SO.f, ...SO.j.filter((OO => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(OO))), ...SO.n]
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
    class hM extends qM {
      constructor(OO) {
        super(OO)
      }
      getSupportedCodecs() {
        return [...SO.o.filter((OO => ["vp8", "vp9", "av1"].includes(OO))), ...SO.b.filter((OO => ["opus", "vorbis"].includes(OO))), ...SO.n]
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
        return (new qM).getSupportedCodecs().includes(OO) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42608: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => wO
    });
    var TO = MO(42614),
      SO = MO(42622),
      HO = MO(42629),
      IO = MO(42705),
      uO = MO(42684),
      kO = MO(42681),
      aO = MO(42657),
      QO = MO(42692),
      LO = MO(42651);
    const gO = ["video", "audio", "subtitle"];
    class zO {
      constructor(OO, DO, MO, TO, SO) {
        this.id = OO, this.output = DO, this.type = MO, this.source = TO, this.metadata = SO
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
        if (!(OO instanceof zO)) throw new TypeError("other must be an OutputTrack.");
        if (this === OO) return !1;
        const DO = (0, TO.xd)(this.metadata.group),
          MO = (0, TO.xd)(OO.metadata.group);
        for (const TO of DO) {
          if (this.type !== OO.type && MO.some((OO => TO === OO))) return !0;
          if (MO.some((OO => TO._pairedGroups.has(OO)))) return !0
        }
        return !1
      }
    }
    class EO extends zO {
      constructor(OO, DO, MO, TO) {
        super(OO, DO, "video", MO, TO)
      }
    }
    class PO extends zO {
      constructor(OO, DO, MO, TO) {
        super(OO, DO, "audio", MO, TO)
      }
    }
    class xO extends zO {
      constructor(OO, DO, MO, TO) {
        super(OO, DO, "subtitle", MO, TO)
      }
    }
    class XO {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(OO) {
        if (!(OO instanceof XO)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === OO) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(OO), OO._pairedGroups.add(this)
      }
    }
    const pO = OO => {
      if (!OO || "object" !== typeof OO) throw new TypeError("metadata must be an object.");
      if (void 0 !== OO.languageCode && !(0, TO.Qb)(OO.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== OO.name && "string" !== typeof OO.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== OO.disposition && (0, SO.s)(OO.disposition), void 0 !== OO.maximumPacketCount && (!Number.isInteger(OO.maximumPacketCount) || OO.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== OO.bitrate && (!Number.isFinite(OO.bitrate) || OO.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== OO.averageBitrate && (!Number.isFinite(OO.averageBitrate) || OO.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== OO.group && !(OO.group instanceof XO) && (!Array.isArray(OO.group) || OO.group.some((OO => !(OO instanceof XO))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class wO extends TO.m {
      get target() {
        const OO = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(OO);
        const DO = this._getRootTarget();
        if ((0, TO.ac)(DO)) throw new TypeError(OO);
        return DO
      }
      constructor(OO) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new XO, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new TO.d, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
        if (!(OO.format instanceof HO.k)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(OO.target instanceof uO.n || OO.target instanceof uO.j)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (OO.target instanceof uO.n && this._rememberTarget(OO.target), void 0 !== OO.initTarget && !(OO.initTarget instanceof uO.n) && "function" !== typeof OO.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== OO.onFinalize && "function" !== typeof OO.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = OO.format, this.NL = OO.target, this._onFinalize = OO.onFinalize ?? null, this._initTarget = OO.initTarget ?? null, this._initTarget instanceof uO.n && this._rememberTarget(this._initTarget), this._muxer = OO.format._createMuxer(this)
      }
      _getTargetValidated(OO) {
        (0, TO.Q)(this.NL instanceof uO.j);
        const DO = this.NL.getTarget(OO),
          MO = OO => {
            if (!(OO instanceof uO.n)) throw new TypeError("getTarget must return a Target.");
            return OO
          };
        return (0, TO.ac)(DO) ? DO.then(MO) : MO(DO)
      }
      async _getTarget(OO) {
        (0, TO.Q)(this.NL instanceof uO.j);
        const DO = await this._getTargetValidated(OO);
        return this._emit("target", {
          target: DO,
          request: OO,
          isRoot: OO.isRoot
        }), "canceled" === this.state ? await DO._close() : this._rememberTarget(DO), DO
      }
      _rememberTarget(OO) {
        this._unfinalizedTargets.add(OO), OO.on("finalized", (() => this._unfinalizedTargets.delete(OO)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, TO.Q)(null !== this._initTarget), this._initTarget instanceof uO.n) return this._initTarget;
        const OO = await this._initTarget();
        return "canceled" === this.state ? await OO._close() : this._rememberTarget(OO), OO
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.NL instanceof uO.n) return this._emit("target", {
          target: this.NL,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.NL, this.NL;
        const OO = {
            path: this.NL.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          DO = this._getTargetValidated(OO),
          MO = DO => ("canceled" === this.state ? DO._close() : this._rememberTarget(DO), this._emit("target", {
            target: DO,
            request: OO,
            isRoot: !0
          }), this._rootTarget = DO, DO);
        return (0, TO.ac)(DO) ? this._rootTargetPromise = DO.then(MO) : MO(DO)
      }
      _getRootWriter(OO) {
        return this._rootWriterPromise ??= (async () => {
          const DO = await this._getRootTarget(),
            MO = new kO.c(DO, "boolean" === typeof OO ? OO : OO(DO));
          return MO.start(), MO
        })()
      }
      addVideoTrack(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(OO instanceof IO.p)) throw new TypeError("source must be a VideoSource.");
        if (pO(DO), void 0 !== DO.rotation && ![0, 90, 180, 270].includes(DO.rotation)) throw new TypeError(`Invalid video rotation: ${DO.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== DO.flip && "boolean" !== typeof DO.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== DO.transformationMatrix && (!Array.isArray(DO.transformationMatrix) || 9 !== DO.transformationMatrix.length || !DO.transformationMatrix.every((OO => Number.isFinite(OO))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== DO.frameRate && (!Number.isFinite(DO.frameRate) || DO.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${DO.frameRate}. Must be a positive number.`);
        if (void 0 !== DO.hasOnlyKeyPackets && "boolean" !== typeof DO.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== DO.canBeTransparent && "boolean" !== typeof DO.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== DO.decoderConfig && (0, LO.T)({
            decoderConfig: DO.decoderConfig
          }, OO._codec), void 0 !== DO.primingPacket) {
          if (!(DO.primingPacket instanceof QO.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === DO.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const MO = {
          ...DO
        };
        return MO.group ??= this.defaultTrackGroup, this._addTrack(new EO(this.tracks.length + 1, this, OO, MO))
      }
      addAudioTrack(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(OO instanceof IO.b)) throw new TypeError("source must be an AudioSource.");
        if (pO(DO), void 0 !== DO.decoderConfig && (0, LO.O)({
            decoderConfig: DO.decoderConfig
          }, OO._codec), void 0 !== DO.primingPacket) {
          if (!(DO.primingPacket instanceof QO.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === DO.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const MO = {
          ...DO
        };
        return MO.group ??= this.defaultTrackGroup, this._addTrack(new PO(this.tracks.length + 1, this, OO, MO))
      }
      addSubtitleTrack(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(OO instanceof IO.n)) throw new TypeError("source must be a SubtitleSource.");
        pO(DO);
        const MO = {
          ...DO
        };
        return MO.group ??= this.defaultTrackGroup, this._addTrack(new xO(this.tracks.length + 1, this, OO, MO))
      }
      setMetadataTags(OO) {
        if ((0, SO.q)(OO), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = OO
      }
      _addTrack(OO) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (OO.source._connectedTrack) throw new Error("Source is already used for a track.");
        const DO = this.format.getSupportedTrackCounts(),
          MO = this.tracks.reduce(((DO, MO) => DO + (MO.type === OO.type ? 1 : 0)), 0),
          TO = DO[OO.type].max;
        if (MO === TO) throw new Error(0 === TO ? `${this.format._name} does not support ${OO.type} tracks.` : `${this.format._name} does not support more than ${TO} ${OO.type} track` + (1 === TO ? "" : "s") + ".");
        const SO = DO.total.max;
        if (this.tracks.length === SO) throw new Error(`${this.format._name} does not support more than ${SO} tracks` + (1 === SO ? "" : "s") + " in total.");
        if (OO.isVideoTrack()) {
          const DO = this.format.getSupportedVideoCodecs();
          if (0 === DO.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(OO.source._codec));
          if (!DO.includes(OO.source._codec)) throw new Error(`Codec '${OO.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${DO.map((OO=>`'${OO}'`)).join(", ")}.` + this.format._codecUnsupportedHint(OO.source._codec))
        } else if (OO.isAudioTrack()) {
          const DO = this.format.getSupportedAudioCodecs();
          if (0 === DO.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(OO.source._codec));
          if (!DO.includes(OO.source._codec)) throw new Error(`Codec '${OO.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${DO.map((OO=>`'${OO}'`)).join(", ")}.` + this.format._codecUnsupportedHint(OO.source._codec))
        } else if (OO.isSubtitleTrack()) {
          const DO = this.format.getSupportedSubtitleCodecs();
          if (0 === DO.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(OO.source._codec));
          if (!DO.includes(OO.source._codec)) throw new Error(`Codec '${OO.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${DO.map((OO=>`'${OO}'`)).join(", ")}.` + this.format._codecUnsupportedHint(OO.source._codec))
        }
        return this.tracks.push(OO), OO.source._connectedTrack = OO, OO
      }
      hasEnoughTracks() {
        const OO = this.format.getSupportedTrackCounts();
        for (const MO of gO) {
          if (this.tracks.reduce(((OO, DO) => OO + (DO.type === MO ? 1 : 0)), 0) < OO[MO].min) return !1
        }
        const DO = OO.total.min;
        return !(this.tracks.length < DO)
      }
      async start() {
        const OO = this.format.getSupportedTrackCounts();
        for (const MO of gO) {
          const DO = this.tracks.reduce(((OO, DO) => OO + (DO.type === MO ? 1 : 0)), 0),
            TO = OO[MO].min;
          if (DO < TO) throw new Error(TO === OO[MO].max ? `${this.format._name} requires exactly ${TO} ${MO} track${1===TO?"":"s"}.` : `${this.format._name} requires at least ${TO} ${MO} track${1===TO?"":"s"}.`)
        }
        const DO = OO.total.min;
        if (this.tracks.length < DO) throw new Error(DO === OO.total.max ? `${this.format._name} requires exactly ${DO} track` + (1 === DO ? "" : "s") + "." : `${this.format._name} requires at least ${DO} track` + (1 === DO ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (aO.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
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
        })() : void("finalized" === this.state && aO.d._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (aO.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const OO = await this._mutex.acquire();
          try {
            const OO = this.tracks.map((OO => OO.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(OO), await this._muxer.finalize(), this._rootWriterPromise) {
              const OO = await this._rootWriterPromise;
              OO.finalized || (await OO.flush(), await OO.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (DO) {
            throw this.state = "canceled", DO
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((OO => OO._close().catch((() => {}))))), this._unfinalizedTargets.clear(), OO()
          }
        })()
      }
    }
  },
  42692: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => SO
    });
    var TO = MO(42614);
    const SO = new Uint8Array(0);
    class HO {
      constructor(OO, DO, MO, TO) {
        let HO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          IO = arguments.length > 5 ? arguments[5] : void 0,
          uO = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = OO, this.type = DO, this.timestamp = MO, this.duration = TO, this.sequenceNumber = HO, OO === SO && void 0 === IO) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === IO && (IO = OO.byteLength), !(OO instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== DO && "delta" !== DO) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(MO)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(TO) || TO < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(HO)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(IO) || IO < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== uO && ("object" !== typeof uO || !uO)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== uO?.alpha && !(uO.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== uO?.alphaByteLength && (!Number.isInteger(uO.alphaByteLength) || uO.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = IO, this.sideData = uO ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === SO
      }
      get microsecondTimestamp() {
        return Math.trunc(TO.y * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(TO.y * this.duration)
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
      static fromEncodedChunk(OO, DO) {
        if (!(OO instanceof EncodedVideoChunk || OO instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const MO = new Uint8Array(OO.byteLength);
        return OO.copyTo(MO), new HO(MO, OO.type, OO.timestamp / 1e6, (OO.duration ?? 0) / 1e6, void 0, void 0, DO)
      }
      clone(OO) {
        if (void 0 !== OO && ("object" !== typeof OO || null === OO)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== OO?.data && !(OO.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== OO?.type && "key" !== OO.type && "delta" !== OO.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== OO?.timestamp && !Number.isFinite(OO.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== OO?.duration && !Number.isFinite(OO.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== OO?.sequenceNumber && !Number.isFinite(OO.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== OO?.sideData && ("object" !== typeof OO.sideData || null === OO.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new HO(OO?.data ?? this.data, OO?.type ?? this.type, OO?.timestamp ?? this.timestamp, OO?.duration ?? this.duration, OO?.sequenceNumber ?? this.sequenceNumber, this.byteLength, OO?.sideData ?? this.sideData)
      }
    }
  },
  42703: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => YO,
      f: () => zO,
      i: () => rO,
      l: () => qO,
      m: () => ZO
    });
    var TO = MO(42614),
      SO = MO(42657),
      HO = function(OO, DO, MO) {
        if (null !== DO && void 0 !== DO) {
          if ("object" !== typeof DO && "function" !== typeof DO) throw new TypeError("Object expected.");
          var TO, SO;
          if (MO) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            TO = DO[Symbol.asyncDispose]
          }
          if (void 0 === TO) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            TO = DO[Symbol.dispose], MO && (SO = TO)
          }
          if ("function" !== typeof TO) throw new TypeError("Object not disposable.");
          SO && (TO = function() {
            try {
              SO.call(this)
            } catch (OO) {
              return Promise.reject(OO)
            }
          }), OO.stack.push({
            value: DO,
            dispose: TO,
            async: MO
          })
        } else MO && OO.stack.push({
          async: !0
        });
        return DO
      },
      IO = function(OO) {
        return function(DO) {
          function MO(MO) {
            DO.error = DO.hasError ? new OO(MO, DO.error, "An error was suppressed during disposal.") : MO, DO.hasError = !0
          }
          var TO, SO = 0;
          return function OO() {
            for (; TO = DO.stack.pop();) try {
              if (!TO.async && 1 === SO) return SO = 0, DO.stack.push(TO), Promise.resolve().then(OO);
              if (TO.dispose) {
                var HO = TO.dispose.call(TO.value);
                if (TO.async) return SO |= 2, Promise.resolve(HO).then(OO, (function(DO) {
                  return MO(DO), OO()
                }))
              } else SO |= 1
            } catch (IO) {
              MO(IO)
            }
            if (1 === SO) return DO.hasError ? Promise.reject(DO.error) : Promise.resolve();
            if (DO.hasError) throw DO.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(OO, DO, MO) {
        var TO = new Error(MO);
        return TO.name = "SuppressedError", TO.error = OO, TO.suppressed = DO, TO
      });
    (0, TO.Gc)();
    let uO = -1 / 0,
      kO = -1 / 0,
      aO = null;
    "undefined" !== typeof FinalizationRegistry && (aO = new FinalizationRegistry((OO => {
      const DO = performance.now();
      "video" === OO.type ? (DO - uO >= 1e3 && (SO.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), uO = DO), "undefined" !== typeof VideoFrame && OO.data instanceof VideoFrame && OO.data.close()) : (DO - kO >= 1e3 && (SO.d._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), kO = DO), "undefined" !== typeof AudioData && OO.data instanceof AudioData && OO.data.close())
    })));
    class QO {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const LO = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      gO = new Set(LO);
    class zO {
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
        return Math.trunc(TO.y * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(TO.y * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(OO, DO) {
        if (this._closed = !1, OO instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && OO instanceof SharedArrayBuffer || ArrayBuffer.isView(OO)) {
          if (!DO || "object" !== typeof DO) throw new TypeError("init must be an object.");
          if (void 0 === DO.format || !gO.has(DO.format)) throw new TypeError("init.format must be one of: " + LO.join(", "));
          if (!Number.isInteger(DO.codedWidth) || DO.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(DO.codedHeight) || DO.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== DO.rotation && ![0, 90, 180, 270].includes(DO.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== DO.flip && "boolean" !== typeof DO.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(DO.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== DO.duration && (!Number.isFinite(DO.duration) || DO.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== DO.layout) {
            if (!Array.isArray(DO.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const OO of DO.layout) {
              if (!OO || "object" !== typeof OO || Array.isArray(OO)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(OO.offset) || OO.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(OO.stride) || OO.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== DO.visibleRect && (0, TO.Gd)(DO.visibleRect, "init.visibleRect"), void 0 !== DO.displayWidth && (!Number.isInteger(DO.displayWidth) || DO.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== DO.displayHeight && (!Number.isInteger(DO.displayHeight) || DO.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== DO.displayWidth !== (void 0 !== DO.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = DO.format, this.rotation = DO.rotation ?? 0, this.flip = DO.flip ?? !1, this.timestamp = DO.timestamp, this.duration = DO.duration ?? 0;
          const MO = DO.layout ?? UO(DO.format, DO.codedWidth, DO.codedHeight);
          let SO = DO.colorSpace ?? null;
          null === SO && (SO = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: DO.visibleRect?.left ?? 0,
            top: DO.visibleRect?.top ?? 0,
            width: DO.visibleRect?.width ?? DO.codedWidth,
            height: DO.visibleRect?.height ?? DO.codedHeight
          }, void 0 !== DO.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? DO.displayWidth : DO.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? DO.displayHeight : DO.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = DO._doNotCopy ? (0, TO.Bd)(OO) : (0, TO.Bd)(OO).slice(), this._layout = MO, this.colorSpace = new pO(SO)
        } else if ("undefined" !== typeof VideoFrame && OO instanceof VideoFrame) {
          if (void 0 !== DO?.rotation && ![0, 90, 180, 270].includes(DO.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== DO?.flip && "boolean" !== typeof DO.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== DO?.timestamp && !Number.isFinite(DO?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== DO?.duration && (!Number.isFinite(DO.duration) || DO.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== DO?.visibleRect && (0, TO.Gd)(DO.visibleRect, "init.visibleRect"), this._data = OO, this._layout = null, this.format = OO.format, this.visibleRect = {
            left: OO.visibleRect?.x ?? 0,
            top: OO.visibleRect?.y ?? 0,
            width: OO.visibleRect?.width ?? OO.codedWidth,
            height: OO.visibleRect?.height ?? OO.codedHeight
          }, this.rotation = DO?.rotation ?? 0, this.flip = DO?.flip ?? !1, this.squarePixelWidth = OO.displayWidth, this.squarePixelHeight = OO.displayHeight, this.timestamp = DO?.timestamp ?? OO.timestamp / 1e6, this.duration = DO?.duration ?? (OO.duration ?? 0) / 1e6, this.colorSpace = new pO(OO.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && OO instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && OO instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && OO instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && OO instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && OO instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && OO instanceof OffscreenCanvas) {
          if (!DO || "object" !== typeof DO) throw new TypeError("init must be an object.");
          if (void 0 !== DO.rotation && ![0, 90, 180, 270].includes(DO.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== DO.flip && "boolean" !== typeof DO.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(DO.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== DO.duration && (!Number.isFinite(DO.duration) || DO.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== DO.visibleRect && (0, TO.Gd)(DO.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new zO(new VideoFrame(OO, {
            timestamp: Math.trunc(DO.timestamp * TO.y),
            duration: Math.trunc((DO.duration ?? 0) * TO.y) || void 0,
            visibleRect: DO.visibleRect && {
              x: DO.visibleRect.left,
              y: DO.visibleRect.top,
              width: DO.visibleRect.width,
              height: DO.visibleRect.height
            }
          }), DO);
          let MO = 0,
            SO = 0;
          if ("naturalWidth" in OO ? (MO = OO.naturalWidth, SO = OO.naturalHeight) : "videoWidth" in OO ? (MO = OO.videoWidth, SO = OO.videoHeight) : "width" in OO && (MO = Number(OO.width), SO = Number(OO.height)), !MO || !SO) throw new TypeError("Could not determine dimensions.");
          const HO = DO.visibleRect ?? {
              left: 0,
              top: 0,
              width: MO,
              height: SO
            },
            IO = new OffscreenCanvas(HO.width, HO.height),
            uO = IO.getContext("2d", {
              alpha: (0, TO.Mb)(),
              willReadFrequently: !0
            });
          if (!uO) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          uO.drawImage(OO, -HO.left, -HO.top), this._data = IO, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: HO.width,
            height: HO.height
          }, this.squarePixelWidth = HO.width, this.squarePixelHeight = HO.height, this.rotation = DO.rotation ?? 0, this.flip = DO.flip ?? !1, this.timestamp = DO.timestamp, this.duration = DO.duration ?? 0, this.colorSpace = new pO({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(OO instanceof QO)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!DO || "object" !== typeof DO) throw new TypeError("init must be an object.");
          if (void 0 !== DO.rotation && ![0, 90, 180, 270].includes(DO.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== DO.flip && "boolean" !== typeof DO.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(DO.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== DO.duration && (!Number.isFinite(DO.duration) || DO.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = OO, OO._referenceCount++, this.format = OO.getFormat(), null !== this.format && !LO.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: OO.getCodedWidth(),
              height: OO.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = OO.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = OO.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = DO.rotation ?? 0, this.flip = DO.flip ?? !1, this.timestamp = DO.timestamp, this.duration = DO.duration ?? 0, this.colorSpace = OO.getColorSpace()
        }
        this.encodeOptions = DO?.encodeOptions ?? {}, this.pixelAspectRatio = (0, TO.qd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), aO?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, TO.Q)(null !== this._data), this._data instanceof QO ? new zO(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : wO(this._data) ? new zO(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, TO.Q)(this._layout), new zO(this._data, {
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
        })) : new zO(this._data, {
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
        this._closed || (aO?.unregister(this), this._data instanceof QO ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : wO(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (KO(OO), this._closed) throw new Error("VideoSample is closed.");
        if (null == (OO.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (wO(this._data)) return this._data.allocationSize(OO);
        return AO(this, OO).allocationSize
      }
      async copyTo(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, TO.Eb)(OO)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (KO(DO), this._closed) throw new Error("VideoSample is closed.");
        if (null == (DO.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, TO.Q)(null !== this._data), wO(this._data)) return this._data.copyTo(OO, DO);
        if (DO.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(DO.format)) {
          if (!(this._data instanceof QO)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const MO = this.toVideoFrame(),
              TO = await MO.copyTo(OO, DO);
            return MO.close(), TO
          } {
            const MO = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const TO = HO(MO, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, DO.colorSpace ?? "srgb"), !1);
              if (!(TO instanceof zO)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(TO.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${TO.format}' instead.`);
              return await TO.copyTo(OO, DO)
            } catch (gO) {
              MO.error = gO, MO.hasError = !0
            } finally {
              IO(MO)
            }
          }
        }
        const MO = AO(this, DO);
        (0, TO.Q)(this.format);
        const SO = (0, TO.Bd)(OO);
        if (SO.byteLength < MO.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${MO.allocationSize}, Available: ${SO.byteLength}`);
        const uO = sO(this.format);
        let kO;
        if (this._data instanceof QO) {
          let OO = this._data.getDataPlanes();
          if ((0, TO.ac)(OO) && (OO = await OO), !Array.isArray(OO) || OO.some((OO => !(OO.data instanceof Uint8Array) || !Number.isInteger(OO.stride) || OO.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          kO = OO
        } else if (this._data instanceof Uint8Array)(0, TO.Q)(this._layout), (0, TO.Q)(this._layout.length === uO.length), kO = this._layout.map(((OO, DO) => {
          const MO = Math.ceil(this.codedHeight / uO[DO].heightDivisor);
          return {
            data: this._data.subarray(OO.offset, OO.offset + OO.stride * MO),
            stride: OO.stride
          }
        }));
        else {
          const OO = this._data.getContext("2d");
          (0, TO.Q)(OO);
          const DO = OO.getImageData(0, 0, this.codedWidth, this.codedHeight);
          kO = [{
            data: (0, TO.Bd)(DO.data),
            stride: 4 * this.codedWidth
          }]
        }
        const aO = [],
          LO = uO.length;
        for (let TO = 0; TO < LO; TO++) {
          const OO = MO.computedLayouts[TO],
            DO = kO[TO].stride,
            HO = kO[TO].data;
          let IO = OO.sourceTop * DO;
          IO += OO.sourceLeftBytes;
          let uO = OO.destinationOffset;
          const QO = OO.sourceWidthBytes,
            LO = {
              offset: uO,
              stride: OO.destinationStride
            };
          for (let MO = 0; MO < OO.sourceHeight; MO++) {
            if (IO + QO > HO.byteLength) throw new Error("Source buffer OOB read.");
            if (uO + QO > SO.byteLength) throw new Error("Destination buffer OOB write.");
            const MO = HO.subarray(IO, IO + QO);
            SO.set(MO, uO), IO += DO, uO += OO.destinationStride
          }
          aO.push(LO)
        }
        if (void 0 !== DO.format) {
          const OO = this.format.startsWith("RGB") !== DO.format.startsWith("RGB"),
            TO = this.format.includes("X") && DO.format.includes("A");
          if (OO || TO)
            for (let DO = 0; DO < MO.allocationSize; DO += 4) {
              if (OO) {
                const OO = SO[DO],
                  MO = SO[DO + 2];
                SO[DO] = MO, SO[DO + 2] = OO
              }
              TO && (SO[DO + 3] = 255)
            }
        }
        return aO
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, TO.Q)(null !== this._data), this._data instanceof QO) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const OO = this._data.getDataPlanes();
          if ((0, TO.ac)(OO)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const DO = OO.reduce(((OO, DO) => OO + DO.data.byteLength), 0),
            MO = new Uint8Array(DO);
          let SO = 0;
          const HO = [];
          for (const TO of OO) MO.set(TO.data, SO), HO.push(SO), SO += TO.data.byteLength;
          return new VideoFrame(MO, {
            format: this.format,
            layout: OO.map(((OO, DO) => ({
              offset: HO[DO],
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
        return wO(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, TO.Q)(this._layout), new VideoFrame(this._data, {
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
      draw(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
        let aO = 0,
          QO = 0,
          LO = this.displayWidth,
          gO = this.displayHeight,
          zO = 0,
          EO = 0,
          PO = this.displayWidth,
          xO = this.displayHeight;
        if (void 0 !== HO ? (aO = DO, QO = MO, LO = TO, gO = SO, zO = HO, EO = IO, void 0 !== uO ? (PO = uO, xO = kO) : (PO = LO, xO = gO)) : (zO = DO, EO = MO, void 0 !== TO && (PO = TO, xO = SO)), !("undefined" !== typeof CanvasRenderingContext2D && OO instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && OO instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(aO)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(QO)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(LO) || LO < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(gO) || gO < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(zO)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(EO)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(PO) || PO < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(xO) || xO < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: aO,
          sy: QO,
          sWidth: LO,
          sHeight: gO
        } = this._unmapSourceRegion(aO, QO, LO, gO, this.rotation, this.flip));
        const XO = this.toCanvasImageSource();
        OO.save();
        const pO = zO + PO / 2,
          wO = EO + xO / 2;
        OO.translate(pO, wO), this.flip && OO.scale(-1, 1), OO.rotate(this.rotation * Math.PI / 180);
        const CO = this.rotation % 180 === 0 ? 1 : PO / xO;
        OO.scale(1 / CO, CO), OO.drawImage(XO, aO, QO, LO, gO, -PO / 2, -xO / 2, PO, xO), OO.restore()
      }
      drawWithFit(OO, DO) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && OO instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && OO instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!DO || "object" !== typeof DO) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(DO.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== DO.rotation && ![0, 90, 180, 270].includes(DO.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== DO.flip && "boolean" !== typeof DO.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== DO.crop && ZO(DO.crop, "options.");
        const MO = OO.canvas.width,
          TO = OO.canvas.height,
          SO = DO.rotation ?? this.rotation,
          HO = DO.flip ?? this.flip,
          [IO, uO] = SO % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let kO, aO, QO, LO, gO = DO.crop;
        gO && (gO = CO(gO, IO, uO));
        const {
          sx: zO,
          sy: EO,
          sWidth: PO,
          sHeight: xO
        } = this._unmapSourceRegion(DO.crop?.left ?? 0, DO.crop?.top ?? 0, DO.crop?.width ?? IO, DO.crop?.height ?? uO, SO, HO);
        if ("fill" === DO.fit) kO = 0, aO = 0, QO = MO, LO = TO;
        else {
          const [OO, SO] = DO.crop ? [DO.crop.width, DO.crop.height] : [IO, uO], HO = "contain" === DO.fit ? Math.min(MO / OO, TO / SO) : Math.max(MO / OO, TO / SO);
          QO = OO * HO, LO = SO * HO, kO = (MO - QO) / 2, aO = (TO - LO) / 2
        }
        OO.save();
        const XO = SO % 180 === 0 ? 1 : QO / LO;
        OO.translate(MO / 2, TO / 2), HO && OO.scale(-1, 1), OO.rotate(SO * Math.PI / 180), OO.scale(1 / XO, XO), OO.translate(-MO / 2, -TO / 2), OO.drawImage(this.toCanvasImageSource(), zO, EO, PO, xO, kO, aO, QO, LO), OO.restore()
      }
      _unmapSourceRegion(OO, DO, MO, TO, SO, HO) {
        if (HO) {
          OO = (SO % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - OO - MO
        }
        return 90 === SO ? [OO, DO, MO, TO] = [DO, this.squarePixelHeight - OO - MO, TO, MO] : 180 === SO ? [OO, DO] = [this.squarePixelWidth - OO - MO, this.squarePixelHeight - DO - TO] : 270 === SO && ([OO, DO, MO, TO] = [this.squarePixelWidth - DO - TO, OO, TO, MO]), {
          sx: OO,
          sy: DO,
          sWidth: MO,
          sHeight: TO
        }
      }
      _drawWithFitAndMipmapping(OO, DO, MO) {
        const TO = OO.width,
          SO = OO.height,
          [HO, IO] = MO.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          uO = MO.crop ? MO.crop.width : HO,
          kO = MO.crop ? MO.crop.height : IO;
        let aO = 0;
        2 * TO < uO && 2 * SO < kO && (aO = Math.floor(Math.log2(Math.min(uO / TO, kO / SO))));
        const QO = TO * 2 ** aO,
          LO = SO * 2 ** aO,
          {
            canvas: gO,
            context: zO,
            isNew: EO
          } = aO > 0 ? XO(QO, LO) : {
            canvas: OO,
            context: DO,
            isNew: MO.targetIsFresh
          };
        zO.imageSmoothingQuality = "high", MO.fillBlack ? (zO.fillStyle = "black", zO.fillRect(0, 0, QO, LO)) : EO || zO.clearRect(0, 0, QO, LO), this.drawWithFit(zO, {
          fit: MO.fit,
          rotation: MO.rotation,
          flip: MO.flip,
          crop: MO.crop
        }), zO.globalCompositeOperation = "copy";
        for (let PO = aO; PO > 1; PO--) {
          const OO = TO * 2 ** PO,
            DO = SO * 2 ** PO;
          zO.drawImage(gO, 0, 0, OO, DO, 0, 0, OO / 2, DO / 2)
        }
        zO.globalCompositeOperation = "source-over", aO > 0 && (DO.imageSmoothingQuality = "high", DO.globalCompositeOperation = "copy", DO.drawImage(gO, 0, 0, 2 * TO, 2 * SO, 0, 0, TO, SO), DO.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, TO.Q)(null !== this._data), this._data instanceof QO || this._data instanceof Uint8Array) {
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
        if (void 0 !== OO.crop && ZO(OO.crop, "options."), void 0 !== OO.alpha && !["keep", "discard"].includes(OO.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: DO,
          flip: MO
        } = (0, TO.qb)(this.rotation, this.flip, OO.rotate ?? 0, OO.flip ?? !1), [SO, HO] = DO % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let IO = OO.crop;
        IO && (IO = CO(IO, SO, HO));
        const uO = IO ? IO.width : SO,
          kO = IO ? IO.height : HO,
          aO = uO / kO;
        let QO, LO;
        void 0 !== OO.width && void 0 === OO.height ? (QO = OO.width, LO = QO / aO) : void 0 === OO.width && void 0 !== OO.height ? (LO = OO.height, QO = LO * aO) : void 0 !== OO.width && void 0 !== OO.height ? (QO = OO.width, LO = OO.height) : (QO = uO, LO = kO), QO = (0, TO.ad)(QO, OO.roundDimensionsTo ?? 1), LO = (0, TO.ad)(LO, OO.roundDimensionsTo ?? 1);
        const gO = {
          width: QO,
          height: LO,
          fit: OO.fit ?? "fill",
          rotation: DO,
          flip: MO,
          crop: IO ?? {
            left: 0,
            top: 0,
            width: SO,
            height: HO
          },
          alpha: OO.alpha ?? "keep"
        };
        for (const zO of EO) {
          let OO = zO(this, gO);
          if ((0, TO.ac)(OO) && (OO = await OO), null !== OO) return OO
        }
        const {
          canvas: PO,
          context: xO,
          isNew: pO
        } = XO(gO.width, gO.height);
        return this._drawWithFitAndMipmapping(PO, xO, {
          fit: gO.fit,
          rotation: gO.rotation,
          flip: gO.flip,
          crop: gO.crop,
          targetIsFresh: pO,
          fillBlack: "discard" === gO.alpha
        }), new zO(PO, {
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
    const EO = [],
      PO = [];
    let xO = 0;
    const XO = (OO, DO) => {
      for (const TO of PO)
        if (TO.canvas.width === OO && TO.canvas.height === DO) return TO.age = xO++, {
          canvas: TO.canvas,
          context: TO.context,
          isNew: !1
        };
      let MO;
      if ("undefined" !== typeof OffscreenCanvas) MO = new OffscreenCanvas(OO, DO);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        MO = document.createElement("canvas"), MO.width = OO, MO.height = DO
      }
      const SO = MO.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!SO) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return PO.length >= 3 && PO.splice((0, TO.I)(PO, (OO => OO.age)), 1), PO.push({
        canvas: MO,
        context: SO,
        age: xO++
      }), {
        canvas: MO,
        context: SO,
        isNew: !0
      }
    };
    class pO {
      constructor(OO) {
        if (void 0 !== OO) {
          if (!OO || "object" !== typeof OO) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const DO = Object.keys(TO.h);
          if (null != OO.primaries && !DO.includes(OO.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${DO.join(", ")}.`);
          const MO = Object.keys(TO.z);
          if (null != OO.transfer && !MO.includes(OO.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${MO.join(", ")}.`);
          const SO = Object.keys(TO.u);
          if (null != OO.matrix && !SO.includes(OO.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${SO.join(", ")}.`);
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
    const wO = OO => "undefined" !== typeof VideoFrame && OO instanceof VideoFrame,
      CO = (OO, DO, MO) => {
        const SO = Math.min(OO.left, DO),
          HO = Math.min(OO.top, MO),
          IO = Math.min(OO.width, DO - SO),
          uO = Math.min(OO.height, MO - HO);
        return (0, TO.Q)(IO >= 0), (0, TO.Q)(uO >= 0), {
          left: SO,
          top: HO,
          width: IO,
          height: uO
        }
      },
      ZO = (OO, DO) => {
        if (!OO || "object" !== typeof OO) throw new TypeError(DO + "crop, when provided, must be an object.");
        if (!Number.isInteger(OO.left) || OO.left < 0) throw new TypeError(DO + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(OO.top) || OO.top < 0) throw new TypeError(DO + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(OO.width) || OO.width < 0) throw new TypeError(DO + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(OO.height) || OO.height < 0) throw new TypeError(DO + "crop.height must be a non-negative integer.")
      },
      KO = OO => {
        if (!OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
        if (void 0 !== OO.colorSpace && !["display-p3", "srgb"].includes(OO.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== OO.format && "string" !== typeof OO.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== OO.layout) {
          if (!Array.isArray(OO.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const DO of OO.layout) {
            if (!DO || "object" !== typeof DO) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(DO.offset) || DO.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(DO.stride) || DO.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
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
      UO = (OO, DO, MO) => {
        const TO = sO(OO),
          SO = [];
        let HO = 0;
        for (const IO of TO) {
          const OO = Math.ceil(DO / IO.widthDivisor),
            TO = Math.ceil(MO / IO.heightDivisor),
            uO = OO * IO.sampleBytes,
            kO = uO * TO;
          SO.push({
            offset: HO,
            stride: uO
          }), HO += kO
        }
        return SO
      },
      sO = OO => {
        const DO = (OO, DO, MO, TO, SO) => {
          const HO = [{
            sampleBytes: OO,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: DO,
            widthDivisor: MO,
            heightDivisor: TO
          }, {
            sampleBytes: DO,
            widthDivisor: MO,
            heightDivisor: TO
          }];
          return SO && HO.push({
            sampleBytes: OO,
            widthDivisor: 1,
            heightDivisor: 1
          }), HO
        };
        switch (OO) {
          case "I420":
            return DO(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return DO(2, 2, 2, 2, !1);
          case "I420A":
            return DO(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return DO(2, 2, 2, 2, !0);
          case "I422":
            return DO(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return DO(2, 2, 2, 1, !1);
          case "I422A":
            return DO(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return DO(2, 2, 2, 1, !0);
          case "I444":
            return DO(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return DO(2, 2, 1, 1, !1);
          case "I444A":
            return DO(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return DO(2, 2, 1, 1, !0);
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
            (0, TO.M)(OO), (0, TO.Q)(!1)
        }
      },
      AO = (OO, DO) => {
        const MO = {
            left: 0,
            top: 0,
            width: OO.codedWidth,
            height: OO.codedHeight
          },
          TO = DO.rect,
          SO = RO(MO, TO, OO.codedWidth, OO.codedHeight, OO.format),
          HO = DO.layout;
        let IO;
        if (DO.format && DO.format !== OO.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(DO.format)) throw new Error("NotSupportedError: Invalid destination format.");
          IO = DO.format
        } else IO = OO.format;
        return eO(SO, IO, HO)
      },
      RO = (OO, DO, MO, TO, SO) => {
        const HO = {
          ...OO
        };
        if (void 0 !== DO) {
          if (0 === DO.width || 0 === DO.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((DO.x || 0) + (DO.width || 0) > MO) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((DO.y || 0) + (DO.height || 0) > TO) throw new TypeError("visibleRect exceeds codedHeight.");
          HO.x = DO.x || 0, HO.y = DO.y || 0, HO.width = DO.width || 0, HO.height = DO.height || 0
        }
        if (!jO(SO, HO)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return HO
      },
      jO = (OO, DO) => {
        if (null === OO) return !0;
        const MO = sO(OO);
        for (let TO = 0; TO < MO.length; TO++) {
          const OO = MO[TO],
            SO = OO.widthDivisor,
            HO = OO.heightDivisor;
          if ((DO.x || 0) % SO !== 0) return !1;
          if ((DO.y || 0) % HO !== 0) return !1
        }
        return !0
      },
      eO = (OO, DO, MO) => {
        const TO = sO(DO),
          SO = TO.length;
        if (void 0 !== MO && MO.length !== SO) throw new TypeError(`Layout must have ${SO} planes.`);
        let HO = 0;
        const IO = [],
          uO = [];
        for (let kO = 0; kO < SO; kO++) {
          const DO = TO[kO],
            SO = DO.sampleBytes,
            aO = DO.widthDivisor,
            QO = DO.heightDivisor,
            LO = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (LO.sourceTop = Math.ceil(Math.trunc(OO.y || 0) / QO), LO.sourceHeight = Math.ceil(Math.trunc(OO.height || 0) / QO), LO.sourceLeftBytes = Math.floor(Math.trunc(OO.x || 0) / aO) * SO, LO.sourceWidthBytes = Math.floor(Math.trunc(OO.width || 0) / aO) * SO, void 0 !== MO) {
            const OO = MO[kO];
            if (OO.stride < LO.sourceWidthBytes) throw new TypeError(`Stride for plane ${kO} is too small.`);
            LO.destinationOffset = OO.offset, LO.destinationStride = OO.stride
          } else LO.destinationOffset = HO, LO.destinationStride = LO.sourceWidthBytes;
          const gO = LO.destinationStride * LO.sourceHeight + LO.destinationOffset;
          if (gO > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          uO.push(gO), HO = Math.max(HO, gO);
          for (let OO = 0; OO < kO; OO++) {
            const DO = IO[OO];
            if (!(uO[kO] <= DO.destinationOffset || uO[OO] <= LO.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          IO.push(LO)
        }
        return {
          allocationSize: HO,
          computedLayouts: IO
        }
      },
      yO = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class iO {
      constructor() {
        this._referenceCount = 0
      }
    }
    class YO {
      get microsecondTimestamp() {
        return Math.trunc(TO.y * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(TO.y * this.duration)
      }
      constructor(OO) {
        if (this._closed = !1, dO(OO)) {
          if (null === OO.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = OO, this.format = OO.format, this.sampleRate = OO.sampleRate, this.numberOfFrames = OO.numberOfFrames, this.numberOfChannels = OO.numberOfChannels, this.timestamp = OO.timestamp / 1e6, this.duration = OO.numberOfFrames / OO.sampleRate
        } else if (OO instanceof iO) {
          if (this._data = OO, OO._referenceCount++, this.format = OO.getFormat(), !yO.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = OO.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = OO.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = OO.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = OO.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!OO || "object" !== typeof OO) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!yO.has(OO.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(OO.sampleRate) || OO.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(OO.numberOfChannels) || 0 === OO.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(OO?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const DO = OO.data.byteLength / (WO(OO.format) * OO.numberOfChannels);
          if (!Number.isInteger(DO)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let MO;
          if (this.format = OO.format, this.sampleRate = OO.sampleRate, this.numberOfFrames = DO, this.numberOfChannels = OO.numberOfChannels, this.timestamp = OO.timestamp, this.duration = DO / OO.sampleRate, OO.data instanceof ArrayBuffer) MO = new Uint8Array(OO.data);
          else {
            if (!ArrayBuffer.isView(OO.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            MO = new Uint8Array(OO.data.buffer, OO.data.byteOffset, OO.data.byteLength)
          }
          const TO = this.numberOfFrames * this.numberOfChannels * WO(this.format);
          if (MO.byteLength < TO) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = MO
        }
        aO?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(OO) {
        if (!OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
        if (!Number.isInteger(OO.planeIndex) || OO.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== OO.format && !yO.has(OO.format)) throw new TypeError("Invalid format.");
        if (void 0 !== OO.frameOffset && (!Number.isInteger(OO.frameOffset) || OO.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== OO.frameCount && (!Number.isInteger(OO.frameCount) || OO.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const DO = OO.format ?? this.format,
          MO = OO.frameOffset ?? 0;
        if (MO >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const TO = void 0 !== OO.frameCount ? OO.frameCount : this.numberOfFrames - MO;
        if (TO > this.numberOfFrames - MO) throw new RangeError("frameCount out of range");
        const SO = WO(DO),
          HO = fO(DO);
        if (HO && OO.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!HO && 0 !== OO.planeIndex) throw new RangeError("planeIndex out of range");
        return (HO ? TO : TO * this.numberOfChannels) * SO
      }
      copyTo(OO, DO) {
        if (!(0, TO.Eb)(OO)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!DO || "object" !== typeof DO) throw new TypeError("options must be an object.");
        if (!Number.isInteger(DO.planeIndex) || DO.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== DO.format && !yO.has(DO.format)) throw new TypeError("Invalid format.");
        if (void 0 !== DO.frameOffset && (!Number.isInteger(DO.frameOffset) || DO.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== DO.frameCount && (!Number.isInteger(DO.frameCount) || DO.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: MO,
          frameCount: SO,
          frameOffset: HO
        } = DO;
        let {
          planeIndex: IO
        } = DO, uO = this.format;
        const kO = MO ?? this.format;
        if (!kO) throw new Error("Destination format not determined");
        const aO = this.numberOfFrames,
          QO = this.numberOfChannels,
          LO = HO ?? 0;
        if (LO >= aO) throw new RangeError("frameOffset out of range");
        const gO = void 0 !== SO ? SO : aO - LO;
        if (gO > aO - LO) throw new RangeError("frameCount out of range");
        const zO = WO(kO),
          EO = fO(kO);
        if (EO && IO >= QO) throw new RangeError("planeIndex out of range");
        if (!EO && 0 !== IO) throw new RangeError("planeIndex out of range");
        const PO = (EO ? gO : gO * QO) * zO;
        if (OO.byteLength < PO) throw new RangeError("Destination buffer is too small");
        const xO = (0, TO.Ad)(OO),
          XO = lO(kO);
        if (dO(this._data)) {
          if ((0, TO.ic)() && QO > 2 && kO !== uO) return void hO(this._data, xO, uO, kO, QO, IO, LO, gO);
          try {
            return void this._data.copyTo(OO, {
              planeIndex: IO,
              frameOffset: LO,
              frameCount: gO,
              format: kO
            })
          } catch (UO) {
            if ("f32-planar" === kO) throw UO;
            uO = "f32-planar"
          }
        }
        const pO = NO(uO),
          wO = WO(uO),
          CO = fO(uO);
        let ZO;
        if (this._data instanceof iO) {
          const OO = OO => {
            const DO = this._data.getDataPlane(OO);
            if (!(DO instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const MO = aO * wO * (CO ? 1 : QO);
            if (DO.byteLength !== MO) throw new TypeError(`Data plane ${OO} has invalid size. Expected exactly ${MO} bytes, got ${DO.byteLength} bytes.`);
            return DO
          };
          if (CO)
            if (EO) ZO = OO(IO), IO = 0;
            else {
              ZO = new Uint8Array(aO * wO * QO);
              for (let DO = 0; DO < QO; DO++) {
                const MO = OO(DO);
                ZO.set(MO, DO * aO * wO)
              }
            }
          else ZO = OO(0)
        } else if (this._data instanceof Uint8Array) ZO = this._data;
        else if ((0, TO.Q)("f32-planar" === uO), EO) ZO = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: IO
        })), this._data.copyTo(ZO, {
          format: "f32-planar",
          planeIndex: IO
        }), IO = 0;
        else {
          ZO = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * QO);
          for (let OO = 0; OO < QO; OO++) this._data.copyTo(ZO.subarray(OO * aO * wO, (OO + 1) * aO * wO), {
            format: "f32-planar",
            planeIndex: OO
          })
        }
        const KO = (0, TO.Ad)(ZO);
        for (let TO = 0; TO < gO; TO++)
          if (EO) {
            let OO;
            OO = CO ? (IO * aO + (TO + LO)) * wO : ((TO + LO) * QO + IO) * wO;
            XO(xO, TO * zO, pO(KO, OO))
          } else
            for (let OO = 0; OO < QO; OO++) {
              let DO;
              DO = CO ? (OO * aO + (TO + LO)) * wO : ((TO + LO) * QO + OO) * wO;
              XO(xO, (TO * QO + OO) * zO, pO(KO, DO))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof iO) {
          const OO = new YO(this._data);
          return OO.setTimestamp(this.timestamp), OO
        }
        if (dO(this._data)) {
          const OO = new YO(this._data.clone());
          return OO.setTimestamp(this.timestamp), OO
        }
        return new YO({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(OO) || OO < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(DO) || DO < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (OO > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (DO > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (DO < OO) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const MO = DO - OO,
          TO = WO(this.format);
        let SO;
        if (fO(this.format)) {
          const DO = MO * TO;
          if (SO = new Uint8Array(DO * this.numberOfChannels), MO > 0)
            for (let TO = 0; TO < this.numberOfChannels; TO++) this.copyTo(SO.subarray(TO * DO, (TO + 1) * DO), {
              planeIndex: TO,
              format: this.format,
              frameOffset: OO,
              frameCount: MO
            })
        } else SO = new Uint8Array(MO * this.numberOfChannels * TO), MO > 0 && this.copyTo(SO, {
          planeIndex: 0,
          format: this.format,
          frameOffset: OO,
          frameCount: MO
        });
        return new YO({
          data: SO,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + OO / this.sampleRate
        })
      }
      close() {
        this._closed || (aO?.unregister(this), this._data instanceof iO ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : dO(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof iO ? this._createAudioDataFromData() : dO(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (fO(this.format)) {
          const OO = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            DO = new ArrayBuffer(OO * this.numberOfChannels);
          for (let MO = 0; MO < this.numberOfChannels; MO++) this.copyTo(new Uint8Array(DO, MO * OO, OO), {
            planeIndex: MO,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: DO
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
          DO = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let MO = 0; MO < this.numberOfChannels; MO++) this.copyTo(DO, {
          planeIndex: MO,
          format: "f32-planar"
        }), OO.copyToChannel(DO, MO);
        return OO
      }
      setTimestamp(OO) {
        if (!Number.isFinite(OO)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = OO
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(OO, DO) {
        if (!(OO instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const MO = OO.numberOfChannels,
          TO = OO.sampleRate,
          SO = OO.length,
          HO = Math.floor(24e4 / MO);
        let IO = 0,
          uO = SO;
        for (; uO > 0;) {
          const SO = Math.min(HO, uO),
            kO = new Float32Array(MO * SO);
          for (let DO = 0; DO < MO; DO++) OO.copyFromChannel(kO.subarray(DO * SO, (DO + 1) * SO), DO, IO);
          yield new YO({
            format: "f32-planar",
            sampleRate: TO,
            numberOfFrames: SO,
            numberOfChannels: MO,
            timestamp: DO + IO / TO,
            data: kO
          }), IO += SO, uO -= SO
        }
      }
      static fromAudioBuffer(OO, DO) {
        if (!(OO instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const MO = OO.numberOfChannels,
          TO = OO.sampleRate,
          SO = OO.length,
          HO = Math.floor(24e4 / MO);
        let IO = 0,
          uO = SO;
        const kO = [];
        for (; uO > 0;) {
          const SO = Math.min(HO, uO),
            aO = new Float32Array(MO * SO);
          for (let DO = 0; DO < MO; DO++) OO.copyFromChannel(aO.subarray(DO * SO, (DO + 1) * SO), DO, IO);
          const QO = new YO({
            format: "f32-planar",
            sampleRate: TO,
            numberOfFrames: SO,
            numberOfChannels: MO,
            timestamp: DO + IO / TO,
            data: aO
          });
          kO.push(QO), IO += SO, uO -= SO
        }
        return kO
      }
    }
    const WO = OO => {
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
      fO = OO => {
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
      NO = OO => {
        switch (OO) {
          case "u8":
          case "u8-planar":
            return (OO, DO) => (OO.getUint8(DO) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (OO, DO) => OO.getInt16(DO, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (OO, DO) => OO.getInt32(DO, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (OO, DO) => OO.getFloat32(DO, !0)
        }
      },
      lO = OO => {
        switch (OO) {
          case "u8":
          case "u8-planar":
            return (OO, DO, MO) => OO.setUint8(DO, (0, TO.cb)(Math.round(128 * MO) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (OO, DO, MO) => OO.setInt16(DO, (0, TO.cb)(Math.round(32768 * MO), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (OO, DO, MO) => OO.setInt32(DO, (0, TO.cb)(Math.round(2147483648 * MO), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (OO, DO, MO) => OO.setFloat32(DO, MO, !0)
        }
      },
      dO = OO => "undefined" !== typeof AudioData && OO instanceof AudioData,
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
      hO = (OO, DO, MO, SO, HO, IO, uO, kO) => {
        const aO = NO(MO),
          QO = lO(SO),
          LO = WO(MO),
          gO = WO(SO),
          zO = fO(MO);
        if (fO(SO))
          if (zO) {
            const SO = new ArrayBuffer(kO * LO),
              HO = (0, TO.Ad)(SO);
            OO.copyTo(SO, {
              planeIndex: IO,
              frameOffset: uO,
              frameCount: kO,
              format: MO
            });
            for (let OO = 0; OO < kO; OO++) {
              QO(DO, OO * gO, aO(HO, OO * LO))
            }
          } else {
            const SO = new ArrayBuffer(kO * HO * LO),
              zO = (0, TO.Ad)(SO);
            OO.copyTo(SO, {
              planeIndex: 0,
              frameOffset: uO,
              frameCount: kO,
              format: MO
            });
            for (let OO = 0; OO < kO; OO++) {
              QO(DO, OO * gO, aO(zO, (OO * HO + IO) * LO))
            }
          }
        else if (zO) {
          const SO = new ArrayBuffer(kO * LO),
            IO = (0, TO.Ad)(SO);
          for (let TO = 0; TO < HO; TO++) {
            OO.copyTo(SO, {
              planeIndex: TO,
              frameOffset: uO,
              frameCount: kO,
              format: MO
            });
            for (let OO = 0; OO < kO; OO++) {
              QO(DO, (OO * HO + TO) * gO, aO(IO, OO * LO))
            }
          }
        } else {
          const SO = new ArrayBuffer(kO * HO * LO),
            IO = (0, TO.Ad)(SO);
          OO.copyTo(SO, {
            planeIndex: 0,
            frameOffset: uO,
            frameCount: kO,
            format: MO
          });
          for (let OO = 0; OO < kO; OO++)
            for (let MO = 0; MO < HO; MO++) {
              const TO = OO * HO + MO;
              QO(DO, TO * gO, aO(IO, TO * LO))
            }
        }
      },
      rO = (OO, DO) => {
        const MO = OO.allocationSize({
            format: DO,
            planeIndex: 0
          }),
          TO = new ArrayBuffer(MO);
        return OO.copyTo(TO, {
          format: DO,
          planeIndex: 0
        }), new YO({
          data: TO,
          format: DO,
          numberOfChannels: OO.numberOfChannels,
          sampleRate: OO.sampleRate,
          timestamp: OO.timestamp,
          duration: OO.duration
        })
      }
  },
  42673: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      f: () => aO,
      g: () => HO,
      h: () => kO
    });
    const TO = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      SO = /^WEBVTT(.|\n)*?\n{2}/,
      HO = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class IO {
      constructor(OO) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = OO
      }
      parse(OO) {
        let DO;
        if (OO = OO.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), TO.lastIndex = 0, !this.preambleText) {
          if (!SO.test(OO)) throw new Error("WebVTT preamble incorrect.");
          DO = TO.exec(OO);
          const MO = OO.slice(0, DO?.index ?? OO.length).trimEnd();
          if (!MO) throw new Error("No WebVTT preamble provided.");
          this.preambleText = MO, DO && (OO = OO.slice(DO.index), TO.lastIndex = 0)
        }
        for (; DO = TO.exec(OO);) {
          const MO = OO.slice(0, DO.index),
            SO = DO[1],
            HO = DO.index + DO[0].length,
            IO = OO.indexOf("\n", HO) + 1,
            uO = OO.slice(HO, IO).trim();
          let aO = OO.indexOf("\n\n", HO); - 1 === aO && (aO = OO.length);
          const QO = kO(DO[2]),
            LO = kO(DO[3]) - QO,
            gO = OO.slice(IO, aO).trim();
          OO = OO.slice(aO).trimStart(), TO.lastIndex = 0;
          const zO = {
              timestamp: QO / 1e3,
              duration: LO / 1e3,
              text: gO,
              identifier: SO,
              settings: uO,
              notes: MO
            },
            EO = {};
          this.preambleEmitted || (EO.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(zO, EO)
        }
      }
    }
    const uO = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      kO = OO => {
        const DO = uO.exec(OO);
        if (!DO) throw new Error("Expected match.");
        return 36e5 * Number(DO[1] || "0") + 6e4 * Number(DO[2]) + 1e3 * Number(DO[3]) + Number(DO[4])
      },
      aO = OO => {
        const DO = Math.floor(OO / 36e5),
          MO = Math.floor(OO % 36e5 / 6e4),
          TO = Math.floor(OO % 6e4 / 1e3),
          SO = OO % 1e3;
        return DO.toString().padStart(2, "0") + ":" + MO.toString().padStart(2, "0") + ":" + TO.toString().padStart(2, "0") + "." + SO.toString().padStart(3, "0")
      }
  },
  42684: (OO, DO, MO) => {
    var TO;
    MO.d(DO, {
      d: () => aO,
      f: () => QO,
      j: () => gO,
      n: () => IO
    });
    var SO = MO(42689),
      HO = MO(42614);
    "undefined" !== typeof(TO || (TO = MO.t(SO, 2))) && (TO || (TO = MO.t(SO, 2)));
    class IO extends HO.m {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(OO) {
        !1 !== this._monotonicity && (this._monotonicity = OO)
      }
      _dispatchWrite(OO, DO) {
        this.onwrite?.(OO, DO), this._emit("write", {
          start: OO,
          end: DO
        })
      }
      slice(OO) {
        if (!Number.isInteger(OO) || OO < 0) throw new TypeError("offset must be a non-negative integer.");
        return new LO(this, OO)
      }
    }
    const uO = 65536,
      kO = 2 ** 32;
    class aO extends IO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !OO || "object" !== typeof OO) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== OO.onFinalize && "function" !== typeof OO.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = OO, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(uO, {
            maxByteLength: kO
          })
        } catch {
          this._buffer = new ArrayBuffer(uO), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(uO);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(OO) {
        let DO = this._buffer.byteLength;
        for (; DO < OO;) DO *= 2;
        if (DO !== this._buffer.byteLength) {
          if (DO > kO) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(DO);
          else {
            const OO = new ArrayBuffer(DO),
              MO = new Uint8Array(OO);
            MO.set(this._bytes, 0), this._buffer = OO, this._bytes = MO
          }
        }
      }
      _start() {}
      _write(OO, DO) {
        this._ensureSize(DO + OO.byteLength), this._bytes.set(OO, DO), this._maxPos = Math.max(this._maxPos, DO + OO.byteLength), this._dispatchWrite(DO, DO + OO.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(OO, DO) {
        return this._bytes.slice(OO, DO)
      }
    }
    class QO extends IO {
      _start() {}
      _write(OO, DO) {
        this._dispatchWrite(DO, DO + OO.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class LO extends IO {
      constructor(OO, DO) {
        super(), this._baseTarget = OO, this._offset = DO
      }
      _start() {}
      _write(OO, DO) {
        this._baseTarget._write(OO, this._offset + DO), this._dispatchWrite(DO, DO + OO.byteLength)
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
    class gO {
      constructor(OO, DO) {
        if (this.rootPath = OO, this.getTarget = DO, "string" !== typeof OO) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof DO) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42664: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO
    });
    const TO = "Mediabunny v1.61.3"
  },
  42681: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO
    });
    var TO = MO(42614);
    class SO {
      constructor(OO, DO) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, OO._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = OO, OO._setMonotonicity(DO), OO._writerAcquired = !0
      }
      start() {
        (0, TO.Q)(!this.started), this.target._start(), this.started = !0
      }
      write(OO) {
        (0, TO.Q)(this.started && !this.finalized), this.maybeTrackWrites(OO), this.target._write(OO, this.pos), this.pos += OO.byteLength
      }
      seek(OO) {
        this.pos = OO
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, TO.Q)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, TO.Q)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(OO) {
        if (!this.trackedWrites) return;
        let DO = this.getPos();
        if (DO < this.trackedStart) {
          if (DO + OO.byteLength <= this.trackedStart) return;
          OO = OO.subarray(this.trackedStart - DO), DO = 0
        }
        const MO = DO + OO.byteLength - this.trackedStart;
        let TO = this.trackedWrites.byteLength;
        for (; TO < MO;) TO *= 2;
        if (TO !== this.trackedWrites.byteLength) {
          const OO = new Uint8Array(TO);
          OO.set(this.trackedWrites, 0), this.trackedWrites = OO
        }
        this.trackedWrites.set(OO, DO - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, DO + OO.byteLength)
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