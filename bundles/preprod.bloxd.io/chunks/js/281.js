/*! For license information please see li2brt.281.e5aa78a6.chunk.js.LICENSE.txt */
export const id = 281;
export const ids = [281];
export const modules = {
  40792: (TT, wT, NT) => {
    function dT() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function yT(TT) {
      return TT instanceof Uint8Array && (!dT() || !Buffer.isBuffer(TT))
    }

    function rT(TT) {
      return TT instanceof ArrayBuffer
    }

    function xT(TT) {
      return !!dT() && Buffer.isBuffer(TT)
    }
    var YT = NT(40799).b,
      GT = NT(40802).c,
      oT = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    wT.b = function(TT) {
      if (!yT(TT) && !rT(TT) && !xT(TT)) throw new TypeError(oT);
      var wT = !1,
        NT = !1;
      yT(TT) ? wT = !0 : rT(TT) && (NT = !0, TT = new Uint8Array(TT));
      var dT, YT, VT, hT = new GT(TT),
        mT = hT.maxCompressedLength();
      if (wT ? (dT = new Uint8Array(mT), VT = hT.compressToBuffer(dT)) : NT ? (dT = new ArrayBuffer(mT), YT = new Uint8Array(dT), VT = hT.compressToBuffer(YT)) : (dT = Buffer.alloc(mT), VT = hT.compressToBuffer(dT)), !dT.slice) {
        var WT = new Uint8Array(Array.prototype.slice.call(dT, 0, VT));
        if (wT) return WT;
        if (NT) return WT.buffer;
        throw new Error("Not implemented")
      }
      return dT.slice(0, VT)
    }
  },
  40802: (TT, wT) => {
    var NT = new Array(15);

    function dT(TT, wT) {
      return 506832829 * TT >>> wT
    }

    function yT(TT, wT) {
      return TT[wT] + (TT[wT + 1] << 8) + (TT[wT + 2] << 16) + (TT[wT + 3] << 24)
    }

    function rT(TT, wT, NT) {
      return TT[wT] === TT[NT] && TT[wT + 1] === TT[NT + 1] && TT[wT + 2] === TT[NT + 2] && TT[wT + 3] === TT[NT + 3]
    }

    function xT(TT, wT, NT, dT, yT) {
      return NT <= 60 ? (dT[yT] = NT - 1 << 2, yT += 1) : NT < 256 ? (dT[yT] = 240, dT[yT + 1] = NT - 1, yT += 2) : (dT[yT] = 244, dT[yT + 1] = NT - 1 & 255, dT[yT + 2] = NT - 1 >>> 8, yT += 3),
        function(TT, wT, NT, dT, yT) {
          var rT;
          for (rT = 0; rT < yT; rT++) NT[dT + rT] = TT[wT + rT]
        }(TT, wT, dT, yT, NT), yT + NT
    }

    function YT(TT, wT, NT, dT) {
      return dT < 12 && NT < 2048 ? (TT[wT] = 1 + (dT - 4 << 2) + (NT >>> 8 << 5), TT[wT + 1] = 255 & NT, wT + 2) : (TT[wT] = 2 + (dT - 1 << 2), TT[wT + 1] = 255 & NT, TT[wT + 2] = NT >>> 8, wT + 3)
    }

    function GT(TT, wT, NT, dT) {
      for (; dT >= 68;) wT = YT(TT, wT, NT, 64), dT -= 64;
      return dT > 64 && (wT = YT(TT, wT, NT, 60), dT -= 60), YT(TT, wT, NT, dT)
    }

    function oT(TT, wT, YT, oT, VT) {
      for (var hT = 1; 1 << hT <= YT && hT <= 14;) hT += 1;
      var mT = 32 - (hT -= 1);
      "undefined" === typeof NT[hT] && (NT[hT] = new Uint16Array(1 << hT));
      var WT, BT = NT[hT];
      for (WT = 0; WT < BT.length; WT++) BT[WT] = 0;
      var FT, RT, ST, AT, DT, MT, uT, fT, kT, XT, UT = wT + YT,
        lT = wT,
        bT = wT,
        gT = !0;
      if (YT >= 15)
        for (FT = UT - 15, ST = dT(yT(TT, wT += 1), mT); gT;) {
          MT = 32, AT = wT;
          do {
            if (RT = ST, uT = MT >>> 5, MT += 1, AT = (wT = AT) + uT, wT > FT) {
              gT = !1;
              break
            }
            ST = dT(yT(TT, AT), mT), DT = lT + BT[RT], BT[RT] = wT - lT
          } while (!rT(TT, wT, DT));
          if (!gT) break;
          VT = xT(TT, bT, wT - bT, oT, VT);
          do {
            for (fT = wT, kT = 4; wT + kT < UT && TT[wT + kT] === TT[DT + kT];) kT += 1;
            if (wT += kT, VT = GT(oT, VT, fT - DT, kT), bT = wT, wT >= FT) {
              gT = !1;
              break
            }
            BT[dT(yT(TT, wT - 1), mT)] = wT - 1 - lT, DT = lT + BT[XT = dT(yT(TT, wT), mT)], BT[XT] = wT - lT
          } while (rT(TT, wT, DT));
          if (!gT) break;
          ST = dT(yT(TT, wT += 1), mT)
        }
      return bT < UT && (VT = xT(TT, bT, UT - bT, oT, VT)), VT
    }

    function VT(TT) {
      this.array = TT
    }
    VT.prototype.maxCompressedLength = function() {
      var TT = this.array.length;
      return 32 + TT + Math.floor(TT / 6)
    }, VT.prototype.compressToBuffer = function(TT) {
      var wT, NT = this.array,
        dT = NT.length,
        yT = 0,
        rT = 0;
      for (rT = function(TT, wT, NT) {
          do {
            wT[NT] = 127 & TT, (TT >>>= 7) > 0 && (wT[NT] += 128), NT += 1
          } while (TT > 0);
          return NT
        }(dT, TT, rT); yT < dT;) rT = oT(NT, yT, wT = Math.min(dT - yT, 65536), TT, rT), yT += wT;
      return rT
    }, wT.c = VT
  },
  40799: (TT, wT) => {
    var NT = [0, 255, 65535, 16777215, 4294967295];

    function dT(TT, wT, NT, dT, yT) {
      var rT;
      for (rT = 0; rT < yT; rT++) NT[dT + rT] = TT[wT + rT]
    }

    function yT(TT, wT, NT, dT) {
      var yT;
      for (yT = 0; yT < dT; yT++) TT[wT + yT] = TT[wT - NT + yT]
    }

    function rT(TT) {
      this.array = TT, this.pos = 0
    }
    rT.prototype.readUncompressedLength = function() {
      for (var TT, wT, NT = 0, dT = 0; dT < 32 && this.pos < this.array.length;) {
        if (TT = this.array[this.pos], this.pos += 1, (wT = 127 & TT) << dT >>> dT !== wT) return -1;
        if (NT |= wT << dT, TT < 128) return NT;
        dT += 7
      }
      return -1
    }, rT.prototype.uncompressToBuffer = function(TT) {
      for (var wT, rT, xT, YT, GT = this.array, oT = GT.length, VT = this.pos, hT = 0; VT < GT.length;)
        if (wT = GT[VT], VT += 1, 0 === (3 & wT)) {
          if ((rT = 1 + (wT >>> 2)) > 60) {
            if (VT + 3 >= oT) return !1;
            xT = rT - 60, rT = 1 + ((rT = GT[VT] + (GT[VT + 1] << 8) + (GT[VT + 2] << 16) + (GT[VT + 3] << 24)) & NT[xT]), VT += xT
          }
          if (VT + rT > oT) return !1;
          dT(GT, VT, TT, hT, rT), VT += rT, hT += rT
        } else {
          switch (3 & wT) {
            case 1:
              rT = 4 + (wT >>> 2 & 7), YT = GT[VT] + (wT >>> 5 << 8), VT += 1;
              break;
            case 2:
              if (VT + 1 >= oT) return !1;
              rT = 1 + (wT >>> 2), YT = GT[VT] + (GT[VT + 1] << 8), VT += 2;
              break;
            case 3:
              if (VT + 3 >= oT) return !1;
              rT = 1 + (wT >>> 2), YT = GT[VT] + (GT[VT + 1] << 8) + (GT[VT + 2] << 16) + (GT[VT + 3] << 24), VT += 4
          }
          if (0 === YT || YT > hT) return !1;
          yT(TT, hT, YT, rT), hT += rT
        } return !0
    }, wT.b = rT
  },
  39531: TT => {
    TT.exports = function(TT, wT, NT, dT) {
      var yT = self || window;
      try {
        try {
          var rT;
          try {
            rT = new yT.Blob([TT])
          } catch (oT) {
            (rT = new(yT.BlobBuilder || yT.WebKitBlobBuilder || yT.MozBlobBuilder || yT.MSBlobBuilder)).append(TT), rT = rT.getBlob()
          }
          var xT = yT.URL || yT.webkitURL,
            YT = xT.createObjectURL(rT),
            GT = new yT[wT](YT, NT);
          return xT.revokeObjectURL(YT), GT
        } catch (oT) {
          return new yT[wT]("data:application/javascript,".concat(encodeURIComponent(TT)), NT)
        }
      } catch (oT) {
        if (!dT) throw Error("Inline worker is not supported");
        return new yT[wT](dT, NT)
      }
    }
  },
  40963: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT,
      f: () => yT,
      g: () => oT,
      i: () => WT,
      j: () => xT,
      m: () => BT
    });
    var dT = NT(40970);
    const yT = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      rT = [-1, 1, 2, 3, 4, 5, 6, 8],
      xT = TT => {
        if (!TT || TT.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const wT = new dT.e(TT),
          NT = YT(wT),
          {
            frequencyIndex: yT,
            sampleRate: xT
          } = GT(wT),
          oT = wT.readBits(4);
        let VT = null;
        oT >= 1 && oT <= 7 && (VT = rT[oT]);
        let hT = NT,
          mT = !1,
          WT = xT;
        if (5 === NT || 29 === NT) mT = 29 === NT, WT = GT(wT).sampleRate, hT = YT(wT), 22 === hT && wT.skipBits(4);
        else
          for (; wT.getBitsLeft() > 15;) {
            const TT = wT.pos;
            if (695 === wT.readBits(11)) {
              5 === YT(wT) && wT.readBits(1) && (WT = GT(wT).sampleRate, wT.getBitsLeft() > 11 && 1352 === wT.readBits(11) && (mT = !!wT.readBits(1)));
              break
            }
            wT.pos = TT + 1
          }
        return null !== VT && VT > 1 && (mT = !1), {
          objectType: NT,
          coreObjectType: hT,
          frequencyIndex: yT,
          channelConfiguration: oT,
          outputSampleRate: WT,
          outputNumberOfChannels: mT && 1 === VT ? 2 : VT
        }
      },
      YT = TT => {
        const wT = TT.readBits(5);
        return 31 === wT ? 32 + TT.readBits(6) : wT
      },
      GT = TT => {
        const wT = TT.readBits(4);
        return 15 === wT ? {
          frequencyIndex: wT,
          sampleRate: TT.readBits(24)
        } : {
          frequencyIndex: wT,
          sampleRate: wT < yT.length ? yT[wT] : null
        }
      },
      oT = TT => {
        const wT = 5 === TT.objectType || 29 === TT.objectType,
          NT = 29 === TT.objectType,
          yT = wT ? TT.outputSampleRate / 2 : TT.outputSampleRate,
          xT = NT ? 1 : TT.outputNumberOfChannels,
          YT = rT.indexOf(xT);
        if (-1 === YT) throw new TypeError(`Unsupported number of channels: ${TT.outputNumberOfChannels}`);
        let GT = 16;
        TT.objectType >= 32 && (GT += 6), 15 === mT(yT) && (GT += 24), wT && (GT += 9, 15 === mT(TT.outputSampleRate) && (GT += 24));
        const oT = Math.ceil(GT / 8),
          WT = new Uint8Array(oT),
          BT = new dT.e(WT);
        return VT(BT, TT.objectType), hT(BT, yT), BT.writeBits(4, YT), wT && (hT(BT, TT.outputSampleRate), VT(BT, 2)), BT.writeBits(3, 0), WT
      },
      VT = (TT, wT) => {
        wT < 32 ? TT.writeBits(5, wT) : (TT.writeBits(5, 31), TT.writeBits(6, wT - 32))
      },
      hT = (TT, wT) => {
        const NT = mT(wT);
        TT.writeBits(4, NT), 15 === NT && TT.writeBits(24, wT)
      },
      mT = TT => {
        const wT = yT.indexOf(TT);
        return -1 === wT ? 15 : wT
      },
      WT = TT => {
        const wT = new Uint8Array(7),
          NT = new dT.e(wT),
          {
            coreObjectType: yT,
            frequencyIndex: rT,
            channelConfiguration: xT
          } = TT,
          YT = yT - 1;
        return NT.writeBits(12, 4095), NT.writeBits(1, 0), NT.writeBits(2, 0), NT.writeBits(1, 1), NT.writeBits(2, YT), NT.writeBits(4, rT), NT.writeBits(1, 0), NT.writeBits(3, xT), NT.writeBits(1, 0), NT.writeBits(1, 0), NT.writeBits(1, 0), NT.writeBits(1, 0), NT.skipBits(13), NT.writeBits(11, 2047), NT.writeBits(2, 0), {
          header: wT,
          bitstream: NT
        }
      },
      BT = (TT, wT) => {
        TT.pos = 30, TT.writeBits(13, wT)
      }
  },
  40970: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT
    });
    class dT {
      constructor(TT) {
        this.bytes = TT, this.pos = 0
      }
      seekToByte(TT) {
        this.pos = 8 * TT
      }
      readBit() {
        const TT = Math.floor(this.pos / 8),
          wT = this.bytes[TT] ?? 0,
          NT = 7 - (7 & this.pos),
          dT = (wT & 1 << NT) >> NT;
        return this.pos++, dT
      }
      readBits(TT) {
        if (1 === TT) return this.readBit();
        let wT = 0;
        for (let NT = 0; NT < TT; NT++) wT <<= 1, wT |= this.readBit();
        return wT
      }
      writeBits(TT, wT) {
        const NT = this.pos + TT;
        for (let dT = this.pos; dT < NT; dT++) {
          const TT = Math.floor(dT / 8);
          let yT = this.bytes[TT];
          const rT = 7 - (7 & dT);
          yT &= ~(1 << rT), yT |= (wT & 1 << NT - dT - 1) >> NT - dT - 1 << rT, this.bytes[TT] = yT
        }
        this.pos = NT
      }
      copyBits(TT, wT) {
        let NT = 0;
        for (; NT < TT - 7; NT += 8) this.writeBits(8, wT.readBits(8));
        const dT = TT - NT;
        dT > 0 && this.writeBits(dT, wT.readBits(dT))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const TT = this.pos / 8,
          wT = this.bytes[TT] ?? 0;
        return this.pos += 8, wT
      }
      skipBits(TT) {
        this.pos += TT
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const TT = new dT(this.bytes);
        return TT.pos = this.pos, TT
      }
    }
  },
  40986: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => HT,
      d: () => GT,
      g: () => Tw,
      k: () => IT,
      o: () => oT,
      s: () => nT,
      w: () => Bw,
      y: () => ST,
      z: () => AT,
      A: () => tT,
      E: () => uT,
      I: () => PT,
      K: () => ZT,
      Q: () => pT,
      M: () => DT,
      R: () => bT,
      S: () => BT,
      V: () => lT,
      Z: () => sT,
      $: () => mT,
      bb: () => WT,
      db: () => QT,
      fb: () => hw,
      gb: () => Nw,
      ib: () => CT,
      lb: () => vT,
      pb: () => OT,
      tb: () => MT,
      vb: () => jT
    });
    var dT = NT(40979),
      yT = NT(40946),
      rT = NT(40989);
    const xT = [48e3, 44100, 32e3],
      YT = [24e3, 22050, 16e3];
    var GT, oT, VT = NT(40970),
      hT = NT(40993);
    ! function(TT) {
      TT[TT.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", TT[TT.SLICE_DPA = 2] = "SLICE_DPA", TT[TT.SLICE_DPB = 3] = "SLICE_DPB", TT[TT.SLICE_DPC = 4] = "SLICE_DPC", TT[TT.IDR = 5] = "IDR", TT[TT.SEI = 6] = "SEI", TT[TT.SPS = 7] = "SPS", TT[TT.PPS = 8] = "PPS", TT[TT.AUD = 9] = "AUD", TT[TT.SPS_EXT = 13] = "SPS_EXT"
    }(GT || (GT = {})),
    function(TT) {
      TT[TT.RASL_N = 8] = "RASL_N", TT[TT.RASL_R = 9] = "RASL_R", TT[TT.BLA_W_LP = 16] = "BLA_W_LP", TT[TT.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", TT[TT.VPS_NUT = 32] = "VPS_NUT", TT[TT.SPS_NUT = 33] = "SPS_NUT", TT[TT.PPS_NUT = 34] = "PPS_NUT", TT[TT.AUD_NUT = 35] = "AUD_NUT", TT[TT.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", TT[TT.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(oT || (oT = {}));
    const mT = function*(TT) {
        let wT = 0,
          NT = -1;
        for (; wT < TT.length - 2;) {
          const dT = TT.indexOf(0, wT);
          if (-1 === dT || dT >= TT.length - 2) break;
          wT = dT;
          let yT = 0;
          wT + 3 < TT.length && 0 === TT[wT + 1] && 0 === TT[wT + 2] && 1 === TT[wT + 3] ? yT = 4 : 0 === TT[wT + 1] && 1 === TT[wT + 2] && (yT = 3), 0 !== yT ? (-1 !== NT && wT > NT && (yield {
            offset: NT,
            length: wT - NT
          }), NT = wT + yT, wT = NT) : wT++
        } - 1 !== NT && NT < TT.length && (yield {
          offset: NT,
          length: TT.length - NT
        })
      },
      WT = function*(TT, wT) {
        let NT = 0;
        const dT = new DataView(TT.buffer, TT.byteOffset, TT.byteLength);
        for (; NT + wT <= TT.length;) {
          let TT;
          1 === wT ? TT = dT.getUint8(NT) : 2 === wT ? TT = dT.getUint16(NT, !1) : 3 === wT ? TT = (0, yT.tb)(dT, NT, !1) : ((0, yT.P)(4 === wT), TT = dT.getUint32(NT, !1)), NT += wT, yield {
            offset: NT,
            length: TT
          }, NT += TT
        }
      },
      BT = TT => 31 & TT,
      FT = TT => {
        const wT = [],
          NT = TT.length;
        for (let dT = 0; dT < NT; dT++) dT + 2 < NT && 0 === TT[dT] && 0 === TT[dT + 1] && 3 === TT[dT + 2] ? (wT.push(0, 0), dT += 2) : wT.push(TT[dT]);
        return new Uint8Array(wT)
      },
      RT = new Uint8Array([0, 0, 0, 1]),
      ST = TT => {
        const wT = TT.reduce(((TT, wT) => TT + RT.byteLength + wT.byteLength), 0),
          NT = new Uint8Array(wT);
        let dT = 0;
        for (const yT of TT) NT.set(RT, dT), dT += RT.byteLength, NT.set(yT, dT), dT += yT.byteLength;
        return NT
      },
      AT = (TT, wT) => {
        const NT = TT.reduce(((TT, NT) => TT + wT + NT.byteLength), 0),
          dT = new Uint8Array(NT);
        let rT = 0;
        for (const xT of TT) {
          const TT = new DataView(dT.buffer, dT.byteOffset, dT.byteLength);
          switch (wT) {
            case 1:
              TT.setUint8(rT, xT.byteLength);
              break;
            case 2:
              TT.setUint16(rT, xT.byteLength, !1);
              break;
            case 3:
              (0, yT.md)(TT, rT, xT.byteLength, !1);
              break;
            case 4:
              TT.setUint32(rT, xT.byteLength, !1)
          }
          rT += wT, dT.set(xT, rT), rT += xT.byteLength
        }
        return dT
      },
      DT = TT => {
        try {
          const wT = [],
            NT = [],
            dT = [];
          for (const yT of mT(TT)) {
            const rT = TT.subarray(yT.offset, yT.offset + yT.length),
              xT = BT(rT[0]);
            xT === GT.SPS ? wT.push(rT) : xT === GT.PPS ? NT.push(rT) : xT === GT.SPS_EXT && dT.push(rT)
          }
          if (0 === wT.length) return null;
          if (0 === NT.length) return null;
          const rT = wT[0],
            xT = kT(rT);
          (0, yT.P)(null !== xT);
          const YT = 100 === xT.profileIdc || 110 === xT.profileIdc || 122 === xT.profileIdc || 144 === xT.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: xT.profileIdc,
            profileCompatibility: xT.constraintFlags,
            avcLevelIndication: xT.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: wT,
            pictureParameterSets: NT,
            chromaFormat: YT ? xT.chromaFormatIdc : null,
            bitDepthLumaMinus8: YT ? xT.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: YT ? xT.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: YT ? dT : null
          }
        } catch (wT) {
          return rT.e._error("Error building AVC Decoder Configuration Record:", wT), null
        }
      },
      MT = TT => {
        const wT = [];
        wT.push(TT.configurationVersion), wT.push(TT.avcProfileIndication), wT.push(TT.profileCompatibility), wT.push(TT.avcLevelIndication), wT.push(252 | 3 & TT.lengthSizeMinusOne), wT.push(224 | 31 & TT.sequenceParameterSets.length);
        for (const NT of TT.sequenceParameterSets) {
          const TT = NT.byteLength;
          wT.push(TT >> 8), wT.push(255 & TT);
          for (let dT = 0; dT < TT; dT++) wT.push(NT[dT])
        }
        wT.push(TT.pictureParameterSets.length);
        for (const NT of TT.pictureParameterSets) {
          const TT = NT.byteLength;
          wT.push(TT >> 8), wT.push(255 & TT);
          for (let dT = 0; dT < TT; dT++) wT.push(NT[dT])
        }
        if ((100 === TT.avcProfileIndication || 110 === TT.avcProfileIndication || 122 === TT.avcProfileIndication || 144 === TT.avcProfileIndication) && null !== TT.chromaFormat) {
          (0, yT.P)(null !== TT.bitDepthLumaMinus8), (0, yT.P)(null !== TT.bitDepthChromaMinus8), (0, yT.P)(null !== TT.sequenceParameterSetExt), wT.push(252 | 3 & TT.chromaFormat), wT.push(248 | 7 & TT.bitDepthLumaMinus8), wT.push(248 | 7 & TT.bitDepthChromaMinus8), wT.push(TT.sequenceParameterSetExt.length);
          for (const NT of TT.sequenceParameterSetExt) {
            const TT = NT.byteLength;
            wT.push(TT >> 8), wT.push(255 & TT);
            for (let dT = 0; dT < TT; dT++) wT.push(NT[dT])
          }
        }
        return new Uint8Array(wT)
      },
      uT = TT => {
        try {
          const wT = (0, yT.wd)(TT);
          let NT = 0;
          const dT = wT.getUint8(NT++),
            rT = wT.getUint8(NT++),
            xT = wT.getUint8(NT++),
            YT = wT.getUint8(NT++),
            GT = 3 & wT.getUint8(NT++),
            oT = 31 & wT.getUint8(NT++),
            VT = [];
          for (let yT = 0; yT < oT; yT++) {
            const dT = wT.getUint16(NT, !1);
            NT += 2, VT.push(TT.subarray(NT, NT + dT)), NT += dT
          }
          const hT = wT.getUint8(NT++),
            mT = [];
          for (let yT = 0; yT < hT; yT++) {
            const dT = wT.getUint16(NT, !1);
            NT += 2, mT.push(TT.subarray(NT, NT + dT)), NT += dT
          }
          const WT = {
            configurationVersion: dT,
            avcProfileIndication: rT,
            profileCompatibility: xT,
            avcLevelIndication: YT,
            lengthSizeMinusOne: GT,
            sequenceParameterSets: VT,
            pictureParameterSets: mT,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === rT || 110 === rT || 122 === rT || 144 === rT) && NT + 4 <= TT.length) {
            const dT = 3 & wT.getUint8(NT++),
              yT = 7 & wT.getUint8(NT++),
              rT = 7 & wT.getUint8(NT++),
              xT = wT.getUint8(NT++);
            WT.chromaFormat = dT, WT.bitDepthLumaMinus8 = yT, WT.bitDepthChromaMinus8 = rT;
            const YT = [];
            for (let GT = 0; GT < xT; GT++) {
              const dT = wT.getUint16(NT, !1);
              NT += 2, YT.push(TT.subarray(NT, NT + dT)), NT += dT
            }
            WT.sequenceParameterSetExt = YT
          }
          return WT
        } catch (wT) {
          return rT.e._error("Error deserializing AVC Decoder Configuration Record:", wT), null
        }
      },
      fT = {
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
      kT = TT => {
        try {
          const wT = FT(TT),
            NT = new VT.e(wT);
          NT.skipBits(1), NT.skipBits(2);
          if (7 !== NT.readBits(5)) return null;
          const rT = NT.readAlignedByte(),
            xT = NT.readAlignedByte(),
            YT = NT.readAlignedByte();
          (0, yT.Jc)(NT);
          let GT = 1,
            oT = 0,
            hT = 0,
            mT = 0;
          if (100 === rT || 110 === rT || 122 === rT || 244 === rT || 44 === rT || 83 === rT || 86 === rT || 118 === rT || 128 === rT) {
            GT = (0, yT.Jc)(NT), 3 === GT && (mT = NT.readBits(1)), oT = (0, yT.Jc)(NT), hT = (0, yT.Jc)(NT), NT.skipBits(1);
            if (NT.readBits(1))
              for (let TT = 0; TT < (3 !== GT ? 8 : 12); TT++) {
                if (NT.readBits(1)) {
                  const wT = TT < 6 ? 16 : 64;
                  let dT = 8,
                    rT = 8;
                  for (let TT = 0; TT < wT; TT++) {
                    if (0 !== rT) {
                      rT = (dT + (0, yT.Mc)(NT) + 256) % 256
                    }
                    dT = 0 === rT ? dT : rT
                  }
                }
              }
          }(0, yT.Jc)(NT);
          const WT = (0, yT.Jc)(NT);
          if (0 === WT)(0, yT.Jc)(NT);
          else if (1 === WT) {
            NT.skipBits(1), (0, yT.Mc)(NT), (0, yT.Mc)(NT);
            const TT = (0, yT.Jc)(NT);
            for (let wT = 0; wT < TT; wT++)(0, yT.Mc)(NT)
          }(0, yT.Jc)(NT), NT.skipBits(1);
          const BT = (0, yT.Jc)(NT),
            RT = (0, yT.Jc)(NT),
            ST = 16 * (BT + 1),
            AT = 16 * (RT + 1);
          let DT = ST,
            MT = AT;
          const uT = NT.readBits(1);
          uT || NT.skipBits(1), NT.skipBits(1);
          if (NT.readBits(1)) {
            const TT = (0, yT.Jc)(NT),
              wT = (0, yT.Jc)(NT),
              dT = (0, yT.Jc)(NT),
              rT = (0, yT.Jc)(NT);
            let xT, YT;
            if (0 === (0 === mT ? GT : 0)) xT = 1, YT = 2 - uT;
            else {
              xT = 3 === GT ? 1 : 2, YT = (1 === GT ? 2 : 1) * (2 - uT)
            }
            DT -= xT * (TT + wT), MT -= YT * (dT + rT)
          }
          let kT = 2,
            UT = 2,
            lT = 2,
            bT = 0,
            gT = {
              num: 1,
              den: 1
            },
            eT = null,
            LT = null,
            ET = null,
            iT = null;
          const cT = NT.pos;
          if (NT.readBits(1)) {
            if (NT.readBits(1)) {
              const TT = NT.readBits(8);
              if (255 === TT) gT = {
                num: NT.readBits(16),
                den: NT.readBits(16)
              };
              else {
                const wT = fT[TT];
                wT && (gT = wT)
              }
            }
            NT.readBits(1) && NT.skipBits(1);
            if (NT.readBits(1)) {
              NT.skipBits(3), bT = NT.readBits(1);
              NT.readBits(1) && (kT = NT.readBits(8), UT = NT.readBits(8), lT = NT.readBits(8))
            }
            NT.readBits(1) && ((0, yT.Jc)(NT), (0, yT.Jc)(NT));
            NT.readBits(1) && (NT.skipBits(32), NT.skipBits(32), NT.skipBits(1));
            const TT = NT.readBits(1);
            TT && XT(NT);
            const wT = NT.readBits(1);
            wT && XT(NT), (TT || wT) && NT.skipBits(1), NT.skipBits(1), ET = NT.pos, iT = NT.readBits(1), iT && (NT.skipBits(1), (0, yT.Jc)(NT), (0, yT.Jc)(NT), (0, yT.Jc)(NT), (0, yT.Jc)(NT), eT = (0, yT.Jc)(NT), LT = (0, yT.Jc)(NT))
          }
          if (null === eT) {
            (0, yT.P)(null === LT);
            if (44 !== rT && 86 !== rT && 100 !== rT && 110 !== rT && 122 !== rT && 244 !== rT || !(16 & xT)) {
              const TT = BT + 1,
                wT = (2 - uT) * (RT + 1),
                NT = dT.i.find((TT => TT.level >= YT)) ?? (0, yT.hc)(dT.i),
                rT = Math.min(Math.floor(NT.maxDpbMbs / (TT * wT)), 16);
              eT = rT, LT = rT
            } else eT = 0, LT = 0
          }
          return (0, yT.P)(null !== LT), {
            emulationUnpreventedBytes: wT,
            profileIdc: rT,
            constraintFlags: xT,
            levelIdc: YT,
            frameMbsOnlyFlag: uT,
            chromaFormatIdc: GT,
            bitDepthLumaMinus8: oT,
            bitDepthChromaMinus8: hT,
            codedWidth: ST,
            codedHeight: AT,
            displayWidth: DT,
            displayHeight: MT,
            pixelAspectRatio: gT,
            colourPrimaries: kT,
            matrixCoefficients: lT,
            transferCharacteristics: UT,
            fullRangeFlag: bT,
            numReorderFrames: eT,
            maxDecFrameBuffering: LT,
            vuiParametersFlagBitOffset: cT,
            bitstreamRestrictionFlagBitOffset: ET,
            bitstreamRestrictionFlag: iT
          }
        } catch (wT) {
          return rT.e._error("Error parsing AVC SPS:", wT), null
        }
      },
      XT = TT => {
        const wT = (0, yT.Jc)(TT);
        TT.skipBits(4), TT.skipBits(4);
        for (let NT = 0; NT <= wT; NT++)(0, yT.Jc)(TT), (0, yT.Jc)(TT), TT.skipBits(1);
        TT.skipBits(5), TT.skipBits(5), TT.skipBits(5), TT.skipBits(5)
      },
      UT = (TT, wT) => {
        if (wT.description) {
          const NT = 3 & (0, yT.yd)(wT.description)[21];
          return WT(TT, NT + 1)
        }
        return mT(TT)
      },
      lT = TT => TT >> 1 & 63,
      bT = TT => {
        try {
          const wT = [],
            NT = [],
            dT = [],
            xT = [];
          for (const yT of mT(TT)) {
            const rT = TT.subarray(yT.offset, yT.offset + yT.length),
              YT = lT(rT[0]);
            YT === oT.VPS_NUT ? wT.push(rT) : YT === oT.SPS_NUT ? NT.push(rT) : YT === oT.PPS_NUT ? dT.push(rT) : YT !== oT.PREFIX_SEI_NUT && YT !== oT.SUFFIX_SEI_NUT || xT.push(rT)
          }
          if (0 === NT.length || 0 === dT.length) return null;
          const YT = (TT => {
            try {
              const wT = new VT.e(FT(TT));
              wT.skipBits(16), wT.readBits(4);
              const NT = wT.readBits(3),
                dT = wT.readBits(1),
                {
                  general_profile_space: rT,
                  general_tier_flag: xT,
                  general_profile_idc: YT,
                  general_profile_compatibility_flags: GT,
                  general_constraint_indicator_flags: oT,
                  general_level_idc: hT
                } = gT(wT, NT);
              (0, yT.Jc)(wT);
              const mT = (0, yT.Jc)(wT);
              let WT = 0;
              3 === mT && (WT = wT.readBits(1));
              const BT = (0, yT.Jc)(wT),
                RT = (0, yT.Jc)(wT);
              let ST = BT,
                AT = RT;
              if (wT.readBits(1)) {
                const TT = (0, yT.Jc)(wT),
                  NT = (0, yT.Jc)(wT),
                  dT = (0, yT.Jc)(wT),
                  rT = (0, yT.Jc)(wT);
                let xT = 1,
                  YT = 1;
                const GT = 0 === WT ? mT : 0;
                1 === GT ? (xT = 2, YT = 2) : 2 === GT && (xT = 2, YT = 1), ST -= (TT + NT) * xT, AT -= (dT + rT) * YT
              }
              const DT = (0, yT.Jc)(wT),
                MT = (0, yT.Jc)(wT);
              (0, yT.Jc)(wT);
              const uT = wT.readBits(1);
              let fT = 0;
              for (let TT = uT ? 0 : NT; TT <= NT; TT++)(0, yT.Jc)(wT), fT = (0, yT.Jc)(wT), (0, yT.Jc)(wT);
              (0, yT.Jc)(wT), (0, yT.Jc)(wT), (0, yT.Jc)(wT), (0, yT.Jc)(wT), (0, yT.Jc)(wT), (0, yT.Jc)(wT), wT.readBits(1) && wT.readBits(1) && eT(wT), wT.skipBits(1), wT.skipBits(1), wT.readBits(1) && (wT.skipBits(4), wT.skipBits(4), (0, yT.Jc)(wT), (0, yT.Jc)(wT), wT.skipBits(1));
              const kT = (0, yT.Jc)(wT);
              if (LT(wT, kT), wT.readBits(1)) {
                const TT = (0, yT.Jc)(wT);
                for (let NT = 0; NT < TT; NT++)(0, yT.Jc)(wT), wT.skipBits(1)
              }
              wT.skipBits(1), wT.skipBits(1);
              let XT = 2,
                UT = 2,
                lT = 2,
                bT = 0,
                ET = 0,
                cT = {
                  num: 1,
                  den: 1
                };
              if (wT.readBits(1)) {
                const TT = iT(wT, NT);
                cT = TT.pixelAspectRatio, XT = TT.colourPrimaries, UT = TT.transferCharacteristics, lT = TT.matrixCoefficients, bT = TT.fullRangeFlag, ET = TT.minSpatialSegmentationIdc
              }
              return {
                displayWidth: ST,
                displayHeight: AT,
                pixelAspectRatio: cT,
                colourPrimaries: XT,
                transferCharacteristics: UT,
                matrixCoefficients: lT,
                fullRangeFlag: bT,
                maxDecFrameBuffering: fT + 1,
                spsMaxSubLayersMinus1: NT,
                spsTemporalIdNestingFlag: dT,
                generalProfileSpace: rT,
                generalTierFlag: xT,
                generalProfileIdc: YT,
                generalProfileCompatibilityFlags: GT,
                generalConstraintIndicatorFlags: oT,
                generalLevelIdc: hT,
                chromaFormatIdc: mT,
                bitDepthLumaMinus8: DT,
                bitDepthChromaMinus8: MT,
                minSpatialSegmentationIdc: ET
              }
            } catch (wT) {
              return rT.e._error("Error parsing HEVC SPS:", wT), null
            }
          })(NT[0]);
          if (!YT) return null;
          let GT = 0;
          if (dT.length > 0) {
            const TT = dT[0],
              wT = new VT.e(FT(TT));
            wT.skipBits(16), (0, yT.Jc)(wT), (0, yT.Jc)(wT), wT.skipBits(1), wT.skipBits(1), wT.skipBits(3), wT.skipBits(1), wT.skipBits(1), (0, yT.Jc)(wT), (0, yT.Jc)(wT), (0, yT.Mc)(wT), wT.skipBits(1), wT.skipBits(1), wT.readBits(1) && (0, yT.Jc)(wT), (0, yT.Mc)(wT), (0, yT.Mc)(wT), wT.skipBits(1), wT.skipBits(1), wT.skipBits(1), wT.skipBits(1);
            const NT = wT.readBits(1),
              rT = wT.readBits(1);
            GT = NT || rT ? NT && !rT ? 2 : !NT && rT ? 3 : 0 : 0
          }
          const hT = [...wT.length ? [{
            arrayCompleteness: 1,
            nalUnitType: oT.VPS_NUT,
            nalUnits: wT
          }] : [], ...NT.length ? [{
            arrayCompleteness: 1,
            nalUnitType: oT.SPS_NUT,
            nalUnits: NT
          }] : [], ...dT.length ? [{
            arrayCompleteness: 1,
            nalUnitType: oT.PPS_NUT,
            nalUnits: dT
          }] : [], ...xT.length ? [{
            arrayCompleteness: 1,
            nalUnitType: lT(xT[0][0]),
            nalUnits: xT
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: YT.generalProfileSpace,
            generalTierFlag: YT.generalTierFlag,
            generalProfileIdc: YT.generalProfileIdc,
            generalProfileCompatibilityFlags: YT.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: YT.generalConstraintIndicatorFlags,
            generalLevelIdc: YT.generalLevelIdc,
            minSpatialSegmentationIdc: YT.minSpatialSegmentationIdc,
            parallelismType: GT,
            chromaFormatIdc: YT.chromaFormatIdc,
            bitDepthLumaMinus8: YT.bitDepthLumaMinus8,
            bitDepthChromaMinus8: YT.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: YT.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: YT.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: hT
          }
        } catch (wT) {
          return rT.e._error("Error building HEVC Decoder Configuration Record:", wT), null
        }
      },
      gT = (TT, wT) => {
        const NT = TT.readBits(2),
          dT = TT.readBits(1),
          yT = TT.readBits(5);
        let rT = 0;
        for (let VT = 0; VT < 32; VT++) rT = rT << 1 | TT.readBits(1);
        const xT = new Uint8Array(6);
        for (let VT = 0; VT < 6; VT++) xT[VT] = TT.readBits(8);
        const YT = TT.readBits(8),
          GT = [],
          oT = [];
        for (let VT = 0; VT < wT; VT++) GT.push(TT.readBits(1)), oT.push(TT.readBits(1));
        if (wT > 0)
          for (let VT = wT; VT < 8; VT++) TT.skipBits(2);
        for (let VT = 0; VT < wT; VT++) GT[VT] && TT.skipBits(88), oT[VT] && TT.skipBits(8);
        return {
          general_profile_space: NT,
          general_tier_flag: dT,
          general_profile_idc: yT,
          general_profile_compatibility_flags: rT,
          general_constraint_indicator_flags: xT,
          general_level_idc: YT
        }
      },
      eT = TT => {
        for (let wT = 0; wT < 4; wT++)
          for (let NT = 0; NT < (3 === wT ? 2 : 6); NT++) {
            if (TT.readBits(1)) {
              const NT = Math.min(64, 1 << 4 + (wT << 1));
              wT > 1 && (0, yT.Mc)(TT);
              for (let wT = 0; wT < NT; wT++)(0, yT.Mc)(TT)
            } else(0, yT.Jc)(TT)
          }
      },
      LT = (TT, wT) => {
        const NT = [];
        for (let dT = 0; dT < wT; dT++) NT[dT] = ET(TT, dT, wT, NT)
      },
      ET = (TT, wT, NT, dT) => {
        let rT = 0,
          xT = 0,
          YT = 0;
        if (0 !== wT && (xT = TT.readBits(1)), xT) {
          if (wT === NT) {
            YT = wT - ((0, yT.Jc)(TT) + 1)
          } else YT = wT - 1;
          TT.readBits(1), (0, yT.Jc)(TT);
          const xT = dT[YT] ?? 0;
          for (let wT = 0; wT <= xT; wT++) {
            TT.readBits(1) || TT.readBits(1)
          }
          rT = dT[YT]
        } else {
          const wT = (0, yT.Jc)(TT),
            NT = (0, yT.Jc)(TT);
          for (let dT = 0; dT < wT; dT++)(0, yT.Jc)(TT), TT.readBits(1);
          for (let dT = 0; dT < NT; dT++)(0, yT.Jc)(TT), TT.readBits(1);
          rT = wT + NT
        }
        return rT
      },
      iT = (TT, wT) => {
        let NT = 2,
          dT = 2,
          rT = 2,
          xT = 0,
          YT = 0,
          GT = {
            num: 1,
            den: 1
          };
        if (TT.readBits(1)) {
          const wT = TT.readBits(8);
          if (255 === wT) GT = {
            num: TT.readBits(16),
            den: TT.readBits(16)
          };
          else {
            const TT = fT[wT];
            TT && (GT = TT)
          }
        }
        return TT.readBits(1) && TT.readBits(1), TT.readBits(1) && (TT.readBits(3), xT = TT.readBits(1), TT.readBits(1) && (NT = TT.readBits(8), dT = TT.readBits(8), rT = TT.readBits(8))), TT.readBits(1) && ((0, yT.Jc)(TT), (0, yT.Jc)(TT)), TT.readBits(1), TT.readBits(1), TT.readBits(1), TT.readBits(1) && ((0, yT.Jc)(TT), (0, yT.Jc)(TT), (0, yT.Jc)(TT), (0, yT.Jc)(TT)), TT.readBits(1) && (TT.readBits(32), TT.readBits(32), TT.readBits(1) && (0, yT.Jc)(TT), TT.readBits(1) && cT(TT, !0, wT)), TT.readBits(1) && (TT.readBits(1), TT.readBits(1), TT.readBits(1), YT = (0, yT.Jc)(TT), (0, yT.Jc)(TT), (0, yT.Jc)(TT), (0, yT.Jc)(TT), (0, yT.Jc)(TT)), {
          pixelAspectRatio: GT,
          colourPrimaries: NT,
          transferCharacteristics: dT,
          matrixCoefficients: rT,
          fullRangeFlag: xT,
          minSpatialSegmentationIdc: YT
        }
      },
      cT = (TT, wT, NT) => {
        let dT = !1,
          rT = !1,
          xT = !1;
        wT && (dT = 1 === TT.readBits(1), rT = 1 === TT.readBits(1), (dT || rT) && (xT = 1 === TT.readBits(1), xT && (TT.readBits(8), TT.readBits(5), TT.readBits(1), TT.readBits(5)), TT.readBits(4), TT.readBits(4), xT && TT.readBits(4), TT.readBits(5), TT.readBits(5), TT.readBits(5)));
        for (let YT = 0; YT <= NT; YT++) {
          let wT = !0;
          1 === TT.readBits(1) || (wT = 1 === TT.readBits(1));
          let NT = !1;
          wT ? (0, yT.Jc)(TT) : NT = 1 === TT.readBits(1);
          let YT = 1;
          if (!NT) {
            YT = (0, yT.Jc)(TT) + 1
          }
          dT && KT(TT, YT, xT), rT && KT(TT, YT, xT)
        }
      },
      KT = (TT, wT, NT) => {
        for (let dT = 0; dT < wT; dT++)(0, yT.Jc)(TT), (0, yT.Jc)(TT), NT && ((0, yT.Jc)(TT), (0, yT.Jc)(TT)), TT.readBits(1)
      },
      jT = TT => {
        const wT = [];
        wT.push(TT.configurationVersion), wT.push((3 & TT.generalProfileSpace) << 6 | (1 & TT.generalTierFlag) << 5 | 31 & TT.generalProfileIdc), wT.push(TT.generalProfileCompatibilityFlags >>> 24 & 255), wT.push(TT.generalProfileCompatibilityFlags >>> 16 & 255), wT.push(TT.generalProfileCompatibilityFlags >>> 8 & 255), wT.push(255 & TT.generalProfileCompatibilityFlags), wT.push(...TT.generalConstraintIndicatorFlags), wT.push(255 & TT.generalLevelIdc), wT.push(240 | TT.minSpatialSegmentationIdc >> 8 & 15), wT.push(255 & TT.minSpatialSegmentationIdc), wT.push(252 | 3 & TT.parallelismType), wT.push(252 | 3 & TT.chromaFormatIdc), wT.push(248 | 7 & TT.bitDepthLumaMinus8), wT.push(248 | 7 & TT.bitDepthChromaMinus8), wT.push(TT.avgFrameRate >> 8 & 255), wT.push(255 & TT.avgFrameRate), wT.push((3 & TT.constantFrameRate) << 6 | (7 & TT.numTemporalLayers) << 3 | (1 & TT.temporalIdNested) << 2 | 3 & TT.lengthSizeMinusOne), wT.push(255 & TT.arrays.length);
        for (const NT of TT.arrays) {
          wT.push((1 & NT.arrayCompleteness) << 7 | 63 & NT.nalUnitType), wT.push(NT.nalUnits.length >> 8 & 255), wT.push(255 & NT.nalUnits.length);
          for (const TT of NT.nalUnits) {
            wT.push(TT.length >> 8 & 255), wT.push(255 & TT.length);
            for (let NT = 0; NT < TT.length; NT++) wT.push(TT[NT])
          }
        }
        return new Uint8Array(wT)
      },
      PT = TT => {
        try {
          const wT = (0, yT.wd)(TT);
          let NT = 0;
          const dT = wT.getUint8(NT++),
            rT = wT.getUint8(NT++),
            xT = rT >> 6 & 3,
            YT = rT >> 5 & 1,
            GT = 31 & rT,
            oT = wT.getUint32(NT, !1);
          NT += 4;
          const VT = TT.subarray(NT, NT + 6);
          NT += 6;
          const hT = wT.getUint8(NT++),
            mT = (15 & wT.getUint8(NT++)) << 8 | wT.getUint8(NT++),
            WT = 3 & wT.getUint8(NT++),
            BT = 3 & wT.getUint8(NT++),
            FT = 7 & wT.getUint8(NT++),
            RT = 7 & wT.getUint8(NT++),
            ST = wT.getUint16(NT, !1);
          NT += 2;
          const AT = wT.getUint8(NT++),
            DT = AT >> 6 & 3,
            MT = AT >> 3 & 7,
            uT = AT >> 2 & 1,
            fT = 3 & AT,
            kT = wT.getUint8(NT++),
            XT = [];
          for (let yT = 0; yT < kT; yT++) {
            const dT = wT.getUint8(NT++),
              yT = dT >> 7 & 1,
              rT = 63 & dT,
              xT = wT.getUint16(NT, !1);
            NT += 2;
            const YT = [];
            for (let GT = 0; GT < xT; GT++) {
              const dT = wT.getUint16(NT, !1);
              NT += 2, YT.push(TT.subarray(NT, NT + dT)), NT += dT
            }
            XT.push({
              arrayCompleteness: yT,
              nalUnitType: rT,
              nalUnits: YT
            })
          }
          return {
            configurationVersion: dT,
            generalProfileSpace: xT,
            generalTierFlag: YT,
            generalProfileIdc: GT,
            generalProfileCompatibilityFlags: oT,
            generalConstraintIndicatorFlags: VT,
            generalLevelIdc: hT,
            minSpatialSegmentationIdc: mT,
            parallelismType: WT,
            chromaFormatIdc: BT,
            bitDepthLumaMinus8: FT,
            bitDepthChromaMinus8: RT,
            avgFrameRate: ST,
            constantFrameRate: DT,
            numTemporalLayers: MT,
            temporalIdNested: uT,
            lengthSizeMinusOne: fT,
            arrays: XT
          }
        } catch (wT) {
          return rT.e._error("Error deserializing HEVC Decoder Configuration Record:", wT), null
        }
      };
    var qT;
    ! function(TT) {
      TT[TT.audAllowed = 0] = "audAllowed", TT[TT.beforeFirstVcl = 1] = "beforeFirstVcl", TT[TT.afterFirstVcl = 2] = "afterFirstVcl", TT[TT.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", TT[TT.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(qT || (qT = {}));
    const zT = {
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
      sT = TT => {
        const wT = new VT.e(TT);
        if (2 !== wT.readBits(2)) return null;
        const NT = wT.readBits(1),
          rT = (wT.readBits(1) << 1) + NT;
        3 === rT && wT.skipBits(1);
        if (1 === wT.readBits(1)) return null;
        if (0 !== wT.readBits(1)) return null;
        wT.skipBits(2);
        if (4817730 !== wT.readBits(24)) return null;
        let xT = 8;
        if (rT >= 2) {
          xT = wT.readBits(1) ? 12 : 10
        }
        const YT = wT.readBits(3);
        let GT = 0,
          oT = 0;
        if (7 !== YT) {
          if (oT = wT.readBits(1), 1 === rT || 3 === rT) {
            const TT = wT.readBits(1),
              NT = wT.readBits(1);
            GT = TT || NT ? TT && !NT ? 2 : 1 : 3, wT.skipBits(1)
          } else GT = 1
        } else GT = 3, oT = 1;
        const hT = (wT.readBits(16) + 1) * (wT.readBits(16) + 1);
        let mT = (0, yT.hc)(dT.x).level;
        for (const yT of dT.x)
          if (hT <= yT.maxPictureSize) {
            mT = yT.level;
            break
          } const WT = zT[YT];
        return {
          profile: rT,
          level: mT,
          bitDepth: xT,
          chromaSubsampling: GT,
          videoFullRangeFlag: oT,
          colourPrimaries: WT?.colourPrimaries ?? 2,
          transferCharacteristics: WT?.transferCharacteristics ?? 2,
          matrixCoefficients: WT?.matrixCoefficients ?? 2
        }
      },
      aT = function*(TT) {
        const wT = new VT.e(TT),
          NT = () => {
            let TT = 0;
            for (let NT = 0; NT < 8; NT++) {
              const dT = wT.readAlignedByte();
              if (TT += (127 & dT) * 2 ** (7 * NT), !(128 & dT)) break;
              if (7 === NT && 128 & dT) return null
            }
            return TT > 2 ** 32 - 1 ? null : TT
          };
        for (; wT.getBitsLeft() >= 8;) {
          wT.skipBits(1);
          const dT = wT.readBits(4),
            rT = wT.readBits(1),
            xT = wT.readBits(1);
          let YT;
          if (wT.skipBits(1), rT && wT.skipBits(8), xT) {
            const TT = NT();
            if (null === TT) return;
            YT = TT
          } else YT = Math.floor(wT.getBitsLeft() / 8);
          (0, yT.P)(wT.pos % 8 === 0), yield {
            type: dT,
            data: TT.subarray(wT.pos / 8, wT.pos / 8 + YT)
          }, wT.skipBits(8 * YT)
        }
      },
      pT = TT => {
        for (const {
            type: wT,
            data: NT
          }
          of aT(TT)) {
          if (1 !== wT) continue;
          const TT = new VT.e(NT),
            dT = TT.readBits(3),
            yT = (TT.readBits(1), TT.readBits(1));
          let rT = 0,
            xT = 0,
            YT = 0;
          if (yT) rT = TT.readBits(5);
          else {
            let wT = 0;
            if (TT.readBits(1)) {
              TT.skipBits(32), TT.skipBits(32);
              if (TT.readBits(1)) {
                let wT = 0;
                for (; wT < 32 && !TT.readBits(1);) wT++;
                wT < 32 && TT.skipBits(wT)
              }
              wT = TT.readBits(1), wT && (YT = TT.readBits(5), TT.skipBits(32), TT.skipBits(5), TT.skipBits(5))
            }
            const NT = TT.readBits(1),
              dT = TT.readBits(5);
            for (let yT = 0; yT <= dT; yT++) {
              TT.skipBits(12);
              const dT = TT.readBits(5);
              if (0 === yT && (rT = dT), dT > 7) {
                const wT = TT.readBits(1);
                0 === yT && (xT = wT)
              }
              if (wT) {
                if (TT.readBits(1)) {
                  const wT = YT + 1;
                  TT.skipBits(wT), TT.skipBits(wT), TT.skipBits(1)
                }
              }
              if (NT) {
                TT.readBits(1) && TT.skipBits(4)
              }
            }
          }
          const GT = TT.readBits(4),
            oT = TT.readBits(4),
            hT = GT + 1;
          TT.skipBits(hT);
          const mT = oT + 1;
          TT.skipBits(mT);
          let WT = 0;
          if (WT = yT ? 0 : TT.readBits(1), WT && (TT.skipBits(4), TT.skipBits(3)), TT.skipBits(1), TT.skipBits(1), TT.skipBits(1), !yT) {
            TT.skipBits(1), TT.skipBits(1), TT.skipBits(1), TT.skipBits(1);
            const wT = TT.readBits(1);
            wT && (TT.skipBits(1), TT.skipBits(1));
            let NT = 0;
            if (NT = TT.readBits(1) ? 2 : TT.readBits(1), NT > 0) {
              TT.readBits(1) || TT.skipBits(1)
            }
            wT && TT.skipBits(3)
          }
          TT.skipBits(1), TT.skipBits(1), TT.skipBits(1);
          const BT = TT.readBits(1);
          let FT = 8;
          if (2 === dT && BT) {
            FT = TT.readBits(1) ? 12 : 10
          } else dT <= 2 && (FT = BT ? 10 : 8);
          let RT = 0;
          1 !== dT && (RT = TT.readBits(1));
          let ST = 2,
            AT = 2,
            DT = 2;
          TT.readBits(1) && (ST = TT.readBits(8), AT = TT.readBits(8), DT = TT.readBits(8));
          let MT = 0,
            uT = 1,
            fT = 1,
            kT = 0;
          return RT ? MT = TT.readBits(1) : 1 === ST && 13 === AT && 0 === DT ? (MT = 1, uT = 0, fT = 0) : (MT = TT.readBits(1), 0 === dT ? (uT = 1, fT = 1) : 1 === dT ? (uT = 0, fT = 0) : 12 === FT ? (uT = TT.readBits(1), fT = uT ? TT.readBits(1) : 0) : (uT = 1, fT = 0), uT && fT && (kT = TT.readBits(2))), {
            profile: dT,
            level: rT,
            tier: xT,
            bitDepth: FT,
            monochrome: RT,
            chromaSubsamplingX: uT,
            chromaSubsamplingY: fT,
            chromaSamplePosition: kT,
            videoFullRangeFlag: MT,
            colourPrimaries: ST,
            transferCharacteristics: AT,
            matrixCoefficients: DT
          }
        }
        return null
      },
      nT = TT => 2 !== TT.colourPrimaries || 2 !== TT.transferCharacteristics || 2 !== TT.matrixCoefficients,
      vT = TT => {
        const wT = (0, yT.wd)(TT),
          NT = wT.getUint8(9),
          dT = wT.getUint16(10, !0),
          rT = wT.getUint32(12, !0),
          xT = wT.getInt16(16, !0),
          YT = wT.getUint8(18);
        let GT = null;
        return YT && (GT = TT.subarray(19, 21 + NT)), {
          outputChannelCount: NT,
          preSkip: dT,
          inputSampleRate: rT,
          outputGain: xT,
          channelMappingFamily: YT,
          channelMappingTable: GT
        }
      },
      JT = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      OT = TT => {
        const wT = TT[0] >> 3,
          NT = 3 & TT[0];
        let dT;
        return dT = 0 === NT ? 1 : 1 === NT || 2 === NT ? 2 : 63 & TT[1], {
          durationInSamples: JT[wT] * dT
        }
      },
      CT = TT => {
        if (TT.length < 7) throw new Error("Setup header is too short.");
        if (5 !== TT[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...TT.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const wT = TT.length,
          NT = new Uint8Array(wT);
        for (let VT = 0; VT < wT; VT++) NT[VT] = TT[wT - 1 - VT];
        const dT = new VT.e(NT);
        let yT = 0;
        for (; dT.getBitsLeft() > 97;)
          if (1 === dT.readBits(1)) {
            yT = dT.pos;
            break
          } if (0 === yT) throw new Error("Invalid Setup header: framing bit not found.");
        let rT = 0,
          xT = !1,
          YT = 0;
        for (; dT.getBitsLeft() >= 97;) {
          const TT = dT.pos,
            wT = dT.readBits(8),
            NT = dT.readBits(16),
            yT = dT.readBits(16);
          if (wT > 63 || 0 !== NT || 0 !== yT) {
            dT.pos = TT;
            break
          }
          if (dT.skipBits(1), rT++, rT > 64) break;
          dT.clone().readBits(6) + 1 === rT && (xT = !0, YT = rT)
        }
        if (!xT) throw new Error("Invalid Setup header: mode header not found.");
        if (YT > 63) throw new Error(`Unsupported mode count: ${YT}.`);
        const GT = YT;
        dT.pos = 0, dT.skipBits(yT);
        const oT = Array(GT).fill(0);
        for (let VT = GT - 1; VT >= 0; VT--) dT.skipBits(40), oT[VT] = dT.readBits(1);
        return {
          modeBlockflags: oT
        }
      },
      ZT = (TT, wT, NT) => {
        switch (TT) {
          case "avc":
            for (const TT of ((TT, wT) => {
                if (wT.description) {
                  const NT = 3 & (0, yT.yd)(wT.description)[4];
                  return WT(TT, NT + 1)
                }
                return mT(TT)
              })(NT, wT)) {
              const wT = NT[TT.offset],
                dT = BT(wT);
              if (dT >= GT.NON_IDR_SLICE && dT <= GT.SLICE_DPC) return "delta";
              if (dT === GT.IDR) return "key";
              if (dT === GT.SEI && !(0, yT.Cb)()) {
                const wT = NT.subarray(TT.offset, TT.offset + TT.length),
                  dT = FT(wT);
                let rT = 1;
                do {
                  let TT = 0;
                  for (;;) {
                    const wT = dT[rT++];
                    if (void 0 === wT) break;
                    if (TT += wT, wT < 255) break
                  }
                  let wT = 0;
                  for (;;) {
                    const TT = dT[rT++];
                    if (void 0 === TT) break;
                    if (wT += TT, TT < 255) break
                  }
                  if (TT === 6) {
                    const TT = new VT.e(dT);
                    TT.pos = 8 * rT;
                    const wT = (0, yT.Jc)(TT),
                      NT = TT.readBits(1);
                    if (0 === wT && 1 === NT) return "key"
                  }
                  rT += wT
                } while (rT < dT.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const TT of UT(NT, wT)) {
              const wT = lT(NT[TT.offset]);
              if (wT < oT.BLA_W_LP) return "delta";
              if (wT <= oT.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & NT[0]) ? "key" : "delta";
          case "vp9": {
            const TT = new VT.e(NT);
            if (2 !== TT.readBits(2)) return null;
            const wT = TT.readBits(1);
            3 === (TT.readBits(1) << 1) + wT && TT.skipBits(1);
            if (TT.readBits(1)) return null;
            return 0 === TT.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let TT = !1;
            for (const {
                type: wT,
                data: dT
              }
              of aT(NT))
              if (1 === wT) {
                const wT = new VT.e(dT);
                wT.skipBits(4), TT = !!wT.readBits(1)
              } else if (3 === wT || 6 === wT || 7 === wT) {
              if (TT) return "key";
              const wT = new VT.e(dT);
              if (wT.readBits(1)) return null;
              return 0 === wT.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, yT.L)(TT), (0, yT.P)(!1)
        }
      };
    var IT;
    ! function(TT) {
      TT[TT.STREAMINFO = 0] = "STREAMINFO", TT[TT.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", TT[TT.PICTURE = 6] = "PICTURE"
    }(IT || (IT = {}));
    const tT = (TT, wT, NT) => {
        const dT = [TT],
          rT = yT.qd.encode(hT.b);
        let xT = new Uint8Array(4 + rT.length),
          YT = new DataView(xT.buffer);
        YT.setUint32(0, rT.length, !0), xT.set(rT, 4), dT.push(xT);
        const GT = [],
          oT = (TT, wT) => {
            const NT = `${TT}=${wT}`,
              rT = yT.qd.encode(NT);
            xT = new Uint8Array(4 + rT.length), YT = new DataView(xT.buffer), YT.setUint32(0, rT.length, !0), xT.set(rT, 4), dT.push(xT), GT.push(TT)
          };
        for (const {
            key: hT,
            value: FT
          }
          of(0, yT.ec)(wT)) switch (hT) {
          case "title":
            oT("TITLE", FT);
            break;
          case "description":
            oT("DESCRIPTION", FT);
            break;
          case "artist":
            oT("ARTIST", FT);
            break;
          case "album":
            oT("ALBUM", FT);
            break;
          case "albumArtist":
            oT("ALBUMARTIST", FT);
            break;
          case "genre":
            oT("GENRE", FT);
            break;
          case "date":
            oT("DATE", FT.toISOString().slice(0, 10));
            break;
          case "comment":
            oT("COMMENT", FT);
            break;
          case "lyrics":
            oT("LYRICS", FT);
            break;
          case "trackNumber":
            oT("TRACKNUMBER", FT.toString());
            break;
          case "tracksTotal":
            oT("TRACKTOTAL", FT.toString());
            break;
          case "discNumber":
            oT("DISCNUMBER", FT.toString());
            break;
          case "discsTotal":
            oT("DISCTOTAL", FT.toString());
            break;
          case "beatsPerMinute":
            oT("BPM", FT.toString());
            break;
          case "images":
            if (!NT) break;
            for (const TT of FT) {
              const wT = "coverFront" === TT.kind ? 3 : "coverBack" === TT.kind ? 4 : 0,
                NT = new Uint8Array(TT.mimeType.length);
              for (let yT = 0; yT < TT.mimeType.length; yT++) NT[yT] = TT.mimeType.charCodeAt(yT);
              const dT = yT.qd.encode(TT.description ?? ""),
                rT = new Uint8Array(8 + NT.length + 4 + dT.length + 16 + 4 + TT.data.length),
                xT = (0, yT.wd)(rT);
              xT.setUint32(0, wT, !1), xT.setUint32(4, NT.length, !1), rT.set(NT, 8), xT.setUint32(8 + NT.length, dT.length, !1), rT.set(dT, 12 + NT.length), xT.setUint32(28 + NT.length + dT.length, TT.data.length, !1), rT.set(TT.data, 32 + NT.length + dT.length);
              oT("METADATA_BLOCK_PICTURE", (0, yT.R)(rT))
            }
            break;
          case "raw":
            break;
          default:
            (0, yT.L)(hT)
        }
        if (wT.raw)
          for (const yT in wT.raw) {
            const TT = wT.raw[yT] ?? wT.raw[yT.toLowerCase()];
            if ("vendor" !== yT && null != TT && !GT.includes(yT))
              if ("string" === typeof TT) oT(yT, TT);
              else if (Array.isArray(TT)) {
              if (TT.every((TT => "string" === typeof TT)))
                for (const wT of TT) oT(yT, wT)
            }
          }
        const VT = new Uint8Array(4);
        (0, yT.wd)(VT).setUint32(0, GT.length, !0), dT.splice(2, 0, VT);
        const mT = dT.reduce(((TT, wT) => TT + wT.length), 0),
          WT = new Uint8Array(mT);
        let BT = 0;
        for (const yT of dT) WT.set(yT, BT), BT += yT.length;
        return WT
      },
      QT = TT => {
        if (TT.length < 7) return null;
        if (11 !== TT[0] || 119 !== TT[1]) return null;
        const wT = new VT.e(TT);
        wT.skipBits(16), wT.skipBits(16);
        const NT = wT.readBits(2);
        if (3 === NT) return null;
        const dT = wT.readBits(6),
          yT = wT.readBits(5);
        if (yT > 8) return null;
        const rT = wT.readBits(3),
          xT = wT.readBits(3);
        0 !== (1 & xT) && 1 !== xT && wT.skipBits(2), 0 !== (4 & xT) && wT.skipBits(2), 2 === xT && wT.skipBits(2);
        return {
          fscod: NT,
          bsid: yT,
          bsmod: rT,
          acmod: xT,
          lfeon: wT.readBits(1),
          bitRateCode: Math.floor(dT / 2)
        }
      },
      HT = new Uint8Array([5, 4, 65, 67, 45, 51]),
      Tw = new Uint8Array([5, 4, 69, 65, 67, 51]),
      ww = [1, 2, 3, 6],
      Nw = TT => {
        if (TT.length < 6) return null;
        if (11 !== TT[0] || 119 !== TT[1]) return null;
        const wT = new VT.e(TT);
        wT.skipBits(16);
        const NT = wT.readBits(2);
        if (wT.skipBits(3), 0 !== NT && 2 !== NT) return null;
        const dT = wT.readBits(11),
          yT = wT.readBits(2);
        let rT, GT = 0;
        3 === yT ? (GT = wT.readBits(2), rT = 3) : rT = wT.readBits(2);
        const oT = wT.readBits(3),
          hT = wT.readBits(1),
          mT = wT.readBits(5);
        if (mT < 11 || mT > 16) return null;
        const WT = ww[rT];
        let BT;
        BT = yT < 3 ? xT[yT] / 1e3 : YT[GT] / 1e3;
        return {
          dataRate: Math.round((dT + 1) * BT / (16 * WT)),
          substreams: [{
            fscod: yT,
            fscod2: GT,
            bsid: mT,
            bsmod: 0,
            acmod: oT,
            lfeon: hT,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      dw = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      yw = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      rw = [16, 16, 20, 20, 0, 24, 24, 0],
      xw = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      Yw = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      Gw = [32e3, 44100, 48e3, 0],
      ow = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      Vw = [512, 1024, 2048, 4096],
      hw = TT => {
        const wT = mw(TT),
          NT = (0, yT.wd)(TT);
        let dT = wT ? 4 * Math.ceil(wT.frameSize / 4) : 0,
          rT = null;
        for (; dT + 4 <= TT.length && 1683496997 === NT.getUint32(dT);) {
          const wT = Ww(TT.subarray(dT));
          if (!wT) break;
          rT ??= wT, dT += wT.frameSize
        }
        if (wT) return {
          frameSize: rT ? dT : wT.frameSize,
          sampleRate: wT.sampleRate,
          numberOfChannels: wT.numberOfChannels,
          sampleCount: wT.sampleCount,
          channelLayout: wT.channelLayout,
          pcmResolution: wT.pcmResolution,
          bitRate: wT.bitRate,
          core: wT,
          hasExtensions: null !== rT
        };
        if (!rT?.asset) return null;
        const {
          asset: xT
        } = rT;
        return {
          frameSize: dT,
          sampleRate: xT.sampleRate,
          numberOfChannels: xT.numberOfChannels,
          sampleCount: xT.sampleCount,
          channelLayout: xT.channelLayout,
          pcmResolution: xT.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      mw = TT => {
        if (TT.length < 18) return null;
        if (127 !== TT[0] || 254 !== TT[1] || 128 !== TT[2] || 1 !== TT[3]) return null;
        const wT = new VT.e(TT);
        if (wT.skipBits(32), wT.skipBits(1), 31 !== wT.readBits(5)) return null;
        const NT = wT.readBits(1),
          dT = wT.readBits(7) + 1;
        if (dT % 8 !== 0) return null;
        const yT = wT.readBits(14) + 1;
        if (yT < 96) return null;
        const rT = wT.readBits(6);
        if (rT >= xw.length) return null;
        const xT = dw[wT.readBits(4)];
        if (0 === xT) return null;
        const YT = yw[wT.readBits(5)];
        if (0 !== wT.readBits(1)) return null;
        wT.skipBits(4), wT.skipBits(5);
        const GT = wT.readBits(2);
        if (3 === GT) return null;
        wT.skipBits(1), NT && wT.skipBits(16), wT.skipBits(7);
        const oT = rw[wT.readBits(3)];
        if (0 === oT) return null;
        const hT = 0 !== GT;
        return {
          frameSize: yT,
          sampleRate: xT,
          numberOfChannels: xw[rT] + (hT ? 1 : 0),
          sampleCount: 32 * dT,
          channelLayout: Yw[rT] | (hT ? 8 : 0),
          amode: rT,
          lfePresent: hT,
          bitRate: YT,
          pcmResolution: oT
        }
      },
      Ww = TT => {
        if (TT.length < 10) return null;
        if (100 !== TT[0] || 88 !== TT[1] || 32 !== TT[2] || 37 !== TT[3]) return null;
        const wT = new VT.e(TT);
        wT.skipBits(32), wT.skipBits(8);
        const NT = wT.readBits(2),
          dT = wT.readBits(1),
          rT = 8 + 4 * dT,
          xT = 16 + 4 * dT;
        wT.skipBits(rT);
        const YT = wT.readBits(xT) + 1,
          GT = {
            frameSize: YT,
            asset: null
          };
        if (!wT.readBits(1)) return GT;
        const oT = Gw[wT.readBits(2)],
          hT = 512 * (wT.readBits(3) + 1);
        wT.readBits(1) && wT.skipBits(36);
        const mT = wT.readBits(3) + 1,
          WT = wT.readBits(3) + 1,
          BT = [];
        for (let yT = 0; yT < mT; yT++) BT.push(wT.readBits(NT + 1));
        for (const VT of BT) wT.skipBits(8 * (0, yT.Dc)(VT));
        if (wT.readBits(1)) {
          wT.skipBits(2);
          const TT = wT.readBits(2) + 1 << 2,
            NT = wT.readBits(2) + 1;
          wT.skipBits(NT * TT)
        }
        for (let yT = 0; yT < WT; yT++) wT.skipBits(xT);
        wT.skipBits(9), wT.skipBits(3), wT.readBits(1) && wT.skipBits(4), wT.readBits(1) && wT.skipBits(24), wT.readBits(1) && wT.skipBits(8 * (wT.readBits(10) + 1));
        const FT = wT.readBits(5) + 1,
          RT = ow[wT.readBits(4)],
          ST = wT.readBits(8) + 1;
        let AT = 0;
        if (wT.readBits(1) && (ST > 2 && wT.skipBits(1), ST > 6 && wT.skipBits(1), wT.readBits(1))) {
          const TT = wT.readBits(2) + 1 << 2;
          AT = wT.readBits(TT)
        }
        return 0 === oT || wT.getBitsLeft() < 0 ? GT : {
          frameSize: YT,
          asset: {
            sampleRate: RT,
            numberOfChannels: ST,
            sampleCount: Math.round(hT * RT / oT),
            channelLayout: AT,
            pcmResolution: FT
          }
        }
      },
      Bw = TT => {
        const wT = new Uint8Array(20),
          NT = (0, yT.wd)(wT);
        NT.setUint32(0, TT.sampleRate), NT.setUint32(4, TT.bitRate), NT.setUint32(8, TT.bitRate), wT[12] = TT.pcmResolution;
        const dT = TT.core && !TT.hasExtensions ? 1 : 0,
          rT = new VT.e(wT);
        return rT.seekToByte(13), rT.writeBits(2, Math.max(Vw.indexOf(TT.sampleCount), 0)), rT.writeBits(5, dT), rT.writeBits(1, TT.core?.lfePresent ? 1 : 0), rT.writeBits(6, TT.core?.amode ?? 0), rT.writeBits(14, TT.core ? TT.core.frameSize - 1 : 0), rT.writeBits(1, 0), rT.writeBits(3, 0), rT.writeBits(16, TT.channelLayout), rT.writeBits(1, 0), rT.writeBits(1, 0), rT.writeBits(1, 0), rT.writeBits(5, 0), wT
      }
  },
  40979: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => kT,
      C: () => DT,
      F: () => fT,
      J: () => uT,
      N: () => MT,
      R: () => eT,
      U: () => gT,
      W: () => bT,
      X: () => lT,
      Y: () => qT,
      Z: () => zT,
      _: () => jT,
      e: () => GT,
      i: () => VT,
      k: () => YT,
      l: () => XT,
      p: () => xT,
      t: () => oT,
      u: () => rT,
      x: () => mT
    });
    var dT = NT(40986),
      yT = NT(40946);
    const rT = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      xT = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      YT = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      GT = [...YT, ...xT],
      oT = ["webvtt"],
      VT = [{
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
      hT = [{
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
      mT = [{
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
      WT = [{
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
      BT = ".01.01.01.01.00",
      FT = ".0.110.01.01.01.0",
      RT = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      ST = ["dtsc", "dtsh", "dtsl", "dtse"],
      AT = [{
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
      DT = (TT, wT, NT, dT, rT) => {
        if ("avc" === TT) {
          const TT = 100,
            rT = Math.ceil(wT / 16) * Math.ceil(NT / 16),
            xT = VT.find((TT => rT <= TT.maxMacroblocks && dT <= TT.maxBitrate)) ?? (0, yT.hc)(VT),
            YT = xT ? xT.level : 0;
          return `avc1.${TT.toString(16).padStart(2,"0")}${"00"}${YT.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === TT) {
          const TT = "",
            rT = 1,
            xT = "6",
            YT = wT * NT,
            GT = hT.find((TT => YT <= TT.maxPictureSize && dT <= TT.maxBitrate)) ?? (0, yT.hc)(hT),
            oT = "B0";
          return `hev1.${TT}${rT}.${xT}.${GT.tier}${GT.level}.${oT}`
        }
        if ("vp8" === TT) return "vp8";
        if ("vp9" === TT) {
          const TT = wT * NT,
            rT = "08";
          return `vp09.${"00"}.${(mT.find((wT=>TT<=wT.maxPictureSize&&dT<=wT.maxBitrate))??(0,yT.hc)(mT)).level.toString().padStart(2,"0")}.${rT}`
        }
        if ("av1" === TT) {
          const TT = 0,
            rT = wT * NT,
            xT = WT.find((TT => rT <= TT.maxPictureSize && dT <= TT.maxBitrate)) ?? (0, yT.hc)(WT),
            YT = "08";
          return `av01.${TT}.${xT.level.toString().padStart(2,"0")}${xT.tier}.${YT}`
        }
        if ("prores" === TT) {
          const TT = 2073600,
            yT = Math.pow(wT * NT / TT, .95),
            xT = AT.filter((TT => TT.alpha === rT));
          let YT = xT[0].fourCc,
            GT = 1 / 0;
          for (const {
              fourCc: wT,
              bitrate: NT
            }
            of xT) {
            const TT = Math.abs(NT * yT - dT);
            TT < GT && (GT = TT, YT = wT)
          }
          return YT
        }
        throw (0, yT.L)(TT), new TypeError(`Unhandled codec '${String(TT)}'.`)
      },
      MT = TT => {
        const wT = TT.split(".");
        return [1, 1, Number(wT[1]), 2, 1, Number(wT[2]), 3, 1, Number(wT[3]), 4, 1, wT[4] ? Number(wT[4]) : 1]
      },
      uT = TT => {
        const wT = TT.split("."),
          NT = Number(wT[1]),
          dT = wT[2],
          yT = (NT << 5) + Number(dT.slice(0, -1)),
          rT = "H" === dT.slice(-1) ? 1 : 0,
          xT = Number(wT[3]);
        return [129, yT, (rT << 7) + ((8 === xT ? 0 : 1) << 6) + ((12 === xT ? 1 : 0) << 5) + ((wT[4] ? Number(wT[4]) : 0) << 4) + ((wT[5] ? Number(wT[5][0]) : 1) << 3) + ((wT[5] ? Number(wT[5][1]) : 1) << 2) + (wT[5] ? Number(wT[5][2]) : 0), 0]
      },
      fT = TT => {
        const {
          codec: wT,
          codecDescription: NT,
          colorSpace: rT,
          avcCodecInfo: xT,
          hevcCodecInfo: YT,
          vp9CodecInfo: GT,
          av1CodecInfo: oT,
          proresFormat: VT
        } = TT;
        if ("avc" === wT) {
          if ((0, yT.P)(null !== TT.avcType), xT) {
            const wT = new Uint8Array([xT.avcProfileIndication, xT.profileCompatibility, xT.avcLevelIndication]);
            return `avc${TT.avcType}.${(0,yT.V)(wT)}`
          }
          if (!NT || NT.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${TT.avcType}.${(0,yT.V)(NT.subarray(1,4))}`
        }
        if ("hevc" === wT) {
          let TT, wT, dT, rT, xT, GT;
          if (YT) TT = YT.generalProfileSpace, wT = YT.generalProfileIdc, dT = (0, yT.Pc)(YT.generalProfileCompatibilityFlags), rT = YT.generalTierFlag, xT = YT.generalLevelIdc, GT = [...YT.generalConstraintIndicatorFlags];
          else {
            if (!NT || NT.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const YT = (0, yT.wd)(NT),
              oT = YT.getUint8(1);
            TT = oT >> 6 & 3, wT = 31 & oT, dT = (0, yT.Pc)(YT.getUint32(2)), rT = oT >> 5 & 1, xT = YT.getUint8(12), GT = [];
            for (let TT = 0; TT < 6; TT++) GT.push(YT.getUint8(6 + TT))
          }
          let oT = "hev1.";
          for (oT += ["", "A", "B", "C"][TT] + wT, oT += ".", oT += dT.toString(16).toUpperCase(), oT += ".", oT += 0 === rT ? "L" : "H", oT += xT; GT.length > 0 && 0 === GT[GT.length - 1];) GT.pop();
          return GT.length > 0 && (oT += ".", oT += GT.map((TT => TT.toString(16).toUpperCase())).join(".")), oT
        }
        if ("vp8" === wT) return "vp8";
        if ("vp9" === wT) {
          if (!GT) {
            const wT = TT.width * TT.height;
            let NT = (0, yT.hc)(mT).level;
            for (const TT of mT)
              if (wT <= TT.maxPictureSize) {
                NT = TT.level;
                break
              } return `vp09.00.${NT.toString().padStart(2,"0")}.08`
          }
          let wT = `vp09.${GT.profile.toString().padStart(2,"0")}.${GT.level.toString().padStart(2,"0")}.${GT.bitDepth.toString().padStart(2,"0")}.${GT.chromaSubsampling.toString().padStart(2,"0")}`;
          return wT += `.${GT.colourPrimaries.toString().padStart(2,"0")}.${GT.transferCharacteristics.toString().padStart(2,"0")}.${GT.matrixCoefficients.toString().padStart(2,"0")}.${GT.videoFullRangeFlag.toString().padStart(2,"0")}`, wT.endsWith(BT) && (wT = wT.slice(0, -15)), wT
        }
        if ("av1" === wT) {
          if (!oT) {
            const wT = TT.width * TT.height;
            let NT = (0, yT.hc)(mT).level;
            for (const TT of mT)
              if (wT <= TT.maxPictureSize) {
                NT = TT.level;
                break
              } return `av01.0.${NT.toString().padStart(2,"0")}M.08`
          }
          const wT = oT.profile,
            NT = oT.level.toString().padStart(2, "0"),
            xT = oT.tier ? "H" : "M",
            YT = oT.bitDepth.toString().padStart(2, "0"),
            GT = oT.monochrome ? "1" : "0",
            VT = 100 * oT.chromaSubsamplingX + 10 * oT.chromaSubsamplingY + 1 * (oT.chromaSubsamplingX && oT.chromaSubsamplingY ? oT.chromaSamplePosition : 0);
          let hT, WT, BT, RT;
          (0, dT.s)(oT) ? (hT = oT.colourPrimaries, WT = oT.transferCharacteristics, BT = oT.matrixCoefficients, RT = oT.videoFullRangeFlag) : (hT = rT?.primaries ? yT.f[rT.primaries] : 1, WT = rT?.transfer ? yT.z[rT.transfer] : 1, BT = rT?.matrix ? yT.p[rT.matrix] : 1, RT = rT?.fullRange ? 1 : 0);
          let ST = `av01.${wT}.${NT}${xT}.${YT}`;
          return ST += `.${GT}.${VT.toString().padStart(3,"0")}`, ST += `.${hT.toString().padStart(2,"0")}`, ST += `.${WT.toString().padStart(2,"0")}`, ST += `.${BT.toString().padStart(2,"0")}`, ST += `.${RT}`, ST.endsWith(FT) && (ST = ST.slice(0, -17)), ST
        }
        if ("prores" === wT) return VT ?? "apch";
        throw null !== wT && (0, yT.L)(wT), new TypeError(`Unhandled codec '${wT}'.`)
      },
      kT = (TT, wT, NT) => {
        if ("aac" === TT) return wT >= 2 && NT <= 24e3 ? "mp4a.40.29" : NT <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === TT) return "mp3";
        if ("opus" === TT) return "opus";
        if ("vorbis" === TT) return "vorbis";
        if ("flac" === TT) return "flac";
        if ("ac3" === TT) return "ac-3";
        if ("eac3" === TT) return "ec-3";
        if ("dts" === TT) return "dtsc";
        if (xT.includes(TT)) return TT;
        throw new TypeError(`Unhandled codec '${TT}'.`)
      },
      XT = 48e3,
      UT = /^pcm-([usf])(\d+)(be)?$/,
      lT = TT => {
        if ((0, yT.P)(xT.includes(TT)), "ulaw" === TT) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === TT) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const wT = UT.exec(TT);
        let NT;
        (0, yT.P)(wT), NT = "u" === wT[1] ? "unsigned" : "s" === wT[1] ? "signed" : "float";
        return {
          dataType: NT,
          sampleSize: Number(wT[2]) / 8,
          littleEndian: "be" !== wT[3],
          silentValue: "pcm-u8" === TT ? 128 : 0
        }
      },
      bT = TT => TT.startsWith("avc1") || TT.startsWith("avc3") ? "avc" : TT.startsWith("hev1") || TT.startsWith("hvc1") ? "hevc" : "vp8" === TT ? "vp8" : TT.startsWith("vp09") ? "vp9" : TT.startsWith("av01") ? "av1" : RT.includes(TT) ? "prores" : "mp3" === TT || "mp4a.69" === TT || "mp4a.6B" === TT || "mp4a.6b" === TT || "mp4a.40.34" === TT ? "mp3" : TT.startsWith("mp4a.40.") || "mp4a.67" === TT ? "aac" : "opus" === TT || "Opus" === TT ? "opus" : "vorbis" === TT ? "vorbis" : "flac" === TT ? "flac" : "ac-3" === TT || "ac3" === TT ? "ac3" : "ec-3" === TT || "eac3" === TT ? "eac3" : ST.includes(TT) ? "dts" : "ulaw" === TT ? "ulaw" : "alaw" === TT ? "alaw" : UT.test(TT) ? TT : "webvtt" === TT ? "webvtt" : null,
      gT = TT => "avc" === TT ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === TT ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      eT = TT => "aac" === TT ? {
        aac: {
          format: "aac"
        }
      } : "opus" === TT ? {
        opus: {
          format: "opus"
        }
      } : {},
      LT = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...RT],
      ET = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      iT = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      cT = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      KT = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      jT = (TT, wT) => {
        if (!TT) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof TT) throw new TypeError("Video chunk metadata must be an object.");
        if (!TT.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof TT.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof TT.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!LT.some((wT => TT.decoderConfig.codec.startsWith(wT)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(TT.decoderConfig.codedWidth) || TT.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(TT.decoderConfig.codedHeight) || TT.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== TT.decoderConfig.displayAspectWidth && (!Number.isInteger(TT.decoderConfig.displayAspectWidth) || TT.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== TT.decoderConfig.displayAspectHeight && (!Number.isInteger(TT.decoderConfig.displayAspectHeight) || TT.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== TT.decoderConfig.displayAspectWidth !== (void 0 !== TT.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== TT.decoderConfig.description && !(0, yT.yb)(TT.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== TT.decoderConfig.colorSpace) {
          const {
            colorSpace: wT
          } = TT.decoderConfig;
          if ("object" !== typeof wT) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const NT = Object.keys(yT.f);
          if (null != wT.primaries && !NT.includes(wT.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${NT.join(", ")}.`);
          const dT = Object.keys(yT.z);
          if (null != wT.transfer && !dT.includes(wT.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${dT.join(", ")}.`);
          const rT = Object.keys(yT.p);
          if (null != wT.matrix && !rT.includes(wT.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${rT.join(", ")}.`);
          if (null != wT.fullRange && "boolean" !== typeof wT.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (TT.decoderConfig.codec.startsWith("avc1") || TT.decoderConfig.codec.startsWith("avc3")) {
          if (!ET.test(TT.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (TT.decoderConfig.codec.startsWith("hev1") || TT.decoderConfig.codec.startsWith("hvc1")) {
          if (!iT.test(TT.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (TT.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== TT.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (TT.decoderConfig.codec.startsWith("vp09")) {
          if (!cT.test(TT.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (TT.decoderConfig.codec.startsWith("av01")) {
          if (!KT.test(TT.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (RT.some((wT => TT.decoderConfig.codec.startsWith(wT))) && !RT.some((wT => TT.decoderConfig.codec === wT))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${RT.join(", ")}.`);
        if (null !== wT && bT(TT.decoderConfig.codec) !== wT) throw new TypeError(`Video chunk metadata decoder configuration codec string '${TT.decoderConfig.codec}' does not fit to the track codec '${wT}'.`)
      },
      PT = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      qT = (TT, wT) => {
        if (!TT) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof TT) throw new TypeError("Audio chunk metadata must be an object.");
        if (!TT.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof TT.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof TT.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!PT.some((wT => TT.decoderConfig.codec.startsWith(wT)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(TT.decoderConfig.sampleRate) || TT.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(TT.decoderConfig.numberOfChannels) || TT.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== TT.decoderConfig.description && !(0, yT.yb)(TT.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (TT.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== TT.decoderConfig.codec && "mp4a.6B" !== TT.decoderConfig.codec && "mp4a.6b" !== TT.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(TT.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (TT.decoderConfig.codec.startsWith("mp3") || TT.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== TT.decoderConfig.codec && "mp4a.69" !== TT.decoderConfig.codec && "mp4a.6B" !== TT.decoderConfig.codec && "mp4a.6b" !== TT.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (TT.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== TT.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (TT.decoderConfig.description && TT.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (TT.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== TT.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!TT.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (TT.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== TT.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const wT = 42;
          if (!TT.decoderConfig.description || TT.decoderConfig.description.byteLength < wT) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (TT.decoderConfig.codec.startsWith("ac-3") || TT.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== TT.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (TT.decoderConfig.codec.startsWith("ec-3") || TT.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== TT.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (TT.decoderConfig.codec.startsWith("dts")) {
          if (!ST.includes(TT.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${ST.join(", ")}.`)
        } else if ((TT.decoderConfig.codec.startsWith("pcm") || TT.decoderConfig.codec.startsWith("ulaw") || TT.decoderConfig.codec.startsWith("alaw")) && !xT.includes(TT.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${xT.join(", ")}).`);
        if (null !== wT && bT(TT.decoderConfig.codec) !== wT) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${TT.decoderConfig.codec}' does not fit to the track codec '${wT}'.`)
      },
      zT = TT => {
        if (!TT) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof TT) throw new TypeError("Subtitle metadata must be an object.");
        if (!TT.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof TT.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof TT.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  41030: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => mT,
      e: () => hT,
      g: () => ST,
      h: () => GT,
      k: () => AT,
      m: () => oT,
      o: () => xT
    });
    var dT = NT(40979),
      yT = NT(40946),
      rT = NT(41032);
    new Map, new Map;
    const xT = TT => {
        if (!TT || "object" !== typeof TT) throw new TypeError("Encoding config must be an object.");
        if (!dT.u.includes(TT.codec)) throw new TypeError(`Invalid video codec '${TT.codec}'. Must be one of: ${dT.u.join(", ")}.`);
        const wT = TT.bitrate;
        if (void 0 === TT.quality && void 0 === wT) throw new TypeError("config.quality must be provided.");
        if (void 0 !== TT.quality && void 0 !== wT) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== TT.quality && !(TT.quality instanceof mT)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== wT && !(wT instanceof mT) && (!Number.isInteger(wT) || wT <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== TT.keyFrameInterval && (!Number.isFinite(TT.keyFrameInterval) || TT.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== TT.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(TT.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== TT.transform) {
          if ("object" !== typeof TT.transform || !TT.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== TT.transform.width && (!Number.isInteger(TT.transform.width) || TT.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== TT.transform.height && (!Number.isInteger(TT.transform.height) || TT.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== TT.transform.fit && !["fill", "contain", "cover"].includes(TT.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== TT.transform.width && void 0 !== TT.transform.height && void 0 === TT.transform.fit && !["fill", "contain", "cover"].includes(TT.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== TT.transform.fit && ["fill", "contain", "cover"].includes(TT.sizeChangeBehavior) && TT.transform.fit !== TT.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== TT.transform.rotate && ![0, 90, 180, 270].includes(TT.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== TT.transform.flip && "boolean" !== typeof TT.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== TT.transform.crop && (0, rT.k)(TT.transform.crop, "config.transform."), void 0 !== TT.transform.process && "function" !== typeof TT.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== TT.transform.frameRate && (!Number.isFinite(TT.transform.frameRate) || TT.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== TT.transform.force && "boolean" !== typeof TT.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== TT.onEncodedPacket && "function" !== typeof TT.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== TT.onEncoderConfig && "function" !== typeof TT.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== TT.onEncodedSample && "function" !== typeof TT.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        YT(TT.codec, TT)
      },
      YT = (TT, wT) => {
        if (!wT || "object" !== typeof wT) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== wT.alpha && !["discard", "keep"].includes(wT.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const NT = wT.bitrateMode;
        if (void 0 !== NT && !["constant", "variable"].includes(NT)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== wT.latencyMode && !["quality", "realtime"].includes(wT.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== wT.fullCodecString && "string" !== typeof wT.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== wT.fullCodecString && (0, dT.W)(wT.fullCodecString) !== TT) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${TT}).`);
        if (void 0 !== wT.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(wT.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== wT.scalabilityMode && "string" !== typeof wT.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== wT.contentHint && "string" !== typeof wT.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      GT = TT => {
        const wT = TT.bitrateMode,
          NT = TT.quality._toVideoRateControl(TT.codec, TT.width, TT.height, wT),
          rT = (wT, NT, yT) => ({
            codec: TT.fullCodecString ?? (0, dT.C)(TT.codec, TT.width, TT.height, yT, "keep" === TT.alpha),
            width: TT.width,
            height: TT.height,
            displayWidth: TT.squarePixelWidth,
            displayHeight: TT.squarePixelHeight,
            bitrate: wT,
            bitrateMode: NT,
            alpha: TT.alpha ?? "discard",
            framerate: TT.framerate,
            latencyMode: TT.latencyMode,
            hardwareAcceleration: TT.hardwareAcceleration,
            scalabilityMode: TT.scalabilityMode,
            contentHint: TT.contentHint,
            ...(0, dT.U)(TT.codec)
          }),
          xT = [];
        return null !== NT.quantizer && xT.push({
          config: rT(void 0, "quantizer", NT.bitrate),
          quantizer: NT.quantizer
        }), "quantizer" !== NT.bitrateMode && xT.push({
          config: rT(NT.bitrate, NT.bitrateMode, NT.bitrate),
          quantizer: null
        }), (0, yT.P)(xT.length > 0), xT
      },
      oT = TT => {
        if (!TT || "object" !== typeof TT) throw new TypeError("Encoding config must be an object.");
        if (!dT.e.includes(TT.codec)) throw new TypeError(`Invalid audio codec '${TT.codec}'. Must be one of: ${dT.e.join(", ")}.`);
        const wT = TT.bitrate;
        if (void 0 === TT.quality && void 0 === wT && !dT.p.includes(TT.codec) && "flac" !== TT.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== TT.quality && void 0 !== wT) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== TT.quality && !(TT.quality instanceof mT)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== wT && !(wT instanceof mT) && (!Number.isInteger(wT) || wT <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== TT.transform) {
          if ("object" !== typeof TT.transform || !TT.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== TT.transform.numberOfChannels && (!Number.isInteger(TT.transform.numberOfChannels) || TT.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== TT.transform.sampleRate && (!Number.isInteger(TT.transform.sampleRate) || TT.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== TT.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(TT.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== TT.transform.process && "function" !== typeof TT.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== TT.onEncodedPacket && "function" !== typeof TT.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== TT.onEncoderConfig && "function" !== typeof TT.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== TT.onEncodedSample && "function" !== typeof TT.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        VT(TT.codec, TT)
      },
      VT = (TT, wT) => {
        if (!wT || "object" !== typeof wT) throw new TypeError("Encoding options must be an object.");
        const NT = wT.bitrateMode;
        if (void 0 !== NT && !["constant", "variable"].includes(NT)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== wT.fullCodecString && "string" !== typeof wT.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== wT.fullCodecString && (0, dT.W)(wT.fullCodecString) !== TT) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${TT}).`)
      },
      hT = TT => {
        const wT = TT.bitrateMode;
        return {
          codec: TT.fullCodecString ?? (0, dT.A)(TT.codec, TT.numberOfChannels, TT.sampleRate),
          numberOfChannels: TT.numberOfChannels,
          sampleRate: TT.sampleRate,
          bitrate: TT.quality?._toAudioBitrate(TT.codec),
          bitrateMode: TT.quality?._bitrateMode ?? wT,
          ...(0, dT.R)(TT.codec)
        }
      };
    class mT {
      constructor(TT) {
        if ("number" !== typeof TT && "string" !== typeof TT || (TT = {
            quality: TT
          }), !TT || "object" !== typeof TT) throw new TypeError("options must be an object.");
        if (void 0 !== TT.bitrateMode && !["constant", "variable"].includes(TT.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in TT) {
          if ("string" === typeof TT.quality ? !(TT.quality in WT) : "number" !== typeof TT.quality || Number.isNaN(TT.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== TT.preferBitrate && "boolean" !== typeof TT.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in TT || "quantizer" in TT) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof TT.quality ? WT[TT.quality] : TT.quality, this._preferBitrate = TT.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== TT.bitrate && (!Number.isInteger(TT.bitrate) || TT.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== TT.quantizer && (!Number.isInteger(TT.quantizer) || TT.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === TT.bitrate && void 0 === TT.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in TT) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = TT.bitrate, this._quantizer = TT.quantizer
        }
        this._bitrateMode = TT.bitrateMode
      }
      _toVideoRateControl(TT, wT, NT, dT) {
        const rT = BT[TT];
        let xT, YT = null,
          GT = this._bitrateMode ?? dT ?? "variable";
        if (void 0 !== this._quantizer) {
          if (rT)
            if (this._quantizer < rT.min || this._quantizer > rT.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${TT}'; must be between ${rT.min} and ${rT.max}.`)
            } else YT = this._quantizer, void 0 === this._bitrate && (GT = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${TT}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && rT && !this._preferBitrate && ((0, yT.P)(void 0 !== this._quality), YT = (0, yT._)(Math.round((0, yT.kc)(rT.worst, rT.best, this._quality)), rT.min, rT.max));
        if (void 0 !== this._bitrate) xT = this._bitrate;
        else {
          let dT = this._quality;
          void 0 === dT && ((0, yT.P)(null !== YT && rT), dT = (0, yT._)((YT - rT.worst) / (rT.best - rT.worst), 0, 1)), xT = RT(TT, wT, NT, FT(dT))
        }
        return {
          quantizer: YT,
          bitrate: xT,
          bitrateMode: GT
        }
      }
      _toVideoBitrate(TT, wT, NT) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, yT.P)(void 0 !== this._quality), RT(TT, wT, NT, FT(this._quality)))
      }
      _toAudioBitrate(TT) {
        if (dT.p.includes(TT) || "flac" === TT) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const wT = FT(this._quality),
          NT = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [TT];
        if (!NT) throw new Error(`Unhandled codec: ${TT}`);
        let yT = NT * wT;
        if ("aac" === TT) {
          yT = [96e3, 128e3, 16e4, 192e3].reduce(((TT, wT) => Math.abs(wT - yT) < Math.abs(TT - yT) ? wT : TT))
        } else if ("opus" === TT || "vorbis" === TT) yT = Math.max(6e3, yT);
        else if ("mp3" === TT) {
          yT = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((TT, wT) => Math.abs(wT - yT) < Math.abs(TT - yT) ? wT : TT))
        }
        return 1e3 * Math.round(yT / 1e3)
      }
    }
    const WT = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      BT = {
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
      FT = TT => .3 * Math.exp(2.5538 * TT),
      RT = (TT, wT, NT, dT) => {
        const yT = wT * NT,
          rT = 3e6,
          xT = rT * Math.pow(yT / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [TT] * dT;
        return 1e3 * Math.ceil(xT / 1e3)
      },
      ST = (TT, wT) => "avc" === TT ? {
        avc: {
          quantizer: wT
        }
      } : "hevc" === TT ? {
        hevc: {
          quantizer: wT
        }
      } : "vp9" === TT ? {
        vp9: {
          quantizer: wT
        }
      } : "av1" === TT ? {
        av1: {
          quantizer: wT
        }
      } : void(0, yT.P)(!1),
      AT = (TT, wT) => void 0 !== TT ? TT : void 0 !== wT ? wT instanceof mT ? wT : new mT({
        bitrate: wT
      }) : void 0
  },
  40989: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT
    });
    var dT, yT = NT(40946);
    ! function(TT) {
      TT[TT.Silent = 0] = "Silent", TT[TT.Errors = 1] = "Errors", TT[TT.Warnings = 2] = "Warnings", TT[TT.Info = 3] = "Info"
    }(dT || (dT = {}));
    class rT {
      constructor() {}
      static get level() {
        return rT._level
      }
      static set level(TT) {
        if (TT !== dT.Silent && TT !== dT.Errors && TT !== dT.Warnings && TT !== dT.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        rT._level = TT
      }
      static get _emitter() {
        return rT._emitterInstance ??= new yT.j
      }
      static on(TT, wT, NT) {
        return rT._emitter.on(TT, wT, NT)
      }
      static _error() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        rT._emitter._emit("error", wT), rT._level >= dT.Errors && console.error(...wT)
      }
      static _warn() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        rT._emitter._emit("warn", wT), rT._level >= dT.Warnings && console.warn(...wT)
      }
      static _info() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        rT._emitter._emit("info", wT), rT._level >= dT.Info && console.info(...wT)
      }
    }
    rT._level = dT.Info, rT._emitterInstance = null
  },
  41040: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => oT,
      g: () => VT,
      k: () => GT,
      m: () => hT,
      n: () => xT
    });
    NT(40963);
    var dT = NT(40979);
    NT(40946), NT(41002);
    var yT = NT(41021);
    NT(41032), NT(41030);
    NT(40986), NT(40989), "function" === typeof SuppressedError && SuppressedError;
    class rT {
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
      async _flushAndClose(TT) {}
      close() {
        if (this._closingPromise) return;
        const TT = this._connectedTrack;
        if (!TT) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === TT.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== TT.output.state && "finalized" !== TT.output.state && TT.output._muxer.onTrackClose(TT)
        })()
      }
      async _flushOrWaitForOngoingClose(TT) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(TT), this._closed = !0
        })()
      }
    }
    class xT extends rT {
      constructor(TT) {
        if (super(), !dT.u.includes(TT)) throw new TypeError(`Invalid video codec '${TT}'. Must be one of: ${dT.u.join(", ")}.`);
        this._codec = TT
      }
    }
    const YT = (TT, wT) => {
      if (TT.metadata.hasOnlyKeyPackets && "key" !== wT.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class GT extends xT {
      constructor(TT) {
        super(TT)
      }
      add(TT, wT) {
        if (!(TT instanceof yT.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (TT.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== wT && (!wT || "object" !== typeof wT)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), YT(this._connectedTrack, TT), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, TT, wT)
      }
    }
    class oT extends rT {
      constructor(TT) {
        if (super(), !dT.e.includes(TT)) throw new TypeError(`Invalid audio codec '${TT}'. Must be one of: ${dT.e.join(", ")}.`);
        this._codec = TT
      }
    }
    class VT extends oT {
      constructor(TT) {
        super(TT)
      }
      add(TT, wT) {
        if (!(TT instanceof yT.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (TT.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== wT && (!wT || "object" !== typeof wT)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, TT, wT)
      }
    }
    class hT extends rT {
      constructor(TT) {
        if (super(), !dT.t.includes(TT)) throw new TypeError(`Invalid subtitle codec '${TT}'. Must be one of: ${dT.t.join(", ")}.`);
        this._codec = TT
      }
    }
  },
  40953: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      c: () => GT,
      e: () => yT,
      h: () => YT,
      k: () => xT,
      l: () => oT
    });
    var dT = NT(40946);
    class yT {
      constructor(TT, wT) {
        if (this.data = TT, this.mimeType = wT, !(TT instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof wT) throw new TypeError("mimeType must be a string.")
      }
    }
    class rT {
      constructor(TT, wT, NT, dT) {
        if (this.data = TT, this.mimeType = wT, this.name = NT, this.description = dT, !(TT instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== wT && "string" !== typeof wT) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== NT && "string" !== typeof NT) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== dT && "string" !== typeof dT) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const xT = TT => {
        if (!TT || "object" !== typeof TT) throw new TypeError("tags must be an object.");
        if (void 0 !== TT.title && "string" !== typeof TT.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== TT.description && "string" !== typeof TT.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== TT.artist && "string" !== typeof TT.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== TT.album && "string" !== typeof TT.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== TT.albumArtist && "string" !== typeof TT.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== TT.trackNumber && (!Number.isInteger(TT.trackNumber) || TT.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== TT.tracksTotal && (!Number.isInteger(TT.tracksTotal) || TT.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== TT.discNumber && (!Number.isInteger(TT.discNumber) || TT.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== TT.discsTotal && (!Number.isInteger(TT.discsTotal) || TT.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== TT.genre && "string" !== typeof TT.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== TT.date && (!(TT.date instanceof Date) || Number.isNaN(TT.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== TT.beatsPerMinute && (!Number.isInteger(TT.beatsPerMinute) || TT.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== TT.lyrics && "string" !== typeof TT.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== TT.images) {
          if (!Array.isArray(TT.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const wT of TT.images) {
            if (!wT || "object" !== typeof wT) throw new TypeError("Each image in tags.images must be an object.");
            if (!(wT.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof wT.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(wT.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== TT.comment && "string" !== typeof TT.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== TT.raw) {
          if (!TT.raw || "object" !== typeof TT.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const wT of Object.values(TT.raw))
            if (null !== wT && "string" !== typeof wT && (!Array.isArray(wT) || !wT.every((TT => "string" === typeof TT))) && !(wT instanceof Uint8Array) && !(wT instanceof yT) && !(wT instanceof rT) && !(0, dT.Ub)(wT)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      YT = TT => void 0 === TT.title && void 0 === TT.description && void 0 === TT.artist && void 0 === TT.album && void 0 === TT.albumArtist && void 0 === TT.trackNumber && void 0 === TT.tracksTotal && void 0 === TT.discNumber && void 0 === TT.discsTotal && void 0 === TT.genre && void 0 === TT.beatsPerMinute && void 0 === TT.date && void 0 === TT.lyrics && (!TT.images || 0 === TT.images.length) && void 0 === TT.comment && (void 0 === TT.raw || 0 === Object.keys(TT.raw).length),
      GT = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      oT = TT => {
        if (!TT || "object" !== typeof TT) throw new TypeError("disposition must be an object.");
        if (void 0 !== TT.default && "boolean" !== typeof TT.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== TT.primary && "boolean" !== typeof TT.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== TT.forced && "boolean" !== typeof TT.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== TT.original && "boolean" !== typeof TT.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== TT.commentary && "boolean" !== typeof TT.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== TT.hearingImpaired && "boolean" !== typeof TT.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== TT.visuallyImpaired && "boolean" !== typeof TT.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  40946: (TT, wT, NT) => {
    function dT(TT) {
      if (!TT) throw new Error("Assertion failed.")
    }
    NT.d(wT, {
      $b: () => Gw,
      $c: () => WT,
      C: () => UT,
      Cb: () => mw,
      Cd: () => gw,
      Dc: () => ww,
      Dd: () => sw,
      F: () => IT,
      G: () => lw,
      Gb: () => Bw,
      Gc: () => zT,
      Gd: () => uT,
      Ib: () => Vw,
      J: () => Uw,
      Jc: () => DT,
      L: () => aT,
      Mb: () => dw,
      Mc: () => MT,
      Nb: () => gT,
      Ob: () => AT,
      P: () => dT,
      Pc: () => PT,
      Q: () => qT,
      Qb: () => kw,
      R: () => Mw,
      Tc: () => hT,
      Ub: () => nw,
      V: () => jT,
      Xb: () => Rw,
      Xc: () => QT,
      Yb: () => ST,
      Z: () => GT,
      Zc: () => tT,
      _: () => OT,
      bb: () => zw,
      cb: () => Sw,
      cc: () => Xw,
      dd: () => qw,
      e: () => KT,
      ec: () => Aw,
      f: () => eT,
      fb: () => iT,
      g: () => xw,
      hc: () => RT,
      hd: () => vT,
      j: () => pw,
      jb: () => FT,
      kb: () => rw,
      kc: () => CT,
      l: () => YT,
      lb: () => oT,
      ld: () => JT,
      md: () => nT,
      nd: () => bw,
      oc: () => Ww,
      p: () => ET,
      pb: () => sT,
      pd: () => lT,
      qd: () => bT,
      sb: () => HT,
      sc: () => ZT,
      t: () => rT,
      tb: () => pT,
      tc: () => BT,
      ud: () => aw,
      vb: () => Tw,
      vc: () => xT,
      w: () => yw,
      wb: () => Dw,
      wd: () => kT,
      yb: () => cT,
      yd: () => fT,
      z: () => LT,
      zc: () => fw,
      zd: () => uw
    });
    const yT = Math.PI / 180,
      rT = 180 / Math.PI,
      xT = TT => {
        const wT = (TT % 360 + 360) % 360;
        if (0 === wT || 90 === wT || 180 === wT || 270 === wT) return wT;
        throw new Error(`Invalid rotation ${TT}.`)
      },
      YT = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      GT = (TT, wT, NT) => {
        const [dT, yT, , rT, xT] = TT, YT = Math.abs(dT) * wT + Math.abs(rT) * NT, GT = Math.abs(yT) * wT + Math.abs(xT) * NT;
        return BT(BT(mT(-wT / 2, -NT / 2), TT), mT(YT / 2, GT / 2))
      },
      oT = TT => {
        const [wT, NT] = TT, dT = Math.atan2(NT, VT(TT) ? -wT : wT);
        return xT(tT(dT * rT, 90))
      },
      VT = TT => {
        const [wT, NT, , dT, yT] = TT;
        return wT * yT - NT * dT < 0
      },
      hT = TT => {
        const wT = TT * yT,
          NT = Math.round(Math.cos(wT)),
          dT = Math.round(Math.sin(wT));
        return [NT, dT, 0, -dT, NT, 0, 0, 0, 1]
      },
      mT = (TT, wT) => [1, 0, 0, 0, 1, 0, TT, wT, 1],
      WT = (TT, wT) => [TT, 0, 0, 0, wT, 0, 0, 0, 1],
      BT = (TT, wT) => {
        const NT = new Array(9);
        for (let dT = 0; dT < 3; dT++)
          for (let yT = 0; yT < 3; yT++) NT[3 * dT + yT] = TT[3 * dT] * wT[yT] + TT[3 * dT + 1] * wT[3 + yT] + TT[3 * dT + 2] * wT[6 + yT];
        return NT
      },
      FT = (TT, wT, NT, dT) => ({
        rotation: xT(TT + (wT ? -NT : NT)),
        flip: wT !== dT
      }),
      RT = TT => TT && TT[TT.length - 1],
      ST = TT => TT >= 0 && TT < 2 ** 32,
      AT = TT => TT >= -(2 ** 31) && TT < 2 ** 31,
      DT = TT => {
        let wT = 0;
        for (; 0 === TT.readBits(1) && wT < 32;) wT++;
        if (wT >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << wT) - 1 + TT.readBits(wT)
      },
      MT = TT => {
        const wT = DT(TT);
        return 0 === (1 & wT) ? -(wT >> 1) : wT + 1 >> 1
      },
      uT = (TT, wT, NT, dT) => {
        for (let yT = wT; yT < NT; yT++) {
          const wT = Math.floor(yT / 8);
          let rT = TT[wT];
          const xT = 7 - (7 & yT);
          rT &= ~(1 << xT), rT |= (dT & 1 << NT - yT - 1) >> NT - yT - 1 << xT, TT[wT] = rT
        }
      },
      fT = TT => TT.constructor === Uint8Array ? TT : ArrayBuffer.isView(TT) ? new Uint8Array(TT.buffer, TT.byteOffset, TT.byteLength) : new Uint8Array(TT),
      kT = TT => TT.constructor === DataView ? TT : ArrayBuffer.isView(TT) ? new DataView(TT.buffer, TT.byteOffset, TT.byteLength) : new DataView(TT),
      XT = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const wT = new Uint8Array(3 * TT.length);
          let NT = 0;
          for (let dT = 0; dT < TT.length; dT++) {
            let yT = TT.charCodeAt(dT);
            if (yT < 128) wT[NT++] = yT;
            else if (yT < 2048) wT[NT++] = 192 | yT >> 6, wT[NT++] = 128 | 63 & yT;
            else if (yT < 55296 || yT > 57343) wT[NT++] = 224 | yT >> 12, wT[NT++] = 128 | yT >> 6 & 63, wT[NT++] = 128 | 63 & yT;
            else {
              const rT = dT + 1 < TT.length ? TT.charCodeAt(dT + 1) : 0;
              yT < 56320 && rT >= 56320 && rT <= 57343 ? (yT = 65536 + (yT - 55296 << 10) + (rT - 56320), dT++, wT[NT++] = 240 | yT >> 18, wT[NT++] = 128 | yT >> 12 & 63, wT[NT++] = 128 | yT >> 6 & 63, wT[NT++] = 128 | 63 & yT) : (wT[NT++] = 239, wT[NT++] = 191, wT[NT++] = 189)
            }
          }
          return wT.slice(0, NT)
        }
      },
      UT = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const wT = TT.trim().toLowerCase();
          if ("utf-8" === wT || "utf8" === wT || "unicode-1-1-utf-8" === wT) this.encoding = "utf-8";
          else if ("utf-16le" === wT || "utf-16" === wT) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== wT) throw new RangeError(`The encoding label provided ('${TT}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(TT) {
          const wT = TT ? fT(TT) : new Uint8Array(0),
            NT = [];
          if ("utf-8" === this.encoding) {
            let TT = wT.length >= 3 && 239 === wT[0] && 187 === wT[1] && 191 === wT[2] ? 3 : 0;
            for (; TT < wT.length;) {
              const dT = wT[TT];
              if (dT < 128) {
                NT.push(dT), TT++;
                continue
              }
              let yT, rT;
              if (dT >= 194 && dT < 224) yT = 1, rT = 31 & dT;
              else if (dT >= 224 && dT < 240) yT = 2, rT = 15 & dT;
              else {
                if (!(dT >= 240 && dT < 245)) {
                  NT.push(65533), TT++;
                  continue
                }
                yT = 3, rT = 7 & dT
              }
              let xT = 224 === dT ? 160 : 240 === dT ? 144 : 128,
                YT = 237 === dT ? 159 : 244 === dT ? 143 : 191,
                GT = 1;
              for (; GT <= yT; GT++) {
                const NT = TT + GT < wT.length ? wT[TT + GT] : 0;
                if (NT < xT || NT > YT) break;
                rT = rT << 6 | 63 & NT, xT = 128, YT = 191
              }
              TT += GT, GT <= yT ? NT.push(65533) : rT >= 65536 ? (rT -= 65536, NT.push(55296 | rT >> 10, 56320 | 1023 & rT)) : NT.push(rT)
            }
          } else {
            const TT = "utf-16le" === this.encoding,
              dT = TT ? 255 : 254,
              yT = TT ? 254 : 255;
            let rT = wT.length >= 2 && wT[0] === dT && wT[1] === yT ? 2 : 0;
            for (; rT + 1 < wT.length;) {
              const dT = TT ? wT[rT] | wT[rT + 1] << 8 : wT[rT] << 8 | wT[rT + 1];
              if (rT += 2, dT >= 55296 && dT <= 56319) {
                const yT = rT + 1 < wT.length ? TT ? wT[rT] | wT[rT + 1] << 8 : wT[rT] << 8 | wT[rT + 1] : -1;
                yT >= 56320 && yT <= 57343 ? (NT.push(dT, yT), rT += 2) : NT.push(65533)
              } else dT >= 56320 && dT <= 57343 ? NT.push(65533) : NT.push(dT)
            }
            rT < wT.length && NT.push(65533)
          }
          let dT = "";
          for (let yT = 0; yT < NT.length; yT += 8192) dT += String.fromCharCode(...NT.slice(yT, yT + 8192));
          return dT
        }
      },
      lT = new UT,
      bT = new XT,
      gT = TT => {
        for (let wT = 0; wT < TT.length; wT++) {
          if (TT.charCodeAt(wT) > 255) return !1
        }
        return !0
      },
      eT = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      LT = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      ET = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      iT = TT => !TT || null == TT.primaries && null == TT.transfer && null == TT.matrix && null == TT.fullRange,
      cT = TT => TT instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && TT instanceof SharedArrayBuffer || ArrayBuffer.isView(TT);
    class KT {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let TT;
        const wT = new Promise((wT => {
            let NT = !1;
            TT = () => {
              NT || (wT(), this.pending--, NT = !0)
            }
          })),
          NT = this.currentPromise;
        return this.currentPromise = wT, this.pending++, await NT, TT
      }
    }
    const jT = TT => [...TT].map((TT => TT.toString(16).padStart(2, "0"))).join(""),
      PT = TT => (TT = (TT = (TT = (TT = (TT = TT >> 1 & 1431655765 | (1431655765 & TT) << 1) >> 2 & 858993459 | (858993459 & TT) << 2) >> 4 & 252645135 | (252645135 & TT) << 4) >> 8 & 16711935 | (16711935 & TT) << 8) >> 16 & 65535 | (65535 & TT) << 16) >>> 0,
      qT = (TT, wT, NT) => {
        let dT = 0,
          yT = TT.length - 1,
          rT = -1;
        for (; dT <= yT;) {
          const xT = dT + (yT - dT + 1) / 2 | 0;
          NT(TT[xT]) <= wT ? (rT = xT, dT = xT + 1) : yT = xT - 1
        }
        return rT
      },
      zT = () => {
        let TT, wT;
        return {
          promise: new Promise(((NT, dT) => {
            TT = NT, wT = dT
          })),
          resolve: TT,
          reject: wT
        }
      },
      sT = (TT, wT) => {
        for (let NT = TT.length - 1; NT >= 0; NT--)
          if (wT(TT[NT])) return NT;
        return -1
      },
      aT = TT => {
        throw new Error(`Unexpected value: ${TT}`)
      },
      pT = (TT, wT, NT) => {
        const dT = TT.getUint8(wT),
          yT = TT.getUint8(wT + 1),
          rT = TT.getUint8(wT + 2);
        return NT ? dT | yT << 8 | rT << 16 : dT << 16 | yT << 8 | rT
      },
      nT = (TT, wT, NT, dT) => {
        NT >>>= 0, NT &= 16777215, dT ? (TT.setUint8(wT, 255 & NT), TT.setUint8(wT + 1, NT >>> 8 & 255), TT.setUint8(wT + 2, NT >>> 16 & 255)) : (TT.setUint8(wT, NT >>> 16 & 255), TT.setUint8(wT + 1, NT >>> 8 & 255), TT.setUint8(wT + 2, 255 & NT))
      },
      vT = (TT, wT, NT, dT) => {
        (NT = OT(NT, -8388608, 8388607)) < 0 && (NT = NT + 16777216 & 16777215), nT(TT, wT, NT, dT)
      },
      JT = (TT, wT, NT, dT) => {
        dT ? (TT.setUint32(wT + 0, NT, !0), TT.setInt32(wT + 4, Math.floor(NT / 2 ** 32), !0)) : (TT.setInt32(wT + 0, Math.floor(NT / 2 ** 32), !0), TT.setUint32(wT + 4, NT, !0))
      },
      OT = (TT, wT, NT) => Math.max(wT, Math.min(NT, TT)),
      CT = (TT, wT, NT) => TT + (wT - TT) * NT,
      ZT = (TT, wT) => TT - Math.floor(TT / wT) * wT,
      IT = "und",
      tT = (TT, wT) => Math.round(TT / wT) * wT,
      QT = (TT, wT) => Math.round(TT * wT) / wT,
      HT = (TT, wT) => Math.floor(TT * wT) / wT,
      Tw = TT => {
        let wT = 0;
        for (; TT;) wT++, TT >>= 1;
        return wT
      },
      ww = TT => {
        let wT = 0;
        for (; 0 !== TT;) TT &= TT - 1, wT++;
        return wT
      },
      Nw = /^[a-z]{3}$/,
      dw = TT => Nw.test(TT),
      yw = 1e6 * (1 + Number.EPSILON),
      rw = (TT, wT) => {
        const NT = TT < 0 ? -1 : 1;
        let dT = 0,
          yT = 1,
          rT = 1,
          xT = 0,
          YT = TT = Math.abs(TT);
        for (;;) {
          const TT = Math.floor(YT),
            GT = TT * rT + dT,
            oT = TT * xT + yT;
          if (oT > wT) return {
            num: NT * rT,
            den: xT
          };
          if (dT = rT, yT = xT, rT = GT, xT = oT, YT = 1 / (YT - TT), !isFinite(YT)) break
        }
        return {
          num: NT * rT,
          den: xT
        }
      };
    class xw {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(TT) {
        return this.currentPromise = this.currentPromise.then(TT)
      }
    }
    let Yw = null;
    const Gw = () => null !== Yw ? Yw : Yw = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let ow = null;
    const Vw = () => null !== ow ? ow : ow = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let hw = null;
    const mw = () => null !== hw ? hw : hw = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const Ww = TT => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${TT} is not available in this environment.` : `${TT} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      Bw = TT => TT instanceof DOMException && "QuotaExceededError" === TT.name && /reclaimed/i.test(TT.message),
      Fw = (async () => {})().constructor,
      Rw = TT => TT instanceof Fw || TT instanceof Promise || "function" === typeof TT?.then,
      Sw = (TT, wT) => -1 !== TT ? TT : wT,
      Aw = function*(TT) {
        for (const wT in TT) {
          const NT = TT[wT];
          void 0 !== NT && (yield {
            key: wT,
            value: NT
          })
        }
      },
      Dw = TT => {
        switch (TT.toLowerCase()) {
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
      Mw = TT => {
        let wT = "";
        for (let NT = 0; NT < TT.length; NT++) wT += String.fromCharCode(TT[NT]);
        return btoa(wT)
      },
      uw = (TT, wT) => {
        if (TT.length !== wT.length) return !1;
        for (let NT = 0; NT < TT.length; NT++)
          if (TT[NT] !== wT[NT]) return !1;
        return !0
      },
      fw = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      kw = TT => "number" === typeof TT && !Number.isNaN(TT),
      Xw = (TT, wT) => {
        if (wT.includes("://")) return wT;
        if (TT.includes("://")) {
          const wT = TT.indexOf("?"); - 1 !== wT && (TT = TT.slice(0, wT))
        }
        let NT;
        if (wT.startsWith("/")) {
          const dT = TT.indexOf("://");
          if (-1 === dT) NT = wT;
          else {
            const yT = TT.indexOf("/", dT + 3);
            NT = -1 === yT ? TT + wT : TT.slice(0, yT) + wT
          }
        } else {
          const dT = TT.lastIndexOf("/");
          NT = -1 === dT ? wT : TT.slice(0, dT + 1) + wT
        }
        let dT = "";
        const yT = NT.indexOf("://");
        if (-1 !== yT) {
          const TT = NT.indexOf("/", yT + 3); - 1 !== TT && (dT = NT.slice(0, TT), NT = NT.slice(TT))
        }
        const rT = NT.split("/"),
          xT = [];
        for (const YT of rT) ".." === YT ? xT.pop() : "." !== YT && xT.push(YT);
        return dT + xT.join("/")
      },
      Uw = (TT, wT) => {
        let NT = -1,
          dT = 1 / 0;
        for (let yT = 0; yT < TT.length; yT++) {
          const rT = wT(TT[yT]);
          rT < dT && (dT = rT, NT = yT)
        }
        return NT
      },
      lw = (TT, wT) => {
        let NT = -1,
          dT = -1 / 0;
        for (let yT = 0; yT < TT.length; yT++) {
          const rT = wT(TT[yT]);
          rT > dT && (dT = rT, NT = yT)
        }
        return NT
      },
      bw = TT => {
        dT(Number.isInteger(TT.num)), dT(Number.isInteger(TT.den)), dT(0 !== TT.den);
        let wT = Math.abs(TT.num),
          NT = Math.abs(TT.den);
        for (; 0 !== NT;) {
          const TT = wT % NT;
          wT = NT, NT = TT
        }
        const yT = wT || 1;
        return {
          num: TT.num / yT,
          den: TT.den / yT
        }
      },
      gw = (TT, wT) => {
        if ("object" !== typeof TT || !TT) throw new TypeError(`${wT} must be an object.`);
        if (!Number.isInteger(TT.left) || TT.left < 0) throw new TypeError(`${wT}.left must be a non-negative integer.`);
        if (!Number.isInteger(TT.top) || TT.top < 0) throw new TypeError(`${wT}.top must be a non-negative integer.`);
        if (!Number.isInteger(TT.width) || TT.width < 0) throw new TypeError(`${wT}.width must be a non-negative integer.`);
        if (!Number.isInteger(TT.height) || TT.height < 0) throw new TypeError(`${wT}.height must be a non-negative integer.`)
      };
    let ew, Lw = 1;
    const Ew = new Map,
      iw = new Map,
      Kw = () => "undefined" === typeof window,
      jw = () => {
        const TT = new Map,
          wT = new Map;
        self.onmessage = NT => {
          const dT = NT.data;
          switch (dT.type) {
            case "set-timeout": {
              const wT = setTimeout((() => {
                TT.delete(dT.timerId), self.postMessage({
                  type: "fire",
                  timerId: dT.timerId
                })
              }), dT.delay);
              TT.set(dT.timerId, wT)
            }
            break;
            case "set-interval": {
              const TT = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: dT.timerId
                })
              }), dT.delay);
              wT.set(dT.timerId, TT)
            }
            break;
            case "clear-timeout": {
              const wT = TT.get(dT.timerId);
              void 0 !== wT && (clearTimeout(wT), TT.delete(dT.timerId))
            }
            break;
            case "clear-interval": {
              const TT = wT.get(dT.timerId);
              void 0 !== TT && (clearInterval(TT), wT.delete(dT.timerId))
            }
          }
        }
      },
      Pw = () => {
        if (ew) return ew;
        const TT = `(${jw.toString()})();`,
          wT = URL.createObjectURL(new Blob([TT], {
            type: "text/javascript"
          }));
        return ew = new Worker(wT), URL.revokeObjectURL(wT), ew.onmessage = TT => {
          const wT = TT.data,
            NT = Ew.get(wT.timerId);
          if (NT) return Ew.delete(wT.timerId), void NT();
          const dT = iw.get(wT.timerId);
          dT && dT()
        }, ew
      },
      qw = (TT, wT) => {
        if (Kw()) return {
          id: setInterval(TT, wT)
        };
        const NT = Lw++;
        return iw.set(NT, (() => {
          TT()
        })), Pw().postMessage({
          type: "set-interval",
          timerId: NT,
          delay: wT
        }), {
          id: NT
        }
      },
      zw = TT => {
        Kw() ? clearInterval(TT.id) : (dT("number" === typeof TT.id), iw.delete(TT.id), Pw().postMessage({
          type: "clear-interval",
          timerId: TT.id
        }))
      },
      sw = TT => new Promise((wT => setTimeout(wT, TT))),
      aw = TT => Array.isArray(TT) ? TT : [TT];
    class pw {
      constructor() {
        this._listeners = new Map
      }
      on(TT, wT, NT) {
        this._listeners.has(TT) || this._listeners.set(TT, new Set);
        const dT = {
          ih: wT,
          once: NT?.once ?? !1
        };
        return this._listeners.get(TT).add(dT), () => {
          this._listeners.get(TT)?.delete(dT)
        }
      }
      _emit() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        const [dT, yT] = wT, rT = this._listeners.get(dT);
        if (rT)
          for (const YT of rT) {
            try {
              YT.ih(yT)
            } catch (xT) {
              console.error(xT)
            }
            YT.once && rT.delete(YT)
          }
      }
    }
    const nw = TT => null !== TT && "object" === typeof TT && Object.getPrototypeOf(TT) === Object.prototype && Object.values(TT).every((TT => "string" === typeof TT))
  },
  40956: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => PN,
      g: () => qN,
      k: () => jN,
      l: () => cN,
      p: () => sN
    });
    var dT = NT(40963),
      yT = NT(40979);
    var rT;
    ! function(TT) {
      TT[TT.FrameCount = 1] = "FrameCount", TT[TT.FileSize = 2] = "FileSize", TT[TT.Toc = 4] = "Toc"
    }(rT || (rT = {}));
    var xT = NT(40989),
      YT = NT(40946);
    class GT {
      constructor(TT, wT, NT, dT, yT) {
        this.bytes = TT, this.view = wT, this.offset = NT, this.start = dT, this.end = yT, this.bufferPos = dT - NT
      }
      static tempFromBytes(TT) {
        return new GT(TT, (0, YT.wd)(TT), 0, 0, TT.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(TT) {
        this.bufferPos = TT - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(TT) {
        this.bufferPos += TT
      }
      slice(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - TT;
        if (TT < this.start || TT + wT > this.end) throw new RangeError("Slicing outside of original slice.");
        return new GT(this.bytes, this.view, this.offset, TT, TT + wT)
      }
    }
    const oT = (TT, wT) => {
        if (TT.filePos < TT.start || TT.filePos + wT > TT.end) throw new RangeError(`Tried reading [${TT.filePos}, ${TT.filePos+wT}), but slice is [${TT.start}, ${TT.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      VT = (TT, wT) => {
        oT(TT, wT);
        const NT = TT.bytes.subarray(TT.bufferPos, TT.bufferPos + wT);
        return TT.bufferPos += wT, NT
      };
    var hT, mT;
    ! function(TT) {
      TT[TT.Unsynchronisation = 128] = "Unsynchronisation", TT[TT.ExtendedHeader = 64] = "ExtendedHeader", TT[TT.ExperimentalIndicator = 32] = "ExperimentalIndicator", TT[TT.Footer = 16] = "Footer"
    }(hT || (hT = {})),
    function(TT) {
      TT[TT.ISO_8859_1 = 0] = "ISO_8859_1", TT[TT.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", TT[TT.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", TT[TT.UTF_8 = 3] = "UTF_8"
    }(mT || (mT = {}));
    var WT = NT(40953);
    class BT {
      constructor(TT) {
        this.mutex = new YT.e, this.trackTimestampInfo = new WeakMap, this.output = TT
      }
      onTrackClose(TT) {}
      validateTimestamp(TT, wT, NT) {
        let dT = this.trackTimestampInfo.get(TT);
        if (dT) {
          if (NT && (dT.maxTimestampBeforeLastKeyPacket = dT.maxTimestamp), null !== dT.maxTimestampBeforeLastKeyPacket && wT < dT.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${wT}s, but largest timestamp is ${dT.maxTimestampBeforeLastKeyPacket}s.`);
          dT.maxTimestamp = Math.max(dT.maxTimestamp, wT)
        } else {
          if (!NT) throw new Error("First packet must be a key packet.");
          dT = {
            maxTimestamp: wT,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(TT, dT)
        }
      }
    }
    var FT = NT(40986),
      RT = NT(40970);
    var ST = NT(41002),
      AT = NT(40993);
    class DT {
      constructor(TT) {
        this.writer = TT, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(TT) {
        this.helperView.setUint32(0, TT, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(TT) {
        this.helperView.setUint32(0, Math.floor(TT / 2 ** 32), !1), this.helperView.setUint32(4, TT, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(TT) {
        for (let wT = 0; wT < TT.length; wT++) this.helperView.setUint8(wT % 8, TT.charCodeAt(wT)), wT % 8 === 7 && this.writer.write(this.helper);
        TT.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, TT.length % 8))
      }
      writeBox(TT) {
        if (this.offsets.set(TT, this.writer.getPos()), TT.contents && !TT.children) this.writeBoxHeader(TT, TT.size ?? TT.contents.byteLength + 8), this.writer.write(TT.contents);
        else {
          const wT = this.writer.getPos();
          if (this.writeBoxHeader(TT, 0), TT.contents && this.writer.write(TT.contents), TT.children)
            for (const yT of TT.children) yT && this.writeBox(yT);
          const NT = this.writer.getPos(),
            dT = TT.size ?? NT - wT;
          this.writer.seek(wT), this.writeBoxHeader(TT, dT), this.writer.seek(NT)
        }
      }
      writeBoxHeader(TT, wT) {
        this.writeU32(TT.largeSize ? 1 : wT), this.writeAscii(TT.type), TT.largeSize && this.writeU64(wT)
      }
      measureBoxHeader(TT) {
        return 8 + (TT.largeSize ? 8 : 0)
      }
      patchBox(TT) {
        const wT = this.offsets.get(TT);
        (0, YT.P)(void 0 !== wT);
        const NT = this.writer.getPos();
        this.writer.seek(wT), this.writeBox(TT), this.writer.seek(NT)
      }
      measureBox(TT) {
        if (TT.contents && !TT.children) {
          return this.measureBoxHeader(TT) + TT.contents.byteLength
        } {
          let wT = this.measureBoxHeader(TT);
          if (TT.contents && (wT += TT.contents.byteLength), TT.children)
            for (const NT of TT.children) NT && (wT += this.measureBox(NT));
          return wT
        }
      }
    }
    const MT = new Uint8Array(8),
      uT = new DataView(MT.buffer),
      fT = TT => [(TT % 256 + 256) % 256],
      kT = TT => (uT.setUint16(0, TT, !1), [MT[0], MT[1]]),
      XT = TT => (uT.setInt16(0, TT, !1), [MT[0], MT[1]]),
      UT = TT => (uT.setUint32(0, TT, !1), [MT[1], MT[2], MT[3]]),
      lT = TT => (uT.setUint32(0, TT, !1), [MT[0], MT[1], MT[2], MT[3]]),
      bT = TT => (uT.setInt32(0, TT, !1), [MT[0], MT[1], MT[2], MT[3]]),
      gT = TT => (uT.setUint32(0, Math.floor(TT / 2 ** 32), !1), uT.setUint32(4, TT, !1), [MT[0], MT[1], MT[2], MT[3], MT[4], MT[5], MT[6], MT[7]]),
      eT = TT => (uT.setInt32(0, Math.floor(TT / 2 ** 32), !1), uT.setUint32(4, TT, !1), [MT[0], MT[1], MT[2], MT[3], MT[4], MT[5], MT[6], MT[7]]),
      LT = TT => (uT.setInt16(0, 256 * TT, !1), [MT[0], MT[1]]),
      ET = TT => (uT.setInt32(0, 65536 * TT, !1), [MT[0], MT[1], MT[2], MT[3]]),
      iT = TT => (uT.setInt32(0, 2 ** 30 * TT, !1), [MT[0], MT[1], MT[2], MT[3]]),
      cT = (TT, wT) => {
        const NT = [];
        let dT = TT;
        do {
          let TT = 127 & dT;
          dT >>= 7, NT.length > 0 && (TT |= 128), NT.push(TT), void 0 !== wT && wT--
        } while (dT > 0 || wT);
        return NT.reverse()
      },
      KT = function(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const NT = Array(TT.length).fill(null).map(((wT, NT) => TT.charCodeAt(NT)));
        return wT && NT.push(0), NT
      },
      jT = TT => [ET(TT[0]), ET(TT[1]), iT(TT[2]), ET(TT[3]), ET(TT[4]), iT(TT[5]), ET(TT[6]), ET(TT[7]), iT(TT[8])],
      PT = (TT, wT, NT) => ({
        type: TT,
        contents: wT && new Uint8Array(wT.flat(10)),
        children: NT
      }),
      qT = (TT, wT, NT, dT, yT) => PT(TT, [fT(wT), UT(NT), dT ?? []], yT),
      zT = () => PT("styp", [KT("iso5"), lT(0), KT("iso5"), KT("iso6"), KT("mp41"), KT("cmfc"), KT("dash")]),
      sT = (TT, wT) => {
        const NT = Math.max(0, TT.minWrittenTimestamp);
        let dT = Math.max(0, TT.maxWrittenEndTimestamp - NT);
        return Number.isFinite(dT) || (dT = 0), qT("sidx", 1, 0, [lT(1), lT(hN), gT(WN(NT, hN)), gT(0), kT(0), kT(1), lT(2147483647 & wT), lT(WN(dT, hN)), lT(0)])
      },
      aT = TT => ({
        type: "mdat",
        largeSize: TT
      }),
      pT = TT => PT("moov", void 0, [nT(TT.creationTime, TT.trackDatas), ...TT.trackDatas.map((wT => vT(wT, TT.creationTime))), TT.isFragmented ? Lw(TT.trackDatas) : null, Ow(TT)]),
      nT = (TT, wT) => {
        const NT = Math.max(0, ...wT.map((TT => Math.max(0, WN(BN(TT), hN) + WN(TT.startTimestampOffset ?? 0, hN))))),
          dT = Math.max(0, ...wT.map((TT => TT.track.id))) + 1,
          yT = !(0, YT.Yb)(TT) || !(0, YT.Yb)(NT),
          rT = yT ? gT : lT;
        return qT("mvhd", +yT, 0, [rT(TT), rT(TT), lT(hN), rT(NT), ET(1), LT(1), Array(10).fill(0), jT(YT.l), Array(24).fill(0), lT(dT)])
      },
      vT = (TT, wT) => {
        const NT = mN(TT),
          dT = null !== TT.startTimestampOffset && 0 !== TT.startTimestampOffset;
        return PT("trak", void 0, [JT(TT, wT), dT ? OT(TT) : null, CT(TT, wT), void 0 !== NT.name ? PT("udta", void 0, [PT("name", [...YT.qd.encode(NT.name)])]) : null])
      },
      JT = (TT, wT) => {
        const NT = Math.max(0, WN(BN(TT), hN) + WN(TT.startTimestampOffset ?? 0, hN)),
          dT = !(0, YT.Yb)(wT) || !(0, YT.Yb)(NT),
          yT = dT ? gT : lT;
        let rT;
        if ("video" === TT.type && TT.track.metadata.transformationMatrix) rT = TT.track.metadata.transformationMatrix;
        else if ("video" === TT.type) {
          const {
            rotation: wT,
            flip: NT
          } = TT.track.metadata, dT = (0, YT.tc)((0, YT.Tc)(wT ?? 0), (0, YT.$c)(NT ? -1 : 1, 1));
          rT = (0, YT.Z)(dT, TT.info.width, TT.info.height)
        } else rT = YT.l;
        let xT = 2;
        !1 !== TT.track.metadata.disposition?.default && (xT |= 1);
        const GT = "video" === TT.type ? 0 : "audio" === TT.type ? 1 : "subtitle" === TT.type ? 2 : (0, YT.L)(TT);
        return qT("tkhd", +dT, xT, [yT(wT), yT(wT), lT(TT.track.id), lT(0), yT(NT), Array(8).fill(0), kT(0), kT(GT), LT("audio" === TT.type ? 1 : 0), kT(0), jT(rT), ET("video" === TT.type ? TT.info.width : 0), ET("video" === TT.type ? TT.info.height : 0)])
      },
      OT = TT => {
        const wT = TT.startTimestampOffset;
        if ((0, YT.P)(null !== wT), wT > 0) {
          const NT = WN(wT, hN),
            dT = WN(BN(TT), hN),
            yT = !(0, YT.Yb)(NT) || !(0, YT.Yb)(dT),
            rT = yT ? gT : lT,
            xT = yT ? eT : bT;
          return PT("edts", void 0, [qT("elst", yT ? 1 : 0, 0, [lT(2), rT(NT), xT(-1), ET(1), rT(dT), xT(0), ET(1)])])
        } {
          const NT = WN(-wT, TT.timescale),
            dT = Math.max(0, WN(BN(TT), hN) + WN(wT, hN)),
            yT = !(0, YT.Ob)(NT) || !(0, YT.Yb)(dT),
            rT = yT ? gT : lT,
            xT = yT ? eT : bT;
          return PT("edts", void 0, [qT("elst", yT ? 1 : 0, 0, [lT(1), rT(dT), xT(NT), ET(1)])])
        }
      },
      CT = (TT, wT) => PT("mdia", void 0, [ZT(TT, wT), QT(!0, IT[TT.type], tT[TT.type]), HT(TT)]),
      ZT = (TT, wT) => {
        const NT = WN(BN(TT), TT.timescale),
          dT = !(0, YT.Yb)(wT) || !(0, YT.Yb)(NT),
          yT = dT ? gT : lT;
        return qT("mdhd", +dT, 0, [yT(wT), yT(wT), lT(TT.timescale), yT(NT), kT(YN(TT.track.metadata.languageCode ?? YT.F)), kT(0)])
      },
      IT = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      tT = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      QT = function(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return qT("hdlr", 0, 0, [TT ? KT("mhlr") : lT(0), KT(wT), KT(dT), lT(0), lT(0), KT(NT, !0)])
      },
      HT = TT => PT("minf", void 0, [Tw[TT.type](), ww(), yw(TT)]),
      Tw = {
        video: () => qT("vmhd", 0, 1, [kT(0), kT(0), kT(0), kT(0)]),
        audio: () => qT("smhd", 0, 0, [kT(0), kT(0)]),
        subtitle: () => qT("nmhd", 0, 0)
      },
      ww = () => PT("dinf", void 0, [Nw()]),
      Nw = () => qT("dref", 0, 0, [lT(1)], [dw()]),
      dw = () => qT("url ", 0, 1),
      yw = TT => {
        const wT = TT.compositionTimeOffsetTable.length > 1 || TT.compositionTimeOffsetTable.some((TT => 0 !== TT.sampleCompositionTimeOffset));
        return PT("stbl", void 0, [rw(TT), kw(TT), wT ? gw(TT) : null, wT ? ew(TT) : null, Uw(TT), lw(TT), bw(TT), Xw(TT)])
      },
      rw = TT => {
        let wT;
        if ("video" === TT.type) wT = xw(wN(TT.track.source._codec, TT.info.decoderConfig.codec), TT);
        else if ("audio" === TT.type) {
          const NT = dN(TT.track.source._codec, TT.info.decoderConfig.codec, TT.muxer.isQuickTime);
          (0, YT.P)(NT), wT = hw(NT, TT)
        } else "subtitle" === TT.type && (wT = fw(rN[TT.track.source._codec], TT));
        return (0, YT.P)(wT), qT("stsd", 0, 0, [lT(1)], [wT])
      },
      xw = (TT, wT) => PT(TT, [Array(6).fill(0), kT(1), kT(0), kT(0), Array(12).fill(0), kT(wT.info.width), kT(wT.info.height), lT(4718592), lT(4718592), lT(0), kT(1), fT(AT.b.length), KT(AT.b), Array(31 - AT.b.length).fill(0), kT(wT.info.hasAlphaChannel ? 32 : 24), XT(65535)], [NN[wT.track.source._codec]?.(wT) ?? null, Gw(wT), (0, YT.fb)(wT.info.decoderConfig.colorSpace) ? null : ow(wT), Yw(wT)]),
      Yw = TT => 0 === TT.avgBitrate && 0 === TT.maxBitrate ? null : PT("btrt", [lT(0), lT(TT.maxBitrate), lT(TT.avgBitrate)]),
      Gw = TT => TT.info.pixelAspectRatio.num === TT.info.pixelAspectRatio.den ? null : PT("pasp", [lT(TT.info.pixelAspectRatio.num), lT(TT.info.pixelAspectRatio.den)]),
      ow = TT => {
        const wT = TT.info.decoderConfig.colorSpace;
        return PT("colr", [KT(TT.muxer.isQuickTime ? "nclc" : "nclx"), kT(null != wT?.primaries ? YT.f[wT.primaries] : 2), kT(null != wT?.transfer ? YT.z[wT.transfer] : 2), kT(null != wT?.matrix ? YT.p[wT.matrix] : 2), TT.muxer.isQuickTime ? [] : fT((wT?.fullRange ? 1 : 0) << 7)])
      },
      Vw = TT => {
        if (!TT.info.decoderConfig) return null;
        const wT = TT.info.decoderConfig,
          NT = wT.codec.split("."),
          dT = Number(NT[1]),
          yT = Number(NT[2]),
          rT = (Number(NT[3]) << 4) + ((NT[4] ? Number(NT[4]) : 1) << 1) + (NT[8] ? Number(NT[8]) : Number(wT.colorSpace?.fullRange ?? 0)),
          xT = NT[5] ? Number(NT[5]) : wT.colorSpace?.primaries ? YT.f[wT.colorSpace.primaries] : 1,
          GT = NT[6] ? Number(NT[6]) : wT.colorSpace?.transfer ? YT.z[wT.colorSpace.transfer] : 1,
          oT = NT[7] ? Number(NT[7]) : wT.colorSpace?.matrix ? YT.p[wT.colorSpace.matrix] : 1;
        return qT("vpcC", 1, 0, [fT(dT), fT(yT), fT(rT), fT(xT), fT(GT), fT(oT), kT(0)])
      },
      hw = (TT, wT) => {
        let NT, dT = 0,
          rT = 16;
        const xT = yT.p.includes(wT.track.source._codec);
        if (xT) {
          const TT = wT.track.source._codec,
            {
              sampleSize: NT
            } = (0, yT.X)(TT);
          rT = 8 * NT, rT > 16 && (dT = 1)
        }
        if (wT.muxer.isQuickTime && (dT = 1), 0 === dT) NT = [Array(6).fill(0), kT(1), kT(dT), kT(0), lT(0), kT(wT.info.numberOfChannels), kT(rT), kT(0), kT(0), kT(wT.info.sampleRate < 65536 ? wT.info.sampleRate : 0), kT(0)];
        else {
          const TT = xT ? 0 : -2;
          NT = [Array(6).fill(0), kT(1), kT(dT), kT(0), lT(0), kT(wT.info.numberOfChannels), kT(Math.min(rT, 16)), XT(TT), kT(0), kT(wT.info.sampleRate < 65536 ? wT.info.sampleRate : 0), kT(0), xT ? [lT(1), lT(rT / 8), lT(wT.info.numberOfChannels * rT / 8)] : [lT(0), lT(0), lT(0)], lT(2)]
        }
        return PT(TT, NT, [yN(wT.track.source._codec, wT.muxer.isQuickTime)?.(wT) ?? null, Yw(wT)])
      },
      mw = TT => {
        let wT;
        switch (TT.track.source._codec) {
          case "aac":
            wT = 64;
            break;
          case "mp3":
            wT = 107;
            break;
          case "vorbis":
            wT = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${TT.track.source._codec}`)
        }
        let NT = [...fT(wT), ...fT(21), ...UT(0), ...lT(TT.maxBitrate), ...lT(TT.avgBitrate)];
        if (TT.info.decoderConfig.description) {
          const wT = (0, YT.yd)(TT.info.decoderConfig.description);
          NT = [...NT, ...fT(5), ...cT(wT.byteLength), ...wT]
        }
        return NT = [...kT(1), ...fT(0), ...fT(4), ...cT(NT.length), ...NT, ...fT(6), ...fT(1), ...fT(2)], NT = [...fT(3), ...cT(NT.length), ...NT], qT("esds", 0, 0, NT)
      },
      Ww = TT => PT("wave", void 0, [Bw(TT), Fw(TT), PT("\0\0\0\0")]),
      Bw = TT => PT("frma", [KT(dN(TT.track.source._codec, TT.info.decoderConfig.codec, TT.muxer.isQuickTime))]),
      Fw = TT => {
        const {
          littleEndian: wT
        } = (0, yT.X)(TT.track.source._codec);
        return PT("enda", [kT(+wT)])
      },
      Rw = TT => {
        let wT = TT.info.numberOfChannels,
          NT = 3840,
          dT = TT.info.sampleRate,
          yT = 0,
          rT = 0,
          xT = new Uint8Array(0);
        const GT = TT.info.decoderConfig?.description;
        if (GT) {
          (0, YT.P)(GT.byteLength >= 18);
          const TT = (0, YT.yd)(GT),
            oT = (0, FT.lb)(TT);
          wT = oT.outputChannelCount, NT = oT.preSkip, dT = oT.inputSampleRate, yT = oT.outputGain, rT = oT.channelMappingFamily, oT.channelMappingTable && (xT = oT.channelMappingTable)
        }
        return PT("dOps", [fT(0), fT(wT), kT(NT), lT(dT), XT(yT), fT(rT), ...xT])
      },
      Sw = TT => {
        const wT = TT.info.decoderConfig?.description;
        (0, YT.P)(wT);
        const NT = (0, YT.yd)(wT);
        return qT("dfLa", 0, 0, [...NT.subarray(4)])
      },
      Aw = TT => {
        const {
          littleEndian: wT,
          sampleSize: NT
        } = (0, yT.X)(TT.track.source._codec);
        return qT("pcmC", 0, 0, [fT(+wT), fT(8 * NT)])
      },
      Dw = TT => {
        (0, YT.P)(TT.info.primingPacket);
        const wT = (0, FT.db)(TT.info.primingPacket.data);
        if (!wT) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const NT = new Uint8Array(3),
          dT = new RT.e(NT);
        return dT.writeBits(2, wT.fscod), dT.writeBits(5, wT.bsid), dT.writeBits(3, wT.bsmod), dT.writeBits(3, wT.acmod), dT.writeBits(1, wT.lfeon), dT.writeBits(5, wT.bitRateCode), dT.writeBits(5, 0), PT("dac3", [...NT])
      },
      Mw = TT => {
        (0, YT.P)(TT.info.primingPacket);
        const wT = (0, FT.gb)(TT.info.primingPacket.data);
        if (!wT) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let NT = 16;
        for (const xT of wT.substreams) NT += 23, xT.numDepSub > 0 ? NT += 9 : NT += 1;
        const dT = Math.ceil(NT / 8),
          yT = new Uint8Array(dT),
          rT = new RT.e(yT);
        rT.writeBits(13, wT.dataRate), rT.writeBits(3, wT.substreams.length - 1);
        for (const xT of wT.substreams) rT.writeBits(2, xT.fscod), rT.writeBits(5, xT.bsid), rT.writeBits(1, 0), rT.writeBits(1, 0), rT.writeBits(3, xT.bsmod), rT.writeBits(3, xT.acmod), rT.writeBits(1, xT.lfeon), rT.writeBits(3, 0), rT.writeBits(4, xT.numDepSub), xT.numDepSub > 0 ? rT.writeBits(9, xT.chanLoc) : rT.writeBits(1, 0);
        return PT("dec3", [...yT])
      },
      uw = TT => {
        (0, YT.P)(TT.info.primingPacket);
        const wT = (0, FT.fb)(TT.info.primingPacket.data);
        if (!wT) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return PT("ddts", [...(0, FT.w)(wT)])
      },
      fw = (TT, wT) => PT(TT, [Array(6).fill(0), kT(1)], [xN[wT.track.source._codec](wT), Yw(wT)]),
      kw = TT => qT("stts", 0, 0, [lT(TT.timeToSampleTable.length), TT.timeToSampleTable.map((TT => [lT(TT.sampleCount), lT(TT.sampleDelta)]))]),
      Xw = TT => {
        if (TT.samples.every((TT => "key" === TT.type))) return null;
        const wT = [...TT.samples.entries()].filter((TT => {
          let [, wT] = TT;
          return "key" === wT.type
        }));
        return qT("stss", 0, 0, [lT(wT.length), wT.map((TT => {
          let [wT] = TT;
          return lT(wT + 1)
        }))])
      },
      Uw = TT => qT("stsc", 0, 0, [lT(TT.compactlyCodedChunkTable.length), TT.compactlyCodedChunkTable.map((TT => [lT(TT.firstChunk), lT(TT.samplesPerChunk), lT(1)]))]),
      lw = TT => {
        if ("audio" === TT.type && TT.info.requiresPcmTransformation) {
          const {
            sampleSize: wT
          } = (0, yT.X)(TT.track.source._codec);
          return qT("stsz", 0, 0, [lT(wT * TT.info.numberOfChannels), lT(TT.samples.reduce(((wT, NT) => wT + WN(NT.duration, TT.timescale)), 0))])
        }
        return qT("stsz", 0, 0, [lT(0), lT(TT.samples.length), TT.samples.map((TT => lT(TT.size)))])
      },
      bw = TT => TT.finalizedChunks.length > 0 && (0, YT.hc)(TT.finalizedChunks).offset >= 2 ** 32 ? qT("co64", 0, 0, [lT(TT.finalizedChunks.length), TT.finalizedChunks.map((TT => gT(TT.offset)))]) : qT("stco", 0, 0, [lT(TT.finalizedChunks.length), TT.finalizedChunks.map((TT => lT(TT.offset)))]),
      gw = TT => qT("ctts", 1, 0, [lT(TT.compositionTimeOffsetTable.length), TT.compositionTimeOffsetTable.map((TT => [lT(TT.sampleCount), bT(TT.sampleCompositionTimeOffset)]))]),
      ew = TT => {
        let wT = 1 / 0,
          NT = -1 / 0,
          dT = 1 / 0,
          yT = -1 / 0;
        (0, YT.P)(TT.compositionTimeOffsetTable.length > 0), (0, YT.P)(TT.samples.length > 0);
        for (let xT = 0; xT < TT.compositionTimeOffsetTable.length; xT++) {
          const dT = TT.compositionTimeOffsetTable[xT];
          wT = Math.min(wT, dT.sampleCompositionTimeOffset), NT = Math.max(NT, dT.sampleCompositionTimeOffset)
        }
        for (let xT = 0; xT < TT.samples.length; xT++) {
          const wT = TT.samples[xT];
          dT = Math.min(dT, WN(wT.timestamp, TT.timescale)), yT = Math.max(yT, WN(wT.timestamp + wT.duration, TT.timescale))
        }
        const rT = Math.max(-wT, 0);
        return yT >= 2 ** 31 ? null : qT("cslg", 0, 0, [bT(rT), bT(wT), bT(NT), bT(dT), bT(yT)])
      },
      Lw = TT => PT("mvex", void 0, TT.map(Ew)),
      Ew = TT => qT("trex", 0, 0, [lT(TT.track.id), lT(1), lT(0), lT(0), lT(0)]),
      iw = (TT, wT) => PT("moof", void 0, [Kw(TT), ...wT.map(Pw)]),
      Kw = TT => qT("mfhd", 0, 0, [lT(TT)]),
      jw = TT => {
        let wT = 0,
          NT = 0;
        const dT = "delta" === TT.type;
        return NT |= +dT, wT |= dT ? 1 : 2, wT << 24 | NT << 16
      },
      Pw = TT => PT("traf", void 0, [qw(TT), zw(TT), sw(TT)]),
      qw = TT => {
        (0, YT.P)(TT.currentChunk);
        let wT = 0;
        wT |= 8, wT |= 16, wT |= 32, wT |= 131072;
        const NT = TT.currentChunk.samples[1] ?? TT.currentChunk.samples[0],
          dT = {
            duration: NT.timescaleUnitsToNextSample,
            size: NT.size,
            flags: jw(NT)
          };
        return qT("tfhd", 0, 131128, [lT(TT.track.id), lT(dT.duration), lT(dT.size), lT(dT.flags)])
      },
      zw = TT => ((0, YT.P)(TT.currentChunk), qT("tfdt", 1, 0, [gT(WN(TT.currentChunk.startTimestamp, TT.timescale))])),
      sw = TT => {
        (0, YT.P)(TT.currentChunk);
        const wT = TT.currentChunk.samples.map((TT => TT.timescaleUnitsToNextSample)),
          NT = TT.currentChunk.samples.map((TT => TT.size)),
          dT = TT.currentChunk.samples.map(jw),
          yT = TT.currentChunk.samples.map((wT => WN(wT.timestamp - wT.decodeTimestamp, TT.timescale))),
          rT = new Set(wT),
          xT = new Set(NT),
          GT = new Set(dT),
          oT = new Set(yT),
          VT = 2 === GT.size && dT[0] !== dT[1],
          hT = rT.size > 1,
          mT = xT.size > 1,
          WT = !VT && GT.size > 1,
          BT = oT.size > 1 || [...oT].some((TT => 0 !== TT));
        let FT = 0;
        return FT |= 1, FT |= 4 * +VT, FT |= 256 * +hT, FT |= 512 * +mT, FT |= 1024 * +WT, FT |= 2048 * +BT, qT("trun", 1, FT, [lT(TT.currentChunk.samples.length), lT(TT.currentChunk.offset - TT.currentChunk.moofOffset || 0), VT ? lT(dT[0]) : [], TT.currentChunk.samples.map(((TT, rT) => [hT ? lT(wT[rT]) : [], mT ? lT(NT[rT]) : [], WT ? lT(dT[rT]) : [], BT ? bT(yT[rT]) : []]))])
      },
      aw = TT => qT("tfra", 1, 0, [lT(TT.track.id), lT(63), lT(TT.finalizedChunks.length), TT.finalizedChunks.map((wT => [gT(WN(wT.samples[0].timestamp, TT.timescale)), gT(wT.moofOffset), lT(wT.trafIndex + 1), lT(1), lT(1)]))]),
      pw = () => qT("mfro", 0, 0, [lT(0)]),
      nw = () => PT("vtte"),
      vw = (TT, wT, NT, dT, yT) => PT("vttc", void 0, [null !== yT ? PT("vsid", [bT(yT)]) : null, null !== NT ? PT("iden", [...YT.qd.encode(NT)]) : null, null !== wT ? PT("ctim", [...YT.qd.encode((0, ST.d)(wT))]) : null, null !== dT ? PT("sttg", [...YT.qd.encode(dT)]) : null, PT("payl", [...YT.qd.encode(TT)])]),
      Jw = TT => PT("vtta", [...YT.qd.encode(TT)]),
      Ow = TT => {
        const wT = [],
          NT = TT.format._options.metadataFormat ?? "auto",
          dT = TT.output._metadataTags;
        if ("mdir" === NT || "auto" === NT && !TT.isQuickTime) {
          const TT = Qw(dT);
          TT && wT.push(TT)
        } else if ("mdta" === NT) {
          const TT = Hw(dT);
          TT && wT.push(TT)
        } else("udta" === NT || "auto" === NT && TT.isQuickTime) && Cw(wT, TT.output._metadataTags);
        return 0 === wT.length ? null : PT("udta", void 0, wT)
      },
      Cw = (TT, wT) => {
        for (const {
            key: NT,
            value: dT
          }
          of(0, YT.ec)(wT)) switch (NT) {
          case "title":
            TT.push(Zw("\xa9nam", dT));
            break;
          case "description":
            TT.push(Zw("\xa9des", dT));
            break;
          case "artist":
            TT.push(Zw("\xa9ART", dT));
            break;
          case "album":
            TT.push(Zw("\xa9alb", dT));
            break;
          case "albumArtist":
            TT.push(Zw("albr", dT));
            break;
          case "genre":
            TT.push(Zw("\xa9gen", dT));
            break;
          case "date":
            TT.push(Zw("\xa9day", dT.toISOString().slice(0, 10)));
            break;
          case "comment":
            TT.push(Zw("\xa9cmt", dT));
            break;
          case "lyrics":
            TT.push(Zw("\xa9lyr", dT));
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
            (0, YT.L)(NT)
        }
        if (wT.raw)
          for (const NT in wT.raw) {
            const dT = wT.raw[NT];
            null == dT || 4 !== NT.length || TT.some((TT => TT.type === NT)) || ("string" === typeof dT ? TT.push(Zw(NT, dT)) : dT instanceof Uint8Array && TT.push(PT(NT, Array.from(dT))))
          }
      },
      Zw = (TT, wT) => {
        const NT = YT.qd.encode(wT);
        return PT(TT, [kT(NT.length), kT(YN("und")), Array.from(NT)])
      },
      Iw = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      tw = (TT, wT) => {
        const NT = [];
        for (const {
            key: dT,
            value: yT
          }
          of(0, YT.ec)(TT)) switch (dT) {
          case "title":
            NT.push({
              key: wT ? "title" : "\xa9nam",
              value: TN(yT)
            });
            break;
          case "description":
            NT.push({
              key: wT ? "description" : "\xa9des",
              value: TN(yT)
            });
            break;
          case "artist":
            NT.push({
              key: wT ? "artist" : "\xa9ART",
              value: TN(yT)
            });
            break;
          case "album":
            NT.push({
              key: wT ? "album" : "\xa9alb",
              value: TN(yT)
            });
            break;
          case "albumArtist":
            NT.push({
              key: wT ? "album_artist" : "aART",
              value: TN(yT)
            });
            break;
          case "comment":
            NT.push({
              key: wT ? "comment" : "\xa9cmt",
              value: TN(yT)
            });
            break;
          case "genre":
            NT.push({
              key: wT ? "genre" : "\xa9gen",
              value: TN(yT)
            });
            break;
          case "beatsPerMinute":
            wT || NT.push({
              key: "tmpo",
              value: PT("data", [lT(21), lT(0), kT(yT)])
            });
            break;
          case "lyrics":
            NT.push({
              key: wT ? "lyrics" : "\xa9lyr",
              value: TN(yT)
            });
            break;
          case "date":
            NT.push({
              key: wT ? "date" : "\xa9day",
              value: TN(yT.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const TT of yT) "coverFront" === TT.kind && NT.push({
              key: "covr",
              value: PT("data", [lT(Iw[TT.mimeType] ?? 0), lT(0), Array.from(TT.data)])
            });
            break;
          case "trackNumber":
            if (wT) {
              const wT = void 0 !== TT.tracksTotal ? `${yT}/${TT.tracksTotal}` : yT.toString();
              NT.push({
                key: "track",
                value: TN(wT)
              })
            } else NT.push({
              key: "trkn",
              value: PT("data", [lT(0), lT(0), kT(0), kT(yT), kT(TT.tracksTotal ?? 0), kT(0)])
            });
            break;
          case "discNumber":
            wT || NT.push({
              key: "disc",
              value: PT("data", [lT(0), lT(0), kT(0), kT(yT), kT(TT.discsTotal ?? 0), kT(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, YT.L)(dT)
        }
        if (TT.raw)
          for (const dT in TT.raw) {
            const yT = TT.raw[dT];
            null == yT || !wT && 4 !== dT.length || NT.some((TT => TT.key === dT)) || ("string" === typeof yT ? NT.push({
              key: dT,
              value: TN(yT)
            }) : yT instanceof Uint8Array ? NT.push({
              key: dT,
              value: PT("data", [lT(0), lT(0), Array.from(yT)])
            }) : yT instanceof WT.e && NT.push({
              key: dT,
              value: PT("data", [lT(Iw[yT.mimeType] ?? 0), lT(0), Array.from(yT.data)])
            }))
          }
        return NT
      },
      Qw = TT => {
        const wT = tw(TT, !1);
        return 0 === wT.length ? null : qT("meta", 0, 0, void 0, [QT(!1, "mdir", "", "appl"), PT("ilst", void 0, wT.map((TT => PT(TT.key, void 0, [TT.value]))))])
      },
      Hw = TT => {
        const wT = tw(TT, !0);
        return 0 === wT.length ? null : PT("meta", void 0, [QT(!1, "mdta", ""), qT("keys", 0, 0, [lT(wT.length)], wT.map((TT => PT("mdta", [...YT.qd.encode(TT.key)])))), PT("ilst", void 0, wT.map(((TT, wT) => {
          const NT = String.fromCharCode(...lT(wT + 1));
          return PT(NT, void 0, [TT.value])
        })))])
      },
      TN = TT => PT("data", [lT(1), lT(0), ...YT.qd.encode(TT)]),
      wN = (TT, wT) => {
        switch (TT) {
          case "avc":
            return wT.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return wT
        }
      },
      NN = {
        avc: TT => TT.info.decoderConfig && PT("avcC", [...(0, YT.yd)(TT.info.decoderConfig.description)]),
        hevc: TT => TT.info.decoderConfig && PT("hvcC", [...(0, YT.yd)(TT.info.decoderConfig.description)]),
        vp8: Vw,
        vp9: Vw,
        av1: TT => PT("av1C", (0, yT.J)(TT.info.decoderConfig.codec)),
        prores: null
      },
      dN = (TT, wT, NT) => {
        switch (TT) {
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
            return wT
        }
        if (NT) switch (TT) {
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
        } else switch (TT) {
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
      yN = (TT, wT) => {
        switch (TT) {
          case "aac":
          case "mp3":
          case "vorbis":
            return mw;
          case "opus":
            return Rw;
          case "flac":
            return Sw;
          case "ac3":
            return Dw;
          case "eac3":
            return Mw;
          case "dts":
            return uw
        }
        if (wT) switch (TT) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return Ww
        } else switch (TT) {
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
            return Aw
        }
        return null
      },
      rN = {
        webvtt: "wvtt"
      },
      xN = {
        webvtt: TT => PT("vttC", [...YT.qd.encode(TT.info.config.description)])
      },
      YN = TT => {
        (0, YT.P)(3 === TT.length);
        let wT = 0;
        for (let NT = 0; NT < 3; NT++) wT <<= 5, wT += TT.charCodeAt(NT) - 96;
        return wT
      };
    var GN = NT(41005),
      oN = NT(41014);
    const VN = TT => {
        const wT = TT.filePos,
          NT = VT(TT, 9),
          dT = new RT.e(NT);
        if (4095 !== dT.readBits(12)) return null;
        dT.skipBits(1);
        if (0 !== dT.readBits(2)) return null;
        const yT = dT.readBits(1),
          rT = dT.readBits(2) + 1,
          xT = dT.readBits(4);
        if (15 === xT) return null;
        dT.skipBits(1);
        const YT = dT.readBits(3);
        if (0 === YT) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        dT.skipBits(1), dT.skipBits(1), dT.skipBits(1), dT.skipBits(1);
        const GT = dT.readBits(13);
        dT.skipBits(11);
        const oT = dT.readBits(2) + 1;
        if (1 !== oT) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let hT = null;
        return 1 === yT ? TT.filePos -= 2 : hT = dT.readBits(16), {
          objectType: rT,
          samplingFrequencyIndex: xT,
          channelConfiguration: YT,
          frameLength: GT,
          numberOfAacFrames: oT,
          crcCheck: hT,
          startPos: wT
        }
      },
      hN = 57600,
      mN = TT => {
        const wT = {},
          NT = TT.track;
        return void 0 !== NT.metadata.name && (wT.name = NT.metadata.name), wT
      },
      WN = function(TT, wT) {
        const NT = TT * wT;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(NT) : NT
      },
      BN = TT => {
        if (0 === TT.samples.length) return 0;
        let wT = 1 / 0,
          NT = -1 / 0;
        for (let dT = 0; dT < TT.samples.length; dT++) {
          const yT = TT.samples[dT];
          yT.timestamp < wT && (wT = yT.timestamp), yT.timestamp + yT.duration > NT && (NT = yT.timestamp + yT.duration)
        }
        return wT === 1 / 0 ? 0 : NT - wT
      };
    class FN extends BT {
      constructor(TT, wT) {
        super(TT), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new oN.e, this.auxWriter = new GN.d(this.auxTarget, !1), this.auxBoxWriter = new DT(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, YT.Gc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = wT, this.formatOptions = {
          ...wT._options
        }, this.isQuickTime = wT instanceof qN, this.isCmaf = wT instanceof PN, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (wT instanceof PN ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const TT = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((TT => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : TT instanceof oN.e)), this.boxWriter = new DT(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof oN.e && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const TT = await this.output._getInitTarget(),
            wT = new GN.d(TT, !0);
          wT.start(), this.initWriter = wT, this.initBoxWriter = new DT(wT)
        }
        const wT = this.output.tracks.some((TT => TT.isVideoTrack() && "avc" === TT.source._codec));
        {
          const TT = this.initBoxWriter ?? this.boxWriter;
          if ((0, YT.P)(TT), this.formatOptions.onFtyp && TT.writer.startTrackingWrites(), TT.writeBox((TT => {
              const wT = 512;
              return TT.isQuickTime ? PT("ftyp", [KT("qt  "), lT(wT), KT("qt  ")]) : TT.fragmented ? TT.cmaf ? PT("ftyp", [KT("iso5"), lT(wT), KT("iso5"), KT("iso6"), KT("mp41"), KT("cmfc"), KT("dash")]) : PT("ftyp", [KT("iso5"), lT(wT), KT("iso5"), KT("iso6"), KT("mp41")]) : PT("ftyp", [KT("isom"), lT(wT), KT("isom"), TT.holdsAvc ? KT("avc1") : [], KT("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: wT,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: wT,
              start: NT
            } = TT.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(wT, NT)
          }
          this.ftypSize = TT.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const NT of this.output.tracks)
            if (void 0 === NT.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, YT.P)(this.writer), (0, YT.P)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = aT(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const NT of this.output.tracks) NT.isVideoTrack() && NT.metadata.decoderConfig ? this.getVideoTrackData(NT, NT.metadata.primingPacket ?? null, {
          decoderConfig: NT.metadata.decoderConfig
        }) : NT.isAudioTrack() && NT.metadata.decoderConfig && this.getAudioTrackData(NT, NT.metadata.primingPacket ?? null, {
          decoderConfig: NT.metadata.decoderConfig
        });
        TT()
      }
      allTracksAreKnown() {
        for (const TT of this.output.tracks)
          if (!TT.source._closed && !this.trackDatas.some((wT => wT.track === TT))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const TT = this.trackDatas.map((TT => {
          if ("video" === TT.type) return TT.info.decoderConfig.codec;
          if ("audio" === TT.type) return TT.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [TT.track.source._codec]
        }));
        return (TT => {
          let wT = (TT.hasVideo ? "video/" : TT.hasAudio ? "audio/" : "application/") + (TT.isQuickTime ? "quicktime" : "mp4");
          TT.codecStrings.length > 0 && (wT += `; codecs="${[...new Set(TT.codecStrings)].join(", ")}"`);
          return wT
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((TT => "video" === TT.type)),
          hasAudio: this.trackDatas.some((TT => "audio" === TT.type)),
          codecStrings: TT
        })
      }
      getVideoTrackData(TT, wT, NT) {
        const dT = this.trackDatas.find((wT => wT.track === TT));
        if (dT) return dT;
        (0, yT._)(NT, TT.source._codec), (0, YT.P)(NT), (0, YT.P)(NT.decoderConfig);
        const rT = {
          ...NT.decoderConfig
        };
        (0, YT.P)(void 0 !== rT.codedWidth), (0, YT.P)(void 0 !== rT.codedHeight);
        let xT = !1;
        if ("avc" !== TT.source._codec || rT.description) {
          if ("hevc" === TT.source._codec && !rT.description) {
            if (!wT) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const TT = (0, FT.R)(wT.data);
            if (!TT) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            rT.description = (0, FT.vb)(TT), xT = !0
          }
        } else {
          if (!wT) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const TT = (0, FT.M)(wT.data);
          if (!TT) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          rT.description = (0, FT.tb)(TT), xT = !0
        }
        const GT = (0, YT.kb)(1 / (TT.metadata.frameRate ?? hN), 1e6).den,
          oT = rT.displayAspectWidth,
          VT = rT.displayAspectHeight,
          hT = void 0 === oT || void 0 === VT ? {
            num: 1,
            den: 1
          } : (0, YT.nd)({
            num: oT * rT.codedHeight,
            den: VT * rT.codedWidth
          }),
          mT = "ap4h" === rT.codec || "ap4x" === rT.codec,
          WT = {
            muxer: this,
            track: TT,
            type: "video",
            info: {
              width: rT.codedWidth,
              height: rT.codedHeight,
              pixelAspectRatio: hT,
              decoderConfig: rT,
              requiresAnnexBTransformation: xT,
              hasAlphaChannel: mT
            },
            timescale: GT,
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
            avgBitrate: TT.source._nominalBitrate ?? TT.metadata.averageBitrate ?? 0,
            maxBitrate: TT.source._nominalBitrate ?? TT.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(WT), this.trackDatas.sort(((TT, wT) => TT.track.id - wT.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), WT
      }
      getAudioTrackData(TT, wT, NT) {
        const rT = this.trackDatas.find((wT => wT.track === TT));
        if (rT) return rT;
        (0, yT.Y)(NT, TT.source._codec), (0, YT.P)(NT), (0, YT.P)(NT.decoderConfig);
        const xT = {
          ...NT.decoderConfig
        };
        let oT = !1;
        if ("aac" === TT.source._codec && !xT.description) {
          if (!wT) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const TT = VN(GT.tempFromBytes(wT.data));
          if (!TT) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const NT = dT.f[TT.samplingFrequencyIndex],
            yT = dT.d[TT.channelConfiguration];
          if (void 0 === NT || void 0 === yT) throw new Error("Invalid ADTS frame header.");
          xT.description = (0, dT.g)({
            objectType: TT.objectType,
            outputSampleRate: NT,
            outputNumberOfChannels: yT
          }), oT = !0
        }
        if (!wT) {
          if ("ac3" === TT.source._codec || "eac3" === TT.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === TT.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const VT = {
          muxer: this,
          track: TT,
          type: "audio",
          info: {
            numberOfChannels: NT.decoderConfig.numberOfChannels,
            sampleRate: NT.decoderConfig.sampleRate,
            decoderConfig: xT,
            requiresPcmTransformation: !this.isFragmented && yT.p.includes(TT.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: oT,
            primingPacket: wT
          },
          timescale: xT.sampleRate,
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
          avgBitrate: TT.source._nominalBitrate ?? TT.metadata.averageBitrate ?? 0,
          maxBitrate: TT.source._nominalBitrate ?? TT.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(VT), this.trackDatas.sort(((TT, wT) => TT.track.id - wT.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), VT
      }
      getSubtitleTrackData(TT, wT) {
        const NT = this.trackDatas.find((wT => wT.track === TT));
        if (NT) return NT;
        (0, yT.Z)(wT), (0, YT.P)(wT), (0, YT.P)(wT.config);
        const dT = {
          muxer: this,
          track: TT,
          type: "subtitle",
          info: {
            config: wT.config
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
          avgBitrate: TT.source._nominalBitrate ?? TT.metadata.averageBitrate ?? 0,
          maxBitrate: TT.source._nominalBitrate ?? TT.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(dT), this.trackDatas.sort(((TT, wT) => TT.track.id - wT.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), dT
      }
      async addEncodedVideoPacket(TT, wT, NT) {
        const dT = await this.mutex.acquire();
        try {
          const dT = this.getVideoTrackData(TT, wT, NT);
          let yT = wT.data;
          if (dT.info.requiresAnnexBTransformation) {
            const TT = [...(0, FT.$)(yT)].map((TT => yT.subarray(TT.offset, TT.offset + TT.length)));
            if (0 === TT.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            yT = (0, FT.z)(TT, 4)
          }
          this.validateTimestamp(dT.track, wT.timestamp, "key" === wT.type);
          const rT = this.createSampleForTrack(dT, yT, wT.timestamp, wT.duration, wT.type);
          await this.registerSample(dT, rT)
        } finally {
          dT()
        }
      }
      async addEncodedAudioPacket(TT, wT, NT) {
        const dT = await this.mutex.acquire();
        try {
          const dT = this.getAudioTrackData(TT, wT, NT);
          let rT = wT.data;
          if (dT.info.requiresAdtsStripping) {
            const TT = VN(GT.tempFromBytes(rT));
            if (!TT) throw new Error("Expected ADTS frame, didn't get one.");
            const wT = null === TT.crcCheck ? 7 : 9;
            rT = rT.subarray(wT)
          }
          this.validateTimestamp(dT.track, wT.timestamp, "key" === wT.type);
          let xT = wT.timestamp,
            YT = wT.duration;
          if (dT.info.requiresPcmTransformation) {
            const TT = (0, yT.X)(dT.info.decoderConfig.codec).sampleSize * dT.info.numberOfChannels;
            if (YT = rT.byteLength / TT / dT.info.sampleRate, null !== dT.info.expectedNextPcmPacketTimestamp) {
              const TT = xT - dT.info.expectedNextPcmPacketTimestamp;
              if (TT < .01) xT = dT.info.expectedNextPcmPacketTimestamp;
              else {
                const wT = await this.padWithSilence(dT, dT.info.expectedNextPcmPacketTimestamp, TT);
                xT = dT.info.expectedNextPcmPacketTimestamp + wT
              }
            }
            dT.info.expectedNextPcmPacketTimestamp = xT + YT
          }
          const oT = this.createSampleForTrack(dT, rT, xT, YT, wT.type);
          await this.registerSample(dT, oT)
        } finally {
          dT()
        }
      }
      async padWithSilence(TT, wT, NT) {
        const dT = WN(NT, TT.timescale);
        if (NT = dT / TT.timescale, dT > 0) {
          const {
            sampleSize: rT,
            silentValue: xT
          } = (0, yT.X)(TT.info.decoderConfig.codec), YT = dT * TT.info.numberOfChannels, GT = new Uint8Array(rT * YT).fill(xT), oT = this.createSampleForTrack(TT, new Uint8Array(GT.buffer), wT, NT, "key");
          await this.registerSample(TT, oT)
        }
        return NT
      }
      async addSubtitleCue(TT, wT, NT) {
        const dT = await this.mutex.acquire();
        try {
          const dT = this.getSubtitleTrackData(TT, NT);
          this.validateTimestamp(dT.track, wT.timestamp, !0), "webvtt" === TT.source._codec && (dT.cueQueue.push(wT), await this.processWebVTTCues(dT, wT.timestamp))
        } finally {
          dT()
        }
      }
      async processWebVTTCues(TT, wT) {
        for (; TT.cueQueue.length > 0;) {
          TT.lastCueEndTimestamp ??= Math.min(0, TT.cueQueue[0].timestamp);
          const NT = new Set([]);
          for (const oT of TT.cueQueue)(0, YT.P)(oT.timestamp <= wT), (0, YT.P)(TT.lastCueEndTimestamp <= oT.timestamp + oT.duration), NT.add(Math.max(oT.timestamp, TT.lastCueEndTimestamp)), NT.add(oT.timestamp + oT.duration);
          const dT = [...NT].sort(((TT, wT) => TT - wT)),
            yT = dT[0],
            rT = dT[1] ?? yT;
          if (wT < rT) break;
          if (TT.lastCueEndTimestamp < yT) {
            this.auxWriter.seek(0);
            const wT = nw();
            this.auxBoxWriter.writeBox(wT);
            const NT = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              dT = this.createSampleForTrack(TT, NT, TT.lastCueEndTimestamp, yT - TT.lastCueEndTimestamp, "key");
            await this.registerSample(TT, dT), TT.lastCueEndTimestamp = yT
          }
          this.auxWriter.seek(0);
          for (let wT = 0; wT < TT.cueQueue.length; wT++) {
            const NT = TT.cueQueue[wT];
            if (NT.timestamp >= rT) break;
            ST.e.lastIndex = 0;
            const dT = ST.e.test(NT.text),
              xT = NT.timestamp + NT.duration;
            let YT = TT.cueToSourceId.get(NT);
            if (void 0 === YT && rT < xT && (YT = TT.nextSourceId++, TT.cueToSourceId.set(NT, YT)), NT.notes) {
              const TT = Jw(NT.notes);
              this.auxBoxWriter.writeBox(TT)
            }
            const GT = vw(NT.text, dT ? yT : null, NT.identifier ?? null, NT.settings ?? null, YT ?? null);
            this.auxBoxWriter.writeBox(GT), xT === rT && TT.cueQueue.splice(wT--, 1)
          }
          const xT = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            GT = this.createSampleForTrack(TT, xT, yT, rT - yT, "key");
          await this.registerSample(TT, GT), TT.lastCueEndTimestamp = rT
        }
      }
      createSampleForTrack(TT, wT, NT, dT, yT) {
        return {
          timestamp: NT,
          decodeTimestamp: NT,
          duration: dT,
          data: wT,
          size: wT.byteLength,
          type: yT,
          timescaleUnitsToNextSample: WN(dT, TT.timescale)
        }
      }
      processTimestamps(TT, wT) {
        if (0 === TT.timestampProcessingQueue.length) return;
        if ("audio" === TT.type && TT.info.requiresPcmTransformation) {
          (0, YT.P)(!this.isFragmented), TT.startTimestampOffset ??= TT.timestampProcessingQueue[0].timestamp;
          let wT = 0;
          for (let NT = 0; NT < TT.timestampProcessingQueue.length; NT++) {
            const dT = TT.timestampProcessingQueue[NT];
            wT += WN(dT.duration, TT.timescale)
          }
          if (0 === TT.timeToSampleTable.length) TT.timeToSampleTable.push({
            sampleCount: wT,
            sampleDelta: 1
          });
          else {
            (0, YT.hc)(TT.timeToSampleTable).sampleCount += wT
          }
          return void(TT.timestampProcessingQueue.length = 0)
        }
        const NT = TT.timestampProcessingQueue.map((TT => TT.timestamp)).sort(((TT, wT) => TT - wT));
        this.isFragmented ? TT.startTimestampOffset ??= Math.min(NT[0], 0) : TT.startTimestampOffset ??= NT[0];
        for (let dT = 0; dT < TT.timestampProcessingQueue.length; dT++) {
          const wT = TT.timestampProcessingQueue[dT];
          wT.decodeTimestamp = NT[dT];
          const yT = WN(wT.timestamp - wT.decodeTimestamp, TT.timescale),
            rT = WN(wT.duration, TT.timescale);
          if (null !== TT.lastTimescaleUnits) {
            (0, YT.P)(TT.lastSample);
            const NT = WN(wT.decodeTimestamp, TT.timescale, !1),
              dT = Math.round(NT - TT.lastTimescaleUnits);
            if ((0, YT.P)(dT >= 0), TT.lastTimescaleUnits += dT, TT.lastSample.timescaleUnitsToNextSample = dT, !this.isFragmented) {
              let wT = (0, YT.hc)(TT.timeToSampleTable);
              if ((0, YT.P)(wT), 1 === wT.sampleCount) {
                wT.sampleDelta = dT;
                const NT = TT.timeToSampleTable[TT.timeToSampleTable.length - 2];
                NT && NT.sampleDelta === dT && (NT.sampleCount++, TT.timeToSampleTable.pop(), wT = NT)
              } else wT.sampleDelta !== dT && (wT.sampleCount--, TT.timeToSampleTable.push(wT = {
                sampleCount: 1,
                sampleDelta: dT
              }));
              wT.sampleDelta === rT ? wT.sampleCount++ : TT.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: rT
              });
              const NT = (0, YT.hc)(TT.compositionTimeOffsetTable);
              (0, YT.P)(NT), NT.sampleCompositionTimeOffset === yT ? NT.sampleCount++ : TT.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: yT
              })
            }
          } else TT.lastTimescaleUnits = WN(wT.decodeTimestamp, TT.timescale, !1), this.isFragmented || (TT.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: rT
          }), TT.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: yT
          }));
          TT.lastSample = wT
        }
        if (TT.timestampProcessingQueue.length = 0, (0, YT.P)(TT.lastSample), (0, YT.P)(null !== TT.lastTimescaleUnits), void 0 !== wT && 0 === TT.lastSample.timescaleUnitsToNextSample) {
          (0, YT.P)("key" === wT.type);
          const NT = WN(wT.timestamp, TT.timescale, !1),
            dT = Math.round(NT - TT.lastTimescaleUnits);
          TT.lastSample.timescaleUnitsToNextSample = dT
        }
      }
      async registerSample(TT, wT) {
        "key" === wT.type && this.processTimestamps(TT, wT), TT.timestampProcessingQueue.push(wT), this.isFragmented ? (TT.sampleQueue.push(wT), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(TT, wT) : await this.addSampleToTrack(TT, wT)
      }
      async addSampleToTrack(TT, wT) {
        if (!this.isFragmented && (TT.samples.push(wT), "reserve" === this.fastStart)) {
          const wT = TT.track.metadata.maximumPacketCount;
          if ((0, YT.P)(void 0 !== wT), TT.samples.length > wT) throw new Error(`Track #${TT.track.id} has already reached the maximum packet count (${wT}). Either add less packets or increase the maximum packet count.`)
        }
        let NT = !1;
        if (TT.currentChunk) {
          TT.currentChunk.startTimestamp = Math.min(TT.currentChunk.startTimestamp, wT.timestamp);
          const dT = wT.timestamp - TT.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const yT = this.trackDatas.every((NT => {
              if (TT === NT) return "key" === wT.type;
              const dT = NT.sampleQueue[0];
              return dT ? "key" === dT.type : NT.closed
            }));
            dT >= this.minimumFragmentDuration && yT && wT.timestamp > this.maxWrittenTimestamp && (NT = !0, await this.finalizeFragment())
          } else NT = dT >= .5
        } else NT = !0;
        NT && (TT.currentChunk && await this.finalizeCurrentChunk(TT), TT.currentChunk = {
          startTimestamp: wT.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, YT.P)(TT.currentChunk), TT.currentChunk.samples.push(wT), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, wT.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, wT.timestamp + wT.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, wT.timestamp))
      }
      async finalizeCurrentChunk(TT) {
        if ((0, YT.P)(!this.isFragmented), (0, YT.P)(this.writer), !TT.currentChunk) return;
        TT.finalizedChunks.push(TT.currentChunk), this.finalizedChunks.push(TT.currentChunk);
        let wT = TT.currentChunk.samples.length;
        if ("audio" === TT.type && TT.info.requiresPcmTransformation && (wT = TT.currentChunk.samples.reduce(((wT, NT) => wT + WN(NT.duration, TT.timescale)), 0)), 0 !== TT.compactlyCodedChunkTable.length && (0, YT.hc)(TT.compactlyCodedChunkTable).samplesPerChunk === wT || TT.compactlyCodedChunkTable.push({
            firstChunk: TT.finalizedChunks.length,
            samplesPerChunk: wT
          }), "in-memory" !== this.fastStart) {
          TT.currentChunk.offset = this.writer.getPos();
          for (const wT of TT.currentChunk.samples)(0, YT.P)(wT.data), this.writer.write(wT.data), wT.data = null;
          await this.writer.flush()
        } else TT.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, YT.P)(this.isFragmented), TT || this.allTracksAreKnown()) TT: for (;;) {
          let wT = null,
            NT = 1 / 0;
          for (const yT of this.trackDatas) {
            if (!TT && 0 === yT.sampleQueue.length && !yT.closed) break TT;
            yT.sampleQueue.length > 0 && yT.sampleQueue[0].timestamp < NT && (wT = yT, NT = yT.sampleQueue[0].timestamp)
          }
          if (!wT) break;
          const dT = wT.sampleQueue.shift();
          await this.addSampleToTrack(wT, dT)
        }
      }
      async finalizeFragment() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, YT.P)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const TT = this.initBoxWriter ?? this.boxWriter;
          (0, YT.P)(TT), this.formatOptions.onMoov && TT.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const wT = pT(this);
          if (TT.writeBox(wT), this.formatOptions.onMoov) {
            const {
              data: wT,
              start: NT
            } = TT.writer.stopTrackingWrites();
            this.formatOptions.onMoov(wT, NT)
          }
          if (this.isCmaf) {
            (0, YT.P)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new DT(this.writer);
            const TT = this.boxWriter.measureBox(zT()),
              wT = this.boxWriter.measureBox(sT(this, 0));
            this.segmentHeaderSize = TT + wT, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, YT.P)(this.writer), (0, YT.P)(this.boxWriter);
        const wT = this.trackDatas.filter((TT => TT.currentChunk));
        if (0 === wT.length) return void(TT && await this.writer.flush());
        const NT = this.nextFragmentNumber++,
          dT = iw(NT, wT),
          yT = this.writer.getPos(),
          rT = yT + this.boxWriter.measureBox(dT);
        let xT = rT + 8,
          GT = 1 / 0;
        for (let WT = 0; WT < wT.length; WT++) {
          const TT = wT[WT];
          (0, YT.P)(TT.currentChunk), (0, YT.P)(null !== TT.startTimestampOffset), TT.currentChunk.offset = xT, TT.currentChunk.moofOffset = yT, TT.currentChunk.trafIndex = WT, TT.currentChunk.startTimestamp -= TT.startTimestampOffset;
          for (const wT of TT.currentChunk.samples) xT += wT.size, wT.timestamp -= TT.startTimestampOffset, wT.decodeTimestamp -= TT.startTimestampOffset;
          GT = Math.min(GT, TT.currentChunk.startTimestamp)
        }
        const oT = xT - rT,
          VT = oT >= 2 ** 32;
        if (VT)
          for (const YT of wT) YT.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const hT = iw(NT, wT);
        if (this.boxWriter.writeBox(hT), this.formatOptions.onMoof) {
          const {
            data: TT,
            start: wT
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(TT, wT, GT)
        }(0, YT.P)(this.writer.getPos() === rT), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const mT = aT(VT);
        mT.size = oT, this.boxWriter.writeBox(mT), this.writer.seek(rT + (VT ? 16 : 8));
        for (const YT of wT)
          for (const TT of YT.currentChunk.samples) this.writer.write(TT.data), TT.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: TT,
            start: wT
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(TT, wT)
        }
        for (const YT of wT) YT.finalizedChunks.push(YT.currentChunk), this.finalizedChunks.push(YT.currentChunk), YT.currentChunk = null;
        TT && await this.writer.flush()
      }
      async registerSampleFastStartReserve(TT, wT) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(TT, wT)) : TT.sampleQueue.push(wT)
      }
      async createFastStartReserveMdat() {
        (0, YT.P)(this.writer), (0, YT.P)(this.boxWriter), this.ensureOneEnabledTrack();
        const TT = pT(this),
          wT = this.boxWriter.measureBox(TT) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, YT.P)(null !== this.ftypSize), this.writer.seek(this.ftypSize + wT), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = aT(!0), this.boxWriter.writeBox(this.mdat);
        for (const NT of this.trackDatas) {
          for (const TT of NT.sampleQueue) await this.addSampleToTrack(NT, TT);
          NT.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, YT.P)("reserve" === this.fastStart);
        let TT = 0;
        for (const wT of this.trackDatas) {
          const NT = wT.track.metadata.maximumPacketCount;
          (0, YT.P)(void 0 !== NT), TT += 8 * Math.ceil(2 / 3 * NT), TT += 4 * NT, TT += 8 * Math.ceil(2 / 3 * NT), TT += 12 * Math.ceil(2 / 3 * NT), TT += 4 * NT, TT += 8 * NT
        }
        return TT
      }
      async onTrackClose(TT) {
        const wT = await this.mutex.acquire(),
          NT = this.trackDatas.find((wT => wT.track === TT));
        NT && (NT.closed = !0, "subtitle" === NT.type && "webvtt" === TT.source._codec && await this.processWebVTTCues(NT, 1 / 0), this.processTimestamps(NT)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), wT()
      }
      ensureOneEnabledTrack() {
        for (const TT of ["video", "audio", "subtitle"]) {
          const wT = this.trackDatas.filter((wT => wT.type === TT));
          if (0 === wT.length) continue;
          if (!wT.some((TT => !1 !== TT.track.metadata.disposition?.default))) {
            const TT = wT[0];
            TT.track.metadata.disposition = {
              ...TT.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, YT.P)(this.isFragmented);
        const TT = await this.mutex.acquire();
        try {
          for (const TT of this.trackDatas) "subtitle" === TT.type && "webvtt" === TT.track.source._codec && await this.processWebVTTCues(TT, 1 / 0), this.processTimestamps(TT);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          TT()
        }
      }
      async finalize() {
        const TT = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const NT of this.trackDatas) NT.closed = !0, "subtitle" === NT.type && "webvtt" === NT.track.source._codec && await this.processWebVTTCues(NT, 1 / 0), this.processTimestamps(NT);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const NT of this.trackDatas) {
            await this.finalizeCurrentChunk(NT);
            const TT = BN(NT);
            if (TT > 0) {
              let wT = 0;
              for (const TT of NT.samples) wT += TT.size;
              NT.avgBitrate = Math.round(8 * wT / TT)
            } else NT.avgBitrate = 0;
            let wT = 0,
              dT = 0,
              yT = 0;
            for (let rT = 0; rT < NT.samples.length; rT++) {
              const TT = NT.samples[rT];
              for (dT += TT.size; TT.decodeTimestamp - NT.samples[wT].decodeTimestamp >= 1;) dT -= NT.samples[wT].size, wT++;
              yT = Math.max(yT, dT)
            }
            if (NT.maxBitrate = 8 * yT, null !== NT.startTimestampOffset)
              for (let rT = 0; rT < NT.samples.length; rT++) {
                const TT = NT.samples[rT];
                TT.timestamp -= NT.startTimestampOffset, TT.decodeTimestamp -= NT.startTimestampOffset
              }
          }
        if ((0, YT.P)(this.writer), (0, YT.P)(this.boxWriter), "in-memory" === this.fastStart) {
          let TT;
          this.mdat = aT(!1);
          for (let NT = 0; NT < 2; NT++) {
            const wT = pT(this),
              NT = this.boxWriter.measureBox(wT);
            TT = this.boxWriter.measureBox(this.mdat);
            let dT = this.writer.getPos() + NT + TT;
            for (const yT of this.finalizedChunks) {
              yT.offset = dT;
              for (const {
                  data: wT
                }
                of yT.samples)(0, YT.P)(wT), dT += wT.byteLength, TT += wT.byteLength
            }
            if (dT < 2 ** 32) break;
            TT >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const wT = pT(this);
          if (this.boxWriter.writeBox(wT), this.formatOptions.onMoov) {
            const {
              data: TT,
              start: wT
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(TT, wT)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = TT, this.boxWriter.writeBox(this.mdat);
          for (const NT of this.finalizedChunks)
            for (const TT of NT.samples)(0, YT.P)(TT.data), this.writer.write(TT.data), TT.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: TT,
              start: wT
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(TT, wT)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const TT = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(zT()), this.boxWriter.writeBox(sT(this, TT))
          } else {
            const TT = this.writer.getPos(),
              NT = (wT = this.trackDatas, PT("mfra", void 0, [...wT.map(aw), pw()]));
            this.boxWriter.writeBox(NT);
            const dT = this.writer.getPos() - TT;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(dT)
          }
        else {
          (0, YT.P)(this.mdat);
          const TT = this.boxWriter.offsets.get(this.mdat);
          (0, YT.P)(void 0 !== TT);
          const wT = this.writer.getPos() - TT;
          if (this.mdat.size = wT, this.mdat.largeSize = wT >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: TT,
              start: wT
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(TT, wT)
          }
          const NT = pT(this);
          if ("reserve" === this.fastStart) {
            (0, YT.P)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(NT);
            const TT = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: TT
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(NT);
          if (this.formatOptions.onMoov) {
            const {
              data: TT,
              start: wT
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(TT, wT)
          }
        }
        var wT;
        TT()
      }
    }
    class RN {
      constructor(TT) {
        this.value = TT
      }
    }
    class SN {
      constructor(TT) {
        this.value = TT
      }
    }
    class AN {
      constructor(TT) {
        this.value = TT
      }
    }
    class DN {
      constructor(TT) {
        this.value = TT
      }
    }
    var MN;
    ! function(TT) {
      TT[TT.EBML = 440786851] = "EBML", TT[TT.EBMLVersion = 17030] = "EBMLVersion", TT[TT.EBMLReadVersion = 17143] = "EBMLReadVersion", TT[TT.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", TT[TT.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", TT[TT.DocType = 17026] = "DocType", TT[TT.DocTypeVersion = 17031] = "DocTypeVersion", TT[TT.DocTypeReadVersion = 17029] = "DocTypeReadVersion", TT[TT.Void = 236] = "Void", TT[TT.Segment = 408125543] = "Segment", TT[TT.SeekHead = 290298740] = "SeekHead", TT[TT.Seek = 19899] = "Seek", TT[TT.SeekID = 21419] = "SeekID", TT[TT.SeekPosition = 21420] = "SeekPosition", TT[TT.Duration = 17545] = "Duration", TT[TT.Info = 357149030] = "Info", TT[TT.TimestampScale = 2807729] = "TimestampScale", TT[TT.MuxingApp = 19840] = "MuxingApp", TT[TT.WritingApp = 22337] = "WritingApp", TT[TT.Tracks = 374648427] = "Tracks", TT[TT.TrackEntry = 174] = "TrackEntry", TT[TT.TrackNumber = 215] = "TrackNumber", TT[TT.TrackUID = 29637] = "TrackUID", TT[TT.TrackType = 131] = "TrackType", TT[TT.FlagEnabled = 185] = "FlagEnabled", TT[TT.FlagDefault = 136] = "FlagDefault", TT[TT.FlagForced = 21930] = "FlagForced", TT[TT.FlagOriginal = 21934] = "FlagOriginal", TT[TT.FlagHearingImpaired = 21931] = "FlagHearingImpaired", TT[TT.FlagVisualImpaired = 21932] = "FlagVisualImpaired", TT[TT.FlagCommentary = 21935] = "FlagCommentary", TT[TT.FlagLacing = 156] = "FlagLacing", TT[TT.Name = 21358] = "Name", TT[TT.Language = 2274716] = "Language", TT[TT.LanguageBCP47 = 2274717] = "LanguageBCP47", TT[TT.CodecID = 134] = "CodecID", TT[TT.CodecPrivate = 25506] = "CodecPrivate", TT[TT.CodecDelay = 22186] = "CodecDelay", TT[TT.SeekPreRoll = 22203] = "SeekPreRoll", TT[TT.DefaultDuration = 2352003] = "DefaultDuration", TT[TT.Video = 224] = "Video", TT[TT.PixelWidth = 176] = "PixelWidth", TT[TT.PixelHeight = 186] = "PixelHeight", TT[TT.DisplayWidth = 21680] = "DisplayWidth", TT[TT.DisplayHeight = 21690] = "DisplayHeight", TT[TT.DisplayUnit = 21682] = "DisplayUnit", TT[TT.AlphaMode = 21440] = "AlphaMode", TT[TT.Audio = 225] = "Audio", TT[TT.SamplingFrequency = 181] = "SamplingFrequency", TT[TT.Channels = 159] = "Channels", TT[TT.BitDepth = 25188] = "BitDepth", TT[TT.SimpleBlock = 163] = "SimpleBlock", TT[TT.BlockGroup = 160] = "BlockGroup", TT[TT.Block = 161] = "Block", TT[TT.BlockAdditions = 30113] = "BlockAdditions", TT[TT.BlockMore = 166] = "BlockMore", TT[TT.BlockAdditional = 165] = "BlockAdditional", TT[TT.BlockAddID = 238] = "BlockAddID", TT[TT.BlockDuration = 155] = "BlockDuration", TT[TT.ReferenceBlock = 251] = "ReferenceBlock", TT[TT.Cluster = 524531317] = "Cluster", TT[TT.Timestamp = 231] = "Timestamp", TT[TT.Cues = 475249515] = "Cues", TT[TT.CuePoint = 187] = "CuePoint", TT[TT.CueTime = 179] = "CueTime", TT[TT.CueTrackPositions = 183] = "CueTrackPositions", TT[TT.CueTrack = 247] = "CueTrack", TT[TT.CueClusterPosition = 241] = "CueClusterPosition", TT[TT.Colour = 21936] = "Colour", TT[TT.MatrixCoefficients = 21937] = "MatrixCoefficients", TT[TT.TransferCharacteristics = 21946] = "TransferCharacteristics", TT[TT.Primaries = 21947] = "Primaries", TT[TT.Range = 21945] = "Range", TT[TT.Projection = 30320] = "Projection", TT[TT.ProjectionType = 30321] = "ProjectionType", TT[TT.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", TT[TT.ProjectionPosePitch = 30324] = "ProjectionPosePitch", TT[TT.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", TT[TT.Attachments = 423732329] = "Attachments", TT[TT.AttachedFile = 24999] = "AttachedFile", TT[TT.FileDescription = 18046] = "FileDescription", TT[TT.FileName = 18030] = "FileName", TT[TT.FileMediaType = 18016] = "FileMediaType", TT[TT.FileData = 18012] = "FileData", TT[TT.FileUID = 18094] = "FileUID", TT[TT.Chapters = 272869232] = "Chapters", TT[TT.Tags = 307544935] = "Tags", TT[TT.Tag = 29555] = "Tag", TT[TT.Targets = 25536] = "Targets", TT[TT.TargetTypeValue = 26826] = "TargetTypeValue", TT[TT.TargetType = 25546] = "TargetType", TT[TT.TagTrackUID = 25541] = "TagTrackUID", TT[TT.TagEditionUID = 25545] = "TagEditionUID", TT[TT.TagChapterUID = 25540] = "TagChapterUID", TT[TT.TagAttachmentUID = 25542] = "TagAttachmentUID", TT[TT.SimpleTag = 26568] = "SimpleTag", TT[TT.TagName = 17827] = "TagName", TT[TT.TagLanguage = 17530] = "TagLanguage", TT[TT.TagString = 17543] = "TagString", TT[TT.TagBinary = 17541] = "TagBinary", TT[TT.ContentEncodings = 28032] = "ContentEncodings", TT[TT.ContentEncoding = 25152] = "ContentEncoding", TT[TT.ContentEncodingOrder = 20529] = "ContentEncodingOrder", TT[TT.ContentEncodingScope = 20530] = "ContentEncodingScope", TT[TT.ContentCompression = 20532] = "ContentCompression", TT[TT.ContentCompAlgo = 16980] = "ContentCompAlgo", TT[TT.ContentCompSettings = 16981] = "ContentCompSettings", TT[TT.ContentEncryption = 20533] = "ContentEncryption"
    }(MN || (MN = {}));
    MN.EBML, MN.Segment, MN.SeekHead, MN.Info, MN.Cluster, MN.Tracks, MN.Cues, MN.Attachments, MN.Chapters, MN.Tags;
    const uN = TT => TT < 256 ? 1 : TT < 65536 ? 2 : TT < 1 << 24 ? 3 : TT < 2 ** 32 ? 4 : TT < 2 ** 40 ? 5 : 6,
      fN = TT => TT < 256n ? 1 : TT < 65536n ? 2 : TT < 1n << 24n ? 3 : TT < 1n << 32n ? 4 : TT < 1n << 40n ? 5 : TT < 1n << 48n ? 6 : TT < 1n << 56n ? 7 : 8,
      kN = TT => TT >= -64 && TT < 64 ? 1 : TT >= -8192 && TT < 8192 ? 2 : TT >= -1048576 && TT < 1 << 20 ? 3 : TT >= -(1 << 27) && TT < 1 << 27 ? 4 : TT >= -(2 ** 34) && TT < 2 ** 34 ? 5 : 6;
    class XN {
      constructor(TT) {
        this.writer = TT, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(TT) {
        this.helperView.setUint8(0, TT), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(TT) {
        this.helperView.setFloat32(0, TT, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(TT) {
        this.helperView.setFloat64(0, TT, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uN(TT),
          NT = 0;
        switch (wT) {
          case 6:
            this.helperView.setUint8(NT++, TT / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(NT++, TT / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(NT++, TT >> 24);
          case 3:
            this.helperView.setUint8(NT++, TT >> 16);
          case 2:
            this.helperView.setUint8(NT++, TT >> 8);
          case 1:
            this.helperView.setUint8(NT++, TT);
            break;
          default:
            throw new Error("Bad unsigned int size " + wT)
        }
        this.writer.write(this.helper.subarray(0, NT))
      }
      writeUnsignedBigInt(TT) {
        let wT = 0;
        for (let NT = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fN(TT)) - 1; NT >= 0; NT--) this.helperView.setUint8(wT++, Number(TT >> BigInt(8 * NT) & 0xffn));
        this.writer.write(this.helper.subarray(0, wT))
      }
      writeSignedInt(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kN(TT);
        TT < 0 && (TT += 2 ** (8 * wT)), this.writeUnsignedInt(TT, wT)
      }
      writeVarInt(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (TT => {
            if (TT < 127) return 1;
            if (TT < 16383) return 2;
            if (TT < 2097151) return 3;
            if (TT < 268435455) return 4;
            if (TT < 2 ** 35 - 1) return 5;
            if (TT < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + TT)
          })(TT),
          NT = 0;
        switch (wT) {
          case 1:
            this.helperView.setUint8(NT++, 128 | TT);
            break;
          case 2:
            this.helperView.setUint8(NT++, 64 | TT >> 8), this.helperView.setUint8(NT++, TT);
            break;
          case 3:
            this.helperView.setUint8(NT++, 32 | TT >> 16), this.helperView.setUint8(NT++, TT >> 8), this.helperView.setUint8(NT++, TT);
            break;
          case 4:
            this.helperView.setUint8(NT++, 16 | TT >> 24), this.helperView.setUint8(NT++, TT >> 16), this.helperView.setUint8(NT++, TT >> 8), this.helperView.setUint8(NT++, TT);
            break;
          case 5:
            this.helperView.setUint8(NT++, 8 | TT / 2 ** 32 & 7), this.helperView.setUint8(NT++, TT >> 24), this.helperView.setUint8(NT++, TT >> 16), this.helperView.setUint8(NT++, TT >> 8), this.helperView.setUint8(NT++, TT);
            break;
          case 6:
            this.helperView.setUint8(NT++, 4 | TT / 2 ** 40 & 3), this.helperView.setUint8(NT++, TT / 2 ** 32 | 0), this.helperView.setUint8(NT++, TT >> 24), this.helperView.setUint8(NT++, TT >> 16), this.helperView.setUint8(NT++, TT >> 8), this.helperView.setUint8(NT++, TT);
            break;
          default:
            throw new Error("Bad EBML varint size " + wT)
        }
        this.writer.write(this.helper.subarray(0, NT))
      }
      writeAsciiString(TT) {
        this.writer.write(new Uint8Array(TT.split("").map((TT => TT.charCodeAt(0)))))
      }
      writeEBML(TT) {
        if (null !== TT)
          if (TT instanceof Uint8Array) this.writer.write(TT);
          else if (Array.isArray(TT))
          for (const wT of TT) this.writeEBML(wT);
        else if (this.offsets.set(TT, this.writer.getPos()), this.writeUnsignedInt(TT.id), Array.isArray(TT.data)) {
          const wT = this.writer.getPos(),
            NT = -1 === TT.size ? 1 : TT.size ?? 4; - 1 === TT.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + NT);
          const dT = this.writer.getPos();
          if (this.dataOffsets.set(TT, dT), this.writeEBML(TT.data), -1 !== TT.size) {
            const TT = this.writer.getPos() - dT,
              yT = this.writer.getPos();
            this.writer.seek(wT), this.writeVarInt(TT, NT), this.writer.seek(yT)
          }
        } else if ("number" === typeof TT.data) {
          const wT = TT.size ?? uN(TT.data);
          this.writeVarInt(wT), this.writeUnsignedInt(TT.data, wT)
        } else if ("bigint" === typeof TT.data) {
          const wT = TT.size ?? fN(TT.data);
          this.writeVarInt(wT), this.writeUnsignedBigInt(TT.data, wT)
        } else if ("string" === typeof TT.data) this.writeVarInt(TT.data.length), this.writeAsciiString(TT.data);
        else if (TT.data instanceof Uint8Array) this.writeVarInt(TT.data.byteLength, TT.size), this.writer.write(TT.data);
        else if (TT.data instanceof RN) this.writeVarInt(4), this.writeFloat32(TT.data.value);
        else if (TT.data instanceof SN) this.writeVarInt(8), this.writeFloat64(TT.data.value);
        else if (TT.data instanceof AN) {
          const wT = TT.size ?? kN(TT.data.value);
          this.writeVarInt(wT), this.writeSignedInt(TT.data.value, wT)
        } else if (TT.data instanceof DN) {
          const wT = YT.qd.encode(TT.data.value);
          this.writeVarInt(wT.length), this.writer.write(wT)
        } else(0, YT.L)(TT.data)
      }
    }
    const UN = {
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
    const lN = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class bN extends BT {
      constructor(TT, wT) {
        super(TT), this.trackDatas = [], this.allTracksKnown = (0, YT.Gc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = wT
      }
      async start() {
        const TT = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new XN(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const wT of this.output.tracks) wT.isVideoTrack() && wT.metadata.decoderConfig ? this.getVideoTrackData(wT, wT.metadata.primingPacket ?? null, {
          decoderConfig: wT.metadata.decoderConfig
        }) : wT.isAudioTrack() && wT.metadata.decoderConfig && this.getAudioTrackData(wT, wT.metadata.primingPacket ?? null, {
          decoderConfig: wT.metadata.decoderConfig
        });
        TT()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const TT = {
          id: MN.EBML,
          data: [{
            id: MN.EBMLVersion,
            data: 1
          }, {
            id: MN.EBMLReadVersion,
            data: 1
          }, {
            id: MN.EBMLMaxIDLength,
            data: 4
          }, {
            id: MN.EBMLMaxSizeLength,
            data: 8
          }, {
            id: MN.DocType,
            data: this.format instanceof sN ? "webm" : "matroska"
          }, {
            id: MN.DocTypeVersion,
            data: 4
          }, {
            id: MN.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(TT), this.format._options.onEbmlHeader) {
          const {
            data: TT,
            start: wT
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(TT, wT)
        }
      }
      maybeCreateSeekHead(TT) {
        if (this.format._options.appendOnly) return;
        const wT = new Uint8Array([28, 83, 187, 107]),
          NT = new Uint8Array([21, 73, 169, 102]),
          dT = new Uint8Array([22, 84, 174, 107]),
          yT = new Uint8Array([25, 65, 164, 105]),
          rT = new Uint8Array([18, 84, 195, 103]),
          xT = {
            id: MN.SeekHead,
            data: [{
              id: MN.Seek,
              data: [{
                id: MN.SeekID,
                data: NT
              }, {
                id: MN.SeekPosition,
                size: 5,
                data: TT ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: MN.Seek,
              data: [{
                id: MN.SeekID,
                data: dT
              }, {
                id: MN.SeekPosition,
                size: 5,
                data: TT ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: MN.Seek,
              data: [{
                id: MN.SeekID,
                data: yT
              }, {
                id: MN.SeekPosition,
                size: 5,
                data: TT ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: MN.Seek,
              data: [{
                id: MN.SeekID,
                data: rT
              }, {
                id: MN.SeekPosition,
                size: 5,
                data: TT ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: MN.Seek,
              data: [{
                id: MN.SeekID,
                data: wT
              }, {
                id: MN.SeekPosition,
                size: 5,
                data: TT ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = xT
      }
      createSegmentInfo() {
        const TT = {
          id: MN.Duration,
          data: new SN(0)
        };
        this.segmentDuration = TT;
        const wT = {
          id: MN.Info,
          data: [{
            id: MN.TimestampScale,
            data: 1e6
          }, {
            id: MN.MuxingApp,
            data: AT.b
          }, {
            id: MN.WritingApp,
            data: AT.b
          }, this.format._options.appendOnly ? null : TT]
        };
        this.segmentInfo = wT
      }
      createTracks() {
        const TT = {
          id: MN.Tracks,
          data: []
        };
        this.tracksElement = TT;
        for (const wT of this.trackDatas) {
          let NT = UN[wT.track.source._codec];
          (0, YT.P)(NT), "audio" === wT.type && "dts" === wT.track.source._codec && ("dtse" === wT.info.decoderConfig.codec ? NT = "A_DTS/EXPRESS" : "dtsl" === wT.info.decoderConfig.codec && (NT = "A_DTS/LOSSLESS"));
          let dT = 0;
          if ("audio" === wT.type && "opus" === wT.track.source._codec) {
            dT = 8e7;
            const TT = wT.info.decoderConfig.description;
            if (TT) {
              const wT = (0, YT.yd)(TT),
                NT = (0, FT.lb)(wT);
              dT = Math.round(NT.preSkip / yT.l * 1e9)
            }
          }
          TT.data.push({
            id: MN.TrackEntry,
            data: [{
              id: MN.TrackNumber,
              data: wT.track.id
            }, {
              id: MN.TrackUID,
              data: wT.track.id
            }, {
              id: MN.TrackType,
              data: lN[wT.type]
            }, !1 === wT.track.metadata.disposition?.default ? {
              id: MN.FlagDefault,
              data: 0
            } : null, wT.track.metadata.disposition?.forced ? {
              id: MN.FlagForced,
              data: 1
            } : null, wT.track.metadata.disposition?.hearingImpaired ? {
              id: MN.FlagHearingImpaired,
              data: 1
            } : null, wT.track.metadata.disposition?.visuallyImpaired ? {
              id: MN.FlagVisualImpaired,
              data: 1
            } : null, wT.track.metadata.disposition?.original ? {
              id: MN.FlagOriginal,
              data: 1
            } : null, wT.track.metadata.disposition?.commentary ? {
              id: MN.FlagCommentary,
              data: 1
            } : null, {
              id: MN.FlagLacing,
              data: 0
            }, {
              id: MN.Language,
              data: wT.track.metadata.languageCode ?? YT.F
            }, {
              id: MN.CodecID,
              data: NT
            }, wT.codecPrivate ? {
              id: MN.CodecPrivate,
              data: (0, YT.yd)(wT.codecPrivate)
            } : null, dT > 0 ? {
              id: MN.SeekPreRoll,
              data: dT
            } : null, void 0 !== wT.track.metadata.name ? {
              id: MN.Name,
              data: new DN(wT.track.metadata.name)
            } : null, "video" === wT.type ? this.videoSpecificTrackInfo(wT) : null, "audio" === wT.type ? this.audioSpecificTrackInfo(wT) : null, "subtitle" === wT.type ? this.subtitleSpecificTrackInfo(wT) : null]
          })
        }
      }
      videoSpecificTrackInfo(TT) {
        const {
          frameRate: wT,
          transformationMatrix: NT
        } = TT.track.metadata, dT = [wT ? {
          id: MN.DefaultDuration,
          data: 1e9 / wT
        } : null];
        let yT, rT, xT;
        if (NT) {
          yT = (0, YT.lb)(NT);
          const TT = (0, YT.tc)((0, YT.Tc)(-yT), NT);
          rT = Math.sign(TT[0]), xT = Math.sign(TT[4]), -1 === xT && (xT = 1, rT = -rT, yT = (0, YT.vc)(yT + 180))
        } else yT = TT.track.metadata.rotation ?? 0, rT = TT.track.metadata.flip ? -1 : 1, xT = 1;
        const GT = yT ? (0, YT.vc)(-1 === rT ? yT : -yT) : 0,
          oT = Math.round(Math.acos(rT) * YT.t),
          VT = Math.round(Math.acos(xT) * YT.t),
          hT = !!TT.info.aspectRatio && TT.info.aspectRatio.num * TT.info.height !== TT.info.aspectRatio.den * TT.info.width,
          mT = TT.info.decoderConfig.colorSpace,
          WT = {
            id: MN.Video,
            data: [{
              id: MN.PixelWidth,
              data: TT.info.width
            }, {
              id: MN.PixelHeight,
              data: TT.info.height
            }, hT ? {
              id: MN.DisplayWidth,
              data: TT.info.aspectRatio.num
            } : null, hT ? {
              id: MN.DisplayHeight,
              data: TT.info.aspectRatio.den
            } : null, hT ? {
              id: MN.DisplayUnit,
              data: 3
            } : null, TT.info.alphaMode ? {
              id: MN.AlphaMode,
              data: 1
            } : null, (0, YT.fb)(mT) ? null : {
              id: MN.Colour,
              data: [{
                id: MN.MatrixCoefficients,
                data: null != mT?.matrix ? YT.p[mT.matrix] : 2
              }, {
                id: MN.TransferCharacteristics,
                data: null != mT?.transfer ? YT.z[mT.transfer] : 2
              }, {
                id: MN.Primaries,
                data: null != mT?.primaries ? YT.f[mT.primaries] : 2
              }, {
                id: MN.Range,
                data: null != mT?.fullRange ? mT.fullRange ? 2 : 1 : 0
              }]
            }, GT || oT || VT ? {
              id: MN.Projection,
              data: [{
                id: MN.ProjectionType,
                data: 0
              }, oT ? {
                id: MN.ProjectionPoseYaw,
                data: new RN(oT)
              } : null, VT ? {
                id: MN.ProjectionPosePitch,
                data: new RN(VT)
              } : null, GT ? {
                id: MN.ProjectionPoseRoll,
                data: new RN((GT + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return dT.push(WT), dT
      }
      audioSpecificTrackInfo(TT) {
        const wT = yT.p.includes(TT.track.source._codec) ? (0, yT.X)(TT.track.source._codec) : null;
        return [{
          id: MN.Audio,
          data: [{
            id: MN.SamplingFrequency,
            data: new RN(TT.info.sampleRate)
          }, {
            id: MN.Channels,
            data: TT.info.numberOfChannels
          }, wT ? {
            id: MN.BitDepth,
            data: 8 * wT.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(TT) {
        return []
      }
      maybeCreateTags() {
        const TT = [],
          wT = (wT, NT) => {
            TT.push({
              id: MN.SimpleTag,
              data: [{
                id: MN.TagName,
                data: new DN(wT)
              }, "string" === typeof NT ? {
                id: MN.TagString,
                data: new DN(NT)
              } : {
                id: MN.TagBinary,
                data: NT
              }]
            })
          },
          NT = this.output._metadataTags,
          dT = new Set;
        for (const {
            key: yT,
            value: rT
          }
          of(0, YT.ec)(NT)) switch (yT) {
          case "title":
            wT("TITLE", rT), dT.add("TITLE");
            break;
          case "description":
            wT("DESCRIPTION", rT), dT.add("DESCRIPTION");
            break;
          case "artist":
            wT("ARTIST", rT), dT.add("ARTIST");
            break;
          case "album":
            wT("ALBUM", rT), dT.add("ALBUM");
            break;
          case "albumArtist":
            wT("ALBUM_ARTIST", rT), dT.add("ALBUM_ARTIST");
            break;
          case "genre":
            wT("GENRE", rT), dT.add("GENRE");
            break;
          case "beatsPerMinute":
            wT("BPM", rT.toString()), dT.add("BPM");
            break;
          case "comment":
            wT("COMMENT", rT), dT.add("COMMENT");
            break;
          case "lyrics":
            wT("LYRICS", rT), dT.add("LYRICS");
            break;
          case "date":
            wT("DATE", rT.toISOString().slice(0, 10)), dT.add("DATE");
            break;
          case "trackNumber":
            wT("PART_NUMBER", void 0 !== NT.tracksTotal ? `${rT}/${NT.tracksTotal}` : rT.toString()), dT.add("PART_NUMBER");
            break;
          case "discNumber":
            wT("DISC", void 0 !== NT.discsTotal ? `${rT}/${NT.discsTotal}` : rT.toString()), dT.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, YT.L)(yT)
        }
        if (NT.raw)
          for (const yT in NT.raw) {
            const TT = NT.raw[yT];
            null == TT || dT.has(yT) || ("string" === typeof TT || TT instanceof Uint8Array) && wT(yT, TT)
          }
        0 !== TT.length && (this.tagsElement = {
          id: MN.Tags,
          data: [{
            id: MN.Tag,
            data: [{
              id: MN.Targets,
              data: [{
                id: MN.TargetTypeValue,
                data: 50
              }, {
                id: MN.TargetType,
                data: "MOVIE"
              }]
            }, ...TT]
          }]
        })
      }
      maybeCreateAttachments() {
        const TT = this.output._metadataTags,
          wT = [],
          NT = new Set,
          dT = TT.images ?? [];
        for (const yT of dT) {
          let TT, dT = yT.name;
          if (void 0 === dT) {
            dT = ("coverFront" === yT.kind ? "cover" : "coverBack" === yT.kind ? "back" : "image") + ((0, YT.wb)(yT.mimeType) ?? "")
          }
          for (;;) {
            TT = 0n;
            for (let wT = 0; wT < 8; wT++) TT <<= 8n, TT |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== TT && !NT.has(TT)) break
          }
          NT.add(TT), wT.push({
            id: MN.AttachedFile,
            data: [void 0 !== yT.description ? {
              id: MN.FileDescription,
              data: new DN(yT.description)
            } : null, {
              id: MN.FileName,
              data: new DN(dT)
            }, {
              id: MN.FileMediaType,
              data: yT.mimeType
            }, {
              id: MN.FileData,
              data: yT.data
            }, {
              id: MN.FileUID,
              data: TT
            }]
          })
        }
        for (const [yT, rT] of Object.entries(TT.raw ?? {})) {
          if (!(rT instanceof WT.b)) continue;
          /^\d+$/.test(yT) && (dT.find((TT => TT.mimeType === rT.mimeType && (0, YT.zd)(TT.data, rT.data))) || wT.push({
            id: MN.AttachedFile,
            data: [void 0 !== rT.description ? {
              id: MN.FileDescription,
              data: new DN(rT.description)
            } : null, {
              id: MN.FileName,
              data: new DN(rT.name ?? "")
            }, {
              id: MN.FileMediaType,
              data: rT.mimeType ?? ""
            }, {
              id: MN.FileData,
              data: rT.data
            }, {
              id: MN.FileUID,
              data: BigInt(yT)
            }]
          }))
        }
        0 !== wT.length && (this.attachmentsElement = {
          id: MN.Attachments,
          data: wT
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const TT = {
          id: MN.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = TT, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(TT), this.format._options.onSegmentHeader) {
          const {
            data: TT,
            start: wT
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(TT, wT)
        }
      }
      createCues() {
        this.cues = {
          id: MN.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, YT.P)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const TT of this.output.tracks)
          if (!TT.source._closed && !this.trackDatas.some((wT => wT.track === TT))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const TT = this.trackDatas.map((TT => {
          if ("video" === TT.type) return TT.info.decoderConfig.codec;
          if ("audio" === TT.type) return TT.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [TT.track.source._codec]
        }));
        return (TT => {
          let wT = (TT.hasVideo ? "video/" : TT.hasAudio ? "audio/" : "application/") + (TT.isWebM ? "webm" : "x-matroska");
          TT.codecStrings.length > 0 && (wT += `; codecs="${[...new Set(TT.codecStrings.filter(Boolean))].join(", ")}"`);
          return wT
        })({
          isWebM: this.format instanceof sN,
          hasVideo: this.trackDatas.some((TT => "video" === TT.type)),
          hasAudio: this.trackDatas.some((TT => "audio" === TT.type)),
          codecStrings: TT
        })
      }
      getVideoTrackData(TT, wT, NT) {
        const dT = this.trackDatas.find((wT => wT.track === TT));
        if (dT) return dT;
        (0, yT._)(NT, TT.source._codec), (0, YT.P)(NT), (0, YT.P)(NT.decoderConfig), (0, YT.P)(void 0 !== NT.decoderConfig.codedWidth), (0, YT.P)(void 0 !== NT.decoderConfig.codedHeight);
        const rT = NT.decoderConfig.displayAspectWidth,
          xT = NT.decoderConfig.displayAspectHeight,
          GT = void 0 === rT || void 0 === xT ? null : (0, YT.nd)({
            num: rT,
            den: xT
          }),
          oT = {
            track: TT,
            type: "video",
            info: {
              width: NT.decoderConfig.codedWidth,
              height: NT.decoderConfig.codedHeight,
              aspectRatio: GT,
              decoderConfig: NT.decoderConfig,
              alphaMode: TT.metadata.canBeTransparent || (wT ? !!wT.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: NT.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === TT.source._codec ? oT.codecPrivate = new Uint8Array((0, yT.N)(oT.info.decoderConfig.codec)) : "av1" === TT.source._codec ? oT.codecPrivate = new Uint8Array((0, yT.J)(oT.info.decoderConfig.codec)) : "prores" === TT.source._codec && (oT.codecPrivate = YT.qd.encode(NT.decoderConfig.codec)), this.trackDatas.push(oT), this.trackDatas.sort(((TT, wT) => TT.track.id - wT.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), oT
      }
      getAudioTrackData(TT, wT, NT) {
        const rT = this.trackDatas.find((wT => wT.track === TT));
        if (rT) return rT;
        (0, yT.Y)(NT, TT.source._codec), (0, YT.P)(NT), (0, YT.P)(NT.decoderConfig);
        const xT = {
          ...NT.decoderConfig
        };
        let oT = !1;
        if ("aac" === TT.source._codec && !xT.description) {
          if (!wT) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const TT = VN(GT.tempFromBytes(wT.data));
          if (!TT) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const NT = dT.f[TT.samplingFrequencyIndex],
            yT = dT.d[TT.channelConfiguration];
          if (void 0 === NT || void 0 === yT) throw new Error("Invalid ADTS frame header.");
          xT.description = (0, dT.g)({
            objectType: TT.objectType,
            outputSampleRate: NT,
            outputNumberOfChannels: yT
          }), oT = !0
        }
        const VT = {
          track: TT,
          type: "audio",
          info: {
            numberOfChannels: NT.decoderConfig.numberOfChannels,
            sampleRate: NT.decoderConfig.sampleRate,
            decoderConfig: xT,
            requiresAdtsStripping: oT
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: xT.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(VT), this.trackDatas.sort(((TT, wT) => TT.track.id - wT.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), VT
      }
      getSubtitleTrackData(TT, wT) {
        const NT = this.trackDatas.find((wT => wT.track === TT));
        if (NT) return NT;
        (0, yT.Z)(wT), (0, YT.P)(wT), (0, YT.P)(wT.config);
        const dT = {
          track: TT,
          type: "subtitle",
          info: {
            config: wT.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: YT.qd.encode(wT.config.description),
          closed: !1
        };
        return this.trackDatas.push(dT), this.trackDatas.sort(((TT, wT) => TT.track.id - wT.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), dT
      }
      async addEncodedVideoPacket(TT, wT, NT) {
        const dT = await this.mutex.acquire();
        try {
          const dT = this.getVideoTrackData(TT, wT, NT);
          dT.info.alphaMode ??= !!wT.sideData.alpha;
          let yT = wT.data;
          if ("prores" === TT.source._codec) {
            if (yT.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            yT = yT.subarray(8)
          }
          const rT = "key" === wT.type;
          this.validateTimestamp(dT.track, wT.timestamp, rT);
          let xT = wT.timestamp,
            GT = wT.duration;
          void 0 !== TT.metadata.frameRate && (xT = (0, YT.Xc)(xT, TT.metadata.frameRate), GT = (0, YT.Xc)(GT, TT.metadata.frameRate));
          const oT = dT.info.alphaMode ? wT.sideData.alpha ?? null : null,
            VT = this.createInternalChunk(yT, xT, GT, wT.type, oT);
          "vp9" === TT.source._codec && this.fixVP9ColorSpace(dT, VT), dT.chunkQueue.push(VT), await this.interleaveChunks()
        } finally {
          dT()
        }
      }
      async addEncodedAudioPacket(TT, wT, NT) {
        const dT = await this.mutex.acquire();
        try {
          const dT = this.getAudioTrackData(TT, wT, NT);
          let yT = wT.data;
          if (dT.info.requiresAdtsStripping) {
            const TT = VN(GT.tempFromBytes(yT));
            if (!TT) throw new Error("Expected ADTS frame, didn't get one.");
            const wT = null === TT.crcCheck ? 7 : 9;
            yT = yT.subarray(wT)
          }
          const rT = "key" === wT.type;
          this.validateTimestamp(dT.track, wT.timestamp, rT);
          const xT = this.createInternalChunk(yT, wT.timestamp, wT.duration, wT.type);
          dT.chunkQueue.push(xT), await this.interleaveChunks()
        } finally {
          dT()
        }
      }
      async addSubtitleCue(TT, wT, NT) {
        const dT = await this.mutex.acquire();
        try {
          const dT = this.getSubtitleTrackData(TT, NT);
          this.validateTimestamp(dT.track, wT.timestamp, !0);
          let yT = wT.text;
          const rT = Math.round(1e3 * wT.timestamp);
          ST.e.lastIndex = 0, yT = yT.replace(ST.e, (TT => {
            const wT = (0, ST.i)(TT.slice(1, -1)) - rT;
            return `<${(0,ST.d)(wT)}>`
          }));
          const xT = YT.qd.encode(yT),
            GT = `${wT.settings??""}\n${wT.identifier??""}\n${wT.notes??""}`,
            oT = this.createInternalChunk(xT, wT.timestamp, wT.duration, "key", GT.trim() ? YT.qd.encode(GT) : null);
          dT.chunkQueue.push(oT), await this.interleaveChunks()
        } finally {
          dT()
        }
      }
      async interleaveChunks() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (TT || this.allTracksAreKnown()) {
          TT: for (;;) {
            let wT = null,
              NT = 1 / 0;
            for (const yT of this.trackDatas) {
              if (!TT && 0 === yT.chunkQueue.length && !yT.closed) break TT;
              yT.chunkQueue.length > 0 && yT.chunkQueue[0].timestamp < NT && (wT = yT, NT = yT.chunkQueue[0].timestamp)
            }
            if (!wT) break;
            const dT = wT.chunkQueue.shift();
            this.writeBlock(wT, dT)
          }
          TT || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(TT, wT) {
        if ("key" !== wT.type) return;
        if (!TT.info.decoderConfig.colorSpace || !TT.info.decoderConfig.colorSpace.matrix) return;
        const NT = new RT.e(wT.data);
        NT.skipBits(2);
        const dT = NT.readBits(1),
          yT = (NT.readBits(1) << 1) + dT;
        3 === yT && NT.skipBits(1);
        if (NT.readBits(1)) return;
        if (0 !== NT.readBits(1)) return;
        NT.skipBits(2);
        if (4817730 !== NT.readBits(24)) return;
        yT >= 2 && NT.skipBits(1);
        const rT = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [TT.info.decoderConfig.colorSpace.matrix];
        (0, YT.Gd)(wT.data, NT.pos, NT.pos + 3, rT)
      }
      createInternalChunk(TT, wT, NT, dT) {
        return {
          data: TT,
          type: dT,
          timestamp: wT,
          duration: NT,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(TT, wT) {
        this.segment || this.createSegment();
        const NT = Math.round(1e3 * wT.timestamp),
          dT = this.trackDatas.every((NT => {
            if (TT === NT) return "key" === wT.type;
            const dT = NT.chunkQueue[0];
            return dT ? "key" === dT.type : NT.closed
          }));
        let yT = !1;
        if (this.currentCluster) {
          (0, YT.P)(null !== this.currentClusterStartMsTimestamp), (0, YT.P)(null !== this.currentClusterMaxMsTimestamp);
          const TT = NT - this.currentClusterStartMsTimestamp;
          yT = dT && NT > this.currentClusterMaxMsTimestamp && TT >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || TT > 32767
        } else yT = !0;
        yT && this.createNewCluster(NT);
        const rT = NT - this.currentClusterStartMsTimestamp;
        if (rT < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const TT = this.format instanceof sN ? "WebM" : "Matroska";
            xT.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${TT}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const GT = new Uint8Array(4),
          oT = new DataView(GT.buffer);
        oT.setUint8(0, 128 | TT.track.id), oT.setInt16(1, rT, !1);
        const VT = Math.round(1e3 * wT.duration);
        if (!!wT.additions || "subtitle" === TT.type) {
          const dT = {
            id: MN.BlockGroup,
            data: [{
              id: MN.Block,
              data: [GT, wT.data]
            }, "delta" === wT.type ? {
              id: MN.ReferenceBlock,
              data: new AN(TT.lastWrittenMsTimestamp - NT)
            } : null, wT.additions ? {
              id: MN.BlockAdditions,
              data: [{
                id: MN.BlockMore,
                data: [{
                  id: MN.BlockAddID,
                  data: 1
                }, {
                  id: MN.BlockAdditional,
                  data: wT.additions
                }]
              }]
            } : null, VT > 0 ? {
              id: MN.BlockDuration,
              data: VT
            } : null]
          };
          this.ebmlWriter.writeEBML(dT)
        } else {
          oT.setUint8(3, Number("key" === wT.type) << 7);
          const TT = {
            id: MN.SimpleBlock,
            data: [GT, wT.data]
          };
          this.ebmlWriter.writeEBML(TT)
        }
        this.startTimestamp = Math.min(this.startTimestamp, NT), this.endTimestamp = Math.max(this.endTimestamp, NT + VT), TT.lastWrittenMsTimestamp = NT, this.trackDatasInCurrentCluster.has(TT) || this.trackDatasInCurrentCluster.set(TT, {
          firstMsTimestamp: NT
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, NT)
      }
      createNewCluster(TT) {
        TT = Math.max(0, TT), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: MN.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: MN.Timestamp,
            data: TT
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = TT, this.currentClusterMaxMsTimestamp = TT, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, YT.P)(this.currentCluster), !this.format._options.appendOnly) {
          const TT = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            wT = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(TT, 5), this.writer.seek(wT)
        }
        if (this.format._options.onCluster) {
          (0, YT.P)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: TT,
            start: wT
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(TT, wT, this.currentClusterStartMsTimestamp / 1e3)
        }
        const TT = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          wT = new Map;
        for (const [dT, {
            firstMsTimestamp: yT
          }] of this.trackDatasInCurrentCluster) wT.has(yT) || wT.set(yT, []), wT.get(yT).push(dT);
        const NT = [...wT.entries()].sort(((TT, wT) => TT[0] - wT[0]));
        for (const [dT, yT] of NT)(0, YT.P)(this.cues), this.cues.data.push({
          id: MN.CuePoint,
          data: [{
            id: MN.CueTime,
            data: Math.max(0, dT)
          }, ...yT.map((wT => ({
            id: MN.CueTrackPositions,
            data: [{
              id: MN.CueTrack,
              data: wT.track.id
            }, {
              id: MN.CueClusterPosition,
              data: TT
            }]
          })))]
        })
      }
      async onTrackClose(TT) {
        const wT = await this.mutex.acquire(),
          NT = this.trackDatas.find((wT => wT.track === TT));
        NT && (NT.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), wT()
      }
      async finalize() {
        const TT = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const wT of this.trackDatas) wT.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, YT.P)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const TT = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(TT, 6);
          const wT = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new SN(wT), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, YT.P)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        TT()
      }
    }
    const gN = new Uint32Array(256);
    for (let aN = 0; aN < 256; aN++) {
      let TT = aN << 24;
      for (let wT = 0; wT < 8; wT++) TT = 2147483648 & TT ? TT << 1 ^ 79764919 : TT << 1;
      gN[aN] = TT >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const eN = new Uint32Array(256);
    for (let aN = 0; aN < 256; aN++) {
      let TT = aN << 24;
      for (let wT = 0; wT < 8; wT++) TT = 2147483648 & TT ? TT << 1 ^ 79764919 : TT << 1;
      eN[aN] = TT >>> 0 & 4294967295
    }
    const LN = TT => {
        let wT = 4294967295;
        for (let NT = 0; NT < TT.length; NT++) {
          const dT = TT[NT];
          wT = (wT << 8 ^ eN[wT >>> 24 ^ dT]) >>> 0
        }
        return wT
      },
      EN = new Uint8Array(16);
    {
      const TT = (0, YT.wd)(EN);
      EN[0] = 0, TT.setUint16(1, 45069, !1), TT.setUint16(3, 1, !1), EN[5] = 193, EN[6] = 0, EN[7] = 0, TT.setUint16(8, 1, !1), TT.setUint16(10, 61440, !1), TT.setUint32(12, LN(EN.subarray(0, 12)), !1)
    }
    var iN;
    NT(41021);
    ! function(TT) {
      TT[TT.PCM = 1] = "PCM", TT[TT.IEEE_FLOAT = 3] = "IEEE_FLOAT", TT[TT.ALAW = 6] = "ALAW", TT[TT.MULAW = 7] = "MULAW", TT[TT.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(iN || (iN = {}));
    NT(41030), NT(41040), NT(40944);
    class cN {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((TT => yT.u.includes(TT)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((TT => yT.e.includes(TT)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((TT => yT.t.includes(TT)))
      }
      _codecUnsupportedHint(TT) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class KN extends cN {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!TT || "object" !== typeof TT) throw new TypeError("options must be an object.");
        if (void 0 !== TT.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(TT.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== TT.minimumFragmentDuration && (!(0, YT.Qb)(TT.minimumFragmentDuration) || TT.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== TT.onFtyp && "function" !== typeof TT.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== TT.onMoov && "function" !== typeof TT.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== TT.onMdat && "function" !== typeof TT.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== TT.onMoof && "function" !== typeof TT.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== TT.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(TT.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = TT
      }
      getSupportedTrackCounts() {
        const TT = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: TT
          },
          audio: {
            min: 0,
            max: TT
          },
          subtitle: {
            min: 0,
            max: TT
          },
          total: {
            min: 0,
            max: TT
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
      _createMuxer(TT) {
        return new FN(TT, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class jN extends KN {
      constructor(TT) {
        super(TT)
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
        return [...yT.u, ...yT.k, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...yT.t]
      }
      _codecUnsupportedHint(TT) {
        return (new qN).getSupportedCodecs().includes(TT) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class PN extends KN {
      constructor(TT) {
        super(TT)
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
        return [...yT.u, ...yT.k, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...yT.t]
      }
    }
    class qN extends KN {
      constructor(TT) {
        super(TT)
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
        return [...yT.u, ...yT.e]
      }
      _codecUnsupportedHint(TT) {
        return (new jN).getSupportedCodecs().includes(TT) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class zN extends cN {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!TT || "object" !== typeof TT) throw new TypeError("options must be an object.");
        if (void 0 !== TT.appendOnly && "boolean" !== typeof TT.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== TT.minimumClusterDuration && (!(0, YT.Qb)(TT.minimumClusterDuration) || TT.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== TT.onEbmlHeader && "function" !== typeof TT.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== TT.onSegmentHeader && "function" !== typeof TT.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== TT.onCluster && "function" !== typeof TT.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = TT
      }
      _createMuxer(TT) {
        return new bN(TT, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const TT = 127;
        return {
          video: {
            min: 0,
            max: TT
          },
          audio: {
            min: 0,
            max: TT
          },
          subtitle: {
            min: 0,
            max: TT
          },
          total: {
            min: 0,
            max: TT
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
        return [...yT.u, ...yT.k, ...yT.p.filter((TT => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(TT))), ...yT.t]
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
    class sN extends zN {
      constructor(TT) {
        super(TT)
      }
      getSupportedCodecs() {
        return [...yT.u.filter((TT => ["vp8", "vp9", "av1"].includes(TT))), ...yT.e.filter((TT => ["opus", "vorbis"].includes(TT))), ...yT.t]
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
      _codecUnsupportedHint(TT) {
        return (new zN).getSupportedCodecs().includes(TT) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  40944: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => DT
    });
    var dT = NT(40946),
      yT = NT(40953),
      rT = NT(40956),
      xT = NT(41040),
      YT = NT(41014),
      GT = NT(41005),
      oT = NT(40989),
      VT = NT(41021),
      hT = NT(40979);
    const mT = ["video", "audio", "subtitle"];
    class WT {
      constructor(TT, wT, NT, dT, yT) {
        this.id = TT, this.output = wT, this.type = NT, this.source = dT, this.metadata = yT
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
      canBePairedWith(TT) {
        if (!(TT instanceof WT)) throw new TypeError("other must be an OutputTrack.");
        if (this === TT) return !1;
        const wT = (0, dT.ud)(this.metadata.group),
          NT = (0, dT.ud)(TT.metadata.group);
        for (const dT of wT) {
          if (this.type !== TT.type && NT.some((TT => dT === TT))) return !0;
          if (NT.some((TT => dT._pairedGroups.has(TT)))) return !0
        }
        return !1
      }
    }
    class BT extends WT {
      constructor(TT, wT, NT, dT) {
        super(TT, wT, "video", NT, dT)
      }
    }
    class FT extends WT {
      constructor(TT, wT, NT, dT) {
        super(TT, wT, "audio", NT, dT)
      }
    }
    class RT extends WT {
      constructor(TT, wT, NT, dT) {
        super(TT, wT, "subtitle", NT, dT)
      }
    }
    class ST {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(TT) {
        if (!(TT instanceof ST)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === TT) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(TT), TT._pairedGroups.add(this)
      }
    }
    const AT = TT => {
      if (!TT || "object" !== typeof TT) throw new TypeError("metadata must be an object.");
      if (void 0 !== TT.languageCode && !(0, dT.Mb)(TT.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== TT.name && "string" !== typeof TT.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== TT.disposition && (0, yT.l)(TT.disposition), void 0 !== TT.maximumPacketCount && (!Number.isInteger(TT.maximumPacketCount) || TT.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== TT.bitrate && (!Number.isFinite(TT.bitrate) || TT.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== TT.averageBitrate && (!Number.isFinite(TT.averageBitrate) || TT.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== TT.group && !(TT.group instanceof ST) && (!Array.isArray(TT.group) || TT.group.some((TT => !(TT instanceof ST))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class DT extends dT.j {
      get target() {
        const TT = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(TT);
        const wT = this._getRootTarget();
        if ((0, dT.Xb)(wT)) throw new TypeError(TT);
        return wT
      }
      constructor(TT) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new ST, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new dT.e, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !TT || "object" !== typeof TT) throw new TypeError("options must be an object.");
        if (!(TT.format instanceof rT.l)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(TT.target instanceof YT.n || TT.target instanceof YT.l)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (TT.target instanceof YT.n && this._rememberTarget(TT.target), void 0 !== TT.initTarget && !(TT.initTarget instanceof YT.n) && "function" !== typeof TT.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== TT.onFinalize && "function" !== typeof TT.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = TT.format, this.Nm = TT.target, this._onFinalize = TT.onFinalize ?? null, this._initTarget = TT.initTarget ?? null, this._initTarget instanceof YT.n && this._rememberTarget(this._initTarget), this._muxer = TT.format._createMuxer(this)
      }
      _getTargetValidated(TT) {
        (0, dT.P)(this.Nm instanceof YT.l);
        const wT = this.Nm.getTarget(TT),
          NT = TT => {
            if (!(TT instanceof YT.n)) throw new TypeError("getTarget must return a Target.");
            return TT
          };
        return (0, dT.Xb)(wT) ? wT.then(NT) : NT(wT)
      }
      async _getTarget(TT) {
        (0, dT.P)(this.Nm instanceof YT.l);
        const wT = await this._getTargetValidated(TT);
        return this._emit("target", {
          target: wT,
          request: TT,
          isRoot: TT.isRoot
        }), "canceled" === this.state ? await wT._close() : this._rememberTarget(wT), wT
      }
      _rememberTarget(TT) {
        this._unfinalizedTargets.add(TT), TT.on("finalized", (() => this._unfinalizedTargets.delete(TT)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, dT.P)(null !== this._initTarget), this._initTarget instanceof YT.n) return this._initTarget;
        const TT = await this._initTarget();
        return "canceled" === this.state ? await TT._close() : this._rememberTarget(TT), TT
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Nm instanceof YT.n) return this._emit("target", {
          target: this.Nm,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Nm, this.Nm;
        const TT = {
            path: this.Nm.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          wT = this._getTargetValidated(TT),
          NT = wT => ("canceled" === this.state ? wT._close() : this._rememberTarget(wT), this._emit("target", {
            target: wT,
            request: TT,
            isRoot: !0
          }), this._rootTarget = wT, wT);
        return (0, dT.Xb)(wT) ? this._rootTargetPromise = wT.then(NT) : NT(wT)
      }
      _getRootWriter(TT) {
        return this._rootWriterPromise ??= (async () => {
          const wT = await this._getRootTarget(),
            NT = new GT.d(wT, "boolean" === typeof TT ? TT : TT(wT));
          return NT.start(), NT
        })()
      }
      addVideoTrack(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(TT instanceof xT.n)) throw new TypeError("source must be a VideoSource.");
        if (AT(wT), void 0 !== wT.rotation && ![0, 90, 180, 270].includes(wT.rotation)) throw new TypeError(`Invalid video rotation: ${wT.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== wT.flip && "boolean" !== typeof wT.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== wT.transformationMatrix && (!Array.isArray(wT.transformationMatrix) || 9 !== wT.transformationMatrix.length || !wT.transformationMatrix.every((TT => Number.isFinite(TT))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== wT.frameRate && (!Number.isFinite(wT.frameRate) || wT.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${wT.frameRate}. Must be a positive number.`);
        if (void 0 !== wT.hasOnlyKeyPackets && "boolean" !== typeof wT.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== wT.canBeTransparent && "boolean" !== typeof wT.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== wT.decoderConfig && (0, hT._)({
            decoderConfig: wT.decoderConfig
          }, TT._codec), void 0 !== wT.primingPacket) {
          if (!(wT.primingPacket instanceof VT.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === wT.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const NT = {
          ...wT
        };
        return NT.group ??= this.defaultTrackGroup, this._addTrack(new BT(this.tracks.length + 1, this, TT, NT))
      }
      addAudioTrack(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(TT instanceof xT.c)) throw new TypeError("source must be an AudioSource.");
        if (AT(wT), void 0 !== wT.decoderConfig && (0, hT.Y)({
            decoderConfig: wT.decoderConfig
          }, TT._codec), void 0 !== wT.primingPacket) {
          if (!(wT.primingPacket instanceof VT.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === wT.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const NT = {
          ...wT
        };
        return NT.group ??= this.defaultTrackGroup, this._addTrack(new FT(this.tracks.length + 1, this, TT, NT))
      }
      addSubtitleTrack(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(TT instanceof xT.m)) throw new TypeError("source must be a SubtitleSource.");
        AT(wT);
        const NT = {
          ...wT
        };
        return NT.group ??= this.defaultTrackGroup, this._addTrack(new RT(this.tracks.length + 1, this, TT, NT))
      }
      setMetadataTags(TT) {
        if ((0, yT.k)(TT), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = TT
      }
      _addTrack(TT) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (TT.source._connectedTrack) throw new Error("Source is already used for a track.");
        const wT = this.format.getSupportedTrackCounts(),
          NT = this.tracks.reduce(((wT, NT) => wT + (NT.type === TT.type ? 1 : 0)), 0),
          dT = wT[TT.type].max;
        if (NT === dT) throw new Error(0 === dT ? `${this.format._name} does not support ${TT.type} tracks.` : `${this.format._name} does not support more than ${dT} ${TT.type} track` + (1 === dT ? "" : "s") + ".");
        const yT = wT.total.max;
        if (this.tracks.length === yT) throw new Error(`${this.format._name} does not support more than ${yT} tracks` + (1 === yT ? "" : "s") + " in total.");
        if (TT.isVideoTrack()) {
          const wT = this.format.getSupportedVideoCodecs();
          if (0 === wT.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(TT.source._codec));
          if (!wT.includes(TT.source._codec)) throw new Error(`Codec '${TT.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${wT.map((TT=>`'${TT}'`)).join(", ")}.` + this.format._codecUnsupportedHint(TT.source._codec))
        } else if (TT.isAudioTrack()) {
          const wT = this.format.getSupportedAudioCodecs();
          if (0 === wT.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(TT.source._codec));
          if (!wT.includes(TT.source._codec)) throw new Error(`Codec '${TT.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${wT.map((TT=>`'${TT}'`)).join(", ")}.` + this.format._codecUnsupportedHint(TT.source._codec))
        } else if (TT.isSubtitleTrack()) {
          const wT = this.format.getSupportedSubtitleCodecs();
          if (0 === wT.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(TT.source._codec));
          if (!wT.includes(TT.source._codec)) throw new Error(`Codec '${TT.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${wT.map((TT=>`'${TT}'`)).join(", ")}.` + this.format._codecUnsupportedHint(TT.source._codec))
        }
        return this.tracks.push(TT), TT.source._connectedTrack = TT, TT
      }
      hasEnoughTracks() {
        const TT = this.format.getSupportedTrackCounts();
        for (const NT of mT) {
          if (this.tracks.reduce(((TT, wT) => TT + (wT.type === NT ? 1 : 0)), 0) < TT[NT].min) return !1
        }
        const wT = TT.total.min;
        return !(this.tracks.length < wT)
      }
      async start() {
        const TT = this.format.getSupportedTrackCounts();
        for (const NT of mT) {
          const wT = this.tracks.reduce(((TT, wT) => TT + (wT.type === NT ? 1 : 0)), 0),
            dT = TT[NT].min;
          if (wT < dT) throw new Error(dT === TT[NT].max ? `${this.format._name} requires exactly ${dT} ${NT} track${1===dT?"":"s"}.` : `${this.format._name} requires at least ${dT} ${NT} track${1===dT?"":"s"}.`)
        }
        const wT = TT.total.min;
        if (this.tracks.length < wT) throw new Error(wT === TT.total.max ? `${this.format._name} requires exactly ${wT} track` + (1 === wT ? "" : "s") + "." : `${this.format._name} requires at least ${wT} track` + (1 === wT ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (oT.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const TT = this._mutex.acquire();
          try {
            await this._muxer.start();
            const TT = this.tracks.map((TT => TT.source._start()));
            await Promise.all(TT)
          } finally {
            (await TT)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const TT = await this._mutex.acquire();
          try {
            const TT = this.tracks.map((TT => TT.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(TT), await Promise.all([...this._unfinalizedTargets].map((TT => TT._close()))), this._unfinalizedTargets.clear()
          } finally {
            TT()
          }
        })() : void("finalized" === this.state && oT.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (oT.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const TT = await this._mutex.acquire();
          try {
            const TT = this.tracks.map((TT => TT.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(TT), await this._muxer.finalize(), this._rootWriterPromise) {
              const TT = await this._rootWriterPromise;
              TT.finalized || (await TT.flush(), await TT.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (wT) {
            throw this.state = "canceled", wT
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((TT => TT._close().catch((() => {}))))), this._unfinalizedTargets.clear(), TT()
          }
        })()
      }
    }
  },
  41021: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      f: () => yT
    });
    var dT = NT(40946);
    const yT = new Uint8Array(0);
    class rT {
      constructor(TT, wT, NT, dT) {
        let rT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          xT = arguments.length > 5 ? arguments[5] : void 0,
          YT = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = TT, this.type = wT, this.timestamp = NT, this.duration = dT, this.sequenceNumber = rT, TT === yT && void 0 === xT) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === xT && (xT = TT.byteLength), !(TT instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== wT && "delta" !== wT) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(NT)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(dT) || dT < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(rT)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(xT) || xT < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== YT && ("object" !== typeof YT || !YT)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== YT?.alpha && !(YT.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== YT?.alphaByteLength && (!Number.isInteger(YT.alphaByteLength) || YT.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = xT, this.sideData = YT ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === yT
      }
      get microsecondTimestamp() {
        return Math.trunc(dT.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(dT.w * this.duration)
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
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: TT,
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
      static fromEncodedChunk(TT, wT) {
        if (!(TT instanceof EncodedVideoChunk || TT instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const NT = new Uint8Array(TT.byteLength);
        return TT.copyTo(NT), new rT(NT, TT.type, TT.timestamp / 1e6, (TT.duration ?? 0) / 1e6, void 0, void 0, wT)
      }
      clone(TT) {
        if (void 0 !== TT && ("object" !== typeof TT || null === TT)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== TT?.data && !(TT.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== TT?.type && "key" !== TT.type && "delta" !== TT.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== TT?.timestamp && !Number.isFinite(TT.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== TT?.duration && !Number.isFinite(TT.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== TT?.sequenceNumber && !Number.isFinite(TT.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== TT?.sideData && ("object" !== typeof TT.sideData || null === TT.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new rT(TT?.data ?? this.data, TT?.type ?? this.type, TT?.timestamp ?? this.timestamp, TT?.duration ?? this.duration, TT?.sequenceNumber ?? this.sequenceNumber, this.byteLength, TT?.sideData ?? this.sideData)
      }
    }
  },
  41032: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => ET,
      e: () => WT,
      g: () => sT,
      j: () => qT,
      k: () => uT
    });
    var dT = NT(40946),
      yT = NT(40989),
      rT = function(TT, wT, NT) {
        if (null !== wT && void 0 !== wT) {
          if ("object" !== typeof wT && "function" !== typeof wT) throw new TypeError("Object expected.");
          var dT, yT;
          if (NT) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            dT = wT[Symbol.asyncDispose]
          }
          if (void 0 === dT) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            dT = wT[Symbol.dispose], NT && (yT = dT)
          }
          if ("function" !== typeof dT) throw new TypeError("Object not disposable.");
          yT && (dT = function() {
            try {
              yT.call(this)
            } catch (TT) {
              return Promise.reject(TT)
            }
          }), TT.stack.push({
            value: wT,
            dispose: dT,
            async: NT
          })
        } else NT && TT.stack.push({
          async: !0
        });
        return wT
      },
      xT = function(TT) {
        return function(wT) {
          function NT(NT) {
            wT.error = wT.hasError ? new TT(NT, wT.error, "An error was suppressed during disposal.") : NT, wT.hasError = !0
          }
          var dT, yT = 0;
          return function TT() {
            for (; dT = wT.stack.pop();) try {
              if (!dT.async && 1 === yT) return yT = 0, wT.stack.push(dT), Promise.resolve().then(TT);
              if (dT.dispose) {
                var rT = dT.dispose.call(dT.value);
                if (dT.async) return yT |= 2, Promise.resolve(rT).then(TT, (function(wT) {
                  return NT(wT), TT()
                }))
              } else yT |= 1
            } catch (xT) {
              NT(xT)
            }
            if (1 === yT) return wT.hasError ? Promise.reject(wT.error) : Promise.resolve();
            if (wT.hasError) throw wT.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(TT, wT, NT) {
        var dT = new Error(NT);
        return dT.name = "SuppressedError", dT.error = TT, dT.suppressed = wT, dT
      });
    (0, dT.zc)();
    let YT = -1 / 0,
      GT = -1 / 0,
      oT = null;
    "undefined" !== typeof FinalizationRegistry && (oT = new FinalizationRegistry((TT => {
      const wT = performance.now();
      "video" === TT.type ? (wT - YT >= 1e3 && (yT.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), YT = wT), "undefined" !== typeof VideoFrame && TT.data instanceof VideoFrame && TT.data.close()) : (wT - GT >= 1e3 && (yT.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), GT = wT), "undefined" !== typeof AudioData && TT.data instanceof AudioData && TT.data.close())
    })));
    class VT {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const hT = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      mT = new Set(hT);
    class WT {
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
        return Math.trunc(dT.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(dT.w * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(TT, wT) {
        if (this._closed = !1, TT instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && TT instanceof SharedArrayBuffer || ArrayBuffer.isView(TT)) {
          if (!wT || "object" !== typeof wT) throw new TypeError("init must be an object.");
          if (void 0 === wT.format || !mT.has(wT.format)) throw new TypeError("init.format must be one of: " + hT.join(", "));
          if (!Number.isInteger(wT.codedWidth) || wT.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(wT.codedHeight) || wT.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== wT.rotation && ![0, 90, 180, 270].includes(wT.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== wT.flip && "boolean" !== typeof wT.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(wT.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== wT.duration && (!Number.isFinite(wT.duration) || wT.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== wT.layout) {
            if (!Array.isArray(wT.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const TT of wT.layout) {
              if (!TT || "object" !== typeof TT || Array.isArray(TT)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(TT.offset) || TT.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(TT.stride) || TT.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== wT.visibleRect && (0, dT.Cd)(wT.visibleRect, "init.visibleRect"), void 0 !== wT.displayWidth && (!Number.isInteger(wT.displayWidth) || wT.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== wT.displayHeight && (!Number.isInteger(wT.displayHeight) || wT.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== wT.displayWidth !== (void 0 !== wT.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = wT.format, this.rotation = wT.rotation ?? 0, this.flip = wT.flip ?? !1, this.timestamp = wT.timestamp, this.duration = wT.duration ?? 0;
          const NT = wT.layout ?? kT(wT.format, wT.codedWidth, wT.codedHeight);
          let yT = wT.colorSpace ?? null;
          null === yT && (yT = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: wT.visibleRect?.left ?? 0,
            top: wT.visibleRect?.top ?? 0,
            width: wT.visibleRect?.width ?? wT.codedWidth,
            height: wT.visibleRect?.height ?? wT.codedHeight
          }, void 0 !== wT.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? wT.displayWidth : wT.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? wT.displayHeight : wT.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = wT._doNotCopy ? (0, dT.yd)(TT) : (0, dT.yd)(TT).slice(), this._layout = NT, this.colorSpace = new AT(yT)
        } else if ("undefined" !== typeof VideoFrame && TT instanceof VideoFrame) {
          if (void 0 !== wT?.rotation && ![0, 90, 180, 270].includes(wT.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== wT?.flip && "boolean" !== typeof wT.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== wT?.timestamp && !Number.isFinite(wT?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== wT?.duration && (!Number.isFinite(wT.duration) || wT.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== wT?.visibleRect && (0, dT.Cd)(wT.visibleRect, "init.visibleRect"), this._data = TT, this._layout = null, this.format = TT.format, this.visibleRect = {
            left: TT.visibleRect?.x ?? 0,
            top: TT.visibleRect?.y ?? 0,
            width: TT.visibleRect?.width ?? TT.codedWidth,
            height: TT.visibleRect?.height ?? TT.codedHeight
          }, this.rotation = wT?.rotation ?? 0, this.flip = wT?.flip ?? !1, this.squarePixelWidth = TT.displayWidth, this.squarePixelHeight = TT.displayHeight, this.timestamp = wT?.timestamp ?? TT.timestamp / 1e6, this.duration = wT?.duration ?? (TT.duration ?? 0) / 1e6, this.colorSpace = new AT(TT.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && TT instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && TT instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && TT instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && TT instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && TT instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && TT instanceof OffscreenCanvas) {
          if (!wT || "object" !== typeof wT) throw new TypeError("init must be an object.");
          if (void 0 !== wT.rotation && ![0, 90, 180, 270].includes(wT.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== wT.flip && "boolean" !== typeof wT.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(wT.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== wT.duration && (!Number.isFinite(wT.duration) || wT.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== wT.visibleRect && (0, dT.Cd)(wT.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new WT(new VideoFrame(TT, {
            timestamp: Math.trunc(wT.timestamp * dT.w),
            duration: Math.trunc((wT.duration ?? 0) * dT.w) || void 0,
            visibleRect: wT.visibleRect && {
              x: wT.visibleRect.left,
              y: wT.visibleRect.top,
              width: wT.visibleRect.width,
              height: wT.visibleRect.height
            }
          }), wT);
          let NT = 0,
            yT = 0;
          if ("naturalWidth" in TT ? (NT = TT.naturalWidth, yT = TT.naturalHeight) : "videoWidth" in TT ? (NT = TT.videoWidth, yT = TT.videoHeight) : "width" in TT && (NT = Number(TT.width), yT = Number(TT.height)), !NT || !yT) throw new TypeError("Could not determine dimensions.");
          const rT = wT.visibleRect ?? {
              left: 0,
              top: 0,
              width: NT,
              height: yT
            },
            xT = new OffscreenCanvas(rT.width, rT.height),
            YT = xT.getContext("2d", {
              alpha: (0, dT.Ib)(),
              willReadFrequently: !0
            });
          if (!YT) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          YT.drawImage(TT, -rT.left, -rT.top), this._data = xT, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: rT.width,
            height: rT.height
          }, this.squarePixelWidth = rT.width, this.squarePixelHeight = rT.height, this.rotation = wT.rotation ?? 0, this.flip = wT.flip ?? !1, this.timestamp = wT.timestamp, this.duration = wT.duration ?? 0, this.colorSpace = new AT({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(TT instanceof VT)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!wT || "object" !== typeof wT) throw new TypeError("init must be an object.");
          if (void 0 !== wT.rotation && ![0, 90, 180, 270].includes(wT.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== wT.flip && "boolean" !== typeof wT.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(wT.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== wT.duration && (!Number.isFinite(wT.duration) || wT.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = TT, TT._referenceCount++, this.format = TT.getFormat(), null !== this.format && !hT.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: TT.getCodedWidth(),
              height: TT.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = TT.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = TT.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = wT.rotation ?? 0, this.flip = wT.flip ?? !1, this.timestamp = wT.timestamp, this.duration = wT.duration ?? 0, this.colorSpace = TT.getColorSpace()
        }
        this.encodeOptions = wT?.encodeOptions ?? {}, this.pixelAspectRatio = (0, dT.nd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), oT?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, dT.P)(null !== this._data), this._data instanceof VT ? new WT(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : DT(this._data) ? new WT(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, dT.P)(this._layout), new WT(this._data, {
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
        })) : new WT(this._data, {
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
        this._closed || (oT?.unregister(this), this._data instanceof VT ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : DT(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (fT(TT), this._closed) throw new Error("VideoSample is closed.");
        if (null == (TT.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (DT(this._data)) return this._data.allocationSize(TT);
        return UT(this, TT).allocationSize
      }
      async copyTo(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, dT.yb)(TT)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (fT(wT), this._closed) throw new Error("VideoSample is closed.");
        if (null == (wT.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, dT.P)(null !== this._data), DT(this._data)) return this._data.copyTo(TT, wT);
        if (wT.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(wT.format)) {
          if (!(this._data instanceof VT)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const NT = this.toVideoFrame(),
              dT = await NT.copyTo(TT, wT);
            return NT.close(), dT
          } {
            const NT = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const dT = rT(NT, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, wT.colorSpace ?? "srgb"), !1);
              if (!(dT instanceof WT)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(dT.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${dT.format}' instead.`);
              return await dT.copyTo(TT, wT)
            } catch (mT) {
              NT.error = mT, NT.hasError = !0
            } finally {
              xT(NT)
            }
          }
        }
        const NT = UT(this, wT);
        (0, dT.P)(this.format);
        const yT = (0, dT.yd)(TT);
        if (yT.byteLength < NT.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${NT.allocationSize}, Available: ${yT.byteLength}`);
        const YT = XT(this.format);
        let GT;
        if (this._data instanceof VT) {
          let TT = this._data.getDataPlanes();
          if ((0, dT.Xb)(TT) && (TT = await TT), !Array.isArray(TT) || TT.some((TT => !(TT.data instanceof Uint8Array) || !Number.isInteger(TT.stride) || TT.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          GT = TT
        } else if (this._data instanceof Uint8Array)(0, dT.P)(this._layout), (0, dT.P)(this._layout.length === YT.length), GT = this._layout.map(((TT, wT) => {
          const NT = Math.ceil(this.codedHeight / YT[wT].heightDivisor);
          return {
            data: this._data.subarray(TT.offset, TT.offset + TT.stride * NT),
            stride: TT.stride
          }
        }));
        else {
          const TT = this._data.getContext("2d");
          (0, dT.P)(TT);
          const wT = TT.getImageData(0, 0, this.codedWidth, this.codedHeight);
          GT = [{
            data: (0, dT.yd)(wT.data),
            stride: 4 * this.codedWidth
          }]
        }
        const oT = [],
          hT = YT.length;
        for (let dT = 0; dT < hT; dT++) {
          const TT = NT.computedLayouts[dT],
            wT = GT[dT].stride,
            rT = GT[dT].data;
          let xT = TT.sourceTop * wT;
          xT += TT.sourceLeftBytes;
          let YT = TT.destinationOffset;
          const VT = TT.sourceWidthBytes,
            hT = {
              offset: YT,
              stride: TT.destinationStride
            };
          for (let NT = 0; NT < TT.sourceHeight; NT++) {
            if (xT + VT > rT.byteLength) throw new Error("Source buffer OOB read.");
            if (YT + VT > yT.byteLength) throw new Error("Destination buffer OOB write.");
            const NT = rT.subarray(xT, xT + VT);
            yT.set(NT, YT), xT += wT, YT += TT.destinationStride
          }
          oT.push(hT)
        }
        if (void 0 !== wT.format) {
          const TT = this.format.startsWith("RGB") !== wT.format.startsWith("RGB"),
            dT = this.format.includes("X") && wT.format.includes("A");
          if (TT || dT)
            for (let wT = 0; wT < NT.allocationSize; wT += 4) {
              if (TT) {
                const TT = yT[wT],
                  NT = yT[wT + 2];
                yT[wT] = NT, yT[wT + 2] = TT
              }
              dT && (yT[wT + 3] = 255)
            }
        }
        return oT
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, dT.P)(null !== this._data), this._data instanceof VT) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const TT = this._data.getDataPlanes();
          if ((0, dT.Xb)(TT)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const wT = TT.reduce(((TT, wT) => TT + wT.data.byteLength), 0),
            NT = new Uint8Array(wT);
          let yT = 0;
          const rT = [];
          for (const dT of TT) NT.set(dT.data, yT), rT.push(yT), yT += dT.data.byteLength;
          return new VideoFrame(NT, {
            format: this.format,
            layout: TT.map(((TT, wT) => ({
              offset: rT[wT],
              stride: TT.stride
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
        return DT(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, dT.P)(this._layout), new VideoFrame(this._data, {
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
      draw(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
        let oT = 0,
          VT = 0,
          hT = this.displayWidth,
          mT = this.displayHeight,
          WT = 0,
          BT = 0,
          FT = this.displayWidth,
          RT = this.displayHeight;
        if (void 0 !== rT ? (oT = wT, VT = NT, hT = dT, mT = yT, WT = rT, BT = xT, void 0 !== YT ? (FT = YT, RT = GT) : (FT = hT, RT = mT)) : (WT = wT, BT = NT, void 0 !== dT && (FT = dT, RT = yT)), !("undefined" !== typeof CanvasRenderingContext2D && TT instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && TT instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(oT)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(VT)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(hT) || hT < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(mT) || mT < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(WT)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(BT)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(FT) || FT < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(RT) || RT < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: oT,
          sy: VT,
          sWidth: hT,
          sHeight: mT
        } = this._unmapSourceRegion(oT, VT, hT, mT, this.rotation, this.flip));
        const ST = this.toCanvasImageSource();
        TT.save();
        const AT = WT + FT / 2,
          DT = BT + RT / 2;
        TT.translate(AT, DT), this.flip && TT.scale(-1, 1), TT.rotate(this.rotation * Math.PI / 180);
        const MT = this.rotation % 180 === 0 ? 1 : FT / RT;
        TT.scale(1 / MT, MT), TT.drawImage(ST, oT, VT, hT, mT, -FT / 2, -RT / 2, FT, RT), TT.restore()
      }
      drawWithFit(TT, wT) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && TT instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && TT instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!wT || "object" !== typeof wT) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(wT.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== wT.rotation && ![0, 90, 180, 270].includes(wT.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== wT.flip && "boolean" !== typeof wT.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== wT.crop && uT(wT.crop, "options.");
        const NT = TT.canvas.width,
          dT = TT.canvas.height,
          yT = wT.rotation ?? this.rotation,
          rT = wT.flip ?? this.flip,
          [xT, YT] = yT % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let GT, oT, VT, hT, mT = wT.crop;
        mT && (mT = MT(mT, xT, YT));
        const {
          sx: WT,
          sy: BT,
          sWidth: FT,
          sHeight: RT
        } = this._unmapSourceRegion(wT.crop?.left ?? 0, wT.crop?.top ?? 0, wT.crop?.width ?? xT, wT.crop?.height ?? YT, yT, rT);
        if ("fill" === wT.fit) GT = 0, oT = 0, VT = NT, hT = dT;
        else {
          const [TT, yT] = wT.crop ? [wT.crop.width, wT.crop.height] : [xT, YT], rT = "contain" === wT.fit ? Math.min(NT / TT, dT / yT) : Math.max(NT / TT, dT / yT);
          VT = TT * rT, hT = yT * rT, GT = (NT - VT) / 2, oT = (dT - hT) / 2
        }
        TT.save();
        const ST = yT % 180 === 0 ? 1 : VT / hT;
        TT.translate(NT / 2, dT / 2), rT && TT.scale(-1, 1), TT.rotate(yT * Math.PI / 180), TT.scale(1 / ST, ST), TT.translate(-NT / 2, -dT / 2), TT.drawImage(this.toCanvasImageSource(), WT, BT, FT, RT, GT, oT, VT, hT), TT.restore()
      }
      _unmapSourceRegion(TT, wT, NT, dT, yT, rT) {
        if (rT) {
          TT = (yT % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - TT - NT
        }
        return 90 === yT ? [TT, wT, NT, dT] = [wT, this.squarePixelHeight - TT - NT, dT, NT] : 180 === yT ? [TT, wT] = [this.squarePixelWidth - TT - NT, this.squarePixelHeight - wT - dT] : 270 === yT && ([TT, wT, NT, dT] = [this.squarePixelWidth - wT - dT, TT, dT, NT]), {
          sx: TT,
          sy: wT,
          sWidth: NT,
          sHeight: dT
        }
      }
      _drawWithFitAndMipmapping(TT, wT, NT) {
        const dT = TT.width,
          yT = TT.height,
          [rT, xT] = NT.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          YT = NT.crop ? NT.crop.width : rT,
          GT = NT.crop ? NT.crop.height : xT;
        let oT = 0;
        2 * dT < YT && 2 * yT < GT && (oT = Math.floor(Math.log2(Math.min(YT / dT, GT / yT))));
        const VT = dT * 2 ** oT,
          hT = yT * 2 ** oT,
          {
            canvas: mT,
            context: WT,
            isNew: BT
          } = oT > 0 ? ST(VT, hT) : {
            canvas: TT,
            context: wT,
            isNew: NT.targetIsFresh
          };
        WT.imageSmoothingQuality = "high", NT.fillBlack ? (WT.fillStyle = "black", WT.fillRect(0, 0, VT, hT)) : BT || WT.clearRect(0, 0, VT, hT), this.drawWithFit(WT, {
          fit: NT.fit,
          rotation: NT.rotation,
          flip: NT.flip,
          crop: NT.crop
        }), WT.globalCompositeOperation = "copy";
        for (let FT = oT; FT > 1; FT--) {
          const TT = dT * 2 ** FT,
            wT = yT * 2 ** FT;
          WT.drawImage(mT, 0, 0, TT, wT, 0, 0, TT / 2, wT / 2)
        }
        WT.globalCompositeOperation = "source-over", oT > 0 && (wT.imageSmoothingQuality = "high", wT.globalCompositeOperation = "copy", wT.drawImage(mT, 0, 0, 2 * dT, 2 * yT, 0, 0, dT, yT), wT.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, dT.P)(null !== this._data), this._data instanceof VT || this._data instanceof Uint8Array) {
          const TT = this.toVideoFrame();
          return queueMicrotask((() => TT.close())), TT
        }
        return this._data
      }
      async transform(TT) {
        if (!TT || "object" !== typeof TT) throw new TypeError("options must be an object.");
        if (void 0 !== TT.width && (!Number.isInteger(TT.width) || TT.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== TT.height && (!Number.isInteger(TT.height) || TT.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== TT.roundDimensionsTo && (!Number.isInteger(TT.roundDimensionsTo) || TT.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== TT.fit && !["fill", "contain", "cover"].includes(TT.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== TT.width && void 0 !== TT.height && void 0 === TT.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== TT.rotate && ![0, 90, 180, 270].includes(TT.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== TT.flip && "boolean" !== typeof TT.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== TT.crop && uT(TT.crop, "options."), void 0 !== TT.alpha && !["keep", "discard"].includes(TT.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: wT,
          flip: NT
        } = (0, dT.jb)(this.rotation, this.flip, TT.rotate ?? 0, TT.flip ?? !1), [yT, rT] = wT % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let xT = TT.crop;
        xT && (xT = MT(xT, yT, rT));
        const YT = xT ? xT.width : yT,
          GT = xT ? xT.height : rT,
          oT = YT / GT;
        let VT, hT;
        void 0 !== TT.width && void 0 === TT.height ? (VT = TT.width, hT = VT / oT) : void 0 === TT.width && void 0 !== TT.height ? (hT = TT.height, VT = hT * oT) : void 0 !== TT.width && void 0 !== TT.height ? (VT = TT.width, hT = TT.height) : (VT = YT, hT = GT), VT = (0, dT.Zc)(VT, TT.roundDimensionsTo ?? 1), hT = (0, dT.Zc)(hT, TT.roundDimensionsTo ?? 1);
        const mT = {
          width: VT,
          height: hT,
          fit: TT.fit ?? "fill",
          rotation: wT,
          flip: NT,
          crop: xT ?? {
            left: 0,
            top: 0,
            width: yT,
            height: rT
          },
          alpha: TT.alpha ?? "keep"
        };
        for (const WT of BT) {
          let TT = WT(this, mT);
          if ((0, dT.Xb)(TT) && (TT = await TT), null !== TT) return TT
        }
        const {
          canvas: FT,
          context: RT,
          isNew: AT
        } = ST(mT.width, mT.height);
        return this._drawWithFitAndMipmapping(FT, RT, {
          fit: mT.fit,
          rotation: mT.rotation,
          flip: mT.flip,
          crop: mT.crop,
          targetIsFresh: AT,
          fillBlack: "discard" === mT.alpha
        }), new WT(FT, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(TT) {
        if (![0, 90, 180, 270].includes(TT)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = TT
      }
      setFlip(TT) {
        if ("boolean" !== typeof TT) throw new TypeError("newFlip must be a boolean.");
        this.flip = TT
      }
      setTimestamp(TT) {
        if (!Number.isFinite(TT)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = TT
      }
      setDuration(TT) {
        if (!Number.isFinite(TT) || TT < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = TT
      }
      setEncodeOptions(TT) {
        if (!TT || "object" !== typeof TT) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = TT
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const BT = [],
      FT = [];
    let RT = 0;
    const ST = (TT, wT) => {
      for (const dT of FT)
        if (dT.canvas.width === TT && dT.canvas.height === wT) return dT.age = RT++, {
          canvas: dT.canvas,
          context: dT.context,
          isNew: !1
        };
      let NT;
      if ("undefined" !== typeof OffscreenCanvas) NT = new OffscreenCanvas(TT, wT);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        NT = document.createElement("canvas"), NT.width = TT, NT.height = wT
      }
      const yT = NT.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!yT) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return FT.length >= 3 && FT.splice((0, dT.J)(FT, (TT => TT.age)), 1), FT.push({
        canvas: NT,
        context: yT,
        age: RT++
      }), {
        canvas: NT,
        context: yT,
        isNew: !0
      }
    };
    class AT {
      constructor(TT) {
        if (void 0 !== TT) {
          if (!TT || "object" !== typeof TT) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const wT = Object.keys(dT.f);
          if (null != TT.primaries && !wT.includes(TT.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${wT.join(", ")}.`);
          const NT = Object.keys(dT.z);
          if (null != TT.transfer && !NT.includes(TT.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${NT.join(", ")}.`);
          const yT = Object.keys(dT.p);
          if (null != TT.matrix && !yT.includes(TT.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${yT.join(", ")}.`);
          if (null != TT.fullRange && "boolean" !== typeof TT.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = TT?.primaries ?? null, this.transfer = TT?.transfer ?? null, this.matrix = TT?.matrix ?? null, this.fullRange = TT?.fullRange ?? null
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
    const DT = TT => "undefined" !== typeof VideoFrame && TT instanceof VideoFrame,
      MT = (TT, wT, NT) => {
        const yT = Math.min(TT.left, wT),
          rT = Math.min(TT.top, NT),
          xT = Math.min(TT.width, wT - yT),
          YT = Math.min(TT.height, NT - rT);
        return (0, dT.P)(xT >= 0), (0, dT.P)(YT >= 0), {
          left: yT,
          top: rT,
          width: xT,
          height: YT
        }
      },
      uT = (TT, wT) => {
        if (!TT || "object" !== typeof TT) throw new TypeError(wT + "crop, when provided, must be an object.");
        if (!Number.isInteger(TT.left) || TT.left < 0) throw new TypeError(wT + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(TT.top) || TT.top < 0) throw new TypeError(wT + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(TT.width) || TT.width < 0) throw new TypeError(wT + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(TT.height) || TT.height < 0) throw new TypeError(wT + "crop.height must be a non-negative integer.")
      },
      fT = TT => {
        if (!TT || "object" !== typeof TT) throw new TypeError("options must be an object.");
        if (void 0 !== TT.colorSpace && !["display-p3", "srgb"].includes(TT.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== TT.format && "string" !== typeof TT.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== TT.layout) {
          if (!Array.isArray(TT.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const wT of TT.layout) {
            if (!wT || "object" !== typeof wT) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(wT.offset) || wT.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(wT.stride) || wT.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== TT.rect) {
          if (!TT.rect || "object" !== typeof TT.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== TT.rect.x && (!Number.isInteger(TT.rect.x) || TT.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== TT.rect.y && (!Number.isInteger(TT.rect.y) || TT.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== TT.rect.width && (!Number.isInteger(TT.rect.width) || TT.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== TT.rect.height && (!Number.isInteger(TT.rect.height) || TT.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      kT = (TT, wT, NT) => {
        const dT = XT(TT),
          yT = [];
        let rT = 0;
        for (const xT of dT) {
          const TT = Math.ceil(wT / xT.widthDivisor),
            dT = Math.ceil(NT / xT.heightDivisor),
            YT = TT * xT.sampleBytes,
            GT = YT * dT;
          yT.push({
            offset: rT,
            stride: YT
          }), rT += GT
        }
        return yT
      },
      XT = TT => {
        const wT = (TT, wT, NT, dT, yT) => {
          const rT = [{
            sampleBytes: TT,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: wT,
            widthDivisor: NT,
            heightDivisor: dT
          }, {
            sampleBytes: wT,
            widthDivisor: NT,
            heightDivisor: dT
          }];
          return yT && rT.push({
            sampleBytes: TT,
            widthDivisor: 1,
            heightDivisor: 1
          }), rT
        };
        switch (TT) {
          case "I420":
            return wT(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return wT(2, 2, 2, 2, !1);
          case "I420A":
            return wT(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return wT(2, 2, 2, 2, !0);
          case "I422":
            return wT(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return wT(2, 2, 2, 1, !1);
          case "I422A":
            return wT(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return wT(2, 2, 2, 1, !0);
          case "I444":
            return wT(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return wT(2, 2, 1, 1, !1);
          case "I444A":
            return wT(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return wT(2, 2, 1, 1, !0);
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
            (0, dT.L)(TT), (0, dT.P)(!1)
        }
      },
      UT = (TT, wT) => {
        const NT = {
            left: 0,
            top: 0,
            width: TT.codedWidth,
            height: TT.codedHeight
          },
          dT = wT.rect,
          yT = lT(NT, dT, TT.codedWidth, TT.codedHeight, TT.format),
          rT = wT.layout;
        let xT;
        if (wT.format && wT.format !== TT.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(wT.format)) throw new Error("NotSupportedError: Invalid destination format.");
          xT = wT.format
        } else xT = TT.format;
        return gT(yT, xT, rT)
      },
      lT = (TT, wT, NT, dT, yT) => {
        const rT = {
          ...TT
        };
        if (void 0 !== wT) {
          if (0 === wT.width || 0 === wT.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((wT.x || 0) + (wT.width || 0) > NT) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((wT.y || 0) + (wT.height || 0) > dT) throw new TypeError("visibleRect exceeds codedHeight.");
          rT.x = wT.x || 0, rT.y = wT.y || 0, rT.width = wT.width || 0, rT.height = wT.height || 0
        }
        if (!bT(yT, rT)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return rT
      },
      bT = (TT, wT) => {
        if (null === TT) return !0;
        const NT = XT(TT);
        for (let dT = 0; dT < NT.length; dT++) {
          const TT = NT[dT],
            yT = TT.widthDivisor,
            rT = TT.heightDivisor;
          if ((wT.x || 0) % yT !== 0) return !1;
          if ((wT.y || 0) % rT !== 0) return !1
        }
        return !0
      },
      gT = (TT, wT, NT) => {
        const dT = XT(wT),
          yT = dT.length;
        if (void 0 !== NT && NT.length !== yT) throw new TypeError(`Layout must have ${yT} planes.`);
        let rT = 0;
        const xT = [],
          YT = [];
        for (let GT = 0; GT < yT; GT++) {
          const wT = dT[GT],
            yT = wT.sampleBytes,
            oT = wT.widthDivisor,
            VT = wT.heightDivisor,
            hT = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (hT.sourceTop = Math.ceil(Math.trunc(TT.y || 0) / VT), hT.sourceHeight = Math.ceil(Math.trunc(TT.height || 0) / VT), hT.sourceLeftBytes = Math.floor(Math.trunc(TT.x || 0) / oT) * yT, hT.sourceWidthBytes = Math.floor(Math.trunc(TT.width || 0) / oT) * yT, void 0 !== NT) {
            const TT = NT[GT];
            if (TT.stride < hT.sourceWidthBytes) throw new TypeError(`Stride for plane ${GT} is too small.`);
            hT.destinationOffset = TT.offset, hT.destinationStride = TT.stride
          } else hT.destinationOffset = rT, hT.destinationStride = hT.sourceWidthBytes;
          const mT = hT.destinationStride * hT.sourceHeight + hT.destinationOffset;
          if (mT > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          YT.push(mT), rT = Math.max(rT, mT);
          for (let TT = 0; TT < GT; TT++) {
            const wT = xT[TT];
            if (!(YT[GT] <= wT.destinationOffset || YT[TT] <= hT.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          xT.push(hT)
        }
        return {
          allocationSize: rT,
          computedLayouts: xT
        }
      },
      eT = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class LT {
      constructor() {
        this._referenceCount = 0
      }
    }
    class ET {
      get microsecondTimestamp() {
        return Math.trunc(dT.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(dT.w * this.duration)
      }
      constructor(TT) {
        if (this._closed = !1, PT(TT)) {
          if (null === TT.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = TT, this.format = TT.format, this.sampleRate = TT.sampleRate, this.numberOfFrames = TT.numberOfFrames, this.numberOfChannels = TT.numberOfChannels, this.timestamp = TT.timestamp / 1e6, this.duration = TT.numberOfFrames / TT.sampleRate
        } else if (TT instanceof LT) {
          if (this._data = TT, TT._referenceCount++, this.format = TT.getFormat(), !eT.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = TT.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = TT.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = TT.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = TT.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!TT || "object" !== typeof TT) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!eT.has(TT.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(TT.sampleRate) || TT.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(TT.numberOfChannels) || 0 === TT.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(TT?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const wT = TT.data.byteLength / (iT(TT.format) * TT.numberOfChannels);
          if (!Number.isInteger(wT)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let NT;
          if (this.format = TT.format, this.sampleRate = TT.sampleRate, this.numberOfFrames = wT, this.numberOfChannels = TT.numberOfChannels, this.timestamp = TT.timestamp, this.duration = wT / TT.sampleRate, TT.data instanceof ArrayBuffer) NT = new Uint8Array(TT.data);
          else {
            if (!ArrayBuffer.isView(TT.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            NT = new Uint8Array(TT.data.buffer, TT.data.byteOffset, TT.data.byteLength)
          }
          const dT = this.numberOfFrames * this.numberOfChannels * iT(this.format);
          if (NT.byteLength < dT) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = NT
        }
        oT?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(TT) {
        if (!TT || "object" !== typeof TT) throw new TypeError("options must be an object.");
        if (!Number.isInteger(TT.planeIndex) || TT.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== TT.format && !eT.has(TT.format)) throw new TypeError("Invalid format.");
        if (void 0 !== TT.frameOffset && (!Number.isInteger(TT.frameOffset) || TT.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== TT.frameCount && (!Number.isInteger(TT.frameCount) || TT.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const wT = TT.format ?? this.format,
          NT = TT.frameOffset ?? 0;
        if (NT >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const dT = void 0 !== TT.frameCount ? TT.frameCount : this.numberOfFrames - NT;
        if (dT > this.numberOfFrames - NT) throw new RangeError("frameCount out of range");
        const yT = iT(wT),
          rT = cT(wT);
        if (rT && TT.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!rT && 0 !== TT.planeIndex) throw new RangeError("planeIndex out of range");
        return (rT ? dT : dT * this.numberOfChannels) * yT
      }
      copyTo(TT, wT) {
        if (!(0, dT.yb)(TT)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!wT || "object" !== typeof wT) throw new TypeError("options must be an object.");
        if (!Number.isInteger(wT.planeIndex) || wT.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== wT.format && !eT.has(wT.format)) throw new TypeError("Invalid format.");
        if (void 0 !== wT.frameOffset && (!Number.isInteger(wT.frameOffset) || wT.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== wT.frameCount && (!Number.isInteger(wT.frameCount) || wT.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: NT,
          frameCount: yT,
          frameOffset: rT
        } = wT;
        let {
          planeIndex: xT
        } = wT, YT = this.format;
        const GT = NT ?? this.format;
        if (!GT) throw new Error("Destination format not determined");
        const oT = this.numberOfFrames,
          VT = this.numberOfChannels,
          hT = rT ?? 0;
        if (hT >= oT) throw new RangeError("frameOffset out of range");
        const mT = void 0 !== yT ? yT : oT - hT;
        if (mT > oT - hT) throw new RangeError("frameCount out of range");
        const WT = iT(GT),
          BT = cT(GT);
        if (BT && xT >= VT) throw new RangeError("planeIndex out of range");
        if (!BT && 0 !== xT) throw new RangeError("planeIndex out of range");
        const FT = (BT ? mT : mT * VT) * WT;
        if (TT.byteLength < FT) throw new RangeError("Destination buffer is too small");
        const RT = (0, dT.wd)(TT),
          ST = jT(GT);
        if (PT(this._data)) {
          if ((0, dT.$b)() && VT > 2 && GT !== YT) return void zT(this._data, RT, YT, GT, VT, xT, hT, mT);
          try {
            return void this._data.copyTo(TT, {
              planeIndex: xT,
              frameOffset: hT,
              frameCount: mT,
              format: GT
            })
          } catch (kT) {
            if ("f32-planar" === GT) throw kT;
            YT = "f32-planar"
          }
        }
        const AT = KT(YT),
          DT = iT(YT),
          MT = cT(YT);
        let uT;
        if (this._data instanceof LT) {
          const TT = TT => {
            const wT = this._data.getDataPlane(TT);
            if (!(wT instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const NT = oT * DT * (MT ? 1 : VT);
            if (wT.byteLength !== NT) throw new TypeError(`Data plane ${TT} has invalid size. Expected exactly ${NT} bytes, got ${wT.byteLength} bytes.`);
            return wT
          };
          if (MT)
            if (BT) uT = TT(xT), xT = 0;
            else {
              uT = new Uint8Array(oT * DT * VT);
              for (let wT = 0; wT < VT; wT++) {
                const NT = TT(wT);
                uT.set(NT, wT * oT * DT)
              }
            }
          else uT = TT(0)
        } else if (this._data instanceof Uint8Array) uT = this._data;
        else if ((0, dT.P)("f32-planar" === YT), BT) uT = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: xT
        })), this._data.copyTo(uT, {
          format: "f32-planar",
          planeIndex: xT
        }), xT = 0;
        else {
          uT = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * VT);
          for (let TT = 0; TT < VT; TT++) this._data.copyTo(uT.subarray(TT * oT * DT, (TT + 1) * oT * DT), {
            format: "f32-planar",
            planeIndex: TT
          })
        }
        const fT = (0, dT.wd)(uT);
        for (let dT = 0; dT < mT; dT++)
          if (BT) {
            let TT;
            TT = MT ? (xT * oT + (dT + hT)) * DT : ((dT + hT) * VT + xT) * DT;
            ST(RT, dT * WT, AT(fT, TT))
          } else
            for (let TT = 0; TT < VT; TT++) {
              let wT;
              wT = MT ? (TT * oT + (dT + hT)) * DT : ((dT + hT) * VT + TT) * DT;
              ST(RT, (dT * VT + TT) * WT, AT(fT, wT))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof LT) {
          const TT = new ET(this._data);
          return TT.setTimestamp(this.timestamp), TT
        }
        if (PT(this._data)) {
          const TT = new ET(this._data.clone());
          return TT.setTimestamp(this.timestamp), TT
        }
        return new ET({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(TT) || TT < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(wT) || wT < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (TT > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (wT > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (wT < TT) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const NT = wT - TT,
          dT = iT(this.format);
        let yT;
        if (cT(this.format)) {
          const wT = NT * dT;
          if (yT = new Uint8Array(wT * this.numberOfChannels), NT > 0)
            for (let dT = 0; dT < this.numberOfChannels; dT++) this.copyTo(yT.subarray(dT * wT, (dT + 1) * wT), {
              planeIndex: dT,
              format: this.format,
              frameOffset: TT,
              frameCount: NT
            })
        } else yT = new Uint8Array(NT * this.numberOfChannels * dT), NT > 0 && this.copyTo(yT, {
          planeIndex: 0,
          format: this.format,
          frameOffset: TT,
          frameCount: NT
        });
        return new ET({
          data: yT,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + TT / this.sampleRate
        })
      }
      close() {
        this._closed || (oT?.unregister(this), this._data instanceof LT ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : PT(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof LT ? this._createAudioDataFromData() : PT(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (cT(this.format)) {
          const TT = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            wT = new ArrayBuffer(TT * this.numberOfChannels);
          for (let NT = 0; NT < this.numberOfChannels; NT++) this.copyTo(new Uint8Array(wT, NT * TT, TT), {
            planeIndex: NT,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: wT
          })
        } {
          const TT = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(TT, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: TT
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const TT = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          wT = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let NT = 0; NT < this.numberOfChannels; NT++) this.copyTo(wT, {
          planeIndex: NT,
          format: "f32-planar"
        }), TT.copyToChannel(wT, NT);
        return TT
      }
      setTimestamp(TT) {
        if (!Number.isFinite(TT)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = TT
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(TT, wT) {
        if (!(TT instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const NT = TT.numberOfChannels,
          dT = TT.sampleRate,
          yT = TT.length,
          rT = Math.floor(24e4 / NT);
        let xT = 0,
          YT = yT;
        for (; YT > 0;) {
          const yT = Math.min(rT, YT),
            GT = new Float32Array(NT * yT);
          for (let wT = 0; wT < NT; wT++) TT.copyFromChannel(GT.subarray(wT * yT, (wT + 1) * yT), wT, xT);
          yield new ET({
            format: "f32-planar",
            sampleRate: dT,
            numberOfFrames: yT,
            numberOfChannels: NT,
            timestamp: wT + xT / dT,
            data: GT
          }), xT += yT, YT -= yT
        }
      }
      static fromAudioBuffer(TT, wT) {
        if (!(TT instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const NT = TT.numberOfChannels,
          dT = TT.sampleRate,
          yT = TT.length,
          rT = Math.floor(24e4 / NT);
        let xT = 0,
          YT = yT;
        const GT = [];
        for (; YT > 0;) {
          const yT = Math.min(rT, YT),
            oT = new Float32Array(NT * yT);
          for (let wT = 0; wT < NT; wT++) TT.copyFromChannel(oT.subarray(wT * yT, (wT + 1) * yT), wT, xT);
          const VT = new ET({
            format: "f32-planar",
            sampleRate: dT,
            numberOfFrames: yT,
            numberOfChannels: NT,
            timestamp: wT + xT / dT,
            data: oT
          });
          GT.push(VT), xT += yT, YT -= yT
        }
        return GT
      }
    }
    const iT = TT => {
        switch (TT) {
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
      cT = TT => {
        switch (TT) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      KT = TT => {
        switch (TT) {
          case "u8":
          case "u8-planar":
            return (TT, wT) => (TT.getUint8(wT) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (TT, wT) => TT.getInt16(wT, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (TT, wT) => TT.getInt32(wT, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (TT, wT) => TT.getFloat32(wT, !0)
        }
      },
      jT = TT => {
        switch (TT) {
          case "u8":
          case "u8-planar":
            return (TT, wT, NT) => TT.setUint8(wT, (0, dT._)(Math.round(128 * NT) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (TT, wT, NT) => TT.setInt16(wT, (0, dT._)(Math.round(32768 * NT), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (TT, wT, NT) => TT.setInt32(wT, (0, dT._)(Math.round(2147483648 * NT), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (TT, wT, NT) => TT.setFloat32(wT, NT, !0)
        }
      },
      PT = TT => "undefined" !== typeof AudioData && TT instanceof AudioData,
      qT = TT => {
        switch (TT) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return TT
        }
      },
      zT = (TT, wT, NT, yT, rT, xT, YT, GT) => {
        const oT = KT(NT),
          VT = jT(yT),
          hT = iT(NT),
          mT = iT(yT),
          WT = cT(NT);
        if (cT(yT))
          if (WT) {
            const yT = new ArrayBuffer(GT * hT),
              rT = (0, dT.wd)(yT);
            TT.copyTo(yT, {
              planeIndex: xT,
              frameOffset: YT,
              frameCount: GT,
              format: NT
            });
            for (let TT = 0; TT < GT; TT++) {
              VT(wT, TT * mT, oT(rT, TT * hT))
            }
          } else {
            const yT = new ArrayBuffer(GT * rT * hT),
              WT = (0, dT.wd)(yT);
            TT.copyTo(yT, {
              planeIndex: 0,
              frameOffset: YT,
              frameCount: GT,
              format: NT
            });
            for (let TT = 0; TT < GT; TT++) {
              VT(wT, TT * mT, oT(WT, (TT * rT + xT) * hT))
            }
          }
        else if (WT) {
          const yT = new ArrayBuffer(GT * hT),
            xT = (0, dT.wd)(yT);
          for (let dT = 0; dT < rT; dT++) {
            TT.copyTo(yT, {
              planeIndex: dT,
              frameOffset: YT,
              frameCount: GT,
              format: NT
            });
            for (let TT = 0; TT < GT; TT++) {
              VT(wT, (TT * rT + dT) * mT, oT(xT, TT * hT))
            }
          }
        } else {
          const yT = new ArrayBuffer(GT * rT * hT),
            xT = (0, dT.wd)(yT);
          TT.copyTo(yT, {
            planeIndex: 0,
            frameOffset: YT,
            frameCount: GT,
            format: NT
          });
          for (let TT = 0; TT < GT; TT++)
            for (let NT = 0; NT < rT; NT++) {
              const dT = TT * rT + NT;
              VT(wT, dT * mT, oT(xT, dT * hT))
            }
        }
      },
      sT = (TT, wT) => {
        const NT = TT.allocationSize({
            format: wT,
            planeIndex: 0
          }),
          dT = new ArrayBuffer(NT);
        return TT.copyTo(dT, {
          format: wT,
          planeIndex: 0
        }), new ET({
          data: dT,
          format: wT,
          numberOfChannels: TT.numberOfChannels,
          sampleRate: TT.sampleRate,
          timestamp: TT.timestamp,
          duration: TT.duration
        })
      }
  },
  41002: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      d: () => oT,
      e: () => rT,
      i: () => GT
    });
    const dT = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      yT = /^WEBVTT(.|\n)*?\n{2}/,
      rT = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class xT {
      constructor(TT) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = TT
      }
      parse(TT) {
        let wT;
        if (TT = TT.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), dT.lastIndex = 0, !this.preambleText) {
          if (!yT.test(TT)) throw new Error("WebVTT preamble incorrect.");
          wT = dT.exec(TT);
          const NT = TT.slice(0, wT?.index ?? TT.length).trimEnd();
          if (!NT) throw new Error("No WebVTT preamble provided.");
          this.preambleText = NT, wT && (TT = TT.slice(wT.index), dT.lastIndex = 0)
        }
        for (; wT = dT.exec(TT);) {
          const NT = TT.slice(0, wT.index),
            yT = wT[1],
            rT = wT.index + wT[0].length,
            xT = TT.indexOf("\n", rT) + 1,
            YT = TT.slice(rT, xT).trim();
          let oT = TT.indexOf("\n\n", rT); - 1 === oT && (oT = TT.length);
          const VT = GT(wT[2]),
            hT = GT(wT[3]) - VT,
            mT = TT.slice(xT, oT).trim();
          TT = TT.slice(oT).trimStart(), dT.lastIndex = 0;
          const WT = {
              timestamp: VT / 1e3,
              duration: hT / 1e3,
              text: mT,
              identifier: yT,
              settings: YT,
              notes: NT
            },
            BT = {};
          this.preambleEmitted || (BT.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(WT, BT)
        }
      }
    }
    const YT = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      GT = TT => {
        const wT = YT.exec(TT);
        if (!wT) throw new Error("Expected match.");
        return 36e5 * Number(wT[1] || "0") + 6e4 * Number(wT[2]) + 1e3 * Number(wT[3]) + Number(wT[4])
      },
      oT = TT => {
        const wT = Math.floor(TT / 36e5),
          NT = Math.floor(TT % 36e5 / 6e4),
          dT = Math.floor(TT % 6e4 / 1e3),
          yT = TT % 1e3;
        return wT.toString().padStart(2, "0") + ":" + NT.toString().padStart(2, "0") + ":" + dT.toString().padStart(2, "0") + "." + yT.toString().padStart(3, "0")
      }
  },
  41014: (TT, wT, NT) => {
    var dT;
    NT.d(wT, {
      e: () => oT,
      h: () => VT,
      l: () => mT,
      n: () => xT
    });
    var yT = NT(41016),
      rT = NT(40946);
    "undefined" !== typeof(dT || (dT = NT.t(yT, 2))) && (dT || (dT = NT.t(yT, 2)));
    class xT extends rT.j {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(TT) {
        !1 !== this._monotonicity && (this._monotonicity = TT)
      }
      _dispatchWrite(TT, wT) {
        this.onwrite?.(TT, wT), this._emit("write", {
          start: TT,
          end: wT
        })
      }
      slice(TT) {
        if (!Number.isInteger(TT) || TT < 0) throw new TypeError("offset must be a non-negative integer.");
        return new hT(this, TT)
      }
    }
    const YT = 65536,
      GT = 2 ** 32;
    class oT extends xT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !TT || "object" !== typeof TT) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== TT.onFinalize && "function" !== typeof TT.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = TT, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(YT, {
            maxByteLength: GT
          })
        } catch {
          this._buffer = new ArrayBuffer(YT), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(YT);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(TT) {
        let wT = this._buffer.byteLength;
        for (; wT < TT;) wT *= 2;
        if (wT !== this._buffer.byteLength) {
          if (wT > GT) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(wT);
          else {
            const TT = new ArrayBuffer(wT),
              NT = new Uint8Array(TT);
            NT.set(this._bytes, 0), this._buffer = TT, this._bytes = NT
          }
        }
      }
      _start() {}
      _write(TT, wT) {
        this._ensureSize(wT + TT.byteLength), this._bytes.set(TT, wT), this._maxPos = Math.max(this._maxPos, wT + TT.byteLength), this._dispatchWrite(wT, wT + TT.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(TT, wT) {
        return this._bytes.slice(TT, wT)
      }
    }
    class VT extends xT {
      _start() {}
      _write(TT, wT) {
        this._dispatchWrite(wT, wT + TT.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class hT extends xT {
      constructor(TT, wT) {
        super(), this._baseTarget = TT, this._offset = wT
      }
      _start() {}
      _write(TT, wT) {
        this._baseTarget._write(TT, this._offset + wT), this._dispatchWrite(wT, wT + TT.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(TT) {
        super._setMonotonicity(TT), this._baseTarget._setMonotonicity(TT)
      }
    }
    class mT {
      constructor(TT, wT) {
        if (this.rootPath = TT, this.getTarget = wT, "string" !== typeof TT) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof wT) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  40993: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT
    });
    const dT = "Mediabunny v1.61.3"
  },
  41005: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT
    });
    var dT = NT(40946);
    class yT {
      constructor(TT, wT) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, TT._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = TT, TT._setMonotonicity(wT), TT._writerAcquired = !0
      }
      start() {
        (0, dT.P)(!this.started), this.target._start(), this.started = !0
      }
      write(TT) {
        (0, dT.P)(this.started && !this.finalized), this.maybeTrackWrites(TT), this.target._write(TT, this.pos), this.pos += TT.byteLength
      }
      seek(TT) {
        this.pos = TT
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, dT.P)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, dT.P)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(TT) {
        if (!this.trackedWrites) return;
        let wT = this.getPos();
        if (wT < this.trackedStart) {
          if (wT + TT.byteLength <= this.trackedStart) return;
          TT = TT.subarray(this.trackedStart - wT), wT = 0
        }
        const NT = wT + TT.byteLength - this.trackedStart;
        let dT = this.trackedWrites.byteLength;
        for (; dT < NT;) dT *= 2;
        if (dT !== this.trackedWrites.byteLength) {
          const TT = new Uint8Array(dT);
          TT.set(this.trackedWrites, 0), this.trackedWrites = TT
        }
        this.trackedWrites.set(TT, wT - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, wT + TT.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const TT = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, TT
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);