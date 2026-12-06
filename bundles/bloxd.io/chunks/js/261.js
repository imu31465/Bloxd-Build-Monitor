/*! For license information please see g2svyd.261.f8d2aa12.chunk.js.LICENSE.txt */
export const id = 261;
export const ids = [261];
export const modules = {
  43021: (ss, Cs, ts) => {
    function ks() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function os(ss) {
      return ss instanceof Uint8Array && (!ks() || !Buffer.isBuffer(ss))
    }

    function Es(ss) {
      return ss instanceof ArrayBuffer
    }

    function Ps(ss) {
      return !!ks() && Buffer.isBuffer(ss)
    }
    var Os = ts(43029).d,
      zs = ts(43032).b,
      hs = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Cs.d = function(ss) {
      if (!os(ss) && !Es(ss) && !Ps(ss)) throw new TypeError(hs);
      var Cs = !1,
        ts = !1;
      os(ss) ? Cs = !0 : Es(ss) && (ts = !0, ss = new Uint8Array(ss));
      var ks, Os, ps, xs = new zs(ss),
        Ds = xs.maxCompressedLength();
      if (Cs ? (ks = new Uint8Array(Ds), ps = xs.compressToBuffer(ks)) : ts ? (ks = new ArrayBuffer(Ds), Os = new Uint8Array(ks), ps = xs.compressToBuffer(Os)) : (ks = Buffer.alloc(Ds), ps = xs.compressToBuffer(ks)), !ks.slice) {
        var qs = new Uint8Array(Array.prototype.slice.call(ks, 0, ps));
        if (Cs) return qs;
        if (ts) return qs.buffer;
        throw new Error("Not implemented")
      }
      return ks.slice(0, ps)
    }
  },
  43032: (ss, Cs) => {
    var ts = new Array(15);

    function ks(ss, Cs) {
      return 506832829 * ss >>> Cs
    }

    function os(ss, Cs) {
      return ss[Cs] + (ss[Cs + 1] << 8) + (ss[Cs + 2] << 16) + (ss[Cs + 3] << 24)
    }

    function Es(ss, Cs, ts) {
      return ss[Cs] === ss[ts] && ss[Cs + 1] === ss[ts + 1] && ss[Cs + 2] === ss[ts + 2] && ss[Cs + 3] === ss[ts + 3]
    }

    function Ps(ss, Cs, ts, ks, os) {
      return ts <= 60 ? (ks[os] = ts - 1 << 2, os += 1) : ts < 256 ? (ks[os] = 240, ks[os + 1] = ts - 1, os += 2) : (ks[os] = 244, ks[os + 1] = ts - 1 & 255, ks[os + 2] = ts - 1 >>> 8, os += 3),
        function(ss, Cs, ts, ks, os) {
          var Es;
          for (Es = 0; Es < os; Es++) ts[ks + Es] = ss[Cs + Es]
        }(ss, Cs, ks, os, ts), os + ts
    }

    function Os(ss, Cs, ts, ks) {
      return ks < 12 && ts < 2048 ? (ss[Cs] = 1 + (ks - 4 << 2) + (ts >>> 8 << 5), ss[Cs + 1] = 255 & ts, Cs + 2) : (ss[Cs] = 2 + (ks - 1 << 2), ss[Cs + 1] = 255 & ts, ss[Cs + 2] = ts >>> 8, Cs + 3)
    }

    function zs(ss, Cs, ts, ks) {
      for (; ks >= 68;) Cs = Os(ss, Cs, ts, 64), ks -= 64;
      return ks > 64 && (Cs = Os(ss, Cs, ts, 60), ks -= 60), Os(ss, Cs, ts, ks)
    }

    function hs(ss, Cs, Os, hs, ps) {
      for (var xs = 1; 1 << xs <= Os && xs <= 14;) xs += 1;
      var Ds = 32 - (xs -= 1);
      "undefined" === typeof ts[xs] && (ts[xs] = new Uint16Array(1 << xs));
      var qs, fs = ts[xs];
      for (qs = 0; qs < fs.length; qs++) fs[qs] = 0;
      var Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs, ls = Cs + Os,
        Vs = Cs,
        Gs = Cs,
        as = !0;
      if (Os >= 15)
        for (Hs = ls - 15, Ms = ks(os(ss, Cs += 1), Ds); as;) {
          As = 32, ws = Cs;
          do {
            if (Ts = Ms, Ss = As >>> 5, As += 1, ws = (Cs = ws) + Ss, Cs > Hs) {
              as = !1;
              break
            }
            Ms = ks(os(ss, ws), Ds), Xs = Vs + fs[Ts], fs[Ts] = Cs - Vs
          } while (!Es(ss, Cs, Xs));
          if (!as) break;
          ps = Ps(ss, Gs, Cs - Gs, hs, ps);
          do {
            for (us = Cs, ns = 4; Cs + ns < ls && ss[Cs + ns] === ss[Xs + ns];) ns += 1;
            if (Cs += ns, ps = zs(hs, ps, us - Xs, ns), Gs = Cs, Cs >= Hs) {
              as = !1;
              break
            }
            fs[ks(os(ss, Cs - 1), Ds)] = Cs - 1 - Vs, Xs = Vs + fs[vs = ks(os(ss, Cs), Ds)], fs[vs] = Cs - Vs
          } while (Es(ss, Cs, Xs));
          if (!as) break;
          Ms = ks(os(ss, Cs += 1), Ds)
        }
      return Gs < ls && (ps = Ps(ss, Gs, ls - Gs, hs, ps)), ps
    }

    function ps(ss) {
      this.array = ss
    }
    ps.prototype.maxCompressedLength = function() {
      var ss = this.array.length;
      return 32 + ss + Math.floor(ss / 6)
    }, ps.prototype.compressToBuffer = function(ss) {
      var Cs, ts = this.array,
        ks = ts.length,
        os = 0,
        Es = 0;
      for (Es = function(ss, Cs, ts) {
          do {
            Cs[ts] = 127 & ss, (ss >>>= 7) > 0 && (Cs[ts] += 128), ts += 1
          } while (ss > 0);
          return ts
        }(ks, ss, Es); os < ks;) Es = hs(ts, os, Cs = Math.min(ks - os, 65536), ss, Es), os += Cs;
      return Es
    }, Cs.b = ps
  },
  43029: (ss, Cs) => {
    var ts = [0, 255, 65535, 16777215, 4294967295];

    function ks(ss, Cs, ts, ks, os) {
      var Es;
      for (Es = 0; Es < os; Es++) ts[ks + Es] = ss[Cs + Es]
    }

    function os(ss, Cs, ts, ks) {
      var os;
      for (os = 0; os < ks; os++) ss[Cs + os] = ss[Cs - ts + os]
    }

    function Es(ss) {
      this.array = ss, this.pos = 0
    }
    Es.prototype.readUncompressedLength = function() {
      for (var ss, Cs, ts = 0, ks = 0; ks < 32 && this.pos < this.array.length;) {
        if (ss = this.array[this.pos], this.pos += 1, (Cs = 127 & ss) << ks >>> ks !== Cs) return -1;
        if (ts |= Cs << ks, ss < 128) return ts;
        ks += 7
      }
      return -1
    }, Es.prototype.uncompressToBuffer = function(ss) {
      for (var Cs, Es, Ps, Os, zs = this.array, hs = zs.length, ps = this.pos, xs = 0; ps < zs.length;)
        if (Cs = zs[ps], ps += 1, 0 === (3 & Cs)) {
          if ((Es = 1 + (Cs >>> 2)) > 60) {
            if (ps + 3 >= hs) return !1;
            Ps = Es - 60, Es = 1 + ((Es = zs[ps] + (zs[ps + 1] << 8) + (zs[ps + 2] << 16) + (zs[ps + 3] << 24)) & ts[Ps]), ps += Ps
          }
          if (ps + Es > hs) return !1;
          ks(zs, ps, ss, xs, Es), ps += Es, xs += Es
        } else {
          switch (3 & Cs) {
            case 1:
              Es = 4 + (Cs >>> 2 & 7), Os = zs[ps] + (Cs >>> 5 << 8), ps += 1;
              break;
            case 2:
              if (ps + 1 >= hs) return !1;
              Es = 1 + (Cs >>> 2), Os = zs[ps] + (zs[ps + 1] << 8), ps += 2;
              break;
            case 3:
              if (ps + 3 >= hs) return !1;
              Es = 1 + (Cs >>> 2), Os = zs[ps] + (zs[ps + 1] << 8) + (zs[ps + 2] << 16) + (zs[ps + 3] << 24), ps += 4
          }
          if (0 === Os || Os > xs) return !1;
          os(ss, xs, Os, Es), xs += Es
        } return !0
    }, Cs.d = Es
  },
  38790: ss => {
    ss.exports = function(ss, Cs, ts, ks) {
      var os = self || window;
      try {
        try {
          var Es;
          try {
            Es = new os.Blob([ss])
          } catch (hs) {
            (Es = new(os.BlobBuilder || os.WebKitBlobBuilder || os.MozBlobBuilder || os.MSBlobBuilder)).append(ss), Es = Es.getBlob()
          }
          var Ps = os.URL || os.webkitURL,
            Os = Ps.createObjectURL(Es),
            zs = new os[Cs](Os, ts);
          return Ps.revokeObjectURL(Os), zs
        } catch (hs) {
          return new os[Cs]("data:application/javascript,".concat(encodeURIComponent(ss)), ts)
        }
      } catch (hs) {
        if (!ks) throw Error("Inline worker is not supported");
        return new os[Cs](ks, ts)
      }
    }
  },
  43182: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      h: () => os,
      l: () => hs,
      n: () => qs,
      p: () => Ps,
      t: () => fs
    });
    var ks = ts(43186);
    const os = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Es = [-1, 1, 2, 3, 4, 5, 6, 8],
      Ps = ss => {
        if (!ss || ss.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const Cs = new ks.d(ss),
          ts = Os(Cs),
          {
            frequencyIndex: os,
            sampleRate: Ps
          } = zs(Cs),
          hs = Cs.readBits(4);
        let ps = null;
        hs >= 1 && hs <= 7 && (ps = Es[hs]);
        let xs = ts,
          Ds = !1,
          qs = Ps;
        if (5 === ts || 29 === ts) Ds = 29 === ts, qs = zs(Cs).sampleRate, xs = Os(Cs), 22 === xs && Cs.skipBits(4);
        else
          for (; Cs.getBitsLeft() > 15;) {
            const ss = Cs.pos;
            if (695 === Cs.readBits(11)) {
              5 === Os(Cs) && Cs.readBits(1) && (qs = zs(Cs).sampleRate, Cs.getBitsLeft() > 11 && 1352 === Cs.readBits(11) && (Ds = !!Cs.readBits(1)));
              break
            }
            Cs.pos = ss + 1
          }
        return null !== ps && ps > 1 && (Ds = !1), {
          objectType: ts,
          coreObjectType: xs,
          frequencyIndex: os,
          channelConfiguration: hs,
          outputSampleRate: qs,
          outputNumberOfChannels: Ds && 1 === ps ? 2 : ps
        }
      },
      Os = ss => {
        const Cs = ss.readBits(5);
        return 31 === Cs ? 32 + ss.readBits(6) : Cs
      },
      zs = ss => {
        const Cs = ss.readBits(4);
        return 15 === Cs ? {
          frequencyIndex: Cs,
          sampleRate: ss.readBits(24)
        } : {
          frequencyIndex: Cs,
          sampleRate: Cs < os.length ? os[Cs] : null
        }
      },
      hs = ss => {
        const Cs = 5 === ss.objectType || 29 === ss.objectType,
          ts = 29 === ss.objectType,
          os = Cs ? ss.outputSampleRate / 2 : ss.outputSampleRate,
          Ps = ts ? 1 : ss.outputNumberOfChannels,
          Os = Es.indexOf(Ps);
        if (-1 === Os) throw new TypeError(`Unsupported number of channels: ${ss.outputNumberOfChannels}`);
        let zs = 16;
        ss.objectType >= 32 && (zs += 6), 15 === Ds(os) && (zs += 24), Cs && (zs += 9, 15 === Ds(ss.outputSampleRate) && (zs += 24));
        const hs = Math.ceil(zs / 8),
          qs = new Uint8Array(hs),
          fs = new ks.d(qs);
        return ps(fs, ss.objectType), xs(fs, os), fs.writeBits(4, Os), Cs && (xs(fs, ss.outputSampleRate), ps(fs, 2)), fs.writeBits(3, 0), qs
      },
      ps = (ss, Cs) => {
        Cs < 32 ? ss.writeBits(5, Cs) : (ss.writeBits(5, 31), ss.writeBits(6, Cs - 32))
      },
      xs = (ss, Cs) => {
        const ts = Ds(Cs);
        ss.writeBits(4, ts), 15 === ts && ss.writeBits(24, Cs)
      },
      Ds = ss => {
        const Cs = os.indexOf(ss);
        return -1 === Cs ? 15 : Cs
      },
      qs = ss => {
        const Cs = new Uint8Array(7),
          ts = new ks.d(Cs),
          {
            coreObjectType: os,
            frequencyIndex: Es,
            channelConfiguration: Ps
          } = ss,
          Os = os - 1;
        return ts.writeBits(12, 4095), ts.writeBits(1, 0), ts.writeBits(2, 0), ts.writeBits(1, 1), ts.writeBits(2, Os), ts.writeBits(4, Es), ts.writeBits(1, 0), ts.writeBits(3, Ps), ts.writeBits(1, 0), ts.writeBits(1, 0), ts.writeBits(1, 0), ts.writeBits(1, 0), ts.skipBits(13), ts.writeBits(11, 2047), ts.writeBits(2, 0), {
          header: Cs,
          bitstream: ts
        }
      },
      fs = (ss, Cs) => {
        ss.pos = 30, ss.writeBits(13, Cs)
      }
  },
  43186: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks
    });
    class ks {
      constructor(ss) {
        this.bytes = ss, this.pos = 0
      }
      seekToByte(ss) {
        this.pos = 8 * ss
      }
      readBit() {
        const ss = Math.floor(this.pos / 8),
          Cs = this.bytes[ss] ?? 0,
          ts = 7 - (7 & this.pos),
          ks = (Cs & 1 << ts) >> ts;
        return this.pos++, ks
      }
      readBits(ss) {
        if (1 === ss) return this.readBit();
        let Cs = 0;
        for (let ts = 0; ts < ss; ts++) Cs <<= 1, Cs |= this.readBit();
        return Cs
      }
      writeBits(ss, Cs) {
        const ts = this.pos + ss;
        for (let ks = this.pos; ks < ts; ks++) {
          const ss = Math.floor(ks / 8);
          let os = this.bytes[ss];
          const Es = 7 - (7 & ks);
          os &= ~(1 << Es), os |= (Cs & 1 << ts - ks - 1) >> ts - ks - 1 << Es, this.bytes[ss] = os
        }
        this.pos = ts
      }
      copyBits(ss, Cs) {
        let ts = 0;
        for (; ts < ss - 7; ts += 8) this.writeBits(8, Cs.readBits(8));
        const ks = ss - ts;
        ks > 0 && this.writeBits(ks, Cs.readBits(ks))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const ss = this.pos / 8,
          Cs = this.bytes[ss] ?? 0;
        return this.pos += 8, Cs
      }
      skipBits(ss) {
        this.pos += ss
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const ss = new ks(this.bytes);
        return ss.pos = this.pos, ss
      }
    }
  },
  43192: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => CC,
      e: () => zs,
      h: () => tC,
      k: () => Ns,
      n: () => hs,
      q: () => Zs,
      s: () => TC,
      w: () => Ms,
      y: () => ws,
      z: () => ms,
      A: () => Ss,
      B: () => gs,
      E: () => es,
      H: () => rs,
      F: () => Xs,
      J: () => Gs,
      N: () => fs,
      Q: () => Vs,
      R: () => Ws,
      S: () => Ds,
      V: () => qs,
      X: () => sC,
      Z: () => qC,
      bb: () => oC,
      fb: () => ds,
      jb: () => Qs,
      lb: () => Ys,
      pb: () => As,
      qb: () => Ls
    });
    var ks = ts(43189),
      os = ts(43168),
      Es = ts(43199);
    const Ps = [48e3, 44100, 32e3],
      Os = [24e3, 22050, 16e3];
    var zs, hs, ps = ts(43186),
      xs = ts(43201);
    ! function(ss) {
      ss[ss.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", ss[ss.SLICE_DPA = 2] = "SLICE_DPA", ss[ss.SLICE_DPB = 3] = "SLICE_DPB", ss[ss.SLICE_DPC = 4] = "SLICE_DPC", ss[ss.IDR = 5] = "IDR", ss[ss.SEI = 6] = "SEI", ss[ss.SPS = 7] = "SPS", ss[ss.PPS = 8] = "PPS", ss[ss.AUD = 9] = "AUD", ss[ss.SPS_EXT = 13] = "SPS_EXT"
    }(zs || (zs = {})),
    function(ss) {
      ss[ss.RASL_N = 8] = "RASL_N", ss[ss.RASL_R = 9] = "RASL_R", ss[ss.BLA_W_LP = 16] = "BLA_W_LP", ss[ss.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", ss[ss.VPS_NUT = 32] = "VPS_NUT", ss[ss.SPS_NUT = 33] = "SPS_NUT", ss[ss.PPS_NUT = 34] = "PPS_NUT", ss[ss.AUD_NUT = 35] = "AUD_NUT", ss[ss.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", ss[ss.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(hs || (hs = {}));
    const Ds = function*(ss) {
        let Cs = 0,
          ts = -1;
        for (; Cs < ss.length - 2;) {
          const ks = ss.indexOf(0, Cs);
          if (-1 === ks || ks >= ss.length - 2) break;
          Cs = ks;
          let os = 0;
          Cs + 3 < ss.length && 0 === ss[Cs + 1] && 0 === ss[Cs + 2] && 1 === ss[Cs + 3] ? os = 4 : 0 === ss[Cs + 1] && 1 === ss[Cs + 2] && (os = 3), 0 !== os ? (-1 !== ts && Cs > ts && (yield {
            offset: ts,
            length: Cs - ts
          }), ts = Cs + os, Cs = ts) : Cs++
        } - 1 !== ts && ts < ss.length && (yield {
          offset: ts,
          length: ss.length - ts
        })
      },
      qs = function*(ss, Cs) {
        let ts = 0;
        const ks = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
        for (; ts + Cs <= ss.length;) {
          let ss;
          1 === Cs ? ss = ks.getUint8(ts) : 2 === Cs ? ss = ks.getUint16(ts, !1) : 3 === Cs ? ss = (0, os.sb)(ks, ts, !1) : ((0, os.I)(4 === Cs), ss = ks.getUint32(ts, !1)), ts += Cs, yield {
            offset: ts,
            length: ss
          }, ts += ss
        }
      },
      fs = ss => 31 & ss,
      Hs = ss => {
        const Cs = [],
          ts = ss.length;
        for (let ks = 0; ks < ts; ks++) ks + 2 < ts && 0 === ss[ks] && 0 === ss[ks + 1] && 3 === ss[ks + 2] ? (Cs.push(0, 0), ks += 2) : Cs.push(ss[ks]);
        return new Uint8Array(Cs)
      },
      Ts = new Uint8Array([0, 0, 0, 1]),
      Ms = ss => {
        const Cs = ss.reduce(((ss, Cs) => ss + Ts.byteLength + Cs.byteLength), 0),
          ts = new Uint8Array(Cs);
        let ks = 0;
        for (const os of ss) ts.set(Ts, ks), ks += Ts.byteLength, ts.set(os, ks), ks += os.byteLength;
        return ts
      },
      ws = (ss, Cs) => {
        const ts = ss.reduce(((ss, ts) => ss + Cs + ts.byteLength), 0),
          ks = new Uint8Array(ts);
        let Es = 0;
        for (const Ps of ss) {
          const ss = new DataView(ks.buffer, ks.byteOffset, ks.byteLength);
          switch (Cs) {
            case 1:
              ss.setUint8(Es, Ps.byteLength);
              break;
            case 2:
              ss.setUint16(Es, Ps.byteLength, !1);
              break;
            case 3:
              (0, os.ed)(ss, Es, Ps.byteLength, !1);
              break;
            case 4:
              ss.setUint32(Es, Ps.byteLength, !1)
          }
          Es += Cs, ks.set(Ps, Es), Es += Ps.byteLength
        }
        return ks
      },
      Xs = ss => {
        try {
          const Cs = [],
            ts = [],
            ks = [];
          for (const os of Ds(ss)) {
            const Es = ss.subarray(os.offset, os.offset + os.length),
              Ps = fs(Es[0]);
            Ps === zs.SPS ? Cs.push(Es) : Ps === zs.PPS ? ts.push(Es) : Ps === zs.SPS_EXT && ks.push(Es)
          }
          if (0 === Cs.length) return null;
          if (0 === ts.length) return null;
          const Es = Cs[0],
            Ps = ns(Es);
          (0, os.I)(null !== Ps);
          const Os = 100 === Ps.profileIdc || 110 === Ps.profileIdc || 122 === Ps.profileIdc || 144 === Ps.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: Ps.profileIdc,
            profileCompatibility: Ps.constraintFlags,
            avcLevelIndication: Ps.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: Cs,
            pictureParameterSets: ts,
            chromaFormat: Os ? Ps.chromaFormatIdc : null,
            bitDepthLumaMinus8: Os ? Ps.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: Os ? Ps.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: Os ? ks : null
          }
        } catch (Cs) {
          return Es.e._error("Error building AVC Decoder Configuration Record:", Cs), null
        }
      },
      As = ss => {
        const Cs = [];
        Cs.push(ss.configurationVersion), Cs.push(ss.avcProfileIndication), Cs.push(ss.profileCompatibility), Cs.push(ss.avcLevelIndication), Cs.push(252 | 3 & ss.lengthSizeMinusOne), Cs.push(224 | 31 & ss.sequenceParameterSets.length);
        for (const ts of ss.sequenceParameterSets) {
          const ss = ts.byteLength;
          Cs.push(ss >> 8), Cs.push(255 & ss);
          for (let ks = 0; ks < ss; ks++) Cs.push(ts[ks])
        }
        Cs.push(ss.pictureParameterSets.length);
        for (const ts of ss.pictureParameterSets) {
          const ss = ts.byteLength;
          Cs.push(ss >> 8), Cs.push(255 & ss);
          for (let ks = 0; ks < ss; ks++) Cs.push(ts[ks])
        }
        if ((100 === ss.avcProfileIndication || 110 === ss.avcProfileIndication || 122 === ss.avcProfileIndication || 144 === ss.avcProfileIndication) && null !== ss.chromaFormat) {
          (0, os.I)(null !== ss.bitDepthLumaMinus8), (0, os.I)(null !== ss.bitDepthChromaMinus8), (0, os.I)(null !== ss.sequenceParameterSetExt), Cs.push(252 | 3 & ss.chromaFormat), Cs.push(248 | 7 & ss.bitDepthLumaMinus8), Cs.push(248 | 7 & ss.bitDepthChromaMinus8), Cs.push(ss.sequenceParameterSetExt.length);
          for (const ts of ss.sequenceParameterSetExt) {
            const ss = ts.byteLength;
            Cs.push(ss >> 8), Cs.push(255 & ss);
            for (let ks = 0; ks < ss; ks++) Cs.push(ts[ks])
          }
        }
        return new Uint8Array(Cs)
      },
      Ss = ss => {
        try {
          const Cs = (0, os.pd)(ss);
          let ts = 0;
          const ks = Cs.getUint8(ts++),
            Es = Cs.getUint8(ts++),
            Ps = Cs.getUint8(ts++),
            Os = Cs.getUint8(ts++),
            zs = 3 & Cs.getUint8(ts++),
            hs = 31 & Cs.getUint8(ts++),
            ps = [];
          for (let os = 0; os < hs; os++) {
            const ks = Cs.getUint16(ts, !1);
            ts += 2, ps.push(ss.subarray(ts, ts + ks)), ts += ks
          }
          const xs = Cs.getUint8(ts++),
            Ds = [];
          for (let os = 0; os < xs; os++) {
            const ks = Cs.getUint16(ts, !1);
            ts += 2, Ds.push(ss.subarray(ts, ts + ks)), ts += ks
          }
          const qs = {
            configurationVersion: ks,
            avcProfileIndication: Es,
            profileCompatibility: Ps,
            avcLevelIndication: Os,
            lengthSizeMinusOne: zs,
            sequenceParameterSets: ps,
            pictureParameterSets: Ds,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Es || 110 === Es || 122 === Es || 144 === Es) && ts + 4 <= ss.length) {
            const ks = 3 & Cs.getUint8(ts++),
              os = 7 & Cs.getUint8(ts++),
              Es = 7 & Cs.getUint8(ts++),
              Ps = Cs.getUint8(ts++);
            qs.chromaFormat = ks, qs.bitDepthLumaMinus8 = os, qs.bitDepthChromaMinus8 = Es;
            const Os = [];
            for (let zs = 0; zs < Ps; zs++) {
              const ks = Cs.getUint16(ts, !1);
              ts += 2, Os.push(ss.subarray(ts, ts + ks)), ts += ks
            }
            qs.sequenceParameterSetExt = Os
          }
          return qs
        } catch (Cs) {
          return Es.e._error("Error deserializing AVC Decoder Configuration Record:", Cs), null
        }
      },
      us = {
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
      ns = ss => {
        try {
          const Cs = Hs(ss),
            ts = new ps.d(Cs);
          ts.skipBits(1), ts.skipBits(2);
          if (7 !== ts.readBits(5)) return null;
          const Es = ts.readAlignedByte(),
            Ps = ts.readAlignedByte(),
            Os = ts.readAlignedByte();
          (0, os.Gc)(ts);
          let zs = 1,
            hs = 0,
            xs = 0,
            Ds = 0;
          if (100 === Es || 110 === Es || 122 === Es || 244 === Es || 44 === Es || 83 === Es || 86 === Es || 118 === Es || 128 === Es) {
            zs = (0, os.Gc)(ts), 3 === zs && (Ds = ts.readBits(1)), hs = (0, os.Gc)(ts), xs = (0, os.Gc)(ts), ts.skipBits(1);
            if (ts.readBits(1))
              for (let ss = 0; ss < (3 !== zs ? 8 : 12); ss++) {
                if (ts.readBits(1)) {
                  const Cs = ss < 6 ? 16 : 64;
                  let ks = 8,
                    Es = 8;
                  for (let ss = 0; ss < Cs; ss++) {
                    if (0 !== Es) {
                      Es = (ks + (0, os.Hc)(ts) + 256) % 256
                    }
                    ks = 0 === Es ? ks : Es
                  }
                }
              }
          }(0, os.Gc)(ts);
          const qs = (0, os.Gc)(ts);
          if (0 === qs)(0, os.Gc)(ts);
          else if (1 === qs) {
            ts.skipBits(1), (0, os.Hc)(ts), (0, os.Hc)(ts);
            const ss = (0, os.Gc)(ts);
            for (let Cs = 0; Cs < ss; Cs++)(0, os.Hc)(ts)
          }(0, os.Gc)(ts), ts.skipBits(1);
          const fs = (0, os.Gc)(ts),
            Ts = (0, os.Gc)(ts),
            Ms = 16 * (fs + 1),
            ws = 16 * (Ts + 1);
          let Xs = Ms,
            As = ws;
          const Ss = ts.readBits(1);
          Ss || ts.skipBits(1), ts.skipBits(1);
          if (ts.readBits(1)) {
            const ss = (0, os.Gc)(ts),
              Cs = (0, os.Gc)(ts),
              ks = (0, os.Gc)(ts),
              Es = (0, os.Gc)(ts);
            let Ps, Os;
            if (0 === (0 === Ds ? zs : 0)) Ps = 1, Os = 2 - Ss;
            else {
              Ps = 3 === zs ? 1 : 2, Os = (1 === zs ? 2 : 1) * (2 - Ss)
            }
            Xs -= Ps * (ss + Cs), As -= Os * (ks + Es)
          }
          let ns = 2,
            ls = 2,
            Vs = 2,
            Gs = 0,
            as = {
              num: 1,
              den: 1
            },
            Fs = null,
            Bs = null,
            bs = null,
            cs = null;
          const Ks = ts.pos;
          if (ts.readBits(1)) {
            if (ts.readBits(1)) {
              const ss = ts.readBits(8);
              if (255 === ss) as = {
                num: ts.readBits(16),
                den: ts.readBits(16)
              };
              else {
                const Cs = us[ss];
                Cs && (as = Cs)
              }
            }
            ts.readBits(1) && ts.skipBits(1);
            if (ts.readBits(1)) {
              ts.skipBits(3), Gs = ts.readBits(1);
              ts.readBits(1) && (ns = ts.readBits(8), ls = ts.readBits(8), Vs = ts.readBits(8))
            }
            ts.readBits(1) && ((0, os.Gc)(ts), (0, os.Gc)(ts));
            ts.readBits(1) && (ts.skipBits(32), ts.skipBits(32), ts.skipBits(1));
            const ss = ts.readBits(1);
            ss && vs(ts);
            const Cs = ts.readBits(1);
            Cs && vs(ts), (ss || Cs) && ts.skipBits(1), ts.skipBits(1), bs = ts.pos, cs = ts.readBits(1), cs && (ts.skipBits(1), (0, os.Gc)(ts), (0, os.Gc)(ts), (0, os.Gc)(ts), (0, os.Gc)(ts), Fs = (0, os.Gc)(ts), Bs = (0, os.Gc)(ts))
          }
          if (null === Fs) {
            (0, os.I)(null === Bs);
            if (44 !== Es && 86 !== Es && 100 !== Es && 110 !== Es && 122 !== Es && 244 !== Es || !(16 & Ps)) {
              const ss = fs + 1,
                Cs = (2 - Ss) * (Ts + 1),
                ts = ks.c.find((ss => ss.level >= Os)) ?? (0, os.kc)(ks.c),
                Es = Math.min(Math.floor(ts.maxDpbMbs / (ss * Cs)), 16);
              Fs = Es, Bs = Es
            } else Fs = 0, Bs = 0
          }
          return (0, os.I)(null !== Bs), {
            emulationUnpreventedBytes: Cs,
            profileIdc: Es,
            constraintFlags: Ps,
            levelIdc: Os,
            frameMbsOnlyFlag: Ss,
            chromaFormatIdc: zs,
            bitDepthLumaMinus8: hs,
            bitDepthChromaMinus8: xs,
            codedWidth: Ms,
            codedHeight: ws,
            displayWidth: Xs,
            displayHeight: As,
            pixelAspectRatio: as,
            colourPrimaries: ns,
            matrixCoefficients: Vs,
            transferCharacteristics: ls,
            fullRangeFlag: Gs,
            numReorderFrames: Fs,
            maxDecFrameBuffering: Bs,
            vuiParametersFlagBitOffset: Ks,
            bitstreamRestrictionFlagBitOffset: bs,
            bitstreamRestrictionFlag: cs
          }
        } catch (Cs) {
          return Es.e._error("Error parsing AVC SPS:", Cs), null
        }
      },
      vs = ss => {
        const Cs = (0, os.Gc)(ss);
        ss.skipBits(4), ss.skipBits(4);
        for (let ts = 0; ts <= Cs; ts++)(0, os.Gc)(ss), (0, os.Gc)(ss), ss.skipBits(1);
        ss.skipBits(5), ss.skipBits(5), ss.skipBits(5), ss.skipBits(5)
      },
      ls = (ss, Cs) => {
        if (Cs.description) {
          const ts = 3 & (0, os.sd)(Cs.description)[21];
          return qs(ss, ts + 1)
        }
        return Ds(ss)
      },
      Vs = ss => ss >> 1 & 63,
      Gs = ss => {
        try {
          const Cs = [],
            ts = [],
            ks = [],
            Ps = [];
          for (const os of Ds(ss)) {
            const Es = ss.subarray(os.offset, os.offset + os.length),
              Os = Vs(Es[0]);
            Os === hs.VPS_NUT ? Cs.push(Es) : Os === hs.SPS_NUT ? ts.push(Es) : Os === hs.PPS_NUT ? ks.push(Es) : Os !== hs.PREFIX_SEI_NUT && Os !== hs.SUFFIX_SEI_NUT || Ps.push(Es)
          }
          if (0 === ts.length || 0 === ks.length) return null;
          const Os = (ss => {
            try {
              const Cs = new ps.d(Hs(ss));
              Cs.skipBits(16), Cs.readBits(4);
              const ts = Cs.readBits(3),
                ks = Cs.readBits(1),
                {
                  general_profile_space: Es,
                  general_tier_flag: Ps,
                  general_profile_idc: Os,
                  general_profile_compatibility_flags: zs,
                  general_constraint_indicator_flags: hs,
                  general_level_idc: xs
                } = as(Cs, ts);
              (0, os.Gc)(Cs);
              const Ds = (0, os.Gc)(Cs);
              let qs = 0;
              3 === Ds && (qs = Cs.readBits(1));
              const fs = (0, os.Gc)(Cs),
                Ts = (0, os.Gc)(Cs);
              let Ms = fs,
                ws = Ts;
              if (Cs.readBits(1)) {
                const ss = (0, os.Gc)(Cs),
                  ts = (0, os.Gc)(Cs),
                  ks = (0, os.Gc)(Cs),
                  Es = (0, os.Gc)(Cs);
                let Ps = 1,
                  Os = 1;
                const zs = 0 === qs ? Ds : 0;
                1 === zs ? (Ps = 2, Os = 2) : 2 === zs && (Ps = 2, Os = 1), Ms -= (ss + ts) * Ps, ws -= (ks + Es) * Os
              }
              const Xs = (0, os.Gc)(Cs),
                As = (0, os.Gc)(Cs);
              (0, os.Gc)(Cs);
              const Ss = Cs.readBits(1);
              let us = 0;
              for (let ss = Ss ? 0 : ts; ss <= ts; ss++)(0, os.Gc)(Cs), us = (0, os.Gc)(Cs), (0, os.Gc)(Cs);
              (0, os.Gc)(Cs), (0, os.Gc)(Cs), (0, os.Gc)(Cs), (0, os.Gc)(Cs), (0, os.Gc)(Cs), (0, os.Gc)(Cs), Cs.readBits(1) && Cs.readBits(1) && Fs(Cs), Cs.skipBits(1), Cs.skipBits(1), Cs.readBits(1) && (Cs.skipBits(4), Cs.skipBits(4), (0, os.Gc)(Cs), (0, os.Gc)(Cs), Cs.skipBits(1));
              const ns = (0, os.Gc)(Cs);
              if (Bs(Cs, ns), Cs.readBits(1)) {
                const ss = (0, os.Gc)(Cs);
                for (let ts = 0; ts < ss; ts++)(0, os.Gc)(Cs), Cs.skipBits(1)
              }
              Cs.skipBits(1), Cs.skipBits(1);
              let vs = 2,
                ls = 2,
                Vs = 2,
                Gs = 0,
                bs = 0,
                Ks = {
                  num: 1,
                  den: 1
                };
              if (Cs.readBits(1)) {
                const ss = cs(Cs, ts);
                Ks = ss.pixelAspectRatio, vs = ss.colourPrimaries, ls = ss.transferCharacteristics, Vs = ss.matrixCoefficients, Gs = ss.fullRangeFlag, bs = ss.minSpatialSegmentationIdc
              }
              return {
                displayWidth: Ms,
                displayHeight: ws,
                pixelAspectRatio: Ks,
                colourPrimaries: vs,
                transferCharacteristics: ls,
                matrixCoefficients: Vs,
                fullRangeFlag: Gs,
                maxDecFrameBuffering: us + 1,
                spsMaxSubLayersMinus1: ts,
                spsTemporalIdNestingFlag: ks,
                generalProfileSpace: Es,
                generalTierFlag: Ps,
                generalProfileIdc: Os,
                generalProfileCompatibilityFlags: zs,
                generalConstraintIndicatorFlags: hs,
                generalLevelIdc: xs,
                chromaFormatIdc: Ds,
                bitDepthLumaMinus8: Xs,
                bitDepthChromaMinus8: As,
                minSpatialSegmentationIdc: bs
              }
            } catch (Cs) {
              return Es.e._error("Error parsing HEVC SPS:", Cs), null
            }
          })(ts[0]);
          if (!Os) return null;
          let zs = 0;
          if (ks.length > 0) {
            const ss = ks[0],
              Cs = new ps.d(Hs(ss));
            Cs.skipBits(16), (0, os.Gc)(Cs), (0, os.Gc)(Cs), Cs.skipBits(1), Cs.skipBits(1), Cs.skipBits(3), Cs.skipBits(1), Cs.skipBits(1), (0, os.Gc)(Cs), (0, os.Gc)(Cs), (0, os.Hc)(Cs), Cs.skipBits(1), Cs.skipBits(1), Cs.readBits(1) && (0, os.Gc)(Cs), (0, os.Hc)(Cs), (0, os.Hc)(Cs), Cs.skipBits(1), Cs.skipBits(1), Cs.skipBits(1), Cs.skipBits(1);
            const ts = Cs.readBits(1),
              Es = Cs.readBits(1);
            zs = ts || Es ? ts && !Es ? 2 : !ts && Es ? 3 : 0 : 0
          }
          const xs = [...Cs.length ? [{
            arrayCompleteness: 1,
            nalUnitType: hs.VPS_NUT,
            nalUnits: Cs
          }] : [], ...ts.length ? [{
            arrayCompleteness: 1,
            nalUnitType: hs.SPS_NUT,
            nalUnits: ts
          }] : [], ...ks.length ? [{
            arrayCompleteness: 1,
            nalUnitType: hs.PPS_NUT,
            nalUnits: ks
          }] : [], ...Ps.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Vs(Ps[0][0]),
            nalUnits: Ps
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: Os.generalProfileSpace,
            generalTierFlag: Os.generalTierFlag,
            generalProfileIdc: Os.generalProfileIdc,
            generalProfileCompatibilityFlags: Os.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: Os.generalConstraintIndicatorFlags,
            generalLevelIdc: Os.generalLevelIdc,
            minSpatialSegmentationIdc: Os.minSpatialSegmentationIdc,
            parallelismType: zs,
            chromaFormatIdc: Os.chromaFormatIdc,
            bitDepthLumaMinus8: Os.bitDepthLumaMinus8,
            bitDepthChromaMinus8: Os.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: Os.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: Os.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: xs
          }
        } catch (Cs) {
          return Es.e._error("Error building HEVC Decoder Configuration Record:", Cs), null
        }
      },
      as = (ss, Cs) => {
        const ts = ss.readBits(2),
          ks = ss.readBits(1),
          os = ss.readBits(5);
        let Es = 0;
        for (let ps = 0; ps < 32; ps++) Es = Es << 1 | ss.readBits(1);
        const Ps = new Uint8Array(6);
        for (let ps = 0; ps < 6; ps++) Ps[ps] = ss.readBits(8);
        const Os = ss.readBits(8),
          zs = [],
          hs = [];
        for (let ps = 0; ps < Cs; ps++) zs.push(ss.readBits(1)), hs.push(ss.readBits(1));
        if (Cs > 0)
          for (let ps = Cs; ps < 8; ps++) ss.skipBits(2);
        for (let ps = 0; ps < Cs; ps++) zs[ps] && ss.skipBits(88), hs[ps] && ss.skipBits(8);
        return {
          general_profile_space: ts,
          general_tier_flag: ks,
          general_profile_idc: os,
          general_profile_compatibility_flags: Es,
          general_constraint_indicator_flags: Ps,
          general_level_idc: Os
        }
      },
      Fs = ss => {
        for (let Cs = 0; Cs < 4; Cs++)
          for (let ts = 0; ts < (3 === Cs ? 2 : 6); ts++) {
            if (ss.readBits(1)) {
              const ts = Math.min(64, 1 << 4 + (Cs << 1));
              Cs > 1 && (0, os.Hc)(ss);
              for (let Cs = 0; Cs < ts; Cs++)(0, os.Hc)(ss)
            } else(0, os.Gc)(ss)
          }
      },
      Bs = (ss, Cs) => {
        const ts = [];
        for (let ks = 0; ks < Cs; ks++) ts[ks] = bs(ss, ks, Cs, ts)
      },
      bs = (ss, Cs, ts, ks) => {
        let Es = 0,
          Ps = 0,
          Os = 0;
        if (0 !== Cs && (Ps = ss.readBits(1)), Ps) {
          if (Cs === ts) {
            Os = Cs - ((0, os.Gc)(ss) + 1)
          } else Os = Cs - 1;
          ss.readBits(1), (0, os.Gc)(ss);
          const Ps = ks[Os] ?? 0;
          for (let Cs = 0; Cs <= Ps; Cs++) {
            ss.readBits(1) || ss.readBits(1)
          }
          Es = ks[Os]
        } else {
          const Cs = (0, os.Gc)(ss),
            ts = (0, os.Gc)(ss);
          for (let ks = 0; ks < Cs; ks++)(0, os.Gc)(ss), ss.readBits(1);
          for (let ks = 0; ks < ts; ks++)(0, os.Gc)(ss), ss.readBits(1);
          Es = Cs + ts
        }
        return Es
      },
      cs = (ss, Cs) => {
        let ts = 2,
          ks = 2,
          Es = 2,
          Ps = 0,
          Os = 0,
          zs = {
            num: 1,
            den: 1
          };
        if (ss.readBits(1)) {
          const Cs = ss.readBits(8);
          if (255 === Cs) zs = {
            num: ss.readBits(16),
            den: ss.readBits(16)
          };
          else {
            const ss = us[Cs];
            ss && (zs = ss)
          }
        }
        return ss.readBits(1) && ss.readBits(1), ss.readBits(1) && (ss.readBits(3), Ps = ss.readBits(1), ss.readBits(1) && (ts = ss.readBits(8), ks = ss.readBits(8), Es = ss.readBits(8))), ss.readBits(1) && ((0, os.Gc)(ss), (0, os.Gc)(ss)), ss.readBits(1), ss.readBits(1), ss.readBits(1), ss.readBits(1) && ((0, os.Gc)(ss), (0, os.Gc)(ss), (0, os.Gc)(ss), (0, os.Gc)(ss)), ss.readBits(1) && (ss.readBits(32), ss.readBits(32), ss.readBits(1) && (0, os.Gc)(ss), ss.readBits(1) && Ks(ss, !0, Cs)), ss.readBits(1) && (ss.readBits(1), ss.readBits(1), ss.readBits(1), Os = (0, os.Gc)(ss), (0, os.Gc)(ss), (0, os.Gc)(ss), (0, os.Gc)(ss), (0, os.Gc)(ss)), {
          pixelAspectRatio: zs,
          colourPrimaries: ts,
          transferCharacteristics: ks,
          matrixCoefficients: Es,
          fullRangeFlag: Ps,
          minSpatialSegmentationIdc: Os
        }
      },
      Ks = (ss, Cs, ts) => {
        let ks = !1,
          Es = !1,
          Ps = !1;
        Cs && (ks = 1 === ss.readBits(1), Es = 1 === ss.readBits(1), (ks || Es) && (Ps = 1 === ss.readBits(1), Ps && (ss.readBits(8), ss.readBits(5), ss.readBits(1), ss.readBits(5)), ss.readBits(4), ss.readBits(4), Ps && ss.readBits(4), ss.readBits(5), ss.readBits(5), ss.readBits(5)));
        for (let Os = 0; Os <= ts; Os++) {
          let Cs = !0;
          1 === ss.readBits(1) || (Cs = 1 === ss.readBits(1));
          let ts = !1;
          Cs ? (0, os.Gc)(ss) : ts = 1 === ss.readBits(1);
          let Os = 1;
          if (!ts) {
            Os = (0, os.Gc)(ss) + 1
          }
          ks && Rs(ss, Os, Ps), Es && Rs(ss, Os, Ps)
        }
      },
      Rs = (ss, Cs, ts) => {
        for (let ks = 0; ks < Cs; ks++)(0, os.Gc)(ss), (0, os.Gc)(ss), ts && ((0, os.Gc)(ss), (0, os.Gc)(ss)), ss.readBits(1)
      },
      Ls = ss => {
        const Cs = [];
        Cs.push(ss.configurationVersion), Cs.push((3 & ss.generalProfileSpace) << 6 | (1 & ss.generalTierFlag) << 5 | 31 & ss.generalProfileIdc), Cs.push(ss.generalProfileCompatibilityFlags >>> 24 & 255), Cs.push(ss.generalProfileCompatibilityFlags >>> 16 & 255), Cs.push(ss.generalProfileCompatibilityFlags >>> 8 & 255), Cs.push(255 & ss.generalProfileCompatibilityFlags), Cs.push(...ss.generalConstraintIndicatorFlags), Cs.push(255 & ss.generalLevelIdc), Cs.push(240 | ss.minSpatialSegmentationIdc >> 8 & 15), Cs.push(255 & ss.minSpatialSegmentationIdc), Cs.push(252 | 3 & ss.parallelismType), Cs.push(252 | 3 & ss.chromaFormatIdc), Cs.push(248 | 7 & ss.bitDepthLumaMinus8), Cs.push(248 | 7 & ss.bitDepthChromaMinus8), Cs.push(ss.avgFrameRate >> 8 & 255), Cs.push(255 & ss.avgFrameRate), Cs.push((3 & ss.constantFrameRate) << 6 | (7 & ss.numTemporalLayers) << 3 | (1 & ss.temporalIdNested) << 2 | 3 & ss.lengthSizeMinusOne), Cs.push(255 & ss.arrays.length);
        for (const ts of ss.arrays) {
          Cs.push((1 & ts.arrayCompleteness) << 7 | 63 & ts.nalUnitType), Cs.push(ts.nalUnits.length >> 8 & 255), Cs.push(255 & ts.nalUnits.length);
          for (const ss of ts.nalUnits) {
            Cs.push(ss.length >> 8 & 255), Cs.push(255 & ss.length);
            for (let ts = 0; ts < ss.length; ts++) Cs.push(ss[ts])
          }
        }
        return new Uint8Array(Cs)
      },
      gs = ss => {
        try {
          const Cs = (0, os.pd)(ss);
          let ts = 0;
          const ks = Cs.getUint8(ts++),
            Es = Cs.getUint8(ts++),
            Ps = Es >> 6 & 3,
            Os = Es >> 5 & 1,
            zs = 31 & Es,
            hs = Cs.getUint32(ts, !1);
          ts += 4;
          const ps = ss.subarray(ts, ts + 6);
          ts += 6;
          const xs = Cs.getUint8(ts++),
            Ds = (15 & Cs.getUint8(ts++)) << 8 | Cs.getUint8(ts++),
            qs = 3 & Cs.getUint8(ts++),
            fs = 3 & Cs.getUint8(ts++),
            Hs = 7 & Cs.getUint8(ts++),
            Ts = 7 & Cs.getUint8(ts++),
            Ms = Cs.getUint16(ts, !1);
          ts += 2;
          const ws = Cs.getUint8(ts++),
            Xs = ws >> 6 & 3,
            As = ws >> 3 & 7,
            Ss = ws >> 2 & 1,
            us = 3 & ws,
            ns = Cs.getUint8(ts++),
            vs = [];
          for (let os = 0; os < ns; os++) {
            const ks = Cs.getUint8(ts++),
              os = ks >> 7 & 1,
              Es = 63 & ks,
              Ps = Cs.getUint16(ts, !1);
            ts += 2;
            const Os = [];
            for (let zs = 0; zs < Ps; zs++) {
              const ks = Cs.getUint16(ts, !1);
              ts += 2, Os.push(ss.subarray(ts, ts + ks)), ts += ks
            }
            vs.push({
              arrayCompleteness: os,
              nalUnitType: Es,
              nalUnits: Os
            })
          }
          return {
            configurationVersion: ks,
            generalProfileSpace: Ps,
            generalTierFlag: Os,
            generalProfileIdc: zs,
            generalProfileCompatibilityFlags: hs,
            generalConstraintIndicatorFlags: ps,
            generalLevelIdc: xs,
            minSpatialSegmentationIdc: Ds,
            parallelismType: qs,
            chromaFormatIdc: fs,
            bitDepthLumaMinus8: Hs,
            bitDepthChromaMinus8: Ts,
            avgFrameRate: Ms,
            constantFrameRate: Xs,
            numTemporalLayers: As,
            temporalIdNested: Ss,
            lengthSizeMinusOne: us,
            arrays: vs
          }
        } catch (Cs) {
          return Es.e._error("Error deserializing HEVC Decoder Configuration Record:", Cs), null
        }
      };
    var Us;
    ! function(ss) {
      ss[ss.audAllowed = 0] = "audAllowed", ss[ss.beforeFirstVcl = 1] = "beforeFirstVcl", ss[ss.afterFirstVcl = 2] = "afterFirstVcl", ss[ss.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ss[ss.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(Us || (Us = {}));
    const ys = {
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
      Ws = ss => {
        const Cs = new ps.d(ss);
        if (2 !== Cs.readBits(2)) return null;
        const ts = Cs.readBits(1),
          Es = (Cs.readBits(1) << 1) + ts;
        3 === Es && Cs.skipBits(1);
        if (1 === Cs.readBits(1)) return null;
        if (0 !== Cs.readBits(1)) return null;
        Cs.skipBits(2);
        if (4817730 !== Cs.readBits(24)) return null;
        let Ps = 8;
        if (Es >= 2) {
          Ps = Cs.readBits(1) ? 12 : 10
        }
        const Os = Cs.readBits(3);
        let zs = 0,
          hs = 0;
        if (7 !== Os) {
          if (hs = Cs.readBits(1), 1 === Es || 3 === Es) {
            const ss = Cs.readBits(1),
              ts = Cs.readBits(1);
            zs = ss || ts ? ss && !ts ? 2 : 1 : 3, Cs.skipBits(1)
          } else zs = 1
        } else zs = 3, hs = 1;
        const xs = (Cs.readBits(16) + 1) * (Cs.readBits(16) + 1);
        let Ds = (0, os.kc)(ks.o).level;
        for (const os of ks.o)
          if (xs <= os.maxPictureSize) {
            Ds = os.level;
            break
          } const qs = ys[Os];
        return {
          profile: Es,
          level: Ds,
          bitDepth: Ps,
          chromaSubsampling: zs,
          videoFullRangeFlag: hs,
          colourPrimaries: qs?.colourPrimaries ?? 2,
          transferCharacteristics: qs?.transferCharacteristics ?? 2,
          matrixCoefficients: qs?.matrixCoefficients ?? 2
        }
      },
      is = function*(ss) {
        const Cs = new ps.d(ss),
          ts = () => {
            let ss = 0;
            for (let ts = 0; ts < 8; ts++) {
              const ks = Cs.readAlignedByte();
              if (ss += (127 & ks) * 2 ** (7 * ts), !(128 & ks)) break;
              if (7 === ts && 128 & ks) return null
            }
            return ss > 2 ** 32 - 1 ? null : ss
          };
        for (; Cs.getBitsLeft() >= 8;) {
          Cs.skipBits(1);
          const ks = Cs.readBits(4),
            Es = Cs.readBits(1),
            Ps = Cs.readBits(1);
          let Os;
          if (Cs.skipBits(1), Es && Cs.skipBits(8), Ps) {
            const ss = ts();
            if (null === ss) return;
            Os = ss
          } else Os = Math.floor(Cs.getBitsLeft() / 8);
          (0, os.I)(Cs.pos % 8 === 0), yield {
            type: ks,
            data: ss.subarray(Cs.pos / 8, Cs.pos / 8 + Os)
          }, Cs.skipBits(8 * Os)
        }
      },
      rs = ss => {
        for (const {
            type: Cs,
            data: ts
          }
          of is(ss)) {
          if (1 !== Cs) continue;
          const ss = new ps.d(ts),
            ks = ss.readBits(3),
            os = (ss.readBits(1), ss.readBits(1));
          let Es = 0,
            Ps = 0,
            Os = 0;
          if (os) Es = ss.readBits(5);
          else {
            let Cs = 0;
            if (ss.readBits(1)) {
              ss.skipBits(32), ss.skipBits(32);
              if (ss.readBits(1)) {
                let Cs = 0;
                for (; Cs < 32 && !ss.readBits(1);) Cs++;
                Cs < 32 && ss.skipBits(Cs)
              }
              Cs = ss.readBits(1), Cs && (Os = ss.readBits(5), ss.skipBits(32), ss.skipBits(5), ss.skipBits(5))
            }
            const ts = ss.readBits(1),
              ks = ss.readBits(5);
            for (let os = 0; os <= ks; os++) {
              ss.skipBits(12);
              const ks = ss.readBits(5);
              if (0 === os && (Es = ks), ks > 7) {
                const Cs = ss.readBits(1);
                0 === os && (Ps = Cs)
              }
              if (Cs) {
                if (ss.readBits(1)) {
                  const Cs = Os + 1;
                  ss.skipBits(Cs), ss.skipBits(Cs), ss.skipBits(1)
                }
              }
              if (ts) {
                ss.readBits(1) && ss.skipBits(4)
              }
            }
          }
          const zs = ss.readBits(4),
            hs = ss.readBits(4),
            xs = zs + 1;
          ss.skipBits(xs);
          const Ds = hs + 1;
          ss.skipBits(Ds);
          let qs = 0;
          if (qs = os ? 0 : ss.readBits(1), qs && (ss.skipBits(4), ss.skipBits(3)), ss.skipBits(1), ss.skipBits(1), ss.skipBits(1), !os) {
            ss.skipBits(1), ss.skipBits(1), ss.skipBits(1), ss.skipBits(1);
            const Cs = ss.readBits(1);
            Cs && (ss.skipBits(1), ss.skipBits(1));
            let ts = 0;
            if (ts = ss.readBits(1) ? 2 : ss.readBits(1), ts > 0) {
              ss.readBits(1) || ss.skipBits(1)
            }
            Cs && ss.skipBits(3)
          }
          ss.skipBits(1), ss.skipBits(1), ss.skipBits(1);
          const fs = ss.readBits(1);
          let Hs = 8;
          if (2 === ks && fs) {
            Hs = ss.readBits(1) ? 12 : 10
          } else ks <= 2 && (Hs = fs ? 10 : 8);
          let Ts = 0;
          1 !== ks && (Ts = ss.readBits(1));
          let Ms = 2,
            ws = 2,
            Xs = 2;
          ss.readBits(1) && (Ms = ss.readBits(8), ws = ss.readBits(8), Xs = ss.readBits(8));
          let As = 0,
            Ss = 1,
            us = 1,
            ns = 0;
          return Ts ? As = ss.readBits(1) : 1 === Ms && 13 === ws && 0 === Xs ? (As = 1, Ss = 0, us = 0) : (As = ss.readBits(1), 0 === ks ? (Ss = 1, us = 1) : 1 === ks ? (Ss = 0, us = 0) : 12 === Hs ? (Ss = ss.readBits(1), us = Ss ? ss.readBits(1) : 0) : (Ss = 1, us = 0), Ss && us && (ns = ss.readBits(2))), {
            profile: ks,
            level: Es,
            tier: Ps,
            bitDepth: Hs,
            monochrome: Ts,
            chromaSubsamplingX: Ss,
            chromaSubsamplingY: us,
            chromaSamplePosition: ns,
            videoFullRangeFlag: As,
            colourPrimaries: Ms,
            transferCharacteristics: ws,
            matrixCoefficients: Xs
          }
        }
        return null
      },
      Zs = ss => 2 !== ss.colourPrimaries || 2 !== ss.transferCharacteristics || 2 !== ss.matrixCoefficients,
      Qs = ss => {
        const Cs = (0, os.pd)(ss),
          ts = Cs.getUint8(9),
          ks = Cs.getUint16(10, !0),
          Es = Cs.getUint32(12, !0),
          Ps = Cs.getInt16(16, !0),
          Os = Cs.getUint8(18);
        let zs = null;
        return Os && (zs = ss.subarray(19, 21 + ts)), {
          outputChannelCount: ts,
          preSkip: ks,
          inputSampleRate: Es,
          outputGain: Ps,
          channelMappingFamily: Os,
          channelMappingTable: zs
        }
      },
      Is = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      Ys = ss => {
        const Cs = ss[0] >> 3,
          ts = 3 & ss[0];
        let ks;
        return ks = 0 === ts ? 1 : 1 === ts || 2 === ts ? 2 : 63 & ss[1], {
          durationInSamples: Is[Cs] * ks
        }
      },
      ds = ss => {
        if (ss.length < 7) throw new Error("Setup header is too short.");
        if (5 !== ss[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...ss.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const Cs = ss.length,
          ts = new Uint8Array(Cs);
        for (let ps = 0; ps < Cs; ps++) ts[ps] = ss[Cs - 1 - ps];
        const ks = new ps.d(ts);
        let os = 0;
        for (; ks.getBitsLeft() > 97;)
          if (1 === ks.readBits(1)) {
            os = ks.pos;
            break
          } if (0 === os) throw new Error("Invalid Setup header: framing bit not found.");
        let Es = 0,
          Ps = !1,
          Os = 0;
        for (; ks.getBitsLeft() >= 97;) {
          const ss = ks.pos,
            Cs = ks.readBits(8),
            ts = ks.readBits(16),
            os = ks.readBits(16);
          if (Cs > 63 || 0 !== ts || 0 !== os) {
            ks.pos = ss;
            break
          }
          if (ks.skipBits(1), Es++, Es > 64) break;
          ks.clone().readBits(6) + 1 === Es && (Ps = !0, Os = Es)
        }
        if (!Ps) throw new Error("Invalid Setup header: mode header not found.");
        if (Os > 63) throw new Error(`Unsupported mode count: ${Os}.`);
        const zs = Os;
        ks.pos = 0, ks.skipBits(os);
        const hs = Array(zs).fill(0);
        for (let ps = zs - 1; ps >= 0; ps--) ks.skipBits(40), hs[ps] = ks.readBits(1);
        return {
          modeBlockflags: hs
        }
      },
      es = (ss, Cs, ts) => {
        switch (ss) {
          case "avc":
            for (const ss of ((ss, Cs) => {
                if (Cs.description) {
                  const ts = 3 & (0, os.sd)(Cs.description)[4];
                  return qs(ss, ts + 1)
                }
                return Ds(ss)
              })(ts, Cs)) {
              const Cs = ts[ss.offset],
                ks = fs(Cs);
              if (ks >= zs.NON_IDR_SLICE && ks <= zs.SLICE_DPC) return "delta";
              if (ks === zs.IDR) return "key";
              if (ks === zs.SEI && !(0, os.Cb)()) {
                const Cs = ts.subarray(ss.offset, ss.offset + ss.length),
                  ks = Hs(Cs);
                let Es = 1;
                do {
                  let ss = 0;
                  for (;;) {
                    const Cs = ks[Es++];
                    if (void 0 === Cs) break;
                    if (ss += Cs, Cs < 255) break
                  }
                  let Cs = 0;
                  for (;;) {
                    const ss = ks[Es++];
                    if (void 0 === ss) break;
                    if (Cs += ss, ss < 255) break
                  }
                  if (ss === 6) {
                    const ss = new ps.d(ks);
                    ss.pos = 8 * Es;
                    const Cs = (0, os.Gc)(ss),
                      ts = ss.readBits(1);
                    if (0 === Cs && 1 === ts) return "key"
                  }
                  Es += Cs
                } while (Es < ks.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const ss of ls(ts, Cs)) {
              const Cs = Vs(ts[ss.offset]);
              if (Cs < hs.BLA_W_LP) return "delta";
              if (Cs <= hs.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & ts[0]) ? "key" : "delta";
          case "vp9": {
            const ss = new ps.d(ts);
            if (2 !== ss.readBits(2)) return null;
            const Cs = ss.readBits(1);
            3 === (ss.readBits(1) << 1) + Cs && ss.skipBits(1);
            if (ss.readBits(1)) return null;
            return 0 === ss.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let ss = !1;
            for (const {
                type: Cs,
                data: ks
              }
              of is(ts))
              if (1 === Cs) {
                const Cs = new ps.d(ks);
                Cs.skipBits(4), ss = !!Cs.readBits(1)
              } else if (3 === Cs || 6 === Cs || 7 === Cs) {
              if (ss) return "key";
              const Cs = new ps.d(ks);
              if (Cs.readBits(1)) return null;
              return 0 === Cs.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, os.F)(ss), (0, os.I)(!1)
        }
      };
    var Ns;
    ! function(ss) {
      ss[ss.STREAMINFO = 0] = "STREAMINFO", ss[ss.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", ss[ss.PICTURE = 6] = "PICTURE"
    }(Ns || (Ns = {}));
    const ms = (ss, Cs, ts) => {
        const ks = [ss],
          Es = os.kd.encode(xs.c);
        let Ps = new Uint8Array(4 + Es.length),
          Os = new DataView(Ps.buffer);
        Os.setUint32(0, Es.length, !0), Ps.set(Es, 4), ks.push(Ps);
        const zs = [],
          hs = (ss, Cs) => {
            const ts = `${ss}=${Cs}`,
              Es = os.kd.encode(ts);
            Ps = new Uint8Array(4 + Es.length), Os = new DataView(Ps.buffer), Os.setUint32(0, Es.length, !0), Ps.set(Es, 4), ks.push(Ps), zs.push(ss)
          };
        for (const {
            key: xs,
            value: Hs
          }
          of(0, os.gc)(Cs)) switch (xs) {
          case "title":
            hs("TITLE", Hs);
            break;
          case "description":
            hs("DESCRIPTION", Hs);
            break;
          case "artist":
            hs("ARTIST", Hs);
            break;
          case "album":
            hs("ALBUM", Hs);
            break;
          case "albumArtist":
            hs("ALBUMARTIST", Hs);
            break;
          case "genre":
            hs("GENRE", Hs);
            break;
          case "date":
            hs("DATE", Hs.toISOString().slice(0, 10));
            break;
          case "comment":
            hs("COMMENT", Hs);
            break;
          case "lyrics":
            hs("LYRICS", Hs);
            break;
          case "trackNumber":
            hs("TRACKNUMBER", Hs.toString());
            break;
          case "tracksTotal":
            hs("TRACKTOTAL", Hs.toString());
            break;
          case "discNumber":
            hs("DISCNUMBER", Hs.toString());
            break;
          case "discsTotal":
            hs("DISCTOTAL", Hs.toString());
            break;
          case "beatsPerMinute":
            hs("BPM", Hs.toString());
            break;
          case "images":
            if (!ts) break;
            for (const ss of Hs) {
              const Cs = "coverFront" === ss.kind ? 3 : "coverBack" === ss.kind ? 4 : 0,
                ts = new Uint8Array(ss.mimeType.length);
              for (let os = 0; os < ss.mimeType.length; os++) ts[os] = ss.mimeType.charCodeAt(os);
              const ks = os.kd.encode(ss.description ?? ""),
                Es = new Uint8Array(8 + ts.length + 4 + ks.length + 16 + 4 + ss.data.length),
                Ps = (0, os.pd)(Es);
              Ps.setUint32(0, Cs, !1), Ps.setUint32(4, ts.length, !1), Es.set(ts, 8), Ps.setUint32(8 + ts.length, ks.length, !1), Es.set(ks, 12 + ts.length), Ps.setUint32(28 + ts.length + ks.length, ss.data.length, !1), Es.set(ss.data, 32 + ts.length + ks.length);
              hs("METADATA_BLOCK_PICTURE", (0, os.K)(Es))
            }
            break;
          case "raw":
            break;
          default:
            (0, os.F)(xs)
        }
        if (Cs.raw)
          for (const os in Cs.raw) {
            const ss = Cs.raw[os] ?? Cs.raw[os.toLowerCase()];
            if ("vendor" !== os && null != ss && !zs.includes(os))
              if ("string" === typeof ss) hs(os, ss);
              else if (Array.isArray(ss)) {
              if (ss.every((ss => "string" === typeof ss)))
                for (const Cs of ss) hs(os, Cs)
            }
          }
        const ps = new Uint8Array(4);
        (0, os.pd)(ps).setUint32(0, zs.length, !0), ks.splice(2, 0, ps);
        const Ds = ks.reduce(((ss, Cs) => ss + Cs.length), 0),
          qs = new Uint8Array(Ds);
        let fs = 0;
        for (const os of ks) qs.set(os, fs), fs += os.length;
        return qs
      },
      sC = ss => {
        if (ss.length < 7) return null;
        if (11 !== ss[0] || 119 !== ss[1]) return null;
        const Cs = new ps.d(ss);
        Cs.skipBits(16), Cs.skipBits(16);
        const ts = Cs.readBits(2);
        if (3 === ts) return null;
        const ks = Cs.readBits(6),
          os = Cs.readBits(5);
        if (os > 8) return null;
        const Es = Cs.readBits(3),
          Ps = Cs.readBits(3);
        0 !== (1 & Ps) && 1 !== Ps && Cs.skipBits(2), 0 !== (4 & Ps) && Cs.skipBits(2), 2 === Ps && Cs.skipBits(2);
        return {
          fscod: ts,
          bsid: os,
          bsmod: Es,
          acmod: Ps,
          lfeon: Cs.readBits(1),
          bitRateCode: Math.floor(ks / 2)
        }
      },
      CC = new Uint8Array([5, 4, 65, 67, 45, 51]),
      tC = new Uint8Array([5, 4, 69, 65, 67, 51]),
      kC = [1, 2, 3, 6],
      oC = ss => {
        if (ss.length < 6) return null;
        if (11 !== ss[0] || 119 !== ss[1]) return null;
        const Cs = new ps.d(ss);
        Cs.skipBits(16);
        const ts = Cs.readBits(2);
        if (Cs.skipBits(3), 0 !== ts && 2 !== ts) return null;
        const ks = Cs.readBits(11),
          os = Cs.readBits(2);
        let Es, zs = 0;
        3 === os ? (zs = Cs.readBits(2), Es = 3) : Es = Cs.readBits(2);
        const hs = Cs.readBits(3),
          xs = Cs.readBits(1),
          Ds = Cs.readBits(5);
        if (Ds < 11 || Ds > 16) return null;
        const qs = kC[Es];
        let fs;
        fs = os < 3 ? Ps[os] / 1e3 : Os[zs] / 1e3;
        return {
          dataRate: Math.round((ks + 1) * fs / (16 * qs)),
          substreams: [{
            fscod: os,
            fscod2: zs,
            bsid: Ds,
            bsmod: 0,
            acmod: hs,
            lfeon: xs,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      EC = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      PC = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      OC = [16, 16, 20, 20, 0, 24, 24, 0],
      zC = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      hC = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      pC = [32e3, 44100, 48e3, 0],
      xC = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      DC = [512, 1024, 2048, 4096],
      qC = ss => {
        const Cs = fC(ss),
          ts = (0, os.pd)(ss);
        let ks = Cs ? 4 * Math.ceil(Cs.frameSize / 4) : 0,
          Es = null;
        for (; ks + 4 <= ss.length && 1683496997 === ts.getUint32(ks);) {
          const Cs = HC(ss.subarray(ks));
          if (!Cs) break;
          Es ??= Cs, ks += Cs.frameSize
        }
        if (Cs) return {
          frameSize: Es ? ks : Cs.frameSize,
          sampleRate: Cs.sampleRate,
          numberOfChannels: Cs.numberOfChannels,
          sampleCount: Cs.sampleCount,
          channelLayout: Cs.channelLayout,
          pcmResolution: Cs.pcmResolution,
          bitRate: Cs.bitRate,
          core: Cs,
          hasExtensions: null !== Es
        };
        if (!Es?.asset) return null;
        const {
          asset: Ps
        } = Es;
        return {
          frameSize: ks,
          sampleRate: Ps.sampleRate,
          numberOfChannels: Ps.numberOfChannels,
          sampleCount: Ps.sampleCount,
          channelLayout: Ps.channelLayout,
          pcmResolution: Ps.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      fC = ss => {
        if (ss.length < 18) return null;
        if (127 !== ss[0] || 254 !== ss[1] || 128 !== ss[2] || 1 !== ss[3]) return null;
        const Cs = new ps.d(ss);
        if (Cs.skipBits(32), Cs.skipBits(1), 31 !== Cs.readBits(5)) return null;
        const ts = Cs.readBits(1),
          ks = Cs.readBits(7) + 1;
        if (ks % 8 !== 0) return null;
        const os = Cs.readBits(14) + 1;
        if (os < 96) return null;
        const Es = Cs.readBits(6);
        if (Es >= zC.length) return null;
        const Ps = EC[Cs.readBits(4)];
        if (0 === Ps) return null;
        const Os = PC[Cs.readBits(5)];
        if (0 !== Cs.readBits(1)) return null;
        Cs.skipBits(4), Cs.skipBits(5);
        const zs = Cs.readBits(2);
        if (3 === zs) return null;
        Cs.skipBits(1), ts && Cs.skipBits(16), Cs.skipBits(7);
        const hs = OC[Cs.readBits(3)];
        if (0 === hs) return null;
        const xs = 0 !== zs;
        return {
          frameSize: os,
          sampleRate: Ps,
          numberOfChannels: zC[Es] + (xs ? 1 : 0),
          sampleCount: 32 * ks,
          channelLayout: hC[Es] | (xs ? 8 : 0),
          amode: Es,
          lfePresent: xs,
          bitRate: Os,
          pcmResolution: hs
        }
      },
      HC = ss => {
        if (ss.length < 10) return null;
        if (100 !== ss[0] || 88 !== ss[1] || 32 !== ss[2] || 37 !== ss[3]) return null;
        const Cs = new ps.d(ss);
        Cs.skipBits(32), Cs.skipBits(8);
        const ts = Cs.readBits(2),
          ks = Cs.readBits(1),
          Es = 8 + 4 * ks,
          Ps = 16 + 4 * ks;
        Cs.skipBits(Es);
        const Os = Cs.readBits(Ps) + 1,
          zs = {
            frameSize: Os,
            asset: null
          };
        if (!Cs.readBits(1)) return zs;
        const hs = pC[Cs.readBits(2)],
          xs = 512 * (Cs.readBits(3) + 1);
        Cs.readBits(1) && Cs.skipBits(36);
        const Ds = Cs.readBits(3) + 1,
          qs = Cs.readBits(3) + 1,
          fs = [];
        for (let os = 0; os < Ds; os++) fs.push(Cs.readBits(ts + 1));
        for (const ps of fs) Cs.skipBits(8 * (0, os.Ec)(ps));
        if (Cs.readBits(1)) {
          Cs.skipBits(2);
          const ss = Cs.readBits(2) + 1 << 2,
            ts = Cs.readBits(2) + 1;
          Cs.skipBits(ts * ss)
        }
        for (let os = 0; os < qs; os++) Cs.skipBits(Ps);
        Cs.skipBits(9), Cs.skipBits(3), Cs.readBits(1) && Cs.skipBits(4), Cs.readBits(1) && Cs.skipBits(24), Cs.readBits(1) && Cs.skipBits(8 * (Cs.readBits(10) + 1));
        const Hs = Cs.readBits(5) + 1,
          Ts = xC[Cs.readBits(4)],
          Ms = Cs.readBits(8) + 1;
        let ws = 0;
        if (Cs.readBits(1) && (Ms > 2 && Cs.skipBits(1), Ms > 6 && Cs.skipBits(1), Cs.readBits(1))) {
          const ss = Cs.readBits(2) + 1 << 2;
          ws = Cs.readBits(ss)
        }
        return 0 === hs || Cs.getBitsLeft() < 0 ? zs : {
          frameSize: Os,
          asset: {
            sampleRate: Ts,
            numberOfChannels: Ms,
            sampleCount: Math.round(xs * Ts / hs),
            channelLayout: ws,
            pcmResolution: Hs
          }
        }
      },
      TC = ss => {
        const Cs = new Uint8Array(20),
          ts = (0, os.pd)(Cs);
        ts.setUint32(0, ss.sampleRate), ts.setUint32(4, ss.bitRate), ts.setUint32(8, ss.bitRate), Cs[12] = ss.pcmResolution;
        const ks = ss.core && !ss.hasExtensions ? 1 : 0,
          Es = new ps.d(Cs);
        return Es.seekToByte(13), Es.writeBits(2, Math.max(DC.indexOf(ss.sampleCount), 0)), Es.writeBits(5, ks), Es.writeBits(1, ss.core?.lfePresent ? 1 : 0), Es.writeBits(6, ss.core?.amode ?? 0), Es.writeBits(14, ss.core ? ss.core.frameSize - 1 : 0), Es.writeBits(1, 0), Es.writeBits(3, 0), Es.writeBits(16, ss.channelLayout), Es.writeBits(1, 0), Es.writeBits(1, 0), Es.writeBits(1, 0), Es.writeBits(5, 0), Cs
      }
  },
  43189: (ss, Cs, ts) => {
    ts.d(Cs, {
      B: () => Ss,
      F: () => As,
      H: () => Fs,
      I: () => as,
      M: () => Gs,
      O: () => Vs,
      R: () => Us,
      V: () => ys,
      Z: () => Ls,
      b: () => zs,
      c: () => ps,
      e: () => Os,
      f: () => vs,
      i: () => Ps,
      j: () => hs,
      m: () => Es,
      o: () => Ds,
      q: () => ns,
      t: () => Xs,
      x: () => us
    });
    var ks = ts(43192),
      os = ts(43168);
    const Es = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      Ps = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      Os = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      zs = [...Os, ...Ps],
      hs = ["webvtt"],
      ps = [{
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
      xs = [{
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
      Ds = [{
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
      qs = [{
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
      fs = ".01.01.01.01.00",
      Hs = ".0.110.01.01.01.0",
      Ts = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      Ms = ["dtsc", "dtsh", "dtsl", "dtse"],
      ws = [{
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
      Xs = (ss, Cs, ts, ks, Es) => {
        if ("avc" === ss) {
          const ss = 100,
            Es = Math.ceil(Cs / 16) * Math.ceil(ts / 16),
            Ps = ps.find((ss => Es <= ss.maxMacroblocks && ks <= ss.maxBitrate)) ?? (0, os.kc)(ps),
            Os = Ps ? Ps.level : 0;
          return `avc1.${ss.toString(16).padStart(2,"0")}${"00"}${Os.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === ss) {
          const ss = "",
            Es = 1,
            Ps = "6",
            Os = Cs * ts,
            zs = xs.find((ss => Os <= ss.maxPictureSize && ks <= ss.maxBitrate)) ?? (0, os.kc)(xs),
            hs = "B0";
          return `hev1.${ss}${Es}.${Ps}.${zs.tier}${zs.level}.${hs}`
        }
        if ("vp8" === ss) return "vp8";
        if ("vp9" === ss) {
          const ss = Cs * ts,
            Es = "08";
          return `vp09.${"00"}.${(Ds.find((Cs=>ss<=Cs.maxPictureSize&&ks<=Cs.maxBitrate))??(0,os.kc)(Ds)).level.toString().padStart(2,"0")}.${Es}`
        }
        if ("av1" === ss) {
          const ss = 0,
            Es = Cs * ts,
            Ps = qs.find((ss => Es <= ss.maxPictureSize && ks <= ss.maxBitrate)) ?? (0, os.kc)(qs),
            Os = "08";
          return `av01.${ss}.${Ps.level.toString().padStart(2,"0")}${Ps.tier}.${Os}`
        }
        if ("prores" === ss) {
          const ss = 2073600,
            os = Math.pow(Cs * ts / ss, .95),
            Ps = ws.filter((ss => ss.alpha === Es));
          let Os = Ps[0].fourCc,
            zs = 1 / 0;
          for (const {
              fourCc: Cs,
              bitrate: ts
            }
            of Ps) {
            const ss = Math.abs(ts * os - ks);
            ss < zs && (zs = ss, Os = Cs)
          }
          return Os
        }
        throw (0, os.F)(ss), new TypeError(`Unhandled codec '${String(ss)}'.`)
      },
      As = ss => {
        const Cs = ss.split(".");
        return [1, 1, Number(Cs[1]), 2, 1, Number(Cs[2]), 3, 1, Number(Cs[3]), 4, 1, Cs[4] ? Number(Cs[4]) : 1]
      },
      Ss = ss => {
        const Cs = ss.split("."),
          ts = Number(Cs[1]),
          ks = Cs[2],
          os = (ts << 5) + Number(ks.slice(0, -1)),
          Es = "H" === ks.slice(-1) ? 1 : 0,
          Ps = Number(Cs[3]);
        return [129, os, (Es << 7) + ((8 === Ps ? 0 : 1) << 6) + ((12 === Ps ? 1 : 0) << 5) + ((Cs[4] ? Number(Cs[4]) : 0) << 4) + ((Cs[5] ? Number(Cs[5][0]) : 1) << 3) + ((Cs[5] ? Number(Cs[5][1]) : 1) << 2) + (Cs[5] ? Number(Cs[5][2]) : 0), 0]
      },
      us = ss => {
        const {
          codec: Cs,
          codecDescription: ts,
          colorSpace: Es,
          avcCodecInfo: Ps,
          hevcCodecInfo: Os,
          vp9CodecInfo: zs,
          av1CodecInfo: hs,
          proresFormat: ps
        } = ss;
        if ("avc" === Cs) {
          if ((0, os.I)(null !== ss.avcType), Ps) {
            const Cs = new Uint8Array([Ps.avcProfileIndication, Ps.profileCompatibility, Ps.avcLevelIndication]);
            return `avc${ss.avcType}.${(0,os.O)(Cs)}`
          }
          if (!ts || ts.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${ss.avcType}.${(0,os.O)(ts.subarray(1,4))}`
        }
        if ("hevc" === Cs) {
          let ss, Cs, ks, Es, Ps, zs;
          if (Os) ss = Os.generalProfileSpace, Cs = Os.generalProfileIdc, ks = (0, os.Kc)(Os.generalProfileCompatibilityFlags), Es = Os.generalTierFlag, Ps = Os.generalLevelIdc, zs = [...Os.generalConstraintIndicatorFlags];
          else {
            if (!ts || ts.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const Os = (0, os.pd)(ts),
              hs = Os.getUint8(1);
            ss = hs >> 6 & 3, Cs = 31 & hs, ks = (0, os.Kc)(Os.getUint32(2)), Es = hs >> 5 & 1, Ps = Os.getUint8(12), zs = [];
            for (let ss = 0; ss < 6; ss++) zs.push(Os.getUint8(6 + ss))
          }
          let hs = "hev1.";
          for (hs += ["", "A", "B", "C"][ss] + Cs, hs += ".", hs += ks.toString(16).toUpperCase(), hs += ".", hs += 0 === Es ? "L" : "H", hs += Ps; zs.length > 0 && 0 === zs[zs.length - 1];) zs.pop();
          return zs.length > 0 && (hs += ".", hs += zs.map((ss => ss.toString(16).toUpperCase())).join(".")), hs
        }
        if ("vp8" === Cs) return "vp8";
        if ("vp9" === Cs) {
          if (!zs) {
            const Cs = ss.width * ss.height;
            let ts = (0, os.kc)(Ds).level;
            for (const ss of Ds)
              if (Cs <= ss.maxPictureSize) {
                ts = ss.level;
                break
              } return `vp09.00.${ts.toString().padStart(2,"0")}.08`
          }
          let Cs = `vp09.${zs.profile.toString().padStart(2,"0")}.${zs.level.toString().padStart(2,"0")}.${zs.bitDepth.toString().padStart(2,"0")}.${zs.chromaSubsampling.toString().padStart(2,"0")}`;
          return Cs += `.${zs.colourPrimaries.toString().padStart(2,"0")}.${zs.transferCharacteristics.toString().padStart(2,"0")}.${zs.matrixCoefficients.toString().padStart(2,"0")}.${zs.videoFullRangeFlag.toString().padStart(2,"0")}`, Cs.endsWith(fs) && (Cs = Cs.slice(0, -15)), Cs
        }
        if ("av1" === Cs) {
          if (!hs) {
            const Cs = ss.width * ss.height;
            let ts = (0, os.kc)(Ds).level;
            for (const ss of Ds)
              if (Cs <= ss.maxPictureSize) {
                ts = ss.level;
                break
              } return `av01.0.${ts.toString().padStart(2,"0")}M.08`
          }
          const Cs = hs.profile,
            ts = hs.level.toString().padStart(2, "0"),
            Ps = hs.tier ? "H" : "M",
            Os = hs.bitDepth.toString().padStart(2, "0"),
            zs = hs.monochrome ? "1" : "0",
            ps = 100 * hs.chromaSubsamplingX + 10 * hs.chromaSubsamplingY + 1 * (hs.chromaSubsamplingX && hs.chromaSubsamplingY ? hs.chromaSamplePosition : 0);
          let xs, qs, fs, Ts;
          (0, ks.q)(hs) ? (xs = hs.colourPrimaries, qs = hs.transferCharacteristics, fs = hs.matrixCoefficients, Ts = hs.videoFullRangeFlag) : (xs = Es?.primaries ? os.f[Es.primaries] : 1, qs = Es?.transfer ? os.u[Es.transfer] : 1, fs = Es?.matrix ? os.l[Es.matrix] : 1, Ts = Es?.fullRange ? 1 : 0);
          let Ms = `av01.${Cs}.${ts}${Ps}.${Os}`;
          return Ms += `.${zs}.${ps.toString().padStart(3,"0")}`, Ms += `.${xs.toString().padStart(2,"0")}`, Ms += `.${qs.toString().padStart(2,"0")}`, Ms += `.${fs.toString().padStart(2,"0")}`, Ms += `.${Ts}`, Ms.endsWith(Hs) && (Ms = Ms.slice(0, -17)), Ms
        }
        if ("prores" === Cs) return ps ?? "apch";
        throw null !== Cs && (0, os.F)(Cs), new TypeError(`Unhandled codec '${Cs}'.`)
      },
      ns = (ss, Cs, ts) => {
        if ("aac" === ss) return Cs >= 2 && ts <= 24e3 ? "mp4a.40.29" : ts <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === ss) return "mp3";
        if ("opus" === ss) return "opus";
        if ("vorbis" === ss) return "vorbis";
        if ("flac" === ss) return "flac";
        if ("ac3" === ss) return "ac-3";
        if ("eac3" === ss) return "ec-3";
        if ("dts" === ss) return "dtsc";
        if (Ps.includes(ss)) return ss;
        throw new TypeError(`Unhandled codec '${ss}'.`)
      },
      vs = 48e3,
      ls = /^pcm-([usf])(\d+)(be)?$/,
      Vs = ss => {
        if ((0, os.I)(Ps.includes(ss)), "ulaw" === ss) return {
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
        const Cs = ls.exec(ss);
        let ts;
        (0, os.I)(Cs), ts = "u" === Cs[1] ? "unsigned" : "s" === Cs[1] ? "signed" : "float";
        return {
          dataType: ts,
          sampleSize: Number(Cs[2]) / 8,
          littleEndian: "be" !== Cs[3],
          silentValue: "pcm-u8" === ss ? 128 : 0
        }
      },
      Gs = ss => ss.startsWith("avc1") || ss.startsWith("avc3") ? "avc" : ss.startsWith("hev1") || ss.startsWith("hvc1") ? "hevc" : "vp8" === ss ? "vp8" : ss.startsWith("vp09") ? "vp9" : ss.startsWith("av01") ? "av1" : Ts.includes(ss) ? "prores" : "mp3" === ss || "mp4a.69" === ss || "mp4a.6B" === ss || "mp4a.6b" === ss || "mp4a.40.34" === ss ? "mp3" : ss.startsWith("mp4a.40.") || "mp4a.67" === ss ? "aac" : "opus" === ss || "Opus" === ss ? "opus" : "vorbis" === ss ? "vorbis" : "flac" === ss ? "flac" : "ac-3" === ss || "ac3" === ss ? "ac3" : "ec-3" === ss || "eac3" === ss ? "eac3" : Ms.includes(ss) ? "dts" : "ulaw" === ss ? "ulaw" : "alaw" === ss ? "alaw" : ls.test(ss) ? ss : "webvtt" === ss ? "webvtt" : null,
      as = ss => "avc" === ss ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === ss ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      Fs = ss => "aac" === ss ? {
        aac: {
          format: "aac"
        }
      } : "opus" === ss ? {
        opus: {
          format: "opus"
        }
      } : {},
      Bs = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Ts],
      bs = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      cs = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      Ks = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Rs = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      Ls = (ss, Cs) => {
        if (!ss) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof ss) throw new TypeError("Video chunk metadata must be an object.");
        if (!ss.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ss.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ss.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Bs.some((Cs => ss.decoderConfig.codec.startsWith(Cs)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ss.decoderConfig.codedWidth) || ss.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(ss.decoderConfig.codedHeight) || ss.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== ss.decoderConfig.displayAspectWidth && (!Number.isInteger(ss.decoderConfig.displayAspectWidth) || ss.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== ss.decoderConfig.displayAspectHeight && (!Number.isInteger(ss.decoderConfig.displayAspectHeight) || ss.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== ss.decoderConfig.displayAspectWidth !== (void 0 !== ss.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== ss.decoderConfig.description && !(0, os.zb)(ss.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== ss.decoderConfig.colorSpace) {
          const {
            colorSpace: Cs
          } = ss.decoderConfig;
          if ("object" !== typeof Cs) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const ts = Object.keys(os.f);
          if (null != Cs.primaries && !ts.includes(Cs.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${ts.join(", ")}.`);
          const ks = Object.keys(os.u);
          if (null != Cs.transfer && !ks.includes(Cs.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${ks.join(", ")}.`);
          const Es = Object.keys(os.l);
          if (null != Cs.matrix && !Es.includes(Cs.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Es.join(", ")}.`);
          if (null != Cs.fullRange && "boolean" !== typeof Cs.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (ss.decoderConfig.codec.startsWith("avc1") || ss.decoderConfig.codec.startsWith("avc3")) {
          if (!bs.test(ss.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (ss.decoderConfig.codec.startsWith("hev1") || ss.decoderConfig.codec.startsWith("hvc1")) {
          if (!cs.test(ss.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (ss.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== ss.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (ss.decoderConfig.codec.startsWith("vp09")) {
          if (!Ks.test(ss.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (ss.decoderConfig.codec.startsWith("av01")) {
          if (!Rs.test(ss.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Ts.some((Cs => ss.decoderConfig.codec.startsWith(Cs))) && !Ts.some((Cs => ss.decoderConfig.codec === Cs))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Ts.join(", ")}.`);
        if (null !== Cs && Gs(ss.decoderConfig.codec) !== Cs) throw new TypeError(`Video chunk metadata decoder configuration codec string '${ss.decoderConfig.codec}' does not fit to the track codec '${Cs}'.`)
      },
      gs = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      Us = (ss, Cs) => {
        if (!ss) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof ss) throw new TypeError("Audio chunk metadata must be an object.");
        if (!ss.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ss.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ss.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!gs.some((Cs => ss.decoderConfig.codec.startsWith(Cs)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ss.decoderConfig.sampleRate) || ss.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(ss.decoderConfig.numberOfChannels) || ss.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== ss.decoderConfig.description && !(0, os.zb)(ss.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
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
          const Cs = 42;
          if (!ss.decoderConfig.description || ss.decoderConfig.description.byteLength < Cs) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (ss.decoderConfig.codec.startsWith("ac-3") || ss.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== ss.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (ss.decoderConfig.codec.startsWith("ec-3") || ss.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== ss.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (ss.decoderConfig.codec.startsWith("dts")) {
          if (!Ms.includes(ss.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Ms.join(", ")}.`)
        } else if ((ss.decoderConfig.codec.startsWith("pcm") || ss.decoderConfig.codec.startsWith("ulaw") || ss.decoderConfig.codec.startsWith("alaw")) && !Ps.includes(ss.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Ps.join(", ")}).`);
        if (null !== Cs && Gs(ss.decoderConfig.codec) !== Cs) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${ss.decoderConfig.codec}' does not fit to the track codec '${Cs}'.`)
      },
      ys = ss => {
        if (!ss) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof ss) throw new TypeError("Subtitle metadata must be an object.");
        if (!ss.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof ss.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof ss.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43229: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ds,
      g: () => xs,
      j: () => Ms,
      l: () => zs,
      n: () => ws,
      o: () => hs,
      q: () => Ps
    });
    var ks = ts(43189),
      os = ts(43168),
      Es = ts(43233);
    new Map, new Map;
    const Ps = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("Encoding config must be an object.");
        if (!ks.m.includes(ss.codec)) throw new TypeError(`Invalid video codec '${ss.codec}'. Must be one of: ${ks.m.join(", ")}.`);
        const Cs = ss.bitrate;
        if (void 0 === ss.quality && void 0 === Cs) throw new TypeError("config.quality must be provided.");
        if (void 0 !== ss.quality && void 0 !== Cs) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ss.quality && !(ss.quality instanceof Ds)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Cs && !(Cs instanceof Ds) && (!Number.isInteger(Cs) || Cs <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
          if (void 0 !== ss.transform.crop && (0, Es.m)(ss.transform.crop, "config.transform."), void 0 !== ss.transform.process && "function" !== typeof ss.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== ss.transform.frameRate && (!Number.isFinite(ss.transform.frameRate) || ss.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== ss.transform.force && "boolean" !== typeof ss.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== ss.onEncodedPacket && "function" !== typeof ss.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ss.onEncoderConfig && "function" !== typeof ss.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ss.onEncodedSample && "function" !== typeof ss.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Os(ss.codec, ss)
      },
      Os = (ss, Cs) => {
        if (!Cs || "object" !== typeof Cs) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== Cs.alpha && !["discard", "keep"].includes(Cs.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const ts = Cs.bitrateMode;
        if (void 0 !== ts && !["constant", "variable"].includes(ts)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Cs.latencyMode && !["quality", "realtime"].includes(Cs.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== Cs.fullCodecString && "string" !== typeof Cs.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Cs.fullCodecString && (0, ks.M)(Cs.fullCodecString) !== ss) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ss}).`);
        if (void 0 !== Cs.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(Cs.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== Cs.scalabilityMode && "string" !== typeof Cs.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== Cs.contentHint && "string" !== typeof Cs.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      zs = ss => {
        const Cs = ss.bitrateMode,
          ts = ss.quality._toVideoRateControl(ss.codec, ss.width, ss.height, Cs),
          Es = (Cs, ts, os) => ({
            codec: ss.fullCodecString ?? (0, ks.t)(ss.codec, ss.width, ss.height, os, "keep" === ss.alpha),
            width: ss.width,
            height: ss.height,
            displayWidth: ss.squarePixelWidth,
            displayHeight: ss.squarePixelHeight,
            bitrate: Cs,
            bitrateMode: ts,
            alpha: ss.alpha ?? "discard",
            framerate: ss.framerate,
            latencyMode: ss.latencyMode,
            hardwareAcceleration: ss.hardwareAcceleration,
            scalabilityMode: ss.scalabilityMode,
            contentHint: ss.contentHint,
            ...(0, ks.I)(ss.codec)
          }),
          Ps = [];
        return null !== ts.quantizer && Ps.push({
          config: Es(void 0, "quantizer", ts.bitrate),
          quantizer: ts.quantizer
        }), "quantizer" !== ts.bitrateMode && Ps.push({
          config: Es(ts.bitrate, ts.bitrateMode, ts.bitrate),
          quantizer: null
        }), (0, os.I)(Ps.length > 0), Ps
      },
      hs = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("Encoding config must be an object.");
        if (!ks.b.includes(ss.codec)) throw new TypeError(`Invalid audio codec '${ss.codec}'. Must be one of: ${ks.b.join(", ")}.`);
        const Cs = ss.bitrate;
        if (void 0 === ss.quality && void 0 === Cs && !ks.i.includes(ss.codec) && "flac" !== ss.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== ss.quality && void 0 !== Cs) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ss.quality && !(ss.quality instanceof Ds)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Cs && !(Cs instanceof Ds) && (!Number.isInteger(Cs) || Cs <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
        ps(ss.codec, ss)
      },
      ps = (ss, Cs) => {
        if (!Cs || "object" !== typeof Cs) throw new TypeError("Encoding options must be an object.");
        const ts = Cs.bitrateMode;
        if (void 0 !== ts && !["constant", "variable"].includes(ts)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Cs.fullCodecString && "string" !== typeof Cs.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Cs.fullCodecString && (0, ks.M)(Cs.fullCodecString) !== ss) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ss}).`)
      },
      xs = ss => {
        const Cs = ss.bitrateMode;
        return {
          codec: ss.fullCodecString ?? (0, ks.q)(ss.codec, ss.numberOfChannels, ss.sampleRate),
          numberOfChannels: ss.numberOfChannels,
          sampleRate: ss.sampleRate,
          bitrate: ss.quality?._toAudioBitrate(ss.codec),
          bitrateMode: ss.quality?._bitrateMode ?? Cs,
          ...(0, ks.H)(ss.codec)
        }
      };
    class Ds {
      constructor(ss) {
        if ("number" !== typeof ss && "string" !== typeof ss || (ss = {
            quality: ss
          }), !ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.bitrateMode && !["constant", "variable"].includes(ss.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in ss) {
          if ("string" === typeof ss.quality ? !(ss.quality in qs) : "number" !== typeof ss.quality || Number.isNaN(ss.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== ss.preferBitrate && "boolean" !== typeof ss.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in ss || "quantizer" in ss) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof ss.quality ? qs[ss.quality] : ss.quality, this._preferBitrate = ss.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== ss.bitrate && (!Number.isInteger(ss.bitrate) || ss.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== ss.quantizer && (!Number.isInteger(ss.quantizer) || ss.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === ss.bitrate && void 0 === ss.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in ss) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = ss.bitrate, this._quantizer = ss.quantizer
        }
        this._bitrateMode = ss.bitrateMode
      }
      _toVideoRateControl(ss, Cs, ts, ks) {
        const Es = fs[ss];
        let Ps, Os = null,
          zs = this._bitrateMode ?? ks ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Es)
            if (this._quantizer < Es.min || this._quantizer > Es.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${ss}'; must be between ${Es.min} and ${Es.max}.`)
            } else Os = this._quantizer, void 0 === this._bitrate && (zs = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${ss}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Es && !this._preferBitrate && ((0, os.I)(void 0 !== this._quality), Os = (0, os.W)(Math.round((0, os.oc)(Es.worst, Es.best, this._quality)), Es.min, Es.max));
        if (void 0 !== this._bitrate) Ps = this._bitrate;
        else {
          let ks = this._quality;
          void 0 === ks && ((0, os.I)(null !== Os && Es), ks = (0, os.W)((Os - Es.worst) / (Es.best - Es.worst), 0, 1)), Ps = Ts(ss, Cs, ts, Hs(ks))
        }
        return {
          quantizer: Os,
          bitrate: Ps,
          bitrateMode: zs
        }
      }
      _toVideoBitrate(ss, Cs, ts) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, os.I)(void 0 !== this._quality), Ts(ss, Cs, ts, Hs(this._quality)))
      }
      _toAudioBitrate(ss) {
        if (ks.i.includes(ss) || "flac" === ss) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const Cs = Hs(this._quality),
          ts = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [ss];
        if (!ts) throw new Error(`Unhandled codec: ${ss}`);
        let os = ts * Cs;
        if ("aac" === ss) {
          os = [96e3, 128e3, 16e4, 192e3].reduce(((ss, Cs) => Math.abs(Cs - os) < Math.abs(ss - os) ? Cs : ss))
        } else if ("opus" === ss || "vorbis" === ss) os = Math.max(6e3, os);
        else if ("mp3" === ss) {
          os = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((ss, Cs) => Math.abs(Cs - os) < Math.abs(ss - os) ? Cs : ss))
        }
        return 1e3 * Math.round(os / 1e3)
      }
    }
    const qs = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      fs = {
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
      Hs = ss => .3 * Math.exp(2.5538 * ss),
      Ts = (ss, Cs, ts, ks) => {
        const os = Cs * ts,
          Es = 3e6,
          Ps = Es * Math.pow(os / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [ss] * ks;
        return 1e3 * Math.ceil(Ps / 1e3)
      },
      Ms = (ss, Cs) => "avc" === ss ? {
        avc: {
          quantizer: Cs
        }
      } : "hevc" === ss ? {
        hevc: {
          quantizer: Cs
        }
      } : "vp9" === ss ? {
        vp9: {
          quantizer: Cs
        }
      } : "av1" === ss ? {
        av1: {
          quantizer: Cs
        }
      } : void(0, os.I)(!1),
      ws = (ss, Cs) => void 0 !== ss ? ss : void 0 !== Cs ? Cs instanceof Ds ? Cs : new Ds({
        bitrate: Cs
      }) : void 0
  },
  43199: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es
    });
    var ks, os = ts(43168);
    ! function(ss) {
      ss[ss.Silent = 0] = "Silent", ss[ss.Errors = 1] = "Errors", ss[ss.Warnings = 2] = "Warnings", ss[ss.Info = 3] = "Info"
    }(ks || (ks = {}));
    class Es {
      constructor() {}
      static get level() {
        return Es._level
      }
      static set level(ss) {
        if (ss !== ks.Silent && ss !== ks.Errors && ss !== ks.Warnings && ss !== ks.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Es._level = ss
      }
      static get _emitter() {
        return Es._emitterInstance ??= new os.i
      }
      static on(ss, Cs, ts) {
        return Es._emitter.on(ss, Cs, ts)
      }
      static _error() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        Es._emitter._emit("error", Cs), Es._level >= ks.Errors && console.error(...Cs)
      }
      static _warn() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        Es._emitter._emit("warn", Cs), Es._level >= ks.Warnings && console.warn(...Cs)
      }
      static _info() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        Es._emitter._emit("info", Cs), Es._level >= ks.Info && console.info(...Cs)
      }
    }
    Es._level = ks.Info, Es._emitterInstance = null
  },
  43240: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => hs,
      i: () => ps,
      l: () => zs,
      o: () => xs,
      s: () => Ps
    });
    ts(43182);
    var ks = ts(43189);
    ts(43168), ts(43204);
    var os = ts(43227);
    ts(43233), ts(43229);
    ts(43192), ts(43199), "function" === typeof SuppressedError && SuppressedError;
    class Es {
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
    class Ps extends Es {
      constructor(ss) {
        if (super(), !ks.m.includes(ss)) throw new TypeError(`Invalid video codec '${ss}'. Must be one of: ${ks.m.join(", ")}.`);
        this._codec = ss
      }
    }
    const Os = (ss, Cs) => {
      if (ss.metadata.hasOnlyKeyPackets && "key" !== Cs.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class zs extends Ps {
      constructor(ss) {
        super(ss)
      }
      add(ss, Cs) {
        if (!(ss instanceof os.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (ss.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Cs && (!Cs || "object" !== typeof Cs)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), Os(this._connectedTrack, ss), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, ss, Cs)
      }
    }
    class hs extends Es {
      constructor(ss) {
        if (super(), !ks.b.includes(ss)) throw new TypeError(`Invalid audio codec '${ss}'. Must be one of: ${ks.b.join(", ")}.`);
        this._codec = ss
      }
    }
    class ps extends hs {
      constructor(ss) {
        super(ss)
      }
      add(ss, Cs) {
        if (!(ss instanceof os.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (ss.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Cs && (!Cs || "object" !== typeof Cs)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, ss, Cs)
      }
    }
    class xs extends Es {
      constructor(ss) {
        if (super(), !ks.j.includes(ss)) throw new TypeError(`Invalid subtitle codec '${ss}'. Must be one of: ${ks.j.join(", ")}.`);
        this._codec = ss
      }
    }
  },
  43173: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      d: () => zs,
      f: () => os,
      j: () => Os,
      l: () => Ps,
      n: () => hs
    });
    var ks = ts(43168);
    class os {
      constructor(ss, Cs) {
        if (this.data = ss, this.mimeType = Cs, !(ss instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof Cs) throw new TypeError("mimeType must be a string.")
      }
    }
    class Es {
      constructor(ss, Cs, ts, ks) {
        if (this.data = ss, this.mimeType = Cs, this.name = ts, this.description = ks, !(ss instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== Cs && "string" !== typeof Cs) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== ts && "string" !== typeof ts) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== ks && "string" !== typeof ks) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const Ps = ss => {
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
          for (const Cs of ss.images) {
            if (!Cs || "object" !== typeof Cs) throw new TypeError("Each image in tags.images must be an object.");
            if (!(Cs.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof Cs.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(Cs.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== ss.comment && "string" !== typeof ss.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== ss.raw) {
          if (!ss.raw || "object" !== typeof ss.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const Cs of Object.values(ss.raw))
            if (null !== Cs && "string" !== typeof Cs && (!Array.isArray(Cs) || !Cs.every((ss => "string" === typeof ss))) && !(Cs instanceof Uint8Array) && !(Cs instanceof os) && !(Cs instanceof Es) && !(0, ks.Zb)(Cs)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      Os = ss => void 0 === ss.title && void 0 === ss.description && void 0 === ss.artist && void 0 === ss.album && void 0 === ss.albumArtist && void 0 === ss.trackNumber && void 0 === ss.tracksTotal && void 0 === ss.discNumber && void 0 === ss.discsTotal && void 0 === ss.genre && void 0 === ss.beatsPerMinute && void 0 === ss.date && void 0 === ss.lyrics && (!ss.images || 0 === ss.images.length) && void 0 === ss.comment && (void 0 === ss.raw || 0 === Object.keys(ss.raw).length),
      zs = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      hs = ss => {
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
  43168: (ss, Cs, ts) => {
    function ks(ss) {
      if (!ss) throw new Error("Assertion failed.")
    }
    ts.d(Cs, {
      $: () => XC,
      $b: () => Ms,
      A: () => aC,
      Ac: () => vC,
      Ad: () => iC,
      B: () => GC,
      Cb: () => fC,
      Db: () => TC,
      Dd: () => Ss,
      Ec: () => kC,
      F: () => is,
      Fc: () => ys,
      Gc: () => Xs,
      Hb: () => DC,
      Hc: () => As,
      I: () => ks,
      J: () => Us,
      Jb: () => EC,
      K: () => uC,
      Kc: () => gs,
      Nb: () => as,
      Nc: () => xs,
      O: () => Ls,
      Rb: () => ws,
      Rc: () => sC,
      S: () => zs,
      Tc: () => ms,
      Vb: () => lC,
      W: () => Ys,
      X: () => WC,
      Xc: () => qs,
      Yc: () => yC,
      Zb: () => QC,
      _b: () => wC,
      ad: () => Qs,
      bb: () => cs,
      bc: () => pC,
      c: () => Rs,
      dc: () => VC,
      dd: () => Is,
      eb: () => Hs,
      ed: () => Zs,
      f: () => Fs,
      fd: () => FC,
      g: () => zC,
      gc: () => AC,
      gd: () => Vs,
      i: () => ZC,
      ib: () => OC,
      k: () => Os,
      kb: () => hs,
      kc: () => Ts,
      kd: () => Gs,
      l: () => bs,
      nb: () => Ws,
      ob: () => CC,
      oc: () => ds,
      od: () => rC,
      p: () => Es,
      pd: () => ns,
      qc: () => HC,
      rc: () => es,
      s: () => PC,
      sb: () => rs,
      sd: () => us,
      u: () => Bs,
      uc: () => fs,
      ud: () => nC,
      vb: () => tC,
      w: () => ls,
      x: () => Ns,
      xb: () => SC,
      yc: () => Ps,
      yd: () => BC,
      zb: () => Ks
    });
    const os = Math.PI / 180,
      Es = 180 / Math.PI,
      Ps = ss => {
        const Cs = (ss % 360 + 360) % 360;
        if (0 === Cs || 90 === Cs || 180 === Cs || 270 === Cs) return Cs;
        throw new Error(`Invalid rotation ${ss}.`)
      },
      Os = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      zs = (ss, Cs, ts) => {
        const [ks, os, , Es, Ps] = ss, Os = Math.abs(ks) * Cs + Math.abs(Es) * ts, zs = Math.abs(os) * Cs + Math.abs(Ps) * ts;
        return fs(fs(Ds(-Cs / 2, -ts / 2), ss), Ds(Os / 2, zs / 2))
      },
      hs = ss => {
        const [Cs, ts] = ss, ks = Math.atan2(ts, ps(ss) ? -Cs : Cs);
        return Ps(ms(ks * Es, 90))
      },
      ps = ss => {
        const [Cs, ts, , ks, os] = ss;
        return Cs * os - ts * ks < 0
      },
      xs = ss => {
        const Cs = ss * os,
          ts = Math.round(Math.cos(Cs)),
          ks = Math.round(Math.sin(Cs));
        return [ts, ks, 0, -ks, ts, 0, 0, 0, 1]
      },
      Ds = (ss, Cs) => [1, 0, 0, 0, 1, 0, ss, Cs, 1],
      qs = (ss, Cs) => [ss, 0, 0, 0, Cs, 0, 0, 0, 1],
      fs = (ss, Cs) => {
        const ts = new Array(9);
        for (let ks = 0; ks < 3; ks++)
          for (let os = 0; os < 3; os++) ts[3 * ks + os] = ss[3 * ks] * Cs[os] + ss[3 * ks + 1] * Cs[3 + os] + ss[3 * ks + 2] * Cs[6 + os];
        return ts
      },
      Hs = (ss, Cs, ts, ks) => ({
        rotation: Ps(ss + (Cs ? -ts : ts)),
        flip: Cs !== ks
      }),
      Ts = ss => ss && ss[ss.length - 1],
      Ms = ss => ss >= 0 && ss < 2 ** 32,
      ws = ss => ss >= -(2 ** 31) && ss < 2 ** 31,
      Xs = ss => {
        let Cs = 0;
        for (; 0 === ss.readBits(1) && Cs < 32;) Cs++;
        if (Cs >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << Cs) - 1 + ss.readBits(Cs)
      },
      As = ss => {
        const Cs = Xs(ss);
        return 0 === (1 & Cs) ? -(Cs >> 1) : Cs + 1 >> 1
      },
      Ss = (ss, Cs, ts, ks) => {
        for (let os = Cs; os < ts; os++) {
          const Cs = Math.floor(os / 8);
          let Es = ss[Cs];
          const Ps = 7 - (7 & os);
          Es &= ~(1 << Ps), Es |= (ks & 1 << ts - os - 1) >> ts - os - 1 << Ps, ss[Cs] = Es
        }
      },
      us = ss => ss.constructor === Uint8Array ? ss : ArrayBuffer.isView(ss) ? new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength) : new Uint8Array(ss),
      ns = ss => ss.constructor === DataView ? ss : ArrayBuffer.isView(ss) ? new DataView(ss.buffer, ss.byteOffset, ss.byteLength) : new DataView(ss),
      vs = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Cs = new Uint8Array(3 * ss.length);
          let ts = 0;
          for (let ks = 0; ks < ss.length; ks++) {
            let os = ss.charCodeAt(ks);
            if (os < 128) Cs[ts++] = os;
            else if (os < 2048) Cs[ts++] = 192 | os >> 6, Cs[ts++] = 128 | 63 & os;
            else if (os < 55296 || os > 57343) Cs[ts++] = 224 | os >> 12, Cs[ts++] = 128 | os >> 6 & 63, Cs[ts++] = 128 | 63 & os;
            else {
              const Es = ks + 1 < ss.length ? ss.charCodeAt(ks + 1) : 0;
              os < 56320 && Es >= 56320 && Es <= 57343 ? (os = 65536 + (os - 55296 << 10) + (Es - 56320), ks++, Cs[ts++] = 240 | os >> 18, Cs[ts++] = 128 | os >> 12 & 63, Cs[ts++] = 128 | os >> 6 & 63, Cs[ts++] = 128 | 63 & os) : (Cs[ts++] = 239, Cs[ts++] = 191, Cs[ts++] = 189)
            }
          }
          return Cs.slice(0, ts)
        }
      },
      ls = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const Cs = ss.trim().toLowerCase();
          if ("utf-8" === Cs || "utf8" === Cs || "unicode-1-1-utf-8" === Cs) this.encoding = "utf-8";
          else if ("utf-16le" === Cs || "utf-16" === Cs) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== Cs) throw new RangeError(`The encoding label provided ('${ss}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(ss) {
          const Cs = ss ? us(ss) : new Uint8Array(0),
            ts = [];
          if ("utf-8" === this.encoding) {
            let ss = Cs.length >= 3 && 239 === Cs[0] && 187 === Cs[1] && 191 === Cs[2] ? 3 : 0;
            for (; ss < Cs.length;) {
              const ks = Cs[ss];
              if (ks < 128) {
                ts.push(ks), ss++;
                continue
              }
              let os, Es;
              if (ks >= 194 && ks < 224) os = 1, Es = 31 & ks;
              else if (ks >= 224 && ks < 240) os = 2, Es = 15 & ks;
              else {
                if (!(ks >= 240 && ks < 245)) {
                  ts.push(65533), ss++;
                  continue
                }
                os = 3, Es = 7 & ks
              }
              let Ps = 224 === ks ? 160 : 240 === ks ? 144 : 128,
                Os = 237 === ks ? 159 : 244 === ks ? 143 : 191,
                zs = 1;
              for (; zs <= os; zs++) {
                const ts = ss + zs < Cs.length ? Cs[ss + zs] : 0;
                if (ts < Ps || ts > Os) break;
                Es = Es << 6 | 63 & ts, Ps = 128, Os = 191
              }
              ss += zs, zs <= os ? ts.push(65533) : Es >= 65536 ? (Es -= 65536, ts.push(55296 | Es >> 10, 56320 | 1023 & Es)) : ts.push(Es)
            }
          } else {
            const ss = "utf-16le" === this.encoding,
              ks = ss ? 255 : 254,
              os = ss ? 254 : 255;
            let Es = Cs.length >= 2 && Cs[0] === ks && Cs[1] === os ? 2 : 0;
            for (; Es + 1 < Cs.length;) {
              const ks = ss ? Cs[Es] | Cs[Es + 1] << 8 : Cs[Es] << 8 | Cs[Es + 1];
              if (Es += 2, ks >= 55296 && ks <= 56319) {
                const os = Es + 1 < Cs.length ? ss ? Cs[Es] | Cs[Es + 1] << 8 : Cs[Es] << 8 | Cs[Es + 1] : -1;
                os >= 56320 && os <= 57343 ? (ts.push(ks, os), Es += 2) : ts.push(65533)
              } else ks >= 56320 && ks <= 57343 ? ts.push(65533) : ts.push(ks)
            }
            Es < Cs.length && ts.push(65533)
          }
          let ks = "";
          for (let os = 0; os < ts.length; os += 8192) ks += String.fromCharCode(...ts.slice(os, os + 8192));
          return ks
        }
      },
      Vs = new ls,
      Gs = new vs,
      as = ss => {
        for (let Cs = 0; Cs < ss.length; Cs++) {
          if (ss.charCodeAt(Cs) > 255) return !1
        }
        return !0
      },
      Fs = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      Bs = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      bs = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      cs = ss => !ss || null == ss.primaries && null == ss.transfer && null == ss.matrix && null == ss.fullRange,
      Ks = ss => ss instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ss instanceof SharedArrayBuffer || ArrayBuffer.isView(ss);
    class Rs {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let ss;
        const Cs = new Promise((Cs => {
            let ts = !1;
            ss = () => {
              ts || (Cs(), this.pending--, ts = !0)
            }
          })),
          ts = this.currentPromise;
        return this.currentPromise = Cs, this.pending++, await ts, ss
      }
    }
    const Ls = ss => [...ss].map((ss => ss.toString(16).padStart(2, "0"))).join(""),
      gs = ss => (ss = (ss = (ss = (ss = (ss = ss >> 1 & 1431655765 | (1431655765 & ss) << 1) >> 2 & 858993459 | (858993459 & ss) << 2) >> 4 & 252645135 | (252645135 & ss) << 4) >> 8 & 16711935 | (16711935 & ss) << 8) >> 16 & 65535 | (65535 & ss) << 16) >>> 0,
      Us = (ss, Cs, ts) => {
        let ks = 0,
          os = ss.length - 1,
          Es = -1;
        for (; ks <= os;) {
          const Ps = ks + (os - ks + 1) / 2 | 0;
          ts(ss[Ps]) <= Cs ? (Es = Ps, ks = Ps + 1) : os = Ps - 1
        }
        return Es
      },
      ys = () => {
        let ss, Cs;
        return {
          promise: new Promise(((ts, ks) => {
            ss = ts, Cs = ks
          })),
          resolve: ss,
          reject: Cs
        }
      },
      Ws = (ss, Cs) => {
        for (let ts = ss.length - 1; ts >= 0; ts--)
          if (Cs(ss[ts])) return ts;
        return -1
      },
      is = ss => {
        throw new Error(`Unexpected value: ${ss}`)
      },
      rs = (ss, Cs, ts) => {
        const ks = ss.getUint8(Cs),
          os = ss.getUint8(Cs + 1),
          Es = ss.getUint8(Cs + 2);
        return ts ? ks | os << 8 | Es << 16 : ks << 16 | os << 8 | Es
      },
      Zs = (ss, Cs, ts, ks) => {
        ts >>>= 0, ts &= 16777215, ks ? (ss.setUint8(Cs, 255 & ts), ss.setUint8(Cs + 1, ts >>> 8 & 255), ss.setUint8(Cs + 2, ts >>> 16 & 255)) : (ss.setUint8(Cs, ts >>> 16 & 255), ss.setUint8(Cs + 1, ts >>> 8 & 255), ss.setUint8(Cs + 2, 255 & ts))
      },
      Qs = (ss, Cs, ts, ks) => {
        (ts = Ys(ts, -8388608, 8388607)) < 0 && (ts = ts + 16777216 & 16777215), Zs(ss, Cs, ts, ks)
      },
      Is = (ss, Cs, ts, ks) => {
        ks ? (ss.setUint32(Cs + 0, ts, !0), ss.setInt32(Cs + 4, Math.floor(ts / 2 ** 32), !0)) : (ss.setInt32(Cs + 0, Math.floor(ts / 2 ** 32), !0), ss.setUint32(Cs + 4, ts, !0))
      },
      Ys = (ss, Cs, ts) => Math.max(Cs, Math.min(ts, ss)),
      ds = (ss, Cs, ts) => ss + (Cs - ss) * ts,
      es = (ss, Cs) => ss - Math.floor(ss / Cs) * Cs,
      Ns = "und",
      ms = (ss, Cs) => Math.round(ss / Cs) * Cs,
      sC = (ss, Cs) => Math.round(ss * Cs) / Cs,
      CC = (ss, Cs) => Math.floor(ss * Cs) / Cs,
      tC = ss => {
        let Cs = 0;
        for (; ss;) Cs++, ss >>= 1;
        return Cs
      },
      kC = ss => {
        let Cs = 0;
        for (; 0 !== ss;) ss &= ss - 1, Cs++;
        return Cs
      },
      oC = /^[a-z]{3}$/,
      EC = ss => oC.test(ss),
      PC = 1e6 * (1 + Number.EPSILON),
      OC = (ss, Cs) => {
        const ts = ss < 0 ? -1 : 1;
        let ks = 0,
          os = 1,
          Es = 1,
          Ps = 0,
          Os = ss = Math.abs(ss);
        for (;;) {
          const ss = Math.floor(Os),
            zs = ss * Es + ks,
            hs = ss * Ps + os;
          if (hs > Cs) return {
            num: ts * Es,
            den: Ps
          };
          if (ks = Es, os = Ps, Es = zs, Ps = hs, Os = 1 / (Os - ss), !isFinite(Os)) break
        }
        return {
          num: ts * Es,
          den: Ps
        }
      };
    class zC {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(ss) {
        return this.currentPromise = this.currentPromise.then(ss)
      }
    }
    let hC = null;
    const pC = () => null !== hC ? hC : hC = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let xC = null;
    const DC = () => null !== xC ? xC : xC = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let qC = null;
    const fC = () => null !== qC ? qC : qC = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const HC = ss => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${ss} is not available in this environment.` : `${ss} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      TC = ss => ss instanceof DOMException && "QuotaExceededError" === ss.name && /reclaimed/i.test(ss.message),
      MC = (async () => {})().constructor,
      wC = ss => ss instanceof MC || ss instanceof Promise || "function" === typeof ss?.then,
      XC = (ss, Cs) => -1 !== ss ? ss : Cs,
      AC = function*(ss) {
        for (const Cs in ss) {
          const ts = ss[Cs];
          void 0 !== ts && (yield {
            key: Cs,
            value: ts
          })
        }
      },
      SC = ss => {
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
      uC = ss => {
        let Cs = "";
        for (let ts = 0; ts < ss.length; ts++) Cs += String.fromCharCode(ss[ts]);
        return btoa(Cs)
      },
      nC = (ss, Cs) => {
        if (ss.length !== Cs.length) return !1;
        for (let ts = 0; ts < ss.length; ts++)
          if (ss[ts] !== Cs[ts]) return !1;
        return !0
      },
      vC = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      lC = ss => "number" === typeof ss && !Number.isNaN(ss),
      VC = (ss, Cs) => {
        if (Cs.includes("://")) return Cs;
        if (ss.includes("://")) {
          const Cs = ss.indexOf("?"); - 1 !== Cs && (ss = ss.slice(0, Cs))
        }
        let ts;
        if (Cs.startsWith("/")) {
          const ks = ss.indexOf("://");
          if (-1 === ks) ts = Cs;
          else {
            const os = ss.indexOf("/", ks + 3);
            ts = -1 === os ? ss + Cs : ss.slice(0, os) + Cs
          }
        } else {
          const ks = ss.lastIndexOf("/");
          ts = -1 === ks ? Cs : ss.slice(0, ks + 1) + Cs
        }
        let ks = "";
        const os = ts.indexOf("://");
        if (-1 !== os) {
          const ss = ts.indexOf("/", os + 3); - 1 !== ss && (ks = ts.slice(0, ss), ts = ts.slice(ss))
        }
        const Es = ts.split("/"),
          Ps = [];
        for (const Os of Es) ".." === Os ? Ps.pop() : "." !== Os && Ps.push(Os);
        return ks + Ps.join("/")
      },
      GC = (ss, Cs) => {
        let ts = -1,
          ks = 1 / 0;
        for (let os = 0; os < ss.length; os++) {
          const Es = Cs(ss[os]);
          Es < ks && (ks = Es, ts = os)
        }
        return ts
      },
      aC = (ss, Cs) => {
        let ts = -1,
          ks = -1 / 0;
        for (let os = 0; os < ss.length; os++) {
          const Es = Cs(ss[os]);
          Es > ks && (ks = Es, ts = os)
        }
        return ts
      },
      FC = ss => {
        ks(Number.isInteger(ss.num)), ks(Number.isInteger(ss.den)), ks(0 !== ss.den);
        let Cs = Math.abs(ss.num),
          ts = Math.abs(ss.den);
        for (; 0 !== ts;) {
          const ss = Cs % ts;
          Cs = ts, ts = ss
        }
        const os = Cs || 1;
        return {
          num: ss.num / os,
          den: ss.den / os
        }
      },
      BC = (ss, Cs) => {
        if ("object" !== typeof ss || !ss) throw new TypeError(`${Cs} must be an object.`);
        if (!Number.isInteger(ss.left) || ss.left < 0) throw new TypeError(`${Cs}.left must be a non-negative integer.`);
        if (!Number.isInteger(ss.top) || ss.top < 0) throw new TypeError(`${Cs}.top must be a non-negative integer.`);
        if (!Number.isInteger(ss.width) || ss.width < 0) throw new TypeError(`${Cs}.width must be a non-negative integer.`);
        if (!Number.isInteger(ss.height) || ss.height < 0) throw new TypeError(`${Cs}.height must be a non-negative integer.`)
      };
    let bC, cC = 1;
    const KC = new Map,
      RC = new Map,
      LC = () => "undefined" === typeof window,
      gC = () => {
        const ss = new Map,
          Cs = new Map;
        self.onmessage = ts => {
          const ks = ts.data;
          switch (ks.type) {
            case "set-timeout": {
              const Cs = setTimeout((() => {
                ss.delete(ks.timerId), self.postMessage({
                  type: "fire",
                  timerId: ks.timerId
                })
              }), ks.delay);
              ss.set(ks.timerId, Cs)
            }
            break;
            case "set-interval": {
              const ss = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: ks.timerId
                })
              }), ks.delay);
              Cs.set(ks.timerId, ss)
            }
            break;
            case "clear-timeout": {
              const Cs = ss.get(ks.timerId);
              void 0 !== Cs && (clearTimeout(Cs), ss.delete(ks.timerId))
            }
            break;
            case "clear-interval": {
              const ss = Cs.get(ks.timerId);
              void 0 !== ss && (clearInterval(ss), Cs.delete(ks.timerId))
            }
          }
        }
      },
      UC = () => {
        if (bC) return bC;
        const ss = `(${gC.toString()})();`,
          Cs = URL.createObjectURL(new Blob([ss], {
            type: "text/javascript"
          }));
        return bC = new Worker(Cs), URL.revokeObjectURL(Cs), bC.onmessage = ss => {
          const Cs = ss.data,
            ts = KC.get(Cs.timerId);
          if (ts) return KC.delete(Cs.timerId), void ts();
          const ks = RC.get(Cs.timerId);
          ks && ks()
        }, bC
      },
      yC = (ss, Cs) => {
        if (LC()) return {
          id: setInterval(ss, Cs)
        };
        const ts = cC++;
        return RC.set(ts, (() => {
          ss()
        })), UC().postMessage({
          type: "set-interval",
          timerId: ts,
          delay: Cs
        }), {
          id: ts
        }
      },
      WC = ss => {
        LC() ? clearInterval(ss.id) : (ks("number" === typeof ss.id), RC.delete(ss.id), UC().postMessage({
          type: "clear-interval",
          timerId: ss.id
        }))
      },
      iC = ss => new Promise((Cs => setTimeout(Cs, ss))),
      rC = ss => Array.isArray(ss) ? ss : [ss];
    class ZC {
      constructor() {
        this._listeners = new Map
      }
      on(ss, Cs, ts) {
        this._listeners.has(ss) || this._listeners.set(ss, new Set);
        const ks = {
          Kx: Cs,
          once: ts?.once ?? !1
        };
        return this._listeners.get(ss).add(ks), () => {
          this._listeners.get(ss)?.delete(ks)
        }
      }
      _emit() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        const [ks, os] = Cs, Es = this._listeners.get(ks);
        if (Es)
          for (const Os of Es) {
            try {
              Os.Kx(os)
            } catch (Ps) {
              console.error(Ps)
            }
            Os.once && Es.delete(Os)
          }
      }
    }
    const QC = ss => null !== ss && "object" === typeof ss && Object.getPrototypeOf(ss) === Object.prototype && Object.values(ss).every((ss => "string" === typeof ss))
  },
  43178: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => yt,
      g: () => Wt,
      j: () => Ut,
      l: () => Lt,
      p: () => rt
    });
    var ks = ts(43182),
      os = ts(43189);
    var Es;
    ! function(ss) {
      ss[ss.FrameCount = 1] = "FrameCount", ss[ss.FileSize = 2] = "FileSize", ss[ss.Toc = 4] = "Toc"
    }(Es || (Es = {}));
    var Ps = ts(43199),
      Os = ts(43168);
    class zs {
      constructor(ss, Cs, ts, ks, os) {
        this.bytes = ss, this.view = Cs, this.offset = ts, this.start = ks, this.end = os, this.bufferPos = ks - ts
      }
      static tempFromBytes(ss) {
        return new zs(ss, (0, Os.pd)(ss), 0, 0, ss.length)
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - ss;
        if (ss < this.start || ss + Cs > this.end) throw new RangeError("Slicing outside of original slice.");
        return new zs(this.bytes, this.view, this.offset, ss, ss + Cs)
      }
    }
    const hs = (ss, Cs) => {
        if (ss.filePos < ss.start || ss.filePos + Cs > ss.end) throw new RangeError(`Tried reading [${ss.filePos}, ${ss.filePos+Cs}), but slice is [${ss.start}, ${ss.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      ps = (ss, Cs) => {
        hs(ss, Cs);
        const ts = ss.bytes.subarray(ss.bufferPos, ss.bufferPos + Cs);
        return ss.bufferPos += Cs, ts
      };
    var xs, Ds;
    ! function(ss) {
      ss[ss.Unsynchronisation = 128] = "Unsynchronisation", ss[ss.ExtendedHeader = 64] = "ExtendedHeader", ss[ss.ExperimentalIndicator = 32] = "ExperimentalIndicator", ss[ss.Footer = 16] = "Footer"
    }(xs || (xs = {})),
    function(ss) {
      ss[ss.ISO_8859_1 = 0] = "ISO_8859_1", ss[ss.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ss[ss.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ss[ss.UTF_8 = 3] = "UTF_8"
    }(Ds || (Ds = {}));
    var qs = ts(43173);
    class fs {
      constructor(ss) {
        this.mutex = new Os.c, this.trackTimestampInfo = new WeakMap, this.output = ss
      }
      onTrackClose(ss) {}
      validateTimestamp(ss, Cs, ts) {
        let ks = this.trackTimestampInfo.get(ss);
        if (ks) {
          if (ts && (ks.maxTimestampBeforeLastKeyPacket = ks.maxTimestamp), null !== ks.maxTimestampBeforeLastKeyPacket && Cs < ks.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Cs}s, but largest timestamp is ${ks.maxTimestampBeforeLastKeyPacket}s.`);
          ks.maxTimestamp = Math.max(ks.maxTimestamp, Cs)
        } else {
          if (!ts) throw new Error("First packet must be a key packet.");
          ks = {
            maxTimestamp: Cs,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(ss, ks)
        }
      }
    }
    var Hs = ts(43192),
      Ts = ts(43186);
    var Ms = ts(43204),
      ws = ts(43201);
    class Xs {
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
        for (let Cs = 0; Cs < ss.length; Cs++) this.helperView.setUint8(Cs % 8, ss.charCodeAt(Cs)), Cs % 8 === 7 && this.writer.write(this.helper);
        ss.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, ss.length % 8))
      }
      writeBox(ss) {
        if (this.offsets.set(ss, this.writer.getPos()), ss.contents && !ss.children) this.writeBoxHeader(ss, ss.size ?? ss.contents.byteLength + 8), this.writer.write(ss.contents);
        else {
          const Cs = this.writer.getPos();
          if (this.writeBoxHeader(ss, 0), ss.contents && this.writer.write(ss.contents), ss.children)
            for (const os of ss.children) os && this.writeBox(os);
          const ts = this.writer.getPos(),
            ks = ss.size ?? ts - Cs;
          this.writer.seek(Cs), this.writeBoxHeader(ss, ks), this.writer.seek(ts)
        }
      }
      writeBoxHeader(ss, Cs) {
        this.writeU32(ss.largeSize ? 1 : Cs), this.writeAscii(ss.type), ss.largeSize && this.writeU64(Cs)
      }
      measureBoxHeader(ss) {
        return 8 + (ss.largeSize ? 8 : 0)
      }
      patchBox(ss) {
        const Cs = this.offsets.get(ss);
        (0, Os.I)(void 0 !== Cs);
        const ts = this.writer.getPos();
        this.writer.seek(Cs), this.writeBox(ss), this.writer.seek(ts)
      }
      measureBox(ss) {
        if (ss.contents && !ss.children) {
          return this.measureBoxHeader(ss) + ss.contents.byteLength
        } {
          let Cs = this.measureBoxHeader(ss);
          if (ss.contents && (Cs += ss.contents.byteLength), ss.children)
            for (const ts of ss.children) ts && (Cs += this.measureBox(ts));
          return Cs
        }
      }
    }
    const As = new Uint8Array(8),
      Ss = new DataView(As.buffer),
      us = ss => [(ss % 256 + 256) % 256],
      ns = ss => (Ss.setUint16(0, ss, !1), [As[0], As[1]]),
      vs = ss => (Ss.setInt16(0, ss, !1), [As[0], As[1]]),
      ls = ss => (Ss.setUint32(0, ss, !1), [As[1], As[2], As[3]]),
      Vs = ss => (Ss.setUint32(0, ss, !1), [As[0], As[1], As[2], As[3]]),
      Gs = ss => (Ss.setInt32(0, ss, !1), [As[0], As[1], As[2], As[3]]),
      as = ss => (Ss.setUint32(0, Math.floor(ss / 2 ** 32), !1), Ss.setUint32(4, ss, !1), [As[0], As[1], As[2], As[3], As[4], As[5], As[6], As[7]]),
      Fs = ss => (Ss.setInt32(0, Math.floor(ss / 2 ** 32), !1), Ss.setUint32(4, ss, !1), [As[0], As[1], As[2], As[3], As[4], As[5], As[6], As[7]]),
      Bs = ss => (Ss.setInt16(0, 256 * ss, !1), [As[0], As[1]]),
      bs = ss => (Ss.setInt32(0, 65536 * ss, !1), [As[0], As[1], As[2], As[3]]),
      cs = ss => (Ss.setInt32(0, 2 ** 30 * ss, !1), [As[0], As[1], As[2], As[3]]),
      Ks = (ss, Cs) => {
        const ts = [];
        let ks = ss;
        do {
          let ss = 127 & ks;
          ks >>= 7, ts.length > 0 && (ss |= 128), ts.push(ss), void 0 !== Cs && Cs--
        } while (ks > 0 || Cs);
        return ts.reverse()
      },
      Rs = function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ts = Array(ss.length).fill(null).map(((Cs, ts) => ss.charCodeAt(ts)));
        return Cs && ts.push(0), ts
      },
      Ls = ss => [bs(ss[0]), bs(ss[1]), cs(ss[2]), bs(ss[3]), bs(ss[4]), cs(ss[5]), bs(ss[6]), bs(ss[7]), cs(ss[8])],
      gs = (ss, Cs, ts) => ({
        type: ss,
        contents: Cs && new Uint8Array(Cs.flat(10)),
        children: ts
      }),
      Us = (ss, Cs, ts, ks, os) => gs(ss, [us(Cs), ls(ts), ks ?? []], os),
      ys = () => gs("styp", [Rs("iso5"), Vs(0), Rs("iso5"), Rs("iso6"), Rs("mp41"), Rs("cmfc"), Rs("dash")]),
      Ws = (ss, Cs) => {
        const ts = Math.max(0, ss.minWrittenTimestamp);
        let ks = Math.max(0, ss.maxWrittenEndTimestamp - ts);
        return Number.isFinite(ks) || (ks = 0), Us("sidx", 1, 0, [Vs(1), Vs(Dt), as(ft(ts, Dt)), as(0), ns(0), ns(1), Vs(2147483647 & Cs), Vs(ft(ks, Dt)), Vs(0)])
      },
      is = ss => ({
        type: "mdat",
        largeSize: ss
      }),
      rs = ss => gs("moov", void 0, [Zs(ss.creationTime, ss.trackDatas), ...ss.trackDatas.map((Cs => Qs(Cs, ss.creationTime))), ss.isFragmented ? cC(ss.trackDatas) : null, YC(ss)]),
      Zs = (ss, Cs) => {
        const ts = Math.max(0, ...Cs.map((ss => Math.max(0, ft(Ht(ss), Dt) + ft(ss.startTimestampOffset ?? 0, Dt))))),
          ks = Math.max(0, ...Cs.map((ss => ss.track.id))) + 1,
          os = !(0, Os.$b)(ss) || !(0, Os.$b)(ts),
          Es = os ? as : Vs;
        return Us("mvhd", +os, 0, [Es(ss), Es(ss), Vs(Dt), Es(ts), bs(1), Bs(1), Array(10).fill(0), Ls(Os.k), Array(24).fill(0), Vs(ks)])
      },
      Qs = (ss, Cs) => {
        const ts = qt(ss),
          ks = null !== ss.startTimestampOffset && 0 !== ss.startTimestampOffset;
        return gs("trak", void 0, [Is(ss, Cs), ks ? Ys(ss) : null, ds(ss, Cs), void 0 !== ts.name ? gs("udta", void 0, [gs("name", [...Os.kd.encode(ts.name)])]) : null])
      },
      Is = (ss, Cs) => {
        const ts = Math.max(0, ft(Ht(ss), Dt) + ft(ss.startTimestampOffset ?? 0, Dt)),
          ks = !(0, Os.$b)(Cs) || !(0, Os.$b)(ts),
          os = ks ? as : Vs;
        let Es;
        if ("video" === ss.type && ss.track.metadata.transformationMatrix) Es = ss.track.metadata.transformationMatrix;
        else if ("video" === ss.type) {
          const {
            rotation: Cs,
            flip: ts
          } = ss.track.metadata, ks = (0, Os.uc)((0, Os.Nc)(Cs ?? 0), (0, Os.Xc)(ts ? -1 : 1, 1));
          Es = (0, Os.S)(ks, ss.info.width, ss.info.height)
        } else Es = Os.k;
        let Ps = 2;
        !1 !== ss.track.metadata.disposition?.default && (Ps |= 1);
        const zs = "video" === ss.type ? 0 : "audio" === ss.type ? 1 : "subtitle" === ss.type ? 2 : (0, Os.F)(ss);
        return Us("tkhd", +ks, Ps, [os(Cs), os(Cs), Vs(ss.track.id), Vs(0), os(ts), Array(8).fill(0), ns(0), ns(zs), Bs("audio" === ss.type ? 1 : 0), ns(0), Ls(Es), bs("video" === ss.type ? ss.info.width : 0), bs("video" === ss.type ? ss.info.height : 0)])
      },
      Ys = ss => {
        const Cs = ss.startTimestampOffset;
        if ((0, Os.I)(null !== Cs), Cs > 0) {
          const ts = ft(Cs, Dt),
            ks = ft(Ht(ss), Dt),
            os = !(0, Os.$b)(ts) || !(0, Os.$b)(ks),
            Es = os ? as : Vs,
            Ps = os ? Fs : Gs;
          return gs("edts", void 0, [Us("elst", os ? 1 : 0, 0, [Vs(2), Es(ts), Ps(-1), bs(1), Es(ks), Ps(0), bs(1)])])
        } {
          const ts = ft(-Cs, ss.timescale),
            ks = Math.max(0, ft(Ht(ss), Dt) + ft(Cs, Dt)),
            os = !(0, Os.Rb)(ts) || !(0, Os.$b)(ks),
            Es = os ? as : Vs,
            Ps = os ? Fs : Gs;
          return gs("edts", void 0, [Us("elst", os ? 1 : 0, 0, [Vs(1), Es(ks), Ps(ts), bs(1)])])
        }
      },
      ds = (ss, Cs) => gs("mdia", void 0, [es(ss, Cs), sC(!0, Ns[ss.type], ms[ss.type]), CC(ss)]),
      es = (ss, Cs) => {
        const ts = ft(Ht(ss), ss.timescale),
          ks = !(0, Os.$b)(Cs) || !(0, Os.$b)(ts),
          os = ks ? as : Vs;
        return Us("mdhd", +ks, 0, [os(Cs), os(Cs), Vs(ss.timescale), os(ts), ns(zt(ss.track.metadata.languageCode ?? Os.x)), ns(0)])
      },
      Ns = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      ms = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      sC = function(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return Us("hdlr", 0, 0, [ss ? Rs("mhlr") : Vs(0), Rs(Cs), Rs(ks), Vs(0), Vs(0), Rs(ts, !0)])
      },
      CC = ss => gs("minf", void 0, [tC[ss.type](), kC(), PC(ss)]),
      tC = {
        video: () => Us("vmhd", 0, 1, [ns(0), ns(0), ns(0), ns(0)]),
        audio: () => Us("smhd", 0, 0, [ns(0), ns(0)]),
        subtitle: () => Us("nmhd", 0, 0)
      },
      kC = () => gs("dinf", void 0, [oC()]),
      oC = () => Us("dref", 0, 0, [Vs(1)], [EC()]),
      EC = () => Us("url ", 0, 1),
      PC = ss => {
        const Cs = ss.compositionTimeOffsetTable.length > 1 || ss.compositionTimeOffsetTable.some((ss => 0 !== ss.sampleCompositionTimeOffset));
        return gs("stbl", void 0, [OC(ss), lC(ss), Cs ? BC(ss) : null, Cs ? bC(ss) : null, GC(ss), aC(ss), FC(ss), VC(ss)])
      },
      OC = ss => {
        let Cs;
        if ("video" === ss.type) Cs = zC(tt(ss.track.source._codec, ss.info.decoderConfig.codec), ss);
        else if ("audio" === ss.type) {
          const ts = ot(ss.track.source._codec, ss.info.decoderConfig.codec, ss.muxer.isQuickTime);
          (0, Os.I)(ts), Cs = qC(ts, ss)
        } else "subtitle" === ss.type && (Cs = vC(Pt[ss.track.source._codec], ss));
        return (0, Os.I)(Cs), Us("stsd", 0, 0, [Vs(1)], [Cs])
      },
      zC = (ss, Cs) => gs(ss, [Array(6).fill(0), ns(1), ns(0), ns(0), Array(12).fill(0), ns(Cs.info.width), ns(Cs.info.height), Vs(4718592), Vs(4718592), Vs(0), ns(1), us(ws.c.length), Rs(ws.c), Array(31 - ws.c.length).fill(0), ns(Cs.info.hasAlphaChannel ? 32 : 24), vs(65535)], [kt[Cs.track.source._codec]?.(Cs) ?? null, pC(Cs), (0, Os.bb)(Cs.info.decoderConfig.colorSpace) ? null : xC(Cs), hC(Cs)]),
      hC = ss => 0 === ss.avgBitrate && 0 === ss.maxBitrate ? null : gs("btrt", [Vs(0), Vs(ss.maxBitrate), Vs(ss.avgBitrate)]),
      pC = ss => ss.info.pixelAspectRatio.num === ss.info.pixelAspectRatio.den ? null : gs("pasp", [Vs(ss.info.pixelAspectRatio.num), Vs(ss.info.pixelAspectRatio.den)]),
      xC = ss => {
        const Cs = ss.info.decoderConfig.colorSpace;
        return gs("colr", [Rs(ss.muxer.isQuickTime ? "nclc" : "nclx"), ns(null != Cs?.primaries ? Os.f[Cs.primaries] : 2), ns(null != Cs?.transfer ? Os.u[Cs.transfer] : 2), ns(null != Cs?.matrix ? Os.l[Cs.matrix] : 2), ss.muxer.isQuickTime ? [] : us((Cs?.fullRange ? 1 : 0) << 7)])
      },
      DC = ss => {
        if (!ss.info.decoderConfig) return null;
        const Cs = ss.info.decoderConfig,
          ts = Cs.codec.split("."),
          ks = Number(ts[1]),
          os = Number(ts[2]),
          Es = (Number(ts[3]) << 4) + ((ts[4] ? Number(ts[4]) : 1) << 1) + (ts[8] ? Number(ts[8]) : Number(Cs.colorSpace?.fullRange ?? 0)),
          Ps = ts[5] ? Number(ts[5]) : Cs.colorSpace?.primaries ? Os.f[Cs.colorSpace.primaries] : 1,
          zs = ts[6] ? Number(ts[6]) : Cs.colorSpace?.transfer ? Os.u[Cs.colorSpace.transfer] : 1,
          hs = ts[7] ? Number(ts[7]) : Cs.colorSpace?.matrix ? Os.l[Cs.colorSpace.matrix] : 1;
        return Us("vpcC", 1, 0, [us(ks), us(os), us(Es), us(Ps), us(zs), us(hs), ns(0)])
      },
      qC = (ss, Cs) => {
        let ts, ks = 0,
          Es = 16;
        const Ps = os.i.includes(Cs.track.source._codec);
        if (Ps) {
          const ss = Cs.track.source._codec,
            {
              sampleSize: ts
            } = (0, os.O)(ss);
          Es = 8 * ts, Es > 16 && (ks = 1)
        }
        if (Cs.muxer.isQuickTime && (ks = 1), 0 === ks) ts = [Array(6).fill(0), ns(1), ns(ks), ns(0), Vs(0), ns(Cs.info.numberOfChannels), ns(Es), ns(0), ns(0), ns(Cs.info.sampleRate < 65536 ? Cs.info.sampleRate : 0), ns(0)];
        else {
          const ss = Ps ? 0 : -2;
          ts = [Array(6).fill(0), ns(1), ns(ks), ns(0), Vs(0), ns(Cs.info.numberOfChannels), ns(Math.min(Es, 16)), vs(ss), ns(0), ns(Cs.info.sampleRate < 65536 ? Cs.info.sampleRate : 0), ns(0), Ps ? [Vs(1), Vs(Es / 8), Vs(Cs.info.numberOfChannels * Es / 8)] : [Vs(0), Vs(0), Vs(0)], Vs(2)]
        }
        return gs(ss, ts, [Et(Cs.track.source._codec, Cs.muxer.isQuickTime)?.(Cs) ?? null, hC(Cs)])
      },
      fC = ss => {
        let Cs;
        switch (ss.track.source._codec) {
          case "aac":
            Cs = 64;
            break;
          case "mp3":
            Cs = 107;
            break;
          case "vorbis":
            Cs = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${ss.track.source._codec}`)
        }
        let ts = [...us(Cs), ...us(21), ...ls(0), ...Vs(ss.maxBitrate), ...Vs(ss.avgBitrate)];
        if (ss.info.decoderConfig.description) {
          const Cs = (0, Os.sd)(ss.info.decoderConfig.description);
          ts = [...ts, ...us(5), ...Ks(Cs.byteLength), ...Cs]
        }
        return ts = [...ns(1), ...us(0), ...us(4), ...Ks(ts.length), ...ts, ...us(6), ...us(1), ...us(2)], ts = [...us(3), ...Ks(ts.length), ...ts], Us("esds", 0, 0, ts)
      },
      HC = ss => gs("wave", void 0, [TC(ss), MC(ss), gs("\0\0\0\0")]),
      TC = ss => gs("frma", [Rs(ot(ss.track.source._codec, ss.info.decoderConfig.codec, ss.muxer.isQuickTime))]),
      MC = ss => {
        const {
          littleEndian: Cs
        } = (0, os.O)(ss.track.source._codec);
        return gs("enda", [ns(+Cs)])
      },
      wC = ss => {
        let Cs = ss.info.numberOfChannels,
          ts = 3840,
          ks = ss.info.sampleRate,
          os = 0,
          Es = 0,
          Ps = new Uint8Array(0);
        const zs = ss.info.decoderConfig?.description;
        if (zs) {
          (0, Os.I)(zs.byteLength >= 18);
          const ss = (0, Os.sd)(zs),
            hs = (0, Hs.jb)(ss);
          Cs = hs.outputChannelCount, ts = hs.preSkip, ks = hs.inputSampleRate, os = hs.outputGain, Es = hs.channelMappingFamily, hs.channelMappingTable && (Ps = hs.channelMappingTable)
        }
        return gs("dOps", [us(0), us(Cs), ns(ts), Vs(ks), vs(os), us(Es), ...Ps])
      },
      XC = ss => {
        const Cs = ss.info.decoderConfig?.description;
        (0, Os.I)(Cs);
        const ts = (0, Os.sd)(Cs);
        return Us("dfLa", 0, 0, [...ts.subarray(4)])
      },
      AC = ss => {
        const {
          littleEndian: Cs,
          sampleSize: ts
        } = (0, os.O)(ss.track.source._codec);
        return Us("pcmC", 0, 0, [us(+Cs), us(8 * ts)])
      },
      SC = ss => {
        (0, Os.I)(ss.info.primingPacket);
        const Cs = (0, Hs.X)(ss.info.primingPacket.data);
        if (!Cs) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const ts = new Uint8Array(3),
          ks = new Ts.d(ts);
        return ks.writeBits(2, Cs.fscod), ks.writeBits(5, Cs.bsid), ks.writeBits(3, Cs.bsmod), ks.writeBits(3, Cs.acmod), ks.writeBits(1, Cs.lfeon), ks.writeBits(5, Cs.bitRateCode), ks.writeBits(5, 0), gs("dac3", [...ts])
      },
      uC = ss => {
        (0, Os.I)(ss.info.primingPacket);
        const Cs = (0, Hs.bb)(ss.info.primingPacket.data);
        if (!Cs) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let ts = 16;
        for (const Ps of Cs.substreams) ts += 23, Ps.numDepSub > 0 ? ts += 9 : ts += 1;
        const ks = Math.ceil(ts / 8),
          os = new Uint8Array(ks),
          Es = new Ts.d(os);
        Es.writeBits(13, Cs.dataRate), Es.writeBits(3, Cs.substreams.length - 1);
        for (const Ps of Cs.substreams) Es.writeBits(2, Ps.fscod), Es.writeBits(5, Ps.bsid), Es.writeBits(1, 0), Es.writeBits(1, 0), Es.writeBits(3, Ps.bsmod), Es.writeBits(3, Ps.acmod), Es.writeBits(1, Ps.lfeon), Es.writeBits(3, 0), Es.writeBits(4, Ps.numDepSub), Ps.numDepSub > 0 ? Es.writeBits(9, Ps.chanLoc) : Es.writeBits(1, 0);
        return gs("dec3", [...os])
      },
      nC = ss => {
        (0, Os.I)(ss.info.primingPacket);
        const Cs = (0, Hs.Z)(ss.info.primingPacket.data);
        if (!Cs) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return gs("ddts", [...(0, Hs.s)(Cs)])
      },
      vC = (ss, Cs) => gs(ss, [Array(6).fill(0), ns(1)], [Ot[Cs.track.source._codec](Cs), hC(Cs)]),
      lC = ss => Us("stts", 0, 0, [Vs(ss.timeToSampleTable.length), ss.timeToSampleTable.map((ss => [Vs(ss.sampleCount), Vs(ss.sampleDelta)]))]),
      VC = ss => {
        if (ss.samples.every((ss => "key" === ss.type))) return null;
        const Cs = [...ss.samples.entries()].filter((ss => {
          let [, Cs] = ss;
          return "key" === Cs.type
        }));
        return Us("stss", 0, 0, [Vs(Cs.length), Cs.map((ss => {
          let [Cs] = ss;
          return Vs(Cs + 1)
        }))])
      },
      GC = ss => Us("stsc", 0, 0, [Vs(ss.compactlyCodedChunkTable.length), ss.compactlyCodedChunkTable.map((ss => [Vs(ss.firstChunk), Vs(ss.samplesPerChunk), Vs(1)]))]),
      aC = ss => {
        if ("audio" === ss.type && ss.info.requiresPcmTransformation) {
          const {
            sampleSize: Cs
          } = (0, os.O)(ss.track.source._codec);
          return Us("stsz", 0, 0, [Vs(Cs * ss.info.numberOfChannels), Vs(ss.samples.reduce(((Cs, ts) => Cs + ft(ts.duration, ss.timescale)), 0))])
        }
        return Us("stsz", 0, 0, [Vs(0), Vs(ss.samples.length), ss.samples.map((ss => Vs(ss.size)))])
      },
      FC = ss => ss.finalizedChunks.length > 0 && (0, Os.kc)(ss.finalizedChunks).offset >= 2 ** 32 ? Us("co64", 0, 0, [Vs(ss.finalizedChunks.length), ss.finalizedChunks.map((ss => as(ss.offset)))]) : Us("stco", 0, 0, [Vs(ss.finalizedChunks.length), ss.finalizedChunks.map((ss => Vs(ss.offset)))]),
      BC = ss => Us("ctts", 1, 0, [Vs(ss.compositionTimeOffsetTable.length), ss.compositionTimeOffsetTable.map((ss => [Vs(ss.sampleCount), Gs(ss.sampleCompositionTimeOffset)]))]),
      bC = ss => {
        let Cs = 1 / 0,
          ts = -1 / 0,
          ks = 1 / 0,
          os = -1 / 0;
        (0, Os.I)(ss.compositionTimeOffsetTable.length > 0), (0, Os.I)(ss.samples.length > 0);
        for (let Ps = 0; Ps < ss.compositionTimeOffsetTable.length; Ps++) {
          const ks = ss.compositionTimeOffsetTable[Ps];
          Cs = Math.min(Cs, ks.sampleCompositionTimeOffset), ts = Math.max(ts, ks.sampleCompositionTimeOffset)
        }
        for (let Ps = 0; Ps < ss.samples.length; Ps++) {
          const Cs = ss.samples[Ps];
          ks = Math.min(ks, ft(Cs.timestamp, ss.timescale)), os = Math.max(os, ft(Cs.timestamp + Cs.duration, ss.timescale))
        }
        const Es = Math.max(-Cs, 0);
        return os >= 2 ** 31 ? null : Us("cslg", 0, 0, [Gs(Es), Gs(Cs), Gs(ts), Gs(ks), Gs(os)])
      },
      cC = ss => gs("mvex", void 0, ss.map(KC)),
      KC = ss => Us("trex", 0, 0, [Vs(ss.track.id), Vs(1), Vs(0), Vs(0), Vs(0)]),
      RC = (ss, Cs) => gs("moof", void 0, [LC(ss), ...Cs.map(UC)]),
      LC = ss => Us("mfhd", 0, 0, [Vs(ss)]),
      gC = ss => {
        let Cs = 0,
          ts = 0;
        const ks = "delta" === ss.type;
        return ts |= +ks, Cs |= ks ? 1 : 2, Cs << 24 | ts << 16
      },
      UC = ss => gs("traf", void 0, [yC(ss), WC(ss), iC(ss)]),
      yC = ss => {
        (0, Os.I)(ss.currentChunk);
        let Cs = 0;
        Cs |= 8, Cs |= 16, Cs |= 32, Cs |= 131072;
        const ts = ss.currentChunk.samples[1] ?? ss.currentChunk.samples[0],
          ks = {
            duration: ts.timescaleUnitsToNextSample,
            size: ts.size,
            flags: gC(ts)
          };
        return Us("tfhd", 0, 131128, [Vs(ss.track.id), Vs(ks.duration), Vs(ks.size), Vs(ks.flags)])
      },
      WC = ss => ((0, Os.I)(ss.currentChunk), Us("tfdt", 1, 0, [as(ft(ss.currentChunk.startTimestamp, ss.timescale))])),
      iC = ss => {
        (0, Os.I)(ss.currentChunk);
        const Cs = ss.currentChunk.samples.map((ss => ss.timescaleUnitsToNextSample)),
          ts = ss.currentChunk.samples.map((ss => ss.size)),
          ks = ss.currentChunk.samples.map(gC),
          os = ss.currentChunk.samples.map((Cs => ft(Cs.timestamp - Cs.decodeTimestamp, ss.timescale))),
          Es = new Set(Cs),
          Ps = new Set(ts),
          zs = new Set(ks),
          hs = new Set(os),
          ps = 2 === zs.size && ks[0] !== ks[1],
          xs = Es.size > 1,
          Ds = Ps.size > 1,
          qs = !ps && zs.size > 1,
          fs = hs.size > 1 || [...hs].some((ss => 0 !== ss));
        let Hs = 0;
        return Hs |= 1, Hs |= 4 * +ps, Hs |= 256 * +xs, Hs |= 512 * +Ds, Hs |= 1024 * +qs, Hs |= 2048 * +fs, Us("trun", 1, Hs, [Vs(ss.currentChunk.samples.length), Vs(ss.currentChunk.offset - ss.currentChunk.moofOffset || 0), ps ? Vs(ks[0]) : [], ss.currentChunk.samples.map(((ss, Es) => [xs ? Vs(Cs[Es]) : [], Ds ? Vs(ts[Es]) : [], qs ? Vs(ks[Es]) : [], fs ? Gs(os[Es]) : []]))])
      },
      rC = ss => Us("tfra", 1, 0, [Vs(ss.track.id), Vs(63), Vs(ss.finalizedChunks.length), ss.finalizedChunks.map((Cs => [as(ft(Cs.samples[0].timestamp, ss.timescale)), as(Cs.moofOffset), Vs(Cs.trafIndex + 1), Vs(1), Vs(1)]))]),
      ZC = () => Us("mfro", 0, 0, [Vs(0)]),
      QC = () => gs("vtte"),
      JC = (ss, Cs, ts, ks, os) => gs("vttc", void 0, [null !== os ? gs("vsid", [Gs(os)]) : null, null !== ts ? gs("iden", [...Os.kd.encode(ts)]) : null, null !== Cs ? gs("ctim", [...Os.kd.encode((0, Ms.e)(Cs))]) : null, null !== ks ? gs("sttg", [...Os.kd.encode(ks)]) : null, gs("payl", [...Os.kd.encode(ss)])]),
      IC = ss => gs("vtta", [...Os.kd.encode(ss)]),
      YC = ss => {
        const Cs = [],
          ts = ss.format._options.metadataFormat ?? "auto",
          ks = ss.output._metadataTags;
        if ("mdir" === ts || "auto" === ts && !ss.isQuickTime) {
          const ss = jC(ks);
          ss && Cs.push(ss)
        } else if ("mdta" === ts) {
          const ss = st(ks);
          ss && Cs.push(ss)
        } else("udta" === ts || "auto" === ts && ss.isQuickTime) && dC(Cs, ss.output._metadataTags);
        return 0 === Cs.length ? null : gs("udta", void 0, Cs)
      },
      dC = (ss, Cs) => {
        for (const {
            key: ts,
            value: ks
          }
          of(0, Os.gc)(Cs)) switch (ts) {
          case "title":
            ss.push(eC("\xa9nam", ks));
            break;
          case "description":
            ss.push(eC("\xa9des", ks));
            break;
          case "artist":
            ss.push(eC("\xa9ART", ks));
            break;
          case "album":
            ss.push(eC("\xa9alb", ks));
            break;
          case "albumArtist":
            ss.push(eC("albr", ks));
            break;
          case "genre":
            ss.push(eC("\xa9gen", ks));
            break;
          case "date":
            ss.push(eC("\xa9day", ks.toISOString().slice(0, 10)));
            break;
          case "comment":
            ss.push(eC("\xa9cmt", ks));
            break;
          case "lyrics":
            ss.push(eC("\xa9lyr", ks));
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
            (0, Os.F)(ts)
        }
        if (Cs.raw)
          for (const ts in Cs.raw) {
            const ks = Cs.raw[ts];
            null == ks || 4 !== ts.length || ss.some((ss => ss.type === ts)) || ("string" === typeof ks ? ss.push(eC(ts, ks)) : ks instanceof Uint8Array && ss.push(gs(ts, Array.from(ks))))
          }
      },
      eC = (ss, Cs) => {
        const ts = Os.kd.encode(Cs);
        return gs(ss, [ns(ts.length), ns(zt("und")), Array.from(ts)])
      },
      NC = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      mC = (ss, Cs) => {
        const ts = [];
        for (const {
            key: ks,
            value: os
          }
          of(0, Os.gc)(ss)) switch (ks) {
          case "title":
            ts.push({
              key: Cs ? "title" : "\xa9nam",
              value: Ct(os)
            });
            break;
          case "description":
            ts.push({
              key: Cs ? "description" : "\xa9des",
              value: Ct(os)
            });
            break;
          case "artist":
            ts.push({
              key: Cs ? "artist" : "\xa9ART",
              value: Ct(os)
            });
            break;
          case "album":
            ts.push({
              key: Cs ? "album" : "\xa9alb",
              value: Ct(os)
            });
            break;
          case "albumArtist":
            ts.push({
              key: Cs ? "album_artist" : "aART",
              value: Ct(os)
            });
            break;
          case "comment":
            ts.push({
              key: Cs ? "comment" : "\xa9cmt",
              value: Ct(os)
            });
            break;
          case "genre":
            ts.push({
              key: Cs ? "genre" : "\xa9gen",
              value: Ct(os)
            });
            break;
          case "beatsPerMinute":
            Cs || ts.push({
              key: "tmpo",
              value: gs("data", [Vs(21), Vs(0), ns(os)])
            });
            break;
          case "lyrics":
            ts.push({
              key: Cs ? "lyrics" : "\xa9lyr",
              value: Ct(os)
            });
            break;
          case "date":
            ts.push({
              key: Cs ? "date" : "\xa9day",
              value: Ct(os.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const ss of os) "coverFront" === ss.kind && ts.push({
              key: "covr",
              value: gs("data", [Vs(NC[ss.mimeType] ?? 0), Vs(0), Array.from(ss.data)])
            });
            break;
          case "trackNumber":
            if (Cs) {
              const Cs = void 0 !== ss.tracksTotal ? `${os}/${ss.tracksTotal}` : os.toString();
              ts.push({
                key: "track",
                value: Ct(Cs)
              })
            } else ts.push({
              key: "trkn",
              value: gs("data", [Vs(0), Vs(0), ns(0), ns(os), ns(ss.tracksTotal ?? 0), ns(0)])
            });
            break;
          case "discNumber":
            Cs || ts.push({
              key: "disc",
              value: gs("data", [Vs(0), Vs(0), ns(0), ns(os), ns(ss.discsTotal ?? 0), ns(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, Os.F)(ks)
        }
        if (ss.raw)
          for (const ks in ss.raw) {
            const os = ss.raw[ks];
            null == os || !Cs && 4 !== ks.length || ts.some((ss => ss.key === ks)) || ("string" === typeof os ? ts.push({
              key: ks,
              value: Ct(os)
            }) : os instanceof Uint8Array ? ts.push({
              key: ks,
              value: gs("data", [Vs(0), Vs(0), Array.from(os)])
            }) : os instanceof qs.f && ts.push({
              key: ks,
              value: gs("data", [Vs(NC[os.mimeType] ?? 0), Vs(0), Array.from(os.data)])
            }))
          }
        return ts
      },
      jC = ss => {
        const Cs = mC(ss, !1);
        return 0 === Cs.length ? null : Us("meta", 0, 0, void 0, [sC(!1, "mdir", "", "appl"), gs("ilst", void 0, Cs.map((ss => gs(ss.key, void 0, [ss.value]))))])
      },
      st = ss => {
        const Cs = mC(ss, !0);
        return 0 === Cs.length ? null : gs("meta", void 0, [sC(!1, "mdta", ""), Us("keys", 0, 0, [Vs(Cs.length)], Cs.map((ss => gs("mdta", [...Os.kd.encode(ss.key)])))), gs("ilst", void 0, Cs.map(((ss, Cs) => {
          const ts = String.fromCharCode(...Vs(Cs + 1));
          return gs(ts, void 0, [ss.value])
        })))])
      },
      Ct = ss => gs("data", [Vs(1), Vs(0), ...Os.kd.encode(ss)]),
      tt = (ss, Cs) => {
        switch (ss) {
          case "avc":
            return Cs.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return Cs
        }
      },
      kt = {
        avc: ss => ss.info.decoderConfig && gs("avcC", [...(0, Os.sd)(ss.info.decoderConfig.description)]),
        hevc: ss => ss.info.decoderConfig && gs("hvcC", [...(0, Os.sd)(ss.info.decoderConfig.description)]),
        vp8: DC,
        vp9: DC,
        av1: ss => gs("av1C", (0, os.B)(ss.info.decoderConfig.codec)),
        prores: null
      },
      ot = (ss, Cs, ts) => {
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
            return Cs
        }
        if (ts) switch (ss) {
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
      Et = (ss, Cs) => {
        switch (ss) {
          case "aac":
          case "mp3":
          case "vorbis":
            return fC;
          case "opus":
            return wC;
          case "flac":
            return XC;
          case "ac3":
            return SC;
          case "eac3":
            return uC;
          case "dts":
            return nC
        }
        if (Cs) switch (ss) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return HC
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
            return AC
        }
        return null
      },
      Pt = {
        webvtt: "wvtt"
      },
      Ot = {
        webvtt: ss => gs("vttC", [...Os.kd.encode(ss.info.config.description)])
      },
      zt = ss => {
        (0, Os.I)(3 === ss.length);
        let Cs = 0;
        for (let ts = 0; ts < 3; ts++) Cs <<= 5, Cs += ss.charCodeAt(ts) - 96;
        return Cs
      };
    var ht = ts(43210),
      pt = ts(43213);
    const xt = ss => {
        const Cs = ss.filePos,
          ts = ps(ss, 9),
          ks = new Ts.d(ts);
        if (4095 !== ks.readBits(12)) return null;
        ks.skipBits(1);
        if (0 !== ks.readBits(2)) return null;
        const os = ks.readBits(1),
          Es = ks.readBits(2) + 1,
          Ps = ks.readBits(4);
        if (15 === Ps) return null;
        ks.skipBits(1);
        const Os = ks.readBits(3);
        if (0 === Os) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        ks.skipBits(1), ks.skipBits(1), ks.skipBits(1), ks.skipBits(1);
        const zs = ks.readBits(13);
        ks.skipBits(11);
        const hs = ks.readBits(2) + 1;
        if (1 !== hs) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let xs = null;
        return 1 === os ? ss.filePos -= 2 : xs = ks.readBits(16), {
          objectType: Es,
          samplingFrequencyIndex: Ps,
          channelConfiguration: Os,
          frameLength: zs,
          numberOfAacFrames: hs,
          crcCheck: xs,
          startPos: Cs
        }
      },
      Dt = 57600,
      qt = ss => {
        const Cs = {},
          ts = ss.track;
        return void 0 !== ts.metadata.name && (Cs.name = ts.metadata.name), Cs
      },
      ft = function(ss, Cs) {
        const ts = ss * Cs;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(ts) : ts
      },
      Ht = ss => {
        if (0 === ss.samples.length) return 0;
        let Cs = 1 / 0,
          ts = -1 / 0;
        for (let ks = 0; ks < ss.samples.length; ks++) {
          const os = ss.samples[ks];
          os.timestamp < Cs && (Cs = os.timestamp), os.timestamp + os.duration > ts && (ts = os.timestamp + os.duration)
        }
        return Cs === 1 / 0 ? 0 : ts - Cs
      };
    class Tt extends fs {
      constructor(ss, Cs) {
        super(ss), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new pt.e, this.auxWriter = new ht.d(this.auxTarget, !1), this.auxBoxWriter = new Xs(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, Os.Fc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = Cs, this.formatOptions = {
          ...Cs._options
        }, this.isQuickTime = Cs instanceof Wt, this.isCmaf = Cs instanceof yt, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (Cs instanceof yt ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const ss = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((ss => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : ss instanceof pt.e)), this.boxWriter = new Xs(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof pt.e && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const ss = await this.output._getInitTarget(),
            Cs = new ht.d(ss, !0);
          Cs.start(), this.initWriter = Cs, this.initBoxWriter = new Xs(Cs)
        }
        const Cs = this.output.tracks.some((ss => ss.isVideoTrack() && "avc" === ss.source._codec));
        {
          const ss = this.initBoxWriter ?? this.boxWriter;
          if ((0, Os.I)(ss), this.formatOptions.onFtyp && ss.writer.startTrackingWrites(), ss.writeBox((ss => {
              const Cs = 512;
              return ss.isQuickTime ? gs("ftyp", [Rs("qt  "), Vs(Cs), Rs("qt  ")]) : ss.fragmented ? ss.cmaf ? gs("ftyp", [Rs("iso5"), Vs(Cs), Rs("iso5"), Rs("iso6"), Rs("mp41"), Rs("cmfc"), Rs("dash")]) : gs("ftyp", [Rs("iso5"), Vs(Cs), Rs("iso5"), Rs("iso6"), Rs("mp41")]) : gs("ftyp", [Rs("isom"), Vs(Cs), Rs("isom"), ss.holdsAvc ? Rs("avc1") : [], Rs("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: Cs,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: Cs,
              start: ts
            } = ss.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(Cs, ts)
          }
          this.ftypSize = ss.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const ts of this.output.tracks)
            if (void 0 === ts.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, Os.I)(this.writer), (0, Os.I)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = is(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const ts of this.output.tracks) ts.isVideoTrack() && ts.metadata.decoderConfig ? this.getVideoTrackData(ts, ts.metadata.primingPacket ?? null, {
          decoderConfig: ts.metadata.decoderConfig
        }) : ts.isAudioTrack() && ts.metadata.decoderConfig && this.getAudioTrackData(ts, ts.metadata.primingPacket ?? null, {
          decoderConfig: ts.metadata.decoderConfig
        });
        ss()
      }
      allTracksAreKnown() {
        for (const ss of this.output.tracks)
          if (!ss.source._closed && !this.trackDatas.some((Cs => Cs.track === ss))) return !1;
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
          let Cs = (ss.hasVideo ? "video/" : ss.hasAudio ? "audio/" : "application/") + (ss.isQuickTime ? "quicktime" : "mp4");
          ss.codecStrings.length > 0 && (Cs += `; codecs="${[...new Set(ss.codecStrings)].join(", ")}"`);
          return Cs
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((ss => "video" === ss.type)),
          hasAudio: this.trackDatas.some((ss => "audio" === ss.type)),
          codecStrings: ss
        })
      }
      getVideoTrackData(ss, Cs, ts) {
        const ks = this.trackDatas.find((Cs => Cs.track === ss));
        if (ks) return ks;
        (0, os.Z)(ts, ss.source._codec), (0, Os.I)(ts), (0, Os.I)(ts.decoderConfig);
        const Es = {
          ...ts.decoderConfig
        };
        (0, Os.I)(void 0 !== Es.codedWidth), (0, Os.I)(void 0 !== Es.codedHeight);
        let Ps = !1;
        if ("avc" !== ss.source._codec || Es.description) {
          if ("hevc" === ss.source._codec && !Es.description) {
            if (!Cs) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const ss = (0, Hs.J)(Cs.data);
            if (!ss) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Es.description = (0, Hs.qb)(ss), Ps = !0
          }
        } else {
          if (!Cs) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const ss = (0, Hs.F)(Cs.data);
          if (!ss) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Es.description = (0, Hs.pb)(ss), Ps = !0
        }
        const zs = (0, Os.ib)(1 / (ss.metadata.frameRate ?? Dt), 1e6).den,
          hs = Es.displayAspectWidth,
          ps = Es.displayAspectHeight,
          xs = void 0 === hs || void 0 === ps ? {
            num: 1,
            den: 1
          } : (0, Os.fd)({
            num: hs * Es.codedHeight,
            den: ps * Es.codedWidth
          }),
          Ds = "ap4h" === Es.codec || "ap4x" === Es.codec,
          qs = {
            muxer: this,
            track: ss,
            type: "video",
            info: {
              width: Es.codedWidth,
              height: Es.codedHeight,
              pixelAspectRatio: xs,
              decoderConfig: Es,
              requiresAnnexBTransformation: Ps,
              hasAlphaChannel: Ds
            },
            timescale: zs,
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
        return this.trackDatas.push(qs), this.trackDatas.sort(((ss, Cs) => ss.track.id - Cs.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), qs
      }
      getAudioTrackData(ss, Cs, ts) {
        const Es = this.trackDatas.find((Cs => Cs.track === ss));
        if (Es) return Es;
        (0, os.R)(ts, ss.source._codec), (0, Os.I)(ts), (0, Os.I)(ts.decoderConfig);
        const Ps = {
          ...ts.decoderConfig
        };
        let hs = !1;
        if ("aac" === ss.source._codec && !Ps.description) {
          if (!Cs) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ss = xt(zs.tempFromBytes(Cs.data));
          if (!ss) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const ts = ks.h[ss.samplingFrequencyIndex],
            os = ks.d[ss.channelConfiguration];
          if (void 0 === ts || void 0 === os) throw new Error("Invalid ADTS frame header.");
          Ps.description = (0, ks.l)({
            objectType: ss.objectType,
            outputSampleRate: ts,
            outputNumberOfChannels: os
          }), hs = !0
        }
        if (!Cs) {
          if ("ac3" === ss.source._codec || "eac3" === ss.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === ss.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const ps = {
          muxer: this,
          track: ss,
          type: "audio",
          info: {
            numberOfChannels: ts.decoderConfig.numberOfChannels,
            sampleRate: ts.decoderConfig.sampleRate,
            decoderConfig: Ps,
            requiresPcmTransformation: !this.isFragmented && os.i.includes(ss.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: hs,
            primingPacket: Cs
          },
          timescale: Ps.sampleRate,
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
        return this.trackDatas.push(ps), this.trackDatas.sort(((ss, Cs) => ss.track.id - Cs.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), ps
      }
      getSubtitleTrackData(ss, Cs) {
        const ts = this.trackDatas.find((Cs => Cs.track === ss));
        if (ts) return ts;
        (0, os.V)(Cs), (0, Os.I)(Cs), (0, Os.I)(Cs.config);
        const ks = {
          muxer: this,
          track: ss,
          type: "subtitle",
          info: {
            config: Cs.config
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
        return this.trackDatas.push(ks), this.trackDatas.sort(((ss, Cs) => ss.track.id - Cs.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), ks
      }
      async addEncodedVideoPacket(ss, Cs, ts) {
        const ks = await this.mutex.acquire();
        try {
          const ks = this.getVideoTrackData(ss, Cs, ts);
          let os = Cs.data;
          if (ks.info.requiresAnnexBTransformation) {
            const ss = [...(0, Hs.S)(os)].map((ss => os.subarray(ss.offset, ss.offset + ss.length)));
            if (0 === ss.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            os = (0, Hs.y)(ss, 4)
          }
          this.validateTimestamp(ks.track, Cs.timestamp, "key" === Cs.type);
          const Es = this.createSampleForTrack(ks, os, Cs.timestamp, Cs.duration, Cs.type);
          await this.registerSample(ks, Es)
        } finally {
          ks()
        }
      }
      async addEncodedAudioPacket(ss, Cs, ts) {
        const ks = await this.mutex.acquire();
        try {
          const ks = this.getAudioTrackData(ss, Cs, ts);
          let Es = Cs.data;
          if (ks.info.requiresAdtsStripping) {
            const ss = xt(zs.tempFromBytes(Es));
            if (!ss) throw new Error("Expected ADTS frame, didn't get one.");
            const Cs = null === ss.crcCheck ? 7 : 9;
            Es = Es.subarray(Cs)
          }
          this.validateTimestamp(ks.track, Cs.timestamp, "key" === Cs.type);
          let Ps = Cs.timestamp,
            Os = Cs.duration;
          if (ks.info.requiresPcmTransformation) {
            const ss = (0, os.O)(ks.info.decoderConfig.codec).sampleSize * ks.info.numberOfChannels;
            if (Os = Es.byteLength / ss / ks.info.sampleRate, null !== ks.info.expectedNextPcmPacketTimestamp) {
              const ss = Ps - ks.info.expectedNextPcmPacketTimestamp;
              if (ss < .01) Ps = ks.info.expectedNextPcmPacketTimestamp;
              else {
                const Cs = await this.padWithSilence(ks, ks.info.expectedNextPcmPacketTimestamp, ss);
                Ps = ks.info.expectedNextPcmPacketTimestamp + Cs
              }
            }
            ks.info.expectedNextPcmPacketTimestamp = Ps + Os
          }
          const hs = this.createSampleForTrack(ks, Es, Ps, Os, Cs.type);
          await this.registerSample(ks, hs)
        } finally {
          ks()
        }
      }
      async padWithSilence(ss, Cs, ts) {
        const ks = ft(ts, ss.timescale);
        if (ts = ks / ss.timescale, ks > 0) {
          const {
            sampleSize: Es,
            silentValue: Ps
          } = (0, os.O)(ss.info.decoderConfig.codec), Os = ks * ss.info.numberOfChannels, zs = new Uint8Array(Es * Os).fill(Ps), hs = this.createSampleForTrack(ss, new Uint8Array(zs.buffer), Cs, ts, "key");
          await this.registerSample(ss, hs)
        }
        return ts
      }
      async addSubtitleCue(ss, Cs, ts) {
        const ks = await this.mutex.acquire();
        try {
          const ks = this.getSubtitleTrackData(ss, ts);
          this.validateTimestamp(ks.track, Cs.timestamp, !0), "webvtt" === ss.source._codec && (ks.cueQueue.push(Cs), await this.processWebVTTCues(ks, Cs.timestamp))
        } finally {
          ks()
        }
      }
      async processWebVTTCues(ss, Cs) {
        for (; ss.cueQueue.length > 0;) {
          ss.lastCueEndTimestamp ??= Math.min(0, ss.cueQueue[0].timestamp);
          const ts = new Set([]);
          for (const hs of ss.cueQueue)(0, Os.I)(hs.timestamp <= Cs), (0, Os.I)(ss.lastCueEndTimestamp <= hs.timestamp + hs.duration), ts.add(Math.max(hs.timestamp, ss.lastCueEndTimestamp)), ts.add(hs.timestamp + hs.duration);
          const ks = [...ts].sort(((ss, Cs) => ss - Cs)),
            os = ks[0],
            Es = ks[1] ?? os;
          if (Cs < Es) break;
          if (ss.lastCueEndTimestamp < os) {
            this.auxWriter.seek(0);
            const Cs = QC();
            this.auxBoxWriter.writeBox(Cs);
            const ts = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              ks = this.createSampleForTrack(ss, ts, ss.lastCueEndTimestamp, os - ss.lastCueEndTimestamp, "key");
            await this.registerSample(ss, ks), ss.lastCueEndTimestamp = os
          }
          this.auxWriter.seek(0);
          for (let Cs = 0; Cs < ss.cueQueue.length; Cs++) {
            const ts = ss.cueQueue[Cs];
            if (ts.timestamp >= Es) break;
            Ms.f.lastIndex = 0;
            const ks = Ms.f.test(ts.text),
              Ps = ts.timestamp + ts.duration;
            let Os = ss.cueToSourceId.get(ts);
            if (void 0 === Os && Es < Ps && (Os = ss.nextSourceId++, ss.cueToSourceId.set(ts, Os)), ts.notes) {
              const ss = IC(ts.notes);
              this.auxBoxWriter.writeBox(ss)
            }
            const zs = JC(ts.text, ks ? os : null, ts.identifier ?? null, ts.settings ?? null, Os ?? null);
            this.auxBoxWriter.writeBox(zs), Ps === Es && ss.cueQueue.splice(Cs--, 1)
          }
          const Ps = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            zs = this.createSampleForTrack(ss, Ps, os, Es - os, "key");
          await this.registerSample(ss, zs), ss.lastCueEndTimestamp = Es
        }
      }
      createSampleForTrack(ss, Cs, ts, ks, os) {
        return {
          timestamp: ts,
          decodeTimestamp: ts,
          duration: ks,
          data: Cs,
          size: Cs.byteLength,
          type: os,
          timescaleUnitsToNextSample: ft(ks, ss.timescale)
        }
      }
      processTimestamps(ss, Cs) {
        if (0 === ss.timestampProcessingQueue.length) return;
        if ("audio" === ss.type && ss.info.requiresPcmTransformation) {
          (0, Os.I)(!this.isFragmented), ss.startTimestampOffset ??= ss.timestampProcessingQueue[0].timestamp;
          let Cs = 0;
          for (let ts = 0; ts < ss.timestampProcessingQueue.length; ts++) {
            const ks = ss.timestampProcessingQueue[ts];
            Cs += ft(ks.duration, ss.timescale)
          }
          if (0 === ss.timeToSampleTable.length) ss.timeToSampleTable.push({
            sampleCount: Cs,
            sampleDelta: 1
          });
          else {
            (0, Os.kc)(ss.timeToSampleTable).sampleCount += Cs
          }
          return void(ss.timestampProcessingQueue.length = 0)
        }
        const ts = ss.timestampProcessingQueue.map((ss => ss.timestamp)).sort(((ss, Cs) => ss - Cs));
        this.isFragmented ? ss.startTimestampOffset ??= Math.min(ts[0], 0) : ss.startTimestampOffset ??= ts[0];
        for (let ks = 0; ks < ss.timestampProcessingQueue.length; ks++) {
          const Cs = ss.timestampProcessingQueue[ks];
          Cs.decodeTimestamp = ts[ks];
          const os = ft(Cs.timestamp - Cs.decodeTimestamp, ss.timescale),
            Es = ft(Cs.duration, ss.timescale);
          if (null !== ss.lastTimescaleUnits) {
            (0, Os.I)(ss.lastSample);
            const ts = ft(Cs.decodeTimestamp, ss.timescale, !1),
              ks = Math.round(ts - ss.lastTimescaleUnits);
            if ((0, Os.I)(ks >= 0), ss.lastTimescaleUnits += ks, ss.lastSample.timescaleUnitsToNextSample = ks, !this.isFragmented) {
              let Cs = (0, Os.kc)(ss.timeToSampleTable);
              if ((0, Os.I)(Cs), 1 === Cs.sampleCount) {
                Cs.sampleDelta = ks;
                const ts = ss.timeToSampleTable[ss.timeToSampleTable.length - 2];
                ts && ts.sampleDelta === ks && (ts.sampleCount++, ss.timeToSampleTable.pop(), Cs = ts)
              } else Cs.sampleDelta !== ks && (Cs.sampleCount--, ss.timeToSampleTable.push(Cs = {
                sampleCount: 1,
                sampleDelta: ks
              }));
              Cs.sampleDelta === Es ? Cs.sampleCount++ : ss.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Es
              });
              const ts = (0, Os.kc)(ss.compositionTimeOffsetTable);
              (0, Os.I)(ts), ts.sampleCompositionTimeOffset === os ? ts.sampleCount++ : ss.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: os
              })
            }
          } else ss.lastTimescaleUnits = ft(Cs.decodeTimestamp, ss.timescale, !1), this.isFragmented || (ss.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Es
          }), ss.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: os
          }));
          ss.lastSample = Cs
        }
        if (ss.timestampProcessingQueue.length = 0, (0, Os.I)(ss.lastSample), (0, Os.I)(null !== ss.lastTimescaleUnits), void 0 !== Cs && 0 === ss.lastSample.timescaleUnitsToNextSample) {
          (0, Os.I)("key" === Cs.type);
          const ts = ft(Cs.timestamp, ss.timescale, !1),
            ks = Math.round(ts - ss.lastTimescaleUnits);
          ss.lastSample.timescaleUnitsToNextSample = ks
        }
      }
      async registerSample(ss, Cs) {
        "key" === Cs.type && this.processTimestamps(ss, Cs), ss.timestampProcessingQueue.push(Cs), this.isFragmented ? (ss.sampleQueue.push(Cs), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(ss, Cs) : await this.addSampleToTrack(ss, Cs)
      }
      async addSampleToTrack(ss, Cs) {
        if (!this.isFragmented && (ss.samples.push(Cs), "reserve" === this.fastStart)) {
          const Cs = ss.track.metadata.maximumPacketCount;
          if ((0, Os.I)(void 0 !== Cs), ss.samples.length > Cs) throw new Error(`Track #${ss.track.id} has already reached the maximum packet count (${Cs}). Either add less packets or increase the maximum packet count.`)
        }
        let ts = !1;
        if (ss.currentChunk) {
          ss.currentChunk.startTimestamp = Math.min(ss.currentChunk.startTimestamp, Cs.timestamp);
          const ks = Cs.timestamp - ss.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const os = this.trackDatas.every((ts => {
              if (ss === ts) return "key" === Cs.type;
              const ks = ts.sampleQueue[0];
              return ks ? "key" === ks.type : ts.closed
            }));
            ks >= this.minimumFragmentDuration && os && Cs.timestamp > this.maxWrittenTimestamp && (ts = !0, await this.finalizeFragment())
          } else ts = ks >= .5
        } else ts = !0;
        ts && (ss.currentChunk && await this.finalizeCurrentChunk(ss), ss.currentChunk = {
          startTimestamp: Cs.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, Os.I)(ss.currentChunk), ss.currentChunk.samples.push(Cs), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, Cs.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, Cs.timestamp + Cs.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, Cs.timestamp))
      }
      async finalizeCurrentChunk(ss) {
        if ((0, Os.I)(!this.isFragmented), (0, Os.I)(this.writer), !ss.currentChunk) return;
        ss.finalizedChunks.push(ss.currentChunk), this.finalizedChunks.push(ss.currentChunk);
        let Cs = ss.currentChunk.samples.length;
        if ("audio" === ss.type && ss.info.requiresPcmTransformation && (Cs = ss.currentChunk.samples.reduce(((Cs, ts) => Cs + ft(ts.duration, ss.timescale)), 0)), 0 !== ss.compactlyCodedChunkTable.length && (0, Os.kc)(ss.compactlyCodedChunkTable).samplesPerChunk === Cs || ss.compactlyCodedChunkTable.push({
            firstChunk: ss.finalizedChunks.length,
            samplesPerChunk: Cs
          }), "in-memory" !== this.fastStart) {
          ss.currentChunk.offset = this.writer.getPos();
          for (const Cs of ss.currentChunk.samples)(0, Os.I)(Cs.data), this.writer.write(Cs.data), Cs.data = null;
          await this.writer.flush()
        } else ss.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, Os.I)(this.isFragmented), ss || this.allTracksAreKnown()) ss: for (;;) {
          let Cs = null,
            ts = 1 / 0;
          for (const os of this.trackDatas) {
            if (!ss && 0 === os.sampleQueue.length && !os.closed) break ss;
            os.sampleQueue.length > 0 && os.sampleQueue[0].timestamp < ts && (Cs = os, ts = os.sampleQueue[0].timestamp)
          }
          if (!Cs) break;
          const ks = Cs.sampleQueue.shift();
          await this.addSampleToTrack(Cs, ks)
        }
      }
      async finalizeFragment() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, Os.I)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const ss = this.initBoxWriter ?? this.boxWriter;
          (0, Os.I)(ss), this.formatOptions.onMoov && ss.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const Cs = rs(this);
          if (ss.writeBox(Cs), this.formatOptions.onMoov) {
            const {
              data: Cs,
              start: ts
            } = ss.writer.stopTrackingWrites();
            this.formatOptions.onMoov(Cs, ts)
          }
          if (this.isCmaf) {
            (0, Os.I)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new Xs(this.writer);
            const ss = this.boxWriter.measureBox(ys()),
              Cs = this.boxWriter.measureBox(Ws(this, 0));
            this.segmentHeaderSize = ss + Cs, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, Os.I)(this.writer), (0, Os.I)(this.boxWriter);
        const Cs = this.trackDatas.filter((ss => ss.currentChunk));
        if (0 === Cs.length) return void(ss && await this.writer.flush());
        const ts = this.nextFragmentNumber++,
          ks = RC(ts, Cs),
          os = this.writer.getPos(),
          Es = os + this.boxWriter.measureBox(ks);
        let Ps = Es + 8,
          zs = 1 / 0;
        for (let qs = 0; qs < Cs.length; qs++) {
          const ss = Cs[qs];
          (0, Os.I)(ss.currentChunk), (0, Os.I)(null !== ss.startTimestampOffset), ss.currentChunk.offset = Ps, ss.currentChunk.moofOffset = os, ss.currentChunk.trafIndex = qs, ss.currentChunk.startTimestamp -= ss.startTimestampOffset;
          for (const Cs of ss.currentChunk.samples) Ps += Cs.size, Cs.timestamp -= ss.startTimestampOffset, Cs.decodeTimestamp -= ss.startTimestampOffset;
          zs = Math.min(zs, ss.currentChunk.startTimestamp)
        }
        const hs = Ps - Es,
          ps = hs >= 2 ** 32;
        if (ps)
          for (const Os of Cs) Os.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const xs = RC(ts, Cs);
        if (this.boxWriter.writeBox(xs), this.formatOptions.onMoof) {
          const {
            data: ss,
            start: Cs
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(ss, Cs, zs)
        }(0, Os.I)(this.writer.getPos() === Es), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const Ds = is(ps);
        Ds.size = hs, this.boxWriter.writeBox(Ds), this.writer.seek(Es + (ps ? 16 : 8));
        for (const Os of Cs)
          for (const ss of Os.currentChunk.samples) this.writer.write(ss.data), ss.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: ss,
            start: Cs
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(ss, Cs)
        }
        for (const Os of Cs) Os.finalizedChunks.push(Os.currentChunk), this.finalizedChunks.push(Os.currentChunk), Os.currentChunk = null;
        ss && await this.writer.flush()
      }
      async registerSampleFastStartReserve(ss, Cs) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(ss, Cs)) : ss.sampleQueue.push(Cs)
      }
      async createFastStartReserveMdat() {
        (0, Os.I)(this.writer), (0, Os.I)(this.boxWriter), this.ensureOneEnabledTrack();
        const ss = rs(this),
          Cs = this.boxWriter.measureBox(ss) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, Os.I)(null !== this.ftypSize), this.writer.seek(this.ftypSize + Cs), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = is(!0), this.boxWriter.writeBox(this.mdat);
        for (const ts of this.trackDatas) {
          for (const ss of ts.sampleQueue) await this.addSampleToTrack(ts, ss);
          ts.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, Os.I)("reserve" === this.fastStart);
        let ss = 0;
        for (const Cs of this.trackDatas) {
          const ts = Cs.track.metadata.maximumPacketCount;
          (0, Os.I)(void 0 !== ts), ss += 8 * Math.ceil(2 / 3 * ts), ss += 4 * ts, ss += 8 * Math.ceil(2 / 3 * ts), ss += 12 * Math.ceil(2 / 3 * ts), ss += 4 * ts, ss += 8 * ts
        }
        return ss
      }
      async onTrackClose(ss) {
        const Cs = await this.mutex.acquire(),
          ts = this.trackDatas.find((Cs => Cs.track === ss));
        ts && (ts.closed = !0, "subtitle" === ts.type && "webvtt" === ss.source._codec && await this.processWebVTTCues(ts, 1 / 0), this.processTimestamps(ts)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), Cs()
      }
      ensureOneEnabledTrack() {
        for (const ss of ["video", "audio", "subtitle"]) {
          const Cs = this.trackDatas.filter((Cs => Cs.type === ss));
          if (0 === Cs.length) continue;
          if (!Cs.some((ss => !1 !== ss.track.metadata.disposition?.default))) {
            const ss = Cs[0];
            ss.track.metadata.disposition = {
              ...ss.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, Os.I)(this.isFragmented);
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
        for (const ts of this.trackDatas) ts.closed = !0, "subtitle" === ts.type && "webvtt" === ts.track.source._codec && await this.processWebVTTCues(ts, 1 / 0), this.processTimestamps(ts);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const ts of this.trackDatas) {
            await this.finalizeCurrentChunk(ts);
            const ss = Ht(ts);
            if (ss > 0) {
              let Cs = 0;
              for (const ss of ts.samples) Cs += ss.size;
              ts.avgBitrate = Math.round(8 * Cs / ss)
            } else ts.avgBitrate = 0;
            let Cs = 0,
              ks = 0,
              os = 0;
            for (let Es = 0; Es < ts.samples.length; Es++) {
              const ss = ts.samples[Es];
              for (ks += ss.size; ss.decodeTimestamp - ts.samples[Cs].decodeTimestamp >= 1;) ks -= ts.samples[Cs].size, Cs++;
              os = Math.max(os, ks)
            }
            if (ts.maxBitrate = 8 * os, null !== ts.startTimestampOffset)
              for (let Es = 0; Es < ts.samples.length; Es++) {
                const ss = ts.samples[Es];
                ss.timestamp -= ts.startTimestampOffset, ss.decodeTimestamp -= ts.startTimestampOffset
              }
          }
        if ((0, Os.I)(this.writer), (0, Os.I)(this.boxWriter), "in-memory" === this.fastStart) {
          let ss;
          this.mdat = is(!1);
          for (let ts = 0; ts < 2; ts++) {
            const Cs = rs(this),
              ts = this.boxWriter.measureBox(Cs);
            ss = this.boxWriter.measureBox(this.mdat);
            let ks = this.writer.getPos() + ts + ss;
            for (const os of this.finalizedChunks) {
              os.offset = ks;
              for (const {
                  data: Cs
                }
                of os.samples)(0, Os.I)(Cs), ks += Cs.byteLength, ss += Cs.byteLength
            }
            if (ks < 2 ** 32) break;
            ss >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const Cs = rs(this);
          if (this.boxWriter.writeBox(Cs), this.formatOptions.onMoov) {
            const {
              data: ss,
              start: Cs
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ss, Cs)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = ss, this.boxWriter.writeBox(this.mdat);
          for (const ts of this.finalizedChunks)
            for (const ss of ts.samples)(0, Os.I)(ss.data), this.writer.write(ss.data), ss.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: ss,
              start: Cs
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ss, Cs)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const ss = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(ys()), this.boxWriter.writeBox(Ws(this, ss))
          } else {
            const ss = this.writer.getPos(),
              ts = (Cs = this.trackDatas, gs("mfra", void 0, [...Cs.map(rC), ZC()]));
            this.boxWriter.writeBox(ts);
            const ks = this.writer.getPos() - ss;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(ks)
          }
        else {
          (0, Os.I)(this.mdat);
          const ss = this.boxWriter.offsets.get(this.mdat);
          (0, Os.I)(void 0 !== ss);
          const Cs = this.writer.getPos() - ss;
          if (this.mdat.size = Cs, this.mdat.largeSize = Cs >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: ss,
              start: Cs
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ss, Cs)
          }
          const ts = rs(this);
          if ("reserve" === this.fastStart) {
            (0, Os.I)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(ts);
            const ss = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: ss
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(ts);
          if (this.formatOptions.onMoov) {
            const {
              data: ss,
              start: Cs
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ss, Cs)
          }
        }
        var Cs;
        ss()
      }
    }
    class Mt {
      constructor(ss) {
        this.value = ss
      }
    }
    class wt {
      constructor(ss) {
        this.value = ss
      }
    }
    class Xt {
      constructor(ss) {
        this.value = ss
      }
    }
    class At {
      constructor(ss) {
        this.value = ss
      }
    }
    var St;
    ! function(ss) {
      ss[ss.EBML = 440786851] = "EBML", ss[ss.EBMLVersion = 17030] = "EBMLVersion", ss[ss.EBMLReadVersion = 17143] = "EBMLReadVersion", ss[ss.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", ss[ss.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", ss[ss.DocType = 17026] = "DocType", ss[ss.DocTypeVersion = 17031] = "DocTypeVersion", ss[ss.DocTypeReadVersion = 17029] = "DocTypeReadVersion", ss[ss.Void = 236] = "Void", ss[ss.Segment = 408125543] = "Segment", ss[ss.SeekHead = 290298740] = "SeekHead", ss[ss.Seek = 19899] = "Seek", ss[ss.SeekID = 21419] = "SeekID", ss[ss.SeekPosition = 21420] = "SeekPosition", ss[ss.Duration = 17545] = "Duration", ss[ss.Info = 357149030] = "Info", ss[ss.TimestampScale = 2807729] = "TimestampScale", ss[ss.MuxingApp = 19840] = "MuxingApp", ss[ss.WritingApp = 22337] = "WritingApp", ss[ss.Tracks = 374648427] = "Tracks", ss[ss.TrackEntry = 174] = "TrackEntry", ss[ss.TrackNumber = 215] = "TrackNumber", ss[ss.TrackUID = 29637] = "TrackUID", ss[ss.TrackType = 131] = "TrackType", ss[ss.FlagEnabled = 185] = "FlagEnabled", ss[ss.FlagDefault = 136] = "FlagDefault", ss[ss.FlagForced = 21930] = "FlagForced", ss[ss.FlagOriginal = 21934] = "FlagOriginal", ss[ss.FlagHearingImpaired = 21931] = "FlagHearingImpaired", ss[ss.FlagVisualImpaired = 21932] = "FlagVisualImpaired", ss[ss.FlagCommentary = 21935] = "FlagCommentary", ss[ss.FlagLacing = 156] = "FlagLacing", ss[ss.Name = 21358] = "Name", ss[ss.Language = 2274716] = "Language", ss[ss.LanguageBCP47 = 2274717] = "LanguageBCP47", ss[ss.CodecID = 134] = "CodecID", ss[ss.CodecPrivate = 25506] = "CodecPrivate", ss[ss.CodecDelay = 22186] = "CodecDelay", ss[ss.SeekPreRoll = 22203] = "SeekPreRoll", ss[ss.DefaultDuration = 2352003] = "DefaultDuration", ss[ss.Video = 224] = "Video", ss[ss.PixelWidth = 176] = "PixelWidth", ss[ss.PixelHeight = 186] = "PixelHeight", ss[ss.DisplayWidth = 21680] = "DisplayWidth", ss[ss.DisplayHeight = 21690] = "DisplayHeight", ss[ss.DisplayUnit = 21682] = "DisplayUnit", ss[ss.AlphaMode = 21440] = "AlphaMode", ss[ss.Audio = 225] = "Audio", ss[ss.SamplingFrequency = 181] = "SamplingFrequency", ss[ss.Channels = 159] = "Channels", ss[ss.BitDepth = 25188] = "BitDepth", ss[ss.SimpleBlock = 163] = "SimpleBlock", ss[ss.BlockGroup = 160] = "BlockGroup", ss[ss.Block = 161] = "Block", ss[ss.BlockAdditions = 30113] = "BlockAdditions", ss[ss.BlockMore = 166] = "BlockMore", ss[ss.BlockAdditional = 165] = "BlockAdditional", ss[ss.BlockAddID = 238] = "BlockAddID", ss[ss.BlockDuration = 155] = "BlockDuration", ss[ss.ReferenceBlock = 251] = "ReferenceBlock", ss[ss.Cluster = 524531317] = "Cluster", ss[ss.Timestamp = 231] = "Timestamp", ss[ss.Cues = 475249515] = "Cues", ss[ss.CuePoint = 187] = "CuePoint", ss[ss.CueTime = 179] = "CueTime", ss[ss.CueTrackPositions = 183] = "CueTrackPositions", ss[ss.CueTrack = 247] = "CueTrack", ss[ss.CueClusterPosition = 241] = "CueClusterPosition", ss[ss.Colour = 21936] = "Colour", ss[ss.MatrixCoefficients = 21937] = "MatrixCoefficients", ss[ss.TransferCharacteristics = 21946] = "TransferCharacteristics", ss[ss.Primaries = 21947] = "Primaries", ss[ss.Range = 21945] = "Range", ss[ss.Projection = 30320] = "Projection", ss[ss.ProjectionType = 30321] = "ProjectionType", ss[ss.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", ss[ss.ProjectionPosePitch = 30324] = "ProjectionPosePitch", ss[ss.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", ss[ss.Attachments = 423732329] = "Attachments", ss[ss.AttachedFile = 24999] = "AttachedFile", ss[ss.FileDescription = 18046] = "FileDescription", ss[ss.FileName = 18030] = "FileName", ss[ss.FileMediaType = 18016] = "FileMediaType", ss[ss.FileData = 18012] = "FileData", ss[ss.FileUID = 18094] = "FileUID", ss[ss.Chapters = 272869232] = "Chapters", ss[ss.Tags = 307544935] = "Tags", ss[ss.Tag = 29555] = "Tag", ss[ss.Targets = 25536] = "Targets", ss[ss.TargetTypeValue = 26826] = "TargetTypeValue", ss[ss.TargetType = 25546] = "TargetType", ss[ss.TagTrackUID = 25541] = "TagTrackUID", ss[ss.TagEditionUID = 25545] = "TagEditionUID", ss[ss.TagChapterUID = 25540] = "TagChapterUID", ss[ss.TagAttachmentUID = 25542] = "TagAttachmentUID", ss[ss.SimpleTag = 26568] = "SimpleTag", ss[ss.TagName = 17827] = "TagName", ss[ss.TagLanguage = 17530] = "TagLanguage", ss[ss.TagString = 17543] = "TagString", ss[ss.TagBinary = 17541] = "TagBinary", ss[ss.ContentEncodings = 28032] = "ContentEncodings", ss[ss.ContentEncoding = 25152] = "ContentEncoding", ss[ss.ContentEncodingOrder = 20529] = "ContentEncodingOrder", ss[ss.ContentEncodingScope = 20530] = "ContentEncodingScope", ss[ss.ContentCompression = 20532] = "ContentCompression", ss[ss.ContentCompAlgo = 16980] = "ContentCompAlgo", ss[ss.ContentCompSettings = 16981] = "ContentCompSettings", ss[ss.ContentEncryption = 20533] = "ContentEncryption"
    }(St || (St = {}));
    St.EBML, St.Segment, St.SeekHead, St.Info, St.Cluster, St.Tracks, St.Cues, St.Attachments, St.Chapters, St.Tags;
    const ut = ss => ss < 256 ? 1 : ss < 65536 ? 2 : ss < 1 << 24 ? 3 : ss < 2 ** 32 ? 4 : ss < 2 ** 40 ? 5 : 6,
      nt = ss => ss < 256n ? 1 : ss < 65536n ? 2 : ss < 1n << 24n ? 3 : ss < 1n << 32n ? 4 : ss < 1n << 40n ? 5 : ss < 1n << 48n ? 6 : ss < 1n << 56n ? 7 : 8,
      vt = ss => ss >= -64 && ss < 64 ? 1 : ss >= -8192 && ss < 8192 ? 2 : ss >= -1048576 && ss < 1 << 20 ? 3 : ss >= -(1 << 27) && ss < 1 << 27 ? 4 : ss >= -(2 ** 34) && ss < 2 ** 34 ? 5 : 6;
    class lt {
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ut(ss),
          ts = 0;
        switch (Cs) {
          case 6:
            this.helperView.setUint8(ts++, ss / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(ts++, ss / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(ts++, ss >> 24);
          case 3:
            this.helperView.setUint8(ts++, ss >> 16);
          case 2:
            this.helperView.setUint8(ts++, ss >> 8);
          case 1:
            this.helperView.setUint8(ts++, ss);
            break;
          default:
            throw new Error("Bad unsigned int size " + Cs)
        }
        this.writer.write(this.helper.subarray(0, ts))
      }
      writeUnsignedBigInt(ss) {
        let Cs = 0;
        for (let ts = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt(ss)) - 1; ts >= 0; ts--) this.helperView.setUint8(Cs++, Number(ss >> BigInt(8 * ts) & 0xffn));
        this.writer.write(this.helper.subarray(0, Cs))
      }
      writeSignedInt(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vt(ss);
        ss < 0 && (ss += 2 ** (8 * Cs)), this.writeUnsignedInt(ss, Cs)
      }
      writeVarInt(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (ss => {
            if (ss < 127) return 1;
            if (ss < 16383) return 2;
            if (ss < 2097151) return 3;
            if (ss < 268435455) return 4;
            if (ss < 2 ** 35 - 1) return 5;
            if (ss < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + ss)
          })(ss),
          ts = 0;
        switch (Cs) {
          case 1:
            this.helperView.setUint8(ts++, 128 | ss);
            break;
          case 2:
            this.helperView.setUint8(ts++, 64 | ss >> 8), this.helperView.setUint8(ts++, ss);
            break;
          case 3:
            this.helperView.setUint8(ts++, 32 | ss >> 16), this.helperView.setUint8(ts++, ss >> 8), this.helperView.setUint8(ts++, ss);
            break;
          case 4:
            this.helperView.setUint8(ts++, 16 | ss >> 24), this.helperView.setUint8(ts++, ss >> 16), this.helperView.setUint8(ts++, ss >> 8), this.helperView.setUint8(ts++, ss);
            break;
          case 5:
            this.helperView.setUint8(ts++, 8 | ss / 2 ** 32 & 7), this.helperView.setUint8(ts++, ss >> 24), this.helperView.setUint8(ts++, ss >> 16), this.helperView.setUint8(ts++, ss >> 8), this.helperView.setUint8(ts++, ss);
            break;
          case 6:
            this.helperView.setUint8(ts++, 4 | ss / 2 ** 40 & 3), this.helperView.setUint8(ts++, ss / 2 ** 32 | 0), this.helperView.setUint8(ts++, ss >> 24), this.helperView.setUint8(ts++, ss >> 16), this.helperView.setUint8(ts++, ss >> 8), this.helperView.setUint8(ts++, ss);
            break;
          default:
            throw new Error("Bad EBML varint size " + Cs)
        }
        this.writer.write(this.helper.subarray(0, ts))
      }
      writeAsciiString(ss) {
        this.writer.write(new Uint8Array(ss.split("").map((ss => ss.charCodeAt(0)))))
      }
      writeEBML(ss) {
        if (null !== ss)
          if (ss instanceof Uint8Array) this.writer.write(ss);
          else if (Array.isArray(ss))
          for (const Cs of ss) this.writeEBML(Cs);
        else if (this.offsets.set(ss, this.writer.getPos()), this.writeUnsignedInt(ss.id), Array.isArray(ss.data)) {
          const Cs = this.writer.getPos(),
            ts = -1 === ss.size ? 1 : ss.size ?? 4; - 1 === ss.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + ts);
          const ks = this.writer.getPos();
          if (this.dataOffsets.set(ss, ks), this.writeEBML(ss.data), -1 !== ss.size) {
            const ss = this.writer.getPos() - ks,
              os = this.writer.getPos();
            this.writer.seek(Cs), this.writeVarInt(ss, ts), this.writer.seek(os)
          }
        } else if ("number" === typeof ss.data) {
          const Cs = ss.size ?? ut(ss.data);
          this.writeVarInt(Cs), this.writeUnsignedInt(ss.data, Cs)
        } else if ("bigint" === typeof ss.data) {
          const Cs = ss.size ?? nt(ss.data);
          this.writeVarInt(Cs), this.writeUnsignedBigInt(ss.data, Cs)
        } else if ("string" === typeof ss.data) this.writeVarInt(ss.data.length), this.writeAsciiString(ss.data);
        else if (ss.data instanceof Uint8Array) this.writeVarInt(ss.data.byteLength, ss.size), this.writer.write(ss.data);
        else if (ss.data instanceof Mt) this.writeVarInt(4), this.writeFloat32(ss.data.value);
        else if (ss.data instanceof wt) this.writeVarInt(8), this.writeFloat64(ss.data.value);
        else if (ss.data instanceof Xt) {
          const Cs = ss.size ?? vt(ss.data.value);
          this.writeVarInt(Cs), this.writeSignedInt(ss.data.value, Cs)
        } else if (ss.data instanceof At) {
          const Cs = Os.kd.encode(ss.data.value);
          this.writeVarInt(Cs.length), this.writer.write(Cs)
        } else(0, Os.F)(ss.data)
      }
    }
    const Vt = {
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
    const Gt = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class Ft extends fs {
      constructor(ss, Cs) {
        super(ss), this.trackDatas = [], this.allTracksKnown = (0, Os.Fc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = Cs
      }
      async start() {
        const ss = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new lt(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const Cs of this.output.tracks) Cs.isVideoTrack() && Cs.metadata.decoderConfig ? this.getVideoTrackData(Cs, Cs.metadata.primingPacket ?? null, {
          decoderConfig: Cs.metadata.decoderConfig
        }) : Cs.isAudioTrack() && Cs.metadata.decoderConfig && this.getAudioTrackData(Cs, Cs.metadata.primingPacket ?? null, {
          decoderConfig: Cs.metadata.decoderConfig
        });
        ss()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const ss = {
          id: St.EBML,
          data: [{
            id: St.EBMLVersion,
            data: 1
          }, {
            id: St.EBMLReadVersion,
            data: 1
          }, {
            id: St.EBMLMaxIDLength,
            data: 4
          }, {
            id: St.EBMLMaxSizeLength,
            data: 8
          }, {
            id: St.DocType,
            data: this.format instanceof rt ? "webm" : "matroska"
          }, {
            id: St.DocTypeVersion,
            data: 4
          }, {
            id: St.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(ss), this.format._options.onEbmlHeader) {
          const {
            data: ss,
            start: Cs
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(ss, Cs)
        }
      }
      maybeCreateSeekHead(ss) {
        if (this.format._options.appendOnly) return;
        const Cs = new Uint8Array([28, 83, 187, 107]),
          ts = new Uint8Array([21, 73, 169, 102]),
          ks = new Uint8Array([22, 84, 174, 107]),
          os = new Uint8Array([25, 65, 164, 105]),
          Es = new Uint8Array([18, 84, 195, 103]),
          Ps = {
            id: St.SeekHead,
            data: [{
              id: St.Seek,
              data: [{
                id: St.SeekID,
                data: ts
              }, {
                id: St.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: St.Seek,
              data: [{
                id: St.SeekID,
                data: ks
              }, {
                id: St.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: St.Seek,
              data: [{
                id: St.SeekID,
                data: os
              }, {
                id: St.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: St.Seek,
              data: [{
                id: St.SeekID,
                data: Es
              }, {
                id: St.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: St.Seek,
              data: [{
                id: St.SeekID,
                data: Cs
              }, {
                id: St.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = Ps
      }
      createSegmentInfo() {
        const ss = {
          id: St.Duration,
          data: new wt(0)
        };
        this.segmentDuration = ss;
        const Cs = {
          id: St.Info,
          data: [{
            id: St.TimestampScale,
            data: 1e6
          }, {
            id: St.MuxingApp,
            data: ws.c
          }, {
            id: St.WritingApp,
            data: ws.c
          }, this.format._options.appendOnly ? null : ss]
        };
        this.segmentInfo = Cs
      }
      createTracks() {
        const ss = {
          id: St.Tracks,
          data: []
        };
        this.tracksElement = ss;
        for (const Cs of this.trackDatas) {
          let ts = Vt[Cs.track.source._codec];
          (0, Os.I)(ts), "audio" === Cs.type && "dts" === Cs.track.source._codec && ("dtse" === Cs.info.decoderConfig.codec ? ts = "A_DTS/EXPRESS" : "dtsl" === Cs.info.decoderConfig.codec && (ts = "A_DTS/LOSSLESS"));
          let ks = 0;
          if ("audio" === Cs.type && "opus" === Cs.track.source._codec) {
            ks = 8e7;
            const ss = Cs.info.decoderConfig.description;
            if (ss) {
              const Cs = (0, Os.sd)(ss),
                ts = (0, Hs.jb)(Cs);
              ks = Math.round(ts.preSkip / os.f * 1e9)
            }
          }
          ss.data.push({
            id: St.TrackEntry,
            data: [{
              id: St.TrackNumber,
              data: Cs.track.id
            }, {
              id: St.TrackUID,
              data: Cs.track.id
            }, {
              id: St.TrackType,
              data: Gt[Cs.type]
            }, !1 === Cs.track.metadata.disposition?.default ? {
              id: St.FlagDefault,
              data: 0
            } : null, Cs.track.metadata.disposition?.forced ? {
              id: St.FlagForced,
              data: 1
            } : null, Cs.track.metadata.disposition?.hearingImpaired ? {
              id: St.FlagHearingImpaired,
              data: 1
            } : null, Cs.track.metadata.disposition?.visuallyImpaired ? {
              id: St.FlagVisualImpaired,
              data: 1
            } : null, Cs.track.metadata.disposition?.original ? {
              id: St.FlagOriginal,
              data: 1
            } : null, Cs.track.metadata.disposition?.commentary ? {
              id: St.FlagCommentary,
              data: 1
            } : null, {
              id: St.FlagLacing,
              data: 0
            }, {
              id: St.Language,
              data: Cs.track.metadata.languageCode ?? Os.x
            }, {
              id: St.CodecID,
              data: ts
            }, Cs.codecPrivate ? {
              id: St.CodecPrivate,
              data: (0, Os.sd)(Cs.codecPrivate)
            } : null, ks > 0 ? {
              id: St.SeekPreRoll,
              data: ks
            } : null, void 0 !== Cs.track.metadata.name ? {
              id: St.Name,
              data: new At(Cs.track.metadata.name)
            } : null, "video" === Cs.type ? this.videoSpecificTrackInfo(Cs) : null, "audio" === Cs.type ? this.audioSpecificTrackInfo(Cs) : null, "subtitle" === Cs.type ? this.subtitleSpecificTrackInfo(Cs) : null]
          })
        }
      }
      videoSpecificTrackInfo(ss) {
        const {
          frameRate: Cs,
          transformationMatrix: ts
        } = ss.track.metadata, ks = [Cs ? {
          id: St.DefaultDuration,
          data: 1e9 / Cs
        } : null];
        let os, Es, Ps;
        if (ts) {
          os = (0, Os.kb)(ts);
          const ss = (0, Os.uc)((0, Os.Nc)(-os), ts);
          Es = Math.sign(ss[0]), Ps = Math.sign(ss[4]), -1 === Ps && (Ps = 1, Es = -Es, os = (0, Os.yc)(os + 180))
        } else os = ss.track.metadata.rotation ?? 0, Es = ss.track.metadata.flip ? -1 : 1, Ps = 1;
        const zs = os ? (0, Os.yc)(-1 === Es ? os : -os) : 0,
          hs = Math.round(Math.acos(Es) * Os.p),
          ps = Math.round(Math.acos(Ps) * Os.p),
          xs = !!ss.info.aspectRatio && ss.info.aspectRatio.num * ss.info.height !== ss.info.aspectRatio.den * ss.info.width,
          Ds = ss.info.decoderConfig.colorSpace,
          qs = {
            id: St.Video,
            data: [{
              id: St.PixelWidth,
              data: ss.info.width
            }, {
              id: St.PixelHeight,
              data: ss.info.height
            }, xs ? {
              id: St.DisplayWidth,
              data: ss.info.aspectRatio.num
            } : null, xs ? {
              id: St.DisplayHeight,
              data: ss.info.aspectRatio.den
            } : null, xs ? {
              id: St.DisplayUnit,
              data: 3
            } : null, ss.info.alphaMode ? {
              id: St.AlphaMode,
              data: 1
            } : null, (0, Os.bb)(Ds) ? null : {
              id: St.Colour,
              data: [{
                id: St.MatrixCoefficients,
                data: null != Ds?.matrix ? Os.l[Ds.matrix] : 2
              }, {
                id: St.TransferCharacteristics,
                data: null != Ds?.transfer ? Os.u[Ds.transfer] : 2
              }, {
                id: St.Primaries,
                data: null != Ds?.primaries ? Os.f[Ds.primaries] : 2
              }, {
                id: St.Range,
                data: null != Ds?.fullRange ? Ds.fullRange ? 2 : 1 : 0
              }]
            }, zs || hs || ps ? {
              id: St.Projection,
              data: [{
                id: St.ProjectionType,
                data: 0
              }, hs ? {
                id: St.ProjectionPoseYaw,
                data: new Mt(hs)
              } : null, ps ? {
                id: St.ProjectionPosePitch,
                data: new Mt(ps)
              } : null, zs ? {
                id: St.ProjectionPoseRoll,
                data: new Mt((zs + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return ks.push(qs), ks
      }
      audioSpecificTrackInfo(ss) {
        const Cs = os.i.includes(ss.track.source._codec) ? (0, os.O)(ss.track.source._codec) : null;
        return [{
          id: St.Audio,
          data: [{
            id: St.SamplingFrequency,
            data: new Mt(ss.info.sampleRate)
          }, {
            id: St.Channels,
            data: ss.info.numberOfChannels
          }, Cs ? {
            id: St.BitDepth,
            data: 8 * Cs.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(ss) {
        return []
      }
      maybeCreateTags() {
        const ss = [],
          Cs = (Cs, ts) => {
            ss.push({
              id: St.SimpleTag,
              data: [{
                id: St.TagName,
                data: new At(Cs)
              }, "string" === typeof ts ? {
                id: St.TagString,
                data: new At(ts)
              } : {
                id: St.TagBinary,
                data: ts
              }]
            })
          },
          ts = this.output._metadataTags,
          ks = new Set;
        for (const {
            key: os,
            value: Es
          }
          of(0, Os.gc)(ts)) switch (os) {
          case "title":
            Cs("TITLE", Es), ks.add("TITLE");
            break;
          case "description":
            Cs("DESCRIPTION", Es), ks.add("DESCRIPTION");
            break;
          case "artist":
            Cs("ARTIST", Es), ks.add("ARTIST");
            break;
          case "album":
            Cs("ALBUM", Es), ks.add("ALBUM");
            break;
          case "albumArtist":
            Cs("ALBUM_ARTIST", Es), ks.add("ALBUM_ARTIST");
            break;
          case "genre":
            Cs("GENRE", Es), ks.add("GENRE");
            break;
          case "beatsPerMinute":
            Cs("BPM", Es.toString()), ks.add("BPM");
            break;
          case "comment":
            Cs("COMMENT", Es), ks.add("COMMENT");
            break;
          case "lyrics":
            Cs("LYRICS", Es), ks.add("LYRICS");
            break;
          case "date":
            Cs("DATE", Es.toISOString().slice(0, 10)), ks.add("DATE");
            break;
          case "trackNumber":
            Cs("PART_NUMBER", void 0 !== ts.tracksTotal ? `${Es}/${ts.tracksTotal}` : Es.toString()), ks.add("PART_NUMBER");
            break;
          case "discNumber":
            Cs("DISC", void 0 !== ts.discsTotal ? `${Es}/${ts.discsTotal}` : Es.toString()), ks.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, Os.F)(os)
        }
        if (ts.raw)
          for (const os in ts.raw) {
            const ss = ts.raw[os];
            null == ss || ks.has(os) || ("string" === typeof ss || ss instanceof Uint8Array) && Cs(os, ss)
          }
        0 !== ss.length && (this.tagsElement = {
          id: St.Tags,
          data: [{
            id: St.Tag,
            data: [{
              id: St.Targets,
              data: [{
                id: St.TargetTypeValue,
                data: 50
              }, {
                id: St.TargetType,
                data: "MOVIE"
              }]
            }, ...ss]
          }]
        })
      }
      maybeCreateAttachments() {
        const ss = this.output._metadataTags,
          Cs = [],
          ts = new Set,
          ks = ss.images ?? [];
        for (const os of ks) {
          let ss, ks = os.name;
          if (void 0 === ks) {
            ks = ("coverFront" === os.kind ? "cover" : "coverBack" === os.kind ? "back" : "image") + ((0, Os.xb)(os.mimeType) ?? "")
          }
          for (;;) {
            ss = 0n;
            for (let Cs = 0; Cs < 8; Cs++) ss <<= 8n, ss |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== ss && !ts.has(ss)) break
          }
          ts.add(ss), Cs.push({
            id: St.AttachedFile,
            data: [void 0 !== os.description ? {
              id: St.FileDescription,
              data: new At(os.description)
            } : null, {
              id: St.FileName,
              data: new At(ks)
            }, {
              id: St.FileMediaType,
              data: os.mimeType
            }, {
              id: St.FileData,
              data: os.data
            }, {
              id: St.FileUID,
              data: ss
            }]
          })
        }
        for (const [os, Es] of Object.entries(ss.raw ?? {})) {
          if (!(Es instanceof qs.b)) continue;
          /^\d+$/.test(os) && (ks.find((ss => ss.mimeType === Es.mimeType && (0, Os.ud)(ss.data, Es.data))) || Cs.push({
            id: St.AttachedFile,
            data: [void 0 !== Es.description ? {
              id: St.FileDescription,
              data: new At(Es.description)
            } : null, {
              id: St.FileName,
              data: new At(Es.name ?? "")
            }, {
              id: St.FileMediaType,
              data: Es.mimeType ?? ""
            }, {
              id: St.FileData,
              data: Es.data
            }, {
              id: St.FileUID,
              data: BigInt(os)
            }]
          }))
        }
        0 !== Cs.length && (this.attachmentsElement = {
          id: St.Attachments,
          data: Cs
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const ss = {
          id: St.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = ss, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(ss), this.format._options.onSegmentHeader) {
          const {
            data: ss,
            start: Cs
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(ss, Cs)
        }
      }
      createCues() {
        this.cues = {
          id: St.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, Os.I)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const ss of this.output.tracks)
          if (!ss.source._closed && !this.trackDatas.some((Cs => Cs.track === ss))) return !1;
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
          let Cs = (ss.hasVideo ? "video/" : ss.hasAudio ? "audio/" : "application/") + (ss.isWebM ? "webm" : "x-matroska");
          ss.codecStrings.length > 0 && (Cs += `; codecs="${[...new Set(ss.codecStrings.filter(Boolean))].join(", ")}"`);
          return Cs
        })({
          isWebM: this.format instanceof rt,
          hasVideo: this.trackDatas.some((ss => "video" === ss.type)),
          hasAudio: this.trackDatas.some((ss => "audio" === ss.type)),
          codecStrings: ss
        })
      }
      getVideoTrackData(ss, Cs, ts) {
        const ks = this.trackDatas.find((Cs => Cs.track === ss));
        if (ks) return ks;
        (0, os.Z)(ts, ss.source._codec), (0, Os.I)(ts), (0, Os.I)(ts.decoderConfig), (0, Os.I)(void 0 !== ts.decoderConfig.codedWidth), (0, Os.I)(void 0 !== ts.decoderConfig.codedHeight);
        const Es = ts.decoderConfig.displayAspectWidth,
          Ps = ts.decoderConfig.displayAspectHeight,
          zs = void 0 === Es || void 0 === Ps ? null : (0, Os.fd)({
            num: Es,
            den: Ps
          }),
          hs = {
            track: ss,
            type: "video",
            info: {
              width: ts.decoderConfig.codedWidth,
              height: ts.decoderConfig.codedHeight,
              aspectRatio: zs,
              decoderConfig: ts.decoderConfig,
              alphaMode: ss.metadata.canBeTransparent || (Cs ? !!Cs.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: ts.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === ss.source._codec ? hs.codecPrivate = new Uint8Array((0, os.F)(hs.info.decoderConfig.codec)) : "av1" === ss.source._codec ? hs.codecPrivate = new Uint8Array((0, os.B)(hs.info.decoderConfig.codec)) : "prores" === ss.source._codec && (hs.codecPrivate = Os.kd.encode(ts.decoderConfig.codec)), this.trackDatas.push(hs), this.trackDatas.sort(((ss, Cs) => ss.track.id - Cs.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), hs
      }
      getAudioTrackData(ss, Cs, ts) {
        const Es = this.trackDatas.find((Cs => Cs.track === ss));
        if (Es) return Es;
        (0, os.R)(ts, ss.source._codec), (0, Os.I)(ts), (0, Os.I)(ts.decoderConfig);
        const Ps = {
          ...ts.decoderConfig
        };
        let hs = !1;
        if ("aac" === ss.source._codec && !Ps.description) {
          if (!Cs) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ss = xt(zs.tempFromBytes(Cs.data));
          if (!ss) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const ts = ks.h[ss.samplingFrequencyIndex],
            os = ks.d[ss.channelConfiguration];
          if (void 0 === ts || void 0 === os) throw new Error("Invalid ADTS frame header.");
          Ps.description = (0, ks.l)({
            objectType: ss.objectType,
            outputSampleRate: ts,
            outputNumberOfChannels: os
          }), hs = !0
        }
        const ps = {
          track: ss,
          type: "audio",
          info: {
            numberOfChannels: ts.decoderConfig.numberOfChannels,
            sampleRate: ts.decoderConfig.sampleRate,
            decoderConfig: Ps,
            requiresAdtsStripping: hs
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Ps.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(ps), this.trackDatas.sort(((ss, Cs) => ss.track.id - Cs.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), ps
      }
      getSubtitleTrackData(ss, Cs) {
        const ts = this.trackDatas.find((Cs => Cs.track === ss));
        if (ts) return ts;
        (0, os.V)(Cs), (0, Os.I)(Cs), (0, Os.I)(Cs.config);
        const ks = {
          track: ss,
          type: "subtitle",
          info: {
            config: Cs.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Os.kd.encode(Cs.config.description),
          closed: !1
        };
        return this.trackDatas.push(ks), this.trackDatas.sort(((ss, Cs) => ss.track.id - Cs.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), ks
      }
      async addEncodedVideoPacket(ss, Cs, ts) {
        const ks = await this.mutex.acquire();
        try {
          const ks = this.getVideoTrackData(ss, Cs, ts);
          ks.info.alphaMode ??= !!Cs.sideData.alpha;
          let os = Cs.data;
          if ("prores" === ss.source._codec) {
            if (os.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            os = os.subarray(8)
          }
          const Es = "key" === Cs.type;
          this.validateTimestamp(ks.track, Cs.timestamp, Es);
          let Ps = Cs.timestamp,
            zs = Cs.duration;
          void 0 !== ss.metadata.frameRate && (Ps = (0, Os.Rc)(Ps, ss.metadata.frameRate), zs = (0, Os.Rc)(zs, ss.metadata.frameRate));
          const hs = ks.info.alphaMode ? Cs.sideData.alpha ?? null : null,
            ps = this.createInternalChunk(os, Ps, zs, Cs.type, hs);
          "vp9" === ss.source._codec && this.fixVP9ColorSpace(ks, ps), ks.chunkQueue.push(ps), await this.interleaveChunks()
        } finally {
          ks()
        }
      }
      async addEncodedAudioPacket(ss, Cs, ts) {
        const ks = await this.mutex.acquire();
        try {
          const ks = this.getAudioTrackData(ss, Cs, ts);
          let os = Cs.data;
          if (ks.info.requiresAdtsStripping) {
            const ss = xt(zs.tempFromBytes(os));
            if (!ss) throw new Error("Expected ADTS frame, didn't get one.");
            const Cs = null === ss.crcCheck ? 7 : 9;
            os = os.subarray(Cs)
          }
          const Es = "key" === Cs.type;
          this.validateTimestamp(ks.track, Cs.timestamp, Es);
          const Ps = this.createInternalChunk(os, Cs.timestamp, Cs.duration, Cs.type);
          ks.chunkQueue.push(Ps), await this.interleaveChunks()
        } finally {
          ks()
        }
      }
      async addSubtitleCue(ss, Cs, ts) {
        const ks = await this.mutex.acquire();
        try {
          const ks = this.getSubtitleTrackData(ss, ts);
          this.validateTimestamp(ks.track, Cs.timestamp, !0);
          let os = Cs.text;
          const Es = Math.round(1e3 * Cs.timestamp);
          Ms.f.lastIndex = 0, os = os.replace(Ms.f, (ss => {
            const Cs = (0, Ms.g)(ss.slice(1, -1)) - Es;
            return `<${(0,Ms.e)(Cs)}>`
          }));
          const Ps = Os.kd.encode(os),
            zs = `${Cs.settings??""}\n${Cs.identifier??""}\n${Cs.notes??""}`,
            hs = this.createInternalChunk(Ps, Cs.timestamp, Cs.duration, "key", zs.trim() ? Os.kd.encode(zs) : null);
          ks.chunkQueue.push(hs), await this.interleaveChunks()
        } finally {
          ks()
        }
      }
      async interleaveChunks() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (ss || this.allTracksAreKnown()) {
          ss: for (;;) {
            let Cs = null,
              ts = 1 / 0;
            for (const os of this.trackDatas) {
              if (!ss && 0 === os.chunkQueue.length && !os.closed) break ss;
              os.chunkQueue.length > 0 && os.chunkQueue[0].timestamp < ts && (Cs = os, ts = os.chunkQueue[0].timestamp)
            }
            if (!Cs) break;
            const ks = Cs.chunkQueue.shift();
            this.writeBlock(Cs, ks)
          }
          ss || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(ss, Cs) {
        if ("key" !== Cs.type) return;
        if (!ss.info.decoderConfig.colorSpace || !ss.info.decoderConfig.colorSpace.matrix) return;
        const ts = new Ts.d(Cs.data);
        ts.skipBits(2);
        const ks = ts.readBits(1),
          os = (ts.readBits(1) << 1) + ks;
        3 === os && ts.skipBits(1);
        if (ts.readBits(1)) return;
        if (0 !== ts.readBits(1)) return;
        ts.skipBits(2);
        if (4817730 !== ts.readBits(24)) return;
        os >= 2 && ts.skipBits(1);
        const Es = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [ss.info.decoderConfig.colorSpace.matrix];
        (0, Os.Dd)(Cs.data, ts.pos, ts.pos + 3, Es)
      }
      createInternalChunk(ss, Cs, ts, ks) {
        return {
          data: ss,
          type: ks,
          timestamp: Cs,
          duration: ts,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(ss, Cs) {
        this.segment || this.createSegment();
        const ts = Math.round(1e3 * Cs.timestamp),
          ks = this.trackDatas.every((ts => {
            if (ss === ts) return "key" === Cs.type;
            const ks = ts.chunkQueue[0];
            return ks ? "key" === ks.type : ts.closed
          }));
        let os = !1;
        if (this.currentCluster) {
          (0, Os.I)(null !== this.currentClusterStartMsTimestamp), (0, Os.I)(null !== this.currentClusterMaxMsTimestamp);
          const ss = ts - this.currentClusterStartMsTimestamp;
          os = ks && ts > this.currentClusterMaxMsTimestamp && ss >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || ss > 32767
        } else os = !0;
        os && this.createNewCluster(ts);
        const Es = ts - this.currentClusterStartMsTimestamp;
        if (Es < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const ss = this.format instanceof rt ? "WebM" : "Matroska";
            Ps.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${ss}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const zs = new Uint8Array(4),
          hs = new DataView(zs.buffer);
        hs.setUint8(0, 128 | ss.track.id), hs.setInt16(1, Es, !1);
        const ps = Math.round(1e3 * Cs.duration);
        if (!!Cs.additions || "subtitle" === ss.type) {
          const ks = {
            id: St.BlockGroup,
            data: [{
              id: St.Block,
              data: [zs, Cs.data]
            }, "delta" === Cs.type ? {
              id: St.ReferenceBlock,
              data: new Xt(ss.lastWrittenMsTimestamp - ts)
            } : null, Cs.additions ? {
              id: St.BlockAdditions,
              data: [{
                id: St.BlockMore,
                data: [{
                  id: St.BlockAddID,
                  data: 1
                }, {
                  id: St.BlockAdditional,
                  data: Cs.additions
                }]
              }]
            } : null, ps > 0 ? {
              id: St.BlockDuration,
              data: ps
            } : null]
          };
          this.ebmlWriter.writeEBML(ks)
        } else {
          hs.setUint8(3, Number("key" === Cs.type) << 7);
          const ss = {
            id: St.SimpleBlock,
            data: [zs, Cs.data]
          };
          this.ebmlWriter.writeEBML(ss)
        }
        this.startTimestamp = Math.min(this.startTimestamp, ts), this.endTimestamp = Math.max(this.endTimestamp, ts + ps), ss.lastWrittenMsTimestamp = ts, this.trackDatasInCurrentCluster.has(ss) || this.trackDatasInCurrentCluster.set(ss, {
          firstMsTimestamp: ts
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, ts)
      }
      createNewCluster(ss) {
        ss = Math.max(0, ss), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: St.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: St.Timestamp,
            data: ss
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = ss, this.currentClusterMaxMsTimestamp = ss, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, Os.I)(this.currentCluster), !this.format._options.appendOnly) {
          const ss = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            Cs = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(ss, 5), this.writer.seek(Cs)
        }
        if (this.format._options.onCluster) {
          (0, Os.I)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: ss,
            start: Cs
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(ss, Cs, this.currentClusterStartMsTimestamp / 1e3)
        }
        const ss = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          Cs = new Map;
        for (const [ks, {
            firstMsTimestamp: os
          }] of this.trackDatasInCurrentCluster) Cs.has(os) || Cs.set(os, []), Cs.get(os).push(ks);
        const ts = [...Cs.entries()].sort(((ss, Cs) => ss[0] - Cs[0]));
        for (const [ks, os] of ts)(0, Os.I)(this.cues), this.cues.data.push({
          id: St.CuePoint,
          data: [{
            id: St.CueTime,
            data: Math.max(0, ks)
          }, ...os.map((Cs => ({
            id: St.CueTrackPositions,
            data: [{
              id: St.CueTrack,
              data: Cs.track.id
            }, {
              id: St.CueClusterPosition,
              data: ss
            }]
          })))]
        })
      }
      async onTrackClose(ss) {
        const Cs = await this.mutex.acquire(),
          ts = this.trackDatas.find((Cs => Cs.track === ss));
        ts && (ts.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), Cs()
      }
      async finalize() {
        const ss = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const Cs of this.trackDatas) Cs.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Os.I)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const ss = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(ss, 6);
          const Cs = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new wt(Cs), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Os.I)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        ss()
      }
    }
    const Bt = new Uint32Array(256);
    for (let Zt = 0; Zt < 256; Zt++) {
      let ss = Zt << 24;
      for (let Cs = 0; Cs < 8; Cs++) ss = 2147483648 & ss ? ss << 1 ^ 79764919 : ss << 1;
      Bt[Zt] = ss >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const bt = new Uint32Array(256);
    for (let Zt = 0; Zt < 256; Zt++) {
      let ss = Zt << 24;
      for (let Cs = 0; Cs < 8; Cs++) ss = 2147483648 & ss ? ss << 1 ^ 79764919 : ss << 1;
      bt[Zt] = ss >>> 0 & 4294967295
    }
    const ct = ss => {
        let Cs = 4294967295;
        for (let ts = 0; ts < ss.length; ts++) {
          const ks = ss[ts];
          Cs = (Cs << 8 ^ bt[Cs >>> 24 ^ ks]) >>> 0
        }
        return Cs
      },
      Kt = new Uint8Array(16);
    {
      const ss = (0, Os.pd)(Kt);
      Kt[0] = 0, ss.setUint16(1, 45069, !1), ss.setUint16(3, 1, !1), Kt[5] = 193, Kt[6] = 0, Kt[7] = 0, ss.setUint16(8, 1, !1), ss.setUint16(10, 61440, !1), ss.setUint32(12, ct(Kt.subarray(0, 12)), !1)
    }
    var Rt;
    ts(43227);
    ! function(ss) {
      ss[ss.PCM = 1] = "PCM", ss[ss.IEEE_FLOAT = 3] = "IEEE_FLOAT", ss[ss.ALAW = 6] = "ALAW", ss[ss.MULAW = 7] = "MULAW", ss[ss.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(Rt || (Rt = {}));
    ts(43229), ts(43240), ts(43162);
    class Lt {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((ss => os.m.includes(ss)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((ss => os.b.includes(ss)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((ss => os.j.includes(ss)))
      }
      _codecUnsupportedHint(ss) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class gt extends Lt {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(ss.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== ss.minimumFragmentDuration && (!(0, Os.Vb)(ss.minimumFragmentDuration) || ss.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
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
        return new Tt(ss, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class Ut extends gt {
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
        return [...os.m, ...os.e, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...os.j]
      }
      _codecUnsupportedHint(ss) {
        return (new Wt).getSupportedCodecs().includes(ss) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class yt extends gt {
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
        return [...os.m, ...os.e, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...os.j]
      }
    }
    class Wt extends gt {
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
        return [...os.m, ...os.b]
      }
      _codecUnsupportedHint(ss) {
        return (new Ut).getSupportedCodecs().includes(ss) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class it extends Lt {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.appendOnly && "boolean" !== typeof ss.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== ss.minimumClusterDuration && (!(0, Os.Vb)(ss.minimumClusterDuration) || ss.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== ss.onEbmlHeader && "function" !== typeof ss.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== ss.onSegmentHeader && "function" !== typeof ss.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== ss.onCluster && "function" !== typeof ss.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = ss
      }
      _createMuxer(ss) {
        return new Ft(ss, this)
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
        return [...os.m, ...os.e, ...os.i.filter((ss => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(ss))), ...os.j]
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
    class rt extends it {
      constructor(ss) {
        super(ss)
      }
      getSupportedCodecs() {
        return [...os.m.filter((ss => ["vp8", "vp9", "av1"].includes(ss))), ...os.b.filter((ss => ["opus", "vorbis"].includes(ss))), ...os.j]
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
        return (new it).getSupportedCodecs().includes(ss) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43162: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Xs
    });
    var ks = ts(43168),
      os = ts(43173),
      Es = ts(43178),
      Ps = ts(43240),
      Os = ts(43213),
      zs = ts(43210),
      hs = ts(43199),
      ps = ts(43227),
      xs = ts(43189);
    const Ds = ["video", "audio", "subtitle"];
    class qs {
      constructor(ss, Cs, ts, ks, os) {
        this.id = ss, this.output = Cs, this.type = ts, this.source = ks, this.metadata = os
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
        if (!(ss instanceof qs)) throw new TypeError("other must be an OutputTrack.");
        if (this === ss) return !1;
        const Cs = (0, ks.od)(this.metadata.group),
          ts = (0, ks.od)(ss.metadata.group);
        for (const ks of Cs) {
          if (this.type !== ss.type && ts.some((ss => ks === ss))) return !0;
          if (ts.some((ss => ks._pairedGroups.has(ss)))) return !0
        }
        return !1
      }
    }
    class fs extends qs {
      constructor(ss, Cs, ts, ks) {
        super(ss, Cs, "video", ts, ks)
      }
    }
    class Hs extends qs {
      constructor(ss, Cs, ts, ks) {
        super(ss, Cs, "audio", ts, ks)
      }
    }
    class Ts extends qs {
      constructor(ss, Cs, ts, ks) {
        super(ss, Cs, "subtitle", ts, ks)
      }
    }
    class Ms {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(ss) {
        if (!(ss instanceof Ms)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === ss) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(ss), ss._pairedGroups.add(this)
      }
    }
    const ws = ss => {
      if (!ss || "object" !== typeof ss) throw new TypeError("metadata must be an object.");
      if (void 0 !== ss.languageCode && !(0, ks.Jb)(ss.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== ss.name && "string" !== typeof ss.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== ss.disposition && (0, os.n)(ss.disposition), void 0 !== ss.maximumPacketCount && (!Number.isInteger(ss.maximumPacketCount) || ss.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== ss.bitrate && (!Number.isFinite(ss.bitrate) || ss.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== ss.averageBitrate && (!Number.isFinite(ss.averageBitrate) || ss.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== ss.group && !(ss.group instanceof Ms) && (!Array.isArray(ss.group) || ss.group.some((ss => !(ss instanceof Ms))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class Xs extends ks.i {
      get target() {
        const ss = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(ss);
        const Cs = this._getRootTarget();
        if ((0, ks._b)(Cs)) throw new TypeError(ss);
        return Cs
      }
      constructor(ss) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new Ms, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new ks.c, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (!(ss.format instanceof Es.l)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(ss.target instanceof Os.m || ss.target instanceof Os.j)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (ss.target instanceof Os.m && this._rememberTarget(ss.target), void 0 !== ss.initTarget && !(ss.initTarget instanceof Os.m) && "function" !== typeof ss.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== ss.onFinalize && "function" !== typeof ss.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = ss.format, this.oD = ss.target, this._onFinalize = ss.onFinalize ?? null, this._initTarget = ss.initTarget ?? null, this._initTarget instanceof Os.m && this._rememberTarget(this._initTarget), this._muxer = ss.format._createMuxer(this)
      }
      _getTargetValidated(ss) {
        (0, ks.I)(this.oD instanceof Os.j);
        const Cs = this.oD.getTarget(ss),
          ts = ss => {
            if (!(ss instanceof Os.m)) throw new TypeError("getTarget must return a Target.");
            return ss
          };
        return (0, ks._b)(Cs) ? Cs.then(ts) : ts(Cs)
      }
      async _getTarget(ss) {
        (0, ks.I)(this.oD instanceof Os.j);
        const Cs = await this._getTargetValidated(ss);
        return this._emit("target", {
          target: Cs,
          request: ss,
          isRoot: ss.isRoot
        }), "canceled" === this.state ? await Cs._close() : this._rememberTarget(Cs), Cs
      }
      _rememberTarget(ss) {
        this._unfinalizedTargets.add(ss), ss.on("finalized", (() => this._unfinalizedTargets.delete(ss)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, ks.I)(null !== this._initTarget), this._initTarget instanceof Os.m) return this._initTarget;
        const ss = await this._initTarget();
        return "canceled" === this.state ? await ss._close() : this._rememberTarget(ss), ss
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.oD instanceof Os.m) return this._emit("target", {
          target: this.oD,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.oD, this.oD;
        const ss = {
            path: this.oD.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          Cs = this._getTargetValidated(ss),
          ts = Cs => ("canceled" === this.state ? Cs._close() : this._rememberTarget(Cs), this._emit("target", {
            target: Cs,
            request: ss,
            isRoot: !0
          }), this._rootTarget = Cs, Cs);
        return (0, ks._b)(Cs) ? this._rootTargetPromise = Cs.then(ts) : ts(Cs)
      }
      _getRootWriter(ss) {
        return this._rootWriterPromise ??= (async () => {
          const Cs = await this._getRootTarget(),
            ts = new zs.d(Cs, "boolean" === typeof ss ? ss : ss(Cs));
          return ts.start(), ts
        })()
      }
      addVideoTrack(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ss instanceof Ps.s)) throw new TypeError("source must be a VideoSource.");
        if (ws(Cs), void 0 !== Cs.rotation && ![0, 90, 180, 270].includes(Cs.rotation)) throw new TypeError(`Invalid video rotation: ${Cs.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== Cs.flip && "boolean" !== typeof Cs.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== Cs.transformationMatrix && (!Array.isArray(Cs.transformationMatrix) || 9 !== Cs.transformationMatrix.length || !Cs.transformationMatrix.every((ss => Number.isFinite(ss))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== Cs.frameRate && (!Number.isFinite(Cs.frameRate) || Cs.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${Cs.frameRate}. Must be a positive number.`);
        if (void 0 !== Cs.hasOnlyKeyPackets && "boolean" !== typeof Cs.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== Cs.canBeTransparent && "boolean" !== typeof Cs.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== Cs.decoderConfig && (0, xs.Z)({
            decoderConfig: Cs.decoderConfig
          }, ss._codec), void 0 !== Cs.primingPacket) {
          if (!(Cs.primingPacket instanceof ps.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Cs.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const ts = {
          ...Cs
        };
        return ts.group ??= this.defaultTrackGroup, this._addTrack(new fs(this.tracks.length + 1, this, ss, ts))
      }
      addAudioTrack(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ss instanceof Ps.e)) throw new TypeError("source must be an AudioSource.");
        if (ws(Cs), void 0 !== Cs.decoderConfig && (0, xs.R)({
            decoderConfig: Cs.decoderConfig
          }, ss._codec), void 0 !== Cs.primingPacket) {
          if (!(Cs.primingPacket instanceof ps.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Cs.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const ts = {
          ...Cs
        };
        return ts.group ??= this.defaultTrackGroup, this._addTrack(new Hs(this.tracks.length + 1, this, ss, ts))
      }
      addSubtitleTrack(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ss instanceof Ps.o)) throw new TypeError("source must be a SubtitleSource.");
        ws(Cs);
        const ts = {
          ...Cs
        };
        return ts.group ??= this.defaultTrackGroup, this._addTrack(new Ts(this.tracks.length + 1, this, ss, ts))
      }
      setMetadataTags(ss) {
        if ((0, os.l)(ss), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = ss
      }
      _addTrack(ss) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (ss.source._connectedTrack) throw new Error("Source is already used for a track.");
        const Cs = this.format.getSupportedTrackCounts(),
          ts = this.tracks.reduce(((Cs, ts) => Cs + (ts.type === ss.type ? 1 : 0)), 0),
          ks = Cs[ss.type].max;
        if (ts === ks) throw new Error(0 === ks ? `${this.format._name} does not support ${ss.type} tracks.` : `${this.format._name} does not support more than ${ks} ${ss.type} track` + (1 === ks ? "" : "s") + ".");
        const os = Cs.total.max;
        if (this.tracks.length === os) throw new Error(`${this.format._name} does not support more than ${os} tracks` + (1 === os ? "" : "s") + " in total.");
        if (ss.isVideoTrack()) {
          const Cs = this.format.getSupportedVideoCodecs();
          if (0 === Cs.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(ss.source._codec));
          if (!Cs.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${Cs.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
        } else if (ss.isAudioTrack()) {
          const Cs = this.format.getSupportedAudioCodecs();
          if (0 === Cs.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(ss.source._codec));
          if (!Cs.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Cs.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
        } else if (ss.isSubtitleTrack()) {
          const Cs = this.format.getSupportedSubtitleCodecs();
          if (0 === Cs.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(ss.source._codec));
          if (!Cs.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Cs.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
        }
        return this.tracks.push(ss), ss.source._connectedTrack = ss, ss
      }
      hasEnoughTracks() {
        const ss = this.format.getSupportedTrackCounts();
        for (const ts of Ds) {
          if (this.tracks.reduce(((ss, Cs) => ss + (Cs.type === ts ? 1 : 0)), 0) < ss[ts].min) return !1
        }
        const Cs = ss.total.min;
        return !(this.tracks.length < Cs)
      }
      async start() {
        const ss = this.format.getSupportedTrackCounts();
        for (const ts of Ds) {
          const Cs = this.tracks.reduce(((ss, Cs) => ss + (Cs.type === ts ? 1 : 0)), 0),
            ks = ss[ts].min;
          if (Cs < ks) throw new Error(ks === ss[ts].max ? `${this.format._name} requires exactly ${ks} ${ts} track${1===ks?"":"s"}.` : `${this.format._name} requires at least ${ks} ${ts} track${1===ks?"":"s"}.`)
        }
        const Cs = ss.total.min;
        if (this.tracks.length < Cs) throw new Error(Cs === ss.total.max ? `${this.format._name} requires exactly ${Cs} track` + (1 === Cs ? "" : "s") + "." : `${this.format._name} requires at least ${Cs} track` + (1 === Cs ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (hs.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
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
        })() : void("finalized" === this.state && hs.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (hs.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const ss = await this._mutex.acquire();
          try {
            const ss = this.tracks.map((ss => ss.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(ss), await this._muxer.finalize(), this._rootWriterPromise) {
              const ss = await this._rootWriterPromise;
              ss.finalized || (await ss.flush(), await ss.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (Cs) {
            throw this.state = "canceled", Cs
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((ss => ss._close().catch((() => {}))))), this._unfinalizedTargets.clear(), ss()
          }
        })()
      }
    }
  },
  43227: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      d: () => os
    });
    var ks = ts(43168);
    const os = new Uint8Array(0);
    class Es {
      constructor(ss, Cs, ts, ks) {
        let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Ps = arguments.length > 5 ? arguments[5] : void 0,
          Os = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = ss, this.type = Cs, this.timestamp = ts, this.duration = ks, this.sequenceNumber = Es, ss === os && void 0 === Ps) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === Ps && (Ps = ss.byteLength), !(ss instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== Cs && "delta" !== Cs) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(ts)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(ks) || ks < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Es)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(Ps) || Ps < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== Os && ("object" !== typeof Os || !Os)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== Os?.alpha && !(Os.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== Os?.alphaByteLength && (!Number.isInteger(Os.alphaByteLength) || Os.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = Ps, this.sideData = Os ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === os
      }
      get microsecondTimestamp() {
        return Math.trunc(ks.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(ks.s * this.duration)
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
      static fromEncodedChunk(ss, Cs) {
        if (!(ss instanceof EncodedVideoChunk || ss instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const ts = new Uint8Array(ss.byteLength);
        return ss.copyTo(ts), new Es(ts, ss.type, ss.timestamp / 1e6, (ss.duration ?? 0) / 1e6, void 0, void 0, Cs)
      }
      clone(ss) {
        if (void 0 !== ss && ("object" !== typeof ss || null === ss)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== ss?.data && !(ss.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== ss?.type && "key" !== ss.type && "delta" !== ss.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== ss?.timestamp && !Number.isFinite(ss.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== ss?.duration && !Number.isFinite(ss.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== ss?.sequenceNumber && !Number.isFinite(ss.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== ss?.sideData && ("object" !== typeof ss.sideData || null === ss.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Es(ss?.data ?? this.data, ss?.type ?? this.type, ss?.timestamp ?? this.timestamp, ss?.duration ?? this.duration, ss?.sequenceNumber ?? this.sequenceNumber, this.byteLength, ss?.sideData ?? this.sideData)
      }
    }
  },
  43233: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => bs,
      f: () => qs,
      h: () => Ws,
      j: () => Us,
      m: () => Ss
    });
    var ks = ts(43168),
      os = ts(43199),
      Es = function(ss, Cs, ts) {
        if (null !== Cs && void 0 !== Cs) {
          if ("object" !== typeof Cs && "function" !== typeof Cs) throw new TypeError("Object expected.");
          var ks, os;
          if (ts) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            ks = Cs[Symbol.asyncDispose]
          }
          if (void 0 === ks) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            ks = Cs[Symbol.dispose], ts && (os = ks)
          }
          if ("function" !== typeof ks) throw new TypeError("Object not disposable.");
          os && (ks = function() {
            try {
              os.call(this)
            } catch (ss) {
              return Promise.reject(ss)
            }
          }), ss.stack.push({
            value: Cs,
            dispose: ks,
            async: ts
          })
        } else ts && ss.stack.push({
          async: !0
        });
        return Cs
      },
      Ps = function(ss) {
        return function(Cs) {
          function ts(ts) {
            Cs.error = Cs.hasError ? new ss(ts, Cs.error, "An error was suppressed during disposal.") : ts, Cs.hasError = !0
          }
          var ks, os = 0;
          return function ss() {
            for (; ks = Cs.stack.pop();) try {
              if (!ks.async && 1 === os) return os = 0, Cs.stack.push(ks), Promise.resolve().then(ss);
              if (ks.dispose) {
                var Es = ks.dispose.call(ks.value);
                if (ks.async) return os |= 2, Promise.resolve(Es).then(ss, (function(Cs) {
                  return ts(Cs), ss()
                }))
              } else os |= 1
            } catch (Ps) {
              ts(Ps)
            }
            if (1 === os) return Cs.hasError ? Promise.reject(Cs.error) : Promise.resolve();
            if (Cs.hasError) throw Cs.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(ss, Cs, ts) {
        var ks = new Error(ts);
        return ks.name = "SuppressedError", ks.error = ss, ks.suppressed = Cs, ks
      });
    (0, ks.Ac)();
    let Os = -1 / 0,
      zs = -1 / 0,
      hs = null;
    "undefined" !== typeof FinalizationRegistry && (hs = new FinalizationRegistry((ss => {
      const Cs = performance.now();
      "video" === ss.type ? (Cs - Os >= 1e3 && (os.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Os = Cs), "undefined" !== typeof VideoFrame && ss.data instanceof VideoFrame && ss.data.close()) : (Cs - zs >= 1e3 && (os.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), zs = Cs), "undefined" !== typeof AudioData && ss.data instanceof AudioData && ss.data.close())
    })));
    class ps {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const xs = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      Ds = new Set(xs);
    class qs {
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
        return Math.trunc(ks.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(ks.s * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(ss, Cs) {
        if (this._closed = !1, ss instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ss instanceof SharedArrayBuffer || ArrayBuffer.isView(ss)) {
          if (!Cs || "object" !== typeof Cs) throw new TypeError("init must be an object.");
          if (void 0 === Cs.format || !Ds.has(Cs.format)) throw new TypeError("init.format must be one of: " + xs.join(", "));
          if (!Number.isInteger(Cs.codedWidth) || Cs.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(Cs.codedHeight) || Cs.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== Cs.rotation && ![0, 90, 180, 270].includes(Cs.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Cs.flip && "boolean" !== typeof Cs.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Cs.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Cs.duration && (!Number.isFinite(Cs.duration) || Cs.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Cs.layout) {
            if (!Array.isArray(Cs.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const ss of Cs.layout) {
              if (!ss || "object" !== typeof ss || Array.isArray(ss)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(ss.offset) || ss.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(ss.stride) || ss.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== Cs.visibleRect && (0, ks.yd)(Cs.visibleRect, "init.visibleRect"), void 0 !== Cs.displayWidth && (!Number.isInteger(Cs.displayWidth) || Cs.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== Cs.displayHeight && (!Number.isInteger(Cs.displayHeight) || Cs.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== Cs.displayWidth !== (void 0 !== Cs.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = Cs.format, this.rotation = Cs.rotation ?? 0, this.flip = Cs.flip ?? !1, this.timestamp = Cs.timestamp, this.duration = Cs.duration ?? 0;
          const ts = Cs.layout ?? ns(Cs.format, Cs.codedWidth, Cs.codedHeight);
          let os = Cs.colorSpace ?? null;
          null === os && (os = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: Cs.visibleRect?.left ?? 0,
            top: Cs.visibleRect?.top ?? 0,
            width: Cs.visibleRect?.width ?? Cs.codedWidth,
            height: Cs.visibleRect?.height ?? Cs.codedHeight
          }, void 0 !== Cs.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Cs.displayWidth : Cs.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Cs.displayHeight : Cs.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = Cs._doNotCopy ? (0, ks.sd)(ss) : (0, ks.sd)(ss).slice(), this._layout = ts, this.colorSpace = new ws(os)
        } else if ("undefined" !== typeof VideoFrame && ss instanceof VideoFrame) {
          if (void 0 !== Cs?.rotation && ![0, 90, 180, 270].includes(Cs.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Cs?.flip && "boolean" !== typeof Cs.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== Cs?.timestamp && !Number.isFinite(Cs?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== Cs?.duration && (!Number.isFinite(Cs.duration) || Cs.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== Cs?.visibleRect && (0, ks.yd)(Cs.visibleRect, "init.visibleRect"), this._data = ss, this._layout = null, this.format = ss.format, this.visibleRect = {
            left: ss.visibleRect?.x ?? 0,
            top: ss.visibleRect?.y ?? 0,
            width: ss.visibleRect?.width ?? ss.codedWidth,
            height: ss.visibleRect?.height ?? ss.codedHeight
          }, this.rotation = Cs?.rotation ?? 0, this.flip = Cs?.flip ?? !1, this.squarePixelWidth = ss.displayWidth, this.squarePixelHeight = ss.displayHeight, this.timestamp = Cs?.timestamp ?? ss.timestamp / 1e6, this.duration = Cs?.duration ?? (ss.duration ?? 0) / 1e6, this.colorSpace = new ws(ss.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && ss instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && ss instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && ss instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && ss instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && ss instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && ss instanceof OffscreenCanvas) {
          if (!Cs || "object" !== typeof Cs) throw new TypeError("init must be an object.");
          if (void 0 !== Cs.rotation && ![0, 90, 180, 270].includes(Cs.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Cs.flip && "boolean" !== typeof Cs.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Cs.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Cs.duration && (!Number.isFinite(Cs.duration) || Cs.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Cs.visibleRect && (0, ks.yd)(Cs.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new qs(new VideoFrame(ss, {
            timestamp: Math.trunc(Cs.timestamp * ks.s),
            duration: Math.trunc((Cs.duration ?? 0) * ks.s) || void 0,
            visibleRect: Cs.visibleRect && {
              x: Cs.visibleRect.left,
              y: Cs.visibleRect.top,
              width: Cs.visibleRect.width,
              height: Cs.visibleRect.height
            }
          }), Cs);
          let ts = 0,
            os = 0;
          if ("naturalWidth" in ss ? (ts = ss.naturalWidth, os = ss.naturalHeight) : "videoWidth" in ss ? (ts = ss.videoWidth, os = ss.videoHeight) : "width" in ss && (ts = Number(ss.width), os = Number(ss.height)), !ts || !os) throw new TypeError("Could not determine dimensions.");
          const Es = Cs.visibleRect ?? {
              left: 0,
              top: 0,
              width: ts,
              height: os
            },
            Ps = new OffscreenCanvas(Es.width, Es.height),
            Os = Ps.getContext("2d", {
              alpha: (0, ks.Hb)(),
              willReadFrequently: !0
            });
          if (!Os) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          Os.drawImage(ss, -Es.left, -Es.top), this._data = Ps, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Es.width,
            height: Es.height
          }, this.squarePixelWidth = Es.width, this.squarePixelHeight = Es.height, this.rotation = Cs.rotation ?? 0, this.flip = Cs.flip ?? !1, this.timestamp = Cs.timestamp, this.duration = Cs.duration ?? 0, this.colorSpace = new ws({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(ss instanceof ps)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!Cs || "object" !== typeof Cs) throw new TypeError("init must be an object.");
          if (void 0 !== Cs.rotation && ![0, 90, 180, 270].includes(Cs.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Cs.flip && "boolean" !== typeof Cs.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Cs.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Cs.duration && (!Number.isFinite(Cs.duration) || Cs.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = ss, ss._referenceCount++, this.format = ss.getFormat(), null !== this.format && !xs.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: ss.getCodedWidth(),
              height: ss.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = ss.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = ss.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = Cs.rotation ?? 0, this.flip = Cs.flip ?? !1, this.timestamp = Cs.timestamp, this.duration = Cs.duration ?? 0, this.colorSpace = ss.getColorSpace()
        }
        this.encodeOptions = Cs?.encodeOptions ?? {}, this.pixelAspectRatio = (0, ks.fd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), hs?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, ks.I)(null !== this._data), this._data instanceof ps ? new qs(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : Xs(this._data) ? new qs(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, ks.I)(this._layout), new qs(this._data, {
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
        })) : new qs(this._data, {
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
        this._closed || (hs?.unregister(this), this._data instanceof ps ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Xs(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (us(ss), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ss.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (Xs(this._data)) return this._data.allocationSize(ss);
        return ls(this, ss).allocationSize
      }
      async copyTo(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, ks.zb)(ss)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (us(Cs), this._closed) throw new Error("VideoSample is closed.");
        if (null == (Cs.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, ks.I)(null !== this._data), Xs(this._data)) return this._data.copyTo(ss, Cs);
        if (Cs.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(Cs.format)) {
          if (!(this._data instanceof ps)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const ts = this.toVideoFrame(),
              ks = await ts.copyTo(ss, Cs);
            return ts.close(), ks
          } {
            const ts = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const ks = Es(ts, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, Cs.colorSpace ?? "srgb"), !1);
              if (!(ks instanceof qs)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(ks.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${ks.format}' instead.`);
              return await ks.copyTo(ss, Cs)
            } catch (Ds) {
              ts.error = Ds, ts.hasError = !0
            } finally {
              Ps(ts)
            }
          }
        }
        const ts = ls(this, Cs);
        (0, ks.I)(this.format);
        const os = (0, ks.sd)(ss);
        if (os.byteLength < ts.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${ts.allocationSize}, Available: ${os.byteLength}`);
        const Os = vs(this.format);
        let zs;
        if (this._data instanceof ps) {
          let ss = this._data.getDataPlanes();
          if ((0, ks._b)(ss) && (ss = await ss), !Array.isArray(ss) || ss.some((ss => !(ss.data instanceof Uint8Array) || !Number.isInteger(ss.stride) || ss.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          zs = ss
        } else if (this._data instanceof Uint8Array)(0, ks.I)(this._layout), (0, ks.I)(this._layout.length === Os.length), zs = this._layout.map(((ss, Cs) => {
          const ts = Math.ceil(this.codedHeight / Os[Cs].heightDivisor);
          return {
            data: this._data.subarray(ss.offset, ss.offset + ss.stride * ts),
            stride: ss.stride
          }
        }));
        else {
          const ss = this._data.getContext("2d");
          (0, ks.I)(ss);
          const Cs = ss.getImageData(0, 0, this.codedWidth, this.codedHeight);
          zs = [{
            data: (0, ks.sd)(Cs.data),
            stride: 4 * this.codedWidth
          }]
        }
        const hs = [],
          xs = Os.length;
        for (let ks = 0; ks < xs; ks++) {
          const ss = ts.computedLayouts[ks],
            Cs = zs[ks].stride,
            Es = zs[ks].data;
          let Ps = ss.sourceTop * Cs;
          Ps += ss.sourceLeftBytes;
          let Os = ss.destinationOffset;
          const ps = ss.sourceWidthBytes,
            xs = {
              offset: Os,
              stride: ss.destinationStride
            };
          for (let ts = 0; ts < ss.sourceHeight; ts++) {
            if (Ps + ps > Es.byteLength) throw new Error("Source buffer OOB read.");
            if (Os + ps > os.byteLength) throw new Error("Destination buffer OOB write.");
            const ts = Es.subarray(Ps, Ps + ps);
            os.set(ts, Os), Ps += Cs, Os += ss.destinationStride
          }
          hs.push(xs)
        }
        if (void 0 !== Cs.format) {
          const ss = this.format.startsWith("RGB") !== Cs.format.startsWith("RGB"),
            ks = this.format.includes("X") && Cs.format.includes("A");
          if (ss || ks)
            for (let Cs = 0; Cs < ts.allocationSize; Cs += 4) {
              if (ss) {
                const ss = os[Cs],
                  ts = os[Cs + 2];
                os[Cs] = ts, os[Cs + 2] = ss
              }
              ks && (os[Cs + 3] = 255)
            }
        }
        return hs
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, ks.I)(null !== this._data), this._data instanceof ps) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const ss = this._data.getDataPlanes();
          if ((0, ks._b)(ss)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const Cs = ss.reduce(((ss, Cs) => ss + Cs.data.byteLength), 0),
            ts = new Uint8Array(Cs);
          let os = 0;
          const Es = [];
          for (const ks of ss) ts.set(ks.data, os), Es.push(os), os += ks.data.byteLength;
          return new VideoFrame(ts, {
            format: this.format,
            layout: ss.map(((ss, Cs) => ({
              offset: Es[Cs],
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
        return Xs(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, ks.I)(this._layout), new VideoFrame(this._data, {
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
      draw(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        let hs = 0,
          ps = 0,
          xs = this.displayWidth,
          Ds = this.displayHeight,
          qs = 0,
          fs = 0,
          Hs = this.displayWidth,
          Ts = this.displayHeight;
        if (void 0 !== Es ? (hs = Cs, ps = ts, xs = ks, Ds = os, qs = Es, fs = Ps, void 0 !== Os ? (Hs = Os, Ts = zs) : (Hs = xs, Ts = Ds)) : (qs = Cs, fs = ts, void 0 !== ks && (Hs = ks, Ts = os)), !("undefined" !== typeof CanvasRenderingContext2D && ss instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ss instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(hs)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(ps)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(xs) || xs < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(Ds) || Ds < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(qs)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(fs)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(Hs) || Hs < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Ts) || Ts < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: hs,
          sy: ps,
          sWidth: xs,
          sHeight: Ds
        } = this._unmapSourceRegion(hs, ps, xs, Ds, this.rotation, this.flip));
        const Ms = this.toCanvasImageSource();
        ss.save();
        const ws = qs + Hs / 2,
          Xs = fs + Ts / 2;
        ss.translate(ws, Xs), this.flip && ss.scale(-1, 1), ss.rotate(this.rotation * Math.PI / 180);
        const As = this.rotation % 180 === 0 ? 1 : Hs / Ts;
        ss.scale(1 / As, As), ss.drawImage(Ms, hs, ps, xs, Ds, -Hs / 2, -Ts / 2, Hs, Ts), ss.restore()
      }
      drawWithFit(ss, Cs) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && ss instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ss instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Cs || "object" !== typeof Cs) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(Cs.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== Cs.rotation && ![0, 90, 180, 270].includes(Cs.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== Cs.flip && "boolean" !== typeof Cs.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== Cs.crop && Ss(Cs.crop, "options.");
        const ts = ss.canvas.width,
          ks = ss.canvas.height,
          os = Cs.rotation ?? this.rotation,
          Es = Cs.flip ?? this.flip,
          [Ps, Os] = os % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let zs, hs, ps, xs, Ds = Cs.crop;
        Ds && (Ds = As(Ds, Ps, Os));
        const {
          sx: qs,
          sy: fs,
          sWidth: Hs,
          sHeight: Ts
        } = this._unmapSourceRegion(Cs.crop?.left ?? 0, Cs.crop?.top ?? 0, Cs.crop?.width ?? Ps, Cs.crop?.height ?? Os, os, Es);
        if ("fill" === Cs.fit) zs = 0, hs = 0, ps = ts, xs = ks;
        else {
          const [ss, os] = Cs.crop ? [Cs.crop.width, Cs.crop.height] : [Ps, Os], Es = "contain" === Cs.fit ? Math.min(ts / ss, ks / os) : Math.max(ts / ss, ks / os);
          ps = ss * Es, xs = os * Es, zs = (ts - ps) / 2, hs = (ks - xs) / 2
        }
        ss.save();
        const Ms = os % 180 === 0 ? 1 : ps / xs;
        ss.translate(ts / 2, ks / 2), Es && ss.scale(-1, 1), ss.rotate(os * Math.PI / 180), ss.scale(1 / Ms, Ms), ss.translate(-ts / 2, -ks / 2), ss.drawImage(this.toCanvasImageSource(), qs, fs, Hs, Ts, zs, hs, ps, xs), ss.restore()
      }
      _unmapSourceRegion(ss, Cs, ts, ks, os, Es) {
        if (Es) {
          ss = (os % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - ss - ts
        }
        return 90 === os ? [ss, Cs, ts, ks] = [Cs, this.squarePixelHeight - ss - ts, ks, ts] : 180 === os ? [ss, Cs] = [this.squarePixelWidth - ss - ts, this.squarePixelHeight - Cs - ks] : 270 === os && ([ss, Cs, ts, ks] = [this.squarePixelWidth - Cs - ks, ss, ks, ts]), {
          sx: ss,
          sy: Cs,
          sWidth: ts,
          sHeight: ks
        }
      }
      _drawWithFitAndMipmapping(ss, Cs, ts) {
        const ks = ss.width,
          os = ss.height,
          [Es, Ps] = ts.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          Os = ts.crop ? ts.crop.width : Es,
          zs = ts.crop ? ts.crop.height : Ps;
        let hs = 0;
        2 * ks < Os && 2 * os < zs && (hs = Math.floor(Math.log2(Math.min(Os / ks, zs / os))));
        const ps = ks * 2 ** hs,
          xs = os * 2 ** hs,
          {
            canvas: Ds,
            context: qs,
            isNew: fs
          } = hs > 0 ? Ms(ps, xs) : {
            canvas: ss,
            context: Cs,
            isNew: ts.targetIsFresh
          };
        qs.imageSmoothingQuality = "high", ts.fillBlack ? (qs.fillStyle = "black", qs.fillRect(0, 0, ps, xs)) : fs || qs.clearRect(0, 0, ps, xs), this.drawWithFit(qs, {
          fit: ts.fit,
          rotation: ts.rotation,
          flip: ts.flip,
          crop: ts.crop
        }), qs.globalCompositeOperation = "copy";
        for (let Hs = hs; Hs > 1; Hs--) {
          const ss = ks * 2 ** Hs,
            Cs = os * 2 ** Hs;
          qs.drawImage(Ds, 0, 0, ss, Cs, 0, 0, ss / 2, Cs / 2)
        }
        qs.globalCompositeOperation = "source-over", hs > 0 && (Cs.imageSmoothingQuality = "high", Cs.globalCompositeOperation = "copy", Cs.drawImage(Ds, 0, 0, 2 * ks, 2 * os, 0, 0, ks, os), Cs.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, ks.I)(null !== this._data), this._data instanceof ps || this._data instanceof Uint8Array) {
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
        if (void 0 !== ss.crop && Ss(ss.crop, "options."), void 0 !== ss.alpha && !["keep", "discard"].includes(ss.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: Cs,
          flip: ts
        } = (0, ks.eb)(this.rotation, this.flip, ss.rotate ?? 0, ss.flip ?? !1), [os, Es] = Cs % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Ps = ss.crop;
        Ps && (Ps = As(Ps, os, Es));
        const Os = Ps ? Ps.width : os,
          zs = Ps ? Ps.height : Es,
          hs = Os / zs;
        let ps, xs;
        void 0 !== ss.width && void 0 === ss.height ? (ps = ss.width, xs = ps / hs) : void 0 === ss.width && void 0 !== ss.height ? (xs = ss.height, ps = xs * hs) : void 0 !== ss.width && void 0 !== ss.height ? (ps = ss.width, xs = ss.height) : (ps = Os, xs = zs), ps = (0, ks.Tc)(ps, ss.roundDimensionsTo ?? 1), xs = (0, ks.Tc)(xs, ss.roundDimensionsTo ?? 1);
        const Ds = {
          width: ps,
          height: xs,
          fit: ss.fit ?? "fill",
          rotation: Cs,
          flip: ts,
          crop: Ps ?? {
            left: 0,
            top: 0,
            width: os,
            height: Es
          },
          alpha: ss.alpha ?? "keep"
        };
        for (const qs of fs) {
          let ss = qs(this, Ds);
          if ((0, ks._b)(ss) && (ss = await ss), null !== ss) return ss
        }
        const {
          canvas: Hs,
          context: Ts,
          isNew: ws
        } = Ms(Ds.width, Ds.height);
        return this._drawWithFitAndMipmapping(Hs, Ts, {
          fit: Ds.fit,
          rotation: Ds.rotation,
          flip: Ds.flip,
          crop: Ds.crop,
          targetIsFresh: ws,
          fillBlack: "discard" === Ds.alpha
        }), new qs(Hs, {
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
    const fs = [],
      Hs = [];
    let Ts = 0;
    const Ms = (ss, Cs) => {
      for (const ks of Hs)
        if (ks.canvas.width === ss && ks.canvas.height === Cs) return ks.age = Ts++, {
          canvas: ks.canvas,
          context: ks.context,
          isNew: !1
        };
      let ts;
      if ("undefined" !== typeof OffscreenCanvas) ts = new OffscreenCanvas(ss, Cs);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        ts = document.createElement("canvas"), ts.width = ss, ts.height = Cs
      }
      const os = ts.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!os) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return Hs.length >= 3 && Hs.splice((0, ks.B)(Hs, (ss => ss.age)), 1), Hs.push({
        canvas: ts,
        context: os,
        age: Ts++
      }), {
        canvas: ts,
        context: os,
        isNew: !0
      }
    };
    class ws {
      constructor(ss) {
        if (void 0 !== ss) {
          if (!ss || "object" !== typeof ss) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const Cs = Object.keys(ks.f);
          if (null != ss.primaries && !Cs.includes(ss.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${Cs.join(", ")}.`);
          const ts = Object.keys(ks.u);
          if (null != ss.transfer && !ts.includes(ss.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${ts.join(", ")}.`);
          const os = Object.keys(ks.l);
          if (null != ss.matrix && !os.includes(ss.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${os.join(", ")}.`);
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
    const Xs = ss => "undefined" !== typeof VideoFrame && ss instanceof VideoFrame,
      As = (ss, Cs, ts) => {
        const os = Math.min(ss.left, Cs),
          Es = Math.min(ss.top, ts),
          Ps = Math.min(ss.width, Cs - os),
          Os = Math.min(ss.height, ts - Es);
        return (0, ks.I)(Ps >= 0), (0, ks.I)(Os >= 0), {
          left: os,
          top: Es,
          width: Ps,
          height: Os
        }
      },
      Ss = (ss, Cs) => {
        if (!ss || "object" !== typeof ss) throw new TypeError(Cs + "crop, when provided, must be an object.");
        if (!Number.isInteger(ss.left) || ss.left < 0) throw new TypeError(Cs + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(ss.top) || ss.top < 0) throw new TypeError(Cs + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(ss.width) || ss.width < 0) throw new TypeError(Cs + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(ss.height) || ss.height < 0) throw new TypeError(Cs + "crop.height must be a non-negative integer.")
      },
      us = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.colorSpace && !["display-p3", "srgb"].includes(ss.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== ss.format && "string" !== typeof ss.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== ss.layout) {
          if (!Array.isArray(ss.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const Cs of ss.layout) {
            if (!Cs || "object" !== typeof Cs) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(Cs.offset) || Cs.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(Cs.stride) || Cs.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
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
      ns = (ss, Cs, ts) => {
        const ks = vs(ss),
          os = [];
        let Es = 0;
        for (const Ps of ks) {
          const ss = Math.ceil(Cs / Ps.widthDivisor),
            ks = Math.ceil(ts / Ps.heightDivisor),
            Os = ss * Ps.sampleBytes,
            zs = Os * ks;
          os.push({
            offset: Es,
            stride: Os
          }), Es += zs
        }
        return os
      },
      vs = ss => {
        const Cs = (ss, Cs, ts, ks, os) => {
          const Es = [{
            sampleBytes: ss,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: Cs,
            widthDivisor: ts,
            heightDivisor: ks
          }, {
            sampleBytes: Cs,
            widthDivisor: ts,
            heightDivisor: ks
          }];
          return os && Es.push({
            sampleBytes: ss,
            widthDivisor: 1,
            heightDivisor: 1
          }), Es
        };
        switch (ss) {
          case "I420":
            return Cs(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return Cs(2, 2, 2, 2, !1);
          case "I420A":
            return Cs(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return Cs(2, 2, 2, 2, !0);
          case "I422":
            return Cs(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return Cs(2, 2, 2, 1, !1);
          case "I422A":
            return Cs(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return Cs(2, 2, 2, 1, !0);
          case "I444":
            return Cs(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return Cs(2, 2, 1, 1, !1);
          case "I444A":
            return Cs(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return Cs(2, 2, 1, 1, !0);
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
            (0, ks.F)(ss), (0, ks.I)(!1)
        }
      },
      ls = (ss, Cs) => {
        const ts = {
            left: 0,
            top: 0,
            width: ss.codedWidth,
            height: ss.codedHeight
          },
          ks = Cs.rect,
          os = Vs(ts, ks, ss.codedWidth, ss.codedHeight, ss.format),
          Es = Cs.layout;
        let Ps;
        if (Cs.format && Cs.format !== ss.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Cs.format)) throw new Error("NotSupportedError: Invalid destination format.");
          Ps = Cs.format
        } else Ps = ss.format;
        return as(os, Ps, Es)
      },
      Vs = (ss, Cs, ts, ks, os) => {
        const Es = {
          ...ss
        };
        if (void 0 !== Cs) {
          if (0 === Cs.width || 0 === Cs.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((Cs.x || 0) + (Cs.width || 0) > ts) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((Cs.y || 0) + (Cs.height || 0) > ks) throw new TypeError("visibleRect exceeds codedHeight.");
          Es.x = Cs.x || 0, Es.y = Cs.y || 0, Es.width = Cs.width || 0, Es.height = Cs.height || 0
        }
        if (!Gs(os, Es)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Es
      },
      Gs = (ss, Cs) => {
        if (null === ss) return !0;
        const ts = vs(ss);
        for (let ks = 0; ks < ts.length; ks++) {
          const ss = ts[ks],
            os = ss.widthDivisor,
            Es = ss.heightDivisor;
          if ((Cs.x || 0) % os !== 0) return !1;
          if ((Cs.y || 0) % Es !== 0) return !1
        }
        return !0
      },
      as = (ss, Cs, ts) => {
        const ks = vs(Cs),
          os = ks.length;
        if (void 0 !== ts && ts.length !== os) throw new TypeError(`Layout must have ${os} planes.`);
        let Es = 0;
        const Ps = [],
          Os = [];
        for (let zs = 0; zs < os; zs++) {
          const Cs = ks[zs],
            os = Cs.sampleBytes,
            hs = Cs.widthDivisor,
            ps = Cs.heightDivisor,
            xs = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (xs.sourceTop = Math.ceil(Math.trunc(ss.y || 0) / ps), xs.sourceHeight = Math.ceil(Math.trunc(ss.height || 0) / ps), xs.sourceLeftBytes = Math.floor(Math.trunc(ss.x || 0) / hs) * os, xs.sourceWidthBytes = Math.floor(Math.trunc(ss.width || 0) / hs) * os, void 0 !== ts) {
            const ss = ts[zs];
            if (ss.stride < xs.sourceWidthBytes) throw new TypeError(`Stride for plane ${zs} is too small.`);
            xs.destinationOffset = ss.offset, xs.destinationStride = ss.stride
          } else xs.destinationOffset = Es, xs.destinationStride = xs.sourceWidthBytes;
          const Ds = xs.destinationStride * xs.sourceHeight + xs.destinationOffset;
          if (Ds > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          Os.push(Ds), Es = Math.max(Es, Ds);
          for (let ss = 0; ss < zs; ss++) {
            const Cs = Ps[ss];
            if (!(Os[zs] <= Cs.destinationOffset || Os[ss] <= xs.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          Ps.push(xs)
        }
        return {
          allocationSize: Es,
          computedLayouts: Ps
        }
      },
      Fs = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Bs {
      constructor() {
        this._referenceCount = 0
      }
    }
    class bs {
      get microsecondTimestamp() {
        return Math.trunc(ks.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(ks.s * this.duration)
      }
      constructor(ss) {
        if (this._closed = !1, gs(ss)) {
          if (null === ss.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = ss, this.format = ss.format, this.sampleRate = ss.sampleRate, this.numberOfFrames = ss.numberOfFrames, this.numberOfChannels = ss.numberOfChannels, this.timestamp = ss.timestamp / 1e6, this.duration = ss.numberOfFrames / ss.sampleRate
        } else if (ss instanceof Bs) {
          if (this._data = ss, ss._referenceCount++, this.format = ss.getFormat(), !Fs.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = ss.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = ss.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = ss.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = ss.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!ss || "object" !== typeof ss) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!Fs.has(ss.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(ss.sampleRate) || ss.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(ss.numberOfChannels) || 0 === ss.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(ss?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const Cs = ss.data.byteLength / (cs(ss.format) * ss.numberOfChannels);
          if (!Number.isInteger(Cs)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let ts;
          if (this.format = ss.format, this.sampleRate = ss.sampleRate, this.numberOfFrames = Cs, this.numberOfChannels = ss.numberOfChannels, this.timestamp = ss.timestamp, this.duration = Cs / ss.sampleRate, ss.data instanceof ArrayBuffer) ts = new Uint8Array(ss.data);
          else {
            if (!ArrayBuffer.isView(ss.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            ts = new Uint8Array(ss.data.buffer, ss.data.byteOffset, ss.data.byteLength)
          }
          const ks = this.numberOfFrames * this.numberOfChannels * cs(this.format);
          if (ts.byteLength < ks) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = ts
        }
        hs?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(ss) {
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ss.planeIndex) || ss.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ss.format && !Fs.has(ss.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ss.frameOffset && (!Number.isInteger(ss.frameOffset) || ss.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ss.frameCount && (!Number.isInteger(ss.frameCount) || ss.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Cs = ss.format ?? this.format,
          ts = ss.frameOffset ?? 0;
        if (ts >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const ks = void 0 !== ss.frameCount ? ss.frameCount : this.numberOfFrames - ts;
        if (ks > this.numberOfFrames - ts) throw new RangeError("frameCount out of range");
        const os = cs(Cs),
          Es = Ks(Cs);
        if (Es && ss.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Es && 0 !== ss.planeIndex) throw new RangeError("planeIndex out of range");
        return (Es ? ks : ks * this.numberOfChannels) * os
      }
      copyTo(ss, Cs) {
        if (!(0, ks.zb)(ss)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!Cs || "object" !== typeof Cs) throw new TypeError("options must be an object.");
        if (!Number.isInteger(Cs.planeIndex) || Cs.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== Cs.format && !Fs.has(Cs.format)) throw new TypeError("Invalid format.");
        if (void 0 !== Cs.frameOffset && (!Number.isInteger(Cs.frameOffset) || Cs.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== Cs.frameCount && (!Number.isInteger(Cs.frameCount) || Cs.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: ts,
          frameCount: os,
          frameOffset: Es
        } = Cs;
        let {
          planeIndex: Ps
        } = Cs, Os = this.format;
        const zs = ts ?? this.format;
        if (!zs) throw new Error("Destination format not determined");
        const hs = this.numberOfFrames,
          ps = this.numberOfChannels,
          xs = Es ?? 0;
        if (xs >= hs) throw new RangeError("frameOffset out of range");
        const Ds = void 0 !== os ? os : hs - xs;
        if (Ds > hs - xs) throw new RangeError("frameCount out of range");
        const qs = cs(zs),
          fs = Ks(zs);
        if (fs && Ps >= ps) throw new RangeError("planeIndex out of range");
        if (!fs && 0 !== Ps) throw new RangeError("planeIndex out of range");
        const Hs = (fs ? Ds : Ds * ps) * qs;
        if (ss.byteLength < Hs) throw new RangeError("Destination buffer is too small");
        const Ts = (0, ks.pd)(ss),
          Ms = Ls(zs);
        if (gs(this._data)) {
          if ((0, ks.bc)() && ps > 2 && zs !== Os) return void ys(this._data, Ts, Os, zs, ps, Ps, xs, Ds);
          try {
            return void this._data.copyTo(ss, {
              planeIndex: Ps,
              frameOffset: xs,
              frameCount: Ds,
              format: zs
            })
          } catch (ns) {
            if ("f32-planar" === zs) throw ns;
            Os = "f32-planar"
          }
        }
        const ws = Rs(Os),
          Xs = cs(Os),
          As = Ks(Os);
        let Ss;
        if (this._data instanceof Bs) {
          const ss = ss => {
            const Cs = this._data.getDataPlane(ss);
            if (!(Cs instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const ts = hs * Xs * (As ? 1 : ps);
            if (Cs.byteLength !== ts) throw new TypeError(`Data plane ${ss} has invalid size. Expected exactly ${ts} bytes, got ${Cs.byteLength} bytes.`);
            return Cs
          };
          if (As)
            if (fs) Ss = ss(Ps), Ps = 0;
            else {
              Ss = new Uint8Array(hs * Xs * ps);
              for (let Cs = 0; Cs < ps; Cs++) {
                const ts = ss(Cs);
                Ss.set(ts, Cs * hs * Xs)
              }
            }
          else Ss = ss(0)
        } else if (this._data instanceof Uint8Array) Ss = this._data;
        else if ((0, ks.I)("f32-planar" === Os), fs) Ss = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: Ps
        })), this._data.copyTo(Ss, {
          format: "f32-planar",
          planeIndex: Ps
        }), Ps = 0;
        else {
          Ss = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * ps);
          for (let ss = 0; ss < ps; ss++) this._data.copyTo(Ss.subarray(ss * hs * Xs, (ss + 1) * hs * Xs), {
            format: "f32-planar",
            planeIndex: ss
          })
        }
        const us = (0, ks.pd)(Ss);
        for (let ks = 0; ks < Ds; ks++)
          if (fs) {
            let ss;
            ss = As ? (Ps * hs + (ks + xs)) * Xs : ((ks + xs) * ps + Ps) * Xs;
            Ms(Ts, ks * qs, ws(us, ss))
          } else
            for (let ss = 0; ss < ps; ss++) {
              let Cs;
              Cs = As ? (ss * hs + (ks + xs)) * Xs : ((ks + xs) * ps + ss) * Xs;
              Ms(Ts, (ks * ps + ss) * qs, ws(us, Cs))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Bs) {
          const ss = new bs(this._data);
          return ss.setTimestamp(this.timestamp), ss
        }
        if (gs(this._data)) {
          const ss = new bs(this._data.clone());
          return ss.setTimestamp(this.timestamp), ss
        }
        return new bs({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(ss) || ss < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(Cs) || Cs < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (ss > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (Cs > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (Cs < ss) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const ts = Cs - ss,
          ks = cs(this.format);
        let os;
        if (Ks(this.format)) {
          const Cs = ts * ks;
          if (os = new Uint8Array(Cs * this.numberOfChannels), ts > 0)
            for (let ks = 0; ks < this.numberOfChannels; ks++) this.copyTo(os.subarray(ks * Cs, (ks + 1) * Cs), {
              planeIndex: ks,
              format: this.format,
              frameOffset: ss,
              frameCount: ts
            })
        } else os = new Uint8Array(ts * this.numberOfChannels * ks), ts > 0 && this.copyTo(os, {
          planeIndex: 0,
          format: this.format,
          frameOffset: ss,
          frameCount: ts
        });
        return new bs({
          data: os,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + ss / this.sampleRate
        })
      }
      close() {
        this._closed || (hs?.unregister(this), this._data instanceof Bs ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : gs(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Bs ? this._createAudioDataFromData() : gs(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (Ks(this.format)) {
          const ss = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            Cs = new ArrayBuffer(ss * this.numberOfChannels);
          for (let ts = 0; ts < this.numberOfChannels; ts++) this.copyTo(new Uint8Array(Cs, ts * ss, ss), {
            planeIndex: ts,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: Cs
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
          Cs = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let ts = 0; ts < this.numberOfChannels; ts++) this.copyTo(Cs, {
          planeIndex: ts,
          format: "f32-planar"
        }), ss.copyToChannel(Cs, ts);
        return ss
      }
      setTimestamp(ss) {
        if (!Number.isFinite(ss)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ss
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(ss, Cs) {
        if (!(ss instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const ts = ss.numberOfChannels,
          ks = ss.sampleRate,
          os = ss.length,
          Es = Math.floor(24e4 / ts);
        let Ps = 0,
          Os = os;
        for (; Os > 0;) {
          const os = Math.min(Es, Os),
            zs = new Float32Array(ts * os);
          for (let Cs = 0; Cs < ts; Cs++) ss.copyFromChannel(zs.subarray(Cs * os, (Cs + 1) * os), Cs, Ps);
          yield new bs({
            format: "f32-planar",
            sampleRate: ks,
            numberOfFrames: os,
            numberOfChannels: ts,
            timestamp: Cs + Ps / ks,
            data: zs
          }), Ps += os, Os -= os
        }
      }
      static fromAudioBuffer(ss, Cs) {
        if (!(ss instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const ts = ss.numberOfChannels,
          ks = ss.sampleRate,
          os = ss.length,
          Es = Math.floor(24e4 / ts);
        let Ps = 0,
          Os = os;
        const zs = [];
        for (; Os > 0;) {
          const os = Math.min(Es, Os),
            hs = new Float32Array(ts * os);
          for (let Cs = 0; Cs < ts; Cs++) ss.copyFromChannel(hs.subarray(Cs * os, (Cs + 1) * os), Cs, Ps);
          const ps = new bs({
            format: "f32-planar",
            sampleRate: ks,
            numberOfFrames: os,
            numberOfChannels: ts,
            timestamp: Cs + Ps / ks,
            data: hs
          });
          zs.push(ps), Ps += os, Os -= os
        }
        return zs
      }
    }
    const cs = ss => {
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
      Ks = ss => {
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
      Rs = ss => {
        switch (ss) {
          case "u8":
          case "u8-planar":
            return (ss, Cs) => (ss.getUint8(Cs) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (ss, Cs) => ss.getInt16(Cs, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (ss, Cs) => ss.getInt32(Cs, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (ss, Cs) => ss.getFloat32(Cs, !0)
        }
      },
      Ls = ss => {
        switch (ss) {
          case "u8":
          case "u8-planar":
            return (ss, Cs, ts) => ss.setUint8(Cs, (0, ks.W)(Math.round(128 * ts) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (ss, Cs, ts) => ss.setInt16(Cs, (0, ks.W)(Math.round(32768 * ts), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (ss, Cs, ts) => ss.setInt32(Cs, (0, ks.W)(Math.round(2147483648 * ts), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (ss, Cs, ts) => ss.setFloat32(Cs, ts, !0)
        }
      },
      gs = ss => "undefined" !== typeof AudioData && ss instanceof AudioData,
      Us = ss => {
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
      ys = (ss, Cs, ts, os, Es, Ps, Os, zs) => {
        const hs = Rs(ts),
          ps = Ls(os),
          xs = cs(ts),
          Ds = cs(os),
          qs = Ks(ts);
        if (Ks(os))
          if (qs) {
            const os = new ArrayBuffer(zs * xs),
              Es = (0, ks.pd)(os);
            ss.copyTo(os, {
              planeIndex: Ps,
              frameOffset: Os,
              frameCount: zs,
              format: ts
            });
            for (let ss = 0; ss < zs; ss++) {
              ps(Cs, ss * Ds, hs(Es, ss * xs))
            }
          } else {
            const os = new ArrayBuffer(zs * Es * xs),
              qs = (0, ks.pd)(os);
            ss.copyTo(os, {
              planeIndex: 0,
              frameOffset: Os,
              frameCount: zs,
              format: ts
            });
            for (let ss = 0; ss < zs; ss++) {
              ps(Cs, ss * Ds, hs(qs, (ss * Es + Ps) * xs))
            }
          }
        else if (qs) {
          const os = new ArrayBuffer(zs * xs),
            Ps = (0, ks.pd)(os);
          for (let ks = 0; ks < Es; ks++) {
            ss.copyTo(os, {
              planeIndex: ks,
              frameOffset: Os,
              frameCount: zs,
              format: ts
            });
            for (let ss = 0; ss < zs; ss++) {
              ps(Cs, (ss * Es + ks) * Ds, hs(Ps, ss * xs))
            }
          }
        } else {
          const os = new ArrayBuffer(zs * Es * xs),
            Ps = (0, ks.pd)(os);
          ss.copyTo(os, {
            planeIndex: 0,
            frameOffset: Os,
            frameCount: zs,
            format: ts
          });
          for (let ss = 0; ss < zs; ss++)
            for (let ts = 0; ts < Es; ts++) {
              const ks = ss * Es + ts;
              ps(Cs, ks * Ds, hs(Ps, ks * xs))
            }
        }
      },
      Ws = (ss, Cs) => {
        const ts = ss.allocationSize({
            format: Cs,
            planeIndex: 0
          }),
          ks = new ArrayBuffer(ts);
        return ss.copyTo(ks, {
          format: Cs,
          planeIndex: 0
        }), new bs({
          data: ks,
          format: Cs,
          numberOfChannels: ss.numberOfChannels,
          sampleRate: ss.sampleRate,
          timestamp: ss.timestamp,
          duration: ss.duration
        })
      }
  },
  43204: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      e: () => hs,
      f: () => Es,
      g: () => zs
    });
    const ks = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      os = /^WEBVTT(.|\n)*?\n{2}/,
      Es = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class Ps {
      constructor(ss) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = ss
      }
      parse(ss) {
        let Cs;
        if (ss = ss.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), ks.lastIndex = 0, !this.preambleText) {
          if (!os.test(ss)) throw new Error("WebVTT preamble incorrect.");
          Cs = ks.exec(ss);
          const ts = ss.slice(0, Cs?.index ?? ss.length).trimEnd();
          if (!ts) throw new Error("No WebVTT preamble provided.");
          this.preambleText = ts, Cs && (ss = ss.slice(Cs.index), ks.lastIndex = 0)
        }
        for (; Cs = ks.exec(ss);) {
          const ts = ss.slice(0, Cs.index),
            os = Cs[1],
            Es = Cs.index + Cs[0].length,
            Ps = ss.indexOf("\n", Es) + 1,
            Os = ss.slice(Es, Ps).trim();
          let hs = ss.indexOf("\n\n", Es); - 1 === hs && (hs = ss.length);
          const ps = zs(Cs[2]),
            xs = zs(Cs[3]) - ps,
            Ds = ss.slice(Ps, hs).trim();
          ss = ss.slice(hs).trimStart(), ks.lastIndex = 0;
          const qs = {
              timestamp: ps / 1e3,
              duration: xs / 1e3,
              text: Ds,
              identifier: os,
              settings: Os,
              notes: ts
            },
            fs = {};
          this.preambleEmitted || (fs.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(qs, fs)
        }
      }
    }
    const Os = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      zs = ss => {
        const Cs = Os.exec(ss);
        if (!Cs) throw new Error("Expected match.");
        return 36e5 * Number(Cs[1] || "0") + 6e4 * Number(Cs[2]) + 1e3 * Number(Cs[3]) + Number(Cs[4])
      },
      hs = ss => {
        const Cs = Math.floor(ss / 36e5),
          ts = Math.floor(ss % 36e5 / 6e4),
          ks = Math.floor(ss % 6e4 / 1e3),
          os = ss % 1e3;
        return Cs.toString().padStart(2, "0") + ":" + ts.toString().padStart(2, "0") + ":" + ks.toString().padStart(2, "0") + "." + os.toString().padStart(3, "0")
      }
  },
  43213: (ss, Cs, ts) => {
    var ks;
    ts.d(Cs, {
      e: () => hs,
      g: () => ps,
      j: () => Ds,
      m: () => Ps
    });
    var os = ts(43219),
      Es = ts(43168);
    "undefined" !== typeof(ks || (ks = ts.t(os, 2))) && (ks || (ks = ts.t(os, 2)));
    class Ps extends Es.i {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(ss) {
        !1 !== this._monotonicity && (this._monotonicity = ss)
      }
      _dispatchWrite(ss, Cs) {
        this.onwrite?.(ss, Cs), this._emit("write", {
          start: ss,
          end: Cs
        })
      }
      slice(ss) {
        if (!Number.isInteger(ss) || ss < 0) throw new TypeError("offset must be a non-negative integer.");
        return new xs(this, ss)
      }
    }
    const Os = 65536,
      zs = 2 ** 32;
    class hs extends Ps {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !ss || "object" !== typeof ss) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== ss.onFinalize && "function" !== typeof ss.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = ss, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(Os, {
            maxByteLength: zs
          })
        } catch {
          this._buffer = new ArrayBuffer(Os), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(Os);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(ss) {
        let Cs = this._buffer.byteLength;
        for (; Cs < ss;) Cs *= 2;
        if (Cs !== this._buffer.byteLength) {
          if (Cs > zs) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(Cs);
          else {
            const ss = new ArrayBuffer(Cs),
              ts = new Uint8Array(ss);
            ts.set(this._bytes, 0), this._buffer = ss, this._bytes = ts
          }
        }
      }
      _start() {}
      _write(ss, Cs) {
        this._ensureSize(Cs + ss.byteLength), this._bytes.set(ss, Cs), this._maxPos = Math.max(this._maxPos, Cs + ss.byteLength), this._dispatchWrite(Cs, Cs + ss.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(ss, Cs) {
        return this._bytes.slice(ss, Cs)
      }
    }
    class ps extends Ps {
      _start() {}
      _write(ss, Cs) {
        this._dispatchWrite(Cs, Cs + ss.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class xs extends Ps {
      constructor(ss, Cs) {
        super(), this._baseTarget = ss, this._offset = Cs
      }
      _start() {}
      _write(ss, Cs) {
        this._baseTarget._write(ss, this._offset + Cs), this._dispatchWrite(Cs, Cs + ss.byteLength)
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
    class Ds {
      constructor(ss, Cs) {
        if (this.rootPath = ss, this.getTarget = Cs, "string" !== typeof ss) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof Cs) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43201: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks
    });
    const ks = "Mediabunny v1.61.3"
  },
  43210: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os
    });
    var ks = ts(43168);
    class os {
      constructor(ss, Cs) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, ss._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = ss, ss._setMonotonicity(Cs), ss._writerAcquired = !0
      }
      start() {
        (0, ks.I)(!this.started), this.target._start(), this.started = !0
      }
      write(ss) {
        (0, ks.I)(this.started && !this.finalized), this.maybeTrackWrites(ss), this.target._write(ss, this.pos), this.pos += ss.byteLength
      }
      seek(ss) {
        this.pos = ss
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, ks.I)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, ks.I)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(ss) {
        if (!this.trackedWrites) return;
        let Cs = this.getPos();
        if (Cs < this.trackedStart) {
          if (Cs + ss.byteLength <= this.trackedStart) return;
          ss = ss.subarray(this.trackedStart - Cs), Cs = 0
        }
        const ts = Cs + ss.byteLength - this.trackedStart;
        let ks = this.trackedWrites.byteLength;
        for (; ks < ts;) ks *= 2;
        if (ks !== this.trackedWrites.byteLength) {
          const ss = new Uint8Array(ks);
          ss.set(this.trackedWrites, 0), this.trackedWrites = ss
        }
        this.trackedWrites.set(ss, Cs - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, Cs + ss.byteLength)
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