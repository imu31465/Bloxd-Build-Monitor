/*! For license information please see d74n7s.261.34ba5de9.chunk.js.LICENSE.txt */
export const id = 261;
export const ids = [261];
export const modules = {
  43183: (ss, ds, xs) => {
    function fs() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Bs(ss) {
      return ss instanceof Uint8Array && (!fs() || !Buffer.isBuffer(ss))
    }

    function Gs(ss) {
      return ss instanceof ArrayBuffer
    }

    function Ys(ss) {
      return !!fs() && Buffer.isBuffer(ss)
    }
    var Xs = xs(43190).c,
      rs = xs(43197).c,
      Es = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    ds.e = function(ss) {
      if (!Bs(ss) && !Gs(ss) && !Ys(ss)) throw new TypeError(Es);
      var ds = !1,
        xs = !1;
      Bs(ss) ? ds = !0 : Gs(ss) && (xs = !0, ss = new Uint8Array(ss));
      var fs, Xs, qs, Ns = new rs(ss),
        Ks = Ns.maxCompressedLength();
      if (ds ? (fs = new Uint8Array(Ks), qs = Ns.compressToBuffer(fs)) : xs ? (fs = new ArrayBuffer(Ks), Xs = new Uint8Array(fs), qs = Ns.compressToBuffer(Xs)) : (fs = Buffer.alloc(Ks), qs = Ns.compressToBuffer(fs)), !fs.slice) {
        var ws = new Uint8Array(Array.prototype.slice.call(fs, 0, qs));
        if (ds) return ws;
        if (xs) return ws.buffer;
        throw new Error("Not implemented")
      }
      return fs.slice(0, qs)
    }
  },
  43197: (ss, ds) => {
    var xs = new Array(15);

    function fs(ss, ds) {
      return 506832829 * ss >>> ds
    }

    function Bs(ss, ds) {
      return ss[ds] + (ss[ds + 1] << 8) + (ss[ds + 2] << 16) + (ss[ds + 3] << 24)
    }

    function Gs(ss, ds, xs) {
      return ss[ds] === ss[xs] && ss[ds + 1] === ss[xs + 1] && ss[ds + 2] === ss[xs + 2] && ss[ds + 3] === ss[xs + 3]
    }

    function Ys(ss, ds, xs, fs, Bs) {
      return xs <= 60 ? (fs[Bs] = xs - 1 << 2, Bs += 1) : xs < 256 ? (fs[Bs] = 240, fs[Bs + 1] = xs - 1, Bs += 2) : (fs[Bs] = 244, fs[Bs + 1] = xs - 1 & 255, fs[Bs + 2] = xs - 1 >>> 8, Bs += 3),
        function(ss, ds, xs, fs, Bs) {
          var Gs;
          for (Gs = 0; Gs < Bs; Gs++) xs[fs + Gs] = ss[ds + Gs]
        }(ss, ds, fs, Bs, xs), Bs + xs
    }

    function Xs(ss, ds, xs, fs) {
      return fs < 12 && xs < 2048 ? (ss[ds] = 1 + (fs - 4 << 2) + (xs >>> 8 << 5), ss[ds + 1] = 255 & xs, ds + 2) : (ss[ds] = 2 + (fs - 1 << 2), ss[ds + 1] = 255 & xs, ss[ds + 2] = xs >>> 8, ds + 3)
    }

    function rs(ss, ds, xs, fs) {
      for (; fs >= 68;) ds = Xs(ss, ds, xs, 64), fs -= 64;
      return fs > 64 && (ds = Xs(ss, ds, xs, 60), fs -= 60), Xs(ss, ds, xs, fs)
    }

    function Es(ss, ds, Xs, Es, qs) {
      for (var Ns = 1; 1 << Ns <= Xs && Ns <= 14;) Ns += 1;
      var Ks = 32 - (Ns -= 1);
      "undefined" === typeof xs[Ns] && (xs[Ns] = new Uint16Array(1 << Ns));
      var ws, Ls = xs[Ns];
      for (ws = 0; ws < Ls.length; ws++) Ls[ws] = 0;
      var Vs, Fs, is, Os, ps, us, gs, es, Rs, Ss, bs = ds + Xs,
        Ws = ds,
        cs = ds,
        Hs = !0;
      if (Xs >= 15)
        for (Vs = bs - 15, is = fs(Bs(ss, ds += 1), Ks); Hs;) {
          us = 32, Os = ds;
          do {
            if (Fs = is, gs = us >>> 5, us += 1, Os = (ds = Os) + gs, ds > Vs) {
              Hs = !1;
              break
            }
            is = fs(Bs(ss, Os), Ks), ps = Ws + Ls[Fs], Ls[Fs] = ds - Ws
          } while (!Gs(ss, ds, ps));
          if (!Hs) break;
          qs = Ys(ss, cs, ds - cs, Es, qs);
          do {
            for (es = ds, Rs = 4; ds + Rs < bs && ss[ds + Rs] === ss[ps + Rs];) Rs += 1;
            if (ds += Rs, qs = rs(Es, qs, es - ps, Rs), cs = ds, ds >= Vs) {
              Hs = !1;
              break
            }
            Ls[fs(Bs(ss, ds - 1), Ks)] = ds - 1 - Ws, ps = Ws + Ls[Ss = fs(Bs(ss, ds), Ks)], Ls[Ss] = ds - Ws
          } while (Gs(ss, ds, ps));
          if (!Hs) break;
          is = fs(Bs(ss, ds += 1), Ks)
        }
      return cs < bs && (qs = Ys(ss, cs, bs - cs, Es, qs)), qs
    }

    function qs(ss) {
      this.array = ss
    }
    qs.prototype.maxCompressedLength = function() {
      var ss = this.array.length;
      return 32 + ss + Math.floor(ss / 6)
    }, qs.prototype.compressToBuffer = function(ss) {
      var ds, xs = this.array,
        fs = xs.length,
        Bs = 0,
        Gs = 0;
      for (Gs = function(ss, ds, xs) {
          do {
            ds[xs] = 127 & ss, (ss >>>= 7) > 0 && (ds[xs] += 128), xs += 1
          } while (ss > 0);
          return xs
        }(fs, ss, Gs); Bs < fs;) Gs = Es(xs, Bs, ds = Math.min(fs - Bs, 65536), ss, Gs), Bs += ds;
      return Gs
    }, ds.c = qs
  },
  43190: (ss, ds) => {
    var xs = [0, 255, 65535, 16777215, 4294967295];

    function fs(ss, ds, xs, fs, Bs) {
      var Gs;
      for (Gs = 0; Gs < Bs; Gs++) xs[fs + Gs] = ss[ds + Gs]
    }

    function Bs(ss, ds, xs, fs) {
      var Bs;
      for (Bs = 0; Bs < fs; Bs++) ss[ds + Bs] = ss[ds - xs + Bs]
    }

    function Gs(ss) {
      this.array = ss, this.pos = 0
    }
    Gs.prototype.readUncompressedLength = function() {
      for (var ss, ds, xs = 0, fs = 0; fs < 32 && this.pos < this.array.length;) {
        if (ss = this.array[this.pos], this.pos += 1, (ds = 127 & ss) << fs >>> fs !== ds) return -1;
        if (xs |= ds << fs, ss < 128) return xs;
        fs += 7
      }
      return -1
    }, Gs.prototype.uncompressToBuffer = function(ss) {
      for (var ds, Gs, Ys, Xs, rs = this.array, Es = rs.length, qs = this.pos, Ns = 0; qs < rs.length;)
        if (ds = rs[qs], qs += 1, 0 === (3 & ds)) {
          if ((Gs = 1 + (ds >>> 2)) > 60) {
            if (qs + 3 >= Es) return !1;
            Ys = Gs - 60, Gs = 1 + ((Gs = rs[qs] + (rs[qs + 1] << 8) + (rs[qs + 2] << 16) + (rs[qs + 3] << 24)) & xs[Ys]), qs += Ys
          }
          if (qs + Gs > Es) return !1;
          fs(rs, qs, ss, Ns, Gs), qs += Gs, Ns += Gs
        } else {
          switch (3 & ds) {
            case 1:
              Gs = 4 + (ds >>> 2 & 7), Xs = rs[qs] + (ds >>> 5 << 8), qs += 1;
              break;
            case 2:
              if (qs + 1 >= Es) return !1;
              Gs = 1 + (ds >>> 2), Xs = rs[qs] + (rs[qs + 1] << 8), qs += 2;
              break;
            case 3:
              if (qs + 3 >= Es) return !1;
              Gs = 1 + (ds >>> 2), Xs = rs[qs] + (rs[qs + 1] << 8) + (rs[qs + 2] << 16) + (rs[qs + 3] << 24), qs += 4
          }
          if (0 === Xs || Xs > Ns) return !1;
          Bs(ss, Ns, Xs, Gs), Ns += Gs
        } return !0
    }, ds.c = Gs
  },
  38859: ss => {
    ss.exports = function(ss, ds, xs, fs) {
      var Bs = self || window;
      try {
        try {
          var Gs;
          try {
            Gs = new Bs.Blob([ss])
          } catch (Es) {
            (Gs = new(Bs.BlobBuilder || Bs.WebKitBlobBuilder || Bs.MozBlobBuilder || Bs.MSBlobBuilder)).append(ss), Gs = Gs.getBlob()
          }
          var Ys = Bs.URL || Bs.webkitURL,
            Xs = Ys.createObjectURL(Gs),
            rs = new Bs[ds](Xs, xs);
          return Ys.revokeObjectURL(Xs), rs
        } catch (Es) {
          return new Bs[ds]("data:application/javascript,".concat(encodeURIComponent(ss)), xs)
        }
      } catch (Es) {
        if (!fs) throw Error("Inline worker is not supported");
        return new Bs[ds](fs, xs)
      }
    }
  },
  43315: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      d: () => Bs,
      f: () => Es,
      j: () => ws,
      m: () => Ys,
      p: () => Ls
    });
    var fs = xs(43321);
    const Bs = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Gs = [-1, 1, 2, 3, 4, 5, 6, 8],
      Ys = ss => {
        if (!ss || ss.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const ds = new fs.c(ss),
          xs = Xs(ds),
          {
            frequencyIndex: Bs,
            sampleRate: Ys
          } = rs(ds),
          Es = ds.readBits(4);
        let qs = null;
        Es >= 1 && Es <= 7 && (qs = Gs[Es]);
        let Ns = xs,
          Ks = !1,
          ws = Ys;
        if (5 === xs || 29 === xs) Ks = 29 === xs, ws = rs(ds).sampleRate, Ns = Xs(ds), 22 === Ns && ds.skipBits(4);
        else
          for (; ds.getBitsLeft() > 15;) {
            const ss = ds.pos;
            if (695 === ds.readBits(11)) {
              5 === Xs(ds) && ds.readBits(1) && (ws = rs(ds).sampleRate, ds.getBitsLeft() > 11 && 1352 === ds.readBits(11) && (Ks = !!ds.readBits(1)));
              break
            }
            ds.pos = ss + 1
          }
        return null !== qs && qs > 1 && (Ks = !1), {
          objectType: xs,
          coreObjectType: Ns,
          frequencyIndex: Bs,
          channelConfiguration: Es,
          outputSampleRate: ws,
          outputNumberOfChannels: Ks && 1 === qs ? 2 : qs
        }
      },
      Xs = ss => {
        const ds = ss.readBits(5);
        return 31 === ds ? 32 + ss.readBits(6) : ds
      },
      rs = ss => {
        const ds = ss.readBits(4);
        return 15 === ds ? {
          frequencyIndex: ds,
          sampleRate: ss.readBits(24)
        } : {
          frequencyIndex: ds,
          sampleRate: ds < Bs.length ? Bs[ds] : null
        }
      },
      Es = ss => {
        const ds = 5 === ss.objectType || 29 === ss.objectType,
          xs = 29 === ss.objectType,
          Bs = ds ? ss.outputSampleRate / 2 : ss.outputSampleRate,
          Ys = xs ? 1 : ss.outputNumberOfChannels,
          Xs = Gs.indexOf(Ys);
        if (-1 === Xs) throw new TypeError(`Unsupported number of channels: ${ss.outputNumberOfChannels}`);
        let rs = 16;
        ss.objectType >= 32 && (rs += 6), 15 === Ks(Bs) && (rs += 24), ds && (rs += 9, 15 === Ks(ss.outputSampleRate) && (rs += 24));
        const Es = Math.ceil(rs / 8),
          ws = new Uint8Array(Es),
          Ls = new fs.c(ws);
        return qs(Ls, ss.objectType), Ns(Ls, Bs), Ls.writeBits(4, Xs), ds && (Ns(Ls, ss.outputSampleRate), qs(Ls, 2)), Ls.writeBits(3, 0), ws
      },
      qs = (ss, ds) => {
        ds < 32 ? ss.writeBits(5, ds) : (ss.writeBits(5, 31), ss.writeBits(6, ds - 32))
      },
      Ns = (ss, ds) => {
        const xs = Ks(ds);
        ss.writeBits(4, xs), 15 === xs && ss.writeBits(24, ds)
      },
      Ks = ss => {
        const ds = Bs.indexOf(ss);
        return -1 === ds ? 15 : ds
      },
      ws = ss => {
        const ds = new Uint8Array(7),
          xs = new fs.c(ds),
          {
            coreObjectType: Bs,
            frequencyIndex: Gs,
            channelConfiguration: Ys
          } = ss,
          Xs = Bs - 1;
        return xs.writeBits(12, 4095), xs.writeBits(1, 0), xs.writeBits(2, 0), xs.writeBits(1, 1), xs.writeBits(2, Xs), xs.writeBits(4, Gs), xs.writeBits(1, 0), xs.writeBits(3, Ys), xs.writeBits(1, 0), xs.writeBits(1, 0), xs.writeBits(1, 0), xs.writeBits(1, 0), xs.skipBits(13), xs.writeBits(11, 2047), xs.writeBits(2, 0), {
          header: ds,
          bitstream: xs
        }
      },
      Ls = (ss, ds) => {
        ss.pos = 30, ss.writeBits(13, ds)
      }
  },
  43321: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    class fs {
      constructor(ss) {
        this.bytes = ss, this.pos = 0
      }
      seekToByte(ss) {
        this.pos = 8 * ss
      }
      readBit() {
        const ss = Math.floor(this.pos / 8),
          ds = this.bytes[ss] ?? 0,
          xs = 7 - (7 & this.pos),
          fs = (ds & 1 << xs) >> xs;
        return this.pos++, fs
      }
      readBits(ss) {
        if (1 === ss) return this.readBit();
        let ds = 0;
        for (let xs = 0; xs < ss; xs++) ds <<= 1, ds |= this.readBit();
        return ds
      }
      writeBits(ss, ds) {
        const xs = this.pos + ss;
        for (let fs = this.pos; fs < xs; fs++) {
          const ss = Math.floor(fs / 8);
          let Bs = this.bytes[ss];
          const Gs = 7 - (7 & fs);
          Bs &= ~(1 << Gs), Bs |= (ds & 1 << xs - fs - 1) >> xs - fs - 1 << Gs, this.bytes[ss] = Bs
        }
        this.pos = xs
      }
      copyBits(ss, ds) {
        let xs = 0;
        for (; xs < ss - 7; xs += 8) this.writeBits(8, ds.readBits(8));
        const fs = ss - xs;
        fs > 0 && this.writeBits(fs, ds.readBits(fs))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const ss = this.pos / 8,
          ds = this.bytes[ss] ?? 0;
        return this.pos += 8, ds
      }
      skipBits(ss) {
        this.pos += ss
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const ss = new fs(this.bytes);
        return ss.pos = this.pos, ss
      }
    }
  },
  43331: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => jj,
      e: () => rs,
      h: () => dj,
      i: () => hs,
      j: () => Es,
      n: () => Qs,
      r: () => Lj,
      s: () => is,
      u: () => Os,
      x: () => Ds,
      A: () => gs,
      D: () => zs,
      F: () => ts,
      I: () => Is,
      G: () => ps,
      J: () => cs,
      M: () => Ls,
      N: () => Ws,
      P: () => os,
      T: () => Ks,
      V: () => ws,
      X: () => sj,
      Y: () => Nj,
      ab: () => fj,
      cb: () => Ms,
      fb: () => ks,
      ib: () => ns,
      kb: () => us,
      lb: () => As
    });
    var fs = xs(43329),
      Bs = xs(43300),
      Gs = xs(43334);
    const Ys = [48e3, 44100, 32e3],
      Xs = [24e3, 22050, 16e3];
    var rs, Es, qs = xs(43321),
      Ns = xs(43339);
    ! function(ss) {
      ss[ss.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", ss[ss.SLICE_DPA = 2] = "SLICE_DPA", ss[ss.SLICE_DPB = 3] = "SLICE_DPB", ss[ss.SLICE_DPC = 4] = "SLICE_DPC", ss[ss.IDR = 5] = "IDR", ss[ss.SEI = 6] = "SEI", ss[ss.SPS = 7] = "SPS", ss[ss.PPS = 8] = "PPS", ss[ss.AUD = 9] = "AUD", ss[ss.SPS_EXT = 13] = "SPS_EXT"
    }(rs || (rs = {})),
    function(ss) {
      ss[ss.RASL_N = 8] = "RASL_N", ss[ss.RASL_R = 9] = "RASL_R", ss[ss.BLA_W_LP = 16] = "BLA_W_LP", ss[ss.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", ss[ss.VPS_NUT = 32] = "VPS_NUT", ss[ss.SPS_NUT = 33] = "SPS_NUT", ss[ss.PPS_NUT = 34] = "PPS_NUT", ss[ss.AUD_NUT = 35] = "AUD_NUT", ss[ss.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", ss[ss.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(Es || (Es = {}));
    const Ks = function*(ss) {
        let ds = 0,
          xs = -1;
        for (; ds < ss.length - 2;) {
          const fs = ss.indexOf(0, ds);
          if (-1 === fs || fs >= ss.length - 2) break;
          ds = fs;
          let Bs = 0;
          ds + 3 < ss.length && 0 === ss[ds + 1] && 0 === ss[ds + 2] && 1 === ss[ds + 3] ? Bs = 4 : 0 === ss[ds + 1] && 1 === ss[ds + 2] && (Bs = 3), 0 !== Bs ? (-1 !== xs && ds > xs && (yield {
            offset: xs,
            length: ds - xs
          }), xs = ds + Bs, ds = xs) : ds++
        } - 1 !== xs && xs < ss.length && (yield {
          offset: xs,
          length: ss.length - xs
        })
      },
      ws = function*(ss, ds) {
        let xs = 0;
        const fs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
        for (; xs + ds <= ss.length;) {
          let ss;
          1 === ds ? ss = fs.getUint8(xs) : 2 === ds ? ss = fs.getUint16(xs, !1) : 3 === ds ? ss = (0, Bs.sb)(fs, xs, !1) : ((0, Bs.P)(4 === ds), ss = fs.getUint32(xs, !1)), xs += ds, yield {
            offset: xs,
            length: ss
          }, xs += ss
        }
      },
      Ls = ss => 31 & ss,
      Vs = ss => {
        const ds = [],
          xs = ss.length;
        for (let fs = 0; fs < xs; fs++) fs + 2 < xs && 0 === ss[fs] && 0 === ss[fs + 1] && 3 === ss[fs + 2] ? (ds.push(0, 0), fs += 2) : ds.push(ss[fs]);
        return new Uint8Array(ds)
      },
      Fs = new Uint8Array([0, 0, 0, 1]),
      is = ss => {
        const ds = ss.reduce(((ss, ds) => ss + Fs.byteLength + ds.byteLength), 0),
          xs = new Uint8Array(ds);
        let fs = 0;
        for (const Bs of ss) xs.set(Fs, fs), fs += Fs.byteLength, xs.set(Bs, fs), fs += Bs.byteLength;
        return xs
      },
      Os = (ss, ds) => {
        const xs = ss.reduce(((ss, xs) => ss + ds + xs.byteLength), 0),
          fs = new Uint8Array(xs);
        let Gs = 0;
        for (const Ys of ss) {
          const ss = new DataView(fs.buffer, fs.byteOffset, fs.byteLength);
          switch (ds) {
            case 1:
              ss.setUint8(Gs, Ys.byteLength);
              break;
            case 2:
              ss.setUint16(Gs, Ys.byteLength, !1);
              break;
            case 3:
              (0, Bs.Tc)(ss, Gs, Ys.byteLength, !1);
              break;
            case 4:
              ss.setUint32(Gs, Ys.byteLength, !1)
          }
          Gs += ds, fs.set(Ys, Gs), Gs += Ys.byteLength
        }
        return fs
      },
      ps = ss => {
        try {
          const ds = [],
            xs = [],
            fs = [];
          for (const Bs of Ks(ss)) {
            const Gs = ss.subarray(Bs.offset, Bs.offset + Bs.length),
              Ys = Ls(Gs[0]);
            Ys === rs.SPS ? ds.push(Gs) : Ys === rs.PPS ? xs.push(Gs) : Ys === rs.SPS_EXT && fs.push(Gs)
          }
          if (0 === ds.length) return null;
          if (0 === xs.length) return null;
          const Gs = ds[0],
            Ys = Rs(Gs);
          (0, Bs.P)(null !== Ys);
          const Xs = 100 === Ys.profileIdc || 110 === Ys.profileIdc || 122 === Ys.profileIdc || 144 === Ys.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: Ys.profileIdc,
            profileCompatibility: Ys.constraintFlags,
            avcLevelIndication: Ys.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: ds,
            pictureParameterSets: xs,
            chromaFormat: Xs ? Ys.chromaFormatIdc : null,
            bitDepthLumaMinus8: Xs ? Ys.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: Xs ? Ys.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: Xs ? fs : null
          }
        } catch (ds) {
          return Gs.e._error("Error building AVC Decoder Configuration Record:", ds), null
        }
      },
      us = ss => {
        const ds = [];
        ds.push(ss.configurationVersion), ds.push(ss.avcProfileIndication), ds.push(ss.profileCompatibility), ds.push(ss.avcLevelIndication), ds.push(252 | 3 & ss.lengthSizeMinusOne), ds.push(224 | 31 & ss.sequenceParameterSets.length);
        for (const xs of ss.sequenceParameterSets) {
          const ss = xs.byteLength;
          ds.push(ss >> 8), ds.push(255 & ss);
          for (let fs = 0; fs < ss; fs++) ds.push(xs[fs])
        }
        ds.push(ss.pictureParameterSets.length);
        for (const xs of ss.pictureParameterSets) {
          const ss = xs.byteLength;
          ds.push(ss >> 8), ds.push(255 & ss);
          for (let fs = 0; fs < ss; fs++) ds.push(xs[fs])
        }
        if ((100 === ss.avcProfileIndication || 110 === ss.avcProfileIndication || 122 === ss.avcProfileIndication || 144 === ss.avcProfileIndication) && null !== ss.chromaFormat) {
          (0, Bs.P)(null !== ss.bitDepthLumaMinus8), (0, Bs.P)(null !== ss.bitDepthChromaMinus8), (0, Bs.P)(null !== ss.sequenceParameterSetExt), ds.push(252 | 3 & ss.chromaFormat), ds.push(248 | 7 & ss.bitDepthLumaMinus8), ds.push(248 | 7 & ss.bitDepthChromaMinus8), ds.push(ss.sequenceParameterSetExt.length);
          for (const xs of ss.sequenceParameterSetExt) {
            const ss = xs.byteLength;
            ds.push(ss >> 8), ds.push(255 & ss);
            for (let fs = 0; fs < ss; fs++) ds.push(xs[fs])
          }
        }
        return new Uint8Array(ds)
      },
      gs = ss => {
        try {
          const ds = (0, Bs.bd)(ss);
          let xs = 0;
          const fs = ds.getUint8(xs++),
            Gs = ds.getUint8(xs++),
            Ys = ds.getUint8(xs++),
            Xs = ds.getUint8(xs++),
            rs = 3 & ds.getUint8(xs++),
            Es = 31 & ds.getUint8(xs++),
            qs = [];
          for (let Bs = 0; Bs < Es; Bs++) {
            const fs = ds.getUint16(xs, !1);
            xs += 2, qs.push(ss.subarray(xs, xs + fs)), xs += fs
          }
          const Ns = ds.getUint8(xs++),
            Ks = [];
          for (let Bs = 0; Bs < Ns; Bs++) {
            const fs = ds.getUint16(xs, !1);
            xs += 2, Ks.push(ss.subarray(xs, xs + fs)), xs += fs
          }
          const ws = {
            configurationVersion: fs,
            avcProfileIndication: Gs,
            profileCompatibility: Ys,
            avcLevelIndication: Xs,
            lengthSizeMinusOne: rs,
            sequenceParameterSets: qs,
            pictureParameterSets: Ks,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Gs || 110 === Gs || 122 === Gs || 144 === Gs) && xs + 4 <= ss.length) {
            const fs = 3 & ds.getUint8(xs++),
              Bs = 7 & ds.getUint8(xs++),
              Gs = 7 & ds.getUint8(xs++),
              Ys = ds.getUint8(xs++);
            ws.chromaFormat = fs, ws.bitDepthLumaMinus8 = Bs, ws.bitDepthChromaMinus8 = Gs;
            const Xs = [];
            for (let rs = 0; rs < Ys; rs++) {
              const fs = ds.getUint16(xs, !1);
              xs += 2, Xs.push(ss.subarray(xs, xs + fs)), xs += fs
            }
            ws.sequenceParameterSetExt = Xs
          }
          return ws
        } catch (ds) {
          return Gs.e._error("Error deserializing AVC Decoder Configuration Record:", ds), null
        }
      },
      es = {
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
      Rs = ss => {
        try {
          const ds = Vs(ss),
            xs = new qs.c(ds);
          xs.skipBits(1), xs.skipBits(2);
          if (7 !== xs.readBits(5)) return null;
          const Gs = xs.readAlignedByte(),
            Ys = xs.readAlignedByte(),
            Xs = xs.readAlignedByte();
          (0, Bs.Ac)(xs);
          let rs = 1,
            Es = 0,
            Ns = 0,
            Ks = 0;
          if (100 === Gs || 110 === Gs || 122 === Gs || 244 === Gs || 44 === Gs || 83 === Gs || 86 === Gs || 118 === Gs || 128 === Gs) {
            rs = (0, Bs.Ac)(xs), 3 === rs && (Ks = xs.readBits(1)), Es = (0, Bs.Ac)(xs), Ns = (0, Bs.Ac)(xs), xs.skipBits(1);
            if (xs.readBits(1))
              for (let ss = 0; ss < (3 !== rs ? 8 : 12); ss++) {
                if (xs.readBits(1)) {
                  const ds = ss < 6 ? 16 : 64;
                  let fs = 8,
                    Gs = 8;
                  for (let ss = 0; ss < ds; ss++) {
                    if (0 !== Gs) {
                      Gs = (fs + (0, Bs.Bc)(xs) + 256) % 256
                    }
                    fs = 0 === Gs ? fs : Gs
                  }
                }
              }
          }(0, Bs.Ac)(xs);
          const ws = (0, Bs.Ac)(xs);
          if (0 === ws)(0, Bs.Ac)(xs);
          else if (1 === ws) {
            xs.skipBits(1), (0, Bs.Bc)(xs), (0, Bs.Bc)(xs);
            const ss = (0, Bs.Ac)(xs);
            for (let ds = 0; ds < ss; ds++)(0, Bs.Bc)(xs)
          }(0, Bs.Ac)(xs), xs.skipBits(1);
          const Ls = (0, Bs.Ac)(xs),
            Fs = (0, Bs.Ac)(xs),
            is = 16 * (Ls + 1),
            Os = 16 * (Fs + 1);
          let ps = is,
            us = Os;
          const gs = xs.readBits(1);
          gs || xs.skipBits(1), xs.skipBits(1);
          if (xs.readBits(1)) {
            const ss = (0, Bs.Ac)(xs),
              ds = (0, Bs.Ac)(xs),
              fs = (0, Bs.Ac)(xs),
              Gs = (0, Bs.Ac)(xs);
            let Ys, Xs;
            if (0 === (0 === Ks ? rs : 0)) Ys = 1, Xs = 2 - gs;
            else {
              Ys = 3 === rs ? 1 : 2, Xs = (1 === rs ? 2 : 1) * (2 - gs)
            }
            ps -= Ys * (ss + ds), us -= Xs * (fs + Gs)
          }
          let Rs = 2,
            bs = 2,
            Ws = 2,
            cs = 0,
            Hs = {
              num: 1,
              den: 1
            },
            vs = null,
            Us = null,
            Ts = null,
            ys = null;
          const Zs = xs.pos;
          if (xs.readBits(1)) {
            if (xs.readBits(1)) {
              const ss = xs.readBits(8);
              if (255 === ss) Hs = {
                num: xs.readBits(16),
                den: xs.readBits(16)
              };
              else {
                const ds = es[ss];
                ds && (Hs = ds)
              }
            }
            xs.readBits(1) && xs.skipBits(1);
            if (xs.readBits(1)) {
              xs.skipBits(3), cs = xs.readBits(1);
              xs.readBits(1) && (Rs = xs.readBits(8), bs = xs.readBits(8), Ws = xs.readBits(8))
            }
            xs.readBits(1) && ((0, Bs.Ac)(xs), (0, Bs.Ac)(xs));
            xs.readBits(1) && (xs.skipBits(32), xs.skipBits(32), xs.skipBits(1));
            const ss = xs.readBits(1);
            ss && Ss(xs);
            const ds = xs.readBits(1);
            ds && Ss(xs), (ss || ds) && xs.skipBits(1), xs.skipBits(1), Ts = xs.pos, ys = xs.readBits(1), ys && (xs.skipBits(1), (0, Bs.Ac)(xs), (0, Bs.Ac)(xs), (0, Bs.Ac)(xs), (0, Bs.Ac)(xs), vs = (0, Bs.Ac)(xs), Us = (0, Bs.Ac)(xs))
          }
          if (null === vs) {
            (0, Bs.P)(null === Us);
            if (44 !== Gs && 86 !== Gs && 100 !== Gs && 110 !== Gs && 122 !== Gs && 244 !== Gs || !(16 & Ys)) {
              const ss = Ls + 1,
                ds = (2 - gs) * (Fs + 1),
                xs = fs.h.find((ss => ss.level >= Xs)) ?? (0, Bs.fc)(fs.h),
                Gs = Math.min(Math.floor(xs.maxDpbMbs / (ss * ds)), 16);
              vs = Gs, Us = Gs
            } else vs = 0, Us = 0
          }
          return (0, Bs.P)(null !== Us), {
            emulationUnpreventedBytes: ds,
            profileIdc: Gs,
            constraintFlags: Ys,
            levelIdc: Xs,
            frameMbsOnlyFlag: gs,
            chromaFormatIdc: rs,
            bitDepthLumaMinus8: Es,
            bitDepthChromaMinus8: Ns,
            codedWidth: is,
            codedHeight: Os,
            displayWidth: ps,
            displayHeight: us,
            pixelAspectRatio: Hs,
            colourPrimaries: Rs,
            matrixCoefficients: Ws,
            transferCharacteristics: bs,
            fullRangeFlag: cs,
            numReorderFrames: vs,
            maxDecFrameBuffering: Us,
            vuiParametersFlagBitOffset: Zs,
            bitstreamRestrictionFlagBitOffset: Ts,
            bitstreamRestrictionFlag: ys
          }
        } catch (ds) {
          return Gs.e._error("Error parsing AVC SPS:", ds), null
        }
      },
      Ss = ss => {
        const ds = (0, Bs.Ac)(ss);
        ss.skipBits(4), ss.skipBits(4);
        for (let xs = 0; xs <= ds; xs++)(0, Bs.Ac)(ss), (0, Bs.Ac)(ss), ss.skipBits(1);
        ss.skipBits(5), ss.skipBits(5), ss.skipBits(5), ss.skipBits(5)
      },
      bs = (ss, ds) => {
        if (ds.description) {
          const xs = 3 & (0, Bs.ed)(ds.description)[21];
          return ws(ss, xs + 1)
        }
        return Ks(ss)
      },
      Ws = ss => ss >> 1 & 63,
      cs = ss => {
        try {
          const ds = [],
            xs = [],
            fs = [],
            Ys = [];
          for (const Bs of Ks(ss)) {
            const Gs = ss.subarray(Bs.offset, Bs.offset + Bs.length),
              Xs = Ws(Gs[0]);
            Xs === Es.VPS_NUT ? ds.push(Gs) : Xs === Es.SPS_NUT ? xs.push(Gs) : Xs === Es.PPS_NUT ? fs.push(Gs) : Xs !== Es.PREFIX_SEI_NUT && Xs !== Es.SUFFIX_SEI_NUT || Ys.push(Gs)
          }
          if (0 === xs.length || 0 === fs.length) return null;
          const Xs = (ss => {
            try {
              const ds = new qs.c(Vs(ss));
              ds.skipBits(16), ds.readBits(4);
              const xs = ds.readBits(3),
                fs = ds.readBits(1),
                {
                  general_profile_space: Gs,
                  general_tier_flag: Ys,
                  general_profile_idc: Xs,
                  general_profile_compatibility_flags: rs,
                  general_constraint_indicator_flags: Es,
                  general_level_idc: Ns
                } = Hs(ds, xs);
              (0, Bs.Ac)(ds);
              const Ks = (0, Bs.Ac)(ds);
              let ws = 0;
              3 === Ks && (ws = ds.readBits(1));
              const Ls = (0, Bs.Ac)(ds),
                Fs = (0, Bs.Ac)(ds);
              let is = Ls,
                Os = Fs;
              if (ds.readBits(1)) {
                const ss = (0, Bs.Ac)(ds),
                  xs = (0, Bs.Ac)(ds),
                  fs = (0, Bs.Ac)(ds),
                  Gs = (0, Bs.Ac)(ds);
                let Ys = 1,
                  Xs = 1;
                const rs = 0 === ws ? Ks : 0;
                1 === rs ? (Ys = 2, Xs = 2) : 2 === rs && (Ys = 2, Xs = 1), is -= (ss + xs) * Ys, Os -= (fs + Gs) * Xs
              }
              const ps = (0, Bs.Ac)(ds),
                us = (0, Bs.Ac)(ds);
              (0, Bs.Ac)(ds);
              const gs = ds.readBits(1);
              let es = 0;
              for (let ss = gs ? 0 : xs; ss <= xs; ss++)(0, Bs.Ac)(ds), es = (0, Bs.Ac)(ds), (0, Bs.Ac)(ds);
              (0, Bs.Ac)(ds), (0, Bs.Ac)(ds), (0, Bs.Ac)(ds), (0, Bs.Ac)(ds), (0, Bs.Ac)(ds), (0, Bs.Ac)(ds), ds.readBits(1) && ds.readBits(1) && vs(ds), ds.skipBits(1), ds.skipBits(1), ds.readBits(1) && (ds.skipBits(4), ds.skipBits(4), (0, Bs.Ac)(ds), (0, Bs.Ac)(ds), ds.skipBits(1));
              const Rs = (0, Bs.Ac)(ds);
              if (Us(ds, Rs), ds.readBits(1)) {
                const ss = (0, Bs.Ac)(ds);
                for (let xs = 0; xs < ss; xs++)(0, Bs.Ac)(ds), ds.skipBits(1)
              }
              ds.skipBits(1), ds.skipBits(1);
              let Ss = 2,
                bs = 2,
                Ws = 2,
                cs = 0,
                Ts = 0,
                Zs = {
                  num: 1,
                  den: 1
                };
              if (ds.readBits(1)) {
                const ss = ys(ds, xs);
                Zs = ss.pixelAspectRatio, Ss = ss.colourPrimaries, bs = ss.transferCharacteristics, Ws = ss.matrixCoefficients, cs = ss.fullRangeFlag, Ts = ss.minSpatialSegmentationIdc
              }
              return {
                displayWidth: is,
                displayHeight: Os,
                pixelAspectRatio: Zs,
                colourPrimaries: Ss,
                transferCharacteristics: bs,
                matrixCoefficients: Ws,
                fullRangeFlag: cs,
                maxDecFrameBuffering: es + 1,
                spsMaxSubLayersMinus1: xs,
                spsTemporalIdNestingFlag: fs,
                generalProfileSpace: Gs,
                generalTierFlag: Ys,
                generalProfileIdc: Xs,
                generalProfileCompatibilityFlags: rs,
                generalConstraintIndicatorFlags: Es,
                generalLevelIdc: Ns,
                chromaFormatIdc: Ks,
                bitDepthLumaMinus8: ps,
                bitDepthChromaMinus8: us,
                minSpatialSegmentationIdc: Ts
              }
            } catch (ds) {
              return Gs.e._error("Error parsing HEVC SPS:", ds), null
            }
          })(xs[0]);
          if (!Xs) return null;
          let rs = 0;
          if (fs.length > 0) {
            const ss = fs[0],
              ds = new qs.c(Vs(ss));
            ds.skipBits(16), (0, Bs.Ac)(ds), (0, Bs.Ac)(ds), ds.skipBits(1), ds.skipBits(1), ds.skipBits(3), ds.skipBits(1), ds.skipBits(1), (0, Bs.Ac)(ds), (0, Bs.Ac)(ds), (0, Bs.Bc)(ds), ds.skipBits(1), ds.skipBits(1), ds.readBits(1) && (0, Bs.Ac)(ds), (0, Bs.Bc)(ds), (0, Bs.Bc)(ds), ds.skipBits(1), ds.skipBits(1), ds.skipBits(1), ds.skipBits(1);
            const xs = ds.readBits(1),
              Gs = ds.readBits(1);
            rs = xs || Gs ? xs && !Gs ? 2 : !xs && Gs ? 3 : 0 : 0
          }
          const Ns = [...ds.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Es.VPS_NUT,
            nalUnits: ds
          }] : [], ...xs.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Es.SPS_NUT,
            nalUnits: xs
          }] : [], ...fs.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Es.PPS_NUT,
            nalUnits: fs
          }] : [], ...Ys.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Ws(Ys[0][0]),
            nalUnits: Ys
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: Xs.generalProfileSpace,
            generalTierFlag: Xs.generalTierFlag,
            generalProfileIdc: Xs.generalProfileIdc,
            generalProfileCompatibilityFlags: Xs.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: Xs.generalConstraintIndicatorFlags,
            generalLevelIdc: Xs.generalLevelIdc,
            minSpatialSegmentationIdc: Xs.minSpatialSegmentationIdc,
            parallelismType: rs,
            chromaFormatIdc: Xs.chromaFormatIdc,
            bitDepthLumaMinus8: Xs.bitDepthLumaMinus8,
            bitDepthChromaMinus8: Xs.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: Xs.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: Xs.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: Ns
          }
        } catch (ds) {
          return Gs.e._error("Error building HEVC Decoder Configuration Record:", ds), null
        }
      },
      Hs = (ss, ds) => {
        const xs = ss.readBits(2),
          fs = ss.readBits(1),
          Bs = ss.readBits(5);
        let Gs = 0;
        for (let qs = 0; qs < 32; qs++) Gs = Gs << 1 | ss.readBits(1);
        const Ys = new Uint8Array(6);
        for (let qs = 0; qs < 6; qs++) Ys[qs] = ss.readBits(8);
        const Xs = ss.readBits(8),
          rs = [],
          Es = [];
        for (let qs = 0; qs < ds; qs++) rs.push(ss.readBits(1)), Es.push(ss.readBits(1));
        if (ds > 0)
          for (let qs = ds; qs < 8; qs++) ss.skipBits(2);
        for (let qs = 0; qs < ds; qs++) rs[qs] && ss.skipBits(88), Es[qs] && ss.skipBits(8);
        return {
          general_profile_space: xs,
          general_tier_flag: fs,
          general_profile_idc: Bs,
          general_profile_compatibility_flags: Gs,
          general_constraint_indicator_flags: Ys,
          general_level_idc: Xs
        }
      },
      vs = ss => {
        for (let ds = 0; ds < 4; ds++)
          for (let xs = 0; xs < (3 === ds ? 2 : 6); xs++) {
            if (ss.readBits(1)) {
              const xs = Math.min(64, 1 << 4 + (ds << 1));
              ds > 1 && (0, Bs.Bc)(ss);
              for (let ds = 0; ds < xs; ds++)(0, Bs.Bc)(ss)
            } else(0, Bs.Ac)(ss)
          }
      },
      Us = (ss, ds) => {
        const xs = [];
        for (let fs = 0; fs < ds; fs++) xs[fs] = Ts(ss, fs, ds, xs)
      },
      Ts = (ss, ds, xs, fs) => {
        let Gs = 0,
          Ys = 0,
          Xs = 0;
        if (0 !== ds && (Ys = ss.readBits(1)), Ys) {
          if (ds === xs) {
            Xs = ds - ((0, Bs.Ac)(ss) + 1)
          } else Xs = ds - 1;
          ss.readBits(1), (0, Bs.Ac)(ss);
          const Ys = fs[Xs] ?? 0;
          for (let ds = 0; ds <= Ys; ds++) {
            ss.readBits(1) || ss.readBits(1)
          }
          Gs = fs[Xs]
        } else {
          const ds = (0, Bs.Ac)(ss),
            xs = (0, Bs.Ac)(ss);
          for (let fs = 0; fs < ds; fs++)(0, Bs.Ac)(ss), ss.readBits(1);
          for (let fs = 0; fs < xs; fs++)(0, Bs.Ac)(ss), ss.readBits(1);
          Gs = ds + xs
        }
        return Gs
      },
      ys = (ss, ds) => {
        let xs = 2,
          fs = 2,
          Gs = 2,
          Ys = 0,
          Xs = 0,
          rs = {
            num: 1,
            den: 1
          };
        if (ss.readBits(1)) {
          const ds = ss.readBits(8);
          if (255 === ds) rs = {
            num: ss.readBits(16),
            den: ss.readBits(16)
          };
          else {
            const ss = es[ds];
            ss && (rs = ss)
          }
        }
        return ss.readBits(1) && ss.readBits(1), ss.readBits(1) && (ss.readBits(3), Ys = ss.readBits(1), ss.readBits(1) && (xs = ss.readBits(8), fs = ss.readBits(8), Gs = ss.readBits(8))), ss.readBits(1) && ((0, Bs.Ac)(ss), (0, Bs.Ac)(ss)), ss.readBits(1), ss.readBits(1), ss.readBits(1), ss.readBits(1) && ((0, Bs.Ac)(ss), (0, Bs.Ac)(ss), (0, Bs.Ac)(ss), (0, Bs.Ac)(ss)), ss.readBits(1) && (ss.readBits(32), ss.readBits(32), ss.readBits(1) && (0, Bs.Ac)(ss), ss.readBits(1) && Zs(ss, !0, ds)), ss.readBits(1) && (ss.readBits(1), ss.readBits(1), ss.readBits(1), Xs = (0, Bs.Ac)(ss), (0, Bs.Ac)(ss), (0, Bs.Ac)(ss), (0, Bs.Ac)(ss), (0, Bs.Ac)(ss)), {
          pixelAspectRatio: rs,
          colourPrimaries: xs,
          transferCharacteristics: fs,
          matrixCoefficients: Gs,
          fullRangeFlag: Ys,
          minSpatialSegmentationIdc: Xs
        }
      },
      Zs = (ss, ds, xs) => {
        let fs = !1,
          Gs = !1,
          Ys = !1;
        ds && (fs = 1 === ss.readBits(1), Gs = 1 === ss.readBits(1), (fs || Gs) && (Ys = 1 === ss.readBits(1), Ys && (ss.readBits(8), ss.readBits(5), ss.readBits(1), ss.readBits(5)), ss.readBits(4), ss.readBits(4), Ys && ss.readBits(4), ss.readBits(5), ss.readBits(5), ss.readBits(5)));
        for (let Xs = 0; Xs <= xs; Xs++) {
          let ds = !0;
          1 === ss.readBits(1) || (ds = 1 === ss.readBits(1));
          let xs = !1;
          ds ? (0, Bs.Ac)(ss) : xs = 1 === ss.readBits(1);
          let Xs = 1;
          if (!xs) {
            Xs = (0, Bs.Ac)(ss) + 1
          }
          fs && Cs(ss, Xs, Ys), Gs && Cs(ss, Xs, Ys)
        }
      },
      Cs = (ss, ds, xs) => {
        for (let fs = 0; fs < ds; fs++)(0, Bs.Ac)(ss), (0, Bs.Ac)(ss), xs && ((0, Bs.Ac)(ss), (0, Bs.Ac)(ss)), ss.readBits(1)
      },
      As = ss => {
        const ds = [];
        ds.push(ss.configurationVersion), ds.push((3 & ss.generalProfileSpace) << 6 | (1 & ss.generalTierFlag) << 5 | 31 & ss.generalProfileIdc), ds.push(ss.generalProfileCompatibilityFlags >>> 24 & 255), ds.push(ss.generalProfileCompatibilityFlags >>> 16 & 255), ds.push(ss.generalProfileCompatibilityFlags >>> 8 & 255), ds.push(255 & ss.generalProfileCompatibilityFlags), ds.push(...ss.generalConstraintIndicatorFlags), ds.push(255 & ss.generalLevelIdc), ds.push(240 | ss.minSpatialSegmentationIdc >> 8 & 15), ds.push(255 & ss.minSpatialSegmentationIdc), ds.push(252 | 3 & ss.parallelismType), ds.push(252 | 3 & ss.chromaFormatIdc), ds.push(248 | 7 & ss.bitDepthLumaMinus8), ds.push(248 | 7 & ss.bitDepthChromaMinus8), ds.push(ss.avgFrameRate >> 8 & 255), ds.push(255 & ss.avgFrameRate), ds.push((3 & ss.constantFrameRate) << 6 | (7 & ss.numTemporalLayers) << 3 | (1 & ss.temporalIdNested) << 2 | 3 & ss.lengthSizeMinusOne), ds.push(255 & ss.arrays.length);
        for (const xs of ss.arrays) {
          ds.push((1 & xs.arrayCompleteness) << 7 | 63 & xs.nalUnitType), ds.push(xs.nalUnits.length >> 8 & 255), ds.push(255 & xs.nalUnits.length);
          for (const ss of xs.nalUnits) {
            ds.push(ss.length >> 8 & 255), ds.push(255 & ss.length);
            for (let xs = 0; xs < ss.length; xs++) ds.push(ss[xs])
          }
        }
        return new Uint8Array(ds)
      },
      zs = ss => {
        try {
          const ds = (0, Bs.bd)(ss);
          let xs = 0;
          const fs = ds.getUint8(xs++),
            Gs = ds.getUint8(xs++),
            Ys = Gs >> 6 & 3,
            Xs = Gs >> 5 & 1,
            rs = 31 & Gs,
            Es = ds.getUint32(xs, !1);
          xs += 4;
          const qs = ss.subarray(xs, xs + 6);
          xs += 6;
          const Ns = ds.getUint8(xs++),
            Ks = (15 & ds.getUint8(xs++)) << 8 | ds.getUint8(xs++),
            ws = 3 & ds.getUint8(xs++),
            Ls = 3 & ds.getUint8(xs++),
            Vs = 7 & ds.getUint8(xs++),
            Fs = 7 & ds.getUint8(xs++),
            is = ds.getUint16(xs, !1);
          xs += 2;
          const Os = ds.getUint8(xs++),
            ps = Os >> 6 & 3,
            us = Os >> 3 & 7,
            gs = Os >> 2 & 1,
            es = 3 & Os,
            Rs = ds.getUint8(xs++),
            Ss = [];
          for (let Bs = 0; Bs < Rs; Bs++) {
            const fs = ds.getUint8(xs++),
              Bs = fs >> 7 & 1,
              Gs = 63 & fs,
              Ys = ds.getUint16(xs, !1);
            xs += 2;
            const Xs = [];
            for (let rs = 0; rs < Ys; rs++) {
              const fs = ds.getUint16(xs, !1);
              xs += 2, Xs.push(ss.subarray(xs, xs + fs)), xs += fs
            }
            Ss.push({
              arrayCompleteness: Bs,
              nalUnitType: Gs,
              nalUnits: Xs
            })
          }
          return {
            configurationVersion: fs,
            generalProfileSpace: Ys,
            generalTierFlag: Xs,
            generalProfileIdc: rs,
            generalProfileCompatibilityFlags: Es,
            generalConstraintIndicatorFlags: qs,
            generalLevelIdc: Ns,
            minSpatialSegmentationIdc: Ks,
            parallelismType: ws,
            chromaFormatIdc: Ls,
            bitDepthLumaMinus8: Vs,
            bitDepthChromaMinus8: Fs,
            avgFrameRate: is,
            constantFrameRate: ps,
            numTemporalLayers: us,
            temporalIdNested: gs,
            lengthSizeMinusOne: es,
            arrays: Ss
          }
        } catch (ds) {
          return Gs.e._error("Error deserializing HEVC Decoder Configuration Record:", ds), null
        }
      };
    var as;
    ! function(ss) {
      ss[ss.audAllowed = 0] = "audAllowed", ss[ss.beforeFirstVcl = 1] = "beforeFirstVcl", ss[ss.afterFirstVcl = 2] = "afterFirstVcl", ss[ss.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ss[ss.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(as || (as = {}));
    const ls = {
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
      os = ss => {
        const ds = new qs.c(ss);
        if (2 !== ds.readBits(2)) return null;
        const xs = ds.readBits(1),
          Gs = (ds.readBits(1) << 1) + xs;
        3 === Gs && ds.skipBits(1);
        if (1 === ds.readBits(1)) return null;
        if (0 !== ds.readBits(1)) return null;
        ds.skipBits(2);
        if (4817730 !== ds.readBits(24)) return null;
        let Ys = 8;
        if (Gs >= 2) {
          Ys = ds.readBits(1) ? 12 : 10
        }
        const Xs = ds.readBits(3);
        let rs = 0,
          Es = 0;
        if (7 !== Xs) {
          if (Es = ds.readBits(1), 1 === Gs || 3 === Gs) {
            const ss = ds.readBits(1),
              xs = ds.readBits(1);
            rs = ss || xs ? ss && !xs ? 2 : 1 : 3, ds.skipBits(1)
          } else rs = 1
        } else rs = 3, Es = 1;
        const Ns = (ds.readBits(16) + 1) * (ds.readBits(16) + 1);
        let Ks = (0, Bs.fc)(fs.w).level;
        for (const Bs of fs.w)
          if (Ns <= Bs.maxPictureSize) {
            Ks = Bs.level;
            break
          } const ws = ls[Xs];
        return {
          profile: Gs,
          level: Ks,
          bitDepth: Ys,
          chromaSubsampling: rs,
          videoFullRangeFlag: Es,
          colourPrimaries: ws?.colourPrimaries ?? 2,
          transferCharacteristics: ws?.transferCharacteristics ?? 2,
          matrixCoefficients: ws?.matrixCoefficients ?? 2
        }
      },
      ms = function*(ss) {
        const ds = new qs.c(ss),
          xs = () => {
            let ss = 0;
            for (let xs = 0; xs < 8; xs++) {
              const fs = ds.readAlignedByte();
              if (ss += (127 & fs) * 2 ** (7 * xs), !(128 & fs)) break;
              if (7 === xs && 128 & fs) return null
            }
            return ss > 2 ** 32 - 1 ? null : ss
          };
        for (; ds.getBitsLeft() >= 8;) {
          ds.skipBits(1);
          const fs = ds.readBits(4),
            Gs = ds.readBits(1),
            Ys = ds.readBits(1);
          let Xs;
          if (ds.skipBits(1), Gs && ds.skipBits(8), Ys) {
            const ss = xs();
            if (null === ss) return;
            Xs = ss
          } else Xs = Math.floor(ds.getBitsLeft() / 8);
          (0, Bs.P)(ds.pos % 8 === 0), yield {
            type: fs,
            data: ss.subarray(ds.pos / 8, ds.pos / 8 + Xs)
          }, ds.skipBits(8 * Xs)
        }
      },
      Is = ss => {
        for (const {
            type: ds,
            data: xs
          }
          of ms(ss)) {
          if (1 !== ds) continue;
          const ss = new qs.c(xs),
            fs = ss.readBits(3),
            Bs = (ss.readBits(1), ss.readBits(1));
          let Gs = 0,
            Ys = 0,
            Xs = 0;
          if (Bs) Gs = ss.readBits(5);
          else {
            let ds = 0;
            if (ss.readBits(1)) {
              ss.skipBits(32), ss.skipBits(32);
              if (ss.readBits(1)) {
                let ds = 0;
                for (; ds < 32 && !ss.readBits(1);) ds++;
                ds < 32 && ss.skipBits(ds)
              }
              ds = ss.readBits(1), ds && (Xs = ss.readBits(5), ss.skipBits(32), ss.skipBits(5), ss.skipBits(5))
            }
            const xs = ss.readBits(1),
              fs = ss.readBits(5);
            for (let Bs = 0; Bs <= fs; Bs++) {
              ss.skipBits(12);
              const fs = ss.readBits(5);
              if (0 === Bs && (Gs = fs), fs > 7) {
                const ds = ss.readBits(1);
                0 === Bs && (Ys = ds)
              }
              if (ds) {
                if (ss.readBits(1)) {
                  const ds = Xs + 1;
                  ss.skipBits(ds), ss.skipBits(ds), ss.skipBits(1)
                }
              }
              if (xs) {
                ss.readBits(1) && ss.skipBits(4)
              }
            }
          }
          const rs = ss.readBits(4),
            Es = ss.readBits(4),
            Ns = rs + 1;
          ss.skipBits(Ns);
          const Ks = Es + 1;
          ss.skipBits(Ks);
          let ws = 0;
          if (ws = Bs ? 0 : ss.readBits(1), ws && (ss.skipBits(4), ss.skipBits(3)), ss.skipBits(1), ss.skipBits(1), ss.skipBits(1), !Bs) {
            ss.skipBits(1), ss.skipBits(1), ss.skipBits(1), ss.skipBits(1);
            const ds = ss.readBits(1);
            ds && (ss.skipBits(1), ss.skipBits(1));
            let xs = 0;
            if (xs = ss.readBits(1) ? 2 : ss.readBits(1), xs > 0) {
              ss.readBits(1) || ss.skipBits(1)
            }
            ds && ss.skipBits(3)
          }
          ss.skipBits(1), ss.skipBits(1), ss.skipBits(1);
          const Ls = ss.readBits(1);
          let Vs = 8;
          if (2 === fs && Ls) {
            Vs = ss.readBits(1) ? 12 : 10
          } else fs <= 2 && (Vs = Ls ? 10 : 8);
          let Fs = 0;
          1 !== fs && (Fs = ss.readBits(1));
          let is = 2,
            Os = 2,
            ps = 2;
          ss.readBits(1) && (is = ss.readBits(8), Os = ss.readBits(8), ps = ss.readBits(8));
          let us = 0,
            gs = 1,
            es = 1,
            Rs = 0;
          return Fs ? us = ss.readBits(1) : 1 === is && 13 === Os && 0 === ps ? (us = 1, gs = 0, es = 0) : (us = ss.readBits(1), 0 === fs ? (gs = 1, es = 1) : 1 === fs ? (gs = 0, es = 0) : 12 === Vs ? (gs = ss.readBits(1), es = gs ? ss.readBits(1) : 0) : (gs = 1, es = 0), gs && es && (Rs = ss.readBits(2))), {
            profile: fs,
            level: Gs,
            tier: Ys,
            bitDepth: Vs,
            monochrome: Fs,
            chromaSubsamplingX: gs,
            chromaSubsamplingY: es,
            chromaSamplePosition: Rs,
            videoFullRangeFlag: us,
            colourPrimaries: is,
            transferCharacteristics: Os,
            matrixCoefficients: ps
          }
        }
        return null
      },
      Qs = ss => 2 !== ss.colourPrimaries || 2 !== ss.transferCharacteristics || 2 !== ss.matrixCoefficients,
      ks = ss => {
        const ds = (0, Bs.bd)(ss),
          xs = ds.getUint8(9),
          fs = ds.getUint16(10, !0),
          Gs = ds.getUint32(12, !0),
          Ys = ds.getInt16(16, !0),
          Xs = ds.getUint8(18);
        let rs = null;
        return Xs && (rs = ss.subarray(19, 21 + xs)), {
          outputChannelCount: xs,
          preSkip: fs,
          inputSampleRate: Gs,
          outputGain: Ys,
          channelMappingFamily: Xs,
          channelMappingTable: rs
        }
      },
      Ps = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      ns = ss => {
        const ds = ss[0] >> 3,
          xs = 3 & ss[0];
        let fs;
        return fs = 0 === xs ? 1 : 1 === xs || 2 === xs ? 2 : 63 & ss[1], {
          durationInSamples: Ps[ds] * fs
        }
      },
      Ms = ss => {
        if (ss.length < 7) throw new Error("Setup header is too short.");
        if (5 !== ss[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...ss.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const ds = ss.length,
          xs = new Uint8Array(ds);
        for (let qs = 0; qs < ds; qs++) xs[qs] = ss[ds - 1 - qs];
        const fs = new qs.c(xs);
        let Bs = 0;
        for (; fs.getBitsLeft() > 97;)
          if (1 === fs.readBits(1)) {
            Bs = fs.pos;
            break
          } if (0 === Bs) throw new Error("Invalid Setup header: framing bit not found.");
        let Gs = 0,
          Ys = !1,
          Xs = 0;
        for (; fs.getBitsLeft() >= 97;) {
          const ss = fs.pos,
            ds = fs.readBits(8),
            xs = fs.readBits(16),
            Bs = fs.readBits(16);
          if (ds > 63 || 0 !== xs || 0 !== Bs) {
            fs.pos = ss;
            break
          }
          if (fs.skipBits(1), Gs++, Gs > 64) break;
          fs.clone().readBits(6) + 1 === Gs && (Ys = !0, Xs = Gs)
        }
        if (!Ys) throw new Error("Invalid Setup header: mode header not found.");
        if (Xs > 63) throw new Error(`Unsupported mode count: ${Xs}.`);
        const rs = Xs;
        fs.pos = 0, fs.skipBits(Bs);
        const Es = Array(rs).fill(0);
        for (let qs = rs - 1; qs >= 0; qs--) fs.skipBits(40), Es[qs] = fs.readBits(1);
        return {
          modeBlockflags: Es
        }
      },
      ts = (ss, ds, xs) => {
        switch (ss) {
          case "avc":
            for (const ss of ((ss, ds) => {
                if (ds.description) {
                  const xs = 3 & (0, Bs.ed)(ds.description)[4];
                  return ws(ss, xs + 1)
                }
                return Ks(ss)
              })(xs, ds)) {
              const ds = xs[ss.offset],
                fs = Ls(ds);
              if (fs >= rs.NON_IDR_SLICE && fs <= rs.SLICE_DPC) return "delta";
              if (fs === rs.IDR) return "key";
              if (fs === rs.SEI && !(0, Bs.Ab)()) {
                const ds = xs.subarray(ss.offset, ss.offset + ss.length),
                  fs = Vs(ds);
                let Gs = 1;
                do {
                  let ss = 0;
                  for (;;) {
                    const ds = fs[Gs++];
                    if (void 0 === ds) break;
                    if (ss += ds, ds < 255) break
                  }
                  let ds = 0;
                  for (;;) {
                    const ss = fs[Gs++];
                    if (void 0 === ss) break;
                    if (ds += ss, ss < 255) break
                  }
                  if (ss === 6) {
                    const ss = new qs.c(fs);
                    ss.pos = 8 * Gs;
                    const ds = (0, Bs.Ac)(ss),
                      xs = ss.readBits(1);
                    if (0 === ds && 1 === xs) return "key"
                  }
                  Gs += ds
                } while (Gs < fs.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const ss of bs(xs, ds)) {
              const ds = Ws(xs[ss.offset]);
              if (ds < Es.BLA_W_LP) return "delta";
              if (ds <= Es.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & xs[0]) ? "key" : "delta";
          case "vp9": {
            const ss = new qs.c(xs);
            if (2 !== ss.readBits(2)) return null;
            const ds = ss.readBits(1);
            3 === (ss.readBits(1) << 1) + ds && ss.skipBits(1);
            if (ss.readBits(1)) return null;
            return 0 === ss.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let ss = !1;
            for (const {
                type: ds,
                data: fs
              }
              of ms(xs))
              if (1 === ds) {
                const ds = new qs.c(fs);
                ds.skipBits(4), ss = !!ds.readBits(1)
              } else if (3 === ds || 6 === ds || 7 === ds) {
              if (ss) return "key";
              const ds = new qs.c(fs);
              if (ds.readBits(1)) return null;
              return 0 === ds.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, Bs.M)(ss), (0, Bs.P)(!1)
        }
      };
    var hs;
    ! function(ss) {
      ss[ss.STREAMINFO = 0] = "STREAMINFO", ss[ss.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", ss[ss.PICTURE = 6] = "PICTURE"
    }(hs || (hs = {}));
    const Ds = (ss, ds, xs) => {
        const fs = [ss],
          Gs = Bs.Xc.encode(Ns.d);
        let Ys = new Uint8Array(4 + Gs.length),
          Xs = new DataView(Ys.buffer);
        Xs.setUint32(0, Gs.length, !0), Ys.set(Gs, 4), fs.push(Ys);
        const rs = [],
          Es = (ss, ds) => {
            const xs = `${ss}=${ds}`,
              Gs = Bs.Xc.encode(xs);
            Ys = new Uint8Array(4 + Gs.length), Xs = new DataView(Ys.buffer), Xs.setUint32(0, Gs.length, !0), Ys.set(Gs, 4), fs.push(Ys), rs.push(ss)
          };
        for (const {
            key: Ns,
            value: Vs
          }
          of(0, Bs.bc)(ds)) switch (Ns) {
          case "title":
            Es("TITLE", Vs);
            break;
          case "description":
            Es("DESCRIPTION", Vs);
            break;
          case "artist":
            Es("ARTIST", Vs);
            break;
          case "album":
            Es("ALBUM", Vs);
            break;
          case "albumArtist":
            Es("ALBUMARTIST", Vs);
            break;
          case "genre":
            Es("GENRE", Vs);
            break;
          case "date":
            Es("DATE", Vs.toISOString().slice(0, 10));
            break;
          case "comment":
            Es("COMMENT", Vs);
            break;
          case "lyrics":
            Es("LYRICS", Vs);
            break;
          case "trackNumber":
            Es("TRACKNUMBER", Vs.toString());
            break;
          case "tracksTotal":
            Es("TRACKTOTAL", Vs.toString());
            break;
          case "discNumber":
            Es("DISCNUMBER", Vs.toString());
            break;
          case "discsTotal":
            Es("DISCTOTAL", Vs.toString());
            break;
          case "beatsPerMinute":
            Es("BPM", Vs.toString());
            break;
          case "images":
            if (!xs) break;
            for (const ss of Vs) {
              const ds = "coverFront" === ss.kind ? 3 : "coverBack" === ss.kind ? 4 : 0,
                xs = new Uint8Array(ss.mimeType.length);
              for (let Bs = 0; Bs < ss.mimeType.length; Bs++) xs[Bs] = ss.mimeType.charCodeAt(Bs);
              const fs = Bs.Xc.encode(ss.description ?? ""),
                Gs = new Uint8Array(8 + xs.length + 4 + fs.length + 16 + 4 + ss.data.length),
                Ys = (0, Bs.bd)(Gs);
              Ys.setUint32(0, ds, !1), Ys.setUint32(4, xs.length, !1), Gs.set(xs, 8), Ys.setUint32(8 + xs.length, fs.length, !1), Gs.set(fs, 12 + xs.length), Ys.setUint32(28 + xs.length + fs.length, ss.data.length, !1), Gs.set(ss.data, 32 + xs.length + fs.length);
              Es("METADATA_BLOCK_PICTURE", (0, Bs.T)(Gs))
            }
            break;
          case "raw":
            break;
          default:
            (0, Bs.M)(Ns)
        }
        if (ds.raw)
          for (const Bs in ds.raw) {
            const ss = ds.raw[Bs] ?? ds.raw[Bs.toLowerCase()];
            if ("vendor" !== Bs && null != ss && !rs.includes(Bs))
              if ("string" === typeof ss) Es(Bs, ss);
              else if (Array.isArray(ss)) {
              if (ss.every((ss => "string" === typeof ss)))
                for (const ds of ss) Es(Bs, ds)
            }
          }
        const qs = new Uint8Array(4);
        (0, Bs.bd)(qs).setUint32(0, rs.length, !0), fs.splice(2, 0, qs);
        const Ks = fs.reduce(((ss, ds) => ss + ds.length), 0),
          ws = new Uint8Array(Ks);
        let Ls = 0;
        for (const Bs of fs) ws.set(Bs, Ls), Ls += Bs.length;
        return ws
      },
      sj = ss => {
        if (ss.length < 7) return null;
        if (11 !== ss[0] || 119 !== ss[1]) return null;
        const ds = new qs.c(ss);
        ds.skipBits(16), ds.skipBits(16);
        const xs = ds.readBits(2);
        if (3 === xs) return null;
        const fs = ds.readBits(6),
          Bs = ds.readBits(5);
        if (Bs > 8) return null;
        const Gs = ds.readBits(3),
          Ys = ds.readBits(3);
        0 !== (1 & Ys) && 1 !== Ys && ds.skipBits(2), 0 !== (4 & Ys) && ds.skipBits(2), 2 === Ys && ds.skipBits(2);
        return {
          fscod: xs,
          bsid: Bs,
          bsmod: Gs,
          acmod: Ys,
          lfeon: ds.readBits(1),
          bitRateCode: Math.floor(fs / 2)
        }
      },
      jj = new Uint8Array([5, 4, 65, 67, 45, 51]),
      dj = new Uint8Array([5, 4, 69, 65, 67, 51]),
      xj = [1, 2, 3, 6],
      fj = ss => {
        if (ss.length < 6) return null;
        if (11 !== ss[0] || 119 !== ss[1]) return null;
        const ds = new qs.c(ss);
        ds.skipBits(16);
        const xs = ds.readBits(2);
        if (ds.skipBits(3), 0 !== xs && 2 !== xs) return null;
        const fs = ds.readBits(11),
          Bs = ds.readBits(2);
        let Gs, rs = 0;
        3 === Bs ? (rs = ds.readBits(2), Gs = 3) : Gs = ds.readBits(2);
        const Es = ds.readBits(3),
          Ns = ds.readBits(1),
          Ks = ds.readBits(5);
        if (Ks < 11 || Ks > 16) return null;
        const ws = xj[Gs];
        let Ls;
        Ls = Bs < 3 ? Ys[Bs] / 1e3 : Xs[rs] / 1e3;
        return {
          dataRate: Math.round((fs + 1) * Ls / (16 * ws)),
          substreams: [{
            fscod: Bs,
            fscod2: rs,
            bsid: Ks,
            bsmod: 0,
            acmod: Es,
            lfeon: Ns,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      Jj = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      Bj = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      Gj = [16, 16, 20, 20, 0, 24, 24, 0],
      Yj = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      Xj = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      rj = [32e3, 44100, 48e3, 0],
      Ej = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      qj = [512, 1024, 2048, 4096],
      Nj = ss => {
        const ds = Kj(ss),
          xs = (0, Bs.bd)(ss);
        let fs = ds ? 4 * Math.ceil(ds.frameSize / 4) : 0,
          Gs = null;
        for (; fs + 4 <= ss.length && 1683496997 === xs.getUint32(fs);) {
          const ds = wj(ss.subarray(fs));
          if (!ds) break;
          Gs ??= ds, fs += ds.frameSize
        }
        if (ds) return {
          frameSize: Gs ? fs : ds.frameSize,
          sampleRate: ds.sampleRate,
          numberOfChannels: ds.numberOfChannels,
          sampleCount: ds.sampleCount,
          channelLayout: ds.channelLayout,
          pcmResolution: ds.pcmResolution,
          bitRate: ds.bitRate,
          core: ds,
          hasExtensions: null !== Gs
        };
        if (!Gs?.asset) return null;
        const {
          asset: Ys
        } = Gs;
        return {
          frameSize: fs,
          sampleRate: Ys.sampleRate,
          numberOfChannels: Ys.numberOfChannels,
          sampleCount: Ys.sampleCount,
          channelLayout: Ys.channelLayout,
          pcmResolution: Ys.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      Kj = ss => {
        if (ss.length < 18) return null;
        if (127 !== ss[0] || 254 !== ss[1] || 128 !== ss[2] || 1 !== ss[3]) return null;
        const ds = new qs.c(ss);
        if (ds.skipBits(32), ds.skipBits(1), 31 !== ds.readBits(5)) return null;
        const xs = ds.readBits(1),
          fs = ds.readBits(7) + 1;
        if (fs % 8 !== 0) return null;
        const Bs = ds.readBits(14) + 1;
        if (Bs < 96) return null;
        const Gs = ds.readBits(6);
        if (Gs >= Yj.length) return null;
        const Ys = Jj[ds.readBits(4)];
        if (0 === Ys) return null;
        const Xs = Bj[ds.readBits(5)];
        if (0 !== ds.readBits(1)) return null;
        ds.skipBits(4), ds.skipBits(5);
        const rs = ds.readBits(2);
        if (3 === rs) return null;
        ds.skipBits(1), xs && ds.skipBits(16), ds.skipBits(7);
        const Es = Gj[ds.readBits(3)];
        if (0 === Es) return null;
        const Ns = 0 !== rs;
        return {
          frameSize: Bs,
          sampleRate: Ys,
          numberOfChannels: Yj[Gs] + (Ns ? 1 : 0),
          sampleCount: 32 * fs,
          channelLayout: Xj[Gs] | (Ns ? 8 : 0),
          amode: Gs,
          lfePresent: Ns,
          bitRate: Xs,
          pcmResolution: Es
        }
      },
      wj = ss => {
        if (ss.length < 10) return null;
        if (100 !== ss[0] || 88 !== ss[1] || 32 !== ss[2] || 37 !== ss[3]) return null;
        const ds = new qs.c(ss);
        ds.skipBits(32), ds.skipBits(8);
        const xs = ds.readBits(2),
          fs = ds.readBits(1),
          Gs = 8 + 4 * fs,
          Ys = 16 + 4 * fs;
        ds.skipBits(Gs);
        const Xs = ds.readBits(Ys) + 1,
          rs = {
            frameSize: Xs,
            asset: null
          };
        if (!ds.readBits(1)) return rs;
        const Es = rj[ds.readBits(2)],
          Ns = 512 * (ds.readBits(3) + 1);
        ds.readBits(1) && ds.skipBits(36);
        const Ks = ds.readBits(3) + 1,
          ws = ds.readBits(3) + 1,
          Ls = [];
        for (let Bs = 0; Bs < Ks; Bs++) Ls.push(ds.readBits(xs + 1));
        for (const qs of Ls) ds.skipBits(8 * (0, Bs.uc)(qs));
        if (ds.readBits(1)) {
          ds.skipBits(2);
          const ss = ds.readBits(2) + 1 << 2,
            xs = ds.readBits(2) + 1;
          ds.skipBits(xs * ss)
        }
        for (let Bs = 0; Bs < ws; Bs++) ds.skipBits(Ys);
        ds.skipBits(9), ds.skipBits(3), ds.readBits(1) && ds.skipBits(4), ds.readBits(1) && ds.skipBits(24), ds.readBits(1) && ds.skipBits(8 * (ds.readBits(10) + 1));
        const Vs = ds.readBits(5) + 1,
          Fs = Ej[ds.readBits(4)],
          is = ds.readBits(8) + 1;
        let Os = 0;
        if (ds.readBits(1) && (is > 2 && ds.skipBits(1), is > 6 && ds.skipBits(1), ds.readBits(1))) {
          const ss = ds.readBits(2) + 1 << 2;
          Os = ds.readBits(ss)
        }
        return 0 === Es || ds.getBitsLeft() < 0 ? rs : {
          frameSize: Xs,
          asset: {
            sampleRate: Fs,
            numberOfChannels: is,
            sampleCount: Math.round(Ns * Fs / Es),
            channelLayout: Os,
            pcmResolution: Vs
          }
        }
      },
      Lj = ss => {
        const ds = new Uint8Array(20),
          xs = (0, Bs.bd)(ds);
        xs.setUint32(0, ss.sampleRate), xs.setUint32(4, ss.bitRate), xs.setUint32(8, ss.bitRate), ds[12] = ss.pcmResolution;
        const fs = ss.core && !ss.hasExtensions ? 1 : 0,
          Gs = new qs.c(ds);
        return Gs.seekToByte(13), Gs.writeBits(2, Math.max(qj.indexOf(ss.sampleCount), 0)), Gs.writeBits(5, fs), Gs.writeBits(1, ss.core?.lfePresent ? 1 : 0), Gs.writeBits(6, ss.core?.amode ?? 0), Gs.writeBits(14, ss.core ? ss.core.frameSize - 1 : 0), Gs.writeBits(1, 0), Gs.writeBits(3, 0), Gs.writeBits(16, ss.channelLayout), Gs.writeBits(1, 0), Gs.writeBits(1, 0), Gs.writeBits(1, 0), Gs.writeBits(5, 0), ds
      }
  },
  43329: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => Rs,
      E: () => ps,
      H: () => es,
      I: () => gs,
      J: () => us,
      L: () => vs,
      M: () => Hs,
      P: () => cs,
      Q: () => Ws,
      R: () => as,
      V: () => ls,
      X: () => As,
      e: () => rs,
      h: () => qs,
      i: () => Xs,
      j: () => Ss,
      n: () => Ys,
      p: () => Es,
      s: () => Gs,
      w: () => Ks
    });
    var fs = xs(43331),
      Bs = xs(43300);
    const Gs = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      Ys = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      Xs = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      rs = [...Xs, ...Ys],
      Es = ["webvtt"],
      qs = [{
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
      Ns = [{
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
      Ks = [{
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
      ws = [{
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
      Ls = ".01.01.01.01.00",
      Vs = ".0.110.01.01.01.0",
      Fs = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      is = ["dtsc", "dtsh", "dtsl", "dtse"],
      Os = [{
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
      ps = (ss, ds, xs, fs, Gs) => {
        if ("avc" === ss) {
          const ss = 100,
            Gs = Math.ceil(ds / 16) * Math.ceil(xs / 16),
            Ys = qs.find((ss => Gs <= ss.maxMacroblocks && fs <= ss.maxBitrate)) ?? (0, Bs.fc)(qs),
            Xs = Ys ? Ys.level : 0;
          return `avc1.${ss.toString(16).padStart(2,"0")}${"00"}${Xs.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === ss) {
          const ss = "",
            Gs = 1,
            Ys = "6",
            Xs = ds * xs,
            rs = Ns.find((ss => Xs <= ss.maxPictureSize && fs <= ss.maxBitrate)) ?? (0, Bs.fc)(Ns),
            Es = "B0";
          return `hev1.${ss}${Gs}.${Ys}.${rs.tier}${rs.level}.${Es}`
        }
        if ("vp8" === ss) return "vp8";
        if ("vp9" === ss) {
          const ss = ds * xs,
            Gs = "08";
          return `vp09.${"00"}.${(Ks.find((ds=>ss<=ds.maxPictureSize&&fs<=ds.maxBitrate))??(0,Bs.fc)(Ks)).level.toString().padStart(2,"0")}.${Gs}`
        }
        if ("av1" === ss) {
          const ss = 0,
            Gs = ds * xs,
            Ys = ws.find((ss => Gs <= ss.maxPictureSize && fs <= ss.maxBitrate)) ?? (0, Bs.fc)(ws),
            Xs = "08";
          return `av01.${ss}.${Ys.level.toString().padStart(2,"0")}${Ys.tier}.${Xs}`
        }
        if ("prores" === ss) {
          const ss = 2073600,
            Bs = Math.pow(ds * xs / ss, .95),
            Ys = Os.filter((ss => ss.alpha === Gs));
          let Xs = Ys[0].fourCc,
            rs = 1 / 0;
          for (const {
              fourCc: ds,
              bitrate: xs
            }
            of Ys) {
            const ss = Math.abs(xs * Bs - fs);
            ss < rs && (rs = ss, Xs = ds)
          }
          return Xs
        }
        throw (0, Bs.M)(ss), new TypeError(`Unhandled codec '${String(ss)}'.`)
      },
      us = ss => {
        const ds = ss.split(".");
        return [1, 1, Number(ds[1]), 2, 1, Number(ds[2]), 3, 1, Number(ds[3]), 4, 1, ds[4] ? Number(ds[4]) : 1]
      },
      gs = ss => {
        const ds = ss.split("."),
          xs = Number(ds[1]),
          fs = ds[2],
          Bs = (xs << 5) + Number(fs.slice(0, -1)),
          Gs = "H" === fs.slice(-1) ? 1 : 0,
          Ys = Number(ds[3]);
        return [129, Bs, (Gs << 7) + ((8 === Ys ? 0 : 1) << 6) + ((12 === Ys ? 1 : 0) << 5) + ((ds[4] ? Number(ds[4]) : 0) << 4) + ((ds[5] ? Number(ds[5][0]) : 1) << 3) + ((ds[5] ? Number(ds[5][1]) : 1) << 2) + (ds[5] ? Number(ds[5][2]) : 0), 0]
      },
      es = ss => {
        const {
          codec: ds,
          codecDescription: xs,
          colorSpace: Gs,
          avcCodecInfo: Ys,
          hevcCodecInfo: Xs,
          vp9CodecInfo: rs,
          av1CodecInfo: Es,
          proresFormat: qs
        } = ss;
        if ("avc" === ds) {
          if ((0, Bs.P)(null !== ss.avcType), Ys) {
            const ds = new Uint8Array([Ys.avcProfileIndication, Ys.profileCompatibility, Ys.avcLevelIndication]);
            return `avc${ss.avcType}.${(0,Bs.V)(ds)}`
          }
          if (!xs || xs.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${ss.avcType}.${(0,Bs.V)(xs.subarray(1,4))}`
        }
        if ("hevc" === ds) {
          let ss, ds, fs, Gs, Ys, rs;
          if (Xs) ss = Xs.generalProfileSpace, ds = Xs.generalProfileIdc, fs = (0, Bs.Cc)(Xs.generalProfileCompatibilityFlags), Gs = Xs.generalTierFlag, Ys = Xs.generalLevelIdc, rs = [...Xs.generalConstraintIndicatorFlags];
          else {
            if (!xs || xs.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const Xs = (0, Bs.bd)(xs),
              Es = Xs.getUint8(1);
            ss = Es >> 6 & 3, ds = 31 & Es, fs = (0, Bs.Cc)(Xs.getUint32(2)), Gs = Es >> 5 & 1, Ys = Xs.getUint8(12), rs = [];
            for (let ss = 0; ss < 6; ss++) rs.push(Xs.getUint8(6 + ss))
          }
          let Es = "hev1.";
          for (Es += ["", "A", "B", "C"][ss] + ds, Es += ".", Es += fs.toString(16).toUpperCase(), Es += ".", Es += 0 === Gs ? "L" : "H", Es += Ys; rs.length > 0 && 0 === rs[rs.length - 1];) rs.pop();
          return rs.length > 0 && (Es += ".", Es += rs.map((ss => ss.toString(16).toUpperCase())).join(".")), Es
        }
        if ("vp8" === ds) return "vp8";
        if ("vp9" === ds) {
          if (!rs) {
            const ds = ss.width * ss.height;
            let xs = (0, Bs.fc)(Ks).level;
            for (const ss of Ks)
              if (ds <= ss.maxPictureSize) {
                xs = ss.level;
                break
              } return `vp09.00.${xs.toString().padStart(2,"0")}.08`
          }
          let ds = `vp09.${rs.profile.toString().padStart(2,"0")}.${rs.level.toString().padStart(2,"0")}.${rs.bitDepth.toString().padStart(2,"0")}.${rs.chromaSubsampling.toString().padStart(2,"0")}`;
          return ds += `.${rs.colourPrimaries.toString().padStart(2,"0")}.${rs.transferCharacteristics.toString().padStart(2,"0")}.${rs.matrixCoefficients.toString().padStart(2,"0")}.${rs.videoFullRangeFlag.toString().padStart(2,"0")}`, ds.endsWith(Ls) && (ds = ds.slice(0, -15)), ds
        }
        if ("av1" === ds) {
          if (!Es) {
            const ds = ss.width * ss.height;
            let xs = (0, Bs.fc)(Ks).level;
            for (const ss of Ks)
              if (ds <= ss.maxPictureSize) {
                xs = ss.level;
                break
              } return `av01.0.${xs.toString().padStart(2,"0")}M.08`
          }
          const ds = Es.profile,
            xs = Es.level.toString().padStart(2, "0"),
            Ys = Es.tier ? "H" : "M",
            Xs = Es.bitDepth.toString().padStart(2, "0"),
            rs = Es.monochrome ? "1" : "0",
            qs = 100 * Es.chromaSubsamplingX + 10 * Es.chromaSubsamplingY + 1 * (Es.chromaSubsamplingX && Es.chromaSubsamplingY ? Es.chromaSamplePosition : 0);
          let Ns, ws, Ls, Fs;
          (0, fs.n)(Es) ? (Ns = Es.colourPrimaries, ws = Es.transferCharacteristics, Ls = Es.matrixCoefficients, Fs = Es.videoFullRangeFlag) : (Ns = Gs?.primaries ? Bs.h[Gs.primaries] : 1, ws = Gs?.transfer ? Bs.A[Gs.transfer] : 1, Ls = Gs?.matrix ? Bs.p[Gs.matrix] : 1, Fs = Gs?.fullRange ? 1 : 0);
          let is = `av01.${ds}.${xs}${Ys}.${Xs}`;
          return is += `.${rs}.${qs.toString().padStart(3,"0")}`, is += `.${Ns.toString().padStart(2,"0")}`, is += `.${ws.toString().padStart(2,"0")}`, is += `.${Ls.toString().padStart(2,"0")}`, is += `.${Fs}`, is.endsWith(Vs) && (is = is.slice(0, -17)), is
        }
        if ("prores" === ds) return qs ?? "apch";
        throw null !== ds && (0, Bs.M)(ds), new TypeError(`Unhandled codec '${ds}'.`)
      },
      Rs = (ss, ds, xs) => {
        if ("aac" === ss) return ds >= 2 && xs <= 24e3 ? "mp4a.40.29" : xs <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === ss) return "mp3";
        if ("opus" === ss) return "opus";
        if ("vorbis" === ss) return "vorbis";
        if ("flac" === ss) return "flac";
        if ("ac3" === ss) return "ac-3";
        if ("eac3" === ss) return "ec-3";
        if ("dts" === ss) return "dtsc";
        if (Ys.includes(ss)) return ss;
        throw new TypeError(`Unhandled codec '${ss}'.`)
      },
      Ss = 48e3,
      bs = /^pcm-([usf])(\d+)(be)?$/,
      Ws = ss => {
        if ((0, Bs.P)(Ys.includes(ss)), "ulaw" === ss) return {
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
        const ds = bs.exec(ss);
        let xs;
        (0, Bs.P)(ds), xs = "u" === ds[1] ? "unsigned" : "s" === ds[1] ? "signed" : "float";
        return {
          dataType: xs,
          sampleSize: Number(ds[2]) / 8,
          littleEndian: "be" !== ds[3],
          silentValue: "pcm-u8" === ss ? 128 : 0
        }
      },
      cs = ss => ss.startsWith("avc1") || ss.startsWith("avc3") ? "avc" : ss.startsWith("hev1") || ss.startsWith("hvc1") ? "hevc" : "vp8" === ss ? "vp8" : ss.startsWith("vp09") ? "vp9" : ss.startsWith("av01") ? "av1" : Fs.includes(ss) ? "prores" : "mp3" === ss || "mp4a.69" === ss || "mp4a.6B" === ss || "mp4a.6b" === ss || "mp4a.40.34" === ss ? "mp3" : ss.startsWith("mp4a.40.") || "mp4a.67" === ss ? "aac" : "opus" === ss || "Opus" === ss ? "opus" : "vorbis" === ss ? "vorbis" : "flac" === ss ? "flac" : "ac-3" === ss || "ac3" === ss ? "ac3" : "ec-3" === ss || "eac3" === ss ? "eac3" : is.includes(ss) ? "dts" : "ulaw" === ss ? "ulaw" : "alaw" === ss ? "alaw" : bs.test(ss) ? ss : "webvtt" === ss ? "webvtt" : null,
      Hs = ss => "avc" === ss ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === ss ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      vs = ss => "aac" === ss ? {
        aac: {
          format: "aac"
        }
      } : "opus" === ss ? {
        opus: {
          format: "opus"
        }
      } : {},
      Us = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Fs],
      Ts = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      ys = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      Zs = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Cs = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      As = (ss, ds) => {
        if (!ss) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof ss) throw new TypeError("Video chunk metadata must be an object.");
        if (!ss.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ss.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ss.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Us.some((ds => ss.decoderConfig.codec.startsWith(ds)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ss.decoderConfig.codedWidth) || ss.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(ss.decoderConfig.codedHeight) || ss.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== ss.decoderConfig.displayAspectWidth && (!Number.isInteger(ss.decoderConfig.displayAspectWidth) || ss.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== ss.decoderConfig.displayAspectHeight && (!Number.isInteger(ss.decoderConfig.displayAspectHeight) || ss.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== ss.decoderConfig.displayAspectWidth !== (void 0 !== ss.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== ss.decoderConfig.description && !(0, Bs.zb)(ss.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== ss.decoderConfig.colorSpace) {
          const {
            colorSpace: ds
          } = ss.decoderConfig;
          if ("object" !== typeof ds) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const xs = Object.keys(Bs.h);
          if (null != ds.primaries && !xs.includes(ds.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${xs.join(", ")}.`);
          const fs = Object.keys(Bs.A);
          if (null != ds.transfer && !fs.includes(ds.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${fs.join(", ")}.`);
          const Gs = Object.keys(Bs.p);
          if (null != ds.matrix && !Gs.includes(ds.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Gs.join(", ")}.`);
          if (null != ds.fullRange && "boolean" !== typeof ds.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (ss.decoderConfig.codec.startsWith("avc1") || ss.decoderConfig.codec.startsWith("avc3")) {
          if (!Ts.test(ss.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (ss.decoderConfig.codec.startsWith("hev1") || ss.decoderConfig.codec.startsWith("hvc1")) {
          if (!ys.test(ss.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (ss.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== ss.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (ss.decoderConfig.codec.startsWith("vp09")) {
          if (!Zs.test(ss.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (ss.decoderConfig.codec.startsWith("av01")) {
          if (!Cs.test(ss.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Fs.some((ds => ss.decoderConfig.codec.startsWith(ds))) && !Fs.some((ds => ss.decoderConfig.codec === ds))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Fs.join(", ")}.`);
        if (null !== ds && cs(ss.decoderConfig.codec) !== ds) throw new TypeError(`Video chunk metadata decoder configuration codec string '${ss.decoderConfig.codec}' does not fit to the track codec '${ds}'.`)
      },
      zs = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      as = (ss, ds) => {
        if (!ss) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof ss) throw new TypeError("Audio chunk metadata must be an object.");
        if (!ss.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ss.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ss.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!zs.some((ds => ss.decoderConfig.codec.startsWith(ds)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ss.decoderConfig.sampleRate) || ss.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(ss.decoderConfig.numberOfChannels) || ss.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== ss.decoderConfig.description && !(0, Bs.zb)(ss.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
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
          const ds = 42;
          if (!ss.decoderConfig.description || ss.decoderConfig.description.byteLength < ds) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (ss.decoderConfig.codec.startsWith("ac-3") || ss.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== ss.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (ss.decoderConfig.codec.startsWith("ec-3") || ss.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== ss.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (ss.decoderConfig.codec.startsWith("dts")) {
          if (!is.includes(ss.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${is.join(", ")}.`)
        } else if ((ss.decoderConfig.codec.startsWith("pcm") || ss.decoderConfig.codec.startsWith("ulaw") || ss.decoderConfig.codec.startsWith("alaw")) && !Ys.includes(ss.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Ys.join(", ")}).`);
        if (null !== ds && cs(ss.decoderConfig.codec) !== ds) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${ss.decoderConfig.codec}' does not fit to the track codec '${ds}'.`)
      },
      ls = ss => {
        if (!ss) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof ss) throw new TypeError("Subtitle metadata must be an object.");
        if (!ss.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof ss.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof ss.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43382: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ks,
      f: () => Ns,
      i: () => is,
      l: () => rs,
      n: () => Os,
      q: () => Es,
      r: () => Ys
    });
    var fs = xs(43329),
      Bs = xs(43300),
      Gs = xs(43387);
    new Map, new Map;
    const Ys = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("Encoding config must be an object.");
        if (!fs.s.includes(ss.codec)) throw new TypeError(`Invalid video codec '${ss.codec}'. Must be one of: ${fs.s.join(", ")}.`);
        const ds = ss.bitrate;
        if (void 0 === ss.quality && void 0 === ds) throw new TypeError("config.quality must be provided.");
        if (void 0 !== ss.quality && void 0 !== ds) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ss.quality && !(ss.quality instanceof Ks)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== ds && !(ds instanceof Ks) && (!Number.isInteger(ds) || ds <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
          if (void 0 !== ss.transform.crop && (0, Gs.k)(ss.transform.crop, "config.transform."), void 0 !== ss.transform.process && "function" !== typeof ss.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== ss.transform.frameRate && (!Number.isFinite(ss.transform.frameRate) || ss.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== ss.transform.force && "boolean" !== typeof ss.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== ss.onEncodedPacket && "function" !== typeof ss.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ss.onEncoderConfig && "function" !== typeof ss.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ss.onEncodedSample && "function" !== typeof ss.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Xs(ss.codec, ss)
      },
      Xs = (ss, ds) => {
        if (!ds || "object" !== typeof ds) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== ds.alpha && !["discard", "keep"].includes(ds.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const xs = ds.bitrateMode;
        if (void 0 !== xs && !["constant", "variable"].includes(xs)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== ds.latencyMode && !["quality", "realtime"].includes(ds.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== ds.fullCodecString && "string" !== typeof ds.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== ds.fullCodecString && (0, fs.P)(ds.fullCodecString) !== ss) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ss}).`);
        if (void 0 !== ds.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(ds.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== ds.scalabilityMode && "string" !== typeof ds.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== ds.contentHint && "string" !== typeof ds.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      rs = ss => {
        const ds = ss.bitrateMode,
          xs = ss.quality._toVideoRateControl(ss.codec, ss.width, ss.height, ds),
          Gs = (ds, xs, Bs) => ({
            codec: ss.fullCodecString ?? (0, fs.E)(ss.codec, ss.width, ss.height, Bs, "keep" === ss.alpha),
            width: ss.width,
            height: ss.height,
            displayWidth: ss.squarePixelWidth,
            displayHeight: ss.squarePixelHeight,
            bitrate: ds,
            bitrateMode: xs,
            alpha: ss.alpha ?? "discard",
            framerate: ss.framerate,
            latencyMode: ss.latencyMode,
            hardwareAcceleration: ss.hardwareAcceleration,
            scalabilityMode: ss.scalabilityMode,
            contentHint: ss.contentHint,
            ...(0, fs.M)(ss.codec)
          }),
          Ys = [];
        return null !== xs.quantizer && Ys.push({
          config: Gs(void 0, "quantizer", xs.bitrate),
          quantizer: xs.quantizer
        }), "quantizer" !== xs.bitrateMode && Ys.push({
          config: Gs(xs.bitrate, xs.bitrateMode, xs.bitrate),
          quantizer: null
        }), (0, Bs.P)(Ys.length > 0), Ys
      },
      Es = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("Encoding config must be an object.");
        if (!fs.e.includes(ss.codec)) throw new TypeError(`Invalid audio codec '${ss.codec}'. Must be one of: ${fs.e.join(", ")}.`);
        const ds = ss.bitrate;
        if (void 0 === ss.quality && void 0 === ds && !fs.n.includes(ss.codec) && "flac" !== ss.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== ss.quality && void 0 !== ds) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ss.quality && !(ss.quality instanceof Ks)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== ds && !(ds instanceof Ks) && (!Number.isInteger(ds) || ds <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
        qs(ss.codec, ss)
      },
      qs = (ss, ds) => {
        if (!ds || "object" !== typeof ds) throw new TypeError("Encoding options must be an object.");
        const xs = ds.bitrateMode;
        if (void 0 !== xs && !["constant", "variable"].includes(xs)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== ds.fullCodecString && "string" !== typeof ds.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== ds.fullCodecString && (0, fs.P)(ds.fullCodecString) !== ss) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ss}).`)
      },
      Ns = ss => {
        const ds = ss.bitrateMode;
        return {
          codec: ss.fullCodecString ?? (0, fs.A)(ss.codec, ss.numberOfChannels, ss.sampleRate),
          numberOfChannels: ss.numberOfChannels,
          sampleRate: ss.sampleRate,
          bitrate: ss.quality?._toAudioBitrate(ss.codec),
          bitrateMode: ss.quality?._bitrateMode ?? ds,
          ...(0, fs.L)(ss.codec)
        }
      };
    class Ks {
      constructor(ss) {
        if ("number" !== typeof ss && "string" !== typeof ss || (ss = {
            quality: ss
          }), !ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.bitrateMode && !["constant", "variable"].includes(ss.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in ss) {
          if ("string" === typeof ss.quality ? !(ss.quality in ws) : "number" !== typeof ss.quality || Number.isNaN(ss.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== ss.preferBitrate && "boolean" !== typeof ss.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in ss || "quantizer" in ss) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof ss.quality ? ws[ss.quality] : ss.quality, this._preferBitrate = ss.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== ss.bitrate && (!Number.isInteger(ss.bitrate) || ss.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== ss.quantizer && (!Number.isInteger(ss.quantizer) || ss.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === ss.bitrate && void 0 === ss.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in ss) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = ss.bitrate, this._quantizer = ss.quantizer
        }
        this._bitrateMode = ss.bitrateMode
      }
      _toVideoRateControl(ss, ds, xs, fs) {
        const Gs = Ls[ss];
        let Ys, Xs = null,
          rs = this._bitrateMode ?? fs ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Gs)
            if (this._quantizer < Gs.min || this._quantizer > Gs.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${ss}'; must be between ${Gs.min} and ${Gs.max}.`)
            } else Xs = this._quantizer, void 0 === this._bitrate && (rs = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${ss}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Gs && !this._preferBitrate && ((0, Bs.P)(void 0 !== this._quality), Xs = (0, Bs.Z)(Math.round((0, Bs.jc)(Gs.worst, Gs.best, this._quality)), Gs.min, Gs.max));
        if (void 0 !== this._bitrate) Ys = this._bitrate;
        else {
          let fs = this._quality;
          void 0 === fs && ((0, Bs.P)(null !== Xs && Gs), fs = (0, Bs.Z)((Xs - Gs.worst) / (Gs.best - Gs.worst), 0, 1)), Ys = Fs(ss, ds, xs, Vs(fs))
        }
        return {
          quantizer: Xs,
          bitrate: Ys,
          bitrateMode: rs
        }
      }
      _toVideoBitrate(ss, ds, xs) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, Bs.P)(void 0 !== this._quality), Fs(ss, ds, xs, Vs(this._quality)))
      }
      _toAudioBitrate(ss) {
        if (fs.n.includes(ss) || "flac" === ss) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const ds = Vs(this._quality),
          xs = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [ss];
        if (!xs) throw new Error(`Unhandled codec: ${ss}`);
        let Bs = xs * ds;
        if ("aac" === ss) {
          Bs = [96e3, 128e3, 16e4, 192e3].reduce(((ss, ds) => Math.abs(ds - Bs) < Math.abs(ss - Bs) ? ds : ss))
        } else if ("opus" === ss || "vorbis" === ss) Bs = Math.max(6e3, Bs);
        else if ("mp3" === ss) {
          Bs = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((ss, ds) => Math.abs(ds - Bs) < Math.abs(ss - Bs) ? ds : ss))
        }
        return 1e3 * Math.round(Bs / 1e3)
      }
    }
    const ws = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Ls = {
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
      Vs = ss => .3 * Math.exp(2.5538 * ss),
      Fs = (ss, ds, xs, fs) => {
        const Bs = ds * xs,
          Gs = 3e6,
          Ys = Gs * Math.pow(Bs / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [ss] * fs;
        return 1e3 * Math.ceil(Ys / 1e3)
      },
      is = (ss, ds) => "avc" === ss ? {
        avc: {
          quantizer: ds
        }
      } : "hevc" === ss ? {
        hevc: {
          quantizer: ds
        }
      } : "vp9" === ss ? {
        vp9: {
          quantizer: ds
        }
      } : "av1" === ss ? {
        av1: {
          quantizer: ds
        }
      } : void(0, Bs.P)(!1),
      Os = (ss, ds) => void 0 !== ss ? ss : void 0 !== ds ? ds instanceof Ks ? ds : new Ks({
        bitrate: ds
      }) : void 0
  },
  43334: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs, Bs = xs(43300);
    ! function(ss) {
      ss[ss.Silent = 0] = "Silent", ss[ss.Errors = 1] = "Errors", ss[ss.Warnings = 2] = "Warnings", ss[ss.Info = 3] = "Info"
    }(fs || (fs = {}));
    class Gs {
      constructor() {}
      static get level() {
        return Gs._level
      }
      static set level(ss) {
        if (ss !== fs.Silent && ss !== fs.Errors && ss !== fs.Warnings && ss !== fs.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Gs._level = ss
      }
      static get _emitter() {
        return Gs._emitterInstance ??= new Bs.l
      }
      static on(ss, ds, xs) {
        return Gs._emitter.on(ss, ds, xs)
      }
      static _error() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        Gs._emitter._emit("error", ds), Gs._level >= fs.Errors && console.error(...ds)
      }
      static _warn() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        Gs._emitter._emit("warn", ds), Gs._level >= fs.Warnings && console.warn(...ds)
      }
      static _info() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        Gs._emitter._emit("info", ds), Gs._level >= fs.Info && console.info(...ds)
      }
    }
    Gs._level = fs.Info, Gs._emitterInstance = null
  },
  43390: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es,
      g: () => qs,
      j: () => rs,
      l: () => Ns,
      n: () => Ys
    });
    xs(43315);
    var fs = xs(43329);
    xs(43300), xs(43347);
    var Bs = xs(43373);
    xs(43387), xs(43382);
    xs(43331), xs(43334), "function" === typeof SuppressedError && SuppressedError;
    class Gs {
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
    class Ys extends Gs {
      constructor(ss) {
        if (super(), !fs.s.includes(ss)) throw new TypeError(`Invalid video codec '${ss}'. Must be one of: ${fs.s.join(", ")}.`);
        this._codec = ss
      }
    }
    const Xs = (ss, ds) => {
      if (ss.metadata.hasOnlyKeyPackets && "key" !== ds.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class rs extends Ys {
      constructor(ss) {
        super(ss)
      }
      add(ss, ds) {
        if (!(ss instanceof Bs.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (ss.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== ds && (!ds || "object" !== typeof ds)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), Xs(this._connectedTrack, ss), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, ss, ds)
      }
    }
    class Es extends Gs {
      constructor(ss) {
        if (super(), !fs.e.includes(ss)) throw new TypeError(`Invalid audio codec '${ss}'. Must be one of: ${fs.e.join(", ")}.`);
        this._codec = ss
      }
    }
    class qs extends Es {
      constructor(ss) {
        super(ss)
      }
      add(ss, ds) {
        if (!(ss instanceof Bs.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (ss.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== ds && (!ds || "object" !== typeof ds)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, ss, ds)
      }
    }
    class Ns extends Gs {
      constructor(ss) {
        if (super(), !fs.p.includes(ss)) throw new TypeError(`Invalid subtitle codec '${ss}'. Must be one of: ${fs.p.join(", ")}.`);
        this._codec = ss
      }
    }
  },
  43303: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      e: () => rs,
      i: () => Bs,
      j: () => Xs,
      l: () => Ys,
      n: () => Es
    });
    var fs = xs(43300);
    class Bs {
      constructor(ss, ds) {
        if (this.data = ss, this.mimeType = ds, !(ss instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof ds) throw new TypeError("mimeType must be a string.")
      }
    }
    class Gs {
      constructor(ss, ds, xs, fs) {
        if (this.data = ss, this.mimeType = ds, this.name = xs, this.description = fs, !(ss instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== ds && "string" !== typeof ds) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== xs && "string" !== typeof xs) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== fs && "string" !== typeof fs) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const Ys = ss => {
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
          for (const ds of ss.images) {
            if (!ds || "object" !== typeof ds) throw new TypeError("Each image in tags.images must be an object.");
            if (!(ds.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof ds.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(ds.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== ss.comment && "string" !== typeof ss.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== ss.raw) {
          if (!ss.raw || "object" !== typeof ss.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const ds of Object.values(ss.raw))
            if (null !== ds && "string" !== typeof ds && (!Array.isArray(ds) || !ds.every((ss => "string" === typeof ss))) && !(ds instanceof Uint8Array) && !(ds instanceof Bs) && !(ds instanceof Gs) && !(0, fs.Pb)(ds)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      Xs = ss => void 0 === ss.title && void 0 === ss.description && void 0 === ss.artist && void 0 === ss.album && void 0 === ss.albumArtist && void 0 === ss.trackNumber && void 0 === ss.tracksTotal && void 0 === ss.discNumber && void 0 === ss.discsTotal && void 0 === ss.genre && void 0 === ss.beatsPerMinute && void 0 === ss.date && void 0 === ss.lyrics && (!ss.images || 0 === ss.images.length) && void 0 === ss.comment && (void 0 === ss.raw || 0 === Object.keys(ss.raw).length),
      rs = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      Es = ss => {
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
  43300: (ss, ds, xs) => {
    function fs(ss) {
      if (!ss) throw new Error("Assertion failed.")
    }
    xs.d(ds, {
      $: () => aj,
      $c: () => oj,
      A: () => Us,
      Ab: () => Kj,
      Ac: () => ps,
      Bc: () => us,
      Cc: () => zs,
      D: () => bs,
      Db: () => Lj,
      Dc: () => Ns,
      E: () => hs,
      Ec: () => sj,
      Fb: () => qj,
      Gb: () => Jj,
      Gc: () => Ds,
      H: () => Wj,
      Hb: () => Hs,
      Kc: () => ws,
      L: () => bj,
      Lb: () => Os,
      M: () => ms,
      Mc: () => zj,
      Nb: () => Rj,
      P: () => fs,
      Pb: () => Ij,
      Pc: () => ks,
      S: () => as,
      Sb: () => Fj,
      Sc: () => Ps,
      T: () => uj,
      Tc: () => Qs,
      Uc: () => cj,
      V: () => As,
      Vc: () => Ws,
      Wb: () => is,
      X: () => rs,
      Xc: () => cs,
      Z: () => ns,
      Zb: () => rj,
      _b: () => Sj,
      bc: () => Oj,
      bd: () => Rs,
      cb: () => ij,
      e: () => Cs,
      ed: () => es,
      fb: () => ys,
      fc: () => Fs,
      gb: () => Vs,
      h: () => vs,
      i: () => Yj,
      ib: () => Gj,
      id: () => gj,
      jc: () => Ms,
      kc: () => wj,
      kd: () => Hj,
      l: () => mj,
      lb: () => Es,
      lc: () => ts,
      md: () => lj,
      nd: () => gs,
      o: () => Xs,
      p: () => Ts,
      pb: () => os,
      pc: () => Ls,
      qc: () => Ys,
      rb: () => jj,
      s: () => Gs,
      sb: () => Is,
      tc: () => ej,
      ub: () => dj,
      uc: () => xj,
      w: () => Bj,
      xb: () => pj,
      yc: () => ls,
      zb: () => Zs
    });
    const Bs = Math.PI / 180,
      Gs = 180 / Math.PI,
      Ys = ss => {
        const ds = (ss % 360 + 360) % 360;
        if (0 === ds || 90 === ds || 180 === ds || 270 === ds) return ds;
        throw new Error(`Invalid rotation ${ss}.`)
      },
      Xs = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      rs = (ss, ds, xs) => {
        const [fs, Bs, , Gs, Ys] = ss, Xs = Math.abs(fs) * ds + Math.abs(Gs) * xs, rs = Math.abs(Bs) * ds + Math.abs(Ys) * xs;
        return Ls(Ls(Ks(-ds / 2, -xs / 2), ss), Ks(Xs / 2, rs / 2))
      },
      Es = ss => {
        const [ds, xs] = ss, fs = Math.atan2(xs, qs(ss) ? -ds : ds);
        return Ys(Ds(fs * Gs, 90))
      },
      qs = ss => {
        const [ds, xs, , fs, Bs] = ss;
        return ds * Bs - xs * fs < 0
      },
      Ns = ss => {
        const ds = ss * Bs,
          xs = Math.round(Math.cos(ds)),
          fs = Math.round(Math.sin(ds));
        return [xs, fs, 0, -fs, xs, 0, 0, 0, 1]
      },
      Ks = (ss, ds) => [1, 0, 0, 0, 1, 0, ss, ds, 1],
      ws = (ss, ds) => [ss, 0, 0, 0, ds, 0, 0, 0, 1],
      Ls = (ss, ds) => {
        const xs = new Array(9);
        for (let fs = 0; fs < 3; fs++)
          for (let Bs = 0; Bs < 3; Bs++) xs[3 * fs + Bs] = ss[3 * fs] * ds[Bs] + ss[3 * fs + 1] * ds[3 + Bs] + ss[3 * fs + 2] * ds[6 + Bs];
        return xs
      },
      Vs = (ss, ds, xs, fs) => ({
        rotation: Ys(ss + (ds ? -xs : xs)),
        flip: ds !== fs
      }),
      Fs = ss => ss && ss[ss.length - 1],
      is = ss => ss >= 0 && ss < 2 ** 32,
      Os = ss => ss >= -(2 ** 31) && ss < 2 ** 31,
      ps = ss => {
        let ds = 0;
        for (; 0 === ss.readBits(1) && ds < 32;) ds++;
        if (ds >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << ds) - 1 + ss.readBits(ds)
      },
      us = ss => {
        const ds = ps(ss);
        return 0 === (1 & ds) ? -(ds >> 1) : ds + 1 >> 1
      },
      gs = (ss, ds, xs, fs) => {
        for (let Bs = ds; Bs < xs; Bs++) {
          const ds = Math.floor(Bs / 8);
          let Gs = ss[ds];
          const Ys = 7 - (7 & Bs);
          Gs &= ~(1 << Ys), Gs |= (fs & 1 << xs - Bs - 1) >> xs - Bs - 1 << Ys, ss[ds] = Gs
        }
      },
      es = ss => ss.constructor === Uint8Array ? ss : ArrayBuffer.isView(ss) ? new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength) : new Uint8Array(ss),
      Rs = ss => ss.constructor === DataView ? ss : ArrayBuffer.isView(ss) ? new DataView(ss.buffer, ss.byteOffset, ss.byteLength) : new DataView(ss),
      Ss = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const ds = new Uint8Array(3 * ss.length);
          let xs = 0;
          for (let fs = 0; fs < ss.length; fs++) {
            let Bs = ss.charCodeAt(fs);
            if (Bs < 128) ds[xs++] = Bs;
            else if (Bs < 2048) ds[xs++] = 192 | Bs >> 6, ds[xs++] = 128 | 63 & Bs;
            else if (Bs < 55296 || Bs > 57343) ds[xs++] = 224 | Bs >> 12, ds[xs++] = 128 | Bs >> 6 & 63, ds[xs++] = 128 | 63 & Bs;
            else {
              const Gs = fs + 1 < ss.length ? ss.charCodeAt(fs + 1) : 0;
              Bs < 56320 && Gs >= 56320 && Gs <= 57343 ? (Bs = 65536 + (Bs - 55296 << 10) + (Gs - 56320), fs++, ds[xs++] = 240 | Bs >> 18, ds[xs++] = 128 | Bs >> 12 & 63, ds[xs++] = 128 | Bs >> 6 & 63, ds[xs++] = 128 | 63 & Bs) : (ds[xs++] = 239, ds[xs++] = 191, ds[xs++] = 189)
            }
          }
          return ds.slice(0, xs)
        }
      },
      bs = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const ds = ss.trim().toLowerCase();
          if ("utf-8" === ds || "utf8" === ds || "unicode-1-1-utf-8" === ds) this.encoding = "utf-8";
          else if ("utf-16le" === ds || "utf-16" === ds) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== ds) throw new RangeError(`The encoding label provided ('${ss}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(ss) {
          const ds = ss ? es(ss) : new Uint8Array(0),
            xs = [];
          if ("utf-8" === this.encoding) {
            let ss = ds.length >= 3 && 239 === ds[0] && 187 === ds[1] && 191 === ds[2] ? 3 : 0;
            for (; ss < ds.length;) {
              const fs = ds[ss];
              if (fs < 128) {
                xs.push(fs), ss++;
                continue
              }
              let Bs, Gs;
              if (fs >= 194 && fs < 224) Bs = 1, Gs = 31 & fs;
              else if (fs >= 224 && fs < 240) Bs = 2, Gs = 15 & fs;
              else {
                if (!(fs >= 240 && fs < 245)) {
                  xs.push(65533), ss++;
                  continue
                }
                Bs = 3, Gs = 7 & fs
              }
              let Ys = 224 === fs ? 160 : 240 === fs ? 144 : 128,
                Xs = 237 === fs ? 159 : 244 === fs ? 143 : 191,
                rs = 1;
              for (; rs <= Bs; rs++) {
                const xs = ss + rs < ds.length ? ds[ss + rs] : 0;
                if (xs < Ys || xs > Xs) break;
                Gs = Gs << 6 | 63 & xs, Ys = 128, Xs = 191
              }
              ss += rs, rs <= Bs ? xs.push(65533) : Gs >= 65536 ? (Gs -= 65536, xs.push(55296 | Gs >> 10, 56320 | 1023 & Gs)) : xs.push(Gs)
            }
          } else {
            const ss = "utf-16le" === this.encoding,
              fs = ss ? 255 : 254,
              Bs = ss ? 254 : 255;
            let Gs = ds.length >= 2 && ds[0] === fs && ds[1] === Bs ? 2 : 0;
            for (; Gs + 1 < ds.length;) {
              const fs = ss ? ds[Gs] | ds[Gs + 1] << 8 : ds[Gs] << 8 | ds[Gs + 1];
              if (Gs += 2, fs >= 55296 && fs <= 56319) {
                const Bs = Gs + 1 < ds.length ? ss ? ds[Gs] | ds[Gs + 1] << 8 : ds[Gs] << 8 | ds[Gs + 1] : -1;
                Bs >= 56320 && Bs <= 57343 ? (xs.push(fs, Bs), Gs += 2) : xs.push(65533)
              } else fs >= 56320 && fs <= 57343 ? xs.push(65533) : xs.push(fs)
            }
            Gs < ds.length && xs.push(65533)
          }
          let fs = "";
          for (let Bs = 0; Bs < xs.length; Bs += 8192) fs += String.fromCharCode(...xs.slice(Bs, Bs + 8192));
          return fs
        }
      },
      Ws = new bs,
      cs = new Ss,
      Hs = ss => {
        for (let ds = 0; ds < ss.length; ds++) {
          if (ss.charCodeAt(ds) > 255) return !1
        }
        return !0
      },
      vs = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      Us = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      Ts = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      ys = ss => !ss || null == ss.primaries && null == ss.transfer && null == ss.matrix && null == ss.fullRange,
      Zs = ss => ss instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ss instanceof SharedArrayBuffer || ArrayBuffer.isView(ss);
    class Cs {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let ss;
        const ds = new Promise((ds => {
            let xs = !1;
            ss = () => {
              xs || (ds(), this.pending--, xs = !0)
            }
          })),
          xs = this.currentPromise;
        return this.currentPromise = ds, this.pending++, await xs, ss
      }
    }
    const As = ss => [...ss].map((ss => ss.toString(16).padStart(2, "0"))).join(""),
      zs = ss => (ss = (ss = (ss = (ss = (ss = ss >> 1 & 1431655765 | (1431655765 & ss) << 1) >> 2 & 858993459 | (858993459 & ss) << 2) >> 4 & 252645135 | (252645135 & ss) << 4) >> 8 & 16711935 | (16711935 & ss) << 8) >> 16 & 65535 | (65535 & ss) << 16) >>> 0,
      as = (ss, ds, xs) => {
        let fs = 0,
          Bs = ss.length - 1,
          Gs = -1;
        for (; fs <= Bs;) {
          const Ys = fs + (Bs - fs + 1) / 2 | 0;
          xs(ss[Ys]) <= ds ? (Gs = Ys, fs = Ys + 1) : Bs = Ys - 1
        }
        return Gs
      },
      ls = () => {
        let ss, ds;
        return {
          promise: new Promise(((xs, fs) => {
            ss = xs, ds = fs
          })),
          resolve: ss,
          reject: ds
        }
      },
      os = (ss, ds) => {
        for (let xs = ss.length - 1; xs >= 0; xs--)
          if (ds(ss[xs])) return xs;
        return -1
      },
      ms = ss => {
        throw new Error(`Unexpected value: ${ss}`)
      },
      Is = (ss, ds, xs) => {
        const fs = ss.getUint8(ds),
          Bs = ss.getUint8(ds + 1),
          Gs = ss.getUint8(ds + 2);
        return xs ? fs | Bs << 8 | Gs << 16 : fs << 16 | Bs << 8 | Gs
      },
      Qs = (ss, ds, xs, fs) => {
        xs >>>= 0, xs &= 16777215, fs ? (ss.setUint8(ds, 255 & xs), ss.setUint8(ds + 1, xs >>> 8 & 255), ss.setUint8(ds + 2, xs >>> 16 & 255)) : (ss.setUint8(ds, xs >>> 16 & 255), ss.setUint8(ds + 1, xs >>> 8 & 255), ss.setUint8(ds + 2, 255 & xs))
      },
      ks = (ss, ds, xs, fs) => {
        (xs = ns(xs, -8388608, 8388607)) < 0 && (xs = xs + 16777216 & 16777215), Qs(ss, ds, xs, fs)
      },
      Ps = (ss, ds, xs, fs) => {
        fs ? (ss.setUint32(ds + 0, xs, !0), ss.setInt32(ds + 4, Math.floor(xs / 2 ** 32), !0)) : (ss.setInt32(ds + 0, Math.floor(xs / 2 ** 32), !0), ss.setUint32(ds + 4, xs, !0))
      },
      ns = (ss, ds, xs) => Math.max(ds, Math.min(xs, ss)),
      Ms = (ss, ds, xs) => ss + (ds - ss) * xs,
      ts = (ss, ds) => ss - Math.floor(ss / ds) * ds,
      hs = "und",
      Ds = (ss, ds) => Math.round(ss / ds) * ds,
      sj = (ss, ds) => Math.round(ss * ds) / ds,
      jj = (ss, ds) => Math.floor(ss * ds) / ds,
      dj = ss => {
        let ds = 0;
        for (; ss;) ds++, ss >>= 1;
        return ds
      },
      xj = ss => {
        let ds = 0;
        for (; 0 !== ss;) ss &= ss - 1, ds++;
        return ds
      },
      fj = /^[a-z]{3}$/,
      Jj = ss => fj.test(ss),
      Bj = 1e6 * (1 + Number.EPSILON),
      Gj = (ss, ds) => {
        const xs = ss < 0 ? -1 : 1;
        let fs = 0,
          Bs = 1,
          Gs = 1,
          Ys = 0,
          Xs = ss = Math.abs(ss);
        for (;;) {
          const ss = Math.floor(Xs),
            rs = ss * Gs + fs,
            Es = ss * Ys + Bs;
          if (Es > ds) return {
            num: xs * Gs,
            den: Ys
          };
          if (fs = Gs, Bs = Ys, Gs = rs, Ys = Es, Xs = 1 / (Xs - ss), !isFinite(Xs)) break
        }
        return {
          num: xs * Gs,
          den: Ys
        }
      };
    class Yj {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(ss) {
        return this.currentPromise = this.currentPromise.then(ss)
      }
    }
    let Xj = null;
    const rj = () => null !== Xj ? Xj : Xj = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let Ej = null;
    const qj = () => null !== Ej ? Ej : Ej = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let Nj = null;
    const Kj = () => null !== Nj ? Nj : Nj = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const wj = ss => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${ss} is not available in this environment.` : `${ss} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      Lj = ss => ss instanceof DOMException && "QuotaExceededError" === ss.name && /reclaimed/i.test(ss.message),
      Vj = (async () => {})().constructor,
      Fj = ss => ss instanceof Vj || ss instanceof Promise || "function" === typeof ss?.then,
      ij = (ss, ds) => -1 !== ss ? ss : ds,
      Oj = function*(ss) {
        for (const ds in ss) {
          const xs = ss[ds];
          void 0 !== xs && (yield {
            key: ds,
            value: xs
          })
        }
      },
      pj = ss => {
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
      uj = ss => {
        let ds = "";
        for (let xs = 0; xs < ss.length; xs++) ds += String.fromCharCode(ss[xs]);
        return btoa(ds)
      },
      gj = (ss, ds) => {
        if (ss.length !== ds.length) return !1;
        for (let xs = 0; xs < ss.length; xs++)
          if (ss[xs] !== ds[xs]) return !1;
        return !0
      },
      ej = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      Rj = ss => "number" === typeof ss && !Number.isNaN(ss),
      Sj = (ss, ds) => {
        if (ds.includes("://")) return ds;
        if (ss.includes("://")) {
          const ds = ss.indexOf("?"); - 1 !== ds && (ss = ss.slice(0, ds))
        }
        let xs;
        if (ds.startsWith("/")) {
          const fs = ss.indexOf("://");
          if (-1 === fs) xs = ds;
          else {
            const Bs = ss.indexOf("/", fs + 3);
            xs = -1 === Bs ? ss + ds : ss.slice(0, Bs) + ds
          }
        } else {
          const fs = ss.lastIndexOf("/");
          xs = -1 === fs ? ds : ss.slice(0, fs + 1) + ds
        }
        let fs = "";
        const Bs = xs.indexOf("://");
        if (-1 !== Bs) {
          const ss = xs.indexOf("/", Bs + 3); - 1 !== ss && (fs = xs.slice(0, ss), xs = xs.slice(ss))
        }
        const Gs = xs.split("/"),
          Ys = [];
        for (const Xs of Gs) ".." === Xs ? Ys.pop() : "." !== Xs && Ys.push(Xs);
        return fs + Ys.join("/")
      },
      bj = (ss, ds) => {
        let xs = -1,
          fs = 1 / 0;
        for (let Bs = 0; Bs < ss.length; Bs++) {
          const Gs = ds(ss[Bs]);
          Gs < fs && (fs = Gs, xs = Bs)
        }
        return xs
      },
      Wj = (ss, ds) => {
        let xs = -1,
          fs = -1 / 0;
        for (let Bs = 0; Bs < ss.length; Bs++) {
          const Gs = ds(ss[Bs]);
          Gs > fs && (fs = Gs, xs = Bs)
        }
        return xs
      },
      cj = ss => {
        fs(Number.isInteger(ss.num)), fs(Number.isInteger(ss.den)), fs(0 !== ss.den);
        let ds = Math.abs(ss.num),
          xs = Math.abs(ss.den);
        for (; 0 !== xs;) {
          const ss = ds % xs;
          ds = xs, xs = ss
        }
        const Bs = ds || 1;
        return {
          num: ss.num / Bs,
          den: ss.den / Bs
        }
      },
      Hj = (ss, ds) => {
        if ("object" !== typeof ss || !ss) throw new TypeError(`${ds} must be an object.`);
        if (!Number.isInteger(ss.left) || ss.left < 0) throw new TypeError(`${ds}.left must be a non-negative integer.`);
        if (!Number.isInteger(ss.top) || ss.top < 0) throw new TypeError(`${ds}.top must be a non-negative integer.`);
        if (!Number.isInteger(ss.width) || ss.width < 0) throw new TypeError(`${ds}.width must be a non-negative integer.`);
        if (!Number.isInteger(ss.height) || ss.height < 0) throw new TypeError(`${ds}.height must be a non-negative integer.`)
      };
    let vj, Uj = 1;
    const Tj = new Map,
      yj = new Map,
      Zj = () => "undefined" === typeof window,
      Cj = () => {
        const ss = new Map,
          ds = new Map;
        self.onmessage = xs => {
          const fs = xs.data;
          switch (fs.type) {
            case "set-timeout": {
              const ds = setTimeout((() => {
                ss.delete(fs.timerId), self.postMessage({
                  type: "fire",
                  timerId: fs.timerId
                })
              }), fs.delay);
              ss.set(fs.timerId, ds)
            }
            break;
            case "set-interval": {
              const ss = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: fs.timerId
                })
              }), fs.delay);
              ds.set(fs.timerId, ss)
            }
            break;
            case "clear-timeout": {
              const ds = ss.get(fs.timerId);
              void 0 !== ds && (clearTimeout(ds), ss.delete(fs.timerId))
            }
            break;
            case "clear-interval": {
              const ss = ds.get(fs.timerId);
              void 0 !== ss && (clearInterval(ss), ds.delete(fs.timerId))
            }
          }
        }
      },
      Aj = () => {
        if (vj) return vj;
        const ss = `(${Cj.toString()})();`,
          ds = URL.createObjectURL(new Blob([ss], {
            type: "text/javascript"
          }));
        return vj = new Worker(ds), URL.revokeObjectURL(ds), vj.onmessage = ss => {
          const ds = ss.data,
            xs = Tj.get(ds.timerId);
          if (xs) return Tj.delete(ds.timerId), void xs();
          const fs = yj.get(ds.timerId);
          fs && fs()
        }, vj
      },
      zj = (ss, ds) => {
        if (Zj()) return {
          id: setInterval(ss, ds)
        };
        const xs = Uj++;
        return yj.set(xs, (() => {
          ss()
        })), Aj().postMessage({
          type: "set-interval",
          timerId: xs,
          delay: ds
        }), {
          id: xs
        }
      },
      aj = ss => {
        Zj() ? clearInterval(ss.id) : (fs("number" === typeof ss.id), yj.delete(ss.id), Aj().postMessage({
          type: "clear-interval",
          timerId: ss.id
        }))
      },
      lj = ss => new Promise((ds => setTimeout(ds, ss))),
      oj = ss => Array.isArray(ss) ? ss : [ss];
    class mj {
      constructor() {
        this._listeners = new Map
      }
      on(ss, ds, xs) {
        this._listeners.has(ss) || this._listeners.set(ss, new Set);
        const fs = {
          FE: ds,
          once: xs?.once ?? !1
        };
        return this._listeners.get(ss).add(fs), () => {
          this._listeners.get(ss)?.delete(fs)
        }
      }
      _emit() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        const [fs, Bs] = ds, Gs = this._listeners.get(fs);
        if (Gs)
          for (const Xs of Gs) {
            try {
              Xs.FE(Bs)
            } catch (Ys) {
              console.error(Ys)
            }
            Xs.once && Gs.delete(Xs)
          }
      }
    }
    const Ij = ss => null !== ss && "object" === typeof ss && Object.getPrototypeOf(ss) === Object.prototype && Object.values(ss).every((ss => "string" === typeof ss))
  },
  43312: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => zd,
      g: () => ld,
      j: () => Ad,
      k: () => Zd,
      m: () => md
    });
    var fs = xs(43315),
      Bs = xs(43329);
    var Gs;
    ! function(ss) {
      ss[ss.FrameCount = 1] = "FrameCount", ss[ss.FileSize = 2] = "FileSize", ss[ss.Toc = 4] = "Toc"
    }(Gs || (Gs = {}));
    var Ys = xs(43334),
      Xs = xs(43300);
    class rs {
      constructor(ss, ds, xs, fs, Bs) {
        this.bytes = ss, this.view = ds, this.offset = xs, this.start = fs, this.end = Bs, this.bufferPos = fs - xs
      }
      static tempFromBytes(ss) {
        return new rs(ss, (0, Xs.bd)(ss), 0, 0, ss.length)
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
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - ss;
        if (ss < this.start || ss + ds > this.end) throw new RangeError("Slicing outside of original slice.");
        return new rs(this.bytes, this.view, this.offset, ss, ss + ds)
      }
    }
    const Es = (ss, ds) => {
        if (ss.filePos < ss.start || ss.filePos + ds > ss.end) throw new RangeError(`Tried reading [${ss.filePos}, ${ss.filePos+ds}), but slice is [${ss.start}, ${ss.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      qs = (ss, ds) => {
        Es(ss, ds);
        const xs = ss.bytes.subarray(ss.bufferPos, ss.bufferPos + ds);
        return ss.bufferPos += ds, xs
      };
    var Ns, Ks;
    ! function(ss) {
      ss[ss.Unsynchronisation = 128] = "Unsynchronisation", ss[ss.ExtendedHeader = 64] = "ExtendedHeader", ss[ss.ExperimentalIndicator = 32] = "ExperimentalIndicator", ss[ss.Footer = 16] = "Footer"
    }(Ns || (Ns = {})),
    function(ss) {
      ss[ss.ISO_8859_1 = 0] = "ISO_8859_1", ss[ss.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ss[ss.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ss[ss.UTF_8 = 3] = "UTF_8"
    }(Ks || (Ks = {}));
    var ws = xs(43303);
    class Ls {
      constructor(ss) {
        this.mutex = new Xs.e, this.trackTimestampInfo = new WeakMap, this.output = ss
      }
      onTrackClose(ss) {}
      validateTimestamp(ss, ds, xs) {
        let fs = this.trackTimestampInfo.get(ss);
        if (fs) {
          if (xs && (fs.maxTimestampBeforeLastKeyPacket = fs.maxTimestamp), null !== fs.maxTimestampBeforeLastKeyPacket && ds < fs.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${ds}s, but largest timestamp is ${fs.maxTimestampBeforeLastKeyPacket}s.`);
          fs.maxTimestamp = Math.max(fs.maxTimestamp, ds)
        } else {
          if (!xs) throw new Error("First packet must be a key packet.");
          fs = {
            maxTimestamp: ds,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(ss, fs)
        }
      }
    }
    var Vs = xs(43331),
      Fs = xs(43321);
    var is = xs(43347),
      Os = xs(43339);
    class ps {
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
        for (let ds = 0; ds < ss.length; ds++) this.helperView.setUint8(ds % 8, ss.charCodeAt(ds)), ds % 8 === 7 && this.writer.write(this.helper);
        ss.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, ss.length % 8))
      }
      writeBox(ss) {
        if (this.offsets.set(ss, this.writer.getPos()), ss.contents && !ss.children) this.writeBoxHeader(ss, ss.size ?? ss.contents.byteLength + 8), this.writer.write(ss.contents);
        else {
          const ds = this.writer.getPos();
          if (this.writeBoxHeader(ss, 0), ss.contents && this.writer.write(ss.contents), ss.children)
            for (const Bs of ss.children) Bs && this.writeBox(Bs);
          const xs = this.writer.getPos(),
            fs = ss.size ?? xs - ds;
          this.writer.seek(ds), this.writeBoxHeader(ss, fs), this.writer.seek(xs)
        }
      }
      writeBoxHeader(ss, ds) {
        this.writeU32(ss.largeSize ? 1 : ds), this.writeAscii(ss.type), ss.largeSize && this.writeU64(ds)
      }
      measureBoxHeader(ss) {
        return 8 + (ss.largeSize ? 8 : 0)
      }
      patchBox(ss) {
        const ds = this.offsets.get(ss);
        (0, Xs.P)(void 0 !== ds);
        const xs = this.writer.getPos();
        this.writer.seek(ds), this.writeBox(ss), this.writer.seek(xs)
      }
      measureBox(ss) {
        if (ss.contents && !ss.children) {
          return this.measureBoxHeader(ss) + ss.contents.byteLength
        } {
          let ds = this.measureBoxHeader(ss);
          if (ss.contents && (ds += ss.contents.byteLength), ss.children)
            for (const xs of ss.children) xs && (ds += this.measureBox(xs));
          return ds
        }
      }
    }
    const us = new Uint8Array(8),
      gs = new DataView(us.buffer),
      es = ss => [(ss % 256 + 256) % 256],
      Rs = ss => (gs.setUint16(0, ss, !1), [us[0], us[1]]),
      Ss = ss => (gs.setInt16(0, ss, !1), [us[0], us[1]]),
      bs = ss => (gs.setUint32(0, ss, !1), [us[1], us[2], us[3]]),
      Ws = ss => (gs.setUint32(0, ss, !1), [us[0], us[1], us[2], us[3]]),
      cs = ss => (gs.setInt32(0, ss, !1), [us[0], us[1], us[2], us[3]]),
      Hs = ss => (gs.setUint32(0, Math.floor(ss / 2 ** 32), !1), gs.setUint32(4, ss, !1), [us[0], us[1], us[2], us[3], us[4], us[5], us[6], us[7]]),
      vs = ss => (gs.setInt32(0, Math.floor(ss / 2 ** 32), !1), gs.setUint32(4, ss, !1), [us[0], us[1], us[2], us[3], us[4], us[5], us[6], us[7]]),
      Us = ss => (gs.setInt16(0, 256 * ss, !1), [us[0], us[1]]),
      Ts = ss => (gs.setInt32(0, 65536 * ss, !1), [us[0], us[1], us[2], us[3]]),
      ys = ss => (gs.setInt32(0, 2 ** 30 * ss, !1), [us[0], us[1], us[2], us[3]]),
      Zs = (ss, ds) => {
        const xs = [];
        let fs = ss;
        do {
          let ss = 127 & fs;
          fs >>= 7, xs.length > 0 && (ss |= 128), xs.push(ss), void 0 !== ds && ds--
        } while (fs > 0 || ds);
        return xs.reverse()
      },
      Cs = function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xs = Array(ss.length).fill(null).map(((ds, xs) => ss.charCodeAt(xs)));
        return ds && xs.push(0), xs
      },
      As = ss => [Ts(ss[0]), Ts(ss[1]), ys(ss[2]), Ts(ss[3]), Ts(ss[4]), ys(ss[5]), Ts(ss[6]), Ts(ss[7]), ys(ss[8])],
      zs = (ss, ds, xs) => ({
        type: ss,
        contents: ds && new Uint8Array(ds.flat(10)),
        children: xs
      }),
      as = (ss, ds, xs, fs, Bs) => zs(ss, [es(ds), bs(xs), fs ?? []], Bs),
      ls = () => zs("styp", [Cs("iso5"), Ws(0), Cs("iso5"), Cs("iso6"), Cs("mp41"), Cs("cmfc"), Cs("dash")]),
      os = (ss, ds) => {
        const xs = Math.max(0, ss.minWrittenTimestamp);
        let fs = Math.max(0, ss.maxWrittenEndTimestamp - xs);
        return Number.isFinite(fs) || (fs = 0), as("sidx", 1, 0, [Ws(1), Ws(qd), Hs(Kd(xs, qd)), Hs(0), Rs(0), Rs(1), Ws(2147483647 & ds), Ws(Kd(fs, qd)), Ws(0)])
      },
      ms = ss => ({
        type: "mdat",
        largeSize: ss
      }),
      Is = ss => zs("moov", void 0, [Qs(ss.creationTime, ss.trackDatas), ...ss.trackDatas.map((ds => ks(ds, ss.creationTime))), ss.isFragmented ? Uj(ss.trackDatas) : null, Pj(ss)]),
      Qs = (ss, ds) => {
        const xs = Math.max(0, ...ds.map((ss => Math.max(0, Kd(wd(ss), qd) + Kd(ss.startTimestampOffset ?? 0, qd))))),
          fs = Math.max(0, ...ds.map((ss => ss.track.id))) + 1,
          Bs = !(0, Xs.Wb)(ss) || !(0, Xs.Wb)(xs),
          Gs = Bs ? Hs : Ws;
        return as("mvhd", +Bs, 0, [Gs(ss), Gs(ss), Ws(qd), Gs(xs), Ts(1), Us(1), Array(10).fill(0), As(Xs.o), Array(24).fill(0), Ws(fs)])
      },
      ks = (ss, ds) => {
        const xs = Nd(ss),
          fs = null !== ss.startTimestampOffset && 0 !== ss.startTimestampOffset;
        return zs("trak", void 0, [Ps(ss, ds), fs ? ns(ss) : null, Ms(ss, ds), void 0 !== xs.name ? zs("udta", void 0, [zs("name", [...Xs.Xc.encode(xs.name)])]) : null])
      },
      Ps = (ss, ds) => {
        const xs = Math.max(0, Kd(wd(ss), qd) + Kd(ss.startTimestampOffset ?? 0, qd)),
          fs = !(0, Xs.Wb)(ds) || !(0, Xs.Wb)(xs),
          Bs = fs ? Hs : Ws;
        let Gs;
        if ("video" === ss.type && ss.track.metadata.transformationMatrix) Gs = ss.track.metadata.transformationMatrix;
        else if ("video" === ss.type) {
          const {
            rotation: ds,
            flip: xs
          } = ss.track.metadata, fs = (0, Xs.pc)((0, Xs.Dc)(ds ?? 0), (0, Xs.Kc)(xs ? -1 : 1, 1));
          Gs = (0, Xs.X)(fs, ss.info.width, ss.info.height)
        } else Gs = Xs.o;
        let Ys = 2;
        !1 !== ss.track.metadata.disposition?.default && (Ys |= 1);
        const rs = "video" === ss.type ? 0 : "audio" === ss.type ? 1 : "subtitle" === ss.type ? 2 : (0, Xs.M)(ss);
        return as("tkhd", +fs, Ys, [Bs(ds), Bs(ds), Ws(ss.track.id), Ws(0), Bs(xs), Array(8).fill(0), Rs(0), Rs(rs), Us("audio" === ss.type ? 1 : 0), Rs(0), As(Gs), Ts("video" === ss.type ? ss.info.width : 0), Ts("video" === ss.type ? ss.info.height : 0)])
      },
      ns = ss => {
        const ds = ss.startTimestampOffset;
        if ((0, Xs.P)(null !== ds), ds > 0) {
          const xs = Kd(ds, qd),
            fs = Kd(wd(ss), qd),
            Bs = !(0, Xs.Wb)(xs) || !(0, Xs.Wb)(fs),
            Gs = Bs ? Hs : Ws,
            Ys = Bs ? vs : cs;
          return zs("edts", void 0, [as("elst", Bs ? 1 : 0, 0, [Ws(2), Gs(xs), Ys(-1), Ts(1), Gs(fs), Ys(0), Ts(1)])])
        } {
          const xs = Kd(-ds, ss.timescale),
            fs = Math.max(0, Kd(wd(ss), qd) + Kd(ds, qd)),
            Bs = !(0, Xs.Lb)(xs) || !(0, Xs.Wb)(fs),
            Gs = Bs ? Hs : Ws,
            Ys = Bs ? vs : cs;
          return zs("edts", void 0, [as("elst", Bs ? 1 : 0, 0, [Ws(1), Gs(fs), Ys(xs), Ts(1)])])
        }
      },
      Ms = (ss, ds) => zs("mdia", void 0, [ts(ss, ds), sj(!0, hs[ss.type], Ds[ss.type]), jj(ss)]),
      ts = (ss, ds) => {
        const xs = Kd(wd(ss), ss.timescale),
          fs = !(0, Xs.Wb)(ds) || !(0, Xs.Wb)(xs),
          Bs = fs ? Hs : Ws;
        return as("mdhd", +fs, 0, [Bs(ds), Bs(ds), Ws(ss.timescale), Bs(xs), Rs(Yd(ss.track.metadata.languageCode ?? Xs.E)), Rs(0)])
      },
      hs = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      Ds = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      sj = function(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return as("hdlr", 0, 0, [ss ? Cs("mhlr") : Ws(0), Cs(ds), Cs(fs), Ws(0), Ws(0), Cs(xs, !0)])
      },
      jj = ss => zs("minf", void 0, [dj[ss.type](), xj(), Bj(ss)]),
      dj = {
        video: () => as("vmhd", 0, 1, [Rs(0), Rs(0), Rs(0), Rs(0)]),
        audio: () => as("smhd", 0, 0, [Rs(0), Rs(0)]),
        subtitle: () => as("nmhd", 0, 0)
      },
      xj = () => zs("dinf", void 0, [fj()]),
      fj = () => as("dref", 0, 0, [Ws(1)], [Jj()]),
      Jj = () => as("url ", 0, 1),
      Bj = ss => {
        const ds = ss.compositionTimeOffsetTable.length > 1 || ss.compositionTimeOffsetTable.some((ss => 0 !== ss.sampleCompositionTimeOffset));
        return zs("stbl", void 0, [Gj(ss), Rj(ss), ds ? Hj(ss) : null, ds ? vj(ss) : null, bj(ss), Wj(ss), cj(ss), Sj(ss)])
      },
      Gj = ss => {
        let ds;
        if ("video" === ss.type) ds = Yj(dd(ss.track.source._codec, ss.info.decoderConfig.codec), ss);
        else if ("audio" === ss.type) {
          const xs = fd(ss.track.source._codec, ss.info.decoderConfig.codec, ss.muxer.isQuickTime);
          (0, Xs.P)(xs), ds = Nj(xs, ss)
        } else "subtitle" === ss.type && (ds = ej(Bd[ss.track.source._codec], ss));
        return (0, Xs.P)(ds), as("stsd", 0, 0, [Ws(1)], [ds])
      },
      Yj = (ss, ds) => zs(ss, [Array(6).fill(0), Rs(1), Rs(0), Rs(0), Array(12).fill(0), Rs(ds.info.width), Rs(ds.info.height), Ws(4718592), Ws(4718592), Ws(0), Rs(1), es(Os.d.length), Cs(Os.d), Array(31 - Os.d.length).fill(0), Rs(ds.info.hasAlphaChannel ? 32 : 24), Ss(65535)], [xd[ds.track.source._codec]?.(ds) ?? null, rj(ds), (0, Xs.fb)(ds.info.decoderConfig.colorSpace) ? null : Ej(ds), Xj(ds)]),
      Xj = ss => 0 === ss.avgBitrate && 0 === ss.maxBitrate ? null : zs("btrt", [Ws(0), Ws(ss.maxBitrate), Ws(ss.avgBitrate)]),
      rj = ss => ss.info.pixelAspectRatio.num === ss.info.pixelAspectRatio.den ? null : zs("pasp", [Ws(ss.info.pixelAspectRatio.num), Ws(ss.info.pixelAspectRatio.den)]),
      Ej = ss => {
        const ds = ss.info.decoderConfig.colorSpace;
        return zs("colr", [Cs(ss.muxer.isQuickTime ? "nclc" : "nclx"), Rs(null != ds?.primaries ? Xs.h[ds.primaries] : 2), Rs(null != ds?.transfer ? Xs.A[ds.transfer] : 2), Rs(null != ds?.matrix ? Xs.p[ds.matrix] : 2), ss.muxer.isQuickTime ? [] : es((ds?.fullRange ? 1 : 0) << 7)])
      },
      qj = ss => {
        if (!ss.info.decoderConfig) return null;
        const ds = ss.info.decoderConfig,
          xs = ds.codec.split("."),
          fs = Number(xs[1]),
          Bs = Number(xs[2]),
          Gs = (Number(xs[3]) << 4) + ((xs[4] ? Number(xs[4]) : 1) << 1) + (xs[8] ? Number(xs[8]) : Number(ds.colorSpace?.fullRange ?? 0)),
          Ys = xs[5] ? Number(xs[5]) : ds.colorSpace?.primaries ? Xs.h[ds.colorSpace.primaries] : 1,
          rs = xs[6] ? Number(xs[6]) : ds.colorSpace?.transfer ? Xs.A[ds.colorSpace.transfer] : 1,
          Es = xs[7] ? Number(xs[7]) : ds.colorSpace?.matrix ? Xs.p[ds.colorSpace.matrix] : 1;
        return as("vpcC", 1, 0, [es(fs), es(Bs), es(Gs), es(Ys), es(rs), es(Es), Rs(0)])
      },
      Nj = (ss, ds) => {
        let xs, fs = 0,
          Gs = 16;
        const Ys = Bs.n.includes(ds.track.source._codec);
        if (Ys) {
          const ss = ds.track.source._codec,
            {
              sampleSize: xs
            } = (0, Bs.Q)(ss);
          Gs = 8 * xs, Gs > 16 && (fs = 1)
        }
        if (ds.muxer.isQuickTime && (fs = 1), 0 === fs) xs = [Array(6).fill(0), Rs(1), Rs(fs), Rs(0), Ws(0), Rs(ds.info.numberOfChannels), Rs(Gs), Rs(0), Rs(0), Rs(ds.info.sampleRate < 65536 ? ds.info.sampleRate : 0), Rs(0)];
        else {
          const ss = Ys ? 0 : -2;
          xs = [Array(6).fill(0), Rs(1), Rs(fs), Rs(0), Ws(0), Rs(ds.info.numberOfChannels), Rs(Math.min(Gs, 16)), Ss(ss), Rs(0), Rs(ds.info.sampleRate < 65536 ? ds.info.sampleRate : 0), Rs(0), Ys ? [Ws(1), Ws(Gs / 8), Ws(ds.info.numberOfChannels * Gs / 8)] : [Ws(0), Ws(0), Ws(0)], Ws(2)]
        }
        return zs(ss, xs, [Jd(ds.track.source._codec, ds.muxer.isQuickTime)?.(ds) ?? null, Xj(ds)])
      },
      Kj = ss => {
        let ds;
        switch (ss.track.source._codec) {
          case "aac":
            ds = 64;
            break;
          case "mp3":
            ds = 107;
            break;
          case "vorbis":
            ds = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${ss.track.source._codec}`)
        }
        let xs = [...es(ds), ...es(21), ...bs(0), ...Ws(ss.maxBitrate), ...Ws(ss.avgBitrate)];
        if (ss.info.decoderConfig.description) {
          const ds = (0, Xs.ed)(ss.info.decoderConfig.description);
          xs = [...xs, ...es(5), ...Zs(ds.byteLength), ...ds]
        }
        return xs = [...Rs(1), ...es(0), ...es(4), ...Zs(xs.length), ...xs, ...es(6), ...es(1), ...es(2)], xs = [...es(3), ...Zs(xs.length), ...xs], as("esds", 0, 0, xs)
      },
      wj = ss => zs("wave", void 0, [Lj(ss), Vj(ss), zs("\0\0\0\0")]),
      Lj = ss => zs("frma", [Cs(fd(ss.track.source._codec, ss.info.decoderConfig.codec, ss.muxer.isQuickTime))]),
      Vj = ss => {
        const {
          littleEndian: ds
        } = (0, Bs.Q)(ss.track.source._codec);
        return zs("enda", [Rs(+ds)])
      },
      Fj = ss => {
        let ds = ss.info.numberOfChannels,
          xs = 3840,
          fs = ss.info.sampleRate,
          Bs = 0,
          Gs = 0,
          Ys = new Uint8Array(0);
        const rs = ss.info.decoderConfig?.description;
        if (rs) {
          (0, Xs.P)(rs.byteLength >= 18);
          const ss = (0, Xs.ed)(rs),
            Es = (0, Vs.fb)(ss);
          ds = Es.outputChannelCount, xs = Es.preSkip, fs = Es.inputSampleRate, Bs = Es.outputGain, Gs = Es.channelMappingFamily, Es.channelMappingTable && (Ys = Es.channelMappingTable)
        }
        return zs("dOps", [es(0), es(ds), Rs(xs), Ws(fs), Ss(Bs), es(Gs), ...Ys])
      },
      ij = ss => {
        const ds = ss.info.decoderConfig?.description;
        (0, Xs.P)(ds);
        const xs = (0, Xs.ed)(ds);
        return as("dfLa", 0, 0, [...xs.subarray(4)])
      },
      Oj = ss => {
        const {
          littleEndian: ds,
          sampleSize: xs
        } = (0, Bs.Q)(ss.track.source._codec);
        return as("pcmC", 0, 0, [es(+ds), es(8 * xs)])
      },
      pj = ss => {
        (0, Xs.P)(ss.info.primingPacket);
        const ds = (0, Vs.X)(ss.info.primingPacket.data);
        if (!ds) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const xs = new Uint8Array(3),
          fs = new Fs.c(xs);
        return fs.writeBits(2, ds.fscod), fs.writeBits(5, ds.bsid), fs.writeBits(3, ds.bsmod), fs.writeBits(3, ds.acmod), fs.writeBits(1, ds.lfeon), fs.writeBits(5, ds.bitRateCode), fs.writeBits(5, 0), zs("dac3", [...xs])
      },
      uj = ss => {
        (0, Xs.P)(ss.info.primingPacket);
        const ds = (0, Vs.ab)(ss.info.primingPacket.data);
        if (!ds) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let xs = 16;
        for (const Ys of ds.substreams) xs += 23, Ys.numDepSub > 0 ? xs += 9 : xs += 1;
        const fs = Math.ceil(xs / 8),
          Bs = new Uint8Array(fs),
          Gs = new Fs.c(Bs);
        Gs.writeBits(13, ds.dataRate), Gs.writeBits(3, ds.substreams.length - 1);
        for (const Ys of ds.substreams) Gs.writeBits(2, Ys.fscod), Gs.writeBits(5, Ys.bsid), Gs.writeBits(1, 0), Gs.writeBits(1, 0), Gs.writeBits(3, Ys.bsmod), Gs.writeBits(3, Ys.acmod), Gs.writeBits(1, Ys.lfeon), Gs.writeBits(3, 0), Gs.writeBits(4, Ys.numDepSub), Ys.numDepSub > 0 ? Gs.writeBits(9, Ys.chanLoc) : Gs.writeBits(1, 0);
        return zs("dec3", [...Bs])
      },
      gj = ss => {
        (0, Xs.P)(ss.info.primingPacket);
        const ds = (0, Vs.Y)(ss.info.primingPacket.data);
        if (!ds) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return zs("ddts", [...(0, Vs.r)(ds)])
      },
      ej = (ss, ds) => zs(ss, [Array(6).fill(0), Rs(1)], [Gd[ds.track.source._codec](ds), Xj(ds)]),
      Rj = ss => as("stts", 0, 0, [Ws(ss.timeToSampleTable.length), ss.timeToSampleTable.map((ss => [Ws(ss.sampleCount), Ws(ss.sampleDelta)]))]),
      Sj = ss => {
        if (ss.samples.every((ss => "key" === ss.type))) return null;
        const ds = [...ss.samples.entries()].filter((ss => {
          let [, ds] = ss;
          return "key" === ds.type
        }));
        return as("stss", 0, 0, [Ws(ds.length), ds.map((ss => {
          let [ds] = ss;
          return Ws(ds + 1)
        }))])
      },
      bj = ss => as("stsc", 0, 0, [Ws(ss.compactlyCodedChunkTable.length), ss.compactlyCodedChunkTable.map((ss => [Ws(ss.firstChunk), Ws(ss.samplesPerChunk), Ws(1)]))]),
      Wj = ss => {
        if ("audio" === ss.type && ss.info.requiresPcmTransformation) {
          const {
            sampleSize: ds
          } = (0, Bs.Q)(ss.track.source._codec);
          return as("stsz", 0, 0, [Ws(ds * ss.info.numberOfChannels), Ws(ss.samples.reduce(((ds, xs) => ds + Kd(xs.duration, ss.timescale)), 0))])
        }
        return as("stsz", 0, 0, [Ws(0), Ws(ss.samples.length), ss.samples.map((ss => Ws(ss.size)))])
      },
      cj = ss => ss.finalizedChunks.length > 0 && (0, Xs.fc)(ss.finalizedChunks).offset >= 2 ** 32 ? as("co64", 0, 0, [Ws(ss.finalizedChunks.length), ss.finalizedChunks.map((ss => Hs(ss.offset)))]) : as("stco", 0, 0, [Ws(ss.finalizedChunks.length), ss.finalizedChunks.map((ss => Ws(ss.offset)))]),
      Hj = ss => as("ctts", 1, 0, [Ws(ss.compositionTimeOffsetTable.length), ss.compositionTimeOffsetTable.map((ss => [Ws(ss.sampleCount), cs(ss.sampleCompositionTimeOffset)]))]),
      vj = ss => {
        let ds = 1 / 0,
          xs = -1 / 0,
          fs = 1 / 0,
          Bs = -1 / 0;
        (0, Xs.P)(ss.compositionTimeOffsetTable.length > 0), (0, Xs.P)(ss.samples.length > 0);
        for (let Ys = 0; Ys < ss.compositionTimeOffsetTable.length; Ys++) {
          const fs = ss.compositionTimeOffsetTable[Ys];
          ds = Math.min(ds, fs.sampleCompositionTimeOffset), xs = Math.max(xs, fs.sampleCompositionTimeOffset)
        }
        for (let Ys = 0; Ys < ss.samples.length; Ys++) {
          const ds = ss.samples[Ys];
          fs = Math.min(fs, Kd(ds.timestamp, ss.timescale)), Bs = Math.max(Bs, Kd(ds.timestamp + ds.duration, ss.timescale))
        }
        const Gs = Math.max(-ds, 0);
        return Bs >= 2 ** 31 ? null : as("cslg", 0, 0, [cs(Gs), cs(ds), cs(xs), cs(fs), cs(Bs)])
      },
      Uj = ss => zs("mvex", void 0, ss.map(Tj)),
      Tj = ss => as("trex", 0, 0, [Ws(ss.track.id), Ws(1), Ws(0), Ws(0), Ws(0)]),
      yj = (ss, ds) => zs("moof", void 0, [Zj(ss), ...ds.map(Aj)]),
      Zj = ss => as("mfhd", 0, 0, [Ws(ss)]),
      Cj = ss => {
        let ds = 0,
          xs = 0;
        const fs = "delta" === ss.type;
        return xs |= +fs, ds |= fs ? 1 : 2, ds << 24 | xs << 16
      },
      Aj = ss => zs("traf", void 0, [zj(ss), aj(ss), lj(ss)]),
      zj = ss => {
        (0, Xs.P)(ss.currentChunk);
        let ds = 0;
        ds |= 8, ds |= 16, ds |= 32, ds |= 131072;
        const xs = ss.currentChunk.samples[1] ?? ss.currentChunk.samples[0],
          fs = {
            duration: xs.timescaleUnitsToNextSample,
            size: xs.size,
            flags: Cj(xs)
          };
        return as("tfhd", 0, 131128, [Ws(ss.track.id), Ws(fs.duration), Ws(fs.size), Ws(fs.flags)])
      },
      aj = ss => ((0, Xs.P)(ss.currentChunk), as("tfdt", 1, 0, [Hs(Kd(ss.currentChunk.startTimestamp, ss.timescale))])),
      lj = ss => {
        (0, Xs.P)(ss.currentChunk);
        const ds = ss.currentChunk.samples.map((ss => ss.timescaleUnitsToNextSample)),
          xs = ss.currentChunk.samples.map((ss => ss.size)),
          fs = ss.currentChunk.samples.map(Cj),
          Bs = ss.currentChunk.samples.map((ds => Kd(ds.timestamp - ds.decodeTimestamp, ss.timescale))),
          Gs = new Set(ds),
          Ys = new Set(xs),
          rs = new Set(fs),
          Es = new Set(Bs),
          qs = 2 === rs.size && fs[0] !== fs[1],
          Ns = Gs.size > 1,
          Ks = Ys.size > 1,
          ws = !qs && rs.size > 1,
          Ls = Es.size > 1 || [...Es].some((ss => 0 !== ss));
        let Vs = 0;
        return Vs |= 1, Vs |= 4 * +qs, Vs |= 256 * +Ns, Vs |= 512 * +Ks, Vs |= 1024 * +ws, Vs |= 2048 * +Ls, as("trun", 1, Vs, [Ws(ss.currentChunk.samples.length), Ws(ss.currentChunk.offset - ss.currentChunk.moofOffset || 0), qs ? Ws(fs[0]) : [], ss.currentChunk.samples.map(((ss, Gs) => [Ns ? Ws(ds[Gs]) : [], Ks ? Ws(xs[Gs]) : [], ws ? Ws(fs[Gs]) : [], Ls ? cs(Bs[Gs]) : []]))])
      },
      oj = ss => as("tfra", 1, 0, [Ws(ss.track.id), Ws(63), Ws(ss.finalizedChunks.length), ss.finalizedChunks.map((ds => [Hs(Kd(ds.samples[0].timestamp, ss.timescale)), Hs(ds.moofOffset), Ws(ds.trafIndex + 1), Ws(1), Ws(1)]))]),
      mj = () => as("mfro", 0, 0, [Ws(0)]),
      Ij = () => zs("vtte"),
      Qj = (ss, ds, xs, fs, Bs) => zs("vttc", void 0, [null !== Bs ? zs("vsid", [cs(Bs)]) : null, null !== xs ? zs("iden", [...Xs.Xc.encode(xs)]) : null, null !== ds ? zs("ctim", [...Xs.Xc.encode((0, is.h)(ds))]) : null, null !== fs ? zs("sttg", [...Xs.Xc.encode(fs)]) : null, zs("payl", [...Xs.Xc.encode(ss)])]),
      kj = ss => zs("vtta", [...Xs.Xc.encode(ss)]),
      Pj = ss => {
        const ds = [],
          xs = ss.format._options.metadataFormat ?? "auto",
          fs = ss.output._metadataTags;
        if ("mdir" === xs || "auto" === xs && !ss.isQuickTime) {
          const ss = Dj(fs);
          ss && ds.push(ss)
        } else if ("mdta" === xs) {
          const ss = sd(fs);
          ss && ds.push(ss)
        } else("udta" === xs || "auto" === xs && ss.isQuickTime) && nj(ds, ss.output._metadataTags);
        return 0 === ds.length ? null : zs("udta", void 0, ds)
      },
      nj = (ss, ds) => {
        for (const {
            key: xs,
            value: fs
          }
          of(0, Xs.bc)(ds)) switch (xs) {
          case "title":
            ss.push(Mj("\xa9nam", fs));
            break;
          case "description":
            ss.push(Mj("\xa9des", fs));
            break;
          case "artist":
            ss.push(Mj("\xa9ART", fs));
            break;
          case "album":
            ss.push(Mj("\xa9alb", fs));
            break;
          case "albumArtist":
            ss.push(Mj("albr", fs));
            break;
          case "genre":
            ss.push(Mj("\xa9gen", fs));
            break;
          case "date":
            ss.push(Mj("\xa9day", fs.toISOString().slice(0, 10)));
            break;
          case "comment":
            ss.push(Mj("\xa9cmt", fs));
            break;
          case "lyrics":
            ss.push(Mj("\xa9lyr", fs));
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
            (0, Xs.M)(xs)
        }
        if (ds.raw)
          for (const xs in ds.raw) {
            const fs = ds.raw[xs];
            null == fs || 4 !== xs.length || ss.some((ss => ss.type === xs)) || ("string" === typeof fs ? ss.push(Mj(xs, fs)) : fs instanceof Uint8Array && ss.push(zs(xs, Array.from(fs))))
          }
      },
      Mj = (ss, ds) => {
        const xs = Xs.Xc.encode(ds);
        return zs(ss, [Rs(xs.length), Rs(Yd("und")), Array.from(xs)])
      },
      tj = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      hj = (ss, ds) => {
        const xs = [];
        for (const {
            key: fs,
            value: Bs
          }
          of(0, Xs.bc)(ss)) switch (fs) {
          case "title":
            xs.push({
              key: ds ? "title" : "\xa9nam",
              value: jd(Bs)
            });
            break;
          case "description":
            xs.push({
              key: ds ? "description" : "\xa9des",
              value: jd(Bs)
            });
            break;
          case "artist":
            xs.push({
              key: ds ? "artist" : "\xa9ART",
              value: jd(Bs)
            });
            break;
          case "album":
            xs.push({
              key: ds ? "album" : "\xa9alb",
              value: jd(Bs)
            });
            break;
          case "albumArtist":
            xs.push({
              key: ds ? "album_artist" : "aART",
              value: jd(Bs)
            });
            break;
          case "comment":
            xs.push({
              key: ds ? "comment" : "\xa9cmt",
              value: jd(Bs)
            });
            break;
          case "genre":
            xs.push({
              key: ds ? "genre" : "\xa9gen",
              value: jd(Bs)
            });
            break;
          case "beatsPerMinute":
            ds || xs.push({
              key: "tmpo",
              value: zs("data", [Ws(21), Ws(0), Rs(Bs)])
            });
            break;
          case "lyrics":
            xs.push({
              key: ds ? "lyrics" : "\xa9lyr",
              value: jd(Bs)
            });
            break;
          case "date":
            xs.push({
              key: ds ? "date" : "\xa9day",
              value: jd(Bs.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const ss of Bs) "coverFront" === ss.kind && xs.push({
              key: "covr",
              value: zs("data", [Ws(tj[ss.mimeType] ?? 0), Ws(0), Array.from(ss.data)])
            });
            break;
          case "trackNumber":
            if (ds) {
              const ds = void 0 !== ss.tracksTotal ? `${Bs}/${ss.tracksTotal}` : Bs.toString();
              xs.push({
                key: "track",
                value: jd(ds)
              })
            } else xs.push({
              key: "trkn",
              value: zs("data", [Ws(0), Ws(0), Rs(0), Rs(Bs), Rs(ss.tracksTotal ?? 0), Rs(0)])
            });
            break;
          case "discNumber":
            ds || xs.push({
              key: "disc",
              value: zs("data", [Ws(0), Ws(0), Rs(0), Rs(Bs), Rs(ss.discsTotal ?? 0), Rs(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, Xs.M)(fs)
        }
        if (ss.raw)
          for (const fs in ss.raw) {
            const Bs = ss.raw[fs];
            null == Bs || !ds && 4 !== fs.length || xs.some((ss => ss.key === fs)) || ("string" === typeof Bs ? xs.push({
              key: fs,
              value: jd(Bs)
            }) : Bs instanceof Uint8Array ? xs.push({
              key: fs,
              value: zs("data", [Ws(0), Ws(0), Array.from(Bs)])
            }) : Bs instanceof ws.i && xs.push({
              key: fs,
              value: zs("data", [Ws(tj[Bs.mimeType] ?? 0), Ws(0), Array.from(Bs.data)])
            }))
          }
        return xs
      },
      Dj = ss => {
        const ds = hj(ss, !1);
        return 0 === ds.length ? null : as("meta", 0, 0, void 0, [sj(!1, "mdir", "", "appl"), zs("ilst", void 0, ds.map((ss => zs(ss.key, void 0, [ss.value]))))])
      },
      sd = ss => {
        const ds = hj(ss, !0);
        return 0 === ds.length ? null : zs("meta", void 0, [sj(!1, "mdta", ""), as("keys", 0, 0, [Ws(ds.length)], ds.map((ss => zs("mdta", [...Xs.Xc.encode(ss.key)])))), zs("ilst", void 0, ds.map(((ss, ds) => {
          const xs = String.fromCharCode(...Ws(ds + 1));
          return zs(xs, void 0, [ss.value])
        })))])
      },
      jd = ss => zs("data", [Ws(1), Ws(0), ...Xs.Xc.encode(ss)]),
      dd = (ss, ds) => {
        switch (ss) {
          case "avc":
            return ds.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return ds
        }
      },
      xd = {
        avc: ss => ss.info.decoderConfig && zs("avcC", [...(0, Xs.ed)(ss.info.decoderConfig.description)]),
        hevc: ss => ss.info.decoderConfig && zs("hvcC", [...(0, Xs.ed)(ss.info.decoderConfig.description)]),
        vp8: qj,
        vp9: qj,
        av1: ss => zs("av1C", (0, Bs.I)(ss.info.decoderConfig.codec)),
        prores: null
      },
      fd = (ss, ds, xs) => {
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
            return ds
        }
        if (xs) switch (ss) {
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
      Jd = (ss, ds) => {
        switch (ss) {
          case "aac":
          case "mp3":
          case "vorbis":
            return Kj;
          case "opus":
            return Fj;
          case "flac":
            return ij;
          case "ac3":
            return pj;
          case "eac3":
            return uj;
          case "dts":
            return gj
        }
        if (ds) switch (ss) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return wj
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
            return Oj
        }
        return null
      },
      Bd = {
        webvtt: "wvtt"
      },
      Gd = {
        webvtt: ss => zs("vttC", [...Xs.Xc.encode(ss.info.config.description)])
      },
      Yd = ss => {
        (0, Xs.P)(3 === ss.length);
        let ds = 0;
        for (let xs = 0; xs < 3; xs++) ds <<= 5, ds += ss.charCodeAt(xs) - 96;
        return ds
      };
    var Xd = xs(43351),
      rd = xs(43358);
    const Ed = ss => {
        const ds = ss.filePos,
          xs = qs(ss, 9),
          fs = new Fs.c(xs);
        if (4095 !== fs.readBits(12)) return null;
        fs.skipBits(1);
        if (0 !== fs.readBits(2)) return null;
        const Bs = fs.readBits(1),
          Gs = fs.readBits(2) + 1,
          Ys = fs.readBits(4);
        if (15 === Ys) return null;
        fs.skipBits(1);
        const Xs = fs.readBits(3);
        if (0 === Xs) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        fs.skipBits(1), fs.skipBits(1), fs.skipBits(1), fs.skipBits(1);
        const rs = fs.readBits(13);
        fs.skipBits(11);
        const Es = fs.readBits(2) + 1;
        if (1 !== Es) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let Ns = null;
        return 1 === Bs ? ss.filePos -= 2 : Ns = fs.readBits(16), {
          objectType: Gs,
          samplingFrequencyIndex: Ys,
          channelConfiguration: Xs,
          frameLength: rs,
          numberOfAacFrames: Es,
          crcCheck: Ns,
          startPos: ds
        }
      },
      qd = 57600,
      Nd = ss => {
        const ds = {},
          xs = ss.track;
        return void 0 !== xs.metadata.name && (ds.name = xs.metadata.name), ds
      },
      Kd = function(ss, ds) {
        const xs = ss * ds;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(xs) : xs
      },
      wd = ss => {
        if (0 === ss.samples.length) return 0;
        let ds = 1 / 0,
          xs = -1 / 0;
        for (let fs = 0; fs < ss.samples.length; fs++) {
          const Bs = ss.samples[fs];
          Bs.timestamp < ds && (ds = Bs.timestamp), Bs.timestamp + Bs.duration > xs && (xs = Bs.timestamp + Bs.duration)
        }
        return ds === 1 / 0 ? 0 : xs - ds
      };
    class Ld extends Ls {
      constructor(ss, ds) {
        super(ss), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new rd.c, this.auxWriter = new Xd.e(this.auxTarget, !1), this.auxBoxWriter = new ps(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, Xs.yc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = ds, this.formatOptions = {
          ...ds._options
        }, this.isQuickTime = ds instanceof ld, this.isCmaf = ds instanceof zd, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (ds instanceof zd ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const ss = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((ss => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : ss instanceof rd.c)), this.boxWriter = new ps(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof rd.c && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const ss = await this.output._getInitTarget(),
            ds = new Xd.e(ss, !0);
          ds.start(), this.initWriter = ds, this.initBoxWriter = new ps(ds)
        }
        const ds = this.output.tracks.some((ss => ss.isVideoTrack() && "avc" === ss.source._codec));
        {
          const ss = this.initBoxWriter ?? this.boxWriter;
          if ((0, Xs.P)(ss), this.formatOptions.onFtyp && ss.writer.startTrackingWrites(), ss.writeBox((ss => {
              const ds = 512;
              return ss.isQuickTime ? zs("ftyp", [Cs("qt  "), Ws(ds), Cs("qt  ")]) : ss.fragmented ? ss.cmaf ? zs("ftyp", [Cs("iso5"), Ws(ds), Cs("iso5"), Cs("iso6"), Cs("mp41"), Cs("cmfc"), Cs("dash")]) : zs("ftyp", [Cs("iso5"), Ws(ds), Cs("iso5"), Cs("iso6"), Cs("mp41")]) : zs("ftyp", [Cs("isom"), Ws(ds), Cs("isom"), ss.holdsAvc ? Cs("avc1") : [], Cs("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: ds,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: ds,
              start: xs
            } = ss.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(ds, xs)
          }
          this.ftypSize = ss.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const xs of this.output.tracks)
            if (void 0 === xs.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, Xs.P)(this.writer), (0, Xs.P)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = ms(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const xs of this.output.tracks) xs.isVideoTrack() && xs.metadata.decoderConfig ? this.getVideoTrackData(xs, xs.metadata.primingPacket ?? null, {
          decoderConfig: xs.metadata.decoderConfig
        }) : xs.isAudioTrack() && xs.metadata.decoderConfig && this.getAudioTrackData(xs, xs.metadata.primingPacket ?? null, {
          decoderConfig: xs.metadata.decoderConfig
        });
        ss()
      }
      allTracksAreKnown() {
        for (const ss of this.output.tracks)
          if (!ss.source._closed && !this.trackDatas.some((ds => ds.track === ss))) return !1;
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
          let ds = (ss.hasVideo ? "video/" : ss.hasAudio ? "audio/" : "application/") + (ss.isQuickTime ? "quicktime" : "mp4");
          ss.codecStrings.length > 0 && (ds += `; codecs="${[...new Set(ss.codecStrings)].join(", ")}"`);
          return ds
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((ss => "video" === ss.type)),
          hasAudio: this.trackDatas.some((ss => "audio" === ss.type)),
          codecStrings: ss
        })
      }
      getVideoTrackData(ss, ds, xs) {
        const fs = this.trackDatas.find((ds => ds.track === ss));
        if (fs) return fs;
        (0, Bs.X)(xs, ss.source._codec), (0, Xs.P)(xs), (0, Xs.P)(xs.decoderConfig);
        const Gs = {
          ...xs.decoderConfig
        };
        (0, Xs.P)(void 0 !== Gs.codedWidth), (0, Xs.P)(void 0 !== Gs.codedHeight);
        let Ys = !1;
        if ("avc" !== ss.source._codec || Gs.description) {
          if ("hevc" === ss.source._codec && !Gs.description) {
            if (!ds) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const ss = (0, Vs.J)(ds.data);
            if (!ss) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Gs.description = (0, Vs.lb)(ss), Ys = !0
          }
        } else {
          if (!ds) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const ss = (0, Vs.G)(ds.data);
          if (!ss) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Gs.description = (0, Vs.kb)(ss), Ys = !0
        }
        const rs = (0, Xs.ib)(1 / (ss.metadata.frameRate ?? qd), 1e6).den,
          Es = Gs.displayAspectWidth,
          qs = Gs.displayAspectHeight,
          Ns = void 0 === Es || void 0 === qs ? {
            num: 1,
            den: 1
          } : (0, Xs.Uc)({
            num: Es * Gs.codedHeight,
            den: qs * Gs.codedWidth
          }),
          Ks = "ap4h" === Gs.codec || "ap4x" === Gs.codec,
          ws = {
            muxer: this,
            track: ss,
            type: "video",
            info: {
              width: Gs.codedWidth,
              height: Gs.codedHeight,
              pixelAspectRatio: Ns,
              decoderConfig: Gs,
              requiresAnnexBTransformation: Ys,
              hasAlphaChannel: Ks
            },
            timescale: rs,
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
        return this.trackDatas.push(ws), this.trackDatas.sort(((ss, ds) => ss.track.id - ds.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), ws
      }
      getAudioTrackData(ss, ds, xs) {
        const Gs = this.trackDatas.find((ds => ds.track === ss));
        if (Gs) return Gs;
        (0, Bs.R)(xs, ss.source._codec), (0, Xs.P)(xs), (0, Xs.P)(xs.decoderConfig);
        const Ys = {
          ...xs.decoderConfig
        };
        let Es = !1;
        if ("aac" === ss.source._codec && !Ys.description) {
          if (!ds) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ss = Ed(rs.tempFromBytes(ds.data));
          if (!ss) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const xs = fs.d[ss.samplingFrequencyIndex],
            Bs = fs.c[ss.channelConfiguration];
          if (void 0 === xs || void 0 === Bs) throw new Error("Invalid ADTS frame header.");
          Ys.description = (0, fs.f)({
            objectType: ss.objectType,
            outputSampleRate: xs,
            outputNumberOfChannels: Bs
          }), Es = !0
        }
        if (!ds) {
          if ("ac3" === ss.source._codec || "eac3" === ss.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === ss.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const qs = {
          muxer: this,
          track: ss,
          type: "audio",
          info: {
            numberOfChannels: xs.decoderConfig.numberOfChannels,
            sampleRate: xs.decoderConfig.sampleRate,
            decoderConfig: Ys,
            requiresPcmTransformation: !this.isFragmented && Bs.n.includes(ss.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: Es,
            primingPacket: ds
          },
          timescale: Ys.sampleRate,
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
        return this.trackDatas.push(qs), this.trackDatas.sort(((ss, ds) => ss.track.id - ds.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), qs
      }
      getSubtitleTrackData(ss, ds) {
        const xs = this.trackDatas.find((ds => ds.track === ss));
        if (xs) return xs;
        (0, Bs.V)(ds), (0, Xs.P)(ds), (0, Xs.P)(ds.config);
        const fs = {
          muxer: this,
          track: ss,
          type: "subtitle",
          info: {
            config: ds.config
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
        return this.trackDatas.push(fs), this.trackDatas.sort(((ss, ds) => ss.track.id - ds.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), fs
      }
      async addEncodedVideoPacket(ss, ds, xs) {
        const fs = await this.mutex.acquire();
        try {
          const fs = this.getVideoTrackData(ss, ds, xs);
          let Bs = ds.data;
          if (fs.info.requiresAnnexBTransformation) {
            const ss = [...(0, Vs.T)(Bs)].map((ss => Bs.subarray(ss.offset, ss.offset + ss.length)));
            if (0 === ss.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            Bs = (0, Vs.u)(ss, 4)
          }
          this.validateTimestamp(fs.track, ds.timestamp, "key" === ds.type);
          const Gs = this.createSampleForTrack(fs, Bs, ds.timestamp, ds.duration, ds.type);
          await this.registerSample(fs, Gs)
        } finally {
          fs()
        }
      }
      async addEncodedAudioPacket(ss, ds, xs) {
        const fs = await this.mutex.acquire();
        try {
          const fs = this.getAudioTrackData(ss, ds, xs);
          let Gs = ds.data;
          if (fs.info.requiresAdtsStripping) {
            const ss = Ed(rs.tempFromBytes(Gs));
            if (!ss) throw new Error("Expected ADTS frame, didn't get one.");
            const ds = null === ss.crcCheck ? 7 : 9;
            Gs = Gs.subarray(ds)
          }
          this.validateTimestamp(fs.track, ds.timestamp, "key" === ds.type);
          let Ys = ds.timestamp,
            Xs = ds.duration;
          if (fs.info.requiresPcmTransformation) {
            const ss = (0, Bs.Q)(fs.info.decoderConfig.codec).sampleSize * fs.info.numberOfChannels;
            if (Xs = Gs.byteLength / ss / fs.info.sampleRate, null !== fs.info.expectedNextPcmPacketTimestamp) {
              const ss = Ys - fs.info.expectedNextPcmPacketTimestamp;
              if (ss < .01) Ys = fs.info.expectedNextPcmPacketTimestamp;
              else {
                const ds = await this.padWithSilence(fs, fs.info.expectedNextPcmPacketTimestamp, ss);
                Ys = fs.info.expectedNextPcmPacketTimestamp + ds
              }
            }
            fs.info.expectedNextPcmPacketTimestamp = Ys + Xs
          }
          const Es = this.createSampleForTrack(fs, Gs, Ys, Xs, ds.type);
          await this.registerSample(fs, Es)
        } finally {
          fs()
        }
      }
      async padWithSilence(ss, ds, xs) {
        const fs = Kd(xs, ss.timescale);
        if (xs = fs / ss.timescale, fs > 0) {
          const {
            sampleSize: Gs,
            silentValue: Ys
          } = (0, Bs.Q)(ss.info.decoderConfig.codec), Xs = fs * ss.info.numberOfChannels, rs = new Uint8Array(Gs * Xs).fill(Ys), Es = this.createSampleForTrack(ss, new Uint8Array(rs.buffer), ds, xs, "key");
          await this.registerSample(ss, Es)
        }
        return xs
      }
      async addSubtitleCue(ss, ds, xs) {
        const fs = await this.mutex.acquire();
        try {
          const fs = this.getSubtitleTrackData(ss, xs);
          this.validateTimestamp(fs.track, ds.timestamp, !0), "webvtt" === ss.source._codec && (fs.cueQueue.push(ds), await this.processWebVTTCues(fs, ds.timestamp))
        } finally {
          fs()
        }
      }
      async processWebVTTCues(ss, ds) {
        for (; ss.cueQueue.length > 0;) {
          ss.lastCueEndTimestamp ??= Math.min(0, ss.cueQueue[0].timestamp);
          const xs = new Set([]);
          for (const Es of ss.cueQueue)(0, Xs.P)(Es.timestamp <= ds), (0, Xs.P)(ss.lastCueEndTimestamp <= Es.timestamp + Es.duration), xs.add(Math.max(Es.timestamp, ss.lastCueEndTimestamp)), xs.add(Es.timestamp + Es.duration);
          const fs = [...xs].sort(((ss, ds) => ss - ds)),
            Bs = fs[0],
            Gs = fs[1] ?? Bs;
          if (ds < Gs) break;
          if (ss.lastCueEndTimestamp < Bs) {
            this.auxWriter.seek(0);
            const ds = Ij();
            this.auxBoxWriter.writeBox(ds);
            const xs = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              fs = this.createSampleForTrack(ss, xs, ss.lastCueEndTimestamp, Bs - ss.lastCueEndTimestamp, "key");
            await this.registerSample(ss, fs), ss.lastCueEndTimestamp = Bs
          }
          this.auxWriter.seek(0);
          for (let ds = 0; ds < ss.cueQueue.length; ds++) {
            const xs = ss.cueQueue[ds];
            if (xs.timestamp >= Gs) break;
            is.l.lastIndex = 0;
            const fs = is.l.test(xs.text),
              Ys = xs.timestamp + xs.duration;
            let Xs = ss.cueToSourceId.get(xs);
            if (void 0 === Xs && Gs < Ys && (Xs = ss.nextSourceId++, ss.cueToSourceId.set(xs, Xs)), xs.notes) {
              const ss = kj(xs.notes);
              this.auxBoxWriter.writeBox(ss)
            }
            const rs = Qj(xs.text, fs ? Bs : null, xs.identifier ?? null, xs.settings ?? null, Xs ?? null);
            this.auxBoxWriter.writeBox(rs), Ys === Gs && ss.cueQueue.splice(ds--, 1)
          }
          const Ys = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            rs = this.createSampleForTrack(ss, Ys, Bs, Gs - Bs, "key");
          await this.registerSample(ss, rs), ss.lastCueEndTimestamp = Gs
        }
      }
      createSampleForTrack(ss, ds, xs, fs, Bs) {
        return {
          timestamp: xs,
          decodeTimestamp: xs,
          duration: fs,
          data: ds,
          size: ds.byteLength,
          type: Bs,
          timescaleUnitsToNextSample: Kd(fs, ss.timescale)
        }
      }
      processTimestamps(ss, ds) {
        if (0 === ss.timestampProcessingQueue.length) return;
        if ("audio" === ss.type && ss.info.requiresPcmTransformation) {
          (0, Xs.P)(!this.isFragmented), ss.startTimestampOffset ??= ss.timestampProcessingQueue[0].timestamp;
          let ds = 0;
          for (let xs = 0; xs < ss.timestampProcessingQueue.length; xs++) {
            const fs = ss.timestampProcessingQueue[xs];
            ds += Kd(fs.duration, ss.timescale)
          }
          if (0 === ss.timeToSampleTable.length) ss.timeToSampleTable.push({
            sampleCount: ds,
            sampleDelta: 1
          });
          else {
            (0, Xs.fc)(ss.timeToSampleTable).sampleCount += ds
          }
          return void(ss.timestampProcessingQueue.length = 0)
        }
        const xs = ss.timestampProcessingQueue.map((ss => ss.timestamp)).sort(((ss, ds) => ss - ds));
        this.isFragmented ? ss.startTimestampOffset ??= Math.min(xs[0], 0) : ss.startTimestampOffset ??= xs[0];
        for (let fs = 0; fs < ss.timestampProcessingQueue.length; fs++) {
          const ds = ss.timestampProcessingQueue[fs];
          ds.decodeTimestamp = xs[fs];
          const Bs = Kd(ds.timestamp - ds.decodeTimestamp, ss.timescale),
            Gs = Kd(ds.duration, ss.timescale);
          if (null !== ss.lastTimescaleUnits) {
            (0, Xs.P)(ss.lastSample);
            const xs = Kd(ds.decodeTimestamp, ss.timescale, !1),
              fs = Math.round(xs - ss.lastTimescaleUnits);
            if ((0, Xs.P)(fs >= 0), ss.lastTimescaleUnits += fs, ss.lastSample.timescaleUnitsToNextSample = fs, !this.isFragmented) {
              let ds = (0, Xs.fc)(ss.timeToSampleTable);
              if ((0, Xs.P)(ds), 1 === ds.sampleCount) {
                ds.sampleDelta = fs;
                const xs = ss.timeToSampleTable[ss.timeToSampleTable.length - 2];
                xs && xs.sampleDelta === fs && (xs.sampleCount++, ss.timeToSampleTable.pop(), ds = xs)
              } else ds.sampleDelta !== fs && (ds.sampleCount--, ss.timeToSampleTable.push(ds = {
                sampleCount: 1,
                sampleDelta: fs
              }));
              ds.sampleDelta === Gs ? ds.sampleCount++ : ss.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Gs
              });
              const xs = (0, Xs.fc)(ss.compositionTimeOffsetTable);
              (0, Xs.P)(xs), xs.sampleCompositionTimeOffset === Bs ? xs.sampleCount++ : ss.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: Bs
              })
            }
          } else ss.lastTimescaleUnits = Kd(ds.decodeTimestamp, ss.timescale, !1), this.isFragmented || (ss.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Gs
          }), ss.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: Bs
          }));
          ss.lastSample = ds
        }
        if (ss.timestampProcessingQueue.length = 0, (0, Xs.P)(ss.lastSample), (0, Xs.P)(null !== ss.lastTimescaleUnits), void 0 !== ds && 0 === ss.lastSample.timescaleUnitsToNextSample) {
          (0, Xs.P)("key" === ds.type);
          const xs = Kd(ds.timestamp, ss.timescale, !1),
            fs = Math.round(xs - ss.lastTimescaleUnits);
          ss.lastSample.timescaleUnitsToNextSample = fs
        }
      }
      async registerSample(ss, ds) {
        "key" === ds.type && this.processTimestamps(ss, ds), ss.timestampProcessingQueue.push(ds), this.isFragmented ? (ss.sampleQueue.push(ds), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(ss, ds) : await this.addSampleToTrack(ss, ds)
      }
      async addSampleToTrack(ss, ds) {
        if (!this.isFragmented && (ss.samples.push(ds), "reserve" === this.fastStart)) {
          const ds = ss.track.metadata.maximumPacketCount;
          if ((0, Xs.P)(void 0 !== ds), ss.samples.length > ds) throw new Error(`Track #${ss.track.id} has already reached the maximum packet count (${ds}). Either add less packets or increase the maximum packet count.`)
        }
        let xs = !1;
        if (ss.currentChunk) {
          ss.currentChunk.startTimestamp = Math.min(ss.currentChunk.startTimestamp, ds.timestamp);
          const fs = ds.timestamp - ss.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const Bs = this.trackDatas.every((xs => {
              if (ss === xs) return "key" === ds.type;
              const fs = xs.sampleQueue[0];
              return fs ? "key" === fs.type : xs.closed
            }));
            fs >= this.minimumFragmentDuration && Bs && ds.timestamp > this.maxWrittenTimestamp && (xs = !0, await this.finalizeFragment())
          } else xs = fs >= .5
        } else xs = !0;
        xs && (ss.currentChunk && await this.finalizeCurrentChunk(ss), ss.currentChunk = {
          startTimestamp: ds.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, Xs.P)(ss.currentChunk), ss.currentChunk.samples.push(ds), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, ds.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, ds.timestamp + ds.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, ds.timestamp))
      }
      async finalizeCurrentChunk(ss) {
        if ((0, Xs.P)(!this.isFragmented), (0, Xs.P)(this.writer), !ss.currentChunk) return;
        ss.finalizedChunks.push(ss.currentChunk), this.finalizedChunks.push(ss.currentChunk);
        let ds = ss.currentChunk.samples.length;
        if ("audio" === ss.type && ss.info.requiresPcmTransformation && (ds = ss.currentChunk.samples.reduce(((ds, xs) => ds + Kd(xs.duration, ss.timescale)), 0)), 0 !== ss.compactlyCodedChunkTable.length && (0, Xs.fc)(ss.compactlyCodedChunkTable).samplesPerChunk === ds || ss.compactlyCodedChunkTable.push({
            firstChunk: ss.finalizedChunks.length,
            samplesPerChunk: ds
          }), "in-memory" !== this.fastStart) {
          ss.currentChunk.offset = this.writer.getPos();
          for (const ds of ss.currentChunk.samples)(0, Xs.P)(ds.data), this.writer.write(ds.data), ds.data = null;
          await this.writer.flush()
        } else ss.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, Xs.P)(this.isFragmented), ss || this.allTracksAreKnown()) ss: for (;;) {
          let ds = null,
            xs = 1 / 0;
          for (const Bs of this.trackDatas) {
            if (!ss && 0 === Bs.sampleQueue.length && !Bs.closed) break ss;
            Bs.sampleQueue.length > 0 && Bs.sampleQueue[0].timestamp < xs && (ds = Bs, xs = Bs.sampleQueue[0].timestamp)
          }
          if (!ds) break;
          const fs = ds.sampleQueue.shift();
          await this.addSampleToTrack(ds, fs)
        }
      }
      async finalizeFragment() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, Xs.P)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const ss = this.initBoxWriter ?? this.boxWriter;
          (0, Xs.P)(ss), this.formatOptions.onMoov && ss.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const ds = Is(this);
          if (ss.writeBox(ds), this.formatOptions.onMoov) {
            const {
              data: ds,
              start: xs
            } = ss.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ds, xs)
          }
          if (this.isCmaf) {
            (0, Xs.P)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new ps(this.writer);
            const ss = this.boxWriter.measureBox(ls()),
              ds = this.boxWriter.measureBox(os(this, 0));
            this.segmentHeaderSize = ss + ds, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, Xs.P)(this.writer), (0, Xs.P)(this.boxWriter);
        const ds = this.trackDatas.filter((ss => ss.currentChunk));
        if (0 === ds.length) return void(ss && await this.writer.flush());
        const xs = this.nextFragmentNumber++,
          fs = yj(xs, ds),
          Bs = this.writer.getPos(),
          Gs = Bs + this.boxWriter.measureBox(fs);
        let Ys = Gs + 8,
          rs = 1 / 0;
        for (let ws = 0; ws < ds.length; ws++) {
          const ss = ds[ws];
          (0, Xs.P)(ss.currentChunk), (0, Xs.P)(null !== ss.startTimestampOffset), ss.currentChunk.offset = Ys, ss.currentChunk.moofOffset = Bs, ss.currentChunk.trafIndex = ws, ss.currentChunk.startTimestamp -= ss.startTimestampOffset;
          for (const ds of ss.currentChunk.samples) Ys += ds.size, ds.timestamp -= ss.startTimestampOffset, ds.decodeTimestamp -= ss.startTimestampOffset;
          rs = Math.min(rs, ss.currentChunk.startTimestamp)
        }
        const Es = Ys - Gs,
          qs = Es >= 2 ** 32;
        if (qs)
          for (const Xs of ds) Xs.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const Ns = yj(xs, ds);
        if (this.boxWriter.writeBox(Ns), this.formatOptions.onMoof) {
          const {
            data: ss,
            start: ds
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(ss, ds, rs)
        }(0, Xs.P)(this.writer.getPos() === Gs), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const Ks = ms(qs);
        Ks.size = Es, this.boxWriter.writeBox(Ks), this.writer.seek(Gs + (qs ? 16 : 8));
        for (const Xs of ds)
          for (const ss of Xs.currentChunk.samples) this.writer.write(ss.data), ss.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: ss,
            start: ds
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(ss, ds)
        }
        for (const Xs of ds) Xs.finalizedChunks.push(Xs.currentChunk), this.finalizedChunks.push(Xs.currentChunk), Xs.currentChunk = null;
        ss && await this.writer.flush()
      }
      async registerSampleFastStartReserve(ss, ds) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(ss, ds)) : ss.sampleQueue.push(ds)
      }
      async createFastStartReserveMdat() {
        (0, Xs.P)(this.writer), (0, Xs.P)(this.boxWriter), this.ensureOneEnabledTrack();
        const ss = Is(this),
          ds = this.boxWriter.measureBox(ss) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, Xs.P)(null !== this.ftypSize), this.writer.seek(this.ftypSize + ds), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = ms(!0), this.boxWriter.writeBox(this.mdat);
        for (const xs of this.trackDatas) {
          for (const ss of xs.sampleQueue) await this.addSampleToTrack(xs, ss);
          xs.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, Xs.P)("reserve" === this.fastStart);
        let ss = 0;
        for (const ds of this.trackDatas) {
          const xs = ds.track.metadata.maximumPacketCount;
          (0, Xs.P)(void 0 !== xs), ss += 8 * Math.ceil(2 / 3 * xs), ss += 4 * xs, ss += 8 * Math.ceil(2 / 3 * xs), ss += 12 * Math.ceil(2 / 3 * xs), ss += 4 * xs, ss += 8 * xs
        }
        return ss
      }
      async onTrackClose(ss) {
        const ds = await this.mutex.acquire(),
          xs = this.trackDatas.find((ds => ds.track === ss));
        xs && (xs.closed = !0, "subtitle" === xs.type && "webvtt" === ss.source._codec && await this.processWebVTTCues(xs, 1 / 0), this.processTimestamps(xs)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), ds()
      }
      ensureOneEnabledTrack() {
        for (const ss of ["video", "audio", "subtitle"]) {
          const ds = this.trackDatas.filter((ds => ds.type === ss));
          if (0 === ds.length) continue;
          if (!ds.some((ss => !1 !== ss.track.metadata.disposition?.default))) {
            const ss = ds[0];
            ss.track.metadata.disposition = {
              ...ss.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, Xs.P)(this.isFragmented);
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
        for (const xs of this.trackDatas) xs.closed = !0, "subtitle" === xs.type && "webvtt" === xs.track.source._codec && await this.processWebVTTCues(xs, 1 / 0), this.processTimestamps(xs);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const xs of this.trackDatas) {
            await this.finalizeCurrentChunk(xs);
            const ss = wd(xs);
            if (ss > 0) {
              let ds = 0;
              for (const ss of xs.samples) ds += ss.size;
              xs.avgBitrate = Math.round(8 * ds / ss)
            } else xs.avgBitrate = 0;
            let ds = 0,
              fs = 0,
              Bs = 0;
            for (let Gs = 0; Gs < xs.samples.length; Gs++) {
              const ss = xs.samples[Gs];
              for (fs += ss.size; ss.decodeTimestamp - xs.samples[ds].decodeTimestamp >= 1;) fs -= xs.samples[ds].size, ds++;
              Bs = Math.max(Bs, fs)
            }
            if (xs.maxBitrate = 8 * Bs, null !== xs.startTimestampOffset)
              for (let Gs = 0; Gs < xs.samples.length; Gs++) {
                const ss = xs.samples[Gs];
                ss.timestamp -= xs.startTimestampOffset, ss.decodeTimestamp -= xs.startTimestampOffset
              }
          }
        if ((0, Xs.P)(this.writer), (0, Xs.P)(this.boxWriter), "in-memory" === this.fastStart) {
          let ss;
          this.mdat = ms(!1);
          for (let xs = 0; xs < 2; xs++) {
            const ds = Is(this),
              xs = this.boxWriter.measureBox(ds);
            ss = this.boxWriter.measureBox(this.mdat);
            let fs = this.writer.getPos() + xs + ss;
            for (const Bs of this.finalizedChunks) {
              Bs.offset = fs;
              for (const {
                  data: ds
                }
                of Bs.samples)(0, Xs.P)(ds), fs += ds.byteLength, ss += ds.byteLength
            }
            if (fs < 2 ** 32) break;
            ss >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const ds = Is(this);
          if (this.boxWriter.writeBox(ds), this.formatOptions.onMoov) {
            const {
              data: ss,
              start: ds
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ss, ds)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = ss, this.boxWriter.writeBox(this.mdat);
          for (const xs of this.finalizedChunks)
            for (const ss of xs.samples)(0, Xs.P)(ss.data), this.writer.write(ss.data), ss.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: ss,
              start: ds
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ss, ds)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const ss = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(ls()), this.boxWriter.writeBox(os(this, ss))
          } else {
            const ss = this.writer.getPos(),
              xs = (ds = this.trackDatas, zs("mfra", void 0, [...ds.map(oj), mj()]));
            this.boxWriter.writeBox(xs);
            const fs = this.writer.getPos() - ss;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(fs)
          }
        else {
          (0, Xs.P)(this.mdat);
          const ss = this.boxWriter.offsets.get(this.mdat);
          (0, Xs.P)(void 0 !== ss);
          const ds = this.writer.getPos() - ss;
          if (this.mdat.size = ds, this.mdat.largeSize = ds >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: ss,
              start: ds
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ss, ds)
          }
          const xs = Is(this);
          if ("reserve" === this.fastStart) {
            (0, Xs.P)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(xs);
            const ss = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: ss
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(xs);
          if (this.formatOptions.onMoov) {
            const {
              data: ss,
              start: ds
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ss, ds)
          }
        }
        var ds;
        ss()
      }
    }
    class Vd {
      constructor(ss) {
        this.value = ss
      }
    }
    class Fd {
      constructor(ss) {
        this.value = ss
      }
    }
    class Od {
      constructor(ss) {
        this.value = ss
      }
    }
    class pd {
      constructor(ss) {
        this.value = ss
      }
    }
    var ud;
    ! function(ss) {
      ss[ss.EBML = 440786851] = "EBML", ss[ss.EBMLVersion = 17030] = "EBMLVersion", ss[ss.EBMLReadVersion = 17143] = "EBMLReadVersion", ss[ss.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", ss[ss.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", ss[ss.DocType = 17026] = "DocType", ss[ss.DocTypeVersion = 17031] = "DocTypeVersion", ss[ss.DocTypeReadVersion = 17029] = "DocTypeReadVersion", ss[ss.Void = 236] = "Void", ss[ss.Segment = 408125543] = "Segment", ss[ss.SeekHead = 290298740] = "SeekHead", ss[ss.Seek = 19899] = "Seek", ss[ss.SeekID = 21419] = "SeekID", ss[ss.SeekPosition = 21420] = "SeekPosition", ss[ss.Duration = 17545] = "Duration", ss[ss.Info = 357149030] = "Info", ss[ss.TimestampScale = 2807729] = "TimestampScale", ss[ss.MuxingApp = 19840] = "MuxingApp", ss[ss.WritingApp = 22337] = "WritingApp", ss[ss.Tracks = 374648427] = "Tracks", ss[ss.TrackEntry = 174] = "TrackEntry", ss[ss.TrackNumber = 215] = "TrackNumber", ss[ss.TrackUID = 29637] = "TrackUID", ss[ss.TrackType = 131] = "TrackType", ss[ss.FlagEnabled = 185] = "FlagEnabled", ss[ss.FlagDefault = 136] = "FlagDefault", ss[ss.FlagForced = 21930] = "FlagForced", ss[ss.FlagOriginal = 21934] = "FlagOriginal", ss[ss.FlagHearingImpaired = 21931] = "FlagHearingImpaired", ss[ss.FlagVisualImpaired = 21932] = "FlagVisualImpaired", ss[ss.FlagCommentary = 21935] = "FlagCommentary", ss[ss.FlagLacing = 156] = "FlagLacing", ss[ss.Name = 21358] = "Name", ss[ss.Language = 2274716] = "Language", ss[ss.LanguageBCP47 = 2274717] = "LanguageBCP47", ss[ss.CodecID = 134] = "CodecID", ss[ss.CodecPrivate = 25506] = "CodecPrivate", ss[ss.CodecDelay = 22186] = "CodecDelay", ss[ss.SeekPreRoll = 22203] = "SeekPreRoll", ss[ss.DefaultDuration = 2352003] = "DefaultDuration", ss[ss.Video = 224] = "Video", ss[ss.PixelWidth = 176] = "PixelWidth", ss[ss.PixelHeight = 186] = "PixelHeight", ss[ss.DisplayWidth = 21680] = "DisplayWidth", ss[ss.DisplayHeight = 21690] = "DisplayHeight", ss[ss.DisplayUnit = 21682] = "DisplayUnit", ss[ss.AlphaMode = 21440] = "AlphaMode", ss[ss.Audio = 225] = "Audio", ss[ss.SamplingFrequency = 181] = "SamplingFrequency", ss[ss.Channels = 159] = "Channels", ss[ss.BitDepth = 25188] = "BitDepth", ss[ss.SimpleBlock = 163] = "SimpleBlock", ss[ss.BlockGroup = 160] = "BlockGroup", ss[ss.Block = 161] = "Block", ss[ss.BlockAdditions = 30113] = "BlockAdditions", ss[ss.BlockMore = 166] = "BlockMore", ss[ss.BlockAdditional = 165] = "BlockAdditional", ss[ss.BlockAddID = 238] = "BlockAddID", ss[ss.BlockDuration = 155] = "BlockDuration", ss[ss.ReferenceBlock = 251] = "ReferenceBlock", ss[ss.Cluster = 524531317] = "Cluster", ss[ss.Timestamp = 231] = "Timestamp", ss[ss.Cues = 475249515] = "Cues", ss[ss.CuePoint = 187] = "CuePoint", ss[ss.CueTime = 179] = "CueTime", ss[ss.CueTrackPositions = 183] = "CueTrackPositions", ss[ss.CueTrack = 247] = "CueTrack", ss[ss.CueClusterPosition = 241] = "CueClusterPosition", ss[ss.Colour = 21936] = "Colour", ss[ss.MatrixCoefficients = 21937] = "MatrixCoefficients", ss[ss.TransferCharacteristics = 21946] = "TransferCharacteristics", ss[ss.Primaries = 21947] = "Primaries", ss[ss.Range = 21945] = "Range", ss[ss.Projection = 30320] = "Projection", ss[ss.ProjectionType = 30321] = "ProjectionType", ss[ss.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", ss[ss.ProjectionPosePitch = 30324] = "ProjectionPosePitch", ss[ss.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", ss[ss.Attachments = 423732329] = "Attachments", ss[ss.AttachedFile = 24999] = "AttachedFile", ss[ss.FileDescription = 18046] = "FileDescription", ss[ss.FileName = 18030] = "FileName", ss[ss.FileMediaType = 18016] = "FileMediaType", ss[ss.FileData = 18012] = "FileData", ss[ss.FileUID = 18094] = "FileUID", ss[ss.Chapters = 272869232] = "Chapters", ss[ss.Tags = 307544935] = "Tags", ss[ss.Tag = 29555] = "Tag", ss[ss.Targets = 25536] = "Targets", ss[ss.TargetTypeValue = 26826] = "TargetTypeValue", ss[ss.TargetType = 25546] = "TargetType", ss[ss.TagTrackUID = 25541] = "TagTrackUID", ss[ss.TagEditionUID = 25545] = "TagEditionUID", ss[ss.TagChapterUID = 25540] = "TagChapterUID", ss[ss.TagAttachmentUID = 25542] = "TagAttachmentUID", ss[ss.SimpleTag = 26568] = "SimpleTag", ss[ss.TagName = 17827] = "TagName", ss[ss.TagLanguage = 17530] = "TagLanguage", ss[ss.TagString = 17543] = "TagString", ss[ss.TagBinary = 17541] = "TagBinary", ss[ss.ContentEncodings = 28032] = "ContentEncodings", ss[ss.ContentEncoding = 25152] = "ContentEncoding", ss[ss.ContentEncodingOrder = 20529] = "ContentEncodingOrder", ss[ss.ContentEncodingScope = 20530] = "ContentEncodingScope", ss[ss.ContentCompression = 20532] = "ContentCompression", ss[ss.ContentCompAlgo = 16980] = "ContentCompAlgo", ss[ss.ContentCompSettings = 16981] = "ContentCompSettings", ss[ss.ContentEncryption = 20533] = "ContentEncryption"
    }(ud || (ud = {}));
    ud.EBML, ud.Segment, ud.SeekHead, ud.Info, ud.Cluster, ud.Tracks, ud.Cues, ud.Attachments, ud.Chapters, ud.Tags;
    const gd = ss => ss < 256 ? 1 : ss < 65536 ? 2 : ss < 1 << 24 ? 3 : ss < 2 ** 32 ? 4 : ss < 2 ** 40 ? 5 : 6,
      ed = ss => ss < 256n ? 1 : ss < 65536n ? 2 : ss < 1n << 24n ? 3 : ss < 1n << 32n ? 4 : ss < 1n << 40n ? 5 : ss < 1n << 48n ? 6 : ss < 1n << 56n ? 7 : 8,
      Rd = ss => ss >= -64 && ss < 64 ? 1 : ss >= -8192 && ss < 8192 ? 2 : ss >= -1048576 && ss < 1 << 20 ? 3 : ss >= -(1 << 27) && ss < 1 << 27 ? 4 : ss >= -(2 ** 34) && ss < 2 ** 34 ? 5 : 6;
    class Sd {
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
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gd(ss),
          xs = 0;
        switch (ds) {
          case 6:
            this.helperView.setUint8(xs++, ss / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(xs++, ss / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(xs++, ss >> 24);
          case 3:
            this.helperView.setUint8(xs++, ss >> 16);
          case 2:
            this.helperView.setUint8(xs++, ss >> 8);
          case 1:
            this.helperView.setUint8(xs++, ss);
            break;
          default:
            throw new Error("Bad unsigned int size " + ds)
        }
        this.writer.write(this.helper.subarray(0, xs))
      }
      writeUnsignedBigInt(ss) {
        let ds = 0;
        for (let xs = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ed(ss)) - 1; xs >= 0; xs--) this.helperView.setUint8(ds++, Number(ss >> BigInt(8 * xs) & 0xffn));
        this.writer.write(this.helper.subarray(0, ds))
      }
      writeSignedInt(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rd(ss);
        ss < 0 && (ss += 2 ** (8 * ds)), this.writeUnsignedInt(ss, ds)
      }
      writeVarInt(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (ss => {
            if (ss < 127) return 1;
            if (ss < 16383) return 2;
            if (ss < 2097151) return 3;
            if (ss < 268435455) return 4;
            if (ss < 2 ** 35 - 1) return 5;
            if (ss < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + ss)
          })(ss),
          xs = 0;
        switch (ds) {
          case 1:
            this.helperView.setUint8(xs++, 128 | ss);
            break;
          case 2:
            this.helperView.setUint8(xs++, 64 | ss >> 8), this.helperView.setUint8(xs++, ss);
            break;
          case 3:
            this.helperView.setUint8(xs++, 32 | ss >> 16), this.helperView.setUint8(xs++, ss >> 8), this.helperView.setUint8(xs++, ss);
            break;
          case 4:
            this.helperView.setUint8(xs++, 16 | ss >> 24), this.helperView.setUint8(xs++, ss >> 16), this.helperView.setUint8(xs++, ss >> 8), this.helperView.setUint8(xs++, ss);
            break;
          case 5:
            this.helperView.setUint8(xs++, 8 | ss / 2 ** 32 & 7), this.helperView.setUint8(xs++, ss >> 24), this.helperView.setUint8(xs++, ss >> 16), this.helperView.setUint8(xs++, ss >> 8), this.helperView.setUint8(xs++, ss);
            break;
          case 6:
            this.helperView.setUint8(xs++, 4 | ss / 2 ** 40 & 3), this.helperView.setUint8(xs++, ss / 2 ** 32 | 0), this.helperView.setUint8(xs++, ss >> 24), this.helperView.setUint8(xs++, ss >> 16), this.helperView.setUint8(xs++, ss >> 8), this.helperView.setUint8(xs++, ss);
            break;
          default:
            throw new Error("Bad EBML varint size " + ds)
        }
        this.writer.write(this.helper.subarray(0, xs))
      }
      writeAsciiString(ss) {
        this.writer.write(new Uint8Array(ss.split("").map((ss => ss.charCodeAt(0)))))
      }
      writeEBML(ss) {
        if (null !== ss)
          if (ss instanceof Uint8Array) this.writer.write(ss);
          else if (Array.isArray(ss))
          for (const ds of ss) this.writeEBML(ds);
        else if (this.offsets.set(ss, this.writer.getPos()), this.writeUnsignedInt(ss.id), Array.isArray(ss.data)) {
          const ds = this.writer.getPos(),
            xs = -1 === ss.size ? 1 : ss.size ?? 4; - 1 === ss.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + xs);
          const fs = this.writer.getPos();
          if (this.dataOffsets.set(ss, fs), this.writeEBML(ss.data), -1 !== ss.size) {
            const ss = this.writer.getPos() - fs,
              Bs = this.writer.getPos();
            this.writer.seek(ds), this.writeVarInt(ss, xs), this.writer.seek(Bs)
          }
        } else if ("number" === typeof ss.data) {
          const ds = ss.size ?? gd(ss.data);
          this.writeVarInt(ds), this.writeUnsignedInt(ss.data, ds)
        } else if ("bigint" === typeof ss.data) {
          const ds = ss.size ?? ed(ss.data);
          this.writeVarInt(ds), this.writeUnsignedBigInt(ss.data, ds)
        } else if ("string" === typeof ss.data) this.writeVarInt(ss.data.length), this.writeAsciiString(ss.data);
        else if (ss.data instanceof Uint8Array) this.writeVarInt(ss.data.byteLength, ss.size), this.writer.write(ss.data);
        else if (ss.data instanceof Vd) this.writeVarInt(4), this.writeFloat32(ss.data.value);
        else if (ss.data instanceof Fd) this.writeVarInt(8), this.writeFloat64(ss.data.value);
        else if (ss.data instanceof Od) {
          const ds = ss.size ?? Rd(ss.data.value);
          this.writeVarInt(ds), this.writeSignedInt(ss.data.value, ds)
        } else if (ss.data instanceof pd) {
          const ds = Xs.Xc.encode(ss.data.value);
          this.writeVarInt(ds.length), this.writer.write(ds)
        } else(0, Xs.M)(ss.data)
      }
    }
    const bd = {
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
    const Wd = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class cd extends Ls {
      constructor(ss, ds) {
        super(ss), this.trackDatas = [], this.allTracksKnown = (0, Xs.yc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = ds
      }
      async start() {
        const ss = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new Sd(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const ds of this.output.tracks) ds.isVideoTrack() && ds.metadata.decoderConfig ? this.getVideoTrackData(ds, ds.metadata.primingPacket ?? null, {
          decoderConfig: ds.metadata.decoderConfig
        }) : ds.isAudioTrack() && ds.metadata.decoderConfig && this.getAudioTrackData(ds, ds.metadata.primingPacket ?? null, {
          decoderConfig: ds.metadata.decoderConfig
        });
        ss()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const ss = {
          id: ud.EBML,
          data: [{
            id: ud.EBMLVersion,
            data: 1
          }, {
            id: ud.EBMLReadVersion,
            data: 1
          }, {
            id: ud.EBMLMaxIDLength,
            data: 4
          }, {
            id: ud.EBMLMaxSizeLength,
            data: 8
          }, {
            id: ud.DocType,
            data: this.format instanceof md ? "webm" : "matroska"
          }, {
            id: ud.DocTypeVersion,
            data: 4
          }, {
            id: ud.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(ss), this.format._options.onEbmlHeader) {
          const {
            data: ss,
            start: ds
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(ss, ds)
        }
      }
      maybeCreateSeekHead(ss) {
        if (this.format._options.appendOnly) return;
        const ds = new Uint8Array([28, 83, 187, 107]),
          xs = new Uint8Array([21, 73, 169, 102]),
          fs = new Uint8Array([22, 84, 174, 107]),
          Bs = new Uint8Array([25, 65, 164, 105]),
          Gs = new Uint8Array([18, 84, 195, 103]),
          Ys = {
            id: ud.SeekHead,
            data: [{
              id: ud.Seek,
              data: [{
                id: ud.SeekID,
                data: xs
              }, {
                id: ud.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: ud.Seek,
              data: [{
                id: ud.SeekID,
                data: fs
              }, {
                id: ud.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: ud.Seek,
              data: [{
                id: ud.SeekID,
                data: Bs
              }, {
                id: ud.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: ud.Seek,
              data: [{
                id: ud.SeekID,
                data: Gs
              }, {
                id: ud.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: ud.Seek,
              data: [{
                id: ud.SeekID,
                data: ds
              }, {
                id: ud.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = Ys
      }
      createSegmentInfo() {
        const ss = {
          id: ud.Duration,
          data: new Fd(0)
        };
        this.segmentDuration = ss;
        const ds = {
          id: ud.Info,
          data: [{
            id: ud.TimestampScale,
            data: 1e6
          }, {
            id: ud.MuxingApp,
            data: Os.d
          }, {
            id: ud.WritingApp,
            data: Os.d
          }, this.format._options.appendOnly ? null : ss]
        };
        this.segmentInfo = ds
      }
      createTracks() {
        const ss = {
          id: ud.Tracks,
          data: []
        };
        this.tracksElement = ss;
        for (const ds of this.trackDatas) {
          let xs = bd[ds.track.source._codec];
          (0, Xs.P)(xs), "audio" === ds.type && "dts" === ds.track.source._codec && ("dtse" === ds.info.decoderConfig.codec ? xs = "A_DTS/EXPRESS" : "dtsl" === ds.info.decoderConfig.codec && (xs = "A_DTS/LOSSLESS"));
          let fs = 0;
          if ("audio" === ds.type && "opus" === ds.track.source._codec) {
            fs = 8e7;
            const ss = ds.info.decoderConfig.description;
            if (ss) {
              const ds = (0, Xs.ed)(ss),
                xs = (0, Vs.fb)(ds);
              fs = Math.round(xs.preSkip / Bs.j * 1e9)
            }
          }
          ss.data.push({
            id: ud.TrackEntry,
            data: [{
              id: ud.TrackNumber,
              data: ds.track.id
            }, {
              id: ud.TrackUID,
              data: ds.track.id
            }, {
              id: ud.TrackType,
              data: Wd[ds.type]
            }, !1 === ds.track.metadata.disposition?.default ? {
              id: ud.FlagDefault,
              data: 0
            } : null, ds.track.metadata.disposition?.forced ? {
              id: ud.FlagForced,
              data: 1
            } : null, ds.track.metadata.disposition?.hearingImpaired ? {
              id: ud.FlagHearingImpaired,
              data: 1
            } : null, ds.track.metadata.disposition?.visuallyImpaired ? {
              id: ud.FlagVisualImpaired,
              data: 1
            } : null, ds.track.metadata.disposition?.original ? {
              id: ud.FlagOriginal,
              data: 1
            } : null, ds.track.metadata.disposition?.commentary ? {
              id: ud.FlagCommentary,
              data: 1
            } : null, {
              id: ud.FlagLacing,
              data: 0
            }, {
              id: ud.Language,
              data: ds.track.metadata.languageCode ?? Xs.E
            }, {
              id: ud.CodecID,
              data: xs
            }, ds.codecPrivate ? {
              id: ud.CodecPrivate,
              data: (0, Xs.ed)(ds.codecPrivate)
            } : null, fs > 0 ? {
              id: ud.SeekPreRoll,
              data: fs
            } : null, void 0 !== ds.track.metadata.name ? {
              id: ud.Name,
              data: new pd(ds.track.metadata.name)
            } : null, "video" === ds.type ? this.videoSpecificTrackInfo(ds) : null, "audio" === ds.type ? this.audioSpecificTrackInfo(ds) : null, "subtitle" === ds.type ? this.subtitleSpecificTrackInfo(ds) : null]
          })
        }
      }
      videoSpecificTrackInfo(ss) {
        const {
          frameRate: ds,
          transformationMatrix: xs
        } = ss.track.metadata, fs = [ds ? {
          id: ud.DefaultDuration,
          data: 1e9 / ds
        } : null];
        let Bs, Gs, Ys;
        if (xs) {
          Bs = (0, Xs.lb)(xs);
          const ss = (0, Xs.pc)((0, Xs.Dc)(-Bs), xs);
          Gs = Math.sign(ss[0]), Ys = Math.sign(ss[4]), -1 === Ys && (Ys = 1, Gs = -Gs, Bs = (0, Xs.qc)(Bs + 180))
        } else Bs = ss.track.metadata.rotation ?? 0, Gs = ss.track.metadata.flip ? -1 : 1, Ys = 1;
        const rs = Bs ? (0, Xs.qc)(-1 === Gs ? Bs : -Bs) : 0,
          Es = Math.round(Math.acos(Gs) * Xs.s),
          qs = Math.round(Math.acos(Ys) * Xs.s),
          Ns = !!ss.info.aspectRatio && ss.info.aspectRatio.num * ss.info.height !== ss.info.aspectRatio.den * ss.info.width,
          Ks = ss.info.decoderConfig.colorSpace,
          ws = {
            id: ud.Video,
            data: [{
              id: ud.PixelWidth,
              data: ss.info.width
            }, {
              id: ud.PixelHeight,
              data: ss.info.height
            }, Ns ? {
              id: ud.DisplayWidth,
              data: ss.info.aspectRatio.num
            } : null, Ns ? {
              id: ud.DisplayHeight,
              data: ss.info.aspectRatio.den
            } : null, Ns ? {
              id: ud.DisplayUnit,
              data: 3
            } : null, ss.info.alphaMode ? {
              id: ud.AlphaMode,
              data: 1
            } : null, (0, Xs.fb)(Ks) ? null : {
              id: ud.Colour,
              data: [{
                id: ud.MatrixCoefficients,
                data: null != Ks?.matrix ? Xs.p[Ks.matrix] : 2
              }, {
                id: ud.TransferCharacteristics,
                data: null != Ks?.transfer ? Xs.A[Ks.transfer] : 2
              }, {
                id: ud.Primaries,
                data: null != Ks?.primaries ? Xs.h[Ks.primaries] : 2
              }, {
                id: ud.Range,
                data: null != Ks?.fullRange ? Ks.fullRange ? 2 : 1 : 0
              }]
            }, rs || Es || qs ? {
              id: ud.Projection,
              data: [{
                id: ud.ProjectionType,
                data: 0
              }, Es ? {
                id: ud.ProjectionPoseYaw,
                data: new Vd(Es)
              } : null, qs ? {
                id: ud.ProjectionPosePitch,
                data: new Vd(qs)
              } : null, rs ? {
                id: ud.ProjectionPoseRoll,
                data: new Vd((rs + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return fs.push(ws), fs
      }
      audioSpecificTrackInfo(ss) {
        const ds = Bs.n.includes(ss.track.source._codec) ? (0, Bs.Q)(ss.track.source._codec) : null;
        return [{
          id: ud.Audio,
          data: [{
            id: ud.SamplingFrequency,
            data: new Vd(ss.info.sampleRate)
          }, {
            id: ud.Channels,
            data: ss.info.numberOfChannels
          }, ds ? {
            id: ud.BitDepth,
            data: 8 * ds.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(ss) {
        return []
      }
      maybeCreateTags() {
        const ss = [],
          ds = (ds, xs) => {
            ss.push({
              id: ud.SimpleTag,
              data: [{
                id: ud.TagName,
                data: new pd(ds)
              }, "string" === typeof xs ? {
                id: ud.TagString,
                data: new pd(xs)
              } : {
                id: ud.TagBinary,
                data: xs
              }]
            })
          },
          xs = this.output._metadataTags,
          fs = new Set;
        for (const {
            key: Bs,
            value: Gs
          }
          of(0, Xs.bc)(xs)) switch (Bs) {
          case "title":
            ds("TITLE", Gs), fs.add("TITLE");
            break;
          case "description":
            ds("DESCRIPTION", Gs), fs.add("DESCRIPTION");
            break;
          case "artist":
            ds("ARTIST", Gs), fs.add("ARTIST");
            break;
          case "album":
            ds("ALBUM", Gs), fs.add("ALBUM");
            break;
          case "albumArtist":
            ds("ALBUM_ARTIST", Gs), fs.add("ALBUM_ARTIST");
            break;
          case "genre":
            ds("GENRE", Gs), fs.add("GENRE");
            break;
          case "beatsPerMinute":
            ds("BPM", Gs.toString()), fs.add("BPM");
            break;
          case "comment":
            ds("COMMENT", Gs), fs.add("COMMENT");
            break;
          case "lyrics":
            ds("LYRICS", Gs), fs.add("LYRICS");
            break;
          case "date":
            ds("DATE", Gs.toISOString().slice(0, 10)), fs.add("DATE");
            break;
          case "trackNumber":
            ds("PART_NUMBER", void 0 !== xs.tracksTotal ? `${Gs}/${xs.tracksTotal}` : Gs.toString()), fs.add("PART_NUMBER");
            break;
          case "discNumber":
            ds("DISC", void 0 !== xs.discsTotal ? `${Gs}/${xs.discsTotal}` : Gs.toString()), fs.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, Xs.M)(Bs)
        }
        if (xs.raw)
          for (const Bs in xs.raw) {
            const ss = xs.raw[Bs];
            null == ss || fs.has(Bs) || ("string" === typeof ss || ss instanceof Uint8Array) && ds(Bs, ss)
          }
        0 !== ss.length && (this.tagsElement = {
          id: ud.Tags,
          data: [{
            id: ud.Tag,
            data: [{
              id: ud.Targets,
              data: [{
                id: ud.TargetTypeValue,
                data: 50
              }, {
                id: ud.TargetType,
                data: "MOVIE"
              }]
            }, ...ss]
          }]
        })
      }
      maybeCreateAttachments() {
        const ss = this.output._metadataTags,
          ds = [],
          xs = new Set,
          fs = ss.images ?? [];
        for (const Bs of fs) {
          let ss, fs = Bs.name;
          if (void 0 === fs) {
            fs = ("coverFront" === Bs.kind ? "cover" : "coverBack" === Bs.kind ? "back" : "image") + ((0, Xs.xb)(Bs.mimeType) ?? "")
          }
          for (;;) {
            ss = 0n;
            for (let ds = 0; ds < 8; ds++) ss <<= 8n, ss |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== ss && !xs.has(ss)) break
          }
          xs.add(ss), ds.push({
            id: ud.AttachedFile,
            data: [void 0 !== Bs.description ? {
              id: ud.FileDescription,
              data: new pd(Bs.description)
            } : null, {
              id: ud.FileName,
              data: new pd(fs)
            }, {
              id: ud.FileMediaType,
              data: Bs.mimeType
            }, {
              id: ud.FileData,
              data: Bs.data
            }, {
              id: ud.FileUID,
              data: ss
            }]
          })
        }
        for (const [Bs, Gs] of Object.entries(ss.raw ?? {})) {
          if (!(Gs instanceof ws.b)) continue;
          /^\d+$/.test(Bs) && (fs.find((ss => ss.mimeType === Gs.mimeType && (0, Xs.id)(ss.data, Gs.data))) || ds.push({
            id: ud.AttachedFile,
            data: [void 0 !== Gs.description ? {
              id: ud.FileDescription,
              data: new pd(Gs.description)
            } : null, {
              id: ud.FileName,
              data: new pd(Gs.name ?? "")
            }, {
              id: ud.FileMediaType,
              data: Gs.mimeType ?? ""
            }, {
              id: ud.FileData,
              data: Gs.data
            }, {
              id: ud.FileUID,
              data: BigInt(Bs)
            }]
          }))
        }
        0 !== ds.length && (this.attachmentsElement = {
          id: ud.Attachments,
          data: ds
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const ss = {
          id: ud.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = ss, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(ss), this.format._options.onSegmentHeader) {
          const {
            data: ss,
            start: ds
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(ss, ds)
        }
      }
      createCues() {
        this.cues = {
          id: ud.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, Xs.P)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const ss of this.output.tracks)
          if (!ss.source._closed && !this.trackDatas.some((ds => ds.track === ss))) return !1;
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
          let ds = (ss.hasVideo ? "video/" : ss.hasAudio ? "audio/" : "application/") + (ss.isWebM ? "webm" : "x-matroska");
          ss.codecStrings.length > 0 && (ds += `; codecs="${[...new Set(ss.codecStrings.filter(Boolean))].join(", ")}"`);
          return ds
        })({
          isWebM: this.format instanceof md,
          hasVideo: this.trackDatas.some((ss => "video" === ss.type)),
          hasAudio: this.trackDatas.some((ss => "audio" === ss.type)),
          codecStrings: ss
        })
      }
      getVideoTrackData(ss, ds, xs) {
        const fs = this.trackDatas.find((ds => ds.track === ss));
        if (fs) return fs;
        (0, Bs.X)(xs, ss.source._codec), (0, Xs.P)(xs), (0, Xs.P)(xs.decoderConfig), (0, Xs.P)(void 0 !== xs.decoderConfig.codedWidth), (0, Xs.P)(void 0 !== xs.decoderConfig.codedHeight);
        const Gs = xs.decoderConfig.displayAspectWidth,
          Ys = xs.decoderConfig.displayAspectHeight,
          rs = void 0 === Gs || void 0 === Ys ? null : (0, Xs.Uc)({
            num: Gs,
            den: Ys
          }),
          Es = {
            track: ss,
            type: "video",
            info: {
              width: xs.decoderConfig.codedWidth,
              height: xs.decoderConfig.codedHeight,
              aspectRatio: rs,
              decoderConfig: xs.decoderConfig,
              alphaMode: ss.metadata.canBeTransparent || (ds ? !!ds.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: xs.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === ss.source._codec ? Es.codecPrivate = new Uint8Array((0, Bs.J)(Es.info.decoderConfig.codec)) : "av1" === ss.source._codec ? Es.codecPrivate = new Uint8Array((0, Bs.I)(Es.info.decoderConfig.codec)) : "prores" === ss.source._codec && (Es.codecPrivate = Xs.Xc.encode(xs.decoderConfig.codec)), this.trackDatas.push(Es), this.trackDatas.sort(((ss, ds) => ss.track.id - ds.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Es
      }
      getAudioTrackData(ss, ds, xs) {
        const Gs = this.trackDatas.find((ds => ds.track === ss));
        if (Gs) return Gs;
        (0, Bs.R)(xs, ss.source._codec), (0, Xs.P)(xs), (0, Xs.P)(xs.decoderConfig);
        const Ys = {
          ...xs.decoderConfig
        };
        let Es = !1;
        if ("aac" === ss.source._codec && !Ys.description) {
          if (!ds) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ss = Ed(rs.tempFromBytes(ds.data));
          if (!ss) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const xs = fs.d[ss.samplingFrequencyIndex],
            Bs = fs.c[ss.channelConfiguration];
          if (void 0 === xs || void 0 === Bs) throw new Error("Invalid ADTS frame header.");
          Ys.description = (0, fs.f)({
            objectType: ss.objectType,
            outputSampleRate: xs,
            outputNumberOfChannels: Bs
          }), Es = !0
        }
        const qs = {
          track: ss,
          type: "audio",
          info: {
            numberOfChannels: xs.decoderConfig.numberOfChannels,
            sampleRate: xs.decoderConfig.sampleRate,
            decoderConfig: Ys,
            requiresAdtsStripping: Es
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Ys.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(qs), this.trackDatas.sort(((ss, ds) => ss.track.id - ds.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), qs
      }
      getSubtitleTrackData(ss, ds) {
        const xs = this.trackDatas.find((ds => ds.track === ss));
        if (xs) return xs;
        (0, Bs.V)(ds), (0, Xs.P)(ds), (0, Xs.P)(ds.config);
        const fs = {
          track: ss,
          type: "subtitle",
          info: {
            config: ds.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Xs.Xc.encode(ds.config.description),
          closed: !1
        };
        return this.trackDatas.push(fs), this.trackDatas.sort(((ss, ds) => ss.track.id - ds.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), fs
      }
      async addEncodedVideoPacket(ss, ds, xs) {
        const fs = await this.mutex.acquire();
        try {
          const fs = this.getVideoTrackData(ss, ds, xs);
          fs.info.alphaMode ??= !!ds.sideData.alpha;
          let Bs = ds.data;
          if ("prores" === ss.source._codec) {
            if (Bs.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            Bs = Bs.subarray(8)
          }
          const Gs = "key" === ds.type;
          this.validateTimestamp(fs.track, ds.timestamp, Gs);
          let Ys = ds.timestamp,
            rs = ds.duration;
          void 0 !== ss.metadata.frameRate && (Ys = (0, Xs.Ec)(Ys, ss.metadata.frameRate), rs = (0, Xs.Ec)(rs, ss.metadata.frameRate));
          const Es = fs.info.alphaMode ? ds.sideData.alpha ?? null : null,
            qs = this.createInternalChunk(Bs, Ys, rs, ds.type, Es);
          "vp9" === ss.source._codec && this.fixVP9ColorSpace(fs, qs), fs.chunkQueue.push(qs), await this.interleaveChunks()
        } finally {
          fs()
        }
      }
      async addEncodedAudioPacket(ss, ds, xs) {
        const fs = await this.mutex.acquire();
        try {
          const fs = this.getAudioTrackData(ss, ds, xs);
          let Bs = ds.data;
          if (fs.info.requiresAdtsStripping) {
            const ss = Ed(rs.tempFromBytes(Bs));
            if (!ss) throw new Error("Expected ADTS frame, didn't get one.");
            const ds = null === ss.crcCheck ? 7 : 9;
            Bs = Bs.subarray(ds)
          }
          const Gs = "key" === ds.type;
          this.validateTimestamp(fs.track, ds.timestamp, Gs);
          const Ys = this.createInternalChunk(Bs, ds.timestamp, ds.duration, ds.type);
          fs.chunkQueue.push(Ys), await this.interleaveChunks()
        } finally {
          fs()
        }
      }
      async addSubtitleCue(ss, ds, xs) {
        const fs = await this.mutex.acquire();
        try {
          const fs = this.getSubtitleTrackData(ss, xs);
          this.validateTimestamp(fs.track, ds.timestamp, !0);
          let Bs = ds.text;
          const Gs = Math.round(1e3 * ds.timestamp);
          is.l.lastIndex = 0, Bs = Bs.replace(is.l, (ss => {
            const ds = (0, is.p)(ss.slice(1, -1)) - Gs;
            return `<${(0,is.h)(ds)}>`
          }));
          const Ys = Xs.Xc.encode(Bs),
            rs = `${ds.settings??""}\n${ds.identifier??""}\n${ds.notes??""}`,
            Es = this.createInternalChunk(Ys, ds.timestamp, ds.duration, "key", rs.trim() ? Xs.Xc.encode(rs) : null);
          fs.chunkQueue.push(Es), await this.interleaveChunks()
        } finally {
          fs()
        }
      }
      async interleaveChunks() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (ss || this.allTracksAreKnown()) {
          ss: for (;;) {
            let ds = null,
              xs = 1 / 0;
            for (const Bs of this.trackDatas) {
              if (!ss && 0 === Bs.chunkQueue.length && !Bs.closed) break ss;
              Bs.chunkQueue.length > 0 && Bs.chunkQueue[0].timestamp < xs && (ds = Bs, xs = Bs.chunkQueue[0].timestamp)
            }
            if (!ds) break;
            const fs = ds.chunkQueue.shift();
            this.writeBlock(ds, fs)
          }
          ss || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(ss, ds) {
        if ("key" !== ds.type) return;
        if (!ss.info.decoderConfig.colorSpace || !ss.info.decoderConfig.colorSpace.matrix) return;
        const xs = new Fs.c(ds.data);
        xs.skipBits(2);
        const fs = xs.readBits(1),
          Bs = (xs.readBits(1) << 1) + fs;
        3 === Bs && xs.skipBits(1);
        if (xs.readBits(1)) return;
        if (0 !== xs.readBits(1)) return;
        xs.skipBits(2);
        if (4817730 !== xs.readBits(24)) return;
        Bs >= 2 && xs.skipBits(1);
        const Gs = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [ss.info.decoderConfig.colorSpace.matrix];
        (0, Xs.nd)(ds.data, xs.pos, xs.pos + 3, Gs)
      }
      createInternalChunk(ss, ds, xs, fs) {
        return {
          data: ss,
          type: fs,
          timestamp: ds,
          duration: xs,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(ss, ds) {
        this.segment || this.createSegment();
        const xs = Math.round(1e3 * ds.timestamp),
          fs = this.trackDatas.every((xs => {
            if (ss === xs) return "key" === ds.type;
            const fs = xs.chunkQueue[0];
            return fs ? "key" === fs.type : xs.closed
          }));
        let Bs = !1;
        if (this.currentCluster) {
          (0, Xs.P)(null !== this.currentClusterStartMsTimestamp), (0, Xs.P)(null !== this.currentClusterMaxMsTimestamp);
          const ss = xs - this.currentClusterStartMsTimestamp;
          Bs = fs && xs > this.currentClusterMaxMsTimestamp && ss >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || ss > 32767
        } else Bs = !0;
        Bs && this.createNewCluster(xs);
        const Gs = xs - this.currentClusterStartMsTimestamp;
        if (Gs < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const ss = this.format instanceof md ? "WebM" : "Matroska";
            Ys.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${ss}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const rs = new Uint8Array(4),
          Es = new DataView(rs.buffer);
        Es.setUint8(0, 128 | ss.track.id), Es.setInt16(1, Gs, !1);
        const qs = Math.round(1e3 * ds.duration);
        if (!!ds.additions || "subtitle" === ss.type) {
          const fs = {
            id: ud.BlockGroup,
            data: [{
              id: ud.Block,
              data: [rs, ds.data]
            }, "delta" === ds.type ? {
              id: ud.ReferenceBlock,
              data: new Od(ss.lastWrittenMsTimestamp - xs)
            } : null, ds.additions ? {
              id: ud.BlockAdditions,
              data: [{
                id: ud.BlockMore,
                data: [{
                  id: ud.BlockAddID,
                  data: 1
                }, {
                  id: ud.BlockAdditional,
                  data: ds.additions
                }]
              }]
            } : null, qs > 0 ? {
              id: ud.BlockDuration,
              data: qs
            } : null]
          };
          this.ebmlWriter.writeEBML(fs)
        } else {
          Es.setUint8(3, Number("key" === ds.type) << 7);
          const ss = {
            id: ud.SimpleBlock,
            data: [rs, ds.data]
          };
          this.ebmlWriter.writeEBML(ss)
        }
        this.startTimestamp = Math.min(this.startTimestamp, xs), this.endTimestamp = Math.max(this.endTimestamp, xs + qs), ss.lastWrittenMsTimestamp = xs, this.trackDatasInCurrentCluster.has(ss) || this.trackDatasInCurrentCluster.set(ss, {
          firstMsTimestamp: xs
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, xs)
      }
      createNewCluster(ss) {
        ss = Math.max(0, ss), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: ud.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: ud.Timestamp,
            data: ss
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = ss, this.currentClusterMaxMsTimestamp = ss, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, Xs.P)(this.currentCluster), !this.format._options.appendOnly) {
          const ss = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            ds = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(ss, 5), this.writer.seek(ds)
        }
        if (this.format._options.onCluster) {
          (0, Xs.P)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: ss,
            start: ds
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(ss, ds, this.currentClusterStartMsTimestamp / 1e3)
        }
        const ss = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          ds = new Map;
        for (const [fs, {
            firstMsTimestamp: Bs
          }] of this.trackDatasInCurrentCluster) ds.has(Bs) || ds.set(Bs, []), ds.get(Bs).push(fs);
        const xs = [...ds.entries()].sort(((ss, ds) => ss[0] - ds[0]));
        for (const [fs, Bs] of xs)(0, Xs.P)(this.cues), this.cues.data.push({
          id: ud.CuePoint,
          data: [{
            id: ud.CueTime,
            data: Math.max(0, fs)
          }, ...Bs.map((ds => ({
            id: ud.CueTrackPositions,
            data: [{
              id: ud.CueTrack,
              data: ds.track.id
            }, {
              id: ud.CueClusterPosition,
              data: ss
            }]
          })))]
        })
      }
      async onTrackClose(ss) {
        const ds = await this.mutex.acquire(),
          xs = this.trackDatas.find((ds => ds.track === ss));
        xs && (xs.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), ds()
      }
      async finalize() {
        const ss = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const ds of this.trackDatas) ds.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Xs.P)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const ss = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(ss, 6);
          const ds = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new Fd(ds), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Xs.P)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        ss()
      }
    }
    const Hd = new Uint32Array(256);
    for (let Id = 0; Id < 256; Id++) {
      let ss = Id << 24;
      for (let ds = 0; ds < 8; ds++) ss = 2147483648 & ss ? ss << 1 ^ 79764919 : ss << 1;
      Hd[Id] = ss >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const vd = new Uint32Array(256);
    for (let Id = 0; Id < 256; Id++) {
      let ss = Id << 24;
      for (let ds = 0; ds < 8; ds++) ss = 2147483648 & ss ? ss << 1 ^ 79764919 : ss << 1;
      vd[Id] = ss >>> 0 & 4294967295
    }
    const Ud = ss => {
        let ds = 4294967295;
        for (let xs = 0; xs < ss.length; xs++) {
          const fs = ss[xs];
          ds = (ds << 8 ^ vd[ds >>> 24 ^ fs]) >>> 0
        }
        return ds
      },
      Td = new Uint8Array(16);
    {
      const ss = (0, Xs.bd)(Td);
      Td[0] = 0, ss.setUint16(1, 45069, !1), ss.setUint16(3, 1, !1), Td[5] = 193, Td[6] = 0, Td[7] = 0, ss.setUint16(8, 1, !1), ss.setUint16(10, 61440, !1), ss.setUint32(12, Ud(Td.subarray(0, 12)), !1)
    }
    var yd;
    xs(43373);
    ! function(ss) {
      ss[ss.PCM = 1] = "PCM", ss[ss.IEEE_FLOAT = 3] = "IEEE_FLOAT", ss[ss.ALAW = 6] = "ALAW", ss[ss.MULAW = 7] = "MULAW", ss[ss.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(yd || (yd = {}));
    xs(43382), xs(43390), xs(43294);
    class Zd {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((ss => Bs.s.includes(ss)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((ss => Bs.e.includes(ss)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((ss => Bs.p.includes(ss)))
      }
      _codecUnsupportedHint(ss) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class Cd extends Zd {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(ss.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== ss.minimumFragmentDuration && (!(0, Xs.Nb)(ss.minimumFragmentDuration) || ss.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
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
        return new Ld(ss, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class Ad extends Cd {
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
        return [...Bs.s, ...Bs.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Bs.p]
      }
      _codecUnsupportedHint(ss) {
        return (new ld).getSupportedCodecs().includes(ss) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class zd extends Cd {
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
        return [...Bs.s, ...Bs.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Bs.p]
      }
    }
    class ld extends Cd {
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
        return [...Bs.s, ...Bs.e]
      }
      _codecUnsupportedHint(ss) {
        return (new Ad).getSupportedCodecs().includes(ss) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class od extends Zd {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.appendOnly && "boolean" !== typeof ss.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== ss.minimumClusterDuration && (!(0, Xs.Nb)(ss.minimumClusterDuration) || ss.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== ss.onEbmlHeader && "function" !== typeof ss.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== ss.onSegmentHeader && "function" !== typeof ss.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== ss.onCluster && "function" !== typeof ss.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = ss
      }
      _createMuxer(ss) {
        return new cd(ss, this)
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
        return [...Bs.s, ...Bs.i, ...Bs.n.filter((ss => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(ss))), ...Bs.p]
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
    class md extends od {
      constructor(ss) {
        super(ss)
      }
      getSupportedCodecs() {
        return [...Bs.s.filter((ss => ["vp8", "vp9", "av1"].includes(ss))), ...Bs.e.filter((ss => ["opus", "vorbis"].includes(ss))), ...Bs.p]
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
        return (new od).getSupportedCodecs().includes(ss) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43294: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => ps
    });
    var fs = xs(43300),
      Bs = xs(43303),
      Gs = xs(43312),
      Ys = xs(43390),
      Xs = xs(43358),
      rs = xs(43351),
      Es = xs(43334),
      qs = xs(43373),
      Ns = xs(43329);
    const Ks = ["video", "audio", "subtitle"];
    class ws {
      constructor(ss, ds, xs, fs, Bs) {
        this.id = ss, this.output = ds, this.type = xs, this.source = fs, this.metadata = Bs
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
        if (!(ss instanceof ws)) throw new TypeError("other must be an OutputTrack.");
        if (this === ss) return !1;
        const ds = (0, fs.$c)(this.metadata.group),
          xs = (0, fs.$c)(ss.metadata.group);
        for (const fs of ds) {
          if (this.type !== ss.type && xs.some((ss => fs === ss))) return !0;
          if (xs.some((ss => fs._pairedGroups.has(ss)))) return !0
        }
        return !1
      }
    }
    class Ls extends ws {
      constructor(ss, ds, xs, fs) {
        super(ss, ds, "video", xs, fs)
      }
    }
    class Vs extends ws {
      constructor(ss, ds, xs, fs) {
        super(ss, ds, "audio", xs, fs)
      }
    }
    class Fs extends ws {
      constructor(ss, ds, xs, fs) {
        super(ss, ds, "subtitle", xs, fs)
      }
    }
    class is {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(ss) {
        if (!(ss instanceof is)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === ss) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(ss), ss._pairedGroups.add(this)
      }
    }
    const Os = ss => {
      if (!ss || "object" !== typeof ss) throw new TypeError("metadata must be an object.");
      if (void 0 !== ss.languageCode && !(0, fs.Gb)(ss.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== ss.name && "string" !== typeof ss.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== ss.disposition && (0, Bs.n)(ss.disposition), void 0 !== ss.maximumPacketCount && (!Number.isInteger(ss.maximumPacketCount) || ss.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== ss.bitrate && (!Number.isFinite(ss.bitrate) || ss.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== ss.averageBitrate && (!Number.isFinite(ss.averageBitrate) || ss.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== ss.group && !(ss.group instanceof is) && (!Array.isArray(ss.group) || ss.group.some((ss => !(ss instanceof is))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class ps extends fs.l {
      get target() {
        const ss = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(ss);
        const ds = this._getRootTarget();
        if ((0, fs.Sb)(ds)) throw new TypeError(ss);
        return ds
      }
      constructor(ss) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new is, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new fs.e, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (!(ss.format instanceof Gs.k)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(ss.target instanceof Xs.j || ss.target instanceof Xs.i)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (ss.target instanceof Xs.j && this._rememberTarget(ss.target), void 0 !== ss.initTarget && !(ss.initTarget instanceof Xs.j) && "function" !== typeof ss.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== ss.onFinalize && "function" !== typeof ss.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = ss.format, this.aE = ss.target, this._onFinalize = ss.onFinalize ?? null, this._initTarget = ss.initTarget ?? null, this._initTarget instanceof Xs.j && this._rememberTarget(this._initTarget), this._muxer = ss.format._createMuxer(this)
      }
      _getTargetValidated(ss) {
        (0, fs.P)(this.aE instanceof Xs.i);
        const ds = this.aE.getTarget(ss),
          xs = ss => {
            if (!(ss instanceof Xs.j)) throw new TypeError("getTarget must return a Target.");
            return ss
          };
        return (0, fs.Sb)(ds) ? ds.then(xs) : xs(ds)
      }
      async _getTarget(ss) {
        (0, fs.P)(this.aE instanceof Xs.i);
        const ds = await this._getTargetValidated(ss);
        return this._emit("target", {
          target: ds,
          request: ss,
          isRoot: ss.isRoot
        }), "canceled" === this.state ? await ds._close() : this._rememberTarget(ds), ds
      }
      _rememberTarget(ss) {
        this._unfinalizedTargets.add(ss), ss.on("finalized", (() => this._unfinalizedTargets.delete(ss)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, fs.P)(null !== this._initTarget), this._initTarget instanceof Xs.j) return this._initTarget;
        const ss = await this._initTarget();
        return "canceled" === this.state ? await ss._close() : this._rememberTarget(ss), ss
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.aE instanceof Xs.j) return this._emit("target", {
          target: this.aE,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.aE, this.aE;
        const ss = {
            path: this.aE.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          ds = this._getTargetValidated(ss),
          xs = ds => ("canceled" === this.state ? ds._close() : this._rememberTarget(ds), this._emit("target", {
            target: ds,
            request: ss,
            isRoot: !0
          }), this._rootTarget = ds, ds);
        return (0, fs.Sb)(ds) ? this._rootTargetPromise = ds.then(xs) : xs(ds)
      }
      _getRootWriter(ss) {
        return this._rootWriterPromise ??= (async () => {
          const ds = await this._getRootTarget(),
            xs = new rs.e(ds, "boolean" === typeof ss ? ss : ss(ds));
          return xs.start(), xs
        })()
      }
      addVideoTrack(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ss instanceof Ys.n)) throw new TypeError("source must be a VideoSource.");
        if (Os(ds), void 0 !== ds.rotation && ![0, 90, 180, 270].includes(ds.rotation)) throw new TypeError(`Invalid video rotation: ${ds.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== ds.flip && "boolean" !== typeof ds.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== ds.transformationMatrix && (!Array.isArray(ds.transformationMatrix) || 9 !== ds.transformationMatrix.length || !ds.transformationMatrix.every((ss => Number.isFinite(ss))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== ds.frameRate && (!Number.isFinite(ds.frameRate) || ds.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${ds.frameRate}. Must be a positive number.`);
        if (void 0 !== ds.hasOnlyKeyPackets && "boolean" !== typeof ds.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== ds.canBeTransparent && "boolean" !== typeof ds.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== ds.decoderConfig && (0, Ns.X)({
            decoderConfig: ds.decoderConfig
          }, ss._codec), void 0 !== ds.primingPacket) {
          if (!(ds.primingPacket instanceof qs.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === ds.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const xs = {
          ...ds
        };
        return xs.group ??= this.defaultTrackGroup, this._addTrack(new Ls(this.tracks.length + 1, this, ss, xs))
      }
      addAudioTrack(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ss instanceof Ys.d)) throw new TypeError("source must be an AudioSource.");
        if (Os(ds), void 0 !== ds.decoderConfig && (0, Ns.R)({
            decoderConfig: ds.decoderConfig
          }, ss._codec), void 0 !== ds.primingPacket) {
          if (!(ds.primingPacket instanceof qs.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === ds.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const xs = {
          ...ds
        };
        return xs.group ??= this.defaultTrackGroup, this._addTrack(new Vs(this.tracks.length + 1, this, ss, xs))
      }
      addSubtitleTrack(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ss instanceof Ys.l)) throw new TypeError("source must be a SubtitleSource.");
        Os(ds);
        const xs = {
          ...ds
        };
        return xs.group ??= this.defaultTrackGroup, this._addTrack(new Fs(this.tracks.length + 1, this, ss, xs))
      }
      setMetadataTags(ss) {
        if ((0, Bs.l)(ss), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = ss
      }
      _addTrack(ss) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (ss.source._connectedTrack) throw new Error("Source is already used for a track.");
        const ds = this.format.getSupportedTrackCounts(),
          xs = this.tracks.reduce(((ds, xs) => ds + (xs.type === ss.type ? 1 : 0)), 0),
          fs = ds[ss.type].max;
        if (xs === fs) throw new Error(0 === fs ? `${this.format._name} does not support ${ss.type} tracks.` : `${this.format._name} does not support more than ${fs} ${ss.type} track` + (1 === fs ? "" : "s") + ".");
        const Bs = ds.total.max;
        if (this.tracks.length === Bs) throw new Error(`${this.format._name} does not support more than ${Bs} tracks` + (1 === Bs ? "" : "s") + " in total.");
        if (ss.isVideoTrack()) {
          const ds = this.format.getSupportedVideoCodecs();
          if (0 === ds.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(ss.source._codec));
          if (!ds.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${ds.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
        } else if (ss.isAudioTrack()) {
          const ds = this.format.getSupportedAudioCodecs();
          if (0 === ds.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(ss.source._codec));
          if (!ds.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${ds.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
        } else if (ss.isSubtitleTrack()) {
          const ds = this.format.getSupportedSubtitleCodecs();
          if (0 === ds.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(ss.source._codec));
          if (!ds.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${ds.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
        }
        return this.tracks.push(ss), ss.source._connectedTrack = ss, ss
      }
      hasEnoughTracks() {
        const ss = this.format.getSupportedTrackCounts();
        for (const xs of Ks) {
          if (this.tracks.reduce(((ss, ds) => ss + (ds.type === xs ? 1 : 0)), 0) < ss[xs].min) return !1
        }
        const ds = ss.total.min;
        return !(this.tracks.length < ds)
      }
      async start() {
        const ss = this.format.getSupportedTrackCounts();
        for (const xs of Ks) {
          const ds = this.tracks.reduce(((ss, ds) => ss + (ds.type === xs ? 1 : 0)), 0),
            fs = ss[xs].min;
          if (ds < fs) throw new Error(fs === ss[xs].max ? `${this.format._name} requires exactly ${fs} ${xs} track${1===fs?"":"s"}.` : `${this.format._name} requires at least ${fs} ${xs} track${1===fs?"":"s"}.`)
        }
        const ds = ss.total.min;
        if (this.tracks.length < ds) throw new Error(ds === ss.total.max ? `${this.format._name} requires exactly ${ds} track` + (1 === ds ? "" : "s") + "." : `${this.format._name} requires at least ${ds} track` + (1 === ds ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (Es.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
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
        })() : void("finalized" === this.state && Es.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (Es.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const ss = await this._mutex.acquire();
          try {
            const ss = this.tracks.map((ss => ss.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(ss), await this._muxer.finalize(), this._rootWriterPromise) {
              const ss = await this._rootWriterPromise;
              ss.finalized || (await ss.flush(), await ss.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (ds) {
            throw this.state = "canceled", ds
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((ss => ss._close().catch((() => {}))))), this._unfinalizedTargets.clear(), ss()
          }
        })()
      }
    }
  },
  43373: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      e: () => Bs
    });
    var fs = xs(43300);
    const Bs = new Uint8Array(0);
    class Gs {
      constructor(ss, ds, xs, fs) {
        let Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Ys = arguments.length > 5 ? arguments[5] : void 0,
          Xs = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = ss, this.type = ds, this.timestamp = xs, this.duration = fs, this.sequenceNumber = Gs, ss === Bs && void 0 === Ys) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === Ys && (Ys = ss.byteLength), !(ss instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== ds && "delta" !== ds) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(xs)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(fs) || fs < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Gs)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(Ys) || Ys < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== Xs && ("object" !== typeof Xs || !Xs)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== Xs?.alpha && !(Xs.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== Xs?.alphaByteLength && (!Number.isInteger(Xs.alphaByteLength) || Xs.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = Ys, this.sideData = Xs ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === Bs
      }
      get microsecondTimestamp() {
        return Math.trunc(fs.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(fs.w * this.duration)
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
      static fromEncodedChunk(ss, ds) {
        if (!(ss instanceof EncodedVideoChunk || ss instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const xs = new Uint8Array(ss.byteLength);
        return ss.copyTo(xs), new Gs(xs, ss.type, ss.timestamp / 1e6, (ss.duration ?? 0) / 1e6, void 0, void 0, ds)
      }
      clone(ss) {
        if (void 0 !== ss && ("object" !== typeof ss || null === ss)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== ss?.data && !(ss.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== ss?.type && "key" !== ss.type && "delta" !== ss.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== ss?.timestamp && !Number.isFinite(ss.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== ss?.duration && !Number.isFinite(ss.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== ss?.sequenceNumber && !Number.isFinite(ss.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== ss?.sideData && ("object" !== typeof ss.sideData || null === ss.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Gs(ss?.data ?? this.data, ss?.type ?? this.type, ss?.timestamp ?? this.timestamp, ss?.duration ?? this.duration, ss?.sequenceNumber ?? this.sequenceNumber, this.byteLength, ss?.sideData ?? this.sideData)
      }
    }
  },
  43387: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ts,
      c: () => ws,
      g: () => os,
      i: () => as,
      k: () => gs
    });
    var fs = xs(43300),
      Bs = xs(43334),
      Gs = function(ss, ds, xs) {
        if (null !== ds && void 0 !== ds) {
          if ("object" !== typeof ds && "function" !== typeof ds) throw new TypeError("Object expected.");
          var fs, Bs;
          if (xs) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            fs = ds[Symbol.asyncDispose]
          }
          if (void 0 === fs) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            fs = ds[Symbol.dispose], xs && (Bs = fs)
          }
          if ("function" !== typeof fs) throw new TypeError("Object not disposable.");
          Bs && (fs = function() {
            try {
              Bs.call(this)
            } catch (ss) {
              return Promise.reject(ss)
            }
          }), ss.stack.push({
            value: ds,
            dispose: fs,
            async: xs
          })
        } else xs && ss.stack.push({
          async: !0
        });
        return ds
      },
      Ys = function(ss) {
        return function(ds) {
          function xs(xs) {
            ds.error = ds.hasError ? new ss(xs, ds.error, "An error was suppressed during disposal.") : xs, ds.hasError = !0
          }
          var fs, Bs = 0;
          return function ss() {
            for (; fs = ds.stack.pop();) try {
              if (!fs.async && 1 === Bs) return Bs = 0, ds.stack.push(fs), Promise.resolve().then(ss);
              if (fs.dispose) {
                var Gs = fs.dispose.call(fs.value);
                if (fs.async) return Bs |= 2, Promise.resolve(Gs).then(ss, (function(ds) {
                  return xs(ds), ss()
                }))
              } else Bs |= 1
            } catch (Ys) {
              xs(Ys)
            }
            if (1 === Bs) return ds.hasError ? Promise.reject(ds.error) : Promise.resolve();
            if (ds.hasError) throw ds.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(ss, ds, xs) {
        var fs = new Error(xs);
        return fs.name = "SuppressedError", fs.error = ss, fs.suppressed = ds, fs
      });
    (0, fs.tc)();
    let Xs = -1 / 0,
      rs = -1 / 0,
      Es = null;
    "undefined" !== typeof FinalizationRegistry && (Es = new FinalizationRegistry((ss => {
      const ds = performance.now();
      "video" === ss.type ? (ds - Xs >= 1e3 && (Bs.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Xs = ds), "undefined" !== typeof VideoFrame && ss.data instanceof VideoFrame && ss.data.close()) : (ds - rs >= 1e3 && (Bs.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), rs = ds), "undefined" !== typeof AudioData && ss.data instanceof AudioData && ss.data.close())
    })));
    class qs {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const Ns = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      Ks = new Set(Ns);
    class ws {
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
        return Math.trunc(fs.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(fs.w * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(ss, ds) {
        if (this._closed = !1, ss instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ss instanceof SharedArrayBuffer || ArrayBuffer.isView(ss)) {
          if (!ds || "object" !== typeof ds) throw new TypeError("init must be an object.");
          if (void 0 === ds.format || !Ks.has(ds.format)) throw new TypeError("init.format must be one of: " + Ns.join(", "));
          if (!Number.isInteger(ds.codedWidth) || ds.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(ds.codedHeight) || ds.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== ds.rotation && ![0, 90, 180, 270].includes(ds.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ds.flip && "boolean" !== typeof ds.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ds.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ds.duration && (!Number.isFinite(ds.duration) || ds.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== ds.layout) {
            if (!Array.isArray(ds.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const ss of ds.layout) {
              if (!ss || "object" !== typeof ss || Array.isArray(ss)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(ss.offset) || ss.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(ss.stride) || ss.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== ds.visibleRect && (0, fs.kd)(ds.visibleRect, "init.visibleRect"), void 0 !== ds.displayWidth && (!Number.isInteger(ds.displayWidth) || ds.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== ds.displayHeight && (!Number.isInteger(ds.displayHeight) || ds.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== ds.displayWidth !== (void 0 !== ds.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = ds.format, this.rotation = ds.rotation ?? 0, this.flip = ds.flip ?? !1, this.timestamp = ds.timestamp, this.duration = ds.duration ?? 0;
          const xs = ds.layout ?? Rs(ds.format, ds.codedWidth, ds.codedHeight);
          let Bs = ds.colorSpace ?? null;
          null === Bs && (Bs = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: ds.visibleRect?.left ?? 0,
            top: ds.visibleRect?.top ?? 0,
            width: ds.visibleRect?.width ?? ds.codedWidth,
            height: ds.visibleRect?.height ?? ds.codedHeight
          }, void 0 !== ds.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? ds.displayWidth : ds.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? ds.displayHeight : ds.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = ds._doNotCopy ? (0, fs.ed)(ss) : (0, fs.ed)(ss).slice(), this._layout = xs, this.colorSpace = new Os(Bs)
        } else if ("undefined" !== typeof VideoFrame && ss instanceof VideoFrame) {
          if (void 0 !== ds?.rotation && ![0, 90, 180, 270].includes(ds.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ds?.flip && "boolean" !== typeof ds.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== ds?.timestamp && !Number.isFinite(ds?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== ds?.duration && (!Number.isFinite(ds.duration) || ds.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== ds?.visibleRect && (0, fs.kd)(ds.visibleRect, "init.visibleRect"), this._data = ss, this._layout = null, this.format = ss.format, this.visibleRect = {
            left: ss.visibleRect?.x ?? 0,
            top: ss.visibleRect?.y ?? 0,
            width: ss.visibleRect?.width ?? ss.codedWidth,
            height: ss.visibleRect?.height ?? ss.codedHeight
          }, this.rotation = ds?.rotation ?? 0, this.flip = ds?.flip ?? !1, this.squarePixelWidth = ss.displayWidth, this.squarePixelHeight = ss.displayHeight, this.timestamp = ds?.timestamp ?? ss.timestamp / 1e6, this.duration = ds?.duration ?? (ss.duration ?? 0) / 1e6, this.colorSpace = new Os(ss.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && ss instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && ss instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && ss instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && ss instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && ss instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && ss instanceof OffscreenCanvas) {
          if (!ds || "object" !== typeof ds) throw new TypeError("init must be an object.");
          if (void 0 !== ds.rotation && ![0, 90, 180, 270].includes(ds.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ds.flip && "boolean" !== typeof ds.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ds.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ds.duration && (!Number.isFinite(ds.duration) || ds.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== ds.visibleRect && (0, fs.kd)(ds.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new ws(new VideoFrame(ss, {
            timestamp: Math.trunc(ds.timestamp * fs.w),
            duration: Math.trunc((ds.duration ?? 0) * fs.w) || void 0,
            visibleRect: ds.visibleRect && {
              x: ds.visibleRect.left,
              y: ds.visibleRect.top,
              width: ds.visibleRect.width,
              height: ds.visibleRect.height
            }
          }), ds);
          let xs = 0,
            Bs = 0;
          if ("naturalWidth" in ss ? (xs = ss.naturalWidth, Bs = ss.naturalHeight) : "videoWidth" in ss ? (xs = ss.videoWidth, Bs = ss.videoHeight) : "width" in ss && (xs = Number(ss.width), Bs = Number(ss.height)), !xs || !Bs) throw new TypeError("Could not determine dimensions.");
          const Gs = ds.visibleRect ?? {
              left: 0,
              top: 0,
              width: xs,
              height: Bs
            },
            Ys = new OffscreenCanvas(Gs.width, Gs.height),
            Xs = Ys.getContext("2d", {
              alpha: (0, fs.Fb)(),
              willReadFrequently: !0
            });
          if (!Xs) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          Xs.drawImage(ss, -Gs.left, -Gs.top), this._data = Ys, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Gs.width,
            height: Gs.height
          }, this.squarePixelWidth = Gs.width, this.squarePixelHeight = Gs.height, this.rotation = ds.rotation ?? 0, this.flip = ds.flip ?? !1, this.timestamp = ds.timestamp, this.duration = ds.duration ?? 0, this.colorSpace = new Os({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(ss instanceof qs)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!ds || "object" !== typeof ds) throw new TypeError("init must be an object.");
          if (void 0 !== ds.rotation && ![0, 90, 180, 270].includes(ds.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ds.flip && "boolean" !== typeof ds.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ds.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ds.duration && (!Number.isFinite(ds.duration) || ds.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = ss, ss._referenceCount++, this.format = ss.getFormat(), null !== this.format && !Ns.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: ss.getCodedWidth(),
              height: ss.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = ss.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = ss.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = ds.rotation ?? 0, this.flip = ds.flip ?? !1, this.timestamp = ds.timestamp, this.duration = ds.duration ?? 0, this.colorSpace = ss.getColorSpace()
        }
        this.encodeOptions = ds?.encodeOptions ?? {}, this.pixelAspectRatio = (0, fs.Uc)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), Es?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, fs.P)(null !== this._data), this._data instanceof qs ? new ws(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : ps(this._data) ? new ws(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, fs.P)(this._layout), new ws(this._data, {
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
        })) : new ws(this._data, {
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
        this._closed || (Es?.unregister(this), this._data instanceof qs ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : ps(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (es(ss), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ss.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (ps(this._data)) return this._data.allocationSize(ss);
        return bs(this, ss).allocationSize
      }
      async copyTo(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, fs.zb)(ss)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (es(ds), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ds.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, fs.P)(null !== this._data), ps(this._data)) return this._data.copyTo(ss, ds);
        if (ds.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(ds.format)) {
          if (!(this._data instanceof qs)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const xs = this.toVideoFrame(),
              fs = await xs.copyTo(ss, ds);
            return xs.close(), fs
          } {
            const xs = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const fs = Gs(xs, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, ds.colorSpace ?? "srgb"), !1);
              if (!(fs instanceof ws)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(fs.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${fs.format}' instead.`);
              return await fs.copyTo(ss, ds)
            } catch (Ks) {
              xs.error = Ks, xs.hasError = !0
            } finally {
              Ys(xs)
            }
          }
        }
        const xs = bs(this, ds);
        (0, fs.P)(this.format);
        const Bs = (0, fs.ed)(ss);
        if (Bs.byteLength < xs.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${xs.allocationSize}, Available: ${Bs.byteLength}`);
        const Xs = Ss(this.format);
        let rs;
        if (this._data instanceof qs) {
          let ss = this._data.getDataPlanes();
          if ((0, fs.Sb)(ss) && (ss = await ss), !Array.isArray(ss) || ss.some((ss => !(ss.data instanceof Uint8Array) || !Number.isInteger(ss.stride) || ss.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          rs = ss
        } else if (this._data instanceof Uint8Array)(0, fs.P)(this._layout), (0, fs.P)(this._layout.length === Xs.length), rs = this._layout.map(((ss, ds) => {
          const xs = Math.ceil(this.codedHeight / Xs[ds].heightDivisor);
          return {
            data: this._data.subarray(ss.offset, ss.offset + ss.stride * xs),
            stride: ss.stride
          }
        }));
        else {
          const ss = this._data.getContext("2d");
          (0, fs.P)(ss);
          const ds = ss.getImageData(0, 0, this.codedWidth, this.codedHeight);
          rs = [{
            data: (0, fs.ed)(ds.data),
            stride: 4 * this.codedWidth
          }]
        }
        const Es = [],
          Ns = Xs.length;
        for (let fs = 0; fs < Ns; fs++) {
          const ss = xs.computedLayouts[fs],
            ds = rs[fs].stride,
            Gs = rs[fs].data;
          let Ys = ss.sourceTop * ds;
          Ys += ss.sourceLeftBytes;
          let Xs = ss.destinationOffset;
          const qs = ss.sourceWidthBytes,
            Ns = {
              offset: Xs,
              stride: ss.destinationStride
            };
          for (let xs = 0; xs < ss.sourceHeight; xs++) {
            if (Ys + qs > Gs.byteLength) throw new Error("Source buffer OOB read.");
            if (Xs + qs > Bs.byteLength) throw new Error("Destination buffer OOB write.");
            const xs = Gs.subarray(Ys, Ys + qs);
            Bs.set(xs, Xs), Ys += ds, Xs += ss.destinationStride
          }
          Es.push(Ns)
        }
        if (void 0 !== ds.format) {
          const ss = this.format.startsWith("RGB") !== ds.format.startsWith("RGB"),
            fs = this.format.includes("X") && ds.format.includes("A");
          if (ss || fs)
            for (let ds = 0; ds < xs.allocationSize; ds += 4) {
              if (ss) {
                const ss = Bs[ds],
                  xs = Bs[ds + 2];
                Bs[ds] = xs, Bs[ds + 2] = ss
              }
              fs && (Bs[ds + 3] = 255)
            }
        }
        return Es
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, fs.P)(null !== this._data), this._data instanceof qs) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const ss = this._data.getDataPlanes();
          if ((0, fs.Sb)(ss)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const ds = ss.reduce(((ss, ds) => ss + ds.data.byteLength), 0),
            xs = new Uint8Array(ds);
          let Bs = 0;
          const Gs = [];
          for (const fs of ss) xs.set(fs.data, Bs), Gs.push(Bs), Bs += fs.data.byteLength;
          return new VideoFrame(xs, {
            format: this.format,
            layout: ss.map(((ss, ds) => ({
              offset: Gs[ds],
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
        return ps(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, fs.P)(this._layout), new VideoFrame(this._data, {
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
      draw(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        let Es = 0,
          qs = 0,
          Ns = this.displayWidth,
          Ks = this.displayHeight,
          ws = 0,
          Ls = 0,
          Vs = this.displayWidth,
          Fs = this.displayHeight;
        if (void 0 !== Gs ? (Es = ds, qs = xs, Ns = fs, Ks = Bs, ws = Gs, Ls = Ys, void 0 !== Xs ? (Vs = Xs, Fs = rs) : (Vs = Ns, Fs = Ks)) : (ws = ds, Ls = xs, void 0 !== fs && (Vs = fs, Fs = Bs)), !("undefined" !== typeof CanvasRenderingContext2D && ss instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ss instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(Es)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(qs)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(Ns) || Ns < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(Ks) || Ks < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(ws)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Ls)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(Vs) || Vs < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Fs) || Fs < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: Es,
          sy: qs,
          sWidth: Ns,
          sHeight: Ks
        } = this._unmapSourceRegion(Es, qs, Ns, Ks, this.rotation, this.flip));
        const is = this.toCanvasImageSource();
        ss.save();
        const Os = ws + Vs / 2,
          ps = Ls + Fs / 2;
        ss.translate(Os, ps), this.flip && ss.scale(-1, 1), ss.rotate(this.rotation * Math.PI / 180);
        const us = this.rotation % 180 === 0 ? 1 : Vs / Fs;
        ss.scale(1 / us, us), ss.drawImage(is, Es, qs, Ns, Ks, -Vs / 2, -Fs / 2, Vs, Fs), ss.restore()
      }
      drawWithFit(ss, ds) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && ss instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ss instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!ds || "object" !== typeof ds) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(ds.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== ds.rotation && ![0, 90, 180, 270].includes(ds.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== ds.flip && "boolean" !== typeof ds.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== ds.crop && gs(ds.crop, "options.");
        const xs = ss.canvas.width,
          fs = ss.canvas.height,
          Bs = ds.rotation ?? this.rotation,
          Gs = ds.flip ?? this.flip,
          [Ys, Xs] = Bs % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let rs, Es, qs, Ns, Ks = ds.crop;
        Ks && (Ks = us(Ks, Ys, Xs));
        const {
          sx: ws,
          sy: Ls,
          sWidth: Vs,
          sHeight: Fs
        } = this._unmapSourceRegion(ds.crop?.left ?? 0, ds.crop?.top ?? 0, ds.crop?.width ?? Ys, ds.crop?.height ?? Xs, Bs, Gs);
        if ("fill" === ds.fit) rs = 0, Es = 0, qs = xs, Ns = fs;
        else {
          const [ss, Bs] = ds.crop ? [ds.crop.width, ds.crop.height] : [Ys, Xs], Gs = "contain" === ds.fit ? Math.min(xs / ss, fs / Bs) : Math.max(xs / ss, fs / Bs);
          qs = ss * Gs, Ns = Bs * Gs, rs = (xs - qs) / 2, Es = (fs - Ns) / 2
        }
        ss.save();
        const is = Bs % 180 === 0 ? 1 : qs / Ns;
        ss.translate(xs / 2, fs / 2), Gs && ss.scale(-1, 1), ss.rotate(Bs * Math.PI / 180), ss.scale(1 / is, is), ss.translate(-xs / 2, -fs / 2), ss.drawImage(this.toCanvasImageSource(), ws, Ls, Vs, Fs, rs, Es, qs, Ns), ss.restore()
      }
      _unmapSourceRegion(ss, ds, xs, fs, Bs, Gs) {
        if (Gs) {
          ss = (Bs % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - ss - xs
        }
        return 90 === Bs ? [ss, ds, xs, fs] = [ds, this.squarePixelHeight - ss - xs, fs, xs] : 180 === Bs ? [ss, ds] = [this.squarePixelWidth - ss - xs, this.squarePixelHeight - ds - fs] : 270 === Bs && ([ss, ds, xs, fs] = [this.squarePixelWidth - ds - fs, ss, fs, xs]), {
          sx: ss,
          sy: ds,
          sWidth: xs,
          sHeight: fs
        }
      }
      _drawWithFitAndMipmapping(ss, ds, xs) {
        const fs = ss.width,
          Bs = ss.height,
          [Gs, Ys] = xs.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          Xs = xs.crop ? xs.crop.width : Gs,
          rs = xs.crop ? xs.crop.height : Ys;
        let Es = 0;
        2 * fs < Xs && 2 * Bs < rs && (Es = Math.floor(Math.log2(Math.min(Xs / fs, rs / Bs))));
        const qs = fs * 2 ** Es,
          Ns = Bs * 2 ** Es,
          {
            canvas: Ks,
            context: ws,
            isNew: Ls
          } = Es > 0 ? is(qs, Ns) : {
            canvas: ss,
            context: ds,
            isNew: xs.targetIsFresh
          };
        ws.imageSmoothingQuality = "high", xs.fillBlack ? (ws.fillStyle = "black", ws.fillRect(0, 0, qs, Ns)) : Ls || ws.clearRect(0, 0, qs, Ns), this.drawWithFit(ws, {
          fit: xs.fit,
          rotation: xs.rotation,
          flip: xs.flip,
          crop: xs.crop
        }), ws.globalCompositeOperation = "copy";
        for (let Vs = Es; Vs > 1; Vs--) {
          const ss = fs * 2 ** Vs,
            ds = Bs * 2 ** Vs;
          ws.drawImage(Ks, 0, 0, ss, ds, 0, 0, ss / 2, ds / 2)
        }
        ws.globalCompositeOperation = "source-over", Es > 0 && (ds.imageSmoothingQuality = "high", ds.globalCompositeOperation = "copy", ds.drawImage(Ks, 0, 0, 2 * fs, 2 * Bs, 0, 0, fs, Bs), ds.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, fs.P)(null !== this._data), this._data instanceof qs || this._data instanceof Uint8Array) {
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
          rotation: ds,
          flip: xs
        } = (0, fs.gb)(this.rotation, this.flip, ss.rotate ?? 0, ss.flip ?? !1), [Bs, Gs] = ds % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Ys = ss.crop;
        Ys && (Ys = us(Ys, Bs, Gs));
        const Xs = Ys ? Ys.width : Bs,
          rs = Ys ? Ys.height : Gs,
          Es = Xs / rs;
        let qs, Ns;
        void 0 !== ss.width && void 0 === ss.height ? (qs = ss.width, Ns = qs / Es) : void 0 === ss.width && void 0 !== ss.height ? (Ns = ss.height, qs = Ns * Es) : void 0 !== ss.width && void 0 !== ss.height ? (qs = ss.width, Ns = ss.height) : (qs = Xs, Ns = rs), qs = (0, fs.Gc)(qs, ss.roundDimensionsTo ?? 1), Ns = (0, fs.Gc)(Ns, ss.roundDimensionsTo ?? 1);
        const Ks = {
          width: qs,
          height: Ns,
          fit: ss.fit ?? "fill",
          rotation: ds,
          flip: xs,
          crop: Ys ?? {
            left: 0,
            top: 0,
            width: Bs,
            height: Gs
          },
          alpha: ss.alpha ?? "keep"
        };
        for (const ws of Ls) {
          let ss = ws(this, Ks);
          if ((0, fs.Sb)(ss) && (ss = await ss), null !== ss) return ss
        }
        const {
          canvas: Vs,
          context: Fs,
          isNew: Os
        } = is(Ks.width, Ks.height);
        return this._drawWithFitAndMipmapping(Vs, Fs, {
          fit: Ks.fit,
          rotation: Ks.rotation,
          flip: Ks.flip,
          crop: Ks.crop,
          targetIsFresh: Os,
          fillBlack: "discard" === Ks.alpha
        }), new ws(Vs, {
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
    const Ls = [],
      Vs = [];
    let Fs = 0;
    const is = (ss, ds) => {
      for (const fs of Vs)
        if (fs.canvas.width === ss && fs.canvas.height === ds) return fs.age = Fs++, {
          canvas: fs.canvas,
          context: fs.context,
          isNew: !1
        };
      let xs;
      if ("undefined" !== typeof OffscreenCanvas) xs = new OffscreenCanvas(ss, ds);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        xs = document.createElement("canvas"), xs.width = ss, xs.height = ds
      }
      const Bs = xs.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!Bs) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return Vs.length >= 3 && Vs.splice((0, fs.L)(Vs, (ss => ss.age)), 1), Vs.push({
        canvas: xs,
        context: Bs,
        age: Fs++
      }), {
        canvas: xs,
        context: Bs,
        isNew: !0
      }
    };
    class Os {
      constructor(ss) {
        if (void 0 !== ss) {
          if (!ss || "object" !== typeof ss) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const ds = Object.keys(fs.h);
          if (null != ss.primaries && !ds.includes(ss.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${ds.join(", ")}.`);
          const xs = Object.keys(fs.A);
          if (null != ss.transfer && !xs.includes(ss.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${xs.join(", ")}.`);
          const Bs = Object.keys(fs.p);
          if (null != ss.matrix && !Bs.includes(ss.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Bs.join(", ")}.`);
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
    const ps = ss => "undefined" !== typeof VideoFrame && ss instanceof VideoFrame,
      us = (ss, ds, xs) => {
        const Bs = Math.min(ss.left, ds),
          Gs = Math.min(ss.top, xs),
          Ys = Math.min(ss.width, ds - Bs),
          Xs = Math.min(ss.height, xs - Gs);
        return (0, fs.P)(Ys >= 0), (0, fs.P)(Xs >= 0), {
          left: Bs,
          top: Gs,
          width: Ys,
          height: Xs
        }
      },
      gs = (ss, ds) => {
        if (!ss || "object" !== typeof ss) throw new TypeError(ds + "crop, when provided, must be an object.");
        if (!Number.isInteger(ss.left) || ss.left < 0) throw new TypeError(ds + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(ss.top) || ss.top < 0) throw new TypeError(ds + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(ss.width) || ss.width < 0) throw new TypeError(ds + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(ss.height) || ss.height < 0) throw new TypeError(ds + "crop.height must be a non-negative integer.")
      },
      es = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.colorSpace && !["display-p3", "srgb"].includes(ss.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== ss.format && "string" !== typeof ss.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== ss.layout) {
          if (!Array.isArray(ss.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const ds of ss.layout) {
            if (!ds || "object" !== typeof ds) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(ds.offset) || ds.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(ds.stride) || ds.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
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
      Rs = (ss, ds, xs) => {
        const fs = Ss(ss),
          Bs = [];
        let Gs = 0;
        for (const Ys of fs) {
          const ss = Math.ceil(ds / Ys.widthDivisor),
            fs = Math.ceil(xs / Ys.heightDivisor),
            Xs = ss * Ys.sampleBytes,
            rs = Xs * fs;
          Bs.push({
            offset: Gs,
            stride: Xs
          }), Gs += rs
        }
        return Bs
      },
      Ss = ss => {
        const ds = (ss, ds, xs, fs, Bs) => {
          const Gs = [{
            sampleBytes: ss,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: ds,
            widthDivisor: xs,
            heightDivisor: fs
          }, {
            sampleBytes: ds,
            widthDivisor: xs,
            heightDivisor: fs
          }];
          return Bs && Gs.push({
            sampleBytes: ss,
            widthDivisor: 1,
            heightDivisor: 1
          }), Gs
        };
        switch (ss) {
          case "I420":
            return ds(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return ds(2, 2, 2, 2, !1);
          case "I420A":
            return ds(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return ds(2, 2, 2, 2, !0);
          case "I422":
            return ds(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return ds(2, 2, 2, 1, !1);
          case "I422A":
            return ds(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return ds(2, 2, 2, 1, !0);
          case "I444":
            return ds(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return ds(2, 2, 1, 1, !1);
          case "I444A":
            return ds(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return ds(2, 2, 1, 1, !0);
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
            (0, fs.M)(ss), (0, fs.P)(!1)
        }
      },
      bs = (ss, ds) => {
        const xs = {
            left: 0,
            top: 0,
            width: ss.codedWidth,
            height: ss.codedHeight
          },
          fs = ds.rect,
          Bs = Ws(xs, fs, ss.codedWidth, ss.codedHeight, ss.format),
          Gs = ds.layout;
        let Ys;
        if (ds.format && ds.format !== ss.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(ds.format)) throw new Error("NotSupportedError: Invalid destination format.");
          Ys = ds.format
        } else Ys = ss.format;
        return Hs(Bs, Ys, Gs)
      },
      Ws = (ss, ds, xs, fs, Bs) => {
        const Gs = {
          ...ss
        };
        if (void 0 !== ds) {
          if (0 === ds.width || 0 === ds.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((ds.x || 0) + (ds.width || 0) > xs) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((ds.y || 0) + (ds.height || 0) > fs) throw new TypeError("visibleRect exceeds codedHeight.");
          Gs.x = ds.x || 0, Gs.y = ds.y || 0, Gs.width = ds.width || 0, Gs.height = ds.height || 0
        }
        if (!cs(Bs, Gs)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Gs
      },
      cs = (ss, ds) => {
        if (null === ss) return !0;
        const xs = Ss(ss);
        for (let fs = 0; fs < xs.length; fs++) {
          const ss = xs[fs],
            Bs = ss.widthDivisor,
            Gs = ss.heightDivisor;
          if ((ds.x || 0) % Bs !== 0) return !1;
          if ((ds.y || 0) % Gs !== 0) return !1
        }
        return !0
      },
      Hs = (ss, ds, xs) => {
        const fs = Ss(ds),
          Bs = fs.length;
        if (void 0 !== xs && xs.length !== Bs) throw new TypeError(`Layout must have ${Bs} planes.`);
        let Gs = 0;
        const Ys = [],
          Xs = [];
        for (let rs = 0; rs < Bs; rs++) {
          const ds = fs[rs],
            Bs = ds.sampleBytes,
            Es = ds.widthDivisor,
            qs = ds.heightDivisor,
            Ns = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (Ns.sourceTop = Math.ceil(Math.trunc(ss.y || 0) / qs), Ns.sourceHeight = Math.ceil(Math.trunc(ss.height || 0) / qs), Ns.sourceLeftBytes = Math.floor(Math.trunc(ss.x || 0) / Es) * Bs, Ns.sourceWidthBytes = Math.floor(Math.trunc(ss.width || 0) / Es) * Bs, void 0 !== xs) {
            const ss = xs[rs];
            if (ss.stride < Ns.sourceWidthBytes) throw new TypeError(`Stride for plane ${rs} is too small.`);
            Ns.destinationOffset = ss.offset, Ns.destinationStride = ss.stride
          } else Ns.destinationOffset = Gs, Ns.destinationStride = Ns.sourceWidthBytes;
          const Ks = Ns.destinationStride * Ns.sourceHeight + Ns.destinationOffset;
          if (Ks > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          Xs.push(Ks), Gs = Math.max(Gs, Ks);
          for (let ss = 0; ss < rs; ss++) {
            const ds = Ys[ss];
            if (!(Xs[rs] <= ds.destinationOffset || Xs[ss] <= Ns.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          Ys.push(Ns)
        }
        return {
          allocationSize: Gs,
          computedLayouts: Ys
        }
      },
      vs = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Us {
      constructor() {
        this._referenceCount = 0
      }
    }
    class Ts {
      get microsecondTimestamp() {
        return Math.trunc(fs.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(fs.w * this.duration)
      }
      constructor(ss) {
        if (this._closed = !1, zs(ss)) {
          if (null === ss.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = ss, this.format = ss.format, this.sampleRate = ss.sampleRate, this.numberOfFrames = ss.numberOfFrames, this.numberOfChannels = ss.numberOfChannels, this.timestamp = ss.timestamp / 1e6, this.duration = ss.numberOfFrames / ss.sampleRate
        } else if (ss instanceof Us) {
          if (this._data = ss, ss._referenceCount++, this.format = ss.getFormat(), !vs.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = ss.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = ss.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = ss.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = ss.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!ss || "object" !== typeof ss) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!vs.has(ss.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(ss.sampleRate) || ss.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(ss.numberOfChannels) || 0 === ss.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(ss?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const ds = ss.data.byteLength / (ys(ss.format) * ss.numberOfChannels);
          if (!Number.isInteger(ds)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let xs;
          if (this.format = ss.format, this.sampleRate = ss.sampleRate, this.numberOfFrames = ds, this.numberOfChannels = ss.numberOfChannels, this.timestamp = ss.timestamp, this.duration = ds / ss.sampleRate, ss.data instanceof ArrayBuffer) xs = new Uint8Array(ss.data);
          else {
            if (!ArrayBuffer.isView(ss.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            xs = new Uint8Array(ss.data.buffer, ss.data.byteOffset, ss.data.byteLength)
          }
          const fs = this.numberOfFrames * this.numberOfChannels * ys(this.format);
          if (xs.byteLength < fs) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = xs
        }
        Es?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(ss) {
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ss.planeIndex) || ss.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ss.format && !vs.has(ss.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ss.frameOffset && (!Number.isInteger(ss.frameOffset) || ss.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ss.frameCount && (!Number.isInteger(ss.frameCount) || ss.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const ds = ss.format ?? this.format,
          xs = ss.frameOffset ?? 0;
        if (xs >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const fs = void 0 !== ss.frameCount ? ss.frameCount : this.numberOfFrames - xs;
        if (fs > this.numberOfFrames - xs) throw new RangeError("frameCount out of range");
        const Bs = ys(ds),
          Gs = Zs(ds);
        if (Gs && ss.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Gs && 0 !== ss.planeIndex) throw new RangeError("planeIndex out of range");
        return (Gs ? fs : fs * this.numberOfChannels) * Bs
      }
      copyTo(ss, ds) {
        if (!(0, fs.zb)(ss)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!ds || "object" !== typeof ds) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ds.planeIndex) || ds.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ds.format && !vs.has(ds.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ds.frameOffset && (!Number.isInteger(ds.frameOffset) || ds.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ds.frameCount && (!Number.isInteger(ds.frameCount) || ds.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: xs,
          frameCount: Bs,
          frameOffset: Gs
        } = ds;
        let {
          planeIndex: Ys
        } = ds, Xs = this.format;
        const rs = xs ?? this.format;
        if (!rs) throw new Error("Destination format not determined");
        const Es = this.numberOfFrames,
          qs = this.numberOfChannels,
          Ns = Gs ?? 0;
        if (Ns >= Es) throw new RangeError("frameOffset out of range");
        const Ks = void 0 !== Bs ? Bs : Es - Ns;
        if (Ks > Es - Ns) throw new RangeError("frameCount out of range");
        const ws = ys(rs),
          Ls = Zs(rs);
        if (Ls && Ys >= qs) throw new RangeError("planeIndex out of range");
        if (!Ls && 0 !== Ys) throw new RangeError("planeIndex out of range");
        const Vs = (Ls ? Ks : Ks * qs) * ws;
        if (ss.byteLength < Vs) throw new RangeError("Destination buffer is too small");
        const Fs = (0, fs.bd)(ss),
          is = As(rs);
        if (zs(this._data)) {
          if ((0, fs.Zb)() && qs > 2 && rs !== Xs) return void ls(this._data, Fs, Xs, rs, qs, Ys, Ns, Ks);
          try {
            return void this._data.copyTo(ss, {
              planeIndex: Ys,
              frameOffset: Ns,
              frameCount: Ks,
              format: rs
            })
          } catch (Rs) {
            if ("f32-planar" === rs) throw Rs;
            Xs = "f32-planar"
          }
        }
        const Os = Cs(Xs),
          ps = ys(Xs),
          us = Zs(Xs);
        let gs;
        if (this._data instanceof Us) {
          const ss = ss => {
            const ds = this._data.getDataPlane(ss);
            if (!(ds instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const xs = Es * ps * (us ? 1 : qs);
            if (ds.byteLength !== xs) throw new TypeError(`Data plane ${ss} has invalid size. Expected exactly ${xs} bytes, got ${ds.byteLength} bytes.`);
            return ds
          };
          if (us)
            if (Ls) gs = ss(Ys), Ys = 0;
            else {
              gs = new Uint8Array(Es * ps * qs);
              for (let ds = 0; ds < qs; ds++) {
                const xs = ss(ds);
                gs.set(xs, ds * Es * ps)
              }
            }
          else gs = ss(0)
        } else if (this._data instanceof Uint8Array) gs = this._data;
        else if ((0, fs.P)("f32-planar" === Xs), Ls) gs = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: Ys
        })), this._data.copyTo(gs, {
          format: "f32-planar",
          planeIndex: Ys
        }), Ys = 0;
        else {
          gs = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * qs);
          for (let ss = 0; ss < qs; ss++) this._data.copyTo(gs.subarray(ss * Es * ps, (ss + 1) * Es * ps), {
            format: "f32-planar",
            planeIndex: ss
          })
        }
        const es = (0, fs.bd)(gs);
        for (let fs = 0; fs < Ks; fs++)
          if (Ls) {
            let ss;
            ss = us ? (Ys * Es + (fs + Ns)) * ps : ((fs + Ns) * qs + Ys) * ps;
            is(Fs, fs * ws, Os(es, ss))
          } else
            for (let ss = 0; ss < qs; ss++) {
              let ds;
              ds = us ? (ss * Es + (fs + Ns)) * ps : ((fs + Ns) * qs + ss) * ps;
              is(Fs, (fs * qs + ss) * ws, Os(es, ds))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Us) {
          const ss = new Ts(this._data);
          return ss.setTimestamp(this.timestamp), ss
        }
        if (zs(this._data)) {
          const ss = new Ts(this._data.clone());
          return ss.setTimestamp(this.timestamp), ss
        }
        return new Ts({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(ss) || ss < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(ds) || ds < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (ss > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (ds > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (ds < ss) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const xs = ds - ss,
          fs = ys(this.format);
        let Bs;
        if (Zs(this.format)) {
          const ds = xs * fs;
          if (Bs = new Uint8Array(ds * this.numberOfChannels), xs > 0)
            for (let fs = 0; fs < this.numberOfChannels; fs++) this.copyTo(Bs.subarray(fs * ds, (fs + 1) * ds), {
              planeIndex: fs,
              format: this.format,
              frameOffset: ss,
              frameCount: xs
            })
        } else Bs = new Uint8Array(xs * this.numberOfChannels * fs), xs > 0 && this.copyTo(Bs, {
          planeIndex: 0,
          format: this.format,
          frameOffset: ss,
          frameCount: xs
        });
        return new Ts({
          data: Bs,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + ss / this.sampleRate
        })
      }
      close() {
        this._closed || (Es?.unregister(this), this._data instanceof Us ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : zs(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Us ? this._createAudioDataFromData() : zs(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (Zs(this.format)) {
          const ss = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            ds = new ArrayBuffer(ss * this.numberOfChannels);
          for (let xs = 0; xs < this.numberOfChannels; xs++) this.copyTo(new Uint8Array(ds, xs * ss, ss), {
            planeIndex: xs,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: ds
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
          ds = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let xs = 0; xs < this.numberOfChannels; xs++) this.copyTo(ds, {
          planeIndex: xs,
          format: "f32-planar"
        }), ss.copyToChannel(ds, xs);
        return ss
      }
      setTimestamp(ss) {
        if (!Number.isFinite(ss)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ss
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(ss, ds) {
        if (!(ss instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const xs = ss.numberOfChannels,
          fs = ss.sampleRate,
          Bs = ss.length,
          Gs = Math.floor(24e4 / xs);
        let Ys = 0,
          Xs = Bs;
        for (; Xs > 0;) {
          const Bs = Math.min(Gs, Xs),
            rs = new Float32Array(xs * Bs);
          for (let ds = 0; ds < xs; ds++) ss.copyFromChannel(rs.subarray(ds * Bs, (ds + 1) * Bs), ds, Ys);
          yield new Ts({
            format: "f32-planar",
            sampleRate: fs,
            numberOfFrames: Bs,
            numberOfChannels: xs,
            timestamp: ds + Ys / fs,
            data: rs
          }), Ys += Bs, Xs -= Bs
        }
      }
      static fromAudioBuffer(ss, ds) {
        if (!(ss instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const xs = ss.numberOfChannels,
          fs = ss.sampleRate,
          Bs = ss.length,
          Gs = Math.floor(24e4 / xs);
        let Ys = 0,
          Xs = Bs;
        const rs = [];
        for (; Xs > 0;) {
          const Bs = Math.min(Gs, Xs),
            Es = new Float32Array(xs * Bs);
          for (let ds = 0; ds < xs; ds++) ss.copyFromChannel(Es.subarray(ds * Bs, (ds + 1) * Bs), ds, Ys);
          const qs = new Ts({
            format: "f32-planar",
            sampleRate: fs,
            numberOfFrames: Bs,
            numberOfChannels: xs,
            timestamp: ds + Ys / fs,
            data: Es
          });
          rs.push(qs), Ys += Bs, Xs -= Bs
        }
        return rs
      }
    }
    const ys = ss => {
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
      Zs = ss => {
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
      Cs = ss => {
        switch (ss) {
          case "u8":
          case "u8-planar":
            return (ss, ds) => (ss.getUint8(ds) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (ss, ds) => ss.getInt16(ds, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (ss, ds) => ss.getInt32(ds, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (ss, ds) => ss.getFloat32(ds, !0)
        }
      },
      As = ss => {
        switch (ss) {
          case "u8":
          case "u8-planar":
            return (ss, ds, xs) => ss.setUint8(ds, (0, fs.Z)(Math.round(128 * xs) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (ss, ds, xs) => ss.setInt16(ds, (0, fs.Z)(Math.round(32768 * xs), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (ss, ds, xs) => ss.setInt32(ds, (0, fs.Z)(Math.round(2147483648 * xs), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (ss, ds, xs) => ss.setFloat32(ds, xs, !0)
        }
      },
      zs = ss => "undefined" !== typeof AudioData && ss instanceof AudioData,
      as = ss => {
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
      ls = (ss, ds, xs, Bs, Gs, Ys, Xs, rs) => {
        const Es = Cs(xs),
          qs = As(Bs),
          Ns = ys(xs),
          Ks = ys(Bs),
          ws = Zs(xs);
        if (Zs(Bs))
          if (ws) {
            const Bs = new ArrayBuffer(rs * Ns),
              Gs = (0, fs.bd)(Bs);
            ss.copyTo(Bs, {
              planeIndex: Ys,
              frameOffset: Xs,
              frameCount: rs,
              format: xs
            });
            for (let ss = 0; ss < rs; ss++) {
              qs(ds, ss * Ks, Es(Gs, ss * Ns))
            }
          } else {
            const Bs = new ArrayBuffer(rs * Gs * Ns),
              ws = (0, fs.bd)(Bs);
            ss.copyTo(Bs, {
              planeIndex: 0,
              frameOffset: Xs,
              frameCount: rs,
              format: xs
            });
            for (let ss = 0; ss < rs; ss++) {
              qs(ds, ss * Ks, Es(ws, (ss * Gs + Ys) * Ns))
            }
          }
        else if (ws) {
          const Bs = new ArrayBuffer(rs * Ns),
            Ys = (0, fs.bd)(Bs);
          for (let fs = 0; fs < Gs; fs++) {
            ss.copyTo(Bs, {
              planeIndex: fs,
              frameOffset: Xs,
              frameCount: rs,
              format: xs
            });
            for (let ss = 0; ss < rs; ss++) {
              qs(ds, (ss * Gs + fs) * Ks, Es(Ys, ss * Ns))
            }
          }
        } else {
          const Bs = new ArrayBuffer(rs * Gs * Ns),
            Ys = (0, fs.bd)(Bs);
          ss.copyTo(Bs, {
            planeIndex: 0,
            frameOffset: Xs,
            frameCount: rs,
            format: xs
          });
          for (let ss = 0; ss < rs; ss++)
            for (let xs = 0; xs < Gs; xs++) {
              const fs = ss * Gs + xs;
              qs(ds, fs * Ks, Es(Ys, fs * Ns))
            }
        }
      },
      os = (ss, ds) => {
        const xs = ss.allocationSize({
            format: ds,
            planeIndex: 0
          }),
          fs = new ArrayBuffer(xs);
        return ss.copyTo(fs, {
          format: ds,
          planeIndex: 0
        }), new Ts({
          data: fs,
          format: ds,
          numberOfChannels: ss.numberOfChannels,
          sampleRate: ss.sampleRate,
          timestamp: ss.timestamp,
          duration: ss.duration
        })
      }
  },
  43347: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      h: () => Es,
      l: () => Gs,
      p: () => rs
    });
    const fs = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      Bs = /^WEBVTT(.|\n)*?\n{2}/,
      Gs = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class Ys {
      constructor(ss) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = ss
      }
      parse(ss) {
        let ds;
        if (ss = ss.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), fs.lastIndex = 0, !this.preambleText) {
          if (!Bs.test(ss)) throw new Error("WebVTT preamble incorrect.");
          ds = fs.exec(ss);
          const xs = ss.slice(0, ds?.index ?? ss.length).trimEnd();
          if (!xs) throw new Error("No WebVTT preamble provided.");
          this.preambleText = xs, ds && (ss = ss.slice(ds.index), fs.lastIndex = 0)
        }
        for (; ds = fs.exec(ss);) {
          const xs = ss.slice(0, ds.index),
            Bs = ds[1],
            Gs = ds.index + ds[0].length,
            Ys = ss.indexOf("\n", Gs) + 1,
            Xs = ss.slice(Gs, Ys).trim();
          let Es = ss.indexOf("\n\n", Gs); - 1 === Es && (Es = ss.length);
          const qs = rs(ds[2]),
            Ns = rs(ds[3]) - qs,
            Ks = ss.slice(Ys, Es).trim();
          ss = ss.slice(Es).trimStart(), fs.lastIndex = 0;
          const ws = {
              timestamp: qs / 1e3,
              duration: Ns / 1e3,
              text: Ks,
              identifier: Bs,
              settings: Xs,
              notes: xs
            },
            Ls = {};
          this.preambleEmitted || (Ls.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(ws, Ls)
        }
      }
    }
    const Xs = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      rs = ss => {
        const ds = Xs.exec(ss);
        if (!ds) throw new Error("Expected match.");
        return 36e5 * Number(ds[1] || "0") + 6e4 * Number(ds[2]) + 1e3 * Number(ds[3]) + Number(ds[4])
      },
      Es = ss => {
        const ds = Math.floor(ss / 36e5),
          xs = Math.floor(ss % 36e5 / 6e4),
          fs = Math.floor(ss % 6e4 / 1e3),
          Bs = ss % 1e3;
        return ds.toString().padStart(2, "0") + ":" + xs.toString().padStart(2, "0") + ":" + fs.toString().padStart(2, "0") + "." + Bs.toString().padStart(3, "0")
      }
  },
  43358: (ss, ds, xs) => {
    var fs;
    xs.d(ds, {
      c: () => Es,
      f: () => qs,
      i: () => Ks,
      j: () => Ys
    });
    var Bs = xs(43367),
      Gs = xs(43300);
    "undefined" !== typeof(fs || (fs = xs.t(Bs, 2))) && (fs || (fs = xs.t(Bs, 2)));
    class Ys extends Gs.l {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(ss) {
        !1 !== this._monotonicity && (this._monotonicity = ss)
      }
      _dispatchWrite(ss, ds) {
        this.onwrite?.(ss, ds), this._emit("write", {
          start: ss,
          end: ds
        })
      }
      slice(ss) {
        if (!Number.isInteger(ss) || ss < 0) throw new TypeError("offset must be a non-negative integer.");
        return new Ns(this, ss)
      }
    }
    const Xs = 65536,
      rs = 2 ** 32;
    class Es extends Ys {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !ss || "object" !== typeof ss) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== ss.onFinalize && "function" !== typeof ss.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = ss, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(Xs, {
            maxByteLength: rs
          })
        } catch {
          this._buffer = new ArrayBuffer(Xs), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(Xs);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(ss) {
        let ds = this._buffer.byteLength;
        for (; ds < ss;) ds *= 2;
        if (ds !== this._buffer.byteLength) {
          if (ds > rs) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(ds);
          else {
            const ss = new ArrayBuffer(ds),
              xs = new Uint8Array(ss);
            xs.set(this._bytes, 0), this._buffer = ss, this._bytes = xs
          }
        }
      }
      _start() {}
      _write(ss, ds) {
        this._ensureSize(ds + ss.byteLength), this._bytes.set(ss, ds), this._maxPos = Math.max(this._maxPos, ds + ss.byteLength), this._dispatchWrite(ds, ds + ss.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(ss, ds) {
        return this._bytes.slice(ss, ds)
      }
    }
    class qs extends Ys {
      _start() {}
      _write(ss, ds) {
        this._dispatchWrite(ds, ds + ss.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class Ns extends Ys {
      constructor(ss, ds) {
        super(), this._baseTarget = ss, this._offset = ds
      }
      _start() {}
      _write(ss, ds) {
        this._baseTarget._write(ss, this._offset + ds), this._dispatchWrite(ds, ds + ss.byteLength)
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
    class Ks {
      constructor(ss, ds) {
        if (this.rootPath = ss, this.getTarget = ds, "string" !== typeof ss) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof ds) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43339: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    const fs = "Mediabunny v1.61.3"
  },
  43351: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs
    });
    var fs = xs(43300);
    class Bs {
      constructor(ss, ds) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, ss._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = ss, ss._setMonotonicity(ds), ss._writerAcquired = !0
      }
      start() {
        (0, fs.P)(!this.started), this.target._start(), this.started = !0
      }
      write(ss) {
        (0, fs.P)(this.started && !this.finalized), this.maybeTrackWrites(ss), this.target._write(ss, this.pos), this.pos += ss.byteLength
      }
      seek(ss) {
        this.pos = ss
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, fs.P)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, fs.P)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(ss) {
        if (!this.trackedWrites) return;
        let ds = this.getPos();
        if (ds < this.trackedStart) {
          if (ds + ss.byteLength <= this.trackedStart) return;
          ss = ss.subarray(this.trackedStart - ds), ds = 0
        }
        const xs = ds + ss.byteLength - this.trackedStart;
        let fs = this.trackedWrites.byteLength;
        for (; fs < xs;) fs *= 2;
        if (fs !== this.trackedWrites.byteLength) {
          const ss = new Uint8Array(fs);
          ss.set(this.trackedWrites, 0), this.trackedWrites = ss
        }
        this.trackedWrites.set(ss, ds - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, ds + ss.byteLength)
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