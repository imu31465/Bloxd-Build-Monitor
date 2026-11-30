/*! For license information please see qj933q.241.bd3f599f.chunk.js.LICENSE.txt */
export const id = 241;
export const ids = [241];
export const modules = {
  41821: (ss, Qs, fs) => {
    function Ts() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function ws(ss) {
      return ss instanceof Uint8Array && (!Ts() || !Buffer.isBuffer(ss))
    }

    function Ds(ss) {
      return ss instanceof ArrayBuffer
    }

    function Ks(ss) {
      return !!Ts() && Buffer.isBuffer(ss)
    }
    var ls = fs(41823).d,
      Fs = fs(41832).e,
      vs = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Qs.b = function(ss) {
      if (!ws(ss) && !Ds(ss) && !Ks(ss)) throw new TypeError(vs);
      var Qs = !1,
        fs = !1;
      ws(ss) ? Qs = !0 : Ds(ss) && (fs = !0, ss = new Uint8Array(ss));
      var Ts, ls, Us, Hs = new Fs(ss),
        as = Hs.maxCompressedLength();
      if (Qs ? (Ts = new Uint8Array(as), Us = Hs.compressToBuffer(Ts)) : fs ? (Ts = new ArrayBuffer(as), ls = new Uint8Array(Ts), Us = Hs.compressToBuffer(ls)) : (Ts = Buffer.alloc(as), Us = Hs.compressToBuffer(Ts)), !Ts.slice) {
        var Bs = new Uint8Array(Array.prototype.slice.call(Ts, 0, Us));
        if (Qs) return Bs;
        if (fs) return Bs.buffer;
        throw new Error("Not implemented")
      }
      return Ts.slice(0, Us)
    }
  },
  41832: (ss, Qs) => {
    var fs = new Array(15);

    function Ts(ss, Qs) {
      return 506832829 * ss >>> Qs
    }

    function ws(ss, Qs) {
      return ss[Qs] + (ss[Qs + 1] << 8) + (ss[Qs + 2] << 16) + (ss[Qs + 3] << 24)
    }

    function Ds(ss, Qs, fs) {
      return ss[Qs] === ss[fs] && ss[Qs + 1] === ss[fs + 1] && ss[Qs + 2] === ss[fs + 2] && ss[Qs + 3] === ss[fs + 3]
    }

    function Ks(ss, Qs, fs, Ts, ws) {
      return fs <= 60 ? (Ts[ws] = fs - 1 << 2, ws += 1) : fs < 256 ? (Ts[ws] = 240, Ts[ws + 1] = fs - 1, ws += 2) : (Ts[ws] = 244, Ts[ws + 1] = fs - 1 & 255, Ts[ws + 2] = fs - 1 >>> 8, ws += 3),
        function(ss, Qs, fs, Ts, ws) {
          var Ds;
          for (Ds = 0; Ds < ws; Ds++) fs[Ts + Ds] = ss[Qs + Ds]
        }(ss, Qs, Ts, ws, fs), ws + fs
    }

    function ls(ss, Qs, fs, Ts) {
      return Ts < 12 && fs < 2048 ? (ss[Qs] = 1 + (Ts - 4 << 2) + (fs >>> 8 << 5), ss[Qs + 1] = 255 & fs, Qs + 2) : (ss[Qs] = 2 + (Ts - 1 << 2), ss[Qs + 1] = 255 & fs, ss[Qs + 2] = fs >>> 8, Qs + 3)
    }

    function Fs(ss, Qs, fs, Ts) {
      for (; Ts >= 68;) Qs = ls(ss, Qs, fs, 64), Ts -= 64;
      return Ts > 64 && (Qs = ls(ss, Qs, fs, 60), Ts -= 60), ls(ss, Qs, fs, Ts)
    }

    function vs(ss, Qs, ls, vs, Us) {
      for (var Hs = 1; 1 << Hs <= ls && Hs <= 14;) Hs += 1;
      var as = 32 - (Hs -= 1);
      "undefined" === typeof fs[Hs] && (fs[Hs] = new Uint16Array(1 << Hs));
      var Bs, Os = fs[Hs];
      for (Bs = 0; Bs < Os.length; Bs++) Os[Bs] = 0;
      var As, Ms, ys, es, ns, Ns, cs, Gs, Cs, ks, hs = Qs + ls,
        Zs = Qs,
        Ls = Qs,
        ds = !0;
      if (ls >= 15)
        for (As = hs - 15, ys = Ts(ws(ss, Qs += 1), as); ds;) {
          Ns = 32, es = Qs;
          do {
            if (Ms = ys, cs = Ns >>> 5, Ns += 1, es = (Qs = es) + cs, Qs > As) {
              ds = !1;
              break
            }
            ys = Ts(ws(ss, es), as), ns = Zs + Os[Ms], Os[Ms] = Qs - Zs
          } while (!Ds(ss, Qs, ns));
          if (!ds) break;
          Us = Ks(ss, Ls, Qs - Ls, vs, Us);
          do {
            for (Gs = Qs, Cs = 4; Qs + Cs < hs && ss[Qs + Cs] === ss[ns + Cs];) Cs += 1;
            if (Qs += Cs, Us = Fs(vs, Us, Gs - ns, Cs), Ls = Qs, Qs >= As) {
              ds = !1;
              break
            }
            Os[Ts(ws(ss, Qs - 1), as)] = Qs - 1 - Zs, ns = Zs + Os[ks = Ts(ws(ss, Qs), as)], Os[ks] = Qs - Zs
          } while (Ds(ss, Qs, ns));
          if (!ds) break;
          ys = Ts(ws(ss, Qs += 1), as)
        }
      return Ls < hs && (Us = Ks(ss, Ls, hs - Ls, vs, Us)), Us
    }

    function Us(ss) {
      this.array = ss
    }
    Us.prototype.maxCompressedLength = function() {
      var ss = this.array.length;
      return 32 + ss + Math.floor(ss / 6)
    }, Us.prototype.compressToBuffer = function(ss) {
      var Qs, fs = this.array,
        Ts = fs.length,
        ws = 0,
        Ds = 0;
      for (Ds = function(ss, Qs, fs) {
          do {
            Qs[fs] = 127 & ss, (ss >>>= 7) > 0 && (Qs[fs] += 128), fs += 1
          } while (ss > 0);
          return fs
        }(Ts, ss, Ds); ws < Ts;) Ds = vs(fs, ws, Qs = Math.min(Ts - ws, 65536), ss, Ds), ws += Qs;
      return Ds
    }, Qs.e = Us
  },
  41823: (ss, Qs) => {
    var fs = [0, 255, 65535, 16777215, 4294967295];

    function Ts(ss, Qs, fs, Ts, ws) {
      var Ds;
      for (Ds = 0; Ds < ws; Ds++) fs[Ts + Ds] = ss[Qs + Ds]
    }

    function ws(ss, Qs, fs, Ts) {
      var ws;
      for (ws = 0; ws < Ts; ws++) ss[Qs + ws] = ss[Qs - fs + ws]
    }

    function Ds(ss) {
      this.array = ss, this.pos = 0
    }
    Ds.prototype.readUncompressedLength = function() {
      for (var ss, Qs, fs = 0, Ts = 0; Ts < 32 && this.pos < this.array.length;) {
        if (ss = this.array[this.pos], this.pos += 1, (Qs = 127 & ss) << Ts >>> Ts !== Qs) return -1;
        if (fs |= Qs << Ts, ss < 128) return fs;
        Ts += 7
      }
      return -1
    }, Ds.prototype.uncompressToBuffer = function(ss) {
      for (var Qs, Ds, Ks, ls, Fs = this.array, vs = Fs.length, Us = this.pos, Hs = 0; Us < Fs.length;)
        if (Qs = Fs[Us], Us += 1, 0 === (3 & Qs)) {
          if ((Ds = 1 + (Qs >>> 2)) > 60) {
            if (Us + 3 >= vs) return !1;
            Ks = Ds - 60, Ds = 1 + ((Ds = Fs[Us] + (Fs[Us + 1] << 8) + (Fs[Us + 2] << 16) + (Fs[Us + 3] << 24)) & fs[Ks]), Us += Ks
          }
          if (Us + Ds > vs) return !1;
          Ts(Fs, Us, ss, Hs, Ds), Us += Ds, Hs += Ds
        } else {
          switch (3 & Qs) {
            case 1:
              Ds = 4 + (Qs >>> 2 & 7), ls = Fs[Us] + (Qs >>> 5 << 8), Us += 1;
              break;
            case 2:
              if (Us + 1 >= vs) return !1;
              Ds = 1 + (Qs >>> 2), ls = Fs[Us] + (Fs[Us + 1] << 8), Us += 2;
              break;
            case 3:
              if (Us + 3 >= vs) return !1;
              Ds = 1 + (Qs >>> 2), ls = Fs[Us] + (Fs[Us + 1] << 8) + (Fs[Us + 2] << 16) + (Fs[Us + 3] << 24), Us += 4
          }
          if (0 === ls || ls > Hs) return !1;
          ws(ss, Hs, ls, Ds), Hs += Ds
        } return !0
    }, Qs.d = Ds
  },
  37890: ss => {
    ss.exports = function(ss, Qs, fs, Ts) {
      var ws = self || window;
      try {
        try {
          var Ds;
          try {
            Ds = new ws.Blob([ss])
          } catch (vs) {
            (Ds = new(ws.BlobBuilder || ws.WebKitBlobBuilder || ws.MozBlobBuilder || ws.MSBlobBuilder)).append(ss), Ds = Ds.getBlob()
          }
          var Ks = ws.URL || ws.webkitURL,
            ls = Ks.createObjectURL(Ds),
            Fs = new ws[Qs](ls, fs);
          return Ks.revokeObjectURL(ls), Fs
        } catch (vs) {
          return new ws[Qs]("data:application/javascript,".concat(encodeURIComponent(ss)), fs)
        }
      } catch (vs) {
        if (!Ts) throw Error("Inline worker is not supported");
        return new ws[Qs](Ts, fs)
      }
    }
  },
  41968: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      i: () => ws,
      l: () => vs,
      p: () => Bs,
      r: () => Ks,
      s: () => Os
    });
    var Ts = fs(41976);
    const ws = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Ds = [-1, 1, 2, 3, 4, 5, 6, 8],
      Ks = ss => {
        if (!ss || ss.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const Qs = new Ts.e(ss),
          fs = ls(Qs),
          {
            frequencyIndex: ws,
            sampleRate: Ks
          } = Fs(Qs),
          vs = Qs.readBits(4);
        let Us = null;
        vs >= 1 && vs <= 7 && (Us = Ds[vs]);
        let Hs = fs,
          as = !1,
          Bs = Ks;
        if (5 === fs || 29 === fs) as = 29 === fs, Bs = Fs(Qs).sampleRate, Hs = ls(Qs), 22 === Hs && Qs.skipBits(4);
        else
          for (; Qs.getBitsLeft() > 15;) {
            const ss = Qs.pos;
            if (695 === Qs.readBits(11)) {
              5 === ls(Qs) && Qs.readBits(1) && (Bs = Fs(Qs).sampleRate, Qs.getBitsLeft() > 11 && 1352 === Qs.readBits(11) && (as = !!Qs.readBits(1)));
              break
            }
            Qs.pos = ss + 1
          }
        return null !== Us && Us > 1 && (as = !1), {
          objectType: fs,
          coreObjectType: Hs,
          frequencyIndex: ws,
          channelConfiguration: vs,
          outputSampleRate: Bs,
          outputNumberOfChannels: as && 1 === Us ? 2 : Us
        }
      },
      ls = ss => {
        const Qs = ss.readBits(5);
        return 31 === Qs ? 32 + ss.readBits(6) : Qs
      },
      Fs = ss => {
        const Qs = ss.readBits(4);
        return 15 === Qs ? {
          frequencyIndex: Qs,
          sampleRate: ss.readBits(24)
        } : {
          frequencyIndex: Qs,
          sampleRate: Qs < ws.length ? ws[Qs] : null
        }
      },
      vs = ss => {
        const Qs = 5 === ss.objectType || 29 === ss.objectType,
          fs = 29 === ss.objectType,
          ws = Qs ? ss.outputSampleRate / 2 : ss.outputSampleRate,
          Ks = fs ? 1 : ss.outputNumberOfChannels,
          ls = Ds.indexOf(Ks);
        if (-1 === ls) throw new TypeError(`Unsupported number of channels: ${ss.outputNumberOfChannels}`);
        let Fs = 16;
        ss.objectType >= 32 && (Fs += 6), 15 === as(ws) && (Fs += 24), Qs && (Fs += 9, 15 === as(ss.outputSampleRate) && (Fs += 24));
        const vs = Math.ceil(Fs / 8),
          Bs = new Uint8Array(vs),
          Os = new Ts.e(Bs);
        return Us(Os, ss.objectType), Hs(Os, ws), Os.writeBits(4, ls), Qs && (Hs(Os, ss.outputSampleRate), Us(Os, 2)), Os.writeBits(3, 0), Bs
      },
      Us = (ss, Qs) => {
        Qs < 32 ? ss.writeBits(5, Qs) : (ss.writeBits(5, 31), ss.writeBits(6, Qs - 32))
      },
      Hs = (ss, Qs) => {
        const fs = as(Qs);
        ss.writeBits(4, fs), 15 === fs && ss.writeBits(24, Qs)
      },
      as = ss => {
        const Qs = ws.indexOf(ss);
        return -1 === Qs ? 15 : Qs
      },
      Bs = ss => {
        const Qs = new Uint8Array(7),
          fs = new Ts.e(Qs),
          {
            coreObjectType: ws,
            frequencyIndex: Ds,
            channelConfiguration: Ks
          } = ss,
          ls = ws - 1;
        return fs.writeBits(12, 4095), fs.writeBits(1, 0), fs.writeBits(2, 0), fs.writeBits(1, 1), fs.writeBits(2, ls), fs.writeBits(4, Ds), fs.writeBits(1, 0), fs.writeBits(3, Ks), fs.writeBits(1, 0), fs.writeBits(1, 0), fs.writeBits(1, 0), fs.writeBits(1, 0), fs.skipBits(13), fs.writeBits(11, 2047), fs.writeBits(2, 0), {
          header: Qs,
          bitstream: fs
        }
      },
      Os = (ss, Qs) => {
        ss.pos = 30, ss.writeBits(13, Qs)
      }
  },
  41976: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts
    });
    class Ts {
      constructor(ss) {
        this.bytes = ss, this.pos = 0
      }
      seekToByte(ss) {
        this.pos = 8 * ss
      }
      readBit() {
        const ss = Math.floor(this.pos / 8),
          Qs = this.bytes[ss] ?? 0,
          fs = 7 - (7 & this.pos),
          Ts = (Qs & 1 << fs) >> fs;
        return this.pos++, Ts
      }
      readBits(ss) {
        if (1 === ss) return this.readBit();
        let Qs = 0;
        for (let fs = 0; fs < ss; fs++) Qs <<= 1, Qs |= this.readBit();
        return Qs
      }
      writeBits(ss, Qs) {
        const fs = this.pos + ss;
        for (let Ts = this.pos; Ts < fs; Ts++) {
          const ss = Math.floor(Ts / 8);
          let ws = this.bytes[ss];
          const Ds = 7 - (7 & Ts);
          ws &= ~(1 << Ds), ws |= (Qs & 1 << fs - Ts - 1) >> fs - Ts - 1 << Ds, this.bytes[ss] = ws
        }
        this.pos = fs
      }
      copyBits(ss, Qs) {
        let fs = 0;
        for (; fs < ss - 7; fs += 8) this.writeBits(8, Qs.readBits(8));
        const Ts = ss - fs;
        Ts > 0 && this.writeBits(Ts, Qs.readBits(Ts))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const ss = this.pos / 8,
          Qs = this.bytes[ss] ?? 0;
        return this.pos += 8, Qs
      }
      skipBits(ss) {
        this.pos += ss
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const ss = new Ts(this.bytes);
        return ss.pos = this.pos, ss
      }
    }
  },
  41985: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => QQ,
      d: () => Fs,
      e: () => fQ,
      i: () => os,
      k: () => vs,
      n: () => gs,
      p: () => MQ,
      s: () => ys,
      w: () => es,
      y: () => Ss,
      z: () => cs,
      D: () => ms,
      G: () => Ps,
      L: () => Ys,
      I: () => ns,
      P: () => Ls,
      Q: () => Os,
      T: () => Zs,
      U: () => Es,
      W: () => as,
      Z: () => Bs,
      bb: () => sQ,
      cb: () => BQ,
      eb: () => wQ,
      ib: () => Rs,
      kb: () => bs,
      lb: () => Xs,
      nb: () => Ns,
      rb: () => qs
    });
    var Ts = fs(41981),
      ws = fs(41947),
      Ds = fs(41989);
    const Ks = [48e3, 44100, 32e3],
      ls = [24e3, 22050, 16e3];
    var Fs, vs, Us = fs(41976),
      Hs = fs(41994);
    ! function(ss) {
      ss[ss.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", ss[ss.SLICE_DPA = 2] = "SLICE_DPA", ss[ss.SLICE_DPB = 3] = "SLICE_DPB", ss[ss.SLICE_DPC = 4] = "SLICE_DPC", ss[ss.IDR = 5] = "IDR", ss[ss.SEI = 6] = "SEI", ss[ss.SPS = 7] = "SPS", ss[ss.PPS = 8] = "PPS", ss[ss.AUD = 9] = "AUD", ss[ss.SPS_EXT = 13] = "SPS_EXT"
    }(Fs || (Fs = {})),
    function(ss) {
      ss[ss.RASL_N = 8] = "RASL_N", ss[ss.RASL_R = 9] = "RASL_R", ss[ss.BLA_W_LP = 16] = "BLA_W_LP", ss[ss.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", ss[ss.VPS_NUT = 32] = "VPS_NUT", ss[ss.SPS_NUT = 33] = "SPS_NUT", ss[ss.PPS_NUT = 34] = "PPS_NUT", ss[ss.AUD_NUT = 35] = "AUD_NUT", ss[ss.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", ss[ss.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(vs || (vs = {}));
    const as = function*(ss) {
        let Qs = 0,
          fs = -1;
        for (; Qs < ss.length - 2;) {
          const Ts = ss.indexOf(0, Qs);
          if (-1 === Ts || Ts >= ss.length - 2) break;
          Qs = Ts;
          let ws = 0;
          Qs + 3 < ss.length && 0 === ss[Qs + 1] && 0 === ss[Qs + 2] && 1 === ss[Qs + 3] ? ws = 4 : 0 === ss[Qs + 1] && 1 === ss[Qs + 2] && (ws = 3), 0 !== ws ? (-1 !== fs && Qs > fs && (yield {
            offset: fs,
            length: Qs - fs
          }), fs = Qs + ws, Qs = fs) : Qs++
        } - 1 !== fs && fs < ss.length && (yield {
          offset: fs,
          length: ss.length - fs
        })
      },
      Bs = function*(ss, Qs) {
        let fs = 0;
        const Ts = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
        for (; fs + Qs <= ss.length;) {
          let ss;
          1 === Qs ? ss = Ts.getUint8(fs) : 2 === Qs ? ss = Ts.getUint16(fs, !1) : 3 === Qs ? ss = (0, ws.yb)(Ts, fs, !1) : ((0, ws.K)(4 === Qs), ss = Ts.getUint32(fs, !1)), fs += Qs, yield {
            offset: fs,
            length: ss
          }, fs += ss
        }
      },
      Os = ss => 31 & ss,
      As = ss => {
        const Qs = [],
          fs = ss.length;
        for (let Ts = 0; Ts < fs; Ts++) Ts + 2 < fs && 0 === ss[Ts] && 0 === ss[Ts + 1] && 3 === ss[Ts + 2] ? (Qs.push(0, 0), Ts += 2) : Qs.push(ss[Ts]);
        return new Uint8Array(Qs)
      },
      Ms = new Uint8Array([0, 0, 0, 1]),
      ys = ss => {
        const Qs = ss.reduce(((ss, Qs) => ss + Ms.byteLength + Qs.byteLength), 0),
          fs = new Uint8Array(Qs);
        let Ts = 0;
        for (const ws of ss) fs.set(Ms, Ts), Ts += Ms.byteLength, fs.set(ws, Ts), Ts += ws.byteLength;
        return fs
      },
      es = (ss, Qs) => {
        const fs = ss.reduce(((ss, fs) => ss + Qs + fs.byteLength), 0),
          Ts = new Uint8Array(fs);
        let Ds = 0;
        for (const Ks of ss) {
          const ss = new DataView(Ts.buffer, Ts.byteOffset, Ts.byteLength);
          switch (Qs) {
            case 1:
              ss.setUint8(Ds, Ks.byteLength);
              break;
            case 2:
              ss.setUint16(Ds, Ks.byteLength, !1);
              break;
            case 3:
              (0, ws.ed)(ss, Ds, Ks.byteLength, !1);
              break;
            case 4:
              ss.setUint32(Ds, Ks.byteLength, !1)
          }
          Ds += Qs, Ts.set(Ks, Ds), Ds += Ks.byteLength
        }
        return Ts
      },
      ns = ss => {
        try {
          const Qs = [],
            fs = [],
            Ts = [];
          for (const ws of as(ss)) {
            const Ds = ss.subarray(ws.offset, ws.offset + ws.length),
              Ks = Os(Ds[0]);
            Ks === Fs.SPS ? Qs.push(Ds) : Ks === Fs.PPS ? fs.push(Ds) : Ks === Fs.SPS_EXT && Ts.push(Ds)
          }
          if (0 === Qs.length) return null;
          if (0 === fs.length) return null;
          const Ds = Qs[0],
            Ks = Cs(Ds);
          (0, ws.K)(null !== Ks);
          const ls = 100 === Ks.profileIdc || 110 === Ks.profileIdc || 122 === Ks.profileIdc || 144 === Ks.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: Ks.profileIdc,
            profileCompatibility: Ks.constraintFlags,
            avcLevelIndication: Ks.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: Qs,
            pictureParameterSets: fs,
            chromaFormat: ls ? Ks.chromaFormatIdc : null,
            bitDepthLumaMinus8: ls ? Ks.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: ls ? Ks.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: ls ? Ts : null
          }
        } catch (Qs) {
          return Ds.c._error("Error building AVC Decoder Configuration Record:", Qs), null
        }
      },
      Ns = ss => {
        const Qs = [];
        Qs.push(ss.configurationVersion), Qs.push(ss.avcProfileIndication), Qs.push(ss.profileCompatibility), Qs.push(ss.avcLevelIndication), Qs.push(252 | 3 & ss.lengthSizeMinusOne), Qs.push(224 | 31 & ss.sequenceParameterSets.length);
        for (const fs of ss.sequenceParameterSets) {
          const ss = fs.byteLength;
          Qs.push(ss >> 8), Qs.push(255 & ss);
          for (let Ts = 0; Ts < ss; Ts++) Qs.push(fs[Ts])
        }
        Qs.push(ss.pictureParameterSets.length);
        for (const fs of ss.pictureParameterSets) {
          const ss = fs.byteLength;
          Qs.push(ss >> 8), Qs.push(255 & ss);
          for (let Ts = 0; Ts < ss; Ts++) Qs.push(fs[Ts])
        }
        if ((100 === ss.avcProfileIndication || 110 === ss.avcProfileIndication || 122 === ss.avcProfileIndication || 144 === ss.avcProfileIndication) && null !== ss.chromaFormat) {
          (0, ws.K)(null !== ss.bitDepthLumaMinus8), (0, ws.K)(null !== ss.bitDepthChromaMinus8), (0, ws.K)(null !== ss.sequenceParameterSetExt), Qs.push(252 | 3 & ss.chromaFormat), Qs.push(248 | 7 & ss.bitDepthLumaMinus8), Qs.push(248 | 7 & ss.bitDepthChromaMinus8), Qs.push(ss.sequenceParameterSetExt.length);
          for (const fs of ss.sequenceParameterSetExt) {
            const ss = fs.byteLength;
            Qs.push(ss >> 8), Qs.push(255 & ss);
            for (let Ts = 0; Ts < ss; Ts++) Qs.push(fs[Ts])
          }
        }
        return new Uint8Array(Qs)
      },
      cs = ss => {
        try {
          const Qs = (0, ws.sd)(ss);
          let fs = 0;
          const Ts = Qs.getUint8(fs++),
            Ds = Qs.getUint8(fs++),
            Ks = Qs.getUint8(fs++),
            ls = Qs.getUint8(fs++),
            Fs = 3 & Qs.getUint8(fs++),
            vs = 31 & Qs.getUint8(fs++),
            Us = [];
          for (let ws = 0; ws < vs; ws++) {
            const Ts = Qs.getUint16(fs, !1);
            fs += 2, Us.push(ss.subarray(fs, fs + Ts)), fs += Ts
          }
          const Hs = Qs.getUint8(fs++),
            as = [];
          for (let ws = 0; ws < Hs; ws++) {
            const Ts = Qs.getUint16(fs, !1);
            fs += 2, as.push(ss.subarray(fs, fs + Ts)), fs += Ts
          }
          const Bs = {
            configurationVersion: Ts,
            avcProfileIndication: Ds,
            profileCompatibility: Ks,
            avcLevelIndication: ls,
            lengthSizeMinusOne: Fs,
            sequenceParameterSets: Us,
            pictureParameterSets: as,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Ds || 110 === Ds || 122 === Ds || 144 === Ds) && fs + 4 <= ss.length) {
            const Ts = 3 & Qs.getUint8(fs++),
              ws = 7 & Qs.getUint8(fs++),
              Ds = 7 & Qs.getUint8(fs++),
              Ks = Qs.getUint8(fs++);
            Bs.chromaFormat = Ts, Bs.bitDepthLumaMinus8 = ws, Bs.bitDepthChromaMinus8 = Ds;
            const ls = [];
            for (let Fs = 0; Fs < Ks; Fs++) {
              const Ts = Qs.getUint16(fs, !1);
              fs += 2, ls.push(ss.subarray(fs, fs + Ts)), fs += Ts
            }
            Bs.sequenceParameterSetExt = ls
          }
          return Bs
        } catch (Qs) {
          return Ds.c._error("Error deserializing AVC Decoder Configuration Record:", Qs), null
        }
      },
      Gs = {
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
      Cs = ss => {
        try {
          const Qs = As(ss),
            fs = new Us.e(Qs);
          fs.skipBits(1), fs.skipBits(2);
          if (7 !== fs.readBits(5)) return null;
          const Ds = fs.readAlignedByte(),
            Ks = fs.readAlignedByte(),
            ls = fs.readAlignedByte();
          (0, ws.Hc)(fs);
          let Fs = 1,
            vs = 0,
            Hs = 0,
            as = 0;
          if (100 === Ds || 110 === Ds || 122 === Ds || 244 === Ds || 44 === Ds || 83 === Ds || 86 === Ds || 118 === Ds || 128 === Ds) {
            Fs = (0, ws.Hc)(fs), 3 === Fs && (as = fs.readBits(1)), vs = (0, ws.Hc)(fs), Hs = (0, ws.Hc)(fs), fs.skipBits(1);
            if (fs.readBits(1))
              for (let ss = 0; ss < (3 !== Fs ? 8 : 12); ss++) {
                if (fs.readBits(1)) {
                  const Qs = ss < 6 ? 16 : 64;
                  let Ts = 8,
                    Ds = 8;
                  for (let ss = 0; ss < Qs; ss++) {
                    if (0 !== Ds) {
                      Ds = (Ts + (0, ws.Ic)(fs) + 256) % 256
                    }
                    Ts = 0 === Ds ? Ts : Ds
                  }
                }
              }
          }(0, ws.Hc)(fs);
          const Bs = (0, ws.Hc)(fs);
          if (0 === Bs)(0, ws.Hc)(fs);
          else if (1 === Bs) {
            fs.skipBits(1), (0, ws.Ic)(fs), (0, ws.Ic)(fs);
            const ss = (0, ws.Hc)(fs);
            for (let Qs = 0; Qs < ss; Qs++)(0, ws.Ic)(fs)
          }(0, ws.Hc)(fs), fs.skipBits(1);
          const Os = (0, ws.Hc)(fs),
            Ms = (0, ws.Hc)(fs),
            ys = 16 * (Os + 1),
            es = 16 * (Ms + 1);
          let ns = ys,
            Ns = es;
          const cs = fs.readBits(1);
          cs || fs.skipBits(1), fs.skipBits(1);
          if (fs.readBits(1)) {
            const ss = (0, ws.Hc)(fs),
              Qs = (0, ws.Hc)(fs),
              Ts = (0, ws.Hc)(fs),
              Ds = (0, ws.Hc)(fs);
            let Ks, ls;
            if (0 === (0 === as ? Fs : 0)) Ks = 1, ls = 2 - cs;
            else {
              Ks = 3 === Fs ? 1 : 2, ls = (1 === Fs ? 2 : 1) * (2 - cs)
            }
            ns -= Ks * (ss + Qs), Ns -= ls * (Ts + Ds)
          }
          let Cs = 2,
            hs = 2,
            Zs = 2,
            Ls = 0,
            ds = {
              num: 1,
              den: 1
            },
            ts = null,
            rs = null,
            us = null,
            Is = null;
          const ps = fs.pos;
          if (fs.readBits(1)) {
            if (fs.readBits(1)) {
              const ss = fs.readBits(8);
              if (255 === ss) ds = {
                num: fs.readBits(16),
                den: fs.readBits(16)
              };
              else {
                const Qs = Gs[ss];
                Qs && (ds = Qs)
              }
            }
            fs.readBits(1) && fs.skipBits(1);
            if (fs.readBits(1)) {
              fs.skipBits(3), Ls = fs.readBits(1);
              fs.readBits(1) && (Cs = fs.readBits(8), hs = fs.readBits(8), Zs = fs.readBits(8))
            }
            fs.readBits(1) && ((0, ws.Hc)(fs), (0, ws.Hc)(fs));
            fs.readBits(1) && (fs.skipBits(32), fs.skipBits(32), fs.skipBits(1));
            const ss = fs.readBits(1);
            ss && ks(fs);
            const Qs = fs.readBits(1);
            Qs && ks(fs), (ss || Qs) && fs.skipBits(1), fs.skipBits(1), us = fs.pos, Is = fs.readBits(1), Is && (fs.skipBits(1), (0, ws.Hc)(fs), (0, ws.Hc)(fs), (0, ws.Hc)(fs), (0, ws.Hc)(fs), ts = (0, ws.Hc)(fs), rs = (0, ws.Hc)(fs))
          }
          if (null === ts) {
            (0, ws.K)(null === rs);
            if (44 !== Ds && 86 !== Ds && 100 !== Ds && 110 !== Ds && 122 !== Ds && 244 !== Ds || !(16 & Ks)) {
              const ss = Os + 1,
                Qs = (2 - cs) * (Ms + 1),
                fs = Ts.f.find((ss => ss.level >= ls)) ?? (0, ws.mc)(Ts.f),
                Ds = Math.min(Math.floor(fs.maxDpbMbs / (ss * Qs)), 16);
              ts = Ds, rs = Ds
            } else ts = 0, rs = 0
          }
          return (0, ws.K)(null !== rs), {
            emulationUnpreventedBytes: Qs,
            profileIdc: Ds,
            constraintFlags: Ks,
            levelIdc: ls,
            frameMbsOnlyFlag: cs,
            chromaFormatIdc: Fs,
            bitDepthLumaMinus8: vs,
            bitDepthChromaMinus8: Hs,
            codedWidth: ys,
            codedHeight: es,
            displayWidth: ns,
            displayHeight: Ns,
            pixelAspectRatio: ds,
            colourPrimaries: Cs,
            matrixCoefficients: Zs,
            transferCharacteristics: hs,
            fullRangeFlag: Ls,
            numReorderFrames: ts,
            maxDecFrameBuffering: rs,
            vuiParametersFlagBitOffset: ps,
            bitstreamRestrictionFlagBitOffset: us,
            bitstreamRestrictionFlag: Is
          }
        } catch (Qs) {
          return Ds.c._error("Error parsing AVC SPS:", Qs), null
        }
      },
      ks = ss => {
        const Qs = (0, ws.Hc)(ss);
        ss.skipBits(4), ss.skipBits(4);
        for (let fs = 0; fs <= Qs; fs++)(0, ws.Hc)(ss), (0, ws.Hc)(ss), ss.skipBits(1);
        ss.skipBits(5), ss.skipBits(5), ss.skipBits(5), ss.skipBits(5)
      },
      hs = (ss, Qs) => {
        if (Qs.description) {
          const fs = 3 & (0, ws.vd)(Qs.description)[21];
          return Bs(ss, fs + 1)
        }
        return as(ss)
      },
      Zs = ss => ss >> 1 & 63,
      Ls = ss => {
        try {
          const Qs = [],
            fs = [],
            Ts = [],
            Ks = [];
          for (const ws of as(ss)) {
            const Ds = ss.subarray(ws.offset, ws.offset + ws.length),
              ls = Zs(Ds[0]);
            ls === vs.VPS_NUT ? Qs.push(Ds) : ls === vs.SPS_NUT ? fs.push(Ds) : ls === vs.PPS_NUT ? Ts.push(Ds) : ls !== vs.PREFIX_SEI_NUT && ls !== vs.SUFFIX_SEI_NUT || Ks.push(Ds)
          }
          if (0 === fs.length || 0 === Ts.length) return null;
          const ls = (ss => {
            try {
              const Qs = new Us.e(As(ss));
              Qs.skipBits(16), Qs.readBits(4);
              const fs = Qs.readBits(3),
                Ts = Qs.readBits(1),
                {
                  general_profile_space: Ds,
                  general_tier_flag: Ks,
                  general_profile_idc: ls,
                  general_profile_compatibility_flags: Fs,
                  general_constraint_indicator_flags: vs,
                  general_level_idc: Hs
                } = ds(Qs, fs);
              (0, ws.Hc)(Qs);
              const as = (0, ws.Hc)(Qs);
              let Bs = 0;
              3 === as && (Bs = Qs.readBits(1));
              const Os = (0, ws.Hc)(Qs),
                Ms = (0, ws.Hc)(Qs);
              let ys = Os,
                es = Ms;
              if (Qs.readBits(1)) {
                const ss = (0, ws.Hc)(Qs),
                  fs = (0, ws.Hc)(Qs),
                  Ts = (0, ws.Hc)(Qs),
                  Ds = (0, ws.Hc)(Qs);
                let Ks = 1,
                  ls = 1;
                const Fs = 0 === Bs ? as : 0;
                1 === Fs ? (Ks = 2, ls = 2) : 2 === Fs && (Ks = 2, ls = 1), ys -= (ss + fs) * Ks, es -= (Ts + Ds) * ls
              }
              const ns = (0, ws.Hc)(Qs),
                Ns = (0, ws.Hc)(Qs);
              (0, ws.Hc)(Qs);
              const cs = Qs.readBits(1);
              let Gs = 0;
              for (let ss = cs ? 0 : fs; ss <= fs; ss++)(0, ws.Hc)(Qs), Gs = (0, ws.Hc)(Qs), (0, ws.Hc)(Qs);
              (0, ws.Hc)(Qs), (0, ws.Hc)(Qs), (0, ws.Hc)(Qs), (0, ws.Hc)(Qs), (0, ws.Hc)(Qs), (0, ws.Hc)(Qs), Qs.readBits(1) && Qs.readBits(1) && ts(Qs), Qs.skipBits(1), Qs.skipBits(1), Qs.readBits(1) && (Qs.skipBits(4), Qs.skipBits(4), (0, ws.Hc)(Qs), (0, ws.Hc)(Qs), Qs.skipBits(1));
              const Cs = (0, ws.Hc)(Qs);
              if (rs(Qs, Cs), Qs.readBits(1)) {
                const ss = (0, ws.Hc)(Qs);
                for (let fs = 0; fs < ss; fs++)(0, ws.Hc)(Qs), Qs.skipBits(1)
              }
              Qs.skipBits(1), Qs.skipBits(1);
              let ks = 2,
                hs = 2,
                Zs = 2,
                Ls = 0,
                us = 0,
                ps = {
                  num: 1,
                  den: 1
                };
              if (Qs.readBits(1)) {
                const ss = Is(Qs, fs);
                ps = ss.pixelAspectRatio, ks = ss.colourPrimaries, hs = ss.transferCharacteristics, Zs = ss.matrixCoefficients, Ls = ss.fullRangeFlag, us = ss.minSpatialSegmentationIdc
              }
              return {
                displayWidth: ys,
                displayHeight: es,
                pixelAspectRatio: ps,
                colourPrimaries: ks,
                transferCharacteristics: hs,
                matrixCoefficients: Zs,
                fullRangeFlag: Ls,
                maxDecFrameBuffering: Gs + 1,
                spsMaxSubLayersMinus1: fs,
                spsTemporalIdNestingFlag: Ts,
                generalProfileSpace: Ds,
                generalTierFlag: Ks,
                generalProfileIdc: ls,
                generalProfileCompatibilityFlags: Fs,
                generalConstraintIndicatorFlags: vs,
                generalLevelIdc: Hs,
                chromaFormatIdc: as,
                bitDepthLumaMinus8: ns,
                bitDepthChromaMinus8: Ns,
                minSpatialSegmentationIdc: us
              }
            } catch (Qs) {
              return Ds.c._error("Error parsing HEVC SPS:", Qs), null
            }
          })(fs[0]);
          if (!ls) return null;
          let Fs = 0;
          if (Ts.length > 0) {
            const ss = Ts[0],
              Qs = new Us.e(As(ss));
            Qs.skipBits(16), (0, ws.Hc)(Qs), (0, ws.Hc)(Qs), Qs.skipBits(1), Qs.skipBits(1), Qs.skipBits(3), Qs.skipBits(1), Qs.skipBits(1), (0, ws.Hc)(Qs), (0, ws.Hc)(Qs), (0, ws.Ic)(Qs), Qs.skipBits(1), Qs.skipBits(1), Qs.readBits(1) && (0, ws.Hc)(Qs), (0, ws.Ic)(Qs), (0, ws.Ic)(Qs), Qs.skipBits(1), Qs.skipBits(1), Qs.skipBits(1), Qs.skipBits(1);
            const fs = Qs.readBits(1),
              Ds = Qs.readBits(1);
            Fs = fs || Ds ? fs && !Ds ? 2 : !fs && Ds ? 3 : 0 : 0
          }
          const Hs = [...Qs.length ? [{
            arrayCompleteness: 1,
            nalUnitType: vs.VPS_NUT,
            nalUnits: Qs
          }] : [], ...fs.length ? [{
            arrayCompleteness: 1,
            nalUnitType: vs.SPS_NUT,
            nalUnits: fs
          }] : [], ...Ts.length ? [{
            arrayCompleteness: 1,
            nalUnitType: vs.PPS_NUT,
            nalUnits: Ts
          }] : [], ...Ks.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Zs(Ks[0][0]),
            nalUnits: Ks
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: ls.generalProfileSpace,
            generalTierFlag: ls.generalTierFlag,
            generalProfileIdc: ls.generalProfileIdc,
            generalProfileCompatibilityFlags: ls.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: ls.generalConstraintIndicatorFlags,
            generalLevelIdc: ls.generalLevelIdc,
            minSpatialSegmentationIdc: ls.minSpatialSegmentationIdc,
            parallelismType: Fs,
            chromaFormatIdc: ls.chromaFormatIdc,
            bitDepthLumaMinus8: ls.bitDepthLumaMinus8,
            bitDepthChromaMinus8: ls.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: ls.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: ls.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: Hs
          }
        } catch (Qs) {
          return Ds.c._error("Error building HEVC Decoder Configuration Record:", Qs), null
        }
      },
      ds = (ss, Qs) => {
        const fs = ss.readBits(2),
          Ts = ss.readBits(1),
          ws = ss.readBits(5);
        let Ds = 0;
        for (let Us = 0; Us < 32; Us++) Ds = Ds << 1 | ss.readBits(1);
        const Ks = new Uint8Array(6);
        for (let Us = 0; Us < 6; Us++) Ks[Us] = ss.readBits(8);
        const ls = ss.readBits(8),
          Fs = [],
          vs = [];
        for (let Us = 0; Us < Qs; Us++) Fs.push(ss.readBits(1)), vs.push(ss.readBits(1));
        if (Qs > 0)
          for (let Us = Qs; Us < 8; Us++) ss.skipBits(2);
        for (let Us = 0; Us < Qs; Us++) Fs[Us] && ss.skipBits(88), vs[Us] && ss.skipBits(8);
        return {
          general_profile_space: fs,
          general_tier_flag: Ts,
          general_profile_idc: ws,
          general_profile_compatibility_flags: Ds,
          general_constraint_indicator_flags: Ks,
          general_level_idc: ls
        }
      },
      ts = ss => {
        for (let Qs = 0; Qs < 4; Qs++)
          for (let fs = 0; fs < (3 === Qs ? 2 : 6); fs++) {
            if (ss.readBits(1)) {
              const fs = Math.min(64, 1 << 4 + (Qs << 1));
              Qs > 1 && (0, ws.Ic)(ss);
              for (let Qs = 0; Qs < fs; Qs++)(0, ws.Ic)(ss)
            } else(0, ws.Hc)(ss)
          }
      },
      rs = (ss, Qs) => {
        const fs = [];
        for (let Ts = 0; Ts < Qs; Ts++) fs[Ts] = us(ss, Ts, Qs, fs)
      },
      us = (ss, Qs, fs, Ts) => {
        let Ds = 0,
          Ks = 0,
          ls = 0;
        if (0 !== Qs && (Ks = ss.readBits(1)), Ks) {
          if (Qs === fs) {
            ls = Qs - ((0, ws.Hc)(ss) + 1)
          } else ls = Qs - 1;
          ss.readBits(1), (0, ws.Hc)(ss);
          const Ks = Ts[ls] ?? 0;
          for (let Qs = 0; Qs <= Ks; Qs++) {
            ss.readBits(1) || ss.readBits(1)
          }
          Ds = Ts[ls]
        } else {
          const Qs = (0, ws.Hc)(ss),
            fs = (0, ws.Hc)(ss);
          for (let Ts = 0; Ts < Qs; Ts++)(0, ws.Hc)(ss), ss.readBits(1);
          for (let Ts = 0; Ts < fs; Ts++)(0, ws.Hc)(ss), ss.readBits(1);
          Ds = Qs + fs
        }
        return Ds
      },
      Is = (ss, Qs) => {
        let fs = 2,
          Ts = 2,
          Ds = 2,
          Ks = 0,
          ls = 0,
          Fs = {
            num: 1,
            den: 1
          };
        if (ss.readBits(1)) {
          const Qs = ss.readBits(8);
          if (255 === Qs) Fs = {
            num: ss.readBits(16),
            den: ss.readBits(16)
          };
          else {
            const ss = Gs[Qs];
            ss && (Fs = ss)
          }
        }
        return ss.readBits(1) && ss.readBits(1), ss.readBits(1) && (ss.readBits(3), Ks = ss.readBits(1), ss.readBits(1) && (fs = ss.readBits(8), Ts = ss.readBits(8), Ds = ss.readBits(8))), ss.readBits(1) && ((0, ws.Hc)(ss), (0, ws.Hc)(ss)), ss.readBits(1), ss.readBits(1), ss.readBits(1), ss.readBits(1) && ((0, ws.Hc)(ss), (0, ws.Hc)(ss), (0, ws.Hc)(ss), (0, ws.Hc)(ss)), ss.readBits(1) && (ss.readBits(32), ss.readBits(32), ss.readBits(1) && (0, ws.Hc)(ss), ss.readBits(1) && ps(ss, !0, Qs)), ss.readBits(1) && (ss.readBits(1), ss.readBits(1), ss.readBits(1), ls = (0, ws.Hc)(ss), (0, ws.Hc)(ss), (0, ws.Hc)(ss), (0, ws.Hc)(ss), (0, ws.Hc)(ss)), {
          pixelAspectRatio: Fs,
          colourPrimaries: fs,
          transferCharacteristics: Ts,
          matrixCoefficients: Ds,
          fullRangeFlag: Ks,
          minSpatialSegmentationIdc: ls
        }
      },
      ps = (ss, Qs, fs) => {
        let Ts = !1,
          Ds = !1,
          Ks = !1;
        Qs && (Ts = 1 === ss.readBits(1), Ds = 1 === ss.readBits(1), (Ts || Ds) && (Ks = 1 === ss.readBits(1), Ks && (ss.readBits(8), ss.readBits(5), ss.readBits(1), ss.readBits(5)), ss.readBits(4), ss.readBits(4), Ks && ss.readBits(4), ss.readBits(5), ss.readBits(5), ss.readBits(5)));
        for (let ls = 0; ls <= fs; ls++) {
          let Qs = !0;
          1 === ss.readBits(1) || (Qs = 1 === ss.readBits(1));
          let fs = !1;
          Qs ? (0, ws.Hc)(ss) : fs = 1 === ss.readBits(1);
          let ls = 1;
          if (!fs) {
            ls = (0, ws.Hc)(ss) + 1
          }
          Ts && xs(ss, ls, Ks), Ds && xs(ss, ls, Ks)
        }
      },
      xs = (ss, Qs, fs) => {
        for (let Ts = 0; Ts < Qs; Ts++)(0, ws.Hc)(ss), (0, ws.Hc)(ss), fs && ((0, ws.Hc)(ss), (0, ws.Hc)(ss)), ss.readBits(1)
      },
      qs = ss => {
        const Qs = [];
        Qs.push(ss.configurationVersion), Qs.push((3 & ss.generalProfileSpace) << 6 | (1 & ss.generalTierFlag) << 5 | 31 & ss.generalProfileIdc), Qs.push(ss.generalProfileCompatibilityFlags >>> 24 & 255), Qs.push(ss.generalProfileCompatibilityFlags >>> 16 & 255), Qs.push(ss.generalProfileCompatibilityFlags >>> 8 & 255), Qs.push(255 & ss.generalProfileCompatibilityFlags), Qs.push(...ss.generalConstraintIndicatorFlags), Qs.push(255 & ss.generalLevelIdc), Qs.push(240 | ss.minSpatialSegmentationIdc >> 8 & 15), Qs.push(255 & ss.minSpatialSegmentationIdc), Qs.push(252 | 3 & ss.parallelismType), Qs.push(252 | 3 & ss.chromaFormatIdc), Qs.push(248 | 7 & ss.bitDepthLumaMinus8), Qs.push(248 | 7 & ss.bitDepthChromaMinus8), Qs.push(ss.avgFrameRate >> 8 & 255), Qs.push(255 & ss.avgFrameRate), Qs.push((3 & ss.constantFrameRate) << 6 | (7 & ss.numTemporalLayers) << 3 | (1 & ss.temporalIdNested) << 2 | 3 & ss.lengthSizeMinusOne), Qs.push(255 & ss.arrays.length);
        for (const fs of ss.arrays) {
          Qs.push((1 & fs.arrayCompleteness) << 7 | 63 & fs.nalUnitType), Qs.push(fs.nalUnits.length >> 8 & 255), Qs.push(255 & fs.nalUnits.length);
          for (const ss of fs.nalUnits) {
            Qs.push(ss.length >> 8 & 255), Qs.push(255 & ss.length);
            for (let fs = 0; fs < ss.length; fs++) Qs.push(ss[fs])
          }
        }
        return new Uint8Array(Qs)
      },
      ms = ss => {
        try {
          const Qs = (0, ws.sd)(ss);
          let fs = 0;
          const Ts = Qs.getUint8(fs++),
            Ds = Qs.getUint8(fs++),
            Ks = Ds >> 6 & 3,
            ls = Ds >> 5 & 1,
            Fs = 31 & Ds,
            vs = Qs.getUint32(fs, !1);
          fs += 4;
          const Us = ss.subarray(fs, fs + 6);
          fs += 6;
          const Hs = Qs.getUint8(fs++),
            as = (15 & Qs.getUint8(fs++)) << 8 | Qs.getUint8(fs++),
            Bs = 3 & Qs.getUint8(fs++),
            Os = 3 & Qs.getUint8(fs++),
            As = 7 & Qs.getUint8(fs++),
            Ms = 7 & Qs.getUint8(fs++),
            ys = Qs.getUint16(fs, !1);
          fs += 2;
          const es = Qs.getUint8(fs++),
            ns = es >> 6 & 3,
            Ns = es >> 3 & 7,
            cs = es >> 2 & 1,
            Gs = 3 & es,
            Cs = Qs.getUint8(fs++),
            ks = [];
          for (let ws = 0; ws < Cs; ws++) {
            const Ts = Qs.getUint8(fs++),
              ws = Ts >> 7 & 1,
              Ds = 63 & Ts,
              Ks = Qs.getUint16(fs, !1);
            fs += 2;
            const ls = [];
            for (let Fs = 0; Fs < Ks; Fs++) {
              const Ts = Qs.getUint16(fs, !1);
              fs += 2, ls.push(ss.subarray(fs, fs + Ts)), fs += Ts
            }
            ks.push({
              arrayCompleteness: ws,
              nalUnitType: Ds,
              nalUnits: ls
            })
          }
          return {
            configurationVersion: Ts,
            generalProfileSpace: Ks,
            generalTierFlag: ls,
            generalProfileIdc: Fs,
            generalProfileCompatibilityFlags: vs,
            generalConstraintIndicatorFlags: Us,
            generalLevelIdc: Hs,
            minSpatialSegmentationIdc: as,
            parallelismType: Bs,
            chromaFormatIdc: Os,
            bitDepthLumaMinus8: As,
            bitDepthChromaMinus8: Ms,
            avgFrameRate: ys,
            constantFrameRate: ns,
            numTemporalLayers: Ns,
            temporalIdNested: cs,
            lengthSizeMinusOne: Gs,
            arrays: ks
          }
        } catch (Qs) {
          return Ds.c._error("Error deserializing HEVC Decoder Configuration Record:", Qs), null
        }
      };
    var is;
    ! function(ss) {
      ss[ss.audAllowed = 0] = "audAllowed", ss[ss.beforeFirstVcl = 1] = "beforeFirstVcl", ss[ss.afterFirstVcl = 2] = "afterFirstVcl", ss[ss.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ss[ss.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(is || (is = {}));
    const Vs = {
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
      Es = ss => {
        const Qs = new Us.e(ss);
        if (2 !== Qs.readBits(2)) return null;
        const fs = Qs.readBits(1),
          Ds = (Qs.readBits(1) << 1) + fs;
        3 === Ds && Qs.skipBits(1);
        if (1 === Qs.readBits(1)) return null;
        if (0 !== Qs.readBits(1)) return null;
        Qs.skipBits(2);
        if (4817730 !== Qs.readBits(24)) return null;
        let Ks = 8;
        if (Ds >= 2) {
          Ks = Qs.readBits(1) ? 12 : 10
        }
        const ls = Qs.readBits(3);
        let Fs = 0,
          vs = 0;
        if (7 !== ls) {
          if (vs = Qs.readBits(1), 1 === Ds || 3 === Ds) {
            const ss = Qs.readBits(1),
              fs = Qs.readBits(1);
            Fs = ss || fs ? ss && !fs ? 2 : 1 : 3, Qs.skipBits(1)
          } else Fs = 1
        } else Fs = 3, vs = 1;
        const Hs = (Qs.readBits(16) + 1) * (Qs.readBits(16) + 1);
        let as = (0, ws.mc)(Ts.x).level;
        for (const ws of Ts.x)
          if (Hs <= ws.maxPictureSize) {
            as = ws.level;
            break
          } const Bs = Vs[ls];
        return {
          profile: Ds,
          level: as,
          bitDepth: Ks,
          chromaSubsampling: Fs,
          videoFullRangeFlag: vs,
          colourPrimaries: Bs?.colourPrimaries ?? 2,
          transferCharacteristics: Bs?.transferCharacteristics ?? 2,
          matrixCoefficients: Bs?.matrixCoefficients ?? 2
        }
      },
      zs = function*(ss) {
        const Qs = new Us.e(ss),
          fs = () => {
            let ss = 0;
            for (let fs = 0; fs < 8; fs++) {
              const Ts = Qs.readAlignedByte();
              if (ss += (127 & Ts) * 2 ** (7 * fs), !(128 & Ts)) break;
              if (7 === fs && 128 & Ts) return null
            }
            return ss > 2 ** 32 - 1 ? null : ss
          };
        for (; Qs.getBitsLeft() >= 8;) {
          Qs.skipBits(1);
          const Ts = Qs.readBits(4),
            Ds = Qs.readBits(1),
            Ks = Qs.readBits(1);
          let ls;
          if (Qs.skipBits(1), Ds && Qs.skipBits(8), Ks) {
            const ss = fs();
            if (null === ss) return;
            ls = ss
          } else ls = Math.floor(Qs.getBitsLeft() / 8);
          (0, ws.K)(Qs.pos % 8 === 0), yield {
            type: Ts,
            data: ss.subarray(Qs.pos / 8, Qs.pos / 8 + ls)
          }, Qs.skipBits(8 * ls)
        }
      },
      Ys = ss => {
        for (const {
            type: Qs,
            data: fs
          }
          of zs(ss)) {
          if (1 !== Qs) continue;
          const ss = new Us.e(fs),
            Ts = ss.readBits(3),
            ws = (ss.readBits(1), ss.readBits(1));
          let Ds = 0,
            Ks = 0,
            ls = 0;
          if (ws) Ds = ss.readBits(5);
          else {
            let Qs = 0;
            if (ss.readBits(1)) {
              ss.skipBits(32), ss.skipBits(32);
              if (ss.readBits(1)) {
                let Qs = 0;
                for (; Qs < 32 && !ss.readBits(1);) Qs++;
                Qs < 32 && ss.skipBits(Qs)
              }
              Qs = ss.readBits(1), Qs && (ls = ss.readBits(5), ss.skipBits(32), ss.skipBits(5), ss.skipBits(5))
            }
            const fs = ss.readBits(1),
              Ts = ss.readBits(5);
            for (let ws = 0; ws <= Ts; ws++) {
              ss.skipBits(12);
              const Ts = ss.readBits(5);
              if (0 === ws && (Ds = Ts), Ts > 7) {
                const Qs = ss.readBits(1);
                0 === ws && (Ks = Qs)
              }
              if (Qs) {
                if (ss.readBits(1)) {
                  const Qs = ls + 1;
                  ss.skipBits(Qs), ss.skipBits(Qs), ss.skipBits(1)
                }
              }
              if (fs) {
                ss.readBits(1) && ss.skipBits(4)
              }
            }
          }
          const Fs = ss.readBits(4),
            vs = ss.readBits(4),
            Hs = Fs + 1;
          ss.skipBits(Hs);
          const as = vs + 1;
          ss.skipBits(as);
          let Bs = 0;
          if (Bs = ws ? 0 : ss.readBits(1), Bs && (ss.skipBits(4), ss.skipBits(3)), ss.skipBits(1), ss.skipBits(1), ss.skipBits(1), !ws) {
            ss.skipBits(1), ss.skipBits(1), ss.skipBits(1), ss.skipBits(1);
            const Qs = ss.readBits(1);
            Qs && (ss.skipBits(1), ss.skipBits(1));
            let fs = 0;
            if (fs = ss.readBits(1) ? 2 : ss.readBits(1), fs > 0) {
              ss.readBits(1) || ss.skipBits(1)
            }
            Qs && ss.skipBits(3)
          }
          ss.skipBits(1), ss.skipBits(1), ss.skipBits(1);
          const Os = ss.readBits(1);
          let As = 8;
          if (2 === Ts && Os) {
            As = ss.readBits(1) ? 12 : 10
          } else Ts <= 2 && (As = Os ? 10 : 8);
          let Ms = 0;
          1 !== Ts && (Ms = ss.readBits(1));
          let ys = 2,
            es = 2,
            ns = 2;
          ss.readBits(1) && (ys = ss.readBits(8), es = ss.readBits(8), ns = ss.readBits(8));
          let Ns = 0,
            cs = 1,
            Gs = 1,
            Cs = 0;
          return Ms ? Ns = ss.readBits(1) : 1 === ys && 13 === es && 0 === ns ? (Ns = 1, cs = 0, Gs = 0) : (Ns = ss.readBits(1), 0 === Ts ? (cs = 1, Gs = 1) : 1 === Ts ? (cs = 0, Gs = 0) : 12 === As ? (cs = ss.readBits(1), Gs = cs ? ss.readBits(1) : 0) : (cs = 1, Gs = 0), cs && Gs && (Cs = ss.readBits(2))), {
            profile: Ts,
            level: Ds,
            tier: Ks,
            bitDepth: As,
            monochrome: Ms,
            chromaSubsamplingX: cs,
            chromaSubsamplingY: Gs,
            chromaSamplePosition: Cs,
            videoFullRangeFlag: Ns,
            colourPrimaries: ys,
            transferCharacteristics: es,
            matrixCoefficients: ns
          }
        }
        return null
      },
      gs = ss => 2 !== ss.colourPrimaries || 2 !== ss.transferCharacteristics || 2 !== ss.matrixCoefficients,
      bs = ss => {
        const Qs = (0, ws.sd)(ss),
          fs = Qs.getUint8(9),
          Ts = Qs.getUint16(10, !0),
          Ds = Qs.getUint32(12, !0),
          Ks = Qs.getInt16(16, !0),
          ls = Qs.getUint8(18);
        let Fs = null;
        return ls && (Fs = ss.subarray(19, 21 + fs)), {
          outputChannelCount: fs,
          preSkip: Ts,
          inputSampleRate: Ds,
          outputGain: Ks,
          channelMappingFamily: ls,
          channelMappingTable: Fs
        }
      },
      Ws = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      Xs = ss => {
        const Qs = ss[0] >> 3,
          fs = 3 & ss[0];
        let Ts;
        return Ts = 0 === fs ? 1 : 1 === fs || 2 === fs ? 2 : 63 & ss[1], {
          durationInSamples: Ws[Qs] * Ts
        }
      },
      Rs = ss => {
        if (ss.length < 7) throw new Error("Setup header is too short.");
        if (5 !== ss[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...ss.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const Qs = ss.length,
          fs = new Uint8Array(Qs);
        for (let Us = 0; Us < Qs; Us++) fs[Us] = ss[Qs - 1 - Us];
        const Ts = new Us.e(fs);
        let ws = 0;
        for (; Ts.getBitsLeft() > 97;)
          if (1 === Ts.readBits(1)) {
            ws = Ts.pos;
            break
          } if (0 === ws) throw new Error("Invalid Setup header: framing bit not found.");
        let Ds = 0,
          Ks = !1,
          ls = 0;
        for (; Ts.getBitsLeft() >= 97;) {
          const ss = Ts.pos,
            Qs = Ts.readBits(8),
            fs = Ts.readBits(16),
            ws = Ts.readBits(16);
          if (Qs > 63 || 0 !== fs || 0 !== ws) {
            Ts.pos = ss;
            break
          }
          if (Ts.skipBits(1), Ds++, Ds > 64) break;
          Ts.clone().readBits(6) + 1 === Ds && (Ks = !0, ls = Ds)
        }
        if (!Ks) throw new Error("Invalid Setup header: mode header not found.");
        if (ls > 63) throw new Error(`Unsupported mode count: ${ls}.`);
        const Fs = ls;
        Ts.pos = 0, Ts.skipBits(ws);
        const vs = Array(Fs).fill(0);
        for (let Us = Fs - 1; Us >= 0; Us--) Ts.skipBits(40), vs[Us] = Ts.readBits(1);
        return {
          modeBlockflags: vs
        }
      },
      Ps = (ss, Qs, fs) => {
        switch (ss) {
          case "avc":
            for (const ss of ((ss, Qs) => {
                if (Qs.description) {
                  const fs = 3 & (0, ws.vd)(Qs.description)[4];
                  return Bs(ss, fs + 1)
                }
                return as(ss)
              })(fs, Qs)) {
              const Qs = fs[ss.offset],
                Ts = Os(Qs);
              if (Ts >= Fs.NON_IDR_SLICE && Ts <= Fs.SLICE_DPC) return "delta";
              if (Ts === Fs.IDR) return "key";
              if (Ts === Fs.SEI && !(0, ws.Eb)()) {
                const Qs = fs.subarray(ss.offset, ss.offset + ss.length),
                  Ts = As(Qs);
                let Ds = 1;
                do {
                  let ss = 0;
                  for (;;) {
                    const Qs = Ts[Ds++];
                    if (void 0 === Qs) break;
                    if (ss += Qs, Qs < 255) break
                  }
                  let Qs = 0;
                  for (;;) {
                    const ss = Ts[Ds++];
                    if (void 0 === ss) break;
                    if (Qs += ss, ss < 255) break
                  }
                  if (ss === 6) {
                    const ss = new Us.e(Ts);
                    ss.pos = 8 * Ds;
                    const Qs = (0, ws.Hc)(ss),
                      fs = ss.readBits(1);
                    if (0 === Qs && 1 === fs) return "key"
                  }
                  Ds += Qs
                } while (Ds < Ts.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const ss of hs(fs, Qs)) {
              const Qs = Zs(fs[ss.offset]);
              if (Qs < vs.BLA_W_LP) return "delta";
              if (Qs <= vs.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & fs[0]) ? "key" : "delta";
          case "vp9": {
            const ss = new Us.e(fs);
            if (2 !== ss.readBits(2)) return null;
            const Qs = ss.readBits(1);
            3 === (ss.readBits(1) << 1) + Qs && ss.skipBits(1);
            if (ss.readBits(1)) return null;
            return 0 === ss.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let ss = !1;
            for (const {
                type: Qs,
                data: Ts
              }
              of zs(fs))
              if (1 === Qs) {
                const Qs = new Us.e(Ts);
                Qs.skipBits(4), ss = !!Qs.readBits(1)
              } else if (3 === Qs || 6 === Qs || 7 === Qs) {
              if (ss) return "key";
              const Qs = new Us.e(Ts);
              if (Qs.readBits(1)) return null;
              return 0 === Qs.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, ws.I)(ss), (0, ws.K)(!1)
        }
      };
    var os;
    ! function(ss) {
      ss[ss.STREAMINFO = 0] = "STREAMINFO", ss[ss.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", ss[ss.PICTURE = 6] = "PICTURE"
    }(os || (os = {}));
    const Ss = (ss, Qs, fs) => {
        const Ts = [ss],
          Ds = ws.od.encode(Hs.c);
        let Ks = new Uint8Array(4 + Ds.length),
          ls = new DataView(Ks.buffer);
        ls.setUint32(0, Ds.length, !0), Ks.set(Ds, 4), Ts.push(Ks);
        const Fs = [],
          vs = (ss, Qs) => {
            const fs = `${ss}=${Qs}`,
              Ds = ws.od.encode(fs);
            Ks = new Uint8Array(4 + Ds.length), ls = new DataView(Ks.buffer), ls.setUint32(0, Ds.length, !0), Ks.set(Ds, 4), Ts.push(Ks), Fs.push(ss)
          };
        for (const {
            key: Hs,
            value: As
          }
          of(0, ws.ic)(Qs)) switch (Hs) {
          case "title":
            vs("TITLE", As);
            break;
          case "description":
            vs("DESCRIPTION", As);
            break;
          case "artist":
            vs("ARTIST", As);
            break;
          case "album":
            vs("ALBUM", As);
            break;
          case "albumArtist":
            vs("ALBUMARTIST", As);
            break;
          case "genre":
            vs("GENRE", As);
            break;
          case "date":
            vs("DATE", As.toISOString().slice(0, 10));
            break;
          case "comment":
            vs("COMMENT", As);
            break;
          case "lyrics":
            vs("LYRICS", As);
            break;
          case "trackNumber":
            vs("TRACKNUMBER", As.toString());
            break;
          case "tracksTotal":
            vs("TRACKTOTAL", As.toString());
            break;
          case "discNumber":
            vs("DISCNUMBER", As.toString());
            break;
          case "discsTotal":
            vs("DISCTOTAL", As.toString());
            break;
          case "beatsPerMinute":
            vs("BPM", As.toString());
            break;
          case "images":
            if (!fs) break;
            for (const ss of As) {
              const Qs = "coverFront" === ss.kind ? 3 : "coverBack" === ss.kind ? 4 : 0,
                fs = new Uint8Array(ss.mimeType.length);
              for (let ws = 0; ws < ss.mimeType.length; ws++) fs[ws] = ss.mimeType.charCodeAt(ws);
              const Ts = ws.od.encode(ss.description ?? ""),
                Ds = new Uint8Array(8 + fs.length + 4 + Ts.length + 16 + 4 + ss.data.length),
                Ks = (0, ws.sd)(Ds);
              Ks.setUint32(0, Qs, !1), Ks.setUint32(4, fs.length, !1), Ds.set(fs, 8), Ks.setUint32(8 + fs.length, Ts.length, !1), Ds.set(Ts, 12 + fs.length), Ks.setUint32(28 + fs.length + Ts.length, ss.data.length, !1), Ds.set(ss.data, 32 + fs.length + Ts.length);
              vs("METADATA_BLOCK_PICTURE", (0, ws.R)(Ds))
            }
            break;
          case "raw":
            break;
          default:
            (0, ws.I)(Hs)
        }
        if (Qs.raw)
          for (const ws in Qs.raw) {
            const ss = Qs.raw[ws] ?? Qs.raw[ws.toLowerCase()];
            if ("vendor" !== ws && null != ss && !Fs.includes(ws))
              if ("string" === typeof ss) vs(ws, ss);
              else if (Array.isArray(ss)) {
              if (ss.every((ss => "string" === typeof ss)))
                for (const Qs of ss) vs(ws, Qs)
            }
          }
        const Us = new Uint8Array(4);
        (0, ws.sd)(Us).setUint32(0, Fs.length, !0), Ts.splice(2, 0, Us);
        const as = Ts.reduce(((ss, Qs) => ss + Qs.length), 0),
          Bs = new Uint8Array(as);
        let Os = 0;
        for (const ws of Ts) Bs.set(ws, Os), Os += ws.length;
        return Bs
      },
      sQ = ss => {
        if (ss.length < 7) return null;
        if (11 !== ss[0] || 119 !== ss[1]) return null;
        const Qs = new Us.e(ss);
        Qs.skipBits(16), Qs.skipBits(16);
        const fs = Qs.readBits(2);
        if (3 === fs) return null;
        const Ts = Qs.readBits(6),
          ws = Qs.readBits(5);
        if (ws > 8) return null;
        const Ds = Qs.readBits(3),
          Ks = Qs.readBits(3);
        0 !== (1 & Ks) && 1 !== Ks && Qs.skipBits(2), 0 !== (4 & Ks) && Qs.skipBits(2), 2 === Ks && Qs.skipBits(2);
        return {
          fscod: fs,
          bsid: ws,
          bsmod: Ds,
          acmod: Ks,
          lfeon: Qs.readBits(1),
          bitRateCode: Math.floor(Ts / 2)
        }
      },
      QQ = new Uint8Array([5, 4, 65, 67, 45, 51]),
      fQ = new Uint8Array([5, 4, 69, 65, 67, 51]),
      TQ = [1, 2, 3, 6],
      wQ = ss => {
        if (ss.length < 6) return null;
        if (11 !== ss[0] || 119 !== ss[1]) return null;
        const Qs = new Us.e(ss);
        Qs.skipBits(16);
        const fs = Qs.readBits(2);
        if (Qs.skipBits(3), 0 !== fs && 2 !== fs) return null;
        const Ts = Qs.readBits(11),
          ws = Qs.readBits(2);
        let Ds, Fs = 0;
        3 === ws ? (Fs = Qs.readBits(2), Ds = 3) : Ds = Qs.readBits(2);
        const vs = Qs.readBits(3),
          Hs = Qs.readBits(1),
          as = Qs.readBits(5);
        if (as < 11 || as > 16) return null;
        const Bs = TQ[Ds];
        let Os;
        Os = ws < 3 ? Ks[ws] / 1e3 : ls[Fs] / 1e3;
        return {
          dataRate: Math.round((Ts + 1) * Os / (16 * Bs)),
          substreams: [{
            fscod: ws,
            fscod2: Fs,
            bsid: as,
            bsmod: 0,
            acmod: vs,
            lfeon: Hs,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      DQ = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      KQ = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      lQ = [16, 16, 20, 20, 0, 24, 24, 0],
      FQ = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      vQ = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      UQ = [32e3, 44100, 48e3, 0],
      HQ = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      aQ = [512, 1024, 2048, 4096],
      BQ = ss => {
        const Qs = OQ(ss),
          fs = (0, ws.sd)(ss);
        let Ts = Qs ? 4 * Math.ceil(Qs.frameSize / 4) : 0,
          Ds = null;
        for (; Ts + 4 <= ss.length && 1683496997 === fs.getUint32(Ts);) {
          const Qs = AQ(ss.subarray(Ts));
          if (!Qs) break;
          Ds ??= Qs, Ts += Qs.frameSize
        }
        if (Qs) return {
          frameSize: Ds ? Ts : Qs.frameSize,
          sampleRate: Qs.sampleRate,
          numberOfChannels: Qs.numberOfChannels,
          sampleCount: Qs.sampleCount,
          channelLayout: Qs.channelLayout,
          pcmResolution: Qs.pcmResolution,
          bitRate: Qs.bitRate,
          core: Qs,
          hasExtensions: null !== Ds
        };
        if (!Ds?.asset) return null;
        const {
          asset: Ks
        } = Ds;
        return {
          frameSize: Ts,
          sampleRate: Ks.sampleRate,
          numberOfChannels: Ks.numberOfChannels,
          sampleCount: Ks.sampleCount,
          channelLayout: Ks.channelLayout,
          pcmResolution: Ks.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      OQ = ss => {
        if (ss.length < 18) return null;
        if (127 !== ss[0] || 254 !== ss[1] || 128 !== ss[2] || 1 !== ss[3]) return null;
        const Qs = new Us.e(ss);
        if (Qs.skipBits(32), Qs.skipBits(1), 31 !== Qs.readBits(5)) return null;
        const fs = Qs.readBits(1),
          Ts = Qs.readBits(7) + 1;
        if (Ts % 8 !== 0) return null;
        const ws = Qs.readBits(14) + 1;
        if (ws < 96) return null;
        const Ds = Qs.readBits(6);
        if (Ds >= FQ.length) return null;
        const Ks = DQ[Qs.readBits(4)];
        if (0 === Ks) return null;
        const ls = KQ[Qs.readBits(5)];
        if (0 !== Qs.readBits(1)) return null;
        Qs.skipBits(4), Qs.skipBits(5);
        const Fs = Qs.readBits(2);
        if (3 === Fs) return null;
        Qs.skipBits(1), fs && Qs.skipBits(16), Qs.skipBits(7);
        const vs = lQ[Qs.readBits(3)];
        if (0 === vs) return null;
        const Hs = 0 !== Fs;
        return {
          frameSize: ws,
          sampleRate: Ks,
          numberOfChannels: FQ[Ds] + (Hs ? 1 : 0),
          sampleCount: 32 * Ts,
          channelLayout: vQ[Ds] | (Hs ? 8 : 0),
          amode: Ds,
          lfePresent: Hs,
          bitRate: ls,
          pcmResolution: vs
        }
      },
      AQ = ss => {
        if (ss.length < 10) return null;
        if (100 !== ss[0] || 88 !== ss[1] || 32 !== ss[2] || 37 !== ss[3]) return null;
        const Qs = new Us.e(ss);
        Qs.skipBits(32), Qs.skipBits(8);
        const fs = Qs.readBits(2),
          Ts = Qs.readBits(1),
          Ds = 8 + 4 * Ts,
          Ks = 16 + 4 * Ts;
        Qs.skipBits(Ds);
        const ls = Qs.readBits(Ks) + 1,
          Fs = {
            frameSize: ls,
            asset: null
          };
        if (!Qs.readBits(1)) return Fs;
        const vs = UQ[Qs.readBits(2)],
          Hs = 512 * (Qs.readBits(3) + 1);
        Qs.readBits(1) && Qs.skipBits(36);
        const as = Qs.readBits(3) + 1,
          Bs = Qs.readBits(3) + 1,
          Os = [];
        for (let ws = 0; ws < as; ws++) Os.push(Qs.readBits(fs + 1));
        for (const Us of Os) Qs.skipBits(8 * (0, ws.zc)(Us));
        if (Qs.readBits(1)) {
          Qs.skipBits(2);
          const ss = Qs.readBits(2) + 1 << 2,
            fs = Qs.readBits(2) + 1;
          Qs.skipBits(fs * ss)
        }
        for (let ws = 0; ws < Bs; ws++) Qs.skipBits(Ks);
        Qs.skipBits(9), Qs.skipBits(3), Qs.readBits(1) && Qs.skipBits(4), Qs.readBits(1) && Qs.skipBits(24), Qs.readBits(1) && Qs.skipBits(8 * (Qs.readBits(10) + 1));
        const As = Qs.readBits(5) + 1,
          Ms = HQ[Qs.readBits(4)],
          ys = Qs.readBits(8) + 1;
        let es = 0;
        if (Qs.readBits(1) && (ys > 2 && Qs.skipBits(1), ys > 6 && Qs.skipBits(1), Qs.readBits(1))) {
          const ss = Qs.readBits(2) + 1 << 2;
          es = Qs.readBits(ss)
        }
        return 0 === vs || Qs.getBitsLeft() < 0 ? Fs : {
          frameSize: ls,
          asset: {
            sampleRate: Ms,
            numberOfChannels: ys,
            sampleCount: Math.round(Hs * Ms / vs),
            channelLayout: es,
            pcmResolution: As
          }
        }
      },
      MQ = ss => {
        const Qs = new Uint8Array(20),
          fs = (0, ws.sd)(Qs);
        fs.setUint32(0, ss.sampleRate), fs.setUint32(4, ss.bitRate), fs.setUint32(8, ss.bitRate), Qs[12] = ss.pcmResolution;
        const Ts = ss.core && !ss.hasExtensions ? 1 : 0,
          Ds = new Us.e(Qs);
        return Ds.seekToByte(13), Ds.writeBits(2, Math.max(aQ.indexOf(ss.sampleCount), 0)), Ds.writeBits(5, Ts), Ds.writeBits(1, ss.core?.lfePresent ? 1 : 0), Ds.writeBits(6, ss.core?.amode ?? 0), Ds.writeBits(14, ss.core ? ss.core.frameSize - 1 : 0), Ds.writeBits(1, 0), Ds.writeBits(3, 0), Ds.writeBits(16, ss.channelLayout), Ds.writeBits(1, 0), Ds.writeBits(1, 0), Ds.writeBits(1, 0), Ds.writeBits(5, 0), Qs
      }
  },
  41981: (ss, Qs, fs) => {
    fs.d(Qs, {
      $: () => qs,
      B: () => ns,
      E: () => Gs,
      F: () => cs,
      H: () => Ns,
      K: () => ts,
      M: () => ds,
      Q: () => Ls,
      R: () => Zs,
      V: () => is,
      Z: () => Vs,
      c: () => Fs,
      f: () => Us,
      i: () => ls,
      l: () => ks,
      p: () => Ks,
      r: () => vs,
      u: () => Ds,
      x: () => as,
      z: () => Cs
    });
    var Ts = fs(41985),
      ws = fs(41947);
    const Ds = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      Ks = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      ls = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      Fs = [...ls, ...Ks],
      vs = ["webvtt"],
      Us = [{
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
      Hs = [{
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
      as = [{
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
      Bs = [{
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
      Os = ".01.01.01.01.00",
      As = ".0.110.01.01.01.0",
      Ms = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      ys = ["dtsc", "dtsh", "dtsl", "dtse"],
      es = [{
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
      ns = (ss, Qs, fs, Ts, Ds) => {
        if ("avc" === ss) {
          const ss = 100,
            Ds = Math.ceil(Qs / 16) * Math.ceil(fs / 16),
            Ks = Us.find((ss => Ds <= ss.maxMacroblocks && Ts <= ss.maxBitrate)) ?? (0, ws.mc)(Us),
            ls = Ks ? Ks.level : 0;
          return `avc1.${ss.toString(16).padStart(2,"0")}${"00"}${ls.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === ss) {
          const ss = "",
            Ds = 1,
            Ks = "6",
            ls = Qs * fs,
            Fs = Hs.find((ss => ls <= ss.maxPictureSize && Ts <= ss.maxBitrate)) ?? (0, ws.mc)(Hs),
            vs = "B0";
          return `hev1.${ss}${Ds}.${Ks}.${Fs.tier}${Fs.level}.${vs}`
        }
        if ("vp8" === ss) return "vp8";
        if ("vp9" === ss) {
          const ss = Qs * fs,
            Ds = "08";
          return `vp09.${"00"}.${(as.find((Qs=>ss<=Qs.maxPictureSize&&Ts<=Qs.maxBitrate))??(0,ws.mc)(as)).level.toString().padStart(2,"0")}.${Ds}`
        }
        if ("av1" === ss) {
          const ss = 0,
            Ds = Qs * fs,
            Ks = Bs.find((ss => Ds <= ss.maxPictureSize && Ts <= ss.maxBitrate)) ?? (0, ws.mc)(Bs),
            ls = "08";
          return `av01.${ss}.${Ks.level.toString().padStart(2,"0")}${Ks.tier}.${ls}`
        }
        if ("prores" === ss) {
          const ss = 2073600,
            ws = Math.pow(Qs * fs / ss, .95),
            Ks = es.filter((ss => ss.alpha === Ds));
          let ls = Ks[0].fourCc,
            Fs = 1 / 0;
          for (const {
              fourCc: Qs,
              bitrate: fs
            }
            of Ks) {
            const ss = Math.abs(fs * ws - Ts);
            ss < Fs && (Fs = ss, ls = Qs)
          }
          return ls
        }
        throw (0, ws.I)(ss), new TypeError(`Unhandled codec '${String(ss)}'.`)
      },
      Ns = ss => {
        const Qs = ss.split(".");
        return [1, 1, Number(Qs[1]), 2, 1, Number(Qs[2]), 3, 1, Number(Qs[3]), 4, 1, Qs[4] ? Number(Qs[4]) : 1]
      },
      cs = ss => {
        const Qs = ss.split("."),
          fs = Number(Qs[1]),
          Ts = Qs[2],
          ws = (fs << 5) + Number(Ts.slice(0, -1)),
          Ds = "H" === Ts.slice(-1) ? 1 : 0,
          Ks = Number(Qs[3]);
        return [129, ws, (Ds << 7) + ((8 === Ks ? 0 : 1) << 6) + ((12 === Ks ? 1 : 0) << 5) + ((Qs[4] ? Number(Qs[4]) : 0) << 4) + ((Qs[5] ? Number(Qs[5][0]) : 1) << 3) + ((Qs[5] ? Number(Qs[5][1]) : 1) << 2) + (Qs[5] ? Number(Qs[5][2]) : 0), 0]
      },
      Gs = ss => {
        const {
          codec: Qs,
          codecDescription: fs,
          colorSpace: Ds,
          avcCodecInfo: Ks,
          hevcCodecInfo: ls,
          vp9CodecInfo: Fs,
          av1CodecInfo: vs,
          proresFormat: Us
        } = ss;
        if ("avc" === Qs) {
          if ((0, ws.K)(null !== ss.avcType), Ks) {
            const Qs = new Uint8Array([Ks.avcProfileIndication, Ks.profileCompatibility, Ks.avcLevelIndication]);
            return `avc${ss.avcType}.${(0,ws.T)(Qs)}`
          }
          if (!fs || fs.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${ss.avcType}.${(0,ws.T)(fs.subarray(1,4))}`
        }
        if ("hevc" === Qs) {
          let ss, Qs, Ts, Ds, Ks, Fs;
          if (ls) ss = ls.generalProfileSpace, Qs = ls.generalProfileIdc, Ts = (0, ws.Lc)(ls.generalProfileCompatibilityFlags), Ds = ls.generalTierFlag, Ks = ls.generalLevelIdc, Fs = [...ls.generalConstraintIndicatorFlags];
          else {
            if (!fs || fs.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const ls = (0, ws.sd)(fs),
              vs = ls.getUint8(1);
            ss = vs >> 6 & 3, Qs = 31 & vs, Ts = (0, ws.Lc)(ls.getUint32(2)), Ds = vs >> 5 & 1, Ks = ls.getUint8(12), Fs = [];
            for (let ss = 0; ss < 6; ss++) Fs.push(ls.getUint8(6 + ss))
          }
          let vs = "hev1.";
          for (vs += ["", "A", "B", "C"][ss] + Qs, vs += ".", vs += Ts.toString(16).toUpperCase(), vs += ".", vs += 0 === Ds ? "L" : "H", vs += Ks; Fs.length > 0 && 0 === Fs[Fs.length - 1];) Fs.pop();
          return Fs.length > 0 && (vs += ".", vs += Fs.map((ss => ss.toString(16).toUpperCase())).join(".")), vs
        }
        if ("vp8" === Qs) return "vp8";
        if ("vp9" === Qs) {
          if (!Fs) {
            const Qs = ss.width * ss.height;
            let fs = (0, ws.mc)(as).level;
            for (const ss of as)
              if (Qs <= ss.maxPictureSize) {
                fs = ss.level;
                break
              } return `vp09.00.${fs.toString().padStart(2,"0")}.08`
          }
          let Qs = `vp09.${Fs.profile.toString().padStart(2,"0")}.${Fs.level.toString().padStart(2,"0")}.${Fs.bitDepth.toString().padStart(2,"0")}.${Fs.chromaSubsampling.toString().padStart(2,"0")}`;
          return Qs += `.${Fs.colourPrimaries.toString().padStart(2,"0")}.${Fs.transferCharacteristics.toString().padStart(2,"0")}.${Fs.matrixCoefficients.toString().padStart(2,"0")}.${Fs.videoFullRangeFlag.toString().padStart(2,"0")}`, Qs.endsWith(Os) && (Qs = Qs.slice(0, -15)), Qs
        }
        if ("av1" === Qs) {
          if (!vs) {
            const Qs = ss.width * ss.height;
            let fs = (0, ws.mc)(as).level;
            for (const ss of as)
              if (Qs <= ss.maxPictureSize) {
                fs = ss.level;
                break
              } return `av01.0.${fs.toString().padStart(2,"0")}M.08`
          }
          const Qs = vs.profile,
            fs = vs.level.toString().padStart(2, "0"),
            Ks = vs.tier ? "H" : "M",
            ls = vs.bitDepth.toString().padStart(2, "0"),
            Fs = vs.monochrome ? "1" : "0",
            Us = 100 * vs.chromaSubsamplingX + 10 * vs.chromaSubsamplingY + 1 * (vs.chromaSubsamplingX && vs.chromaSubsamplingY ? vs.chromaSamplePosition : 0);
          let Hs, Bs, Os, Ms;
          (0, Ts.n)(vs) ? (Hs = vs.colourPrimaries, Bs = vs.transferCharacteristics, Os = vs.matrixCoefficients, Ms = vs.videoFullRangeFlag) : (Hs = Ds?.primaries ? ws.g[Ds.primaries] : 1, Bs = Ds?.transfer ? ws.w[Ds.transfer] : 1, Os = Ds?.matrix ? ws.r[Ds.matrix] : 1, Ms = Ds?.fullRange ? 1 : 0);
          let ys = `av01.${Qs}.${fs}${Ks}.${ls}`;
          return ys += `.${Fs}.${Us.toString().padStart(3,"0")}`, ys += `.${Hs.toString().padStart(2,"0")}`, ys += `.${Bs.toString().padStart(2,"0")}`, ys += `.${Os.toString().padStart(2,"0")}`, ys += `.${Ms}`, ys.endsWith(As) && (ys = ys.slice(0, -17)), ys
        }
        if ("prores" === Qs) return Us ?? "apch";
        throw null !== Qs && (0, ws.I)(Qs), new TypeError(`Unhandled codec '${Qs}'.`)
      },
      Cs = (ss, Qs, fs) => {
        if ("aac" === ss) return Qs >= 2 && fs <= 24e3 ? "mp4a.40.29" : fs <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === ss) return "mp3";
        if ("opus" === ss) return "opus";
        if ("vorbis" === ss) return "vorbis";
        if ("flac" === ss) return "flac";
        if ("ac3" === ss) return "ac-3";
        if ("eac3" === ss) return "ec-3";
        if ("dts" === ss) return "dtsc";
        if (Ks.includes(ss)) return ss;
        throw new TypeError(`Unhandled codec '${ss}'.`)
      },
      ks = 48e3,
      hs = /^pcm-([usf])(\d+)(be)?$/,
      Zs = ss => {
        if ((0, ws.K)(Ks.includes(ss)), "ulaw" === ss) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === ss) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const Qs = hs.exec(ss);
        let fs;
        (0, ws.K)(Qs), fs = "u" === Qs[1] ? "unsigned" : "s" === Qs[1] ? "signed" : "float";
        return {
          dataType: fs,
          sampleSize: Number(Qs[2]) / 8,
          littleEndian: "be" !== Qs[3],
          silentValue: "pcm-u8" === ss ? 128 : 0
        }
      },
      Ls = ss => ss.startsWith("avc1") || ss.startsWith("avc3") ? "avc" : ss.startsWith("hev1") || ss.startsWith("hvc1") ? "hevc" : "vp8" === ss ? "vp8" : ss.startsWith("vp09") ? "vp9" : ss.startsWith("av01") ? "av1" : Ms.includes(ss) ? "prores" : "mp3" === ss || "mp4a.69" === ss || "mp4a.6B" === ss || "mp4a.6b" === ss || "mp4a.40.34" === ss ? "mp3" : ss.startsWith("mp4a.40.") || "mp4a.67" === ss ? "aac" : "opus" === ss || "Opus" === ss ? "opus" : "vorbis" === ss ? "vorbis" : "flac" === ss ? "flac" : "ac-3" === ss || "ac3" === ss ? "ac3" : "ec-3" === ss || "eac3" === ss ? "eac3" : ys.includes(ss) ? "dts" : "ulaw" === ss ? "ulaw" : "alaw" === ss ? "alaw" : hs.test(ss) ? ss : "webvtt" === ss ? "webvtt" : null,
      ds = ss => "avc" === ss ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === ss ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      ts = ss => "aac" === ss ? {
        aac: {
          format: "aac"
        }
      } : "opus" === ss ? {
        opus: {
          format: "opus"
        }
      } : {},
      rs = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Ms],
      us = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      Is = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      ps = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      xs = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      qs = (ss, Qs) => {
        if (!ss) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof ss) throw new TypeError("Video chunk metadata must be an object.");
        if (!ss.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ss.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ss.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!rs.some((Qs => ss.decoderConfig.codec.startsWith(Qs)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ss.decoderConfig.codedWidth) || ss.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(ss.decoderConfig.codedHeight) || ss.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== ss.decoderConfig.displayAspectWidth && (!Number.isInteger(ss.decoderConfig.displayAspectWidth) || ss.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== ss.decoderConfig.displayAspectHeight && (!Number.isInteger(ss.decoderConfig.displayAspectHeight) || ss.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== ss.decoderConfig.displayAspectWidth !== (void 0 !== ss.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== ss.decoderConfig.description && !(0, ws.Db)(ss.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== ss.decoderConfig.colorSpace) {
          const {
            colorSpace: Qs
          } = ss.decoderConfig;
          if ("object" !== typeof Qs) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const fs = Object.keys(ws.g);
          if (null != Qs.primaries && !fs.includes(Qs.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${fs.join(", ")}.`);
          const Ts = Object.keys(ws.w);
          if (null != Qs.transfer && !Ts.includes(Qs.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Ts.join(", ")}.`);
          const Ds = Object.keys(ws.r);
          if (null != Qs.matrix && !Ds.includes(Qs.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Ds.join(", ")}.`);
          if (null != Qs.fullRange && "boolean" !== typeof Qs.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (ss.decoderConfig.codec.startsWith("avc1") || ss.decoderConfig.codec.startsWith("avc3")) {
          if (!us.test(ss.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (ss.decoderConfig.codec.startsWith("hev1") || ss.decoderConfig.codec.startsWith("hvc1")) {
          if (!Is.test(ss.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (ss.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== ss.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (ss.decoderConfig.codec.startsWith("vp09")) {
          if (!ps.test(ss.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (ss.decoderConfig.codec.startsWith("av01")) {
          if (!xs.test(ss.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Ms.some((Qs => ss.decoderConfig.codec.startsWith(Qs))) && !Ms.some((Qs => ss.decoderConfig.codec === Qs))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Ms.join(", ")}.`);
        if (null !== Qs && Ls(ss.decoderConfig.codec) !== Qs) throw new TypeError(`Video chunk metadata decoder configuration codec string '${ss.decoderConfig.codec}' does not fit to the track codec '${Qs}'.`)
      },
      ms = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      is = (ss, Qs) => {
        if (!ss) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof ss) throw new TypeError("Audio chunk metadata must be an object.");
        if (!ss.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ss.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ss.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!ms.some((Qs => ss.decoderConfig.codec.startsWith(Qs)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ss.decoderConfig.sampleRate) || ss.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(ss.decoderConfig.numberOfChannels) || ss.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== ss.decoderConfig.description && !(0, ws.Db)(ss.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (ss.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== ss.decoderConfig.codec && "mp4a.6B" !== ss.decoderConfig.codec && "mp4a.6b" !== ss.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(ss.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (ss.decoderConfig.codec.startsWith("mp3") || ss.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== ss.decoderConfig.codec && "mp4a.69" !== ss.decoderConfig.codec && "mp4a.6B" !== ss.decoderConfig.codec && "mp4a.6b" !== ss.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (ss.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== ss.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (ss.decoderConfig.description && ss.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (ss.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== ss.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!ss.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (ss.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== ss.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const Qs = 42;
          if (!ss.decoderConfig.description || ss.decoderConfig.description.byteLength < Qs) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (ss.decoderConfig.codec.startsWith("ac-3") || ss.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== ss.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (ss.decoderConfig.codec.startsWith("ec-3") || ss.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== ss.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (ss.decoderConfig.codec.startsWith("dts")) {
          if (!ys.includes(ss.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${ys.join(", ")}.`)
        } else if ((ss.decoderConfig.codec.startsWith("pcm") || ss.decoderConfig.codec.startsWith("ulaw") || ss.decoderConfig.codec.startsWith("alaw")) && !Ks.includes(ss.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Ks.join(", ")}).`);
        if (null !== Qs && Ls(ss.decoderConfig.codec) !== Qs) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${ss.decoderConfig.codec}' does not fit to the track codec '${Qs}'.`)
      },
      Vs = ss => {
        if (!ss) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof ss) throw new TypeError("Subtitle metadata must be an object.");
        if (!ss.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof ss.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof ss.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42035: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => as,
      h: () => Hs,
      i: () => ys,
      j: () => Fs,
      m: () => es,
      p: () => vs,
      s: () => Ks
    });
    var Ts = fs(41981),
      ws = fs(41947),
      Ds = fs(42042);
    new Map, new Map;
    const Ks = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("Encoding config must be an object.");
        if (!Ts.u.includes(ss.codec)) throw new TypeError(`Invalid video codec '${ss.codec}'. Must be one of: ${Ts.u.join(", ")}.`);
        const Qs = ss.bitrate;
        if (void 0 === ss.quality && void 0 === Qs) throw new TypeError("config.quality must be provided.");
        if (void 0 !== ss.quality && void 0 !== Qs) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ss.quality && !(ss.quality instanceof as)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Qs && !(Qs instanceof as) && (!Number.isInteger(Qs) || Qs <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== ss.keyFrameInterval && (!Number.isFinite(ss.keyFrameInterval) || ss.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== ss.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(ss.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== ss.transform) {
          if ("object" !== typeof ss.transform || !ss.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== ss.transform.width && (!Number.isInteger(ss.transform.width) || ss.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== ss.transform.height && (!Number.isInteger(ss.transform.height) || ss.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== ss.transform.fit && !["fill", "contain", "cover"].includes(ss.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== ss.transform.width && void 0 !== ss.transform.height && void 0 === ss.transform.fit && !["fill", "contain", "cover"].includes(ss.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== ss.transform.fit && ["fill", "contain", "cover"].includes(ss.sizeChangeBehavior) && ss.transform.fit !== ss.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== ss.transform.rotate && ![0, 90, 180, 270].includes(ss.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== ss.transform.flip && "boolean" !== typeof ss.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== ss.transform.crop && (0, Ds.j)(ss.transform.crop, "config.transform."), void 0 !== ss.transform.process && "function" !== typeof ss.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== ss.transform.frameRate && (!Number.isFinite(ss.transform.frameRate) || ss.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== ss.transform.force && "boolean" !== typeof ss.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== ss.onEncodedPacket && "function" !== typeof ss.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ss.onEncoderConfig && "function" !== typeof ss.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ss.onEncodedSample && "function" !== typeof ss.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        ls(ss.codec, ss)
      },
      ls = (ss, Qs) => {
        if (!Qs || "object" !== typeof Qs) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== Qs.alpha && !["discard", "keep"].includes(Qs.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const fs = Qs.bitrateMode;
        if (void 0 !== fs && !["constant", "variable"].includes(fs)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Qs.latencyMode && !["quality", "realtime"].includes(Qs.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== Qs.fullCodecString && "string" !== typeof Qs.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Qs.fullCodecString && (0, Ts.Q)(Qs.fullCodecString) !== ss) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ss}).`);
        if (void 0 !== Qs.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(Qs.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== Qs.scalabilityMode && "string" !== typeof Qs.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== Qs.contentHint && "string" !== typeof Qs.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      Fs = ss => {
        const Qs = ss.bitrateMode,
          fs = ss.quality._toVideoRateControl(ss.codec, ss.width, ss.height, Qs),
          Ds = (Qs, fs, ws) => ({
            codec: ss.fullCodecString ?? (0, Ts.B)(ss.codec, ss.width, ss.height, ws, "keep" === ss.alpha),
            width: ss.width,
            height: ss.height,
            displayWidth: ss.squarePixelWidth,
            displayHeight: ss.squarePixelHeight,
            bitrate: Qs,
            bitrateMode: fs,
            alpha: ss.alpha ?? "discard",
            framerate: ss.framerate,
            latencyMode: ss.latencyMode,
            hardwareAcceleration: ss.hardwareAcceleration,
            scalabilityMode: ss.scalabilityMode,
            contentHint: ss.contentHint,
            ...(0, Ts.M)(ss.codec)
          }),
          Ks = [];
        return null !== fs.quantizer && Ks.push({
          config: Ds(void 0, "quantizer", fs.bitrate),
          quantizer: fs.quantizer
        }), "quantizer" !== fs.bitrateMode && Ks.push({
          config: Ds(fs.bitrate, fs.bitrateMode, fs.bitrate),
          quantizer: null
        }), (0, ws.K)(Ks.length > 0), Ks
      },
      vs = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("Encoding config must be an object.");
        if (!Ts.c.includes(ss.codec)) throw new TypeError(`Invalid audio codec '${ss.codec}'. Must be one of: ${Ts.c.join(", ")}.`);
        const Qs = ss.bitrate;
        if (void 0 === ss.quality && void 0 === Qs && !Ts.p.includes(ss.codec) && "flac" !== ss.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== ss.quality && void 0 !== Qs) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ss.quality && !(ss.quality instanceof as)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Qs && !(Qs instanceof as) && (!Number.isInteger(Qs) || Qs <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== ss.transform) {
          if ("object" !== typeof ss.transform || !ss.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== ss.transform.numberOfChannels && (!Number.isInteger(ss.transform.numberOfChannels) || ss.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== ss.transform.sampleRate && (!Number.isInteger(ss.transform.sampleRate) || ss.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== ss.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(ss.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== ss.transform.process && "function" !== typeof ss.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== ss.onEncodedPacket && "function" !== typeof ss.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ss.onEncoderConfig && "function" !== typeof ss.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ss.onEncodedSample && "function" !== typeof ss.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Us(ss.codec, ss)
      },
      Us = (ss, Qs) => {
        if (!Qs || "object" !== typeof Qs) throw new TypeError("Encoding options must be an object.");
        const fs = Qs.bitrateMode;
        if (void 0 !== fs && !["constant", "variable"].includes(fs)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Qs.fullCodecString && "string" !== typeof Qs.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Qs.fullCodecString && (0, Ts.Q)(Qs.fullCodecString) !== ss) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ss}).`)
      },
      Hs = ss => {
        const Qs = ss.bitrateMode;
        return {
          codec: ss.fullCodecString ?? (0, Ts.z)(ss.codec, ss.numberOfChannels, ss.sampleRate),
          numberOfChannels: ss.numberOfChannels,
          sampleRate: ss.sampleRate,
          bitrate: ss.quality?._toAudioBitrate(ss.codec),
          bitrateMode: ss.quality?._bitrateMode ?? Qs,
          ...(0, Ts.K)(ss.codec)
        }
      };
    class as {
      constructor(ss) {
        if ("number" !== typeof ss && "string" !== typeof ss || (ss = {
            quality: ss
          }), !ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.bitrateMode && !["constant", "variable"].includes(ss.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in ss) {
          if ("string" === typeof ss.quality ? !(ss.quality in Bs) : "number" !== typeof ss.quality || Number.isNaN(ss.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== ss.preferBitrate && "boolean" !== typeof ss.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in ss || "quantizer" in ss) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof ss.quality ? Bs[ss.quality] : ss.quality, this._preferBitrate = ss.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== ss.bitrate && (!Number.isInteger(ss.bitrate) || ss.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== ss.quantizer && (!Number.isInteger(ss.quantizer) || ss.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === ss.bitrate && void 0 === ss.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in ss) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = ss.bitrate, this._quantizer = ss.quantizer
        }
        this._bitrateMode = ss.bitrateMode
      }
      _toVideoRateControl(ss, Qs, fs, Ts) {
        const Ds = Os[ss];
        let Ks, ls = null,
          Fs = this._bitrateMode ?? Ts ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Ds)
            if (this._quantizer < Ds.min || this._quantizer > Ds.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${ss}'; must be between ${Ds.min} and ${Ds.max}.`)
            } else ls = this._quantizer, void 0 === this._bitrate && (Fs = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${ss}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Ds && !this._preferBitrate && ((0, ws.K)(void 0 !== this._quality), ls = (0, ws.Y)(Math.round((0, ws.pc)(Ds.worst, Ds.best, this._quality)), Ds.min, Ds.max));
        if (void 0 !== this._bitrate) Ks = this._bitrate;
        else {
          let Ts = this._quality;
          void 0 === Ts && ((0, ws.K)(null !== ls && Ds), Ts = (0, ws.Y)((ls - Ds.worst) / (Ds.best - Ds.worst), 0, 1)), Ks = Ms(ss, Qs, fs, As(Ts))
        }
        return {
          quantizer: ls,
          bitrate: Ks,
          bitrateMode: Fs
        }
      }
      _toVideoBitrate(ss, Qs, fs) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, ws.K)(void 0 !== this._quality), Ms(ss, Qs, fs, As(this._quality)))
      }
      _toAudioBitrate(ss) {
        if (Ts.p.includes(ss) || "flac" === ss) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const Qs = As(this._quality),
          fs = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [ss];
        if (!fs) throw new Error(`Unhandled codec: ${ss}`);
        let ws = fs * Qs;
        if ("aac" === ss) {
          ws = [96e3, 128e3, 16e4, 192e3].reduce(((ss, Qs) => Math.abs(Qs - ws) < Math.abs(ss - ws) ? Qs : ss))
        } else if ("opus" === ss || "vorbis" === ss) ws = Math.max(6e3, ws);
        else if ("mp3" === ss) {
          ws = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((ss, Qs) => Math.abs(Qs - ws) < Math.abs(ss - ws) ? Qs : ss))
        }
        return 1e3 * Math.round(ws / 1e3)
      }
    }
    const Bs = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Os = {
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
      As = ss => .3 * Math.exp(2.5538 * ss),
      Ms = (ss, Qs, fs, Ts) => {
        const ws = Qs * fs,
          Ds = 3e6,
          Ks = Ds * Math.pow(ws / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [ss] * Ts;
        return 1e3 * Math.ceil(Ks / 1e3)
      },
      ys = (ss, Qs) => "avc" === ss ? {
        avc: {
          quantizer: Qs
        }
      } : "hevc" === ss ? {
        hevc: {
          quantizer: Qs
        }
      } : "vp9" === ss ? {
        vp9: {
          quantizer: Qs
        }
      } : "av1" === ss ? {
        av1: {
          quantizer: Qs
        }
      } : void(0, ws.K)(!1),
      es = (ss, Qs) => void 0 !== ss ? ss : void 0 !== Qs ? Qs instanceof as ? Qs : new as({
        bitrate: Qs
      }) : void 0
  },
  41989: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds
    });
    var Ts, ws = fs(41947);
    ! function(ss) {
      ss[ss.Silent = 0] = "Silent", ss[ss.Errors = 1] = "Errors", ss[ss.Warnings = 2] = "Warnings", ss[ss.Info = 3] = "Info"
    }(Ts || (Ts = {}));
    class Ds {
      constructor() {}
      static get level() {
        return Ds._level
      }
      static set level(ss) {
        if (ss !== Ts.Silent && ss !== Ts.Errors && ss !== Ts.Warnings && ss !== Ts.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Ds._level = ss
      }
      static get _emitter() {
        return Ds._emitterInstance ??= new ws.m
      }
      static on(ss, Qs, fs) {
        return Ds._emitter.on(ss, Qs, fs)
      }
      static _error() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        Ds._emitter._emit("error", Qs), Ds._level >= Ts.Errors && console.error(...Qs)
      }
      static _warn() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        Ds._emitter._emit("warn", Qs), Ds._level >= Ts.Warnings && console.warn(...Qs)
      }
      static _info() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        Ds._emitter._emit("info", Qs), Ds._level >= Ts.Info && console.info(...Qs)
      }
    }
    Ds._level = Ts.Info, Ds._emitterInstance = null
  },
  42051: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => vs,
      e: () => Us,
      g: () => Fs,
      j: () => Hs,
      l: () => Ks
    });
    fs(41968);
    var Ts = fs(41981);
    fs(41947), fs(41999);
    var ws = fs(42029);
    fs(42042), fs(42035);
    fs(41985), fs(41989), "function" === typeof SuppressedError && SuppressedError;
    class Ds {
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
      async _flushAndClose(ss) {}
      close() {
        if (this._closingPromise) return;
        const ss = this._connectedTrack;
        if (!ss) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === ss.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== ss.output.state && "finalized" !== ss.output.state && ss.output._muxer.onTrackClose(ss)
        })()
      }
      async _flushOrWaitForOngoingClose(ss) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(ss), this._closed = !0
        })()
      }
    }
    class Ks extends Ds {
      constructor(ss) {
        if (super(), !Ts.u.includes(ss)) throw new TypeError(`Invalid video codec '${ss}'. Must be one of: ${Ts.u.join(", ")}.`);
        this._codec = ss
      }
    }
    const ls = (ss, Qs) => {
      if (ss.metadata.hasOnlyKeyPackets && "key" !== Qs.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class Fs extends Ks {
      constructor(ss) {
        super(ss)
      }
      add(ss, Qs) {
        if (!(ss instanceof ws.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (ss.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Qs && (!Qs || "object" !== typeof Qs)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), ls(this._connectedTrack, ss), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, ss, Qs)
      }
    }
    class vs extends Ds {
      constructor(ss) {
        if (super(), !Ts.c.includes(ss)) throw new TypeError(`Invalid audio codec '${ss}'. Must be one of: ${Ts.c.join(", ")}.`);
        this._codec = ss
      }
    }
    class Us extends vs {
      constructor(ss) {
        super(ss)
      }
      add(ss, Qs) {
        if (!(ss instanceof ws.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (ss.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Qs && (!Qs || "object" !== typeof Qs)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, ss, Qs)
      }
    }
    class Hs extends Ds {
      constructor(ss) {
        if (super(), !Ts.r.includes(ss)) throw new TypeError(`Invalid subtitle codec '${ss}'. Must be one of: ${Ts.r.join(", ")}.`);
        this._codec = ss
      }
    }
  },
  41954: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      e: () => Fs,
      h: () => ws,
      j: () => ls,
      k: () => Ks,
      m: () => vs
    });
    var Ts = fs(41947);
    class ws {
      constructor(ss, Qs) {
        if (this.data = ss, this.mimeType = Qs, !(ss instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof Qs) throw new TypeError("mimeType must be a string.")
      }
    }
    class Ds {
      constructor(ss, Qs, fs, Ts) {
        if (this.data = ss, this.mimeType = Qs, this.name = fs, this.description = Ts, !(ss instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== Qs && "string" !== typeof Qs) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== fs && "string" !== typeof fs) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== Ts && "string" !== typeof Ts) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const Ks = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("tags must be an object.");
        if (void 0 !== ss.title && "string" !== typeof ss.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== ss.description && "string" !== typeof ss.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== ss.artist && "string" !== typeof ss.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== ss.album && "string" !== typeof ss.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== ss.albumArtist && "string" !== typeof ss.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== ss.trackNumber && (!Number.isInteger(ss.trackNumber) || ss.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== ss.tracksTotal && (!Number.isInteger(ss.tracksTotal) || ss.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== ss.discNumber && (!Number.isInteger(ss.discNumber) || ss.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== ss.discsTotal && (!Number.isInteger(ss.discsTotal) || ss.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== ss.genre && "string" !== typeof ss.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== ss.date && (!(ss.date instanceof Date) || Number.isNaN(ss.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== ss.beatsPerMinute && (!Number.isInteger(ss.beatsPerMinute) || ss.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== ss.lyrics && "string" !== typeof ss.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== ss.images) {
          if (!Array.isArray(ss.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const Qs of ss.images) {
            if (!Qs || "object" !== typeof Qs) throw new TypeError("Each image in tags.images must be an object.");
            if (!(Qs.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof Qs.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(Qs.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== ss.comment && "string" !== typeof ss.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== ss.raw) {
          if (!ss.raw || "object" !== typeof ss.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const Qs of Object.values(ss.raw))
            if (null !== Qs && "string" !== typeof Qs && (!Array.isArray(Qs) || !Qs.every((ss => "string" === typeof ss))) && !(Qs instanceof Uint8Array) && !(Qs instanceof ws) && !(Qs instanceof Ds) && !(0, Ts.Xb)(Qs)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      ls = ss => void 0 === ss.title && void 0 === ss.description && void 0 === ss.artist && void 0 === ss.album && void 0 === ss.albumArtist && void 0 === ss.trackNumber && void 0 === ss.tracksTotal && void 0 === ss.discNumber && void 0 === ss.discsTotal && void 0 === ss.genre && void 0 === ss.beatsPerMinute && void 0 === ss.date && void 0 === ss.lyrics && (!ss.images || 0 === ss.images.length) && void 0 === ss.comment && (void 0 === ss.raw || 0 === Object.keys(ss.raw).length),
      Fs = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      vs = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("disposition must be an object.");
        if (void 0 !== ss.default && "boolean" !== typeof ss.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== ss.primary && "boolean" !== typeof ss.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== ss.forced && "boolean" !== typeof ss.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== ss.original && "boolean" !== typeof ss.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== ss.commentary && "boolean" !== typeof ss.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== ss.hearingImpaired && "boolean" !== typeof ss.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== ss.visuallyImpaired && "boolean" !== typeof ss.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  41947: (ss, Qs, fs) => {
    function Ts(ss) {
      if (!ss) throw new Error("Assertion failed.")
    }
    fs.d(Qs, {
      A: () => os,
      Ab: () => fQ,
      B: () => LQ,
      Cb: () => cQ,
      Db: () => ps,
      Dc: () => Vs,
      Dd: () => cs,
      Eb: () => OQ,
      F: () => ZQ,
      Hb: () => MQ,
      Hc: () => ns,
      I: () => zs,
      Ic: () => Ns,
      K: () => Ts,
      Kb: () => aQ,
      Lc: () => ms,
      Mc: () => Hs,
      N: () => is,
      Ob: () => DQ,
      Qc: () => sQ,
      R: () => GQ,
      Rb: () => ds,
      Rc: () => Ss,
      Sb: () => es,
      T: () => qs,
      U: () => Fs,
      Uc: () => Bs,
      Wb: () => kQ,
      Xb: () => YQ,
      Y: () => Xs,
      Yc: () => mQ,
      _b: () => eQ,
      ab: () => iQ,
      ad: () => bs,
      bd: () => Ws,
      cc: () => ys,
      d: () => xs,
      eb: () => nQ,
      ed: () => gs,
      g: () => ts,
      gc: () => UQ,
      gd: () => dQ,
      hc: () => hQ,
      i: () => FQ,
      ib: () => Is,
      ic: () => NQ,
      kd: () => Zs,
      m: () => zQ,
      mb: () => As,
      mc: () => Ms,
      ob: () => lQ,
      od: () => Ls,
      p: () => ls,
      pb: () => vs,
      pc: () => Rs,
      pd: () => EQ,
      qc: () => AQ,
      r: () => us,
      rc: () => Ps,
      sd: () => Cs,
      tb: () => Es,
      tc: () => Os,
      u: () => Ds,
      ub: () => QQ,
      v: () => KQ,
      vd: () => Gs,
      w: () => rs,
      wc: () => Ks,
      wd: () => jQ,
      xd: () => tQ,
      y: () => hs,
      yb: () => Ys,
      yc: () => CQ,
      zc: () => TQ,
      zd: () => VQ
    });
    const ws = Math.PI / 180,
      Ds = 180 / Math.PI,
      Ks = ss => {
        const Qs = (ss % 360 + 360) % 360;
        if (0 === Qs || 90 === Qs || 180 === Qs || 270 === Qs) return Qs;
        throw new Error(`Invalid rotation ${ss}.`)
      },
      ls = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      Fs = (ss, Qs, fs) => {
        const [Ts, ws, , Ds, Ks] = ss, ls = Math.abs(Ts) * Qs + Math.abs(Ds) * fs, Fs = Math.abs(ws) * Qs + Math.abs(Ks) * fs;
        return Os(Os(as(-Qs / 2, -fs / 2), ss), as(ls / 2, Fs / 2))
      },
      vs = ss => {
        const [Qs, fs] = ss, Ts = Math.atan2(fs, Us(ss) ? -Qs : Qs);
        return Ks(Ss(Ts * Ds, 90))
      },
      Us = ss => {
        const [Qs, fs, , Ts, ws] = ss;
        return Qs * ws - fs * Ts < 0
      },
      Hs = ss => {
        const Qs = ss * ws,
          fs = Math.round(Math.cos(Qs)),
          Ts = Math.round(Math.sin(Qs));
        return [fs, Ts, 0, -Ts, fs, 0, 0, 0, 1]
      },
      as = (ss, Qs) => [1, 0, 0, 0, 1, 0, ss, Qs, 1],
      Bs = (ss, Qs) => [ss, 0, 0, 0, Qs, 0, 0, 0, 1],
      Os = (ss, Qs) => {
        const fs = new Array(9);
        for (let Ts = 0; Ts < 3; Ts++)
          for (let ws = 0; ws < 3; ws++) fs[3 * Ts + ws] = ss[3 * Ts] * Qs[ws] + ss[3 * Ts + 1] * Qs[3 + ws] + ss[3 * Ts + 2] * Qs[6 + ws];
        return fs
      },
      As = (ss, Qs, fs, Ts) => ({
        rotation: Ks(ss + (Qs ? -fs : fs)),
        flip: Qs !== Ts
      }),
      Ms = ss => ss && ss[ss.length - 1],
      ys = ss => ss >= 0 && ss < 2 ** 32,
      es = ss => ss >= -(2 ** 31) && ss < 2 ** 31,
      ns = ss => {
        let Qs = 0;
        for (; 0 === ss.readBits(1) && Qs < 32;) Qs++;
        if (Qs >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << Qs) - 1 + ss.readBits(Qs)
      },
      Ns = ss => {
        const Qs = ns(ss);
        return 0 === (1 & Qs) ? -(Qs >> 1) : Qs + 1 >> 1
      },
      cs = (ss, Qs, fs, Ts) => {
        for (let ws = Qs; ws < fs; ws++) {
          const Qs = Math.floor(ws / 8);
          let Ds = ss[Qs];
          const Ks = 7 - (7 & ws);
          Ds &= ~(1 << Ks), Ds |= (Ts & 1 << fs - ws - 1) >> fs - ws - 1 << Ks, ss[Qs] = Ds
        }
      },
      Gs = ss => ss.constructor === Uint8Array ? ss : ArrayBuffer.isView(ss) ? new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength) : new Uint8Array(ss),
      Cs = ss => ss.constructor === DataView ? ss : ArrayBuffer.isView(ss) ? new DataView(ss.buffer, ss.byteOffset, ss.byteLength) : new DataView(ss),
      ks = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Qs = new Uint8Array(3 * ss.length);
          let fs = 0;
          for (let Ts = 0; Ts < ss.length; Ts++) {
            let ws = ss.charCodeAt(Ts);
            if (ws < 128) Qs[fs++] = ws;
            else if (ws < 2048) Qs[fs++] = 192 | ws >> 6, Qs[fs++] = 128 | 63 & ws;
            else if (ws < 55296 || ws > 57343) Qs[fs++] = 224 | ws >> 12, Qs[fs++] = 128 | ws >> 6 & 63, Qs[fs++] = 128 | 63 & ws;
            else {
              const Ds = Ts + 1 < ss.length ? ss.charCodeAt(Ts + 1) : 0;
              ws < 56320 && Ds >= 56320 && Ds <= 57343 ? (ws = 65536 + (ws - 55296 << 10) + (Ds - 56320), Ts++, Qs[fs++] = 240 | ws >> 18, Qs[fs++] = 128 | ws >> 12 & 63, Qs[fs++] = 128 | ws >> 6 & 63, Qs[fs++] = 128 | 63 & ws) : (Qs[fs++] = 239, Qs[fs++] = 191, Qs[fs++] = 189)
            }
          }
          return Qs.slice(0, fs)
        }
      },
      hs = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const Qs = ss.trim().toLowerCase();
          if ("utf-8" === Qs || "utf8" === Qs || "unicode-1-1-utf-8" === Qs) this.encoding = "utf-8";
          else if ("utf-16le" === Qs || "utf-16" === Qs) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== Qs) throw new RangeError(`The encoding label provided ('${ss}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(ss) {
          const Qs = ss ? Gs(ss) : new Uint8Array(0),
            fs = [];
          if ("utf-8" === this.encoding) {
            let ss = Qs.length >= 3 && 239 === Qs[0] && 187 === Qs[1] && 191 === Qs[2] ? 3 : 0;
            for (; ss < Qs.length;) {
              const Ts = Qs[ss];
              if (Ts < 128) {
                fs.push(Ts), ss++;
                continue
              }
              let ws, Ds;
              if (Ts >= 194 && Ts < 224) ws = 1, Ds = 31 & Ts;
              else if (Ts >= 224 && Ts < 240) ws = 2, Ds = 15 & Ts;
              else {
                if (!(Ts >= 240 && Ts < 245)) {
                  fs.push(65533), ss++;
                  continue
                }
                ws = 3, Ds = 7 & Ts
              }
              let Ks = 224 === Ts ? 160 : 240 === Ts ? 144 : 128,
                ls = 237 === Ts ? 159 : 244 === Ts ? 143 : 191,
                Fs = 1;
              for (; Fs <= ws; Fs++) {
                const fs = ss + Fs < Qs.length ? Qs[ss + Fs] : 0;
                if (fs < Ks || fs > ls) break;
                Ds = Ds << 6 | 63 & fs, Ks = 128, ls = 191
              }
              ss += Fs, Fs <= ws ? fs.push(65533) : Ds >= 65536 ? (Ds -= 65536, fs.push(55296 | Ds >> 10, 56320 | 1023 & Ds)) : fs.push(Ds)
            }
          } else {
            const ss = "utf-16le" === this.encoding,
              Ts = ss ? 255 : 254,
              ws = ss ? 254 : 255;
            let Ds = Qs.length >= 2 && Qs[0] === Ts && Qs[1] === ws ? 2 : 0;
            for (; Ds + 1 < Qs.length;) {
              const Ts = ss ? Qs[Ds] | Qs[Ds + 1] << 8 : Qs[Ds] << 8 | Qs[Ds + 1];
              if (Ds += 2, Ts >= 55296 && Ts <= 56319) {
                const ws = Ds + 1 < Qs.length ? ss ? Qs[Ds] | Qs[Ds + 1] << 8 : Qs[Ds] << 8 | Qs[Ds + 1] : -1;
                ws >= 56320 && ws <= 57343 ? (fs.push(Ts, ws), Ds += 2) : fs.push(65533)
              } else Ts >= 56320 && Ts <= 57343 ? fs.push(65533) : fs.push(Ts)
            }
            Ds < Qs.length && fs.push(65533)
          }
          let Ts = "";
          for (let ws = 0; ws < fs.length; ws += 8192) Ts += String.fromCharCode(...fs.slice(ws, ws + 8192));
          return Ts
        }
      },
      Zs = new hs,
      Ls = new ks,
      ds = ss => {
        for (let Qs = 0; Qs < ss.length; Qs++) {
          if (ss.charCodeAt(Qs) > 255) return !1
        }
        return !0
      },
      ts = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      rs = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      us = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      Is = ss => !ss || null == ss.primaries && null == ss.transfer && null == ss.matrix && null == ss.fullRange,
      ps = ss => ss instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ss instanceof SharedArrayBuffer || ArrayBuffer.isView(ss);
    class xs {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let ss;
        const Qs = new Promise((Qs => {
            let fs = !1;
            ss = () => {
              fs || (Qs(), this.pending--, fs = !0)
            }
          })),
          fs = this.currentPromise;
        return this.currentPromise = Qs, this.pending++, await fs, ss
      }
    }
    const qs = ss => [...ss].map((ss => ss.toString(16).padStart(2, "0"))).join(""),
      ms = ss => (ss = (ss = (ss = (ss = (ss = ss >> 1 & 1431655765 | (1431655765 & ss) << 1) >> 2 & 858993459 | (858993459 & ss) << 2) >> 4 & 252645135 | (252645135 & ss) << 4) >> 8 & 16711935 | (16711935 & ss) << 8) >> 16 & 65535 | (65535 & ss) << 16) >>> 0,
      is = (ss, Qs, fs) => {
        let Ts = 0,
          ws = ss.length - 1,
          Ds = -1;
        for (; Ts <= ws;) {
          const Ks = Ts + (ws - Ts + 1) / 2 | 0;
          fs(ss[Ks]) <= Qs ? (Ds = Ks, Ts = Ks + 1) : ws = Ks - 1
        }
        return Ds
      },
      Vs = () => {
        let ss, Qs;
        return {
          promise: new Promise(((fs, Ts) => {
            ss = fs, Qs = Ts
          })),
          resolve: ss,
          reject: Qs
        }
      },
      Es = (ss, Qs) => {
        for (let fs = ss.length - 1; fs >= 0; fs--)
          if (Qs(ss[fs])) return fs;
        return -1
      },
      zs = ss => {
        throw new Error(`Unexpected value: ${ss}`)
      },
      Ys = (ss, Qs, fs) => {
        const Ts = ss.getUint8(Qs),
          ws = ss.getUint8(Qs + 1),
          Ds = ss.getUint8(Qs + 2);
        return fs ? Ts | ws << 8 | Ds << 16 : Ts << 16 | ws << 8 | Ds
      },
      gs = (ss, Qs, fs, Ts) => {
        fs >>>= 0, fs &= 16777215, Ts ? (ss.setUint8(Qs, 255 & fs), ss.setUint8(Qs + 1, fs >>> 8 & 255), ss.setUint8(Qs + 2, fs >>> 16 & 255)) : (ss.setUint8(Qs, fs >>> 16 & 255), ss.setUint8(Qs + 1, fs >>> 8 & 255), ss.setUint8(Qs + 2, 255 & fs))
      },
      bs = (ss, Qs, fs, Ts) => {
        (fs = Xs(fs, -8388608, 8388607)) < 0 && (fs = fs + 16777216 & 16777215), gs(ss, Qs, fs, Ts)
      },
      Ws = (ss, Qs, fs, Ts) => {
        Ts ? (ss.setUint32(Qs + 0, fs, !0), ss.setInt32(Qs + 4, Math.floor(fs / 2 ** 32), !0)) : (ss.setInt32(Qs + 0, Math.floor(fs / 2 ** 32), !0), ss.setUint32(Qs + 4, fs, !0))
      },
      Xs = (ss, Qs, fs) => Math.max(Qs, Math.min(fs, ss)),
      Rs = (ss, Qs, fs) => ss + (Qs - ss) * fs,
      Ps = (ss, Qs) => ss - Math.floor(ss / Qs) * Qs,
      os = "und",
      Ss = (ss, Qs) => Math.round(ss / Qs) * Qs,
      sQ = (ss, Qs) => Math.round(ss * Qs) / Qs,
      QQ = (ss, Qs) => Math.floor(ss * Qs) / Qs,
      fQ = ss => {
        let Qs = 0;
        for (; ss;) Qs++, ss >>= 1;
        return Qs
      },
      TQ = ss => {
        let Qs = 0;
        for (; 0 !== ss;) ss &= ss - 1, Qs++;
        return Qs
      },
      wQ = /^[a-z]{3}$/,
      DQ = ss => wQ.test(ss),
      KQ = 1e6 * (1 + Number.EPSILON),
      lQ = (ss, Qs) => {
        const fs = ss < 0 ? -1 : 1;
        let Ts = 0,
          ws = 1,
          Ds = 1,
          Ks = 0,
          ls = ss = Math.abs(ss);
        for (;;) {
          const ss = Math.floor(ls),
            Fs = ss * Ds + Ts,
            vs = ss * Ks + ws;
          if (vs > Qs) return {
            num: fs * Ds,
            den: Ks
          };
          if (Ts = Ds, ws = Ks, Ds = Fs, Ks = vs, ls = 1 / (ls - ss), !isFinite(ls)) break
        }
        return {
          num: fs * Ds,
          den: Ks
        }
      };
    class FQ {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(ss) {
        return this.currentPromise = this.currentPromise.then(ss)
      }
    }
    let vQ = null;
    const UQ = () => null !== vQ ? vQ : vQ = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let HQ = null;
    const aQ = () => null !== HQ ? HQ : HQ = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let BQ = null;
    const OQ = () => null !== BQ ? BQ : BQ = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const AQ = ss => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${ss} is not available in this environment.` : `${ss} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      MQ = ss => ss instanceof DOMException && "QuotaExceededError" === ss.name && /reclaimed/i.test(ss.message),
      yQ = (async () => {})().constructor,
      eQ = ss => ss instanceof yQ || ss instanceof Promise || "function" === typeof ss?.then,
      nQ = (ss, Qs) => -1 !== ss ? ss : Qs,
      NQ = function*(ss) {
        for (const Qs in ss) {
          const fs = ss[Qs];
          void 0 !== fs && (yield {
            key: Qs,
            value: fs
          })
        }
      },
      cQ = ss => {
        switch (ss.toLowerCase()) {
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
      GQ = ss => {
        let Qs = "";
        for (let fs = 0; fs < ss.length; fs++) Qs += String.fromCharCode(ss[fs]);
        return btoa(Qs)
      },
      jQ = (ss, Qs) => {
        if (ss.length !== Qs.length) return !1;
        for (let fs = 0; fs < ss.length; fs++)
          if (ss[fs] !== Qs[fs]) return !1;
        return !0
      },
      CQ = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      kQ = ss => "number" === typeof ss && !Number.isNaN(ss),
      hQ = (ss, Qs) => {
        if (Qs.includes("://")) return Qs;
        if (ss.includes("://")) {
          const Qs = ss.indexOf("?"); - 1 !== Qs && (ss = ss.slice(0, Qs))
        }
        let fs;
        if (Qs.startsWith("/")) {
          const Ts = ss.indexOf("://");
          if (-1 === Ts) fs = Qs;
          else {
            const ws = ss.indexOf("/", Ts + 3);
            fs = -1 === ws ? ss + Qs : ss.slice(0, ws) + Qs
          }
        } else {
          const Ts = ss.lastIndexOf("/");
          fs = -1 === Ts ? Qs : ss.slice(0, Ts + 1) + Qs
        }
        let Ts = "";
        const ws = fs.indexOf("://");
        if (-1 !== ws) {
          const ss = fs.indexOf("/", ws + 3); - 1 !== ss && (Ts = fs.slice(0, ss), fs = fs.slice(ss))
        }
        const Ds = fs.split("/"),
          Ks = [];
        for (const ls of Ds) ".." === ls ? Ks.pop() : "." !== ls && Ks.push(ls);
        return Ts + Ks.join("/")
      },
      ZQ = (ss, Qs) => {
        let fs = -1,
          Ts = 1 / 0;
        for (let ws = 0; ws < ss.length; ws++) {
          const Ds = Qs(ss[ws]);
          Ds < Ts && (Ts = Ds, fs = ws)
        }
        return fs
      },
      LQ = (ss, Qs) => {
        let fs = -1,
          Ts = -1 / 0;
        for (let ws = 0; ws < ss.length; ws++) {
          const Ds = Qs(ss[ws]);
          Ds > Ts && (Ts = Ds, fs = ws)
        }
        return fs
      },
      dQ = ss => {
        Ts(Number.isInteger(ss.num)), Ts(Number.isInteger(ss.den)), Ts(0 !== ss.den);
        let Qs = Math.abs(ss.num),
          fs = Math.abs(ss.den);
        for (; 0 !== fs;) {
          const ss = Qs % fs;
          Qs = fs, fs = ss
        }
        const ws = Qs || 1;
        return {
          num: ss.num / ws,
          den: ss.den / ws
        }
      },
      tQ = (ss, Qs) => {
        if ("object" !== typeof ss || !ss) throw new TypeError(`${Qs} must be an object.`);
        if (!Number.isInteger(ss.left) || ss.left < 0) throw new TypeError(`${Qs}.left must be a non-negative integer.`);
        if (!Number.isInteger(ss.top) || ss.top < 0) throw new TypeError(`${Qs}.top must be a non-negative integer.`);
        if (!Number.isInteger(ss.width) || ss.width < 0) throw new TypeError(`${Qs}.width must be a non-negative integer.`);
        if (!Number.isInteger(ss.height) || ss.height < 0) throw new TypeError(`${Qs}.height must be a non-negative integer.`)
      };
    let JQ, rQ = 1;
    const uQ = new Map,
      IQ = new Map,
      pQ = () => "undefined" === typeof window,
      xQ = () => {
        const ss = new Map,
          Qs = new Map;
        self.onmessage = fs => {
          const Ts = fs.data;
          switch (Ts.type) {
            case "set-timeout": {
              const Qs = setTimeout((() => {
                ss.delete(Ts.timerId), self.postMessage({
                  type: "fire",
                  timerId: Ts.timerId
                })
              }), Ts.delay);
              ss.set(Ts.timerId, Qs)
            }
            break;
            case "set-interval": {
              const ss = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: Ts.timerId
                })
              }), Ts.delay);
              Qs.set(Ts.timerId, ss)
            }
            break;
            case "clear-timeout": {
              const Qs = ss.get(Ts.timerId);
              void 0 !== Qs && (clearTimeout(Qs), ss.delete(Ts.timerId))
            }
            break;
            case "clear-interval": {
              const ss = Qs.get(Ts.timerId);
              void 0 !== ss && (clearInterval(ss), Qs.delete(Ts.timerId))
            }
          }
        }
      },
      qQ = () => {
        if (JQ) return JQ;
        const ss = `(${xQ.toString()})();`,
          Qs = URL.createObjectURL(new Blob([ss], {
            type: "text/javascript"
          }));
        return JQ = new Worker(Qs), URL.revokeObjectURL(Qs), JQ.onmessage = ss => {
          const Qs = ss.data,
            fs = uQ.get(Qs.timerId);
          if (fs) return uQ.delete(Qs.timerId), void fs();
          const Ts = IQ.get(Qs.timerId);
          Ts && Ts()
        }, JQ
      },
      mQ = (ss, Qs) => {
        if (pQ()) return {
          id: setInterval(ss, Qs)
        };
        const fs = rQ++;
        return IQ.set(fs, (() => {
          ss()
        })), qQ().postMessage({
          type: "set-interval",
          timerId: fs,
          delay: Qs
        }), {
          id: fs
        }
      },
      iQ = ss => {
        pQ() ? clearInterval(ss.id) : (Ts("number" === typeof ss.id), IQ.delete(ss.id), qQ().postMessage({
          type: "clear-interval",
          timerId: ss.id
        }))
      },
      VQ = ss => new Promise((Qs => setTimeout(Qs, ss))),
      EQ = ss => Array.isArray(ss) ? ss : [ss];
    class zQ {
      constructor() {
        this._listeners = new Map
      }
      on(ss, Qs, fs) {
        this._listeners.has(ss) || this._listeners.set(ss, new Set);
        const Ts = {
          DH: Qs,
          once: fs?.once ?? !1
        };
        return this._listeners.get(ss).add(Ts), () => {
          this._listeners.get(ss)?.delete(Ts)
        }
      }
      _emit() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        const [Ts, ws] = Qs, Ds = this._listeners.get(Ts);
        if (Ds)
          for (const ls of Ds) {
            try {
              ls.DH(ws)
            } catch (Ks) {
              console.error(Ks)
            }
            ls.once && Ds.delete(ls)
          }
      }
    }
    const YQ = ss => null !== ss && "object" === typeof ss && Object.getPrototypeOf(ss) === Object.prototype && Object.values(ss).every((ss => "string" === typeof ss))
  },
  41959: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => mf,
      e: () => Vf,
      f: () => qf,
      i: () => pf,
      k: () => zf
    });
    var Ts = fs(41968),
      ws = fs(41981);
    var Ds;
    ! function(ss) {
      ss[ss.FrameCount = 1] = "FrameCount", ss[ss.FileSize = 2] = "FileSize", ss[ss.Toc = 4] = "Toc"
    }(Ds || (Ds = {}));
    var Ks = fs(41989),
      ls = fs(41947);
    class Fs {
      constructor(ss, Qs, fs, Ts, ws) {
        this.bytes = ss, this.view = Qs, this.offset = fs, this.start = Ts, this.end = ws, this.bufferPos = Ts - fs
      }
      static tempFromBytes(ss) {
        return new Fs(ss, (0, ls.sd)(ss), 0, 0, ss.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(ss) {
        this.bufferPos = ss - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(ss) {
        this.bufferPos += ss
      }
      slice(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - ss;
        if (ss < this.start || ss + Qs > this.end) throw new RangeError("Slicing outside of original slice.");
        return new Fs(this.bytes, this.view, this.offset, ss, ss + Qs)
      }
    }
    const vs = (ss, Qs) => {
        if (ss.filePos < ss.start || ss.filePos + Qs > ss.end) throw new RangeError(`Tried reading [${ss.filePos}, ${ss.filePos+Qs}), but slice is [${ss.start}, ${ss.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Us = (ss, Qs) => {
        vs(ss, Qs);
        const fs = ss.bytes.subarray(ss.bufferPos, ss.bufferPos + Qs);
        return ss.bufferPos += Qs, fs
      };
    var Hs, as;
    ! function(ss) {
      ss[ss.Unsynchronisation = 128] = "Unsynchronisation", ss[ss.ExtendedHeader = 64] = "ExtendedHeader", ss[ss.ExperimentalIndicator = 32] = "ExperimentalIndicator", ss[ss.Footer = 16] = "Footer"
    }(Hs || (Hs = {})),
    function(ss) {
      ss[ss.ISO_8859_1 = 0] = "ISO_8859_1", ss[ss.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ss[ss.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ss[ss.UTF_8 = 3] = "UTF_8"
    }(as || (as = {}));
    var Bs = fs(41954);
    class Os {
      constructor(ss) {
        this.mutex = new ls.d, this.trackTimestampInfo = new WeakMap, this.output = ss
      }
      onTrackClose(ss) {}
      validateTimestamp(ss, Qs, fs) {
        let Ts = this.trackTimestampInfo.get(ss);
        if (Ts) {
          if (fs && (Ts.maxTimestampBeforeLastKeyPacket = Ts.maxTimestamp), null !== Ts.maxTimestampBeforeLastKeyPacket && Qs < Ts.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Qs}s, but largest timestamp is ${Ts.maxTimestampBeforeLastKeyPacket}s.`);
          Ts.maxTimestamp = Math.max(Ts.maxTimestamp, Qs)
        } else {
          if (!fs) throw new Error("First packet must be a key packet.");
          Ts = {
            maxTimestamp: Qs,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(ss, Ts)
        }
      }
    }
    var As = fs(41985),
      Ms = fs(41976);
    var ys = fs(41999),
      es = fs(41994);
    class ns {
      constructor(ss) {
        this.writer = ss, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(ss) {
        this.helperView.setUint32(0, ss, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(ss) {
        this.helperView.setUint32(0, Math.floor(ss / 2 ** 32), !1), this.helperView.setUint32(4, ss, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(ss) {
        for (let Qs = 0; Qs < ss.length; Qs++) this.helperView.setUint8(Qs % 8, ss.charCodeAt(Qs)), Qs % 8 === 7 && this.writer.write(this.helper);
        ss.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, ss.length % 8))
      }
      writeBox(ss) {
        if (this.offsets.set(ss, this.writer.getPos()), ss.contents && !ss.children) this.writeBoxHeader(ss, ss.size ?? ss.contents.byteLength + 8), this.writer.write(ss.contents);
        else {
          const Qs = this.writer.getPos();
          if (this.writeBoxHeader(ss, 0), ss.contents && this.writer.write(ss.contents), ss.children)
            for (const ws of ss.children) ws && this.writeBox(ws);
          const fs = this.writer.getPos(),
            Ts = ss.size ?? fs - Qs;
          this.writer.seek(Qs), this.writeBoxHeader(ss, Ts), this.writer.seek(fs)
        }
      }
      writeBoxHeader(ss, Qs) {
        this.writeU32(ss.largeSize ? 1 : Qs), this.writeAscii(ss.type), ss.largeSize && this.writeU64(Qs)
      }
      measureBoxHeader(ss) {
        return 8 + (ss.largeSize ? 8 : 0)
      }
      patchBox(ss) {
        const Qs = this.offsets.get(ss);
        (0, ls.K)(void 0 !== Qs);
        const fs = this.writer.getPos();
        this.writer.seek(Qs), this.writeBox(ss), this.writer.seek(fs)
      }
      measureBox(ss) {
        if (ss.contents && !ss.children) {
          return this.measureBoxHeader(ss) + ss.contents.byteLength
        } {
          let Qs = this.measureBoxHeader(ss);
          if (ss.contents && (Qs += ss.contents.byteLength), ss.children)
            for (const fs of ss.children) fs && (Qs += this.measureBox(fs));
          return Qs
        }
      }
    }
    const Ns = new Uint8Array(8),
      cs = new DataView(Ns.buffer),
      Gs = ss => [(ss % 256 + 256) % 256],
      Cs = ss => (cs.setUint16(0, ss, !1), [Ns[0], Ns[1]]),
      ks = ss => (cs.setInt16(0, ss, !1), [Ns[0], Ns[1]]),
      hs = ss => (cs.setUint32(0, ss, !1), [Ns[1], Ns[2], Ns[3]]),
      Zs = ss => (cs.setUint32(0, ss, !1), [Ns[0], Ns[1], Ns[2], Ns[3]]),
      Ls = ss => (cs.setInt32(0, ss, !1), [Ns[0], Ns[1], Ns[2], Ns[3]]),
      ds = ss => (cs.setUint32(0, Math.floor(ss / 2 ** 32), !1), cs.setUint32(4, ss, !1), [Ns[0], Ns[1], Ns[2], Ns[3], Ns[4], Ns[5], Ns[6], Ns[7]]),
      ts = ss => (cs.setInt32(0, Math.floor(ss / 2 ** 32), !1), cs.setUint32(4, ss, !1), [Ns[0], Ns[1], Ns[2], Ns[3], Ns[4], Ns[5], Ns[6], Ns[7]]),
      rs = ss => (cs.setInt16(0, 256 * ss, !1), [Ns[0], Ns[1]]),
      us = ss => (cs.setInt32(0, 65536 * ss, !1), [Ns[0], Ns[1], Ns[2], Ns[3]]),
      Is = ss => (cs.setInt32(0, 2 ** 30 * ss, !1), [Ns[0], Ns[1], Ns[2], Ns[3]]),
      ps = (ss, Qs) => {
        const fs = [];
        let Ts = ss;
        do {
          let ss = 127 & Ts;
          Ts >>= 7, fs.length > 0 && (ss |= 128), fs.push(ss), void 0 !== Qs && Qs--
        } while (Ts > 0 || Qs);
        return fs.reverse()
      },
      xs = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const fs = Array(ss.length).fill(null).map(((Qs, fs) => ss.charCodeAt(fs)));
        return Qs && fs.push(0), fs
      },
      qs = ss => [us(ss[0]), us(ss[1]), Is(ss[2]), us(ss[3]), us(ss[4]), Is(ss[5]), us(ss[6]), us(ss[7]), Is(ss[8])],
      ms = (ss, Qs, fs) => ({
        type: ss,
        contents: Qs && new Uint8Array(Qs.flat(10)),
        children: fs
      }),
      is = (ss, Qs, fs, Ts, ws) => ms(ss, [Gs(Qs), hs(fs), Ts ?? []], ws),
      Vs = () => ms("styp", [xs("iso5"), Zs(0), xs("iso5"), xs("iso6"), xs("mp41"), xs("cmfc"), xs("dash")]),
      Es = (ss, Qs) => {
        const fs = Math.max(0, ss.minWrittenTimestamp);
        let Ts = Math.max(0, ss.maxWrittenEndTimestamp - fs);
        return Number.isFinite(Ts) || (Ts = 0), is("sidx", 1, 0, [Zs(1), Zs(af), ds(Of(fs, af)), ds(0), Cs(0), Cs(1), Zs(2147483647 & Qs), Zs(Of(Ts, af)), Zs(0)])
      },
      zs = ss => ({
        type: "mdat",
        largeSize: ss
      }),
      Ys = ss => ms("moov", void 0, [gs(ss.creationTime, ss.trackDatas), ...ss.trackDatas.map((Qs => bs(Qs, ss.creationTime))), ss.isFragmented ? rQ(ss.trackDatas) : null, WQ(ss)]),
      gs = (ss, Qs) => {
        const fs = Math.max(0, ...Qs.map((ss => Math.max(0, Of(Af(ss), af) + Of(ss.startTimestampOffset ?? 0, af))))),
          Ts = Math.max(0, ...Qs.map((ss => ss.track.id))) + 1,
          ws = !(0, ls.cc)(ss) || !(0, ls.cc)(fs),
          Ds = ws ? ds : Zs;
        return is("mvhd", +ws, 0, [Ds(ss), Ds(ss), Zs(af), Ds(fs), us(1), rs(1), Array(10).fill(0), qs(ls.p), Array(24).fill(0), Zs(Ts)])
      },
      bs = (ss, Qs) => {
        const fs = Bf(ss),
          Ts = null !== ss.startTimestampOffset && 0 !== ss.startTimestampOffset;
        return ms("trak", void 0, [Ws(ss, Qs), Ts ? Xs(ss) : null, Rs(ss, Qs), void 0 !== fs.name ? ms("udta", void 0, [ms("name", [...ls.od.encode(fs.name)])]) : null])
      },
      Ws = (ss, Qs) => {
        const fs = Math.max(0, Of(Af(ss), af) + Of(ss.startTimestampOffset ?? 0, af)),
          Ts = !(0, ls.cc)(Qs) || !(0, ls.cc)(fs),
          ws = Ts ? ds : Zs;
        let Ds;
        if ("video" === ss.type && ss.track.metadata.transformationMatrix) Ds = ss.track.metadata.transformationMatrix;
        else if ("video" === ss.type) {
          const {
            rotation: Qs,
            flip: fs
          } = ss.track.metadata, Ts = (0, ls.tc)((0, ls.Mc)(Qs ?? 0), (0, ls.Uc)(fs ? -1 : 1, 1));
          Ds = (0, ls.U)(Ts, ss.info.width, ss.info.height)
        } else Ds = ls.p;
        let Ks = 2;
        !1 !== ss.track.metadata.disposition?.default && (Ks |= 1);
        const Fs = "video" === ss.type ? 0 : "audio" === ss.type ? 1 : "subtitle" === ss.type ? 2 : (0, ls.I)(ss);
        return is("tkhd", +Ts, Ks, [ws(Qs), ws(Qs), Zs(ss.track.id), Zs(0), ws(fs), Array(8).fill(0), Cs(0), Cs(Fs), rs("audio" === ss.type ? 1 : 0), Cs(0), qs(Ds), us("video" === ss.type ? ss.info.width : 0), us("video" === ss.type ? ss.info.height : 0)])
      },
      Xs = ss => {
        const Qs = ss.startTimestampOffset;
        if ((0, ls.K)(null !== Qs), Qs > 0) {
          const fs = Of(Qs, af),
            Ts = Of(Af(ss), af),
            ws = !(0, ls.cc)(fs) || !(0, ls.cc)(Ts),
            Ds = ws ? ds : Zs,
            Ks = ws ? ts : Ls;
          return ms("edts", void 0, [is("elst", ws ? 1 : 0, 0, [Zs(2), Ds(fs), Ks(-1), us(1), Ds(Ts), Ks(0), us(1)])])
        } {
          const fs = Of(-Qs, ss.timescale),
            Ts = Math.max(0, Of(Af(ss), af) + Of(Qs, af)),
            ws = !(0, ls.Sb)(fs) || !(0, ls.cc)(Ts),
            Ds = ws ? ds : Zs,
            Ks = ws ? ts : Ls;
          return ms("edts", void 0, [is("elst", ws ? 1 : 0, 0, [Zs(1), Ds(Ts), Ks(fs), us(1)])])
        }
      },
      Rs = (ss, Qs) => ms("mdia", void 0, [Ps(ss, Qs), sQ(!0, os[ss.type], Ss[ss.type]), QQ(ss)]),
      Ps = (ss, Qs) => {
        const fs = Of(Af(ss), ss.timescale),
          Ts = !(0, ls.cc)(Qs) || !(0, ls.cc)(fs),
          ws = Ts ? ds : Zs;
        return is("mdhd", +Ts, 0, [ws(Qs), ws(Qs), Zs(ss.timescale), ws(fs), Cs(Ff(ss.track.metadata.languageCode ?? ls.A)), Cs(0)])
      },
      os = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      Ss = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      sQ = function(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return is("hdlr", 0, 0, [ss ? xs("mhlr") : Zs(0), xs(Qs), xs(Ts), Zs(0), Zs(0), xs(fs, !0)])
      },
      QQ = ss => ms("minf", void 0, [fQ[ss.type](), TQ(), KQ(ss)]),
      fQ = {
        video: () => is("vmhd", 0, 1, [Cs(0), Cs(0), Cs(0), Cs(0)]),
        audio: () => is("smhd", 0, 0, [Cs(0), Cs(0)]),
        subtitle: () => is("nmhd", 0, 0)
      },
      TQ = () => ms("dinf", void 0, [wQ()]),
      wQ = () => is("dref", 0, 0, [Zs(1)], [DQ()]),
      DQ = () => is("url ", 0, 1),
      KQ = ss => {
        const Qs = ss.compositionTimeOffsetTable.length > 1 || ss.compositionTimeOffsetTable.some((ss => 0 !== ss.sampleCompositionTimeOffset));
        return ms("stbl", void 0, [lQ(ss), kQ(ss), Qs ? tQ(ss) : null, Qs ? JQ(ss) : null, ZQ(ss), LQ(ss), dQ(ss), hQ(ss)])
      },
      lQ = ss => {
        let Qs;
        if ("video" === ss.type) Qs = FQ(ff(ss.track.source._codec, ss.info.decoderConfig.codec), ss);
        else if ("audio" === ss.type) {
          const fs = wf(ss.track.source._codec, ss.info.decoderConfig.codec, ss.muxer.isQuickTime);
          (0, ls.K)(fs), Qs = BQ(fs, ss)
        } else "subtitle" === ss.type && (Qs = CQ(Kf[ss.track.source._codec], ss));
        return (0, ls.K)(Qs), is("stsd", 0, 0, [Zs(1)], [Qs])
      },
      FQ = (ss, Qs) => ms(ss, [Array(6).fill(0), Cs(1), Cs(0), Cs(0), Array(12).fill(0), Cs(Qs.info.width), Cs(Qs.info.height), Zs(4718592), Zs(4718592), Zs(0), Cs(1), Gs(es.c.length), xs(es.c), Array(31 - es.c.length).fill(0), Cs(Qs.info.hasAlphaChannel ? 32 : 24), ks(65535)], [Tf[Qs.track.source._codec]?.(Qs) ?? null, UQ(Qs), (0, ls.ib)(Qs.info.decoderConfig.colorSpace) ? null : HQ(Qs), vQ(Qs)]),
      vQ = ss => 0 === ss.avgBitrate && 0 === ss.maxBitrate ? null : ms("btrt", [Zs(0), Zs(ss.maxBitrate), Zs(ss.avgBitrate)]),
      UQ = ss => ss.info.pixelAspectRatio.num === ss.info.pixelAspectRatio.den ? null : ms("pasp", [Zs(ss.info.pixelAspectRatio.num), Zs(ss.info.pixelAspectRatio.den)]),
      HQ = ss => {
        const Qs = ss.info.decoderConfig.colorSpace;
        return ms("colr", [xs(ss.muxer.isQuickTime ? "nclc" : "nclx"), Cs(null != Qs?.primaries ? ls.g[Qs.primaries] : 2), Cs(null != Qs?.transfer ? ls.w[Qs.transfer] : 2), Cs(null != Qs?.matrix ? ls.r[Qs.matrix] : 2), ss.muxer.isQuickTime ? [] : Gs((Qs?.fullRange ? 1 : 0) << 7)])
      },
      aQ = ss => {
        if (!ss.info.decoderConfig) return null;
        const Qs = ss.info.decoderConfig,
          fs = Qs.codec.split("."),
          Ts = Number(fs[1]),
          ws = Number(fs[2]),
          Ds = (Number(fs[3]) << 4) + ((fs[4] ? Number(fs[4]) : 1) << 1) + (fs[8] ? Number(fs[8]) : Number(Qs.colorSpace?.fullRange ?? 0)),
          Ks = fs[5] ? Number(fs[5]) : Qs.colorSpace?.primaries ? ls.g[Qs.colorSpace.primaries] : 1,
          Fs = fs[6] ? Number(fs[6]) : Qs.colorSpace?.transfer ? ls.w[Qs.colorSpace.transfer] : 1,
          vs = fs[7] ? Number(fs[7]) : Qs.colorSpace?.matrix ? ls.r[Qs.colorSpace.matrix] : 1;
        return is("vpcC", 1, 0, [Gs(Ts), Gs(ws), Gs(Ds), Gs(Ks), Gs(Fs), Gs(vs), Cs(0)])
      },
      BQ = (ss, Qs) => {
        let fs, Ts = 0,
          Ds = 16;
        const Ks = ws.p.includes(Qs.track.source._codec);
        if (Ks) {
          const ss = Qs.track.source._codec,
            {
              sampleSize: fs
            } = (0, ws.R)(ss);
          Ds = 8 * fs, Ds > 16 && (Ts = 1)
        }
        if (Qs.muxer.isQuickTime && (Ts = 1), 0 === Ts) fs = [Array(6).fill(0), Cs(1), Cs(Ts), Cs(0), Zs(0), Cs(Qs.info.numberOfChannels), Cs(Ds), Cs(0), Cs(0), Cs(Qs.info.sampleRate < 65536 ? Qs.info.sampleRate : 0), Cs(0)];
        else {
          const ss = Ks ? 0 : -2;
          fs = [Array(6).fill(0), Cs(1), Cs(Ts), Cs(0), Zs(0), Cs(Qs.info.numberOfChannels), Cs(Math.min(Ds, 16)), ks(ss), Cs(0), Cs(Qs.info.sampleRate < 65536 ? Qs.info.sampleRate : 0), Cs(0), Ks ? [Zs(1), Zs(Ds / 8), Zs(Qs.info.numberOfChannels * Ds / 8)] : [Zs(0), Zs(0), Zs(0)], Zs(2)]
        }
        return ms(ss, fs, [Df(Qs.track.source._codec, Qs.muxer.isQuickTime)?.(Qs) ?? null, vQ(Qs)])
      },
      OQ = ss => {
        let Qs;
        switch (ss.track.source._codec) {
          case "aac":
            Qs = 64;
            break;
          case "mp3":
            Qs = 107;
            break;
          case "vorbis":
            Qs = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${ss.track.source._codec}`)
        }
        let fs = [...Gs(Qs), ...Gs(21), ...hs(0), ...Zs(ss.maxBitrate), ...Zs(ss.avgBitrate)];
        if (ss.info.decoderConfig.description) {
          const Qs = (0, ls.vd)(ss.info.decoderConfig.description);
          fs = [...fs, ...Gs(5), ...ps(Qs.byteLength), ...Qs]
        }
        return fs = [...Cs(1), ...Gs(0), ...Gs(4), ...ps(fs.length), ...fs, ...Gs(6), ...Gs(1), ...Gs(2)], fs = [...Gs(3), ...ps(fs.length), ...fs], is("esds", 0, 0, fs)
      },
      AQ = ss => ms("wave", void 0, [MQ(ss), yQ(ss), ms("\0\0\0\0")]),
      MQ = ss => ms("frma", [xs(wf(ss.track.source._codec, ss.info.decoderConfig.codec, ss.muxer.isQuickTime))]),
      yQ = ss => {
        const {
          littleEndian: Qs
        } = (0, ws.R)(ss.track.source._codec);
        return ms("enda", [Cs(+Qs)])
      },
      eQ = ss => {
        let Qs = ss.info.numberOfChannels,
          fs = 3840,
          Ts = ss.info.sampleRate,
          ws = 0,
          Ds = 0,
          Ks = new Uint8Array(0);
        const Fs = ss.info.decoderConfig?.description;
        if (Fs) {
          (0, ls.K)(Fs.byteLength >= 18);
          const ss = (0, ls.vd)(Fs),
            vs = (0, As.kb)(ss);
          Qs = vs.outputChannelCount, fs = vs.preSkip, Ts = vs.inputSampleRate, ws = vs.outputGain, Ds = vs.channelMappingFamily, vs.channelMappingTable && (Ks = vs.channelMappingTable)
        }
        return ms("dOps", [Gs(0), Gs(Qs), Cs(fs), Zs(Ts), ks(ws), Gs(Ds), ...Ks])
      },
      nQ = ss => {
        const Qs = ss.info.decoderConfig?.description;
        (0, ls.K)(Qs);
        const fs = (0, ls.vd)(Qs);
        return is("dfLa", 0, 0, [...fs.subarray(4)])
      },
      NQ = ss => {
        const {
          littleEndian: Qs,
          sampleSize: fs
        } = (0, ws.R)(ss.track.source._codec);
        return is("pcmC", 0, 0, [Gs(+Qs), Gs(8 * fs)])
      },
      cQ = ss => {
        (0, ls.K)(ss.info.primingPacket);
        const Qs = (0, As.bb)(ss.info.primingPacket.data);
        if (!Qs) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const fs = new Uint8Array(3),
          Ts = new Ms.e(fs);
        return Ts.writeBits(2, Qs.fscod), Ts.writeBits(5, Qs.bsid), Ts.writeBits(3, Qs.bsmod), Ts.writeBits(3, Qs.acmod), Ts.writeBits(1, Qs.lfeon), Ts.writeBits(5, Qs.bitRateCode), Ts.writeBits(5, 0), ms("dac3", [...fs])
      },
      GQ = ss => {
        (0, ls.K)(ss.info.primingPacket);
        const Qs = (0, As.eb)(ss.info.primingPacket.data);
        if (!Qs) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let fs = 16;
        for (const Ks of Qs.substreams) fs += 23, Ks.numDepSub > 0 ? fs += 9 : fs += 1;
        const Ts = Math.ceil(fs / 8),
          ws = new Uint8Array(Ts),
          Ds = new Ms.e(ws);
        Ds.writeBits(13, Qs.dataRate), Ds.writeBits(3, Qs.substreams.length - 1);
        for (const Ks of Qs.substreams) Ds.writeBits(2, Ks.fscod), Ds.writeBits(5, Ks.bsid), Ds.writeBits(1, 0), Ds.writeBits(1, 0), Ds.writeBits(3, Ks.bsmod), Ds.writeBits(3, Ks.acmod), Ds.writeBits(1, Ks.lfeon), Ds.writeBits(3, 0), Ds.writeBits(4, Ks.numDepSub), Ks.numDepSub > 0 ? Ds.writeBits(9, Ks.chanLoc) : Ds.writeBits(1, 0);
        return ms("dec3", [...ws])
      },
      jQ = ss => {
        (0, ls.K)(ss.info.primingPacket);
        const Qs = (0, As.cb)(ss.info.primingPacket.data);
        if (!Qs) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return ms("ddts", [...(0, As.p)(Qs)])
      },
      CQ = (ss, Qs) => ms(ss, [Array(6).fill(0), Cs(1)], [lf[Qs.track.source._codec](Qs), vQ(Qs)]),
      kQ = ss => is("stts", 0, 0, [Zs(ss.timeToSampleTable.length), ss.timeToSampleTable.map((ss => [Zs(ss.sampleCount), Zs(ss.sampleDelta)]))]),
      hQ = ss => {
        if (ss.samples.every((ss => "key" === ss.type))) return null;
        const Qs = [...ss.samples.entries()].filter((ss => {
          let [, Qs] = ss;
          return "key" === Qs.type
        }));
        return is("stss", 0, 0, [Zs(Qs.length), Qs.map((ss => {
          let [Qs] = ss;
          return Zs(Qs + 1)
        }))])
      },
      ZQ = ss => is("stsc", 0, 0, [Zs(ss.compactlyCodedChunkTable.length), ss.compactlyCodedChunkTable.map((ss => [Zs(ss.firstChunk), Zs(ss.samplesPerChunk), Zs(1)]))]),
      LQ = ss => {
        if ("audio" === ss.type && ss.info.requiresPcmTransformation) {
          const {
            sampleSize: Qs
          } = (0, ws.R)(ss.track.source._codec);
          return is("stsz", 0, 0, [Zs(Qs * ss.info.numberOfChannels), Zs(ss.samples.reduce(((Qs, fs) => Qs + Of(fs.duration, ss.timescale)), 0))])
        }
        return is("stsz", 0, 0, [Zs(0), Zs(ss.samples.length), ss.samples.map((ss => Zs(ss.size)))])
      },
      dQ = ss => ss.finalizedChunks.length > 0 && (0, ls.mc)(ss.finalizedChunks).offset >= 2 ** 32 ? is("co64", 0, 0, [Zs(ss.finalizedChunks.length), ss.finalizedChunks.map((ss => ds(ss.offset)))]) : is("stco", 0, 0, [Zs(ss.finalizedChunks.length), ss.finalizedChunks.map((ss => Zs(ss.offset)))]),
      tQ = ss => is("ctts", 1, 0, [Zs(ss.compositionTimeOffsetTable.length), ss.compositionTimeOffsetTable.map((ss => [Zs(ss.sampleCount), Ls(ss.sampleCompositionTimeOffset)]))]),
      JQ = ss => {
        let Qs = 1 / 0,
          fs = -1 / 0,
          Ts = 1 / 0,
          ws = -1 / 0;
        (0, ls.K)(ss.compositionTimeOffsetTable.length > 0), (0, ls.K)(ss.samples.length > 0);
        for (let Ks = 0; Ks < ss.compositionTimeOffsetTable.length; Ks++) {
          const Ts = ss.compositionTimeOffsetTable[Ks];
          Qs = Math.min(Qs, Ts.sampleCompositionTimeOffset), fs = Math.max(fs, Ts.sampleCompositionTimeOffset)
        }
        for (let Ks = 0; Ks < ss.samples.length; Ks++) {
          const Qs = ss.samples[Ks];
          Ts = Math.min(Ts, Of(Qs.timestamp, ss.timescale)), ws = Math.max(ws, Of(Qs.timestamp + Qs.duration, ss.timescale))
        }
        const Ds = Math.max(-Qs, 0);
        return ws >= 2 ** 31 ? null : is("cslg", 0, 0, [Ls(Ds), Ls(Qs), Ls(fs), Ls(Ts), Ls(ws)])
      },
      rQ = ss => ms("mvex", void 0, ss.map(uQ)),
      uQ = ss => is("trex", 0, 0, [Zs(ss.track.id), Zs(1), Zs(0), Zs(0), Zs(0)]),
      IQ = (ss, Qs) => ms("moof", void 0, [pQ(ss), ...Qs.map(qQ)]),
      pQ = ss => is("mfhd", 0, 0, [Zs(ss)]),
      xQ = ss => {
        let Qs = 0,
          fs = 0;
        const Ts = "delta" === ss.type;
        return fs |= +Ts, Qs |= Ts ? 1 : 2, Qs << 24 | fs << 16
      },
      qQ = ss => ms("traf", void 0, [mQ(ss), iQ(ss), VQ(ss)]),
      mQ = ss => {
        (0, ls.K)(ss.currentChunk);
        let Qs = 0;
        Qs |= 8, Qs |= 16, Qs |= 32, Qs |= 131072;
        const fs = ss.currentChunk.samples[1] ?? ss.currentChunk.samples[0],
          Ts = {
            duration: fs.timescaleUnitsToNextSample,
            size: fs.size,
            flags: xQ(fs)
          };
        return is("tfhd", 0, 131128, [Zs(ss.track.id), Zs(Ts.duration), Zs(Ts.size), Zs(Ts.flags)])
      },
      iQ = ss => ((0, ls.K)(ss.currentChunk), is("tfdt", 1, 0, [ds(Of(ss.currentChunk.startTimestamp, ss.timescale))])),
      VQ = ss => {
        (0, ls.K)(ss.currentChunk);
        const Qs = ss.currentChunk.samples.map((ss => ss.timescaleUnitsToNextSample)),
          fs = ss.currentChunk.samples.map((ss => ss.size)),
          Ts = ss.currentChunk.samples.map(xQ),
          ws = ss.currentChunk.samples.map((Qs => Of(Qs.timestamp - Qs.decodeTimestamp, ss.timescale))),
          Ds = new Set(Qs),
          Ks = new Set(fs),
          Fs = new Set(Ts),
          vs = new Set(ws),
          Us = 2 === Fs.size && Ts[0] !== Ts[1],
          Hs = Ds.size > 1,
          as = Ks.size > 1,
          Bs = !Us && Fs.size > 1,
          Os = vs.size > 1 || [...vs].some((ss => 0 !== ss));
        let As = 0;
        return As |= 1, As |= 4 * +Us, As |= 256 * +Hs, As |= 512 * +as, As |= 1024 * +Bs, As |= 2048 * +Os, is("trun", 1, As, [Zs(ss.currentChunk.samples.length), Zs(ss.currentChunk.offset - ss.currentChunk.moofOffset || 0), Us ? Zs(Ts[0]) : [], ss.currentChunk.samples.map(((ss, Ds) => [Hs ? Zs(Qs[Ds]) : [], as ? Zs(fs[Ds]) : [], Bs ? Zs(Ts[Ds]) : [], Os ? Ls(ws[Ds]) : []]))])
      },
      EQ = ss => is("tfra", 1, 0, [Zs(ss.track.id), Zs(63), Zs(ss.finalizedChunks.length), ss.finalizedChunks.map((Qs => [ds(Of(Qs.samples[0].timestamp, ss.timescale)), ds(Qs.moofOffset), Zs(Qs.trafIndex + 1), Zs(1), Zs(1)]))]),
      zQ = () => is("mfro", 0, 0, [Zs(0)]),
      YQ = () => ms("vtte"),
      gQ = (ss, Qs, fs, Ts, ws) => ms("vttc", void 0, [null !== ws ? ms("vsid", [Ls(ws)]) : null, null !== fs ? ms("iden", [...ls.od.encode(fs)]) : null, null !== Qs ? ms("ctim", [...ls.od.encode((0, ys.h)(Qs))]) : null, null !== Ts ? ms("sttg", [...ls.od.encode(Ts)]) : null, ms("payl", [...ls.od.encode(ss)])]),
      bQ = ss => ms("vtta", [...ls.od.encode(ss)]),
      WQ = ss => {
        const Qs = [],
          fs = ss.format._options.metadataFormat ?? "auto",
          Ts = ss.output._metadataTags;
        if ("mdir" === fs || "auto" === fs && !ss.isQuickTime) {
          const ss = SQ(Ts);
          ss && Qs.push(ss)
        } else if ("mdta" === fs) {
          const ss = sf(Ts);
          ss && Qs.push(ss)
        } else("udta" === fs || "auto" === fs && ss.isQuickTime) && XQ(Qs, ss.output._metadataTags);
        return 0 === Qs.length ? null : ms("udta", void 0, Qs)
      },
      XQ = (ss, Qs) => {
        for (const {
            key: fs,
            value: Ts
          }
          of(0, ls.ic)(Qs)) switch (fs) {
          case "title":
            ss.push(RQ("\xa9nam", Ts));
            break;
          case "description":
            ss.push(RQ("\xa9des", Ts));
            break;
          case "artist":
            ss.push(RQ("\xa9ART", Ts));
            break;
          case "album":
            ss.push(RQ("\xa9alb", Ts));
            break;
          case "albumArtist":
            ss.push(RQ("albr", Ts));
            break;
          case "genre":
            ss.push(RQ("\xa9gen", Ts));
            break;
          case "date":
            ss.push(RQ("\xa9day", Ts.toISOString().slice(0, 10)));
            break;
          case "comment":
            ss.push(RQ("\xa9cmt", Ts));
            break;
          case "lyrics":
            ss.push(RQ("\xa9lyr", Ts));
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
            (0, ls.I)(fs)
        }
        if (Qs.raw)
          for (const fs in Qs.raw) {
            const Ts = Qs.raw[fs];
            null == Ts || 4 !== fs.length || ss.some((ss => ss.type === fs)) || ("string" === typeof Ts ? ss.push(RQ(fs, Ts)) : Ts instanceof Uint8Array && ss.push(ms(fs, Array.from(Ts))))
          }
      },
      RQ = (ss, Qs) => {
        const fs = ls.od.encode(Qs);
        return ms(ss, [Cs(fs.length), Cs(Ff("und")), Array.from(fs)])
      },
      PQ = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      oQ = (ss, Qs) => {
        const fs = [];
        for (const {
            key: Ts,
            value: ws
          }
          of(0, ls.ic)(ss)) switch (Ts) {
          case "title":
            fs.push({
              key: Qs ? "title" : "\xa9nam",
              value: Qf(ws)
            });
            break;
          case "description":
            fs.push({
              key: Qs ? "description" : "\xa9des",
              value: Qf(ws)
            });
            break;
          case "artist":
            fs.push({
              key: Qs ? "artist" : "\xa9ART",
              value: Qf(ws)
            });
            break;
          case "album":
            fs.push({
              key: Qs ? "album" : "\xa9alb",
              value: Qf(ws)
            });
            break;
          case "albumArtist":
            fs.push({
              key: Qs ? "album_artist" : "aART",
              value: Qf(ws)
            });
            break;
          case "comment":
            fs.push({
              key: Qs ? "comment" : "\xa9cmt",
              value: Qf(ws)
            });
            break;
          case "genre":
            fs.push({
              key: Qs ? "genre" : "\xa9gen",
              value: Qf(ws)
            });
            break;
          case "beatsPerMinute":
            Qs || fs.push({
              key: "tmpo",
              value: ms("data", [Zs(21), Zs(0), Cs(ws)])
            });
            break;
          case "lyrics":
            fs.push({
              key: Qs ? "lyrics" : "\xa9lyr",
              value: Qf(ws)
            });
            break;
          case "date":
            fs.push({
              key: Qs ? "date" : "\xa9day",
              value: Qf(ws.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const ss of ws) "coverFront" === ss.kind && fs.push({
              key: "covr",
              value: ms("data", [Zs(PQ[ss.mimeType] ?? 0), Zs(0), Array.from(ss.data)])
            });
            break;
          case "trackNumber":
            if (Qs) {
              const Qs = void 0 !== ss.tracksTotal ? `${ws}/${ss.tracksTotal}` : ws.toString();
              fs.push({
                key: "track",
                value: Qf(Qs)
              })
            } else fs.push({
              key: "trkn",
              value: ms("data", [Zs(0), Zs(0), Cs(0), Cs(ws), Cs(ss.tracksTotal ?? 0), Cs(0)])
            });
            break;
          case "discNumber":
            Qs || fs.push({
              key: "disc",
              value: ms("data", [Zs(0), Zs(0), Cs(0), Cs(ws), Cs(ss.discsTotal ?? 0), Cs(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, ls.I)(Ts)
        }
        if (ss.raw)
          for (const Ts in ss.raw) {
            const ws = ss.raw[Ts];
            null == ws || !Qs && 4 !== Ts.length || fs.some((ss => ss.key === Ts)) || ("string" === typeof ws ? fs.push({
              key: Ts,
              value: Qf(ws)
            }) : ws instanceof Uint8Array ? fs.push({
              key: Ts,
              value: ms("data", [Zs(0), Zs(0), Array.from(ws)])
            }) : ws instanceof Bs.h && fs.push({
              key: Ts,
              value: ms("data", [Zs(PQ[ws.mimeType] ?? 0), Zs(0), Array.from(ws.data)])
            }))
          }
        return fs
      },
      SQ = ss => {
        const Qs = oQ(ss, !1);
        return 0 === Qs.length ? null : is("meta", 0, 0, void 0, [sQ(!1, "mdir", "", "appl"), ms("ilst", void 0, Qs.map((ss => ms(ss.key, void 0, [ss.value]))))])
      },
      sf = ss => {
        const Qs = oQ(ss, !0);
        return 0 === Qs.length ? null : ms("meta", void 0, [sQ(!1, "mdta", ""), is("keys", 0, 0, [Zs(Qs.length)], Qs.map((ss => ms("mdta", [...ls.od.encode(ss.key)])))), ms("ilst", void 0, Qs.map(((ss, Qs) => {
          const fs = String.fromCharCode(...Zs(Qs + 1));
          return ms(fs, void 0, [ss.value])
        })))])
      },
      Qf = ss => ms("data", [Zs(1), Zs(0), ...ls.od.encode(ss)]),
      ff = (ss, Qs) => {
        switch (ss) {
          case "avc":
            return Qs.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return Qs
        }
      },
      Tf = {
        avc: ss => ss.info.decoderConfig && ms("avcC", [...(0, ls.vd)(ss.info.decoderConfig.description)]),
        hevc: ss => ss.info.decoderConfig && ms("hvcC", [...(0, ls.vd)(ss.info.decoderConfig.description)]),
        vp8: aQ,
        vp9: aQ,
        av1: ss => ms("av1C", (0, ws.F)(ss.info.decoderConfig.codec)),
        prores: null
      },
      wf = (ss, Qs, fs) => {
        switch (ss) {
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
            return Qs
        }
        if (fs) switch (ss) {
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
        } else switch (ss) {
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
      Df = (ss, Qs) => {
        switch (ss) {
          case "aac":
          case "mp3":
          case "vorbis":
            return OQ;
          case "opus":
            return eQ;
          case "flac":
            return nQ;
          case "ac3":
            return cQ;
          case "eac3":
            return GQ;
          case "dts":
            return jQ
        }
        if (Qs) switch (ss) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return AQ
        } else switch (ss) {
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
            return NQ
        }
        return null
      },
      Kf = {
        webvtt: "wvtt"
      },
      lf = {
        webvtt: ss => ms("vttC", [...ls.od.encode(ss.info.config.description)])
      },
      Ff = ss => {
        (0, ls.K)(3 === ss.length);
        let Qs = 0;
        for (let fs = 0; fs < 3; fs++) Qs <<= 5, Qs += ss.charCodeAt(fs) - 96;
        return Qs
      };
    var vf = fs(42005),
      Uf = fs(42013);
    const Hf = ss => {
        const Qs = ss.filePos,
          fs = Us(ss, 9),
          Ts = new Ms.e(fs);
        if (4095 !== Ts.readBits(12)) return null;
        Ts.skipBits(1);
        if (0 !== Ts.readBits(2)) return null;
        const ws = Ts.readBits(1),
          Ds = Ts.readBits(2) + 1,
          Ks = Ts.readBits(4);
        if (15 === Ks) return null;
        Ts.skipBits(1);
        const ls = Ts.readBits(3);
        if (0 === ls) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        Ts.skipBits(1), Ts.skipBits(1), Ts.skipBits(1), Ts.skipBits(1);
        const Fs = Ts.readBits(13);
        Ts.skipBits(11);
        const vs = Ts.readBits(2) + 1;
        if (1 !== vs) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let Hs = null;
        return 1 === ws ? ss.filePos -= 2 : Hs = Ts.readBits(16), {
          objectType: Ds,
          samplingFrequencyIndex: Ks,
          channelConfiguration: ls,
          frameLength: Fs,
          numberOfAacFrames: vs,
          crcCheck: Hs,
          startPos: Qs
        }
      },
      af = 57600,
      Bf = ss => {
        const Qs = {},
          fs = ss.track;
        return void 0 !== fs.metadata.name && (Qs.name = fs.metadata.name), Qs
      },
      Of = function(ss, Qs) {
        const fs = ss * Qs;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(fs) : fs
      },
      Af = ss => {
        if (0 === ss.samples.length) return 0;
        let Qs = 1 / 0,
          fs = -1 / 0;
        for (let Ts = 0; Ts < ss.samples.length; Ts++) {
          const ws = ss.samples[Ts];
          ws.timestamp < Qs && (Qs = ws.timestamp), ws.timestamp + ws.duration > fs && (fs = ws.timestamp + ws.duration)
        }
        return Qs === 1 / 0 ? 0 : fs - Qs
      };
    class Mf extends Os {
      constructor(ss, Qs) {
        super(ss), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new Uf.c, this.auxWriter = new vf.e(this.auxTarget, !1), this.auxBoxWriter = new ns(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, ls.Dc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = Qs, this.formatOptions = {
          ...Qs._options
        }, this.isQuickTime = Qs instanceof Vf, this.isCmaf = Qs instanceof mf, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (Qs instanceof mf ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const ss = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((ss => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : ss instanceof Uf.c)), this.boxWriter = new ns(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof Uf.c && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const ss = await this.output._getInitTarget(),
            Qs = new vf.e(ss, !0);
          Qs.start(), this.initWriter = Qs, this.initBoxWriter = new ns(Qs)
        }
        const Qs = this.output.tracks.some((ss => ss.isVideoTrack() && "avc" === ss.source._codec));
        {
          const ss = this.initBoxWriter ?? this.boxWriter;
          if ((0, ls.K)(ss), this.formatOptions.onFtyp && ss.writer.startTrackingWrites(), ss.writeBox((ss => {
              const Qs = 512;
              return ss.isQuickTime ? ms("ftyp", [xs("qt  "), Zs(Qs), xs("qt  ")]) : ss.fragmented ? ss.cmaf ? ms("ftyp", [xs("iso5"), Zs(Qs), xs("iso5"), xs("iso6"), xs("mp41"), xs("cmfc"), xs("dash")]) : ms("ftyp", [xs("iso5"), Zs(Qs), xs("iso5"), xs("iso6"), xs("mp41")]) : ms("ftyp", [xs("isom"), Zs(Qs), xs("isom"), ss.holdsAvc ? xs("avc1") : [], xs("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: Qs,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: Qs,
              start: fs
            } = ss.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(Qs, fs)
          }
          this.ftypSize = ss.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const fs of this.output.tracks)
            if (void 0 === fs.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, ls.K)(this.writer), (0, ls.K)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = zs(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const fs of this.output.tracks) fs.isVideoTrack() && fs.metadata.decoderConfig ? this.getVideoTrackData(fs, fs.metadata.primingPacket ?? null, {
          decoderConfig: fs.metadata.decoderConfig
        }) : fs.isAudioTrack() && fs.metadata.decoderConfig && this.getAudioTrackData(fs, fs.metadata.primingPacket ?? null, {
          decoderConfig: fs.metadata.decoderConfig
        });
        ss()
      }
      allTracksAreKnown() {
        for (const ss of this.output.tracks)
          if (!ss.source._closed && !this.trackDatas.some((Qs => Qs.track === ss))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const ss = this.trackDatas.map((ss => {
          if ("video" === ss.type) return ss.info.decoderConfig.codec;
          if ("audio" === ss.type) return ss.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [ss.track.source._codec]
        }));
        return (ss => {
          let Qs = (ss.hasVideo ? "video/" : ss.hasAudio ? "audio/" : "application/") + (ss.isQuickTime ? "quicktime" : "mp4");
          ss.codecStrings.length > 0 && (Qs += `; codecs="${[...new Set(ss.codecStrings)].join(", ")}"`);
          return Qs
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((ss => "video" === ss.type)),
          hasAudio: this.trackDatas.some((ss => "audio" === ss.type)),
          codecStrings: ss
        })
      }
      getVideoTrackData(ss, Qs, fs) {
        const Ts = this.trackDatas.find((Qs => Qs.track === ss));
        if (Ts) return Ts;
        (0, ws.$)(fs, ss.source._codec), (0, ls.K)(fs), (0, ls.K)(fs.decoderConfig);
        const Ds = {
          ...fs.decoderConfig
        };
        (0, ls.K)(void 0 !== Ds.codedWidth), (0, ls.K)(void 0 !== Ds.codedHeight);
        let Ks = !1;
        if ("avc" !== ss.source._codec || Ds.description) {
          if ("hevc" === ss.source._codec && !Ds.description) {
            if (!Qs) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const ss = (0, As.P)(Qs.data);
            if (!ss) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Ds.description = (0, As.rb)(ss), Ks = !0
          }
        } else {
          if (!Qs) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const ss = (0, As.I)(Qs.data);
          if (!ss) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Ds.description = (0, As.nb)(ss), Ks = !0
        }
        const Fs = (0, ls.ob)(1 / (ss.metadata.frameRate ?? af), 1e6).den,
          vs = Ds.displayAspectWidth,
          Us = Ds.displayAspectHeight,
          Hs = void 0 === vs || void 0 === Us ? {
            num: 1,
            den: 1
          } : (0, ls.gd)({
            num: vs * Ds.codedHeight,
            den: Us * Ds.codedWidth
          }),
          as = "ap4h" === Ds.codec || "ap4x" === Ds.codec,
          Bs = {
            muxer: this,
            track: ss,
            type: "video",
            info: {
              width: Ds.codedWidth,
              height: Ds.codedHeight,
              pixelAspectRatio: Hs,
              decoderConfig: Ds,
              requiresAnnexBTransformation: Ks,
              hasAlphaChannel: as
            },
            timescale: Fs,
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
            avgBitrate: ss.source._nominalBitrate ?? ss.metadata.averageBitrate ?? 0,
            maxBitrate: ss.source._nominalBitrate ?? ss.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(Bs), this.trackDatas.sort(((ss, Qs) => ss.track.id - Qs.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Bs
      }
      getAudioTrackData(ss, Qs, fs) {
        const Ds = this.trackDatas.find((Qs => Qs.track === ss));
        if (Ds) return Ds;
        (0, ws.V)(fs, ss.source._codec), (0, ls.K)(fs), (0, ls.K)(fs.decoderConfig);
        const Ks = {
          ...fs.decoderConfig
        };
        let vs = !1;
        if ("aac" === ss.source._codec && !Ks.description) {
          if (!Qs) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ss = Hf(Fs.tempFromBytes(Qs.data));
          if (!ss) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const fs = Ts.i[ss.samplingFrequencyIndex],
            ws = Ts.e[ss.channelConfiguration];
          if (void 0 === fs || void 0 === ws) throw new Error("Invalid ADTS frame header.");
          Ks.description = (0, Ts.l)({
            objectType: ss.objectType,
            outputSampleRate: fs,
            outputNumberOfChannels: ws
          }), vs = !0
        }
        if (!Qs) {
          if ("ac3" === ss.source._codec || "eac3" === ss.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === ss.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Us = {
          muxer: this,
          track: ss,
          type: "audio",
          info: {
            numberOfChannels: fs.decoderConfig.numberOfChannels,
            sampleRate: fs.decoderConfig.sampleRate,
            decoderConfig: Ks,
            requiresPcmTransformation: !this.isFragmented && ws.p.includes(ss.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: vs,
            primingPacket: Qs
          },
          timescale: Ks.sampleRate,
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
          avgBitrate: ss.source._nominalBitrate ?? ss.metadata.averageBitrate ?? 0,
          maxBitrate: ss.source._nominalBitrate ?? ss.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(Us), this.trackDatas.sort(((ss, Qs) => ss.track.id - Qs.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Us
      }
      getSubtitleTrackData(ss, Qs) {
        const fs = this.trackDatas.find((Qs => Qs.track === ss));
        if (fs) return fs;
        (0, ws.Z)(Qs), (0, ls.K)(Qs), (0, ls.K)(Qs.config);
        const Ts = {
          muxer: this,
          track: ss,
          type: "subtitle",
          info: {
            config: Qs.config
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
          avgBitrate: ss.source._nominalBitrate ?? ss.metadata.averageBitrate ?? 0,
          maxBitrate: ss.source._nominalBitrate ?? ss.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(Ts), this.trackDatas.sort(((ss, Qs) => ss.track.id - Qs.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Ts
      }
      async addEncodedVideoPacket(ss, Qs, fs) {
        const Ts = await this.mutex.acquire();
        try {
          const Ts = this.getVideoTrackData(ss, Qs, fs);
          let ws = Qs.data;
          if (Ts.info.requiresAnnexBTransformation) {
            const ss = [...(0, As.W)(ws)].map((ss => ws.subarray(ss.offset, ss.offset + ss.length)));
            if (0 === ss.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            ws = (0, As.w)(ss, 4)
          }
          this.validateTimestamp(Ts.track, Qs.timestamp, "key" === Qs.type);
          const Ds = this.createSampleForTrack(Ts, ws, Qs.timestamp, Qs.duration, Qs.type);
          await this.registerSample(Ts, Ds)
        } finally {
          Ts()
        }
      }
      async addEncodedAudioPacket(ss, Qs, fs) {
        const Ts = await this.mutex.acquire();
        try {
          const Ts = this.getAudioTrackData(ss, Qs, fs);
          let Ds = Qs.data;
          if (Ts.info.requiresAdtsStripping) {
            const ss = Hf(Fs.tempFromBytes(Ds));
            if (!ss) throw new Error("Expected ADTS frame, didn't get one.");
            const Qs = null === ss.crcCheck ? 7 : 9;
            Ds = Ds.subarray(Qs)
          }
          this.validateTimestamp(Ts.track, Qs.timestamp, "key" === Qs.type);
          let Ks = Qs.timestamp,
            ls = Qs.duration;
          if (Ts.info.requiresPcmTransformation) {
            const ss = (0, ws.R)(Ts.info.decoderConfig.codec).sampleSize * Ts.info.numberOfChannels;
            if (ls = Ds.byteLength / ss / Ts.info.sampleRate, null !== Ts.info.expectedNextPcmPacketTimestamp) {
              const ss = Ks - Ts.info.expectedNextPcmPacketTimestamp;
              if (ss < .01) Ks = Ts.info.expectedNextPcmPacketTimestamp;
              else {
                const Qs = await this.padWithSilence(Ts, Ts.info.expectedNextPcmPacketTimestamp, ss);
                Ks = Ts.info.expectedNextPcmPacketTimestamp + Qs
              }
            }
            Ts.info.expectedNextPcmPacketTimestamp = Ks + ls
          }
          const vs = this.createSampleForTrack(Ts, Ds, Ks, ls, Qs.type);
          await this.registerSample(Ts, vs)
        } finally {
          Ts()
        }
      }
      async padWithSilence(ss, Qs, fs) {
        const Ts = Of(fs, ss.timescale);
        if (fs = Ts / ss.timescale, Ts > 0) {
          const {
            sampleSize: Ds,
            silentValue: Ks
          } = (0, ws.R)(ss.info.decoderConfig.codec), ls = Ts * ss.info.numberOfChannels, Fs = new Uint8Array(Ds * ls).fill(Ks), vs = this.createSampleForTrack(ss, new Uint8Array(Fs.buffer), Qs, fs, "key");
          await this.registerSample(ss, vs)
        }
        return fs
      }
      async addSubtitleCue(ss, Qs, fs) {
        const Ts = await this.mutex.acquire();
        try {
          const Ts = this.getSubtitleTrackData(ss, fs);
          this.validateTimestamp(Ts.track, Qs.timestamp, !0), "webvtt" === ss.source._codec && (Ts.cueQueue.push(Qs), await this.processWebVTTCues(Ts, Qs.timestamp))
        } finally {
          Ts()
        }
      }
      async processWebVTTCues(ss, Qs) {
        for (; ss.cueQueue.length > 0;) {
          ss.lastCueEndTimestamp ??= Math.min(0, ss.cueQueue[0].timestamp);
          const fs = new Set([]);
          for (const vs of ss.cueQueue)(0, ls.K)(vs.timestamp <= Qs), (0, ls.K)(ss.lastCueEndTimestamp <= vs.timestamp + vs.duration), fs.add(Math.max(vs.timestamp, ss.lastCueEndTimestamp)), fs.add(vs.timestamp + vs.duration);
          const Ts = [...fs].sort(((ss, Qs) => ss - Qs)),
            ws = Ts[0],
            Ds = Ts[1] ?? ws;
          if (Qs < Ds) break;
          if (ss.lastCueEndTimestamp < ws) {
            this.auxWriter.seek(0);
            const Qs = YQ();
            this.auxBoxWriter.writeBox(Qs);
            const fs = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              Ts = this.createSampleForTrack(ss, fs, ss.lastCueEndTimestamp, ws - ss.lastCueEndTimestamp, "key");
            await this.registerSample(ss, Ts), ss.lastCueEndTimestamp = ws
          }
          this.auxWriter.seek(0);
          for (let Qs = 0; Qs < ss.cueQueue.length; Qs++) {
            const fs = ss.cueQueue[Qs];
            if (fs.timestamp >= Ds) break;
            ys.i.lastIndex = 0;
            const Ts = ys.i.test(fs.text),
              Ks = fs.timestamp + fs.duration;
            let ls = ss.cueToSourceId.get(fs);
            if (void 0 === ls && Ds < Ks && (ls = ss.nextSourceId++, ss.cueToSourceId.set(fs, ls)), fs.notes) {
              const ss = bQ(fs.notes);
              this.auxBoxWriter.writeBox(ss)
            }
            const Fs = gQ(fs.text, Ts ? ws : null, fs.identifier ?? null, fs.settings ?? null, ls ?? null);
            this.auxBoxWriter.writeBox(Fs), Ks === Ds && ss.cueQueue.splice(Qs--, 1)
          }
          const Ks = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            Fs = this.createSampleForTrack(ss, Ks, ws, Ds - ws, "key");
          await this.registerSample(ss, Fs), ss.lastCueEndTimestamp = Ds
        }
      }
      createSampleForTrack(ss, Qs, fs, Ts, ws) {
        return {
          timestamp: fs,
          decodeTimestamp: fs,
          duration: Ts,
          data: Qs,
          size: Qs.byteLength,
          type: ws,
          timescaleUnitsToNextSample: Of(Ts, ss.timescale)
        }
      }
      processTimestamps(ss, Qs) {
        if (0 === ss.timestampProcessingQueue.length) return;
        if ("audio" === ss.type && ss.info.requiresPcmTransformation) {
          (0, ls.K)(!this.isFragmented), ss.startTimestampOffset ??= ss.timestampProcessingQueue[0].timestamp;
          let Qs = 0;
          for (let fs = 0; fs < ss.timestampProcessingQueue.length; fs++) {
            const Ts = ss.timestampProcessingQueue[fs];
            Qs += Of(Ts.duration, ss.timescale)
          }
          if (0 === ss.timeToSampleTable.length) ss.timeToSampleTable.push({
            sampleCount: Qs,
            sampleDelta: 1
          });
          else {
            (0, ls.mc)(ss.timeToSampleTable).sampleCount += Qs
          }
          return void(ss.timestampProcessingQueue.length = 0)
        }
        const fs = ss.timestampProcessingQueue.map((ss => ss.timestamp)).sort(((ss, Qs) => ss - Qs));
        this.isFragmented ? ss.startTimestampOffset ??= Math.min(fs[0], 0) : ss.startTimestampOffset ??= fs[0];
        for (let Ts = 0; Ts < ss.timestampProcessingQueue.length; Ts++) {
          const Qs = ss.timestampProcessingQueue[Ts];
          Qs.decodeTimestamp = fs[Ts];
          const ws = Of(Qs.timestamp - Qs.decodeTimestamp, ss.timescale),
            Ds = Of(Qs.duration, ss.timescale);
          if (null !== ss.lastTimescaleUnits) {
            (0, ls.K)(ss.lastSample);
            const fs = Of(Qs.decodeTimestamp, ss.timescale, !1),
              Ts = Math.round(fs - ss.lastTimescaleUnits);
            if ((0, ls.K)(Ts >= 0), ss.lastTimescaleUnits += Ts, ss.lastSample.timescaleUnitsToNextSample = Ts, !this.isFragmented) {
              let Qs = (0, ls.mc)(ss.timeToSampleTable);
              if ((0, ls.K)(Qs), 1 === Qs.sampleCount) {
                Qs.sampleDelta = Ts;
                const fs = ss.timeToSampleTable[ss.timeToSampleTable.length - 2];
                fs && fs.sampleDelta === Ts && (fs.sampleCount++, ss.timeToSampleTable.pop(), Qs = fs)
              } else Qs.sampleDelta !== Ts && (Qs.sampleCount--, ss.timeToSampleTable.push(Qs = {
                sampleCount: 1,
                sampleDelta: Ts
              }));
              Qs.sampleDelta === Ds ? Qs.sampleCount++ : ss.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Ds
              });
              const fs = (0, ls.mc)(ss.compositionTimeOffsetTable);
              (0, ls.K)(fs), fs.sampleCompositionTimeOffset === ws ? fs.sampleCount++ : ss.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: ws
              })
            }
          } else ss.lastTimescaleUnits = Of(Qs.decodeTimestamp, ss.timescale, !1), this.isFragmented || (ss.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Ds
          }), ss.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: ws
          }));
          ss.lastSample = Qs
        }
        if (ss.timestampProcessingQueue.length = 0, (0, ls.K)(ss.lastSample), (0, ls.K)(null !== ss.lastTimescaleUnits), void 0 !== Qs && 0 === ss.lastSample.timescaleUnitsToNextSample) {
          (0, ls.K)("key" === Qs.type);
          const fs = Of(Qs.timestamp, ss.timescale, !1),
            Ts = Math.round(fs - ss.lastTimescaleUnits);
          ss.lastSample.timescaleUnitsToNextSample = Ts
        }
      }
      async registerSample(ss, Qs) {
        "key" === Qs.type && this.processTimestamps(ss, Qs), ss.timestampProcessingQueue.push(Qs), this.isFragmented ? (ss.sampleQueue.push(Qs), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(ss, Qs) : await this.addSampleToTrack(ss, Qs)
      }
      async addSampleToTrack(ss, Qs) {
        if (!this.isFragmented && (ss.samples.push(Qs), "reserve" === this.fastStart)) {
          const Qs = ss.track.metadata.maximumPacketCount;
          if ((0, ls.K)(void 0 !== Qs), ss.samples.length > Qs) throw new Error(`Track #${ss.track.id} has already reached the maximum packet count (${Qs}). Either add less packets or increase the maximum packet count.`)
        }
        let fs = !1;
        if (ss.currentChunk) {
          ss.currentChunk.startTimestamp = Math.min(ss.currentChunk.startTimestamp, Qs.timestamp);
          const Ts = Qs.timestamp - ss.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const ws = this.trackDatas.every((fs => {
              if (ss === fs) return "key" === Qs.type;
              const Ts = fs.sampleQueue[0];
              return Ts ? "key" === Ts.type : fs.closed
            }));
            Ts >= this.minimumFragmentDuration && ws && Qs.timestamp > this.maxWrittenTimestamp && (fs = !0, await this.finalizeFragment())
          } else fs = Ts >= .5
        } else fs = !0;
        fs && (ss.currentChunk && await this.finalizeCurrentChunk(ss), ss.currentChunk = {
          startTimestamp: Qs.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, ls.K)(ss.currentChunk), ss.currentChunk.samples.push(Qs), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, Qs.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, Qs.timestamp + Qs.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, Qs.timestamp))
      }
      async finalizeCurrentChunk(ss) {
        if ((0, ls.K)(!this.isFragmented), (0, ls.K)(this.writer), !ss.currentChunk) return;
        ss.finalizedChunks.push(ss.currentChunk), this.finalizedChunks.push(ss.currentChunk);
        let Qs = ss.currentChunk.samples.length;
        if ("audio" === ss.type && ss.info.requiresPcmTransformation && (Qs = ss.currentChunk.samples.reduce(((Qs, fs) => Qs + Of(fs.duration, ss.timescale)), 0)), 0 !== ss.compactlyCodedChunkTable.length && (0, ls.mc)(ss.compactlyCodedChunkTable).samplesPerChunk === Qs || ss.compactlyCodedChunkTable.push({
            firstChunk: ss.finalizedChunks.length,
            samplesPerChunk: Qs
          }), "in-memory" !== this.fastStart) {
          ss.currentChunk.offset = this.writer.getPos();
          for (const Qs of ss.currentChunk.samples)(0, ls.K)(Qs.data), this.writer.write(Qs.data), Qs.data = null;
          await this.writer.flush()
        } else ss.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, ls.K)(this.isFragmented), ss || this.allTracksAreKnown()) ss: for (;;) {
          let Qs = null,
            fs = 1 / 0;
          for (const ws of this.trackDatas) {
            if (!ss && 0 === ws.sampleQueue.length && !ws.closed) break ss;
            ws.sampleQueue.length > 0 && ws.sampleQueue[0].timestamp < fs && (Qs = ws, fs = ws.sampleQueue[0].timestamp)
          }
          if (!Qs) break;
          const Ts = Qs.sampleQueue.shift();
          await this.addSampleToTrack(Qs, Ts)
        }
      }
      async finalizeFragment() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, ls.K)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const ss = this.initBoxWriter ?? this.boxWriter;
          (0, ls.K)(ss), this.formatOptions.onMoov && ss.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const Qs = Ys(this);
          if (ss.writeBox(Qs), this.formatOptions.onMoov) {
            const {
              data: Qs,
              start: fs
            } = ss.writer.stopTrackingWrites();
            this.formatOptions.onMoov(Qs, fs)
          }
          if (this.isCmaf) {
            (0, ls.K)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new ns(this.writer);
            const ss = this.boxWriter.measureBox(Vs()),
              Qs = this.boxWriter.measureBox(Es(this, 0));
            this.segmentHeaderSize = ss + Qs, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, ls.K)(this.writer), (0, ls.K)(this.boxWriter);
        const Qs = this.trackDatas.filter((ss => ss.currentChunk));
        if (0 === Qs.length) return void(ss && await this.writer.flush());
        const fs = this.nextFragmentNumber++,
          Ts = IQ(fs, Qs),
          ws = this.writer.getPos(),
          Ds = ws + this.boxWriter.measureBox(Ts);
        let Ks = Ds + 8,
          Fs = 1 / 0;
        for (let Bs = 0; Bs < Qs.length; Bs++) {
          const ss = Qs[Bs];
          (0, ls.K)(ss.currentChunk), (0, ls.K)(null !== ss.startTimestampOffset), ss.currentChunk.offset = Ks, ss.currentChunk.moofOffset = ws, ss.currentChunk.trafIndex = Bs, ss.currentChunk.startTimestamp -= ss.startTimestampOffset;
          for (const Qs of ss.currentChunk.samples) Ks += Qs.size, Qs.timestamp -= ss.startTimestampOffset, Qs.decodeTimestamp -= ss.startTimestampOffset;
          Fs = Math.min(Fs, ss.currentChunk.startTimestamp)
        }
        const vs = Ks - Ds,
          Us = vs >= 2 ** 32;
        if (Us)
          for (const ls of Qs) ls.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const Hs = IQ(fs, Qs);
        if (this.boxWriter.writeBox(Hs), this.formatOptions.onMoof) {
          const {
            data: ss,
            start: Qs
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(ss, Qs, Fs)
        }(0, ls.K)(this.writer.getPos() === Ds), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const as = zs(Us);
        as.size = vs, this.boxWriter.writeBox(as), this.writer.seek(Ds + (Us ? 16 : 8));
        for (const ls of Qs)
          for (const ss of ls.currentChunk.samples) this.writer.write(ss.data), ss.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: ss,
            start: Qs
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(ss, Qs)
        }
        for (const ls of Qs) ls.finalizedChunks.push(ls.currentChunk), this.finalizedChunks.push(ls.currentChunk), ls.currentChunk = null;
        ss && await this.writer.flush()
      }
      async registerSampleFastStartReserve(ss, Qs) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(ss, Qs)) : ss.sampleQueue.push(Qs)
      }
      async createFastStartReserveMdat() {
        (0, ls.K)(this.writer), (0, ls.K)(this.boxWriter), this.ensureOneEnabledTrack();
        const ss = Ys(this),
          Qs = this.boxWriter.measureBox(ss) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, ls.K)(null !== this.ftypSize), this.writer.seek(this.ftypSize + Qs), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = zs(!0), this.boxWriter.writeBox(this.mdat);
        for (const fs of this.trackDatas) {
          for (const ss of fs.sampleQueue) await this.addSampleToTrack(fs, ss);
          fs.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, ls.K)("reserve" === this.fastStart);
        let ss = 0;
        for (const Qs of this.trackDatas) {
          const fs = Qs.track.metadata.maximumPacketCount;
          (0, ls.K)(void 0 !== fs), ss += 8 * Math.ceil(2 / 3 * fs), ss += 4 * fs, ss += 8 * Math.ceil(2 / 3 * fs), ss += 12 * Math.ceil(2 / 3 * fs), ss += 4 * fs, ss += 8 * fs
        }
        return ss
      }
      async onTrackClose(ss) {
        const Qs = await this.mutex.acquire(),
          fs = this.trackDatas.find((Qs => Qs.track === ss));
        fs && (fs.closed = !0, "subtitle" === fs.type && "webvtt" === ss.source._codec && await this.processWebVTTCues(fs, 1 / 0), this.processTimestamps(fs)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), Qs()
      }
      ensureOneEnabledTrack() {
        for (const ss of ["video", "audio", "subtitle"]) {
          const Qs = this.trackDatas.filter((Qs => Qs.type === ss));
          if (0 === Qs.length) continue;
          if (!Qs.some((ss => !1 !== ss.track.metadata.disposition?.default))) {
            const ss = Qs[0];
            ss.track.metadata.disposition = {
              ...ss.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, ls.K)(this.isFragmented);
        const ss = await this.mutex.acquire();
        try {
          for (const ss of this.trackDatas) "subtitle" === ss.type && "webvtt" === ss.track.source._codec && await this.processWebVTTCues(ss, 1 / 0), this.processTimestamps(ss);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          ss()
        }
      }
      async finalize() {
        const ss = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const fs of this.trackDatas) fs.closed = !0, "subtitle" === fs.type && "webvtt" === fs.track.source._codec && await this.processWebVTTCues(fs, 1 / 0), this.processTimestamps(fs);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const fs of this.trackDatas) {
            await this.finalizeCurrentChunk(fs);
            const ss = Af(fs);
            if (ss > 0) {
              let Qs = 0;
              for (const ss of fs.samples) Qs += ss.size;
              fs.avgBitrate = Math.round(8 * Qs / ss)
            } else fs.avgBitrate = 0;
            let Qs = 0,
              Ts = 0,
              ws = 0;
            for (let Ds = 0; Ds < fs.samples.length; Ds++) {
              const ss = fs.samples[Ds];
              for (Ts += ss.size; ss.decodeTimestamp - fs.samples[Qs].decodeTimestamp >= 1;) Ts -= fs.samples[Qs].size, Qs++;
              ws = Math.max(ws, Ts)
            }
            if (fs.maxBitrate = 8 * ws, null !== fs.startTimestampOffset)
              for (let Ds = 0; Ds < fs.samples.length; Ds++) {
                const ss = fs.samples[Ds];
                ss.timestamp -= fs.startTimestampOffset, ss.decodeTimestamp -= fs.startTimestampOffset
              }
          }
        if ((0, ls.K)(this.writer), (0, ls.K)(this.boxWriter), "in-memory" === this.fastStart) {
          let ss;
          this.mdat = zs(!1);
          for (let fs = 0; fs < 2; fs++) {
            const Qs = Ys(this),
              fs = this.boxWriter.measureBox(Qs);
            ss = this.boxWriter.measureBox(this.mdat);
            let Ts = this.writer.getPos() + fs + ss;
            for (const ws of this.finalizedChunks) {
              ws.offset = Ts;
              for (const {
                  data: Qs
                }
                of ws.samples)(0, ls.K)(Qs), Ts += Qs.byteLength, ss += Qs.byteLength
            }
            if (Ts < 2 ** 32) break;
            ss >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const Qs = Ys(this);
          if (this.boxWriter.writeBox(Qs), this.formatOptions.onMoov) {
            const {
              data: ss,
              start: Qs
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ss, Qs)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = ss, this.boxWriter.writeBox(this.mdat);
          for (const fs of this.finalizedChunks)
            for (const ss of fs.samples)(0, ls.K)(ss.data), this.writer.write(ss.data), ss.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: ss,
              start: Qs
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ss, Qs)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const ss = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(Vs()), this.boxWriter.writeBox(Es(this, ss))
          } else {
            const ss = this.writer.getPos(),
              fs = (Qs = this.trackDatas, ms("mfra", void 0, [...Qs.map(EQ), zQ()]));
            this.boxWriter.writeBox(fs);
            const Ts = this.writer.getPos() - ss;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(Ts)
          }
        else {
          (0, ls.K)(this.mdat);
          const ss = this.boxWriter.offsets.get(this.mdat);
          (0, ls.K)(void 0 !== ss);
          const Qs = this.writer.getPos() - ss;
          if (this.mdat.size = Qs, this.mdat.largeSize = Qs >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: ss,
              start: Qs
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ss, Qs)
          }
          const fs = Ys(this);
          if ("reserve" === this.fastStart) {
            (0, ls.K)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(fs);
            const ss = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: ss
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(fs);
          if (this.formatOptions.onMoov) {
            const {
              data: ss,
              start: Qs
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ss, Qs)
          }
        }
        var Qs;
        ss()
      }
    }
    class yf {
      constructor(ss) {
        this.value = ss
      }
    }
    class ef {
      constructor(ss) {
        this.value = ss
      }
    }
    class nf {
      constructor(ss) {
        this.value = ss
      }
    }
    class Nf {
      constructor(ss) {
        this.value = ss
      }
    }
    var Gf;
    ! function(ss) {
      ss[ss.EBML = 440786851] = "EBML", ss[ss.EBMLVersion = 17030] = "EBMLVersion", ss[ss.EBMLReadVersion = 17143] = "EBMLReadVersion", ss[ss.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", ss[ss.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", ss[ss.DocType = 17026] = "DocType", ss[ss.DocTypeVersion = 17031] = "DocTypeVersion", ss[ss.DocTypeReadVersion = 17029] = "DocTypeReadVersion", ss[ss.Void = 236] = "Void", ss[ss.Segment = 408125543] = "Segment", ss[ss.SeekHead = 290298740] = "SeekHead", ss[ss.Seek = 19899] = "Seek", ss[ss.SeekID = 21419] = "SeekID", ss[ss.SeekPosition = 21420] = "SeekPosition", ss[ss.Duration = 17545] = "Duration", ss[ss.Info = 357149030] = "Info", ss[ss.TimestampScale = 2807729] = "TimestampScale", ss[ss.MuxingApp = 19840] = "MuxingApp", ss[ss.WritingApp = 22337] = "WritingApp", ss[ss.Tracks = 374648427] = "Tracks", ss[ss.TrackEntry = 174] = "TrackEntry", ss[ss.TrackNumber = 215] = "TrackNumber", ss[ss.TrackUID = 29637] = "TrackUID", ss[ss.TrackType = 131] = "TrackType", ss[ss.FlagEnabled = 185] = "FlagEnabled", ss[ss.FlagDefault = 136] = "FlagDefault", ss[ss.FlagForced = 21930] = "FlagForced", ss[ss.FlagOriginal = 21934] = "FlagOriginal", ss[ss.FlagHearingImpaired = 21931] = "FlagHearingImpaired", ss[ss.FlagVisualImpaired = 21932] = "FlagVisualImpaired", ss[ss.FlagCommentary = 21935] = "FlagCommentary", ss[ss.FlagLacing = 156] = "FlagLacing", ss[ss.Name = 21358] = "Name", ss[ss.Language = 2274716] = "Language", ss[ss.LanguageBCP47 = 2274717] = "LanguageBCP47", ss[ss.CodecID = 134] = "CodecID", ss[ss.CodecPrivate = 25506] = "CodecPrivate", ss[ss.CodecDelay = 22186] = "CodecDelay", ss[ss.SeekPreRoll = 22203] = "SeekPreRoll", ss[ss.DefaultDuration = 2352003] = "DefaultDuration", ss[ss.Video = 224] = "Video", ss[ss.PixelWidth = 176] = "PixelWidth", ss[ss.PixelHeight = 186] = "PixelHeight", ss[ss.DisplayWidth = 21680] = "DisplayWidth", ss[ss.DisplayHeight = 21690] = "DisplayHeight", ss[ss.DisplayUnit = 21682] = "DisplayUnit", ss[ss.AlphaMode = 21440] = "AlphaMode", ss[ss.Audio = 225] = "Audio", ss[ss.SamplingFrequency = 181] = "SamplingFrequency", ss[ss.Channels = 159] = "Channels", ss[ss.BitDepth = 25188] = "BitDepth", ss[ss.SimpleBlock = 163] = "SimpleBlock", ss[ss.BlockGroup = 160] = "BlockGroup", ss[ss.Block = 161] = "Block", ss[ss.BlockAdditions = 30113] = "BlockAdditions", ss[ss.BlockMore = 166] = "BlockMore", ss[ss.BlockAdditional = 165] = "BlockAdditional", ss[ss.BlockAddID = 238] = "BlockAddID", ss[ss.BlockDuration = 155] = "BlockDuration", ss[ss.ReferenceBlock = 251] = "ReferenceBlock", ss[ss.Cluster = 524531317] = "Cluster", ss[ss.Timestamp = 231] = "Timestamp", ss[ss.Cues = 475249515] = "Cues", ss[ss.CuePoint = 187] = "CuePoint", ss[ss.CueTime = 179] = "CueTime", ss[ss.CueTrackPositions = 183] = "CueTrackPositions", ss[ss.CueTrack = 247] = "CueTrack", ss[ss.CueClusterPosition = 241] = "CueClusterPosition", ss[ss.Colour = 21936] = "Colour", ss[ss.MatrixCoefficients = 21937] = "MatrixCoefficients", ss[ss.TransferCharacteristics = 21946] = "TransferCharacteristics", ss[ss.Primaries = 21947] = "Primaries", ss[ss.Range = 21945] = "Range", ss[ss.Projection = 30320] = "Projection", ss[ss.ProjectionType = 30321] = "ProjectionType", ss[ss.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", ss[ss.ProjectionPosePitch = 30324] = "ProjectionPosePitch", ss[ss.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", ss[ss.Attachments = 423732329] = "Attachments", ss[ss.AttachedFile = 24999] = "AttachedFile", ss[ss.FileDescription = 18046] = "FileDescription", ss[ss.FileName = 18030] = "FileName", ss[ss.FileMediaType = 18016] = "FileMediaType", ss[ss.FileData = 18012] = "FileData", ss[ss.FileUID = 18094] = "FileUID", ss[ss.Chapters = 272869232] = "Chapters", ss[ss.Tags = 307544935] = "Tags", ss[ss.Tag = 29555] = "Tag", ss[ss.Targets = 25536] = "Targets", ss[ss.TargetTypeValue = 26826] = "TargetTypeValue", ss[ss.TargetType = 25546] = "TargetType", ss[ss.TagTrackUID = 25541] = "TagTrackUID", ss[ss.TagEditionUID = 25545] = "TagEditionUID", ss[ss.TagChapterUID = 25540] = "TagChapterUID", ss[ss.TagAttachmentUID = 25542] = "TagAttachmentUID", ss[ss.SimpleTag = 26568] = "SimpleTag", ss[ss.TagName = 17827] = "TagName", ss[ss.TagLanguage = 17530] = "TagLanguage", ss[ss.TagString = 17543] = "TagString", ss[ss.TagBinary = 17541] = "TagBinary", ss[ss.ContentEncodings = 28032] = "ContentEncodings", ss[ss.ContentEncoding = 25152] = "ContentEncoding", ss[ss.ContentEncodingOrder = 20529] = "ContentEncodingOrder", ss[ss.ContentEncodingScope = 20530] = "ContentEncodingScope", ss[ss.ContentCompression = 20532] = "ContentCompression", ss[ss.ContentCompAlgo = 16980] = "ContentCompAlgo", ss[ss.ContentCompSettings = 16981] = "ContentCompSettings", ss[ss.ContentEncryption = 20533] = "ContentEncryption"
    }(Gf || (Gf = {}));
    Gf.EBML, Gf.Segment, Gf.SeekHead, Gf.Info, Gf.Cluster, Gf.Tracks, Gf.Cues, Gf.Attachments, Gf.Chapters, Gf.Tags;
    const jf = ss => ss < 256 ? 1 : ss < 65536 ? 2 : ss < 1 << 24 ? 3 : ss < 2 ** 32 ? 4 : ss < 2 ** 40 ? 5 : 6,
      Cf = ss => ss < 256n ? 1 : ss < 65536n ? 2 : ss < 1n << 24n ? 3 : ss < 1n << 32n ? 4 : ss < 1n << 40n ? 5 : ss < 1n << 48n ? 6 : ss < 1n << 56n ? 7 : 8,
      kf = ss => ss >= -64 && ss < 64 ? 1 : ss >= -8192 && ss < 8192 ? 2 : ss >= -1048576 && ss < 1 << 20 ? 3 : ss >= -(1 << 27) && ss < 1 << 27 ? 4 : ss >= -(2 ** 34) && ss < 2 ** 34 ? 5 : 6;
    class hf {
      constructor(ss) {
        this.writer = ss, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(ss) {
        this.helperView.setUint8(0, ss), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(ss) {
        this.helperView.setFloat32(0, ss, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(ss) {
        this.helperView.setFloat64(0, ss, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jf(ss),
          fs = 0;
        switch (Qs) {
          case 6:
            this.helperView.setUint8(fs++, ss / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(fs++, ss / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(fs++, ss >> 24);
          case 3:
            this.helperView.setUint8(fs++, ss >> 16);
          case 2:
            this.helperView.setUint8(fs++, ss >> 8);
          case 1:
            this.helperView.setUint8(fs++, ss);
            break;
          default:
            throw new Error("Bad unsigned int size " + Qs)
        }
        this.writer.write(this.helper.subarray(0, fs))
      }
      writeUnsignedBigInt(ss) {
        let Qs = 0;
        for (let fs = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cf(ss)) - 1; fs >= 0; fs--) this.helperView.setUint8(Qs++, Number(ss >> BigInt(8 * fs) & 0xffn));
        this.writer.write(this.helper.subarray(0, Qs))
      }
      writeSignedInt(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kf(ss);
        ss < 0 && (ss += 2 ** (8 * Qs)), this.writeUnsignedInt(ss, Qs)
      }
      writeVarInt(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (ss => {
            if (ss < 127) return 1;
            if (ss < 16383) return 2;
            if (ss < 2097151) return 3;
            if (ss < 268435455) return 4;
            if (ss < 2 ** 35 - 1) return 5;
            if (ss < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + ss)
          })(ss),
          fs = 0;
        switch (Qs) {
          case 1:
            this.helperView.setUint8(fs++, 128 | ss);
            break;
          case 2:
            this.helperView.setUint8(fs++, 64 | ss >> 8), this.helperView.setUint8(fs++, ss);
            break;
          case 3:
            this.helperView.setUint8(fs++, 32 | ss >> 16), this.helperView.setUint8(fs++, ss >> 8), this.helperView.setUint8(fs++, ss);
            break;
          case 4:
            this.helperView.setUint8(fs++, 16 | ss >> 24), this.helperView.setUint8(fs++, ss >> 16), this.helperView.setUint8(fs++, ss >> 8), this.helperView.setUint8(fs++, ss);
            break;
          case 5:
            this.helperView.setUint8(fs++, 8 | ss / 2 ** 32 & 7), this.helperView.setUint8(fs++, ss >> 24), this.helperView.setUint8(fs++, ss >> 16), this.helperView.setUint8(fs++, ss >> 8), this.helperView.setUint8(fs++, ss);
            break;
          case 6:
            this.helperView.setUint8(fs++, 4 | ss / 2 ** 40 & 3), this.helperView.setUint8(fs++, ss / 2 ** 32 | 0), this.helperView.setUint8(fs++, ss >> 24), this.helperView.setUint8(fs++, ss >> 16), this.helperView.setUint8(fs++, ss >> 8), this.helperView.setUint8(fs++, ss);
            break;
          default:
            throw new Error("Bad EBML varint size " + Qs)
        }
        this.writer.write(this.helper.subarray(0, fs))
      }
      writeAsciiString(ss) {
        this.writer.write(new Uint8Array(ss.split("").map((ss => ss.charCodeAt(0)))))
      }
      writeEBML(ss) {
        if (null !== ss)
          if (ss instanceof Uint8Array) this.writer.write(ss);
          else if (Array.isArray(ss))
          for (const Qs of ss) this.writeEBML(Qs);
        else if (this.offsets.set(ss, this.writer.getPos()), this.writeUnsignedInt(ss.id), Array.isArray(ss.data)) {
          const Qs = this.writer.getPos(),
            fs = -1 === ss.size ? 1 : ss.size ?? 4; - 1 === ss.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + fs);
          const Ts = this.writer.getPos();
          if (this.dataOffsets.set(ss, Ts), this.writeEBML(ss.data), -1 !== ss.size) {
            const ss = this.writer.getPos() - Ts,
              ws = this.writer.getPos();
            this.writer.seek(Qs), this.writeVarInt(ss, fs), this.writer.seek(ws)
          }
        } else if ("number" === typeof ss.data) {
          const Qs = ss.size ?? jf(ss.data);
          this.writeVarInt(Qs), this.writeUnsignedInt(ss.data, Qs)
        } else if ("bigint" === typeof ss.data) {
          const Qs = ss.size ?? Cf(ss.data);
          this.writeVarInt(Qs), this.writeUnsignedBigInt(ss.data, Qs)
        } else if ("string" === typeof ss.data) this.writeVarInt(ss.data.length), this.writeAsciiString(ss.data);
        else if (ss.data instanceof Uint8Array) this.writeVarInt(ss.data.byteLength, ss.size), this.writer.write(ss.data);
        else if (ss.data instanceof yf) this.writeVarInt(4), this.writeFloat32(ss.data.value);
        else if (ss.data instanceof ef) this.writeVarInt(8), this.writeFloat64(ss.data.value);
        else if (ss.data instanceof nf) {
          const Qs = ss.size ?? kf(ss.data.value);
          this.writeVarInt(Qs), this.writeSignedInt(ss.data.value, Qs)
        } else if (ss.data instanceof Nf) {
          const Qs = ls.od.encode(ss.data.value);
          this.writeVarInt(Qs.length), this.writer.write(Qs)
        } else(0, ls.I)(ss.data)
      }
    }
    const Zf = {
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
    const Lf = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class df extends Os {
      constructor(ss, Qs) {
        super(ss), this.trackDatas = [], this.allTracksKnown = (0, ls.Dc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = Qs
      }
      async start() {
        const ss = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new hf(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const Qs of this.output.tracks) Qs.isVideoTrack() && Qs.metadata.decoderConfig ? this.getVideoTrackData(Qs, Qs.metadata.primingPacket ?? null, {
          decoderConfig: Qs.metadata.decoderConfig
        }) : Qs.isAudioTrack() && Qs.metadata.decoderConfig && this.getAudioTrackData(Qs, Qs.metadata.primingPacket ?? null, {
          decoderConfig: Qs.metadata.decoderConfig
        });
        ss()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const ss = {
          id: Gf.EBML,
          data: [{
            id: Gf.EBMLVersion,
            data: 1
          }, {
            id: Gf.EBMLReadVersion,
            data: 1
          }, {
            id: Gf.EBMLMaxIDLength,
            data: 4
          }, {
            id: Gf.EBMLMaxSizeLength,
            data: 8
          }, {
            id: Gf.DocType,
            data: this.format instanceof zf ? "webm" : "matroska"
          }, {
            id: Gf.DocTypeVersion,
            data: 4
          }, {
            id: Gf.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(ss), this.format._options.onEbmlHeader) {
          const {
            data: ss,
            start: Qs
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(ss, Qs)
        }
      }
      maybeCreateSeekHead(ss) {
        if (this.format._options.appendOnly) return;
        const Qs = new Uint8Array([28, 83, 187, 107]),
          fs = new Uint8Array([21, 73, 169, 102]),
          Ts = new Uint8Array([22, 84, 174, 107]),
          ws = new Uint8Array([25, 65, 164, 105]),
          Ds = new Uint8Array([18, 84, 195, 103]),
          Ks = {
            id: Gf.SeekHead,
            data: [{
              id: Gf.Seek,
              data: [{
                id: Gf.SeekID,
                data: fs
              }, {
                id: Gf.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: Gf.Seek,
              data: [{
                id: Gf.SeekID,
                data: Ts
              }, {
                id: Gf.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: Gf.Seek,
              data: [{
                id: Gf.SeekID,
                data: ws
              }, {
                id: Gf.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: Gf.Seek,
              data: [{
                id: Gf.SeekID,
                data: Ds
              }, {
                id: Gf.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: Gf.Seek,
              data: [{
                id: Gf.SeekID,
                data: Qs
              }, {
                id: Gf.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = Ks
      }
      createSegmentInfo() {
        const ss = {
          id: Gf.Duration,
          data: new ef(0)
        };
        this.segmentDuration = ss;
        const Qs = {
          id: Gf.Info,
          data: [{
            id: Gf.TimestampScale,
            data: 1e6
          }, {
            id: Gf.MuxingApp,
            data: es.c
          }, {
            id: Gf.WritingApp,
            data: es.c
          }, this.format._options.appendOnly ? null : ss]
        };
        this.segmentInfo = Qs
      }
      createTracks() {
        const ss = {
          id: Gf.Tracks,
          data: []
        };
        this.tracksElement = ss;
        for (const Qs of this.trackDatas) {
          let fs = Zf[Qs.track.source._codec];
          (0, ls.K)(fs), "audio" === Qs.type && "dts" === Qs.track.source._codec && ("dtse" === Qs.info.decoderConfig.codec ? fs = "A_DTS/EXPRESS" : "dtsl" === Qs.info.decoderConfig.codec && (fs = "A_DTS/LOSSLESS"));
          let Ts = 0;
          if ("audio" === Qs.type && "opus" === Qs.track.source._codec) {
            Ts = 8e7;
            const ss = Qs.info.decoderConfig.description;
            if (ss) {
              const Qs = (0, ls.vd)(ss),
                fs = (0, As.kb)(Qs);
              Ts = Math.round(fs.preSkip / ws.l * 1e9)
            }
          }
          ss.data.push({
            id: Gf.TrackEntry,
            data: [{
              id: Gf.TrackNumber,
              data: Qs.track.id
            }, {
              id: Gf.TrackUID,
              data: Qs.track.id
            }, {
              id: Gf.TrackType,
              data: Lf[Qs.type]
            }, !1 === Qs.track.metadata.disposition?.default ? {
              id: Gf.FlagDefault,
              data: 0
            } : null, Qs.track.metadata.disposition?.forced ? {
              id: Gf.FlagForced,
              data: 1
            } : null, Qs.track.metadata.disposition?.hearingImpaired ? {
              id: Gf.FlagHearingImpaired,
              data: 1
            } : null, Qs.track.metadata.disposition?.visuallyImpaired ? {
              id: Gf.FlagVisualImpaired,
              data: 1
            } : null, Qs.track.metadata.disposition?.original ? {
              id: Gf.FlagOriginal,
              data: 1
            } : null, Qs.track.metadata.disposition?.commentary ? {
              id: Gf.FlagCommentary,
              data: 1
            } : null, {
              id: Gf.FlagLacing,
              data: 0
            }, {
              id: Gf.Language,
              data: Qs.track.metadata.languageCode ?? ls.A
            }, {
              id: Gf.CodecID,
              data: fs
            }, Qs.codecPrivate ? {
              id: Gf.CodecPrivate,
              data: (0, ls.vd)(Qs.codecPrivate)
            } : null, Ts > 0 ? {
              id: Gf.SeekPreRoll,
              data: Ts
            } : null, void 0 !== Qs.track.metadata.name ? {
              id: Gf.Name,
              data: new Nf(Qs.track.metadata.name)
            } : null, "video" === Qs.type ? this.videoSpecificTrackInfo(Qs) : null, "audio" === Qs.type ? this.audioSpecificTrackInfo(Qs) : null, "subtitle" === Qs.type ? this.subtitleSpecificTrackInfo(Qs) : null]
          })
        }
      }
      videoSpecificTrackInfo(ss) {
        const {
          frameRate: Qs,
          transformationMatrix: fs
        } = ss.track.metadata, Ts = [Qs ? {
          id: Gf.DefaultDuration,
          data: 1e9 / Qs
        } : null];
        let ws, Ds, Ks;
        if (fs) {
          ws = (0, ls.pb)(fs);
          const ss = (0, ls.tc)((0, ls.Mc)(-ws), fs);
          Ds = Math.sign(ss[0]), Ks = Math.sign(ss[4]), -1 === Ks && (Ks = 1, Ds = -Ds, ws = (0, ls.wc)(ws + 180))
        } else ws = ss.track.metadata.rotation ?? 0, Ds = ss.track.metadata.flip ? -1 : 1, Ks = 1;
        const Fs = ws ? (0, ls.wc)(-1 === Ds ? ws : -ws) : 0,
          vs = Math.round(Math.acos(Ds) * ls.u),
          Us = Math.round(Math.acos(Ks) * ls.u),
          Hs = !!ss.info.aspectRatio && ss.info.aspectRatio.num * ss.info.height !== ss.info.aspectRatio.den * ss.info.width,
          as = ss.info.decoderConfig.colorSpace,
          Bs = {
            id: Gf.Video,
            data: [{
              id: Gf.PixelWidth,
              data: ss.info.width
            }, {
              id: Gf.PixelHeight,
              data: ss.info.height
            }, Hs ? {
              id: Gf.DisplayWidth,
              data: ss.info.aspectRatio.num
            } : null, Hs ? {
              id: Gf.DisplayHeight,
              data: ss.info.aspectRatio.den
            } : null, Hs ? {
              id: Gf.DisplayUnit,
              data: 3
            } : null, ss.info.alphaMode ? {
              id: Gf.AlphaMode,
              data: 1
            } : null, (0, ls.ib)(as) ? null : {
              id: Gf.Colour,
              data: [{
                id: Gf.MatrixCoefficients,
                data: null != as?.matrix ? ls.r[as.matrix] : 2
              }, {
                id: Gf.TransferCharacteristics,
                data: null != as?.transfer ? ls.w[as.transfer] : 2
              }, {
                id: Gf.Primaries,
                data: null != as?.primaries ? ls.g[as.primaries] : 2
              }, {
                id: Gf.Range,
                data: null != as?.fullRange ? as.fullRange ? 2 : 1 : 0
              }]
            }, Fs || vs || Us ? {
              id: Gf.Projection,
              data: [{
                id: Gf.ProjectionType,
                data: 0
              }, vs ? {
                id: Gf.ProjectionPoseYaw,
                data: new yf(vs)
              } : null, Us ? {
                id: Gf.ProjectionPosePitch,
                data: new yf(Us)
              } : null, Fs ? {
                id: Gf.ProjectionPoseRoll,
                data: new yf((Fs + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return Ts.push(Bs), Ts
      }
      audioSpecificTrackInfo(ss) {
        const Qs = ws.p.includes(ss.track.source._codec) ? (0, ws.R)(ss.track.source._codec) : null;
        return [{
          id: Gf.Audio,
          data: [{
            id: Gf.SamplingFrequency,
            data: new yf(ss.info.sampleRate)
          }, {
            id: Gf.Channels,
            data: ss.info.numberOfChannels
          }, Qs ? {
            id: Gf.BitDepth,
            data: 8 * Qs.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(ss) {
        return []
      }
      maybeCreateTags() {
        const ss = [],
          Qs = (Qs, fs) => {
            ss.push({
              id: Gf.SimpleTag,
              data: [{
                id: Gf.TagName,
                data: new Nf(Qs)
              }, "string" === typeof fs ? {
                id: Gf.TagString,
                data: new Nf(fs)
              } : {
                id: Gf.TagBinary,
                data: fs
              }]
            })
          },
          fs = this.output._metadataTags,
          Ts = new Set;
        for (const {
            key: ws,
            value: Ds
          }
          of(0, ls.ic)(fs)) switch (ws) {
          case "title":
            Qs("TITLE", Ds), Ts.add("TITLE");
            break;
          case "description":
            Qs("DESCRIPTION", Ds), Ts.add("DESCRIPTION");
            break;
          case "artist":
            Qs("ARTIST", Ds), Ts.add("ARTIST");
            break;
          case "album":
            Qs("ALBUM", Ds), Ts.add("ALBUM");
            break;
          case "albumArtist":
            Qs("ALBUM_ARTIST", Ds), Ts.add("ALBUM_ARTIST");
            break;
          case "genre":
            Qs("GENRE", Ds), Ts.add("GENRE");
            break;
          case "beatsPerMinute":
            Qs("BPM", Ds.toString()), Ts.add("BPM");
            break;
          case "comment":
            Qs("COMMENT", Ds), Ts.add("COMMENT");
            break;
          case "lyrics":
            Qs("LYRICS", Ds), Ts.add("LYRICS");
            break;
          case "date":
            Qs("DATE", Ds.toISOString().slice(0, 10)), Ts.add("DATE");
            break;
          case "trackNumber":
            Qs("PART_NUMBER", void 0 !== fs.tracksTotal ? `${Ds}/${fs.tracksTotal}` : Ds.toString()), Ts.add("PART_NUMBER");
            break;
          case "discNumber":
            Qs("DISC", void 0 !== fs.discsTotal ? `${Ds}/${fs.discsTotal}` : Ds.toString()), Ts.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, ls.I)(ws)
        }
        if (fs.raw)
          for (const ws in fs.raw) {
            const ss = fs.raw[ws];
            null == ss || Ts.has(ws) || ("string" === typeof ss || ss instanceof Uint8Array) && Qs(ws, ss)
          }
        0 !== ss.length && (this.tagsElement = {
          id: Gf.Tags,
          data: [{
            id: Gf.Tag,
            data: [{
              id: Gf.Targets,
              data: [{
                id: Gf.TargetTypeValue,
                data: 50
              }, {
                id: Gf.TargetType,
                data: "MOVIE"
              }]
            }, ...ss]
          }]
        })
      }
      maybeCreateAttachments() {
        const ss = this.output._metadataTags,
          Qs = [],
          fs = new Set,
          Ts = ss.images ?? [];
        for (const ws of Ts) {
          let ss, Ts = ws.name;
          if (void 0 === Ts) {
            Ts = ("coverFront" === ws.kind ? "cover" : "coverBack" === ws.kind ? "back" : "image") + ((0, ls.Cb)(ws.mimeType) ?? "")
          }
          for (;;) {
            ss = 0n;
            for (let Qs = 0; Qs < 8; Qs++) ss <<= 8n, ss |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== ss && !fs.has(ss)) break
          }
          fs.add(ss), Qs.push({
            id: Gf.AttachedFile,
            data: [void 0 !== ws.description ? {
              id: Gf.FileDescription,
              data: new Nf(ws.description)
            } : null, {
              id: Gf.FileName,
              data: new Nf(Ts)
            }, {
              id: Gf.FileMediaType,
              data: ws.mimeType
            }, {
              id: Gf.FileData,
              data: ws.data
            }, {
              id: Gf.FileUID,
              data: ss
            }]
          })
        }
        for (const [ws, Ds] of Object.entries(ss.raw ?? {})) {
          if (!(Ds instanceof Bs.b)) continue;
          /^\d+$/.test(ws) && (Ts.find((ss => ss.mimeType === Ds.mimeType && (0, ls.wd)(ss.data, Ds.data))) || Qs.push({
            id: Gf.AttachedFile,
            data: [void 0 !== Ds.description ? {
              id: Gf.FileDescription,
              data: new Nf(Ds.description)
            } : null, {
              id: Gf.FileName,
              data: new Nf(Ds.name ?? "")
            }, {
              id: Gf.FileMediaType,
              data: Ds.mimeType ?? ""
            }, {
              id: Gf.FileData,
              data: Ds.data
            }, {
              id: Gf.FileUID,
              data: BigInt(ws)
            }]
          }))
        }
        0 !== Qs.length && (this.attachmentsElement = {
          id: Gf.Attachments,
          data: Qs
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const ss = {
          id: Gf.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = ss, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(ss), this.format._options.onSegmentHeader) {
          const {
            data: ss,
            start: Qs
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(ss, Qs)
        }
      }
      createCues() {
        this.cues = {
          id: Gf.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, ls.K)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const ss of this.output.tracks)
          if (!ss.source._closed && !this.trackDatas.some((Qs => Qs.track === ss))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const ss = this.trackDatas.map((ss => {
          if ("video" === ss.type) return ss.info.decoderConfig.codec;
          if ("audio" === ss.type) return ss.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [ss.track.source._codec]
        }));
        return (ss => {
          let Qs = (ss.hasVideo ? "video/" : ss.hasAudio ? "audio/" : "application/") + (ss.isWebM ? "webm" : "x-matroska");
          ss.codecStrings.length > 0 && (Qs += `; codecs="${[...new Set(ss.codecStrings.filter(Boolean))].join(", ")}"`);
          return Qs
        })({
          isWebM: this.format instanceof zf,
          hasVideo: this.trackDatas.some((ss => "video" === ss.type)),
          hasAudio: this.trackDatas.some((ss => "audio" === ss.type)),
          codecStrings: ss
        })
      }
      getVideoTrackData(ss, Qs, fs) {
        const Ts = this.trackDatas.find((Qs => Qs.track === ss));
        if (Ts) return Ts;
        (0, ws.$)(fs, ss.source._codec), (0, ls.K)(fs), (0, ls.K)(fs.decoderConfig), (0, ls.K)(void 0 !== fs.decoderConfig.codedWidth), (0, ls.K)(void 0 !== fs.decoderConfig.codedHeight);
        const Ds = fs.decoderConfig.displayAspectWidth,
          Ks = fs.decoderConfig.displayAspectHeight,
          Fs = void 0 === Ds || void 0 === Ks ? null : (0, ls.gd)({
            num: Ds,
            den: Ks
          }),
          vs = {
            track: ss,
            type: "video",
            info: {
              width: fs.decoderConfig.codedWidth,
              height: fs.decoderConfig.codedHeight,
              aspectRatio: Fs,
              decoderConfig: fs.decoderConfig,
              alphaMode: ss.metadata.canBeTransparent || (Qs ? !!Qs.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: fs.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === ss.source._codec ? vs.codecPrivate = new Uint8Array((0, ws.H)(vs.info.decoderConfig.codec)) : "av1" === ss.source._codec ? vs.codecPrivate = new Uint8Array((0, ws.F)(vs.info.decoderConfig.codec)) : "prores" === ss.source._codec && (vs.codecPrivate = ls.od.encode(fs.decoderConfig.codec)), this.trackDatas.push(vs), this.trackDatas.sort(((ss, Qs) => ss.track.id - Qs.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), vs
      }
      getAudioTrackData(ss, Qs, fs) {
        const Ds = this.trackDatas.find((Qs => Qs.track === ss));
        if (Ds) return Ds;
        (0, ws.V)(fs, ss.source._codec), (0, ls.K)(fs), (0, ls.K)(fs.decoderConfig);
        const Ks = {
          ...fs.decoderConfig
        };
        let vs = !1;
        if ("aac" === ss.source._codec && !Ks.description) {
          if (!Qs) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ss = Hf(Fs.tempFromBytes(Qs.data));
          if (!ss) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const fs = Ts.i[ss.samplingFrequencyIndex],
            ws = Ts.e[ss.channelConfiguration];
          if (void 0 === fs || void 0 === ws) throw new Error("Invalid ADTS frame header.");
          Ks.description = (0, Ts.l)({
            objectType: ss.objectType,
            outputSampleRate: fs,
            outputNumberOfChannels: ws
          }), vs = !0
        }
        const Us = {
          track: ss,
          type: "audio",
          info: {
            numberOfChannels: fs.decoderConfig.numberOfChannels,
            sampleRate: fs.decoderConfig.sampleRate,
            decoderConfig: Ks,
            requiresAdtsStripping: vs
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Ks.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Us), this.trackDatas.sort(((ss, Qs) => ss.track.id - Qs.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Us
      }
      getSubtitleTrackData(ss, Qs) {
        const fs = this.trackDatas.find((Qs => Qs.track === ss));
        if (fs) return fs;
        (0, ws.Z)(Qs), (0, ls.K)(Qs), (0, ls.K)(Qs.config);
        const Ts = {
          track: ss,
          type: "subtitle",
          info: {
            config: Qs.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: ls.od.encode(Qs.config.description),
          closed: !1
        };
        return this.trackDatas.push(Ts), this.trackDatas.sort(((ss, Qs) => ss.track.id - Qs.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Ts
      }
      async addEncodedVideoPacket(ss, Qs, fs) {
        const Ts = await this.mutex.acquire();
        try {
          const Ts = this.getVideoTrackData(ss, Qs, fs);
          Ts.info.alphaMode ??= !!Qs.sideData.alpha;
          let ws = Qs.data;
          if ("prores" === ss.source._codec) {
            if (ws.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            ws = ws.subarray(8)
          }
          const Ds = "key" === Qs.type;
          this.validateTimestamp(Ts.track, Qs.timestamp, Ds);
          let Ks = Qs.timestamp,
            Fs = Qs.duration;
          void 0 !== ss.metadata.frameRate && (Ks = (0, ls.Qc)(Ks, ss.metadata.frameRate), Fs = (0, ls.Qc)(Fs, ss.metadata.frameRate));
          const vs = Ts.info.alphaMode ? Qs.sideData.alpha ?? null : null,
            Us = this.createInternalChunk(ws, Ks, Fs, Qs.type, vs);
          "vp9" === ss.source._codec && this.fixVP9ColorSpace(Ts, Us), Ts.chunkQueue.push(Us), await this.interleaveChunks()
        } finally {
          Ts()
        }
      }
      async addEncodedAudioPacket(ss, Qs, fs) {
        const Ts = await this.mutex.acquire();
        try {
          const Ts = this.getAudioTrackData(ss, Qs, fs);
          let ws = Qs.data;
          if (Ts.info.requiresAdtsStripping) {
            const ss = Hf(Fs.tempFromBytes(ws));
            if (!ss) throw new Error("Expected ADTS frame, didn't get one.");
            const Qs = null === ss.crcCheck ? 7 : 9;
            ws = ws.subarray(Qs)
          }
          const Ds = "key" === Qs.type;
          this.validateTimestamp(Ts.track, Qs.timestamp, Ds);
          const Ks = this.createInternalChunk(ws, Qs.timestamp, Qs.duration, Qs.type);
          Ts.chunkQueue.push(Ks), await this.interleaveChunks()
        } finally {
          Ts()
        }
      }
      async addSubtitleCue(ss, Qs, fs) {
        const Ts = await this.mutex.acquire();
        try {
          const Ts = this.getSubtitleTrackData(ss, fs);
          this.validateTimestamp(Ts.track, Qs.timestamp, !0);
          let ws = Qs.text;
          const Ds = Math.round(1e3 * Qs.timestamp);
          ys.i.lastIndex = 0, ws = ws.replace(ys.i, (ss => {
            const Qs = (0, ys.m)(ss.slice(1, -1)) - Ds;
            return `<${(0,ys.h)(Qs)}>`
          }));
          const Ks = ls.od.encode(ws),
            Fs = `${Qs.settings??""}\n${Qs.identifier??""}\n${Qs.notes??""}`,
            vs = this.createInternalChunk(Ks, Qs.timestamp, Qs.duration, "key", Fs.trim() ? ls.od.encode(Fs) : null);
          Ts.chunkQueue.push(vs), await this.interleaveChunks()
        } finally {
          Ts()
        }
      }
      async interleaveChunks() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (ss || this.allTracksAreKnown()) {
          ss: for (;;) {
            let Qs = null,
              fs = 1 / 0;
            for (const ws of this.trackDatas) {
              if (!ss && 0 === ws.chunkQueue.length && !ws.closed) break ss;
              ws.chunkQueue.length > 0 && ws.chunkQueue[0].timestamp < fs && (Qs = ws, fs = ws.chunkQueue[0].timestamp)
            }
            if (!Qs) break;
            const Ts = Qs.chunkQueue.shift();
            this.writeBlock(Qs, Ts)
          }
          ss || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(ss, Qs) {
        if ("key" !== Qs.type) return;
        if (!ss.info.decoderConfig.colorSpace || !ss.info.decoderConfig.colorSpace.matrix) return;
        const fs = new Ms.e(Qs.data);
        fs.skipBits(2);
        const Ts = fs.readBits(1),
          ws = (fs.readBits(1) << 1) + Ts;
        3 === ws && fs.skipBits(1);
        if (fs.readBits(1)) return;
        if (0 !== fs.readBits(1)) return;
        fs.skipBits(2);
        if (4817730 !== fs.readBits(24)) return;
        ws >= 2 && fs.skipBits(1);
        const Ds = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [ss.info.decoderConfig.colorSpace.matrix];
        (0, ls.Dd)(Qs.data, fs.pos, fs.pos + 3, Ds)
      }
      createInternalChunk(ss, Qs, fs, Ts) {
        return {
          data: ss,
          type: Ts,
          timestamp: Qs,
          duration: fs,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(ss, Qs) {
        this.segment || this.createSegment();
        const fs = Math.round(1e3 * Qs.timestamp),
          Ts = this.trackDatas.every((fs => {
            if (ss === fs) return "key" === Qs.type;
            const Ts = fs.chunkQueue[0];
            return Ts ? "key" === Ts.type : fs.closed
          }));
        let ws = !1;
        if (this.currentCluster) {
          (0, ls.K)(null !== this.currentClusterStartMsTimestamp), (0, ls.K)(null !== this.currentClusterMaxMsTimestamp);
          const ss = fs - this.currentClusterStartMsTimestamp;
          ws = Ts && fs > this.currentClusterMaxMsTimestamp && ss >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || ss > 32767
        } else ws = !0;
        ws && this.createNewCluster(fs);
        const Ds = fs - this.currentClusterStartMsTimestamp;
        if (Ds < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const ss = this.format instanceof zf ? "WebM" : "Matroska";
            Ks.c._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${ss}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const Fs = new Uint8Array(4),
          vs = new DataView(Fs.buffer);
        vs.setUint8(0, 128 | ss.track.id), vs.setInt16(1, Ds, !1);
        const Us = Math.round(1e3 * Qs.duration);
        if (!!Qs.additions || "subtitle" === ss.type) {
          const Ts = {
            id: Gf.BlockGroup,
            data: [{
              id: Gf.Block,
              data: [Fs, Qs.data]
            }, "delta" === Qs.type ? {
              id: Gf.ReferenceBlock,
              data: new nf(ss.lastWrittenMsTimestamp - fs)
            } : null, Qs.additions ? {
              id: Gf.BlockAdditions,
              data: [{
                id: Gf.BlockMore,
                data: [{
                  id: Gf.BlockAddID,
                  data: 1
                }, {
                  id: Gf.BlockAdditional,
                  data: Qs.additions
                }]
              }]
            } : null, Us > 0 ? {
              id: Gf.BlockDuration,
              data: Us
            } : null]
          };
          this.ebmlWriter.writeEBML(Ts)
        } else {
          vs.setUint8(3, Number("key" === Qs.type) << 7);
          const ss = {
            id: Gf.SimpleBlock,
            data: [Fs, Qs.data]
          };
          this.ebmlWriter.writeEBML(ss)
        }
        this.startTimestamp = Math.min(this.startTimestamp, fs), this.endTimestamp = Math.max(this.endTimestamp, fs + Us), ss.lastWrittenMsTimestamp = fs, this.trackDatasInCurrentCluster.has(ss) || this.trackDatasInCurrentCluster.set(ss, {
          firstMsTimestamp: fs
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, fs)
      }
      createNewCluster(ss) {
        ss = Math.max(0, ss), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: Gf.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: Gf.Timestamp,
            data: ss
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = ss, this.currentClusterMaxMsTimestamp = ss, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, ls.K)(this.currentCluster), !this.format._options.appendOnly) {
          const ss = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            Qs = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(ss, 5), this.writer.seek(Qs)
        }
        if (this.format._options.onCluster) {
          (0, ls.K)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: ss,
            start: Qs
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(ss, Qs, this.currentClusterStartMsTimestamp / 1e3)
        }
        const ss = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          Qs = new Map;
        for (const [Ts, {
            firstMsTimestamp: ws
          }] of this.trackDatasInCurrentCluster) Qs.has(ws) || Qs.set(ws, []), Qs.get(ws).push(Ts);
        const fs = [...Qs.entries()].sort(((ss, Qs) => ss[0] - Qs[0]));
        for (const [Ts, ws] of fs)(0, ls.K)(this.cues), this.cues.data.push({
          id: Gf.CuePoint,
          data: [{
            id: Gf.CueTime,
            data: Math.max(0, Ts)
          }, ...ws.map((Qs => ({
            id: Gf.CueTrackPositions,
            data: [{
              id: Gf.CueTrack,
              data: Qs.track.id
            }, {
              id: Gf.CueClusterPosition,
              data: ss
            }]
          })))]
        })
      }
      async onTrackClose(ss) {
        const Qs = await this.mutex.acquire(),
          fs = this.trackDatas.find((Qs => Qs.track === ss));
        fs && (fs.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), Qs()
      }
      async finalize() {
        const ss = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const Qs of this.trackDatas) Qs.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, ls.K)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const ss = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(ss, 6);
          const Qs = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new ef(Qs), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, ls.K)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        ss()
      }
    }
    const tf = new Uint32Array(256);
    for (let Yf = 0; Yf < 256; Yf++) {
      let ss = Yf << 24;
      for (let Qs = 0; Qs < 8; Qs++) ss = 2147483648 & ss ? ss << 1 ^ 79764919 : ss << 1;
      tf[Yf] = ss >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const Jf = new Uint32Array(256);
    for (let Yf = 0; Yf < 256; Yf++) {
      let ss = Yf << 24;
      for (let Qs = 0; Qs < 8; Qs++) ss = 2147483648 & ss ? ss << 1 ^ 79764919 : ss << 1;
      Jf[Yf] = ss >>> 0 & 4294967295
    }
    const rf = ss => {
        let Qs = 4294967295;
        for (let fs = 0; fs < ss.length; fs++) {
          const Ts = ss[fs];
          Qs = (Qs << 8 ^ Jf[Qs >>> 24 ^ Ts]) >>> 0
        }
        return Qs
      },
      uf = new Uint8Array(16);
    {
      const ss = (0, ls.sd)(uf);
      uf[0] = 0, ss.setUint16(1, 45069, !1), ss.setUint16(3, 1, !1), uf[5] = 193, uf[6] = 0, uf[7] = 0, ss.setUint16(8, 1, !1), ss.setUint16(10, 61440, !1), ss.setUint32(12, rf(uf.subarray(0, 12)), !1)
    }
    var If;
    fs(42029);
    ! function(ss) {
      ss[ss.PCM = 1] = "PCM", ss[ss.IEEE_FLOAT = 3] = "IEEE_FLOAT", ss[ss.ALAW = 6] = "ALAW", ss[ss.MULAW = 7] = "MULAW", ss[ss.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(If || (If = {}));
    fs(42035), fs(42051), fs(41945);
    class pf {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((ss => ws.u.includes(ss)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((ss => ws.c.includes(ss)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((ss => ws.r.includes(ss)))
      }
      _codecUnsupportedHint(ss) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class xf extends pf {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(ss.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== ss.minimumFragmentDuration && (!(0, ls.Wb)(ss.minimumFragmentDuration) || ss.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== ss.onFtyp && "function" !== typeof ss.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== ss.onMoov && "function" !== typeof ss.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== ss.onMdat && "function" !== typeof ss.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== ss.onMoof && "function" !== typeof ss.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== ss.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(ss.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = ss
      }
      getSupportedTrackCounts() {
        const ss = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: ss
          },
          audio: {
            min: 0,
            max: ss
          },
          subtitle: {
            min: 0,
            max: ss
          },
          total: {
            min: 0,
            max: ss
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
      _createMuxer(ss) {
        return new Mf(ss, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class qf extends xf {
      constructor(ss) {
        super(ss)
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
        return [...ws.u, ...ws.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...ws.r]
      }
      _codecUnsupportedHint(ss) {
        return (new Vf).getSupportedCodecs().includes(ss) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class mf extends xf {
      constructor(ss) {
        super(ss)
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
        return [...ws.u, ...ws.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...ws.r]
      }
    }
    class Vf extends xf {
      constructor(ss) {
        super(ss)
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
        return [...ws.u, ...ws.c]
      }
      _codecUnsupportedHint(ss) {
        return (new qf).getSupportedCodecs().includes(ss) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class Ef extends pf {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.appendOnly && "boolean" !== typeof ss.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== ss.minimumClusterDuration && (!(0, ls.Wb)(ss.minimumClusterDuration) || ss.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== ss.onEbmlHeader && "function" !== typeof ss.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== ss.onSegmentHeader && "function" !== typeof ss.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== ss.onCluster && "function" !== typeof ss.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = ss
      }
      _createMuxer(ss) {
        return new df(ss, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const ss = 127;
        return {
          video: {
            min: 0,
            max: ss
          },
          audio: {
            min: 0,
            max: ss
          },
          subtitle: {
            min: 0,
            max: ss
          },
          total: {
            min: 0,
            max: ss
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
        return [...ws.u, ...ws.i, ...ws.p.filter((ss => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(ss))), ...ws.r]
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
    class zf extends Ef {
      constructor(ss) {
        super(ss)
      }
      getSupportedCodecs() {
        return [...ws.u.filter((ss => ["vp8", "vp9", "av1"].includes(ss))), ...ws.c.filter((ss => ["opus", "vorbis"].includes(ss))), ...ws.r]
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
      _codecUnsupportedHint(ss) {
        return (new Ef).getSupportedCodecs().includes(ss) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  41945: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ns
    });
    var Ts = fs(41947),
      ws = fs(41954),
      Ds = fs(41959),
      Ks = fs(42051),
      ls = fs(42013),
      Fs = fs(42005),
      vs = fs(41989),
      Us = fs(42029),
      Hs = fs(41981);
    const as = ["video", "audio", "subtitle"];
    class Bs {
      constructor(ss, Qs, fs, Ts, ws) {
        this.id = ss, this.output = Qs, this.type = fs, this.source = Ts, this.metadata = ws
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
      canBePairedWith(ss) {
        if (!(ss instanceof Bs)) throw new TypeError("other must be an OutputTrack.");
        if (this === ss) return !1;
        const Qs = (0, Ts.pd)(this.metadata.group),
          fs = (0, Ts.pd)(ss.metadata.group);
        for (const Ts of Qs) {
          if (this.type !== ss.type && fs.some((ss => Ts === ss))) return !0;
          if (fs.some((ss => Ts._pairedGroups.has(ss)))) return !0
        }
        return !1
      }
    }
    class Os extends Bs {
      constructor(ss, Qs, fs, Ts) {
        super(ss, Qs, "video", fs, Ts)
      }
    }
    class As extends Bs {
      constructor(ss, Qs, fs, Ts) {
        super(ss, Qs, "audio", fs, Ts)
      }
    }
    class Ms extends Bs {
      constructor(ss, Qs, fs, Ts) {
        super(ss, Qs, "subtitle", fs, Ts)
      }
    }
    class ys {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(ss) {
        if (!(ss instanceof ys)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === ss) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(ss), ss._pairedGroups.add(this)
      }
    }
    const es = ss => {
      if (!ss || "object" !== typeof ss) throw new TypeError("metadata must be an object.");
      if (void 0 !== ss.languageCode && !(0, Ts.Ob)(ss.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== ss.name && "string" !== typeof ss.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== ss.disposition && (0, ws.m)(ss.disposition), void 0 !== ss.maximumPacketCount && (!Number.isInteger(ss.maximumPacketCount) || ss.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== ss.bitrate && (!Number.isFinite(ss.bitrate) || ss.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== ss.averageBitrate && (!Number.isFinite(ss.averageBitrate) || ss.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== ss.group && !(ss.group instanceof ys) && (!Array.isArray(ss.group) || ss.group.some((ss => !(ss instanceof ys))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class ns extends Ts.m {
      get target() {
        const ss = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(ss);
        const Qs = this._getRootTarget();
        if ((0, Ts._b)(Qs)) throw new TypeError(ss);
        return Qs
      }
      constructor(ss) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new ys, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new Ts.d, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (!(ss.format instanceof Ds.i)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(ss.target instanceof ls.f || ss.target instanceof ls.e)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (ss.target instanceof ls.f && this._rememberTarget(ss.target), void 0 !== ss.initTarget && !(ss.initTarget instanceof ls.f) && "function" !== typeof ss.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== ss.onFinalize && "function" !== typeof ss.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = ss.format, this.hH = ss.target, this._onFinalize = ss.onFinalize ?? null, this._initTarget = ss.initTarget ?? null, this._initTarget instanceof ls.f && this._rememberTarget(this._initTarget), this._muxer = ss.format._createMuxer(this)
      }
      _getTargetValidated(ss) {
        (0, Ts.K)(this.hH instanceof ls.e);
        const Qs = this.hH.getTarget(ss),
          fs = ss => {
            if (!(ss instanceof ls.f)) throw new TypeError("getTarget must return a Target.");
            return ss
          };
        return (0, Ts._b)(Qs) ? Qs.then(fs) : fs(Qs)
      }
      async _getTarget(ss) {
        (0, Ts.K)(this.hH instanceof ls.e);
        const Qs = await this._getTargetValidated(ss);
        return this._emit("target", {
          target: Qs,
          request: ss,
          isRoot: ss.isRoot
        }), "canceled" === this.state ? await Qs._close() : this._rememberTarget(Qs), Qs
      }
      _rememberTarget(ss) {
        this._unfinalizedTargets.add(ss), ss.on("finalized", (() => this._unfinalizedTargets.delete(ss)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, Ts.K)(null !== this._initTarget), this._initTarget instanceof ls.f) return this._initTarget;
        const ss = await this._initTarget();
        return "canceled" === this.state ? await ss._close() : this._rememberTarget(ss), ss
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.hH instanceof ls.f) return this._emit("target", {
          target: this.hH,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.hH, this.hH;
        const ss = {
            path: this.hH.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          Qs = this._getTargetValidated(ss),
          fs = Qs => ("canceled" === this.state ? Qs._close() : this._rememberTarget(Qs), this._emit("target", {
            target: Qs,
            request: ss,
            isRoot: !0
          }), this._rootTarget = Qs, Qs);
        return (0, Ts._b)(Qs) ? this._rootTargetPromise = Qs.then(fs) : fs(Qs)
      }
      _getRootWriter(ss) {
        return this._rootWriterPromise ??= (async () => {
          const Qs = await this._getRootTarget(),
            fs = new Fs.e(Qs, "boolean" === typeof ss ? ss : ss(Qs));
          return fs.start(), fs
        })()
      }
      addVideoTrack(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ss instanceof Ks.l)) throw new TypeError("source must be a VideoSource.");
        if (es(Qs), void 0 !== Qs.rotation && ![0, 90, 180, 270].includes(Qs.rotation)) throw new TypeError(`Invalid video rotation: ${Qs.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== Qs.flip && "boolean" !== typeof Qs.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== Qs.transformationMatrix && (!Array.isArray(Qs.transformationMatrix) || 9 !== Qs.transformationMatrix.length || !Qs.transformationMatrix.every((ss => Number.isFinite(ss))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== Qs.frameRate && (!Number.isFinite(Qs.frameRate) || Qs.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${Qs.frameRate}. Must be a positive number.`);
        if (void 0 !== Qs.hasOnlyKeyPackets && "boolean" !== typeof Qs.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== Qs.canBeTransparent && "boolean" !== typeof Qs.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== Qs.decoderConfig && (0, Hs.$)({
            decoderConfig: Qs.decoderConfig
          }, ss._codec), void 0 !== Qs.primingPacket) {
          if (!(Qs.primingPacket instanceof Us.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Qs.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const fs = {
          ...Qs
        };
        return fs.group ??= this.defaultTrackGroup, this._addTrack(new Os(this.tracks.length + 1, this, ss, fs))
      }
      addAudioTrack(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ss instanceof Ks.b)) throw new TypeError("source must be an AudioSource.");
        if (es(Qs), void 0 !== Qs.decoderConfig && (0, Hs.V)({
            decoderConfig: Qs.decoderConfig
          }, ss._codec), void 0 !== Qs.primingPacket) {
          if (!(Qs.primingPacket instanceof Us.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Qs.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const fs = {
          ...Qs
        };
        return fs.group ??= this.defaultTrackGroup, this._addTrack(new As(this.tracks.length + 1, this, ss, fs))
      }
      addSubtitleTrack(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ss instanceof Ks.j)) throw new TypeError("source must be a SubtitleSource.");
        es(Qs);
        const fs = {
          ...Qs
        };
        return fs.group ??= this.defaultTrackGroup, this._addTrack(new Ms(this.tracks.length + 1, this, ss, fs))
      }
      setMetadataTags(ss) {
        if ((0, ws.k)(ss), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = ss
      }
      _addTrack(ss) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (ss.source._connectedTrack) throw new Error("Source is already used for a track.");
        const Qs = this.format.getSupportedTrackCounts(),
          fs = this.tracks.reduce(((Qs, fs) => Qs + (fs.type === ss.type ? 1 : 0)), 0),
          Ts = Qs[ss.type].max;
        if (fs === Ts) throw new Error(0 === Ts ? `${this.format._name} does not support ${ss.type} tracks.` : `${this.format._name} does not support more than ${Ts} ${ss.type} track` + (1 === Ts ? "" : "s") + ".");
        const ws = Qs.total.max;
        if (this.tracks.length === ws) throw new Error(`${this.format._name} does not support more than ${ws} tracks` + (1 === ws ? "" : "s") + " in total.");
        if (ss.isVideoTrack()) {
          const Qs = this.format.getSupportedVideoCodecs();
          if (0 === Qs.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(ss.source._codec));
          if (!Qs.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${Qs.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
        } else if (ss.isAudioTrack()) {
          const Qs = this.format.getSupportedAudioCodecs();
          if (0 === Qs.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(ss.source._codec));
          if (!Qs.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Qs.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
        } else if (ss.isSubtitleTrack()) {
          const Qs = this.format.getSupportedSubtitleCodecs();
          if (0 === Qs.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(ss.source._codec));
          if (!Qs.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Qs.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
        }
        return this.tracks.push(ss), ss.source._connectedTrack = ss, ss
      }
      hasEnoughTracks() {
        const ss = this.format.getSupportedTrackCounts();
        for (const fs of as) {
          if (this.tracks.reduce(((ss, Qs) => ss + (Qs.type === fs ? 1 : 0)), 0) < ss[fs].min) return !1
        }
        const Qs = ss.total.min;
        return !(this.tracks.length < Qs)
      }
      async start() {
        const ss = this.format.getSupportedTrackCounts();
        for (const fs of as) {
          const Qs = this.tracks.reduce(((ss, Qs) => ss + (Qs.type === fs ? 1 : 0)), 0),
            Ts = ss[fs].min;
          if (Qs < Ts) throw new Error(Ts === ss[fs].max ? `${this.format._name} requires exactly ${Ts} ${fs} track${1===Ts?"":"s"}.` : `${this.format._name} requires at least ${Ts} ${fs} track${1===Ts?"":"s"}.`)
        }
        const Qs = ss.total.min;
        if (this.tracks.length < Qs) throw new Error(Qs === ss.total.max ? `${this.format._name} requires exactly ${Qs} track` + (1 === Qs ? "" : "s") + "." : `${this.format._name} requires at least ${Qs} track` + (1 === Qs ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (vs.c._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const ss = this._mutex.acquire();
          try {
            await this._muxer.start();
            const ss = this.tracks.map((ss => ss.source._start()));
            await Promise.all(ss)
          } finally {
            (await ss)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const ss = await this._mutex.acquire();
          try {
            const ss = this.tracks.map((ss => ss.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(ss), await Promise.all([...this._unfinalizedTargets].map((ss => ss._close()))), this._unfinalizedTargets.clear()
          } finally {
            ss()
          }
        })() : void("finalized" === this.state && vs.c._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (vs.c._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const ss = await this._mutex.acquire();
          try {
            const ss = this.tracks.map((ss => ss.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(ss), await this._muxer.finalize(), this._rootWriterPromise) {
              const ss = await this._rootWriterPromise;
              ss.finalized || (await ss.flush(), await ss.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (Qs) {
            throw this.state = "canceled", Qs
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((ss => ss._close().catch((() => {}))))), this._unfinalizedTargets.clear(), ss()
          }
        })()
      }
    }
  },
  42029: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds,
      g: () => ws
    });
    var Ts = fs(41947);
    const ws = new Uint8Array(0);
    class Ds {
      constructor(ss, Qs, fs, Ts) {
        let Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Ks = arguments.length > 5 ? arguments[5] : void 0,
          ls = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = ss, this.type = Qs, this.timestamp = fs, this.duration = Ts, this.sequenceNumber = Ds, ss === ws && void 0 === Ks) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === Ks && (Ks = ss.byteLength), !(ss instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== Qs && "delta" !== Qs) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(fs)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(Ts) || Ts < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Ds)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(Ks) || Ks < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== ls && ("object" !== typeof ls || !ls)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== ls?.alpha && !(ls.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== ls?.alphaByteLength && (!Number.isInteger(ls.alphaByteLength) || ls.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = Ks, this.sideData = ls ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === ws
      }
      get microsecondTimestamp() {
        return Math.trunc(Ts.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Ts.v * this.duration)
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
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: ss,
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
      static fromEncodedChunk(ss, Qs) {
        if (!(ss instanceof EncodedVideoChunk || ss instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const fs = new Uint8Array(ss.byteLength);
        return ss.copyTo(fs), new Ds(fs, ss.type, ss.timestamp / 1e6, (ss.duration ?? 0) / 1e6, void 0, void 0, Qs)
      }
      clone(ss) {
        if (void 0 !== ss && ("object" !== typeof ss || null === ss)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== ss?.data && !(ss.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== ss?.type && "key" !== ss.type && "delta" !== ss.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== ss?.timestamp && !Number.isFinite(ss.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== ss?.duration && !Number.isFinite(ss.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== ss?.sequenceNumber && !Number.isFinite(ss.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== ss?.sideData && ("object" !== typeof ss.sideData || null === ss.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Ds(ss?.data ?? this.data, ss?.type ?? this.type, ss?.timestamp ?? this.timestamp, ss?.duration ?? this.duration, ss?.sequenceNumber ?? this.sequenceNumber, this.byteLength, ss?.sideData ?? this.sideData)
      }
    }
  },
  42042: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => us,
      f: () => Bs,
      g: () => Es,
      h: () => is,
      j: () => cs
    });
    var Ts = fs(41947),
      ws = fs(41989),
      Ds = function(ss, Qs, fs) {
        if (null !== Qs && void 0 !== Qs) {
          if ("object" !== typeof Qs && "function" !== typeof Qs) throw new TypeError("Object expected.");
          var Ts, ws;
          if (fs) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            Ts = Qs[Symbol.asyncDispose]
          }
          if (void 0 === Ts) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            Ts = Qs[Symbol.dispose], fs && (ws = Ts)
          }
          if ("function" !== typeof Ts) throw new TypeError("Object not disposable.");
          ws && (Ts = function() {
            try {
              ws.call(this)
            } catch (ss) {
              return Promise.reject(ss)
            }
          }), ss.stack.push({
            value: Qs,
            dispose: Ts,
            async: fs
          })
        } else fs && ss.stack.push({
          async: !0
        });
        return Qs
      },
      Ks = function(ss) {
        return function(Qs) {
          function fs(fs) {
            Qs.error = Qs.hasError ? new ss(fs, Qs.error, "An error was suppressed during disposal.") : fs, Qs.hasError = !0
          }
          var Ts, ws = 0;
          return function ss() {
            for (; Ts = Qs.stack.pop();) try {
              if (!Ts.async && 1 === ws) return ws = 0, Qs.stack.push(Ts), Promise.resolve().then(ss);
              if (Ts.dispose) {
                var Ds = Ts.dispose.call(Ts.value);
                if (Ts.async) return ws |= 2, Promise.resolve(Ds).then(ss, (function(Qs) {
                  return fs(Qs), ss()
                }))
              } else ws |= 1
            } catch (Ks) {
              fs(Ks)
            }
            if (1 === ws) return Qs.hasError ? Promise.reject(Qs.error) : Promise.resolve();
            if (Qs.hasError) throw Qs.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(ss, Qs, fs) {
        var Ts = new Error(fs);
        return Ts.name = "SuppressedError", Ts.error = ss, Ts.suppressed = Qs, Ts
      });
    (0, Ts.yc)();
    let ls = -1 / 0,
      Fs = -1 / 0,
      vs = null;
    "undefined" !== typeof FinalizationRegistry && (vs = new FinalizationRegistry((ss => {
      const Qs = performance.now();
      "video" === ss.type ? (Qs - ls >= 1e3 && (ws.c._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), ls = Qs), "undefined" !== typeof VideoFrame && ss.data instanceof VideoFrame && ss.data.close()) : (Qs - Fs >= 1e3 && (ws.c._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), Fs = Qs), "undefined" !== typeof AudioData && ss.data instanceof AudioData && ss.data.close())
    })));
    class Us {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const Hs = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      as = new Set(Hs);
    class Bs {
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
        return Math.trunc(Ts.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Ts.v * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(ss, Qs) {
        if (this._closed = !1, ss instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ss instanceof SharedArrayBuffer || ArrayBuffer.isView(ss)) {
          if (!Qs || "object" !== typeof Qs) throw new TypeError("init must be an object.");
          if (void 0 === Qs.format || !as.has(Qs.format)) throw new TypeError("init.format must be one of: " + Hs.join(", "));
          if (!Number.isInteger(Qs.codedWidth) || Qs.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(Qs.codedHeight) || Qs.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== Qs.rotation && ![0, 90, 180, 270].includes(Qs.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Qs.flip && "boolean" !== typeof Qs.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Qs.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Qs.duration && (!Number.isFinite(Qs.duration) || Qs.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Qs.layout) {
            if (!Array.isArray(Qs.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const ss of Qs.layout) {
              if (!ss || "object" !== typeof ss || Array.isArray(ss)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(ss.offset) || ss.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(ss.stride) || ss.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== Qs.visibleRect && (0, Ts.xd)(Qs.visibleRect, "init.visibleRect"), void 0 !== Qs.displayWidth && (!Number.isInteger(Qs.displayWidth) || Qs.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== Qs.displayHeight && (!Number.isInteger(Qs.displayHeight) || Qs.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== Qs.displayWidth !== (void 0 !== Qs.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = Qs.format, this.rotation = Qs.rotation ?? 0, this.flip = Qs.flip ?? !1, this.timestamp = Qs.timestamp, this.duration = Qs.duration ?? 0;
          const fs = Qs.layout ?? Cs(Qs.format, Qs.codedWidth, Qs.codedHeight);
          let ws = Qs.colorSpace ?? null;
          null === ws && (ws = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: Qs.visibleRect?.left ?? 0,
            top: Qs.visibleRect?.top ?? 0,
            width: Qs.visibleRect?.width ?? Qs.codedWidth,
            height: Qs.visibleRect?.height ?? Qs.codedHeight
          }, void 0 !== Qs.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Qs.displayWidth : Qs.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Qs.displayHeight : Qs.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = Qs._doNotCopy ? (0, Ts.vd)(ss) : (0, Ts.vd)(ss).slice(), this._layout = fs, this.colorSpace = new es(ws)
        } else if ("undefined" !== typeof VideoFrame && ss instanceof VideoFrame) {
          if (void 0 !== Qs?.rotation && ![0, 90, 180, 270].includes(Qs.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Qs?.flip && "boolean" !== typeof Qs.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== Qs?.timestamp && !Number.isFinite(Qs?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== Qs?.duration && (!Number.isFinite(Qs.duration) || Qs.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== Qs?.visibleRect && (0, Ts.xd)(Qs.visibleRect, "init.visibleRect"), this._data = ss, this._layout = null, this.format = ss.format, this.visibleRect = {
            left: ss.visibleRect?.x ?? 0,
            top: ss.visibleRect?.y ?? 0,
            width: ss.visibleRect?.width ?? ss.codedWidth,
            height: ss.visibleRect?.height ?? ss.codedHeight
          }, this.rotation = Qs?.rotation ?? 0, this.flip = Qs?.flip ?? !1, this.squarePixelWidth = ss.displayWidth, this.squarePixelHeight = ss.displayHeight, this.timestamp = Qs?.timestamp ?? ss.timestamp / 1e6, this.duration = Qs?.duration ?? (ss.duration ?? 0) / 1e6, this.colorSpace = new es(ss.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && ss instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && ss instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && ss instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && ss instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && ss instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && ss instanceof OffscreenCanvas) {
          if (!Qs || "object" !== typeof Qs) throw new TypeError("init must be an object.");
          if (void 0 !== Qs.rotation && ![0, 90, 180, 270].includes(Qs.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Qs.flip && "boolean" !== typeof Qs.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Qs.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Qs.duration && (!Number.isFinite(Qs.duration) || Qs.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Qs.visibleRect && (0, Ts.xd)(Qs.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new Bs(new VideoFrame(ss, {
            timestamp: Math.trunc(Qs.timestamp * Ts.v),
            duration: Math.trunc((Qs.duration ?? 0) * Ts.v) || void 0,
            visibleRect: Qs.visibleRect && {
              x: Qs.visibleRect.left,
              y: Qs.visibleRect.top,
              width: Qs.visibleRect.width,
              height: Qs.visibleRect.height
            }
          }), Qs);
          let fs = 0,
            ws = 0;
          if ("naturalWidth" in ss ? (fs = ss.naturalWidth, ws = ss.naturalHeight) : "videoWidth" in ss ? (fs = ss.videoWidth, ws = ss.videoHeight) : "width" in ss && (fs = Number(ss.width), ws = Number(ss.height)), !fs || !ws) throw new TypeError("Could not determine dimensions.");
          const Ds = Qs.visibleRect ?? {
              left: 0,
              top: 0,
              width: fs,
              height: ws
            },
            Ks = new OffscreenCanvas(Ds.width, Ds.height),
            ls = Ks.getContext("2d", {
              alpha: (0, Ts.Kb)(),
              willReadFrequently: !0
            });
          if (!ls) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          ls.drawImage(ss, -Ds.left, -Ds.top), this._data = Ks, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Ds.width,
            height: Ds.height
          }, this.squarePixelWidth = Ds.width, this.squarePixelHeight = Ds.height, this.rotation = Qs.rotation ?? 0, this.flip = Qs.flip ?? !1, this.timestamp = Qs.timestamp, this.duration = Qs.duration ?? 0, this.colorSpace = new es({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(ss instanceof Us)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!Qs || "object" !== typeof Qs) throw new TypeError("init must be an object.");
          if (void 0 !== Qs.rotation && ![0, 90, 180, 270].includes(Qs.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Qs.flip && "boolean" !== typeof Qs.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Qs.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Qs.duration && (!Number.isFinite(Qs.duration) || Qs.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = ss, ss._referenceCount++, this.format = ss.getFormat(), null !== this.format && !Hs.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: ss.getCodedWidth(),
              height: ss.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = ss.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = ss.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = Qs.rotation ?? 0, this.flip = Qs.flip ?? !1, this.timestamp = Qs.timestamp, this.duration = Qs.duration ?? 0, this.colorSpace = ss.getColorSpace()
        }
        this.encodeOptions = Qs?.encodeOptions ?? {}, this.pixelAspectRatio = (0, Ts.gd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), vs?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, Ts.K)(null !== this._data), this._data instanceof Us ? new Bs(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : ns(this._data) ? new Bs(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, Ts.K)(this._layout), new Bs(this._data, {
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
        })) : new Bs(this._data, {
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
        this._closed || (vs?.unregister(this), this._data instanceof Us ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : ns(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Gs(ss), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ss.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (ns(this._data)) return this._data.allocationSize(ss);
        return hs(this, ss).allocationSize
      }
      async copyTo(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, Ts.Db)(ss)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Gs(Qs), this._closed) throw new Error("VideoSample is closed.");
        if (null == (Qs.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, Ts.K)(null !== this._data), ns(this._data)) return this._data.copyTo(ss, Qs);
        if (Qs.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(Qs.format)) {
          if (!(this._data instanceof Us)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const fs = this.toVideoFrame(),
              Ts = await fs.copyTo(ss, Qs);
            return fs.close(), Ts
          } {
            const fs = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const Ts = Ds(fs, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, Qs.colorSpace ?? "srgb"), !1);
              if (!(Ts instanceof Bs)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Ts.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${Ts.format}' instead.`);
              return await Ts.copyTo(ss, Qs)
            } catch (as) {
              fs.error = as, fs.hasError = !0
            } finally {
              Ks(fs)
            }
          }
        }
        const fs = hs(this, Qs);
        (0, Ts.K)(this.format);
        const ws = (0, Ts.vd)(ss);
        if (ws.byteLength < fs.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${fs.allocationSize}, Available: ${ws.byteLength}`);
        const ls = ks(this.format);
        let Fs;
        if (this._data instanceof Us) {
          let ss = this._data.getDataPlanes();
          if ((0, Ts._b)(ss) && (ss = await ss), !Array.isArray(ss) || ss.some((ss => !(ss.data instanceof Uint8Array) || !Number.isInteger(ss.stride) || ss.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          Fs = ss
        } else if (this._data instanceof Uint8Array)(0, Ts.K)(this._layout), (0, Ts.K)(this._layout.length === ls.length), Fs = this._layout.map(((ss, Qs) => {
          const fs = Math.ceil(this.codedHeight / ls[Qs].heightDivisor);
          return {
            data: this._data.subarray(ss.offset, ss.offset + ss.stride * fs),
            stride: ss.stride
          }
        }));
        else {
          const ss = this._data.getContext("2d");
          (0, Ts.K)(ss);
          const Qs = ss.getImageData(0, 0, this.codedWidth, this.codedHeight);
          Fs = [{
            data: (0, Ts.vd)(Qs.data),
            stride: 4 * this.codedWidth
          }]
        }
        const vs = [],
          Hs = ls.length;
        for (let Ts = 0; Ts < Hs; Ts++) {
          const ss = fs.computedLayouts[Ts],
            Qs = Fs[Ts].stride,
            Ds = Fs[Ts].data;
          let Ks = ss.sourceTop * Qs;
          Ks += ss.sourceLeftBytes;
          let ls = ss.destinationOffset;
          const Us = ss.sourceWidthBytes,
            Hs = {
              offset: ls,
              stride: ss.destinationStride
            };
          for (let fs = 0; fs < ss.sourceHeight; fs++) {
            if (Ks + Us > Ds.byteLength) throw new Error("Source buffer OOB read.");
            if (ls + Us > ws.byteLength) throw new Error("Destination buffer OOB write.");
            const fs = Ds.subarray(Ks, Ks + Us);
            ws.set(fs, ls), Ks += Qs, ls += ss.destinationStride
          }
          vs.push(Hs)
        }
        if (void 0 !== Qs.format) {
          const ss = this.format.startsWith("RGB") !== Qs.format.startsWith("RGB"),
            Ts = this.format.includes("X") && Qs.format.includes("A");
          if (ss || Ts)
            for (let Qs = 0; Qs < fs.allocationSize; Qs += 4) {
              if (ss) {
                const ss = ws[Qs],
                  fs = ws[Qs + 2];
                ws[Qs] = fs, ws[Qs + 2] = ss
              }
              Ts && (ws[Qs + 3] = 255)
            }
        }
        return vs
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Ts.K)(null !== this._data), this._data instanceof Us) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const ss = this._data.getDataPlanes();
          if ((0, Ts._b)(ss)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const Qs = ss.reduce(((ss, Qs) => ss + Qs.data.byteLength), 0),
            fs = new Uint8Array(Qs);
          let ws = 0;
          const Ds = [];
          for (const Ts of ss) fs.set(Ts.data, ws), Ds.push(ws), ws += Ts.data.byteLength;
          return new VideoFrame(fs, {
            format: this.format,
            layout: ss.map(((ss, Qs) => ({
              offset: Ds[Qs],
              stride: ss.stride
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
        return ns(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, Ts.K)(this._layout), new VideoFrame(this._data, {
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
      draw(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        let vs = 0,
          Us = 0,
          Hs = this.displayWidth,
          as = this.displayHeight,
          Bs = 0,
          Os = 0,
          As = this.displayWidth,
          Ms = this.displayHeight;
        if (void 0 !== Ds ? (vs = Qs, Us = fs, Hs = Ts, as = ws, Bs = Ds, Os = Ks, void 0 !== ls ? (As = ls, Ms = Fs) : (As = Hs, Ms = as)) : (Bs = Qs, Os = fs, void 0 !== Ts && (As = Ts, Ms = ws)), !("undefined" !== typeof CanvasRenderingContext2D && ss instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ss instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(vs)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Us)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(Hs) || Hs < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(as) || as < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(Bs)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Os)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(As) || As < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Ms) || Ms < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: vs,
          sy: Us,
          sWidth: Hs,
          sHeight: as
        } = this._unmapSourceRegion(vs, Us, Hs, as, this.rotation, this.flip));
        const ys = this.toCanvasImageSource();
        ss.save();
        const es = Bs + As / 2,
          ns = Os + Ms / 2;
        ss.translate(es, ns), this.flip && ss.scale(-1, 1), ss.rotate(this.rotation * Math.PI / 180);
        const Ns = this.rotation % 180 === 0 ? 1 : As / Ms;
        ss.scale(1 / Ns, Ns), ss.drawImage(ys, vs, Us, Hs, as, -As / 2, -Ms / 2, As, Ms), ss.restore()
      }
      drawWithFit(ss, Qs) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && ss instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ss instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Qs || "object" !== typeof Qs) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(Qs.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== Qs.rotation && ![0, 90, 180, 270].includes(Qs.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== Qs.flip && "boolean" !== typeof Qs.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== Qs.crop && cs(Qs.crop, "options.");
        const fs = ss.canvas.width,
          Ts = ss.canvas.height,
          ws = Qs.rotation ?? this.rotation,
          Ds = Qs.flip ?? this.flip,
          [Ks, ls] = ws % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Fs, vs, Us, Hs, as = Qs.crop;
        as && (as = Ns(as, Ks, ls));
        const {
          sx: Bs,
          sy: Os,
          sWidth: As,
          sHeight: Ms
        } = this._unmapSourceRegion(Qs.crop?.left ?? 0, Qs.crop?.top ?? 0, Qs.crop?.width ?? Ks, Qs.crop?.height ?? ls, ws, Ds);
        if ("fill" === Qs.fit) Fs = 0, vs = 0, Us = fs, Hs = Ts;
        else {
          const [ss, ws] = Qs.crop ? [Qs.crop.width, Qs.crop.height] : [Ks, ls], Ds = "contain" === Qs.fit ? Math.min(fs / ss, Ts / ws) : Math.max(fs / ss, Ts / ws);
          Us = ss * Ds, Hs = ws * Ds, Fs = (fs - Us) / 2, vs = (Ts - Hs) / 2
        }
        ss.save();
        const ys = ws % 180 === 0 ? 1 : Us / Hs;
        ss.translate(fs / 2, Ts / 2), Ds && ss.scale(-1, 1), ss.rotate(ws * Math.PI / 180), ss.scale(1 / ys, ys), ss.translate(-fs / 2, -Ts / 2), ss.drawImage(this.toCanvasImageSource(), Bs, Os, As, Ms, Fs, vs, Us, Hs), ss.restore()
      }
      _unmapSourceRegion(ss, Qs, fs, Ts, ws, Ds) {
        if (Ds) {
          ss = (ws % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - ss - fs
        }
        return 90 === ws ? [ss, Qs, fs, Ts] = [Qs, this.squarePixelHeight - ss - fs, Ts, fs] : 180 === ws ? [ss, Qs] = [this.squarePixelWidth - ss - fs, this.squarePixelHeight - Qs - Ts] : 270 === ws && ([ss, Qs, fs, Ts] = [this.squarePixelWidth - Qs - Ts, ss, Ts, fs]), {
          sx: ss,
          sy: Qs,
          sWidth: fs,
          sHeight: Ts
        }
      }
      _drawWithFitAndMipmapping(ss, Qs, fs) {
        const Ts = ss.width,
          ws = ss.height,
          [Ds, Ks] = fs.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          ls = fs.crop ? fs.crop.width : Ds,
          Fs = fs.crop ? fs.crop.height : Ks;
        let vs = 0;
        2 * Ts < ls && 2 * ws < Fs && (vs = Math.floor(Math.log2(Math.min(ls / Ts, Fs / ws))));
        const Us = Ts * 2 ** vs,
          Hs = ws * 2 ** vs,
          {
            canvas: as,
            context: Bs,
            isNew: Os
          } = vs > 0 ? ys(Us, Hs) : {
            canvas: ss,
            context: Qs,
            isNew: fs.targetIsFresh
          };
        Bs.imageSmoothingQuality = "high", fs.fillBlack ? (Bs.fillStyle = "black", Bs.fillRect(0, 0, Us, Hs)) : Os || Bs.clearRect(0, 0, Us, Hs), this.drawWithFit(Bs, {
          fit: fs.fit,
          rotation: fs.rotation,
          flip: fs.flip,
          crop: fs.crop
        }), Bs.globalCompositeOperation = "copy";
        for (let As = vs; As > 1; As--) {
          const ss = Ts * 2 ** As,
            Qs = ws * 2 ** As;
          Bs.drawImage(as, 0, 0, ss, Qs, 0, 0, ss / 2, Qs / 2)
        }
        Bs.globalCompositeOperation = "source-over", vs > 0 && (Qs.imageSmoothingQuality = "high", Qs.globalCompositeOperation = "copy", Qs.drawImage(as, 0, 0, 2 * Ts, 2 * ws, 0, 0, Ts, ws), Qs.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Ts.K)(null !== this._data), this._data instanceof Us || this._data instanceof Uint8Array) {
          const ss = this.toVideoFrame();
          return queueMicrotask((() => ss.close())), ss
        }
        return this._data
      }
      async transform(ss) {
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.width && (!Number.isInteger(ss.width) || ss.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== ss.height && (!Number.isInteger(ss.height) || ss.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== ss.roundDimensionsTo && (!Number.isInteger(ss.roundDimensionsTo) || ss.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== ss.fit && !["fill", "contain", "cover"].includes(ss.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== ss.width && void 0 !== ss.height && void 0 === ss.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== ss.rotate && ![0, 90, 180, 270].includes(ss.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== ss.flip && "boolean" !== typeof ss.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== ss.crop && cs(ss.crop, "options."), void 0 !== ss.alpha && !["keep", "discard"].includes(ss.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: Qs,
          flip: fs
        } = (0, Ts.mb)(this.rotation, this.flip, ss.rotate ?? 0, ss.flip ?? !1), [ws, Ds] = Qs % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Ks = ss.crop;
        Ks && (Ks = Ns(Ks, ws, Ds));
        const ls = Ks ? Ks.width : ws,
          Fs = Ks ? Ks.height : Ds,
          vs = ls / Fs;
        let Us, Hs;
        void 0 !== ss.width && void 0 === ss.height ? (Us = ss.width, Hs = Us / vs) : void 0 === ss.width && void 0 !== ss.height ? (Hs = ss.height, Us = Hs * vs) : void 0 !== ss.width && void 0 !== ss.height ? (Us = ss.width, Hs = ss.height) : (Us = ls, Hs = Fs), Us = (0, Ts.Rc)(Us, ss.roundDimensionsTo ?? 1), Hs = (0, Ts.Rc)(Hs, ss.roundDimensionsTo ?? 1);
        const as = {
          width: Us,
          height: Hs,
          fit: ss.fit ?? "fill",
          rotation: Qs,
          flip: fs,
          crop: Ks ?? {
            left: 0,
            top: 0,
            width: ws,
            height: Ds
          },
          alpha: ss.alpha ?? "keep"
        };
        for (const Bs of Os) {
          let ss = Bs(this, as);
          if ((0, Ts._b)(ss) && (ss = await ss), null !== ss) return ss
        }
        const {
          canvas: As,
          context: Ms,
          isNew: es
        } = ys(as.width, as.height);
        return this._drawWithFitAndMipmapping(As, Ms, {
          fit: as.fit,
          rotation: as.rotation,
          flip: as.flip,
          crop: as.crop,
          targetIsFresh: es,
          fillBlack: "discard" === as.alpha
        }), new Bs(As, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(ss) {
        if (![0, 90, 180, 270].includes(ss)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = ss
      }
      setFlip(ss) {
        if ("boolean" !== typeof ss) throw new TypeError("newFlip must be a boolean.");
        this.flip = ss
      }
      setTimestamp(ss) {
        if (!Number.isFinite(ss)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ss
      }
      setDuration(ss) {
        if (!Number.isFinite(ss) || ss < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = ss
      }
      setEncodeOptions(ss) {
        if (!ss || "object" !== typeof ss) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = ss
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const Os = [],
      As = [];
    let Ms = 0;
    const ys = (ss, Qs) => {
      for (const Ts of As)
        if (Ts.canvas.width === ss && Ts.canvas.height === Qs) return Ts.age = Ms++, {
          canvas: Ts.canvas,
          context: Ts.context,
          isNew: !1
        };
      let fs;
      if ("undefined" !== typeof OffscreenCanvas) fs = new OffscreenCanvas(ss, Qs);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        fs = document.createElement("canvas"), fs.width = ss, fs.height = Qs
      }
      const ws = fs.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!ws) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return As.length >= 3 && As.splice((0, Ts.F)(As, (ss => ss.age)), 1), As.push({
        canvas: fs,
        context: ws,
        age: Ms++
      }), {
        canvas: fs,
        context: ws,
        isNew: !0
      }
    };
    class es {
      constructor(ss) {
        if (void 0 !== ss) {
          if (!ss || "object" !== typeof ss) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const Qs = Object.keys(Ts.g);
          if (null != ss.primaries && !Qs.includes(ss.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${Qs.join(", ")}.`);
          const fs = Object.keys(Ts.w);
          if (null != ss.transfer && !fs.includes(ss.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${fs.join(", ")}.`);
          const ws = Object.keys(Ts.r);
          if (null != ss.matrix && !ws.includes(ss.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${ws.join(", ")}.`);
          if (null != ss.fullRange && "boolean" !== typeof ss.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = ss?.primaries ?? null, this.transfer = ss?.transfer ?? null, this.matrix = ss?.matrix ?? null, this.fullRange = ss?.fullRange ?? null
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
    const ns = ss => "undefined" !== typeof VideoFrame && ss instanceof VideoFrame,
      Ns = (ss, Qs, fs) => {
        const ws = Math.min(ss.left, Qs),
          Ds = Math.min(ss.top, fs),
          Ks = Math.min(ss.width, Qs - ws),
          ls = Math.min(ss.height, fs - Ds);
        return (0, Ts.K)(Ks >= 0), (0, Ts.K)(ls >= 0), {
          left: ws,
          top: Ds,
          width: Ks,
          height: ls
        }
      },
      cs = (ss, Qs) => {
        if (!ss || "object" !== typeof ss) throw new TypeError(Qs + "crop, when provided, must be an object.");
        if (!Number.isInteger(ss.left) || ss.left < 0) throw new TypeError(Qs + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(ss.top) || ss.top < 0) throw new TypeError(Qs + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(ss.width) || ss.width < 0) throw new TypeError(Qs + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(ss.height) || ss.height < 0) throw new TypeError(Qs + "crop.height must be a non-negative integer.")
      },
      Gs = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.colorSpace && !["display-p3", "srgb"].includes(ss.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== ss.format && "string" !== typeof ss.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== ss.layout) {
          if (!Array.isArray(ss.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const Qs of ss.layout) {
            if (!Qs || "object" !== typeof Qs) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(Qs.offset) || Qs.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(Qs.stride) || Qs.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== ss.rect) {
          if (!ss.rect || "object" !== typeof ss.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== ss.rect.x && (!Number.isInteger(ss.rect.x) || ss.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== ss.rect.y && (!Number.isInteger(ss.rect.y) || ss.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== ss.rect.width && (!Number.isInteger(ss.rect.width) || ss.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== ss.rect.height && (!Number.isInteger(ss.rect.height) || ss.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      Cs = (ss, Qs, fs) => {
        const Ts = ks(ss),
          ws = [];
        let Ds = 0;
        for (const Ks of Ts) {
          const ss = Math.ceil(Qs / Ks.widthDivisor),
            Ts = Math.ceil(fs / Ks.heightDivisor),
            ls = ss * Ks.sampleBytes,
            Fs = ls * Ts;
          ws.push({
            offset: Ds,
            stride: ls
          }), Ds += Fs
        }
        return ws
      },
      ks = ss => {
        const Qs = (ss, Qs, fs, Ts, ws) => {
          const Ds = [{
            sampleBytes: ss,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: Qs,
            widthDivisor: fs,
            heightDivisor: Ts
          }, {
            sampleBytes: Qs,
            widthDivisor: fs,
            heightDivisor: Ts
          }];
          return ws && Ds.push({
            sampleBytes: ss,
            widthDivisor: 1,
            heightDivisor: 1
          }), Ds
        };
        switch (ss) {
          case "I420":
            return Qs(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return Qs(2, 2, 2, 2, !1);
          case "I420A":
            return Qs(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return Qs(2, 2, 2, 2, !0);
          case "I422":
            return Qs(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return Qs(2, 2, 2, 1, !1);
          case "I422A":
            return Qs(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return Qs(2, 2, 2, 1, !0);
          case "I444":
            return Qs(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return Qs(2, 2, 1, 1, !1);
          case "I444A":
            return Qs(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return Qs(2, 2, 1, 1, !0);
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
            (0, Ts.I)(ss), (0, Ts.K)(!1)
        }
      },
      hs = (ss, Qs) => {
        const fs = {
            left: 0,
            top: 0,
            width: ss.codedWidth,
            height: ss.codedHeight
          },
          Ts = Qs.rect,
          ws = Zs(fs, Ts, ss.codedWidth, ss.codedHeight, ss.format),
          Ds = Qs.layout;
        let Ks;
        if (Qs.format && Qs.format !== ss.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Qs.format)) throw new Error("NotSupportedError: Invalid destination format.");
          Ks = Qs.format
        } else Ks = ss.format;
        return ds(ws, Ks, Ds)
      },
      Zs = (ss, Qs, fs, Ts, ws) => {
        const Ds = {
          ...ss
        };
        if (void 0 !== Qs) {
          if (0 === Qs.width || 0 === Qs.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((Qs.x || 0) + (Qs.width || 0) > fs) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((Qs.y || 0) + (Qs.height || 0) > Ts) throw new TypeError("visibleRect exceeds codedHeight.");
          Ds.x = Qs.x || 0, Ds.y = Qs.y || 0, Ds.width = Qs.width || 0, Ds.height = Qs.height || 0
        }
        if (!Ls(ws, Ds)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Ds
      },
      Ls = (ss, Qs) => {
        if (null === ss) return !0;
        const fs = ks(ss);
        for (let Ts = 0; Ts < fs.length; Ts++) {
          const ss = fs[Ts],
            ws = ss.widthDivisor,
            Ds = ss.heightDivisor;
          if ((Qs.x || 0) % ws !== 0) return !1;
          if ((Qs.y || 0) % Ds !== 0) return !1
        }
        return !0
      },
      ds = (ss, Qs, fs) => {
        const Ts = ks(Qs),
          ws = Ts.length;
        if (void 0 !== fs && fs.length !== ws) throw new TypeError(`Layout must have ${ws} planes.`);
        let Ds = 0;
        const Ks = [],
          ls = [];
        for (let Fs = 0; Fs < ws; Fs++) {
          const Qs = Ts[Fs],
            ws = Qs.sampleBytes,
            vs = Qs.widthDivisor,
            Us = Qs.heightDivisor,
            Hs = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (Hs.sourceTop = Math.ceil(Math.trunc(ss.y || 0) / Us), Hs.sourceHeight = Math.ceil(Math.trunc(ss.height || 0) / Us), Hs.sourceLeftBytes = Math.floor(Math.trunc(ss.x || 0) / vs) * ws, Hs.sourceWidthBytes = Math.floor(Math.trunc(ss.width || 0) / vs) * ws, void 0 !== fs) {
            const ss = fs[Fs];
            if (ss.stride < Hs.sourceWidthBytes) throw new TypeError(`Stride for plane ${Fs} is too small.`);
            Hs.destinationOffset = ss.offset, Hs.destinationStride = ss.stride
          } else Hs.destinationOffset = Ds, Hs.destinationStride = Hs.sourceWidthBytes;
          const as = Hs.destinationStride * Hs.sourceHeight + Hs.destinationOffset;
          if (as > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          ls.push(as), Ds = Math.max(Ds, as);
          for (let ss = 0; ss < Fs; ss++) {
            const Qs = Ks[ss];
            if (!(ls[Fs] <= Qs.destinationOffset || ls[ss] <= Hs.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          Ks.push(Hs)
        }
        return {
          allocationSize: Ds,
          computedLayouts: Ks
        }
      },
      ts = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class rs {
      constructor() {
        this._referenceCount = 0
      }
    }
    class us {
      get microsecondTimestamp() {
        return Math.trunc(Ts.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Ts.v * this.duration)
      }
      constructor(ss) {
        if (this._closed = !1, ms(ss)) {
          if (null === ss.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = ss, this.format = ss.format, this.sampleRate = ss.sampleRate, this.numberOfFrames = ss.numberOfFrames, this.numberOfChannels = ss.numberOfChannels, this.timestamp = ss.timestamp / 1e6, this.duration = ss.numberOfFrames / ss.sampleRate
        } else if (ss instanceof rs) {
          if (this._data = ss, ss._referenceCount++, this.format = ss.getFormat(), !ts.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = ss.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = ss.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = ss.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = ss.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!ss || "object" !== typeof ss) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!ts.has(ss.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(ss.sampleRate) || ss.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(ss.numberOfChannels) || 0 === ss.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(ss?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const Qs = ss.data.byteLength / (Is(ss.format) * ss.numberOfChannels);
          if (!Number.isInteger(Qs)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let fs;
          if (this.format = ss.format, this.sampleRate = ss.sampleRate, this.numberOfFrames = Qs, this.numberOfChannels = ss.numberOfChannels, this.timestamp = ss.timestamp, this.duration = Qs / ss.sampleRate, ss.data instanceof ArrayBuffer) fs = new Uint8Array(ss.data);
          else {
            if (!ArrayBuffer.isView(ss.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            fs = new Uint8Array(ss.data.buffer, ss.data.byteOffset, ss.data.byteLength)
          }
          const Ts = this.numberOfFrames * this.numberOfChannels * Is(this.format);
          if (fs.byteLength < Ts) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = fs
        }
        vs?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(ss) {
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ss.planeIndex) || ss.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ss.format && !ts.has(ss.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ss.frameOffset && (!Number.isInteger(ss.frameOffset) || ss.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ss.frameCount && (!Number.isInteger(ss.frameCount) || ss.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Qs = ss.format ?? this.format,
          fs = ss.frameOffset ?? 0;
        if (fs >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const Ts = void 0 !== ss.frameCount ? ss.frameCount : this.numberOfFrames - fs;
        if (Ts > this.numberOfFrames - fs) throw new RangeError("frameCount out of range");
        const ws = Is(Qs),
          Ds = ps(Qs);
        if (Ds && ss.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Ds && 0 !== ss.planeIndex) throw new RangeError("planeIndex out of range");
        return (Ds ? Ts : Ts * this.numberOfChannels) * ws
      }
      copyTo(ss, Qs) {
        if (!(0, Ts.Db)(ss)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!Qs || "object" !== typeof Qs) throw new TypeError("options must be an object.");
        if (!Number.isInteger(Qs.planeIndex) || Qs.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== Qs.format && !ts.has(Qs.format)) throw new TypeError("Invalid format.");
        if (void 0 !== Qs.frameOffset && (!Number.isInteger(Qs.frameOffset) || Qs.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== Qs.frameCount && (!Number.isInteger(Qs.frameCount) || Qs.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: fs,
          frameCount: ws,
          frameOffset: Ds
        } = Qs;
        let {
          planeIndex: Ks
        } = Qs, ls = this.format;
        const Fs = fs ?? this.format;
        if (!Fs) throw new Error("Destination format not determined");
        const vs = this.numberOfFrames,
          Us = this.numberOfChannels,
          Hs = Ds ?? 0;
        if (Hs >= vs) throw new RangeError("frameOffset out of range");
        const as = void 0 !== ws ? ws : vs - Hs;
        if (as > vs - Hs) throw new RangeError("frameCount out of range");
        const Bs = Is(Fs),
          Os = ps(Fs);
        if (Os && Ks >= Us) throw new RangeError("planeIndex out of range");
        if (!Os && 0 !== Ks) throw new RangeError("planeIndex out of range");
        const As = (Os ? as : as * Us) * Bs;
        if (ss.byteLength < As) throw new RangeError("Destination buffer is too small");
        const Ms = (0, Ts.sd)(ss),
          ys = qs(Fs);
        if (ms(this._data)) {
          if ((0, Ts.gc)() && Us > 2 && Fs !== ls) return void Vs(this._data, Ms, ls, Fs, Us, Ks, Hs, as);
          try {
            return void this._data.copyTo(ss, {
              planeIndex: Ks,
              frameOffset: Hs,
              frameCount: as,
              format: Fs
            })
          } catch (Cs) {
            if ("f32-planar" === Fs) throw Cs;
            ls = "f32-planar"
          }
        }
        const es = xs(ls),
          ns = Is(ls),
          Ns = ps(ls);
        let cs;
        if (this._data instanceof rs) {
          const ss = ss => {
            const Qs = this._data.getDataPlane(ss);
            if (!(Qs instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const fs = vs * ns * (Ns ? 1 : Us);
            if (Qs.byteLength !== fs) throw new TypeError(`Data plane ${ss} has invalid size. Expected exactly ${fs} bytes, got ${Qs.byteLength} bytes.`);
            return Qs
          };
          if (Ns)
            if (Os) cs = ss(Ks), Ks = 0;
            else {
              cs = new Uint8Array(vs * ns * Us);
              for (let Qs = 0; Qs < Us; Qs++) {
                const fs = ss(Qs);
                cs.set(fs, Qs * vs * ns)
              }
            }
          else cs = ss(0)
        } else if (this._data instanceof Uint8Array) cs = this._data;
        else if ((0, Ts.K)("f32-planar" === ls), Os) cs = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: Ks
        })), this._data.copyTo(cs, {
          format: "f32-planar",
          planeIndex: Ks
        }), Ks = 0;
        else {
          cs = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Us);
          for (let ss = 0; ss < Us; ss++) this._data.copyTo(cs.subarray(ss * vs * ns, (ss + 1) * vs * ns), {
            format: "f32-planar",
            planeIndex: ss
          })
        }
        const Gs = (0, Ts.sd)(cs);
        for (let Ts = 0; Ts < as; Ts++)
          if (Os) {
            let ss;
            ss = Ns ? (Ks * vs + (Ts + Hs)) * ns : ((Ts + Hs) * Us + Ks) * ns;
            ys(Ms, Ts * Bs, es(Gs, ss))
          } else
            for (let ss = 0; ss < Us; ss++) {
              let Qs;
              Qs = Ns ? (ss * vs + (Ts + Hs)) * ns : ((Ts + Hs) * Us + ss) * ns;
              ys(Ms, (Ts * Us + ss) * Bs, es(Gs, Qs))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof rs) {
          const ss = new us(this._data);
          return ss.setTimestamp(this.timestamp), ss
        }
        if (ms(this._data)) {
          const ss = new us(this._data.clone());
          return ss.setTimestamp(this.timestamp), ss
        }
        return new us({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(ss) || ss < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(Qs) || Qs < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (ss > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (Qs > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (Qs < ss) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const fs = Qs - ss,
          Ts = Is(this.format);
        let ws;
        if (ps(this.format)) {
          const Qs = fs * Ts;
          if (ws = new Uint8Array(Qs * this.numberOfChannels), fs > 0)
            for (let Ts = 0; Ts < this.numberOfChannels; Ts++) this.copyTo(ws.subarray(Ts * Qs, (Ts + 1) * Qs), {
              planeIndex: Ts,
              format: this.format,
              frameOffset: ss,
              frameCount: fs
            })
        } else ws = new Uint8Array(fs * this.numberOfChannels * Ts), fs > 0 && this.copyTo(ws, {
          planeIndex: 0,
          format: this.format,
          frameOffset: ss,
          frameCount: fs
        });
        return new us({
          data: ws,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + ss / this.sampleRate
        })
      }
      close() {
        this._closed || (vs?.unregister(this), this._data instanceof rs ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : ms(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof rs ? this._createAudioDataFromData() : ms(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (ps(this.format)) {
          const ss = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            Qs = new ArrayBuffer(ss * this.numberOfChannels);
          for (let fs = 0; fs < this.numberOfChannels; fs++) this.copyTo(new Uint8Array(Qs, fs * ss, ss), {
            planeIndex: fs,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: Qs
          })
        } {
          const ss = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(ss, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: ss
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const ss = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          Qs = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let fs = 0; fs < this.numberOfChannels; fs++) this.copyTo(Qs, {
          planeIndex: fs,
          format: "f32-planar"
        }), ss.copyToChannel(Qs, fs);
        return ss
      }
      setTimestamp(ss) {
        if (!Number.isFinite(ss)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ss
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(ss, Qs) {
        if (!(ss instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const fs = ss.numberOfChannels,
          Ts = ss.sampleRate,
          ws = ss.length,
          Ds = Math.floor(24e4 / fs);
        let Ks = 0,
          ls = ws;
        for (; ls > 0;) {
          const ws = Math.min(Ds, ls),
            Fs = new Float32Array(fs * ws);
          for (let Qs = 0; Qs < fs; Qs++) ss.copyFromChannel(Fs.subarray(Qs * ws, (Qs + 1) * ws), Qs, Ks);
          yield new us({
            format: "f32-planar",
            sampleRate: Ts,
            numberOfFrames: ws,
            numberOfChannels: fs,
            timestamp: Qs + Ks / Ts,
            data: Fs
          }), Ks += ws, ls -= ws
        }
      }
      static fromAudioBuffer(ss, Qs) {
        if (!(ss instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const fs = ss.numberOfChannels,
          Ts = ss.sampleRate,
          ws = ss.length,
          Ds = Math.floor(24e4 / fs);
        let Ks = 0,
          ls = ws;
        const Fs = [];
        for (; ls > 0;) {
          const ws = Math.min(Ds, ls),
            vs = new Float32Array(fs * ws);
          for (let Qs = 0; Qs < fs; Qs++) ss.copyFromChannel(vs.subarray(Qs * ws, (Qs + 1) * ws), Qs, Ks);
          const Us = new us({
            format: "f32-planar",
            sampleRate: Ts,
            numberOfFrames: ws,
            numberOfChannels: fs,
            timestamp: Qs + Ks / Ts,
            data: vs
          });
          Fs.push(Us), Ks += ws, ls -= ws
        }
        return Fs
      }
    }
    const Is = ss => {
        switch (ss) {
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
      ps = ss => {
        switch (ss) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      xs = ss => {
        switch (ss) {
          case "u8":
          case "u8-planar":
            return (ss, Qs) => (ss.getUint8(Qs) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (ss, Qs) => ss.getInt16(Qs, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (ss, Qs) => ss.getInt32(Qs, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (ss, Qs) => ss.getFloat32(Qs, !0)
        }
      },
      qs = ss => {
        switch (ss) {
          case "u8":
          case "u8-planar":
            return (ss, Qs, fs) => ss.setUint8(Qs, (0, Ts.Y)(Math.round(128 * fs) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (ss, Qs, fs) => ss.setInt16(Qs, (0, Ts.Y)(Math.round(32768 * fs), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (ss, Qs, fs) => ss.setInt32(Qs, (0, Ts.Y)(Math.round(2147483648 * fs), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (ss, Qs, fs) => ss.setFloat32(Qs, fs, !0)
        }
      },
      ms = ss => "undefined" !== typeof AudioData && ss instanceof AudioData,
      is = ss => {
        switch (ss) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return ss
        }
      },
      Vs = (ss, Qs, fs, ws, Ds, Ks, ls, Fs) => {
        const vs = xs(fs),
          Us = qs(ws),
          Hs = Is(fs),
          as = Is(ws),
          Bs = ps(fs);
        if (ps(ws))
          if (Bs) {
            const ws = new ArrayBuffer(Fs * Hs),
              Ds = (0, Ts.sd)(ws);
            ss.copyTo(ws, {
              planeIndex: Ks,
              frameOffset: ls,
              frameCount: Fs,
              format: fs
            });
            for (let ss = 0; ss < Fs; ss++) {
              Us(Qs, ss * as, vs(Ds, ss * Hs))
            }
          } else {
            const ws = new ArrayBuffer(Fs * Ds * Hs),
              Bs = (0, Ts.sd)(ws);
            ss.copyTo(ws, {
              planeIndex: 0,
              frameOffset: ls,
              frameCount: Fs,
              format: fs
            });
            for (let ss = 0; ss < Fs; ss++) {
              Us(Qs, ss * as, vs(Bs, (ss * Ds + Ks) * Hs))
            }
          }
        else if (Bs) {
          const ws = new ArrayBuffer(Fs * Hs),
            Ks = (0, Ts.sd)(ws);
          for (let Ts = 0; Ts < Ds; Ts++) {
            ss.copyTo(ws, {
              planeIndex: Ts,
              frameOffset: ls,
              frameCount: Fs,
              format: fs
            });
            for (let ss = 0; ss < Fs; ss++) {
              Us(Qs, (ss * Ds + Ts) * as, vs(Ks, ss * Hs))
            }
          }
        } else {
          const ws = new ArrayBuffer(Fs * Ds * Hs),
            Ks = (0, Ts.sd)(ws);
          ss.copyTo(ws, {
            planeIndex: 0,
            frameOffset: ls,
            frameCount: Fs,
            format: fs
          });
          for (let ss = 0; ss < Fs; ss++)
            for (let fs = 0; fs < Ds; fs++) {
              const Ts = ss * Ds + fs;
              Us(Qs, Ts * as, vs(Ks, Ts * Hs))
            }
        }
      },
      Es = (ss, Qs) => {
        const fs = ss.allocationSize({
            format: Qs,
            planeIndex: 0
          }),
          Ts = new ArrayBuffer(fs);
        return ss.copyTo(Ts, {
          format: Qs,
          planeIndex: 0
        }), new us({
          data: Ts,
          format: Qs,
          numberOfChannels: ss.numberOfChannels,
          sampleRate: ss.sampleRate,
          timestamp: ss.timestamp,
          duration: ss.duration
        })
      }
  },
  41999: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks,
      h: () => vs,
      i: () => Ds,
      m: () => Fs
    });
    const Ts = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      ws = /^WEBVTT(.|\n)*?\n{2}/,
      Ds = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class Ks {
      constructor(ss) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = ss
      }
      parse(ss) {
        let Qs;
        if (ss = ss.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Ts.lastIndex = 0, !this.preambleText) {
          if (!ws.test(ss)) throw new Error("WebVTT preamble incorrect.");
          Qs = Ts.exec(ss);
          const fs = ss.slice(0, Qs?.index ?? ss.length).trimEnd();
          if (!fs) throw new Error("No WebVTT preamble provided.");
          this.preambleText = fs, Qs && (ss = ss.slice(Qs.index), Ts.lastIndex = 0)
        }
        for (; Qs = Ts.exec(ss);) {
          const fs = ss.slice(0, Qs.index),
            ws = Qs[1],
            Ds = Qs.index + Qs[0].length,
            Ks = ss.indexOf("\n", Ds) + 1,
            ls = ss.slice(Ds, Ks).trim();
          let vs = ss.indexOf("\n\n", Ds); - 1 === vs && (vs = ss.length);
          const Us = Fs(Qs[2]),
            Hs = Fs(Qs[3]) - Us,
            as = ss.slice(Ks, vs).trim();
          ss = ss.slice(vs).trimStart(), Ts.lastIndex = 0;
          const Bs = {
              timestamp: Us / 1e3,
              duration: Hs / 1e3,
              text: as,
              identifier: ws,
              settings: ls,
              notes: fs
            },
            Os = {};
          this.preambleEmitted || (Os.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(Bs, Os)
        }
      }
    }
    const ls = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      Fs = ss => {
        const Qs = ls.exec(ss);
        if (!Qs) throw new Error("Expected match.");
        return 36e5 * Number(Qs[1] || "0") + 6e4 * Number(Qs[2]) + 1e3 * Number(Qs[3]) + Number(Qs[4])
      },
      vs = ss => {
        const Qs = Math.floor(ss / 36e5),
          fs = Math.floor(ss % 36e5 / 6e4),
          Ts = Math.floor(ss % 6e4 / 1e3),
          ws = ss % 1e3;
        return Qs.toString().padStart(2, "0") + ":" + fs.toString().padStart(2, "0") + ":" + Ts.toString().padStart(2, "0") + "." + ws.toString().padStart(3, "0")
      }
  },
  42013: (ss, Qs, fs) => {
    var Ts;
    fs.d(Qs, {
      c: () => vs,
      d: () => Us,
      e: () => as,
      f: () => Ks
    });
    var ws = fs(42022),
      Ds = fs(41947);
    "undefined" !== typeof(Ts || (Ts = fs.t(ws, 2))) && (Ts || (Ts = fs.t(ws, 2)));
    class Ks extends Ds.m {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(ss) {
        !1 !== this._monotonicity && (this._monotonicity = ss)
      }
      _dispatchWrite(ss, Qs) {
        this.onwrite?.(ss, Qs), this._emit("write", {
          start: ss,
          end: Qs
        })
      }
      slice(ss) {
        if (!Number.isInteger(ss) || ss < 0) throw new TypeError("offset must be a non-negative integer.");
        return new Hs(this, ss)
      }
    }
    const ls = 65536,
      Fs = 2 ** 32;
    class vs extends Ks {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !ss || "object" !== typeof ss) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== ss.onFinalize && "function" !== typeof ss.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = ss, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(ls, {
            maxByteLength: Fs
          })
        } catch {
          this._buffer = new ArrayBuffer(ls), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(ls);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(ss) {
        let Qs = this._buffer.byteLength;
        for (; Qs < ss;) Qs *= 2;
        if (Qs !== this._buffer.byteLength) {
          if (Qs > Fs) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(Qs);
          else {
            const ss = new ArrayBuffer(Qs),
              fs = new Uint8Array(ss);
            fs.set(this._bytes, 0), this._buffer = ss, this._bytes = fs
          }
        }
      }
      _start() {}
      _write(ss, Qs) {
        this._ensureSize(Qs + ss.byteLength), this._bytes.set(ss, Qs), this._maxPos = Math.max(this._maxPos, Qs + ss.byteLength), this._dispatchWrite(Qs, Qs + ss.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(ss, Qs) {
        return this._bytes.slice(ss, Qs)
      }
    }
    class Us extends Ks {
      _start() {}
      _write(ss, Qs) {
        this._dispatchWrite(Qs, Qs + ss.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class Hs extends Ks {
      constructor(ss, Qs) {
        super(), this._baseTarget = ss, this._offset = Qs
      }
      _start() {}
      _write(ss, Qs) {
        this._baseTarget._write(ss, this._offset + Qs), this._dispatchWrite(Qs, Qs + ss.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(ss) {
        super._setMonotonicity(ss), this._baseTarget._setMonotonicity(ss)
      }
    }
    class as {
      constructor(ss, Qs) {
        if (this.rootPath = ss, this.getTarget = Qs, "string" !== typeof ss) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof Qs) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  41994: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    const Ts = "Mediabunny v1.61.3"
  },
  42005: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws
    });
    var Ts = fs(41947);
    class ws {
      constructor(ss, Qs) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, ss._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = ss, ss._setMonotonicity(Qs), ss._writerAcquired = !0
      }
      start() {
        (0, Ts.K)(!this.started), this.target._start(), this.started = !0
      }
      write(ss) {
        (0, Ts.K)(this.started && !this.finalized), this.maybeTrackWrites(ss), this.target._write(ss, this.pos), this.pos += ss.byteLength
      }
      seek(ss) {
        this.pos = ss
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, Ts.K)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, Ts.K)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(ss) {
        if (!this.trackedWrites) return;
        let Qs = this.getPos();
        if (Qs < this.trackedStart) {
          if (Qs + ss.byteLength <= this.trackedStart) return;
          ss = ss.subarray(this.trackedStart - Qs), Qs = 0
        }
        const fs = Qs + ss.byteLength - this.trackedStart;
        let Ts = this.trackedWrites.byteLength;
        for (; Ts < fs;) Ts *= 2;
        if (Ts !== this.trackedWrites.byteLength) {
          const ss = new Uint8Array(Ts);
          ss.set(this.trackedWrites, 0), this.trackedWrites = ss
        }
        this.trackedWrites.set(ss, Qs - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, Qs + ss.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const ss = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, ss
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);