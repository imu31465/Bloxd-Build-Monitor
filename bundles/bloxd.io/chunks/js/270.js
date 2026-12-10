/*! For license information please see usu52f.270.5c950fea.chunk.js.LICENSE.txt */
export const id = 270;
export const ids = [270];
export const modules = {
  43928: (ss, ws, Gs) => {
    function us() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function ns(ss) {
      return ss instanceof Uint8Array && (!us() || !Buffer.isBuffer(ss))
    }

    function cs(ss) {
      return ss instanceof ArrayBuffer
    }

    function Es(ss) {
      return !!us() && Buffer.isBuffer(ss)
    }
    var Ks = Gs(43934).e,
      bs = Gs(43941).c,
      os = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    ws.b = function(ss) {
      if (!ns(ss) && !cs(ss) && !Es(ss)) throw new TypeError(os);
      var ws = !1,
        Gs = !1;
      ns(ss) ? ws = !0 : cs(ss) && (Gs = !0, ss = new Uint8Array(ss));
      var us, Ks, Zs, Us = new bs(ss),
        Ps = Us.maxCompressedLength();
      if (ws ? (us = new Uint8Array(Ps), Zs = Us.compressToBuffer(us)) : Gs ? (us = new ArrayBuffer(Ps), Ks = new Uint8Array(us), Zs = Us.compressToBuffer(Ks)) : (us = Buffer.alloc(Ps), Zs = Us.compressToBuffer(us)), !us.slice) {
        var xs = new Uint8Array(Array.prototype.slice.call(us, 0, Zs));
        if (ws) return xs;
        if (Gs) return xs.buffer;
        throw new Error("Not implemented")
      }
      return us.slice(0, Zs)
    }
  },
  43941: (ss, ws) => {
    var Gs = new Array(15);

    function us(ss, ws) {
      return 506832829 * ss >>> ws
    }

    function ns(ss, ws) {
      return ss[ws] + (ss[ws + 1] << 8) + (ss[ws + 2] << 16) + (ss[ws + 3] << 24)
    }

    function cs(ss, ws, Gs) {
      return ss[ws] === ss[Gs] && ss[ws + 1] === ss[Gs + 1] && ss[ws + 2] === ss[Gs + 2] && ss[ws + 3] === ss[Gs + 3]
    }

    function Es(ss, ws, Gs, us, ns) {
      return Gs <= 60 ? (us[ns] = Gs - 1 << 2, ns += 1) : Gs < 256 ? (us[ns] = 240, us[ns + 1] = Gs - 1, ns += 2) : (us[ns] = 244, us[ns + 1] = Gs - 1 & 255, us[ns + 2] = Gs - 1 >>> 8, ns += 3),
        function(ss, ws, Gs, us, ns) {
          var cs;
          for (cs = 0; cs < ns; cs++) Gs[us + cs] = ss[ws + cs]
        }(ss, ws, us, ns, Gs), ns + Gs
    }

    function Ks(ss, ws, Gs, us) {
      return us < 12 && Gs < 2048 ? (ss[ws] = 1 + (us - 4 << 2) + (Gs >>> 8 << 5), ss[ws + 1] = 255 & Gs, ws + 2) : (ss[ws] = 2 + (us - 1 << 2), ss[ws + 1] = 255 & Gs, ss[ws + 2] = Gs >>> 8, ws + 3)
    }

    function bs(ss, ws, Gs, us) {
      for (; us >= 68;) ws = Ks(ss, ws, Gs, 64), us -= 64;
      return us > 64 && (ws = Ks(ss, ws, Gs, 60), us -= 60), Ks(ss, ws, Gs, us)
    }

    function os(ss, ws, Ks, os, Zs) {
      for (var Us = 1; 1 << Us <= Ks && Us <= 14;) Us += 1;
      var Ps = 32 - (Us -= 1);
      "undefined" === typeof Gs[Us] && (Gs[Us] = new Uint16Array(1 << Us));
      var xs, qs = Gs[Us];
      for (xs = 0; xs < qs.length; xs++) qs[xs] = 0;
      var ks, Qs, Ms, ls, Cs, ms, gs, rs, Ds, ys, Fs = ws + Ks,
        zs = ws,
        Os = ws,
        Is = !0;
      if (Ks >= 15)
        for (ks = Fs - 15, Ms = us(ns(ss, ws += 1), Ps); Is;) {
          ms = 32, ls = ws;
          do {
            if (Qs = Ms, gs = ms >>> 5, ms += 1, ls = (ws = ls) + gs, ws > ks) {
              Is = !1;
              break
            }
            Ms = us(ns(ss, ls), Ps), Cs = zs + qs[Qs], qs[Qs] = ws - zs
          } while (!cs(ss, ws, Cs));
          if (!Is) break;
          Zs = Es(ss, Os, ws - Os, os, Zs);
          do {
            for (rs = ws, Ds = 4; ws + Ds < Fs && ss[ws + Ds] === ss[Cs + Ds];) Ds += 1;
            if (ws += Ds, Zs = bs(os, Zs, rs - Cs, Ds), Os = ws, ws >= ks) {
              Is = !1;
              break
            }
            qs[us(ns(ss, ws - 1), Ps)] = ws - 1 - zs, Cs = zs + qs[ys = us(ns(ss, ws), Ps)], qs[ys] = ws - zs
          } while (cs(ss, ws, Cs));
          if (!Is) break;
          Ms = us(ns(ss, ws += 1), Ps)
        }
      return Os < Fs && (Zs = Es(ss, Os, Fs - Os, os, Zs)), Zs
    }

    function Zs(ss) {
      this.array = ss
    }
    Zs.prototype.maxCompressedLength = function() {
      var ss = this.array.length;
      return 32 + ss + Math.floor(ss / 6)
    }, Zs.prototype.compressToBuffer = function(ss) {
      var ws, Gs = this.array,
        us = Gs.length,
        ns = 0,
        cs = 0;
      for (cs = function(ss, ws, Gs) {
          do {
            ws[Gs] = 127 & ss, (ss >>>= 7) > 0 && (ws[Gs] += 128), Gs += 1
          } while (ss > 0);
          return Gs
        }(us, ss, cs); ns < us;) cs = os(Gs, ns, ws = Math.min(us - ns, 65536), ss, cs), ns += ws;
      return cs
    }, ws.c = Zs
  },
  43934: (ss, ws) => {
    var Gs = [0, 255, 65535, 16777215, 4294967295];

    function us(ss, ws, Gs, us, ns) {
      var cs;
      for (cs = 0; cs < ns; cs++) Gs[us + cs] = ss[ws + cs]
    }

    function ns(ss, ws, Gs, us) {
      var ns;
      for (ns = 0; ns < us; ns++) ss[ws + ns] = ss[ws - Gs + ns]
    }

    function cs(ss) {
      this.array = ss, this.pos = 0
    }
    cs.prototype.readUncompressedLength = function() {
      for (var ss, ws, Gs = 0, us = 0; us < 32 && this.pos < this.array.length;) {
        if (ss = this.array[this.pos], this.pos += 1, (ws = 127 & ss) << us >>> us !== ws) return -1;
        if (Gs |= ws << us, ss < 128) return Gs;
        us += 7
      }
      return -1
    }, cs.prototype.uncompressToBuffer = function(ss) {
      for (var ws, cs, Es, Ks, bs = this.array, os = bs.length, Zs = this.pos, Us = 0; Zs < bs.length;)
        if (ws = bs[Zs], Zs += 1, 0 === (3 & ws)) {
          if ((cs = 1 + (ws >>> 2)) > 60) {
            if (Zs + 3 >= os) return !1;
            Es = cs - 60, cs = 1 + ((cs = bs[Zs] + (bs[Zs + 1] << 8) + (bs[Zs + 2] << 16) + (bs[Zs + 3] << 24)) & Gs[Es]), Zs += Es
          }
          if (Zs + cs > os) return !1;
          us(bs, Zs, ss, Us, cs), Zs += cs, Us += cs
        } else {
          switch (3 & ws) {
            case 1:
              cs = 4 + (ws >>> 2 & 7), Ks = bs[Zs] + (ws >>> 5 << 8), Zs += 1;
              break;
            case 2:
              if (Zs + 1 >= os) return !1;
              cs = 1 + (ws >>> 2), Ks = bs[Zs] + (bs[Zs + 1] << 8), Zs += 2;
              break;
            case 3:
              if (Zs + 3 >= os) return !1;
              cs = 1 + (ws >>> 2), Ks = bs[Zs] + (bs[Zs + 1] << 8) + (bs[Zs + 2] << 16) + (bs[Zs + 3] << 24), Zs += 4
          }
          if (0 === Ks || Ks > Us) return !1;
          ns(ss, Us, Ks, cs), Us += cs
        } return !0
    }, ws.e = cs
  },
  39478: ss => {
    ss.exports = function(ss, ws, Gs, us) {
      var ns = self || window;
      try {
        try {
          var cs;
          try {
            cs = new ns.Blob([ss])
          } catch (os) {
            (cs = new(ns.BlobBuilder || ns.WebKitBlobBuilder || ns.MozBlobBuilder || ns.MSBlobBuilder)).append(ss), cs = cs.getBlob()
          }
          var Es = ns.URL || ns.webkitURL,
            Ks = Es.createObjectURL(cs),
            bs = new ns[ws](Ks, Gs);
          return Es.revokeObjectURL(Ks), bs
        } catch (os) {
          return new ns[ws]("data:application/javascript,".concat(encodeURIComponent(ss)), Gs)
        }
      } catch (os) {
        if (!us) throw Error("Inline worker is not supported");
        return new ns[ws](us, Gs)
      }
    }
  },
  44097: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      e: () => ns,
      f: () => os,
      h: () => xs,
      k: () => Es,
      o: () => qs
    });
    var us = Gs(44105);
    const ns = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      cs = [-1, 1, 2, 3, 4, 5, 6, 8],
      Es = ss => {
        if (!ss || ss.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const ws = new us.b(ss),
          Gs = Ks(ws),
          {
            frequencyIndex: ns,
            sampleRate: Es
          } = bs(ws),
          os = ws.readBits(4);
        let Zs = null;
        os >= 1 && os <= 7 && (Zs = cs[os]);
        let Us = Gs,
          Ps = !1,
          xs = Es;
        if (5 === Gs || 29 === Gs) Ps = 29 === Gs, xs = bs(ws).sampleRate, Us = Ks(ws), 22 === Us && ws.skipBits(4);
        else
          for (; ws.getBitsLeft() > 15;) {
            const ss = ws.pos;
            if (695 === ws.readBits(11)) {
              5 === Ks(ws) && ws.readBits(1) && (xs = bs(ws).sampleRate, ws.getBitsLeft() > 11 && 1352 === ws.readBits(11) && (Ps = !!ws.readBits(1)));
              break
            }
            ws.pos = ss + 1
          }
        return null !== Zs && Zs > 1 && (Ps = !1), {
          objectType: Gs,
          coreObjectType: Us,
          frequencyIndex: ns,
          channelConfiguration: os,
          outputSampleRate: xs,
          outputNumberOfChannels: Ps && 1 === Zs ? 2 : Zs
        }
      },
      Ks = ss => {
        const ws = ss.readBits(5);
        return 31 === ws ? 32 + ss.readBits(6) : ws
      },
      bs = ss => {
        const ws = ss.readBits(4);
        return 15 === ws ? {
          frequencyIndex: ws,
          sampleRate: ss.readBits(24)
        } : {
          frequencyIndex: ws,
          sampleRate: ws < ns.length ? ns[ws] : null
        }
      },
      os = ss => {
        const ws = 5 === ss.objectType || 29 === ss.objectType,
          Gs = 29 === ss.objectType,
          ns = ws ? ss.outputSampleRate / 2 : ss.outputSampleRate,
          Es = Gs ? 1 : ss.outputNumberOfChannels,
          Ks = cs.indexOf(Es);
        if (-1 === Ks) throw new TypeError(`Unsupported number of channels: ${ss.outputNumberOfChannels}`);
        let bs = 16;
        ss.objectType >= 32 && (bs += 6), 15 === Ps(ns) && (bs += 24), ws && (bs += 9, 15 === Ps(ss.outputSampleRate) && (bs += 24));
        const os = Math.ceil(bs / 8),
          xs = new Uint8Array(os),
          qs = new us.b(xs);
        return Zs(qs, ss.objectType), Us(qs, ns), qs.writeBits(4, Ks), ws && (Us(qs, ss.outputSampleRate), Zs(qs, 2)), qs.writeBits(3, 0), xs
      },
      Zs = (ss, ws) => {
        ws < 32 ? ss.writeBits(5, ws) : (ss.writeBits(5, 31), ss.writeBits(6, ws - 32))
      },
      Us = (ss, ws) => {
        const Gs = Ps(ws);
        ss.writeBits(4, Gs), 15 === Gs && ss.writeBits(24, ws)
      },
      Ps = ss => {
        const ws = ns.indexOf(ss);
        return -1 === ws ? 15 : ws
      },
      xs = ss => {
        const ws = new Uint8Array(7),
          Gs = new us.b(ws),
          {
            coreObjectType: ns,
            frequencyIndex: cs,
            channelConfiguration: Es
          } = ss,
          Ks = ns - 1;
        return Gs.writeBits(12, 4095), Gs.writeBits(1, 0), Gs.writeBits(2, 0), Gs.writeBits(1, 1), Gs.writeBits(2, Ks), Gs.writeBits(4, cs), Gs.writeBits(1, 0), Gs.writeBits(3, Es), Gs.writeBits(1, 0), Gs.writeBits(1, 0), Gs.writeBits(1, 0), Gs.writeBits(1, 0), Gs.skipBits(13), Gs.writeBits(11, 2047), Gs.writeBits(2, 0), {
          header: ws,
          bitstream: Gs
        }
      },
      qs = (ss, ws) => {
        ss.pos = 30, ss.writeBits(13, ws)
      }
  },
  44105: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us
    });
    class us {
      constructor(ss) {
        this.bytes = ss, this.pos = 0
      }
      seekToByte(ss) {
        this.pos = 8 * ss
      }
      readBit() {
        const ss = Math.floor(this.pos / 8),
          ws = this.bytes[ss] ?? 0,
          Gs = 7 - (7 & this.pos),
          us = (ws & 1 << Gs) >> Gs;
        return this.pos++, us
      }
      readBits(ss) {
        if (1 === ss) return this.readBit();
        let ws = 0;
        for (let Gs = 0; Gs < ss; Gs++) ws <<= 1, ws |= this.readBit();
        return ws
      }
      writeBits(ss, ws) {
        const Gs = this.pos + ss;
        for (let us = this.pos; us < Gs; us++) {
          const ss = Math.floor(us / 8);
          let ns = this.bytes[ss];
          const cs = 7 - (7 & us);
          ns &= ~(1 << cs), ns |= (ws & 1 << Gs - us - 1) >> Gs - us - 1 << cs, this.bytes[ss] = ns
        }
        this.pos = Gs
      }
      copyBits(ss, ws) {
        let Gs = 0;
        for (; Gs < ss - 7; Gs += 8) this.writeBits(8, ws.readBits(8));
        const us = ss - Gs;
        us > 0 && this.writeBits(us, ws.readBits(us))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const ss = this.pos / 8,
          ws = this.bytes[ss] ?? 0;
        return this.pos += 8, ws
      }
      skipBits(ss) {
        this.pos += ss
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const ss = new us(this.bytes);
        return ss.pos = this.pos, ss
      }
    }
  },
  44117: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ww,
      c: () => bs,
      g: () => Gw,
      k: () => ds,
      m: () => os,
      o: () => Ys,
      s: () => kw,
      u: () => Ms,
      x: () => ls,
      z: () => is,
      B: () => gs,
      E: () => Rs,
      F: () => As,
      M: () => vs,
      J: () => Cs,
      N: () => Os,
      P: () => qs,
      T: () => zs,
      U: () => Ls,
      W: () => Ps,
      X: () => xs,
      $: () => sw,
      ab: () => Pw,
      bb: () => nw,
      eb: () => Xs,
      gb: () => as,
      kb: () => Ns,
      nb: () => ms,
      rb: () => ts
    });
    var us = Gs(44111),
      ns = Gs(44080),
      cs = Gs(44119);
    const Es = [48e3, 44100, 32e3],
      Ks = [24e3, 22050, 16e3];
    var bs, os, Zs = Gs(44105),
      Us = Gs(44126);
    ! function(ss) {
      ss[ss.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", ss[ss.SLICE_DPA = 2] = "SLICE_DPA", ss[ss.SLICE_DPB = 3] = "SLICE_DPB", ss[ss.SLICE_DPC = 4] = "SLICE_DPC", ss[ss.IDR = 5] = "IDR", ss[ss.SEI = 6] = "SEI", ss[ss.SPS = 7] = "SPS", ss[ss.PPS = 8] = "PPS", ss[ss.AUD = 9] = "AUD", ss[ss.SPS_EXT = 13] = "SPS_EXT"
    }(bs || (bs = {})),
    function(ss) {
      ss[ss.RASL_N = 8] = "RASL_N", ss[ss.RASL_R = 9] = "RASL_R", ss[ss.BLA_W_LP = 16] = "BLA_W_LP", ss[ss.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", ss[ss.VPS_NUT = 32] = "VPS_NUT", ss[ss.SPS_NUT = 33] = "SPS_NUT", ss[ss.PPS_NUT = 34] = "PPS_NUT", ss[ss.AUD_NUT = 35] = "AUD_NUT", ss[ss.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", ss[ss.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(os || (os = {}));
    const Ps = function*(ss) {
        let ws = 0,
          Gs = -1;
        for (; ws < ss.length - 2;) {
          const us = ss.indexOf(0, ws);
          if (-1 === us || us >= ss.length - 2) break;
          ws = us;
          let ns = 0;
          ws + 3 < ss.length && 0 === ss[ws + 1] && 0 === ss[ws + 2] && 1 === ss[ws + 3] ? ns = 4 : 0 === ss[ws + 1] && 1 === ss[ws + 2] && (ns = 3), 0 !== ns ? (-1 !== Gs && ws > Gs && (yield {
            offset: Gs,
            length: ws - Gs
          }), Gs = ws + ns, ws = Gs) : ws++
        } - 1 !== Gs && Gs < ss.length && (yield {
          offset: Gs,
          length: ss.length - Gs
        })
      },
      xs = function*(ss, ws) {
        let Gs = 0;
        const us = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
        for (; Gs + ws <= ss.length;) {
          let ss;
          1 === ws ? ss = us.getUint8(Gs) : 2 === ws ? ss = us.getUint16(Gs, !1) : 3 === ws ? ss = (0, ns.Ab)(us, Gs, !1) : ((0, ns.R)(4 === ws), ss = us.getUint32(Gs, !1)), Gs += ws, yield {
            offset: Gs,
            length: ss
          }, Gs += ss
        }
      },
      qs = ss => 31 & ss,
      ks = ss => {
        const ws = [],
          Gs = ss.length;
        for (let us = 0; us < Gs; us++) us + 2 < Gs && 0 === ss[us] && 0 === ss[us + 1] && 3 === ss[us + 2] ? (ws.push(0, 0), us += 2) : ws.push(ss[us]);
        return new Uint8Array(ws)
      },
      Qs = new Uint8Array([0, 0, 0, 1]),
      Ms = ss => {
        const ws = ss.reduce(((ss, ws) => ss + Qs.byteLength + ws.byteLength), 0),
          Gs = new Uint8Array(ws);
        let us = 0;
        for (const ns of ss) Gs.set(Qs, us), us += Qs.byteLength, Gs.set(ns, us), us += ns.byteLength;
        return Gs
      },
      ls = (ss, ws) => {
        const Gs = ss.reduce(((ss, Gs) => ss + ws + Gs.byteLength), 0),
          us = new Uint8Array(Gs);
        let cs = 0;
        for (const Es of ss) {
          const ss = new DataView(us.buffer, us.byteOffset, us.byteLength);
          switch (ws) {
            case 1:
              ss.setUint8(cs, Es.byteLength);
              break;
            case 2:
              ss.setUint16(cs, Es.byteLength, !1);
              break;
            case 3:
              (0, ns.ld)(ss, cs, Es.byteLength, !1);
              break;
            case 4:
              ss.setUint32(cs, Es.byteLength, !1)
          }
          cs += ws, us.set(Es, cs), cs += Es.byteLength
        }
        return us
      },
      Cs = ss => {
        try {
          const ws = [],
            Gs = [],
            us = [];
          for (const ns of Ps(ss)) {
            const cs = ss.subarray(ns.offset, ns.offset + ns.length),
              Es = qs(cs[0]);
            Es === bs.SPS ? ws.push(cs) : Es === bs.PPS ? Gs.push(cs) : Es === bs.SPS_EXT && us.push(cs)
          }
          if (0 === ws.length) return null;
          if (0 === Gs.length) return null;
          const cs = ws[0],
            Es = Ds(cs);
          (0, ns.R)(null !== Es);
          const Ks = 100 === Es.profileIdc || 110 === Es.profileIdc || 122 === Es.profileIdc || 144 === Es.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: Es.profileIdc,
            profileCompatibility: Es.constraintFlags,
            avcLevelIndication: Es.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: ws,
            pictureParameterSets: Gs,
            chromaFormat: Ks ? Es.chromaFormatIdc : null,
            bitDepthLumaMinus8: Ks ? Es.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: Ks ? Es.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: Ks ? us : null
          }
        } catch (ws) {
          return cs.d._error("Error building AVC Decoder Configuration Record:", ws), null
        }
      },
      ms = ss => {
        const ws = [];
        ws.push(ss.configurationVersion), ws.push(ss.avcProfileIndication), ws.push(ss.profileCompatibility), ws.push(ss.avcLevelIndication), ws.push(252 | 3 & ss.lengthSizeMinusOne), ws.push(224 | 31 & ss.sequenceParameterSets.length);
        for (const Gs of ss.sequenceParameterSets) {
          const ss = Gs.byteLength;
          ws.push(ss >> 8), ws.push(255 & ss);
          for (let us = 0; us < ss; us++) ws.push(Gs[us])
        }
        ws.push(ss.pictureParameterSets.length);
        for (const Gs of ss.pictureParameterSets) {
          const ss = Gs.byteLength;
          ws.push(ss >> 8), ws.push(255 & ss);
          for (let us = 0; us < ss; us++) ws.push(Gs[us])
        }
        if ((100 === ss.avcProfileIndication || 110 === ss.avcProfileIndication || 122 === ss.avcProfileIndication || 144 === ss.avcProfileIndication) && null !== ss.chromaFormat) {
          (0, ns.R)(null !== ss.bitDepthLumaMinus8), (0, ns.R)(null !== ss.bitDepthChromaMinus8), (0, ns.R)(null !== ss.sequenceParameterSetExt), ws.push(252 | 3 & ss.chromaFormat), ws.push(248 | 7 & ss.bitDepthLumaMinus8), ws.push(248 | 7 & ss.bitDepthChromaMinus8), ws.push(ss.sequenceParameterSetExt.length);
          for (const Gs of ss.sequenceParameterSetExt) {
            const ss = Gs.byteLength;
            ws.push(ss >> 8), ws.push(255 & ss);
            for (let us = 0; us < ss; us++) ws.push(Gs[us])
          }
        }
        return new Uint8Array(ws)
      },
      gs = ss => {
        try {
          const ws = (0, ns.wd)(ss);
          let Gs = 0;
          const us = ws.getUint8(Gs++),
            cs = ws.getUint8(Gs++),
            Es = ws.getUint8(Gs++),
            Ks = ws.getUint8(Gs++),
            bs = 3 & ws.getUint8(Gs++),
            os = 31 & ws.getUint8(Gs++),
            Zs = [];
          for (let ns = 0; ns < os; ns++) {
            const us = ws.getUint16(Gs, !1);
            Gs += 2, Zs.push(ss.subarray(Gs, Gs + us)), Gs += us
          }
          const Us = ws.getUint8(Gs++),
            Ps = [];
          for (let ns = 0; ns < Us; ns++) {
            const us = ws.getUint16(Gs, !1);
            Gs += 2, Ps.push(ss.subarray(Gs, Gs + us)), Gs += us
          }
          const xs = {
            configurationVersion: us,
            avcProfileIndication: cs,
            profileCompatibility: Es,
            avcLevelIndication: Ks,
            lengthSizeMinusOne: bs,
            sequenceParameterSets: Zs,
            pictureParameterSets: Ps,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === cs || 110 === cs || 122 === cs || 144 === cs) && Gs + 4 <= ss.length) {
            const us = 3 & ws.getUint8(Gs++),
              ns = 7 & ws.getUint8(Gs++),
              cs = 7 & ws.getUint8(Gs++),
              Es = ws.getUint8(Gs++);
            xs.chromaFormat = us, xs.bitDepthLumaMinus8 = ns, xs.bitDepthChromaMinus8 = cs;
            const Ks = [];
            for (let bs = 0; bs < Es; bs++) {
              const us = ws.getUint16(Gs, !1);
              Gs += 2, Ks.push(ss.subarray(Gs, Gs + us)), Gs += us
            }
            xs.sequenceParameterSetExt = Ks
          }
          return xs
        } catch (ws) {
          return cs.d._error("Error deserializing AVC Decoder Configuration Record:", ws), null
        }
      },
      rs = {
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
      Ds = ss => {
        try {
          const ws = ks(ss),
            Gs = new Zs.b(ws);
          Gs.skipBits(1), Gs.skipBits(2);
          if (7 !== Gs.readBits(5)) return null;
          const cs = Gs.readAlignedByte(),
            Es = Gs.readAlignedByte(),
            Ks = Gs.readAlignedByte();
          (0, ns.Mc)(Gs);
          let bs = 1,
            os = 0,
            Us = 0,
            Ps = 0;
          if (100 === cs || 110 === cs || 122 === cs || 244 === cs || 44 === cs || 83 === cs || 86 === cs || 118 === cs || 128 === cs) {
            bs = (0, ns.Mc)(Gs), 3 === bs && (Ps = Gs.readBits(1)), os = (0, ns.Mc)(Gs), Us = (0, ns.Mc)(Gs), Gs.skipBits(1);
            if (Gs.readBits(1))
              for (let ss = 0; ss < (3 !== bs ? 8 : 12); ss++) {
                if (Gs.readBits(1)) {
                  const ws = ss < 6 ? 16 : 64;
                  let us = 8,
                    cs = 8;
                  for (let ss = 0; ss < ws; ss++) {
                    if (0 !== cs) {
                      cs = (us + (0, ns.Qc)(Gs) + 256) % 256
                    }
                    us = 0 === cs ? us : cs
                  }
                }
              }
          }(0, ns.Mc)(Gs);
          const xs = (0, ns.Mc)(Gs);
          if (0 === xs)(0, ns.Mc)(Gs);
          else if (1 === xs) {
            Gs.skipBits(1), (0, ns.Qc)(Gs), (0, ns.Qc)(Gs);
            const ss = (0, ns.Mc)(Gs);
            for (let ws = 0; ws < ss; ws++)(0, ns.Qc)(Gs)
          }(0, ns.Mc)(Gs), Gs.skipBits(1);
          const qs = (0, ns.Mc)(Gs),
            Qs = (0, ns.Mc)(Gs),
            Ms = 16 * (qs + 1),
            ls = 16 * (Qs + 1);
          let Cs = Ms,
            ms = ls;
          const gs = Gs.readBits(1);
          gs || Gs.skipBits(1), Gs.skipBits(1);
          if (Gs.readBits(1)) {
            const ss = (0, ns.Mc)(Gs),
              ws = (0, ns.Mc)(Gs),
              us = (0, ns.Mc)(Gs),
              cs = (0, ns.Mc)(Gs);
            let Es, Ks;
            if (0 === (0 === Ps ? bs : 0)) Es = 1, Ks = 2 - gs;
            else {
              Es = 3 === bs ? 1 : 2, Ks = (1 === bs ? 2 : 1) * (2 - gs)
            }
            Cs -= Es * (ss + ws), ms -= Ks * (us + cs)
          }
          let Ds = 2,
            Fs = 2,
            zs = 2,
            Os = 0,
            Is = {
              num: 1,
              den: 1
            },
            es = null,
            Bs = null,
            Hs = null,
            Ts = null;
          const hs = Gs.pos;
          if (Gs.readBits(1)) {
            if (Gs.readBits(1)) {
              const ss = Gs.readBits(8);
              if (255 === ss) Is = {
                num: Gs.readBits(16),
                den: Gs.readBits(16)
              };
              else {
                const ws = rs[ss];
                ws && (Is = ws)
              }
            }
            Gs.readBits(1) && Gs.skipBits(1);
            if (Gs.readBits(1)) {
              Gs.skipBits(3), Os = Gs.readBits(1);
              Gs.readBits(1) && (Ds = Gs.readBits(8), Fs = Gs.readBits(8), zs = Gs.readBits(8))
            }
            Gs.readBits(1) && ((0, ns.Mc)(Gs), (0, ns.Mc)(Gs));
            Gs.readBits(1) && (Gs.skipBits(32), Gs.skipBits(32), Gs.skipBits(1));
            const ss = Gs.readBits(1);
            ss && ys(Gs);
            const ws = Gs.readBits(1);
            ws && ys(Gs), (ss || ws) && Gs.skipBits(1), Gs.skipBits(1), Hs = Gs.pos, Ts = Gs.readBits(1), Ts && (Gs.skipBits(1), (0, ns.Mc)(Gs), (0, ns.Mc)(Gs), (0, ns.Mc)(Gs), (0, ns.Mc)(Gs), es = (0, ns.Mc)(Gs), Bs = (0, ns.Mc)(Gs))
          }
          if (null === es) {
            (0, ns.R)(null === Bs);
            if (44 !== cs && 86 !== cs && 100 !== cs && 110 !== cs && 122 !== cs && 244 !== cs || !(16 & Es)) {
              const ss = qs + 1,
                ws = (2 - gs) * (Qs + 1),
                Gs = us.g.find((ss => ss.level >= Ks)) ?? (0, ns.nc)(us.g),
                cs = Math.min(Math.floor(Gs.maxDpbMbs / (ss * ws)), 16);
              es = cs, Bs = cs
            } else es = 0, Bs = 0
          }
          return (0, ns.R)(null !== Bs), {
            emulationUnpreventedBytes: ws,
            profileIdc: cs,
            constraintFlags: Es,
            levelIdc: Ks,
            frameMbsOnlyFlag: gs,
            chromaFormatIdc: bs,
            bitDepthLumaMinus8: os,
            bitDepthChromaMinus8: Us,
            codedWidth: Ms,
            codedHeight: ls,
            displayWidth: Cs,
            displayHeight: ms,
            pixelAspectRatio: Is,
            colourPrimaries: Ds,
            matrixCoefficients: zs,
            transferCharacteristics: Fs,
            fullRangeFlag: Os,
            numReorderFrames: es,
            maxDecFrameBuffering: Bs,
            vuiParametersFlagBitOffset: hs,
            bitstreamRestrictionFlagBitOffset: Hs,
            bitstreamRestrictionFlag: Ts
          }
        } catch (ws) {
          return cs.d._error("Error parsing AVC SPS:", ws), null
        }
      },
      ys = ss => {
        const ws = (0, ns.Mc)(ss);
        ss.skipBits(4), ss.skipBits(4);
        for (let Gs = 0; Gs <= ws; Gs++)(0, ns.Mc)(ss), (0, ns.Mc)(ss), ss.skipBits(1);
        ss.skipBits(5), ss.skipBits(5), ss.skipBits(5), ss.skipBits(5)
      },
      Fs = (ss, ws) => {
        if (ws.description) {
          const Gs = 3 & (0, ns.zd)(ws.description)[21];
          return xs(ss, Gs + 1)
        }
        return Ps(ss)
      },
      zs = ss => ss >> 1 & 63,
      Os = ss => {
        try {
          const ws = [],
            Gs = [],
            us = [],
            Es = [];
          for (const ns of Ps(ss)) {
            const cs = ss.subarray(ns.offset, ns.offset + ns.length),
              Ks = zs(cs[0]);
            Ks === os.VPS_NUT ? ws.push(cs) : Ks === os.SPS_NUT ? Gs.push(cs) : Ks === os.PPS_NUT ? us.push(cs) : Ks !== os.PREFIX_SEI_NUT && Ks !== os.SUFFIX_SEI_NUT || Es.push(cs)
          }
          if (0 === Gs.length || 0 === us.length) return null;
          const Ks = (ss => {
            try {
              const ws = new Zs.b(ks(ss));
              ws.skipBits(16), ws.readBits(4);
              const Gs = ws.readBits(3),
                us = ws.readBits(1),
                {
                  general_profile_space: cs,
                  general_tier_flag: Es,
                  general_profile_idc: Ks,
                  general_profile_compatibility_flags: bs,
                  general_constraint_indicator_flags: os,
                  general_level_idc: Us
                } = Is(ws, Gs);
              (0, ns.Mc)(ws);
              const Ps = (0, ns.Mc)(ws);
              let xs = 0;
              3 === Ps && (xs = ws.readBits(1));
              const qs = (0, ns.Mc)(ws),
                Qs = (0, ns.Mc)(ws);
              let Ms = qs,
                ls = Qs;
              if (ws.readBits(1)) {
                const ss = (0, ns.Mc)(ws),
                  Gs = (0, ns.Mc)(ws),
                  us = (0, ns.Mc)(ws),
                  cs = (0, ns.Mc)(ws);
                let Es = 1,
                  Ks = 1;
                const bs = 0 === xs ? Ps : 0;
                1 === bs ? (Es = 2, Ks = 2) : 2 === bs && (Es = 2, Ks = 1), Ms -= (ss + Gs) * Es, ls -= (us + cs) * Ks
              }
              const Cs = (0, ns.Mc)(ws),
                ms = (0, ns.Mc)(ws);
              (0, ns.Mc)(ws);
              const gs = ws.readBits(1);
              let rs = 0;
              for (let ss = gs ? 0 : Gs; ss <= Gs; ss++)(0, ns.Mc)(ws), rs = (0, ns.Mc)(ws), (0, ns.Mc)(ws);
              (0, ns.Mc)(ws), (0, ns.Mc)(ws), (0, ns.Mc)(ws), (0, ns.Mc)(ws), (0, ns.Mc)(ws), (0, ns.Mc)(ws), ws.readBits(1) && ws.readBits(1) && es(ws), ws.skipBits(1), ws.skipBits(1), ws.readBits(1) && (ws.skipBits(4), ws.skipBits(4), (0, ns.Mc)(ws), (0, ns.Mc)(ws), ws.skipBits(1));
              const Ds = (0, ns.Mc)(ws);
              if (Bs(ws, Ds), ws.readBits(1)) {
                const ss = (0, ns.Mc)(ws);
                for (let Gs = 0; Gs < ss; Gs++)(0, ns.Mc)(ws), ws.skipBits(1)
              }
              ws.skipBits(1), ws.skipBits(1);
              let ys = 2,
                Fs = 2,
                zs = 2,
                Os = 0,
                Hs = 0,
                hs = {
                  num: 1,
                  den: 1
                };
              if (ws.readBits(1)) {
                const ss = Ts(ws, Gs);
                hs = ss.pixelAspectRatio, ys = ss.colourPrimaries, Fs = ss.transferCharacteristics, zs = ss.matrixCoefficients, Os = ss.fullRangeFlag, Hs = ss.minSpatialSegmentationIdc
              }
              return {
                displayWidth: Ms,
                displayHeight: ls,
                pixelAspectRatio: hs,
                colourPrimaries: ys,
                transferCharacteristics: Fs,
                matrixCoefficients: zs,
                fullRangeFlag: Os,
                maxDecFrameBuffering: rs + 1,
                spsMaxSubLayersMinus1: Gs,
                spsTemporalIdNestingFlag: us,
                generalProfileSpace: cs,
                generalTierFlag: Es,
                generalProfileIdc: Ks,
                generalProfileCompatibilityFlags: bs,
                generalConstraintIndicatorFlags: os,
                generalLevelIdc: Us,
                chromaFormatIdc: Ps,
                bitDepthLumaMinus8: Cs,
                bitDepthChromaMinus8: ms,
                minSpatialSegmentationIdc: Hs
              }
            } catch (ws) {
              return cs.d._error("Error parsing HEVC SPS:", ws), null
            }
          })(Gs[0]);
          if (!Ks) return null;
          let bs = 0;
          if (us.length > 0) {
            const ss = us[0],
              ws = new Zs.b(ks(ss));
            ws.skipBits(16), (0, ns.Mc)(ws), (0, ns.Mc)(ws), ws.skipBits(1), ws.skipBits(1), ws.skipBits(3), ws.skipBits(1), ws.skipBits(1), (0, ns.Mc)(ws), (0, ns.Mc)(ws), (0, ns.Qc)(ws), ws.skipBits(1), ws.skipBits(1), ws.readBits(1) && (0, ns.Mc)(ws), (0, ns.Qc)(ws), (0, ns.Qc)(ws), ws.skipBits(1), ws.skipBits(1), ws.skipBits(1), ws.skipBits(1);
            const Gs = ws.readBits(1),
              cs = ws.readBits(1);
            bs = Gs || cs ? Gs && !cs ? 2 : !Gs && cs ? 3 : 0 : 0
          }
          const Us = [...ws.length ? [{
            arrayCompleteness: 1,
            nalUnitType: os.VPS_NUT,
            nalUnits: ws
          }] : [], ...Gs.length ? [{
            arrayCompleteness: 1,
            nalUnitType: os.SPS_NUT,
            nalUnits: Gs
          }] : [], ...us.length ? [{
            arrayCompleteness: 1,
            nalUnitType: os.PPS_NUT,
            nalUnits: us
          }] : [], ...Es.length ? [{
            arrayCompleteness: 1,
            nalUnitType: zs(Es[0][0]),
            nalUnits: Es
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: Ks.generalProfileSpace,
            generalTierFlag: Ks.generalTierFlag,
            generalProfileIdc: Ks.generalProfileIdc,
            generalProfileCompatibilityFlags: Ks.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: Ks.generalConstraintIndicatorFlags,
            generalLevelIdc: Ks.generalLevelIdc,
            minSpatialSegmentationIdc: Ks.minSpatialSegmentationIdc,
            parallelismType: bs,
            chromaFormatIdc: Ks.chromaFormatIdc,
            bitDepthLumaMinus8: Ks.bitDepthLumaMinus8,
            bitDepthChromaMinus8: Ks.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: Ks.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: Ks.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: Us
          }
        } catch (ws) {
          return cs.d._error("Error building HEVC Decoder Configuration Record:", ws), null
        }
      },
      Is = (ss, ws) => {
        const Gs = ss.readBits(2),
          us = ss.readBits(1),
          ns = ss.readBits(5);
        let cs = 0;
        for (let Zs = 0; Zs < 32; Zs++) cs = cs << 1 | ss.readBits(1);
        const Es = new Uint8Array(6);
        for (let Zs = 0; Zs < 6; Zs++) Es[Zs] = ss.readBits(8);
        const Ks = ss.readBits(8),
          bs = [],
          os = [];
        for (let Zs = 0; Zs < ws; Zs++) bs.push(ss.readBits(1)), os.push(ss.readBits(1));
        if (ws > 0)
          for (let Zs = ws; Zs < 8; Zs++) ss.skipBits(2);
        for (let Zs = 0; Zs < ws; Zs++) bs[Zs] && ss.skipBits(88), os[Zs] && ss.skipBits(8);
        return {
          general_profile_space: Gs,
          general_tier_flag: us,
          general_profile_idc: ns,
          general_profile_compatibility_flags: cs,
          general_constraint_indicator_flags: Es,
          general_level_idc: Ks
        }
      },
      es = ss => {
        for (let ws = 0; ws < 4; ws++)
          for (let Gs = 0; Gs < (3 === ws ? 2 : 6); Gs++) {
            if (ss.readBits(1)) {
              const Gs = Math.min(64, 1 << 4 + (ws << 1));
              ws > 1 && (0, ns.Qc)(ss);
              for (let ws = 0; ws < Gs; ws++)(0, ns.Qc)(ss)
            } else(0, ns.Mc)(ss)
          }
      },
      Bs = (ss, ws) => {
        const Gs = [];
        for (let us = 0; us < ws; us++) Gs[us] = Hs(ss, us, ws, Gs)
      },
      Hs = (ss, ws, Gs, us) => {
        let cs = 0,
          Es = 0,
          Ks = 0;
        if (0 !== ws && (Es = ss.readBits(1)), Es) {
          if (ws === Gs) {
            Ks = ws - ((0, ns.Mc)(ss) + 1)
          } else Ks = ws - 1;
          ss.readBits(1), (0, ns.Mc)(ss);
          const Es = us[Ks] ?? 0;
          for (let ws = 0; ws <= Es; ws++) {
            ss.readBits(1) || ss.readBits(1)
          }
          cs = us[Ks]
        } else {
          const ws = (0, ns.Mc)(ss),
            Gs = (0, ns.Mc)(ss);
          for (let us = 0; us < ws; us++)(0, ns.Mc)(ss), ss.readBits(1);
          for (let us = 0; us < Gs; us++)(0, ns.Mc)(ss), ss.readBits(1);
          cs = ws + Gs
        }
        return cs
      },
      Ts = (ss, ws) => {
        let Gs = 2,
          us = 2,
          cs = 2,
          Es = 0,
          Ks = 0,
          bs = {
            num: 1,
            den: 1
          };
        if (ss.readBits(1)) {
          const ws = ss.readBits(8);
          if (255 === ws) bs = {
            num: ss.readBits(16),
            den: ss.readBits(16)
          };
          else {
            const ss = rs[ws];
            ss && (bs = ss)
          }
        }
        return ss.readBits(1) && ss.readBits(1), ss.readBits(1) && (ss.readBits(3), Es = ss.readBits(1), ss.readBits(1) && (Gs = ss.readBits(8), us = ss.readBits(8), cs = ss.readBits(8))), ss.readBits(1) && ((0, ns.Mc)(ss), (0, ns.Mc)(ss)), ss.readBits(1), ss.readBits(1), ss.readBits(1), ss.readBits(1) && ((0, ns.Mc)(ss), (0, ns.Mc)(ss), (0, ns.Mc)(ss), (0, ns.Mc)(ss)), ss.readBits(1) && (ss.readBits(32), ss.readBits(32), ss.readBits(1) && (0, ns.Mc)(ss), ss.readBits(1) && hs(ss, !0, ws)), ss.readBits(1) && (ss.readBits(1), ss.readBits(1), ss.readBits(1), Ks = (0, ns.Mc)(ss), (0, ns.Mc)(ss), (0, ns.Mc)(ss), (0, ns.Mc)(ss), (0, ns.Mc)(ss)), {
          pixelAspectRatio: bs,
          colourPrimaries: Gs,
          transferCharacteristics: us,
          matrixCoefficients: cs,
          fullRangeFlag: Es,
          minSpatialSegmentationIdc: Ks
        }
      },
      hs = (ss, ws, Gs) => {
        let us = !1,
          cs = !1,
          Es = !1;
        ws && (us = 1 === ss.readBits(1), cs = 1 === ss.readBits(1), (us || cs) && (Es = 1 === ss.readBits(1), Es && (ss.readBits(8), ss.readBits(5), ss.readBits(1), ss.readBits(5)), ss.readBits(4), ss.readBits(4), Es && ss.readBits(4), ss.readBits(5), ss.readBits(5), ss.readBits(5)));
        for (let Ks = 0; Ks <= Gs; Ks++) {
          let ws = !0;
          1 === ss.readBits(1) || (ws = 1 === ss.readBits(1));
          let Gs = !1;
          ws ? (0, ns.Mc)(ss) : Gs = 1 === ss.readBits(1);
          let Ks = 1;
          if (!Gs) {
            Ks = (0, ns.Mc)(ss) + 1
          }
          us && Ss(ss, Ks, Es), cs && Ss(ss, Ks, Es)
        }
      },
      Ss = (ss, ws, Gs) => {
        for (let us = 0; us < ws; us++)(0, ns.Mc)(ss), (0, ns.Mc)(ss), Gs && ((0, ns.Mc)(ss), (0, ns.Mc)(ss)), ss.readBits(1)
      },
      ts = ss => {
        const ws = [];
        ws.push(ss.configurationVersion), ws.push((3 & ss.generalProfileSpace) << 6 | (1 & ss.generalTierFlag) << 5 | 31 & ss.generalProfileIdc), ws.push(ss.generalProfileCompatibilityFlags >>> 24 & 255), ws.push(ss.generalProfileCompatibilityFlags >>> 16 & 255), ws.push(ss.generalProfileCompatibilityFlags >>> 8 & 255), ws.push(255 & ss.generalProfileCompatibilityFlags), ws.push(...ss.generalConstraintIndicatorFlags), ws.push(255 & ss.generalLevelIdc), ws.push(240 | ss.minSpatialSegmentationIdc >> 8 & 15), ws.push(255 & ss.minSpatialSegmentationIdc), ws.push(252 | 3 & ss.parallelismType), ws.push(252 | 3 & ss.chromaFormatIdc), ws.push(248 | 7 & ss.bitDepthLumaMinus8), ws.push(248 | 7 & ss.bitDepthChromaMinus8), ws.push(ss.avgFrameRate >> 8 & 255), ws.push(255 & ss.avgFrameRate), ws.push((3 & ss.constantFrameRate) << 6 | (7 & ss.numTemporalLayers) << 3 | (1 & ss.temporalIdNested) << 2 | 3 & ss.lengthSizeMinusOne), ws.push(255 & ss.arrays.length);
        for (const Gs of ss.arrays) {
          ws.push((1 & Gs.arrayCompleteness) << 7 | 63 & Gs.nalUnitType), ws.push(Gs.nalUnits.length >> 8 & 255), ws.push(255 & Gs.nalUnits.length);
          for (const ss of Gs.nalUnits) {
            ws.push(ss.length >> 8 & 255), ws.push(255 & ss.length);
            for (let Gs = 0; Gs < ss.length; Gs++) ws.push(ss[Gs])
          }
        }
        return new Uint8Array(ws)
      },
      Rs = ss => {
        try {
          const ws = (0, ns.wd)(ss);
          let Gs = 0;
          const us = ws.getUint8(Gs++),
            cs = ws.getUint8(Gs++),
            Es = cs >> 6 & 3,
            Ks = cs >> 5 & 1,
            bs = 31 & cs,
            os = ws.getUint32(Gs, !1);
          Gs += 4;
          const Zs = ss.subarray(Gs, Gs + 6);
          Gs += 6;
          const Us = ws.getUint8(Gs++),
            Ps = (15 & ws.getUint8(Gs++)) << 8 | ws.getUint8(Gs++),
            xs = 3 & ws.getUint8(Gs++),
            qs = 3 & ws.getUint8(Gs++),
            ks = 7 & ws.getUint8(Gs++),
            Qs = 7 & ws.getUint8(Gs++),
            Ms = ws.getUint16(Gs, !1);
          Gs += 2;
          const ls = ws.getUint8(Gs++),
            Cs = ls >> 6 & 3,
            ms = ls >> 3 & 7,
            gs = ls >> 2 & 1,
            rs = 3 & ls,
            Ds = ws.getUint8(Gs++),
            ys = [];
          for (let ns = 0; ns < Ds; ns++) {
            const us = ws.getUint8(Gs++),
              ns = us >> 7 & 1,
              cs = 63 & us,
              Es = ws.getUint16(Gs, !1);
            Gs += 2;
            const Ks = [];
            for (let bs = 0; bs < Es; bs++) {
              const us = ws.getUint16(Gs, !1);
              Gs += 2, Ks.push(ss.subarray(Gs, Gs + us)), Gs += us
            }
            ys.push({
              arrayCompleteness: ns,
              nalUnitType: cs,
              nalUnits: Ks
            })
          }
          return {
            configurationVersion: us,
            generalProfileSpace: Es,
            generalTierFlag: Ks,
            generalProfileIdc: bs,
            generalProfileCompatibilityFlags: os,
            generalConstraintIndicatorFlags: Zs,
            generalLevelIdc: Us,
            minSpatialSegmentationIdc: Ps,
            parallelismType: xs,
            chromaFormatIdc: qs,
            bitDepthLumaMinus8: ks,
            bitDepthChromaMinus8: Qs,
            avgFrameRate: Ms,
            constantFrameRate: Cs,
            numTemporalLayers: ms,
            temporalIdNested: gs,
            lengthSizeMinusOne: rs,
            arrays: ys
          }
        } catch (ws) {
          return cs.d._error("Error deserializing HEVC Decoder Configuration Record:", ws), null
        }
      };
    var Ws;
    ! function(ss) {
      ss[ss.audAllowed = 0] = "audAllowed", ss[ss.beforeFirstVcl = 1] = "beforeFirstVcl", ss[ss.afterFirstVcl = 2] = "afterFirstVcl", ss[ss.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ss[ss.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(Ws || (Ws = {}));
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
      Ls = ss => {
        const ws = new Zs.b(ss);
        if (2 !== ws.readBits(2)) return null;
        const Gs = ws.readBits(1),
          cs = (ws.readBits(1) << 1) + Gs;
        3 === cs && ws.skipBits(1);
        if (1 === ws.readBits(1)) return null;
        if (0 !== ws.readBits(1)) return null;
        ws.skipBits(2);
        if (4817730 !== ws.readBits(24)) return null;
        let Es = 8;
        if (cs >= 2) {
          Es = ws.readBits(1) ? 12 : 10
        }
        const Ks = ws.readBits(3);
        let bs = 0,
          os = 0;
        if (7 !== Ks) {
          if (os = ws.readBits(1), 1 === cs || 3 === cs) {
            const ss = ws.readBits(1),
              Gs = ws.readBits(1);
            bs = ss || Gs ? ss && !Gs ? 2 : 1 : 3, ws.skipBits(1)
          } else bs = 1
        } else bs = 3, os = 1;
        const Us = (ws.readBits(16) + 1) * (ws.readBits(16) + 1);
        let Ps = (0, ns.nc)(us.v).level;
        for (const ns of us.v)
          if (Us <= ns.maxPictureSize) {
            Ps = ns.level;
            break
          } const xs = Vs[Ks];
        return {
          profile: cs,
          level: Ps,
          bitDepth: Es,
          chromaSubsampling: bs,
          videoFullRangeFlag: os,
          colourPrimaries: xs?.colourPrimaries ?? 2,
          transferCharacteristics: xs?.transferCharacteristics ?? 2,
          matrixCoefficients: xs?.matrixCoefficients ?? 2
        }
      },
      ps = function*(ss) {
        const ws = new Zs.b(ss),
          Gs = () => {
            let ss = 0;
            for (let Gs = 0; Gs < 8; Gs++) {
              const us = ws.readAlignedByte();
              if (ss += (127 & us) * 2 ** (7 * Gs), !(128 & us)) break;
              if (7 === Gs && 128 & us) return null
            }
            return ss > 2 ** 32 - 1 ? null : ss
          };
        for (; ws.getBitsLeft() >= 8;) {
          ws.skipBits(1);
          const us = ws.readBits(4),
            cs = ws.readBits(1),
            Es = ws.readBits(1);
          let Ks;
          if (ws.skipBits(1), cs && ws.skipBits(8), Es) {
            const ss = Gs();
            if (null === ss) return;
            Ks = ss
          } else Ks = Math.floor(ws.getBitsLeft() / 8);
          (0, ns.R)(ws.pos % 8 === 0), yield {
            type: us,
            data: ss.subarray(ws.pos / 8, ws.pos / 8 + Ks)
          }, ws.skipBits(8 * Ks)
        }
      },
      vs = ss => {
        for (const {
            type: ws,
            data: Gs
          }
          of ps(ss)) {
          if (1 !== ws) continue;
          const ss = new Zs.b(Gs),
            us = ss.readBits(3),
            ns = (ss.readBits(1), ss.readBits(1));
          let cs = 0,
            Es = 0,
            Ks = 0;
          if (ns) cs = ss.readBits(5);
          else {
            let ws = 0;
            if (ss.readBits(1)) {
              ss.skipBits(32), ss.skipBits(32);
              if (ss.readBits(1)) {
                let ws = 0;
                for (; ws < 32 && !ss.readBits(1);) ws++;
                ws < 32 && ss.skipBits(ws)
              }
              ws = ss.readBits(1), ws && (Ks = ss.readBits(5), ss.skipBits(32), ss.skipBits(5), ss.skipBits(5))
            }
            const Gs = ss.readBits(1),
              us = ss.readBits(5);
            for (let ns = 0; ns <= us; ns++) {
              ss.skipBits(12);
              const us = ss.readBits(5);
              if (0 === ns && (cs = us), us > 7) {
                const ws = ss.readBits(1);
                0 === ns && (Es = ws)
              }
              if (ws) {
                if (ss.readBits(1)) {
                  const ws = Ks + 1;
                  ss.skipBits(ws), ss.skipBits(ws), ss.skipBits(1)
                }
              }
              if (Gs) {
                ss.readBits(1) && ss.skipBits(4)
              }
            }
          }
          const bs = ss.readBits(4),
            os = ss.readBits(4),
            Us = bs + 1;
          ss.skipBits(Us);
          const Ps = os + 1;
          ss.skipBits(Ps);
          let xs = 0;
          if (xs = ns ? 0 : ss.readBits(1), xs && (ss.skipBits(4), ss.skipBits(3)), ss.skipBits(1), ss.skipBits(1), ss.skipBits(1), !ns) {
            ss.skipBits(1), ss.skipBits(1), ss.skipBits(1), ss.skipBits(1);
            const ws = ss.readBits(1);
            ws && (ss.skipBits(1), ss.skipBits(1));
            let Gs = 0;
            if (Gs = ss.readBits(1) ? 2 : ss.readBits(1), Gs > 0) {
              ss.readBits(1) || ss.skipBits(1)
            }
            ws && ss.skipBits(3)
          }
          ss.skipBits(1), ss.skipBits(1), ss.skipBits(1);
          const qs = ss.readBits(1);
          let ks = 8;
          if (2 === us && qs) {
            ks = ss.readBits(1) ? 12 : 10
          } else us <= 2 && (ks = qs ? 10 : 8);
          let Qs = 0;
          1 !== us && (Qs = ss.readBits(1));
          let Ms = 2,
            ls = 2,
            Cs = 2;
          ss.readBits(1) && (Ms = ss.readBits(8), ls = ss.readBits(8), Cs = ss.readBits(8));
          let ms = 0,
            gs = 1,
            rs = 1,
            Ds = 0;
          return Qs ? ms = ss.readBits(1) : 1 === Ms && 13 === ls && 0 === Cs ? (ms = 1, gs = 0, rs = 0) : (ms = ss.readBits(1), 0 === us ? (gs = 1, rs = 1) : 1 === us ? (gs = 0, rs = 0) : 12 === ks ? (gs = ss.readBits(1), rs = gs ? ss.readBits(1) : 0) : (gs = 1, rs = 0), gs && rs && (Ds = ss.readBits(2))), {
            profile: us,
            level: cs,
            tier: Es,
            bitDepth: ks,
            monochrome: Qs,
            chromaSubsamplingX: gs,
            chromaSubsamplingY: rs,
            chromaSamplePosition: Ds,
            videoFullRangeFlag: ms,
            colourPrimaries: Ms,
            transferCharacteristics: ls,
            matrixCoefficients: Cs
          }
        }
        return null
      },
      Ys = ss => 2 !== ss.colourPrimaries || 2 !== ss.transferCharacteristics || 2 !== ss.matrixCoefficients,
      as = ss => {
        const ws = (0, ns.wd)(ss),
          Gs = ws.getUint8(9),
          us = ws.getUint16(10, !0),
          cs = ws.getUint32(12, !0),
          Es = ws.getInt16(16, !0),
          Ks = ws.getUint8(18);
        let bs = null;
        return Ks && (bs = ss.subarray(19, 21 + Gs)), {
          outputChannelCount: Gs,
          preSkip: us,
          inputSampleRate: cs,
          outputGain: Es,
          channelMappingFamily: Ks,
          channelMappingTable: bs
        }
      },
      fs = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      Ns = ss => {
        const ws = ss[0] >> 3,
          Gs = 3 & ss[0];
        let us;
        return us = 0 === Gs ? 1 : 1 === Gs || 2 === Gs ? 2 : 63 & ss[1], {
          durationInSamples: fs[ws] * us
        }
      },
      Xs = ss => {
        if (ss.length < 7) throw new Error("Setup header is too short.");
        if (5 !== ss[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...ss.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const ws = ss.length,
          Gs = new Uint8Array(ws);
        for (let Zs = 0; Zs < ws; Zs++) Gs[Zs] = ss[ws - 1 - Zs];
        const us = new Zs.b(Gs);
        let ns = 0;
        for (; us.getBitsLeft() > 97;)
          if (1 === us.readBits(1)) {
            ns = us.pos;
            break
          } if (0 === ns) throw new Error("Invalid Setup header: framing bit not found.");
        let cs = 0,
          Es = !1,
          Ks = 0;
        for (; us.getBitsLeft() >= 97;) {
          const ss = us.pos,
            ws = us.readBits(8),
            Gs = us.readBits(16),
            ns = us.readBits(16);
          if (ws > 63 || 0 !== Gs || 0 !== ns) {
            us.pos = ss;
            break
          }
          if (us.skipBits(1), cs++, cs > 64) break;
          us.clone().readBits(6) + 1 === cs && (Es = !0, Ks = cs)
        }
        if (!Es) throw new Error("Invalid Setup header: mode header not found.");
        if (Ks > 63) throw new Error(`Unsupported mode count: ${Ks}.`);
        const bs = Ks;
        us.pos = 0, us.skipBits(ns);
        const os = Array(bs).fill(0);
        for (let Zs = bs - 1; Zs >= 0; Zs--) us.skipBits(40), os[Zs] = us.readBits(1);
        return {
          modeBlockflags: os
        }
      },
      As = (ss, ws, Gs) => {
        switch (ss) {
          case "avc":
            for (const ss of ((ss, ws) => {
                if (ws.description) {
                  const Gs = 3 & (0, ns.zd)(ws.description)[4];
                  return xs(ss, Gs + 1)
                }
                return Ps(ss)
              })(Gs, ws)) {
              const ws = Gs[ss.offset],
                us = qs(ws);
              if (us >= bs.NON_IDR_SLICE && us <= bs.SLICE_DPC) return "delta";
              if (us === bs.IDR) return "key";
              if (us === bs.SEI && !(0, ns.Ib)()) {
                const ws = Gs.subarray(ss.offset, ss.offset + ss.length),
                  us = ks(ws);
                let cs = 1;
                do {
                  let ss = 0;
                  for (;;) {
                    const ws = us[cs++];
                    if (void 0 === ws) break;
                    if (ss += ws, ws < 255) break
                  }
                  let ws = 0;
                  for (;;) {
                    const ss = us[cs++];
                    if (void 0 === ss) break;
                    if (ws += ss, ss < 255) break
                  }
                  if (ss === 6) {
                    const ss = new Zs.b(us);
                    ss.pos = 8 * cs;
                    const ws = (0, ns.Mc)(ss),
                      Gs = ss.readBits(1);
                    if (0 === ws && 1 === Gs) return "key"
                  }
                  cs += ws
                } while (cs < us.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const ss of Fs(Gs, ws)) {
              const ws = zs(Gs[ss.offset]);
              if (ws < os.BLA_W_LP) return "delta";
              if (ws <= os.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & Gs[0]) ? "key" : "delta";
          case "vp9": {
            const ss = new Zs.b(Gs);
            if (2 !== ss.readBits(2)) return null;
            const ws = ss.readBits(1);
            3 === (ss.readBits(1) << 1) + ws && ss.skipBits(1);
            if (ss.readBits(1)) return null;
            return 0 === ss.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let ss = !1;
            for (const {
                type: ws,
                data: us
              }
              of ps(Gs))
              if (1 === ws) {
                const ws = new Zs.b(us);
                ws.skipBits(4), ss = !!ws.readBits(1)
              } else if (3 === ws || 6 === ws || 7 === ws) {
              if (ss) return "key";
              const ws = new Zs.b(us);
              if (ws.readBits(1)) return null;
              return 0 === ws.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, ns.O)(ss), (0, ns.R)(!1)
        }
      };
    var ds;
    ! function(ss) {
      ss[ss.STREAMINFO = 0] = "STREAMINFO", ss[ss.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", ss[ss.PICTURE = 6] = "PICTURE"
    }(ds || (ds = {}));
    const is = (ss, ws, Gs) => {
        const us = [ss],
          cs = ns.rd.encode(Us.d);
        let Es = new Uint8Array(4 + cs.length),
          Ks = new DataView(Es.buffer);
        Ks.setUint32(0, cs.length, !0), Es.set(cs, 4), us.push(Es);
        const bs = [],
          os = (ss, ws) => {
            const Gs = `${ss}=${ws}`,
              cs = ns.rd.encode(Gs);
            Es = new Uint8Array(4 + cs.length), Ks = new DataView(Es.buffer), Ks.setUint32(0, cs.length, !0), Es.set(cs, 4), us.push(Es), bs.push(ss)
          };
        for (const {
            key: Us,
            value: ks
          }
          of(0, ns.jc)(ws)) switch (Us) {
          case "title":
            os("TITLE", ks);
            break;
          case "description":
            os("DESCRIPTION", ks);
            break;
          case "artist":
            os("ARTIST", ks);
            break;
          case "album":
            os("ALBUM", ks);
            break;
          case "albumArtist":
            os("ALBUMARTIST", ks);
            break;
          case "genre":
            os("GENRE", ks);
            break;
          case "date":
            os("DATE", ks.toISOString().slice(0, 10));
            break;
          case "comment":
            os("COMMENT", ks);
            break;
          case "lyrics":
            os("LYRICS", ks);
            break;
          case "trackNumber":
            os("TRACKNUMBER", ks.toString());
            break;
          case "tracksTotal":
            os("TRACKTOTAL", ks.toString());
            break;
          case "discNumber":
            os("DISCNUMBER", ks.toString());
            break;
          case "discsTotal":
            os("DISCTOTAL", ks.toString());
            break;
          case "beatsPerMinute":
            os("BPM", ks.toString());
            break;
          case "images":
            if (!Gs) break;
            for (const ss of ks) {
              const ws = "coverFront" === ss.kind ? 3 : "coverBack" === ss.kind ? 4 : 0,
                Gs = new Uint8Array(ss.mimeType.length);
              for (let ns = 0; ns < ss.mimeType.length; ns++) Gs[ns] = ss.mimeType.charCodeAt(ns);
              const us = ns.rd.encode(ss.description ?? ""),
                cs = new Uint8Array(8 + Gs.length + 4 + us.length + 16 + 4 + ss.data.length),
                Es = (0, ns.wd)(cs);
              Es.setUint32(0, ws, !1), Es.setUint32(4, Gs.length, !1), cs.set(Gs, 8), Es.setUint32(8 + Gs.length, us.length, !1), cs.set(us, 12 + Gs.length), Es.setUint32(28 + Gs.length + us.length, ss.data.length, !1), cs.set(ss.data, 32 + Gs.length + us.length);
              os("METADATA_BLOCK_PICTURE", (0, ns.Y)(cs))
            }
            break;
          case "raw":
            break;
          default:
            (0, ns.O)(Us)
        }
        if (ws.raw)
          for (const ns in ws.raw) {
            const ss = ws.raw[ns] ?? ws.raw[ns.toLowerCase()];
            if ("vendor" !== ns && null != ss && !bs.includes(ns))
              if ("string" === typeof ss) os(ns, ss);
              else if (Array.isArray(ss)) {
              if (ss.every((ss => "string" === typeof ss)))
                for (const ws of ss) os(ns, ws)
            }
          }
        const Zs = new Uint8Array(4);
        (0, ns.wd)(Zs).setUint32(0, bs.length, !0), us.splice(2, 0, Zs);
        const Ps = us.reduce(((ss, ws) => ss + ws.length), 0),
          xs = new Uint8Array(Ps);
        let qs = 0;
        for (const ns of us) xs.set(ns, qs), qs += ns.length;
        return xs
      },
      sw = ss => {
        if (ss.length < 7) return null;
        if (11 !== ss[0] || 119 !== ss[1]) return null;
        const ws = new Zs.b(ss);
        ws.skipBits(16), ws.skipBits(16);
        const Gs = ws.readBits(2);
        if (3 === Gs) return null;
        const us = ws.readBits(6),
          ns = ws.readBits(5);
        if (ns > 8) return null;
        const cs = ws.readBits(3),
          Es = ws.readBits(3);
        0 !== (1 & Es) && 1 !== Es && ws.skipBits(2), 0 !== (4 & Es) && ws.skipBits(2), 2 === Es && ws.skipBits(2);
        return {
          fscod: Gs,
          bsid: ns,
          bsmod: cs,
          acmod: Es,
          lfeon: ws.readBits(1),
          bitRateCode: Math.floor(us / 2)
        }
      },
      ww = new Uint8Array([5, 4, 65, 67, 45, 51]),
      Gw = new Uint8Array([5, 4, 69, 65, 67, 51]),
      uw = [1, 2, 3, 6],
      nw = ss => {
        if (ss.length < 6) return null;
        if (11 !== ss[0] || 119 !== ss[1]) return null;
        const ws = new Zs.b(ss);
        ws.skipBits(16);
        const Gs = ws.readBits(2);
        if (ws.skipBits(3), 0 !== Gs && 2 !== Gs) return null;
        const us = ws.readBits(11),
          ns = ws.readBits(2);
        let cs, bs = 0;
        3 === ns ? (bs = ws.readBits(2), cs = 3) : cs = ws.readBits(2);
        const os = ws.readBits(3),
          Us = ws.readBits(1),
          Ps = ws.readBits(5);
        if (Ps < 11 || Ps > 16) return null;
        const xs = uw[cs];
        let qs;
        qs = ns < 3 ? Es[ns] / 1e3 : Ks[bs] / 1e3;
        return {
          dataRate: Math.round((us + 1) * qs / (16 * xs)),
          substreams: [{
            fscod: ns,
            fscod2: bs,
            bsid: Ps,
            bsmod: 0,
            acmod: os,
            lfeon: Us,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      Ew = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      Jw = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      Kw = [16, 16, 20, 20, 0, 24, 24, 0],
      jw = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      bw = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      ow = [32e3, 44100, 48e3, 0],
      Zw = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      Uw = [512, 1024, 2048, 4096],
      Pw = ss => {
        const ws = xw(ss),
          Gs = (0, ns.wd)(ss);
        let us = ws ? 4 * Math.ceil(ws.frameSize / 4) : 0,
          cs = null;
        for (; us + 4 <= ss.length && 1683496997 === Gs.getUint32(us);) {
          const ws = qw(ss.subarray(us));
          if (!ws) break;
          cs ??= ws, us += ws.frameSize
        }
        if (ws) return {
          frameSize: cs ? us : ws.frameSize,
          sampleRate: ws.sampleRate,
          numberOfChannels: ws.numberOfChannels,
          sampleCount: ws.sampleCount,
          channelLayout: ws.channelLayout,
          pcmResolution: ws.pcmResolution,
          bitRate: ws.bitRate,
          core: ws,
          hasExtensions: null !== cs
        };
        if (!cs?.asset) return null;
        const {
          asset: Es
        } = cs;
        return {
          frameSize: us,
          sampleRate: Es.sampleRate,
          numberOfChannels: Es.numberOfChannels,
          sampleCount: Es.sampleCount,
          channelLayout: Es.channelLayout,
          pcmResolution: Es.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      xw = ss => {
        if (ss.length < 18) return null;
        if (127 !== ss[0] || 254 !== ss[1] || 128 !== ss[2] || 1 !== ss[3]) return null;
        const ws = new Zs.b(ss);
        if (ws.skipBits(32), ws.skipBits(1), 31 !== ws.readBits(5)) return null;
        const Gs = ws.readBits(1),
          us = ws.readBits(7) + 1;
        if (us % 8 !== 0) return null;
        const ns = ws.readBits(14) + 1;
        if (ns < 96) return null;
        const cs = ws.readBits(6);
        if (cs >= jw.length) return null;
        const Es = Ew[ws.readBits(4)];
        if (0 === Es) return null;
        const Ks = Jw[ws.readBits(5)];
        if (0 !== ws.readBits(1)) return null;
        ws.skipBits(4), ws.skipBits(5);
        const bs = ws.readBits(2);
        if (3 === bs) return null;
        ws.skipBits(1), Gs && ws.skipBits(16), ws.skipBits(7);
        const os = Kw[ws.readBits(3)];
        if (0 === os) return null;
        const Us = 0 !== bs;
        return {
          frameSize: ns,
          sampleRate: Es,
          numberOfChannels: jw[cs] + (Us ? 1 : 0),
          sampleCount: 32 * us,
          channelLayout: bw[cs] | (Us ? 8 : 0),
          amode: cs,
          lfePresent: Us,
          bitRate: Ks,
          pcmResolution: os
        }
      },
      qw = ss => {
        if (ss.length < 10) return null;
        if (100 !== ss[0] || 88 !== ss[1] || 32 !== ss[2] || 37 !== ss[3]) return null;
        const ws = new Zs.b(ss);
        ws.skipBits(32), ws.skipBits(8);
        const Gs = ws.readBits(2),
          us = ws.readBits(1),
          cs = 8 + 4 * us,
          Es = 16 + 4 * us;
        ws.skipBits(cs);
        const Ks = ws.readBits(Es) + 1,
          bs = {
            frameSize: Ks,
            asset: null
          };
        if (!ws.readBits(1)) return bs;
        const os = ow[ws.readBits(2)],
          Us = 512 * (ws.readBits(3) + 1);
        ws.readBits(1) && ws.skipBits(36);
        const Ps = ws.readBits(3) + 1,
          xs = ws.readBits(3) + 1,
          qs = [];
        for (let ns = 0; ns < Ps; ns++) qs.push(ws.readBits(Gs + 1));
        for (const Zs of qs) ws.skipBits(8 * (0, ns.Jc)(Zs));
        if (ws.readBits(1)) {
          ws.skipBits(2);
          const ss = ws.readBits(2) + 1 << 2,
            Gs = ws.readBits(2) + 1;
          ws.skipBits(Gs * ss)
        }
        for (let ns = 0; ns < xs; ns++) ws.skipBits(Es);
        ws.skipBits(9), ws.skipBits(3), ws.readBits(1) && ws.skipBits(4), ws.readBits(1) && ws.skipBits(24), ws.readBits(1) && ws.skipBits(8 * (ws.readBits(10) + 1));
        const ks = ws.readBits(5) + 1,
          Qs = Zw[ws.readBits(4)],
          Ms = ws.readBits(8) + 1;
        let ls = 0;
        if (ws.readBits(1) && (Ms > 2 && ws.skipBits(1), Ms > 6 && ws.skipBits(1), ws.readBits(1))) {
          const ss = ws.readBits(2) + 1 << 2;
          ls = ws.readBits(ss)
        }
        return 0 === os || ws.getBitsLeft() < 0 ? bs : {
          frameSize: Ks,
          asset: {
            sampleRate: Qs,
            numberOfChannels: Ms,
            sampleCount: Math.round(Us * Qs / os),
            channelLayout: ls,
            pcmResolution: ks
          }
        }
      },
      kw = ss => {
        const ws = new Uint8Array(20),
          Gs = (0, ns.wd)(ws);
        Gs.setUint32(0, ss.sampleRate), Gs.setUint32(4, ss.bitRate), Gs.setUint32(8, ss.bitRate), ws[12] = ss.pcmResolution;
        const us = ss.core && !ss.hasExtensions ? 1 : 0,
          cs = new Zs.b(ws);
        return cs.seekToByte(13), cs.writeBits(2, Math.max(Uw.indexOf(ss.sampleCount), 0)), cs.writeBits(5, us), cs.writeBits(1, ss.core?.lfePresent ? 1 : 0), cs.writeBits(6, ss.core?.amode ?? 0), cs.writeBits(14, ss.core ? ss.core.frameSize - 1 : 0), cs.writeBits(1, 0), cs.writeBits(3, 0), cs.writeBits(16, ss.channelLayout), cs.writeBits(1, 0), cs.writeBits(1, 0), cs.writeBits(1, 0), cs.writeBits(5, 0), ws
      }
  },
  44111: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => gs,
      E: () => ms,
      H: () => es,
      K: () => Is,
      M: () => Os,
      N: () => zs,
      Q: () => Ws,
      R: () => Vs,
      U: () => ts,
      e: () => bs,
      g: () => Zs,
      k: () => Ks,
      m: () => ys,
      q: () => Es,
      s: () => os,
      u: () => cs,
      v: () => Ps,
      w: () => Ds,
      x: () => Cs,
      z: () => rs
    });
    var us = Gs(44117),
      ns = Gs(44080);
    const cs = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      Es = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      Ks = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      bs = [...Ks, ...Es],
      os = ["webvtt"],
      Zs = [{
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
      Us = [{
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
      Ps = [{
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
      xs = [{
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
      qs = ".01.01.01.01.00",
      ks = ".0.110.01.01.01.0",
      Qs = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      Ms = ["dtsc", "dtsh", "dtsl", "dtse"],
      ls = [{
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
      Cs = (ss, ws, Gs, us, cs) => {
        if ("avc" === ss) {
          const ss = 100,
            cs = Math.ceil(ws / 16) * Math.ceil(Gs / 16),
            Es = Zs.find((ss => cs <= ss.maxMacroblocks && us <= ss.maxBitrate)) ?? (0, ns.nc)(Zs),
            Ks = Es ? Es.level : 0;
          return `avc1.${ss.toString(16).padStart(2,"0")}${"00"}${Ks.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === ss) {
          const ss = "",
            cs = 1,
            Es = "6",
            Ks = ws * Gs,
            bs = Us.find((ss => Ks <= ss.maxPictureSize && us <= ss.maxBitrate)) ?? (0, ns.nc)(Us),
            os = "B0";
          return `hev1.${ss}${cs}.${Es}.${bs.tier}${bs.level}.${os}`
        }
        if ("vp8" === ss) return "vp8";
        if ("vp9" === ss) {
          const ss = ws * Gs,
            cs = "08";
          return `vp09.${"00"}.${(Ps.find((ws=>ss<=ws.maxPictureSize&&us<=ws.maxBitrate))??(0,ns.nc)(Ps)).level.toString().padStart(2,"0")}.${cs}`
        }
        if ("av1" === ss) {
          const ss = 0,
            cs = ws * Gs,
            Es = xs.find((ss => cs <= ss.maxPictureSize && us <= ss.maxBitrate)) ?? (0, ns.nc)(xs),
            Ks = "08";
          return `av01.${ss}.${Es.level.toString().padStart(2,"0")}${Es.tier}.${Ks}`
        }
        if ("prores" === ss) {
          const ss = 2073600,
            ns = Math.pow(ws * Gs / ss, .95),
            Es = ls.filter((ss => ss.alpha === cs));
          let Ks = Es[0].fourCc,
            bs = 1 / 0;
          for (const {
              fourCc: ws,
              bitrate: Gs
            }
            of Es) {
            const ss = Math.abs(Gs * ns - us);
            ss < bs && (bs = ss, Ks = ws)
          }
          return Ks
        }
        throw (0, ns.O)(ss), new TypeError(`Unhandled codec '${String(ss)}'.`)
      },
      ms = ss => {
        const ws = ss.split(".");
        return [1, 1, Number(ws[1]), 2, 1, Number(ws[2]), 3, 1, Number(ws[3]), 4, 1, ws[4] ? Number(ws[4]) : 1]
      },
      gs = ss => {
        const ws = ss.split("."),
          Gs = Number(ws[1]),
          us = ws[2],
          ns = (Gs << 5) + Number(us.slice(0, -1)),
          cs = "H" === us.slice(-1) ? 1 : 0,
          Es = Number(ws[3]);
        return [129, ns, (cs << 7) + ((8 === Es ? 0 : 1) << 6) + ((12 === Es ? 1 : 0) << 5) + ((ws[4] ? Number(ws[4]) : 0) << 4) + ((ws[5] ? Number(ws[5][0]) : 1) << 3) + ((ws[5] ? Number(ws[5][1]) : 1) << 2) + (ws[5] ? Number(ws[5][2]) : 0), 0]
      },
      rs = ss => {
        const {
          codec: ws,
          codecDescription: Gs,
          colorSpace: cs,
          avcCodecInfo: Es,
          hevcCodecInfo: Ks,
          vp9CodecInfo: bs,
          av1CodecInfo: os,
          proresFormat: Zs
        } = ss;
        if ("avc" === ws) {
          if ((0, ns.R)(null !== ss.avcType), Es) {
            const ws = new Uint8Array([Es.avcProfileIndication, Es.profileCompatibility, Es.avcLevelIndication]);
            return `avc${ss.avcType}.${(0,ns._)(ws)}`
          }
          if (!Gs || Gs.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${ss.avcType}.${(0,ns._)(Gs.subarray(1,4))}`
        }
        if ("hevc" === ws) {
          let ss, ws, us, cs, Es, bs;
          if (Ks) ss = Ks.generalProfileSpace, ws = Ks.generalProfileIdc, us = (0, ns.Rc)(Ks.generalProfileCompatibilityFlags), cs = Ks.generalTierFlag, Es = Ks.generalLevelIdc, bs = [...Ks.generalConstraintIndicatorFlags];
          else {
            if (!Gs || Gs.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const Ks = (0, ns.wd)(Gs),
              os = Ks.getUint8(1);
            ss = os >> 6 & 3, ws = 31 & os, us = (0, ns.Rc)(Ks.getUint32(2)), cs = os >> 5 & 1, Es = Ks.getUint8(12), bs = [];
            for (let ss = 0; ss < 6; ss++) bs.push(Ks.getUint8(6 + ss))
          }
          let os = "hev1.";
          for (os += ["", "A", "B", "C"][ss] + ws, os += ".", os += us.toString(16).toUpperCase(), os += ".", os += 0 === cs ? "L" : "H", os += Es; bs.length > 0 && 0 === bs[bs.length - 1];) bs.pop();
          return bs.length > 0 && (os += ".", os += bs.map((ss => ss.toString(16).toUpperCase())).join(".")), os
        }
        if ("vp8" === ws) return "vp8";
        if ("vp9" === ws) {
          if (!bs) {
            const ws = ss.width * ss.height;
            let Gs = (0, ns.nc)(Ps).level;
            for (const ss of Ps)
              if (ws <= ss.maxPictureSize) {
                Gs = ss.level;
                break
              } return `vp09.00.${Gs.toString().padStart(2,"0")}.08`
          }
          let ws = `vp09.${bs.profile.toString().padStart(2,"0")}.${bs.level.toString().padStart(2,"0")}.${bs.bitDepth.toString().padStart(2,"0")}.${bs.chromaSubsampling.toString().padStart(2,"0")}`;
          return ws += `.${bs.colourPrimaries.toString().padStart(2,"0")}.${bs.transferCharacteristics.toString().padStart(2,"0")}.${bs.matrixCoefficients.toString().padStart(2,"0")}.${bs.videoFullRangeFlag.toString().padStart(2,"0")}`, ws.endsWith(qs) && (ws = ws.slice(0, -15)), ws
        }
        if ("av1" === ws) {
          if (!os) {
            const ws = ss.width * ss.height;
            let Gs = (0, ns.nc)(Ps).level;
            for (const ss of Ps)
              if (ws <= ss.maxPictureSize) {
                Gs = ss.level;
                break
              } return `av01.0.${Gs.toString().padStart(2,"0")}M.08`
          }
          const ws = os.profile,
            Gs = os.level.toString().padStart(2, "0"),
            Es = os.tier ? "H" : "M",
            Ks = os.bitDepth.toString().padStart(2, "0"),
            bs = os.monochrome ? "1" : "0",
            Zs = 100 * os.chromaSubsamplingX + 10 * os.chromaSubsamplingY + 1 * (os.chromaSubsamplingX && os.chromaSubsamplingY ? os.chromaSamplePosition : 0);
          let Us, xs, qs, Qs;
          (0, us.o)(os) ? (Us = os.colourPrimaries, xs = os.transferCharacteristics, qs = os.matrixCoefficients, Qs = os.videoFullRangeFlag) : (Us = cs?.primaries ? ns.d[cs.primaries] : 1, xs = cs?.transfer ? ns.B[cs.transfer] : 1, qs = cs?.matrix ? ns.r[cs.matrix] : 1, Qs = cs?.fullRange ? 1 : 0);
          let Ms = `av01.${ws}.${Gs}${Es}.${Ks}`;
          return Ms += `.${bs}.${Zs.toString().padStart(3,"0")}`, Ms += `.${Us.toString().padStart(2,"0")}`, Ms += `.${xs.toString().padStart(2,"0")}`, Ms += `.${qs.toString().padStart(2,"0")}`, Ms += `.${Qs}`, Ms.endsWith(ks) && (Ms = Ms.slice(0, -17)), Ms
        }
        if ("prores" === ws) return Zs ?? "apch";
        throw null !== ws && (0, ns.O)(ws), new TypeError(`Unhandled codec '${ws}'.`)
      },
      Ds = (ss, ws, Gs) => {
        if ("aac" === ss) return ws >= 2 && Gs <= 24e3 ? "mp4a.40.29" : Gs <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === ss) return "mp3";
        if ("opus" === ss) return "opus";
        if ("vorbis" === ss) return "vorbis";
        if ("flac" === ss) return "flac";
        if ("ac3" === ss) return "ac-3";
        if ("eac3" === ss) return "ec-3";
        if ("dts" === ss) return "dtsc";
        if (Es.includes(ss)) return ss;
        throw new TypeError(`Unhandled codec '${ss}'.`)
      },
      ys = 48e3,
      Fs = /^pcm-([usf])(\d+)(be)?$/,
      zs = ss => {
        if ((0, ns.R)(Es.includes(ss)), "ulaw" === ss) return {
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
        const ws = Fs.exec(ss);
        let Gs;
        (0, ns.R)(ws), Gs = "u" === ws[1] ? "unsigned" : "s" === ws[1] ? "signed" : "float";
        return {
          dataType: Gs,
          sampleSize: Number(ws[2]) / 8,
          littleEndian: "be" !== ws[3],
          silentValue: "pcm-u8" === ss ? 128 : 0
        }
      },
      Os = ss => ss.startsWith("avc1") || ss.startsWith("avc3") ? "avc" : ss.startsWith("hev1") || ss.startsWith("hvc1") ? "hevc" : "vp8" === ss ? "vp8" : ss.startsWith("vp09") ? "vp9" : ss.startsWith("av01") ? "av1" : Qs.includes(ss) ? "prores" : "mp3" === ss || "mp4a.69" === ss || "mp4a.6B" === ss || "mp4a.6b" === ss || "mp4a.40.34" === ss ? "mp3" : ss.startsWith("mp4a.40.") || "mp4a.67" === ss ? "aac" : "opus" === ss || "Opus" === ss ? "opus" : "vorbis" === ss ? "vorbis" : "flac" === ss ? "flac" : "ac-3" === ss || "ac3" === ss ? "ac3" : "ec-3" === ss || "eac3" === ss ? "eac3" : Ms.includes(ss) ? "dts" : "ulaw" === ss ? "ulaw" : "alaw" === ss ? "alaw" : Fs.test(ss) ? ss : "webvtt" === ss ? "webvtt" : null,
      Is = ss => "avc" === ss ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === ss ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      es = ss => "aac" === ss ? {
        aac: {
          format: "aac"
        }
      } : "opus" === ss ? {
        opus: {
          format: "opus"
        }
      } : {},
      Bs = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Qs],
      Hs = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      Ts = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      hs = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Ss = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      ts = (ss, ws) => {
        if (!ss) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof ss) throw new TypeError("Video chunk metadata must be an object.");
        if (!ss.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ss.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ss.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Bs.some((ws => ss.decoderConfig.codec.startsWith(ws)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ss.decoderConfig.codedWidth) || ss.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(ss.decoderConfig.codedHeight) || ss.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== ss.decoderConfig.displayAspectWidth && (!Number.isInteger(ss.decoderConfig.displayAspectWidth) || ss.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== ss.decoderConfig.displayAspectHeight && (!Number.isInteger(ss.decoderConfig.displayAspectHeight) || ss.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== ss.decoderConfig.displayAspectWidth !== (void 0 !== ss.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== ss.decoderConfig.description && !(0, ns.Gb)(ss.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== ss.decoderConfig.colorSpace) {
          const {
            colorSpace: ws
          } = ss.decoderConfig;
          if ("object" !== typeof ws) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const Gs = Object.keys(ns.d);
          if (null != ws.primaries && !Gs.includes(ws.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Gs.join(", ")}.`);
          const us = Object.keys(ns.B);
          if (null != ws.transfer && !us.includes(ws.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${us.join(", ")}.`);
          const cs = Object.keys(ns.r);
          if (null != ws.matrix && !cs.includes(ws.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${cs.join(", ")}.`);
          if (null != ws.fullRange && "boolean" !== typeof ws.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (ss.decoderConfig.codec.startsWith("avc1") || ss.decoderConfig.codec.startsWith("avc3")) {
          if (!Hs.test(ss.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (ss.decoderConfig.codec.startsWith("hev1") || ss.decoderConfig.codec.startsWith("hvc1")) {
          if (!Ts.test(ss.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (ss.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== ss.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (ss.decoderConfig.codec.startsWith("vp09")) {
          if (!hs.test(ss.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (ss.decoderConfig.codec.startsWith("av01")) {
          if (!Ss.test(ss.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Qs.some((ws => ss.decoderConfig.codec.startsWith(ws))) && !Qs.some((ws => ss.decoderConfig.codec === ws))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Qs.join(", ")}.`);
        if (null !== ws && Os(ss.decoderConfig.codec) !== ws) throw new TypeError(`Video chunk metadata decoder configuration codec string '${ss.decoderConfig.codec}' does not fit to the track codec '${ws}'.`)
      },
      Rs = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      Ws = (ss, ws) => {
        if (!ss) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof ss) throw new TypeError("Audio chunk metadata must be an object.");
        if (!ss.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ss.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ss.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!Rs.some((ws => ss.decoderConfig.codec.startsWith(ws)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ss.decoderConfig.sampleRate) || ss.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(ss.decoderConfig.numberOfChannels) || ss.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== ss.decoderConfig.description && !(0, ns.Gb)(ss.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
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
          const ws = 42;
          if (!ss.decoderConfig.description || ss.decoderConfig.description.byteLength < ws) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (ss.decoderConfig.codec.startsWith("ac-3") || ss.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== ss.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (ss.decoderConfig.codec.startsWith("ec-3") || ss.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== ss.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (ss.decoderConfig.codec.startsWith("dts")) {
          if (!Ms.includes(ss.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Ms.join(", ")}.`)
        } else if ((ss.decoderConfig.codec.startsWith("pcm") || ss.decoderConfig.codec.startsWith("ulaw") || ss.decoderConfig.codec.startsWith("alaw")) && !Es.includes(ss.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Es.join(", ")}).`);
        if (null !== ws && Os(ss.decoderConfig.codec) !== ws) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${ss.decoderConfig.codec}' does not fit to the track codec '${ws}'.`)
      },
      Vs = ss => {
        if (!ss) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof ss) throw new TypeError("Subtitle metadata must be an object.");
        if (!ss.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof ss.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof ss.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  44156: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ps,
      f: () => Us,
      g: () => Ms,
      h: () => bs,
      i: () => ls,
      k: () => os,
      m: () => Es
    });
    var us = Gs(44111),
      ns = Gs(44080),
      cs = Gs(44163);
    new Map, new Map;
    const Es = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("Encoding config must be an object.");
        if (!us.u.includes(ss.codec)) throw new TypeError(`Invalid video codec '${ss.codec}'. Must be one of: ${us.u.join(", ")}.`);
        const ws = ss.bitrate;
        if (void 0 === ss.quality && void 0 === ws) throw new TypeError("config.quality must be provided.");
        if (void 0 !== ss.quality && void 0 !== ws) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ss.quality && !(ss.quality instanceof Ps)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== ws && !(ws instanceof Ps) && (!Number.isInteger(ws) || ws <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
          if (void 0 !== ss.transform.crop && (0, cs.q)(ss.transform.crop, "config.transform."), void 0 !== ss.transform.process && "function" !== typeof ss.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== ss.transform.frameRate && (!Number.isFinite(ss.transform.frameRate) || ss.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== ss.transform.force && "boolean" !== typeof ss.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== ss.onEncodedPacket && "function" !== typeof ss.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ss.onEncoderConfig && "function" !== typeof ss.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ss.onEncodedSample && "function" !== typeof ss.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Ks(ss.codec, ss)
      },
      Ks = (ss, ws) => {
        if (!ws || "object" !== typeof ws) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== ws.alpha && !["discard", "keep"].includes(ws.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const Gs = ws.bitrateMode;
        if (void 0 !== Gs && !["constant", "variable"].includes(Gs)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== ws.latencyMode && !["quality", "realtime"].includes(ws.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== ws.fullCodecString && "string" !== typeof ws.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== ws.fullCodecString && (0, us.M)(ws.fullCodecString) !== ss) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ss}).`);
        if (void 0 !== ws.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(ws.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== ws.scalabilityMode && "string" !== typeof ws.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== ws.contentHint && "string" !== typeof ws.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      bs = ss => {
        const ws = ss.bitrateMode,
          Gs = ss.quality._toVideoRateControl(ss.codec, ss.width, ss.height, ws),
          cs = (ws, Gs, ns) => ({
            codec: ss.fullCodecString ?? (0, us.x)(ss.codec, ss.width, ss.height, ns, "keep" === ss.alpha),
            width: ss.width,
            height: ss.height,
            displayWidth: ss.squarePixelWidth,
            displayHeight: ss.squarePixelHeight,
            bitrate: ws,
            bitrateMode: Gs,
            alpha: ss.alpha ?? "discard",
            framerate: ss.framerate,
            latencyMode: ss.latencyMode,
            hardwareAcceleration: ss.hardwareAcceleration,
            scalabilityMode: ss.scalabilityMode,
            contentHint: ss.contentHint,
            ...(0, us.K)(ss.codec)
          }),
          Es = [];
        return null !== Gs.quantizer && Es.push({
          config: cs(void 0, "quantizer", Gs.bitrate),
          quantizer: Gs.quantizer
        }), "quantizer" !== Gs.bitrateMode && Es.push({
          config: cs(Gs.bitrate, Gs.bitrateMode, Gs.bitrate),
          quantizer: null
        }), (0, ns.R)(Es.length > 0), Es
      },
      os = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("Encoding config must be an object.");
        if (!us.e.includes(ss.codec)) throw new TypeError(`Invalid audio codec '${ss.codec}'. Must be one of: ${us.e.join(", ")}.`);
        const ws = ss.bitrate;
        if (void 0 === ss.quality && void 0 === ws && !us.q.includes(ss.codec) && "flac" !== ss.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== ss.quality && void 0 !== ws) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ss.quality && !(ss.quality instanceof Ps)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== ws && !(ws instanceof Ps) && (!Number.isInteger(ws) || ws <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
        Zs(ss.codec, ss)
      },
      Zs = (ss, ws) => {
        if (!ws || "object" !== typeof ws) throw new TypeError("Encoding options must be an object.");
        const Gs = ws.bitrateMode;
        if (void 0 !== Gs && !["constant", "variable"].includes(Gs)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== ws.fullCodecString && "string" !== typeof ws.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== ws.fullCodecString && (0, us.M)(ws.fullCodecString) !== ss) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ss}).`)
      },
      Us = ss => {
        const ws = ss.bitrateMode;
        return {
          codec: ss.fullCodecString ?? (0, us.w)(ss.codec, ss.numberOfChannels, ss.sampleRate),
          numberOfChannels: ss.numberOfChannels,
          sampleRate: ss.sampleRate,
          bitrate: ss.quality?._toAudioBitrate(ss.codec),
          bitrateMode: ss.quality?._bitrateMode ?? ws,
          ...(0, us.H)(ss.codec)
        }
      };
    class Ps {
      constructor(ss) {
        if ("number" !== typeof ss && "string" !== typeof ss || (ss = {
            quality: ss
          }), !ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.bitrateMode && !["constant", "variable"].includes(ss.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in ss) {
          if ("string" === typeof ss.quality ? !(ss.quality in xs) : "number" !== typeof ss.quality || Number.isNaN(ss.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== ss.preferBitrate && "boolean" !== typeof ss.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in ss || "quantizer" in ss) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof ss.quality ? xs[ss.quality] : ss.quality, this._preferBitrate = ss.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== ss.bitrate && (!Number.isInteger(ss.bitrate) || ss.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== ss.quantizer && (!Number.isInteger(ss.quantizer) || ss.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === ss.bitrate && void 0 === ss.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in ss) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = ss.bitrate, this._quantizer = ss.quantizer
        }
        this._bitrateMode = ss.bitrateMode
      }
      _toVideoRateControl(ss, ws, Gs, us) {
        const cs = qs[ss];
        let Es, Ks = null,
          bs = this._bitrateMode ?? us ?? "variable";
        if (void 0 !== this._quantizer) {
          if (cs)
            if (this._quantizer < cs.min || this._quantizer > cs.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${ss}'; must be between ${cs.min} and ${cs.max}.`)
            } else Ks = this._quantizer, void 0 === this._bitrate && (bs = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${ss}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && cs && !this._preferBitrate && ((0, ns.R)(void 0 !== this._quality), Ks = (0, ns.eb)(Math.round((0, ns.qc)(cs.worst, cs.best, this._quality)), cs.min, cs.max));
        if (void 0 !== this._bitrate) Es = this._bitrate;
        else {
          let us = this._quality;
          void 0 === us && ((0, ns.R)(null !== Ks && cs), us = (0, ns.eb)((Ks - cs.worst) / (cs.best - cs.worst), 0, 1)), Es = Qs(ss, ws, Gs, ks(us))
        }
        return {
          quantizer: Ks,
          bitrate: Es,
          bitrateMode: bs
        }
      }
      _toVideoBitrate(ss, ws, Gs) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, ns.R)(void 0 !== this._quality), Qs(ss, ws, Gs, ks(this._quality)))
      }
      _toAudioBitrate(ss) {
        if (us.q.includes(ss) || "flac" === ss) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const ws = ks(this._quality),
          Gs = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [ss];
        if (!Gs) throw new Error(`Unhandled codec: ${ss}`);
        let ns = Gs * ws;
        if ("aac" === ss) {
          ns = [96e3, 128e3, 16e4, 192e3].reduce(((ss, ws) => Math.abs(ws - ns) < Math.abs(ss - ns) ? ws : ss))
        } else if ("opus" === ss || "vorbis" === ss) ns = Math.max(6e3, ns);
        else if ("mp3" === ss) {
          ns = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((ss, ws) => Math.abs(ws - ns) < Math.abs(ss - ns) ? ws : ss))
        }
        return 1e3 * Math.round(ns / 1e3)
      }
    }
    const xs = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      qs = {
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
      ks = ss => .3 * Math.exp(2.5538 * ss),
      Qs = (ss, ws, Gs, us) => {
        const ns = ws * Gs,
          cs = 3e6,
          Es = cs * Math.pow(ns / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [ss] * us;
        return 1e3 * Math.ceil(Es / 1e3)
      },
      Ms = (ss, ws) => "avc" === ss ? {
        avc: {
          quantizer: ws
        }
      } : "hevc" === ss ? {
        hevc: {
          quantizer: ws
        }
      } : "vp9" === ss ? {
        vp9: {
          quantizer: ws
        }
      } : "av1" === ss ? {
        av1: {
          quantizer: ws
        }
      } : void(0, ns.R)(!1),
      ls = (ss, ws) => void 0 !== ss ? ss : void 0 !== ws ? ws instanceof Ps ? ws : new Ps({
        bitrate: ws
      }) : void 0
  },
  44119: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs
    });
    var us, ns = Gs(44080);
    ! function(ss) {
      ss[ss.Silent = 0] = "Silent", ss[ss.Errors = 1] = "Errors", ss[ss.Warnings = 2] = "Warnings", ss[ss.Info = 3] = "Info"
    }(us || (us = {}));
    class cs {
      constructor() {}
      static get level() {
        return cs._level
      }
      static set level(ss) {
        if (ss !== us.Silent && ss !== us.Errors && ss !== us.Warnings && ss !== us.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        cs._level = ss
      }
      static get _emitter() {
        return cs._emitterInstance ??= new ns.l
      }
      static on(ss, ws, Gs) {
        return cs._emitter.on(ss, ws, Gs)
      }
      static _error() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        cs._emitter._emit("error", ws), cs._level >= us.Errors && console.error(...ws)
      }
      static _warn() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        cs._emitter._emit("warn", ws), cs._level >= us.Warnings && console.warn(...ws)
      }
      static _info() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        cs._emitter._emit("info", ws), cs._level >= us.Info && console.info(...ws)
      }
    }
    cs._level = us.Info, cs._emitterInstance = null
  },
  44169: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => os,
      e: () => Zs,
      h: () => bs,
      j: () => Us,
      n: () => Es
    });
    Gs(44097);
    var us = Gs(44111);
    Gs(44080), Gs(44129);
    var ns = Gs(44147);
    Gs(44163), Gs(44156);
    Gs(44117), Gs(44119), "function" === typeof SuppressedError && SuppressedError;
    class cs {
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
    class Es extends cs {
      constructor(ss) {
        if (super(), !us.u.includes(ss)) throw new TypeError(`Invalid video codec '${ss}'. Must be one of: ${us.u.join(", ")}.`);
        this._codec = ss
      }
    }
    const Ks = (ss, ws) => {
      if (ss.metadata.hasOnlyKeyPackets && "key" !== ws.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class bs extends Es {
      constructor(ss) {
        super(ss)
      }
      add(ss, ws) {
        if (!(ss instanceof ns.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (ss.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== ws && (!ws || "object" !== typeof ws)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), Ks(this._connectedTrack, ss), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, ss, ws)
      }
    }
    class os extends cs {
      constructor(ss) {
        if (super(), !us.e.includes(ss)) throw new TypeError(`Invalid audio codec '${ss}'. Must be one of: ${us.e.join(", ")}.`);
        this._codec = ss
      }
    }
    class Zs extends os {
      constructor(ss) {
        super(ss)
      }
      add(ss, ws) {
        if (!(ss instanceof ns.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (ss.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== ws && (!ws || "object" !== typeof ws)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, ss, ws)
      }
    }
    class Us extends cs {
      constructor(ss) {
        if (super(), !us.s.includes(ss)) throw new TypeError(`Invalid subtitle codec '${ss}'. Must be one of: ${us.s.join(", ")}.`);
        this._codec = ss
      }
    }
  },
  44086: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      g: () => bs,
      i: () => ns,
      k: () => Ks,
      m: () => Es,
      p: () => os
    });
    var us = Gs(44080);
    class ns {
      constructor(ss, ws) {
        if (this.data = ss, this.mimeType = ws, !(ss instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof ws) throw new TypeError("mimeType must be a string.")
      }
    }
    class cs {
      constructor(ss, ws, Gs, us) {
        if (this.data = ss, this.mimeType = ws, this.name = Gs, this.description = us, !(ss instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== ws && "string" !== typeof ws) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== Gs && "string" !== typeof Gs) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== us && "string" !== typeof us) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const Es = ss => {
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
          for (const ws of ss.images) {
            if (!ws || "object" !== typeof ws) throw new TypeError("Each image in tags.images must be an object.");
            if (!(ws.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof ws.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(ws.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== ss.comment && "string" !== typeof ss.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== ss.raw) {
          if (!ss.raw || "object" !== typeof ss.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const ws of Object.values(ss.raw))
            if (null !== ws && "string" !== typeof ws && (!Array.isArray(ws) || !ws.every((ss => "string" === typeof ss))) && !(ws instanceof Uint8Array) && !(ws instanceof ns) && !(ws instanceof cs) && !(0, us.Zb)(ws)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      Ks = ss => void 0 === ss.title && void 0 === ss.description && void 0 === ss.artist && void 0 === ss.album && void 0 === ss.albumArtist && void 0 === ss.trackNumber && void 0 === ss.tracksTotal && void 0 === ss.discNumber && void 0 === ss.discsTotal && void 0 === ss.genre && void 0 === ss.beatsPerMinute && void 0 === ss.date && void 0 === ss.lyrics && (!ss.images || 0 === ss.images.length) && void 0 === ss.comment && (void 0 === ss.raw || 0 === Object.keys(ss.raw).length),
      bs = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      os = ss => {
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
  44080: (ss, ws, Gs) => {
    function us(ss) {
      if (!ss) throw new Error("Assertion failed.")
    }
    Gs.d(ws, {
      $b: () => Mw,
      $c: () => xs,
      Ab: () => vs,
      B: () => Bs,
      Bc: () => Es,
      Bd: () => rw,
      Cb: () => Gw,
      Db: () => mw,
      E: () => Fs,
      Ed: () => ew,
      Fc: () => Dw,
      Gb: () => hs,
      Gd: () => Lw,
      H: () => ds,
      Ib: () => xw,
      Id: () => gs,
      J: () => Ow,
      Jc: () => uw,
      Lb: () => kw,
      Lc: () => Vs,
      Mc: () => Cs,
      N: () => zw,
      O: () => ps,
      Pb: () => Uw,
      Qc: () => ms,
      R: () => us,
      Rc: () => Rs,
      Sb: () => Ew,
      Tb: () => Is,
      U: () => Ws,
      Uc: () => Us,
      Vb: () => ls,
      Vc: () => sw,
      Wb: () => yw,
      Xc: () => is,
      Y: () => gw,
      Zb: () => Yw,
      _: () => ts,
      ab: () => bs,
      bc: () => Ms,
      c: () => Ss,
      d: () => es,
      dc: () => ow,
      dd: () => Ww,
      eb: () => Ns,
      gb: () => Vw,
      gc: () => Fw,
      h: () => jw,
      hb: () => lw,
      hd: () => as,
      ib: () => Ts,
      id: () => fs,
      jc: () => Cw,
      l: () => vw,
      lb: () => ks,
      ld: () => Ys,
      n: () => Ks,
      nc: () => Qs,
      od: () => Iw,
      pb: () => Kw,
      pd: () => zs,
      qc: () => Xs,
      r: () => Hs,
      rb: () => os,
      rd: () => Os,
      ub: () => Ls,
      uc: () => qw,
      v: () => cs,
      vd: () => pw,
      wd: () => Ds,
      x: () => Jw,
      xc: () => As,
      yb: () => ww,
      zc: () => qs,
      zd: () => rs
    });
    const ns = Math.PI / 180,
      cs = 180 / Math.PI,
      Es = ss => {
        const ws = (ss % 360 + 360) % 360;
        if (0 === ws || 90 === ws || 180 === ws || 270 === ws) return ws;
        throw new Error(`Invalid rotation ${ss}.`)
      },
      Ks = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      bs = (ss, ws, Gs) => {
        const [us, ns, , cs, Es] = ss, Ks = Math.abs(us) * ws + Math.abs(cs) * Gs, bs = Math.abs(ns) * ws + Math.abs(Es) * Gs;
        return qs(qs(Ps(-ws / 2, -Gs / 2), ss), Ps(Ks / 2, bs / 2))
      },
      os = ss => {
        const [ws, Gs] = ss, us = Math.atan2(Gs, Zs(ss) ? -ws : ws);
        return Es(is(us * cs, 90))
      },
      Zs = ss => {
        const [ws, Gs, , us, ns] = ss;
        return ws * ns - Gs * us < 0
      },
      Us = ss => {
        const ws = ss * ns,
          Gs = Math.round(Math.cos(ws)),
          us = Math.round(Math.sin(ws));
        return [Gs, us, 0, -us, Gs, 0, 0, 0, 1]
      },
      Ps = (ss, ws) => [1, 0, 0, 0, 1, 0, ss, ws, 1],
      xs = (ss, ws) => [ss, 0, 0, 0, ws, 0, 0, 0, 1],
      qs = (ss, ws) => {
        const Gs = new Array(9);
        for (let us = 0; us < 3; us++)
          for (let ns = 0; ns < 3; ns++) Gs[3 * us + ns] = ss[3 * us] * ws[ns] + ss[3 * us + 1] * ws[3 + ns] + ss[3 * us + 2] * ws[6 + ns];
        return Gs
      },
      ks = (ss, ws, Gs, us) => ({
        rotation: Es(ss + (ws ? -Gs : Gs)),
        flip: ws !== us
      }),
      Qs = ss => ss && ss[ss.length - 1],
      Ms = ss => ss >= 0 && ss < 2 ** 32,
      ls = ss => ss >= -(2 ** 31) && ss < 2 ** 31,
      Cs = ss => {
        let ws = 0;
        for (; 0 === ss.readBits(1) && ws < 32;) ws++;
        if (ws >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << ws) - 1 + ss.readBits(ws)
      },
      ms = ss => {
        const ws = Cs(ss);
        return 0 === (1 & ws) ? -(ws >> 1) : ws + 1 >> 1
      },
      gs = (ss, ws, Gs, us) => {
        for (let ns = ws; ns < Gs; ns++) {
          const ws = Math.floor(ns / 8);
          let cs = ss[ws];
          const Es = 7 - (7 & ns);
          cs &= ~(1 << Es), cs |= (us & 1 << Gs - ns - 1) >> Gs - ns - 1 << Es, ss[ws] = cs
        }
      },
      rs = ss => ss.constructor === Uint8Array ? ss : ArrayBuffer.isView(ss) ? new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength) : new Uint8Array(ss),
      Ds = ss => ss.constructor === DataView ? ss : ArrayBuffer.isView(ss) ? new DataView(ss.buffer, ss.byteOffset, ss.byteLength) : new DataView(ss),
      ys = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const ws = new Uint8Array(3 * ss.length);
          let Gs = 0;
          for (let us = 0; us < ss.length; us++) {
            let ns = ss.charCodeAt(us);
            if (ns < 128) ws[Gs++] = ns;
            else if (ns < 2048) ws[Gs++] = 192 | ns >> 6, ws[Gs++] = 128 | 63 & ns;
            else if (ns < 55296 || ns > 57343) ws[Gs++] = 224 | ns >> 12, ws[Gs++] = 128 | ns >> 6 & 63, ws[Gs++] = 128 | 63 & ns;
            else {
              const cs = us + 1 < ss.length ? ss.charCodeAt(us + 1) : 0;
              ns < 56320 && cs >= 56320 && cs <= 57343 ? (ns = 65536 + (ns - 55296 << 10) + (cs - 56320), us++, ws[Gs++] = 240 | ns >> 18, ws[Gs++] = 128 | ns >> 12 & 63, ws[Gs++] = 128 | ns >> 6 & 63, ws[Gs++] = 128 | 63 & ns) : (ws[Gs++] = 239, ws[Gs++] = 191, ws[Gs++] = 189)
            }
          }
          return ws.slice(0, Gs)
        }
      },
      Fs = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const ws = ss.trim().toLowerCase();
          if ("utf-8" === ws || "utf8" === ws || "unicode-1-1-utf-8" === ws) this.encoding = "utf-8";
          else if ("utf-16le" === ws || "utf-16" === ws) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== ws) throw new RangeError(`The encoding label provided ('${ss}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(ss) {
          const ws = ss ? rs(ss) : new Uint8Array(0),
            Gs = [];
          if ("utf-8" === this.encoding) {
            let ss = ws.length >= 3 && 239 === ws[0] && 187 === ws[1] && 191 === ws[2] ? 3 : 0;
            for (; ss < ws.length;) {
              const us = ws[ss];
              if (us < 128) {
                Gs.push(us), ss++;
                continue
              }
              let ns, cs;
              if (us >= 194 && us < 224) ns = 1, cs = 31 & us;
              else if (us >= 224 && us < 240) ns = 2, cs = 15 & us;
              else {
                if (!(us >= 240 && us < 245)) {
                  Gs.push(65533), ss++;
                  continue
                }
                ns = 3, cs = 7 & us
              }
              let Es = 224 === us ? 160 : 240 === us ? 144 : 128,
                Ks = 237 === us ? 159 : 244 === us ? 143 : 191,
                bs = 1;
              for (; bs <= ns; bs++) {
                const Gs = ss + bs < ws.length ? ws[ss + bs] : 0;
                if (Gs < Es || Gs > Ks) break;
                cs = cs << 6 | 63 & Gs, Es = 128, Ks = 191
              }
              ss += bs, bs <= ns ? Gs.push(65533) : cs >= 65536 ? (cs -= 65536, Gs.push(55296 | cs >> 10, 56320 | 1023 & cs)) : Gs.push(cs)
            }
          } else {
            const ss = "utf-16le" === this.encoding,
              us = ss ? 255 : 254,
              ns = ss ? 254 : 255;
            let cs = ws.length >= 2 && ws[0] === us && ws[1] === ns ? 2 : 0;
            for (; cs + 1 < ws.length;) {
              const us = ss ? ws[cs] | ws[cs + 1] << 8 : ws[cs] << 8 | ws[cs + 1];
              if (cs += 2, us >= 55296 && us <= 56319) {
                const ns = cs + 1 < ws.length ? ss ? ws[cs] | ws[cs + 1] << 8 : ws[cs] << 8 | ws[cs + 1] : -1;
                ns >= 56320 && ns <= 57343 ? (Gs.push(us, ns), cs += 2) : Gs.push(65533)
              } else us >= 56320 && us <= 57343 ? Gs.push(65533) : Gs.push(us)
            }
            cs < ws.length && Gs.push(65533)
          }
          let us = "";
          for (let ns = 0; ns < Gs.length; ns += 8192) us += String.fromCharCode(...Gs.slice(ns, ns + 8192));
          return us
        }
      },
      zs = new Fs,
      Os = new ys,
      Is = ss => {
        for (let ws = 0; ws < ss.length; ws++) {
          if (ss.charCodeAt(ws) > 255) return !1
        }
        return !0
      },
      es = {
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
      Hs = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      Ts = ss => !ss || null == ss.primaries && null == ss.transfer && null == ss.matrix && null == ss.fullRange,
      hs = ss => ss instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ss instanceof SharedArrayBuffer || ArrayBuffer.isView(ss);
    class Ss {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let ss;
        const ws = new Promise((ws => {
            let Gs = !1;
            ss = () => {
              Gs || (ws(), this.pending--, Gs = !0)
            }
          })),
          Gs = this.currentPromise;
        return this.currentPromise = ws, this.pending++, await Gs, ss
      }
    }
    const ts = ss => [...ss].map((ss => ss.toString(16).padStart(2, "0"))).join(""),
      Rs = ss => (ss = (ss = (ss = (ss = (ss = ss >> 1 & 1431655765 | (1431655765 & ss) << 1) >> 2 & 858993459 | (858993459 & ss) << 2) >> 4 & 252645135 | (252645135 & ss) << 4) >> 8 & 16711935 | (16711935 & ss) << 8) >> 16 & 65535 | (65535 & ss) << 16) >>> 0,
      Ws = (ss, ws, Gs) => {
        let us = 0,
          ns = ss.length - 1,
          cs = -1;
        for (; us <= ns;) {
          const Es = us + (ns - us + 1) / 2 | 0;
          Gs(ss[Es]) <= ws ? (cs = Es, us = Es + 1) : ns = Es - 1
        }
        return cs
      },
      Vs = () => {
        let ss, ws;
        return {
          promise: new Promise(((Gs, us) => {
            ss = Gs, ws = us
          })),
          resolve: ss,
          reject: ws
        }
      },
      Ls = (ss, ws) => {
        for (let Gs = ss.length - 1; Gs >= 0; Gs--)
          if (ws(ss[Gs])) return Gs;
        return -1
      },
      ps = ss => {
        throw new Error(`Unexpected value: ${ss}`)
      },
      vs = (ss, ws, Gs) => {
        const us = ss.getUint8(ws),
          ns = ss.getUint8(ws + 1),
          cs = ss.getUint8(ws + 2);
        return Gs ? us | ns << 8 | cs << 16 : us << 16 | ns << 8 | cs
      },
      Ys = (ss, ws, Gs, us) => {
        Gs >>>= 0, Gs &= 16777215, us ? (ss.setUint8(ws, 255 & Gs), ss.setUint8(ws + 1, Gs >>> 8 & 255), ss.setUint8(ws + 2, Gs >>> 16 & 255)) : (ss.setUint8(ws, Gs >>> 16 & 255), ss.setUint8(ws + 1, Gs >>> 8 & 255), ss.setUint8(ws + 2, 255 & Gs))
      },
      as = (ss, ws, Gs, us) => {
        (Gs = Ns(Gs, -8388608, 8388607)) < 0 && (Gs = Gs + 16777216 & 16777215), Ys(ss, ws, Gs, us)
      },
      fs = (ss, ws, Gs, us) => {
        us ? (ss.setUint32(ws + 0, Gs, !0), ss.setInt32(ws + 4, Math.floor(Gs / 2 ** 32), !0)) : (ss.setInt32(ws + 0, Math.floor(Gs / 2 ** 32), !0), ss.setUint32(ws + 4, Gs, !0))
      },
      Ns = (ss, ws, Gs) => Math.max(ws, Math.min(Gs, ss)),
      Xs = (ss, ws, Gs) => ss + (ws - ss) * Gs,
      As = (ss, ws) => ss - Math.floor(ss / ws) * ws,
      ds = "und",
      is = (ss, ws) => Math.round(ss / ws) * ws,
      sw = (ss, ws) => Math.round(ss * ws) / ws,
      ww = (ss, ws) => Math.floor(ss * ws) / ws,
      Gw = ss => {
        let ws = 0;
        for (; ss;) ws++, ss >>= 1;
        return ws
      },
      uw = ss => {
        let ws = 0;
        for (; 0 !== ss;) ss &= ss - 1, ws++;
        return ws
      },
      nw = /^[a-z]{3}$/,
      Ew = ss => nw.test(ss),
      Jw = 1e6 * (1 + Number.EPSILON),
      Kw = (ss, ws) => {
        const Gs = ss < 0 ? -1 : 1;
        let us = 0,
          ns = 1,
          cs = 1,
          Es = 0,
          Ks = ss = Math.abs(ss);
        for (;;) {
          const ss = Math.floor(Ks),
            bs = ss * cs + us,
            os = ss * Es + ns;
          if (os > ws) return {
            num: Gs * cs,
            den: Es
          };
          if (us = cs, ns = Es, cs = bs, Es = os, Ks = 1 / (Ks - ss), !isFinite(Ks)) break
        }
        return {
          num: Gs * cs,
          den: Es
        }
      };
    class jw {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(ss) {
        return this.currentPromise = this.currentPromise.then(ss)
      }
    }
    let bw = null;
    const ow = () => null !== bw ? bw : bw = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let Zw = null;
    const Uw = () => null !== Zw ? Zw : Zw = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let Pw = null;
    const xw = () => null !== Pw ? Pw : Pw = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const qw = ss => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${ss} is not available in this environment.` : `${ss} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      kw = ss => ss instanceof DOMException && "QuotaExceededError" === ss.name && /reclaimed/i.test(ss.message),
      Qw = (async () => {})().constructor,
      Mw = ss => ss instanceof Qw || ss instanceof Promise || "function" === typeof ss?.then,
      lw = (ss, ws) => -1 !== ss ? ss : ws,
      Cw = function*(ss) {
        for (const ws in ss) {
          const Gs = ss[ws];
          void 0 !== Gs && (yield {
            key: ws,
            value: Gs
          })
        }
      },
      mw = ss => {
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
      gw = ss => {
        let ws = "";
        for (let Gs = 0; Gs < ss.length; Gs++) ws += String.fromCharCode(ss[Gs]);
        return btoa(ws)
      },
      rw = (ss, ws) => {
        if (ss.length !== ws.length) return !1;
        for (let Gs = 0; Gs < ss.length; Gs++)
          if (ss[Gs] !== ws[Gs]) return !1;
        return !0
      },
      Dw = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      yw = ss => "number" === typeof ss && !Number.isNaN(ss),
      Fw = (ss, ws) => {
        if (ws.includes("://")) return ws;
        if (ss.includes("://")) {
          const ws = ss.indexOf("?"); - 1 !== ws && (ss = ss.slice(0, ws))
        }
        let Gs;
        if (ws.startsWith("/")) {
          const us = ss.indexOf("://");
          if (-1 === us) Gs = ws;
          else {
            const ns = ss.indexOf("/", us + 3);
            Gs = -1 === ns ? ss + ws : ss.slice(0, ns) + ws
          }
        } else {
          const us = ss.lastIndexOf("/");
          Gs = -1 === us ? ws : ss.slice(0, us + 1) + ws
        }
        let us = "";
        const ns = Gs.indexOf("://");
        if (-1 !== ns) {
          const ss = Gs.indexOf("/", ns + 3); - 1 !== ss && (us = Gs.slice(0, ss), Gs = Gs.slice(ss))
        }
        const cs = Gs.split("/"),
          Es = [];
        for (const Ks of cs) ".." === Ks ? Es.pop() : "." !== Ks && Es.push(Ks);
        return us + Es.join("/")
      },
      zw = (ss, ws) => {
        let Gs = -1,
          us = 1 / 0;
        for (let ns = 0; ns < ss.length; ns++) {
          const cs = ws(ss[ns]);
          cs < us && (us = cs, Gs = ns)
        }
        return Gs
      },
      Ow = (ss, ws) => {
        let Gs = -1,
          us = -1 / 0;
        for (let ns = 0; ns < ss.length; ns++) {
          const cs = ws(ss[ns]);
          cs > us && (us = cs, Gs = ns)
        }
        return Gs
      },
      Iw = ss => {
        us(Number.isInteger(ss.num)), us(Number.isInteger(ss.den)), us(0 !== ss.den);
        let ws = Math.abs(ss.num),
          Gs = Math.abs(ss.den);
        for (; 0 !== Gs;) {
          const ss = ws % Gs;
          ws = Gs, Gs = ss
        }
        const ns = ws || 1;
        return {
          num: ss.num / ns,
          den: ss.den / ns
        }
      },
      ew = (ss, ws) => {
        if ("object" !== typeof ss || !ss) throw new TypeError(`${ws} must be an object.`);
        if (!Number.isInteger(ss.left) || ss.left < 0) throw new TypeError(`${ws}.left must be a non-negative integer.`);
        if (!Number.isInteger(ss.top) || ss.top < 0) throw new TypeError(`${ws}.top must be a non-negative integer.`);
        if (!Number.isInteger(ss.width) || ss.width < 0) throw new TypeError(`${ws}.width must be a non-negative integer.`);
        if (!Number.isInteger(ss.height) || ss.height < 0) throw new TypeError(`${ws}.height must be a non-negative integer.`)
      };
    let Bw, Hw = 1;
    const Tw = new Map,
      hw = new Map,
      Sw = () => "undefined" === typeof window,
      tw = () => {
        const ss = new Map,
          ws = new Map;
        self.onmessage = Gs => {
          const us = Gs.data;
          switch (us.type) {
            case "set-timeout": {
              const ws = setTimeout((() => {
                ss.delete(us.timerId), self.postMessage({
                  type: "fire",
                  timerId: us.timerId
                })
              }), us.delay);
              ss.set(us.timerId, ws)
            }
            break;
            case "set-interval": {
              const ss = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: us.timerId
                })
              }), us.delay);
              ws.set(us.timerId, ss)
            }
            break;
            case "clear-timeout": {
              const ws = ss.get(us.timerId);
              void 0 !== ws && (clearTimeout(ws), ss.delete(us.timerId))
            }
            break;
            case "clear-interval": {
              const ss = ws.get(us.timerId);
              void 0 !== ss && (clearInterval(ss), ws.delete(us.timerId))
            }
          }
        }
      },
      Rw = () => {
        if (Bw) return Bw;
        const ss = `(${tw.toString()})();`,
          ws = URL.createObjectURL(new Blob([ss], {
            type: "text/javascript"
          }));
        return Bw = new Worker(ws), URL.revokeObjectURL(ws), Bw.onmessage = ss => {
          const ws = ss.data,
            Gs = Tw.get(ws.timerId);
          if (Gs) return Tw.delete(ws.timerId), void Gs();
          const us = hw.get(ws.timerId);
          us && us()
        }, Bw
      },
      Ww = (ss, ws) => {
        if (Sw()) return {
          id: setInterval(ss, ws)
        };
        const Gs = Hw++;
        return hw.set(Gs, (() => {
          ss()
        })), Rw().postMessage({
          type: "set-interval",
          timerId: Gs,
          delay: ws
        }), {
          id: Gs
        }
      },
      Vw = ss => {
        Sw() ? clearInterval(ss.id) : (us("number" === typeof ss.id), hw.delete(ss.id), Rw().postMessage({
          type: "clear-interval",
          timerId: ss.id
        }))
      },
      Lw = ss => new Promise((ws => setTimeout(ws, ss))),
      pw = ss => Array.isArray(ss) ? ss : [ss];
    class vw {
      constructor() {
        this._listeners = new Map
      }
      on(ss, ws, Gs) {
        this._listeners.has(ss) || this._listeners.set(ss, new Set);
        const us = {
          ko: ws,
          once: Gs?.once ?? !1
        };
        return this._listeners.get(ss).add(us), () => {
          this._listeners.get(ss)?.delete(us)
        }
      }
      _emit() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        const [us, ns] = ws, cs = this._listeners.get(us);
        if (cs)
          for (const Ks of cs) {
            try {
              Ks.ko(ns)
            } catch (Es) {
              console.error(Es)
            }
            Ks.once && cs.delete(Ks)
          }
      }
    }
    const Yw = ss => null !== ss && "object" === typeof ss && Object.getPrototypeOf(ss) === Object.prototype && Object.values(ss).every((ss => "string" === typeof ss))
  },
  44088: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => RG,
      f: () => WG,
      j: () => tG,
      k: () => hG,
      m: () => LG
    });
    var us = Gs(44097),
      ns = Gs(44111);
    var cs;
    ! function(ss) {
      ss[ss.FrameCount = 1] = "FrameCount", ss[ss.FileSize = 2] = "FileSize", ss[ss.Toc = 4] = "Toc"
    }(cs || (cs = {}));
    var Es = Gs(44119),
      Ks = Gs(44080);
    class bs {
      constructor(ss, ws, Gs, us, ns) {
        this.bytes = ss, this.view = ws, this.offset = Gs, this.start = us, this.end = ns, this.bufferPos = us - Gs
      }
      static tempFromBytes(ss) {
        return new bs(ss, (0, Ks.wd)(ss), 0, 0, ss.length)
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
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - ss;
        if (ss < this.start || ss + ws > this.end) throw new RangeError("Slicing outside of original slice.");
        return new bs(this.bytes, this.view, this.offset, ss, ss + ws)
      }
    }
    const os = (ss, ws) => {
        if (ss.filePos < ss.start || ss.filePos + ws > ss.end) throw new RangeError(`Tried reading [${ss.filePos}, ${ss.filePos+ws}), but slice is [${ss.start}, ${ss.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Zs = (ss, ws) => {
        os(ss, ws);
        const Gs = ss.bytes.subarray(ss.bufferPos, ss.bufferPos + ws);
        return ss.bufferPos += ws, Gs
      };
    var Us, Ps;
    ! function(ss) {
      ss[ss.Unsynchronisation = 128] = "Unsynchronisation", ss[ss.ExtendedHeader = 64] = "ExtendedHeader", ss[ss.ExperimentalIndicator = 32] = "ExperimentalIndicator", ss[ss.Footer = 16] = "Footer"
    }(Us || (Us = {})),
    function(ss) {
      ss[ss.ISO_8859_1 = 0] = "ISO_8859_1", ss[ss.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ss[ss.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ss[ss.UTF_8 = 3] = "UTF_8"
    }(Ps || (Ps = {}));
    var xs = Gs(44086);
    class qs {
      constructor(ss) {
        this.mutex = new Ks.c, this.trackTimestampInfo = new WeakMap, this.output = ss
      }
      onTrackClose(ss) {}
      validateTimestamp(ss, ws, Gs) {
        let us = this.trackTimestampInfo.get(ss);
        if (us) {
          if (Gs && (us.maxTimestampBeforeLastKeyPacket = us.maxTimestamp), null !== us.maxTimestampBeforeLastKeyPacket && ws < us.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${ws}s, but largest timestamp is ${us.maxTimestampBeforeLastKeyPacket}s.`);
          us.maxTimestamp = Math.max(us.maxTimestamp, ws)
        } else {
          if (!Gs) throw new Error("First packet must be a key packet.");
          us = {
            maxTimestamp: ws,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(ss, us)
        }
      }
    }
    var ks = Gs(44117),
      Qs = Gs(44105);
    var Ms = Gs(44129),
      ls = Gs(44126);
    class Cs {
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
        for (let ws = 0; ws < ss.length; ws++) this.helperView.setUint8(ws % 8, ss.charCodeAt(ws)), ws % 8 === 7 && this.writer.write(this.helper);
        ss.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, ss.length % 8))
      }
      writeBox(ss) {
        if (this.offsets.set(ss, this.writer.getPos()), ss.contents && !ss.children) this.writeBoxHeader(ss, ss.size ?? ss.contents.byteLength + 8), this.writer.write(ss.contents);
        else {
          const ws = this.writer.getPos();
          if (this.writeBoxHeader(ss, 0), ss.contents && this.writer.write(ss.contents), ss.children)
            for (const ns of ss.children) ns && this.writeBox(ns);
          const Gs = this.writer.getPos(),
            us = ss.size ?? Gs - ws;
          this.writer.seek(ws), this.writeBoxHeader(ss, us), this.writer.seek(Gs)
        }
      }
      writeBoxHeader(ss, ws) {
        this.writeU32(ss.largeSize ? 1 : ws), this.writeAscii(ss.type), ss.largeSize && this.writeU64(ws)
      }
      measureBoxHeader(ss) {
        return 8 + (ss.largeSize ? 8 : 0)
      }
      patchBox(ss) {
        const ws = this.offsets.get(ss);
        (0, Ks.R)(void 0 !== ws);
        const Gs = this.writer.getPos();
        this.writer.seek(ws), this.writeBox(ss), this.writer.seek(Gs)
      }
      measureBox(ss) {
        if (ss.contents && !ss.children) {
          return this.measureBoxHeader(ss) + ss.contents.byteLength
        } {
          let ws = this.measureBoxHeader(ss);
          if (ss.contents && (ws += ss.contents.byteLength), ss.children)
            for (const Gs of ss.children) Gs && (ws += this.measureBox(Gs));
          return ws
        }
      }
    }
    const ms = new Uint8Array(8),
      gs = new DataView(ms.buffer),
      rs = ss => [(ss % 256 + 256) % 256],
      Ds = ss => (gs.setUint16(0, ss, !1), [ms[0], ms[1]]),
      ys = ss => (gs.setInt16(0, ss, !1), [ms[0], ms[1]]),
      Fs = ss => (gs.setUint32(0, ss, !1), [ms[1], ms[2], ms[3]]),
      zs = ss => (gs.setUint32(0, ss, !1), [ms[0], ms[1], ms[2], ms[3]]),
      Os = ss => (gs.setInt32(0, ss, !1), [ms[0], ms[1], ms[2], ms[3]]),
      Is = ss => (gs.setUint32(0, Math.floor(ss / 2 ** 32), !1), gs.setUint32(4, ss, !1), [ms[0], ms[1], ms[2], ms[3], ms[4], ms[5], ms[6], ms[7]]),
      es = ss => (gs.setInt32(0, Math.floor(ss / 2 ** 32), !1), gs.setUint32(4, ss, !1), [ms[0], ms[1], ms[2], ms[3], ms[4], ms[5], ms[6], ms[7]]),
      Bs = ss => (gs.setInt16(0, 256 * ss, !1), [ms[0], ms[1]]),
      Hs = ss => (gs.setInt32(0, 65536 * ss, !1), [ms[0], ms[1], ms[2], ms[3]]),
      Ts = ss => (gs.setInt32(0, 2 ** 30 * ss, !1), [ms[0], ms[1], ms[2], ms[3]]),
      hs = (ss, ws) => {
        const Gs = [];
        let us = ss;
        do {
          let ss = 127 & us;
          us >>= 7, Gs.length > 0 && (ss |= 128), Gs.push(ss), void 0 !== ws && ws--
        } while (us > 0 || ws);
        return Gs.reverse()
      },
      Ss = function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gs = Array(ss.length).fill(null).map(((ws, Gs) => ss.charCodeAt(Gs)));
        return ws && Gs.push(0), Gs
      },
      ts = ss => [Hs(ss[0]), Hs(ss[1]), Ts(ss[2]), Hs(ss[3]), Hs(ss[4]), Ts(ss[5]), Hs(ss[6]), Hs(ss[7]), Ts(ss[8])],
      Rs = (ss, ws, Gs) => ({
        type: ss,
        contents: ws && new Uint8Array(ws.flat(10)),
        children: Gs
      }),
      Ws = (ss, ws, Gs, us, ns) => Rs(ss, [rs(ws), Fs(Gs), us ?? []], ns),
      Vs = () => Rs("styp", [Ss("iso5"), zs(0), Ss("iso5"), Ss("iso6"), Ss("mp41"), Ss("cmfc"), Ss("dash")]),
      Ls = (ss, ws) => {
        const Gs = Math.max(0, ss.minWrittenTimestamp);
        let us = Math.max(0, ss.maxWrittenEndTimestamp - Gs);
        return Number.isFinite(us) || (us = 0), Ws("sidx", 1, 0, [zs(1), zs(UG), Is(xG(Gs, UG)), Is(0), Ds(0), Ds(1), zs(2147483647 & ws), zs(xG(us, UG)), zs(0)])
      },
      ps = ss => ({
        type: "mdat",
        largeSize: ss
      }),
      vs = ss => Rs("moov", void 0, [Ys(ss.creationTime, ss.trackDatas), ...ss.trackDatas.map((ws => as(ws, ss.creationTime))), ss.isFragmented ? Hw(ss.trackDatas) : null, Nw(ss)]),
      Ys = (ss, ws) => {
        const Gs = Math.max(0, ...ws.map((ss => Math.max(0, xG(qG(ss), UG) + xG(ss.startTimestampOffset ?? 0, UG))))),
          us = Math.max(0, ...ws.map((ss => ss.track.id))) + 1,
          ns = !(0, Ks.bc)(ss) || !(0, Ks.bc)(Gs),
          cs = ns ? Is : zs;
        return Ws("mvhd", +ns, 0, [cs(ss), cs(ss), zs(UG), cs(Gs), Hs(1), Bs(1), Array(10).fill(0), ts(Ks.n), Array(24).fill(0), zs(us)])
      },
      as = (ss, ws) => {
        const Gs = PG(ss),
          us = null !== ss.startTimestampOffset && 0 !== ss.startTimestampOffset;
        return Rs("trak", void 0, [fs(ss, ws), us ? Ns(ss) : null, Xs(ss, ws), void 0 !== Gs.name ? Rs("udta", void 0, [Rs("name", [...Ks.rd.encode(Gs.name)])]) : null])
      },
      fs = (ss, ws) => {
        const Gs = Math.max(0, xG(qG(ss), UG) + xG(ss.startTimestampOffset ?? 0, UG)),
          us = !(0, Ks.bc)(ws) || !(0, Ks.bc)(Gs),
          ns = us ? Is : zs;
        let cs;
        if ("video" === ss.type && ss.track.metadata.transformationMatrix) cs = ss.track.metadata.transformationMatrix;
        else if ("video" === ss.type) {
          const {
            rotation: ws,
            flip: Gs
          } = ss.track.metadata, us = (0, Ks.zc)((0, Ks.Uc)(ws ?? 0), (0, Ks.$c)(Gs ? -1 : 1, 1));
          cs = (0, Ks.ab)(us, ss.info.width, ss.info.height)
        } else cs = Ks.n;
        let Es = 2;
        !1 !== ss.track.metadata.disposition?.default && (Es |= 1);
        const bs = "video" === ss.type ? 0 : "audio" === ss.type ? 1 : "subtitle" === ss.type ? 2 : (0, Ks.O)(ss);
        return Ws("tkhd", +us, Es, [ns(ws), ns(ws), zs(ss.track.id), zs(0), ns(Gs), Array(8).fill(0), Ds(0), Ds(bs), Bs("audio" === ss.type ? 1 : 0), Ds(0), ts(cs), Hs("video" === ss.type ? ss.info.width : 0), Hs("video" === ss.type ? ss.info.height : 0)])
      },
      Ns = ss => {
        const ws = ss.startTimestampOffset;
        if ((0, Ks.R)(null !== ws), ws > 0) {
          const Gs = xG(ws, UG),
            us = xG(qG(ss), UG),
            ns = !(0, Ks.bc)(Gs) || !(0, Ks.bc)(us),
            cs = ns ? Is : zs,
            Es = ns ? es : Os;
          return Rs("edts", void 0, [Ws("elst", ns ? 1 : 0, 0, [zs(2), cs(Gs), Es(-1), Hs(1), cs(us), Es(0), Hs(1)])])
        } {
          const Gs = xG(-ws, ss.timescale),
            us = Math.max(0, xG(qG(ss), UG) + xG(ws, UG)),
            ns = !(0, Ks.Vb)(Gs) || !(0, Ks.bc)(us),
            cs = ns ? Is : zs,
            Es = ns ? es : Os;
          return Rs("edts", void 0, [Ws("elst", ns ? 1 : 0, 0, [zs(1), cs(us), Es(Gs), Hs(1)])])
        }
      },
      Xs = (ss, ws) => Rs("mdia", void 0, [As(ss, ws), sw(!0, ds[ss.type], is[ss.type]), ww(ss)]),
      As = (ss, ws) => {
        const Gs = xG(qG(ss), ss.timescale),
          us = !(0, Ks.bc)(ws) || !(0, Ks.bc)(Gs),
          ns = us ? Is : zs;
        return Ws("mdhd", +us, 0, [ns(ws), ns(ws), zs(ss.timescale), ns(Gs), Ds(jG(ss.track.metadata.languageCode ?? Ks.H)), Ds(0)])
      },
      ds = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      is = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      sw = function(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return Ws("hdlr", 0, 0, [ss ? Ss("mhlr") : zs(0), Ss(ws), Ss(us), zs(0), zs(0), Ss(Gs, !0)])
      },
      ww = ss => Rs("minf", void 0, [Gw[ss.type](), uw(), Jw(ss)]),
      Gw = {
        video: () => Ws("vmhd", 0, 1, [Ds(0), Ds(0), Ds(0), Ds(0)]),
        audio: () => Ws("smhd", 0, 0, [Ds(0), Ds(0)]),
        subtitle: () => Ws("nmhd", 0, 0)
      },
      uw = () => Rs("dinf", void 0, [nw()]),
      nw = () => Ws("dref", 0, 0, [zs(1)], [Ew()]),
      Ew = () => Ws("url ", 0, 1),
      Jw = ss => {
        const ws = ss.compositionTimeOffsetTable.length > 1 || ss.compositionTimeOffsetTable.some((ss => 0 !== ss.sampleCompositionTimeOffset));
        return Rs("stbl", void 0, [Kw(ss), yw(ss), ws ? ew(ss) : null, ws ? Bw(ss) : null, zw(ss), Ow(ss), Iw(ss), Fw(ss)])
      },
      Kw = ss => {
        let ws;
        if ("video" === ss.type) ws = jw(uG(ss.track.source._codec, ss.info.decoderConfig.codec), ss);
        else if ("audio" === ss.type) {
          const Gs = cG(ss.track.source._codec, ss.info.decoderConfig.codec, ss.muxer.isQuickTime);
          (0, Ks.R)(Gs), ws = Pw(Gs, ss)
        } else "subtitle" === ss.type && (ws = Dw(JG[ss.track.source._codec], ss));
        return (0, Ks.R)(ws), Ws("stsd", 0, 0, [zs(1)], [ws])
      },
      jw = (ss, ws) => Rs(ss, [Array(6).fill(0), Ds(1), Ds(0), Ds(0), Array(12).fill(0), Ds(ws.info.width), Ds(ws.info.height), zs(4718592), zs(4718592), zs(0), Ds(1), rs(ls.d.length), Ss(ls.d), Array(31 - ls.d.length).fill(0), Ds(ws.info.hasAlphaChannel ? 32 : 24), ys(65535)], [nG[ws.track.source._codec]?.(ws) ?? null, ow(ws), (0, Ks.ib)(ws.info.decoderConfig.colorSpace) ? null : Zw(ws), bw(ws)]),
      bw = ss => 0 === ss.avgBitrate && 0 === ss.maxBitrate ? null : Rs("btrt", [zs(0), zs(ss.maxBitrate), zs(ss.avgBitrate)]),
      ow = ss => ss.info.pixelAspectRatio.num === ss.info.pixelAspectRatio.den ? null : Rs("pasp", [zs(ss.info.pixelAspectRatio.num), zs(ss.info.pixelAspectRatio.den)]),
      Zw = ss => {
        const ws = ss.info.decoderConfig.colorSpace;
        return Rs("colr", [Ss(ss.muxer.isQuickTime ? "nclc" : "nclx"), Ds(null != ws?.primaries ? Ks.d[ws.primaries] : 2), Ds(null != ws?.transfer ? Ks.B[ws.transfer] : 2), Ds(null != ws?.matrix ? Ks.r[ws.matrix] : 2), ss.muxer.isQuickTime ? [] : rs((ws?.fullRange ? 1 : 0) << 7)])
      },
      Uw = ss => {
        if (!ss.info.decoderConfig) return null;
        const ws = ss.info.decoderConfig,
          Gs = ws.codec.split("."),
          us = Number(Gs[1]),
          ns = Number(Gs[2]),
          cs = (Number(Gs[3]) << 4) + ((Gs[4] ? Number(Gs[4]) : 1) << 1) + (Gs[8] ? Number(Gs[8]) : Number(ws.colorSpace?.fullRange ?? 0)),
          Es = Gs[5] ? Number(Gs[5]) : ws.colorSpace?.primaries ? Ks.d[ws.colorSpace.primaries] : 1,
          bs = Gs[6] ? Number(Gs[6]) : ws.colorSpace?.transfer ? Ks.B[ws.colorSpace.transfer] : 1,
          os = Gs[7] ? Number(Gs[7]) : ws.colorSpace?.matrix ? Ks.r[ws.colorSpace.matrix] : 1;
        return Ws("vpcC", 1, 0, [rs(us), rs(ns), rs(cs), rs(Es), rs(bs), rs(os), Ds(0)])
      },
      Pw = (ss, ws) => {
        let Gs, us = 0,
          cs = 16;
        const Es = ns.q.includes(ws.track.source._codec);
        if (Es) {
          const ss = ws.track.source._codec,
            {
              sampleSize: Gs
            } = (0, ns.N)(ss);
          cs = 8 * Gs, cs > 16 && (us = 1)
        }
        if (ws.muxer.isQuickTime && (us = 1), 0 === us) Gs = [Array(6).fill(0), Ds(1), Ds(us), Ds(0), zs(0), Ds(ws.info.numberOfChannels), Ds(cs), Ds(0), Ds(0), Ds(ws.info.sampleRate < 65536 ? ws.info.sampleRate : 0), Ds(0)];
        else {
          const ss = Es ? 0 : -2;
          Gs = [Array(6).fill(0), Ds(1), Ds(us), Ds(0), zs(0), Ds(ws.info.numberOfChannels), Ds(Math.min(cs, 16)), ys(ss), Ds(0), Ds(ws.info.sampleRate < 65536 ? ws.info.sampleRate : 0), Ds(0), Es ? [zs(1), zs(cs / 8), zs(ws.info.numberOfChannels * cs / 8)] : [zs(0), zs(0), zs(0)], zs(2)]
        }
        return Rs(ss, Gs, [EG(ws.track.source._codec, ws.muxer.isQuickTime)?.(ws) ?? null, bw(ws)])
      },
      xw = ss => {
        let ws;
        switch (ss.track.source._codec) {
          case "aac":
            ws = 64;
            break;
          case "mp3":
            ws = 107;
            break;
          case "vorbis":
            ws = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${ss.track.source._codec}`)
        }
        let Gs = [...rs(ws), ...rs(21), ...Fs(0), ...zs(ss.maxBitrate), ...zs(ss.avgBitrate)];
        if (ss.info.decoderConfig.description) {
          const ws = (0, Ks.zd)(ss.info.decoderConfig.description);
          Gs = [...Gs, ...rs(5), ...hs(ws.byteLength), ...ws]
        }
        return Gs = [...Ds(1), ...rs(0), ...rs(4), ...hs(Gs.length), ...Gs, ...rs(6), ...rs(1), ...rs(2)], Gs = [...rs(3), ...hs(Gs.length), ...Gs], Ws("esds", 0, 0, Gs)
      },
      qw = ss => Rs("wave", void 0, [kw(ss), Qw(ss), Rs("\0\0\0\0")]),
      kw = ss => Rs("frma", [Ss(cG(ss.track.source._codec, ss.info.decoderConfig.codec, ss.muxer.isQuickTime))]),
      Qw = ss => {
        const {
          littleEndian: ws
        } = (0, ns.N)(ss.track.source._codec);
        return Rs("enda", [Ds(+ws)])
      },
      Mw = ss => {
        let ws = ss.info.numberOfChannels,
          Gs = 3840,
          us = ss.info.sampleRate,
          ns = 0,
          cs = 0,
          Es = new Uint8Array(0);
        const bs = ss.info.decoderConfig?.description;
        if (bs) {
          (0, Ks.R)(bs.byteLength >= 18);
          const ss = (0, Ks.zd)(bs),
            os = (0, ks.gb)(ss);
          ws = os.outputChannelCount, Gs = os.preSkip, us = os.inputSampleRate, ns = os.outputGain, cs = os.channelMappingFamily, os.channelMappingTable && (Es = os.channelMappingTable)
        }
        return Rs("dOps", [rs(0), rs(ws), Ds(Gs), zs(us), ys(ns), rs(cs), ...Es])
      },
      lw = ss => {
        const ws = ss.info.decoderConfig?.description;
        (0, Ks.R)(ws);
        const Gs = (0, Ks.zd)(ws);
        return Ws("dfLa", 0, 0, [...Gs.subarray(4)])
      },
      Cw = ss => {
        const {
          littleEndian: ws,
          sampleSize: Gs
        } = (0, ns.N)(ss.track.source._codec);
        return Ws("pcmC", 0, 0, [rs(+ws), rs(8 * Gs)])
      },
      mw = ss => {
        (0, Ks.R)(ss.info.primingPacket);
        const ws = (0, ks.$)(ss.info.primingPacket.data);
        if (!ws) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const Gs = new Uint8Array(3),
          us = new Qs.b(Gs);
        return us.writeBits(2, ws.fscod), us.writeBits(5, ws.bsid), us.writeBits(3, ws.bsmod), us.writeBits(3, ws.acmod), us.writeBits(1, ws.lfeon), us.writeBits(5, ws.bitRateCode), us.writeBits(5, 0), Rs("dac3", [...Gs])
      },
      gw = ss => {
        (0, Ks.R)(ss.info.primingPacket);
        const ws = (0, ks.bb)(ss.info.primingPacket.data);
        if (!ws) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let Gs = 16;
        for (const Es of ws.substreams) Gs += 23, Es.numDepSub > 0 ? Gs += 9 : Gs += 1;
        const us = Math.ceil(Gs / 8),
          ns = new Uint8Array(us),
          cs = new Qs.b(ns);
        cs.writeBits(13, ws.dataRate), cs.writeBits(3, ws.substreams.length - 1);
        for (const Es of ws.substreams) cs.writeBits(2, Es.fscod), cs.writeBits(5, Es.bsid), cs.writeBits(1, 0), cs.writeBits(1, 0), cs.writeBits(3, Es.bsmod), cs.writeBits(3, Es.acmod), cs.writeBits(1, Es.lfeon), cs.writeBits(3, 0), cs.writeBits(4, Es.numDepSub), Es.numDepSub > 0 ? cs.writeBits(9, Es.chanLoc) : cs.writeBits(1, 0);
        return Rs("dec3", [...ns])
      },
      rw = ss => {
        (0, Ks.R)(ss.info.primingPacket);
        const ws = (0, ks.ab)(ss.info.primingPacket.data);
        if (!ws) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return Rs("ddts", [...(0, ks.s)(ws)])
      },
      Dw = (ss, ws) => Rs(ss, [Array(6).fill(0), Ds(1)], [KG[ws.track.source._codec](ws), bw(ws)]),
      yw = ss => Ws("stts", 0, 0, [zs(ss.timeToSampleTable.length), ss.timeToSampleTable.map((ss => [zs(ss.sampleCount), zs(ss.sampleDelta)]))]),
      Fw = ss => {
        if (ss.samples.every((ss => "key" === ss.type))) return null;
        const ws = [...ss.samples.entries()].filter((ss => {
          let [, ws] = ss;
          return "key" === ws.type
        }));
        return Ws("stss", 0, 0, [zs(ws.length), ws.map((ss => {
          let [ws] = ss;
          return zs(ws + 1)
        }))])
      },
      zw = ss => Ws("stsc", 0, 0, [zs(ss.compactlyCodedChunkTable.length), ss.compactlyCodedChunkTable.map((ss => [zs(ss.firstChunk), zs(ss.samplesPerChunk), zs(1)]))]),
      Ow = ss => {
        if ("audio" === ss.type && ss.info.requiresPcmTransformation) {
          const {
            sampleSize: ws
          } = (0, ns.N)(ss.track.source._codec);
          return Ws("stsz", 0, 0, [zs(ws * ss.info.numberOfChannels), zs(ss.samples.reduce(((ws, Gs) => ws + xG(Gs.duration, ss.timescale)), 0))])
        }
        return Ws("stsz", 0, 0, [zs(0), zs(ss.samples.length), ss.samples.map((ss => zs(ss.size)))])
      },
      Iw = ss => ss.finalizedChunks.length > 0 && (0, Ks.nc)(ss.finalizedChunks).offset >= 2 ** 32 ? Ws("co64", 0, 0, [zs(ss.finalizedChunks.length), ss.finalizedChunks.map((ss => Is(ss.offset)))]) : Ws("stco", 0, 0, [zs(ss.finalizedChunks.length), ss.finalizedChunks.map((ss => zs(ss.offset)))]),
      ew = ss => Ws("ctts", 1, 0, [zs(ss.compositionTimeOffsetTable.length), ss.compositionTimeOffsetTable.map((ss => [zs(ss.sampleCount), Os(ss.sampleCompositionTimeOffset)]))]),
      Bw = ss => {
        let ws = 1 / 0,
          Gs = -1 / 0,
          us = 1 / 0,
          ns = -1 / 0;
        (0, Ks.R)(ss.compositionTimeOffsetTable.length > 0), (0, Ks.R)(ss.samples.length > 0);
        for (let Es = 0; Es < ss.compositionTimeOffsetTable.length; Es++) {
          const us = ss.compositionTimeOffsetTable[Es];
          ws = Math.min(ws, us.sampleCompositionTimeOffset), Gs = Math.max(Gs, us.sampleCompositionTimeOffset)
        }
        for (let Es = 0; Es < ss.samples.length; Es++) {
          const ws = ss.samples[Es];
          us = Math.min(us, xG(ws.timestamp, ss.timescale)), ns = Math.max(ns, xG(ws.timestamp + ws.duration, ss.timescale))
        }
        const cs = Math.max(-ws, 0);
        return ns >= 2 ** 31 ? null : Ws("cslg", 0, 0, [Os(cs), Os(ws), Os(Gs), Os(us), Os(ns)])
      },
      Hw = ss => Rs("mvex", void 0, ss.map(Tw)),
      Tw = ss => Ws("trex", 0, 0, [zs(ss.track.id), zs(1), zs(0), zs(0), zs(0)]),
      hw = (ss, ws) => Rs("moof", void 0, [Sw(ss), ...ws.map(Rw)]),
      Sw = ss => Ws("mfhd", 0, 0, [zs(ss)]),
      tw = ss => {
        let ws = 0,
          Gs = 0;
        const us = "delta" === ss.type;
        return Gs |= +us, ws |= us ? 1 : 2, ws << 24 | Gs << 16
      },
      Rw = ss => Rs("traf", void 0, [Ww(ss), Vw(ss), Lw(ss)]),
      Ww = ss => {
        (0, Ks.R)(ss.currentChunk);
        let ws = 0;
        ws |= 8, ws |= 16, ws |= 32, ws |= 131072;
        const Gs = ss.currentChunk.samples[1] ?? ss.currentChunk.samples[0],
          us = {
            duration: Gs.timescaleUnitsToNextSample,
            size: Gs.size,
            flags: tw(Gs)
          };
        return Ws("tfhd", 0, 131128, [zs(ss.track.id), zs(us.duration), zs(us.size), zs(us.flags)])
      },
      Vw = ss => ((0, Ks.R)(ss.currentChunk), Ws("tfdt", 1, 0, [Is(xG(ss.currentChunk.startTimestamp, ss.timescale))])),
      Lw = ss => {
        (0, Ks.R)(ss.currentChunk);
        const ws = ss.currentChunk.samples.map((ss => ss.timescaleUnitsToNextSample)),
          Gs = ss.currentChunk.samples.map((ss => ss.size)),
          us = ss.currentChunk.samples.map(tw),
          ns = ss.currentChunk.samples.map((ws => xG(ws.timestamp - ws.decodeTimestamp, ss.timescale))),
          cs = new Set(ws),
          Es = new Set(Gs),
          bs = new Set(us),
          os = new Set(ns),
          Zs = 2 === bs.size && us[0] !== us[1],
          Us = cs.size > 1,
          Ps = Es.size > 1,
          xs = !Zs && bs.size > 1,
          qs = os.size > 1 || [...os].some((ss => 0 !== ss));
        let ks = 0;
        return ks |= 1, ks |= 4 * +Zs, ks |= 256 * +Us, ks |= 512 * +Ps, ks |= 1024 * +xs, ks |= 2048 * +qs, Ws("trun", 1, ks, [zs(ss.currentChunk.samples.length), zs(ss.currentChunk.offset - ss.currentChunk.moofOffset || 0), Zs ? zs(us[0]) : [], ss.currentChunk.samples.map(((ss, cs) => [Us ? zs(ws[cs]) : [], Ps ? zs(Gs[cs]) : [], xs ? zs(us[cs]) : [], qs ? Os(ns[cs]) : []]))])
      },
      pw = ss => Ws("tfra", 1, 0, [zs(ss.track.id), zs(63), zs(ss.finalizedChunks.length), ss.finalizedChunks.map((ws => [Is(xG(ws.samples[0].timestamp, ss.timescale)), Is(ws.moofOffset), zs(ws.trafIndex + 1), zs(1), zs(1)]))]),
      vw = () => Ws("mfro", 0, 0, [zs(0)]),
      Yw = () => Rs("vtte"),
      aw = (ss, ws, Gs, us, ns) => Rs("vttc", void 0, [null !== ns ? Rs("vsid", [Os(ns)]) : null, null !== Gs ? Rs("iden", [...Ks.rd.encode(Gs)]) : null, null !== ws ? Rs("ctim", [...Ks.rd.encode((0, Ms.g)(ws))]) : null, null !== us ? Rs("sttg", [...Ks.rd.encode(us)]) : null, Rs("payl", [...Ks.rd.encode(ss)])]),
      fw = ss => Rs("vtta", [...Ks.rd.encode(ss)]),
      Nw = ss => {
        const ws = [],
          Gs = ss.format._options.metadataFormat ?? "auto",
          us = ss.output._metadataTags;
        if ("mdir" === Gs || "auto" === Gs && !ss.isQuickTime) {
          const ss = sG(us);
          ss && ws.push(ss)
        } else if ("mdta" === Gs) {
          const ss = wG(us);
          ss && ws.push(ss)
        } else("udta" === Gs || "auto" === Gs && ss.isQuickTime) && Xw(ws, ss.output._metadataTags);
        return 0 === ws.length ? null : Rs("udta", void 0, ws)
      },
      Xw = (ss, ws) => {
        for (const {
            key: Gs,
            value: us
          }
          of(0, Ks.jc)(ws)) switch (Gs) {
          case "title":
            ss.push(Aw("\xa9nam", us));
            break;
          case "description":
            ss.push(Aw("\xa9des", us));
            break;
          case "artist":
            ss.push(Aw("\xa9ART", us));
            break;
          case "album":
            ss.push(Aw("\xa9alb", us));
            break;
          case "albumArtist":
            ss.push(Aw("albr", us));
            break;
          case "genre":
            ss.push(Aw("\xa9gen", us));
            break;
          case "date":
            ss.push(Aw("\xa9day", us.toISOString().slice(0, 10)));
            break;
          case "comment":
            ss.push(Aw("\xa9cmt", us));
            break;
          case "lyrics":
            ss.push(Aw("\xa9lyr", us));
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
            (0, Ks.O)(Gs)
        }
        if (ws.raw)
          for (const Gs in ws.raw) {
            const us = ws.raw[Gs];
            null == us || 4 !== Gs.length || ss.some((ss => ss.type === Gs)) || ("string" === typeof us ? ss.push(Aw(Gs, us)) : us instanceof Uint8Array && ss.push(Rs(Gs, Array.from(us))))
          }
      },
      Aw = (ss, ws) => {
        const Gs = Ks.rd.encode(ws);
        return Rs(ss, [Ds(Gs.length), Ds(jG("und")), Array.from(Gs)])
      },
      dw = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      iw = (ss, ws) => {
        const Gs = [];
        for (const {
            key: us,
            value: ns
          }
          of(0, Ks.jc)(ss)) switch (us) {
          case "title":
            Gs.push({
              key: ws ? "title" : "\xa9nam",
              value: GG(ns)
            });
            break;
          case "description":
            Gs.push({
              key: ws ? "description" : "\xa9des",
              value: GG(ns)
            });
            break;
          case "artist":
            Gs.push({
              key: ws ? "artist" : "\xa9ART",
              value: GG(ns)
            });
            break;
          case "album":
            Gs.push({
              key: ws ? "album" : "\xa9alb",
              value: GG(ns)
            });
            break;
          case "albumArtist":
            Gs.push({
              key: ws ? "album_artist" : "aART",
              value: GG(ns)
            });
            break;
          case "comment":
            Gs.push({
              key: ws ? "comment" : "\xa9cmt",
              value: GG(ns)
            });
            break;
          case "genre":
            Gs.push({
              key: ws ? "genre" : "\xa9gen",
              value: GG(ns)
            });
            break;
          case "beatsPerMinute":
            ws || Gs.push({
              key: "tmpo",
              value: Rs("data", [zs(21), zs(0), Ds(ns)])
            });
            break;
          case "lyrics":
            Gs.push({
              key: ws ? "lyrics" : "\xa9lyr",
              value: GG(ns)
            });
            break;
          case "date":
            Gs.push({
              key: ws ? "date" : "\xa9day",
              value: GG(ns.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const ss of ns) "coverFront" === ss.kind && Gs.push({
              key: "covr",
              value: Rs("data", [zs(dw[ss.mimeType] ?? 0), zs(0), Array.from(ss.data)])
            });
            break;
          case "trackNumber":
            if (ws) {
              const ws = void 0 !== ss.tracksTotal ? `${ns}/${ss.tracksTotal}` : ns.toString();
              Gs.push({
                key: "track",
                value: GG(ws)
              })
            } else Gs.push({
              key: "trkn",
              value: Rs("data", [zs(0), zs(0), Ds(0), Ds(ns), Ds(ss.tracksTotal ?? 0), Ds(0)])
            });
            break;
          case "discNumber":
            ws || Gs.push({
              key: "disc",
              value: Rs("data", [zs(0), zs(0), Ds(0), Ds(ns), Ds(ss.discsTotal ?? 0), Ds(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, Ks.O)(us)
        }
        if (ss.raw)
          for (const us in ss.raw) {
            const ns = ss.raw[us];
            null == ns || !ws && 4 !== us.length || Gs.some((ss => ss.key === us)) || ("string" === typeof ns ? Gs.push({
              key: us,
              value: GG(ns)
            }) : ns instanceof Uint8Array ? Gs.push({
              key: us,
              value: Rs("data", [zs(0), zs(0), Array.from(ns)])
            }) : ns instanceof xs.i && Gs.push({
              key: us,
              value: Rs("data", [zs(dw[ns.mimeType] ?? 0), zs(0), Array.from(ns.data)])
            }))
          }
        return Gs
      },
      sG = ss => {
        const ws = iw(ss, !1);
        return 0 === ws.length ? null : Ws("meta", 0, 0, void 0, [sw(!1, "mdir", "", "appl"), Rs("ilst", void 0, ws.map((ss => Rs(ss.key, void 0, [ss.value]))))])
      },
      wG = ss => {
        const ws = iw(ss, !0);
        return 0 === ws.length ? null : Rs("meta", void 0, [sw(!1, "mdta", ""), Ws("keys", 0, 0, [zs(ws.length)], ws.map((ss => Rs("mdta", [...Ks.rd.encode(ss.key)])))), Rs("ilst", void 0, ws.map(((ss, ws) => {
          const Gs = String.fromCharCode(...zs(ws + 1));
          return Rs(Gs, void 0, [ss.value])
        })))])
      },
      GG = ss => Rs("data", [zs(1), zs(0), ...Ks.rd.encode(ss)]),
      uG = (ss, ws) => {
        switch (ss) {
          case "avc":
            return ws.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return ws
        }
      },
      nG = {
        avc: ss => ss.info.decoderConfig && Rs("avcC", [...(0, Ks.zd)(ss.info.decoderConfig.description)]),
        hevc: ss => ss.info.decoderConfig && Rs("hvcC", [...(0, Ks.zd)(ss.info.decoderConfig.description)]),
        vp8: Uw,
        vp9: Uw,
        av1: ss => Rs("av1C", (0, ns.B)(ss.info.decoderConfig.codec)),
        prores: null
      },
      cG = (ss, ws, Gs) => {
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
            return ws
        }
        if (Gs) switch (ss) {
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
      EG = (ss, ws) => {
        switch (ss) {
          case "aac":
          case "mp3":
          case "vorbis":
            return xw;
          case "opus":
            return Mw;
          case "flac":
            return lw;
          case "ac3":
            return mw;
          case "eac3":
            return gw;
          case "dts":
            return rw
        }
        if (ws) switch (ss) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return qw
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
            return Cw
        }
        return null
      },
      JG = {
        webvtt: "wvtt"
      },
      KG = {
        webvtt: ss => Rs("vttC", [...Ks.rd.encode(ss.info.config.description)])
      },
      jG = ss => {
        (0, Ks.R)(3 === ss.length);
        let ws = 0;
        for (let Gs = 0; Gs < 3; Gs++) ws <<= 5, ws += ss.charCodeAt(Gs) - 96;
        return ws
      };
    var bG = Gs(44134),
      oG = Gs(44137);
    const ZG = ss => {
        const ws = ss.filePos,
          Gs = Zs(ss, 9),
          us = new Qs.b(Gs);
        if (4095 !== us.readBits(12)) return null;
        us.skipBits(1);
        if (0 !== us.readBits(2)) return null;
        const ns = us.readBits(1),
          cs = us.readBits(2) + 1,
          Es = us.readBits(4);
        if (15 === Es) return null;
        us.skipBits(1);
        const Ks = us.readBits(3);
        if (0 === Ks) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        us.skipBits(1), us.skipBits(1), us.skipBits(1), us.skipBits(1);
        const bs = us.readBits(13);
        us.skipBits(11);
        const os = us.readBits(2) + 1;
        if (1 !== os) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let Us = null;
        return 1 === ns ? ss.filePos -= 2 : Us = us.readBits(16), {
          objectType: cs,
          samplingFrequencyIndex: Es,
          channelConfiguration: Ks,
          frameLength: bs,
          numberOfAacFrames: os,
          crcCheck: Us,
          startPos: ws
        }
      },
      UG = 57600,
      PG = ss => {
        const ws = {},
          Gs = ss.track;
        return void 0 !== Gs.metadata.name && (ws.name = Gs.metadata.name), ws
      },
      xG = function(ss, ws) {
        const Gs = ss * ws;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(Gs) : Gs
      },
      qG = ss => {
        if (0 === ss.samples.length) return 0;
        let ws = 1 / 0,
          Gs = -1 / 0;
        for (let us = 0; us < ss.samples.length; us++) {
          const ns = ss.samples[us];
          ns.timestamp < ws && (ws = ns.timestamp), ns.timestamp + ns.duration > Gs && (Gs = ns.timestamp + ns.duration)
        }
        return ws === 1 / 0 ? 0 : Gs - ws
      };
    class kG extends qs {
      constructor(ss, ws) {
        super(ss), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new oG.d, this.auxWriter = new bG.d(this.auxTarget, !1), this.auxBoxWriter = new Cs(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, Ks.Lc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = ws, this.formatOptions = {
          ...ws._options
        }, this.isQuickTime = ws instanceof WG, this.isCmaf = ws instanceof RG, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (ws instanceof RG ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const ss = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((ss => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : ss instanceof oG.d)), this.boxWriter = new Cs(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof oG.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const ss = await this.output._getInitTarget(),
            ws = new bG.d(ss, !0);
          ws.start(), this.initWriter = ws, this.initBoxWriter = new Cs(ws)
        }
        const ws = this.output.tracks.some((ss => ss.isVideoTrack() && "avc" === ss.source._codec));
        {
          const ss = this.initBoxWriter ?? this.boxWriter;
          if ((0, Ks.R)(ss), this.formatOptions.onFtyp && ss.writer.startTrackingWrites(), ss.writeBox((ss => {
              const ws = 512;
              return ss.isQuickTime ? Rs("ftyp", [Ss("qt  "), zs(ws), Ss("qt  ")]) : ss.fragmented ? ss.cmaf ? Rs("ftyp", [Ss("iso5"), zs(ws), Ss("iso5"), Ss("iso6"), Ss("mp41"), Ss("cmfc"), Ss("dash")]) : Rs("ftyp", [Ss("iso5"), zs(ws), Ss("iso5"), Ss("iso6"), Ss("mp41")]) : Rs("ftyp", [Ss("isom"), zs(ws), Ss("isom"), ss.holdsAvc ? Ss("avc1") : [], Ss("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: ws,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: ws,
              start: Gs
            } = ss.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(ws, Gs)
          }
          this.ftypSize = ss.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const Gs of this.output.tracks)
            if (void 0 === Gs.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, Ks.R)(this.writer), (0, Ks.R)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = ps(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const Gs of this.output.tracks) Gs.isVideoTrack() && Gs.metadata.decoderConfig ? this.getVideoTrackData(Gs, Gs.metadata.primingPacket ?? null, {
          decoderConfig: Gs.metadata.decoderConfig
        }) : Gs.isAudioTrack() && Gs.metadata.decoderConfig && this.getAudioTrackData(Gs, Gs.metadata.primingPacket ?? null, {
          decoderConfig: Gs.metadata.decoderConfig
        });
        ss()
      }
      allTracksAreKnown() {
        for (const ss of this.output.tracks)
          if (!ss.source._closed && !this.trackDatas.some((ws => ws.track === ss))) return !1;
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
          let ws = (ss.hasVideo ? "video/" : ss.hasAudio ? "audio/" : "application/") + (ss.isQuickTime ? "quicktime" : "mp4");
          ss.codecStrings.length > 0 && (ws += `; codecs="${[...new Set(ss.codecStrings)].join(", ")}"`);
          return ws
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((ss => "video" === ss.type)),
          hasAudio: this.trackDatas.some((ss => "audio" === ss.type)),
          codecStrings: ss
        })
      }
      getVideoTrackData(ss, ws, Gs) {
        const us = this.trackDatas.find((ws => ws.track === ss));
        if (us) return us;
        (0, ns.U)(Gs, ss.source._codec), (0, Ks.R)(Gs), (0, Ks.R)(Gs.decoderConfig);
        const cs = {
          ...Gs.decoderConfig
        };
        (0, Ks.R)(void 0 !== cs.codedWidth), (0, Ks.R)(void 0 !== cs.codedHeight);
        let Es = !1;
        if ("avc" !== ss.source._codec || cs.description) {
          if ("hevc" === ss.source._codec && !cs.description) {
            if (!ws) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const ss = (0, ks.N)(ws.data);
            if (!ss) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            cs.description = (0, ks.rb)(ss), Es = !0
          }
        } else {
          if (!ws) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const ss = (0, ks.J)(ws.data);
          if (!ss) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          cs.description = (0, ks.nb)(ss), Es = !0
        }
        const bs = (0, Ks.pb)(1 / (ss.metadata.frameRate ?? UG), 1e6).den,
          os = cs.displayAspectWidth,
          Zs = cs.displayAspectHeight,
          Us = void 0 === os || void 0 === Zs ? {
            num: 1,
            den: 1
          } : (0, Ks.od)({
            num: os * cs.codedHeight,
            den: Zs * cs.codedWidth
          }),
          Ps = "ap4h" === cs.codec || "ap4x" === cs.codec,
          xs = {
            muxer: this,
            track: ss,
            type: "video",
            info: {
              width: cs.codedWidth,
              height: cs.codedHeight,
              pixelAspectRatio: Us,
              decoderConfig: cs,
              requiresAnnexBTransformation: Es,
              hasAlphaChannel: Ps
            },
            timescale: bs,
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
        return this.trackDatas.push(xs), this.trackDatas.sort(((ss, ws) => ss.track.id - ws.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), xs
      }
      getAudioTrackData(ss, ws, Gs) {
        const cs = this.trackDatas.find((ws => ws.track === ss));
        if (cs) return cs;
        (0, ns.Q)(Gs, ss.source._codec), (0, Ks.R)(Gs), (0, Ks.R)(Gs.decoderConfig);
        const Es = {
          ...Gs.decoderConfig
        };
        let os = !1;
        if ("aac" === ss.source._codec && !Es.description) {
          if (!ws) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ss = ZG(bs.tempFromBytes(ws.data));
          if (!ss) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Gs = us.e[ss.samplingFrequencyIndex],
            ns = us.d[ss.channelConfiguration];
          if (void 0 === Gs || void 0 === ns) throw new Error("Invalid ADTS frame header.");
          Es.description = (0, us.f)({
            objectType: ss.objectType,
            outputSampleRate: Gs,
            outputNumberOfChannels: ns
          }), os = !0
        }
        if (!ws) {
          if ("ac3" === ss.source._codec || "eac3" === ss.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === ss.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Zs = {
          muxer: this,
          track: ss,
          type: "audio",
          info: {
            numberOfChannels: Gs.decoderConfig.numberOfChannels,
            sampleRate: Gs.decoderConfig.sampleRate,
            decoderConfig: Es,
            requiresPcmTransformation: !this.isFragmented && ns.q.includes(ss.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: os,
            primingPacket: ws
          },
          timescale: Es.sampleRate,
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
        return this.trackDatas.push(Zs), this.trackDatas.sort(((ss, ws) => ss.track.id - ws.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Zs
      }
      getSubtitleTrackData(ss, ws) {
        const Gs = this.trackDatas.find((ws => ws.track === ss));
        if (Gs) return Gs;
        (0, ns.R)(ws), (0, Ks.R)(ws), (0, Ks.R)(ws.config);
        const us = {
          muxer: this,
          track: ss,
          type: "subtitle",
          info: {
            config: ws.config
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
        return this.trackDatas.push(us), this.trackDatas.sort(((ss, ws) => ss.track.id - ws.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), us
      }
      async addEncodedVideoPacket(ss, ws, Gs) {
        const us = await this.mutex.acquire();
        try {
          const us = this.getVideoTrackData(ss, ws, Gs);
          let ns = ws.data;
          if (us.info.requiresAnnexBTransformation) {
            const ss = [...(0, ks.W)(ns)].map((ss => ns.subarray(ss.offset, ss.offset + ss.length)));
            if (0 === ss.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            ns = (0, ks.x)(ss, 4)
          }
          this.validateTimestamp(us.track, ws.timestamp, "key" === ws.type);
          const cs = this.createSampleForTrack(us, ns, ws.timestamp, ws.duration, ws.type);
          await this.registerSample(us, cs)
        } finally {
          us()
        }
      }
      async addEncodedAudioPacket(ss, ws, Gs) {
        const us = await this.mutex.acquire();
        try {
          const us = this.getAudioTrackData(ss, ws, Gs);
          let cs = ws.data;
          if (us.info.requiresAdtsStripping) {
            const ss = ZG(bs.tempFromBytes(cs));
            if (!ss) throw new Error("Expected ADTS frame, didn't get one.");
            const ws = null === ss.crcCheck ? 7 : 9;
            cs = cs.subarray(ws)
          }
          this.validateTimestamp(us.track, ws.timestamp, "key" === ws.type);
          let Es = ws.timestamp,
            Ks = ws.duration;
          if (us.info.requiresPcmTransformation) {
            const ss = (0, ns.N)(us.info.decoderConfig.codec).sampleSize * us.info.numberOfChannels;
            if (Ks = cs.byteLength / ss / us.info.sampleRate, null !== us.info.expectedNextPcmPacketTimestamp) {
              const ss = Es - us.info.expectedNextPcmPacketTimestamp;
              if (ss < .01) Es = us.info.expectedNextPcmPacketTimestamp;
              else {
                const ws = await this.padWithSilence(us, us.info.expectedNextPcmPacketTimestamp, ss);
                Es = us.info.expectedNextPcmPacketTimestamp + ws
              }
            }
            us.info.expectedNextPcmPacketTimestamp = Es + Ks
          }
          const os = this.createSampleForTrack(us, cs, Es, Ks, ws.type);
          await this.registerSample(us, os)
        } finally {
          us()
        }
      }
      async padWithSilence(ss, ws, Gs) {
        const us = xG(Gs, ss.timescale);
        if (Gs = us / ss.timescale, us > 0) {
          const {
            sampleSize: cs,
            silentValue: Es
          } = (0, ns.N)(ss.info.decoderConfig.codec), Ks = us * ss.info.numberOfChannels, bs = new Uint8Array(cs * Ks).fill(Es), os = this.createSampleForTrack(ss, new Uint8Array(bs.buffer), ws, Gs, "key");
          await this.registerSample(ss, os)
        }
        return Gs
      }
      async addSubtitleCue(ss, ws, Gs) {
        const us = await this.mutex.acquire();
        try {
          const us = this.getSubtitleTrackData(ss, Gs);
          this.validateTimestamp(us.track, ws.timestamp, !0), "webvtt" === ss.source._codec && (us.cueQueue.push(ws), await this.processWebVTTCues(us, ws.timestamp))
        } finally {
          us()
        }
      }
      async processWebVTTCues(ss, ws) {
        for (; ss.cueQueue.length > 0;) {
          ss.lastCueEndTimestamp ??= Math.min(0, ss.cueQueue[0].timestamp);
          const Gs = new Set([]);
          for (const os of ss.cueQueue)(0, Ks.R)(os.timestamp <= ws), (0, Ks.R)(ss.lastCueEndTimestamp <= os.timestamp + os.duration), Gs.add(Math.max(os.timestamp, ss.lastCueEndTimestamp)), Gs.add(os.timestamp + os.duration);
          const us = [...Gs].sort(((ss, ws) => ss - ws)),
            ns = us[0],
            cs = us[1] ?? ns;
          if (ws < cs) break;
          if (ss.lastCueEndTimestamp < ns) {
            this.auxWriter.seek(0);
            const ws = Yw();
            this.auxBoxWriter.writeBox(ws);
            const Gs = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              us = this.createSampleForTrack(ss, Gs, ss.lastCueEndTimestamp, ns - ss.lastCueEndTimestamp, "key");
            await this.registerSample(ss, us), ss.lastCueEndTimestamp = ns
          }
          this.auxWriter.seek(0);
          for (let ws = 0; ws < ss.cueQueue.length; ws++) {
            const Gs = ss.cueQueue[ws];
            if (Gs.timestamp >= cs) break;
            Ms.i.lastIndex = 0;
            const us = Ms.i.test(Gs.text),
              Es = Gs.timestamp + Gs.duration;
            let Ks = ss.cueToSourceId.get(Gs);
            if (void 0 === Ks && cs < Es && (Ks = ss.nextSourceId++, ss.cueToSourceId.set(Gs, Ks)), Gs.notes) {
              const ss = fw(Gs.notes);
              this.auxBoxWriter.writeBox(ss)
            }
            const bs = aw(Gs.text, us ? ns : null, Gs.identifier ?? null, Gs.settings ?? null, Ks ?? null);
            this.auxBoxWriter.writeBox(bs), Es === cs && ss.cueQueue.splice(ws--, 1)
          }
          const Es = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            bs = this.createSampleForTrack(ss, Es, ns, cs - ns, "key");
          await this.registerSample(ss, bs), ss.lastCueEndTimestamp = cs
        }
      }
      createSampleForTrack(ss, ws, Gs, us, ns) {
        return {
          timestamp: Gs,
          decodeTimestamp: Gs,
          duration: us,
          data: ws,
          size: ws.byteLength,
          type: ns,
          timescaleUnitsToNextSample: xG(us, ss.timescale)
        }
      }
      processTimestamps(ss, ws) {
        if (0 === ss.timestampProcessingQueue.length) return;
        if ("audio" === ss.type && ss.info.requiresPcmTransformation) {
          (0, Ks.R)(!this.isFragmented), ss.startTimestampOffset ??= ss.timestampProcessingQueue[0].timestamp;
          let ws = 0;
          for (let Gs = 0; Gs < ss.timestampProcessingQueue.length; Gs++) {
            const us = ss.timestampProcessingQueue[Gs];
            ws += xG(us.duration, ss.timescale)
          }
          if (0 === ss.timeToSampleTable.length) ss.timeToSampleTable.push({
            sampleCount: ws,
            sampleDelta: 1
          });
          else {
            (0, Ks.nc)(ss.timeToSampleTable).sampleCount += ws
          }
          return void(ss.timestampProcessingQueue.length = 0)
        }
        const Gs = ss.timestampProcessingQueue.map((ss => ss.timestamp)).sort(((ss, ws) => ss - ws));
        this.isFragmented ? ss.startTimestampOffset ??= Math.min(Gs[0], 0) : ss.startTimestampOffset ??= Gs[0];
        for (let us = 0; us < ss.timestampProcessingQueue.length; us++) {
          const ws = ss.timestampProcessingQueue[us];
          ws.decodeTimestamp = Gs[us];
          const ns = xG(ws.timestamp - ws.decodeTimestamp, ss.timescale),
            cs = xG(ws.duration, ss.timescale);
          if (null !== ss.lastTimescaleUnits) {
            (0, Ks.R)(ss.lastSample);
            const Gs = xG(ws.decodeTimestamp, ss.timescale, !1),
              us = Math.round(Gs - ss.lastTimescaleUnits);
            if ((0, Ks.R)(us >= 0), ss.lastTimescaleUnits += us, ss.lastSample.timescaleUnitsToNextSample = us, !this.isFragmented) {
              let ws = (0, Ks.nc)(ss.timeToSampleTable);
              if ((0, Ks.R)(ws), 1 === ws.sampleCount) {
                ws.sampleDelta = us;
                const Gs = ss.timeToSampleTable[ss.timeToSampleTable.length - 2];
                Gs && Gs.sampleDelta === us && (Gs.sampleCount++, ss.timeToSampleTable.pop(), ws = Gs)
              } else ws.sampleDelta !== us && (ws.sampleCount--, ss.timeToSampleTable.push(ws = {
                sampleCount: 1,
                sampleDelta: us
              }));
              ws.sampleDelta === cs ? ws.sampleCount++ : ss.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: cs
              });
              const Gs = (0, Ks.nc)(ss.compositionTimeOffsetTable);
              (0, Ks.R)(Gs), Gs.sampleCompositionTimeOffset === ns ? Gs.sampleCount++ : ss.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: ns
              })
            }
          } else ss.lastTimescaleUnits = xG(ws.decodeTimestamp, ss.timescale, !1), this.isFragmented || (ss.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: cs
          }), ss.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: ns
          }));
          ss.lastSample = ws
        }
        if (ss.timestampProcessingQueue.length = 0, (0, Ks.R)(ss.lastSample), (0, Ks.R)(null !== ss.lastTimescaleUnits), void 0 !== ws && 0 === ss.lastSample.timescaleUnitsToNextSample) {
          (0, Ks.R)("key" === ws.type);
          const Gs = xG(ws.timestamp, ss.timescale, !1),
            us = Math.round(Gs - ss.lastTimescaleUnits);
          ss.lastSample.timescaleUnitsToNextSample = us
        }
      }
      async registerSample(ss, ws) {
        "key" === ws.type && this.processTimestamps(ss, ws), ss.timestampProcessingQueue.push(ws), this.isFragmented ? (ss.sampleQueue.push(ws), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(ss, ws) : await this.addSampleToTrack(ss, ws)
      }
      async addSampleToTrack(ss, ws) {
        if (!this.isFragmented && (ss.samples.push(ws), "reserve" === this.fastStart)) {
          const ws = ss.track.metadata.maximumPacketCount;
          if ((0, Ks.R)(void 0 !== ws), ss.samples.length > ws) throw new Error(`Track #${ss.track.id} has already reached the maximum packet count (${ws}). Either add less packets or increase the maximum packet count.`)
        }
        let Gs = !1;
        if (ss.currentChunk) {
          ss.currentChunk.startTimestamp = Math.min(ss.currentChunk.startTimestamp, ws.timestamp);
          const us = ws.timestamp - ss.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const ns = this.trackDatas.every((Gs => {
              if (ss === Gs) return "key" === ws.type;
              const us = Gs.sampleQueue[0];
              return us ? "key" === us.type : Gs.closed
            }));
            us >= this.minimumFragmentDuration && ns && ws.timestamp > this.maxWrittenTimestamp && (Gs = !0, await this.finalizeFragment())
          } else Gs = us >= .5
        } else Gs = !0;
        Gs && (ss.currentChunk && await this.finalizeCurrentChunk(ss), ss.currentChunk = {
          startTimestamp: ws.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, Ks.R)(ss.currentChunk), ss.currentChunk.samples.push(ws), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, ws.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, ws.timestamp + ws.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, ws.timestamp))
      }
      async finalizeCurrentChunk(ss) {
        if ((0, Ks.R)(!this.isFragmented), (0, Ks.R)(this.writer), !ss.currentChunk) return;
        ss.finalizedChunks.push(ss.currentChunk), this.finalizedChunks.push(ss.currentChunk);
        let ws = ss.currentChunk.samples.length;
        if ("audio" === ss.type && ss.info.requiresPcmTransformation && (ws = ss.currentChunk.samples.reduce(((ws, Gs) => ws + xG(Gs.duration, ss.timescale)), 0)), 0 !== ss.compactlyCodedChunkTable.length && (0, Ks.nc)(ss.compactlyCodedChunkTable).samplesPerChunk === ws || ss.compactlyCodedChunkTable.push({
            firstChunk: ss.finalizedChunks.length,
            samplesPerChunk: ws
          }), "in-memory" !== this.fastStart) {
          ss.currentChunk.offset = this.writer.getPos();
          for (const ws of ss.currentChunk.samples)(0, Ks.R)(ws.data), this.writer.write(ws.data), ws.data = null;
          await this.writer.flush()
        } else ss.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, Ks.R)(this.isFragmented), ss || this.allTracksAreKnown()) ss: for (;;) {
          let ws = null,
            Gs = 1 / 0;
          for (const ns of this.trackDatas) {
            if (!ss && 0 === ns.sampleQueue.length && !ns.closed) break ss;
            ns.sampleQueue.length > 0 && ns.sampleQueue[0].timestamp < Gs && (ws = ns, Gs = ns.sampleQueue[0].timestamp)
          }
          if (!ws) break;
          const us = ws.sampleQueue.shift();
          await this.addSampleToTrack(ws, us)
        }
      }
      async finalizeFragment() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, Ks.R)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const ss = this.initBoxWriter ?? this.boxWriter;
          (0, Ks.R)(ss), this.formatOptions.onMoov && ss.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const ws = vs(this);
          if (ss.writeBox(ws), this.formatOptions.onMoov) {
            const {
              data: ws,
              start: Gs
            } = ss.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ws, Gs)
          }
          if (this.isCmaf) {
            (0, Ks.R)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new Cs(this.writer);
            const ss = this.boxWriter.measureBox(Vs()),
              ws = this.boxWriter.measureBox(Ls(this, 0));
            this.segmentHeaderSize = ss + ws, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, Ks.R)(this.writer), (0, Ks.R)(this.boxWriter);
        const ws = this.trackDatas.filter((ss => ss.currentChunk));
        if (0 === ws.length) return void(ss && await this.writer.flush());
        const Gs = this.nextFragmentNumber++,
          us = hw(Gs, ws),
          ns = this.writer.getPos(),
          cs = ns + this.boxWriter.measureBox(us);
        let Es = cs + 8,
          bs = 1 / 0;
        for (let xs = 0; xs < ws.length; xs++) {
          const ss = ws[xs];
          (0, Ks.R)(ss.currentChunk), (0, Ks.R)(null !== ss.startTimestampOffset), ss.currentChunk.offset = Es, ss.currentChunk.moofOffset = ns, ss.currentChunk.trafIndex = xs, ss.currentChunk.startTimestamp -= ss.startTimestampOffset;
          for (const ws of ss.currentChunk.samples) Es += ws.size, ws.timestamp -= ss.startTimestampOffset, ws.decodeTimestamp -= ss.startTimestampOffset;
          bs = Math.min(bs, ss.currentChunk.startTimestamp)
        }
        const os = Es - cs,
          Zs = os >= 2 ** 32;
        if (Zs)
          for (const Ks of ws) Ks.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const Us = hw(Gs, ws);
        if (this.boxWriter.writeBox(Us), this.formatOptions.onMoof) {
          const {
            data: ss,
            start: ws
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(ss, ws, bs)
        }(0, Ks.R)(this.writer.getPos() === cs), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const Ps = ps(Zs);
        Ps.size = os, this.boxWriter.writeBox(Ps), this.writer.seek(cs + (Zs ? 16 : 8));
        for (const Ks of ws)
          for (const ss of Ks.currentChunk.samples) this.writer.write(ss.data), ss.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: ss,
            start: ws
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(ss, ws)
        }
        for (const Ks of ws) Ks.finalizedChunks.push(Ks.currentChunk), this.finalizedChunks.push(Ks.currentChunk), Ks.currentChunk = null;
        ss && await this.writer.flush()
      }
      async registerSampleFastStartReserve(ss, ws) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(ss, ws)) : ss.sampleQueue.push(ws)
      }
      async createFastStartReserveMdat() {
        (0, Ks.R)(this.writer), (0, Ks.R)(this.boxWriter), this.ensureOneEnabledTrack();
        const ss = vs(this),
          ws = this.boxWriter.measureBox(ss) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, Ks.R)(null !== this.ftypSize), this.writer.seek(this.ftypSize + ws), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = ps(!0), this.boxWriter.writeBox(this.mdat);
        for (const Gs of this.trackDatas) {
          for (const ss of Gs.sampleQueue) await this.addSampleToTrack(Gs, ss);
          Gs.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, Ks.R)("reserve" === this.fastStart);
        let ss = 0;
        for (const ws of this.trackDatas) {
          const Gs = ws.track.metadata.maximumPacketCount;
          (0, Ks.R)(void 0 !== Gs), ss += 8 * Math.ceil(2 / 3 * Gs), ss += 4 * Gs, ss += 8 * Math.ceil(2 / 3 * Gs), ss += 12 * Math.ceil(2 / 3 * Gs), ss += 4 * Gs, ss += 8 * Gs
        }
        return ss
      }
      async onTrackClose(ss) {
        const ws = await this.mutex.acquire(),
          Gs = this.trackDatas.find((ws => ws.track === ss));
        Gs && (Gs.closed = !0, "subtitle" === Gs.type && "webvtt" === ss.source._codec && await this.processWebVTTCues(Gs, 1 / 0), this.processTimestamps(Gs)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), ws()
      }
      ensureOneEnabledTrack() {
        for (const ss of ["video", "audio", "subtitle"]) {
          const ws = this.trackDatas.filter((ws => ws.type === ss));
          if (0 === ws.length) continue;
          if (!ws.some((ss => !1 !== ss.track.metadata.disposition?.default))) {
            const ss = ws[0];
            ss.track.metadata.disposition = {
              ...ss.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, Ks.R)(this.isFragmented);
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
        for (const Gs of this.trackDatas) Gs.closed = !0, "subtitle" === Gs.type && "webvtt" === Gs.track.source._codec && await this.processWebVTTCues(Gs, 1 / 0), this.processTimestamps(Gs);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const Gs of this.trackDatas) {
            await this.finalizeCurrentChunk(Gs);
            const ss = qG(Gs);
            if (ss > 0) {
              let ws = 0;
              for (const ss of Gs.samples) ws += ss.size;
              Gs.avgBitrate = Math.round(8 * ws / ss)
            } else Gs.avgBitrate = 0;
            let ws = 0,
              us = 0,
              ns = 0;
            for (let cs = 0; cs < Gs.samples.length; cs++) {
              const ss = Gs.samples[cs];
              for (us += ss.size; ss.decodeTimestamp - Gs.samples[ws].decodeTimestamp >= 1;) us -= Gs.samples[ws].size, ws++;
              ns = Math.max(ns, us)
            }
            if (Gs.maxBitrate = 8 * ns, null !== Gs.startTimestampOffset)
              for (let cs = 0; cs < Gs.samples.length; cs++) {
                const ss = Gs.samples[cs];
                ss.timestamp -= Gs.startTimestampOffset, ss.decodeTimestamp -= Gs.startTimestampOffset
              }
          }
        if ((0, Ks.R)(this.writer), (0, Ks.R)(this.boxWriter), "in-memory" === this.fastStart) {
          let ss;
          this.mdat = ps(!1);
          for (let Gs = 0; Gs < 2; Gs++) {
            const ws = vs(this),
              Gs = this.boxWriter.measureBox(ws);
            ss = this.boxWriter.measureBox(this.mdat);
            let us = this.writer.getPos() + Gs + ss;
            for (const ns of this.finalizedChunks) {
              ns.offset = us;
              for (const {
                  data: ws
                }
                of ns.samples)(0, Ks.R)(ws), us += ws.byteLength, ss += ws.byteLength
            }
            if (us < 2 ** 32) break;
            ss >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const ws = vs(this);
          if (this.boxWriter.writeBox(ws), this.formatOptions.onMoov) {
            const {
              data: ss,
              start: ws
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ss, ws)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = ss, this.boxWriter.writeBox(this.mdat);
          for (const Gs of this.finalizedChunks)
            for (const ss of Gs.samples)(0, Ks.R)(ss.data), this.writer.write(ss.data), ss.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: ss,
              start: ws
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ss, ws)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const ss = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(Vs()), this.boxWriter.writeBox(Ls(this, ss))
          } else {
            const ss = this.writer.getPos(),
              Gs = (ws = this.trackDatas, Rs("mfra", void 0, [...ws.map(pw), vw()]));
            this.boxWriter.writeBox(Gs);
            const us = this.writer.getPos() - ss;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(us)
          }
        else {
          (0, Ks.R)(this.mdat);
          const ss = this.boxWriter.offsets.get(this.mdat);
          (0, Ks.R)(void 0 !== ss);
          const ws = this.writer.getPos() - ss;
          if (this.mdat.size = ws, this.mdat.largeSize = ws >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: ss,
              start: ws
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ss, ws)
          }
          const Gs = vs(this);
          if ("reserve" === this.fastStart) {
            (0, Ks.R)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Gs);
            const ss = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: ss
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Gs);
          if (this.formatOptions.onMoov) {
            const {
              data: ss,
              start: ws
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ss, ws)
          }
        }
        var ws;
        ss()
      }
    }
    class QG {
      constructor(ss) {
        this.value = ss
      }
    }
    class MG {
      constructor(ss) {
        this.value = ss
      }
    }
    class lG {
      constructor(ss) {
        this.value = ss
      }
    }
    class CG {
      constructor(ss) {
        this.value = ss
      }
    }
    var mG;
    ! function(ss) {
      ss[ss.EBML = 440786851] = "EBML", ss[ss.EBMLVersion = 17030] = "EBMLVersion", ss[ss.EBMLReadVersion = 17143] = "EBMLReadVersion", ss[ss.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", ss[ss.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", ss[ss.DocType = 17026] = "DocType", ss[ss.DocTypeVersion = 17031] = "DocTypeVersion", ss[ss.DocTypeReadVersion = 17029] = "DocTypeReadVersion", ss[ss.Void = 236] = "Void", ss[ss.Segment = 408125543] = "Segment", ss[ss.SeekHead = 290298740] = "SeekHead", ss[ss.Seek = 19899] = "Seek", ss[ss.SeekID = 21419] = "SeekID", ss[ss.SeekPosition = 21420] = "SeekPosition", ss[ss.Duration = 17545] = "Duration", ss[ss.Info = 357149030] = "Info", ss[ss.TimestampScale = 2807729] = "TimestampScale", ss[ss.MuxingApp = 19840] = "MuxingApp", ss[ss.WritingApp = 22337] = "WritingApp", ss[ss.Tracks = 374648427] = "Tracks", ss[ss.TrackEntry = 174] = "TrackEntry", ss[ss.TrackNumber = 215] = "TrackNumber", ss[ss.TrackUID = 29637] = "TrackUID", ss[ss.TrackType = 131] = "TrackType", ss[ss.FlagEnabled = 185] = "FlagEnabled", ss[ss.FlagDefault = 136] = "FlagDefault", ss[ss.FlagForced = 21930] = "FlagForced", ss[ss.FlagOriginal = 21934] = "FlagOriginal", ss[ss.FlagHearingImpaired = 21931] = "FlagHearingImpaired", ss[ss.FlagVisualImpaired = 21932] = "FlagVisualImpaired", ss[ss.FlagCommentary = 21935] = "FlagCommentary", ss[ss.FlagLacing = 156] = "FlagLacing", ss[ss.Name = 21358] = "Name", ss[ss.Language = 2274716] = "Language", ss[ss.LanguageBCP47 = 2274717] = "LanguageBCP47", ss[ss.CodecID = 134] = "CodecID", ss[ss.CodecPrivate = 25506] = "CodecPrivate", ss[ss.CodecDelay = 22186] = "CodecDelay", ss[ss.SeekPreRoll = 22203] = "SeekPreRoll", ss[ss.DefaultDuration = 2352003] = "DefaultDuration", ss[ss.Video = 224] = "Video", ss[ss.PixelWidth = 176] = "PixelWidth", ss[ss.PixelHeight = 186] = "PixelHeight", ss[ss.DisplayWidth = 21680] = "DisplayWidth", ss[ss.DisplayHeight = 21690] = "DisplayHeight", ss[ss.DisplayUnit = 21682] = "DisplayUnit", ss[ss.AlphaMode = 21440] = "AlphaMode", ss[ss.Audio = 225] = "Audio", ss[ss.SamplingFrequency = 181] = "SamplingFrequency", ss[ss.Channels = 159] = "Channels", ss[ss.BitDepth = 25188] = "BitDepth", ss[ss.SimpleBlock = 163] = "SimpleBlock", ss[ss.BlockGroup = 160] = "BlockGroup", ss[ss.Block = 161] = "Block", ss[ss.BlockAdditions = 30113] = "BlockAdditions", ss[ss.BlockMore = 166] = "BlockMore", ss[ss.BlockAdditional = 165] = "BlockAdditional", ss[ss.BlockAddID = 238] = "BlockAddID", ss[ss.BlockDuration = 155] = "BlockDuration", ss[ss.ReferenceBlock = 251] = "ReferenceBlock", ss[ss.Cluster = 524531317] = "Cluster", ss[ss.Timestamp = 231] = "Timestamp", ss[ss.Cues = 475249515] = "Cues", ss[ss.CuePoint = 187] = "CuePoint", ss[ss.CueTime = 179] = "CueTime", ss[ss.CueTrackPositions = 183] = "CueTrackPositions", ss[ss.CueTrack = 247] = "CueTrack", ss[ss.CueClusterPosition = 241] = "CueClusterPosition", ss[ss.Colour = 21936] = "Colour", ss[ss.MatrixCoefficients = 21937] = "MatrixCoefficients", ss[ss.TransferCharacteristics = 21946] = "TransferCharacteristics", ss[ss.Primaries = 21947] = "Primaries", ss[ss.Range = 21945] = "Range", ss[ss.Projection = 30320] = "Projection", ss[ss.ProjectionType = 30321] = "ProjectionType", ss[ss.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", ss[ss.ProjectionPosePitch = 30324] = "ProjectionPosePitch", ss[ss.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", ss[ss.Attachments = 423732329] = "Attachments", ss[ss.AttachedFile = 24999] = "AttachedFile", ss[ss.FileDescription = 18046] = "FileDescription", ss[ss.FileName = 18030] = "FileName", ss[ss.FileMediaType = 18016] = "FileMediaType", ss[ss.FileData = 18012] = "FileData", ss[ss.FileUID = 18094] = "FileUID", ss[ss.Chapters = 272869232] = "Chapters", ss[ss.Tags = 307544935] = "Tags", ss[ss.Tag = 29555] = "Tag", ss[ss.Targets = 25536] = "Targets", ss[ss.TargetTypeValue = 26826] = "TargetTypeValue", ss[ss.TargetType = 25546] = "TargetType", ss[ss.TagTrackUID = 25541] = "TagTrackUID", ss[ss.TagEditionUID = 25545] = "TagEditionUID", ss[ss.TagChapterUID = 25540] = "TagChapterUID", ss[ss.TagAttachmentUID = 25542] = "TagAttachmentUID", ss[ss.SimpleTag = 26568] = "SimpleTag", ss[ss.TagName = 17827] = "TagName", ss[ss.TagLanguage = 17530] = "TagLanguage", ss[ss.TagString = 17543] = "TagString", ss[ss.TagBinary = 17541] = "TagBinary", ss[ss.ContentEncodings = 28032] = "ContentEncodings", ss[ss.ContentEncoding = 25152] = "ContentEncoding", ss[ss.ContentEncodingOrder = 20529] = "ContentEncodingOrder", ss[ss.ContentEncodingScope = 20530] = "ContentEncodingScope", ss[ss.ContentCompression = 20532] = "ContentCompression", ss[ss.ContentCompAlgo = 16980] = "ContentCompAlgo", ss[ss.ContentCompSettings = 16981] = "ContentCompSettings", ss[ss.ContentEncryption = 20533] = "ContentEncryption"
    }(mG || (mG = {}));
    mG.EBML, mG.Segment, mG.SeekHead, mG.Info, mG.Cluster, mG.Tracks, mG.Cues, mG.Attachments, mG.Chapters, mG.Tags;
    const gG = ss => ss < 256 ? 1 : ss < 65536 ? 2 : ss < 1 << 24 ? 3 : ss < 2 ** 32 ? 4 : ss < 2 ** 40 ? 5 : 6,
      rG = ss => ss < 256n ? 1 : ss < 65536n ? 2 : ss < 1n << 24n ? 3 : ss < 1n << 32n ? 4 : ss < 1n << 40n ? 5 : ss < 1n << 48n ? 6 : ss < 1n << 56n ? 7 : 8,
      DG = ss => ss >= -64 && ss < 64 ? 1 : ss >= -8192 && ss < 8192 ? 2 : ss >= -1048576 && ss < 1 << 20 ? 3 : ss >= -(1 << 27) && ss < 1 << 27 ? 4 : ss >= -(2 ** 34) && ss < 2 ** 34 ? 5 : 6;
    class yG {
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
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gG(ss),
          Gs = 0;
        switch (ws) {
          case 6:
            this.helperView.setUint8(Gs++, ss / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(Gs++, ss / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(Gs++, ss >> 24);
          case 3:
            this.helperView.setUint8(Gs++, ss >> 16);
          case 2:
            this.helperView.setUint8(Gs++, ss >> 8);
          case 1:
            this.helperView.setUint8(Gs++, ss);
            break;
          default:
            throw new Error("Bad unsigned int size " + ws)
        }
        this.writer.write(this.helper.subarray(0, Gs))
      }
      writeUnsignedBigInt(ss) {
        let ws = 0;
        for (let Gs = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rG(ss)) - 1; Gs >= 0; Gs--) this.helperView.setUint8(ws++, Number(ss >> BigInt(8 * Gs) & 0xffn));
        this.writer.write(this.helper.subarray(0, ws))
      }
      writeSignedInt(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DG(ss);
        ss < 0 && (ss += 2 ** (8 * ws)), this.writeUnsignedInt(ss, ws)
      }
      writeVarInt(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (ss => {
            if (ss < 127) return 1;
            if (ss < 16383) return 2;
            if (ss < 2097151) return 3;
            if (ss < 268435455) return 4;
            if (ss < 2 ** 35 - 1) return 5;
            if (ss < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + ss)
          })(ss),
          Gs = 0;
        switch (ws) {
          case 1:
            this.helperView.setUint8(Gs++, 128 | ss);
            break;
          case 2:
            this.helperView.setUint8(Gs++, 64 | ss >> 8), this.helperView.setUint8(Gs++, ss);
            break;
          case 3:
            this.helperView.setUint8(Gs++, 32 | ss >> 16), this.helperView.setUint8(Gs++, ss >> 8), this.helperView.setUint8(Gs++, ss);
            break;
          case 4:
            this.helperView.setUint8(Gs++, 16 | ss >> 24), this.helperView.setUint8(Gs++, ss >> 16), this.helperView.setUint8(Gs++, ss >> 8), this.helperView.setUint8(Gs++, ss);
            break;
          case 5:
            this.helperView.setUint8(Gs++, 8 | ss / 2 ** 32 & 7), this.helperView.setUint8(Gs++, ss >> 24), this.helperView.setUint8(Gs++, ss >> 16), this.helperView.setUint8(Gs++, ss >> 8), this.helperView.setUint8(Gs++, ss);
            break;
          case 6:
            this.helperView.setUint8(Gs++, 4 | ss / 2 ** 40 & 3), this.helperView.setUint8(Gs++, ss / 2 ** 32 | 0), this.helperView.setUint8(Gs++, ss >> 24), this.helperView.setUint8(Gs++, ss >> 16), this.helperView.setUint8(Gs++, ss >> 8), this.helperView.setUint8(Gs++, ss);
            break;
          default:
            throw new Error("Bad EBML varint size " + ws)
        }
        this.writer.write(this.helper.subarray(0, Gs))
      }
      writeAsciiString(ss) {
        this.writer.write(new Uint8Array(ss.split("").map((ss => ss.charCodeAt(0)))))
      }
      writeEBML(ss) {
        if (null !== ss)
          if (ss instanceof Uint8Array) this.writer.write(ss);
          else if (Array.isArray(ss))
          for (const ws of ss) this.writeEBML(ws);
        else if (this.offsets.set(ss, this.writer.getPos()), this.writeUnsignedInt(ss.id), Array.isArray(ss.data)) {
          const ws = this.writer.getPos(),
            Gs = -1 === ss.size ? 1 : ss.size ?? 4; - 1 === ss.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + Gs);
          const us = this.writer.getPos();
          if (this.dataOffsets.set(ss, us), this.writeEBML(ss.data), -1 !== ss.size) {
            const ss = this.writer.getPos() - us,
              ns = this.writer.getPos();
            this.writer.seek(ws), this.writeVarInt(ss, Gs), this.writer.seek(ns)
          }
        } else if ("number" === typeof ss.data) {
          const ws = ss.size ?? gG(ss.data);
          this.writeVarInt(ws), this.writeUnsignedInt(ss.data, ws)
        } else if ("bigint" === typeof ss.data) {
          const ws = ss.size ?? rG(ss.data);
          this.writeVarInt(ws), this.writeUnsignedBigInt(ss.data, ws)
        } else if ("string" === typeof ss.data) this.writeVarInt(ss.data.length), this.writeAsciiString(ss.data);
        else if (ss.data instanceof Uint8Array) this.writeVarInt(ss.data.byteLength, ss.size), this.writer.write(ss.data);
        else if (ss.data instanceof QG) this.writeVarInt(4), this.writeFloat32(ss.data.value);
        else if (ss.data instanceof MG) this.writeVarInt(8), this.writeFloat64(ss.data.value);
        else if (ss.data instanceof lG) {
          const ws = ss.size ?? DG(ss.data.value);
          this.writeVarInt(ws), this.writeSignedInt(ss.data.value, ws)
        } else if (ss.data instanceof CG) {
          const ws = Ks.rd.encode(ss.data.value);
          this.writeVarInt(ws.length), this.writer.write(ws)
        } else(0, Ks.O)(ss.data)
      }
    }
    const FG = {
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
    const zG = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class OG extends qs {
      constructor(ss, ws) {
        super(ss), this.trackDatas = [], this.allTracksKnown = (0, Ks.Lc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = ws
      }
      async start() {
        const ss = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new yG(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const ws of this.output.tracks) ws.isVideoTrack() && ws.metadata.decoderConfig ? this.getVideoTrackData(ws, ws.metadata.primingPacket ?? null, {
          decoderConfig: ws.metadata.decoderConfig
        }) : ws.isAudioTrack() && ws.metadata.decoderConfig && this.getAudioTrackData(ws, ws.metadata.primingPacket ?? null, {
          decoderConfig: ws.metadata.decoderConfig
        });
        ss()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const ss = {
          id: mG.EBML,
          data: [{
            id: mG.EBMLVersion,
            data: 1
          }, {
            id: mG.EBMLReadVersion,
            data: 1
          }, {
            id: mG.EBMLMaxIDLength,
            data: 4
          }, {
            id: mG.EBMLMaxSizeLength,
            data: 8
          }, {
            id: mG.DocType,
            data: this.format instanceof LG ? "webm" : "matroska"
          }, {
            id: mG.DocTypeVersion,
            data: 4
          }, {
            id: mG.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(ss), this.format._options.onEbmlHeader) {
          const {
            data: ss,
            start: ws
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(ss, ws)
        }
      }
      maybeCreateSeekHead(ss) {
        if (this.format._options.appendOnly) return;
        const ws = new Uint8Array([28, 83, 187, 107]),
          Gs = new Uint8Array([21, 73, 169, 102]),
          us = new Uint8Array([22, 84, 174, 107]),
          ns = new Uint8Array([25, 65, 164, 105]),
          cs = new Uint8Array([18, 84, 195, 103]),
          Es = {
            id: mG.SeekHead,
            data: [{
              id: mG.Seek,
              data: [{
                id: mG.SeekID,
                data: Gs
              }, {
                id: mG.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: mG.Seek,
              data: [{
                id: mG.SeekID,
                data: us
              }, {
                id: mG.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: mG.Seek,
              data: [{
                id: mG.SeekID,
                data: ns
              }, {
                id: mG.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: mG.Seek,
              data: [{
                id: mG.SeekID,
                data: cs
              }, {
                id: mG.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: mG.Seek,
              data: [{
                id: mG.SeekID,
                data: ws
              }, {
                id: mG.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = Es
      }
      createSegmentInfo() {
        const ss = {
          id: mG.Duration,
          data: new MG(0)
        };
        this.segmentDuration = ss;
        const ws = {
          id: mG.Info,
          data: [{
            id: mG.TimestampScale,
            data: 1e6
          }, {
            id: mG.MuxingApp,
            data: ls.d
          }, {
            id: mG.WritingApp,
            data: ls.d
          }, this.format._options.appendOnly ? null : ss]
        };
        this.segmentInfo = ws
      }
      createTracks() {
        const ss = {
          id: mG.Tracks,
          data: []
        };
        this.tracksElement = ss;
        for (const ws of this.trackDatas) {
          let Gs = FG[ws.track.source._codec];
          (0, Ks.R)(Gs), "audio" === ws.type && "dts" === ws.track.source._codec && ("dtse" === ws.info.decoderConfig.codec ? Gs = "A_DTS/EXPRESS" : "dtsl" === ws.info.decoderConfig.codec && (Gs = "A_DTS/LOSSLESS"));
          let us = 0;
          if ("audio" === ws.type && "opus" === ws.track.source._codec) {
            us = 8e7;
            const ss = ws.info.decoderConfig.description;
            if (ss) {
              const ws = (0, Ks.zd)(ss),
                Gs = (0, ks.gb)(ws);
              us = Math.round(Gs.preSkip / ns.m * 1e9)
            }
          }
          ss.data.push({
            id: mG.TrackEntry,
            data: [{
              id: mG.TrackNumber,
              data: ws.track.id
            }, {
              id: mG.TrackUID,
              data: ws.track.id
            }, {
              id: mG.TrackType,
              data: zG[ws.type]
            }, !1 === ws.track.metadata.disposition?.default ? {
              id: mG.FlagDefault,
              data: 0
            } : null, ws.track.metadata.disposition?.forced ? {
              id: mG.FlagForced,
              data: 1
            } : null, ws.track.metadata.disposition?.hearingImpaired ? {
              id: mG.FlagHearingImpaired,
              data: 1
            } : null, ws.track.metadata.disposition?.visuallyImpaired ? {
              id: mG.FlagVisualImpaired,
              data: 1
            } : null, ws.track.metadata.disposition?.original ? {
              id: mG.FlagOriginal,
              data: 1
            } : null, ws.track.metadata.disposition?.commentary ? {
              id: mG.FlagCommentary,
              data: 1
            } : null, {
              id: mG.FlagLacing,
              data: 0
            }, {
              id: mG.Language,
              data: ws.track.metadata.languageCode ?? Ks.H
            }, {
              id: mG.CodecID,
              data: Gs
            }, ws.codecPrivate ? {
              id: mG.CodecPrivate,
              data: (0, Ks.zd)(ws.codecPrivate)
            } : null, us > 0 ? {
              id: mG.SeekPreRoll,
              data: us
            } : null, void 0 !== ws.track.metadata.name ? {
              id: mG.Name,
              data: new CG(ws.track.metadata.name)
            } : null, "video" === ws.type ? this.videoSpecificTrackInfo(ws) : null, "audio" === ws.type ? this.audioSpecificTrackInfo(ws) : null, "subtitle" === ws.type ? this.subtitleSpecificTrackInfo(ws) : null]
          })
        }
      }
      videoSpecificTrackInfo(ss) {
        const {
          frameRate: ws,
          transformationMatrix: Gs
        } = ss.track.metadata, us = [ws ? {
          id: mG.DefaultDuration,
          data: 1e9 / ws
        } : null];
        let ns, cs, Es;
        if (Gs) {
          ns = (0, Ks.rb)(Gs);
          const ss = (0, Ks.zc)((0, Ks.Uc)(-ns), Gs);
          cs = Math.sign(ss[0]), Es = Math.sign(ss[4]), -1 === Es && (Es = 1, cs = -cs, ns = (0, Ks.Bc)(ns + 180))
        } else ns = ss.track.metadata.rotation ?? 0, cs = ss.track.metadata.flip ? -1 : 1, Es = 1;
        const bs = ns ? (0, Ks.Bc)(-1 === cs ? ns : -ns) : 0,
          os = Math.round(Math.acos(cs) * Ks.v),
          Zs = Math.round(Math.acos(Es) * Ks.v),
          Us = !!ss.info.aspectRatio && ss.info.aspectRatio.num * ss.info.height !== ss.info.aspectRatio.den * ss.info.width,
          Ps = ss.info.decoderConfig.colorSpace,
          xs = {
            id: mG.Video,
            data: [{
              id: mG.PixelWidth,
              data: ss.info.width
            }, {
              id: mG.PixelHeight,
              data: ss.info.height
            }, Us ? {
              id: mG.DisplayWidth,
              data: ss.info.aspectRatio.num
            } : null, Us ? {
              id: mG.DisplayHeight,
              data: ss.info.aspectRatio.den
            } : null, Us ? {
              id: mG.DisplayUnit,
              data: 3
            } : null, ss.info.alphaMode ? {
              id: mG.AlphaMode,
              data: 1
            } : null, (0, Ks.ib)(Ps) ? null : {
              id: mG.Colour,
              data: [{
                id: mG.MatrixCoefficients,
                data: null != Ps?.matrix ? Ks.r[Ps.matrix] : 2
              }, {
                id: mG.TransferCharacteristics,
                data: null != Ps?.transfer ? Ks.B[Ps.transfer] : 2
              }, {
                id: mG.Primaries,
                data: null != Ps?.primaries ? Ks.d[Ps.primaries] : 2
              }, {
                id: mG.Range,
                data: null != Ps?.fullRange ? Ps.fullRange ? 2 : 1 : 0
              }]
            }, bs || os || Zs ? {
              id: mG.Projection,
              data: [{
                id: mG.ProjectionType,
                data: 0
              }, os ? {
                id: mG.ProjectionPoseYaw,
                data: new QG(os)
              } : null, Zs ? {
                id: mG.ProjectionPosePitch,
                data: new QG(Zs)
              } : null, bs ? {
                id: mG.ProjectionPoseRoll,
                data: new QG((bs + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return us.push(xs), us
      }
      audioSpecificTrackInfo(ss) {
        const ws = ns.q.includes(ss.track.source._codec) ? (0, ns.N)(ss.track.source._codec) : null;
        return [{
          id: mG.Audio,
          data: [{
            id: mG.SamplingFrequency,
            data: new QG(ss.info.sampleRate)
          }, {
            id: mG.Channels,
            data: ss.info.numberOfChannels
          }, ws ? {
            id: mG.BitDepth,
            data: 8 * ws.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(ss) {
        return []
      }
      maybeCreateTags() {
        const ss = [],
          ws = (ws, Gs) => {
            ss.push({
              id: mG.SimpleTag,
              data: [{
                id: mG.TagName,
                data: new CG(ws)
              }, "string" === typeof Gs ? {
                id: mG.TagString,
                data: new CG(Gs)
              } : {
                id: mG.TagBinary,
                data: Gs
              }]
            })
          },
          Gs = this.output._metadataTags,
          us = new Set;
        for (const {
            key: ns,
            value: cs
          }
          of(0, Ks.jc)(Gs)) switch (ns) {
          case "title":
            ws("TITLE", cs), us.add("TITLE");
            break;
          case "description":
            ws("DESCRIPTION", cs), us.add("DESCRIPTION");
            break;
          case "artist":
            ws("ARTIST", cs), us.add("ARTIST");
            break;
          case "album":
            ws("ALBUM", cs), us.add("ALBUM");
            break;
          case "albumArtist":
            ws("ALBUM_ARTIST", cs), us.add("ALBUM_ARTIST");
            break;
          case "genre":
            ws("GENRE", cs), us.add("GENRE");
            break;
          case "beatsPerMinute":
            ws("BPM", cs.toString()), us.add("BPM");
            break;
          case "comment":
            ws("COMMENT", cs), us.add("COMMENT");
            break;
          case "lyrics":
            ws("LYRICS", cs), us.add("LYRICS");
            break;
          case "date":
            ws("DATE", cs.toISOString().slice(0, 10)), us.add("DATE");
            break;
          case "trackNumber":
            ws("PART_NUMBER", void 0 !== Gs.tracksTotal ? `${cs}/${Gs.tracksTotal}` : cs.toString()), us.add("PART_NUMBER");
            break;
          case "discNumber":
            ws("DISC", void 0 !== Gs.discsTotal ? `${cs}/${Gs.discsTotal}` : cs.toString()), us.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, Ks.O)(ns)
        }
        if (Gs.raw)
          for (const ns in Gs.raw) {
            const ss = Gs.raw[ns];
            null == ss || us.has(ns) || ("string" === typeof ss || ss instanceof Uint8Array) && ws(ns, ss)
          }
        0 !== ss.length && (this.tagsElement = {
          id: mG.Tags,
          data: [{
            id: mG.Tag,
            data: [{
              id: mG.Targets,
              data: [{
                id: mG.TargetTypeValue,
                data: 50
              }, {
                id: mG.TargetType,
                data: "MOVIE"
              }]
            }, ...ss]
          }]
        })
      }
      maybeCreateAttachments() {
        const ss = this.output._metadataTags,
          ws = [],
          Gs = new Set,
          us = ss.images ?? [];
        for (const ns of us) {
          let ss, us = ns.name;
          if (void 0 === us) {
            us = ("coverFront" === ns.kind ? "cover" : "coverBack" === ns.kind ? "back" : "image") + ((0, Ks.Db)(ns.mimeType) ?? "")
          }
          for (;;) {
            ss = 0n;
            for (let ws = 0; ws < 8; ws++) ss <<= 8n, ss |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== ss && !Gs.has(ss)) break
          }
          Gs.add(ss), ws.push({
            id: mG.AttachedFile,
            data: [void 0 !== ns.description ? {
              id: mG.FileDescription,
              data: new CG(ns.description)
            } : null, {
              id: mG.FileName,
              data: new CG(us)
            }, {
              id: mG.FileMediaType,
              data: ns.mimeType
            }, {
              id: mG.FileData,
              data: ns.data
            }, {
              id: mG.FileUID,
              data: ss
            }]
          })
        }
        for (const [ns, cs] of Object.entries(ss.raw ?? {})) {
          if (!(cs instanceof xs.c)) continue;
          /^\d+$/.test(ns) && (us.find((ss => ss.mimeType === cs.mimeType && (0, Ks.Bd)(ss.data, cs.data))) || ws.push({
            id: mG.AttachedFile,
            data: [void 0 !== cs.description ? {
              id: mG.FileDescription,
              data: new CG(cs.description)
            } : null, {
              id: mG.FileName,
              data: new CG(cs.name ?? "")
            }, {
              id: mG.FileMediaType,
              data: cs.mimeType ?? ""
            }, {
              id: mG.FileData,
              data: cs.data
            }, {
              id: mG.FileUID,
              data: BigInt(ns)
            }]
          }))
        }
        0 !== ws.length && (this.attachmentsElement = {
          id: mG.Attachments,
          data: ws
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const ss = {
          id: mG.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = ss, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(ss), this.format._options.onSegmentHeader) {
          const {
            data: ss,
            start: ws
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(ss, ws)
        }
      }
      createCues() {
        this.cues = {
          id: mG.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, Ks.R)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const ss of this.output.tracks)
          if (!ss.source._closed && !this.trackDatas.some((ws => ws.track === ss))) return !1;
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
          let ws = (ss.hasVideo ? "video/" : ss.hasAudio ? "audio/" : "application/") + (ss.isWebM ? "webm" : "x-matroska");
          ss.codecStrings.length > 0 && (ws += `; codecs="${[...new Set(ss.codecStrings.filter(Boolean))].join(", ")}"`);
          return ws
        })({
          isWebM: this.format instanceof LG,
          hasVideo: this.trackDatas.some((ss => "video" === ss.type)),
          hasAudio: this.trackDatas.some((ss => "audio" === ss.type)),
          codecStrings: ss
        })
      }
      getVideoTrackData(ss, ws, Gs) {
        const us = this.trackDatas.find((ws => ws.track === ss));
        if (us) return us;
        (0, ns.U)(Gs, ss.source._codec), (0, Ks.R)(Gs), (0, Ks.R)(Gs.decoderConfig), (0, Ks.R)(void 0 !== Gs.decoderConfig.codedWidth), (0, Ks.R)(void 0 !== Gs.decoderConfig.codedHeight);
        const cs = Gs.decoderConfig.displayAspectWidth,
          Es = Gs.decoderConfig.displayAspectHeight,
          bs = void 0 === cs || void 0 === Es ? null : (0, Ks.od)({
            num: cs,
            den: Es
          }),
          os = {
            track: ss,
            type: "video",
            info: {
              width: Gs.decoderConfig.codedWidth,
              height: Gs.decoderConfig.codedHeight,
              aspectRatio: bs,
              decoderConfig: Gs.decoderConfig,
              alphaMode: ss.metadata.canBeTransparent || (ws ? !!ws.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: Gs.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === ss.source._codec ? os.codecPrivate = new Uint8Array((0, ns.E)(os.info.decoderConfig.codec)) : "av1" === ss.source._codec ? os.codecPrivate = new Uint8Array((0, ns.B)(os.info.decoderConfig.codec)) : "prores" === ss.source._codec && (os.codecPrivate = Ks.rd.encode(Gs.decoderConfig.codec)), this.trackDatas.push(os), this.trackDatas.sort(((ss, ws) => ss.track.id - ws.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), os
      }
      getAudioTrackData(ss, ws, Gs) {
        const cs = this.trackDatas.find((ws => ws.track === ss));
        if (cs) return cs;
        (0, ns.Q)(Gs, ss.source._codec), (0, Ks.R)(Gs), (0, Ks.R)(Gs.decoderConfig);
        const Es = {
          ...Gs.decoderConfig
        };
        let os = !1;
        if ("aac" === ss.source._codec && !Es.description) {
          if (!ws) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ss = ZG(bs.tempFromBytes(ws.data));
          if (!ss) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Gs = us.e[ss.samplingFrequencyIndex],
            ns = us.d[ss.channelConfiguration];
          if (void 0 === Gs || void 0 === ns) throw new Error("Invalid ADTS frame header.");
          Es.description = (0, us.f)({
            objectType: ss.objectType,
            outputSampleRate: Gs,
            outputNumberOfChannels: ns
          }), os = !0
        }
        const Zs = {
          track: ss,
          type: "audio",
          info: {
            numberOfChannels: Gs.decoderConfig.numberOfChannels,
            sampleRate: Gs.decoderConfig.sampleRate,
            decoderConfig: Es,
            requiresAdtsStripping: os
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Es.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Zs), this.trackDatas.sort(((ss, ws) => ss.track.id - ws.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Zs
      }
      getSubtitleTrackData(ss, ws) {
        const Gs = this.trackDatas.find((ws => ws.track === ss));
        if (Gs) return Gs;
        (0, ns.R)(ws), (0, Ks.R)(ws), (0, Ks.R)(ws.config);
        const us = {
          track: ss,
          type: "subtitle",
          info: {
            config: ws.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Ks.rd.encode(ws.config.description),
          closed: !1
        };
        return this.trackDatas.push(us), this.trackDatas.sort(((ss, ws) => ss.track.id - ws.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), us
      }
      async addEncodedVideoPacket(ss, ws, Gs) {
        const us = await this.mutex.acquire();
        try {
          const us = this.getVideoTrackData(ss, ws, Gs);
          us.info.alphaMode ??= !!ws.sideData.alpha;
          let ns = ws.data;
          if ("prores" === ss.source._codec) {
            if (ns.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            ns = ns.subarray(8)
          }
          const cs = "key" === ws.type;
          this.validateTimestamp(us.track, ws.timestamp, cs);
          let Es = ws.timestamp,
            bs = ws.duration;
          void 0 !== ss.metadata.frameRate && (Es = (0, Ks.Vc)(Es, ss.metadata.frameRate), bs = (0, Ks.Vc)(bs, ss.metadata.frameRate));
          const os = us.info.alphaMode ? ws.sideData.alpha ?? null : null,
            Zs = this.createInternalChunk(ns, Es, bs, ws.type, os);
          "vp9" === ss.source._codec && this.fixVP9ColorSpace(us, Zs), us.chunkQueue.push(Zs), await this.interleaveChunks()
        } finally {
          us()
        }
      }
      async addEncodedAudioPacket(ss, ws, Gs) {
        const us = await this.mutex.acquire();
        try {
          const us = this.getAudioTrackData(ss, ws, Gs);
          let ns = ws.data;
          if (us.info.requiresAdtsStripping) {
            const ss = ZG(bs.tempFromBytes(ns));
            if (!ss) throw new Error("Expected ADTS frame, didn't get one.");
            const ws = null === ss.crcCheck ? 7 : 9;
            ns = ns.subarray(ws)
          }
          const cs = "key" === ws.type;
          this.validateTimestamp(us.track, ws.timestamp, cs);
          const Es = this.createInternalChunk(ns, ws.timestamp, ws.duration, ws.type);
          us.chunkQueue.push(Es), await this.interleaveChunks()
        } finally {
          us()
        }
      }
      async addSubtitleCue(ss, ws, Gs) {
        const us = await this.mutex.acquire();
        try {
          const us = this.getSubtitleTrackData(ss, Gs);
          this.validateTimestamp(us.track, ws.timestamp, !0);
          let ns = ws.text;
          const cs = Math.round(1e3 * ws.timestamp);
          Ms.i.lastIndex = 0, ns = ns.replace(Ms.i, (ss => {
            const ws = (0, Ms.l)(ss.slice(1, -1)) - cs;
            return `<${(0,Ms.g)(ws)}>`
          }));
          const Es = Ks.rd.encode(ns),
            bs = `${ws.settings??""}\n${ws.identifier??""}\n${ws.notes??""}`,
            os = this.createInternalChunk(Es, ws.timestamp, ws.duration, "key", bs.trim() ? Ks.rd.encode(bs) : null);
          us.chunkQueue.push(os), await this.interleaveChunks()
        } finally {
          us()
        }
      }
      async interleaveChunks() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (ss || this.allTracksAreKnown()) {
          ss: for (;;) {
            let ws = null,
              Gs = 1 / 0;
            for (const ns of this.trackDatas) {
              if (!ss && 0 === ns.chunkQueue.length && !ns.closed) break ss;
              ns.chunkQueue.length > 0 && ns.chunkQueue[0].timestamp < Gs && (ws = ns, Gs = ns.chunkQueue[0].timestamp)
            }
            if (!ws) break;
            const us = ws.chunkQueue.shift();
            this.writeBlock(ws, us)
          }
          ss || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(ss, ws) {
        if ("key" !== ws.type) return;
        if (!ss.info.decoderConfig.colorSpace || !ss.info.decoderConfig.colorSpace.matrix) return;
        const Gs = new Qs.b(ws.data);
        Gs.skipBits(2);
        const us = Gs.readBits(1),
          ns = (Gs.readBits(1) << 1) + us;
        3 === ns && Gs.skipBits(1);
        if (Gs.readBits(1)) return;
        if (0 !== Gs.readBits(1)) return;
        Gs.skipBits(2);
        if (4817730 !== Gs.readBits(24)) return;
        ns >= 2 && Gs.skipBits(1);
        const cs = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [ss.info.decoderConfig.colorSpace.matrix];
        (0, Ks.Id)(ws.data, Gs.pos, Gs.pos + 3, cs)
      }
      createInternalChunk(ss, ws, Gs, us) {
        return {
          data: ss,
          type: us,
          timestamp: ws,
          duration: Gs,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(ss, ws) {
        this.segment || this.createSegment();
        const Gs = Math.round(1e3 * ws.timestamp),
          us = this.trackDatas.every((Gs => {
            if (ss === Gs) return "key" === ws.type;
            const us = Gs.chunkQueue[0];
            return us ? "key" === us.type : Gs.closed
          }));
        let ns = !1;
        if (this.currentCluster) {
          (0, Ks.R)(null !== this.currentClusterStartMsTimestamp), (0, Ks.R)(null !== this.currentClusterMaxMsTimestamp);
          const ss = Gs - this.currentClusterStartMsTimestamp;
          ns = us && Gs > this.currentClusterMaxMsTimestamp && ss >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || ss > 32767
        } else ns = !0;
        ns && this.createNewCluster(Gs);
        const cs = Gs - this.currentClusterStartMsTimestamp;
        if (cs < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const ss = this.format instanceof LG ? "WebM" : "Matroska";
            Es.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${ss}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const bs = new Uint8Array(4),
          os = new DataView(bs.buffer);
        os.setUint8(0, 128 | ss.track.id), os.setInt16(1, cs, !1);
        const Zs = Math.round(1e3 * ws.duration);
        if (!!ws.additions || "subtitle" === ss.type) {
          const us = {
            id: mG.BlockGroup,
            data: [{
              id: mG.Block,
              data: [bs, ws.data]
            }, "delta" === ws.type ? {
              id: mG.ReferenceBlock,
              data: new lG(ss.lastWrittenMsTimestamp - Gs)
            } : null, ws.additions ? {
              id: mG.BlockAdditions,
              data: [{
                id: mG.BlockMore,
                data: [{
                  id: mG.BlockAddID,
                  data: 1
                }, {
                  id: mG.BlockAdditional,
                  data: ws.additions
                }]
              }]
            } : null, Zs > 0 ? {
              id: mG.BlockDuration,
              data: Zs
            } : null]
          };
          this.ebmlWriter.writeEBML(us)
        } else {
          os.setUint8(3, Number("key" === ws.type) << 7);
          const ss = {
            id: mG.SimpleBlock,
            data: [bs, ws.data]
          };
          this.ebmlWriter.writeEBML(ss)
        }
        this.startTimestamp = Math.min(this.startTimestamp, Gs), this.endTimestamp = Math.max(this.endTimestamp, Gs + Zs), ss.lastWrittenMsTimestamp = Gs, this.trackDatasInCurrentCluster.has(ss) || this.trackDatasInCurrentCluster.set(ss, {
          firstMsTimestamp: Gs
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, Gs)
      }
      createNewCluster(ss) {
        ss = Math.max(0, ss), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: mG.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: mG.Timestamp,
            data: ss
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = ss, this.currentClusterMaxMsTimestamp = ss, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, Ks.R)(this.currentCluster), !this.format._options.appendOnly) {
          const ss = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            ws = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(ss, 5), this.writer.seek(ws)
        }
        if (this.format._options.onCluster) {
          (0, Ks.R)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: ss,
            start: ws
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(ss, ws, this.currentClusterStartMsTimestamp / 1e3)
        }
        const ss = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          ws = new Map;
        for (const [us, {
            firstMsTimestamp: ns
          }] of this.trackDatasInCurrentCluster) ws.has(ns) || ws.set(ns, []), ws.get(ns).push(us);
        const Gs = [...ws.entries()].sort(((ss, ws) => ss[0] - ws[0]));
        for (const [us, ns] of Gs)(0, Ks.R)(this.cues), this.cues.data.push({
          id: mG.CuePoint,
          data: [{
            id: mG.CueTime,
            data: Math.max(0, us)
          }, ...ns.map((ws => ({
            id: mG.CueTrackPositions,
            data: [{
              id: mG.CueTrack,
              data: ws.track.id
            }, {
              id: mG.CueClusterPosition,
              data: ss
            }]
          })))]
        })
      }
      async onTrackClose(ss) {
        const ws = await this.mutex.acquire(),
          Gs = this.trackDatas.find((ws => ws.track === ss));
        Gs && (Gs.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), ws()
      }
      async finalize() {
        const ss = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const ws of this.trackDatas) ws.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Ks.R)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const ss = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(ss, 6);
          const ws = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new MG(ws), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Ks.R)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        ss()
      }
    }
    const IG = new Uint32Array(256);
    for (let pG = 0; pG < 256; pG++) {
      let ss = pG << 24;
      for (let ws = 0; ws < 8; ws++) ss = 2147483648 & ss ? ss << 1 ^ 79764919 : ss << 1;
      IG[pG] = ss >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const eG = new Uint32Array(256);
    for (let pG = 0; pG < 256; pG++) {
      let ss = pG << 24;
      for (let ws = 0; ws < 8; ws++) ss = 2147483648 & ss ? ss << 1 ^ 79764919 : ss << 1;
      eG[pG] = ss >>> 0 & 4294967295
    }
    const BG = ss => {
        let ws = 4294967295;
        for (let Gs = 0; Gs < ss.length; Gs++) {
          const us = ss[Gs];
          ws = (ws << 8 ^ eG[ws >>> 24 ^ us]) >>> 0
        }
        return ws
      },
      HG = new Uint8Array(16);
    {
      const ss = (0, Ks.wd)(HG);
      HG[0] = 0, ss.setUint16(1, 45069, !1), ss.setUint16(3, 1, !1), HG[5] = 193, HG[6] = 0, HG[7] = 0, ss.setUint16(8, 1, !1), ss.setUint16(10, 61440, !1), ss.setUint32(12, BG(HG.subarray(0, 12)), !1)
    }
    var TG;
    Gs(44147);
    ! function(ss) {
      ss[ss.PCM = 1] = "PCM", ss[ss.IEEE_FLOAT = 3] = "IEEE_FLOAT", ss[ss.ALAW = 6] = "ALAW", ss[ss.MULAW = 7] = "MULAW", ss[ss.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(TG || (TG = {}));
    Gs(44156), Gs(44169), Gs(44073);
    class hG {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((ss => ns.u.includes(ss)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((ss => ns.e.includes(ss)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((ss => ns.s.includes(ss)))
      }
      _codecUnsupportedHint(ss) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class SG extends hG {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(ss.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== ss.minimumFragmentDuration && (!(0, Ks.Wb)(ss.minimumFragmentDuration) || ss.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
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
        return new kG(ss, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class tG extends SG {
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
        return [...ns.u, ...ns.k, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...ns.s]
      }
      _codecUnsupportedHint(ss) {
        return (new WG).getSupportedCodecs().includes(ss) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class RG extends SG {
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
        return [...ns.u, ...ns.k, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...ns.s]
      }
    }
    class WG extends SG {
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
        return [...ns.u, ...ns.e]
      }
      _codecUnsupportedHint(ss) {
        return (new tG).getSupportedCodecs().includes(ss) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class VG extends hG {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.appendOnly && "boolean" !== typeof ss.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== ss.minimumClusterDuration && (!(0, Ks.Wb)(ss.minimumClusterDuration) || ss.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== ss.onEbmlHeader && "function" !== typeof ss.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== ss.onSegmentHeader && "function" !== typeof ss.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== ss.onCluster && "function" !== typeof ss.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = ss
      }
      _createMuxer(ss) {
        return new OG(ss, this)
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
        return [...ns.u, ...ns.k, ...ns.q.filter((ss => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(ss))), ...ns.s]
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
    class LG extends VG {
      constructor(ss) {
        super(ss)
      }
      getSupportedCodecs() {
        return [...ns.u.filter((ss => ["vp8", "vp9", "av1"].includes(ss))), ...ns.e.filter((ss => ["opus", "vorbis"].includes(ss))), ...ns.s]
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
        return (new VG).getSupportedCodecs().includes(ss) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  44073: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Cs
    });
    var us = Gs(44080),
      ns = Gs(44086),
      cs = Gs(44088),
      Es = Gs(44169),
      Ks = Gs(44137),
      bs = Gs(44134),
      os = Gs(44119),
      Zs = Gs(44147),
      Us = Gs(44111);
    const Ps = ["video", "audio", "subtitle"];
    class xs {
      constructor(ss, ws, Gs, us, ns) {
        this.id = ss, this.output = ws, this.type = Gs, this.source = us, this.metadata = ns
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
        if (!(ss instanceof xs)) throw new TypeError("other must be an OutputTrack.");
        if (this === ss) return !1;
        const ws = (0, us.vd)(this.metadata.group),
          Gs = (0, us.vd)(ss.metadata.group);
        for (const us of ws) {
          if (this.type !== ss.type && Gs.some((ss => us === ss))) return !0;
          if (Gs.some((ss => us._pairedGroups.has(ss)))) return !0
        }
        return !1
      }
    }
    class qs extends xs {
      constructor(ss, ws, Gs, us) {
        super(ss, ws, "video", Gs, us)
      }
    }
    class ks extends xs {
      constructor(ss, ws, Gs, us) {
        super(ss, ws, "audio", Gs, us)
      }
    }
    class Qs extends xs {
      constructor(ss, ws, Gs, us) {
        super(ss, ws, "subtitle", Gs, us)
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
    const ls = ss => {
      if (!ss || "object" !== typeof ss) throw new TypeError("metadata must be an object.");
      if (void 0 !== ss.languageCode && !(0, us.Sb)(ss.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== ss.name && "string" !== typeof ss.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== ss.disposition && (0, ns.p)(ss.disposition), void 0 !== ss.maximumPacketCount && (!Number.isInteger(ss.maximumPacketCount) || ss.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== ss.bitrate && (!Number.isFinite(ss.bitrate) || ss.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== ss.averageBitrate && (!Number.isFinite(ss.averageBitrate) || ss.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== ss.group && !(ss.group instanceof Ms) && (!Array.isArray(ss.group) || ss.group.some((ss => !(ss instanceof Ms))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class Cs extends us.l {
      get target() {
        const ss = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(ss);
        const ws = this._getRootTarget();
        if ((0, us.$b)(ws)) throw new TypeError(ss);
        return ws
      }
      constructor(ss) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new Ms, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new us.c, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (!(ss.format instanceof cs.k)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(ss.target instanceof Ks.k || ss.target instanceof Ks.j)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (ss.target instanceof Ks.k && this._rememberTarget(ss.target), void 0 !== ss.initTarget && !(ss.initTarget instanceof Ks.k) && "function" !== typeof ss.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== ss.onFinalize && "function" !== typeof ss.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = ss.format, this.Yo = ss.target, this._onFinalize = ss.onFinalize ?? null, this._initTarget = ss.initTarget ?? null, this._initTarget instanceof Ks.k && this._rememberTarget(this._initTarget), this._muxer = ss.format._createMuxer(this)
      }
      _getTargetValidated(ss) {
        (0, us.R)(this.Yo instanceof Ks.j);
        const ws = this.Yo.getTarget(ss),
          Gs = ss => {
            if (!(ss instanceof Ks.k)) throw new TypeError("getTarget must return a Target.");
            return ss
          };
        return (0, us.$b)(ws) ? ws.then(Gs) : Gs(ws)
      }
      async _getTarget(ss) {
        (0, us.R)(this.Yo instanceof Ks.j);
        const ws = await this._getTargetValidated(ss);
        return this._emit("target", {
          target: ws,
          request: ss,
          isRoot: ss.isRoot
        }), "canceled" === this.state ? await ws._close() : this._rememberTarget(ws), ws
      }
      _rememberTarget(ss) {
        this._unfinalizedTargets.add(ss), ss.on("finalized", (() => this._unfinalizedTargets.delete(ss)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, us.R)(null !== this._initTarget), this._initTarget instanceof Ks.k) return this._initTarget;
        const ss = await this._initTarget();
        return "canceled" === this.state ? await ss._close() : this._rememberTarget(ss), ss
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Yo instanceof Ks.k) return this._emit("target", {
          target: this.Yo,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Yo, this.Yo;
        const ss = {
            path: this.Yo.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          ws = this._getTargetValidated(ss),
          Gs = ws => ("canceled" === this.state ? ws._close() : this._rememberTarget(ws), this._emit("target", {
            target: ws,
            request: ss,
            isRoot: !0
          }), this._rootTarget = ws, ws);
        return (0, us.$b)(ws) ? this._rootTargetPromise = ws.then(Gs) : Gs(ws)
      }
      _getRootWriter(ss) {
        return this._rootWriterPromise ??= (async () => {
          const ws = await this._getRootTarget(),
            Gs = new bs.d(ws, "boolean" === typeof ss ? ss : ss(ws));
          return Gs.start(), Gs
        })()
      }
      addVideoTrack(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ss instanceof Es.n)) throw new TypeError("source must be a VideoSource.");
        if (ls(ws), void 0 !== ws.rotation && ![0, 90, 180, 270].includes(ws.rotation)) throw new TypeError(`Invalid video rotation: ${ws.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== ws.flip && "boolean" !== typeof ws.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== ws.transformationMatrix && (!Array.isArray(ws.transformationMatrix) || 9 !== ws.transformationMatrix.length || !ws.transformationMatrix.every((ss => Number.isFinite(ss))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== ws.frameRate && (!Number.isFinite(ws.frameRate) || ws.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${ws.frameRate}. Must be a positive number.`);
        if (void 0 !== ws.hasOnlyKeyPackets && "boolean" !== typeof ws.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== ws.canBeTransparent && "boolean" !== typeof ws.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== ws.decoderConfig && (0, Us.U)({
            decoderConfig: ws.decoderConfig
          }, ss._codec), void 0 !== ws.primingPacket) {
          if (!(ws.primingPacket instanceof Zs.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === ws.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Gs = {
          ...ws
        };
        return Gs.group ??= this.defaultTrackGroup, this._addTrack(new qs(this.tracks.length + 1, this, ss, Gs))
      }
      addAudioTrack(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ss instanceof Es.b)) throw new TypeError("source must be an AudioSource.");
        if (ls(ws), void 0 !== ws.decoderConfig && (0, Us.Q)({
            decoderConfig: ws.decoderConfig
          }, ss._codec), void 0 !== ws.primingPacket) {
          if (!(ws.primingPacket instanceof Zs.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === ws.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Gs = {
          ...ws
        };
        return Gs.group ??= this.defaultTrackGroup, this._addTrack(new ks(this.tracks.length + 1, this, ss, Gs))
      }
      addSubtitleTrack(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ss instanceof Es.j)) throw new TypeError("source must be a SubtitleSource.");
        ls(ws);
        const Gs = {
          ...ws
        };
        return Gs.group ??= this.defaultTrackGroup, this._addTrack(new Qs(this.tracks.length + 1, this, ss, Gs))
      }
      setMetadataTags(ss) {
        if ((0, ns.m)(ss), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = ss
      }
      _addTrack(ss) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (ss.source._connectedTrack) throw new Error("Source is already used for a track.");
        const ws = this.format.getSupportedTrackCounts(),
          Gs = this.tracks.reduce(((ws, Gs) => ws + (Gs.type === ss.type ? 1 : 0)), 0),
          us = ws[ss.type].max;
        if (Gs === us) throw new Error(0 === us ? `${this.format._name} does not support ${ss.type} tracks.` : `${this.format._name} does not support more than ${us} ${ss.type} track` + (1 === us ? "" : "s") + ".");
        const ns = ws.total.max;
        if (this.tracks.length === ns) throw new Error(`${this.format._name} does not support more than ${ns} tracks` + (1 === ns ? "" : "s") + " in total.");
        if (ss.isVideoTrack()) {
          const ws = this.format.getSupportedVideoCodecs();
          if (0 === ws.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(ss.source._codec));
          if (!ws.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${ws.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
        } else if (ss.isAudioTrack()) {
          const ws = this.format.getSupportedAudioCodecs();
          if (0 === ws.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(ss.source._codec));
          if (!ws.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${ws.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
        } else if (ss.isSubtitleTrack()) {
          const ws = this.format.getSupportedSubtitleCodecs();
          if (0 === ws.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(ss.source._codec));
          if (!ws.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${ws.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
        }
        return this.tracks.push(ss), ss.source._connectedTrack = ss, ss
      }
      hasEnoughTracks() {
        const ss = this.format.getSupportedTrackCounts();
        for (const Gs of Ps) {
          if (this.tracks.reduce(((ss, ws) => ss + (ws.type === Gs ? 1 : 0)), 0) < ss[Gs].min) return !1
        }
        const ws = ss.total.min;
        return !(this.tracks.length < ws)
      }
      async start() {
        const ss = this.format.getSupportedTrackCounts();
        for (const Gs of Ps) {
          const ws = this.tracks.reduce(((ss, ws) => ss + (ws.type === Gs ? 1 : 0)), 0),
            us = ss[Gs].min;
          if (ws < us) throw new Error(us === ss[Gs].max ? `${this.format._name} requires exactly ${us} ${Gs} track${1===us?"":"s"}.` : `${this.format._name} requires at least ${us} ${Gs} track${1===us?"":"s"}.`)
        }
        const ws = ss.total.min;
        if (this.tracks.length < ws) throw new Error(ws === ss.total.max ? `${this.format._name} requires exactly ${ws} track` + (1 === ws ? "" : "s") + "." : `${this.format._name} requires at least ${ws} track` + (1 === ws ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (os.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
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
        })() : void("finalized" === this.state && os.d._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (os.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const ss = await this._mutex.acquire();
          try {
            const ss = this.tracks.map((ss => ss.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(ss), await this._muxer.finalize(), this._rootWriterPromise) {
              const ss = await this._rootWriterPromise;
              ss.finalized || (await ss.flush(), await ss.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (ws) {
            throw this.state = "canceled", ws
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((ss => ss._close().catch((() => {}))))), this._unfinalizedTargets.clear(), ss()
          }
        })()
      }
    }
  },
  44147: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      h: () => ns
    });
    var us = Gs(44080);
    const ns = new Uint8Array(0);
    class cs {
      constructor(ss, ws, Gs, us) {
        let cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Es = arguments.length > 5 ? arguments[5] : void 0,
          Ks = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = ss, this.type = ws, this.timestamp = Gs, this.duration = us, this.sequenceNumber = cs, ss === ns && void 0 === Es) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === Es && (Es = ss.byteLength), !(ss instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== ws && "delta" !== ws) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(Gs)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(us) || us < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(cs)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(Es) || Es < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== Ks && ("object" !== typeof Ks || !Ks)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== Ks?.alpha && !(Ks.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== Ks?.alphaByteLength && (!Number.isInteger(Ks.alphaByteLength) || Ks.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = Es, this.sideData = Ks ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === ns
      }
      get microsecondTimestamp() {
        return Math.trunc(us.x * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(us.x * this.duration)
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
      static fromEncodedChunk(ss, ws) {
        if (!(ss instanceof EncodedVideoChunk || ss instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const Gs = new Uint8Array(ss.byteLength);
        return ss.copyTo(Gs), new cs(Gs, ss.type, ss.timestamp / 1e6, (ss.duration ?? 0) / 1e6, void 0, void 0, ws)
      }
      clone(ss) {
        if (void 0 !== ss && ("object" !== typeof ss || null === ss)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== ss?.data && !(ss.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== ss?.type && "key" !== ss.type && "delta" !== ss.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== ss?.timestamp && !Number.isFinite(ss.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== ss?.duration && !Number.isFinite(ss.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== ss?.sequenceNumber && !Number.isFinite(ss.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== ss?.sideData && ("object" !== typeof ss.sideData || null === ss.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new cs(ss?.data ?? this.data, ss?.type ?? this.type, ss?.timestamp ?? this.timestamp, ss?.duration ?? this.duration, ss?.sequenceNumber ?? this.sequenceNumber, this.byteLength, ss?.sideData ?? this.sideData)
      }
    }
  },
  44163: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Hs,
      f: () => xs,
      i: () => Ls,
      m: () => Ws,
      q: () => gs
    });
    var us = Gs(44080),
      ns = Gs(44119),
      cs = function(ss, ws, Gs) {
        if (null !== ws && void 0 !== ws) {
          if ("object" !== typeof ws && "function" !== typeof ws) throw new TypeError("Object expected.");
          var us, ns;
          if (Gs) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            us = ws[Symbol.asyncDispose]
          }
          if (void 0 === us) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            us = ws[Symbol.dispose], Gs && (ns = us)
          }
          if ("function" !== typeof us) throw new TypeError("Object not disposable.");
          ns && (us = function() {
            try {
              ns.call(this)
            } catch (ss) {
              return Promise.reject(ss)
            }
          }), ss.stack.push({
            value: ws,
            dispose: us,
            async: Gs
          })
        } else Gs && ss.stack.push({
          async: !0
        });
        return ws
      },
      Es = function(ss) {
        return function(ws) {
          function Gs(Gs) {
            ws.error = ws.hasError ? new ss(Gs, ws.error, "An error was suppressed during disposal.") : Gs, ws.hasError = !0
          }
          var us, ns = 0;
          return function ss() {
            for (; us = ws.stack.pop();) try {
              if (!us.async && 1 === ns) return ns = 0, ws.stack.push(us), Promise.resolve().then(ss);
              if (us.dispose) {
                var cs = us.dispose.call(us.value);
                if (us.async) return ns |= 2, Promise.resolve(cs).then(ss, (function(ws) {
                  return Gs(ws), ss()
                }))
              } else ns |= 1
            } catch (Es) {
              Gs(Es)
            }
            if (1 === ns) return ws.hasError ? Promise.reject(ws.error) : Promise.resolve();
            if (ws.hasError) throw ws.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(ss, ws, Gs) {
        var us = new Error(Gs);
        return us.name = "SuppressedError", us.error = ss, us.suppressed = ws, us
      });
    (0, us.Fc)();
    let Ks = -1 / 0,
      bs = -1 / 0,
      os = null;
    "undefined" !== typeof FinalizationRegistry && (os = new FinalizationRegistry((ss => {
      const ws = performance.now();
      "video" === ss.type ? (ws - Ks >= 1e3 && (ns.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Ks = ws), "undefined" !== typeof VideoFrame && ss.data instanceof VideoFrame && ss.data.close()) : (ws - bs >= 1e3 && (ns.d._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), bs = ws), "undefined" !== typeof AudioData && ss.data instanceof AudioData && ss.data.close())
    })));
    class Zs {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const Us = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      Ps = new Set(Us);
    class xs {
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
        return Math.trunc(us.x * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(us.x * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(ss, ws) {
        if (this._closed = !1, ss instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ss instanceof SharedArrayBuffer || ArrayBuffer.isView(ss)) {
          if (!ws || "object" !== typeof ws) throw new TypeError("init must be an object.");
          if (void 0 === ws.format || !Ps.has(ws.format)) throw new TypeError("init.format must be one of: " + Us.join(", "));
          if (!Number.isInteger(ws.codedWidth) || ws.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(ws.codedHeight) || ws.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== ws.rotation && ![0, 90, 180, 270].includes(ws.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ws.flip && "boolean" !== typeof ws.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ws.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ws.duration && (!Number.isFinite(ws.duration) || ws.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== ws.layout) {
            if (!Array.isArray(ws.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const ss of ws.layout) {
              if (!ss || "object" !== typeof ss || Array.isArray(ss)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(ss.offset) || ss.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(ss.stride) || ss.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== ws.visibleRect && (0, us.Ed)(ws.visibleRect, "init.visibleRect"), void 0 !== ws.displayWidth && (!Number.isInteger(ws.displayWidth) || ws.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== ws.displayHeight && (!Number.isInteger(ws.displayHeight) || ws.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== ws.displayWidth !== (void 0 !== ws.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = ws.format, this.rotation = ws.rotation ?? 0, this.flip = ws.flip ?? !1, this.timestamp = ws.timestamp, this.duration = ws.duration ?? 0;
          const Gs = ws.layout ?? Ds(ws.format, ws.codedWidth, ws.codedHeight);
          let ns = ws.colorSpace ?? null;
          null === ns && (ns = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: ws.visibleRect?.left ?? 0,
            top: ws.visibleRect?.top ?? 0,
            width: ws.visibleRect?.width ?? ws.codedWidth,
            height: ws.visibleRect?.height ?? ws.codedHeight
          }, void 0 !== ws.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? ws.displayWidth : ws.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? ws.displayHeight : ws.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = ws._doNotCopy ? (0, us.zd)(ss) : (0, us.zd)(ss).slice(), this._layout = Gs, this.colorSpace = new ls(ns)
        } else if ("undefined" !== typeof VideoFrame && ss instanceof VideoFrame) {
          if (void 0 !== ws?.rotation && ![0, 90, 180, 270].includes(ws.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ws?.flip && "boolean" !== typeof ws.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== ws?.timestamp && !Number.isFinite(ws?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== ws?.duration && (!Number.isFinite(ws.duration) || ws.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== ws?.visibleRect && (0, us.Ed)(ws.visibleRect, "init.visibleRect"), this._data = ss, this._layout = null, this.format = ss.format, this.visibleRect = {
            left: ss.visibleRect?.x ?? 0,
            top: ss.visibleRect?.y ?? 0,
            width: ss.visibleRect?.width ?? ss.codedWidth,
            height: ss.visibleRect?.height ?? ss.codedHeight
          }, this.rotation = ws?.rotation ?? 0, this.flip = ws?.flip ?? !1, this.squarePixelWidth = ss.displayWidth, this.squarePixelHeight = ss.displayHeight, this.timestamp = ws?.timestamp ?? ss.timestamp / 1e6, this.duration = ws?.duration ?? (ss.duration ?? 0) / 1e6, this.colorSpace = new ls(ss.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && ss instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && ss instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && ss instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && ss instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && ss instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && ss instanceof OffscreenCanvas) {
          if (!ws || "object" !== typeof ws) throw new TypeError("init must be an object.");
          if (void 0 !== ws.rotation && ![0, 90, 180, 270].includes(ws.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ws.flip && "boolean" !== typeof ws.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ws.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ws.duration && (!Number.isFinite(ws.duration) || ws.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== ws.visibleRect && (0, us.Ed)(ws.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new xs(new VideoFrame(ss, {
            timestamp: Math.trunc(ws.timestamp * us.x),
            duration: Math.trunc((ws.duration ?? 0) * us.x) || void 0,
            visibleRect: ws.visibleRect && {
              x: ws.visibleRect.left,
              y: ws.visibleRect.top,
              width: ws.visibleRect.width,
              height: ws.visibleRect.height
            }
          }), ws);
          let Gs = 0,
            ns = 0;
          if ("naturalWidth" in ss ? (Gs = ss.naturalWidth, ns = ss.naturalHeight) : "videoWidth" in ss ? (Gs = ss.videoWidth, ns = ss.videoHeight) : "width" in ss && (Gs = Number(ss.width), ns = Number(ss.height)), !Gs || !ns) throw new TypeError("Could not determine dimensions.");
          const cs = ws.visibleRect ?? {
              left: 0,
              top: 0,
              width: Gs,
              height: ns
            },
            Es = new OffscreenCanvas(cs.width, cs.height),
            Ks = Es.getContext("2d", {
              alpha: (0, us.Pb)(),
              willReadFrequently: !0
            });
          if (!Ks) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          Ks.drawImage(ss, -cs.left, -cs.top), this._data = Es, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: cs.width,
            height: cs.height
          }, this.squarePixelWidth = cs.width, this.squarePixelHeight = cs.height, this.rotation = ws.rotation ?? 0, this.flip = ws.flip ?? !1, this.timestamp = ws.timestamp, this.duration = ws.duration ?? 0, this.colorSpace = new ls({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(ss instanceof Zs)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!ws || "object" !== typeof ws) throw new TypeError("init must be an object.");
          if (void 0 !== ws.rotation && ![0, 90, 180, 270].includes(ws.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ws.flip && "boolean" !== typeof ws.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ws.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ws.duration && (!Number.isFinite(ws.duration) || ws.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = ss, ss._referenceCount++, this.format = ss.getFormat(), null !== this.format && !Us.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: ss.getCodedWidth(),
              height: ss.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = ss.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = ss.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = ws.rotation ?? 0, this.flip = ws.flip ?? !1, this.timestamp = ws.timestamp, this.duration = ws.duration ?? 0, this.colorSpace = ss.getColorSpace()
        }
        this.encodeOptions = ws?.encodeOptions ?? {}, this.pixelAspectRatio = (0, us.od)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), os?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, us.R)(null !== this._data), this._data instanceof Zs ? new xs(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : Cs(this._data) ? new xs(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, us.R)(this._layout), new xs(this._data, {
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
        })) : new xs(this._data, {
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
        this._closed || (os?.unregister(this), this._data instanceof Zs ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Cs(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (rs(ss), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ss.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (Cs(this._data)) return this._data.allocationSize(ss);
        return Fs(this, ss).allocationSize
      }
      async copyTo(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, us.Gb)(ss)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (rs(ws), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ws.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, us.R)(null !== this._data), Cs(this._data)) return this._data.copyTo(ss, ws);
        if (ws.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(ws.format)) {
          if (!(this._data instanceof Zs)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const Gs = this.toVideoFrame(),
              us = await Gs.copyTo(ss, ws);
            return Gs.close(), us
          } {
            const Gs = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const us = cs(Gs, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, ws.colorSpace ?? "srgb"), !1);
              if (!(us instanceof xs)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(us.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${us.format}' instead.`);
              return await us.copyTo(ss, ws)
            } catch (Ps) {
              Gs.error = Ps, Gs.hasError = !0
            } finally {
              Es(Gs)
            }
          }
        }
        const Gs = Fs(this, ws);
        (0, us.R)(this.format);
        const ns = (0, us.zd)(ss);
        if (ns.byteLength < Gs.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${Gs.allocationSize}, Available: ${ns.byteLength}`);
        const Ks = ys(this.format);
        let bs;
        if (this._data instanceof Zs) {
          let ss = this._data.getDataPlanes();
          if ((0, us.$b)(ss) && (ss = await ss), !Array.isArray(ss) || ss.some((ss => !(ss.data instanceof Uint8Array) || !Number.isInteger(ss.stride) || ss.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          bs = ss
        } else if (this._data instanceof Uint8Array)(0, us.R)(this._layout), (0, us.R)(this._layout.length === Ks.length), bs = this._layout.map(((ss, ws) => {
          const Gs = Math.ceil(this.codedHeight / Ks[ws].heightDivisor);
          return {
            data: this._data.subarray(ss.offset, ss.offset + ss.stride * Gs),
            stride: ss.stride
          }
        }));
        else {
          const ss = this._data.getContext("2d");
          (0, us.R)(ss);
          const ws = ss.getImageData(0, 0, this.codedWidth, this.codedHeight);
          bs = [{
            data: (0, us.zd)(ws.data),
            stride: 4 * this.codedWidth
          }]
        }
        const os = [],
          Us = Ks.length;
        for (let us = 0; us < Us; us++) {
          const ss = Gs.computedLayouts[us],
            ws = bs[us].stride,
            cs = bs[us].data;
          let Es = ss.sourceTop * ws;
          Es += ss.sourceLeftBytes;
          let Ks = ss.destinationOffset;
          const Zs = ss.sourceWidthBytes,
            Us = {
              offset: Ks,
              stride: ss.destinationStride
            };
          for (let Gs = 0; Gs < ss.sourceHeight; Gs++) {
            if (Es + Zs > cs.byteLength) throw new Error("Source buffer OOB read.");
            if (Ks + Zs > ns.byteLength) throw new Error("Destination buffer OOB write.");
            const Gs = cs.subarray(Es, Es + Zs);
            ns.set(Gs, Ks), Es += ws, Ks += ss.destinationStride
          }
          os.push(Us)
        }
        if (void 0 !== ws.format) {
          const ss = this.format.startsWith("RGB") !== ws.format.startsWith("RGB"),
            us = this.format.includes("X") && ws.format.includes("A");
          if (ss || us)
            for (let ws = 0; ws < Gs.allocationSize; ws += 4) {
              if (ss) {
                const ss = ns[ws],
                  Gs = ns[ws + 2];
                ns[ws] = Gs, ns[ws + 2] = ss
              }
              us && (ns[ws + 3] = 255)
            }
        }
        return os
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, us.R)(null !== this._data), this._data instanceof Zs) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const ss = this._data.getDataPlanes();
          if ((0, us.$b)(ss)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const ws = ss.reduce(((ss, ws) => ss + ws.data.byteLength), 0),
            Gs = new Uint8Array(ws);
          let ns = 0;
          const cs = [];
          for (const us of ss) Gs.set(us.data, ns), cs.push(ns), ns += us.data.byteLength;
          return new VideoFrame(Gs, {
            format: this.format,
            layout: ss.map(((ss, ws) => ({
              offset: cs[ws],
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
        return Cs(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, us.R)(this._layout), new VideoFrame(this._data, {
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
      draw(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        let os = 0,
          Zs = 0,
          Us = this.displayWidth,
          Ps = this.displayHeight,
          xs = 0,
          qs = 0,
          ks = this.displayWidth,
          Qs = this.displayHeight;
        if (void 0 !== cs ? (os = ws, Zs = Gs, Us = us, Ps = ns, xs = cs, qs = Es, void 0 !== Ks ? (ks = Ks, Qs = bs) : (ks = Us, Qs = Ps)) : (xs = ws, qs = Gs, void 0 !== us && (ks = us, Qs = ns)), !("undefined" !== typeof CanvasRenderingContext2D && ss instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ss instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(os)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Zs)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(Us) || Us < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(Ps) || Ps < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(xs)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(qs)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(ks) || ks < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Qs) || Qs < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: os,
          sy: Zs,
          sWidth: Us,
          sHeight: Ps
        } = this._unmapSourceRegion(os, Zs, Us, Ps, this.rotation, this.flip));
        const Ms = this.toCanvasImageSource();
        ss.save();
        const ls = xs + ks / 2,
          Cs = qs + Qs / 2;
        ss.translate(ls, Cs), this.flip && ss.scale(-1, 1), ss.rotate(this.rotation * Math.PI / 180);
        const ms = this.rotation % 180 === 0 ? 1 : ks / Qs;
        ss.scale(1 / ms, ms), ss.drawImage(Ms, os, Zs, Us, Ps, -ks / 2, -Qs / 2, ks, Qs), ss.restore()
      }
      drawWithFit(ss, ws) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && ss instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ss instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!ws || "object" !== typeof ws) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(ws.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== ws.rotation && ![0, 90, 180, 270].includes(ws.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== ws.flip && "boolean" !== typeof ws.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== ws.crop && gs(ws.crop, "options.");
        const Gs = ss.canvas.width,
          us = ss.canvas.height,
          ns = ws.rotation ?? this.rotation,
          cs = ws.flip ?? this.flip,
          [Es, Ks] = ns % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let bs, os, Zs, Us, Ps = ws.crop;
        Ps && (Ps = ms(Ps, Es, Ks));
        const {
          sx: xs,
          sy: qs,
          sWidth: ks,
          sHeight: Qs
        } = this._unmapSourceRegion(ws.crop?.left ?? 0, ws.crop?.top ?? 0, ws.crop?.width ?? Es, ws.crop?.height ?? Ks, ns, cs);
        if ("fill" === ws.fit) bs = 0, os = 0, Zs = Gs, Us = us;
        else {
          const [ss, ns] = ws.crop ? [ws.crop.width, ws.crop.height] : [Es, Ks], cs = "contain" === ws.fit ? Math.min(Gs / ss, us / ns) : Math.max(Gs / ss, us / ns);
          Zs = ss * cs, Us = ns * cs, bs = (Gs - Zs) / 2, os = (us - Us) / 2
        }
        ss.save();
        const Ms = ns % 180 === 0 ? 1 : Zs / Us;
        ss.translate(Gs / 2, us / 2), cs && ss.scale(-1, 1), ss.rotate(ns * Math.PI / 180), ss.scale(1 / Ms, Ms), ss.translate(-Gs / 2, -us / 2), ss.drawImage(this.toCanvasImageSource(), xs, qs, ks, Qs, bs, os, Zs, Us), ss.restore()
      }
      _unmapSourceRegion(ss, ws, Gs, us, ns, cs) {
        if (cs) {
          ss = (ns % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - ss - Gs
        }
        return 90 === ns ? [ss, ws, Gs, us] = [ws, this.squarePixelHeight - ss - Gs, us, Gs] : 180 === ns ? [ss, ws] = [this.squarePixelWidth - ss - Gs, this.squarePixelHeight - ws - us] : 270 === ns && ([ss, ws, Gs, us] = [this.squarePixelWidth - ws - us, ss, us, Gs]), {
          sx: ss,
          sy: ws,
          sWidth: Gs,
          sHeight: us
        }
      }
      _drawWithFitAndMipmapping(ss, ws, Gs) {
        const us = ss.width,
          ns = ss.height,
          [cs, Es] = Gs.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          Ks = Gs.crop ? Gs.crop.width : cs,
          bs = Gs.crop ? Gs.crop.height : Es;
        let os = 0;
        2 * us < Ks && 2 * ns < bs && (os = Math.floor(Math.log2(Math.min(Ks / us, bs / ns))));
        const Zs = us * 2 ** os,
          Us = ns * 2 ** os,
          {
            canvas: Ps,
            context: xs,
            isNew: qs
          } = os > 0 ? Ms(Zs, Us) : {
            canvas: ss,
            context: ws,
            isNew: Gs.targetIsFresh
          };
        xs.imageSmoothingQuality = "high", Gs.fillBlack ? (xs.fillStyle = "black", xs.fillRect(0, 0, Zs, Us)) : qs || xs.clearRect(0, 0, Zs, Us), this.drawWithFit(xs, {
          fit: Gs.fit,
          rotation: Gs.rotation,
          flip: Gs.flip,
          crop: Gs.crop
        }), xs.globalCompositeOperation = "copy";
        for (let ks = os; ks > 1; ks--) {
          const ss = us * 2 ** ks,
            ws = ns * 2 ** ks;
          xs.drawImage(Ps, 0, 0, ss, ws, 0, 0, ss / 2, ws / 2)
        }
        xs.globalCompositeOperation = "source-over", os > 0 && (ws.imageSmoothingQuality = "high", ws.globalCompositeOperation = "copy", ws.drawImage(Ps, 0, 0, 2 * us, 2 * ns, 0, 0, us, ns), ws.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, us.R)(null !== this._data), this._data instanceof Zs || this._data instanceof Uint8Array) {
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
        if (void 0 !== ss.crop && gs(ss.crop, "options."), void 0 !== ss.alpha && !["keep", "discard"].includes(ss.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: ws,
          flip: Gs
        } = (0, us.lb)(this.rotation, this.flip, ss.rotate ?? 0, ss.flip ?? !1), [ns, cs] = ws % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Es = ss.crop;
        Es && (Es = ms(Es, ns, cs));
        const Ks = Es ? Es.width : ns,
          bs = Es ? Es.height : cs,
          os = Ks / bs;
        let Zs, Us;
        void 0 !== ss.width && void 0 === ss.height ? (Zs = ss.width, Us = Zs / os) : void 0 === ss.width && void 0 !== ss.height ? (Us = ss.height, Zs = Us * os) : void 0 !== ss.width && void 0 !== ss.height ? (Zs = ss.width, Us = ss.height) : (Zs = Ks, Us = bs), Zs = (0, us.Xc)(Zs, ss.roundDimensionsTo ?? 1), Us = (0, us.Xc)(Us, ss.roundDimensionsTo ?? 1);
        const Ps = {
          width: Zs,
          height: Us,
          fit: ss.fit ?? "fill",
          rotation: ws,
          flip: Gs,
          crop: Es ?? {
            left: 0,
            top: 0,
            width: ns,
            height: cs
          },
          alpha: ss.alpha ?? "keep"
        };
        for (const xs of qs) {
          let ss = xs(this, Ps);
          if ((0, us.$b)(ss) && (ss = await ss), null !== ss) return ss
        }
        const {
          canvas: ks,
          context: Qs,
          isNew: ls
        } = Ms(Ps.width, Ps.height);
        return this._drawWithFitAndMipmapping(ks, Qs, {
          fit: Ps.fit,
          rotation: Ps.rotation,
          flip: Ps.flip,
          crop: Ps.crop,
          targetIsFresh: ls,
          fillBlack: "discard" === Ps.alpha
        }), new xs(ks, {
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
    const qs = [],
      ks = [];
    let Qs = 0;
    const Ms = (ss, ws) => {
      for (const us of ks)
        if (us.canvas.width === ss && us.canvas.height === ws) return us.age = Qs++, {
          canvas: us.canvas,
          context: us.context,
          isNew: !1
        };
      let Gs;
      if ("undefined" !== typeof OffscreenCanvas) Gs = new OffscreenCanvas(ss, ws);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        Gs = document.createElement("canvas"), Gs.width = ss, Gs.height = ws
      }
      const ns = Gs.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!ns) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return ks.length >= 3 && ks.splice((0, us.N)(ks, (ss => ss.age)), 1), ks.push({
        canvas: Gs,
        context: ns,
        age: Qs++
      }), {
        canvas: Gs,
        context: ns,
        isNew: !0
      }
    };
    class ls {
      constructor(ss) {
        if (void 0 !== ss) {
          if (!ss || "object" !== typeof ss) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const ws = Object.keys(us.d);
          if (null != ss.primaries && !ws.includes(ss.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${ws.join(", ")}.`);
          const Gs = Object.keys(us.B);
          if (null != ss.transfer && !Gs.includes(ss.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Gs.join(", ")}.`);
          const ns = Object.keys(us.r);
          if (null != ss.matrix && !ns.includes(ss.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${ns.join(", ")}.`);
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
    const Cs = ss => "undefined" !== typeof VideoFrame && ss instanceof VideoFrame,
      ms = (ss, ws, Gs) => {
        const ns = Math.min(ss.left, ws),
          cs = Math.min(ss.top, Gs),
          Es = Math.min(ss.width, ws - ns),
          Ks = Math.min(ss.height, Gs - cs);
        return (0, us.R)(Es >= 0), (0, us.R)(Ks >= 0), {
          left: ns,
          top: cs,
          width: Es,
          height: Ks
        }
      },
      gs = (ss, ws) => {
        if (!ss || "object" !== typeof ss) throw new TypeError(ws + "crop, when provided, must be an object.");
        if (!Number.isInteger(ss.left) || ss.left < 0) throw new TypeError(ws + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(ss.top) || ss.top < 0) throw new TypeError(ws + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(ss.width) || ss.width < 0) throw new TypeError(ws + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(ss.height) || ss.height < 0) throw new TypeError(ws + "crop.height must be a non-negative integer.")
      },
      rs = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.colorSpace && !["display-p3", "srgb"].includes(ss.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== ss.format && "string" !== typeof ss.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== ss.layout) {
          if (!Array.isArray(ss.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const ws of ss.layout) {
            if (!ws || "object" !== typeof ws) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(ws.offset) || ws.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(ws.stride) || ws.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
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
      Ds = (ss, ws, Gs) => {
        const us = ys(ss),
          ns = [];
        let cs = 0;
        for (const Es of us) {
          const ss = Math.ceil(ws / Es.widthDivisor),
            us = Math.ceil(Gs / Es.heightDivisor),
            Ks = ss * Es.sampleBytes,
            bs = Ks * us;
          ns.push({
            offset: cs,
            stride: Ks
          }), cs += bs
        }
        return ns
      },
      ys = ss => {
        const ws = (ss, ws, Gs, us, ns) => {
          const cs = [{
            sampleBytes: ss,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: ws,
            widthDivisor: Gs,
            heightDivisor: us
          }, {
            sampleBytes: ws,
            widthDivisor: Gs,
            heightDivisor: us
          }];
          return ns && cs.push({
            sampleBytes: ss,
            widthDivisor: 1,
            heightDivisor: 1
          }), cs
        };
        switch (ss) {
          case "I420":
            return ws(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return ws(2, 2, 2, 2, !1);
          case "I420A":
            return ws(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return ws(2, 2, 2, 2, !0);
          case "I422":
            return ws(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return ws(2, 2, 2, 1, !1);
          case "I422A":
            return ws(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return ws(2, 2, 2, 1, !0);
          case "I444":
            return ws(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return ws(2, 2, 1, 1, !1);
          case "I444A":
            return ws(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return ws(2, 2, 1, 1, !0);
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
            (0, us.O)(ss), (0, us.R)(!1)
        }
      },
      Fs = (ss, ws) => {
        const Gs = {
            left: 0,
            top: 0,
            width: ss.codedWidth,
            height: ss.codedHeight
          },
          us = ws.rect,
          ns = zs(Gs, us, ss.codedWidth, ss.codedHeight, ss.format),
          cs = ws.layout;
        let Es;
        if (ws.format && ws.format !== ss.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(ws.format)) throw new Error("NotSupportedError: Invalid destination format.");
          Es = ws.format
        } else Es = ss.format;
        return Is(ns, Es, cs)
      },
      zs = (ss, ws, Gs, us, ns) => {
        const cs = {
          ...ss
        };
        if (void 0 !== ws) {
          if (0 === ws.width || 0 === ws.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((ws.x || 0) + (ws.width || 0) > Gs) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((ws.y || 0) + (ws.height || 0) > us) throw new TypeError("visibleRect exceeds codedHeight.");
          cs.x = ws.x || 0, cs.y = ws.y || 0, cs.width = ws.width || 0, cs.height = ws.height || 0
        }
        if (!Os(ns, cs)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return cs
      },
      Os = (ss, ws) => {
        if (null === ss) return !0;
        const Gs = ys(ss);
        for (let us = 0; us < Gs.length; us++) {
          const ss = Gs[us],
            ns = ss.widthDivisor,
            cs = ss.heightDivisor;
          if ((ws.x || 0) % ns !== 0) return !1;
          if ((ws.y || 0) % cs !== 0) return !1
        }
        return !0
      },
      Is = (ss, ws, Gs) => {
        const us = ys(ws),
          ns = us.length;
        if (void 0 !== Gs && Gs.length !== ns) throw new TypeError(`Layout must have ${ns} planes.`);
        let cs = 0;
        const Es = [],
          Ks = [];
        for (let bs = 0; bs < ns; bs++) {
          const ws = us[bs],
            ns = ws.sampleBytes,
            os = ws.widthDivisor,
            Zs = ws.heightDivisor,
            Us = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (Us.sourceTop = Math.ceil(Math.trunc(ss.y || 0) / Zs), Us.sourceHeight = Math.ceil(Math.trunc(ss.height || 0) / Zs), Us.sourceLeftBytes = Math.floor(Math.trunc(ss.x || 0) / os) * ns, Us.sourceWidthBytes = Math.floor(Math.trunc(ss.width || 0) / os) * ns, void 0 !== Gs) {
            const ss = Gs[bs];
            if (ss.stride < Us.sourceWidthBytes) throw new TypeError(`Stride for plane ${bs} is too small.`);
            Us.destinationOffset = ss.offset, Us.destinationStride = ss.stride
          } else Us.destinationOffset = cs, Us.destinationStride = Us.sourceWidthBytes;
          const Ps = Us.destinationStride * Us.sourceHeight + Us.destinationOffset;
          if (Ps > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          Ks.push(Ps), cs = Math.max(cs, Ps);
          for (let ss = 0; ss < bs; ss++) {
            const ws = Es[ss];
            if (!(Ks[bs] <= ws.destinationOffset || Ks[ss] <= Us.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          Es.push(Us)
        }
        return {
          allocationSize: cs,
          computedLayouts: Es
        }
      },
      es = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Bs {
      constructor() {
        this._referenceCount = 0
      }
    }
    class Hs {
      get microsecondTimestamp() {
        return Math.trunc(us.x * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(us.x * this.duration)
      }
      constructor(ss) {
        if (this._closed = !1, Rs(ss)) {
          if (null === ss.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = ss, this.format = ss.format, this.sampleRate = ss.sampleRate, this.numberOfFrames = ss.numberOfFrames, this.numberOfChannels = ss.numberOfChannels, this.timestamp = ss.timestamp / 1e6, this.duration = ss.numberOfFrames / ss.sampleRate
        } else if (ss instanceof Bs) {
          if (this._data = ss, ss._referenceCount++, this.format = ss.getFormat(), !es.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = ss.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = ss.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = ss.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = ss.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!ss || "object" !== typeof ss) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!es.has(ss.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(ss.sampleRate) || ss.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(ss.numberOfChannels) || 0 === ss.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(ss?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const ws = ss.data.byteLength / (Ts(ss.format) * ss.numberOfChannels);
          if (!Number.isInteger(ws)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let Gs;
          if (this.format = ss.format, this.sampleRate = ss.sampleRate, this.numberOfFrames = ws, this.numberOfChannels = ss.numberOfChannels, this.timestamp = ss.timestamp, this.duration = ws / ss.sampleRate, ss.data instanceof ArrayBuffer) Gs = new Uint8Array(ss.data);
          else {
            if (!ArrayBuffer.isView(ss.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            Gs = new Uint8Array(ss.data.buffer, ss.data.byteOffset, ss.data.byteLength)
          }
          const us = this.numberOfFrames * this.numberOfChannels * Ts(this.format);
          if (Gs.byteLength < us) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = Gs
        }
        os?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(ss) {
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ss.planeIndex) || ss.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ss.format && !es.has(ss.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ss.frameOffset && (!Number.isInteger(ss.frameOffset) || ss.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ss.frameCount && (!Number.isInteger(ss.frameCount) || ss.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const ws = ss.format ?? this.format,
          Gs = ss.frameOffset ?? 0;
        if (Gs >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const us = void 0 !== ss.frameCount ? ss.frameCount : this.numberOfFrames - Gs;
        if (us > this.numberOfFrames - Gs) throw new RangeError("frameCount out of range");
        const ns = Ts(ws),
          cs = hs(ws);
        if (cs && ss.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!cs && 0 !== ss.planeIndex) throw new RangeError("planeIndex out of range");
        return (cs ? us : us * this.numberOfChannels) * ns
      }
      copyTo(ss, ws) {
        if (!(0, us.Gb)(ss)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!ws || "object" !== typeof ws) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ws.planeIndex) || ws.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ws.format && !es.has(ws.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ws.frameOffset && (!Number.isInteger(ws.frameOffset) || ws.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ws.frameCount && (!Number.isInteger(ws.frameCount) || ws.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: Gs,
          frameCount: ns,
          frameOffset: cs
        } = ws;
        let {
          planeIndex: Es
        } = ws, Ks = this.format;
        const bs = Gs ?? this.format;
        if (!bs) throw new Error("Destination format not determined");
        const os = this.numberOfFrames,
          Zs = this.numberOfChannels,
          Us = cs ?? 0;
        if (Us >= os) throw new RangeError("frameOffset out of range");
        const Ps = void 0 !== ns ? ns : os - Us;
        if (Ps > os - Us) throw new RangeError("frameCount out of range");
        const xs = Ts(bs),
          qs = hs(bs);
        if (qs && Es >= Zs) throw new RangeError("planeIndex out of range");
        if (!qs && 0 !== Es) throw new RangeError("planeIndex out of range");
        const ks = (qs ? Ps : Ps * Zs) * xs;
        if (ss.byteLength < ks) throw new RangeError("Destination buffer is too small");
        const Qs = (0, us.wd)(ss),
          Ms = ts(bs);
        if (Rs(this._data)) {
          if ((0, us.dc)() && Zs > 2 && bs !== Ks) return void Vs(this._data, Qs, Ks, bs, Zs, Es, Us, Ps);
          try {
            return void this._data.copyTo(ss, {
              planeIndex: Es,
              frameOffset: Us,
              frameCount: Ps,
              format: bs
            })
          } catch (Ds) {
            if ("f32-planar" === bs) throw Ds;
            Ks = "f32-planar"
          }
        }
        const ls = Ss(Ks),
          Cs = Ts(Ks),
          ms = hs(Ks);
        let gs;
        if (this._data instanceof Bs) {
          const ss = ss => {
            const ws = this._data.getDataPlane(ss);
            if (!(ws instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const Gs = os * Cs * (ms ? 1 : Zs);
            if (ws.byteLength !== Gs) throw new TypeError(`Data plane ${ss} has invalid size. Expected exactly ${Gs} bytes, got ${ws.byteLength} bytes.`);
            return ws
          };
          if (ms)
            if (qs) gs = ss(Es), Es = 0;
            else {
              gs = new Uint8Array(os * Cs * Zs);
              for (let ws = 0; ws < Zs; ws++) {
                const Gs = ss(ws);
                gs.set(Gs, ws * os * Cs)
              }
            }
          else gs = ss(0)
        } else if (this._data instanceof Uint8Array) gs = this._data;
        else if ((0, us.R)("f32-planar" === Ks), qs) gs = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: Es
        })), this._data.copyTo(gs, {
          format: "f32-planar",
          planeIndex: Es
        }), Es = 0;
        else {
          gs = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Zs);
          for (let ss = 0; ss < Zs; ss++) this._data.copyTo(gs.subarray(ss * os * Cs, (ss + 1) * os * Cs), {
            format: "f32-planar",
            planeIndex: ss
          })
        }
        const rs = (0, us.wd)(gs);
        for (let us = 0; us < Ps; us++)
          if (qs) {
            let ss;
            ss = ms ? (Es * os + (us + Us)) * Cs : ((us + Us) * Zs + Es) * Cs;
            Ms(Qs, us * xs, ls(rs, ss))
          } else
            for (let ss = 0; ss < Zs; ss++) {
              let ws;
              ws = ms ? (ss * os + (us + Us)) * Cs : ((us + Us) * Zs + ss) * Cs;
              Ms(Qs, (us * Zs + ss) * xs, ls(rs, ws))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Bs) {
          const ss = new Hs(this._data);
          return ss.setTimestamp(this.timestamp), ss
        }
        if (Rs(this._data)) {
          const ss = new Hs(this._data.clone());
          return ss.setTimestamp(this.timestamp), ss
        }
        return new Hs({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(ss) || ss < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(ws) || ws < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (ss > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (ws > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (ws < ss) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Gs = ws - ss,
          us = Ts(this.format);
        let ns;
        if (hs(this.format)) {
          const ws = Gs * us;
          if (ns = new Uint8Array(ws * this.numberOfChannels), Gs > 0)
            for (let us = 0; us < this.numberOfChannels; us++) this.copyTo(ns.subarray(us * ws, (us + 1) * ws), {
              planeIndex: us,
              format: this.format,
              frameOffset: ss,
              frameCount: Gs
            })
        } else ns = new Uint8Array(Gs * this.numberOfChannels * us), Gs > 0 && this.copyTo(ns, {
          planeIndex: 0,
          format: this.format,
          frameOffset: ss,
          frameCount: Gs
        });
        return new Hs({
          data: ns,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + ss / this.sampleRate
        })
      }
      close() {
        this._closed || (os?.unregister(this), this._data instanceof Bs ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Rs(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Bs ? this._createAudioDataFromData() : Rs(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (hs(this.format)) {
          const ss = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            ws = new ArrayBuffer(ss * this.numberOfChannels);
          for (let Gs = 0; Gs < this.numberOfChannels; Gs++) this.copyTo(new Uint8Array(ws, Gs * ss, ss), {
            planeIndex: Gs,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: ws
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
          ws = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let Gs = 0; Gs < this.numberOfChannels; Gs++) this.copyTo(ws, {
          planeIndex: Gs,
          format: "f32-planar"
        }), ss.copyToChannel(ws, Gs);
        return ss
      }
      setTimestamp(ss) {
        if (!Number.isFinite(ss)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ss
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(ss, ws) {
        if (!(ss instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Gs = ss.numberOfChannels,
          us = ss.sampleRate,
          ns = ss.length,
          cs = Math.floor(24e4 / Gs);
        let Es = 0,
          Ks = ns;
        for (; Ks > 0;) {
          const ns = Math.min(cs, Ks),
            bs = new Float32Array(Gs * ns);
          for (let ws = 0; ws < Gs; ws++) ss.copyFromChannel(bs.subarray(ws * ns, (ws + 1) * ns), ws, Es);
          yield new Hs({
            format: "f32-planar",
            sampleRate: us,
            numberOfFrames: ns,
            numberOfChannels: Gs,
            timestamp: ws + Es / us,
            data: bs
          }), Es += ns, Ks -= ns
        }
      }
      static fromAudioBuffer(ss, ws) {
        if (!(ss instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Gs = ss.numberOfChannels,
          us = ss.sampleRate,
          ns = ss.length,
          cs = Math.floor(24e4 / Gs);
        let Es = 0,
          Ks = ns;
        const bs = [];
        for (; Ks > 0;) {
          const ns = Math.min(cs, Ks),
            os = new Float32Array(Gs * ns);
          for (let ws = 0; ws < Gs; ws++) ss.copyFromChannel(os.subarray(ws * ns, (ws + 1) * ns), ws, Es);
          const Zs = new Hs({
            format: "f32-planar",
            sampleRate: us,
            numberOfFrames: ns,
            numberOfChannels: Gs,
            timestamp: ws + Es / us,
            data: os
          });
          bs.push(Zs), Es += ns, Ks -= ns
        }
        return bs
      }
    }
    const Ts = ss => {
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
      hs = ss => {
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
      Ss = ss => {
        switch (ss) {
          case "u8":
          case "u8-planar":
            return (ss, ws) => (ss.getUint8(ws) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (ss, ws) => ss.getInt16(ws, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (ss, ws) => ss.getInt32(ws, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (ss, ws) => ss.getFloat32(ws, !0)
        }
      },
      ts = ss => {
        switch (ss) {
          case "u8":
          case "u8-planar":
            return (ss, ws, Gs) => ss.setUint8(ws, (0, us.eb)(Math.round(128 * Gs) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (ss, ws, Gs) => ss.setInt16(ws, (0, us.eb)(Math.round(32768 * Gs), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (ss, ws, Gs) => ss.setInt32(ws, (0, us.eb)(Math.round(2147483648 * Gs), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (ss, ws, Gs) => ss.setFloat32(ws, Gs, !0)
        }
      },
      Rs = ss => "undefined" !== typeof AudioData && ss instanceof AudioData,
      Ws = ss => {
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
      Vs = (ss, ws, Gs, ns, cs, Es, Ks, bs) => {
        const os = Ss(Gs),
          Zs = ts(ns),
          Us = Ts(Gs),
          Ps = Ts(ns),
          xs = hs(Gs);
        if (hs(ns))
          if (xs) {
            const ns = new ArrayBuffer(bs * Us),
              cs = (0, us.wd)(ns);
            ss.copyTo(ns, {
              planeIndex: Es,
              frameOffset: Ks,
              frameCount: bs,
              format: Gs
            });
            for (let ss = 0; ss < bs; ss++) {
              Zs(ws, ss * Ps, os(cs, ss * Us))
            }
          } else {
            const ns = new ArrayBuffer(bs * cs * Us),
              xs = (0, us.wd)(ns);
            ss.copyTo(ns, {
              planeIndex: 0,
              frameOffset: Ks,
              frameCount: bs,
              format: Gs
            });
            for (let ss = 0; ss < bs; ss++) {
              Zs(ws, ss * Ps, os(xs, (ss * cs + Es) * Us))
            }
          }
        else if (xs) {
          const ns = new ArrayBuffer(bs * Us),
            Es = (0, us.wd)(ns);
          for (let us = 0; us < cs; us++) {
            ss.copyTo(ns, {
              planeIndex: us,
              frameOffset: Ks,
              frameCount: bs,
              format: Gs
            });
            for (let ss = 0; ss < bs; ss++) {
              Zs(ws, (ss * cs + us) * Ps, os(Es, ss * Us))
            }
          }
        } else {
          const ns = new ArrayBuffer(bs * cs * Us),
            Es = (0, us.wd)(ns);
          ss.copyTo(ns, {
            planeIndex: 0,
            frameOffset: Ks,
            frameCount: bs,
            format: Gs
          });
          for (let ss = 0; ss < bs; ss++)
            for (let Gs = 0; Gs < cs; Gs++) {
              const us = ss * cs + Gs;
              Zs(ws, us * Ps, os(Es, us * Us))
            }
        }
      },
      Ls = (ss, ws) => {
        const Gs = ss.allocationSize({
            format: ws,
            planeIndex: 0
          }),
          us = new ArrayBuffer(Gs);
        return ss.copyTo(us, {
          format: ws,
          planeIndex: 0
        }), new Hs({
          data: us,
          format: ws,
          numberOfChannels: ss.numberOfChannels,
          sampleRate: ss.sampleRate,
          timestamp: ss.timestamp,
          duration: ss.duration
        })
      }
  },
  44129: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      g: () => os,
      i: () => cs,
      l: () => bs
    });
    const us = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      ns = /^WEBVTT(.|\n)*?\n{2}/,
      cs = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class Es {
      constructor(ss) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = ss
      }
      parse(ss) {
        let ws;
        if (ss = ss.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), us.lastIndex = 0, !this.preambleText) {
          if (!ns.test(ss)) throw new Error("WebVTT preamble incorrect.");
          ws = us.exec(ss);
          const Gs = ss.slice(0, ws?.index ?? ss.length).trimEnd();
          if (!Gs) throw new Error("No WebVTT preamble provided.");
          this.preambleText = Gs, ws && (ss = ss.slice(ws.index), us.lastIndex = 0)
        }
        for (; ws = us.exec(ss);) {
          const Gs = ss.slice(0, ws.index),
            ns = ws[1],
            cs = ws.index + ws[0].length,
            Es = ss.indexOf("\n", cs) + 1,
            Ks = ss.slice(cs, Es).trim();
          let os = ss.indexOf("\n\n", cs); - 1 === os && (os = ss.length);
          const Zs = bs(ws[2]),
            Us = bs(ws[3]) - Zs,
            Ps = ss.slice(Es, os).trim();
          ss = ss.slice(os).trimStart(), us.lastIndex = 0;
          const xs = {
              timestamp: Zs / 1e3,
              duration: Us / 1e3,
              text: Ps,
              identifier: ns,
              settings: Ks,
              notes: Gs
            },
            qs = {};
          this.preambleEmitted || (qs.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(xs, qs)
        }
      }
    }
    const Ks = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      bs = ss => {
        const ws = Ks.exec(ss);
        if (!ws) throw new Error("Expected match.");
        return 36e5 * Number(ws[1] || "0") + 6e4 * Number(ws[2]) + 1e3 * Number(ws[3]) + Number(ws[4])
      },
      os = ss => {
        const ws = Math.floor(ss / 36e5),
          Gs = Math.floor(ss % 36e5 / 6e4),
          us = Math.floor(ss % 6e4 / 1e3),
          ns = ss % 1e3;
        return ws.toString().padStart(2, "0") + ":" + Gs.toString().padStart(2, "0") + ":" + us.toString().padStart(2, "0") + "." + ns.toString().padStart(3, "0")
      }
  },
  44137: (ss, ws, Gs) => {
    var us;
    Gs.d(ws, {
      d: () => os,
      h: () => Zs,
      j: () => Ps,
      k: () => Es
    });
    var ns = Gs(44142),
      cs = Gs(44080);
    "undefined" !== typeof(us || (us = Gs.t(ns, 2))) && (us || (us = Gs.t(ns, 2)));
    class Es extends cs.l {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(ss) {
        !1 !== this._monotonicity && (this._monotonicity = ss)
      }
      _dispatchWrite(ss, ws) {
        this.onwrite?.(ss, ws), this._emit("write", {
          start: ss,
          end: ws
        })
      }
      slice(ss) {
        if (!Number.isInteger(ss) || ss < 0) throw new TypeError("offset must be a non-negative integer.");
        return new Us(this, ss)
      }
    }
    const Ks = 65536,
      bs = 2 ** 32;
    class os extends Es {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !ss || "object" !== typeof ss) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== ss.onFinalize && "function" !== typeof ss.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = ss, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(Ks, {
            maxByteLength: bs
          })
        } catch {
          this._buffer = new ArrayBuffer(Ks), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(Ks);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(ss) {
        let ws = this._buffer.byteLength;
        for (; ws < ss;) ws *= 2;
        if (ws !== this._buffer.byteLength) {
          if (ws > bs) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(ws);
          else {
            const ss = new ArrayBuffer(ws),
              Gs = new Uint8Array(ss);
            Gs.set(this._bytes, 0), this._buffer = ss, this._bytes = Gs
          }
        }
      }
      _start() {}
      _write(ss, ws) {
        this._ensureSize(ws + ss.byteLength), this._bytes.set(ss, ws), this._maxPos = Math.max(this._maxPos, ws + ss.byteLength), this._dispatchWrite(ws, ws + ss.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(ss, ws) {
        return this._bytes.slice(ss, ws)
      }
    }
    class Zs extends Es {
      _start() {}
      _write(ss, ws) {
        this._dispatchWrite(ws, ws + ss.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class Us extends Es {
      constructor(ss, ws) {
        super(), this._baseTarget = ss, this._offset = ws
      }
      _start() {}
      _write(ss, ws) {
        this._baseTarget._write(ss, this._offset + ws), this._dispatchWrite(ws, ws + ss.byteLength)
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
    class Ps {
      constructor(ss, ws) {
        if (this.rootPath = ss, this.getTarget = ws, "string" !== typeof ss) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof ws) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  44126: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    const us = "Mediabunny v1.61.3"
  },
  44134: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    var us = Gs(44080);
    class ns {
      constructor(ss, ws) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, ss._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = ss, ss._setMonotonicity(ws), ss._writerAcquired = !0
      }
      start() {
        (0, us.R)(!this.started), this.target._start(), this.started = !0
      }
      write(ss) {
        (0, us.R)(this.started && !this.finalized), this.maybeTrackWrites(ss), this.target._write(ss, this.pos), this.pos += ss.byteLength
      }
      seek(ss) {
        this.pos = ss
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, us.R)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, us.R)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(ss) {
        if (!this.trackedWrites) return;
        let ws = this.getPos();
        if (ws < this.trackedStart) {
          if (ws + ss.byteLength <= this.trackedStart) return;
          ss = ss.subarray(this.trackedStart - ws), ws = 0
        }
        const Gs = ws + ss.byteLength - this.trackedStart;
        let us = this.trackedWrites.byteLength;
        for (; us < Gs;) us *= 2;
        if (us !== this.trackedWrites.byteLength) {
          const ss = new Uint8Array(us);
          ss.set(this.trackedWrites, 0), this.trackedWrites = ss
        }
        this.trackedWrites.set(ss, ws - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, ws + ss.byteLength)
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