/*! For license information please see 03psyh.261.e1e4f879.chunk.js.LICENSE.txt */
export const id = 261;
export const ids = [261];
export const modules = {
  42964: (ss, Ms, qs) => {
    function Ps() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function as(ss) {
      return ss instanceof Uint8Array && (!Ps() || !Buffer.isBuffer(ss))
    }

    function Ys(ss) {
      return ss instanceof ArrayBuffer
    }

    function bs(ss) {
      return !!Ps() && Buffer.isBuffer(ss)
    }
    var gs = qs(42966).b,
      vs = qs(42971).d,
      Fs = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Ms.e = function(ss) {
      if (!as(ss) && !Ys(ss) && !bs(ss)) throw new TypeError(Fs);
      var Ms = !1,
        qs = !1;
      as(ss) ? Ms = !0 : Ys(ss) && (qs = !0, ss = new Uint8Array(ss));
      var Ps, gs, zs, Xs = new vs(ss),
        ds = Xs.maxCompressedLength();
      if (Ms ? (Ps = new Uint8Array(ds), zs = Xs.compressToBuffer(Ps)) : qs ? (Ps = new ArrayBuffer(ds), gs = new Uint8Array(Ps), zs = Xs.compressToBuffer(gs)) : (Ps = Buffer.alloc(ds), zs = Xs.compressToBuffer(Ps)), !Ps.slice) {
        var os = new Uint8Array(Array.prototype.slice.call(Ps, 0, zs));
        if (Ms) return os;
        if (qs) return os.buffer;
        throw new Error("Not implemented")
      }
      return Ps.slice(0, zs)
    }
  },
  42971: (ss, Ms) => {
    var qs = new Array(15);

    function Ps(ss, Ms) {
      return 506832829 * ss >>> Ms
    }

    function as(ss, Ms) {
      return ss[Ms] + (ss[Ms + 1] << 8) + (ss[Ms + 2] << 16) + (ss[Ms + 3] << 24)
    }

    function Ys(ss, Ms, qs) {
      return ss[Ms] === ss[qs] && ss[Ms + 1] === ss[qs + 1] && ss[Ms + 2] === ss[qs + 2] && ss[Ms + 3] === ss[qs + 3]
    }

    function bs(ss, Ms, qs, Ps, as) {
      return qs <= 60 ? (Ps[as] = qs - 1 << 2, as += 1) : qs < 256 ? (Ps[as] = 240, Ps[as + 1] = qs - 1, as += 2) : (Ps[as] = 244, Ps[as + 1] = qs - 1 & 255, Ps[as + 2] = qs - 1 >>> 8, as += 3),
        function(ss, Ms, qs, Ps, as) {
          var Ys;
          for (Ys = 0; Ys < as; Ys++) qs[Ps + Ys] = ss[Ms + Ys]
        }(ss, Ms, Ps, as, qs), as + qs
    }

    function gs(ss, Ms, qs, Ps) {
      return Ps < 12 && qs < 2048 ? (ss[Ms] = 1 + (Ps - 4 << 2) + (qs >>> 8 << 5), ss[Ms + 1] = 255 & qs, Ms + 2) : (ss[Ms] = 2 + (Ps - 1 << 2), ss[Ms + 1] = 255 & qs, ss[Ms + 2] = qs >>> 8, Ms + 3)
    }

    function vs(ss, Ms, qs, Ps) {
      for (; Ps >= 68;) Ms = gs(ss, Ms, qs, 64), Ps -= 64;
      return Ps > 64 && (Ms = gs(ss, Ms, qs, 60), Ps -= 60), gs(ss, Ms, qs, Ps)
    }

    function Fs(ss, Ms, gs, Fs, zs) {
      for (var Xs = 1; 1 << Xs <= gs && Xs <= 14;) Xs += 1;
      var ds = 32 - (Xs -= 1);
      "undefined" === typeof qs[Xs] && (qs[Xs] = new Uint16Array(1 << Xs));
      var os, Bs = qs[Xs];
      for (os = 0; os < Bs.length; os++) Bs[os] = 0;
      var Os, is, Ds, ts, Gs, Zs, Us, Qs, Ws, Es, cs = Ms + gs,
        Ss = Ms,
        ps = Ms,
        Hs = !0;
      if (gs >= 15)
        for (Os = cs - 15, Ds = Ps(as(ss, Ms += 1), ds); Hs;) {
          Zs = 32, ts = Ms;
          do {
            if (is = Ds, Us = Zs >>> 5, Zs += 1, ts = (Ms = ts) + Us, Ms > Os) {
              Hs = !1;
              break
            }
            Ds = Ps(as(ss, ts), ds), Gs = Ss + Bs[is], Bs[is] = Ms - Ss
          } while (!Ys(ss, Ms, Gs));
          if (!Hs) break;
          zs = bs(ss, ps, Ms - ps, Fs, zs);
          do {
            for (Qs = Ms, Ws = 4; Ms + Ws < cs && ss[Ms + Ws] === ss[Gs + Ws];) Ws += 1;
            if (Ms += Ws, zs = vs(Fs, zs, Qs - Gs, Ws), ps = Ms, Ms >= Os) {
              Hs = !1;
              break
            }
            Bs[Ps(as(ss, Ms - 1), ds)] = Ms - 1 - Ss, Gs = Ss + Bs[Es = Ps(as(ss, Ms), ds)], Bs[Es] = Ms - Ss
          } while (Ys(ss, Ms, Gs));
          if (!Hs) break;
          Ds = Ps(as(ss, Ms += 1), ds)
        }
      return ps < cs && (zs = bs(ss, ps, cs - ps, Fs, zs)), zs
    }

    function zs(ss) {
      this.array = ss
    }
    zs.prototype.maxCompressedLength = function() {
      var ss = this.array.length;
      return 32 + ss + Math.floor(ss / 6)
    }, zs.prototype.compressToBuffer = function(ss) {
      var Ms, qs = this.array,
        Ps = qs.length,
        as = 0,
        Ys = 0;
      for (Ys = function(ss, Ms, qs) {
          do {
            Ms[qs] = 127 & ss, (ss >>>= 7) > 0 && (Ms[qs] += 128), qs += 1
          } while (ss > 0);
          return qs
        }(Ps, ss, Ys); as < Ps;) Ys = Fs(qs, as, Ms = Math.min(Ps - as, 65536), ss, Ys), as += Ms;
      return Ys
    }, Ms.d = zs
  },
  42966: (ss, Ms) => {
    var qs = [0, 255, 65535, 16777215, 4294967295];

    function Ps(ss, Ms, qs, Ps, as) {
      var Ys;
      for (Ys = 0; Ys < as; Ys++) qs[Ps + Ys] = ss[Ms + Ys]
    }

    function as(ss, Ms, qs, Ps) {
      var as;
      for (as = 0; as < Ps; as++) ss[Ms + as] = ss[Ms - qs + as]
    }

    function Ys(ss) {
      this.array = ss, this.pos = 0
    }
    Ys.prototype.readUncompressedLength = function() {
      for (var ss, Ms, qs = 0, Ps = 0; Ps < 32 && this.pos < this.array.length;) {
        if (ss = this.array[this.pos], this.pos += 1, (Ms = 127 & ss) << Ps >>> Ps !== Ms) return -1;
        if (qs |= Ms << Ps, ss < 128) return qs;
        Ps += 7
      }
      return -1
    }, Ys.prototype.uncompressToBuffer = function(ss) {
      for (var Ms, Ys, bs, gs, vs = this.array, Fs = vs.length, zs = this.pos, Xs = 0; zs < vs.length;)
        if (Ms = vs[zs], zs += 1, 0 === (3 & Ms)) {
          if ((Ys = 1 + (Ms >>> 2)) > 60) {
            if (zs + 3 >= Fs) return !1;
            bs = Ys - 60, Ys = 1 + ((Ys = vs[zs] + (vs[zs + 1] << 8) + (vs[zs + 2] << 16) + (vs[zs + 3] << 24)) & qs[bs]), zs += bs
          }
          if (zs + Ys > Fs) return !1;
          Ps(vs, zs, ss, Xs, Ys), zs += Ys, Xs += Ys
        } else {
          switch (3 & Ms) {
            case 1:
              Ys = 4 + (Ms >>> 2 & 7), gs = vs[zs] + (Ms >>> 5 << 8), zs += 1;
              break;
            case 2:
              if (zs + 1 >= Fs) return !1;
              Ys = 1 + (Ms >>> 2), gs = vs[zs] + (vs[zs + 1] << 8), zs += 2;
              break;
            case 3:
              if (zs + 3 >= Fs) return !1;
              Ys = 1 + (Ms >>> 2), gs = vs[zs] + (vs[zs + 1] << 8) + (vs[zs + 2] << 16) + (vs[zs + 3] << 24), zs += 4
          }
          if (0 === gs || gs > Xs) return !1;
          as(ss, Xs, gs, Ys), Xs += Ys
        } return !0
    }, Ms.b = Ys
  },
  38639: ss => {
    ss.exports = function(ss, Ms, qs, Ps) {
      var as = self || window;
      try {
        try {
          var Ys;
          try {
            Ys = new as.Blob([ss])
          } catch (Fs) {
            (Ys = new(as.BlobBuilder || as.WebKitBlobBuilder || as.MozBlobBuilder || as.MSBlobBuilder)).append(ss), Ys = Ys.getBlob()
          }
          var bs = as.URL || as.webkitURL,
            gs = bs.createObjectURL(Ys),
            vs = new as[Ms](gs, qs);
          return bs.revokeObjectURL(gs), vs
        } catch (Fs) {
          return new as[Ms]("data:application/javascript,".concat(encodeURIComponent(ss)), qs)
        }
      } catch (Fs) {
        if (!Ps) throw Error("Inline worker is not supported");
        return new as[Ms](Ps, qs)
      }
    }
  },
  43085: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      g: () => as,
      h: () => Fs,
      l: () => os,
      o: () => bs,
      q: () => Bs
    });
    var Ps = qs(43090);
    const as = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Ys = [-1, 1, 2, 3, 4, 5, 6, 8],
      bs = ss => {
        if (!ss || ss.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const Ms = new Ps.d(ss),
          qs = gs(Ms),
          {
            frequencyIndex: as,
            sampleRate: bs
          } = vs(Ms),
          Fs = Ms.readBits(4);
        let zs = null;
        Fs >= 1 && Fs <= 7 && (zs = Ys[Fs]);
        let Xs = qs,
          ds = !1,
          os = bs;
        if (5 === qs || 29 === qs) ds = 29 === qs, os = vs(Ms).sampleRate, Xs = gs(Ms), 22 === Xs && Ms.skipBits(4);
        else
          for (; Ms.getBitsLeft() > 15;) {
            const ss = Ms.pos;
            if (695 === Ms.readBits(11)) {
              5 === gs(Ms) && Ms.readBits(1) && (os = vs(Ms).sampleRate, Ms.getBitsLeft() > 11 && 1352 === Ms.readBits(11) && (ds = !!Ms.readBits(1)));
              break
            }
            Ms.pos = ss + 1
          }
        return null !== zs && zs > 1 && (ds = !1), {
          objectType: qs,
          coreObjectType: Xs,
          frequencyIndex: as,
          channelConfiguration: Fs,
          outputSampleRate: os,
          outputNumberOfChannels: ds && 1 === zs ? 2 : zs
        }
      },
      gs = ss => {
        const Ms = ss.readBits(5);
        return 31 === Ms ? 32 + ss.readBits(6) : Ms
      },
      vs = ss => {
        const Ms = ss.readBits(4);
        return 15 === Ms ? {
          frequencyIndex: Ms,
          sampleRate: ss.readBits(24)
        } : {
          frequencyIndex: Ms,
          sampleRate: Ms < as.length ? as[Ms] : null
        }
      },
      Fs = ss => {
        const Ms = 5 === ss.objectType || 29 === ss.objectType,
          qs = 29 === ss.objectType,
          as = Ms ? ss.outputSampleRate / 2 : ss.outputSampleRate,
          bs = qs ? 1 : ss.outputNumberOfChannels,
          gs = Ys.indexOf(bs);
        if (-1 === gs) throw new TypeError(`Unsupported number of channels: ${ss.outputNumberOfChannels}`);
        let vs = 16;
        ss.objectType >= 32 && (vs += 6), 15 === ds(as) && (vs += 24), Ms && (vs += 9, 15 === ds(ss.outputSampleRate) && (vs += 24));
        const Fs = Math.ceil(vs / 8),
          os = new Uint8Array(Fs),
          Bs = new Ps.d(os);
        return zs(Bs, ss.objectType), Xs(Bs, as), Bs.writeBits(4, gs), Ms && (Xs(Bs, ss.outputSampleRate), zs(Bs, 2)), Bs.writeBits(3, 0), os
      },
      zs = (ss, Ms) => {
        Ms < 32 ? ss.writeBits(5, Ms) : (ss.writeBits(5, 31), ss.writeBits(6, Ms - 32))
      },
      Xs = (ss, Ms) => {
        const qs = ds(Ms);
        ss.writeBits(4, qs), 15 === qs && ss.writeBits(24, Ms)
      },
      ds = ss => {
        const Ms = as.indexOf(ss);
        return -1 === Ms ? 15 : Ms
      },
      os = ss => {
        const Ms = new Uint8Array(7),
          qs = new Ps.d(Ms),
          {
            coreObjectType: as,
            frequencyIndex: Ys,
            channelConfiguration: bs
          } = ss,
          gs = as - 1;
        return qs.writeBits(12, 4095), qs.writeBits(1, 0), qs.writeBits(2, 0), qs.writeBits(1, 1), qs.writeBits(2, gs), qs.writeBits(4, Ys), qs.writeBits(1, 0), qs.writeBits(3, bs), qs.writeBits(1, 0), qs.writeBits(1, 0), qs.writeBits(1, 0), qs.writeBits(1, 0), qs.skipBits(13), qs.writeBits(11, 2047), qs.writeBits(2, 0), {
          header: Ms,
          bitstream: qs
        }
      },
      Bs = (ss, Ms) => {
        ss.pos = 30, ss.writeBits(13, Ms)
      }
  },
  43090: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps
    });
    class Ps {
      constructor(ss) {
        this.bytes = ss, this.pos = 0
      }
      seekToByte(ss) {
        this.pos = 8 * ss
      }
      readBit() {
        const ss = Math.floor(this.pos / 8),
          Ms = this.bytes[ss] ?? 0,
          qs = 7 - (7 & this.pos),
          Ps = (Ms & 1 << qs) >> qs;
        return this.pos++, Ps
      }
      readBits(ss) {
        if (1 === ss) return this.readBit();
        let Ms = 0;
        for (let qs = 0; qs < ss; qs++) Ms <<= 1, Ms |= this.readBit();
        return Ms
      }
      writeBits(ss, Ms) {
        const qs = this.pos + ss;
        for (let Ps = this.pos; Ps < qs; Ps++) {
          const ss = Math.floor(Ps / 8);
          let as = this.bytes[ss];
          const Ys = 7 - (7 & Ps);
          as &= ~(1 << Ys), as |= (Ms & 1 << qs - Ps - 1) >> qs - Ps - 1 << Ys, this.bytes[ss] = as
        }
        this.pos = qs
      }
      copyBits(ss, Ms) {
        let qs = 0;
        for (; qs < ss - 7; qs += 8) this.writeBits(8, Ms.readBits(8));
        const Ps = ss - qs;
        Ps > 0 && this.writeBits(Ps, Ms.readBits(Ps))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const ss = this.pos / 8,
          Ms = this.bytes[ss] ?? 0;
        return this.pos += 8, Ms
      }
      skipBits(ss) {
        this.pos += ss
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const ss = new Ps(this.bytes);
        return ss.pos = this.pos, ss
      }
    }
  },
  43101: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => MM,
      h: () => vs,
      k: () => qM,
      n: () => rs,
      o: () => Fs,
      p: () => es,
      s: () => JM,
      v: () => Ds,
      y: () => ts,
      B: () => ms,
      E: () => Us,
      G: () => ls,
      K: () => ws,
      M: () => Cs,
      L: () => Gs,
      Q: () => ps,
      U: () => Bs,
      Y: () => Ss,
      ab: () => Rs,
      bb: () => ds,
      eb: () => os,
      gb: () => sM,
      hb: () => oM,
      kb: () => aM,
      mb: () => Vs,
      pb: () => hs,
      rb: () => us,
      ub: () => Zs,
      yb: () => Ts
    });
    var Ps = qs(43094),
      as = qs(43075),
      Ys = qs(43110);
    const bs = [48e3, 44100, 32e3],
      gs = [24e3, 22050, 16e3];
    var vs, Fs, zs = qs(43090),
      Xs = qs(43116);
    ! function(ss) {
      ss[ss.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", ss[ss.SLICE_DPA = 2] = "SLICE_DPA", ss[ss.SLICE_DPB = 3] = "SLICE_DPB", ss[ss.SLICE_DPC = 4] = "SLICE_DPC", ss[ss.IDR = 5] = "IDR", ss[ss.SEI = 6] = "SEI", ss[ss.SPS = 7] = "SPS", ss[ss.PPS = 8] = "PPS", ss[ss.AUD = 9] = "AUD", ss[ss.SPS_EXT = 13] = "SPS_EXT"
    }(vs || (vs = {})),
    function(ss) {
      ss[ss.RASL_N = 8] = "RASL_N", ss[ss.RASL_R = 9] = "RASL_R", ss[ss.BLA_W_LP = 16] = "BLA_W_LP", ss[ss.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", ss[ss.VPS_NUT = 32] = "VPS_NUT", ss[ss.SPS_NUT = 33] = "SPS_NUT", ss[ss.PPS_NUT = 34] = "PPS_NUT", ss[ss.AUD_NUT = 35] = "AUD_NUT", ss[ss.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", ss[ss.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(Fs || (Fs = {}));
    const ds = function*(ss) {
        let Ms = 0,
          qs = -1;
        for (; Ms < ss.length - 2;) {
          const Ps = ss.indexOf(0, Ms);
          if (-1 === Ps || Ps >= ss.length - 2) break;
          Ms = Ps;
          let as = 0;
          Ms + 3 < ss.length && 0 === ss[Ms + 1] && 0 === ss[Ms + 2] && 1 === ss[Ms + 3] ? as = 4 : 0 === ss[Ms + 1] && 1 === ss[Ms + 2] && (as = 3), 0 !== as ? (-1 !== qs && Ms > qs && (yield {
            offset: qs,
            length: Ms - qs
          }), qs = Ms + as, Ms = qs) : Ms++
        } - 1 !== qs && qs < ss.length && (yield {
          offset: qs,
          length: ss.length - qs
        })
      },
      os = function*(ss, Ms) {
        let qs = 0;
        const Ps = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
        for (; qs + Ms <= ss.length;) {
          let ss;
          1 === Ms ? ss = Ps.getUint8(qs) : 2 === Ms ? ss = Ps.getUint16(qs, !1) : 3 === Ms ? ss = (0, as.yb)(Ps, qs, !1) : ((0, as.J)(4 === Ms), ss = Ps.getUint32(qs, !1)), qs += Ms, yield {
            offset: qs,
            length: ss
          }, qs += ss
        }
      },
      Bs = ss => 31 & ss,
      Os = ss => {
        const Ms = [],
          qs = ss.length;
        for (let Ps = 0; Ps < qs; Ps++) Ps + 2 < qs && 0 === ss[Ps] && 0 === ss[Ps + 1] && 3 === ss[Ps + 2] ? (Ms.push(0, 0), Ps += 2) : Ms.push(ss[Ps]);
        return new Uint8Array(Ms)
      },
      is = new Uint8Array([0, 0, 0, 1]),
      Ds = ss => {
        const Ms = ss.reduce(((ss, Ms) => ss + is.byteLength + Ms.byteLength), 0),
          qs = new Uint8Array(Ms);
        let Ps = 0;
        for (const as of ss) qs.set(is, Ps), Ps += is.byteLength, qs.set(as, Ps), Ps += as.byteLength;
        return qs
      },
      ts = (ss, Ms) => {
        const qs = ss.reduce(((ss, qs) => ss + Ms + qs.byteLength), 0),
          Ps = new Uint8Array(qs);
        let Ys = 0;
        for (const bs of ss) {
          const ss = new DataView(Ps.buffer, Ps.byteOffset, Ps.byteLength);
          switch (Ms) {
            case 1:
              ss.setUint8(Ys, bs.byteLength);
              break;
            case 2:
              ss.setUint16(Ys, bs.byteLength, !1);
              break;
            case 3:
              (0, as.ad)(ss, Ys, bs.byteLength, !1);
              break;
            case 4:
              ss.setUint32(Ys, bs.byteLength, !1)
          }
          Ys += Ms, Ps.set(bs, Ys), Ys += bs.byteLength
        }
        return Ps
      },
      Gs = ss => {
        try {
          const Ms = [],
            qs = [],
            Ps = [];
          for (const as of ds(ss)) {
            const Ys = ss.subarray(as.offset, as.offset + as.length),
              bs = Bs(Ys[0]);
            bs === vs.SPS ? Ms.push(Ys) : bs === vs.PPS ? qs.push(Ys) : bs === vs.SPS_EXT && Ps.push(Ys)
          }
          if (0 === Ms.length) return null;
          if (0 === qs.length) return null;
          const Ys = Ms[0],
            bs = Ws(Ys);
          (0, as.J)(null !== bs);
          const gs = 100 === bs.profileIdc || 110 === bs.profileIdc || 122 === bs.profileIdc || 144 === bs.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: bs.profileIdc,
            profileCompatibility: bs.constraintFlags,
            avcLevelIndication: bs.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: Ms,
            pictureParameterSets: qs,
            chromaFormat: gs ? bs.chromaFormatIdc : null,
            bitDepthLumaMinus8: gs ? bs.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: gs ? bs.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: gs ? Ps : null
          }
        } catch (Ms) {
          return Ys.e._error("Error building AVC Decoder Configuration Record:", Ms), null
        }
      },
      Zs = ss => {
        const Ms = [];
        Ms.push(ss.configurationVersion), Ms.push(ss.avcProfileIndication), Ms.push(ss.profileCompatibility), Ms.push(ss.avcLevelIndication), Ms.push(252 | 3 & ss.lengthSizeMinusOne), Ms.push(224 | 31 & ss.sequenceParameterSets.length);
        for (const qs of ss.sequenceParameterSets) {
          const ss = qs.byteLength;
          Ms.push(ss >> 8), Ms.push(255 & ss);
          for (let Ps = 0; Ps < ss; Ps++) Ms.push(qs[Ps])
        }
        Ms.push(ss.pictureParameterSets.length);
        for (const qs of ss.pictureParameterSets) {
          const ss = qs.byteLength;
          Ms.push(ss >> 8), Ms.push(255 & ss);
          for (let Ps = 0; Ps < ss; Ps++) Ms.push(qs[Ps])
        }
        if ((100 === ss.avcProfileIndication || 110 === ss.avcProfileIndication || 122 === ss.avcProfileIndication || 144 === ss.avcProfileIndication) && null !== ss.chromaFormat) {
          (0, as.J)(null !== ss.bitDepthLumaMinus8), (0, as.J)(null !== ss.bitDepthChromaMinus8), (0, as.J)(null !== ss.sequenceParameterSetExt), Ms.push(252 | 3 & ss.chromaFormat), Ms.push(248 | 7 & ss.bitDepthLumaMinus8), Ms.push(248 | 7 & ss.bitDepthChromaMinus8), Ms.push(ss.sequenceParameterSetExt.length);
          for (const qs of ss.sequenceParameterSetExt) {
            const ss = qs.byteLength;
            Ms.push(ss >> 8), Ms.push(255 & ss);
            for (let Ps = 0; Ps < ss; Ps++) Ms.push(qs[Ps])
          }
        }
        return new Uint8Array(Ms)
      },
      Us = ss => {
        try {
          const Ms = (0, as.nd)(ss);
          let qs = 0;
          const Ps = Ms.getUint8(qs++),
            Ys = Ms.getUint8(qs++),
            bs = Ms.getUint8(qs++),
            gs = Ms.getUint8(qs++),
            vs = 3 & Ms.getUint8(qs++),
            Fs = 31 & Ms.getUint8(qs++),
            zs = [];
          for (let as = 0; as < Fs; as++) {
            const Ps = Ms.getUint16(qs, !1);
            qs += 2, zs.push(ss.subarray(qs, qs + Ps)), qs += Ps
          }
          const Xs = Ms.getUint8(qs++),
            ds = [];
          for (let as = 0; as < Xs; as++) {
            const Ps = Ms.getUint16(qs, !1);
            qs += 2, ds.push(ss.subarray(qs, qs + Ps)), qs += Ps
          }
          const os = {
            configurationVersion: Ps,
            avcProfileIndication: Ys,
            profileCompatibility: bs,
            avcLevelIndication: gs,
            lengthSizeMinusOne: vs,
            sequenceParameterSets: zs,
            pictureParameterSets: ds,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Ys || 110 === Ys || 122 === Ys || 144 === Ys) && qs + 4 <= ss.length) {
            const Ps = 3 & Ms.getUint8(qs++),
              as = 7 & Ms.getUint8(qs++),
              Ys = 7 & Ms.getUint8(qs++),
              bs = Ms.getUint8(qs++);
            os.chromaFormat = Ps, os.bitDepthLumaMinus8 = as, os.bitDepthChromaMinus8 = Ys;
            const gs = [];
            for (let vs = 0; vs < bs; vs++) {
              const Ps = Ms.getUint16(qs, !1);
              qs += 2, gs.push(ss.subarray(qs, qs + Ps)), qs += Ps
            }
            os.sequenceParameterSetExt = gs
          }
          return os
        } catch (Ms) {
          return Ys.e._error("Error deserializing AVC Decoder Configuration Record:", Ms), null
        }
      },
      Qs = {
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
      Ws = ss => {
        try {
          const Ms = Os(ss),
            qs = new zs.d(Ms);
          qs.skipBits(1), qs.skipBits(2);
          if (7 !== qs.readBits(5)) return null;
          const Ys = qs.readAlignedByte(),
            bs = qs.readAlignedByte(),
            gs = qs.readAlignedByte();
          (0, as.Gc)(qs);
          let vs = 1,
            Fs = 0,
            Xs = 0,
            ds = 0;
          if (100 === Ys || 110 === Ys || 122 === Ys || 244 === Ys || 44 === Ys || 83 === Ys || 86 === Ys || 118 === Ys || 128 === Ys) {
            vs = (0, as.Gc)(qs), 3 === vs && (ds = qs.readBits(1)), Fs = (0, as.Gc)(qs), Xs = (0, as.Gc)(qs), qs.skipBits(1);
            if (qs.readBits(1))
              for (let ss = 0; ss < (3 !== vs ? 8 : 12); ss++) {
                if (qs.readBits(1)) {
                  const Ms = ss < 6 ? 16 : 64;
                  let Ps = 8,
                    Ys = 8;
                  for (let ss = 0; ss < Ms; ss++) {
                    if (0 !== Ys) {
                      Ys = (Ps + (0, as.Ic)(qs) + 256) % 256
                    }
                    Ps = 0 === Ys ? Ps : Ys
                  }
                }
              }
          }(0, as.Gc)(qs);
          const os = (0, as.Gc)(qs);
          if (0 === os)(0, as.Gc)(qs);
          else if (1 === os) {
            qs.skipBits(1), (0, as.Ic)(qs), (0, as.Ic)(qs);
            const ss = (0, as.Gc)(qs);
            for (let Ms = 0; Ms < ss; Ms++)(0, as.Ic)(qs)
          }(0, as.Gc)(qs), qs.skipBits(1);
          const Bs = (0, as.Gc)(qs),
            is = (0, as.Gc)(qs),
            Ds = 16 * (Bs + 1),
            ts = 16 * (is + 1);
          let Gs = Ds,
            Zs = ts;
          const Us = qs.readBits(1);
          Us || qs.skipBits(1), qs.skipBits(1);
          if (qs.readBits(1)) {
            const ss = (0, as.Gc)(qs),
              Ms = (0, as.Gc)(qs),
              Ps = (0, as.Gc)(qs),
              Ys = (0, as.Gc)(qs);
            let bs, gs;
            if (0 === (0 === ds ? vs : 0)) bs = 1, gs = 2 - Us;
            else {
              bs = 3 === vs ? 1 : 2, gs = (1 === vs ? 2 : 1) * (2 - Us)
            }
            Gs -= bs * (ss + Ms), Zs -= gs * (Ps + Ys)
          }
          let Ws = 2,
            cs = 2,
            Ss = 2,
            ps = 0,
            Hs = {
              num: 1,
              den: 1
            },
            Ks = null,
            ns = null,
            Is = null,
            ks = null;
          const xs = qs.pos;
          if (qs.readBits(1)) {
            if (qs.readBits(1)) {
              const ss = qs.readBits(8);
              if (255 === ss) Hs = {
                num: qs.readBits(16),
                den: qs.readBits(16)
              };
              else {
                const Ms = Qs[ss];
                Ms && (Hs = Ms)
              }
            }
            qs.readBits(1) && qs.skipBits(1);
            if (qs.readBits(1)) {
              qs.skipBits(3), ps = qs.readBits(1);
              qs.readBits(1) && (Ws = qs.readBits(8), cs = qs.readBits(8), Ss = qs.readBits(8))
            }
            qs.readBits(1) && ((0, as.Gc)(qs), (0, as.Gc)(qs));
            qs.readBits(1) && (qs.skipBits(32), qs.skipBits(32), qs.skipBits(1));
            const ss = qs.readBits(1);
            ss && Es(qs);
            const Ms = qs.readBits(1);
            Ms && Es(qs), (ss || Ms) && qs.skipBits(1), qs.skipBits(1), Is = qs.pos, ks = qs.readBits(1), ks && (qs.skipBits(1), (0, as.Gc)(qs), (0, as.Gc)(qs), (0, as.Gc)(qs), (0, as.Gc)(qs), Ks = (0, as.Gc)(qs), ns = (0, as.Gc)(qs))
          }
          if (null === Ks) {
            (0, as.J)(null === ns);
            if (44 !== Ys && 86 !== Ys && 100 !== Ys && 110 !== Ys && 122 !== Ys && 244 !== Ys || !(16 & bs)) {
              const ss = Bs + 1,
                Ms = (2 - Us) * (is + 1),
                qs = Ps.g.find((ss => ss.level >= gs)) ?? (0, as.jc)(Ps.g),
                Ys = Math.min(Math.floor(qs.maxDpbMbs / (ss * Ms)), 16);
              Ks = Ys, ns = Ys
            } else Ks = 0, ns = 0
          }
          return (0, as.J)(null !== ns), {
            emulationUnpreventedBytes: Ms,
            profileIdc: Ys,
            constraintFlags: bs,
            levelIdc: gs,
            frameMbsOnlyFlag: Us,
            chromaFormatIdc: vs,
            bitDepthLumaMinus8: Fs,
            bitDepthChromaMinus8: Xs,
            codedWidth: Ds,
            codedHeight: ts,
            displayWidth: Gs,
            displayHeight: Zs,
            pixelAspectRatio: Hs,
            colourPrimaries: Ws,
            matrixCoefficients: Ss,
            transferCharacteristics: cs,
            fullRangeFlag: ps,
            numReorderFrames: Ks,
            maxDecFrameBuffering: ns,
            vuiParametersFlagBitOffset: xs,
            bitstreamRestrictionFlagBitOffset: Is,
            bitstreamRestrictionFlag: ks
          }
        } catch (Ms) {
          return Ys.e._error("Error parsing AVC SPS:", Ms), null
        }
      },
      Es = ss => {
        const Ms = (0, as.Gc)(ss);
        ss.skipBits(4), ss.skipBits(4);
        for (let qs = 0; qs <= Ms; qs++)(0, as.Gc)(ss), (0, as.Gc)(ss), ss.skipBits(1);
        ss.skipBits(5), ss.skipBits(5), ss.skipBits(5), ss.skipBits(5)
      },
      cs = (ss, Ms) => {
        if (Ms.description) {
          const qs = 3 & (0, as.pd)(Ms.description)[21];
          return os(ss, qs + 1)
        }
        return ds(ss)
      },
      Ss = ss => ss >> 1 & 63,
      ps = ss => {
        try {
          const Ms = [],
            qs = [],
            Ps = [],
            bs = [];
          for (const as of ds(ss)) {
            const Ys = ss.subarray(as.offset, as.offset + as.length),
              gs = Ss(Ys[0]);
            gs === Fs.VPS_NUT ? Ms.push(Ys) : gs === Fs.SPS_NUT ? qs.push(Ys) : gs === Fs.PPS_NUT ? Ps.push(Ys) : gs !== Fs.PREFIX_SEI_NUT && gs !== Fs.SUFFIX_SEI_NUT || bs.push(Ys)
          }
          if (0 === qs.length || 0 === Ps.length) return null;
          const gs = (ss => {
            try {
              const Ms = new zs.d(Os(ss));
              Ms.skipBits(16), Ms.readBits(4);
              const qs = Ms.readBits(3),
                Ps = Ms.readBits(1),
                {
                  general_profile_space: Ys,
                  general_tier_flag: bs,
                  general_profile_idc: gs,
                  general_profile_compatibility_flags: vs,
                  general_constraint_indicator_flags: Fs,
                  general_level_idc: Xs
                } = Hs(Ms, qs);
              (0, as.Gc)(Ms);
              const ds = (0, as.Gc)(Ms);
              let os = 0;
              3 === ds && (os = Ms.readBits(1));
              const Bs = (0, as.Gc)(Ms),
                is = (0, as.Gc)(Ms);
              let Ds = Bs,
                ts = is;
              if (Ms.readBits(1)) {
                const ss = (0, as.Gc)(Ms),
                  qs = (0, as.Gc)(Ms),
                  Ps = (0, as.Gc)(Ms),
                  Ys = (0, as.Gc)(Ms);
                let bs = 1,
                  gs = 1;
                const vs = 0 === os ? ds : 0;
                1 === vs ? (bs = 2, gs = 2) : 2 === vs && (bs = 2, gs = 1), Ds -= (ss + qs) * bs, ts -= (Ps + Ys) * gs
              }
              const Gs = (0, as.Gc)(Ms),
                Zs = (0, as.Gc)(Ms);
              (0, as.Gc)(Ms);
              const Us = Ms.readBits(1);
              let Qs = 0;
              for (let ss = Us ? 0 : qs; ss <= qs; ss++)(0, as.Gc)(Ms), Qs = (0, as.Gc)(Ms), (0, as.Gc)(Ms);
              (0, as.Gc)(Ms), (0, as.Gc)(Ms), (0, as.Gc)(Ms), (0, as.Gc)(Ms), (0, as.Gc)(Ms), (0, as.Gc)(Ms), Ms.readBits(1) && Ms.readBits(1) && Ks(Ms), Ms.skipBits(1), Ms.skipBits(1), Ms.readBits(1) && (Ms.skipBits(4), Ms.skipBits(4), (0, as.Gc)(Ms), (0, as.Gc)(Ms), Ms.skipBits(1));
              const Ws = (0, as.Gc)(Ms);
              if (ns(Ms, Ws), Ms.readBits(1)) {
                const ss = (0, as.Gc)(Ms);
                for (let qs = 0; qs < ss; qs++)(0, as.Gc)(Ms), Ms.skipBits(1)
              }
              Ms.skipBits(1), Ms.skipBits(1);
              let Es = 2,
                cs = 2,
                Ss = 2,
                ps = 0,
                Is = 0,
                xs = {
                  num: 1,
                  den: 1
                };
              if (Ms.readBits(1)) {
                const ss = ks(Ms, qs);
                xs = ss.pixelAspectRatio, Es = ss.colourPrimaries, cs = ss.transferCharacteristics, Ss = ss.matrixCoefficients, ps = ss.fullRangeFlag, Is = ss.minSpatialSegmentationIdc
              }
              return {
                displayWidth: Ds,
                displayHeight: ts,
                pixelAspectRatio: xs,
                colourPrimaries: Es,
                transferCharacteristics: cs,
                matrixCoefficients: Ss,
                fullRangeFlag: ps,
                maxDecFrameBuffering: Qs + 1,
                spsMaxSubLayersMinus1: qs,
                spsTemporalIdNestingFlag: Ps,
                generalProfileSpace: Ys,
                generalTierFlag: bs,
                generalProfileIdc: gs,
                generalProfileCompatibilityFlags: vs,
                generalConstraintIndicatorFlags: Fs,
                generalLevelIdc: Xs,
                chromaFormatIdc: ds,
                bitDepthLumaMinus8: Gs,
                bitDepthChromaMinus8: Zs,
                minSpatialSegmentationIdc: Is
              }
            } catch (Ms) {
              return Ys.e._error("Error parsing HEVC SPS:", Ms), null
            }
          })(qs[0]);
          if (!gs) return null;
          let vs = 0;
          if (Ps.length > 0) {
            const ss = Ps[0],
              Ms = new zs.d(Os(ss));
            Ms.skipBits(16), (0, as.Gc)(Ms), (0, as.Gc)(Ms), Ms.skipBits(1), Ms.skipBits(1), Ms.skipBits(3), Ms.skipBits(1), Ms.skipBits(1), (0, as.Gc)(Ms), (0, as.Gc)(Ms), (0, as.Ic)(Ms), Ms.skipBits(1), Ms.skipBits(1), Ms.readBits(1) && (0, as.Gc)(Ms), (0, as.Ic)(Ms), (0, as.Ic)(Ms), Ms.skipBits(1), Ms.skipBits(1), Ms.skipBits(1), Ms.skipBits(1);
            const qs = Ms.readBits(1),
              Ys = Ms.readBits(1);
            vs = qs || Ys ? qs && !Ys ? 2 : !qs && Ys ? 3 : 0 : 0
          }
          const Xs = [...Ms.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Fs.VPS_NUT,
            nalUnits: Ms
          }] : [], ...qs.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Fs.SPS_NUT,
            nalUnits: qs
          }] : [], ...Ps.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Fs.PPS_NUT,
            nalUnits: Ps
          }] : [], ...bs.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Ss(bs[0][0]),
            nalUnits: bs
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: gs.generalProfileSpace,
            generalTierFlag: gs.generalTierFlag,
            generalProfileIdc: gs.generalProfileIdc,
            generalProfileCompatibilityFlags: gs.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: gs.generalConstraintIndicatorFlags,
            generalLevelIdc: gs.generalLevelIdc,
            minSpatialSegmentationIdc: gs.minSpatialSegmentationIdc,
            parallelismType: vs,
            chromaFormatIdc: gs.chromaFormatIdc,
            bitDepthLumaMinus8: gs.bitDepthLumaMinus8,
            bitDepthChromaMinus8: gs.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: gs.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: gs.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: Xs
          }
        } catch (Ms) {
          return Ys.e._error("Error building HEVC Decoder Configuration Record:", Ms), null
        }
      },
      Hs = (ss, Ms) => {
        const qs = ss.readBits(2),
          Ps = ss.readBits(1),
          as = ss.readBits(5);
        let Ys = 0;
        for (let zs = 0; zs < 32; zs++) Ys = Ys << 1 | ss.readBits(1);
        const bs = new Uint8Array(6);
        for (let zs = 0; zs < 6; zs++) bs[zs] = ss.readBits(8);
        const gs = ss.readBits(8),
          vs = [],
          Fs = [];
        for (let zs = 0; zs < Ms; zs++) vs.push(ss.readBits(1)), Fs.push(ss.readBits(1));
        if (Ms > 0)
          for (let zs = Ms; zs < 8; zs++) ss.skipBits(2);
        for (let zs = 0; zs < Ms; zs++) vs[zs] && ss.skipBits(88), Fs[zs] && ss.skipBits(8);
        return {
          general_profile_space: qs,
          general_tier_flag: Ps,
          general_profile_idc: as,
          general_profile_compatibility_flags: Ys,
          general_constraint_indicator_flags: bs,
          general_level_idc: gs
        }
      },
      Ks = ss => {
        for (let Ms = 0; Ms < 4; Ms++)
          for (let qs = 0; qs < (3 === Ms ? 2 : 6); qs++) {
            if (ss.readBits(1)) {
              const qs = Math.min(64, 1 << 4 + (Ms << 1));
              Ms > 1 && (0, as.Ic)(ss);
              for (let Ms = 0; Ms < qs; Ms++)(0, as.Ic)(ss)
            } else(0, as.Gc)(ss)
          }
      },
      ns = (ss, Ms) => {
        const qs = [];
        for (let Ps = 0; Ps < Ms; Ps++) qs[Ps] = Is(ss, Ps, Ms, qs)
      },
      Is = (ss, Ms, qs, Ps) => {
        let Ys = 0,
          bs = 0,
          gs = 0;
        if (0 !== Ms && (bs = ss.readBits(1)), bs) {
          if (Ms === qs) {
            gs = Ms - ((0, as.Gc)(ss) + 1)
          } else gs = Ms - 1;
          ss.readBits(1), (0, as.Gc)(ss);
          const bs = Ps[gs] ?? 0;
          for (let Ms = 0; Ms <= bs; Ms++) {
            ss.readBits(1) || ss.readBits(1)
          }
          Ys = Ps[gs]
        } else {
          const Ms = (0, as.Gc)(ss),
            qs = (0, as.Gc)(ss);
          for (let Ps = 0; Ps < Ms; Ps++)(0, as.Gc)(ss), ss.readBits(1);
          for (let Ps = 0; Ps < qs; Ps++)(0, as.Gc)(ss), ss.readBits(1);
          Ys = Ms + qs
        }
        return Ys
      },
      ks = (ss, Ms) => {
        let qs = 2,
          Ps = 2,
          Ys = 2,
          bs = 0,
          gs = 0,
          vs = {
            num: 1,
            den: 1
          };
        if (ss.readBits(1)) {
          const Ms = ss.readBits(8);
          if (255 === Ms) vs = {
            num: ss.readBits(16),
            den: ss.readBits(16)
          };
          else {
            const ss = Qs[Ms];
            ss && (vs = ss)
          }
        }
        return ss.readBits(1) && ss.readBits(1), ss.readBits(1) && (ss.readBits(3), bs = ss.readBits(1), ss.readBits(1) && (qs = ss.readBits(8), Ps = ss.readBits(8), Ys = ss.readBits(8))), ss.readBits(1) && ((0, as.Gc)(ss), (0, as.Gc)(ss)), ss.readBits(1), ss.readBits(1), ss.readBits(1), ss.readBits(1) && ((0, as.Gc)(ss), (0, as.Gc)(ss), (0, as.Gc)(ss), (0, as.Gc)(ss)), ss.readBits(1) && (ss.readBits(32), ss.readBits(32), ss.readBits(1) && (0, as.Gc)(ss), ss.readBits(1) && xs(ss, !0, Ms)), ss.readBits(1) && (ss.readBits(1), ss.readBits(1), ss.readBits(1), gs = (0, as.Gc)(ss), (0, as.Gc)(ss), (0, as.Gc)(ss), (0, as.Gc)(ss), (0, as.Gc)(ss)), {
          pixelAspectRatio: vs,
          colourPrimaries: qs,
          transferCharacteristics: Ps,
          matrixCoefficients: Ys,
          fullRangeFlag: bs,
          minSpatialSegmentationIdc: gs
        }
      },
      xs = (ss, Ms, qs) => {
        let Ps = !1,
          Ys = !1,
          bs = !1;
        Ms && (Ps = 1 === ss.readBits(1), Ys = 1 === ss.readBits(1), (Ps || Ys) && (bs = 1 === ss.readBits(1), bs && (ss.readBits(8), ss.readBits(5), ss.readBits(1), ss.readBits(5)), ss.readBits(4), ss.readBits(4), bs && ss.readBits(4), ss.readBits(5), ss.readBits(5), ss.readBits(5)));
        for (let gs = 0; gs <= qs; gs++) {
          let Ms = !0;
          1 === ss.readBits(1) || (Ms = 1 === ss.readBits(1));
          let qs = !1;
          Ms ? (0, as.Gc)(ss) : qs = 1 === ss.readBits(1);
          let gs = 1;
          if (!qs) {
            gs = (0, as.Gc)(ss) + 1
          }
          Ps && Ls(ss, gs, bs), Ys && Ls(ss, gs, bs)
        }
      },
      Ls = (ss, Ms, qs) => {
        for (let Ps = 0; Ps < Ms; Ps++)(0, as.Gc)(ss), (0, as.Gc)(ss), qs && ((0, as.Gc)(ss), (0, as.Gc)(ss)), ss.readBits(1)
      },
      Ts = ss => {
        const Ms = [];
        Ms.push(ss.configurationVersion), Ms.push((3 & ss.generalProfileSpace) << 6 | (1 & ss.generalTierFlag) << 5 | 31 & ss.generalProfileIdc), Ms.push(ss.generalProfileCompatibilityFlags >>> 24 & 255), Ms.push(ss.generalProfileCompatibilityFlags >>> 16 & 255), Ms.push(ss.generalProfileCompatibilityFlags >>> 8 & 255), Ms.push(255 & ss.generalProfileCompatibilityFlags), Ms.push(...ss.generalConstraintIndicatorFlags), Ms.push(255 & ss.generalLevelIdc), Ms.push(240 | ss.minSpatialSegmentationIdc >> 8 & 15), Ms.push(255 & ss.minSpatialSegmentationIdc), Ms.push(252 | 3 & ss.parallelismType), Ms.push(252 | 3 & ss.chromaFormatIdc), Ms.push(248 | 7 & ss.bitDepthLumaMinus8), Ms.push(248 | 7 & ss.bitDepthChromaMinus8), Ms.push(ss.avgFrameRate >> 8 & 255), Ms.push(255 & ss.avgFrameRate), Ms.push((3 & ss.constantFrameRate) << 6 | (7 & ss.numTemporalLayers) << 3 | (1 & ss.temporalIdNested) << 2 | 3 & ss.lengthSizeMinusOne), Ms.push(255 & ss.arrays.length);
        for (const qs of ss.arrays) {
          Ms.push((1 & qs.arrayCompleteness) << 7 | 63 & qs.nalUnitType), Ms.push(qs.nalUnits.length >> 8 & 255), Ms.push(255 & qs.nalUnits.length);
          for (const ss of qs.nalUnits) {
            Ms.push(ss.length >> 8 & 255), Ms.push(255 & ss.length);
            for (let qs = 0; qs < ss.length; qs++) Ms.push(ss[qs])
          }
        }
        return new Uint8Array(Ms)
      },
      ls = ss => {
        try {
          const Ms = (0, as.nd)(ss);
          let qs = 0;
          const Ps = Ms.getUint8(qs++),
            Ys = Ms.getUint8(qs++),
            bs = Ys >> 6 & 3,
            gs = Ys >> 5 & 1,
            vs = 31 & Ys,
            Fs = Ms.getUint32(qs, !1);
          qs += 4;
          const zs = ss.subarray(qs, qs + 6);
          qs += 6;
          const Xs = Ms.getUint8(qs++),
            ds = (15 & Ms.getUint8(qs++)) << 8 | Ms.getUint8(qs++),
            os = 3 & Ms.getUint8(qs++),
            Bs = 3 & Ms.getUint8(qs++),
            Os = 7 & Ms.getUint8(qs++),
            is = 7 & Ms.getUint8(qs++),
            Ds = Ms.getUint16(qs, !1);
          qs += 2;
          const ts = Ms.getUint8(qs++),
            Gs = ts >> 6 & 3,
            Zs = ts >> 3 & 7,
            Us = ts >> 2 & 1,
            Qs = 3 & ts,
            Ws = Ms.getUint8(qs++),
            Es = [];
          for (let as = 0; as < Ws; as++) {
            const Ps = Ms.getUint8(qs++),
              as = Ps >> 7 & 1,
              Ys = 63 & Ps,
              bs = Ms.getUint16(qs, !1);
            qs += 2;
            const gs = [];
            for (let vs = 0; vs < bs; vs++) {
              const Ps = Ms.getUint16(qs, !1);
              qs += 2, gs.push(ss.subarray(qs, qs + Ps)), qs += Ps
            }
            Es.push({
              arrayCompleteness: as,
              nalUnitType: Ys,
              nalUnits: gs
            })
          }
          return {
            configurationVersion: Ps,
            generalProfileSpace: bs,
            generalTierFlag: gs,
            generalProfileIdc: vs,
            generalProfileCompatibilityFlags: Fs,
            generalConstraintIndicatorFlags: zs,
            generalLevelIdc: Xs,
            minSpatialSegmentationIdc: ds,
            parallelismType: os,
            chromaFormatIdc: Bs,
            bitDepthLumaMinus8: Os,
            bitDepthChromaMinus8: is,
            avgFrameRate: Ds,
            constantFrameRate: Gs,
            numTemporalLayers: Zs,
            temporalIdNested: Us,
            lengthSizeMinusOne: Qs,
            arrays: Es
          }
        } catch (Ms) {
          return Ys.e._error("Error deserializing HEVC Decoder Configuration Record:", Ms), null
        }
      };
    var As;
    ! function(ss) {
      ss[ss.audAllowed = 0] = "audAllowed", ss[ss.beforeFirstVcl = 1] = "beforeFirstVcl", ss[ss.afterFirstVcl = 2] = "afterFirstVcl", ss[ss.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ss[ss.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(As || (As = {}));
    const fs = {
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
      Rs = ss => {
        const Ms = new zs.d(ss);
        if (2 !== Ms.readBits(2)) return null;
        const qs = Ms.readBits(1),
          Ys = (Ms.readBits(1) << 1) + qs;
        3 === Ys && Ms.skipBits(1);
        if (1 === Ms.readBits(1)) return null;
        if (0 !== Ms.readBits(1)) return null;
        Ms.skipBits(2);
        if (4817730 !== Ms.readBits(24)) return null;
        let bs = 8;
        if (Ys >= 2) {
          bs = Ms.readBits(1) ? 12 : 10
        }
        const gs = Ms.readBits(3);
        let vs = 0,
          Fs = 0;
        if (7 !== gs) {
          if (Fs = Ms.readBits(1), 1 === Ys || 3 === Ys) {
            const ss = Ms.readBits(1),
              qs = Ms.readBits(1);
            vs = ss || qs ? ss && !qs ? 2 : 1 : 3, Ms.skipBits(1)
          } else vs = 1
        } else vs = 3, Fs = 1;
        const Xs = (Ms.readBits(16) + 1) * (Ms.readBits(16) + 1);
        let ds = (0, as.jc)(Ps.w).level;
        for (const as of Ps.w)
          if (Xs <= as.maxPictureSize) {
            ds = as.level;
            break
          } const os = fs[gs];
        return {
          profile: Ys,
          level: ds,
          bitDepth: bs,
          chromaSubsampling: vs,
          videoFullRangeFlag: Fs,
          colourPrimaries: os?.colourPrimaries ?? 2,
          transferCharacteristics: os?.transferCharacteristics ?? 2,
          matrixCoefficients: os?.matrixCoefficients ?? 2
        }
      },
      ys = function*(ss) {
        const Ms = new zs.d(ss),
          qs = () => {
            let ss = 0;
            for (let qs = 0; qs < 8; qs++) {
              const Ps = Ms.readAlignedByte();
              if (ss += (127 & Ps) * 2 ** (7 * qs), !(128 & Ps)) break;
              if (7 === qs && 128 & Ps) return null
            }
            return ss > 2 ** 32 - 1 ? null : ss
          };
        for (; Ms.getBitsLeft() >= 8;) {
          Ms.skipBits(1);
          const Ps = Ms.readBits(4),
            Ys = Ms.readBits(1),
            bs = Ms.readBits(1);
          let gs;
          if (Ms.skipBits(1), Ys && Ms.skipBits(8), bs) {
            const ss = qs();
            if (null === ss) return;
            gs = ss
          } else gs = Math.floor(Ms.getBitsLeft() / 8);
          (0, as.J)(Ms.pos % 8 === 0), yield {
            type: Ps,
            data: ss.subarray(Ms.pos / 8, Ms.pos / 8 + gs)
          }, Ms.skipBits(8 * gs)
        }
      },
      Cs = ss => {
        for (const {
            type: Ms,
            data: qs
          }
          of ys(ss)) {
          if (1 !== Ms) continue;
          const ss = new zs.d(qs),
            Ps = ss.readBits(3),
            as = (ss.readBits(1), ss.readBits(1));
          let Ys = 0,
            bs = 0,
            gs = 0;
          if (as) Ys = ss.readBits(5);
          else {
            let Ms = 0;
            if (ss.readBits(1)) {
              ss.skipBits(32), ss.skipBits(32);
              if (ss.readBits(1)) {
                let Ms = 0;
                for (; Ms < 32 && !ss.readBits(1);) Ms++;
                Ms < 32 && ss.skipBits(Ms)
              }
              Ms = ss.readBits(1), Ms && (gs = ss.readBits(5), ss.skipBits(32), ss.skipBits(5), ss.skipBits(5))
            }
            const qs = ss.readBits(1),
              Ps = ss.readBits(5);
            for (let as = 0; as <= Ps; as++) {
              ss.skipBits(12);
              const Ps = ss.readBits(5);
              if (0 === as && (Ys = Ps), Ps > 7) {
                const Ms = ss.readBits(1);
                0 === as && (bs = Ms)
              }
              if (Ms) {
                if (ss.readBits(1)) {
                  const Ms = gs + 1;
                  ss.skipBits(Ms), ss.skipBits(Ms), ss.skipBits(1)
                }
              }
              if (qs) {
                ss.readBits(1) && ss.skipBits(4)
              }
            }
          }
          const vs = ss.readBits(4),
            Fs = ss.readBits(4),
            Xs = vs + 1;
          ss.skipBits(Xs);
          const ds = Fs + 1;
          ss.skipBits(ds);
          let os = 0;
          if (os = as ? 0 : ss.readBits(1), os && (ss.skipBits(4), ss.skipBits(3)), ss.skipBits(1), ss.skipBits(1), ss.skipBits(1), !as) {
            ss.skipBits(1), ss.skipBits(1), ss.skipBits(1), ss.skipBits(1);
            const Ms = ss.readBits(1);
            Ms && (ss.skipBits(1), ss.skipBits(1));
            let qs = 0;
            if (qs = ss.readBits(1) ? 2 : ss.readBits(1), qs > 0) {
              ss.readBits(1) || ss.skipBits(1)
            }
            Ms && ss.skipBits(3)
          }
          ss.skipBits(1), ss.skipBits(1), ss.skipBits(1);
          const Bs = ss.readBits(1);
          let Os = 8;
          if (2 === Ps && Bs) {
            Os = ss.readBits(1) ? 12 : 10
          } else Ps <= 2 && (Os = Bs ? 10 : 8);
          let is = 0;
          1 !== Ps && (is = ss.readBits(1));
          let Ds = 2,
            ts = 2,
            Gs = 2;
          ss.readBits(1) && (Ds = ss.readBits(8), ts = ss.readBits(8), Gs = ss.readBits(8));
          let Zs = 0,
            Us = 1,
            Qs = 1,
            Ws = 0;
          return is ? Zs = ss.readBits(1) : 1 === Ds && 13 === ts && 0 === Gs ? (Zs = 1, Us = 0, Qs = 0) : (Zs = ss.readBits(1), 0 === Ps ? (Us = 1, Qs = 1) : 1 === Ps ? (Us = 0, Qs = 0) : 12 === Os ? (Us = ss.readBits(1), Qs = Us ? ss.readBits(1) : 0) : (Us = 1, Qs = 0), Us && Qs && (Ws = ss.readBits(2))), {
            profile: Ps,
            level: Ys,
            tier: bs,
            bitDepth: Os,
            monochrome: is,
            chromaSubsamplingX: Us,
            chromaSubsamplingY: Qs,
            chromaSamplePosition: Ws,
            videoFullRangeFlag: Zs,
            colourPrimaries: Ds,
            transferCharacteristics: ts,
            matrixCoefficients: Gs
          }
        }
        return null
      },
      es = ss => 2 !== ss.colourPrimaries || 2 !== ss.transferCharacteristics || 2 !== ss.matrixCoefficients,
      hs = ss => {
        const Ms = (0, as.nd)(ss),
          qs = Ms.getUint8(9),
          Ps = Ms.getUint16(10, !0),
          Ys = Ms.getUint32(12, !0),
          bs = Ms.getInt16(16, !0),
          gs = Ms.getUint8(18);
        let vs = null;
        return gs && (vs = ss.subarray(19, 21 + qs)), {
          outputChannelCount: qs,
          preSkip: Ps,
          inputSampleRate: Ys,
          outputGain: bs,
          channelMappingFamily: gs,
          channelMappingTable: vs
        }
      },
      Ns = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      us = ss => {
        const Ms = ss[0] >> 3,
          qs = 3 & ss[0];
        let Ps;
        return Ps = 0 === qs ? 1 : 1 === qs || 2 === qs ? 2 : 63 & ss[1], {
          durationInSamples: Ns[Ms] * Ps
        }
      },
      Vs = ss => {
        if (ss.length < 7) throw new Error("Setup header is too short.");
        if (5 !== ss[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...ss.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const Ms = ss.length,
          qs = new Uint8Array(Ms);
        for (let zs = 0; zs < Ms; zs++) qs[zs] = ss[Ms - 1 - zs];
        const Ps = new zs.d(qs);
        let as = 0;
        for (; Ps.getBitsLeft() > 97;)
          if (1 === Ps.readBits(1)) {
            as = Ps.pos;
            break
          } if (0 === as) throw new Error("Invalid Setup header: framing bit not found.");
        let Ys = 0,
          bs = !1,
          gs = 0;
        for (; Ps.getBitsLeft() >= 97;) {
          const ss = Ps.pos,
            Ms = Ps.readBits(8),
            qs = Ps.readBits(16),
            as = Ps.readBits(16);
          if (Ms > 63 || 0 !== qs || 0 !== as) {
            Ps.pos = ss;
            break
          }
          if (Ps.skipBits(1), Ys++, Ys > 64) break;
          Ps.clone().readBits(6) + 1 === Ys && (bs = !0, gs = Ys)
        }
        if (!bs) throw new Error("Invalid Setup header: mode header not found.");
        if (gs > 63) throw new Error(`Unsupported mode count: ${gs}.`);
        const vs = gs;
        Ps.pos = 0, Ps.skipBits(as);
        const Fs = Array(vs).fill(0);
        for (let zs = vs - 1; zs >= 0; zs--) Ps.skipBits(40), Fs[zs] = Ps.readBits(1);
        return {
          modeBlockflags: Fs
        }
      },
      ws = (ss, Ms, qs) => {
        switch (ss) {
          case "avc":
            for (const ss of ((ss, Ms) => {
                if (Ms.description) {
                  const qs = 3 & (0, as.pd)(Ms.description)[4];
                  return os(ss, qs + 1)
                }
                return ds(ss)
              })(qs, Ms)) {
              const Ms = qs[ss.offset],
                Ps = Bs(Ms);
              if (Ps >= vs.NON_IDR_SLICE && Ps <= vs.SLICE_DPC) return "delta";
              if (Ps === vs.IDR) return "key";
              if (Ps === vs.SEI && !(0, as.Fb)()) {
                const Ms = qs.subarray(ss.offset, ss.offset + ss.length),
                  Ps = Os(Ms);
                let Ys = 1;
                do {
                  let ss = 0;
                  for (;;) {
                    const Ms = Ps[Ys++];
                    if (void 0 === Ms) break;
                    if (ss += Ms, Ms < 255) break
                  }
                  let Ms = 0;
                  for (;;) {
                    const ss = Ps[Ys++];
                    if (void 0 === ss) break;
                    if (Ms += ss, ss < 255) break
                  }
                  if (ss === 6) {
                    const ss = new zs.d(Ps);
                    ss.pos = 8 * Ys;
                    const Ms = (0, as.Gc)(ss),
                      qs = ss.readBits(1);
                    if (0 === Ms && 1 === qs) return "key"
                  }
                  Ys += Ms
                } while (Ys < Ps.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const ss of cs(qs, Ms)) {
              const Ms = Ss(qs[ss.offset]);
              if (Ms < Fs.BLA_W_LP) return "delta";
              if (Ms <= Fs.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & qs[0]) ? "key" : "delta";
          case "vp9": {
            const ss = new zs.d(qs);
            if (2 !== ss.readBits(2)) return null;
            const Ms = ss.readBits(1);
            3 === (ss.readBits(1) << 1) + Ms && ss.skipBits(1);
            if (ss.readBits(1)) return null;
            return 0 === ss.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let ss = !1;
            for (const {
                type: Ms,
                data: Ps
              }
              of ys(qs))
              if (1 === Ms) {
                const Ms = new zs.d(Ps);
                Ms.skipBits(4), ss = !!Ms.readBits(1)
              } else if (3 === Ms || 6 === Ms || 7 === Ms) {
              if (ss) return "key";
              const Ms = new zs.d(Ps);
              if (Ms.readBits(1)) return null;
              return 0 === Ms.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, as.G)(ss), (0, as.J)(!1)
        }
      };
    var rs;
    ! function(ss) {
      ss[ss.STREAMINFO = 0] = "STREAMINFO", ss[ss.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", ss[ss.PICTURE = 6] = "PICTURE"
    }(rs || (rs = {}));
    const ms = (ss, Ms, qs) => {
        const Ps = [ss],
          Ys = as.kd.encode(Xs.d);
        let bs = new Uint8Array(4 + Ys.length),
          gs = new DataView(bs.buffer);
        gs.setUint32(0, Ys.length, !0), bs.set(Ys, 4), Ps.push(bs);
        const vs = [],
          Fs = (ss, Ms) => {
            const qs = `${ss}=${Ms}`,
              Ys = as.kd.encode(qs);
            bs = new Uint8Array(4 + Ys.length), gs = new DataView(bs.buffer), gs.setUint32(0, Ys.length, !0), bs.set(Ys, 4), Ps.push(bs), vs.push(ss)
          };
        for (const {
            key: Xs,
            value: Os
          }
          of(0, as.gc)(Ms)) switch (Xs) {
          case "title":
            Fs("TITLE", Os);
            break;
          case "description":
            Fs("DESCRIPTION", Os);
            break;
          case "artist":
            Fs("ARTIST", Os);
            break;
          case "album":
            Fs("ALBUM", Os);
            break;
          case "albumArtist":
            Fs("ALBUMARTIST", Os);
            break;
          case "genre":
            Fs("GENRE", Os);
            break;
          case "date":
            Fs("DATE", Os.toISOString().slice(0, 10));
            break;
          case "comment":
            Fs("COMMENT", Os);
            break;
          case "lyrics":
            Fs("LYRICS", Os);
            break;
          case "trackNumber":
            Fs("TRACKNUMBER", Os.toString());
            break;
          case "tracksTotal":
            Fs("TRACKTOTAL", Os.toString());
            break;
          case "discNumber":
            Fs("DISCNUMBER", Os.toString());
            break;
          case "discsTotal":
            Fs("DISCTOTAL", Os.toString());
            break;
          case "beatsPerMinute":
            Fs("BPM", Os.toString());
            break;
          case "images":
            if (!qs) break;
            for (const ss of Os) {
              const Ms = "coverFront" === ss.kind ? 3 : "coverBack" === ss.kind ? 4 : 0,
                qs = new Uint8Array(ss.mimeType.length);
              for (let as = 0; as < ss.mimeType.length; as++) qs[as] = ss.mimeType.charCodeAt(as);
              const Ps = as.kd.encode(ss.description ?? ""),
                Ys = new Uint8Array(8 + qs.length + 4 + Ps.length + 16 + 4 + ss.data.length),
                bs = (0, as.nd)(Ys);
              bs.setUint32(0, Ms, !1), bs.setUint32(4, qs.length, !1), Ys.set(qs, 8), bs.setUint32(8 + qs.length, Ps.length, !1), Ys.set(Ps, 12 + qs.length), bs.setUint32(28 + qs.length + Ps.length, ss.data.length, !1), Ys.set(ss.data, 32 + qs.length + Ps.length);
              Fs("METADATA_BLOCK_PICTURE", (0, as.P)(Ys))
            }
            break;
          case "raw":
            break;
          default:
            (0, as.G)(Xs)
        }
        if (Ms.raw)
          for (const as in Ms.raw) {
            const ss = Ms.raw[as] ?? Ms.raw[as.toLowerCase()];
            if ("vendor" !== as && null != ss && !vs.includes(as))
              if ("string" === typeof ss) Fs(as, ss);
              else if (Array.isArray(ss)) {
              if (ss.every((ss => "string" === typeof ss)))
                for (const Ms of ss) Fs(as, Ms)
            }
          }
        const zs = new Uint8Array(4);
        (0, as.nd)(zs).setUint32(0, vs.length, !0), Ps.splice(2, 0, zs);
        const ds = Ps.reduce(((ss, Ms) => ss + Ms.length), 0),
          os = new Uint8Array(ds);
        let Bs = 0;
        for (const as of Ps) os.set(as, Bs), Bs += as.length;
        return os
      },
      sM = ss => {
        if (ss.length < 7) return null;
        if (11 !== ss[0] || 119 !== ss[1]) return null;
        const Ms = new zs.d(ss);
        Ms.skipBits(16), Ms.skipBits(16);
        const qs = Ms.readBits(2);
        if (3 === qs) return null;
        const Ps = Ms.readBits(6),
          as = Ms.readBits(5);
        if (as > 8) return null;
        const Ys = Ms.readBits(3),
          bs = Ms.readBits(3);
        0 !== (1 & bs) && 1 !== bs && Ms.skipBits(2), 0 !== (4 & bs) && Ms.skipBits(2), 2 === bs && Ms.skipBits(2);
        return {
          fscod: qs,
          bsid: as,
          bsmod: Ys,
          acmod: bs,
          lfeon: Ms.readBits(1),
          bitRateCode: Math.floor(Ps / 2)
        }
      },
      MM = new Uint8Array([5, 4, 65, 67, 45, 51]),
      qM = new Uint8Array([5, 4, 69, 65, 67, 51]),
      PM = [1, 2, 3, 6],
      aM = ss => {
        if (ss.length < 6) return null;
        if (11 !== ss[0] || 119 !== ss[1]) return null;
        const Ms = new zs.d(ss);
        Ms.skipBits(16);
        const qs = Ms.readBits(2);
        if (Ms.skipBits(3), 0 !== qs && 2 !== qs) return null;
        const Ps = Ms.readBits(11),
          as = Ms.readBits(2);
        let Ys, vs = 0;
        3 === as ? (vs = Ms.readBits(2), Ys = 3) : Ys = Ms.readBits(2);
        const Fs = Ms.readBits(3),
          Xs = Ms.readBits(1),
          ds = Ms.readBits(5);
        if (ds < 11 || ds > 16) return null;
        const os = PM[Ys];
        let Bs;
        Bs = as < 3 ? bs[as] / 1e3 : gs[vs] / 1e3;
        return {
          dataRate: Math.round((Ps + 1) * Bs / (16 * os)),
          substreams: [{
            fscod: as,
            fscod2: vs,
            bsid: ds,
            bsmod: 0,
            acmod: Fs,
            lfeon: Xs,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      YM = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      bM = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      gM = [16, 16, 20, 20, 0, 24, 24, 0],
      vM = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      FM = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      zM = [32e3, 44100, 48e3, 0],
      XM = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      dM = [512, 1024, 2048, 4096],
      oM = ss => {
        const Ms = BM(ss),
          qs = (0, as.nd)(ss);
        let Ps = Ms ? 4 * Math.ceil(Ms.frameSize / 4) : 0,
          Ys = null;
        for (; Ps + 4 <= ss.length && 1683496997 === qs.getUint32(Ps);) {
          const Ms = OM(ss.subarray(Ps));
          if (!Ms) break;
          Ys ??= Ms, Ps += Ms.frameSize
        }
        if (Ms) return {
          frameSize: Ys ? Ps : Ms.frameSize,
          sampleRate: Ms.sampleRate,
          numberOfChannels: Ms.numberOfChannels,
          sampleCount: Ms.sampleCount,
          channelLayout: Ms.channelLayout,
          pcmResolution: Ms.pcmResolution,
          bitRate: Ms.bitRate,
          core: Ms,
          hasExtensions: null !== Ys
        };
        if (!Ys?.asset) return null;
        const {
          asset: bs
        } = Ys;
        return {
          frameSize: Ps,
          sampleRate: bs.sampleRate,
          numberOfChannels: bs.numberOfChannels,
          sampleCount: bs.sampleCount,
          channelLayout: bs.channelLayout,
          pcmResolution: bs.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      BM = ss => {
        if (ss.length < 18) return null;
        if (127 !== ss[0] || 254 !== ss[1] || 128 !== ss[2] || 1 !== ss[3]) return null;
        const Ms = new zs.d(ss);
        if (Ms.skipBits(32), Ms.skipBits(1), 31 !== Ms.readBits(5)) return null;
        const qs = Ms.readBits(1),
          Ps = Ms.readBits(7) + 1;
        if (Ps % 8 !== 0) return null;
        const as = Ms.readBits(14) + 1;
        if (as < 96) return null;
        const Ys = Ms.readBits(6);
        if (Ys >= vM.length) return null;
        const bs = YM[Ms.readBits(4)];
        if (0 === bs) return null;
        const gs = bM[Ms.readBits(5)];
        if (0 !== Ms.readBits(1)) return null;
        Ms.skipBits(4), Ms.skipBits(5);
        const vs = Ms.readBits(2);
        if (3 === vs) return null;
        Ms.skipBits(1), qs && Ms.skipBits(16), Ms.skipBits(7);
        const Fs = gM[Ms.readBits(3)];
        if (0 === Fs) return null;
        const Xs = 0 !== vs;
        return {
          frameSize: as,
          sampleRate: bs,
          numberOfChannels: vM[Ys] + (Xs ? 1 : 0),
          sampleCount: 32 * Ps,
          channelLayout: FM[Ys] | (Xs ? 8 : 0),
          amode: Ys,
          lfePresent: Xs,
          bitRate: gs,
          pcmResolution: Fs
        }
      },
      OM = ss => {
        if (ss.length < 10) return null;
        if (100 !== ss[0] || 88 !== ss[1] || 32 !== ss[2] || 37 !== ss[3]) return null;
        const Ms = new zs.d(ss);
        Ms.skipBits(32), Ms.skipBits(8);
        const qs = Ms.readBits(2),
          Ps = Ms.readBits(1),
          Ys = 8 + 4 * Ps,
          bs = 16 + 4 * Ps;
        Ms.skipBits(Ys);
        const gs = Ms.readBits(bs) + 1,
          vs = {
            frameSize: gs,
            asset: null
          };
        if (!Ms.readBits(1)) return vs;
        const Fs = zM[Ms.readBits(2)],
          Xs = 512 * (Ms.readBits(3) + 1);
        Ms.readBits(1) && Ms.skipBits(36);
        const ds = Ms.readBits(3) + 1,
          os = Ms.readBits(3) + 1,
          Bs = [];
        for (let as = 0; as < ds; as++) Bs.push(Ms.readBits(qs + 1));
        for (const zs of Bs) Ms.skipBits(8 * (0, as.Cc)(zs));
        if (Ms.readBits(1)) {
          Ms.skipBits(2);
          const ss = Ms.readBits(2) + 1 << 2,
            qs = Ms.readBits(2) + 1;
          Ms.skipBits(qs * ss)
        }
        for (let as = 0; as < os; as++) Ms.skipBits(bs);
        Ms.skipBits(9), Ms.skipBits(3), Ms.readBits(1) && Ms.skipBits(4), Ms.readBits(1) && Ms.skipBits(24), Ms.readBits(1) && Ms.skipBits(8 * (Ms.readBits(10) + 1));
        const Os = Ms.readBits(5) + 1,
          is = XM[Ms.readBits(4)],
          Ds = Ms.readBits(8) + 1;
        let ts = 0;
        if (Ms.readBits(1) && (Ds > 2 && Ms.skipBits(1), Ds > 6 && Ms.skipBits(1), Ms.readBits(1))) {
          const ss = Ms.readBits(2) + 1 << 2;
          ts = Ms.readBits(ss)
        }
        return 0 === Fs || Ms.getBitsLeft() < 0 ? vs : {
          frameSize: gs,
          asset: {
            sampleRate: is,
            numberOfChannels: Ds,
            sampleCount: Math.round(Xs * is / Fs),
            channelLayout: ts,
            pcmResolution: Os
          }
        }
      },
      JM = ss => {
        const Ms = new Uint8Array(20),
          qs = (0, as.nd)(Ms);
        qs.setUint32(0, ss.sampleRate), qs.setUint32(4, ss.bitRate), qs.setUint32(8, ss.bitRate), Ms[12] = ss.pcmResolution;
        const Ps = ss.core && !ss.hasExtensions ? 1 : 0,
          Ys = new zs.d(Ms);
        return Ys.seekToByte(13), Ys.writeBits(2, Math.max(dM.indexOf(ss.sampleCount), 0)), Ys.writeBits(5, Ps), Ys.writeBits(1, ss.core?.lfePresent ? 1 : 0), Ys.writeBits(6, ss.core?.amode ?? 0), Ys.writeBits(14, ss.core ? ss.core.frameSize - 1 : 0), Ys.writeBits(1, 0), Ys.writeBits(3, 0), Ys.writeBits(16, ss.channelLayout), Ys.writeBits(1, 0), Ys.writeBits(1, 0), Ys.writeBits(1, 0), Ys.writeBits(5, 0), Ms
      }
  },
  43094: (ss, Ms, qs) => {
    qs.d(Ms, {
      C: () => Gs,
      E: () => Qs,
      I: () => Us,
      J: () => Zs,
      L: () => Ks,
      M: () => Hs,
      P: () => ps,
      T: () => Ss,
      U: () => As,
      W: () => fs,
      _: () => Ts,
      e: () => vs,
      g: () => zs,
      h: () => gs,
      i: () => Es,
      m: () => bs,
      q: () => Fs,
      s: () => Ys,
      w: () => ds,
      y: () => Ws
    });
    var Ps = qs(43101),
      as = qs(43075);
    const Ys = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      bs = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      gs = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      vs = [...gs, ...bs],
      Fs = ["webvtt"],
      zs = [{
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
      Xs = [{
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
      ds = [{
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
      os = [{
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
      Bs = ".01.01.01.01.00",
      Os = ".0.110.01.01.01.0",
      is = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      Ds = ["dtsc", "dtsh", "dtsl", "dtse"],
      ts = [{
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
      Gs = (ss, Ms, qs, Ps, Ys) => {
        if ("avc" === ss) {
          const ss = 100,
            Ys = Math.ceil(Ms / 16) * Math.ceil(qs / 16),
            bs = zs.find((ss => Ys <= ss.maxMacroblocks && Ps <= ss.maxBitrate)) ?? (0, as.jc)(zs),
            gs = bs ? bs.level : 0;
          return `avc1.${ss.toString(16).padStart(2,"0")}${"00"}${gs.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === ss) {
          const ss = "",
            Ys = 1,
            bs = "6",
            gs = Ms * qs,
            vs = Xs.find((ss => gs <= ss.maxPictureSize && Ps <= ss.maxBitrate)) ?? (0, as.jc)(Xs),
            Fs = "B0";
          return `hev1.${ss}${Ys}.${bs}.${vs.tier}${vs.level}.${Fs}`
        }
        if ("vp8" === ss) return "vp8";
        if ("vp9" === ss) {
          const ss = Ms * qs,
            Ys = "08";
          return `vp09.${"00"}.${(ds.find((Ms=>ss<=Ms.maxPictureSize&&Ps<=Ms.maxBitrate))??(0,as.jc)(ds)).level.toString().padStart(2,"0")}.${Ys}`
        }
        if ("av1" === ss) {
          const ss = 0,
            Ys = Ms * qs,
            bs = os.find((ss => Ys <= ss.maxPictureSize && Ps <= ss.maxBitrate)) ?? (0, as.jc)(os),
            gs = "08";
          return `av01.${ss}.${bs.level.toString().padStart(2,"0")}${bs.tier}.${gs}`
        }
        if ("prores" === ss) {
          const ss = 2073600,
            as = Math.pow(Ms * qs / ss, .95),
            bs = ts.filter((ss => ss.alpha === Ys));
          let gs = bs[0].fourCc,
            vs = 1 / 0;
          for (const {
              fourCc: Ms,
              bitrate: qs
            }
            of bs) {
            const ss = Math.abs(qs * as - Ps);
            ss < vs && (vs = ss, gs = Ms)
          }
          return gs
        }
        throw (0, as.G)(ss), new TypeError(`Unhandled codec '${String(ss)}'.`)
      },
      Zs = ss => {
        const Ms = ss.split(".");
        return [1, 1, Number(Ms[1]), 2, 1, Number(Ms[2]), 3, 1, Number(Ms[3]), 4, 1, Ms[4] ? Number(Ms[4]) : 1]
      },
      Us = ss => {
        const Ms = ss.split("."),
          qs = Number(Ms[1]),
          Ps = Ms[2],
          as = (qs << 5) + Number(Ps.slice(0, -1)),
          Ys = "H" === Ps.slice(-1) ? 1 : 0,
          bs = Number(Ms[3]);
        return [129, as, (Ys << 7) + ((8 === bs ? 0 : 1) << 6) + ((12 === bs ? 1 : 0) << 5) + ((Ms[4] ? Number(Ms[4]) : 0) << 4) + ((Ms[5] ? Number(Ms[5][0]) : 1) << 3) + ((Ms[5] ? Number(Ms[5][1]) : 1) << 2) + (Ms[5] ? Number(Ms[5][2]) : 0), 0]
      },
      Qs = ss => {
        const {
          codec: Ms,
          codecDescription: qs,
          colorSpace: Ys,
          avcCodecInfo: bs,
          hevcCodecInfo: gs,
          vp9CodecInfo: vs,
          av1CodecInfo: Fs,
          proresFormat: zs
        } = ss;
        if ("avc" === Ms) {
          if ((0, as.J)(null !== ss.avcType), bs) {
            const Ms = new Uint8Array([bs.avcProfileIndication, bs.profileCompatibility, bs.avcLevelIndication]);
            return `avc${ss.avcType}.${(0,as.T)(Ms)}`
          }
          if (!qs || qs.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${ss.avcType}.${(0,as.T)(qs.subarray(1,4))}`
        }
        if ("hevc" === Ms) {
          let ss, Ms, Ps, Ys, bs, vs;
          if (gs) ss = gs.generalProfileSpace, Ms = gs.generalProfileIdc, Ps = (0, as.Jc)(gs.generalProfileCompatibilityFlags), Ys = gs.generalTierFlag, bs = gs.generalLevelIdc, vs = [...gs.generalConstraintIndicatorFlags];
          else {
            if (!qs || qs.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const gs = (0, as.nd)(qs),
              Fs = gs.getUint8(1);
            ss = Fs >> 6 & 3, Ms = 31 & Fs, Ps = (0, as.Jc)(gs.getUint32(2)), Ys = Fs >> 5 & 1, bs = gs.getUint8(12), vs = [];
            for (let ss = 0; ss < 6; ss++) vs.push(gs.getUint8(6 + ss))
          }
          let Fs = "hev1.";
          for (Fs += ["", "A", "B", "C"][ss] + Ms, Fs += ".", Fs += Ps.toString(16).toUpperCase(), Fs += ".", Fs += 0 === Ys ? "L" : "H", Fs += bs; vs.length > 0 && 0 === vs[vs.length - 1];) vs.pop();
          return vs.length > 0 && (Fs += ".", Fs += vs.map((ss => ss.toString(16).toUpperCase())).join(".")), Fs
        }
        if ("vp8" === Ms) return "vp8";
        if ("vp9" === Ms) {
          if (!vs) {
            const Ms = ss.width * ss.height;
            let qs = (0, as.jc)(ds).level;
            for (const ss of ds)
              if (Ms <= ss.maxPictureSize) {
                qs = ss.level;
                break
              } return `vp09.00.${qs.toString().padStart(2,"0")}.08`
          }
          let Ms = `vp09.${vs.profile.toString().padStart(2,"0")}.${vs.level.toString().padStart(2,"0")}.${vs.bitDepth.toString().padStart(2,"0")}.${vs.chromaSubsampling.toString().padStart(2,"0")}`;
          return Ms += `.${vs.colourPrimaries.toString().padStart(2,"0")}.${vs.transferCharacteristics.toString().padStart(2,"0")}.${vs.matrixCoefficients.toString().padStart(2,"0")}.${vs.videoFullRangeFlag.toString().padStart(2,"0")}`, Ms.endsWith(Bs) && (Ms = Ms.slice(0, -15)), Ms
        }
        if ("av1" === Ms) {
          if (!Fs) {
            const Ms = ss.width * ss.height;
            let qs = (0, as.jc)(ds).level;
            for (const ss of ds)
              if (Ms <= ss.maxPictureSize) {
                qs = ss.level;
                break
              } return `av01.0.${qs.toString().padStart(2,"0")}M.08`
          }
          const Ms = Fs.profile,
            qs = Fs.level.toString().padStart(2, "0"),
            bs = Fs.tier ? "H" : "M",
            gs = Fs.bitDepth.toString().padStart(2, "0"),
            vs = Fs.monochrome ? "1" : "0",
            zs = 100 * Fs.chromaSubsamplingX + 10 * Fs.chromaSubsamplingY + 1 * (Fs.chromaSubsamplingX && Fs.chromaSubsamplingY ? Fs.chromaSamplePosition : 0);
          let Xs, os, Bs, is;
          (0, Ps.p)(Fs) ? (Xs = Fs.colourPrimaries, os = Fs.transferCharacteristics, Bs = Fs.matrixCoefficients, is = Fs.videoFullRangeFlag) : (Xs = Ys?.primaries ? as.d[Ys.primaries] : 1, os = Ys?.transfer ? as.t[Ys.transfer] : 1, Bs = Ys?.matrix ? as.m[Ys.matrix] : 1, is = Ys?.fullRange ? 1 : 0);
          let Ds = `av01.${Ms}.${qs}${bs}.${gs}`;
          return Ds += `.${vs}.${zs.toString().padStart(3,"0")}`, Ds += `.${Xs.toString().padStart(2,"0")}`, Ds += `.${os.toString().padStart(2,"0")}`, Ds += `.${Bs.toString().padStart(2,"0")}`, Ds += `.${is}`, Ds.endsWith(Os) && (Ds = Ds.slice(0, -17)), Ds
        }
        if ("prores" === Ms) return zs ?? "apch";
        throw null !== Ms && (0, as.G)(Ms), new TypeError(`Unhandled codec '${Ms}'.`)
      },
      Ws = (ss, Ms, qs) => {
        if ("aac" === ss) return Ms >= 2 && qs <= 24e3 ? "mp4a.40.29" : qs <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === ss) return "mp3";
        if ("opus" === ss) return "opus";
        if ("vorbis" === ss) return "vorbis";
        if ("flac" === ss) return "flac";
        if ("ac3" === ss) return "ac-3";
        if ("eac3" === ss) return "ec-3";
        if ("dts" === ss) return "dtsc";
        if (bs.includes(ss)) return ss;
        throw new TypeError(`Unhandled codec '${ss}'.`)
      },
      Es = 48e3,
      cs = /^pcm-([usf])(\d+)(be)?$/,
      Ss = ss => {
        if ((0, as.J)(bs.includes(ss)), "ulaw" === ss) return {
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
        const Ms = cs.exec(ss);
        let qs;
        (0, as.J)(Ms), qs = "u" === Ms[1] ? "unsigned" : "s" === Ms[1] ? "signed" : "float";
        return {
          dataType: qs,
          sampleSize: Number(Ms[2]) / 8,
          littleEndian: "be" !== Ms[3],
          silentValue: "pcm-u8" === ss ? 128 : 0
        }
      },
      ps = ss => ss.startsWith("avc1") || ss.startsWith("avc3") ? "avc" : ss.startsWith("hev1") || ss.startsWith("hvc1") ? "hevc" : "vp8" === ss ? "vp8" : ss.startsWith("vp09") ? "vp9" : ss.startsWith("av01") ? "av1" : is.includes(ss) ? "prores" : "mp3" === ss || "mp4a.69" === ss || "mp4a.6B" === ss || "mp4a.6b" === ss || "mp4a.40.34" === ss ? "mp3" : ss.startsWith("mp4a.40.") || "mp4a.67" === ss ? "aac" : "opus" === ss || "Opus" === ss ? "opus" : "vorbis" === ss ? "vorbis" : "flac" === ss ? "flac" : "ac-3" === ss || "ac3" === ss ? "ac3" : "ec-3" === ss || "eac3" === ss ? "eac3" : Ds.includes(ss) ? "dts" : "ulaw" === ss ? "ulaw" : "alaw" === ss ? "alaw" : cs.test(ss) ? ss : "webvtt" === ss ? "webvtt" : null,
      Hs = ss => "avc" === ss ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === ss ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      Ks = ss => "aac" === ss ? {
        aac: {
          format: "aac"
        }
      } : "opus" === ss ? {
        opus: {
          format: "opus"
        }
      } : {},
      ns = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...is],
      Is = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      ks = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      xs = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Ls = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      Ts = (ss, Ms) => {
        if (!ss) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof ss) throw new TypeError("Video chunk metadata must be an object.");
        if (!ss.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ss.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ss.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!ns.some((Ms => ss.decoderConfig.codec.startsWith(Ms)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ss.decoderConfig.codedWidth) || ss.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(ss.decoderConfig.codedHeight) || ss.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== ss.decoderConfig.displayAspectWidth && (!Number.isInteger(ss.decoderConfig.displayAspectWidth) || ss.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== ss.decoderConfig.displayAspectHeight && (!Number.isInteger(ss.decoderConfig.displayAspectHeight) || ss.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== ss.decoderConfig.displayAspectWidth !== (void 0 !== ss.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== ss.decoderConfig.description && !(0, as.Eb)(ss.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== ss.decoderConfig.colorSpace) {
          const {
            colorSpace: Ms
          } = ss.decoderConfig;
          if ("object" !== typeof Ms) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const qs = Object.keys(as.d);
          if (null != Ms.primaries && !qs.includes(Ms.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${qs.join(", ")}.`);
          const Ps = Object.keys(as.t);
          if (null != Ms.transfer && !Ps.includes(Ms.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Ps.join(", ")}.`);
          const Ys = Object.keys(as.m);
          if (null != Ms.matrix && !Ys.includes(Ms.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Ys.join(", ")}.`);
          if (null != Ms.fullRange && "boolean" !== typeof Ms.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (ss.decoderConfig.codec.startsWith("avc1") || ss.decoderConfig.codec.startsWith("avc3")) {
          if (!Is.test(ss.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (ss.decoderConfig.codec.startsWith("hev1") || ss.decoderConfig.codec.startsWith("hvc1")) {
          if (!ks.test(ss.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (ss.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== ss.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (ss.decoderConfig.codec.startsWith("vp09")) {
          if (!xs.test(ss.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (ss.decoderConfig.codec.startsWith("av01")) {
          if (!Ls.test(ss.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (is.some((Ms => ss.decoderConfig.codec.startsWith(Ms))) && !is.some((Ms => ss.decoderConfig.codec === Ms))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${is.join(", ")}.`);
        if (null !== Ms && ps(ss.decoderConfig.codec) !== Ms) throw new TypeError(`Video chunk metadata decoder configuration codec string '${ss.decoderConfig.codec}' does not fit to the track codec '${Ms}'.`)
      },
      ls = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      As = (ss, Ms) => {
        if (!ss) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof ss) throw new TypeError("Audio chunk metadata must be an object.");
        if (!ss.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ss.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ss.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!ls.some((Ms => ss.decoderConfig.codec.startsWith(Ms)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ss.decoderConfig.sampleRate) || ss.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(ss.decoderConfig.numberOfChannels) || ss.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== ss.decoderConfig.description && !(0, as.Eb)(ss.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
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
          const Ms = 42;
          if (!ss.decoderConfig.description || ss.decoderConfig.description.byteLength < Ms) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (ss.decoderConfig.codec.startsWith("ac-3") || ss.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== ss.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (ss.decoderConfig.codec.startsWith("ec-3") || ss.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== ss.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (ss.decoderConfig.codec.startsWith("dts")) {
          if (!Ds.includes(ss.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Ds.join(", ")}.`)
        } else if ((ss.decoderConfig.codec.startsWith("pcm") || ss.decoderConfig.codec.startsWith("ulaw") || ss.decoderConfig.codec.startsWith("alaw")) && !bs.includes(ss.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${bs.join(", ")}).`);
        if (null !== Ms && ps(ss.decoderConfig.codec) !== Ms) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${ss.decoderConfig.codec}' does not fit to the track codec '${Ms}'.`)
      },
      fs = ss => {
        if (!ss) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof ss) throw new TypeError("Subtitle metadata must be an object.");
        if (!ss.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof ss.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof ss.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43152: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => ds,
      f: () => Xs,
      j: () => Ds,
      m: () => vs,
      n: () => ts,
      r: () => Fs,
      t: () => bs
    });
    var Ps = qs(43094),
      as = qs(43075),
      Ys = qs(43161);
    new Map, new Map;
    const bs = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("Encoding config must be an object.");
        if (!Ps.s.includes(ss.codec)) throw new TypeError(`Invalid video codec '${ss.codec}'. Must be one of: ${Ps.s.join(", ")}.`);
        const Ms = ss.bitrate;
        if (void 0 === ss.quality && void 0 === Ms) throw new TypeError("config.quality must be provided.");
        if (void 0 !== ss.quality && void 0 !== Ms) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ss.quality && !(ss.quality instanceof ds)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Ms && !(Ms instanceof ds) && (!Number.isInteger(Ms) || Ms <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
          if (void 0 !== ss.transform.crop && (0, Ys.o)(ss.transform.crop, "config.transform."), void 0 !== ss.transform.process && "function" !== typeof ss.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== ss.transform.frameRate && (!Number.isFinite(ss.transform.frameRate) || ss.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== ss.transform.force && "boolean" !== typeof ss.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== ss.onEncodedPacket && "function" !== typeof ss.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ss.onEncoderConfig && "function" !== typeof ss.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ss.onEncodedSample && "function" !== typeof ss.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        gs(ss.codec, ss)
      },
      gs = (ss, Ms) => {
        if (!Ms || "object" !== typeof Ms) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== Ms.alpha && !["discard", "keep"].includes(Ms.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const qs = Ms.bitrateMode;
        if (void 0 !== qs && !["constant", "variable"].includes(qs)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Ms.latencyMode && !["quality", "realtime"].includes(Ms.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== Ms.fullCodecString && "string" !== typeof Ms.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Ms.fullCodecString && (0, Ps.P)(Ms.fullCodecString) !== ss) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ss}).`);
        if (void 0 !== Ms.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(Ms.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== Ms.scalabilityMode && "string" !== typeof Ms.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== Ms.contentHint && "string" !== typeof Ms.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      vs = ss => {
        const Ms = ss.bitrateMode,
          qs = ss.quality._toVideoRateControl(ss.codec, ss.width, ss.height, Ms),
          Ys = (Ms, qs, as) => ({
            codec: ss.fullCodecString ?? (0, Ps.C)(ss.codec, ss.width, ss.height, as, "keep" === ss.alpha),
            width: ss.width,
            height: ss.height,
            displayWidth: ss.squarePixelWidth,
            displayHeight: ss.squarePixelHeight,
            bitrate: Ms,
            bitrateMode: qs,
            alpha: ss.alpha ?? "discard",
            framerate: ss.framerate,
            latencyMode: ss.latencyMode,
            hardwareAcceleration: ss.hardwareAcceleration,
            scalabilityMode: ss.scalabilityMode,
            contentHint: ss.contentHint,
            ...(0, Ps.M)(ss.codec)
          }),
          bs = [];
        return null !== qs.quantizer && bs.push({
          config: Ys(void 0, "quantizer", qs.bitrate),
          quantizer: qs.quantizer
        }), "quantizer" !== qs.bitrateMode && bs.push({
          config: Ys(qs.bitrate, qs.bitrateMode, qs.bitrate),
          quantizer: null
        }), (0, as.J)(bs.length > 0), bs
      },
      Fs = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("Encoding config must be an object.");
        if (!Ps.e.includes(ss.codec)) throw new TypeError(`Invalid audio codec '${ss.codec}'. Must be one of: ${Ps.e.join(", ")}.`);
        const Ms = ss.bitrate;
        if (void 0 === ss.quality && void 0 === Ms && !Ps.m.includes(ss.codec) && "flac" !== ss.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== ss.quality && void 0 !== Ms) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ss.quality && !(ss.quality instanceof ds)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Ms && !(Ms instanceof ds) && (!Number.isInteger(Ms) || Ms <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
        zs(ss.codec, ss)
      },
      zs = (ss, Ms) => {
        if (!Ms || "object" !== typeof Ms) throw new TypeError("Encoding options must be an object.");
        const qs = Ms.bitrateMode;
        if (void 0 !== qs && !["constant", "variable"].includes(qs)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Ms.fullCodecString && "string" !== typeof Ms.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Ms.fullCodecString && (0, Ps.P)(Ms.fullCodecString) !== ss) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ss}).`)
      },
      Xs = ss => {
        const Ms = ss.bitrateMode;
        return {
          codec: ss.fullCodecString ?? (0, Ps.y)(ss.codec, ss.numberOfChannels, ss.sampleRate),
          numberOfChannels: ss.numberOfChannels,
          sampleRate: ss.sampleRate,
          bitrate: ss.quality?._toAudioBitrate(ss.codec),
          bitrateMode: ss.quality?._bitrateMode ?? Ms,
          ...(0, Ps.L)(ss.codec)
        }
      };
    class ds {
      constructor(ss) {
        if ("number" !== typeof ss && "string" !== typeof ss || (ss = {
            quality: ss
          }), !ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.bitrateMode && !["constant", "variable"].includes(ss.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in ss) {
          if ("string" === typeof ss.quality ? !(ss.quality in os) : "number" !== typeof ss.quality || Number.isNaN(ss.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== ss.preferBitrate && "boolean" !== typeof ss.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in ss || "quantizer" in ss) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof ss.quality ? os[ss.quality] : ss.quality, this._preferBitrate = ss.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== ss.bitrate && (!Number.isInteger(ss.bitrate) || ss.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== ss.quantizer && (!Number.isInteger(ss.quantizer) || ss.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === ss.bitrate && void 0 === ss.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in ss) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = ss.bitrate, this._quantizer = ss.quantizer
        }
        this._bitrateMode = ss.bitrateMode
      }
      _toVideoRateControl(ss, Ms, qs, Ps) {
        const Ys = Bs[ss];
        let bs, gs = null,
          vs = this._bitrateMode ?? Ps ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Ys)
            if (this._quantizer < Ys.min || this._quantizer > Ys.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${ss}'; must be between ${Ys.min} and ${Ys.max}.`)
            } else gs = this._quantizer, void 0 === this._bitrate && (vs = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${ss}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Ys && !this._preferBitrate && ((0, as.J)(void 0 !== this._quality), gs = (0, as.Z)(Math.round((0, as.kc)(Ys.worst, Ys.best, this._quality)), Ys.min, Ys.max));
        if (void 0 !== this._bitrate) bs = this._bitrate;
        else {
          let Ps = this._quality;
          void 0 === Ps && ((0, as.J)(null !== gs && Ys), Ps = (0, as.Z)((gs - Ys.worst) / (Ys.best - Ys.worst), 0, 1)), bs = is(ss, Ms, qs, Os(Ps))
        }
        return {
          quantizer: gs,
          bitrate: bs,
          bitrateMode: vs
        }
      }
      _toVideoBitrate(ss, Ms, qs) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, as.J)(void 0 !== this._quality), is(ss, Ms, qs, Os(this._quality)))
      }
      _toAudioBitrate(ss) {
        if (Ps.m.includes(ss) || "flac" === ss) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const Ms = Os(this._quality),
          qs = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [ss];
        if (!qs) throw new Error(`Unhandled codec: ${ss}`);
        let as = qs * Ms;
        if ("aac" === ss) {
          as = [96e3, 128e3, 16e4, 192e3].reduce(((ss, Ms) => Math.abs(Ms - as) < Math.abs(ss - as) ? Ms : ss))
        } else if ("opus" === ss || "vorbis" === ss) as = Math.max(6e3, as);
        else if ("mp3" === ss) {
          as = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((ss, Ms) => Math.abs(Ms - as) < Math.abs(ss - as) ? Ms : ss))
        }
        return 1e3 * Math.round(as / 1e3)
      }
    }
    const os = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Bs = {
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
      Os = ss => .3 * Math.exp(2.5538 * ss),
      is = (ss, Ms, qs, Ps) => {
        const as = Ms * qs,
          Ys = 3e6,
          bs = Ys * Math.pow(as / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [ss] * Ps;
        return 1e3 * Math.ceil(bs / 1e3)
      },
      Ds = (ss, Ms) => "avc" === ss ? {
        avc: {
          quantizer: Ms
        }
      } : "hevc" === ss ? {
        hevc: {
          quantizer: Ms
        }
      } : "vp9" === ss ? {
        vp9: {
          quantizer: Ms
        }
      } : "av1" === ss ? {
        av1: {
          quantizer: Ms
        }
      } : void(0, as.J)(!1),
      ts = (ss, Ms) => void 0 !== ss ? ss : void 0 !== Ms ? Ms instanceof ds ? Ms : new ds({
        bitrate: Ms
      }) : void 0
  },
  43110: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys
    });
    var Ps, as = qs(43075);
    ! function(ss) {
      ss[ss.Silent = 0] = "Silent", ss[ss.Errors = 1] = "Errors", ss[ss.Warnings = 2] = "Warnings", ss[ss.Info = 3] = "Info"
    }(Ps || (Ps = {}));
    class Ys {
      constructor() {}
      static get level() {
        return Ys._level
      }
      static set level(ss) {
        if (ss !== Ps.Silent && ss !== Ps.Errors && ss !== Ps.Warnings && ss !== Ps.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Ys._level = ss
      }
      static get _emitter() {
        return Ys._emitterInstance ??= new as.h
      }
      static on(ss, Ms, qs) {
        return Ys._emitter.on(ss, Ms, qs)
      }
      static _error() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        Ys._emitter._emit("error", Ms), Ys._level >= Ps.Errors && console.error(...Ms)
      }
      static _warn() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        Ys._emitter._emit("warn", Ms), Ys._level >= Ps.Warnings && console.warn(...Ms)
      }
      static _info() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        Ys._emitter._emit("info", Ms), Ys._level >= Ps.Info && console.info(...Ms)
      }
    }
    Ys._level = Ps.Info, Ys._emitterInstance = null
  },
  43170: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Fs,
      e: () => zs,
      i: () => vs,
      m: () => Xs,
      o: () => bs
    });
    qs(43085);
    var Ps = qs(43094);
    qs(43075), qs(43123);
    var as = qs(43146);
    qs(43161), qs(43152);
    qs(43101), qs(43110), "function" === typeof SuppressedError && SuppressedError;
    class Ys {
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
    class bs extends Ys {
      constructor(ss) {
        if (super(), !Ps.s.includes(ss)) throw new TypeError(`Invalid video codec '${ss}'. Must be one of: ${Ps.s.join(", ")}.`);
        this._codec = ss
      }
    }
    const gs = (ss, Ms) => {
      if (ss.metadata.hasOnlyKeyPackets && "key" !== Ms.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class vs extends bs {
      constructor(ss) {
        super(ss)
      }
      add(ss, Ms) {
        if (!(ss instanceof as.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (ss.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Ms && (!Ms || "object" !== typeof Ms)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), gs(this._connectedTrack, ss), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, ss, Ms)
      }
    }
    class Fs extends Ys {
      constructor(ss) {
        if (super(), !Ps.e.includes(ss)) throw new TypeError(`Invalid audio codec '${ss}'. Must be one of: ${Ps.e.join(", ")}.`);
        this._codec = ss
      }
    }
    class zs extends Fs {
      constructor(ss) {
        super(ss)
      }
      add(ss, Ms) {
        if (!(ss instanceof as.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (ss.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Ms && (!Ms || "object" !== typeof Ms)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, ss, Ms)
      }
    }
    class Xs extends Ys {
      constructor(ss) {
        if (super(), !Ps.q.includes(ss)) throw new TypeError(`Invalid subtitle codec '${ss}'. Must be one of: ${Ps.q.join(", ")}.`);
        this._codec = ss
      }
    }
  },
  43081: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      f: () => vs,
      g: () => as,
      h: () => gs,
      i: () => bs,
      m: () => Fs
    });
    var Ps = qs(43075);
    class as {
      constructor(ss, Ms) {
        if (this.data = ss, this.mimeType = Ms, !(ss instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof Ms) throw new TypeError("mimeType must be a string.")
      }
    }
    class Ys {
      constructor(ss, Ms, qs, Ps) {
        if (this.data = ss, this.mimeType = Ms, this.name = qs, this.description = Ps, !(ss instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== Ms && "string" !== typeof Ms) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== qs && "string" !== typeof qs) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== Ps && "string" !== typeof Ps) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const bs = ss => {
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
          for (const Ms of ss.images) {
            if (!Ms || "object" !== typeof Ms) throw new TypeError("Each image in tags.images must be an object.");
            if (!(Ms.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof Ms.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(Ms.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== ss.comment && "string" !== typeof ss.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== ss.raw) {
          if (!ss.raw || "object" !== typeof ss.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const Ms of Object.values(ss.raw))
            if (null !== Ms && "string" !== typeof Ms && (!Array.isArray(Ms) || !Ms.every((ss => "string" === typeof ss))) && !(Ms instanceof Uint8Array) && !(Ms instanceof as) && !(Ms instanceof Ys) && !(0, Ps.Tb)(Ms)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      gs = ss => void 0 === ss.title && void 0 === ss.description && void 0 === ss.artist && void 0 === ss.album && void 0 === ss.albumArtist && void 0 === ss.trackNumber && void 0 === ss.tracksTotal && void 0 === ss.discNumber && void 0 === ss.discsTotal && void 0 === ss.genre && void 0 === ss.beatsPerMinute && void 0 === ss.date && void 0 === ss.lyrics && (!ss.images || 0 === ss.images.length) && void 0 === ss.comment && (void 0 === ss.raw || 0 === Object.keys(ss.raw).length),
      vs = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      Fs = ss => {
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
  43075: (ss, Ms, qs) => {
    function Ps(ss) {
      if (!ss) throw new Error("Assertion failed.")
    }
    qs.d(Ms, {
      A: () => pM,
      Cb: () => qM,
      Cc: () => PM,
      D: () => SM,
      Db: () => ZM,
      Eb: () => xs,
      Fb: () => BM,
      Fc: () => fs,
      G: () => ys,
      Gc: () => Gs,
      Ib: () => JM,
      Ic: () => Zs,
      J: () => Ps,
      Jc: () => ls,
      Kb: () => dM,
      L: () => As,
      Lc: () => Xs,
      Nb: () => YM,
      P: () => UM,
      Pc: () => sM,
      Qb: () => Hs,
      Rb: () => ts,
      Rc: () => ms,
      Sb: () => EM,
      T: () => Ts,
      Tb: () => eM,
      Tc: () => os,
      Wb: () => DM,
      X: () => vs,
      Xc: () => AM,
      Yc: () => hs,
      Z: () => us,
      Zb: () => Ds,
      Zc: () => Ns,
      ab: () => fM,
      ac: () => zM,
      ad: () => es,
      b: () => Ls,
      d: () => Ks,
      db: () => tM,
      e: () => vM,
      ec: () => cM,
      ed: () => HM,
      gc: () => GM,
      h: () => CM,
      hb: () => ks,
      id: () => Ss,
      j: () => gs,
      jc: () => is,
      kc: () => Vs,
      kd: () => ps,
      lb: () => Os,
      m: () => Is,
      md: () => yM,
      nd: () => Ws,
      oc: () => OM,
      pb: () => gM,
      pd: () => Qs,
      q: () => Ys,
      rb: () => Fs,
      rc: () => ws,
      s: () => bM,
      t: () => ns,
      tb: () => Rs,
      tc: () => Bs,
      td: () => QM,
      v: () => cs,
      vd: () => KM,
      w: () => rs,
      wb: () => MM,
      wd: () => RM,
      xc: () => bs,
      xd: () => Us,
      yb: () => Cs,
      yc: () => WM
    });
    const as = Math.PI / 180,
      Ys = 180 / Math.PI,
      bs = ss => {
        const Ms = (ss % 360 + 360) % 360;
        if (0 === Ms || 90 === Ms || 180 === Ms || 270 === Ms) return Ms;
        throw new Error(`Invalid rotation ${ss}.`)
      },
      gs = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      vs = (ss, Ms, qs) => {
        const [Ps, as, , Ys, bs] = ss, gs = Math.abs(Ps) * Ms + Math.abs(Ys) * qs, vs = Math.abs(as) * Ms + Math.abs(bs) * qs;
        return Bs(Bs(ds(-Ms / 2, -qs / 2), ss), ds(gs / 2, vs / 2))
      },
      Fs = ss => {
        const [Ms, qs] = ss, Ps = Math.atan2(qs, zs(ss) ? -Ms : Ms);
        return bs(ms(Ps * Ys, 90))
      },
      zs = ss => {
        const [Ms, qs, , Ps, as] = ss;
        return Ms * as - qs * Ps < 0
      },
      Xs = ss => {
        const Ms = ss * as,
          qs = Math.round(Math.cos(Ms)),
          Ps = Math.round(Math.sin(Ms));
        return [qs, Ps, 0, -Ps, qs, 0, 0, 0, 1]
      },
      ds = (ss, Ms) => [1, 0, 0, 0, 1, 0, ss, Ms, 1],
      os = (ss, Ms) => [ss, 0, 0, 0, Ms, 0, 0, 0, 1],
      Bs = (ss, Ms) => {
        const qs = new Array(9);
        for (let Ps = 0; Ps < 3; Ps++)
          for (let as = 0; as < 3; as++) qs[3 * Ps + as] = ss[3 * Ps] * Ms[as] + ss[3 * Ps + 1] * Ms[3 + as] + ss[3 * Ps + 2] * Ms[6 + as];
        return qs
      },
      Os = (ss, Ms, qs, Ps) => ({
        rotation: bs(ss + (Ms ? -qs : qs)),
        flip: Ms !== Ps
      }),
      is = ss => ss && ss[ss.length - 1],
      Ds = ss => ss >= 0 && ss < 2 ** 32,
      ts = ss => ss >= -(2 ** 31) && ss < 2 ** 31,
      Gs = ss => {
        let Ms = 0;
        for (; 0 === ss.readBits(1) && Ms < 32;) Ms++;
        if (Ms >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << Ms) - 1 + ss.readBits(Ms)
      },
      Zs = ss => {
        const Ms = Gs(ss);
        return 0 === (1 & Ms) ? -(Ms >> 1) : Ms + 1 >> 1
      },
      Us = (ss, Ms, qs, Ps) => {
        for (let as = Ms; as < qs; as++) {
          const Ms = Math.floor(as / 8);
          let Ys = ss[Ms];
          const bs = 7 - (7 & as);
          Ys &= ~(1 << bs), Ys |= (Ps & 1 << qs - as - 1) >> qs - as - 1 << bs, ss[Ms] = Ys
        }
      },
      Qs = ss => ss.constructor === Uint8Array ? ss : ArrayBuffer.isView(ss) ? new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength) : new Uint8Array(ss),
      Ws = ss => ss.constructor === DataView ? ss : ArrayBuffer.isView(ss) ? new DataView(ss.buffer, ss.byteOffset, ss.byteLength) : new DataView(ss),
      Es = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Ms = new Uint8Array(3 * ss.length);
          let qs = 0;
          for (let Ps = 0; Ps < ss.length; Ps++) {
            let as = ss.charCodeAt(Ps);
            if (as < 128) Ms[qs++] = as;
            else if (as < 2048) Ms[qs++] = 192 | as >> 6, Ms[qs++] = 128 | 63 & as;
            else if (as < 55296 || as > 57343) Ms[qs++] = 224 | as >> 12, Ms[qs++] = 128 | as >> 6 & 63, Ms[qs++] = 128 | 63 & as;
            else {
              const Ys = Ps + 1 < ss.length ? ss.charCodeAt(Ps + 1) : 0;
              as < 56320 && Ys >= 56320 && Ys <= 57343 ? (as = 65536 + (as - 55296 << 10) + (Ys - 56320), Ps++, Ms[qs++] = 240 | as >> 18, Ms[qs++] = 128 | as >> 12 & 63, Ms[qs++] = 128 | as >> 6 & 63, Ms[qs++] = 128 | 63 & as) : (Ms[qs++] = 239, Ms[qs++] = 191, Ms[qs++] = 189)
            }
          }
          return Ms.slice(0, qs)
        }
      },
      cs = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const Ms = ss.trim().toLowerCase();
          if ("utf-8" === Ms || "utf8" === Ms || "unicode-1-1-utf-8" === Ms) this.encoding = "utf-8";
          else if ("utf-16le" === Ms || "utf-16" === Ms) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== Ms) throw new RangeError(`The encoding label provided ('${ss}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(ss) {
          const Ms = ss ? Qs(ss) : new Uint8Array(0),
            qs = [];
          if ("utf-8" === this.encoding) {
            let ss = Ms.length >= 3 && 239 === Ms[0] && 187 === Ms[1] && 191 === Ms[2] ? 3 : 0;
            for (; ss < Ms.length;) {
              const Ps = Ms[ss];
              if (Ps < 128) {
                qs.push(Ps), ss++;
                continue
              }
              let as, Ys;
              if (Ps >= 194 && Ps < 224) as = 1, Ys = 31 & Ps;
              else if (Ps >= 224 && Ps < 240) as = 2, Ys = 15 & Ps;
              else {
                if (!(Ps >= 240 && Ps < 245)) {
                  qs.push(65533), ss++;
                  continue
                }
                as = 3, Ys = 7 & Ps
              }
              let bs = 224 === Ps ? 160 : 240 === Ps ? 144 : 128,
                gs = 237 === Ps ? 159 : 244 === Ps ? 143 : 191,
                vs = 1;
              for (; vs <= as; vs++) {
                const qs = ss + vs < Ms.length ? Ms[ss + vs] : 0;
                if (qs < bs || qs > gs) break;
                Ys = Ys << 6 | 63 & qs, bs = 128, gs = 191
              }
              ss += vs, vs <= as ? qs.push(65533) : Ys >= 65536 ? (Ys -= 65536, qs.push(55296 | Ys >> 10, 56320 | 1023 & Ys)) : qs.push(Ys)
            }
          } else {
            const ss = "utf-16le" === this.encoding,
              Ps = ss ? 255 : 254,
              as = ss ? 254 : 255;
            let Ys = Ms.length >= 2 && Ms[0] === Ps && Ms[1] === as ? 2 : 0;
            for (; Ys + 1 < Ms.length;) {
              const Ps = ss ? Ms[Ys] | Ms[Ys + 1] << 8 : Ms[Ys] << 8 | Ms[Ys + 1];
              if (Ys += 2, Ps >= 55296 && Ps <= 56319) {
                const as = Ys + 1 < Ms.length ? ss ? Ms[Ys] | Ms[Ys + 1] << 8 : Ms[Ys] << 8 | Ms[Ys + 1] : -1;
                as >= 56320 && as <= 57343 ? (qs.push(Ps, as), Ys += 2) : qs.push(65533)
              } else Ps >= 56320 && Ps <= 57343 ? qs.push(65533) : qs.push(Ps)
            }
            Ys < Ms.length && qs.push(65533)
          }
          let Ps = "";
          for (let as = 0; as < qs.length; as += 8192) Ps += String.fromCharCode(...qs.slice(as, as + 8192));
          return Ps
        }
      },
      Ss = new cs,
      ps = new Es,
      Hs = ss => {
        for (let Ms = 0; Ms < ss.length; Ms++) {
          if (ss.charCodeAt(Ms) > 255) return !1
        }
        return !0
      },
      Ks = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      ns = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      Is = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      ks = ss => !ss || null == ss.primaries && null == ss.transfer && null == ss.matrix && null == ss.fullRange,
      xs = ss => ss instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ss instanceof SharedArrayBuffer || ArrayBuffer.isView(ss);
    class Ls {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let ss;
        const Ms = new Promise((Ms => {
            let qs = !1;
            ss = () => {
              qs || (Ms(), this.pending--, qs = !0)
            }
          })),
          qs = this.currentPromise;
        return this.currentPromise = Ms, this.pending++, await qs, ss
      }
    }
    const Ts = ss => [...ss].map((ss => ss.toString(16).padStart(2, "0"))).join(""),
      ls = ss => (ss = (ss = (ss = (ss = (ss = ss >> 1 & 1431655765 | (1431655765 & ss) << 1) >> 2 & 858993459 | (858993459 & ss) << 2) >> 4 & 252645135 | (252645135 & ss) << 4) >> 8 & 16711935 | (16711935 & ss) << 8) >> 16 & 65535 | (65535 & ss) << 16) >>> 0,
      As = (ss, Ms, qs) => {
        let Ps = 0,
          as = ss.length - 1,
          Ys = -1;
        for (; Ps <= as;) {
          const bs = Ps + (as - Ps + 1) / 2 | 0;
          qs(ss[bs]) <= Ms ? (Ys = bs, Ps = bs + 1) : as = bs - 1
        }
        return Ys
      },
      fs = () => {
        let ss, Ms;
        return {
          promise: new Promise(((qs, Ps) => {
            ss = qs, Ms = Ps
          })),
          resolve: ss,
          reject: Ms
        }
      },
      Rs = (ss, Ms) => {
        for (let qs = ss.length - 1; qs >= 0; qs--)
          if (Ms(ss[qs])) return qs;
        return -1
      },
      ys = ss => {
        throw new Error(`Unexpected value: ${ss}`)
      },
      Cs = (ss, Ms, qs) => {
        const Ps = ss.getUint8(Ms),
          as = ss.getUint8(Ms + 1),
          Ys = ss.getUint8(Ms + 2);
        return qs ? Ps | as << 8 | Ys << 16 : Ps << 16 | as << 8 | Ys
      },
      es = (ss, Ms, qs, Ps) => {
        qs >>>= 0, qs &= 16777215, Ps ? (ss.setUint8(Ms, 255 & qs), ss.setUint8(Ms + 1, qs >>> 8 & 255), ss.setUint8(Ms + 2, qs >>> 16 & 255)) : (ss.setUint8(Ms, qs >>> 16 & 255), ss.setUint8(Ms + 1, qs >>> 8 & 255), ss.setUint8(Ms + 2, 255 & qs))
      },
      hs = (ss, Ms, qs, Ps) => {
        (qs = us(qs, -8388608, 8388607)) < 0 && (qs = qs + 16777216 & 16777215), es(ss, Ms, qs, Ps)
      },
      Ns = (ss, Ms, qs, Ps) => {
        Ps ? (ss.setUint32(Ms + 0, qs, !0), ss.setInt32(Ms + 4, Math.floor(qs / 2 ** 32), !0)) : (ss.setInt32(Ms + 0, Math.floor(qs / 2 ** 32), !0), ss.setUint32(Ms + 4, qs, !0))
      },
      us = (ss, Ms, qs) => Math.max(Ms, Math.min(qs, ss)),
      Vs = (ss, Ms, qs) => ss + (Ms - ss) * qs,
      ws = (ss, Ms) => ss - Math.floor(ss / Ms) * Ms,
      rs = "und",
      ms = (ss, Ms) => Math.round(ss / Ms) * Ms,
      sM = (ss, Ms) => Math.round(ss * Ms) / Ms,
      MM = (ss, Ms) => Math.floor(ss * Ms) / Ms,
      qM = ss => {
        let Ms = 0;
        for (; ss;) Ms++, ss >>= 1;
        return Ms
      },
      PM = ss => {
        let Ms = 0;
        for (; 0 !== ss;) ss &= ss - 1, Ms++;
        return Ms
      },
      aM = /^[a-z]{3}$/,
      YM = ss => aM.test(ss),
      bM = 1e6 * (1 + Number.EPSILON),
      gM = (ss, Ms) => {
        const qs = ss < 0 ? -1 : 1;
        let Ps = 0,
          as = 1,
          Ys = 1,
          bs = 0,
          gs = ss = Math.abs(ss);
        for (;;) {
          const ss = Math.floor(gs),
            vs = ss * Ys + Ps,
            Fs = ss * bs + as;
          if (Fs > Ms) return {
            num: qs * Ys,
            den: bs
          };
          if (Ps = Ys, as = bs, Ys = vs, bs = Fs, gs = 1 / (gs - ss), !isFinite(gs)) break
        }
        return {
          num: qs * Ys,
          den: bs
        }
      };
    class vM {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(ss) {
        return this.currentPromise = this.currentPromise.then(ss)
      }
    }
    let FM = null;
    const zM = () => null !== FM ? FM : FM = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let XM = null;
    const dM = () => null !== XM ? XM : XM = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let oM = null;
    const BM = () => null !== oM ? oM : oM = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const OM = ss => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${ss} is not available in this environment.` : `${ss} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      JM = ss => ss instanceof DOMException && "QuotaExceededError" === ss.name && /reclaimed/i.test(ss.message),
      iM = (async () => {})().constructor,
      DM = ss => ss instanceof iM || ss instanceof Promise || "function" === typeof ss?.then,
      tM = (ss, Ms) => -1 !== ss ? ss : Ms,
      GM = function*(ss) {
        for (const Ms in ss) {
          const qs = ss[Ms];
          void 0 !== qs && (yield {
            key: Ms,
            value: qs
          })
        }
      },
      ZM = ss => {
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
      UM = ss => {
        let Ms = "";
        for (let qs = 0; qs < ss.length; qs++) Ms += String.fromCharCode(ss[qs]);
        return btoa(Ms)
      },
      QM = (ss, Ms) => {
        if (ss.length !== Ms.length) return !1;
        for (let qs = 0; qs < ss.length; qs++)
          if (ss[qs] !== Ms[qs]) return !1;
        return !0
      },
      WM = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      EM = ss => "number" === typeof ss && !Number.isNaN(ss),
      cM = (ss, Ms) => {
        if (Ms.includes("://")) return Ms;
        if (ss.includes("://")) {
          const Ms = ss.indexOf("?"); - 1 !== Ms && (ss = ss.slice(0, Ms))
        }
        let qs;
        if (Ms.startsWith("/")) {
          const Ps = ss.indexOf("://");
          if (-1 === Ps) qs = Ms;
          else {
            const as = ss.indexOf("/", Ps + 3);
            qs = -1 === as ? ss + Ms : ss.slice(0, as) + Ms
          }
        } else {
          const Ps = ss.lastIndexOf("/");
          qs = -1 === Ps ? Ms : ss.slice(0, Ps + 1) + Ms
        }
        let Ps = "";
        const as = qs.indexOf("://");
        if (-1 !== as) {
          const ss = qs.indexOf("/", as + 3); - 1 !== ss && (Ps = qs.slice(0, ss), qs = qs.slice(ss))
        }
        const Ys = qs.split("/"),
          bs = [];
        for (const gs of Ys) ".." === gs ? bs.pop() : "." !== gs && bs.push(gs);
        return Ps + bs.join("/")
      },
      SM = (ss, Ms) => {
        let qs = -1,
          Ps = 1 / 0;
        for (let as = 0; as < ss.length; as++) {
          const Ys = Ms(ss[as]);
          Ys < Ps && (Ps = Ys, qs = as)
        }
        return qs
      },
      pM = (ss, Ms) => {
        let qs = -1,
          Ps = -1 / 0;
        for (let as = 0; as < ss.length; as++) {
          const Ys = Ms(ss[as]);
          Ys > Ps && (Ps = Ys, qs = as)
        }
        return qs
      },
      HM = ss => {
        Ps(Number.isInteger(ss.num)), Ps(Number.isInteger(ss.den)), Ps(0 !== ss.den);
        let Ms = Math.abs(ss.num),
          qs = Math.abs(ss.den);
        for (; 0 !== qs;) {
          const ss = Ms % qs;
          Ms = qs, qs = ss
        }
        const as = Ms || 1;
        return {
          num: ss.num / as,
          den: ss.den / as
        }
      },
      KM = (ss, Ms) => {
        if ("object" !== typeof ss || !ss) throw new TypeError(`${Ms} must be an object.`);
        if (!Number.isInteger(ss.left) || ss.left < 0) throw new TypeError(`${Ms}.left must be a non-negative integer.`);
        if (!Number.isInteger(ss.top) || ss.top < 0) throw new TypeError(`${Ms}.top must be a non-negative integer.`);
        if (!Number.isInteger(ss.width) || ss.width < 0) throw new TypeError(`${Ms}.width must be a non-negative integer.`);
        if (!Number.isInteger(ss.height) || ss.height < 0) throw new TypeError(`${Ms}.height must be a non-negative integer.`)
      };
    let nM, IM = 1;
    const kM = new Map,
      xM = new Map,
      LM = () => "undefined" === typeof window,
      TM = () => {
        const ss = new Map,
          Ms = new Map;
        self.onmessage = qs => {
          const Ps = qs.data;
          switch (Ps.type) {
            case "set-timeout": {
              const Ms = setTimeout((() => {
                ss.delete(Ps.timerId), self.postMessage({
                  type: "fire",
                  timerId: Ps.timerId
                })
              }), Ps.delay);
              ss.set(Ps.timerId, Ms)
            }
            break;
            case "set-interval": {
              const ss = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: Ps.timerId
                })
              }), Ps.delay);
              Ms.set(Ps.timerId, ss)
            }
            break;
            case "clear-timeout": {
              const Ms = ss.get(Ps.timerId);
              void 0 !== Ms && (clearTimeout(Ms), ss.delete(Ps.timerId))
            }
            break;
            case "clear-interval": {
              const ss = Ms.get(Ps.timerId);
              void 0 !== ss && (clearInterval(ss), Ms.delete(Ps.timerId))
            }
          }
        }
      },
      lM = () => {
        if (nM) return nM;
        const ss = `(${TM.toString()})();`,
          Ms = URL.createObjectURL(new Blob([ss], {
            type: "text/javascript"
          }));
        return nM = new Worker(Ms), URL.revokeObjectURL(Ms), nM.onmessage = ss => {
          const Ms = ss.data,
            qs = kM.get(Ms.timerId);
          if (qs) return kM.delete(Ms.timerId), void qs();
          const Ps = xM.get(Ms.timerId);
          Ps && Ps()
        }, nM
      },
      AM = (ss, Ms) => {
        if (LM()) return {
          id: setInterval(ss, Ms)
        };
        const qs = IM++;
        return xM.set(qs, (() => {
          ss()
        })), lM().postMessage({
          type: "set-interval",
          timerId: qs,
          delay: Ms
        }), {
          id: qs
        }
      },
      fM = ss => {
        LM() ? clearInterval(ss.id) : (Ps("number" === typeof ss.id), xM.delete(ss.id), lM().postMessage({
          type: "clear-interval",
          timerId: ss.id
        }))
      },
      RM = ss => new Promise((Ms => setTimeout(Ms, ss))),
      yM = ss => Array.isArray(ss) ? ss : [ss];
    class CM {
      constructor() {
        this._listeners = new Map
      }
      on(ss, Ms, qs) {
        this._listeners.has(ss) || this._listeners.set(ss, new Set);
        const Ps = {
          jz: Ms,
          once: qs?.once ?? !1
        };
        return this._listeners.get(ss).add(Ps), () => {
          this._listeners.get(ss)?.delete(Ps)
        }
      }
      _emit() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        const [Ps, as] = Ms, Ys = this._listeners.get(Ps);
        if (Ys)
          for (const gs of Ys) {
            try {
              gs.jz(as)
            } catch (bs) {
              console.error(bs)
            }
            gs.once && Ys.delete(gs)
          }
      }
    }
    const eM = ss => null !== ss && "object" === typeof ss && Object.getPrototypeOf(ss) === Object.prototype && Object.values(ss).every((ss => "string" === typeof ss))
  },
  43083: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => lq,
      f: () => Aq,
      h: () => Tq,
      l: () => xq,
      o: () => Rq
    });
    var Ps = qs(43085),
      as = qs(43094);
    var Ys;
    ! function(ss) {
      ss[ss.FrameCount = 1] = "FrameCount", ss[ss.FileSize = 2] = "FileSize", ss[ss.Toc = 4] = "Toc"
    }(Ys || (Ys = {}));
    var bs = qs(43110),
      gs = qs(43075);
    class vs {
      constructor(ss, Ms, qs, Ps, as) {
        this.bytes = ss, this.view = Ms, this.offset = qs, this.start = Ps, this.end = as, this.bufferPos = Ps - qs
      }
      static tempFromBytes(ss) {
        return new vs(ss, (0, gs.nd)(ss), 0, 0, ss.length)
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
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - ss;
        if (ss < this.start || ss + Ms > this.end) throw new RangeError("Slicing outside of original slice.");
        return new vs(this.bytes, this.view, this.offset, ss, ss + Ms)
      }
    }
    const Fs = (ss, Ms) => {
        if (ss.filePos < ss.start || ss.filePos + Ms > ss.end) throw new RangeError(`Tried reading [${ss.filePos}, ${ss.filePos+Ms}), but slice is [${ss.start}, ${ss.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      zs = (ss, Ms) => {
        Fs(ss, Ms);
        const qs = ss.bytes.subarray(ss.bufferPos, ss.bufferPos + Ms);
        return ss.bufferPos += Ms, qs
      };
    var Xs, ds;
    ! function(ss) {
      ss[ss.Unsynchronisation = 128] = "Unsynchronisation", ss[ss.ExtendedHeader = 64] = "ExtendedHeader", ss[ss.ExperimentalIndicator = 32] = "ExperimentalIndicator", ss[ss.Footer = 16] = "Footer"
    }(Xs || (Xs = {})),
    function(ss) {
      ss[ss.ISO_8859_1 = 0] = "ISO_8859_1", ss[ss.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ss[ss.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ss[ss.UTF_8 = 3] = "UTF_8"
    }(ds || (ds = {}));
    var os = qs(43081);
    class Bs {
      constructor(ss) {
        this.mutex = new gs.b, this.trackTimestampInfo = new WeakMap, this.output = ss
      }
      onTrackClose(ss) {}
      validateTimestamp(ss, Ms, qs) {
        let Ps = this.trackTimestampInfo.get(ss);
        if (Ps) {
          if (qs && (Ps.maxTimestampBeforeLastKeyPacket = Ps.maxTimestamp), null !== Ps.maxTimestampBeforeLastKeyPacket && Ms < Ps.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Ms}s, but largest timestamp is ${Ps.maxTimestampBeforeLastKeyPacket}s.`);
          Ps.maxTimestamp = Math.max(Ps.maxTimestamp, Ms)
        } else {
          if (!qs) throw new Error("First packet must be a key packet.");
          Ps = {
            maxTimestamp: Ms,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(ss, Ps)
        }
      }
    }
    var Os = qs(43101),
      is = qs(43090);
    var Ds = qs(43123),
      ts = qs(43116);
    class Gs {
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
        for (let Ms = 0; Ms < ss.length; Ms++) this.helperView.setUint8(Ms % 8, ss.charCodeAt(Ms)), Ms % 8 === 7 && this.writer.write(this.helper);
        ss.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, ss.length % 8))
      }
      writeBox(ss) {
        if (this.offsets.set(ss, this.writer.getPos()), ss.contents && !ss.children) this.writeBoxHeader(ss, ss.size ?? ss.contents.byteLength + 8), this.writer.write(ss.contents);
        else {
          const Ms = this.writer.getPos();
          if (this.writeBoxHeader(ss, 0), ss.contents && this.writer.write(ss.contents), ss.children)
            for (const as of ss.children) as && this.writeBox(as);
          const qs = this.writer.getPos(),
            Ps = ss.size ?? qs - Ms;
          this.writer.seek(Ms), this.writeBoxHeader(ss, Ps), this.writer.seek(qs)
        }
      }
      writeBoxHeader(ss, Ms) {
        this.writeU32(ss.largeSize ? 1 : Ms), this.writeAscii(ss.type), ss.largeSize && this.writeU64(Ms)
      }
      measureBoxHeader(ss) {
        return 8 + (ss.largeSize ? 8 : 0)
      }
      patchBox(ss) {
        const Ms = this.offsets.get(ss);
        (0, gs.J)(void 0 !== Ms);
        const qs = this.writer.getPos();
        this.writer.seek(Ms), this.writeBox(ss), this.writer.seek(qs)
      }
      measureBox(ss) {
        if (ss.contents && !ss.children) {
          return this.measureBoxHeader(ss) + ss.contents.byteLength
        } {
          let Ms = this.measureBoxHeader(ss);
          if (ss.contents && (Ms += ss.contents.byteLength), ss.children)
            for (const qs of ss.children) qs && (Ms += this.measureBox(qs));
          return Ms
        }
      }
    }
    const Zs = new Uint8Array(8),
      Us = new DataView(Zs.buffer),
      Qs = ss => [(ss % 256 + 256) % 256],
      Ws = ss => (Us.setUint16(0, ss, !1), [Zs[0], Zs[1]]),
      Es = ss => (Us.setInt16(0, ss, !1), [Zs[0], Zs[1]]),
      cs = ss => (Us.setUint32(0, ss, !1), [Zs[1], Zs[2], Zs[3]]),
      Ss = ss => (Us.setUint32(0, ss, !1), [Zs[0], Zs[1], Zs[2], Zs[3]]),
      ps = ss => (Us.setInt32(0, ss, !1), [Zs[0], Zs[1], Zs[2], Zs[3]]),
      Hs = ss => (Us.setUint32(0, Math.floor(ss / 2 ** 32), !1), Us.setUint32(4, ss, !1), [Zs[0], Zs[1], Zs[2], Zs[3], Zs[4], Zs[5], Zs[6], Zs[7]]),
      Ks = ss => (Us.setInt32(0, Math.floor(ss / 2 ** 32), !1), Us.setUint32(4, ss, !1), [Zs[0], Zs[1], Zs[2], Zs[3], Zs[4], Zs[5], Zs[6], Zs[7]]),
      ns = ss => (Us.setInt16(0, 256 * ss, !1), [Zs[0], Zs[1]]),
      Is = ss => (Us.setInt32(0, 65536 * ss, !1), [Zs[0], Zs[1], Zs[2], Zs[3]]),
      ks = ss => (Us.setInt32(0, 2 ** 30 * ss, !1), [Zs[0], Zs[1], Zs[2], Zs[3]]),
      xs = (ss, Ms) => {
        const qs = [];
        let Ps = ss;
        do {
          let ss = 127 & Ps;
          Ps >>= 7, qs.length > 0 && (ss |= 128), qs.push(ss), void 0 !== Ms && Ms--
        } while (Ps > 0 || Ms);
        return qs.reverse()
      },
      Ls = function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const qs = Array(ss.length).fill(null).map(((Ms, qs) => ss.charCodeAt(qs)));
        return Ms && qs.push(0), qs
      },
      Ts = ss => [Is(ss[0]), Is(ss[1]), ks(ss[2]), Is(ss[3]), Is(ss[4]), ks(ss[5]), Is(ss[6]), Is(ss[7]), ks(ss[8])],
      ls = (ss, Ms, qs) => ({
        type: ss,
        contents: Ms && new Uint8Array(Ms.flat(10)),
        children: qs
      }),
      As = (ss, Ms, qs, Ps, as) => ls(ss, [Qs(Ms), cs(qs), Ps ?? []], as),
      fs = () => ls("styp", [Ls("iso5"), Ss(0), Ls("iso5"), Ls("iso6"), Ls("mp41"), Ls("cmfc"), Ls("dash")]),
      Rs = (ss, Ms) => {
        const qs = Math.max(0, ss.minWrittenTimestamp);
        let Ps = Math.max(0, ss.maxWrittenEndTimestamp - qs);
        return Number.isFinite(Ps) || (Ps = 0), As("sidx", 1, 0, [Ss(1), Ss(dq), Hs(Bq(qs, dq)), Hs(0), Ws(0), Ws(1), Ss(2147483647 & Ms), Ss(Bq(Ps, dq)), Ss(0)])
      },
      ys = ss => ({
        type: "mdat",
        largeSize: ss
      }),
      Cs = ss => ls("moov", void 0, [es(ss.creationTime, ss.trackDatas), ...ss.trackDatas.map((Ms => hs(Ms, ss.creationTime))), ss.isFragmented ? IM(ss.trackDatas) : null, uM(ss)]),
      es = (ss, Ms) => {
        const qs = Math.max(0, ...Ms.map((ss => Math.max(0, Bq(Oq(ss), dq) + Bq(ss.startTimestampOffset ?? 0, dq))))),
          Ps = Math.max(0, ...Ms.map((ss => ss.track.id))) + 1,
          as = !(0, gs.Zb)(ss) || !(0, gs.Zb)(qs),
          Ys = as ? Hs : Ss;
        return As("mvhd", +as, 0, [Ys(ss), Ys(ss), Ss(dq), Ys(qs), Is(1), ns(1), Array(10).fill(0), Ts(gs.j), Array(24).fill(0), Ss(Ps)])
      },
      hs = (ss, Ms) => {
        const qs = oq(ss),
          Ps = null !== ss.startTimestampOffset && 0 !== ss.startTimestampOffset;
        return ls("trak", void 0, [Ns(ss, Ms), Ps ? us(ss) : null, Vs(ss, Ms), void 0 !== qs.name ? ls("udta", void 0, [ls("name", [...gs.kd.encode(qs.name)])]) : null])
      },
      Ns = (ss, Ms) => {
        const qs = Math.max(0, Bq(Oq(ss), dq) + Bq(ss.startTimestampOffset ?? 0, dq)),
          Ps = !(0, gs.Zb)(Ms) || !(0, gs.Zb)(qs),
          as = Ps ? Hs : Ss;
        let Ys;
        if ("video" === ss.type && ss.track.metadata.transformationMatrix) Ys = ss.track.metadata.transformationMatrix;
        else if ("video" === ss.type) {
          const {
            rotation: Ms,
            flip: qs
          } = ss.track.metadata, Ps = (0, gs.tc)((0, gs.Lc)(Ms ?? 0), (0, gs.Tc)(qs ? -1 : 1, 1));
          Ys = (0, gs.X)(Ps, ss.info.width, ss.info.height)
        } else Ys = gs.j;
        let bs = 2;
        !1 !== ss.track.metadata.disposition?.default && (bs |= 1);
        const vs = "video" === ss.type ? 0 : "audio" === ss.type ? 1 : "subtitle" === ss.type ? 2 : (0, gs.G)(ss);
        return As("tkhd", +Ps, bs, [as(Ms), as(Ms), Ss(ss.track.id), Ss(0), as(qs), Array(8).fill(0), Ws(0), Ws(vs), ns("audio" === ss.type ? 1 : 0), Ws(0), Ts(Ys), Is("video" === ss.type ? ss.info.width : 0), Is("video" === ss.type ? ss.info.height : 0)])
      },
      us = ss => {
        const Ms = ss.startTimestampOffset;
        if ((0, gs.J)(null !== Ms), Ms > 0) {
          const qs = Bq(Ms, dq),
            Ps = Bq(Oq(ss), dq),
            as = !(0, gs.Zb)(qs) || !(0, gs.Zb)(Ps),
            Ys = as ? Hs : Ss,
            bs = as ? Ks : ps;
          return ls("edts", void 0, [As("elst", as ? 1 : 0, 0, [Ss(2), Ys(qs), bs(-1), Is(1), Ys(Ps), bs(0), Is(1)])])
        } {
          const qs = Bq(-Ms, ss.timescale),
            Ps = Math.max(0, Bq(Oq(ss), dq) + Bq(Ms, dq)),
            as = !(0, gs.Rb)(qs) || !(0, gs.Zb)(Ps),
            Ys = as ? Hs : Ss,
            bs = as ? Ks : ps;
          return ls("edts", void 0, [As("elst", as ? 1 : 0, 0, [Ss(1), Ys(Ps), bs(qs), Is(1)])])
        }
      },
      Vs = (ss, Ms) => ls("mdia", void 0, [ws(ss, Ms), sM(!0, rs[ss.type], ms[ss.type]), MM(ss)]),
      ws = (ss, Ms) => {
        const qs = Bq(Oq(ss), ss.timescale),
          Ps = !(0, gs.Zb)(Ms) || !(0, gs.Zb)(qs),
          as = Ps ? Hs : Ss;
        return As("mdhd", +Ps, 0, [as(Ms), as(Ms), Ss(ss.timescale), as(qs), Ws(vq(ss.track.metadata.languageCode ?? gs.w)), Ws(0)])
      },
      rs = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      ms = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      sM = function(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return As("hdlr", 0, 0, [ss ? Ls("mhlr") : Ss(0), Ls(Ms), Ls(Ps), Ss(0), Ss(0), Ls(qs, !0)])
      },
      MM = ss => ls("minf", void 0, [qM[ss.type](), PM(), bM(ss)]),
      qM = {
        video: () => As("vmhd", 0, 1, [Ws(0), Ws(0), Ws(0), Ws(0)]),
        audio: () => As("smhd", 0, 0, [Ws(0), Ws(0)]),
        subtitle: () => As("nmhd", 0, 0)
      },
      PM = () => ls("dinf", void 0, [aM()]),
      aM = () => As("dref", 0, 0, [Ss(1)], [YM()]),
      YM = () => As("url ", 0, 1),
      bM = ss => {
        const Ms = ss.compositionTimeOffsetTable.length > 1 || ss.compositionTimeOffsetTable.some((ss => 0 !== ss.sampleCompositionTimeOffset));
        return ls("stbl", void 0, [gM(ss), EM(ss), Ms ? KM(ss) : null, Ms ? nM(ss) : null, SM(ss), pM(ss), HM(ss), cM(ss)])
      },
      gM = ss => {
        let Ms;
        if ("video" === ss.type) Ms = vM(qq(ss.track.source._codec, ss.info.decoderConfig.codec), ss);
        else if ("audio" === ss.type) {
          const qs = aq(ss.track.source._codec, ss.info.decoderConfig.codec, ss.muxer.isQuickTime);
          (0, gs.J)(qs), Ms = oM(qs, ss)
        } else "subtitle" === ss.type && (Ms = WM(bq[ss.track.source._codec], ss));
        return (0, gs.J)(Ms), As("stsd", 0, 0, [Ss(1)], [Ms])
      },
      vM = (ss, Ms) => ls(ss, [Array(6).fill(0), Ws(1), Ws(0), Ws(0), Array(12).fill(0), Ws(Ms.info.width), Ws(Ms.info.height), Ss(4718592), Ss(4718592), Ss(0), Ws(1), Qs(ts.d.length), Ls(ts.d), Array(31 - ts.d.length).fill(0), Ws(Ms.info.hasAlphaChannel ? 32 : 24), Es(65535)], [Pq[Ms.track.source._codec]?.(Ms) ?? null, zM(Ms), (0, gs.hb)(Ms.info.decoderConfig.colorSpace) ? null : XM(Ms), FM(Ms)]),
      FM = ss => 0 === ss.avgBitrate && 0 === ss.maxBitrate ? null : ls("btrt", [Ss(0), Ss(ss.maxBitrate), Ss(ss.avgBitrate)]),
      zM = ss => ss.info.pixelAspectRatio.num === ss.info.pixelAspectRatio.den ? null : ls("pasp", [Ss(ss.info.pixelAspectRatio.num), Ss(ss.info.pixelAspectRatio.den)]),
      XM = ss => {
        const Ms = ss.info.decoderConfig.colorSpace;
        return ls("colr", [Ls(ss.muxer.isQuickTime ? "nclc" : "nclx"), Ws(null != Ms?.primaries ? gs.d[Ms.primaries] : 2), Ws(null != Ms?.transfer ? gs.t[Ms.transfer] : 2), Ws(null != Ms?.matrix ? gs.m[Ms.matrix] : 2), ss.muxer.isQuickTime ? [] : Qs((Ms?.fullRange ? 1 : 0) << 7)])
      },
      dM = ss => {
        if (!ss.info.decoderConfig) return null;
        const Ms = ss.info.decoderConfig,
          qs = Ms.codec.split("."),
          Ps = Number(qs[1]),
          as = Number(qs[2]),
          Ys = (Number(qs[3]) << 4) + ((qs[4] ? Number(qs[4]) : 1) << 1) + (qs[8] ? Number(qs[8]) : Number(Ms.colorSpace?.fullRange ?? 0)),
          bs = qs[5] ? Number(qs[5]) : Ms.colorSpace?.primaries ? gs.d[Ms.colorSpace.primaries] : 1,
          vs = qs[6] ? Number(qs[6]) : Ms.colorSpace?.transfer ? gs.t[Ms.colorSpace.transfer] : 1,
          Fs = qs[7] ? Number(qs[7]) : Ms.colorSpace?.matrix ? gs.m[Ms.colorSpace.matrix] : 1;
        return As("vpcC", 1, 0, [Qs(Ps), Qs(as), Qs(Ys), Qs(bs), Qs(vs), Qs(Fs), Ws(0)])
      },
      oM = (ss, Ms) => {
        let qs, Ps = 0,
          Ys = 16;
        const bs = as.m.includes(Ms.track.source._codec);
        if (bs) {
          const ss = Ms.track.source._codec,
            {
              sampleSize: qs
            } = (0, as.T)(ss);
          Ys = 8 * qs, Ys > 16 && (Ps = 1)
        }
        if (Ms.muxer.isQuickTime && (Ps = 1), 0 === Ps) qs = [Array(6).fill(0), Ws(1), Ws(Ps), Ws(0), Ss(0), Ws(Ms.info.numberOfChannels), Ws(Ys), Ws(0), Ws(0), Ws(Ms.info.sampleRate < 65536 ? Ms.info.sampleRate : 0), Ws(0)];
        else {
          const ss = bs ? 0 : -2;
          qs = [Array(6).fill(0), Ws(1), Ws(Ps), Ws(0), Ss(0), Ws(Ms.info.numberOfChannels), Ws(Math.min(Ys, 16)), Es(ss), Ws(0), Ws(Ms.info.sampleRate < 65536 ? Ms.info.sampleRate : 0), Ws(0), bs ? [Ss(1), Ss(Ys / 8), Ss(Ms.info.numberOfChannels * Ys / 8)] : [Ss(0), Ss(0), Ss(0)], Ss(2)]
        }
        return ls(ss, qs, [Yq(Ms.track.source._codec, Ms.muxer.isQuickTime)?.(Ms) ?? null, FM(Ms)])
      },
      BM = ss => {
        let Ms;
        switch (ss.track.source._codec) {
          case "aac":
            Ms = 64;
            break;
          case "mp3":
            Ms = 107;
            break;
          case "vorbis":
            Ms = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${ss.track.source._codec}`)
        }
        let qs = [...Qs(Ms), ...Qs(21), ...cs(0), ...Ss(ss.maxBitrate), ...Ss(ss.avgBitrate)];
        if (ss.info.decoderConfig.description) {
          const Ms = (0, gs.pd)(ss.info.decoderConfig.description);
          qs = [...qs, ...Qs(5), ...xs(Ms.byteLength), ...Ms]
        }
        return qs = [...Ws(1), ...Qs(0), ...Qs(4), ...xs(qs.length), ...qs, ...Qs(6), ...Qs(1), ...Qs(2)], qs = [...Qs(3), ...xs(qs.length), ...qs], As("esds", 0, 0, qs)
      },
      OM = ss => ls("wave", void 0, [JM(ss), iM(ss), ls("\0\0\0\0")]),
      JM = ss => ls("frma", [Ls(aq(ss.track.source._codec, ss.info.decoderConfig.codec, ss.muxer.isQuickTime))]),
      iM = ss => {
        const {
          littleEndian: Ms
        } = (0, as.T)(ss.track.source._codec);
        return ls("enda", [Ws(+Ms)])
      },
      DM = ss => {
        let Ms = ss.info.numberOfChannels,
          qs = 3840,
          Ps = ss.info.sampleRate,
          as = 0,
          Ys = 0,
          bs = new Uint8Array(0);
        const vs = ss.info.decoderConfig?.description;
        if (vs) {
          (0, gs.J)(vs.byteLength >= 18);
          const ss = (0, gs.pd)(vs),
            Fs = (0, Os.pb)(ss);
          Ms = Fs.outputChannelCount, qs = Fs.preSkip, Ps = Fs.inputSampleRate, as = Fs.outputGain, Ys = Fs.channelMappingFamily, Fs.channelMappingTable && (bs = Fs.channelMappingTable)
        }
        return ls("dOps", [Qs(0), Qs(Ms), Ws(qs), Ss(Ps), Es(as), Qs(Ys), ...bs])
      },
      tM = ss => {
        const Ms = ss.info.decoderConfig?.description;
        (0, gs.J)(Ms);
        const qs = (0, gs.pd)(Ms);
        return As("dfLa", 0, 0, [...qs.subarray(4)])
      },
      GM = ss => {
        const {
          littleEndian: Ms,
          sampleSize: qs
        } = (0, as.T)(ss.track.source._codec);
        return As("pcmC", 0, 0, [Qs(+Ms), Qs(8 * qs)])
      },
      ZM = ss => {
        (0, gs.J)(ss.info.primingPacket);
        const Ms = (0, Os.gb)(ss.info.primingPacket.data);
        if (!Ms) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const qs = new Uint8Array(3),
          Ps = new is.d(qs);
        return Ps.writeBits(2, Ms.fscod), Ps.writeBits(5, Ms.bsid), Ps.writeBits(3, Ms.bsmod), Ps.writeBits(3, Ms.acmod), Ps.writeBits(1, Ms.lfeon), Ps.writeBits(5, Ms.bitRateCode), Ps.writeBits(5, 0), ls("dac3", [...qs])
      },
      UM = ss => {
        (0, gs.J)(ss.info.primingPacket);
        const Ms = (0, Os.kb)(ss.info.primingPacket.data);
        if (!Ms) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let qs = 16;
        for (const bs of Ms.substreams) qs += 23, bs.numDepSub > 0 ? qs += 9 : qs += 1;
        const Ps = Math.ceil(qs / 8),
          as = new Uint8Array(Ps),
          Ys = new is.d(as);
        Ys.writeBits(13, Ms.dataRate), Ys.writeBits(3, Ms.substreams.length - 1);
        for (const bs of Ms.substreams) Ys.writeBits(2, bs.fscod), Ys.writeBits(5, bs.bsid), Ys.writeBits(1, 0), Ys.writeBits(1, 0), Ys.writeBits(3, bs.bsmod), Ys.writeBits(3, bs.acmod), Ys.writeBits(1, bs.lfeon), Ys.writeBits(3, 0), Ys.writeBits(4, bs.numDepSub), bs.numDepSub > 0 ? Ys.writeBits(9, bs.chanLoc) : Ys.writeBits(1, 0);
        return ls("dec3", [...as])
      },
      QM = ss => {
        (0, gs.J)(ss.info.primingPacket);
        const Ms = (0, Os.hb)(ss.info.primingPacket.data);
        if (!Ms) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return ls("ddts", [...(0, Os.s)(Ms)])
      },
      WM = (ss, Ms) => ls(ss, [Array(6).fill(0), Ws(1)], [gq[Ms.track.source._codec](Ms), FM(Ms)]),
      EM = ss => As("stts", 0, 0, [Ss(ss.timeToSampleTable.length), ss.timeToSampleTable.map((ss => [Ss(ss.sampleCount), Ss(ss.sampleDelta)]))]),
      cM = ss => {
        if (ss.samples.every((ss => "key" === ss.type))) return null;
        const Ms = [...ss.samples.entries()].filter((ss => {
          let [, Ms] = ss;
          return "key" === Ms.type
        }));
        return As("stss", 0, 0, [Ss(Ms.length), Ms.map((ss => {
          let [Ms] = ss;
          return Ss(Ms + 1)
        }))])
      },
      SM = ss => As("stsc", 0, 0, [Ss(ss.compactlyCodedChunkTable.length), ss.compactlyCodedChunkTable.map((ss => [Ss(ss.firstChunk), Ss(ss.samplesPerChunk), Ss(1)]))]),
      pM = ss => {
        if ("audio" === ss.type && ss.info.requiresPcmTransformation) {
          const {
            sampleSize: Ms
          } = (0, as.T)(ss.track.source._codec);
          return As("stsz", 0, 0, [Ss(Ms * ss.info.numberOfChannels), Ss(ss.samples.reduce(((Ms, qs) => Ms + Bq(qs.duration, ss.timescale)), 0))])
        }
        return As("stsz", 0, 0, [Ss(0), Ss(ss.samples.length), ss.samples.map((ss => Ss(ss.size)))])
      },
      HM = ss => ss.finalizedChunks.length > 0 && (0, gs.jc)(ss.finalizedChunks).offset >= 2 ** 32 ? As("co64", 0, 0, [Ss(ss.finalizedChunks.length), ss.finalizedChunks.map((ss => Hs(ss.offset)))]) : As("stco", 0, 0, [Ss(ss.finalizedChunks.length), ss.finalizedChunks.map((ss => Ss(ss.offset)))]),
      KM = ss => As("ctts", 1, 0, [Ss(ss.compositionTimeOffsetTable.length), ss.compositionTimeOffsetTable.map((ss => [Ss(ss.sampleCount), ps(ss.sampleCompositionTimeOffset)]))]),
      nM = ss => {
        let Ms = 1 / 0,
          qs = -1 / 0,
          Ps = 1 / 0,
          as = -1 / 0;
        (0, gs.J)(ss.compositionTimeOffsetTable.length > 0), (0, gs.J)(ss.samples.length > 0);
        for (let bs = 0; bs < ss.compositionTimeOffsetTable.length; bs++) {
          const Ps = ss.compositionTimeOffsetTable[bs];
          Ms = Math.min(Ms, Ps.sampleCompositionTimeOffset), qs = Math.max(qs, Ps.sampleCompositionTimeOffset)
        }
        for (let bs = 0; bs < ss.samples.length; bs++) {
          const Ms = ss.samples[bs];
          Ps = Math.min(Ps, Bq(Ms.timestamp, ss.timescale)), as = Math.max(as, Bq(Ms.timestamp + Ms.duration, ss.timescale))
        }
        const Ys = Math.max(-Ms, 0);
        return as >= 2 ** 31 ? null : As("cslg", 0, 0, [ps(Ys), ps(Ms), ps(qs), ps(Ps), ps(as)])
      },
      IM = ss => ls("mvex", void 0, ss.map(kM)),
      kM = ss => As("trex", 0, 0, [Ss(ss.track.id), Ss(1), Ss(0), Ss(0), Ss(0)]),
      xM = (ss, Ms) => ls("moof", void 0, [LM(ss), ...Ms.map(lM)]),
      LM = ss => As("mfhd", 0, 0, [Ss(ss)]),
      TM = ss => {
        let Ms = 0,
          qs = 0;
        const Ps = "delta" === ss.type;
        return qs |= +Ps, Ms |= Ps ? 1 : 2, Ms << 24 | qs << 16
      },
      lM = ss => ls("traf", void 0, [AM(ss), fM(ss), RM(ss)]),
      AM = ss => {
        (0, gs.J)(ss.currentChunk);
        let Ms = 0;
        Ms |= 8, Ms |= 16, Ms |= 32, Ms |= 131072;
        const qs = ss.currentChunk.samples[1] ?? ss.currentChunk.samples[0],
          Ps = {
            duration: qs.timescaleUnitsToNextSample,
            size: qs.size,
            flags: TM(qs)
          };
        return As("tfhd", 0, 131128, [Ss(ss.track.id), Ss(Ps.duration), Ss(Ps.size), Ss(Ps.flags)])
      },
      fM = ss => ((0, gs.J)(ss.currentChunk), As("tfdt", 1, 0, [Hs(Bq(ss.currentChunk.startTimestamp, ss.timescale))])),
      RM = ss => {
        (0, gs.J)(ss.currentChunk);
        const Ms = ss.currentChunk.samples.map((ss => ss.timescaleUnitsToNextSample)),
          qs = ss.currentChunk.samples.map((ss => ss.size)),
          Ps = ss.currentChunk.samples.map(TM),
          as = ss.currentChunk.samples.map((Ms => Bq(Ms.timestamp - Ms.decodeTimestamp, ss.timescale))),
          Ys = new Set(Ms),
          bs = new Set(qs),
          vs = new Set(Ps),
          Fs = new Set(as),
          zs = 2 === vs.size && Ps[0] !== Ps[1],
          Xs = Ys.size > 1,
          ds = bs.size > 1,
          os = !zs && vs.size > 1,
          Bs = Fs.size > 1 || [...Fs].some((ss => 0 !== ss));
        let Os = 0;
        return Os |= 1, Os |= 4 * +zs, Os |= 256 * +Xs, Os |= 512 * +ds, Os |= 1024 * +os, Os |= 2048 * +Bs, As("trun", 1, Os, [Ss(ss.currentChunk.samples.length), Ss(ss.currentChunk.offset - ss.currentChunk.moofOffset || 0), zs ? Ss(Ps[0]) : [], ss.currentChunk.samples.map(((ss, Ys) => [Xs ? Ss(Ms[Ys]) : [], ds ? Ss(qs[Ys]) : [], os ? Ss(Ps[Ys]) : [], Bs ? ps(as[Ys]) : []]))])
      },
      yM = ss => As("tfra", 1, 0, [Ss(ss.track.id), Ss(63), Ss(ss.finalizedChunks.length), ss.finalizedChunks.map((Ms => [Hs(Bq(Ms.samples[0].timestamp, ss.timescale)), Hs(Ms.moofOffset), Ss(Ms.trafIndex + 1), Ss(1), Ss(1)]))]),
      CM = () => As("mfro", 0, 0, [Ss(0)]),
      eM = () => ls("vtte"),
      hM = (ss, Ms, qs, Ps, as) => ls("vttc", void 0, [null !== as ? ls("vsid", [ps(as)]) : null, null !== qs ? ls("iden", [...gs.kd.encode(qs)]) : null, null !== Ms ? ls("ctim", [...gs.kd.encode((0, Ds.d)(Ms))]) : null, null !== Ps ? ls("sttg", [...gs.kd.encode(Ps)]) : null, ls("payl", [...gs.kd.encode(ss)])]),
      NM = ss => ls("vtta", [...gs.kd.encode(ss)]),
      uM = ss => {
        const Ms = [],
          qs = ss.format._options.metadataFormat ?? "auto",
          Ps = ss.output._metadataTags;
        if ("mdir" === qs || "auto" === qs && !ss.isQuickTime) {
          const ss = mM(Ps);
          ss && Ms.push(ss)
        } else if ("mdta" === qs) {
          const ss = sq(Ps);
          ss && Ms.push(ss)
        } else("udta" === qs || "auto" === qs && ss.isQuickTime) && VM(Ms, ss.output._metadataTags);
        return 0 === Ms.length ? null : ls("udta", void 0, Ms)
      },
      VM = (ss, Ms) => {
        for (const {
            key: qs,
            value: Ps
          }
          of(0, gs.gc)(Ms)) switch (qs) {
          case "title":
            ss.push(wM("\xa9nam", Ps));
            break;
          case "description":
            ss.push(wM("\xa9des", Ps));
            break;
          case "artist":
            ss.push(wM("\xa9ART", Ps));
            break;
          case "album":
            ss.push(wM("\xa9alb", Ps));
            break;
          case "albumArtist":
            ss.push(wM("albr", Ps));
            break;
          case "genre":
            ss.push(wM("\xa9gen", Ps));
            break;
          case "date":
            ss.push(wM("\xa9day", Ps.toISOString().slice(0, 10)));
            break;
          case "comment":
            ss.push(wM("\xa9cmt", Ps));
            break;
          case "lyrics":
            ss.push(wM("\xa9lyr", Ps));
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
            (0, gs.G)(qs)
        }
        if (Ms.raw)
          for (const qs in Ms.raw) {
            const Ps = Ms.raw[qs];
            null == Ps || 4 !== qs.length || ss.some((ss => ss.type === qs)) || ("string" === typeof Ps ? ss.push(wM(qs, Ps)) : Ps instanceof Uint8Array && ss.push(ls(qs, Array.from(Ps))))
          }
      },
      wM = (ss, Ms) => {
        const qs = gs.kd.encode(Ms);
        return ls(ss, [Ws(qs.length), Ws(vq("und")), Array.from(qs)])
      },
      rM = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      jM = (ss, Ms) => {
        const qs = [];
        for (const {
            key: Ps,
            value: as
          }
          of(0, gs.gc)(ss)) switch (Ps) {
          case "title":
            qs.push({
              key: Ms ? "title" : "\xa9nam",
              value: Mq(as)
            });
            break;
          case "description":
            qs.push({
              key: Ms ? "description" : "\xa9des",
              value: Mq(as)
            });
            break;
          case "artist":
            qs.push({
              key: Ms ? "artist" : "\xa9ART",
              value: Mq(as)
            });
            break;
          case "album":
            qs.push({
              key: Ms ? "album" : "\xa9alb",
              value: Mq(as)
            });
            break;
          case "albumArtist":
            qs.push({
              key: Ms ? "album_artist" : "aART",
              value: Mq(as)
            });
            break;
          case "comment":
            qs.push({
              key: Ms ? "comment" : "\xa9cmt",
              value: Mq(as)
            });
            break;
          case "genre":
            qs.push({
              key: Ms ? "genre" : "\xa9gen",
              value: Mq(as)
            });
            break;
          case "beatsPerMinute":
            Ms || qs.push({
              key: "tmpo",
              value: ls("data", [Ss(21), Ss(0), Ws(as)])
            });
            break;
          case "lyrics":
            qs.push({
              key: Ms ? "lyrics" : "\xa9lyr",
              value: Mq(as)
            });
            break;
          case "date":
            qs.push({
              key: Ms ? "date" : "\xa9day",
              value: Mq(as.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const ss of as) "coverFront" === ss.kind && qs.push({
              key: "covr",
              value: ls("data", [Ss(rM[ss.mimeType] ?? 0), Ss(0), Array.from(ss.data)])
            });
            break;
          case "trackNumber":
            if (Ms) {
              const Ms = void 0 !== ss.tracksTotal ? `${as}/${ss.tracksTotal}` : as.toString();
              qs.push({
                key: "track",
                value: Mq(Ms)
              })
            } else qs.push({
              key: "trkn",
              value: ls("data", [Ss(0), Ss(0), Ws(0), Ws(as), Ws(ss.tracksTotal ?? 0), Ws(0)])
            });
            break;
          case "discNumber":
            Ms || qs.push({
              key: "disc",
              value: ls("data", [Ss(0), Ss(0), Ws(0), Ws(as), Ws(ss.discsTotal ?? 0), Ws(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, gs.G)(Ps)
        }
        if (ss.raw)
          for (const Ps in ss.raw) {
            const as = ss.raw[Ps];
            null == as || !Ms && 4 !== Ps.length || qs.some((ss => ss.key === Ps)) || ("string" === typeof as ? qs.push({
              key: Ps,
              value: Mq(as)
            }) : as instanceof Uint8Array ? qs.push({
              key: Ps,
              value: ls("data", [Ss(0), Ss(0), Array.from(as)])
            }) : as instanceof os.g && qs.push({
              key: Ps,
              value: ls("data", [Ss(rM[as.mimeType] ?? 0), Ss(0), Array.from(as.data)])
            }))
          }
        return qs
      },
      mM = ss => {
        const Ms = jM(ss, !1);
        return 0 === Ms.length ? null : As("meta", 0, 0, void 0, [sM(!1, "mdir", "", "appl"), ls("ilst", void 0, Ms.map((ss => ls(ss.key, void 0, [ss.value]))))])
      },
      sq = ss => {
        const Ms = jM(ss, !0);
        return 0 === Ms.length ? null : ls("meta", void 0, [sM(!1, "mdta", ""), As("keys", 0, 0, [Ss(Ms.length)], Ms.map((ss => ls("mdta", [...gs.kd.encode(ss.key)])))), ls("ilst", void 0, Ms.map(((ss, Ms) => {
          const qs = String.fromCharCode(...Ss(Ms + 1));
          return ls(qs, void 0, [ss.value])
        })))])
      },
      Mq = ss => ls("data", [Ss(1), Ss(0), ...gs.kd.encode(ss)]),
      qq = (ss, Ms) => {
        switch (ss) {
          case "avc":
            return Ms.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return Ms
        }
      },
      Pq = {
        avc: ss => ss.info.decoderConfig && ls("avcC", [...(0, gs.pd)(ss.info.decoderConfig.description)]),
        hevc: ss => ss.info.decoderConfig && ls("hvcC", [...(0, gs.pd)(ss.info.decoderConfig.description)]),
        vp8: dM,
        vp9: dM,
        av1: ss => ls("av1C", (0, as.I)(ss.info.decoderConfig.codec)),
        prores: null
      },
      aq = (ss, Ms, qs) => {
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
            return Ms
        }
        if (qs) switch (ss) {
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
      Yq = (ss, Ms) => {
        switch (ss) {
          case "aac":
          case "mp3":
          case "vorbis":
            return BM;
          case "opus":
            return DM;
          case "flac":
            return tM;
          case "ac3":
            return ZM;
          case "eac3":
            return UM;
          case "dts":
            return QM
        }
        if (Ms) switch (ss) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return OM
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
            return GM
        }
        return null
      },
      bq = {
        webvtt: "wvtt"
      },
      gq = {
        webvtt: ss => ls("vttC", [...gs.kd.encode(ss.info.config.description)])
      },
      vq = ss => {
        (0, gs.J)(3 === ss.length);
        let Ms = 0;
        for (let qs = 0; qs < 3; qs++) Ms <<= 5, Ms += ss.charCodeAt(qs) - 96;
        return Ms
      };
    var Fq = qs(43125),
      zq = qs(43134);
    const Xq = ss => {
        const Ms = ss.filePos,
          qs = zs(ss, 9),
          Ps = new is.d(qs);
        if (4095 !== Ps.readBits(12)) return null;
        Ps.skipBits(1);
        if (0 !== Ps.readBits(2)) return null;
        const as = Ps.readBits(1),
          Ys = Ps.readBits(2) + 1,
          bs = Ps.readBits(4);
        if (15 === bs) return null;
        Ps.skipBits(1);
        const gs = Ps.readBits(3);
        if (0 === gs) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        Ps.skipBits(1), Ps.skipBits(1), Ps.skipBits(1), Ps.skipBits(1);
        const vs = Ps.readBits(13);
        Ps.skipBits(11);
        const Fs = Ps.readBits(2) + 1;
        if (1 !== Fs) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let Xs = null;
        return 1 === as ? ss.filePos -= 2 : Xs = Ps.readBits(16), {
          objectType: Ys,
          samplingFrequencyIndex: bs,
          channelConfiguration: gs,
          frameLength: vs,
          numberOfAacFrames: Fs,
          crcCheck: Xs,
          startPos: Ms
        }
      },
      dq = 57600,
      oq = ss => {
        const Ms = {},
          qs = ss.track;
        return void 0 !== qs.metadata.name && (Ms.name = qs.metadata.name), Ms
      },
      Bq = function(ss, Ms) {
        const qs = ss * Ms;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(qs) : qs
      },
      Oq = ss => {
        if (0 === ss.samples.length) return 0;
        let Ms = 1 / 0,
          qs = -1 / 0;
        for (let Ps = 0; Ps < ss.samples.length; Ps++) {
          const as = ss.samples[Ps];
          as.timestamp < Ms && (Ms = as.timestamp), as.timestamp + as.duration > qs && (qs = as.timestamp + as.duration)
        }
        return Ms === 1 / 0 ? 0 : qs - Ms
      };
    class Jq extends Bs {
      constructor(ss, Ms) {
        super(ss), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new zq.c, this.auxWriter = new Fq.b(this.auxTarget, !1), this.auxBoxWriter = new Gs(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, gs.Fc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = Ms, this.formatOptions = {
          ...Ms._options
        }, this.isQuickTime = Ms instanceof Aq, this.isCmaf = Ms instanceof lq, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (Ms instanceof lq ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const ss = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((ss => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : ss instanceof zq.c)), this.boxWriter = new Gs(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof zq.c && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const ss = await this.output._getInitTarget(),
            Ms = new Fq.b(ss, !0);
          Ms.start(), this.initWriter = Ms, this.initBoxWriter = new Gs(Ms)
        }
        const Ms = this.output.tracks.some((ss => ss.isVideoTrack() && "avc" === ss.source._codec));
        {
          const ss = this.initBoxWriter ?? this.boxWriter;
          if ((0, gs.J)(ss), this.formatOptions.onFtyp && ss.writer.startTrackingWrites(), ss.writeBox((ss => {
              const Ms = 512;
              return ss.isQuickTime ? ls("ftyp", [Ls("qt  "), Ss(Ms), Ls("qt  ")]) : ss.fragmented ? ss.cmaf ? ls("ftyp", [Ls("iso5"), Ss(Ms), Ls("iso5"), Ls("iso6"), Ls("mp41"), Ls("cmfc"), Ls("dash")]) : ls("ftyp", [Ls("iso5"), Ss(Ms), Ls("iso5"), Ls("iso6"), Ls("mp41")]) : ls("ftyp", [Ls("isom"), Ss(Ms), Ls("isom"), ss.holdsAvc ? Ls("avc1") : [], Ls("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: Ms,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: Ms,
              start: qs
            } = ss.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(Ms, qs)
          }
          this.ftypSize = ss.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const qs of this.output.tracks)
            if (void 0 === qs.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, gs.J)(this.writer), (0, gs.J)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = ys(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const qs of this.output.tracks) qs.isVideoTrack() && qs.metadata.decoderConfig ? this.getVideoTrackData(qs, qs.metadata.primingPacket ?? null, {
          decoderConfig: qs.metadata.decoderConfig
        }) : qs.isAudioTrack() && qs.metadata.decoderConfig && this.getAudioTrackData(qs, qs.metadata.primingPacket ?? null, {
          decoderConfig: qs.metadata.decoderConfig
        });
        ss()
      }
      allTracksAreKnown() {
        for (const ss of this.output.tracks)
          if (!ss.source._closed && !this.trackDatas.some((Ms => Ms.track === ss))) return !1;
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
          let Ms = (ss.hasVideo ? "video/" : ss.hasAudio ? "audio/" : "application/") + (ss.isQuickTime ? "quicktime" : "mp4");
          ss.codecStrings.length > 0 && (Ms += `; codecs="${[...new Set(ss.codecStrings)].join(", ")}"`);
          return Ms
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((ss => "video" === ss.type)),
          hasAudio: this.trackDatas.some((ss => "audio" === ss.type)),
          codecStrings: ss
        })
      }
      getVideoTrackData(ss, Ms, qs) {
        const Ps = this.trackDatas.find((Ms => Ms.track === ss));
        if (Ps) return Ps;
        (0, as._)(qs, ss.source._codec), (0, gs.J)(qs), (0, gs.J)(qs.decoderConfig);
        const Ys = {
          ...qs.decoderConfig
        };
        (0, gs.J)(void 0 !== Ys.codedWidth), (0, gs.J)(void 0 !== Ys.codedHeight);
        let bs = !1;
        if ("avc" !== ss.source._codec || Ys.description) {
          if ("hevc" === ss.source._codec && !Ys.description) {
            if (!Ms) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const ss = (0, Os.Q)(Ms.data);
            if (!ss) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Ys.description = (0, Os.yb)(ss), bs = !0
          }
        } else {
          if (!Ms) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const ss = (0, Os.L)(Ms.data);
          if (!ss) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Ys.description = (0, Os.ub)(ss), bs = !0
        }
        const vs = (0, gs.pb)(1 / (ss.metadata.frameRate ?? dq), 1e6).den,
          Fs = Ys.displayAspectWidth,
          zs = Ys.displayAspectHeight,
          Xs = void 0 === Fs || void 0 === zs ? {
            num: 1,
            den: 1
          } : (0, gs.ed)({
            num: Fs * Ys.codedHeight,
            den: zs * Ys.codedWidth
          }),
          ds = "ap4h" === Ys.codec || "ap4x" === Ys.codec,
          os = {
            muxer: this,
            track: ss,
            type: "video",
            info: {
              width: Ys.codedWidth,
              height: Ys.codedHeight,
              pixelAspectRatio: Xs,
              decoderConfig: Ys,
              requiresAnnexBTransformation: bs,
              hasAlphaChannel: ds
            },
            timescale: vs,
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
        return this.trackDatas.push(os), this.trackDatas.sort(((ss, Ms) => ss.track.id - Ms.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), os
      }
      getAudioTrackData(ss, Ms, qs) {
        const Ys = this.trackDatas.find((Ms => Ms.track === ss));
        if (Ys) return Ys;
        (0, as.U)(qs, ss.source._codec), (0, gs.J)(qs), (0, gs.J)(qs.decoderConfig);
        const bs = {
          ...qs.decoderConfig
        };
        let Fs = !1;
        if ("aac" === ss.source._codec && !bs.description) {
          if (!Ms) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ss = Xq(vs.tempFromBytes(Ms.data));
          if (!ss) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const qs = Ps.g[ss.samplingFrequencyIndex],
            as = Ps.d[ss.channelConfiguration];
          if (void 0 === qs || void 0 === as) throw new Error("Invalid ADTS frame header.");
          bs.description = (0, Ps.h)({
            objectType: ss.objectType,
            outputSampleRate: qs,
            outputNumberOfChannels: as
          }), Fs = !0
        }
        if (!Ms) {
          if ("ac3" === ss.source._codec || "eac3" === ss.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === ss.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const zs = {
          muxer: this,
          track: ss,
          type: "audio",
          info: {
            numberOfChannels: qs.decoderConfig.numberOfChannels,
            sampleRate: qs.decoderConfig.sampleRate,
            decoderConfig: bs,
            requiresPcmTransformation: !this.isFragmented && as.m.includes(ss.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: Fs,
            primingPacket: Ms
          },
          timescale: bs.sampleRate,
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
        return this.trackDatas.push(zs), this.trackDatas.sort(((ss, Ms) => ss.track.id - Ms.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), zs
      }
      getSubtitleTrackData(ss, Ms) {
        const qs = this.trackDatas.find((Ms => Ms.track === ss));
        if (qs) return qs;
        (0, as.W)(Ms), (0, gs.J)(Ms), (0, gs.J)(Ms.config);
        const Ps = {
          muxer: this,
          track: ss,
          type: "subtitle",
          info: {
            config: Ms.config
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
        return this.trackDatas.push(Ps), this.trackDatas.sort(((ss, Ms) => ss.track.id - Ms.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Ps
      }
      async addEncodedVideoPacket(ss, Ms, qs) {
        const Ps = await this.mutex.acquire();
        try {
          const Ps = this.getVideoTrackData(ss, Ms, qs);
          let as = Ms.data;
          if (Ps.info.requiresAnnexBTransformation) {
            const ss = [...(0, Os.bb)(as)].map((ss => as.subarray(ss.offset, ss.offset + ss.length)));
            if (0 === ss.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            as = (0, Os.y)(ss, 4)
          }
          this.validateTimestamp(Ps.track, Ms.timestamp, "key" === Ms.type);
          const Ys = this.createSampleForTrack(Ps, as, Ms.timestamp, Ms.duration, Ms.type);
          await this.registerSample(Ps, Ys)
        } finally {
          Ps()
        }
      }
      async addEncodedAudioPacket(ss, Ms, qs) {
        const Ps = await this.mutex.acquire();
        try {
          const Ps = this.getAudioTrackData(ss, Ms, qs);
          let Ys = Ms.data;
          if (Ps.info.requiresAdtsStripping) {
            const ss = Xq(vs.tempFromBytes(Ys));
            if (!ss) throw new Error("Expected ADTS frame, didn't get one.");
            const Ms = null === ss.crcCheck ? 7 : 9;
            Ys = Ys.subarray(Ms)
          }
          this.validateTimestamp(Ps.track, Ms.timestamp, "key" === Ms.type);
          let bs = Ms.timestamp,
            gs = Ms.duration;
          if (Ps.info.requiresPcmTransformation) {
            const ss = (0, as.T)(Ps.info.decoderConfig.codec).sampleSize * Ps.info.numberOfChannels;
            if (gs = Ys.byteLength / ss / Ps.info.sampleRate, null !== Ps.info.expectedNextPcmPacketTimestamp) {
              const ss = bs - Ps.info.expectedNextPcmPacketTimestamp;
              if (ss < .01) bs = Ps.info.expectedNextPcmPacketTimestamp;
              else {
                const Ms = await this.padWithSilence(Ps, Ps.info.expectedNextPcmPacketTimestamp, ss);
                bs = Ps.info.expectedNextPcmPacketTimestamp + Ms
              }
            }
            Ps.info.expectedNextPcmPacketTimestamp = bs + gs
          }
          const Fs = this.createSampleForTrack(Ps, Ys, bs, gs, Ms.type);
          await this.registerSample(Ps, Fs)
        } finally {
          Ps()
        }
      }
      async padWithSilence(ss, Ms, qs) {
        const Ps = Bq(qs, ss.timescale);
        if (qs = Ps / ss.timescale, Ps > 0) {
          const {
            sampleSize: Ys,
            silentValue: bs
          } = (0, as.T)(ss.info.decoderConfig.codec), gs = Ps * ss.info.numberOfChannels, vs = new Uint8Array(Ys * gs).fill(bs), Fs = this.createSampleForTrack(ss, new Uint8Array(vs.buffer), Ms, qs, "key");
          await this.registerSample(ss, Fs)
        }
        return qs
      }
      async addSubtitleCue(ss, Ms, qs) {
        const Ps = await this.mutex.acquire();
        try {
          const Ps = this.getSubtitleTrackData(ss, qs);
          this.validateTimestamp(Ps.track, Ms.timestamp, !0), "webvtt" === ss.source._codec && (Ps.cueQueue.push(Ms), await this.processWebVTTCues(Ps, Ms.timestamp))
        } finally {
          Ps()
        }
      }
      async processWebVTTCues(ss, Ms) {
        for (; ss.cueQueue.length > 0;) {
          ss.lastCueEndTimestamp ??= Math.min(0, ss.cueQueue[0].timestamp);
          const qs = new Set([]);
          for (const Fs of ss.cueQueue)(0, gs.J)(Fs.timestamp <= Ms), (0, gs.J)(ss.lastCueEndTimestamp <= Fs.timestamp + Fs.duration), qs.add(Math.max(Fs.timestamp, ss.lastCueEndTimestamp)), qs.add(Fs.timestamp + Fs.duration);
          const Ps = [...qs].sort(((ss, Ms) => ss - Ms)),
            as = Ps[0],
            Ys = Ps[1] ?? as;
          if (Ms < Ys) break;
          if (ss.lastCueEndTimestamp < as) {
            this.auxWriter.seek(0);
            const Ms = eM();
            this.auxBoxWriter.writeBox(Ms);
            const qs = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              Ps = this.createSampleForTrack(ss, qs, ss.lastCueEndTimestamp, as - ss.lastCueEndTimestamp, "key");
            await this.registerSample(ss, Ps), ss.lastCueEndTimestamp = as
          }
          this.auxWriter.seek(0);
          for (let Ms = 0; Ms < ss.cueQueue.length; Ms++) {
            const qs = ss.cueQueue[Ms];
            if (qs.timestamp >= Ys) break;
            Ds.h.lastIndex = 0;
            const Ps = Ds.h.test(qs.text),
              bs = qs.timestamp + qs.duration;
            let gs = ss.cueToSourceId.get(qs);
            if (void 0 === gs && Ys < bs && (gs = ss.nextSourceId++, ss.cueToSourceId.set(qs, gs)), qs.notes) {
              const ss = NM(qs.notes);
              this.auxBoxWriter.writeBox(ss)
            }
            const vs = hM(qs.text, Ps ? as : null, qs.identifier ?? null, qs.settings ?? null, gs ?? null);
            this.auxBoxWriter.writeBox(vs), bs === Ys && ss.cueQueue.splice(Ms--, 1)
          }
          const bs = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            vs = this.createSampleForTrack(ss, bs, as, Ys - as, "key");
          await this.registerSample(ss, vs), ss.lastCueEndTimestamp = Ys
        }
      }
      createSampleForTrack(ss, Ms, qs, Ps, as) {
        return {
          timestamp: qs,
          decodeTimestamp: qs,
          duration: Ps,
          data: Ms,
          size: Ms.byteLength,
          type: as,
          timescaleUnitsToNextSample: Bq(Ps, ss.timescale)
        }
      }
      processTimestamps(ss, Ms) {
        if (0 === ss.timestampProcessingQueue.length) return;
        if ("audio" === ss.type && ss.info.requiresPcmTransformation) {
          (0, gs.J)(!this.isFragmented), ss.startTimestampOffset ??= ss.timestampProcessingQueue[0].timestamp;
          let Ms = 0;
          for (let qs = 0; qs < ss.timestampProcessingQueue.length; qs++) {
            const Ps = ss.timestampProcessingQueue[qs];
            Ms += Bq(Ps.duration, ss.timescale)
          }
          if (0 === ss.timeToSampleTable.length) ss.timeToSampleTable.push({
            sampleCount: Ms,
            sampleDelta: 1
          });
          else {
            (0, gs.jc)(ss.timeToSampleTable).sampleCount += Ms
          }
          return void(ss.timestampProcessingQueue.length = 0)
        }
        const qs = ss.timestampProcessingQueue.map((ss => ss.timestamp)).sort(((ss, Ms) => ss - Ms));
        this.isFragmented ? ss.startTimestampOffset ??= Math.min(qs[0], 0) : ss.startTimestampOffset ??= qs[0];
        for (let Ps = 0; Ps < ss.timestampProcessingQueue.length; Ps++) {
          const Ms = ss.timestampProcessingQueue[Ps];
          Ms.decodeTimestamp = qs[Ps];
          const as = Bq(Ms.timestamp - Ms.decodeTimestamp, ss.timescale),
            Ys = Bq(Ms.duration, ss.timescale);
          if (null !== ss.lastTimescaleUnits) {
            (0, gs.J)(ss.lastSample);
            const qs = Bq(Ms.decodeTimestamp, ss.timescale, !1),
              Ps = Math.round(qs - ss.lastTimescaleUnits);
            if ((0, gs.J)(Ps >= 0), ss.lastTimescaleUnits += Ps, ss.lastSample.timescaleUnitsToNextSample = Ps, !this.isFragmented) {
              let Ms = (0, gs.jc)(ss.timeToSampleTable);
              if ((0, gs.J)(Ms), 1 === Ms.sampleCount) {
                Ms.sampleDelta = Ps;
                const qs = ss.timeToSampleTable[ss.timeToSampleTable.length - 2];
                qs && qs.sampleDelta === Ps && (qs.sampleCount++, ss.timeToSampleTable.pop(), Ms = qs)
              } else Ms.sampleDelta !== Ps && (Ms.sampleCount--, ss.timeToSampleTable.push(Ms = {
                sampleCount: 1,
                sampleDelta: Ps
              }));
              Ms.sampleDelta === Ys ? Ms.sampleCount++ : ss.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Ys
              });
              const qs = (0, gs.jc)(ss.compositionTimeOffsetTable);
              (0, gs.J)(qs), qs.sampleCompositionTimeOffset === as ? qs.sampleCount++ : ss.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: as
              })
            }
          } else ss.lastTimescaleUnits = Bq(Ms.decodeTimestamp, ss.timescale, !1), this.isFragmented || (ss.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Ys
          }), ss.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: as
          }));
          ss.lastSample = Ms
        }
        if (ss.timestampProcessingQueue.length = 0, (0, gs.J)(ss.lastSample), (0, gs.J)(null !== ss.lastTimescaleUnits), void 0 !== Ms && 0 === ss.lastSample.timescaleUnitsToNextSample) {
          (0, gs.J)("key" === Ms.type);
          const qs = Bq(Ms.timestamp, ss.timescale, !1),
            Ps = Math.round(qs - ss.lastTimescaleUnits);
          ss.lastSample.timescaleUnitsToNextSample = Ps
        }
      }
      async registerSample(ss, Ms) {
        "key" === Ms.type && this.processTimestamps(ss, Ms), ss.timestampProcessingQueue.push(Ms), this.isFragmented ? (ss.sampleQueue.push(Ms), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(ss, Ms) : await this.addSampleToTrack(ss, Ms)
      }
      async addSampleToTrack(ss, Ms) {
        if (!this.isFragmented && (ss.samples.push(Ms), "reserve" === this.fastStart)) {
          const Ms = ss.track.metadata.maximumPacketCount;
          if ((0, gs.J)(void 0 !== Ms), ss.samples.length > Ms) throw new Error(`Track #${ss.track.id} has already reached the maximum packet count (${Ms}). Either add less packets or increase the maximum packet count.`)
        }
        let qs = !1;
        if (ss.currentChunk) {
          ss.currentChunk.startTimestamp = Math.min(ss.currentChunk.startTimestamp, Ms.timestamp);
          const Ps = Ms.timestamp - ss.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const as = this.trackDatas.every((qs => {
              if (ss === qs) return "key" === Ms.type;
              const Ps = qs.sampleQueue[0];
              return Ps ? "key" === Ps.type : qs.closed
            }));
            Ps >= this.minimumFragmentDuration && as && Ms.timestamp > this.maxWrittenTimestamp && (qs = !0, await this.finalizeFragment())
          } else qs = Ps >= .5
        } else qs = !0;
        qs && (ss.currentChunk && await this.finalizeCurrentChunk(ss), ss.currentChunk = {
          startTimestamp: Ms.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, gs.J)(ss.currentChunk), ss.currentChunk.samples.push(Ms), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, Ms.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, Ms.timestamp + Ms.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, Ms.timestamp))
      }
      async finalizeCurrentChunk(ss) {
        if ((0, gs.J)(!this.isFragmented), (0, gs.J)(this.writer), !ss.currentChunk) return;
        ss.finalizedChunks.push(ss.currentChunk), this.finalizedChunks.push(ss.currentChunk);
        let Ms = ss.currentChunk.samples.length;
        if ("audio" === ss.type && ss.info.requiresPcmTransformation && (Ms = ss.currentChunk.samples.reduce(((Ms, qs) => Ms + Bq(qs.duration, ss.timescale)), 0)), 0 !== ss.compactlyCodedChunkTable.length && (0, gs.jc)(ss.compactlyCodedChunkTable).samplesPerChunk === Ms || ss.compactlyCodedChunkTable.push({
            firstChunk: ss.finalizedChunks.length,
            samplesPerChunk: Ms
          }), "in-memory" !== this.fastStart) {
          ss.currentChunk.offset = this.writer.getPos();
          for (const Ms of ss.currentChunk.samples)(0, gs.J)(Ms.data), this.writer.write(Ms.data), Ms.data = null;
          await this.writer.flush()
        } else ss.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, gs.J)(this.isFragmented), ss || this.allTracksAreKnown()) ss: for (;;) {
          let Ms = null,
            qs = 1 / 0;
          for (const as of this.trackDatas) {
            if (!ss && 0 === as.sampleQueue.length && !as.closed) break ss;
            as.sampleQueue.length > 0 && as.sampleQueue[0].timestamp < qs && (Ms = as, qs = as.sampleQueue[0].timestamp)
          }
          if (!Ms) break;
          const Ps = Ms.sampleQueue.shift();
          await this.addSampleToTrack(Ms, Ps)
        }
      }
      async finalizeFragment() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, gs.J)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const ss = this.initBoxWriter ?? this.boxWriter;
          (0, gs.J)(ss), this.formatOptions.onMoov && ss.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const Ms = Cs(this);
          if (ss.writeBox(Ms), this.formatOptions.onMoov) {
            const {
              data: Ms,
              start: qs
            } = ss.writer.stopTrackingWrites();
            this.formatOptions.onMoov(Ms, qs)
          }
          if (this.isCmaf) {
            (0, gs.J)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new Gs(this.writer);
            const ss = this.boxWriter.measureBox(fs()),
              Ms = this.boxWriter.measureBox(Rs(this, 0));
            this.segmentHeaderSize = ss + Ms, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, gs.J)(this.writer), (0, gs.J)(this.boxWriter);
        const Ms = this.trackDatas.filter((ss => ss.currentChunk));
        if (0 === Ms.length) return void(ss && await this.writer.flush());
        const qs = this.nextFragmentNumber++,
          Ps = xM(qs, Ms),
          as = this.writer.getPos(),
          Ys = as + this.boxWriter.measureBox(Ps);
        let bs = Ys + 8,
          vs = 1 / 0;
        for (let os = 0; os < Ms.length; os++) {
          const ss = Ms[os];
          (0, gs.J)(ss.currentChunk), (0, gs.J)(null !== ss.startTimestampOffset), ss.currentChunk.offset = bs, ss.currentChunk.moofOffset = as, ss.currentChunk.trafIndex = os, ss.currentChunk.startTimestamp -= ss.startTimestampOffset;
          for (const Ms of ss.currentChunk.samples) bs += Ms.size, Ms.timestamp -= ss.startTimestampOffset, Ms.decodeTimestamp -= ss.startTimestampOffset;
          vs = Math.min(vs, ss.currentChunk.startTimestamp)
        }
        const Fs = bs - Ys,
          zs = Fs >= 2 ** 32;
        if (zs)
          for (const gs of Ms) gs.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const Xs = xM(qs, Ms);
        if (this.boxWriter.writeBox(Xs), this.formatOptions.onMoof) {
          const {
            data: ss,
            start: Ms
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(ss, Ms, vs)
        }(0, gs.J)(this.writer.getPos() === Ys), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const ds = ys(zs);
        ds.size = Fs, this.boxWriter.writeBox(ds), this.writer.seek(Ys + (zs ? 16 : 8));
        for (const gs of Ms)
          for (const ss of gs.currentChunk.samples) this.writer.write(ss.data), ss.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: ss,
            start: Ms
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(ss, Ms)
        }
        for (const gs of Ms) gs.finalizedChunks.push(gs.currentChunk), this.finalizedChunks.push(gs.currentChunk), gs.currentChunk = null;
        ss && await this.writer.flush()
      }
      async registerSampleFastStartReserve(ss, Ms) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(ss, Ms)) : ss.sampleQueue.push(Ms)
      }
      async createFastStartReserveMdat() {
        (0, gs.J)(this.writer), (0, gs.J)(this.boxWriter), this.ensureOneEnabledTrack();
        const ss = Cs(this),
          Ms = this.boxWriter.measureBox(ss) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, gs.J)(null !== this.ftypSize), this.writer.seek(this.ftypSize + Ms), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = ys(!0), this.boxWriter.writeBox(this.mdat);
        for (const qs of this.trackDatas) {
          for (const ss of qs.sampleQueue) await this.addSampleToTrack(qs, ss);
          qs.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, gs.J)("reserve" === this.fastStart);
        let ss = 0;
        for (const Ms of this.trackDatas) {
          const qs = Ms.track.metadata.maximumPacketCount;
          (0, gs.J)(void 0 !== qs), ss += 8 * Math.ceil(2 / 3 * qs), ss += 4 * qs, ss += 8 * Math.ceil(2 / 3 * qs), ss += 12 * Math.ceil(2 / 3 * qs), ss += 4 * qs, ss += 8 * qs
        }
        return ss
      }
      async onTrackClose(ss) {
        const Ms = await this.mutex.acquire(),
          qs = this.trackDatas.find((Ms => Ms.track === ss));
        qs && (qs.closed = !0, "subtitle" === qs.type && "webvtt" === ss.source._codec && await this.processWebVTTCues(qs, 1 / 0), this.processTimestamps(qs)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), Ms()
      }
      ensureOneEnabledTrack() {
        for (const ss of ["video", "audio", "subtitle"]) {
          const Ms = this.trackDatas.filter((Ms => Ms.type === ss));
          if (0 === Ms.length) continue;
          if (!Ms.some((ss => !1 !== ss.track.metadata.disposition?.default))) {
            const ss = Ms[0];
            ss.track.metadata.disposition = {
              ...ss.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, gs.J)(this.isFragmented);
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
        for (const qs of this.trackDatas) qs.closed = !0, "subtitle" === qs.type && "webvtt" === qs.track.source._codec && await this.processWebVTTCues(qs, 1 / 0), this.processTimestamps(qs);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const qs of this.trackDatas) {
            await this.finalizeCurrentChunk(qs);
            const ss = Oq(qs);
            if (ss > 0) {
              let Ms = 0;
              for (const ss of qs.samples) Ms += ss.size;
              qs.avgBitrate = Math.round(8 * Ms / ss)
            } else qs.avgBitrate = 0;
            let Ms = 0,
              Ps = 0,
              as = 0;
            for (let Ys = 0; Ys < qs.samples.length; Ys++) {
              const ss = qs.samples[Ys];
              for (Ps += ss.size; ss.decodeTimestamp - qs.samples[Ms].decodeTimestamp >= 1;) Ps -= qs.samples[Ms].size, Ms++;
              as = Math.max(as, Ps)
            }
            if (qs.maxBitrate = 8 * as, null !== qs.startTimestampOffset)
              for (let Ys = 0; Ys < qs.samples.length; Ys++) {
                const ss = qs.samples[Ys];
                ss.timestamp -= qs.startTimestampOffset, ss.decodeTimestamp -= qs.startTimestampOffset
              }
          }
        if ((0, gs.J)(this.writer), (0, gs.J)(this.boxWriter), "in-memory" === this.fastStart) {
          let ss;
          this.mdat = ys(!1);
          for (let qs = 0; qs < 2; qs++) {
            const Ms = Cs(this),
              qs = this.boxWriter.measureBox(Ms);
            ss = this.boxWriter.measureBox(this.mdat);
            let Ps = this.writer.getPos() + qs + ss;
            for (const as of this.finalizedChunks) {
              as.offset = Ps;
              for (const {
                  data: Ms
                }
                of as.samples)(0, gs.J)(Ms), Ps += Ms.byteLength, ss += Ms.byteLength
            }
            if (Ps < 2 ** 32) break;
            ss >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const Ms = Cs(this);
          if (this.boxWriter.writeBox(Ms), this.formatOptions.onMoov) {
            const {
              data: ss,
              start: Ms
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ss, Ms)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = ss, this.boxWriter.writeBox(this.mdat);
          for (const qs of this.finalizedChunks)
            for (const ss of qs.samples)(0, gs.J)(ss.data), this.writer.write(ss.data), ss.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: ss,
              start: Ms
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ss, Ms)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const ss = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(fs()), this.boxWriter.writeBox(Rs(this, ss))
          } else {
            const ss = this.writer.getPos(),
              qs = (Ms = this.trackDatas, ls("mfra", void 0, [...Ms.map(yM), CM()]));
            this.boxWriter.writeBox(qs);
            const Ps = this.writer.getPos() - ss;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(Ps)
          }
        else {
          (0, gs.J)(this.mdat);
          const ss = this.boxWriter.offsets.get(this.mdat);
          (0, gs.J)(void 0 !== ss);
          const Ms = this.writer.getPos() - ss;
          if (this.mdat.size = Ms, this.mdat.largeSize = Ms >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: ss,
              start: Ms
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ss, Ms)
          }
          const qs = Cs(this);
          if ("reserve" === this.fastStart) {
            (0, gs.J)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(qs);
            const ss = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: ss
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(qs);
          if (this.formatOptions.onMoov) {
            const {
              data: ss,
              start: Ms
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ss, Ms)
          }
        }
        var Ms;
        ss()
      }
    }
    class iq {
      constructor(ss) {
        this.value = ss
      }
    }
    class Dq {
      constructor(ss) {
        this.value = ss
      }
    }
    class tq {
      constructor(ss) {
        this.value = ss
      }
    }
    class Gq {
      constructor(ss) {
        this.value = ss
      }
    }
    var Zq;
    ! function(ss) {
      ss[ss.EBML = 440786851] = "EBML", ss[ss.EBMLVersion = 17030] = "EBMLVersion", ss[ss.EBMLReadVersion = 17143] = "EBMLReadVersion", ss[ss.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", ss[ss.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", ss[ss.DocType = 17026] = "DocType", ss[ss.DocTypeVersion = 17031] = "DocTypeVersion", ss[ss.DocTypeReadVersion = 17029] = "DocTypeReadVersion", ss[ss.Void = 236] = "Void", ss[ss.Segment = 408125543] = "Segment", ss[ss.SeekHead = 290298740] = "SeekHead", ss[ss.Seek = 19899] = "Seek", ss[ss.SeekID = 21419] = "SeekID", ss[ss.SeekPosition = 21420] = "SeekPosition", ss[ss.Duration = 17545] = "Duration", ss[ss.Info = 357149030] = "Info", ss[ss.TimestampScale = 2807729] = "TimestampScale", ss[ss.MuxingApp = 19840] = "MuxingApp", ss[ss.WritingApp = 22337] = "WritingApp", ss[ss.Tracks = 374648427] = "Tracks", ss[ss.TrackEntry = 174] = "TrackEntry", ss[ss.TrackNumber = 215] = "TrackNumber", ss[ss.TrackUID = 29637] = "TrackUID", ss[ss.TrackType = 131] = "TrackType", ss[ss.FlagEnabled = 185] = "FlagEnabled", ss[ss.FlagDefault = 136] = "FlagDefault", ss[ss.FlagForced = 21930] = "FlagForced", ss[ss.FlagOriginal = 21934] = "FlagOriginal", ss[ss.FlagHearingImpaired = 21931] = "FlagHearingImpaired", ss[ss.FlagVisualImpaired = 21932] = "FlagVisualImpaired", ss[ss.FlagCommentary = 21935] = "FlagCommentary", ss[ss.FlagLacing = 156] = "FlagLacing", ss[ss.Name = 21358] = "Name", ss[ss.Language = 2274716] = "Language", ss[ss.LanguageBCP47 = 2274717] = "LanguageBCP47", ss[ss.CodecID = 134] = "CodecID", ss[ss.CodecPrivate = 25506] = "CodecPrivate", ss[ss.CodecDelay = 22186] = "CodecDelay", ss[ss.SeekPreRoll = 22203] = "SeekPreRoll", ss[ss.DefaultDuration = 2352003] = "DefaultDuration", ss[ss.Video = 224] = "Video", ss[ss.PixelWidth = 176] = "PixelWidth", ss[ss.PixelHeight = 186] = "PixelHeight", ss[ss.DisplayWidth = 21680] = "DisplayWidth", ss[ss.DisplayHeight = 21690] = "DisplayHeight", ss[ss.DisplayUnit = 21682] = "DisplayUnit", ss[ss.AlphaMode = 21440] = "AlphaMode", ss[ss.Audio = 225] = "Audio", ss[ss.SamplingFrequency = 181] = "SamplingFrequency", ss[ss.Channels = 159] = "Channels", ss[ss.BitDepth = 25188] = "BitDepth", ss[ss.SimpleBlock = 163] = "SimpleBlock", ss[ss.BlockGroup = 160] = "BlockGroup", ss[ss.Block = 161] = "Block", ss[ss.BlockAdditions = 30113] = "BlockAdditions", ss[ss.BlockMore = 166] = "BlockMore", ss[ss.BlockAdditional = 165] = "BlockAdditional", ss[ss.BlockAddID = 238] = "BlockAddID", ss[ss.BlockDuration = 155] = "BlockDuration", ss[ss.ReferenceBlock = 251] = "ReferenceBlock", ss[ss.Cluster = 524531317] = "Cluster", ss[ss.Timestamp = 231] = "Timestamp", ss[ss.Cues = 475249515] = "Cues", ss[ss.CuePoint = 187] = "CuePoint", ss[ss.CueTime = 179] = "CueTime", ss[ss.CueTrackPositions = 183] = "CueTrackPositions", ss[ss.CueTrack = 247] = "CueTrack", ss[ss.CueClusterPosition = 241] = "CueClusterPosition", ss[ss.Colour = 21936] = "Colour", ss[ss.MatrixCoefficients = 21937] = "MatrixCoefficients", ss[ss.TransferCharacteristics = 21946] = "TransferCharacteristics", ss[ss.Primaries = 21947] = "Primaries", ss[ss.Range = 21945] = "Range", ss[ss.Projection = 30320] = "Projection", ss[ss.ProjectionType = 30321] = "ProjectionType", ss[ss.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", ss[ss.ProjectionPosePitch = 30324] = "ProjectionPosePitch", ss[ss.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", ss[ss.Attachments = 423732329] = "Attachments", ss[ss.AttachedFile = 24999] = "AttachedFile", ss[ss.FileDescription = 18046] = "FileDescription", ss[ss.FileName = 18030] = "FileName", ss[ss.FileMediaType = 18016] = "FileMediaType", ss[ss.FileData = 18012] = "FileData", ss[ss.FileUID = 18094] = "FileUID", ss[ss.Chapters = 272869232] = "Chapters", ss[ss.Tags = 307544935] = "Tags", ss[ss.Tag = 29555] = "Tag", ss[ss.Targets = 25536] = "Targets", ss[ss.TargetTypeValue = 26826] = "TargetTypeValue", ss[ss.TargetType = 25546] = "TargetType", ss[ss.TagTrackUID = 25541] = "TagTrackUID", ss[ss.TagEditionUID = 25545] = "TagEditionUID", ss[ss.TagChapterUID = 25540] = "TagChapterUID", ss[ss.TagAttachmentUID = 25542] = "TagAttachmentUID", ss[ss.SimpleTag = 26568] = "SimpleTag", ss[ss.TagName = 17827] = "TagName", ss[ss.TagLanguage = 17530] = "TagLanguage", ss[ss.TagString = 17543] = "TagString", ss[ss.TagBinary = 17541] = "TagBinary", ss[ss.ContentEncodings = 28032] = "ContentEncodings", ss[ss.ContentEncoding = 25152] = "ContentEncoding", ss[ss.ContentEncodingOrder = 20529] = "ContentEncodingOrder", ss[ss.ContentEncodingScope = 20530] = "ContentEncodingScope", ss[ss.ContentCompression = 20532] = "ContentCompression", ss[ss.ContentCompAlgo = 16980] = "ContentCompAlgo", ss[ss.ContentCompSettings = 16981] = "ContentCompSettings", ss[ss.ContentEncryption = 20533] = "ContentEncryption"
    }(Zq || (Zq = {}));
    Zq.EBML, Zq.Segment, Zq.SeekHead, Zq.Info, Zq.Cluster, Zq.Tracks, Zq.Cues, Zq.Attachments, Zq.Chapters, Zq.Tags;
    const Uq = ss => ss < 256 ? 1 : ss < 65536 ? 2 : ss < 1 << 24 ? 3 : ss < 2 ** 32 ? 4 : ss < 2 ** 40 ? 5 : 6,
      Qq = ss => ss < 256n ? 1 : ss < 65536n ? 2 : ss < 1n << 24n ? 3 : ss < 1n << 32n ? 4 : ss < 1n << 40n ? 5 : ss < 1n << 48n ? 6 : ss < 1n << 56n ? 7 : 8,
      Wq = ss => ss >= -64 && ss < 64 ? 1 : ss >= -8192 && ss < 8192 ? 2 : ss >= -1048576 && ss < 1 << 20 ? 3 : ss >= -(1 << 27) && ss < 1 << 27 ? 4 : ss >= -(2 ** 34) && ss < 2 ** 34 ? 5 : 6;
    class Eq {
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
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uq(ss),
          qs = 0;
        switch (Ms) {
          case 6:
            this.helperView.setUint8(qs++, ss / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(qs++, ss / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(qs++, ss >> 24);
          case 3:
            this.helperView.setUint8(qs++, ss >> 16);
          case 2:
            this.helperView.setUint8(qs++, ss >> 8);
          case 1:
            this.helperView.setUint8(qs++, ss);
            break;
          default:
            throw new Error("Bad unsigned int size " + Ms)
        }
        this.writer.write(this.helper.subarray(0, qs))
      }
      writeUnsignedBigInt(ss) {
        let Ms = 0;
        for (let qs = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qq(ss)) - 1; qs >= 0; qs--) this.helperView.setUint8(Ms++, Number(ss >> BigInt(8 * qs) & 0xffn));
        this.writer.write(this.helper.subarray(0, Ms))
      }
      writeSignedInt(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wq(ss);
        ss < 0 && (ss += 2 ** (8 * Ms)), this.writeUnsignedInt(ss, Ms)
      }
      writeVarInt(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (ss => {
            if (ss < 127) return 1;
            if (ss < 16383) return 2;
            if (ss < 2097151) return 3;
            if (ss < 268435455) return 4;
            if (ss < 2 ** 35 - 1) return 5;
            if (ss < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + ss)
          })(ss),
          qs = 0;
        switch (Ms) {
          case 1:
            this.helperView.setUint8(qs++, 128 | ss);
            break;
          case 2:
            this.helperView.setUint8(qs++, 64 | ss >> 8), this.helperView.setUint8(qs++, ss);
            break;
          case 3:
            this.helperView.setUint8(qs++, 32 | ss >> 16), this.helperView.setUint8(qs++, ss >> 8), this.helperView.setUint8(qs++, ss);
            break;
          case 4:
            this.helperView.setUint8(qs++, 16 | ss >> 24), this.helperView.setUint8(qs++, ss >> 16), this.helperView.setUint8(qs++, ss >> 8), this.helperView.setUint8(qs++, ss);
            break;
          case 5:
            this.helperView.setUint8(qs++, 8 | ss / 2 ** 32 & 7), this.helperView.setUint8(qs++, ss >> 24), this.helperView.setUint8(qs++, ss >> 16), this.helperView.setUint8(qs++, ss >> 8), this.helperView.setUint8(qs++, ss);
            break;
          case 6:
            this.helperView.setUint8(qs++, 4 | ss / 2 ** 40 & 3), this.helperView.setUint8(qs++, ss / 2 ** 32 | 0), this.helperView.setUint8(qs++, ss >> 24), this.helperView.setUint8(qs++, ss >> 16), this.helperView.setUint8(qs++, ss >> 8), this.helperView.setUint8(qs++, ss);
            break;
          default:
            throw new Error("Bad EBML varint size " + Ms)
        }
        this.writer.write(this.helper.subarray(0, qs))
      }
      writeAsciiString(ss) {
        this.writer.write(new Uint8Array(ss.split("").map((ss => ss.charCodeAt(0)))))
      }
      writeEBML(ss) {
        if (null !== ss)
          if (ss instanceof Uint8Array) this.writer.write(ss);
          else if (Array.isArray(ss))
          for (const Ms of ss) this.writeEBML(Ms);
        else if (this.offsets.set(ss, this.writer.getPos()), this.writeUnsignedInt(ss.id), Array.isArray(ss.data)) {
          const Ms = this.writer.getPos(),
            qs = -1 === ss.size ? 1 : ss.size ?? 4; - 1 === ss.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + qs);
          const Ps = this.writer.getPos();
          if (this.dataOffsets.set(ss, Ps), this.writeEBML(ss.data), -1 !== ss.size) {
            const ss = this.writer.getPos() - Ps,
              as = this.writer.getPos();
            this.writer.seek(Ms), this.writeVarInt(ss, qs), this.writer.seek(as)
          }
        } else if ("number" === typeof ss.data) {
          const Ms = ss.size ?? Uq(ss.data);
          this.writeVarInt(Ms), this.writeUnsignedInt(ss.data, Ms)
        } else if ("bigint" === typeof ss.data) {
          const Ms = ss.size ?? Qq(ss.data);
          this.writeVarInt(Ms), this.writeUnsignedBigInt(ss.data, Ms)
        } else if ("string" === typeof ss.data) this.writeVarInt(ss.data.length), this.writeAsciiString(ss.data);
        else if (ss.data instanceof Uint8Array) this.writeVarInt(ss.data.byteLength, ss.size), this.writer.write(ss.data);
        else if (ss.data instanceof iq) this.writeVarInt(4), this.writeFloat32(ss.data.value);
        else if (ss.data instanceof Dq) this.writeVarInt(8), this.writeFloat64(ss.data.value);
        else if (ss.data instanceof tq) {
          const Ms = ss.size ?? Wq(ss.data.value);
          this.writeVarInt(Ms), this.writeSignedInt(ss.data.value, Ms)
        } else if (ss.data instanceof Gq) {
          const Ms = gs.kd.encode(ss.data.value);
          this.writeVarInt(Ms.length), this.writer.write(Ms)
        } else(0, gs.G)(ss.data)
      }
    }
    const cq = {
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
    const Sq = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class pq extends Bs {
      constructor(ss, Ms) {
        super(ss), this.trackDatas = [], this.allTracksKnown = (0, gs.Fc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = Ms
      }
      async start() {
        const ss = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new Eq(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const Ms of this.output.tracks) Ms.isVideoTrack() && Ms.metadata.decoderConfig ? this.getVideoTrackData(Ms, Ms.metadata.primingPacket ?? null, {
          decoderConfig: Ms.metadata.decoderConfig
        }) : Ms.isAudioTrack() && Ms.metadata.decoderConfig && this.getAudioTrackData(Ms, Ms.metadata.primingPacket ?? null, {
          decoderConfig: Ms.metadata.decoderConfig
        });
        ss()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const ss = {
          id: Zq.EBML,
          data: [{
            id: Zq.EBMLVersion,
            data: 1
          }, {
            id: Zq.EBMLReadVersion,
            data: 1
          }, {
            id: Zq.EBMLMaxIDLength,
            data: 4
          }, {
            id: Zq.EBMLMaxSizeLength,
            data: 8
          }, {
            id: Zq.DocType,
            data: this.format instanceof Rq ? "webm" : "matroska"
          }, {
            id: Zq.DocTypeVersion,
            data: 4
          }, {
            id: Zq.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(ss), this.format._options.onEbmlHeader) {
          const {
            data: ss,
            start: Ms
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(ss, Ms)
        }
      }
      maybeCreateSeekHead(ss) {
        if (this.format._options.appendOnly) return;
        const Ms = new Uint8Array([28, 83, 187, 107]),
          qs = new Uint8Array([21, 73, 169, 102]),
          Ps = new Uint8Array([22, 84, 174, 107]),
          as = new Uint8Array([25, 65, 164, 105]),
          Ys = new Uint8Array([18, 84, 195, 103]),
          bs = {
            id: Zq.SeekHead,
            data: [{
              id: Zq.Seek,
              data: [{
                id: Zq.SeekID,
                data: qs
              }, {
                id: Zq.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: Zq.Seek,
              data: [{
                id: Zq.SeekID,
                data: Ps
              }, {
                id: Zq.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: Zq.Seek,
              data: [{
                id: Zq.SeekID,
                data: as
              }, {
                id: Zq.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: Zq.Seek,
              data: [{
                id: Zq.SeekID,
                data: Ys
              }, {
                id: Zq.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: Zq.Seek,
              data: [{
                id: Zq.SeekID,
                data: Ms
              }, {
                id: Zq.SeekPosition,
                size: 5,
                data: ss ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = bs
      }
      createSegmentInfo() {
        const ss = {
          id: Zq.Duration,
          data: new Dq(0)
        };
        this.segmentDuration = ss;
        const Ms = {
          id: Zq.Info,
          data: [{
            id: Zq.TimestampScale,
            data: 1e6
          }, {
            id: Zq.MuxingApp,
            data: ts.d
          }, {
            id: Zq.WritingApp,
            data: ts.d
          }, this.format._options.appendOnly ? null : ss]
        };
        this.segmentInfo = Ms
      }
      createTracks() {
        const ss = {
          id: Zq.Tracks,
          data: []
        };
        this.tracksElement = ss;
        for (const Ms of this.trackDatas) {
          let qs = cq[Ms.track.source._codec];
          (0, gs.J)(qs), "audio" === Ms.type && "dts" === Ms.track.source._codec && ("dtse" === Ms.info.decoderConfig.codec ? qs = "A_DTS/EXPRESS" : "dtsl" === Ms.info.decoderConfig.codec && (qs = "A_DTS/LOSSLESS"));
          let Ps = 0;
          if ("audio" === Ms.type && "opus" === Ms.track.source._codec) {
            Ps = 8e7;
            const ss = Ms.info.decoderConfig.description;
            if (ss) {
              const Ms = (0, gs.pd)(ss),
                qs = (0, Os.pb)(Ms);
              Ps = Math.round(qs.preSkip / as.i * 1e9)
            }
          }
          ss.data.push({
            id: Zq.TrackEntry,
            data: [{
              id: Zq.TrackNumber,
              data: Ms.track.id
            }, {
              id: Zq.TrackUID,
              data: Ms.track.id
            }, {
              id: Zq.TrackType,
              data: Sq[Ms.type]
            }, !1 === Ms.track.metadata.disposition?.default ? {
              id: Zq.FlagDefault,
              data: 0
            } : null, Ms.track.metadata.disposition?.forced ? {
              id: Zq.FlagForced,
              data: 1
            } : null, Ms.track.metadata.disposition?.hearingImpaired ? {
              id: Zq.FlagHearingImpaired,
              data: 1
            } : null, Ms.track.metadata.disposition?.visuallyImpaired ? {
              id: Zq.FlagVisualImpaired,
              data: 1
            } : null, Ms.track.metadata.disposition?.original ? {
              id: Zq.FlagOriginal,
              data: 1
            } : null, Ms.track.metadata.disposition?.commentary ? {
              id: Zq.FlagCommentary,
              data: 1
            } : null, {
              id: Zq.FlagLacing,
              data: 0
            }, {
              id: Zq.Language,
              data: Ms.track.metadata.languageCode ?? gs.w
            }, {
              id: Zq.CodecID,
              data: qs
            }, Ms.codecPrivate ? {
              id: Zq.CodecPrivate,
              data: (0, gs.pd)(Ms.codecPrivate)
            } : null, Ps > 0 ? {
              id: Zq.SeekPreRoll,
              data: Ps
            } : null, void 0 !== Ms.track.metadata.name ? {
              id: Zq.Name,
              data: new Gq(Ms.track.metadata.name)
            } : null, "video" === Ms.type ? this.videoSpecificTrackInfo(Ms) : null, "audio" === Ms.type ? this.audioSpecificTrackInfo(Ms) : null, "subtitle" === Ms.type ? this.subtitleSpecificTrackInfo(Ms) : null]
          })
        }
      }
      videoSpecificTrackInfo(ss) {
        const {
          frameRate: Ms,
          transformationMatrix: qs
        } = ss.track.metadata, Ps = [Ms ? {
          id: Zq.DefaultDuration,
          data: 1e9 / Ms
        } : null];
        let as, Ys, bs;
        if (qs) {
          as = (0, gs.rb)(qs);
          const ss = (0, gs.tc)((0, gs.Lc)(-as), qs);
          Ys = Math.sign(ss[0]), bs = Math.sign(ss[4]), -1 === bs && (bs = 1, Ys = -Ys, as = (0, gs.xc)(as + 180))
        } else as = ss.track.metadata.rotation ?? 0, Ys = ss.track.metadata.flip ? -1 : 1, bs = 1;
        const vs = as ? (0, gs.xc)(-1 === Ys ? as : -as) : 0,
          Fs = Math.round(Math.acos(Ys) * gs.q),
          zs = Math.round(Math.acos(bs) * gs.q),
          Xs = !!ss.info.aspectRatio && ss.info.aspectRatio.num * ss.info.height !== ss.info.aspectRatio.den * ss.info.width,
          ds = ss.info.decoderConfig.colorSpace,
          os = {
            id: Zq.Video,
            data: [{
              id: Zq.PixelWidth,
              data: ss.info.width
            }, {
              id: Zq.PixelHeight,
              data: ss.info.height
            }, Xs ? {
              id: Zq.DisplayWidth,
              data: ss.info.aspectRatio.num
            } : null, Xs ? {
              id: Zq.DisplayHeight,
              data: ss.info.aspectRatio.den
            } : null, Xs ? {
              id: Zq.DisplayUnit,
              data: 3
            } : null, ss.info.alphaMode ? {
              id: Zq.AlphaMode,
              data: 1
            } : null, (0, gs.hb)(ds) ? null : {
              id: Zq.Colour,
              data: [{
                id: Zq.MatrixCoefficients,
                data: null != ds?.matrix ? gs.m[ds.matrix] : 2
              }, {
                id: Zq.TransferCharacteristics,
                data: null != ds?.transfer ? gs.t[ds.transfer] : 2
              }, {
                id: Zq.Primaries,
                data: null != ds?.primaries ? gs.d[ds.primaries] : 2
              }, {
                id: Zq.Range,
                data: null != ds?.fullRange ? ds.fullRange ? 2 : 1 : 0
              }]
            }, vs || Fs || zs ? {
              id: Zq.Projection,
              data: [{
                id: Zq.ProjectionType,
                data: 0
              }, Fs ? {
                id: Zq.ProjectionPoseYaw,
                data: new iq(Fs)
              } : null, zs ? {
                id: Zq.ProjectionPosePitch,
                data: new iq(zs)
              } : null, vs ? {
                id: Zq.ProjectionPoseRoll,
                data: new iq((vs + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return Ps.push(os), Ps
      }
      audioSpecificTrackInfo(ss) {
        const Ms = as.m.includes(ss.track.source._codec) ? (0, as.T)(ss.track.source._codec) : null;
        return [{
          id: Zq.Audio,
          data: [{
            id: Zq.SamplingFrequency,
            data: new iq(ss.info.sampleRate)
          }, {
            id: Zq.Channels,
            data: ss.info.numberOfChannels
          }, Ms ? {
            id: Zq.BitDepth,
            data: 8 * Ms.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(ss) {
        return []
      }
      maybeCreateTags() {
        const ss = [],
          Ms = (Ms, qs) => {
            ss.push({
              id: Zq.SimpleTag,
              data: [{
                id: Zq.TagName,
                data: new Gq(Ms)
              }, "string" === typeof qs ? {
                id: Zq.TagString,
                data: new Gq(qs)
              } : {
                id: Zq.TagBinary,
                data: qs
              }]
            })
          },
          qs = this.output._metadataTags,
          Ps = new Set;
        for (const {
            key: as,
            value: Ys
          }
          of(0, gs.gc)(qs)) switch (as) {
          case "title":
            Ms("TITLE", Ys), Ps.add("TITLE");
            break;
          case "description":
            Ms("DESCRIPTION", Ys), Ps.add("DESCRIPTION");
            break;
          case "artist":
            Ms("ARTIST", Ys), Ps.add("ARTIST");
            break;
          case "album":
            Ms("ALBUM", Ys), Ps.add("ALBUM");
            break;
          case "albumArtist":
            Ms("ALBUM_ARTIST", Ys), Ps.add("ALBUM_ARTIST");
            break;
          case "genre":
            Ms("GENRE", Ys), Ps.add("GENRE");
            break;
          case "beatsPerMinute":
            Ms("BPM", Ys.toString()), Ps.add("BPM");
            break;
          case "comment":
            Ms("COMMENT", Ys), Ps.add("COMMENT");
            break;
          case "lyrics":
            Ms("LYRICS", Ys), Ps.add("LYRICS");
            break;
          case "date":
            Ms("DATE", Ys.toISOString().slice(0, 10)), Ps.add("DATE");
            break;
          case "trackNumber":
            Ms("PART_NUMBER", void 0 !== qs.tracksTotal ? `${Ys}/${qs.tracksTotal}` : Ys.toString()), Ps.add("PART_NUMBER");
            break;
          case "discNumber":
            Ms("DISC", void 0 !== qs.discsTotal ? `${Ys}/${qs.discsTotal}` : Ys.toString()), Ps.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, gs.G)(as)
        }
        if (qs.raw)
          for (const as in qs.raw) {
            const ss = qs.raw[as];
            null == ss || Ps.has(as) || ("string" === typeof ss || ss instanceof Uint8Array) && Ms(as, ss)
          }
        0 !== ss.length && (this.tagsElement = {
          id: Zq.Tags,
          data: [{
            id: Zq.Tag,
            data: [{
              id: Zq.Targets,
              data: [{
                id: Zq.TargetTypeValue,
                data: 50
              }, {
                id: Zq.TargetType,
                data: "MOVIE"
              }]
            }, ...ss]
          }]
        })
      }
      maybeCreateAttachments() {
        const ss = this.output._metadataTags,
          Ms = [],
          qs = new Set,
          Ps = ss.images ?? [];
        for (const as of Ps) {
          let ss, Ps = as.name;
          if (void 0 === Ps) {
            Ps = ("coverFront" === as.kind ? "cover" : "coverBack" === as.kind ? "back" : "image") + ((0, gs.Db)(as.mimeType) ?? "")
          }
          for (;;) {
            ss = 0n;
            for (let Ms = 0; Ms < 8; Ms++) ss <<= 8n, ss |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== ss && !qs.has(ss)) break
          }
          qs.add(ss), Ms.push({
            id: Zq.AttachedFile,
            data: [void 0 !== as.description ? {
              id: Zq.FileDescription,
              data: new Gq(as.description)
            } : null, {
              id: Zq.FileName,
              data: new Gq(Ps)
            }, {
              id: Zq.FileMediaType,
              data: as.mimeType
            }, {
              id: Zq.FileData,
              data: as.data
            }, {
              id: Zq.FileUID,
              data: ss
            }]
          })
        }
        for (const [as, Ys] of Object.entries(ss.raw ?? {})) {
          if (!(Ys instanceof os.b)) continue;
          /^\d+$/.test(as) && (Ps.find((ss => ss.mimeType === Ys.mimeType && (0, gs.td)(ss.data, Ys.data))) || Ms.push({
            id: Zq.AttachedFile,
            data: [void 0 !== Ys.description ? {
              id: Zq.FileDescription,
              data: new Gq(Ys.description)
            } : null, {
              id: Zq.FileName,
              data: new Gq(Ys.name ?? "")
            }, {
              id: Zq.FileMediaType,
              data: Ys.mimeType ?? ""
            }, {
              id: Zq.FileData,
              data: Ys.data
            }, {
              id: Zq.FileUID,
              data: BigInt(as)
            }]
          }))
        }
        0 !== Ms.length && (this.attachmentsElement = {
          id: Zq.Attachments,
          data: Ms
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const ss = {
          id: Zq.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = ss, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(ss), this.format._options.onSegmentHeader) {
          const {
            data: ss,
            start: Ms
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(ss, Ms)
        }
      }
      createCues() {
        this.cues = {
          id: Zq.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, gs.J)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const ss of this.output.tracks)
          if (!ss.source._closed && !this.trackDatas.some((Ms => Ms.track === ss))) return !1;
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
          let Ms = (ss.hasVideo ? "video/" : ss.hasAudio ? "audio/" : "application/") + (ss.isWebM ? "webm" : "x-matroska");
          ss.codecStrings.length > 0 && (Ms += `; codecs="${[...new Set(ss.codecStrings.filter(Boolean))].join(", ")}"`);
          return Ms
        })({
          isWebM: this.format instanceof Rq,
          hasVideo: this.trackDatas.some((ss => "video" === ss.type)),
          hasAudio: this.trackDatas.some((ss => "audio" === ss.type)),
          codecStrings: ss
        })
      }
      getVideoTrackData(ss, Ms, qs) {
        const Ps = this.trackDatas.find((Ms => Ms.track === ss));
        if (Ps) return Ps;
        (0, as._)(qs, ss.source._codec), (0, gs.J)(qs), (0, gs.J)(qs.decoderConfig), (0, gs.J)(void 0 !== qs.decoderConfig.codedWidth), (0, gs.J)(void 0 !== qs.decoderConfig.codedHeight);
        const Ys = qs.decoderConfig.displayAspectWidth,
          bs = qs.decoderConfig.displayAspectHeight,
          vs = void 0 === Ys || void 0 === bs ? null : (0, gs.ed)({
            num: Ys,
            den: bs
          }),
          Fs = {
            track: ss,
            type: "video",
            info: {
              width: qs.decoderConfig.codedWidth,
              height: qs.decoderConfig.codedHeight,
              aspectRatio: vs,
              decoderConfig: qs.decoderConfig,
              alphaMode: ss.metadata.canBeTransparent || (Ms ? !!Ms.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: qs.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === ss.source._codec ? Fs.codecPrivate = new Uint8Array((0, as.J)(Fs.info.decoderConfig.codec)) : "av1" === ss.source._codec ? Fs.codecPrivate = new Uint8Array((0, as.I)(Fs.info.decoderConfig.codec)) : "prores" === ss.source._codec && (Fs.codecPrivate = gs.kd.encode(qs.decoderConfig.codec)), this.trackDatas.push(Fs), this.trackDatas.sort(((ss, Ms) => ss.track.id - Ms.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Fs
      }
      getAudioTrackData(ss, Ms, qs) {
        const Ys = this.trackDatas.find((Ms => Ms.track === ss));
        if (Ys) return Ys;
        (0, as.U)(qs, ss.source._codec), (0, gs.J)(qs), (0, gs.J)(qs.decoderConfig);
        const bs = {
          ...qs.decoderConfig
        };
        let Fs = !1;
        if ("aac" === ss.source._codec && !bs.description) {
          if (!Ms) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ss = Xq(vs.tempFromBytes(Ms.data));
          if (!ss) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const qs = Ps.g[ss.samplingFrequencyIndex],
            as = Ps.d[ss.channelConfiguration];
          if (void 0 === qs || void 0 === as) throw new Error("Invalid ADTS frame header.");
          bs.description = (0, Ps.h)({
            objectType: ss.objectType,
            outputSampleRate: qs,
            outputNumberOfChannels: as
          }), Fs = !0
        }
        const zs = {
          track: ss,
          type: "audio",
          info: {
            numberOfChannels: qs.decoderConfig.numberOfChannels,
            sampleRate: qs.decoderConfig.sampleRate,
            decoderConfig: bs,
            requiresAdtsStripping: Fs
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: bs.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(zs), this.trackDatas.sort(((ss, Ms) => ss.track.id - Ms.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), zs
      }
      getSubtitleTrackData(ss, Ms) {
        const qs = this.trackDatas.find((Ms => Ms.track === ss));
        if (qs) return qs;
        (0, as.W)(Ms), (0, gs.J)(Ms), (0, gs.J)(Ms.config);
        const Ps = {
          track: ss,
          type: "subtitle",
          info: {
            config: Ms.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: gs.kd.encode(Ms.config.description),
          closed: !1
        };
        return this.trackDatas.push(Ps), this.trackDatas.sort(((ss, Ms) => ss.track.id - Ms.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Ps
      }
      async addEncodedVideoPacket(ss, Ms, qs) {
        const Ps = await this.mutex.acquire();
        try {
          const Ps = this.getVideoTrackData(ss, Ms, qs);
          Ps.info.alphaMode ??= !!Ms.sideData.alpha;
          let as = Ms.data;
          if ("prores" === ss.source._codec) {
            if (as.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            as = as.subarray(8)
          }
          const Ys = "key" === Ms.type;
          this.validateTimestamp(Ps.track, Ms.timestamp, Ys);
          let bs = Ms.timestamp,
            vs = Ms.duration;
          void 0 !== ss.metadata.frameRate && (bs = (0, gs.Pc)(bs, ss.metadata.frameRate), vs = (0, gs.Pc)(vs, ss.metadata.frameRate));
          const Fs = Ps.info.alphaMode ? Ms.sideData.alpha ?? null : null,
            zs = this.createInternalChunk(as, bs, vs, Ms.type, Fs);
          "vp9" === ss.source._codec && this.fixVP9ColorSpace(Ps, zs), Ps.chunkQueue.push(zs), await this.interleaveChunks()
        } finally {
          Ps()
        }
      }
      async addEncodedAudioPacket(ss, Ms, qs) {
        const Ps = await this.mutex.acquire();
        try {
          const Ps = this.getAudioTrackData(ss, Ms, qs);
          let as = Ms.data;
          if (Ps.info.requiresAdtsStripping) {
            const ss = Xq(vs.tempFromBytes(as));
            if (!ss) throw new Error("Expected ADTS frame, didn't get one.");
            const Ms = null === ss.crcCheck ? 7 : 9;
            as = as.subarray(Ms)
          }
          const Ys = "key" === Ms.type;
          this.validateTimestamp(Ps.track, Ms.timestamp, Ys);
          const bs = this.createInternalChunk(as, Ms.timestamp, Ms.duration, Ms.type);
          Ps.chunkQueue.push(bs), await this.interleaveChunks()
        } finally {
          Ps()
        }
      }
      async addSubtitleCue(ss, Ms, qs) {
        const Ps = await this.mutex.acquire();
        try {
          const Ps = this.getSubtitleTrackData(ss, qs);
          this.validateTimestamp(Ps.track, Ms.timestamp, !0);
          let as = Ms.text;
          const Ys = Math.round(1e3 * Ms.timestamp);
          Ds.h.lastIndex = 0, as = as.replace(Ds.h, (ss => {
            const Ms = (0, Ds.l)(ss.slice(1, -1)) - Ys;
            return `<${(0,Ds.d)(Ms)}>`
          }));
          const bs = gs.kd.encode(as),
            vs = `${Ms.settings??""}\n${Ms.identifier??""}\n${Ms.notes??""}`,
            Fs = this.createInternalChunk(bs, Ms.timestamp, Ms.duration, "key", vs.trim() ? gs.kd.encode(vs) : null);
          Ps.chunkQueue.push(Fs), await this.interleaveChunks()
        } finally {
          Ps()
        }
      }
      async interleaveChunks() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (ss || this.allTracksAreKnown()) {
          ss: for (;;) {
            let Ms = null,
              qs = 1 / 0;
            for (const as of this.trackDatas) {
              if (!ss && 0 === as.chunkQueue.length && !as.closed) break ss;
              as.chunkQueue.length > 0 && as.chunkQueue[0].timestamp < qs && (Ms = as, qs = as.chunkQueue[0].timestamp)
            }
            if (!Ms) break;
            const Ps = Ms.chunkQueue.shift();
            this.writeBlock(Ms, Ps)
          }
          ss || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(ss, Ms) {
        if ("key" !== Ms.type) return;
        if (!ss.info.decoderConfig.colorSpace || !ss.info.decoderConfig.colorSpace.matrix) return;
        const qs = new is.d(Ms.data);
        qs.skipBits(2);
        const Ps = qs.readBits(1),
          as = (qs.readBits(1) << 1) + Ps;
        3 === as && qs.skipBits(1);
        if (qs.readBits(1)) return;
        if (0 !== qs.readBits(1)) return;
        qs.skipBits(2);
        if (4817730 !== qs.readBits(24)) return;
        as >= 2 && qs.skipBits(1);
        const Ys = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [ss.info.decoderConfig.colorSpace.matrix];
        (0, gs.xd)(Ms.data, qs.pos, qs.pos + 3, Ys)
      }
      createInternalChunk(ss, Ms, qs, Ps) {
        return {
          data: ss,
          type: Ps,
          timestamp: Ms,
          duration: qs,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(ss, Ms) {
        this.segment || this.createSegment();
        const qs = Math.round(1e3 * Ms.timestamp),
          Ps = this.trackDatas.every((qs => {
            if (ss === qs) return "key" === Ms.type;
            const Ps = qs.chunkQueue[0];
            return Ps ? "key" === Ps.type : qs.closed
          }));
        let as = !1;
        if (this.currentCluster) {
          (0, gs.J)(null !== this.currentClusterStartMsTimestamp), (0, gs.J)(null !== this.currentClusterMaxMsTimestamp);
          const ss = qs - this.currentClusterStartMsTimestamp;
          as = Ps && qs > this.currentClusterMaxMsTimestamp && ss >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || ss > 32767
        } else as = !0;
        as && this.createNewCluster(qs);
        const Ys = qs - this.currentClusterStartMsTimestamp;
        if (Ys < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const ss = this.format instanceof Rq ? "WebM" : "Matroska";
            bs.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${ss}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const vs = new Uint8Array(4),
          Fs = new DataView(vs.buffer);
        Fs.setUint8(0, 128 | ss.track.id), Fs.setInt16(1, Ys, !1);
        const zs = Math.round(1e3 * Ms.duration);
        if (!!Ms.additions || "subtitle" === ss.type) {
          const Ps = {
            id: Zq.BlockGroup,
            data: [{
              id: Zq.Block,
              data: [vs, Ms.data]
            }, "delta" === Ms.type ? {
              id: Zq.ReferenceBlock,
              data: new tq(ss.lastWrittenMsTimestamp - qs)
            } : null, Ms.additions ? {
              id: Zq.BlockAdditions,
              data: [{
                id: Zq.BlockMore,
                data: [{
                  id: Zq.BlockAddID,
                  data: 1
                }, {
                  id: Zq.BlockAdditional,
                  data: Ms.additions
                }]
              }]
            } : null, zs > 0 ? {
              id: Zq.BlockDuration,
              data: zs
            } : null]
          };
          this.ebmlWriter.writeEBML(Ps)
        } else {
          Fs.setUint8(3, Number("key" === Ms.type) << 7);
          const ss = {
            id: Zq.SimpleBlock,
            data: [vs, Ms.data]
          };
          this.ebmlWriter.writeEBML(ss)
        }
        this.startTimestamp = Math.min(this.startTimestamp, qs), this.endTimestamp = Math.max(this.endTimestamp, qs + zs), ss.lastWrittenMsTimestamp = qs, this.trackDatasInCurrentCluster.has(ss) || this.trackDatasInCurrentCluster.set(ss, {
          firstMsTimestamp: qs
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, qs)
      }
      createNewCluster(ss) {
        ss = Math.max(0, ss), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: Zq.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: Zq.Timestamp,
            data: ss
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = ss, this.currentClusterMaxMsTimestamp = ss, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, gs.J)(this.currentCluster), !this.format._options.appendOnly) {
          const ss = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            Ms = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(ss, 5), this.writer.seek(Ms)
        }
        if (this.format._options.onCluster) {
          (0, gs.J)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: ss,
            start: Ms
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(ss, Ms, this.currentClusterStartMsTimestamp / 1e3)
        }
        const ss = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          Ms = new Map;
        for (const [Ps, {
            firstMsTimestamp: as
          }] of this.trackDatasInCurrentCluster) Ms.has(as) || Ms.set(as, []), Ms.get(as).push(Ps);
        const qs = [...Ms.entries()].sort(((ss, Ms) => ss[0] - Ms[0]));
        for (const [Ps, as] of qs)(0, gs.J)(this.cues), this.cues.data.push({
          id: Zq.CuePoint,
          data: [{
            id: Zq.CueTime,
            data: Math.max(0, Ps)
          }, ...as.map((Ms => ({
            id: Zq.CueTrackPositions,
            data: [{
              id: Zq.CueTrack,
              data: Ms.track.id
            }, {
              id: Zq.CueClusterPosition,
              data: ss
            }]
          })))]
        })
      }
      async onTrackClose(ss) {
        const Ms = await this.mutex.acquire(),
          qs = this.trackDatas.find((Ms => Ms.track === ss));
        qs && (qs.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), Ms()
      }
      async finalize() {
        const ss = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const Ms of this.trackDatas) Ms.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, gs.J)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const ss = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(ss, 6);
          const Ms = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new Dq(Ms), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, gs.J)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        ss()
      }
    }
    const Hq = new Uint32Array(256);
    for (let yq = 0; yq < 256; yq++) {
      let ss = yq << 24;
      for (let Ms = 0; Ms < 8; Ms++) ss = 2147483648 & ss ? ss << 1 ^ 79764919 : ss << 1;
      Hq[yq] = ss >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const Kq = new Uint32Array(256);
    for (let yq = 0; yq < 256; yq++) {
      let ss = yq << 24;
      for (let Ms = 0; Ms < 8; Ms++) ss = 2147483648 & ss ? ss << 1 ^ 79764919 : ss << 1;
      Kq[yq] = ss >>> 0 & 4294967295
    }
    const nq = ss => {
        let Ms = 4294967295;
        for (let qs = 0; qs < ss.length; qs++) {
          const Ps = ss[qs];
          Ms = (Ms << 8 ^ Kq[Ms >>> 24 ^ Ps]) >>> 0
        }
        return Ms
      },
      Iq = new Uint8Array(16);
    {
      const ss = (0, gs.nd)(Iq);
      Iq[0] = 0, ss.setUint16(1, 45069, !1), ss.setUint16(3, 1, !1), Iq[5] = 193, Iq[6] = 0, Iq[7] = 0, ss.setUint16(8, 1, !1), ss.setUint16(10, 61440, !1), ss.setUint32(12, nq(Iq.subarray(0, 12)), !1)
    }
    var kq;
    qs(43146);
    ! function(ss) {
      ss[ss.PCM = 1] = "PCM", ss[ss.IEEE_FLOAT = 3] = "IEEE_FLOAT", ss[ss.ALAW = 6] = "ALAW", ss[ss.MULAW = 7] = "MULAW", ss[ss.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(kq || (kq = {}));
    qs(43152), qs(43170), qs(43068);
    class xq {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((ss => as.s.includes(ss)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((ss => as.e.includes(ss)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((ss => as.q.includes(ss)))
      }
      _codecUnsupportedHint(ss) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class Lq extends xq {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(ss.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== ss.minimumFragmentDuration && (!(0, gs.Sb)(ss.minimumFragmentDuration) || ss.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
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
        return new Jq(ss, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class Tq extends Lq {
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
        return [...as.s, ...as.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...as.q]
      }
      _codecUnsupportedHint(ss) {
        return (new Aq).getSupportedCodecs().includes(ss) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class lq extends Lq {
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
        return [...as.s, ...as.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...as.q]
      }
    }
    class Aq extends Lq {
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
        return [...as.s, ...as.e]
      }
      _codecUnsupportedHint(ss) {
        return (new Tq).getSupportedCodecs().includes(ss) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class fq extends xq {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.appendOnly && "boolean" !== typeof ss.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== ss.minimumClusterDuration && (!(0, gs.Sb)(ss.minimumClusterDuration) || ss.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== ss.onEbmlHeader && "function" !== typeof ss.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== ss.onSegmentHeader && "function" !== typeof ss.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== ss.onCluster && "function" !== typeof ss.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = ss
      }
      _createMuxer(ss) {
        return new pq(ss, this)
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
        return [...as.s, ...as.h, ...as.m.filter((ss => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(ss))), ...as.q]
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
    class Rq extends fq {
      constructor(ss) {
        super(ss)
      }
      getSupportedCodecs() {
        return [...as.s.filter((ss => ["vp8", "vp9", "av1"].includes(ss))), ...as.e.filter((ss => ["opus", "vorbis"].includes(ss))), ...as.q]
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
        return (new fq).getSupportedCodecs().includes(ss) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43068: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Gs
    });
    var Ps = qs(43075),
      as = qs(43081),
      Ys = qs(43083),
      bs = qs(43170),
      gs = qs(43134),
      vs = qs(43125),
      Fs = qs(43110),
      zs = qs(43146),
      Xs = qs(43094);
    const ds = ["video", "audio", "subtitle"];
    class os {
      constructor(ss, Ms, qs, Ps, as) {
        this.id = ss, this.output = Ms, this.type = qs, this.source = Ps, this.metadata = as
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
        if (!(ss instanceof os)) throw new TypeError("other must be an OutputTrack.");
        if (this === ss) return !1;
        const Ms = (0, Ps.md)(this.metadata.group),
          qs = (0, Ps.md)(ss.metadata.group);
        for (const Ps of Ms) {
          if (this.type !== ss.type && qs.some((ss => Ps === ss))) return !0;
          if (qs.some((ss => Ps._pairedGroups.has(ss)))) return !0
        }
        return !1
      }
    }
    class Bs extends os {
      constructor(ss, Ms, qs, Ps) {
        super(ss, Ms, "video", qs, Ps)
      }
    }
    class Os extends os {
      constructor(ss, Ms, qs, Ps) {
        super(ss, Ms, "audio", qs, Ps)
      }
    }
    class is extends os {
      constructor(ss, Ms, qs, Ps) {
        super(ss, Ms, "subtitle", qs, Ps)
      }
    }
    class Ds {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(ss) {
        if (!(ss instanceof Ds)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === ss) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(ss), ss._pairedGroups.add(this)
      }
    }
    const ts = ss => {
      if (!ss || "object" !== typeof ss) throw new TypeError("metadata must be an object.");
      if (void 0 !== ss.languageCode && !(0, Ps.Nb)(ss.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== ss.name && "string" !== typeof ss.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== ss.disposition && (0, as.m)(ss.disposition), void 0 !== ss.maximumPacketCount && (!Number.isInteger(ss.maximumPacketCount) || ss.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== ss.bitrate && (!Number.isFinite(ss.bitrate) || ss.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== ss.averageBitrate && (!Number.isFinite(ss.averageBitrate) || ss.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== ss.group && !(ss.group instanceof Ds) && (!Array.isArray(ss.group) || ss.group.some((ss => !(ss instanceof Ds))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class Gs extends Ps.h {
      get target() {
        const ss = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(ss);
        const Ms = this._getRootTarget();
        if ((0, Ps.Wb)(Ms)) throw new TypeError(ss);
        return Ms
      }
      constructor(ss) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new Ds, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new Ps.b, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (!(ss.format instanceof Ys.l)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(ss.target instanceof gs.h || ss.target instanceof gs.f)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (ss.target instanceof gs.h && this._rememberTarget(ss.target), void 0 !== ss.initTarget && !(ss.initTarget instanceof gs.h) && "function" !== typeof ss.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== ss.onFinalize && "function" !== typeof ss.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = ss.format, this.DX = ss.target, this._onFinalize = ss.onFinalize ?? null, this._initTarget = ss.initTarget ?? null, this._initTarget instanceof gs.h && this._rememberTarget(this._initTarget), this._muxer = ss.format._createMuxer(this)
      }
      _getTargetValidated(ss) {
        (0, Ps.J)(this.DX instanceof gs.f);
        const Ms = this.DX.getTarget(ss),
          qs = ss => {
            if (!(ss instanceof gs.h)) throw new TypeError("getTarget must return a Target.");
            return ss
          };
        return (0, Ps.Wb)(Ms) ? Ms.then(qs) : qs(Ms)
      }
      async _getTarget(ss) {
        (0, Ps.J)(this.DX instanceof gs.f);
        const Ms = await this._getTargetValidated(ss);
        return this._emit("target", {
          target: Ms,
          request: ss,
          isRoot: ss.isRoot
        }), "canceled" === this.state ? await Ms._close() : this._rememberTarget(Ms), Ms
      }
      _rememberTarget(ss) {
        this._unfinalizedTargets.add(ss), ss.on("finalized", (() => this._unfinalizedTargets.delete(ss)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, Ps.J)(null !== this._initTarget), this._initTarget instanceof gs.h) return this._initTarget;
        const ss = await this._initTarget();
        return "canceled" === this.state ? await ss._close() : this._rememberTarget(ss), ss
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.DX instanceof gs.h) return this._emit("target", {
          target: this.DX,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.DX, this.DX;
        const ss = {
            path: this.DX.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          Ms = this._getTargetValidated(ss),
          qs = Ms => ("canceled" === this.state ? Ms._close() : this._rememberTarget(Ms), this._emit("target", {
            target: Ms,
            request: ss,
            isRoot: !0
          }), this._rootTarget = Ms, Ms);
        return (0, Ps.Wb)(Ms) ? this._rootTargetPromise = Ms.then(qs) : qs(Ms)
      }
      _getRootWriter(ss) {
        return this._rootWriterPromise ??= (async () => {
          const Ms = await this._getRootTarget(),
            qs = new vs.b(Ms, "boolean" === typeof ss ? ss : ss(Ms));
          return qs.start(), qs
        })()
      }
      addVideoTrack(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ss instanceof bs.o)) throw new TypeError("source must be a VideoSource.");
        if (ts(Ms), void 0 !== Ms.rotation && ![0, 90, 180, 270].includes(Ms.rotation)) throw new TypeError(`Invalid video rotation: ${Ms.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== Ms.flip && "boolean" !== typeof Ms.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== Ms.transformationMatrix && (!Array.isArray(Ms.transformationMatrix) || 9 !== Ms.transformationMatrix.length || !Ms.transformationMatrix.every((ss => Number.isFinite(ss))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== Ms.frameRate && (!Number.isFinite(Ms.frameRate) || Ms.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${Ms.frameRate}. Must be a positive number.`);
        if (void 0 !== Ms.hasOnlyKeyPackets && "boolean" !== typeof Ms.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== Ms.canBeTransparent && "boolean" !== typeof Ms.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== Ms.decoderConfig && (0, Xs._)({
            decoderConfig: Ms.decoderConfig
          }, ss._codec), void 0 !== Ms.primingPacket) {
          if (!(Ms.primingPacket instanceof zs.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Ms.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const qs = {
          ...Ms
        };
        return qs.group ??= this.defaultTrackGroup, this._addTrack(new Bs(this.tracks.length + 1, this, ss, qs))
      }
      addAudioTrack(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ss instanceof bs.b)) throw new TypeError("source must be an AudioSource.");
        if (ts(Ms), void 0 !== Ms.decoderConfig && (0, Xs.U)({
            decoderConfig: Ms.decoderConfig
          }, ss._codec), void 0 !== Ms.primingPacket) {
          if (!(Ms.primingPacket instanceof zs.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Ms.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const qs = {
          ...Ms
        };
        return qs.group ??= this.defaultTrackGroup, this._addTrack(new Os(this.tracks.length + 1, this, ss, qs))
      }
      addSubtitleTrack(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ss instanceof bs.m)) throw new TypeError("source must be a SubtitleSource.");
        ts(Ms);
        const qs = {
          ...Ms
        };
        return qs.group ??= this.defaultTrackGroup, this._addTrack(new is(this.tracks.length + 1, this, ss, qs))
      }
      setMetadataTags(ss) {
        if ((0, as.i)(ss), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = ss
      }
      _addTrack(ss) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (ss.source._connectedTrack) throw new Error("Source is already used for a track.");
        const Ms = this.format.getSupportedTrackCounts(),
          qs = this.tracks.reduce(((Ms, qs) => Ms + (qs.type === ss.type ? 1 : 0)), 0),
          Ps = Ms[ss.type].max;
        if (qs === Ps) throw new Error(0 === Ps ? `${this.format._name} does not support ${ss.type} tracks.` : `${this.format._name} does not support more than ${Ps} ${ss.type} track` + (1 === Ps ? "" : "s") + ".");
        const as = Ms.total.max;
        if (this.tracks.length === as) throw new Error(`${this.format._name} does not support more than ${as} tracks` + (1 === as ? "" : "s") + " in total.");
        if (ss.isVideoTrack()) {
          const Ms = this.format.getSupportedVideoCodecs();
          if (0 === Ms.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(ss.source._codec));
          if (!Ms.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${Ms.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
        } else if (ss.isAudioTrack()) {
          const Ms = this.format.getSupportedAudioCodecs();
          if (0 === Ms.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(ss.source._codec));
          if (!Ms.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Ms.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
        } else if (ss.isSubtitleTrack()) {
          const Ms = this.format.getSupportedSubtitleCodecs();
          if (0 === Ms.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(ss.source._codec));
          if (!Ms.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Ms.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
        }
        return this.tracks.push(ss), ss.source._connectedTrack = ss, ss
      }
      hasEnoughTracks() {
        const ss = this.format.getSupportedTrackCounts();
        for (const qs of ds) {
          if (this.tracks.reduce(((ss, Ms) => ss + (Ms.type === qs ? 1 : 0)), 0) < ss[qs].min) return !1
        }
        const Ms = ss.total.min;
        return !(this.tracks.length < Ms)
      }
      async start() {
        const ss = this.format.getSupportedTrackCounts();
        for (const qs of ds) {
          const Ms = this.tracks.reduce(((ss, Ms) => ss + (Ms.type === qs ? 1 : 0)), 0),
            Ps = ss[qs].min;
          if (Ms < Ps) throw new Error(Ps === ss[qs].max ? `${this.format._name} requires exactly ${Ps} ${qs} track${1===Ps?"":"s"}.` : `${this.format._name} requires at least ${Ps} ${qs} track${1===Ps?"":"s"}.`)
        }
        const Ms = ss.total.min;
        if (this.tracks.length < Ms) throw new Error(Ms === ss.total.max ? `${this.format._name} requires exactly ${Ms} track` + (1 === Ms ? "" : "s") + "." : `${this.format._name} requires at least ${Ms} track` + (1 === Ms ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (Fs.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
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
        })() : void("finalized" === this.state && Fs.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (Fs.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const ss = await this._mutex.acquire();
          try {
            const ss = this.tracks.map((ss => ss.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(ss), await this._muxer.finalize(), this._rootWriterPromise) {
              const ss = await this._rootWriterPromise;
              ss.finalized || (await ss.flush(), await ss.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (Ms) {
            throw this.state = "canceled", Ms
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((ss => ss._close().catch((() => {}))))), this._unfinalizedTargets.clear(), ss()
          }
        })()
      }
    }
  },
  43146: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      e: () => as
    });
    var Ps = qs(43075);
    const as = new Uint8Array(0);
    class Ys {
      constructor(ss, Ms, qs, Ps) {
        let Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          bs = arguments.length > 5 ? arguments[5] : void 0,
          gs = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = ss, this.type = Ms, this.timestamp = qs, this.duration = Ps, this.sequenceNumber = Ys, ss === as && void 0 === bs) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === bs && (bs = ss.byteLength), !(ss instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== Ms && "delta" !== Ms) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(qs)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(Ps) || Ps < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Ys)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(bs) || bs < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== gs && ("object" !== typeof gs || !gs)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== gs?.alpha && !(gs.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== gs?.alphaByteLength && (!Number.isInteger(gs.alphaByteLength) || gs.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = bs, this.sideData = gs ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === as
      }
      get microsecondTimestamp() {
        return Math.trunc(Ps.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Ps.s * this.duration)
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
      static fromEncodedChunk(ss, Ms) {
        if (!(ss instanceof EncodedVideoChunk || ss instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const qs = new Uint8Array(ss.byteLength);
        return ss.copyTo(qs), new Ys(qs, ss.type, ss.timestamp / 1e6, (ss.duration ?? 0) / 1e6, void 0, void 0, Ms)
      }
      clone(ss) {
        if (void 0 !== ss && ("object" !== typeof ss || null === ss)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== ss?.data && !(ss.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== ss?.type && "key" !== ss.type && "delta" !== ss.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== ss?.timestamp && !Number.isFinite(ss.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== ss?.duration && !Number.isFinite(ss.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== ss?.sequenceNumber && !Number.isFinite(ss.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== ss?.sideData && ("object" !== typeof ss.sideData || null === ss.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Ys(ss?.data ?? this.data, ss?.type ?? this.type, ss?.timestamp ?? this.timestamp, ss?.duration ?? this.duration, ss?.sequenceNumber ?? this.sequenceNumber, this.byteLength, ss?.sideData ?? this.sideData)
      }
    }
  },
  43161: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Is,
      e: () => os,
      i: () => Rs,
      m: () => As,
      o: () => Us
    });
    var Ps = qs(43075),
      as = qs(43110),
      Ys = function(ss, Ms, qs) {
        if (null !== Ms && void 0 !== Ms) {
          if ("object" !== typeof Ms && "function" !== typeof Ms) throw new TypeError("Object expected.");
          var Ps, as;
          if (qs) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            Ps = Ms[Symbol.asyncDispose]
          }
          if (void 0 === Ps) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            Ps = Ms[Symbol.dispose], qs && (as = Ps)
          }
          if ("function" !== typeof Ps) throw new TypeError("Object not disposable.");
          as && (Ps = function() {
            try {
              as.call(this)
            } catch (ss) {
              return Promise.reject(ss)
            }
          }), ss.stack.push({
            value: Ms,
            dispose: Ps,
            async: qs
          })
        } else qs && ss.stack.push({
          async: !0
        });
        return Ms
      },
      bs = function(ss) {
        return function(Ms) {
          function qs(qs) {
            Ms.error = Ms.hasError ? new ss(qs, Ms.error, "An error was suppressed during disposal.") : qs, Ms.hasError = !0
          }
          var Ps, as = 0;
          return function ss() {
            for (; Ps = Ms.stack.pop();) try {
              if (!Ps.async && 1 === as) return as = 0, Ms.stack.push(Ps), Promise.resolve().then(ss);
              if (Ps.dispose) {
                var Ys = Ps.dispose.call(Ps.value);
                if (Ps.async) return as |= 2, Promise.resolve(Ys).then(ss, (function(Ms) {
                  return qs(Ms), ss()
                }))
              } else as |= 1
            } catch (bs) {
              qs(bs)
            }
            if (1 === as) return Ms.hasError ? Promise.reject(Ms.error) : Promise.resolve();
            if (Ms.hasError) throw Ms.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(ss, Ms, qs) {
        var Ps = new Error(qs);
        return Ps.name = "SuppressedError", Ps.error = ss, Ps.suppressed = Ms, Ps
      });
    (0, Ps.yc)();
    let gs = -1 / 0,
      vs = -1 / 0,
      Fs = null;
    "undefined" !== typeof FinalizationRegistry && (Fs = new FinalizationRegistry((ss => {
      const Ms = performance.now();
      "video" === ss.type ? (Ms - gs >= 1e3 && (as.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), gs = Ms), "undefined" !== typeof VideoFrame && ss.data instanceof VideoFrame && ss.data.close()) : (Ms - vs >= 1e3 && (as.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), vs = Ms), "undefined" !== typeof AudioData && ss.data instanceof AudioData && ss.data.close())
    })));
    class zs {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const Xs = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      ds = new Set(Xs);
    class os {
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
        return Math.trunc(Ps.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Ps.s * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(ss, Ms) {
        if (this._closed = !1, ss instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ss instanceof SharedArrayBuffer || ArrayBuffer.isView(ss)) {
          if (!Ms || "object" !== typeof Ms) throw new TypeError("init must be an object.");
          if (void 0 === Ms.format || !ds.has(Ms.format)) throw new TypeError("init.format must be one of: " + Xs.join(", "));
          if (!Number.isInteger(Ms.codedWidth) || Ms.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(Ms.codedHeight) || Ms.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== Ms.rotation && ![0, 90, 180, 270].includes(Ms.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Ms.flip && "boolean" !== typeof Ms.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Ms.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Ms.duration && (!Number.isFinite(Ms.duration) || Ms.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Ms.layout) {
            if (!Array.isArray(Ms.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const ss of Ms.layout) {
              if (!ss || "object" !== typeof ss || Array.isArray(ss)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(ss.offset) || ss.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(ss.stride) || ss.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== Ms.visibleRect && (0, Ps.vd)(Ms.visibleRect, "init.visibleRect"), void 0 !== Ms.displayWidth && (!Number.isInteger(Ms.displayWidth) || Ms.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== Ms.displayHeight && (!Number.isInteger(Ms.displayHeight) || Ms.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== Ms.displayWidth !== (void 0 !== Ms.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = Ms.format, this.rotation = Ms.rotation ?? 0, this.flip = Ms.flip ?? !1, this.timestamp = Ms.timestamp, this.duration = Ms.duration ?? 0;
          const qs = Ms.layout ?? Ws(Ms.format, Ms.codedWidth, Ms.codedHeight);
          let as = Ms.colorSpace ?? null;
          null === as && (as = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: Ms.visibleRect?.left ?? 0,
            top: Ms.visibleRect?.top ?? 0,
            width: Ms.visibleRect?.width ?? Ms.codedWidth,
            height: Ms.visibleRect?.height ?? Ms.codedHeight
          }, void 0 !== Ms.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Ms.displayWidth : Ms.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Ms.displayHeight : Ms.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = Ms._doNotCopy ? (0, Ps.pd)(ss) : (0, Ps.pd)(ss).slice(), this._layout = qs, this.colorSpace = new ts(as)
        } else if ("undefined" !== typeof VideoFrame && ss instanceof VideoFrame) {
          if (void 0 !== Ms?.rotation && ![0, 90, 180, 270].includes(Ms.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Ms?.flip && "boolean" !== typeof Ms.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== Ms?.timestamp && !Number.isFinite(Ms?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== Ms?.duration && (!Number.isFinite(Ms.duration) || Ms.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== Ms?.visibleRect && (0, Ps.vd)(Ms.visibleRect, "init.visibleRect"), this._data = ss, this._layout = null, this.format = ss.format, this.visibleRect = {
            left: ss.visibleRect?.x ?? 0,
            top: ss.visibleRect?.y ?? 0,
            width: ss.visibleRect?.width ?? ss.codedWidth,
            height: ss.visibleRect?.height ?? ss.codedHeight
          }, this.rotation = Ms?.rotation ?? 0, this.flip = Ms?.flip ?? !1, this.squarePixelWidth = ss.displayWidth, this.squarePixelHeight = ss.displayHeight, this.timestamp = Ms?.timestamp ?? ss.timestamp / 1e6, this.duration = Ms?.duration ?? (ss.duration ?? 0) / 1e6, this.colorSpace = new ts(ss.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && ss instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && ss instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && ss instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && ss instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && ss instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && ss instanceof OffscreenCanvas) {
          if (!Ms || "object" !== typeof Ms) throw new TypeError("init must be an object.");
          if (void 0 !== Ms.rotation && ![0, 90, 180, 270].includes(Ms.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Ms.flip && "boolean" !== typeof Ms.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Ms.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Ms.duration && (!Number.isFinite(Ms.duration) || Ms.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Ms.visibleRect && (0, Ps.vd)(Ms.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new os(new VideoFrame(ss, {
            timestamp: Math.trunc(Ms.timestamp * Ps.s),
            duration: Math.trunc((Ms.duration ?? 0) * Ps.s) || void 0,
            visibleRect: Ms.visibleRect && {
              x: Ms.visibleRect.left,
              y: Ms.visibleRect.top,
              width: Ms.visibleRect.width,
              height: Ms.visibleRect.height
            }
          }), Ms);
          let qs = 0,
            as = 0;
          if ("naturalWidth" in ss ? (qs = ss.naturalWidth, as = ss.naturalHeight) : "videoWidth" in ss ? (qs = ss.videoWidth, as = ss.videoHeight) : "width" in ss && (qs = Number(ss.width), as = Number(ss.height)), !qs || !as) throw new TypeError("Could not determine dimensions.");
          const Ys = Ms.visibleRect ?? {
              left: 0,
              top: 0,
              width: qs,
              height: as
            },
            bs = new OffscreenCanvas(Ys.width, Ys.height),
            gs = bs.getContext("2d", {
              alpha: (0, Ps.Kb)(),
              willReadFrequently: !0
            });
          if (!gs) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          gs.drawImage(ss, -Ys.left, -Ys.top), this._data = bs, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Ys.width,
            height: Ys.height
          }, this.squarePixelWidth = Ys.width, this.squarePixelHeight = Ys.height, this.rotation = Ms.rotation ?? 0, this.flip = Ms.flip ?? !1, this.timestamp = Ms.timestamp, this.duration = Ms.duration ?? 0, this.colorSpace = new ts({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(ss instanceof zs)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!Ms || "object" !== typeof Ms) throw new TypeError("init must be an object.");
          if (void 0 !== Ms.rotation && ![0, 90, 180, 270].includes(Ms.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Ms.flip && "boolean" !== typeof Ms.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Ms.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Ms.duration && (!Number.isFinite(Ms.duration) || Ms.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = ss, ss._referenceCount++, this.format = ss.getFormat(), null !== this.format && !Xs.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: ss.getCodedWidth(),
              height: ss.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = ss.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = ss.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = Ms.rotation ?? 0, this.flip = Ms.flip ?? !1, this.timestamp = Ms.timestamp, this.duration = Ms.duration ?? 0, this.colorSpace = ss.getColorSpace()
        }
        this.encodeOptions = Ms?.encodeOptions ?? {}, this.pixelAspectRatio = (0, Ps.ed)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), Fs?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, Ps.J)(null !== this._data), this._data instanceof zs ? new os(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : Gs(this._data) ? new os(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, Ps.J)(this._layout), new os(this._data, {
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
        })) : new os(this._data, {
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
        this._closed || (Fs?.unregister(this), this._data instanceof zs ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Gs(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Qs(ss), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ss.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (Gs(this._data)) return this._data.allocationSize(ss);
        return cs(this, ss).allocationSize
      }
      async copyTo(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, Ps.Eb)(ss)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Qs(Ms), this._closed) throw new Error("VideoSample is closed.");
        if (null == (Ms.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, Ps.J)(null !== this._data), Gs(this._data)) return this._data.copyTo(ss, Ms);
        if (Ms.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(Ms.format)) {
          if (!(this._data instanceof zs)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const qs = this.toVideoFrame(),
              Ps = await qs.copyTo(ss, Ms);
            return qs.close(), Ps
          } {
            const qs = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const Ps = Ys(qs, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, Ms.colorSpace ?? "srgb"), !1);
              if (!(Ps instanceof os)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Ps.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${Ps.format}' instead.`);
              return await Ps.copyTo(ss, Ms)
            } catch (ds) {
              qs.error = ds, qs.hasError = !0
            } finally {
              bs(qs)
            }
          }
        }
        const qs = cs(this, Ms);
        (0, Ps.J)(this.format);
        const as = (0, Ps.pd)(ss);
        if (as.byteLength < qs.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${qs.allocationSize}, Available: ${as.byteLength}`);
        const gs = Es(this.format);
        let vs;
        if (this._data instanceof zs) {
          let ss = this._data.getDataPlanes();
          if ((0, Ps.Wb)(ss) && (ss = await ss), !Array.isArray(ss) || ss.some((ss => !(ss.data instanceof Uint8Array) || !Number.isInteger(ss.stride) || ss.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          vs = ss
        } else if (this._data instanceof Uint8Array)(0, Ps.J)(this._layout), (0, Ps.J)(this._layout.length === gs.length), vs = this._layout.map(((ss, Ms) => {
          const qs = Math.ceil(this.codedHeight / gs[Ms].heightDivisor);
          return {
            data: this._data.subarray(ss.offset, ss.offset + ss.stride * qs),
            stride: ss.stride
          }
        }));
        else {
          const ss = this._data.getContext("2d");
          (0, Ps.J)(ss);
          const Ms = ss.getImageData(0, 0, this.codedWidth, this.codedHeight);
          vs = [{
            data: (0, Ps.pd)(Ms.data),
            stride: 4 * this.codedWidth
          }]
        }
        const Fs = [],
          Xs = gs.length;
        for (let Ps = 0; Ps < Xs; Ps++) {
          const ss = qs.computedLayouts[Ps],
            Ms = vs[Ps].stride,
            Ys = vs[Ps].data;
          let bs = ss.sourceTop * Ms;
          bs += ss.sourceLeftBytes;
          let gs = ss.destinationOffset;
          const zs = ss.sourceWidthBytes,
            Xs = {
              offset: gs,
              stride: ss.destinationStride
            };
          for (let qs = 0; qs < ss.sourceHeight; qs++) {
            if (bs + zs > Ys.byteLength) throw new Error("Source buffer OOB read.");
            if (gs + zs > as.byteLength) throw new Error("Destination buffer OOB write.");
            const qs = Ys.subarray(bs, bs + zs);
            as.set(qs, gs), bs += Ms, gs += ss.destinationStride
          }
          Fs.push(Xs)
        }
        if (void 0 !== Ms.format) {
          const ss = this.format.startsWith("RGB") !== Ms.format.startsWith("RGB"),
            Ps = this.format.includes("X") && Ms.format.includes("A");
          if (ss || Ps)
            for (let Ms = 0; Ms < qs.allocationSize; Ms += 4) {
              if (ss) {
                const ss = as[Ms],
                  qs = as[Ms + 2];
                as[Ms] = qs, as[Ms + 2] = ss
              }
              Ps && (as[Ms + 3] = 255)
            }
        }
        return Fs
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Ps.J)(null !== this._data), this._data instanceof zs) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const ss = this._data.getDataPlanes();
          if ((0, Ps.Wb)(ss)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const Ms = ss.reduce(((ss, Ms) => ss + Ms.data.byteLength), 0),
            qs = new Uint8Array(Ms);
          let as = 0;
          const Ys = [];
          for (const Ps of ss) qs.set(Ps.data, as), Ys.push(as), as += Ps.data.byteLength;
          return new VideoFrame(qs, {
            format: this.format,
            layout: ss.map(((ss, Ms) => ({
              offset: Ys[Ms],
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
        return Gs(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, Ps.J)(this._layout), new VideoFrame(this._data, {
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
      draw(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        let Fs = 0,
          zs = 0,
          Xs = this.displayWidth,
          ds = this.displayHeight,
          os = 0,
          Bs = 0,
          Os = this.displayWidth,
          is = this.displayHeight;
        if (void 0 !== Ys ? (Fs = Ms, zs = qs, Xs = Ps, ds = as, os = Ys, Bs = bs, void 0 !== gs ? (Os = gs, is = vs) : (Os = Xs, is = ds)) : (os = Ms, Bs = qs, void 0 !== Ps && (Os = Ps, is = as)), !("undefined" !== typeof CanvasRenderingContext2D && ss instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ss instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(Fs)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(zs)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(Xs) || Xs < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(ds) || ds < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(os)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Bs)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(Os) || Os < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(is) || is < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: Fs,
          sy: zs,
          sWidth: Xs,
          sHeight: ds
        } = this._unmapSourceRegion(Fs, zs, Xs, ds, this.rotation, this.flip));
        const Ds = this.toCanvasImageSource();
        ss.save();
        const ts = os + Os / 2,
          Gs = Bs + is / 2;
        ss.translate(ts, Gs), this.flip && ss.scale(-1, 1), ss.rotate(this.rotation * Math.PI / 180);
        const Zs = this.rotation % 180 === 0 ? 1 : Os / is;
        ss.scale(1 / Zs, Zs), ss.drawImage(Ds, Fs, zs, Xs, ds, -Os / 2, -is / 2, Os, is), ss.restore()
      }
      drawWithFit(ss, Ms) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && ss instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ss instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Ms || "object" !== typeof Ms) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(Ms.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== Ms.rotation && ![0, 90, 180, 270].includes(Ms.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== Ms.flip && "boolean" !== typeof Ms.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== Ms.crop && Us(Ms.crop, "options.");
        const qs = ss.canvas.width,
          Ps = ss.canvas.height,
          as = Ms.rotation ?? this.rotation,
          Ys = Ms.flip ?? this.flip,
          [bs, gs] = as % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let vs, Fs, zs, Xs, ds = Ms.crop;
        ds && (ds = Zs(ds, bs, gs));
        const {
          sx: os,
          sy: Bs,
          sWidth: Os,
          sHeight: is
        } = this._unmapSourceRegion(Ms.crop?.left ?? 0, Ms.crop?.top ?? 0, Ms.crop?.width ?? bs, Ms.crop?.height ?? gs, as, Ys);
        if ("fill" === Ms.fit) vs = 0, Fs = 0, zs = qs, Xs = Ps;
        else {
          const [ss, as] = Ms.crop ? [Ms.crop.width, Ms.crop.height] : [bs, gs], Ys = "contain" === Ms.fit ? Math.min(qs / ss, Ps / as) : Math.max(qs / ss, Ps / as);
          zs = ss * Ys, Xs = as * Ys, vs = (qs - zs) / 2, Fs = (Ps - Xs) / 2
        }
        ss.save();
        const Ds = as % 180 === 0 ? 1 : zs / Xs;
        ss.translate(qs / 2, Ps / 2), Ys && ss.scale(-1, 1), ss.rotate(as * Math.PI / 180), ss.scale(1 / Ds, Ds), ss.translate(-qs / 2, -Ps / 2), ss.drawImage(this.toCanvasImageSource(), os, Bs, Os, is, vs, Fs, zs, Xs), ss.restore()
      }
      _unmapSourceRegion(ss, Ms, qs, Ps, as, Ys) {
        if (Ys) {
          ss = (as % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - ss - qs
        }
        return 90 === as ? [ss, Ms, qs, Ps] = [Ms, this.squarePixelHeight - ss - qs, Ps, qs] : 180 === as ? [ss, Ms] = [this.squarePixelWidth - ss - qs, this.squarePixelHeight - Ms - Ps] : 270 === as && ([ss, Ms, qs, Ps] = [this.squarePixelWidth - Ms - Ps, ss, Ps, qs]), {
          sx: ss,
          sy: Ms,
          sWidth: qs,
          sHeight: Ps
        }
      }
      _drawWithFitAndMipmapping(ss, Ms, qs) {
        const Ps = ss.width,
          as = ss.height,
          [Ys, bs] = qs.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          gs = qs.crop ? qs.crop.width : Ys,
          vs = qs.crop ? qs.crop.height : bs;
        let Fs = 0;
        2 * Ps < gs && 2 * as < vs && (Fs = Math.floor(Math.log2(Math.min(gs / Ps, vs / as))));
        const zs = Ps * 2 ** Fs,
          Xs = as * 2 ** Fs,
          {
            canvas: ds,
            context: os,
            isNew: Bs
          } = Fs > 0 ? Ds(zs, Xs) : {
            canvas: ss,
            context: Ms,
            isNew: qs.targetIsFresh
          };
        os.imageSmoothingQuality = "high", qs.fillBlack ? (os.fillStyle = "black", os.fillRect(0, 0, zs, Xs)) : Bs || os.clearRect(0, 0, zs, Xs), this.drawWithFit(os, {
          fit: qs.fit,
          rotation: qs.rotation,
          flip: qs.flip,
          crop: qs.crop
        }), os.globalCompositeOperation = "copy";
        for (let Os = Fs; Os > 1; Os--) {
          const ss = Ps * 2 ** Os,
            Ms = as * 2 ** Os;
          os.drawImage(ds, 0, 0, ss, Ms, 0, 0, ss / 2, Ms / 2)
        }
        os.globalCompositeOperation = "source-over", Fs > 0 && (Ms.imageSmoothingQuality = "high", Ms.globalCompositeOperation = "copy", Ms.drawImage(ds, 0, 0, 2 * Ps, 2 * as, 0, 0, Ps, as), Ms.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Ps.J)(null !== this._data), this._data instanceof zs || this._data instanceof Uint8Array) {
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
        if (void 0 !== ss.crop && Us(ss.crop, "options."), void 0 !== ss.alpha && !["keep", "discard"].includes(ss.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: Ms,
          flip: qs
        } = (0, Ps.lb)(this.rotation, this.flip, ss.rotate ?? 0, ss.flip ?? !1), [as, Ys] = Ms % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let bs = ss.crop;
        bs && (bs = Zs(bs, as, Ys));
        const gs = bs ? bs.width : as,
          vs = bs ? bs.height : Ys,
          Fs = gs / vs;
        let zs, Xs;
        void 0 !== ss.width && void 0 === ss.height ? (zs = ss.width, Xs = zs / Fs) : void 0 === ss.width && void 0 !== ss.height ? (Xs = ss.height, zs = Xs * Fs) : void 0 !== ss.width && void 0 !== ss.height ? (zs = ss.width, Xs = ss.height) : (zs = gs, Xs = vs), zs = (0, Ps.Rc)(zs, ss.roundDimensionsTo ?? 1), Xs = (0, Ps.Rc)(Xs, ss.roundDimensionsTo ?? 1);
        const ds = {
          width: zs,
          height: Xs,
          fit: ss.fit ?? "fill",
          rotation: Ms,
          flip: qs,
          crop: bs ?? {
            left: 0,
            top: 0,
            width: as,
            height: Ys
          },
          alpha: ss.alpha ?? "keep"
        };
        for (const os of Bs) {
          let ss = os(this, ds);
          if ((0, Ps.Wb)(ss) && (ss = await ss), null !== ss) return ss
        }
        const {
          canvas: Os,
          context: is,
          isNew: ts
        } = Ds(ds.width, ds.height);
        return this._drawWithFitAndMipmapping(Os, is, {
          fit: ds.fit,
          rotation: ds.rotation,
          flip: ds.flip,
          crop: ds.crop,
          targetIsFresh: ts,
          fillBlack: "discard" === ds.alpha
        }), new os(Os, {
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
    const Bs = [],
      Os = [];
    let is = 0;
    const Ds = (ss, Ms) => {
      for (const Ps of Os)
        if (Ps.canvas.width === ss && Ps.canvas.height === Ms) return Ps.age = is++, {
          canvas: Ps.canvas,
          context: Ps.context,
          isNew: !1
        };
      let qs;
      if ("undefined" !== typeof OffscreenCanvas) qs = new OffscreenCanvas(ss, Ms);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        qs = document.createElement("canvas"), qs.width = ss, qs.height = Ms
      }
      const as = qs.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!as) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return Os.length >= 3 && Os.splice((0, Ps.D)(Os, (ss => ss.age)), 1), Os.push({
        canvas: qs,
        context: as,
        age: is++
      }), {
        canvas: qs,
        context: as,
        isNew: !0
      }
    };
    class ts {
      constructor(ss) {
        if (void 0 !== ss) {
          if (!ss || "object" !== typeof ss) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const Ms = Object.keys(Ps.d);
          if (null != ss.primaries && !Ms.includes(ss.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${Ms.join(", ")}.`);
          const qs = Object.keys(Ps.t);
          if (null != ss.transfer && !qs.includes(ss.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${qs.join(", ")}.`);
          const as = Object.keys(Ps.m);
          if (null != ss.matrix && !as.includes(ss.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${as.join(", ")}.`);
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
    const Gs = ss => "undefined" !== typeof VideoFrame && ss instanceof VideoFrame,
      Zs = (ss, Ms, qs) => {
        const as = Math.min(ss.left, Ms),
          Ys = Math.min(ss.top, qs),
          bs = Math.min(ss.width, Ms - as),
          gs = Math.min(ss.height, qs - Ys);
        return (0, Ps.J)(bs >= 0), (0, Ps.J)(gs >= 0), {
          left: as,
          top: Ys,
          width: bs,
          height: gs
        }
      },
      Us = (ss, Ms) => {
        if (!ss || "object" !== typeof ss) throw new TypeError(Ms + "crop, when provided, must be an object.");
        if (!Number.isInteger(ss.left) || ss.left < 0) throw new TypeError(Ms + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(ss.top) || ss.top < 0) throw new TypeError(Ms + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(ss.width) || ss.width < 0) throw new TypeError(Ms + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(ss.height) || ss.height < 0) throw new TypeError(Ms + "crop.height must be a non-negative integer.")
      },
      Qs = ss => {
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (void 0 !== ss.colorSpace && !["display-p3", "srgb"].includes(ss.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== ss.format && "string" !== typeof ss.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== ss.layout) {
          if (!Array.isArray(ss.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const Ms of ss.layout) {
            if (!Ms || "object" !== typeof Ms) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(Ms.offset) || Ms.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(Ms.stride) || Ms.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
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
      Ws = (ss, Ms, qs) => {
        const Ps = Es(ss),
          as = [];
        let Ys = 0;
        for (const bs of Ps) {
          const ss = Math.ceil(Ms / bs.widthDivisor),
            Ps = Math.ceil(qs / bs.heightDivisor),
            gs = ss * bs.sampleBytes,
            vs = gs * Ps;
          as.push({
            offset: Ys,
            stride: gs
          }), Ys += vs
        }
        return as
      },
      Es = ss => {
        const Ms = (ss, Ms, qs, Ps, as) => {
          const Ys = [{
            sampleBytes: ss,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: Ms,
            widthDivisor: qs,
            heightDivisor: Ps
          }, {
            sampleBytes: Ms,
            widthDivisor: qs,
            heightDivisor: Ps
          }];
          return as && Ys.push({
            sampleBytes: ss,
            widthDivisor: 1,
            heightDivisor: 1
          }), Ys
        };
        switch (ss) {
          case "I420":
            return Ms(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return Ms(2, 2, 2, 2, !1);
          case "I420A":
            return Ms(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return Ms(2, 2, 2, 2, !0);
          case "I422":
            return Ms(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return Ms(2, 2, 2, 1, !1);
          case "I422A":
            return Ms(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return Ms(2, 2, 2, 1, !0);
          case "I444":
            return Ms(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return Ms(2, 2, 1, 1, !1);
          case "I444A":
            return Ms(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return Ms(2, 2, 1, 1, !0);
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
            (0, Ps.G)(ss), (0, Ps.J)(!1)
        }
      },
      cs = (ss, Ms) => {
        const qs = {
            left: 0,
            top: 0,
            width: ss.codedWidth,
            height: ss.codedHeight
          },
          Ps = Ms.rect,
          as = Ss(qs, Ps, ss.codedWidth, ss.codedHeight, ss.format),
          Ys = Ms.layout;
        let bs;
        if (Ms.format && Ms.format !== ss.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Ms.format)) throw new Error("NotSupportedError: Invalid destination format.");
          bs = Ms.format
        } else bs = ss.format;
        return Hs(as, bs, Ys)
      },
      Ss = (ss, Ms, qs, Ps, as) => {
        const Ys = {
          ...ss
        };
        if (void 0 !== Ms) {
          if (0 === Ms.width || 0 === Ms.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((Ms.x || 0) + (Ms.width || 0) > qs) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((Ms.y || 0) + (Ms.height || 0) > Ps) throw new TypeError("visibleRect exceeds codedHeight.");
          Ys.x = Ms.x || 0, Ys.y = Ms.y || 0, Ys.width = Ms.width || 0, Ys.height = Ms.height || 0
        }
        if (!ps(as, Ys)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Ys
      },
      ps = (ss, Ms) => {
        if (null === ss) return !0;
        const qs = Es(ss);
        for (let Ps = 0; Ps < qs.length; Ps++) {
          const ss = qs[Ps],
            as = ss.widthDivisor,
            Ys = ss.heightDivisor;
          if ((Ms.x || 0) % as !== 0) return !1;
          if ((Ms.y || 0) % Ys !== 0) return !1
        }
        return !0
      },
      Hs = (ss, Ms, qs) => {
        const Ps = Es(Ms),
          as = Ps.length;
        if (void 0 !== qs && qs.length !== as) throw new TypeError(`Layout must have ${as} planes.`);
        let Ys = 0;
        const bs = [],
          gs = [];
        for (let vs = 0; vs < as; vs++) {
          const Ms = Ps[vs],
            as = Ms.sampleBytes,
            Fs = Ms.widthDivisor,
            zs = Ms.heightDivisor,
            Xs = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (Xs.sourceTop = Math.ceil(Math.trunc(ss.y || 0) / zs), Xs.sourceHeight = Math.ceil(Math.trunc(ss.height || 0) / zs), Xs.sourceLeftBytes = Math.floor(Math.trunc(ss.x || 0) / Fs) * as, Xs.sourceWidthBytes = Math.floor(Math.trunc(ss.width || 0) / Fs) * as, void 0 !== qs) {
            const ss = qs[vs];
            if (ss.stride < Xs.sourceWidthBytes) throw new TypeError(`Stride for plane ${vs} is too small.`);
            Xs.destinationOffset = ss.offset, Xs.destinationStride = ss.stride
          } else Xs.destinationOffset = Ys, Xs.destinationStride = Xs.sourceWidthBytes;
          const ds = Xs.destinationStride * Xs.sourceHeight + Xs.destinationOffset;
          if (ds > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          gs.push(ds), Ys = Math.max(Ys, ds);
          for (let ss = 0; ss < vs; ss++) {
            const Ms = bs[ss];
            if (!(gs[vs] <= Ms.destinationOffset || gs[ss] <= Xs.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          bs.push(Xs)
        }
        return {
          allocationSize: Ys,
          computedLayouts: bs
        }
      },
      Ks = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class ns {
      constructor() {
        this._referenceCount = 0
      }
    }
    class Is {
      get microsecondTimestamp() {
        return Math.trunc(Ps.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Ps.s * this.duration)
      }
      constructor(ss) {
        if (this._closed = !1, ls(ss)) {
          if (null === ss.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = ss, this.format = ss.format, this.sampleRate = ss.sampleRate, this.numberOfFrames = ss.numberOfFrames, this.numberOfChannels = ss.numberOfChannels, this.timestamp = ss.timestamp / 1e6, this.duration = ss.numberOfFrames / ss.sampleRate
        } else if (ss instanceof ns) {
          if (this._data = ss, ss._referenceCount++, this.format = ss.getFormat(), !Ks.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = ss.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = ss.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = ss.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = ss.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!ss || "object" !== typeof ss) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!Ks.has(ss.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(ss.sampleRate) || ss.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(ss.numberOfChannels) || 0 === ss.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(ss?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const Ms = ss.data.byteLength / (ks(ss.format) * ss.numberOfChannels);
          if (!Number.isInteger(Ms)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let qs;
          if (this.format = ss.format, this.sampleRate = ss.sampleRate, this.numberOfFrames = Ms, this.numberOfChannels = ss.numberOfChannels, this.timestamp = ss.timestamp, this.duration = Ms / ss.sampleRate, ss.data instanceof ArrayBuffer) qs = new Uint8Array(ss.data);
          else {
            if (!ArrayBuffer.isView(ss.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            qs = new Uint8Array(ss.data.buffer, ss.data.byteOffset, ss.data.byteLength)
          }
          const Ps = this.numberOfFrames * this.numberOfChannels * ks(this.format);
          if (qs.byteLength < Ps) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = qs
        }
        Fs?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(ss) {
        if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ss.planeIndex) || ss.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ss.format && !Ks.has(ss.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ss.frameOffset && (!Number.isInteger(ss.frameOffset) || ss.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ss.frameCount && (!Number.isInteger(ss.frameCount) || ss.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Ms = ss.format ?? this.format,
          qs = ss.frameOffset ?? 0;
        if (qs >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const Ps = void 0 !== ss.frameCount ? ss.frameCount : this.numberOfFrames - qs;
        if (Ps > this.numberOfFrames - qs) throw new RangeError("frameCount out of range");
        const as = ks(Ms),
          Ys = xs(Ms);
        if (Ys && ss.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Ys && 0 !== ss.planeIndex) throw new RangeError("planeIndex out of range");
        return (Ys ? Ps : Ps * this.numberOfChannels) * as
      }
      copyTo(ss, Ms) {
        if (!(0, Ps.Eb)(ss)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!Ms || "object" !== typeof Ms) throw new TypeError("options must be an object.");
        if (!Number.isInteger(Ms.planeIndex) || Ms.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== Ms.format && !Ks.has(Ms.format)) throw new TypeError("Invalid format.");
        if (void 0 !== Ms.frameOffset && (!Number.isInteger(Ms.frameOffset) || Ms.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== Ms.frameCount && (!Number.isInteger(Ms.frameCount) || Ms.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: qs,
          frameCount: as,
          frameOffset: Ys
        } = Ms;
        let {
          planeIndex: bs
        } = Ms, gs = this.format;
        const vs = qs ?? this.format;
        if (!vs) throw new Error("Destination format not determined");
        const Fs = this.numberOfFrames,
          zs = this.numberOfChannels,
          Xs = Ys ?? 0;
        if (Xs >= Fs) throw new RangeError("frameOffset out of range");
        const ds = void 0 !== as ? as : Fs - Xs;
        if (ds > Fs - Xs) throw new RangeError("frameCount out of range");
        const os = ks(vs),
          Bs = xs(vs);
        if (Bs && bs >= zs) throw new RangeError("planeIndex out of range");
        if (!Bs && 0 !== bs) throw new RangeError("planeIndex out of range");
        const Os = (Bs ? ds : ds * zs) * os;
        if (ss.byteLength < Os) throw new RangeError("Destination buffer is too small");
        const is = (0, Ps.nd)(ss),
          Ds = Ts(vs);
        if (ls(this._data)) {
          if ((0, Ps.ac)() && zs > 2 && vs !== gs) return void fs(this._data, is, gs, vs, zs, bs, Xs, ds);
          try {
            return void this._data.copyTo(ss, {
              planeIndex: bs,
              frameOffset: Xs,
              frameCount: ds,
              format: vs
            })
          } catch (Ws) {
            if ("f32-planar" === vs) throw Ws;
            gs = "f32-planar"
          }
        }
        const ts = Ls(gs),
          Gs = ks(gs),
          Zs = xs(gs);
        let Us;
        if (this._data instanceof ns) {
          const ss = ss => {
            const Ms = this._data.getDataPlane(ss);
            if (!(Ms instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const qs = Fs * Gs * (Zs ? 1 : zs);
            if (Ms.byteLength !== qs) throw new TypeError(`Data plane ${ss} has invalid size. Expected exactly ${qs} bytes, got ${Ms.byteLength} bytes.`);
            return Ms
          };
          if (Zs)
            if (Bs) Us = ss(bs), bs = 0;
            else {
              Us = new Uint8Array(Fs * Gs * zs);
              for (let Ms = 0; Ms < zs; Ms++) {
                const qs = ss(Ms);
                Us.set(qs, Ms * Fs * Gs)
              }
            }
          else Us = ss(0)
        } else if (this._data instanceof Uint8Array) Us = this._data;
        else if ((0, Ps.J)("f32-planar" === gs), Bs) Us = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: bs
        })), this._data.copyTo(Us, {
          format: "f32-planar",
          planeIndex: bs
        }), bs = 0;
        else {
          Us = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * zs);
          for (let ss = 0; ss < zs; ss++) this._data.copyTo(Us.subarray(ss * Fs * Gs, (ss + 1) * Fs * Gs), {
            format: "f32-planar",
            planeIndex: ss
          })
        }
        const Qs = (0, Ps.nd)(Us);
        for (let Ps = 0; Ps < ds; Ps++)
          if (Bs) {
            let ss;
            ss = Zs ? (bs * Fs + (Ps + Xs)) * Gs : ((Ps + Xs) * zs + bs) * Gs;
            Ds(is, Ps * os, ts(Qs, ss))
          } else
            for (let ss = 0; ss < zs; ss++) {
              let Ms;
              Ms = Zs ? (ss * Fs + (Ps + Xs)) * Gs : ((Ps + Xs) * zs + ss) * Gs;
              Ds(is, (Ps * zs + ss) * os, ts(Qs, Ms))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof ns) {
          const ss = new Is(this._data);
          return ss.setTimestamp(this.timestamp), ss
        }
        if (ls(this._data)) {
          const ss = new Is(this._data.clone());
          return ss.setTimestamp(this.timestamp), ss
        }
        return new Is({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(ss) || ss < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(Ms) || Ms < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (ss > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (Ms > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (Ms < ss) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const qs = Ms - ss,
          Ps = ks(this.format);
        let as;
        if (xs(this.format)) {
          const Ms = qs * Ps;
          if (as = new Uint8Array(Ms * this.numberOfChannels), qs > 0)
            for (let Ps = 0; Ps < this.numberOfChannels; Ps++) this.copyTo(as.subarray(Ps * Ms, (Ps + 1) * Ms), {
              planeIndex: Ps,
              format: this.format,
              frameOffset: ss,
              frameCount: qs
            })
        } else as = new Uint8Array(qs * this.numberOfChannels * Ps), qs > 0 && this.copyTo(as, {
          planeIndex: 0,
          format: this.format,
          frameOffset: ss,
          frameCount: qs
        });
        return new Is({
          data: as,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + ss / this.sampleRate
        })
      }
      close() {
        this._closed || (Fs?.unregister(this), this._data instanceof ns ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : ls(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof ns ? this._createAudioDataFromData() : ls(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (xs(this.format)) {
          const ss = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            Ms = new ArrayBuffer(ss * this.numberOfChannels);
          for (let qs = 0; qs < this.numberOfChannels; qs++) this.copyTo(new Uint8Array(Ms, qs * ss, ss), {
            planeIndex: qs,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: Ms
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
          Ms = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let qs = 0; qs < this.numberOfChannels; qs++) this.copyTo(Ms, {
          planeIndex: qs,
          format: "f32-planar"
        }), ss.copyToChannel(Ms, qs);
        return ss
      }
      setTimestamp(ss) {
        if (!Number.isFinite(ss)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ss
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(ss, Ms) {
        if (!(ss instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const qs = ss.numberOfChannels,
          Ps = ss.sampleRate,
          as = ss.length,
          Ys = Math.floor(24e4 / qs);
        let bs = 0,
          gs = as;
        for (; gs > 0;) {
          const as = Math.min(Ys, gs),
            vs = new Float32Array(qs * as);
          for (let Ms = 0; Ms < qs; Ms++) ss.copyFromChannel(vs.subarray(Ms * as, (Ms + 1) * as), Ms, bs);
          yield new Is({
            format: "f32-planar",
            sampleRate: Ps,
            numberOfFrames: as,
            numberOfChannels: qs,
            timestamp: Ms + bs / Ps,
            data: vs
          }), bs += as, gs -= as
        }
      }
      static fromAudioBuffer(ss, Ms) {
        if (!(ss instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const qs = ss.numberOfChannels,
          Ps = ss.sampleRate,
          as = ss.length,
          Ys = Math.floor(24e4 / qs);
        let bs = 0,
          gs = as;
        const vs = [];
        for (; gs > 0;) {
          const as = Math.min(Ys, gs),
            Fs = new Float32Array(qs * as);
          for (let Ms = 0; Ms < qs; Ms++) ss.copyFromChannel(Fs.subarray(Ms * as, (Ms + 1) * as), Ms, bs);
          const zs = new Is({
            format: "f32-planar",
            sampleRate: Ps,
            numberOfFrames: as,
            numberOfChannels: qs,
            timestamp: Ms + bs / Ps,
            data: Fs
          });
          vs.push(zs), bs += as, gs -= as
        }
        return vs
      }
    }
    const ks = ss => {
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
      xs = ss => {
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
      Ls = ss => {
        switch (ss) {
          case "u8":
          case "u8-planar":
            return (ss, Ms) => (ss.getUint8(Ms) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (ss, Ms) => ss.getInt16(Ms, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (ss, Ms) => ss.getInt32(Ms, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (ss, Ms) => ss.getFloat32(Ms, !0)
        }
      },
      Ts = ss => {
        switch (ss) {
          case "u8":
          case "u8-planar":
            return (ss, Ms, qs) => ss.setUint8(Ms, (0, Ps.Z)(Math.round(128 * qs) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (ss, Ms, qs) => ss.setInt16(Ms, (0, Ps.Z)(Math.round(32768 * qs), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (ss, Ms, qs) => ss.setInt32(Ms, (0, Ps.Z)(Math.round(2147483648 * qs), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (ss, Ms, qs) => ss.setFloat32(Ms, qs, !0)
        }
      },
      ls = ss => "undefined" !== typeof AudioData && ss instanceof AudioData,
      As = ss => {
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
      fs = (ss, Ms, qs, as, Ys, bs, gs, vs) => {
        const Fs = Ls(qs),
          zs = Ts(as),
          Xs = ks(qs),
          ds = ks(as),
          os = xs(qs);
        if (xs(as))
          if (os) {
            const as = new ArrayBuffer(vs * Xs),
              Ys = (0, Ps.nd)(as);
            ss.copyTo(as, {
              planeIndex: bs,
              frameOffset: gs,
              frameCount: vs,
              format: qs
            });
            for (let ss = 0; ss < vs; ss++) {
              zs(Ms, ss * ds, Fs(Ys, ss * Xs))
            }
          } else {
            const as = new ArrayBuffer(vs * Ys * Xs),
              os = (0, Ps.nd)(as);
            ss.copyTo(as, {
              planeIndex: 0,
              frameOffset: gs,
              frameCount: vs,
              format: qs
            });
            for (let ss = 0; ss < vs; ss++) {
              zs(Ms, ss * ds, Fs(os, (ss * Ys + bs) * Xs))
            }
          }
        else if (os) {
          const as = new ArrayBuffer(vs * Xs),
            bs = (0, Ps.nd)(as);
          for (let Ps = 0; Ps < Ys; Ps++) {
            ss.copyTo(as, {
              planeIndex: Ps,
              frameOffset: gs,
              frameCount: vs,
              format: qs
            });
            for (let ss = 0; ss < vs; ss++) {
              zs(Ms, (ss * Ys + Ps) * ds, Fs(bs, ss * Xs))
            }
          }
        } else {
          const as = new ArrayBuffer(vs * Ys * Xs),
            bs = (0, Ps.nd)(as);
          ss.copyTo(as, {
            planeIndex: 0,
            frameOffset: gs,
            frameCount: vs,
            format: qs
          });
          for (let ss = 0; ss < vs; ss++)
            for (let qs = 0; qs < Ys; qs++) {
              const Ps = ss * Ys + qs;
              zs(Ms, Ps * ds, Fs(bs, Ps * Xs))
            }
        }
      },
      Rs = (ss, Ms) => {
        const qs = ss.allocationSize({
            format: Ms,
            planeIndex: 0
          }),
          Ps = new ArrayBuffer(qs);
        return ss.copyTo(Ps, {
          format: Ms,
          planeIndex: 0
        }), new Is({
          data: Ps,
          format: Ms,
          numberOfChannels: ss.numberOfChannels,
          sampleRate: ss.sampleRate,
          timestamp: ss.timestamp,
          duration: ss.duration
        })
      }
  },
  43123: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs,
      d: () => Fs,
      h: () => Ys,
      l: () => vs
    });
    const Ps = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      as = /^WEBVTT(.|\n)*?\n{2}/,
      Ys = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class bs {
      constructor(ss) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = ss
      }
      parse(ss) {
        let Ms;
        if (ss = ss.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Ps.lastIndex = 0, !this.preambleText) {
          if (!as.test(ss)) throw new Error("WebVTT preamble incorrect.");
          Ms = Ps.exec(ss);
          const qs = ss.slice(0, Ms?.index ?? ss.length).trimEnd();
          if (!qs) throw new Error("No WebVTT preamble provided.");
          this.preambleText = qs, Ms && (ss = ss.slice(Ms.index), Ps.lastIndex = 0)
        }
        for (; Ms = Ps.exec(ss);) {
          const qs = ss.slice(0, Ms.index),
            as = Ms[1],
            Ys = Ms.index + Ms[0].length,
            bs = ss.indexOf("\n", Ys) + 1,
            gs = ss.slice(Ys, bs).trim();
          let Fs = ss.indexOf("\n\n", Ys); - 1 === Fs && (Fs = ss.length);
          const zs = vs(Ms[2]),
            Xs = vs(Ms[3]) - zs,
            ds = ss.slice(bs, Fs).trim();
          ss = ss.slice(Fs).trimStart(), Ps.lastIndex = 0;
          const os = {
              timestamp: zs / 1e3,
              duration: Xs / 1e3,
              text: ds,
              identifier: as,
              settings: gs,
              notes: qs
            },
            Bs = {};
          this.preambleEmitted || (Bs.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(os, Bs)
        }
      }
    }
    const gs = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      vs = ss => {
        const Ms = gs.exec(ss);
        if (!Ms) throw new Error("Expected match.");
        return 36e5 * Number(Ms[1] || "0") + 6e4 * Number(Ms[2]) + 1e3 * Number(Ms[3]) + Number(Ms[4])
      },
      Fs = ss => {
        const Ms = Math.floor(ss / 36e5),
          qs = Math.floor(ss % 36e5 / 6e4),
          Ps = Math.floor(ss % 6e4 / 1e3),
          as = ss % 1e3;
        return Ms.toString().padStart(2, "0") + ":" + qs.toString().padStart(2, "0") + ":" + Ps.toString().padStart(2, "0") + "." + as.toString().padStart(3, "0")
      }
  },
  43134: (ss, Ms, qs) => {
    var Ps;
    qs.d(Ms, {
      c: () => Fs,
      d: () => zs,
      f: () => ds,
      h: () => bs
    });
    var as = qs(43140),
      Ys = qs(43075);
    "undefined" !== typeof(Ps || (Ps = qs.t(as, 2))) && (Ps || (Ps = qs.t(as, 2)));
    class bs extends Ys.h {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(ss) {
        !1 !== this._monotonicity && (this._monotonicity = ss)
      }
      _dispatchWrite(ss, Ms) {
        this.onwrite?.(ss, Ms), this._emit("write", {
          start: ss,
          end: Ms
        })
      }
      slice(ss) {
        if (!Number.isInteger(ss) || ss < 0) throw new TypeError("offset must be a non-negative integer.");
        return new Xs(this, ss)
      }
    }
    const gs = 65536,
      vs = 2 ** 32;
    class Fs extends bs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !ss || "object" !== typeof ss) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== ss.onFinalize && "function" !== typeof ss.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = ss, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(gs, {
            maxByteLength: vs
          })
        } catch {
          this._buffer = new ArrayBuffer(gs), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(gs);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(ss) {
        let Ms = this._buffer.byteLength;
        for (; Ms < ss;) Ms *= 2;
        if (Ms !== this._buffer.byteLength) {
          if (Ms > vs) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(Ms);
          else {
            const ss = new ArrayBuffer(Ms),
              qs = new Uint8Array(ss);
            qs.set(this._bytes, 0), this._buffer = ss, this._bytes = qs
          }
        }
      }
      _start() {}
      _write(ss, Ms) {
        this._ensureSize(Ms + ss.byteLength), this._bytes.set(ss, Ms), this._maxPos = Math.max(this._maxPos, Ms + ss.byteLength), this._dispatchWrite(Ms, Ms + ss.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(ss, Ms) {
        return this._bytes.slice(ss, Ms)
      }
    }
    class zs extends bs {
      _start() {}
      _write(ss, Ms) {
        this._dispatchWrite(Ms, Ms + ss.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class Xs extends bs {
      constructor(ss, Ms) {
        super(), this._baseTarget = ss, this._offset = Ms
      }
      _start() {}
      _write(ss, Ms) {
        this._baseTarget._write(ss, this._offset + Ms), this._dispatchWrite(Ms, Ms + ss.byteLength)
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
    class ds {
      constructor(ss, Ms) {
        if (this.rootPath = ss, this.getTarget = Ms, "string" !== typeof ss) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof Ms) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43116: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps
    });
    const Ps = "Mediabunny v1.61.3"
  },
  43125: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as
    });
    var Ps = qs(43075);
    class as {
      constructor(ss, Ms) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, ss._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = ss, ss._setMonotonicity(Ms), ss._writerAcquired = !0
      }
      start() {
        (0, Ps.J)(!this.started), this.target._start(), this.started = !0
      }
      write(ss) {
        (0, Ps.J)(this.started && !this.finalized), this.maybeTrackWrites(ss), this.target._write(ss, this.pos), this.pos += ss.byteLength
      }
      seek(ss) {
        this.pos = ss
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, Ps.J)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, Ps.J)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(ss) {
        if (!this.trackedWrites) return;
        let Ms = this.getPos();
        if (Ms < this.trackedStart) {
          if (Ms + ss.byteLength <= this.trackedStart) return;
          ss = ss.subarray(this.trackedStart - Ms), Ms = 0
        }
        const qs = Ms + ss.byteLength - this.trackedStart;
        let Ps = this.trackedWrites.byteLength;
        for (; Ps < qs;) Ps *= 2;
        if (Ps !== this.trackedWrites.byteLength) {
          const ss = new Uint8Array(Ps);
          ss.set(this.trackedWrites, 0), this.trackedWrites = ss
        }
        this.trackedWrites.set(ss, Ms - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, Ms + ss.byteLength)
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