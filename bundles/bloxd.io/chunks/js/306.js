/*! For license information please see awn0ps.306.b10d5a0d.chunk.js.LICENSE.txt */
export const id = 306;
export const ids = [306];
export const modules = {
  42384: (ww, Pw, Uw) => {
    function Fw() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Dw(ww) {
      return ww instanceof Uint8Array && (!Fw() || !Buffer.isBuffer(ww))
    }

    function uw(ww) {
      return ww instanceof ArrayBuffer
    }

    function jw(ww) {
      return !!Fw() && Buffer.isBuffer(ww)
    }
    var pw = Uw(42390).c,
      ow = Uw(42394).d,
      Lw = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Pw.c = function(ww) {
      if (!Dw(ww) && !uw(ww) && !jw(ww)) throw new TypeError(Lw);
      var Pw = !1,
        Uw = !1;
      Dw(ww) ? Pw = !0 : uw(ww) && (Uw = !0, ww = new Uint8Array(ww));
      var Fw, pw, Kw, tw = new ow(ww),
        ew = tw.maxCompressedLength();
      if (Pw ? (Fw = new Uint8Array(ew), Kw = tw.compressToBuffer(Fw)) : Uw ? (Fw = new ArrayBuffer(ew), pw = new Uint8Array(Fw), Kw = tw.compressToBuffer(pw)) : (Fw = Buffer.alloc(ew), Kw = tw.compressToBuffer(Fw)), !Fw.slice) {
        var Qw = new Uint8Array(Array.prototype.slice.call(Fw, 0, Kw));
        if (Pw) return Qw;
        if (Uw) return Qw.buffer;
        throw new Error("Not implemented")
      }
      return Fw.slice(0, Kw)
    }
  },
  42394: (ww, Pw) => {
    var Uw = new Array(15);

    function Fw(ww, Pw) {
      return 506832829 * ww >>> Pw
    }

    function Dw(ww, Pw) {
      return ww[Pw] + (ww[Pw + 1] << 8) + (ww[Pw + 2] << 16) + (ww[Pw + 3] << 24)
    }

    function uw(ww, Pw, Uw) {
      return ww[Pw] === ww[Uw] && ww[Pw + 1] === ww[Uw + 1] && ww[Pw + 2] === ww[Uw + 2] && ww[Pw + 3] === ww[Uw + 3]
    }

    function jw(ww, Pw, Uw, Fw, Dw) {
      return Uw <= 60 ? (Fw[Dw] = Uw - 1 << 2, Dw += 1) : Uw < 256 ? (Fw[Dw] = 240, Fw[Dw + 1] = Uw - 1, Dw += 2) : (Fw[Dw] = 244, Fw[Dw + 1] = Uw - 1 & 255, Fw[Dw + 2] = Uw - 1 >>> 8, Dw += 3),
        function(ww, Pw, Uw, Fw, Dw) {
          var uw;
          for (uw = 0; uw < Dw; uw++) Uw[Fw + uw] = ww[Pw + uw]
        }(ww, Pw, Fw, Dw, Uw), Dw + Uw
    }

    function pw(ww, Pw, Uw, Fw) {
      return Fw < 12 && Uw < 2048 ? (ww[Pw] = 1 + (Fw - 4 << 2) + (Uw >>> 8 << 5), ww[Pw + 1] = 255 & Uw, Pw + 2) : (ww[Pw] = 2 + (Fw - 1 << 2), ww[Pw + 1] = 255 & Uw, ww[Pw + 2] = Uw >>> 8, Pw + 3)
    }

    function ow(ww, Pw, Uw, Fw) {
      for (; Fw >= 68;) Pw = pw(ww, Pw, Uw, 64), Fw -= 64;
      return Fw > 64 && (Pw = pw(ww, Pw, Uw, 60), Fw -= 60), pw(ww, Pw, Uw, Fw)
    }

    function Lw(ww, Pw, pw, Lw, Kw) {
      for (var tw = 1; 1 << tw <= pw && tw <= 14;) tw += 1;
      var ew = 32 - (tw -= 1);
      "undefined" === typeof Uw[tw] && (Uw[tw] = new Uint16Array(1 << tw));
      var Qw, hw = Uw[tw];
      for (Qw = 0; Qw < hw.length; Qw++) hw[Qw] = 0;
      var Ew, Zw, gw, Ww, nw, sw, aw, Aw, lw, dw, Hw = Pw + pw,
        qw = Pw,
        Mw = Pw,
        mw = !0;
      if (pw >= 15)
        for (Ew = Hw - 15, gw = Fw(Dw(ww, Pw += 1), ew); mw;) {
          sw = 32, Ww = Pw;
          do {
            if (Zw = gw, aw = sw >>> 5, sw += 1, Ww = (Pw = Ww) + aw, Pw > Ew) {
              mw = !1;
              break
            }
            gw = Fw(Dw(ww, Ww), ew), nw = qw + hw[Zw], hw[Zw] = Pw - qw
          } while (!uw(ww, Pw, nw));
          if (!mw) break;
          Kw = jw(ww, Mw, Pw - Mw, Lw, Kw);
          do {
            for (Aw = Pw, lw = 4; Pw + lw < Hw && ww[Pw + lw] === ww[nw + lw];) lw += 1;
            if (Pw += lw, Kw = ow(Lw, Kw, Aw - nw, lw), Mw = Pw, Pw >= Ew) {
              mw = !1;
              break
            }
            hw[Fw(Dw(ww, Pw - 1), ew)] = Pw - 1 - qw, nw = qw + hw[dw = Fw(Dw(ww, Pw), ew)], hw[dw] = Pw - qw
          } while (uw(ww, Pw, nw));
          if (!mw) break;
          gw = Fw(Dw(ww, Pw += 1), ew)
        }
      return Mw < Hw && (Kw = jw(ww, Mw, Hw - Mw, Lw, Kw)), Kw
    }

    function Kw(ww) {
      this.array = ww
    }
    Kw.prototype.maxCompressedLength = function() {
      var ww = this.array.length;
      return 32 + ww + Math.floor(ww / 6)
    }, Kw.prototype.compressToBuffer = function(ww) {
      var Pw, Uw = this.array,
        Fw = Uw.length,
        Dw = 0,
        uw = 0;
      for (uw = function(ww, Pw, Uw) {
          do {
            Pw[Uw] = 127 & ww, (ww >>>= 7) > 0 && (Pw[Uw] += 128), Uw += 1
          } while (ww > 0);
          return Uw
        }(Fw, ww, uw); Dw < Fw;) uw = Lw(Uw, Dw, Pw = Math.min(Fw - Dw, 65536), ww, uw), Dw += Pw;
      return uw
    }, Pw.d = Kw
  },
  42390: (ww, Pw) => {
    var Uw = [0, 255, 65535, 16777215, 4294967295];

    function Fw(ww, Pw, Uw, Fw, Dw) {
      var uw;
      for (uw = 0; uw < Dw; uw++) Uw[Fw + uw] = ww[Pw + uw]
    }

    function Dw(ww, Pw, Uw, Fw) {
      var Dw;
      for (Dw = 0; Dw < Fw; Dw++) ww[Pw + Dw] = ww[Pw - Uw + Dw]
    }

    function uw(ww) {
      this.array = ww, this.pos = 0
    }
    uw.prototype.readUncompressedLength = function() {
      for (var ww, Pw, Uw = 0, Fw = 0; Fw < 32 && this.pos < this.array.length;) {
        if (ww = this.array[this.pos], this.pos += 1, (Pw = 127 & ww) << Fw >>> Fw !== Pw) return -1;
        if (Uw |= Pw << Fw, ww < 128) return Uw;
        Fw += 7
      }
      return -1
    }, uw.prototype.uncompressToBuffer = function(ww) {
      for (var Pw, uw, jw, pw, ow = this.array, Lw = ow.length, Kw = this.pos, tw = 0; Kw < ow.length;)
        if (Pw = ow[Kw], Kw += 1, 0 === (3 & Pw)) {
          if ((uw = 1 + (Pw >>> 2)) > 60) {
            if (Kw + 3 >= Lw) return !1;
            jw = uw - 60, uw = 1 + ((uw = ow[Kw] + (ow[Kw + 1] << 8) + (ow[Kw + 2] << 16) + (ow[Kw + 3] << 24)) & Uw[jw]), Kw += jw
          }
          if (Kw + uw > Lw) return !1;
          Fw(ow, Kw, ww, tw, uw), Kw += uw, tw += uw
        } else {
          switch (3 & Pw) {
            case 1:
              uw = 4 + (Pw >>> 2 & 7), pw = ow[Kw] + (Pw >>> 5 << 8), Kw += 1;
              break;
            case 2:
              if (Kw + 1 >= Lw) return !1;
              uw = 1 + (Pw >>> 2), pw = ow[Kw] + (ow[Kw + 1] << 8), Kw += 2;
              break;
            case 3:
              if (Kw + 3 >= Lw) return !1;
              uw = 1 + (Pw >>> 2), pw = ow[Kw] + (ow[Kw + 1] << 8) + (ow[Kw + 2] << 16) + (ow[Kw + 3] << 24), Kw += 4
          }
          if (0 === pw || pw > tw) return !1;
          Dw(ww, tw, pw, uw), tw += uw
        } return !0
    }, Pw.c = uw
  },
  41109: ww => {
    ww.exports = function(ww, Pw, Uw, Fw) {
      var Dw = self || window;
      try {
        try {
          var uw;
          try {
            uw = new Dw.Blob([ww])
          } catch (Lw) {
            (uw = new(Dw.BlobBuilder || Dw.WebKitBlobBuilder || Dw.MozBlobBuilder || Dw.MSBlobBuilder)).append(ww), uw = uw.getBlob()
          }
          var jw = Dw.URL || Dw.webkitURL,
            pw = jw.createObjectURL(uw),
            ow = new Dw[Pw](pw, Uw);
          return jw.revokeObjectURL(pw), ow
        } catch (Lw) {
          return new Dw[Pw]("data:application/javascript,".concat(encodeURIComponent(ww)), Uw)
        }
      } catch (Lw) {
        if (!Fw) throw Error("Inline worker is not supported");
        return new Dw[Pw](Fw, Uw)
      }
    }
  },
  42520: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      f: () => Dw,
      j: () => Lw,
      k: () => Qw,
      n: () => jw,
      q: () => hw
    });
    var Fw = Uw(42524);
    const Dw = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      uw = [-1, 1, 2, 3, 4, 5, 6, 8],
      jw = ww => {
        if (!ww || ww.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const Pw = new Fw.b(ww),
          Uw = pw(Pw),
          {
            frequencyIndex: Dw,
            sampleRate: jw
          } = ow(Pw),
          Lw = Pw.readBits(4);
        let Kw = null;
        Lw >= 1 && Lw <= 7 && (Kw = uw[Lw]);
        let tw = Uw,
          ew = !1,
          Qw = jw;
        if (5 === Uw || 29 === Uw) ew = 29 === Uw, Qw = ow(Pw).sampleRate, tw = pw(Pw), 22 === tw && Pw.skipBits(4);
        else
          for (; Pw.getBitsLeft() > 15;) {
            const ww = Pw.pos;
            if (695 === Pw.readBits(11)) {
              5 === pw(Pw) && Pw.readBits(1) && (Qw = ow(Pw).sampleRate, Pw.getBitsLeft() > 11 && 1352 === Pw.readBits(11) && (ew = !!Pw.readBits(1)));
              break
            }
            Pw.pos = ww + 1
          }
        return null !== Kw && Kw > 1 && (ew = !1), {
          objectType: Uw,
          coreObjectType: tw,
          frequencyIndex: Dw,
          channelConfiguration: Lw,
          outputSampleRate: Qw,
          outputNumberOfChannels: ew && 1 === Kw ? 2 : Kw
        }
      },
      pw = ww => {
        const Pw = ww.readBits(5);
        return 31 === Pw ? 32 + ww.readBits(6) : Pw
      },
      ow = ww => {
        const Pw = ww.readBits(4);
        return 15 === Pw ? {
          frequencyIndex: Pw,
          sampleRate: ww.readBits(24)
        } : {
          frequencyIndex: Pw,
          sampleRate: Pw < Dw.length ? Dw[Pw] : null
        }
      },
      Lw = ww => {
        const Pw = 5 === ww.objectType || 29 === ww.objectType,
          Uw = 29 === ww.objectType,
          Dw = Pw ? ww.outputSampleRate / 2 : ww.outputSampleRate,
          jw = Uw ? 1 : ww.outputNumberOfChannels,
          pw = uw.indexOf(jw);
        if (-1 === pw) throw new TypeError(`Unsupported number of channels: ${ww.outputNumberOfChannels}`);
        let ow = 16;
        ww.objectType >= 32 && (ow += 6), 15 === ew(Dw) && (ow += 24), Pw && (ow += 9, 15 === ew(ww.outputSampleRate) && (ow += 24));
        const Lw = Math.ceil(ow / 8),
          Qw = new Uint8Array(Lw),
          hw = new Fw.b(Qw);
        return Kw(hw, ww.objectType), tw(hw, Dw), hw.writeBits(4, pw), Pw && (tw(hw, ww.outputSampleRate), Kw(hw, 2)), hw.writeBits(3, 0), Qw
      },
      Kw = (ww, Pw) => {
        Pw < 32 ? ww.writeBits(5, Pw) : (ww.writeBits(5, 31), ww.writeBits(6, Pw - 32))
      },
      tw = (ww, Pw) => {
        const Uw = ew(Pw);
        ww.writeBits(4, Uw), 15 === Uw && ww.writeBits(24, Pw)
      },
      ew = ww => {
        const Pw = Dw.indexOf(ww);
        return -1 === Pw ? 15 : Pw
      },
      Qw = ww => {
        const Pw = new Uint8Array(7),
          Uw = new Fw.b(Pw),
          {
            coreObjectType: Dw,
            frequencyIndex: uw,
            channelConfiguration: jw
          } = ww,
          pw = Dw - 1;
        return Uw.writeBits(12, 4095), Uw.writeBits(1, 0), Uw.writeBits(2, 0), Uw.writeBits(1, 1), Uw.writeBits(2, pw), Uw.writeBits(4, uw), Uw.writeBits(1, 0), Uw.writeBits(3, jw), Uw.writeBits(1, 0), Uw.writeBits(1, 0), Uw.writeBits(1, 0), Uw.writeBits(1, 0), Uw.skipBits(13), Uw.writeBits(11, 2047), Uw.writeBits(2, 0), {
          header: Pw,
          bitstream: Uw
        }
      },
      hw = (ww, Pw) => {
        ww.pos = 30, ww.writeBits(13, Pw)
      }
  },
  42524: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    class Fw {
      constructor(ww) {
        this.bytes = ww, this.pos = 0
      }
      seekToByte(ww) {
        this.pos = 8 * ww
      }
      readBit() {
        const ww = Math.floor(this.pos / 8),
          Pw = this.bytes[ww] ?? 0,
          Uw = 7 - (7 & this.pos),
          Fw = (Pw & 1 << Uw) >> Uw;
        return this.pos++, Fw
      }
      readBits(ww) {
        if (1 === ww) return this.readBit();
        let Pw = 0;
        for (let Uw = 0; Uw < ww; Uw++) Pw <<= 1, Pw |= this.readBit();
        return Pw
      }
      writeBits(ww, Pw) {
        const Uw = this.pos + ww;
        for (let Fw = this.pos; Fw < Uw; Fw++) {
          const ww = Math.floor(Fw / 8);
          let Dw = this.bytes[ww];
          const uw = 7 - (7 & Fw);
          Dw &= ~(1 << uw), Dw |= (Pw & 1 << Uw - Fw - 1) >> Uw - Fw - 1 << uw, this.bytes[ww] = Dw
        }
        this.pos = Uw
      }
      copyBits(ww, Pw) {
        let Uw = 0;
        for (; Uw < ww - 7; Uw += 8) this.writeBits(8, Pw.readBits(8));
        const Fw = ww - Uw;
        Fw > 0 && this.writeBits(Fw, Pw.readBits(Fw))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const ww = this.pos / 8,
          Pw = this.bytes[ww] ?? 0;
        return this.pos += 8, Pw
      }
      skipBits(ww) {
        this.pos += ww
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const ww = new Fw(this.bytes);
        return ww.pos = this.pos, ww
      }
    }
  },
  42534: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => wP,
      h: () => ow,
      j: () => PP,
      n: () => Xw,
      p: () => Lw,
      s: () => Ow,
      w: () => EP,
      x: () => gw,
      y: () => Ww,
      A: () => Nw,
      B: () => aw,
      E: () => xw,
      G: () => Iw,
      N: () => Rw,
      J: () => nw,
      Q: () => Mw,
      R: () => hw,
      V: () => qw,
      Y: () => Cw,
      ab: () => ew,
      cb: () => Qw,
      fb: () => bw,
      jb: () => eP,
      nb: () => FP,
      rb: () => rw,
      tb: () => Tw,
      vb: () => Vw,
      zb: () => sw,
      Cb: () => kw
    });
    var Fw = Uw(42530),
      Dw = Uw(42509),
      uw = Uw(42538);
    const jw = [48e3, 44100, 32e3],
      pw = [24e3, 22050, 16e3];
    var ow, Lw, Kw = Uw(42524),
      tw = Uw(42543);
    ! function(ww) {
      ww[ww.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", ww[ww.SLICE_DPA = 2] = "SLICE_DPA", ww[ww.SLICE_DPB = 3] = "SLICE_DPB", ww[ww.SLICE_DPC = 4] = "SLICE_DPC", ww[ww.IDR = 5] = "IDR", ww[ww.SEI = 6] = "SEI", ww[ww.SPS = 7] = "SPS", ww[ww.PPS = 8] = "PPS", ww[ww.AUD = 9] = "AUD", ww[ww.SPS_EXT = 13] = "SPS_EXT"
    }(ow || (ow = {})),
    function(ww) {
      ww[ww.RASL_N = 8] = "RASL_N", ww[ww.RASL_R = 9] = "RASL_R", ww[ww.BLA_W_LP = 16] = "BLA_W_LP", ww[ww.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", ww[ww.VPS_NUT = 32] = "VPS_NUT", ww[ww.SPS_NUT = 33] = "SPS_NUT", ww[ww.PPS_NUT = 34] = "PPS_NUT", ww[ww.AUD_NUT = 35] = "AUD_NUT", ww[ww.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", ww[ww.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(Lw || (Lw = {}));
    const ew = function*(ww) {
        let Pw = 0,
          Uw = -1;
        for (; Pw < ww.length - 2;) {
          const Fw = ww.indexOf(0, Pw);
          if (-1 === Fw || Fw >= ww.length - 2) break;
          Pw = Fw;
          let Dw = 0;
          Pw + 3 < ww.length && 0 === ww[Pw + 1] && 0 === ww[Pw + 2] && 1 === ww[Pw + 3] ? Dw = 4 : 0 === ww[Pw + 1] && 1 === ww[Pw + 2] && (Dw = 3), 0 !== Dw ? (-1 !== Uw && Pw > Uw && (yield {
            offset: Uw,
            length: Pw - Uw
          }), Uw = Pw + Dw, Pw = Uw) : Pw++
        } - 1 !== Uw && Uw < ww.length && (yield {
          offset: Uw,
          length: ww.length - Uw
        })
      },
      Qw = function*(ww, Pw) {
        let Uw = 0;
        const Fw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
        for (; Uw + Pw <= ww.length;) {
          let ww;
          1 === Pw ? ww = Fw.getUint8(Uw) : 2 === Pw ? ww = Fw.getUint16(Uw, !1) : 3 === Pw ? ww = (0, Dw.wb)(Fw, Uw, !1) : ((0, Dw.M)(4 === Pw), ww = Fw.getUint32(Uw, !1)), Uw += Pw, yield {
            offset: Uw,
            length: ww
          }, Uw += ww
        }
      },
      hw = ww => 31 & ww,
      Ew = ww => {
        const Pw = [],
          Uw = ww.length;
        for (let Fw = 0; Fw < Uw; Fw++) Fw + 2 < Uw && 0 === ww[Fw] && 0 === ww[Fw + 1] && 3 === ww[Fw + 2] ? (Pw.push(0, 0), Fw += 2) : Pw.push(ww[Fw]);
        return new Uint8Array(Pw)
      },
      Zw = new Uint8Array([0, 0, 0, 1]),
      gw = ww => {
        const Pw = ww.reduce(((ww, Pw) => ww + Zw.byteLength + Pw.byteLength), 0),
          Uw = new Uint8Array(Pw);
        let Fw = 0;
        for (const Dw of ww) Uw.set(Zw, Fw), Fw += Zw.byteLength, Uw.set(Dw, Fw), Fw += Dw.byteLength;
        return Uw
      },
      Ww = (ww, Pw) => {
        const Uw = ww.reduce(((ww, Uw) => ww + Pw + Uw.byteLength), 0),
          Fw = new Uint8Array(Uw);
        let uw = 0;
        for (const jw of ww) {
          const ww = new DataView(Fw.buffer, Fw.byteOffset, Fw.byteLength);
          switch (Pw) {
            case 1:
              ww.setUint8(uw, jw.byteLength);
              break;
            case 2:
              ww.setUint16(uw, jw.byteLength, !1);
              break;
            case 3:
              (0, Dw.id)(ww, uw, jw.byteLength, !1);
              break;
            case 4:
              ww.setUint32(uw, jw.byteLength, !1)
          }
          uw += Pw, Fw.set(jw, uw), uw += jw.byteLength
        }
        return Fw
      },
      nw = ww => {
        try {
          const Pw = [],
            Uw = [],
            Fw = [];
          for (const Dw of ew(ww)) {
            const uw = ww.subarray(Dw.offset, Dw.offset + Dw.length),
              jw = hw(uw[0]);
            jw === ow.SPS ? Pw.push(uw) : jw === ow.PPS ? Uw.push(uw) : jw === ow.SPS_EXT && Fw.push(uw)
          }
          if (0 === Pw.length) return null;
          if (0 === Uw.length) return null;
          const uw = Pw[0],
            jw = lw(uw);
          (0, Dw.M)(null !== jw);
          const pw = 100 === jw.profileIdc || 110 === jw.profileIdc || 122 === jw.profileIdc || 144 === jw.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: jw.profileIdc,
            profileCompatibility: jw.constraintFlags,
            avcLevelIndication: jw.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: Pw,
            pictureParameterSets: Uw,
            chromaFormat: pw ? jw.chromaFormatIdc : null,
            bitDepthLumaMinus8: pw ? jw.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: pw ? jw.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: pw ? Fw : null
          }
        } catch (Pw) {
          return uw.e._error("Error building AVC Decoder Configuration Record:", Pw), null
        }
      },
      sw = ww => {
        const Pw = [];
        Pw.push(ww.configurationVersion), Pw.push(ww.avcProfileIndication), Pw.push(ww.profileCompatibility), Pw.push(ww.avcLevelIndication), Pw.push(252 | 3 & ww.lengthSizeMinusOne), Pw.push(224 | 31 & ww.sequenceParameterSets.length);
        for (const Uw of ww.sequenceParameterSets) {
          const ww = Uw.byteLength;
          Pw.push(ww >> 8), Pw.push(255 & ww);
          for (let Fw = 0; Fw < ww; Fw++) Pw.push(Uw[Fw])
        }
        Pw.push(ww.pictureParameterSets.length);
        for (const Uw of ww.pictureParameterSets) {
          const ww = Uw.byteLength;
          Pw.push(ww >> 8), Pw.push(255 & ww);
          for (let Fw = 0; Fw < ww; Fw++) Pw.push(Uw[Fw])
        }
        if ((100 === ww.avcProfileIndication || 110 === ww.avcProfileIndication || 122 === ww.avcProfileIndication || 144 === ww.avcProfileIndication) && null !== ww.chromaFormat) {
          (0, Dw.M)(null !== ww.bitDepthLumaMinus8), (0, Dw.M)(null !== ww.bitDepthChromaMinus8), (0, Dw.M)(null !== ww.sequenceParameterSetExt), Pw.push(252 | 3 & ww.chromaFormat), Pw.push(248 | 7 & ww.bitDepthLumaMinus8), Pw.push(248 | 7 & ww.bitDepthChromaMinus8), Pw.push(ww.sequenceParameterSetExt.length);
          for (const Uw of ww.sequenceParameterSetExt) {
            const ww = Uw.byteLength;
            Pw.push(ww >> 8), Pw.push(255 & ww);
            for (let Fw = 0; Fw < ww; Fw++) Pw.push(Uw[Fw])
          }
        }
        return new Uint8Array(Pw)
      },
      aw = ww => {
        try {
          const Pw = (0, Dw.wd)(ww);
          let Uw = 0;
          const Fw = Pw.getUint8(Uw++),
            uw = Pw.getUint8(Uw++),
            jw = Pw.getUint8(Uw++),
            pw = Pw.getUint8(Uw++),
            ow = 3 & Pw.getUint8(Uw++),
            Lw = 31 & Pw.getUint8(Uw++),
            Kw = [];
          for (let Dw = 0; Dw < Lw; Dw++) {
            const Fw = Pw.getUint16(Uw, !1);
            Uw += 2, Kw.push(ww.subarray(Uw, Uw + Fw)), Uw += Fw
          }
          const tw = Pw.getUint8(Uw++),
            ew = [];
          for (let Dw = 0; Dw < tw; Dw++) {
            const Fw = Pw.getUint16(Uw, !1);
            Uw += 2, ew.push(ww.subarray(Uw, Uw + Fw)), Uw += Fw
          }
          const Qw = {
            configurationVersion: Fw,
            avcProfileIndication: uw,
            profileCompatibility: jw,
            avcLevelIndication: pw,
            lengthSizeMinusOne: ow,
            sequenceParameterSets: Kw,
            pictureParameterSets: ew,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === uw || 110 === uw || 122 === uw || 144 === uw) && Uw + 4 <= ww.length) {
            const Fw = 3 & Pw.getUint8(Uw++),
              Dw = 7 & Pw.getUint8(Uw++),
              uw = 7 & Pw.getUint8(Uw++),
              jw = Pw.getUint8(Uw++);
            Qw.chromaFormat = Fw, Qw.bitDepthLumaMinus8 = Dw, Qw.bitDepthChromaMinus8 = uw;
            const pw = [];
            for (let ow = 0; ow < jw; ow++) {
              const Fw = Pw.getUint16(Uw, !1);
              Uw += 2, pw.push(ww.subarray(Uw, Uw + Fw)), Uw += Fw
            }
            Qw.sequenceParameterSetExt = pw
          }
          return Qw
        } catch (Pw) {
          return uw.e._error("Error deserializing AVC Decoder Configuration Record:", Pw), null
        }
      },
      Aw = {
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
      lw = ww => {
        try {
          const Pw = Ew(ww),
            Uw = new Kw.b(Pw);
          Uw.skipBits(1), Uw.skipBits(2);
          if (7 !== Uw.readBits(5)) return null;
          const uw = Uw.readAlignedByte(),
            jw = Uw.readAlignedByte(),
            pw = Uw.readAlignedByte();
          (0, Dw.Hc)(Uw);
          let ow = 1,
            Lw = 0,
            tw = 0,
            ew = 0;
          if (100 === uw || 110 === uw || 122 === uw || 244 === uw || 44 === uw || 83 === uw || 86 === uw || 118 === uw || 128 === uw) {
            ow = (0, Dw.Hc)(Uw), 3 === ow && (ew = Uw.readBits(1)), Lw = (0, Dw.Hc)(Uw), tw = (0, Dw.Hc)(Uw), Uw.skipBits(1);
            if (Uw.readBits(1))
              for (let ww = 0; ww < (3 !== ow ? 8 : 12); ww++) {
                if (Uw.readBits(1)) {
                  const Pw = ww < 6 ? 16 : 64;
                  let Fw = 8,
                    uw = 8;
                  for (let ww = 0; ww < Pw; ww++) {
                    if (0 !== uw) {
                      uw = (Fw + (0, Dw.Jc)(Uw) + 256) % 256
                    }
                    Fw = 0 === uw ? Fw : uw
                  }
                }
              }
          }(0, Dw.Hc)(Uw);
          const Qw = (0, Dw.Hc)(Uw);
          if (0 === Qw)(0, Dw.Hc)(Uw);
          else if (1 === Qw) {
            Uw.skipBits(1), (0, Dw.Jc)(Uw), (0, Dw.Jc)(Uw);
            const ww = (0, Dw.Hc)(Uw);
            for (let Pw = 0; Pw < ww; Pw++)(0, Dw.Jc)(Uw)
          }(0, Dw.Hc)(Uw), Uw.skipBits(1);
          const hw = (0, Dw.Hc)(Uw),
            Zw = (0, Dw.Hc)(Uw),
            gw = 16 * (hw + 1),
            Ww = 16 * (Zw + 1);
          let nw = gw,
            sw = Ww;
          const aw = Uw.readBits(1);
          aw || Uw.skipBits(1), Uw.skipBits(1);
          if (Uw.readBits(1)) {
            const ww = (0, Dw.Hc)(Uw),
              Pw = (0, Dw.Hc)(Uw),
              Fw = (0, Dw.Hc)(Uw),
              uw = (0, Dw.Hc)(Uw);
            let jw, pw;
            if (0 === (0 === ew ? ow : 0)) jw = 1, pw = 2 - aw;
            else {
              jw = 3 === ow ? 1 : 2, pw = (1 === ow ? 2 : 1) * (2 - aw)
            }
            nw -= jw * (ww + Pw), sw -= pw * (Fw + uw)
          }
          let lw = 2,
            Hw = 2,
            qw = 2,
            Mw = 0,
            mw = {
              num: 1,
              den: 1
            },
            fw = null,
            Bw = null,
            zw = null,
            Yw = null;
          const Sw = Uw.pos;
          if (Uw.readBits(1)) {
            if (Uw.readBits(1)) {
              const ww = Uw.readBits(8);
              if (255 === ww) mw = {
                num: Uw.readBits(16),
                den: Uw.readBits(16)
              };
              else {
                const Pw = Aw[ww];
                Pw && (mw = Pw)
              }
            }
            Uw.readBits(1) && Uw.skipBits(1);
            if (Uw.readBits(1)) {
              Uw.skipBits(3), Mw = Uw.readBits(1);
              Uw.readBits(1) && (lw = Uw.readBits(8), Hw = Uw.readBits(8), qw = Uw.readBits(8))
            }
            Uw.readBits(1) && ((0, Dw.Hc)(Uw), (0, Dw.Hc)(Uw));
            Uw.readBits(1) && (Uw.skipBits(32), Uw.skipBits(32), Uw.skipBits(1));
            const ww = Uw.readBits(1);
            ww && dw(Uw);
            const Pw = Uw.readBits(1);
            Pw && dw(Uw), (ww || Pw) && Uw.skipBits(1), Uw.skipBits(1), zw = Uw.pos, Yw = Uw.readBits(1), Yw && (Uw.skipBits(1), (0, Dw.Hc)(Uw), (0, Dw.Hc)(Uw), (0, Dw.Hc)(Uw), (0, Dw.Hc)(Uw), fw = (0, Dw.Hc)(Uw), Bw = (0, Dw.Hc)(Uw))
          }
          if (null === fw) {
            (0, Dw.M)(null === Bw);
            if (44 !== uw && 86 !== uw && 100 !== uw && 110 !== uw && 122 !== uw && 244 !== uw || !(16 & jw)) {
              const ww = hw + 1,
                Pw = (2 - aw) * (Zw + 1),
                Uw = Fw.e.find((ww => ww.level >= pw)) ?? (0, Dw.nc)(Fw.e),
                uw = Math.min(Math.floor(Uw.maxDpbMbs / (ww * Pw)), 16);
              fw = uw, Bw = uw
            } else fw = 0, Bw = 0
          }
          return (0, Dw.M)(null !== Bw), {
            emulationUnpreventedBytes: Pw,
            profileIdc: uw,
            constraintFlags: jw,
            levelIdc: pw,
            frameMbsOnlyFlag: aw,
            chromaFormatIdc: ow,
            bitDepthLumaMinus8: Lw,
            bitDepthChromaMinus8: tw,
            codedWidth: gw,
            codedHeight: Ww,
            displayWidth: nw,
            displayHeight: sw,
            pixelAspectRatio: mw,
            colourPrimaries: lw,
            matrixCoefficients: qw,
            transferCharacteristics: Hw,
            fullRangeFlag: Mw,
            numReorderFrames: fw,
            maxDecFrameBuffering: Bw,
            vuiParametersFlagBitOffset: Sw,
            bitstreamRestrictionFlagBitOffset: zw,
            bitstreamRestrictionFlag: Yw
          }
        } catch (Pw) {
          return uw.e._error("Error parsing AVC SPS:", Pw), null
        }
      },
      dw = ww => {
        const Pw = (0, Dw.Hc)(ww);
        ww.skipBits(4), ww.skipBits(4);
        for (let Uw = 0; Uw <= Pw; Uw++)(0, Dw.Hc)(ww), (0, Dw.Hc)(ww), ww.skipBits(1);
        ww.skipBits(5), ww.skipBits(5), ww.skipBits(5), ww.skipBits(5)
      },
      Hw = (ww, Pw) => {
        if (Pw.description) {
          const Uw = 3 & (0, Dw.xd)(Pw.description)[21];
          return Qw(ww, Uw + 1)
        }
        return ew(ww)
      },
      qw = ww => ww >> 1 & 63,
      Mw = ww => {
        try {
          const Pw = [],
            Uw = [],
            Fw = [],
            jw = [];
          for (const Dw of ew(ww)) {
            const uw = ww.subarray(Dw.offset, Dw.offset + Dw.length),
              pw = qw(uw[0]);
            pw === Lw.VPS_NUT ? Pw.push(uw) : pw === Lw.SPS_NUT ? Uw.push(uw) : pw === Lw.PPS_NUT ? Fw.push(uw) : pw !== Lw.PREFIX_SEI_NUT && pw !== Lw.SUFFIX_SEI_NUT || jw.push(uw)
          }
          if (0 === Uw.length || 0 === Fw.length) return null;
          const pw = (ww => {
            try {
              const Pw = new Kw.b(Ew(ww));
              Pw.skipBits(16), Pw.readBits(4);
              const Uw = Pw.readBits(3),
                Fw = Pw.readBits(1),
                {
                  general_profile_space: uw,
                  general_tier_flag: jw,
                  general_profile_idc: pw,
                  general_profile_compatibility_flags: ow,
                  general_constraint_indicator_flags: Lw,
                  general_level_idc: tw
                } = mw(Pw, Uw);
              (0, Dw.Hc)(Pw);
              const ew = (0, Dw.Hc)(Pw);
              let Qw = 0;
              3 === ew && (Qw = Pw.readBits(1));
              const hw = (0, Dw.Hc)(Pw),
                Zw = (0, Dw.Hc)(Pw);
              let gw = hw,
                Ww = Zw;
              if (Pw.readBits(1)) {
                const ww = (0, Dw.Hc)(Pw),
                  Uw = (0, Dw.Hc)(Pw),
                  Fw = (0, Dw.Hc)(Pw),
                  uw = (0, Dw.Hc)(Pw);
                let jw = 1,
                  pw = 1;
                const ow = 0 === Qw ? ew : 0;
                1 === ow ? (jw = 2, pw = 2) : 2 === ow && (jw = 2, pw = 1), gw -= (ww + Uw) * jw, Ww -= (Fw + uw) * pw
              }
              const nw = (0, Dw.Hc)(Pw),
                sw = (0, Dw.Hc)(Pw);
              (0, Dw.Hc)(Pw);
              const aw = Pw.readBits(1);
              let Aw = 0;
              for (let ww = aw ? 0 : Uw; ww <= Uw; ww++)(0, Dw.Hc)(Pw), Aw = (0, Dw.Hc)(Pw), (0, Dw.Hc)(Pw);
              (0, Dw.Hc)(Pw), (0, Dw.Hc)(Pw), (0, Dw.Hc)(Pw), (0, Dw.Hc)(Pw), (0, Dw.Hc)(Pw), (0, Dw.Hc)(Pw), Pw.readBits(1) && Pw.readBits(1) && fw(Pw), Pw.skipBits(1), Pw.skipBits(1), Pw.readBits(1) && (Pw.skipBits(4), Pw.skipBits(4), (0, Dw.Hc)(Pw), (0, Dw.Hc)(Pw), Pw.skipBits(1));
              const lw = (0, Dw.Hc)(Pw);
              if (Bw(Pw, lw), Pw.readBits(1)) {
                const ww = (0, Dw.Hc)(Pw);
                for (let Uw = 0; Uw < ww; Uw++)(0, Dw.Hc)(Pw), Pw.skipBits(1)
              }
              Pw.skipBits(1), Pw.skipBits(1);
              let dw = 2,
                Hw = 2,
                qw = 2,
                Mw = 0,
                zw = 0,
                Sw = {
                  num: 1,
                  den: 1
                };
              if (Pw.readBits(1)) {
                const ww = Yw(Pw, Uw);
                Sw = ww.pixelAspectRatio, dw = ww.colourPrimaries, Hw = ww.transferCharacteristics, qw = ww.matrixCoefficients, Mw = ww.fullRangeFlag, zw = ww.minSpatialSegmentationIdc
              }
              return {
                displayWidth: gw,
                displayHeight: Ww,
                pixelAspectRatio: Sw,
                colourPrimaries: dw,
                transferCharacteristics: Hw,
                matrixCoefficients: qw,
                fullRangeFlag: Mw,
                maxDecFrameBuffering: Aw + 1,
                spsMaxSubLayersMinus1: Uw,
                spsTemporalIdNestingFlag: Fw,
                generalProfileSpace: uw,
                generalTierFlag: jw,
                generalProfileIdc: pw,
                generalProfileCompatibilityFlags: ow,
                generalConstraintIndicatorFlags: Lw,
                generalLevelIdc: tw,
                chromaFormatIdc: ew,
                bitDepthLumaMinus8: nw,
                bitDepthChromaMinus8: sw,
                minSpatialSegmentationIdc: zw
              }
            } catch (Pw) {
              return uw.e._error("Error parsing HEVC SPS:", Pw), null
            }
          })(Uw[0]);
          if (!pw) return null;
          let ow = 0;
          if (Fw.length > 0) {
            const ww = Fw[0],
              Pw = new Kw.b(Ew(ww));
            Pw.skipBits(16), (0, Dw.Hc)(Pw), (0, Dw.Hc)(Pw), Pw.skipBits(1), Pw.skipBits(1), Pw.skipBits(3), Pw.skipBits(1), Pw.skipBits(1), (0, Dw.Hc)(Pw), (0, Dw.Hc)(Pw), (0, Dw.Jc)(Pw), Pw.skipBits(1), Pw.skipBits(1), Pw.readBits(1) && (0, Dw.Hc)(Pw), (0, Dw.Jc)(Pw), (0, Dw.Jc)(Pw), Pw.skipBits(1), Pw.skipBits(1), Pw.skipBits(1), Pw.skipBits(1);
            const Uw = Pw.readBits(1),
              uw = Pw.readBits(1);
            ow = Uw || uw ? Uw && !uw ? 2 : !Uw && uw ? 3 : 0 : 0
          }
          const tw = [...Pw.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Lw.VPS_NUT,
            nalUnits: Pw
          }] : [], ...Uw.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Lw.SPS_NUT,
            nalUnits: Uw
          }] : [], ...Fw.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Lw.PPS_NUT,
            nalUnits: Fw
          }] : [], ...jw.length ? [{
            arrayCompleteness: 1,
            nalUnitType: qw(jw[0][0]),
            nalUnits: jw
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: pw.generalProfileSpace,
            generalTierFlag: pw.generalTierFlag,
            generalProfileIdc: pw.generalProfileIdc,
            generalProfileCompatibilityFlags: pw.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: pw.generalConstraintIndicatorFlags,
            generalLevelIdc: pw.generalLevelIdc,
            minSpatialSegmentationIdc: pw.minSpatialSegmentationIdc,
            parallelismType: ow,
            chromaFormatIdc: pw.chromaFormatIdc,
            bitDepthLumaMinus8: pw.bitDepthLumaMinus8,
            bitDepthChromaMinus8: pw.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: pw.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: pw.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: tw
          }
        } catch (Pw) {
          return uw.e._error("Error building HEVC Decoder Configuration Record:", Pw), null
        }
      },
      mw = (ww, Pw) => {
        const Uw = ww.readBits(2),
          Fw = ww.readBits(1),
          Dw = ww.readBits(5);
        let uw = 0;
        for (let Kw = 0; Kw < 32; Kw++) uw = uw << 1 | ww.readBits(1);
        const jw = new Uint8Array(6);
        for (let Kw = 0; Kw < 6; Kw++) jw[Kw] = ww.readBits(8);
        const pw = ww.readBits(8),
          ow = [],
          Lw = [];
        for (let Kw = 0; Kw < Pw; Kw++) ow.push(ww.readBits(1)), Lw.push(ww.readBits(1));
        if (Pw > 0)
          for (let Kw = Pw; Kw < 8; Kw++) ww.skipBits(2);
        for (let Kw = 0; Kw < Pw; Kw++) ow[Kw] && ww.skipBits(88), Lw[Kw] && ww.skipBits(8);
        return {
          general_profile_space: Uw,
          general_tier_flag: Fw,
          general_profile_idc: Dw,
          general_profile_compatibility_flags: uw,
          general_constraint_indicator_flags: jw,
          general_level_idc: pw
        }
      },
      fw = ww => {
        for (let Pw = 0; Pw < 4; Pw++)
          for (let Uw = 0; Uw < (3 === Pw ? 2 : 6); Uw++) {
            if (ww.readBits(1)) {
              const Uw = Math.min(64, 1 << 4 + (Pw << 1));
              Pw > 1 && (0, Dw.Jc)(ww);
              for (let Pw = 0; Pw < Uw; Pw++)(0, Dw.Jc)(ww)
            } else(0, Dw.Hc)(ww)
          }
      },
      Bw = (ww, Pw) => {
        const Uw = [];
        for (let Fw = 0; Fw < Pw; Fw++) Uw[Fw] = zw(ww, Fw, Pw, Uw)
      },
      zw = (ww, Pw, Uw, Fw) => {
        let uw = 0,
          jw = 0,
          pw = 0;
        if (0 !== Pw && (jw = ww.readBits(1)), jw) {
          if (Pw === Uw) {
            pw = Pw - ((0, Dw.Hc)(ww) + 1)
          } else pw = Pw - 1;
          ww.readBits(1), (0, Dw.Hc)(ww);
          const jw = Fw[pw] ?? 0;
          for (let Pw = 0; Pw <= jw; Pw++) {
            ww.readBits(1) || ww.readBits(1)
          }
          uw = Fw[pw]
        } else {
          const Pw = (0, Dw.Hc)(ww),
            Uw = (0, Dw.Hc)(ww);
          for (let Fw = 0; Fw < Pw; Fw++)(0, Dw.Hc)(ww), ww.readBits(1);
          for (let Fw = 0; Fw < Uw; Fw++)(0, Dw.Hc)(ww), ww.readBits(1);
          uw = Pw + Uw
        }
        return uw
      },
      Yw = (ww, Pw) => {
        let Uw = 2,
          Fw = 2,
          uw = 2,
          jw = 0,
          pw = 0,
          ow = {
            num: 1,
            den: 1
          };
        if (ww.readBits(1)) {
          const Pw = ww.readBits(8);
          if (255 === Pw) ow = {
            num: ww.readBits(16),
            den: ww.readBits(16)
          };
          else {
            const ww = Aw[Pw];
            ww && (ow = ww)
          }
        }
        return ww.readBits(1) && ww.readBits(1), ww.readBits(1) && (ww.readBits(3), jw = ww.readBits(1), ww.readBits(1) && (Uw = ww.readBits(8), Fw = ww.readBits(8), uw = ww.readBits(8))), ww.readBits(1) && ((0, Dw.Hc)(ww), (0, Dw.Hc)(ww)), ww.readBits(1), ww.readBits(1), ww.readBits(1), ww.readBits(1) && ((0, Dw.Hc)(ww), (0, Dw.Hc)(ww), (0, Dw.Hc)(ww), (0, Dw.Hc)(ww)), ww.readBits(1) && (ww.readBits(32), ww.readBits(32), ww.readBits(1) && (0, Dw.Hc)(ww), ww.readBits(1) && Sw(ww, !0, Pw)), ww.readBits(1) && (ww.readBits(1), ww.readBits(1), ww.readBits(1), pw = (0, Dw.Hc)(ww), (0, Dw.Hc)(ww), (0, Dw.Hc)(ww), (0, Dw.Hc)(ww), (0, Dw.Hc)(ww)), {
          pixelAspectRatio: ow,
          colourPrimaries: Uw,
          transferCharacteristics: Fw,
          matrixCoefficients: uw,
          fullRangeFlag: jw,
          minSpatialSegmentationIdc: pw
        }
      },
      Sw = (ww, Pw, Uw) => {
        let Fw = !1,
          uw = !1,
          jw = !1;
        Pw && (Fw = 1 === ww.readBits(1), uw = 1 === ww.readBits(1), (Fw || uw) && (jw = 1 === ww.readBits(1), jw && (ww.readBits(8), ww.readBits(5), ww.readBits(1), ww.readBits(5)), ww.readBits(4), ww.readBits(4), jw && ww.readBits(4), ww.readBits(5), ww.readBits(5), ww.readBits(5)));
        for (let pw = 0; pw <= Uw; pw++) {
          let Pw = !0;
          1 === ww.readBits(1) || (Pw = 1 === ww.readBits(1));
          let Uw = !1;
          Pw ? (0, Dw.Hc)(ww) : Uw = 1 === ww.readBits(1);
          let pw = 1;
          if (!Uw) {
            pw = (0, Dw.Hc)(ww) + 1
          }
          Fw && iw(ww, pw, jw), uw && iw(ww, pw, jw)
        }
      },
      iw = (ww, Pw, Uw) => {
        for (let Fw = 0; Fw < Pw; Fw++)(0, Dw.Hc)(ww), (0, Dw.Hc)(ww), Uw && ((0, Dw.Hc)(ww), (0, Dw.Hc)(ww)), ww.readBits(1)
      },
      kw = ww => {
        const Pw = [];
        Pw.push(ww.configurationVersion), Pw.push((3 & ww.generalProfileSpace) << 6 | (1 & ww.generalTierFlag) << 5 | 31 & ww.generalProfileIdc), Pw.push(ww.generalProfileCompatibilityFlags >>> 24 & 255), Pw.push(ww.generalProfileCompatibilityFlags >>> 16 & 255), Pw.push(ww.generalProfileCompatibilityFlags >>> 8 & 255), Pw.push(255 & ww.generalProfileCompatibilityFlags), Pw.push(...ww.generalConstraintIndicatorFlags), Pw.push(255 & ww.generalLevelIdc), Pw.push(240 | ww.minSpatialSegmentationIdc >> 8 & 15), Pw.push(255 & ww.minSpatialSegmentationIdc), Pw.push(252 | 3 & ww.parallelismType), Pw.push(252 | 3 & ww.chromaFormatIdc), Pw.push(248 | 7 & ww.bitDepthLumaMinus8), Pw.push(248 | 7 & ww.bitDepthChromaMinus8), Pw.push(ww.avgFrameRate >> 8 & 255), Pw.push(255 & ww.avgFrameRate), Pw.push((3 & ww.constantFrameRate) << 6 | (7 & ww.numTemporalLayers) << 3 | (1 & ww.temporalIdNested) << 2 | 3 & ww.lengthSizeMinusOne), Pw.push(255 & ww.arrays.length);
        for (const Uw of ww.arrays) {
          Pw.push((1 & Uw.arrayCompleteness) << 7 | 63 & Uw.nalUnitType), Pw.push(Uw.nalUnits.length >> 8 & 255), Pw.push(255 & Uw.nalUnits.length);
          for (const ww of Uw.nalUnits) {
            Pw.push(ww.length >> 8 & 255), Pw.push(255 & ww.length);
            for (let Uw = 0; Uw < ww.length; Uw++) Pw.push(ww[Uw])
          }
        }
        return new Uint8Array(Pw)
      },
      xw = ww => {
        try {
          const Pw = (0, Dw.wd)(ww);
          let Uw = 0;
          const Fw = Pw.getUint8(Uw++),
            uw = Pw.getUint8(Uw++),
            jw = uw >> 6 & 3,
            pw = uw >> 5 & 1,
            ow = 31 & uw,
            Lw = Pw.getUint32(Uw, !1);
          Uw += 4;
          const Kw = ww.subarray(Uw, Uw + 6);
          Uw += 6;
          const tw = Pw.getUint8(Uw++),
            ew = (15 & Pw.getUint8(Uw++)) << 8 | Pw.getUint8(Uw++),
            Qw = 3 & Pw.getUint8(Uw++),
            hw = 3 & Pw.getUint8(Uw++),
            Ew = 7 & Pw.getUint8(Uw++),
            Zw = 7 & Pw.getUint8(Uw++),
            gw = Pw.getUint16(Uw, !1);
          Uw += 2;
          const Ww = Pw.getUint8(Uw++),
            nw = Ww >> 6 & 3,
            sw = Ww >> 3 & 7,
            aw = Ww >> 2 & 1,
            Aw = 3 & Ww,
            lw = Pw.getUint8(Uw++),
            dw = [];
          for (let Dw = 0; Dw < lw; Dw++) {
            const Fw = Pw.getUint8(Uw++),
              Dw = Fw >> 7 & 1,
              uw = 63 & Fw,
              jw = Pw.getUint16(Uw, !1);
            Uw += 2;
            const pw = [];
            for (let ow = 0; ow < jw; ow++) {
              const Fw = Pw.getUint16(Uw, !1);
              Uw += 2, pw.push(ww.subarray(Uw, Uw + Fw)), Uw += Fw
            }
            dw.push({
              arrayCompleteness: Dw,
              nalUnitType: uw,
              nalUnits: pw
            })
          }
          return {
            configurationVersion: Fw,
            generalProfileSpace: jw,
            generalTierFlag: pw,
            generalProfileIdc: ow,
            generalProfileCompatibilityFlags: Lw,
            generalConstraintIndicatorFlags: Kw,
            generalLevelIdc: tw,
            minSpatialSegmentationIdc: ew,
            parallelismType: Qw,
            chromaFormatIdc: hw,
            bitDepthLumaMinus8: Ew,
            bitDepthChromaMinus8: Zw,
            avgFrameRate: gw,
            constantFrameRate: nw,
            numTemporalLayers: sw,
            temporalIdNested: aw,
            lengthSizeMinusOne: Aw,
            arrays: dw
          }
        } catch (Pw) {
          return uw.e._error("Error deserializing HEVC Decoder Configuration Record:", Pw), null
        }
      };
    var Gw;
    ! function(ww) {
      ww[ww.audAllowed = 0] = "audAllowed", ww[ww.beforeFirstVcl = 1] = "beforeFirstVcl", ww[ww.afterFirstVcl = 2] = "afterFirstVcl", ww[ww.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ww[ww.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(Gw || (Gw = {}));
    const vw = {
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
      Cw = ww => {
        const Pw = new Kw.b(ww);
        if (2 !== Pw.readBits(2)) return null;
        const Uw = Pw.readBits(1),
          uw = (Pw.readBits(1) << 1) + Uw;
        3 === uw && Pw.skipBits(1);
        if (1 === Pw.readBits(1)) return null;
        if (0 !== Pw.readBits(1)) return null;
        Pw.skipBits(2);
        if (4817730 !== Pw.readBits(24)) return null;
        let jw = 8;
        if (uw >= 2) {
          jw = Pw.readBits(1) ? 12 : 10
        }
        const pw = Pw.readBits(3);
        let ow = 0,
          Lw = 0;
        if (7 !== pw) {
          if (Lw = Pw.readBits(1), 1 === uw || 3 === uw) {
            const ww = Pw.readBits(1),
              Uw = Pw.readBits(1);
            ow = ww || Uw ? ww && !Uw ? 2 : 1 : 3, Pw.skipBits(1)
          } else ow = 1
        } else ow = 3, Lw = 1;
        const tw = (Pw.readBits(16) + 1) * (Pw.readBits(16) + 1);
        let ew = (0, Dw.nc)(Fw.r).level;
        for (const Dw of Fw.r)
          if (tw <= Dw.maxPictureSize) {
            ew = Dw.level;
            break
          } const Qw = vw[pw];
        return {
          profile: uw,
          level: ew,
          bitDepth: jw,
          chromaSubsampling: ow,
          videoFullRangeFlag: Lw,
          colourPrimaries: Qw?.colourPrimaries ?? 2,
          transferCharacteristics: Qw?.transferCharacteristics ?? 2,
          matrixCoefficients: Qw?.matrixCoefficients ?? 2
        }
      },
      yw = function*(ww) {
        const Pw = new Kw.b(ww),
          Uw = () => {
            let ww = 0;
            for (let Uw = 0; Uw < 8; Uw++) {
              const Fw = Pw.readAlignedByte();
              if (ww += (127 & Fw) * 2 ** (7 * Uw), !(128 & Fw)) break;
              if (7 === Uw && 128 & Fw) return null
            }
            return ww > 2 ** 32 - 1 ? null : ww
          };
        for (; Pw.getBitsLeft() >= 8;) {
          Pw.skipBits(1);
          const Fw = Pw.readBits(4),
            uw = Pw.readBits(1),
            jw = Pw.readBits(1);
          let pw;
          if (Pw.skipBits(1), uw && Pw.skipBits(8), jw) {
            const ww = Uw();
            if (null === ww) return;
            pw = ww
          } else pw = Math.floor(Pw.getBitsLeft() / 8);
          (0, Dw.M)(Pw.pos % 8 === 0), yield {
            type: Fw,
            data: ww.subarray(Pw.pos / 8, Pw.pos / 8 + pw)
          }, Pw.skipBits(8 * pw)
        }
      },
      Rw = ww => {
        for (const {
            type: Pw,
            data: Uw
          }
          of yw(ww)) {
          if (1 !== Pw) continue;
          const ww = new Kw.b(Uw),
            Fw = ww.readBits(3),
            Dw = (ww.readBits(1), ww.readBits(1));
          let uw = 0,
            jw = 0,
            pw = 0;
          if (Dw) uw = ww.readBits(5);
          else {
            let Pw = 0;
            if (ww.readBits(1)) {
              ww.skipBits(32), ww.skipBits(32);
              if (ww.readBits(1)) {
                let Pw = 0;
                for (; Pw < 32 && !ww.readBits(1);) Pw++;
                Pw < 32 && ww.skipBits(Pw)
              }
              Pw = ww.readBits(1), Pw && (pw = ww.readBits(5), ww.skipBits(32), ww.skipBits(5), ww.skipBits(5))
            }
            const Uw = ww.readBits(1),
              Fw = ww.readBits(5);
            for (let Dw = 0; Dw <= Fw; Dw++) {
              ww.skipBits(12);
              const Fw = ww.readBits(5);
              if (0 === Dw && (uw = Fw), Fw > 7) {
                const Pw = ww.readBits(1);
                0 === Dw && (jw = Pw)
              }
              if (Pw) {
                if (ww.readBits(1)) {
                  const Pw = pw + 1;
                  ww.skipBits(Pw), ww.skipBits(Pw), ww.skipBits(1)
                }
              }
              if (Uw) {
                ww.readBits(1) && ww.skipBits(4)
              }
            }
          }
          const ow = ww.readBits(4),
            Lw = ww.readBits(4),
            tw = ow + 1;
          ww.skipBits(tw);
          const ew = Lw + 1;
          ww.skipBits(ew);
          let Qw = 0;
          if (Qw = Dw ? 0 : ww.readBits(1), Qw && (ww.skipBits(4), ww.skipBits(3)), ww.skipBits(1), ww.skipBits(1), ww.skipBits(1), !Dw) {
            ww.skipBits(1), ww.skipBits(1), ww.skipBits(1), ww.skipBits(1);
            const Pw = ww.readBits(1);
            Pw && (ww.skipBits(1), ww.skipBits(1));
            let Uw = 0;
            if (Uw = ww.readBits(1) ? 2 : ww.readBits(1), Uw > 0) {
              ww.readBits(1) || ww.skipBits(1)
            }
            Pw && ww.skipBits(3)
          }
          ww.skipBits(1), ww.skipBits(1), ww.skipBits(1);
          const hw = ww.readBits(1);
          let Ew = 8;
          if (2 === Fw && hw) {
            Ew = ww.readBits(1) ? 12 : 10
          } else Fw <= 2 && (Ew = hw ? 10 : 8);
          let Zw = 0;
          1 !== Fw && (Zw = ww.readBits(1));
          let gw = 2,
            Ww = 2,
            nw = 2;
          ww.readBits(1) && (gw = ww.readBits(8), Ww = ww.readBits(8), nw = ww.readBits(8));
          let sw = 0,
            aw = 1,
            Aw = 1,
            lw = 0;
          return Zw ? sw = ww.readBits(1) : 1 === gw && 13 === Ww && 0 === nw ? (sw = 1, aw = 0, Aw = 0) : (sw = ww.readBits(1), 0 === Fw ? (aw = 1, Aw = 1) : 1 === Fw ? (aw = 0, Aw = 0) : 12 === Ew ? (aw = ww.readBits(1), Aw = aw ? ww.readBits(1) : 0) : (aw = 1, Aw = 0), aw && Aw && (lw = ww.readBits(2))), {
            profile: Fw,
            level: uw,
            tier: jw,
            bitDepth: Ew,
            monochrome: Zw,
            chromaSubsamplingX: aw,
            chromaSubsamplingY: Aw,
            chromaSamplePosition: lw,
            videoFullRangeFlag: sw,
            colourPrimaries: gw,
            transferCharacteristics: Ww,
            matrixCoefficients: nw
          }
        }
        return null
      },
      Ow = ww => 2 !== ww.colourPrimaries || 2 !== ww.transferCharacteristics || 2 !== ww.matrixCoefficients,
      Tw = ww => {
        const Pw = (0, Dw.wd)(ww),
          Uw = Pw.getUint8(9),
          Fw = Pw.getUint16(10, !0),
          uw = Pw.getUint32(12, !0),
          jw = Pw.getInt16(16, !0),
          pw = Pw.getUint8(18);
        let ow = null;
        return pw && (ow = ww.subarray(19, 21 + Uw)), {
          outputChannelCount: Uw,
          preSkip: Fw,
          inputSampleRate: uw,
          outputGain: jw,
          channelMappingFamily: pw,
          channelMappingTable: ow
        }
      },
      Jw = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      Vw = ww => {
        const Pw = ww[0] >> 3,
          Uw = 3 & ww[0];
        let Fw;
        return Fw = 0 === Uw ? 1 : 1 === Uw || 2 === Uw ? 2 : 63 & ww[1], {
          durationInSamples: Jw[Pw] * Fw
        }
      },
      rw = ww => {
        if (ww.length < 7) throw new Error("Setup header is too short.");
        if (5 !== ww[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...ww.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const Pw = ww.length,
          Uw = new Uint8Array(Pw);
        for (let Kw = 0; Kw < Pw; Kw++) Uw[Kw] = ww[Pw - 1 - Kw];
        const Fw = new Kw.b(Uw);
        let Dw = 0;
        for (; Fw.getBitsLeft() > 97;)
          if (1 === Fw.readBits(1)) {
            Dw = Fw.pos;
            break
          } if (0 === Dw) throw new Error("Invalid Setup header: framing bit not found.");
        let uw = 0,
          jw = !1,
          pw = 0;
        for (; Fw.getBitsLeft() >= 97;) {
          const ww = Fw.pos,
            Pw = Fw.readBits(8),
            Uw = Fw.readBits(16),
            Dw = Fw.readBits(16);
          if (Pw > 63 || 0 !== Uw || 0 !== Dw) {
            Fw.pos = ww;
            break
          }
          if (Fw.skipBits(1), uw++, uw > 64) break;
          Fw.clone().readBits(6) + 1 === uw && (jw = !0, pw = uw)
        }
        if (!jw) throw new Error("Invalid Setup header: mode header not found.");
        if (pw > 63) throw new Error(`Unsupported mode count: ${pw}.`);
        const ow = pw;
        Fw.pos = 0, Fw.skipBits(Dw);
        const Lw = Array(ow).fill(0);
        for (let Kw = ow - 1; Kw >= 0; Kw--) Fw.skipBits(40), Lw[Kw] = Fw.readBits(1);
        return {
          modeBlockflags: Lw
        }
      },
      Iw = (ww, Pw, Uw) => {
        switch (ww) {
          case "avc":
            for (const ww of ((ww, Pw) => {
                if (Pw.description) {
                  const Uw = 3 & (0, Dw.xd)(Pw.description)[4];
                  return Qw(ww, Uw + 1)
                }
                return ew(ww)
              })(Uw, Pw)) {
              const Pw = Uw[ww.offset],
                Fw = hw(Pw);
              if (Fw >= ow.NON_IDR_SLICE && Fw <= ow.SLICE_DPC) return "delta";
              if (Fw === ow.IDR) return "key";
              if (Fw === ow.SEI && !(0, Dw.Ib)()) {
                const Pw = Uw.subarray(ww.offset, ww.offset + ww.length),
                  Fw = Ew(Pw);
                let uw = 1;
                do {
                  let ww = 0;
                  for (;;) {
                    const Pw = Fw[uw++];
                    if (void 0 === Pw) break;
                    if (ww += Pw, Pw < 255) break
                  }
                  let Pw = 0;
                  for (;;) {
                    const ww = Fw[uw++];
                    if (void 0 === ww) break;
                    if (Pw += ww, ww < 255) break
                  }
                  if (ww === 6) {
                    const ww = new Kw.b(Fw);
                    ww.pos = 8 * uw;
                    const Pw = (0, Dw.Hc)(ww),
                      Uw = ww.readBits(1);
                    if (0 === Pw && 1 === Uw) return "key"
                  }
                  uw += Pw
                } while (uw < Fw.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const ww of Hw(Uw, Pw)) {
              const Pw = qw(Uw[ww.offset]);
              if (Pw < Lw.BLA_W_LP) return "delta";
              if (Pw <= Lw.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & Uw[0]) ? "key" : "delta";
          case "vp9": {
            const ww = new Kw.b(Uw);
            if (2 !== ww.readBits(2)) return null;
            const Pw = ww.readBits(1);
            3 === (ww.readBits(1) << 1) + Pw && ww.skipBits(1);
            if (ww.readBits(1)) return null;
            return 0 === ww.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let ww = !1;
            for (const {
                type: Pw,
                data: Fw
              }
              of yw(Uw))
              if (1 === Pw) {
                const Pw = new Kw.b(Fw);
                Pw.skipBits(4), ww = !!Pw.readBits(1)
              } else if (3 === Pw || 6 === Pw || 7 === Pw) {
              if (ww) return "key";
              const Pw = new Kw.b(Fw);
              if (Pw.readBits(1)) return null;
              return 0 === Pw.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, Dw.K)(ww), (0, Dw.M)(!1)
        }
      };
    var Xw;
    ! function(ww) {
      ww[ww.STREAMINFO = 0] = "STREAMINFO", ww[ww.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", ww[ww.PICTURE = 6] = "PICTURE"
    }(Xw || (Xw = {}));
    const Nw = (ww, Pw, Uw) => {
        const Fw = [ww],
          uw = Dw.rd.encode(tw.d);
        let jw = new Uint8Array(4 + uw.length),
          pw = new DataView(jw.buffer);
        pw.setUint32(0, uw.length, !0), jw.set(uw, 4), Fw.push(jw);
        const ow = [],
          Lw = (ww, Pw) => {
            const Uw = `${ww}=${Pw}`,
              uw = Dw.rd.encode(Uw);
            jw = new Uint8Array(4 + uw.length), pw = new DataView(jw.buffer), pw.setUint32(0, uw.length, !0), jw.set(uw, 4), Fw.push(jw), ow.push(ww)
          };
        for (const {
            key: tw,
            value: Ew
          }
          of(0, Dw.kc)(Pw)) switch (tw) {
          case "title":
            Lw("TITLE", Ew);
            break;
          case "description":
            Lw("DESCRIPTION", Ew);
            break;
          case "artist":
            Lw("ARTIST", Ew);
            break;
          case "album":
            Lw("ALBUM", Ew);
            break;
          case "albumArtist":
            Lw("ALBUMARTIST", Ew);
            break;
          case "genre":
            Lw("GENRE", Ew);
            break;
          case "date":
            Lw("DATE", Ew.toISOString().slice(0, 10));
            break;
          case "comment":
            Lw("COMMENT", Ew);
            break;
          case "lyrics":
            Lw("LYRICS", Ew);
            break;
          case "trackNumber":
            Lw("TRACKNUMBER", Ew.toString());
            break;
          case "tracksTotal":
            Lw("TRACKTOTAL", Ew.toString());
            break;
          case "discNumber":
            Lw("DISCNUMBER", Ew.toString());
            break;
          case "discsTotal":
            Lw("DISCTOTAL", Ew.toString());
            break;
          case "beatsPerMinute":
            Lw("BPM", Ew.toString());
            break;
          case "images":
            if (!Uw) break;
            for (const ww of Ew) {
              const Pw = "coverFront" === ww.kind ? 3 : "coverBack" === ww.kind ? 4 : 0,
                Uw = new Uint8Array(ww.mimeType.length);
              for (let Dw = 0; Dw < ww.mimeType.length; Dw++) Uw[Dw] = ww.mimeType.charCodeAt(Dw);
              const Fw = Dw.rd.encode(ww.description ?? ""),
                uw = new Uint8Array(8 + Uw.length + 4 + Fw.length + 16 + 4 + ww.data.length),
                jw = (0, Dw.wd)(uw);
              jw.setUint32(0, Pw, !1), jw.setUint32(4, Uw.length, !1), uw.set(Uw, 8), jw.setUint32(8 + Uw.length, Fw.length, !1), uw.set(Fw, 12 + Uw.length), jw.setUint32(28 + Uw.length + Fw.length, ww.data.length, !1), uw.set(ww.data, 32 + Uw.length + Fw.length);
              Lw("METADATA_BLOCK_PICTURE", (0, Dw.T)(uw))
            }
            break;
          case "raw":
            break;
          default:
            (0, Dw.K)(tw)
        }
        if (Pw.raw)
          for (const Dw in Pw.raw) {
            const ww = Pw.raw[Dw] ?? Pw.raw[Dw.toLowerCase()];
            if ("vendor" !== Dw && null != ww && !ow.includes(Dw))
              if ("string" === typeof ww) Lw(Dw, ww);
              else if (Array.isArray(ww)) {
              if (ww.every((ww => "string" === typeof ww)))
                for (const Pw of ww) Lw(Dw, Pw)
            }
          }
        const Kw = new Uint8Array(4);
        (0, Dw.wd)(Kw).setUint32(0, ow.length, !0), Fw.splice(2, 0, Kw);
        const ew = Fw.reduce(((ww, Pw) => ww + Pw.length), 0),
          Qw = new Uint8Array(ew);
        let hw = 0;
        for (const Dw of Fw) Qw.set(Dw, hw), hw += Dw.length;
        return Qw
      },
      bw = ww => {
        if (ww.length < 7) return null;
        if (11 !== ww[0] || 119 !== ww[1]) return null;
        const Pw = new Kw.b(ww);
        Pw.skipBits(16), Pw.skipBits(16);
        const Uw = Pw.readBits(2);
        if (3 === Uw) return null;
        const Fw = Pw.readBits(6),
          Dw = Pw.readBits(5);
        if (Dw > 8) return null;
        const uw = Pw.readBits(3),
          jw = Pw.readBits(3);
        0 !== (1 & jw) && 1 !== jw && Pw.skipBits(2), 0 !== (4 & jw) && Pw.skipBits(2), 2 === jw && Pw.skipBits(2);
        return {
          fscod: Uw,
          bsid: Dw,
          bsmod: uw,
          acmod: jw,
          lfeon: Pw.readBits(1),
          bitRateCode: Math.floor(Fw / 2)
        }
      },
      wP = new Uint8Array([5, 4, 65, 67, 45, 51]),
      PP = new Uint8Array([5, 4, 69, 65, 67, 51]),
      UP = [1, 2, 3, 6],
      FP = ww => {
        if (ww.length < 6) return null;
        if (11 !== ww[0] || 119 !== ww[1]) return null;
        const Pw = new Kw.b(ww);
        Pw.skipBits(16);
        const Uw = Pw.readBits(2);
        if (Pw.skipBits(3), 0 !== Uw && 2 !== Uw) return null;
        const Fw = Pw.readBits(11),
          Dw = Pw.readBits(2);
        let uw, ow = 0;
        3 === Dw ? (ow = Pw.readBits(2), uw = 3) : uw = Pw.readBits(2);
        const Lw = Pw.readBits(3),
          tw = Pw.readBits(1),
          ew = Pw.readBits(5);
        if (ew < 11 || ew > 16) return null;
        const Qw = UP[uw];
        let hw;
        hw = Dw < 3 ? jw[Dw] / 1e3 : pw[ow] / 1e3;
        return {
          dataRate: Math.round((Fw + 1) * hw / (16 * Qw)),
          substreams: [{
            fscod: Dw,
            fscod2: ow,
            bsid: ew,
            bsmod: 0,
            acmod: Lw,
            lfeon: tw,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      DP = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      uP = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      jP = [16, 16, 20, 20, 0, 24, 24, 0],
      pP = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      oP = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      LP = [32e3, 44100, 48e3, 0],
      KP = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      tP = [512, 1024, 2048, 4096],
      eP = ww => {
        const Pw = QP(ww),
          Uw = (0, Dw.wd)(ww);
        let Fw = Pw ? 4 * Math.ceil(Pw.frameSize / 4) : 0,
          uw = null;
        for (; Fw + 4 <= ww.length && 1683496997 === Uw.getUint32(Fw);) {
          const Pw = hP(ww.subarray(Fw));
          if (!Pw) break;
          uw ??= Pw, Fw += Pw.frameSize
        }
        if (Pw) return {
          frameSize: uw ? Fw : Pw.frameSize,
          sampleRate: Pw.sampleRate,
          numberOfChannels: Pw.numberOfChannels,
          sampleCount: Pw.sampleCount,
          channelLayout: Pw.channelLayout,
          pcmResolution: Pw.pcmResolution,
          bitRate: Pw.bitRate,
          core: Pw,
          hasExtensions: null !== uw
        };
        if (!uw?.asset) return null;
        const {
          asset: jw
        } = uw;
        return {
          frameSize: Fw,
          sampleRate: jw.sampleRate,
          numberOfChannels: jw.numberOfChannels,
          sampleCount: jw.sampleCount,
          channelLayout: jw.channelLayout,
          pcmResolution: jw.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      QP = ww => {
        if (ww.length < 18) return null;
        if (127 !== ww[0] || 254 !== ww[1] || 128 !== ww[2] || 1 !== ww[3]) return null;
        const Pw = new Kw.b(ww);
        if (Pw.skipBits(32), Pw.skipBits(1), 31 !== Pw.readBits(5)) return null;
        const Uw = Pw.readBits(1),
          Fw = Pw.readBits(7) + 1;
        if (Fw % 8 !== 0) return null;
        const Dw = Pw.readBits(14) + 1;
        if (Dw < 96) return null;
        const uw = Pw.readBits(6);
        if (uw >= pP.length) return null;
        const jw = DP[Pw.readBits(4)];
        if (0 === jw) return null;
        const pw = uP[Pw.readBits(5)];
        if (0 !== Pw.readBits(1)) return null;
        Pw.skipBits(4), Pw.skipBits(5);
        const ow = Pw.readBits(2);
        if (3 === ow) return null;
        Pw.skipBits(1), Uw && Pw.skipBits(16), Pw.skipBits(7);
        const Lw = jP[Pw.readBits(3)];
        if (0 === Lw) return null;
        const tw = 0 !== ow;
        return {
          frameSize: Dw,
          sampleRate: jw,
          numberOfChannels: pP[uw] + (tw ? 1 : 0),
          sampleCount: 32 * Fw,
          channelLayout: oP[uw] | (tw ? 8 : 0),
          amode: uw,
          lfePresent: tw,
          bitRate: pw,
          pcmResolution: Lw
        }
      },
      hP = ww => {
        if (ww.length < 10) return null;
        if (100 !== ww[0] || 88 !== ww[1] || 32 !== ww[2] || 37 !== ww[3]) return null;
        const Pw = new Kw.b(ww);
        Pw.skipBits(32), Pw.skipBits(8);
        const Uw = Pw.readBits(2),
          Fw = Pw.readBits(1),
          uw = 8 + 4 * Fw,
          jw = 16 + 4 * Fw;
        Pw.skipBits(uw);
        const pw = Pw.readBits(jw) + 1,
          ow = {
            frameSize: pw,
            asset: null
          };
        if (!Pw.readBits(1)) return ow;
        const Lw = LP[Pw.readBits(2)],
          tw = 512 * (Pw.readBits(3) + 1);
        Pw.readBits(1) && Pw.skipBits(36);
        const ew = Pw.readBits(3) + 1,
          Qw = Pw.readBits(3) + 1,
          hw = [];
        for (let Dw = 0; Dw < ew; Dw++) hw.push(Pw.readBits(Uw + 1));
        for (const Kw of hw) Pw.skipBits(8 * (0, Dw.Dc)(Kw));
        if (Pw.readBits(1)) {
          Pw.skipBits(2);
          const ww = Pw.readBits(2) + 1 << 2,
            Uw = Pw.readBits(2) + 1;
          Pw.skipBits(Uw * ww)
        }
        for (let Dw = 0; Dw < Qw; Dw++) Pw.skipBits(jw);
        Pw.skipBits(9), Pw.skipBits(3), Pw.readBits(1) && Pw.skipBits(4), Pw.readBits(1) && Pw.skipBits(24), Pw.readBits(1) && Pw.skipBits(8 * (Pw.readBits(10) + 1));
        const Ew = Pw.readBits(5) + 1,
          Zw = KP[Pw.readBits(4)],
          gw = Pw.readBits(8) + 1;
        let Ww = 0;
        if (Pw.readBits(1) && (gw > 2 && Pw.skipBits(1), gw > 6 && Pw.skipBits(1), Pw.readBits(1))) {
          const ww = Pw.readBits(2) + 1 << 2;
          Ww = Pw.readBits(ww)
        }
        return 0 === Lw || Pw.getBitsLeft() < 0 ? ow : {
          frameSize: pw,
          asset: {
            sampleRate: Zw,
            numberOfChannels: gw,
            sampleCount: Math.round(tw * Zw / Lw),
            channelLayout: Ww,
            pcmResolution: Ew
          }
        }
      },
      EP = ww => {
        const Pw = new Uint8Array(20),
          Uw = (0, Dw.wd)(Pw);
        Uw.setUint32(0, ww.sampleRate), Uw.setUint32(4, ww.bitRate), Uw.setUint32(8, ww.bitRate), Pw[12] = ww.pcmResolution;
        const Fw = ww.core && !ww.hasExtensions ? 1 : 0,
          uw = new Kw.b(Pw);
        return uw.seekToByte(13), uw.writeBits(2, Math.max(tP.indexOf(ww.sampleCount), 0)), uw.writeBits(5, Fw), uw.writeBits(1, ww.core?.lfePresent ? 1 : 0), uw.writeBits(6, ww.core?.amode ?? 0), uw.writeBits(14, ww.core ? ww.core.frameSize - 1 : 0), uw.writeBits(1, 0), uw.writeBits(3, 0), uw.writeBits(16, ww.channelLayout), uw.writeBits(1, 0), uw.writeBits(1, 0), uw.writeBits(1, 0), uw.writeBits(5, 0), Pw
      }
  },
  42530: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => aw,
      B: () => sw,
      C: () => fw,
      D: () => mw,
      F: () => Mw,
      H: () => qw,
      K: () => Gw,
      N: () => vw,
      R: () => kw,
      b: () => ow,
      e: () => Kw,
      f: () => pw,
      h: () => dw,
      j: () => jw,
      m: () => Lw,
      o: () => uw,
      r: () => ew,
      s: () => lw,
      u: () => nw,
      y: () => Aw
    });
    var Fw = Uw(42534),
      Dw = Uw(42509);
    const uw = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      jw = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      pw = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      ow = [...pw, ...jw],
      Lw = ["webvtt"],
      Kw = [{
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
      tw = [{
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
      ew = [{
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
      Qw = [{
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
      hw = ".01.01.01.01.00",
      Ew = ".0.110.01.01.01.0",
      Zw = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      gw = ["dtsc", "dtsh", "dtsl", "dtse"],
      Ww = [{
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
      nw = (ww, Pw, Uw, Fw, uw) => {
        if ("avc" === ww) {
          const ww = 100,
            uw = Math.ceil(Pw / 16) * Math.ceil(Uw / 16),
            jw = Kw.find((ww => uw <= ww.maxMacroblocks && Fw <= ww.maxBitrate)) ?? (0, Dw.nc)(Kw),
            pw = jw ? jw.level : 0;
          return `avc1.${ww.toString(16).padStart(2,"0")}${"00"}${pw.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === ww) {
          const ww = "",
            uw = 1,
            jw = "6",
            pw = Pw * Uw,
            ow = tw.find((ww => pw <= ww.maxPictureSize && Fw <= ww.maxBitrate)) ?? (0, Dw.nc)(tw),
            Lw = "B0";
          return `hev1.${ww}${uw}.${jw}.${ow.tier}${ow.level}.${Lw}`
        }
        if ("vp8" === ww) return "vp8";
        if ("vp9" === ww) {
          const ww = Pw * Uw,
            uw = "08";
          return `vp09.${"00"}.${(ew.find((Pw=>ww<=Pw.maxPictureSize&&Fw<=Pw.maxBitrate))??(0,Dw.nc)(ew)).level.toString().padStart(2,"0")}.${uw}`
        }
        if ("av1" === ww) {
          const ww = 0,
            uw = Pw * Uw,
            jw = Qw.find((ww => uw <= ww.maxPictureSize && Fw <= ww.maxBitrate)) ?? (0, Dw.nc)(Qw),
            pw = "08";
          return `av01.${ww}.${jw.level.toString().padStart(2,"0")}${jw.tier}.${pw}`
        }
        if ("prores" === ww) {
          const ww = 2073600,
            Dw = Math.pow(Pw * Uw / ww, .95),
            jw = Ww.filter((ww => ww.alpha === uw));
          let pw = jw[0].fourCc,
            ow = 1 / 0;
          for (const {
              fourCc: Pw,
              bitrate: Uw
            }
            of jw) {
            const ww = Math.abs(Uw * Dw - Fw);
            ww < ow && (ow = ww, pw = Pw)
          }
          return pw
        }
        throw (0, Dw.K)(ww), new TypeError(`Unhandled codec '${String(ww)}'.`)
      },
      sw = ww => {
        const Pw = ww.split(".");
        return [1, 1, Number(Pw[1]), 2, 1, Number(Pw[2]), 3, 1, Number(Pw[3]), 4, 1, Pw[4] ? Number(Pw[4]) : 1]
      },
      aw = ww => {
        const Pw = ww.split("."),
          Uw = Number(Pw[1]),
          Fw = Pw[2],
          Dw = (Uw << 5) + Number(Fw.slice(0, -1)),
          uw = "H" === Fw.slice(-1) ? 1 : 0,
          jw = Number(Pw[3]);
        return [129, Dw, (uw << 7) + ((8 === jw ? 0 : 1) << 6) + ((12 === jw ? 1 : 0) << 5) + ((Pw[4] ? Number(Pw[4]) : 0) << 4) + ((Pw[5] ? Number(Pw[5][0]) : 1) << 3) + ((Pw[5] ? Number(Pw[5][1]) : 1) << 2) + (Pw[5] ? Number(Pw[5][2]) : 0), 0]
      },
      Aw = ww => {
        const {
          codec: Pw,
          codecDescription: Uw,
          colorSpace: uw,
          avcCodecInfo: jw,
          hevcCodecInfo: pw,
          vp9CodecInfo: ow,
          av1CodecInfo: Lw,
          proresFormat: Kw
        } = ww;
        if ("avc" === Pw) {
          if ((0, Dw.M)(null !== ww.avcType), jw) {
            const Pw = new Uint8Array([jw.avcProfileIndication, jw.profileCompatibility, jw.avcLevelIndication]);
            return `avc${ww.avcType}.${(0,Dw.V)(Pw)}`
          }
          if (!Uw || Uw.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${ww.avcType}.${(0,Dw.V)(Uw.subarray(1,4))}`
        }
        if ("hevc" === Pw) {
          let ww, Pw, Fw, uw, jw, ow;
          if (pw) ww = pw.generalProfileSpace, Pw = pw.generalProfileIdc, Fw = (0, Dw.Nc)(pw.generalProfileCompatibilityFlags), uw = pw.generalTierFlag, jw = pw.generalLevelIdc, ow = [...pw.generalConstraintIndicatorFlags];
          else {
            if (!Uw || Uw.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const pw = (0, Dw.wd)(Uw),
              Lw = pw.getUint8(1);
            ww = Lw >> 6 & 3, Pw = 31 & Lw, Fw = (0, Dw.Nc)(pw.getUint32(2)), uw = Lw >> 5 & 1, jw = pw.getUint8(12), ow = [];
            for (let ww = 0; ww < 6; ww++) ow.push(pw.getUint8(6 + ww))
          }
          let Lw = "hev1.";
          for (Lw += ["", "A", "B", "C"][ww] + Pw, Lw += ".", Lw += Fw.toString(16).toUpperCase(), Lw += ".", Lw += 0 === uw ? "L" : "H", Lw += jw; ow.length > 0 && 0 === ow[ow.length - 1];) ow.pop();
          return ow.length > 0 && (Lw += ".", Lw += ow.map((ww => ww.toString(16).toUpperCase())).join(".")), Lw
        }
        if ("vp8" === Pw) return "vp8";
        if ("vp9" === Pw) {
          if (!ow) {
            const Pw = ww.width * ww.height;
            let Uw = (0, Dw.nc)(ew).level;
            for (const ww of ew)
              if (Pw <= ww.maxPictureSize) {
                Uw = ww.level;
                break
              } return `vp09.00.${Uw.toString().padStart(2,"0")}.08`
          }
          let Pw = `vp09.${ow.profile.toString().padStart(2,"0")}.${ow.level.toString().padStart(2,"0")}.${ow.bitDepth.toString().padStart(2,"0")}.${ow.chromaSubsampling.toString().padStart(2,"0")}`;
          return Pw += `.${ow.colourPrimaries.toString().padStart(2,"0")}.${ow.transferCharacteristics.toString().padStart(2,"0")}.${ow.matrixCoefficients.toString().padStart(2,"0")}.${ow.videoFullRangeFlag.toString().padStart(2,"0")}`, Pw.endsWith(hw) && (Pw = Pw.slice(0, -15)), Pw
        }
        if ("av1" === Pw) {
          if (!Lw) {
            const Pw = ww.width * ww.height;
            let Uw = (0, Dw.nc)(ew).level;
            for (const ww of ew)
              if (Pw <= ww.maxPictureSize) {
                Uw = ww.level;
                break
              } return `av01.0.${Uw.toString().padStart(2,"0")}M.08`
          }
          const Pw = Lw.profile,
            Uw = Lw.level.toString().padStart(2, "0"),
            jw = Lw.tier ? "H" : "M",
            pw = Lw.bitDepth.toString().padStart(2, "0"),
            ow = Lw.monochrome ? "1" : "0",
            Kw = 100 * Lw.chromaSubsamplingX + 10 * Lw.chromaSubsamplingY + 1 * (Lw.chromaSubsamplingX && Lw.chromaSubsamplingY ? Lw.chromaSamplePosition : 0);
          let tw, Qw, hw, Zw;
          (0, Fw.s)(Lw) ? (tw = Lw.colourPrimaries, Qw = Lw.transferCharacteristics, hw = Lw.matrixCoefficients, Zw = Lw.videoFullRangeFlag) : (tw = uw?.primaries ? Dw.e[uw.primaries] : 1, Qw = uw?.transfer ? Dw.y[uw.transfer] : 1, hw = uw?.matrix ? Dw.q[uw.matrix] : 1, Zw = uw?.fullRange ? 1 : 0);
          let gw = `av01.${Pw}.${Uw}${jw}.${pw}`;
          return gw += `.${ow}.${Kw.toString().padStart(3,"0")}`, gw += `.${tw.toString().padStart(2,"0")}`, gw += `.${Qw.toString().padStart(2,"0")}`, gw += `.${hw.toString().padStart(2,"0")}`, gw += `.${Zw}`, gw.endsWith(Ew) && (gw = gw.slice(0, -17)), gw
        }
        if ("prores" === Pw) return Kw ?? "apch";
        throw null !== Pw && (0, Dw.K)(Pw), new TypeError(`Unhandled codec '${Pw}'.`)
      },
      lw = (ww, Pw, Uw) => {
        if ("aac" === ww) return Pw >= 2 && Uw <= 24e3 ? "mp4a.40.29" : Uw <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === ww) return "mp3";
        if ("opus" === ww) return "opus";
        if ("vorbis" === ww) return "vorbis";
        if ("flac" === ww) return "flac";
        if ("ac3" === ww) return "ac-3";
        if ("eac3" === ww) return "ec-3";
        if ("dts" === ww) return "dtsc";
        if (jw.includes(ww)) return ww;
        throw new TypeError(`Unhandled codec '${ww}'.`)
      },
      dw = 48e3,
      Hw = /^pcm-([usf])(\d+)(be)?$/,
      qw = ww => {
        if ((0, Dw.M)(jw.includes(ww)), "ulaw" === ww) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === ww) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const Pw = Hw.exec(ww);
        let Uw;
        (0, Dw.M)(Pw), Uw = "u" === Pw[1] ? "unsigned" : "s" === Pw[1] ? "signed" : "float";
        return {
          dataType: Uw,
          sampleSize: Number(Pw[2]) / 8,
          littleEndian: "be" !== Pw[3],
          silentValue: "pcm-u8" === ww ? 128 : 0
        }
      },
      Mw = ww => ww.startsWith("avc1") || ww.startsWith("avc3") ? "avc" : ww.startsWith("hev1") || ww.startsWith("hvc1") ? "hevc" : "vp8" === ww ? "vp8" : ww.startsWith("vp09") ? "vp9" : ww.startsWith("av01") ? "av1" : Zw.includes(ww) ? "prores" : "mp3" === ww || "mp4a.69" === ww || "mp4a.6B" === ww || "mp4a.6b" === ww || "mp4a.40.34" === ww ? "mp3" : ww.startsWith("mp4a.40.") || "mp4a.67" === ww ? "aac" : "opus" === ww || "Opus" === ww ? "opus" : "vorbis" === ww ? "vorbis" : "flac" === ww ? "flac" : "ac-3" === ww || "ac3" === ww ? "ac3" : "ec-3" === ww || "eac3" === ww ? "eac3" : gw.includes(ww) ? "dts" : "ulaw" === ww ? "ulaw" : "alaw" === ww ? "alaw" : Hw.test(ww) ? ww : "webvtt" === ww ? "webvtt" : null,
      mw = ww => "avc" === ww ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === ww ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      fw = ww => "aac" === ww ? {
        aac: {
          format: "aac"
        }
      } : "opus" === ww ? {
        opus: {
          format: "opus"
        }
      } : {},
      Bw = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Zw],
      zw = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      Yw = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      Sw = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      iw = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      kw = (ww, Pw) => {
        if (!ww) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof ww) throw new TypeError("Video chunk metadata must be an object.");
        if (!ww.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ww.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ww.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Bw.some((Pw => ww.decoderConfig.codec.startsWith(Pw)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ww.decoderConfig.codedWidth) || ww.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(ww.decoderConfig.codedHeight) || ww.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== ww.decoderConfig.displayAspectWidth && (!Number.isInteger(ww.decoderConfig.displayAspectWidth) || ww.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== ww.decoderConfig.displayAspectHeight && (!Number.isInteger(ww.decoderConfig.displayAspectHeight) || ww.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== ww.decoderConfig.displayAspectWidth !== (void 0 !== ww.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== ww.decoderConfig.description && !(0, Dw.Fb)(ww.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== ww.decoderConfig.colorSpace) {
          const {
            colorSpace: Pw
          } = ww.decoderConfig;
          if ("object" !== typeof Pw) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const Uw = Object.keys(Dw.e);
          if (null != Pw.primaries && !Uw.includes(Pw.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Uw.join(", ")}.`);
          const Fw = Object.keys(Dw.y);
          if (null != Pw.transfer && !Fw.includes(Pw.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Fw.join(", ")}.`);
          const uw = Object.keys(Dw.q);
          if (null != Pw.matrix && !uw.includes(Pw.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${uw.join(", ")}.`);
          if (null != Pw.fullRange && "boolean" !== typeof Pw.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (ww.decoderConfig.codec.startsWith("avc1") || ww.decoderConfig.codec.startsWith("avc3")) {
          if (!zw.test(ww.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (ww.decoderConfig.codec.startsWith("hev1") || ww.decoderConfig.codec.startsWith("hvc1")) {
          if (!Yw.test(ww.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (ww.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== ww.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (ww.decoderConfig.codec.startsWith("vp09")) {
          if (!Sw.test(ww.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (ww.decoderConfig.codec.startsWith("av01")) {
          if (!iw.test(ww.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Zw.some((Pw => ww.decoderConfig.codec.startsWith(Pw))) && !Zw.some((Pw => ww.decoderConfig.codec === Pw))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Zw.join(", ")}.`);
        if (null !== Pw && Mw(ww.decoderConfig.codec) !== Pw) throw new TypeError(`Video chunk metadata decoder configuration codec string '${ww.decoderConfig.codec}' does not fit to the track codec '${Pw}'.`)
      },
      xw = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      Gw = (ww, Pw) => {
        if (!ww) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof ww) throw new TypeError("Audio chunk metadata must be an object.");
        if (!ww.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ww.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ww.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!xw.some((Pw => ww.decoderConfig.codec.startsWith(Pw)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ww.decoderConfig.sampleRate) || ww.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(ww.decoderConfig.numberOfChannels) || ww.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== ww.decoderConfig.description && !(0, Dw.Fb)(ww.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (ww.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== ww.decoderConfig.codec && "mp4a.6B" !== ww.decoderConfig.codec && "mp4a.6b" !== ww.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(ww.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (ww.decoderConfig.codec.startsWith("mp3") || ww.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== ww.decoderConfig.codec && "mp4a.69" !== ww.decoderConfig.codec && "mp4a.6B" !== ww.decoderConfig.codec && "mp4a.6b" !== ww.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (ww.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== ww.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (ww.decoderConfig.description && ww.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (ww.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== ww.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!ww.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (ww.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== ww.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const Pw = 42;
          if (!ww.decoderConfig.description || ww.decoderConfig.description.byteLength < Pw) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (ww.decoderConfig.codec.startsWith("ac-3") || ww.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== ww.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (ww.decoderConfig.codec.startsWith("ec-3") || ww.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== ww.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (ww.decoderConfig.codec.startsWith("dts")) {
          if (!gw.includes(ww.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${gw.join(", ")}.`)
        } else if ((ww.decoderConfig.codec.startsWith("pcm") || ww.decoderConfig.codec.startsWith("ulaw") || ww.decoderConfig.codec.startsWith("alaw")) && !jw.includes(ww.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${jw.join(", ")}).`);
        if (null !== Pw && Mw(ww.decoderConfig.codec) !== Pw) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${ww.decoderConfig.codec}' does not fit to the track codec '${Pw}'.`)
      },
      vw = ww => {
        if (!ww) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof ww) throw new TypeError("Subtitle metadata must be an object.");
        if (!ww.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof ww.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof ww.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42570: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ew,
      e: () => tw,
      i: () => gw,
      k: () => ow,
      n: () => Ww,
      p: () => Lw,
      q: () => jw
    });
    var Fw = Uw(42530),
      Dw = Uw(42509),
      uw = Uw(42573);
    new Map, new Map;
    const jw = ww => {
        if (!ww || "object" !== typeof ww) throw new TypeError("Encoding config must be an object.");
        if (!Fw.o.includes(ww.codec)) throw new TypeError(`Invalid video codec '${ww.codec}'. Must be one of: ${Fw.o.join(", ")}.`);
        const Pw = ww.bitrate;
        if (void 0 === ww.quality && void 0 === Pw) throw new TypeError("config.quality must be provided.");
        if (void 0 !== ww.quality && void 0 !== Pw) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ww.quality && !(ww.quality instanceof ew)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Pw && !(Pw instanceof ew) && (!Number.isInteger(Pw) || Pw <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== ww.keyFrameInterval && (!Number.isFinite(ww.keyFrameInterval) || ww.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== ww.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(ww.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== ww.transform) {
          if ("object" !== typeof ww.transform || !ww.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== ww.transform.width && (!Number.isInteger(ww.transform.width) || ww.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== ww.transform.height && (!Number.isInteger(ww.transform.height) || ww.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== ww.transform.fit && !["fill", "contain", "cover"].includes(ww.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== ww.transform.width && void 0 !== ww.transform.height && void 0 === ww.transform.fit && !["fill", "contain", "cover"].includes(ww.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== ww.transform.fit && ["fill", "contain", "cover"].includes(ww.sizeChangeBehavior) && ww.transform.fit !== ww.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== ww.transform.rotate && ![0, 90, 180, 270].includes(ww.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== ww.transform.flip && "boolean" !== typeof ww.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== ww.transform.crop && (0, uw.n)(ww.transform.crop, "config.transform."), void 0 !== ww.transform.process && "function" !== typeof ww.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== ww.transform.frameRate && (!Number.isFinite(ww.transform.frameRate) || ww.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== ww.transform.force && "boolean" !== typeof ww.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== ww.onEncodedPacket && "function" !== typeof ww.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ww.onEncoderConfig && "function" !== typeof ww.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ww.onEncodedSample && "function" !== typeof ww.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        pw(ww.codec, ww)
      },
      pw = (ww, Pw) => {
        if (!Pw || "object" !== typeof Pw) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== Pw.alpha && !["discard", "keep"].includes(Pw.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const Uw = Pw.bitrateMode;
        if (void 0 !== Uw && !["constant", "variable"].includes(Uw)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Pw.latencyMode && !["quality", "realtime"].includes(Pw.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== Pw.fullCodecString && "string" !== typeof Pw.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Pw.fullCodecString && (0, Fw.F)(Pw.fullCodecString) !== ww) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ww}).`);
        if (void 0 !== Pw.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(Pw.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== Pw.scalabilityMode && "string" !== typeof Pw.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== Pw.contentHint && "string" !== typeof Pw.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      ow = ww => {
        const Pw = ww.bitrateMode,
          Uw = ww.quality._toVideoRateControl(ww.codec, ww.width, ww.height, Pw),
          uw = (Pw, Uw, Dw) => ({
            codec: ww.fullCodecString ?? (0, Fw.u)(ww.codec, ww.width, ww.height, Dw, "keep" === ww.alpha),
            width: ww.width,
            height: ww.height,
            displayWidth: ww.squarePixelWidth,
            displayHeight: ww.squarePixelHeight,
            bitrate: Pw,
            bitrateMode: Uw,
            alpha: ww.alpha ?? "discard",
            framerate: ww.framerate,
            latencyMode: ww.latencyMode,
            hardwareAcceleration: ww.hardwareAcceleration,
            scalabilityMode: ww.scalabilityMode,
            contentHint: ww.contentHint,
            ...(0, Fw.D)(ww.codec)
          }),
          jw = [];
        return null !== Uw.quantizer && jw.push({
          config: uw(void 0, "quantizer", Uw.bitrate),
          quantizer: Uw.quantizer
        }), "quantizer" !== Uw.bitrateMode && jw.push({
          config: uw(Uw.bitrate, Uw.bitrateMode, Uw.bitrate),
          quantizer: null
        }), (0, Dw.M)(jw.length > 0), jw
      },
      Lw = ww => {
        if (!ww || "object" !== typeof ww) throw new TypeError("Encoding config must be an object.");
        if (!Fw.b.includes(ww.codec)) throw new TypeError(`Invalid audio codec '${ww.codec}'. Must be one of: ${Fw.b.join(", ")}.`);
        const Pw = ww.bitrate;
        if (void 0 === ww.quality && void 0 === Pw && !Fw.j.includes(ww.codec) && "flac" !== ww.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== ww.quality && void 0 !== Pw) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ww.quality && !(ww.quality instanceof ew)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Pw && !(Pw instanceof ew) && (!Number.isInteger(Pw) || Pw <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== ww.transform) {
          if ("object" !== typeof ww.transform || !ww.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== ww.transform.numberOfChannels && (!Number.isInteger(ww.transform.numberOfChannels) || ww.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== ww.transform.sampleRate && (!Number.isInteger(ww.transform.sampleRate) || ww.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== ww.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(ww.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== ww.transform.process && "function" !== typeof ww.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== ww.onEncodedPacket && "function" !== typeof ww.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ww.onEncoderConfig && "function" !== typeof ww.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ww.onEncodedSample && "function" !== typeof ww.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Kw(ww.codec, ww)
      },
      Kw = (ww, Pw) => {
        if (!Pw || "object" !== typeof Pw) throw new TypeError("Encoding options must be an object.");
        const Uw = Pw.bitrateMode;
        if (void 0 !== Uw && !["constant", "variable"].includes(Uw)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Pw.fullCodecString && "string" !== typeof Pw.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Pw.fullCodecString && (0, Fw.F)(Pw.fullCodecString) !== ww) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ww}).`)
      },
      tw = ww => {
        const Pw = ww.bitrateMode;
        return {
          codec: ww.fullCodecString ?? (0, Fw.s)(ww.codec, ww.numberOfChannels, ww.sampleRate),
          numberOfChannels: ww.numberOfChannels,
          sampleRate: ww.sampleRate,
          bitrate: ww.quality?._toAudioBitrate(ww.codec),
          bitrateMode: ww.quality?._bitrateMode ?? Pw,
          ...(0, Fw.C)(ww.codec)
        }
      };
    class ew {
      constructor(ww) {
        if ("number" !== typeof ww && "string" !== typeof ww || (ww = {
            quality: ww
          }), !ww || "object" !== typeof ww) throw new TypeError("options must be an object.");
        if (void 0 !== ww.bitrateMode && !["constant", "variable"].includes(ww.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in ww) {
          if ("string" === typeof ww.quality ? !(ww.quality in Qw) : "number" !== typeof ww.quality || Number.isNaN(ww.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== ww.preferBitrate && "boolean" !== typeof ww.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in ww || "quantizer" in ww) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof ww.quality ? Qw[ww.quality] : ww.quality, this._preferBitrate = ww.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== ww.bitrate && (!Number.isInteger(ww.bitrate) || ww.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== ww.quantizer && (!Number.isInteger(ww.quantizer) || ww.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === ww.bitrate && void 0 === ww.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in ww) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = ww.bitrate, this._quantizer = ww.quantizer
        }
        this._bitrateMode = ww.bitrateMode
      }
      _toVideoRateControl(ww, Pw, Uw, Fw) {
        const uw = hw[ww];
        let jw, pw = null,
          ow = this._bitrateMode ?? Fw ?? "variable";
        if (void 0 !== this._quantizer) {
          if (uw)
            if (this._quantizer < uw.min || this._quantizer > uw.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${ww}'; must be between ${uw.min} and ${uw.max}.`)
            } else pw = this._quantizer, void 0 === this._bitrate && (ow = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${ww}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && uw && !this._preferBitrate && ((0, Dw.M)(void 0 !== this._quality), pw = (0, Dw.$)(Math.round((0, Dw.oc)(uw.worst, uw.best, this._quality)), uw.min, uw.max));
        if (void 0 !== this._bitrate) jw = this._bitrate;
        else {
          let Fw = this._quality;
          void 0 === Fw && ((0, Dw.M)(null !== pw && uw), Fw = (0, Dw.$)((pw - uw.worst) / (uw.best - uw.worst), 0, 1)), jw = Zw(ww, Pw, Uw, Ew(Fw))
        }
        return {
          quantizer: pw,
          bitrate: jw,
          bitrateMode: ow
        }
      }
      _toVideoBitrate(ww, Pw, Uw) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, Dw.M)(void 0 !== this._quality), Zw(ww, Pw, Uw, Ew(this._quality)))
      }
      _toAudioBitrate(ww) {
        if (Fw.j.includes(ww) || "flac" === ww) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const Pw = Ew(this._quality),
          Uw = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [ww];
        if (!Uw) throw new Error(`Unhandled codec: ${ww}`);
        let Dw = Uw * Pw;
        if ("aac" === ww) {
          Dw = [96e3, 128e3, 16e4, 192e3].reduce(((ww, Pw) => Math.abs(Pw - Dw) < Math.abs(ww - Dw) ? Pw : ww))
        } else if ("opus" === ww || "vorbis" === ww) Dw = Math.max(6e3, Dw);
        else if ("mp3" === ww) {
          Dw = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((ww, Pw) => Math.abs(Pw - Dw) < Math.abs(ww - Dw) ? Pw : ww))
        }
        return 1e3 * Math.round(Dw / 1e3)
      }
    }
    const Qw = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      hw = {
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
      Ew = ww => .3 * Math.exp(2.5538 * ww),
      Zw = (ww, Pw, Uw, Fw) => {
        const Dw = Pw * Uw,
          uw = 3e6,
          jw = uw * Math.pow(Dw / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [ww] * Fw;
        return 1e3 * Math.ceil(jw / 1e3)
      },
      gw = (ww, Pw) => "avc" === ww ? {
        avc: {
          quantizer: Pw
        }
      } : "hevc" === ww ? {
        hevc: {
          quantizer: Pw
        }
      } : "vp9" === ww ? {
        vp9: {
          quantizer: Pw
        }
      } : "av1" === ww ? {
        av1: {
          quantizer: Pw
        }
      } : void(0, Dw.M)(!1),
      Ww = (ww, Pw) => void 0 !== ww ? ww : void 0 !== Pw ? Pw instanceof ew ? Pw : new ew({
        bitrate: Pw
      }) : void 0
  },
  42538: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw
    });
    var Fw, Dw = Uw(42509);
    ! function(ww) {
      ww[ww.Silent = 0] = "Silent", ww[ww.Errors = 1] = "Errors", ww[ww.Warnings = 2] = "Warnings", ww[ww.Info = 3] = "Info"
    }(Fw || (Fw = {}));
    class uw {
      constructor() {}
      static get level() {
        return uw._level
      }
      static set level(ww) {
        if (ww !== Fw.Silent && ww !== Fw.Errors && ww !== Fw.Warnings && ww !== Fw.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        uw._level = ww
      }
      static get _emitter() {
        return uw._emitterInstance ??= new Dw.l
      }
      static on(ww, Pw, Uw) {
        return uw._emitter.on(ww, Pw, Uw)
      }
      static _error() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        uw._emitter._emit("error", Pw), uw._level >= Fw.Errors && console.error(...Pw)
      }
      static _warn() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        uw._emitter._emit("warn", Pw), uw._level >= Fw.Warnings && console.warn(...Pw)
      }
      static _info() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        uw._emitter._emit("info", Pw), uw._level >= Fw.Info && console.info(...Pw)
      }
    }
    uw._level = Fw.Info, uw._emitterInstance = null
  },
  42576: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Lw,
      e: () => Kw,
      f: () => ow,
      h: () => tw,
      i: () => jw
    });
    Uw(42520);
    var Fw = Uw(42530);
    Uw(42509), Uw(42548);
    var Dw = Uw(42568);
    Uw(42573), Uw(42570);
    Uw(42534), Uw(42538), "function" === typeof SuppressedError && SuppressedError;
    class uw {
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
      async _flushAndClose(ww) {}
      close() {
        if (this._closingPromise) return;
        const ww = this._connectedTrack;
        if (!ww) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === ww.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== ww.output.state && "finalized" !== ww.output.state && ww.output._muxer.onTrackClose(ww)
        })()
      }
      async _flushOrWaitForOngoingClose(ww) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(ww), this._closed = !0
        })()
      }
    }
    class jw extends uw {
      constructor(ww) {
        if (super(), !Fw.o.includes(ww)) throw new TypeError(`Invalid video codec '${ww}'. Must be one of: ${Fw.o.join(", ")}.`);
        this._codec = ww
      }
    }
    const pw = (ww, Pw) => {
      if (ww.metadata.hasOnlyKeyPackets && "key" !== Pw.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class ow extends jw {
      constructor(ww) {
        super(ww)
      }
      add(ww, Pw) {
        if (!(ww instanceof Dw.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (ww.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Pw && (!Pw || "object" !== typeof Pw)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), pw(this._connectedTrack, ww), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, ww, Pw)
      }
    }
    class Lw extends uw {
      constructor(ww) {
        if (super(), !Fw.b.includes(ww)) throw new TypeError(`Invalid audio codec '${ww}'. Must be one of: ${Fw.b.join(", ")}.`);
        this._codec = ww
      }
    }
    class Kw extends Lw {
      constructor(ww) {
        super(ww)
      }
      add(ww, Pw) {
        if (!(ww instanceof Dw.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (ww.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Pw && (!Pw || "object" !== typeof Pw)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, ww, Pw)
      }
    }
    class tw extends uw {
      constructor(ww) {
        if (super(), !Fw.m.includes(ww)) throw new TypeError(`Invalid subtitle codec '${ww}'. Must be one of: ${Fw.m.join(", ")}.`);
        this._codec = ww
      }
    }
  },
  42513: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      e: () => ow,
      i: () => Dw,
      j: () => pw,
      k: () => jw,
      o: () => Lw
    });
    var Fw = Uw(42509);
    class Dw {
      constructor(ww, Pw) {
        if (this.data = ww, this.mimeType = Pw, !(ww instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof Pw) throw new TypeError("mimeType must be a string.")
      }
    }
    class uw {
      constructor(ww, Pw, Uw, Fw) {
        if (this.data = ww, this.mimeType = Pw, this.name = Uw, this.description = Fw, !(ww instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== Pw && "string" !== typeof Pw) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== Uw && "string" !== typeof Uw) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== Fw && "string" !== typeof Fw) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const jw = ww => {
        if (!ww || "object" !== typeof ww) throw new TypeError("tags must be an object.");
        if (void 0 !== ww.title && "string" !== typeof ww.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== ww.description && "string" !== typeof ww.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== ww.artist && "string" !== typeof ww.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== ww.album && "string" !== typeof ww.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== ww.albumArtist && "string" !== typeof ww.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== ww.trackNumber && (!Number.isInteger(ww.trackNumber) || ww.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== ww.tracksTotal && (!Number.isInteger(ww.tracksTotal) || ww.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== ww.discNumber && (!Number.isInteger(ww.discNumber) || ww.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== ww.discsTotal && (!Number.isInteger(ww.discsTotal) || ww.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== ww.genre && "string" !== typeof ww.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== ww.date && (!(ww.date instanceof Date) || Number.isNaN(ww.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== ww.beatsPerMinute && (!Number.isInteger(ww.beatsPerMinute) || ww.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== ww.lyrics && "string" !== typeof ww.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== ww.images) {
          if (!Array.isArray(ww.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const Pw of ww.images) {
            if (!Pw || "object" !== typeof Pw) throw new TypeError("Each image in tags.images must be an object.");
            if (!(Pw.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof Pw.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(Pw.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== ww.comment && "string" !== typeof ww.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== ww.raw) {
          if (!ww.raw || "object" !== typeof ww.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const Pw of Object.values(ww.raw))
            if (null !== Pw && "string" !== typeof Pw && (!Array.isArray(Pw) || !Pw.every((ww => "string" === typeof ww))) && !(Pw instanceof Uint8Array) && !(Pw instanceof Dw) && !(Pw instanceof uw) && !(0, Fw.Wb)(Pw)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      pw = ww => void 0 === ww.title && void 0 === ww.description && void 0 === ww.artist && void 0 === ww.album && void 0 === ww.albumArtist && void 0 === ww.trackNumber && void 0 === ww.tracksTotal && void 0 === ww.discNumber && void 0 === ww.discsTotal && void 0 === ww.genre && void 0 === ww.beatsPerMinute && void 0 === ww.date && void 0 === ww.lyrics && (!ww.images || 0 === ww.images.length) && void 0 === ww.comment && (void 0 === ww.raw || 0 === Object.keys(ww.raw).length),
      ow = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      Lw = ww => {
        if (!ww || "object" !== typeof ww) throw new TypeError("disposition must be an object.");
        if (void 0 !== ww.default && "boolean" !== typeof ww.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== ww.primary && "boolean" !== typeof ww.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== ww.forced && "boolean" !== typeof ww.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== ww.original && "boolean" !== typeof ww.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== ww.commentary && "boolean" !== typeof ww.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== ww.hearingImpaired && "boolean" !== typeof ww.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== ww.visuallyImpaired && "boolean" !== typeof ww.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  42509: (ww, Pw, Uw) => {
    function Fw(ww) {
      if (!ww) throw new Error("Assertion failed.")
    }
    Uw.d(Pw, {
      $: () => Vw,
      Bb: () => sP,
      Bd: () => fP,
      C: () => Xw,
      Dc: () => UP,
      E: () => MP,
      Ed: () => CP,
      Fb: () => Sw,
      Fc: () => vw,
      H: () => qP,
      Hc: () => nw,
      Ib: () => QP,
      Id: () => aw,
      Jb: () => EP,
      Jc: () => sw,
      K: () => yw,
      Lb: () => tP,
      M: () => Fw,
      Nb: () => DP,
      Nc: () => xw,
      Pb: () => mw,
      Q: () => Gw,
      Qc: () => tw,
      Rb: () => Ww,
      Rc: () => bw,
      T: () => aP,
      Tb: () => dP,
      V: () => kw,
      Vc: () => Nw,
      Wb: () => OP,
      Z: () => ow,
      Zb: () => gP,
      Zc: () => Qw,
      ac: () => gw,
      ad: () => GP,
      b: () => iw,
      bb: () => vP,
      dc: () => LP,
      dd: () => Tw,
      e: () => fw,
      fb: () => WP,
      gb: () => Yw,
      gd: () => Jw,
      h: () => pP,
      hb: () => Ew,
      hc: () => HP,
      id: () => Ow,
      jd: () => mP,
      kc: () => nP,
      l: () => RP,
      lb: () => jP,
      n: () => pw,
      nb: () => Lw,
      nc: () => Zw,
      nd: () => qw,
      ob: () => Cw,
      oc: () => rw,
      q: () => zw,
      qc: () => hP,
      rc: () => Iw,
      rd: () => Mw,
      s: () => uw,
      sb: () => wP,
      sd: () => yP,
      u: () => uP,
      uc: () => hw,
      wb: () => Rw,
      wc: () => jw,
      wd: () => lw,
      xd: () => Aw,
      y: () => Bw,
      yb: () => PP,
      z: () => Hw,
      zc: () => lP,
      zd: () => AP
    });
    const Dw = Math.PI / 180,
      uw = 180 / Math.PI,
      jw = ww => {
        const Pw = (ww % 360 + 360) % 360;
        if (0 === Pw || 90 === Pw || 180 === Pw || 270 === Pw) return Pw;
        throw new Error(`Invalid rotation ${ww}.`)
      },
      pw = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      ow = (ww, Pw, Uw) => {
        const [Fw, Dw, , uw, jw] = ww, pw = Math.abs(Fw) * Pw + Math.abs(uw) * Uw, ow = Math.abs(Dw) * Pw + Math.abs(jw) * Uw;
        return hw(hw(ew(-Pw / 2, -Uw / 2), ww), ew(pw / 2, ow / 2))
      },
      Lw = ww => {
        const [Pw, Uw] = ww, Fw = Math.atan2(Uw, Kw(ww) ? -Pw : Pw);
        return jw(Nw(Fw * uw, 90))
      },
      Kw = ww => {
        const [Pw, Uw, , Fw, Dw] = ww;
        return Pw * Dw - Uw * Fw < 0
      },
      tw = ww => {
        const Pw = ww * Dw,
          Uw = Math.round(Math.cos(Pw)),
          Fw = Math.round(Math.sin(Pw));
        return [Uw, Fw, 0, -Fw, Uw, 0, 0, 0, 1]
      },
      ew = (ww, Pw) => [1, 0, 0, 0, 1, 0, ww, Pw, 1],
      Qw = (ww, Pw) => [ww, 0, 0, 0, Pw, 0, 0, 0, 1],
      hw = (ww, Pw) => {
        const Uw = new Array(9);
        for (let Fw = 0; Fw < 3; Fw++)
          for (let Dw = 0; Dw < 3; Dw++) Uw[3 * Fw + Dw] = ww[3 * Fw] * Pw[Dw] + ww[3 * Fw + 1] * Pw[3 + Dw] + ww[3 * Fw + 2] * Pw[6 + Dw];
        return Uw
      },
      Ew = (ww, Pw, Uw, Fw) => ({
        rotation: jw(ww + (Pw ? -Uw : Uw)),
        flip: Pw !== Fw
      }),
      Zw = ww => ww && ww[ww.length - 1],
      gw = ww => ww >= 0 && ww < 2 ** 32,
      Ww = ww => ww >= -(2 ** 31) && ww < 2 ** 31,
      nw = ww => {
        let Pw = 0;
        for (; 0 === ww.readBits(1) && Pw < 32;) Pw++;
        if (Pw >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << Pw) - 1 + ww.readBits(Pw)
      },
      sw = ww => {
        const Pw = nw(ww);
        return 0 === (1 & Pw) ? -(Pw >> 1) : Pw + 1 >> 1
      },
      aw = (ww, Pw, Uw, Fw) => {
        for (let Dw = Pw; Dw < Uw; Dw++) {
          const Pw = Math.floor(Dw / 8);
          let uw = ww[Pw];
          const jw = 7 - (7 & Dw);
          uw &= ~(1 << jw), uw |= (Fw & 1 << Uw - Dw - 1) >> Uw - Dw - 1 << jw, ww[Pw] = uw
        }
      },
      Aw = ww => ww.constructor === Uint8Array ? ww : ArrayBuffer.isView(ww) ? new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength) : new Uint8Array(ww),
      lw = ww => ww.constructor === DataView ? ww : ArrayBuffer.isView(ww) ? new DataView(ww.buffer, ww.byteOffset, ww.byteLength) : new DataView(ww),
      dw = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Pw = new Uint8Array(3 * ww.length);
          let Uw = 0;
          for (let Fw = 0; Fw < ww.length; Fw++) {
            let Dw = ww.charCodeAt(Fw);
            if (Dw < 128) Pw[Uw++] = Dw;
            else if (Dw < 2048) Pw[Uw++] = 192 | Dw >> 6, Pw[Uw++] = 128 | 63 & Dw;
            else if (Dw < 55296 || Dw > 57343) Pw[Uw++] = 224 | Dw >> 12, Pw[Uw++] = 128 | Dw >> 6 & 63, Pw[Uw++] = 128 | 63 & Dw;
            else {
              const uw = Fw + 1 < ww.length ? ww.charCodeAt(Fw + 1) : 0;
              Dw < 56320 && uw >= 56320 && uw <= 57343 ? (Dw = 65536 + (Dw - 55296 << 10) + (uw - 56320), Fw++, Pw[Uw++] = 240 | Dw >> 18, Pw[Uw++] = 128 | Dw >> 12 & 63, Pw[Uw++] = 128 | Dw >> 6 & 63, Pw[Uw++] = 128 | 63 & Dw) : (Pw[Uw++] = 239, Pw[Uw++] = 191, Pw[Uw++] = 189)
            }
          }
          return Pw.slice(0, Uw)
        }
      },
      Hw = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const Pw = ww.trim().toLowerCase();
          if ("utf-8" === Pw || "utf8" === Pw || "unicode-1-1-utf-8" === Pw) this.encoding = "utf-8";
          else if ("utf-16le" === Pw || "utf-16" === Pw) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== Pw) throw new RangeError(`The encoding label provided ('${ww}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(ww) {
          const Pw = ww ? Aw(ww) : new Uint8Array(0),
            Uw = [];
          if ("utf-8" === this.encoding) {
            let ww = Pw.length >= 3 && 239 === Pw[0] && 187 === Pw[1] && 191 === Pw[2] ? 3 : 0;
            for (; ww < Pw.length;) {
              const Fw = Pw[ww];
              if (Fw < 128) {
                Uw.push(Fw), ww++;
                continue
              }
              let Dw, uw;
              if (Fw >= 194 && Fw < 224) Dw = 1, uw = 31 & Fw;
              else if (Fw >= 224 && Fw < 240) Dw = 2, uw = 15 & Fw;
              else {
                if (!(Fw >= 240 && Fw < 245)) {
                  Uw.push(65533), ww++;
                  continue
                }
                Dw = 3, uw = 7 & Fw
              }
              let jw = 224 === Fw ? 160 : 240 === Fw ? 144 : 128,
                pw = 237 === Fw ? 159 : 244 === Fw ? 143 : 191,
                ow = 1;
              for (; ow <= Dw; ow++) {
                const Uw = ww + ow < Pw.length ? Pw[ww + ow] : 0;
                if (Uw < jw || Uw > pw) break;
                uw = uw << 6 | 63 & Uw, jw = 128, pw = 191
              }
              ww += ow, ow <= Dw ? Uw.push(65533) : uw >= 65536 ? (uw -= 65536, Uw.push(55296 | uw >> 10, 56320 | 1023 & uw)) : Uw.push(uw)
            }
          } else {
            const ww = "utf-16le" === this.encoding,
              Fw = ww ? 255 : 254,
              Dw = ww ? 254 : 255;
            let uw = Pw.length >= 2 && Pw[0] === Fw && Pw[1] === Dw ? 2 : 0;
            for (; uw + 1 < Pw.length;) {
              const Fw = ww ? Pw[uw] | Pw[uw + 1] << 8 : Pw[uw] << 8 | Pw[uw + 1];
              if (uw += 2, Fw >= 55296 && Fw <= 56319) {
                const Dw = uw + 1 < Pw.length ? ww ? Pw[uw] | Pw[uw + 1] << 8 : Pw[uw] << 8 | Pw[uw + 1] : -1;
                Dw >= 56320 && Dw <= 57343 ? (Uw.push(Fw, Dw), uw += 2) : Uw.push(65533)
              } else Fw >= 56320 && Fw <= 57343 ? Uw.push(65533) : Uw.push(Fw)
            }
            uw < Pw.length && Uw.push(65533)
          }
          let Fw = "";
          for (let Dw = 0; Dw < Uw.length; Dw += 8192) Fw += String.fromCharCode(...Uw.slice(Dw, Dw + 8192));
          return Fw
        }
      },
      qw = new Hw,
      Mw = new dw,
      mw = ww => {
        for (let Pw = 0; Pw < ww.length; Pw++) {
          if (ww.charCodeAt(Pw) > 255) return !1
        }
        return !0
      },
      fw = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      Bw = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      zw = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      Yw = ww => !ww || null == ww.primaries && null == ww.transfer && null == ww.matrix && null == ww.fullRange,
      Sw = ww => ww instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ww instanceof SharedArrayBuffer || ArrayBuffer.isView(ww);
    class iw {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let ww;
        const Pw = new Promise((Pw => {
            let Uw = !1;
            ww = () => {
              Uw || (Pw(), this.pending--, Uw = !0)
            }
          })),
          Uw = this.currentPromise;
        return this.currentPromise = Pw, this.pending++, await Uw, ww
      }
    }
    const kw = ww => [...ww].map((ww => ww.toString(16).padStart(2, "0"))).join(""),
      xw = ww => (ww = (ww = (ww = (ww = (ww = ww >> 1 & 1431655765 | (1431655765 & ww) << 1) >> 2 & 858993459 | (858993459 & ww) << 2) >> 4 & 252645135 | (252645135 & ww) << 4) >> 8 & 16711935 | (16711935 & ww) << 8) >> 16 & 65535 | (65535 & ww) << 16) >>> 0,
      Gw = (ww, Pw, Uw) => {
        let Fw = 0,
          Dw = ww.length - 1,
          uw = -1;
        for (; Fw <= Dw;) {
          const jw = Fw + (Dw - Fw + 1) / 2 | 0;
          Uw(ww[jw]) <= Pw ? (uw = jw, Fw = jw + 1) : Dw = jw - 1
        }
        return uw
      },
      vw = () => {
        let ww, Pw;
        return {
          promise: new Promise(((Uw, Fw) => {
            ww = Uw, Pw = Fw
          })),
          resolve: ww,
          reject: Pw
        }
      },
      Cw = (ww, Pw) => {
        for (let Uw = ww.length - 1; Uw >= 0; Uw--)
          if (Pw(ww[Uw])) return Uw;
        return -1
      },
      yw = ww => {
        throw new Error(`Unexpected value: ${ww}`)
      },
      Rw = (ww, Pw, Uw) => {
        const Fw = ww.getUint8(Pw),
          Dw = ww.getUint8(Pw + 1),
          uw = ww.getUint8(Pw + 2);
        return Uw ? Fw | Dw << 8 | uw << 16 : Fw << 16 | Dw << 8 | uw
      },
      Ow = (ww, Pw, Uw, Fw) => {
        Uw >>>= 0, Uw &= 16777215, Fw ? (ww.setUint8(Pw, 255 & Uw), ww.setUint8(Pw + 1, Uw >>> 8 & 255), ww.setUint8(Pw + 2, Uw >>> 16 & 255)) : (ww.setUint8(Pw, Uw >>> 16 & 255), ww.setUint8(Pw + 1, Uw >>> 8 & 255), ww.setUint8(Pw + 2, 255 & Uw))
      },
      Tw = (ww, Pw, Uw, Fw) => {
        (Uw = Vw(Uw, -8388608, 8388607)) < 0 && (Uw = Uw + 16777216 & 16777215), Ow(ww, Pw, Uw, Fw)
      },
      Jw = (ww, Pw, Uw, Fw) => {
        Fw ? (ww.setUint32(Pw + 0, Uw, !0), ww.setInt32(Pw + 4, Math.floor(Uw / 2 ** 32), !0)) : (ww.setInt32(Pw + 0, Math.floor(Uw / 2 ** 32), !0), ww.setUint32(Pw + 4, Uw, !0))
      },
      Vw = (ww, Pw, Uw) => Math.max(Pw, Math.min(Uw, ww)),
      rw = (ww, Pw, Uw) => ww + (Pw - ww) * Uw,
      Iw = (ww, Pw) => ww - Math.floor(ww / Pw) * Pw,
      Xw = "und",
      Nw = (ww, Pw) => Math.round(ww / Pw) * Pw,
      bw = (ww, Pw) => Math.round(ww * Pw) / Pw,
      wP = (ww, Pw) => Math.floor(ww * Pw) / Pw,
      PP = ww => {
        let Pw = 0;
        for (; ww;) Pw++, ww >>= 1;
        return Pw
      },
      UP = ww => {
        let Pw = 0;
        for (; 0 !== ww;) ww &= ww - 1, Pw++;
        return Pw
      },
      FP = /^[a-z]{3}$/,
      DP = ww => FP.test(ww),
      uP = 1e6 * (1 + Number.EPSILON),
      jP = (ww, Pw) => {
        const Uw = ww < 0 ? -1 : 1;
        let Fw = 0,
          Dw = 1,
          uw = 1,
          jw = 0,
          pw = ww = Math.abs(ww);
        for (;;) {
          const ww = Math.floor(pw),
            ow = ww * uw + Fw,
            Lw = ww * jw + Dw;
          if (Lw > Pw) return {
            num: Uw * uw,
            den: jw
          };
          if (Fw = uw, Dw = jw, uw = ow, jw = Lw, pw = 1 / (pw - ww), !isFinite(pw)) break
        }
        return {
          num: Uw * uw,
          den: jw
        }
      };
    class pP {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(ww) {
        return this.currentPromise = this.currentPromise.then(ww)
      }
    }
    let oP = null;
    const LP = () => null !== oP ? oP : oP = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let KP = null;
    const tP = () => null !== KP ? KP : KP = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let eP = null;
    const QP = () => null !== eP ? eP : eP = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const hP = ww => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${ww} is not available in this environment.` : `${ww} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      EP = ww => ww instanceof DOMException && "QuotaExceededError" === ww.name && /reclaimed/i.test(ww.message),
      ZP = (async () => {})().constructor,
      gP = ww => ww instanceof ZP || ww instanceof Promise || "function" === typeof ww?.then,
      WP = (ww, Pw) => -1 !== ww ? ww : Pw,
      nP = function*(ww) {
        for (const Pw in ww) {
          const Uw = ww[Pw];
          void 0 !== Uw && (yield {
            key: Pw,
            value: Uw
          })
        }
      },
      sP = ww => {
        switch (ww.toLowerCase()) {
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
      aP = ww => {
        let Pw = "";
        for (let Uw = 0; Uw < ww.length; Uw++) Pw += String.fromCharCode(ww[Uw]);
        return btoa(Pw)
      },
      AP = (ww, Pw) => {
        if (ww.length !== Pw.length) return !1;
        for (let Uw = 0; Uw < ww.length; Uw++)
          if (ww[Uw] !== Pw[Uw]) return !1;
        return !0
      },
      lP = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      dP = ww => "number" === typeof ww && !Number.isNaN(ww),
      HP = (ww, Pw) => {
        if (Pw.includes("://")) return Pw;
        if (ww.includes("://")) {
          const Pw = ww.indexOf("?"); - 1 !== Pw && (ww = ww.slice(0, Pw))
        }
        let Uw;
        if (Pw.startsWith("/")) {
          const Fw = ww.indexOf("://");
          if (-1 === Fw) Uw = Pw;
          else {
            const Dw = ww.indexOf("/", Fw + 3);
            Uw = -1 === Dw ? ww + Pw : ww.slice(0, Dw) + Pw
          }
        } else {
          const Fw = ww.lastIndexOf("/");
          Uw = -1 === Fw ? Pw : ww.slice(0, Fw + 1) + Pw
        }
        let Fw = "";
        const Dw = Uw.indexOf("://");
        if (-1 !== Dw) {
          const ww = Uw.indexOf("/", Dw + 3); - 1 !== ww && (Fw = Uw.slice(0, ww), Uw = Uw.slice(ww))
        }
        const uw = Uw.split("/"),
          jw = [];
        for (const pw of uw) ".." === pw ? jw.pop() : "." !== pw && jw.push(pw);
        return Fw + jw.join("/")
      },
      qP = (ww, Pw) => {
        let Uw = -1,
          Fw = 1 / 0;
        for (let Dw = 0; Dw < ww.length; Dw++) {
          const uw = Pw(ww[Dw]);
          uw < Fw && (Fw = uw, Uw = Dw)
        }
        return Uw
      },
      MP = (ww, Pw) => {
        let Uw = -1,
          Fw = -1 / 0;
        for (let Dw = 0; Dw < ww.length; Dw++) {
          const uw = Pw(ww[Dw]);
          uw > Fw && (Fw = uw, Uw = Dw)
        }
        return Uw
      },
      mP = ww => {
        Fw(Number.isInteger(ww.num)), Fw(Number.isInteger(ww.den)), Fw(0 !== ww.den);
        let Pw = Math.abs(ww.num),
          Uw = Math.abs(ww.den);
        for (; 0 !== Uw;) {
          const ww = Pw % Uw;
          Pw = Uw, Uw = ww
        }
        const Dw = Pw || 1;
        return {
          num: ww.num / Dw,
          den: ww.den / Dw
        }
      },
      fP = (ww, Pw) => {
        if ("object" !== typeof ww || !ww) throw new TypeError(`${Pw} must be an object.`);
        if (!Number.isInteger(ww.left) || ww.left < 0) throw new TypeError(`${Pw}.left must be a non-negative integer.`);
        if (!Number.isInteger(ww.top) || ww.top < 0) throw new TypeError(`${Pw}.top must be a non-negative integer.`);
        if (!Number.isInteger(ww.width) || ww.width < 0) throw new TypeError(`${Pw}.width must be a non-negative integer.`);
        if (!Number.isInteger(ww.height) || ww.height < 0) throw new TypeError(`${Pw}.height must be a non-negative integer.`)
      };
    let BP, zP = 1;
    const YP = new Map,
      SP = new Map,
      iP = () => "undefined" === typeof window,
      kP = () => {
        const ww = new Map,
          Pw = new Map;
        self.onmessage = Uw => {
          const Fw = Uw.data;
          switch (Fw.type) {
            case "set-timeout": {
              const Pw = setTimeout((() => {
                ww.delete(Fw.timerId), self.postMessage({
                  type: "fire",
                  timerId: Fw.timerId
                })
              }), Fw.delay);
              ww.set(Fw.timerId, Pw)
            }
            break;
            case "set-interval": {
              const ww = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: Fw.timerId
                })
              }), Fw.delay);
              Pw.set(Fw.timerId, ww)
            }
            break;
            case "clear-timeout": {
              const Pw = ww.get(Fw.timerId);
              void 0 !== Pw && (clearTimeout(Pw), ww.delete(Fw.timerId))
            }
            break;
            case "clear-interval": {
              const ww = Pw.get(Fw.timerId);
              void 0 !== ww && (clearInterval(ww), Pw.delete(Fw.timerId))
            }
          }
        }
      },
      xP = () => {
        if (BP) return BP;
        const ww = `(${kP.toString()})();`,
          Pw = URL.createObjectURL(new Blob([ww], {
            type: "text/javascript"
          }));
        return BP = new Worker(Pw), URL.revokeObjectURL(Pw), BP.onmessage = ww => {
          const Pw = ww.data,
            Uw = YP.get(Pw.timerId);
          if (Uw) return YP.delete(Pw.timerId), void Uw();
          const Fw = SP.get(Pw.timerId);
          Fw && Fw()
        }, BP
      },
      GP = (ww, Pw) => {
        if (iP()) return {
          id: setInterval(ww, Pw)
        };
        const Uw = zP++;
        return SP.set(Uw, (() => {
          ww()
        })), xP().postMessage({
          type: "set-interval",
          timerId: Uw,
          delay: Pw
        }), {
          id: Uw
        }
      },
      vP = ww => {
        iP() ? clearInterval(ww.id) : (Fw("number" === typeof ww.id), SP.delete(ww.id), xP().postMessage({
          type: "clear-interval",
          timerId: ww.id
        }))
      },
      CP = ww => new Promise((Pw => setTimeout(Pw, ww))),
      yP = ww => Array.isArray(ww) ? ww : [ww];
    class RP {
      constructor() {
        this._listeners = new Map
      }
      on(ww, Pw, Uw) {
        this._listeners.has(ww) || this._listeners.set(ww, new Set);
        const Fw = {
          gt: Pw,
          once: Uw?.once ?? !1
        };
        return this._listeners.get(ww).add(Fw), () => {
          this._listeners.get(ww)?.delete(Fw)
        }
      }
      _emit() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        const [Fw, Dw] = Pw, uw = this._listeners.get(Fw);
        if (uw)
          for (const pw of uw) {
            try {
              pw.gt(Dw)
            } catch (jw) {
              console.error(jw)
            }
            pw.once && uw.delete(pw)
          }
      }
    }
    const OP = ww => null !== ww && "object" === typeof ww && Object.getPrototypeOf(ww) === Object.prototype && Object.values(ww).every((ww => "string" === typeof ww))
  },
  42518: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => xU,
      d: () => GU,
      g: () => kU,
      i: () => SU,
      m: () => CU
    });
    var Fw = Uw(42520),
      Dw = Uw(42530);
    var uw;
    ! function(ww) {
      ww[ww.FrameCount = 1] = "FrameCount", ww[ww.FileSize = 2] = "FileSize", ww[ww.Toc = 4] = "Toc"
    }(uw || (uw = {}));
    var jw = Uw(42538),
      pw = Uw(42509);
    class ow {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.bytes = ww, this.view = Pw, this.offset = Uw, this.start = Fw, this.end = Dw, this.bufferPos = Fw - Uw
      }
      static tempFromBytes(ww) {
        return new ow(ww, (0, pw.wd)(ww), 0, 0, ww.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(ww) {
        this.bufferPos = ww - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(ww) {
        this.bufferPos += ww
      }
      slice(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - ww;
        if (ww < this.start || ww + Pw > this.end) throw new RangeError("Slicing outside of original slice.");
        return new ow(this.bytes, this.view, this.offset, ww, ww + Pw)
      }
    }
    const Lw = (ww, Pw) => {
        if (ww.filePos < ww.start || ww.filePos + Pw > ww.end) throw new RangeError(`Tried reading [${ww.filePos}, ${ww.filePos+Pw}), but slice is [${ww.start}, ${ww.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Kw = (ww, Pw) => {
        Lw(ww, Pw);
        const Uw = ww.bytes.subarray(ww.bufferPos, ww.bufferPos + Pw);
        return ww.bufferPos += Pw, Uw
      };
    var tw, ew;
    ! function(ww) {
      ww[ww.Unsynchronisation = 128] = "Unsynchronisation", ww[ww.ExtendedHeader = 64] = "ExtendedHeader", ww[ww.ExperimentalIndicator = 32] = "ExperimentalIndicator", ww[ww.Footer = 16] = "Footer"
    }(tw || (tw = {})),
    function(ww) {
      ww[ww.ISO_8859_1 = 0] = "ISO_8859_1", ww[ww.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ww[ww.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ww[ww.UTF_8 = 3] = "UTF_8"
    }(ew || (ew = {}));
    var Qw = Uw(42513);
    class hw {
      constructor(ww) {
        this.mutex = new pw.b, this.trackTimestampInfo = new WeakMap, this.output = ww
      }
      onTrackClose(ww) {}
      validateTimestamp(ww, Pw, Uw) {
        let Fw = this.trackTimestampInfo.get(ww);
        if (Fw) {
          if (Uw && (Fw.maxTimestampBeforeLastKeyPacket = Fw.maxTimestamp), null !== Fw.maxTimestampBeforeLastKeyPacket && Pw < Fw.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Pw}s, but largest timestamp is ${Fw.maxTimestampBeforeLastKeyPacket}s.`);
          Fw.maxTimestamp = Math.max(Fw.maxTimestamp, Pw)
        } else {
          if (!Uw) throw new Error("First packet must be a key packet.");
          Fw = {
            maxTimestamp: Pw,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(ww, Fw)
        }
      }
    }
    var Ew = Uw(42534),
      Zw = Uw(42524);
    var gw = Uw(42548),
      Ww = Uw(42543);
    class nw {
      constructor(ww) {
        this.writer = ww, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(ww) {
        this.helperView.setUint32(0, ww, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(ww) {
        this.helperView.setUint32(0, Math.floor(ww / 2 ** 32), !1), this.helperView.setUint32(4, ww, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(ww) {
        for (let Pw = 0; Pw < ww.length; Pw++) this.helperView.setUint8(Pw % 8, ww.charCodeAt(Pw)), Pw % 8 === 7 && this.writer.write(this.helper);
        ww.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, ww.length % 8))
      }
      writeBox(ww) {
        if (this.offsets.set(ww, this.writer.getPos()), ww.contents && !ww.children) this.writeBoxHeader(ww, ww.size ?? ww.contents.byteLength + 8), this.writer.write(ww.contents);
        else {
          const Pw = this.writer.getPos();
          if (this.writeBoxHeader(ww, 0), ww.contents && this.writer.write(ww.contents), ww.children)
            for (const Dw of ww.children) Dw && this.writeBox(Dw);
          const Uw = this.writer.getPos(),
            Fw = ww.size ?? Uw - Pw;
          this.writer.seek(Pw), this.writeBoxHeader(ww, Fw), this.writer.seek(Uw)
        }
      }
      writeBoxHeader(ww, Pw) {
        this.writeU32(ww.largeSize ? 1 : Pw), this.writeAscii(ww.type), ww.largeSize && this.writeU64(Pw)
      }
      measureBoxHeader(ww) {
        return 8 + (ww.largeSize ? 8 : 0)
      }
      patchBox(ww) {
        const Pw = this.offsets.get(ww);
        (0, pw.M)(void 0 !== Pw);
        const Uw = this.writer.getPos();
        this.writer.seek(Pw), this.writeBox(ww), this.writer.seek(Uw)
      }
      measureBox(ww) {
        if (ww.contents && !ww.children) {
          return this.measureBoxHeader(ww) + ww.contents.byteLength
        } {
          let Pw = this.measureBoxHeader(ww);
          if (ww.contents && (Pw += ww.contents.byteLength), ww.children)
            for (const Uw of ww.children) Uw && (Pw += this.measureBox(Uw));
          return Pw
        }
      }
    }
    const sw = new Uint8Array(8),
      aw = new DataView(sw.buffer),
      Aw = ww => [(ww % 256 + 256) % 256],
      lw = ww => (aw.setUint16(0, ww, !1), [sw[0], sw[1]]),
      dw = ww => (aw.setInt16(0, ww, !1), [sw[0], sw[1]]),
      Hw = ww => (aw.setUint32(0, ww, !1), [sw[1], sw[2], sw[3]]),
      qw = ww => (aw.setUint32(0, ww, !1), [sw[0], sw[1], sw[2], sw[3]]),
      Mw = ww => (aw.setInt32(0, ww, !1), [sw[0], sw[1], sw[2], sw[3]]),
      mw = ww => (aw.setUint32(0, Math.floor(ww / 2 ** 32), !1), aw.setUint32(4, ww, !1), [sw[0], sw[1], sw[2], sw[3], sw[4], sw[5], sw[6], sw[7]]),
      fw = ww => (aw.setInt32(0, Math.floor(ww / 2 ** 32), !1), aw.setUint32(4, ww, !1), [sw[0], sw[1], sw[2], sw[3], sw[4], sw[5], sw[6], sw[7]]),
      Bw = ww => (aw.setInt16(0, 256 * ww, !1), [sw[0], sw[1]]),
      zw = ww => (aw.setInt32(0, 65536 * ww, !1), [sw[0], sw[1], sw[2], sw[3]]),
      Yw = ww => (aw.setInt32(0, 2 ** 30 * ww, !1), [sw[0], sw[1], sw[2], sw[3]]),
      Sw = (ww, Pw) => {
        const Uw = [];
        let Fw = ww;
        do {
          let ww = 127 & Fw;
          Fw >>= 7, Uw.length > 0 && (ww |= 128), Uw.push(ww), void 0 !== Pw && Pw--
        } while (Fw > 0 || Pw);
        return Uw.reverse()
      },
      iw = function(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Uw = Array(ww.length).fill(null).map(((Pw, Uw) => ww.charCodeAt(Uw)));
        return Pw && Uw.push(0), Uw
      },
      kw = ww => [zw(ww[0]), zw(ww[1]), Yw(ww[2]), zw(ww[3]), zw(ww[4]), Yw(ww[5]), zw(ww[6]), zw(ww[7]), Yw(ww[8])],
      xw = (ww, Pw, Uw) => ({
        type: ww,
        contents: Pw && new Uint8Array(Pw.flat(10)),
        children: Uw
      }),
      Gw = (ww, Pw, Uw, Fw, Dw) => xw(ww, [Aw(Pw), Hw(Uw), Fw ?? []], Dw),
      vw = () => xw("styp", [iw("iso5"), qw(0), iw("iso5"), iw("iso6"), iw("mp41"), iw("cmfc"), iw("dash")]),
      Cw = (ww, Pw) => {
        const Uw = Math.max(0, ww.minWrittenTimestamp);
        let Fw = Math.max(0, ww.maxWrittenEndTimestamp - Uw);
        return Number.isFinite(Fw) || (Fw = 0), Gw("sidx", 1, 0, [qw(1), qw(tU), mw(QU(Uw, tU)), mw(0), lw(0), lw(1), qw(2147483647 & Pw), qw(QU(Fw, tU)), qw(0)])
      },
      yw = ww => ({
        type: "mdat",
        largeSize: ww
      }),
      Rw = ww => xw("moov", void 0, [Ow(ww.creationTime, ww.trackDatas), ...ww.trackDatas.map((Pw => Tw(Pw, ww.creationTime))), ww.isFragmented ? zP(ww.trackDatas) : null, JP(ww)]),
      Ow = (ww, Pw) => {
        const Uw = Math.max(0, ...Pw.map((ww => Math.max(0, QU(hU(ww), tU) + QU(ww.startTimestampOffset ?? 0, tU))))),
          Fw = Math.max(0, ...Pw.map((ww => ww.track.id))) + 1,
          Dw = !(0, pw.ac)(ww) || !(0, pw.ac)(Uw),
          uw = Dw ? mw : qw;
        return Gw("mvhd", +Dw, 0, [uw(ww), uw(ww), qw(tU), uw(Uw), zw(1), Bw(1), Array(10).fill(0), kw(pw.n), Array(24).fill(0), qw(Fw)])
      },
      Tw = (ww, Pw) => {
        const Uw = eU(ww),
          Fw = null !== ww.startTimestampOffset && 0 !== ww.startTimestampOffset;
        return xw("trak", void 0, [Jw(ww, Pw), Fw ? Vw(ww) : null, rw(ww, Pw), void 0 !== Uw.name ? xw("udta", void 0, [xw("name", [...pw.rd.encode(Uw.name)])]) : null])
      },
      Jw = (ww, Pw) => {
        const Uw = Math.max(0, QU(hU(ww), tU) + QU(ww.startTimestampOffset ?? 0, tU)),
          Fw = !(0, pw.ac)(Pw) || !(0, pw.ac)(Uw),
          Dw = Fw ? mw : qw;
        let uw;
        if ("video" === ww.type && ww.track.metadata.transformationMatrix) uw = ww.track.metadata.transformationMatrix;
        else if ("video" === ww.type) {
          const {
            rotation: Pw,
            flip: Uw
          } = ww.track.metadata, Fw = (0, pw.uc)((0, pw.Qc)(Pw ?? 0), (0, pw.Zc)(Uw ? -1 : 1, 1));
          uw = (0, pw.Z)(Fw, ww.info.width, ww.info.height)
        } else uw = pw.n;
        let jw = 2;
        !1 !== ww.track.metadata.disposition?.default && (jw |= 1);
        const ow = "video" === ww.type ? 0 : "audio" === ww.type ? 1 : "subtitle" === ww.type ? 2 : (0, pw.K)(ww);
        return Gw("tkhd", +Fw, jw, [Dw(Pw), Dw(Pw), qw(ww.track.id), qw(0), Dw(Uw), Array(8).fill(0), lw(0), lw(ow), Bw("audio" === ww.type ? 1 : 0), lw(0), kw(uw), zw("video" === ww.type ? ww.info.width : 0), zw("video" === ww.type ? ww.info.height : 0)])
      },
      Vw = ww => {
        const Pw = ww.startTimestampOffset;
        if ((0, pw.M)(null !== Pw), Pw > 0) {
          const Uw = QU(Pw, tU),
            Fw = QU(hU(ww), tU),
            Dw = !(0, pw.ac)(Uw) || !(0, pw.ac)(Fw),
            uw = Dw ? mw : qw,
            jw = Dw ? fw : Mw;
          return xw("edts", void 0, [Gw("elst", Dw ? 1 : 0, 0, [qw(2), uw(Uw), jw(-1), zw(1), uw(Fw), jw(0), zw(1)])])
        } {
          const Uw = QU(-Pw, ww.timescale),
            Fw = Math.max(0, QU(hU(ww), tU) + QU(Pw, tU)),
            Dw = !(0, pw.Rb)(Uw) || !(0, pw.ac)(Fw),
            uw = Dw ? mw : qw,
            jw = Dw ? fw : Mw;
          return xw("edts", void 0, [Gw("elst", Dw ? 1 : 0, 0, [qw(1), uw(Fw), jw(Uw), zw(1)])])
        }
      },
      rw = (ww, Pw) => xw("mdia", void 0, [Iw(ww, Pw), bw(!0, Xw[ww.type], Nw[ww.type]), wP(ww)]),
      Iw = (ww, Pw) => {
        const Uw = QU(hU(ww), ww.timescale),
          Fw = !(0, pw.ac)(Pw) || !(0, pw.ac)(Uw),
          Dw = Fw ? mw : qw;
        return Gw("mdhd", +Fw, 0, [Dw(Pw), Dw(Pw), qw(ww.timescale), Dw(Uw), lw(pU(ww.track.metadata.languageCode ?? pw.C)), lw(0)])
      },
      Xw = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      Nw = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      bw = function(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return Gw("hdlr", 0, 0, [ww ? iw("mhlr") : qw(0), iw(Pw), iw(Fw), qw(0), qw(0), iw(Uw, !0)])
      },
      wP = ww => xw("minf", void 0, [PP[ww.type](), UP(), uP(ww)]),
      PP = {
        video: () => Gw("vmhd", 0, 1, [lw(0), lw(0), lw(0), lw(0)]),
        audio: () => Gw("smhd", 0, 0, [lw(0), lw(0)]),
        subtitle: () => Gw("nmhd", 0, 0)
      },
      UP = () => xw("dinf", void 0, [FP()]),
      FP = () => Gw("dref", 0, 0, [qw(1)], [DP()]),
      DP = () => Gw("url ", 0, 1),
      uP = ww => {
        const Pw = ww.compositionTimeOffsetTable.length > 1 || ww.compositionTimeOffsetTable.some((ww => 0 !== ww.sampleCompositionTimeOffset));
        return xw("stbl", void 0, [jP(ww), dP(ww), Pw ? fP(ww) : null, Pw ? BP(ww) : null, qP(ww), MP(ww), mP(ww), HP(ww)])
      },
      jP = ww => {
        let Pw;
        if ("video" === ww.type) Pw = pP(PU(ww.track.source._codec, ww.info.decoderConfig.codec), ww);
        else if ("audio" === ww.type) {
          const Uw = FU(ww.track.source._codec, ww.info.decoderConfig.codec, ww.muxer.isQuickTime);
          (0, pw.M)(Uw), Pw = eP(Uw, ww)
        } else "subtitle" === ww.type && (Pw = lP(uU[ww.track.source._codec], ww));
        return (0, pw.M)(Pw), Gw("stsd", 0, 0, [qw(1)], [Pw])
      },
      pP = (ww, Pw) => xw(ww, [Array(6).fill(0), lw(1), lw(0), lw(0), Array(12).fill(0), lw(Pw.info.width), lw(Pw.info.height), qw(4718592), qw(4718592), qw(0), lw(1), Aw(Ww.d.length), iw(Ww.d), Array(31 - Ww.d.length).fill(0), lw(Pw.info.hasAlphaChannel ? 32 : 24), dw(65535)], [UU[Pw.track.source._codec]?.(Pw) ?? null, LP(Pw), (0, pw.gb)(Pw.info.decoderConfig.colorSpace) ? null : KP(Pw), oP(Pw)]),
      oP = ww => 0 === ww.avgBitrate && 0 === ww.maxBitrate ? null : xw("btrt", [qw(0), qw(ww.maxBitrate), qw(ww.avgBitrate)]),
      LP = ww => ww.info.pixelAspectRatio.num === ww.info.pixelAspectRatio.den ? null : xw("pasp", [qw(ww.info.pixelAspectRatio.num), qw(ww.info.pixelAspectRatio.den)]),
      KP = ww => {
        const Pw = ww.info.decoderConfig.colorSpace;
        return xw("colr", [iw(ww.muxer.isQuickTime ? "nclc" : "nclx"), lw(null != Pw?.primaries ? pw.e[Pw.primaries] : 2), lw(null != Pw?.transfer ? pw.y[Pw.transfer] : 2), lw(null != Pw?.matrix ? pw.q[Pw.matrix] : 2), ww.muxer.isQuickTime ? [] : Aw((Pw?.fullRange ? 1 : 0) << 7)])
      },
      tP = ww => {
        if (!ww.info.decoderConfig) return null;
        const Pw = ww.info.decoderConfig,
          Uw = Pw.codec.split("."),
          Fw = Number(Uw[1]),
          Dw = Number(Uw[2]),
          uw = (Number(Uw[3]) << 4) + ((Uw[4] ? Number(Uw[4]) : 1) << 1) + (Uw[8] ? Number(Uw[8]) : Number(Pw.colorSpace?.fullRange ?? 0)),
          jw = Uw[5] ? Number(Uw[5]) : Pw.colorSpace?.primaries ? pw.e[Pw.colorSpace.primaries] : 1,
          ow = Uw[6] ? Number(Uw[6]) : Pw.colorSpace?.transfer ? pw.y[Pw.colorSpace.transfer] : 1,
          Lw = Uw[7] ? Number(Uw[7]) : Pw.colorSpace?.matrix ? pw.q[Pw.colorSpace.matrix] : 1;
        return Gw("vpcC", 1, 0, [Aw(Fw), Aw(Dw), Aw(uw), Aw(jw), Aw(ow), Aw(Lw), lw(0)])
      },
      eP = (ww, Pw) => {
        let Uw, Fw = 0,
          uw = 16;
        const jw = Dw.j.includes(Pw.track.source._codec);
        if (jw) {
          const ww = Pw.track.source._codec,
            {
              sampleSize: Uw
            } = (0, Dw.H)(ww);
          uw = 8 * Uw, uw > 16 && (Fw = 1)
        }
        if (Pw.muxer.isQuickTime && (Fw = 1), 0 === Fw) Uw = [Array(6).fill(0), lw(1), lw(Fw), lw(0), qw(0), lw(Pw.info.numberOfChannels), lw(uw), lw(0), lw(0), lw(Pw.info.sampleRate < 65536 ? Pw.info.sampleRate : 0), lw(0)];
        else {
          const ww = jw ? 0 : -2;
          Uw = [Array(6).fill(0), lw(1), lw(Fw), lw(0), qw(0), lw(Pw.info.numberOfChannels), lw(Math.min(uw, 16)), dw(ww), lw(0), lw(Pw.info.sampleRate < 65536 ? Pw.info.sampleRate : 0), lw(0), jw ? [qw(1), qw(uw / 8), qw(Pw.info.numberOfChannels * uw / 8)] : [qw(0), qw(0), qw(0)], qw(2)]
        }
        return xw(ww, Uw, [DU(Pw.track.source._codec, Pw.muxer.isQuickTime)?.(Pw) ?? null, oP(Pw)])
      },
      QP = ww => {
        let Pw;
        switch (ww.track.source._codec) {
          case "aac":
            Pw = 64;
            break;
          case "mp3":
            Pw = 107;
            break;
          case "vorbis":
            Pw = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${ww.track.source._codec}`)
        }
        let Uw = [...Aw(Pw), ...Aw(21), ...Hw(0), ...qw(ww.maxBitrate), ...qw(ww.avgBitrate)];
        if (ww.info.decoderConfig.description) {
          const Pw = (0, pw.xd)(ww.info.decoderConfig.description);
          Uw = [...Uw, ...Aw(5), ...Sw(Pw.byteLength), ...Pw]
        }
        return Uw = [...lw(1), ...Aw(0), ...Aw(4), ...Sw(Uw.length), ...Uw, ...Aw(6), ...Aw(1), ...Aw(2)], Uw = [...Aw(3), ...Sw(Uw.length), ...Uw], Gw("esds", 0, 0, Uw)
      },
      hP = ww => xw("wave", void 0, [EP(ww), ZP(ww), xw("\0\0\0\0")]),
      EP = ww => xw("frma", [iw(FU(ww.track.source._codec, ww.info.decoderConfig.codec, ww.muxer.isQuickTime))]),
      ZP = ww => {
        const {
          littleEndian: Pw
        } = (0, Dw.H)(ww.track.source._codec);
        return xw("enda", [lw(+Pw)])
      },
      gP = ww => {
        let Pw = ww.info.numberOfChannels,
          Uw = 3840,
          Fw = ww.info.sampleRate,
          Dw = 0,
          uw = 0,
          jw = new Uint8Array(0);
        const ow = ww.info.decoderConfig?.description;
        if (ow) {
          (0, pw.M)(ow.byteLength >= 18);
          const ww = (0, pw.xd)(ow),
            Lw = (0, Ew.tb)(ww);
          Pw = Lw.outputChannelCount, Uw = Lw.preSkip, Fw = Lw.inputSampleRate, Dw = Lw.outputGain, uw = Lw.channelMappingFamily, Lw.channelMappingTable && (jw = Lw.channelMappingTable)
        }
        return xw("dOps", [Aw(0), Aw(Pw), lw(Uw), qw(Fw), dw(Dw), Aw(uw), ...jw])
      },
      WP = ww => {
        const Pw = ww.info.decoderConfig?.description;
        (0, pw.M)(Pw);
        const Uw = (0, pw.xd)(Pw);
        return Gw("dfLa", 0, 0, [...Uw.subarray(4)])
      },
      nP = ww => {
        const {
          littleEndian: Pw,
          sampleSize: Uw
        } = (0, Dw.H)(ww.track.source._codec);
        return Gw("pcmC", 0, 0, [Aw(+Pw), Aw(8 * Uw)])
      },
      sP = ww => {
        (0, pw.M)(ww.info.primingPacket);
        const Pw = (0, Ew.fb)(ww.info.primingPacket.data);
        if (!Pw) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const Uw = new Uint8Array(3),
          Fw = new Zw.b(Uw);
        return Fw.writeBits(2, Pw.fscod), Fw.writeBits(5, Pw.bsid), Fw.writeBits(3, Pw.bsmod), Fw.writeBits(3, Pw.acmod), Fw.writeBits(1, Pw.lfeon), Fw.writeBits(5, Pw.bitRateCode), Fw.writeBits(5, 0), xw("dac3", [...Uw])
      },
      aP = ww => {
        (0, pw.M)(ww.info.primingPacket);
        const Pw = (0, Ew.nb)(ww.info.primingPacket.data);
        if (!Pw) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let Uw = 16;
        for (const jw of Pw.substreams) Uw += 23, jw.numDepSub > 0 ? Uw += 9 : Uw += 1;
        const Fw = Math.ceil(Uw / 8),
          Dw = new Uint8Array(Fw),
          uw = new Zw.b(Dw);
        uw.writeBits(13, Pw.dataRate), uw.writeBits(3, Pw.substreams.length - 1);
        for (const jw of Pw.substreams) uw.writeBits(2, jw.fscod), uw.writeBits(5, jw.bsid), uw.writeBits(1, 0), uw.writeBits(1, 0), uw.writeBits(3, jw.bsmod), uw.writeBits(3, jw.acmod), uw.writeBits(1, jw.lfeon), uw.writeBits(3, 0), uw.writeBits(4, jw.numDepSub), jw.numDepSub > 0 ? uw.writeBits(9, jw.chanLoc) : uw.writeBits(1, 0);
        return xw("dec3", [...Dw])
      },
      AP = ww => {
        (0, pw.M)(ww.info.primingPacket);
        const Pw = (0, Ew.jb)(ww.info.primingPacket.data);
        if (!Pw) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return xw("ddts", [...(0, Ew.w)(Pw)])
      },
      lP = (ww, Pw) => xw(ww, [Array(6).fill(0), lw(1)], [jU[Pw.track.source._codec](Pw), oP(Pw)]),
      dP = ww => Gw("stts", 0, 0, [qw(ww.timeToSampleTable.length), ww.timeToSampleTable.map((ww => [qw(ww.sampleCount), qw(ww.sampleDelta)]))]),
      HP = ww => {
        if (ww.samples.every((ww => "key" === ww.type))) return null;
        const Pw = [...ww.samples.entries()].filter((ww => {
          let [, Pw] = ww;
          return "key" === Pw.type
        }));
        return Gw("stss", 0, 0, [qw(Pw.length), Pw.map((ww => {
          let [Pw] = ww;
          return qw(Pw + 1)
        }))])
      },
      qP = ww => Gw("stsc", 0, 0, [qw(ww.compactlyCodedChunkTable.length), ww.compactlyCodedChunkTable.map((ww => [qw(ww.firstChunk), qw(ww.samplesPerChunk), qw(1)]))]),
      MP = ww => {
        if ("audio" === ww.type && ww.info.requiresPcmTransformation) {
          const {
            sampleSize: Pw
          } = (0, Dw.H)(ww.track.source._codec);
          return Gw("stsz", 0, 0, [qw(Pw * ww.info.numberOfChannels), qw(ww.samples.reduce(((Pw, Uw) => Pw + QU(Uw.duration, ww.timescale)), 0))])
        }
        return Gw("stsz", 0, 0, [qw(0), qw(ww.samples.length), ww.samples.map((ww => qw(ww.size)))])
      },
      mP = ww => ww.finalizedChunks.length > 0 && (0, pw.nc)(ww.finalizedChunks).offset >= 2 ** 32 ? Gw("co64", 0, 0, [qw(ww.finalizedChunks.length), ww.finalizedChunks.map((ww => mw(ww.offset)))]) : Gw("stco", 0, 0, [qw(ww.finalizedChunks.length), ww.finalizedChunks.map((ww => qw(ww.offset)))]),
      fP = ww => Gw("ctts", 1, 0, [qw(ww.compositionTimeOffsetTable.length), ww.compositionTimeOffsetTable.map((ww => [qw(ww.sampleCount), Mw(ww.sampleCompositionTimeOffset)]))]),
      BP = ww => {
        let Pw = 1 / 0,
          Uw = -1 / 0,
          Fw = 1 / 0,
          Dw = -1 / 0;
        (0, pw.M)(ww.compositionTimeOffsetTable.length > 0), (0, pw.M)(ww.samples.length > 0);
        for (let jw = 0; jw < ww.compositionTimeOffsetTable.length; jw++) {
          const Fw = ww.compositionTimeOffsetTable[jw];
          Pw = Math.min(Pw, Fw.sampleCompositionTimeOffset), Uw = Math.max(Uw, Fw.sampleCompositionTimeOffset)
        }
        for (let jw = 0; jw < ww.samples.length; jw++) {
          const Pw = ww.samples[jw];
          Fw = Math.min(Fw, QU(Pw.timestamp, ww.timescale)), Dw = Math.max(Dw, QU(Pw.timestamp + Pw.duration, ww.timescale))
        }
        const uw = Math.max(-Pw, 0);
        return Dw >= 2 ** 31 ? null : Gw("cslg", 0, 0, [Mw(uw), Mw(Pw), Mw(Uw), Mw(Fw), Mw(Dw)])
      },
      zP = ww => xw("mvex", void 0, ww.map(YP)),
      YP = ww => Gw("trex", 0, 0, [qw(ww.track.id), qw(1), qw(0), qw(0), qw(0)]),
      SP = (ww, Pw) => xw("moof", void 0, [iP(ww), ...Pw.map(xP)]),
      iP = ww => Gw("mfhd", 0, 0, [qw(ww)]),
      kP = ww => {
        let Pw = 0,
          Uw = 0;
        const Fw = "delta" === ww.type;
        return Uw |= +Fw, Pw |= Fw ? 1 : 2, Pw << 24 | Uw << 16
      },
      xP = ww => xw("traf", void 0, [GP(ww), vP(ww), CP(ww)]),
      GP = ww => {
        (0, pw.M)(ww.currentChunk);
        let Pw = 0;
        Pw |= 8, Pw |= 16, Pw |= 32, Pw |= 131072;
        const Uw = ww.currentChunk.samples[1] ?? ww.currentChunk.samples[0],
          Fw = {
            duration: Uw.timescaleUnitsToNextSample,
            size: Uw.size,
            flags: kP(Uw)
          };
        return Gw("tfhd", 0, 131128, [qw(ww.track.id), qw(Fw.duration), qw(Fw.size), qw(Fw.flags)])
      },
      vP = ww => ((0, pw.M)(ww.currentChunk), Gw("tfdt", 1, 0, [mw(QU(ww.currentChunk.startTimestamp, ww.timescale))])),
      CP = ww => {
        (0, pw.M)(ww.currentChunk);
        const Pw = ww.currentChunk.samples.map((ww => ww.timescaleUnitsToNextSample)),
          Uw = ww.currentChunk.samples.map((ww => ww.size)),
          Fw = ww.currentChunk.samples.map(kP),
          Dw = ww.currentChunk.samples.map((Pw => QU(Pw.timestamp - Pw.decodeTimestamp, ww.timescale))),
          uw = new Set(Pw),
          jw = new Set(Uw),
          ow = new Set(Fw),
          Lw = new Set(Dw),
          Kw = 2 === ow.size && Fw[0] !== Fw[1],
          tw = uw.size > 1,
          ew = jw.size > 1,
          Qw = !Kw && ow.size > 1,
          hw = Lw.size > 1 || [...Lw].some((ww => 0 !== ww));
        let Ew = 0;
        return Ew |= 1, Ew |= 4 * +Kw, Ew |= 256 * +tw, Ew |= 512 * +ew, Ew |= 1024 * +Qw, Ew |= 2048 * +hw, Gw("trun", 1, Ew, [qw(ww.currentChunk.samples.length), qw(ww.currentChunk.offset - ww.currentChunk.moofOffset || 0), Kw ? qw(Fw[0]) : [], ww.currentChunk.samples.map(((ww, uw) => [tw ? qw(Pw[uw]) : [], ew ? qw(Uw[uw]) : [], Qw ? qw(Fw[uw]) : [], hw ? Mw(Dw[uw]) : []]))])
      },
      yP = ww => Gw("tfra", 1, 0, [qw(ww.track.id), qw(63), qw(ww.finalizedChunks.length), ww.finalizedChunks.map((Pw => [mw(QU(Pw.samples[0].timestamp, ww.timescale)), mw(Pw.moofOffset), qw(Pw.trafIndex + 1), qw(1), qw(1)]))]),
      RP = () => Gw("mfro", 0, 0, [qw(0)]),
      OP = () => xw("vtte"),
      cP = (ww, Pw, Uw, Fw, Dw) => xw("vttc", void 0, [null !== Dw ? xw("vsid", [Mw(Dw)]) : null, null !== Uw ? xw("iden", [...pw.rd.encode(Uw)]) : null, null !== Pw ? xw("ctim", [...pw.rd.encode((0, gw.c)(Pw))]) : null, null !== Fw ? xw("sttg", [...pw.rd.encode(Fw)]) : null, xw("payl", [...pw.rd.encode(ww)])]),
      TP = ww => xw("vtta", [...pw.rd.encode(ww)]),
      JP = ww => {
        const Pw = [],
          Uw = ww.format._options.metadataFormat ?? "auto",
          Fw = ww.output._metadataTags;
        if ("mdir" === Uw || "auto" === Uw && !ww.isQuickTime) {
          const ww = NP(Fw);
          ww && Pw.push(ww)
        } else if ("mdta" === Uw) {
          const ww = bP(Fw);
          ww && Pw.push(ww)
        } else("udta" === Uw || "auto" === Uw && ww.isQuickTime) && VP(Pw, ww.output._metadataTags);
        return 0 === Pw.length ? null : xw("udta", void 0, Pw)
      },
      VP = (ww, Pw) => {
        for (const {
            key: Uw,
            value: Fw
          }
          of(0, pw.kc)(Pw)) switch (Uw) {
          case "title":
            ww.push(rP("\xa9nam", Fw));
            break;
          case "description":
            ww.push(rP("\xa9des", Fw));
            break;
          case "artist":
            ww.push(rP("\xa9ART", Fw));
            break;
          case "album":
            ww.push(rP("\xa9alb", Fw));
            break;
          case "albumArtist":
            ww.push(rP("albr", Fw));
            break;
          case "genre":
            ww.push(rP("\xa9gen", Fw));
            break;
          case "date":
            ww.push(rP("\xa9day", Fw.toISOString().slice(0, 10)));
            break;
          case "comment":
            ww.push(rP("\xa9cmt", Fw));
            break;
          case "lyrics":
            ww.push(rP("\xa9lyr", Fw));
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
            (0, pw.K)(Uw)
        }
        if (Pw.raw)
          for (const Uw in Pw.raw) {
            const Fw = Pw.raw[Uw];
            null == Fw || 4 !== Uw.length || ww.some((ww => ww.type === Uw)) || ("string" === typeof Fw ? ww.push(rP(Uw, Fw)) : Fw instanceof Uint8Array && ww.push(xw(Uw, Array.from(Fw))))
          }
      },
      rP = (ww, Pw) => {
        const Uw = pw.rd.encode(Pw);
        return xw(ww, [lw(Uw.length), lw(pU("und")), Array.from(Uw)])
      },
      IP = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      XP = (ww, Pw) => {
        const Uw = [];
        for (const {
            key: Fw,
            value: Dw
          }
          of(0, pw.kc)(ww)) switch (Fw) {
          case "title":
            Uw.push({
              key: Pw ? "title" : "\xa9nam",
              value: wU(Dw)
            });
            break;
          case "description":
            Uw.push({
              key: Pw ? "description" : "\xa9des",
              value: wU(Dw)
            });
            break;
          case "artist":
            Uw.push({
              key: Pw ? "artist" : "\xa9ART",
              value: wU(Dw)
            });
            break;
          case "album":
            Uw.push({
              key: Pw ? "album" : "\xa9alb",
              value: wU(Dw)
            });
            break;
          case "albumArtist":
            Uw.push({
              key: Pw ? "album_artist" : "aART",
              value: wU(Dw)
            });
            break;
          case "comment":
            Uw.push({
              key: Pw ? "comment" : "\xa9cmt",
              value: wU(Dw)
            });
            break;
          case "genre":
            Uw.push({
              key: Pw ? "genre" : "\xa9gen",
              value: wU(Dw)
            });
            break;
          case "beatsPerMinute":
            Pw || Uw.push({
              key: "tmpo",
              value: xw("data", [qw(21), qw(0), lw(Dw)])
            });
            break;
          case "lyrics":
            Uw.push({
              key: Pw ? "lyrics" : "\xa9lyr",
              value: wU(Dw)
            });
            break;
          case "date":
            Uw.push({
              key: Pw ? "date" : "\xa9day",
              value: wU(Dw.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const ww of Dw) "coverFront" === ww.kind && Uw.push({
              key: "covr",
              value: xw("data", [qw(IP[ww.mimeType] ?? 0), qw(0), Array.from(ww.data)])
            });
            break;
          case "trackNumber":
            if (Pw) {
              const Pw = void 0 !== ww.tracksTotal ? `${Dw}/${ww.tracksTotal}` : Dw.toString();
              Uw.push({
                key: "track",
                value: wU(Pw)
              })
            } else Uw.push({
              key: "trkn",
              value: xw("data", [qw(0), qw(0), lw(0), lw(Dw), lw(ww.tracksTotal ?? 0), lw(0)])
            });
            break;
          case "discNumber":
            Pw || Uw.push({
              key: "disc",
              value: xw("data", [qw(0), qw(0), lw(0), lw(Dw), lw(ww.discsTotal ?? 0), lw(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, pw.K)(Fw)
        }
        if (ww.raw)
          for (const Fw in ww.raw) {
            const Dw = ww.raw[Fw];
            null == Dw || !Pw && 4 !== Fw.length || Uw.some((ww => ww.key === Fw)) || ("string" === typeof Dw ? Uw.push({
              key: Fw,
              value: wU(Dw)
            }) : Dw instanceof Uint8Array ? Uw.push({
              key: Fw,
              value: xw("data", [qw(0), qw(0), Array.from(Dw)])
            }) : Dw instanceof Qw.i && Uw.push({
              key: Fw,
              value: xw("data", [qw(IP[Dw.mimeType] ?? 0), qw(0), Array.from(Dw.data)])
            }))
          }
        return Uw
      },
      NP = ww => {
        const Pw = XP(ww, !1);
        return 0 === Pw.length ? null : Gw("meta", 0, 0, void 0, [bw(!1, "mdir", "", "appl"), xw("ilst", void 0, Pw.map((ww => xw(ww.key, void 0, [ww.value]))))])
      },
      bP = ww => {
        const Pw = XP(ww, !0);
        return 0 === Pw.length ? null : xw("meta", void 0, [bw(!1, "mdta", ""), Gw("keys", 0, 0, [qw(Pw.length)], Pw.map((ww => xw("mdta", [...pw.rd.encode(ww.key)])))), xw("ilst", void 0, Pw.map(((ww, Pw) => {
          const Uw = String.fromCharCode(...qw(Pw + 1));
          return xw(Uw, void 0, [ww.value])
        })))])
      },
      wU = ww => xw("data", [qw(1), qw(0), ...pw.rd.encode(ww)]),
      PU = (ww, Pw) => {
        switch (ww) {
          case "avc":
            return Pw.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return Pw
        }
      },
      UU = {
        avc: ww => ww.info.decoderConfig && xw("avcC", [...(0, pw.xd)(ww.info.decoderConfig.description)]),
        hevc: ww => ww.info.decoderConfig && xw("hvcC", [...(0, pw.xd)(ww.info.decoderConfig.description)]),
        vp8: tP,
        vp9: tP,
        av1: ww => xw("av1C", (0, Dw.A)(ww.info.decoderConfig.codec)),
        prores: null
      },
      FU = (ww, Pw, Uw) => {
        switch (ww) {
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
            return Pw
        }
        if (Uw) switch (ww) {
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
        } else switch (ww) {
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
      DU = (ww, Pw) => {
        switch (ww) {
          case "aac":
          case "mp3":
          case "vorbis":
            return QP;
          case "opus":
            return gP;
          case "flac":
            return WP;
          case "ac3":
            return sP;
          case "eac3":
            return aP;
          case "dts":
            return AP
        }
        if (Pw) switch (ww) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return hP
        } else switch (ww) {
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
            return nP
        }
        return null
      },
      uU = {
        webvtt: "wvtt"
      },
      jU = {
        webvtt: ww => xw("vttC", [...pw.rd.encode(ww.info.config.description)])
      },
      pU = ww => {
        (0, pw.M)(3 === ww.length);
        let Pw = 0;
        for (let Uw = 0; Uw < 3; Uw++) Pw <<= 5, Pw += ww.charCodeAt(Uw) - 96;
        return Pw
      };
    var oU = Uw(42551),
      LU = Uw(42557);
    const KU = ww => {
        const Pw = ww.filePos,
          Uw = Kw(ww, 9),
          Fw = new Zw.b(Uw);
        if (4095 !== Fw.readBits(12)) return null;
        Fw.skipBits(1);
        if (0 !== Fw.readBits(2)) return null;
        const Dw = Fw.readBits(1),
          uw = Fw.readBits(2) + 1,
          jw = Fw.readBits(4);
        if (15 === jw) return null;
        Fw.skipBits(1);
        const pw = Fw.readBits(3);
        if (0 === pw) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        Fw.skipBits(1), Fw.skipBits(1), Fw.skipBits(1), Fw.skipBits(1);
        const ow = Fw.readBits(13);
        Fw.skipBits(11);
        const Lw = Fw.readBits(2) + 1;
        if (1 !== Lw) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let tw = null;
        return 1 === Dw ? ww.filePos -= 2 : tw = Fw.readBits(16), {
          objectType: uw,
          samplingFrequencyIndex: jw,
          channelConfiguration: pw,
          frameLength: ow,
          numberOfAacFrames: Lw,
          crcCheck: tw,
          startPos: Pw
        }
      },
      tU = 57600,
      eU = ww => {
        const Pw = {},
          Uw = ww.track;
        return void 0 !== Uw.metadata.name && (Pw.name = Uw.metadata.name), Pw
      },
      QU = function(ww, Pw) {
        const Uw = ww * Pw;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(Uw) : Uw
      },
      hU = ww => {
        if (0 === ww.samples.length) return 0;
        let Pw = 1 / 0,
          Uw = -1 / 0;
        for (let Fw = 0; Fw < ww.samples.length; Fw++) {
          const Dw = ww.samples[Fw];
          Dw.timestamp < Pw && (Pw = Dw.timestamp), Dw.timestamp + Dw.duration > Uw && (Uw = Dw.timestamp + Dw.duration)
        }
        return Pw === 1 / 0 ? 0 : Uw - Pw
      };
    class EU extends hw {
      constructor(ww, Pw) {
        super(ww), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new LU.b, this.auxWriter = new oU.c(this.auxTarget, !1), this.auxBoxWriter = new nw(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, pw.Fc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = Pw, this.formatOptions = {
          ...Pw._options
        }, this.isQuickTime = Pw instanceof GU, this.isCmaf = Pw instanceof xU, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (Pw instanceof xU ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const ww = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((ww => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : ww instanceof LU.b)), this.boxWriter = new nw(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof LU.b && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const ww = await this.output._getInitTarget(),
            Pw = new oU.c(ww, !0);
          Pw.start(), this.initWriter = Pw, this.initBoxWriter = new nw(Pw)
        }
        const Pw = this.output.tracks.some((ww => ww.isVideoTrack() && "avc" === ww.source._codec));
        {
          const ww = this.initBoxWriter ?? this.boxWriter;
          if ((0, pw.M)(ww), this.formatOptions.onFtyp && ww.writer.startTrackingWrites(), ww.writeBox((ww => {
              const Pw = 512;
              return ww.isQuickTime ? xw("ftyp", [iw("qt  "), qw(Pw), iw("qt  ")]) : ww.fragmented ? ww.cmaf ? xw("ftyp", [iw("iso5"), qw(Pw), iw("iso5"), iw("iso6"), iw("mp41"), iw("cmfc"), iw("dash")]) : xw("ftyp", [iw("iso5"), qw(Pw), iw("iso5"), iw("iso6"), iw("mp41")]) : xw("ftyp", [iw("isom"), qw(Pw), iw("isom"), ww.holdsAvc ? iw("avc1") : [], iw("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: Pw,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: Pw,
              start: Uw
            } = ww.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(Pw, Uw)
          }
          this.ftypSize = ww.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const Uw of this.output.tracks)
            if (void 0 === Uw.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, pw.M)(this.writer), (0, pw.M)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = yw(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const Uw of this.output.tracks) Uw.isVideoTrack() && Uw.metadata.decoderConfig ? this.getVideoTrackData(Uw, Uw.metadata.primingPacket ?? null, {
          decoderConfig: Uw.metadata.decoderConfig
        }) : Uw.isAudioTrack() && Uw.metadata.decoderConfig && this.getAudioTrackData(Uw, Uw.metadata.primingPacket ?? null, {
          decoderConfig: Uw.metadata.decoderConfig
        });
        ww()
      }
      allTracksAreKnown() {
        for (const ww of this.output.tracks)
          if (!ww.source._closed && !this.trackDatas.some((Pw => Pw.track === ww))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const ww = this.trackDatas.map((ww => {
          if ("video" === ww.type) return ww.info.decoderConfig.codec;
          if ("audio" === ww.type) return ww.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [ww.track.source._codec]
        }));
        return (ww => {
          let Pw = (ww.hasVideo ? "video/" : ww.hasAudio ? "audio/" : "application/") + (ww.isQuickTime ? "quicktime" : "mp4");
          ww.codecStrings.length > 0 && (Pw += `; codecs="${[...new Set(ww.codecStrings)].join(", ")}"`);
          return Pw
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((ww => "video" === ww.type)),
          hasAudio: this.trackDatas.some((ww => "audio" === ww.type)),
          codecStrings: ww
        })
      }
      getVideoTrackData(ww, Pw, Uw) {
        const Fw = this.trackDatas.find((Pw => Pw.track === ww));
        if (Fw) return Fw;
        (0, Dw.R)(Uw, ww.source._codec), (0, pw.M)(Uw), (0, pw.M)(Uw.decoderConfig);
        const uw = {
          ...Uw.decoderConfig
        };
        (0, pw.M)(void 0 !== uw.codedWidth), (0, pw.M)(void 0 !== uw.codedHeight);
        let jw = !1;
        if ("avc" !== ww.source._codec || uw.description) {
          if ("hevc" === ww.source._codec && !uw.description) {
            if (!Pw) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const ww = (0, Ew.Q)(Pw.data);
            if (!ww) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            uw.description = (0, Ew.Cb)(ww), jw = !0
          }
        } else {
          if (!Pw) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const ww = (0, Ew.J)(Pw.data);
          if (!ww) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          uw.description = (0, Ew.zb)(ww), jw = !0
        }
        const ow = (0, pw.lb)(1 / (ww.metadata.frameRate ?? tU), 1e6).den,
          Lw = uw.displayAspectWidth,
          Kw = uw.displayAspectHeight,
          tw = void 0 === Lw || void 0 === Kw ? {
            num: 1,
            den: 1
          } : (0, pw.jd)({
            num: Lw * uw.codedHeight,
            den: Kw * uw.codedWidth
          }),
          ew = "ap4h" === uw.codec || "ap4x" === uw.codec,
          Qw = {
            muxer: this,
            track: ww,
            type: "video",
            info: {
              width: uw.codedWidth,
              height: uw.codedHeight,
              pixelAspectRatio: tw,
              decoderConfig: uw,
              requiresAnnexBTransformation: jw,
              hasAlphaChannel: ew
            },
            timescale: ow,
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
            avgBitrate: ww.source._nominalBitrate ?? ww.metadata.averageBitrate ?? 0,
            maxBitrate: ww.source._nominalBitrate ?? ww.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(Qw), this.trackDatas.sort(((ww, Pw) => ww.track.id - Pw.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Qw
      }
      getAudioTrackData(ww, Pw, Uw) {
        const uw = this.trackDatas.find((Pw => Pw.track === ww));
        if (uw) return uw;
        (0, Dw.K)(Uw, ww.source._codec), (0, pw.M)(Uw), (0, pw.M)(Uw.decoderConfig);
        const jw = {
          ...Uw.decoderConfig
        };
        let Lw = !1;
        if ("aac" === ww.source._codec && !jw.description) {
          if (!Pw) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ww = KU(ow.tempFromBytes(Pw.data));
          if (!ww) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Uw = Fw.f[ww.samplingFrequencyIndex],
            Dw = Fw.d[ww.channelConfiguration];
          if (void 0 === Uw || void 0 === Dw) throw new Error("Invalid ADTS frame header.");
          jw.description = (0, Fw.j)({
            objectType: ww.objectType,
            outputSampleRate: Uw,
            outputNumberOfChannels: Dw
          }), Lw = !0
        }
        if (!Pw) {
          if ("ac3" === ww.source._codec || "eac3" === ww.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === ww.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Kw = {
          muxer: this,
          track: ww,
          type: "audio",
          info: {
            numberOfChannels: Uw.decoderConfig.numberOfChannels,
            sampleRate: Uw.decoderConfig.sampleRate,
            decoderConfig: jw,
            requiresPcmTransformation: !this.isFragmented && Dw.j.includes(ww.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: Lw,
            primingPacket: Pw
          },
          timescale: jw.sampleRate,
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
          avgBitrate: ww.source._nominalBitrate ?? ww.metadata.averageBitrate ?? 0,
          maxBitrate: ww.source._nominalBitrate ?? ww.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(Kw), this.trackDatas.sort(((ww, Pw) => ww.track.id - Pw.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Kw
      }
      getSubtitleTrackData(ww, Pw) {
        const Uw = this.trackDatas.find((Pw => Pw.track === ww));
        if (Uw) return Uw;
        (0, Dw.N)(Pw), (0, pw.M)(Pw), (0, pw.M)(Pw.config);
        const Fw = {
          muxer: this,
          track: ww,
          type: "subtitle",
          info: {
            config: Pw.config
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
          avgBitrate: ww.source._nominalBitrate ?? ww.metadata.averageBitrate ?? 0,
          maxBitrate: ww.source._nominalBitrate ?? ww.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(Fw), this.trackDatas.sort(((ww, Pw) => ww.track.id - Pw.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Fw
      }
      async addEncodedVideoPacket(ww, Pw, Uw) {
        const Fw = await this.mutex.acquire();
        try {
          const Fw = this.getVideoTrackData(ww, Pw, Uw);
          let Dw = Pw.data;
          if (Fw.info.requiresAnnexBTransformation) {
            const ww = [...(0, Ew.ab)(Dw)].map((ww => Dw.subarray(ww.offset, ww.offset + ww.length)));
            if (0 === ww.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            Dw = (0, Ew.y)(ww, 4)
          }
          this.validateTimestamp(Fw.track, Pw.timestamp, "key" === Pw.type);
          const uw = this.createSampleForTrack(Fw, Dw, Pw.timestamp, Pw.duration, Pw.type);
          await this.registerSample(Fw, uw)
        } finally {
          Fw()
        }
      }
      async addEncodedAudioPacket(ww, Pw, Uw) {
        const Fw = await this.mutex.acquire();
        try {
          const Fw = this.getAudioTrackData(ww, Pw, Uw);
          let uw = Pw.data;
          if (Fw.info.requiresAdtsStripping) {
            const ww = KU(ow.tempFromBytes(uw));
            if (!ww) throw new Error("Expected ADTS frame, didn't get one.");
            const Pw = null === ww.crcCheck ? 7 : 9;
            uw = uw.subarray(Pw)
          }
          this.validateTimestamp(Fw.track, Pw.timestamp, "key" === Pw.type);
          let jw = Pw.timestamp,
            pw = Pw.duration;
          if (Fw.info.requiresPcmTransformation) {
            const ww = (0, Dw.H)(Fw.info.decoderConfig.codec).sampleSize * Fw.info.numberOfChannels;
            if (pw = uw.byteLength / ww / Fw.info.sampleRate, null !== Fw.info.expectedNextPcmPacketTimestamp) {
              const ww = jw - Fw.info.expectedNextPcmPacketTimestamp;
              if (ww < .01) jw = Fw.info.expectedNextPcmPacketTimestamp;
              else {
                const Pw = await this.padWithSilence(Fw, Fw.info.expectedNextPcmPacketTimestamp, ww);
                jw = Fw.info.expectedNextPcmPacketTimestamp + Pw
              }
            }
            Fw.info.expectedNextPcmPacketTimestamp = jw + pw
          }
          const Lw = this.createSampleForTrack(Fw, uw, jw, pw, Pw.type);
          await this.registerSample(Fw, Lw)
        } finally {
          Fw()
        }
      }
      async padWithSilence(ww, Pw, Uw) {
        const Fw = QU(Uw, ww.timescale);
        if (Uw = Fw / ww.timescale, Fw > 0) {
          const {
            sampleSize: uw,
            silentValue: jw
          } = (0, Dw.H)(ww.info.decoderConfig.codec), pw = Fw * ww.info.numberOfChannels, ow = new Uint8Array(uw * pw).fill(jw), Lw = this.createSampleForTrack(ww, new Uint8Array(ow.buffer), Pw, Uw, "key");
          await this.registerSample(ww, Lw)
        }
        return Uw
      }
      async addSubtitleCue(ww, Pw, Uw) {
        const Fw = await this.mutex.acquire();
        try {
          const Fw = this.getSubtitleTrackData(ww, Uw);
          this.validateTimestamp(Fw.track, Pw.timestamp, !0), "webvtt" === ww.source._codec && (Fw.cueQueue.push(Pw), await this.processWebVTTCues(Fw, Pw.timestamp))
        } finally {
          Fw()
        }
      }
      async processWebVTTCues(ww, Pw) {
        for (; ww.cueQueue.length > 0;) {
          ww.lastCueEndTimestamp ??= Math.min(0, ww.cueQueue[0].timestamp);
          const Uw = new Set([]);
          for (const Lw of ww.cueQueue)(0, pw.M)(Lw.timestamp <= Pw), (0, pw.M)(ww.lastCueEndTimestamp <= Lw.timestamp + Lw.duration), Uw.add(Math.max(Lw.timestamp, ww.lastCueEndTimestamp)), Uw.add(Lw.timestamp + Lw.duration);
          const Fw = [...Uw].sort(((ww, Pw) => ww - Pw)),
            Dw = Fw[0],
            uw = Fw[1] ?? Dw;
          if (Pw < uw) break;
          if (ww.lastCueEndTimestamp < Dw) {
            this.auxWriter.seek(0);
            const Pw = OP();
            this.auxBoxWriter.writeBox(Pw);
            const Uw = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              Fw = this.createSampleForTrack(ww, Uw, ww.lastCueEndTimestamp, Dw - ww.lastCueEndTimestamp, "key");
            await this.registerSample(ww, Fw), ww.lastCueEndTimestamp = Dw
          }
          this.auxWriter.seek(0);
          for (let Pw = 0; Pw < ww.cueQueue.length; Pw++) {
            const Uw = ww.cueQueue[Pw];
            if (Uw.timestamp >= uw) break;
            gw.d.lastIndex = 0;
            const Fw = gw.d.test(Uw.text),
              jw = Uw.timestamp + Uw.duration;
            let pw = ww.cueToSourceId.get(Uw);
            if (void 0 === pw && uw < jw && (pw = ww.nextSourceId++, ww.cueToSourceId.set(Uw, pw)), Uw.notes) {
              const ww = TP(Uw.notes);
              this.auxBoxWriter.writeBox(ww)
            }
            const ow = cP(Uw.text, Fw ? Dw : null, Uw.identifier ?? null, Uw.settings ?? null, pw ?? null);
            this.auxBoxWriter.writeBox(ow), jw === uw && ww.cueQueue.splice(Pw--, 1)
          }
          const jw = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            ow = this.createSampleForTrack(ww, jw, Dw, uw - Dw, "key");
          await this.registerSample(ww, ow), ww.lastCueEndTimestamp = uw
        }
      }
      createSampleForTrack(ww, Pw, Uw, Fw, Dw) {
        return {
          timestamp: Uw,
          decodeTimestamp: Uw,
          duration: Fw,
          data: Pw,
          size: Pw.byteLength,
          type: Dw,
          timescaleUnitsToNextSample: QU(Fw, ww.timescale)
        }
      }
      processTimestamps(ww, Pw) {
        if (0 === ww.timestampProcessingQueue.length) return;
        if ("audio" === ww.type && ww.info.requiresPcmTransformation) {
          (0, pw.M)(!this.isFragmented), ww.startTimestampOffset ??= ww.timestampProcessingQueue[0].timestamp;
          let Pw = 0;
          for (let Uw = 0; Uw < ww.timestampProcessingQueue.length; Uw++) {
            const Fw = ww.timestampProcessingQueue[Uw];
            Pw += QU(Fw.duration, ww.timescale)
          }
          if (0 === ww.timeToSampleTable.length) ww.timeToSampleTable.push({
            sampleCount: Pw,
            sampleDelta: 1
          });
          else {
            (0, pw.nc)(ww.timeToSampleTable).sampleCount += Pw
          }
          return void(ww.timestampProcessingQueue.length = 0)
        }
        const Uw = ww.timestampProcessingQueue.map((ww => ww.timestamp)).sort(((ww, Pw) => ww - Pw));
        this.isFragmented ? ww.startTimestampOffset ??= Math.min(Uw[0], 0) : ww.startTimestampOffset ??= Uw[0];
        for (let Fw = 0; Fw < ww.timestampProcessingQueue.length; Fw++) {
          const Pw = ww.timestampProcessingQueue[Fw];
          Pw.decodeTimestamp = Uw[Fw];
          const Dw = QU(Pw.timestamp - Pw.decodeTimestamp, ww.timescale),
            uw = QU(Pw.duration, ww.timescale);
          if (null !== ww.lastTimescaleUnits) {
            (0, pw.M)(ww.lastSample);
            const Uw = QU(Pw.decodeTimestamp, ww.timescale, !1),
              Fw = Math.round(Uw - ww.lastTimescaleUnits);
            if ((0, pw.M)(Fw >= 0), ww.lastTimescaleUnits += Fw, ww.lastSample.timescaleUnitsToNextSample = Fw, !this.isFragmented) {
              let Pw = (0, pw.nc)(ww.timeToSampleTable);
              if ((0, pw.M)(Pw), 1 === Pw.sampleCount) {
                Pw.sampleDelta = Fw;
                const Uw = ww.timeToSampleTable[ww.timeToSampleTable.length - 2];
                Uw && Uw.sampleDelta === Fw && (Uw.sampleCount++, ww.timeToSampleTable.pop(), Pw = Uw)
              } else Pw.sampleDelta !== Fw && (Pw.sampleCount--, ww.timeToSampleTable.push(Pw = {
                sampleCount: 1,
                sampleDelta: Fw
              }));
              Pw.sampleDelta === uw ? Pw.sampleCount++ : ww.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: uw
              });
              const Uw = (0, pw.nc)(ww.compositionTimeOffsetTable);
              (0, pw.M)(Uw), Uw.sampleCompositionTimeOffset === Dw ? Uw.sampleCount++ : ww.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: Dw
              })
            }
          } else ww.lastTimescaleUnits = QU(Pw.decodeTimestamp, ww.timescale, !1), this.isFragmented || (ww.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: uw
          }), ww.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: Dw
          }));
          ww.lastSample = Pw
        }
        if (ww.timestampProcessingQueue.length = 0, (0, pw.M)(ww.lastSample), (0, pw.M)(null !== ww.lastTimescaleUnits), void 0 !== Pw && 0 === ww.lastSample.timescaleUnitsToNextSample) {
          (0, pw.M)("key" === Pw.type);
          const Uw = QU(Pw.timestamp, ww.timescale, !1),
            Fw = Math.round(Uw - ww.lastTimescaleUnits);
          ww.lastSample.timescaleUnitsToNextSample = Fw
        }
      }
      async registerSample(ww, Pw) {
        "key" === Pw.type && this.processTimestamps(ww, Pw), ww.timestampProcessingQueue.push(Pw), this.isFragmented ? (ww.sampleQueue.push(Pw), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(ww, Pw) : await this.addSampleToTrack(ww, Pw)
      }
      async addSampleToTrack(ww, Pw) {
        if (!this.isFragmented && (ww.samples.push(Pw), "reserve" === this.fastStart)) {
          const Pw = ww.track.metadata.maximumPacketCount;
          if ((0, pw.M)(void 0 !== Pw), ww.samples.length > Pw) throw new Error(`Track #${ww.track.id} has already reached the maximum packet count (${Pw}). Either add less packets or increase the maximum packet count.`)
        }
        let Uw = !1;
        if (ww.currentChunk) {
          ww.currentChunk.startTimestamp = Math.min(ww.currentChunk.startTimestamp, Pw.timestamp);
          const Fw = Pw.timestamp - ww.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const Dw = this.trackDatas.every((Uw => {
              if (ww === Uw) return "key" === Pw.type;
              const Fw = Uw.sampleQueue[0];
              return Fw ? "key" === Fw.type : Uw.closed
            }));
            Fw >= this.minimumFragmentDuration && Dw && Pw.timestamp > this.maxWrittenTimestamp && (Uw = !0, await this.finalizeFragment())
          } else Uw = Fw >= .5
        } else Uw = !0;
        Uw && (ww.currentChunk && await this.finalizeCurrentChunk(ww), ww.currentChunk = {
          startTimestamp: Pw.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, pw.M)(ww.currentChunk), ww.currentChunk.samples.push(Pw), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, Pw.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, Pw.timestamp + Pw.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, Pw.timestamp))
      }
      async finalizeCurrentChunk(ww) {
        if ((0, pw.M)(!this.isFragmented), (0, pw.M)(this.writer), !ww.currentChunk) return;
        ww.finalizedChunks.push(ww.currentChunk), this.finalizedChunks.push(ww.currentChunk);
        let Pw = ww.currentChunk.samples.length;
        if ("audio" === ww.type && ww.info.requiresPcmTransformation && (Pw = ww.currentChunk.samples.reduce(((Pw, Uw) => Pw + QU(Uw.duration, ww.timescale)), 0)), 0 !== ww.compactlyCodedChunkTable.length && (0, pw.nc)(ww.compactlyCodedChunkTable).samplesPerChunk === Pw || ww.compactlyCodedChunkTable.push({
            firstChunk: ww.finalizedChunks.length,
            samplesPerChunk: Pw
          }), "in-memory" !== this.fastStart) {
          ww.currentChunk.offset = this.writer.getPos();
          for (const Pw of ww.currentChunk.samples)(0, pw.M)(Pw.data), this.writer.write(Pw.data), Pw.data = null;
          await this.writer.flush()
        } else ww.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, pw.M)(this.isFragmented), ww || this.allTracksAreKnown()) ww: for (;;) {
          let Pw = null,
            Uw = 1 / 0;
          for (const Dw of this.trackDatas) {
            if (!ww && 0 === Dw.sampleQueue.length && !Dw.closed) break ww;
            Dw.sampleQueue.length > 0 && Dw.sampleQueue[0].timestamp < Uw && (Pw = Dw, Uw = Dw.sampleQueue[0].timestamp)
          }
          if (!Pw) break;
          const Fw = Pw.sampleQueue.shift();
          await this.addSampleToTrack(Pw, Fw)
        }
      }
      async finalizeFragment() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, pw.M)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const ww = this.initBoxWriter ?? this.boxWriter;
          (0, pw.M)(ww), this.formatOptions.onMoov && ww.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const Pw = Rw(this);
          if (ww.writeBox(Pw), this.formatOptions.onMoov) {
            const {
              data: Pw,
              start: Uw
            } = ww.writer.stopTrackingWrites();
            this.formatOptions.onMoov(Pw, Uw)
          }
          if (this.isCmaf) {
            (0, pw.M)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new nw(this.writer);
            const ww = this.boxWriter.measureBox(vw()),
              Pw = this.boxWriter.measureBox(Cw(this, 0));
            this.segmentHeaderSize = ww + Pw, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, pw.M)(this.writer), (0, pw.M)(this.boxWriter);
        const Pw = this.trackDatas.filter((ww => ww.currentChunk));
        if (0 === Pw.length) return void(ww && await this.writer.flush());
        const Uw = this.nextFragmentNumber++,
          Fw = SP(Uw, Pw),
          Dw = this.writer.getPos(),
          uw = Dw + this.boxWriter.measureBox(Fw);
        let jw = uw + 8,
          ow = 1 / 0;
        for (let Qw = 0; Qw < Pw.length; Qw++) {
          const ww = Pw[Qw];
          (0, pw.M)(ww.currentChunk), (0, pw.M)(null !== ww.startTimestampOffset), ww.currentChunk.offset = jw, ww.currentChunk.moofOffset = Dw, ww.currentChunk.trafIndex = Qw, ww.currentChunk.startTimestamp -= ww.startTimestampOffset;
          for (const Pw of ww.currentChunk.samples) jw += Pw.size, Pw.timestamp -= ww.startTimestampOffset, Pw.decodeTimestamp -= ww.startTimestampOffset;
          ow = Math.min(ow, ww.currentChunk.startTimestamp)
        }
        const Lw = jw - uw,
          Kw = Lw >= 2 ** 32;
        if (Kw)
          for (const pw of Pw) pw.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const tw = SP(Uw, Pw);
        if (this.boxWriter.writeBox(tw), this.formatOptions.onMoof) {
          const {
            data: ww,
            start: Pw
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(ww, Pw, ow)
        }(0, pw.M)(this.writer.getPos() === uw), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const ew = yw(Kw);
        ew.size = Lw, this.boxWriter.writeBox(ew), this.writer.seek(uw + (Kw ? 16 : 8));
        for (const pw of Pw)
          for (const ww of pw.currentChunk.samples) this.writer.write(ww.data), ww.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: ww,
            start: Pw
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(ww, Pw)
        }
        for (const pw of Pw) pw.finalizedChunks.push(pw.currentChunk), this.finalizedChunks.push(pw.currentChunk), pw.currentChunk = null;
        ww && await this.writer.flush()
      }
      async registerSampleFastStartReserve(ww, Pw) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(ww, Pw)) : ww.sampleQueue.push(Pw)
      }
      async createFastStartReserveMdat() {
        (0, pw.M)(this.writer), (0, pw.M)(this.boxWriter), this.ensureOneEnabledTrack();
        const ww = Rw(this),
          Pw = this.boxWriter.measureBox(ww) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, pw.M)(null !== this.ftypSize), this.writer.seek(this.ftypSize + Pw), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = yw(!0), this.boxWriter.writeBox(this.mdat);
        for (const Uw of this.trackDatas) {
          for (const ww of Uw.sampleQueue) await this.addSampleToTrack(Uw, ww);
          Uw.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, pw.M)("reserve" === this.fastStart);
        let ww = 0;
        for (const Pw of this.trackDatas) {
          const Uw = Pw.track.metadata.maximumPacketCount;
          (0, pw.M)(void 0 !== Uw), ww += 8 * Math.ceil(2 / 3 * Uw), ww += 4 * Uw, ww += 8 * Math.ceil(2 / 3 * Uw), ww += 12 * Math.ceil(2 / 3 * Uw), ww += 4 * Uw, ww += 8 * Uw
        }
        return ww
      }
      async onTrackClose(ww) {
        const Pw = await this.mutex.acquire(),
          Uw = this.trackDatas.find((Pw => Pw.track === ww));
        Uw && (Uw.closed = !0, "subtitle" === Uw.type && "webvtt" === ww.source._codec && await this.processWebVTTCues(Uw, 1 / 0), this.processTimestamps(Uw)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), Pw()
      }
      ensureOneEnabledTrack() {
        for (const ww of ["video", "audio", "subtitle"]) {
          const Pw = this.trackDatas.filter((Pw => Pw.type === ww));
          if (0 === Pw.length) continue;
          if (!Pw.some((ww => !1 !== ww.track.metadata.disposition?.default))) {
            const ww = Pw[0];
            ww.track.metadata.disposition = {
              ...ww.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, pw.M)(this.isFragmented);
        const ww = await this.mutex.acquire();
        try {
          for (const ww of this.trackDatas) "subtitle" === ww.type && "webvtt" === ww.track.source._codec && await this.processWebVTTCues(ww, 1 / 0), this.processTimestamps(ww);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          ww()
        }
      }
      async finalize() {
        const ww = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const Uw of this.trackDatas) Uw.closed = !0, "subtitle" === Uw.type && "webvtt" === Uw.track.source._codec && await this.processWebVTTCues(Uw, 1 / 0), this.processTimestamps(Uw);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const Uw of this.trackDatas) {
            await this.finalizeCurrentChunk(Uw);
            const ww = hU(Uw);
            if (ww > 0) {
              let Pw = 0;
              for (const ww of Uw.samples) Pw += ww.size;
              Uw.avgBitrate = Math.round(8 * Pw / ww)
            } else Uw.avgBitrate = 0;
            let Pw = 0,
              Fw = 0,
              Dw = 0;
            for (let uw = 0; uw < Uw.samples.length; uw++) {
              const ww = Uw.samples[uw];
              for (Fw += ww.size; ww.decodeTimestamp - Uw.samples[Pw].decodeTimestamp >= 1;) Fw -= Uw.samples[Pw].size, Pw++;
              Dw = Math.max(Dw, Fw)
            }
            if (Uw.maxBitrate = 8 * Dw, null !== Uw.startTimestampOffset)
              for (let uw = 0; uw < Uw.samples.length; uw++) {
                const ww = Uw.samples[uw];
                ww.timestamp -= Uw.startTimestampOffset, ww.decodeTimestamp -= Uw.startTimestampOffset
              }
          }
        if ((0, pw.M)(this.writer), (0, pw.M)(this.boxWriter), "in-memory" === this.fastStart) {
          let ww;
          this.mdat = yw(!1);
          for (let Uw = 0; Uw < 2; Uw++) {
            const Pw = Rw(this),
              Uw = this.boxWriter.measureBox(Pw);
            ww = this.boxWriter.measureBox(this.mdat);
            let Fw = this.writer.getPos() + Uw + ww;
            for (const Dw of this.finalizedChunks) {
              Dw.offset = Fw;
              for (const {
                  data: Pw
                }
                of Dw.samples)(0, pw.M)(Pw), Fw += Pw.byteLength, ww += Pw.byteLength
            }
            if (Fw < 2 ** 32) break;
            ww >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const Pw = Rw(this);
          if (this.boxWriter.writeBox(Pw), this.formatOptions.onMoov) {
            const {
              data: ww,
              start: Pw
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ww, Pw)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = ww, this.boxWriter.writeBox(this.mdat);
          for (const Uw of this.finalizedChunks)
            for (const ww of Uw.samples)(0, pw.M)(ww.data), this.writer.write(ww.data), ww.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: ww,
              start: Pw
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ww, Pw)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const ww = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(vw()), this.boxWriter.writeBox(Cw(this, ww))
          } else {
            const ww = this.writer.getPos(),
              Uw = (Pw = this.trackDatas, xw("mfra", void 0, [...Pw.map(yP), RP()]));
            this.boxWriter.writeBox(Uw);
            const Fw = this.writer.getPos() - ww;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(Fw)
          }
        else {
          (0, pw.M)(this.mdat);
          const ww = this.boxWriter.offsets.get(this.mdat);
          (0, pw.M)(void 0 !== ww);
          const Pw = this.writer.getPos() - ww;
          if (this.mdat.size = Pw, this.mdat.largeSize = Pw >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: ww,
              start: Pw
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ww, Pw)
          }
          const Uw = Rw(this);
          if ("reserve" === this.fastStart) {
            (0, pw.M)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Uw);
            const ww = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: ww
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Uw);
          if (this.formatOptions.onMoov) {
            const {
              data: ww,
              start: Pw
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ww, Pw)
          }
        }
        var Pw;
        ww()
      }
    }
    class ZU {
      constructor(ww) {
        this.value = ww
      }
    }
    class gU {
      constructor(ww) {
        this.value = ww
      }
    }
    class WU {
      constructor(ww) {
        this.value = ww
      }
    }
    class nU {
      constructor(ww) {
        this.value = ww
      }
    }
    var sU;
    ! function(ww) {
      ww[ww.EBML = 440786851] = "EBML", ww[ww.EBMLVersion = 17030] = "EBMLVersion", ww[ww.EBMLReadVersion = 17143] = "EBMLReadVersion", ww[ww.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", ww[ww.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", ww[ww.DocType = 17026] = "DocType", ww[ww.DocTypeVersion = 17031] = "DocTypeVersion", ww[ww.DocTypeReadVersion = 17029] = "DocTypeReadVersion", ww[ww.Void = 236] = "Void", ww[ww.Segment = 408125543] = "Segment", ww[ww.SeekHead = 290298740] = "SeekHead", ww[ww.Seek = 19899] = "Seek", ww[ww.SeekID = 21419] = "SeekID", ww[ww.SeekPosition = 21420] = "SeekPosition", ww[ww.Duration = 17545] = "Duration", ww[ww.Info = 357149030] = "Info", ww[ww.TimestampScale = 2807729] = "TimestampScale", ww[ww.MuxingApp = 19840] = "MuxingApp", ww[ww.WritingApp = 22337] = "WritingApp", ww[ww.Tracks = 374648427] = "Tracks", ww[ww.TrackEntry = 174] = "TrackEntry", ww[ww.TrackNumber = 215] = "TrackNumber", ww[ww.TrackUID = 29637] = "TrackUID", ww[ww.TrackType = 131] = "TrackType", ww[ww.FlagEnabled = 185] = "FlagEnabled", ww[ww.FlagDefault = 136] = "FlagDefault", ww[ww.FlagForced = 21930] = "FlagForced", ww[ww.FlagOriginal = 21934] = "FlagOriginal", ww[ww.FlagHearingImpaired = 21931] = "FlagHearingImpaired", ww[ww.FlagVisualImpaired = 21932] = "FlagVisualImpaired", ww[ww.FlagCommentary = 21935] = "FlagCommentary", ww[ww.FlagLacing = 156] = "FlagLacing", ww[ww.Name = 21358] = "Name", ww[ww.Language = 2274716] = "Language", ww[ww.LanguageBCP47 = 2274717] = "LanguageBCP47", ww[ww.CodecID = 134] = "CodecID", ww[ww.CodecPrivate = 25506] = "CodecPrivate", ww[ww.CodecDelay = 22186] = "CodecDelay", ww[ww.SeekPreRoll = 22203] = "SeekPreRoll", ww[ww.DefaultDuration = 2352003] = "DefaultDuration", ww[ww.Video = 224] = "Video", ww[ww.PixelWidth = 176] = "PixelWidth", ww[ww.PixelHeight = 186] = "PixelHeight", ww[ww.DisplayWidth = 21680] = "DisplayWidth", ww[ww.DisplayHeight = 21690] = "DisplayHeight", ww[ww.DisplayUnit = 21682] = "DisplayUnit", ww[ww.AlphaMode = 21440] = "AlphaMode", ww[ww.Audio = 225] = "Audio", ww[ww.SamplingFrequency = 181] = "SamplingFrequency", ww[ww.Channels = 159] = "Channels", ww[ww.BitDepth = 25188] = "BitDepth", ww[ww.SimpleBlock = 163] = "SimpleBlock", ww[ww.BlockGroup = 160] = "BlockGroup", ww[ww.Block = 161] = "Block", ww[ww.BlockAdditions = 30113] = "BlockAdditions", ww[ww.BlockMore = 166] = "BlockMore", ww[ww.BlockAdditional = 165] = "BlockAdditional", ww[ww.BlockAddID = 238] = "BlockAddID", ww[ww.BlockDuration = 155] = "BlockDuration", ww[ww.ReferenceBlock = 251] = "ReferenceBlock", ww[ww.Cluster = 524531317] = "Cluster", ww[ww.Timestamp = 231] = "Timestamp", ww[ww.Cues = 475249515] = "Cues", ww[ww.CuePoint = 187] = "CuePoint", ww[ww.CueTime = 179] = "CueTime", ww[ww.CueTrackPositions = 183] = "CueTrackPositions", ww[ww.CueTrack = 247] = "CueTrack", ww[ww.CueClusterPosition = 241] = "CueClusterPosition", ww[ww.Colour = 21936] = "Colour", ww[ww.MatrixCoefficients = 21937] = "MatrixCoefficients", ww[ww.TransferCharacteristics = 21946] = "TransferCharacteristics", ww[ww.Primaries = 21947] = "Primaries", ww[ww.Range = 21945] = "Range", ww[ww.Projection = 30320] = "Projection", ww[ww.ProjectionType = 30321] = "ProjectionType", ww[ww.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", ww[ww.ProjectionPosePitch = 30324] = "ProjectionPosePitch", ww[ww.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", ww[ww.Attachments = 423732329] = "Attachments", ww[ww.AttachedFile = 24999] = "AttachedFile", ww[ww.FileDescription = 18046] = "FileDescription", ww[ww.FileName = 18030] = "FileName", ww[ww.FileMediaType = 18016] = "FileMediaType", ww[ww.FileData = 18012] = "FileData", ww[ww.FileUID = 18094] = "FileUID", ww[ww.Chapters = 272869232] = "Chapters", ww[ww.Tags = 307544935] = "Tags", ww[ww.Tag = 29555] = "Tag", ww[ww.Targets = 25536] = "Targets", ww[ww.TargetTypeValue = 26826] = "TargetTypeValue", ww[ww.TargetType = 25546] = "TargetType", ww[ww.TagTrackUID = 25541] = "TagTrackUID", ww[ww.TagEditionUID = 25545] = "TagEditionUID", ww[ww.TagChapterUID = 25540] = "TagChapterUID", ww[ww.TagAttachmentUID = 25542] = "TagAttachmentUID", ww[ww.SimpleTag = 26568] = "SimpleTag", ww[ww.TagName = 17827] = "TagName", ww[ww.TagLanguage = 17530] = "TagLanguage", ww[ww.TagString = 17543] = "TagString", ww[ww.TagBinary = 17541] = "TagBinary", ww[ww.ContentEncodings = 28032] = "ContentEncodings", ww[ww.ContentEncoding = 25152] = "ContentEncoding", ww[ww.ContentEncodingOrder = 20529] = "ContentEncodingOrder", ww[ww.ContentEncodingScope = 20530] = "ContentEncodingScope", ww[ww.ContentCompression = 20532] = "ContentCompression", ww[ww.ContentCompAlgo = 16980] = "ContentCompAlgo", ww[ww.ContentCompSettings = 16981] = "ContentCompSettings", ww[ww.ContentEncryption = 20533] = "ContentEncryption"
    }(sU || (sU = {}));
    sU.EBML, sU.Segment, sU.SeekHead, sU.Info, sU.Cluster, sU.Tracks, sU.Cues, sU.Attachments, sU.Chapters, sU.Tags;
    const aU = ww => ww < 256 ? 1 : ww < 65536 ? 2 : ww < 1 << 24 ? 3 : ww < 2 ** 32 ? 4 : ww < 2 ** 40 ? 5 : 6,
      AU = ww => ww < 256n ? 1 : ww < 65536n ? 2 : ww < 1n << 24n ? 3 : ww < 1n << 32n ? 4 : ww < 1n << 40n ? 5 : ww < 1n << 48n ? 6 : ww < 1n << 56n ? 7 : 8,
      lU = ww => ww >= -64 && ww < 64 ? 1 : ww >= -8192 && ww < 8192 ? 2 : ww >= -1048576 && ww < 1 << 20 ? 3 : ww >= -(1 << 27) && ww < 1 << 27 ? 4 : ww >= -(2 ** 34) && ww < 2 ** 34 ? 5 : 6;
    class dU {
      constructor(ww) {
        this.writer = ww, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(ww) {
        this.helperView.setUint8(0, ww), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(ww) {
        this.helperView.setFloat32(0, ww, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(ww) {
        this.helperView.setFloat64(0, ww, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aU(ww),
          Uw = 0;
        switch (Pw) {
          case 6:
            this.helperView.setUint8(Uw++, ww / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(Uw++, ww / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(Uw++, ww >> 24);
          case 3:
            this.helperView.setUint8(Uw++, ww >> 16);
          case 2:
            this.helperView.setUint8(Uw++, ww >> 8);
          case 1:
            this.helperView.setUint8(Uw++, ww);
            break;
          default:
            throw new Error("Bad unsigned int size " + Pw)
        }
        this.writer.write(this.helper.subarray(0, Uw))
      }
      writeUnsignedBigInt(ww) {
        let Pw = 0;
        for (let Uw = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AU(ww)) - 1; Uw >= 0; Uw--) this.helperView.setUint8(Pw++, Number(ww >> BigInt(8 * Uw) & 0xffn));
        this.writer.write(this.helper.subarray(0, Pw))
      }
      writeSignedInt(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lU(ww);
        ww < 0 && (ww += 2 ** (8 * Pw)), this.writeUnsignedInt(ww, Pw)
      }
      writeVarInt(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (ww => {
            if (ww < 127) return 1;
            if (ww < 16383) return 2;
            if (ww < 2097151) return 3;
            if (ww < 268435455) return 4;
            if (ww < 2 ** 35 - 1) return 5;
            if (ww < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + ww)
          })(ww),
          Uw = 0;
        switch (Pw) {
          case 1:
            this.helperView.setUint8(Uw++, 128 | ww);
            break;
          case 2:
            this.helperView.setUint8(Uw++, 64 | ww >> 8), this.helperView.setUint8(Uw++, ww);
            break;
          case 3:
            this.helperView.setUint8(Uw++, 32 | ww >> 16), this.helperView.setUint8(Uw++, ww >> 8), this.helperView.setUint8(Uw++, ww);
            break;
          case 4:
            this.helperView.setUint8(Uw++, 16 | ww >> 24), this.helperView.setUint8(Uw++, ww >> 16), this.helperView.setUint8(Uw++, ww >> 8), this.helperView.setUint8(Uw++, ww);
            break;
          case 5:
            this.helperView.setUint8(Uw++, 8 | ww / 2 ** 32 & 7), this.helperView.setUint8(Uw++, ww >> 24), this.helperView.setUint8(Uw++, ww >> 16), this.helperView.setUint8(Uw++, ww >> 8), this.helperView.setUint8(Uw++, ww);
            break;
          case 6:
            this.helperView.setUint8(Uw++, 4 | ww / 2 ** 40 & 3), this.helperView.setUint8(Uw++, ww / 2 ** 32 | 0), this.helperView.setUint8(Uw++, ww >> 24), this.helperView.setUint8(Uw++, ww >> 16), this.helperView.setUint8(Uw++, ww >> 8), this.helperView.setUint8(Uw++, ww);
            break;
          default:
            throw new Error("Bad EBML varint size " + Pw)
        }
        this.writer.write(this.helper.subarray(0, Uw))
      }
      writeAsciiString(ww) {
        this.writer.write(new Uint8Array(ww.split("").map((ww => ww.charCodeAt(0)))))
      }
      writeEBML(ww) {
        if (null !== ww)
          if (ww instanceof Uint8Array) this.writer.write(ww);
          else if (Array.isArray(ww))
          for (const Pw of ww) this.writeEBML(Pw);
        else if (this.offsets.set(ww, this.writer.getPos()), this.writeUnsignedInt(ww.id), Array.isArray(ww.data)) {
          const Pw = this.writer.getPos(),
            Uw = -1 === ww.size ? 1 : ww.size ?? 4; - 1 === ww.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + Uw);
          const Fw = this.writer.getPos();
          if (this.dataOffsets.set(ww, Fw), this.writeEBML(ww.data), -1 !== ww.size) {
            const ww = this.writer.getPos() - Fw,
              Dw = this.writer.getPos();
            this.writer.seek(Pw), this.writeVarInt(ww, Uw), this.writer.seek(Dw)
          }
        } else if ("number" === typeof ww.data) {
          const Pw = ww.size ?? aU(ww.data);
          this.writeVarInt(Pw), this.writeUnsignedInt(ww.data, Pw)
        } else if ("bigint" === typeof ww.data) {
          const Pw = ww.size ?? AU(ww.data);
          this.writeVarInt(Pw), this.writeUnsignedBigInt(ww.data, Pw)
        } else if ("string" === typeof ww.data) this.writeVarInt(ww.data.length), this.writeAsciiString(ww.data);
        else if (ww.data instanceof Uint8Array) this.writeVarInt(ww.data.byteLength, ww.size), this.writer.write(ww.data);
        else if (ww.data instanceof ZU) this.writeVarInt(4), this.writeFloat32(ww.data.value);
        else if (ww.data instanceof gU) this.writeVarInt(8), this.writeFloat64(ww.data.value);
        else if (ww.data instanceof WU) {
          const Pw = ww.size ?? lU(ww.data.value);
          this.writeVarInt(Pw), this.writeSignedInt(ww.data.value, Pw)
        } else if (ww.data instanceof nU) {
          const Pw = pw.rd.encode(ww.data.value);
          this.writeVarInt(Pw.length), this.writer.write(Pw)
        } else(0, pw.K)(ww.data)
      }
    }
    const HU = {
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
    const qU = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class MU extends hw {
      constructor(ww, Pw) {
        super(ww), this.trackDatas = [], this.allTracksKnown = (0, pw.Fc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = Pw
      }
      async start() {
        const ww = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new dU(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const Pw of this.output.tracks) Pw.isVideoTrack() && Pw.metadata.decoderConfig ? this.getVideoTrackData(Pw, Pw.metadata.primingPacket ?? null, {
          decoderConfig: Pw.metadata.decoderConfig
        }) : Pw.isAudioTrack() && Pw.metadata.decoderConfig && this.getAudioTrackData(Pw, Pw.metadata.primingPacket ?? null, {
          decoderConfig: Pw.metadata.decoderConfig
        });
        ww()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const ww = {
          id: sU.EBML,
          data: [{
            id: sU.EBMLVersion,
            data: 1
          }, {
            id: sU.EBMLReadVersion,
            data: 1
          }, {
            id: sU.EBMLMaxIDLength,
            data: 4
          }, {
            id: sU.EBMLMaxSizeLength,
            data: 8
          }, {
            id: sU.DocType,
            data: this.format instanceof CU ? "webm" : "matroska"
          }, {
            id: sU.DocTypeVersion,
            data: 4
          }, {
            id: sU.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(ww), this.format._options.onEbmlHeader) {
          const {
            data: ww,
            start: Pw
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(ww, Pw)
        }
      }
      maybeCreateSeekHead(ww) {
        if (this.format._options.appendOnly) return;
        const Pw = new Uint8Array([28, 83, 187, 107]),
          Uw = new Uint8Array([21, 73, 169, 102]),
          Fw = new Uint8Array([22, 84, 174, 107]),
          Dw = new Uint8Array([25, 65, 164, 105]),
          uw = new Uint8Array([18, 84, 195, 103]),
          jw = {
            id: sU.SeekHead,
            data: [{
              id: sU.Seek,
              data: [{
                id: sU.SeekID,
                data: Uw
              }, {
                id: sU.SeekPosition,
                size: 5,
                data: ww ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: sU.Seek,
              data: [{
                id: sU.SeekID,
                data: Fw
              }, {
                id: sU.SeekPosition,
                size: 5,
                data: ww ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: sU.Seek,
              data: [{
                id: sU.SeekID,
                data: Dw
              }, {
                id: sU.SeekPosition,
                size: 5,
                data: ww ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: sU.Seek,
              data: [{
                id: sU.SeekID,
                data: uw
              }, {
                id: sU.SeekPosition,
                size: 5,
                data: ww ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: sU.Seek,
              data: [{
                id: sU.SeekID,
                data: Pw
              }, {
                id: sU.SeekPosition,
                size: 5,
                data: ww ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = jw
      }
      createSegmentInfo() {
        const ww = {
          id: sU.Duration,
          data: new gU(0)
        };
        this.segmentDuration = ww;
        const Pw = {
          id: sU.Info,
          data: [{
            id: sU.TimestampScale,
            data: 1e6
          }, {
            id: sU.MuxingApp,
            data: Ww.d
          }, {
            id: sU.WritingApp,
            data: Ww.d
          }, this.format._options.appendOnly ? null : ww]
        };
        this.segmentInfo = Pw
      }
      createTracks() {
        const ww = {
          id: sU.Tracks,
          data: []
        };
        this.tracksElement = ww;
        for (const Pw of this.trackDatas) {
          let Uw = HU[Pw.track.source._codec];
          (0, pw.M)(Uw), "audio" === Pw.type && "dts" === Pw.track.source._codec && ("dtse" === Pw.info.decoderConfig.codec ? Uw = "A_DTS/EXPRESS" : "dtsl" === Pw.info.decoderConfig.codec && (Uw = "A_DTS/LOSSLESS"));
          let Fw = 0;
          if ("audio" === Pw.type && "opus" === Pw.track.source._codec) {
            Fw = 8e7;
            const ww = Pw.info.decoderConfig.description;
            if (ww) {
              const Pw = (0, pw.xd)(ww),
                Uw = (0, Ew.tb)(Pw);
              Fw = Math.round(Uw.preSkip / Dw.h * 1e9)
            }
          }
          ww.data.push({
            id: sU.TrackEntry,
            data: [{
              id: sU.TrackNumber,
              data: Pw.track.id
            }, {
              id: sU.TrackUID,
              data: Pw.track.id
            }, {
              id: sU.TrackType,
              data: qU[Pw.type]
            }, !1 === Pw.track.metadata.disposition?.default ? {
              id: sU.FlagDefault,
              data: 0
            } : null, Pw.track.metadata.disposition?.forced ? {
              id: sU.FlagForced,
              data: 1
            } : null, Pw.track.metadata.disposition?.hearingImpaired ? {
              id: sU.FlagHearingImpaired,
              data: 1
            } : null, Pw.track.metadata.disposition?.visuallyImpaired ? {
              id: sU.FlagVisualImpaired,
              data: 1
            } : null, Pw.track.metadata.disposition?.original ? {
              id: sU.FlagOriginal,
              data: 1
            } : null, Pw.track.metadata.disposition?.commentary ? {
              id: sU.FlagCommentary,
              data: 1
            } : null, {
              id: sU.FlagLacing,
              data: 0
            }, {
              id: sU.Language,
              data: Pw.track.metadata.languageCode ?? pw.C
            }, {
              id: sU.CodecID,
              data: Uw
            }, Pw.codecPrivate ? {
              id: sU.CodecPrivate,
              data: (0, pw.xd)(Pw.codecPrivate)
            } : null, Fw > 0 ? {
              id: sU.SeekPreRoll,
              data: Fw
            } : null, void 0 !== Pw.track.metadata.name ? {
              id: sU.Name,
              data: new nU(Pw.track.metadata.name)
            } : null, "video" === Pw.type ? this.videoSpecificTrackInfo(Pw) : null, "audio" === Pw.type ? this.audioSpecificTrackInfo(Pw) : null, "subtitle" === Pw.type ? this.subtitleSpecificTrackInfo(Pw) : null]
          })
        }
      }
      videoSpecificTrackInfo(ww) {
        const {
          frameRate: Pw,
          transformationMatrix: Uw
        } = ww.track.metadata, Fw = [Pw ? {
          id: sU.DefaultDuration,
          data: 1e9 / Pw
        } : null];
        let Dw, uw, jw;
        if (Uw) {
          Dw = (0, pw.nb)(Uw);
          const ww = (0, pw.uc)((0, pw.Qc)(-Dw), Uw);
          uw = Math.sign(ww[0]), jw = Math.sign(ww[4]), -1 === jw && (jw = 1, uw = -uw, Dw = (0, pw.wc)(Dw + 180))
        } else Dw = ww.track.metadata.rotation ?? 0, uw = ww.track.metadata.flip ? -1 : 1, jw = 1;
        const ow = Dw ? (0, pw.wc)(-1 === uw ? Dw : -Dw) : 0,
          Lw = Math.round(Math.acos(uw) * pw.s),
          Kw = Math.round(Math.acos(jw) * pw.s),
          tw = !!ww.info.aspectRatio && ww.info.aspectRatio.num * ww.info.height !== ww.info.aspectRatio.den * ww.info.width,
          ew = ww.info.decoderConfig.colorSpace,
          Qw = {
            id: sU.Video,
            data: [{
              id: sU.PixelWidth,
              data: ww.info.width
            }, {
              id: sU.PixelHeight,
              data: ww.info.height
            }, tw ? {
              id: sU.DisplayWidth,
              data: ww.info.aspectRatio.num
            } : null, tw ? {
              id: sU.DisplayHeight,
              data: ww.info.aspectRatio.den
            } : null, tw ? {
              id: sU.DisplayUnit,
              data: 3
            } : null, ww.info.alphaMode ? {
              id: sU.AlphaMode,
              data: 1
            } : null, (0, pw.gb)(ew) ? null : {
              id: sU.Colour,
              data: [{
                id: sU.MatrixCoefficients,
                data: null != ew?.matrix ? pw.q[ew.matrix] : 2
              }, {
                id: sU.TransferCharacteristics,
                data: null != ew?.transfer ? pw.y[ew.transfer] : 2
              }, {
                id: sU.Primaries,
                data: null != ew?.primaries ? pw.e[ew.primaries] : 2
              }, {
                id: sU.Range,
                data: null != ew?.fullRange ? ew.fullRange ? 2 : 1 : 0
              }]
            }, ow || Lw || Kw ? {
              id: sU.Projection,
              data: [{
                id: sU.ProjectionType,
                data: 0
              }, Lw ? {
                id: sU.ProjectionPoseYaw,
                data: new ZU(Lw)
              } : null, Kw ? {
                id: sU.ProjectionPosePitch,
                data: new ZU(Kw)
              } : null, ow ? {
                id: sU.ProjectionPoseRoll,
                data: new ZU((ow + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return Fw.push(Qw), Fw
      }
      audioSpecificTrackInfo(ww) {
        const Pw = Dw.j.includes(ww.track.source._codec) ? (0, Dw.H)(ww.track.source._codec) : null;
        return [{
          id: sU.Audio,
          data: [{
            id: sU.SamplingFrequency,
            data: new ZU(ww.info.sampleRate)
          }, {
            id: sU.Channels,
            data: ww.info.numberOfChannels
          }, Pw ? {
            id: sU.BitDepth,
            data: 8 * Pw.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(ww) {
        return []
      }
      maybeCreateTags() {
        const ww = [],
          Pw = (Pw, Uw) => {
            ww.push({
              id: sU.SimpleTag,
              data: [{
                id: sU.TagName,
                data: new nU(Pw)
              }, "string" === typeof Uw ? {
                id: sU.TagString,
                data: new nU(Uw)
              } : {
                id: sU.TagBinary,
                data: Uw
              }]
            })
          },
          Uw = this.output._metadataTags,
          Fw = new Set;
        for (const {
            key: Dw,
            value: uw
          }
          of(0, pw.kc)(Uw)) switch (Dw) {
          case "title":
            Pw("TITLE", uw), Fw.add("TITLE");
            break;
          case "description":
            Pw("DESCRIPTION", uw), Fw.add("DESCRIPTION");
            break;
          case "artist":
            Pw("ARTIST", uw), Fw.add("ARTIST");
            break;
          case "album":
            Pw("ALBUM", uw), Fw.add("ALBUM");
            break;
          case "albumArtist":
            Pw("ALBUM_ARTIST", uw), Fw.add("ALBUM_ARTIST");
            break;
          case "genre":
            Pw("GENRE", uw), Fw.add("GENRE");
            break;
          case "beatsPerMinute":
            Pw("BPM", uw.toString()), Fw.add("BPM");
            break;
          case "comment":
            Pw("COMMENT", uw), Fw.add("COMMENT");
            break;
          case "lyrics":
            Pw("LYRICS", uw), Fw.add("LYRICS");
            break;
          case "date":
            Pw("DATE", uw.toISOString().slice(0, 10)), Fw.add("DATE");
            break;
          case "trackNumber":
            Pw("PART_NUMBER", void 0 !== Uw.tracksTotal ? `${uw}/${Uw.tracksTotal}` : uw.toString()), Fw.add("PART_NUMBER");
            break;
          case "discNumber":
            Pw("DISC", void 0 !== Uw.discsTotal ? `${uw}/${Uw.discsTotal}` : uw.toString()), Fw.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, pw.K)(Dw)
        }
        if (Uw.raw)
          for (const Dw in Uw.raw) {
            const ww = Uw.raw[Dw];
            null == ww || Fw.has(Dw) || ("string" === typeof ww || ww instanceof Uint8Array) && Pw(Dw, ww)
          }
        0 !== ww.length && (this.tagsElement = {
          id: sU.Tags,
          data: [{
            id: sU.Tag,
            data: [{
              id: sU.Targets,
              data: [{
                id: sU.TargetTypeValue,
                data: 50
              }, {
                id: sU.TargetType,
                data: "MOVIE"
              }]
            }, ...ww]
          }]
        })
      }
      maybeCreateAttachments() {
        const ww = this.output._metadataTags,
          Pw = [],
          Uw = new Set,
          Fw = ww.images ?? [];
        for (const Dw of Fw) {
          let ww, Fw = Dw.name;
          if (void 0 === Fw) {
            Fw = ("coverFront" === Dw.kind ? "cover" : "coverBack" === Dw.kind ? "back" : "image") + ((0, pw.Bb)(Dw.mimeType) ?? "")
          }
          for (;;) {
            ww = 0n;
            for (let Pw = 0; Pw < 8; Pw++) ww <<= 8n, ww |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== ww && !Uw.has(ww)) break
          }
          Uw.add(ww), Pw.push({
            id: sU.AttachedFile,
            data: [void 0 !== Dw.description ? {
              id: sU.FileDescription,
              data: new nU(Dw.description)
            } : null, {
              id: sU.FileName,
              data: new nU(Fw)
            }, {
              id: sU.FileMediaType,
              data: Dw.mimeType
            }, {
              id: sU.FileData,
              data: Dw.data
            }, {
              id: sU.FileUID,
              data: ww
            }]
          })
        }
        for (const [Dw, uw] of Object.entries(ww.raw ?? {})) {
          if (!(uw instanceof Qw.d)) continue;
          /^\d+$/.test(Dw) && (Fw.find((ww => ww.mimeType === uw.mimeType && (0, pw.zd)(ww.data, uw.data))) || Pw.push({
            id: sU.AttachedFile,
            data: [void 0 !== uw.description ? {
              id: sU.FileDescription,
              data: new nU(uw.description)
            } : null, {
              id: sU.FileName,
              data: new nU(uw.name ?? "")
            }, {
              id: sU.FileMediaType,
              data: uw.mimeType ?? ""
            }, {
              id: sU.FileData,
              data: uw.data
            }, {
              id: sU.FileUID,
              data: BigInt(Dw)
            }]
          }))
        }
        0 !== Pw.length && (this.attachmentsElement = {
          id: sU.Attachments,
          data: Pw
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const ww = {
          id: sU.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = ww, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(ww), this.format._options.onSegmentHeader) {
          const {
            data: ww,
            start: Pw
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(ww, Pw)
        }
      }
      createCues() {
        this.cues = {
          id: sU.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, pw.M)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const ww of this.output.tracks)
          if (!ww.source._closed && !this.trackDatas.some((Pw => Pw.track === ww))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const ww = this.trackDatas.map((ww => {
          if ("video" === ww.type) return ww.info.decoderConfig.codec;
          if ("audio" === ww.type) return ww.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [ww.track.source._codec]
        }));
        return (ww => {
          let Pw = (ww.hasVideo ? "video/" : ww.hasAudio ? "audio/" : "application/") + (ww.isWebM ? "webm" : "x-matroska");
          ww.codecStrings.length > 0 && (Pw += `; codecs="${[...new Set(ww.codecStrings.filter(Boolean))].join(", ")}"`);
          return Pw
        })({
          isWebM: this.format instanceof CU,
          hasVideo: this.trackDatas.some((ww => "video" === ww.type)),
          hasAudio: this.trackDatas.some((ww => "audio" === ww.type)),
          codecStrings: ww
        })
      }
      getVideoTrackData(ww, Pw, Uw) {
        const Fw = this.trackDatas.find((Pw => Pw.track === ww));
        if (Fw) return Fw;
        (0, Dw.R)(Uw, ww.source._codec), (0, pw.M)(Uw), (0, pw.M)(Uw.decoderConfig), (0, pw.M)(void 0 !== Uw.decoderConfig.codedWidth), (0, pw.M)(void 0 !== Uw.decoderConfig.codedHeight);
        const uw = Uw.decoderConfig.displayAspectWidth,
          jw = Uw.decoderConfig.displayAspectHeight,
          ow = void 0 === uw || void 0 === jw ? null : (0, pw.jd)({
            num: uw,
            den: jw
          }),
          Lw = {
            track: ww,
            type: "video",
            info: {
              width: Uw.decoderConfig.codedWidth,
              height: Uw.decoderConfig.codedHeight,
              aspectRatio: ow,
              decoderConfig: Uw.decoderConfig,
              alphaMode: ww.metadata.canBeTransparent || (Pw ? !!Pw.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: Uw.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === ww.source._codec ? Lw.codecPrivate = new Uint8Array((0, Dw.B)(Lw.info.decoderConfig.codec)) : "av1" === ww.source._codec ? Lw.codecPrivate = new Uint8Array((0, Dw.A)(Lw.info.decoderConfig.codec)) : "prores" === ww.source._codec && (Lw.codecPrivate = pw.rd.encode(Uw.decoderConfig.codec)), this.trackDatas.push(Lw), this.trackDatas.sort(((ww, Pw) => ww.track.id - Pw.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Lw
      }
      getAudioTrackData(ww, Pw, Uw) {
        const uw = this.trackDatas.find((Pw => Pw.track === ww));
        if (uw) return uw;
        (0, Dw.K)(Uw, ww.source._codec), (0, pw.M)(Uw), (0, pw.M)(Uw.decoderConfig);
        const jw = {
          ...Uw.decoderConfig
        };
        let Lw = !1;
        if ("aac" === ww.source._codec && !jw.description) {
          if (!Pw) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ww = KU(ow.tempFromBytes(Pw.data));
          if (!ww) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Uw = Fw.f[ww.samplingFrequencyIndex],
            Dw = Fw.d[ww.channelConfiguration];
          if (void 0 === Uw || void 0 === Dw) throw new Error("Invalid ADTS frame header.");
          jw.description = (0, Fw.j)({
            objectType: ww.objectType,
            outputSampleRate: Uw,
            outputNumberOfChannels: Dw
          }), Lw = !0
        }
        const Kw = {
          track: ww,
          type: "audio",
          info: {
            numberOfChannels: Uw.decoderConfig.numberOfChannels,
            sampleRate: Uw.decoderConfig.sampleRate,
            decoderConfig: jw,
            requiresAdtsStripping: Lw
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: jw.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Kw), this.trackDatas.sort(((ww, Pw) => ww.track.id - Pw.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Kw
      }
      getSubtitleTrackData(ww, Pw) {
        const Uw = this.trackDatas.find((Pw => Pw.track === ww));
        if (Uw) return Uw;
        (0, Dw.N)(Pw), (0, pw.M)(Pw), (0, pw.M)(Pw.config);
        const Fw = {
          track: ww,
          type: "subtitle",
          info: {
            config: Pw.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: pw.rd.encode(Pw.config.description),
          closed: !1
        };
        return this.trackDatas.push(Fw), this.trackDatas.sort(((ww, Pw) => ww.track.id - Pw.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Fw
      }
      async addEncodedVideoPacket(ww, Pw, Uw) {
        const Fw = await this.mutex.acquire();
        try {
          const Fw = this.getVideoTrackData(ww, Pw, Uw);
          Fw.info.alphaMode ??= !!Pw.sideData.alpha;
          let Dw = Pw.data;
          if ("prores" === ww.source._codec) {
            if (Dw.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            Dw = Dw.subarray(8)
          }
          const uw = "key" === Pw.type;
          this.validateTimestamp(Fw.track, Pw.timestamp, uw);
          let jw = Pw.timestamp,
            ow = Pw.duration;
          void 0 !== ww.metadata.frameRate && (jw = (0, pw.Rc)(jw, ww.metadata.frameRate), ow = (0, pw.Rc)(ow, ww.metadata.frameRate));
          const Lw = Fw.info.alphaMode ? Pw.sideData.alpha ?? null : null,
            Kw = this.createInternalChunk(Dw, jw, ow, Pw.type, Lw);
          "vp9" === ww.source._codec && this.fixVP9ColorSpace(Fw, Kw), Fw.chunkQueue.push(Kw), await this.interleaveChunks()
        } finally {
          Fw()
        }
      }
      async addEncodedAudioPacket(ww, Pw, Uw) {
        const Fw = await this.mutex.acquire();
        try {
          const Fw = this.getAudioTrackData(ww, Pw, Uw);
          let Dw = Pw.data;
          if (Fw.info.requiresAdtsStripping) {
            const ww = KU(ow.tempFromBytes(Dw));
            if (!ww) throw new Error("Expected ADTS frame, didn't get one.");
            const Pw = null === ww.crcCheck ? 7 : 9;
            Dw = Dw.subarray(Pw)
          }
          const uw = "key" === Pw.type;
          this.validateTimestamp(Fw.track, Pw.timestamp, uw);
          const jw = this.createInternalChunk(Dw, Pw.timestamp, Pw.duration, Pw.type);
          Fw.chunkQueue.push(jw), await this.interleaveChunks()
        } finally {
          Fw()
        }
      }
      async addSubtitleCue(ww, Pw, Uw) {
        const Fw = await this.mutex.acquire();
        try {
          const Fw = this.getSubtitleTrackData(ww, Uw);
          this.validateTimestamp(Fw.track, Pw.timestamp, !0);
          let Dw = Pw.text;
          const uw = Math.round(1e3 * Pw.timestamp);
          gw.d.lastIndex = 0, Dw = Dw.replace(gw.d, (ww => {
            const Pw = (0, gw.f)(ww.slice(1, -1)) - uw;
            return `<${(0,gw.c)(Pw)}>`
          }));
          const jw = pw.rd.encode(Dw),
            ow = `${Pw.settings??""}\n${Pw.identifier??""}\n${Pw.notes??""}`,
            Lw = this.createInternalChunk(jw, Pw.timestamp, Pw.duration, "key", ow.trim() ? pw.rd.encode(ow) : null);
          Fw.chunkQueue.push(Lw), await this.interleaveChunks()
        } finally {
          Fw()
        }
      }
      async interleaveChunks() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (ww || this.allTracksAreKnown()) {
          ww: for (;;) {
            let Pw = null,
              Uw = 1 / 0;
            for (const Dw of this.trackDatas) {
              if (!ww && 0 === Dw.chunkQueue.length && !Dw.closed) break ww;
              Dw.chunkQueue.length > 0 && Dw.chunkQueue[0].timestamp < Uw && (Pw = Dw, Uw = Dw.chunkQueue[0].timestamp)
            }
            if (!Pw) break;
            const Fw = Pw.chunkQueue.shift();
            this.writeBlock(Pw, Fw)
          }
          ww || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(ww, Pw) {
        if ("key" !== Pw.type) return;
        if (!ww.info.decoderConfig.colorSpace || !ww.info.decoderConfig.colorSpace.matrix) return;
        const Uw = new Zw.b(Pw.data);
        Uw.skipBits(2);
        const Fw = Uw.readBits(1),
          Dw = (Uw.readBits(1) << 1) + Fw;
        3 === Dw && Uw.skipBits(1);
        if (Uw.readBits(1)) return;
        if (0 !== Uw.readBits(1)) return;
        Uw.skipBits(2);
        if (4817730 !== Uw.readBits(24)) return;
        Dw >= 2 && Uw.skipBits(1);
        const uw = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [ww.info.decoderConfig.colorSpace.matrix];
        (0, pw.Id)(Pw.data, Uw.pos, Uw.pos + 3, uw)
      }
      createInternalChunk(ww, Pw, Uw, Fw) {
        return {
          data: ww,
          type: Fw,
          timestamp: Pw,
          duration: Uw,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(ww, Pw) {
        this.segment || this.createSegment();
        const Uw = Math.round(1e3 * Pw.timestamp),
          Fw = this.trackDatas.every((Uw => {
            if (ww === Uw) return "key" === Pw.type;
            const Fw = Uw.chunkQueue[0];
            return Fw ? "key" === Fw.type : Uw.closed
          }));
        let Dw = !1;
        if (this.currentCluster) {
          (0, pw.M)(null !== this.currentClusterStartMsTimestamp), (0, pw.M)(null !== this.currentClusterMaxMsTimestamp);
          const ww = Uw - this.currentClusterStartMsTimestamp;
          Dw = Fw && Uw > this.currentClusterMaxMsTimestamp && ww >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || ww > 32767
        } else Dw = !0;
        Dw && this.createNewCluster(Uw);
        const uw = Uw - this.currentClusterStartMsTimestamp;
        if (uw < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const ww = this.format instanceof CU ? "WebM" : "Matroska";
            jw.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${ww}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const ow = new Uint8Array(4),
          Lw = new DataView(ow.buffer);
        Lw.setUint8(0, 128 | ww.track.id), Lw.setInt16(1, uw, !1);
        const Kw = Math.round(1e3 * Pw.duration);
        if (!!Pw.additions || "subtitle" === ww.type) {
          const Fw = {
            id: sU.BlockGroup,
            data: [{
              id: sU.Block,
              data: [ow, Pw.data]
            }, "delta" === Pw.type ? {
              id: sU.ReferenceBlock,
              data: new WU(ww.lastWrittenMsTimestamp - Uw)
            } : null, Pw.additions ? {
              id: sU.BlockAdditions,
              data: [{
                id: sU.BlockMore,
                data: [{
                  id: sU.BlockAddID,
                  data: 1
                }, {
                  id: sU.BlockAdditional,
                  data: Pw.additions
                }]
              }]
            } : null, Kw > 0 ? {
              id: sU.BlockDuration,
              data: Kw
            } : null]
          };
          this.ebmlWriter.writeEBML(Fw)
        } else {
          Lw.setUint8(3, Number("key" === Pw.type) << 7);
          const ww = {
            id: sU.SimpleBlock,
            data: [ow, Pw.data]
          };
          this.ebmlWriter.writeEBML(ww)
        }
        this.startTimestamp = Math.min(this.startTimestamp, Uw), this.endTimestamp = Math.max(this.endTimestamp, Uw + Kw), ww.lastWrittenMsTimestamp = Uw, this.trackDatasInCurrentCluster.has(ww) || this.trackDatasInCurrentCluster.set(ww, {
          firstMsTimestamp: Uw
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, Uw)
      }
      createNewCluster(ww) {
        ww = Math.max(0, ww), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: sU.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: sU.Timestamp,
            data: ww
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = ww, this.currentClusterMaxMsTimestamp = ww, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, pw.M)(this.currentCluster), !this.format._options.appendOnly) {
          const ww = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            Pw = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(ww, 5), this.writer.seek(Pw)
        }
        if (this.format._options.onCluster) {
          (0, pw.M)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: ww,
            start: Pw
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(ww, Pw, this.currentClusterStartMsTimestamp / 1e3)
        }
        const ww = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          Pw = new Map;
        for (const [Fw, {
            firstMsTimestamp: Dw
          }] of this.trackDatasInCurrentCluster) Pw.has(Dw) || Pw.set(Dw, []), Pw.get(Dw).push(Fw);
        const Uw = [...Pw.entries()].sort(((ww, Pw) => ww[0] - Pw[0]));
        for (const [Fw, Dw] of Uw)(0, pw.M)(this.cues), this.cues.data.push({
          id: sU.CuePoint,
          data: [{
            id: sU.CueTime,
            data: Math.max(0, Fw)
          }, ...Dw.map((Pw => ({
            id: sU.CueTrackPositions,
            data: [{
              id: sU.CueTrack,
              data: Pw.track.id
            }, {
              id: sU.CueClusterPosition,
              data: ww
            }]
          })))]
        })
      }
      async onTrackClose(ww) {
        const Pw = await this.mutex.acquire(),
          Uw = this.trackDatas.find((Pw => Pw.track === ww));
        Uw && (Uw.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), Pw()
      }
      async finalize() {
        const ww = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const Pw of this.trackDatas) Pw.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, pw.M)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const ww = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(ww, 6);
          const Pw = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new gU(Pw), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, pw.M)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        ww()
      }
    }
    const mU = new Uint32Array(256);
    for (let yU = 0; yU < 256; yU++) {
      let ww = yU << 24;
      for (let Pw = 0; Pw < 8; Pw++) ww = 2147483648 & ww ? ww << 1 ^ 79764919 : ww << 1;
      mU[yU] = ww >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const fU = new Uint32Array(256);
    for (let yU = 0; yU < 256; yU++) {
      let ww = yU << 24;
      for (let Pw = 0; Pw < 8; Pw++) ww = 2147483648 & ww ? ww << 1 ^ 79764919 : ww << 1;
      fU[yU] = ww >>> 0 & 4294967295
    }
    const BU = ww => {
        let Pw = 4294967295;
        for (let Uw = 0; Uw < ww.length; Uw++) {
          const Fw = ww[Uw];
          Pw = (Pw << 8 ^ fU[Pw >>> 24 ^ Fw]) >>> 0
        }
        return Pw
      },
      zU = new Uint8Array(16);
    {
      const ww = (0, pw.wd)(zU);
      zU[0] = 0, ww.setUint16(1, 45069, !1), ww.setUint16(3, 1, !1), zU[5] = 193, zU[6] = 0, zU[7] = 0, ww.setUint16(8, 1, !1), ww.setUint16(10, 61440, !1), ww.setUint32(12, BU(zU.subarray(0, 12)), !1)
    }
    var YU;
    Uw(42568);
    ! function(ww) {
      ww[ww.PCM = 1] = "PCM", ww[ww.IEEE_FLOAT = 3] = "IEEE_FLOAT", ww[ww.ALAW = 6] = "ALAW", ww[ww.MULAW = 7] = "MULAW", ww[ww.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(YU || (YU = {}));
    Uw(42570), Uw(42576), Uw(42504);
    class SU {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((ww => Dw.o.includes(ww)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((ww => Dw.b.includes(ww)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((ww => Dw.m.includes(ww)))
      }
      _codecUnsupportedHint(ww) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class iU extends SU {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ww || "object" !== typeof ww) throw new TypeError("options must be an object.");
        if (void 0 !== ww.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(ww.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== ww.minimumFragmentDuration && (!(0, pw.Tb)(ww.minimumFragmentDuration) || ww.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== ww.onFtyp && "function" !== typeof ww.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== ww.onMoov && "function" !== typeof ww.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== ww.onMdat && "function" !== typeof ww.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== ww.onMoof && "function" !== typeof ww.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== ww.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(ww.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = ww
      }
      getSupportedTrackCounts() {
        const ww = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: ww
          },
          audio: {
            min: 0,
            max: ww
          },
          subtitle: {
            min: 0,
            max: ww
          },
          total: {
            min: 0,
            max: ww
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
      _createMuxer(ww) {
        return new EU(ww, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class kU extends iU {
      constructor(ww) {
        super(ww)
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
        return [...Dw.o, ...Dw.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Dw.m]
      }
      _codecUnsupportedHint(ww) {
        return (new GU).getSupportedCodecs().includes(ww) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class xU extends iU {
      constructor(ww) {
        super(ww)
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
        return [...Dw.o, ...Dw.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Dw.m]
      }
    }
    class GU extends iU {
      constructor(ww) {
        super(ww)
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
        return [...Dw.o, ...Dw.b]
      }
      _codecUnsupportedHint(ww) {
        return (new kU).getSupportedCodecs().includes(ww) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class vU extends SU {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ww || "object" !== typeof ww) throw new TypeError("options must be an object.");
        if (void 0 !== ww.appendOnly && "boolean" !== typeof ww.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== ww.minimumClusterDuration && (!(0, pw.Tb)(ww.minimumClusterDuration) || ww.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== ww.onEbmlHeader && "function" !== typeof ww.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== ww.onSegmentHeader && "function" !== typeof ww.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== ww.onCluster && "function" !== typeof ww.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = ww
      }
      _createMuxer(ww) {
        return new MU(ww, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const ww = 127;
        return {
          video: {
            min: 0,
            max: ww
          },
          audio: {
            min: 0,
            max: ww
          },
          subtitle: {
            min: 0,
            max: ww
          },
          total: {
            min: 0,
            max: ww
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
        return [...Dw.o, ...Dw.f, ...Dw.j.filter((ww => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(ww))), ...Dw.m]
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
    class CU extends vU {
      constructor(ww) {
        super(ww)
      }
      getSupportedCodecs() {
        return [...Dw.o.filter((ww => ["vp8", "vp9", "av1"].includes(ww))), ...Dw.b.filter((ww => ["opus", "vorbis"].includes(ww))), ...Dw.m]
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
      _codecUnsupportedHint(ww) {
        return (new vU).getSupportedCodecs().includes(ww) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42504: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => nw
    });
    var Fw = Uw(42509),
      Dw = Uw(42513),
      uw = Uw(42518),
      jw = Uw(42576),
      pw = Uw(42557),
      ow = Uw(42551),
      Lw = Uw(42538),
      Kw = Uw(42568),
      tw = Uw(42530);
    const ew = ["video", "audio", "subtitle"];
    class Qw {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.id = ww, this.output = Pw, this.type = Uw, this.source = Fw, this.metadata = Dw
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
      canBePairedWith(ww) {
        if (!(ww instanceof Qw)) throw new TypeError("other must be an OutputTrack.");
        if (this === ww) return !1;
        const Pw = (0, Fw.sd)(this.metadata.group),
          Uw = (0, Fw.sd)(ww.metadata.group);
        for (const Fw of Pw) {
          if (this.type !== ww.type && Uw.some((ww => Fw === ww))) return !0;
          if (Uw.some((ww => Fw._pairedGroups.has(ww)))) return !0
        }
        return !1
      }
    }
    class hw extends Qw {
      constructor(ww, Pw, Uw, Fw) {
        super(ww, Pw, "video", Uw, Fw)
      }
    }
    class Ew extends Qw {
      constructor(ww, Pw, Uw, Fw) {
        super(ww, Pw, "audio", Uw, Fw)
      }
    }
    class Zw extends Qw {
      constructor(ww, Pw, Uw, Fw) {
        super(ww, Pw, "subtitle", Uw, Fw)
      }
    }
    class gw {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(ww) {
        if (!(ww instanceof gw)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === ww) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(ww), ww._pairedGroups.add(this)
      }
    }
    const Ww = ww => {
      if (!ww || "object" !== typeof ww) throw new TypeError("metadata must be an object.");
      if (void 0 !== ww.languageCode && !(0, Fw.Nb)(ww.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== ww.name && "string" !== typeof ww.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== ww.disposition && (0, Dw.o)(ww.disposition), void 0 !== ww.maximumPacketCount && (!Number.isInteger(ww.maximumPacketCount) || ww.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== ww.bitrate && (!Number.isFinite(ww.bitrate) || ww.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== ww.averageBitrate && (!Number.isFinite(ww.averageBitrate) || ww.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== ww.group && !(ww.group instanceof gw) && (!Array.isArray(ww.group) || ww.group.some((ww => !(ww instanceof gw))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class nw extends Fw.l {
      get target() {
        const ww = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(ww);
        const Pw = this._getRootTarget();
        if ((0, Fw.Zb)(Pw)) throw new TypeError(ww);
        return Pw
      }
      constructor(ww) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new gw, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new Fw.b, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !ww || "object" !== typeof ww) throw new TypeError("options must be an object.");
        if (!(ww.format instanceof uw.i)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(ww.target instanceof pw.k || ww.target instanceof pw.i)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (ww.target instanceof pw.k && this._rememberTarget(ww.target), void 0 !== ww.initTarget && !(ww.initTarget instanceof pw.k) && "function" !== typeof ww.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== ww.onFinalize && "function" !== typeof ww.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = ww.format, this.Rt = ww.target, this._onFinalize = ww.onFinalize ?? null, this._initTarget = ww.initTarget ?? null, this._initTarget instanceof pw.k && this._rememberTarget(this._initTarget), this._muxer = ww.format._createMuxer(this)
      }
      _getTargetValidated(ww) {
        (0, Fw.M)(this.Rt instanceof pw.i);
        const Pw = this.Rt.getTarget(ww),
          Uw = ww => {
            if (!(ww instanceof pw.k)) throw new TypeError("getTarget must return a Target.");
            return ww
          };
        return (0, Fw.Zb)(Pw) ? Pw.then(Uw) : Uw(Pw)
      }
      async _getTarget(ww) {
        (0, Fw.M)(this.Rt instanceof pw.i);
        const Pw = await this._getTargetValidated(ww);
        return this._emit("target", {
          target: Pw,
          request: ww,
          isRoot: ww.isRoot
        }), "canceled" === this.state ? await Pw._close() : this._rememberTarget(Pw), Pw
      }
      _rememberTarget(ww) {
        this._unfinalizedTargets.add(ww), ww.on("finalized", (() => this._unfinalizedTargets.delete(ww)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, Fw.M)(null !== this._initTarget), this._initTarget instanceof pw.k) return this._initTarget;
        const ww = await this._initTarget();
        return "canceled" === this.state ? await ww._close() : this._rememberTarget(ww), ww
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Rt instanceof pw.k) return this._emit("target", {
          target: this.Rt,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Rt, this.Rt;
        const ww = {
            path: this.Rt.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          Pw = this._getTargetValidated(ww),
          Uw = Pw => ("canceled" === this.state ? Pw._close() : this._rememberTarget(Pw), this._emit("target", {
            target: Pw,
            request: ww,
            isRoot: !0
          }), this._rootTarget = Pw, Pw);
        return (0, Fw.Zb)(Pw) ? this._rootTargetPromise = Pw.then(Uw) : Uw(Pw)
      }
      _getRootWriter(ww) {
        return this._rootWriterPromise ??= (async () => {
          const Pw = await this._getRootTarget(),
            Uw = new ow.c(Pw, "boolean" === typeof ww ? ww : ww(Pw));
          return Uw.start(), Uw
        })()
      }
      addVideoTrack(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ww instanceof jw.i)) throw new TypeError("source must be a VideoSource.");
        if (Ww(Pw), void 0 !== Pw.rotation && ![0, 90, 180, 270].includes(Pw.rotation)) throw new TypeError(`Invalid video rotation: ${Pw.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== Pw.flip && "boolean" !== typeof Pw.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== Pw.transformationMatrix && (!Array.isArray(Pw.transformationMatrix) || 9 !== Pw.transformationMatrix.length || !Pw.transformationMatrix.every((ww => Number.isFinite(ww))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== Pw.frameRate && (!Number.isFinite(Pw.frameRate) || Pw.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${Pw.frameRate}. Must be a positive number.`);
        if (void 0 !== Pw.hasOnlyKeyPackets && "boolean" !== typeof Pw.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== Pw.canBeTransparent && "boolean" !== typeof Pw.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== Pw.decoderConfig && (0, tw.R)({
            decoderConfig: Pw.decoderConfig
          }, ww._codec), void 0 !== Pw.primingPacket) {
          if (!(Pw.primingPacket instanceof Kw.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Pw.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Uw = {
          ...Pw
        };
        return Uw.group ??= this.defaultTrackGroup, this._addTrack(new hw(this.tracks.length + 1, this, ww, Uw))
      }
      addAudioTrack(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ww instanceof jw.d)) throw new TypeError("source must be an AudioSource.");
        if (Ww(Pw), void 0 !== Pw.decoderConfig && (0, tw.K)({
            decoderConfig: Pw.decoderConfig
          }, ww._codec), void 0 !== Pw.primingPacket) {
          if (!(Pw.primingPacket instanceof Kw.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Pw.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Uw = {
          ...Pw
        };
        return Uw.group ??= this.defaultTrackGroup, this._addTrack(new Ew(this.tracks.length + 1, this, ww, Uw))
      }
      addSubtitleTrack(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ww instanceof jw.h)) throw new TypeError("source must be a SubtitleSource.");
        Ww(Pw);
        const Uw = {
          ...Pw
        };
        return Uw.group ??= this.defaultTrackGroup, this._addTrack(new Zw(this.tracks.length + 1, this, ww, Uw))
      }
      setMetadataTags(ww) {
        if ((0, Dw.k)(ww), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = ww
      }
      _addTrack(ww) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (ww.source._connectedTrack) throw new Error("Source is already used for a track.");
        const Pw = this.format.getSupportedTrackCounts(),
          Uw = this.tracks.reduce(((Pw, Uw) => Pw + (Uw.type === ww.type ? 1 : 0)), 0),
          Fw = Pw[ww.type].max;
        if (Uw === Fw) throw new Error(0 === Fw ? `${this.format._name} does not support ${ww.type} tracks.` : `${this.format._name} does not support more than ${Fw} ${ww.type} track` + (1 === Fw ? "" : "s") + ".");
        const Dw = Pw.total.max;
        if (this.tracks.length === Dw) throw new Error(`${this.format._name} does not support more than ${Dw} tracks` + (1 === Dw ? "" : "s") + " in total.");
        if (ww.isVideoTrack()) {
          const Pw = this.format.getSupportedVideoCodecs();
          if (0 === Pw.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(ww.source._codec));
          if (!Pw.includes(ww.source._codec)) throw new Error(`Codec '${ww.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${Pw.map((ww=>`'${ww}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ww.source._codec))
        } else if (ww.isAudioTrack()) {
          const Pw = this.format.getSupportedAudioCodecs();
          if (0 === Pw.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(ww.source._codec));
          if (!Pw.includes(ww.source._codec)) throw new Error(`Codec '${ww.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Pw.map((ww=>`'${ww}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ww.source._codec))
        } else if (ww.isSubtitleTrack()) {
          const Pw = this.format.getSupportedSubtitleCodecs();
          if (0 === Pw.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(ww.source._codec));
          if (!Pw.includes(ww.source._codec)) throw new Error(`Codec '${ww.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Pw.map((ww=>`'${ww}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ww.source._codec))
        }
        return this.tracks.push(ww), ww.source._connectedTrack = ww, ww
      }
      hasEnoughTracks() {
        const ww = this.format.getSupportedTrackCounts();
        for (const Uw of ew) {
          if (this.tracks.reduce(((ww, Pw) => ww + (Pw.type === Uw ? 1 : 0)), 0) < ww[Uw].min) return !1
        }
        const Pw = ww.total.min;
        return !(this.tracks.length < Pw)
      }
      async start() {
        const ww = this.format.getSupportedTrackCounts();
        for (const Uw of ew) {
          const Pw = this.tracks.reduce(((ww, Pw) => ww + (Pw.type === Uw ? 1 : 0)), 0),
            Fw = ww[Uw].min;
          if (Pw < Fw) throw new Error(Fw === ww[Uw].max ? `${this.format._name} requires exactly ${Fw} ${Uw} track${1===Fw?"":"s"}.` : `${this.format._name} requires at least ${Fw} ${Uw} track${1===Fw?"":"s"}.`)
        }
        const Pw = ww.total.min;
        if (this.tracks.length < Pw) throw new Error(Pw === ww.total.max ? `${this.format._name} requires exactly ${Pw} track` + (1 === Pw ? "" : "s") + "." : `${this.format._name} requires at least ${Pw} track` + (1 === Pw ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (Lw.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const ww = this._mutex.acquire();
          try {
            await this._muxer.start();
            const ww = this.tracks.map((ww => ww.source._start()));
            await Promise.all(ww)
          } finally {
            (await ww)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const ww = await this._mutex.acquire();
          try {
            const ww = this.tracks.map((ww => ww.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(ww), await Promise.all([...this._unfinalizedTargets].map((ww => ww._close()))), this._unfinalizedTargets.clear()
          } finally {
            ww()
          }
        })() : void("finalized" === this.state && Lw.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (Lw.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const ww = await this._mutex.acquire();
          try {
            const ww = this.tracks.map((ww => ww.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(ww), await this._muxer.finalize(), this._rootWriterPromise) {
              const ww = await this._rootWriterPromise;
              ww.finalized || (await ww.flush(), await ww.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (Pw) {
            throw this.state = "canceled", Pw
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((ww => ww._close().catch((() => {}))))), this._unfinalizedTargets.clear(), ww()
          }
        })()
      }
    }
  },
  42568: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      g: () => Dw
    });
    var Fw = Uw(42509);
    const Dw = new Uint8Array(0);
    class uw {
      constructor(ww, Pw, Uw, Fw) {
        let uw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          jw = arguments.length > 5 ? arguments[5] : void 0,
          pw = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = ww, this.type = Pw, this.timestamp = Uw, this.duration = Fw, this.sequenceNumber = uw, ww === Dw && void 0 === jw) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === jw && (jw = ww.byteLength), !(ww instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== Pw && "delta" !== Pw) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(Uw)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(Fw) || Fw < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(uw)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(jw) || jw < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== pw && ("object" !== typeof pw || !pw)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== pw?.alpha && !(pw.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== pw?.alphaByteLength && (!Number.isInteger(pw.alphaByteLength) || pw.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = jw, this.sideData = pw ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === Dw
      }
      get microsecondTimestamp() {
        return Math.trunc(Fw.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Fw.u * this.duration)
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
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: ww,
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
      static fromEncodedChunk(ww, Pw) {
        if (!(ww instanceof EncodedVideoChunk || ww instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const Uw = new Uint8Array(ww.byteLength);
        return ww.copyTo(Uw), new uw(Uw, ww.type, ww.timestamp / 1e6, (ww.duration ?? 0) / 1e6, void 0, void 0, Pw)
      }
      clone(ww) {
        if (void 0 !== ww && ("object" !== typeof ww || null === ww)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== ww?.data && !(ww.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== ww?.type && "key" !== ww.type && "delta" !== ww.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== ww?.timestamp && !Number.isFinite(ww.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== ww?.duration && !Number.isFinite(ww.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== ww?.sequenceNumber && !Number.isFinite(ww.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== ww?.sideData && ("object" !== typeof ww.sideData || null === ww.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new uw(ww?.data ?? this.data, ww?.type ?? this.type, ww?.timestamp ?? this.timestamp, ww?.duration ?? this.duration, ww?.sequenceNumber ?? this.sequenceNumber, this.byteLength, ww?.sideData ?? this.sideData)
      }
    }
  },
  42573: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => zw,
      e: () => Qw,
      f: () => Cw,
      j: () => Gw,
      n: () => aw
    });
    var Fw = Uw(42509),
      Dw = Uw(42538),
      uw = function(ww, Pw, Uw) {
        if (null !== Pw && void 0 !== Pw) {
          if ("object" !== typeof Pw && "function" !== typeof Pw) throw new TypeError("Object expected.");
          var Fw, Dw;
          if (Uw) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            Fw = Pw[Symbol.asyncDispose]
          }
          if (void 0 === Fw) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            Fw = Pw[Symbol.dispose], Uw && (Dw = Fw)
          }
          if ("function" !== typeof Fw) throw new TypeError("Object not disposable.");
          Dw && (Fw = function() {
            try {
              Dw.call(this)
            } catch (ww) {
              return Promise.reject(ww)
            }
          }), ww.stack.push({
            value: Pw,
            dispose: Fw,
            async: Uw
          })
        } else Uw && ww.stack.push({
          async: !0
        });
        return Pw
      },
      jw = function(ww) {
        return function(Pw) {
          function Uw(Uw) {
            Pw.error = Pw.hasError ? new ww(Uw, Pw.error, "An error was suppressed during disposal.") : Uw, Pw.hasError = !0
          }
          var Fw, Dw = 0;
          return function ww() {
            for (; Fw = Pw.stack.pop();) try {
              if (!Fw.async && 1 === Dw) return Dw = 0, Pw.stack.push(Fw), Promise.resolve().then(ww);
              if (Fw.dispose) {
                var uw = Fw.dispose.call(Fw.value);
                if (Fw.async) return Dw |= 2, Promise.resolve(uw).then(ww, (function(Pw) {
                  return Uw(Pw), ww()
                }))
              } else Dw |= 1
            } catch (jw) {
              Uw(jw)
            }
            if (1 === Dw) return Pw.hasError ? Promise.reject(Pw.error) : Promise.resolve();
            if (Pw.hasError) throw Pw.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(ww, Pw, Uw) {
        var Fw = new Error(Uw);
        return Fw.name = "SuppressedError", Fw.error = ww, Fw.suppressed = Pw, Fw
      });
    (0, Fw.zc)();
    let pw = -1 / 0,
      ow = -1 / 0,
      Lw = null;
    "undefined" !== typeof FinalizationRegistry && (Lw = new FinalizationRegistry((ww => {
      const Pw = performance.now();
      "video" === ww.type ? (Pw - pw >= 1e3 && (Dw.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), pw = Pw), "undefined" !== typeof VideoFrame && ww.data instanceof VideoFrame && ww.data.close()) : (Pw - ow >= 1e3 && (Dw.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), ow = Pw), "undefined" !== typeof AudioData && ww.data instanceof AudioData && ww.data.close())
    })));
    class Kw {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const tw = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      ew = new Set(tw);
    class Qw {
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
        return Math.trunc(Fw.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Fw.u * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(ww, Pw) {
        if (this._closed = !1, ww instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ww instanceof SharedArrayBuffer || ArrayBuffer.isView(ww)) {
          if (!Pw || "object" !== typeof Pw) throw new TypeError("init must be an object.");
          if (void 0 === Pw.format || !ew.has(Pw.format)) throw new TypeError("init.format must be one of: " + tw.join(", "));
          if (!Number.isInteger(Pw.codedWidth) || Pw.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(Pw.codedHeight) || Pw.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== Pw.rotation && ![0, 90, 180, 270].includes(Pw.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Pw.flip && "boolean" !== typeof Pw.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Pw.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Pw.duration && (!Number.isFinite(Pw.duration) || Pw.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Pw.layout) {
            if (!Array.isArray(Pw.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const ww of Pw.layout) {
              if (!ww || "object" !== typeof ww || Array.isArray(ww)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(ww.offset) || ww.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(ww.stride) || ww.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== Pw.visibleRect && (0, Fw.Bd)(Pw.visibleRect, "init.visibleRect"), void 0 !== Pw.displayWidth && (!Number.isInteger(Pw.displayWidth) || Pw.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== Pw.displayHeight && (!Number.isInteger(Pw.displayHeight) || Pw.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== Pw.displayWidth !== (void 0 !== Pw.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = Pw.format, this.rotation = Pw.rotation ?? 0, this.flip = Pw.flip ?? !1, this.timestamp = Pw.timestamp, this.duration = Pw.duration ?? 0;
          const Uw = Pw.layout ?? lw(Pw.format, Pw.codedWidth, Pw.codedHeight);
          let Dw = Pw.colorSpace ?? null;
          null === Dw && (Dw = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: Pw.visibleRect?.left ?? 0,
            top: Pw.visibleRect?.top ?? 0,
            width: Pw.visibleRect?.width ?? Pw.codedWidth,
            height: Pw.visibleRect?.height ?? Pw.codedHeight
          }, void 0 !== Pw.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Pw.displayWidth : Pw.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Pw.displayHeight : Pw.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = Pw._doNotCopy ? (0, Fw.xd)(ww) : (0, Fw.xd)(ww).slice(), this._layout = Uw, this.colorSpace = new Ww(Dw)
        } else if ("undefined" !== typeof VideoFrame && ww instanceof VideoFrame) {
          if (void 0 !== Pw?.rotation && ![0, 90, 180, 270].includes(Pw.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Pw?.flip && "boolean" !== typeof Pw.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== Pw?.timestamp && !Number.isFinite(Pw?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== Pw?.duration && (!Number.isFinite(Pw.duration) || Pw.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== Pw?.visibleRect && (0, Fw.Bd)(Pw.visibleRect, "init.visibleRect"), this._data = ww, this._layout = null, this.format = ww.format, this.visibleRect = {
            left: ww.visibleRect?.x ?? 0,
            top: ww.visibleRect?.y ?? 0,
            width: ww.visibleRect?.width ?? ww.codedWidth,
            height: ww.visibleRect?.height ?? ww.codedHeight
          }, this.rotation = Pw?.rotation ?? 0, this.flip = Pw?.flip ?? !1, this.squarePixelWidth = ww.displayWidth, this.squarePixelHeight = ww.displayHeight, this.timestamp = Pw?.timestamp ?? ww.timestamp / 1e6, this.duration = Pw?.duration ?? (ww.duration ?? 0) / 1e6, this.colorSpace = new Ww(ww.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && ww instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && ww instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && ww instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && ww instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && ww instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && ww instanceof OffscreenCanvas) {
          if (!Pw || "object" !== typeof Pw) throw new TypeError("init must be an object.");
          if (void 0 !== Pw.rotation && ![0, 90, 180, 270].includes(Pw.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Pw.flip && "boolean" !== typeof Pw.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Pw.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Pw.duration && (!Number.isFinite(Pw.duration) || Pw.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Pw.visibleRect && (0, Fw.Bd)(Pw.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new Qw(new VideoFrame(ww, {
            timestamp: Math.trunc(Pw.timestamp * Fw.u),
            duration: Math.trunc((Pw.duration ?? 0) * Fw.u) || void 0,
            visibleRect: Pw.visibleRect && {
              x: Pw.visibleRect.left,
              y: Pw.visibleRect.top,
              width: Pw.visibleRect.width,
              height: Pw.visibleRect.height
            }
          }), Pw);
          let Uw = 0,
            Dw = 0;
          if ("naturalWidth" in ww ? (Uw = ww.naturalWidth, Dw = ww.naturalHeight) : "videoWidth" in ww ? (Uw = ww.videoWidth, Dw = ww.videoHeight) : "width" in ww && (Uw = Number(ww.width), Dw = Number(ww.height)), !Uw || !Dw) throw new TypeError("Could not determine dimensions.");
          const uw = Pw.visibleRect ?? {
              left: 0,
              top: 0,
              width: Uw,
              height: Dw
            },
            jw = new OffscreenCanvas(uw.width, uw.height),
            pw = jw.getContext("2d", {
              alpha: (0, Fw.Lb)(),
              willReadFrequently: !0
            });
          if (!pw) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          pw.drawImage(ww, -uw.left, -uw.top), this._data = jw, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: uw.width,
            height: uw.height
          }, this.squarePixelWidth = uw.width, this.squarePixelHeight = uw.height, this.rotation = Pw.rotation ?? 0, this.flip = Pw.flip ?? !1, this.timestamp = Pw.timestamp, this.duration = Pw.duration ?? 0, this.colorSpace = new Ww({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(ww instanceof Kw)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!Pw || "object" !== typeof Pw) throw new TypeError("init must be an object.");
          if (void 0 !== Pw.rotation && ![0, 90, 180, 270].includes(Pw.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Pw.flip && "boolean" !== typeof Pw.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Pw.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Pw.duration && (!Number.isFinite(Pw.duration) || Pw.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = ww, ww._referenceCount++, this.format = ww.getFormat(), null !== this.format && !tw.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: ww.getCodedWidth(),
              height: ww.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = ww.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = ww.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = Pw.rotation ?? 0, this.flip = Pw.flip ?? !1, this.timestamp = Pw.timestamp, this.duration = Pw.duration ?? 0, this.colorSpace = ww.getColorSpace()
        }
        this.encodeOptions = Pw?.encodeOptions ?? {}, this.pixelAspectRatio = (0, Fw.jd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), Lw?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, Fw.M)(null !== this._data), this._data instanceof Kw ? new Qw(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : nw(this._data) ? new Qw(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, Fw.M)(this._layout), new Qw(this._data, {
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
        })) : new Qw(this._data, {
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
        this._closed || (Lw?.unregister(this), this._data instanceof Kw ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : nw(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Aw(ww), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ww.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (nw(this._data)) return this._data.allocationSize(ww);
        return Hw(this, ww).allocationSize
      }
      async copyTo(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, Fw.Fb)(ww)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Aw(Pw), this._closed) throw new Error("VideoSample is closed.");
        if (null == (Pw.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, Fw.M)(null !== this._data), nw(this._data)) return this._data.copyTo(ww, Pw);
        if (Pw.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(Pw.format)) {
          if (!(this._data instanceof Kw)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const Uw = this.toVideoFrame(),
              Fw = await Uw.copyTo(ww, Pw);
            return Uw.close(), Fw
          } {
            const Uw = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const Fw = uw(Uw, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, Pw.colorSpace ?? "srgb"), !1);
              if (!(Fw instanceof Qw)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Fw.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${Fw.format}' instead.`);
              return await Fw.copyTo(ww, Pw)
            } catch (ew) {
              Uw.error = ew, Uw.hasError = !0
            } finally {
              jw(Uw)
            }
          }
        }
        const Uw = Hw(this, Pw);
        (0, Fw.M)(this.format);
        const Dw = (0, Fw.xd)(ww);
        if (Dw.byteLength < Uw.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${Uw.allocationSize}, Available: ${Dw.byteLength}`);
        const pw = dw(this.format);
        let ow;
        if (this._data instanceof Kw) {
          let ww = this._data.getDataPlanes();
          if ((0, Fw.Zb)(ww) && (ww = await ww), !Array.isArray(ww) || ww.some((ww => !(ww.data instanceof Uint8Array) || !Number.isInteger(ww.stride) || ww.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          ow = ww
        } else if (this._data instanceof Uint8Array)(0, Fw.M)(this._layout), (0, Fw.M)(this._layout.length === pw.length), ow = this._layout.map(((ww, Pw) => {
          const Uw = Math.ceil(this.codedHeight / pw[Pw].heightDivisor);
          return {
            data: this._data.subarray(ww.offset, ww.offset + ww.stride * Uw),
            stride: ww.stride
          }
        }));
        else {
          const ww = this._data.getContext("2d");
          (0, Fw.M)(ww);
          const Pw = ww.getImageData(0, 0, this.codedWidth, this.codedHeight);
          ow = [{
            data: (0, Fw.xd)(Pw.data),
            stride: 4 * this.codedWidth
          }]
        }
        const Lw = [],
          tw = pw.length;
        for (let Fw = 0; Fw < tw; Fw++) {
          const ww = Uw.computedLayouts[Fw],
            Pw = ow[Fw].stride,
            uw = ow[Fw].data;
          let jw = ww.sourceTop * Pw;
          jw += ww.sourceLeftBytes;
          let pw = ww.destinationOffset;
          const Kw = ww.sourceWidthBytes,
            tw = {
              offset: pw,
              stride: ww.destinationStride
            };
          for (let Uw = 0; Uw < ww.sourceHeight; Uw++) {
            if (jw + Kw > uw.byteLength) throw new Error("Source buffer OOB read.");
            if (pw + Kw > Dw.byteLength) throw new Error("Destination buffer OOB write.");
            const Uw = uw.subarray(jw, jw + Kw);
            Dw.set(Uw, pw), jw += Pw, pw += ww.destinationStride
          }
          Lw.push(tw)
        }
        if (void 0 !== Pw.format) {
          const ww = this.format.startsWith("RGB") !== Pw.format.startsWith("RGB"),
            Fw = this.format.includes("X") && Pw.format.includes("A");
          if (ww || Fw)
            for (let Pw = 0; Pw < Uw.allocationSize; Pw += 4) {
              if (ww) {
                const ww = Dw[Pw],
                  Uw = Dw[Pw + 2];
                Dw[Pw] = Uw, Dw[Pw + 2] = ww
              }
              Fw && (Dw[Pw + 3] = 255)
            }
        }
        return Lw
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Fw.M)(null !== this._data), this._data instanceof Kw) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const ww = this._data.getDataPlanes();
          if ((0, Fw.Zb)(ww)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const Pw = ww.reduce(((ww, Pw) => ww + Pw.data.byteLength), 0),
            Uw = new Uint8Array(Pw);
          let Dw = 0;
          const uw = [];
          for (const Fw of ww) Uw.set(Fw.data, Dw), uw.push(Dw), Dw += Fw.data.byteLength;
          return new VideoFrame(Uw, {
            format: this.format,
            layout: ww.map(((ww, Pw) => ({
              offset: uw[Pw],
              stride: ww.stride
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
        return nw(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, Fw.M)(this._layout), new VideoFrame(this._data, {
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
      draw(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
        let Lw = 0,
          Kw = 0,
          tw = this.displayWidth,
          ew = this.displayHeight,
          Qw = 0,
          hw = 0,
          Ew = this.displayWidth,
          Zw = this.displayHeight;
        if (void 0 !== uw ? (Lw = Pw, Kw = Uw, tw = Fw, ew = Dw, Qw = uw, hw = jw, void 0 !== pw ? (Ew = pw, Zw = ow) : (Ew = tw, Zw = ew)) : (Qw = Pw, hw = Uw, void 0 !== Fw && (Ew = Fw, Zw = Dw)), !("undefined" !== typeof CanvasRenderingContext2D && ww instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ww instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(Lw)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Kw)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(tw) || tw < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(ew) || ew < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(Qw)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(hw)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(Ew) || Ew < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Zw) || Zw < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: Lw,
          sy: Kw,
          sWidth: tw,
          sHeight: ew
        } = this._unmapSourceRegion(Lw, Kw, tw, ew, this.rotation, this.flip));
        const gw = this.toCanvasImageSource();
        ww.save();
        const Ww = Qw + Ew / 2,
          nw = hw + Zw / 2;
        ww.translate(Ww, nw), this.flip && ww.scale(-1, 1), ww.rotate(this.rotation * Math.PI / 180);
        const sw = this.rotation % 180 === 0 ? 1 : Ew / Zw;
        ww.scale(1 / sw, sw), ww.drawImage(gw, Lw, Kw, tw, ew, -Ew / 2, -Zw / 2, Ew, Zw), ww.restore()
      }
      drawWithFit(ww, Pw) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && ww instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ww instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Pw || "object" !== typeof Pw) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(Pw.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== Pw.rotation && ![0, 90, 180, 270].includes(Pw.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== Pw.flip && "boolean" !== typeof Pw.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== Pw.crop && aw(Pw.crop, "options.");
        const Uw = ww.canvas.width,
          Fw = ww.canvas.height,
          Dw = Pw.rotation ?? this.rotation,
          uw = Pw.flip ?? this.flip,
          [jw, pw] = Dw % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let ow, Lw, Kw, tw, ew = Pw.crop;
        ew && (ew = sw(ew, jw, pw));
        const {
          sx: Qw,
          sy: hw,
          sWidth: Ew,
          sHeight: Zw
        } = this._unmapSourceRegion(Pw.crop?.left ?? 0, Pw.crop?.top ?? 0, Pw.crop?.width ?? jw, Pw.crop?.height ?? pw, Dw, uw);
        if ("fill" === Pw.fit) ow = 0, Lw = 0, Kw = Uw, tw = Fw;
        else {
          const [ww, Dw] = Pw.crop ? [Pw.crop.width, Pw.crop.height] : [jw, pw], uw = "contain" === Pw.fit ? Math.min(Uw / ww, Fw / Dw) : Math.max(Uw / ww, Fw / Dw);
          Kw = ww * uw, tw = Dw * uw, ow = (Uw - Kw) / 2, Lw = (Fw - tw) / 2
        }
        ww.save();
        const gw = Dw % 180 === 0 ? 1 : Kw / tw;
        ww.translate(Uw / 2, Fw / 2), uw && ww.scale(-1, 1), ww.rotate(Dw * Math.PI / 180), ww.scale(1 / gw, gw), ww.translate(-Uw / 2, -Fw / 2), ww.drawImage(this.toCanvasImageSource(), Qw, hw, Ew, Zw, ow, Lw, Kw, tw), ww.restore()
      }
      _unmapSourceRegion(ww, Pw, Uw, Fw, Dw, uw) {
        if (uw) {
          ww = (Dw % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - ww - Uw
        }
        return 90 === Dw ? [ww, Pw, Uw, Fw] = [Pw, this.squarePixelHeight - ww - Uw, Fw, Uw] : 180 === Dw ? [ww, Pw] = [this.squarePixelWidth - ww - Uw, this.squarePixelHeight - Pw - Fw] : 270 === Dw && ([ww, Pw, Uw, Fw] = [this.squarePixelWidth - Pw - Fw, ww, Fw, Uw]), {
          sx: ww,
          sy: Pw,
          sWidth: Uw,
          sHeight: Fw
        }
      }
      _drawWithFitAndMipmapping(ww, Pw, Uw) {
        const Fw = ww.width,
          Dw = ww.height,
          [uw, jw] = Uw.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          pw = Uw.crop ? Uw.crop.width : uw,
          ow = Uw.crop ? Uw.crop.height : jw;
        let Lw = 0;
        2 * Fw < pw && 2 * Dw < ow && (Lw = Math.floor(Math.log2(Math.min(pw / Fw, ow / Dw))));
        const Kw = Fw * 2 ** Lw,
          tw = Dw * 2 ** Lw,
          {
            canvas: ew,
            context: Qw,
            isNew: hw
          } = Lw > 0 ? gw(Kw, tw) : {
            canvas: ww,
            context: Pw,
            isNew: Uw.targetIsFresh
          };
        Qw.imageSmoothingQuality = "high", Uw.fillBlack ? (Qw.fillStyle = "black", Qw.fillRect(0, 0, Kw, tw)) : hw || Qw.clearRect(0, 0, Kw, tw), this.drawWithFit(Qw, {
          fit: Uw.fit,
          rotation: Uw.rotation,
          flip: Uw.flip,
          crop: Uw.crop
        }), Qw.globalCompositeOperation = "copy";
        for (let Ew = Lw; Ew > 1; Ew--) {
          const ww = Fw * 2 ** Ew,
            Pw = Dw * 2 ** Ew;
          Qw.drawImage(ew, 0, 0, ww, Pw, 0, 0, ww / 2, Pw / 2)
        }
        Qw.globalCompositeOperation = "source-over", Lw > 0 && (Pw.imageSmoothingQuality = "high", Pw.globalCompositeOperation = "copy", Pw.drawImage(ew, 0, 0, 2 * Fw, 2 * Dw, 0, 0, Fw, Dw), Pw.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Fw.M)(null !== this._data), this._data instanceof Kw || this._data instanceof Uint8Array) {
          const ww = this.toVideoFrame();
          return queueMicrotask((() => ww.close())), ww
        }
        return this._data
      }
      async transform(ww) {
        if (!ww || "object" !== typeof ww) throw new TypeError("options must be an object.");
        if (void 0 !== ww.width && (!Number.isInteger(ww.width) || ww.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== ww.height && (!Number.isInteger(ww.height) || ww.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== ww.roundDimensionsTo && (!Number.isInteger(ww.roundDimensionsTo) || ww.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== ww.fit && !["fill", "contain", "cover"].includes(ww.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== ww.width && void 0 !== ww.height && void 0 === ww.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== ww.rotate && ![0, 90, 180, 270].includes(ww.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== ww.flip && "boolean" !== typeof ww.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== ww.crop && aw(ww.crop, "options."), void 0 !== ww.alpha && !["keep", "discard"].includes(ww.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: Pw,
          flip: Uw
        } = (0, Fw.hb)(this.rotation, this.flip, ww.rotate ?? 0, ww.flip ?? !1), [Dw, uw] = Pw % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let jw = ww.crop;
        jw && (jw = sw(jw, Dw, uw));
        const pw = jw ? jw.width : Dw,
          ow = jw ? jw.height : uw,
          Lw = pw / ow;
        let Kw, tw;
        void 0 !== ww.width && void 0 === ww.height ? (Kw = ww.width, tw = Kw / Lw) : void 0 === ww.width && void 0 !== ww.height ? (tw = ww.height, Kw = tw * Lw) : void 0 !== ww.width && void 0 !== ww.height ? (Kw = ww.width, tw = ww.height) : (Kw = pw, tw = ow), Kw = (0, Fw.Vc)(Kw, ww.roundDimensionsTo ?? 1), tw = (0, Fw.Vc)(tw, ww.roundDimensionsTo ?? 1);
        const ew = {
          width: Kw,
          height: tw,
          fit: ww.fit ?? "fill",
          rotation: Pw,
          flip: Uw,
          crop: jw ?? {
            left: 0,
            top: 0,
            width: Dw,
            height: uw
          },
          alpha: ww.alpha ?? "keep"
        };
        for (const Qw of hw) {
          let ww = Qw(this, ew);
          if ((0, Fw.Zb)(ww) && (ww = await ww), null !== ww) return ww
        }
        const {
          canvas: Ew,
          context: Zw,
          isNew: Ww
        } = gw(ew.width, ew.height);
        return this._drawWithFitAndMipmapping(Ew, Zw, {
          fit: ew.fit,
          rotation: ew.rotation,
          flip: ew.flip,
          crop: ew.crop,
          targetIsFresh: Ww,
          fillBlack: "discard" === ew.alpha
        }), new Qw(Ew, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(ww) {
        if (![0, 90, 180, 270].includes(ww)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = ww
      }
      setFlip(ww) {
        if ("boolean" !== typeof ww) throw new TypeError("newFlip must be a boolean.");
        this.flip = ww
      }
      setTimestamp(ww) {
        if (!Number.isFinite(ww)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ww
      }
      setDuration(ww) {
        if (!Number.isFinite(ww) || ww < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = ww
      }
      setEncodeOptions(ww) {
        if (!ww || "object" !== typeof ww) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = ww
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const hw = [],
      Ew = [];
    let Zw = 0;
    const gw = (ww, Pw) => {
      for (const Fw of Ew)
        if (Fw.canvas.width === ww && Fw.canvas.height === Pw) return Fw.age = Zw++, {
          canvas: Fw.canvas,
          context: Fw.context,
          isNew: !1
        };
      let Uw;
      if ("undefined" !== typeof OffscreenCanvas) Uw = new OffscreenCanvas(ww, Pw);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        Uw = document.createElement("canvas"), Uw.width = ww, Uw.height = Pw
      }
      const Dw = Uw.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!Dw) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return Ew.length >= 3 && Ew.splice((0, Fw.H)(Ew, (ww => ww.age)), 1), Ew.push({
        canvas: Uw,
        context: Dw,
        age: Zw++
      }), {
        canvas: Uw,
        context: Dw,
        isNew: !0
      }
    };
    class Ww {
      constructor(ww) {
        if (void 0 !== ww) {
          if (!ww || "object" !== typeof ww) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const Pw = Object.keys(Fw.e);
          if (null != ww.primaries && !Pw.includes(ww.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${Pw.join(", ")}.`);
          const Uw = Object.keys(Fw.y);
          if (null != ww.transfer && !Uw.includes(ww.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Uw.join(", ")}.`);
          const Dw = Object.keys(Fw.q);
          if (null != ww.matrix && !Dw.includes(ww.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Dw.join(", ")}.`);
          if (null != ww.fullRange && "boolean" !== typeof ww.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = ww?.primaries ?? null, this.transfer = ww?.transfer ?? null, this.matrix = ww?.matrix ?? null, this.fullRange = ww?.fullRange ?? null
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
    const nw = ww => "undefined" !== typeof VideoFrame && ww instanceof VideoFrame,
      sw = (ww, Pw, Uw) => {
        const Dw = Math.min(ww.left, Pw),
          uw = Math.min(ww.top, Uw),
          jw = Math.min(ww.width, Pw - Dw),
          pw = Math.min(ww.height, Uw - uw);
        return (0, Fw.M)(jw >= 0), (0, Fw.M)(pw >= 0), {
          left: Dw,
          top: uw,
          width: jw,
          height: pw
        }
      },
      aw = (ww, Pw) => {
        if (!ww || "object" !== typeof ww) throw new TypeError(Pw + "crop, when provided, must be an object.");
        if (!Number.isInteger(ww.left) || ww.left < 0) throw new TypeError(Pw + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(ww.top) || ww.top < 0) throw new TypeError(Pw + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(ww.width) || ww.width < 0) throw new TypeError(Pw + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(ww.height) || ww.height < 0) throw new TypeError(Pw + "crop.height must be a non-negative integer.")
      },
      Aw = ww => {
        if (!ww || "object" !== typeof ww) throw new TypeError("options must be an object.");
        if (void 0 !== ww.colorSpace && !["display-p3", "srgb"].includes(ww.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== ww.format && "string" !== typeof ww.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== ww.layout) {
          if (!Array.isArray(ww.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const Pw of ww.layout) {
            if (!Pw || "object" !== typeof Pw) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(Pw.offset) || Pw.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(Pw.stride) || Pw.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== ww.rect) {
          if (!ww.rect || "object" !== typeof ww.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== ww.rect.x && (!Number.isInteger(ww.rect.x) || ww.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== ww.rect.y && (!Number.isInteger(ww.rect.y) || ww.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== ww.rect.width && (!Number.isInteger(ww.rect.width) || ww.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== ww.rect.height && (!Number.isInteger(ww.rect.height) || ww.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      lw = (ww, Pw, Uw) => {
        const Fw = dw(ww),
          Dw = [];
        let uw = 0;
        for (const jw of Fw) {
          const ww = Math.ceil(Pw / jw.widthDivisor),
            Fw = Math.ceil(Uw / jw.heightDivisor),
            pw = ww * jw.sampleBytes,
            ow = pw * Fw;
          Dw.push({
            offset: uw,
            stride: pw
          }), uw += ow
        }
        return Dw
      },
      dw = ww => {
        const Pw = (ww, Pw, Uw, Fw, Dw) => {
          const uw = [{
            sampleBytes: ww,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: Pw,
            widthDivisor: Uw,
            heightDivisor: Fw
          }, {
            sampleBytes: Pw,
            widthDivisor: Uw,
            heightDivisor: Fw
          }];
          return Dw && uw.push({
            sampleBytes: ww,
            widthDivisor: 1,
            heightDivisor: 1
          }), uw
        };
        switch (ww) {
          case "I420":
            return Pw(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return Pw(2, 2, 2, 2, !1);
          case "I420A":
            return Pw(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return Pw(2, 2, 2, 2, !0);
          case "I422":
            return Pw(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return Pw(2, 2, 2, 1, !1);
          case "I422A":
            return Pw(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return Pw(2, 2, 2, 1, !0);
          case "I444":
            return Pw(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return Pw(2, 2, 1, 1, !1);
          case "I444A":
            return Pw(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return Pw(2, 2, 1, 1, !0);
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
            (0, Fw.K)(ww), (0, Fw.M)(!1)
        }
      },
      Hw = (ww, Pw) => {
        const Uw = {
            left: 0,
            top: 0,
            width: ww.codedWidth,
            height: ww.codedHeight
          },
          Fw = Pw.rect,
          Dw = qw(Uw, Fw, ww.codedWidth, ww.codedHeight, ww.format),
          uw = Pw.layout;
        let jw;
        if (Pw.format && Pw.format !== ww.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Pw.format)) throw new Error("NotSupportedError: Invalid destination format.");
          jw = Pw.format
        } else jw = ww.format;
        return mw(Dw, jw, uw)
      },
      qw = (ww, Pw, Uw, Fw, Dw) => {
        const uw = {
          ...ww
        };
        if (void 0 !== Pw) {
          if (0 === Pw.width || 0 === Pw.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((Pw.x || 0) + (Pw.width || 0) > Uw) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((Pw.y || 0) + (Pw.height || 0) > Fw) throw new TypeError("visibleRect exceeds codedHeight.");
          uw.x = Pw.x || 0, uw.y = Pw.y || 0, uw.width = Pw.width || 0, uw.height = Pw.height || 0
        }
        if (!Mw(Dw, uw)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return uw
      },
      Mw = (ww, Pw) => {
        if (null === ww) return !0;
        const Uw = dw(ww);
        for (let Fw = 0; Fw < Uw.length; Fw++) {
          const ww = Uw[Fw],
            Dw = ww.widthDivisor,
            uw = ww.heightDivisor;
          if ((Pw.x || 0) % Dw !== 0) return !1;
          if ((Pw.y || 0) % uw !== 0) return !1
        }
        return !0
      },
      mw = (ww, Pw, Uw) => {
        const Fw = dw(Pw),
          Dw = Fw.length;
        if (void 0 !== Uw && Uw.length !== Dw) throw new TypeError(`Layout must have ${Dw} planes.`);
        let uw = 0;
        const jw = [],
          pw = [];
        for (let ow = 0; ow < Dw; ow++) {
          const Pw = Fw[ow],
            Dw = Pw.sampleBytes,
            Lw = Pw.widthDivisor,
            Kw = Pw.heightDivisor,
            tw = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (tw.sourceTop = Math.ceil(Math.trunc(ww.y || 0) / Kw), tw.sourceHeight = Math.ceil(Math.trunc(ww.height || 0) / Kw), tw.sourceLeftBytes = Math.floor(Math.trunc(ww.x || 0) / Lw) * Dw, tw.sourceWidthBytes = Math.floor(Math.trunc(ww.width || 0) / Lw) * Dw, void 0 !== Uw) {
            const ww = Uw[ow];
            if (ww.stride < tw.sourceWidthBytes) throw new TypeError(`Stride for plane ${ow} is too small.`);
            tw.destinationOffset = ww.offset, tw.destinationStride = ww.stride
          } else tw.destinationOffset = uw, tw.destinationStride = tw.sourceWidthBytes;
          const ew = tw.destinationStride * tw.sourceHeight + tw.destinationOffset;
          if (ew > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          pw.push(ew), uw = Math.max(uw, ew);
          for (let ww = 0; ww < ow; ww++) {
            const Pw = jw[ww];
            if (!(pw[ow] <= Pw.destinationOffset || pw[ww] <= tw.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          jw.push(tw)
        }
        return {
          allocationSize: uw,
          computedLayouts: jw
        }
      },
      fw = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Bw {
      constructor() {
        this._referenceCount = 0
      }
    }
    class zw {
      get microsecondTimestamp() {
        return Math.trunc(Fw.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Fw.u * this.duration)
      }
      constructor(ww) {
        if (this._closed = !1, xw(ww)) {
          if (null === ww.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = ww, this.format = ww.format, this.sampleRate = ww.sampleRate, this.numberOfFrames = ww.numberOfFrames, this.numberOfChannels = ww.numberOfChannels, this.timestamp = ww.timestamp / 1e6, this.duration = ww.numberOfFrames / ww.sampleRate
        } else if (ww instanceof Bw) {
          if (this._data = ww, ww._referenceCount++, this.format = ww.getFormat(), !fw.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = ww.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = ww.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = ww.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = ww.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!ww || "object" !== typeof ww) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!fw.has(ww.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(ww.sampleRate) || ww.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(ww.numberOfChannels) || 0 === ww.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(ww?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const Pw = ww.data.byteLength / (Yw(ww.format) * ww.numberOfChannels);
          if (!Number.isInteger(Pw)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let Uw;
          if (this.format = ww.format, this.sampleRate = ww.sampleRate, this.numberOfFrames = Pw, this.numberOfChannels = ww.numberOfChannels, this.timestamp = ww.timestamp, this.duration = Pw / ww.sampleRate, ww.data instanceof ArrayBuffer) Uw = new Uint8Array(ww.data);
          else {
            if (!ArrayBuffer.isView(ww.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            Uw = new Uint8Array(ww.data.buffer, ww.data.byteOffset, ww.data.byteLength)
          }
          const Fw = this.numberOfFrames * this.numberOfChannels * Yw(this.format);
          if (Uw.byteLength < Fw) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = Uw
        }
        Lw?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(ww) {
        if (!ww || "object" !== typeof ww) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ww.planeIndex) || ww.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ww.format && !fw.has(ww.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ww.frameOffset && (!Number.isInteger(ww.frameOffset) || ww.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ww.frameCount && (!Number.isInteger(ww.frameCount) || ww.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Pw = ww.format ?? this.format,
          Uw = ww.frameOffset ?? 0;
        if (Uw >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const Fw = void 0 !== ww.frameCount ? ww.frameCount : this.numberOfFrames - Uw;
        if (Fw > this.numberOfFrames - Uw) throw new RangeError("frameCount out of range");
        const Dw = Yw(Pw),
          uw = Sw(Pw);
        if (uw && ww.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!uw && 0 !== ww.planeIndex) throw new RangeError("planeIndex out of range");
        return (uw ? Fw : Fw * this.numberOfChannels) * Dw
      }
      copyTo(ww, Pw) {
        if (!(0, Fw.Fb)(ww)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!Pw || "object" !== typeof Pw) throw new TypeError("options must be an object.");
        if (!Number.isInteger(Pw.planeIndex) || Pw.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== Pw.format && !fw.has(Pw.format)) throw new TypeError("Invalid format.");
        if (void 0 !== Pw.frameOffset && (!Number.isInteger(Pw.frameOffset) || Pw.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== Pw.frameCount && (!Number.isInteger(Pw.frameCount) || Pw.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: Uw,
          frameCount: Dw,
          frameOffset: uw
        } = Pw;
        let {
          planeIndex: jw
        } = Pw, pw = this.format;
        const ow = Uw ?? this.format;
        if (!ow) throw new Error("Destination format not determined");
        const Lw = this.numberOfFrames,
          Kw = this.numberOfChannels,
          tw = uw ?? 0;
        if (tw >= Lw) throw new RangeError("frameOffset out of range");
        const ew = void 0 !== Dw ? Dw : Lw - tw;
        if (ew > Lw - tw) throw new RangeError("frameCount out of range");
        const Qw = Yw(ow),
          hw = Sw(ow);
        if (hw && jw >= Kw) throw new RangeError("planeIndex out of range");
        if (!hw && 0 !== jw) throw new RangeError("planeIndex out of range");
        const Ew = (hw ? ew : ew * Kw) * Qw;
        if (ww.byteLength < Ew) throw new RangeError("Destination buffer is too small");
        const Zw = (0, Fw.wd)(ww),
          gw = kw(ow);
        if (xw(this._data)) {
          if ((0, Fw.dc)() && Kw > 2 && ow !== pw) return void vw(this._data, Zw, pw, ow, Kw, jw, tw, ew);
          try {
            return void this._data.copyTo(ww, {
              planeIndex: jw,
              frameOffset: tw,
              frameCount: ew,
              format: ow
            })
          } catch (lw) {
            if ("f32-planar" === ow) throw lw;
            pw = "f32-planar"
          }
        }
        const Ww = iw(pw),
          nw = Yw(pw),
          sw = Sw(pw);
        let aw;
        if (this._data instanceof Bw) {
          const ww = ww => {
            const Pw = this._data.getDataPlane(ww);
            if (!(Pw instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const Uw = Lw * nw * (sw ? 1 : Kw);
            if (Pw.byteLength !== Uw) throw new TypeError(`Data plane ${ww} has invalid size. Expected exactly ${Uw} bytes, got ${Pw.byteLength} bytes.`);
            return Pw
          };
          if (sw)
            if (hw) aw = ww(jw), jw = 0;
            else {
              aw = new Uint8Array(Lw * nw * Kw);
              for (let Pw = 0; Pw < Kw; Pw++) {
                const Uw = ww(Pw);
                aw.set(Uw, Pw * Lw * nw)
              }
            }
          else aw = ww(0)
        } else if (this._data instanceof Uint8Array) aw = this._data;
        else if ((0, Fw.M)("f32-planar" === pw), hw) aw = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: jw
        })), this._data.copyTo(aw, {
          format: "f32-planar",
          planeIndex: jw
        }), jw = 0;
        else {
          aw = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Kw);
          for (let ww = 0; ww < Kw; ww++) this._data.copyTo(aw.subarray(ww * Lw * nw, (ww + 1) * Lw * nw), {
            format: "f32-planar",
            planeIndex: ww
          })
        }
        const Aw = (0, Fw.wd)(aw);
        for (let Fw = 0; Fw < ew; Fw++)
          if (hw) {
            let ww;
            ww = sw ? (jw * Lw + (Fw + tw)) * nw : ((Fw + tw) * Kw + jw) * nw;
            gw(Zw, Fw * Qw, Ww(Aw, ww))
          } else
            for (let ww = 0; ww < Kw; ww++) {
              let Pw;
              Pw = sw ? (ww * Lw + (Fw + tw)) * nw : ((Fw + tw) * Kw + ww) * nw;
              gw(Zw, (Fw * Kw + ww) * Qw, Ww(Aw, Pw))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Bw) {
          const ww = new zw(this._data);
          return ww.setTimestamp(this.timestamp), ww
        }
        if (xw(this._data)) {
          const ww = new zw(this._data.clone());
          return ww.setTimestamp(this.timestamp), ww
        }
        return new zw({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(ww) || ww < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(Pw) || Pw < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (ww > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (Pw > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (Pw < ww) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Uw = Pw - ww,
          Fw = Yw(this.format);
        let Dw;
        if (Sw(this.format)) {
          const Pw = Uw * Fw;
          if (Dw = new Uint8Array(Pw * this.numberOfChannels), Uw > 0)
            for (let Fw = 0; Fw < this.numberOfChannels; Fw++) this.copyTo(Dw.subarray(Fw * Pw, (Fw + 1) * Pw), {
              planeIndex: Fw,
              format: this.format,
              frameOffset: ww,
              frameCount: Uw
            })
        } else Dw = new Uint8Array(Uw * this.numberOfChannels * Fw), Uw > 0 && this.copyTo(Dw, {
          planeIndex: 0,
          format: this.format,
          frameOffset: ww,
          frameCount: Uw
        });
        return new zw({
          data: Dw,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + ww / this.sampleRate
        })
      }
      close() {
        this._closed || (Lw?.unregister(this), this._data instanceof Bw ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : xw(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Bw ? this._createAudioDataFromData() : xw(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (Sw(this.format)) {
          const ww = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            Pw = new ArrayBuffer(ww * this.numberOfChannels);
          for (let Uw = 0; Uw < this.numberOfChannels; Uw++) this.copyTo(new Uint8Array(Pw, Uw * ww, ww), {
            planeIndex: Uw,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: Pw
          })
        } {
          const ww = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(ww, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: ww
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const ww = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          Pw = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let Uw = 0; Uw < this.numberOfChannels; Uw++) this.copyTo(Pw, {
          planeIndex: Uw,
          format: "f32-planar"
        }), ww.copyToChannel(Pw, Uw);
        return ww
      }
      setTimestamp(ww) {
        if (!Number.isFinite(ww)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ww
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(ww, Pw) {
        if (!(ww instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Uw = ww.numberOfChannels,
          Fw = ww.sampleRate,
          Dw = ww.length,
          uw = Math.floor(24e4 / Uw);
        let jw = 0,
          pw = Dw;
        for (; pw > 0;) {
          const Dw = Math.min(uw, pw),
            ow = new Float32Array(Uw * Dw);
          for (let Pw = 0; Pw < Uw; Pw++) ww.copyFromChannel(ow.subarray(Pw * Dw, (Pw + 1) * Dw), Pw, jw);
          yield new zw({
            format: "f32-planar",
            sampleRate: Fw,
            numberOfFrames: Dw,
            numberOfChannels: Uw,
            timestamp: Pw + jw / Fw,
            data: ow
          }), jw += Dw, pw -= Dw
        }
      }
      static fromAudioBuffer(ww, Pw) {
        if (!(ww instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Uw = ww.numberOfChannels,
          Fw = ww.sampleRate,
          Dw = ww.length,
          uw = Math.floor(24e4 / Uw);
        let jw = 0,
          pw = Dw;
        const ow = [];
        for (; pw > 0;) {
          const Dw = Math.min(uw, pw),
            Lw = new Float32Array(Uw * Dw);
          for (let Pw = 0; Pw < Uw; Pw++) ww.copyFromChannel(Lw.subarray(Pw * Dw, (Pw + 1) * Dw), Pw, jw);
          const Kw = new zw({
            format: "f32-planar",
            sampleRate: Fw,
            numberOfFrames: Dw,
            numberOfChannels: Uw,
            timestamp: Pw + jw / Fw,
            data: Lw
          });
          ow.push(Kw), jw += Dw, pw -= Dw
        }
        return ow
      }
    }
    const Yw = ww => {
        switch (ww) {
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
      Sw = ww => {
        switch (ww) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      iw = ww => {
        switch (ww) {
          case "u8":
          case "u8-planar":
            return (ww, Pw) => (ww.getUint8(Pw) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (ww, Pw) => ww.getInt16(Pw, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (ww, Pw) => ww.getInt32(Pw, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (ww, Pw) => ww.getFloat32(Pw, !0)
        }
      },
      kw = ww => {
        switch (ww) {
          case "u8":
          case "u8-planar":
            return (ww, Pw, Uw) => ww.setUint8(Pw, (0, Fw.$)(Math.round(128 * Uw) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (ww, Pw, Uw) => ww.setInt16(Pw, (0, Fw.$)(Math.round(32768 * Uw), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (ww, Pw, Uw) => ww.setInt32(Pw, (0, Fw.$)(Math.round(2147483648 * Uw), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (ww, Pw, Uw) => ww.setFloat32(Pw, Uw, !0)
        }
      },
      xw = ww => "undefined" !== typeof AudioData && ww instanceof AudioData,
      Gw = ww => {
        switch (ww) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return ww
        }
      },
      vw = (ww, Pw, Uw, Dw, uw, jw, pw, ow) => {
        const Lw = iw(Uw),
          Kw = kw(Dw),
          tw = Yw(Uw),
          ew = Yw(Dw),
          Qw = Sw(Uw);
        if (Sw(Dw))
          if (Qw) {
            const Dw = new ArrayBuffer(ow * tw),
              uw = (0, Fw.wd)(Dw);
            ww.copyTo(Dw, {
              planeIndex: jw,
              frameOffset: pw,
              frameCount: ow,
              format: Uw
            });
            for (let ww = 0; ww < ow; ww++) {
              Kw(Pw, ww * ew, Lw(uw, ww * tw))
            }
          } else {
            const Dw = new ArrayBuffer(ow * uw * tw),
              Qw = (0, Fw.wd)(Dw);
            ww.copyTo(Dw, {
              planeIndex: 0,
              frameOffset: pw,
              frameCount: ow,
              format: Uw
            });
            for (let ww = 0; ww < ow; ww++) {
              Kw(Pw, ww * ew, Lw(Qw, (ww * uw + jw) * tw))
            }
          }
        else if (Qw) {
          const Dw = new ArrayBuffer(ow * tw),
            jw = (0, Fw.wd)(Dw);
          for (let Fw = 0; Fw < uw; Fw++) {
            ww.copyTo(Dw, {
              planeIndex: Fw,
              frameOffset: pw,
              frameCount: ow,
              format: Uw
            });
            for (let ww = 0; ww < ow; ww++) {
              Kw(Pw, (ww * uw + Fw) * ew, Lw(jw, ww * tw))
            }
          }
        } else {
          const Dw = new ArrayBuffer(ow * uw * tw),
            jw = (0, Fw.wd)(Dw);
          ww.copyTo(Dw, {
            planeIndex: 0,
            frameOffset: pw,
            frameCount: ow,
            format: Uw
          });
          for (let ww = 0; ww < ow; ww++)
            for (let Uw = 0; Uw < uw; Uw++) {
              const Fw = ww * uw + Uw;
              Kw(Pw, Fw * ew, Lw(jw, Fw * tw))
            }
        }
      },
      Cw = (ww, Pw) => {
        const Uw = ww.allocationSize({
            format: Pw,
            planeIndex: 0
          }),
          Fw = new ArrayBuffer(Uw);
        return ww.copyTo(Fw, {
          format: Pw,
          planeIndex: 0
        }), new zw({
          data: Fw,
          format: Pw,
          numberOfChannels: ww.numberOfChannels,
          sampleRate: ww.sampleRate,
          timestamp: ww.timestamp,
          duration: ww.duration
        })
      }
  },
  42548: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      c: () => Lw,
      d: () => uw,
      f: () => ow
    });
    const Fw = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      Dw = /^WEBVTT(.|\n)*?\n{2}/,
      uw = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class jw {
      constructor(ww) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = ww
      }
      parse(ww) {
        let Pw;
        if (ww = ww.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Fw.lastIndex = 0, !this.preambleText) {
          if (!Dw.test(ww)) throw new Error("WebVTT preamble incorrect.");
          Pw = Fw.exec(ww);
          const Uw = ww.slice(0, Pw?.index ?? ww.length).trimEnd();
          if (!Uw) throw new Error("No WebVTT preamble provided.");
          this.preambleText = Uw, Pw && (ww = ww.slice(Pw.index), Fw.lastIndex = 0)
        }
        for (; Pw = Fw.exec(ww);) {
          const Uw = ww.slice(0, Pw.index),
            Dw = Pw[1],
            uw = Pw.index + Pw[0].length,
            jw = ww.indexOf("\n", uw) + 1,
            pw = ww.slice(uw, jw).trim();
          let Lw = ww.indexOf("\n\n", uw); - 1 === Lw && (Lw = ww.length);
          const Kw = ow(Pw[2]),
            tw = ow(Pw[3]) - Kw,
            ew = ww.slice(jw, Lw).trim();
          ww = ww.slice(Lw).trimStart(), Fw.lastIndex = 0;
          const Qw = {
              timestamp: Kw / 1e3,
              duration: tw / 1e3,
              text: ew,
              identifier: Dw,
              settings: pw,
              notes: Uw
            },
            hw = {};
          this.preambleEmitted || (hw.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(Qw, hw)
        }
      }
    }
    const pw = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      ow = ww => {
        const Pw = pw.exec(ww);
        if (!Pw) throw new Error("Expected match.");
        return 36e5 * Number(Pw[1] || "0") + 6e4 * Number(Pw[2]) + 1e3 * Number(Pw[3]) + Number(Pw[4])
      },
      Lw = ww => {
        const Pw = Math.floor(ww / 36e5),
          Uw = Math.floor(ww % 36e5 / 6e4),
          Fw = Math.floor(ww % 6e4 / 1e3),
          Dw = ww % 1e3;
        return Pw.toString().padStart(2, "0") + ":" + Uw.toString().padStart(2, "0") + ":" + Fw.toString().padStart(2, "0") + "." + Dw.toString().padStart(3, "0")
      }
  },
  42557: (ww, Pw, Uw) => {
    var Fw;
    Uw.d(Pw, {
      b: () => Lw,
      f: () => Kw,
      i: () => ew,
      k: () => jw
    });
    var Dw = Uw(42564),
      uw = Uw(42509);
    "undefined" !== typeof(Fw || (Fw = Uw.t(Dw, 2))) && (Fw || (Fw = Uw.t(Dw, 2)));
    class jw extends uw.l {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(ww) {
        !1 !== this._monotonicity && (this._monotonicity = ww)
      }
      _dispatchWrite(ww, Pw) {
        this.onwrite?.(ww, Pw), this._emit("write", {
          start: ww,
          end: Pw
        })
      }
      slice(ww) {
        if (!Number.isInteger(ww) || ww < 0) throw new TypeError("offset must be a non-negative integer.");
        return new tw(this, ww)
      }
    }
    const pw = 65536,
      ow = 2 ** 32;
    class Lw extends jw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !ww || "object" !== typeof ww) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== ww.onFinalize && "function" !== typeof ww.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = ww, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(pw, {
            maxByteLength: ow
          })
        } catch {
          this._buffer = new ArrayBuffer(pw), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(pw);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(ww) {
        let Pw = this._buffer.byteLength;
        for (; Pw < ww;) Pw *= 2;
        if (Pw !== this._buffer.byteLength) {
          if (Pw > ow) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(Pw);
          else {
            const ww = new ArrayBuffer(Pw),
              Uw = new Uint8Array(ww);
            Uw.set(this._bytes, 0), this._buffer = ww, this._bytes = Uw
          }
        }
      }
      _start() {}
      _write(ww, Pw) {
        this._ensureSize(Pw + ww.byteLength), this._bytes.set(ww, Pw), this._maxPos = Math.max(this._maxPos, Pw + ww.byteLength), this._dispatchWrite(Pw, Pw + ww.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(ww, Pw) {
        return this._bytes.slice(ww, Pw)
      }
    }
    class Kw extends jw {
      _start() {}
      _write(ww, Pw) {
        this._dispatchWrite(Pw, Pw + ww.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class tw extends jw {
      constructor(ww, Pw) {
        super(), this._baseTarget = ww, this._offset = Pw
      }
      _start() {}
      _write(ww, Pw) {
        this._baseTarget._write(ww, this._offset + Pw), this._dispatchWrite(Pw, Pw + ww.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(ww) {
        super._setMonotonicity(ww), this._baseTarget._setMonotonicity(ww)
      }
    }
    class ew {
      constructor(ww, Pw) {
        if (this.rootPath = ww, this.getTarget = Pw, "string" !== typeof ww) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof Pw) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42543: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Fw
    });
    const Fw = "Mediabunny v1.61.3"
  },
  42551: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    var Fw = Uw(42509);
    class Dw {
      constructor(ww, Pw) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, ww._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = ww, ww._setMonotonicity(Pw), ww._writerAcquired = !0
      }
      start() {
        (0, Fw.M)(!this.started), this.target._start(), this.started = !0
      }
      write(ww) {
        (0, Fw.M)(this.started && !this.finalized), this.maybeTrackWrites(ww), this.target._write(ww, this.pos), this.pos += ww.byteLength
      }
      seek(ww) {
        this.pos = ww
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, Fw.M)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, Fw.M)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(ww) {
        if (!this.trackedWrites) return;
        let Pw = this.getPos();
        if (Pw < this.trackedStart) {
          if (Pw + ww.byteLength <= this.trackedStart) return;
          ww = ww.subarray(this.trackedStart - Pw), Pw = 0
        }
        const Uw = Pw + ww.byteLength - this.trackedStart;
        let Fw = this.trackedWrites.byteLength;
        for (; Fw < Uw;) Fw *= 2;
        if (Fw !== this.trackedWrites.byteLength) {
          const ww = new Uint8Array(Fw);
          ww.set(this.trackedWrites, 0), this.trackedWrites = ww
        }
        this.trackedWrites.set(ww, Pw - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, Pw + ww.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const ww = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, ww
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);